/* The TESOL Trainer – sign-in and course access.
   Invite only: learners cannot create their own accounts. The teacher adds
   them, Supabase emails an invitation, and they set a password. */
window.TT = window.TT || {};
(function () {
  'use strict';
  var cfg = window.TT_CONFIG || {};
  var configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  var client = null;

  function sb() {
    if (!configured) return null;
    if (client) return client;
    if (!window.supabase || !window.supabase.createClient) return null;
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    return client;
  }

  var auth = {
    configured: configured,

    async session() {
      var c = sb(); if (!c) return null;
      var r = await c.auth.getSession();
      return r.data ? r.data.session : null;
    },

    async signIn(email, password) {
      var c = sb();
      if (!c) throw new Error('Log-in is not connected yet.');
      var r = await c.auth.signInWithPassword({ email: email, password: password });
      if (r.error) throw r.error;
      return r.data.session;
    },

    async signOut() {
      var c = sb(); if (c) await c.auth.signOut();
    },

    async resetPassword(email) {
      var c = sb();
      if (!c) throw new Error('Not connected yet.');
      var r = await c.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/set-password.html' });
      if (r.error) throw r.error;
    },

    /* the signed-in person: name and role (teacher | student_teacher | english_learner) */
    async profile() {
      var c = sb(); if (!c) return null;
      var s = await auth.session(); if (!s) return null;
      var r = await c.from('profiles').select('id, full_name, role, avatar_url, bio, whatsapp, contact_email').eq('id', s.user.id).single();
      if (r.error) return { id: s.user.id, full_name: s.user.email, role: 'english_learner', avatar_url: null, bio: '', whatsapp: '', contact_email: '' };
      return r.data;
    },

    /* courses this person may open, newest enrolment first */
    async courses() {
      var c = sb(); if (!c) return null;
      var r = await c.from('enrolments')
        .select('course_id, courses ( id, slug, title, kind, summary, href, is_published )')
        .order('granted_at', { ascending: false });
      if (r.error) throw r.error;
      return (r.data || []).map(function (row) { return row.courses; }).filter(Boolean);
    },

    /* lesson-level access, when a learner is given single lessons */
    async lessons(courseId) {
      var c = sb(); if (!c) return null;
      var r = await c.from('lesson_access')
        .select('lesson_id, lessons ( id, slug, title, course_id, position )')
        .eq('course_id', courseId);
      if (r.error) throw r.error;
      return (r.data || []).map(function (row) { return row.lessons; }).filter(Boolean);
    },

    /* send the learner to sign-in unless they are already in */
    async guard() {
      if (!configured) return null;
      var s = await auth.session();
      if (!s) { location.href = '/index.html?next=' + encodeURIComponent(location.pathname + location.search); return null; }
      return s;
    }
  };

  TT.auth = auth;
  TT.sb = sb;
})();
