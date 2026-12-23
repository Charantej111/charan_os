import type {
  CaseStudy,
  JobApplication,
  InterviewQuestion,
  GermanVocabCard,
  GermanGrammarItem,
  YouTubeVideo,
  EnglishSession,
} from '../types';

export const SEED_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-delizoo',
    title: 'Delizoo',
    subtitle: 'Hyperlocal Food Delivery — Discovery to Launch',
    category: 'Case Study',
    status: 'Not Started',
    progress: 0,
    problem:
      'Busy urban professionals and students abandon food delivery checkout due to opaque delivery ETAs and cluttered restaurant menus.',
    users:
      'Primary: Time-poor young professionals ordering 4–5x/week. Secondary: Independent local kitchens needing predictable prep windows.',
    solution:
      'Smart ETA confidence bands, 1-tap reorder shelf, and a kitchen-load indicator that caps unrealistic promises.',
    prioritization:
      'Apply RICE scoring across ETA Confidence Band, Group Cart, Loyalty Coins, and AI Meal Recommender.',
    metrics:
      'North Star: Weekly Completed On-Time Orders. Supporting: Checkout Conversion %, ETA Accuracy ±5 min, D30 Retention.',
    lessons:
      'Document assumptions, trade-offs, and prototype iterations after Week 9 peer review.',
  },
  {
    id: 'cs-codetracker',
    title: 'CodeTracker',
    subtitle: 'Developer & Student Coding Consistency SaaS',
    category: 'Case Study',
    status: 'Not Started',
    progress: 0,
    problem:
      'Students preparing for tech placements struggle to track streaks and measure topic mastery across LeetCode, GitHub, and courses.',
    users:
      'Engineering students and junior devs building daily problem-solving habits ahead of interviews.',
    solution:
      'Unified streak & mastery dashboard with GitHub/LeetCode sync, weak-topic nudges, and peer accountability circles.',
    prioritization:
      'MVP focuses on Activation funnel (Connect 1 platform → Log first session → 7-day streak).',
    metrics:
      'Activation Rate (%), WAU/MAU stickiness, 7-day streak completion, Referral K-factor.',
    lessons: 'Draft onboarding funnel sketch in Week 6 alongside Amplitude Academy.',
  },
  {
    id: 'cs-careeros',
    title: 'CareerOS / InterviewPilot',
    subtitle: 'AI-Powered Interview Prep & Feedback Copilot',
    category: 'Case Study',
    status: 'Not Started',
    progress: 0,
    problem:
      'APM candidates lack structured, role-specific mock interview feedback without paying for expensive human coaches.',
    users:
      'Final-year students and early-career switchers targeting Product Manager / Analyst roles in UAE & globally.',
    solution:
      'Voice-first mock interviewer evaluating STAR clarity, metric rigor, and product sense using grounded rubric scoring.',
    prioritization:
      'Define AI evaluation criteria (faithfulness, relevance, hallucination guardrails) from Google Cloud GenAI Eval guide.',
    metrics:
      'Session completion rate, Rubric score uplift (Session 1 vs 5), User trust / CSAT rating.',
    lessons: 'Build full AI user journey & reliability trade-offs in Week 11.',
  },
  {
    id: 'cs-careem',
    title: 'Careem Super App Teardown',
    subtitle: 'UAE Market Benchmark Product Teardown',
    category: 'Teardown',
    status: 'Not Started',
    progress: 0,
    problem:
      'How does Careem bundle rides, food, grocery, and Careem Pay into a sticky daily habit across Dubai & the wider GCC?',
    users:
      'Dubai residents, commuters, and expats looking for unified convenience and Careem Plus value.',
    solution:
      'Deconstruct acquisition hook, Careem Plus subscription loop, cross-sell surfaces, and localization strengths.',
    prioritization:
      'Propose 2 high-impact feature experiments grounded in user review evidence.',
    metrics:
      'Estimated order frequency, Careem Plus attach rate, cross-vertical adoption.',
    lessons: 'Sharp UAE hiring signal to share on LinkedIn in Week 10.',
  },
];

export const SEED_JOBS: JobApplication[] = [
  {
    id: 'job-visa-apm',
    company: 'Visa',
    role: 'Associate Product Manager — Digital',
    location: 'Dubai, UAE',
    platform: 'LinkedIn',
    status: 'Saved',
    url: 'https://www.bayt.com/en/uae/jobs/product-manager-jobs/',
    notes: 'Benchmark listing from curriculum research. Highlight SQL, data fluency, Agile, and stakeholder clarity.',
  },
  {
    id: 'job-easygen-pa',
    company: 'Easygenerator',
    role: 'Product Analyst',
    location: 'Dubai, UAE',
    platform: 'LinkedIn',
    status: 'Saved',
    notes: 'Focus on Amplitude/funnels, product metrics, experimentation, and B2B SaaS curiosity.',
  },
  {
    id: 'job-hsbc-jpm',
    company: 'HSBC',
    role: 'Junior Product Manager — Digital Banking',
    location: 'Dubai, UAE',
    platform: 'Company Site',
    status: 'Saved',
    notes: 'Strong fit for structured PRDs, regulatory awareness, and outcome-oriented communication.',
  },
];

export const SEED_INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq-1',
    category: 'Product Sense',
    question: 'Design a product improvement for Delizoo to reduce checkout abandonment.',
    framework: 'Users → Pain Points → Solutions → Prioritization → Metrics',
    draftAnswer: '',
    practiced: false,
  },
  {
    id: 'iq-2',
    category: 'Behavioral',
    question: 'Tell me about a product or project you built from scratch (Ofzen / Delizoo).',
    framework: 'STAR (Situation, Task, Action, Result) + Lessons Learned',
    draftAnswer: '',
    practiced: false,
  },
  {
    id: 'iq-3',
    category: 'Execution',
    question: 'How do you prioritize between 5 competing feature requests from sales, engineering, and users?',
    framework: 'Clarify Goal → North Star Impact → RICE / Opportunity Sizing → Stakeholder Alignment',
    draftAnswer: '',
    practiced: false,
  },
  {
    id: 'iq-4',
    category: 'Execution',
    question: 'Which North Star metric would you choose for CodeTracker, and what guardrails would you track?',
    framework: 'Value Delivered → Frequency → Guardrail Metrics → Anti-gaming check',
    draftAnswer: '',
    practiced: false,
  },
  {
    id: 'iq-5',
    category: 'Technical / AI',
    question: 'How would you evaluate whether an AI mock-interview assistant is actually helping candidates?',
    framework: 'Offline Eval Rubrics → Grounding/Hallucination → Online A/B → Downstream Outcome',
    draftAnswer: '',
    practiced: false,
  },
  {
    id: 'iq-6',
    category: 'Strategy',
    question: 'Why should Careem invest more in Careem Plus rather than standalone vertical promos?',
    framework: 'LTV/CAC → Habit Loop → Retention Lift → Cross-Sell Economics',
    draftAnswer: '',
    practiced: false,
  },
  {
    id: 'iq-7',
    category: 'Behavioral',
    question: 'Tell me about a time you disagreed with a teammate and how you resolved it.',
    framework: 'STAR + Data-driven empathy + Outcome focus',
    draftAnswer: '',
    practiced: false,
  },
  {
    id: 'iq-8',
    category: 'Product Sense',
    question: 'How would you launch BC by Charan as a structured learning product for aspiring PMs?',
    framework: 'Target Audience → Jobs to Be Done → MVP Format → Growth Loop',
    draftAnswer: '',
    practiced: false,
  },
];

export const SEED_GERMAN_VOCAB: GermanVocabCard[] = [
  { id: 'gv-1', german: 'Guten Tag', english: 'Good day / Hello', category: 'Greetings', example: 'Guten Tag, ich heiße Charan.', mastery: 'new' },
  { id: 'gv-2', german: 'Wie geht es dir?', english: 'How are you? (informal)', category: 'Greetings', example: 'Hallo! Wie geht es dir heute?', mastery: 'new' },
  { id: 'gv-3', german: 'Name', article: 'der', english: 'name', category: 'Basics', example: 'Mein Name ist Charan.', mastery: 'new' },
  { id: 'gv-4', german: 'Beruf', article: 'der', english: 'profession / job', category: 'Basics', example: 'Was sind Sie von Beruf?', mastery: 'new' },
  { id: 'gv-5', german: 'Stadt', article: 'die', english: 'city', category: 'Travel', example: 'Dubai ist eine große Stadt.', mastery: 'new' },
  { id: 'gv-6', german: 'Land', article: 'das', english: 'country', category: 'Basics', example: 'Ich komme aus Indien.', mastery: 'new' },
  { id: 'gv-7', german: 'Mutter', article: 'die', english: 'mother', category: 'Family', example: 'Meine Mutter wohnt in Indien.', mastery: 'new' },
  { id: 'gv-8', german: 'Vater', article: 'der', english: 'father', category: 'Family', example: 'Mein Vater arbeitet viel.', mastery: 'new' },
  { id: 'gv-9', german: 'Bruder', article: 'der', english: 'brother', category: 'Family', example: 'Ich habe einen Bruder.', mastery: 'new' },
  { id: 'gv-10', german: 'Schwester', article: 'die', english: 'sister', category: 'Family', example: 'Meine Schwester lernt Deutsch.', mastery: 'new' },
  { id: 'gv-11', german: 'Zeit', article: 'die', english: 'time', category: 'Daily Life', example: 'Ich habe heute keine Zeit.', mastery: 'new' },
  { id: 'gv-12', german: 'Arbeit', article: 'die', english: 'work', category: 'Daily Life', example: 'Die Arbeit beginnt um neun Uhr.', mastery: 'new' },
  { id: 'gv-13', german: 'Kaffee', article: 'der', english: 'coffee', category: 'Food & Drink', example: 'Einen Kaffee, bitte!', mastery: 'new' },
  { id: 'gv-14', german: 'Wasser', article: 'das', english: 'water', category: 'Food & Drink', example: 'Ich trinke gern Wasser.', mastery: 'new' },
  { id: 'gv-15', german: 'Brot', article: 'das', english: 'bread', category: 'Food & Drink', example: 'Das Brot ist frisch.', mastery: 'new' },
  { id: 'gv-16', german: 'Preis', article: 'der', english: 'price', category: 'Shopping', example: 'Wie hoch ist der Preis?', mastery: 'new' },
  { id: 'gv-17', german: 'Bahnhof', article: 'der', english: 'train station', category: 'Travel', example: 'Wo ist der Bahnhof, bitte?', mastery: 'new' },
  { id: 'gv-18', german: 'Ticket', article: 'das', english: 'ticket', category: 'Travel', example: 'Ich brauche ein Ticket nach Berlin.', mastery: 'new' },
  { id: 'gv-19', german: 'Termin', article: 'der', english: 'appointment', category: 'Daily Life', example: 'Ich habe morgen einen Termin.', mastery: 'new' },
  { id: 'gv-20', german: 'Buch', article: 'das', english: 'book', category: 'Learning', example: 'Das Buch ist sehr interessant.', mastery: 'new' },
  { id: 'gv-21', german: 'Sprache', article: 'die', english: 'language', category: 'Learning', example: 'Deutsch ist eine schöne Sprache.', mastery: 'new' },
  { id: 'gv-22', german: 'können', english: 'can / to be able to', category: 'Modal Verbs', example: 'Ich kann ein bisschen Deutsch sprechen.', mastery: 'new' },
  { id: 'gv-23', german: 'müssen', english: 'must / to have to', category: 'Modal Verbs', example: 'Ich muss heute viel lernen.', mastery: 'new' },
  { id: 'gv-24', german: 'Entschuldigung', article: 'die', english: 'excuse me / apology', category: 'Greetings', example: 'Entschuldigung, können Sie das wiederholen?', mastery: 'new' },
];

export const SEED_GERMAN_GRAMMAR: GermanGrammarItem[] = [
  { id: 'gg-1', topic: 'Alphabet, Umlauts (ä, ö, ü) & ß', week: 1, description: 'Core sounds, spelling your name, and greetings.', completed: false },
  { id: 'gg-2', topic: 'Numbers (0–100), Time & Prices', week: 2, description: 'Asking "Wie viel kostet das?" and telling time.', completed: false },
  { id: 'gg-3', topic: 'Personal Pronouns & Nominative Articles', week: 2, description: 'ich/du/er/sie/es/wir/ihr/sie + der/die/das/ein/eine.', completed: false },
  { id: 'gg-4', topic: 'Present Tense: sein, haben & Regular Verbs', week: 3, description: 'Core conjugation patterns in everyday sentences.', completed: false },
  { id: 'gg-5', topic: 'Accusative Case (den / einen)', week: 4, description: 'Direct objects: "Ich sehe den Hund / trinke einen Kaffee."', completed: false },
  { id: 'gg-6', topic: 'W-Questions & Yes/No Questions', week: 4, description: 'Wer, Was, Wo, Wann, Warum, Wie + verb inversion.', completed: false },
  { id: 'gg-7', topic: 'Modal Verbs (können, müssen, dürfen)', week: 5, description: 'Modal in position 2, infinitive verb at the end.', completed: false },
  { id: 'gg-8', topic: 'Negation with nicht & kein', week: 6, description: 'Correct placement of nicht vs declining kein.', completed: false },
  { id: 'gg-9', topic: 'Conjunctions: und, aber, oder, denn', week: 7, description: 'Connecting simple clauses smoothly.', completed: false },
  { id: 'gg-10', topic: 'Reading Short Ads, Signs & Forms', week: 8, description: 'Goethe A1 Lesen style comprehension practice.', completed: false },
  { id: 'gg-11', topic: 'Writing Short Emails & Messages', week: 10, description: 'Formal (Sie) & informal (du) greetings and sign-offs.', completed: false },
  { id: 'gg-12', topic: 'Full Goethe-Zertifikat A1 Mock Exam', week: 12, description: 'Timed Listening, Reading, Writing, and Speaking check.', completed: false },
];

export const SEED_YOUTUBE_VIDEOS: YouTubeVideo[] = [
  {
    id: 'yt-v1',
    title: 'How I’m Transitioning into Product Management in 90 Days',
    pillar: 'Personal Story',
    status: 'Idea',
    hook: '“In the next 90 days, I’m documenting every single win, mistake, and case study on my road to becoming a PM in Dubai.”',
    thumbnailDone: false,
    seoDone: false,
    views: 0,
    retentionPct: 0,
    ctrPct: 0,
    likes: 0,
    notes: 'Episode 1 flagship video. Shoot Week 5, finalize Week 6, publish Week 10.',
  },
  {
    id: 'yt-v2',
    title: 'Product vs Project Mindset Explained Simply (With Real Examples)',
    pillar: 'Tech & PM',
    status: 'Idea',
    hook: '“Most beginners confuse shipping features with solving problems — here’s the 3-minute mental shift top PMs make.”',
    thumbnailDone: false,
    seoDone: false,
    views: 0,
    retentionPct: 0,
    ctrPct: 0,
    likes: 0,
    notes: 'Video 2 — apply audio, color, and retention lessons learned from Video 1.',
  },
  {
    id: 'yt-s1',
    title: '60s Teaser: 3 Things I Learned Building My First PRD',
    pillar: 'Shorts',
    status: 'Idea',
    hook: '“Your first PRD doesn’t need 20 pages. It needs these 3 boxes.”',
    thumbnailDone: false,
    seoDone: false,
    views: 0,
    retentionPct: 0,
    ctrPct: 0,
    likes: 0,
    notes: 'Short-form clip repurposed from Video 1/2 in Week 11.',
  },
  {
    id: 'yt-s2',
    title: '60s Teaser: Learning German A1 Alongside Full-Time Career Prep',
    pillar: 'Shorts',
    status: 'Idea',
    hook: '“45 minutes a day for 90 days — can you actually pass German A1?”',
    thumbnailDone: false,
    seoDone: false,
    views: 0,
    retentionPct: 0,
    ctrPct: 0,
    likes: 0,
    notes: 'Short-form clip to widen top-of-funnel reach.',
  },
];

export const ENGLISH_PROMPTS: string[] = [
  'Introduce yourself in 90 seconds as an aspiring Associate Product Manager targeting Dubai.',
  'Explain the difference between a product mindset and a project mindset to a non-technical friend.',
  'Walk through one painful user experience in a food delivery app and pitch a simple fix.',
  'Disagree politely with a stakeholder who wants to ship a feature with zero user research.',
  'Summarize a product you use daily (e.g., Careem or Spotify) and its core value proposition.',
  'Use the STAR method to describe a time you handled a tight deadline or ambiguity.',
  'Explain what a North Star metric is and why vanity metrics can mislead a team.',
  'Describe your 2027 career goals clearly without filler words ("um", "like", "actually").',
  'Pitch your YouTube channel "BC by Charan" in 60 seconds like an elevator pitch.',
  'Explain how generative AI could improve interview prep and mention one reliability risk.',
];

export const SEED_ENGLISH_SESSIONS: EnglishSession[] = [];
