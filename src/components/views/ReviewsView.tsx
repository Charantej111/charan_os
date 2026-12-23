import React, { useState } from 'react';
import { useCharanStore } from '../../store/useCharanStore';
import { CURRICULUM_DAY_MAP } from '../../data/curriculum';
import { TRACK_META, TRACK_ORDER } from '../../lib/utils';

export const ReviewsView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [activeWeek, setActiveWeek] = useState(1);

  const review =
    state.weeklyReviews.find((w) => w.weekNumber === activeWeek) ?? state.weeklyReviews[0];

  const weekTasks = state.tasks.filter(
    (t) => (CURRICULUM_DAY_MAP[t.date]?.weekNumber ?? 1) === activeWeek
  );
  const weekDone = weekTasks.filter((t) => t.completed).length;
  const weekPct = weekTasks.length ? Math.round((weekDone / weekTasks.length) * 100) : 0;

  const ratedScores = TRACK_ORDER.map((id) => review.scores[id]).filter((s) => s > 0);
  const avgScore =
    ratedScores.length > 0
      ? (ratedScores.reduce((a, b) => a + b, 0) / ratedScores.length).toFixed(1)
      : '—';

  const update = (patch: Partial<typeof review>) => {
    dispatch({
      type: 'UPDATE_WEEKLY_REVIEW',
      review: { ...review, ...patch },
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--pm-ring)' }}>
            Saturday cadence · Weeks 1–12
          </p>
          <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">
            Weekly Reviews
          </h1>
        </div>
        <div
          className="rounded-full px-4 py-1.5 text-[12.5px] font-bold tabular-nums self-start sm:self-auto"
          style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)', color: 'var(--text-muted)' }}
        >
          W{activeWeek}: {weekDone}/{weekTasks.length} ({weekPct}%) · Avg {avgScore}/5
        </div>
      </header>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {state.weeklyReviews.map((w) => {
          const active = activeWeek === w.weekNumber;
          return (
            <button
              key={w.weekNumber}
              onClick={() => setActiveWeek(w.weekNumber)}
              className="shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold cursor-pointer transition-all tabular-nums"
              style={{
                backgroundColor: active ? 'var(--bg-pill-active)' : 'var(--bg-card)',
                color: active ? 'var(--text-pill-active)' : 'var(--text-muted)',
                border: '1px solid var(--border-hair)',
              }}
            >
              W{w.weekNumber}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 ed-card p-6 space-y-4">
          <div>
            <div className="text-[11.5px] font-bold tabular-nums" style={{ color: 'var(--text-soft)' }}>
              {review.dateRange}
            </div>
            <h2 className="mt-1 text-[17px] font-extrabold">{review.theme}</h2>
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--border-hair)' }}>
            {TRACK_ORDER.map((id) => (
              <div key={id} className="flex items-center justify-between py-3">
                <span className="text-[13px] font-semibold">{TRACK_META[id].shortLabel}</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => {
                    const selected = review.scores[id] === n;
                    return (
                      <button
                        key={n}
                        onClick={() => update({ scores: { ...review.scores, [id]: n } })}
                        className="h-8 w-8 rounded-[10px] border text-[12px] font-bold tabular-nums cursor-pointer transition-colors"
                        style={{
                          backgroundColor: selected ? 'var(--bg-pill-active)' : 'var(--bg-card-soft)',
                          borderColor: selected ? 'var(--bg-pill-active)' : 'var(--border-hair)',
                          color: selected ? 'var(--text-pill-active)' : 'var(--text-muted)',
                        }}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 ed-card p-6 space-y-5">
          {(
            [
              ['wins', 'Wins & breakthroughs', 'What clicked this week?'],
              ['challenges', 'Friction & misses', 'Where did momentum slip?'],
              ['nextFocus', 'Next week’s focus', 'Top 3 priorities for next week…'],
            ] as const
          ).map(([field, label, placeholder]) => (
            <div key={field} className="space-y-1.5">
              <label className="block text-[12px] font-bold" style={{ color: 'var(--text-soft)' }}>
                {label}
              </label>
              <textarea
                rows={4}
                value={review[field]}
                onChange={(e) => update({ [field]: e.target.value })}
                placeholder={placeholder}
                className="ed-input w-full px-3.5 py-2.5 text-[13px] leading-relaxed"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
