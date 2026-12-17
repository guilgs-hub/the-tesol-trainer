-- The TESOL Trainer : lesson completions, downloads, badges and sign-up requests
-- Run this once in the Supabase SQL editor (Database > SQL editor > New query).
-- Safe to run again: everything is guarded.

-- ============================================================ completions
-- One row per learner per lesson. The Lesson Completed button writes it.
create table if not exists public.lesson_completions (
  user_id      uuid not null references public.profiles (id) on delete cascade,
  lesson_key   text not null,
  course_slug  text,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_key)
);

alter table public.lesson_completions enable row level security;

drop policy if exists lc_own on public.lesson_completions;
create policy lc_own on public.lesson_completions for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists lc_teacher on public.lesson_completions;
create policy lc_teacher on public.lesson_completions for select
  using (public.is_teacher());

grant select, insert, update, delete on public.lesson_completions to authenticated;

-- ============================================================== downloads
-- One row each time a learner takes a file out of a course folder.
create table if not exists public.download_log (
  id          bigserial primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  course_slug text,
  item        text not null,
  taken_at    timestamptz not null default now()
);

alter table public.download_log enable row level security;

drop policy if exists dl_own on public.download_log;
create policy dl_own on public.download_log for select using (user_id = auth.uid());

drop policy if exists dl_insert on public.download_log;
create policy dl_insert on public.download_log for insert with check (user_id = auth.uid());

drop policy if exists dl_teacher on public.download_log;
create policy dl_teacher on public.download_log for select using (public.is_teacher());

grant select, insert on public.download_log to authenticated;
grant usage, select on sequence public.download_log_id_seq to authenticated;

-- ================================================================ badges
-- Badges are worked out from the two tables above, so they can never drift
-- from what actually happened. This table only records the moment each one
-- was first earned, so the app can say "new" and show a date.
create table if not exists public.badges (
  user_id   uuid not null references public.profiles (id) on delete cascade,
  code      text not null,
  earned_at timestamptz not null default now(),
  manual    boolean not null default false,   -- awarded by the teacher, not counted
  note      text not null default '',
  primary key (user_id, code)
);

-- for a store that already has the table
alter table public.badges add column if not exists manual boolean not null default false;
alter table public.badges add column if not exists note text not null default '';

alter table public.badges enable row level security;

drop policy if exists bg_own on public.badges;
create policy bg_own on public.badges for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- the teacher sees everyone's, and may award or withdraw one by hand
drop policy if exists bg_teacher on public.badges;
create policy bg_teacher on public.badges for all
  using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.badges to authenticated;

-- ======================================================= sign-up requests
-- Nobody uninvited can create an account: the gate in upgrade-open-invites
-- refuses them. This is where those refused attempts are written down, so
-- the teacher can see who tried and decide whether to invite them.
create table if not exists public.signup_requests (
  id         bigserial primary key,
  full_name  text not null default '',
  email      text not null,
  reason     text not null default '',
  handled    boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.signup_requests enable row level security;

-- anyone may leave a request; nobody but the teacher may read them back
drop policy if exists sr_anyone_insert on public.signup_requests;
create policy sr_anyone_insert on public.signup_requests for insert with check (true);

drop policy if exists sr_teacher_read on public.signup_requests;
create policy sr_teacher_read on public.signup_requests for select using (public.is_teacher());

drop policy if exists sr_teacher_write on public.signup_requests;
create policy sr_teacher_write on public.signup_requests for update
  using (public.is_teacher()) with check (public.is_teacher());

grant insert on public.signup_requests to anon, authenticated;
grant select, update on public.signup_requests to authenticated;
grant usage, select on sequence public.signup_requests_id_seq to anon, authenticated;

-- A refused sign-up leaves no trace of its own, because the whole insert is
-- rolled back. The join page writes the request instead, from the browser.
