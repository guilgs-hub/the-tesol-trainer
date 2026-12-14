/* "Assign to" from inside the lesson itself. The teacher gets a button in the
   platform band; it opens a short list of learners with a tick each. */
(function () {
  'use strict';
  if (window.__ttAssign) return;
  window.__ttAssign = true;

  var me = null, people = [], given = {}, key = null;

  function up() {
    var parts = location.pathname.split('/').filter(Boolean);
    parts.pop();
    return new Array(parts.length + 1).join('../') || './';
  }

  /* which lesson is this page? the catalogue knows, by its href */
  function lessonKey() {
    if (!window.TT || !TT.CATALOG) return null;
    var path = location.pathname.replace(/\/+$/, '');
    var hash = (location.hash || '').replace(/^#/, '');
    var best = null;
    TT.CATALOG.forEach(function (l) {
      var href = l.href.split('#')[0], lh = l.href.split('#')[1] || '';
      if (path.indexOf(href.replace(/^.*?courses\//, 'courses/')) === -1) return;
      if (lh) { if (lh === hash) best = l; }
      else if (!best) best = l;
    });
    return best;
  }

  /* The block sits just above the lesson's content, never inside it: the
     lesson engines rewrite their own view on every task change, which would
     wipe anything living in there. */
  function anchor() {
    var v = document.getElementById('view');
    if (v && v.parentNode) return { parent: v.parentNode, before: v };
    var m = document.querySelector('main') || document.querySelector('.wrap') || document.body;
    return { parent: m, before: m.firstChild };
  }

  function block() {
    var p = document.getElementById('ttAssign');
    if (p) return p;
    p = document.createElement('div');
    p.id = 'ttAssign';
    p.className = 'tt-assign';
    p.hidden = true;
    p.innerHTML = '<div class="hd"><b class="ttl"></b><button class="x" type="button">&times;</button></div>' +
                  '<div class="who"></div><p class="note"></p>';
    document.body.appendChild(p);
    p.querySelector('.x').onclick = function () { p.hidden = true; };
    return p;
  }

  function trigger() {
    var b = document.getElementById('ttAssignBtn');
    if (b) return b;
    b = document.createElement('button');
    b.id = 'ttAssignBtn';
    b.type = 'button';
    b.className = 'tt-act';
    b.innerHTML = 'Assign to <span class="n"></span>';
    var slot = document.getElementById('ttActions');
    if (slot) slot.appendChild(b);
    else document.body.insertBefore(b, document.body.firstChild);
    b.onclick = function () {
      var p = block();
      p.hidden = !p.hidden;
      if (!p.hidden) fill();
    };
    return b;
  }

  function place() {
    if (key) trigger();
  }

  async function fill() {
    var p = block();
    p.querySelector('.ttl').textContent = key ? 'Assign \u201c' + key.title + '\u201d to' : 'Assign to';
    var box = p.querySelector('.who');
    box.textContent = 'Loading\u2026';
    try {
      people = await TT.students.list();
      var rows = await TT.students.assignments(null);
      given = {};
      rows.forEach(function (r) { if (r.lesson_key === key.key) given[r.user_id] = true; });
    } catch (err) {
      box.textContent = err && err.message ? err.message : 'Could not load your learners.';
      return;
    }
    count();
    box.textContent = '';
    if (!people.length) {
      box.innerHTML = '<p class="note">No learners yet. Add one from the Students page.</p>';
      return;
    }
    people.forEach(function (who) {
      var row = document.createElement('label');
      row.className = 'row';
      row.innerHTML = '<input type="checkbox"><span></span>';
      var cb = row.querySelector('input');
      cb.checked = !!given[who.id];
      row.querySelector('span').textContent = who.full_name || '(no name)';
      cb.onchange = async function () {
        cb.disabled = true;
        try {
          if (cb.checked) { await TT.students.assign(who.id, key.key); given[who.id] = true; }
          else { await TT.students.unassign(who.id, key.key); delete given[who.id]; }
          p.querySelector('.note').textContent =
            (who.full_name || 'They') + (cb.checked ? ' has this lesson now.' : ' no longer has it.');
          count();
        } catch (err) {
          cb.checked = !cb.checked;
          p.querySelector('.note').textContent = err && err.message ? err.message : 'Could not save that.';
        }
        cb.disabled = false;
      };
      box.appendChild(row);
    });
  }

  function count() {
    var b = document.getElementById('ttAssignBtn');
    if (!b) return;
    var n = Object.keys(given).length;
    b.querySelector('.n').textContent = n ? n : '';
    b.classList.toggle('has', !!n);
  }

  function show() {
    trigger();
    var p = document.getElementById('ttAssign');
    if (p) p.querySelector('.ttl').textContent = 'Assign \u201c' + key.title + '\u201d to';
    count();
    if (p && !p.hidden) fill();
  }
  function hide() {
    var b = document.getElementById('ttAssignBtn');
    if (b && b.parentNode) b.parentNode.removeChild(b);
    var p = document.getElementById('ttAssign');
    if (p) p.hidden = true;
  }

  async function boot() {
    if (!window.TT || !TT.auth || !TT.auth.configured || !TT.students) return;
    try { me = await TT.auth.profile(); } catch (e) {}
    if (!me || me.role !== 'teacher') return;
    function sync() {
      key = lessonKey();
      if (key) show(); else hide();
    }
    sync();
    window.addEventListener('hashchange', sync);
    /* the lesson engine redraws around it, so keep the block where it belongs */
    if (window.MutationObserver) {
      new MutationObserver(function () { if (key) place(); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
