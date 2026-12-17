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
    '.ldone-note{font-size:.82rem;color:var(--muted,#7a716b)}'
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
})();
