import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { TrackId, DailyTask } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const TRACK_META: Record<
  TrackId,
  {
    id: TrackId;
    label: string;
    shortLabel: string;
    subtitle: string;
    bg: string;
    border: string;
    ink: string;
    pillBg: string;
    barColor: string;
    dailyTargetHours: string;
  }
> = {
  pm: {
    id: 'pm',
    label: 'PM Academy & Career',
    shortLabel: 'PM & Career',
    subtitle: 'Strategy, PRDs, UAE Roles',
    bg: '#EFEAFA',
    border: '#DFD5F8',
    ink: '#5B3DF5',
    pillBg: 'rgba(91, 61, 245, 0.12)',
    barColor: '#6D4AFF',
    dailyTargetHours: '3.0h',
  },
  english: {
    id: 'english',
    label: 'English Communication',
    shortLabel: 'English',
    subtitle: 'Fluency, B1/B2, STAR',
    bg: '#E8F6EE',
    border: '#CBEBD8',
    ink: '#118A53',
    pillBg: 'rgba(17, 138, 83, 0.12)',
    barColor: '#16A364',
    dailyTargetHours: '0.5h',
  },
  german: {
    id: 'german',
    label: 'German A1 Academy',
    shortLabel: 'German A1',
    subtitle: 'CEFR A1, Vocab & Grammar',
    bg: '#FDF5DF',
    border: '#F5E2AC',
    ink: '#B37400',
    pillBg: 'rgba(179, 116, 0, 0.12)',
    barColor: '#E59F00',
    dailyTargetHours: '0.75h',
  },
  youtube: {
    id: 'youtube',
    label: 'BC by Charan Studio',
    shortLabel: 'YouTube',
    subtitle: 'Storytelling & Resolve',
    bg: '#E7F2FE',
    border: '#C7E0FD',
    ink: '#1E6BFF',
    pillBg: 'rgba(30, 107, 255, 0.12)',
    barColor: '#2264FF',
    dailyTargetHours: '0.75h',
  },
};

export const TRACK_ORDER: TrackId[] = ['pm', 'english', 'german', 'youtube'];

export function formatShortDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatFullDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultSelectedDate(): string {
  const today = getTodayISO();
  if (today >= '2026-12-24' && today <= '2027-03-23') {
    return today;
  }
  return '2026-12-24';
}

export function getDaysRemaining(): number {
  const end = new Date('2027-03-23T23:59:59');
  const start = new Date();
  const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, Math.min(90, diff));
}

export function calcTrackStats(tasks: DailyTask[], track: TrackId) {
  const list = tasks.filter((t) => t.track === track);
  const done = list.filter((t) => t.completed).length;
  const total = list.length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const minutesDone = list.filter((t) => t.completed).reduce((acc, t) => acc + t.estMinutes, 0);
  const minutesTotal = list.reduce((acc, t) => acc + t.estMinutes, 0);
  return { done, total, pct, minutesDone, minutesTotal };
}

export function calcCurrentStreak(tasks: DailyTask[]): number {
  const byDate = new Map<string, boolean>();
  for (const t of tasks) {
    if (t.completed) byDate.set(t.date, true);
    else if (!byDate.has(t.date)) byDate.set(t.date, false);
  }
  const activeDates = Array.from(byDate.keys()).sort();
  let lastCompletedIdx = -1;
  for (let i = activeDates.length - 1; i >= 0; i--) {
    if (byDate.get(activeDates[i])) {
      lastCompletedIdx = i;
      break;
    }
  }
  if (lastCompletedIdx === -1) return 0;

  let streak = 0;
  for (let i = lastCompletedIdx; i >= 0; i--) {
    if (byDate.get(activeDates[i])) streak += 1;
    else break;
  }
  return streak;
}

export function normalizeUrl(url?: string): string | undefined {
  const trimmed = url?.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) return `https://${trimmed}`;
  return undefined;
}

export function safeExternalUrl(url?: string): string | undefined {
  const normalized = normalizeUrl(url);
  if (!normalized) return undefined;
  if (/^https?:\/\//i.test(normalized)) return normalized;
  return undefined;
}
