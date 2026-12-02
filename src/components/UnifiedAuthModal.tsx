import React, { useEffect, useState } from 'react';
import { ArrowRight, Clock, GraduationCap, Lock, ShieldCheck, UserCog, X } from 'lucide-react';
import { ActiveAdminSession, ExamSettings, Student, TeacherAccount } from '../types';
import {
  isStudentActiveStatus,
  isStudentIdMatch,
  isWithinSchedule,
  resolvePortalBranding,
  simpleHash,
} from '../utils/security';

export type AuthModalRole = 'student' | 'admin';

interface UnifiedAuthModalProps {
  open: boolean;
  initialRole: AuthModalRole;
  students: Student[];
  accounts: TeacherAccount[];
  settings: ExamSettings;
  onClose: () => void;
  onStudentAuthenticated: (student: Student) => void;
  onAdminLoginSuccess: (session: ActiveAdminSession) => void;
}

export const UnifiedAuthModal: React.FC<UnifiedAuthModalProps> = ({
  open,
  initialRole,
  students,
  accounts,
  settings,
  onClose,
  onStudentAuthenticated,
  onAdminLoginSuccess,
}) => {
  const [role, setRole] = useState<AuthModalRole>(initialRole);
  const [nis, setNis] = useState('');
  const [nisn, setNisn] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (open) {
      setRole(initialRole);
      setErrorMsg('');
    }
  }, [open, initialRole]);

  if (!open) return null;

  const scheduleStatus = isWithinSchedule(settings);

  const switchRole = (nextRole: AuthModalRole) => {
    setRole(nextRole);
    setErrorMsg('');
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!scheduleStatus.allowed) {
      setErrorMsg(
        `Gerbang ujian sedang terkunci. Jadwal akses aktif: ${settings.startTime} – ${settings.endTime}.`
      );
      return;
    }

    const cleanNis = nis.trim();
    const cleanNisn = nisn.trim();
    if (!cleanNis || !cleanNisn) {
      setErrorMsg('Mohon lengkapi NIS dan NISN Anda.');
      return;
    }

    const matches = students.filter(
      (s) => isStudentIdMatch(s.nis, cleanNis) && isStudentIdMatch(s.nisn, cleanNisn)
    );
    const found = matches.find((s) => isStudentActiveStatus(s.status)) || matches[0];
    if (!found) {
      setErrorMsg('Kombinasi NIS dan NISN tidak ditemukan dalam database peserta.');
      return;
    }
    if (!isStudentActiveStatus(found.status)) {
      setErrorMsg('Status peserta Nonaktif. Silakan hubungi Wali Kelas atau Admin.');
      return;
    }

    setNis('');
    setNisn('');
    onStudentAuthenticated(found);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanUser = username.trim();
    if (!cleanUser || !password) {
      setErrorMsg('Masukkan username dan kata sandi.');
      return;
    }

    const inputHash = simpleHash(password);
    const matched = accounts.find(
      (acc) => acc.username === cleanUser && acc.passwordHash === inputHash
    );

    if (!matched) {
      setErrorMsg('Username atau kata sandi tidak valid.');
      return;
    }

    onAdminLoginSuccess({
      id: matched.id,
      username: matched.username,
      fullName: matched.fullName,
      role: matched.role,
    });
    setUsername('');
    setPassword('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="unified-auth-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2118]/70 backdrop-blur-xs p-4"
    >
      <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 bg-[#1B4332] text-[#FDF6E3] flex items-center justify-between gap-4">
          <div>
            <h2 id="unified-auth-title" className="text-xl font-bold font-display">
              Gerbang Login {resolvePortalBranding(settings).brandName}
            </h2>
            <p className="text-xs text-[#FDF6E3]/80 mt-0.5">
              Masuk sebagai Siswa (NIS/NISN) atau Guru / Administrator dalam satu pintu
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela login"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Switcher */}
        <div className="px-6 pt-5">
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EAE0C3] rounded-xl">
            <button
              type="button"
              onClick={() => switchRole('student')}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                role === 'student'
                  ? 'bg-[#1B4332] text-[#FDF6E3] shadow-xs'
                  : 'text-[#1B4332] hover:bg-white/50'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              Login Siswa
            </button>
            <button
              type="button"
              onClick={() => switchRole('admin')}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                role === 'admin'
                  ? 'bg-[#1B4332] text-[#FDF6E3] shadow-xs'
                  : 'text-[#1B4332] hover:bg-white/50'
              }`}
            >
              <UserCog className="w-4 h-4 shrink-0" />
              Login Guru / Admin
            </button>
          </div>
        </div>

        {role === 'student' ? (
          <form onSubmit={handleStudentSubmit} className="p-6 space-y-5">
            <div
              className={`p-3.5 rounded-xl border flex items-start gap-3 text-sm ${
                scheduleStatus.allowed
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              {scheduleStatus.allowed ? (
                <Clock className="w-5 h-5 shrink-0 text-emerald-700 mt-0.5" />
              ) : (
                <Lock className="w-5 h-5 shrink-0 text-red-700 mt-0.5" />
              )}
              <div>
                <div className="font-semibold">
                  {scheduleStatus.allowed ? 'Gerbang Terbuka' : 'Akses Ditutup Sementara'}
                </div>
                <div className="text-xs mt-0.5 opacity-90">
                  Jadwal: {scheduleStatus.reason} · Durasi: {settings.durationMinutes} menit
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="input-nis"
                  className="block text-sm font-semibold text-[#1B4332] mb-1.5"
                >
                  NIS (Nomor Induk Siswa)
                </label>
                <input
                  id="input-nis"
                  type="text"
                  value={nis}
                  onChange={(e) => setNis(e.target.value)}
                  placeholder="Masukkan NIS Anda"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-[#1B4332] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
              <div>
                <label
                  htmlFor="input-nisn"
                  className="block text-sm font-semibold text-[#1B4332] mb-1.5"
                >
                  NISN
                </label>
                <input
                  id="input-nisn"
                  type="text"
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value)}
                  placeholder="Masukkan NISN Anda"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-[#1B4332] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-800">
                {errorMsg}
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-1.5 text-xs text-[#40594D]">
                <ShieldCheck className="w-4 h-4 text-[#1B4332]" />
                <span>Paket Anti-Contek Otomatis</span>
              </div>
              <button
                type="submit"
                disabled={!scheduleStatus.allowed}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap shrink-0 ${
                  scheduleStatus.allowed
                    ? 'bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] shadow-xs'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                Masuk Lobi Ujian
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleAdminSubmit} className="p-6 space-y-4">
            <div>
              <label
                htmlFor="adm-username"
                className="block text-sm font-semibold text-[#1B4332] mb-1.5"
              >
                Username Guru / Admin
              </label>
              <input
                id="adm-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username guru atau admin"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label
                htmlFor="adm-password"
                className="block text-sm font-semibold text-[#1B4332] mb-1.5"
              >
                Kata Sandi
              </label>
              <input
                id="adm-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-800">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3] font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-[#F59E0B]" />
              Masuk Dashboard Guru / Admin
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
