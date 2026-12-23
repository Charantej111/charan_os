import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Flame,
  Languages,
  LayoutGrid,
  MessageSquareText,
  Sun,
  X,
} from 'lucide-react';
import type { DailyTask, NavSection, TrackId } from '../../types';
import { useCharanStore } from '../../store/useCharanStore';
import { CURRICULUM_DAYS, CURRICULUM_DAY_MAP } from '../../data/curriculum';
import {
  TRACK_META,
  TRACK_ORDER,
  calcCurrentStreak,
  calcTrackStats,
  cn,
  formatFullDate,
  formatShortDate,
  safeExternalUrl,
} from '../../lib/utils';
import { ProgressRing } from '../ui/ProgressRing';

interface OverviewViewProps {
  onNavigate: (section: NavSection) => void;
}

const PASTEL_TRACKS: Record<
  TrackId,
  {
    bgVar: string;
    ringVar: string;
    inkVar: string;
    pillText: string;
    headline: string;
    tag: string;
    nav: NavSection;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    blockLeftPct: number;
    blockWidthPct: number;
    blockTime: string;
  }
> = {
  pm: {
    bgVar: 'var(--pm-bg)',
    ringVar: 'var(--pm-ring)',
    inkVar: 'var(--pm-ink)',
    pillText: 'Product & Career',
    headline: 'PM Academy & UAE Job Prep',
    tag: '3h / day',
    nav: 'pm',
    icon: Briefcase,
    blockLeftPct: 4,
    blockWidthPct: 44,
    blockTime: '09:00 – 12:00',
  },
  english: {
    bgVar: 'var(--en-bg)',
    ringVar: 'var(--en-ring)',
    inkVar: 'var(--en-ink)',
    pillText: 'Communication',
    headline: 'English Fluency & STAR Gym',
    tag: '30m / day',
    nav: 'english',
    icon: MessageSquareText,
    blockLeftPct: 30,
    blockWidthPct: 32,
    blockTime: '12:30 – 13:00',
  },
  german: {
    bgVar: 'var(--de-bg)',
    ringVar: 'var(--de-ring)',
    inkVar: 'var(--de-ink)',
    pillText: 'Language A1',
    headline: 'German CEFR A1 Foundation',
    tag: '45m / day',
    nav: 'german',
    icon: Languages,
    blockLeftPct: 48,
    blockWidthPct: 34,
    blockTime: '14:00 – 14:45',
  },
  youtube: {
    bgVar: 'var(--yt-bg)',
    ringVar: 'var(--yt-ring)',
    inkVar: 'var(--yt-ink)',
    pillText: 'Creator Studio',
    headline: 'BC by Charan Production',
    tag: '45m / day',
    nav: 'youtube',
    icon: Clapperboard,
    blockLeftPct: 62,
    blockWidthPct: 34,
    blockTime: '15:30 – 16:15',
  },
};

export const OverviewView: React.FC<OverviewViewProps> = ({ onNavigate }) => {
  const { state, dispatch } = useCharanStore();
  const [filter, setFilter] = useState<'all' | TrackId>('all');
  const [drawerTaskId, setDrawerTaskId] = useState<string | null>(null);

  const currentDay = CURRICULUM_DAY_MAP[state.selectedDate] ?? CURRICULUM_DAYS[0];
  const dayIndex = CURRICULUM_DAYS.findIndex((d) => d.date === currentDay.date);

  const dayTasks = useMemo(
    () =>
      state.tasks.filter((t) => {
        if (t.date !== currentDay.date) return false;
        if (filter !== 'all' && t.track !== filter) return false;
        return true;
      }),
    [state.tasks, currentDay.date, filter]
  );

  const allDayTasks = useMemo(
    () => state.tasks.filter((t) => t.date === currentDay.date),
    [state.tasks, currentDay.date]
  );

  const drawerTask: DailyTask | undefined = drawerTaskId
    ? state.tasks.find((t) => t.id === drawerTaskId)
    : undefined;

  const totalDone = state.tasks.filter((t) => t.completed).length;
  const totalHoursDone = (
    state.tasks.filter((t) => t.completed).reduce((a, b) => a + b.estMinutes, 0) / 60
  ).toFixed(1);
  const streak = useMemo(() => calcCurrentStreak(state.tasks), [state.tasks]);

  // True live per-week stacked task completion across all 12 curriculum weeks
  const stackedWeeks = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const wk = i + 1;
      const isCurrent = wk === currentDay.weekNumber;
      const wkTasks = state.tasks.filter(
        (t) => (CURRICULUM_DAY_MAP[t.date]?.weekNumber ?? 1) === wk
      );
      const total = wkTasks.length;
      const done = wkTasks.filter((t) => t.completed).length;
      const realPct = total ? Math.round((done / total) * 100) : 0;
      const counts = {
        pm: wkTasks.filter((t) => t.track === 'pm' && t.completed).length,
        english: wkTasks.filter((t) => t.track === 'english' && t.completed).length,
        german: wkTasks.filter((t) => t.track === 'german' && t.completed).length,
        youtube: wkTasks.filter((t) => t.track === 'youtube' && t.completed).length,
      };
      return { label: `W${wk}`, total, done, realPct, counts, isCurrent };
    });
  }, [state.tasks, currentDay.weekNumber]);

  // Dynamic minute-proportional schedule blocks starting at 09:00
  const scheduledBlocks = useMemo(() => {
    let cursorMin = 9 * 60; // 09:00
    const formatClock = (m: number) =>
      `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    const items = dayTasks.map((task) => {
      const start = cursorMin;
      const end = start + task.estMinutes;
      cursorMin = end + 15; // 15m break between tracks
      return { task, start, end, label: `${formatClock(start)} – ${formatClock(end)}` };
    });
    const minStart = 9 * 60;
    const maxEnd = Math.max(cursorMin - 15, minStart + 60);
    const span = maxEnd - minStart;
    return {
      items: items.map((it) => ({
        ...it,
        leftPct: ((it.start - minStart) / span) * 100,
        widthPct: Math.max(18, ((it.end - it.start) / span) * 100),
      })),
      ticks: Array.from({ length: 5 }, (_, i) =>
        formatClock(Math.round(minStart + (span * i) / 4))
      ),
    };
  }, [dayTasks]);

  const milestones = [
    {
      title: 'Delizoo Case Study',
      subtitle: 'Food delivery strategy & PRD',
      pct: state.caseStudies.find((c) => c.id === 'cs-delizoo')?.progress ?? 0,
      color: 'var(--pm-ring)',
      bg: 'var(--pm-bg)',
      nav: 'pm' as NavSection,
    },
    {
      title: 'German A1 Vocab',
      subtitle: `${state.germanVocab.filter((v) => v.mastery === 'mastered').length}/${state.germanVocab.length} words mastered`,
      pct: state.germanVocab.length
        ? Math.round(
            (state.germanVocab.filter((v) => v.mastery === 'mastered').length /
              state.germanVocab.length) *
              100
          )
        : 0,
      color: 'var(--de-ring)',
      bg: 'var(--de-bg)',
      nav: 'german' as NavSection,
    },
    {
      title: 'A1 Grammar Syllabus',
      subtitle: `${state.germanGrammar.filter((g) => g.completed).length}/${state.germanGrammar.length} completed`,
      pct: state.germanGrammar.length
        ? Math.round(
            (state.germanGrammar.filter((g) => g.completed).length / state.germanGrammar.length) *
              100
          )
        : 0,
      color: 'var(--en-ring)',
      bg: 'var(--en-bg)',
      nav: 'german' as NavSection,
    },
    {
      title: 'BC by Charan Launch',
      subtitle: `${state.videos.filter((v) => v.status === 'Published').length}/${state.videos.length} videos live`,
      pct: state.videos.length
        ? Math.round(
            (state.videos.filter((v) => v.status === 'Published').length / state.videos.length) *
              100
          )
        : 0,
      color: 'var(--yt-ring)',
      bg: 'var(--yt-bg)',
      nav: 'youtube' as NavSection,
    },
  ];

  const shiftDay = (delta: number) => {
    const next = CURRICULUM_DAYS[dayIndex + delta];
    if (next) dispatch({ type: 'SET_SELECTED_DATE', date: next.date });
  };

  return (
    <div className="max-w-[1440px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* MAIN CENTER STAGE */}
      <div className="xl:col-span-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[12.5px] font-semibold mb-1 tabular-nums" style={{ color: 'var(--pm-ring)' }}>
              Day {currentDay.dayNumber} of 90 · Week {currentDay.weekNumber} — {formatFullDate(currentDay.date)}
            </p>
            <h1 className="text-[34px] sm:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.06]" style={{ color: 'var(--text-ink)' }}>
              Invest in your
              <br />
              next 90 days
            </h1>
          </div>

          <div
            className="inline-flex items-center rounded-full p-1 self-start sm:self-auto"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)' }}
          >
            <button
              onClick={() => shiftDay(-1)}
              disabled={dayIndex <= 0}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:opacity-70 disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2.5 text-[12px] font-bold tabular-nums">
              {formatShortDate(currentDay.date)}
            </span>
            <button
              onClick={() => shiftDay(1)}
              disabled={dayIndex >= CURRICULUM_DAYS.length - 1}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:opacity-70 disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setFilter('all')}
            className="shrink-0 inline-flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1.5 text-[12.5px] font-bold transition-all cursor-pointer"
            style={{
              backgroundColor: filter === 'all' ? 'var(--bg-pill-active)' : 'var(--bg-card)',
              color: filter === 'all' ? 'var(--text-pill-active)' : 'var(--text-ink)',
              border: '1px solid var(--border-hair)',
            }}
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full"
              style={{
                backgroundColor: filter === 'all' ? 'rgba(255,255,255,0.2)' : 'var(--bg-card-soft)',
              }}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </span>
            All tracks
          </button>

          {TRACK_ORDER.map((id) => {
            const p = PASTEL_TRACKS[id];
            const Icon = p.icon;
            const active = filter === id;
            return (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className="shrink-0 inline-flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1.5 text-[12.5px] font-bold transition-all cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-pill-active)' : 'var(--bg-card)',
                  color: active ? 'var(--text-pill-active)' : 'var(--text-ink)',
                  border: '1px solid var(--border-hair)',
                }}
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: p.bgVar,
                    color: p.inkVar,
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                {TRACK_META[id].shortLabel}
              </button>
            );
          })}
        </div>

        {/* 2×2 Signature Pastel Track Cards with subtle bespoke SVG geometric artwork */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TRACK_ORDER.map((id) => {
            const p = PASTEL_TRACKS[id];
            const Icon = p.icon;
            const stats = calcTrackStats(state.tasks, id);
            return (
              <button
                key={id}
                onClick={() => onNavigate(p.nav)}
                style={{ backgroundColor: p.bgVar }}
                className="pastel-lift text-left rounded-[26px] p-5 flex flex-col justify-between min-h-[172px] cursor-pointer relative overflow-hidden"
              >
                {/* Delicate bespoke SVG motif */}
                <svg
                  className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36 opacity-20"
                  viewBox="0 0 120 120"
                  fill="none"
                >
                  <circle cx="72" cy="72" r="46" stroke="currentColor" strokeWidth="14" style={{ color: p.ringVar }} />
                  <circle cx="34" cy="34" r="14" fill="currentColor" style={{ color: p.ringVar }} />
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold"
                    style={{ backgroundColor: 'var(--chip-on-pastel)', color: 'var(--text-ink)' }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {p.pillText}
                  </span>
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums"
                    style={{ backgroundColor: 'var(--chip-on-pastel)', color: 'var(--text-ink)' }}
                  >
                    {p.tag}
                  </span>
                </div>

                <h2
                  className="relative z-10 mt-4 text-[19px] font-extrabold leading-snug tracking-[-0.02em] max-w-[85%]"
                  style={{ color: 'var(--text-ink)' }}
                >
                  {p.headline}
                </h2>

                <div className="relative z-10 mt-4 flex items-end justify-between">
                  <div>
                    <div className="text-[11.5px] font-semibold opacity-70 tabular-nums" style={{ color: 'var(--text-ink)' }}>
                      {stats.done} of {stats.total} sessions complete
                    </div>
                    <span
                      style={{ color: p.inkVar }}
                      className="inline-flex items-center gap-0.5 text-[12px] font-bold mt-0.5"
                    >
                      Open studio <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <ProgressRing
                    value={stats.pct}
                    size={50}
                    stroke={5}
                    color={p.ringVar}
                    trackColor="rgba(128,128,148,0.22)"
                    labelClassName="text-[10.5px] font-extrabold"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Daily Activity Timeline */}
        <div className="ed-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[16px] font-extrabold" style={{ color: 'var(--text-ink)' }}>
                Daily activity
              </h3>
              <p className="text-[12px]" style={{ color: 'var(--text-soft)' }}>
                {currentDay.isRestDay
                  ? 'Sunday recharge — no scheduled blocks'
                  : `${formatShortDate(currentDay.date)} · ${allDayTasks.filter((t) => t.completed).length}/${allDayTasks.length} blocks finished`}
              </p>
            </div>
            <button
              onClick={() => onNavigate('roadmap')}
              className="ed-btn-soft px-3.5 py-1.5 text-[12px] cursor-pointer"
            >
              Full schedule
            </button>
          </div>

          {currentDay.isRestDay ? (
            <div className="rounded-[20px] py-10 px-6 text-center" style={{ backgroundColor: 'var(--de-bg)' }}>
              <Sun className="h-7 w-7 mx-auto mb-2" style={{ color: 'var(--de-ring)' }} />
              <div className="text-[15px] font-bold">Full Rest Sunday</div>
              <p className="mt-1 text-[12.5px] opacity-80 max-w-md mx-auto">
                {currentDay.note}
              </p>
            </div>
          ) : (
            <>
              {/* Visual Horizontal Gantt Strip — proportional to real task duration */}
              <div className="hidden sm:block rounded-[18px] p-4 space-y-2.5" style={{ backgroundColor: 'var(--bg-card-soft)' }}>
                <div className="flex justify-between text-[10.5px] font-semibold px-1 tabular-nums" style={{ color: 'var(--text-soft)' }}>
                  {scheduledBlocks.ticks.map((t, idx) => (
                    <span key={idx}>{t}</span>
                  ))}
                </div>
                <div className="space-y-2">
                  {scheduledBlocks.items.map(({ task, leftPct, widthPct, label }) => {
                    const p = PASTEL_TRACKS[task.track];
                    return (
                      <div key={task.id} className="relative h-9 w-full">
                        <button
                          onClick={() => setDrawerTaskId(task.id)}
                          style={{
                            backgroundColor: task.completed ? 'var(--en-bg)' : p.bgVar,
                            marginLeft: `${Math.min(leftPct, 75)}%`,
                            width: `${Math.min(widthPct, 100 - Math.min(leftPct, 75))}%`,
                          }}
                          className="h-9 rounded-full px-3 flex items-center justify-between gap-2 text-left transition-all hover:brightness-95 cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <span
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                              style={{
                                backgroundColor: task.completed ? 'var(--en-ring)' : 'var(--chip-on-pastel)',
                                color: task.completed ? '#FFFFFF' : 'var(--text-ink)',
                              }}
                            >
                              <Check className="h-3 w-3 stroke-[3]" />
                            </span>
                            <span className={cn('text-[11.5px] font-bold truncate', task.completed && 'line-through opacity-60')}>
                              {task.title}
                            </span>
                          </span>
                          <span className="hidden md:inline text-[10px] font-bold opacity-70 tabular-nums shrink-0">
                            {label}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actionable Task Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {dayTasks.map((task) => {
                  const p = PASTEL_TRACKS[task.track];
                  return (
                    <div
                      key={task.id}
                      style={{ backgroundColor: p.bgVar }}
                      onClick={() => setDrawerTaskId(task.id)}
                      className="rounded-[20px] p-3 flex flex-col gap-2.5 cursor-pointer transition-transform hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[11px] font-bold opacity-80">
                          {TRACK_META[task.track].shortLabel} · {task.estMinutes}m
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch({ type: 'TOGGLE_TASK', taskId: task.id });
                          }}
                          className="rounded-full px-2.5 py-0.5 text-[10.5px] font-bold cursor-pointer transition-colors"
                          style={{
                            backgroundColor: task.completed ? 'var(--en-ring)' : 'var(--chip-on-pastel)',
                            color: task.completed ? '#FFFFFF' : 'var(--text-ink)',
                          }}
                        >
                          {task.completed ? 'Done ✓' : 'Mark done'}
                        </button>
                      </div>

                      <div
                        className="rounded-[15px] p-3.5 flex-1 flex flex-col justify-between gap-2"
                        style={{ backgroundColor: 'var(--bg-card)' }}
                      >
                        <div>
                          <div className={cn('text-[13.5px] font-bold leading-snug', task.completed && 'line-through opacity-55')}>
                            {task.title}
                          </div>
                          <p className="mt-1 text-[12px] leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                            {task.description}
                          </p>
                        </div>
                        <span style={{ color: p.inkVar }} className="inline-flex items-center gap-1 text-[11px] font-bold">
                          Open brief <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* 90-Day Interactive Activity Heatmap */}
        <div className="ed-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-extrabold">90-Day consistency map</h3>
              <p className="text-[11.5px]" style={{ color: 'var(--text-soft)' }}>
                Click any day (Dec 24 – Mar 23) to jump straight into it
              </p>
            </div>
            <span className="text-[11.5px] font-bold tabular-nums" style={{ color: 'var(--pm-ring)' }}>
              {totalDone}/{state.tasks.length} done
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CURRICULUM_DAYS.map((d) => {
              const dt = state.tasks.filter((t) => t.date === d.date);
              const done = dt.filter((t) => t.completed).length;
              const pct = dt.length ? done / dt.length : 0;
              const selected = d.date === currentDay.date;
              const bg = d.isRestDay
                ? 'var(--de-bg)'
                : pct === 1
                  ? 'var(--en-ring)'
                  : pct >= 0.5
                    ? 'var(--pm-ring)'
                    : pct > 0
                      ? 'var(--pm-bg)'
                      : 'var(--bg-card-soft)';

              return (
                <button
                  key={d.date}
                  onClick={() => dispatch({ type: 'SET_SELECTED_DATE', date: d.date })}
                  title={`Day ${d.dayNumber} · ${formatShortDate(d.date)}${d.isRestDay ? ' (Rest)' : ` (${done}/${dt.length})`}`}
                  style={{ backgroundColor: bg }}
                  className={cn(
                    'h-[18px] w-[18px] rounded-[5px] transition-transform hover:scale-125 cursor-pointer',
                    selected && 'ring-2 ring-[#17171C] dark:ring-white ring-offset-1 ring-offset-[var(--ring-offset)]'
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT PERSONAL ACTIVITY RAIL */}
      <aside className="xl:col-span-4 ed-right-rail p-5 space-y-5">
        <div className="flex flex-col items-center text-center pt-2">
          <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full bg-gradient-to-br from-[#DED6FA] via-[#F9CFD6] to-[#FCE2BE] p-1 shadow-sm">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#17171C] text-[24px] font-extrabold text-white">
              {state.userName.charAt(0).toUpperCase()}
            </div>
          </div>
          <h2 className="mt-3 text-[18px] font-extrabold">{state.userName}</h2>
          <p className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
            Associate PM Target · Dubai, UAE
          </p>

          <div
            className="mt-4 w-full rounded-full px-4 py-2.5 flex items-center justify-between text-[12.5px] font-bold"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)' }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-[#D94862]" />
              {streak}d streak
            </span>
            <span style={{ color: 'var(--text-soft)' }}>·</span>
            <span className="tabular-nums">{totalDone} done</span>
            <span style={{ color: 'var(--text-soft)' }}>·</span>
            <span className="tabular-nums">{totalHoursDone}h</span>
          </div>
        </div>

        {/* Stacked Pastel Activity Bar Chart */}
        <div
          className="rounded-[22px] p-4 space-y-3"
          style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)' }}
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold" style={{ color: 'var(--text-soft)' }}>
                Activity
              </div>
              <div className="mt-0.5 flex items-center gap-2">
                <span className="text-[20px] font-extrabold tabular-nums">{totalHoursDone}h</span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10.5px] font-bold"
                  style={{ backgroundColor: 'var(--de-bg)', color: 'var(--de-ink)' }}
                >
                  Week {currentDay.weekNumber}
                </span>
              </div>
            </div>
            <span
              className="rounded-full px-2.5 py-1 text-[10.5px] font-bold"
              style={{ border: '1px solid var(--border-hair)', color: 'var(--text-muted)' }}
            >
              90d
            </span>
          </div>

          <div className="flex items-end justify-between gap-1.5 h-[126px] pt-2 px-0.5">
            {stackedWeeks.map((w) => (
              <div key={w.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div
                  className={cn(
                    'w-full rounded-[8px] overflow-hidden flex flex-col justify-end flex-1',
                    w.isCurrent && 'ring-2 ring-[#6B4EE6] ring-offset-1'
                  )}
                  style={{ backgroundColor: 'var(--bg-card-soft)' }}
                  title={`${w.label}: ${w.done}/${w.total} (${w.realPct}%)`}
                >
                  {w.done > 0 && (
                    <div
                      style={{ height: `${w.realPct}%` }}
                      className="w-full flex flex-col transition-all duration-300"
                    >
                      {w.counts.english > 0 && (
                        <div style={{ flex: w.counts.english, backgroundColor: 'var(--en-ring)' }} />
                      )}
                      {w.counts.pm > 0 && (
                        <div style={{ flex: w.counts.pm, backgroundColor: 'var(--pm-ring)' }} />
                      )}
                      {w.counts.german > 0 && (
                        <div style={{ flex: w.counts.german, backgroundColor: 'var(--de-ring)' }} />
                      )}
                      {w.counts.youtube > 0 && (
                        <div style={{ flex: w.counts.youtube, backgroundColor: 'var(--yt-ring)' }} />
                      )}
                    </div>
                  )}
                </div>
                <span
                  className="text-[9px] font-bold tabular-nums px-1 py-0.5 rounded-full"
                  style={{
                    backgroundColor: w.isCurrent ? 'var(--bg-pill-active)' : 'transparent',
                    color: w.isCurrent ? 'var(--text-pill-active)' : 'var(--text-soft)',
                  }}
                >
                  {w.label}
                </span>
              </div>
            ))}
          </div>
          {totalDone === 0 && (
            <p className="text-[11px] text-center" style={{ color: 'var(--text-soft)' }}>
              Bars fill with live progress as you complete tasks.
            </p>
          )}
        </div>

        {/* My Milestones */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[14px] font-extrabold">My milestones</h3>
            <button
              onClick={() => onNavigate('pm')}
              className="text-[11.5px] font-bold hover:underline cursor-pointer"
              style={{ color: 'var(--pm-ring)' }}
            >
              See all
            </button>
          </div>
          <div className="space-y-2">
            {milestones.map((m) => (
              <button
                key={m.title}
                onClick={() => onNavigate(m.nav)}
                className="w-full rounded-[18px] p-3.5 flex items-center gap-3 transition-transform hover:-translate-y-0.5 cursor-pointer text-left"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)' }}
              >
                <span
                  className="h-10 w-10 rounded-[13px] shrink-0 flex items-center justify-center font-extrabold text-[13px]"
                  style={{ backgroundColor: m.bg, color: m.color }}
                >
                  {m.title.charAt(0)}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-bold truncate">{m.title}</div>
                  <div className="text-[11px] font-medium truncate" style={{ color: 'var(--text-soft)' }}>
                    {m.subtitle}
                  </div>
                </div>
                <ProgressRing
                  value={m.pct}
                  size={40}
                  stroke={4}
                  color={m.color}
                  trackColor="rgba(128,128,148,0.18)"
                  labelClassName="text-[9.5px] font-extrabold"
                />
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Interactive Task Slide-Over Drawer */}
      {drawerTask && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/35 backdrop-blur-[2px]"
            onClick={() => setDrawerTaskId(null)}
          />
          <div
            className="relative z-10 w-full max-w-[400px] h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            style={{ backgroundColor: 'var(--bg-card)', borderLeft: '1px solid var(--border-hair)' }}
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-bold"
                  style={{
                    backgroundColor: PASTEL_TRACKS[drawerTask.track].bgVar,
                    color: PASTEL_TRACKS[drawerTask.track].inkVar,
                  }}
                >
                  {TRACK_META[drawerTask.track].label}
                </span>
                <button
                  onClick={() => setDrawerTaskId(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-card-soft)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div>
                <h2 className="text-[22px] font-extrabold leading-snug">{drawerTask.title}</h2>
                <p className="mt-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {drawerTask.description}
                </p>
              </div>

              <div
                className="rounded-[18px] p-4 space-y-2 text-[12.5px]"
                style={{ backgroundColor: 'var(--bg-card-soft)' }}
              >
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-soft)' }}>Estimated time</span>
                  <span className="font-bold tabular-nums">{drawerTask.estMinutes} min</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-soft)' }}>Scheduled date</span>
                  <span className="font-bold tabular-nums">{formatFullDate(drawerTask.date)}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--text-soft)' }}>Status</span>
                  <span className="font-bold">{drawerTask.completed ? 'Completed' : 'Pending'}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11.5px] font-bold" style={{ color: 'var(--text-soft)' }}>
                  Notes for {formatShortDate(drawerTask.date)}
                </label>
                <textarea
                  rows={4}
                  value={state.dayNotes[drawerTask.date] ?? ''}
                  onChange={(e) =>
                    dispatch({
                      type: 'SET_DAY_NOTE',
                      date: drawerTask.date,
                      note: e.target.value,
                    })
                  }
                  placeholder="Capture insights, links, or wins…"
                  className="ed-input w-full p-3 text-[13px] resize-none"
                />
              </div>
            </div>

            <div className="pt-5 space-y-2.5">
              <button
                onClick={() => dispatch({ type: 'TOGGLE_TASK', taskId: drawerTask.id })}
                className="ed-btn-dark w-full py-3 text-[13px] cursor-pointer"
              >
                {drawerTask.completed ? 'Mark incomplete' : 'Mark complete ✓'}
              </button>

              {safeExternalUrl(drawerTask.resourceUrl) && (
                <a
                  href={safeExternalUrl(drawerTask.resourceUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-btn-soft w-full py-2.5 text-[13px] inline-flex items-center justify-center gap-1.5"
                >
                  Open {drawerTask.resourceLabel ?? 'resource'}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {(drawerTask.extraResources ?? []).map((res, idx) => {
                const extraUrl = safeExternalUrl(res.url);
                if (!extraUrl) return null;
                return (
                  <a
                    key={idx}
                    href={extraUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ed-btn-soft w-full py-2.5 text-[13px] inline-flex items-center justify-center gap-1.5"
                  >
                    Open {res.label || `Source ${idx + 2}`}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                );
              })}

              {!drawerTask.completed && (
                <button
                  onClick={() => {
                    dispatch({ type: 'RESCHEDULE_TASK_NEXT', taskId: drawerTask.id });
                    setDrawerTaskId(null);
                  }}
                  className="ed-btn-soft w-full py-2.5 text-[13px] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarClock className="h-3.5 w-3.5" />
                  Shift to next active day
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
