import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Crosshair,
  FileText,
  Flame,
  Gamepad2,
  Home,
  Lock,
  LogOut,
  Menu,
  Play,
  Search,
  Shield,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import heroStorybookImg from '../assets/images/hero_nusaquest_storybook_1796152363726.jpg';
import featuredIslandImg from '../assets/images/featured_nusaquest_island_1796152363972.jpg';
import librarySosioXImg from '../assets/images/library_sosiologi_x_1796152363907.jpg';
import librarySosioXiImg from '../assets/images/library_sosiologi_xi_1796152365192.jpg';
import iconEkspedisiImg from '../assets/images/icon_ekspedisi_rimba_1796198807570.jpg';
import iconKetapelImg from '../assets/images/icon_ketapel_prasasti_1796198811222.jpg';
import iconBentengImg from '../assets/images/icon_benteng_cendekia_1796198811040.jpg';
import iconFokusImg from '../assets/images/icon_mode_fokus_1796198809342.jpg';
import {
  ExamResult,
  ExamSettings,
  GameMode,
  GlossaryCard,
  MaterialItem,
  QuestionPackage,
  Student,
} from '../types';
import {
  getGameModeLabel,
  getRecommendedGameMode,
  isWithinSchedule,
  resolveExamSubjects,
  resolvePackageSubject,
  resolvePortalBranding,
} from '../utils/security';
import { NusaQuestBookLogo } from './StorybookArt';
import { StudentAvatar } from './StudentAvatar';

interface StudentLobbyProps {
  student: Student;
  assignedPackage: QuestionPackage | null;
  packages: QuestionPackage[];
  settings: ExamSettings;
  materials: MaterialItem[];
  glossary: GlossaryCard[];
  results: ExamResult[];
  onOpenMaterial: (m: MaterialItem) => void;
  onStartGame: (mode: GameMode, overridePackage?: QuestionPackage) => void;
  onBackHome: () => void;
  onLogout: () => void;
}

type StudentTab = 'beranda' | 'arena' | 'materi' | 'ringkasan' | 'riwayat';

const GAME_MODES: {
  id: GameMode;
  shortTitle: string;
  title: string;
  subtitle: string;
  recommendedFor?: 'X' | 'XI' | 'XII';
  desc: string;
  icon: React.FC<{ className?: string }>;
  image: string;
  cardBg: string;
  iconBg: string;
  iconText: string;
  accentBorder: string;
}[] = [
  {
    id: 'platformer',
    shortTitle: 'Ekspedisi Rimba',
    title: 'Mode 1 — Ekspedisi Rimba',
    subtitle: 'Platformer Petualangan',
    recommendedFor: 'X',
    desc: 'Lompati tebing hutan, kumpulkan permata, hindari penjaga, dan sundul Kotak Prasasti (?) untuk menjawab soal TKA.',
    icon: Compass,
    image: iconEkspedisiImg,
    cardBg: 'bg-[#F5F3FF]',
    iconBg: 'bg-[#EDE9FE]',
    iconText: 'text-[#6D28D9]',
    accentBorder: 'border-[#DDD6FE]',
  },
  {
    id: 'slingshot',
    shortTitle: 'Ketapel Prasasti',
    title: 'Mode 2 — Ketapel Prasasti',
    subtitle: 'Slingshot Physics',
    recommendedFor: 'XI',
    desc: 'Tarik ketapel batu energi dengan lintasan parabola untuk meruntuhkan benteng kayu dan memecahkan Peti Prasasti (?).',
    icon: Crosshair,
    image: iconKetapelImg,
    cardBg: 'bg-[#FFF1F2]',
    iconBg: 'bg-[#FFE4E6]',
    iconText: 'text-[#E11D48]',
    accentBorder: 'border-[#FECDD3]',
  },
  {
    id: 'defense',
    shortTitle: 'Benteng Cendekia',
    title: 'Mode 3 — Benteng Cendekia',
    subtitle: 'Lane Defense',
    recommendedFor: 'XII',
    desc: 'Kumpulkan Orb Cahaya, tempatkan penembak kristal di 4 jalur benteng, dan klik Pembawa Prasasti (?) untuk Ultimate!',
    icon: Shield,
    image: iconBentengImg,
    cardBg: 'bg-[#F0FDF4]',
    iconBg: 'bg-[#DCFCE7]',
    iconText: 'text-[#15803D]',
    accentBorder: 'border-[#BBF7D0]',
  },
  {
    id: 'direct',
    shortTitle: 'Mode Fokus',
    title: 'Mode Fokus — Tanpa Game',
    subtitle: 'Latihan Soal Langsung',
    desc: 'Mengerjakan dan mencoba seluruh butir soal TKA secara langsung dengan navigasi nomor soal, stimulus tabel, dan pembahasan instan.',
    icon: ClipboardCheck,
    image: iconFokusImg,
    cardBg: 'bg-[#FFFBEB]',
    iconBg: 'bg-[#FEF3C7]',
    iconText: 'text-[#B45309]',
    accentBorder: 'border-[#FDE68A]',
  },
];

function renderWordmark(name: string) {
  const clean = name.trim();
  if (clean.toLowerCase() === 'nusaquest') {
    return (
      <>
        Nusa<span className="text-[#0284C7]">Quest</span>
      </>
    );
  }
  const parts = clean.split(/\s+/);
  if (parts.length > 1) {
    return (
      <>
        {parts[0]} <span className="text-[#0284C7]">{parts.slice(1).join(' ')}</span>
      </>
    );
  }
  return clean;
}

export const StudentLobby: React.FC<StudentLobbyProps> = ({
  student,
  assignedPackage,
  packages,
  settings,
  materials,
  glossary,
  results,
  onOpenMaterial,
  onStartGame,
  onBackHome,
  onLogout,
}) => {
  const recommendedMode = getRecommendedGameMode(student.grade);
  const [activeTab, setActiveTab] = useState<StudentTab>('beranda');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState<GameMode>(recommendedMode);
  const [focusPickerOpen, setFocusPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('Semua');
  const [focusSubjectFilter, setFocusSubjectFilter] = useState<string>('Semua');
  const [leaderboardScope, setLeaderboardScope] = useState<'grade' | 'all'>('grade');
  const [logoFailed, setLogoFailed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedTiles, setFailedTiles] = useState<Record<string, boolean>>({});

  const showSubjectsInLobby = settings.showSubjectsInLobby !== false;
  const activeSubjects = useMemo(
    () =>
      resolveExamSubjects(settings).filter(
        (s) => s.active && (s.targetGrade === 'Semua' || s.targetGrade === student.grade)
      ),
    [settings, student.grade]
  );
  const effectiveSubjectFilter =
    showSubjectsInLobby &&
    subjectFilter !== 'Semua' &&
    activeSubjects.some((s) => s.name === subjectFilter)
      ? subjectFilter
      : 'Semua';

  const branding = resolvePortalBranding(settings);
  const showCustomLogo = Boolean(branding.brandLogoUrl && !logoFailed);
  const schedule = isWithinSchedule(settings);
  const firstName = student.name.split(' ')[0] || student.name;

  const gradeActivePackages = useMemo(() => {
    const active = packages.filter((p) => p.active && p.questions.length > 0);
    const matching = active.filter(
      (p) => p.targetGrade === student.grade || p.targetGrade === 'Semua'
    );
    return matching.length > 0 ? matching : active;
  }, [packages, student.grade]);

  const sortedPackages = useMemo(() => {
    return [...gradeActivePackages].sort((a, b) => {
      const aAssigned = assignedPackage?.id === a.id ? 0 : 1;
      const bAssigned = assignedPackage?.id === b.id ? 0 : 1;
      if (aAssigned !== bAssigned) return aAssigned - bAssigned;
      const aExact = a.targetGrade === student.grade ? 0 : 1;
      const bExact = b.targetGrade === student.grade ? 0 : 1;
      if (aExact !== bExact) return aExact - bExact;
      return a.code.localeCompare(b.code);
    });
  }, [gradeActivePackages, assignedPackage?.id, student.grade]);

  const [chosenFocusPkgId, setChosenFocusPkgId] = useState<string>(
    () =>
      (assignedPackage && sortedPackages.some((p) => p.id === assignedPackage.id)
        ? assignedPackage.id
        : sortedPackages[0]?.id) || ''
  );

  const relevantMaterials = useMemo(
    () =>
      materials.filter(
        (m) => m.targetGrade === student.grade || m.targetGrade === 'Semua'
      ),
    [materials, student.grade]
  );

  const relevantGlossary = useMemo(
    () =>
      glossary.filter(
        (g) => g.targetGrade === student.grade || g.targetGrade === 'Semua'
      ),
    [glossary, student.grade]
  );

  const query = searchQuery.trim().toLowerCase();
  const filteredMaterials = useMemo(() => {
    return relevantMaterials.filter((m) => {
      const matchQuery =
        !query ||
        m.title.toLowerCase().includes(query) ||
        m.subject.toLowerCase().includes(query) ||
        m.summary.toLowerCase().includes(query);
      const matchSubj =
        effectiveSubjectFilter === 'Semua' ||
        `${m.subject} ${m.title}`.toLowerCase().includes(effectiveSubjectFilter.toLowerCase());
      return matchQuery && matchSubj;
    });
  }, [relevantMaterials, query, effectiveSubjectFilter]);

  const filteredGlossary = useMemo(() => {
    if (!query) return relevantGlossary;
    return relevantGlossary.filter(
      (g) =>
        g.term.toLowerCase().includes(query) ||
        g.category.toLowerCase().includes(query) ||
        g.definition.toLowerCase().includes(query)
    );
  }, [relevantGlossary, query]);

  // Student personal exam history & best score
  const studentResults = useMemo(
    () =>
      results
        .filter((r) => r.nis === student.nis)
        .sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
    [results, student.nis]
  );

  const bestScore = useMemo(() => {
    if (studentResults.length === 0) return 0;
    return Math.max(...studentResults.map((r) => r.score));
  }, [studentResults]);

  const latestAttempt = studentResults[0] || null;
  const hasPassedKKM = bestScore >= 75;

  // Real Leaderboard grouped by best score per student
  const leaderboard = useMemo(() => {
    const scoped =
      leaderboardScope === 'grade'
        ? results.filter((r) => r.grade === student.grade)
        : results;
    const byStudent = new Map<
      string,
      {
        nis: string;
        name: string;
        grade: string;
        score: number;
        packageCode: string;
      }
    >();
    for (const r of scoped) {
      const existing = byStudent.get(r.nis);
      if (!existing || r.score > existing.score) {
        byStudent.set(r.nis, {
          nis: r.nis,
          name: r.studentName,
          grade: r.grade,
          score: r.score,
          packageCode: r.packageCode,
        });
      }
    }
    return Array.from(byStudent.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [results, leaderboardScope, student.grade]);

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

  const navItems: {
    id: StudentTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    count?: number;
  }[] = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'arena', label: 'Arena Ujian', icon: Gamepad2, count: sortedPackages.length },
    { id: 'materi', label: 'Materi & Modul', icon: BookOpen, count: relevantMaterials.length },
    { id: 'ringkasan', label: 'Kartu Ringkasan', icon: Sparkles, count: relevantGlossary.length },
    { id: 'riwayat', label: 'Riwayat & Peringkat', icon: Trophy, count: studentResults.length },
  ];

  // Progress ring math
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = Math.min(100, Math.max(0, bestScore));
  const ringStrokeOffset = ringCircumference * (1 - ringProgress / 100);

  const packetCover =
    student.grade === 'X'
      ? librarySosioXImg
      : student.grade === 'XI'
      ? librarySosioXiImg
      : featuredIslandImg;

  const continueProgress = latestAttempt
    ? Math.min(100, latestAttempt.score)
    : assignedPackage
    ? 15
    : 0;

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0F172A] flex">
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Left Sidebar (Lingora Style) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-[#E2E8F0] flex flex-col justify-between shrink-0 transition-transform duration-200 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-5 overflow-y-auto">
          {/* Brand Lockup */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-2.5 min-w-0 text-left group"
            >
              {showCustomLogo ? (
                <img
                  src={branding.brandLogoUrl}
                  alt={branding.brandName}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="w-9 h-9 rounded-xl object-contain shrink-0"
                />
              ) : (
                <NusaQuestBookLogo className="w-9 h-9 shrink-0" />
              )}
              <div className="min-w-0">
                <div className="font-display font-bold text-lg text-[#1E3A8A] leading-none truncate group-hover:text-[#2563EB] transition-colors">
                  {renderWordmark(branding.brandName)}
                </div>
                <div className="text-[11px] font-medium text-[#64748B] mt-1 truncate">
                  Portal Belajar Siswa
                </div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Tutup menu siswa"
              className="lg:hidden p-1.5 rounded-lg text-[#475569] hover:bg-[#F1F5F9]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Student Profile Card positioned right ABOVE Beranda */}
          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
            <div className="flex items-center gap-3">
              <StudentAvatar
                name={student.name}
                foto={student.foto}
                className="w-11 h-11 rounded-full border-2 border-[#BFDBFE] shrink-0"
                textClassName="text-sm"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#0F172A] leading-snug line-clamp-2">
                  {student.name}
                </div>
                <div className="text-[11px] font-medium text-[#64748B] mt-0.5 tabular-nums">
                  Kelas {student.className || student.grade} · Absen {student.absentNo}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={onBackHome}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-white hover:bg-[#EFF6FF] border border-[#E2E8F0] text-[11px] font-semibold text-[#475569] hover:text-[#1D4ED8] inline-flex items-center justify-center gap-1 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Depan
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="flex-1 py-1.5 px-2.5 rounded-lg bg-white hover:bg-red-50 border border-[#E2E8F0] hover:border-red-200 text-[11px] font-semibold text-[#475569] hover:text-red-600 inline-flex items-center justify-center gap-1 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between gap-2 transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#2563EB]' : 'text-[#64748B]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && (
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? 'text-[#1D4ED8] font-bold' : 'text-[#94A3B8]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Highlight Card */}
        <div className="p-4 border-t border-[#E2E8F0]">
          <div className="p-4 rounded-2xl bg-[#F0F7FF] border border-[#DBEAFE] space-y-2.5 text-center">
            <img
              src={iconFokusImg}
              alt="Mode Fokus"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-2xl object-cover mx-auto border-2 border-white shadow-xs"
            />
            <div>
              <div className="font-display font-bold text-sm text-[#0F172A]">Mode Fokus</div>
              <p className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                Latihan soal HOTS langsung per paket tanpa permainan.
              </p>
            </div>
            <button
              type="button"
              disabled={!canStart}
              onClick={() => handleLaunchMode('direct')}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
                canStart
                  ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              Pilih Paket Soal
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Workspace Header */}
        <header className="sticky top-0 z-30 bg-[#F4F8FC]/95 backdrop-blur-sm border-b border-[#E2E8F0] px-4 sm:px-7 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Buka menu siswa"
              className="lg:hidden p-2 rounded-xl bg-white border border-[#E2E8F0] text-[#0F172A] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari materi, kisi-kisi, atau konsep sosiologi..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 text-sm font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
              <Flame className="w-4 h-4 text-[#F97316]" />
              <span>{studentResults.length} Ujian</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 text-sm font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
              <Award className="w-4 h-4 text-[#0284C7]" />
              <span>Skor {bestScore}</span>
            </div>
            <div className="text-xs font-semibold text-[#475569] tabular-nums whitespace-nowrap">
              Kelas {student.grade} · {settings.durationMinutes}m
            </div>
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 px-4 sm:px-7 py-6 max-w-[1400px] w-full mx-auto">
          {/* Live Search Banner if searching in Beranda */}
          {query && activeTab === 'beranda' && (
            <div className="mb-6 bg-white border border-[#E2E8F0] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-[#475569]">
                Hasil pencarian untuk <strong className="text-[#0F172A]">"{searchQuery}"</strong>:{' '}
                <span className="font-semibold text-[#2563EB]">
                  {filteredMaterials.length} materi
                </span>
                {' · '}
                <span className="font-semibold text-[#0284C7]">
                  {filteredGlossary.length} kartu ringkasan
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('materi')}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Lihat Materi →
                </button>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          {activeTab === 'beranda' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Center Main Column (8 cols on XL) */}
              <div className="xl:col-span-8 space-y-6">
                {/* 1. Sky-Blue Welcome Hero Banner (Lingora-inspired) */}
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#DBEAFE] via-[#E0F2FE] to-[#BAE6FD] border border-[#BFDBFE] p-6 sm:p-8">
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="max-w-md space-y-4">
                      <div className="text-xs font-semibold text-[#1E40AF]">
                        Peserta {student.status || 'Aktif'} · NIS {student.nis} · NISN {student.nisn}
                      </div>
                      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight text-balance">
                        Selamat datang,{' '}
                        <span className="text-[#2563EB]">{firstName}!</span>
                      </h1>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        Satu sesi latihan lebih dekat menuju target KKM 75. Pilih arena permainan edukatif atau kerjakan paket langsung.
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          disabled={!canStart}
                          onClick={() => handleLaunchMode(effectiveMode)}
                          className={`px-6 py-3 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                            canStart
                              ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm'
                              : 'bg-slate-300 text-slate-600 cursor-not-allowed'
                          }`}
                        >
                          {effectiveMode === 'direct'
                            ? 'Pilih Paket & Mulai'
                            : 'Lanjutkan Petualangan'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('materi')}
                          className="px-4 py-3 rounded-full bg-white/85 hover:bg-white text-[#1E3A8A] font-semibold text-xs border border-white transition-colors whitespace-nowrap"
                        >
                          Baca Materi ({relevantMaterials.length})
                        </button>
                      </div>
                    </div>

                    {/* Right Hero Visual + Floating Packet Chip */}
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <div className="px-3.5 py-2 rounded-full bg-white/95 border border-[#DBEAFE] shadow-xs text-xs font-bold text-[#0F172A] inline-flex items-center gap-2 whitespace-nowrap">
                        {showSubjectsInLobby && assignedPackage && (
                          <>
                            <span className="text-[#0284C7]">
                              {resolvePackageSubject(assignedPackage)}
                            </span>
                            <span className="text-[#94A3B8]" aria-hidden="true">·</span>
                          </>
                        )}
                        <span className="text-[#2563EB] font-mono">
                          {assignedPackage ? assignedPackage.code : 'BELUM ADA'}
                        </span>
                        <span className="text-[#94A3B8]" aria-hidden="true">·</span>
                        <span>Kelas {student.grade}</span>
                      </div>

                      <div className="w-full md:w-64 h-40 sm:h-44 rounded-2xl overflow-hidden border-2 border-white/80 shadow-sm bg-[#93C5FD]/40">
                        {!heroImgFailed ? (
                          <img
                            src={heroStorybookImg}
                            alt="Ilustrasi petualangan belajar NusaQuest"
                            referrerPolicy="no-referrer"
                            onError={() => setHeroImgFailed(true)}
                            className="w-full h-full object-cover object-center"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#60A5FA] to-[#38BDF8] text-white p-4 text-center">
                            <Compass className="w-8 h-8 mb-1" />
                            <div className="font-display font-bold text-sm">
                              {branding.brandName}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2. Continue Learning / Paket Terjadwal Card */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                      Paket Terjadwal Anda
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('arena')}
                      className="text-xs font-bold text-[#2563EB] hover:underline whitespace-nowrap"
                    >
                      Lihat Semua Arena
                    </button>
                  </div>

                  <div className="bg-[#EFF6FF]/90 border border-[#DBEAFE] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <img
                        src={packetCover}
                        alt={assignedPackage?.title || 'Paket Ujian'}
                        referrerPolicy="no-referrer"
                        className="w-24 h-16 rounded-xl object-cover shrink-0 border border-white shadow-xs"
                      />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="font-display font-bold text-base text-[#0F172A] truncate">
                          {assignedPackage?.title || 'Belum ada paket aktif'}
                        </div>
                        <div className="text-xs text-[#475569] tabular-nums">
                          {assignedPackage
                            ? `${
                                showSubjectsInLobby ? `${resolvePackageSubject(assignedPackage)} · ` : ''
                              }${assignedPackage.code} · ${Math.min(
                                assignedPackage.questionsPerSession,
                                assignedPackage.questions.length
                              )} Butir HOTS · ${settings.durationMinutes} Menit`
                            : 'Hubungi guru pengampu untuk mengaktifkan paket soal.'}
                        </div>
                        <div className="flex items-center gap-3 pt-0.5">
                          <div className="flex-1 max-w-xs h-2 rounded-full bg-white overflow-hidden border border-[#DBEAFE]">
                            <div
                              className="h-full bg-[#2563EB] rounded-full transition-all"
                              style={{ width: `${continueProgress}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-[#1E40AF] font-mono tabular-nums">
                            {latestAttempt ? `${latestAttempt.score}%` : 'Siap'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!canStart}
                      onClick={() => handleLaunchMode(effectiveMode)}
                      className={`px-5 py-2.5 rounded-full font-bold text-xs inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors whitespace-nowrap ${
                        canStart
                          ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Mulai Sekarang
                    </button>
                  </div>
                </section>

                {/* 3. Pastel 4-Tile Arena Selector (Build Your Skills style) */}
                <section className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#0F172A]">
                        Pilih Arena Permainan
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        {settings.gamePolicy === 'locked_by_grade'
                          ? `Kebijakan Guru: Mode game dikunci untuk Kelas ${student.grade} (Mode Fokus tetap terbuka).`
                          : 'Klik salah satu arena untuk langsung bermain atau pilih Mode Fokus tanpa game.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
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
                          className={`p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                            isLockedOut
                              ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                              : isSelected
                              ? `${g.cardBg} ${g.accentBorder} ring-2 ring-[#2563EB] cursor-pointer`
                              : `${g.cardBg} ${g.accentBorder} hover:shadow-sm cursor-pointer`
                          }`}
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-start justify-between gap-2">
                              {!failedTiles[g.id] ? (
                                <img
                                  src={g.image}
                                  alt={g.shortTitle}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedTiles((prev) => ({ ...prev, [g.id]: true }))
                                  }
                                  className={`w-14 h-14 rounded-2xl object-cover shrink-0 border-2 border-white shadow-xs ${
                                    isLockedOut ? 'grayscale opacity-50' : ''
                                  }`}
                                />
                              ) : (
                                <div
                                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2 border-white shadow-xs ${
                                    isLockedOut
                                      ? 'bg-slate-200 text-slate-400'
                                      : `${g.iconBg} ${g.iconText}`
                                  }`}
                                >
                                  <Icon className="w-6 h-6" />
                                </div>
                              )}
                              {isRec && !isLockedOut && (
                                <span className="text-[11px] font-bold text-[#2563EB] text-right leading-tight">
                                  Rekomendasi<br />Kelas {student.grade}
                                </span>
                              )}
                            </div>
                            <div>
                              <div className="font-display font-bold text-sm text-[#0F172A] leading-snug">
                                {g.shortTitle}
                              </div>
                              <div className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                                {g.subtitle}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-black/5">
                            {isLockedOut ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
                                <Lock className="w-3 h-3" /> Jenjang Lain
                              </span>
                            ) : (
                              <button
                                type="button"
                                disabled={!canStart}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedMode(g.id);
                                  handleLaunchMode(g.id);
                                }}
                                className="w-full inline-flex items-center justify-between text-xs font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors"
                              >
                                <span>{g.id === 'direct' ? 'Pilih Paket' : 'Mulai'}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 4. Study Modules & Kisi-Kisi Row (Popular Topics style) */}
                <section className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                      Materi &amp; Kisi-Kisi Kelas {student.grade}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('materi')}
                      className="text-xs font-bold text-[#2563EB] hover:underline whitespace-nowrap"
                    >
                      Semua Materi ({relevantMaterials.length})
                    </button>
                  </div>

                  {showSubjectsInLobby && activeSubjects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSubjectFilter('Semua')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          effectiveSubjectFilter === 'Semua'
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#93C5FD]'
                        }`}
                      >
                        Semua Mapel
                      </button>
                      {activeSubjects.map((subj) => (
                        <button
                          key={subj.id}
                          type="button"
                          onClick={() => setSubjectFilter(subj.name)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                            effectiveSubjectFilter === subj.name
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-[#93C5FD]'
                          }`}
                        >
                          {subj.name}
                        </button>
                      ))}
                    </div>
                  )}

                  {filteredMaterials.length === 0 ? (
                    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 text-center text-sm text-[#64748B]">
                      Tidak ada materi yang cocok dengan pencarian Anda.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {filteredMaterials.slice(0, 4).map((mat) => (
                        <div
                          key={mat.id}
                          className="bg-white border border-[#E2E8F0] rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-[#93C5FD] transition-colors"
                        >
                          <div className="space-y-1.5">
                            <div className="text-xs font-medium text-[#64748B]">
                              {mat.subject} · Kelas {mat.targetGrade} · {mat.kisiKisi.length} Indikator
                            </div>
                            <h3 className="font-bold text-sm text-[#0F172A] line-clamp-2">
                              {mat.title}
                            </h3>
                            <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                              {mat.summary}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenMaterial(mat)}
                            className="w-full py-2 px-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#BFDBFE] text-xs font-bold text-[#1D4ED8] inline-flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            Buka Dual-Mode Viewer
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>

              {/* Right Summary Rail (4 cols on XL) */}
              <aside className="xl:col-span-4 space-y-5">
                {/* 1. Target Belajar & KKM Circular Ring */}
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-base text-[#0F172A]">
                      Target Nilai & KKM
                    </h2>
                    <span className="text-xs font-bold text-[#0284C7]">KKM 75</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="relative w-24 h-24 shrink-0">
                      <svg viewBox="0 0 96 96" className="w-24 h-24 -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r={ringRadius}
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="8"
                        />
                        <circle
                          cx="48"
                          cy="48"
                          r={ringRadius}
                          fill="none"
                          stroke={hasPassedKKM ? '#16A34A' : '#2563EB'}
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringStrokeOffset}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="font-display font-bold text-lg text-[#0F172A] tabular-nums leading-none">
                          {bestScore}
                        </span>
                        <span className="text-[10px] font-semibold text-[#64748B] mt-0.5">
                          / 100
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="font-bold text-sm text-[#0F172A]">
                        {studentResults.length === 0
                          ? 'Belum ada riwayat skor'
                          : hasPassedKKM
                          ? 'Melampaui KKM 75!'
                          : 'Terus berlatih!'}
                      </div>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        {studentResults.length === 0
                          ? 'Selesaikan minimal 10 soal & 7 benar di mode permainan atau Mode Fokus.'
                          : `${studentResults.length} kali percobaan selesai · Mode terakhir: ${getGameModeLabel(
                              latestAttempt.gameMode
                            )}.`}
                      </p>
                    </div>
                  </div>

                  {/* Checklist Status (Mon..Fri dots replacement with real readiness checks) */}
                  <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#F1F5F9] text-center">
                    {[
                      { label: 'Jadwal', ok: schedule.allowed },
                      { label: 'Paket', ok: Boolean(assignedPackage) },
                      { label: 'Materi', ok: relevantMaterials.length > 0 },
                      { label: 'KKM 75', ok: hasPassedKKM },
                    ].map((chk) => (
                      <div key={chk.label} className="space-y-1">
                        <div
                          className={`w-7 h-7 rounded-full mx-auto flex items-center justify-center ${
                            chk.ok
                              ? 'bg-[#DCFCE7] text-[#15803D]'
                              : 'bg-[#F1F5F9] text-[#94A3B8]'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div className="text-[11px] font-medium text-[#475569]">
                          {chk.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Papan Peringkat Real (Leaderboard) */}
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display font-bold text-base text-[#0F172A]">
                      Papan Peringkat
                    </h2>
                    <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F1F5F9] text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setLeaderboardScope('grade')}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          leaderboardScope === 'grade'
                            ? 'bg-white text-[#1D4ED8] shadow-xs'
                            : 'text-[#64748B]'
                        }`}
                      >
                        Kelas {student.grade}
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeaderboardScope('all')}
                        className={`px-2 py-1 rounded-md transition-colors ${
                          leaderboardScope === 'all'
                            ? 'bg-white text-[#1D4ED8] shadow-xs'
                            : 'text-[#64748B]'
                        }`}
                      >
                        Semua
                      </button>
                    </div>
                  </div>

                  {leaderboard.length === 0 ? (
                    <div className="py-5 text-center text-xs text-[#64748B] bg-[#F8FAFC] rounded-xl border border-dashed border-[#CBD5E1] px-3">
                      Belum ada nilai tercatat. Jadilah peserta pertama di papan peringkat!
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {leaderboard.map((entry, idx) => {
                        const isMe = entry.nis === student.nis;
                        return (
                          <div
                            key={entry.nis}
                            className={`px-3 py-2 rounded-xl flex items-center justify-between gap-2 ${
                              isMe
                                ? 'bg-[#EFF6FF] border border-[#BFDBFE]'
                                : 'bg-[#F8FAFC]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                                  idx === 0
                                    ? 'bg-[#FEF3C7] text-[#B45309]'
                                    : idx === 1
                                    ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                                    : idx === 2
                                    ? 'bg-[#FFEDD5] text-[#C2410C]'
                                    : 'bg-white text-[#64748B] border border-[#E2E8F0]'
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-[#0F172A] truncate">
                                  {isMe ? `${entry.name} (Anda)` : entry.name}
                                </div>
                                <div className="text-[11px] text-[#64748B] tabular-nums">
                                  Kelas {entry.grade} · {entry.packageCode}
                                </div>
                              </div>
                            </div>
                            <span className="font-mono font-bold text-sm text-[#1D4ED8] tabular-nums shrink-0">
                              {entry.score}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 3. Kartu Jadwal & Glosarium Singkat (Soft Blue Card) */}
                <div className="bg-gradient-to-br from-[#E0F2FE] to-[#DBEAFE] border border-[#BFDBFE] rounded-2xl p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-display font-bold text-sm text-[#0F172A]">
                        Gerbang Ujian: {schedule.allowed ? 'Terbuka' : 'Terkunci'}
                      </div>
                      <p className="text-xs text-[#334155] mt-1 leading-relaxed">
                        {sortedPackages.length} paket soal aktif siap untuk Kelas {student.grade}.
                        Tersedia {relevantGlossary.length} kartu glosarium ringkas.
                      </p>
                    </div>
                    <Clock className="w-6 h-6 text-[#2563EB] shrink-0" />
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('ringkasan')}
                      className="flex-1 py-2 px-3 rounded-xl bg-white hover:bg-[#F8FAFC] text-[#1E40AF] font-bold text-xs border border-[#BFDBFE] transition-colors"
                    >
                      Buka Kartu Ringkasan
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* SUB-VIEW: ARENA UJIAN */}
          {activeTab === 'arena' && (
            <section className="space-y-5">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold text-[#0F172A]">
                    Arena Permainan & Mode Fokus
                  </h1>
                  <p className="text-sm text-[#475569] mt-1">
                    {settings.gamePolicy === 'locked_by_grade'
                      ? `Kebijakan Guru: Mode game disesuaikan ke Kelas ${student.grade}. Mode Fokus tetap bebas dipilih.`
                      : 'Pilih salah satu arena untuk memulai langsung, atau pilih Mode Fokus untuk memilih paket soal.'}
                  </p>
                </div>
                <div className="text-xs font-semibold text-[#1E40AF] bg-[#EFF6FF] border border-[#DBEAFE] px-4 py-2 rounded-xl tabular-nums">
                  Paket Terjadwal: {assignedPackage?.code || '-'} · Durasi {settings.durationMinutes} Menit
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      className={`p-6 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                        isLockedOut
                          ? 'bg-slate-100 border-slate-200 text-slate-400'
                          : isSelected
                          ? 'bg-white border-[#2563EB] ring-2 ring-[#2563EB]/20'
                          : 'bg-white border-[#E2E8F0] hover:border-[#93C5FD]'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          {!failedTiles[g.id] ? (
                            <img
                              src={g.image}
                              alt={g.shortTitle}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedTiles((prev) => ({ ...prev, [g.id]: true }))
                              }
                              className={`w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-xs ${
                                isLockedOut ? 'grayscale opacity-50' : ''
                              }`}
                            />
                          ) : (
                            <div
                              className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 border-white shadow-xs ${
                                isLockedOut
                                  ? 'bg-slate-200 text-slate-400'
                                  : `${g.iconBg} ${g.iconText}`
                              }`}
                            >
                              <Icon className="w-7 h-7" />
                            </div>
                          )}
                          {isLockedOut ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold">
                              <Lock className="w-3.5 h-3.5" /> Khusus Jenjang Lain
                            </span>
                          ) : isRec ? (
                            <span className="text-xs font-bold text-[#2563EB]">
                              Rekomendasi Kelas {student.grade}
                            </span>
                          ) : null}
                        </div>
                        <div>
                          <h2 className="font-display font-bold text-lg text-[#0F172A]">
                            {g.title}
                          </h2>
                          <div className="text-xs font-medium text-[#64748B]">{g.subtitle}</div>
                        </div>
                        <p className="text-sm text-[#475569] leading-relaxed">{g.desc}</p>
                      </div>

                      {!isLockedOut && (
                        <button
                          type="button"
                          disabled={!canStart}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMode(g.id);
                            handleLaunchMode(g.id);
                          }}
                          className={`w-full py-3 px-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
                            canStart
                              ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          <Play className="w-4 h-4 fill-current" />
                          {g.id === 'direct' ? 'Pilih Paket & Mulai' : 'Mulai Sekarang'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* SUB-VIEW: MATERI & MODUL */}
          {activeTab === 'materi' && (
            <section className="space-y-5">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 space-y-3">
                <div>
                  <h1 className="font-display text-2xl font-bold text-[#0F172A]">
                    Materi &amp; Kisi-Kisi Otomatis (Kelas {student.grade})
                  </h1>
                  <p className="text-sm text-[#475569] mt-1">
                    Baca dokumen asli PDF dan sajian interaktif lengkap dengan pencarian bab serta latihan soal mandiri.
                  </p>
                </div>
                {showSubjectsInLobby && activeSubjects.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setSubjectFilter('Semua')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        effectiveSubjectFilter === 'Semua'
                          ? 'bg-[#2563EB] text-white border-[#2563EB]'
                          : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#93C5FD]'
                      }`}
                    >
                      Semua Mapel
                    </button>
                    {activeSubjects.map((subj) => (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => setSubjectFilter(subj.name)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          effectiveSubjectFilter === subj.name
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#93C5FD]'
                        }`}
                      >
                        {subj.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {filteredMaterials.length === 0 ? (
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center text-sm text-[#64748B]">
                  Belum ada materi tersedia yang sesuai pencarian Anda.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredMaterials.map((mat) => (
                    <div
                      key={mat.id}
                      className="bg-white border border-[#E2E8F0] rounded-2xl p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-[#0284C7]">
                          {mat.subject} · Target: Kelas {mat.targetGrade}
                        </div>
                        <h2 className="font-display font-bold text-lg text-[#0F172A]">
                          {mat.title}
                        </h2>
                        <p className="text-xs text-[#475569] leading-relaxed">{mat.summary}</p>
                        {mat.kisiKisi.length > 0 && (
                          <div className="pt-3 border-t border-[#F1F5F9] space-y-1">
                            <div className="text-xs font-bold text-[#0F172A]">
                              Kisi-Kisi HOTS ({mat.kisiKisi.length} Indikator):
                            </div>
                            <ul className="space-y-1 text-xs text-[#475569] list-disc pl-4">
                              {mat.kisiKisi.slice(0, 3).map((k, i) => (
                                <li key={i}>{k}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenMaterial(mat)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <FileText className="w-4 h-4" />
                        Buka Dual-Mode Viewer
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* SUB-VIEW: KARTU RINGKASAN */}
          {activeTab === 'ringkasan' && (
            <section className="space-y-5">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6">
                <h1 className="font-display text-2xl font-bold text-[#0F172A]">
                  Kartu Ringkasan Konsep Kunci (Kelas {student.grade})
                </h1>
                <p className="text-sm text-[#475569] mt-1">
                  Glosarium cepat istilah penting dan tips penerapan soal HOTS.
                </p>
              </div>

              {filteredGlossary.length === 0 ? (
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center text-sm text-[#64748B]">
                  Belum ada kartu ringkasan yang sesuai pencarian.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredGlossary.map((card) => (
                    <div
                      key={card.id}
                      className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-2"
                    >
                      <div className="text-xs font-bold text-[#0284C7]">
                        {card.category} · Kelas {card.targetGrade}
                      </div>
                      <h2 className="font-display font-bold text-base text-[#0F172A]">
                        {card.term}
                      </h2>
                      <p className="text-xs text-[#475569] leading-relaxed">{card.definition}</p>
                      <div className="pt-2 border-t border-[#F1F5F9] text-xs font-semibold text-[#1E3A8A]">
                        Tips: {card.applicationTip}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* SUB-VIEW: RIWAYAT & PERINGKAT */}
          {activeTab === 'riwayat' && (
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 space-y-4">
                <h1 className="font-display text-xl font-bold text-[#0F172A]">
                  Riwayat Ujian Anda ({studentResults.length})
                </h1>
                {studentResults.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#64748B] bg-[#F8FAFC] rounded-xl border border-dashed border-[#CBD5E1]">
                    Anda belum menyelesaikan sesi ujian atau latihan. Mulai dari menu Arena Ujian!
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {studentResults.map((r) => (
                      <div
                        key={r.id}
                        className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-sm text-[#0F172A]">
                            Paket {r.packageCode} · {getGameModeLabel(r.gameMode)}
                          </div>
                          <div className="text-xs text-[#64748B] tabular-nums mt-0.5">
                            {new Date(r.completedAt).toLocaleString('id-ID')} · Benar{' '}
                            {r.correctCount}/{r.totalQuestions}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-bold text-lg text-[#0F172A] tabular-nums">
                            {r.score}
                          </div>
                          <div
                            className={`text-xs font-bold ${
                              r.status === 'TUNTAS' ? 'text-[#15803D]' : 'text-[#DC2626]'
                            }`}
                          >
                            {r.status}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[#0F172A]">
                    Papan Peringkat
                  </h2>
                  <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F1F5F9] text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setLeaderboardScope('grade')}
                      className={`px-2.5 py-1 rounded-md ${
                        leaderboardScope === 'grade'
                          ? 'bg-white text-[#1D4ED8] shadow-xs'
                          : 'text-[#64748B]'
                      }`}
                    >
                      Kelas {student.grade}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLeaderboardScope('all')}
                      className={`px-2.5 py-1 rounded-md ${
                        leaderboardScope === 'all'
                          ? 'bg-white text-[#1D4ED8] shadow-xs'
                          : 'text-[#64748B]'
                      }`}
                    >
                      Semua
                    </button>
                  </div>
                </div>

                {leaderboard.length === 0 ? (
                  <p className="text-xs text-[#64748B]">Belum ada nilai peserta tercatat.</p>
                ) : (
                  <div className="space-y-2.5">
                    {leaderboard.map((entry, idx) => {
                      const isMe = entry.nis === student.nis;
                      return (
                        <div
                          key={entry.nis}
                          className={`p-3 rounded-xl flex items-center justify-between gap-3 ${
                            isMe
                              ? 'bg-[#EFF6FF] border border-[#BFDBFE]'
                              : 'bg-[#F8FAFC] border border-[#E2E8F0]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono font-bold text-sm text-[#475569] w-5 text-center tabular-nums">
                              #{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="font-bold text-xs text-[#0F172A] truncate">
                                {isMe ? `${entry.name} (Anda)` : entry.name}
                              </div>
                              <div className="text-[11px] text-[#64748B] tabular-nums">
                                Kelas {entry.grade} · {entry.packageCode}
                              </div>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-base text-[#1D4ED8] tabular-nums">
                            {entry.score}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Mode Fokus Package Choice Modal */}
      {focusPickerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="focus-pkg-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
        >
          <div className="bg-white border border-[#E2E8F0] rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 bg-gradient-to-r from-[#1D4ED8] to-[#0284C7] text-white flex items-center justify-between gap-4">
              <div>
                <h2 id="focus-pkg-title" className="text-lg sm:text-xl font-bold font-display">
                  Pilih Paket Soal — Mode Fokus (Kelas {student.grade})
                </h2>
                <p className="text-xs text-[#DBEAFE] mt-0.5">
                  Menampilkan paket soal aktif jenjang Kelas {student.grade}. Anda ingin mengerjakan paket yang mana?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFocusPickerOpen(false)}
                aria-label="Tutup pemilih paket"
                className="p-2 rounded-lg bg-white/15 hover:bg-white/25"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#F8FAFC]">
              {showSubjectsInLobby &&
                (() => {
                  const distinctSubj = Array.from(
                    new Set(sortedPackages.map((p) => resolvePackageSubject(p)))
                  );
                  if (distinctSubj.length <= 1) return null;
                  return (
                    <div className="flex flex-wrap items-center gap-1.5 pb-1">
                      <button
                        type="button"
                        onClick={() => setFocusSubjectFilter('Semua')}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                          focusSubjectFilter === 'Semua'
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white text-[#475569] border-[#E2E8F0]'
                        }`}
                      >
                        Semua Mapel
                      </button>
                      {distinctSubj.map((subjName) => (
                        <button
                          key={subjName}
                          type="button"
                          onClick={() => setFocusSubjectFilter(subjName)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                            focusSubjectFilter === subjName
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-white text-[#475569] border-[#E2E8F0]'
                          }`}
                        >
                          {subjName}
                        </button>
                      ))}
                    </div>
                  );
                })()}

              {sortedPackages.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#64748B] border border-dashed border-[#CBD5E1] rounded-xl bg-white">
                  Belum ada paket soal aktif yang tersedia untuk jenjang Kelas {student.grade}.
                </div>
              ) : (
                sortedPackages
                  .filter(
                    (pkg) =>
                      !showSubjectsInLobby ||
                      focusSubjectFilter === 'Semua' ||
                      resolvePackageSubject(pkg) === focusSubjectFilter
                  )
                  .map((pkg) => {
                  const isChosen = chosenFocusPkgId === pkg.id;
                  const isAssigned = assignedPackage?.id === pkg.id;
                  const isGradeMatch = pkg.targetGrade === student.grade;
                  const count = Math.min(pkg.questionsPerSession, pkg.questions.length);
                  const pkgSubj = resolvePackageSubject(pkg);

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
                          ? 'bg-[#EFF6FF] text-[#0F172A] border-[#2563EB] ring-1 ring-[#2563EB]'
                          : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#93C5FD]'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569]">
                          {showSubjectsInLobby && (
                            <>
                              <span className="text-[#0284C7]">{pkgSubj}</span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span className="font-mono text-[#1D4ED8]">{pkg.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>Kelas {pkg.targetGrade}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{count} Soal</span>
                          {isAssigned && (
                            <span className="text-[#0284C7]">· Paket Terjadwal Anda</span>
                          )}
                          {!isAssigned && isGradeMatch && (
                            <span className="text-[#15803D]">· Sesuai Jenjang</span>
                          )}
                        </div>
                        <div className="font-bold text-sm sm:text-base">{pkg.title}</div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isChosen && (
                          <CheckCircle2
                            className="w-5 h-5 text-[#2563EB] shrink-0"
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
                              ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                              : 'bg-[#F1F5F9] hover:bg-[#DBEAFE] text-[#0F172A]'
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

            <div className="px-6 py-4 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFocusPickerOpen(false)}
                className="px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#475569]"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={sortedPackages.length === 0}
                onClick={() => handleConfirmFocusPackage()}
                className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm inline-flex items-center gap-2 shadow-xs"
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
