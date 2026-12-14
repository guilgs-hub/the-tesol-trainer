/* The TESOL Trainer – C1 Advanced interactive mock. Build logic. */
(function () {
'use strict';

const KEY = 'tt-cae-sp1-v1';
const TOTAL_Q = 86;                      // 56 RUE + 30 Listening
const PAPER_TIME = { rue: 90, listening: 40, writing: 90 };

let S = { ans:{}, checked:{}, mode:'practice', drafts:{}, pick:{}, plays:{}, grp:{}, chk:{} };
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

// every question carries its real mark value (part.marksEach was being ignored)
['rue', 'listening'].forEach(p => (EXAM[p].parts || []).forEach(part =>
  part.questions.forEach(q => { q.marks = q.marks || part.marksEach || 1; })));

const $  = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
}

/* ---------------------------------- answer checking ---------------------------------- */

function norm(s) {
  return String(s || '')
    .toUpperCase()
    .replace(/[‘’ʼ]/g, "'")
    .replace(/[^A-Z0-9'() /]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
// strip optional bracketed material: "(RED) TEA" -> also accept "TEA"
function variants(a) {
  const out = new Set();
  const base = norm(a);
  out.add(base.replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim());
  out.add(base.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim());
  out.add(base.replace(/\(S\)$/, 'S'));
  out.add(base.replace(/\(S\)$/, ''));
  return Array.from(out).filter(Boolean);
}
function accepted(q) {
  const list = (q.accept && q.accept.length ? q.accept : [q.answer]);
  const set = new Set();
  list.forEach(a => variants(a).forEach(v => set.add(v)));
  // common contraction equivalence
  Array.from(set).forEach(v => {
    set.add(v.replace(/DOES NOT/g, "DOESN'T"));
    set.add(v.replace(/DOESN'T/g, 'DOES NOT'));
    set.add(v.replace(/IT HAS/g, "IT'S"));
  });
  return set;
}
function wordCount(s) { return norm(s).split(' ').filter(Boolean).length; }

/* returns {marks, max, state:'ok'|'half'|'no'|'blank', note} */
function grade(q) {
  const max = q.marks || 1;
  const given = S.ans[q.n];
  if (given == null || given === '') return { marks:0, max, state:'blank' };

  if (q.type === 'mcq' || q.type === 'match') {
    const ok = given === q.answer;
    return { marks: ok ? max : 0, max, state: ok ? 'ok' : 'no' };
  }
  if (q.type === 'open') {
    return accepted(q).has(norm(given))
      ? { marks:max, max, state:'ok' }
      : { marks:0, max, state:'no' };
  }
  if (q.type === 'transform') {
    const n = wordCount(given);
    if (n < 3 || n > 6) return { marks:0, max, state:'no', note:`You used ${n} word${n===1?'':'s'}. The limit is three to six, including the key word – an answer outside that range scores zero however good the English is.` };
    if (accepted(q).has(norm(given))) return { marks:max, max, state:'ok' };
    const g = norm(given);
    const h1 = q.halves[0].some(v => g.includes(norm(v)));
    const h2 = q.halves[1].some(v => g.includes(norm(v)));
    if (h1 && h2) return { marks:max, max, state:'ok' };
    if (h1 || h2) return { marks:Math.floor(max / 2), max, state:'half', note: h1
      ? 'The first half is right, so you bank one mark. The second half is where it slipped.'
      : 'The second half is right, so you bank one mark. The first half is where it slipped.' };
    return { marks:0, max, state:'no' };
  }
  return { marks:0, max, state:'no' };
}


/* ---------------------------- per-question checking ---------------------------- */
/* state 0 none · 1 marked right/wrong · 2 answer + explanation shown.
   A second press on the same answer, or a press with nothing entered, reveals. */

function groupSig(qs) { return qs.map(q => (S.ans[q.n] == null ? '' : String(S.ans[q.n]))).join('|'); }

function applyGroup(qs, state) {
  qs.forEach(q => {
    const g = grade(q);
    const card = $(`[data-qcard="${q.n}"]`);
    if (card) {
      card.classList.remove('done-ok', 'done-no', 'done-half');
      if (state >= 1) card.classList.add(g.state === 'ok' ? 'done-ok' : g.state === 'half' ? 'done-half' : 'done-no');
    }
    $$(`[data-q="${q.n}"]`).forEach(b => {
      if (b.classList.contains('opt') || b.classList.contains('lt')) {
        b.classList.remove('key', 'miss');
        b.disabled = state >= 2;
        if (state >= 2) {
          if (b.dataset.k === q.answer) b.classList.add('key');
          else if (b.dataset.k === S.ans[q.n]) b.classList.add('miss');
        } else if (state === 1 && b.dataset.k === S.ans[q.n]) {
          b.classList.add(g.state === 'ok' ? 'key' : 'miss');
        }
      } else if (b.classList.contains('ti')) {
        b.classList.remove('right', 'wrong');
        b.disabled = state >= 2;
        if (state >= 1) b.classList.add(g.state === 'ok' ? 'right' : g.state === 'half' ? '' : 'wrong');
      }
    });
    const gp = $(`.gap[data-q="${q.n}"]`);
    if (gp) {
      gp.classList.remove('right', 'wrong');
      if (state >= 1) gp.classList.add(g.state === 'ok' ? 'right' : 'wrong');
    }
    const slot = $(`[data-slot="${q.n}"]`);
    if (slot && state >= 2) {
      slot.classList.remove('full');
      slot.classList.add(g.state === 'ok' ? 'right' : 'wrong');
      const para = EXAM.rue.parts[6].paras.find(x => x.k === q.answer);
      const fill = $('.gt-filled', slot);
      fill.innerHTML = `<strong>${q.answer}</strong> \u2014 ${para.html}`;
      fill.style.display = '';
    }
    renderFeedback(q, state >= 2);
  });
}

function checkGroup(gid, qs, btn) {
  const sig = groupSig(qs);
  const prev = S.grp[gid] || { state: 0, sig: '' };
  let state;
  if (!sig.replace(/\|/g, '')) state = 2;                       // nothing entered → show it
  else if (prev.state >= 1 && prev.sig === sig) state = 2;       // same answer, pressed again
  else state = 1;
  S.grp[gid] = { state, sig };
  save();
  applyGroup(qs, state);
  labelBtn(btn, state);
  updateCounters();
  if (state === 1) {
    const got = qs.reduce((n, q) => n + grade(q).marks, 0);
    const max = qs.reduce((n, q) => n + grade(q).max, 0);
    toast(qs.length > 1 ? `${got} / ${max} marks` : (got === max ? 'Correct' : got > 0 ? 'Half marks' : 'Not quite \u2014 press Check again for the answer'));
  }
}

function labelBtn(btn, state) {
  if (!btn) return;
  btn.textContent = state === 0 ? 'Check' : state === 1 ? 'Show answer' : 'Answer shown';
  btn.classList.toggle('shown', state >= 2);
  btn.disabled = state >= 2;
}

function checkButton(gid, qs, label) {
  const b = el('button', 'checkbtn', 'Check');
  b.type = 'button';
  b.dataset.grp = gid;
  if (label) b.title = label;
  b.addEventListener('click', e => { e.stopPropagation(); checkGroup(gid, qs, b); });
  const st = (S.grp[gid] || {}).state || 0;
  if (st) setTimeout(() => { applyGroup(qs, st); labelBtn(b, st); }, 0);
  return b;
}

function checkRow(gid, qs, note) {
  const row = el('div', 'checkrow');
  if (note) row.append(el('span', 'crnote', note));
  row.append(checkButton(gid, qs));
  return row;
}

function allQuestions(paper) {
  const out = [];
  (EXAM[paper].parts || []).forEach(p => p.questions.forEach(q => out.push({ q, part:p, paper })));
  return out;
}
function partScore(part) {
  let got = 0, max = 0;
  part.questions.forEach(q => { const g = grade(q); got += g.marks; max += g.max; });
  return { got, max };
}
function paperScore(paper) {
  let got = 0, max = 0;
  EXAM[paper].parts.forEach(p => { const s = partScore(p); got += s.got; max += s.max; });
  return { got, max };
}

/* Marks are only ever shown for questions the learner has actually checked,
   so a running score can never reveal that an answer is right beforehand. */
function qChecked(q, paper, pn) {
  if (S.examSubmitted) return true;
  if ((S.grp['q' + q.n] || {}).state) return true;
  return !!S.checked[(paper === 'rue' ? 'rue' : 'lis') + pn];
}
function partScoreChecked(part, paper) {
  let got = 0, max = 0;
  part.questions.forEach(q => {
    if (!qChecked(q, paper, part.n)) return;
    const g = grade(q); got += g.marks; max += g.max;
  });
  return { got, max };
}
function paperScoreChecked(paper) {
  let got = 0, max = 0;
  EXAM[paper].parts.forEach(p => { const s = partScoreChecked(p, paper); got += s.got; max += s.max; });
  return { got, max };
}

/* ---------------------------------- shared renderers ---------------------------------- */

function partShell(part, paper) {
  const sec = el('section', 'part');
  sec.id = `${paper}-p${part.n}`;
  sec.dataset.acc = paper;
  const head = el('div', 'part-head');
  head.append(el('span', 'caret', '\u25B8'));
  head.append(el('h3', '', part.name));
  if (part.skill) head.append(el('span', 'sk', part.skill));
  const sp = el('div'); sp.style.flex = '1'; head.append(sp);
  head.append(el('span', 'answered-tag', '0 answered'));
  head.append(keyLink(`${paper}-${part.n}`, 'Key \u2197', 'tn-btn sm'));
  head.append(el('span', 'chip part-score', 'Not checked'));
  head.addEventListener('click', () => toggleAccordion(sec, paper));
  head.setAttribute('role', 'button');
  head.tabIndex = 0;
  head.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAccordion(sec, paper); }
  });
  sec.append(head);
  const body = el('div', 'part-body');
  if (part.rubric) body.append(el('div', 'rubric', part.rubric));
  if (part.strategy) body.append(el('div', 'strategy', `<h4>Before you start</h4>${part.strategy}`));
  sec.append(body);
  return { sec, body };
}

function toggleAccordion(sec, paper) {
  const wasOpen = sec.classList.contains('open');
  if (S.mode === 'practice') $$(`[data-acc="${paper}"]`).forEach(x => x.classList.remove('open'));
  sec.classList.toggle('open', !wasOpen);
  if (!wasOpen) sec.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

function accordionTools(paper, host) {
  const bar = el('div', 'accordion-tools');
  const ex = el('button', 'btn', 'Expand all');
  ex.type = 'button';
  ex.addEventListener('click', () => $$(`[data-acc="${paper}"]`).forEach(x => x.classList.add('open')));
  const co = el('button', 'btn ghost', 'Collapse all');
  co.type = 'button';
  co.addEventListener('click', () => $$(`[data-acc="${paper}"]`).forEach(x => x.classList.remove('open')));
  bar.append(ex, co, keyLink(paper, "\u2197  Teacher's key \u2014 open in a new tab (printable)"));
  host.prepend(bar);
}

function refreshTags() {
  ['rue', 'listening'].forEach(paper => {
    EXAM[paper].parts.forEach(p => {
      const sec = $(`#${paper}-p${p.n}`); if (!sec) return;
      const tag = $('.answered-tag', sec); if (!tag) return;
      const done = p.questions.filter(q => S.ans[q.n] != null && S.ans[q.n] !== '').length;
      const full = partScore(p);
      const sc = partScoreChecked(p, paper);
      tag.innerHTML = `${done} / ${p.questions.length} answered` +
        `<i class="mk2">${sc.max ? 'Marks ' + sc.got + ' / ' + sc.max + ' checked' : 'Marks \u2013 / ' + full.max}</i>`;
      tag.classList.toggle('full', done === p.questions.length);
    });
  });
}

function optionButtons(q) {
  const wrap = el('div', 'opts');
  Object.keys(q.options).forEach(k => {
    const b = el('button', 'opt');
    b.type = 'button';
    b.dataset.q = q.n; b.dataset.k = k;
    b.setAttribute('aria-pressed', String(S.ans[q.n] === k));
    b.innerHTML = `<span class="k">${k}</span><span>${q.options[k]}</span>`;
    b.addEventListener('click', () => choose(q, k));
    wrap.append(b);
  });
  return wrap;
}

function letterButtons(q, keys) {
  const wrap = el('div', 'letters');
  keys.forEach(k => {
    const b = el('button', 'lt');
    b.type = 'button'; b.dataset.q = q.n; b.dataset.k = k; b.textContent = k;
    b.setAttribute('aria-pressed', String(S.ans[q.n] === k));
    b.setAttribute('aria-label', `Question ${q.n}, option ${k}`);
    b.addEventListener('click', () => choose(q, k));
    wrap.append(b);
  });
  return wrap;
}

function choose(q, k) {
  if (S.checked[q.__partId]) return;
  S.ans[q.n] = (S.ans[q.n] === k) ? null : k;
  if (!S.ans[q.n]) delete S.ans[q.n];
  save(); syncQuestion(q.n); updateCounters();
}

function textInput(q, extraClass) {
  const i = el('input', 'ti' + (extraClass ? ' ' + extraClass : ''));
  i.type = 'text'; i.dataset.q = q.n; i.autocomplete = 'off'; i.spellcheck = false;
  i.value = S.ans[q.n] || '';
  i.setAttribute('aria-label', `Answer for question ${q.n}`);
  i.addEventListener('focus', () => {
    const g = document.querySelector('.gap[data-q="' + q.n + '"]');
    if (g) { g.classList.add('hit'); g.scrollIntoView({ block:'center', behavior:'smooth' }); }
  });
  i.addEventListener('blur', () => {
    const g = document.querySelector('.gap[data-q="' + q.n + '"]');
    if (g) g.classList.remove('hit');
  });
  i.addEventListener('input', () => {
    S.ans[q.n] = i.value.trim() ? i.value : undefined;
    if (!i.value.trim()) delete S.ans[q.n];
    save(); syncGap(q.n); updateCounters();
  });
  return i;
}

function questionCard(q, partId, inner, noCheck) {
  q.__partId = partId;
  const c = el('div', 'q'); c.id = `q${q.n}`; c.dataset.qcard = q.n;
  const head = el('div', 'q-head');
  head.append(el('span', 'qn', String(q.n)));
  if (q.stem) head.append(el('span', 'q-stem', q.stem));
  else if (q.cue) head.append(el('span', 'q-stem', `<span class="q-cue">${q.cue}</span>`));
  const sp = el('div'); sp.style.flex = '1'; head.append(sp);
  head.append(el('span', 'qmarks', `${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}`));
  c.append(head);
  if (inner) c.append(inner);
  c.append(feedbackBlock(q));
  if (!noCheck) c.append(checkRow('q' + q.n, [q]));
  return c;
}

function feedbackBlock(q) {
  const f = el('div', 'fb'); f.dataset.fb = q.n;
  return f;
}

function renderFeedback(q, reveal) {
  const f = $(`[data-fb="${q.n}"]`); if (!f) return;
  const g = grade(q);
  const words = { ok:['y','\u2713','Correct'], half:['h','\u25D1','Half marks'], no:['n','\u2717','Not this one'], blank:['n','\u2014','No answer given'] };
  const w = words[g.state];
  let h = `<span class="verdict ${w[0]}">${w[1]} ${w[2]} \u00B7 ${g.marks}/${g.max} ${g.max === 1 ? 'mark' : 'marks'}</span>`;

  if (!reveal) {
    h += g.state === 'ok'
      ? ''
      : `<p class="nudge">Press <b>Show answer</b> if you want the key and the explanation.</p>`;
    f.innerHTML = h; f.classList.add('on');
    return;
  }

  if (q.type === 'open' || q.type === 'transform') {
    const shown = q.type === 'transform' ? `${q.before ? '\u2026' : ''} <strong>${q.answer}</strong> \u2026` : `<strong>${q.answer}</strong>`;
    h += `<p><b>Key:</b> ${shown}</p>`;
    const alts = (q.accept || []).filter(a => norm(a) !== norm(q.answer));
    if (alts.length) h += `<p class="alts">Also accepted: ${alts.map(a => `<code>${a}</code>`).join(' \u00B7 ')}</p>`;
  } else {
    h += `<p><b>Key: ${q.answer}</b>${q.options && q.options[q.answer] ? ' \u2014 ' + q.options[q.answer] : ''}</p>`;
  }
  if (g.note) h += `<p><em>${g.note}</em></p>`;
  if (q.why) h += `<h5>Why that is the answer</h5><p>${q.why}</p>`;
  if (q.whyNot && Object.keys(q.whyNot).length) {
    h += `<h5>Why the others tempt you</h5><ul>` +
      Object.keys(q.whyNot).map(k => `<li><b class="x">${k}</b>${q.whyNot[k]}</li>`).join('') + `</ul>`;
  }
  if (q.traps) h += `<h5>Where it goes wrong</h5><p>${q.traps}</p>`;
  if (q.tip) h += `<div class="tnote"><b>Teaching moment</b>${q.tip}</div>`;
  f.innerHTML = h;
  f.classList.add('on');
}

function syncQuestion(n) {
  const sel = S.ans[n];
  $$(`[data-q="${n}"]`).forEach(b => {
    if (b.classList.contains('opt') || b.classList.contains('lt')) b.setAttribute('aria-pressed', String(b.dataset.k === sel));
  });
  syncGap(n);
  // part-7 slot preview
  const slot = $(`[data-slot="${n}"]`);
  if (slot) refreshSlot(n);
}

function syncGap(n) {
  const g = $(`.gap[data-q="${n}"]`);
  if (!g) return;
  const v = S.ans[n];
  const slot = $('.gv', g) || g;
  if (v) { slot.textContent = v.length > 16 ? v.slice(0,15) + '\u2026' : v; g.classList.add('filled'); }
  else { slot.textContent = n; g.classList.remove('filled'); }
}

/* ---------------------------------- Reading & Use of English ---------------------------------- */

function renderRUE() {
  const host = $('#rueParts'); host.innerHTML = '';
  EXAM.rue.parts.forEach(part => {
    const { sec, body } = partShell(part, 'rue');
    const pid = 'rue' + part.n;
    part.questions.forEach(q => { q.__partId = pid; q.__part = part; q.__paper = 'rue'; });

    if (part.n === 1 || part.n === 2) {
      const split = el('div', 'split');
      const left = el('div', 'textcol');
      left.innerHTML = `<div class="passage"><h4>${part.passage.title}</h4>${part.passage.example ? `<div class="example">Example: ${part.passage.example}</div>` : ''}${part.passage.html}<div class="credit">${part.passage.credit}</div></div>`;
      const right = el('div');
      part.questions.forEach(q => {
        let inner;
        if (part.n === 1) {
          inner = optionButtons(q);
        } else {
          inner = el('div');
          inner.append(textInput(q));
          const hint = el('div', 'alts', 'One word only.');
          inner.append(hint);
        }
        right.append(questionCard(q, pid, inner));
      });
      split.append(left, right); body.append(split);

    } else if (part.n === 3) {
      const split = el('div', 'split');
      const left = el('div', 'textcol');
      let lines = `<div class="passage"><h4>${part.passage.title}</h4><div class="example">Example: ${part.passage.example}</div>`;
      part.passage.lines.forEach(l => { lines += `<p>${l.html}</p>`; });
      lines += `<div class="credit">${part.passage.credit}</div></div>`;
      // put the prompt word inside each gap: 17 COME
      part.questions.forEach(q => {
        lines = lines.replace(
          `<span class="gap" data-q="${q.n}">${q.n}</span>`,
          `<span class="gap cued" data-q="${q.n}"><em class="gv">${q.n}</em><i>${q.cue}</i></span>`);
      });
      left.innerHTML = lines;
      const right = el('div');
      part.questions.forEach(q => {
        const inner = el('div');
        inner.append(textInput(q));
        right.append(questionCard(q, pid, inner));
      });
      split.append(left, right); body.append(split);

    } else if (part.n === 4) {
      part.questions.forEach(q => {
        const inner = el('div');
        inner.append(el('div', 'lead', q.lead));
        inner.append(el('div', '', `<span class="keyword">${q.key}</span>`));
        const form = el('div', 'tform');
        form.append(el('span', '', q.before));
        form.append(textInput(q));
        form.append(el('span', '', q.after));
        inner.append(form);
        inner.append(el('div', 'alts', 'Three to six words, including the key word. 2 marks.'));
        body.append(questionCard(q, pid, inner));
      });

    } else if (part.n === 5) {
      const split = el('div', 'split');
      const left = el('div', 'textcol');
      left.innerHTML = `<div class="passage"><h4>${part.passage.title}</h4>${part.passage.html}<div class="credit">${part.passage.credit}</div></div>`;
      const right = el('div');
      part.questions.forEach(q => right.append(questionCard(q, pid, optionButtons(q))));
      split.append(left, right); body.append(split);

    } else if (part.n === 6 || part.n === 8) {
      const split = el('div', 'split');
      const left = el('div', 'textcol');
      let t = `<div class="passage">`;
      if (part.n === 6) t += `<h4>The Architecture of Happiness – four reviews</h4>`;
      else t += `<h4>Starting out on your career – five consultants</h4>`;
      part.texts.forEach(x => {
        t += `<p><span class="para-k">${x.k}</span>${x.html}</p>`;
      });
      if (part.credit) t += `<div class="credit">${part.credit}</div>`;
      t += `</div>`;
      left.innerHTML = t;
      const right = el('div');
      part.questions.forEach(q => right.append(questionCard(q, pid, letterButtons(q, part.optionKeys))));
      split.append(left, right); body.append(split);

    } else if (part.n === 7) {
      body.append(el('p', 'setting', part.intro));
      const split = el('div', 'split');
      const left = el('div');
      const art = el('div', 'passage');
      part.chunks.forEach(c => {
        if (c.type === 'text') art.append(el('p', '', c.html));
        else {
          const q = part.questions.find(x => x.n === c.n);
          const slot = el('div', 'gt-slot'); slot.dataset.slot = c.n;
          const h = el('div', 'gt-slot-head');
          h.append(el('b', '', `Gap ${c.n}`));
          h.append(letterButtons(q, part.optionKeys));
          slot.append(h);
          slot.append(el('div', 'gt-filled'));
          slot.append(feedbackBlock(q));
          slot.append(checkRow('q' + q.n, [q]));
          q.__partId = pid;
          art.append(slot);
        }
      });
      left.append(art);
      const right = el('div', 'textcol');
      right.innerHTML = `<h4 style="font-family:var(--slab);color:var(--accent-deep);margin-bottom:10px">Missing paragraphs</h4>`;
      const bank = el('div', 'paras');
      part.paras.forEach(p => {
        const d = el('div', 'para'); d.dataset.para = p.k;
        d.innerHTML = `<p><span class="para-k">${p.k}</span>${p.html}</p>`;
        bank.append(d);
      });
      right.append(bank);
      right.append(el('div', 'alts', 'One paragraph is not used.'));
      split.append(left, right); body.append(split);
    }

    body.append(controlBar(part, pid, 'rue'));
    host.append(sec);
  });
  accordionTools('rue', host);
  const firstR = $('#rue-p1'); if (firstR) firstR.classList.add('open');
  // part 7 slots need their initial state
  EXAM.rue.parts[6].questions.forEach(q => refreshSlot(q.n));
}

function refreshSlot(n) {
  const part = EXAM.rue.parts[6];
  const slot = $(`[data-slot="${n}"]`); if (!slot) return;
  const k = S.ans[n];
  const fill = $('.gt-filled', slot);
  if (k) {
    const p = part.paras.find(x => x.k === k);
    fill.innerHTML = `<strong>${k}</strong> – ${p.html}`;
    fill.style.display = '';
    slot.classList.add('full');
  } else {
    fill.innerHTML = ''; fill.style.display = 'none';
    slot.classList.remove('full');
  }
  const used = new Set(part.questions.map(q => S.ans[q.n]).filter(Boolean));
  $$('[data-para]').forEach(d => d.classList.toggle('used', used.has(d.dataset.para) && !part.__revealed));
}

/* ---------------------------------- Listening ---------------------------------- */

function audioBlock(src, label) {
  const box = el('div', 'audio');
  const top = el('div', 'audio-top');
  top.append(el('strong', '', label));
  const sp = el('div'); sp.style.flex = '1'; top.append(sp);
  const plays = el('span', 'plays', `Plays used: ${S.plays[src] || 0} of 2`);
  top.append(plays);
  const rate = el('div', 'rate');
  [0.75, 1, 1.25].forEach(r => {
    const b = el('button', '', r === 1 ? '1×' : r + '×');
    b.type = 'button'; b.setAttribute('aria-pressed', String(r === 1));
    b.addEventListener('click', () => {
      a.playbackRate = r;
      $$('button', rate).forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
    });
    rate.append(b);
  });
  top.append(rate);
  box.append(top);
  const a = el('audio'); a.controls = true; a.preload = 'none'; a.src = src;
  a.addEventListener('play', () => tmAudio(true));
  ['pause', 'ended'].forEach(ev => a.addEventListener(ev, () => tmAudio(false)));
  a.addEventListener('play', () => {
    if (!a.__counted) {
      a.__counted = true;
      S.plays[src] = (S.plays[src] || 0) + 1; save();
      plays.textContent = `Plays used: ${S.plays[src]} of 2`;
      if (S.plays[src] > 2) plays.textContent += ' – over the exam limit';
    }
  });
  a.addEventListener('ended', () => { a.__counted = false; });
  box.append(a);
  return box;
}

function renderListening() {
  $('#lisNote').innerHTML = `<b>A note on the Listening feedback.</b> ${EXAM.listening.note}`;
  const host = $('#lisParts'); host.innerHTML = '';

  EXAM.listening.parts.forEach(part => {
    const { sec, body } = partShell(part, 'listening');
    const pid = 'lis' + part.n;
    part.questions.forEach(q => { q.__partId = pid; q.__part = part; q.__paper = 'listening'; });

    if (part.n === 1) {
      part.__groups = [];
      part.extracts.forEach((ex, i) => {
        body.append(audioBlock(ex.audio, ex.label));
        body.append(el('p', 'setting', ex.setting));
        const qs = ex.qs.map(n => part.questions.find(x => x.n === n));
        qs.forEach(q => body.append(questionCard(q, pid, optionButtons(q), true)));
        const gid = `lis1-ex${i + 1}`;
        part.__groups.push({ id: gid, qs });
        body.append(checkRow(gid, qs, `Both questions for ${ex.label} \u2014 they share one recording`));
      });

    } else if (part.n === 2) {
      body.append(audioBlock(part.audio, 'Part 2 recording'));
      body.append(el('h4', '', part.heading));
      part.questions.forEach(q => {
        const inner = el('div', 'tform');
        inner.append(el('span', '', q.before));
        inner.append(textInput(q));
        inner.append(el('span', '', q.after));
        body.append(questionCard(q, pid, inner));
      });

    } else if (part.n === 3) {
      body.append(audioBlock(part.audio, 'Part 3 recording'));
      part.questions.forEach(q => body.append(questionCard(q, pid, optionButtons(q))));

    } else if (part.n === 4) {
      body.append(audioBlock(part.audio, 'Part 4 recording'));
      const dual = el('div', 'dual');
      [part.taskOne, part.taskTwo].forEach((task, ti) => {
        const col = el('div');
        col.append(el('h4', '', task.title));
        col.append(el('div', 'rubric', task.instruction));
        const ul = el('ul', 'optlist');
        Object.keys(task.options).forEach(k => {
          const li = el('li', '', `<b>${k}</b><span>${task.options[k]}</span>`);
          li.dataset.taskopt = (ti + 1) + k;
          ul.append(li);
        });
        col.append(ul);
        part.questions.filter(q => q.task === ti + 1).forEach(q => {
          q.stem = `Speaker ${q.speaker}`;
          col.append(questionCard(q, pid, letterButtons(q, Object.keys(task.options))));
        });
        dual.append(col);
      });
      body.append(dual);
    }

    body.append(controlBar(part, pid, 'listening'));
    host.append(sec);
  });
  accordionTools('listening', host);
  const firstL = $('#listening-p1'); if (firstL) firstL.classList.add('open');
}

/* ---------------------------------- control bar + checking ---------------------------------- */

function controlBar(part, pid, paper) {
  const bar = el('div', 'bar');
  const check = el('button', 'btn primary', 'Check this part');
  check.type = 'button';
  check.addEventListener('click', () => checkPart(part, pid, paper));
  const clear = el('button', 'btn ghost', 'Clear answers');
  clear.type = 'button';
  clear.addEventListener('click', () => {
    part.questions.forEach(q => { delete S.ans[q.n]; });
    delete S.checked[pid];
    if (part.__revealed) part.__revealed = false;
    save(); rerender(paper); toast('Part cleared');
  });
  const pill = el('span', 'score-pill', '–');
  pill.dataset.pill = pid;
  bar.append(check, clear, pill);
  if (S.checked[pid]) setTimeout(() => checkPart(part, pid, paper, true), 0);
  return bar;
}

function checkPart(part, pid, paper, silent) {
  if (S.mode === 'exam' && !silent && !S.examSubmitted) {
    toast('Exam mode \u2014 use Submit paper at the end');
    return;
  }
  S.checked[pid] = true; part.__revealed = true;
  part.questions.forEach(q => { S.grp['q' + q.n] = { state: 2, sig: groupSig([q]) }; });
  (part.__groups || []).forEach(g => { S.grp[g.id] = { state: 2, sig: groupSig(g.qs) }; });
  save();
  $$('.checkbtn').forEach(b => { if (S.grp[b.dataset.grp]) labelBtn(b, S.grp[b.dataset.grp].state); });

  part.questions.forEach(q => {
    const g = grade(q);
    const card = $(`[data-qcard="${q.n}"]`);
    if (card) {
      card.classList.remove('done-ok','done-no','done-half');
      card.classList.add(g.state === 'ok' ? 'done-ok' : g.state === 'half' ? 'done-half' : 'done-no');
    }
    // lock + colour controls
    $$(`[data-q="${q.n}"]`).forEach(b => {
      if (b.classList.contains('opt') || b.classList.contains('lt')) {
        b.disabled = true;
        if (b.dataset.k === q.answer) b.classList.add('key');
        else if (b.dataset.k === S.ans[q.n]) b.classList.add('miss');
      } else if (b.classList.contains('ti')) {
        b.disabled = true;
        if (g.state === 'ok') b.classList.add('right');
        else if (g.state !== 'half') b.classList.add('wrong');
      }
    });
    const gp = $(`.gap[data-q="${q.n}"]`);
    if (gp) { gp.classList.remove('filled'); gp.classList.add(g.state === 'ok' ? 'right' : 'wrong'); }
    const slot = $(`[data-slot="${q.n}"]`);
    if (slot) {
      slot.classList.remove('full');
      slot.classList.add(g.state === 'ok' ? 'right' : 'wrong');
      const p = (EXAM.rue.parts[6].paras.find(x => x.k === q.answer));
      $('.gt-filled', slot).innerHTML = `<strong>${q.answer}</strong> – ${p.html}`;
      $('.gt-filled', slot).style.display = '';
    }
    renderFeedback(q);
  });

  // part 7: mark the unused paragraph
  if (paper === 'rue' && part.n === 7) {
    $$('[data-para]').forEach(d => {
      d.classList.remove('used');
      if (d.dataset.para === part.extra) {
        d.classList.add('isextra');
        if (!$('.extra-tag', d)) d.insertAdjacentHTML('afterbegin', '<div class="alts extra-tag" style="margin:0 0 6px"><strong style="color:var(--rust)">Not used</strong> – this is the extra paragraph.</div>');
      }
    });
  }
  // listening part 4: highlight keys in the option lists
  if (paper === 'listening' && part.n === 4) {
    part.questions.forEach(q => {
      const li = $(`[data-taskopt="${q.task}${q.answer}"]`);
      if (li) li.classList.add('key');
    });
  }

  const s = partScore(part);
  const pill = $(`[data-pill="${pid}"]`);
  if (pill) pill.textContent = `${s.got} / ${s.max} marks`;
  const chip = $(`#${paper}-p${part.n} .part-score`);
  if (chip) { chip.textContent = `${s.got}/${s.max}`; chip.classList.add('live'); }
  updateCounters();
  if (!silent) {
    const pct = Math.round(s.got / s.max * 100);
    toast(`${part.name.split('–')[0].trim()}: ${s.got}/${s.max} (${pct}%)`);
  }
}


/* ---------- teacher key: a separate window, never on the shared screen ---------- */

function printLink(hash, label, cls) {
  const a = el('a', cls || 'btn primary', label);
  a.href = 'print.html#' + hash;
  a.target = '_blank'; a.rel = 'noopener';
  a.addEventListener('click', e => { e.stopPropagation(); save(); });
  return a;
}

function shareLink(hash, label, cls) {
  const a = el('a', cls || 'btn', label);
  a.href = 'share.html#' + hash;
  a.target = '_blank'; a.rel = 'noopener';
  a.title = 'Opens only this task in a new tab \u2014 safe to share with the learner';
  a.addEventListener('click', e => e.stopPropagation());
  return a;
}

function keyLink(hash, label, cls) {
  const a = el('a', cls || 'tn-btn', label);
  a.href = 'key.html' + (hash ? '#' + hash : '');
  a.target = '_blank';
  a.rel = 'noopener';
  a.title = 'Opens the answer key in a separate window';
  a.addEventListener('click', e => e.stopPropagation());
  return a;
}


/* ------------------------------ shared: collapsible shell ------------------------------ */

function simpleShell(title, sk, group, extraBtn) {
  const sec = el('section', 'part');
  sec.dataset.acc = group;
  const head = el('div', 'part-head');
  head.append(el('span', 'caret', '▸'));
  head.append(el('h3', '', title));
  if (sk) head.append(el('span', 'sk', sk));
  const sp = el('div'); sp.style.flex = '1'; head.append(sp);
  if (extraBtn) head.append(extraBtn);
  head.setAttribute('role', 'button'); head.tabIndex = 0;
  head.addEventListener('click', () => toggleAccordion(sec, group));
  head.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleAccordion(sec, group); }
  });
  sec.append(head);
  const body = el('div', 'part-body');
  sec.append(body);
  return { sec, body };
}

/* ---------------------------------- Writing ---------------------------------- */

function renderWriting() {
  const W = EXAM.writing, host = $('#writingBody');
  host.innerHTML = '';
  host.append(el('div', 'pending', `<b>How this paper is marked.</b> ${W.note}`));

  const p1 = simpleShell(W.part1.title, 'Essay · compulsory', 'writing');
  const g1 = el('div', 'wgrid');
  const l1 = el('div');
  l1.innerHTML = `<p style="font-size:.95rem">${W.part1.prompt}</p>
    <div class="notebox"><h5>${W.part1.notes.heading}</h5>
      <ul>${W.part1.notes.bullets.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="ops"><p><strong>${W.part1.notes.opinionsHeading}</strong></p>${W.part1.notes.opinions.map(o => `<p>${o}</p>`).join('')}</div>
    </div>
    <p style="font-size:.95rem">${W.part1.task}</p>
    <h4 style="margin:18px 0 8px;font-size:1rem;color:var(--part)">Before you hand it in</h4>
    <ul class="checks live">${W.part1.checklist.map((c, i) =>
      `<li><button type="button" class="tick" data-tick="w1-${i}" aria-pressed="false"></button><span>${c}</span></li>`).join('')}</ul>
    <h4 style="margin:18px 0 8px;font-size:1rem;color:var(--no)">What loses marks here</h4>
    <ul class="plainlist">${W.part1.pitfalls.map(c => `<li>${c}</li>`).join('')}</ul>`;
  const r1 = el('div'); r1.append(editorFor('w1', 'Your essay'));
  g1.append(l1, r1); p1.body.append(g1); host.append(p1.sec); wireTicks(l1);

  const p2 = simpleShell(W.part2.title, 'Report, review or letter', 'writing');
  const g2 = el('div', 'wgrid');
  const l2 = el('div', 'taskcards');
  W.part2.options.forEach(o => {
    const c = el('div', 'taskcard');
    c.dataset.task = o.n;
    c.classList.toggle('on', S.drafts.w2choice === o.n);
    c.innerHTML = `<span class="genre">Question ${o.n} · ${o.genre}</span>
      <p style="font-size:.94rem;margin:0 0 8px">${o.prompt}</p>
      <p style="font-size:.9rem;color:var(--ink-3);margin:0 0 10px">${o.detail}</p>
      <div class="alts" style="margin-bottom:10px">Reader: <strong>${o.reader}</strong> · Register: <strong>${o.register}</strong></div>
      <ul class="checks">${o.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <div class="tnote" style="margin-top:11px"><b>Watch out</b>${o.watch}</div>`;
    c.addEventListener('click', () => {
      S.drafts.w2choice = o.n; save();
      $$('.taskcard').forEach(x => x.classList.toggle('on', +x.dataset.task === o.n));
      const lab = $('#w2label'); if (lab) lab.textContent = `Your ${o.genre.toLowerCase()} – Question ${o.n}`;
    });
    l2.append(c);
  });
  const r2 = el('div');
  const chosen = W.part2.options.find(o => o.n === S.drafts.w2choice);
  r2.append(editorFor('w2', chosen ? `Your ${chosen.genre.toLowerCase()} – Question ${chosen.n}` : 'Your answer – choose a question', 'w2label'));
  g2.append(l2, r2); p2.body.append(g2); host.append(p2.sec);

  const p3 = simpleShell('Benchmark scripts', 'Real candidate answers with examiner marks', 'writing');
  p3.body.append(el('div', 'strategy', `<h4>The four subscales</h4>` +
    W.subscales.map(x => `<p style="margin:0 0 5px"><strong>${x.name}</strong> – ${x.q}</p>`).join('')));
  W.samples.forEach(x => {
    const d = el('details', 'samp');
    const avg = Object.values(x.marks).reduce((m, n) => m + n, 0);
    const sk = (typeof SCRIPTS !== 'undefined') ? SCRIPTS['q' + x.q.replace(/\D/g, '') + x.cand.slice(-1)] : null;
    d.innerHTML = `<summary>${x.q} · ${x.cand}<span class="marks">${
      Object.keys(x.marks).map(k => `<span class="mk ${x.marks[k] >= 4 ? 'hi' : x.marks[k] <= 2 ? 'lo' : ''}">${k.split(' ').map(w => w[0]).join('')} ${x.marks[k]}</span>`).join('')
    }<span class="mk">${avg}/20</span></span></summary>
    <div class="inner">
      ${sk ? `<div class="scriptpaper"><div class="sp-head">The candidate's answer \u00B7 ${sk.words} words</div>
        ${sk.paras.map(pp => `<p>${pp}</p>`).join('')}</div>` : ''}
      <h5 class="exh">Examiner's verdict</h5><p>${x.summary}</p>
      <div class="tnote"><b>Use it in class for</b>${x.lesson}</div></div>`;
    p3.body.append(d);
  });
  host.append(p3.sec);

  accordionTools('writing', host);
  p1.sec.classList.add('open');
}

function wireTicks(root) {
  S.ticks = S.ticks || {};
  $$('.tick', root).forEach(b => {
    const k = b.dataset.tick;
    b.setAttribute('aria-pressed', String(!!S.ticks[k]));
    b.addEventListener('click', () => {
      S.ticks[k] = !S.ticks[k]; save();
      b.setAttribute('aria-pressed', String(!!S.ticks[k]));
    });
  });
}

function editorFor(id, label, labelId) {
  const box = el('div');
  box.innerHTML = `<h4 id="${labelId || ''}" style="font-size:1rem;color:var(--part);margin-bottom:9px">${label}</h4>`;
  const ta = el('textarea', 'editor');
  ta.placeholder = 'Start writing…';
  ta.value = S.drafts[id] || '';
  const wc = el('div', 'wc');
  const update = () => {
    const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    wc.className = 'wc' + (n >= 220 && n <= 260 ? ' good' : n > 260 ? ' over' : '');
    wc.innerHTML = `<span class="n">${n}</span> words <span>· target 220–260</span>` +
      (n > 0 && n < 220 ? `<span>· ${220 - n} to go</span>` : '') +
      (n > 260 ? `<span>· ${n - 260} over</span>` : '');
  };
  ta.addEventListener('input', () => { S.drafts[id] = ta.value; save(); update(); });
  update();
  const bar = el('div', 'bar');
  const copy = el('button', 'btn', 'Copy');
  copy.type = 'button';
  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(ta.value).then(() => toast('Copied')).catch(() => toast('Select and copy manually'));
  });
  const clear = el('button', 'btn ghost', 'Clear');
  clear.type = 'button';
  clear.addEventListener('click', () => { ta.value = ''; S.drafts[id] = ''; save(); update(); });
  bar.append(copy, printLink('writing', '\u2399  Save as PDF', 'btn primary'), clear);
  box.append(ta, wc, bar);
  return box;
}

/* ---------------------------------- Speaking ---------------------------------- */

function esc(t) { return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function partInner(p, t) {
  const SP = EXAM.speaking, F = SP.frame;
  const box = el('div');
  box.append(el('p', '', `<span style="font-size:.95rem">${p.what}</span>`));
  box.append(el('div', 'alts', `Assesses: ${p.assesses}`));
  box.append(el('div', '', `<h4 class="minih">Speaking tips</h4>
    <ul class="teachlist">${p.tips.map(x => `<li>${x}</li>`).join('')}</ul>`));

  const ch = el('details', 'collap');
  ch.style.marginTop = '12px';
  ch.innerHTML = `<summary><span class="tagl">“”</span>Speaking Chunks – language for this part</summary>
    <div class="inner"><div class="chunkgrid">${p.chunks.map(c =>
      `<div class="chunkcard"><h5>${c.h}</h5><ul>${c.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div></div>`;
  box.append(ch);

  box.append(el('h4', 'minih', 'Task materials'));

  if (p.n === 1) {
    box.append(el('div', 'framebox', `<b>Interlocutor</b>
      <p class="say">${F.open}</p><p class="say">${F.openThen}</p>
      <p class="stage">${F.warmupNote}</p>
      <ul class="qlist">${F.warmup.map(q => `<li>${q}</li>`).join('')}</ul>`));
    box.append(el('div', 'framebox', `<b>Further questions – ${t.name}</b>
      <ul class="qlist">${t.p1.map(q => `<li>${q}</li>`).join('')}</ul>`));
  }

  if (p.n === 2) {
    box.append(el('div', 'framebox', `<b>Interlocutor</b><p class="say">${F.p2intro}</p>`));
    t.p2.forEach(task => {
      const d = el('details', 'collap');
      d.innerHTML = `<summary><span class="tagl">${task.label}</span>${task.theme}
          <span class="sk nowrap">${task.who} · ${task.task}</span></summary>
        <div class="inner">
          <div class="framebox"><b>Interlocutor – teacher only</b>
            <p class="say">Here are your pictures. They show ${task.show}.</p>
            <p class="say">${task.instruction}</p>
            <p class="stage">${task.who}: 1 minute</p>
            <p class="say">Thank you. ${task.followUp}</p>
            <p class="stage">Partner: approximately 30 seconds</p></div>
          <div class="cand-q"><ul>${task.bullets.map(q => `<li>${q}</li>`).join('')}</ul></div>
          <div class="pics">${task.imgs.map(im =>
            `<figure><img src="${im.src}" alt="${esc(im.alt)}" loading="lazy"></figure>`).join('')}</div>
          <div class="bar sharebar"></div>
        </div>`;
      d.querySelector('.sharebar').append(
        shareLink(`${t.id}-p2-${task.label}`, '↗  Open for the learner – question and pictures only', 'btn primary'));
      box.append(d);
    });
  }

  if (p.n === 3) {
    const k = t.p3;
    const left = k.ideas.slice(0, 2), right = k.ideas.slice(2, 4), bottom = k.ideas[4];
    const d = el('details', 'collap');
    d.innerHTML = `<summary><span class="tagl">${k.label}</span>${k.title}</summary>
      <div class="inner">
        <div class="framebox"><b>Interlocutor – teacher only</b>
          <p class="say">Now, I’d like you to talk about something together for about two minutes. ${k.lead} First you have some time to look at the task.</p>
          <p class="stage">${F.p3pause}</p></div>
        <div class="p3">
          <div class="col">${left.map(i => `<div class="idea">${i}</div>`).join('')}</div>
          <div class="centre">${k.centre}</div>
          <div class="col">${right.map(i => `<div class="idea">${i}</div>`).join('')}</div>
        </div>
        <div class="p3"><div></div><div class="idea">${bottom}</div><div></div></div>
        <div class="p3-stage"><div><strong>Stage 1.</strong> ${k.stage1}</div><div><strong>Stage 2.</strong> ${k.stage2}</div></div>
        <div class="bar sharebar"></div>
      </div>`;
    d.querySelector('.sharebar').append(
      shareLink(`${t.id}-p3`, '↗  Open for the learner – the prompt only', 'btn primary'));
    box.append(d);
  }

  if (p.n === 4) {
    box.append(el('div', 'framebox', `<b>Interlocutor – ${t.p4.title}</b>
      <p class="stage">Use the following questions, in order, as appropriate.</p>
      <ul class="qlist">${t.p4.qs.map(q => `<li>${q}</li>`).join('')}</ul>
      <p class="stage">Follow-up prompts: ${F.p4prompts.join(' · ')}</p>
      <p class="say">${F.end}</p>`));
  }
  return box;
}

function renderSpeaking() {
  const SP = EXAM.speaking, host = $('#speakingBody');
  host.innerHTML = '';
  host.append(el('div', 'strategy', `<h4>Format</h4>${SP.note}<p style="margin:8px 0 0;font-size:.88rem">${SP.frame.threes}</p>`));

  SP.tests.forEach(t => {
    const { sec, body } = simpleShell(t.name, 'Full speaking test · 4 parts · ~15 minutes', 'speaking');
    SP.parts.forEach(p => {
      const d = el('details', 'collap part-in-test');
      d.innerHTML = `<summary><span class="tagl">${p.n}</span>Part ${p.n} – ${p.name}
        <span class="sk nowrap">${p.time}</span></summary><div class="inner"></div>`;
      $('.inner', d).append(partInner(p, t));
      body.append(d);
    });

    const tb = el('div', 'teacheronly');
    tb.innerHTML = `<b>Teacher only</b><p>The full interlocutor frame for ${t.name} \u2014 everything you read aloud, the stage directions and the timing of each turn. It opens in its own tab so it stays off the screen you are sharing, and prints or saves as a PDF from there.</p>`;
    const bar = el('div', 'bar');
    const sl = el('a', 'tn-btn', '\u2197  Open the ' + t.name + ' script');
    sl.href = 'script.html#' + t.id; sl.target = '_blank'; sl.rel = 'noopener';
    sl.addEventListener('click', e => e.stopPropagation());
    bar.append(sl, keyLink(null, '\u2197  Answer key', 'btn'));
    tb.append(bar);
    body.append(tb);
    host.append(sec);
  });

  host.append(markSheet());
  accordionTools('speaking', host);
  const first = $$('[data-acc="speaking"]')[0]; if (first) first.classList.add('open');
}

function bandText(c, v) {
  if (v == null) return '';
  if (c.bands[v]) return c.bands[v];
  return EXAM.speaking.bandGaps[v] || '';
}

function markSheet() {
  const SP = EXAM.speaking;
  const { sec, body } = simpleShell('Assessment criteria – mark sheet', 'Fillable · C1 band descriptors · saves as you go', 'speaking');
  S.marks = S.marks || { a:{}, b:{}, nameA:'', nameB:'', notes:'' };

  body.append(el('div', 'alts', 'The assessor marks the first five scales. The interlocutor gives the Global Achievement mark. Candidates are assessed on their own performance, never in relation to each other. Click a band to see the C1 descriptor.'));

  const names = el('div');
  names.style.cssText = 'display:flex;gap:16px;flex-wrap:wrap;margin:14px 0';
  [['A', 'Candidate A'], ['B', 'Candidate B']].forEach(([k, lab]) => {
    const w = el('div');
    w.innerHTML = `<div class="alts" style="margin-bottom:4px">${lab}</div>`;
    const i = el('input', 'namein');
    i.type = 'text'; i.placeholder = 'Name'; i.value = S.marks['name' + k] || '';
    i.addEventListener('input', () => { S.marks['name' + k] = i.value; save(); });
    w.append(i); names.append(w);
  });
  body.append(names);

  const tbl = el('table', 'marksheet');
  tbl.innerHTML = `<thead><tr><th>Criterion</th><th>Candidate A</th><th>Candidate B</th></tr></thead>`;
  const tb = el('tbody');
  let totals;
  SP.criteria.forEach(c => {
    const tr = el('tr');
    if (c.k === 'ga') tr.classList.add('ga-row');
    tr.append(el('td', 'crit', `${c.name}<small>${c.by}</small>`));
    ['a', 'b'].forEach(cand => {
      const td = el('td');
      const row = el('div', 'scalerow');
      const desc = el('div', 'banddesc');
      const paint = () => {
        const v = S.marks[cand][c.k];
        $$('.sc', row).forEach(x => x.setAttribute('aria-pressed', String(+x.textContent === v)));
        desc.innerHTML = v == null ? '' : `<b>Band ${v}</b> ${bandText(c, v)}`;
      };
      [0, 1, 2, 3, 4, 5].forEach(v => {
        const btn = el('button', 'sc', String(v));
        btn.type = 'button';
        btn.setAttribute('aria-label', `${c.name}, candidate ${cand.toUpperCase()}, band ${v}`);
        btn.addEventListener('click', () => {
          S.marks[cand][c.k] = (S.marks[cand][c.k] === v) ? null : v;
          save(); paint(); totals();
        });
        row.append(btn);
      });
      td.append(row, desc); paint(); tr.append(td);
    });
    tb.append(tr);
  });
  tbl.append(tb); body.append(tbl);

  const tot = el('div', 'totalbar');
  body.append(tot);
  totals = function () {
    const five = SP.criteria.filter(c => c.k !== 'ga');
    const sum = k => five.reduce((n, c) => n + (typeof S.marks[k][c.k] === 'number' ? S.marks[k][c.k] : 0), 0);
    const ga = k => (typeof S.marks[k].ga === 'number' ? S.marks[k].ga : '–');
    tot.innerHTML = `<span>A · analytical <b>${sum('a')}</b> / 25 · global <b>${ga('a')}</b> / 5</span>
      <span>B · analytical <b>${sum('b')}</b> / 25 · global <b>${ga('b')}</b> / 5</span>
      <span class="alts">Cambridge’s conversion to the Scale is not published, so these are raw band totals.</span>`;
  };
  totals();

  const nt = el('textarea', 'notein');
  nt.placeholder = 'Comments to feed back…';
  nt.value = S.marks.notes || '';
  nt.addEventListener('input', () => { S.marks.notes = nt.value; save(); });
  body.append(el('div', '', '<h4 style="font-size:.95rem;color:var(--part);margin:18px 0 6px">Notes</h4>'));
  body.append(nt);

  const bar = el('div', 'bar');
  const cp = el('button', 'btn', 'Copy the mark sheet');
  cp.type = 'button';
  cp.addEventListener('click', () => {
    let t = 'C1 Advanced – Speaking mark sheet\n\n';
    t += `Candidate A: ${S.marks.nameA || '–'}\nCandidate B: ${S.marks.nameB || '–'}\n\n`;
    SP.criteria.forEach(c => { t += `${c.name} (${c.by}): A=${S.marks.a[c.k] ?? '–'}  B=${S.marks.b[c.k] ?? '–'}\n`; });
    t += `\nNotes:\n${S.marks.notes || ''}\n`;
    navigator.clipboard.writeText(t).then(() => toast('Mark sheet copied')).catch(() => toast('Select and copy manually'));
  });
  const cl = el('button', 'btn ghost', 'Clear marks');
  cl.type = 'button';
  cl.addEventListener('click', () => {
    S.marks = { a:{}, b:{}, nameA:'', nameB:'', notes:'' }; save(); renderSpeaking();
  });
  bar.append(cp, printLink('speaking', '\u2399  Save as PDF for the learner', 'btn primary'), cl);
  body.append(bar);
  return sec;
}

/* ---------------------------------- Results ---------------------------------- */

function renderResults() {
  const host = $('#resultsBody'); host.innerHTML = '';
  const r = paperScore('rue'), l = paperScore('listening');
  const got = r.got + l.got, max = r.max + l.max;
  const pct = max ? Math.round(got / max * 100) : 0;
  const circ = 2 * Math.PI * 52;

  const big = el('div', 'bigscore');
  big.innerHTML = `
    <div class="ring">
      <svg width="118" height="118" viewBox="0 0 118 118">
        <circle cx="59" cy="59" r="52" fill="none" stroke="var(--line)" stroke-width="10"></circle>
        <circle cx="59" cy="59" r="52" fill="none" stroke="var(--accent)" stroke-width="10"
          stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct / 100)}"></circle>
      </svg><span>${pct}%</span>
    </div>
    <div class="bd">
      <div class="bdrow"><strong>Reading &amp; Use of English</strong><span>${r.got} / ${r.max} marks</span></div>
      <div class="bdbar"><i style="width:${r.max ? r.got / r.max * 100 : 0}%"></i></div>
      <div class="bdrow"><strong>Listening</strong><span>${l.got} / ${l.max} marks</span></div>
      <div class="bdbar"><i style="width:${l.max ? l.got / l.max * 100 : 0}%;background:var(--deep)"></i></div>
      <div class="bdrow" style="margin-top:6px;font-size:1rem"><strong>Objective total</strong><strong>${got} / ${max} marks</strong></div>
    </div>`;
  host.append(big);
  host.append(el('p', 'notice', 'Raw marks on the two objectively marked papers. Cambridge converts raw scores to the Cambridge English Scale using statistics that are not public, and Writing and Speaking carry equal weight in the real result – so treat this as a progress indicator, not a predicted grade. As a rough working figure, around 60% of the objective marks is usually in the region of a pass.'));

  /* ---- part by part ---- */
  const grid = el('section', 'part always');
  grid.innerHTML = `<div class="part-head static"><h3>Part by part</h3><span class="sk">marks, not just how many questions</span></div>`;
  const gb = el('div', 'part-body');
  ['rue', 'listening'].forEach(paper => {
    gb.append(el('h4', 'minih', EXAM[paper].title));
    const wrap = el('div', 'partgrid');
    EXAM[paper].parts.forEach(p => {
      const sc = partScore(p);
      const pidk = (paper === 'rue' ? 'rue' : 'lis') + p.n;
      const touched = p.questions.some(q => (S.grp['q' + q.n] || {}).state) || S.checked[pidk];
      const ratio = sc.max ? sc.got / sc.max : 0;
      const band = !touched ? 'none' : ratio >= 0.75 ? 'good' : ratio >= 0.5 ? 'mid' : 'low';
      const ans = p.questions.filter(q => S.ans[q.n] != null && S.ans[q.n] !== '').length;
      const card = el('a', 'pcard ' + band);
      card.href = '#' + paper;
      card.addEventListener('click', e => { e.preventDefault(); showPanel(paper);
        const sec = $(`#${paper}-p${p.n}`); if (sec) { sec.classList.add('open'); sec.scrollIntoView({ block:'start', behavior:'smooth' }); } });
      card.innerHTML = `<div class="pc-top"><span class="pc-n">Part ${p.n}</span>
          <span class="pc-score">${touched ? sc.got : '–'}<small>/${sc.max}</small></span></div>
        <div class="pc-name">${p.name.split('–')[1] ? p.name.split('–')[1].trim() : p.name}</div>
        <div class="pc-bar"><i style="width:${touched ? ratio * 100 : 0}%"></i></div>
        <div class="pc-foot">${ans}/${p.questions.length} answered${touched ? ' · ' + Math.round(ratio * 100) + '%' : ' · not checked'}</div>`;
      wrap.append(card);
    });
    gb.append(wrap);
  });
  grid.append(gb); host.append(grid);

  /* ---- review ---- */
  const wrong = [];
  ['rue', 'listening'].forEach(paper => {
    allQuestions(paper).forEach(({ q, part }) => {
      const pidk = (paper === 'rue' ? 'rue' : 'lis') + part.n;
      const seen = (S.grp['q' + q.n] || {}).state || S.checked[pidk] ||
        (part.__groups || []).some(g => g.qs.includes(q) && (S.grp[g.id] || {}).state);
      if (!seen) return;
      const g = grade(q);
      if (g.state !== 'ok') wrong.push({ q, part, paper, g });
    });
  });

  const rev = el('section', 'part always');
  rev.innerHTML = `<div class="part-head static"><h3>Review</h3><span class="sk">${wrong.length} to look at again, with the explanation</span></div>`;
  const rb = el('div', 'part-body');
  if (!wrong.length) {
    rb.append(el('p', '', Object.keys(S.grp || {}).length
      ? 'Nothing wrong in what you have checked so far.'
      : 'Check a question or a part and anything you got wrong will collect here, with its full explanation.'));
  } else {
    wrong.forEach(({ q, part, paper, g }) => {
      const card = el('div', 'rev');
      const yours = S.ans[q.n] == null ? '<em>left blank</em>' : `<b>${esc(String(S.ans[q.n]))}</b>`;
      let h = `<div class="rev-h"><span class="qn">${q.n}</span>
        <span style="font-weight:600">${q.stem || q.lead || q.cue || (q.before ? q.before + ' …' : 'Gap ' + q.n)}</span>
        <span class="where">${EXAM[paper].title} · ${part.name.split('–')[0].trim()} · ${g.marks}/${g.max}</span></div>
        <p class="yours">You put ${yours} · Key <i>${q.answer}</i></p>`;
      if (q.why) h += `<h5>Why that is the answer</h5><p>${q.why}</p>`;
      if (q.whyNot && Object.keys(q.whyNot).length) {
        h += `<h5>Why the others tempt you</h5><ul class="wn">` +
          Object.keys(q.whyNot).map(k => `<li><b class="x">${k}</b>${q.whyNot[k]}</li>`).join('') + `</ul>`;
      }
      if (q.traps) h += `<h5>Where it goes wrong</h5><p>${q.traps}</p>`;
      if (q.tip) h += `<div class="tnote"><b>Teaching moment</b>${q.tip}</div>`;
      card.innerHTML = h;
      rb.append(card);
    });
  }
  rev.append(rb); host.append(rev);

  const bar = el('div', 'bar');
  bar.append(printLink('results', '⎙  Save these results as a PDF', 'btn primary'));
  const reset = el('button', 'btn ghost', 'Reset the whole test');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    if (!confirmInline(reset)) return;
    S = { ans:{}, checked:{}, mode:S.mode, drafts:{}, pick:{}, plays:{}, grp:{}, chk:{} };
    save(); location.reload();
  });
  bar.append(reset);
  host.append(bar);
}

function confirmInline(btn) {
  if (btn.dataset.armed === '1') return true;
  btn.dataset.armed = '1'; btn.textContent = 'Tap again to erase everything';
  setTimeout(() => { btn.dataset.armed = '0'; btn.textContent = 'Reset the whole test'; }, 4000);
  return false;
}

/* ---------------------------------- shell ---------------------------------- */

function updateCounters() {
  const n = Object.keys(S.ans).filter(k => S.ans[k] != null && S.ans[k] !== '').length;
  $('#answered').textContent = n;
  const r = paperScoreChecked('rue'), l = paperScoreChecked('listening');
  $('#rueScoreChip').innerHTML = r.max ? `Score <b>${r.got} / ${r.max}</b> checked` : 'Score <b>–</b>';
  $('#lisScoreChip').innerHTML = l.max ? `Score <b>${l.got} / ${l.max}</b> checked` : 'Score <b>–</b>';
  refreshTags();
}

function rerender(paper) {
  if (paper === 'rue') renderRUE();
  if (paper === 'listening') renderListening();
  updateCounters();
}

function showPanel(name) {
  $$('.panel').forEach(p => p.classList.toggle('on', p.id === 'p-' + name));
  $$('.tab').forEach(t => t.setAttribute('aria-selected', String(t.dataset.panel === name)));
  if (name === 'results') renderResults();
  if (TIMERS[name]) {
    tmPanel = name;
    /* in Exam mode a countdown paper starts the moment you open it */
    if (S.mode === 'exam' && TIMERS[name].dir === 'down' && !tmState(name).run &&
        tmState(name).v === TIMERS[name].secs) { tmState(name).run = true; save(); }
    if (name === 'speaking') paintSpeakingClock();
  }
  paintTimer();
  if (location.hash.slice(1) !== name) history.replaceState(null, '', '#' + name);
  window.scrollTo(0, 0);
}

/* ------------------------- one clock per paper -------------------------
   Each paper keeps its own time and runs independently of the others, in
   Practice and in Exam. R&UE and Writing count down from 90:00; Listening
   counts up and follows the recordings; Speaking is yours to start and stop. */
const TIMERS = {
  rue:       { dir: 'down', secs: PAPER_TIME.rue * 60,     label: 'R&UE' },
  listening: { dir: 'up',                                  label: 'Listening' },
  writing:   { dir: 'down', secs: PAPER_TIME.writing * 60, label: 'Writing' },
  speaking:  { dir: 'up',                                  label: 'Speaking' }
};
let tmInt = null, tmPanel = 'rue';

function tmDir(p) {
  if (p === 'speaking') return tmState('speaking').down ? 'down' : 'up';
  return TIMERS[p].dir;
}
function tmState(p) {
  S.tm = S.tm || {};
  if (!S.tm[p]) S.tm[p] = { v: TIMERS[p].dir === 'down' ? TIMERS[p].secs : 0, run: false };
  return S.tm[p];
}
function fmtClock(sec) {
  sec = Math.max(0, sec);
  return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
}
function paintTimer() {
  const chip = $('#timerChip');
  if (!chip) return;
  if (!TIMERS[tmPanel]) { chip.hidden = true; return; }
  chip.hidden = false;
  const t = tmState(tmPanel);
  $('#timerLabel').textContent = TIMERS[tmPanel].label;
  const out = $('#timer');
  out.textContent = fmtClock(t.v);
  out.classList.toggle('low', tmDir(tmPanel) === 'down' && t.v <= 60);
  $$('#p-speaking .spk-clock .tbtn').forEach(b => {
    b.setAttribute('aria-pressed', String(Number(b.dataset.secs) === (tmState('speaking').down || 0)));
  });
  const b = $('#tStart');
  b.textContent = t.run ? 'Pause' : 'Start';
  b.setAttribute('aria-pressed', String(t.run));
}
function tmTick() {
  let dirty = false;
  Object.keys(TIMERS).forEach(p => {
    const t = tmState(p);
    if (!t.run) return;
    dirty = true;
    if (tmDir(p) === 'down') {
      t.v--;
      if (t.v <= 0) { t.v = 0; t.run = false; toast('Time is up \u2014 ' + TIMERS[p].label); }
    } else t.v++;
  });
  if (dirty) { save(); paintTimer(); }
}
function tmToggle(p) { const t = tmState(p); t.run = !t.run; save(); paintTimer(); }
function tmReset(p) {
  const t = tmState(p);
  t.v = p === 'speaking' ? (t.down || 0) : (TIMERS[p].dir === 'down' ? TIMERS[p].secs : 0);
  t.run = false; save(); paintTimer();
}
/* Speaking: a stopwatch, or a countdown for one part of the test */
function tmPreset(secs) {
  const t = tmState('speaking');
  t.down = secs || 0; t.v = secs || 0; t.run = false;
  save(); paintTimer();
}
function tmAudio(playing) {
  const t = tmState('listening');
  if (playing) { if (!t.run) { t.run = true; save(); paintTimer(); } }
  else if (!$$('audio').some(a => !a.paused && !a.ended)) {
    if (t.run) { t.run = false; save(); paintTimer(); }
  }
}

function paintSpeakingClock() {
  const host = $('#p-speaking');
  if (!host || $('.spk-clock', host)) return;
  const bar = el('div', 'spk-clock');
  bar.append(el('span', 'lab', 'Clock'));
  [['Stopwatch', 0], ['1 min', 60], ['2 min', 120], ['4 min', 240], ['5 min', 300]].forEach(pair => {
    const b = el('button', 'tbtn', pair[0]);
    b.type = 'button'; b.dataset.secs = String(pair[1]);
    b.addEventListener('click', () => { tmPreset(pair[1]); tmPanel = 'speaking'; paintTimer(); });
    bar.append(b);
  });
  bar.append(el('span', 'hint', 'Start and pause it from the clock in the header.'));
  host.prepend(bar);
  paintTimer();
}

function setMode(m) {
  S.mode = m; save();
  $('#m-practice').setAttribute('aria-pressed', String(m === 'practice'));
  $('#m-exam').setAttribute('aria-pressed', String(m === 'exam'));
  if (m === 'exam') {
    $$('[data-acc]').forEach(x => x.classList.add('open'));
    if (TIMERS[tmPanel] && tmDir(tmPanel) === 'down') { tmState(tmPanel).run = true; save(); }
    toast('Exam mode \u2014 all parts open, feedback hidden until you submit. Each paper keeps its own clock.');
  } else {
    toast('Practice mode \u2014 check any part as you go. Each paper keeps its own clock.');
  }
  paintTimer();
}

function submitAll() {
  S.examSubmitted = true;
  EXAM.rue.parts.forEach(p => checkPart(p, 'rue' + p.n, 'rue', true));
  EXAM.listening.parts.forEach(p => checkPart(p, 'lis' + p.n, 'listening', true));
  showPanel('results');
}

function init() {
  $$('.tab').forEach(t => t.addEventListener('click', () => showPanel(t.dataset.panel)));
  $('#m-practice').addEventListener('click', () => setMode('practice'));
  $('#m-exam').addEventListener('click', () => { setMode('exam'); });
  $('#totalChip').innerHTML = `Answered <b id="answered">0</b> / ${TOTAL_Q}`;

  renderRUE();
  renderListening();
  renderWriting();
  renderSpeaking();

  // submit button at the end of each objective paper
  [['#p-rue', 'rue'], ['#p-listening', 'listening']].forEach(([sel, paper]) => {
    const bar = el('div', 'bar');
    const b = el('button', 'btn primary', `Submit the whole ${EXAM[paper].title} paper`);
    b.type = 'button';
    b.addEventListener('click', () => {
      S.examSubmitted = true;
      EXAM[paper].parts.forEach(p => checkPart(p, (paper === 'rue' ? 'rue' : 'lis') + p.n, paper, true));
      toast(`${EXAM[paper].title}: ${paperScore(paper).got} / ${paperScore(paper).max}`);
    });
    const g = el('button', 'btn', 'Go to results');
    g.type = 'button';
    g.addEventListener('click', () => showPanel('results'));
    bar.append(b, g);
    $(sel).append(bar);
  });

  paintSpeakingClock();
  $('#tStart').addEventListener('click', () => tmToggle(tmPanel));
  $('#tReset').addEventListener('click', () => tmReset(tmPanel));
  clearInterval(tmInt); tmInt = setInterval(tmTick, 1000);

  setMode(S.mode || 'practice');
  updateCounters();
  const h = location.hash.slice(1);
  showPanel(['rue','listening','writing','speaking','results'].includes(h) ? h : 'rue');
  window.addEventListener('hashchange', () => {
    const n = location.hash.slice(1);
    if (['rue','listening','writing','speaking','results'].includes(n)) showPanel(n);
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

})();
