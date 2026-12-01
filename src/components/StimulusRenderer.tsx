import React from 'react';
import { escapeHtml } from '../utils/security';

interface StimulusRendererProps {
  text: string;
  compact?: boolean;
}

type Block =
  | { kind: 'table'; headers: string[]; rows: string[][] }
  | { kind: 'flowchart'; steps: string[] }
  | { kind: 'paragraph'; content: string };

function parseStimulusBlocks(raw: string): Block[] {
  const lines = raw.split(/\r?\n/);
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    // Detect markdown table block: line starts and ends with | and next line is |---|
    if (line.startsWith('|') && line.endsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (rowLine: string) =>
          rowLine
            .slice(1, -1)
            .split('|')
            .map((cell) => cell.trim());

        const headers = parseRow(tableLines[0]);
        const isSeparator = (row: string[]) => row.every((c) => /^:?-{2,}:?$/.test(c));
        const secondRow = parseRow(tableLines[1]);
        const dataStart = isSeparator(secondRow) ? 2 : 1;
        const rows = tableLines.slice(dataStart).map(parseRow);
        blocks.push({ kind: 'table', headers, rows });
        continue;
      } else {
        blocks.push({ kind: 'paragraph', content: tableLines.join('\n') });
        continue;
      }
    }

    // Detect flowchart block: lines starting with '[' or containing '▼'
    if (line.startsWith('[') && (lines[i + 1]?.trim() === '▼' || line.includes('▼'))) {
      const steps: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (cur === '▼') {
          i++;
          continue;
        }
        if (cur.startsWith('[') || (cur.startsWith('(') && cur.endsWith(')'))) {
          // Append parenthetical subnote to previous step or treat bracketed line as step
          if (cur.startsWith('(') && cur.endsWith(')') && steps.length > 0) {
            steps[steps.length - 1] = `${steps[steps.length - 1]}\n${cur}`;
          } else {
            steps.push(cur.replace(/^\[/, '').replace(/\]$/, ''));
          }
          i++;
          continue;
        }
        break;
      }
      if (steps.length > 0) {
        blocks.push({ kind: 'flowchart', steps });
        continue;
      }
    }

    // Standard paragraph / list block
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      const isTableNext = cur.startsWith('|') && cur.endsWith('|');
      const isFlowNext = cur.startsWith('[') && (lines[i + 1]?.trim() === '▼' || cur.includes('▼'));
      if (isTableNext || isFlowNext) break;
      paraLines.push(lines[i]);
      i++;
    }
    const joined = paraLines.join('\n').trim();
    if (joined) {
      blocks.push({ kind: 'paragraph', content: joined });
    }
  }

  return blocks;
}

export const StimulusRenderer: React.FC<StimulusRendererProps> = ({ text, compact = false }) => {
  const blocks = parseStimulusBlocks(text);

  return (
    <div className="space-y-3">
      {blocks.map((block, idx) => {
        if (block.kind === 'table') {
          return (
            <div key={idx} className="overflow-x-auto rounded-xl border border-[#D8CEB4] bg-white">
              <table className={`w-full border-collapse text-left ${compact ? 'text-xs' : 'text-[0.92em]'}`}>
                <thead>
                  <tr className="bg-[#1B4332] text-[#FDF6E3]">
                    {block.headers.map((h, hIdx) => (
                      <th key={hIdx} className="px-3 py-2 font-bold border-r border-[#2D6A4F] last:border-r-0">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DEC9]">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#FDF6E3]/60' : 'bg-white'}>
                      {block.headers.map((_, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3 py-2 text-[#1B4332] align-top border-r border-[#E5DEC9] last:border-r-0 leading-snug"
                        >
                          {row[cIdx] ?? ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.kind === 'flowchart') {
          return (
            <div key={idx} className="flex flex-col items-center gap-1.5 py-2">
              {block.steps.map((step, sIdx) => (
                <React.Fragment key={sIdx}>
                  <div className="w-full max-w-md px-4 py-2.5 rounded-xl bg-white border-2 border-[#1B4332] text-[#1B4332] text-center font-semibold shadow-xs whitespace-pre-line text-[0.92em]">
                    {step}
                  </div>
                  {sIdx < block.steps.length - 1 && (
                    <div className="text-[#1B4332] font-bold text-sm leading-none" aria-hidden="true">
                      ▼
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          );
        }

        return (
          <div key={idx} className="whitespace-pre-line leading-relaxed">
            {block.content}
          </div>
        );
      })}
    </div>
  );
};

export function renderStimulusToSafeHtml(raw: string): string {
  const blocks = parseStimulusBlocks(raw);
  return blocks
    .map((block) => {
      if (block.kind === 'table') {
        const ths = block.headers
          .map(
            (h) =>
              `<th style="background:#1b4332;color:#fdf6e3;padding:6px 10px;border:1px solid #d8ceb4;text-align:left;">${escapeHtml(
                h
              )}</th>`
          )
          .join('');
        const trs = block.rows
          .map(
            (row) =>
              `<tr>${block.headers
                .map(
                  (_, cIdx) =>
                    `<td style="padding:6px 10px;border:1px solid #d8ceb4;vertical-align:top;">${escapeHtml(
                      row[cIdx] ?? ''
                    )}</td>`
                )
                .join('')}</tr>`
          )
          .join('');
        return `<table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:12px;background:#fff;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
      }
      if (block.kind === 'flowchart') {
        return `<div style="margin:8px 0;text-align:center;">${block.steps
          .map(
            (s) =>
              `<div style="display:inline-block;width:85%;border:2px solid #1b4332;border-radius:8px;padding:6px 10px;background:#fff;font-weight:600;margin:2px 0;">${escapeHtml(
                s
              )}</div>`
          )
          .join('<div style="font-size:12px;">▼</div>')}</div>`;
      }
      return `<div style="white-space:pre-line;margin:4px 0;">${escapeHtml(block.content)}</div>`;
    })
    .join('');
}
