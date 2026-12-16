/* Printable pages: the Teacher's Guide and the learner handout.
   Opened as a normal page (sheet.html?l=<lesson>&v=teacher|resources),
   because an artifact frame may not open windows with script.          */
(function () {
  'use strict';
  var q = function (k) { var m = location.search.match(new RegExp('[?&]' + k + '=([^&]*)')); return m ? decodeURIComponent(m[1]) : ''; };
  var all = window.TTL_LESSONS || [];
  var L = all.filter(function (x) { return x.id === q('l'); })[0] || all[0];
  var view = q('v') === 'resources' ? 'resources' : 'teacher';
  var root = document.getElementById('sheet');
  if (!L) { root.innerHTML = '<p>Lesson not found.</p>'; return; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function plain(h) { return String(h).replace(/<ts t="\d+">(.*?)<\/ts>/g, '$1'); }
  function fmt(s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
  function tasks() {
    var out = [];
    L.tasks.forEach(function (t) { t.children ? t.children.forEach(function (c) { out.push(c); }) : out.push(t); });
    return out;
  }
  function find(id) { return tasks().filter(function (t) { return t.id === id; })[0]; }
  function head(title, sub) {
    return '<header><img src="' + (window.TTL_LOGO || 'logo.png') + '" alt="The TESOL Trainer"><div>' +
      '<h1>' + esc(title) + '</h1><div class="meta">' + esc(sub) + '</div></div></header>';
  }
  function bullets(items) {
    return '<ul class="bul">' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
  }

  /* ----------------------------------------------------- answer keys */
  var KEY = {};
  KEY.pick = function (t) {
    return bullets(t.options.map(esc)) + '<p class="k-note">No key. Press for the reason behind the choice. ' + esc(t.note || '') + '</p>';
  };
  KEY.discuss = function (t) { return bullets(t.questions.map(plain)); };
  KEY.findfalse = function (t) {
    var bad = t.sentences.filter(function (s) { return !s.ok; })[0];
    return '<div class="k"><b>Answer:</b> ' + esc(bad.t) + '<br><span class="why">' + esc(bad.why) + '</span></div>' +
      (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };
  KEY.match = function (t) {
    var by = {}; t.phrases.forEach(function (p) { by[p.id] = p; });
    return '<table class="rtable"><tbody>' + t.items.map(function (it) {
      return '<tr><td>' + it.l + ' &middot; ' + esc(it.word) + '</td><td>' + esc(by[it.a].text) +
        ' <span class="dim">(sentence ' + by[it.a].inSentence + ')</span></td><td class="ex">' + esc(it.gloss) + '</td></tr>';
    }).join('') + '</tbody></table>' +
      '<p class="k-note"><b>Pronunciation:</b> ' + t.ipa.map(function (p) { return esc(p[0]) + ' ' + esc(p[1]); }).join(' &middot; ') + '</p>' +
      (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };
  KEY.reveal = function (t) {
    return bullets(t.items.map(function (i) {
      return '<b>' + esc(i.h) + '</b> ' + plain(i.t) + (i.ts != null ? ' <span class="dim">[' + fmt(i.ts) + ']</span>' : '');
    })) + (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };
  KEY.statements = function (t) {
    return t.items.map(function (i, n) {
      return '<div class="k"><b>' + String.fromCharCode(65 + n) + '. ' + esc(i.s) + '</b>' +
        bullets(i.rev.map(plain)) + '</div>';
    }).join('');
  };
  KEY.brainstorm = function (t) {
    return '<div class="k"><b>' + esc(t.revealTitle) + '</b>' + bullets(t.reveal.map(esc)) + '</div>' +
      (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };
  KEY.pairwork = function (t) {
    return '<div class="k2">' + Object.keys(t.cards).map(function (k) {
      return '<div><b>' + esc(k) + '</b>' + bullets(t.cards[k].map(esc)) + '</div>';
    }).join('') + '</div>' +
      (t.example ? '<p class="k-note"><b>Example:</b> ' + esc(t.example) + '</p>' : '') +
      (t.examples ? '<div class="k">' + bullets(t.examples.map(esc)) + '</div>' : '');
  };
  KEY.gapfill = function (t) {
    var out = '';
    if (t.stems) out += '<p class="k-note"><b>Words:</b> ' +
      t.stems.map(function (x) { return x.l + ' ' + x.a; }).join(' &middot; ') + '</p>';
    if (t.forms) out += '<table class="rtable"><tbody>' + t.forms.map(function (x) {
      return '<tr><td>' + x.l + ' &middot; ' + esc(x.a) + '</td><td>' + plain(x.s.replace('{gap}', '______')) +
        ' <span class="dim">(' + esc(x.cue) + ')</span></td></tr>';
    }).join('') + '</tbody></table>';
    if (t.sentences) out += '<table class="rtable"><tbody>' + t.sentences.map(function (x) {
      return '<tr><td>' + x.n + ' &middot; ' + esc(x.a) + '</td><td>' + plain(x.text) + '</td></tr>';
    }).join('') + '</tbody></table>';
    return out + (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };

  KEY.letters = function (t) {
    return t.pairs.map(function (p) {
      return '<div class="k"><b>' + p.l + ' &middot; missing letter &ldquo;' + esc(p.letter) + '&rdquo;</b>' +
        bullets(p.words.map(function (w) { return esc(w.w) + ' &ndash; <span class="dim">' + esc(w.s.replace('{w}', w.w)) + '</span>'; })) +
        bullets(p.qs.map(function (q) { return esc(q.q) + ' <b>' + esc(q.a) + '</b> <span class="why">' + esc(q.why) + '</span>'; })) +
        '</div>';
    }).join('') + (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };

  KEY.dialogue = function (t) {
    return '<div class="k">' + t.lines.map(function (ln) {
      return '<p><b>' + esc(ln.sp) + ':</b> ' + ln.t.replace(/\{(\d+)\}/g, function (_, n) {
        var g = t.gaps.filter(function (x) { return String(x.n) === String(n); })[0];
        return '<b class="ans">' + (g ? esc(g.a) : '___') + '</b>';
      }) + '</p>';
    }).join('') + '</div>';
  };

  KEY.cardgame = function (t) {
    return '<p class="k-note"><b>Cards:</b> ' + t.words.map(esc).join(' &middot; ') + '</p>' +
      '<div class="k">' + bullets(t.example.map(esc)) + '</div>';
  };
  KEY.quiz = function (t) {
    return t.groups.map(function (g) {
      return '<p class="k-note"><b>' + esc(g.h) + '</b></p><table class="rtable"><tbody>' +
        g.items.map(function (it, n) {
          var ok = it.o.filter(function (o) { return o.c; })[0];
          return '<tr><td>' + (n + 1) + '</td><td>' + plain(it.q) + '<br><b>' + plain(ok.t) + '</b> ' +
            '<span class="why">' + plain(ok.w) + '</span></td></tr>';
        }).join('') + '</tbody></table>';
    }).join('');
  };
  KEY.guessfirst = function (t) {
    return '<table class="rtable"><tbody>' + t.items.map(function (it) {
      return '<tr><td><b>' + esc(it.w) + '</b>' + (it.ipa ? ' <span class="dim">' + esc(it.ipa) + '</span>' : '') +
        '</td><td>' + esc(it.d) + '</td><td class="ex">' + plain(it.s) + '</td></tr>';
    }).join('') + '</tbody></table>' +
      '<p class="k-note">Learners write their guesses before the definitions are revealed. ' +
      'The definitions are on the learner handout for comparison.</p>' +
      (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };

  KEY.dragmatch = function (t) {
    return '<table class="rtable"><tbody>' + t.pairs.map(function (pr, j) {
      return '<tr><td>' + String.fromCharCode(97 + j) + ' &middot; <b>' + esc(pr.w) + '</b></td>' +
        '<td>' + esc(pr.d) + '</td><td class="ex">' + esc(pr.why || '') + '</td></tr>';
    }).join('') + '</tbody></table>' +
      (t.ipa ? '<p class="k-note"><b>Pronunciation:</b> ' + t.ipa.map(function (x) {
        return esc(x[0]) + ' ' + esc(x[1]); }).join(' &middot; ') + '</p>' : '') +
      (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };

  KEY.vocab = function (t) {
    return '<p class="k-note">' + t.entries.map(function (e) { return esc(e.w); }).join(' &middot; ') + '</p>';
  };
  KEY.spidergram = function (t) {
    return '<table class="rtable"><tbody>' + t.grams.map(function (g) {
      return '<tr><td>a ' + esc(g.noun) + '</td><td>' + g.verbs.map(esc).join(' &middot; ') +
        ' <span class="dim">(one more, e.g. ' + esc(g.extra) + ')</span></td></tr>';
    }).join('') + '</tbody></table>' +
      (t.follow ? '<p class="k-note">Then: ' + esc(t.follow) + '</p>' : '');
  };

  KEY.choose = function (t) {
    return '<table class="rtable"><tbody>' + t.items.map(function (it) {
      return '<tr><td>' + it.l + ' &middot; ' + esc(it.a) + '</td><td>' +
        plain(it.s.replace('{opt}', '<b>' + esc(it.a) + '</b>')) +
        '<br><span class="why">' + esc(it.why) + '</span></td></tr>';
    }).join('') + '</tbody></table>' +
      (t.follow ? '<p class="k-note">Follow-up: ' + esc(t.follow) + '</p>' : '');
  };

  KEY.respond = function (t) {
    return '<p class="k-note">No fixed answers. Each reply uses a different phrase and at least ' +
      t.minWords + ' words. Phrases: ' + t.phrases.map(function (p2) { return esc(p2.w); }).join(' &middot; ') + '</p>' +
      '<div class="k">' + bullets(t.items.map(function (it) {
        return '<b>' + it.l + '</b> ' + esc(it.a);
      })) + '</div>';
  };

  KEY.overview = function () { return ''; };
  KEY.resources = function () { return ''; };

  /* ---------------------------------------------------------- render */
  function resSection(s) {
    if (s.kind === 'vocab') {
      var v = find(s.from); if (!v) return '';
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
    return '<ul class="bul">' + s.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }

  var bar = '<div class="hint"><a class="btn ghost sm" href="index.html">&larr; Back to the lesson</a>' +
    '<button class="btn sm" id="printBtn">Save as PDF</button>' +
    '<span>Use the print dialogue and choose &ldquo;Save as PDF&rdquo;. This bar is not printed.</span></div>';

  if (view === 'resources') {
    var r = find('resources');
    document.title = L.title + ' – lesson resources';
    root.innerHTML = bar + head(L.title + (L.subtitle ? ': ' + L.subtitle : ''), L.level + ' · lesson resources') +
      r.sections.map(function (s) { return '<h2>' + esc(s.h) + '</h2>' + resSection(s); }).join('') +
      '<p class="foot-note">The TESOL Trainer. ' + esc(L.source) + '</p>';
  } else {
    var ov = find('overview');
    document.title = L.title + ' – teacher’s guide';
    root.innerHTML = bar +
      head('Teacher’s Guide', L.title + (L.subtitle ? ': ' + L.subtitle : '') + ' · ' + L.level + ' · ' + L.time) +
      '<p class="lead warn"><b>Teacher\u2019s view.</b> The answers are on this page. If you are sharing your screen, ' +
      'use the PDF of this guide on your own side rather than opening it here.</p>' +
      '<p class="lead">Every task with its full rubric and the answer key.</p>' +
      (ov ? '<h2>At a glance</h2><ul class="plist">' + ov.stages.map(function (s) {
        return '<li><b>Tasks ' + esc(s[0]) + ' · ' + esc(s[1]) + '</b><span>' + esc(s[2]) + '</span></li>';
      }).join('') + '</ul>' : '') +
      tasks().filter(function (t) { return t.type !== 'overview' && t.type !== 'resources'; }).map(function (t) {
        return '<section class="task"><h2>' + (t.num ? 'Task ' + t.num + ' · ' : '') + esc(t.label || t.title) + '</h2>' +
          '<p class="rub"><b>' + esc(t.title) + '</b><br>' + esc(t.rubric) + '</p>' +
          ((KEY[t.type] || function () { return ''; })(t)) + '</section>';
      }).join('') +
      (L.teacher ? '<h2>Procedure notes</h2>' + L.teacher.map(function (s) {
        return '<div class="k"><b>' + esc(s.h) + '</b>' + bullets(s.b) + '</div>';
      }).join('') : '') +
      '<p class="foot-note">The TESOL Trainer. ' + esc(L.source) + '</p>';
  }
  var btn = document.getElementById('printBtn');
  if (btn) btn.addEventListener('click', function () { window.print(); });
  if (view === 'resources' && location.search.indexOf('print=1') > -1) {
    window.addEventListener('load', function () { setTimeout(function () { window.print(); }, 500); });
  }
})();
