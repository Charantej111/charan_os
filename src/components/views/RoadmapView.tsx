import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Plus, Search } from 'lucide-react';
import type { TrackId } from '../../types';
import { useCharanStore } from '../../store/useCharanStore';
import { CURRICULUM_DAYS } from '../../data/curriculum';
import { TRACK_META, TRACK_ORDER, cn, formatShortDate, safeExternalUrl } from '../../lib/utils';

const CARD_PASTEL: Record<TrackId, { bg: string; ink: string }> = {
  pm: { bg: 'var(--pm-bg)', ink: 'var(--pm-ink)' },
  english: { bg: 'var(--en-bg)', ink: 'var(--en-ink)' },
  german: { bg: 'var(--de-bg)', ink: 'var(--de-ink)' },
  youtube: { bg: 'var(--yt-bg)', ink: 'var(--yt-ink)' },
};

export const RoadmapView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [trackFilter, setTrackFilter] = useState<TrackId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newTrack, setNewTrack] = useState<TrackId>('pm');
  const [newDate, setNewDate] = useState(state.selectedDate);
  const [newMinutes, setNewMinutes] = useState(30);

  const filteredDays = useMemo(
    () => CURRICULUM_DAYS.filter((d) => (selectedWeek === 0 ? true : d.weekNumber === selectedWeek)),
    [selectedWeek]
  );

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const dayObj = CURRICULUM_DAYS.find((d) => d.date === newDate) ?? CURRICULUM_DAYS[0];
    dispatch({
      type: 'ADD_CUSTOM_TASK',
      task: {
        id: `custom-${Date.now()}`,
        dayNumber: dayObj.dayNumber,
        date: dayObj.date,
        track: newTrack,
        title: newTitle.trim(),
        description: 'Custom task added to schedule.',
        estMinutes: newMinutes,
        completed: false,
        priority: 'normal',
      },
    });
    setNewTitle('');
    setShowAdd(false);
  };

  return (
    <div className="max-w-[1320px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold text-[#6B4EE6] mb-1">
            Dec 24, 2026 – Mar 23, 2027 · 77 active days
          </p>
          <h1 className="text-[32px] font-extrabold tracking-[-0.03em] text-[#17171C]">
            Schedule Calendar
          </h1>
        </div>

        <button
          onClick={() => setShowAdd((s) => !s)}
          className="ed-btn-dark inline-flex items-center gap-1.5 px-4 py-2.5 text-[12.5px] cursor-pointer self-start"
        >
          <Plus className="h-4 w-4" />
          Add task
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAddTask} className="ed-card p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-5">
            <label className="block text-[11px] font-bold text-[#6C6C78] mb-1">Task title</label>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., Careem teardown review"
              className="ed-input w-full px-3 py-2 text-[13px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-[#6C6C78] mb-1">Track</label>
            <select
              value={newTrack}
              onChange={(e) => setNewTrack(e.target.value as TrackId)}
              className="ed-input w-full px-2.5 py-2 text-[13px]"
            >
              {TRACK_ORDER.map((t) => (
                <option key={t} value={t}>
                  {TRACK_META[t].shortLabel}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold text-[#6C6C78] mb-1">Date</label>
            <input
              type="date"
              value={newDate}
              min="2026-12-24"
              max="2027-03-23"
              onChange={(e) => setNewDate(e.target.value)}
              className="ed-input w-full px-2 py-2 text-[12.5px]"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-[11px] font-bold text-[#6C6C78] mb-1">Min</label>
            <input
              type="number"
              min={5}
              step={5}
              value={newMinutes}
              onChange={(e) => setNewMinutes(Number(e.target.value))}
              className="ed-input w-full px-2 py-2 text-[12.5px]"
            />
          </div>
          <button type="submit" className="sm:col-span-2 ed-btn-dark py-2 text-[12.5px] cursor-pointer">
            Save
          </button>
        </form>
      )}

      {/* Pill Week Selector (Image 5!) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedWeek(0)}
            className={cn(
              'shrink-0 rounded-full px-4 py-1.5 text-[12px] font-bold cursor-pointer transition-all',
              selectedWeek === 0
                ? 'bg-[#17171C] text-white'
                : 'bg-white text-[#6C6C78] hover:text-[#17171C] border border-black/[0.06]'
            )}
          >
            All
          </button>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((wk) => (
            <button
              key={wk}
              onClick={() => setSelectedWeek(wk)}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold cursor-pointer transition-all tabular-nums',
                selectedWeek === wk
                  ? 'bg-[#17171C] text-white shadow-sm'
                  : 'bg-white text-[#6C6C78] hover:text-[#17171C] border border-black/[0.06]'
              )}
            >
              W{wk}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#9B9BA8]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search schedule…"
              className="ed-input pl-8 pr-3 py-1.5 text-[12.5px] w-48"
            />
          </div>
          <select
            value={trackFilter}
            onChange={(e) => setTrackFilter(e.target.value as TrackId | 'all')}
            className="ed-input px-3 py-1.5 text-[12.5px]"
          >
            <option value="all">All tracks</option>
            {TRACK_ORDER.map((t) => (
              <option key={t} value={t}>
                {TRACK_META[t].shortLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Image 5 Color-Coded Day Rows */}
      <div className="ed-card divide-y divide-black/[0.045] overflow-hidden">
        {filteredDays.map((day) => {
          const dayTasks = state.tasks.filter((t) => {
            if (t.date !== day.date) return false;
            if (trackFilter !== 'all' && t.track !== trackFilter) return false;
            if (query.trim()) {
              const q = query.toLowerCase();
              if (!`${t.title} ${t.description} ${t.resourceLabel ?? ''}`.toLowerCase().includes(q)) {
                return false;
              }
            }
            return true;
          });

          if (!day.isRestDay && dayTasks.length === 0) return null;
          if (day.isRestDay && (query.trim() || trackFilter !== 'all')) return null;

          const isPinned = state.selectedDate === day.date;

          return (
            <div key={day.date} className="flex flex-col md:flex-row gap-4 p-4 sm:p-5 items-start">
              {/* Day Number Column (Image 5!) */}
              <button
                onClick={() => dispatch({ type: 'SET_SELECTED_DATE', date: day.date })}
                className="flex md:flex-col items-center md:items-start gap-2 md:gap-0.5 md:w-[92px] shrink-0 text-left cursor-pointer"
              >
                <span
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-extrabold tabular-nums',
                    isPinned ? 'bg-[#17171C] text-white' : 'bg-[#F4F2FA] text-[#17171C]'
                  )}
                >
                  {day.dayNumber}
                </span>
                <span className="text-[11.5px] font-bold text-[#17171C]">
                  {day.weekday}, {formatShortDate(day.date)}
                </span>
                <span className="text-[10.5px] font-medium text-[#9B9BA8]">
                  Week {day.weekNumber}
                </span>
              </button>

              {/* Horizontal Pastel Cards (Image 5!) */}
              <div className="flex-1 min-w-0 w-full">
                {day.isRestDay ? (
                  <div className="rounded-[18px] bg-[#F8F7FC] px-4 py-3 text-[12.5px] font-medium text-[#9B9BA8]">
                    Weekend rest day — recharge and light immersion.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {dayTasks.map((task) => {
                      const c = CARD_PASTEL[task.track];
                      const url = safeExternalUrl(task.resourceUrl);
                      return (
                        <div
                          key={task.id}
                          style={{ backgroundColor: c.bg }}
                          className="rounded-[20px] p-2.5 flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-center justify-between px-1">
                            <span className="rounded-lg bg-white/85 px-2 py-0.5 text-[10px] font-extrabold text-[#17171C]">
                              {TRACK_META[task.track].shortLabel}
                            </span>
                            <span className="text-[10.5px] font-bold text-[#17171C]/65 tabular-nums">
                              {task.estMinutes}m
                            </span>
                          </div>

                          <div className="rounded-[14px] bg-white p-3 flex-1 shadow-[0_2px_6px_rgba(23,23,28,0.04)]">
                            <div
                              className={cn(
                                'text-[12.5px] font-bold leading-snug text-[#17171C]',
                                task.completed && 'line-through text-[#9B9BA8]'
                              )}
                            >
                              {task.title}
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-1 px-0.5">
                            <button
                              onClick={() => dispatch({ type: 'TOGGLE_TASK', taskId: task.id })}
                              className={cn(
                                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold cursor-pointer transition-colors',
                                task.completed
                                  ? 'bg-[#158F5E] text-white'
                                  : 'bg-white/90 text-[#17171C] hover:bg-[#17171C] hover:text-white'
                              )}
                            >
                              <Check className="h-3 w-3 stroke-[2.8]" />
                              {task.completed ? 'Done' : 'Confirm'}
                            </button>
                            {url && (
                              <a
                                href={url}
                                target="_blank"
                                rel="noreferrer"
                                style={{ color: c.ink }}
                                className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 hover:bg-white"
                                title={task.resourceLabel}
                              >
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
