/* Who the learners are, what they were given, what they have done. */
window.TT = window.TT || {};
TT.students = {
  async list() {
    var c = TT.sb(); if (!c) return [];
    var r = await c.from('profiles').select('id, full_name, role, avatar_url').order('full_name');
    if (r.error) throw r.error;
    return (r.data || []).filter(function (p) { return p.role !== 'teacher'; });
  },
  async assignments(userId) {
    var c = TT.sb();
    var q = c.from('assignments').select('user_id, lesson_key, assigned_at, note');
    if (userId) q = q.eq('user_id', userId);
    var r = await q;
    return r.error ? [] : (r.data || []);
  },
  async progress(userId) {
    var c = TT.sb();
    var q = c.from('progress').select('user_id, lesson_key, updated_at, state');
    if (userId) q = q.eq('user_id', userId);
    var r = await q.order('updated_at', { ascending: false });
    return r.error ? [] : (r.data || []);
  },
  async enrolments(userId) {
    var c = TT.sb();
    var r = await c.from('enrolments').select('course_id, courses ( slug )').eq('user_id', userId);
    if (r.error) return [];
    return (r.data || []).map(function (x) { return x.courses && x.courses.slug; }).filter(Boolean);
  },
  async one(userId) {
    var c = TT.sb();
    var r = await c.from('profiles').select('id, full_name, role, avatar_url').eq('id', userId).maybeSingle();
    return r.error ? null : r.data;
  },
  async assign(userId, lessonKey) {
    var c = TT.sb();
    var s = await TT.auth.session();
    var r = await c.from('assignments').upsert(
      { user_id: userId, lesson_key: lessonKey, assigned_by: s ? s.user.id : null },
      { onConflict: 'user_id,lesson_key' });
    if (r.error) throw r.error;
  },
  async unassign(userId, lessonKey) {
    var c = TT.sb();
    var r = await c.from('assignments').delete().eq('user_id', userId).eq('lesson_key', lessonKey);
    if (r.error) throw r.error;
  }
};
