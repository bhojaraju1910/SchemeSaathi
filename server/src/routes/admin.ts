import { Router, type Response } from 'express';
import { SchemeModel, CriteriaModel, UserModel, toSlug } from '../models/index.ts';
import { SuggestionModel } from '../models/Suggestion.ts';
import {
  ALLOWED_SUGGESTION_STATUSES,
  type SuggestionStatus,
} from '../utils/suggestionValidation.ts';
import { auth, type AuthRequest } from '../middleware/auth.ts';
import { requireRole } from '../middleware/requireRole.ts';
import { invalidateSchemeCache } from '../services/schemeCache.ts';

const router = Router();

// Protect all admin routes with JWT and admin role
router.use(auth);
router.use(requireRole('admin'));

// Get all schemes (including inactive/unverified) with criteria for admin management
router.get('/schemes', async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [schemes, criteria] = await Promise.all([
      SchemeModel.find({ includeInactive: true }),
      CriteriaModel.find(),
    ]);
    const criteriaMap = new Map<string, any[]>();
    for (const c of criteria) {
      criteriaMap.set(c.schemeId, c.rules);
    }

    const result = schemes.map((s) => ({
      ...s,
      rules: criteriaMap.get(s._id) || [],
    }));

    res.status(200).json(result);
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to fetch admin schemes' });
  }
});

// Create new scheme
router.post('/schemes', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      slug,
      title,
      shortDescription,
      category,
      level,
      state,
      benefits,
      documentsRequired,
      applyUrl,
      sourceUrl,
      rules,
      isActive = true,
      verified = false,
      lastVerified,
      isSample = false,
      translations,
    } = req.body;

    if (!title || !shortDescription || !category) {
      res.status(400).json({ message: 'Title, short description, and category are required.' });
      return;
    }

    const isVerified = Boolean(verified);
    const resolvedLastVerified = isVerified
      ? lastVerified
        ? new Date(lastVerified)
        : new Date()
      : null;

    const scheme = await SchemeModel.create({
      slug: slug ? String(slug).trim().toLowerCase() : toSlug(title),
      title: title.trim(),
      shortDescription: shortDescription.trim(),
      category,
      level: level || 'central',
      state: state || 'All',
      benefits: Array.isArray(benefits) ? benefits : [benefits].filter(Boolean),
      documentsRequired: Array.isArray(documentsRequired)
        ? documentsRequired
        : [documentsRequired].filter(Boolean),
      applyUrl: applyUrl || 'https://www.myscheme.gov.in/',
      sourceUrl: sourceUrl || 'https://www.myscheme.gov.in/',
      isActive: isActive !== false,
      verified: isVerified,
      lastVerified: resolvedLastVerified,
      isSample: Boolean(isSample),
      translations: translations || {},
    });

    if (rules && Array.isArray(rules)) {
      await CriteriaModel.findOneAndUpdate(
        { schemeId: scheme._id },
        { rules },
        { upsert: true, new: true }
      );
    }

    invalidateSchemeCache();
    res.status(201).json({ message: 'Scheme created successfully', scheme });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to create scheme' });
  }
});

// Update scheme
router.put('/schemes/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      slug,
      title,
      shortDescription,
      category,
      level,
      state,
      benefits,
      documentsRequired,
      applyUrl,
      sourceUrl,
      isActive,
      verified,
      lastVerified,
      isSample,
      translations,
      rules,
    } = req.body;

    const existing = await SchemeModel.findById(id);
    if (!existing) {
      res.status(404).json({ message: 'Scheme not found' });
      return;
    }

    const updatePatch: Record<string, any> = {
      ...(slug !== undefined && { slug: String(slug).trim().toLowerCase() }),
      ...(title !== undefined && { title: title.trim() }),
      ...(shortDescription !== undefined && { shortDescription: shortDescription.trim() }),
      ...(category !== undefined && { category }),
      ...(level !== undefined && { level }),
      ...(state !== undefined && { state }),
      ...(benefits !== undefined && { benefits: Array.isArray(benefits) ? benefits : [benefits] }),
      ...(documentsRequired !== undefined && {
        documentsRequired: Array.isArray(documentsRequired)
          ? documentsRequired
          : [documentsRequired],
      }),
      ...(applyUrl !== undefined && { applyUrl }),
      ...(sourceUrl !== undefined && { sourceUrl }),
      ...(isActive !== undefined && { isActive: Boolean(isActive) }),
      ...(isSample !== undefined && { isSample: Boolean(isSample) }),
      ...(translations !== undefined && { translations }),
    };

    if (verified !== undefined) {
      const nextVerified = Boolean(verified);
      updatePatch.verified = nextVerified;
      updatePatch.lastVerified = nextVerified
        ? lastVerified
          ? new Date(lastVerified)
          : new Date()
        : null;
    } else if (lastVerified !== undefined) {
      updatePatch.lastVerified = lastVerified ? new Date(lastVerified) : null;
    }

    const updated = await SchemeModel.findByIdAndUpdate(existing._id, updatePatch, { new: true });

    if (rules && Array.isArray(rules)) {
      await CriteriaModel.findOneAndUpdate(
        { schemeId: existing._id },
        { rules },
        { upsert: true, new: true }
      );
    }

    invalidateSchemeCache();
    res.status(200).json({ message: 'Scheme updated successfully', scheme: updated });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to update scheme' });
  }
});

// Delete scheme
router.delete('/schemes/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const existing = await SchemeModel.findById(id);
    if (!existing) {
      res.status(404).json({ message: 'Scheme not found' });
      return;
    }

    const deleted = await SchemeModel.findByIdAndDelete(existing._id);
    if (!deleted) {
      res.status(404).json({ message: 'Scheme not found' });
      return;
    }

    await CriteriaModel.deleteOne({ schemeId: existing._id });
    invalidateSchemeCache();

    res.status(200).json({ message: 'Scheme and associated criteria deleted successfully' });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to delete scheme' });
  }
});

// Update criteria rules specifically for a scheme
router.put('/criteria/:schemeId', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { schemeId } = req.params;
    const { rules } = req.body;

    if (!Array.isArray(rules)) {
      res.status(400).json({ message: 'Rules must be an array of rule objects' });
      return;
    }

    const scheme = await SchemeModel.findById(schemeId);
    if (!scheme) {
      res.status(404).json({ message: 'Scheme not found' });
      return;
    }

    const updated = await CriteriaModel.findOneAndUpdate(
      { schemeId: scheme._id },
      { rules },
      { upsert: true, new: true }
    );

    invalidateSchemeCache();
    res.status(200).json({ message: 'Eligibility criteria updated successfully', criteria: updated });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to update criteria' });
  }
});

// Get community feedback (admin only, paginated, newest first)
const getFeedbackHandler = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const type = typeof req.query.type === 'string' ? req.query.type : undefined;
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const page = parseInt(String(req.query.page || '1'), 10) || 1;
    const limit = parseInt(String(req.query.limit || '20'), 10) || 20;

    const result = await SuggestionModel.findPaginated({
      type,
      status,
      page,
      limit,
    });

    res.status(200).json(result);
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to fetch feedback' });
  }
};

router.get('/suggestions', getFeedbackHandler);
router.get('/feedback', getFeedbackHandler);

// Update feedback status only (admin only)
const patchFeedbackHandler = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const status = String(req.body?.status || '').trim() as SuggestionStatus;

    if (!ALLOWED_SUGGESTION_STATUSES.includes(status)) {
      res.status(400).json({
        message: 'Invalid status. Allowed values: new, planned, done, rejected.',
      });
      return;
    }

    const updated = await SuggestionModel.updateStatus(id, status);
    if (!updated) {
      res.status(404).json({ message: 'Feedback item not found' });
      return;
    }

    res.status(200).json({ message: 'Feedback status updated', suggestion: updated });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to update feedback status' });
  }
};

router.patch('/suggestions/:id', patchFeedbackHandler);
router.patch('/feedback/:id', patchFeedbackHandler);

// Delete feedback (admin only)
const deleteFeedbackHandler = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await SuggestionModel.deleteById(id);
    if (!deleted) {
      res.status(404).json({ message: 'Feedback item not found' });
      return;
    }

    res.status(200).json({ message: 'Feedback deleted successfully' });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to delete feedback' });
  }
};

router.delete('/suggestions/:id', deleteFeedbackHandler);
router.delete('/feedback/:id', deleteFeedbackHandler);

// List registered users (admin only, safe fields only, never passwordHash)
router.get('/users', async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await UserModel.findAll();
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ users, total: users.length });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to fetch users' });
  }
});

// Delete a non-admin user account (admin only)
router.delete('/users/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({ message: 'Valid user ID is required.' });
      return;
    }

    if (id === req.user!.id) {
      res.status(400).json({ message: 'You cannot delete your own active administrator account.' });
      return;
    }

    const existing = await UserModel.findById(id);
    if (!existing) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (existing.role === 'admin') {
      res.status(403).json({ message: 'Administrator accounts cannot be deleted here.' });
      return;
    }

    const deleted = await UserModel.deleteById(existing._id);
    if (!deleted) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json({ message: 'User account deleted successfully' });
  } catch (err: any) {
    res.status(err?.statusCode || 500).json({ message: err.message || 'Failed to delete user' });
  }
});

export default router;
