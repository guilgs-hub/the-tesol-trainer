/* The "Lesson completed" button.

   Drops a single control into any lesson page. It knows who is signed in,
   whether this lesson is already marked, and writes the completion that the
   badges are counted from. Signed-out visitors never see it, because there
   is nobody to credit. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};

  var CSS = [
    '.ldone{display:inline-flex;align-items:center;gap:9px;font:inherit;font-size:.86rem;',
    '  font-weight:600;padding:10px 18px;border-radius:999px;cursor:pointer;',
    '  border:1.5px solid currentColor;background:transparent;color:var(--accent-deep,#2f6b4f);',
    '  transition:background .14s,color .14s}',
    '.ldone:hover{background:rgba(0,0,0,.05)}',
    '.ldone[disabled]{opacity:.55;cursor:default}',
    '.ldone .tick{display:inline-flex;width:18px;height:18px;border-radius:50%;',
    '  border:1.5px solid currentColor;align-items:center;justify-content:center;font-size:.7rem}',
    '.ldone.on{background:#2f7a4d;border-color:#2f7a4d;color:#fff}',
    '.ldone.on:hover{background:#276a42}',
    '.ldone.on .tick{background:#fff;color:#2f7a4d;border-color:#fff}',
    '.ldone-wrap{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:26px 0 8px}',
    '.ldone-note{font-size:.82rem;color:var(--muted,#7a716b)}',
    /* the class register a teacher sees instead of a button for themselves */
    '.lclass{margin:18px 0 8px;border:1px solid var(--line,#e6ded3);border-radius:14px;',
    '  background:var(--surface,#fff);padding:16px 18px;max-width:620px}',
    '.lclass h4{margin:0 0 3px;font-size:1rem}',
    '.lclass p.hint{margin:0 0 13px;font-size:.82rem;color:var(--muted,#7a716b)}',
    '.lclass ul{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:4px;',
    '  max-height:270px;overflow:auto}',
    '.lclass li label{display:flex;align-items:center;gap:10px;padding:7px 9px;',
    '  border-radius:9px;cursor:pointer;font-size:.88rem}',
    '.lclass li label:hover{background:var(--mist,#f2ece3)}',
    '.lclass li .was{margin-left:auto;font-size:.72rem;color:var(--muted,#7a716b)}',
    '.lclass .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}',
    '.lclass .mini{font:inherit;font-size:.78rem;background:none;border:0;cursor:pointer;',
    '  color:var(--muted,#7a716b);text-decoration:underline;padding:0}'
  ].join('');

  function styles() {
    if (document.getElementById('ldone-css')) return;
    var el = document.createElement('style');
    el.id = 'ldone-css';
    el.textContent = CSS;
    document.head.appendChild(el);
  }

  TT.lessonDone = {

    /* host: an element to put the button in
       key:  the lesson's catalogue key, e.g. "cae/lesson-08"
       slug: the course it belongs to                                   */
    async mount(opts) {
      if (!opts || !opts.host || !opts.key) return;
      if (!TT.auth || !TT.auth.configured) return;

      var session = null;
      try { session = await TT.auth.session(); } catch (e) {}
      if (!session || !session.user) return;          /* nobody signed in */

      var uid = session.user.id;

      /* a teacher looking around as a learner should not write to anyone */
      var readOnly = false;
      try { readOnly = !!sessionStorage.getItem('tt:viewAs'); } catch (e) {}

      styles();

      /* Marking a lesson done is the teacher's call, not the learner's: it
         feeds the badges and the course progress, so a learner who could
         tick their own would be marking their own homework. The teacher sees
         the class register; everybody else sees nothing at all. */
      var me = null;
      try { me = await TT.auth.profile(); } catch (e) {}
      if (!me || me.role !== 'teacher') return;
      if (readOnly) return;
      return register(opts);

      var done = false;
      try { done = await TT.badges.isDone(uid, opts.key); } catch (e) {}

      var wrap = document.createElement('div');
      wrap.className = 'ldone-wrap';
      var btn = document.createElement('button');
      var note = document.createElement('span');
      note.className = 'ldone-note';
      wrap.appendChild(btn);
      wrap.appendChild(note);
      opts.host.appendChild(wrap);

      function paint() {
        btn.className = 'ldone' + (done ? ' on' : '');
        btn.innerHTML = '<span class="tick">' + (done ? '\u2713' : '') + '</span>' +
          (done ? 'Lesson completed' : 'Mark this lesson completed');
        note.textContent = done
          ? 'Counted towards your badges. Press again to undo.'
          : '';
      }
      paint();

      if (readOnly) {
        btn.disabled = true;
        note.textContent = 'Viewing as a learner, so nothing is saved.';
        return;
      }

      btn.addEventListener('click', async function () {
        btn.disabled = true;
        var want = !done;
        try {
          if (want) await TT.badges.markDone(uid, opts.key, opts.slug);
          else await TT.badges.markUndone(uid, opts.key);
          done = want;
          paint();
          if (want) {
            note.textContent = 'Counted. Check your badges.';
            try {
              var fresh = await TT.badges.forUser(uid);
              note.textContent = 'Counted. You have ' + fresh.total + ' badge' +
                (fresh.total === 1 ? '' : 's') + ' now.';
            } catch (e) {}
          }
        } catch (err) {
          note.textContent = (err && err.message) || 'Could not save that just now.';
        }
        btn.disabled = false;
      });
    }
  };

  /* --------------------------------------------- the class register */
  /* Shown to the teacher in place of the button. Every learner on the
     platform is listed; the ones who already have this lesson are ticked
     when it opens. Saving writes a completion for each learner ticked and
     takes one away from each learner unticked, so a mistake is one click
     to undo. Nothing is ever written against the teacher. */

  async function register(opts) {
    var c = TT.sb();

    var box = document.createElement('div');
    box.className = 'lclass';
    box.innerHTML = '<h4>Mark this lesson completed</h4>' +
      '<p class="hint">Tick everybody who was in this class. It counts ' +
      'towards their badges, not yours.</p><p class="hint" id="lcWait">' +
      'Loading the register\u2026</p>';
    opts.host.appendChild(box);

    var people = [], already = {};
    try {
      var pr = await c.from('profiles').select('id, full_name, role').order('full_name');
      if (pr.error) throw pr.error;
      people = (pr.data || []).filter(function (p) { return p.role !== 'teacher'; });

      var dn = await c.from('lesson_completions')
        .select('user_id').eq('lesson_key', opts.key);
      if (!dn.error) (dn.data || []).forEach(function (r) { already[r.user_id] = true; });
    } catch (e) {
      box.innerHTML = '<h4>Mark this lesson completed</h4><p class="hint">' +
        'The register could not be read just now.</p>';
      return;
    }

    if (!people.length) {
      box.innerHTML = '<h4>Mark this lesson completed</h4>' +
        '<p class="hint">No learners on the platform yet.</p>';
      return;
    }

    var esc = function (t) {
      return String(t == null ? '' : t).replace(/[&<>"]/g, function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch];
      });
    };

    box.innerHTML = '<h4>Mark this lesson completed</h4>' +
      '<p class="hint">Tick everybody who was in this class. It counts ' +
      'towards their badges, not yours.</p><ul>' +
      people.map(function (p) {
        return '<li><label><input type="checkbox" value="' + p.id + '"' +
          (already[p.id] ? ' checked' : '') + '><span>' + esc(p.full_name) + '</span>' +
          (already[p.id] ? '<span class="was">already counted</span>' : '') +
          '</label></li>';
      }).join('') + '</ul>' +
      '<div class="row"><button type="button" class="ldone" id="lcSave">' +
      '<span class="tick"></span>Save the register</button>' +
      '<button type="button" class="mini" id="lcAll">Tick everybody</button>' +
      '<button type="button" class="mini" id="lcNone">Clear</button>' +
      '<span class="ldone-note" id="lcSay"></span></div>';

    var ticks = function () { return [].slice.call(box.querySelectorAll('input[type=checkbox]')); };
    box.querySelector('#lcAll').addEventListener('click', function () {
      ticks().forEach(function (t) { t.checked = true; });
    });
    box.querySelector('#lcNone').addEventListener('click', function () {
      ticks().forEach(function (t) { t.checked = false; });
    });

    var say = box.querySelector('#lcSay');
    box.querySelector('#lcSave').addEventListener('click', async function () {
      var btn = this;
      btn.disabled = true;
      say.textContent = 'Saving\u2026';

      var add = [], drop = [];
      ticks().forEach(function (t) {
        if (t.checked && !already[t.value]) add.push(t.value);
        if (!t.checked && already[t.value]) drop.push(t.value);
      });

      try {
        if (add.length) {
          var rows = add.map(function (id) {
            return { user_id: id, lesson_key: opts.key, course_slug: opts.slug || null };
          });
          var put = await c.from('lesson_completions')
            .upsert(rows, { onConflict: 'user_id,lesson_key' });
          if (put.error) throw put.error;
        }
        if (drop.length) {
          var cut = await c.from('lesson_completions').delete()
            .eq('lesson_key', opts.key).in('user_id', drop);
          if (cut.error) throw cut.error;
        }

        add.forEach(function (id) { already[id] = true; });
        drop.forEach(function (id) { delete already[id]; });

        /* give each of them their badges there and then, so the teacher can
           say in the room what somebody has just earned */
        var won = 0;
        for (var i = 0; i < add.length; i++) {
          try {
            var before = (await c.from('badges').select('code').eq('user_id', add[i])).data || [];
            await TT.badges.forUser(add[i]);
            var after = (await c.from('badges').select('code').eq('user_id', add[i])).data || [];
            won += Math.max(0, after.length - before.length);
          } catch (e) {}
        }

        var bits = [];
        if (add.length) bits.push(add.length + ' credited');
        if (drop.length) bits.push(drop.length + ' taken off');
        if (won) bits.push(won + ' new badge' + (won === 1 ? '' : 's'));
        say.textContent = bits.length ? bits.join(', ') + '.' : 'Nothing changed.';

        box.querySelectorAll('label').forEach(function (l) {
          var t = l.querySelector('input'), w = l.querySelector('.was');
          if (already[t.value] && !w) {
            var m = document.createElement('span');
            m.className = 'was'; m.textContent = 'already counted';
            l.appendChild(m);
          } else if (!already[t.value] && w) { w.remove(); }
        });
      } catch (err) {
        say.textContent = (err && err.message) || 'Could not save that just now.';
      }
      btn.disabled = false;
    });
  }

})();
