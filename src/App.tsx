import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import type { User } from 'firebase/auth';
import { AdminDashboard } from './components/AdminDashboard';
import { DualModeViewer } from './components/DualModeViewer';
import { LandingPage } from './components/LandingPage';
import { ResultScreen } from './components/ResultScreen';
import { StudentLobby } from './components/StudentLobby';
import { AuthModalRole, UnifiedAuthModal } from './components/UnifiedAuthModal';
import {
  ConfirmModal,
  ConfirmState,
  ToastContainer,
  ToastMessage,
  ToastType,
} from './components/ToastConfirm';
import { GameArena } from './components/games/GameArena';
import {
  ActiveAdminSession,
  ExamResult,
  ExamSettings,
  GameMode,
  GlossaryCard,
  GradeLevel,
  MaterialItem,
  QuestionPackage,
  Student,
  TargetClass,
  TeacherAccount,
} from './types';
import {
  isStudentActiveStatus,
  isStudentIdMatch,
  resolvePortalBranding,
  sanitizeUrl,
} from './utils/security';
import { assignAntiCheatPackage, storage } from './utils/storage';
import {
  CloudSyncMode,
  CloudSyncState,
  PortalSnapshotData,
  fetchPublicPortalFromCloud,
  hasPendingCloudDirty,
  markPendingCloudDirty,
  readSyncMeta,
  recordDeletedEntityIds,
  syncCloudDatabase,
} from './utils/cloudSync';
import {
  auth,
  parseCloudSyncError,
  signInCloudAdminWithGoogle,
  signOutCloudAdmin,
  subscribeCloudAuth,
  testFirestoreConnection,
} from './utils/firebase';

type AppView = 'landing' | 'lobby' | 'game' | 'result' | 'admin';

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => storage.getStudents());
  const [materials, setMaterials] = useState<MaterialItem[]>(() => storage.getMaterials());
  const [glossary, setGlossary] = useState<GlossaryCard[]>(() => storage.getGlossary());
  const [packages, setPackages] = useState<QuestionPackage[]>(() => storage.getPackages());
  const [settings, setSettings] = useState<ExamSettings>(() => storage.getSettings());
  const [results, setResults] = useState<ExamResult[]>(() => storage.getResults());
  const [accounts, setAccounts] = useState<TeacherAccount[]>(() => storage.getAccounts());
  const [adminSession, setAdminSession] = useState<ActiveAdminSession | null>(() =>
    storage.getAdminSession()
  );

  const initialRestoredSession = (() => {
    const saved = storage.getStudentSession();
    if (!saved) return null;
    const matches = students.filter(
      (s) =>
        (saved.studentId && s.id === saved.studentId) ||
        (isStudentIdMatch(s.nis, saved.nis) && isStudentIdMatch(s.nisn, saved.nisn))
    );
    const matchedStudent = matches.find((s) => isStudentActiveStatus(s.status));
    if (!matchedStudent) {
      storage.saveStudentSession(null);
      return null;
    }
    const matchedPkg =
      packages.find((p) => p.id === saved.packageId && p.active && p.questions.length > 0) ||
      assignAntiCheatPackage(matchedStudent, packages);
    return { student: matchedStudent, pkg: matchedPkg };
  })();

  const [view, setView] = useState<AppView>(() =>
    initialRestoredSession ? 'lobby' : 'landing'
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialRole, setAuthInitialRole] = useState<AuthModalRole>('student');
  const [viewingMaterial, setViewingMaterial] = useState<MaterialItem | null>(null);

  const [activeStudent, setActiveStudent] = useState<Student | null>(
    () => initialRestoredSession?.student ?? null
  );
  const [assignedPkg, setAssignedPkg] = useState<QuestionPackage | null>(
    () => initialRestoredSession?.pkg ?? null
  );
  const [runPackage, setRunPackage] = useState<QuestionPackage | null>(null);
  const [activeGameMode, setActiveGameMode] = useState<GameMode>('platformer');
  const [isPreviewTest, setIsPreviewTest] = useState(false);
  const [isGuestPlay, setIsGuestPlay] = useState(false);
  const [initialFocusQuestionIdx, setInitialFocusQuestionIdx] = useState(0);
  const [focusGradeFilter, setFocusGradeFilter] = useState<TargetClass>('Semua');
  const [latestResult, setLatestResult] = useState<ExamResult | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);
  const [cloudUser, setCloudUser] = useState<User | null>(() => auth.currentUser);
  const [cloudSyncState, setCloudSyncState] = useState<CloudSyncState>(() => {
    const meta = readSyncMeta();
    const dirty = hasPendingCloudDirty();
    return {
      status: dirty ? 'pending_auth' : meta.lastSyncedAt ? 'synced' : 'idle',
      message: dirty
        ? 'Perubahan menunggu sinkron Cloud'
        : meta.lastSyncedAt
        ? 'Cloud Aktif (Draf & Deploy)'
        : 'Cloud Siap Disinkronkan',
      lastSyncedAt: meta.lastSyncedAt,
      draftRevision: meta.draftRevision,
      deployedRevision: meta.deployedRevision,
      hasPendingChanges: dirty,
    };
  });

  const latestDataRef = useRef<PortalSnapshotData>({
    students,
    materials,
    glossary,
    packages,
    settings,
    results,
    accounts,
  });
  latestDataRef.current = {
    students,
    materials,
    glossary,
    packages,
    settings,
    results,
    accounts,
  };
  const syncTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const branding = resolvePortalBranding(settings);
    document.title = `${branding.brandName} — Portal Belajar & Ujian HOTS`;
  }, [settings]);

  const notify = useCallback((type: ToastType, message: string) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const askConfirm = useCallback((cfg: Omit<ConfirmState, 'open'>) => {
    setConfirmState({ ...cfg, open: true });
  }, []);

  useEffect(() => {
    void testFirestoreConnection();
    const unsub = subscribeCloudAuth((user) => {
      setCloudUser(user);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      if (hasPendingCloudDirty()) return;
      const remotePublic = await fetchPublicPortalFromCloud();
      if (!active) return;
      if (remotePublic.settings) {
        const mergedSettings = {
          ...remotePublic.settings,
          webhookUrl: latestDataRef.current.settings.webhookUrl || '',
        };
        setSettings(mergedSettings);
        storage.saveSettings(mergedSettings);
      }
      if (remotePublic.materials && remotePublic.materials.length > 0) {
        setMaterials(remotePublic.materials);
        storage.saveMaterials(remotePublic.materials);
      }
      if (remotePublic.glossary && remotePublic.glossary.length > 0) {
        setGlossary(remotePublic.glossary);
        storage.saveGlossary(remotePublic.glossary);
      }
      if (remotePublic.packages && remotePublic.packages.length > 0) {
        setPackages(remotePublic.packages);
        storage.savePackages(remotePublic.packages);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const runCloudSync = useCallback(
    async (options: {
      mode?: CloudSyncMode;
      manual?: boolean;
      snapshot?: PortalSnapshotData;
    } = {}) => {
      const mode: CloudSyncMode = options.mode || 'draft_and_deploy';
      const manual = Boolean(options.manual);
      const startedAt = Date.now();

      setCloudSyncState((prev) => ({
        ...prev,
        status: 'syncing',
        message: 'Menyinkronkan Database...',
      }));

      try {
        let user = auth.currentUser;
        if (manual && !user) {
          user = await signInCloudAdminWithGoogle();
          setCloudUser(user);
        }

        const snapshot = options.snapshot || latestDataRef.current;

        if (!user || !user.emailVerified) {
          markPendingCloudDirty(true);
          const elapsed = Date.now() - startedAt;
          if (elapsed < 550) {
            await new Promise((r) => setTimeout(r, 550 - elapsed));
          }
          setCloudSyncState((prev) => ({
            ...prev,
            status: 'pending_auth',
            hasPendingChanges: true,
            message: 'Tersimpan lokal · Klik Sinkron untuk sinkron Cloud',
          }));
          if (manual) {
            notify(
              'warning',
              'Hubungkan akun Google terverifikasi untuk menyinkronkan ke server database.'
            );
          }
          return;
        }

        const result = await syncCloudDatabase(snapshot, { mode, pushLocal: true });
        const elapsed = Date.now() - startedAt;
        if (elapsed < 550) {
          await new Promise((r) => setTimeout(r, 550 - elapsed));
        }

        setStudents(result.merged.students);
        storage.saveStudents(result.merged.students);
        setMaterials(result.merged.materials);
        storage.saveMaterials(result.merged.materials);
        setGlossary(result.merged.glossary);
        storage.saveGlossary(result.merged.glossary);
        setPackages(result.merged.packages);
        storage.savePackages(result.merged.packages);
        setSettings(result.merged.settings);
        storage.saveSettings(result.merged.settings);
        setResults(result.merged.results);
        storage.saveResults(result.merged.results);
        setAccounts(result.merged.accounts);
        storage.saveAccounts(result.merged.accounts);

        setCloudSyncState({
          status: 'synced',
          message:
            mode === 'draft_and_deploy'
              ? 'Cloud Aktif (Draf & Deploy)'
              : 'Draf Cloud Tersinkron',
          lastSyncedAt: result.syncedAt,
          draftRevision: result.draftRevision,
          deployedRevision: result.deployedRevision,
          hasPendingChanges: false,
        });

        if (manual) {
          notify(
            'success',
            mode === 'draft_and_deploy'
              ? 'Database Cloud (Draf & Deploy) berhasil disinkronkan!'
              : 'Draf database berhasil disinkronkan ke Cloud.'
          );
        }
      } catch (error) {
        const elapsed = Date.now() - startedAt;
        if (elapsed < 450) {
          await new Promise((r) => setTimeout(r, 450 - elapsed));
        }
        const friendly = parseCloudSyncError(error);
        markPendingCloudDirty(true);
        setCloudSyncState((prev) => ({
          ...prev,
          status: 'error',
          hasPendingChanges: true,
          message: friendly,
        }));
        if (manual) {
          notify('error', friendly);
        }
      }
    },
    [notify]
  );

  const triggerAutoSync = useCallback(
    (updatedSnapshot: PortalSnapshotData) => {
      markPendingCloudDirty(true);
      setCloudSyncState((prev) => ({
        ...prev,
        status: 'syncing',
        hasPendingChanges: true,
        message: 'Menyinkronkan Database...',
      }));
      if (syncTimerRef.current) {
        window.clearTimeout(syncTimerRef.current);
      }
      syncTimerRef.current = window.setTimeout(() => {
        void runCloudSync({
          mode: 'draft_and_deploy',
          manual: false,
          snapshot: updatedSnapshot,
        });
      }, 120);
    },
    [runCloudSync]
  );

  const handleConnectCloudAuth = async () => {
    try {
      const user = await signInCloudAdminWithGoogle();
      setCloudUser(user);
      notify('success', `Terhubung ke Google Cloud (${user.email || user.displayName}).`);
      await runCloudSync({ mode: 'draft_and_deploy', manual: true });
    } catch (error) {
      notify('error', parseCloudSyncError(error));
    }
  };

  const handleDisconnectCloudAuth = async () => {
    try {
      await signOutCloudAdmin();
      setCloudUser(null);
      notify('info', 'Koneksi Google Cloud diputus.');
    } catch (error) {
      notify('error', parseCloudSyncError(error));
    }
  };

  // Persisted setters (each triggers automatic sync & spinning indicator)
  const handleSaveStudents = (next: Student[]) => {
    recordDeletedEntityIds(
      'students',
      latestDataRef.current.students.map((x) => x.id),
      next.map((x) => x.id)
    );
    setStudents(next);
    storage.saveStudents(next);
    const updatedSnapshot = { ...latestDataRef.current, students: next };
    latestDataRef.current = updatedSnapshot;

    if (activeStudent && !isPreviewTest && !isGuestPlay) {
      const updated =
        next.find((s) => s.id === activeStudent.id) ||
        next.find(
          (s) =>
            isStudentIdMatch(s.nis, activeStudent.nis) &&
            isStudentIdMatch(s.nisn, activeStudent.nisn)
        );
      if (!updated || !isStudentActiveStatus(updated.status)) {
        storage.saveStudentSession(null);
        setActiveStudent(null);
        setAssignedPkg(null);
        if (view === 'lobby' || view === 'game') {
          setView('landing');
        }
      } else {
        setActiveStudent(updated);
        const nextPkg = assignAntiCheatPackage(updated, packages);
        setAssignedPkg(nextPkg);
        storage.saveStudentSession({
          studentId: updated.id,
          nis: updated.nis,
          nisn: updated.nisn,
          packageId: nextPkg?.id || '',
        });
      }
    }
    triggerAutoSync(updatedSnapshot);
  };
  const handleSaveMaterials = (next: MaterialItem[]) => {
    recordDeletedEntityIds(
      'materials',
      latestDataRef.current.materials.map((x) => x.id),
      next.map((x) => x.id)
    );
    setMaterials(next);
    storage.saveMaterials(next);
    const updatedSnapshot = { ...latestDataRef.current, materials: next };
    latestDataRef.current = updatedSnapshot;
    triggerAutoSync(updatedSnapshot);
  };
  const handleSaveGlossary = (next: GlossaryCard[]) => {
    recordDeletedEntityIds(
      'glossary',
      latestDataRef.current.glossary.map((x) => x.id),
      next.map((x) => x.id)
    );
    setGlossary(next);
    storage.saveGlossary(next);
    const updatedSnapshot = { ...latestDataRef.current, glossary: next };
    latestDataRef.current = updatedSnapshot;
    triggerAutoSync(updatedSnapshot);
  };
  const handleSavePackages = (next: QuestionPackage[]) => {
    recordDeletedEntityIds(
      'packages',
      latestDataRef.current.packages.map((x) => x.id),
      next.map((x) => x.id)
    );
    setPackages(next);
    storage.savePackages(next);
    const updatedSnapshot = { ...latestDataRef.current, packages: next };
    latestDataRef.current = updatedSnapshot;
    if (activeStudent && !isPreviewTest && !isGuestPlay) {
      const kept =
        assignedPkg &&
        next.find((p) => p.id === assignedPkg.id && p.active && p.questions.length > 0);
      setAssignedPkg(kept || assignAntiCheatPackage(activeStudent, next));
    }
    triggerAutoSync(updatedSnapshot);
  };
  const handleSaveSettings = (next: ExamSettings) => {
    setSettings(next);
    storage.saveSettings(next);
    const updatedSnapshot = { ...latestDataRef.current, settings: next };
    latestDataRef.current = updatedSnapshot;
    triggerAutoSync(updatedSnapshot);
  };
  const handleSaveResults = (next: ExamResult[]) => {
    recordDeletedEntityIds(
      'results',
      latestDataRef.current.results.map((x) => x.id),
      next.map((x) => x.id)
    );
    setResults(next);
    storage.saveResults(next);
    const updatedSnapshot = { ...latestDataRef.current, results: next };
    latestDataRef.current = updatedSnapshot;
    triggerAutoSync(updatedSnapshot);
  };
  const handleSaveAccounts = (next: TeacherAccount[]) => {
    recordDeletedEntityIds(
      'accounts',
      latestDataRef.current.accounts.map((x) => x.id),
      next.map((x) => x.id)
    );
    setAccounts(next);
    storage.saveAccounts(next);
    const updatedSnapshot = { ...latestDataRef.current, accounts: next };
    latestDataRef.current = updatedSnapshot;
    triggerAutoSync(updatedSnapshot);
  };

  // Student authentication flow
  const handleStudentAuthenticated = (student: Student) => {
    if (!isStudentActiveStatus(student.status)) {
      notify('error', 'Status peserta Nonaktif. Silakan hubungi Wali Kelas atau Admin.');
      return;
    }
    const pkg = assignAntiCheatPackage(student, packages);
    storage.saveStudentSession({
      studentId: student.id,
      nis: student.nis,
      nisn: student.nisn,
      packageId: pkg?.id || '',
    });
    setActiveStudent(student);
    setAssignedPkg(pkg);
    setRunPackage(null);
    setAuthModalOpen(false);
    setIsPreviewTest(false);
    setIsGuestPlay(false);
    setView('lobby');
    if (pkg) {
      notify('success', `Selamat datang, ${student.name}! Paket ${pkg.code} siap.`);
    } else {
      notify(
        'info',
        `Selamat datang, ${student.name}! Lobi dibuka (belum ada paket soal aktif).`
      );
    }
  };

  const handleOpenStudentGateOrLobby = () => {
    if (
      activeStudent &&
      !isPreviewTest &&
      !isGuestPlay &&
      isStudentActiveStatus(activeStudent.status)
    ) {
      const pkg =
        assignedPkg && assignedPkg.active && assignedPkg.questions.length > 0
          ? assignedPkg
          : assignAntiCheatPackage(activeStudent, packages);
      setAssignedPkg(pkg);
      setRunPackage(null);
      setView('lobby');
      return;
    }
    setAuthInitialRole('student');
    setAuthModalOpen(true);
  };

  const handleStudentLogout = () => {
    storage.saveStudentSession(null);
    setActiveStudent(null);
    setAssignedPkg(null);
    setRunPackage(null);
    setIsGuestPlay(false);
    setView('landing');
    notify('info', 'Anda telah logout dari sesi siswa.');
  };

  const handleStartGame = (
    mode: GameMode,
    overridePackage?: QuestionPackage,
    startQuestionIdx = 0
  ) => {
    const targetPkg = overridePackage || assignedPkg;
    if (!activeStudent || !targetPkg) return;
    setRunPackage(overridePackage || null);
    setActiveGameMode(mode);
    setInitialFocusQuestionIdx(startQuestionIdx);
    setIsPreviewTest(false);
    setIsGuestPlay(false);
    setView('game');
  };

  const handlePlayPublicArena = (
    mode: GameMode,
    overridePackage?: QuestionPackage,
    startQuestionIdx = 0
  ) => {
    const preferredGrade: GradeLevel | null =
      mode === 'platformer'
        ? 'X'
        : mode === 'slingshot'
        ? 'XI'
        : mode === 'defense'
        ? 'XII'
        : null;

    const validPackages = packages.filter((p) => p.questions.length > 0);
    const activeValid = validPackages.filter((p) => p.active);
    const pool = activeValid.length > 0 ? activeValid : validPackages;

    const pickedPkg =
      overridePackage ||
      (preferredGrade
        ? pool.find((p) => p.targetGrade === preferredGrade) ||
          pool.find((p) => p.targetGrade === 'Semua')
        : pool.find((p) => p.targetGrade === 'Semua')) ||
      pool[0];

    if (!pickedPkg) {
      notify('warning', 'Belum ada paket soal yang tersedia untuk dimainkan.');
      return;
    }

    const hasLoggedInStudent =
      Boolean(activeStudent) &&
      !isPreviewTest &&
      !isGuestPlay &&
      isStudentActiveStatus(activeStudent?.status);

    if (hasLoggedInStudent && activeStudent) {
      const targetPkg =
        overridePackage ||
        (preferredGrade && pickedPkg.targetGrade === preferredGrade
          ? pickedPkg
          : assignedPkg && assignedPkg.active && assignedPkg.questions.length > 0
          ? assignedPkg
          : pickedPkg);
      setRunPackage(targetPkg);
      setActiveGameMode(mode);
      setInitialFocusQuestionIdx(startQuestionIdx);
      setIsPreviewTest(false);
      setIsGuestPlay(false);
      setView('game');
      return;
    }

    const guestGrade: GradeLevel =
      pickedPkg.targetGrade !== 'Semua' ? pickedPkg.targetGrade : preferredGrade || 'X';

    setActiveStudent({
      id: 'guest-practice',
      nis: 'LATIHAN',
      nisn: 'TANPA-LOGIN',
      name: 'Peserta Latihan',
      grade: guestGrade,
      absentNo: '-',
    });
    setAssignedPkg(pickedPkg);
    setRunPackage(null);
    setActiveGameMode(mode);
    setInitialFocusQuestionIdx(startQuestionIdx);
    setFocusGradeFilter(overridePackage ? overridePackage.targetGrade : 'Semua');
    setIsPreviewTest(false);
    setIsGuestPlay(true);
    setView('game');
  };

  const handleExitGuestArena = () => {
    setIsGuestPlay(false);
    setInitialFocusQuestionIdx(0);
    setRunPackage(null);
    setActiveStudent(null);
    setAssignedPkg(null);
    setView('landing');
  };

  const handleFinishExam = async (result: ExamResult) => {
    if (isGuestPlay || activeStudent?.id === 'guest-practice') {
      setRunPackage(null);
      setLatestResult(result);
      setView('result');
      return;
    }

    const updatedResults = [result, ...results];
    handleSaveResults(updatedResults);
    setRunPackage(null);
    setLatestResult(result);
    setView('result');

    // Optional Google Sheets Webhook push
    const cleanWebhook = sanitizeUrl(settings.webhookUrl);
    if (cleanWebhook) {
      try {
        await fetch(cleanWebhook, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(result),
        });
      } catch {
        // Non-blocking webhook call
      }
    }
  };

  // Admin flow
  const handleOpenAdmin = () => {
    if (adminSession) {
      setView('admin');
    } else {
      setAuthInitialRole('admin');
      setAuthModalOpen(true);
    }
  };

  const handleAdminLoginSuccess = (session: ActiveAdminSession) => {
    setAdminSession(session);
    storage.saveAdminSession(session);
    setAuthModalOpen(false);
    setView('admin');
    notify('success', `Berhasil masuk sebagai ${session.fullName}.`);
  };

  const handleAdminLogout = () => {
    setAdminSession(null);
    storage.saveAdminSession(null);
    setView('landing');
    notify('info', 'Sesi Guru/Admin ditutup.');
  };

  const handleTestGameFromAdmin = (mode: GameMode) => {
    const pkg = packages.find((p) => p.active && p.questions.length > 0) || packages[0];
    if (!pkg || pkg.questions.length === 0) {
      notify('warning', 'Tidak ada paket soal untuk mode uji coba.');
      return;
    }
    setActiveStudent({
      id: 'preview-admin',
      nis: 'PREVIEW',
      nisn: '0000000000',
      name: adminSession?.fullName || 'Mode Uji Guru',
      grade: mode === 'platformer' ? 'X' : mode === 'slingshot' ? 'XI' : 'XII',
      absentNo: '00',
    });
    setAssignedPkg(pkg);
    setRunPackage(null);
    setActiveGameMode(mode);
    setIsPreviewTest(true);
    setIsGuestPlay(false);
    setView('game');
  };

  return (
    <>
      {view === 'landing' && (
        <LandingPage
          packages={packages}
          materials={materials}
          glossary={glossary}
          settings={settings}
          adminSession={adminSession}
          studentSession={!isPreviewTest && !isGuestPlay ? activeStudent : null}
          onOpenStudentGate={handleOpenStudentGateOrLobby}
          onPlayPublicArena={handlePlayPublicArena}
          onOpenAdminLoginOrDashboard={handleOpenAdmin}
          onOpenMaterial={(m) => setViewingMaterial(m)}
        />
      )}

      {view === 'lobby' && activeStudent && (
        <StudentLobby
          student={activeStudent}
          assignedPackage={assignedPkg}
          packages={packages}
          settings={settings}
          materials={materials}
          glossary={glossary}
          results={results}
          onOpenMaterial={(m) => setViewingMaterial(m)}
          onStartGame={handleStartGame}
          onBackHome={() => setView('landing')}
          onLogout={handleStudentLogout}
        />
      )}

      {view === 'game' && activeStudent && (runPackage || assignedPkg) && (() => {
        const currentGamePkg = (runPackage || assignedPkg)!;
        const withQuestions = packages.filter((p) => p.questions.length > 0);
        const activeOnly = withQuestions.filter((p) => p.active);
        const basePool = activeOnly.length > 0 ? activeOnly : withQuestions;
        const focusPackages =
          isGuestPlay || isPreviewTest || settings.gamePolicy === 'free'
            ? basePool
            : basePool.filter(
                (p) => p.targetGrade === activeStudent.grade || p.targetGrade === 'Semua'
              );

        return (
          <GameArena
            key={`${activeGameMode}-${currentGamePkg.id}`}
            student={activeStudent}
            pkg={currentGamePkg}
            gameMode={activeGameMode}
            settings={settings}
            isPreviewTest={isPreviewTest}
            isGuestPlay={isGuestPlay}
            availablePackages={focusPackages}
            focusGradeFilter={focusGradeFilter}
            onFocusGradeFilterChange={setFocusGradeFilter}
            initialQuestionIdx={initialFocusQuestionIdx}
            onSelectPackage={(pickedPkg) => {
              setInitialFocusQuestionIdx(0);
              if (isGuestPlay) {
                setAssignedPkg(pickedPkg);
                setRunPackage(null);
                setActiveStudent((prev) =>
                  prev
                    ? {
                        ...prev,
                        grade:
                          pickedPkg.targetGrade !== 'Semua'
                            ? pickedPkg.targetGrade
                            : prev.grade,
                      }
                    : prev
                );
              } else {
                setRunPackage(pickedPkg);
              }
            }}
            onFinishExam={handleFinishExam}
            onExitGuest={handleExitGuestArena}
            onExitPreview={() => {
              setIsPreviewTest(false);
              setIsGuestPlay(false);
              setInitialFocusQuestionIdx(0);
              setRunPackage(null);
              const saved = storage.getStudentSession();
              const restored = saved
                ? students.find(
                    (s) =>
                      isStudentActiveStatus(s.status) &&
                      ((saved.studentId && s.id === saved.studentId) ||
                        (isStudentIdMatch(s.nis, saved.nis) && isStudentIdMatch(s.nisn, saved.nisn)))
                  ) ?? null
                : null;
              setActiveStudent(restored);
              setAssignedPkg(
                restored ? assignAntiCheatPackage(restored, packages) : null
              );
              setView('admin');
            }}
          />
        );
      })()}

      {view === 'result' && latestResult && (
        <ResultScreen
          result={latestResult}
          onReturnStudentLobby={
            activeStudent && !isGuestPlay && !isPreviewTest
              ? () => {
                  setLatestResult(null);
                  setView('lobby');
                }
              : undefined
          }
          onReturnHome={() => {
            setLatestResult(null);
            if (isGuestPlay) {
              setIsGuestPlay(false);
              setActiveStudent(null);
              setAssignedPkg(null);
              setRunPackage(null);
            }
            setView('landing');
          }}
        />
      )}

      {view === 'admin' && adminSession && (
        <AdminDashboard
          session={adminSession}
          students={students}
          materials={materials}
          glossary={glossary}
          packages={packages}
          settings={settings}
          results={results}
          accounts={accounts}
          cloudSyncState={cloudSyncState}
          cloudAuthEmail={cloudUser?.email || null}
          onTriggerCloudSync={(mode = 'draft_and_deploy') =>
            void runCloudSync({ mode, manual: true })
          }
          onConnectCloudAuth={() => void handleConnectCloudAuth()}
          onDisconnectCloudAuth={() => void handleDisconnectCloudAuth()}
          onSaveStudents={handleSaveStudents}
          onSaveMaterials={handleSaveMaterials}
          onSaveGlossary={handleSaveGlossary}
          onSavePackages={handleSavePackages}
          onSaveSettings={handleSaveSettings}
          onSaveResults={handleSaveResults}
          onSaveAccounts={handleSaveAccounts}
          onTestGame={handleTestGameFromAdmin}
          onBackHome={() => setView('landing')}
          onLogout={handleAdminLogout}
          notify={notify}
          askConfirm={askConfirm}
        />
      )}

      {/* Unified Auth Modal (Siswa & Guru/Admin) */}
      <UnifiedAuthModal
        open={authModalOpen}
        initialRole={authInitialRole}
        students={students}
        accounts={accounts}
        settings={settings}
        onClose={() => setAuthModalOpen(false)}
        onStudentAuthenticated={handleStudentAuthenticated}
        onAdminLoginSuccess={handleAdminLoginSuccess}
      />

      {viewingMaterial && (
        <DualModeViewer
          material={viewingMaterial}
          onClose={() => setViewingMaterial(null)}
        />
      )}

      <ConfirmModal
        state={confirmState}
        onClose={() => setConfirmState(null)}
      />

      {cloudSyncState.status === 'syncing' && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-5 z-[60] pointer-events-none inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0F172A] text-white shadow-xl border border-white/15 text-xs font-bold"
        >
          <RefreshCw className="w-4 h-4 text-[#38BDF8] animate-spin shrink-0" />
          <span>Menyinkronkan Database...</span>
        </div>
      )}

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </>
  );
}
