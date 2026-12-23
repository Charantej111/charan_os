-- ============================================================
-- CHARAN OS — 90-Day Personal Development Curriculum Schema
-- Dec 24, 2026 – Mar 23, 2027
-- Paste and run in Supabase SQL Editor
-- ============================================================

create table if not exists public.charan_os_state (
  id text primary key default 'default',
  user_name text not null default 'Charan',
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

-- Optional normalized relational tables for direct SQL queries / analytics
create table if not exists public.daily_tasks (
  id text primary key,
  day_number int not null,
  task_date date not null,
  track text not null check (track in ('pm', 'english', 'german', 'youtube')),
  title text not null,
  description text,
  deliverable text,
  resource_url text,
  est_minutes int not null default 30,
  completed boolean not null default false,
  completed_at timestamptz,
  rescheduled_from date,
  updated_at timestamptz not null default now()
);

create table if not exists public.job_applications (
  id text primary key,
  company text not null,
  role text not null,
  location text not null default 'Dubai, UAE',
  platform text not null,
  status text not null,
  applied_date date,
  url text,
  notes text,
  updated_at timestamptz not null default now()
);

create table if not exists public.german_vocab (
  id text primary key,
  german text not null,
  article text,
  english text not null,
  category text,
  example text,
  mastery text not null default 'new',
  last_reviewed timestamptz
);

create table if not exists public.youtube_videos (
  id text primary key,
  title text not null,
  pillar text not null,
  status text not null,
  hook text,
  thumbnail_done boolean default false,
  seo_done boolean default false,
  views int default 0,
  retention_pct numeric default 0,
  ctr_pct numeric default 0,
  likes int default 0,
  notes text
);

create table if not exists public.weekly_reviews (
  week_number int primary key,
  date_range text not null,
  scores jsonb not null,
  wins text,
  challenges text,
  next_focus text,
  saved_at timestamptz default now()
);

-- Enable Row Level Security (adjust policies for auth if multi-user)
alter table public.charan_os_state enable row level security;

drop policy if exists "Allow anon read write charan_os_state" on public.charan_os_state;
create policy "Allow anon read write charan_os_state"
  on public.charan_os_state
  for all
  using (true)
  with check (true);
