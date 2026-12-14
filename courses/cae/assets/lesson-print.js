/* print.html for a lesson — reads the learner's saved work from this browser. */
(function () {
  'use strict';
  var S = {};
  try { S = JSON.parse(localStorage.getItem('tt-lesson-' + LESSON.id) || '{}'); } catch (e) {}
  S.ans = S.ans || {}; S.grp = S.grp || {};
  var esc = function (t) { return String(t == null ? '' : t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
  var norm = function (s) { return String(s||'').toUpperCase().replace(/[‘’]/g,"'").replace(/[^A-Z0-9' ]/g,' ').replace(/\s+/g,' ').trim(); };
  var LET = 'abcdefghijklmnopqrstuvwxyz'.split('');

  /* rebuild the checkable items exactly as the lesson engine does */
  var ITEMS = [];
  LESSON.activities.forEach(function (a) {
    if (a.type === 'vocab') a.items.forEach(function (it, i) {
      ITEMS.push({ id:'v'+a.n+'-'+i, label: it.word, answer: it.key, type:'choice',
        shown: it.key + ' — ' + a.defs[LET.indexOf(it.key)], explain: it.example });
    });
    if (a.type === 'text') ITEMS.push({ id:'q'+a.n, label:a.question, answer:a.answer,
      accept:a.accept, type:'open', shown:a.answer, explain:a.explain });
    if (a.type === 'gapped') a.answers.forEach(function (x, i) {
      ITEMS.push({ id:'x'+a.n+'-'+(i+1), label:'Gap '+(i+1), answer:x, type:'choice',
        shown:x, explain:a.explain[i] });
    });
    if (a.type === 'match') a.answers.forEach(function (x, i) {
      ITEMS.push({ id:'m'+a.n+'-'+i, label:a.stems[i], answer:x, type:'choice',
        shown:x+' — '+a.options.filter(function(o){return o.k===x;})[0].h, explain:a.meanings[i] });
    });
    if (a.type === 'gapfill') a.items.forEach(function (it, i) {
      ITEMS.push({ id:'f'+a.n+'-'+i, label:it.s, answer:it.a, accept:it.accept||[it.a],
        type:'open', shown:it.a, explain:it.m });
    });
    if (a.type === 'rephrase') a.items.forEach(function (it, i) {
      ITEMS.push({ id:'r'+a.n+'-'+i, label:it.s, answer:it.model, accept:it.accept||[],
        type:'open', shown:it.model, explain:it.m });
    });
  });
  function ok(it) {
    var v = S.ans[it.id];
    if (v == null || v === '') return false;
    if (it.type === 'choice') return v === it.answer;
    var set = (it.accept && it.accept.length ? it.accept : [it.answer]).map(norm);
    return set.indexOf(norm(v)) >= 0;
  }

  var got = ITEMS.filter(ok).length, max = ITEMS.length;
  var pct = max ? Math.round(got / max * 100) : 0;
  var d = new Date().toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' });

  var h = '<div class="ph"><img src="../logo.png" alt=""><div class="t"><h2>' + esc(LESSON.title) + '</h2>' +
    '<div class="sub">' + esc(LESSON.series) + '</div></div></div>';
  h += '<div class="meta"><div><b>Learner</b><div class="nameline">' + esc(S.name || '') + '</div></div>' +
    '<div><b>Date</b><div class="nameline">' + d + '</div></div>' +
    '<div><b>Focus</b><div class="nameline">' + LESSON.types.map(esc).join(', ') + '</div></div></div>';
  h += '<div class="scorebox"><div><div class="lab">Checked answers</div><div class="big">' + got + ' / ' + max + '</div></div>' +
    '<div><div class="lab">That is</div><div class="big">' + pct + '%</div></div></div>';

  var wrong = ITEMS.filter(function (it) { return !ok(it); });
  h += '<h3 class="sec">Put right — ' + wrong.length + ' item' + (wrong.length === 1 ? '' : 's') + '</h3>';
  if (!wrong.length) h += '<p class="empty">Nothing to correct.</p>';
  wrong.forEach(function (it) {
    h += '<div class="rev"><p class="lbl">' + it.label + '</p>' +
      '<p class="you">You put <b>' + (S.ans[it.id] ? esc(String(S.ans[it.id])) : 'nothing') + '</b> &middot; Answer <i>' + esc(it.shown) + '</i></p>' +
      (it.explain ? '<p class="exp">' + it.explain + '</p>' : '') + '</div>';
  });

  h += '<h3 class="sec">What this lesson taught</h3><table><tbody>';
  LESSON.target.forEach(function (t) {
    h += '<tr><td class="ti"><b>' + esc(t.item) + '</b></td><td>' + t.note + '</td></tr>';
  });
  h += '</tbody></table>';

  h += '<h3 class="sec">Three things I learned today</h3><div class="notesbox">' + esc(S.learned || '') + '</div>';
  h += '<h3 class="sec">My notes</h3><div class="notesbox">' + esc(S.notes || '') + '</div>';

  var disc = LESSON.activities.filter(function (a) { return a.type === 'discuss' && S.ans['d' + a.n]; });
  if (disc.length) {
    h += '<h3 class="sec">Notes taken during the discussions</h3>';
    disc.forEach(function (a) {
      h += '<p class="dlab">Activity ' + a.n + ' — ' + esc(a.title) + '</p>' +
        '<div class="notesbox small">' + esc(S.ans['d' + a.n]) + '</div>';
    });
  }

  document.getElementById('sheet').innerHTML = h;
  document.title = LESSON.title + ' — lesson record';
})();
