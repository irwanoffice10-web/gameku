import React, { useState } from 'react';
import { ArrowRight, Clock, Lock, ShieldCheck, UserCheck, X } from 'lucide-react';
import { ExamSettings, Student } from '../types';
import { isWithinSchedule } from '../utils/security';

interface StudentGateModalProps {
  open: boolean;
  students: Student[];
  settings: ExamSettings;
  onClose: () => void;
  onAuthenticated: (student: Student) => void;
}

export const StudentGateModal: React.FC<StudentGateModalProps> = ({
  open,
  students,
  settings,
  onClose,
  onAuthenticated,
}) => {
  const [nis, setNis] = useState('');
  const [nisn, setNisn] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!open) return null;

  const scheduleStatus = isWithinSchedule(settings);
  const demoSamples = [
    students.find((s) => s.grade === 'X'),
    students.find((s) => s.grade === 'XI'),
    students.find((s) => s.grade === 'XII'),
  ].filter(Boolean) as Student[];

  const handleSubmit = (e: React.FormEvent) => {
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

    const found = students.find(
      (s) => s.nis.trim() === cleanNis && s.nisn.trim() === cleanNisn
    );
    if (!found) {
      setErrorMsg('Kombinasi NIS dan NISN tidak ditemukan dalam database peserta.');
      return;
    }
    if (found.status && found.status.toLowerCase() === 'nonaktif') {
      setErrorMsg('Status peserta Nonaktif. Silakan hubungi Wali Kelas atau Admin.');
      return;
    }

    onAuthenticated(found);
  };

  const applyDemo = (s: Student) => {
    setNis(s.nis);
    setNisn(s.nisn);
    setErrorMsg('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2118]/70 backdrop-blur-xs p-4"
    >
      <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
        <div className="px-6 py-5 bg-[#1B4332] text-[#FDF6E3] flex items-center justify-between">
          <div>
            <h2 id="student-gate-title" className="text-xl font-bold">
              Gerbang Autentikasi Siswa
            </h2>
            <p className="text-xs text-[#FDF6E3]/80 mt-0.5">
              Verifikasi identitas peserta berbasis NIS & NISN
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup gerbang ujian"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Schedule banner */}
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
              <label htmlFor="input-nis" className="block text-sm font-semibold text-[#1B4332] mb-1.5">
                NIS (Nomor Induk Siswa)
              </label>
              <input
                id="input-nis"
                type="text"
                value={nis}
                onChange={(e) => setNis(e.target.value)}
                placeholder="Contoh: 240101"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-[#1B4332] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
            <div>
              <label htmlFor="input-nisn" className="block text-sm font-semibold text-[#1B4332] mb-1.5">
                NISN
              </label>
              <input
                id="input-nisn"
                type="text"
                value={nisn}
                onChange={(e) => setNisn(e.target.value)}
                placeholder="Contoh: 0081001001"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-[#1B4332] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-800">
              {errorMsg}
            </div>
          )}

          {/* Auto-fill demo student options */}
          {demoSamples.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#40594D] mb-2">
                <UserCheck className="w-4 h-4 text-[#1B4332]" />
                Isi Otomatis Akun Demo Pengujian:
              </div>
              <div className="flex flex-wrap gap-2">
                {demoSamples.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => applyDemo(s)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-[#D8CEB4] hover:border-[#1B4332] text-xs font-medium text-[#1B4332] transition-colors text-left"
                  >
                    Kelas {s.grade}: <span className="font-mono">{s.nis}</span>
                  </button>
                ))}
              </div>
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
      </div>
    </div>
  );
};
