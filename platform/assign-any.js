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

  function panel() {
    var p = document.getElementById('ttAssign');
    if (p) return p;
    p = document.createElement('div');
    p.id = 'ttAssign';
    p.className = 'tt-assign';
    p.hidden = true;
    p.innerHTML = '<div class="hd"><b></b><button class="x" type="button">&times;</button></div>' +
                  '<div class="who"></div><p class="note"></p>';
    document.body.appendChild(p);
    p.querySelector('.x').onclick = function () { p.hidden = true; };
    return p;
  }

  async function open() {
    var p = panel();
    p.hidden = false;
    p.querySelector('b').textContent = key ? 'Assign “' + key.title + '” to' : 'Assign to';
    var box = p.querySelector('.who');
    box.textContent = 'Loading…';
    try {
      people = await TT.students.list();
      var rows = await TT.students.assignments(null);
      given = {};
      rows.forEach(function (r) {
        if (r.lesson_key === key.key) given[r.user_id] = true;
      });
    } catch (err) {
      box.textContent = err && err.message ? err.message : 'Could not load your learners.';
      return;
    }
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
          if (cb.checked) await TT.students.assign(who.id, key.key);
          else await TT.students.unassign(who.id, key.key);
          p.querySelector('.note').textContent =
            (who.full_name || 'They') + (cb.checked ? ' has it now.' : ' no longer has it.');
        } catch (err) {
          cb.checked = !cb.checked;
          p.querySelector('.note').textContent = err && err.message ? err.message : 'Could not save that.';
        }
        cb.disabled = false;
      };
      box.appendChild(row);
    });
  }

  function button() {
    if (document.getElementById('ttAssignBtn')) return;
    var b = document.createElement('button');
    b.id = 'ttAssignBtn';
    b.type = 'button';
    b.className = 'tt-assign-btn';
    b.textContent = 'Assign to';
    b.onclick = function () {
      var p = panel();
      if (p.hidden) open(); else p.hidden = true;
    };
    var band = document.querySelector('.tt-band');
    if (band) band.insertBefore(b, band.querySelector('.tt-back'));
    else document.body.insertBefore(b, document.body.firstChild);
  }

  async function boot() {
    if (!window.TT || !TT.auth || !TT.auth.configured || !TT.students) return;
    try { me = await TT.auth.profile(); } catch (e) {}
    if (!me || me.role !== 'teacher') return;
    key = lessonKey();
    if (!key) return;
    button();
    window.addEventListener('hashchange', function () {
      key = lessonKey();
      var p = document.getElementById('ttAssign');
      if (p && !p.hidden && key) open();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
