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

-- A learner may read their own completions but never write one: marking a
-- lesson done drives badges and course progress, so it is the teacher's call.
-- The button is hidden for learners too, but the rule belongs here, where it
-- cannot be got round from the browser.
drop policy if exists lc_own on public.lesson_completions;
create policy lc_own on public.lesson_completions for select
  using (user_id = auth.uid());

-- The teacher marks the lesson at the end of a live class, for everybody who
-- was in it, so this policy has to cover writing a row that belongs to
-- somebody else. Only a teacher can do it.
drop policy if exists lc_teacher on public.lesson_completions;
create policy lc_teacher on public.lesson_completions for all
  using (public.is_teacher()) with check (public.is_teacher());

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


-- ============================================================ badge wording
-- Everything about how a badge looks and reads. A row here overrides what
-- the badge was built with; delete the row and it goes back to the original.
-- Only the teacher may write; everybody reads, or nobody would see the
-- names you chose.
create table if not exists public.badge_defs (
  code       text primary key,
  name       text,
  blurb      text,
  icon       text,
  shape      text,
  metal      text,
  enamel     text,
  pips       int,
  image_url  text,          -- the badge as it appears on the wall
  card_url   text,          -- the picture a learner downloads and shares
  updated_at timestamptz not null default now()
);

-- for a store that already has the table
alter table public.badge_defs add column if not exists image_url text;
alter table public.badge_defs add column if not exists card_url  text;

alter table public.badge_defs enable row level security;

drop policy if exists bd_read on public.badge_defs;
create policy bd_read on public.badge_defs for select using (true);

drop policy if exists bd_teacher on public.badge_defs;
create policy bd_teacher on public.badge_defs for all
  using (public.is_teacher()) with check (public.is_teacher());

grant select on public.badge_defs to anon, authenticated;
grant insert, update, delete on public.badge_defs to authenticated;

-- ===================================================== the teacher's own
-- A teacher collects no badges. The button on a lesson page now opens the
-- class register instead, so nothing new is written against a teacher; this
-- clears anything picked up before that change.
delete from public.badges b
  using public.profiles p where p.id = b.user_id and p.role = 'teacher';

delete from public.lesson_completions lc
  using public.profiles p where p.id = lc.user_id and p.role = 'teacher';

-- ========================================================= badge artwork
-- Where your own badge pictures live. Public, because every learner has to
-- be able to see them and because the shareable picture draws them onto a
-- canvas, which a private file would not allow. Only a teacher may put a
-- file here or take one away.
insert into storage.buckets (id, name, public)
values ('badge-art', 'badge-art', true)
on conflict (id) do update set public = true;

drop policy if exists "badge art is readable" on storage.objects;
create policy "badge art is readable" on storage.objects for select
  using (bucket_id = 'badge-art');

drop policy if exists "teacher writes badge art" on storage.objects;
create policy "teacher writes badge art" on storage.objects for insert to authenticated
  with check (bucket_id = 'badge-art' and public.is_teacher());

drop policy if exists "teacher updates badge art" on storage.objects;
create policy "teacher updates badge art" on storage.objects for update to authenticated
  using (bucket_id = 'badge-art' and public.is_teacher())
  with check (bucket_id = 'badge-art' and public.is_teacher());

drop policy if exists "teacher removes badge art" on storage.objects;
create policy "teacher removes badge art" on storage.objects for delete to authenticated
  using (bucket_id = 'badge-art' and public.is_teacher());
