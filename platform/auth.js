/* The TESOL Trainer – sign-in and course access.
   Invite only: learners cannot create their own accounts. The teacher adds
   them, Supabase emails an invitation, and they set a password. */
window.TT = window.TT || {};
(function () {
  'use strict';
  var cfg = window.TT_CONFIG || {};
  var configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  var client = null;

  /* ------------------------------------------------- reaching the server

     Some office networks allow this site but block the company that hosts
     its database, which leaves a learner staring at a page that never
     loads. The site can also reach the same server through its own address
     (see the /sb rule in netlify.toml), so when the direct address cannot
     be reached it switches to that and remembers the choice.

     The direct address stays the default: it is faster, and the live class
     needs a websocket, which the indirect route does not carry. The check
     runs once a day, in the background, and a switch costs one reload. */

  var ROUTE_KEY = 'tt:route';     /* "direct" | "same-origin" */
  var TRIED_KEY = 'tt:routeTried';

  function remembered() {
    try {
      var raw = localStorage.getItem(ROUTE_KEY);
      if (!raw) return null;
      var saved = JSON.parse(raw);
      if (!saved || Date.now() - saved.at > 86400000) return null;
      return saved.how;
    } catch (e) { return null; }
  }

  function remember(how) {
    try { localStorage.setItem(ROUTE_KEY, JSON.stringify({ how: how, at: Date.now() })); }
    catch (e) {}
  }

  var route = remembered() || 'direct';
  var baseUrl = route === 'same-origin'
    ? location.origin + '/sb'
    : cfg.supabaseUrl;

  TT.serverRoute = function () { return route; };

  /* Is the direct address reachable? A no-cors request tells us that much
     without the other end having to allow us. A network that drops traffic
     silently will hang, so the question is given a time limit. */
  function reachable(url) {
    if (!window.AbortController || !window.fetch) return Promise.resolve(true);
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 6000);
    return fetch(url + '/auth/v1/health',
                 { mode: 'no-cors', cache: 'no-store', signal: stop.signal })
      .then(function () { clearTimeout(timer); return true; })
      .catch(function () { clearTimeout(timer); return false; });
  }

  async function checkRoute() {
    if (!configured) return;

    /* one switch per visit, so a server that is down cannot start a loop */
    var tried = false;
    try { tried = !!sessionStorage.getItem(TRIED_KEY); } catch (e) {}
    if (tried) return;

    if (route === 'direct') {
      if (await reachable(cfg.supabaseUrl)) { remember('direct'); return; }
      /* before switching, make sure it is that address and not the whole
         network: no point reloading a browser that is simply offline */
      if (!(await reachable(location.origin))) return;
      remember('same-origin');
      try { sessionStorage.setItem(TRIED_KEY, '1'); } catch (e) {}
      location.reload();
      return;
    }

    /* on the indirect route, go back to the direct one once it works again */
    if (await reachable(cfg.supabaseUrl)) {
      remember('direct');
      try { sessionStorage.setItem(TRIED_KEY, '1'); } catch (e) {}
      location.reload();
    }
  }

  if (configured && typeof window !== 'undefined') {
    if (document.readyState === 'complete') setTimeout(checkRoute, 0);
    else window.addEventListener('load', function () { setTimeout(checkRoute, 400); });
  }

  function sb() {
    if (!configured) return null;
    if (client) return client;
    if (!window.supabase || !window.supabase.createClient) return null;
    client = window.supabase.createClient(baseUrl, cfg.supabaseAnonKey);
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
