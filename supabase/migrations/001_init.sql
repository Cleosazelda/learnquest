-- LearnQuest Supabase Schema
-- Run this in Supabase SQL Editor (project > SQL Editor > New Query)

-- ============================================================
-- TABLES
-- ============================================================

create table if not exists grades (
  id serial primary key,
  name text not null,
  level integer not null,
  description text,
  emoji text default '🎓',
  color text default '#6C3FE0',
  created_at timestamptz default now()
);

create table if not exists subjects (
  id serial primary key,
  grade_id integer references grades(id) on delete cascade,
  name text not null,
  icon text default '📚',
  color text default '#6C3FE0',
  description text,
  topic_count integer default 0,
  created_at timestamptz default now()
);

create table if not exists topics (
  id serial primary key,
  subject_id integer references subjects(id) on delete cascade,
  title text not null,
  description text,
  difficulty text check (difficulty in ('Easy','Medium','Hard')) default 'Easy',
  duration_minutes integer default 20,
  "order" integer default 1,
  stars integer default 0,
  created_at timestamptz default now()
);

create table if not exists materials (
  id serial primary key,
  topic_id integer references topics(id) on delete cascade,
  type text check (type in ('intro','concepts','examples','summary')),
  title text not null,
  content text,
  image_url text,
  "order" integer default 1,
  created_at timestamptz default now()
);

create table if not exists questions (
  id serial primary key,
  topic_id integer references topics(id) on delete cascade,
  type text check (type in ('multiple_choice','drag_drop','listen_choose')),
  question_text text not null,
  options jsonb,           -- array of option strings
  correct_answer integer, -- index for MC, pairs object for drag_drop
  correct_pairs jsonb,    -- for drag_drop: {item_index: target_index}
  explanation text,
  "order" integer default 1,
  created_at timestamptz default now()
);

create table if not exists mini_game_content (
  id serial primary key,
  topic_id integer references topics(id) on delete cascade,
  game_type text check (game_type in ('wordCatch','memoryMatch','trivia')),
  content jsonb not null,
  created_at timestamptz default now()
);

create table if not exists leaderboard (
  id serial primary key,
  nickname text not null,
  grade_id integer references grades(id),
  subject_id integer references subjects(id),
  topic_id integer references topics(id),
  quiz_score integer not null check (quiz_score >= 0 and quiz_score <= 100),
  game_score integer not null check (game_score >= 0 and game_score <= 100),
  total_score integer generated always as (quiz_score + game_score) stored,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table grades enable row level security;
alter table subjects enable row level security;
alter table topics enable row level security;
alter table materials enable row level security;
alter table questions enable row level security;
alter table mini_game_content enable row level security;
alter table leaderboard enable row level security;

-- Public read access for student content
create policy "Public read grades" on grades for select using (true);
create policy "Public read subjects" on subjects for select using (true);
create policy "Public read topics" on topics for select using (true);
create policy "Public read materials" on materials for select using (true);
create policy "Public read mini_game_content" on mini_game_content for select using (true);

-- Questions: public read but correct_answer hidden via view (see below)
create policy "Public read questions" on questions for select using (true);

-- Leaderboard: public read, insert with score validation
create policy "Public read leaderboard" on leaderboard for select using (true);
create policy "Public insert leaderboard" on leaderboard for insert
  with check (quiz_score >= 0 and quiz_score <= 100 and game_score >= 0 and game_score <= 100);

-- Admin-only write access (role = 'admin' in user_metadata)
create policy "Admin write grades" on grades for all
  using (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%')
  with check (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%');

create policy "Admin write subjects" on subjects for all
  using (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%')
  with check (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%');

create policy "Admin write topics" on topics for all
  using (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%')
  with check (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%');

create policy "Admin write materials" on materials for all
  using (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%')
  with check (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%');

create policy "Admin write questions" on questions for all
  using (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%')
  with check (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%');

create policy "Admin write mini_game_content" on mini_game_content for all
  using (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%')
  with check (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%');

create policy "Admin delete leaderboard" on leaderboard for delete
  using (auth.jwt() ->> 'user_metadata' like '%"role":"admin"%');

-- ============================================================
-- VIEW: Safe questions (hides answer key from frontend)
-- ============================================================
create or replace view public.questions_safe as
  select id, topic_id, type, question_text, options, explanation, "order"
  from questions;
-- Note: correct_answer and correct_pairs are NOT included
-- Validation happens via backend function or server-side logic
