import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import type { DailyTask, TrackId } from '../../types';
import { useCharanStore } from '../../store/useCharanStore';
import { CURRICULUM_DAYS } from '../../data/curriculum';
import { TRACK_META, TRACK_ORDER, cn, formatShortDate, normalizeUrl, safeExternalUrl } from '../../lib/utils';
import { Select } from '../ui/Select';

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

  // Edit drawer state
  const [editingTask, setEditingTask] = useState<DailyTask | null>(null);
  const [editError, setEditError] = useState('');
  const [saveNotice, setSaveNotice] = useState<{ text: string; week?: number } | null>(null);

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

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;
    const cleanTitle = editingTask.title.trim();
    if (!cleanTitle) {
      setEditError('Title is required.');
      return;
    }

    const dayObj = CURRICULUM_DAYS.find((d) => d.date === editingTask.date) ?? CURRICULUM_DAYS[0];
    const cleanMinutes = Math.max(1, Number(editingTask.estMinutes) || 30);
    const cleanExtra = (editingTask.extraResources ?? [])
      .map((r) => ({
        label: r.label.trim(),
        url: normalizeUrl(r.url) ?? r.url.trim(),
      }))
      .filter((r) => r.label.length > 0 || r.url.length > 0);

    const updated: DailyTask = {
      ...editingTask,
      title: cleanTitle,
      description: editingTask.description.trim(),
      date: dayObj.date,
      dayNumber: dayObj.dayNumber,
      estMinutes: cleanMinutes,
      resourceLabel: editingTask.resourceLabel?.trim() || undefined,
      resourceUrl: normalizeUrl(editingTask.resourceUrl) ?? (editingTask.resourceUrl?.trim() || undefined),
      extraResources: cleanExtra.length > 0 ? cleanExtra : undefined,
    };

    dispatch({ type: 'UPDATE_TASK', task: updated });
    setEditError('');
    setEditingTask(null);

    const movedWeek = selectedWeek !== 0 && dayObj.weekNumber !== selectedWeek;
    setSaveNotice({
      text: movedWeek
        ? `Saved "${cleanTitle}" — moved to Week ${dayObj.weekNumber} (${formatShortDate(dayObj.date)}).`
        : `Saved changes to "${cleanTitle}".`,
      week: movedWeek ? dayObj.weekNumber : undefined,
    });
    window.setTimeout(() => setSaveNotice(null), 4500);
  };

  return (
    <div className="max-w-[1320px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--pm-ring)' }}>
            Dec 24, 2026 – Mar 23, 2027 · 77 active days
          </p>
          <h1 className="text-[32px] font-extrabold tracking-[-0.03em]">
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
            <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Task title</label>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g., Careem teardown review"
              className="ed-input w-full px-3 py-2 text-[13px]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Track</label>
            <Select
              value={newTrack}
              onChange={(v) => setNewTrack(v as TrackId)}
              options={TRACK_ORDER.map((t) => ({ value: t, label: TRACK_META[t].shortLabel }))}
              ariaLabel="Task track"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Date</label>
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
            <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Min</label>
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

      {/* Pill Week Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedWeek(0)}
            className="shrink-0 rounded-full px-4 py-1.5 text-[12px] font-bold cursor-pointer transition-all"
            style={{
              backgroundColor: selectedWeek === 0 ? 'var(--bg-pill-active)' : 'var(--bg-card)',
              color: selectedWeek === 0 ? 'var(--text-pill-active)' : 'var(--text-muted)',
              border: '1px solid var(--border-hair)',
            }}
          >
            All
          </button>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((wk) => (
            <button
              key={wk}
              onClick={() => setSelectedWeek(wk)}
              className="shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold cursor-pointer transition-all tabular-nums"
              style={{
                backgroundColor: selectedWeek === wk ? 'var(--bg-pill-active)' : 'var(--bg-card)',
                color: selectedWeek === wk ? 'var(--text-pill-active)' : 'var(--text-muted)',
                border: '1px solid var(--border-hair)',
              }}
            >
              W{wk}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5" style={{ color: 'var(--text-soft)' }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search schedule…"
              className="ed-input pl-8 pr-3 py-1.5 text-[12.5px] w-48"
            />
          </div>
          <Select
            value={trackFilter}
            onChange={(v) => setTrackFilter(v as TrackId | 'all')}
            options={[
              { value: 'all', label: 'All tracks' },
              ...TRACK_ORDER.map((t) => ({ value: t, label: TRACK_META[t].shortLabel })),
            ]}
            className="w-36"
            size="sm"
            ariaLabel="Filter by track"
          />
        </div>
      </div>

      {saveNotice && (
        <div
          className="rounded-[16px] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-bold"
          style={{ backgroundColor: 'var(--en-bg)', color: 'var(--en-ink)' }}
        >
          <span>{saveNotice.text}</span>
          {saveNotice.week && (
            <button
              onClick={() => {
                setSelectedWeek(saveNotice.week!);
                setSaveNotice(null);
              }}
              className="rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ink)' }}
            >
              View Week {saveNotice.week}
            </button>
          )}
        </div>
      )}

      {/* Color-Coded Day Rows */}
      <div className="ed-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hair)' }}>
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
              <button
                onClick={() => dispatch({ type: 'SET_SELECTED_DATE', date: day.date })}
                className="flex md:flex-col items-center md:items-start gap-2 md:gap-0.5 md:w-[92px] shrink-0 text-left cursor-pointer"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-extrabold tabular-nums"
                  style={{
                    backgroundColor: isPinned ? 'var(--bg-pill-active)' : 'var(--bg-card-soft)',
                    color: isPinned ? 'var(--text-pill-active)' : 'var(--text-ink)',
                  }}
                >
                  {day.dayNumber}
                </span>
                <span className="text-[11.5px] font-bold">
                  {day.weekday}, {formatShortDate(day.date)}
                </span>
                <span className="text-[10.5px] font-medium" style={{ color: 'var(--text-soft)' }}>
                  Week {day.weekNumber}
                </span>
              </button>

              <div className="flex-1 min-w-0 w-full">
                {day.isRestDay ? (
                  <div className="rounded-[18px] px-4 py-3 text-[12.5px] font-medium" style={{ backgroundColor: 'var(--bg-card-soft)', color: 'var(--text-soft)' }}>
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
                          className="group rounded-[20px] p-2.5 flex flex-col justify-between gap-2"
                        >
                          <div className="flex items-center justify-between px-1">
                            <span
                              className="rounded-lg px-2 py-0.5 text-[10px] font-extrabold"
                              style={{ backgroundColor: 'var(--chip-on-pastel)', color: 'var(--text-ink)' }}
                            >
                              {TRACK_META[task.track].shortLabel}
                            </span>
                            <span className="text-[10.5px] font-bold opacity-70 tabular-nums">
                              {task.estMinutes}m
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setEditingTask({ ...task })}
                            className="rounded-[14px] p-3 flex-1 text-left cursor-pointer transition-opacity hover:opacity-90"
                            style={{ backgroundColor: 'var(--bg-card)' }}
                          >
                            <div
                              className={cn(
                                'text-[12.5px] font-bold leading-snug',
                                task.completed && 'line-through opacity-55'
                              )}
                            >
                              {task.title}
                            </div>
                          </button>

                          <div className="flex items-center justify-between gap-1 px-0.5">
                            <button
                              onClick={() => dispatch({ type: 'TOGGLE_TASK', taskId: task.id })}
                              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold cursor-pointer transition-colors"
                              style={{
                                backgroundColor: task.completed ? 'var(--en-ring)' : 'var(--chip-on-pastel)',
                                color: task.completed ? '#FFFFFF' : 'var(--text-ink)',
                              }}
                            >
                              <Check className="h-3 w-3 stroke-[2.8]" />
                              {task.completed ? 'Done' : 'Confirm'}
                            </button>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => setEditingTask({ ...task })}
                                title="Edit topic"
                                className="flex h-6 w-6 items-center justify-center rounded-full cursor-pointer"
                                style={{ backgroundColor: 'var(--chip-on-pastel)', color: c.ink }}
                              >
                                <Pencil className="h-3 w-3" />
                              </button>
                              {url && (
                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{ backgroundColor: 'var(--chip-on-pastel)', color: c.ink }}
                                  className="flex h-6 w-6 items-center justify-center rounded-full"
                                  title={task.resourceLabel}
                                >
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              )}
                              {(task.extraResources ?? []).map((res, idx) => {
                                const extraUrl = safeExternalUrl(res.url);
                                if (!extraUrl) return null;
                                return (
                                  <a
                                    key={idx}
                                    href={extraUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{ backgroundColor: 'var(--chip-on-pastel)', color: c.ink }}
                                    className="flex h-6 w-6 items-center justify-center rounded-full"
                                    title={res.label || `Source ${idx + 2}`}
                                  >
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                );
                              })}
                            </div>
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

      {/* Edit Topic Slide-Over Drawer */}
      {editingTask && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/35 backdrop-blur-[2px]" onClick={() => setEditingTask(null)} />
          <form
            noValidate
            onSubmit={handleSaveEdit}
            className="relative z-10 w-full max-w-[420px] h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            style={{ backgroundColor: 'var(--bg-card)', borderLeft: '1px solid var(--border-hair)' }}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-extrabold">Edit schedule topic</h2>
                <button
                  type="button"
                  onClick={() => setEditingTask(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-card-soft)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Title</label>
                <input
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                  className="ed-input w-full px-3 py-2 text-[13px] font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Description / deliverable</label>
                <textarea
                  rows={3}
                  value={editingTask.description}
                  onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                  className="ed-input w-full px-3 py-2 text-[13px] leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Track</label>
                  <Select
                    value={editingTask.track}
                    onChange={(v) => setEditingTask({ ...editingTask, track: v as TrackId })}
                    options={TRACK_ORDER.map((t) => ({ value: t, label: TRACK_META[t].shortLabel }))}
                    ariaLabel="Topic track"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Minutes</label>
                  <input
                    type="number"
                    min={1}
                    step={1}
                    value={editingTask.estMinutes}
                    onChange={(e) => setEditingTask({ ...editingTask, estMinutes: Number(e.target.value) })}
                    className="ed-input w-full px-3 py-2 text-[13px] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>Scheduled date</label>
                <input
                  type="date"
                  min="2026-12-24"
                  max="2027-03-23"
                  value={editingTask.date}
                  onChange={(e) => setEditingTask({ ...editingTask, date: e.target.value })}
                  className="ed-input w-full px-3 py-2 text-[13px]"
                />
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold" style={{ color: 'var(--text-soft)' }}>
                    Sources / Resources
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingTask({
                        ...editingTask,
                        extraResources: [...(editingTask.extraResources ?? []), { label: '', url: '' }],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold cursor-pointer"
                    style={{ backgroundColor: 'var(--pm-bg)', color: 'var(--pm-ink)' }}
                  >
                    <Plus className="h-3 w-3" /> Add source
                  </button>
                </div>

                <div className="rounded-[14px] p-3 space-y-2" style={{ backgroundColor: 'var(--bg-card-soft)' }}>
                  <input
                    value={editingTask.resourceLabel ?? ''}
                    onChange={(e) => setEditingTask({ ...editingTask, resourceLabel: e.target.value || undefined })}
                    placeholder="Source 1 label (e.g., Atlassian PRD Guide)"
                    className="ed-input w-full px-3 py-1.5 text-[12.5px]"
                  />
                  <input
                    value={editingTask.resourceUrl ?? ''}
                    onChange={(e) => setEditingTask({ ...editingTask, resourceUrl: e.target.value || undefined })}
                    placeholder="https://…"
                    className="ed-input w-full px-3 py-1.5 text-[12.5px]"
                  />
                </div>

                {(editingTask.extraResources ?? []).map((res, idx) => (
                  <div key={idx} className="rounded-[14px] p-3 space-y-2" style={{ backgroundColor: 'var(--bg-card-soft)' }}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-bold" style={{ color: 'var(--text-soft)' }}>
                        Source {idx + 2}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingTask({
                            ...editingTask,
                            extraResources: (editingTask.extraResources ?? []).filter((_, i) => i !== idx),
                          })
                        }
                        className="opacity-60 hover:opacity-100 hover:text-[#D94862] cursor-pointer"
                        aria-label="Remove source"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      value={res.label}
                      onChange={(e) => {
                        const list = [...(editingTask.extraResources ?? [])];
                        list[idx] = { ...list[idx], label: e.target.value };
                        setEditingTask({ ...editingTask, extraResources: list });
                      }}
                      placeholder={`Source ${idx + 2} label`}
                      className="ed-input w-full px-3 py-1.5 text-[12.5px]"
                    />
                    <input
                      value={res.url}
                      onChange={(e) => {
                        const list = [...(editingTask.extraResources ?? [])];
                        list[idx] = { ...list[idx], url: e.target.value };
                        setEditingTask({ ...editingTask, extraResources: list });
                      }}
                      placeholder="https://…"
                      className="ed-input w-full px-3 py-1.5 text-[12.5px]"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 space-y-2.5">
              {editError && (
                <p className="rounded-[10px] px-3 py-2 text-[12px] font-bold" style={{ backgroundColor: 'var(--yt-bg)', color: 'var(--yt-ink)' }}>
                  {editError}
                </p>
              )}
              <button type="submit" className="ed-btn-dark w-full py-2.5 text-[13px] cursor-pointer">
                Save changes
              </button>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: 'DELETE_TASK', taskId: editingTask.id });
                  setEditingTask(null);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-[12.5px] font-bold cursor-pointer"
                style={{ backgroundColor: 'var(--yt-bg)', color: 'var(--yt-ink)' }}
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete topic
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
