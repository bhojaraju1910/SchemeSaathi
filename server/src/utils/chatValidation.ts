export type SupportedChatLanguage = 'en' | 'kn' | 'hi' | 'te';

export interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface ValidatedChatPayload {
  message: string;
  language: SupportedChatLanguage;
  history: ChatHistoryTurn[];
}

export interface CompactSchemeItem {
  _id?: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  level: string;
  state: string;
  benefits?: string[];
  documentsRequired?: string[];
  verified?: boolean;
  translations?: {
    kn?: { title?: string; shortDescription?: string; benefits?: string[] };
    hi?: { title?: string; shortDescription?: string; benefits?: string[] };
    te?: { title?: string; shortDescription?: string; benefits?: string[] };
  };
}

export interface ChatProfileContext {
  age?: number | null;
  incomeRange?: string;
  state?: string;
  category?: string[];
  occupation?: string;
  familySize?: number;
}

const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY_ITEMS = 8;
const MAX_HISTORY_ITEM_LENGTH = 1000;

export function sanitizeChatText(input: unknown): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function validateChatPayload(raw: unknown): {
  valid: boolean;
  data?: ValidatedChatPayload;
  message?: string;
} {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, message: 'Invalid chat request body.' };
  }

  const body = raw as Record<string, unknown>;
  const message = sanitizeChatText(body.message);

  if (!message) {
    return { valid: false, message: 'Please enter a question about government schemes.' };
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return {
      valid: false,
      message: `Message is too long (maximum ${MAX_MESSAGE_LENGTH} characters).`,
    };
  }

  const rawLang = typeof body.language === 'string' ? body.language.trim().toLowerCase() : 'en';
  const language: SupportedChatLanguage =
    rawLang === 'kn' || rawLang === 'hi' || rawLang === 'te' || rawLang === 'en' ? rawLang : 'en';

  const history: ChatHistoryTurn[] = [];
  if (Array.isArray(body.history)) {
    const recent = body.history.slice(-MAX_HISTORY_ITEMS);
    for (const item of recent) {
      if (!item || typeof item !== 'object') continue;
      const roleRaw = (item as Record<string, unknown>).role;
      const content = sanitizeChatText((item as Record<string, unknown>).content);
      if ((roleRaw === 'user' || roleRaw === 'assistant') && content) {
        history.push({
          role: roleRaw,
          content: content.slice(0, MAX_HISTORY_ITEM_LENGTH),
        });
      }
    }
  }

  return {
    valid: true,
    data: { message, language, history },
  };
}

const CATEGORY_SYNONYMS: Record<string, string[]> = {
  agriculture: ['farmer', 'farm', 'crop', 'kisan', 'irrigation', 'soil', 'krishi', 'raitha', 'solar', 'pump'],
  education: ['student', 'scholarship', 'college', 'school', 'loan', 'study', 'vidya', 'stipend', 'hostel', 'ssp', 'nsp'],
  healthcare: ['health', 'medical', 'hospital', 'insurance', 'arogya', 'ayushman', 'disability', 'pension', 'ration'],
  housing: ['house', 'home', 'housing', 'awas', 'vasati', 'electricity', 'bijli', 'solar', 'rooftop', 'gruha'],
  employment: ['job', 'work', 'skill', 'loan', 'business', 'mudra', 'vendor', 'artisan', 'yuva', 'unemployed', 'training', 'apprentice'],
  women_child: ['woman', 'women', 'girl', 'widow', 'mother', 'maternity', 'bus', 'shakti', 'gruha', 'lakshmi', 'sukanya', 'lpg', 'ujjwala'],
  senior_citizens: ['senior', 'elderly', 'old', 'aged', 'pension', 'sandhya', 'atal', 'retirement', 'vayoshri', '60'],
};

function scoreSchemeForChat(
  scheme: CompactSchemeItem,
  tokens: string[],
  profile?: ChatProfileContext | null
): number {
  let score = 0;
  const haystack = [
    scheme.slug,
    scheme.title,
    scheme.shortDescription,
    scheme.category,
    scheme.level,
    scheme.state,
    ...(scheme.benefits || []),
    ...(scheme.documentsRequired || []),
    scheme.translations?.kn?.title || '',
    scheme.translations?.hi?.title || '',
    scheme.translations?.te?.title || '',
  ]
    .join(' ')
    .toLowerCase();

  for (const token of tokens) {
    if (token.length < 2) continue;
    if (haystack.includes(token)) score += 4;
    if (scheme.title.toLowerCase().includes(token)) score += 4;
    if (scheme.slug.toLowerCase().includes(token)) score += 5;
  }

  for (const [cat, keywords] of Object.entries(CATEGORY_SYNONYMS)) {
    if (scheme.category === cat && tokens.some((t) => keywords.some((kw) => kw.includes(t) || t.includes(kw)))) {
      score += 5;
    }
  }

  if (profile) {
    if (profile.state && (scheme.state === profile.state || scheme.state === 'All')) {
      score += 1;
    }
    const cats = profile.category || [];
    if (cats.includes('farmer') && scheme.category === 'agriculture') score += 3;
    if (cats.includes('student') && scheme.category === 'education') score += 3;
    if (cats.includes('woman') && scheme.category === 'women_child') score += 3;
    if (cats.includes('senior_citizen') && scheme.category === 'senior_citizens') score += 3;
  }

  if (scheme.verified) score += 0.5;
  return score;
}

export function buildCompactSchemeContext(
  schemes: CompactSchemeItem[],
  userMessage: string,
  history: ChatHistoryTurn[] = [],
  profile?: ChatProfileContext | null
): {
  indexLines: string;
  detailedContext: string;
} {
  const combinedQuery = [
    userMessage,
    ...history.slice(-2).map((h) => h.content),
  ]
    .join(' ')
    .toLowerCase();

  const tokens = Array.from(
    new Set(
      combinedQuery
        .split(/[^a-z0-9\u0900-\u097F\u0C00-\u0C7F\u0C80-\u0CFF]+/)
        .map((t) => t.trim())
        .filter((t) => t.length >= 2)
    )
  );

  const indexLines = schemes
    .map((s) => `${s.slug} | ${s.title} | cat:${s.category} | ${s.level} (${s.state})`)
    .join('\n');

  const ranked = [...schemes]
    .map((s) => ({ scheme: s, score: scoreSchemeForChat(s, tokens, profile) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 18)
    .map((x) => x.scheme);

  const detailedContext = ranked
    .map((s) => {
      const benefits = (s.benefits || []).slice(0, 3).join('; ');
      const docs = (s.documentsRequired || []).slice(0, 4).join(', ');
      return [
        `- SLUG: ${s.slug}`,
        `  Title: ${s.title}`,
        `  Level/State: ${s.level} / ${s.state} | Category: ${s.category} | Verified: ${Boolean(s.verified)}`,
        `  Summary: ${s.shortDescription}`,
        benefits ? `  Key Benefits: ${benefits}` : '',
        docs ? `  Documents: ${docs}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n\n');

  return { indexLines, detailedContext };
}

export function normalizeMatchedSlugs(
  candidateSlugs: unknown,
  validSlugs: Set<string>,
  maxCount = 4
): string[] {
  if (!Array.isArray(candidateSlugs)) return [];
  const result: string[] = [];
  const seen = new Set<string>();
  for (const item of candidateSlugs) {
    if (typeof item !== 'string') continue;
    const clean = item.trim().toLowerCase();
    if (clean && validSlugs.has(clean) && !seen.has(clean)) {
      seen.add(clean);
      result.push(clean);
      if (result.length >= maxCount) break;
    }
  }
  return result;
}

const GEMINI_ENV_KEYS = ['GEMINI_API_KEY', 'GOOGLE_API_KEY'] as const;
const PLACEHOLDER_API_KEYS = new Set(['MY_GEMINI_API_KEY', 'YOUR_GEMINI_API_KEY', 'REPLACE_ME']);

export function resolveGeminiApiKey(
  env: Record<string, string | undefined> = process.env
): string {
  for (const key of GEMINI_ENV_KEYS) {
    const raw = env[key];
    if (typeof raw !== 'string') continue;
    const cleaned = raw.trim().replace(/^(['"])(.*)\1$/, '$2').trim();
    if (!cleaned || PLACEHOLDER_API_KEYS.has(cleaned.toUpperCase())) continue;
    return cleaned;
  }
  return '';
}

