-- Inviting learners from your own panel, without email.
-- You create an invite; the learner opens the join link and sets their own
-- password. Nobody who has not been invited can create an account.
-- Safe to run again.

create table if not exists public.invites (
  email       text primary key,
  full_name   text not null default '',
  role        text not null default 'english_learner'
              check (role in ('student_teacher', 'english_learner')),
  code        text not null,
  created_at  timestamptz not null default now(),
  created_by  uuid references public.profiles (id),
  used_at     timestamptz
);

alter table public.invites enable row level security;

-- only the teacher ever reads or writes these; the join page needs no access,
-- because the check below runs inside the database
drop policy if exists invites_teacher on public.invites;
create policy invites_teacher on public.invites for all
  using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.invites to authenticated;

-- ---------------------------------------------------------------- the gate
-- An account can only be created for an email that has an unused invite.
-- This is what keeps sign-up closed once you switch sign-ups back on.
create or replace function public.require_invite()
returns trigger language plpgsql security definer set search_path = public as $$
declare inv public.invites;
begin
  select * into inv from public.invites
   where lower(email) = lower(new.email) and used_at is null;

  if not found then
    raise exception 'This email has not been invited.' using errcode = 'P0001';
  end if;

  update public.invites set used_at = now() where email = inv.email;

  /* carry the name and role the teacher chose into the new account */
  new.raw_user_meta_data =
    coalesce(new.raw_user_meta_data, '{}'::jsonb)
    || jsonb_build_object('full_name', inv.full_name, 'role', inv.role);
  return new;
end $$;

drop trigger if exists on_auth_user_require_invite on auth.users;
create trigger on_auth_user_require_invite
  before insert on auth.users
  for each row execute function public.require_invite();

-- the teacher's own account already exists, so it is never checked;
-- to let someone in without the join page, add an invite row for them first.

-- a live class can now follow the teacher from page to page
alter table public.live_sessions add column if not exists current_page text;
