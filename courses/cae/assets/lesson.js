/* The TESOL Trainer – lesson engine. Renders LESSON (from the lesson's data.js). */
(function () {
'use strict';

const KEY = 'tt-lesson-' + LESSON.id;
let S = { ans:{}, grp:{}, notes:'', learned:'', name:'' };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
const esc = t => String(t == null ? '' : t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const norm = s => String(s || '').toUpperCase().replace(/[‘’]/g, "'").replace(/[^A-Z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();

let toastT;
function toast(m) {
  const t = $('#toast'); t.textContent = m; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
}

/* ------------------------------- items ------------------------------- */
/* Every checkable thing becomes {id, type, answer, accept, explain, label} */
const ITEMS = [];
function reg(it) { ITEMS.push(it); return it; }
function itemById(id) { return ITEMS.filter(i => i.id === id)[0]; }

function isRight(it) {
  const v = S.ans[it.id];
  if (v == null || v === '') return false;
  if (it.type === 'choice') return v === it.answer;
  const set = (it.accept && it.accept.length ? it.accept : [it.answer]).map(norm);
  return set.indexOf(norm(v)) >= 0;
}
function score() {
  const got = ITEMS.filter(isRight).length;
  return { got, max: ITEMS.length };
}
/* An item counts towards a shown score only once it has been checked, so a
   running total can never tell a learner an answer is right beforehand. */
function isCheckedItem(id) {
  const act = String(id).slice(1).split('-')[0];
  return !!((S.grp['i' + id] || {}).state || (S.grp['g' + act] || {}).state);
}
function scoreChecked() {
  const list = ITEMS.filter(i => isCheckedItem(i.id));
  return { got: list.filter(isRight).length, max: list.length };
}

/* ------------------------- check button (2 presses) ------------------------- */
function applyItems(ids, state) {
  ids.forEach(id => {
    const it = itemById(id); if (!it) return;
    const ok = isRight(it);
    const row = $('[data-row="' + id + '"]');
    if (row) {
      row.classList.remove('done-ok', 'done-no');
      if (state >= 1) row.classList.add(ok ? 'done-ok' : 'done-no');
    }
    $$('[data-i="' + id + '"]').forEach(b => {
      if (b.classList.contains('lt')) {
        b.classList.remove('key', 'miss');
        b.disabled = state >= 2;
        if (state >= 2) {
          if (b.dataset.k === it.answer) b.classList.add('key');
          else if (b.dataset.k === S.ans[id]) b.classList.add('miss');
        } else if (state === 1 && b.dataset.k === S.ans[id]) b.classList.add(ok ? 'key' : 'miss');
      } else if (b.classList.contains('ti')) {
        b.classList.remove('right', 'wrong');
        b.disabled = state >= 2;
        if (state >= 1) b.classList.add(ok ? 'right' : 'wrong');
      }
    });
    const fb = $('[data-fb="' + id + '"]');
    if (fb) {
      /* a right answer is marked; a wrong one is not labelled, it just gets help */
      let h = ok ? '<span class="verdict y">✓ Correct</span>' : '';
      if (state >= 2) {
        if (!ok) h += '<p><b>Answer:</b> ' + it.answerText() + '</p>';
        if (it.explain) h += '<h5>' + (it.explainLabel || 'What it means') + '</h5><p>' + it.explain + '</p>';
        if (it.extra) h += '<div class="tnote"><b>Note</b>' + it.extra + '</div>';
      } else if (!ok) {
        h += '<p class="nudge">Press <b>Show answer</b> for the answer and the explanation.</p>';
      }
      fb.innerHTML = h; fb.classList.add('on');
    }
  });
}

function labelBtn(b, st) {
  b.textContent = st === 0 ? 'Check' : st === 1 ? 'Show answer' : 'Answer shown';
  b.classList.toggle('shown', st >= 2);
  b.disabled = st >= 2;
}

function checkBtn(gid, ids) {
  const b = el('button', 'checkbtn', 'Check');
  b.type = 'button'; b.dataset.grp = gid;
  b.addEventListener('click', () => {
    const sig = ids.map(i => S.ans[i] == null ? '' : String(S.ans[i])).join('|');
    const prev = S.grp[gid] || { state: 0, sig: '' };
    let st;
    if (!sig.replace(/\|/g, '')) st = 2;
    else if (prev.state >= 1 && prev.sig === sig) st = 2;
    else st = 1;
    S.grp[gid] = { state: st, sig }; save();
    applyItems(ids, st); labelBtn(b, st); updateHeader();
    if (st === 1 && ids.length > 1) {
      const n = ids.filter(i => isRight(itemById(i))).length;
      toast(n + ' / ' + ids.length + ' right');
    }
  });
  const st = (S.grp[gid] || {}).state || 0;
  if (st) setTimeout(() => { applyItems(ids, st); labelBtn(b, st); }, 0);
  return b;
}

function checkRow(gid, ids, note) {
  const r = el('div', 'checkrow');
  if (note) r.append(el('span', 'crnote', note));
  r.append(checkBtn(gid, ids));
  return r;
}

/* ------------------------------- controls ------------------------------- */
function letterRow(id, keys) {
  const w = el('div', 'letters');
  keys.forEach(k => {
    const b = el('button', 'lt');
    b.type = 'button'; b.dataset.i = id; b.dataset.k = k; b.textContent = k;
    b.setAttribute('aria-pressed', String(S.ans[id] === k));
    b.setAttribute('aria-label', 'Option ' + k);
    b.addEventListener('click', () => {
      if ((S.grp['i' + id] || {}).state >= 2) return;
      S.ans[id] = S.ans[id] === k ? null : k;
      if (!S.ans[id]) delete S.ans[id];
      save();
      $$('[data-i="' + id + '"]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.k === S.ans[id])));
      updateHeader();
    });
    w.append(b);
  });
  return w;
}

function textBox(id, ph, wide) {
  const i = el('input', 'ti' + (wide ? ' wide' : ''));
  i.type = 'text'; i.dataset.i = id; i.autocomplete = 'off'; i.spellcheck = false;
  i.placeholder = ph || '';
  i.value = S.ans[id] || '';
  i.addEventListener('input', () => {
    S.ans[id] = i.value.trim() ? i.value : undefined;
    if (!i.value.trim()) delete S.ans[id];
    save(); updateHeader();
  });
  return i;
}

function fb(id) { const d = el('div', 'fb'); d.dataset.fb = id; return d; }

/* ---------------------------------- tabs ----------------------------------
   One activity at a time, chosen from a bar across the top, the way the
   General English lessons work. The bar scrolls sideways and can be dragged. */

function buildTabs(host) {
  const parts = Array.from(host.querySelectorAll('.part'));
  if (parts.length < 2) return;

  const nav = el('nav', 'ltabs');
  const strip = el('div', 'ltabs-in');
  nav.append(el('button', 'ltabs-arrow left', '\u25c2'));
  nav.append(strip);
  nav.append(el('button', 'ltabs-arrow right', '\u25b8'));
  host.parentNode.insertBefore(nav, host);

  const tabs = [];
  function show(i) {
    parts.forEach((p, n) => {
      p.classList.toggle('on', n === i);
      p.classList.toggle('open', n === i);     /* always open when it is the one on screen */
    });
    tabs.forEach((t, n) => {
      t.classList.toggle('on', n === i);
      t.setAttribute('aria-selected', n === i ? 'true' : 'false');
    });
    const t = tabs[i];
    if (t) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try { sessionStorage.setItem('tt:tab:' + LESSON.id, String(i)); } catch (e) {}
  }

  LESSON.activities.forEach((a, i) => {
    const t = el('button', 'ltab');
    t.type = 'button';
    t.setAttribute('role', 'tab');
    t.innerHTML = '<span class="n">' + a.n + '</span><span class="t">' + esc(a.title) + '</span>' +
                  (a.skill ? '<span class="s">' + esc(a.skill) + '</span>' : '');
    t.addEventListener('click', () => show(i));
    tabs.push(t); strip.append(t);
  });

  /* the head no longer collapses: it is just the heading of the open activity */
  parts.forEach(p => {
    const h = p.querySelector('.part-head');
    if (h) { h.classList.add('static'); h.replaceWith(h.cloneNode(true)); }
  });

  nav.querySelector('.left').addEventListener('click', () => strip.scrollBy({ left: -240, behavior: 'smooth' }));
  nav.querySelector('.right').addEventListener('click', () => strip.scrollBy({ left: 240, behavior: 'smooth' }));

  /* drag the bar sideways */
  let down = false, sx = 0, sl = 0, moved = 0;
  strip.addEventListener('pointerdown', e => { down = true; moved = 0; sx = e.clientX; sl = strip.scrollLeft; });
  strip.addEventListener('pointermove', e => {
    if (!down) return;
    moved += Math.abs(e.clientX - sx);
    strip.scrollLeft = sl - (e.clientX - sx);
    if (moved > 3) strip.classList.add('dragging');
  });
  const up = () => { down = false; setTimeout(() => strip.classList.remove('dragging'), 0); };
  strip.addEventListener('pointerup', up);
  strip.addEventListener('pointerleave', up);
  strip.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { strip.scrollLeft += e.deltaY; e.preventDefault(); }
  }, { passive: false });

  let start = 0;
  try { start = parseInt(sessionStorage.getItem('tt:tab:' + LESSON.id), 10) || 0; } catch (e) {}
  show(Math.min(Math.max(start, 0), parts.length - 1));
  host.classList.add('tabbed');
}

/* ------------------------------- activities ------------------------------- */

function actShell(a, idx) {
  const sec = el('section', 'part');
  sec.id = 'act' + a.n; sec.dataset.acc = 'lesson';
  const head = el('div', 'part-head');
  head.append(el('span', 'caret', '▸'));
  head.append(el('h3', '', 'Activity ' + a.n + ' – ' + a.title));
  if (a.skill) head.append(el('span', 'sk', a.skill));
  const sp = el('div'); sp.style.flex = '1'; head.append(sp);
  head.append(el('span', 'answered-tag', ''));
  head.setAttribute('role', 'button'); head.tabIndex = 0;
  const toggle = () => {
    const was = sec.classList.contains('open');
    $$('[data-acc="lesson"]').forEach(x => x.classList.remove('open'));
    sec.classList.toggle('open', !was);
    if (!was) sec.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  head.addEventListener('click', toggle);
  head.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  sec.append(head);
  const body = el('div', 'part-body');
  if (a.instr) body.append(el('p', 'act-instr', a.instr));
  sec.append(body);
  return { sec, body };
}

function renderDiscuss(a, body) {
  if (a.photos) {
    const g = el('div', 'photos');
    a.photos.forEach(p => g.append(el('figure', '', '<img src="' + p.src + '" alt="' + esc(p.alt) + '" loading="lazy">')));
    body.append(g);
  }
  const ul = el('ul', 'prompts');
  a.prompts.forEach((p, i) => {
    let h = '<b>' + (i + 1) + '</b>' + p.q;
    if (p.sub) h += '<ul class="subq">' + p.sub.map(s => '<li>' + s + '</li>').join('') + '</ul>';
    ul.append(el('li', '', h));
  });
  body.append(ul);
  if (a.note) body.append(el('div', 'tnote', '<b>For the teacher</b>' + a.note));
  const id = 'd' + a.n;
  body.append(el('h4', 'minih', 'Notes from the discussion'));
  const ta = el('textarea', 'notein');
  ta.placeholder = 'Anything worth keeping – good phrases, errors to recycle…';
  ta.value = S.ans[id] || '';
  ta.addEventListener('input', () => { S.ans[id] = ta.value; save(); });
  body.append(ta);
}

function renderVocab(a, body) {
  const defs = el('ul', 'vdefs');
  a.defs.forEach((d, i) => defs.append(el('li', '', '<b>' + LETTERS[i] + '</b><span>' + d + '</span>')));
  body.append(el('h4', 'minih', 'The meanings'));
  body.append(defs);
  body.append(el('h4', 'minih', 'Match each word to its meaning'));
  const grid = el('div', 'vocabgrid');
  const ids = [];
  a.items.forEach((it, i) => {
    const id = 'v' + a.n + '-' + i;
    ids.push(id);
    reg({ id, type:'choice', answer: it.key,
      answerText: () => '<b>' + it.key + '</b> – ' + a.defs[LETTERS.indexOf(it.key)],
      explainLabel: 'The word in use',
      explain: '<span class="ipa">' + esc(it.ipa) + '</span> &nbsp;<em>' + esc(it.phon) + '</em><br><span class="exline">' + esc(it.example) + '</span>' });
    const row = el('div', 'vrow'); row.dataset.row = id;
    row.append(el('div', 'vword', esc(it.word) + (it.pos ? ' <em>' + esc(it.pos) + '</em>' : '')));
    const right = el('div');
    right.append(letterRow(id, a.defs.map((_, n) => LETTERS[n])));
    right.append(fb(id));
    right.append(checkRow('i' + id, [id]));
    row.append(right);
    grid.append(row);
  });
  body.append(grid);
  body.append(checkRow('g' + a.n, ids, 'Check the whole set'));
}

function renderText(a, body) {
  const box = el('div', 'passage');
  box.innerHTML = (a.heading ? '<h4>' + a.heading + '</h4>' : '') + a.html;
  body.append(box);
  if (a.question) {
    const id = 'q' + a.n;
    reg({ id, type:'open', answer: a.answer, accept: a.accept || [],
      answerText: () => esc(a.answer), explainLabel: 'Why', explain: a.explain || '' });
    body.append(el('h4', 'minih', a.question));
    const w = el('div');
    w.append(textBox(id, 'Your answer…', true));
    w.append(fb(id));
    w.append(checkRow('i' + id, [id]));
    body.append(w);
  }
}

function renderGapped(a, body) {
  const split = el('div', 'split');
  const left = el('div');
  const art = el('div', 'passage');
  const ids = [];
  a.chunks.forEach(c => {
    if (c.t === 'p') { art.append(el('p', '', c.h)); return; }
    const id = 'x' + a.n + '-' + c.n;
    ids.push(id);
    const ans = a.answers[c.n - 1];
    reg({ id, type:'choice', answer: ans,
      answerText: () => '<b>' + ans + '</b>',
      explainLabel: 'Why it fits', explain: a.explain[c.n - 1] || '' });
    const slot = el('div', 'gt-slot'); slot.dataset.row = id;
    const h = el('div', 'gt-slot-head');
    h.append(el('b', '', 'Gap ' + c.n));
    h.append(letterRow(id, a.paras.map(p => p.k)));
    slot.append(h);
    const fill = el('div', 'gt-filled'); fill.dataset.fill = id; fill.style.display = 'none';
    slot.append(fill);
    slot.append(fb(id));
    slot.append(checkRow('i' + id, [id]));
    art.append(slot);
  });
  left.append(art);
  const right = el('div', 'textcol');
  right.innerHTML = '<h4 class="minih">Missing paragraphs</h4>';
  const bank = el('div', 'paras');
  a.paras.forEach(p => bank.append(el('div', 'para', '<p><span class="para-k">' + p.k + '</span>' + p.h + '</p>')));
  right.append(bank);
  right.append(el('div', 'alts', 'One paragraph is not used.'));
  split.append(left, right);
  body.append(split);
  body.append(checkRow('g' + a.n, ids, 'Check the whole task'));
  // keep the slot preview in step
  const sync = () => ids.forEach(id => {
    const k = S.ans[id], f = $('[data-fill="' + id + '"]');
    if (!f) return;
    const st = (S.grp['i' + id] || {}).state || (S.grp['g' + a.n] || {}).state || 0;
    const show = st >= 2 ? itemById(id).answer : k;
    if (show) {
      const p = a.paras.filter(x => x.k === show)[0];
      f.innerHTML = '<strong>' + show + '</strong> – ' + p.h;
      f.style.display = '';
    } else { f.innerHTML = ''; f.style.display = 'none'; }
  });
  body.addEventListener('click', () => setTimeout(sync, 10));
  setTimeout(sync, 20);
}

function renderMatch(a, body) {
  const opts = el('ul', 'vdefs');
  a.options.forEach(o => opts.append(el('li', '', '<b>' + o.k + '</b><span>' + o.h + '</span>')));
  body.append(el('h4', 'minih', 'Endings'));
  body.append(opts);
  body.append(el('h4', 'minih', 'Beginnings'));
  const ids = [];
  a.stems.forEach((st, i) => {
    const id = 'm' + a.n + '-' + i;
    ids.push(id);
    const ans = a.answers[i];
    reg({ id, type:'choice', answer: ans,
      answerText: () => '<b>' + ans + '</b> – ' + a.options.filter(o => o.k === ans)[0].h,
      explainLabel: 'The expression', explain: a.meanings[i] || '' });
    const row = el('div', 'sentrow'); row.dataset.row = id;
    row.append(el('div', 'st', '<span class="sn">' + (i + 1) + '</span><span class="sx">' + st + '</span>'));
    const w = el('div'); w.style.marginTop = '9px';
    w.append(letterRow(id, a.options.map(o => o.k)));
    w.append(fb(id));
    w.append(checkRow('i' + id, [id]));
    row.append(w);
    body.append(row);
  });
  body.append(checkRow('g' + a.n, ids, 'Check the whole task'));
}

function renderGapfill(a, body) {
  const ids = [];
  a.items.forEach((it, i) => {
    const id = 'f' + a.n + '-' + i;
    ids.push(id);
    reg({ id, type:'open', answer: it.a, accept: it.accept || [it.a],
      answerText: () => '<b>' + esc(it.a) + '</b>',
      explainLabel: 'The expression', explain: it.m });
    const row = el('div', 'sentrow'); row.dataset.row = id;
    row.append(el('div', 'st', '<span class="sn">' + (i + 1) + '</span><span class="sx">' + it.s.replace('___', '<span class="inline-gap"></span>') + '</span>'));
    const w = el('div'); w.style.marginTop = '9px';
    w.append(textBox(id, a.hint || 'word'));
    w.append(fb(id));
    w.append(checkRow('i' + id, [id]));
    row.append(w);
    body.append(row);
  });
  body.append(checkRow('g' + a.n, ids, 'Check the whole task'));
}

function renderRephrase(a, body) {
  const ids = [];
  a.items.forEach((it, i) => {
    const id = 'r' + a.n + '-' + i;
    ids.push(id);
    reg({ id, type:'open', answer: it.model, accept: it.accept || [],
      answerText: () => '<span class="exline">' + esc(it.model) + '</span>',
      explainLabel: it.pv ? 'The phrasal verb' : 'What it means', explain: it.m,
      extra: 'Marked loosely – any rephrasing that keeps the meaning works. Compare yours with the model.' });
    const row = el('div', 'sentrow'); row.dataset.row = id;
    row.append(el('div', 'st', '<span class="sn">' + (i + 1) + '</span><span class="sx">' + it.s + '</span>'));
    const w = el('div'); w.style.marginTop = '9px';
    w.append(textBox(id, 'Say it another way…', true));
    w.append(fb(id));
    w.append(checkRow('i' + id, [id]));
    row.append(w);
    body.append(row);
  });
  body.append(checkRow('g' + a.n, ids, 'Check the whole task'));
}

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

const RENDER = { discuss: renderDiscuss, vocab: renderVocab, text: renderText,
  gapped: renderGapped, match: renderMatch, gapfill: renderGapfill, rephrase: renderRephrase };

/* ------------------------------- review ------------------------------- */
function renderReview() {
  const host = $('#reviewBody'); host.innerHTML = '';
  const sc = scoreChecked();
  const pct = sc.max ? Math.round(sc.got / sc.max * 100) : 0;

  host.append(el('div', 'scoreline',
    '<div><div class="lab">Checked answers</div><b>' + sc.got + ' / ' + sc.max + '</b></div>' +
    '<div><div class="lab">That is</div><b>' + pct + '%</b></div>' +
    '<div class="alts" style="flex:1;min-width:200px">Only the items with a right-or-wrong answer are counted. Discussion tasks are not scored.</div>'));

  // what went wrong
  const wrong = ITEMS.filter(it => {
    const st = (S.grp['i' + it.id] || {}).state || 0;
    const anyGroup = Object.keys(S.grp).some(k => k.charAt(0) === 'g' && S.grp[k].state >= 1);
    return (st >= 1 || anyGroup) && !isRight(it);
  });
  const box = el('div', 'review-box');
  box.append(el('h4', '', wrong.length ? 'Put right – ' + wrong.length + ' to look at again' : 'Nothing to put right yet'));
  if (!wrong.length) {
    box.append(el('p', 'alts', 'Check an activity and anything that went wrong collects here with its explanation.'));
  } else {
    wrong.forEach(it => {
      const given = S.ans[it.id];
      box.append(el('div', 'rev',
        '<p class="yours">You put <b>' + (given ? esc(String(given)) : 'nothing') + '</b> · Answer <i>' +
        it.answerText() + '</i></p>' +
        (it.explain ? '<h5>' + (it.explainLabel || 'What it means') + '</h5><p>' + it.explain + '</p>' : '')));
    });
  }
  host.append(box);

  // target language
  const tl = el('div', 'review-box');
  tl.append(el('h4', '', 'What this lesson taught'));
  const ul = el('ul', 'tl-list');
  LESSON.target.forEach(t => ul.append(el('li', '', '<b>' + esc(t.item) + '</b><span>' + t.note + '</span>')));
  tl.append(ul);
  host.append(tl);

  // learner's own notes
  const nb = el('div', 'review-box');
  nb.append(el('h4', '', 'Your own notes'));
  nb.append(el('p', 'alts', 'Anything you want on the PDF: new words, a correction to remember, a question to ask next time.'));
  const nameIn = el('input', 'namein');
  nameIn.type = 'text'; nameIn.placeholder = 'Your name (for the PDF)'; nameIn.value = S.name || '';
  nameIn.addEventListener('input', () => { S.name = nameIn.value; save(); });
  nb.append(nameIn);
  const l1 = el('h4', 'minih', 'Three things I learned today');
  const ta1 = el('textarea', 'notein');
  ta1.placeholder = '1.\n2.\n3.'; ta1.value = S.learned || '';
  ta1.addEventListener('input', () => { S.learned = ta1.value; save(); });
  const l2 = el('h4', 'minih', 'Notes');
  const ta2 = el('textarea', 'notein');
  ta2.placeholder = 'Anything else…'; ta2.value = S.notes || '';
  ta2.addEventListener('input', () => { S.notes = ta2.value; save(); });
  nb.append(l1, ta1, l2, ta2);
  host.append(nb);

  const bar = el('div', 'bar');
  const pl = el('a', 'btn primary', '⎙  Save the lesson record as a PDF');
  pl.href = 'print.html'; pl.target = '_blank'; pl.rel = 'noopener';
  pl.addEventListener('click', () => save());
  bar.append(pl);
  const reset = el('button', 'btn ghost', 'Reset this lesson');
  reset.type = 'button';
  let armed = false;
  reset.addEventListener('click', () => {
    if (!armed) { armed = true; reset.textContent = 'Tap again to erase'; setTimeout(() => { armed = false; reset.textContent = 'Reset this lesson'; }, 4000); return; }
    S = { ans:{}, grp:{}, notes:'', learned:'', name:'' }; save(); location.reload();
  });
  bar.append(reset);
  host.append(bar);
}

/* ------------------------------- header ------------------------------- */
function updateHeader() {
  const sc = score();
  const n = ITEMS.filter(i => S.ans[i.id] != null && S.ans[i.id] !== '').length;
  $('#hdrAnswered').textContent = n + ' / ' + sc.max;
  const scc = scoreChecked();
  $('#hdrScore').textContent = scc.max ? scc.got + ' / ' + scc.max : '–';
  LESSON.activities.forEach(a => {
    const sec = $('#act' + a.n); if (!sec) return;
    const tag = $('.answered-tag', sec); if (!tag) return;
    const ids = ITEMS.filter(i => i.id.slice(1).split('-')[0] === String(a.n)).map(i => i.id);
    if (!ids.length) { tag.textContent = a.skill || ''; return; }
    const done = ids.filter(i => S.ans[i] != null && S.ans[i] !== '').length;
    const chk = ids.filter(isCheckedItem);
    const right = chk.filter(i => isRight(itemById(i))).length;
    tag.innerHTML = done + ' / ' + ids.length + ' answered<i class="mk2">' +
      (chk.length ? right + ' / ' + chk.length + ' right' : 'not checked') + '</i>';
    tag.classList.toggle('full', done === ids.length);
  });
}

/* ------------------------------- boot ------------------------------- */
function init() {
  document.title = LESSON.title + ' – The TESOL Trainer';
  $('#lessonTitle').textContent = LESSON.title;
  $('#heroTitle').textContent = LESSON.title;
  $('#heroSub').textContent = LESSON.series;
  $('#heroBlurb').innerHTML = LESSON.blurb;
  $('#heroTags').innerHTML =
    LESSON.papers.map(p => '<span class="tg paper">' + esc(p) + '</span>').join('') +
    LESSON.types.map(t => '<span class="tg type">' + esc(t) + '</span>').join('') +
    '<span class="tg">' + esc(LESSON.length) + '</span>';

  const host = $('#acts');
  LESSON.activities.forEach((a, i) => {
    const { sec, body } = actShell(a, i);
    (RENDER[a.type] || renderDiscuss)(a, body);
    host.append(sec);
  });

  buildTabs(host);

  // tools bar
  const bar = el('div', 'accordion-tools');
  const ex = el('button', 'btn ghost', '\u25c2  Previous'); ex.type = 'button';
  ex.addEventListener('click', () => {
    const t = Array.from(document.querySelectorAll('.ltab'));
    const i = t.findIndex(x => x.classList.contains('on'));
    if (i > 0) t[i - 1].click();
  });
  const co = el('button', 'btn', 'Next  \u25b8'); co.type = 'button';
  co.addEventListener('click', () => {
    const t = Array.from(document.querySelectorAll('.ltab'));
    const i = t.findIndex(x => x.classList.contains('on'));
    if (i > -1 && i < t.length - 1) t[i + 1].click();
  });
  const k = el('a', 'tn-btn', '↗  Teacher’s key – open in a new tab');
  k.href = 'key.html'; k.target = '_blank'; k.rel = 'noopener';
  bar.append(ex, co, k);
  host.prepend(bar);

  const first = $$('[data-acc="lesson"]')[0]; if (first) first.classList.add('open');

  renderReview();
  updateHeader();

  $$('.tab').forEach(t => t.addEventListener('click', () => {
    const name = t.dataset.panel;
    $$('.panel').forEach(p => p.classList.toggle('on', p.id === 'p-' + name));
    $$('.tab').forEach(x => x.setAttribute('aria-selected', String(x.dataset.panel === name)));
    if (name === 'review') renderReview();
    window.scrollTo(0, 0);
  }));
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
