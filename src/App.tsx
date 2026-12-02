import React, { useCallback, useEffect, useState } from 'react';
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
  MaterialItem,
  QuestionPackage,
  Student,
  TeacherAccount,
} from './types';
import {
  isStudentActiveStatus,
  isStudentIdMatch,
  resolvePortalBranding,
  sanitizeUrl,
} from './utils/security';
import { assignAntiCheatPackage, storage } from './utils/storage';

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
  const [latestResult, setLatestResult] = useState<ExamResult | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);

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

  // Persisted setters
  const handleSaveStudents = (next: Student[]) => {
    setStudents(next);
    storage.saveStudents(next);
    if (activeStudent && !isPreviewTest) {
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
  };
  const handleSaveMaterials = (next: MaterialItem[]) => {
    setMaterials(next);
    storage.saveMaterials(next);
  };
  const handleSaveGlossary = (next: GlossaryCard[]) => {
    setGlossary(next);
    storage.saveGlossary(next);
  };
  const handleSavePackages = (next: QuestionPackage[]) => {
    setPackages(next);
    storage.savePackages(next);
    if (activeStudent && !isPreviewTest) {
      const kept =
        assignedPkg &&
        next.find((p) => p.id === assignedPkg.id && p.active && p.questions.length > 0);
      setAssignedPkg(kept || assignAntiCheatPackage(activeStudent, next));
    }
  };
  const handleSaveSettings = (next: ExamSettings) => {
    setSettings(next);
    storage.saveSettings(next);
  };
  const handleSaveResults = (next: ExamResult[]) => {
    setResults(next);
    storage.saveResults(next);
  };
  const handleSaveAccounts = (next: TeacherAccount[]) => {
    setAccounts(next);
    storage.saveAccounts(next);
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
    if (activeStudent && !isPreviewTest && isStudentActiveStatus(activeStudent.status)) {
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
    setView('landing');
    notify('info', 'Anda telah logout dari sesi siswa.');
  };

  const handleStartGame = (mode: GameMode, overridePackage?: QuestionPackage) => {
    const targetPkg = overridePackage || assignedPkg;
    if (!activeStudent || !targetPkg) return;
    setRunPackage(overridePackage || null);
    setActiveGameMode(mode);
    setIsPreviewTest(false);
    setView('game');
  };

  const handleFinishExam = async (result: ExamResult) => {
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
          studentSession={!isPreviewTest ? activeStudent : null}
          onOpenStudentGate={handleOpenStudentGateOrLobby}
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

      {view === 'game' && activeStudent && (runPackage || assignedPkg) && (
        <GameArena
          student={activeStudent}
          pkg={(runPackage || assignedPkg)!}
          gameMode={activeGameMode}
          settings={settings}
          isPreviewTest={isPreviewTest}
          onFinishExam={handleFinishExam}
          onExitPreview={() => {
            setIsPreviewTest(false);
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
      )}

      {view === 'result' && latestResult && (
        <ResultScreen
          result={latestResult}
          onReturnHome={() => {
            setLatestResult(null);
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

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </>
  );
}
