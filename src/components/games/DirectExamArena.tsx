import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flag,
  Layers,
  Lock,
  XCircle,
} from 'lucide-react';
import { AnswerRecord, Question, QuestionPackage, TargetClass } from '../../types';
import { soundEngine } from '../../utils/audio';
import { getOptionLetter, isMultiRowBS, resolvePackageSubject } from '../../utils/security';
import { StimulusRenderer } from '../StimulusRenderer';

export interface DirectExamItem {
  question: Question;
  shuffledOptions: string[];
  optionOrder: number[];
  shuffledCorrectIndices: number[];
}

interface DirectExamArenaProps {
  items: DirectExamItem[];
  answers: AnswerRecord[];
  onAnswerLocked: (item: DirectExamItem, selectedIndices: number[], isCorrect: boolean) => void;
  onFinish: () => void;
  availablePackages?: QuestionPackage[];
  currentPackage?: QuestionPackage;
  gradeFilter?: TargetClass;
  onGradeFilterChange?: (next: TargetClass) => void;
  onSelectPackage?: (pkg: QuestionPackage) => void;
  initialQuestionIdx?: number;
}

export const DirectExamArena: React.FC<DirectExamArenaProps> = ({
  items,
  answers,
  onAnswerLocked,
  onFinish,
  availablePackages,
  currentPackage,
  gradeFilter: controlledGradeFilter,
  onGradeFilterChange,
  onSelectPackage,
  initialQuestionIdx = 0,
}) => {
  const [localGradeFilter, setLocalGradeFilter] = useState<TargetClass>('Semua');
  const activeGradeFilter = controlledGradeFilter ?? localGradeFilter;
  const setGradeFilter = (next: TargetClass) => {
    if (onGradeFilterChange) onGradeFilterChange(next);
    else setLocalGradeFilter(next);
  };

  const [currentIdx, setCurrentIdx] = useState(() =>
    Math.max(0, Math.min(items.length - 1, initialQuestionIdx))
  );
  const currentItem = items[currentIdx];
  const existingRecord = answers.find((a) => a.questionId === currentItem?.question.id);

  const [selected, setSelected] = useState<number[]>([]);
  const [bsSelections, setBsSelections] = useState<Record<number, number>>({});

  useEffect(() => {
    if (!currentItem) return;
    if (existingRecord) {
      setSelected(existingRecord.selectedIndices);
      const map: Record<number, number> = {};
      existingRecord.selectedIndices.forEach((v, idx) => {
        if (v === 0 || v === 1) map[idx] = v;
      });
      setBsSelections(map);
    } else {
      setSelected([]);
      setBsSelections({});
    }
  }, [currentIdx, currentItem?.question.id]);

  if (!currentItem) return null;

  const { question, shuffledOptions, shuffledCorrectIndices } = currentItem;
  const multiRowBS = isMultiRowBS(question.type, shuffledOptions);
  const isLocked = Boolean(existingRecord);

  const toggleChoice = (idx: number) => {
    if (isLocked) return;
    if (question.type === 'PG' || question.type === 'BS') {
      setSelected([idx]);
    } else {
      setSelected((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx].sort((a, b) => a - b)
      );
    }
  };

  const setBsRowChoice = (rowIdx: number, value: 0 | 1) => {
    if (isLocked) return;
    setBsSelections((prev) => ({ ...prev, [rowIdx]: value }));
  };

  const canSubmit = multiRowBS
    ? shuffledOptions.every((_, idx) => bsSelections[idx] === 0 || bsSelections[idx] === 1)
    : selected.length > 0;

  const handleLock = () => {
    if (isLocked || !canSubmit) return;

    let finalSelection: number[] = [];
    let ok = false;

    if (multiRowBS) {
      finalSelection = shuffledOptions.map((_, idx) => bsSelections[idx]);
      ok =
        finalSelection.length === shuffledCorrectIndices.length &&
        finalSelection.every((val, idx) => val === shuffledCorrectIndices[idx]);
    } else {
      finalSelection = [...selected].sort((a, b) => a - b);
      const sortedCorrect = [...shuffledCorrectIndices].sort((a, b) => a - b);
      ok =
        finalSelection.length === sortedCorrect.length &&
        finalSelection.every((val, i) => val === sortedCorrect[i]);
    }

    if (ok) soundEngine.playCorrect();
    else soundEngine.playWrong();

    onAnswerLocked(currentItem, finalSelection, ok);
  };

  const filteredPackages =
    availablePackages && availablePackages.length > 0
      ? availablePackages.filter(
          (p) =>
            activeGradeFilter === 'Semua' ||
            p.targetGrade === activeGradeFilter ||
            p.targetGrade === 'Semua'
        )
      : [];

  return (
    <div className="h-full overflow-y-auto bg-[#FDF6E3] text-[#1B4332] p-3 sm:p-6">
      <div className="max-w-5xl mx-auto space-y-4 pb-10">
        {/* Multi Paket Soal & Kelas Switcher */}
        {availablePackages && availablePackages.length > 1 && currentPackage && onSelectPackage && (
          <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-3.5 sm:p-4 shadow-xs flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1B4332] shrink-0">
              <Layers className="w-4 h-4 text-[#0D9488]" />
              <span>Multi Paket Soal:</span>
            </div>
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-4">
                <select
                  aria-label="Pilih kelas paket soal"
                  value={activeGradeFilter}
                  onChange={(e) => {
                    const nextGrade = e.target.value as TargetClass;
                    setGradeFilter(nextGrade);
                    const matching = availablePackages.filter(
                      (p) =>
                        nextGrade === 'Semua' ||
                        p.targetGrade === nextGrade ||
                        p.targetGrade === 'Semua'
                    );
                    if (matching.length > 0 && !matching.some((p) => p.id === currentPackage.id)) {
                      onSelectPackage(matching[0]);
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-[#D8CEB4] bg-white text-xs font-semibold text-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                >
                  <option value="Semua">Semua Kelas</option>
                  <option value="X">Kelas X</option>
                  <option value="XI">Kelas XI</option>
                  <option value="XII">Kelas XII</option>
                </select>
              </div>
              <div className="sm:col-span-8">
                <select
                  aria-label="Pilih paket soal yang dikerjakan"
                  value={currentPackage.id}
                  onChange={(e) => {
                    const picked = availablePackages.find((p) => p.id === e.target.value);
                    if (picked) onSelectPackage(picked);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-[#D8CEB4] bg-white text-xs font-semibold text-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                >
                  {(filteredPackages.length > 0 ? filteredPackages : availablePackages).map((p) => (
                    <option key={p.id} value={p.id}>
                      [{p.code}] {p.title} ({resolvePackageSubject(p)} · Kelas {p.targetGrade} ·{' '}
                      {Math.min(p.questionsPerSession, p.questions.length)} Soal)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Question Number Navigator */}
        <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-3.5 sm:p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-bold text-[#1B4332]">
              Navigasi Butir Soal ({answers.length}/{items.length} Terjawab)
            </span>
            <span className="text-[11px] text-[#40594D]">
              Klik nomor soal mana saja untuk mengerjakan langsung tanpa game
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {items.map((it, idx) => {
              const rec = answers.find((a) => a.questionId === it.question.id);
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={it.question.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold font-mono tabular-nums border transition-all ${
                    isCurrent
                      ? 'bg-[#F59E0B] text-[#1B4332] border-[#1B4332] ring-2 ring-[#F59E0B]/40'
                      : rec
                      ? rec.isCorrect
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-red-600 text-white border-red-700'
                      : 'bg-white text-[#1B4332] border-[#D8CEB4] hover:border-[#1B4332]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Question Card */}
        <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl overflow-hidden shadow-md">
          <div className="px-5 py-3.5 bg-[#1B4332] text-[#FDF6E3] flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs sm:text-sm font-bold text-[#FDE68A]">
              Soal {currentIdx + 1} dari {items.length} · {question.cognitiveLevel} · {question.topic}
            </div>
            <span className="px-2.5 py-0.5 rounded-md bg-white/15 text-xs font-semibold">
              {multiRowBS
                ? 'Benar / Salah (Tabel)'
                : question.type === 'PG'
                ? 'Pilihan Ganda'
                : question.type === 'PGK'
                ? 'PG Kompleks'
                : 'Benar / Salah'}
            </span>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {question.stimulus && (
              <div className="p-4 rounded-xl bg-[#FBF4DE] border border-[#E5DEC9] text-sm leading-relaxed text-[#2D4739]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#92400E] mb-1.5">
                  Stimulus Analisis
                </div>
                <StimulusRenderer text={question.stimulus} />
              </div>
            )}

            <div className="text-base sm:text-lg font-bold text-[#1B4332] leading-snug whitespace-pre-line">
              {question.prompt}
            </div>

            {multiRowBS ? (
              <div className="overflow-x-auto rounded-xl border border-[#D8CEB4] bg-white">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F0DB] border-b border-[#E5DEC9] text-[#1B4332]">
                      <th className="py-2.5 px-3 w-10 text-center font-bold">No.</th>
                      <th className="py-2.5 px-3 font-bold">Pernyataan</th>
                      <th className="py-2.5 px-3 w-24 text-center font-bold">Benar</th>
                      <th className="py-2.5 px-3 w-24 text-center font-bold">Salah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DEC9]">
                    {shuffledOptions.map((stmt, rowIdx) => {
                      const chosen = isLocked
                        ? existingRecord?.selectedIndices[rowIdx]
                        : bsSelections[rowIdx];
                      const correctVal = shuffledCorrectIndices[rowIdx];
                      const rowCorrect = isLocked && chosen === correctVal;
                      const rowWrong = isLocked && chosen !== correctVal;
                      return (
                        <tr
                          key={rowIdx}
                          className={
                            rowCorrect
                              ? 'bg-emerald-50/70'
                              : rowWrong
                              ? 'bg-red-50/70'
                              : 'hover:bg-[#FDF6E3]/60'
                          }
                        >
                          <td className="py-3 px-3 text-center font-mono font-bold text-xs text-[#40594D]">
                            {rowIdx + 1}
                          </td>
                          <td className="py-3 px-3 text-[#1B4332] leading-relaxed">{stmt}</td>
                          <td className="py-3 px-3 text-center">
                            <button
                              type="button"
                              disabled={isLocked}
                              onClick={() => setBsRowChoice(rowIdx, 1)}
                              className={`w-full py-1.5 px-2.5 rounded-lg border text-xs font-bold transition-colors ${
                                chosen === 1
                                  ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                                  : 'bg-white text-[#40594D] border-[#D8CEB4] hover:border-[#1B4332]'
                              }`}
                            >
                              Benar
                            </button>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <button
                              type="button"
                              disabled={isLocked}
                              onClick={() => setBsRowChoice(rowIdx, 0)}
                              className={`w-full py-1.5 px-2.5 rounded-lg border text-xs font-bold transition-colors ${
                                chosen === 0
                                  ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                                  : 'bg-white text-[#40594D] border-[#D8CEB4] hover:border-[#1B4332]'
                              }`}
                            >
                              Salah
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="space-y-2.5">
                {shuffledOptions.map((opt, idx) => {
                  const isPicked = isLocked
                    ? existingRecord?.selectedIndices.includes(idx)
                    : selected.includes(idx);
                  const isRight = shuffledCorrectIndices.includes(idx);

                  let cardStyle =
                    'bg-white border-[#D8CEB4] hover:border-[#1B4332] text-[#1B4332]';
                  if (isLocked) {
                    if (isRight) {
                      cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                    } else if (isPicked && !isRight) {
                      cardStyle = 'bg-red-50 border-red-400 text-red-900';
                    } else {
                      cardStyle = 'bg-white/60 border-[#E5DEC9] text-[#40594D] opacity-75';
                    }
                  } else if (isPicked) {
                    cardStyle = 'bg-[#FEF3C7] border-[#D97706] text-[#1B4332] ring-1 ring-[#F59E0B]';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isLocked}
                      onClick={() => toggleChoice(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${cardStyle}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                          isPicked
                            ? 'bg-[#1B4332] text-[#FDF6E3]'
                            : 'bg-[#FDF6E3] text-[#1B4332] border border-[#D8CEB4]'
                        }`}
                      >
                        {question.type === 'PGK' ? (isPicked ? '✓' : '') : getOptionLetter(idx)}
                      </span>
                      <span className="flex-1 text-sm leading-relaxed whitespace-pre-line">{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {isLocked && existingRecord && (
              <div
                className={`p-4 rounded-xl border space-y-2 ${
                  existingRecord.isCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-amber-50 border-amber-300 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {existingRecord.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      Jawaban Benar!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-red-600" />
                      Jawaban Belum Tepat
                    </>
                  )}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                  <strong>Pembahasan: </strong>
                  {question.explanation}
                </p>
              </div>
            )}

            {/* Navigation & Action Footer */}
            <div className="pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-3.5 py-2 rounded-xl border border-[#D8CEB4] bg-white hover:bg-[#FDF6E3] disabled:opacity-45 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  disabled={currentIdx >= items.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(items.length - 1, i + 1))}
                  className="px-3.5 py-2 rounded-xl border border-[#D8CEB4] bg-white hover:bg-[#FDF6E3] disabled:opacity-45 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  Berikutnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {!isLocked ? (
                  <button
                    type="button"
                    disabled={!canSubmit}
                    onClick={handleLock}
                    className={`px-5 py-2.5 rounded-xl font-bold text-sm inline-flex items-center gap-2 transition-colors ${
                      canSubmit
                        ? 'bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332]'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    Kunci Jawaban
                  </button>
                ) : currentIdx < items.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => i + 1)}
                    className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3] font-bold text-sm inline-flex items-center gap-2"
                  >
                    Lanjut Soal {currentIdx + 2}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onFinish}
                    className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm inline-flex items-center gap-2"
                  >
                    <Flag className="w-4 h-4" />
                    Selesai &amp; Lihat Hasil
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
