import { ExamSettings, GameMode, GradeLevel, QuestionPackage, SubjectItem } from '../types';

export function escapeHtml(input: unknown): string {
  const str = String(input ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeUrl(rawUrl: string | undefined): string {
  if (!rawUrl) return '';
  let trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:application/pdf') || trimmed.startsWith('data:image/')) {
    return trimmed;
  }
  if (trimmed.startsWith('/assets/') && !trimmed.includes('..') && !trimmed.includes('\\')) {
    return trimmed;
  }
  if (/^(drive|docs)\.google\.com\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

export function resolveStudentPhotoUrl(rawUrl: string | undefined): string {
  const safe = sanitizeUrl(rawUrl);
  if (!safe) return '';
  if (safe.startsWith('data:image/') || safe.startsWith('/assets/')) {
    return safe;
  }
  try {
    const parsed = new URL(safe);
    if (parsed.hostname.toLowerCase().includes('drive.google.com')) {
      const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      const idParam = parsed.searchParams.get('id');
      const fileId = fileMatch?.[1] || idParam;
      if (fileId) {
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`;
      }
    }
  } catch {
    return safe;
  }
  return safe;
}

export const DEFAULT_PORTAL_BRANDING = {
  brandName: 'NusaQuest',
  brandLogoUrl: '',
  heroKicker: 'Portal Ujian TKA HOTS · SMA Kelas X, XI & XII',
  heroTitleLine1: 'Raih Prestasi',
  heroTitleLine2: 'Lewat Petualangan',
  heroSubtitle:
    'Dunia belajar interaktif dan simulasi ujian berbasis NIS/NISN yang terasa seperti ekspedisi seru!',
};

export function resolvePortalBranding(settings: ExamSettings) {
  return {
    brandName: settings.brandName?.trim() || DEFAULT_PORTAL_BRANDING.brandName,
    brandLogoUrl: resolveStudentPhotoUrl(settings.brandLogoUrl) || '',
    heroKicker: settings.heroKicker?.trim() || DEFAULT_PORTAL_BRANDING.heroKicker,
    heroTitleLine1: settings.heroTitleLine1?.trim() || DEFAULT_PORTAL_BRANDING.heroTitleLine1,
    heroTitleLine2: settings.heroTitleLine2?.trim() || DEFAULT_PORTAL_BRANDING.heroTitleLine2,
    heroSubtitle: settings.heroSubtitle?.trim() || DEFAULT_PORTAL_BRANDING.heroSubtitle,
  };
}

export const DEFAULT_SUBJECTS: SubjectItem[] = [
  {
    id: 'subj-sosiologi',
    code: 'SOS',
    name: 'Sosiologi',
    targetGrade: 'Semua',
    active: true,
    showOnLanding: true,
    description: 'Kajian gejala sosial, penelitian sosial, permasalahan sosial, konflik & akomodasi.',
  },
  {
    id: 'subj-literasi',
    code: 'LIT',
    name: 'Literasi Kritis',
    targetGrade: 'XII',
    active: true,
    showOnLanding: true,
    description: 'Analisis argumen kritis, logika deduktif, dan evaluasi kebijakan berbasis data.',
  },
];

export const SUBJECT_PRESETS: Array<{ code: string; name: string; description: string }> = [
  { code: 'MAT', name: 'Matematika', description: 'Penalaran numerik, aljabar, geometri, statistika & kalkulus.' },
  { code: 'IND', name: 'Bahasa Indonesia', description: 'Pemahaman bacaan mendalam, teks argumen & literasi informasi.' },
  { code: 'ING', name: 'Bahasa Inggris', description: 'Reading comprehension, inference & academic writing analysis.' },
  { code: 'EKO', name: 'Ekonomi', description: 'Mikroekonomi, makroekonomi, akuntansi & kebijakan fiskal-moneter.' },
  { code: 'GEO', name: 'Geografi', description: 'Dinamika litosfer, kependudukan, SIG & mitigasi bencana.' },
  { code: 'SEJ', name: 'Sejarah', description: 'Historiografi, pergerakan nasional & dinamika sejarah kontemporer.' },
  { code: 'PKN', name: 'Pendidikan Pancasila', description: 'Konstitusi, hak asasi manusia, demokrasi & wawasan nusantara.' },
  { code: 'BIO', name: 'Biologi', description: 'Struktur sel, genetika, metabolisme, ekologi & evolusi.' },
  { code: 'FIS', name: 'Fisika', description: 'Mekanika, termodinamika, gelombang, listrik magnet & fisika modern.' },
  { code: 'KIM', name: 'Kimia', description: 'Stoikiometri, laju reaksi, kesetimbangan, asam-basa & kimia organik.' },
  { code: 'INF', name: 'Informatika', description: 'Berpikir komputasional, algoritma, struktur data & literasi digital.' },
];

export function resolveExamSubjects(settings: ExamSettings): SubjectItem[] {
  if (Array.isArray(settings.subjects)) {
    return settings.subjects;
  }
  return DEFAULT_SUBJECTS;
}

export function resolvePackageSubject(
  pkg: Pick<QuestionPackage, 'subject' | 'title'> | null | undefined,
  fallback = 'Sosiologi'
): string {
  if (!pkg) return fallback;
  if (pkg.subject && pkg.subject.trim()) return pkg.subject.trim();
  return fallback;
}

export function formatTimeMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatClockHHMMSS(date: Date): string {
  return date.toTimeString().slice(0, 8);
}

export function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((n) => parseInt(n, 10));
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function isWithinSchedule(settings: ExamSettings, now: Date = new Date()): {
  allowed: boolean;
  reason: string;
} {
  if (!settings.scheduleEnabled) {
    return { allowed: true, reason: 'Bebas (24 Jam)' };
  }
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const startMinutes = parseTimeToMinutes(settings.startTime);
  const endMinutes = parseTimeToMinutes(settings.endTime);

  if (startMinutes <= endMinutes) {
    const allowed = nowMinutes >= startMinutes && nowMinutes <= endMinutes;
    return {
      allowed,
      reason: allowed
        ? `Terbuka (${settings.startTime} – ${settings.endTime})`
        : `Terkunci di luar jadwal (${settings.startTime} – ${settings.endTime})`,
    };
  } else {
    // Overnight window
    const allowed = nowMinutes >= startMinutes || nowMinutes <= endMinutes;
    return {
      allowed,
      reason: allowed
        ? `Terbuka (${settings.startTime} – ${settings.endTime})`
        : `Terkunci di luar jadwal (${settings.startTime} – ${settings.endTime})`,
    };
  }
}

export function getSecondsUntilCutoff(settings: ExamSettings, now: Date = new Date()): number | null {
  if (!settings.scheduleEnabled || !settings.hardCutoff) return null;
  const endMinutes = parseTimeToMinutes(settings.endTime);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const nowSeconds = now.getSeconds();
  const diffSeconds = (endMinutes - nowMinutes) * 60 - nowSeconds;
  return diffSeconds > 0 ? diffSeconds : 0;
}

export function getRecommendedGameMode(grade: GradeLevel): GameMode {
  if (grade === 'X') return 'platformer';
  if (grade === 'XI') return 'slingshot';
  return 'defense';
}

export function getGameModeLabel(mode: GameMode): string {
  switch (mode) {
    case 'platformer':
      return 'Ekspedisi Rimba (Platformer)';
    case 'slingshot':
      return 'Ketapel Prasasti (Slingshot)';
    case 'defense':
      return 'Benteng Cendekia (Lane Defense)';
    case 'direct':
      return 'Ujian Langsung (Tanpa Game)';
  }
}

export function simpleHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return 'h_' + (hash >>> 0).toString(16);
}

export function getOptionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function isMultiRowBS(type: 'PG' | 'PGK' | 'BS', options: string[]): boolean {
  if (type !== 'BS') return false;
  return !(
    options.length === 2 &&
    options[0]?.trim().toLowerCase() === 'benar' &&
    options[1]?.trim().toLowerCase() === 'salah'
  );
}

export function formatBSAnswerList(
  options: string[],
  values: number[]
): string {
  if (!isMultiRowBS('BS', options)) {
    return values.length > 0 ? (values[0] === 0 ? 'Benar' : 'Salah') : 'Tidak dijawab';
  }
  if (values.length === 0) return 'Tidak dijawab';
  return options
    .map((_, idx) => `${idx + 1}. ${values[idx] === 1 ? 'Benar' : values[idx] === 0 ? 'Salah' : '-'}`)
    .join(' | ');
}

export interface EmbeddableDocResult {
  embedUrl: string;
  openUrl: string;
  kind: 'drive-file' | 'drive-folder' | 'google-doc' | 'google-sheet' | 'google-slide' | 'external';
}

export function getEmbeddableDocumentUrl(rawUrl: string | undefined): EmbeddableDocResult | null {
  const safe = sanitizeUrl(rawUrl);
  if (!safe) return null;

  try {
    const parsed = new URL(safe);
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname;

    if (host.includes('drive.google.com')) {
      // Folder: /drive/folders/<ID> or /drive/u/0/folders/<ID>
      const folderMatch = path.match(/\/folders\/([a-zA-Z0-9_-]+)/);
      if (folderMatch?.[1]) {
        return {
          embedUrl: `https://drive.google.com/embeddedfolderview?id=${folderMatch[1]}#list`,
          openUrl: safe,
          kind: 'drive-folder',
        };
      }

      // File: /file/d/<ID>/view or /open?id=<ID> or /uc?id=<ID>
      const fileMatch = path.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      const idParam = parsed.searchParams.get('id');
      const fileId = fileMatch?.[1] || idParam;
      if (fileId) {
        return {
          embedUrl: `https://drive.google.com/file/d/${fileId}/preview`,
          openUrl: safe,
          kind: 'drive-file',
        };
      }
    }

    if (host.includes('docs.google.com')) {
      const docMatch = path.match(/\/(document|spreadsheets|presentation)\/d\/([a-zA-Z0-9_-]+)/);
      if (docMatch?.[1] && docMatch?.[2]) {
        const docType = docMatch[1];
        const docId = docMatch[2];
        if (docType === 'document') {
          return {
            embedUrl: `https://docs.google.com/document/d/${docId}/preview`,
            openUrl: safe,
            kind: 'google-doc',
          };
        }
        if (docType === 'spreadsheets') {
          return {
            embedUrl: `https://docs.google.com/spreadsheets/d/${docId}/preview`,
            openUrl: safe,
            kind: 'google-sheet',
          };
        }
        if (docType === 'presentation') {
          return {
            embedUrl: `https://docs.google.com/presentation/d/${docId}/embed?start=false&loop=false&delayms=5000`,
            openUrl: safe,
            kind: 'google-slide',
          };
        }
      }
    }

    return {
      embedUrl: safe,
      openUrl: safe,
      kind: 'external',
    };
  } catch {
    return {
      embedUrl: safe,
      openUrl: safe,
      kind: 'external',
    };
  }
}

export function normalizeStudentCredential(raw: unknown): string {
  return String(raw ?? '')
    .replace(/[\s\u00A0-]+/g, '')
    .trim();
}

export function isStudentIdMatch(stored: unknown, input: unknown): boolean {
  const a = normalizeStudentCredential(stored);
  const b = normalizeStudentCredential(input);
  if (!a || !b) return false;
  if (a === b) return true;
  if (/^\d+$/.test(a) && /^\d+$/.test(b)) {
    const stripA = a.replace(/^0+/, '') || '0';
    const stripB = b.replace(/^0+/, '') || '0';
    return stripA === stripB;
  }
  return false;
}

export function isStudentActiveStatus(status?: string | null): boolean {
  const low = String(status ?? '')
    .trim()
    .toLowerCase();
  if (!low) return true;
  return (
    low !== 'nonaktif' &&
    low !== 'non-aktif' &&
    low !== 'non aktif' &&
    low !== 'tidak aktif' &&
    low !== 'inactive'
  );
}
