# CHARAN OS

A 90-day personal development and career operating system (**Dec 24, 2026 – Mar 23, 2027**) built with React, Vite, Tailwind CSS v4, TypeScript, and Supabase.

Tracks **77 active study days + 13 Sunday rest days** across four focused tracks:

- **PM Academy & UAE Career** — Portfolio case studies (Delizoo, CodeTracker, CareerOS / InterviewPilot, Careem teardown), UAE job pipeline, interview Q&A bank, and an interactive **RICE Prioritization Scorer**.
- **English Communication Gym** — Daily speaking prompts, in-browser voice recording & playback, filler-word tracking, 5-point self-assessment rubric, and fluency trend chart.
- **German A1 Academy** — 3D-flipping flashcard deck with color-coded noun genders (`der` / `die` / `das`), native `de-DE` pronunciation audio (Web Speech API), keyboard controls (`Space`, `←`, `→`), and Goethe-Zertifikat A1 syllabus checklist.
- **BC by Charan Studio** — Video production pipeline with both a 5-column Kanban Board (`Idea → Scripted → Filmed → Edited → Published`) and Detail editor, Thumbnail/SEO checklists, and analytics tracking.

## Features

- **Light & Dark Mode** — Adaptive pastel palette in light mode and tuned velvet-dark surfaces in dark mode, persisted to `localStorage`.
- **90-Day Consistency Heatmap** — Visual map of Dec 24 – Mar 23; click any day to jump directly to its agenda.
- **Dynamic Daily Timeline** — Proportional time blocks computed from each task's estimated duration starting at `09:00`, plus an interactive Task Slide-Over Drawer.
- **Schedule Calendar** — Week-by-week (`W1–W12`) pastel schedule with search, track filters, task rescheduling forward, and custom task creation.
- **Weekly Reviews** — Saturday review pages with `1–5` track scoring, reflection notes, and auto-calculated completion percentages.
- **Local-First + Supabase Cloud Sync** — Saves immediately in `localStorage` and optionally auto-syncs to Supabase. Includes JSON export/import backups.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Recharts & Lucide Icons
- Supabase (`@supabase/supabase-js`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Supabase Setup

1. Open your Supabase project SQL Editor (for example: `https://supabase.com/dashboard/project/<PROJECT_REF>`).
2. Run the schema in [`supabase/schema.sql`](./supabase/schema.sql).
3. Copy `.env.example` to `.env` and fill in your credentials:

```env
VITE_SUPABASE_URL=https://<PROJECT_REF>.supabase.co
VITE_SUPABASE_ANON_KEY=<YOUR_ANON_PUBLIC_KEY>
```

> You can also paste your Project URL and Anon Key directly inside the app under **Settings → Supabase sync** and click **Push to cloud**.

## Deploying to Vercel

This repo includes [`vercel.json`](./vercel.json) with SPA rewrites and security headers pre-configured.

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import it in [Vercel](https://vercel.com/new).
3. Add environment variables in **Project Settings → Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy — Vercel automatically runs `npm run build` and serves `dist/`.
