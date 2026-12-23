import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Search } from 'lucide-react';
import type { TrackId } from '../../types';
import { RESOURCE_LIBRARY } from '../../data/resources';
import { useCharanStore } from '../../store/useCharanStore';
import { TRACK_META, TRACK_ORDER, cn } from '../../lib/utils';

const TRACK_COLORS: Record<TrackId, string> = {
  pm: '#5B4FE9',
  english: '#18794E',
  german: '#A66800',
  youtube: '#1E5FD6',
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
    <div className="max-w-[1160px] mx-auto space-y-6">
      <header className="pb-6 border-b border-[#E8E8E2]">
        <div className="text-[12px] text-[#969690] mb-1">
          {RESOURCE_LIBRARY.length} curated free & institutional sources
        </div>
        <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#141413]">
          Resource Library
        </h1>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#969690]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SVPG, Goethe, Resolve, Amplitude…"
            className="input-clean w-full pl-8 pr-3 py-1.5 text-[12.5px]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {(['all', ...TRACK_ORDER, 'saved'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={cn(
                'rounded-[6px] border px-2.5 py-1 text-[12px] font-medium cursor-pointer transition-colors',
                filter === t
                  ? 'bg-[#141413] border-[#141413] text-white'
                  : 'bg-white border-[#E2E2DA] text-[#5E5E59] hover:border-[#C8C8C0]'
              )}
            >
              {t === 'all' ? 'All' : t === 'saved' ? 'Saved' : TRACK_META[t].shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Directory Table */}
      <div className="panel overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-[#ECECE7] bg-[#F8F8F5] text-[11px] font-medium text-[#969690]">
              <th className="py-2.5 px-4">Resource</th>
              <th className="py-2.5 px-4">Track</th>
              <th className="py-2.5 px-4">Type</th>
              <th className="py-2.5 px-4">Time</th>
              <th className="py-2.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F0EB]">
            {items.map((r) => {
              const saved = state.bookmarkedResources.includes(r.id);
              return (
                <tr key={r.id} className="hover:bg-[#FAFAFA]">
                  <td className="py-3 px-4">
                    <div className="text-[13.5px] font-medium text-[#141413]">{r.title}</div>
                    <div className="text-[12px] text-[#5E5E59]">{r.author}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1.5 text-[12px] text-[#5E5E59]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: TRACK_COLORS[r.track] }}
                      />
                      {TRACK_META[r.track].shortLabel}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[12px] text-[#5E5E59]">{r.type}</td>
                  <td className="py-3 px-4 text-[12px] text-[#969690] tabular-nums">
                    {r.estMinutes}m
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => dispatch({ type: 'TOGGLE_BOOKMARK', resourceId: r.id })}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#969690] hover:text-[#141413] cursor-pointer"
                    >
                      <Bookmark
                        className={cn('h-3.5 w-3.5', saved && 'fill-[#141413] text-[#141413]')}
                      />
                    </button>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#969690] hover:text-[#141413] hover:bg-[#EFEFEA]"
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
