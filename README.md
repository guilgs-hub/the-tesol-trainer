# The TESOL Trainer – platform

A static site: plain HTML, CSS and JavaScript, no build step. Netlify (or any
static host) serves the folder as it is. Supabase handles sign-in, progress and
the live classroom.

```
index.html                  sign-in, then the learner's courses
live.html                   the teacher's live-class console
platform/config.js          the two Supabase values – fill these in
platform/auth.js            sign-in, profile, who may open which course
platform/progress.js        saves answers (falls back to this browser)
platform/live.js            the live classroom
platform/platform.css       shell styling
db/schema.sql               the whole database: run once in Supabase
courses/general-english/    the lesson library (three lessons, by CEFR level)
courses/cae/                C1 Advanced – not moved in yet
courses/tkt/                TKT – prepared in the database, no content yet
logo.png
```

## Setting it up

**1. Supabase.**  Create a project at supabase.com. Open Database → SQL editor,
paste `db/schema.sql`, run it. Then Project settings → API: copy the project URL
and the **anon** key into `platform/config.js`. The anon key is meant to sit in
front-end code. The `service_role` key never goes in this repo.

**2. Invite only.** Authentication → Providers → Email: turn **off**
"Enable sign ups". Learners cannot then create their own accounts – you add them
under Authentication → Users → Invite, and they set a password from the email.

**3. Make yourself the teacher.** After your own account exists, run in the SQL
editor:

```sql
update public.profiles set role = 'teacher', full_name = 'Gus'
where id = (select id from auth.users where email = 'you@example.com');
```

**4. Add the courses** (the slugs must match the ones in `index.html`):

```sql
insert into public.courses (slug, title, kind, summary, href, position) values
  ('general-english', 'General English', 'general-english',
   'Ready-to-use interactive lessons, by CEFR level.',
   'courses/general-english/index.html', 1),
  ('cae', 'C1 Advanced (CAE)', 'cae',
   'Exam lessons and a full mock.', 'courses/cae/index.html', 2),
  ('tkt', 'TKT', 'tkt', 'Teaching Knowledge Test preparation.', '', 3)
on conflict (slug) do nothing;
```

**5. Enrol a learner** in a whole course:

```sql
insert into public.enrolments (user_id, course_id)
select u.id, c.id from auth.users u, public.courses c
where u.email = 'learner@example.com' and c.slug = 'general-english';
```

Or give them single lessons only – add rows to `lesson_access` instead.

**6. Netlify.** New site → import from this Git repository → publish directory `.`,
no build command. `netlify.toml` and `_headers` keep the site out of search
results while the link still works for anyone you send it to.

## Running it before Supabase exists

With `platform/config.js` still empty the site runs in preview mode: no sign-in,
every course open, answers saved in the browser only. Useful for checking the
courses themselves.

## The live classroom

The teacher opens a lesson and starts a class; the site makes a four-character
join code. Learners enter the code, and from then on the teacher's current task
is pushed to their screens, and whatever they type comes back to `live.html` as
they type it. "Save as PDF" prints the record; "End class" closes the session
and deletes the answers. Nothing from a live class is kept.

## No outside dependencies

The Supabase browser library is kept in the repo at
`platform/vendor/supabase.js` (v2.120.0) rather than loaded from a CDN, so the
site has no third-party script at run time. To update it later:
`npm pack @supabase/supabase-js@2` and copy `dist/umd/supabase.js` over it.

## Dashes

The site uses en dashes (–), never em dashes (—). That applies to copy, lesson
data, keys, scripts and anything printed by CSS. An em dash hides in four
forms, so all four are checked:

| form | looks like | where |
|---|---|---|
| the character | `—` | any file |
| CSS escape | `\2014` | stylesheets, in `content:` |
| JS escape | `—` | scripts and inline strings |
| HTML entity | `&mdash;` `&#8212;` | markup |

List markers that print a dash use `content:"\2013\00a0"` – an en dash and a
non-breaking space, so the gap never collapses.

## The lesson shell

Every lesson in every course wears the same shell, the one the Lesson Library
uses: `platform/lesson-shell.css`.

- Masthead: logo, `The TESOL Trainer` over the course name, then a chip with
  level and length, the teacher's key, and a way back to all lessons.
- One tab strip under it: Overview, then every activity by number, then Review.
  The strip scrolls, drags sideways, and the number chip turns green when an
  activity is fully answered.
- One pane on screen at a time, Previous and Next at the foot.

The colour comes from a class on `<body>`: `c-ge`, `c-cae`, `c-cpe`, `c-med`,
`c-tkt`, `c-delta`, `c-celta`. Each sets `--accent` and `--accent-deep`, and
everything else follows. A new course needs one line in that block, nothing more.

## Teacher-only content

Put `data-teacher-only` on any element a learner must not see, in any course:

```html
<a href="key.html" data-teacher-only>Teacher's key</a>
```

`platform/chrome.css` hides it, and `chrome.js` reveals it only once the
signed-in profile comes back with `role = 'teacher'`. Hidden is the default, so
a page that never finishes loading the platform shows nothing it shouldn't. A
teacher using the Learner view picker counts as a learner, so the preview is
honest.

Currently marked: the "For the teacher" notes in CAE activities (`note:` on an
activity in `data.js`), the CAE "Teacher's key" link, and the General English
"Teacher's Guide" link.

Note the limit: the note text still ships inside the lesson's `data.js`, the
same file the answers live in. This keeps it off a learner's screen, not out of
a determined learner's reach. Moving it behind Supabase RLS would be the fix.

## Phones

`platform/platform.css` ends with the mobile rules; the lesson pages get theirs
from `platform/lesson-shell.css` and, for General English, the matching block at
the end of `courses/general-english/styles.css`.

What changes below 760px:

- The front page leads with the headline. The Instagram/Substack/ELO strip moves
  below it, and the nav splits into two rows.
- The signed-in rail stops being a 236px column and becomes a scrolling row of
  pills under the top bar.
- A lesson's masthead drops its logo and the "The TESOL Trainer" line, because
  the platform band above already carries both. That is roughly 80px of screen
  back.

Separately, on any screen with no hover at all (`hover:none`, so phones and
tablets), a course tile shows its summary on the card rather than behind a hover
panel. Check this with a touch emulator, not by narrowing a desktop window.

## Resources, Admin, enrolment

Run `db/upgrade-resources-and-admin.sql` in the Supabase SQL editor once. It adds
the `resources` and `lesson_overrides` tables, the date/price/form columns on
`courses`, bio and contact columns on `profiles`, the private `resources`
storage bucket, and the grants PostgREST needs.

- **resources.html** - a folder per course. The teacher drops files in or pastes
  links; anyone enrolled on that course sees them. Files go to Supabase Storage
  and are handed out as signed URLs that expire after an hour, so a link copied
  out of the page stops working.
- **admin.html** - three tabs. *Courses* sets status, dates, price, edition,
  the registration form and the WhatsApp group, and those feed the public pages
  through `platform/course-live.js`. *Learners* lists everyone with the courses
  they are on and when they joined, plus a backup email and WhatsApp number.
  *Lessons* writes to `lesson_overrides`, which can retitle a lesson, change its
  module label, move it to another course or hide it without a deploy.
- Learners on the same course can see each other's name, photo and bio. That is
  all the classmate policy exposes.
