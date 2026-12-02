// Security verification specification & test matrix for NusaQuest TKA Firestore Rules.
// Verifies the Dirty Dozen payloads against the hardened rule invariants.

export interface DirtyDozenCase {
  id: string;
  targetPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expectedOutcome: 'PERMISSION_DENIED';
  enforcedByRule: string;
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 'DD-01',
    targetPath: '/students/stu-x-1',
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'PII Isolation: isAdmin() required on /students',
  },
  {
    id: 'DD-02',
    targetPath: '/students/stu-x-1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Email Spoofing Guard: request.auth.token.email_verified == true',
    payload: { id: 'stu-x-1', nis: '240101', nisn: '0081001001', name: 'Spoof' },
  },
  {
    id: 'DD-03',
    targetPath: '/packages/pkg-x-1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Shadow Field Guard: data.keys().hasOnly([...])',
    payload: { id: 'pkg-x-1', isGhostAdmin: true },
  },
  {
    id: 'DD-04',
    targetPath: '/admins/attackerUid',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Self-Assigned Role Block: isAdmin() required on /admins',
    payload: { uid: 'attackerUid', role: 'superadmin' },
  },
  {
    id: 'DD-05',
    targetPath: '/materials/bad..id$$',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Path Poisoning Guard: isValidId(materialId)',
  },
  {
    id: 'DD-06',
    targetPath: '/glossary/glo-1',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Boundary Limit: data.definition.size() <= 2000',
    payload: { definition: 'x'.repeat(2001) },
  },
  {
    id: 'DD-07',
    targetPath: '/students/stu-1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Temporal Integrity: incoming().createdAt == request.time',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
  },
  {
    id: 'DD-08',
    targetPath: '/packages/pkg-x-1',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Immortal Field: incoming().createdAt == existing().createdAt && affectedKeys().hasOnly([...])',
    payload: { createdAt: '2021-01-01T00:00:00Z' },
  },
  {
    id: 'DD-09',
    targetPath: '/materials/mat-1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Identity Integrity: incoming().ownerUid == request.auth.uid',
    payload: { ownerUid: 'anotherUserUid' },
  },
  {
    id: 'DD-10',
    targetPath: '/packages',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Secure List Query: existing().published == true required for non-admin queries',
  },
  {
    id: 'DD-11',
    targetPath: '/teacher_accounts',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Credential Isolation: isVerifiedBootstrappedAdmin() || existing().ownerUid == request.auth.uid',
  },
  {
    id: 'DD-12',
    targetPath: '/admin_config/sync_state',
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
    enforcedByRule: 'Secret Isolation: isAdmin() required on /admin_config',
  },
];
