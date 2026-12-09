import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { IScheme } from '../models/index.ts';
import {
  buildCompactSchemeContext,
  normalizeMatchedSlugs,
  resolveGeminiApiKey,
  type ChatHistoryTurn,
  type ChatProfileContext,
  type CompactSchemeItem,
  type SupportedChatLanguage,
} from '../utils/chatValidation.ts';

export interface AiChatReply {
  reply: string;
  matchedSlugs: string[];
  followUps: string[];
  model: string;
}

const LANGUAGE_LABELS: Record<SupportedChatLanguage, string> = {
  en: 'English',
  kn: 'Kannada (ಕನ್ನಡ)',
  hi: 'Hindi (हिन्दी)',
  te: 'Telugu (తెలుగు)',
};

export class AiServiceError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = 'AiServiceError';
    this.statusCode = statusCode;
  }
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    throw new AiServiceError(
      'AI assistant is not configured yet (missing GEMINI_API_KEY on server).',
      503
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatProfileLine(profile?: ChatProfileContext | null): string {
  if (!profile) return 'No signed-in citizen profile attached.';
  const parts: string[] = [];
  if (typeof profile.age === 'number') parts.push(`Age: ${profile.age}`);
  if (profile.state) parts.push(`State: ${profile.state}`);
  if (profile.incomeRange) parts.push(`Income bracket: ${profile.incomeRange}`);
  if (Array.isArray(profile.category) && profile.category.length > 0) {
    parts.push(`Categories: ${profile.category.join(', ')}`);
  }
  if (profile.occupation) parts.push(`Occupation: ${profile.occupation}`);
  if (typeof profile.familySize === 'number') parts.push(`Family size: ${profile.familySize}`);
  return parts.length > 0 ? parts.join(' | ') : 'Minimal profile attached.';
}

async function callGeminiModel(params: {
  ai: GoogleGenAI;
  model: 'gemini-3.1-flash-lite' | 'gemini-4-hydrogen';
  prompt: string;
  systemInstruction: string;
}) {
  const config: Record<string, unknown> = {
    systemInstruction: params.systemInstruction,
    responseMimeType: 'application/json',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        reply: {
          type: Type.STRING,
          description: 'Helpful welfare guidance written in the selected user language.',
        },
        matchedSlugs: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Exact matching scheme slugs from the provided catalog (max 4).',
        },
        followUps: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Short suggested follow-up prompts in the selected user language (max 3).',
        },
      },
      required: ['reply', 'matchedSlugs', 'followUps'],
    },
  };

  if (params.model === 'gemini-4-hydrogen') {
    config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
  }

  return params.ai.models.generateContent({
    model: params.model,
    contents: params.prompt,
    config,
  });
}

function isTransientAvailabilityError(err: any): boolean {
  const status = Number(err?.status || err?.statusCode || 0);
  const rawMsg = String(err?.message || err || '');
  return (
    status === 503 ||
    status === 429 ||
    rawMsg.includes('UNAVAILABLE') ||
    rawMsg.includes('RESOURCE_EXHAUSTED')
  );
}

export async function generateSchemeChatResponse(params: {
  message: string;
  language: SupportedChatLanguage;
  history: ChatHistoryTurn[];
  schemes: Array<IScheme | CompactSchemeItem>;
  profile?: ChatProfileContext | null;
}): Promise<AiChatReply> {
  const ai = getGeminiClient();
  const primaryModel = 'gemini-3.1-flash-lite' as const;
  const fallbackModel = 'gemini-4-hydrogen' as const;

  const { indexLines, detailedContext } = buildCompactSchemeContext(
    params.schemes,
    params.message,
    params.history,
    params.profile
  );

  const historyText =
    params.history.length > 0
      ? params.history
          .map((turn) => `${turn.role === 'user' ? 'Citizen' : 'SchemeSaathi AI'}: ${turn.content}`)
          .join('\n')
      : 'None (new conversation)';

  const systemInstruction = [
    'You are SchemeSaathi AI Assistant, a helpful, neutral civic welfare scheme navigator for citizens in India (especially Karnataka, Andhra Pradesh, and Central government schemes).',
    `Respond in ${LANGUAGE_LABELS[params.language]}. Even if the question is written in English or another script, reply naturally in ${LANGUAGE_LABELS[params.language]} unless the user explicitly asks to translate.`,
    'Ground every scheme name, benefit amount, document requirement, and eligibility rule strictly in the SchemeSaathi catalog provided in the prompt.',
    'Do NOT fabricate rupee amounts, application portals, or non-existent scheme slugs. Always include a gentle reminder that final eligibility is verified on official government portals.',
    'Keep answers clear, structured, warm, and practical (under ~170 words). Use plain text with simple bullet points if helpful (no raw markdown tables).',
    'In `matchedSlugs`, list up to 4 exact `slug` strings from the catalog that best help the user. Only use exact slugs listed in the catalog.',
    `In \`followUps\`, provide 2-3 short next-step questions the citizen can click in ${LANGUAGE_LABELS[params.language]}.`,
  ].join('\n');

  const prompt = [
    `CITIZEN PROFILE: ${formatProfileLine(params.profile)}`,
    '',
    'RECENT CONVERSATION:',
    historyText,
    '',
    'TOP RELEVANT SCHEMES IN CATALOG (DETAILED):',
    detailedContext,
    '',
    'FULL CATALOG INDEX (slug | title | category | level):',
    indexLines,
    '',
    `CURRENT USER QUESTION: ${params.message}`,
  ].join('\n');

  let usedModel: 'gemini-3.1-flash-lite' | 'gemini-4-hydrogen' = primaryModel;

  try {
    let response;
    try {
      response = await callGeminiModel({
        ai,
        model: primaryModel,
        prompt,
        systemInstruction,
      });
    } catch (primaryErr: any) {
      if (!isTransientAvailabilityError(primaryErr)) {
        throw primaryErr;
      }
      usedModel = fallbackModel;
      response = await callGeminiModel({
        ai,
        model: fallbackModel,
        prompt,
        systemInstruction,
      });
    }

    const rawText = (response.text || '').trim();
    if (!rawText) {
      throw new AiServiceError('Empty response received from AI service.', 502);
    }

    let parsed: { reply?: unknown; matchedSlugs?: unknown; followUps?: unknown };
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return {
        reply: rawText,
        matchedSlugs: [],
        followUps: [],
        model: usedModel,
      };
    }

    const validSlugs = new Set(params.schemes.map((s) => s.slug.toLowerCase()));
    const replyText =
      typeof parsed.reply === 'string' && parsed.reply.trim()
        ? parsed.reply.trim()
        : rawText;

    const matchedSlugs = normalizeMatchedSlugs(parsed.matchedSlugs, validSlugs, 4);
    const followUps = Array.isArray(parsed.followUps)
      ? parsed.followUps
          .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
          .map((x) => x.trim().slice(0, 90))
          .slice(0, 3)
      : [];

    return {
      reply: replyText,
      matchedSlugs,
      followUps,
      model: usedModel,
    };
  } catch (err: any) {
    if (err instanceof AiServiceError) throw err;
    const rawMsg = String(err?.message || err || '');
    const status = Number(err?.status || err?.statusCode || 502);
    if (rawMsg.includes('API_KEY_INVALID') || status === 400) {
      throw new AiServiceError('AI service rejected the API key configuration.', 502);
    }
    if (rawMsg.includes('PERMISSION_DENIED') || status === 403) {
      throw new AiServiceError('AI service permission denied. Please verify GEMINI_API_KEY.', 502);
    }
    if (rawMsg.includes('RESOURCE_EXHAUSTED') || status === 429) {
      throw new AiServiceError('AI assistant is temporarily busy. Please try again in a few seconds.', 429);
    }
    if (status === 503 || rawMsg.includes('UNAVAILABLE')) {
      throw new AiServiceError('AI assistant is temporarily busy. Please try again shortly.', 503);
    }
    throw new AiServiceError(
      'Unable to reach the AI assistant right now. Please try again shortly.',
      502
    );
  }
}
