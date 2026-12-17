/* Puts the platform's band on top of a course page, so the courses do not
   look like separate websites. The course keeps its own styling below it. */
(function () {
  'use strict';
  if (window.__ttChrome) return;
  window.__ttChrome = true;

  function depth() {
    /* How far below the site root this page sits. A path ending in a slash
       is a folder, so there is no file name to drop off the end; dropping
       one anyway is what used to send these pages looking for the logo and
       the live-class scripts one folder too high. */
    var path = location.pathname;
    var parts = path.split('/').filter(Boolean);
    if (!/\/$/.test(path) && parts.length) parts.pop();
    return parts.length;
  }
  var up = new Array(depth() + 1).join('../') || './';

  function build() {
    if (document.querySelector('.tt-band')) return;
    var band = document.createElement('div');
    band.className = 'tt-band';
    band.innerHTML =
      '<a class="tt-home" href="' + up + 'index.html">' +
        '<img src="' + up + 'logo.png" alt="The TESOL Trainer">' +
      '</a>' +
      '<span class="tt-sp"></span>' +
      '<span class="tt-actions" id="ttActions"></span>' +
      '<a class="tt-back" href="' + up + 'index.html">All courses</a>';
    document.body.insertBefore(band, document.body.firstChild);
    document.documentElement.classList.add('tt-chromed');
  }

  /* the platform's own scripts, for pages that do not already load them */
  function need(src, test) {
    return new Promise(function (done) {
      if (test()) return done();
      var el = document.createElement('script');
      el.src = up + src;
      el.onload = function () { done(); };
      el.onerror = function () { done(); };
      document.head.appendChild(el);
    });
  }

  async function wire() {
    build();
    await need('platform/vendor/supabase.js', function () { return !!window.supabase; });
    await need('platform/config.js',  function () { return !!window.TT_CONFIG; });
    await need('platform/auth.js',    function () { return !!(window.TT && window.TT.auth); });
    await need('platform/live.js',    function () { return !!(window.TT && window.TT.live); });
    await need('platform/live-any.js', function () { return !!window.__ttLiveAny; });
    await need('platform/courses.js',   function () { return !!(window.TT && window.TT.COURSES); });
    await need('platform/catalog.js',   function () { return !!(window.TT && window.TT.CATALOG); });
    await need('platform/students.js',  function () { return !!(window.TT && window.TT.students); });
    await need('platform/assign-any.js', function () { return !!window.__ttAssign; });
    await teacherGate();
  }

  /* Anything marked data-teacher-only stays hidden unless a teacher is signed
     in. A teacher previewing as a learner (the picker on the profile page)
     counts as a learner, so the preview shows what the learner really sees. */
  async function teacherGate() {
    if (!(window.TT && TT.auth && TT.auth.configured)) return;
    var viewAs = null;
    try { viewAs = sessionStorage.getItem('tt:viewAs'); } catch (e) {}
    if (viewAs) return;
    var me = null;
    try { me = await TT.auth.profile(); } catch (e) {}
    if (me && me.role === 'teacher') document.documentElement.classList.add('tt-teacher');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
})();
