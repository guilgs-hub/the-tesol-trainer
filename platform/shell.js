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


  /* ------------------------------------------------- the same chrome
     The rail and the top bar are written here and nowhere else, so every
     page in the student area carries exactly the same menu in the same
     order. A page only has to hold an empty <header class="topbar"> and
     an empty <nav class="nav">; this fills both in. */

  var RAIL = [
    { href: 'index.html',          i: 'home',      t: 'Home' },
    { href: 'index.html#courses',  i: 'courses',   t: 'My courses' },
    { href: 'resources.html',      i: 'resources', t: 'Resources' },
    { href: 'badges.html',         i: 'badges',    t: 'Badges' },
    { href: 'notes.html',          i: 'notes',     t: 'Notes' },
    { href: 'inbox.html',          i: 'inbox',     t: 'Inbox' },
    { href: 'students.html',       i: 'students',  t: 'Students', teacher: true },
    { href: 'register.html',       i: 'notes',     t: 'Register', teacher: true },
    { href: 'money.html',          i: 'money',     t: 'Payments', teacher: true },
    { href: 'admin.html',          i: 'admin',     t: 'Admin',    teacher: true },
    { href: 'profile.html',        i: 'profile',   t: 'My profile' },
    { href: '#',                   i: 'live',      t: 'Live class', id: 'navLive' }
  ];

  function here() {
    var bit = (location.pathname || '').split('/').pop();
    return bit && bit !== '' ? bit : 'index.html';
  }

  var WA = 'https://wa.me/5521976418611';

  function railHTML(profile) {
    var page = here();
    var teacher = profile && (profile.role === 'teacher');
    return RAIL.map(function (r) {
      if (r.teacher && !teacher) return '';
      var target = r.href.split('#')[0];
      var on = target === page && !(page === 'index.html' && r.href.indexOf('#') > -1);
      return '<a' + (on ? ' class="on"' : '') + ' href="' + r.href + '"' +
        (r.id ? ' id="' + r.id + '"' : '') + ' data-t="' + r.t + '">' +
        '<span class="ico" data-i="' + r.i + '"></span>' +
        '<span class="lbl">' + r.t + '</span></a>';
    }).join('');
  }

  function barHTML() {
    var home = here() === 'index.html' ? '' : 'index.html';
    return '' +
      '<button class="iconbtn railtog" id="railTog" type="button" ' +
        'aria-label="Show or hide the menu"><span class="bars"><i></i><i></i><i></i></span></button>' +
      '<a class="brandmark" href="index.html"><img src="logo.png" alt="The TESOL Trainer"></a>' +
      '<span class="sp"></span>' +
      '<a class="wabtn" id="waBtn" target="_blank" rel="noopener" href="' + WA + '">' +
        '<span class="wa-ico" data-i="whatsapp" aria-hidden="true"></span>' +
        '<span class="wa-t">WhatsApp the teacher</span></a>' +
      '<button class="iconbtn" id="searchBtn" type="button" aria-label="Search">' +
        '<span class="ic-search" aria-hidden="true"></span></button>' +
      '<button class="iconbtn" id="themeBtn" type="button" aria-label="Light or dark">' +
        '<span class="ic-theme" aria-hidden="true"></span></button>' +
      '<div class="acct">' +
        '<button class="acct-btn" id="acctBtn" type="button" aria-expanded="false" aria-haspopup="true">' +
          '<span id="chip"></span><span class="caret" aria-hidden="true"></span></button>' +
        '<div class="acct-menu" id="acctMenu" hidden>' +
          '<div class="acct-head"><b id="acctName"></b><span id="acctRole"></span></div>' +
          '<a href="profile.html">My account</a>' +
          '<a href="' + home + '#courses" data-close>Courses</a>' +
          '<a href="' + home + '#ongoing" data-close>Ongoing</a>' +
          '<a href="notes.html">Notes</a>' +
          '<a href="badges.html">Badges</a>' +
          '<button type="button" id="signout">Log out</button>' +
        '</div></div>';
  }

  var SEEK = '<div class="seek" id="seek" hidden><div class="seek-box" role="dialog" ' +
    'aria-label="Search"><div class="seek-top"><span class="ic-search" aria-hidden="true"></span>' +
    '<input id="seekIn" type="search" autocomplete="off" ' +
    'placeholder="Search lessons, resources, workshops&hellip;">' +
    '<button class="iconbtn" id="seekX" type="button" aria-label="Close">&times;</button></div>' +
    '<div class="seek-out" id="seekOut"><p class="seek-hint">' +
    'Type a lesson title, a file name or a label.</p></div></div></div>';

  function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); }).join('');
  }


  /* ----------------------------------------------- the Live class link
     It used to be wired up on the home page alone, so from anywhere else
     it went nowhere. It works out the same thing here: the courses this
     person is in that have a page to open, and goes to the first one. */

  async function myOpenCourses(profile) {
    var all = window.TT.COURSES || [];
    if (profile && profile.role === 'teacher') {
      return all.filter(function (c) { return c.href; });
    }
    var slugs = {};
    var viewAs = null;
    try { viewAs = sessionStorage.getItem('tt:viewAs'); } catch (e) {}
    try {
      if (viewAs && viewAs !== 'generic' && TT.students) {
        (await TT.students.enrolments(profile.id)).forEach(function (sl) { slugs[sl] = true; });
      } else if (!viewAs) {
        ((await TT.auth.courses()) || []).forEach(function (c) { if (c) slugs[c.slug] = true; });
      }
    } catch (e) {}
    return all.filter(function (c) { return c.href && slugs[c.slug]; });
  }

  function wireLive(profile) {
    var link = $('navLive');
    if (!link) return;
    link.addEventListener('click', async function (e) {
      e.preventDefault();
      var up = here() === 'index.html' ? '' : '';
      var open = await myOpenCourses(profile);
      if (open.length) { location.href = up + open[0].href; return; }
      location.href = 'index.html#courses';
    });
  }


  /* ----------------------------------------------------- number steppers
     Wraps every number field in a minus / value / plus control. The field
     itself stays exactly where it was, with the same id and the same value,
     so nothing that reads the form has to change. */

  function stepperise(root) {
    (root || document).querySelectorAll('input[type=number]').forEach(function (inp) {
      if (inp.closest('.step')) return;

      var box = document.createElement('div');
      box.className = 'step' + (inp.dataset.sm ? ' sm' : '');
      inp.parentNode.insertBefore(box, inp);

      var less = document.createElement('button');
      less.type = 'button'; less.textContent = '\u2212';
      less.setAttribute('aria-label', 'One less');
      var more = document.createElement('button');
      more.type = 'button'; more.textContent = '+';
      more.setAttribute('aria-label', 'One more');

      box.appendChild(less); box.appendChild(inp); box.appendChild(more);

      var min = inp.min === '' ? null : Number(inp.min);
      var max = inp.max === '' ? null : Number(inp.max);
      var stepBy = Number(inp.step) || 1;

      function limits() {
        var v = inp.value === '' ? null : Number(inp.value);
        less.disabled = v !== null && min !== null && v <= min;
        more.disabled = v !== null && max !== null && v >= max;
      }

      function nudge(by) {
        var v = inp.value === '' ? (min === null ? 0 : min) : Number(inp.value);
        v += by;
        if (min !== null && v < min) v = min;
        if (max !== null && v > max) v = max;
        inp.value = String(v);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
        limits();
      }

      less.addEventListener('click', function () { nudge(-stepBy); });
      more.addEventListener('click', function () { nudge(stepBy); });
      inp.addEventListener('input', limits);
      limits();
    });
  }

  TT.steppers = stepperise;

  function chrome(profile) {
    var bar = document.querySelector('header.topbar');
    if (bar && !bar.hasAttribute('data-plain')) bar.innerHTML = barHTML();

    var nav = document.querySelector('nav.nav');
    if (nav) nav.innerHTML = railHTML(profile);

    if (!$('seek')) {
      var box = document.createElement('div');
      box.innerHTML = SEEK;
      document.body.appendChild(box.firstChild);
    }

    if (profile) {
      var face = profile.avatar_url
        ? '<img src="' + esc(profile.avatar_url) + '" alt="">'
        : '<span class="ph">' + esc(initials(profile.full_name)) + '</span>';
      var role = profile.role === 'teacher' ? 'Teacher'
        : profile.role === 'student_teacher' ? 'Student teacher' : 'English learner';

      var chip = $('chip');
      if (chip) {
        chip.innerHTML = face + '<span>' +
          esc(String(profile.full_name || '').split(' ')[0]) + '</span>';
      }
      var me = $('me');
      if (me) {
        me.innerHTML = face + '<div><b>' + esc(profile.full_name || '') +
          '</b><span>' + role + '</span></div>';
      }
    }

    if (TT.paintIcons) TT.paintIcons(document);
    wireLive(profile);
    stepperise(document);
    if (TT.alerts) TT.alerts.mount(profile);
  }

  TT.shell_chrome = chrome;

  /* ------------------------------------------------------------- wire */
  TT.shell = {
    start: function (profile) {
      railStart();
      chrome(profile);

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

      var so = $('signout');
      if (so && !so.dataset.wired) {
        so.dataset.wired = '1';
        so.addEventListener('click', async function () {
          try { await TT.auth.signOut(); } catch (e) {}
          /* the front page, which shows the public welcome when nobody is
             signed in, rather than straight back to the sign-in form */
          location.href = 'index.html';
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
