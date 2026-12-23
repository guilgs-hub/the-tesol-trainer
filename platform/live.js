/* The live classroom.
   The teacher opens a lesson and starts a session; learners join with a code.
   The teacher's current task is pushed to every learner, and whatever the
   learners type comes back to the teacher. Nothing here is meant to be kept:
   a session is wiped when it ends, after the teacher exports the record. */
window.TT = window.TT || {};
(function () {
  'use strict';

  function code4() {
    var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)];
    return s;
  }

  TT.live = {
    session: null,
    channel: null,
    role: null,

    /* ---------------- teacher ---------------- */
    async host(lessonKey, onEvent) {
      var c = await TT.sbLiveAuth(); if (!c) throw new Error('Not connected.');
      var s = await TT.auth.session(); if (!s) throw new Error('Log in first.');
      var join = code4();
      var r = await c.from('live_sessions').insert({
        teacher_id: s.user.id, lesson_key: lessonKey, join_code: join,
        current_task: 0, is_open: true
      }).select().single();
      if (r.error) throw r.error;
      this.session = r.data; this.role = 'teacher';
      this._listen(c, r.data.id, onEvent);
      return r.data;
    },

    /* The teacher moves: everyone follows.

       The broadcast goes first and the database write second, on purpose.
       Saving is only so a learner who reloads lands in the right place; if
       it fails, the class should carry on rather than stop. It used to be
       the other way round, and a single failed write took the lesson down
       with it. */
    async setTask(index) {
      if (!this.session || this.role !== 'teacher') return;
      this.session.current_task = index;
      if (this.channel) {
        this.channel.send({ type: 'broadcast', event: 'task', payload: { index: index } });
      }
      try {
        await TT.sbLive().from('live_sessions')
          .update({ current_task: index }).eq('id', this.session.id);
      } catch (e) {}
    },

    async close(keepOpen) {
      if (!this.session) return;
      var c = TT.sbLive();
      if (keepOpen) { if (this.channel) { await c.removeChannel(this.channel); this.channel = null; } return; }
      if (this.channel) this.channel.send({ type: 'broadcast', event: 'closed', payload: {} });
      try { await c.from('live_sessions').update({ is_open: false }).eq('id', this.session.id); }
      catch (e) {}
      if (this.channel) { await c.removeChannel(this.channel); this.channel = null; }
    },

    /* everything the class typed, for the end-of-lesson PDF */
    async record() {
      if (!this.session) return [];
      var c = TT.sbLive();
      var r = await c.from('live_answers')
        .select('user_id, task_key, item_key, value, updated_at, profiles ( full_name )')
        .eq('session_id', this.session.id).order('updated_at');
      return r.error ? [] : r.data;
    },

    /* wipe the session's answers once the teacher has the PDF */
    async wipe() {
      if (!this.session) return;
      var c = TT.sbLive();
      await c.from('live_answers').delete().eq('session_id', this.session.id);
    },

    /* The teacher opens another page: everyone follows.

       current_page arrived in a later migration than the table itself, so
       on a database where that migration was never run this write fails.
       The broadcast is what moves the class, so it happens first and the
       write is allowed to fail quietly. */
    async setPage(url) {
      if (!this.session || this.role !== 'teacher') return;
      this.session.current_page = url;
      if (this.channel) {
        this.channel.send({ type: 'broadcast', event: 'page', payload: { url: url } });
      }
      try {
        var r = await TT.sbLive().from('live_sessions')
          .update({ current_page: url }).eq('id', this.session.id);
        if (r && r.error) throw r.error;
      } catch (e) {
        if (window.console) console.warn('live: current_page not saved -', e.message || e);
      }
    },

    /* pick a running class back up after the page changed */
    async resume(sessionId, role, onEvent) {
      var c = await TT.sbLiveAuth(); if (!c) throw new Error('Not connected.');
      var r = await c.from('live_sessions').select('*').eq('id', sessionId).maybeSingle();
      if (r.error || !r.data || !r.data.is_open) throw new Error('That class is no longer open.');
      this.session = r.data; this.role = role;
      this._listen(c, r.data.id, onEvent);
      return r.data;
    },

    /* the teacher's second screen: watch a class the lesson page is running */
    async watch(sessionId, onEvent) {
      var c = await TT.sbLiveAuth(); if (!c) throw new Error('Not connected.');
      var s = await TT.auth.session(); if (!s) throw new Error('Log in first.');
      var r = await c.from('live_sessions').select('*').eq('id', sessionId).maybeSingle();
      if (r.error || !r.data) throw new Error('That class is not running.');
      if (r.data.teacher_id !== s.user.id) throw new Error('That is not your class.');
      this.session = r.data; this.role = 'teacher';
      this._listen(c, r.data.id, onEvent);
      /* answers typed before this screen opened */
      var past = await c.from('live_answers').select('*').eq('session_id', r.data.id).order('updated_at');
      if (!past.error && onEvent) (past.data || []).forEach(function (row) { onEvent({ type: 'answer', row: row }); });
      return r.data;
    },

    /* ---------------- learner ---------------- */
    async join(joinCode, onEvent) {
      var c = await TT.sbLiveAuth(); if (!c) throw new Error('Not connected.');
      var s = await TT.auth.session(); if (!s) throw new Error('Log in first.');
      var r = await c.from('live_sessions').select('*')
        .eq('join_code', joinCode.toUpperCase()).eq('is_open', true).maybeSingle();
      if (r.error || !r.data) throw new Error('No open class with that code.');
      this.session = r.data; this.role = 'learner';
      await c.from('live_participants').upsert(
        { session_id: r.data.id, user_id: s.user.id, last_seen: new Date().toISOString() },
        { onConflict: 'session_id,user_id' });
      this._listen(c, r.data.id, onEvent);
      return r.data;
    },

    /* A learner's answer travels to the teacher as they type.

       It goes two ways on purpose. The broadcast is what the teacher
       actually watches: it arrives at once and needs nothing switched on in
       the database. The row saved afterwards is only the record, for the
       end-of-lesson export and for a teacher who opens the class late. If
       the save fails the class carries on regardless. */
    async answer(taskKey, itemKey, value) {
      if (!this.session || this.role !== 'learner') return;
      var s = await TT.auth.session(); if (!s) return;

      var row = {
        session_id: this.session.id, user_id: s.user.id,
        task_key: String(taskKey), item_key: String(itemKey),
        value: String(value == null ? '' : value),
        updated_at: new Date().toISOString()
      };

      if (this.channel) {
        this.channel.send({ type: 'broadcast', event: 'answer',
          payload: Object.assign({ name: this._name || '' }, row) });
      }

      try {
        await TT.sbLive().from('live_answers')
          .upsert(row, { onConflict: 'session_id,user_id,task_key,item_key' });
      } catch (e) {}
    },

    /* ---------------- shared ---------------- */
    _listen(c, sessionId, onEvent) {
      var self = this;
      var ch = c.channel('live:' + sessionId, { config: { presence: { key: String(Date.now()) } } });

      ch.on('broadcast', { event: 'task' }, function (m) {
        if (self.role === 'learner' && onEvent) onEvent({ type: 'task', index: m.payload.index });
      });
      ch.on('broadcast', { event: 'page' }, function (m) {
        if (self.role === 'learner' && onEvent) onEvent({ type: 'page', url: m.payload.url });
      });
      /* Everything travels by broadcast.

         This used to listen for database changes instead. That only works
         when the tables have been added to the realtime publication, and
         when they have not, the whole channel is refused: the teacher's
         clicks stopped reaching learners and the learners' typing never
         reached the teacher, even though the connection itself was sound.
         Broadcast needs nothing switched on, and arrives sooner. */
      ch.on('broadcast', { event: 'closed' }, function () {
        if (onEvent) onEvent({ type: 'closed' });
      });
      ch.on('broadcast', { event: 'answer' }, function (m) {
        if (self.role === 'teacher' && onEvent) onEvent({ type: 'answer', row: m.payload });
      });
      ch.on('presence', { event: 'sync' }, function () {
        if (self.role === 'teacher' && onEvent) onEvent({ type: 'roster', state: ch.presenceState() });
      });

      ch.subscribe(async function (status, err) {
        if (onEvent) onEvent({ type: 'status', status: status, error: err || null });
        if (status !== 'SUBSCRIBED') return;
        var s = await TT.auth.session();
        var p = await TT.auth.profile();
        self._name = p ? p.full_name : 'Learner';
        ch.track({ user_id: s ? s.user.id : null, name: self._name,
                  avatar: p ? p.avatar_url : null, role: self.role });

        /* a learner joining midway lands where the class already is */
        if (self.role === 'learner' && self.session && onEvent) {
          if (self.session.current_task != null) {
            onEvent({ type: 'task', index: self.session.current_task });
          }
        }
      });
      this.channel = ch;
    }
  };
})();
