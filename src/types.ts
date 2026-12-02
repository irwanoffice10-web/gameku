export type GradeLevel = 'X' | 'XI' | 'XII';
export type TargetClass = GradeLevel | 'Semua';
export type GameMode = 'platformer' | 'slingshot' | 'defense' | 'direct';
export type GamePolicy = 'free' | 'locked_by_grade';
export type CognitiveLevel = 'C4' | 'C5' | 'C6';
export type QuestionType = 'PG' | 'PGK' | 'BS';

export interface SubjectItem {
  id: string;
  code: string;
  name: string;
  targetGrade: TargetClass;
  active: boolean;
  showOnLanding: boolean;
  description?: string;
}

export interface Student {
  id: string;
  nis: string;
  nisn: string;
  name: string;
  grade: GradeLevel;
  className?: string;
  absentNo: string;
  tempatLahir?: string;
  tanggalLahir?: string;
  email?: string;
  foto?: string;
  alamat?: string;
  noHp?: string;
  jenisKelamin?: string;
  status?: string;
  waliKelas?: string;
  guruBk?: string;
  tahunAjaran?: string;
}

export interface AccordionSection {
  title: string;
  content: string;
}

export interface MaterialItem {
  id: string;
  title: string;
  subject: string;
  targetGrade: TargetClass;
  summary: string;
  kisiKisi: string[];
  sections: AccordionSection[];
  externalUrl?: string;
  uploadedDataUrl?: string;
  uploadedFileName?: string;
  uploadedMimeType?: string;
  htmlContent?: string;
  updatedAt: string;
}

export interface GlossaryCard {
  id: string;
  term: string;
  targetGrade: TargetClass;
  category: string;
  definition: string;
  applicationTip: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  cognitiveLevel: CognitiveLevel;
  topic: string;
  stimulus: string;
  prompt: string;
  options: string[]; // For PG/PGK: A-E options; for BS: statements or ["Benar", "Salah"]
  correctIndices: number[]; // For PG: [idx], for PGK: [idx1, idx2...], for BS: [0] or [1]
  explanation: string;
}

export interface QuestionPackage {
  id: string;
  code: string; // e.g., "PKT-A", "PKT-B"
  title: string;
  subject?: string;
  targetGrade: TargetClass;
  active: boolean;
  shuffleOptions: boolean;
  questionsPerSession: number;
  questions: Question[];
}

export interface ExamSettings {
  durationMinutes: number; // 1 - 300
  scheduleEnabled: boolean;
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  hardCutoff: boolean;
  gamePolicy: GamePolicy;
  webhookUrl: string;
  brandName?: string;
  brandLogoUrl?: string;
  heroKicker?: string;
  heroTitleLine1?: string;
  heroTitleLine2?: string;
  heroSubtitle?: string;
  subjects?: SubjectItem[];
  showSubjectsOnLanding?: boolean;
  showSubjectsInLobby?: boolean;
}

export interface TeacherAccount {
  id: string;
  username: string;
  passwordHash: string;
  fullName: string;
  role: 'superadmin' | 'guru';
}

export interface AnswerRecord {
  questionId: string;
  prompt: string;
  topic: string;
  cognitiveLevel: CognitiveLevel;
  type: QuestionType;
  stimulus: string;
  options: string[];
  correctIndices: number[];
  selectedIndices: number[];
  isCorrect: boolean;
  explanation: string;
  optionOrder: number[]; // original option indices after shuffling
}

export interface ExamResult {
  id: string;
  nis: string;
  nisn: string;
  studentName: string;
  grade: GradeLevel;
  absentNo: string;
  packageId: string;
  packageCode: string;
  packageTitle: string;
  subject?: string;
  gameMode: GameMode;
  score: number; // 0 - 100
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  durationUsedSeconds: number;
  status: 'TUNTAS' | 'REMEDIAL';
  completedAt: string;
  answers: AnswerRecord[];
}

export interface ActiveAdminSession {
  id: string;
  username: string;
  fullName: string;
  role: 'superadmin' | 'guru';
}

export interface ActiveStudentSession {
  studentId: string;
  nis: string;
  nisn: string;
  packageId: string;
}
