/* What a learner is allowed to see inside a course.

   Being added to a course opens its resources folder and puts it on the
   learner's home page. It does not open every lesson: the teacher gives
   those out one at a time, week by week, so the shelf fills up as the
   course runs. This file is the one place that decides what is open, and
   every course page asks it before drawing its list.

   A teacher sees everything, always. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};
  var cache = null;

  function viewingAs() {
    try { return sessionStorage.getItem('tt:viewAs'); } catch (e) { return null; }
  }

  TT.assigned = {

    /* Everything the signed-in person may open.
       { all: true }              a teacher, or nobody signed in
       { all: false, keys: {} }   a learner, with the keys they were given */
    async mine(force) {
      if (cache && !force) return cache;

      var open = { all: true, keys: {}, courses: {} };
      if (!TT.auth || !TT.auth.configured) return (cache = open);

      var session = null;
      try { session = await TT.auth.session(); } catch (e) {}
      if (!session || !session.user) return (cache = open);

      var me = null;
      try { me = await TT.auth.profile(); } catch (e) {}

      /* a teacher looking around as a learner should see what that learner
         sees, otherwise the preview would be worthless */
      var as = viewingAs();
      var who = session.user.id;
      if (me && me.role === 'teacher' && (!as || as === 'generic')) return (cache = open);
      if (as && as !== 'generic') who = as;

      open.all = false;
      try {
        var r = await TT.sb().from('assignments').select('lesson_key').eq('user_id', who);
        if (r.error) throw r.error;
        (r.data || []).forEach(function (row) { open.keys[row.lesson_key] = true; });
      } catch (e) {
        /* if the list cannot be read, do not lock a learner out of a course
           they are in: better to show the shelf than to show nothing */
        open.all = true;
        return (cache = open);
      }

      /* how many are open in each course, so a page can say so */
      (TT.CATALOG || []).forEach(function (l) {
        if (open.keys[l.key]) open.courses[l.course] = (open.courses[l.course] || 0) + 1;
      });

      return (cache = open);
    },

    /* may this lesson key be opened? */
    async allows(key) {
      var open = await this.mine();
      return open.all || !!open.keys[key];
    },

    /* the catalogue entry for a page, found by its address. Pages live at
       courses/<course>/<folder>/index.html, or at one address with a hash
       for the lessons that share an engine. */
    entryFor(path, hash) {
      path = String(path == null ? location.pathname : path).replace(/\/+$/, '');
      hash = String(hash == null ? location.hash : hash).replace(/^#/, '');
      var best = null;
      (TT.CATALOG || []).forEach(function (l) {
        var href = l.href.split('#')[0];
        var want = href.replace(/^.*?courses\//, '/courses/').replace(/\/index\.html$/, '');
        if (path.indexOf(want) === -1) return;
        var lh = l.href.split('#')[1] || '';
        if (lh) { if (lh === hash) best = l; }
        else if (!best || want.length > best.__len) { best = l; best.__len = want.length; }
      });
      return best;
    },

    /* the keys a course page holds, filtered down to what is open. Takes a
       list of items and a way of reading each one's key. */
    async filter(items, keyOf) {
      var open = await this.mine();
      if (open.all) return items;
      return items.filter(function (it) {
        var k = keyOf(it);
        return !k || open.keys[k];
      });
    },

    /* what to say when a course has nothing open yet */
    emptyNote: 'Your teacher has not opened any lessons in this course yet. ' +
               'They appear here as the course goes on.',

    forget: function () { cache = null; }
  };
})();
