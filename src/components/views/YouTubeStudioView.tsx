import React, { useState } from 'react';
import { Check, Eye, GripVertical, Image, LayoutGrid, List, Plus, Tag, Trash2 } from 'lucide-react';
import type { YouTubeVideo } from '../../types';
import { useCharanStore } from '../../store/useCharanStore';
import { cn } from '../../lib/utils';
import { Select } from '../ui/Select';

const STAGES: YouTubeVideo['status'][] = ['Idea', 'Scripted', 'Filmed', 'Edited', 'Published'];
const PILLARS: YouTubeVideo['pillar'][] = ['Tech & PM', 'Personal Story', 'Lifestyle', 'Shorts'];

const STAGE_STYLE: Record<
  YouTubeVideo['status'],
  { dot: string; headerBg: string; ink: string }
> = {
  Idea: { dot: '#9B9BA8', headerBg: 'var(--bg-card-soft)', ink: 'var(--text-muted)' },
  Scripted: { dot: '#6B4EE6', headerBg: 'var(--pm-bg)', ink: 'var(--pm-ink)' },
  Filmed: { dot: '#C97A18', headerBg: 'var(--de-bg)', ink: 'var(--de-ink)' },
  Edited: { dot: '#D94862', headerBg: 'var(--yt-bg)', ink: 'var(--yt-ink)' },
  Published: { dot: '#158F5E', headerBg: 'var(--en-bg)', ink: 'var(--en-ink)' },
};

export const YouTubeStudioView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [view, setView] = useState<'board' | 'detail'>('board');
  const [title, setTitle] = useState('');
  const [pillar, setPillar] = useState<YouTubeVideo['pillar']>('Tech & PM');
  const [hook, setHook] = useState('');
  const [activeId, setActiveId] = useState<string>(state.videos[0]?.id ?? '');

  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<YouTubeVideo['status'] | null>(null);

  const active = state.videos.find((v) => v.id === activeId) ?? state.videos[0];
  const totalViews = state.videos.reduce((a, b) => a + b.views, 0);
  const publishedCount = state.videos.filter((v) => v.status === 'Published').length;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const id = `yt-${Date.now()}`;
    dispatch({
      type: 'ADD_VIDEO',
      video: {
        id,
        title: title.trim(),
        pillar,
        status: 'Idea',
        hook: hook.trim() || 'Draft a tight 10-second opening hook.',
        thumbnailDone: false,
        seoDone: false,
        views: 0,
        retentionPct: 0,
        ctrPct: 0,
        likes: 0,
        notes: '',
      },
    });
    setActiveId(id);
    setTitle('');
    setHook('');
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--yt-ink)' }}>
            BC by Charan · Creator Studio
          </p>
          <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">Content Pipeline</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-[12.5px] font-bold tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {publishedCount} live · {totalViews.toLocaleString()} views
          </div>
          <div
            className="inline-flex rounded-full p-1"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)' }}
          >
            <button
              onClick={() => setView('board')}
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11.5px] font-bold cursor-pointer transition-all"
              style={{
                backgroundColor: view === 'board' ? 'var(--bg-pill-active)' : 'transparent',
                color: view === 'board' ? 'var(--text-pill-active)' : 'var(--text-muted)',
              }}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Board
            </button>
            <button
              onClick={() => setView('detail')}
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11.5px] font-bold cursor-pointer transition-all"
              style={{
                backgroundColor: view === 'detail' ? 'var(--bg-pill-active)' : 'transparent',
                color: view === 'detail' ? 'var(--text-pill-active)' : 'var(--text-muted)',
              }}
            >
              <List className="h-3.5 w-3.5" /> Detail
            </button>
          </div>
        </div>
      </header>

      <form onSubmit={handleAdd} className="ed-card p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
        <div className="sm:col-span-4">
          <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
            Video title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Careem product teardown"
            className="ed-input w-full px-3 py-2 text-[12.5px]"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
            Pillar
          </label>
          <Select
            value={pillar}
            onChange={(v) => setPillar(v as YouTubeVideo['pillar'])}
            options={PILLARS}
            ariaLabel="Content pillar"
          />
        </div>
        <div className="sm:col-span-4">
          <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
            Opening hook
          </label>
          <input
            value={hook}
            onChange={(e) => setHook(e.target.value)}
            placeholder="First 10 seconds…"
            className="ed-input w-full px-3 py-2 text-[12.5px]"
          />
        </div>
        <button
          type="submit"
          className="sm:col-span-2 ed-btn-dark inline-flex items-center justify-center gap-1 py-2 text-[12.5px] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </form>

      {view === 'board' ? (
        <div className="overflow-x-auto pb-2">
          <div className="grid grid-cols-5 gap-3.5 min-w-[1040px]">
            {STAGES.map((stage) => {
              const items = state.videos.filter((v) => v.status === stage);
              const isOver = dragOverStage === stage;
              const st = STAGE_STYLE[stage];

              return (
                <div
                  key={stage}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                    if (dragOverStage !== stage) setDragOverStage(stage);
                  }}
                  onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setDragOverStage(null);
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const id = e.dataTransfer.getData('text/plain') || draggedId;
                    if (id) {
                      const video = state.videos.find((v) => v.id === id);
                      if (video && video.status !== stage) {
                        dispatch({ type: 'UPDATE_VIDEO', video: { ...video, status: stage } });
                      }
                    }
                    setDraggedId(null);
                    setDragOverStage(null);
                  }}
                  className={cn(
                    'rounded-[22px] p-2.5 flex flex-col gap-2.5 min-h-[380px] transition-all duration-150',
                    isOver && 'ring-2 ring-[#6B4EE6]'
                  )}
                  style={{
                    backgroundColor: isOver ? st.headerBg : 'var(--bg-card-soft)',
                    border: isOver ? `1.5px dashed ${st.dot}` : '1px solid var(--border-hair)',
                  }}
                >
                  {/* Pastel Column Header */}
                  <div
                    className="rounded-[15px] px-3 py-2 flex items-center justify-between"
                    style={{ backgroundColor: st.headerBg }}
                  >
                    <span className="inline-flex items-center gap-2 text-[12px] font-extrabold" style={{ color: st.ink }}>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: st.dot }} />
                      {stage}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10.5px] font-extrabold tabular-nums"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-ink)' }}
                    >
                      {items.length}
                    </span>
                  </div>

                  {items.length === 0 && (
                    <div
                      className="flex-1 rounded-[16px] border border-dashed flex items-center justify-center p-4 text-center text-[11px] font-semibold"
                      style={{ borderColor: 'var(--border-input)', color: 'var(--text-soft)' }}
                    >
                      Drag a video here
                    </div>
                  )}

                  <div className="space-y-2.5 flex-1">
                    {items.map((v) => (
                      <div
                        key={v.id}
                        draggable
                        onDragStart={(e) => {
                          setDraggedId(v.id);
                          e.dataTransfer.setData('text/plain', v.id);
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragEnd={() => {
                          setDraggedId(null);
                          setDragOverStage(null);
                        }}
                        onClick={() => {
                          setActiveId(v.id);
                          setView('detail');
                        }}
                        className={cn(
                          'group rounded-[18px] p-3.5 space-y-2.5 cursor-grab active:cursor-grabbing transition-all hover:-translate-y-0.5 hover:shadow-md select-none',
                          draggedId === v.id && 'opacity-40 scale-95'
                        )}
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          border: '1px solid var(--border-hair)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                            style={{ backgroundColor: 'var(--yt-bg)', color: 'var(--yt-ink)' }}
                          >
                            {v.pillar}
                          </span>
                          <GripVertical className="h-3.5 w-3.5 opacity-30 group-hover:opacity-70 transition-opacity shrink-0" />
                        </div>

                        <div className="text-[13px] font-bold leading-snug">{v.title}</div>

                        {v.hook && (
                          <p className="text-[11px] line-clamp-2 leading-relaxed" style={{ color: 'var(--text-soft)' }}>
                            {v.hook}
                          </p>
                        )}

                        {/* Readiness micro-badges */}
                        <div className="flex items-center justify-between pt-2 border-t text-[10.5px] font-bold" style={{ borderColor: 'var(--border-hair)' }}>
                          <div className="flex items-center gap-1.5">
                            <span
                              title={v.thumbnailDone ? 'Thumbnail ready' : 'Thumbnail pending'}
                              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
                              style={{
                                backgroundColor: v.thumbnailDone ? 'var(--en-bg)' : 'var(--bg-card-soft)',
                                color: v.thumbnailDone ? 'var(--en-ink)' : 'var(--text-soft)',
                              }}
                            >
                              <Image className="h-2.5 w-2.5" />
                            </span>
                            <span
                              title={v.seoDone ? 'SEO ready' : 'SEO pending'}
                              className="inline-flex items-center gap-1 rounded-full px-2 py-0.5"
                              style={{
                                backgroundColor: v.seoDone ? 'var(--en-bg)' : 'var(--bg-card-soft)',
                                color: v.seoDone ? 'var(--en-ink)' : 'var(--text-soft)',
                              }}
                            >
                              <Tag className="h-2.5 w-2.5" />
                            </span>
                          </div>
                          {v.views > 0 && (
                            <span className="inline-flex items-center gap-1 tabular-nums" style={{ color: 'var(--text-muted)' }}>
                              <Eye className="h-3 w-3" /> {v.views.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 ed-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hair)' }}>
            {state.videos.map((v) => (
              <button
                key={v.id}
                onClick={() => setActiveId(v.id)}
                className="w-full text-left px-4 py-3.5 transition-colors cursor-pointer"
                style={{ backgroundColor: active?.id === v.id ? 'var(--yt-bg)' : 'transparent' }}
              >
                <div className="text-[13.5px] font-bold leading-snug">{v.title}</div>
                <div className="mt-1 flex items-center justify-between text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  <span>{v.pillar}</span>
                  <span>{v.status}</span>
                </div>
              </button>
            ))}
          </div>

          {active && (
            <div className="lg:col-span-7 ed-card p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <span className="text-[11px] font-bold" style={{ color: 'var(--yt-ink)' }}>
                    {active.pillar}
                  </span>
                  <input
                    value={active.title}
                    onChange={(e) =>
                      dispatch({ type: 'UPDATE_VIDEO', video: { ...active, title: e.target.value } })
                    }
                    className="w-full text-[19px] font-extrabold bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  onClick={() => {
                    const remaining = state.videos.filter((v) => v.id !== active.id);
                    dispatch({ type: 'DELETE_VIDEO', videoId: active.id });
                    setActiveId(remaining[0]?.id ?? '');
                  }}
                  className="opacity-60 hover:opacity-100 hover:text-[#D94862] cursor-pointer p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {STAGES.map((st) => (
                  <button
                    key={st}
                    onClick={() => dispatch({ type: 'UPDATE_VIDEO', video: { ...active, status: st } })}
                    className="rounded-full px-3 py-1 text-[11.5px] font-bold cursor-pointer"
                    style={{
                      backgroundColor: active.status === st ? 'var(--bg-pill-active)' : 'var(--bg-card-soft)',
                      color: active.status === st ? 'var(--text-pill-active)' : 'var(--text-muted)',
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <label className="text-[11.5px] font-bold" style={{ color: 'var(--text-soft)' }}>
                  Opening hook
                </label>
                <textarea
                  rows={2}
                  value={active.hook}
                  onChange={(e) =>
                    dispatch({ type: 'UPDATE_VIDEO', video: { ...active, hook: e.target.value } })
                  }
                  className="ed-input w-full px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_VIDEO',
                      video: { ...active, thumbnailDone: !active.thumbnailDone },
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: active.thumbnailDone ? 'var(--en-bg)' : 'var(--bg-card-soft)',
                    color: active.thumbnailDone ? 'var(--en-ink)' : 'var(--text-muted)',
                  }}
                >
                  <Check className="h-3.5 w-3.5" /> Thumbnail ready
                </button>
                <button
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_VIDEO',
                      video: { ...active, seoDone: !active.seoDone },
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: active.seoDone ? 'var(--en-bg)' : 'var(--bg-card-soft)',
                    color: active.seoDone ? 'var(--en-ink)' : 'var(--text-muted)',
                  }}
                >
                  <Check className="h-3.5 w-3.5" /> Title & SEO
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    ['views', 'Views'],
                    ['retentionPct', 'Retention %'],
                    ['ctrPct', 'CTR %'],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field}>
                    <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
                      {label}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={active[field]}
                      onChange={(e) =>
                        dispatch({
                          type: 'UPDATE_VIDEO',
                          video: { ...active, [field]: Number(e.target.value) },
                        })
                      }
                      className="ed-input w-full px-2.5 py-2 text-[13px] font-bold tabular-nums"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
