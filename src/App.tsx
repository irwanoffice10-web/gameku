import React, { useCallback, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLoginModal } from './components/AdminLoginModal';
import { DualModeViewer } from './components/DualModeViewer';
import { LandingPage } from './components/LandingPage';
import { ResultScreen } from './components/ResultScreen';
import { StudentGateModal } from './components/StudentGateModal';
import { StudentLobby } from './components/StudentLobby';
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
import { sanitizeUrl } from './utils/security';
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
    const matchedStudent = students.find(
      (s) => s.nis === saved.nis && s.nisn === saved.nisn
    );
    if (!matchedStudent) {
      storage.saveStudentSession(null);
      return null;
    }
    const matchedPkg =
      packages.find((p) => p.id === saved.packageId && p.active && p.questions.length > 0) ||
      assignAntiCheatPackage(matchedStudent, packages);
    if (!matchedPkg) return null;
    return { student: matchedStudent, pkg: matchedPkg };
  })();

  const [view, setView] = useState<AppView>(() =>
    initialRestoredSession ? 'lobby' : 'landing'
  );
  const [studentGateOpen, setStudentGateOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [viewingMaterial, setViewingMaterial] = useState<MaterialItem | null>(null);

  const [activeStudent, setActiveStudent] = useState<Student | null>(
    () => initialRestoredSession?.student ?? null
  );
  const [assignedPkg, setAssignedPkg] = useState<QuestionPackage | null>(
    () => initialRestoredSession?.pkg ?? null
  );
  const [activeGameMode, setActiveGameMode] = useState<GameMode>('platformer');
  const [isPreviewTest, setIsPreviewTest] = useState(false);
  const [latestResult, setLatestResult] = useState<ExamResult | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);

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
      const updated = next.find(
        (s) => s.nis === activeStudent.nis && s.nisn === activeStudent.nisn
      );
      if (!updated) {
        storage.saveStudentSession(null);
        setActiveStudent(null);
        setAssignedPkg(null);
      } else {
        setActiveStudent(updated);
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
    const pkg = assignAntiCheatPackage(student, packages);
    if (!pkg) {
      notify('error', 'Belum ada paket soal aktif yang siap digunakan.');
      return;
    }
    storage.saveStudentSession({
      studentId: student.id,
      nis: student.nis,
      nisn: student.nisn,
      packageId: pkg.id,
    });
    setActiveStudent(student);
    setAssignedPkg(pkg);
    setStudentGateOpen(false);
    setIsPreviewTest(false);
    setView('lobby');
    notify('success', `Selamat datang, ${student.name}! Paket ${pkg.code} siap.`);
  };

  const handleOpenStudentGateOrLobby = () => {
    if (activeStudent && !isPreviewTest) {
      const pkg =
        (assignedPkg && assignedPkg.active && assignedPkg.questions.length > 0
          ? assignedPkg
          : assignAntiCheatPackage(activeStudent, packages));
      if (!pkg) {
        notify('error', 'Belum ada paket soal aktif yang siap digunakan.');
        return;
      }
      setAssignedPkg(pkg);
      setView('lobby');
      return;
    }
    setStudentGateOpen(true);
  };

  const handleStudentLogout = () => {
    storage.saveStudentSession(null);
    setActiveStudent(null);
    setAssignedPkg(null);
    setView('landing');
    notify('info', 'Anda telah logout dari sesi siswa.');
  };

  const handleStartGame = (mode: GameMode) => {
    if (!activeStudent || !assignedPkg) return;
    setActiveGameMode(mode);
    setIsPreviewTest(false);
    setView('game');
  };

  const handleFinishExam = async (result: ExamResult) => {
    const updatedResults = [result, ...results];
    handleSaveResults(updatedResults);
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
      setAdminLoginOpen(true);
    }
  };

  const handleAdminLoginSuccess = (session: ActiveAdminSession) => {
    setAdminSession(session);
    storage.saveAdminSession(session);
    setAdminLoginOpen(false);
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
          settings={settings}
          materials={materials}
          glossary={glossary}
          onOpenMaterial={(m) => setViewingMaterial(m)}
          onStartGame={handleStartGame}
          onBackHome={() => setView('landing')}
          onLogout={handleStudentLogout}
        />
      )}

      {view === 'game' && activeStudent && assignedPkg && (
        <GameArena
          student={activeStudent}
          pkg={assignedPkg}
          gameMode={activeGameMode}
          settings={settings}
          isPreviewTest={isPreviewTest}
          onFinishExam={handleFinishExam}
          onExitPreview={() => {
            setIsPreviewTest(false);
            const saved = storage.getStudentSession();
            const restored = saved
              ? students.find((s) => s.nis === saved.nis && s.nisn === saved.nisn) ?? null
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

      {/* Modals */}
      <StudentGateModal
        open={studentGateOpen}
        students={students}
        settings={settings}
        onClose={() => setStudentGateOpen(false)}
        onAuthenticated={handleStudentAuthenticated}
      />

      <AdminLoginModal
        open={adminLoginOpen}
        accounts={accounts}
        onClose={() => setAdminLoginOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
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
