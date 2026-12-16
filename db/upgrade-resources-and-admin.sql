-- The TESOL Trainer – Resources, course admin, enrolment and bios
-- Run this once in the Supabase SQL editor (Database > SQL editor > New query).
-- Safe to run again: everything is guarded.

-- ------------------------------------------------------- people: bio etc.
alter table public.profiles add column if not exists bio            text not null default '';
alter table public.profiles add column if not exists whatsapp       text not null default '';
alter table public.profiles add column if not exists contact_email  text not null default '';
alter table public.profiles add column if not exists notes          text not null default '';  -- teacher's own notes

-- Learners on the same course can see each other: name, photo, bio. Nothing else.
drop policy if exists profiles_classmates on public.profiles;
create policy profiles_classmates on public.profiles for select
  using (
    id = auth.uid()
    or public.is_teacher()
    or exists (
      select 1
      from public.enrolments mine
      join public.enrolments theirs on theirs.course_id = mine.course_id
      where mine.user_id = auth.uid() and theirs.user_id = public.profiles.id
    )
  );

-- --------------------------------------------- courses: dates, price, links
alter table public.courses add column if not exists status        text not null default 'preparing';
alter table public.courses add column if not exists starts_on     date;
alter table public.courses add column if not exists ends_on       date;
alter table public.courses add column if not exists schedule_note text not null default '';
alter table public.courses add column if not exists price         text not null default '';
alter table public.courses add column if not exists form_url      text not null default '';
alter table public.courses add column if not exists whatsapp_url  text not null default '';
alter table public.courses add column if not exists edition       text not null default '';

-- the seven courses, so the admin area has something to edit
insert into public.courses (slug, title, kind, summary, href, position) values
  ('general-english', 'General English',          'general-english', 'Ready-to-use interactive lessons across the levels.', 'courses/general-english/index.html', 1),
  ('medical-english', 'Medical English',          'general-english', 'English for health professionals and students.',      '', 2),
  ('cae',             'C1 Advanced',              'cae',             'Exam lessons plus full mock papers.',                 'courses/cae/index.html', 3),
  ('cpe',             'C2 Proficiency',           'cpe',             'Proficiency-level exam work. In preparation.',        '', 4),
  ('tkt',             'TKT',                      'tkt',             'Teaching Knowledge Test preparation, all modules.',   '', 5),
  ('delta-m1',        'DELTA Module 1',           'delta',           'The written paper, and how to pass it.',              '', 6),
  ('celta-ready',     'Get Ready for the CELTA',  'celta',           'A survival guide for teachers about to start.',       '', 7)
on conflict (slug) do nothing;

-- ------------------------------------------------------------- resources
-- A folder per course. A resource is either an uploaded file or a link.
create table if not exists public.resources (
  id          uuid primary key default gen_random_uuid(),
  course_id   uuid not null references public.courses (id) on delete cascade,
  kind        text not null check (kind in ('file', 'link')),
  title       text not null,
  note        text not null default '',
  url         text not null default '',   -- for kind = 'link'
  path        text not null default '',   -- for kind = 'file': the Storage object path
  bytes       bigint,
  mime        text not null default '',
  position    int not null default 0,
  created_at  timestamptz not null default now(),
  created_by  uuid references public.profiles (id)
);
create index if not exists resources_course_idx on public.resources (course_id, position, created_at);

alter table public.resources enable row level security;

drop policy if exists resources_read on public.resources;
create policy resources_read on public.resources for select
  using (
    public.is_teacher()
    or exists (
      select 1 from public.enrolments e
      where e.user_id = auth.uid() and e.course_id = public.resources.course_id
    )
  );

drop policy if exists resources_write on public.resources;
create policy resources_write on public.resources for all
  using (public.is_teacher()) with check (public.is_teacher());

-- -------------------------------------------------- lesson relabelling
-- The lessons themselves live in the repo. This table lets the admin area
-- move one to another course, retitle it, change its module label or hide it,
-- without a deploy. The library reads it at load and applies what it finds.
create table if not exists public.lesson_overrides (
  lesson_key    text primary key,            -- e.g. 'cae/lesson-09'
  course_slug   text,                        -- move it to another course
  module_label  text,                        -- 'Module 2', 'Module 1', or '' for none
  title         text,
  position      int,
  hidden        boolean not null default false,
  updated_at    timestamptz not null default now()
);
alter table public.lesson_overrides enable row level security;

drop policy if exists lov_read on public.lesson_overrides;
create policy lov_read on public.lesson_overrides for select using (auth.role() = 'authenticated');

drop policy if exists lov_write on public.lesson_overrides;
create policy lov_write on public.lesson_overrides for all
  using (public.is_teacher()) with check (public.is_teacher());

-- ------------------------------------------------------- grants (needed!)
-- PostgREST connects as anon / authenticated. RLS alone is not enough:
-- without these grants every query comes back 42501 permission denied.
grant usage on schema public to anon, authenticated;
grant select on public.courses to anon, authenticated;
grant select, insert, update, delete on public.resources        to authenticated;
grant select, insert, update, delete on public.lesson_overrides to authenticated;
grant select, insert, update, delete on public.enrolments       to authenticated;
grant select, update on public.profiles to authenticated;
grant update on public.courses to authenticated;

-- --------------------------------------------------------- file storage
-- A private bucket. Files are read through short-lived signed URLs, so a link
-- copied out of the page stops working within the hour.
insert into storage.buckets (id, name, public)
values ('resources', 'resources', false)
on conflict (id) do nothing;

-- Path convention: <course-slug>/<uuid>-<filename>
drop policy if exists resources_obj_read on storage.objects;
create policy resources_obj_read on storage.objects for select to authenticated
  using (
    bucket_id = 'resources'
    and (
      public.is_teacher()
      or exists (
        select 1 from public.enrolments e
        join public.courses c on c.id = e.course_id
        where e.user_id = auth.uid()
          and c.slug = (storage.foldername(name))[1]
      )
    )
  );

drop policy if exists resources_obj_write on storage.objects;
create policy resources_obj_write on storage.objects for insert to authenticated
  with check (bucket_id = 'resources' and public.is_teacher());

drop policy if exists resources_obj_update on storage.objects;
create policy resources_obj_update on storage.objects for update to authenticated
  using (bucket_id = 'resources' and public.is_teacher());

drop policy if exists resources_obj_delete on storage.objects;
create policy resources_obj_delete on storage.objects for delete to authenticated
  using (bucket_id = 'resources' and public.is_teacher());
