/* The teacher's answer key, built from the lesson's own data file.
   One renderer for every lesson: drop a key.html into the folder and it works. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s);
  const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const root = document.getElementById('key');
  if (!root || typeof LESSON === 'undefined') return;

  document.title = "Teacher's key – " + LESSON.title;
  const head = document.getElementById('keyHead');
  if (head) head.innerHTML = '<h1>' + esc(LESSON.title) + '</h1>' +
    '<span class="tag">' + esc(LESSON.series) + '</span>' +
    '<span class="tag">' + esc(LESSON.length) + '</span>';

  function section(a) {
    const s = el('section', 'act');
    s.append(el('h2', '', 'Activity ' + a.n + ' – ' + esc(a.title) +
      (a.skill ? ' <span class="sk">' + esc(a.skill) + '</span>' : '')));
    if (a.instr) s.append(el('p', 'instr', a.instr));
    if (a.note) s.append(el('p', 'tnote', '<b>For the teacher:</b> ' + a.note));

    if (a.type === 'vocab') {
      const t = el('table');
      t.innerHTML = '<thead><tr><th>Item</th><th>Key</th><th>Meaning</th><th>Pronunciation &amp; example</th></tr></thead>';
      const tb = el('tbody');
      a.items.forEach(it => {
        const def = a.defs[it.key.charCodeAt(0) - 97] || '';
        tb.append(el('tr', '', '<td><b>' + esc(it.word) + '</b> <i>' + esc(it.pos || '') + '</i></td>' +
          '<td class="ans">' + esc(it.key) + '</td><td>' + esc(def) + '</td>' +
          '<td><span class="ipa">' + esc(it.ipa || '') + '</span> ' + esc(it.phon || '') +
          '<br><i>' + esc(it.example || '') + '</i></td>'));
      });
      t.append(tb); s.append(t);
    }

    else if (a.type === 'gapfill' || a.type === 'rephrase') {
      const ol = el('ol', 'items');
      a.items.forEach(it => {
        ol.append(el('li', '', '<div class="q">' + (it.s || '') + '</div>' +
          '<div class="a"><b>' + esc(it.a || it.model || '') + '</b></div>' +
          (it.m ? '<div class="m">' + it.m + '</div>' : '')));
      });
      s.append(ol);
    }

    else if (a.type === 'match') {
      const ol = el('ol', 'items');
      a.stems.forEach((st, i) => {
        const k = a.answers[i];
        const end = (a.options.filter(o => o.k === k)[0] || {}).h || '';
        ol.append(el('li', '', '<div class="q">' + st + '</div>' +
          '<div class="a"><b>' + esc(k) + '</b> – ' + end + '</div>' +
          ((a.meanings || [])[i] ? '<div class="m">' + a.meanings[i] + '</div>' : '')));
      });
      s.append(ol);
    }

    else if (a.type === 'text') {
      s.append(el('p', 'a', '<b>Gist question:</b> ' + esc(a.question)));
      s.append(el('p', 'a', '<b>Answer:</b> ' + esc(a.answer)));
      if (a.accept) s.append(el('p', 'm', '<b>Also accept:</b> ' + a.accept.join(' · ')));
      if (a.explain) s.append(el('p', 'm', a.explain));
    }

    else if (a.type === 'gapped') {
      const ol = el('ol', 'items');
      (a.answers || []).forEach((k, i) => ol.append(el('li', '', '<div class="a"><b>' + esc(k) + '</b></div>')));
      s.append(ol);
    }

    else if (a.type === 'discuss') {
      const ul = el('ul', 'prompts');
      (a.prompts || []).forEach(p => {
        ul.append(el('li', '', p.q + (p.sub ? '<ul>' + p.sub.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '')));
      });
      s.append(ul);
      s.append(el('p', 'm', 'No key – speaking. Listen for the target language below.'));
    }
    return s;
  }

  LESSON.activities.forEach(a => root.append(section(a)));

  if (LESSON.target) {
    const s = el('section', 'act');
    s.append(el('h2', '', 'Target language'));
    const ul = el('ul', 'target');
    LESSON.target.forEach(t => ul.append(el('li', '', '<b>' + esc(t.item) + '</b> – ' + t.note)));
    s.append(ul); root.append(s);
  }
})();
