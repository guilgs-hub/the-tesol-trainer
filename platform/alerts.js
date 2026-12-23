/* What is new for a learner, shown the moment they arrive.

   Two things count as news: a lesson the teacher has just opened for them,
   and a message in their inbox they have not read. Both appear in a small
   panel under a bell in the top bar, the same shape as the account menu, so
   nothing is hidden behind a page they might not visit.

   Lessons have no "seen" column of their own, so the browser keeps a note of
   which ones it has already shown. A message is marked read in the database,
   because the teacher should be able to see that it arrived. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};

  var SEEN = 'tt:seenLessons';
  var state = { lessons: [], messages: [], ready: false };

  function seen() {
    try { return JSON.parse(localStorage.getItem(SEEN) || '[]'); }
    catch (e) { return []; }
  }
  function remember(keys) {
    try { localStorage.setItem(SEEN, JSON.stringify(keys)); } catch (e) {}
  }

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g,
    function (c) { return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]; }); };

  async function gather(profile) {
    if (!TT.auth || !TT.auth.configured) return state;
    if (!profile || profile.role === 'teacher') return state;

    var s = null;
    try { s = await TT.auth.session(); } catch (e) {}
    if (!s) return state;

    /* lessons opened since this browser last looked */
    try {
      var r = await TT.sb().from('assignments')
        .select('lesson_key, assigned_at').eq('user_id', s.user.id);
      if (!r.error) {
        var all = (r.data || []).map(function (a) { return a.lesson_key; });
        var old = seen();
        var titles = {};
        (TT.CATALOG || []).forEach(function (l) { titles[l.key] = l; });
        state.lessons = all.filter(function (k) { return old.indexOf(k) < 0; })
          .map(function (k) {
            return { key: k, title: (titles[k] && titles[k].title) || k,
                     href: titles[k] && titles[k].href };
          });
        state.all = all;
        /* the very first visit is not news: everything is already theirs */
        if (!old.length && all.length) { remember(all); state.lessons = []; }
      }
    } catch (e) {}

    /* messages not yet read */
    try {
      var m = await TT.sb().from('messages')
        .select('id, body, lesson_key, created_at')
        .eq('to_id', s.user.id).is('read_at', null)
        .order('created_at', { ascending: false });
      if (!m.error) state.messages = m.data || [];
    } catch (e) {}

    state.ready = true;
    return state;
  }

  function count() { return state.lessons.length + state.messages.length; }

  function panelHTML() {
    var bits = [];

    if (state.lessons.length) {
      bits.push('<h4>' + (state.lessons.length === 1
        ? 'A new lesson is open to you'
        : state.lessons.length + ' new lessons are open to you') + '</h4>');
      bits.push('<ul>' + state.lessons.map(function (l) {
        return '<li><a href="' + esc(l.href || 'index.html#courses') + '">' +
          esc(l.title) + '</a></li>';
      }).join('') + '</ul>');
    }

    if (state.messages.length) {
      bits.push('<h4>' + state.messages.length + ' message' +
        (state.messages.length === 1 ? '' : 's') + ' from your teacher</h4>');
      bits.push('<ul>' + state.messages.slice(0, 3).map(function (m) {
        var line = String(m.body).split('\n')[0].slice(0, 70);
        return '<li><a href="inbox.html">' + esc(line) +
          (String(m.body).length > 70 ? '\u2026' : '') + '</a></li>';
      }).join('') + '</ul>');
      bits.push('<p class="allm"><a href="inbox.html">Open the inbox</a></p>');
    }

    if (!bits.length) bits.push('<p class="none">Nothing new just now.</p>');
    return bits.join('');
  }

  function css() {
    if (document.getElementById('alerts-css')) return;
    var st = document.createElement('style');
    st.id = 'alerts-css';
    st.textContent = [
      '.bellwrap{position:relative}',
      '.bellwrap .dot{position:absolute;top:3px;right:3px;min-width:16px;height:16px;',
      '  border-radius:999px;background:var(--terracotta,#c2572f);color:#fff;font-size:.64rem;',
      '  font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 4px;',
      '  border:2px solid var(--surface,#fff)}',
      '.bellpanel{position:absolute;top:calc(100% + 10px);right:0;z-index:70;width:290px;',
      '  background:var(--surface,#fff);border:1px solid var(--line,#e6ded3);border-radius:15px;',
      '  padding:15px 17px;box-shadow:0 16px 42px rgba(43,37,32,.17)}',
      '.bellpanel[hidden]{display:none}',
      '.bellpanel h4{font-family:"Zilla Slab",Georgia,serif;font-size:.95rem;margin:0 0 7px}',
      '.bellpanel h4 + ul{margin:0 0 13px}',
      '.bellpanel ul{list-style:none;padding:0;display:grid;gap:5px}',
      '.bellpanel li a{display:block;font-size:.84rem;color:var(--ink,#2b2520);',
      '  text-decoration:none;padding:7px 9px;border-radius:9px;background:var(--mist,#f2ece3)}',
      '.bellpanel li a:hover{background:var(--surface-2,#efe7db);color:var(--rust,#a55321)}',
      '.bellpanel .allm{margin:0;font-size:.8rem}',
      '.bellpanel .allm a{color:var(--rust,#a55321)}',
      '.bellpanel .none{margin:0;font-size:.84rem;color:var(--muted,#7a716b)}'
    ].join('');
    document.head.appendChild(st);
  }

  TT.alerts = {
    /* put the bell in the top bar, left of the search button */
    async mount(profile) {
      if (!profile || profile.role === 'teacher') return;
      var bar = document.querySelector('header.topbar');
      var before = document.getElementById('searchBtn');
      if (!bar || !before || document.getElementById('bellBtn')) return;

      css();
      var wrap = document.createElement('div');
      wrap.className = 'bellwrap';
      wrap.innerHTML =
        '<button class="iconbtn" id="bellBtn" type="button" aria-expanded="false" ' +
          'aria-label="What is new"><span data-i="bell"></span></button>' +
        '<div class="bellpanel" id="bellPanel" hidden></div>';
      bar.insertBefore(wrap, before);
      if (TT.paintIcons) TT.paintIcons(wrap);

      await gather(profile);

      var n = count();
      if (n) {
        var dot = document.createElement('span');
        dot.className = 'dot';
        dot.textContent = n > 9 ? '9+' : String(n);
        wrap.querySelector('#bellBtn').appendChild(dot);
      }

      var btn = document.getElementById('bellBtn');
      var panel = document.getElementById('bellPanel');

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = panel.hidden;
        panel.innerHTML = panelHTML();
        panel.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        if (open && state.all) {
          /* seen now: the badge should not nag on the next page */
          remember(state.all);
          var d = btn.querySelector('.dot');
          if (d) d.remove();
        }
      });

      document.addEventListener('click', function (e) {
        if (!panel.hidden && !panel.contains(e.target)) panel.hidden = true;
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') panel.hidden = true;
      });

      /* a learner who arrives with something new sees it without hunting */
      if (n) setTimeout(function () { btn.click(); }, 700);
    },

    count: count
  };
})();
