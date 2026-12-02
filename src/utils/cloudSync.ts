import {
  Timestamp,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  ExamResult,
  ExamSettings,
  GlossaryCard,
  MaterialItem,
  QuestionPackage,
  Student,
  SubjectItem,
  TeacherAccount,
} from '../types';
import { isStudentActiveStatus } from './security';
import { OperationType, auth, db, handleFirestoreError } from './firebase';

export type CloudSyncMode = 'draft_and_deploy' | 'draft_only';

export type CloudSyncState = {
  status: 'idle' | 'syncing' | 'synced' | 'pending_auth' | 'error';
  message: string;
  lastSyncedAt: string | null;
  draftRevision: number;
  deployedRevision: number;
  hasPendingChanges: boolean;
};

export interface PortalSnapshotData {
  students: Student[];
  materials: MaterialItem[];
  glossary: GlossaryCard[];
  packages: QuestionPackage[];
  settings: ExamSettings;
  results: ExamResult[];
  accounts: TeacherAccount[];
}

export interface PublicPortalPayload {
  settings?: ExamSettings;
  materials?: MaterialItem[];
  glossary?: GlossaryCard[];
  packages?: QuestionPackage[];
}

export interface CloudSyncResult {
  merged: PortalSnapshotData;
  draftRevision: number;
  deployedRevision: number;
  pushedCount: number;
  pulledCount: number;
  syncedAt: string;
}

const PENDING_DIRTY_KEY = 'nusaquest_cloud_pending_dirty_v1';
const PENDING_DELETES_KEY = 'nusaquest_cloud_pending_deletes_v1';
const SYNC_META_KEY = 'nusaquest_cloud_sync_meta_v1';

interface PendingDeletes {
  students: string[];
  materials: string[];
  glossary: string[];
  packages: string[];
  results: string[];
  accounts: string[];
}

const EMPTY_DELETES: PendingDeletes = {
  students: [],
  materials: [],
  glossary: [],
  packages: [],
  results: [],
  accounts: [],
};

function clip(val: unknown, maxLen: number): string {
  const s = String(val ?? '');
  return s.length > maxLen ? s.slice(0, maxLen) : s;
}

function safeDocId(rawId: unknown, fallbackPrefix: string): string {
  const cleaned = String(rawId ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const base = cleaned || `${fallbackPrefix}-${Date.now()}`;
  return base.slice(0, 128);
}

export function readSyncMeta(): {
  lastSyncedAt: string | null;
  draftRevision: number;
  deployedRevision: number;
} {
  try {
    const raw = localStorage.getItem(SYNC_META_KEY);
    if (!raw) return { lastSyncedAt: null, draftRevision: 1, deployedRevision: 1 };
    const parsed = JSON.parse(raw) as {
      lastSyncedAt?: string | null;
      draftRevision?: number;
      deployedRevision?: number;
    };
    return {
      lastSyncedAt: parsed.lastSyncedAt ?? null,
      draftRevision: Number(parsed.draftRevision) || 1,
      deployedRevision: Number(parsed.deployedRevision) || 1,
    };
  } catch {
    return { lastSyncedAt: null, draftRevision: 1, deployedRevision: 1 };
  }
}

export function writeSyncMeta(meta: {
  lastSyncedAt: string | null;
  draftRevision: number;
  deployedRevision: number;
}): void {
  try {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage issues
  }
}

export function hasPendingCloudDirty(): boolean {
  try {
    return localStorage.getItem(PENDING_DIRTY_KEY) === '1';
  } catch {
    return false;
  }
}

export function markPendingCloudDirty(dirty: boolean): void {
  try {
    if (dirty) {
      localStorage.setItem(PENDING_DIRTY_KEY, '1');
    } else {
      localStorage.removeItem(PENDING_DIRTY_KEY);
    }
  } catch {
    // Ignore storage issues
  }
}

function readPendingDeletes(): PendingDeletes {
  try {
    const raw = localStorage.getItem(PENDING_DELETES_KEY);
    if (!raw) return { ...EMPTY_DELETES };
    const parsed = JSON.parse(raw) as Partial<PendingDeletes>;
    return {
      students: Array.isArray(parsed.students) ? parsed.students : [],
      materials: Array.isArray(parsed.materials) ? parsed.materials : [],
      glossary: Array.isArray(parsed.glossary) ? parsed.glossary : [],
      packages: Array.isArray(parsed.packages) ? parsed.packages : [],
      results: Array.isArray(parsed.results) ? parsed.results : [],
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
    };
  } catch {
    return { ...EMPTY_DELETES };
  }
}

function writePendingDeletes(deletes: PendingDeletes): void {
  try {
    localStorage.setItem(PENDING_DELETES_KEY, JSON.stringify(deletes));
  } catch {
    // Ignore storage issues
  }
}

export function recordDeletedEntityIds(
  bucket: keyof PendingDeletes,
  prevIds: string[],
  nextIds: string[]
): void {
  const nextSet = new Set(nextIds);
  const removed = prevIds.filter((id) => !nextSet.has(id)).map((id) => safeDocId(id, bucket));
  const current = readPendingDeletes();
  const merged = Array.from(new Set([...current[bucket], ...removed])).filter(
    (id) => !nextSet.has(id)
  );
  current[bucket] = merged;
  writePendingDeletes(current);
}

interface ExistingDocMeta {
  ownerUid: string;
  createdAt: Timestamp | ReturnType<typeof serverTimestamp>;
}

async function fetchCollectionMetaAndDocs(
  collectionPath: string,
  uid: string,
  isBootstrappedAdminEmail: boolean
): Promise<{
  docs: Array<Record<string, unknown>>;
  metaMap: Map<string, ExistingDocMeta>;
}> {
  try {
    const colRef = collection(db, collectionPath);
    const snap = isBootstrappedAdminEmail
      ? await getDocs(colRef)
      : await getDocs(query(colRef, where('ownerUid', '==', uid)));
    const docs: Array<Record<string, unknown>> = [];
    const metaMap = new Map<string, ExistingDocMeta>();
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Record<string, unknown>;
      docs.push(data);
      const ownerUid = typeof data.ownerUid === 'string' && data.ownerUid ? data.ownerUid : uid;
      const createdAt =
        data.createdAt instanceof Timestamp ? data.createdAt : serverTimestamp();
      metaMap.set(docSnap.id, { ownerUid, createdAt });
    });
    return { docs, metaMap };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionPath);
  }
}

type BatchOp =
  | { type: 'set'; path: string; id: string; data: Record<string, unknown> }
  | { type: 'delete'; path: string; id: string };

async function commitBatchedOps(ops: BatchOp[]): Promise<void> {
  const CHUNK_SIZE = 350;
  for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
    const chunk = ops.slice(i, i + CHUNK_SIZE);
    const batch = writeBatch(db);
    for (const op of chunk) {
      const ref = doc(db, op.path, op.id);
      if (op.type === 'set') {
        batch.set(ref, op.data);
      } else {
        batch.delete(ref);
      }
    }
    const firstOp = chunk[0];
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(
        error,
        firstOp?.type === 'delete' ? OperationType.DELETE : OperationType.WRITE,
        firstOp ? `${firstOp.path}/${firstOp.id}` : 'batch'
      );
    }
  }
}

function buildStudentPayload(
  s: Student,
  uid: string,
  meta?: ExistingDocMeta
): { id: string; data: Record<string, unknown> } {
  const id = safeDocId(s.id, 'stu');
  const grade = s.grade === 'XI' || s.grade === 'XII' ? s.grade : 'X';
  const payload: Record<string, unknown> = {
    id,
    nis: clip(s.nis || id, 40) || id,
    nisn: clip(s.nisn || id, 40) || id,
    name: clip(s.name || 'Peserta', 160) || 'Peserta',
    grade,
    absentNo: clip(s.absentNo ?? '', 20),
    status: isStudentActiveStatus(s.status) ? 'Aktif' : 'Nonaktif',
    ownerUid: meta?.ownerUid || uid,
    updatedBy: uid,
    createdAt: meta?.createdAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (s.className !== undefined) payload.className = clip(s.className, 60);
  if (s.tempatLahir !== undefined) payload.tempatLahir = clip(s.tempatLahir, 120);
  if (s.tanggalLahir !== undefined) payload.tanggalLahir = clip(s.tanggalLahir, 40);
  if (s.email !== undefined) payload.email = clip(s.email, 180);
  if (s.foto !== undefined && s.foto.length <= 400000) payload.foto = s.foto;
  if (s.alamat !== undefined) payload.alamat = clip(s.alamat, 400);
  if (s.noHp !== undefined) payload.noHp = clip(s.noHp, 40);
  if (s.jenisKelamin !== undefined) payload.jenisKelamin = clip(s.jenisKelamin, 10);
  if (s.waliKelas !== undefined) payload.waliKelas = clip(s.waliKelas, 160);
  if (s.guruBk !== undefined) payload.guruBk = clip(s.guruBk, 160);
  if (s.tahunAjaran !== undefined) payload.tahunAjaran = clip(s.tahunAjaran, 30);
  return { id, data: payload };
}

function buildMaterialPayload(
  m: MaterialItem,
  uid: string,
  published: boolean,
  meta?: ExistingDocMeta
): { id: string; data: Record<string, unknown> } {
  const id = safeDocId(m.id, 'mat');
  const targetGrade =
    m.targetGrade === 'X' || m.targetGrade === 'XI' || m.targetGrade === 'XII'
      ? m.targetGrade
      : 'Semua';
  const payload: Record<string, unknown> = {
    id,
    title: clip(m.title || 'Modul Belajar', 200) || 'Modul Belajar',
    subject: clip(m.subject || 'Sosiologi', 100) || 'Sosiologi',
    targetGrade,
    summary: clip(m.summary ?? '', 2000),
    kisiKisi: (Array.isArray(m.kisiKisi) ? m.kisiKisi : [])
      .slice(0, 50)
      .map((k) => clip(k, 500)),
    sections: (Array.isArray(m.sections) ? m.sections : []).slice(0, 50).map((sec) => ({
      title: clip(sec.title, 200),
      content: clip(sec.content, 5000),
    })),
    published,
    ownerUid: meta?.ownerUid || uid,
    updatedBy: uid,
    createdAt: meta?.createdAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (m.externalUrl !== undefined) payload.externalUrl = clip(m.externalUrl, 2000);
  if (m.uploadedDataUrl !== undefined && m.uploadedDataUrl.length <= 680000) {
    payload.uploadedDataUrl = m.uploadedDataUrl;
  }
  if (m.uploadedFileName !== undefined) payload.uploadedFileName = clip(m.uploadedFileName, 260);
  if (m.uploadedMimeType !== undefined) payload.uploadedMimeType = clip(m.uploadedMimeType, 120);
  if (m.htmlContent !== undefined) payload.htmlContent = clip(m.htmlContent, 140000);
  if (m.updatedAt !== undefined) payload.updatedAtLabel = clip(m.updatedAt, 60);
  return { id, data: payload };
}

function buildGlossaryPayload(
  g: GlossaryCard,
  uid: string,
  published: boolean,
  meta?: ExistingDocMeta
): { id: string; data: Record<string, unknown> } {
  const id = safeDocId(g.id, 'glo');
  const targetGrade =
    g.targetGrade === 'X' || g.targetGrade === 'XI' || g.targetGrade === 'XII'
      ? g.targetGrade
      : 'Semua';
  return {
    id,
    data: {
      id,
      term: clip(g.term || 'Istilah', 160) || 'Istilah',
      targetGrade,
      category: clip(g.category ?? '', 100),
      definition: clip(g.definition ?? '', 2000),
      applicationTip: clip(g.applicationTip ?? '', 2000),
      published,
      ownerUid: meta?.ownerUid || uid,
      updatedBy: uid,
      createdAt: meta?.createdAt || serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
  };
}

function buildPackagePayload(
  p: QuestionPackage,
  uid: string,
  published: boolean,
  meta?: ExistingDocMeta
): { id: string; data: Record<string, unknown> } {
  const id = safeDocId(p.id, 'pkg');
  const targetGrade =
    p.targetGrade === 'X' || p.targetGrade === 'XI' || p.targetGrade === 'XII'
      ? p.targetGrade
      : 'Semua';
  const payload: Record<string, unknown> = {
    id,
    code: clip(p.code || 'PKT', 40) || 'PKT',
    title: clip(p.title || 'Paket Soal', 200) || 'Paket Soal',
    targetGrade,
    active: Boolean(p.active),
    shuffleOptions: Boolean(p.shuffleOptions),
    questionsPerSession: Math.min(200, Math.max(1, Number(p.questionsPerSession) || 10)),
    questions: (Array.isArray(p.questions) ? p.questions : []).slice(0, 200),
    published,
    ownerUid: meta?.ownerUid || uid,
    updatedBy: uid,
    createdAt: meta?.createdAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (p.subject !== undefined) payload.subject = clip(p.subject, 100);
  return { id, data: payload };
}

function buildResultPayload(
  r: ExamResult,
  uid: string,
  meta?: ExistingDocMeta
): { id: string; data: Record<string, unknown> } {
  const id = safeDocId(r.id, 'res');
  const grade = r.grade === 'XI' || r.grade === 'XII' ? r.grade : 'X';
  const gameMode =
    r.gameMode === 'platformer' ||
    r.gameMode === 'slingshot' ||
    r.gameMode === 'defense' ||
    r.gameMode === 'direct'
      ? r.gameMode
      : 'direct';
  const payload: Record<string, unknown> = {
    id,
    nis: clip(r.nis || id, 40) || id,
    nisn: clip(r.nisn || id, 40) || id,
    studentName: clip(r.studentName || 'Peserta', 160) || 'Peserta',
    grade,
    absentNo: clip(r.absentNo ?? '', 20),
    packageId: safeDocId(r.packageId, 'pkg'),
    packageCode: clip(r.packageCode ?? '', 40),
    packageTitle: clip(r.packageTitle ?? '', 200),
    gameMode,
    score: Math.min(100, Math.max(0, Number(r.score) || 0)),
    correctCount: Math.max(0, Number(r.correctCount) || 0),
    wrongCount: Math.max(0, Number(r.wrongCount) || 0),
    totalQuestions: Math.max(0, Number(r.totalQuestions) || 0),
    durationUsedSeconds: Math.max(0, Number(r.durationUsedSeconds) || 0),
    status: r.status === 'TUNTAS' ? 'TUNTAS' : 'REMEDIAL',
    completedAt: clip(r.completedAt ?? '', 60),
    answers: (Array.isArray(r.answers) ? r.answers : []).slice(0, 200),
    ownerUid: meta?.ownerUid || uid,
    updatedBy: uid,
    createdAt: meta?.createdAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (r.subject !== undefined) payload.subject = clip(r.subject, 100);
  return { id, data: payload };
}

function buildAccountPayload(
  a: TeacherAccount,
  uid: string,
  meta?: ExistingDocMeta
): { id: string; data: Record<string, unknown> } {
  const id = safeDocId(a.id, 'acc');
  return {
    id,
    data: {
      id,
      username: clip(a.username || id, 80) || id,
      passwordHash: clip(a.passwordHash || 'h_0', 128) || 'h_0',
      fullName: clip(a.fullName || 'Guru', 160) || 'Guru',
      role: a.role === 'superadmin' ? 'superadmin' : 'guru',
      ownerUid: meta?.ownerUid || uid,
      updatedBy: uid,
      createdAt: meta?.createdAt || serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
  };
}

function buildPublicSettingsPayload(
  settings: ExamSettings,
  uid: string,
  published: boolean,
  meta?: ExistingDocMeta
): Record<string, unknown> {
  const subjects: SubjectItem[] = Array.isArray(settings.subjects)
    ? settings.subjects.slice(0, 50)
    : [];
  const payload: Record<string, unknown> = {
    durationMinutes: Math.min(300, Math.max(1, Number(settings.durationMinutes) || 30)),
    scheduleEnabled: Boolean(settings.scheduleEnabled),
    startTime: clip(settings.startTime || '07:00', 10),
    endTime: clip(settings.endTime || '17:00', 10),
    hardCutoff: Boolean(settings.hardCutoff),
    gamePolicy: settings.gamePolicy === 'locked_by_grade' ? 'locked_by_grade' : 'free',
    subjects,
    showSubjectsOnLanding: settings.showSubjectsOnLanding !== false,
    showSubjectsInLobby: settings.showSubjectsInLobby !== false,
    published,
    ownerUid: meta?.ownerUid || uid,
    updatedBy: uid,
    createdAt: meta?.createdAt || serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (settings.brandName !== undefined) payload.brandName = clip(settings.brandName, 100);
  if (settings.brandLogoUrl !== undefined && settings.brandLogoUrl.length <= 240000) {
    payload.brandLogoUrl = settings.brandLogoUrl;
  }
  if (settings.heroKicker !== undefined) payload.heroKicker = clip(settings.heroKicker, 200);
  if (settings.heroTitleLine1 !== undefined) {
    payload.heroTitleLine1 = clip(settings.heroTitleLine1, 120);
  }
  if (settings.heroTitleLine2 !== undefined) {
    payload.heroTitleLine2 = clip(settings.heroTitleLine2, 120);
  }
  if (settings.heroSubtitle !== undefined) payload.heroSubtitle = clip(settings.heroSubtitle, 500);
  return payload;
}

function stripCloudMeta<T>(docData: Record<string, unknown>): T {
  const copy = { ...docData };
  delete copy.ownerUid;
  delete copy.updatedBy;
  delete copy.createdAt;
  delete copy.updatedAt;
  delete copy.published;
  if ('updatedAtLabel' in copy) {
    copy.updatedAt = copy.updatedAtLabel;
    delete copy.updatedAtLabel;
  }
  return copy as unknown as T;
}

async function ensureAdminDocRegistered(uid: string, email: string, displayName: string) {
  const adminRef = doc(db, 'admins', uid);
  try {
    const snap = await getDoc(adminRef);
    const role = email.toLowerCase() === 'irwanoffice10@gmail.com' ? 'superadmin' : 'guru';
    if (!snap.exists()) {
      await setDoc(adminRef, {
        uid,
        email: clip(email, 180),
        role,
        fullName: clip(displayName || email, 150),
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `admins/${uid}`);
  }
}

export async function fetchPublicPortalFromCloud(): Promise<PublicPortalPayload> {
  const payload: PublicPortalPayload = {};
  try {
    const settingsSnap = await getDoc(doc(db, 'portal_public', 'settings'));
    if (settingsSnap.exists()) {
      const raw = settingsSnap.data() as Record<string, unknown>;
      if (raw.published === true) {
        const clean = stripCloudMeta<ExamSettings>(raw);
        payload.settings = { ...clean, webhookUrl: '' };
      }
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (!msg.includes('permission') && !msg.includes('offline')) {
      handleFirestoreError(error, OperationType.GET, 'portal_public/settings');
    }
    return payload;
  }

  try {
    const [matSnap, gloSnap, pkgSnap] = await Promise.all([
      getDocs(query(collection(db, 'materials'), where('published', '==', true))),
      getDocs(query(collection(db, 'glossary'), where('published', '==', true))),
      getDocs(query(collection(db, 'packages'), where('published', '==', true))),
    ]);

    if (!matSnap.empty) {
      payload.materials = matSnap.docs.map((d) =>
        stripCloudMeta<MaterialItem>(d.data() as Record<string, unknown>)
      );
    }
    if (!gloSnap.empty) {
      payload.glossary = gloSnap.docs.map((d) =>
        stripCloudMeta<GlossaryCard>(d.data() as Record<string, unknown>)
      );
    }
    if (!pkgSnap.empty) {
      payload.packages = pkgSnap.docs.map((d) =>
        stripCloudMeta<QuestionPackage>(d.data() as Record<string, unknown>)
      );
    }
  } catch {
    // Public fallback stays local if offline or not yet deployed
  }

  return payload;
}

export async function syncCloudDatabase(
  localData: PortalSnapshotData,
  options: { mode?: CloudSyncMode; pushLocal?: boolean } = {}
): Promise<CloudSyncResult> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Akun Google Admin belum terverifikasi. Silakan hubungkan Google Auth terlebih dahulu.');
  }

  const uid = user.uid;
  const email = user.email || '';
  const isBootstrappedAdmin = email.toLowerCase() === 'irwanoffice10@gmail.com';
  const mode: CloudSyncMode = options.mode || 'draft_and_deploy';
  const publishNow = mode === 'draft_and_deploy';

  await ensureAdminDocRegistered(uid, email, user.displayName || 'Admin NusaQuest');

  // 1. Read remote metadata & docs across all collections
  const [
    remoteStudents,
    remoteMaterials,
    remoteGlossary,
    remotePackages,
    remoteResults,
    remoteAccounts,
    remotePublicSnap,
    remoteConfigSnap,
  ] = await Promise.all([
    fetchCollectionMetaAndDocs('students', uid, isBootstrappedAdmin),
    fetchCollectionMetaAndDocs('materials', uid, isBootstrappedAdmin),
    fetchCollectionMetaAndDocs('glossary', uid, isBootstrappedAdmin),
    fetchCollectionMetaAndDocs('packages', uid, isBootstrappedAdmin),
    fetchCollectionMetaAndDocs('results', uid, isBootstrappedAdmin),
    fetchCollectionMetaAndDocs('teacher_accounts', uid, isBootstrappedAdmin),
    (async () => {
      try {
        return await getDoc(doc(db, 'portal_public', 'settings'));
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'portal_public/settings');
      }
    })(),
    (async () => {
      try {
        return await getDoc(doc(db, 'admin_config', 'sync_state'));
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, 'admin_config/sync_state');
      }
    })(),
  ]);

  const deletes = readPendingDeletes();
  const shouldPush = options.pushLocal !== false || hasPendingCloudDirty();
  const ops: BatchOp[] = [];
  let pulledCount = 0;

  // Determine merged datasets cleanly
  const mergeById = <T extends { id: string }>(
    localList: T[],
    remoteRaw: Array<Record<string, unknown>>,
    deletedIds: string[]
  ): T[] => {
    const deletedSet = new Set(deletedIds);
    const map = new Map<string, T>();
    for (const r of remoteRaw) {
      const item = stripCloudMeta<T>(r);
      if (item && item.id && !deletedSet.has(safeDocId(item.id, 'item'))) {
        map.set(safeDocId(item.id, 'item'), item);
      }
    }
    if (shouldPush || map.size === 0) {
      for (const item of localList) {
        map.set(safeDocId(item.id, 'item'), item);
      }
    } else {
      pulledCount += map.size;
    }
    return Array.from(map.values());
  };

  const mergedStudents = mergeById(localData.students, remoteStudents.docs, deletes.students);
  const mergedMaterials = mergeById(localData.materials, remoteMaterials.docs, deletes.materials);
  const mergedGlossary = mergeById(localData.glossary, remoteGlossary.docs, deletes.glossary);
  const mergedPackages = mergeById(localData.packages, remotePackages.docs, deletes.packages);
  const mergedResults = mergeById(localData.results, remoteResults.docs, deletes.results);
  const mergedAccounts = mergeById(localData.accounts, remoteAccounts.docs, deletes.accounts);

  let mergedSettings = { ...localData.settings };
  if (!shouldPush && remotePublicSnap.exists()) {
    const remoteSet = stripCloudMeta<ExamSettings>(
      remotePublicSnap.data() as Record<string, unknown>
    );
    mergedSettings = { ...mergedSettings, ...remoteSet };
  }
  if (!shouldPush && remoteConfigSnap.exists()) {
    const cfg = remoteConfigSnap.data() as Record<string, unknown>;
    if (typeof cfg.webhookUrl === 'string') {
      mergedSettings.webhookUrl = cfg.webhookUrl;
    }
  }

  // Queue upserts & deletes
  for (const s of mergedStudents) {
    const { id, data } = buildStudentPayload(s, uid, remoteStudents.metaMap.get(safeDocId(s.id, 'stu')));
    ops.push({ type: 'set', path: 'students', id, data });
  }
  for (const delId of deletes.students) {
    if (remoteStudents.metaMap.has(delId)) {
      ops.push({ type: 'delete', path: 'students', id: delId });
    }
  }

  for (const m of mergedMaterials) {
    const { id, data } = buildMaterialPayload(
      m,
      uid,
      publishNow,
      remoteMaterials.metaMap.get(safeDocId(m.id, 'mat'))
    );
    ops.push({ type: 'set', path: 'materials', id, data });
  }
  for (const delId of deletes.materials) {
    if (remoteMaterials.metaMap.has(delId)) {
      ops.push({ type: 'delete', path: 'materials', id: delId });
    }
  }

  for (const g of mergedGlossary) {
    const { id, data } = buildGlossaryPayload(
      g,
      uid,
      publishNow,
      remoteGlossary.metaMap.get(safeDocId(g.id, 'glo'))
    );
    ops.push({ type: 'set', path: 'glossary', id, data });
  }
  for (const delId of deletes.glossary) {
    if (remoteGlossary.metaMap.has(delId)) {
      ops.push({ type: 'delete', path: 'glossary', id: delId });
    }
  }

  for (const p of mergedPackages) {
    const { id, data } = buildPackagePayload(
      p,
      uid,
      publishNow,
      remotePackages.metaMap.get(safeDocId(p.id, 'pkg'))
    );
    ops.push({ type: 'set', path: 'packages', id, data });
  }
  for (const delId of deletes.packages) {
    if (remotePackages.metaMap.has(delId)) {
      ops.push({ type: 'delete', path: 'packages', id: delId });
    }
  }

  for (const r of mergedResults) {
    const { id, data } = buildResultPayload(r, uid, remoteResults.metaMap.get(safeDocId(r.id, 'res')));
    ops.push({ type: 'set', path: 'results', id, data });
  }
  for (const delId of deletes.results) {
    if (remoteResults.metaMap.has(delId)) {
      ops.push({ type: 'delete', path: 'results', id: delId });
    }
  }

  for (const a of mergedAccounts) {
    const { id, data } = buildAccountPayload(
      a,
      uid,
      remoteAccounts.metaMap.get(safeDocId(a.id, 'acc'))
    );
    ops.push({ type: 'set', path: 'teacher_accounts', id, data });
  }
  for (const delId of deletes.accounts) {
    if (remoteAccounts.metaMap.has(delId)) {
      ops.push({ type: 'delete', path: 'teacher_accounts', id: delId });
    }
  }

  // Public settings doc
  const publicMeta: ExistingDocMeta | undefined = remotePublicSnap.exists()
    ? {
        ownerUid: String(remotePublicSnap.data().ownerUid || uid),
        createdAt:
          remotePublicSnap.data().createdAt instanceof Timestamp
            ? (remotePublicSnap.data().createdAt as Timestamp)
            : serverTimestamp(),
      }
    : undefined;
  ops.push({
    type: 'set',
    path: 'portal_public',
    id: 'settings',
    data: buildPublicSettingsPayload(mergedSettings, uid, publishNow, publicMeta),
  });

  // Private admin sync_state & webhook doc
  const prevConfig = remoteConfigSnap.exists()
    ? (remoteConfigSnap.data() as Record<string, unknown>)
    : null;
  const currentMeta = readSyncMeta();
  const nextDraftRev =
    Math.max(Number(prevConfig?.draftRevision) || 0, currentMeta.draftRevision) + 1;
  const nextDeployedRev = publishNow
    ? Math.max(Number(prevConfig?.deployedRevision) || 0, nextDraftRev)
    : Math.max(Number(prevConfig?.deployedRevision) || 0, currentMeta.deployedRevision);

  const syncedAt = new Date().toISOString();
  ops.push({
    type: 'set',
    path: 'admin_config',
    id: 'sync_state',
    data: {
      webhookUrl: clip(mergedSettings.webhookUrl || '', 2000),
      draftRevision: nextDraftRev,
      deployedRevision: nextDeployedRev,
      syncMode: mode,
      lastSyncSummary: clip(
        `${mergedStudents.length} siswa, ${mergedPackages.length} paket, ${mergedMaterials.length} materi (${publishNow ? 'Draf & Deploy' : 'Draf'})`,
        300
      ),
      ownerUid: String(prevConfig?.ownerUid || uid),
      updatedBy: uid,
      createdAt:
        prevConfig?.createdAt instanceof Timestamp ? prevConfig.createdAt : serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
  });

  await commitBatchedOps(ops);
  writePendingDeletes({ ...EMPTY_DELETES });
  markPendingCloudDirty(false);
  writeSyncMeta({
    lastSyncedAt: syncedAt,
    draftRevision: nextDraftRev,
    deployedRevision: nextDeployedRev,
  });

  return {
    merged: {
      students: mergedStudents,
      materials: mergedMaterials,
      glossary: mergedGlossary,
      packages: mergedPackages,
      settings: mergedSettings,
      results: mergedResults,
      accounts: mergedAccounts,
    },
    draftRevision: nextDraftRev,
    deployedRevision: nextDeployedRev,
    pushedCount: ops.length,
    pulledCount,
    syncedAt,
  };
}
