import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Search } from 'lucide-react';
import type { TrackId } from '../../types';
import { RESOURCE_LIBRARY } from '../../data/resources';
import { useCharanStore } from '../../store/useCharanStore';
import { TRACK_META, TRACK_ORDER, cn } from '../../lib/utils';

const TRACK_VARS: Record<TrackId, { bg: string; ink: string; dot: string }> = {
  pm: { bg: 'var(--pm-bg)', ink: 'var(--pm-ink)', dot: 'var(--pm-ring)' },
  english: { bg: 'var(--en-bg)', ink: 'var(--en-ink)', dot: 'var(--en-ring)' },
  german: { bg: 'var(--de-bg)', ink: 'var(--de-ink)', dot: 'var(--de-ring)' },
  youtube: { bg: 'var(--yt-bg)', ink: 'var(--yt-ink)', dot: 'var(--yt-ring)' },
};

export const ResourcesView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [filter, setFilter] = useState<TrackId | 'all' | 'saved'>('all');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    return RESOURCE_LIBRARY.filter((r) => {
      if (filter === 'saved' && !state.bookmarkedResources.includes(r.id)) return false;
      if (filter !== 'all' && filter !== 'saved' && r.track !== filter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!`${r.title} ${r.author} ${r.description} ${r.type}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [filter, query, state.bookmarkedResources]);

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <header>
        <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--pm-ring)' }}>
          {RESOURCE_LIBRARY.length} curated free & institutional sources
        </p>
        <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">
          Resource Library
        </h1>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5"
            style={{ color: 'var(--text-soft)' }}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SVPG, Goethe, Resolve, Amplitude…"
            className="ed-input w-full pl-9 pr-3 py-2 text-[12.5px]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', ...TRACK_ORDER, 'saved'] as const).map((t) => {
            const active = filter === t;
            return (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className="rounded-full px-3.5 py-1.5 text-[12px] font-bold cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--bg-pill-active)' : 'var(--bg-card)',
                  color: active ? 'var(--text-pill-active)' : 'var(--text-muted)',
                  border: '1px solid var(--border-hair)',
                }}
              >
                {t === 'all' ? 'All' : t === 'saved' ? 'Saved' : TRACK_META[t].shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="ed-card overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr
              className="border-b text-[11px] font-bold"
              style={{
                borderColor: 'var(--border-hair)',
                backgroundColor: 'var(--bg-card-soft)',
                color: 'var(--text-soft)',
              }}
            >
              <th className="py-3 px-5">Resource</th>
              <th className="py-3 px-4">Track</th>
              <th className="py-3 px-4">Type</th>
              <th className="py-3 px-4">Time</th>
              <th className="py-3 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border-hair)' }}>
            {items.map((r) => {
              const saved = state.bookmarkedResources.includes(r.id);
              const tv = TRACK_VARS[r.track];
              return (
                <tr key={r.id} className="transition-colors">
                  <td className="py-3.5 px-5">
                    <div className="text-[13.5px] font-bold">{r.title}</div>
                    <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      {r.author}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{ backgroundColor: tv.bg, color: tv.ink }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: tv.dot }}
                      />
                      {TRACK_META[r.track].shortLabel}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    {r.type}
                  </td>
                  <td
                    className="py-3.5 px-4 text-[12px] tabular-nums"
                    style={{ color: 'var(--text-soft)' }}
                  >
                    {r.estMinutes}m
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <button
                      onClick={() => dispatch({ type: 'TOGGLE_BOOKMARK', resourceId: r.id })}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full cursor-pointer transition-opacity opacity-75 hover:opacity-100"
                      style={{ color: saved ? 'var(--pm-ring)' : 'var(--text-soft)' }}
                      aria-label="Bookmark resource"
                    >
                      <Bookmark
                        className={cn('h-4 w-4', saved && 'fill-current')}
                      />
                    </button>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors"
                      style={{ backgroundColor: 'var(--bg-card-soft)', color: 'var(--text-ink)' }}
                      aria-label={`Open ${r.title}`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
