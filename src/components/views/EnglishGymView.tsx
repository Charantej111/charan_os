import React, { useMemo, useRef, useState } from 'react';
import { Mic, RefreshCw, Square } from 'lucide-react';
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

export const EnglishGymView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [promptIdx, setPromptIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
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

  const toggleRecording = async () => {
    setRecordError('');
    if (recording && mediaRef.current) {
      mediaRef.current.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => chunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRef.current = mr;
      mr.start();
      setRecording(true);
    } catch {
      setRecordError('Microphone permission unavailable — you can still score manually.');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({
      type: 'ADD_ENGLISH_SESSION',
      session: {
        id: `en-${Date.now()}`,
        date: getTodayISO(),
        prompt: ENGLISH_PROMPTS[promptIdx],
        durationSec: 120,
        fillerCount,
        scores: { ...scores },
        notes: notes.trim(),
      },
    });
    setNotes('');
    setFillerCount(0);
  };

  return (
    <div className="max-w-[1160px] mx-auto space-y-6">
      <header className="pb-6 border-b border-[#E8E8E2]">
        <div className="text-[12px] text-[#18794E] font-medium mb-1">English Gym · 30m/day</div>
        <h1 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#141413]">
          Communication & Speaking Practice
        </h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* Focused Prompt Card */}
          <div className="rounded-[26px] p-6 space-y-5 shadow-sm" style={{ backgroundColor: 'var(--en-bg)', color: 'var(--text-ink)' }}>
            <div className="flex items-center justify-between text-[11.5px] text-[#969690]">
              <span>Prompt {promptIdx + 1} of {ENGLISH_PROMPTS.length}</span>
              <button
                onClick={() => setPromptIdx((i) => (i + 1) % ENGLISH_PROMPTS.length)}
                className="inline-flex items-center gap-1 text-[#5E5E59] hover:text-[#141413] cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" /> Next prompt
              </button>
            </div>
            <p className="text-[19px] font-medium leading-snug text-[#141413]">
              {ENGLISH_PROMPTS[promptIdx]}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={toggleRecording}
                className={cn(
                  'inline-flex items-center gap-2 rounded-[8px] px-4 py-2 text-[12.5px] font-medium cursor-pointer transition-colors',
                  recording
                    ? 'bg-[#B42318] text-white'
                    : 'bg-[#141413] text-white hover:bg-[#2C2C2A]'
                )}
              >
                {recording ? <Square className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                {recording ? 'Stop recording' : 'Record answer'}
              </button>
              {audioUrl && <audio controls src={audioUrl} className="h-8" />}
            </div>
            {recordError && <p className="text-[12px] text-[#A66800]">{recordError}</p>}
          </div>

          {/* Crisp Segmented Rubric Logger */}
          <form onSubmit={handleSave} className="panel p-6 space-y-4">
            <h2 className="text-[14px] font-semibold text-[#141413]">Self-assessment</h2>
            <div className="divide-y divide-[#F0F0EB]">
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
                  <span className="text-[13px] text-[#141413]">{label}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        type="button"
                        key={n}
                        onClick={() => setScores((p) => ({ ...p, [key]: n }))}
                        className={cn(
                          'h-7 w-7 rounded-[6px] text-[12px] font-medium tabular-nums cursor-pointer transition-colors border',
                          scores[key] === n
                            ? 'bg-[#141413] border-[#141413] text-white'
                            : 'bg-white border-[#E8E8E2] text-[#5E5E59] hover:border-[#C8C8C0]'
                        )}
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
                <label className="block text-[11px] font-medium text-[#5E5E59] mb-1">
                  Filler words
                </label>
                <input
                  type="number"
                  min={0}
                  value={fillerCount}
                  onChange={(e) => setFillerCount(Number(e.target.value))}
                  className="input-clean w-full px-3 py-1.5 text-[13px] tabular-nums"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-[#5E5E59] mb-1">Note</label>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="One win or focus for next drill…"
                  className="input-clean w-full px-3 py-1.5 text-[13px]"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary px-4 py-2 text-[12.5px] cursor-pointer">
              Log session
            </button>
          </form>
        </div>

        {/* Right: Trend & History */}
        <div className="lg:col-span-5 space-y-5">
          <div className="panel p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[13.5px] font-semibold text-[#141413]">Fluency trend</h3>
              <span className="text-[11px] text-[#969690]">Out of 5.0</span>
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
                    <Line type="monotone" dataKey="avg" stroke="#18794E" strokeWidth={2} dot={{ r: 3.5, fill: '#18794E' }} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="panel divide-y divide-[#ECECE7] overflow-hidden">
            <div className="px-4 py-3 bg-[#F8F8F5] text-[12px] font-medium text-[#5E5E59]">
              History ({state.englishSessions.length})
            </div>
            <div className="max-h-[300px] overflow-y-auto divide-y divide-[#F0F0EB]">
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
                      <span className="font-medium text-[#141413]">{formatShortDate(s.date)}</span>
                      <span className="text-[#969690] tabular-nums">
                        {avg}/5 · {s.fillerCount} fillers
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] text-[#5E5E59]">{s.prompt}</p>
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
