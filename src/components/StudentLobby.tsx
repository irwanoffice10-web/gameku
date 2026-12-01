import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Crosshair,
  FileText,
  Gamepad2,
  Lock,
  LogOut,
  Play,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ExamSettings,
  GameMode,
  GlossaryCard,
  MaterialItem,
  QuestionPackage,
  Student,
} from '../types';
import { getRecommendedGameMode, isWithinSchedule } from '../utils/security';
import { StudentAvatar } from './StudentAvatar';

interface StudentLobbyProps {
  student: Student;
  assignedPackage: QuestionPackage | null;
  packages: QuestionPackage[];
  settings: ExamSettings;
  materials: MaterialItem[];
  glossary: GlossaryCard[];
  onOpenMaterial: (m: MaterialItem) => void;
  onStartGame: (mode: GameMode, overridePackage?: QuestionPackage) => void;
  onBackHome: () => void;
  onLogout: () => void;
}

const GAME_MODES: {
  id: GameMode;
  title: string;
  subtitle: string;
  recommendedFor?: 'X' | 'XI' | 'XII';
  desc: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'platformer',
    title: 'Mode 1 — Ekspedisi Rimba',
    subtitle: 'Platformer Petualangan',
    recommendedFor: 'X',
    desc: 'Lompati tebing hutan, kumpulkan permata, hindari penjaga, dan sundul Kotak Prasasti (?) untuk menjawab soal TKA.',
    icon: Compass,
  },
  {
    id: 'slingshot',
    title: 'Mode 2 — Ketapel Prasasti',
    subtitle: 'Slingshot Physics (Gaya Angry Birds)',
    recommendedFor: 'XI',
    desc: 'Tarik ketapel batu energi dengan lintasan parabola untuk meruntuhkan benteng kayu dan memecahkan Peti Prasasti (?).',
    icon: Crosshair,
  },
  {
    id: 'defense',
    title: 'Mode 3 — Benteng Cendekia',
    subtitle: 'Lane Defense (Gaya Plants vs. Zombies)',
    recommendedFor: 'XII',
    desc: 'Kumpulkan Orb Cahaya, tempatkan penembak kristal di 4 jalur benteng, dan klik Pembawa Prasasti (?) untuk Ultimate!',
    icon: Shield,
  },
  {
    id: 'direct',
    title: 'Mode Fokus — Kerjakan Langsung',
    subtitle: 'Latihan & Ujian Tanpa Game',
    desc: 'Mengerjakan dan mencoba seluruh butir soal TKA secara langsung dengan navigasi nomor soal, stimulus tabel, dan pembahasan instan tanpa bermain game.',
    icon: ClipboardCheck,
  },
];

export const StudentLobby: React.FC<StudentLobbyProps> = ({
  student,
  assignedPackage,
  packages,
  settings,
  materials,
  glossary,
  onOpenMaterial,
  onStartGame,
  onBackHome,
  onLogout,
}) => {
  const recommendedMode = getRecommendedGameMode(student.grade);
  const [selectedMode, setSelectedMode] = useState<GameMode>(recommendedMode);
  const [focusPickerOpen, setFocusPickerOpen] = useState(false);

  const gradeActivePackages = packages.filter(
    (p) =>
      p.active &&
      p.questions.length > 0 &&
      (p.targetGrade === student.grade || p.targetGrade === 'Semua')
  );
  const sortedPackages = [...gradeActivePackages].sort((a, b) => {
    const aAssigned = assignedPackage?.id === a.id ? 0 : 1;
    const bAssigned = assignedPackage?.id === b.id ? 0 : 1;
    if (aAssigned !== bAssigned) return aAssigned - bAssigned;
    const aExact = a.targetGrade === student.grade ? 0 : 1;
    const bExact = b.targetGrade === student.grade ? 0 : 1;
    if (aExact !== bExact) return aExact - bExact;
    return a.code.localeCompare(b.code);
  });

  const [chosenFocusPkgId, setChosenFocusPkgId] = useState<string>(
    () =>
      (assignedPackage && sortedPackages.some((p) => p.id === assignedPackage.id)
        ? assignedPackage.id
        : sortedPackages[0]?.id) || ''
  );

  const schedule = isWithinSchedule(settings);

  const relevantMaterials = materials.filter(
    (m) => m.targetGrade === student.grade || m.targetGrade === 'Semua'
  );
  const relevantGlossary = glossary.filter(
    (g) => g.targetGrade === student.grade || g.targetGrade === 'Semua'
  );

  const effectiveMode =
    settings.gamePolicy === 'locked_by_grade' && selectedMode !== 'direct'
      ? recommendedMode
      : selectedMode;

  const canStart = Boolean(
    ((assignedPackage && assignedPackage.questions.length > 0) || sortedPackages.length > 0) &&
      schedule.allowed
  );

  const handleLaunchMode = (mode: GameMode) => {
    if (!canStart) return;
    if (mode === 'direct') {
      setSelectedMode('direct');
      if (!chosenFocusPkgId || !sortedPackages.some((p) => p.id === chosenFocusPkgId)) {
        const defaultId =
          assignedPackage && sortedPackages.some((p) => p.id === assignedPackage.id)
            ? assignedPackage.id
            : sortedPackages[0]?.id || '';
        setChosenFocusPkgId(defaultId);
      }
      setFocusPickerOpen(true);
      return;
    }
    onStartGame(mode);
  };

  const handleConfirmFocusPackage = (pkg?: QuestionPackage) => {
    const target =
      pkg ||
      sortedPackages.find((p) => p.id === chosenFocusPkgId) ||
      sortedPackages[0] ||
      assignedPackage;
    if (!target) return;
    setFocusPickerOpen(false);
    onStartGame('direct', target);
  };

  return (
    <div className="min-h-screen bg-[#FDF6E3] text-[#1B4332] pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-[#E5DEC9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:text-[#D97706] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Beranda
            </button>
            <span className="text-[#D8CEB4]" aria-hidden="true">|</span>
            <span className="font-display font-bold text-lg truncate">
              Lobi Persiapan Peserta
            </span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block text-xs sm:text-sm font-medium text-[#40594D] tabular-nums whitespace-nowrap">
              Kelas {student.grade} · Absen {student.absentNo}
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D8CEB4] bg-white hover:bg-red-50 hover:border-red-300 text-xs font-semibold text-red-700 transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Profile & Anti-Cheat Packet Card */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#1B4332] text-[#FDF6E3] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <StudentAvatar
                  name={student.name}
                  foto={student.foto}
                  className="w-16 h-16 rounded-2xl border-2 border-[#F59E0B]"
                  textClassName="text-xl"
                />
                <div>
                  <div className="text-xs font-medium text-[#FDE68A]">
                    Peserta {student.status || 'Aktif'} · NIS {student.nis} / NISN {student.nisn}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold mt-1">{student.name}</h1>
                  <p className="text-sm text-[#FDF6E3]/80 mt-1">
                    Kelas {student.className || student.grade} · Absen {student.absentNo}
                    {student.tahunAjaran ? ` · TA ${student.tahunAjaran}` : ''}
                  </p>
                  {(student.waliKelas || student.guruBk) && (
                    <p className="text-xs text-[#FDF6E3]/70 mt-1">
                      {student.waliKelas ? `Wali Kelas: ${student.waliKelas}` : ''}
                      {student.waliKelas && student.guruBk ? ' · ' : ''}
                      {student.guruBk ? `Guru BK: ${student.guruBk}` : ''}
                    </p>
                  )}
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-right">
                <div className="text-xs text-[#FDE68A]">Paket Anti-Contek</div>
                <div className="font-mono font-bold text-lg">
                  {assignedPackage ? assignedPackage.code : 'TIDAK ADA'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15 text-sm">
              <div>
                <div className="text-xs text-[#FDF6E3]/70">Judul Paket</div>
                <div className="font-semibold truncate mt-0.5">
                  {assignedPackage?.title || 'Belum tersedia'}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#FDF6E3]/70">Jumlah Soal</div>
                <div className="font-semibold font-mono tabular-nums mt-0.5">
                  {assignedPackage
                    ? Math.min(assignedPackage.questionsPerSession, assignedPackage.questions.length)
                    : 0}{' '}
                  Butir HOTS
                </div>
              </div>
              <div>
                <div className="text-xs text-[#FDF6E3]/70">Durasi Ujian</div>
                <div className="font-semibold font-mono tabular-nums mt-0.5">
                  {settings.durationMinutes} Menit
                </div>
              </div>
              <div>
                <div className="text-xs text-[#FDF6E3]/70">Status Waktu</div>
                <div className="font-semibold mt-0.5">
                  {schedule.allowed ? 'Terbuka' : 'Terkunci'}
                </div>
              </div>
            </div>
          </div>

          {/* Primary Launch Card */}
          <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#1B4332]">Siap Berangkat?</h2>
              <p className="text-sm text-[#40594D] mt-1 leading-relaxed">
                Pastikan Anda telah meninjau materi & kisi-kisi Kelas {student.grade} di bawah.
                Waktu ujian berjalan otomatis setelah arena dibuka.
              </p>
              <div className="mt-4 p-3 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] text-xs space-y-1">
                <div className="font-semibold text-[#1B4332]">Mode Terpilih:</div>
                <div className="text-[#40594D]">
                  {GAME_MODES.find((g) => g.id === effectiveMode)?.title}
                </div>
                <div className="text-[#92400E] font-medium">Target Kelulusan KKM: 75</div>
              </div>
            </div>

            <button
              type="button"
              disabled={!canStart}
              onClick={() => handleLaunchMode(effectiveMode)}
              className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors ${
                canStart
                  ? 'bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] shadow-sm'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Play className="w-5 h-5 fill-current" />
              {effectiveMode === 'direct' ? 'PILIH PAKET & MULAI' : 'MULAI PETUALANGAN UJIAN'}
            </button>
          </div>
        </section>

        {/* Game Arena Selector */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-[#D97706]" />
                Pemilih Arena Permainan
              </h2>
              <p className="text-sm text-[#40594D]">
                {settings.gamePolicy === 'locked_by_grade'
                  ? `Kebijakan Guru: Mode permainan dikunci sesuai jenjang Kelas ${student.grade} (Mode Fokus tetap terbuka).`
                  : `Pilih arena favorit Anda atau langsung klik Mulai Sekarang di kartu mode yang diinginkan.`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {GAME_MODES.map((g) => {
              const Icon = g.icon;
              const isRec = g.recommendedFor === student.grade;
              const isSelected = effectiveMode === g.id;
              const isLockedOut =
                settings.gamePolicy === 'locked_by_grade' && g.id !== 'direct' && !isRec;

              return (
                <div
                  key={g.id}
                  onClick={() => {
                    if (!isLockedOut) setSelectedMode(g.id);
                  }}
                  role="button"
                  tabIndex={isLockedOut ? -1 : 0}
                  onKeyDown={(e) => {
                    if (!isLockedOut && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedMode(g.id);
                    }
                  }}
                  className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332] shadow-md'
                      : isLockedOut
                      ? 'bg-[#F5EDD6]/50 text-[#40594D]/60 border-[#E5DEC9] cursor-not-allowed'
                      : 'bg-[#FFFDF7] text-[#1B4332] border-[#E5DEC9] hover:border-[#F59E0B] cursor-pointer'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? 'bg-[#F59E0B] text-[#1B4332]'
                            : 'bg-[#FDF6E3] text-[#1B4332] border border-[#E5DEC9]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      {isLockedOut ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium opacity-80">
                          <Lock className="w-3.5 h-3.5" /> Terkunci
                        </span>
                      ) : isRec ? (
                        <span
                          className={`text-xs font-semibold ${
                            isSelected ? 'text-[#FDE68A]' : 'text-[#B45309]'
                          }`}
                        >
                          Rekomendasi Kelas {student.grade}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="font-bold text-base pt-1">{g.title}</h3>
                    <div
                      className={`text-xs font-medium ${
                        isSelected ? 'text-[#FDE68A]' : 'text-[#40594D]'
                      }`}
                    >
                      {g.subtitle}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-[#FDF6E3]/85' : 'text-[#40594D]'
                      }`}
                    >
                      {g.desc}
                    </p>
                  </div>

                  <div className="pt-2 space-y-2">
                    {isLockedOut ? (
                      <div className="text-xs font-semibold opacity-75">Khusus Jenjang Lain</div>
                    ) : (
                      <button
                        type="button"
                        disabled={!canStart}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMode(g.id);
                          handleLaunchMode(g.id);
                        }}
                        className={`w-full py-2.5 px-3.5 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors ${
                          !canStart
                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                            : isSelected
                            ? 'bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332]'
                            : 'bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3]'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {g.id === 'direct' ? 'Pilih Paket & Mulai' : 'Mulai Sekarang'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Auto-filtered Materials & Kisi-Kisi */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#1B4332]" />
              Materi & Kisi-Kisi Otomatis (Kelas {student.grade})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relevantMaterials.map((mat) => (
                <div
                  key={mat.id}
                  className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="text-xs font-medium text-[#40594D]">
                      {mat.subject} · Target: {mat.targetGrade}
                    </div>
                    <h3 className="font-bold text-base text-[#1B4332] mt-1">{mat.title}</h3>
                    <p className="text-xs text-[#40594D] mt-2 leading-relaxed">{mat.summary}</p>
                    {mat.kisiKisi.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[#F0E9D4]">
                        <div className="text-xs font-semibold text-[#1B4332] mb-1">
                          Kisi-Kisi HOTS ({mat.kisiKisi.length} Indikator):
                        </div>
                        <p className="text-xs text-[#40594D] line-clamp-2">{mat.kisiKisi[0]}</p>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenMaterial(mat)}
                    className="w-full py-2 px-3 rounded-xl bg-[#FDF6E3] hover:bg-[#F59E0B]/20 border border-[#D8CEB4] text-xs font-semibold text-[#1B4332] inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Buka Dual-Mode Viewer
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Kartu Ringkasan (Glosarium Konsep Kunci) */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#D97706]" />
              Kartu Ringkasan
            </h2>
            <div className="space-y-3">
              {relevantGlossary.map((card) => (
                <div
                  key={card.id}
                  className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-4 space-y-1.5"
                >
                  <div className="text-xs text-[#B45309] font-semibold">
                    {card.category} · Kelas {card.targetGrade}
                  </div>
                  <h3 className="font-bold text-sm text-[#1B4332]">{card.term}</h3>
                  <p className="text-xs text-[#40594D] leading-relaxed">{card.definition}</p>
                  <p className="text-xs text-[#1B4332] font-medium pt-1">
                    Tips: {card.applicationTip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Mode Fokus Package Choice Modal */}
      {focusPickerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="focus-pkg-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2118]/75 backdrop-blur-xs p-4"
        >
          <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-[#1B4332] text-[#FDF6E3] flex items-center justify-between gap-4">
              <div>
                <h2 id="focus-pkg-title" className="text-lg sm:text-xl font-bold font-display">
                  Pilih Paket Soal — Mode Fokus (Kelas {student.grade})
                </h2>
                <p className="text-xs text-[#FDE68A] mt-0.5">
                  Menampilkan paket soal aktif jenjang Kelas {student.grade}. Anda ingin mengerjakan paket yang mana?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFocusPickerOpen(false)}
                aria-label="Tutup pemilih paket"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {sortedPackages.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#40594D] border border-dashed border-[#D8CEB4] rounded-xl">
                  Belum ada paket soal aktif yang tersedia untuk jenjang Kelas {student.grade}.
                </div>
              ) : (
                sortedPackages.map((pkg) => {
                  const isChosen = chosenFocusPkgId === pkg.id;
                  const isAssigned = assignedPackage?.id === pkg.id;
                  const isGradeMatch = pkg.targetGrade === student.grade;
                  const count = Math.min(pkg.questionsPerSession, pkg.questions.length);

                  return (
                    <div
                      key={pkg.id}
                      onClick={() => setChosenFocusPkgId(pkg.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setChosenFocusPkgId(pkg.id);
                        }
                      }}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isChosen
                          ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332] shadow-sm'
                          : 'bg-white text-[#1B4332] border-[#E5DEC9] hover:border-[#F59E0B]'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                          <span className="font-mono">{pkg.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>Kelas {pkg.targetGrade}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{count} Soal</span>
                          {isAssigned && (
                            <span
                              className={isChosen ? 'text-[#FDE68A]' : 'text-[#0D9488]'}
                            >
                              · Paket Terjadwal Anda
                            </span>
                          )}
                          {!isAssigned && isGradeMatch && (
                            <span className={isChosen ? 'text-[#FDE68A]' : 'text-[#B45309]'}>
                              · Sesuai Jenjang
                            </span>
                          )}
                        </div>
                        <div className="font-bold text-sm sm:text-base">{pkg.title}</div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isChosen && (
                          <CheckCircle2
                            className="w-5 h-5 text-[#FDE68A] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleConfirmFocusPackage(pkg);
                          }}
                          className={`px-3.5 py-2 rounded-lg font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap ${
                            isChosen
                              ? 'bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332]'
                              : 'bg-[#FDF6E3] hover:bg-[#F59E0B]/30 text-[#1B4332] border border-[#D8CEB4]'
                          }`}
                        >
                          Kerjakan <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="px-6 py-4 bg-[#F7F0DB] border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFocusPickerOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#D8CEB4] bg-white text-xs font-semibold text-[#1B4332]"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={sortedPackages.length === 0}
                onClick={() => handleConfirmFocusPackage()}
                className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm inline-flex items-center gap-2 shadow-xs"
              >
                <Play className="w-4 h-4 fill-current" />
                Kerjakan Paket Terpilih Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
