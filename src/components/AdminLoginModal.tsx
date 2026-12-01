import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { ActiveAdminSession, TeacherAccount } from '../types';
import { simpleHash } from '../utils/security';

interface AdminLoginModalProps {
  open: boolean;
  accounts: TeacherAccount[];
  onClose: () => void;
  onLoginSuccess: (session: ActiveAdminSession) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  open,
  accounts,
  onClose,
  onLoginSuccess,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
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

    onLoginSuccess({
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
      aria-labelledby="admin-login-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2118]/70 backdrop-blur-xs p-4"
    >
      <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
        <div className="px-6 py-5 bg-[#1B4332] text-[#FDF6E3] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-[#F59E0B]" />
            <div>
              <h2 id="admin-login-title" className="text-lg font-bold">
                Portal Guru & Administrator
              </h2>
              <p className="text-xs text-[#FDF6E3]/80">
                Akses pengelolaan bank soal, siswa, dan rekap nilai
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal login"
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="adm-username" className="block text-sm font-semibold text-[#1B4332] mb-1.5">
              Username
            </label>
            <input
              id="adm-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username guru/admin"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8CEB4] text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div>
            <label htmlFor="adm-password" className="block text-sm font-semibold text-[#1B4332] mb-1.5">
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
            className="w-full py-3 rounded-xl bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3] font-bold text-sm transition-colors"
          >
            Masuk Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};
