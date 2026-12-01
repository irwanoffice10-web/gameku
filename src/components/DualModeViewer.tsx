import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { MaterialItem } from '../types';
import { getEmbeddableDocumentUrl, sanitizeUrl } from '../utils/security';
import { PdfCanvasViewer } from './PdfCanvasViewer';

interface DualModeViewerProps {
  material: MaterialItem;
  onClose: () => void;
}

function isPdfSource(url: string, mime?: string, fileName?: string): boolean {
  if (!url) return false;
  if (mime?.toLowerCase().includes('pdf')) return true;
  if (url.startsWith('data:application/pdf')) return true;
  if (fileName?.toLowerCase().endsWith('.pdf')) return true;
  return /\.pdf($|[?#])/i.test(url);
}

export const DualModeViewer: React.FC<DualModeViewerProps> = ({ material, onClose }) => {
  const [mode, setMode] = useState<'interactive' | 'document'>('interactive');
  const [fontSize, setFontSize] = useState<number>(15);
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const embedDoc = getEmbeddableDocumentUrl(material.externalUrl);
  const safeUploadedUrl = sanitizeUrl(material.uploadedDataUrl);
  const uploadedIsPdf = isPdfSource(
    safeUploadedUrl,
    material.uploadedMimeType,
    material.uploadedFileName
  );
  const externalIsPdf =
    embedDoc?.kind === 'external' && isPdfSource(embedDoc.openUrl);
  const hasAnyDocument = Boolean(safeUploadedUrl || embedDoc || material.htmlContent);

  const driveKindLabel =
    embedDoc?.kind === 'drive-folder'
      ? 'Folder Google Drive'
      : embedDoc?.kind === 'drive-file'
      ? 'Berkas Google Drive'
      : embedDoc?.kind === 'google-doc'
      ? 'Google Docs'
      : embedDoc?.kind === 'google-sheet'
      ? 'Google Sheets'
      : embedDoc?.kind === 'google-slide'
      ? 'Google Slides'
      : 'Dokumen Eksternal';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0D2118]/75 backdrop-blur-xs ${
        isFullscreen ? 'p-0' : 'p-2 sm:p-4'
      }`}
    >
      <div
        className={`bg-[#FFFDF7] border border-[#E5DEC9] flex flex-col shadow-2xl overflow-hidden transition-all ${
          isFullscreen
            ? 'w-screen h-screen rounded-none max-w-none max-h-none'
            : 'w-[96vw] max-w-7xl h-[93vh] rounded-2xl'
        }`}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#1B4332] text-[#FDF6E3] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="text-xs text-[#FDE68A] font-medium">
              {material.subject} · Target: Kelas {material.targetGrade}
            </div>
            <h3 id="viewer-title" className="text-base sm:text-xl font-bold mt-0.5 truncate">
              {material.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsFullscreen((v) => !v)}
              aria-label={isFullscreen ? 'Perkecil jendela materi' : 'Perluas layar penuh'}
              title={isFullscreen ? 'Perkecil Jendela' : 'Layar Penuh'}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup penampil materi"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Toolbar: Dual Mode Toggle & Text Size */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#F7F0DB] border-b border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-[#EAE0C3] rounded-lg">
            <button
              type="button"
              onClick={() => setMode('interactive')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'interactive'
                  ? 'bg-[#1B4332] text-[#FDF6E3] shadow-xs'
                  : 'text-[#1B4332] hover:bg-white/50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Sajian Interaktif
            </button>
            <button
              type="button"
              onClick={() => setMode('document')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'document'
                  ? 'bg-[#1B4332] text-[#FDF6E3] shadow-xs'
                  : 'text-[#1B4332] hover:bg-white/50'
              }`}
            >
              <FileText className="w-4 h-4" />
              Dokumen Asli (PDF / Drive / HTML)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#40594D]">Ukuran Teks:</span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(13, s - 1))}
              className="px-2.5 py-1 text-xs font-bold rounded-md bg-white border border-[#D8CEB4] text-[#1B4332] hover:bg-[#FDF6E3]"
            >
              A-
            </button>
            <span className="text-xs font-mono tabular-nums w-8 text-center">{fontSize}</span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(22, s + 1))}
              className="px-2.5 py-1 text-xs font-bold rounded-md bg-white border border-[#D8CEB4] text-[#1B4332] hover:bg-[#FDF6E3]"
            >
              A+
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div
          className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6"
          style={{ fontSize: `${fontSize}px` }}
        >
          {mode === 'interactive' ? (
            <>
              <div className="p-4 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-1">Ringkasan Materi</h4>
                  <p className="text-[#2D4739] leading-relaxed">{material.summary}</p>
                </div>
                {hasAnyDocument && (
                  <button
                    type="button"
                    onClick={() => setMode('document')}
                    className="px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs sm:text-sm inline-flex items-center gap-2 shrink-0 self-start sm:self-center shadow-xs"
                  >
                    <FileText className="w-4 h-4" />
                    Buka PDF / Dokumen Asli
                  </button>
                )}
              </div>

              {material.kisiKisi.length > 0 && (
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-2.5">Kisi-Kisi Indikator HOTS</h4>
                  <ul className="space-y-2">
                    {material.kisiKisi.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#E5DEC9] text-[#2D4739]"
                      >
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F59E0B]/20 text-[#92400E] shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-bold text-[#1B4332] mb-2.5">Uraian Konsep (Akordeon)</h4>
                <div className="space-y-2.5">
                  {material.sections.map((sec, idx) => {
                    const isOpen = openIndices.includes(idx);
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[#E5DEC9] bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleIndex(idx)}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 font-semibold text-[#1B4332] hover:bg-[#FDF6E3]/60 transition-colors"
                        >
                          <span>{sec.title}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 text-[#2D4739] leading-relaxed border-t border-[#F3ECE0]">
                            {sec.content}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-5">
              {safeUploadedUrl && (
                <div className="rounded-xl border border-[#E5DEC9] bg-white p-3 sm:p-4 space-y-3">
                  {uploadedIsPdf ? (
                    <PdfCanvasViewer
                      source={safeUploadedUrl}
                      title={material.title}
                      fileName={material.uploadedFileName}
                    />
                  ) : material.uploadedMimeType?.startsWith('image/') ? (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#1B4332]">
                          Berkas Terlampir: {material.uploadedFileName || 'Gambar'}
                        </span>
                        <a
                          href={safeUploadedUrl}
                          download={material.uploadedFileName || 'dokumen-nusaquest'}
                          className="text-xs font-semibold text-[#1B4332] underline hover:text-[#D97706]"
                        >
                          Unduh Berkas
                        </a>
                      </div>
                      <img
                        src={safeUploadedUrl}
                        alt={material.title}
                        className="max-h-[70vh] w-auto mx-auto rounded-lg border border-[#E5DEC9]"
                      />
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#1B4332]">
                          Berkas Terlampir: {material.uploadedFileName || 'Dokumen'}
                        </span>
                        <a
                          href={safeUploadedUrl}
                          download={material.uploadedFileName || 'dokumen-nusaquest'}
                          className="text-xs font-semibold text-[#1B4332] underline hover:text-[#D97706]"
                        >
                          Unduh Berkas
                        </a>
                      </div>
                      <iframe
                        title={material.title}
                        src={safeUploadedUrl}
                        className="w-full h-[68vh] min-h-[460px] rounded-lg border border-[#E5DEC9]"
                      />
                    </>
                  )}
                </div>
              )}

              {embedDoc && (
                <div className="rounded-xl border border-[#E5DEC9] bg-white p-3 sm:p-4 space-y-3">
                  {externalIsPdf ? (
                    <PdfCanvasViewer
                      source={embedDoc.openUrl}
                      title={material.title}
                    />
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#1B4332]">
                            Pratinjau {driveKindLabel}
                          </div>
                          <div className="text-xs text-[#40594D] truncate max-w-xl">
                            {embedDoc.openUrl}
                          </div>
                        </div>
                        <a
                          href={embedDoc.openUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1B4332] text-[#FDF6E3] text-xs font-semibold hover:bg-[#143325] transition-colors whitespace-nowrap shrink-0"
                        >
                          Buka di Tab Baru <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <iframe
                        title={`Pratinjau ${material.title}`}
                        src={embedDoc.embedUrl}
                        allow="autoplay"
                        className="w-full h-[68vh] min-h-[480px] rounded-lg border border-[#E5DEC9] bg-[#FDF6E3]/40"
                      />
                      <p className="text-[11px] text-[#40594D]">
                        Tip: Pastikan pengaturan berbagi tautan Google Drive diatur ke{' '}
                        <strong>&ldquo;Siapa saja yang memiliki link (Pelihat / Viewer)&rdquo;</strong>{' '}
                        agar dokumen tampil penuh di sini.
                      </p>
                    </>
                  )}
                </div>
              )}

              {material.htmlContent ? (
                <div className="rounded-xl border border-[#E5DEC9] bg-white overflow-hidden">
                  <div className="px-4 py-2 bg-[#FDF6E3] border-b border-[#E5DEC9] text-xs font-semibold text-[#40594D]">
                    Pratinjau Dokumen HTML Terstruktur
                  </div>
                  <iframe
                    title={`Dokumen ${material.title}`}
                    sandbox=""
                    srcDoc={`<!doctype html><html><head><style>body{font-family:system-ui,-apple-system,sans-serif;color:#1B4332;padding:20px;line-height:1.65;font-size:${fontSize}px;margin:0;background:#fff;}h3{margin-top:0;color:#1B4332;}ul,ol{padding-left:20px;}</style></head><body>${material.htmlContent}</body></html>`}
                    className="w-full min-h-[300px] border-0"
                  />
                </div>
              ) : (
                !embedDoc &&
                !safeUploadedUrl && (
                  <div className="p-8 text-center rounded-xl border border-dashed border-[#D8CEB4] bg-[#FDF6E3]/60 text-sm text-[#40594D]">
                    Belum ada lampiran PDF/Drive atau dokumen HTML pada materi ini. Anda tetap dapat
                    mempelajari uraian lengkap di tab <strong>Sajian Interaktif</strong>.
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
