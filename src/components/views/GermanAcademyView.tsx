import React, { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Plus, Volume2 } from 'lucide-react';
import type { GermanVocabCard } from '../../types';
import { useCharanStore } from '../../store/useCharanStore';
import { cn } from '../../lib/utils';
import { Select } from '../ui/Select';

const ARTICLE_COLOR: Record<string, string> = {
  der: '#3B82F6',
  die: '#E64980',
  das: '#20A06A',
};

export const GermanAcademyView: React.FC = () => {
  const { state, dispatch } = useCharanStore();
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [german, setGerman] = useState('');
  const [article, setArticle] = useState<'' | 'der' | 'die' | 'das'>('');
  const [english, setEnglish] = useState('');
  const [example, setExample] = useState('');

  const vocab = state.germanVocab;
  const activeCard = vocab[cardIdx % Math.max(vocab.length, 1)];
  const masteredCount = vocab.filter((v) => v.mastery === 'mastered').length;
  const grammarDone = state.germanGrammar.filter((g) => g.completed).length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (vocab.length === 0) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        setFlipped(false);
        setCardIdx((i) => (i + 1) % vocab.length);
      } else if (e.code === 'ArrowLeft') {
        setFlipped(false);
        setCardIdx((i) => (i - 1 + vocab.length) % vocab.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [vocab.length]);

  const speakGerman = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = 'de-DE';
    utt.rate = 0.88;
    window.speechSynthesis.speak(utt);
  };

  const setMastery = (mastery: GermanVocabCard['mastery']) => {
    if (!activeCard) return;
    dispatch({
      type: 'UPDATE_GERMAN_VOCAB',
      card: { ...activeCard, mastery, lastReviewed: new Date().toISOString() },
    });
    setFlipped(false);
    setCardIdx((i) => (i + 1) % vocab.length);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!german.trim() || !english.trim()) return;
    dispatch({
      type: 'ADD_GERMAN_VOCAB',
      card: {
        id: `gv-${Date.now()}`,
        german: german.trim(),
        article: article || undefined,
        english: english.trim(),
        category: 'Custom',
        example: example.trim() || '—',
        mastery: 'new',
      },
    });
    setGerman('');
    setEnglish('');
    setExample('');
    setArticle('');
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold mb-1" style={{ color: 'var(--de-ink)' }}>
            German A1 · CEFR Foundation
          </p>
          <h1 className="text-[30px] font-extrabold tracking-[-0.03em]">
            Vocabulary & A1 Syllabus
          </h1>
        </div>
        <div className="flex items-center gap-3 text-[12.5px] font-bold tabular-nums">
          <span className="rounded-full px-3.5 py-1.5" style={{ backgroundColor: 'var(--de-bg)', color: 'var(--de-ink)' }}>
            {masteredCount}/{vocab.length} mastered
          </span>
          <span className="rounded-full px-3.5 py-1.5" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hair)' }}>
            {grammarDone}/{state.germanGrammar.length} grammar
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          {activeCard && (
            <div className="perspective-1000">
              <div
                onClick={() => setFlipped((f) => !f)}
                className={cn(
                  'preserve-3d relative h-[260px] w-full cursor-pointer transition-transform duration-400',
                  flipped && 'rotate-y-180'
                )}
              >
                <div
                  className="backface-hidden absolute inset-0 rounded-[26px] p-8 flex flex-col items-center justify-center text-center shadow-sm"
                  style={{ backgroundColor: 'var(--de-bg)', color: 'var(--text-ink)' }}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakGerman(`${activeCard.article ? `${activeCard.article} ` : ''}${activeCard.german}`);
                    }}
                    title="Listen to German pronunciation"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-105"
                    style={{ backgroundColor: 'var(--chip-on-pastel)', color: 'var(--text-ink)' }}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-2 text-[12.5px] mb-3">
                    {activeCard.article && (
                      <span className="font-extrabold" style={{ color: ARTICLE_COLOR[activeCard.article] }}>
                        {activeCard.article}
                      </span>
                    )}
                    <span className="opacity-70 font-semibold">{activeCard.category}</span>
                  </div>
                  <div className="text-[36px] font-extrabold tracking-[-0.025em]">
                    {activeCard.german}
                  </div>
                  <span className="mt-6 text-[11.5px] opacity-65 font-medium">
                    Click or press Space to flip · Arrows to skip
                  </span>
                </div>

                <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-[26px] bg-[#171822] text-white p-8 flex flex-col items-center justify-center text-center shadow-xl border border-white/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-white/55 mb-2">
                    English
                  </span>
                  <div className="text-[30px] font-extrabold tracking-[-0.02em]">
                    {activeCard.english}
                  </div>
                  <p className="mt-4 text-[13.5px] text-white/80 max-w-sm">
                    “{activeCard.example}”
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i - 1 + vocab.length) % vocab.length);
                }}
                className="btn-ghost h-9 w-9 inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 text-[12px] font-bold tabular-nums" style={{ color: 'var(--text-soft)' }}>
                {cardIdx + 1} / {vocab.length}
              </span>
              <button
                onClick={() => {
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % vocab.length);
                }}
                className="btn-ghost h-9 w-9 inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMastery('learning')}
                className="btn-ghost px-4 h-9 text-[12px] cursor-pointer"
              >
                Review again
              </button>
              <button
                onClick={() => setMastery('mastered')}
                className="btn-primary px-4 h-9 text-[12px] cursor-pointer"
              >
                Mastered ✓
              </button>
            </div>
          </div>

          <form onSubmit={handleAdd} className="ed-card p-4 space-y-2.5">
            <div className="text-[12.5px] font-bold">Add vocabulary card</div>
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-3">
                <Select
                  value={article}
                  onChange={(v) => setArticle(v as '' | 'der' | 'die' | 'das')}
                  options={[
                    { value: '', label: 'Article' },
                    { value: 'der', label: 'der' },
                    { value: 'die', label: 'die' },
                    { value: 'das', label: 'das' },
                  ]}
                  ariaLabel="German noun article"
                />
              </div>
              <input
                value={german}
                onChange={(e) => setGerman(e.target.value)}
                placeholder="German"
                className="col-span-4 ed-input px-2.5 py-2 text-[12.5px]"
              />
              <input
                value={english}
                onChange={(e) => setEnglish(e.target.value)}
                placeholder="English"
                className="col-span-5 ed-input px-2.5 py-2 text-[12.5px]"
              />
            </div>
            <div className="flex gap-2">
              <input
                value={example}
                onChange={(e) => setExample(e.target.value)}
                placeholder="Example sentence (optional)"
                className="ed-input flex-1 px-2.5 py-2 text-[12.5px]"
              />
              <button
                type="submit"
                className="ed-btn-dark inline-flex items-center gap-1 px-4 text-[12px] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-6 ed-card divide-y overflow-hidden" style={{ borderColor: 'var(--border-hair)' }}>
          <div className="px-5 py-3.5 text-[12.5px] font-bold" style={{ backgroundColor: 'var(--bg-card-soft)' }}>
            Goethe-Zertifikat A1 Syllabus
          </div>
          {state.germanGrammar.map((g) => (
            <button
              key={g.id}
              onClick={() => dispatch({ type: 'TOGGLE_GERMAN_GRAMMAR', id: g.id })}
              className="w-full text-left flex items-start gap-3 px-5 py-3.5 transition-colors cursor-pointer"
              style={{ borderColor: 'var(--border-hair)' }}
            >
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                style={{
                  backgroundColor: g.completed ? 'var(--en-ring)' : 'transparent',
                  borderColor: g.completed ? 'var(--en-ring)' : 'var(--border-input)',
                  color: '#FFFFFF',
                }}
              >
                {g.completed && <Check className="h-3 w-3 stroke-[3]" />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('text-[13px] font-bold', g.completed && 'line-through opacity-55')}>
                    {g.topic}
                  </span>
                  <span className="text-[11px] font-bold tabular-nums shrink-0" style={{ color: 'var(--de-ink)' }}>
                    W{g.week}
                  </span>
                </div>
                <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {g.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
