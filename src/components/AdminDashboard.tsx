import React, { useEffect, useRef, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckSquare,
  Clock,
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
  Send,
  Settings,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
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
  TargetClass,
  TeacherAccount,
} from '../types';
import {
  escapeHtml,
  formatClockHHMMSS,
  getGameModeLabel,
  isWithinSchedule,
  sanitizeUrl,
  simpleHash,
} from '../utils/security';
import { StudentAvatar } from './StudentAvatar';
import { ConfirmState, ToastType } from './ToastConfirm';

interface AdminDashboardProps {
  session: ActiveAdminSession;
  students: Student[];
  materials: MaterialItem[];
  glossary: GlossaryCard[];
  packages: QuestionPackage[];
  settings: ExamSettings;
  results: ExamResult[];
  accounts: TeacherAccount[];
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
  const [nowClock, setNowClock] = useState(() => new Date());
  const topFormRef = useRef<HTMLDivElement | null>(null);

  // Tab 1 state
  const [draftSettings, setDraftSettings] = useState<ExamSettings>(settings);

  // Tab 2 state (Students - Select / Edit / Delete)
  const [studentFilter, setStudentFilter] = useState<TargetClass>('Semua');
  const [studentSearch, setStudentSearch] = useState('');
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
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
  const [pkgMetaForm, setPkgMetaForm] = useState({ code: '', title: '' });
  const [newPkgForm, setNewPkgForm] = useState({
    code: '',
    title: '',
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

  const schedulePreview = isWithinSchedule(draftSettings, nowClock);
  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];

  const scrollToEditor = () => {
    topFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // --- TAB 1 HANDLERS ---
  const handleSaveSettings = () => {
    const clampedDuration = Math.max(1, Math.min(300, Number(draftSettings.durationMinutes) || 45));
    const next = { ...draftSettings, durationMinutes: clampedDuration };
    onSaveSettings(next);
    notify('success', 'Pengaturan waktu & mode game ujian berhasil disimpan.');
  };

  // --- TAB 2 HANDLERS (STUDENTS) ---
  const parseGradeFromKelas = (raw: string): GradeLevel => {
    const upper = raw.trim().toUpperCase();
    if (upper.startsWith('XII') || upper.includes('12')) return 'XII';
    if (upper.startsWith('XI') || upper.includes('11')) return 'XI';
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
      tanggalLahir: s.tanggalLahir || '',
      email: s.email || '',
      foto: s.foto || '',
      alamat: s.alamat || '',
      noHp: s.noHp || '',
      jenisKelamin: s.jenisKelamin || 'L',
      status: s.status || 'Aktif',
      waliKelas: s.waliKelas || '',
      guruBk: s.guruBk || '',
      tahunAjaran: s.tahunAjaran || '2026/2027',
    });
    scrollToEditor();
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

    const payload = {
      nis: stuForm.nis.trim(),
      nisn: stuForm.nisn.trim(),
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
      status: stuForm.status.trim() || 'Aktif',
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
      const pick = (r: Record<string, unknown>, keys: string[]): string => {
        for (const k of keys) {
          if (r[k] !== undefined && r[k] !== null && String(r[k]).trim() !== '') {
            return String(r[k]).trim();
          }
        }
        return '';
      };

      const imported: Student[] = rows
        .map((r, idx) => {
          const kelasRaw = pick(r, ['Kelas', 'kelas', 'KELAS']) || 'X';
          const grade = parseGradeFromKelas(kelasRaw);
          return {
            id: `stu-imp-${Date.now()}-${idx}`,
            nis: pick(r, ['NIS', 'nis']),
            nisn: pick(r, ['NISN', 'nisn']),
            name: pick(r, ['Nama', 'nama', 'NAMA', 'Nama Lengkap', 'NamaLengkap']),
            grade,
            className: kelasRaw,
            absentNo:
              pick(r, ['No Absen', 'NoAbsen', 'NO_ABSEN', 'Absen', 'absen']) ||
              String(idx + 1),
            tempatLahir: pick(r, ['Tempat Lahir', 'TempatLahir', 'TEMPAT_LAHIR']),
            tanggalLahir: pick(r, ['Tanggal Lahir', 'TanggalLahir', 'TANGGAL_LAHIR']),
            email: pick(r, ['Email', 'email', 'EMAIL']),
            foto: sanitizeUrl(pick(r, ['Foto', 'foto', 'FOTO'])),
            alamat: pick(r, ['ALAMAT', 'Alamat', 'alamat']),
            noHp: pick(r, ['NO_HP', 'No HP', 'NoHP', 'HP']),
            jenisKelamin: pick(r, ['JENIS_KELAMIN', 'Jenis Kelamin', 'JK']) || 'L',
            status: pick(r, ['Status', 'status', 'STATUS']) || 'Aktif',
            waliKelas: pick(r, ['Wali Kelas', 'WaliKelas', 'WALI_KELAS']),
            guruBk: pick(r, ['Guru BK', 'GuruBK', 'GURU_BK']),
            tahunAjaran: pick(r, ['Tahun Ajaran', 'TahunAjaran', 'TAHUN_AJARAN']) || '2026/2027',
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
    setNewPkgForm({ code: '', title: '', targetGrade: 'Semua' });
    notify('success', `Paket "${created.code}" berhasil dibuat.`);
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

  const filteredStudents = students.filter((s) => {
    const matchGrade = studentFilter === 'Semua' || s.grade === studentFilter;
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

  const activeStudentsCount = students.filter((s) => (s.status || 'Aktif') === 'Aktif').length;
  const tuntasCount = results.filter((r) => r.status === 'TUNTAS').length;
  const tuntasRate = results.length > 0 ? Math.round((tuntasCount / results.length) * 100) : 0;
  const totalQuestionsCount = packages.reduce((acc, p) => acc + p.questions.length, 0);

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number;
    superOnly?: boolean;
  }[] = [
    { id: 'ringkasan', label: 'Ringkasan', icon: Home },
    { id: 'siswa', label: 'Database Siswa', icon: Users, badge: students.length },
    { id: 'paket', label: 'Multi-Paket Soal', icon: FileSpreadsheet, badge: packages.length },
    { id: 'materi', label: 'Materi & Ringkasan', icon: BookOpen, badge: materials.length },
    { id: 'rekap', label: 'Rekap Nilai', icon: BarChart3, badge: results.length },
    { id: 'analisis', label: 'Analisis Butir', icon: Settings },
    { id: 'waktu', label: 'Waktu & Mode Game', icon: Clock },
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

  return (
    <div className="min-h-screen bg-[#FDF6E3] text-[#1B4332] flex">
      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#0D2118]/60 lg:hidden"
        />
      )}

      {/* Left Navigation Sidebar */}
      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#1B4332] text-[#FDF6E3] flex flex-col justify-between shrink-0 transition-transform duration-200 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 space-y-6 overflow-y-auto">
          {/* Sidebar Brand */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#F59E0B] text-[#1B4332] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </span>
              <div>
                <div className="font-display font-bold text-lg leading-none">NusaQuest</div>
                <div className="text-[11px] text-[#FDE68A] mt-0.5">Panel Pengelola TKA</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg bg-white/10"
              aria-label="Tutup menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navItems
              .filter((t) => !t.superOnly || session.role === 'superadmin')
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
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition-colors ${
                      active
                        ? 'bg-[#FDF6E3] text-[#1B4332] shadow-xs'
                        : 'text-[#FDF6E3]/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && (
                      <span
                        className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md tabular-nums ${
                          active
                            ? 'bg-[#1B4332]/10 text-[#1B4332]'
                            : 'bg-white/10 text-[#FDE68A]'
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

        {/* Bottom System & Profile Card */}
        <div className="p-4 border-t border-white/15 space-y-3 bg-[#143627]">
          <div className="p-3 rounded-xl bg-white/10 space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-[#FDF6E3]/75">
              <span>Gerbang Ujian</span>
              <span
                className={`font-bold ${
                  schedulePreview.allowed ? 'text-emerald-300' : 'text-red-300'
                }`}
              >
                {schedulePreview.allowed ? 'TERBUKA' : 'TERKUNCI'}
              </span>
            </div>
            <div className="font-mono font-bold text-sm tabular-nums text-[#FDE68A]">
              {formatClockHHMMSS(nowClock)}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 px-1">
            <div className="min-w-0">
              <div className="text-xs font-bold truncate">{session.fullName}</div>
              <div className="text-[11px] text-[#FDF6E3]/70">
                {session.role === 'superadmin' ? 'Super Admin' : 'Guru Pengampu'}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={onBackHome}
                title="Kembali ke Beranda"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#FDF6E3]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onLogout}
                title="Keluar Sesi"
                className="p-2 rounded-lg bg-white/10 hover:bg-red-500/80 text-[#FDF6E3]"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Workspace Header */}
        <header className="no-print sticky top-0 z-30 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-[#E5DEC9] px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Buka menu navigasi admin"
              className="lg:hidden p-2 rounded-xl border border-[#D8CEB4] bg-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="text-xs font-medium text-[#40594D]">{todayFormatted}</div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#1B4332]">
                Halo, {session.fullName.split(' ')[0]} ·{' '}
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('siswa');
                resetStuForm();
                setTimeout(scrollToEditor, 80);
              }}
              className="px-4 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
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
              className="px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> Tambah Soal
            </button>
          </div>
        </header>

        <main ref={topFormRef} className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* TAB 0: RINGKASAN OVERVIEW */}
          {activeTab === 'ringkasan' && (
            <div className="space-y-6">
              {/* Top Quick Action / Approval-style Summary */}
              <section className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-bold">
                      Pusat Kendali Cepat Data & Ujian
                    </h2>
                    <p className="text-xs text-[#40594D]">
                      Klik salah satu data di bawah untuk langsung memilih, mengedit, atau menghapus.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('siswa')}
                    className="text-xs font-semibold text-[#1B4332] underline"
                  >
                    Lihat semua peserta →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {students.slice(0, 3).map((s) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm truncate">{s.name}</div>
                        <div className="text-xs text-[#40594D] font-mono">
                          {s.nis} · {s.className || s.grade}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('siswa');
                            setTimeout(() => loadStudentForEdit(s), 60);
                          }}
                          title="Pilih & Edit Siswa"
                          className="p-2 rounded-lg bg-white border border-[#D8CEB4] hover:border-[#1B4332] text-[#1B4332]"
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
                                notify('info', 'Siswa dihapus.');
                              },
                            })
                          }
                          title="Hapus Siswa"
                          className="p-2 rounded-lg bg-white border border-red-200 hover:bg-red-50 text-red-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Main 2-column Bento Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left 8 cols: KPI Feature Cards + Progress Bars */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#1B4332] text-[#FDF6E3] rounded-2xl p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#FDE68A]">
                          Peserta Aktif
                        </span>
                        <Users className="w-5 h-5 text-[#F59E0B]" />
                      </div>
                      <div className="font-display text-4xl font-bold tabular-nums">
                        {activeStudentsCount}{' '}
                        <span className="text-sm font-sans font-normal text-[#FDF6E3]/75">
                          / {students.length} Terdaftar
                        </span>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveTab('siswa')}
                          className="px-3.5 py-2 rounded-xl bg-[#FDF6E3] text-[#1B4332] text-xs font-bold"
                        >
                          Kelola & Edit Siswa
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#2D6A4F] text-[#FDF6E3] rounded-2xl p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#FDE68A]">
                          Bank Soal HOTS
                        </span>
                        <FileSpreadsheet className="w-5 h-5 text-[#F59E0B]" />
                      </div>
                      <div className="font-display text-4xl font-bold tabular-nums">
                        {totalQuestionsCount}{' '}
                        <span className="text-sm font-sans font-normal text-[#FDF6E3]/75">
                          Butir ({packages.filter((p) => p.active).length} Paket Aktif)
                        </span>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setActiveTab('paket')}
                          className="px-3.5 py-2 rounded-xl bg-[#F59E0B] text-[#1B4332] text-xs font-bold"
                        >
                          Edit Paket & Soal
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Progress / Ketuntasan & Uji Game */}
                  <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-bold">
                        Progres Ketuntasan & Kesiapan Arena
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('rekap')}
                        className="text-xs font-semibold underline text-[#1B4332]"
                      >
                        Kelola Rekap →
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>Tingkat Ketuntasan (KKM 75)</span>
                          <span className="font-mono tabular-nums">{tuntasRate}%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[#E5DEC9] overflow-hidden">
                          <div
                            className="h-full bg-[#1B4332] rounded-full"
                            style={{ width: `${tuntasRate}%` }}
                          />
                        </div>
                        <div className="text-[11px] text-[#40594D]">
                          {tuntasCount} tuntas dari {results.length} riwayat ujian
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>Materi & Kartu Ringkasan</span>
                          <span className="font-mono tabular-nums">
                            {materials.length + glossary.length} Item
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setActiveTab('materi')}
                            className="px-2.5 py-1 rounded-lg bg-white border border-[#D8CEB4] text-[11px] font-semibold"
                          >
                            Edit Materi ({materials.length})
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab('materi')}
                            className="px-2.5 py-1 rounded-lg bg-white border border-[#D8CEB4] text-[11px] font-semibold"
                          >
                            Edit Ringkasan ({glossary.length})
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 4 cols: Aktivitas & Uji Cepat Game */}
                <div className="lg:col-span-4 bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-bold">Aktivitas Ujian Terbaru</h3>
                    {results.length === 0 ? (
                      <p className="text-xs text-[#40594D]">Belum ada aktivitas ujian tercatat.</p>
                    ) : (
                      <div className="space-y-2.5">
                        {results.slice(0, 4).map((r) => (
                          <div
                            key={r.id}
                            className="p-3 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-xs truncate">
                                {r.studentName}
                              </div>
                              <div className="text-[11px] text-[#40594D]">
                                {r.packageCode} · {r.status}
                              </div>
                            </div>
                            <span className="font-mono font-bold text-sm tabular-nums text-[#1B4332]">
                              {r.score}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#E5DEC9] space-y-2">
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <Gamepad2 className="w-4 h-4 text-[#D97706]" />
                      Uji Arena Permainan
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => onTestGame('platformer')}
                        className="py-2 px-2 rounded-lg bg-[#FDF6E3] hover:bg-[#F59E0B]/25 border border-[#D8CEB4] text-[11px] font-semibold"
                      >
                        Platformer
                      </button>
                      <button
                        type="button"
                        onClick={() => onTestGame('slingshot')}
                        className="py-2 px-2 rounded-lg bg-[#FDF6E3] hover:bg-[#F59E0B]/25 border border-[#D8CEB4] text-[11px] font-semibold"
                      >
                        Ketapel
                      </button>
                      <button
                        type="button"
                        onClick={() => onTestGame('defense')}
                        className="py-2 px-2 rounded-lg bg-[#FDF6E3] hover:bg-[#F59E0B]/25 border border-[#D8CEB4] text-[11px] font-semibold"
                      >
                        Benteng
                      </button>
                      <button
                        type="button"
                        onClick={() => onTestGame('direct')}
                        className="py-2 px-2 rounded-lg bg-[#F0FDF4] hover:bg-[#D1FAE5] border border-[#86EFAC] text-[#14532D] text-[11px] font-semibold"
                      >
                        Tanpa Game
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 1: PENGATURAN WAKTU & MODE GAME */}
          {activeTab === 'waktu' && (
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-6">
                <h2 className="font-display text-xl font-bold">
                  Pengaturan Waktu & Kebijakan Mode Game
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
                      className="w-28 px-3.5 py-2 rounded-xl bg-white border border-[#D8CEB4] font-mono text-sm font-bold"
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
                            ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                            : 'bg-white border-[#D8CEB4] hover:bg-[#FDF6E3]'
                        }`}
                      >
                        {m}m
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5DEC9] space-y-4">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draftSettings.scheduleEnabled}
                      onChange={(e) =>
                        setDraftSettings((s) => ({ ...s, scheduleEnabled: e.target.checked }))
                      }
                      className="w-4 h-4 accent-[#1B4332]"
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
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] font-mono text-sm"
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
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] font-mono text-sm"
                        />
                      </div>
                      <label className="sm:col-span-2 flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draftSettings.hardCutoff}
                          onChange={(e) =>
                            setDraftSettings((s) => ({ ...s, hardCutoff: e.target.checked }))
                          }
                          className="w-4 h-4 accent-[#1B4332]"
                        />
                        <span className="text-xs font-medium text-[#40594D]">
                          Hard Cutoff Otomatis (kumpulkan ujian seketika saat melewati Jam Akhir)
                        </span>
                      </label>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#E5DEC9] space-y-3">
                  <div className="text-sm font-semibold">Kebijakan Pemilihan Game Siswa</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDraftSettings((s) => ({ ...s, gamePolicy: 'free' }))}
                      className={`p-4 rounded-xl border text-left transition-colors ${
                        draftSettings.gamePolicy === 'free'
                          ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                          : 'bg-white border-[#D8CEB4]'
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
                          ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                          : 'bg-white border-[#D8CEB4]'
                      }`}
                    >
                      <div className="font-bold text-sm">Kunci Sesuai Jenjang Kelas</div>
                      <div className="text-xs opacity-80 mt-1">
                        Kelas X: Platformer · Kelas XI: Ketapel · Kelas XII: Benteng.
                      </div>
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    className="px-6 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm"
                  >
                    Simpan Pengaturan Ujian
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-[#1B4332] text-[#FDF6E3] rounded-2xl p-6 space-y-4">
                  <div className="text-xs text-[#FDE68A] font-semibold">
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

                <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <Gamepad2 className="w-4 h-4 text-[#D97706]" />
                    Uji Langsung Arena Permainan
                  </div>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => onTestGame('platformer')}
                      className="w-full py-2 px-3 rounded-xl bg-[#FDF6E3] hover:bg-[#F59E0B]/20 border border-[#D8CEB4] text-xs font-semibold text-left"
                    >
                      Uji Mode 1 — Ekspedisi Rimba (Platformer)
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('slingshot')}
                      className="w-full py-2 px-3 rounded-xl bg-[#FDF6E3] hover:bg-[#F59E0B]/20 border border-[#D8CEB4] text-xs font-semibold text-left"
                    >
                      Uji Mode 2 — Ketapel Prasasti (Slingshot)
                    </button>
                    <button
                      type="button"
                      onClick={() => onTestGame('defense')}
                      className="w-full py-2 px-3 rounded-xl bg-[#FDF6E3] hover:bg-[#F59E0B]/20 border border-[#D8CEB4] text-xs font-semibold text-left"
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
              <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-bold">
                      {editingStudentId ? 'Edit Data Lengkap Siswa' : 'Input Data Siswa Baru'}
                    </h2>
                    <p className="text-xs text-[#40594D] mt-0.5">
                      Klik baris siswa di tabel atau tombol Edit untuk menyunting data yang ada.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadStudentTemplate}
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] hover:bg-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Template Excel
                    </button>
                    <button
                      type="button"
                      onClick={handleExportStudentsExcel}
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] hover:bg-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Ekspor Excel
                    </button>
                    <label className="px-3 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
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

                <form onSubmit={handleSaveStudent} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">NIS *</label>
                      <input
                        type="text"
                        placeholder="Contoh: 240101"
                        value={stuForm.nis}
                        onChange={(e) => setStuForm((f) => ({ ...f, nis: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">NISN *</label>
                      <input
                        type="text"
                        placeholder="Contoh: 0081001001"
                        value={stuForm.nisn}
                        onChange={(e) => setStuForm((f) => ({ ...f, nisn: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm font-mono"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        placeholder="Nama lengkap sesuai ijazah"
                        value={stuForm.name}
                        onChange={(e) => setStuForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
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
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">No Absen</label>
                      <input
                        type="text"
                        placeholder="01"
                        value={stuForm.absentNo}
                        onChange={(e) => setStuForm((f) => ({ ...f, absentNo: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
                        Tempat Lahir
                      </label>
                      <input
                        type="text"
                        placeholder="Kota/Kabupaten"
                        value={stuForm.tempatLahir}
                        onChange={(e) => setStuForm((f) => ({ ...f, tempatLahir: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
                        Tanggal Lahir
                      </label>
                      <input
                        type="date"
                        value={stuForm.tanggalLahir}
                        onChange={(e) => setStuForm((f) => ({ ...f, tanggalLahir: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">Email</label>
                      <input
                        type="email"
                        placeholder="nama@siswa.sch.id"
                        value={stuForm.email}
                        onChange={(e) => setStuForm((f) => ({ ...f, email: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">NO_HP</label>
                      <input
                        type="text"
                        placeholder="08xxxxxxxxxx"
                        value={stuForm.noHp}
                        onChange={(e) => setStuForm((f) => ({ ...f, noHp: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
                        JENIS_KELAMIN
                      </label>
                      <select
                        value={stuForm.jenisKelamin}
                        onChange={(e) => setStuForm((f) => ({ ...f, jenisKelamin: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      >
                        <option value="L">L (Laki-laki)</option>
                        <option value="P">P (Perempuan)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">Status</label>
                      <select
                        value={stuForm.status}
                        onChange={(e) => setStuForm((f) => ({ ...f, status: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      >
                        <option value="Aktif">Aktif</option>
                        <option value="Nonaktif">Nonaktif</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">ALAMAT</label>
                      <input
                        type="text"
                        placeholder="Alamat lengkap tempat tinggal siswa"
                        value={stuForm.alamat}
                        onChange={(e) => setStuForm((f) => ({ ...f, alamat: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
                        Wali Kelas
                      </label>
                      <input
                        type="text"
                        placeholder="Nama Wali Kelas"
                        value={stuForm.waliKelas}
                        onChange={(e) => setStuForm((f) => ({ ...f, waliKelas: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">Guru BK</label>
                      <input
                        type="text"
                        placeholder="Nama Guru BK"
                        value={stuForm.guruBk}
                        onChange={(e) => setStuForm((f) => ({ ...f, guruBk: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
                        Tahun Ajaran
                      </label>
                      <input
                        type="text"
                        placeholder="2026/2027"
                        value={stuForm.tahunAjaran}
                        onChange={(e) => setStuForm((f) => ({ ...f, tahunAjaran: e.target.value }))}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm font-mono"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#40594D] mb-1">
                        Foto (URL / Google Drive atau Unggah Gambar)
                      </label>
                      <div className="flex items-center gap-2">
                        <StudentAvatar
                          name={stuForm.name || 'Siswa'}
                          foto={stuForm.foto}
                          className="w-9 h-9 rounded-full border border-[#D8CEB4]"
                          textClassName="text-xs"
                        />
                        <input
                          type="text"
                          placeholder="https://... (atau link Google Drive) / unggah foto"
                          value={stuForm.foto}
                          onChange={(e) => setStuForm((f) => ({ ...f, foto: e.target.value }))}
                          className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                        />
                        <label className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] hover:bg-[#FDF6E3] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0">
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
                    <div className="flex items-end gap-2">
                      <button
                        type="submit"
                        className="flex-1 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs whitespace-nowrap"
                      >
                        {editingStudentId ? 'Simpan Perubahan' : 'Tambah Siswa'}
                      </button>
                      {editingStudentId && (
                        <button
                          type="button"
                          onClick={resetStuForm}
                          className="px-3 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold"
                        >
                          Batal
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </div>

              <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-bold text-base">
                      Daftar Peserta Terdaftar ({filteredStudents.length})
                    </h3>
                    {selectedStudentIds.length > 0 && (
                      <div className="flex items-center gap-1.5 bg-[#FDF6E3] border border-[#F59E0B] px-3 py-1 rounded-xl">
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
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#D8CEB4] text-xs w-56"
                    />
                    <div className="flex items-center gap-1 p-1 bg-[#EAE0C3] rounded-xl">
                      {(['Semua', 'X', 'XI', 'XII'] as TargetClass[]).map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setStudentFilter(g)}
                          className={`px-3 py-1 text-xs font-semibold rounded-lg ${
                            studentFilter === g ? 'bg-[#1B4332] text-[#FDF6E3]' : 'text-[#1B4332]'
                          }`}
                        >
                          {g === 'Semua' ? 'Semua' : `Kelas ${g}`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E5DEC9] text-[#40594D] whitespace-nowrap">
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
                            className="w-4 h-4 accent-[#1B4332]"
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
                                ? 'bg-[#FEF3C7]/70'
                                : isChecked
                                ? 'bg-[#F5EDD6]/60'
                                : 'hover:bg-[#FDF6E3]/60'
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
                                className="w-4 h-4 accent-[#1B4332]"
                              />
                            </td>
                            <td className="py-2.5 px-2.5">
                              <StudentAvatar
                                name={s.name}
                                foto={s.foto}
                                className="w-8 h-8 rounded-full border border-[#D8CEB4]"
                                textClassName="text-[11px]"
                              />
                            </td>
                            <td className="py-2.5 px-2.5 font-mono tabular-nums">{s.absentNo}</td>
                            <td className="py-2.5 px-2.5 font-mono tabular-nums whitespace-nowrap">
                              <div>{s.nis}</div>
                              <div className="text-[11px] text-[#40594D]">{s.nisn}</div>
                            </td>
                            <td className="py-2.5 px-2.5 font-semibold min-w-[140px]">
                              <button
                                type="button"
                                onClick={() => loadStudentForEdit(s)}
                                className="text-left hover:underline"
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
                              <div className="text-[11px] text-[#40594D] font-mono tabular-nums">
                                {s.tanggalLahir || '-'}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5">
                              <div className="truncate max-w-[160px]">{s.email || '-'}</div>
                              <div className="text-[11px] font-mono text-[#40594D]">
                                {s.noHp || '-'}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5 min-w-[160px] max-w-[200px]">
                              {s.alamat || '-'}
                            </td>
                            <td className="py-2.5 px-2.5 min-w-[160px]">
                              <div>Wali: {s.waliKelas || '-'}</div>
                              <div className="text-[11px] text-[#40594D]">
                                BK: {s.guruBk || '-'}
                              </div>
                            </td>
                            <td className="py-2.5 px-2.5 font-mono whitespace-nowrap">
                              {s.tahunAjaran || '-'}
                            </td>
                            <td className="py-2.5 px-2.5 font-semibold whitespace-nowrap">
                              <span
                                className={
                                  (s.status || 'Aktif') === 'Aktif'
                                    ? 'text-emerald-700'
                                    : 'text-red-700'
                                }
                              >
                                {s.status || 'Aktif'}
                              </span>
                            </td>
                            <td className="py-2.5 px-2.5 text-right space-x-2 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => loadStudentForEdit(s)}
                                className="text-xs font-semibold text-[#1B4332] underline"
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
                                      if (editingStudentId === s.id) resetStuForm();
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
              <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold">
                    {editingMaterialId ? 'Edit Materi & Kisi-Kisi' : 'Tambah Materi & Kisi-Kisi'}
                  </h2>
                  {editingMaterialId && (
                    <button
                      type="button"
                      onClick={resetMatForm}
                      className="text-xs font-semibold text-[#40594D] underline"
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
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Mata Pelajaran / Bidang"
                      value={matForm.subject}
                      onChange={(e) => setMatForm((f) => ({ ...f, subject: e.target.value }))}
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                    />
                    <select
                      value={matForm.targetGrade}
                      onChange={(e) =>
                        setMatForm((f) => ({ ...f, targetGrade: e.target.value as TargetClass }))
                      }
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                    >
                      <option value="Semua">Target: Semua Kelas</option>
                      <option value="X">Target: Kelas X</option>
                      <option value="XI">Target: Kelas XI</option>
                      <option value="XII">Target: Kelas XII</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Ringkasan Materi"
                    value={matForm.summary}
                    onChange={(e) => setMatForm((f) => ({ ...f, summary: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Indikator Kisi-Kisi (pisahkan tiap poin dengan baris baru)"
                    value={matForm.kisiText}
                    onChange={(e) => setMatForm((f) => ({ ...f, kisiText: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Subjudul Sajian Akordeon"
                    value={matForm.sectionTitle}
                    onChange={(e) => setMatForm((f) => ({ ...f, sectionTitle: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Isi Sajian Akordeon"
                    value={matForm.sectionContent}
                    onChange={(e) => setMatForm((f) => ({ ...f, sectionContent: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <input
                    type="url"
                    placeholder="Tautan Google Drive / Docs / Sheets / Slides / PDF URL (otomatis terbaca di viewer)"
                    value={matForm.externalUrl}
                    onChange={(e) => setMatForm((f) => ({ ...f, externalUrl: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold cursor-pointer">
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
                      className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3] text-xs font-bold"
                    >
                      {editingMaterialId ? 'Simpan Perubahan' : 'Simpan Materi'}
                    </button>
                  </div>
                </form>

                <div className="pt-4 border-t border-[#E5DEC9] space-y-2.5">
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
                          ? 'bg-[#FEF3C7]/70 border-[#F59E0B]'
                          : 'bg-white border-[#E5DEC9]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={selectedMaterialIds.includes(m.id)}
                          onChange={() =>
                            toggleSelection(m.id, selectedMaterialIds, setSelectedMaterialIds)
                          }
                          className="w-4 h-4 mt-0.5 accent-[#1B4332] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">{m.title}</div>
                          <div className="text-xs text-[#40594D]">
                            {m.subject} · Kelas {m.targetGrade}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadMaterialForEdit(m)}
                          className="px-2 py-1 text-xs font-semibold text-[#1B4332] underline"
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
              <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold">
                    {editingGlossaryId ? 'Edit Kartu Ringkasan' : 'Manajemen Kartu Ringkasan'}
                  </h2>
                  {editingGlossaryId && (
                    <button
                      type="button"
                      onClick={resetGloForm}
                      className="text-xs font-semibold text-[#40594D] underline"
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
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                    />
                    <select
                      value={gloForm.targetGrade}
                      onChange={(e) =>
                        setGloForm((f) => ({ ...f, targetGrade: e.target.value as TargetClass }))
                      }
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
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
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Definisi Konsep"
                    value={gloForm.definition}
                    onChange={(e) => setGloForm((f) => ({ ...f, definition: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Tips Aplikasi di Soal HOTS"
                    value={gloForm.applicationTip}
                    onChange={(e) => setGloForm((f) => ({ ...f, applicationTip: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold"
                  >
                    {editingGlossaryId ? 'Simpan Perubahan Kartu' : 'Tambah Kartu Ringkasan'}
                  </button>
                </form>

                <div className="pt-4 border-t border-[#E5DEC9] space-y-2.5">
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
                          ? 'bg-[#FEF3C7]/70 border-[#F59E0B]'
                          : 'bg-white border-[#E5DEC9]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={selectedGlossaryIds.includes(g.id)}
                          onChange={() =>
                            toggleSelection(g.id, selectedGlossaryIds, setSelectedGlossaryIds)
                          }
                          className="w-4 h-4 mt-0.5 accent-[#1B4332] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">{g.term}</div>
                          <div className="text-xs text-[#40594D]">
                            {g.category} · Kelas {g.targetGrade}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => loadGlossaryForEdit(g)}
                          className="px-2 py-1 text-xs font-semibold text-[#1B4332] underline"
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
                <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-5 space-y-4">
                  <h2 className="font-display text-lg font-bold">Daftar Paket Soal</h2>
                  <div className="space-y-2">
                    {packages.map((p) => {
                      const active = selectedPkg?.id === p.id;
                      return (
                        <div
                          key={p.id}
                          className={`p-3 rounded-xl border transition-colors ${
                            active
                              ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                              : 'bg-white border-[#E5DEC9] hover:border-[#F59E0B]'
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
                              Kelas {p.targetGrade} · {p.questions.length} Soal
                            </div>
                          </button>
                          <div className="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-current/15">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPkgId(p.id);
                                setPkgMetaForm({ code: p.code, title: p.title });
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
                    className="pt-4 border-t border-[#E5DEC9] space-y-2.5"
                  >
                    <div className="text-xs font-bold">Buat Paket Baru</div>
                    <input
                      type="text"
                      placeholder="Kode Paket (mis. PKT-D)"
                      value={newPkgForm.code}
                      onChange={(e) => setNewPkgForm((f) => ({ ...f, code: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Judul Paket"
                      value={newPkgForm.title}
                      onChange={(e) => setNewPkgForm((f) => ({ ...f, title: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                    />
                    <select
                      value={newPkgForm.targetGrade}
                      onChange={(e) =>
                        setNewPkgForm((f) => ({
                          ...f,
                          targetGrade: e.target.value as TargetClass,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                    >
                      <option value="Semua">Semua Kelas</option>
                      <option value="X">Kelas X</option>
                      <option value="XI">Kelas XI</option>
                      <option value="XII">Kelas XII</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full py-2 rounded-xl bg-[#F59E0B] text-[#1B4332] font-bold text-xs inline-flex items-center justify-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Buat Paket
                    </button>
                  </form>
                </div>

                {/* Selected Package Settings & Questions */}
                {selectedPkg && (
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
                      {editingPkgMeta ? (
                        <div className="p-4 rounded-xl bg-[#FDF6E3] border border-[#F59E0B] space-y-3">
                          <div className="text-xs font-bold">Edit Identitas Paket</div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={pkgMetaForm.code}
                              onChange={(e) =>
                                setPkgMetaForm((f) => ({ ...f, code: e.target.value }))
                              }
                              placeholder="Kode"
                              className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-mono"
                            />
                            <input
                              type="text"
                              value={pkgMetaForm.title}
                              onChange={(e) =>
                                setPkgMetaForm((f) => ({ ...f, title: e.target.value }))
                              }
                              placeholder="Judul Paket"
                              className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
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
                                }));
                                setEditingPkgMeta(false);
                                notify('success', 'Identitas paket diperbarui.');
                              }}
                              className="px-4 py-1.5 rounded-lg bg-[#1B4332] text-[#FDF6E3] text-xs font-bold"
                            >
                              Simpan Paket
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingPkgMeta(false)}
                              className="px-3 py-1.5 rounded-lg bg-white border border-[#D8CEB4] text-xs font-semibold"
                            >
                              Batal
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <span className="font-mono text-xs font-bold text-[#B45309]">
                              {selectedPkg.code}
                            </span>
                            <h3 className="font-display text-xl font-bold">{selectedPkg.title}</h3>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleDownloadQuestionTemplate}
                              className="px-3 py-1.5 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> Template Excel
                            </button>
                            <button
                              type="button"
                              onClick={handleExportPackageExcel}
                              className="px-3 py-1.5 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> Ekspor Excel
                            </button>
                            <label className="px-3 py-1.5 rounded-xl bg-[#1B4332] text-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer">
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

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-[#E5DEC9] text-xs">
                        <label className="flex items-center gap-2 font-semibold">
                          <input
                            type="checkbox"
                            checked={selectedPkg.active}
                            onChange={(e) =>
                              updateSelectedPkg((p) => ({ ...p, active: e.target.checked }))
                            }
                            className="w-4 h-4 accent-[#1B4332]"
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
                            className="w-4 h-4 accent-[#1B4332]"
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
                            className="px-2 py-1 rounded-lg border border-[#D8CEB4] bg-white"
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
                            className="w-16 px-2 py-1 rounded-lg border border-[#D8CEB4] bg-white font-mono"
                          />
                        </label>
                      </div>

                      {/* Manual Question Form (Add / Edit) */}
                      <form
                        onSubmit={handleSaveQuestion}
                        className="pt-4 border-t border-[#E5DEC9] space-y-3"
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
                              className="text-xs font-semibold text-[#40594D] underline"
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
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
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
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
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
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                          />
                        </div>
                        <textarea
                          rows={2}
                          placeholder="Stimulus Data / Wacana (opsional)"
                          value={qForm.stimulus}
                          onChange={(e) => setQForm((f) => ({ ...f, stimulus: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                        />
                        <textarea
                          rows={2}
                          placeholder="Pertanyaan Analitis"
                          value={qForm.prompt}
                          onChange={(e) => setQForm((f) => ({ ...f, prompt: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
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
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                          />
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS' ? 'Pernyataan 2 (opsional)' : 'Opsi B (index 1)'
                            }
                            value={qForm.optB}
                            onChange={(e) => setQForm((f) => ({ ...f, optB: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                          />
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS' ? 'Pernyataan 3 (opsional)' : 'Opsi C (index 2)'
                            }
                            value={qForm.optC}
                            onChange={(e) => setQForm((f) => ({ ...f, optC: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                          />
                          <input
                            type="text"
                            placeholder={
                              qForm.type === 'BS' ? 'Pernyataan 4 (opsional)' : 'Opsi D (index 3)'
                            }
                            value={qForm.optD}
                            onChange={(e) => setQForm((f) => ({ ...f, optD: e.target.value }))}
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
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
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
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
                            className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-mono"
                          />
                          <input
                            type="text"
                            placeholder="Pembahasan Lengkap"
                            value={qForm.explanation}
                            onChange={(e) =>
                              setQForm((f) => ({ ...f, explanation: e.target.value }))
                            }
                            className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-[#F59E0B] text-[#1B4332] font-bold text-xs"
                        >
                          {editingQuestionId ? 'Simpan Perubahan Soal' : 'Tambahkan Butir Soal'}
                        </button>
                      </form>
                    </div>

                    {/* Questions List (Selectable · Editable · Deletable) */}
                    <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-3">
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
                            className="w-4 h-4 accent-[#1B4332]"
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
                                ? 'bg-[#FEF3C7]/70 border-[#F59E0B]'
                                : checked
                                ? 'bg-[#F5EDD6]/60 border-[#D8CEB4]'
                                : 'bg-white border-[#E5DEC9]'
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
                                className="w-4 h-4 mt-1 accent-[#1B4332] shrink-0"
                              />
                              <div className="min-w-0 space-y-1">
                                <div className="text-xs font-semibold text-[#B45309]">
                                  #{idx + 1} · {q.type} · {q.cognitiveLevel} · {q.topic}
                                </div>
                                <div className="text-sm font-medium text-[#1B4332]">{q.prompt}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => loadQuestionForEdit(q)}
                                className="text-xs font-semibold text-[#1B4332] underline"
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
            <section className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold">
                    Rekapitulasi Nilai Peserta (KKM 75)
                  </h2>
                  <p className="text-xs text-[#40594D]">
                    Total {filteredResults.length} riwayat ujian terekam · Centang untuk hapus massal atau klik Edit untuk penyesuaian nilai.
                  </p>
                </div>
                <div className="no-print flex flex-wrap items-center gap-2">
                  <input
                    type="search"
                    placeholder="Cari NIS / Nama / Paket..."
                    value={resultSearch}
                    onChange={(e) => setResultSearch(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs w-48"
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
                    className="px-3 py-2 rounded-xl bg-[#1B4332] text-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Excel (.xlsx)
                  </button>
                  <button
                    type="button"
                    onClick={() => exportResultsExcel('csv')}
                    className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold"
                  >
                    CSV (.csv)
                  </button>
                  <button
                    type="button"
                    onClick={exportResultsWord}
                    className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold"
                  >
                    Word (.doc)
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold inline-flex items-center gap-1.5"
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
                  className="p-4 rounded-xl bg-[#FEF3C7]/60 border border-[#F59E0B] grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
                >
                  <div className="sm:col-span-2">
                    <div className="text-xs font-bold text-[#1B4332]">
                      Edit Nilai: {editingResult.studentName} ({editingResult.packageCode})
                    </div>
                    <div className="text-[11px] text-[#40594D]">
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
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#D8CEB4] font-mono text-sm"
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
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#D8CEB4] font-mono text-sm"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 px-3 rounded-lg bg-[#1B4332] text-[#FDF6E3] text-xs font-bold"
                    >
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingResult(null)}
                      className="py-2 px-3 rounded-lg bg-white border border-[#D8CEB4] text-xs font-semibold"
                    >
                      Batal
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5DEC9] text-[#40594D]">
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
                          className="w-4 h-4 accent-[#1B4332]"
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
                        <td colSpan={11} className="py-8 text-center text-[#40594D]">
                          Belum ada hasil ujian peserta.
                        </td>
                      </tr>
                    ) : (
                      filteredResults.map((r) => (
                        <tr
                          key={r.id}
                          className={
                            selectedResultIds.includes(r.id) ? 'bg-[#F5EDD6]/60' : 'hover:bg-[#FDF6E3]/60'
                          }
                        >
                          <td className="no-print py-2.5 px-2.5">
                            <input
                              type="checkbox"
                              checked={selectedResultIds.includes(r.id)}
                              onChange={() =>
                                toggleSelection(r.id, selectedResultIds, setSelectedResultIds)
                              }
                              className="w-4 h-4 accent-[#1B4332]"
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
                              className="text-xs font-semibold text-[#1B4332] underline"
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
            <section className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-xl font-bold">Analisis Butir Soal</h2>
                  <select
                    value={analysisPkg?.id || ''}
                    onChange={(e) => setAnalysisPkgId(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold"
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
                    className="px-3 py-2 rounded-xl bg-[#1B4332] text-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Ekspor Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => exportItemAnalysis('csv')}
                    className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-xs font-semibold"
                  >
                    Ekspor CSV
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5DEC9] text-[#40594D]">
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
                          <div className="text-xs text-[#40594D]">Level {row.q.cognitiveLevel}</div>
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
                            className="text-xs font-semibold text-[#1B4332] underline"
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
              <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold">
                    {editingAccountId ? 'Edit Akun Guru' : 'Manajemen Akun Guru'}
                  </h2>
                  {editingAccountId && (
                    <button
                      type="button"
                      onClick={resetTeacherForm}
                      className="text-xs font-semibold text-[#40594D] underline"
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
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Username Login"
                      value={teacherForm.username}
                      onChange={(e) => setTeacherForm((f) => ({ ...f, username: e.target.value }))}
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                    />
                    <input
                      type="password"
                      placeholder={
                        editingAccountId ? 'Kata Sandi Baru (opsional)' : 'Kata Sandi'
                      }
                      value={teacherForm.password}
                      onChange={(e) => setTeacherForm((f) => ({ ...f, password: e.target.value }))}
                      className="px-3 py-2 rounded-xl bg-white border border-[#D8CEB4] text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#1B4332] text-[#FDF6E3] text-xs font-bold"
                  >
                    {editingAccountId ? 'Simpan Perubahan Akun' : 'Tambah Akun Guru'}
                  </button>
                </form>

                <div className="pt-4 border-t border-[#E5DEC9] space-y-2">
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
                          ? 'bg-[#FEF3C7]/70 border-[#F59E0B]'
                          : 'bg-white border-[#E5DEC9]'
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
                            className="w-4 h-4 accent-[#1B4332]"
                          />
                        ) : (
                          <CheckSquare className="w-4 h-4 text-[#1B4332]/40" />
                        )}
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">{acc.fullName}</div>
                          <div className="text-xs text-[#40594D] font-mono">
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
                          className="text-xs font-semibold text-[#1B4332] underline"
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

              <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-xl font-bold">Webhook Google Sheets</h2>
                <p className="text-xs text-[#40594D] leading-relaxed">
                  Tempelkan URL Web App Google Apps Script Anda agar setiap hasil ujian siswa otomatis dikirimkan ke Google Sheets secara real-time.
                </p>
                <input
                  type="url"
                  placeholder="https://script.google.com/macros/s/.../exec"
                  value={webhookInput}
                  onChange={(e) => setWebhookInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-sm font-mono"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSaveWebhook}
                    className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs"
                  >
                    Simpan Webhook
                  </button>
                  <button
                    type="button"
                    onClick={handleTestWebhook}
                    className="px-4 py-2.5 rounded-xl bg-[#1B4332] text-[#FDF6E3] font-semibold text-xs inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Uji Koneksi Webhook
                  </button>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};
