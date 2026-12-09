import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCompactSchemeContext,
  normalizeMatchedSlugs,
  resolveGeminiApiKey,
  sanitizeChatText,
  validateChatPayload,
  type CompactSchemeItem,
} from '../src/utils/chatValidation';

test('sanitizeChatText normalizes whitespace and strips control characters', () => {
  assert.equal(sanitizeChatText('  Hello\u0000   world \n\t '), 'Hello world');
  assert.equal(sanitizeChatText(123), '');
});

test('validateChatPayload validates message, clamps history, and normalizes language', () => {
  assert.equal(validateChatPayload(null).valid, false);
  assert.equal(validateChatPayload({ message: '   ' }).valid, false);
  assert.equal(validateChatPayload({ message: 'x'.repeat(801) }).valid, false);

  const ok = validateChatPayload({
    message: '  Karnataka pension schemes?  ',
    language: 'KN',
    history: [
      { role: 'user', content: 'Hi' },
      { role: 'system', content: 'Ignored role' },
      { role: 'assistant', content: 'Hello! Ask me anything.' },
    ],
  });

  assert.equal(ok.valid, true);
  assert.equal(ok.data?.message, 'Karnataka pension schemes?');
  assert.equal(ok.data?.language, 'kn');
  assert.equal(ok.data?.history.length, 2);
});

test('buildCompactSchemeContext prioritizes domain-matched schemes and emits complete index', () => {
  const sampleSchemes: CompactSchemeItem[] = [
    {
      slug: 'kar-006',
      title: 'Sandhya Suraksha Yojana (Karnataka)',
      shortDescription: 'Monthly pension for senior citizens in Karnataka.',
      category: 'senior_citizens',
      level: 'state',
      state: 'Karnataka',
      benefits: ['Monthly pension'],
      documentsRequired: ['Age proof'],
      verified: true,
    },
    {
      slug: 'cen-002',
      title: 'PM-KISAN Samman Nidhi',
      shortDescription: 'Annual income support for small farmer families.',
      category: 'agriculture',
      level: 'central',
      state: 'All',
      benefits: ['₹6,000 per year'],
      documentsRequired: ['Land record'],
      verified: true,
    },
  ];

  const ctx = buildCompactSchemeContext(
    sampleSchemes,
    'Karnataka senior citizen pension',
    [],
    { state: 'Karnataka', category: ['senior_citizen'] }
  );

  assert.ok(ctx.indexLines.includes('kar-006'));
  assert.ok(ctx.indexLines.includes('cen-002'));
  assert.ok(ctx.detailedContext.indexOf('kar-006') < ctx.detailedContext.indexOf('cen-002'));
});

test('normalizeMatchedSlugs filters hallucinated slugs, deduplicates, and enforces max count', () => {
  const valid = new Set(['kar-006', 'cen-002', 'kar-001', 'cen-001', 'kar-031']);
  const normalized = normalizeMatchedSlugs(
    ['KAR-006', 'fake-slug-999', 'kar-006', 'cen-002', 'kar-001', 'cen-001', 'kar-031'],
    valid,
    4
  );

  assert.deepEqual(normalized, ['kar-006', 'cen-002', 'kar-001', 'cen-001']);
});

test('validateChatPayload and buildCompactSchemeContext support Telugu (te) and Telugu script queries', () => {
  const tePayload = validateChatPayload({
    message: 'తల్లికి వందనం పథకం వివరాలు',
    language: 'TE',
  });
  assert.equal(tePayload.valid, true);
  assert.equal(tePayload.data?.language, 'te');

  const schemes: CompactSchemeItem[] = [
    {
      slug: 'cen-002',
      title: 'PM-KISAN',
      shortDescription: 'Farmer income support.',
      category: 'agriculture',
      level: 'central',
      state: 'All',
      benefits: ['₹6,000/yr'],
      documentsRequired: ['Land record'],
      verified: false,
    },
    {
      slug: 'ap-001',
      title: 'Talliki Vandanam (Andhra Pradesh)',
      shortDescription: 'Annual educational assistance for school-going children.',
      category: 'education',
      level: 'state',
      state: 'Andhra Pradesh',
      benefits: ['₹15,000 per child'],
      documentsRequired: ['School bonafide'],
      verified: false,
      translations: {
        te: { title: 'తల్లికి వందనం పథకం (ఆంధ్రప్రదేశ్)' },
      },
    },
  ];

  const ctx = buildCompactSchemeContext(schemes, 'తల్లికి వందనం పథకం', [], {
    state: 'Andhra Pradesh',
  });
  assert.ok(ctx.detailedContext.indexOf('ap-001') < ctx.detailedContext.indexOf('cen-002'));
});

test('resolveGeminiApiKey strips surrounding quotes and ignores placeholder keys', () => {
  assert.equal(resolveGeminiApiKey({ GEMINI_API_KEY: '  "test-key-123"  ' }), 'test-key-123');
  assert.equal(resolveGeminiApiKey({ GEMINI_API_KEY: "'test-key-456'" }), 'test-key-456');
  assert.equal(resolveGeminiApiKey({ GEMINI_API_KEY: 'MY_GEMINI_API_KEY' }), '');
  assert.equal(resolveGeminiApiKey({ GEMINI_API_KEY: '   ', GOOGLE_API_KEY: 'fallback-key' }), 'fallback-key');
  assert.equal(resolveGeminiApiKey({}), '');
});

