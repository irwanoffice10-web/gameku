import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Layers,
  Lock,
  Menu,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ActiveAdminSession,
  ExamSettings,
  GlossaryCard,
  MaterialItem,
  QuestionPackage,
  Student,
  TargetClass,
} from '../types';
import { isWithinSchedule } from '../utils/security';
import { HeroIllustration } from './HeroIllustration';
import {
  BiomeScene,
  VoxelCabinScene,
  VoxelGrassLogo,
  VoxelPanoramaBanner,
  VoxelPrasastiCardScene,
} from './VoxelScenes';

interface LandingPageProps {
  packages: QuestionPackage[];
  materials: MaterialItem[];
  glossary: GlossaryCard[];
  settings: ExamSettings;
  adminSession: ActiveAdminSession | null;
  studentSession: Student | null;
  onOpenStudentGate: () => void;
  onOpenAdminLoginOrDashboard: () => void;
  onOpenMaterial: (m: MaterialItem) => void;
}

interface ArenaFeatureCard {
  id: string;
  variant: 'platformer' | 'slingshot' | 'defense' | 'library' | 'timer' | 'kkm';
  kicker: string;
  title: string;
  description: string;
  actionLabel: string;
  onClick: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  packages,
  materials,
  glossary,
  settings,
  adminSession,
  studentSession,
  onOpenStudentGate,
  onOpenAdminLoginOrDashboard,
  onOpenMaterial,
}) => {
  const [gradeFilter, setGradeFilter] = useState<TargetClass>('Semua');
  const [libraryTab, setLibraryTab] = useState<'materi' | 'ringkasan'>('materi');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [carouselOffset, setCarouselOffset] = useState(0);

  const activePackagesCount = packages.filter((p) => p.active && p.questions.length > 0).length;
  const schedule = isWithinSchedule(settings);

  const filteredMaterials =
    gradeFilter === 'Semua'
      ? materials
      : materials.filter((m) => m.targetGrade === gradeFilter || m.targetGrade === 'Semua');

  const filteredGlossary =
    gradeFilter === 'Semua'
      ? glossary
      : glossary.filter((g) => g.targetGrade === gradeFilter || g.targetGrade === 'Semua');

  const adminNavLabel = adminSession ? 'Panel Admin' : 'Portal Guru';
  const adminButtonLabel = adminSession
    ? adminSession.role === 'superadmin'
      ? 'Panel Super Admin'
      : `Panel Guru (${adminSession.fullName.split(' ')[0]})`
    : 'Login Guru / Admin';

  const studentFirstName = studentSession ? studentSession.name.split(' ')[0] : '';
  const studentGateTopLabel = studentSession ? `Lobi (${studentFirstName})` : 'Gerbang Ujian';
  const studentGateHeroLabel = studentSession
    ? `Lanjut ke Lobi (${studentFirstName})`
    : 'Masuk Gerbang Ujian';
  const studentGateMobileLabel = studentSession
    ? `Masuk Lobi (${studentFirstName})`
    : 'Masuk Gerbang Ujian (NIS/NISN)';

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const arenaCards: ArenaFeatureCard[] = [
    {
      id: 'arena-platformer',
      variant: 'platformer',
      kicker: 'Rekomendasi Kelas X · Platformer',
      title: 'Ekspedisi Rimba',
      description:
        'Lompati pijakan bukit Nusantara, kumpulkan permata, dan sundul Kotak Prasasti untuk membuka soal HOTS.',
      actionLabel: 'Masuk Arena',
      onClick: onOpenStudentGate,
    },
    {
      id: 'arena-slingshot',
      variant: 'slingshot',
      kicker: 'Rekomendasi Kelas XI · Slingshot',
      title: 'Ketapel Prasasti',
      description:
        'Tarik ketapel ekspedisi, atur sudut tembak, dan hancurkan menara target untuk memicu soal TKA.',
      actionLabel: 'Masuk Arena',
      onClick: onOpenStudentGate,
    },
    {
      id: 'arena-defense',
      variant: 'defense',
      kicker: 'Rekomendasi Kelas XII · Lane Defense',
      title: 'Benteng Cendekia',
      description:
        'Pasang penjaga di tiga jalur pertahanan dan jawab soal analitis untuk mengisi energi menara.',
      actionLabel: 'Masuk Arena',
      onClick: onOpenStudentGate,
    },
    {
      id: 'feat-materi',
      variant: 'library',
      kicker: 'Pustaka Belajar · Dual-Mode',
      title: 'Materi & Kisi-Kisi',
      description:
        'Tinjau ringkasan akordeon interaktif, dokumen asli, dan peta indikator kognitif Level C4–C6.',
      actionLabel: 'Buka Pustaka',
      onClick: () => {
        setLibraryTab('materi');
        scrollToSection('pustaka');
      },
    },
    {
      id: 'feat-timer',
      variant: 'timer',
      kicker: 'Kartu Ringkasan · Glosarium',
      title: 'Konsep Kunci & Waktu',
      description:
        'Pahami kiat cepat membedah stimulus soal disertai timer ujian real-time yang terkontrol.',
      actionLabel: 'Lihat Ringkasan',
      onClick: () => {
        setLibraryTab('ringkasan');
        scrollToSection('pustaka');
      },
    },
    {
      id: 'feat-kkm',
      variant: 'kkm',
      kicker: 'Evaluasi · Standar KKM 75',
      title: 'Laporan & Pembahasan',
      description:
        'Dapatkan skor otomatis, status ketuntasan KKM 75, serta pembahasan lengkap setiap butir soal.',
      actionLabel: 'Cek Gerbang Ujian',
      onClick: onOpenStudentGate,
    },
  ];

  const maxOffset = arenaCards.length - 4; // 0, 1, 2
  const visibleCards = arenaCards.slice(carouselOffset, carouselOffset + 4);

  const handlePrevSlide = () => {
    setCarouselOffset((prev) => (prev <= 0 ? maxOffset : prev - 1));
  };

  const handleNextSlide = () => {
    setCarouselOffset((prev) => (prev >= maxOffset ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#1B4332]">
      {/* Top Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 bg-[#F9FAFB]/95 backdrop-blur-sm border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5C9B47] rounded-lg"
          >
            <VoxelGrassLogo className="w-8 h-8 shrink-0" />
            <span className="font-sans font-bold text-lg tracking-tight text-[#1E2923]">
              NusaQuest
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#37413C]">
            <a
              href="#aktivitas"
              className="hover:text-[#5C9B47] transition-colors whitespace-nowrap shrink-0"
            >
              Aktivitas
            </a>
            <a
              href="#pustaka"
              className="hover:text-[#5C9B47] transition-colors whitespace-nowrap shrink-0"
            >
              Pustaka
            </a>
            <a
              href="#jadwal-status"
              className="hover:text-[#5C9B47] transition-colors whitespace-nowrap shrink-0"
            >
              Jadwal
            </a>
            <a
              href="#untuk-guru"
              className="hover:text-[#5C9B47] transition-colors whitespace-nowrap shrink-0"
            >
              Untuk Guru
            </a>
            <button
              type="button"
              onClick={onOpenAdminLoginOrDashboard}
              className="hover:text-[#5C9B47] transition-colors whitespace-nowrap shrink-0"
            >
              {adminNavLabel}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenStudentGate}
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-full bg-[#5C9B47] hover:bg-[#4B8238] text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              {studentGateTopLabel}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 rounded-lg border border-[#DCD9CF] bg-white text-[#1E2923]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E5E3DC] bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#1E2923]">
              <button
                type="button"
                onClick={() => scrollToSection('aktivitas')}
                className="p-2.5 text-left rounded-lg hover:bg-[#F3F4F1]"
              >
                Aktivitas
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('pustaka')}
                className="p-2.5 text-left rounded-lg hover:bg-[#F3F4F1]"
              >
                Pustaka Materi
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('jadwal-status')}
                className="p-2.5 text-left rounded-lg hover:bg-[#F3F4F1]"
              >
                Jadwal & Durasi
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('untuk-guru')}
                className="p-2.5 text-left rounded-lg hover:bg-[#F3F4F1]"
              >
                Untuk Guru
              </button>
            </div>
            <div className="flex flex-col gap-2 pt-2 border-t border-[#E5E3DC]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStudentGate();
                }}
                className="w-full py-2.5 rounded-full bg-[#5C9B47] text-white font-semibold text-sm"
              >
                {studentGateMobileLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminLoginOrDashboard();
                }}
                className="w-full py-2.5 rounded-full border border-[#DCD9CF] bg-white text-[#1E2923] font-semibold text-sm"
              >
                {adminButtonLabel}
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Diorama Section */}
        <section className="relative overflow-hidden bg-[#F9FAFB]">
          {/* Desktop Full-Bleed Voxel Landscape on Right */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <HeroIllustration />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:py-24">
            <div className="max-w-xl space-y-6">
              <div className="text-xs sm:text-sm font-semibold tracking-wide text-[#5C665E]">
                Portal Ujian TKA HOTS · SMA Kelas X, XI &amp; XII
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] tracking-tight text-[#1E2923] [text-wrap:balance]">
                <span className="block">Belajar</span>
                <span className="block">Bermain</span>
                <span className="inline-flex items-center gap-2.5 text-[#5C9B47]">
                  Taklukkan TKA
                  <svg
                    viewBox="0 0 28 24"
                    className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 -mt-3"
                    aria-hidden="true"
                  >
                    <rect x="4" y="10" width="8" height="8" fill="#6BAF5D" />
                    <rect x="12" y="4" width="8" height="8" fill="#84CC16" />
                    <rect x="14" y="14" width="8" height="6" fill="#4D8B31" />
                  </svg>
                </span>
              </h1>

              <p className="text-base text-[#3F4A43] leading-relaxed max-w-md">
                Platform pembelajaran interaktif dan simulasi ujian berbasis NIS/NISN dengan paket
                soal anti-contek serta tiga arena petualangan Nusantara.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={onOpenStudentGate}
                  className="px-6 py-3 rounded-full bg-[#5C9B47] hover:bg-[#4B8238] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors shadow-xs whitespace-nowrap shrink-0"
                >
                  {studentGateHeroLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('pustaka')}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1E2923] hover:text-[#5C9B47] transition-colors whitespace-nowrap shrink-0 group"
                >
                  <span className="w-10 h-10 rounded-full border border-[#C9C5B9] group-hover:border-[#5C9B47] bg-white flex items-center justify-center transition-colors">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  </span>
                  Jelajahi Pustaka
                </button>
              </div>
            </div>

            {/* Mobile/Tablet Hero Illustration Frame */}
            <div className="mt-8 lg:hidden rounded-3xl overflow-hidden border border-[#E5E3DC] shadow-sm">
              <HeroIllustration />
            </div>
          </div>

          {/* Gentle Organic Wave Divider */}
          <div className="hidden lg:block relative z-10 -mt-12 pointer-events-none">
            <svg
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
              className="w-full h-14 block"
              aria-hidden="true"
            >
              <path
                d="M0,44 C320,8 680,68 1040,36 C1230,18 1360,26 1440,34 L1440,72 L0,72 Z"
                fill="#F9FAFB"
              />
            </svg>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 space-y-20">
          {/* Section 2: Overlapping Collage + Tentang Ekspedisi & Live Status */}
          <section className="pt-4 lg:pt-2 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Overlapping Voxel Cards */}
              <div className="lg:col-span-6 relative">
                <div className="relative max-w-lg mx-auto lg:mx-0 pb-8 pr-4 sm:pr-8">
                  <div className="rounded-3xl overflow-hidden border-4 border-white shadow-md aspect-[16/10] bg-[#E7F3FF]">
                    <VoxelCabinScene />
                  </div>
                  {/* Overlapping Bottom-Right Card */}
                  <div className="w-36 sm:w-44 aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-[#A7F3D0] -mt-20 sm:-mt-24 ml-auto relative z-10">
                    <VoxelPrasastiCardScene />
                  </div>
                </div>
              </div>

              {/* Right Copy + Pickaxe Graphic */}
              <div className="lg:col-span-6 relative space-y-4">
                <div className="text-xs font-semibold tracking-wider text-[#5C665E]">
                  Tentang Ekspedisi TKA
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#1E2923] [text-wrap:balance]">
                  Satu Portal, Tiga Arena
                </h2>
                <p className="text-sm sm:text-base text-[#4B554E] leading-relaxed max-w-lg">
                  Setiap siswa masuk menggunakan NIS dan NISN untuk membuka Lobi Persiapan otomatis
                  berisi materi Dual-Mode, kisi-kisi HOTS C4–C6, dan paket soal acak sebelum memulai
                  pertarungan di kanvas permainan.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenStudentGate}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E2923] border-b border-[#1E2923] pb-0.5 hover:text-[#5C9B47] hover:border-[#5C9B47] transition-colors"
                  >
                    Cek Paket &amp; Mulai Ujian
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Decorative Voxel Pickaxe Illustration on Right Margin */}
                <svg
                  viewBox="0 0 80 80"
                  className="hidden sm:block absolute -right-2 top-6 w-20 h-20 opacity-20 pointer-events-none"
                  aria-hidden="true"
                >
                  <rect x="26" y="12" width="32" height="8" fill="#B57A4E" />
                  <rect x="50" y="20" width="8" height="24" fill="#B57A4E" />
                  <rect x="44" y="20" width="8" height="8" fill="#B57A4E" />
                  <rect x="38" y="26" width="8" height="8" fill="#D99B66" />
                  <rect x="32" y="32" width="8" height="8" fill="#D99B66" />
                  <rect x="26" y="38" width="8" height="8" fill="#D99B66" />
                  <rect x="20" y="44" width="8" height="8" fill="#D99B66" />
                  <rect x="14" y="50" width="8" height="8" fill="#B57A4E" />
                </svg>
              </div>
            </div>

            {/* Live Status Strip (#jadwal-status) */}
            <div
              id="jadwal-status"
              aria-label="Ringkasan Status Live Ujian"
              className="bg-white border border-[#E5E3DC] rounded-2xl p-5 sm:p-6 shadow-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#ECE9E0]">
                <div className="sm:pr-4">
                  <div className="text-xs font-medium text-[#5C665E]">Paket Soal Aktif</div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold tabular-nums text-[#1E2923]">
                      {activePackagesCount} Paket
                    </span>
                    <span className="text-xs text-[#5C665E]">Anti-Contek</span>
                  </div>
                </div>

                <div className="pt-4 sm:pt-0 sm:px-4">
                  <div className="text-xs font-medium text-[#5C665E]">Durasi Pengerjaan</div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold tabular-nums text-[#1E2923]">
                      {settings.durationMinutes} Menit
                    </span>
                    <span className="text-xs text-[#5C665E]">Hitung Mundur</span>
                  </div>
                </div>

                <div className="pt-4 lg:pt-0 sm:pr-4 lg:px-4">
                  <div className="text-xs font-medium text-[#5C665E]">Jadwal Akses Gerbang</div>
                  <div className="mt-1.5 font-display text-lg font-bold text-[#1E2923]">
                    {settings.scheduleEnabled
                      ? `${settings.startTime} – ${settings.endTime}`
                      : 'Bebas (24 Jam)'}
                  </div>
                  <div
                    className={`mt-1 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      schedule.allowed ? 'text-[#4D8B31]' : 'text-red-700'
                    }`}
                  >
                    {schedule.allowed ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{schedule.allowed ? 'Gerbang Terbuka' : 'Gerbang Terkunci'}</span>
                  </div>
                </div>

                <div className="pt-4 lg:pt-0 lg:pl-4">
                  <div className="text-xs font-medium text-[#5C665E]">Mode Game Diizinkan</div>
                  <div className="mt-1.5 font-display text-lg font-bold text-[#1E2923]">
                    {settings.gamePolicy === 'free'
                      ? 'Bebas Pilih (3 Arena)'
                      : 'Kunci Sesuai Jenjang'}
                  </div>
                  <div className="text-xs text-[#5C665E] mt-1">
                    Platformer · Ketapel · Benteng
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Featured Arenas & Quick Activities (4-Card Carousel with Pagination) */}
          <section id="aktivitas" className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[#E5E3DC]" />
              <h2 className="font-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#37413C] whitespace-nowrap">
                Arena &amp; Fitur Utama
              </h2>
              <div className="h-px flex-1 bg-[#E5E3DC]" />
            </div>

            <div className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {visibleCards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={card.onClick}
                    className="group text-left bg-white border border-[#E5E3DC] hover:border-[#6BAF5D] rounded-2xl overflow-hidden transition-colors flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#E7F3FF]">
                        <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                          <BiomeScene variant={card.variant} />
                        </div>
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="text-xs font-medium text-[#5C665E]">{card.kicker}</div>
                        <h3 className="font-sans text-base font-bold text-[#1E2923] group-hover:text-[#4D8B31] transition-colors">
                          {card.title}
                        </h3>
                        <p className="text-xs text-[#4B554E] leading-relaxed">{card.description}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-4 pt-2 flex items-center justify-between text-xs font-semibold text-[#4D8B31]">
                      <span>{card.actionLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>

              {/* Carousel Navigation & Indicator Dots */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {[0, 1, 2].map((dot) => (
                    <button
                      key={dot}
                      type="button"
                      onClick={() => setCarouselOffset(dot)}
                      aria-label={`Tampilkan kelompok fitur ${dot + 1}`}
                      className={`h-2.5 rounded-full transition-all ${
                        carouselOffset === dot
                          ? 'w-7 bg-[#5C9B47]'
                          : 'w-2.5 bg-[#D4D2C9] hover:bg-[#9CA39B]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Fitur sebelumnya"
                    className="w-10 h-10 rounded-full border border-[#D4D2C9] bg-white hover:border-[#5C9B47] text-[#1E2923] flex items-center justify-center transition-colors shadow-xs"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Fitur berikutnya"
                    className="w-10 h-10 rounded-full border border-[#D4D2C9] bg-white hover:border-[#5C9B47] text-[#1E2923] flex items-center justify-center transition-colors shadow-xs"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Pustaka Petualang */}
          <section id="pustaka" className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2923]">
                  Pustaka Petualang
                </h2>
                <p className="text-sm text-[#4B554E] mt-1">
                  Pilih jenjang kelas untuk meninjau materi, kisi-kisi, atau kartu ringkasan sebelum
                  masuk arena ujian.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Segmented Library Type */}
                <div className="flex items-center gap-1 p-1 bg-[#EAE8DF] rounded-full">
                  <button
                    type="button"
                    onClick={() => setLibraryTab('materi')}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                      libraryTab === 'materi'
                        ? 'bg-[#5C9B47] text-white'
                        : 'text-[#1E2923] hover:bg-white/60'
                    }`}
                  >
                    Materi &amp; Kisi-Kisi
                  </button>
                  <button
                    type="button"
                    onClick={() => setLibraryTab('ringkasan')}
                    className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                      libraryTab === 'ringkasan'
                        ? 'bg-[#5C9B47] text-white'
                        : 'text-[#1E2923] hover:bg-white/60'
                    }`}
                  >
                    Kartu Ringkasan
                  </button>
                </div>

                {/* Segmented Grade Filter */}
                <div className="flex items-center gap-1 p-1 bg-[#EAE8DF] rounded-full">
                  {(['Semua', 'X', 'XI', 'XII'] as TargetClass[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGradeFilter(g)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                        gradeFilter === g
                          ? 'bg-white text-[#1E2923] shadow-xs'
                          : 'text-[#4B554E] hover:text-[#1E2923]'
                      }`}
                    >
                      {g === 'Semua' ? 'Semua' : `Kelas ${g}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {libraryTab === 'materi' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredMaterials.map((mat) => (
                  <article
                    key={mat.id}
                    className="bg-white border border-[#E5E3DC] rounded-2xl p-6 flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-2.5">
                      <div className="text-xs font-medium text-[#5C665E]">
                        {mat.subject} · Target: Kelas {mat.targetGrade}
                      </div>
                      <h3 className="font-sans text-lg font-bold text-[#1E2923]">{mat.title}</h3>
                      <p className="text-sm text-[#4B554E] leading-relaxed">{mat.summary}</p>
                      {mat.kisiKisi.length > 0 && (
                        <ul className="pt-2 space-y-1.5 text-xs text-[#2D4739]">
                          {mat.kisiKisi.slice(0, 2).map((k, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <FileCheck2 className="w-4 h-4 text-[#B57A4E] shrink-0 mt-0.5" />
                              <span>{k}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="pt-3 border-t border-[#F0EFE9] flex items-center justify-between gap-3">
                      <span className="text-xs text-[#5C665E] tabular-nums">
                        Diperbarui {mat.updatedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenMaterial(mat)}
                        className="px-4 py-2 rounded-full bg-[#5C9B47] hover:bg-[#4B8238] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        Buka Materi &amp; Kisi-Kisi
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredGlossary.map((card) => (
                  <article
                    key={card.id}
                    className="bg-white border border-[#E5E3DC] rounded-2xl p-5 space-y-2 shadow-xs"
                  >
                    <div className="text-xs font-semibold text-[#B57A4E]">
                      {card.category} · Kelas {card.targetGrade}
                    </div>
                    <h3 className="font-sans text-base font-bold text-[#1E2923]">{card.term}</h3>
                    <p className="text-sm text-[#4B554E] leading-relaxed">{card.definition}</p>
                    <div className="pt-2 border-t border-[#F0EFE9] text-xs font-medium text-[#1E2923]">
                      Kiat Ujian: {card.applicationTip}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Section 5: Scenic Inspirational Banner */}
          <section className="relative rounded-3xl overflow-hidden border border-[#E5E3DC] bg-[#E7F3FF] min-h-[210px] flex items-center">
            <div className="absolute inset-0 pointer-events-none">
              <VoxelPanoramaBanner />
            </div>
            <div className="relative z-10 p-8 sm:p-12 max-w-lg">
              <blockquote className="font-display text-2xl sm:text-3xl font-bold leading-snug text-[#1E2923]">
                “Bangun pemahaman kecil menjadi wawasan dunia yang besar.”
              </blockquote>
              <div className="mt-2 text-xs font-medium text-[#4B554E]">
                Ekspedisi Literasi &amp; Penalaran HOTS Nusantara
              </div>
            </div>
          </section>

          {/* Section 6: Kemitraan Pendidik */}
          <section
            id="untuk-guru"
            className="bg-[#1B4332] text-[#FDF6E3] rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8 space-y-3">
              <div className="text-xs font-semibold text-[#D9F99D]">
                Kemitraan Pendidik &amp; Sekolah Nusantara
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold [text-wrap:balance]">
                Kelola Bank Soal HOTS, Database NIS/NISN, dan Analisis Butir Secara Mandiri
              </h2>
              <p className="text-sm sm:text-base text-[#FDF6E3]/85 leading-relaxed max-w-2xl">
                Guru dapat bergabung GRATIS untuk mengunggah paket soal Excel/CSV, mengatur jadwal
                &amp; kebijakan mode game per jenjang, memantau rekap nilai KKM 75, hingga
                menyinkronkan laporan ke Google Sheets.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#FDF6E3]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#84CC16]" /> Impor Excel &amp; Multi-Paket
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#84CC16]" /> Acak Opsi &amp; Paket
                  Anti-Contek
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href="https://wa.me/6285640748584?text=Halo%20Tim%20NusaQuest%20TKA,%20saya%20guru%20yang%20tertarik%20bergabung%20GRATIS."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-[#6BAF5D] hover:bg-[#5C9B47] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" />
                Gabung GRATIS via WhatsApp (085640748584)
              </a>
              <button
                type="button"
                onClick={onOpenAdminLoginOrDashboard}
                className="w-full py-3 px-5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#FDF6E3] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                {adminButtonLabel}
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#E5E3DC] bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5C665E]">
          <span>NusaQuest TKA — Portal Pembelajaran &amp; Game Ujian HOTS Nusantara</span>
          <span>Standar Kelulusan KKM 75 · Penyimpanan Lokal Mandiri</span>
        </div>
      </footer>
    </div>
  );
};
