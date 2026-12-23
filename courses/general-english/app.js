/* The TESOL Trainer – Lesson Library */
(function () {
  'use strict';

  var ALL_LESSONS = window.TTL_LESSONS || [];
  var LESSONS = ALL_LESSONS;      /* narrowed to what this learner may open */
  var GATE = { all: true, keys: {} };

  /* the catalogue key for one of these lessons */
  function keyOf(l) { return 'ge/' + l.id; }
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('ttl:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('ttl:' + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem('ttl:' + k); } catch (e) {} }
  };

  var state = { level: 'C1', lesson: null, task: 0 };
  var ans = {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
  function fmt(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function tsx(h) {
    return String(h).replace(/<ts t="(\d+)">(.*?)<\/ts>/g, function (_, t, label) { return playCtl(+t, 0, label, 'ts'); });
  }
  function save() {
    if (!state.lesson) return;
    store.set('a:' + state.lesson.id, ans);
    if (window.TT && TT.progress) TT.progress.save(lessonKey(), ans);
    liveSend();
  }

  /* ------------------------------------------------ the live classroom */
  var live = { role: null, on: false, sent: {}, following: false };

  function lessonKey() { return state.lesson ? 'ge/' + state.lesson.id : ''; }
  function platform() {
    return (window.TT && TT.auth && TT.auth.configured && TT.live) ? window.TT : null;
  }

  function liveBar(text, button, tone) {
    var bar = $('#liveBar'); if (!bar) return;
    var slot = document.getElementById('ttActions');
    if (slot && bar.parentNode !== slot) slot.insertBefore(bar, slot.firstChild);
    bar.hidden = false;
    bar.className = 'livebar' + (tone ? ' ' + tone : '');
    $('#liveText').innerHTML = text;
    var b = $('#liveBtn');
    if (button) { b.hidden = false; b.textContent = button; } else { b.hidden = true; }
  }
  function liveHide() { var bar = $('#liveBar'); if (bar) bar.hidden = true; }

  /* a learner's answers travel to the teacher as they are typed.
     The lesson keeps each task's answers as one nested object; the
     teacher needs one readable line per answer, under the real task
     title, with a tick or a cross. */

  /* every answer map, and the map that holds its result */
  var ANSMAP = {
    g:     { res: 'r',  fall: function (k) { return 'Gap ' + k; } },
    lt:    { res: 'lr', fall: function (k) { return 'Item ' + k; } },
    stems: { res: 'sr', fall: function (k) { return 'Word ' + k; } },
    forms: { res: 'fr', fall: function (k) { return 'Form ' + k; } },
    sent:  { res: '',   fall: function (k) { return 'Sentence ' + k; } },
    q:     { res: 'qr', fall: function (k) { return 'Question ' + k; } },
    p:     { res: 'r',  field: 'd', fall: function (k) { return 'Slot ' + k; } },
    n:     { res: 'r',  fall: function (k) { return 'Item ' + k; } }
  };

  function taskById(id) {
    var ts = (state.lesson && state.lesson.tasks) || [];
    for (var i = 0; i < ts.length; i++) if (String(ts[i].id) === String(id)) return ts[i];
    return null;
  }
  function findIn(list, k) {
    if (!list || !list.length) return null;
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      if (!x || typeof x !== 'object') continue;
      if (String(x.l) === String(k) || String(x.id) === String(k) ||
          String(x.n) === String(k) || String(i) === String(k)) return x;
    }
    return null;
  }
  function plain(v) {
    return String(v == null ? '' : v).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  }
  function textOf(x, field) {
    if (!x) return '';
    if (field && x[field]) return plain(x[field]).slice(0, 60);
    return plain(x.stem || x.q || x.prompt || x.noun || x.text || x.d || x.w ||
                 x.letter || x.s || x.t || '').slice(0, 60);
  }
  /* the words of the question, so the teacher knows what was asked */
  function itemText(t, k, fall, field) {
    if (!t) return fall;
    var lists = [t.pairs, t.stems, t.forms, t.gaps, t.grams, t.items, t.questions, t.quiz];
    for (var i = 0; i < lists.length; i++) {
      var hit = findIn(lists[i], k);
      if (hit) { var s = textOf(hit, field); if (s) return s; }
    }
    return fall;
  }
  /* a dragged word arrives as its place in the list, not as the word */
  function valText(t, mapKey, v) {
    if (mapKey === 'p' && t && t.pairs && t.pairs[v] && t.pairs[v].w) return t.pairs[v].w;
    return v;
  }
  function markOf(res) {
    if (res === 'ok') return '  \u2713';
    if (res === 'no') return '  \u2717';
    if (res === 'shown') return '  (answer shown)';
    return '';
  }

  function liveRows() {
    var rows = [];
    if (!state.lesson) return rows;
    Object.keys(ans).forEach(function (key) {
      var v = ans[key];
      if (v === null || v === undefined || v === '') return;
      var bits = String(key).split(':');
      var note = bits[0] === 'n';
      var t = taskById(note ? bits[1] : bits[0]);
      var title = (t && t.title) || (note ? bits[1] : bits[0]);

      if (note) {
        rows.push({ t: title, i: bits[2] ? 'Note \u2014 ' + bits[2] : 'Notes', v: plain(v) });
        return;
      }
      /* :rev, :show, :sel, :ord, :r0 and friends are how the page looks,
         not what the learner answered */
      if (bits.length > 1) return;
      if (typeof v !== 'object') { rows.push({ t: title, i: 'Answer', v: plain(v) }); return; }

      Object.keys(ANSMAP).forEach(function (mk) {
        var sub = v[mk];
        if (!sub || typeof sub !== 'object') return;
        var res = (ANSMAP[mk].res && v[ANSMAP[mk].res]) || {};
        Object.keys(sub).forEach(function (k) {
          var a = sub[k];
          if (a === '' || a === null || a === undefined) return;
          var shown = plain(valText(t, mk, a));
          var asked = itemText(t, k, ANSMAP[mk].fall(k), ANSMAP[mk].field);
          /* a question that merely repeats the answer tells the teacher nothing */
          if (asked.toLowerCase() === shown.toLowerCase()) asked = ANSMAP[mk].fall(k);
          rows.push({ t: title, i: asked, v: shown + markOf(res[k]) });
        });
      });
    });
    return rows;
  }

  function liveSend() {
    if (!live.on || live.role !== 'learner') return;
    liveRows().forEach(function (row) {
      var k = row.t + '|' + row.i;
      if (live.sent[k] === row.v) return;
      live.sent[k] = row.v;
      TT.live.answer(row.t, row.i, row.v);
    });
  }

  function liveEvent(e) {
    if (e.type === 'task' && live.role === 'learner') {
      live.following = true;
      goTask(e.index);
      live.following = false;
    }
    if (e.type === 'closed') {
      live.on = false;
      liveBar('Class ended', null, 'done');
      renderTask();
    }
  }

  async function liveStart() {
    var P = platform(); if (!P || !state.lesson) return;
    try {
      var s = await P.live.host(lessonKey(), liveEvent);
      live.on = true; live.role = 'teacher';
      try { sessionStorage.setItem('tt:live', JSON.stringify({ id: s.id, role: 'teacher', code: s.join_code })); } catch (e) {}
      liveBar('Code <b>' + esc(s.join_code) + '</b>', 'End class', 'on');
      try { window.open('../../live.html?session=' + encodeURIComponent(s.id), '_blank', 'noopener'); } catch (err) {}
    } catch (err) {
      liveBar('Could not start the class: ' + esc(err && err.message ? err.message : 'unknown'), 'Try again', 'warn');
    }
  }

  async function liveJoin() {
    var P = platform(); if (!P) return;
    var code = window.prompt('Class code from your teacher:');
    if (!code) return;
    try {
      await P.live.join(code.trim(), liveEvent);
      live.on = true; live.role = 'learner'; live.sent = {};
      try { sessionStorage.setItem('tt:live', JSON.stringify({ id: (P.live.session || {}).id, role: 'learner', code: code.trim() })); } catch (e) {}
      liveBar('In class', 'Leave', 'on');
      renderTask();
      liveSend();
    } catch (err) {
      liveBar(esc(err && err.message ? err.message : 'Could not join.'), 'Try again', 'warn');
    }
  }

  async function liveStop() {
    var P = platform(); if (!P) return;
    if (live.role === 'teacher') {
      if (!window.confirm('End the class? Save the PDF on the other screen first.')) return;
      await P.live.close();
    } else {
      await P.live.close(true);
    }
    live.on = false;
    try { sessionStorage.removeItem('tt:live'); } catch (e) {}
    liveSetup();
    renderTask();
  }

  async function liveSetup() {
    var P = platform();
    if (!P || !state.lesson) { liveHide(); return; }
    var profile = null;
    try { profile = await P.auth.profile(); } catch (e) {}
    if (!profile) { liveHide(); return; }
    live.role = profile.role === 'teacher' ? 'teacher' : 'learner';
    if (live.on) return;
    liveBar(live.role === 'teacher'
      ? ''
      : '',
      live.role === 'teacher' ? 'Start live class' : 'Join a class');
  }

  /* answers saved to the account, when there is one */
  async function loadProgress() {
    var P = platform(); if (!P || !P.progress || !state.lesson) return;
    try {
      var saved = await P.progress.load(lessonKey());
      if (saved && Object.keys(saved).length) { ans = saved; renderTask(); }
    } catch (e) {}
  }
  function abs(p) { try { return new URL(p, location.href).href; } catch (e) { return p; } }
  /* a standalone build inlines its assets and sets these */
  function logoURL() { return window.TTL_LOGO || abs('logo.png'); }
  function sheetStyles() {
    var inline = document.querySelector('style[data-ttl]');
    return inline ? '<style>' + inline.textContent + '</style>'
                  : '<link rel="stylesheet" href="' + esc(abs('styles.css')) + '">';
  }

  function allTasks() {
    var out = [];
    (state.lesson ? state.lesson.tasks : []).forEach(function (t) {
      out.push(t);
      if (t.children) t.children.forEach(function (c) { out.push(c); });
    });
    return out;
  }
  function findTask(id) { return allTasks().filter(function (t) { return t.id === id; })[0]; }
  function levelsOf(l) { return l.levels || [l.level]; }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }

  /* ------------------------------------------------------------- video */
  /* Claude artifacts are served with frame-src 'self', so no third-party
     player can be framed in the page. Inside the artifact the player opens
     in its own window; the same file served anywhere else embeds it.      */
  function canEmbed() {
    return location.protocol === 'file:' ||
      !/(^|\.)claude\.ai$|claudeusercontent\.com$|frame\.localhost$/i.test(location.hostname);
  }
  function embedURL(id, from, to, auto) {
    var u = 'https://www.youtube.com/embed/' + id + '?rel=0&modestbranding=1&playsinline=1';
    if (from) u += '&start=' + from;
    if (to) u += '&end=' + to;
    if (auto) u += '&autoplay=1';
    return u;
  }
  /* Some lessons listen to a recording instead of watching a video. The dock
     is the same shape, with a plain audio element and buttons that cue it. */
  function audioDockHTML(a) {
    /* one recording, or several: tracks win when both are given */
    var tracks = a.tracks || (a.src ? [{ label: a.label || 'Play', src: a.src }] : []);
    if (!tracks.length) {
      return '<div class="dock adock" id="adock">' +
        '<div class="dock-head"><span class="dock-t">Audio</span>' +
          '<span class="dock-sub">recording not loaded yet</span>' +
          '<button class="dock-x" data-dock="a">Hide</button></div>' +
        '<div class="dock-body" id="adockBody"><div class="vnote"><b>' + esc(a.title || 'Lesson recording') +
          '</b><br>' + esc(a.note || 'The recording is not on the site yet.') + '</div></div></div>';
    }
    return '<div class="dock adock" id="adock">' +
      '<div class="dock-head"><span class="dock-t">Audio</span>' +
        '<span class="dock-sub">' + (tracks.length > 1 ? tracks.length + ' recordings' : 'plays in the page') + '</span>' +
        '<button class="dock-x" data-dock="a">Hide</button></div>' +
      '<div class="dock-body" id="adockBody">' +
        (tracks.length > 1
          ? '<div class="segs trackbar">' + tracks.map(function (tr, i) {
              return '<button class="seg' + (i === 0 ? ' on' : '') + '" data-track="' + i + '">' +
                esc(tr.label) + '</button>';
            }).join('') + '</div>'
          : '') +
        '<audio id="lsnAudio" controls preload="none" src="' + esc(tracks[0].src) + '"></audio>' +
        (tracks.length > 1 ? '<p class="dock-note" id="trackNow">' + esc(tracks[0].label) + '</p>' : '') +
        ((a.segments || []).length
          ? '<div class="segs">' + a.segments.map(function (sg) {
              return '<button class="seg" data-aud="' + sg.from + ':' + (sg.to == null ? '' : sg.to) + '">' +
                esc(sg.label) + '</button>';
            }).join('') + '</div>'
          : '') +
      '</div></div>';
  }

  function dockHTML(v) {
    var inline = canEmbed();
    return '<div class="dock" id="dock">' +
      '<div class="dock-head"><span class="dock-t">Video</span>' +
        '<span class="dock-sub">' + (inline ? 'plays in the page' : 'copy a segment link') + '</span>' +
        (inline ? '<a href="' + esc(v.url) + '" target="_blank" rel="noopener">YouTube</a>' : '') +
        '<button class="dock-x" data-dock="1">Hide</button></div>' +
      '<div class="dock-body" id="dockBody">' +
        (inline
          ? '<div class="frame"><iframe id="yt" src="' + embedURL(v.id) + '" title="' + esc(v.title || 'Lesson video') +
            '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'
          : '<div class="vnote"><b>' + esc(v.title || 'Lesson video') + '</b><br>' +
            'This page cannot play the video: a Claude artifact may not embed a player, open a window or open a tab. ' +
            'Copy a segment link below and paste it into another tab, or run the offline copy of this lesson, where the player sits in the page.' +
            '<code>' + esc(v.url) + '</code></div>') +
        '<div class="segs">' + v.segments.map(function (s) {
          return playCtl(s.from, s.to, esc(s.label), 'seg');
        }).join('') + '</div>' +
        '<p class="dock-note">' + (inline
          ? 'Each button cues the player to that part and stops it at the end of the segment.'
          : 'Each button copies a link that opens the player at that point and stops it at the end of the segment.') +
        '</p>' +
      '</div></div>';
  }
  /* only reachable where the player is embedded in the page */
  function play(from, to) {
    var v = state.lesson && state.lesson.video; if (!v) return;
    var f = $('#yt'); if (f) f.src = embedURL(v.id, from, to, 1);
    var body = $('#dockBody'); if (body) body.hidden = false;
    $$('#dock .seg').forEach(function (b) { b.classList.toggle('on', b.dataset.play === from + '-' + to); });
  }
  /* An artifact frame may not open windows with script (no allow-popups),
     so everything that leaves the page is a real link.                      */
  function sheetHref(v) {
    /* a standalone build ships the two documents as files beside it */
    if (window.TTL_SHEETS && window.TTL_SHEETS[v]) return window.TTL_SHEETS[v];
    return 'sheet.html?l=' + encodeURIComponent(state.lesson.id) + '&v=' + v + (v === 'resources' ? '&print=1' : '');
  }
  function link(href, cls, label) {
    return '<a class="' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + label + '</a>';
  }
  /* In an artifact the sandbox allows no new window and no new tab, and a
     link would navigate this frame away, so a segment offers its link to copy. */
  function playCtl(from, to, label, cls) {
    if (canEmbed()) return '<button class="' + cls + '" data-play="' + from + '-' + to + '">' + label + '</button>';
    return '<button class="' + cls + '" data-copy="' + esc(embedURL(state.lesson.video.id, from, to, 1)) +
      '" title="Copy this segment\u2019s link">' + label + '</button>';
  }
  function copyText(text, el) {
    var old = el.innerHTML, tick = el.classList.contains('ts') ? '\u2713' : 'Link copied';
    var done = function () { el.innerHTML = tick; setTimeout(function () { el.innerHTML = old; }, 1400); };
    var manual = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done();
      } catch (e) { el.innerHTML = 'Copy failed'; setTimeout(function () { el.innerHTML = old; }, 1400); }
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, manual); return; }
    } catch (e) {}
    manual();
  }

  /* -------------------------------------------------------- components */
  function collapse(key, title, body, extra) {
    var open = !!ans[key];
    return '<div class="acc"><button class="acc-h" data-rev="' + key + '">' +
      '<span class="ic">' + (open ? '&minus;' : '+') + '</span>' + title +
      (extra ? '<small>' + esc(extra) + '</small>' : '') + '</button>' +
      (open ? '<div class="acc-b">' + body + '</div>' : '') + '</div>';
  }
  function notesBox(t) {
    if (!t.notes && !t.noteLabel) return '';
    var k = 'n:' + t.id;
    return '<label class="nlabel" for="' + k + '">' + esc(t.noteLabel || 'My Notes') + '</label>' +
      '<textarea id="' + k + '" data-note="' + k + '" placeholder="' +
      esc(t.placeholder || 'Type here. Your notes stay in this browser.') + '">' + esc(ans[k] || '') + '</textarea>';
  }
  function mirrorBox(id) {
    var src = findTask(id); if (!src) return '';
    var txt = ans['n:' + id] || '';
    return '<div class="mirror"><div class="mirror-h">' + esc(src.noteLabel || 'My Notes') + ' from task ' + src.num + '</div>' +
      (txt.trim()
        ? '<div class="mirror-b">' + nl2br(txt) + '</div>'
        : '<div class="mirror-b empty-n">Nothing written in task ' + src.num + ' yet. Whatever is typed there shows up here.</div>') +
      '</div>';
  }
  function followNote(t) { return t.follow ? '<div class="note"><b>Next:</b> ' + t.follow + '</div>' : ''; }
  function bank(words, key) {
    if (!words || !words.length) return '';
    var sel = ans[key + ':def'];
    var chips = words.map(function (w, i) {
      return '<button class="wb' + (sel === i ? ' on' : '') + '" data-def="' + key + ':' + i + '">' +
        esc(typeof w === 'string' ? w : w.w) + '</button>';
    }).join('');
    var e = (sel != null && words[sel] && typeof words[sel] !== 'string') ? words[sel] : null;
    return '<div class="wbank">' + chips + '</div>' +
      (e ? '<div class="wb-def"><b>' + esc(e.w) + '</b>' + (e.ipa ? ' <span class="ipa">' + esc(e.ipa) + '</span>' : '') +
        ' &ndash; ' + esc(e.d) + '</div>' : '');
  }

  /* A Check button also reveals. An empty answer, or the same wrong answer
     checked twice, shows the correct one, marked as "answer shown".          */
  function mark(prev, value, correct, single) {
    if (!String(value == null ? '' : value).trim()) {
      /* one line's own Check reveals at once; a whole-section Check waits for
         a second press, so one answer cannot empty the rest of the task.   */
      return (single || prev === 'blank' || prev === 'no') ? 'shown' : 'blank';
    }
    if (prev === 'no') return 'shown';
    return correct ? 'ok' : 'no';
  }
  function locked(res) { return res === 'ok' || res === 'shown'; }
  function resClass(res) { return res === 'ok' ? ' yes' : (res === 'shown' ? ' shown' : (res === 'no' ? ' no' : '')); }
  function resChip(res) {
    return res === 'ok' ? '<span class="chip ok">correct</span>' : '<span class="chip shown">answer shown</span>';
  }
  function retryLine(id) { return ' Choose again, or press Check again to see the answer.'; }
  function showAllBtn(t) {
    return '<button class="btn ghost" data-showall="' + t.id + '">Correct answers</button>';
  }
  function fillAll(t) {
    if (t.type === 'match') {
      var m = { p: {}, r: {} };
      t.items.forEach(function (it) { m.p[it.l] = it.a; m.r[it.l] = 'shown'; });
      return m;
    }
    if (t.type === 'gapfill') {
      var g = { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
      (t.stems || []).forEach(function (x) { g.stems[x.l] = x.a; g.sr[x.l] = 'shown'; });
      (t.forms || []).forEach(function (x) { g.forms[x.l] = x.a; g.fr[x.l] = 'shown'; });
      (t.sentences || []).forEach(function (q) { g.sent[q.n] = q.a; g.qr[q.n] = 'shown'; });
      return g;
    }
    if (t.type === 'letters') {
      var l = { lt: {}, lr: {}, q: {}, qr: {} };
      t.pairs.forEach(function (pr) {
        l.lt[pr.l] = pr.letter; l.lr[pr.l] = 'shown'; l.q[pr.l] = {}; l.qr[pr.l] = {};
        pr.qs.forEach(function (q, i) { l.q[pr.l][i] = q.a; l.qr[pr.l][i] = 'shown'; });
      });
      return l;
    }
    if (t.type === 'dialogue') {
      var d2 = { g: {}, r: {} };
      t.gaps.forEach(function (x) { d2.g[x.n] = x.a; d2.r[x.n] = 'shown'; });
      return d2;
    }
    if (t.type === 'choose') {
      var c2 = { p: {}, r: {} };
      t.items.forEach(function (x) { c2.p[x.l] = x.a; c2.r[x.l] = 'shown'; });
      return c2;
    }
    if (t.type === 'spidergram') {
      var s2 = { n: {}, r: {}, x: {} };
      t.grams.forEach(function (g) { s2.n[g.id] = g.noun; s2.r[g.id] = 'shown'; });
      return s2;
    }
    return {};
  }

  /* --------------------------------------------------------- task body */
  var BODY = {};

  BODY.overview = function (t) {
    var L = state.lesson;
    return '<h3>Shape of the lesson</h3><ul class="qlist">' + t.stages.map(function (s) {
        return '<li><b>Tasks ' + esc(s[0]) + ' &middot; ' + esc(s[1]) + '</b><br>' + esc(s[2]) + '</li>';
      }).join('') + '</ul>' +
      '<div class="note"><b>In class:</b> ' + (t.inClass ||
        'tasks 3, 4 and the revision mark themselves, and every wrong answer says why it is wrong. ' +
        'Notes and answers stay in this browser until you press Reset.') + '</div>' +
      '<div class="actions"><button class="btn" data-go="1">Start with task 1</button>' +
      link(sheetHref('teacher'), 'btn ghost sm', 'Teacher&rsquo;s Guide') + '</div>';
  };

  BODY.pick = function (t) {
    var sel = ans[t.id];
    var inner = '<ul class="qlist">' + t.starters.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') +
      '</ul>' + notesBox(t);
    return '<div class="picks">' + t.options.map(function (o, i) {
        return '<button class="pick' + (sel === i ? ' on' : '') + '" data-pick="' + t.id + ':' + i + '">' + esc(o) + '</button>';
      }).join('') + '</div>' +
      (sel != null ? '<div style="margin-top:18px">' + collapse(t.id + ':exp', esc(t.after), inner) + '</div>' : '') +
      (t.note ? '<div class="note"><b>Push further:</b> ' + esc(t.note) + '</div>' : '');
  };

  BODY.discuss = function (t) {
    return segBar(t) +
      '<ul class="qlist num">' + t.questions.map(function (q) { return '<li><span>' + q + '</span></li>'; }).join('') + '</ul>' +
      bank(t.wordbank, t.id) +
      (t.note ? '<div class="note"><b>Push further:</b> ' + esc(t.note) + '</div>' : '') +
      notesBox(t);
  };

  BODY.findfalse = function (t) {
    var st = ans[t.id] || { clicked: [], last: null, found: false };
    var last = st.last != null ? t.sentences[st.last] : null;
    return segBar(t) +
      '<p class="para">' + t.sentences.map(function (s, i) {
        var cls = st.clicked.indexOf(i) > -1 ? (s.ok ? ' wrong' : ' right') : '';
        return '<span class="sent' + cls + '" role="button" tabindex="0" data-ff="' + t.id + ':' + i + '">' + esc(s.t) + '</span>';
      }).join(' ') + '</p>' +
      (last ? '<div class="fb ' + (last.ok ? 'no' : 'yes') + '"><b>' + (last.ok ? 'Not this one. ' : 'That is the one. ') + '</b>' + esc(last.why) + '</div>' : '') +
      (st.found ? followNote(t) : '') +
      (st.clicked.length ? '<div class="actions"><button class="btn ghost sm" data-clear="' + t.id + '">Clear and try again</button></div>' : '');
  };

  BODY.match = function (t) {
    var st = ans[t.id] || { p: {}, r: {} };
    var byId = {}; t.phrases.forEach(function (p) { byId[p.id] = p; });
    var right = 0, shown = 0;
    var rows = t.items.map(function (it) {
      var chosen = st.p[it.l] || '', res = st.r[it.l];
      if (res === 'ok') right++; else if (res === 'shown') shown++;
      var fb = '';
      if (locked(res)) {
        fb = '<div class="fb ' + (res === 'ok' ? 'yes' : 'shown') + '"><b>' +
          (res === 'ok' ? 'Yes. ' : 'The answer: ') + '</b><span class="w">' + esc(it.word) + '</span> = &ldquo;' +
          esc(byId[it.a].text) + '&rdquo;, from sentence ' + byId[it.a].inSentence + '. It means ' + esc(it.gloss) + '.</div>';
      } else if (res === 'no' && chosen) {
        var ch = byId[chosen];
        fb = '<div class="fb no"><b>Not that one. </b>&ldquo;' + esc(ch.text) + '&rdquo; is the meaning of <span class="w">' +
          esc(ch.defines) + '</span>, and it sits in sentence ' + ch.inSentence + '. <span class="w">' + esc(it.word) +
          '</span> means ' + esc(it.gloss) + '.' + retryLine(t.id) + '</div>';
      }
      return '<div class="mrow' + resClass(res) + '">' +
        '<div class="s"><span class="lt">' + it.l + '</span> ' + it.s + '</div>' +
        '<div class="pick-row"><label for="m' + t.id + it.l + '"><b>' + esc(it.word) + '</b> means</label>' +
        '<select id="m' + t.id + it.l + '" data-mi="' + t.id + ':' + it.l + '"' + (locked(res) ? ' disabled' : '') + '>' +
        '<option value="">choose a phrase&hellip;</option>' +
        t.phrases.map(function (p) {
          return '<option value="' + p.id + '"' + (chosen === p.id ? ' selected' : '') + '>' + esc(p.text) + '</option>';
        }).join('') + '</select><span class="sp"></span>' +
        (locked(res) ? resChip(res) : '<button class="rowcheck" data-rowcheck="' + t.id + ':' + it.l + '">Check</button>') +
        '</div>' + fb + '</div>';
    }).join('');
    return rows +
      '<div class="actions"><button class="btn" data-check="' + t.id + '">Check answers</button>' + showAllBtn(t) +
      '<span class="score">' + right + ' of ' + t.items.length + ' correct' + (shown ? ', ' + shown + ' shown' : '') + '.</span>' +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Start over</button></div>' +
      '<div class="note"><b>Pronunciation:</b> ' + t.ipa.map(function (p) { return esc(p[0]) + ' ' + esc(p[1]); }).join(' &middot; ') + '</div>' +
      followNote(t);
  };

  BODY.reveal = function (t) {
    return segBar(t) + (t.mirror ? mirrorBox(t.mirror) : '') +
      t.items.map(function (it, i) {
        return collapse(t.id + ':r' + i, esc(it.h) +
          (it.ts != null ? playCtl(it.ts, 0, fmt(it.ts), 'ts') : ''),
          tsx(it.t));
      }).join('') + bank(t.wordbank, t.id) + notesBox(t) + followNote(t);
  };

  BODY.statements = function (t) {
    return segBar(t) +
      t.items.map(function (it, i) {
        return collapse(t.id + ':s' + i, String.fromCharCode(65 + i) + '. ' + esc(it.s),
          '<ul>' + it.rev.map(function (r) { return '<li>' + tsx(r) + '</li>'; }).join('') + '</ul>');
      }).join('') +
      '<div class="note"><b>Before you open a panel:</b> say how far you agree, and give one example from your own week.</div>';
  };

  BODY.brainstorm = function (t) {
    var shown = !!ans[t.id + ':rev'];
    return '<label class="nlabel" for="n:' + t.id + '">' + esc(t.prompt) + '</label>' +
      '<textarea id="n:' + t.id + '" data-note="n:' + t.id + '" placeholder="' + esc(t.placeholder) + '">' +
      esc(ans['n:' + t.id] || '') + '</textarea>' + segBar(t) +
      '<div class="actions"><button class="btn' + (shown ? ' ghost' : '') + '" data-rev="' + t.id + ':rev">' +
      (shown ? (t.hideBtn || 'Hide the video&rsquo;s ideas')
             : (t.showBtn || 'Show what the video suggests')) + '</button></div>' +
      (shown ? '<h3>' + esc(t.revealTitle) + '</h3><ul class="qlist">' +
        t.reveal.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') +
      followNote(t);
  };

  BODY.pairwork = function (t) {
    var show = ans[t.id + ':show'] || 'none', keys = Object.keys(t.cards);
    function card(k) {
      var on = show === k || show === 'all';
      return '<div class="pcard' + (on ? '' : ' hide') + '"><h4>' + esc(k) + '</h4><ul>' +
        t.cards[k].map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></div>';
    }
    return '<div class="pbar">' +
      keys.concat(['all']).map(function (k) {
        return '<button class="btn ' + (show === k ? '' : 'ghost ') + 'sm" data-show="' + t.id + ':' + k + '">' +
          (k === 'all' ? 'Show all' : 'Show ' + esc(k)) + '</button>';
      }).join('') +
      '<button class="btn ghost sm" data-show="' + t.id + ':none">Hide all</button></div>' +
      '<div class="pairs' + (keys.length > 2 ? ' four' : '') + '">' + keys.map(card).join('') + '</div>' +
      (t.example ? '<div class="note"><b>Example:</b> ' + esc(t.example) + '</div>' : '') +
      (t.examples ? collapse(t.id + ':ex', 'Example conversation', '<ul class="qlist">' +
        t.examples.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>') : '') +
      (t.wordbank ? '<h3>Words you could use</h3><p class="rubric" style="font-size:.92rem">Click a word to see what it means.</p>' +
        bank(t.wordbank, t.id) : '') + notesBox(t);
  };

  BODY.gapfill = function (t) {
    var st = ans[t.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
    var out = '', sRight = 0, fRight = 0, qRight = 0, shown = 0;

    if (t.stems) {
      var stems = t.stems.map(function (x) {
        var v = st.stems[x.l] || '', res = st.sr[x.l];
        if (res === 'ok') sRight++; else if (res === 'shown') { shown++; }
        return '<div class="stem"><span class="lt">' + x.l + '</span><code>' + esc(x.stem) + '</code>' +
          '<input type="text" data-stem="' + t.id + ':' + x.l + '" value="' + esc(v) + '"' +
          (res ? ' class="' + (res === 'ok' ? 'yes' : (res === 'shown' ? 'shown' : 'no')) + '"' : '') +
          (locked(res) ? ' disabled' : '') + ' placeholder="&hellip;" aria-label="Complete ' + esc(x.stem) + '">' +
          (res === 'shown' ? '<span class="chip shown">shown</span>' : '') + '</div>';
      }).join('');
      out += '<h3>' + esc(t.stemsTitle || 'Complete the words') + '</h3><div class="stems">' + stems + '</div>' +
        '<div class="actions"><button class="btn" data-checkwords="' + t.id + '">Check words</button>' +
        '<span class="score">' + sRight + ' of ' + t.stems.length + ' right.</span></div>';
    }

    if (t.forms) {
      var forms = t.forms.map(function (x) {
        var v = st.forms[x.l] || '', res = st.fr[x.l];
        if (res === 'ok') fRight++;
        var box = '<input type="text" data-form="' + t.id + ':' + x.l + '" value="' + esc(v) + '"' +
          (res ? ' class="' + (res === 'ok' ? 'yes' : (res === 'shown' ? 'shown' : 'no')) + '"' : '') +
          (locked(res) ? ' disabled' : '') + ' placeholder="&hellip;" aria-label="Gap ' + x.l + '">';
        var fb = locked(res)
          ? '<div class="fb ' + (res === 'ok' ? 'yes' : 'shown') + '"><b>' + (res === 'ok' ? 'Yes. ' : 'The answer: ') +
            '</b>' + esc(x.a) + ' &ndash; ' + esc(x.why) + '.</div>'
          : (res === 'no' && v ? '<div class="fb no"><b>Not that form. </b>' + esc(x.hint) +
            ' Try again, or press Check again to see the answer.</div>' : '');
        return '<div class="mrow' + resClass(res) + '">' +
          '<div class="s"><span class="lt">' + x.l + '</span> ' + x.s.replace('{gap}', box) +
          ' <span class="cue">(' + esc(x.cue) + ')</span></div>' +
          '<div class="pick-row"><span class="sp"></span>' +
          (locked(res) ? resChip(res) : '<button class="rowcheck" data-formcheck="' + t.id + ':' + x.l + '">Check</button>') +
          '</div>' + fb + '</div>';
      }).join('');
      out += '<h3>' + esc(t.formsTitle || 'Complete the gaps') + '</h3>' + forms +
        '<div class="actions"><button class="btn" data-checkforms="' + t.id + '">Check answers</button>' +
        '<span class="score">' + fRight + ' of ' + t.forms.length + ' right.</span></div>';
    }

    if (t.sentences) {
      var sents = t.sentences.map(function (q) {
        var chosen = st.sent[q.n] || '', res = st.qr[q.n];
        if (res === 'ok') qRight++;
        var fb = '';
        if (locked(res)) {
          var lead = res === 'ok' ? '<b>Yes. </b>' : '<b>The answer: </b>';
          fb = '<div class="fb ' + (res === 'ok' ? 'yes' : 'shown') + '">' + lead +
            (q.bold ? '&ldquo;' + esc(q.bold) + '&rdquo; is ' + esc(q.why) + ', which is exactly <span class="w">' +
              esc(q.a) + '</span>.' : '<span class="w">' + esc(q.a) + '</span> &ndash; ' + esc(q.why) + '.') + '</div>';
        } else if (res === 'no' && chosen) {
          fb = '<div class="fb no"><b>Not that one. </b><span class="w">' + esc(chosen) + '</span> means ' +
            esc(t.glosses[chosen]) + '.' + (q.bold ? ' The phrase &ldquo;' + esc(q.bold) + '&rdquo; is ' + esc(q.why) + '.' :
            ' ' + esc(q.hint || '')) + retryLine(t.id) + '</div>';
        }
        return '<div class="mrow' + resClass(res) + '">' +
          '<div class="s"><span class="lt">' + q.n + '</span> ' + q.text + '</div>' +
          '<div class="pick-row"><select data-si="' + t.id + ':' + q.n + '"' + (locked(res) ? ' disabled' : '') +
          ' aria-label="Sentence ' + q.n + '"><option value="">choose a word&hellip;</option>' +
          t.words.map(function (wd) {
            return '<option value="' + wd + '"' + (chosen === wd ? ' selected' : '') + '>' + esc(wd) + '</option>';
          }).join('') + '</select><span class="sp"></span>' +
          (locked(res) ? resChip(res) : '<button class="rowcheck" data-rowcheck="' + t.id + ':' + q.n + '">Check</button>') +
          '</div>' + fb + '</div>';
      }).join('');
      out += '<h3>' + esc(t.sentTitle || 'Replace the phrase in bold') + '</h3>' + sents +
        '<div class="actions"><button class="btn" data-check="' + t.id + '">Check answers</button>' +
        '<span class="score">' + qRight + ' of ' + t.sentences.length + ' right.</span></div>';
    }

    return out + '<div class="actions">' + showAllBtn(t) +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Start over</button></div>' +
      bank(t.wordbank, t.id) + notesBox(t) + followNote(t);
  };

  /* ---- missing letter shared by a pair of words, then meaning questions ---- */
  BODY.letters = function (t) {
    var st = ans[t.id] || { lt: {}, lr: {}, q: {}, qr: {} };
    var right = 0;
    var body = t.pairs.map(function (p) {
      var typed = st.lt[p.l] || '', res = st.lr[p.l], open = locked(res);
      if (res === 'ok') right++;
      var sentences = p.words.map(function (wd) {
        var shownWord = open
          ? '<b class="sol' + (res === 'shown' ? ' hint' : '') + '">' + esc(wd.w) + '</b>'
          : '<b>' + esc(wd.before) + '<span class="gapbox">' + (typed && res === 'no' ? esc(typed) : '&nbsp;') +
            '</span>' + esc(wd.after) + '</b>';
        return '<p class="s">' + wd.s.replace('{w}', shownWord) + '</p>';
      }).join('');
      var fb = '';
      if (res === 'ok') {
        fb = '<div class="fb yes"><b>Yes, &ldquo;' + esc(p.letter) + '&rdquo;. </b>' +
          p.words.map(function (wd) { return esc(wd.w); }).join(' and ') + '.</div>';
      } else if (res === 'shown') {
        fb = '<div class="fb shown"><b>The answer: &ldquo;' + esc(p.letter) + '&rdquo;. </b>' +
          p.words.map(function (wd) { return esc(wd.w); }).join(' and ') + '.</div>';
      } else if (res === 'no' && typed) {
        fb = '<div class="fb no"><b>Not that letter. </b>It would give ' +
          p.words.map(function (wd) { return '&ldquo;' + esc(wd.before + typed + wd.after) + '&rdquo;'; }).join(' and ') +
          ', which are not words. One letter has to complete both. Press Check again to see it.</div>';
      }
      var qs = open ? p.qs.map(function (q, i) {
        var chosen = (st.q[p.l] || {})[i] || '', qres = (st.qr[p.l] || {})[i];
        var qfb = locked(qres)
          ? '<div class="fb ' + (qres === 'ok' ? 'yes' : 'shown') + '"><b>' +
            (qres === 'ok' ? 'Yes. ' : 'The answer: ') + '</b>' + esc(q.why) + '</div>'
          : (qres === 'no' && chosen ? '<div class="fb no"><b>Not that one. </b><span class="w">' + esc(chosen) +
             '</span> means ' + esc(t.glosses[chosen]) + '.' + retryLine(t.id) + '</div>' : '');
        return '<div class="mrow' + resClass(qres) + '">' +
          '<div class="s">' + esc(q.q) + '</div><div class="pick-row">' +
          '<select data-lq="' + t.id + ':' + p.l + ':' + i + '"' + (locked(qres) ? ' disabled' : '') +
          ' aria-label="' + esc(q.q) + '"><option value="">choose&hellip;</option>' +
          p.words.map(function (wd) {
            return '<option value="' + wd.w + '"' + (chosen === wd.w ? ' selected' : '') + '>' + esc(wd.w) + '</option>';
          }).join('') + '</select><span class="sp"></span>' +
          (locked(qres) ? resChip(qres)
                        : '<button class="rowcheck" data-lqcheck="' + t.id + ':' + p.l + ':' + i + '">Check</button>') +
          '</div>' + qfb + '</div>';
      }).join('') : '';
      return '<div class="pair' + (res === 'ok' ? ' done' : (res === 'shown' ? ' shown' : '')) + '">' +
        '<div class="pair-h"><span class="lt">' + p.l + '</span> one letter completes both words</div>' + sentences +
        (open ? '' : '<div class="pick-row"><label>Missing letter</label>' +
          '<input type="text" class="letterbox" maxlength="1" data-letter="' + t.id + ':' + p.l + '" value="' +
          esc(typed) + '" aria-label="Missing letter for pair ' + p.l + '">' +
          '<button class="rowcheck" data-lettercheck="' + t.id + ':' + p.l + '">Check</button></div>') +
        fb + qs + '</div>';
    }).join('');
    return segBar(t) + body +
      '<div class="actions">' + showAllBtn(t) +
      '<span class="score">' + right + ' of ' + t.pairs.length + ' pairs solved.</span>' +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Start over</button></div>' + followNote(t);
  };

  /* ---- gapped conversation with audio ---- */
  BODY.dialogue = function (t) {
    var st = ans[t.id] || { g: {}, r: {} };
    var right = 0, shown = 0, wrong = [];
    var byN = {}; t.gaps.forEach(function (g) { byN[g.n] = g; });
    var lines = t.lines.map(function (ln) {
      var text = ln.t.replace(/\{(\d+)\}/g, function (_, n) {
        var g = byN[n], v = st.g[n] || '', res = st.r[n];
        if (locked(res)) return '<b class="sol' + (res === 'shown' ? ' hint' : '') + '">' + esc(g.a) + '</b>';
        return '<input type="text" class="gapin' + (res === 'no' ? ' no' : '') + '" data-gap="' + t.id + ':' + n +
          '" value="' + esc(v) + '" placeholder="(' + n + ')" aria-label="Gap ' + n + '">';
      });
      return '<div class="dlg"><span class="sp' + (ln.sp === 'D' ? ' d' : '') + '">' + esc(ln.sp) + '</span><p>' + text + '</p></div>';
    }).join('');
    var blanks = 0;
    t.gaps.forEach(function (g) {
      if (st.r[g.n] === 'ok') right++;
      else if (st.r[g.n] === 'shown') shown++;
      else if (st.r[g.n] === 'no' && st.g[g.n]) wrong.push(g);
      else if (st.r[g.n] === 'blank') blanks++;
    });
    var fb = (wrong.length || blanks)
      ? '<div class="fb no">' + (wrong.length ? '<b>Not there yet. </b><ul>' + wrong.map(function (g) {
          return '<li>(' + g.n + ') &ldquo;' + esc(st.g[g.n]) + '&rdquo; does not fit. ' + esc(g.hint) + '</li>';
        }).join('') + '</ul>' : '') +
        'Listen again and fill in what is missing, or press Check answers again to have the rest filled in.</div>'
      : '';
    return segBar(t) + '<div class="convo">' + lines + '</div>' + fb +
      '<div class="actions"><button class="btn" data-dlgcheck="' + t.id + '">Check answers</button>' + showAllBtn(t) +
      '<span class="score">' + right + ' of ' + t.gaps.length + ' right' + (shown ? ', ' + shown + ' shown' : '') + '.</span>' +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Start over</button></div>' + followNote(t);
  };

  /* ---- 15 word cards, drawn one at a time ---- */
  BODY.cardgame = function (t) {
    var st = ans[t.id] || { order: null, i: -1, show: false };
    var order = st.order || t.words.map(function (_, i) { return i; });
    var cur = st.i >= 0 && st.i < order.length ? t.words[order[st.i]] : null;
    var face = cur
      ? (st.show ? '<div class="bigcard"><span class="bc-w">' + esc(cur) + '</span></div>'
                 : '<div class="bigcard hidden-card"><span class="bc-h">card ' + (st.i + 1) + ' of ' + order.length +
                   ' &middot; hidden</span></div>')
      : '<div class="bigcard empty"><span class="bc-h">Press Draw a card to start</span></div>';
    return face +
      '<div class="actions">' +
      '<button class="btn" data-draw="' + t.id + '">' + (cur ? 'Next card' : 'Draw a card') + '</button>' +
      (cur ? '<button class="btn ghost" data-flip="' + t.id + '">' + (st.show ? 'Hide the word' : 'Show the word') + '</button>' : '') +
      '<span class="score">' + (st.i + 1) + ' of ' + order.length + ' drawn.</span>' +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Shuffle and start over</button></div>' +
      collapse(t.id + ':ex', 'How it works', '<ul class="qlist">' + t.example.map(function (e) {
        return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>') +
      collapse(t.id + ':all', 'All ' + t.words.length + ' words', bank(t.words.map(function (w) {
        return { w: w, d: t.glosses[w] || '' }; }), t.id)) +
      followNote(t);
  };

  function quizOrder(t) {
    var o = ans[t.id + ':order'];
    if (!o) {
      o = { q: {}, o: {} };
      t.groups.forEach(function (g, gi) {
        o.q[gi] = g.items.map(function (_, i) { return i; });
        g.items.forEach(function (it, qi) { o.o[gi + ':' + qi] = it.o.map(function (_, i) { return i; }); });
      });
    }
    return o;
  }
  function shuffled(a) {
    var x = a.slice();
    for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = x[i]; x[i] = x[j]; x[j] = tmp; }
    return x;
  }
  BODY.quiz = function (t) {
    var st = ans[t.id] || {}, ord = quizOrder(t), total = 0, right = 0, done = 0;
    var html = t.groups.map(function (g, gi) {
      return '<h3>' + esc(g.h) + '</h3>' + ord.q[gi].map(function (qi, pos) {
        var it = g.items[qi], key = gi + ':' + qi, picked = st[key];
        total++;
        if (picked != null) { done++; if (it.o[picked].c) right++; }
        return '<div class="q"><div class="qt"><span class="num">' + (pos + 1) + '</span>' + it.q + '</div>' +
          '<div class="opts">' + ord.o[key].map(function (oi, opos) {
            var o = it.o[oi], cls = '', extra = '';
            if (picked != null) {
              if (o.c) { cls = ' yes'; extra = '<span class="why">' + o.w + '</span>'; }
              else if (oi === picked) { cls = ' no'; extra = '<span class="why">' + o.w + '</span>'; }
              else { cls = ' dim'; }
            }
            return '<button class="opt' + cls + '" data-opt="' + t.id + ':' + key + ':' + oi + '"' +
              (picked != null ? ' disabled' : '') + '><span class="k">' + String.fromCharCode(97 + opos) + '</span>' +
              '<span>' + o.t + extra + '</span></button>';
          }).join('') + '</div></div>';
      }).join('');
    }).join('');
    return html + '<div class="actions"><span class="score">' + right + ' correct out of ' + done +
      ' answered (' + total + ' in total).</span>' +
      '<button class="btn ghost sm" data-shuffle="' + t.id + '">Reset and shuffle</button></div>';
  };

  /* ---- guess the meaning first, then compare with the definitions ---- */
  BODY.guessfirst = function (t) {
    var shown = !!ans[t.id + ':rev'];
    return segBar(t) +
      '<ol class="gfs">' + t.items.map(function (it) {
        return '<li>' + it.s + '</li>';
      }).join('') + '</ol>' +
      '<label class="nlabel" for="n:' + t.id + '">' + esc(t.prompt || 'What I think they mean') + '</label>' +
      '<textarea id="n:' + t.id + '" data-note="n:' + t.id + '" placeholder="' +
        esc(t.placeholder || 'One word per line, with your guess beside it \u2026') + '">' +
        esc(ans['n:' + t.id] || '') + '</textarea>' +
      '<div class="actions"><button class="btn' + (shown ? ' ghost' : '') + '" data-rev="' + t.id + ':rev">' +
        (shown ? 'Hide the definitions' : 'Compare with the definitions') + '</button></div>' +
      (shown
        ? '<table class="rtable gfdefs"><tbody>' + t.items.map(function (it) {
            return '<tr><td><b>' + esc(it.w) + '</b>' + (it.ipa ? '<br><span class="ipa">' + esc(it.ipa) + '</span>' : '') +
              '</td><td>' + esc(it.d) + '</td></tr>';
          }).join('') + '</tbody></table>'
        : '') +
      followNote(t);
  };

  /* ---- drag a word onto its definition (tap works too) ---- */
  function dmOrder(t) {
    /* a stable shuffle, so the bank does not jump about on every redraw */
    var key = t.id + ':ord', have = ans[key];
    if (!have || have.length !== t.pairs.length) {
      have = t.pairs.map(function (_, i) { return i; });
      for (var i = have.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)), tmp = have[i]; have[i] = have[j]; have[j] = tmp;
      }
      ans[key] = have; save();
    }
    return have;
  }

  BODY.dragmatch = function (t) {
    var st = ans[t.id] || { p: {}, r: {} };
    var sel = ans[t.id + ':sel'];
    var placedWords = {};
    Object.keys(st.p).forEach(function (slot) { placedWords[st.p[slot]] = true; });
    var right = 0;
    Object.keys(st.r).forEach(function (k) { if (st.r[k] === 'ok') right++; });

    var bank = dmOrder(t).filter(function (wi) { return !placedWords[wi]; }).map(function (wi) {
      return '<button class="dchip' + (sel === wi ? ' on' : '') + '" draggable="true" data-dw="' + t.id + ':' + wi + '">' +
        esc(t.pairs[wi].w) + '</button>';
    }).join('');

    var rows = t.pairs.map(function (pr, j) {
      var wi = st.p[j], res = st.r[j];
      var slot = wi == null
        ? '<button class="dslot" data-dd="' + t.id + ':' + j + '">drop a word here</button>'
        : '<button class="dslot full' + (res ? (res === 'ok' ? ' yes' : ' no') : '') + '" data-dd="' + t.id + ':' + j + '">' +
          esc(t.pairs[wi].w) + '</button>';
      var fb = res === 'ok'
        ? '<div class="fb yes"><b>Yes. </b>' + esc(pr.why || pr.d) + '</div>'
        : (res === 'no' && wi != null
            ? '<div class="fb no"><b>Not that one. </b><span class="w">' + esc(t.pairs[wi].w) + '</span> means ' +
              esc(t.pairs[wi].d) + '.' + retryLine(t.id) + '</div>'
            : '');
      return '<div class="drow' + (res ? (res === 'ok' ? ' ok' : ' bad') : '') + '">' +
        '<div class="ddef"><span class="lt">' + String.fromCharCode(97 + j) + '</span>' + esc(pr.d) + '</div>' +
        slot + fb + '</div>';
    }).join('');

    return segBar(t) +
      '<div class="dbank" data-dbank="' + t.id + '">' + (bank || '<span class="dim">All placed.</span>') + '</div>' +
      '<p class="rubric dhint">Drag a word onto a definition, or tap the word and then tap the definition. ' +
      'Tap a placed word to send it back.</p>' +
      rows +
      '<div class="actions"><button class="btn" data-dmcheck="' + t.id + '">Check answers</button>' +
      '<span class="score">' + right + ' of ' + t.pairs.length + ' correct.</span>' +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Start over</button></div>' +
      (t.ipa ? '<div class="note"><b>Pronunciation:</b> ' + t.ipa.map(function (x) {
        return esc(x[0]) + ' ' + esc(x[1]); }).join(' &middot; ') + '</div>' : '') +
      followNote(t);
  };

  BODY.vocab = function (t) {
    return '<div class="vgrid">' + t.entries.map(function (e) {
      return '<div class="vcard"><div><span class="w">' + esc(e.w) + '</span>' +
        (e.ipa && e.ipa !== '–' ? '<span class="ipa">' + esc(e.ipa) + '</span>' : '') + '</div>' +
        '<div class="pos">' + esc(e.pos) + '</div><p class="def">' + esc(e.d) + '</p>' +
        '<p class="ex">' + esc(e.ex) + '</p><div class="fam"><b>Word family:</b> ' + esc(e.f) + '</div></div>';
    }).join('') + '</div>';
  };

  /* ---- spidergrams: the noun in the middle, verbs around it ---- */
  BODY.spidergram = function (t) {
    var st = ans[t.id] || { n: {}, r: {}, x: {} };
    var right = 0;
    var grams = t.grams.map(function (g) {
      var v = st.n[g.id] || '', res = st.r[g.id], open = locked(res);
      if (res === 'ok') right++;
      var fb = '';
      if (open) {
        fb = '<div class="fb ' + (res === 'ok' ? 'yes' : 'shown') + '"><b>' +
          (res === 'ok' ? 'Yes. ' : 'The answer: ') + '</b>' + esc(g.noun) + '. ' + esc(g.why) + '</div>';
      } else if (res === 'no' && v) {
        fb = '<div class="fb no"><b>Not that one. </b>' + esc(g.hint) +
          ' Try again, or press Check again to see the answer.</div>';
      }
      return '<div class="gram' + (res === 'ok' ? ' done' : (res === 'shown' ? ' shown' : '')) + '">' +
        '<div class="gram-mid"><span class="art">a</span>' +
        '<input type="text" data-gram="' + t.id + ':' + g.id + '" value="' + esc(open ? g.noun : v) + '"' +
        (open ? ' disabled class="' + (res === 'ok' ? 'yes' : 'shown') + '"' : (res === 'no' ? ' class="no"' : '')) +
        ' placeholder="noun&hellip;" aria-label="Central noun"></div>' +
        '<div class="gram-verbs">' + g.verbs.map(function (vb) {
          return '<span class="vb">' + esc(vb) + '</span>';
        }).join('') +
        '<input type="text" class="vb-add" data-note="n:' + t.id + ':' + g.id + '" value="' +
        esc(ans['n:' + t.id + ':' + g.id] || '') + '" placeholder="one more verb&hellip;" aria-label="One more verb">' +
        '</div>' +
        (open ? '<div class="gram-sug">Also common: <b>' + esc(g.extra) + '</b></div>' : '') +
        (open ? '' : '<div class="pick-row"><span class="sp"></span>' +
          '<button class="rowcheck" data-gramcheck="' + t.id + ':' + g.id + '">Check</button></div>') +
        fb + '</div>';
    }).join('');
    return segBar(t) + '<div class="grams">' + grams + '</div>' +
      '<div class="actions">' + showAllBtn(t) +
      '<span class="score">' + right + ' of ' + t.grams.length + ' nouns right.</span>' +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Start over</button></div>' +
      notesBox(t) + followNote(t);
  };

  /* ---- choose the right word inside the sentence ---- */
  BODY.choose = function (t) {
    var st = ans[t.id] || { p: {}, r: {} };
    var right = 0, shown = 0;
    var rows = t.items.map(function (it) {
      var picked = st.p[it.l] || '', res = st.r[it.l];
      if (res === 'ok') right++; else if (res === 'shown') shown++;
      var chips = it.opts.map(function (o) {
        var cls = '';
        if (locked(res)) cls = o === it.a ? ' yes' : (o === picked ? ' no' : ' dim');
        else if (o === picked) cls = res === 'no' ? ' no' : ' on';
        return '<button class="ochip' + cls + '" data-choose="' + t.id + ':' + it.l + ':' + esc(o) + '"' +
          (locked(res) ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join('');
      var fb = '';
      if (locked(res)) {
        fb = '<div class="fb ' + (res === 'ok' ? 'yes' : 'shown') + '"><b>' +
          (res === 'ok' ? 'Yes. ' : 'The answer: ') + '</b><span class="w">' + esc(it.a) + '</span> &ndash; ' +
          esc(it.why) + '</div>';
      } else if (res === 'no' && picked) {
        fb = '<div class="fb no"><b>Not that one. </b>' + esc(it.wrong[picked] || '') +
          ' Choose again, or press Check again to see the answer.</div>';
      }
      return '<div class="mrow' + resClass(res) + '">' +
        '<div class="s"><span class="lt">' + it.l + '</span> ' + it.s.replace('{opt}', '<span class="ochips">' + chips + '</span>') + '</div>' +
        '<div class="pick-row"><span class="sp"></span>' +
        (locked(res) ? resChip(res) : '<button class="rowcheck" data-choosecheck="' + t.id + ':' + it.l + '">Check</button>') +
        '</div>' + fb + '</div>';
    }).join('');
    return rows +
      '<div class="actions"><button class="btn" data-checkall="' + t.id + '">Check answers</button>' + showAllBtn(t) +
      '<span class="score">' + right + ' of ' + t.items.length + ' correct' + (shown ? ', ' + shown + ' shown' : '') + '.</span>' +
      '<button class="btn ghost sm" data-clear="' + t.id + '">Start over</button></div>' + followNote(t);
  };

  /* ---- write a reply to each line, using each phrase once ---- */
  BODY.respond = function (t) {
    var all = t.items.map(function (it) { return ans['n:' + t.id + ':' + it.l] || ''; }).join(' \n ').toLowerCase();
    var used = t.phrases.map(function (ph) {
      return { w: ph.w, used: new RegExp(ph.re, 'i').test(all) };
    });
    var done = used.filter(function (u) { return u.used; }).length;
    var rows = t.items.map(function (it) {
      var k = 'n:' + t.id + ':' + it.l, val = ans[k] || '';
      var words = val.trim() ? val.trim().split(/\s+/).length : 0;
      return '<div class="resp"><p class="resp-q"><span class="lt">' + it.l + '</span> ' + esc(it.a) + '</p>' +
        '<textarea data-note="' + k + '" placeholder="Your reply, at least ' + t.minWords + ' words&hellip;">' +
        esc(val) + '</textarea>' +
        '<div class="resp-n' + (words >= t.minWords ? ' ok' : '') + '">' + words + ' word' + (words === 1 ? '' : 's') +
        (words >= t.minWords ? ' &#10003;' : ' of ' + t.minWords) + '</div></div>';
    }).join('');
    return '<div class="wbank">' + used.map(function (u) {
        return '<span class="wb' + (u.used ? ' struck' : '') + '">' + esc(u.w) + '</span>';
      }).join('') + '</div>' +
      '<p class="rubric" style="font-size:.9rem;margin:10px 0 18px">' + done + ' of ' + t.phrases.length +
      ' phrases used so far. Each one goes in a different reply.</p>' + rows + followNote(t);
  };

  BODY.group = function (t) {
    var open = ans[t.id + ':open'];
    return t.children.map(function (c) {
      var on = open === c.id;
      return '<div class="acc big' + (on ? ' on' : '') + '">' +
        '<button class="acc-h" data-sec="' + t.id + ':' + c.id + '"><span class="ic">' + (on ? '&minus;' : '+') + '</span>' +
        '<span class="acc-t">' + esc(c.title) + '</span>' + (c.sub ? '<small>' + esc(c.sub) + '</small>' : '') + '</button>' +
        (on ? '<div class="acc-b"><p class="rubric">' + esc(c.rubric) + '</p>' + BODY[c.type](c) + '</div>' : '') +
        '</div>';
    }).join('');
  };

  /* ------------------------------------------------------- resources */
  function resSection(s) {
    if (s.kind === 'vocab') {
      var v = findTask(s.from);
      if (!v) return '';
      return '<table class="rtable"><thead><tr><th>Word</th><th>Meaning</th><th>Example</th></tr></thead><tbody>' +
        v.entries.map(function (e) {
          return '<tr><td>' + esc(e.w) + (e.ipa && e.ipa !== '–' ? '<span class="ipa">' + esc(e.ipa) + '</span>' : '') +
            '</td><td>' + esc(e.d) + '</td><td class="ex">' + esc(e.ex) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    if (s.kind === 'pairs') {
      return '<ul class="plist">' + s.items.map(function (p) {
        return '<li><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>';
      }).join('') + '</ul>';
    }
    return '<ul class="bul qlist">' + s.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }
  BODY.resources = function (t) {
    return '<div class="actions">' + link(sheetHref('resources'), 'btn', 'Download as PDF') +
      '<span class="score">Opens the handout in a new tab and calls up the print dialogue. Choose &ldquo;Save as PDF&rdquo;.</span></div>' +
      t.sections.map(function (s) { return '<h3>' + esc(s.h) + '</h3>' + resSection(s); }).join('');
  };
  /* ------------------------------------------------------------ views */
  function segBar(t) {
    var L = state.lesson;
    if (t.seg == null || !L.video) return '';
    var s = L.video.segments[t.seg];
    return '<div class="actions" style="margin:0 0 18px">' +
      playCtl(s.from, s.to, (canEmbed() ? 'Play ' : 'Copy link \u00b7 ') + esc(s.label), 'btn deep') +
      (canEmbed() ? '<a class="btn ghost sm" href="' + esc(L.video.url) + '?t=' + s.from +
        '" target="_blank" rel="noopener">Open on YouTube</a>' : '') + '</div>';
  }
  function panelWrap(t, body) {
    return '<div class="panel"><h2>' + esc(t.title) + '</h2><p class="rubric">' + esc(t.rubric) + '</p>' +
      (t.lead ? '<div class="lead">' + t.lead + '</div>' : '') + body + '</div>';
  }
  function renderTask() {
    var L = state.lesson, t = L.tasks[state.task];
    document.body.classList.toggle('following', !!(live.on && live.role === 'learner'));
    $('#tabs').innerHTML = L.tasks.map(function (x, i) {
      return '<button class="tab" role="tab" data-task="' + i + '" aria-selected="' + (i === state.task) + '">' +
        '<span class="tab-row"><span class="n">' + x.num + '</span>' + esc(x.label) + '</span>' +
        (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</button>';
    }).join('');
    var on = $('#tabs').querySelector('[aria-selected="true"]');
    if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    var body = BODY[t.type] ? BODY[t.type](t) : '<p>Unknown task type.</p>';
    $('#panel').innerHTML = t.type === 'overview'
      ? '<div class="hero"><div class="eyebrow">' + esc(L.level) + ' &middot; ' + esc(L.time) + '</div><h2>' + esc(t.title) +
        '</h2><p>' + esc(t.rubric) + '</p><div class="hero-meta">' +
        L.tags.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></div>' +
        '<div class="panel">' + body + '</div>'
      : panelWrap(t, body);
    var dk = $('#dock');
    if (dk) dk.hidden = !(t.seg != null || t.type === 'overview');
    var p = $('[data-nav="-1"]'), n = $('[data-nav="1"]');
    if (p) { p.disabled = state.task === 0; p.textContent = state.task ? '← ' + L.tasks[state.task - 1].label : 'Previous'; }
    if (n) { n.disabled = state.task === L.tasks.length - 1; n.textContent = state.task < L.tasks.length - 1 ? L.tasks[state.task + 1].label + ' →' : 'Next'; }
  }
  function renderLesson() {
    var L = state.lesson;
    $('#backBtn').hidden = false;
    $('#teacherBtn').hidden = false;
    $('#teacherBtn').href = sheetHref('teacher');
    $('#libCount').textContent = L.level + ' · ' + L.time;
    $('#view').innerHTML = '<div class="wrap">' +
      (L.video ? dockHTML(L.video) : '') + (L.audio ? audioDockHTML(L.audio) : '') + '<div id="panel"></div>' +
      '<div class="navbtns"><button class="btn ghost" data-nav="-1">Previous</button>' +
      '<button class="btn ghost" data-nav="1">Next</button></div>' +
      '<p class="foot" style="border:0;text-align:left;padding-left:0">' + esc(L.source) +
      ' Converted for classroom use by The TESOL Trainer. ' +
      '<button class="btn ghost sm" data-reset="1" style="margin-left:8px">Reset this lesson</button></p>' +
      '<div id="doneHost"></div></div>';
    renderTask();
    if (window.TT && TT.lessonDone) {
      TT.lessonDone.mount({ host: $('#doneHost'), key: 'ge/' + L.id, slug: 'general-english' });
    }
  }
  function renderLibrary() {
    state.lesson = null;
    if (!live.on) liveHide();
    try {
      if (location.hash) history.replaceState(null, '', location.pathname);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    } catch (e) {}
    $('#backBtn').hidden = true;
    $('#teacherBtn').hidden = true;
    $('#libCount').textContent = LESSONS.length + (LESSONS.length === 1 ? ' lesson' : ' lessons');
    $('#tabs').innerHTML = LEVELS.map(function (lv) {
      var n = LESSONS.filter(function (l) { return levelsOf(l).indexOf(lv) > -1; }).length;
      return '<button class="tab" role="tab" data-lv="' + lv + '" aria-selected="' + (lv === state.level) + '">' +
        lv + '<small>' + (n ? n + (n === 1 ? ' lesson' : ' lessons') : 'empty') + '</small></button>';
    }).join('');
    var list = LESSONS.filter(function (l) { return levelsOf(l).indexOf(state.level) > -1; });
    $('#view').innerHTML = '<div class="wrap"><div class="hero"><div class="eyebrow">Ready-to-use lessons</div>' +
      '<h1>Lesson Library</h1><p>Every lesson runs in the browser: the tasks are split across tabs, the video is cued to the right segment, and the marked tasks explain each wrong answer. Pick a level above.</p></div>' +
      (list.length
        ? '<div class="grid">' + list.map(function (l) {
            return '<button class="lcard" data-open="' + l.id + '"><span class="lv' +
              (String(l.level).length > 2 ? ' sm' : '') + '">' + esc(l.level) + '</span>' +
              '<h3>' + esc(l.title) + (l.subtitle ? ': ' + esc(l.subtitle) : '') + '</h3><p>' + esc(l.blurb) + '</p>' +
              '<div class="tags"><span class="tag">' + esc(l.time) + '</span>' +
              l.tags.map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('') + '</div></button>';
          }).join('') + '</div>'
        : '<div class="empty"><h3>' +
          (GATE.all ? 'Nothing at ' + state.level + ' yet' : 'Nothing open at ' + state.level + ' yet') +
          '</h3><p>' +
          (GATE.all
            ? 'Send me the lesson plan and it will appear in this tab.'
            : esc(TT.assigned ? TT.assigned.emptyNote : '')) +
          '</p></div>') +
      '</div>';
    window.scrollTo(0, 0);
  }
  function openLesson(id) {
    if (!GATE.all && !GATE.keys['ge/' + id]) return notYours();
    if (TT.shareNote) TT.shareNote.start('ge/' + id);

    var L = LESSONS.filter(function (x) { return x.id === id; })[0]; if (!L) return;
    state.lesson = L; state.task = 0;
    ans = store.get('a:' + L.id, {}) || {};
    renderLesson(); window.scrollTo(0, 0);
    try {
      if (location.hash.replace(/^#/, '') !== L.id) history.replaceState(null, '', '#' + L.id);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    } catch (e) {}
    liveSetup(); loadProgress();
  }
  function goTask(i) {
    state.task = i; renderTask();
    if (live.on && live.role === 'teacher') TT.live.setTask(i);
    if (live.on && live.role === 'learner') { live.sent = {}; liveSend(); }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  /* ----------------------------------------------------------- events */
  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'liveBtn') {
      if (live.on) liveStop();
      else if (live.role === 'teacher') liveStart();
      else liveJoin();
      return;
    }
    var el = e.target.closest && e.target.closest('[data-lv],[data-open],[data-task],[data-play],[data-pick],[data-ff],' +
      '[data-check],[data-checkwords],[data-showall],[data-rowcheck],[data-clear],[data-rev],[data-sec],[data-opt],' +
      '[data-show],[data-def],[data-shuffle],[data-nav],[data-reset],[data-go],[data-dock],[data-copy],[data-aud],' +
      '[data-track],' +
      '[data-lettercheck],[data-lqcheck],[data-formcheck],[data-checkforms],[data-dlgcheck],' +
      '[data-gramcheck],[data-choose],[data-choosecheck],[data-checkall],' +
      '[data-draw],[data-flip],[data-dw],[data-dd],[data-dmcheck]');
    if (!el) return;
    var d = el.dataset, L = state.lesson;

    if (d.track != null) {
      var trs = (L.audio && (L.audio.tracks || [])) || [];
      var tr = trs[+d.track];
      var player = document.getElementById('lsnAudio');
      if (tr && player) {
        player.src = tr.src;
        player.load();
        var now = document.getElementById('trackNow');
        if (now) now.textContent = tr.label;
        var bar = document.querySelector('.trackbar');
        if (bar) bar.querySelectorAll('.seg').forEach(function (btn, i) {
          btn.classList.toggle('on', i === +d.track);
        });
      }
      return;
    }

    /* cue the recording to a segment and stop it at the end of that segment */
    if (d.aud) {
      var au = document.getElementById('lsnAudio');
      if (au) {
        var bits = d.aud.split(':'), from = parseFloat(bits[0]) || 0;
        var to = bits[1] === '' ? null : parseFloat(bits[1]);
        if (au._stopAt) { au.removeEventListener('timeupdate', au._stopAt); au._stopAt = null; }
        if (to != null) {
          au._stopAt = function () { if (au.currentTime >= to) { au.pause();
            au.removeEventListener('timeupdate', au._stopAt); au._stopAt = null; } };
          au.addEventListener('timeupdate', au._stopAt);
        }
        au.currentTime = from;
        au.play().catch(function () {});
      }
      return;
    }

    if (d.lv) { state.level = d.lv; renderLibrary(); return; }
    if (d.open) { openLesson(d.open); return; }
    if (d.task != null) {
      if (live.on && live.role === 'learner' && !live.following) return;
      goTask(+d.task); return;
    }
    if (d.nav != null) {
      if (live.on && live.role === 'learner') return;
      var n = state.task + (+d.nav); if (n >= 0 && n < L.tasks.length) goTask(n); return;
    }
    if (d.go != null) { goTask(1); return; }
    if (d.dock != null) {
      var b = $(d.dock === 'a' ? '#adockBody' : '#dockBody');
      if (b) { b.hidden = !b.hidden; el.textContent = b.hidden ? 'Show' : 'Hide'; }
      return;
    }
    if (d.play) { var pr = d.play.split('-'); play(+pr[0], +pr[1]); return; }
    if (d.copy) { copyText(d.copy, el); return; }

    if (d.pick) { var pk = d.pick.split(':'); ans[pk[0]] = +pk[1]; save(); renderTask(); return; }

    if (d.ff) {
      var fp = d.ff.split(':'), ft = findTask(fp[0]), i = +fp[1];
      var st = ans[ft.id] || { clicked: [], last: null, found: false };
      if (st.clicked.indexOf(i) < 0) st.clicked.push(i);
      st.last = i;
      if (!ft.sentences[i].ok) st.found = true;
      ans[ft.id] = st; save(); renderTask(); return;
    }

    if (d.rowcheck) {
      var rc = d.rowcheck.split(':'), rt = findTask(rc[0]), k = rc[1];
      if (rt.type === 'match') {
        var m = ans[rt.id] || { p: {}, r: {} };
        var sel = $('[data-mi="' + rt.id + ':' + k + '"]');
        if (sel) m.p[k] = sel.value;
        var ita = itemByL(rt, k);
        m.r[k] = mark(m.r[k], m.p[k], m.p[k] === ita.a, true);
        if (m.r[k] === 'shown') m.p[k] = ita.a;
        ans[rt.id] = m;
      } else {
        var g = ans[rt.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
        var sl = $('[data-si="' + rt.id + ':' + k + '"]');
        if (sl) g.sent[k] = sl.value;
        var sq = sentByN(rt, k);
        g.qr[k] = mark(g.qr[k], g.sent[k], g.sent[k] === sq.a, true);
        if (g.qr[k] === 'shown') g.sent[k] = sq.a;
        ans[rt.id] = g;
      }
      save(); renderTask(); return;
    }

    if (d.check) {
      var ct = findTask(d.check);
      if (ct.type === 'match') {
        var mm = ans[ct.id] || { p: {}, r: {} };
        $$('[data-mi]').forEach(function (s1) {
          var k1 = s1.dataset.mi.split(':');
          if (k1[0] === ct.id) mm.p[k1[1]] = s1.value;
        });
        ct.items.forEach(function (it) {
          mm.r[it.l] = mark(mm.r[it.l], mm.p[it.l], mm.p[it.l] === it.a);
          if (mm.r[it.l] === 'shown') mm.p[it.l] = it.a;
        });
        ans[ct.id] = mm;
      } else {
        var gg = ans[ct.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
        $$('[data-si]').forEach(function (s2) {
          var k2 = s2.dataset.si.split(':');
          if (k2[0] === ct.id) gg.sent[k2[1]] = s2.value;
        });
        (ct.sentences || []).forEach(function (q) {
          gg.qr[q.n] = mark(gg.qr[q.n], gg.sent[q.n], gg.sent[q.n] === q.a);
          if (gg.qr[q.n] === 'shown') gg.sent[q.n] = q.a;
        });
        ans[ct.id] = gg;
      }
      save(); renderTask(); return;
    }

    if (d.checkwords) {
      var wt = findTask(d.checkwords), gw = ans[wt.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
      $$('[data-stem]').forEach(function (s3) {
        var k3 = s3.dataset.stem.split(':');
        if (k3[0] === wt.id) gw.stems[k3[1]] = s3.value;
      });
      wt.stems.forEach(function (x) {
        var v = norm(gw.stems[x.l]);
        gw.sr[x.l] = mark(gw.sr[x.l], gw.stems[x.l], v === norm(x.a) || norm(x.stem) + v === norm(x.a));
        if (gw.sr[x.l] === 'shown') gw.stems[x.l] = x.a;
      });
      ans[wt.id] = gw; save(); renderTask(); return;
    }

    if (d.formcheck || d.checkforms) {
      var ft = findTask((d.formcheck || d.checkforms).split(':')[0]);
      var fs = ans[ft.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
      $$('[data-form]').forEach(function (i2) {
        var k4 = i2.dataset.form.split(':');
        if (k4[0] === ft.id) fs.forms[k4[1]] = i2.value;
      });
      var only = d.formcheck ? d.formcheck.split(':')[1] : null;
      ft.forms.forEach(function (x) {
        if (only && x.l !== only) return;
        fs.fr[x.l] = mark(fs.fr[x.l], fs.forms[x.l], norm(fs.forms[x.l]) === norm(x.a), !!only);
        if (fs.fr[x.l] === 'shown') fs.forms[x.l] = x.a;
      });
      ans[ft.id] = fs; save(); renderTask(); return;
    }

    if (d.lettercheck) {
      var lc = d.lettercheck.split(':'), lt = findTask(lc[0]), lp = pairByL(lt, lc[1]);
      var ls = ans[lt.id] || { lt: {}, lr: {}, q: {}, qr: {} };
      var box = $('[data-letter="' + lt.id + ':' + lc[1] + '"]');
      if (box) ls.lt[lc[1]] = box.value;
      var got = String(ls.lt[lc[1]] || '').trim().toLowerCase();
      ls.lr[lc[1]] = mark(ls.lr[lc[1]], got, got === lp.letter, true);
      if (ls.lr[lc[1]] === 'shown') ls.lt[lc[1]] = lp.letter;
      ans[lt.id] = ls; save(); renderTask(); return;
    }

    if (d.lqcheck) {
      var qc = d.lqcheck.split(':'), qt = findTask(qc[0]), qp = pairByL(qt, qc[1]), qi = +qc[2];
      var qs2 = ans[qt.id] || { lt: {}, lr: {}, q: {}, qr: {} };
      var selq = $('[data-lq="' + qt.id + ':' + qc[1] + ':' + qi + '"]');
      qs2.q[qc[1]] = qs2.q[qc[1]] || {}; qs2.qr[qc[1]] = qs2.qr[qc[1]] || {};
      if (selq) qs2.q[qc[1]][qi] = selq.value;
      var want = qp.qs[qi].a;
      qs2.qr[qc[1]][qi] = mark(qs2.qr[qc[1]][qi], qs2.q[qc[1]][qi], qs2.q[qc[1]][qi] === want, true);
      if (qs2.qr[qc[1]][qi] === 'shown') qs2.q[qc[1]][qi] = want;
      ans[qt.id] = qs2; save(); renderTask(); return;
    }

    if (d.dlgcheck) {
      var dt = findTask(d.dlgcheck), ds = ans[dt.id] || { g: {}, r: {} };
      $$('[data-gap]').forEach(function (i3) {
        var k5 = i3.dataset.gap.split(':');
        if (k5[0] === dt.id) ds.g[k5[1]] = i3.value;
      });
      dt.gaps.forEach(function (g) {
        var v = norm(ds.g[g.n]);
        var ok = [g.a].concat(g.alt || []).some(function (x) { return norm(x) === v; });
        ds.r[g.n] = mark(ds.r[g.n], ds.g[g.n], ok);
        if (ds.r[g.n] === 'shown') ds.g[g.n] = g.a;
      });
      ans[dt.id] = ds; save(); renderTask(); return;
    }

    if (d.gramcheck) {
      var gc = d.gramcheck.split(':'), gt = findTask(gc[0]), gid = gc[1];
      var gs = ans[gt.id] || { n: {}, r: {}, x: {} };
      var gbox = $('[data-gram="' + gt.id + ':' + gid + '"]');
      if (gbox) gs.n[gid] = gbox.value;
      var gram = gt.grams.filter(function (x) { return x.id === gid; })[0];
      gs.r[gid] = mark(gs.r[gid], gs.n[gid], norm(gs.n[gid]) === norm(gram.noun), true);
      if (gs.r[gid] === 'shown') gs.n[gid] = gram.noun;
      ans[gt.id] = gs; save(); renderTask(); return;
    }

    if (d.choose) {
      var ch = d.choose.split(':'), cht = findTask(ch[0]);
      var chs = ans[cht.id] || { p: {}, r: {} };
      chs.p[ch[1]] = ch[2]; delete chs.r[ch[1]];
      ans[cht.id] = chs; save(); renderTask(); return;
    }

    if (d.choosecheck || d.checkall) {
      var cc = (d.choosecheck || d.checkall).split(':'), cct = findTask(cc[0]);
      var only2 = d.choosecheck ? cc[1] : null;
      var cs2 = ans[cct.id] || { p: {}, r: {} };
      cct.items.forEach(function (it) {
        if (only2 && it.l !== only2) return;
        cs2.r[it.l] = mark(cs2.r[it.l], cs2.p[it.l], cs2.p[it.l] === it.a, !!only2);
        if (cs2.r[it.l] === 'shown') cs2.p[it.l] = it.a;
      });
      ans[cct.id] = cs2; save(); renderTask(); return;
    }

    if (d.showall) {
      var st2 = findTask(d.showall);
      ans[st2.id] = fillAll(st2); save(); renderTask(); return;
    }

    if (d.draw || d.flip) {
      var ct2 = findTask(d.draw || d.flip);
      var cs = ans[ct2.id] || { order: null, i: -1, show: false };
      if (!cs.order) cs.order = shuffled(ct2.words.map(function (_, i4) { return i4; }));
      if (d.draw) { cs.i = Math.min(cs.i + 1, cs.order.length - 1); cs.show = false; }
      else { cs.show = !cs.show; }
      ans[ct2.id] = cs; save(); renderTask(); return;
    }

    if (d.clear) {
      var clt = findTask(d.clear);
      if (clt && clt.type === 'cardgame') {
        ans[d.clear] = { order: shuffled(clt.words.map(function (_, i5) { return i5; })), i: -1, show: false };
      } else { delete ans[d.clear]; }
      save(); renderTask(); return;
    }

    if (d.rev) { ans[d.rev] = !ans[d.rev]; save(); renderTask(); return; }
    if (d.sec) {
      var sp = d.sec.split(':');
      ans[sp[0] + ':open'] = ans[sp[0] + ':open'] === sp[1] ? null : sp[1];
      save(); renderTask(); return;
    }
    if (d.opt) {
      var op = d.opt.split(':'), q2 = ans[op[0]] || {};
      q2[op[1] + ':' + op[2]] = +op[3]; ans[op[0]] = q2; save(); renderTask(); return;
    }
    /* pick a word up, or put a placed one back in the bank */
    if (d.dw) {
      var dwb = d.dw.split(':'), dwId = dwb[0], wi = +dwb[1];
      ans[dwId + ':sel'] = (ans[dwId + ':sel'] === wi) ? null : wi;
      save(); renderTask(); return;
    }

    /* drop the held word into this definition, or empty the slot */
    if (d.dd) {
      var ddb = d.dd.split(':'), ddId = ddb[0], slot = +ddb[1];
      var dSt = ans[ddId] || { p: {}, r: {} };
      var held = ans[ddId + ':sel'];
      if (dSt.p[slot] != null && held == null) {
        delete dSt.p[slot]; delete dSt.r[slot];          /* tap a filled slot to clear it */
      } else if (held != null) {
        Object.keys(dSt.p).forEach(function (k) {        /* a word sits in one place only */
          if (dSt.p[k] === held) { delete dSt.p[k]; delete dSt.r[k]; }
        });
        dSt.p[slot] = held; delete dSt.r[slot];
        ans[ddId + ':sel'] = null;
      }
      ans[ddId] = dSt; save(); renderTask(); return;
    }

    if (d.dmcheck) {
      var dmT = findTask(d.dmcheck), dmSt = ans[d.dmcheck] || { p: {}, r: {} };
      dmT.pairs.forEach(function (_, j) {
        if (dmSt.p[j] == null) return;
        dmSt.r[j] = (dmSt.p[j] === j) ? 'ok' : 'no';
      });
      ans[d.dmcheck] = dmSt; save(); renderTask(); return;
    }

    if (d.show) {
      /* split on the FIRST colon only: a card label may contain one */
      var cut = d.show.indexOf(':');
      ans[d.show.slice(0, cut) + ':show'] = d.show.slice(cut + 1);
      save(); renderTask(); return;
    }
    if (d.def) {
      var df = d.def.split(':'), kk = df[0] + ':def';
      ans[kk] = ans[kk] === +df[1] ? null : +df[1]; save(); renderTask(); return;
    }
    if (d.shuffle) {
      var qt = findTask(d.shuffle), o = { q: {}, o: {} };
      qt.groups.forEach(function (g, gi) {
        o.q[gi] = shuffled(g.items.map(function (_, i2) { return i2; }));
        g.items.forEach(function (it, qi) { o.o[gi + ':' + qi] = shuffled(it.o.map(function (_, i3) { return i3; })); });
      });
      delete ans[qt.id]; ans[qt.id + ':order'] = o; save(); renderTask(); return;
    }
    if (d.reset != null) {
      if (window.confirm('Clear every answer and note in this lesson?')) { ans = {}; store.del('a:' + L.id); renderTask(); }
      return;
    }
  });

  /* native dragging, on top of the tap-to-place that already works everywhere */
  document.addEventListener('dragstart', function (e) {
    var chip = e.target.closest && e.target.closest('[data-dw]');
    if (!chip) return;
    e.dataTransfer.setData('text/plain', chip.dataset.dw);
    e.dataTransfer.effectAllowed = 'move';
    chip.classList.add('dragging');
  });
  document.addEventListener('dragend', function (e) {
    var chip = e.target.closest && e.target.closest('[data-dw]');
    if (chip) chip.classList.remove('dragging');
  });
  document.addEventListener('dragover', function (e) {
    var slot = e.target.closest && e.target.closest('[data-dd]');
    if (!slot) return;
    e.preventDefault();
    slot.classList.add('over');
  });
  document.addEventListener('dragleave', function (e) {
    var slot = e.target.closest && e.target.closest('[data-dd]');
    if (slot) slot.classList.remove('over');
  });
  document.addEventListener('drop', function (e) {
    var slot = e.target.closest && e.target.closest('[data-dd]');
    if (!slot) return;
    e.preventDefault();
    var payload = e.dataTransfer.getData('text/plain') || '';
    var bits = payload.split(':');
    if (bits.length !== 2) return;
    var id = bits[0], wi = +bits[1];
    var slotBits = slot.dataset.dd.split(':');
    if (slotBits[0] !== id) return;                 /* not this task */
    var st = ans[id] || { p: {}, r: {} };
    Object.keys(st.p).forEach(function (k) {
      if (st.p[k] === wi) { delete st.p[k]; delete st.r[k]; }
    });
    st.p[+slotBits[1]] = wi; delete st.r[+slotBits[1]];
    ans[id] = st; ans[id + ':sel'] = null;
    save(); renderTask();
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('sent')) {
      e.preventDefault(); e.target.click();
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target; if (!el.dataset) return;
    if (el.dataset.mi) {
      var a = el.dataset.mi.split(':'), t1 = findTask(a[0]);
      var m = ans[t1.id] || { p: {}, r: {} };
      m.p[a[1]] = el.value; delete m.r[a[1]];
      ans[t1.id] = m; save(); renderTask();
    } else if (el.dataset.si) {
      var b = el.dataset.si.split(':'), t2 = findTask(b[0]);
      var g = ans[t2.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
      g.sent[b[1]] = el.value; delete g.qr[b[1]];
      ans[t2.id] = g; save(); renderTask();
    } else if (el.dataset.stem) {
      var c = el.dataset.stem.split(':'), t3 = findTask(c[0]);
      var h = ans[t3.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
      h.stems[c[1]] = el.value; delete h.sr[c[1]];
      ans[t3.id] = h; save();
    } else if (el.dataset.form) {
      var f = el.dataset.form.split(':'), t4 = findTask(f[0]);
      var fh = ans[t4.id] || { stems: {}, sr: {}, forms: {}, fr: {}, sent: {}, qr: {} };
      fh.forms[f[1]] = el.value; delete fh.fr[f[1]];
      ans[t4.id] = fh; save(); renderTask();
    } else if (el.dataset.gap) {
      var gp = el.dataset.gap.split(':'), t5 = findTask(gp[0]);
      var gh = ans[t5.id] || { g: {}, r: {} };
      gh.g[gp[1]] = el.value; delete gh.r[gp[1]];
      ans[t5.id] = gh; save();
    } else if (el.dataset.letter) {
      var lb = el.dataset.letter.split(':'), t6 = findTask(lb[0]);
      var lh = ans[t6.id] || { lt: {}, lr: {}, q: {}, qr: {} };
      lh.lt[lb[1]] = el.value; delete lh.lr[lb[1]];
      ans[t6.id] = lh; save();
    } else if (el.dataset.lq) {
      var lq = el.dataset.lq.split(':'), t7 = findTask(lq[0]);
      var qh = ans[t7.id] || { lt: {}, lr: {}, q: {}, qr: {} };
      qh.q[lq[1]] = qh.q[lq[1]] || {}; qh.qr[lq[1]] = qh.qr[lq[1]] || {};
      qh.q[lq[1]][lq[2]] = el.value;
      if (qh.qr[lq[1]]) delete qh.qr[lq[1]][lq[2]];
      ans[t7.id] = qh; save(); renderTask();
    }
  });

  var respTimer = null;
  document.addEventListener('input', function (e) {
    var n = e.target.dataset ? e.target.dataset.note : null;
    if (!n) return;
    ans[n] = e.target.value; save();
    /* the written-revision task counts words and ticks off phrases as you type */
    var t = state.lesson ? state.lesson.tasks[state.task] : null;
    if (t && t.type === 'group') {
      var openId = ans[t.id + ':open'];
      var child = (t.children || []).filter(function (c) { return c.id === openId; })[0];
      if (child && child.type === 'respond') {
        clearTimeout(respTimer);
        respTimer = setTimeout(function () {
          var el = e.target, pos = el.selectionStart;
          renderTask();
          var again = $('[data-note="' + n + '"]');
          if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (err) {} }
        }, 600);
      }
    }
  });

  function itemByL(t, l) { return t.items.filter(function (x) { return x.l === l; })[0]; }
  function pairByL(t, l) { return t.pairs.filter(function (x) { return x.l === l; })[0]; }
  function sentByN(t, n) { return t.sentences.filter(function (x) { return String(x.n) === String(n); })[0]; }

  /* The tab strip scrolls with a bar, a wheel, or by dragging it. */
  function dragScroll(el) {
    if (!el) return;
    var down = false, startX = 0, startLeft = 0, moved = 0;
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      down = true; moved = 0; startX = e.clientX; startLeft = el.scrollLeft;
    });
    el.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > moved) moved = Math.abs(dx);
      /* the class goes on only once this is really a drag, never on a plain click */
      if (moved > 3) { el.classList.add('dragging'); el.scrollLeft = startLeft - dx; e.preventDefault(); }
    });
    function stop() { down = false; el.classList.remove('dragging'); }
    el.addEventListener('pointerup', stop);
    el.addEventListener('pointercancel', stop);
    el.addEventListener('pointerleave', stop);
    /* a drag must not also count as a click on the tab underneath */
    el.addEventListener('click', function (e) {
      if (moved > 6) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (el.scrollWidth <= el.clientWidth) return;
      el.scrollLeft += e.deltaY; e.preventDefault();
    }, { passive: false });
  }

  /* -------------------------------------------------------------- boot */
  /* the shelf when a lesson is not open to this learner */
  function notYours() {
    $('#backBtn').hidden = false;
    $('#view').innerHTML = '<div class="wrap"><div class="empty">' +
      '<h3>Not open yet</h3><p>' +
      esc(TT.assigned ? TT.assigned.emptyNote : '') +
      '</p></div></div>';
    window.scrollTo(0, 0);
  }

  document.addEventListener('DOMContentLoaded', async function () {
    $('#backBtn').addEventListener('click', renderLibrary);
    $('#homeLink').addEventListener('click', function (e) { e.preventDefault(); renderLibrary(); });

    /* only the lessons this learner has been given. A teacher sees them all. */
    try { if (TT.assigned) GATE = await TT.assigned.mine(); } catch (e) {}
    LESSONS = GATE.all ? ALL_LESSONS
      : ALL_LESSONS.filter(function (l) { return GATE.keys[keyOf(l)]; });

    if (LESSONS[0]) state.level = levelsOf(LESSONS[0])[0];
    /* a link that names a lesson opens straight into it */
    var want = (location.hash || '').replace(/^#/, '');
    if (want && LESSONS.filter(function (l) { return l.id === want; })[0]) {
      setTimeout(function () { openLesson(want); }, 0);
    }
    dragScroll($('#tabs'));
    renderLibrary();
  });
})();
