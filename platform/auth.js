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

  /* ?route=direct in the address puts a browser back on the direct route
     and forgets the saved choice. For a machine that switched when it
     should not have. */
  try {
    var asked = new URLSearchParams(location.search).get('route');
    if (asked === 'direct' || asked === 'same-origin') {
      localStorage.setItem(ROUTE_KEY, JSON.stringify({ how: asked, at: Date.now() }));
    } else if (asked === 'reset') {
      localStorage.removeItem(ROUTE_KEY);
    }
  } catch (e) {}

  var route = remembered() || 'direct';
  var baseUrl = route === 'same-origin'
    ? location.origin + '/sb'
    : cfg.supabaseUrl;

  TT.serverRoute = function () { return route; };

  /* Is the direct address reachable?

     This has to be a proper cross-origin request, not a "no-cors" one. An
     office firewall usually answers a blocked address with a page of its
     own saying so, and that page is a perfectly good HTTP response: a
     no-cors request treats it as success and reports the server as
     reachable when it is not. That was the first version of this check, and
     it is why a blocked machine still could not sign in.

     A real request can only be read when the answer came from Supabase
     itself, which sends the header that permits it. A firewall's page does
     not, so the request fails and we learn what we actually wanted to know.
     Any status counts, including a refusal: what is being tested is whether
     the network let us through, not whether the call was allowed. */
  function reachable(url, path) {
    if (!window.AbortController || !window.fetch) return Promise.resolve(true);
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 6000);
    return fetch(url + (path || '/auth/v1/health'),
                 { cache: 'no-store', signal: stop.signal })
      .then(function () { clearTimeout(timer); return true; })
      .catch(function () { clearTimeout(timer); return false; });
  }

  /* Swap to the other route and build a fresh client on it. */
  function useRoute(how) {
    route = how;
    baseUrl = how === 'same-origin' ? location.origin + '/sb' : cfg.supabaseUrl;
    client = null;
    remember(how);
  }

  /* A failure that is the network rather than the server: a wrong password
     comes back as a proper answer, whereas a blocked address throws. */
  function looksBlocked(e) {
    if (!e) return false;
    var m = String(e.message || e).toLowerCase();
    return e.name === 'TypeError' || e.name === 'AbortError' ||
           m.indexOf('fetch') > -1 || m.indexOf('network') > -1 ||
           m.indexOf('load failed') > -1;
  }

  /* Run something, and if it fails because the direct address is blocked,
     move to the spare route and run it once more. This is the surest test
     of all: it is the real call the learner is waiting on. */
  async function viaWorkingRoute(go) {
    try {
      return await go();
    } catch (e) {
      if (route !== 'direct' || !looksBlocked(e)) throw e;
      if (!(await reachable(location.origin, '/favicon.png'))) throw e;
      useRoute('same-origin');
      return await go();
    }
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
      if (!(await reachable(location.origin, '/favicon.png'))) return;
      /* and make sure the spare route actually answers. A request can fail
         for reasons other than a block, and moving somebody onto a route
         that does not work would cost them the live class for nothing. */
      if (!(await reachable(location.origin + '/sb'))) return;
      useRoute('same-origin');
      try { sessionStorage.setItem(TRIED_KEY, '1'); } catch (e) {}
      location.reload();
      return;
    }

    /* on the spare route, go back to the direct one once it works again */
    if (await reachable(cfg.supabaseUrl)) {
      useRoute('direct');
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

  /* The live class rides on a websocket, and the spare route cannot carry
     one: it is an ordinary web proxy. So the live class always speaks to
     the direct address, whatever route the rest of the site is using. On a
     machine that really is blocked this gains nothing, but on one that
     switched when it should not have, it keeps the class working. */
  var liveClient = null;
  TT.sbLive = function () {
    if (!configured) return null;
    if (route === 'direct') return sb();
    if (liveClient) return liveClient;
    if (!window.supabase || !window.supabase.createClient) return null;
    liveClient = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    TT.sbLiveAuth();   /* hand it the token as soon as it exists */
    return liveClient;
  };

  /* hand the live connection the signed-in token, since it keeps its own
     session store and would otherwise connect as a stranger */
  TT.sbLiveAuth = async function () {
    var c = TT.sbLive();
    if (!c || c === client) return c;
    try {
      var s = await TT.auth.session();
      if (s && s.access_token && c.realtime && c.realtime.setAuth) {
        c.realtime.setAuth(s.access_token);
      }
    } catch (e) {}
    return c;
  };

  var auth = {
    configured: configured,

    async session() {
      if (!sb()) return null;
      try {
        return await viaWorkingRoute(async function () {
          var r = await sb().auth.getSession();
          if (r.error) throw r.error;
          return r.data ? r.data.session : null;
        });
      } catch (e) { return null; }
    },

    async signIn(email, password) {
      if (!sb()) throw new Error('Log-in is not connected yet.');
      return viaWorkingRoute(async function () {
        var r = await sb().auth.signInWithPassword({ email: email, password: password });
        if (r.error) throw r.error;
        return r.data.session;
      });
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
