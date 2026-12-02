import React, { useEffect, useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Clock,
  Cloud,
  Compass,
  Download,
  Edit3,
  FileSpreadsheet,
  Gamepad2,
  Home,
  KeyRound,
  LogOut,
  Menu,
  Plus,
  Printer,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import featuredIslandImg from '../assets/images/featured_nusaquest_island_1796152363972.jpg';
import librarySosioXImg from '../assets/images/library_sosiologi_x_1796152363907.jpg';
import iconEkspedisiImg from '../assets/images/icon_ekspedisi_rimba_1796198807570.jpg';
import iconBentengImg from '../assets/images/icon_benteng_cendekia_1796198811040.jpg';
import iconFokusImg from '../assets/images/icon_mode_fokus_1796198809342.jpg';
import iconModulMateriImg from '../assets/images/icon_modul_materi_1796198810589.jpg';
import iconAnalisisDataImg from '../assets/images/icon_analisis_data_1796198809593.jpg';
import {
  ActiveAdminSession,
  CognitiveLevel,
  ExamResult,
  ExamSettings,
  GameMode,
  GlossaryCard,
  GradeLevel,
  MaterialItem,
  Question,
  QuestionPackage,
  QuestionType,
  Student,
  SubjectItem,
  TargetClass,
  TeacherAccount,
} from '../types';
import {
  DEFAULT_PORTAL_BRANDING,
  SUBJECT_PRESETS,
  escapeHtml,
  formatClockHHMMSS,
  getGameModeLabel,
  isStudentActiveStatus,
  isWithinSchedule,
  resolveExamSubjects,
  resolvePackageSubject,
  resolvePortalBranding,
  sanitizeUrl,
  simpleHash,
} from '../utils/security';
import { NusaQuestBookLogo } from './StorybookArt';
import { StudentAvatar } from './StudentAvatar';
import { ConfirmState, ToastType } from './ToastConfirm';
import type { CloudSyncMode, CloudSyncState } from '../utils/cloudSync';
import { FIREBASE_CONSOLE_INFO } from '../utils/firebase';

interface AdminDashboardProps {
  session: ActiveAdminSession;
  students: Student[];
  materials: MaterialItem[];
  glossary: GlossaryCard[];
  packages: QuestionPackage[];
  settings: ExamSettings;
  results: ExamResult[];
  accounts: TeacherAccount[];
  cloudSyncState: CloudSyncState;
  cloudAuthEmail: string | null;
  onTriggerCloudSync: (mode?: CloudSyncMode) => void;
  onConnectCloudAuth: () => void;
  onDisconnectCloudAuth: () => void;
  onSaveStudents: (s: Student[]) => void;
  onSaveMaterials: (m: MaterialItem[]) => void;
  onSaveGlossary: (g: GlossaryCard[]) => void;
  onSavePackages: (p: QuestionPackage[]) => void;
  onSaveSettings: (s: ExamSettings) => void;
  onSaveResults: (r: ExamResult[]) => void;
  onSaveAccounts: (a: TeacherAccount[]) => void;
  onTestGame: (mode: GameMode) => void;
  onBackHome: () => void;
  onLogout: () => void;
  notify: (type: ToastType, message: string) => void;
  askConfirm: (cfg: Omit<ConfirmState, 'open'>) => void;
}

type AdminTab =
  | 'ringkasan'
  | 'waktu'
  | 'siswa'
  | 'materi'
  | 'paket'
  | 'rekap'
  | 'analisis'
  | 'akun';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  session,
  students,
  materials,
  glossary,
  packages,
  settings,
  results,
  accounts,
  cloudSyncState,
  cloudAuthEmail,
  onTriggerCloudSync,
  onConnectCloudAuth,
  onDisconnectCloudAuth,
  onSaveStudents,
  onSaveMaterials,
  onSaveGlossary,
  onSavePackages,
  onSaveSettings,
  onSaveResults,
  onSaveAccounts,
  onTestGame,
  onBackHome,
  onLogout,
  notify,
  askConfirm,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('ringkasan');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');
  const [logoFailed, setLogoFailed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedTileIcons, setFailedTileIcons] = useState<Record<string, boolean>>({});
  const [nowClock, setNowClock] = useState(() => new Date());
  const topFormRef = useRef<HTMLDivElement | null>(null);

  // Tab 1 state
  const [draftSettings, setDraftSettings] = useState<ExamSettings>(settings);
  const [editingSubjectId, setEditingSubjectId] = useState<string | null>(null);
  const [subjectForm, setSubjectForm] = useState<{
    code: string;
    name: string;
    targetGrade: TargetClass;
    active: boolean;
    showOnLanding: boolean;
    description: string;
  }>({
    code: '',
    name: '',
    targetGrade: 'Semua',
    active: true,
    showOnLanding: true,
    description: '',
  });

  // Tab 2 state (Students - Select / Edit / Delete)
  const [studentFilter, setStudentFilter] = useState<string>('Semua');
  const [studentSearch, setStudentSearch] = useState('');
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [stuForm, setStuForm] = useState({
    nis: '',
    nisn: '',
    name: '',
    grade: 'X' as GradeLevel,
    className: 'X-A',
    absentNo: '',
    tempatLahir: '',
    tanggalLahir: '',
    email: '',
    foto: '',
    alamat: '',
    noHp: '',
    jenisKelamin: 'L',
    status: 'Aktif',
    waliKelas: '',
    guruBk: '',
    tahunAjaran: '2026/2027',
  });

  // Tab 3 state (Materials & Glossary - Select / Edit / Delete)
  const [selectedMaterialIds, setSelectedMaterialIds] = useState<string[]>([]);
  const [editingMaterialId, setEditingMaterialId] = useState<string | null>(null);
  const [matForm, setMatForm] = useState({
    title: '',
    subject: '',
    targetGrade: 'Semua' as TargetClass,
    summary: '',
    kisiText: '',
    sectionTitle: '',
    sectionContent: '',
    externalUrl: '',
    htmlContent: '',
    uploadedDataUrl: '',
    uploadedFileName: '',
    uploadedMimeType: '',
  });

  const [selectedGlossaryIds, setSelectedGlossaryIds] = useState<string[]>([]);
  const [editingGlossaryId, setEditingGlossaryId] = useState<string | null>(null);
  const [gloForm, setGloForm] = useState({
    term: '',
    targetGrade: 'Semua' as TargetClass,
    category: '',
    definition: '',
    applicationTip: '',
  });

  // Tab 4 state (Packages & Questions - Select / Edit / Delete)
  const [selectedPkgId, setSelectedPkgId] = useState<string>(packages[0]?.id || '');
  const [editingPkgMeta, setEditingPkgMeta] = useState(false);
  const [pkgMetaForm, setPkgMetaForm] = useState({ code: '', title: '', subject: '' });
  const [newPkgForm, setNewPkgForm] = useState({
    code: '',
    title: '',
    subject: 'Sosiologi',
    targetGrade: 'Semua' as TargetClass,
  });
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>([]);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [qForm, setQForm] = useState({
    type: 'PG' as QuestionType,
    cognitiveLevel: 'C4' as CognitiveLevel,
    topic: '',
    stimulus: '',
    prompt: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    optE: '',
    correctStr: '0',
    explanation: '',
  });

  // Tab 5 state (Results - Select / Edit / Delete)
  const [resultSearch, setResultSearch] = useState('');
  const [selectedResultIds, setSelectedResultIds] = useState<string[]>([]);
  const [editingResult, setEditingResult] = useState<ExamResult | null>(null);

  // Tab 6 state (Item Analysis)
  const [analysisPkgId, setAnalysisPkgId] = useState<string>(packages[0]?.id || '');

  // Tab 7 state (Teachers & Webhook - Select / Edit / Delete)
  const [selectedAccountIds, setSelectedAccountIds] = useState<string[]>([]);
  const [editingAccountId, setEditingAccountId] = useState<string | null>(null);
  const [teacherForm, setTeacherForm] = useState({
    username: '',
    fullName: '',
    password: '',
  });
  const [webhookInput, setWebhookInput] = useState(settings.webhookUrl || '');

  useEffect(() => {
    const t = setInterval(() => setNowClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setDraftSettings(settings);
    setWebhookInput(settings.webhookUrl || '');
  }, [settings]);

  useEffect(() => {
    if (!studentModalOpen) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setStudentModalOpen(false);
        resetStuForm();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studentModalOpen]);

  const schedulePreview = isWithinSchedule(draftSettings, nowClock);
  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];
  const managedSubjects = resolveExamSubjects(draftSettings);
  const activeSubjects = managedSubjects.filter((s) => s.active);

  const scrollToEditor = () => {
    topFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // --- TAB 1 HANDLERS ---
  const resetSubjectForm = () => {
    setEditingSubjectId(null);
    setSubjectForm({
      code: '',
      name: '',
      targetGrade: 'Semua',
      active: true,
      showOnLanding: true,
      description: '',
    });
  };

  const persistSubjectsSettings = (
    nextSubjects: SubjectItem[],
    overrides?: Partial<Pick<ExamSettings, 'showSubjectsOnLanding' | 'showSubjectsInLobby'>>
  ) => {
    const next: ExamSettings = {
      ...draftSettings,
      subjects: nextSubjects,
      showSubjectsOnLanding:
        overrides?.showSubjectsOnLanding ?? (draftSettings.showSubjectsOnLanding !== false),
      showSubjectsInLobby:
        overrides?.showSubjectsInLobby ?? (draftSettings.showSubjectsInLobby !== false),
    };
    setDraftSettings(next);
    onSaveSettings(next);
  };

  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = subjectForm.name.trim();
    if (!cleanName) {
      notify('warning', 'Nama Mata Pelajaran wajib diisi.');
      return;
    }
    const cleanCode = (
      subjectForm.code.trim() ||
      cleanName
        .replace(/[^a-zA-Z0-9]/g, '')
        .slice(0, 3)
        .toUpperCase() ||
      'MPL'
    ).toUpperCase();

    if (editingSubjectId) {
      const nextSubjects = managedSubjects.map((s) =>
        s.id === editingSubjectId
          ? {
              ...s,
              code: cleanCode,
              name: cleanName,
              targetGrade: subjectForm.targetGrade,
              active: subjectForm.active,
              showOnLanding: subjectForm.showOnLanding,
              description: subjectForm.description.trim(),
            }
          : s
      );
      persistSubjectsSettings(nextSubjects);
      notify('success', `Mata pelajaran "${cleanName}" diperbarui.`);
    } else {
      if (managedSubjects.some((s) => s.name.toLowerCase() === cleanName.toLowerCase())) {
        notify('warning', `Mata pelajaran "${cleanName}" sudah ada dalam daftar.`);
        return;
      }
      const created: SubjectItem = {
        id: `subj-${Date.now()}`,
        code: cleanCode,
        name: cleanName,
        targetGrade: subjectForm.targetGrade,
        active: subjectForm.active,
        showOnLanding: subjectForm.showOnLanding,
        description: subjectForm.description.trim(),
      };
      persistSubjectsSettings([...managedSubjects, created]);
      notify('success', `Mata pelajaran "${cleanName}" ditambahkan.`);
    }
    resetSubjectForm();
  };

  const handleLoadSubjectForEdit = (subj: SubjectItem) => {
    setEditingSubjectId(subj.id);
    setSubjectForm({
      code: subj.code,
      name: subj.name,
      targetGrade: subj.targetGrade,
      active: subj.active,
      showOnLanding: subj.showOnLanding,
      description: subj.description || '',
    });
  };

  const handleQuickAddPresetSubject = (preset: {
    code: string;
    name: string;
    description: string;
  }) => {
    if (managedSubjects.some((s) => s.name.toLowerCase() === preset.name.toLowerCase())) {
      notify('info', `Mata pelajaran "${preset.name}" sudah tersedia.`);
      return;
    }
    const created: SubjectItem = {
      id: `subj-${Date.now()}-${preset.code.toLowerCase()}`,
      code: preset.code,
      name: preset.name,
      targetGrade: 'Semua',
      active: true,
      showOnLanding: true,
      description: preset.description,
    };
    persistSubjectsSettings([...managedSubjects, created]);
    notify('success', `Mata pelajaran "${preset.name}" ditambahkan & ditampilkan.`);
  };

  const handleToggleSubjectProp = (id: string, field: 'active' | 'showOnLanding') => {
    const nextSubjects = managedSubjects.map((s) =>
      s.id === id ? { ...s, [field]: !s[field] } : s
    );
    persistSubjectsSettings(nextSubjects);
  };

  const handleDeleteSubject = (subj: SubjectItem) => {
    if (managedSubjects.length <= 1) {
      notify('warning', 'Minimal harus tersisa satu mata pelajaran.');
      return;
    }
    askConfirm({
      title: `Hapus Mata Pelajaran "${subj.name}"?`,
      message: 'Mata pelajaran akan dihapus dari daftar pengaturan tampilan.',
      danger: true,
      confirmLabel: 'Hapus Mapel',
      onConfirm: () => {
        const remaining = managedSubjects.filter((s) => s.id !== subj.id);
        persistSubjectsSettings(remaining);
        if (editingSubjectId === subj.id) resetSubjectForm();
        notify('info', `Mata pelajaran "${subj.name}" dihapus.`);
      },
    });
  };

  const handleSaveSettings = () => {
    const clampedDuration = Math.max(1, Math.min(300, Number(draftSettings.durationMinutes) || 45));
    const next: ExamSettings = {
      ...draftSettings,
      durationMinutes: clampedDuration,
      brandName: (draftSettings.brandName || '').trim() || DEFAULT_PORTAL_BRANDING.brandName,
      brandLogoUrl: sanitizeUrl(draftSettings.brandLogoUrl),
      heroKicker: (draftSettings.heroKicker || '').trim() || DEFAULT_PORTAL_BRANDING.heroKicker,
      heroTitleLine1:
        (draftSettings.heroTitleLine1 || '').trim() || DEFAULT_PORTAL_BRANDING.heroTitleLine1,
      heroTitleLine2:
        (draftSettings.heroTitleLine2 || '').trim() || DEFAULT_PORTAL_BRANDING.heroTitleLine2,
      heroSubtitle:
        (draftSettings.heroSubtitle || '').trim() || DEFAULT_PORTAL_BRANDING.heroSubtitle,
      subjects: resolveExamSubjects(draftSettings),
      showSubjectsOnLanding: draftSettings.showSubjectsOnLanding !== false,
      showSubjectsInLobby: draftSettings.showSubjectsInLobby !== false,
    };
    setDraftSettings(next);
    onSaveSettings(next);
    notify('success', 'Pengaturan portal, mata pelajaran & waktu ujian berhasil disimpan.');
  };

  const handleResetBranding = () => {
    const next: ExamSettings = {
      ...draftSettings,
      ...DEFAULT_PORTAL_BRANDING,
    };
    setDraftSettings(next);
    onSaveSettings(next);
    notify('info', 'Tampilan depan & logo portal dikembalikan ke bawaan.');
  };

  const handleBrandLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = String(reader.result || '');
      if (file.size <= 350 * 1024 || rawDataUrl.startsWith('data:image/svg')) {
        setDraftSettings((s) => ({ ...s, brandLogoUrl: rawDataUrl }));
        notify('info', `Logo "${file.name}" siap disimpan. Klik Simpan Pengaturan.`);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxSide = 256;
        const ratio = Math.min(maxSide / img.width, maxSide / img.height, 1);
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setDraftSettings((s) => ({ ...s, brandLogoUrl: rawDataUrl }));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/png');
        setDraftSettings((s) => ({ ...s, brandLogoUrl: compressed }));
        notify('info', `Logo "${file.name}" disesuaikan ukurannya & siap disimpan.`);
      };
      img.onerror = () => {
        notify('warning', 'Berkas logo tidak dapat diproses.');
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  // --- TAB 2 HANDLERS (STUDENTS) ---
  const parseGradeFromKelas = (raw: string): GradeLevel => {
    const upper = raw.trim().toUpperCase();
    if (upper.startsWith('XII') || /\bXII\b|\b12\b/.test(upper)) return 'XII';
    if (upper.startsWith('XI') || /\bXI\b|\b11\b/.test(upper)) return 'XI';
    return 'X';
  };

  const resetStuForm = () => {
    setEditingStudentId(null);
    setStuForm({
      nis: '',
      nisn: '',
      name: '',
      grade: 'X',
      className: 'X-A',
      absentNo: '',
      tempatLahir: '',
      tanggalLahir: '',
      email: '',
      foto: '',
      alamat: '',
      noHp: '',
      jenisKelamin: 'L',
      status: 'Aktif',
      waliKelas: '',
      guruBk: '',
      tahunAjaran: '2026/2027',
    });
  };

  const closeStudentModal = () => {
    setStudentModalOpen(false);
    resetStuForm();
  };

  const openCreateStudentModal = () => {
    resetStuForm();
    setStudentModalOpen(true);
  };

  const normalizeDateToISO = (raw: unknown): string => {
    if (raw === null || raw === undefined || raw === '') return '';
    if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
      const y = raw.getFullYear();
      const m = String(raw.getMonth() + 1).padStart(2, '0');
      const d = String(raw.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    const str = String(raw).trim();
    if (!str || str === '-' || str.toLowerCase() === 'null') return '';

    // Excel serial number (e.g. 39814 or 40251.5)
    if (/^\d{4,6}(\.\d+)?$/.test(str)) {
      const num = Math.floor(Number(str));
      if (num >= 1000 && num <= 100000) {
        const parsed = XLSX.SSF.parse_date_code(num);
        if (parsed && parsed.y && parsed.m && parsed.d) {
          return `${String(parsed.y).padStart(4, '0')}-${String(parsed.m).padStart(2, '0')}-${String(parsed.d).padStart(2, '0')}`;
        }
      }
    }

    // YYYYMMDD (8 digits)
    const compactIso = str.match(/^(\d{4})(\d{2})(\d{2})$/);
    if (compactIso) {
      const m = Number(compactIso[2]);
      const d = Number(compactIso[3]);
      if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
        return `${compactIso[1]}-${compactIso[2]}-${compactIso[3]}`;
      }
    }

    // YYYY-MM-DD / YYYY/MM/DD / YYYY.MM.DD (with optional timestamp)
    const isoMatch = str.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[T\s].*)?$/);
    if (isoMatch) {
      const y = isoMatch[1];
      const m = Number(isoMatch[2]);
      const d = Number(isoMatch[3]);
      if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
        return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      }
    }

    // Strip optional city prefix like "Kudus, 14-05-2010" or "Kudus, 14 Mei 2010"
    const cleaned = str.includes(',') ? str.slice(str.lastIndexOf(',') + 1).trim() : str;

    // DD/MM/YYYY, DD-MM-YYYY, DD.MM.YYYY (or MM/DD/YYYY if middle > 12)
    const dmy4 = cleaned.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})(?:\s.*)?$/);
    if (dmy4) {
      const a = Number(dmy4[1]);
      const b = Number(dmy4[2]);
      const y = dmy4[3];
      if (b >= 1 && b <= 12 && a >= 1 && a <= 31) {
        return `${y}-${String(b).padStart(2, '0')}-${String(a).padStart(2, '0')}`;
      }
      if (a >= 1 && a <= 12 && b >= 13 && b <= 31) {
        return `${y}-${String(a).padStart(2, '0')}-${String(b).padStart(2, '0')}`;
      }
    }

    // DD/MM/YY or DD-MM-YY
    const dmy2 = cleaned.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2})$/);
    if (dmy2) {
      const a = Number(dmy2[1]);
      const b = Number(dmy2[2]);
      const yy = Number(dmy2[3]);
      const y = String(yy >= 40 ? 1900 + yy : 2000 + yy);
      if (b >= 1 && b <= 12 && a >= 1 && a <= 31) {
        return `${y}-${String(b).padStart(2, '0')}-${String(a).padStart(2, '0')}`;
      }
      if (a >= 1 && a <= 12 && b >= 13 && b <= 31) {
        return `${y}-${String(a).padStart(2, '0')}-${String(b).padStart(2, '0')}`;
      }
    }

    // Indonesian & English month names: "14 Mei 2010", "14-Agustus-2009", "May 14, 2010"
    const monthMap: Record<string, number> = {
      jan: 1, januari: 1, january: 1,
      feb: 2, februari: 2, pebruari: 2, february: 2,
      mar: 3, maret: 3, march: 3,
      apr: 4, april: 4,
      mei: 5, may: 5,
      jun: 6, juni: 6, june: 6,
      jul: 7, juli: 7, july: 7,
      agu: 8, agt: 8, agustus: 8, aug: 8, august: 8,
      sep: 9, sept: 9, september: 9,
      okt: 10, oktober: 10, oct: 10, october: 10,
      nov: 11, nop: 11, november: 11, nopember: 11,
      des: 12, desember: 12, dec: 12, december: 12,
    };

    const dmyText = cleaned.match(/^(\d{1,2})[\s\-/.]+([a-zA-Z]+)[\s\-/.,]+(\d{4})$/);
    if (dmyText) {
      const d = Number(dmyText[1]);
      const m = monthMap[dmyText[2].toLowerCase()];
      const y = dmyText[3];
      if (m && d >= 1 && d <= 31) {
        return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      }
    }

    const mdyText = str.match(/^([a-zA-Z]+)[\s\-/.]+(\d{1,2})[\s,]+(\d{4})$/);
    if (mdyText) {
      const m = monthMap[mdyText[1].toLowerCase()];
      const d = Number(mdyText[2]);
      const y = mdyText[3];
      if (m && d >= 1 && d <= 31) {
        return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      }
    }

    const parsed = new Date(str);
    if (!Number.isNaN(parsed.getTime()) && parsed.getFullYear() >= 1950 && parsed.getFullYear() <= 2100) {
      const y = parsed.getFullYear();
      const m = String(parsed.getMonth() + 1).padStart(2, '0');
      const d = String(parsed.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }

    return '';
  };

  const normalizeGender = (raw?: unknown): string => {
    const up = String(raw || '').trim().toUpperCase();
    if (up === 'P' || up.startsWith('PEREMPUAN') || up.startsWith('WANITA') || up === 'F') return 'P';
    return 'L';
  };

  const normalizeStatus = (raw?: unknown): string => {
    return isStudentActiveStatus(raw === undefined || raw === null ? '' : String(raw))
      ? 'Aktif'
      : 'Nonaktif';
  };

  const loadStudentForEdit = (s: Student) => {
    setEditingStudentId(s.id);
    setStuForm({
      nis: s.nis,
      nisn: s.nisn,
      name: s.name,
      grade: s.grade,
      className: s.className || s.grade,
      absentNo: s.absentNo,
      tempatLahir: s.tempatLahir || '',
      tanggalLahir: normalizeDateToISO(s.tanggalLahir),
      email: s.email || '',
      foto: s.foto || '',
      alamat: s.alamat || '',
      noHp: s.noHp || '',
      jenisKelamin: normalizeGender(s.jenisKelamin),
      status: normalizeStatus(s.status),
      waliKelas: s.waliKelas || '',
      guruBk: s.guruBk || '',
      tahunAjaran: s.tahunAjaran || '2026/2027',
    });
    setStudentModalOpen(true);
  };

  const handleStudentPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = String(reader.result || '');
      if (file.size <= 350 * 1024 && !rawDataUrl.startsWith('data:image/svg')) {
        setStuForm((f) => ({ ...f, foto: rawDataUrl }));
        notify('info', `Foto "${file.name}" siap disimpan.`);
        return;
      }
      if (rawDataUrl.startsWith('data:image/svg')) {
        setStuForm((f) => ({ ...f, foto: rawDataUrl }));
        notify('info', `Foto "${file.name}" siap disimpan.`);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxSide = 320;
        const ratio = Math.min(maxSide / img.width, maxSide / img.height, 1);
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setStuForm((f) => ({ ...f, foto: rawDataUrl }));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/jpeg', 0.84);
        setStuForm((f) => ({ ...f, foto: compressed }));
        notify('info', `Foto "${file.name}" dikompresi otomatis & siap disimpan.`);
      };
      img.onerror = () => {
        notify('warning', 'Berkas gambar tidak dapat diproses.');
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stuForm.nis.trim() || !stuForm.nisn.trim() || !stuForm.name.trim()) {
      notify('warning', 'NIS, NISN, dan Nama Lengkap wajib diisi.');
      return;
    }
    const resolvedClassName = stuForm.className.trim() || stuForm.grade;
    const resolvedGrade = stuForm.className.trim()
      ? parseGradeFromKelas(resolvedClassName)
      : stuForm.grade;
    const safeFoto = sanitizeUrl(stuForm.foto.trim());

    const cleanNis = stuForm.nis.replace(/[\s\u00A0]+/g, '').trim();
    const cleanNisn = stuForm.nisn.replace(/[\s\u00A0]+/g, '').trim();
    const payload = {
      nis: cleanNis,
      nisn: cleanNisn,
      name: stuForm.name.trim(),
      grade: resolvedGrade,
      className: resolvedClassName,
      absentNo: stuForm.absentNo.trim() || String(students.length + 1).padStart(2, '0'),
      tempatLahir: stuForm.tempatLahir.trim(),
      tanggalLahir: stuForm.tanggalLahir.trim(),
      email: stuForm.email.trim(),
      foto: safeFoto,
      alamat: stuForm.alamat.trim(),
      noHp: stuForm.noHp.trim(),
      jenisKelamin: stuForm.jenisKelamin.trim() || 'L',
      status: normalizeStatus(stuForm.status),
      waliKelas: stuForm.waliKelas.trim(),
      guruBk: stuForm.guruBk.trim(),
      tahunAjaran: stuForm.tahunAjaran.trim() || '2026/2027',
    };

    if (editingStudentId) {
      onSaveStudents(
        students.map((s) => (s.id === editingStudentId ? { ...s, ...payload } : s))
      );
      notify('success', 'Data lengkap siswa berhasil diperbarui.');
    } else {
      const next: Student = {
        id: `stu-${Date.now()}`,
        ...payload,
      };
      onSaveStudents([...students, next]);
      notify('success', 'Siswa baru berhasil ditambahkan.');
    }
    resetStuForm();
    setStudentModalOpen(false);
  };

  const handleBulkDeleteStudents = () => {
    if (selectedStudentIds.length === 0) return;
    askConfirm({
      title: `Hapus ${selectedStudentIds.length} Siswa Terpilih?`,
      message: 'Seluruh data siswa yang dicentang akan dihapus permanen dari daftar peserta.',
      danger: true,
      confirmLabel: 'Hapus Terpilih',
      onConfirm: () => {
        onSaveStudents(students.filter((s) => !selectedStudentIds.includes(s.id)));
        if (editingStudentId && selectedStudentIds.includes(editingStudentId)) {
          resetStuForm();
          setStudentModalOpen(false);
        }
        setSelectedStudentIds([]);
        notify('info', 'Data siswa terpilih berhasil dihapus.');
      },
    });
  };

  const handleBulkStatusStudents = (nextStatus: 'Aktif' | 'Nonaktif') => {
    if (selectedStudentIds.length === 0) return;
    onSaveStudents(
      students.map((s) =>
        selectedStudentIds.includes(s.id) ? { ...s, status: nextStatus } : s
      )
    );
    notify('success', `${selectedStudentIds.length} siswa diubah statusnya menjadi ${nextStatus}.`);
  };

  const handleDownloadStudentTemplate = () => {
    const ws = XLSX.utils.json_to_sheet([
      {
        NIS: '240199',
        NISN: '0081001099',
        Nama: 'Contoh Siswa X',
        Kelas: 'X-A',
        'No Absen': '10',
        'Tempat Lahir': 'Semarang',
        'Tanggal Lahir': '2010-04-15',
        Email: 'contoh.x@siswa.sch.id',
        Foto: '',
        ALAMAT: 'Jl. Pemuda No. 10, Semarang',
        NO_HP: '081234567890',
        JENIS_KELAMIN: 'L',
        Status: 'Aktif',
        'Wali Kelas': 'Ibu Ratna Sari, M.Pd.',
        'Guru BK': 'Bpk. Hendra Gunawan, S.Pd.',
        'Tahun Ajaran': '2026/2027',
      },
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'TemplateSiswa');
    XLSX.writeFile(wb, 'Template_Database_Siswa_NusaQuest.xlsx');
    notify('info', 'Template Excel 16 kolom data siswa diunduh.');
  };

  const handleExportStudentsExcel = () => {
    const rows = students.map((s) => ({
      NIS: s.nis,
      NISN: s.nisn,
      Nama: s.name,
      Kelas: s.className || s.grade,
      'No Absen': s.absentNo,
      'Tempat Lahir': s.tempatLahir || '',
      'Tanggal Lahir': s.tanggalLahir || '',
      Email: s.email || '',
      Foto: s.foto || '',
      ALAMAT: s.alamat || '',
      NO_HP: s.noHp || '',
      JENIS_KELAMIN: s.jenisKelamin || '',
      Status: s.status || 'Aktif',
      'Wali Kelas': s.waliKelas || '',
      'Guru BK': s.guruBk || '',
      'Tahun Ajaran': s.tahunAjaran || '',
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'DatabaseSiswa');
    XLSX.writeFile(wb, 'Database_Siswa_NusaQuest.xlsx');
    notify('success', 'Seluruh data siswa berhasil diekspor ke Excel.');
  };

  const handleImportStudents = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws);
      const normKey = (key: string) => key.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      const pickRaw = (r: Record<string, unknown>, keys: string[]): unknown => {
        const entryMap = new Map<string, unknown>();
        for (const [k, v] of Object.entries(r)) {
          if (v !== undefined && v !== null && String(v).trim() !== '') {
            entryMap.set(normKey(k), v);
          }
        }
        for (const k of keys) {
          const val = entryMap.get(normKey(k));
          if (val !== undefined) return val;
        }
        return '';
      };
      const pick = (r: Record<string, unknown>, keys: string[]): string => {
        const val = pickRaw(r, keys);
        return val !== undefined && val !== null ? String(val).trim() : '';
      };

      const imported: Student[] = rows
        .map((r, idx) => {
          const kelasRaw = pick(r, ['Kelas', 'Rombel', 'KelasRombel']) || 'X';
          const grade = parseGradeFromKelas(kelasRaw);
          const rawBirth = pickRaw(r, [
            'Tanggal Lahir',
            'Tgl Lahir',
            'TanggalLahir',
            'TglLahir',
            'BirthDate',
          ]);
          const parsedBirth = normalizeDateToISO(rawBirth) || (rawBirth ? String(rawBirth).trim() : '');
          return {
            id: `stu-imp-${Date.now()}-${idx}`,
            nis: pick(r, ['NIS']).replace(/[\s\u00A0]+/g, ''),
            nisn: pick(r, ['NISN']).replace(/[\s\u00A0]+/g, ''),
            name: pick(r, ['Nama', 'Nama Lengkap', 'NamaSiswa']),
            grade,
            className: kelasRaw,
            absentNo: pick(r, ['No Absen', 'Absen', 'NoUrut']) || String(idx + 1),
            tempatLahir: pick(r, ['Tempat Lahir', 'Tmp Lahir']),
            tanggalLahir: parsedBirth,
            email: pick(r, ['Email', 'EmailSiswa']),
            foto: sanitizeUrl(pick(r, ['Foto', 'Photo', 'LinkFoto'])),
            alamat: pick(r, ['ALAMAT', 'AlamatLengkap']),
            noHp: pick(r, ['NO_HP', 'No HP', 'HP', 'NoTelp', 'Telepon']),
            jenisKelamin: normalizeGender(pick(r, ['JENIS_KELAMIN', 'Jenis Kelamin', 'JK', 'Kelamin'])),
            status: normalizeStatus(pick(r, ['Status', 'StatusSiswa'])),
            waliKelas: pick(r, ['Wali Kelas', 'WaliKelas']),
            guruBk: pick(r, ['Guru BK', 'GuruBK', 'BK']),
            tahunAjaran: pick(r, ['Tahun Ajaran', 'TahunAjaran', 'TA']) || '2026/2027',
          };
        })
        .filter((s) => s.nis && s.nisn && s.name);

      if (imported.length === 0) {
        notify('error', 'Tidak ada baris valid (kolom wajib: NIS, NISN, Nama, Kelas).');
        return;
      }
      onSaveStudents([...students, ...imported]);
      notify('success', `${imported.length} data siswa lengkap berhasil diimpor.`);
    } catch {
      notify('error', 'Gagal membaca berkas Excel/CSV.');
    } finally {
      e.target.value = '';
    }
  };

  // --- TAB 3 HANDLERS (MATERIALS & GLOSSARY) ---
  const resetMatForm = () => {
    setEditingMaterialId(null);
    setMatForm({
      title: '',
      subject: '',
      targetGrade: 'Semua',
      summary: '',
      kisiText: '',
      sectionTitle: '',
      sectionContent: '',
      externalUrl: '',
      htmlContent: '',
      uploadedDataUrl: '',
      uploadedFileName: '',
      uploadedMimeType: '',
    });
  };

  const loadMaterialForEdit = (m: MaterialItem) => {
    setEditingMaterialId(m.id);
    setMatForm({
      title: m.title,
      subject: m.subject,
      targetGrade: m.targetGrade,
      summary: m.summary,
      kisiText: m.kisiKisi.join('\n'),
      sectionTitle: m.sections[0]?.title || '',
      sectionContent: m.sections[0]?.content || '',
      externalUrl: m.externalUrl || '',
      htmlContent: m.htmlContent || '',
      uploadedDataUrl: m.uploadedDataUrl || '',
      uploadedFileName: m.uploadedFileName || '',
      uploadedMimeType: m.uploadedMimeType || '',
    });
    scrollToEditor();
  };

  const handleFileUploadMaterial = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      notify('warning', 'Ukuran lampiran maksimal 2 MB agar penyimpanan lokal tetap lancar.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setMatForm((prev) => ({
        ...prev,
        uploadedDataUrl: String(reader.result || ''),
        uploadedFileName: file.name,
        uploadedMimeType: file.type,
      }));
      notify('info', `Berkas "${file.name}" siap dilampirkan.`);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matForm.title.trim() || !matForm.subject.trim()) {
      notify('warning', 'Judul materi dan mata pelajaran wajib diisi.');
      return;
    }
    const payload = {
      title: matForm.title.trim(),
      subject: matForm.subject.trim(),
      targetGrade: matForm.targetGrade,
      summary: matForm.summary.trim() || 'Ringkasan materi pembelajaran HOTS.',
      kisiKisi: matForm.kisiText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
      sections: matForm.sectionTitle.trim()
        ? [{ title: matForm.sectionTitle.trim(), content: matForm.sectionContent.trim() }]
        : [{ title: '1. Konsep Inti', content: matForm.summary.trim() || 'Materi utama.' }],
      externalUrl: matForm.externalUrl.trim() || undefined,
      htmlContent: matForm.htmlContent.trim() || undefined,
      uploadedDataUrl: matForm.uploadedDataUrl || undefined,
      uploadedFileName: matForm.uploadedFileName || undefined,
      uploadedMimeType: matForm.uploadedMimeType || undefined,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    if (editingMaterialId) {
      onSaveMaterials(
        materials.map((m) =>
          m.id === editingMaterialId
            ? {
                ...m,
                ...payload,
                sections:
                  m.sections.length > 1 && matForm.sectionTitle.trim()
                    ? [payload.sections[0], ...m.sections.slice(1)]
                    : payload.sections,
              }
            : m
        )
      );
      notify('success', 'Materi & kisi-kisi berhasil diperbarui.');
    } else {
      onSaveMaterials([{ id: `mat-${Date.now()}`, ...payload }, ...materials]);
      notify('success', 'Materi & kisi-kisi baru berhasil ditambahkan.');
    }
    resetMatForm();
  };

  const resetGloForm = () => {
    setEditingGlossaryId(null);
    setGloForm({ term: '', targetGrade: 'Semua', category: '', definition: '', applicationTip: '' });
  };

  const loadGlossaryForEdit = (g: GlossaryCard) => {
    setEditingGlossaryId(g.id);
    setGloForm({
      term: g.term,
      targetGrade: g.targetGrade,
      category: g.category,
      definition: g.definition,
      applicationTip: g.applicationTip,
    });
    scrollToEditor();
  };

  const handleSaveGlossary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gloForm.term.trim() || !gloForm.definition.trim()) {
      notify('warning', 'Istilah dan definisi kartu ringkasan wajib diisi.');
      return;
    }
    const payload = {
      term: gloForm.term.trim(),
      targetGrade: gloForm.targetGrade,
      category: gloForm.category.trim() || 'Konsep Kunci',
      definition: gloForm.definition.trim(),
      applicationTip: gloForm.applicationTip.trim() || 'Hubungkan dengan stimulus data.',
    };
    if (editingGlossaryId) {
      onSaveGlossary(
        glossary.map((g) => (g.id === editingGlossaryId ? { ...g, ...payload } : g))
      );
      notify('success', 'Kartu ringkasan berhasil diperbarui.');
    } else {
      onSaveGlossary([{ id: `glo-${Date.now()}`, ...payload }, ...glossary]);
      notify('success', 'Kartu ringkasan berhasil ditambahkan.');
    }
    resetGloForm();
  };

  // --- TAB 4 HANDLERS (PACKAGES & QUESTIONS) ---
  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPkgForm.code.trim() || !newPkgForm.title.trim()) {
      notify('warning', 'Kode paket dan judul paket wajib diisi.');
      return;
    }
    const created: QuestionPackage = {
      id: `pkg-${Date.now()}`,
      code: newPkgForm.code.trim().toUpperCase(),
      title: newPkgForm.title.trim(),
      subject: newPkgForm.subject.trim() || activeSubjects[0]?.name || 'Sosiologi',
      targetGrade: newPkgForm.targetGrade,
      active: true,
      shuffleOptions: true,
      questionsPerSession: 6,
      questions: [],
    };
    onSavePackages([...packages, created]);
    setSelectedPkgId(created.id);
    setSelectedQuestionIds([]);
    setEditingQuestionId(null);
    setNewPkgForm({
      code: '',
      title: '',
      subject: activeSubjects[0]?.name || 'Sosiologi',
      targetGrade: 'Semua',
    });
    notify('success', `Paket "${created.code}" (${created.subject}) berhasil dibuat.`);
  };

  const updateSelectedPkg = (updater: (pkg: QuestionPackage) => QuestionPackage) => {
    if (!selectedPkg) return;
    onSavePackages(packages.map((p) => (p.id === selectedPkg.id ? updater(p) : p)));
  };

  const handleDeletePackage = (pkg: QuestionPackage) => {
    if (packages.length <= 1) {
      notify('warning', 'Minimal harus tersisa satu paket soal di sistem.');
      return;
    }
    askConfirm({
      title: `Hapus Paket ${pkg.code}?`,
      message: `Paket "${pkg.title}" beserta ${pkg.questions.length} butir soal di dalamnya akan dihapus.`,
      danger: true,
      confirmLabel: 'Hapus Paket',
      onConfirm: () => {
        const remaining = packages.filter((p) => p.id !== pkg.id);
        onSavePackages(remaining);
        if (selectedPkgId === pkg.id) {
          setSelectedPkgId(remaining[0]?.id || '');
        }
        setSelectedQuestionIds([]);
        notify('info', `Paket ${pkg.code} dihapus.`);
      },
    });
  };

  const resetQForm = () => {
    setEditingQuestionId(null);
    setQForm({
      type: 'PG',
      cognitiveLevel: 'C4',
      topic: '',
      stimulus: '',
      prompt: '',
      optA: '',
      optB: '',
      optC: '',
      optD: '',
      optE: '',
      correctStr: '0',
      explanation: '',
    });
  };

  const loadQuestionForEdit = (q: Question) => {
    setEditingQuestionId(q.id);
    setQForm({
      type: q.type,
      cognitiveLevel: q.cognitiveLevel,
      topic: q.topic,
      stimulus: q.stimulus,
      prompt: q.prompt,
      optA: q.options[0] || '',
      optB: q.options[1] || '',
      optC: q.options[2] || '',
      optD: q.options[3] || '',
      optE: q.options[4] || '',
      correctStr: q.correctIndices.join(','),
      explanation: q.explanation,
    });
    scrollToEditor();
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPkg) return;
    if (!qForm.prompt.trim() || (qForm.type !== 'BS' && (!qForm.optA.trim() || !qForm.optB.trim()))) {
      notify('warning', 'Pertanyaan dan minimal dua opsi jawaban wajib diisi.');
      return;
    }

    const rawOpts = [qForm.optA, qForm.optB, qForm.optC, qForm.optD, qForm.optE]
      .map((o) => o.trim())
      .filter(Boolean);

    const isMultiRowBsInput =
      qForm.type === 'BS' &&
      rawOpts.length >= 2 &&
      !(
        rawOpts.length === 2 &&
        rawOpts[0].toLowerCase() === 'benar' &&
        rawOpts[1].toLowerCase() === 'salah'
      );

    const opts = qForm.type === 'BS' ? (isMultiRowBsInput ? rawOpts : ['Benar', 'Salah']) : rawOpts;

    const rawKeys = qForm.correctStr
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n));

    let parsedCorrect: number[];
    if (isMultiRowBsInput) {
      parsedCorrect = opts.map((_, idx) => (rawKeys[idx] === 1 ? 1 : 0));
    } else {
      const valid = rawKeys.filter((n) => n >= 0 && n < opts.length);
      parsedCorrect = valid.length > 0 ? valid : [0];
    }

    const payload = {
      type: qForm.type,
      cognitiveLevel: qForm.cognitiveLevel,
      topic: qForm.topic.trim() || 'Penalaran HOTS',
      stimulus: qForm.stimulus.trim(),
      prompt: qForm.prompt.trim(),
      options: opts,
      correctIndices: parsedCorrect,
      explanation: qForm.explanation.trim() || 'Pembahasan merujuk pada analisis stimulus.',
    };

    if (editingQuestionId) {
      updateSelectedPkg((pkg) => ({
        ...pkg,
        questions: pkg.questions.map((q) =>
          q.id === editingQuestionId ? { ...q, ...payload } : q
        ),
      }));
      notify('success', `Butir soal pada paket ${selectedPkg.code} diperbarui.`);
    } else {
      const newQ: Question = { id: `q-${Date.now()}`, ...payload };
      updateSelectedPkg((pkg) => ({ ...pkg, questions: [...pkg.questions, newQ] }));
      notify('success', `Butir soal ditambahkan ke paket ${selectedPkg.code}.`);
    }
    resetQForm();
  };

  const handleBulkDeleteQuestions = () => {
    if (!selectedPkg || selectedQuestionIds.length === 0) return;
    askConfirm({
      title: `Hapus ${selectedQuestionIds.length} Soal Terpilih?`,
      message: `Butir soal yang dicentang akan dihapus dari paket ${selectedPkg.code}.`,
      danger: true,
      confirmLabel: 'Hapus Terpilih',
      onConfirm: () => {
        updateSelectedPkg((pkg) => ({
          ...pkg,
          questions: pkg.questions.filter((q) => !selectedQuestionIds.includes(q.id)),
        }));
        if (editingQuestionId && selectedQuestionIds.includes(editingQuestionId)) {
          resetQForm();
        }
        setSelectedQuestionIds([]);
        notify('info', 'Butir soal terpilih dihapus.');
      },
    });
  };

  const handleDownloadQuestionTemplate = () => {
    const ws = XLSX.utils.json_to_sheet([
      {
        Tipe: 'PG',
        Level: 'C4',
        Topik: 'Analisis Data',
        Stimulus: 'Data kenaikan suhu laut 1.2C dalam 10 tahun.',
        Pertanyaan: 'Manakah simpulan yang paling tepat?',
        OpsiA: 'Opsi A benar',
        OpsiB: 'Opsi B pengecoh',
        OpsiC: 'Opsi C pengecoh',
        OpsiD: 'Opsi D pengecoh',
        OpsiE: 'Opsi E pengecoh',
        KunciIndex: '0',
        Pembahasan: 'Penjelasan logis berbasis data.',
      },
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'TemplateSoalTKA');
    XLSX.writeFile(wb, 'Template_Bank_Soal_NusaQuest.xlsx');
    notify('info', 'Template Excel soal diunduh.');
  };

  const handleExportPackageExcel = () => {
    if (!selectedPkg) return;
    const rows = selectedPkg.questions.map((q) => ({
      Tipe: q.type,
      Level: q.cognitiveLevel,
      Topik: q.topic,
      Stimulus: q.stimulus,
      Pertanyaan: q.prompt,
      OpsiA: q.options[0] || '',
      OpsiB: q.options[1] || '',
      OpsiC: q.options[2] || '',
      OpsiD: q.options[3] || '',
      OpsiE: q.options[4] || '',
      KunciIndex: q.correctIndices.join(','),
      Pembahasan: q.explanation,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, selectedPkg.code);
    XLSX.writeFile(wb, `Paket_Soal_${selectedPkg.code}.xlsx`);
    notify('success', `Paket ${selectedPkg.code} diekspor ke Excel.`);
  };

  const handleImportQuestions = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedPkg) return;
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      let imported: Question[] = [];
      if (file.name.toLowerCase().endsWith('.json')) {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed)) {
          imported = parsed.filter((q) => q && q.prompt && Array.isArray(q.options));
        }
      } else {
        const buf = await file.arrayBuffer();
        const wb = XLSX.read(buf, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws);
        imported = rows
          .map((r, idx) => {
            const tipeRaw = String(r.Tipe || 'PG').trim().toUpperCase();
            const type: QuestionType =
              tipeRaw === 'PGK' ? 'PGK' : tipeRaw === 'BS' ? 'BS' : 'PG';
            const lvlRaw = String(r.Level || 'C4').trim().toUpperCase();
            const cognitiveLevel: CognitiveLevel =
              lvlRaw === 'C5' ? 'C5' : lvlRaw === 'C6' ? 'C6' : 'C4';
            const rawOpts = [r.OpsiA, r.OpsiB, r.OpsiC, r.OpsiD, r.OpsiE]
              .map((v) => String(v || '').trim())
              .filter(Boolean);
            const isMultiRowBsImport =
              type === 'BS' &&
              rawOpts.length >= 2 &&
              !(
                rawOpts.length === 2 &&
                rawOpts[0].toLowerCase() === 'benar' &&
                rawOpts[1].toLowerCase() === 'salah'
              );
            const opts = type === 'BS' ? (isMultiRowBsImport ? rawOpts : ['Benar', 'Salah']) : rawOpts;
            const rawKeys = String(r.KunciIndex ?? '0')
              .split(',')
              .map((n) => parseInt(n.trim(), 10))
              .filter((n) => !Number.isNaN(n));
            const kunci = isMultiRowBsImport
              ? opts.map((_, idx) => (rawKeys[idx] === 1 ? 1 : 0))
              : rawKeys.filter((n) => n >= 0 && n < opts.length);

            return {
              id: `q-imp-${Date.now()}-${idx}`,
              type,
              cognitiveLevel,
              topic: String(r.Topik || 'Umum').trim(),
              stimulus: String(r.Stimulus || '').trim(),
              prompt: String(r.Pertanyaan || '').trim(),
              options: opts,
              correctIndices: kunci.length > 0 ? kunci : [0],
              explanation: String(r.Pembahasan || '').trim(),
            };
          })
          .filter((q) => q.prompt && q.options.length >= 2);
      }

      if (imported.length === 0) {
        notify('error', 'Format file soal tidak valid atau kosong.');
        return;
      }
      updateSelectedPkg((pkg) => ({
        ...pkg,
        questions: [...pkg.questions, ...imported],
      }));
      notify('success', `${imported.length} butir soal ditambahkan ke ${selectedPkg.code}.`);
    } catch {
      notify('error', 'Gagal memproses file soal.');
    } finally {
      e.target.value = '';
    }
  };

  // --- TAB 5 HANDLERS (REKAP & EXPORTS + EDIT/DELETE) ---
  const filteredResults = results.filter((r) => {
    const q = resultSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      r.nis.toLowerCase().includes(q) ||
      r.nisn.toLowerCase().includes(q) ||
      r.studentName.toLowerCase().includes(q) ||
      r.packageCode.toLowerCase().includes(q)
    );
  });

  const handleSaveEditedResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResult) return;
    const clampedScore = Math.max(0, Math.min(100, Number(editingResult.score) || 0));
    const updated: ExamResult = {
      ...editingResult,
      score: clampedScore,
      status: clampedScore >= 75 ? 'TUNTAS' : 'REMEDIAL',
    };
    onSaveResults(results.map((r) => (r.id === updated.id ? updated : r)));
    setEditingResult(null);
    notify('success', `Nilai peserta ${updated.studentName} diperbarui.`);
  };

  const handleBulkDeleteResults = () => {
    if (selectedResultIds.length === 0) return;
    askConfirm({
      title: `Hapus ${selectedResultIds.length} Rekap Terpilih?`,
      message: 'Riwayat nilai yang dipilih akan dihapus permanen.',
      danger: true,
      confirmLabel: 'Hapus Terpilih',
      onConfirm: () => {
        onSaveResults(results.filter((r) => !selectedResultIds.includes(r.id)));
        setSelectedResultIds([]);
        notify('info', 'Rekap nilai terpilih dihapus.');
      },
    });
  };

  const exportResultsExcel = (type: 'xlsx' | 'csv') => {
    const rows = results.map((r) => ({
      NIS: r.nis,
      NISN: r.nisn,
      Nama: r.studentName,
      Kelas: r.grade,
      Paket: r.packageCode,
      ModeGame: getGameModeLabel(r.gameMode),
      Benar: r.correctCount,
      TotalSoal: r.totalQuestions,
      NilaiAkhir: r.score,
      StatusKKM75: r.status,
      WaktuSelesai: new Date(r.completedAt).toLocaleString('id-ID'),
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'RekapTKA');
    XLSX.writeFile(wb, `Rekap_Nilai_NusaQuest_TKA.${type}`);
    notify('success', `Rekap nilai diekspor ke .${type}`);
  };

  const exportResultsWord = () => {
    const trs = results
      .map(
        (r) => `<tr>
          <td>${escapeHtml(r.nis)}</td>
          <td>${escapeHtml(r.nisn)}</td>
          <td>${escapeHtml(r.studentName)}</td>
          <td>${escapeHtml(r.grade)}</td>
          <td>${escapeHtml(r.packageCode)}</td>
          <td>${escapeHtml(getGameModeLabel(r.gameMode))}</td>
          <td>${r.score}</td>
          <td>${escapeHtml(r.status)}</td>
        </tr>`
      )
      .join('');
    const html = `<html><head><meta charset="utf-8"><title>Rekap NusaQuest TKA</title></head><body>
      <h2>Rekap Nilai Ujian NusaQuest TKA (KKM 75)</h2>
      <table border="1" cellspacing="0" cellpadding="6">
        <tr><th>NIS</th><th>NISN</th><th>Nama</th><th>Kelas</th><th>Paket</th><th>Mode Game</th><th>Nilai</th><th>Status</th></tr>
        ${trs}
      </table></body></html>`;
    const blob = new Blob([html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Rekap_Nilai_NusaQuest_TKA.doc';
    a.click();
    URL.revokeObjectURL(url);
    notify('success', 'Rekap nilai diekspor ke .doc');
  };

  // --- TAB 6 COMPUTATION (ANALISIS BUTIR) ---
  const analysisPkg = packages.find((p) => p.id === analysisPkgId) || packages[0];
  const itemStats = (analysisPkg?.questions || []).map((q, idx) => {
    let answered = 0;
    let correct = 0;
    for (const r of results) {
      if (r.packageId !== analysisPkg.id) continue;
      const ans = r.answers.find((a) => a.questionId === q.id);
      if (ans) {
        answered++;
        if (ans.isCorrect) correct++;
      }
    }
    const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const category =
      answered === 0 ? 'Belum Ada Data' : pct >= 70 ? 'Mudah' : pct >= 35 ? 'Sedang' : 'Sukar';
    return { no: idx + 1, q, answered, correct, pct, category };
  });

  const exportItemAnalysis = (type: 'xlsx' | 'csv') => {
    if (!analysisPkg) return;
    const rows = itemStats.map((s) => ({
      No: s.no,
      Topik: s.q.topic,
      Level: s.q.cognitiveLevel,
      Tipe: s.q.type,
      Dijawab: s.answered,
      Benar: s.correct,
      DayaSerapPersen: s.pct,
      KategoriKesukaran: s.category,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'AnalisisButir');
    XLSX.writeFile(wb, `Analisis_Butir_${analysisPkg.code}.${type}`);
    notify('success', `Analisis butir diekspor ke .${type}`);
  };

  // --- TAB 7 HANDLERS (TEACHER ACCOUNTS & WEBHOOK) ---
  const resetTeacherForm = () => {
    setEditingAccountId(null);
    setTeacherForm({ username: '', fullName: '', password: '' });
  };

  const handleSaveTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherForm.username.trim() || !teacherForm.fullName.trim()) {
      notify('warning', 'Lengkapi username dan nama lengkap guru.');
      return;
    }
    if (!editingAccountId && !teacherForm.password) {
      notify('warning', 'Kata sandi wajib diisi untuk akun baru.');
      return;
    }
    const duplicate = accounts.some(
      (a) => a.username === teacherForm.username.trim() && a.id !== editingAccountId
    );
    if (duplicate) {
      notify('error', 'Username sudah digunakan.');
      return;
    }
    if (editingAccountId) {
      onSaveAccounts(
        accounts.map((acc) =>
          acc.id === editingAccountId
            ? {
                ...acc,
                username: teacherForm.username.trim(),
                fullName: teacherForm.fullName.trim(),
                passwordHash: teacherForm.password
                  ? simpleHash(teacherForm.password)
                  : acc.passwordHash,
              }
            : acc
        )
      );
      notify('success', 'Akun guru berhasil diperbarui.');
    } else {
      const next: TeacherAccount = {
        id: `adm-${Date.now()}`,
        username: teacherForm.username.trim(),
        fullName: teacherForm.fullName.trim(),
        passwordHash: simpleHash(teacherForm.password),
        role: 'guru',
      };
      onSaveAccounts([...accounts, next]);
      notify('success', 'Akun guru berhasil ditambahkan.');
    }
    resetTeacherForm();
  };

  const handleSaveWebhook = () => {
    const clean = webhookInput.trim();
    if (clean && !sanitizeUrl(clean)) {
      notify('error', 'URL Webhook harus diawali http:// atau https://');
      return;
    }
    onSaveSettings({ ...settings, webhookUrl: clean });
    notify('success', 'URL Webhook Google Sheets disimpan.');
  };

  const handleTestWebhook = async () => {
    const clean = sanitizeUrl(webhookInput.trim());
    if (!clean) {
      notify('warning', 'Masukkan URL Webhook yang valid terlebih dahulu.');
      return;
    }
    try {
      await fetch(clean, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'TEST_PING',
          source: 'NusaQuest TKA',
          timestamp: new Date().toISOString(),
        }),
      });
      notify('success', 'Sinyal uji Webhook terkirim. Periksa log Apps Script / Google Sheets Anda.');
    } catch {
      notify('error', 'Gagal menghubungi URL Webhook.');
    }
  };

  const distinctClassNames = Array.from(
    new Set(
      students
        .map((s) => (s.className || '').trim())
        .filter((c) => c && c !== 'X' && c !== 'XI' && c !== 'XII')
    )
  ).sort((a, b) => a.localeCompare(b, 'id', { numeric: true }));

  const filteredStudents = students.filter((s) => {
    const matchGrade =
      studentFilter === 'Semua'
        ? true
        : studentFilter.startsWith('class:')
        ? (s.className || s.grade).trim() === studentFilter.slice(6)
        : s.grade === studentFilter;
    const q = studentSearch.trim().toLowerCase();
    const matchSearch =
      !q ||
      s.nis.toLowerCase().includes(q) ||
      s.nisn.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      (s.className || s.grade).toLowerCase().includes(q) ||
      (s.waliKelas || '').toLowerCase().includes(q);
    return matchGrade && matchSearch;
  });

  const isSuperAdmin = session.role === 'superadmin';
  const branding = resolvePortalBranding(settings);
  const showCustomLogo = Boolean(branding.brandLogoUrl && !logoFailed);
  const firstName = session.fullName.split(' ')[0] || session.fullName;

  const activeStudentsCount = students.filter((s) => isStudentActiveStatus(s.status)).length;
  const activePackagesCount = packages.filter((p) => p.active && p.questions.length > 0).length;
  const tuntasCount = results.filter((r) => r.status === 'TUNTAS').length;
  const tuntasRate = results.length > 0 ? Math.round((tuntasCount / results.length) * 100) : 0;
  const totalQuestionsCount = packages.reduce((acc, p) => acc + p.questions.length, 0);

  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringStrokeOffset = ringCircumference * (1 - Math.min(100, Math.max(0, tuntasRate)) / 100);

  const topResultsBoard = [...results].sort((a, b) => b.score - a.score).slice(0, 5);

  const renderBrandWordmark = (name: string) => {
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
  };

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = headerSearch.trim();
    if (!q) return;
    setStudentSearch(q);
    setResultSearch(q);
    setActiveTab('siswa');
  };

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
    superOnly?: boolean;
  }[] = [
    { id: 'ringkasan', label: 'Beranda', icon: Home },
    { id: 'siswa', label: 'Database Siswa', icon: Users, badge: students.length },
    { id: 'paket', label: 'Multi-Paket Soal', icon: FileSpreadsheet, badge: packages.length },
    { id: 'materi', label: 'Materi & Ringkasan', icon: BookOpen, badge: materials.length },
    { id: 'rekap', label: 'Rekap Nilai', icon: BarChart3, badge: results.length },
    { id: 'analisis', label: 'Analisis Butir', icon: Settings },
    { id: 'waktu', label: 'Mapel, Tampilan & Waktu', icon: Clock, badge: activeSubjects.length },
    { id: 'akun', label: 'Akun Guru & Webhook', icon: KeyRound, superOnly: true },
  ];

  const todayFormatted = nowClock.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const toggleSelection = (id: string, current: string[], setter: (ids: string[]) => void) => {
    setter(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  };

  const quickFeatureTiles = isSuperAdmin
    ? [
        {
          id: 'siswa' as AdminTab,
          title: 'Database Siswa',
          subtitle: `${activeStudentsCount} aktif · ${students.length} total`,
          icon: Users,
          image: iconEkspedisiImg,
          cardBg: 'bg-[#F5F3FF]',
          border: 'border-[#DDD6FE]',
          iconBg: 'bg-[#EDE9FE]',
          iconText: 'text-[#6D28D9]',
        },
        {
          id: 'paket' as AdminTab,
          title: 'Bank Soal HOTS',
          subtitle: `${packages.length} paket · ${totalQuestionsCount} soal`,
          icon: FileSpreadsheet,
          image: iconModulMateriImg,
          cardBg: 'bg-[#FFF1F2]',
          border: 'border-[#FECDD3]',
          iconBg: 'bg-[#FFE4E6]',
          iconText: 'text-[#E11D48]',
        },
        {
          id: 'waktu' as AdminTab,
          title: 'Mapel & Tampilan',
          subtitle: `${activeSubjects.length} mapel · ${draftSettings.durationMinutes}m`,
          icon: Clock,
          image: iconFokusImg,
          cardBg: 'bg-[#F0FDF4]',
          border: 'border-[#BBF7D0]',
          iconBg: 'bg-[#DCFCE7]',
          iconText: 'text-[#15803D]',
        },
        {
          id: 'akun' as AdminTab,
          title: 'Akun Guru & Webhook',
          subtitle: `${accounts.length} akun pengelola`,
          icon: KeyRound,
          image: iconBentengImg,
          cardBg: 'bg-[#FFFBEB]',
          border: 'border-[#FDE68A]',
          iconBg: 'bg-[#FEF3C7]',
          iconText: 'text-[#B45309]',
        },
      ]
    : [
        {
          id: 'siswa' as AdminTab,
          title: 'Peserta Didik',
          subtitle: `${activeStudentsCount} siswa aktif`,
          icon: Users,
          image: iconEkspedisiImg,
          cardBg: 'bg-[#F5F3FF]',
          border: 'border-[#DDD6FE]',
          iconBg: 'bg-[#EDE9FE]',
          iconText: 'text-[#6D28D9]',
        },
        {
          id: 'materi' as AdminTab,
          title: 'Materi & Kisi-Kisi',
          subtitle: `${materials.length} modul · ${glossary.length} kartu`,
          icon: BookOpen,
          image: iconModulMateriImg,
          cardBg: 'bg-[#FFF1F2]',
          border: 'border-[#FECDD3]',
          iconBg: 'bg-[#FFE4E6]',
          iconText: 'text-[#E11D48]',
        },
        {
          id: 'paket' as AdminTab,
          title: 'Bank Soal HOTS',
          subtitle: `${activePackagesCount} paket · ${totalQuestionsCount} soal`,
          icon: FileSpreadsheet,
          image: iconFokusImg,
          cardBg: 'bg-[#F0FDF4]',
          border: 'border-[#BBF7D0]',
          iconBg: 'bg-[#DCFCE7]',
          iconText: 'text-[#15803D]',
        },
        {
          id: 'analisis' as AdminTab,
          title: 'Analisis & Rekap',
          subtitle: `${results.length} riwayat nilai`,
          icon: BarChart3,
          image: iconAnalisisDataImg,
          cardBg: 'bg-[#FFFBEB]',
          border: 'border-[#FDE68A]',
          iconBg: 'bg-[#FEF3C7]',
          iconText: 'text-[#B45309]',
        },
      ];

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0F172A] flex">
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Left Navigation Sidebar (Lingora Clean White Style) */}
      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-[#E2E8F0] flex flex-col justify-between shrink-0 transition-transform duration-200 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-5 overflow-y-auto">
          {/* Sidebar Brand */}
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
                <div className="font-display font-bold text-lg leading-none truncate text-[#1E3A8A] group-hover:text-[#2563EB] transition-colors">
                  {renderBrandWordmark(branding.brandName)}
                </div>
                <div className="text-[11px] font-medium text-[#64748B] mt-1 truncate">
                  {isSuperAdmin ? 'Panel Super Admin' : 'Panel Guru Pengampu'}
                </div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-[#475569] hover:bg-[#F1F5F9]"
              aria-label="Tutup menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Admin / Guru Profile Card positioned right ABOVE Beranda */}
          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#DBEAFE] text-[#1D4ED8] font-display font-bold text-sm flex items-center justify-center shrink-0 border-2 border-[#BFDBFE]">
                {firstName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#0F172A] leading-snug line-clamp-2">
                  {session.fullName}
                </div>
                <div className="text-[11px] font-medium text-[#64748B] mt-0.5">
                  {isSuperAdmin ? 'Super Admin' : 'Guru Pengampu'}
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
            {navItems
              .filter((t) => !t.superOnly || isSuperAdmin)
              .map((item) => {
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
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[#2563EB]' : 'text-[#64748B]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && (
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          active ? 'text-[#1D4ED8] font-bold' : 'text-[#94A3B8]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
          </nav>
        </div>

        {/* Bottom Cloud Sync & Highlight Card */}
        <div className="p-4 border-t border-[#E2E8F0] space-y-3">
          <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={cloudSyncState.status === 'syncing'}
                onClick={() => onTriggerCloudSync('draft_and_deploy')}
                className="flex items-center gap-1.5 text-left text-[11px] font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors disabled:opacity-70"
                title="Klik untuk langsung menyinkronkan database Draf & Deploy"
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    cloudSyncState.status === 'syncing'
                      ? 'bg-[#2563EB] animate-ping'
                      : cloudSyncState.status === 'error'
                      ? 'bg-red-500'
                      : cloudSyncState.status === 'pending_auth'
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                />
                <span className="truncate">
                  {cloudSyncState.status === 'syncing'
                    ? 'Menyinkronkan Database...'
                    : 'Cloud Aktif (Draf & Deploy)'}
                </span>
              </button>
              <button
                type="button"
                disabled={cloudSyncState.status === 'syncing'}
                onClick={() => onTriggerCloudSync('draft_and_deploy')}
                className="px-2 py-1 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-[10px] font-bold inline-flex items-center gap-1 shrink-0 transition-colors disabled:opacity-70"
              >
                <RefreshCw
                  className={`w-3 h-3 ${
                    cloudSyncState.status === 'syncing' ? 'animate-spin' : ''
                  }`}
                />
                Sinkron
              </button>
            </div>
            <div className="flex items-center justify-between text-[10px] text-[#64748B] font-mono tabular-nums">
              <span>
                Draf r{cloudSyncState.draftRevision} · Deploy r{cloudSyncState.deployedRevision}
              </span>
              <span>
                {cloudSyncState.lastSyncedAt
                  ? new Date(cloudSyncState.lastSyncedAt).toLocaleTimeString('id-ID', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : 'Lokal'}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F0F7FF] border border-[#DBEAFE] space-y-2.5 text-center">
            <img
              src={isSuperAdmin ? iconBentengImg : iconFokusImg}
              alt={isSuperAdmin ? 'Kendali Portal' : 'Uji Arena Soal'}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-2xl object-cover mx-auto border-2 border-white shadow-xs"
            />
            <div>
              <div className="font-display font-bold text-sm text-[#0F172A]">
                {isSuperAdmin ? 'Kendali Portal' : 'Uji Arena Soal'}
              </div>
              <p className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                {isSuperAdmin
                  ? `Gerbang ${schedulePreview.allowed ? 'Terbuka' : 'Terkunci'} · ${formatClockHHMMSS(
                      nowClock
                    )}`
                  : 'Pratinjau langsung mode soal & permainan siswa.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => (isSuperAdmin ? setActiveTab('waktu') : onTestGame('direct'))}
              className="w-full py-2 px-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              {isSuperAdmin ? 'Atur Portal & Waktu' : 'Uji Mode Fokus'}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Workspace Header */}
        <header className="no-print sticky top-0 z-30 bg-[#F4F8FC]/95 backdrop-blur-sm border-b border-[#E2E8F0] px-4 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Buka menu navigasi admin"
              className="lg:hidden p-2 rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <form onSubmit={handleGlobalSearchSubmit} className="relative w-full max-w-sm">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                placeholder="Cari siswa (NIS / nama) lalu Enter..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB]"
              />
            </form>

            <div className="hidden xl:block text-xs font-medium text-[#64748B] whitespace-nowrap">
              {todayFormatted} ·{' '}
              <span
                className={`font-bold ${
                  schedulePreview.allowed ? 'text-[#15803D]' : 'text-[#DC2626]'
                }`}
              >
                {schedulePreview.allowed ? 'Gerbang Terbuka' : 'Gerbang Terkunci'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-full border border-[#CBD5E1] bg-white p-0.5 shadow-2xs">
              <button
                type="button"
                disabled={cloudSyncState.status === 'syncing'}
                onClick={() => onTriggerCloudSync('draft_and_deploy')}
                title="Klik langsung untuk menyinkronkan Draf & Deploy dengan server database"
                className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  cloudSyncState.status === 'syncing'
                    ? 'text-[#1D4ED8] bg-[#EFF6FF]'
                    : cloudSyncState.status === 'error'
                    ? 'text-red-700 hover:bg-red-50'
                    : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                }`}
              >
                {cloudSyncState.status === 'syncing' ? (
                  <RefreshCw className="w-3.5 h-3.5 text-[#2563EB] animate-spin shrink-0" />
                ) : (
                  <Cloud
                    className={`w-3.5 h-3.5 shrink-0 ${
                      cloudSyncState.status === 'error'
                        ? 'text-red-600'
                        : cloudSyncState.status === 'pending_auth'
                        ? 'text-amber-600'
                        : 'text-emerald-600'
                    }`}
                  />
                )}
                <span>
                  {cloudSyncState.status === 'syncing'
                    ? 'Menyinkronkan Database...'
                    : 'Cloud Aktif (Draf & Deploy)'}
                </span>
              </button>
              <button
                type="button"
                disabled={cloudSyncState.status === 'syncing'}
                onClick={() => onTriggerCloudSync('draft_and_deploy')}
                aria-label="Sinkronkan database ke Cloud"
                className="px-3 py-1.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-70"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    cloudSyncState.status === 'syncing' ? 'animate-spin' : ''
                  }`}
                />
                <span>{cloudSyncState.status === 'syncing' ? 'Proses' : 'Sinkron'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={openCreateStudentModal}
              className="px-4 py-2 rounded-full bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#1D4ED8] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Plus className="w-4 h-4" /> Tambah Siswa
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('paket');
                resetQForm();
                setTimeout(scrollToEditor, 80);
              }}
              className="px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" /> Tambah Soal
            </button>
          </div>
        </header>

        <main ref={topFormRef} className="flex-1 p-4 sm:p-7 max-w-[1400px] w-full mx-auto space-y-6">
          {/* TAB 0: BERANDA RINGKASAN (LINGORA STYLE FOR ADMIN & GURU) */}
          {activeTab === 'ringkasan' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Center Main Column */}
              <div className="xl:col-span-8 space-y-6">
                {/* 1. Sky-Blue Welcome Hero Banner */}
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#DBEAFE] via-[#E0F2FE] to-[#BAE6FD] border border-[#BFDBFE] p-6 sm:p-8">
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="max-w-md space-y-4">
                      <div className="text-xs font-semibold text-[#1E40AF]">
                        {isSuperAdmin
                          ? `Super Admin · ${accounts.length} Akun Guru · ${students.length} Peserta`
                          : `Guru Pengampu · ${activePackagesCount} Paket Aktif · ${totalQuestionsCount} Butir HOTS`}
                      </div>
                      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight text-balance">
                        Selamat datang,{' '}
                        <span className="text-[#2563EB]">{firstName}!</span>
                      </h1>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {isSuperAdmin
                          ? 'Kendalikan tampilan portal, akun guru pengampu, jadwal ujian, database siswa, dan bank soal terpadu.'
                          : 'Siapkan modul materi & kisi-kisi, susun soal HOTS analitis, dan pantau ketuntasan nilai KKM 75 siswa.'}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveTab(isSuperAdmin ? 'akun' : 'paket')}
                          className="px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"
                        >
                          {isSuperAdmin ? 'Kelola Akun & Sistem' : 'Kelola Bank Soal'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('waktu')}
                          className="px-4 py-3 rounded-full bg-white/85 hover:bg-white text-[#1E3A8A] font-semibold text-xs border border-white transition-colors whitespace-nowrap"
                        >
                          Atur Tampilan & Jadwal
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <div className="px-3.5 py-2 rounded-full bg-white/95 border border-[#DBEAFE] shadow-xs text-xs font-bold text-[#0F172A] inline-flex items-center gap-2 whitespace-nowrap">
                        <span className="text-[#2563EB]">
                          {isSuperAdmin ? 'Super Admin' : 'Guru Pengampu'}
                        </span>
                        <span className="text-[#94A3B8]" aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{formatClockHHMMSS(nowClock)}</span>
                      </div>

                      <div className="w-full md:w-64 h-40 sm:h-44 rounded-2xl overflow-hidden border-2 border-white/80 shadow-sm bg-[#93C5FD]/40">
                        {!heroImgFailed ? (
                          <img
                            src={featuredIslandImg}
                            alt="Ilustrasi pusat pembelajaran dan evaluasi NusaQuest"
                            referrerPolicy="no-referrer"
                            onError={() => setHeroImgFailed(true)}
                            className="w-full h-full object-cover object-center"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white p-4 text-center">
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

                {/* 2. Featured Operational Highlight Card (Continue Learning equivalent) */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                      Ringkasan Kesiapan Ujian
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('rekap')}
                      className="text-xs font-bold text-[#2563EB] hover:underline whitespace-nowrap"
                    >
                      Lihat Semua Rekap
                    </button>
                  </div>

                  <div className="bg-[#EFF6FF]/90 border border-[#DBEAFE] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <img
                        src={librarySosioXImg}
                        alt="Bank Soal dan Ketuntasan"
                        referrerPolicy="no-referrer"
                        className="w-24 h-16 rounded-xl object-cover shrink-0 border border-white shadow-xs"
                      />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="font-display font-bold text-base text-[#0F172A] truncate">
                          {totalQuestionsCount} Butir Soal HOTS · {activePackagesCount} Paket Aktif
                        </div>
                        <div className="text-xs text-[#475569] tabular-nums">
                          {tuntasCount} tuntas dari {results.length} riwayat ujian (Target KKM 75)
                        </div>
                        <div className="flex items-center gap-3 pt-0.5">
                          <div className="flex-1 max-w-xs h-2 rounded-full bg-white overflow-hidden border border-[#DBEAFE]">
                            <div
                              className="h-full bg-[#2563EB] rounded-full transition-all"
                              style={{ width: `${tuntasRate}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-[#1E40AF] font-mono tabular-nums">
                            {tuntasRate}%
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('paket')}
                      className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors whitespace-nowrap"
                    >
                      Buka Bank Soal <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </section>

                {/* 3. Pastel 4-Tile Quick Modules (Build Your Skills equivalent) */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                      {isSuperAdmin ? 'Modul Kendali Sistem' : 'Modul Kerja Guru'}
                    </h2>
                    <span className="text-xs text-[#64748B]">
                      Klik kartu untuk membuka panel pengelolaan
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {quickFeatureTiles.map((tile) => {
                      const Icon = tile.icon;
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          onClick={() => setActiveTab(tile.id)}
                          className={`text-left p-4 rounded-2xl border ${tile.cardBg} ${tile.border} hover:shadow-sm transition-all flex flex-col justify-between gap-3`}
                        >
                          <div className="space-y-2.5">
                            {!failedTileIcons[tile.id] ? (
                              <img
                                src={tile.image}
                                alt={tile.title}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedTileIcons((prev) => ({ ...prev, [tile.id]: true }))
                                }
                                className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-xs"
                              />
                            ) : (
                              <div
                                className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 border-white shadow-xs ${tile.iconBg} ${tile.iconText}`}
                              >
                                <Icon className="w-6 h-6" />
                              </div>
                            )}
                            <div>
                              <div className="font-display font-bold text-sm text-[#0F172A] leading-snug">
                                {tile.title}
                              </div>
                              <div className="text-[11px] text-[#475569] mt-0.5 leading-snug">
                                {tile.subtitle}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-black/5 text-xs font-bold text-[#0F172A]">
                            <span>Kelola</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 4. Quick Student Control Strip */}
                <section className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-base font-bold text-[#0F172A]">
                        Akses Cepat Data Peserta
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        Edit profil siswa atau hapus peserta langsung dari ringkasan.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('siswa')}
                      className="text-xs font-bold text-[#2563EB] hover:underline whitespace-nowrap"
                    >
                      Lihat semua ({students.length}) →
                    </button>
                  </div>

                  {students.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#64748B] bg-[#F8FAFC] rounded-xl border border-dashed border-[#CBD5E1]">
                      Belum ada data peserta. Klik Tambah Siswa untuk memulai.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {students.slice(0, 3).map((s) => (
                        <div
                          key={s.id}
                          className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <StudentAvatar
                              name={s.name}
                              foto={s.foto}
                              className="w-9 h-9 rounded-full border border-[#DBEAFE] shrink-0"
                              textClassName="text-xs"
                            />
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => loadStudentForEdit(s)}
                                className="font-bold text-xs text-[#0F172A] hover:text-[#2563EB] hover:underline truncate block max-w-full text-left"
                              >
                                {s.name}
                              </button>
                              <div className="text-[11px] text-[#64748B] font-mono truncate">
                                {s.nis} · {s.className || s.grade}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => loadStudentForEdit(s)}
                              title="Pilih & Edit Siswa"
                              className="p-1.5 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#2563EB] text-[#1D4ED8]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                askConfirm({
                                  title: 'Hapus Siswa?',
                                  message: `Hapus ${s.name} dari database peserta?`,
                                  danger: true,
                                  onConfirm: () => {
                                    onSaveStudents(students.filter((x) => x.id !== s.id));
                                    if (editingStudentId === s.id) {
                                      resetStuForm();
                                      setStudentModalOpen(false);
                                    }
                                    notify('info', 'Siswa dihapus.');
                                  },
                                })
                              }
                              title="Hapus Siswa"
                              className="p-1.5 rounded-lg bg-white border border-red-200 hover:bg-red-50 text-red-600"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>

              {/* Right Summary Rail (4 cols on XL) */}
              <aside className="xl:col-span-4 space-y-5">
                {/* 1. Ketuntasan KKM Ring */}
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-base text-[#0F172A]">
                      Ketuntasan KKM 75
                    </h2>
                    <span className="text-xs font-bold text-[#0284C7] tabular-nums">
                      {tuntasCount}/{results.length} Lulus
                    </span>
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
                          stroke="#2563EB"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringStrokeOffset}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="font-display font-bold text-lg text-[#0F172A] tabular-nums leading-none">
                          {tuntasRate}%
                        </span>
                        <span className="text-[10px] font-semibold text-[#64748B] mt-0.5">
                          Tuntas
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="font-bold text-sm text-[#0F172A]">
                        {results.length === 0
                          ? 'Menunggu Peserta'
                          : tuntasRate >= 75
                          ? 'Capaian Kelas Baik'
                          : 'Perlu Pengayaan'}
                      </div>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        {activeStudentsCount} siswa aktif · {materials.length} modul ·{' '}
                        {glossary.length} ringkasan.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#F1F5F9] text-center">
                    {[
                      { label: 'Jadwal', ok: schedulePreview.allowed },
                      { label: 'Paket', ok: activePackagesCount > 0 },
                      { label: 'Materi', ok: materials.length > 0 },
                      { label: 'Peserta', ok: activeStudentsCount > 0 },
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

                {/* 2. Peringkat & Nilai Terbaru */}
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display font-bold text-base text-[#0F172A]">
                      Nilai Tertinggi Siswa
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('rekap')}
                      className="text-xs font-bold text-[#2563EB] hover:underline"
                    >
                      Rekap →
                    </button>
                  </div>

                  {topResultsBoard.length === 0 ? (
                    <div className="py-5 text-center text-xs text-[#64748B] bg-[#F8FAFC] rounded-xl border border-dashed border-[#CBD5E1] px-3">
                      Belum ada aktivitas ujian tercatat.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {topResultsBoard.map((r, idx) => (
                        <div
                          key={r.id}
                          className="px-3 py-2 rounded-xl bg-[#F8FAFC] flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                                idx === 0
                                  ? 'bg-[#FEF3C7] text-[#B45309]'
                                  : idx === 1
                                  ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                                  : 'bg-white text-[#64748B] border border-[#E2E8F0]'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="font-bold text-xs text-[#0F172A] truncate">
                                {r.studentName}
                              </div>
                              <div className="text-[11px] text-[#64748B] tabular-nums">
                                {r.packageCode} · {r.status}
                              </div>
                            </div>
                          </div>
                          <span className="font-mono font-bold text-sm tabular-nums text-[#1D4ED8]">
                            {r.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Uji Arena Permainan (Soft Sky Blue Card) */}
                <div className="bg-gradient-to-br from-[#E0F2FE] to-[#DBEAFE] border border-[#BFDBFE] rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-display font-bold text-sm text-[#0F172A] flex items-center gap-1.5">
                      <Gamepad2 className="w-4 h-4 text-[#2563EB]" />
                      Uji Arena Permainan
                    </div>
                    <span className="text-[11px] font-bold text-[#1E40AF] font-mono tabular-nums">
                      {draftSettings.durationMinutes}m
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onTestGame('platformer')}
                      className="py-2 px-2.5 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#BFDBFE] text-[#0F172A] text-xs font-semibold transition-colors"
                    >
                      Platformer
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('slingshot')}
                      className="py-2 px-2.5 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#BFDBFE] text-[#0F172A] text-xs font-semibold transition-colors"
                    >
                      Ketapel
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('defense')}
                      className="py-2 px-2.5 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#BFDBFE] text-[#0F172A] text-xs font-semibold transition-colors"
                    >
                      Benteng
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('direct')}
                      className="py-2 px-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
                    >
                      Tanpa Game
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* TAB 1: PENGATURAN WAKTU & MODE GAME */}
          {activeTab === 'waktu' && (
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-6">
                <h2 className="font-display text-xl font-bold">
                  Pengaturan Tampilan Depan, Waktu & Mode Game
                </h2>

                <div className="space-y-3">
                  <label className="block text-sm font-semibold">
                    Durasi Pengerjaan Ujian (1 – 300 Menit)
                  </label>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <input
                      type="number"
                      min={1}
                      max={300}
                      value={draftSettings.durationMinutes}
                      onChange={(e) =>
                        setDraftSettings((s) => ({
                          ...s,
                          durationMinutes: Number(e.target.value),
                        }))
                      }
                      className="w-28 px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] font-mono text-sm font-bold"
                    />
                    {[15, 30, 45, 60, 90].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setDraftSettings((s) => ({ ...s, durationMinutes: m }))
                        }
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                          draftSettings.durationMinutes === m
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white border-[#CBD5E1] hover:bg-[#EFF6FF]'
                        }`}
                      >
                        {m}m
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draftSettings.scheduleEnabled}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, scheduleEnabled: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#2563EB]"
                    />
                    <span className="text-sm font-semibold">Aktifkan Batas Jam Akses Gerbang</span>
                  </label>

                  {draftSettings.scheduleEnabled && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-6">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Jam Awal</label>
                        <input
                          type="time"
                          value={draftSettings.startTime}
                          onChange={(e) =>
                            setDraftSettings((s) => ({ ...s, startTime: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] font-mono text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Jam Akhir</label>
                        <input
                          type="time"
                          value={draftSettings.endTime}
                          onChange={(e) =>
                            setDraftSettings((s) => ({ ...s, endTime: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] font-mono text-sm"
                        />
                      </div>
                      <label className="sm:col-span-2 flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draftSettings.hardCutoff}
                          onChange={(e) =>
                            setDraftSettings((s) => ({ ...s, hardCutoff: e.target.checked }))
                          }
                          className="w-4 h-4 accent-[#2563EB]"
                        />
                        <span className="text-xs font-medium text-[#475569]">
                          Hard Cutoff Otomatis (kumpulkan ujian seketika saat melewati Jam Akhir)
                        </span>
                      </label>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                  <div className="text-sm font-semibold">Kebijakan Pemilihan Game Siswa</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDraftSettings((s) => ({ ...s, gamePolicy: 'free' }))}
                      className={`p-4 rounded-xl border text-left transition-colors ${
                        draftSettings.gamePolicy === 'free'
                          ? 'bg-[#2563EB] text-white border-[#2563EB]'
                          : 'bg-white border-[#CBD5E1]'
                      }`}
                    >
                      <div className="font-bold text-sm">Bebas Pilih Semua Game</div>
                      <div className="text-xs opacity-80 mt-1">
                        Siswa bebas memilih Platformer, Ketapel, atau Benteng Cendekia.
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraftSettings((s) => ({ ...s, gamePolicy: 'locked_by_grade' }))
                      }
                      className={`p-4 rounded-xl border text-left transition-colors ${
                        draftSettings.gamePolicy === 'locked_by_grade'
                          ? 'bg-[#2563EB] text-white border-[#2563EB]'
                          : 'bg-white border-[#CBD5E1]'
                      }`}
                    >
                      <div className="font-bold text-sm">Kunci Sesuai Jenjang Kelas</div>
                      <div className="text-xs opacity-80 mt-1">
                        Kelas X: Platformer · Kelas XI: Ketapel · Kelas XII: Benteng.
                      </div>
                    </button>
                  </div>
                </div>

                {/* Identitas Portal & Tampilan Depan */}
                <div className="pt-6 border-t border-[#E2E8F0] space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0F172A]">
                        Identitas Portal &amp; Tampilan Depan
                      </h3>
                      <p className="text-xs text-[#475569]">
                        Ubah logo, nama portal/sekolah, dan teks judul utama pada halaman depan.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetBranding}
                      className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#EFF6FF] text-xs font-semibold text-[#0F172A]"
                    >
                      Reset ke Bawaan
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Nama Brand / Portal / Sekolah
                      </label>
                      <input
                        type="text"
                        value={draftSettings.brandName ?? DEFAULT_PORTAL_BRANDING.brandName}
                        onChange={(e) =>
                          setDraftSettings((s) => ({ ...s, brandName: e.target.value }))
                        }
                        placeholder="NusaQuest"
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Logo Portal (URL / Google Drive atau Unggah Gambar)
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={draftSettings.brandLogoUrl ?? ''}
                          onChange={(e) =>
                            setDraftSettings((s) => ({ ...s, brandLogoUrl: e.target.value }))
                          }
                          placeholder="Kosongkan untuk logo bawaan, atau tempel URL"
                          className="flex-1 min-w-[160px] px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                        />
                        <label className="px-3 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-xs font-semibold cursor-pointer whitespace-nowrap">
                          Unggah Logo
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleBrandLogoUpload}
                            className="hidden"
                          />
                        </label>
                        {draftSettings.brandLogoUrl && (
                          <button
                            type="button"
                            onClick={() => setDraftSettings((s) => ({ ...s, brandLogoUrl: '' }))}
                            className="px-2.5 py-2 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold"
                          >
                            Hapus Logo
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1.5">
                        Teks Kicker Atas (Keterangan Jenjang / Mapel)
                      </label>
                      <input
                        type="text"
                        value={draftSettings.heroKicker ?? DEFAULT_PORTAL_BRANDING.heroKicker}
                        onChange={(e) =>
                          setDraftSettings((s) => ({ ...s, heroKicker: e.target.value }))
                        }
                        placeholder={DEFAULT_PORTAL_BRANDING.heroKicker}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Judul Utama Baris 1 (Biru)
                      </label>
                      <input
                        type="text"
                        value={
                          draftSettings.heroTitleLine1 ?? DEFAULT_PORTAL_BRANDING.heroTitleLine1
                        }
                        onChange={(e) =>
                          setDraftSettings((s) => ({ ...s, heroTitleLine1: e.target.value }))
                        }
                        placeholder={DEFAULT_PORTAL_BRANDING.heroTitleLine1}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5">
                        Judul Utama Baris 2 (Hijau Teal)
                      </label>
                      <input
                        type="text"
                        value={
                          draftSettings.heroTitleLine2 ?? DEFAULT_PORTAL_BRANDING.heroTitleLine2
                        }
                        onChange={(e) =>
                          setDraftSettings((s) => ({ ...s, heroTitleLine2: e.target.value }))
                        }
                        placeholder={DEFAULT_PORTAL_BRANDING.heroTitleLine2}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-bold"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1.5">
                        Subjudul / Deskripsi Halaman Depan
                      </label>
                      <textarea
                        rows={2}
                        value={draftSettings.heroSubtitle ?? DEFAULT_PORTAL_BRANDING.heroSubtitle}
                        onChange={(e) =>
                          setDraftSettings((s) => ({ ...s, heroSubtitle: e.target.value }))
                        }
                        placeholder={DEFAULT_PORTAL_BRANDING.heroSubtitle}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                      />
                    </div>
                  </div>

                  {/* Live Mini Preview */}
                  <div className="rounded-xl border border-[#CBECE9] bg-gradient-to-b from-[#E0F2FE] to-[#EFFAFC] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-[#CBECE9] pb-2.5">
                      <div className="flex items-center gap-2">
                        {resolvePortalBranding(draftSettings).brandLogoUrl ? (
                          <img
                            src={resolvePortalBranding(draftSettings).brandLogoUrl}
                            alt="Pratinjau logo"
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-lg object-contain bg-white p-0.5"
                          />
                        ) : (
                          <span className="w-7 h-7 rounded-lg bg-[#0D9488] text-white flex items-center justify-center text-xs font-bold">
                            NQ
                          </span>
                        )}
                        <span className="font-display font-bold text-sm text-[#1D4ED8]">
                          {resolvePortalBranding(draftSettings).brandName}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#0F766E]">
                        Pratinjau Langsung
                      </span>
                    </div>
                    <div className="text-center space-y-1 py-1">
                      <div className="text-[11px] font-semibold text-[#0F766E]">
                        {resolvePortalBranding(draftSettings).heroKicker}
                      </div>
                      <div className="font-display font-bold text-xl leading-tight">
                        <span className="block text-[#1D4ED8]">
                          {resolvePortalBranding(draftSettings).heroTitleLine1}
                        </span>
                        <span className="block text-[#0F766E]">
                          {resolvePortalBranding(draftSettings).heroTitleLine2}
                        </span>
                      </div>
                      <p className="text-xs text-[#134E4A] max-w-md mx-auto">
                        {resolvePortalBranding(draftSettings).heroSubtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pengaturan Mata Pelajaran */}
                <div className="pt-6 border-t border-[#E2E8F0] space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0F172A]">
                        Pengaturan Mata Pelajaran
                      </h3>
                      <p className="text-xs text-[#475569] mt-0.5">
                        Atur daftar mata pelajaran, status aktif, serta penampilannya di Halaman Depan dan Lobi Siswa.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1 rounded-full tabular-nums">
                      {activeSubjects.length} Aktif / {managedSubjects.length} Total
                    </span>
                  </div>

                  {/* Toggle Visibilitas Global */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5 cursor-pointer hover:border-[#93C5FD]">
                      <input
                        type="checkbox"
                        checked={draftSettings.showSubjectsOnLanding !== false}
                        onChange={(e) =>
                          persistSubjectsSettings(managedSubjects, {
                            showSubjectsOnLanding: e.target.checked,
                          })
                        }
                        className="w-4 h-4 mt-0.5 accent-[#2563EB]"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          Tampilkan di Halaman Depan
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          Menampilkan kartu &amp; filter mata pelajaran di bagian Pustaka halaman depan.
                        </div>
                      </div>
                    </label>

                    <label className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5 cursor-pointer hover:border-[#93C5FD]">
                      <input
                        type="checkbox"
                        checked={draftSettings.showSubjectsInLobby !== false}
                        onChange={(e) =>
                          persistSubjectsSettings(managedSubjects, {
                            showSubjectsInLobby: e.target.checked,
                          })
                        }
                        className="w-4 h-4 mt-0.5 accent-[#2563EB]"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          Tampilkan di Lobi Siswa
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          Menampilkan label mapel pada paket ujian &amp; filter materi di dashboard siswa.
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Form Tambah / Edit Mata Pelajaran */}
                  <form
                    onSubmit={handleSaveSubject}
                    className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3"
                  >
                    <div className="text-xs font-bold text-[#0F172A]">
                      {editingSubjectId ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran Baru'}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                      <input
                        type="text"
                        placeholder="Kode (mis. EKO)"
                        value={subjectForm.code}
                        onChange={(e) =>
                          setSubjectForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))
                        }
                        className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-mono uppercase"
                      />
                      <input
                        type="text"
                        placeholder="Nama Mata Pelajaran *"
                        value={subjectForm.name}
                        onChange={(e) => setSubjectForm((f) => ({ ...f, name: e.target.value }))}
                        className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                      />
                      <select
                        value={subjectForm.targetGrade}
                        onChange={(e) =>
                          setSubjectForm((f) => ({
                            ...f,
                            targetGrade: e.target.value as TargetClass,
                          }))
                        }
                        className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                      >
                        <option value="Semua">Semua Kelas (X–XII)</option>
                        <option value="X">Kelas X</option>
                        <option value="XI">Kelas XI</option>
                        <option value="XII">Kelas XII</option>
                      </select>
                    </div>

                    <input
                      type="text"
                      placeholder="Deskripsi singkat cakupan materi (opsional)"
                      value={subjectForm.description}
                      onChange={(e) =>
                        setSubjectForm((f) => ({ ...f, description: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#334155]">
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={subjectForm.active}
                            onChange={(e) =>
                              setSubjectForm((f) => ({ ...f, active: e.target.checked }))
                            }
                            className="w-4 h-4 accent-[#2563EB]"
                          />
                          Aktif
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={subjectForm.showOnLanding}
                            onChange={(e) =>
                              setSubjectForm((f) => ({ ...f, showOnLanding: e.target.checked }))
                            }
                            className="w-4 h-4 accent-[#2563EB]"
                          />
                          Tampilkan di Halaman Depan
                        </label>
                      </div>

                      <div className="flex items-center gap-2">
                        {editingSubjectId && (
                          <button
                            type="button"
                            onClick={resetSubjectForm}
                            className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold"
                          >
                            Batal
                          </button>
                        )}
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {editingSubjectId ? 'Simpan Perubahan' : 'Tambah Mapel'}
                        </button>
                      </div>
                    </div>

                    {/* Quick Add Presets */}
                    <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
                      <div className="text-[11px] font-semibold text-[#64748B]">
                        Tambah Cepat Mapel SMA:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {SUBJECT_PRESETS.map((preset) => {
                          const exists = managedSubjects.some(
                            (s) => s.name.toLowerCase() === preset.name.toLowerCase()
                          );
                          return (
                            <button
                              key={preset.code}
                              type="button"
                              disabled={exists}
                              onClick={() => handleQuickAddPresetSubject(preset)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${
                                exists
                                  ? 'bg-[#DCFCE7] border-[#BBF7D0] text-[#15803D] cursor-default'
                                  : 'bg-white border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#1D4ED8] text-[#334155]'
                              }`}
                            >
                              {exists ? `✓ ${preset.name}` : `+ ${preset.name}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </form>

                  {/* Daftar Mata Pelajaran Terdaftar */}
                  <div className="space-y-2">
                    {managedSubjects.map((subj) => (
                      <div
                        key={subj.id}
                        className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          editingSubjectId === subj.id
                            ? 'bg-[#EFF6FF]/70 border-[#93C5FD]'
                            : 'bg-white border-[#E2E8F0]'
                        }`}
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#E0F2FE] text-[#0369A1]">
                              {subj.code}
                            </span>
                            <span className="font-bold text-sm text-[#0F172A]">{subj.name}</span>
                            <span className="text-[11px] text-[#64748B]">
                              · {subj.targetGrade === 'Semua' ? 'Kelas X–XII' : `Kelas ${subj.targetGrade}`}
                            </span>
                          </div>
                          {subj.description && (
                            <p className="text-xs text-[#64748B] truncate">{subj.description}</p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleSubjectProp(subj.id, 'active')}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                              subj.active
                                ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
                                : 'bg-slate-100 border-slate-200 text-slate-500'
                            }`}
                          >
                            {subj.active ? 'Aktif' : 'Nonaktif'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleSubjectProp(subj.id, 'showOnLanding')}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                              subj.showOnLanding
                                ? 'bg-[#DBEAFE] border-[#93C5FD] text-[#1D4ED8]'
                                : 'bg-slate-100 border-slate-200 text-slate-500'
                            }`}
                          >
                            {subj.showOnLanding ? 'Tampil di Depan' : 'Tersembunyi'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleLoadSubjectForEdit(subj)}
                            className="px-2 py-1 text-xs font-semibold text-[#0F172A] underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSubject(subj)}
                            aria-label={`Hapus ${subj.name}`}
                            className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    className="px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm"
                  >
                    Simpan Pengaturan Portal &amp; Ujian
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-[#1D4ED8] to-[#0284C7] text-white rounded-2xl p-6 space-y-4">
                  <div className="text-xs text-[#DBEAFE] font-semibold">
                    Pratinjau Status Waktu Sistem
                  </div>
                  <div className="font-mono text-3xl font-bold tabular-nums">
                    {formatClockHHMMSS(nowClock)}
                  </div>
                  <div className="text-xs space-y-1.5 pt-2 border-t border-white/15">
                    <div>Durasi Aktif: {draftSettings.durationMinutes} Menit</div>
                    <div>
                      Jendela Akses:{' '}
                      {draftSettings.scheduleEnabled
                        ? `${draftSettings.startTime} – ${draftSettings.endTime}`
                        : 'Bebas (24 Jam)'}
                    </div>
                    <div className="pt-1">
                      Status Gerbang:{' '}
                      <span
                        className={`font-bold ${
                          schedulePreview.allowed ? 'text-emerald-300' : 'text-red-300'
                        }`}
                      >
                        {schedulePreview.allowed ? 'TERBUKA' : 'TERKUNCI'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Gamepad2 className="w-4 h-4 text-[#D97706]" />
                    Uji Langsung Arena Permainan
                  </div>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => onTestGame('platformer')}
                      className="w-full py-2 px-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-xs font-semibold text-left"
                    >
                      Uji Mode 1 — Ekspedisi Rimba (Platformer)
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('slingshot')}
                      className="w-full py-2 px-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-xs font-semibold text-left"
                    >
                      Uji Mode 2 — Ketapel Prasasti (Slingshot)
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('defense')}
                      className="w-full py-2 px-3 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-xs font-semibold text-left"
                    >
                      Uji Mode 3 — Benteng Cendekia (Lane Defense)
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('direct')}
                      className="w-full py-2 px-3 rounded-xl bg-[#F0FDF4] hover:bg-[#D1FAE5] border border-[#86EFAC] text-[#14532D] text-xs font-semibold text-left"
                    >
                      Uji Mode 4 — Mode Fokus (Kerjakan Soal Tanpa Game)
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* TAB 2: DATABASE SISWA (PILIH · EDIT · HAPUS) */}
          {activeTab === 'siswa' && (
            <section className="space-y-6">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0F172A]">
                      Database Peserta Didik
                    </h2>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Klik tombol Tambah Siswa atau klik nama siswa di tabel untuk membuka formulir data lengkap secara pop-up.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={openCreateStudentModal}
                      className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Tambah Siswa
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadStudentTemplate}
                      className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:bg-[#EFF6FF] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Template Excel
                    </button>
                    <button
                      type="button"
                      onClick={handleExportStudentsExcel}
                      className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:bg-[#EFF6FF] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Ekspor Excel
                    </button>
                    <label className="px-3 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Impor Excel/CSV
                      <input
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        onChange={handleImportStudents}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-bold text-base">
                      Daftar Peserta Terdaftar ({filteredStudents.length})
                    </h3>
                    {selectedStudentIds.length > 0 && (
                      <div className="flex items-center gap-1.5 bg-[#F8FAFC] border border-[#93C5FD] px-3 py-1 rounded-xl">
                        <span className="text-xs font-bold">
                          {selectedStudentIds.length} terpilih:
                        </span>
                        <button
                          type="button"
                          onClick={() => handleBulkStatusStudents('Aktif')}
                          className="text-xs font-semibold text-emerald-700 underline"
                        >
                          Aktifkan
                        </button>
                        <button
                          type="button"
                          onClick={() => handleBulkStatusStudents('Nonaktif')}
                          className="text-xs font-semibold text-amber-700 underline"
                        >
                          Nonaktifkan
                        </button>
                        <button
                          type="button"
                          onClick={handleBulkDeleteStudents}
                          className="text-xs font-bold text-red-700 underline ml-1"
                        >
                          Hapus Terpilih
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="search"
                      placeholder="Cari NIS / NISN / Nama / Wali..."
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs w-56"
                    />
                    <select
                      aria-label="Filter kelas siswa"
                      value={studentFilter}
                      onChange={(e) => setStudentFilter(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                    >
                      <option value="Semua">Semua Kelas</option>
                      <optgroup label="Per Jenjang">
                        <option value="X">Kelas X</option>
                        <option value="XI">Kelas XI</option>
                        <option value="XII">Kelas XII</option>
                      </optgroup>
                      {distinctClassNames.length > 0 && (
                        <optgroup label="Per Rombel">
                          {distinctClassNames.map((cls) => (
                            <option key={cls} value={`class:${cls}`}>
                              {cls}
                            </option>
                          ))}
                        </optgroup>
                      )}
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#475569] whitespace-nowrap">
                        <th className="py-2.5 px-2.5">
                          <input
                            type="checkbox"
                            aria-label="Pilih semua siswa yang tampil"
                            checked={
                              filteredStudents.length > 0 &&
                              filteredStudents.every((s) => selectedStudentIds.includes(s.id))
                            }
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedStudentIds(filteredStudents.map((s) => s.id));
                              } else {
                                setSelectedStudentIds([]);
                              }
                            }}
                            className="w-4 h-4 accent-[#2563EB]"
                          />
                        </th>
                        <th className="py-2.5 px-2.5">Foto</th>
                        <th className="py-2.5 px-2.5">Absen</th>
                        <th className="py-2.5 px-2.5">NIS / NISN</th>
                        <th className="py-2.5 px-2.5">Nama</th>
                        <th className="py-2.5 px-2.5">Kelas</th>
                        <th className="py-2.5 px-2.5">JK</th>
                        <th className="py-2.5 px-2.5">Tempat, Tgl Lahir</th>
                        <th className="py-2.5 px-2.5">Email & No HP</th>
                        <th className="py-2.5 px-2.5">Alamat</th>
                        <th className="py-2.5 px-2.5">Wali Kelas & Guru BK</th>
                        <th className="py-2.5 px-2.5">Tahun Ajaran</th>
                        <th className="py-2.5 px-2.5">Status</th>
                        <th className="py-2.5 px-2.5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0E9D4]">
                      {filteredStudents.map((s) => {
                        const isChecked = selectedStudentIds.includes(s.id);
                        const isEditing = editingStudentId === s.id;
                        return (
                          <tr
                            key={s.id}
                            className={`align-top transition-colors ${
                              isEditing
                                ? 'bg-[#EFF6FF]/70'
                                : isChecked
                                ? 'bg-[#F1F5F9]/60'
                                : 'hover:bg-[#F8FAFC]'
                            }`}
                          >
                            <td className="py-2.5 px-2.5">
                              <input
                                type="checkbox"
                                aria-label={`Pilih ${s.name}`}
                                checked={isChecked}
                                onChange={() =>
                                  toggleSelection(s.id, selectedStudentIds, setSelectedStudentIds)
                                }
                                className="w-4 h-4 accent-[#2563EB]"
                              />
                            </td>
                            <td className="py-2.5 px-2.5">
                              <StudentAvatar
                                name={s.name}
                                foto={s.foto}
                                className="w-8 h-8 rounded-full border border-[#CBD5E1]"
                                textClassName="text-[11px]"
                              />
                            </td>
                            <td className="py-2.5 px-2.5 font-mono tabular-nums">{s.absentNo}</td>
                            <td className="py-2.5 px-2.5 font-mono tabular-nums whitespace-nowrap">
                              <div>{s.nis}</div>
                              <div className="text-[11px] text-[#475569]">{s.nisn}</div>
                            </td>
                            <td className="py-2.5 px-2.5 font-semibold min-w-[140px]">
                              <button
                                type="button"
                                onClick={() => loadStudentForEdit(s)}
                                className="text-left text-[#0F172A] hover:text-[#2563EB] hover:underline"
                              >
                                {s.name}
                              </button>
                            </td>
                            <td className="py-2.5 px-2.5 whitespace-nowrap">
                              {s.className || `Kelas ${s.grade}`}
                            </td>
                            <td className="py-2.5 px-2.5">{s.jenisKelamin || '-'}</td>
                            <td className="py-2.5 px-2.5 whitespace-nowrap">
                              <div>{s.tempatLahir || '-'}</div>
                              <div className="text-[11px] text-[#475569] font-mono tabular-nums">
                                {normalizeDateToISO(s.tanggalLahir) || s.tanggalLahir || '-'}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5">
                              <div className="truncate max-w-[160px]">{s.email || '-'}</div>
                              <div className="text-[11px] font-mono text-[#475569]">
                                {s.noHp || '-'}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5 min-w-[160px] max-w-[200px]">
                              {s.alamat || '-'}
                            </td>
                            <td className="py-2.5 px-2.5 min-w-[160px]">
                              <div>Wali: {s.waliKelas || '-'}</div>
                              <div className="text-[11px] text-[#475569]">
                                BK: {s.guruBk || '-'}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5 font-mono whitespace-nowrap">
                              {s.tahunAjaran || '-'}
                            </td>
                            <td className="py-2.5 px-2.5 font-semibold whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  const nextStatus = isStudentActiveStatus(s.status)
                                    ? 'Nonaktif'
                                    : 'Aktif';
                                  onSaveStudents(
                                    students.map((item) =>
                                      item.id === s.id ? { ...item, status: nextStatus } : item
                                    )
                                  );
                                  notify(
                                    'info',
                                    `Status ${s.name} diubah menjadi ${nextStatus}.`
                                  );
                                }}
                                title="Klik untuk mengubah status Aktif / Nonaktif"
                                className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold transition-colors ${
                                  isStudentActiveStatus(s.status)
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                    : 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
                                }`}
                              >
                                {isStudentActiveStatus(s.status) ? 'Aktif' : 'Nonaktif'}
                              </button>
                            </td>
                            <td className="py-2.5 px-2.5 text-right space-x-2 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => loadStudentForEdit(s)}
                                className="text-xs font-semibold text-[#0F172A] underline"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  askConfirm({
                                    title: 'Hapus Data Siswa?',
                                    message: `Hapus siswa ${s.name} (NIS ${s.nis}) dari database?`,
                                    danger: true,
                                    onConfirm: () => {
                                      onSaveStudents(students.filter((x) => x.id !== s.id));
                                      if (editingStudentId === s.id) {
                                        resetStuForm();
                                        setStudentModalOpen(false);
                                      }
                                      notify('info', 'Data siswa dihapus.');
                                    },
                                  })
                                }
                                className="text-xs font-semibold text-red-700 underline"
                              >
                                Hapus
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* TAB 3: MATERI, KISI-KISI & KARTU RINGKASAN (PILIH · EDIT · HAPUS) */}
          {activeTab === 'materi' && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold">
                    {editingMaterialId ? 'Edit Materi & Kisi-Kisi' : 'Tambah Materi & Kisi-Kisi'}
                  </h2>
                  {editingMaterialId && (
                    <button
                      type="button"
                      onClick={resetMatForm}
                      className="text-xs font-semibold text-[#475569] underline"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveMaterial} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Judul Materi"
                    value={matForm.title}
                    onChange={(e) => setMatForm((f) => ({ ...f, title: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        list="admin-subject-options"
                        placeholder="Mata Pelajaran / Bidang"
                        value={matForm.subject}
                        onChange={(e) => setMatForm((f) => ({ ...f, subject: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                      />
                      <datalist id="admin-subject-options">
                        {managedSubjects.map((s) => (
                          <option key={s.id} value={s.name} />
                        ))}
                      </datalist>
                    </div>
                    <select
                      value={matForm.targetGrade}
                      onChange={(e) =>
                        setMatForm((f) => ({ ...f, targetGrade: e.target.value as TargetClass }))
                      }
                      className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                    >
                      <option value="Semua">Target: Semua Kelas</option>
                      <option value="X">Target: Kelas X</option>
                      <option value="XI">Target: Kelas XI</option>
                      <option value="XII">Target: Kelas XII</option>
                    </select>
                  </div>
                  {activeSubjects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[#64748B]">Pilih Mapel:</span>
                      {activeSubjects.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setMatForm((f) => ({ ...f, subject: s.name }))}
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                            matForm.subject.toLowerCase().includes(s.name.toLowerCase())
                              ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1D4ED8]'
                              : 'bg-white border-[#CBD5E1] text-[#475569] hover:border-[#93C5FD]'
                          }`}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  )}
                  <textarea
                    rows={2}
                    placeholder="Ringkasan Materi"
                    value={matForm.summary}
                    onChange={(e) => setMatForm((f) => ({ ...f, summary: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Indikator Kisi-Kisi (pisahkan tiap poin dengan baris baru)"
                    value={matForm.kisiText}
                    onChange={(e) => setMatForm((f) => ({ ...f, kisiText: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Subjudul Sajian Akordeon"
                    value={matForm.sectionTitle}
                    onChange={(e) => setMatForm((f) => ({ ...f, sectionTitle: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Isi Sajian Akordeon"
                    value={matForm.sectionContent}
                    onChange={(e) => setMatForm((f) => ({ ...f, sectionContent: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <input
                    type="url"
                    placeholder="Tautan Google Drive / Docs / Sheets / Slides / PDF URL (otomatis terbaca di viewer)"
                    value={matForm.externalUrl}
                    onChange={(e) => setMatForm((f) => ({ ...f, externalUrl: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold cursor-pointer">
                      Unggah PDF/Gambar: {matForm.uploadedFileName || 'Pilih File'}
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={handleFileUploadMaterial}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold"
                    >
                      {editingMaterialId ? 'Simpan Perubahan' : 'Simpan Materi'}
                    </button>
                  </div>
                </form>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm">Daftar Materi ({materials.length})</h3>
                    {selectedMaterialIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          askConfirm({
                            title: `Hapus ${selectedMaterialIds.length} Materi Terpilih?`,
                            message: 'Materi yang dicentang akan dihapus permanen.',
                            danger: true,
                            onConfirm: () => {
                              onSaveMaterials(
                                materials.filter((m) => !selectedMaterialIds.includes(m.id))
                              );
                              setSelectedMaterialIds([]);
                              notify('info', 'Materi terpilih dihapus.');
                            },
                          })
                        }
                        className="text-xs font-bold text-red-700 underline"
                      >
                        Hapus Terpilih ({selectedMaterialIds.length})
                      </button>
                    )}
                  </div>

                  {materials.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                        editingMaterialId === m.id
                          ? 'bg-[#EFF6FF]/70 border-[#93C5FD]'
                          : 'bg-white border-[#E2E8F0]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={selectedMaterialIds.includes(m.id)}
                          onChange={() =>
                            toggleSelection(m.id, selectedMaterialIds, setSelectedMaterialIds)
                          }
                          className="w-4 h-4 mt-0.5 accent-[#2563EB] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">{m.title}</div>
                          <div className="text-xs text-[#475569]">
                            {m.subject} · Kelas {m.targetGrade}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadMaterialForEdit(m)}
                          className="px-2 py-1 text-xs font-semibold text-[#0F172A] underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            askConfirm({
                              title: 'Hapus Materi?',
                              message: `Hapus materi "${m.title}"?`,
                              danger: true,
                              onConfirm: () => {
                                onSaveMaterials(materials.filter((x) => x.id !== m.id));
                                if (editingMaterialId === m.id) resetMatForm();
                                notify('info', 'Materi dihapus.');
                              },
                            })
                          }
                          aria-label="Hapus materi"
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Glossary Cards */}
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold">
                    {editingGlossaryId ? 'Edit Kartu Ringkasan' : 'Manajemen Kartu Ringkasan'}
                  </h2>
                  {editingGlossaryId && (
                    <button
                      type="button"
                      onClick={resetGloForm}
                      className="text-xs font-semibold text-[#475569] underline"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>
                <form onSubmit={handleSaveGlossary} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Istilah Konsep"
                      value={gloForm.term}
                      onChange={(e) => setGloForm((f) => ({ ...f, term: e.target.value }))}
                      className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                    />
                    <select
                      value={gloForm.targetGrade}
                      onChange={(e) =>
                        setGloForm((f) => ({ ...f, targetGrade: e.target.value as TargetClass }))
                      }
                      className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                    >
                      <option value="Semua">Semua Kelas</option>
                      <option value="X">Kelas X</option>
                      <option value="XI">Kelas XI</option>
                      <option value="XII">Kelas XII</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Kategori (misal: Metodologi Sains)"
                    value={gloForm.category}
                    onChange={(e) => setGloForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Definisi Konsep"
                    value={gloForm.definition}
                    onChange={(e) => setGloForm((f) => ({ ...f, definition: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Tips Aplikasi di Soal HOTS"
                    value={gloForm.applicationTip}
                    onChange={(e) => setGloForm((f) => ({ ...f, applicationTip: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold"
                  >
                    {editingGlossaryId ? 'Simpan Perubahan Kartu' : 'Tambah Kartu Ringkasan'}
                  </button>
                </form>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-sm">Kartu Tersimpan ({glossary.length})</h3>
                    {selectedGlossaryIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          askConfirm({
                            title: `Hapus ${selectedGlossaryIds.length} Kartu Terpilih?`,
                            message: 'Kartu ringkasan yang dicentang akan dihapus.',
                            danger: true,
                            onConfirm: () => {
                              onSaveGlossary(
                                glossary.filter((g) => !selectedGlossaryIds.includes(g.id))
                              );
                              setSelectedGlossaryIds([]);
                              notify('info', 'Kartu terpilih dihapus.');
                            },
                          })
                        }
                        className="text-xs font-bold text-red-700 underline"
                      >
                        Hapus Terpilih ({selectedGlossaryIds.length})
                      </button>
                    )}
                  </div>

                  {glossary.map((g) => (
                    <div
                      key={g.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                        editingGlossaryId === g.id
                          ? 'bg-[#EFF6FF]/70 border-[#93C5FD]'
                          : 'bg-white border-[#E2E8F0]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={selectedGlossaryIds.includes(g.id)}
                          onChange={() =>
                            toggleSelection(g.id, selectedGlossaryIds, setSelectedGlossaryIds)
                          }
                          className="w-4 h-4 mt-0.5 accent-[#2563EB] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">{g.term}</div>
                          <div className="text-xs text-[#475569]">
                            {g.category} · Kelas {g.targetGrade}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadGlossaryForEdit(g)}
                          className="px-2 py-1 text-xs font-semibold text-[#0F172A] underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            askConfirm({
                              title: 'Hapus Kartu Ringkasan?',
                              message: `Hapus kartu "${g.term}"?`,
                              danger: true,
                              onConfirm: () => {
                                onSaveGlossary(glossary.filter((x) => x.id !== g.id));
                                if (editingGlossaryId === g.id) resetGloForm();
                                notify('info', 'Kartu ringkasan dihapus.');
                              },
                            })
                          }
                          aria-label="Hapus kartu ringkasan"
                          className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* TAB 4: MULTI-PAKET SOAL (PILIH · EDIT · HAPUS PAKET & BUTIR SOAL) */}
          {activeTab === 'paket' && (
            <section className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Package List & Create */}
                <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-4">
                  <h2 className="font-display text-lg font-bold">Daftar Paket Soal</h2>
                  <div className="space-y-2">
                    {packages.map((p) => {
                      const active = selectedPkg?.id === p.id;
                      return (
                        <div
                          key={p.id}
                          className={`p-3 rounded-xl border transition-colors ${
                            active
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-white border-[#E2E8F0] hover:border-[#93C5FD]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedPkgId(p.id);
                              setSelectedQuestionIds([]);
                              setEditingPkgMeta(false);
                              resetQForm();
                            }}
                            className="w-full text-left"
                          >
                            <div className="flex items-center justify-between text-xs font-mono">
                              <span>{p.code}</span>
                              <span>{p.active ? 'AKTIF' : 'NONAKTIF'}</span>
                            </div>
                            <div className="font-semibold text-sm mt-0.5 truncate">{p.title}</div>
                            <div className="text-xs opacity-75 mt-0.5">
                              {resolvePackageSubject(p)} · Kelas {p.targetGrade} · {p.questions.length} Soal
                            </div>
                          </button>
                          <div className="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-current/15">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPkgId(p.id);
                                setPkgMetaForm({
                                  code: p.code,
                                  title: p.title,
                                  subject: resolvePackageSubject(p),
                                });
                                setEditingPkgMeta(true);
                              }}
                              className="text-[11px] font-semibold underline"
                            >
                              Edit Paket
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePackage(p)}
                              className={`text-[11px] font-semibold underline ${
                                active ? 'text-red-300' : 'text-red-700'
                              }`}
                            >
                              Hapus
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <form
                    onSubmit={handleCreatePackage}
                    className="pt-4 border-t border-[#E2E8F0] space-y-2.5"
                  >
                    <div className="text-xs font-bold">Buat Paket Baru</div>
                    <input
                      type="text"
                      placeholder="Kode Paket (mis. PKT-D)"
                      value={newPkgForm.code}
                      onChange={(e) => setNewPkgForm((f) => ({ ...f, code: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Judul Paket"
                      value={newPkgForm.title}
                      onChange={(e) => setNewPkgForm((f) => ({ ...f, title: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                    />
                    <input
                      type="text"
                      list="admin-pkg-subject-options"
                      placeholder="Mata Pelajaran (mis. Sosiologi)"
                      value={newPkgForm.subject}
                      onChange={(e) => setNewPkgForm((f) => ({ ...f, subject: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                    />
                    <datalist id="admin-pkg-subject-options">
                      {managedSubjects.map((s) => (
                        <option key={s.id} value={s.name} />
                      ))}
                    </datalist>
                    <select
                      value={newPkgForm.targetGrade}
                      onChange={(e) =>
                        setNewPkgForm((f) => ({
                          ...f,
                          targetGrade: e.target.value as TargetClass,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                    >
                      <option value="Semua">Semua Kelas</option>
                      <option value="X">Kelas X</option>
                      <option value="XI">Kelas XI</option>
                      <option value="XII">Kelas XII</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full py-2 rounded-xl bg-[#2563EB] text-white font-bold text-xs inline-flex items-center justify-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Buat Paket
                    </button>
                  </form>
                </div>

                {/* Selected Package Settings & Questions */}
                {selectedPkg && (
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                      {editingPkgMeta ? (
                        <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#93C5FD] space-y-3">
                          <div className="text-xs font-bold">Edit Identitas Paket</div>
                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                            <input
                              type="text"
                              value={pkgMetaForm.code}
                              onChange={(e) =>
                                setPkgMetaForm((f) => ({ ...f, code: e.target.value }))
                              }
                              placeholder="Kode"
                              className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-mono"
                            />
                            <input
                              type="text"
                              value={pkgMetaForm.title}
                              onChange={(e) =>
                                setPkgMetaForm((f) => ({ ...f, title: e.target.value }))
                              }
                              placeholder="Judul Paket"
                              className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                            />
                            <input
                              type="text"
                              list="admin-pkg-subject-options"
                              value={pkgMetaForm.subject}
                              onChange={(e) =>
                                setPkgMetaForm((f) => ({ ...f, subject: e.target.value }))
                              }
                              placeholder="Mata Pelajaran"
                              className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!pkgMetaForm.code.trim() || !pkgMetaForm.title.trim()) return;
                                updateSelectedPkg((p) => ({
                                  ...p,
                                  code: pkgMetaForm.code.trim().toUpperCase(),
                                  title: pkgMetaForm.title.trim(),
                                  subject: pkgMetaForm.subject.trim() || resolvePackageSubject(p),
                                }));
                                setEditingPkgMeta(false);
                                notify('success', 'Identitas & mata pelajaran paket diperbarui.');
                              }}
                              className="px-4 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-bold"
                            >
                              Simpan Paket
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingPkgMeta(false)}
                              className="px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold"
                            >
                              Batal
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs font-bold">
                              <span className="font-mono text-[#B45309]">
                                {selectedPkg.code}
                              </span>
                              <span className="text-[#94A3B8]">·</span>
                              <span className="text-[#0284C7]">
                                {resolvePackageSubject(selectedPkg)}
                              </span>
                            </div>
                            <h3 className="font-display text-xl font-bold">{selectedPkg.title}</h3>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleDownloadQuestionTemplate}
                              className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> Template Excel
                            </button>
                            <button
                              type="button"
                              onClick={handleExportPackageExcel}
                              className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> Ekspor Excel
                            </button>
                            <label className="px-3 py-1.5 rounded-xl bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
                              <Upload className="w-3.5 h-3.5" /> Impor Excel/CSV/JSON
                              <input
                                type="file"
                                accept=".xlsx,.xls,.csv,.json"
                                onChange={handleImportQuestions}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-[#E2E8F0] text-xs">
                        <label className="flex items-center gap-2 font-semibold">
                          <input
                            type="checkbox"
                            checked={selectedPkg.active}
                            onChange={(e) =>
                              updateSelectedPkg((p) => ({ ...p, active: e.target.checked }))
                            }
                            className="w-4 h-4 accent-[#2563EB]"
                          />
                          Paket Aktif
                        </label>
                        <label className="flex items-center gap-2 font-semibold">
                          <input
                            type="checkbox"
                            checked={selectedPkg.shuffleOptions}
                            onChange={(e) =>
                              updateSelectedPkg((p) => ({
                                ...p,
                                shuffleOptions: e.target.checked,
                              }))
                            }
                            className="w-4 h-4 accent-[#2563EB]"
                          />
                          Acak Opsi A–E
                        </label>
                        <label className="flex items-center gap-2 font-semibold">
                          <span>Target:</span>
                          <select
                            value={selectedPkg.targetGrade}
                            onChange={(e) =>
                              updateSelectedPkg((p) => ({
                                ...p,
                                targetGrade: e.target.value as TargetClass,
                              }))
                            }
                            className="px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white"
                          >
                            <option value="Semua">Semua</option>
                            <option value="X">X</option>
                            <option value="XI">XI</option>
                            <option value="XII">XII</option>
                          </select>
                        </label>
                        <label className="flex items-center gap-2 font-semibold">
                          <span>Soal/Sesi:</span>
                          <input
                            type="number"
                            min={1}
                            max={100}
                            value={selectedPkg.questionsPerSession}
                            onChange={(e) =>
                              updateSelectedPkg((p) => ({
                                ...p,
                                questionsPerSession: Math.max(1, Number(e.target.value) || 1),
                              }))
                            }
                            className="w-16 px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white font-mono"
                          />
                        </label>
                      </div>

                      {/* Manual Question Form (Add / Edit) */}
                      <form
                        onSubmit={handleSaveQuestion}
                        className="pt-4 border-t border-[#E2E8F0] space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-bold">
                            {editingQuestionId
                              ? 'Edit Butir Soal Terpilih'
                              : 'Tambah Soal Manual (HOTS C4–C6)'}
                          </div>
                          {editingQuestionId && (
                            <button
                              type="button"
                              onClick={resetQForm}
                              className="text-xs font-semibold text-[#475569] underline"
                            >
                              Batal Edit
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <select
                            value={qForm.type}
                            onChange={(e) =>
                              setQForm((f) => ({ ...f, type: e.target.value as QuestionType }))
                            }
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          >
                            <option value="PG">Pilihan Ganda (PG)</option>
                            <option value="PGK">Pilihan Ganda Kompleks (PGK)</option>
                            <option value="BS">Benar / Salah (BS)</option>
                          </select>
                          <select
                            value={qForm.cognitiveLevel}
                            onChange={(e) =>
                              setQForm((f) => ({
                                ...f,
                                cognitiveLevel: e.target.value as CognitiveLevel,
                              }))
                            }
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          >
                            <option value="C4">Level C4 (Analisis)</option>
                            <option value="C5">Level C5 (Evaluasi)</option>
                            <option value="C6">Level C6 (Kreasi)</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Topik Materi"
                            value={qForm.topic}
                            onChange={(e) => setQForm((f) => ({ ...f, topic: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          />
                        </div>
                        <textarea
                          rows={2}
                          placeholder="Stimulus Data / Wacana (opsional)"
                          value={qForm.stimulus}
                          onChange={(e) => setQForm((f) => ({ ...f, stimulus: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                        />
                        <textarea
                          rows={2}
                          placeholder="Pertanyaan Analitis"
                          value={qForm.prompt}
                          onChange={(e) => setQForm((f) => ({ ...f, prompt: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS'
                                ? 'Pernyataan 1 (opsional, kosongkan jika format klasik Benar/Salah)'
                                : 'Opsi A (index 0)'
                            }
                            value={qForm.optA}
                            onChange={(e) => setQForm((f) => ({ ...f, optA: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          />
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS' ? 'Pernyataan 2 (opsional)' : 'Opsi B (index 1)'
                            }
                            value={qForm.optB}
                            onChange={(e) => setQForm((f) => ({ ...f, optB: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          />
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS' ? 'Pernyataan 3 (opsional)' : 'Opsi C (index 2)'
                            }
                            value={qForm.optC}
                            onChange={(e) => setQForm((f) => ({ ...f, optC: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          />
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS' ? 'Pernyataan 4 (opsional)' : 'Opsi D (index 3)'
                            }
                            value={qForm.optD}
                            onChange={(e) => setQForm((f) => ({ ...f, optD: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          />
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS'
                                ? 'Pernyataan 5 (opsional)'
                                : 'Opsi E (index 4 - opsional)'
                            }
                            value={qForm.optE}
                            onChange={(e) => setQForm((f) => ({ ...f, optE: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS'
                                ? 'Kunci (multi-baris: 1,1,0,1 [1=B,0=S] · klasik: 0=B,1=S)'
                                : 'Index Kunci (mis. 0 atau 0,1,2)'
                            }
                            value={qForm.correctStr}
                            onChange={(e) =>
                              setQForm((f) => ({ ...f, correctStr: e.target.value }))
                            }
                            className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-mono"
                          />
                          <input
                            type="text"
                            placeholder="Pembahasan Lengkap"
                            value={qForm.explanation}
                            onChange={(e) =>
                              setQForm((f) => ({ ...f, explanation: e.target.value }))
                            }
                            className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#2563EB] text-white font-bold text-xs"
                        >
                          {editingQuestionId ? 'Simpan Perubahan Soal' : 'Tambahkan Butir Soal'}
                        </button>
                      </form>
                    </div>

                    {/* Questions List (Selectable · Editable · Deletable) */}
                    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            aria-label="Pilih semua soal"
                            checked={
                              selectedPkg.questions.length > 0 &&
                              selectedPkg.questions.every((q) => selectedQuestionIds.includes(q.id))
                            }
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedQuestionIds(selectedPkg.questions.map((q) => q.id));
                              } else {
                                setSelectedQuestionIds([]);
                              }
                            }}
                            className="w-4 h-4 accent-[#2563EB]"
                          />
                          <h4 className="font-bold text-sm">
                            Daftar Soal pada {selectedPkg.code} ({selectedPkg.questions.length})
                          </h4>
                        </div>
                        {selectedQuestionIds.length > 0 && (
                          <button
                            type="button"
                            onClick={handleBulkDeleteQuestions}
                            className="text-xs font-bold text-red-700 underline"
                          >
                            Hapus Terpilih ({selectedQuestionIds.length})
                          </button>
                        )}
                      </div>

                      {selectedPkg.questions.map((q, idx) => {
                        const checked = selectedQuestionIds.includes(q.id);
                        const editing = editingQuestionId === q.id;
                        return (
                          <div
                            key={q.id}
                            className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                              editing
                                ? 'bg-[#EFF6FF]/70 border-[#93C5FD]'
                                : checked
                                ? 'bg-[#F1F5F9]/60 border-[#CBD5E1]'
                                : 'bg-white border-[#E2E8F0]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleSelection(
                                    q.id,
                                    selectedQuestionIds,
                                    setSelectedQuestionIds
                                  )
                                }
                                className="w-4 h-4 mt-1 accent-[#2563EB] shrink-0"
                              />
                              <div className="min-w-0 space-y-1">
                                <div className="text-xs font-semibold text-[#B45309]">
                                  #{idx + 1} · {q.type} · {q.cognitiveLevel} · {q.topic}
                                </div>
                                <div className="text-sm font-medium text-[#0F172A]">{q.prompt}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => loadQuestionForEdit(q)}
                                className="text-xs font-semibold text-[#0F172A] underline"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  askConfirm({
                                    title: 'Hapus Butir Soal?',
                                    message: `Hapus soal #${idx + 1} dari paket ${selectedPkg.code}?`,
                                    danger: true,
                                    onConfirm: () => {
                                      updateSelectedPkg((pkg) => ({
                                        ...pkg,
                                        questions: pkg.questions.filter((x) => x.id !== q.id),
                                      }));
                                      if (editingQuestionId === q.id) resetQForm();
                                      notify('info', 'Butir soal dihapus.');
                                    },
                                  })
                                }
                                aria-label="Hapus soal"
                                className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* TAB 5: REKAP SISWA (KKM 75 - PILIH · EDIT · HAPUS) */}
          {activeTab === 'rekap' && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold">
                    Rekapitulasi Nilai Peserta (KKM 75)
                  </h2>
                  <p className="text-xs text-[#475569]">
                    Total {filteredResults.length} riwayat ujian terekam · Centang untuk hapus massal atau klik Edit untuk penyesuaian nilai.
                  </p>
                </div>
                <div className="no-print flex flex-wrap items-center gap-2">
                  <input
                    type="search"
                    placeholder="Cari NIS / Nama / Paket..."
                    value={resultSearch}
                    onChange={(e) => setResultSearch(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs w-48"
                  />
                  {selectedResultIds.length > 0 && (
                    <button
                      type="button"
                      onClick={handleBulkDeleteResults}
                      className="px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-semibold"
                    >
                      Hapus Terpilih ({selectedResultIds.length})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => exportResultsExcel('xlsx')}
                    className="px-3 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Excel (.xlsx)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportResultsExcel('csv')}
                    className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold"
                  >
                    CSV (.csv)
                  </button>
                  <button
                    type="button"
                    onClick={exportResultsWord}
                    className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold"
                  >
                    Word (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" /> Cetak / PDF
                  </button>
                  {session.role === 'superadmin' && (
                    <button
                      type="button"
                      onClick={() =>
                        askConfirm({
                          title: 'Hapus Semua Rekap Nilai?',
                          message:
                            'Tindakan ini akan menghapus seluruh riwayat nilai peserta secara permanen dari penyimpanan lokal.',
                          danger: true,
                          confirmLabel: 'Ya, Hapus Semua',
                          onConfirm: () => {
                            onSaveResults([]);
                            setSelectedResultIds([]);
                            notify('info', 'Seluruh rekap nilai berhasil dikosongkan.');
                          },
                        })
                      }
                      className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                    >
                      Hapus Semua
                    </button>
                  )}
                </div>
              </div>

              {/* Inline Edit Result Panel */}
              {editingResult && (
                <form
                  onSubmit={handleSaveEditedResult}
                  className="p-4 rounded-xl bg-[#EFF6FF] border border-[#93C5FD] grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
                >
                  <div className="sm:col-span-2">
                    <div className="text-xs font-bold text-[#0F172A]">
                      Edit Nilai: {editingResult.studentName} ({editingResult.packageCode})
                    </div>
                    <div className="text-[11px] text-[#475569]">
                      NIS {editingResult.nis} · Kelas {editingResult.grade}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Nilai Akhir (0–100)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={editingResult.score}
                      onChange={(e) =>
                        setEditingResult((r) =>
                          r ? { ...r, score: Number(e.target.value) } : null
                        )
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Jumlah Benar</label>
                    <input
                      type="number"
                      min={0}
                      max={editingResult.totalQuestions}
                      value={editingResult.correctCount}
                      onChange={(e) =>
                        setEditingResult((r) =>
                          r
                            ? {
                                ...r,
                                correctCount: Number(e.target.value),
                                wrongCount: Math.max(
                                  0,
                                  r.totalQuestions - Number(e.target.value)
                                ),
                              }
                            : null
                        )
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] font-mono text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 px-3 rounded-lg bg-[#2563EB] text-white text-xs font-bold"
                    >
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingResult(null)}
                      className="py-2 px-3 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[#475569]">
                      <th className="no-print py-2.5 px-2.5">
                        <input
                          type="checkbox"
                          aria-label="Pilih semua rekap"
                          checked={
                            filteredResults.length > 0 &&
                            filteredResults.every((r) => selectedResultIds.includes(r.id))
                          }
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedResultIds(filteredResults.map((r) => r.id));
                            } else {
                              setSelectedResultIds([]);
                            }
                          }}
                          className="w-4 h-4 accent-[#2563EB]"
                        />
                      </th>
                      <th className="py-2.5 px-2.5">NIS</th>
                      <th className="py-2.5 px-2.5">NISN</th>
                      <th className="py-2.5 px-2.5">Nama</th>
                      <th className="py-2.5 px-2.5">Kelas</th>
                      <th className="py-2.5 px-2.5">Paket</th>
                      <th className="py-2.5 px-2.5">Mode Game</th>
                      <th className="py-2.5 px-2.5">Nilai</th>
                      <th className="py-2.5 px-2.5">Status</th>
                      <th className="py-2.5 px-2.5">Waktu Selesai</th>
                      <th className="no-print py-2.5 px-2.5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E9D4]">
                    {filteredResults.length === 0 ? (
                      <tr>
                        <td colSpan={11} className="py-8 text-center text-[#475569]">
                          Belum ada hasil ujian peserta.
                        </td>
                      </tr>
                    ) : (
                      filteredResults.map((r) => (
                        <tr
                          key={r.id}
                          className={
                            selectedResultIds.includes(r.id) ? 'bg-[#F1F5F9]/60' : 'hover:bg-[#F8FAFC]'
                          }
                        >
                          <td className="no-print py-2.5 px-2.5">
                            <input
                              type="checkbox"
                              checked={selectedResultIds.includes(r.id)}
                              onChange={() =>
                                toggleSelection(r.id, selectedResultIds, setSelectedResultIds)
                              }
                              className="w-4 h-4 accent-[#2563EB]"
                            />
                          </td>
                          <td className="py-2.5 px-2.5 font-mono tabular-nums">{r.nis}</td>
                          <td className="py-2.5 px-2.5 font-mono tabular-nums">{r.nisn}</td>
                          <td className="py-2.5 px-2.5 font-semibold">{r.studentName}</td>
                          <td className="py-2.5 px-2.5">{r.grade}</td>
                          <td className="py-2.5 px-2.5 font-mono">{r.packageCode}</td>
                          <td className="py-2.5 px-2.5">{getGameModeLabel(r.gameMode)}</td>
                          <td className="py-2.5 px-2.5 font-mono font-bold tabular-nums">
                            {r.score}
                          </td>
                          <td
                            className={`py-2.5 px-2.5 font-bold ${
                              r.status === 'TUNTAS' ? 'text-emerald-700' : 'text-amber-700'
                            }`}
                          >
                            {r.status}
                          </td>
                          <td className="py-2.5 px-2.5 text-xs tabular-nums">
                            {new Date(r.completedAt).toLocaleString('id-ID')}
                          </td>
                          <td className="no-print py-2.5 px-2.5 text-right space-x-2 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setEditingResult(r)}
                              className="text-xs font-semibold text-[#0F172A] underline"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                askConfirm({
                                  title: 'Hapus Rekap Nilai?',
                                  message: `Hapus hasil ujian ${r.studentName}?`,
                                  danger: true,
                                  onConfirm: () => {
                                    onSaveResults(results.filter((x) => x.id !== r.id));
                                    notify('info', 'Rekap nilai dihapus.');
                                  },
                                })
                              }
                              className="text-xs font-semibold text-red-700 underline"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 6: ANALISIS BUTIR */}
          {activeTab === 'analisis' && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-xl font-bold">Analisis Butir Soal</h2>
                  <select
                    value={analysisPkg?.id || ''}
                    onChange={(e) => setAnalysisPkgId(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code} — {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => exportItemAnalysis('xlsx')}
                    className="px-3 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Ekspor Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => exportItemAnalysis('csv')}
                    className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-semibold"
                  >
                    Ekspor CSV
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[#475569]">
                      <th className="py-2.5 px-3">No</th>
                      <th className="py-2.5 px-3">Topik & Level</th>
                      <th className="py-2.5 px-3">Tipe</th>
                      <th className="py-2.5 px-3">Dijawab</th>
                      <th className="py-2.5 px-3">Benar</th>
                      <th className="py-2.5 px-3">Daya Serap</th>
                      <th className="py-2.5 px-3">Tingkat Kesukaran</th>
                      <th className="py-2.5 px-3 text-right">Kelola</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E9D4]">
                    {itemStats.map((row) => (
                      <tr key={row.q.id}>
                        <td className="py-2.5 px-3 font-mono tabular-nums">{row.no}</td>
                        <td className="py-2.5 px-3">
                          <div className="font-semibold">{row.q.topic}</div>
                          <div className="text-xs text-[#475569]">Level {row.q.cognitiveLevel}</div>
                        </td>
                        <td className="py-2.5 px-3 font-mono">{row.q.type}</td>
                        <td className="py-2.5 px-3 font-mono tabular-nums">{row.answered}</td>
                        <td className="py-2.5 px-3 font-mono tabular-nums">{row.correct}</td>
                        <td className="py-2.5 px-3 font-mono font-bold tabular-nums">{row.pct}%</td>
                        <td className="py-2.5 px-3 font-semibold">{row.category}</td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              if (!analysisPkg) return;
                              setSelectedPkgId(analysisPkg.id);
                              setActiveTab('paket');
                              setTimeout(() => loadQuestionForEdit(row.q), 60);
                            }}
                            className="text-xs font-semibold text-[#0F172A] underline"
                          >
                            Edit Soal
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 7: AKUN GURU & WEBHOOK (SUPER ADMIN ONLY) */}
          {activeTab === 'akun' && session.role === 'superadmin' && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold">
                    {editingAccountId ? 'Edit Akun Guru' : 'Manajemen Akun Guru'}
                  </h2>
                  {editingAccountId && (
                    <button
                      type="button"
                      onClick={resetTeacherForm}
                      className="text-xs font-semibold text-[#475569] underline"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>

                <form onSubmit={handleSaveTeacher} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Nama Lengkap Guru"
                    value={teacherForm.fullName}
                    onChange={(e) => setTeacherForm((f) => ({ ...f, fullName: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Username Login"
                      value={teacherForm.username}
                      onChange={(e) => setTeacherForm((f) => ({ ...f, username: e.target.value }))}
                      className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                    />
                    <input
                      type="password"
                      placeholder={
                        editingAccountId ? 'Kata Sandi Baru (opsional)' : 'Kata Sandi'
                      }
                      value={teacherForm.password}
                      onChange={(e) => setTeacherForm((f) => ({ ...f, password: e.target.value }))}
                      className="px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold"
                  >
                    {editingAccountId ? 'Simpan Perubahan Akun' : 'Tambah Akun Guru'}
                  </button>
                </form>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Daftar Akun ({accounts.length})</span>
                    {selectedAccountIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          askConfirm({
                            title: `Hapus ${selectedAccountIds.length} Akun Terpilih?`,
                            message: 'Akun guru yang dicentang akan dihapus.',
                            danger: true,
                            onConfirm: () => {
                              onSaveAccounts(
                                accounts.filter(
                                  (a) =>
                                    a.role === 'superadmin' || !selectedAccountIds.includes(a.id)
                                )
                              );
                              setSelectedAccountIds([]);
                              notify('info', 'Akun terpilih dihapus.');
                            },
                          })
                        }
                        className="text-xs font-bold text-red-700 underline"
                      >
                        Hapus Terpilih ({selectedAccountIds.length})
                      </button>
                    )}
                  </div>
                  {accounts.map((acc) => (
                    <div
                      key={acc.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                        editingAccountId === acc.id
                          ? 'bg-[#EFF6FF]/70 border-[#93C5FD]'
                          : 'bg-white border-[#E2E8F0]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {acc.role !== 'superadmin' ? (
                          <input
                            type="checkbox"
                            checked={selectedAccountIds.includes(acc.id)}
                            onChange={() =>
                              toggleSelection(acc.id, selectedAccountIds, setSelectedAccountIds)
                            }
                            className="w-4 h-4 accent-[#2563EB]"
                          />
                        ) : (
                          <CheckSquare className="w-4 h-4 text-[#0F172A]/40" />
                        )}
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">{acc.fullName}</div>
                          <div className="text-xs text-[#475569] font-mono">
                            @{acc.username} · {acc.role}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingAccountId(acc.id);
                            setTeacherForm({
                              username: acc.username,
                              fullName: acc.fullName,
                              password: '',
                            });
                          }}
                          className="text-xs font-semibold text-[#0F172A] underline"
                        >
                          Edit
                        </button>
                        {acc.role !== 'superadmin' && (
                          <button
                            type="button"
                            onClick={() =>
                              askConfirm({
                                title: 'Hapus Akun Guru?',
                                message: `Hapus akun @${acc.username}?`,
                                danger: true,
                                onConfirm: () => {
                                  onSaveAccounts(accounts.filter((x) => x.id !== acc.id));
                                  if (editingAccountId === acc.id) resetTeacherForm();
                                  notify('info', 'Akun guru dihapus.');
                                },
                              })
                            }
                            aria-label="Hapus akun guru"
                            className="p-1.5 text-red-700 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-xl font-bold">Webhook Google Sheets</h2>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Tempelkan URL Web App Google Apps Script Anda agar setiap hasil ujian siswa otomatis dikirimkan ke Google Sheets secara real-time.
                </p>
                <input
                  type="url"
                  placeholder="https://script.google.com/macros/s/.../exec"
                  value={webhookInput}
                  onChange={(e) => setWebhookInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#CBD5E1] text-sm font-mono"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSaveWebhook}
                    className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs"
                  >
                    Simpan Webhook
                  </button>
                  <button
                    type="button"
                    onClick={handleTestWebhook}
                    className="px-4 py-2.5 rounded-xl bg-[#2563EB] text-white font-semibold text-xs inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Uji Koneksi Webhook
                  </button>
                </div>

                {/* Sinkron Cloud Aktif (Draf & Deploy) + Review firestore.rules */}
                <div className="pt-5 mt-5 border-t border-[#E2E8F0] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold flex items-center gap-2">
                      <Cloud className="w-5 h-5 text-[#2563EB]" />
                      Sinkron Cloud Database (Draf &amp; Deploy)
                    </h3>
                    <span className="text-[11px] font-mono text-[#475569]">
                      Draf r{cloudSyncState.draftRevision} · Deploy r{cloudSyncState.deployedRevision}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-semibold text-[#0F172A]">
                          {cloudAuthEmail
                            ? `Terhubung Google Admin: ${cloudAuthEmail}`
                            : 'Akun Google Admin belum terhubung ke server Cloud'}
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          {cloudSyncState.status === 'syncing'
                            ? 'Menyinkronkan Database...'
                            : cloudSyncState.lastSyncedAt
                            ? `Terakhir tersinkron: ${new Date(
                                cloudSyncState.lastSyncedAt
                              ).toLocaleString('id-ID')}`
                            : cloudSyncState.message}
                        </div>
                      </div>
                      {cloudAuthEmail ? (
                        <button
                          type="button"
                          onClick={onDisconnectCloudAuth}
                          className="px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold text-[#475569] hover:text-red-600"
                        >
                          Putus Koneksi
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onConnectCloudAuth}
                          className="px-3 py-1.5 rounded-lg bg-white border border-[#2563EB] text-xs font-bold text-[#1D4ED8] hover:bg-[#EFF6FF]"
                        >
                          Hubungkan Google Auth
                        </button>
                      )}
                    </div>

                    {cloudSyncState.status === 'error' && (
                      <div className="mt-2 p-2.5 rounded-lg bg-red-50 border border-red-200 text-[11px] text-red-900 space-y-1.5">
                        <div className="font-semibold">{cloudSyncState.message}</div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono bg-white px-2 py-0.5 rounded border border-red-200">
                            {typeof window !== 'undefined' ? window.location.hostname : ''}
                          </span>
                          <a
                            href={`https://console.firebase.google.com/project/${FIREBASE_CONSOLE_INFO.projectId}/authentication/settings`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#1D4ED8] underline"
                          >
                            Buka Firebase Authorized Domains →
                          </a>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={cloudSyncState.status === 'syncing'}
                      onClick={() => onTriggerCloudSync('draft_and_deploy')}
                      className="px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors disabled:opacity-70"
                    >
                      <RefreshCw
                        className={`w-4 h-4 ${
                          cloudSyncState.status === 'syncing' ? 'animate-spin' : ''
                        }`}
                      />
                      {cloudSyncState.status === 'syncing'
                        ? 'Menyinkronkan Database...'
                        : 'Sinkron Cloud Aktif (Draf & Deploy)'}
                    </button>
                    <button
                      type="button"
                      disabled={cloudSyncState.status === 'syncing'}
                      onClick={() => onTriggerCloudSync('draft_only')}
                      className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors disabled:opacity-70"
                    >
                      Simpan Draf Saja
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong>Keamanan Produksi:</strong> Data pribadi siswa, hasil nilai, dan akun guru dilindungi oleh aturan <code>firestore.rules</code> khusus admin terverifikasi. Mohon tinjau kembali isi <code>firestore.rules</code> dan daftar admin sebelum membagikan aplikasi secara luas.
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* POPUP MODAL TAMBAH / EDIT DATA SISWA */}
      {studentModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeStudentModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-modal-title"
            className="bg-white border border-[#E2E8F0] rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
          >
            <div className="px-5 sm:px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <StudentAvatar
                  name={stuForm.name || 'Siswa'}
                  foto={stuForm.foto}
                  className="w-10 h-10 rounded-full border border-[#DBEAFE] shrink-0"
                  textClassName="text-xs"
                />
                <div className="min-w-0">
                  <h2
                    id="student-modal-title"
                    className="font-display text-lg font-bold text-[#0F172A] truncate"
                  >
                    {editingStudentId ? 'Edit Data Lengkap Siswa' : 'Tambah Data Siswa Baru'}
                  </h2>
                  <p className="text-xs text-[#64748B] truncate">
                    {editingStudentId
                      ? `Perbarui data profil, kelas, dan foto untuk ${stuForm.name || 'peserta didik'}.`
                      : 'Lengkapi NIS, NISN, identitas, dan foto siswa baru.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeStudentModal}
                aria-label="Tutup formulir siswa"
                className="p-2 rounded-full bg-white hover:bg-[#EFF6FF] border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="flex flex-col flex-1 min-h-0">
              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">NIS *</label>
                    <input
                      type="text"
                      placeholder="Contoh: 240101"
                      value={stuForm.nis}
                      onChange={(e) => setStuForm((f) => ({ ...f, nis: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">NISN *</label>
                    <input
                      type="text"
                      placeholder="Contoh: 0081001001"
                      value={stuForm.nisn}
                      onChange={(e) => setStuForm((f) => ({ ...f, nisn: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      placeholder="Nama lengkap sesuai ijazah"
                      value={stuForm.name}
                      onChange={(e) => setStuForm((f) => ({ ...f, name: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Kelas (Jenjang & Rombel)
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: X-A / XI-IPA-1"
                      value={stuForm.className}
                      onChange={(e) => {
                        const val = e.target.value;
                        setStuForm((f) => ({
                          ...f,
                          className: val,
                          grade: parseGradeFromKelas(val),
                        }));
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">No Absen</label>
                    <input
                      type="text"
                      placeholder="01"
                      value={stuForm.absentNo}
                      onChange={(e) => setStuForm((f) => ({ ...f, absentNo: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Tempat Lahir
                    </label>
                    <input
                      type="text"
                      placeholder="Kota/Kabupaten"
                      value={stuForm.tempatLahir}
                      onChange={(e) => setStuForm((f) => ({ ...f, tempatLahir: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Tanggal Lahir
                    </label>
                    <input
                      type="date"
                      value={stuForm.tanggalLahir}
                      onChange={(e) => setStuForm((f) => ({ ...f, tanggalLahir: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                    {editingStudentId &&
                      !stuForm.tanggalLahir &&
                      (() => {
                        const orig = students.find((x) => x.id === editingStudentId)?.tanggalLahir;
                        return orig ? (
                          <p className="mt-1 text-[11px] text-amber-700">
                            Tersimpan: {orig}
                          </p>
                        ) : null;
                      })()}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="nama@siswa.sch.id"
                      value={stuForm.email}
                      onChange={(e) => setStuForm((f) => ({ ...f, email: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">NO_HP</label>
                    <input
                      type="text"
                      placeholder="08xxxxxxxxxx"
                      value={stuForm.noHp}
                      onChange={(e) => setStuForm((f) => ({ ...f, noHp: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      JENIS_KELAMIN
                    </label>
                    <select
                      value={stuForm.jenisKelamin}
                      onChange={(e) => setStuForm((f) => ({ ...f, jenisKelamin: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    >
                      <option value="L">L (Laki-laki)</option>
                      <option value="P">P (Perempuan)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">Status</label>
                    <select
                      value={stuForm.status}
                      onChange={(e) => setStuForm((f) => ({ ...f, status: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Nonaktif">Nonaktif</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#475569] mb-1">ALAMAT</label>
                    <input
                      type="text"
                      placeholder="Alamat lengkap tempat tinggal siswa"
                      value={stuForm.alamat}
                      onChange={(e) => setStuForm((f) => ({ ...f, alamat: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Wali Kelas
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Wali Kelas"
                      value={stuForm.waliKelas}
                      onChange={(e) => setStuForm((f) => ({ ...f, waliKelas: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">Guru BK</label>
                    <input
                      type="text"
                      placeholder="Nama Guru BK"
                      value={stuForm.guruBk}
                      onChange={(e) => setStuForm((f) => ({ ...f, guruBk: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Tahun Ajaran
                    </label>
                    <input
                      type="text"
                      placeholder="2026/2027"
                      value={stuForm.tahunAjaran}
                      onChange={(e) => setStuForm((f) => ({ ...f, tahunAjaran: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm font-mono focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Foto (URL / Google Drive atau Unggah Gambar)
                    </label>
                    <div className="flex items-center gap-2.5">
                      <StudentAvatar
                        name={stuForm.name || 'Siswa'}
                        foto={stuForm.foto}
                        className="w-9 h-9 rounded-full border border-[#CBD5E1] shrink-0"
                        textClassName="text-xs"
                      />
                      <input
                        type="text"
                        placeholder="https://... (atau link Google Drive) / unggah foto"
                        value={stuForm.foto}
                        onChange={(e) => setStuForm((f) => ({ ...f, foto: e.target.value }))}
                        className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#2563EB]"
                      />
                      <label className="px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:bg-[#EFF6FF] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0">
                        Pilih Foto
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleStudentPhotoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={closeStudentModal}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] text-xs font-semibold transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs shadow-xs transition-colors"
                >
                  {editingStudentId ? 'Simpan Perubahan' : 'Tambah Siswa'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
