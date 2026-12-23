import type { CurriculumDay, DailyTask, TrackId, WeeklyReview } from '../types';
import { RESOURCE_MAP } from './resources';

interface WeekBlueprint {
  weekNumber: number;
  title: string;
  pm: [string, string, string][]; // [title, description, resourceId]
  english: [string, string, string][];
  german: [string, string, string][];
  youtube: [string, string, string][];
}

const WEEK_BLUEPRINTS: WeekBlueprint[] = [
  {
    weekNumber: 1,
    title: 'Setup, Foundations & Baselines',
    pm: [
      ['Set up CHARAN OS & read SVPG Operating Model', 'Create workspace sections (Dashboard, PM Academy, Job Tracker, Portfolio). Write 5 outcome-vs-output principles.', 'pm-svpg-operating-model'],
      ['Product vs Project mindset', 'Study the Jira Discovery Handbook intro. List 3 core differences between project teams and empowered product teams.', 'pm-atlassian-discovery'],
      ['Analyze Delizoo market & competitors', 'Identify top 3 food delivery competitors and 1 major user pain point from public reviews. Draft problem statement.', 'pm-atlassian-discovery'],
      ['Role of a PM & UAE job scan', 'Write your PM role manifesto (5 SVPG responsibilities). Scan 2 Dubai/UAE APM job posts and log recurring skills.', 'pm-bayt-uae'],
      ['Resume & LinkedIn v1 draft', 'Build a 1-page resume highlighting B.Tech AI/ML and projects. Write a sharp LinkedIn headline and summary.', 'pm-bayt-uae'],
      ['Weekly PM review & Week 2 targets', 'Audit resume/LinkedIn progress and set 3 concrete goals for next week (discovery, interviews, personas).', 'pm-svpg-operating-model'],
    ],
    english: [
      ['Baseline 2-min self-introduction', 'Record your life, education, and 2027 goals. Play back and count filler words in the Communication Gym.', 'en-bc-conversation'],
      ['Pronunciation sounds & agreeing phrases', 'Watch BBC Sounds of English intro and memorize 5 agreeing/disagreeing phrases from British Council.', 'en-bbc-pronunciation'],
      ['Shadow-speak B1 workplace dialogue', 'Listen to a British Council B1 conversation and shadow-speak aloud. Practice 5 natural phrases.', 'en-bc-listening'],
      ['News retell & fluency drill', 'Read a short tech/business article aloud, then retell the core idea in 60 seconds cleanly.', 'en-cambridge'],
      ['YouGlish tech pronunciation drill', 'Look up 5 PM/tech words (schedule, roadmap, metric, agile, scope) on YouGlish and repeat each 5x.', 'en-youglish'],
      ['Week 1 speaking self-assessment', 'Record a 1-min summary of your biggest takeaway this week and score yourself (1–5) on the rubric.', 'en-bc-agreeing'],
    ],
    german: [
      ['Alphabet, umlauts & Ich heiße', 'Learn German alphabet pronunciation (ä, ö, ü, ß). Practice introducing yourself: "Ich heiße Charan."', 'de-dw-nicos-weg'],
      ['Greetings & polite expressions', 'Memorize Hallo, Guten Tag, Mein Name ist…, Wie geht es Ihnen/dir?, Tschüss.', 'de-dw-nicos-weg'],
      ['Numbers 1–20 & prices', 'Master numbers 1–20 and practice asking "Wie viel kostet das?" — "Das kostet fünf Euro."', 'de-vhs-a1'],
      ['Origin, profession & family vocab', 'Practice "Ich komme aus Indien / Ich bin… von Beruf." Add Mutter, Vater, Bruder, Schwester to flashcards.', 'de-goethe-vocab'],
      ['Present tense: sein & haben', 'Conjugate ich bin, du bist, er/sie ist; ich habe, du hast, er/sie hat in 6 spoken sentences.', 'de-dw-nicos-weg'],
      ['Mini dialogue & Week 1 quiz', 'Write and read aloud a 6-line greeting dialogue. Test yourself on 15 flashcards.', 'de-anki'],
    ],
    youtube: [
      ['Define BC by Charan brand vision', 'Write 2 crisp sentences defining channel focus, audience, and brainstorm 10 initial video ideas.', 'yt-creator-academy'],
      ['DaVinci Resolve basics: cut & join', 'Watch 1 official Blackmagic beginner lesson and practice trimming/splicing a test clip.', 'yt-davinci-training'],
      ['Draft Video #1 script & 10s hook', 'Pick your strongest idea. Write an opening hook and storyboard 3 key shots.', 'yt-creator-academy'],
      ['Camera framing test (30s clip)', 'Film a 30s eye-level intro clip on your phone, import into Resolve, and trim dead air.', 'yt-davinci-training'],
      ['Thumbnail benchmark & mock design', 'Study 2 top thumbnails in your niche (contrast, font, face). Sketch a mock thumbnail for Video #1.', 'yt-thumbnails-help'],
      ['Audio, title card & 1080p test export', 'Pick royalty-free BGM on Pixabay, add a clean title card, and test-export at 1080p30.', 'yt-pixabay'],
    ],
  },
  {
    weekNumber: 2,
    title: 'Customer Discovery, JTBD & First Shoot',
    pm: [
      ['Customer interview question design', 'Write 5 open-ended, non-leading interview questions for Delizoo users about ordering friction.', 'pm-atlassian-discovery'],
      ['Jobs To Be Done (JTBD) for Delizoo', 'Map functional, emotional, and social jobs users hire a food delivery app to solve.', 'pm-atlassian-discovery'],
      ['Draft 2 Delizoo user personas', 'Create primary (time-poor professional) and secondary (local kitchen) personas with goals & pain points.', 'pm-atlassian-discovery'],
      ['Product backlog structuring', 'Study Atlassian backlog guidance and convert 6 user pain points into structured opportunity statements.', 'pm-atlassian-discovery'],
      ['UAE Product market scan (3 roles)', 'Save 3 relevant Dubai/UAE APM or Product Analyst listings into your Job Pipeline tracker.', 'pm-bayt-uae'],
      ['Week 2 discovery synthesis', 'Summarize top 3 customer insights and prepare them for Delizoo strategy work next week.', 'pm-svpg-operating-model'],
    ],
    english: [
      ['Tell me about yourself (structured)', 'Record past → present → future interview intro in 90 seconds. Trim rambling.', 'en-bc-conversation'],
      ['B1 listening: customer meeting audio', 'Complete 1 British Council B1 listening exercise and summarize 3 key decisions aloud.', 'en-bc-listening'],
      ['Useful phrases for clarifying', 'Practice "Could you clarify…", "From a user perspective…", and "What I’m hearing is…".', 'en-bc-agreeing'],
      ['Intonation & sentence stress', 'Drill rising/falling intonation on questions and key statements via BBC Pronunciation.', 'en-bbc-pronunciation'],
      ['2-min unscripted product rant', 'Speak freely about one app you love or hate and note pauses/filler words.', 'en-youglish'],
      ['Week 2 listening + speaking review', 'Replay Monday vs today recordings; score fluency and coherence in English Gym.', 'en-bc-listening'],
    ],
    german: [
      ['Question words (W-Fragen)', 'Learn wer, was, wo, wann, warum, wie. Build 5 real questions like "Wo wohnst du?"', 'de-dw-nicos-weg'],
      ['Numbers 20–100 & telling time', 'Practice asking "Wie spät ist es?" and reading digital & informal times.', 'de-vhs-a1'],
      ['Nominative articles: der / die / das', 'Sort 12 everyday nouns by gender with color-coding inside the German Academy deck.', 'de-goethe-vocab'],
      ['Indefinite articles: ein / eine / kein', 'Write 6 simple sentences introducing objects you have and do not have.', 'de-dw-nicos-weg'],
      ['Everyday street listening (Easy German)', 'Watch 10 min of Easy German with subtitles and shadow 5 natural beginner expressions.', 'de-easy-german'],
      ['Week 2 vocab + article check', 'Review 25 flashcards and write a 4-sentence intro about yourself and your city.', 'de-anki'],
    ],
    youtube: [
      ['Plan Week 2 filming schedule', 'Block lighting/audio check slots and prep B-roll shot list for your first test vlog.', 'yt-creator-academy'],
      ['Review 2 niche reference videos', 'Note exact hook pacing, cut frequency, and visual callouts in the first 60 seconds.', 'yt-creator-academy'],
      ['Shoot first short test vlog', 'Record a 2-min talking-head clip focusing on eye contact and steady framing.', 'yt-davinci-training'],
      ['Basic editing: trim & B-roll cutaways', 'Edit the test clip in Resolve using clean J/L cuts and 2–3 B-roll inserts.', 'yt-davinci-training'],
      ['Add clean lower-third & SFX', 'Add subtle text overlays and light royalty-free music ducked beneath voice.', 'yt-pixabay'],
      ['Watch full cut & log 3 fixes', 'Critique pacing, audio clarity, and lighting honestly in your YouTube Studio notes.', 'yt-retention-help'],
    ],
  },
  {
    weekNumber: 3,
    title: 'Product Strategy, Models & Edit Workflow',
    pm: [
      ['SVPG Product Strategy overview', 'Read SVPG strategy framework. Write a vision statement and 3 strategic pillars for Delizoo.', 'pm-svpg-strategy'],
      ['Business model breakdown', 'Compare commission, subscription, and freemium models for Delizoo and CodeTracker.', 'pm-svpg-strategy'],
      ['Value Proposition Canvas — Delizoo', 'Map customer pains/gains vs gain-creators and pain-relievers cleanly in your Case Study.', 'pm-atlassian-discovery'],
      ['Opportunity sizing exercise', 'Estimate rough TAM/SAM/SOM and order frequency assumptions for a Dubai food delivery vertical.', 'pm-svpg-strategy'],
      ['Competitor matrix: Delizoo vs rivals', 'Compare pricing, ETA trust, UX speed, and loyalty hooks across 3 competitors.', 'pm-atlassian-discovery'],
      ['Week 3 strategy review', 'Refine Delizoo vision slide and tighten narrative for your portfolio deck.', 'pm-svpg-strategy'],
    ],
    english: [
      ['30s product elevator pitch', 'Pitch Delizoo’s value proposition in 30 seconds with zero jargon.', 'en-bc-conversation'],
      ['Tech & SaaS vocabulary build', 'Learn 8 collocations (retention curve, value prop, adoption lag, trade-off) via Cambridge.', 'en-cambridge'],
      ['B1–B2 conditionals practice', 'Form 5 "If we prioritize X, we will…" statements for product trade-offs.', 'en-bc-grammar'],
      ['Listening: startup/team discussion', 'Listen to a B1 workplace dialogue and record a 60s executive summary.', 'en-bc-listening'],
      ['Explain a chart or KPI aloud', 'Describe a conversion drop and 2 hypotheses clearly in 90 seconds.', 'en-bc-agreeing'],
      ['Week 3 speaking benchmark', 'Log your weekly session and compare filler count against Week 1 baseline.', 'en-bc-conversation'],
    ],
    german: [
      ['Regular verb conjugation (present)', 'Conjugate lernen, arbeiten, wohnen, kommen, spielen with ich/du/er/wir/ihr/sie.', 'de-dw-nicos-weg'],
      ['Daily routine vocabulary', 'Learn 8 verbs (aufstehen, frühstücken, arbeiten, kochen, schlafen) and order them.', 'de-vhs-a1'],
      ['Days of the week & time phrases', 'Practice "Am Montag arbeite ich… / Um acht Uhr trinke ich Kaffee."', 'de-goethe-vocab'],
      ['Sentence word order (SVO + V2)', 'Remember the verb always sits in position 2! Rewrite 6 scrambled sentences.', 'de-dw-nicos-weg'],
      ['DW Nicos Weg dialogue repeat', 'Shadow 1 full episode scene aloud to build natural rhythm and confidence.', 'de-dw-nicos-weg'],
      ['Week 3 grammar + routine paragraph', 'Write 5 short sentences describing your typical weekday in German.', 'de-anki'],
    ],
    youtube: [
      ['Full rough-cut edit of test video', 'Assemble intro hook, body points, and clean closing CTA in DaVinci Resolve.', 'yt-davinci-training'],
      ['Layer intentional B-roll', 'Cover jump cuts with relevant screen recordings or simple shot variety.', 'yt-davinci-training'],
      ['Thumbnail deep dive (YouTube Help)', 'Read official thumbnail guidelines; design 2 distinct high-contrast concepts.', 'yt-thumbnails-help'],
      ['Write 5 title variations', 'Test curiosity + clarity framing without clickbait; keep key words front-loaded.', 'yt-creator-academy'],
      ['Unlisted upload & peer feedback', 'Export and upload as Unlisted; ask 1 friend for honest pacing & hook feedback.', 'yt-thumbnails-help'],
      ['Log Week 3 creator learnings', 'Capture 3 concrete workflow improvements to speed up Video #1 production.', 'yt-retention-help'],
    ],
  },
  {
    weekNumber: 4,
    title: 'Requirements, PRDs & Storyboarding',
    pm: [
      ['Study "What is a PRD?" (Atlassian)', 'Take structured notes on goals, non-goals, user stories, edge cases, and success metrics.', 'pm-atlassian-prd'],
      ['Draft Delizoo feature PRD outline', 'Use the Confluence PRD template to outline the Smart ETA Confidence Band feature.', 'pm-atlassian-prd-template'],
      ['Write 3 user stories + acceptance criteria', 'Follow "As a… I want… So that…" plus testable Given/When/Then criteria.', 'pm-atlassian-prd'],
      ['Define MVP scope & out-of-scope', 'Explicitly cut 4 nice-to-have ideas to protect shipping velocity and clarity.', 'pm-atlassian-prd'],
      ['UAE PM resume keyword polish', 'Align resume bullets with skills spotted in Visa, Easygenerator & HSBC listings.', 'pm-bayt-uae'],
      ['Week 4 PRD critique & review', 'Self-review your PRD for clarity, testable metrics, and zero ambiguous jargon.', 'pm-atlassian-prd-template'],
    ],
    english: [
      ['Keep a conversation going phrases', 'Complete British Council lesson and practice 5 natural follow-up prompts.', 'en-bc-conversation'],
      ['3-min talk on a PM concept', 'Record a structured 3-minute explainer on "What makes a great PRD."', 'en-bc-conversation'],
      ['Passive voice in product updates', 'Practice 5 concise status sentences using British Council B1–B2 grammar.', 'en-bc-grammar'],
      ['Active listening & paraphrasing', 'Listen to a B1 audio clip and paraphrase the speaker’s point in your own words.', 'en-bc-listening'],
      ['Pronunciation polish: difficult pairs', 'Use BBC + YouGlish to drill /v/-/w/ or /th/ and word stress clarity.', 'en-bbc-pronunciation'],
      ['Week 4 speaking review', 'Score Week 4 monologue vs Week 1 baseline; note 1 speaking habit to sharpen.', 'en-bc-agreeing'],
    ],
    german: [
      ['Accusative case basics (den/einen)', 'Understand subject vs direct object. Practice "Ich trinke einen Kaffee / sehe den Bus."', 'de-dw-nicos-weg'],
      ['Asking & answering with accusative', 'Practice "Was kaufst du? — Ich kaufe ein Brot und einen Apfel."', 'de-vhs-a1'],
      ['Home & apartment vocabulary', 'Learn Zimmer, Küche, Tisch, Stuhl, Lampe, Fenster with correct der/die/das.', 'de-goethe-vocab'],
      ['Negation practice: nicht vs kein', 'Write 6 pairs contrasting positive and negative statements.', 'de-dw-nicos-weg'],
      ['Easy German comprehension check', 'Listen to a short street interview on hobbies/work; write down 5 recognized words.', 'de-easy-german'],
      ['Week 4 mini-test & form filling', 'Fill out a mock German personal info form (Name, Adresse, Beruf, Herkunft).', 'de-goethe-practice'],
    ],
    youtube: [
      ['Lock Video #1 full script', 'Tighten hook (0–15s), value arc, proof points, and crisp closing CTA.', 'yt-creator-academy'],
      ['Shot list & visual storyboard', 'Map A-roll, screen shares, text graphics, and B-roll transitions beat-by-beat.', 'yt-creator-academy'],
      ['Lighting & framing prep', 'Test natural window light vs desk lamp, clean background, lock eye-level angle.', 'yt-davinci-training'],
      ['Mic check & room noise test', 'Record a 20s voice test; check peaking levels and echo reduction.', 'yt-davinci-training'],
      ['Finalize Video #1 thumbnail design', 'Make text readable at mobile thumbnail size (3–4 words max, crisp contrast).', 'yt-thumbnails-help'],
      ['Pre-shoot readiness check', 'Charge devices, clear storage, prep script bullet sheet on screen.', 'yt-creator-academy'],
    ],
  },
  {
    weekNumber: 5,
    title: 'Agile, Prioritization & Video #1 Shoot',
    pm: [
      ['Agile vs Waterfall & Scrum vs Kanban', 'Study Atlassian Agile basics. Map which workflow suits Delizoo vs ops maintenance.', 'pm-atlassian-prioritization'],
      ['Prioritization frameworks deep dive', 'Compare RICE, MoSCoW, Kano, and Opportunity Scoring with concrete pros/cons.', 'pm-atlassian-prioritization'],
      ['Score Delizoo backlog using RICE', 'Rank 6 candidate features with Reach, Impact, Confidence, Effort math.', 'pm-atlassian-prioritization'],
      ['Roadmap horizons (Now / Next / Later)', 'Build a crisp outcome-focused roadmap for Delizoo using the Atlassian Roadmap guide.', 'pm-atlassian-roadmaps'],
      ['Stakeholder alignment memo', 'Write a 1-page explanation defending why 1 popular request was moved to "Later."', 'pm-atlassian-roadmaps'],
      ['Week 5 execution review', 'Review prioritization logic and transfer best insights to your Delizoo case study.', 'pm-atlassian-prioritization'],
    ],
    english: [
      ['STAR method framework mastery', 'Outline 2 real experiences using Situation, Task, Action, and measurable Result.', 'en-bc-conversation'],
      ['Deliver a STAR answer aloud', 'Record "Tell me about a time you prioritized under pressure" in under 2 minutes.', 'en-bc-agreeing'],
      ['Toastmasters-style pacing drill', 'Eliminate rushing by pausing 1 full second between key points.', 'en-bc-conversation'],
      ['Vocabulary: Agile & negotiation', 'Practice "trade-off", "scope creep", "iteration", "alignment", and "mitigate".', 'en-cambridge'],
      ['Handle a pushback role-play', 'Respond calmly to "Why can’t engineering ship both features this sprint?"', 'en-bc-agreeing'],
      ['Week 5 English rubric check', 'Compare clarity & confidence score to Week 2; celebrate measurable gains.', 'en-bc-conversation'],
    ],
    german: [
      ['Modal verb: können (can)', 'Practice "Ich kann gut planen / Kannst du mir helfen?" (verb brace rule).', 'de-dw-nicos-weg'],
      ['Modal verb: müssen (must)', 'Build 5 work/study sentences: "Ich muss heute eine E-Mail schreiben."', 'de-dw-nicos-weg'],
      ['Modal verb: dürfen & möchten', 'Practice polite requests in a café: "Ich möchte einen Kaffee, bitte."', 'de-vhs-a1'],
      ['Food & café dialogue drill', 'Read aloud and role-play ordering a meal and asking for the bill ("Die Rechnung, bitte").', 'de-vhs-a1'],
      ['Goethe A1 vocabulary refresh', 'Add 8 new food/modal words to Anki and review due cards.', 'de-goethe-vocab'],
      ['Week 5 modal verbs mini-quiz', 'Speak 60 seconds describing 3 things you can do and 3 things you must do today.', 'de-anki'],
    ],
    youtube: [
      ['Shoot Video #1 A-roll', 'Deliver script with energy, smile on the hook, and clean retakes for stumbles.', 'yt-creator-academy'],
      ['Shoot Video #1 B-roll & screens', 'Capture hands/desk shots, Notion/app demos, and simple atmospheric cutaways.', 'yt-davinci-training'],
      ['Ingest, organize & sync media', 'Create clean folder structure (`01_A-roll`, `02_B-roll`, `03_Audio`, `04_Exports`).', 'yt-davinci-training'],
      ['Assemble Video #1 spine cut', 'Cut dead air, tighten opening 15 seconds, keep pacing brisk and purposeful.', 'yt-davinci-training'],
      ['DaVinci color correction basics', 'Balance exposure, white balance, and contrast cleanly before any stylized LUT.', 'yt-davinci-training'],
      ['Mid-edit self-check', 'Watch cut with sound muted and sound only to verify visual + audio flow.', 'yt-retention-help'],
    ],
  },
  {
    weekNumber: 6,
    title: 'Metrics, Analytics & Finalizing Video #1',
    pm: [
      ['Amplitude Analytics Academy intro', 'Learn product analytics foundations: events, properties, cohorts, and activation.', 'pm-amplitude-academy'],
      ['North Star Metric playbook', 'Define North Star + 3–4 input metrics for Delizoo and CodeTracker.', 'pm-amplitude-northstar'],
      ['Build CodeTracker activation funnel', 'Sketch Awareness → Signup → Connect Repo → First Log → D7 Retention.', 'pm-amplitude-academy'],
      ['Cohort retention & churn basics', 'Explain why vanity metrics (total signups) hide leaky retention buckets.', 'pm-amplitude-academy'],
      ['Guardrail metrics exercise', 'Pick 2 guardrail metrics for Delizoo (e.g., refund rate, kitchen overload).', 'pm-amplitude-northstar'],
      ['Week 6 analytics review', 'Document metric trees cleanly inside both Delizoo & CodeTracker case studies.', 'pm-amplitude-northstar'],
    ],
    english: [
      ['B1 listening: workplace meeting', 'Complete a British Council workplace meeting audio and note action items.', 'en-bc-listening'],
      ['Speak numbers & metrics smoothly', 'Practice articulating %, growth rates, ratios, and WoW trends aloud.', 'en-bc-conversation'],
      ['Linking words for logical flow', 'Drill "Consequently", "On the flip side", "To prioritize", and "As a result".', 'en-bc-grammar'],
      ['60s metric explanation drill', 'Explain your CodeTracker funnel to an imaginary non-technical founder.', 'en-bc-conversation'],
      ['YouGlish fluency shadowing', 'Pick a 30s TED/PM clip, mirror speed, rhythm, and sentence endings.', 'en-youglish'],
      ['Week 6 speaking rubric log', 'Evaluate coherence and grammar accuracy; log session in English Gym.', 'en-bc-listening'],
    ],
    german: [
      ['Goethe A1 Listening Practice #1', 'Complete an official sample listening section without subtitles first.', 'de-goethe-practice'],
      ['Directions & city navigation', 'Learn links, rechts, geradeaus, neben, gegenüber, in der Nähe.', 'de-vhs-a1'],
      ['Asking the way role-play', 'Practice "Entschuldigung, wie komme ich zum Bahnhof?"', 'de-dw-nicos-weg'],
      ['Transport vocabulary', 'Add Zug, Bus, U-Bahn, Flughafen, Haltestelle, Ticket with articles.', 'de-goethe-vocab'],
      ['Review past 2 weeks of vocab', 'Clear overdue Anki cards focusing on noun genders (der/die/das).', 'de-anki'],
      ['Week 6 A1 checkpoint', 'Score your listening comfort and list 5 recurring words you missed.', 'de-goethe-practice'],
    ],
    youtube: [
      ['Finalize Video #1 rough-to-fine cut', 'Polish transitions, tighten slow spots, sharpen the payoff before outro.', 'yt-davinci-training'],
      ['Add clean captions & callouts', 'Highlight key phrases with consistent brand typography for retention.', 'yt-davinci-training'],
      ['Audio mastering check', 'Normalize voice to -14 LUFS target, duck music cleanly, remove background hum.', 'yt-davinci-training'],
      ['Study Audience Retention Analytics', 'Read Google’s retention guide to plan how you will diagnose drop-off spikes.', 'yt-retention-help'],
      ['Final export & backup master', 'Export Video #1 at 1080p H.264; verify playback from start to end.', 'yt-davinci-training'],
      ['Prep Video #1 launch metadata', 'Draft SEO title, keyword-rich description, chapters, and tags ready for publish.', 'yt-creator-academy'],
    ],
  },
  {
    weekNumber: 7,
    title: 'Experiments, Launches & Video #2 Planning',
    pm: [
      ['A/B testing fundamentals', 'Learn hypothesis framing, control vs variant, sample size, and significance.', 'pm-amplitude-academy'],
      ['Design a thumbnail/CTA experiment', 'Draft a concrete A/B test plan for BC by Charan (hypothesis, metric, stop rule).', 'pm-amplitude-academy'],
      ['Product launch checklist study', 'Draft a GTM launch checklist: QA, docs, support readiness, comms, rollback.', 'pm-atlassian-roadmaps'],
      ['Post-launch review template', 'Define Day 1, Day 7, and Day 30 health metrics to watch after shipping.', 'pm-amplitude-northstar'],
      ['Apply to 1–2 UAE benchmark roles', 'Shortlist active Dubai APM/Product Analyst roles and tailor resume bullets.', 'pm-bayt-uae'],
      ['Week 7 experimentation review', 'Log A/B testing & GTM summary into your PM knowledge notes.', 'pm-amplitude-academy'],
    ],
    english: [
      ['Simulate a project kickoff meeting', 'Record a 2-min walkthrough presenting a launch plan and owners clearly.', 'en-bc-conversation'],
      ['Self-critique kickoff clarity', 'Replay audio: mark any vague phrases and re-record tighter versions.', 'en-bc-conversation'],
      ['Modal verbs for diplomacy', 'Practice "We might consider…", "Could we validate…", "Should we hold…".', 'en-bc-grammar'],
      ['B1 listening: news/product update', 'Summarize key risks and opportunities from a short English audio report.', 'en-bc-listening'],
      ['Hypothesis pitch aloud', 'Deliver your A/B experiment hypothesis in 45 seconds like a PM review.', 'en-bc-agreeing'],
      ['Week 7 English progress check', 'Record weekly score and compare average rubric trend since Week 1.', 'en-bc-conversation'],
    ],
    german: [
      ['Conjunctions: und, aber, oder, denn', 'Connect simple clauses smoothly without shifting verb order.', 'de-dw-nicos-weg'],
      ['Weather & seasons vocabulary', 'Learn die Sonne, der Regen, kalt, warm, Sommer, Winter, Frühling, Herbst.', 'de-vhs-a1'],
      ['Hobbies & free time phrases', 'Practice "Ich spiele gern… / Ich lerne gern… / Am Wochenende…".', 'de-goethe-vocab'],
      ['Shopping phrases & clothing', 'Practice asking for sizes, colors, and paying ("Kann ich mit Karte zahlen?").', 'de-vhs-a1'],
      ['Easy German dialogue shadowing', 'Pause and repeat 8 sentences from a shopping or hobby street clip.', 'de-easy-german'],
      ['Week 7 review & mini-writing', 'Write 5 connected sentences using und, aber, and denn.', 'de-anki'],
    ],
    youtube: [
      ['Post-mortem on Video #1 workflow', 'List what took longest and 2 systems to make Video #2 2x faster.', 'yt-creator-academy'],
      ['Select Video #2 concept', 'Pick a crisp educational/PM concept aligned with your content pillars.', 'yt-creator-academy'],
      ['Write Video #2 hook & outline', 'Aim for immediate tension/clarity in the first 10 seconds with zero fluff.', 'yt-creator-academy'],
      ['Draft full script + visual cues', 'Mark B-roll, screen captures, and graphic beats inline with spoken lines.', 'yt-creator-academy'],
      ['Design Video #2 thumbnail concept', 'Sketch layout before filming so your shot supports the thumbnail story.', 'yt-thumbnails-help'],
      ['Pre-production checklist complete', 'Verify camera angles, props, lighting, and audio backup before Week 8 shoot.', 'yt-davinci-training'],
    ],
  },
  {
    weekNumber: 8,
    title: 'Technical Literacy, AI & Video #2 Shoot',
    pm: [
      ['APIs, data warehouses & SQL fluency', 'Review REST API basics, events, and how PMs query product funnels cleanly.', 'pm-amplitude-academy'],
      ['Google ML Crash Course fundamentals', 'Complete intro modules: features, labels, overfitting, and evaluation intuition.', 'pm-google-ml'],
      ['LLMs & Generative AI for PMs', 'Study Google Cloud GenAI Evaluation overview (grounding, relevance, latency).', 'pm-google-genai-eval'],
      ['Design 1 AI feature for Delizoo', 'Specify prompt flow, fallback UX, latency budget, and success metrics.', 'pm-google-genai-eval'],
      ['AI ethics & hallucination guardrails', 'Define failure modes, human-in-the-loop review, and trust-building UI cues.', 'pm-google-genai-eval'],
      ['Week 8 AI PM synthesis', 'Save your AI feature concept as foundation for the CareerOS case study.', 'pm-google-ml'],
    ],
    english: [
      ['Explain an API simply (role-play)', 'Record a 90s analogy explaining APIs to a non-technical stakeholder.', 'en-bc-conversation'],
      ['Explain ML overfitting clearly', 'Practice turning technical jargon into calm business-friendly English.', 'en-bc-conversation'],
      ['Pronunciation of AI/tech terms', 'Drill algorithm, latency, evaluation, heuristic, and scalability via YouGlish.', 'en-youglish'],
      ['B1 listening: tech/future work talk', 'Extract 3 arguments and retell the viewpoint concisely.', 'en-bc-listening'],
      ['Mock AI trade-off Q&A', 'Answer "Should we ship an AI chatbot if accuracy is 82%?" aloud.', 'en-bc-agreeing'],
      ['Week 8 speaking assessment', 'Log scores and review pronunciation improvement since Week 1.', 'en-bbc-pronunciation'],
    ],
    german: [
      ['Goethe A1 Reading: shopping ads', 'Practice scanning short German ads for price, opening times, and location.', 'de-goethe-practice'],
      ['Family & friends reading text', 'Read a short A1 text about family life and answer 4 comprehension questions.', 'de-vhs-a1'],
      ['Possessive articles: mein / dein / sein', 'Build 6 family sentences using mein Bruder, meine Schwester, dein Beruf.', 'de-dw-nicos-weg'],
      ['Health & appointment basics', 'Learn Termin, Arzt, krank, Kopf, helfen, "Ich habe morgen einen Termin."', 'de-goethe-vocab'],
      ['Core vocab reinforcement', 'Target 200+ reviewed A1 words in your flashcard deck.', 'de-anki'],
      ['Week 8 A1 reading self-check', 'Summarize a short German paragraph aloud in simple English + 2 German lines.', 'de-goethe-practice'],
    ],
    youtube: [
      ['Shoot Video #2 A-roll', 'Focus on cleaner eye-line, punchier pacing, and crisp vocal energy.', 'yt-creator-academy'],
      ['Audio recording mastery drill', 'Monitor mic levels closely; record 10s of room tone for cleaner noise removal.', 'yt-davinci-training'],
      ['Shoot Video #2 B-roll & visuals', 'Capture clean screen recordings and dynamic desk/workspace angles.', 'yt-davinci-training'],
      ['Import & sync Video #2 timeline', 'Organize assets cleanly and remove false starts on the timeline.', 'yt-davinci-training'],
      ['Sound cleanup & EQ basics', 'Test Fairlight voice isolation / high-pass filter for broadcast-like warmth.', 'yt-davinci-training'],
      ['Week 8 studio review', 'Note how much smoother production felt compared to Video #1.', 'yt-creator-academy'],
    ],
  },
  {
    weekNumber: 9,
    title: 'Portfolio Case Studies & Branding',
    pm: [
      ['Build Delizoo full case study', 'Assemble problem, users, JTBD, PRD summary, RICE, roadmap, metrics, and lessons.', 'pm-atlassian-prd-template'],
      ['Polish Delizoo visual narrative', 'Tighten slides/sections so a hiring manager can scan the value in 90 seconds.', 'pm-svpg-operating-model'],
      ['Outline CodeTracker case study', 'Define user segments, activation funnel, integrations, and growth loops.', 'pm-amplitude-northstar'],
      ['Draft Careem Super App teardown', 'Break down UAE market moat, Careem Plus hook, and 2 feature experiments.', 'pm-atlassian-discovery'],
      ['Draft core PM interview answers', 'Write outlines for "Product you built" and "How you handle priorities."', 'pm-atlassian-interview'],
      ['Week 9 portfolio peer check', 'Review all 3 drafts for outcome clarity, real numbers/estimates, and zero fluff.', 'pm-atlassian-interview'],
    ],
    english: [
      ['Mock interview: STAR Q1', 'Record "Tell me about a product you built" focusing on impact and decisions.', 'en-bc-conversation'],
      ['Mock interview: STAR Q2', 'Record "Tell me about a failure or tough trade-off" using clear ownership.', 'en-bc-agreeing'],
      ['Sharpen transition signposts', 'Use "First…", "Second…", "The key trade-off was…", "As a result…".', 'en-bc-grammar'],
      ['B1 listening: career/interview clip', 'Note 4 natural phrases used by confident speakers under pressure.', 'en-bc-listening'],
      ['Speed & clarity calibration', 'Aim for calm ~135 WPM delivery — crisp endings, zero rushing.', 'en-bbc-pronunciation'],
      ['Week 9 mock interview rubric', 'Score fluency, coherence & confidence in the English Gym.', 'en-bc-conversation'],
    ],
    german: [
      ['Goethe A1 Mock Listening test', 'Complete a full official sample listening module under realistic focus.', 'de-goethe-practice'],
      ['Goethe A1 Mock Reading test', 'Practice Lesen parts 1–3 (emails, websites, public signs).', 'de-goethe-practice'],
      ['Review weak grammar spots', 'Revisit noun genders, accusative endings, and verb-second word order.', 'de-dw-nicos-weg'],
      ['Key everyday verbs sprint', 'Drill gehen, fahren, kaufen, essen, trinken, sprechen, lesen, schreiben.', 'de-vhs-a1'],
      ['Easy German listening boost', 'Watch 1 episode clip and catch full phrases without pausing.', 'de-easy-german'],
      ['Week 9 exam readiness check', 'Log mock scores and pick top 2 areas to sharpen before Week 12.', 'de-goethe-practice'],
    ],
    youtube: [
      ['Edit Video #2 full cut', 'Trim fluff, pace key reveals, and keep viewer momentum through the middle.', 'yt-davinci-training'],
      ['Create consistent channel branding', 'Build reusable intro sting, lower-third title template, and font palette.', 'yt-davinci-training'],
      ['Add B-roll & visual callouts', 'Reinforce abstract PM ideas with clean diagrams and subtle motion.', 'yt-davinci-training'],
      ['Color grade & audio balance', 'Match Video #2 warmth and voice loudness with Video #1 for consistency.', 'yt-davinci-training'],
      ['Final Video #2 thumbnail', 'Check legibility zoomed out on phone scale; sharpen contrast and hierarchy.', 'yt-thumbnails-help'],
      ['Export Video #2 master', 'Render 1080p master and queue metadata for Week 11 publish.', 'yt-creator-academy'],
    ],
  },
  {
    weekNumber: 10,
    title: 'UAE Job Applications & Publishing Video #1',
    pm: [
      ['Finalize Delizoo & CodeTracker studies', 'Lock final polish, add mock/real metrics disclaimers, export clean share links.', 'pm-atlassian-prd-template'],
      ['UAE-ready 1-page PM resume', 'Finalize clean ATS-friendly resume tailored for Dubai APM / Product Analyst roles.', 'pm-bayt-uae'],
      ['LinkedIn profile & Featured polish', 'Update headline, About section, and pin Delizoo / Careem teardown posts.', 'pm-bayt-uae'],
      ['Send 2+ live UAE job applications', 'Apply on LinkedIn/Bayt and update statuses in the Job Pipeline tracker.', 'pm-bayt-uae'],
      ['Network with 5 UAE PMs on LinkedIn', 'Send short, respectful, value-first notes (no copy-paste spam).', 'pm-bayt-uae'],
      ['Whiteboard PM practice session', 'Run 2 timed product-sense prompts from Atlassian Interview Handbook.', 'pm-atlassian-interview'],
    ],
    english: [
      ['Pitch BC by Charan in 60s', 'Record a crisp founder-style pitch explaining channel value and audience.', 'en-bc-conversation'],
      ['Live speaking practice / meetup', 'Practice speaking with a friend, Toastmasters club, or AI voice partner.', 'en-bc-conversation'],
      ['Formal vs casual email tone', 'Practice phrasing crisp networking outreach sentences aloud.', 'en-bc-agreeing'],
      ['Pronunciation polish: intros & names', 'Record confident, clear greetings and closing statements for interviews.', 'en-bbc-pronunciation'],
      ['B1 listening: fast-paced dialogue', 'Train ear on natural connected speech without transcript first.', 'en-bc-listening'],
      ['Week 10 confidence review', 'Reflect on how natural your spoken English feels in real conversations.', 'en-bc-conversation'],
    ],
    german: [
      ['A1 writing: informal email', 'Write a short 40-word email to a friend ("Hallo…, wie geht’s? Am Samstag…").', 'de-goethe-practice'],
      ['A1 writing: formal request email', 'Write a polite inquiry using "Sehr geehrte Damen und Herren" & "Mit freundlichen Grüßen".', 'de-goethe-practice'],
      ['Speaking card practice (A1 Teil 2)', 'Practice asking and answering simple questions using prompt words (Beruf, Sport, Buch).', 'de-goethe-practice'],
      ['Numbers, dates & appointments', 'Say birthdays, deadlines, and meeting dates smoothly aloud.', 'de-vhs-a1'],
      ['Flashcard mastery sprint', 'Push 30+ familiar cards into "Mastered" inside the German Academy deck.', 'de-anki'],
      ['Week 10 writing + speaking check', 'Read both emails aloud and verify verb position & capitalization of nouns.', 'de-goethe-practice'],
    ],
    youtube: [
      ['Publish Video #1 on BC by Charan!', 'Upload final master, add custom thumbnail, chapters, end screen, and publish.', 'yt-creator-academy'],
      ['Optimize title, description & tags', 'Apply clear keyword framing and link relevant portfolio/social channels.', 'yt-thumbnails-help'],
      ['Share Video #1 on LinkedIn', 'Write an authentic build-in-public post sharing what you learned creating it.', 'yt-creator-academy'],
      ['Analyze first-day analytics', 'Log initial views, impressions CTR, and watch time in YouTube Studio.', 'yt-retention-help'],
      ['Check intro retention graph', 'Identify where viewers stay or drop in the first 30 seconds.', 'yt-retention-help'],
      ['Reply to early comments & feedback', 'Engage warmly and note audience questions for future video ideas.', 'yt-creator-academy'],
    ],
  },
  {
    weekNumber: 11,
    title: 'AI Case Study, Interviews & Video #2 Live',
    pm: [
      ['Complete CareerOS / InterviewPilot case', 'Document AI user journey, prompt logic, UX trust states, and eval rubrics.', 'pm-google-genai-eval'],
      ['User story mapping for AI feature', 'Map end-to-end candidate workflow from onboarding to rubric feedback.', 'pm-atlassian-prd'],
      ['Compile unified PM portfolio deck', 'Bring Delizoo, CodeTracker, CareerOS, and Careem teardown into one hub.', 'pm-atlassian-prd-template'],
      ['Send 2+ more UAE applications', 'Keep pipeline warm across LinkedIn, Bayt, and Naukri Gulf; follow up politely.', 'pm-bayt-uae'],
      ['Deep mock PM interview (execution)', 'Practice metrics, root-cause drop investigation, and prioritization questions.', 'pm-atlassian-interview'],
      ['Week 11 portfolio lock', 'Ensure every case study link loads cleanly on desktop and mobile.', 'pm-atlassian-interview'],
    ],
    english: [
      ['5-min case study presentation', 'Present Delizoo or CareerOS end-to-end clearly as if to a hiring panel.', 'en-bc-conversation'],
      ['Self-review presentation pacing', 'Score intro hook, structure, pauses, and closing impact.', 'en-bc-conversation'],
      ['Handle tough follow-up Q&A', 'Practice answering "What would you cut?" and "How did you validate this?"', 'en-bc-agreeing'],
      ['Vocabulary refinement pass', 'Swap repetitive words ("good", "bad", "thing") for precise product verbs.', 'en-cambridge'],
      ['B1–B2 grammar accuracy drill', 'Review tenses across past project stories and future roadmap pitches.', 'en-bc-grammar'],
      ['Week 11 speaking benchmark', 'Compare Week 11 5-min talk to your Day 1 baseline recording.', 'en-bc-conversation'],
    ],
    german: [
      ['A1 Grammar Revision: Articles & Cases', 'Review nominative vs accusative chart and practice 8 quick drills.', 'de-goethe-vocab'],
      ['A1 Grammar Revision: Verbs & Modals', 'Check present-tense irregulars (sprechen, lesen, fahren, essen, schlafen).', 'de-dw-nicos-weg'],
      ['Goethe A1 Speaking intro drill', 'Deliver a smooth 60–90s self-introduction (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby).', 'de-goethe-practice'],
      ['Common everyday survival phrases', 'Practice "Können Sie das bitte wiederholen?" & "Ich verstehe das nicht."', 'de-vhs-a1'],
      ['Flashcard final sweep', 'Review every card still marked "New" or "Learning" in your deck.', 'de-anki'],
      ['Week 11 A1 readiness score', 'Verify coverage against the Goethe A1 official checklist.', 'de-goethe-practice'],
    ],
    youtube: [
      ['Publish Video #2!', 'Upload master, thumbnail, SEO description, cards, and link back to Video #1.', 'yt-creator-academy'],
      ['Compare Video #1 vs Video #2 analytics', 'Log views, CTR %, and average retention % side by side in YouTube Studio.', 'yt-retention-help'],
      ['Cut Short #1 (60s vertical teaser)', 'Clip the sharpest hook/insight from Video #1 with dynamic captions.', 'yt-davinci-training'],
      ['Cut Short #2 (60s vertical teaser)', 'Clip your favorite takeaway from Video #2 to extend top-of-funnel reach.', 'yt-davinci-training'],
      ['Refine channel banner & About copy', 'Align channel art and description cleanly with your 90-day brand identity.', 'yt-thumbnails-help'],
      ['Draft next 30-day content calendar', 'Lock 4 strong upcoming video ideas based on audience retention & interest.', 'yt-creator-academy'],
    ],
  },
  {
    weekNumber: 12,
    title: 'Final Mock Exams, Polish & 90-Day Finish',
    pm: [
      ['Full mock PM interview with peer/mentor', 'Run 45-min product sense + behavioral interview; capture crisp feedback.', 'pm-atlassian-interview'],
      ['Refine weak interview answers', 'Polish top 8 answers in the Interview Bank based on mock critique.', 'pm-atlassian-interview'],
      ['Publish LinkedIn portfolio recap', 'Share your 90-day transformation & case studies with UAE product network.', 'pm-bayt-uae'],
      ['Follow up on active UAE applications', 'Check pipeline status; push toward scheduling real interviews.', 'pm-bayt-uae'],
      ['Complete final 90-day PM scorecard', 'Evaluate portfolio readiness, pipeline health, and next 90-day target.', 'pm-svpg-operating-model'],
      ['Celebrate & set Q2 2027 career sprint', 'Archive wins and lock your next high-leverage milestone plan.', 'pm-svpg-operating-model'],
    ],
    english: [
      ['Final speaking test (2-min intro)', 'Record the exact Day 1 prompt fresh — no notes, calm confidence.', 'en-bc-conversation'],
      ['Side-by-side Day 1 vs Day 90 compare', 'Listen back to both clips; celebrate fewer fillers and richer structure.', 'en-bc-conversation'],
      ['Final 5-track rubric score', 'Update final Fluency, Pronunciation, Grammar, Coherence & Confidence.', 'en-bc-agreeing'],
      ['Write 3 phrases to keep forever', 'Lock your favorite executive/interview phrases into your daily habit.', 'en-bc-agreeing'],
      ['Plan ongoing B2 immersion', 'Pick 2 weekly podcasts or speaking circles to keep momentum rolling.', 'en-bc-listening'],
      ['English milestone reflection', 'Log your biggest breakthrough moment in the Weekly Review.', 'en-bc-conversation'],
    ],
    german: [
      ['Full Goethe-Zertifikat A1 Mock Exam', 'Take Listening + Reading + Writing under timed exam conditions.', 'de-goethe-practice'],
      ['Score mock exam & review errors', 'Target 60%+ pass benchmark; review every tricky word or structure.', 'de-goethe-practice'],
      ['Mock oral exam (Sprechen Teil 1–3)', 'Practice intro, question cards, and polite requests aloud.', 'de-goethe-practice'],
      ['Lock final A1 vocab count', 'Count total mastered words across Anki + CHARAN OS deck.', 'de-goethe-vocab'],
      ['Plan A2 continuation path', 'Bookmark DW Nicos Weg A2 as your optional next chapter.', 'de-dw-nicos-weg'],
      ['German A1 milestone reflection', 'Celebrate your first real-world German conversations!', 'de-anki'],
    ],
    youtube: [
      ['Audit channel branding & library', 'Review titles, thumbnails, playlists, and homepage layout on BC by Charan.', 'yt-creator-academy'],
      ['Review 90-day retention & CTR trends', 'Identify what hooks earned your strongest watch-time curves.', 'yt-retention-help'],
      ['Lock next 30-day upload commitment', 'Commit to a sustainable cadence (e.g., bi-weekly + 1 Short/week).', 'yt-creator-academy'],
      ['Document creator lessons learned', 'Write your personal filmmaking, editing & storytelling playbook.', 'yt-davinci-training'],
      ['Archive & clean project folders', 'Back up scripts, thumbnails, and exported masters safely.', 'yt-creator-academy'],
      ['Celebrate 90-day creator launch!', 'You shipped a real channel, portfolio, and momentum. Keep going.', 'yt-creator-academy'],
    ],
  },
];

function formatISODate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function buildCurriculum(): {
  days: CurriculumDay[];
  tasks: DailyTask[];
  weeklyReviews: WeeklyReview[];
} {
  const startDate = new Date(Date.UTC(2026, 11, 24)); // Dec 24, 2026
  const totalCalendarDays = 90; // Dec 24, 2026 .. Mar 23, 2027 (inclusive)

  const days: CurriculumDay[] = [];
  const tasks: DailyTask[] = [];
  const weekRanges = new Map<number, { start: string; end: string; theme: string }>();

  let activeIndex = 0;

  for (let i = 0; i < totalCalendarDays; i++) {
    const dt = new Date(startDate.getTime() + i * 86400000);
    const iso = formatISODate(dt);
    const weekday = dt.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
    const isSunday = dt.getUTCDay() === 0;
    const dayNumber = i + 1;
    const weekNumber = Math.min(12, Math.floor(activeIndex / 6) + 1);
    const slotInWeek = activeIndex % 6;
    const blueprint = WEEK_BLUEPRINTS[weekNumber - 1];

    const range = weekRanges.get(weekNumber);
    if (!range) {
      weekRanges.set(weekNumber, { start: iso, end: iso, theme: blueprint.title });
    } else {
      range.end = iso;
    }

    if (isSunday) {
      days.push({
        dayNumber,
        date: iso,
        weekday,
        weekNumber,
        isRestDay: true,
        theme: 'Full Rest & Recharge',
        weekTheme: blueprint.title,
        note: 'No mandatory checklist items today. Optional light German immersion, casual English chat, or daydreaming YouTube hooks.',
      });
      continue;
    }

    days.push({
      dayNumber,
      date: iso,
      weekday,
      weekNumber,
      isRestDay: false,
      theme: blueprint.pm[slotInWeek][0],
      weekTheme: blueprint.title,
      note: `Active Day ${activeIndex + 1} of 77 · Week ${weekNumber}`,
    });

    const tracks: { id: TrackId; est: number; item: [string, string, string] }[] = [
      { id: 'pm', est: slotInWeek === 5 ? 90 : 180, item: blueprint.pm[slotInWeek] },
      { id: 'english', est: 30, item: blueprint.english[slotInWeek] },
      { id: 'german', est: 45, item: blueprint.german[slotInWeek] },
      { id: 'youtube', est: 45, item: blueprint.youtube[slotInWeek] },
    ];

    for (const tr of tracks) {
      const [title, description, resourceId] = tr.item;
      const res = RESOURCE_MAP[resourceId];
      tasks.push({
        id: `task-d${dayNumber}-${tr.id}`,
        dayNumber,
        date: iso,
        track: tr.id,
        title,
        description,
        resourceId,
        resourceLabel: res?.title,
        resourceUrl: res?.url,
        estMinutes: tr.est,
        completed: false,
        priority: tr.id === 'pm' || slotInWeek === 5 ? 'high' : 'normal',
      });
    }

    activeIndex += 1;
  }

  const weeklyReviews: WeeklyReview[] = Array.from(weekRanges.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([weekNumber, r]) => ({
      weekNumber,
      dateRange: `${r.start} → ${r.end}`,
      theme: r.theme,
      scores: { pm: 0, english: 0, german: 0, youtube: 0 },
      wins: '',
      challenges: '',
      nextFocus: '',
    }));

  return { days, tasks, weeklyReviews };
}

export const GENERATED_CURRICULUM = buildCurriculum();
export const CURRICULUM_DAYS = GENERATED_CURRICULUM.days;
export const CURRICULUM_DAY_MAP: Record<string, CurriculumDay> = Object.fromEntries(
  CURRICULUM_DAYS.map((d) => [d.date, d])
);
export const TOTAL_ACTIVE_DAYS = CURRICULUM_DAYS.filter((d) => !d.isRestDay).length;
