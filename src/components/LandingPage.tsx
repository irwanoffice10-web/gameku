import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  Lock,
  Medal,
  Menu,
  MessageCircle,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import heroStorybookImg from '../assets/images/hero_nusaquest_storybook_1796152363726.jpg';
import featuredIslandImg from '../assets/images/featured_nusaquest_island_1796152363972.jpg';
import librarySosioXImg from '../assets/images/library_sosiologi_x_1796152363907.jpg';
import librarySosioXiImg from '../assets/images/library_sosiologi_xi_1796152365192.jpg';
import arenaPlatformerImg from '../assets/images/arena_platformer_tile_1796152364426.jpg';
import arenaSlingshotImg from '../assets/images/arena_slingshot_tile_1796152365042.jpg';
import {
  ActiveAdminSession,
  ExamSettings,
  GameMode,
  GlossaryCard,
  MaterialItem,
  QuestionPackage,
  Student,
  SubjectItem,
  TargetClass,
} from '../types';
import {
  isWithinSchedule,
  resolveExamSubjects,
  resolvePackageSubject,
  resolvePortalBranding,
} from '../utils/security';
import { FocusPackagePickerModal } from './FocusPackagePickerModal';
import {
  ArenaDefenseIllustration,
  ArenaDirectIllustration,
  ExplorerMascotLeft,
  MaterialFallbackCover,
  NusaQuestBookLogo,
  SignpostMascotRight,
  TeacherCompanionArt,
  TopicTileIcon,
  TopicVariant,
} from './StorybookArt';

interface LandingPageProps {
  packages: QuestionPackage[];
  materials: MaterialItem[];
  glossary: GlossaryCard[];
  settings: ExamSettings;
  adminSession: ActiveAdminSession | null;
  studentSession: Student | null;
  onOpenStudentGate: () => void;
  onPlayPublicArena: (
    mode: GameMode,
    overridePackage?: QuestionPackage,
    startQuestionIdx?: number
  ) => void;
  onOpenAdminLoginOrDashboard: () => void;
  onOpenMaterial: (m: MaterialItem) => void;
}

const SparkleAccent: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#FACC15] shrink-0" aria-hidden="true">
    <path
      d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z"
      fill="currentColor"
    />
  </svg>
);

function renderBrandWordmark(name: string): React.ReactNode {
  const clean = name.trim();
  if (clean.toLowerCase() === 'nusaquest') {
    return (
      <>
        Nusa<span className="text-[#0D9488]">Quest</span>
      </>
    );
  }
  const parts = clean.split(/\s+/);
  if (parts.length > 1) {
    return (
      <>
        {parts[0]} <span className="text-[#0D9488]">{parts.slice(1).join(' ')}</span>
      </>
    );
  }
  return clean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  packages,
  materials,
  glossary,
  settings,
  adminSession,
  studentSession,
  onOpenStudentGate,
  onPlayPublicArena,
  onOpenAdminLoginOrDashboard,
  onOpenMaterial,
}) => {
  const [gradeFilter, setGradeFilter] = useState<TargetClass>('Semua');
  const [subjectFilter, setSubjectFilter] = useState<string>('Semua');
  const [libraryTab, setLibraryTab] = useState<'materi' | 'ringkasan'>('materi');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [materialOffset, setMaterialOffset] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [focusPickerOpen, setFocusPickerOpen] = useState(false);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const branding = resolvePortalBranding(settings);
  const showCustomLogo = Boolean(branding.brandLogoUrl && !failedImages['brand-logo']);
  const activePackages = packages.filter((p) => p.active && p.questions.length > 0);
  const activePackagesCount = activePackages.length;
  const schedule = isWithinSchedule(settings);

  const showSubjectsOnLanding = settings.showSubjectsOnLanding !== false;
  const configuredSubjects = resolveExamSubjects(settings);
  const landingSubjects: SubjectItem[] = configuredSubjects.filter(
    (s) => s.active && s.showOnLanding
  );
  const effectiveSubjectFilter =
    showSubjectsOnLanding &&
    subjectFilter !== 'Semua' &&
    landingSubjects.some((s) => s.name === subjectFilter)
      ? subjectFilter
      : 'Semua';

  const matchesSubject = (text: string, subjName: string) =>
    text.toLowerCase().includes(subjName.toLowerCase());

  const filteredMaterials = materials.filter((m) => {
    const gradeOk =
      gradeFilter === 'Semua' || m.targetGrade === gradeFilter || m.targetGrade === 'Semua';
    const subjOk =
      effectiveSubjectFilter === 'Semua' ||
      matchesSubject(`${m.subject} ${m.title}`, effectiveSubjectFilter);
    return gradeOk && subjOk;
  });

  const filteredGlossary =
    gradeFilter === 'Semua'
      ? glossary
      : glossary.filter((g) => g.targetGrade === gradeFilter || g.targetGrade === 'Semua');

  const maxMatOffset = Math.max(0, filteredMaterials.length - 4);
  const safeMatOffset = Math.min(materialOffset, maxMatOffset);
  const visibleMaterials =
    filteredMaterials.length > 4
      ? filteredMaterials.slice(safeMatOffset, safeMatOffset + 4)
      : filteredMaterials;

  const adminNavLabel = adminSession ? 'Panel Admin' : 'Untuk Guru';
  const adminButtonLabel = adminSession
    ? adminSession.role === 'superadmin'
      ? 'Panel Super Admin'
      : `Panel Guru (${adminSession.fullName.split(' ')[0]})`
    : 'Login Guru / Admin';

  const studentFirstName = studentSession ? studentSession.name.split(' ')[0] : '';
  const topPrimaryLabel = studentSession
    ? `Lobi (${studentFirstName})`
    : adminSession
    ? 'Panel Admin'
    : 'Login Siswa / Guru';
  const topPrimaryAction = studentSession
    ? onOpenStudentGate
    : adminSession
    ? onOpenAdminLoginOrDashboard
    : onOpenStudentGate;
  const studentGateHeroLabel = studentSession
    ? `Lanjut ke Lobi (${studentFirstName})`
    : 'Mulai Jelajahi';
  const studentGateMobileLabel = studentSession
    ? `Masuk Lobi (${studentFirstName})`
    : 'Login Siswa / Guru / Admin';

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectGradeFilter = (next: TargetClass) => {
    setGradeFilter(next);
    setMaterialOffset(0);
  };

  const handleSelectSubjectFilter = (subjName: string) => {
    setSubjectFilter(subjName);
    setMaterialOffset(0);
  };

  const topicTiles: {
    id: string;
    variant: TopicVariant;
    label: string;
    onClick: () => void;
  }[] = [
    {
      id: 'topic-x',
      variant: 'sosio-x',
      label: 'Sosiologi X',
      onClick: () => {
        setLibraryTab('materi');
        handleSelectGradeFilter('X');
        scrollToSection('pustaka');
      },
    },
    {
      id: 'topic-xi',
      variant: 'sosio-xi',
      label: 'Sosiologi XI',
      onClick: () => {
        setLibraryTab('materi');
        handleSelectGradeFilter('XI');
        scrollToSection('pustaka');
      },
    },
    {
      id: 'topic-kisi',
      variant: 'kisi',
      label: 'Kisi-Kisi HOTS',
      onClick: () => {
        setLibraryTab('materi');
        handleSelectGradeFilter('Semua');
        scrollToSection('pustaka');
      },
    },
    {
      id: 'topic-ringkasan',
      variant: 'summary',
      label: 'Kartu Ringkasan',
      onClick: () => {
        setLibraryTab('ringkasan');
        handleSelectGradeFilter('Semua');
        scrollToSection('pustaka');
      },
    },
    {
      id: 'topic-arena',
      variant: 'arena',
      label: 'Arena Game',
      onClick: () => scrollToSection('arena'),
    },
    {
      id: 'topic-direct',
      variant: 'direct',
      label: 'Mode Fokus',
      onClick: () => setFocusPickerOpen(true),
    },
  ];

  const arenaItems: {
    id: string;
    mode: GameMode;
    title: string;
    subtitle: string;
    imgSrc?: string;
    imgKey?: string;
    fallbackBg?: string;
    svgElement?: React.ReactNode;
  }[] = [
    {
      id: 'arena-platformer',
      mode: 'platformer',
      title: 'Ekspedisi Rimba',
      subtitle: 'Platformer · Kelas X',
      imgSrc: arenaPlatformerImg,
      imgKey: 'arena-platformer',
      fallbackBg: 'from-[#A7F3D0] to-[#34D399]',
    },
    {
      id: 'arena-slingshot',
      mode: 'slingshot',
      title: 'Ketapel Prasasti',
      subtitle: 'Slingshot · Kelas XI',
      imgSrc: arenaSlingshotImg,
      imgKey: 'arena-slingshot',
      fallbackBg: 'from-[#BAE6FD] to-[#7DD3FC]',
    },
    {
      id: 'arena-defense',
      mode: 'defense',
      title: 'Benteng Cendekia',
      subtitle: 'Lane Defense · Kelas XII',
      svgElement: <ArenaDefenseIllustration />,
    },
    {
      id: 'arena-direct',
      mode: 'direct',
      title: 'Mode Fokus',
      subtitle: 'Tanpa Game · Semua Kelas',
      svgElement: <ArenaDirectIllustration />,
    },
  ];

  const getMaterialImage = (mat: MaterialItem): { src?: string; key: string } => {
    if (mat.id === 'mat-x-1' || mat.targetGrade === 'X') {
      return { src: librarySosioXImg, key: `mat-img-${mat.id}` };
    }
    if (mat.id === 'mat-xi-1' || mat.targetGrade === 'XI') {
      return { src: librarySosioXiImg, key: `mat-img-${mat.id}` };
    }
    return { key: `mat-img-${mat.id}` };
  };

  return (
    <div className="min-h-screen bg-white text-[#134E4A] flex flex-col">
      {/* Top Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5F2F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded-lg"
          >
            {showCustomLogo ? (
              <img
                src={branding.brandLogoUrl}
                alt={branding.brandName}
                referrerPolicy="no-referrer"
                onError={() => markImageFailed('brand-logo')}
                className="w-8 h-8 rounded-lg object-contain shrink-0"
              />
            ) : (
              <NusaQuestBookLogo className="w-8 h-8 shrink-0" />
            )}
            <span className="font-display font-bold text-xl tracking-tight text-[#1D4ED8] max-w-[200px] sm:max-w-[260px] truncate">
              {renderBrandWordmark(branding.brandName)}
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#335C58]">
            <a
              href="#top"
              className="hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </a>
            <a
              href="#topik"
              className="hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
            >
              Topik
            </a>
            <a
              href="#pustaka"
              className="hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
            >
              Pustaka
            </a>
            <a
              href="#arena"
              className="hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
            >
              Arena
            </a>
            {adminSession ? (
              <button
                type="button"
                onClick={onOpenAdminLoginOrDashboard}
                className="hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
              >
                {adminNavLabel}
              </button>
            ) : (
              <a
                href="#untuk-guru"
                className="hover:text-[#0D9488] transition-colors whitespace-nowrap shrink-0"
              >
                {adminNavLabel}
              </a>
            )}
          </nav>

          {/* Zone 3: Single Unified Login / Portal Action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={topPrimaryAction}
              className="px-5 py-2 text-xs sm:text-sm font-bold rounded-full bg-[#FACC15] hover:bg-[#F59E0B] text-[#134E4A] transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              {topPrimaryLabel}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 rounded-lg border border-[#D4E9EC] bg-white text-[#134E4A]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5F2F3] bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-semibold text-[#134E4A]">
              <button
                type="button"
                onClick={() => scrollToSection('topik')}
                className="p-2.5 text-left rounded-xl hover:bg-[#EFFAFC]"
              >
                Jelajahi Topik
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('pustaka')}
                className="p-2.5 text-left rounded-xl hover:bg-[#EFFAFC]"
              >
                Pustaka Materi
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('arena')}
                className="p-2.5 text-left rounded-xl hover:bg-[#EFFAFC]"
              >
                Bermain &amp; Belajar
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('untuk-guru')}
                className="p-2.5 text-left rounded-xl hover:bg-[#EFFAFC]"
              >
                Untuk Guru
              </button>
            </div>
            <div className="flex flex-col gap-2 pt-2 border-t border-[#E5F2F3]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStudentGate();
                }}
                className="w-full py-2.5 rounded-full bg-[#FACC15] text-[#134E4A] font-bold text-sm"
              >
                {studentGateMobileLabel}
              </button>
              {adminSession && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdminLoginOrDashboard();
                  }}
                  className="w-full py-2.5 rounded-full border border-[#D4E9EC] bg-white text-[#134E4A] font-semibold text-sm"
                >
                  {adminButtonLabel}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Banner (Storybook Illustrated Sky World) */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#EFFAFC]">
          {/* Background Illustration */}
          <div className="relative min-h-[470px] sm:min-h-[540px] lg:min-h-[590px] flex flex-col items-center justify-start pt-8 sm:pt-12 pb-24 px-4">
            {!failedImages['hero'] ? (
              <img
                src={heroStorybookImg}
                alt="Ilustrasi penjelajah pelajar Nusantara memandang kepulauan pustaka langit"
                referrerPolicy="no-referrer"
                onError={() => markImageFailed('hero')}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-b from-[#7DD3FC] via-[#BAE6FD] to-[#D1FAE5]" />
            )}

            {/* Measured Sky Light Scrim for High-Contrast Centered Headline */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 68% 58% at 50% 24%, rgba(255,255,255,0.88) 0%, rgba(236,250,255,0.72) 48%, rgba(255,255,255,0.06) 85%)',
              }}
            />

            {/* Centered Upper Hero Typography & Primary CTA */}
            <div className="relative z-10 max-w-2xl mx-auto text-center space-y-3.5">
              <div className="text-xs sm:text-sm font-semibold text-[#0F766E]">
                {branding.heroKicker}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
                <span className="block text-[#1D4ED8] drop-shadow-[0_2px_8px_rgba(255,255,255,0.9)]">
                  {branding.heroTitleLine1}
                </span>
                <span className="block text-[#0F766E] drop-shadow-[0_2px_8px_rgba(255,255,255,0.9)]">
                  {branding.heroTitleLine2}
                </span>
              </h1>

              <p className="text-sm sm:text-base font-medium text-[#134E4A] max-w-md mx-auto leading-relaxed">
                {branding.heroSubtitle}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenStudentGate}
                  className="px-8 py-3 rounded-full bg-[#FACC15] hover:bg-[#F59E0B] text-[#134E4A] font-display font-bold text-base inline-flex items-center gap-2 transition-transform hover:scale-[1.02] shadow-md whitespace-nowrap"
                >
                  {studentGateHeroLabel}
                </button>
              </div>
            </div>
          </div>

          {/* Gentle Cloud Wave Divider */}
          <div className="relative z-10 -mt-12 pointer-events-none">
            <svg
              viewBox="0 0 1440 70"
              preserveAspectRatio="none"
              className="w-full h-12 sm:h-14 block"
              aria-hidden="true"
            >
              <path
                d="M0,44 C260,12 520,60 760,34 C1020,8 1260,48 1440,26 L1440,70 L0,70 Z"
                fill="#EBF9FB"
              />
            </svg>
          </div>
        </section>

        {/* Floating White Live Status Strip (Overlapping Hero / Topics Boundary) */}
        <div className="bg-[#EBF9FB] pb-4 px-4 sm:px-6">
          <section
            id="jadwal-status"
            aria-label="Ringkasan Status Live Ujian"
            className="relative z-20 -mt-11 sm:-mt-12 max-w-5xl mx-auto bg-white rounded-2xl sm:rounded-full shadow-lg border border-[#DCEFF2] px-5 py-3.5 sm:px-8 sm:py-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-2 items-center divide-y sm:divide-y-0 sm:divide-x divide-[#E6F2F3]">
              <div className="flex items-center gap-2.5 sm:justify-center sm:pr-3">
                <Layers className="w-5 h-5 text-[#16A34A] shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold text-[#1E3A3A] tabular-nums whitespace-nowrap">
                  {activePackagesCount} Paket Aktif Anti-Contek
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-3 sm:pt-0 sm:justify-center sm:px-3">
                <Clock className="w-5 h-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold text-[#1E3A3A] tabular-nums whitespace-nowrap">
                  Durasi {settings.durationMinutes} Menit
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-3 lg:pt-0 sm:justify-center sm:px-3">
                {schedule.allowed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#0EA5E9] shrink-0" aria-hidden="true" />
                ) : (
                  <Lock className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                )}
                <span className="text-xs sm:text-sm font-semibold text-[#1E3A3A] whitespace-nowrap">
                  {settings.scheduleEnabled
                    ? `${settings.startTime}–${settings.endTime}`
                    : 'Akses 24 Jam'}{' '}
                  ({schedule.allowed ? 'Terbuka' : 'Terkunci'})
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-3 lg:pt-0 sm:justify-center sm:pl-3">
                <Medal className="w-5 h-5 text-[#EC4899] shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold text-[#1E3A3A] tabular-nums whitespace-nowrap">
                  Target KKM 75
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Section 2: Jelajahi Topik (Soft Ice-Cyan Band with Flanking Mascots) */}
        <section id="topik" className="relative bg-[#EBF9FB] pt-10 pb-14 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
            {/* Flanking Storybook Mascots on Wide Desktop */}
            <div className="hidden xl:block absolute -left-8 bottom-0 pointer-events-none">
              <ExplorerMascotLeft className="w-32 h-36" />
            </div>
            <div className="hidden xl:block absolute -right-8 bottom-0 pointer-events-none">
              <SignpostMascotRight className="w-32 h-36" />
            </div>

            <div className="flex items-center justify-center gap-3 mb-8">
              <SparkleAccent />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F766E] text-center">
                Jelajahi Topik
              </h2>
              <SparkleAccent />
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {topicTiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={tile.onClick}
                  className="group bg-white rounded-2xl p-3.5 border border-[#D8EFF3] shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col items-center gap-2.5 text-center"
                >
                  <div className="transition-transform group-hover:scale-105">
                    <TopicTileIcon variant={tile.variant} />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#134E4A] whitespace-nowrap">
                    {tile.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Wave Transition into White Library Band */}
          <div className="mt-10 -mb-14 pointer-events-none">
            <svg
              viewBox="0 0 1440 52"
              preserveAspectRatio="none"
              className="w-full h-10 block"
              aria-hidden="true"
            >
              <path
                d="M0,24 C360,52 1080,0 1440,28 L1440,52 L0,52 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </section>

        {/* Section 3: Pustaka & Modul Pilihan (White Band - Matching Magical Stories) */}
        <section id="pustaka" className="bg-white py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <SparkleAccent />
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D4ED8]">
                    Pustaka &amp; Modul Pilihan
                  </h2>
                  <p className="text-sm text-[#4B6B68] mt-0.5">
                    Pelajari materi PDF interaktif, kisi-kisi HOTS C4–C6, dan kartu ringkasan.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1 p-1 bg-[#EFFAFC] border border-[#D8EFF3] rounded-full">
                  <button
                    type="button"
                    onClick={() => setLibraryTab('materi')}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                      libraryTab === 'materi'
                        ? 'bg-[#0D9488] text-white'
                        : 'text-[#134E4A] hover:bg-white'
                    }`}
                  >
                    Materi &amp; Kisi-Kisi
                  </button>
                  <button
                    type="button"
                    onClick={() => setLibraryTab('ringkasan')}
                    className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                      libraryTab === 'ringkasan'
                        ? 'bg-[#0D9488] text-white'
                        : 'text-[#134E4A] hover:bg-white'
                    }`}
                  >
                    Kartu Ringkasan
                  </button>
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#EFFAFC] border border-[#D8EFF3] rounded-full">
                  {(['Semua', 'X', 'XI', 'XII'] as TargetClass[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleSelectGradeFilter(g)}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                        gradeFilter === g
                          ? 'bg-white text-[#1D4ED8] shadow-xs'
                          : 'text-[#4B6B68] hover:text-[#134E4A]'
                      }`}
                    >
                      {g === 'Semua' ? 'Semua' : `Kelas ${g}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {showSubjectsOnLanding && landingSubjects.length > 0 && (
              <div className="bg-[#F7FCFD] border border-[#D8EFF3] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#134E4A]">
                      Mata Pelajaran Aktif ({landingSubjects.length})
                    </h3>
                    <p className="text-xs text-[#4B6B68]">
                      Pilih mata pelajaran untuk menyaring modul &amp; melihat ketersediaan paket soal.
                    </p>
                  </div>
                  {effectiveSubjectFilter !== 'Semua' && (
                    <button
                      type="button"
                      onClick={() => handleSelectSubjectFilter('Semua')}
                      className="text-xs font-bold text-[#1D4ED8] hover:underline"
                    >
                      Tampilkan Semua Mapel
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {landingSubjects.map((subj) => {
                    const isSelected = effectiveSubjectFilter === subj.name;
                    const matCount = materials.filter((m) =>
                      matchesSubject(`${m.subject} ${m.title}`, subj.name)
                    ).length;
                    const pkgCount = activePackages.filter((p) =>
                      matchesSubject(`${resolvePackageSubject(p)} ${p.title}`, subj.name)
                    ).length;

                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => {
                          setLibraryTab('materi');
                          handleSelectSubjectFilter(isSelected ? 'Semua' : subj.name);
                          if (subj.targetGrade !== 'Semua') {
                            handleSelectGradeFilter(subj.targetGrade);
                          }
                        }}
                        className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2 ${
                          isSelected
                            ? 'bg-[#EFF6FF] border-[#2563EB] ring-1 ring-[#2563EB]'
                            : 'bg-white border-[#D8EFF3] hover:border-[#0D9488]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#E0F2FE] text-[#0369A1]">
                            {subj.code}
                          </span>
                          <span className="text-[11px] font-semibold text-[#4B6B68]">
                            {subj.targetGrade === 'Semua' ? 'Kelas X–XII' : `Kelas ${subj.targetGrade}`}
                          </span>
                        </div>
                        <div>
                          <div className="font-display font-bold text-sm text-[#0F172A]">
                            {subj.name}
                          </div>
                          {subj.description && (
                            <p className="text-[11px] text-[#4B6B68] line-clamp-2 mt-0.5 leading-snug">
                              {subj.description}
                            </p>
                          )}
                        </div>
                        <div className="text-[11px] font-semibold text-[#0F766E] tabular-nums pt-1 border-t border-[#EFF7F8]">
                          {matCount} modul · {pkgCount} paket soal
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {libraryTab === 'materi' ? (
              filteredMaterials.length === 0 ? (
                <div className="p-10 text-center rounded-2xl border border-dashed border-[#CBE6EA] bg-[#F7FCFD] text-sm text-[#4B6B68]">
                  Belum ada materi untuk jenjang kelas ini. Pilih filter <strong>Semua</strong>{' '}
                  untuk melihat modul tersedia.
                </div>
              ) : (
                <div className="relative">
                  <div
                    className={`grid gap-6 ${
                      visibleMaterials.length === 1
                        ? 'grid-cols-1 max-w-xl mx-auto'
                        : visibleMaterials.length === 2
                        ? 'grid-cols-1 md:grid-cols-2'
                        : visibleMaterials.length === 3
                        ? 'grid-cols-1 md:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    }`}
                  >
                    {visibleMaterials.map((mat) => {
                      const cover = getMaterialImage(mat);
                      const showImg = cover.src && !failedImages[cover.key];
                      return (
                        <article
                          key={mat.id}
                          className="group bg-white rounded-2xl border border-[#DCEFF2] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                        >
                          <div>
                            <button
                              type="button"
                              onClick={() => onOpenMaterial(mat)}
                              className="block w-full aspect-[4/3] overflow-hidden bg-[#EFFAFC]"
                            >
                              {showImg ? (
                                <img
                                  src={cover.src}
                                  alt={mat.title}
                                  referrerPolicy="no-referrer"
                                  onError={() => markImageFailed(cover.key)}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              ) : (
                                <MaterialFallbackCover label={`Kelas ${mat.targetGrade}`} />
                              )}
                            </button>

                            <div className="p-5 space-y-2">
                              <div className="text-xs font-medium text-[#4B6B68]">
                                {mat.subject} · Kelas {mat.targetGrade}
                              </div>
                              <h3 className="font-display text-lg font-bold text-[#134E4A] leading-snug">
                                {mat.title}
                              </h3>
                              <p className="text-sm text-[#4B6B68] leading-relaxed line-clamp-3">
                                {mat.summary}
                              </p>
                              {mat.kisiKisi.length > 0 && (
                                <div className="pt-1 flex items-start gap-2 text-xs text-[#0F766E]">
                                  <FileCheck2
                                    className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span className="line-clamp-2">{mat.kisiKisi[0]}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="px-5 pb-5 pt-3 border-t border-[#EFF7F8] flex items-center justify-between gap-3">
                            <span className="text-xs text-[#64827F] tabular-nums">
                              Diperbarui {mat.updatedAt}
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenMaterial(mat)}
                              className="px-4 py-2 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                            >
                              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                              Buka Materi
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {filteredMaterials.length > 4 && (
                    <div className="mt-6 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setMaterialOffset((o) => (o <= 0 ? maxMatOffset : o - 1))
                        }
                        aria-label="Materi sebelumnya"
                        className="w-10 h-10 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center transition-colors shadow-xs"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setMaterialOffset((o) => (o >= maxMatOffset ? 0 : o + 1))
                        }
                        aria-label="Materi berikutnya"
                        className="w-10 h-10 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white flex items-center justify-center transition-colors shadow-xs"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )
            ) : filteredGlossary.length === 0 ? (
              <div className="p-10 text-center rounded-2xl border border-dashed border-[#CBE6EA] bg-[#F7FCFD] text-sm text-[#4B6B68]">
                Belum ada kartu ringkasan untuk jenjang kelas ini.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGlossary.map((card) => (
                  <article
                    key={card.id}
                    className="bg-[#FAFEFF] border border-[#DCEFF2] rounded-2xl p-5 space-y-2 shadow-xs"
                  >
                    <div className="text-xs font-semibold text-[#0D9488]">
                      {card.category} · Kelas {card.targetGrade}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#134E4A]">{card.term}</h3>
                    <p className="text-sm text-[#4B6B68] leading-relaxed">{card.definition}</p>
                    <div className="pt-2 border-t border-[#E6F3F5] text-xs font-semibold text-[#0F766E]">
                      Kiat Ujian: {card.applicationTip}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 4: Bermain & Belajar (Soft Mint-Cyan Band - Matching Play & Learn) */}
        <section id="arena" className="bg-[#E5F7F5] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <SparkleAccent />
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F766E]">
                  Bermain &amp; Belajar
                </h2>
                <SparkleAccent />
              </div>

              <button
                type="button"
                onClick={onOpenStudentGate}
                className="px-5 py-2 rounded-full bg-white hover:bg-[#F0FDFA] border border-[#B5E2DF] text-xs sm:text-sm font-bold text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                Masuk Gerbang Ujian
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {arenaItems.map((item) => {
                const useImg = item.imgSrc && item.imgKey && !failedImages[item.imgKey];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.mode === 'direct') {
                        setFocusPickerOpen(true);
                      } else {
                        onPlayPublicArena(item.mode);
                      }
                    }}
                    className="group bg-white rounded-3xl p-3 border border-[#CBECE9] shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all text-center flex flex-col items-center"
                  >
                    <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#EFFAFC]">
                      {useImg ? (
                        <img
                          src={item.imgSrc}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() => item.imgKey && markImageFailed(item.imgKey)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : item.svgElement ? (
                        <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                          {item.svgElement}
                        </div>
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${
                            item.fallbackBg || 'from-[#BAE6FD] to-[#99F6E4]'
                          }`}
                        />
                      )}

                      <span className="absolute left-1/2 -translate-x-1/2 bottom-3 w-11 h-11 rounded-full bg-[#0D9488] group-hover:bg-[#0F766E] text-white border-2 border-white shadow-md flex items-center justify-center transition-transform group-hover:scale-110">
                        <Play className="w-5 h-5 fill-white ml-0.5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="pt-3 pb-1.5 px-2">
                      <h3 className="font-display text-base font-bold text-[#134E4A]">
                        {item.title}
                      </h3>
                      <div className="text-xs text-[#4B6B68] mt-0.5">{item.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 5: Misi Unggulan (Featured Adventure Banner) */}
        <section className="bg-white py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex items-center justify-center gap-3">
              <SparkleAccent />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D4ED8] text-center">
                Misi Unggulan
              </h2>
              <SparkleAccent />
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-[#CBECE9] bg-[#E6FAFC] min-h-[250px] sm:min-h-[290px] flex items-center shadow-sm">
              {!failedImages['featured'] ? (
                <img
                  src={featuredIslandImg}
                  alt="Kapal ekspedisi udara NusaQuest menjelajahi kepulauan tantangan HOTS"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed('featured')}
                  className="absolute inset-0 w-full h-full object-cover object-left"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-r from-[#BAE6FD] to-[#E6FAFC]" />
              )}

              {/* Scrim to ensure crisp readability on the right side */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(230,250,252,0.12) 0%, rgba(230,250,252,0.72) 45%, rgba(239,251,254,0.95) 75%)',
                }}
              />

              <div className="relative z-10 ml-auto w-full lg:w-1/2 p-7 sm:p-10 space-y-3.5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F766E]">
                  Ekspedisi TKA Nusantara
                </h3>
                <p className="text-sm sm:text-base text-[#134E4A] leading-relaxed max-w-md">
                  Selesaikan 10 soal HOTS Level C4–C6 (minimal 7 benar) di tiap level untuk
                  membuka pos berikutnya, atau pilih Mode Fokus langsung tanpa game.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenStudentGate}
                    className="px-6 py-2.5 rounded-full bg-[#FACC15] hover:bg-[#F59E0B] text-[#134E4A] font-display font-bold text-sm inline-flex items-center gap-2 transition-colors shadow-xs whitespace-nowrap"
                  >
                    Mulai Petualangan
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Keunggulan Portal & Kemitraan Pendidik */}
        <section id="untuk-guru" className="bg-white pt-2 pb-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex items-center justify-center gap-3">
              <SparkleAccent />
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F766E] text-center">
                Keunggulan Portal Sekolah
              </h2>
              <SparkleAccent />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <article className="bg-[#F7FCFD] border border-[#DCEFF2] rounded-2xl p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-[#0D9488] font-display font-bold text-lg">
                  <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3>Paket Acak Anti-Contek</h3>
                </div>
                <p className="text-sm text-[#4B6B68] leading-relaxed">
                  Sistem mendistribusikan paket soal per siswa secara deterministik dari kombinasi
                  NIS, NISN, dan nomor absen beserta pengacakan opsi.
                </p>
              </article>

              <article className="bg-[#F7FCFD] border border-[#DCEFF2] rounded-2xl p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-[#1D4ED8] font-display font-bold text-lg">
                  <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3>Materi PDF &amp; Dual-Mode</h3>
                </div>
                <p className="text-sm text-[#4B6B68] leading-relaxed">
                  Siswa dapat membaca modul PDF beresolusi tajam atau menelaah ringkasan akordeon
                  dan tautan Google Drive dalam jendela layar penuh.
                </p>
              </article>

              <article className="bg-[#F7FCFD] border border-[#DCEFF2] rounded-2xl p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-[#D97706] font-display font-bold text-lg">
                  <Layers className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3>Rekap Excel &amp; KKM 75</h3>
                </div>
                <p className="text-sm text-[#4B6B68] leading-relaxed">
                  Guru dapat mengimpor data 16 kolom siswa dan bank soal Excel, menguji arena, serta
                  memantau skor KKM 75 hingga ke Google Sheets.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Pre-Footer Teacher CTA Sky Band (Matching "Learning on the Go!") */}
        <section className="relative bg-gradient-to-b from-[#EAF9FC] to-[#D4EFF6] pt-12 pb-8 overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 relative flex items-center justify-center">
            <div className="hidden lg:block absolute left-0 -bottom-6 pointer-events-none">
              <ExplorerMascotLeft className="w-32 h-36" />
            </div>
            <div className="hidden lg:block absolute right-0 -bottom-6 pointer-events-none">
              <TeacherCompanionArt className="w-36 h-36" />
            </div>

            <div className="text-center max-w-xl mx-auto space-y-4 relative z-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F766E]">
                Siap Kelola Ujian di Sekolah Anda?
              </h2>
              <p className="text-sm sm:text-base text-[#1E3A3A] leading-relaxed">
                Guru dapat bergabung GRATIS untuk mengelola bank soal HOTS multi-paket, jadwal
                gerbang ujian, dan analisis butir soal.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <a
                  href="https://wa.me/6285640748584?text=Halo%20Tim%20NusaQuest%20TKA,%20saya%20guru%20yang%20tertarik%20bergabung%20GRATIS."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Gabung GRATIS (085640748584)
                </a>
                <button
                  type="button"
                  onClick={onOpenAdminLoginOrDashboard}
                  className="px-6 py-3 rounded-full bg-[#FACC15] hover:bg-[#F59E0B] text-[#134E4A] font-bold text-sm transition-colors shadow-sm whitespace-nowrap"
                >
                  {adminButtonLabel}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Curved Teal-Emerald Footer */}
      <footer className="bg-[#0F9488] text-white">
        <div className="bg-[#D4EFF6] -mb-px pointer-events-none">
          <svg
            viewBox="0 0 1440 54"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-12 block"
            aria-hidden="true"
          >
            <path
              d="M0,26 C320,58 720,0 1120,34 C1280,46 1380,32 1440,22 L1440,54 L0,54 Z"
              fill="#0F9488"
            />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/20">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                {showCustomLogo ? (
                  <img
                    src={branding.brandLogoUrl}
                    alt={branding.brandName}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed('brand-logo')}
                    className="w-8 h-8 rounded-lg object-contain shrink-0 bg-white/90 p-0.5"
                  />
                ) : (
                  <NusaQuestBookLogo className="w-8 h-8 shrink-0" />
                )}
                <span className="font-display text-xl font-bold text-white">
                  {branding.brandName}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                Portal pembelajaran interaktif dan game ujian HOTS Level C4–C6 bertema ekspedisi
                Nusantara.
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-display font-bold text-sm text-[#FEF08A]">Navigasi</div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-white/90">
                <li>
                  <a href="#top" className="hover:underline">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#topik" className="hover:underline">
                    Jelajahi Topik
                  </a>
                </li>
                <li>
                  <a href="#pustaka" className="hover:underline">
                    Pustaka Materi
                  </a>
                </li>
                <li>
                  <a href="#arena" className="hover:underline">
                    Bermain &amp; Belajar
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="font-display font-bold text-sm text-[#FEF08A]">Untuk Siswa</div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={onOpenStudentGate}
                    className="hover:underline text-left"
                  >
                    Masuk Gerbang Ujian (NIS/NISN)
                  </button>
                </li>
                <li>
                  <a href="#jadwal-status" className="hover:underline">
                    Jadwal &amp; Durasi Ujian
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setLibraryTab('ringkasan');
                      scrollToSection('pustaka');
                    }}
                    className="hover:underline text-left"
                  >
                    Kartu Ringkasan Konsep
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="font-display font-bold text-sm text-[#FEF08A]">Untuk Pendidik</div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-white/90">
                <li>
                  <button
                    type="button"
                    onClick={onOpenAdminLoginOrDashboard}
                    className="hover:underline text-left"
                  >
                    {adminButtonLabel}
                  </button>
                </li>
                <li>
                  <a
                    href="https://wa.me/6285640748584?text=Halo%20Tim%20NusaQuest%20TKA,%20saya%20guru%20yang%20tertarik%20bergabung%20GRATIS."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    WhatsApp Mitra: 085640748584
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/85">
            <span>{branding.brandName} — Portal Pembelajaran &amp; Game Ujian HOTS Nusantara</span>
            <span>Standar Ketuntasan KKM 75 · Penyimpanan Lokal Mandiri</span>
          </div>
        </div>
      </footer>

      <FocusPackagePickerModal
        open={focusPickerOpen}
        packages={packages}
        settings={settings}
        onClose={() => setFocusPickerOpen(false)}
        onConfirm={(pkg, startQuestionIdx) => {
          setFocusPickerOpen(false);
          onPlayPublicArena('direct', pkg, startQuestionIdx);
        }}
      />
    </div>
  );
};
