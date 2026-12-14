-- The TESOL Trainer – platform schema
-- Run this once in the Supabase SQL editor (Database > SQL editor > New query).
-- Safe to run again: everything is guarded with "if not exists" / "or replace".

-- ---------------------------------------------------------------- people
-- Supabase keeps the login in auth.users. This table keeps the name and role.
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '',
  avatar_url  text,
  role        text not null default 'english_learner'
              check (role in ('teacher', 'student_teacher', 'english_learner')),
  created_at  timestamptz not null default now()
);

-- a profile row appears the moment a learner accepts their invitation
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data ->> 'role', 'english_learner')
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- is the person asking a teacher? used by most policies below
create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'teacher')
$$;

-- ---------------------------------------------------------------- courses
create table if not exists public.courses (
  id            uuid primary key default gen_random_uuid(),
  slug          text unique not null,
  title         text not null,
  kind          text not null
                check (kind in ('general-english', 'cae', 'cpe', 'tkt', 'delta', 'celta')),
  summary       text not null default '',
  href          text not null default '',   -- where the course lives in the site
  is_published  boolean not null default true,
  position      int not null default 0,
  created_at    timestamptz not null default now()
);

-- a lesson inside a course: a GE lesson, a CAE lesson or mock, a TKT unit
create table if not exists public.lessons (
  id          uuid primary key default gen_random_uuid(),
  course_id   uuid not null references public.courses (id) on delete cascade,
  slug        text not null,
  title       text not null,
  level       text not null default '',     -- CEFR for GE, module for TKT
  href        text not null default '',
  position    int not null default 0,
  unique (course_id, slug)
);

-- ------------------------------------------------------------- enrolment
-- whole course
create table if not exists public.enrolments (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  course_id   uuid not null references public.courses (id) on delete cascade,
  granted_at  timestamptz not null default now(),
  granted_by  uuid references public.profiles (id),
  primary key (user_id, course_id)
);

-- or single lessons, when a learner should see only lesson X and Y
create table if not exists public.lesson_access (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  lesson_id   uuid not null references public.lessons (id) on delete cascade,
  course_id   uuid not null references public.courses (id) on delete cascade,
  granted_at  timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- ------------------------------------------------------------- progress
-- one row per learner per lesson; state is whatever the lesson engine saves
create table if not exists public.progress (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  lesson_key  text not null,               -- e.g. 'ge/why-are-we-late', 'cae/mock-1'
  state       jsonb not null default '{}'::jsonb,
  score       numeric,
  updated_at  timestamptz not null default now(),
  primary key (user_id, lesson_key)
);
create index if not exists progress_user_idx on public.progress (user_id, updated_at desc);

-- -------------------------------------------------------- live classroom
create table if not exists public.live_sessions (
  id            uuid primary key default gen_random_uuid(),
  teacher_id    uuid not null references public.profiles (id) on delete cascade,
  lesson_key    text not null,
  join_code     text not null,
  current_task  int not null default 0,
  is_open       boolean not null default true,
  started_at    timestamptz not null default now()
);
-- only one open class may hold a given code at a time
create unique index if not exists live_open_code_idx
  on public.live_sessions (join_code) where is_open;

create table if not exists public.live_participants (
  session_id  uuid not null references public.live_sessions (id) on delete cascade,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  joined_at   timestamptz not null default now(),
  last_seen   timestamptz not null default now(),
  primary key (session_id, user_id)
);

create table if not exists public.live_answers (
  session_id  uuid not null references public.live_sessions (id) on delete cascade,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  task_key    text not null,
  item_key    text not null,
  value       text not null default '',
  updated_at  timestamptz not null default now(),
  primary key (session_id, user_id, task_key, item_key)
);
create index if not exists live_answers_session_idx on public.live_answers (session_id, updated_at);

-- the teacher's screen needs these pushed as they change
-- (guarded, so running this file a second time does not error)
do $$
begin
  if not exists (select 1 from pg_publication_tables
                 where pubname = 'supabase_realtime'
                   and schemaname = 'public' and tablename = 'live_sessions') then
    alter publication supabase_realtime add table public.live_sessions;
  end if;
  if not exists (select 1 from pg_publication_tables
                 where pubname = 'supabase_realtime'
                   and schemaname = 'public' and tablename = 'live_answers') then
    alter publication supabase_realtime add table public.live_answers;
  end if;
end $$;

-- ------------------------------------------------------------- privileges
-- Row-level security decides WHICH ROWS a person may touch. These grants decide
-- which TABLES the API roles may reach at all. Without them every request comes
-- back "permission denied", however correct the policies are.
grant usage on schema public to anon, authenticated;

-- a signed-out visitor can read the catalogue, nothing else
grant select on public.courses, public.lessons to anon;

-- a signed-in person reaches these tables; the policies below decide the rows
grant select, insert, update, delete on
  public.profiles, public.courses, public.lessons, public.enrolments,
  public.lesson_access, public.progress, public.live_sessions,
  public.live_participants, public.live_answers
to authenticated;

-- and anything added later behaves the same way
alter default privileges in schema public grant select on tables to anon;
alter default privileges in schema public
  grant select, insert, update, delete on tables to authenticated;

-- ------------------------------------------------------- row-level security
alter table public.profiles          enable row level security;
alter table public.courses           enable row level security;
alter table public.lessons           enable row level security;
alter table public.enrolments        enable row level security;
alter table public.lesson_access     enable row level security;
alter table public.progress          enable row level security;
alter table public.live_sessions     enable row level security;
alter table public.live_participants enable row level security;
alter table public.live_answers      enable row level security;

-- profiles: you see yourself; the teacher sees everyone
drop policy if exists profiles_self on public.profiles;
create policy profiles_self on public.profiles for select
  using (id = auth.uid() or public.is_teacher());
drop policy if exists profiles_self_update on public.profiles;
create policy profiles_self_update on public.profiles for update
  using (id = auth.uid() or public.is_teacher());

-- courses and lessons: readable when published; the teacher manages them
drop policy if exists courses_read on public.courses;
create policy courses_read on public.courses for select
  using (is_published or public.is_teacher());
drop policy if exists courses_write on public.courses;
create policy courses_write on public.courses for all
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists lessons_read on public.lessons;
create policy lessons_read on public.lessons for select using (true);
drop policy if exists lessons_write on public.lessons;
create policy lessons_write on public.lessons for all
  using (public.is_teacher()) with check (public.is_teacher());

-- enrolment: a learner sees their own; only the teacher grants it
drop policy if exists enrol_read on public.enrolments;
create policy enrol_read on public.enrolments for select
  using (user_id = auth.uid() or public.is_teacher());
drop policy if exists enrol_write on public.enrolments;
create policy enrol_write on public.enrolments for all
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists lacc_read on public.lesson_access;
create policy lacc_read on public.lesson_access for select
  using (user_id = auth.uid() or public.is_teacher());
drop policy if exists lacc_write on public.lesson_access;
create policy lacc_write on public.lesson_access for all
  using (public.is_teacher()) with check (public.is_teacher());

-- progress: a learner writes only their own; the teacher reads the class
drop policy if exists progress_own on public.progress;
create policy progress_own on public.progress for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists progress_teacher on public.progress;
create policy progress_teacher on public.progress for select
  using (public.is_teacher());

-- live classroom: the teacher runs it, a learner reads the open class
drop policy if exists live_teacher on public.live_sessions;
create policy live_teacher on public.live_sessions for all
  using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
drop policy if exists live_read on public.live_sessions;
create policy live_read on public.live_sessions for select using (is_open);

drop policy if exists lpart_self on public.live_participants;
create policy lpart_self on public.live_participants for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists lpart_teacher on public.live_participants;
create policy lpart_teacher on public.live_participants for select using (
  public.is_teacher() or exists (
    select 1 from public.live_sessions s
    where s.id = live_participants.session_id and s.teacher_id = auth.uid())
);

-- a learner writes their own answers and sees no one else's;
-- the teacher of that session sees and clears them all
drop policy if exists lans_self on public.live_answers;
create policy lans_self on public.live_answers for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists lans_teacher on public.live_answers;
create policy lans_teacher on public.live_answers for all using (
  exists (select 1 from public.live_sessions s
          where s.id = live_answers.session_id and s.teacher_id = auth.uid())
) with check (
  exists (select 1 from public.live_sessions s
          where s.id = live_answers.session_id and s.teacher_id = auth.uid())
);
