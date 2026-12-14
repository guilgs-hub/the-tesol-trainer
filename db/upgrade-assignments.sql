-- Assigning lessons to learners, and the record of what they have done.
-- Safe to run again.

create table if not exists public.assignments (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  lesson_key  text not null,
  assigned_at timestamptz not null default now(),
  assigned_by uuid references public.profiles (id),
  note        text not null default '',
  primary key (user_id, lesson_key)
);
create index if not exists assignments_user_idx on public.assignments (user_id, assigned_at desc);

alter table public.assignments enable row level security;

-- a learner sees what they were given; only the teacher gives it
drop policy if exists assign_read on public.assignments;
create policy assign_read on public.assignments for select
  using (user_id = auth.uid() or public.is_teacher());
drop policy if exists assign_write on public.assignments;
create policy assign_write on public.assignments for all
  using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.assignments to authenticated;

-- the teacher needs to see every learner's record, which the progress
-- policies already allow; this index keeps the students page quick
create index if not exists progress_key_idx on public.progress (lesson_key, updated_at desc);
