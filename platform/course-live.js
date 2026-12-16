/* The course copy lives in course-info.js, which is written once and rarely
   changes. The things that change often - dates, price, whether registration
   is open, the form link - live in the database and are set in the admin area.

   This blends the two, so the public pages show whatever Gus last saved
   without anybody needing to deploy. Published courses are readable without
   signing in, so a visitor sees the same dates a learner does. */
window.TT = window.TT || {};
TT.courseLive = (function () {
  'use strict';

  var KEY = 'tt:courselive';
  var rows = null;

  /* what we had last time, so the first paint is not blank */
  try { rows = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { rows = null; }

  function pretty(d) {
    if (!d) return '';
    var dt = new Date(d + 'T12:00:00');
    if (isNaN(dt)) return '';
    return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  var STATUS = {
    preparing: 'In preparation',
    open: 'Open for registration',
    running: 'Running now',
    closed: 'Closed for this intake'
  };

  return {
    pretty: pretty,

    row: function (slug) {
      if (!rows) return null;
      return rows.filter(function (r) { return r.slug === slug; })[0] || null;
    },

    /* a one-line summary of when it runs and what it costs */
    when: function (slug) {
      var r = this.row(slug);
      if (!r) return '';
      var bits = [];
      if (r.starts_on) bits.push('Starts ' + pretty(r.starts_on));
      if (r.schedule_note) bits.push(r.schedule_note);
      if (r.price) bits.push(r.price + (r.installments ? ' (or ' + r.installments + ')' : ''));
      else if (r.installments) bits.push(r.installments);
      return bits.join(' · ');
    },

    /* course-info.js content, with the live fields laid over the top */
    blend: function (slug, info) {
      var r = this.row(slug);
      if (!r) return info;
      var out = Object.assign({}, info);
      if (r.status && STATUS[r.status]) out.status = STATUS[r.status];
      if (r.edition) out.edition = r.edition;

      var when = this.when(slug);
      if (when) {
        out.body = (out.body || []).slice();
        out.body.unshift('<strong>' + when + '</strong>');
      }
      if (r.form_url) out.cta = { label: out.cta && out.cta.label ? out.cta.label : 'Register', href: r.form_url };
      return out;
    },

    /* Resolve at once when we have a cached copy; otherwise wait for the fetch,
       but never for long. The copy on this page comes from course-info.js and
       must show even if the database is slow, unreachable or switched off. */
    async ready() {
      if (rows) { this.load(); return; }        /* refresh quietly for next time */
      var timeout = new Promise(function (r) { setTimeout(r, 1200); });
      await Promise.race([this.load(), timeout]);
    },

    /* fetch and cache */
    async load() {
      if (!(window.TT && TT.auth && TT.auth.configured && TT.sb)) return false;
      var c = TT.sb(); if (!c) return false;
      try {
        var r = await c.from('courses')
          .select('slug, status, starts_on, ends_on, schedule_note, price, installments, form_url, whatsapp_url, edition');
        if (r.error) return false;
        rows = r.data || [];
        try { sessionStorage.setItem(KEY, JSON.stringify(rows)); } catch (e) {}
        return true;
      } catch (e) { return false; }
    }
  };
})();
