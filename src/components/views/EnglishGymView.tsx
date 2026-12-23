import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mic, RefreshCw, RotateCcw, Square, Trash2 } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useCharanStore } from '../../store/useCharanStore';
import { ENGLISH_PROMPTS } from '../../data/seedExtras';
import { cn, formatShortDate, getTodayISO } from '../../lib/utils';

interface Attempt {
  id: string;
  label: string;
  url: string;
  durationSec: number;
}

export const EnglishGymView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [promptIdx, setPromptIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [selectedAttemptId, setSelectedAttemptId] = useState<string | null>(null);
  const [fillerCount, setFillerCount] = useState(0);
  const [scores, setScores] = useState({
    fluency: 3,
    pronunciation: 3,
    grammar: 3,
    coherence: 3,
    confidence: 3,
  });
  const [notes, setNotes] = useState('');
  const [recordError, setRecordError] = useState('');

  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      attempts.forEach((a) => URL.revokeObjectURL(a.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chartData = useMemo(
    () =>
      state.englishSessions.map((s, idx) => {
        const avg =
          (s.scores.fluency +
            s.scores.pronunciation +
            s.scores.grammar +
            s.scores.coherence +
            s.scores.confidence) /
          5;
        return {
          label: idx === 0 ? 'Base' : `S${idx + 1}`,
          avg: Number(avg.toFixed(1)),
        };
      }),
    [state.englishSessions]
  );

  const fmtTime = (sec: number) =>
    `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

  const stopTimer = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startRecording = async () => {
    setRecordError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      elapsedRef.current = 0;
      setElapsedSec(0);

      mr.ondataavailable = (e) => chunksRef.current.push(e.data);
      mr.onstop = () => {
        stopTimer();
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        const dur = Math.max(1, elapsedRef.current);
        setAttempts((prev) => {
          const nextNum = prev.length + 1;
          const item: Attempt = {
            id: `att-${Date.now()}`,
            label: `Attempt ${nextNum}`,
            url,
            durationSec: dur,
          };
          setSelectedAttemptId(item.id);
          return [...prev, item];
        });
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRef.current = mr;
      mr.start();
      setRecording(true);
      timerRef.current = window.setInterval(() => {
        elapsedRef.current += 1;
        setElapsedSec(elapsedRef.current);
      }, 1000);
    } catch {
      setRecordError('Microphone permission unavailable — you can still score manually.');
    }
  };

  const stopRecording = () => {
    if (mediaRef.current && recording) {
      mediaRef.current.stop();
      setRecording(false);
    }
  };

  const deleteAttempt = (id: string) => {
    setAttempts((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target) URL.revokeObjectURL(target.url);
      const remaining = prev.filter((a) => a.id !== id);
      if (selectedAttemptId === id) {
        setSelectedAttemptId(remaining[remaining.length - 1]?.id ?? null);
      }
      return remaining;
    });
  };

  const nextPrompt = () => {
    if (recording) stopRecording();
    attempts.forEach((a) => URL.revokeObjectURL(a.url));
    setAttempts([]);
    setSelectedAttemptId(null);
    setPromptIdx((i) => (i + 1) % ENGLISH_PROMPTS.length);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = attempts.find((a) => a.id === selectedAttemptId) ?? attempts[attempts.length - 1];
    dispatch({
      type: 'ADD_ENGLISH_SESSION',
      session: {
        id: `en-${Date.now()}`,
        date: getTodayISO(),
        prompt: ENGLISH_PROMPTS[promptIdx],
        durationSec: chosen?.durationSec ?? 0,
        fillerCount,
        scores: { ...scores },
        notes: [
          chosen ? `${chosen.label} (${fmtTime(chosen.durationSec)})` : '',
          attempts.length > 1 ? `${attempts.length} total attempts` : '',
          notes.trim(),
        ]
          .filter(Boolean)
          .join(' · '),
      },
    });
    attempts.forEach((a) => URL.revokeObjectURL(a.url));
    setAttempts([]);
    setSelectedAttemptId(null);
    setNotes('');
    setFillerCount(0);
    setElapsedSec(0);
  };

  return (
    <div className="max-w-[1160px] mx-auto space-y-6">
      <header>
        <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--en-ink)' }}>
          English Gym · 30m/day
        </p>
        <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">
          Communication & Speaking Practice
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* Focused Prompt Card with Multi-Attempt Recorder */}
          <div
            className="rounded-[26px] p-6 space-y-5 shadow-sm"
            style={{ backgroundColor: 'var(--en-bg)', color: 'var(--text-ink)' }}
          >
            <div className="flex items-center justify-between text-[11.5px] font-bold opacity-75">
              <span>Prompt {promptIdx + 1} of {ENGLISH_PROMPTS.length}</span>
              <button
                onClick={nextPrompt}
                className="inline-flex items-center gap-1 hover:opacity-100 cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" /> Next prompt
              </button>
            </div>
            <p className="text-[20px] font-extrabold leading-snug">
              {ENGLISH_PROMPTS[promptIdx]}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              {recording ? (
                <button
                  onClick={stopRecording}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D94862] px-5 py-2.5 text-[12.5px] font-bold text-white cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5" />
                  Stop ({fmtTime(elapsedSec)})
                </button>
              ) : (
                <button
                  onClick={startRecording}
                  className="ed-btn-dark inline-flex items-center gap-2 px-5 py-2.5 text-[12.5px] cursor-pointer"
                >
                  {attempts.length > 0 ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      Re-record (Attempt {attempts.length + 1})
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5" />
                      Start recording
                    </>
                  )}
                </button>
              )}

              {attempts.length > 0 && !recording && (
                <button
                  onClick={() => {
                    attempts.forEach((a) => URL.revokeObjectURL(a.url));
                    setAttempts([]);
                    setSelectedAttemptId(null);
                  }}
                  className="rounded-full px-3.5 py-2 text-[12px] font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--chip-on-pastel)', color: 'var(--text-ink)' }}
                >
                  Clear attempts
                </button>
              )}
            </div>

            {recordError && <p className="text-[12px] font-semibold text-[#C97A18]">{recordError}</p>}

            {/* Recorded Attempts List — replay, compare, pick best or delete */}
            {attempts.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-bold uppercase tracking-wider opacity-70">
                  Recorded attempts ({attempts.length}) — select your best take to log
                </div>
                {attempts.map((a) => {
                  const chosen = a.id === selectedAttemptId;
                  return (
                    <div
                      key={a.id}
                      onClick={() => setSelectedAttemptId(a.id)}
                      className={cn(
                        'rounded-[16px] p-3 flex flex-wrap items-center justify-between gap-2.5 cursor-pointer transition-all',
                        chosen ? 'ring-2 ring-[#158F5E]' : ''
                      )}
                      style={{ backgroundColor: 'var(--bg-card)' }}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                          style={{
                            backgroundColor: chosen ? 'var(--en-ring)' : 'var(--bg-card-soft)',
                            color: chosen ? '#FFFFFF' : 'var(--text-ink)',
                          }}
                        >
                          {a.label}
                        </span>
                        <span className="text-[11.5px] font-semibold tabular-nums" style={{ color: 'var(--text-soft)' }}>
                          {fmtTime(a.durationSec)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <audio controls src={a.url} className="h-8 w-44 sm:w-52" />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteAttempt(a.id);
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-full opacity-60 hover:opacity-100 hover:text-[#D94862] cursor-pointer"
                          aria-label={`Delete ${a.label}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Rubric Logger */}
          <form onSubmit={handleSave} className="ed-card p-6 space-y-4">
            <h2 className="text-[15px] font-extrabold">Self-assessment</h2>
            <div className="divide-y" style={{ borderColor: 'var(--border-hair)' }}>
              {(
                [
                  ['fluency', 'Fluency'],
                  ['pronunciation', 'Pronunciation'],
                  ['grammar', 'Grammar & vocab'],
                  ['coherence', 'Coherence'],
                  ['confidence', 'Confidence'],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between py-2.5">
                  <span className="text-[13px] font-semibold">{label}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        type="button"
                        key={n}
                        onClick={() => setScores((p) => ({ ...p, [key]: n }))}
                        className="h-8 w-8 rounded-[10px] border text-[12px] font-bold tabular-nums cursor-pointer transition-colors"
                        style={{
                          backgroundColor: scores[key] === n ? 'var(--bg-pill-active)' : 'var(--bg-card)',
                          borderColor: scores[key] === n ? 'var(--bg-pill-active)' : 'var(--border-input)',
                          color: scores[key] === n ? 'var(--text-pill-active)' : 'var(--text-muted)',
                        }}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div>
                <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
                  Filler words
                </label>
                <input
                  type="number"
                  min={0}
                  value={fillerCount}
                  onChange={(e) => setFillerCount(Number(e.target.value))}
                  className="ed-input w-full px-3 py-2 text-[13px] tabular-nums"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold mb-1" style={{ color: 'var(--text-soft)' }}>
                  Note
                </label>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="One win or focus for next drill…"
                  className="ed-input w-full px-3 py-2 text-[13px]"
                />
              </div>
            </div>

            <button type="submit" className="ed-btn-dark px-5 py-2.5 text-[12.5px] cursor-pointer">
              Log session
            </button>
          </form>
        </div>

        {/* Right: Trend & History */}
        <div className="lg:col-span-5 space-y-5">
          <div className="ed-card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[14px] font-extrabold">Fluency trend</h3>
              <span className="text-[11px] font-semibold" style={{ color: 'var(--text-soft)' }}>
                Out of 5.0
              </span>
            </div>
            <div className="h-[190px] w-full flex items-center justify-center">
              {chartData.length === 0 ? (
                <p className="text-[12.5px] text-center px-6" style={{ color: 'var(--text-soft)' }}>
                  No speaking sessions logged yet. Record your Day 1 baseline to start tracking fluency.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,148,0.18)" />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#969690' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[1, 5]} tick={{ fontSize: 11, fill: '#969690' }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="avg" stroke="#18794E" strokeWidth={2.5} dot={{ r: 4, fill: '#18794E' }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="ed-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hair)' }}>
            <div className="px-5 py-3 text-[12px] font-bold" style={{ backgroundColor: 'var(--bg-card-soft)' }}>
              History ({state.englishSessions.length})
            </div>
            <div className="max-h-[300px] overflow-y-auto divide-y" style={{ borderColor: 'var(--border-hair)' }}>
              {[...state.englishSessions].reverse().map((s) => {
                const avg = (
                  (s.scores.fluency +
                    s.scores.pronunciation +
                    s.scores.grammar +
                    s.scores.coherence +
                    s.scores.confidence) /
                  5
                ).toFixed(1);
                return (
                  <div key={s.id} className="p-4">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-bold">{formatShortDate(s.date)}</span>
                      <span className="tabular-nums font-semibold" style={{ color: 'var(--en-ink)' }}>
                        {avg}/5 · {s.fillerCount} fillers
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                      {s.prompt}
                    </p>
                    {s.notes && (
                      <p className="mt-1 text-[11px]" style={{ color: 'var(--text-soft)' }}>
                        {s.notes}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
