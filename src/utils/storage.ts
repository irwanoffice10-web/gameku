import {
  ActiveAdminSession,
  ActiveStudentSession,
  ExamResult,
  ExamSettings,
  GlossaryCard,
  MaterialItem,
  QuestionPackage,
  Student,
  TeacherAccount,
} from '../types';
import {
  SEED_ACCOUNTS,
  SEED_GLOSSARY,
  SEED_MATERIALS,
  SEED_PACKAGES,
  SEED_RESULTS,
  SEED_SETTINGS,
  SEED_STUDENTS,
} from '../data/seedData';
import { SOSIOLOGI_X_PACKAGES } from '../data/sosiologiKelasX';
import { SOSIOLOGI_XI_PACKAGES } from '../data/sosiologiKelasXI';

const KEYS = {
  STUDENTS: 'nusaquest_tka_students_v1',
  MATERIALS: 'nusaquest_tka_materials_v1',
  GLOSSARY: 'nusaquest_tka_glossary_v1',
  PACKAGES: 'nusaquest_tka_packages_v1',
  SETTINGS: 'nusaquest_tka_settings_v1',
  RESULTS: 'nusaquest_tka_results_v1',
  ACCOUNTS: 'nusaquest_tka_accounts_v1',
  ADMIN_SESSION: 'nusaquest_tka_admin_session_v1',
  STUDENT_SESSION: 'nusaquest_tka_student_session_v1',
  SEED_REV: 'nusaquest_tka_seed_rev',
};

const CURRENT_SEED_REV = 'sosiologi_all_6pkg_v3';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues safely
  }
}

function ensureSosiologiSeedSync(): void {
  try {
    if (localStorage.getItem(KEYS.SEED_REV) === CURRENT_SEED_REV) return;

    const existingMaterialsRaw = localStorage.getItem(KEYS.MATERIALS);
    if (existingMaterialsRaw) {
      const parsed = JSON.parse(existingMaterialsRaw) as MaterialItem[];
      const seedIds = new Set(['mat-x-1', 'mat-xi-1']);
      const updatedDefaults = SEED_MATERIALS.filter((m) => seedIds.has(m.id));
      const customOrOther = parsed.filter((m) => !seedIds.has(m.id));
      localStorage.setItem(KEYS.MATERIALS, JSON.stringify([...updatedDefaults, ...customOrOther]));
    } else {
      localStorage.setItem(KEYS.MATERIALS, JSON.stringify(SEED_MATERIALS));
    }

    const existingGlossaryRaw = localStorage.getItem(KEYS.GLOSSARY);
    if (existingGlossaryRaw) {
      const parsed = JSON.parse(existingGlossaryRaw) as GlossaryCard[];
      const obsoleteIds = new Set(['glo-1', 'glo-2', 'glo-3']);
      const seedIds = new Set(SEED_GLOSSARY.map((g) => g.id));
      const preserved = parsed.filter((g) => !obsoleteIds.has(g.id) && !seedIds.has(g.id));
      localStorage.setItem(KEYS.GLOSSARY, JSON.stringify([...SEED_GLOSSARY, ...preserved]));
    } else {
      localStorage.setItem(KEYS.GLOSSARY, JSON.stringify(SEED_GLOSSARY));
    }

    const existingPackagesRaw = localStorage.getItem(KEYS.PACKAGES);
    if (existingPackagesRaw) {
      const parsedPackages = JSON.parse(existingPackagesRaw) as QuestionPackage[];
      const managedIds = new Set([
        'pkg-a',
        'pkg-b',
        ...SOSIOLOGI_X_PACKAGES.map((p) => p.id),
        ...SOSIOLOGI_XI_PACKAGES.map((p) => p.id),
      ]);
      const preservedPackages = parsedPackages.filter((p) => !managedIds.has(p.id));
      localStorage.setItem(
        KEYS.PACKAGES,
        JSON.stringify([...SOSIOLOGI_X_PACKAGES, ...SOSIOLOGI_XI_PACKAGES, ...preservedPackages])
      );
    } else {
      localStorage.setItem(KEYS.PACKAGES, JSON.stringify(SEED_PACKAGES));
    }

    const existingSettingsRaw = localStorage.getItem(KEYS.SETTINGS);
    if (existingSettingsRaw) {
      const parsedSettings = JSON.parse(existingSettingsRaw) as ExamSettings;
      if (parsedSettings.durationMinutes === 45) {
        localStorage.setItem(
          KEYS.SETTINGS,
          JSON.stringify({ ...parsedSettings, durationMinutes: SEED_SETTINGS.durationMinutes })
        );
      }
    } else {
      localStorage.setItem(KEYS.SETTINGS, JSON.stringify(SEED_SETTINGS));
    }

    const existingResultsRaw = localStorage.getItem(KEYS.RESULTS);
    if (existingResultsRaw) {
      const parsedResults = JSON.parse(existingResultsRaw) as ExamResult[];
      const seedResultIds = new Set(['res-seed-1', 'res-seed-2']);
      const customResults = parsedResults.filter((r) => !seedResultIds.has(r.id));
      const hasSeed1 = parsedResults.some((r) => r.id === 'res-seed-1');
      const hasSeed2 = parsedResults.some((r) => r.id === 'res-seed-2');
      const updatedSeeds = SEED_RESULTS.filter(
        (r) => (r.id === 'res-seed-1' && hasSeed1) || (r.id === 'res-seed-2' && hasSeed2)
      );
      localStorage.setItem(KEYS.RESULTS, JSON.stringify([...updatedSeeds, ...customResults]));
    } else {
      localStorage.setItem(KEYS.RESULTS, JSON.stringify(SEED_RESULTS));
    }

    const existingStudentsRaw = localStorage.getItem(KEYS.STUDENTS);
    if (existingStudentsRaw) {
      const parsedStudents = JSON.parse(existingStudentsRaw) as Student[];
      const seedPhotoById = new Map(SEED_STUDENTS.map((s) => [s.id, s.foto]));
      const backfilled = parsedStudents.map((s) => {
        const seedFoto = seedPhotoById.get(s.id);
        if ((!s.foto || !s.foto.trim()) && seedFoto) {
          return { ...s, foto: seedFoto };
        }
        return s;
      });
      localStorage.setItem(KEYS.STUDENTS, JSON.stringify(backfilled));
    } else {
      localStorage.setItem(KEYS.STUDENTS, JSON.stringify(SEED_STUDENTS));
    }

    localStorage.setItem(KEYS.SEED_REV, CURRENT_SEED_REV);
  } catch {
    // Ignore storage issues safely
  }
}

export const storage = {
  getStudents: (): Student[] => {
    ensureSosiologiSeedSync();
    return readJson<Student[]>(KEYS.STUDENTS, SEED_STUDENTS);
  },
  saveStudents: (list: Student[]): void => writeJson(KEYS.STUDENTS, list),

  getMaterials: (): MaterialItem[] => {
    ensureSosiologiSeedSync();
    return readJson<MaterialItem[]>(KEYS.MATERIALS, SEED_MATERIALS);
  },
  saveMaterials: (list: MaterialItem[]): void => writeJson(KEYS.MATERIALS, list),

  getGlossary: (): GlossaryCard[] => {
    ensureSosiologiSeedSync();
    return readJson<GlossaryCard[]>(KEYS.GLOSSARY, SEED_GLOSSARY);
  },
  saveGlossary: (list: GlossaryCard[]): void => writeJson(KEYS.GLOSSARY, list),

  getPackages: (): QuestionPackage[] => {
    ensureSosiologiSeedSync();
    return readJson<QuestionPackage[]>(KEYS.PACKAGES, SEED_PACKAGES);
  },
  savePackages: (list: QuestionPackage[]): void => writeJson(KEYS.PACKAGES, list),

  getSettings: (): ExamSettings => {
    ensureSosiologiSeedSync();
    return readJson<ExamSettings>(KEYS.SETTINGS, SEED_SETTINGS);
  },
  saveSettings: (settings: ExamSettings): void => writeJson(KEYS.SETTINGS, settings),

  getResults: (): ExamResult[] => {
    ensureSosiologiSeedSync();
    return readJson<ExamResult[]>(KEYS.RESULTS, SEED_RESULTS);
  },
  saveResults: (results: ExamResult[]): void => writeJson(KEYS.RESULTS, results),

  getAccounts: (): TeacherAccount[] => readJson<TeacherAccount[]>(KEYS.ACCOUNTS, SEED_ACCOUNTS),
  saveAccounts: (accounts: TeacherAccount[]): void => writeJson(KEYS.ACCOUNTS, accounts),

  getAdminSession: (): ActiveAdminSession | null => {
    try {
      const raw = sessionStorage.getItem(KEYS.ADMIN_SESSION);
      return raw ? (JSON.parse(raw) as ActiveAdminSession) : null;
    } catch {
      return null;
    }
  },
  saveAdminSession: (session: ActiveAdminSession | null): void => {
    try {
      if (session) {
        sessionStorage.setItem(KEYS.ADMIN_SESSION, JSON.stringify(session));
      } else {
        sessionStorage.removeItem(KEYS.ADMIN_SESSION);
      }
    } catch {
      // Ignore
    }
  },

  getStudentSession: (): ActiveStudentSession | null => {
    try {
      const raw = localStorage.getItem(KEYS.STUDENT_SESSION);
      return raw ? (JSON.parse(raw) as ActiveStudentSession) : null;
    } catch {
      return null;
    }
  },
  saveStudentSession: (session: ActiveStudentSession | null): void => {
    try {
      if (session) {
        localStorage.setItem(KEYS.STUDENT_SESSION, JSON.stringify(session));
      } else {
        localStorage.removeItem(KEYS.STUDENT_SESSION);
      }
    } catch {
      // Ignore
    }
  },
};

export function assignAntiCheatPackage(
  student: Student,
  packages: QuestionPackage[]
): QuestionPackage | null {
  const active = packages.filter((p) => p.active && p.questions.length > 0);
  if (active.length === 0) return null;

  // First prefer active packages matching student's grade, else 'Semua', else any active
  const gradeMatches = active.filter((p) => p.targetGrade === student.grade);
  const allMatches = active.filter((p) => p.targetGrade === 'Semua');
  const pool =
    gradeMatches.length > 0
      ? gradeMatches
      : allMatches.length > 0
      ? allMatches
      : active;

  // Deterministic anti-cheat hash based on NIS + NISN + AbsentNo so neighboring seats get distributed packets
  const seedStr = `${student.nis}:${student.nisn}:${student.absentNo}`;
  let sum = 0;
  for (let i = 0; i < seedStr.length; i++) {
    sum = (sum * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  return pool[sum % pool.length];
}
