/* A live class on any page of the platform: the CAE lessons, the mock, and
   anything added later. The teacher's page is pushed to the learners, and
   whatever a learner types comes back. Pages with their own, finer live
   handling (the General English lesson engine) opt out. */
(function () {
  'use strict';
  if (window.__ttLiveAny || window.TTL_LESSONS) return;
  window.__ttLiveAny = true;

  var KEY = 'tt:live';
  /* the path only: a query string can carry the teacher's own view of a page
     (an answer key, a printable sheet) and must not travel to the learners */
  var here = location.pathname;
  var me = null, mine = null;

  function saved() {
    try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }
  function keep(v) {
    try { v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY); }
    catch (e) {}
  }
  function up() {
    var parts = location.pathname.split('/').filter(Boolean);
    parts.pop();
    return new Array(parts.length + 1).join('../') || './';
  }
  function pageName() {
    return (document.title || here).split('|')[0].split('—')[0].split('–')[0].trim() || here;
  }

  /* ------------------------------------------------------------- the bar */
  function bar(text, button, tone) {
    var el = document.getElementById('ttLive');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ttLive';
      el.className = 'tt-live';
      el.innerHTML = '<span class="dot"></span><span class="txt"></span>' +
                     '<span class="sp"></span><button type="button"></button>';
      var band = document.querySelector('.tt-band');
      if (band && band.parentNode) band.parentNode.insertBefore(el, band.nextSibling);
      else document.body.insertBefore(el, document.body.firstChild);
    }
    el.className = 'tt-live' + (tone ? ' ' + tone : '');
    el.querySelector('.txt').innerHTML = text;
    var b = el.querySelector('button');
    if (button) { b.hidden = false; b.textContent = button; } else { b.hidden = true; }
    b.onclick = bar.action || null;
    return el;
  }

  /* ------------------------------------------------------------- events */
  function onEvent(e) {
    if (e.type === 'page' && mine && mine.role === 'learner') {
      if (e.url && e.url !== here) location.href = up().replace(/\/$/, '') + e.url;
    }
    if (e.type === 'closed') {
      keep(null); mine = null;
      bar.action = null;
      bar('The class has ended.', null, 'done');
    }
  }

  /* --------------------------------------------------- learners' answers */
  var sent = {}, timer = null, pending = {};
  function field(el) {
    return el.id || el.name || el.getAttribute('data-note') || el.getAttribute('aria-label') || '';
  }
  function capture(el) {
    if (!mine || mine.role !== 'learner') return;
    if (!el || !el.tagName) return;
    var t = el.tagName.toLowerCase();
    if (t !== 'input' && t !== 'textarea' && t !== 'select') return;
    if (el.type === 'password' || el.type === 'hidden') return;
    var k = field(el);
    if (!k) return;
    var v = (el.type === 'checkbox' || el.type === 'radio') ? (el.checked ? el.value || 'yes' : '') : el.value;
    if (sent[k] === v) return;
    sent[k] = v; pending[k] = v;
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      var batch = pending; pending = {};
      Object.keys(batch).forEach(function (key) {
        TT.live.answer(pageName(), key, batch[key]);
      });
    }, 700);
  }
  document.addEventListener('input', function (e) { capture(e.target); }, true);
  document.addEventListener('change', function (e) { capture(e.target); }, true);

  /* --------------------------------------------------------- the actions */
  async function start() {
    try {
      var s = await TT.live.host(here, onEvent);
      mine = { id: s.id, role: 'teacher', code: s.join_code };
      keep(mine);
      await TT.live.setPage(here);
      bar.action = stop;
      bar('Class open — learners join with <b>' + s.join_code + '</b>', 'End class', 'on');
      try { window.open(up() + 'live.html?session=' + encodeURIComponent(s.id), '_blank', 'noopener'); } catch (e) {}
    } catch (err) {
      bar('Could not start the class: ' + (err && err.message ? err.message : 'unknown'), 'Try again', 'warn');
    }
  }
  async function join() {
    var code = window.prompt('Class code from your teacher:');
    if (!code) return;
    try {
      var s = await TT.live.join(code.trim(), onEvent);
      mine = { id: s.id, role: 'learner', code: s.join_code };
      keep(mine);
      bar.action = leave;
      bar('You are in the class.', 'Leave', 'on');
      if (s.current_page && s.current_page !== here) {
        location.href = up().replace(/\/$/, '') + s.current_page;
      }
    } catch (err) {
      bar(err && err.message ? err.message : 'Could not join.', 'Try again', 'warn');
    }
  }
  async function stop() {
    if (!window.confirm('End the class? Save the PDF on the other screen first.')) return;
    await TT.live.close();
    keep(null); mine = null;
    idle();
  }
  async function leave() {
    await TT.live.close(true);
    keep(null); mine = null;
    idle();
  }
  function idle() {
    if (me && me.role === 'teacher') {
      bar.action = start;
      bar('Run this page as a live class.', 'Start live class');
    } else {
      bar.action = join;
      bar('Your teacher can give you a code to join.', 'Join a class');
    }
  }

  /* ------------------------------------------------------------- startup */
  async function boot() {
    if (!window.TT || !TT.auth || !TT.auth.configured || !TT.live) return;
    try { me = await TT.auth.profile(); } catch (e) {}
    if (!me) return;

    var s = saved();
    if (s) {
      try {
        var row = await TT.live.resume(s.id, s.role, onEvent);
        mine = s;
        if (s.role === 'teacher') {
          await TT.live.setPage(here);
          bar.action = stop;
          bar('Class open — learners join with <b>' + row.join_code + '</b>', 'End class', 'on');
        } else {
          bar.action = leave;
          bar('You are in the class.', 'Leave', 'on');
        }
        return;
      } catch (e) { keep(null); }
    }
    idle();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
