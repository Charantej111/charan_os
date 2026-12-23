import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { cn } from '../../lib/utils';

const PRESETS = [
  { label: '25m', seconds: 25 * 60 },
  { label: '45m', seconds: 45 * 60 },
  { label: '5m', seconds: 5 * 60 },
];

export const FocusTimer: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer tabular-nums',
          running
            ? 'border-[#2264FF]/30 bg-[#E7F2FE] text-[#1E6BFF] shadow-sm'
            : 'border-black/8 bg-white/85 text-[#111318] hover:bg-white'
        )}
      >
        <Timer className={cn('h-3.5 w-3.5', running && 'animate-pulse')} />
        <span>
          {mins}:{secs}
        </span>
      </button>

      {open && (
        <div className="os-card absolute right-0 top-11 z-50 w-60 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5F6675]">Focus Session</span>
            <div className="flex gap-1">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(p.seconds);
                  }}
                  className="rounded-lg bg-[#F4F7FB] px-2 py-0.5 text-[11px] font-semibold text-[#111318] hover:bg-[#E7F2FE] hover:text-[#1E6BFF] cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="my-4 text-center font-display text-4xl font-bold tracking-tight text-[#111318] tabular-nums">
            {mins}:{secs}
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#101114] px-3 py-2 text-xs font-semibold text-white hover:bg-[#23262F] cursor-pointer transition-colors"
            >
              {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {running ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(25 * 60);
              }}
              aria-label="Reset timer"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-black/10 text-[#5F6675] hover:text-[#111318] hover:bg-[#F4F7FB] cursor-pointer transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
