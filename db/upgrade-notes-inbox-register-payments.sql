-- ============================================================================
--  Shared notes, the inbox, the class register and the payment record.
--  Safe to run more than once.
-- ============================================================================

-- ------------------------------------------------- notes shared with teacher
-- A learner's notes live in their own browser. This table holds only the ones
-- they choose to send, so nothing private travels anywhere by itself.
create table if not exists public.shared_notes (
  id         bigserial primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  lesson_key text not null,
  note_key   text not null,
  heading    text,
  body       text not null,
  shared_at  timestamptz not null default now(),
  unique (user_id, lesson_key, note_key)
);

alter table public.shared_notes enable row level security;

drop policy if exists sn_own on public.shared_notes;
create policy sn_own on public.shared_notes for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists sn_teacher on public.shared_notes;
create policy sn_teacher on public.shared_notes for select using (public.is_teacher());

grant select, insert, update, delete on public.shared_notes to authenticated;
grant usage, select on sequence public.shared_notes_id_seq to authenticated;

-- ------------------------------------------------------------------- inbox
-- Messages from the teacher to a learner. A message may carry a lesson, which
-- the learner sees as a link.
create table if not exists public.messages (
  id         bigserial primary key,
  from_id    uuid not null references auth.users(id) on delete cascade,
  to_id      uuid not null references auth.users(id) on delete cascade,
  body       text not null,
  lesson_key text,
  created_at timestamptz not null default now(),
  read_at    timestamptz
);

create index if not exists messages_to_idx on public.messages (to_id, created_at desc);

alter table public.messages enable row level security;

drop policy if exists msg_read on public.messages;
create policy msg_read on public.messages for select
  using (to_id = auth.uid() or from_id = auth.uid());

-- a learner may mark their own message read, and nothing else
drop policy if exists msg_mark on public.messages;
create policy msg_mark on public.messages for update
  using (to_id = auth.uid()) with check (to_id = auth.uid());

drop policy if exists msg_teacher on public.messages;
create policy msg_teacher on public.messages for all
  using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.messages to authenticated;
grant usage, select on sequence public.messages_id_seq to authenticated;

-- -------------------------------------------------------- the class register
-- One row per class taught: the date, who it was with, which lesson, a note.
create table if not exists public.class_log (
  id          bigserial primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  happened_on date not null,
  lesson_key  text,
  minutes     int,
  note        text,
  created_at  timestamptz not null default now()
);

create index if not exists class_log_when_idx on public.class_log (happened_on desc);

alter table public.class_log enable row level security;

-- the register is the teacher's record; a learner may read their own rows
drop policy if exists cl_teacher on public.class_log;
create policy cl_teacher on public.class_log for all
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists cl_own on public.class_log;
create policy cl_own on public.class_log for select using (user_id = auth.uid());

grant select, insert, update, delete on public.class_log to authenticated;
grant usage, select on sequence public.class_log_id_seq to authenticated;

-- ------------------------------------------------------------- the payments
-- What each learner pays, and whether a month has been invoiced and settled.
-- Only the teacher may read any of this.
create table if not exists public.pay_rates (
  user_id     uuid primary key references auth.users(id) on delete cascade,
  rate        text,                      -- as you write it: "120/h", "400/mês"
  active      boolean not null default true,
  started_on  date,
  stopped_on  date,
  note        text,
  updated_at  timestamptz not null default now()
);

create table if not exists public.pay_cells (
  user_id  uuid not null references auth.users(id) on delete cascade,
  ym       text not null,                              -- "2026-01"
  amount   numeric(10,2),
  status   text not null default 'none',               -- none sent paid unpaid
  primary key (user_id, ym)
);

-- the four colours, and anything else of the teacher's own
create table if not exists public.teacher_prefs (
  id      int primary key default 1,
  colours jsonb not null default
    '{"none":"#ffffff","sent":"#f3e2cc","paid":"#cfe9d4","unpaid":"#f6cfcb"}'::jsonb,
  constraint one_row check (id = 1)
);

insert into public.teacher_prefs (id) values (1) on conflict (id) do nothing;

alter table public.pay_rates     enable row level security;
alter table public.pay_cells     enable row level security;
alter table public.teacher_prefs enable row level security;

drop policy if exists pr_teacher on public.pay_rates;
create policy pr_teacher on public.pay_rates for all
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists pc_teacher on public.pay_cells;
create policy pc_teacher on public.pay_cells for all
  using (public.is_teacher()) with check (public.is_teacher());

drop policy if exists tp_teacher on public.teacher_prefs;
create policy tp_teacher on public.teacher_prefs for all
  using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete
  on public.pay_rates, public.pay_cells, public.teacher_prefs to authenticated;

-- ===================================================== the live classroom
-- current_page arrived in a later migration than live_sessions itself, so a
-- database that skipped it has a table without the column. Adding it here
-- too, because the live class writes to it.
alter table if exists public.live_sessions add column if not exists current_page text;

-- The class now travels by broadcast, which needs nothing switched on here.
-- These two tables are still the written record: the end-of-lesson export,
-- and what a teacher sees when they open the watch screen partway through.
-- Adding them to the realtime publication is harmless and useful, but the
-- class no longer depends on it.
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
exception when others then
  raise notice 'realtime publication not changed: %', sqlerrm;
end $$;
