import { Router, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import jwt from 'jsonwebtoken';
import { isMongoConnected } from '../config/db.ts';
import {
  ProfileModel,
  SchemeModel,
  loadCanonicalSeedFile,
  toSlug,
} from '../models/index.ts';
import { getJwtSecret } from '../utils/jwt.ts';
import { rateLimitKeyGenerator } from '../utils/rateLimitKey.ts';
import { validateChatPayload, type CompactSchemeItem } from '../utils/chatValidation.ts';
import { AiServiceError, generateSchemeChatResponse } from '../services/aiChatService.ts';

const router = Router();

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { message: 'Too many AI assistant requests. Please wait a moment and try again.' },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: rateLimitKeyGenerator,
});

function extractOptionalUserId(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, getJwtSecret()) as { id?: string };
    return decoded?.id ? String(decoded.id) : null;
  } catch {
    return null;
  }
}

function loadSeedFallbackSchemes(): CompactSchemeItem[] {
  const items = loadCanonicalSeedFile();
  return items
    .filter((item) => item.isActive !== false)
    .map((item) => {
      const slug = String(item.slug || item.id || toSlug(item.title)).toLowerCase().trim();
      return {
        _id: slug,
        slug,
        title: item.title,
        shortDescription: item.shortDescription,
        category: item.category,
        level: item.level,
        state: item.state || 'All',
        benefits: item.benefits || [],
        documentsRequired: item.documentsRequired || [],
        verified: Boolean(item.verified),
        translations: item.translations || {},
      };
    });
}

export function createChatRouter(ensureReadyFn: () => Promise<void>) {
  router.post('/', chatLimiter, async (req: Request, res: Response): Promise<void> => {
    try {
      const validation = validateChatPayload(req.body);
      if (!validation.valid || !validation.data) {
        res.status(400).json({ message: validation.message || 'Invalid chat request.' });
        return;
      }

      // Attempt DB readiness non-blockingly so AI assistant stays online with seed catalog if DB is unavailable
      try {
        await ensureReadyFn();
      } catch {
        // Fallback smoothly to canonical seed schemes
      }

      const mongoReady = isMongoConnected();
      let schemes: Array<CompactSchemeItem & { _id?: string }>;

      if (mongoReady || process.env.NODE_ENV !== 'production') {
        try {
          const active = await SchemeModel.findActiveForMatching();
          schemes = active.length > 0 ? active : loadSeedFallbackSchemes();
        } catch {
          schemes = loadSeedFallbackSchemes();
        }
      } else {
        schemes = loadSeedFallbackSchemes();
      }

      let profile: any = null;
      const userId = extractOptionalUserId(req);
      if (userId && (mongoReady || process.env.NODE_ENV !== 'production')) {
        try {
          profile = await ProfileModel.findOne({ userId });
        } catch {
          profile = null;
        }
      }

      const aiResult = await generateSchemeChatResponse({
        message: validation.data.message,
        language: validation.data.language,
        history: validation.data.history,
        schemes,
        profile,
      });

      const bySlug = new Map(schemes.map((s) => [s.slug.toLowerCase(), s]));
      const suggestedSchemes = aiResult.matchedSlugs
        .map((slug) => bySlug.get(slug.toLowerCase()))
        .filter((s): s is CompactSchemeItem & { _id?: string } => Boolean(s))
        .map((s) => ({
          _id: s._id || s.slug,
          slug: s.slug,
          title: s.title,
          category: s.category,
          level: s.level,
          state: s.state,
          translations: s.translations,
        }));

      res.status(200).json({
        reply: aiResult.reply,
        suggestedSchemes,
        followUps: aiResult.followUps,
        model: aiResult.model,
      });
    } catch (err: any) {
      if (err instanceof AiServiceError) {
        res.status(err.statusCode).json({ message: err.message });
        return;
      }
      res.status(err?.statusCode || 500).json({
        message: err?.message || 'Unable to process chat request right now.',
      });
    }
  });

  return router;
}
