export type TrackId = 'pm' | 'english' | 'german' | 'youtube';

export type NavSection =
  | 'overview'
  | 'roadmap'
  | 'pm'
  | 'english'
  | 'german'
  | 'youtube'
  | 'reviews'
  | 'resources'
  | 'settings';

export interface ResourceItem {
  id: string;
  title: string;
  author: string;
  track: TrackId;
  url: string;
  type: 'Guide' | 'Course' | 'Video' | 'Tool' | 'Template' | 'Practice' | 'Article';
  cost: 'Free' | 'Optional Paid';
  estMinutes: number;
  description: string;
}

export interface TaskResource {
  label: string;
  url: string;
}

export interface DailyTask {
  id: string;
  dayNumber: number;
  date: string; // YYYY-MM-DD
  track: TrackId;
  title: string;
  description: string;
  deliverable?: string;
  resourceId?: string;
  resourceLabel?: string;
  resourceUrl?: string;
  extraResources?: TaskResource[];
  estMinutes: number;
  completed: boolean;
  completedAt?: string;
  rescheduledFrom?: string;
  priority: 'high' | 'normal';
}

export interface CurriculumDay {
  dayNumber: number; // 1..90
  date: string; // YYYY-MM-DD
  weekday: string;
  weekNumber: number; // 1..13
  isRestDay: boolean;
  theme: string;
  weekTheme: string;
  note: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'Case Study' | 'Teardown';
  status: 'Not Started' | 'Drafting' | 'Review' | 'Portfolio Ready';
  progress: number;
  problem: string;
  users: string;
  solution: string;
  prioritization: string;
  metrics: string;
  lessons: string;
  link?: string;
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  platform: 'LinkedIn' | 'Bayt' | 'Naukri Gulf' | 'Company Site' | 'Referral';
  status: 'Saved' | 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Rejected';
  appliedDate?: string;
  url?: string;
  notes: string;
}

export interface InterviewQuestion {
  id: string;
  category: 'Product Sense' | 'Execution' | 'Strategy' | 'Technical / AI' | 'Behavioral';
  question: string;
  framework: string;
  draftAnswer: string;
  practiced: boolean;
}

export interface EnglishSession {
  id: string;
  date: string;
  prompt: string;
  durationSec: number;
  fillerCount: number;
  scores: {
    fluency: number;
    pronunciation: number;
    grammar: number;
    coherence: number;
    confidence: number;
  };
  notes: string;
}

export interface GermanVocabCard {
  id: string;
  german: string;
  article?: 'der' | 'die' | 'das' | '';
  english: string;
  category: string;
  example: string;
  mastery: 'new' | 'learning' | 'mastered';
  lastReviewed?: string;
}

export interface GermanGrammarItem {
  id: string;
  topic: string;
  week: number;
  description: string;
  completed: boolean;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  pillar: 'Tech & PM' | 'Personal Story' | 'Lifestyle' | 'Shorts';
  status: 'Idea' | 'Scripted' | 'Filmed' | 'Edited' | 'Published';
  hook: string;
  thumbnailDone: boolean;
  seoDone: boolean;
  publishDate?: string;
  views: number;
  retentionPct: number;
  ctrPct: number;
  likes: number;
  notes: string;
}

export interface WeeklyReview {
  weekNumber: number;
  dateRange: string;
  theme: string;
  scores: Record<TrackId, number>; // 1..5
  wins: string;
  challenges: string;
  nextFocus: string;
  savedAt?: string;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  enabled: boolean;
  lastSyncedAt?: string;
}

export interface CharanState {
  userName: string;
  selectedDate: string; // YYYY-MM-DD
  tasks: DailyTask[];
  dayNotes: Record<string, string>;
  bookmarkedResources: string[];
  caseStudies: CaseStudy[];
  jobs: JobApplication[];
  interviewQuestions: InterviewQuestion[];
  englishSessions: EnglishSession[];
  germanVocab: GermanVocabCard[];
  germanGrammar: GermanGrammarItem[];
  videos: YouTubeVideo[];
  weeklyReviews: WeeklyReview[];
  supabase: SupabaseConfig;
}
