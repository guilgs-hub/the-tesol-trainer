-- One link that anybody can join with, alongside the per-email invitations.
-- Safe to run again.

create table if not exists public.invite_codes (
  code        text primary key,
  label       text not null default '',
  role        text not null default 'english_learner'
              check (role in ('student_teacher', 'english_learner')),
  max_uses    int,                      -- null means no limit
  uses        int not null default 0,
  expires_at  timestamptz,              -- null means no expiry
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  created_by  uuid references public.profiles (id)
);

alter table public.invite_codes enable row level security;

drop policy if exists codes_teacher on public.invite_codes;
create policy codes_teacher on public.invite_codes for all
  using (public.is_teacher()) with check (public.is_teacher());

grant select, insert, update, delete on public.invite_codes to authenticated;

-- ------------------------------------------------------------- the gate
-- An account may be created in one of two ways: the email has its own unused
-- invitation, or the person arrived with a working shared code. Anything else
-- is refused, so sign-up stays closed.
create or replace function public.require_invite()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  inv   public.invites;
  ic    public.invite_codes;
  given text := nullif(trim(new.raw_user_meta_data ->> 'invite_code'), '');
  named text := nullif(trim(new.raw_user_meta_data ->> 'full_name'), '');
begin
  -- 1. an invitation addressed to this person
  select * into inv from public.invites
   where lower(email) = lower(new.email) and used_at is null;

  if found then
    update public.invites set used_at = now() where email = inv.email;
    new.raw_user_meta_data =
      coalesce(new.raw_user_meta_data, '{}'::jsonb)
      || jsonb_build_object('full_name', coalesce(named, inv.full_name), 'role', inv.role);
    return new;
  end if;

  -- 2. a shared code
  if given is not null then
    select * into ic from public.invite_codes
     where upper(code) = upper(given)
       and active
       and (expires_at is null or expires_at > now())
       and (max_uses is null or uses < max_uses)
     for update;

    if found then
      update public.invite_codes set uses = uses + 1 where code = ic.code;
      new.raw_user_meta_data =
        coalesce(new.raw_user_meta_data, '{}'::jsonb)
        || jsonb_build_object('full_name', coalesce(named, split_part(new.email, '@', 1)),
                              'role', ic.role);
      return new;
    end if;

    raise exception 'That invitation link is not valid any more.' using errcode = 'P0001';
  end if;

  raise exception 'This email has not been invited.' using errcode = 'P0001';
end $$;

drop trigger if exists on_auth_user_require_invite on auth.users;
create trigger on_auth_user_require_invite
  before insert on auth.users
  for each row execute function public.require_invite();
