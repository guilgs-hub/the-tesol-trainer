/* The student area's chrome: the collapsing rail, light and dark, the
   account menu and the search. Each piece is independent, so a page that
   has only some of these controls still works. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  /* ------------------------------------------------------------- theme */
  var THEME_KEY = 'tt:theme';

  function applyTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    try { localStorage.setItem(THEME_KEY, mode); } catch (e) {}
  }

  TT.theme = {
    /* Light is the site. Dark happens only when somebody asks for it with
       the toggle, never because their computer is set that way. */
    start: function () {
      var saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
      document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
    },
    toggle: function () {
      var now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(now);
      return now;
    }
  };

  /* --------------------------------------------------------- the rail */
  var RAIL_KEY = 'tt:rail';

  function railStart() {
    var tight = false;
    try { tight = localStorage.getItem(RAIL_KEY) === 'tight'; } catch (e) {}
    document.documentElement.classList.toggle('rail-tight', tight);
  }

  function railToggle() {
    var tight = document.documentElement.classList.toggle('rail-tight');
    try { localStorage.setItem(RAIL_KEY, tight ? 'tight' : 'wide'); } catch (e) {}
  }

  /* ------------------------------------------------------ the search */
  /* Lessons come from the catalogue, which is already on the page.
     Resources come from the database, once, the first time the box opens.
     Workshops have their own bucket, ready for when they exist. */
  var pool = null;

  async function buildPool() {
    if (pool) return pool;
    pool = [];

    (window.TT.CATALOG || []).forEach(function (l) {
      pool.push({
        group: 'Lessons', title: l.title, sub: l.level || '',
        where: courseName(l.course), href: l.href, hay: (l.title + ' ' + (l.group || '') + ' ' + (l.level || '')).toLowerCase()
      });
    });

    try {
      if (TT.resources && TT.resources.list) {
        var courses = await TT.resources.courses();
        for (var i = 0; i < courses.length; i++) {
          var items = await TT.resources.list(courses[i].id);
          items.forEach(function (r) {
            pool.push({
              group: 'Resources', title: r.title || r.name || 'file',
              sub: r.label || (r.kind === 'link' ? 'link' : 'file'),
              where: courses[i].title,
              href: 'resources.html?c=' + courses[i].slug,
              hay: ((r.title || '') + ' ' + (r.label || '') + ' ' + (r.name || '')).toLowerCase()
            });
          });
        }
      }
    } catch (e) { /* a learner who can open nothing simply gets no resources */ }

    (window.TT.WORKSHOPS || []).forEach(function (w) {
      pool.push({ group: 'Workshops', title: w.title, sub: w.when || '',
                  where: w.kind || '', href: w.href || '#',
                  hay: (w.title + ' ' + (w.when || '')).toLowerCase() });
    });

    return pool;
  }

  function courseName(slug) {
    var hit = (window.TT.COURSES || []).filter(function (c) { return c.slug === slug; })[0];
    return hit ? hit.title : (slug || '');
  }

  function mark(text, q) {
    if (!q) return esc(text);
    var i = text.toLowerCase().indexOf(q);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) +
           '</mark>' + esc(text.slice(i + q.length));
  }

  async function runSearch(q) {
    var out = $('seekOut');
    q = String(q || '').trim().toLowerCase();
    if (q.length < 2) {
      out.innerHTML = '<p class="seek-hint">Type a lesson title, a file name or a label.</p>';
      return;
    }
    var all = await buildPool();
    var hits = all.filter(function (x) { return x.hay.indexOf(q) > -1; }).slice(0, 40);
    if (!hits.length) {
      out.innerHTML = '<p class="seek-hint">Nothing matches &ldquo;' + esc(q) + '&rdquo;.</p>';
      return;
    }
    var html = '', last = '';
    hits.forEach(function (h) {
      if (h.group !== last) { html += '<div class="seek-g">' + esc(h.group) + '</div>'; last = h.group; }
      html += '<a class="seek-r" href="' + esc(h.href) + '">' +
        '<b>' + mark(h.title, q) + '</b>' +
        (h.sub ? '<span style="font-size:.8rem;color:var(--muted)">' + esc(h.sub) + '</span>' : '') +
        (h.where ? '<small>' + esc(h.where) + '</small>' : '') +
        '</a>';
    });
    out.innerHTML = html;
  }

  function openSeek() {
    var box = $('seek');
    if (!box) return;
    box.hidden = false;
    var i = $('seekIn');
    if (i) { i.value = ''; i.focus(); }
    runSearch('');
  }
  function closeSeek() { if ($('seek')) $('seek').hidden = true; }

  /* ------------------------------------------------------------- wire */
  TT.shell = {
    start: function (profile) {
      railStart();

      var rt = $('railTog');
      if (rt) rt.addEventListener('click', railToggle);

      var tb = $('themeBtn');
      if (tb) tb.addEventListener('click', function () { TT.theme.toggle(); });

      var sb = $('searchBtn');
      if (sb) sb.addEventListener('click', openSeek);

      var sx = $('seekX');
      if (sx) sx.addEventListener('click', closeSeek);

      var si = $('seekIn');
      if (si) {
        var t = null;
        si.addEventListener('input', function () {
          clearTimeout(t);
          t = setTimeout(function () { runSearch(si.value); }, 140);
        });
      }

      var seek = $('seek');
      if (seek) seek.addEventListener('click', function (e) { if (e.target === seek) closeSeek(); });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeSeek(); closeMenu(); }
        if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
          e.preventDefault(); openSeek();
        }
      });

      /* ---- the account menu ---- */
      var ab = $('acctBtn'), am = $('acctMenu');
      if (ab && am) {
        ab.addEventListener('click', function (e) {
          e.stopPropagation();
          var open = am.hidden;
          am.hidden = !open;
          ab.setAttribute('aria-expanded', String(open));
        });
        document.addEventListener('click', function (e) {
          if (!am.hidden && !am.contains(e.target) && e.target !== ab) closeMenu();
        });
        am.querySelectorAll('[data-close]').forEach(function (a) {
          a.addEventListener('click', closeMenu);
        });
      }

      if (profile) {
        var n = $('acctName'), r = $('acctRole');
        if (n) n.textContent = profile.full_name || '';
        if (r) {
          r.textContent = profile.role === 'teacher' ? 'Teacher'
            : profile.role === 'student_teacher' ? 'Student teacher' : 'English learner';
        }
      }
    }
  };

  function closeMenu() {
    var am = $('acctMenu'), ab = $('acctBtn');
    if (am) am.hidden = true;
    if (ab) ab.setAttribute('aria-expanded', 'false');
  }

  /* set the theme before first paint, so nothing flashes white */
  TT.theme.start();
})();
