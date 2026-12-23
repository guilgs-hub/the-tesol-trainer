/* "Share with the teacher" on every note a learner writes.

   Notes live in the learner's own browser and stay there. This puts a small
   button under each one so a learner can choose to send a single note; only
   what they press is sent, and they can take it back. The teacher sees the
   shared ones gathered in their own Notes page. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};

  var sent = {};        /* note key -> true, read once per lesson */
  var ready = false;
  var isLearner = false;
  var lessonKey = null;

  function css() {
    if (document.getElementById('shnote-css')) return;
    var st = document.createElement('style');
    st.id = 'shnote-css';
    st.textContent = [
      '.shnote{display:flex;align-items:center;gap:9px;margin:5px 0 2px;flex-wrap:wrap}',
      '.shnote button{font:inherit;font-size:.75rem;font-weight:600;cursor:pointer;',
      '  padding:5px 11px;border-radius:999px;border:1px solid var(--line,#e6ded3);',
      '  background:var(--surface,#fff);color:var(--muted,#7a716b);display:inline-flex;',
      '  align-items:center;gap:6px}',
      '.shnote button:hover{border-color:var(--rust,#a55321);color:var(--rust,#a55321)}',
      '.shnote button[disabled]{opacity:.55;cursor:default}',
      '.shnote.is-shared button{border-color:var(--deep,#2f5a54);color:var(--deep,#2f5a54)}',
      '.shnote small{font-size:.74rem;color:var(--muted,#7a716b)}'
    ].join('');
    document.head.appendChild(st);
  }

  /* the heading above a note, so the teacher knows what it answers */
  function headingFor(el) {
    var box = el.closest('.task, .panel, section, article') || el.parentElement;
    var h = box ? box.querySelector('h1, h2, h3, h4') : null;
    return h ? h.textContent.trim().slice(0, 120) : '';
  }

  async function load() {
    if (ready) return;
    ready = true;
    try {
      var s = await TT.auth.session();
      if (!s) return;
      var me = await TT.auth.profile();
      isLearner = !!(me && me.role !== 'teacher');
      if (!isLearner) return;
      var r = await TT.sb().from('shared_notes')
        .select('note_key').eq('user_id', s.user.id).eq('lesson_key', lessonKey);
      if (!r.error) (r.data || []).forEach(function (row) { sent[row.note_key] = true; });
    } catch (e) {}
  }

  async function send(key, el, row) {
    var s = await TT.auth.session();
    if (!s) throw new Error('Log in first.');
    var body = String(el.value || '').trim();
    if (!body) throw new Error('Write something first.');
    var r = await TT.sb().from('shared_notes').upsert({
      user_id: s.user.id, lesson_key: lessonKey, note_key: key,
      heading: headingFor(el), body: body, shared_at: new Date().toISOString()
    }, { onConflict: 'user_id,lesson_key,note_key' });
    if (r.error) throw r.error;
    sent[key] = true;
  }

  async function unsend(key) {
    var s = await TT.auth.session();
    var r = await TT.sb().from('shared_notes').delete()
      .eq('user_id', s.user.id).eq('lesson_key', lessonKey).eq('note_key', key);
    if (r.error) throw r.error;
    delete sent[key];
  }

  function paintOne(el) {
    var key = el.dataset.note;
    if (!key || el.dataset.shWired) return;
    el.dataset.shWired = '1';

    var row = document.createElement('div');
    row.className = 'shnote' + (sent[key] ? ' is-shared' : '');
    var btn = document.createElement('button');
    btn.type = 'button';
    var tell = document.createElement('small');

    function label() {
      btn.textContent = sent[key] ? 'Shared with the teacher' : 'Share with the teacher';
      row.className = 'shnote' + (sent[key] ? ' is-shared' : '');
    }
    label();

    btn.addEventListener('click', async function () {
      btn.disabled = true;
      tell.textContent = '';
      try {
        if (sent[key]) { await unsend(key); tell.textContent = 'Taken back.'; }
        else { await send(key, el); tell.textContent = 'Sent.'; }
        label();
      } catch (e) {
        tell.textContent = e.message || 'Could not send that.';
      }
      btn.disabled = false;
      setTimeout(function () { tell.textContent = ''; }, 2500);
    });

    row.appendChild(btn); row.appendChild(tell);
    if (el.parentNode) el.parentNode.insertBefore(row, el.nextSibling);
  }

  async function paint(root) {
    if (!TT.auth || !TT.auth.configured) return;
    await load();
    if (!isLearner) return;
    css();
    (root || document).querySelectorAll('textarea[data-note]').forEach(paintOne);
  }

  TT.shareNote = {
    start: function (key) {
      lessonKey = key;
      paint(document);
      /* lesson engines redraw a panel at a time, so watch for new notes */
      if (window.MutationObserver) {
        new MutationObserver(function () { paint(document); })
          .observe(document.body, { childList: true, subtree: true });
      }
    },
    paint: paint
  };
})();
