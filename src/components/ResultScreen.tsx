import React, { useState } from 'react';
import { Award, CheckCircle2, Download, GraduationCap, Home, Printer, XCircle } from 'lucide-react';
import { AnswerRecord, ExamResult } from '../types';
import {
  escapeHtml,
  formatBSAnswerList,
  formatTimeMMSS,
  getGameModeLabel,
  getOptionLetter,
  isMultiRowBS,
} from '../utils/security';
import { renderStimulusToSafeHtml, StimulusRenderer } from './StimulusRenderer';

interface ResultScreenProps {
  result: ExamResult;
  onReturnStudentLobby?: () => void;
  onReturnHome: () => void;
}

function formatRecordAnswer(a: AnswerRecord, indices: number[]): string {
  if (isMultiRowBS(a.type, a.options)) {
    return formatBSAnswerList(a.options, indices);
  }
  if (indices.length === 0) return 'Tidak dijawab';
  return indices.map((i) => `${getOptionLetter(i)}. ${a.options[i] ?? ''}`).join('; ');
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onReturnStudentLobby,
  onReturnHome,
}) => {
  const [filter, setFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  const filteredAnswers = result.answers.filter((a) => {
    if (filter === 'wrong') return !a.isCorrect;
    if (filter === 'correct') return a.isCorrect;
    return true;
  });

  const handleDownloadHtml = () => {
    const rowsHtml = result.answers
      .map((a, idx) => {
        const chosen = formatRecordAnswer(a, a.selectedIndices);
        const correct = formatRecordAnswer(a, a.correctIndices);
        return `
          <div style="border:1px solid #d8ceb4;border-radius:12px;padding:16px;margin-bottom:14px;background:#fff;">
            <div style="font-size:12px;color:#64748b;margin-bottom:6px;">
              Soal ${idx + 1} · Level ${escapeHtml(a.cognitiveLevel)} · ${escapeHtml(a.topic)} ·
              <strong style="color:${a.isCorrect ? '#047857' : '#b91c1c'};">${a.isCorrect ? 'BENAR' : 'SALAH'}</strong>
            </div>
            ${a.stimulus ? `<div style="background:#fdf6e3;padding:10px;border-radius:8px;margin-bottom:10px;font-size:13px;">${renderStimulusToSafeHtml(a.stimulus)}</div>` : ''}
            <div style="font-weight:600;margin-bottom:8px;white-space:pre-line;">${escapeHtml(a.prompt)}</div>
            <div style="font-size:13px;margin-bottom:4px;white-space:pre-line;"><strong>Jawaban Anda:</strong> ${escapeHtml(chosen)}</div>
            <div style="font-size:13px;margin-bottom:8px;color:#047857;white-space:pre-line;"><strong>Kunci Jawaban:</strong> ${escapeHtml(correct)}</div>
            <div style="font-size:13px;background:#f8fafc;padding:10px;border-radius:8px;white-space:pre-line;"><strong>Pembahasan:</strong> ${escapeHtml(a.explanation)}</div>
          </div>
        `;
      })
      .join('');

    const htmlDoc = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<title>Pembahasan TKA - ${escapeHtml(result.studentName)}</title>
<style>
  body{font-family:system-ui,-apple-system,sans-serif;background:#fdf6e3;color:#1b4332;padding:24px;max-width:860px;margin:0 auto;line-height:1.55;}
  h1{margin:0 0 6px 0;}
</style>
</head>
<body>
  <h1>Laporan Hasil & Pembahasan NusaQuest TKA</h1>
  <p style="font-size:14px;">
    <strong>Nama:</strong> ${escapeHtml(result.studentName)} (Kelas ${escapeHtml(result.grade)} · NIS ${escapeHtml(result.nis)} / NISN ${escapeHtml(result.nisn)})<br/>
    <strong>Paket:</strong> ${escapeHtml(result.packageCode)} — ${escapeHtml(result.packageTitle)}<br/>
    <strong>Mode Game:</strong> ${escapeHtml(getGameModeLabel(result.gameMode))}<br/>
    <strong>Nilai Akhir:</strong> ${result.score}/100 (<strong>${escapeHtml(result.status)}</strong> · KKM 75) · Benar ${result.correctCount}/${result.totalQuestions}
  </p>
  <hr style="border:none;border-top:1px solid #d8ceb4;margin:18px 0;" />
  ${rowsHtml}
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Pembahasan_TKA_${result.nis}_${result.packageCode}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FDF6E3] text-[#1B4332] py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Summary Banner */}
        <section className="bg-[#1B4332] text-[#FDF6E3] rounded-2xl p-6 sm:p-8 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#FDE68A]">
                Hasil Akhir Ekspedisi TKA · {result.packageCode}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">{result.studentName}</h1>
              <p className="text-sm text-[#FDF6E3]/80">
                Kelas {result.grade} · NIS {result.nis} / NISN {result.nisn} ·{' '}
                {getGameModeLabel(result.gameMode)}
              </p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl px-6 py-4 text-center shrink-0">
              <div className="text-xs text-[#FDE68A]">Nilai Akhir (KKM 75)</div>
              <div className="font-display text-4xl font-bold tabular-nums mt-0.5">
                {result.score}
              </div>
              <div
                className={`mt-1 inline-flex items-center gap-1 text-xs font-bold ${
                  result.status === 'TUNTAS' ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                <Award className="w-4 h-4" />
                {result.status}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-xs text-[#FDF6E3]/70">Jawaban Benar</div>
              <div className="font-bold font-mono tabular-nums text-emerald-300">
                {result.correctCount} Soal
              </div>
            </div>
            <div>
              <div className="text-xs text-[#FDF6E3]/70">Jawaban Salah</div>
              <div className="font-bold font-mono tabular-nums text-amber-300">
                {result.wrongCount} Soal
              </div>
            </div>
            <div>
              <div className="text-xs text-[#FDF6E3]/70">Total Soal</div>
              <div className="font-bold font-mono tabular-nums">{result.totalQuestions} Butir</div>
            </div>
            <div>
              <div className="text-xs text-[#FDF6E3]/70">Durasi Pengerjaan</div>
              <div className="font-bold font-mono tabular-nums">
                {formatTimeMMSS(result.durationUsedSeconds)}
              </div>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#EAE0C3] rounded-xl">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                filter === 'all' ? 'bg-[#1B4332] text-[#FDF6E3]' : 'text-[#1B4332]'
              }`}
            >
              Semua ({result.answers.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('wrong')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                filter === 'wrong' ? 'bg-[#1B4332] text-[#FDF6E3]' : 'text-[#1B4332]'
              }`}
            >
              Hanya Salah ({result.answers.filter((a) => !a.isCorrect).length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('correct')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                filter === 'correct' ? 'bg-[#1B4332] text-[#FDF6E3]' : 'text-[#1B4332]'
              }`}
            >
              Hanya Benar ({result.answers.filter((a) => a.isCorrect).length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="px-4 py-2 rounded-xl bg-white border border-[#D8CEB4] hover:bg-[#F5EDD6] text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              Unduh Pembahasan (.html)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-white border border-[#D8CEB4] hover:bg-[#F5EDD6] text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              Cetak Hasil & Pembahasan
            </button>
            {onReturnStudentLobby && (
              <button
                type="button"
                onClick={onReturnStudentLobby}
                className="px-4 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143325] text-[#FDF6E3] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <GraduationCap className="w-4 h-4" />
                Beranda Siswa
              </button>
            )}
            <button
              type="button"
              onClick={onReturnHome}
              className="px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Home className="w-4 h-4" />
              Home
            </button>
          </div>
        </div>

        {/* Answer Review List */}
        <section className="space-y-4">
          {filteredAnswers.length === 0 ? (
            <div className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-8 text-center text-sm text-[#40594D]">
              Tidak ada butir soal pada kategori filter ini.
            </div>
          ) : (
            filteredAnswers.map((a, idx) => (
              <article
                key={`${a.questionId}-${idx}`}
                className="bg-[#FFFDF7] border border-[#E5DEC9] rounded-2xl p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#40594D]">
                    Level {a.cognitiveLevel} · {a.topic} · {a.type}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      a.isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {a.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> BENAR
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> SALAH
                      </>
                    )}
                  </span>
                </div>

                {a.stimulus && (
                  <div className="p-3.5 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] text-xs sm:text-sm text-[#2D4739]">
                    <StimulusRenderer text={a.stimulus} compact />
                  </div>
                )}

                <h3 className="font-bold text-base text-[#1B4332] whitespace-pre-line">{a.prompt}</h3>

                {isMultiRowBS(a.type, a.options) && (
                  <div className="overflow-x-auto rounded-xl border border-[#E5DEC9] bg-white text-xs">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="bg-[#F7F0DB] border-b border-[#E5DEC9] text-[#1B4332]">
                          <th className="py-2 px-2.5 w-10 text-center">No.</th>
                          <th className="py-2 px-3">Pernyataan</th>
                          <th className="py-2 px-2.5 w-20 text-center">Jawaban</th>
                          <th className="py-2 px-2.5 w-20 text-center">Kunci</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5DEC9]">
                        {a.options.map((stmt, rIdx) => {
                          const userV = a.selectedIndices[rIdx];
                          const keyV = a.correctIndices[rIdx];
                          const ok = userV === keyV;
                          return (
                            <tr key={rIdx} className={ok ? 'bg-emerald-50/50' : 'bg-red-50/50'}>
                              <td className="py-2 px-2.5 text-center font-mono font-bold">{rIdx + 1}</td>
                              <td className="py-2 px-3">{stmt}</td>
                              <td className="py-2 px-2.5 text-center font-semibold">
                                {userV === 1 ? 'Benar' : userV === 0 ? 'Salah' : '-'}
                              </td>
                              <td className="py-2 px-2.5 text-center font-bold text-emerald-800">
                                {keyV === 1 ? 'Benar' : 'Salah'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-white border border-[#E5DEC9]">
                    <span className="font-semibold text-[#40594D] block mb-0.5">Jawaban Anda:</span>
                    <span className="font-medium text-[#1B4332] whitespace-pre-line">
                      {formatRecordAnswer(a, a.selectedIndices)}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <span className="font-semibold text-emerald-800 block mb-0.5">Kunci Jawaban:</span>
                    <span className="font-medium text-emerald-950 whitespace-pre-line">
                      {formatRecordAnswer(a, a.correctIndices)}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F7F0DB]/70 text-xs sm:text-sm text-[#2D4739] leading-relaxed whitespace-pre-line">
                  <strong className="text-[#1B4332]">Pembahasan: </strong>
                  {a.explanation}
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
};
