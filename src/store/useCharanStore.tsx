import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import type {
  CaseStudy,
  CharanState,
  DailyTask,
  EnglishSession,
  GermanVocabCard,
  InterviewQuestion,
  JobApplication,
  SupabaseConfig,
  WeeklyReview,
  YouTubeVideo,
} from '../types';
import { GENERATED_CURRICULUM, CURRICULUM_DAYS } from '../data/curriculum';
import {
  SEED_CASE_STUDIES,
  SEED_ENGLISH_SESSIONS,
  SEED_GERMAN_GRAMMAR,
  SEED_GERMAN_VOCAB,
  SEED_INTERVIEW_QUESTIONS,
  SEED_JOBS,
  SEED_YOUTUBE_VIDEOS,
} from '../data/seedExtras';
import { getDefaultSelectedDate } from '../lib/utils';
import { fireConfetti } from '../lib/confetti';
import { pullStateFromSupabase, pushStateToSupabase } from '../lib/supabase';

const STORAGE_KEY = 'charan_os_state_v1';

export function buildInitialState(): CharanState {
  return {
    userName: 'Charan',
    selectedDate: getDefaultSelectedDate(),
    tasks: GENERATED_CURRICULUM.tasks.map((t) => ({ ...t })),
    dayNotes: {},
    bookmarkedResources: ['pm-svpg-operating-model', 'de-dw-nicos-weg', 'yt-davinci-training'],
    caseStudies: SEED_CASE_STUDIES,
    jobs: SEED_JOBS,
    interviewQuestions: SEED_INTERVIEW_QUESTIONS,
    englishSessions: SEED_ENGLISH_SESSIONS,
    germanVocab: SEED_GERMAN_VOCAB,
    germanGrammar: SEED_GERMAN_GRAMMAR,
    videos: SEED_YOUTUBE_VIDEOS,
    weeklyReviews: GENERATED_CURRICULUM.weeklyReviews,
    supabase: {
      url: import.meta.env.VITE_SUPABASE_URL ?? '',
      anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
      enabled: Boolean(
        import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
      ),
    },
  };
}

function loadState(): CharanState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialState();
    const parsed = JSON.parse(raw) as Partial<CharanState>;
    const base = buildInitialState();
    return {
      ...base,
      ...parsed,
      supabase: {
        ...base.supabase,
        ...(parsed.supabase ?? {}),
      },
    };
  } catch {
    return buildInitialState();
  }
}

type Action =
  | { type: 'SET_USER_NAME'; name: string }
  | { type: 'SET_SELECTED_DATE'; date: string }
  | { type: 'TOGGLE_TASK'; taskId: string }
  | { type: 'RESCHEDULE_TASK_NEXT'; taskId: string }
  | { type: 'SET_DAY_NOTE'; date: string; note: string }
  | { type: 'ADD_CUSTOM_TASK'; task: DailyTask }
  | { type: 'UPDATE_TASK'; task: DailyTask }
  | { type: 'DELETE_TASK'; taskId: string }
  | { type: 'TOGGLE_BOOKMARK'; resourceId: string }
  | { type: 'ADD_CASE_STUDY'; study: CaseStudy }
  | { type: 'UPDATE_CASE_STUDY'; study: CaseStudy }
  | { type: 'DELETE_CASE_STUDY'; studyId: string }
  | { type: 'ADD_JOB'; job: JobApplication }
  | { type: 'UPDATE_JOB'; job: JobApplication }
  | { type: 'DELETE_JOB'; jobId: string }
  | { type: 'UPDATE_INTERVIEW_Q'; item: InterviewQuestion }
  | { type: 'ADD_ENGLISH_SESSION'; session: EnglishSession }
  | { type: 'UPDATE_GERMAN_VOCAB'; card: GermanVocabCard }
  | { type: 'ADD_GERMAN_VOCAB'; card: GermanVocabCard }
  | { type: 'TOGGLE_GERMAN_GRAMMAR'; id: string }
  | { type: 'ADD_VIDEO'; video: YouTubeVideo }
  | { type: 'UPDATE_VIDEO'; video: YouTubeVideo }
  | { type: 'DELETE_VIDEO'; videoId: string }
  | { type: 'UPDATE_WEEKLY_REVIEW'; review: WeeklyReview }
  | { type: 'UPDATE_SUPABASE'; config: Partial<SupabaseConfig> }
  | { type: 'REPLACE_STATE'; state: CharanState }
  | { type: 'RESET_ALL' };

function reducer(state: CharanState, action: Action): CharanState {
  switch (action.type) {
    case 'SET_USER_NAME':
      return { ...state, userName: action.name };

    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.date };

    case 'TOGGLE_TASK': {
      const target = state.tasks.find((t) => t.id === action.taskId);
      if (target && !target.completed) {
        window.setTimeout(() => fireConfetti(), 0);
      }
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.taskId
            ? {
                ...t,
                completed: !t.completed,
                completedAt: !t.completed ? new Date().toISOString() : undefined,
              }
            : t
        ),
      };
    }

    case 'RESCHEDULE_TASK_NEXT': {
      const target = state.tasks.find((t) => t.id === action.taskId);
      if (!target) return state;
      const nextActive = CURRICULUM_DAYS.find(
        (d) => !d.isRestDay && d.date > target.date
      );
      if (!nextActive) return state;
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.taskId
            ? {
                ...t,
                rescheduledFrom: t.rescheduledFrom ?? t.date,
                date: nextActive.date,
                dayNumber: nextActive.dayNumber,
              }
            : t
        ),
      };
    }

    case 'SET_DAY_NOTE':
      return {
        ...state,
        dayNotes: { ...state.dayNotes, [action.date]: action.note },
      };

    case 'ADD_CUSTOM_TASK':
      return { ...state, tasks: [...state.tasks, action.task] };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.task.id ? action.task : t)),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.taskId),
      };

    case 'TOGGLE_BOOKMARK': {
      const exists = state.bookmarkedResources.includes(action.resourceId);
      return {
        ...state,
        bookmarkedResources: exists
          ? state.bookmarkedResources.filter((id) => id !== action.resourceId)
          : [...state.bookmarkedResources, action.resourceId],
      };
    }

    case 'ADD_CASE_STUDY':
      return { ...state, caseStudies: [action.study, ...state.caseStudies] };

    case 'UPDATE_CASE_STUDY':
      return {
        ...state,
        caseStudies: state.caseStudies.map((cs) =>
          cs.id === action.study.id ? action.study : cs
        ),
      };

    case 'DELETE_CASE_STUDY':
      return {
        ...state,
        caseStudies: state.caseStudies.filter((cs) => cs.id !== action.studyId),
      };

    case 'ADD_JOB':
      return { ...state, jobs: [action.job, ...state.jobs] };

    case 'UPDATE_JOB':
      return {
        ...state,
        jobs: state.jobs.map((j) => (j.id === action.job.id ? action.job : j)),
      };

    case 'DELETE_JOB':
      return {
        ...state,
        jobs: state.jobs.filter((j) => j.id !== action.jobId),
      };

    case 'UPDATE_INTERVIEW_Q':
      return {
        ...state,
        interviewQuestions: state.interviewQuestions.map((q) =>
          q.id === action.item.id ? action.item : q
        ),
      };

    case 'ADD_ENGLISH_SESSION':
      return {
        ...state,
        englishSessions: [...state.englishSessions, action.session],
      };

    case 'UPDATE_GERMAN_VOCAB':
      return {
        ...state,
        germanVocab: state.germanVocab.map((v) =>
          v.id === action.card.id ? action.card : v
        ),
      };

    case 'ADD_GERMAN_VOCAB':
      return { ...state, germanVocab: [action.card, ...state.germanVocab] };

    case 'TOGGLE_GERMAN_GRAMMAR':
      return {
        ...state,
        germanGrammar: state.germanGrammar.map((g) =>
          g.id === action.id ? { ...g, completed: !g.completed } : g
        ),
      };

    case 'ADD_VIDEO':
      return { ...state, videos: [action.video, ...state.videos] };

    case 'UPDATE_VIDEO':
      return {
        ...state,
        videos: state.videos.map((v) => (v.id === action.video.id ? action.video : v)),
      };

    case 'DELETE_VIDEO':
      return {
        ...state,
        videos: state.videos.filter((v) => v.id !== action.videoId),
      };

    case 'UPDATE_WEEKLY_REVIEW':
      return {
        ...state,
        weeklyReviews: state.weeklyReviews.map((w) =>
          w.weekNumber === action.review.weekNumber
            ? { ...action.review, savedAt: new Date().toISOString() }
            : w
        ),
      };

    case 'UPDATE_SUPABASE':
      return {
        ...state,
        supabase: { ...state.supabase, ...action.config },
      };

    case 'REPLACE_STATE':
      return action.state;

    case 'RESET_ALL':
      localStorage.removeItem(STORAGE_KEY);
      return buildInitialState();

    default:
      return state;
  }
}

interface StoreContextValue {
  state: CharanState;
  dispatch: React.Dispatch<Action>;
  pushCloud: () => Promise<{ ok: boolean; error?: string }>;
  pullCloud: () => Promise<{ ok: boolean; error?: string }>;
  syncing: boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const CharanProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);
  const [syncing, setSyncing] = React.useState(false);
  const syncTimerRef = useRef<number | null>(null);

  // Persist locally on every state change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  // Auto-sync to Supabase when enabled (debounced 2.5s)
  useEffect(() => {
    if (!state.supabase.enabled || !state.supabase.url || !state.supabase.anonKey) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(async () => {
      const res = await pushStateToSupabase(state);
      if (res.ok && res.syncedAt) {
        // Avoid infinite loop: only update timestamp if significantly newer
        const prev = state.supabase.lastSyncedAt ? Date.parse(state.supabase.lastSyncedAt) : 0;
        if (Date.parse(res.syncedAt) - prev > 15000) {
          dispatch({ type: 'UPDATE_SUPABASE', config: { lastSyncedAt: res.syncedAt } });
        }
      }
    }, 2500);
    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    state.tasks,
    state.dayNotes,
    state.caseStudies,
    state.jobs,
    state.germanVocab,
    state.germanGrammar,
    state.videos,
    state.weeklyReviews,
    state.englishSessions,
    state.supabase.enabled,
  ]);

  const pushCloud = async () => {
    setSyncing(true);
    try {
      const res = await pushStateToSupabase(state);
      if (res.ok && res.syncedAt) {
        dispatch({ type: 'UPDATE_SUPABASE', config: { lastSyncedAt: res.syncedAt, enabled: true } });
      }
      return { ok: res.ok, error: res.error };
    } finally {
      setSyncing(false);
    }
  };

  const pullCloud = async () => {
    setSyncing(true);
    try {
      const res = await pullStateFromSupabase(state.supabase);
      if (res.ok && res.data) {
        dispatch({ type: 'REPLACE_STATE', state: res.data });
      }
      return { ok: res.ok, error: res.error };
    } finally {
      setSyncing(false);
    }
  };

  return (
    <StoreContext.Provider value={{ state, dispatch, pushCloud, pullCloud, syncing }}>
      {children}
    </StoreContext.Provider>
  );
};

export function useCharanStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useCharanStore must be used within CharanProvider');
  return ctx;
}
