/* A live class on any page of the platform: the CAE lessons, the mock, and
   anything added later. The teacher's page is pushed to the learners, and
   whatever a learner types comes back. Pages with their own, finer live
   handling (the General English lesson engine) opt out. */
(function () {
  'use strict';
  if (window.__ttLiveAny) return;
  window.__ttLiveAny = true;
  /* the General English engine mirrors its own fields and drives its own bar;
     here we only add what it does not send: clicks and opened panels */
  var watchOnly = !!window.TTL_LESSONS;

  /* Pages that are the teacher's own: answer keys, scripts, printable sheets.
     A class must never be started from one, because the page the teacher is on
     is the page the learners are sent to. */
  var TEACHER_ONLY = /(^|\/)(key|script|share|print|sheet)\.html$/i;
  var privatePage = TEACHER_ONLY.test(location.pathname) ||
                    /[?&]v=teacher\b/.test(location.search);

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
    return (document.title || here).split('|')[0].split('–')[0].split('–')[0].trim() || here;
  }

  /* ------------------------------------------------------------- the bar */
  function bar(text, button, tone) {
    var el = document.getElementById('ttLive');
    if (!el) {
      el = document.createElement('span');
      el.id = 'ttLive';
      el.className = 'tt-live';
      el.innerHTML = '<span class="dot"></span><span class="txt"></span>' +
                     '<button type="button"></button>';
      var slot = document.getElementById('ttActions');
      if (slot) slot.appendChild(el);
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
    if (e.type === 'status' && e.status && e.status !== 'SUBSCRIBED' && e.status !== 'CLOSED') {
      bar('The class connection is not working (' + e.status + ').', null, 'warn');
      return;
    }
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

  function clean(s) {
    return String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  }
  /* an answer control the lesson engine made, however it is named */
  var ANSWER_ATTRS = ['data-note', 'data-i', 'data-gap', 'data-stem', 'data-q'];
  /* the smallest block that holds one question */
  var ROW = 'li, tr, .qrow, .stem, .dlg, .vrow, .sentrow, .wf, .gapline, .qline, p';
  function answerKey(el) {
    for (var i = 0; i < ANSWER_ATTRS.length; i++) {
      var v = el.getAttribute(ANSWER_ATTRS[i]);
      if (v) return v;
    }
    return '';
  }
  /* the words of the question, with the learner's own typing taken out */
  function rowWords(row) {
    if (!row || !row.cloneNode) return '';
    var copy = row.cloneNode(true);
    var kill = copy.querySelectorAll('input, textarea, select, button, .fb, .sol, .answered-tag');
    for (var i = 0; i < kill.length; i++) {
      if (kill[i].parentNode) kill[i].parentNode.removeChild(kill[i]);
    }
    /* tags become spaces, so "<b>1</b>What" does not read as "1What" */
    return clean(copy.innerHTML.replace(/<[^>]*>/g, ' ')
                               .replace(/&nbsp;/g, ' ')
                               .replace(/&[a-z]+;/g, ' ')).slice(0, 60);
  }

  function label(el) {
    var t = clean(el.getAttribute('aria-label') || el.getAttribute('title'));
    if (t) return t.slice(0, 60);
    if (el.id) {
      var lab = document.querySelector('label[for="' + el.id + '"]');
      if (lab) return clean(lab.textContent).slice(0, 60);
    }
    var wrap = el.closest ? el.closest('label') : null;
    if (wrap) return clean(wrap.textContent).slice(0, 60);
    var row = el.closest ? el.closest(ROW) : null;
    var words = rowWords(row);
    if (words) return words;
    /* no words to show, but it still holds an answer: never drop it.
       A bare engine key (q4, i12) means nothing to a teacher, so say
       which answer it is within the activity instead. */
    var k = answerKey(el);
    if (!k) return el.id || el.name || '';
    if (!/^[a-z]{0,3}\d+$/i.test(k)) return k;
    var sec = el.closest ? el.closest('section.part, section[data-acc], .task, .panel, section') : null;
    if (!sec) return k;
    var boxes = sec.querySelectorAll('input[type=text], textarea');
    if (boxes.length < 2) return 'Answer';
    for (var i = 0; i < boxes.length; i++) if (boxes[i] === el) return 'Answer ' + (i + 1);
    return k;
  }
  function words(el) {
    return (el.textContent || el.value || '').replace(/\s+/g, ' ').trim().slice(0, 70);
  }
  function near(el) {
    /* the activity this control belongs to, for the teacher's Task column */
    var sec = el.closest ? el.closest('section.part, section[data-acc], .task, .panel, section') : null;
    var head = sec && sec.querySelector ? sec.querySelector('h2, h3, h4, legend') : null;
    if (head) return clean(head.textContent).slice(0, 60);
    return pageName();
  }

  function push(taskKey, itemKey, value) {
    var k = taskKey + '|' + itemKey;
    if (sent[k] === value) return;
    sent[k] = value;
    pending[k] = { t: taskKey, i: itemKey, v: value };
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      var batch = pending; pending = {};
      Object.keys(batch).forEach(function (key) {
        TT.live.answer(batch[key].t, batch[key].i, batch[key].v);
      });
    }, 250);                                   /* fast enough to read as it is typed */
  }

  function capture(el) {
    if (!mine || mine.role !== 'learner' || watchOnly) return;
    if (!el || !el.tagName) return;
    var t = el.tagName.toLowerCase();
    if (t !== 'input' && t !== 'textarea' && t !== 'select') return;
    if (el.type === 'password' || el.type === 'hidden') return;
    var k = label(el);
    if (!k) return;
    var v;
    if (el.type === 'checkbox' || el.type === 'radio') {
      v = el.checked ? (el.value && el.value !== 'on' ? el.value : words(el) || 'chosen') : '';
      if (!v) return;
      push(near(el), k, v);
      return;
    }
    if (t === 'select') { v = el.options[el.selectedIndex] ? el.options[el.selectedIndex].text : el.value; }
    else { v = el.value; }
    push(near(el), k, v);
  }

  /* what they click: an option, a True/False, a Check button, a tab */
  function clicked(el) {
    if (!mine || mine.role !== 'learner') return;
    if (!el || !el.closest) return;
    var hit = el.closest('button, [role=button], .opt, .choice, .tf, .tab, [data-task], [data-pick], [data-choose], [data-opt]');
    if (!hit) return;
    if (hit.id === 'ttLive' || hit.closest('#ttLive') || hit.closest('.tt-band')) return;
    var text = words(hit);
    if (!text) return;
    var row = hit.closest(ROW);
    var asked = rowWords(row);
    /* a row that is only the options themselves names no question */
    if (asked && asked.length < 4) asked = '';
    push(near(hit), asked || 'clicked', text);
  }

  /* when they open a tip, a hint or an answer panel */
  function opened(el) {
    if (!mine || mine.role !== 'learner') return;
    var sum = el.querySelector ? el.querySelector('summary') : null;
    var name = sum ? words(sum) : 'panel';
    push(near(el), el.open ? 'opened' : 'closed', name);
  }

  document.addEventListener('input',  function (e) { capture(e.target); }, true);
  document.addEventListener('change', function (e) { capture(e.target); }, true);
  document.addEventListener('click',  function (e) { clicked(e.target); }, true);
  document.addEventListener('toggle', function (e) {
    if (e.target && e.target.tagName && e.target.tagName.toLowerCase() === 'details') opened(e.target);
  }, true);

  /* --------------------------------------------------------- the actions */
  async function start() {
    try {
      var s = await TT.live.host(here, onEvent);
      mine = { id: s.id, role: 'teacher', code: s.join_code };
      keep(mine);
      await TT.live.setPage(here);
      bar.action = stop;
      bar('Code <b>' + s.join_code + '</b>', 'End class', 'on');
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
      bar('In class', 'Leave', 'on');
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
      bar('', 'Start live class');
    } else {
      bar.action = join;
      bar('', 'Join a class');
    }
  }

  /* ------------------------------------------------------------- startup */
  async function boot() {
    if (!window.TT || !TT.auth || !TT.auth.configured || !TT.live) return;
    if (privatePage) return;
    if (watchOnly) {
      /* follow the session the engine started, so clicks still travel */
      var w = saved();
      if (w) { mine = w; }
      return;
    }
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
          bar('Code <b>' + row.join_code + '</b>', 'End class', 'on');
        } else {
          bar.action = leave;
          bar('In class', 'Leave', 'on');
        }
        return;
      } catch (e) { keep(null); }
    }
    idle();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
