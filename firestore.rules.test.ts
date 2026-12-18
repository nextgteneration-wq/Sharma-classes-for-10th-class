/**
 * Phase 0 Security Test Suite — Dirty Dozen Adversarial Payloads
 * Verifies firestore.rules rejects unauthorized role escalations, PII reads,
 * shadow fields, forged timestamps, ID poisoning, and non-admin CMS mutations.
 */
export interface SecurityTestCase {
  id: number;
  name: string;
  collection: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  actor: 'studentA' | 'unverifiedSpoofAdmin' | 'anonymous';
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Self-Admin Registration',
    collection: '/students/studentA',
    operation: 'create',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'studentA', role: 'admin', displayName: 'Attacker', email: 'a@example.com' },
  },
  {
    id: 2,
    name: 'Role Escalation Update',
    collection: '/students/studentA',
    operation: 'update',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { role: 'admin' },
  },
  {
    id: 3,
    name: 'Shadow Field Injection',
    collection: '/students/studentA',
    operation: 'update',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { isPremium: true },
  },
  {
    id: 4,
    name: 'Cross-Student PII Read',
    collection: '/students/studentB',
    operation: 'get',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Unscoped Student List Scrape',
    collection: '/students',
    operation: 'list',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Spoofed Admin Email (Unverified)',
    collection: '/cmsSubjects/custom_bio',
    operation: 'create',
    actor: 'unverifiedSpoofAdmin',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'custom_bio', nameEn: 'Spoofed', isPublished: true },
  },
  {
    id: 7,
    name: 'Forged Test Scorecard Owner',
    collection: '/testResults/res_forged',
    operation: 'create',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'res_forged', studentId: 'studentB', score: 10, totalQuestions: 10 },
  },
  {
    id: 8,
    name: 'Scorecard Tampering After Completion',
    collection: '/testResults/res_1',
    operation: 'update',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { score: 10, percentage: 100 },
  },
  {
    id: 9,
    name: 'Client-Forged Timestamp',
    collection: '/testResults/res_2',
    operation: 'create',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'res_2', studentId: 'studentA', createdAt: '2020-01-01T00:00:00Z' },
  },
  {
    id: 10,
    name: 'ID Poisoning Attack',
    collection: '/testResults/bad$id..hack',
    operation: 'create',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Non-Admin CMS Write',
    collection: '/cmsChapters/ch_fake',
    operation: 'create',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'ch_fake', subjectId: 'math', isPublished: true },
  },
  {
    id: 12,
    name: 'Array & Payload Exhaustion',
    collection: '/students/studentA',
    operation: 'update',
    actor: 'studentA',
    expected: 'PERMISSION_DENIED',
    payload: { displayName: 'A'.repeat(250), completedChapters: Array.from({ length: 210 }, (_, i) => `c${i}`) },
  },
];
