import React, { useState } from 'react';
import { useCharanStore } from '../../store/useCharanStore';
import { CURRICULUM_DAY_MAP } from '../../data/curriculum';
import { TRACK_META, TRACK_ORDER, cn } from '../../lib/utils';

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
    <div className="max-w-[1160px] mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E8E8E2]">
        <div>
          <div className="text-[12px] text-[#969690] mb-1">Saturday cadence · Weeks 1–12</div>
          <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#141413]">
            Weekly Reviews
          </h1>
        </div>
        <div className="text-[13px] text-[#5E5E59] tabular-nums">
          Week {activeWeek}: {weekDone}/{weekTasks.length} tasks ({weekPct}%) · Avg {avgScore}/5
        </div>
      </header>

      <div className="flex items-center gap-1 overflow-x-auto border-b border-[#E8E8E2]">
        {state.weeklyReviews.map((w) => (
          <button
            key={w.weekNumber}
            onClick={() => setActiveWeek(w.weekNumber)}
            className={cn(
              'shrink-0 px-3 py-2 text-[12px] font-medium border-b-2 -mb-px transition-colors cursor-pointer tabular-nums',
              activeWeek === w.weekNumber
                ? 'border-[#141413] text-[#141413]'
                : 'border-transparent text-[#969690] hover:text-[#141413]'
            )}
          >
            Week {w.weekNumber}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 panel p-5 space-y-4">
          <div>
            <div className="text-[11.5px] text-[#969690] tabular-nums">{review.dateRange}</div>
            <h2 className="mt-0.5 text-[16px] font-semibold text-[#141413]">{review.theme}</h2>
          </div>

          <div className="divide-y divide-[#F0F0EB]">
            {TRACK_ORDER.map((id) => (
              <div key={id} className="flex items-center justify-between py-3">
                <span className="text-[13px] text-[#141413]">{TRACK_META[id].shortLabel}</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => update({ scores: { ...review.scores, [id]: n } })}
                      className={cn(
                        'h-7 w-7 rounded-[6px] border text-[12px] font-medium tabular-nums cursor-pointer transition-colors',
                        review.scores[id] === n
                          ? 'bg-[#141413] border-[#141413] text-white'
                          : 'bg-white border-[#E2E2DA] text-[#5E5E59] hover:border-[#C8C8C0]'
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 panel p-6 space-y-5">
          {(
            [
              ['wins', 'Wins & breakthroughs', 'What clicked this week?'],
              ['challenges', 'Friction & misses', 'Where did momentum slip?'],
              ['nextFocus', 'Next week’s focus', 'Top 3 priorities for next week…'],
            ] as const
          ).map(([field, label, placeholder]) => (
            <div key={field} className="space-y-1.5">
              <label className="block text-[12px] font-medium text-[#5E5E59]">{label}</label>
              <textarea
                rows={4}
                value={review[field]}
                onChange={(e) => update({ [field]: e.target.value })}
                placeholder={placeholder}
                className="input-clean w-full px-3.5 py-2.5 text-[13px] leading-relaxed"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
