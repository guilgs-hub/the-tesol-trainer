/* Badges, worked out from what a learner has actually done.

   Nothing here is awarded by hand. The counts come from lesson_completions
   and download_log, so a badge can never claim something that did not happen.
   The badges table only records when each one was first earned, which is what
   lets the app mark one as new. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};

  /* ---------------------------------------------------------- the badges */
  var LADDERS = [
    { family: 'lessons', metric: 'lessons', icon: '\u270E',
      steps: [
        { n: 1,  code: 'lesson-1',  name: 'First Lesson Done',   blurb: 'You finished your first lesson.' },
        { n: 5,  code: 'lesson-5',  name: 'Five Down',           blurb: 'Five lessons finished.' },
        { n: 10, code: 'lesson-10', name: 'Ten Under the Belt',  blurb: 'Ten lessons finished.' },
        { n: 15, code: 'lesson-15', name: 'Fifteen Deep',        blurb: 'Fifteen lessons finished.' },
        { n: 20, code: 'lesson-20', name: 'Twenty Strong',       blurb: 'Twenty lessons finished.' },
        { n: 25, code: 'lesson-25', name: 'Twenty-five and Counting', blurb: 'Twenty-five lessons or more. This is a habit now.' }
      ] },

    { family: 'downloads', metric: 'downloads', icon: '\u2193',
      steps: [
        { n: 1,  code: 'dl-1',  name: 'First Download',   blurb: 'You took your first file from a course folder.' },
        { n: 5,  code: 'dl-5',  name: 'Building a Shelf', blurb: 'Five files downloaded.' },
        { n: 10, code: 'dl-10', name: 'Well Stocked',     blurb: 'Ten files downloaded.' },
        { n: 15, code: 'dl-15', name: 'Serious Collector', blurb: 'Fifteen files downloaded.' },
        { n: 25, code: 'dl-25', name: 'The Whole Library', blurb: 'Twenty-five files or more.' }
      ] },

    { family: 'mocks', metric: 'mocks', icon: '\u25F7',
      steps: [
        { n: 1, code: 'mock-1', name: 'First Mock',      blurb: 'You sat your first full mock paper.' },
        { n: 2, code: 'mock-2', name: 'Second Mock',     blurb: 'Two mock papers done.' },
        { n: 3, code: 'mock-3', name: 'Third Mock',      blurb: 'Three mock papers done.' },
        { n: 4, code: 'mock-4', name: 'Fourth Mock',     blurb: 'Four mock papers done.' },
        { n: 5, code: 'mock-5', name: 'Exam Ready',      blurb: 'Five mock papers. You know the paper by heart.' }
      ] },

    /* workshops are not running yet; the ladder is here so that the day they
       are, the badges already exist and nothing has to be renamed */
    { family: 'workshops', metric: 'workshops', icon: '\u25C7', soon: true,
      steps: [
        { n: 1, code: 'ws-1', name: 'First Workshop',  blurb: 'You came to your first workshop.' },
        { n: 3, code: 'ws-3', name: 'Three Workshops', blurb: 'Three workshops attended.' },
        { n: 5, code: 'ws-5', name: 'Workshop Regular', blurb: 'Five workshops attended.' }
      ] }
  ];

  /* course completion gets one badge per course, named after the course */
  function courseBadge(slug, title) {
    return { code: 'course-' + slug, family: 'courses', icon: '\u2605',
             name: title + ' Complete', blurb: 'Every lesson in ' + title + ' finished.' };
  }

  function isMock(key) { return /mock/i.test(key || ''); }

  TT.badges = {

    LADDERS: LADDERS,

    /* everything a learner has done, counted */
    async counts(userId) {
      var out = { lessons: 0, downloads: 0, mocks: 0, workshops: 0,
                  byCourse: {}, done: {} };
      if (!TT.auth || !TT.auth.configured) return out;
      var c = TT.sb();

      var lc = await c.from('lesson_completions')
        .select('lesson_key, course_slug').eq('user_id', userId);
      if (!lc.error && lc.data) {
        lc.data.forEach(function (row) {
          out.done[row.lesson_key] = true;
          if (isMock(row.lesson_key)) out.mocks++;
          else out.lessons++;
          var slug = row.course_slug;
          if (slug) out.byCourse[slug] = (out.byCourse[slug] || 0) + 1;
        });
      }

      var dl = await c.from('download_log').select('id').eq('user_id', userId);
      if (!dl.error && dl.data) out.downloads = dl.data.length;

      return out;
    },

    /* which badges those counts earn, in display order */
    earned(counts) {
      var list = [];

      LADDERS.forEach(function (lad) {
        if (lad.soon) return;
        var have = counts[lad.metric] || 0;
        lad.steps.forEach(function (st) {
          list.push({
            code: st.code, name: st.name, blurb: st.blurb, family: lad.family,
            icon: lad.icon, need: st.n, have: have, got: have >= st.n
          });
        });
      });

      /* one per course, when every lesson in it is done */
      (window.TT.COURSES || []).forEach(function (course) {
        var all = (window.TT.CATALOG || []).filter(function (l) {
          return l.course === course.slug && !isMock(l.key);
        });
        if (!all.length) return;
        var done = all.filter(function (l) { return counts.done[l.key]; }).length;
        var b = courseBadge(course.slug, course.title);
        list.push({
          code: b.code, name: b.name, blurb: b.blurb, family: 'courses',
          icon: b.icon, need: all.length, have: done, got: done >= all.length
        });
      });

      return list;
    },

    /* write down the first time each badge is earned, quietly */
    async record(userId, list) {
      if (!TT.auth || !TT.auth.configured) return {};
      var c = TT.sb();
      var known = {};
      var got = await c.from('badges').select('code, earned_at').eq('user_id', userId);
      if (!got.error && got.data) got.data.forEach(function (r) { known[r.code] = r.earned_at; });

      var fresh = list.filter(function (b) { return b.got && !known[b.code]; });
      if (fresh.length) {
        var rows = fresh.map(function (b) { return { user_id: userId, code: b.code }; });
        var put = await c.from('badges').insert(rows);
        if (!put.error) fresh.forEach(function (b) { known[b.code] = new Date().toISOString(); });
      }
      return known;
    },

    /* the whole picture for one learner, ready to paint */
    async forUser(userId) {
      var counts = await this.counts(userId);
      var list = this.earned(counts);
      var when = await this.record(userId, list);
      list.forEach(function (b) { b.earned_at = when[b.code] || null; });
      return { counts: counts, badges: list,
               total: list.filter(function (b) { return b.got; }).length };
    },

    /* ------------------------------------------------- marking a lesson */
    async markDone(userId, lessonKey, courseSlug) {
      var c = TT.sb();
      var r = await c.from('lesson_completions')
        .upsert({ user_id: userId, lesson_key: lessonKey, course_slug: courseSlug || null },
                { onConflict: 'user_id,lesson_key' });
      if (r.error) throw r.error;
      return true;
    },

    async markUndone(userId, lessonKey) {
      var c = TT.sb();
      var r = await c.from('lesson_completions').delete()
        .eq('user_id', userId).eq('lesson_key', lessonKey);
      if (r.error) throw r.error;
      return true;
    },

    async isDone(userId, lessonKey) {
      var c = TT.sb();
      var r = await c.from('lesson_completions').select('lesson_key')
        .eq('user_id', userId).eq('lesson_key', lessonKey);
      return !r.error && r.data && r.data.length > 0;
    },

    /* ------------------------------------------------------- downloads */
    async noteDownload(userId, courseSlug, item) {
      try {
        await TT.sb().from('download_log')
          .insert({ user_id: userId, course_slug: courseSlug || null, item: item || '' });
      } catch (e) { /* a badge is never worth breaking a download over */ }
    }
  };
})();
