import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Search, XCircle } from 'lucide-react';
import { Question } from '../types';
import { soundEngine } from '../utils/audio';
import { getOptionLetter, isMultiRowBS } from '../utils/security';
import { StimulusRenderer } from './StimulusRenderer';

interface QuestionModalProps {
  questionNumber: number;
  totalQuestions: number;
  question: Question;
  options: string[];
  correctIndices: number[];
  onAnswerLocked: (selectedIndices: number[], isCorrect: boolean) => void;
  onContinue: (isCorrect: boolean) => void;
}

export const QuestionModal: React.FC<QuestionModalProps> = ({
  questionNumber,
  totalQuestions,
  question,
  options,
  correctIndices,
  onAnswerLocked,
  onContinue,
}) => {
  const multiRowBS = isMultiRowBS(question.type, options);
  const [selected, setSelected] = useState<number[]>([]);
  const [bsRows, setBsRows] = useState<(number | null)[]>(() => options.map(() => null));
  const [locked, setLocked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [fontSize, setFontSize] = useState(15);

  useEffect(() => {
    setSelected([]);
    setBsRows(options.map(() => null));
    setLocked(false);
    setIsCorrect(false);
  }, [question.id, options]);

  const toggleOption = (idx: number) => {
    if (locked) return;
    if (question.type === 'PGK') {
      setSelected((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
      );
    } else {
      setSelected([idx]);
    }
  };

  const setBsRowChoice = (rowIdx: number, val: 0 | 1) => {
    if (locked) return;
    setBsRows((prev) => prev.map((cur, idx) => (idx === rowIdx ? val : cur)));
  };

  const allBsRowsSelected = multiRowBS && bsRows.length > 0 && bsRows.every((v) => v === 0 || v === 1);
  const canLock = multiRowBS ? allBsRowsSelected : selected.length > 0;

  const handleLockAnswer = () => {
    if (locked || !canLock) return;

    if (multiRowBS) {
      const chosen = bsRows.map((v) => (v === 1 ? 1 : 0));
      const matched =
        chosen.length === correctIndices.length &&
        chosen.every((val, i) => val === correctIndices[i]);

      setIsCorrect(matched);
      setLocked(true);
      if (matched) {
        soundEngine.playCorrect();
      } else {
        soundEngine.playWrong();
      }
      onAnswerLocked(chosen, matched);
      return;
    }

    const sortedSel = [...selected].sort((a, b) => a - b);
    const sortedCor = [...correctIndices].sort((a, b) => a - b);
    const matched =
      sortedSel.length === sortedCor.length &&
      sortedSel.every((val, i) => val === sortedCor[i]);

    setIsCorrect(matched);
    setLocked(true);

    if (matched) {
      soundEngine.playCorrect();
    } else {
      soundEngine.playWrong();
    }
    onAnswerLocked(sortedSel, matched);
  };

  const typeLabel =
    question.type === 'PG'
      ? 'Pilihan Ganda'
      : question.type === 'PGK'
      ? 'Pilihan Ganda Kompleks (Pilih Semua yang Benar)'
      : multiRowBS
      ? 'Benar atau Salah (Tandai Setiap Pernyataan)'
      : 'Benar / Salah';

  const bsSelectedCount = bsRows.filter((v) => v !== null).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2118]/80 backdrop-blur-xs p-3 sm:p-6"
    >
      <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#1B4332] text-[#FDF6E3] flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#FDE68A]">
              Prasasti {questionNumber} dari {totalQuestions} · Level {question.cognitiveLevel} · {question.topic}
            </div>
            <h2 id="question-modal-title" className="text-base sm:text-lg font-bold mt-0.5">
              {typeLabel}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(13, s - 1))}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1"
              title="Perkecil teks soal"
            >
              <Search className="w-3.5 h-3.5" />-
            </button>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(22, s + 1))}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1"
              title="Perbesar teks soal"
            >
              <Search className="w-3.5 h-3.5" />+
            </button>
          </div>
        </div>

        {/* Scrollable Question Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5" style={{ fontSize: `${fontSize}px` }}>
          {question.stimulus && (
            <div className="p-4 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] text-[#1B4332]">
              <div className="text-xs font-bold text-[#B45309] mb-2">STIMULUS DATA</div>
              <StimulusRenderer text={question.stimulus} />
            </div>
          )}

          <div className="font-semibold text-[#1B4332] leading-relaxed whitespace-pre-line">
            {question.prompt}
          </div>

          {/* Multi-Statement Benar / Salah Table (Identical to Naskah Soal PDF) */}
          {multiRowBS ? (
            <div className="overflow-x-auto rounded-xl border border-[#D8CEB4] bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#F7F0DB] border-b border-[#D8CEB4] text-[#1B4332] text-xs sm:text-sm">
                    <th className="py-3 px-3 w-12 text-center font-bold border-r border-[#E5DEC9]">No.</th>
                    <th className="py-3 px-4 font-bold border-r border-[#E5DEC9]">Pernyataan</th>
                    <th className="py-3 px-3 w-24 text-center font-bold border-r border-[#E5DEC9]">Benar</th>
                    <th className="py-3 px-3 w-24 text-center font-bold">Salah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DEC9]">
                  {options.map((stmt, rowIdx) => {
                    const userVal = bsRows[rowIdx];
                    const keyVal = correctIndices[rowIdx]; // 1 = Benar, 0 = Salah
                    const rowMatched = locked && userVal === keyVal;

                    return (
                      <tr
                        key={rowIdx}
                        className={
                          locked
                            ? rowMatched
                              ? 'bg-emerald-50/70'
                              : 'bg-red-50/70'
                            : rowIdx % 2 === 1
                            ? 'bg-[#FDF6E3]/35'
                            : 'bg-white'
                        }
                      >
                        <td className="py-3 px-3 text-center font-mono font-bold text-[#1B4332] align-top border-r border-[#E5DEC9]">
                          {rowIdx + 1}
                        </td>
                        <td className="py-3 px-4 text-[#1B4332] leading-relaxed align-top border-r border-[#E5DEC9]">
                          <div>{stmt}</div>
                          {locked && (
                            <div
                              className={`mt-1.5 text-xs font-bold ${
                                rowMatched ? 'text-emerald-700' : 'text-red-700'
                              }`}
                            >
                              Kunci: {keyVal === 1 ? 'Benar' : 'Salah'}
                              {!rowMatched && userVal !== null
                                ? ` (Pilihan Anda: ${userVal === 1 ? 'Benar' : 'Salah'})`
                                : ''}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 text-center align-middle border-r border-[#E5DEC9]">
                          <button
                            type="button"
                            disabled={locked}
                            aria-label={`Pernyataan ${rowIdx + 1} Benar`}
                            onClick={() => setBsRowChoice(rowIdx, 1)}
                            className={`w-9 h-9 rounded-lg border-2 inline-flex items-center justify-center transition-all ${
                              userVal === 1
                                ? locked
                                  ? keyVal === 1
                                    ? 'bg-emerald-600 border-emerald-700 text-white'
                                    : 'bg-red-600 border-red-700 text-white'
                                  : 'bg-[#1B4332] border-[#1B4332] text-[#FDF6E3]'
                                : locked && keyVal === 1
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                                : 'bg-white border-[#C8BEA4] hover:border-[#F59E0B] text-transparent'
                            }`}
                          >
                            <Check className="w-5 h-5" />
                          </button>
                        </td>
                        <td className="py-3 px-3 text-center align-middle">
                          <button
                            type="button"
                            disabled={locked}
                            aria-label={`Pernyataan ${rowIdx + 1} Salah`}
                            onClick={() => setBsRowChoice(rowIdx, 0)}
                            className={`w-9 h-9 rounded-lg border-2 inline-flex items-center justify-center transition-all ${
                              userVal === 0
                                ? locked
                                  ? keyVal === 0
                                    ? 'bg-emerald-600 border-emerald-700 text-white'
                                    : 'bg-red-600 border-red-700 text-white'
                                  : 'bg-[#1B4332] border-[#1B4332] text-[#FDF6E3]'
                                : locked && keyVal === 0
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                                : 'bg-white border-[#C8BEA4] hover:border-[#F59E0B] text-transparent'
                            }`}
                          >
                            <Check className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* Standard PG / PGK / Single-Statement BS Options */
            <div className="space-y-2.5">
              {options.map((opt, idx) => {
                const isSelected = selected.includes(idx);
                const isAnswerKey = correctIndices.includes(idx);

                let btnStyle = 'bg-white border-[#D8CEB4] text-[#1B4332] hover:border-[#F59E0B]';
                if (locked) {
                  if (isAnswerKey) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  } else if (isSelected && !isAnswerKey) {
                    btnStyle = 'bg-red-50 border-red-400 text-red-950';
                  } else {
                    btnStyle = 'bg-white/60 border-[#E5DEC9] text-[#40594D] opacity-75';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-[#FEF3C7] border-[#F59E0B] text-[#1B4332] ring-1 ring-[#F59E0B]';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={locked}
                    onClick={() => toggleOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${btnStyle}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border ${
                        isSelected
                          ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                          : 'bg-[#FDF6E3] text-[#1B4332] border-[#D8CEB4]'
                      }`}
                    >
                      {question.type === 'PGK' ? (
                        isSelected ? <Check className="w-4 h-4" /> : getOptionLetter(idx)
                      ) : question.type === 'BS' ? (
                        idx === 0 ? 'B' : 'S'
                      ) : (
                        getOptionLetter(idx)
                      )}
                    </span>
                    <span className="leading-relaxed flex-1 whitespace-pre-line">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Feedback & Explanation */}
          {locked && (
            <div
              className={`p-4 rounded-xl border space-y-2 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-red-50 border-red-200 text-red-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    <span>Jawaban Tepat! Prasasti Terbuka</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-red-700" />
                    <span>Kurang Tepat — Simak Pembahasan</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-line">{question.explanation}</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 bg-[#F7F0DB] border-t border-[#E5DEC9] flex items-center justify-between gap-3">
          <span className="text-xs text-[#40594D]">
            {locked
              ? 'Pembahasan telah dibuka'
              : multiRowBS
              ? `Terisi ${bsSelectedCount}/${options.length} pernyataan`
              : question.type === 'PGK'
              ? `Terpilih ${selected.length} opsi`
              : 'Pilih satu jawaban lalu kunci'}
          </span>

          {!locked ? (
            <button
              type="button"
              disabled={!canLock}
              onClick={handleLockAnswer}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-colors whitespace-nowrap shrink-0 ${
                canLock
                  ? 'bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3]'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              Kunci Jawaban
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onContinue(isCorrect)}
              className="px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              Lanjutkan Petualangan
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
