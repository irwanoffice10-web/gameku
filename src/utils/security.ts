import { ExamSettings, GameMode, GradeLevel } from '../types';

export function escapeHtml(input: unknown): string {
  const str = String(input ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeUrl(rawUrl: string | undefined): string {
  if (!rawUrl) return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:application/pdf') || trimmed.startsWith('data:image/')) {
    return trimmed;
  }
  if (trimmed.startsWith('/assets/') && !trimmed.includes('..') && !trimmed.includes('\\')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

export function formatTimeMMSS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatClockHHMMSS(date: Date): string {
  return date.toTimeString().slice(0, 8);
}

export function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((n) => parseInt(n, 10));
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function isWithinSchedule(settings: ExamSettings, now: Date = new Date()): {
  allowed: boolean;
  reason: string;
} {
  if (!settings.scheduleEnabled) {
    return { allowed: true, reason: 'Bebas (24 Jam)' };
  }
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const startMinutes = parseTimeToMinutes(settings.startTime);
  const endMinutes = parseTimeToMinutes(settings.endTime);

  if (startMinutes <= endMinutes) {
    const allowed = nowMinutes >= startMinutes && nowMinutes <= endMinutes;
    return {
      allowed,
      reason: allowed
        ? `Terbuka (${settings.startTime} – ${settings.endTime})`
        : `Terkunci di luar jadwal (${settings.startTime} – ${settings.endTime})`,
    };
  } else {
    // Overnight window
    const allowed = nowMinutes >= startMinutes || nowMinutes <= endMinutes;
    return {
      allowed,
      reason: allowed
        ? `Terbuka (${settings.startTime} – ${settings.endTime})`
        : `Terkunci di luar jadwal (${settings.startTime} – ${settings.endTime})`,
    };
  }
}

export function getSecondsUntilCutoff(settings: ExamSettings, now: Date = new Date()): number | null {
  if (!settings.scheduleEnabled || !settings.hardCutoff) return null;
  const endMinutes = parseTimeToMinutes(settings.endTime);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const nowSeconds = now.getSeconds();
  const diffSeconds = (endMinutes - nowMinutes) * 60 - nowSeconds;
  return diffSeconds > 0 ? diffSeconds : 0;
}

export function getRecommendedGameMode(grade: GradeLevel): GameMode {
  if (grade === 'X') return 'platformer';
  if (grade === 'XI') return 'slingshot';
  return 'defense';
}

export function getGameModeLabel(mode: GameMode): string {
  switch (mode) {
    case 'platformer':
      return 'Ekspedisi Rimba (Platformer)';
    case 'slingshot':
      return 'Ketapel Prasasti (Slingshot)';
    case 'defense':
      return 'Benteng Cendekia (Lane Defense)';
  }
}

export function simpleHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return 'h_' + (hash >>> 0).toString(16);
}

export function getOptionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}
