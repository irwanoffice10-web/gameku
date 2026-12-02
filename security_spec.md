# Security Specification & Hardened Rules Audit (NusaQuest TKA)

## 1. Data Invariants
1. **Default-Deny Baseline**: Every path not explicitly matched is denied (`allow read, write: if false`).
2. **Verified Admin Gate**: Writing, updating, or deleting any application entity (`portal_public`, `students`, `materials`, `glossary`, `packages`, `results`, `teacher_accounts`, `admin_config`, `admins`) requires `request.auth != null && request.auth.token.email_verified == true` and either the bootstrapped admin email (`irwanoffice10@gmail.com`) or existence in `/admins/$(request.auth.uid)`.
3. **PII Isolation**: Collections holding Personally Identifiable Information (`students`, `results`, `teacher_accounts`, `admin_config`) NEVER permit unauthenticated `get` or `list`.
4. **Public Published Gate & Query Safety**: Public reads on `materials`, `glossary`, and `packages` require `resource.data.published == true`. `allow list` rules NEVER invoke `get()` or `exists()`; they rely strictly on `resource.data.published == true`, `resource.data.ownerUid == request.auth.uid`, or verified bootstrapped admin token evaluation.
5. **Strict Blueprint Shapes & Bounds**: Every string validates `.size() <= MAX`, every list validates `.size() <= MAX`, all document IDs enforce `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), `ownerUid` / `createdAt` remain immutable on update, and `updatedAt == request.time` / `createdAt == request.time` enforce temporal integrity.
6. **Action-Based Updates**: Every `allow update` begins with `isValid[Entity](incoming())` and uses `incoming().diff(existing()).affectedKeys().hasOnly([...])` to block shadow/ghost fields.

## 2. "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Student PII Read**: `GET /students/stu-1` with `auth == null` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof Admin**: `SET /students/stu-1` with `auth.token.email == 'irwanoffice10@gmail.com'` and `auth.token.email_verified == false` -> `PERMISSION_DENIED`.
3. **Shadow / Ghost Field Injection**: `SET /packages/pkg-x` with valid fields plus `isAdminOverride: true` -> `PERMISSION_DENIED` (`keys().hasOnly(...)` fails).
4. **Privilege Self-Escalation on `/admins`**: Authenticated non-admin creates `/admins/{theirUid}` with `role: 'superadmin'` -> `PERMISSION_DENIED`.
5. **Poisoned Document ID**: `SET /materials/invalid$$id` or >128 char ID -> `PERMISSION_DENIED` (`isValidId` fails).
6. **Oversized String Exhaustion (Denial of Wallet)**: `SET /glossary/glo-1` with 1MB `definition` string -> `PERMISSION_DENIED`.
7. **Client-Spoofed Timestamp**: `CREATE /students/stu-1` with `createdAt: Timestamp(2020-01-01)` instead of `request.time` -> `PERMISSION_DENIED`.
8. **Immutable Field Mutation**: `UPDATE /packages/pkg-x` attempting to alter `createdAt` or `id` -> `PERMISSION_DENIED`.
9. **Identity Spoofing on Create**: Verified user creates `/materials/mat-1` with `ownerUid: 'other-uid'` -> `PERMISSION_DENIED`.
10. **Unpublished Draft Leak on Public List**: Anonymous user queries `/packages` without `where('published', '==', true)` when drafts (`published == false`) exist -> `PERMISSION_DENIED`.
11. **Teacher Password Hash Scraping**: Anonymous or non-admin user queries `LIST /teacher_accounts` -> `PERMISSION_DENIED`.
12. **Webhook Secret Leak on Public Portal**: Reading `/admin_config/secrets` without verified admin privileges -> `PERMISSION_DENIED`.
