import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  FileText,
  Layers,
  ListChecks,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import { MaterialItem } from '../types';
import { getEmbeddableDocumentUrl, sanitizeUrl } from '../utils/security';
import { PdfCanvasViewer } from './PdfCanvasViewer';

interface DualModeViewerProps {
  material: MaterialItem;
  onClose: () => void;
}

interface ParsedQuizBlock {
  kind: 'quiz';
  id: string;
  number: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface ParsedRevealBlock {
  kind: 'reveal';
  title: string;
  body: string;
}

interface ParsedTableBlock {
  kind: 'table';
  headers: string[];
  rows: string[][];
}

interface ParsedChecklistBlock {
  kind: 'checklist';
  items: { key: string; label: string }[];
}

interface ParsedCalloutBlock {
  kind: 'callout';
  lines: string[];
}

interface ParsedListBlock {
  kind: 'list';
  ordered: boolean;
  items: string[];
}

type DocBlock =
  | { kind: 'h3' | 'h4'; text: string }
  | { kind: 'hr' }
  | { kind: 'paragraph'; text: string }
  | ParsedTableBlock
  | ParsedChecklistBlock
  | ParsedCalloutBlock
  | ParsedListBlock
  | ParsedQuizBlock
  | ParsedRevealBlock;

function isPdfSource(url: string, mime?: string, fileName?: string): boolean {
  if (!url) return false;
  if (mime?.toLowerCase().includes('pdf')) return true;
  if (url.startsWith('data:application/pdf')) return true;
  if (fileName?.toLowerCase().endsWith('.pdf')) return true;
  return /\.pdf($|[?#])/i.test(url);
}

function renderInlineFormatting(text: string): React.ReactNode {
  const tokens: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      tokens.push(text.slice(lastIdx, match.index));
    }
    const raw = match[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push(
        <strong key={key++} className="font-bold text-[#134E4A]">
          {raw.slice(2, -2)}
        </strong>
      );
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      tokens.push(
        <em key={key++} className="italic">
          {raw.slice(1, -1)}
        </em>
      );
    }
    lastIdx = match.index + raw.length;
  }

  if (lastIdx < text.length) {
    tokens.push(text.slice(lastIdx));
  }
  return tokens.length > 0 ? tokens : text;
}

function splitMarkdownTableRow(line: string): string[] {
  const trimmed = line.trim();
  const stripped = trimmed.replace(/^\|/, '').replace(/\|$/, '');
  return stripped.split('|').map((c) => c.trim());
}

function isMarkdownDividerRow(line: string): boolean {
  const cells = splitMarkdownTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function parseRichDocument(content: string, sectionPrefix: string): DocBlock[] {
  const lines = content.split('\n');
  const blocks: DocBlock[] = [];
  let i = 0;
  let checklistSeq = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // :::quiz ... :::
    if (trimmed === ':::quiz') {
      const inner: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') {
        inner.push(lines[i]);
        i++;
      }
      i++; // skip :::
      try {
        const parsed = JSON.parse(inner.join('\n')) as Omit<ParsedQuizBlock, 'kind'>;
        blocks.push({ kind: 'quiz', ...parsed });
      } catch {
        blocks.push({ kind: 'paragraph', text: inner.join('\n') });
      }
      continue;
    }

    // :::reveal Title ... :::
    if (trimmed.startsWith(':::reveal')) {
      const title = trimmed.replace(/^:::reveal\s*/, '').trim() || 'Lihat Jawaban';
      const inner: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') {
        inner.push(lines[i]);
        i++;
      }
      i++; // skip :::
      blocks.push({ kind: 'reveal', title, body: inner.join('\n').trim() });
      continue;
    }

    if (trimmed === '---') {
      blocks.push({ kind: 'hr' });
      i++;
      continue;
    }

    if (trimmed.startsWith('### ')) {
      blocks.push({ kind: 'h3', text: trimmed.slice(4).trim() });
      i++;
      continue;
    }

    if (trimmed.startsWith('#### ')) {
      blocks.push({ kind: 'h4', text: trimmed.slice(5).trim() });
      i++;
      continue;
    }

    // Markdown table
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      lines[i + 1].trim().startsWith('|') &&
      isMarkdownDividerRow(lines[i + 1])
    ) {
      const headers = splitMarkdownTableRow(trimmed);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitMarkdownTableRow(lines[i]));
        i++;
      }
      blocks.push({ kind: 'table', headers, rows });
      continue;
    }

    // Callout (> ...)
    if (trimmed.startsWith('> ')) {
      const cLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        cLines.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ kind: 'callout', lines: cLines });
      continue;
    }

    // Checklist (- [ ] ...)
    if (/^- \[[ xX]\] /.test(trimmed)) {
      const items: { key: string; label: string }[] = [];
      while (i < lines.length && /^- \[[ xX]\] /.test(lines[i].trim())) {
        const label = lines[i].trim().replace(/^- \[[ xX]\] /, '').trim();
        items.push({ key: `${sectionPrefix}-chk-${checklistSeq++}`, label });
        i++;
      }
      blocks.push({ kind: 'checklist', items });
      continue;
    }

    // Unordered list (- ...)
    if (trimmed.startsWith('- ')) {
      const items: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim().startsWith('- ') &&
        !/^- \[[ xX]\] /.test(lines[i].trim())
      ) {
        items.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ kind: 'list', ordered: false, items });
      continue;
    }

    // Ordered list (1. ...)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, '').trim());
        i++;
      }
      blocks.push({ kind: 'list', ordered: true, items });
      continue;
    }

    // Paragraph (gather consecutive plain lines)
    const pLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur === '---' ||
        cur === ':::quiz' ||
        cur.startsWith(':::reveal') ||
        cur.startsWith('### ') ||
        cur.startsWith('#### ') ||
        cur.startsWith('> ') ||
        cur.startsWith('- ') ||
        /^\d+\.\s+/.test(cur) ||
        (cur.startsWith('|') && i + 1 < lines.length && isMarkdownDividerRow(lines[i + 1]))
      ) {
        break;
      }
      pLines.push(cur);
      i++;
    }
    if (pLines.length > 0) {
      blocks.push({ kind: 'paragraph', text: pLines.join(' ') });
    }
  }

  return blocks;
}

export const DualModeViewer: React.FC<DualModeViewerProps> = ({ material, onClose }) => {
  const [mode, setMode] = useState<'interactive' | 'document'>('interactive');
  const [viewScope, setViewScope] = useState<'chapter' | 'all'>('chapter');
  const [activeSecIdx, setActiveSecIdx] = useState<number>(0);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [fontSize, setFontSize] = useState<number>(15);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Interactive user state inside Sajian Interaktif
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [openReveals, setOpenReveals] = useState<Record<string, boolean>>({});

  const parsedSections = useMemo(
    () =>
      material.sections.map((sec, idx) => {
        const blocks = parseRichDocument(sec.content, `${material.id}-s${idx}`);
        const quizIds = blocks
          .filter((b): b is ParsedQuizBlock => b.kind === 'quiz')
          .map((q) => ({ id: q.id, correctIndex: q.correctIndex }));
        return { sec, idx, blocks, quizIds };
      }),
    [material]
  );

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredSections = useMemo(() => {
    if (!normalizedSearch) return parsedSections;
    return parsedSections.filter(
      ({ sec }) =>
        sec.title.toLowerCase().includes(normalizedSearch) ||
        sec.content.toLowerCase().includes(normalizedSearch)
    );
  }, [parsedSections, normalizedSearch]);

  const safeActiveIdx =
    activeSecIdx >= 0 && activeSecIdx < parsedSections.length ? activeSecIdx : 0;
  const activeEntry = parsedSections[safeActiveIdx];

  const allQuizMeta = useMemo(
    () => parsedSections.flatMap((s) => s.quizIds),
    [parsedSections]
  );
  const answeredQuizCount = allQuizMeta.filter((q) => quizAnswers[q.id] !== undefined).length;
  const correctQuizCount = allQuizMeta.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const toggleReveal = (key: string) => {
    setOpenReveals((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleChecklist = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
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

  const renderSectionBlocks = (blocks: DocBlock[], sectionKey: string) => (
    <div className="space-y-4">
      {blocks.map((block, bIdx) => {
        const bKey = `${sectionKey}-b-${bIdx}`;

        if (block.kind === 'hr') {
          return <hr key={bKey} className="border-[#E5DEC9] my-4" />;
        }

        if (block.kind === 'h3') {
          return (
            <h3
              key={bKey}
              className="font-display font-bold text-[#1B4332] pt-2 pb-1 border-b border-[#E5DEC9]"
              style={{ fontSize: `${fontSize + 4}px` }}
            >
              {block.text}
            </h3>
          );
        }

        if (block.kind === 'h4') {
          return (
            <h4
              key={bKey}
              className="font-display font-bold text-[#0F766E] pt-1"
              style={{ fontSize: `${fontSize + 2}px` }}
            >
              {block.text}
            </h4>
          );
        }

        if (block.kind === 'paragraph') {
          return (
            <p key={bKey} className="text-[#2D4739] leading-relaxed">
              {renderInlineFormatting(block.text)}
            </p>
          );
        }

        if (block.kind === 'callout') {
          return (
            <div
              key={bKey}
              className="p-4 rounded-xl bg-[#FEF9E7] border border-[#F59E0B]/40 text-[#1E3A3A] space-y-1.5"
            >
              {block.lines.map((ln, lIdx) => (
                <p key={lIdx} className="leading-relaxed text-[0.94em]">
                  {renderInlineFormatting(ln)}
                </p>
              ))}
            </div>
          );
        }

        if (block.kind === 'table') {
          return (
            <div
              key={bKey}
              className="overflow-x-auto rounded-xl border border-[#DCE6D8] bg-white shadow-2xs"
            >
              <table className="w-full text-left border-collapse text-[0.9em]">
                <thead>
                  <tr className="bg-[#1B4332] text-[#FDF6E3]">
                    {block.headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-3.5 py-2.5 font-bold whitespace-nowrap border-b border-[#2D6A4F]"
                      >
                        {renderInlineFormatting(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE7D5]">
                  {block.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAF6EA]/70'}
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3.5 py-2.5 text-[#2D4739] align-top tabular-nums"
                        >
                          {renderInlineFormatting(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.kind === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul';
          return (
            <Tag
              key={bKey}
              className={`space-y-1.5 pl-5 text-[#2D4739] ${
                block.ordered ? 'list-decimal' : 'list-disc'
              }`}
            >
              {block.items.map((item, itIdx) => (
                <li key={itIdx} className="leading-relaxed">
                  {renderInlineFormatting(item)}
                </li>
              ))}
            </Tag>
          );
        }

        if (block.kind === 'checklist') {
          const doneCount = block.items.filter((it) => checkedItems[it.key]).length;
          return (
            <div
              key={bKey}
              className="p-4 rounded-xl bg-[#F4FBF8] border border-[#CBECE0] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0F766E]">
                <span className="inline-flex items-center gap-1.5">
                  <ListChecks className="w-4 h-4" />
                  Checklist Interaktif Peserta Didik
                </span>
                <span className="tabular-nums">
                  {doneCount}/{block.items.length} Selesai
                </span>
              </div>
              <div className="space-y-1.5">
                {block.items.map((item) => {
                  const isChecked = Boolean(checkedItems[item.key]);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => toggleChecklist(item.key)}
                      className={`w-full text-left px-3 py-2 rounded-lg border flex items-start gap-2.5 transition-colors ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : 'bg-white border-[#DCE6D8] hover:border-[#0D9488] text-[#2D4739]'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-[#64827F] shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-[0.92em] leading-snug ${
                          isChecked ? 'line-through opacity-80' : ''
                        }`}
                      >
                        {renderInlineFormatting(item.label)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }

        if (block.kind === 'reveal') {
          const revealKey = `${bKey}-rev`;
          const isOpen = Boolean(openReveals[revealKey]);
          const innerBlocks = parseRichDocument(block.body, revealKey);
          return (
            <div
              key={bKey}
              className="rounded-xl border border-[#D8CEB4] bg-[#FDF6E3]/80 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleReveal(revealKey)}
                className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 font-bold text-sm text-[#1B4332] hover:bg-[#F5EBD0] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />
                  {block.title}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-4 pb-4 pt-3 bg-white border-t border-[#E5DEC9]">
                  {renderSectionBlocks(innerBlocks, revealKey)}
                </div>
              )}
            </div>
          );
        }

        if (block.kind === 'quiz') {
          const picked = quizAnswers[block.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === block.correctIndex;

          return (
            <div
              key={block.id}
              className="p-4 sm:p-5 rounded-xl bg-white border border-[#DCE6D8] space-y-3 shadow-2xs"
            >
              <div className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#1B4332] text-[#FDF6E3] shrink-0 mt-0.5 tabular-nums">
                  No. {block.number}
                </span>
                <p className="font-semibold text-[#1B4332] leading-relaxed">
                  {block.question}
                </p>
              </div>

              <div className="space-y-1.5">
                {block.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isKey = block.correctIndex === oIdx;
                  let btnCls =
                    'bg-[#FAF8F2] border-[#E5DEC9] text-[#2D4739] hover:border-[#0D9488] hover:bg-[#F2FBF8]';
                  if (isAnswered) {
                    if (isKey) {
                      btnCls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                    } else if (isPicked && !isKey) {
                      btnCls = 'bg-rose-50 border-rose-400 text-rose-900';
                    } else {
                      btnCls = 'bg-white border-[#ECE7DA] text-[#64748B] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setQuizAnswers((prev) => ({ ...prev, [block.id]: oIdx }))
                      }
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-[0.92em] flex items-center justify-between gap-2 transition-colors ${btnCls}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isKey && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {isAnswered && isPicked && !isKey && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-3 rounded-lg border text-xs sm:text-sm leading-relaxed ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="font-bold mb-0.5">
                    {isCorrect
                      ? 'Jawaban Tepat!'
                      : `Kurang Tepat — Kunci Jawaban: ${
                          block.options[block.correctIndex] || '-'
                        }`}
                  </div>
                  <div>{block.explanation}</div>
                </div>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );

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

        {/* Toolbar */}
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
              Sajian Interaktif ({material.sections.length} Bagian)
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

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'interactive' && allQuizMeta.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white border border-[#D8CEB4] text-xs font-semibold text-[#1B4332] tabular-nums">
                <span>
                  Latihan: {answeredQuizCount}/{allQuizMeta.length} ({correctQuizCount} benar)
                </span>
                {answeredQuizCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuizAnswers({})}
                    title="Ulangi semua soal latihan di modul ini"
                    className="text-[#B45309] hover:text-[#1B4332] inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-[#40594D] hidden sm:inline">
                Teks:
              </span>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.max(13, s - 1))}
                className="px-2.5 py-1 text-xs font-bold rounded-md bg-white border border-[#D8CEB4] text-[#1B4332] hover:bg-[#FDF6E3]"
              >
                A-
              </button>
              <span className="text-xs font-mono tabular-nums w-7 text-center">{fontSize}</span>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.min(22, s + 1))}
                className="px-2.5 py-1 text-xs font-bold rounded-md bg-white border border-[#D8CEB4] text-[#1B4332] hover:bg-[#FDF6E3]"
              >
                A+
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        {mode === 'interactive' ? (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* Left Chapter Sidebar */}
            <aside className="lg:w-80 xl:w-88 shrink-0 bg-[#FAF6EA] border-b lg:border-b-0 lg:border-r border-[#E5DEC9] flex flex-col max-h-[34vh] lg:max-h-none overflow-hidden">
              <div className="p-3.5 border-b border-[#E5DEC9] space-y-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64827F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (e.target.value.trim()) setViewScope('all');
                    }}
                    placeholder="Cari konsep, tokoh, atau soal..."
                    className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-[#D8CEB4] text-xs text-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Hapus pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64827F] hover:text-[#1B4332]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-1 p-1 bg-[#EAE0C3] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setViewScope('chapter')}
                    className={`py-1.5 px-2 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                      viewScope === 'chapter'
                        ? 'bg-[#1B4332] text-[#FDF6E3]'
                        : 'text-[#1B4332] hover:bg-white/60'
                    }`}
                  >
                    Per Bagian
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewScope('all')}
                    className={`py-1.5 px-2 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                      viewScope === 'all'
                        ? 'bg-[#1B4332] text-[#FDF6E3]'
                        : 'text-[#1B4332] hover:bg-white/60'
                    }`}
                  >
                    Tampilkan Utuh
                  </button>
                </div>
              </div>

              <nav
                aria-label="Daftar Bagian Dokumen"
                className="flex-1 overflow-y-auto p-2.5 space-y-1"
              >
                <button
                  type="button"
                  onClick={() => setShowOverview((v) => !v)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-between gap-2 transition-colors ${
                    showOverview
                      ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40'
                      : 'text-[#40594D] hover:bg-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Ringkasan &amp; Kisi-Kisi ({material.kisiKisi.length})
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>

                {filteredSections.map(({ sec, idx, quizIds }) => {
                  const isActive = viewScope === 'chapter' && safeActiveIdx === idx && !showOverview;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setShowOverview(false);
                        setActiveSecIdx(idx);
                        if (viewScope === 'all') {
                          const el = document.getElementById(`doc-sec-${idx}`);
                          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-start justify-between gap-2 ${
                        isActive
                          ? 'bg-[#1B4332] text-[#FDF6E3] font-bold shadow-2xs'
                          : 'text-[#1B4332] hover:bg-white'
                      }`}
                    >
                      <span className="leading-snug">{sec.title}</span>
                      {quizIds.length > 0 && (
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                            isActive
                              ? 'bg-[#F59E0B] text-[#1B4332]'
                              : 'bg-[#E5DEC9] text-[#1B4332]'
                          }`}
                        >
                          {quizIds.length} Soal
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Interactive Document Stage */}
            <div
              className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-6"
              style={{ fontSize: `${fontSize}px` }}
            >
              {/* Quick Top Banner */}
              <div className="p-4 rounded-xl bg-[#FDF6E3] border border-[#E5DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-[#0F766E]">
                    Tampilan Interaktif Keseluruhan Modul
                  </div>
                  <p className="text-sm text-[#2D4739] mt-0.5 leading-relaxed">
                    {material.summary}
                  </p>
                </div>
                {hasAnyDocument && (
                  <button
                    type="button"
                    onClick={() => setMode('document')}
                    className="px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center shadow-xs whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4" />
                    Buka PDF Asli
                  </button>
                )}
              </div>

              {showOverview && (
                <section className="p-5 rounded-2xl bg-white border border-[#E5DEC9] space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-display font-bold text-lg text-[#1B4332]">
                      Kisi-Kisi Indikator HOTS ({material.kisiKisi.length} Indikator)
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowOverview(false)}
                      className="text-xs font-semibold text-[#0F766E] hover:underline"
                    >
                      Kembali ke Isi Modul
                    </button>
                  </div>
                  <ul className="space-y-2">
                    {material.kisiKisi.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF6EA] border border-[#E5DEC9] text-[#2D4739]"
                      >
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F59E0B]/25 text-[#92400E] shrink-0 mt-0.5 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {viewScope === 'chapter' && activeEntry ? (
                <article
                  id={`doc-sec-${activeEntry.idx}`}
                  className="bg-white rounded-2xl border border-[#E5DEC9] p-5 sm:p-7 space-y-5 shadow-2xs"
                >
                  <div className="pb-3 border-b border-[#E5DEC9] flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-lg sm:text-2xl font-bold text-[#1B4332]">
                      {activeEntry.sec.title}
                    </h2>
                    <span className="text-xs font-mono font-semibold text-[#40594D] tabular-nums">
                      Bagian {activeEntry.idx + 1} / {parsedSections.length}
                    </span>
                  </div>

                  {renderSectionBlocks(activeEntry.blocks, `sec-${activeEntry.idx}`)}

                  {/* Bottom Chapter Navigation */}
                  <div className="pt-5 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={safeActiveIdx <= 0}
                      onClick={() => setActiveSecIdx((i) => Math.max(0, i - 1))}
                      className="px-4 py-2 rounded-xl border border-[#D8CEB4] bg-[#FAF6EA] hover:bg-[#F5EBD0] disabled:opacity-40 text-xs sm:text-sm font-bold text-[#1B4332] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Bagian Sebelumnya
                    </button>
                    <button
                      type="button"
                      disabled={safeActiveIdx >= parsedSections.length - 1}
                      onClick={() =>
                        setActiveSecIdx((i) => Math.min(parsedSections.length - 1, i + 1))
                      }
                      className="px-4 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143325] disabled:opacity-40 text-xs sm:text-sm font-bold text-[#FDF6E3] inline-flex items-center gap-1.5 transition-colors"
                    >
                      Bagian Berikutnya
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ) : filteredSections.length === 0 ? (
                <div className="p-8 text-center rounded-2xl border border-dashed border-[#D8CEB4] bg-white text-sm text-[#40594D]">
                  Tidak ditemukan bagian modul yang cocok dengan kata kunci{' '}
                  <strong>&ldquo;{searchQuery}&rdquo;</strong>.
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredSections.map(({ sec, idx, blocks }) => (
                    <article
                      key={idx}
                      id={`doc-sec-${idx}`}
                      className="bg-white rounded-2xl border border-[#E5DEC9] p-5 sm:p-7 space-y-5 shadow-2xs"
                    >
                      <div className="pb-3 border-b border-[#E5DEC9] flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-display text-lg sm:text-xl font-bold text-[#1B4332]">
                          {sec.title}
                        </h2>
                        <span className="text-xs font-mono font-semibold text-[#40594D] tabular-nums">
                          Bagian {idx + 1} / {parsedSections.length}
                        </span>
                      </div>
                      {renderSectionBlocks(blocks, `all-sec-${idx}`)}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div
            className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5"
            style={{ fontSize: `${fontSize}px` }}
          >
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
  );
};
