-- Run this once on an existing project. Safe to run again.
-- Adds profile pictures, the three new courses, and the avatar storage bucket.

-- ------------------------------------------------------------- pictures
alter table public.profiles add column if not exists avatar_url text;

-- ------------------------------------------------------- more courses
alter table public.courses drop constraint if exists courses_kind_check;
alter table public.courses add constraint courses_kind_check
  check (kind in ('general-english', 'cae', 'cpe', 'tkt', 'delta', 'celta'));

insert into public.courses (slug, title, kind, summary, href, position) values
  ('general-english', 'General English', 'general-english',
   'Ready-to-use interactive lessons, by CEFR level.',
   'courses/general-english/index.html', 1),
  ('cae', 'C1 Advanced (CAE)', 'cae',
   'Exam lessons and a full mock: Reading and Use of English, Listening, Writing, Speaking.',
   'courses/cae/index.html', 2),
  ('cpe', 'C2 Proficiency (CPE)', 'cpe',
   'Proficiency-level exam work. In preparation.', '', 3),
  ('tkt', 'TKT', 'tkt',
   'Teaching Knowledge Test preparation, module by module.', '', 4),
  ('delta-m1', 'DELTA Module 1', 'delta',
   'Exam-focused work on language, methodology and assessment.', '', 5),
  ('celta-ready', 'Get Ready for the CELTA', 'celta',
   'Everything to walk into the course prepared.', '', 6)
on conflict (slug) do update set
  title = excluded.title, kind = excluded.kind, summary = excluded.summary,
  href = excluded.href, position = excluded.position;

-- --------------------------------------------------- the picture bucket
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do update set public = true;

-- anyone with the site can see the pictures; a person may only write their own,
-- which is always named <their user id>.jpg
drop policy if exists "avatars are readable" on storage.objects;
create policy "avatars are readable" on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "own avatar insert" on storage.objects;
create policy "own avatar insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and name = auth.uid()::text || '.jpg');

drop policy if exists "own avatar update" on storage.objects;
create policy "own avatar update" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and name = auth.uid()::text || '.jpg')
  with check (bucket_id = 'avatars' and name = auth.uid()::text || '.jpg');

drop policy if exists "own avatar delete" on storage.objects;
create policy "own avatar delete" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and name = auth.uid()::text || '.jpg');
