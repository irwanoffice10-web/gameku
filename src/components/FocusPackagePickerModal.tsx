import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Filter,
  Play,
  X,
} from 'lucide-react';
import { ExamSettings, QuestionPackage, TargetClass } from '../types';
import { resolvePackageSubject } from '../utils/security';

interface FocusPackagePickerModalProps {
  open: boolean;
  packages: QuestionPackage[];
  settings: ExamSettings;
  onClose: () => void;
  onConfirm: (pkg: QuestionPackage, startQuestionIdx?: number) => void;
}

export const FocusPackagePickerModal: React.FC<FocusPackagePickerModalProps> = ({
  open,
  packages,
  settings,
  onClose,
  onConfirm,
}) => {
  const [gradeFilter, setGradeFilter] = useState<TargetClass>('Semua');
  const [subjectFilter, setSubjectFilter] = useState<string>('Semua');
  const [selectedPkgId, setSelectedPkgId] = useState<string>('');
  const [expandedPkgId, setExpandedPkgId] = useState<string | null>(null);

  const usablePackages = useMemo(() => {
    const withQuestions = packages.filter((p) => p.questions.length > 0);
    const activeOnly = withQuestions.filter((p) => p.active);
    return activeOnly.length > 0 ? activeOnly : withQuestions;
  }, [packages]);

  const distinctSubjects = useMemo(() => {
    return Array.from(new Set(usablePackages.map((p) => resolvePackageSubject(p))));
  }, [usablePackages]);

  const effectiveSubjectFilter =
    subjectFilter !== 'Semua' && distinctSubjects.includes(subjectFilter)
      ? subjectFilter
      : 'Semua';

  const filteredPackages = useMemo(() => {
    return usablePackages.filter((pkg) => {
      const gradeOk =
        gradeFilter === 'Semua' ||
        pkg.targetGrade === gradeFilter ||
        pkg.targetGrade === 'Semua';
      const subjectOk =
        effectiveSubjectFilter === 'Semua' ||
        resolvePackageSubject(pkg) === effectiveSubjectFilter;
      return gradeOk && subjectOk;
    });
  }, [usablePackages, gradeFilter, effectiveSubjectFilter]);

  const activeSelection =
    filteredPackages.find((p) => p.id === selectedPkgId) || filteredPackages[0] || null;

  if (!open) return null;

  const showSubjects = settings.showSubjectsOnLanding !== false && distinctSubjects.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="public-focus-picker-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
    >
      <div className="bg-white border border-[#DCEFF2] rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5 text-[#FEF08A]" />
            </div>
            <div className="min-w-0">
              <h2
                id="public-focus-picker-title"
                className="text-lg sm:text-xl font-bold font-display truncate"
              >
                Mode Fokus — Pilih Kelas &amp; Paket Soal
              </h2>
              <p className="text-xs text-[#CCFBF1] mt-0.5">
                Pilih jenjang kelas dan paket dari Multi Paket Soal untuk langsung dikerjakan tanpa login.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pemilih paket Mode Fokus"
            className="p-2 rounded-lg bg-white/15 hover:bg-white/25 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar: Kelas & Mapel */}
        <div className="px-5 py-3.5 bg-[#F4FBFB] border-b border-[#DCEFF2] flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-[180px]">
            <Filter className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
            <label htmlFor="focus-grade-select" className="text-xs font-bold text-[#134E4A] whitespace-nowrap">
              Pilih Kelas:
            </label>
            <select
              id="focus-grade-select"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value as TargetClass)}
              className="flex-1 px-3 py-1.5 rounded-lg border border-[#B5E2DF] bg-white text-xs sm:text-sm font-semibold text-[#134E4A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
            >
              <option value="Semua">Semua Kelas</option>
              <option value="X">Kelas X</option>
              <option value="XI">Kelas XI</option>
              <option value="XII">Kelas XII</option>
            </select>
          </div>

          {showSubjects && (
            <div className="flex items-center gap-2 flex-1 min-w-[180px]">
              <BookOpen className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
              <label htmlFor="focus-subject-select" className="text-xs font-bold text-[#134E4A] whitespace-nowrap">
                Mapel:
              </label>
              <select
                id="focus-subject-select"
                value={effectiveSubjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg border border-[#B5E2DF] bg-white text-xs sm:text-sm font-semibold text-[#134E4A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
              >
                <option value="Semua">Semua Mata Pelajaran</option>
                {distinctSubjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Package & Question List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#F8FAFC]">
          {filteredPackages.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#4B6B68] border border-dashed border-[#CBD5E1] rounded-xl bg-white">
              Belum ada paket soal dengan butir pertanyaan untuk filter kelas yang dipilih.
            </div>
          ) : (
            filteredPackages.map((pkg) => {
              const isSelected = activeSelection?.id === pkg.id;
              const isExpanded = expandedPkgId === pkg.id;
              const sessionLimit = Math.min(pkg.questionsPerSession, pkg.questions.length);
              const visibleQuestions = pkg.questions.slice(0, sessionLimit);
              const pkgSubject = resolvePackageSubject(pkg);

              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPkgId(pkg.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPkgId(pkg.id);
                    }
                  }}
                  className={`rounded-xl border transition-all cursor-pointer overflow-hidden ${
                    isSelected
                      ? 'bg-[#F0FDFA] border-[#0D9488] ring-1 ring-[#0D9488]'
                      : 'bg-white border-[#E2E8F0] hover:border-[#5EEAD4]'
                  }`}
                >
                  <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569]">
                        <span className="text-[#0D9488]">{pkgSubject}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[#1D4ED8]">{pkg.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>Kelas {pkg.targetGrade}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{sessionLimit} Soal</span>
                        {!pkg.active && (
                          <span className="text-amber-700 font-bold">(Draf)</span>
                        )}
                      </div>
                      <div className="font-bold text-sm sm:text-base text-[#134E4A]">
                        {pkg.title}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isSelected && (
                        <CheckCircle2
                          className="w-5 h-5 text-[#0D9488] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPkgId(pkg.id);
                          setExpandedPkgId((prev) => (prev === pkg.id ? null : pkg.id));
                        }}
                        className="px-3 py-2 rounded-lg border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] text-xs font-semibold text-[#334155] inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        {isExpanded ? (
                          <>
                            Tutup Soal <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            Pilih Soal <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onConfirm(pkg, 0);
                        }}
                        className={`px-3.5 py-2 rounded-lg font-bold text-xs inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'bg-[#0D9488] hover:bg-[#0F766E] text-white'
                            : 'bg-[#E2E8F0] hover:bg-[#CCFBF1] text-[#134E4A]'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Kerjakan
                      </button>
                    </div>
                  </div>

                  {/* Expandable question list so user can pick a specific question directly */}
                  {isExpanded && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="px-4 pb-4 pt-2 border-t border-[#CBECE9] bg-white/80 space-y-2"
                    >
                      <div className="text-[11px] font-bold text-[#0F766E]">
                        Klik salah satu nomor/butir soal untuk langsung memulai dari soal tersebut:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
                        {visibleQuestions.map((q, idx) => (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => onConfirm(pkg, idx)}
                            className="text-left p-2.5 rounded-lg border border-[#DCEFF2] bg-white hover:bg-[#F0FDFA] hover:border-[#0D9488] transition-colors flex items-start gap-2.5"
                          >
                            <span className="w-6 h-6 rounded-md bg-[#0D9488] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-[#0F766E] truncate">
                                {q.cognitiveLevel} · {q.topic}
                              </div>
                              <div className="text-xs text-[#334155] line-clamp-2 leading-snug mt-0.5">
                                {q.prompt}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-xs font-semibold text-[#475569]"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={!activeSelection}
            onClick={() => activeSelection && onConfirm(activeSelection, 0)}
            className="px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-50 text-white font-bold text-sm inline-flex items-center gap-2 shadow-xs transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            Mulai Mode Fokus
          </button>
        </div>
      </div>
    </div>
  );
};
