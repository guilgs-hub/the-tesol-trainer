/* Saves a learner's answers. Falls back to this browser when the platform is
   not connected, so every course still works on its own. */
window.TT = window.TT || {};
(function () {
  'use strict';
  var MEM = 'ttl:';

  function localGet(key, d) {
    try { var v = localStorage.getItem(MEM + key); return v ? JSON.parse(v) : d; } catch (e) { return d; }
  }
  function localSet(key, v) {
    try { localStorage.setItem(MEM + key, JSON.stringify(v)); } catch (e) {}
  }

  var queue = {}, timer = null;

  TT.progress = {
    /* lessonKey is the stable id of a lesson, e.g. 'ge/why-are-we-late' */
    async load(lessonKey) {
      var c = TT.sb && TT.sb();
      if (!c) return localGet(lessonKey, {});
      var s = await TT.auth.session();
      if (!s) return localGet(lessonKey, {});
      var r = await c.from('progress').select('state')
        .eq('user_id', s.user.id).eq('lesson_key', lessonKey).maybeSingle();
      if (r.error || !r.data) return localGet(lessonKey, {});
      return r.data.state || {};
    },

    /* called on every change; writes at most once every two seconds */
    save(lessonKey, state) {
      localSet(lessonKey, state);
      queue[lessonKey] = state;
      if (timer) return;
      timer = setTimeout(async function () {
        timer = null;
        var c = TT.sb && TT.sb(); if (!c) { queue = {}; return; }
        var s = await TT.auth.session(); if (!s) { queue = {}; return; }
        var rows = Object.keys(queue).map(function (k) {
          return { user_id: s.user.id, lesson_key: k, state: queue[k], updated_at: new Date().toISOString() };
        });
        queue = {};
        if (rows.length) await c.from('progress').upsert(rows, { onConflict: 'user_id,lesson_key' });
      }, 2000);
    }
  };
})();
