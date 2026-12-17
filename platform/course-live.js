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

  function ordinal(n) {
    if (n > 3 && n < 21) return n + 'th';
    return n + ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th');
  }
  function pretty(d) {
    if (!d) return '';
    var dt = new Date(d + 'T12:00:00');
    if (isNaN(dt)) return '';
    return dt.toLocaleDateString('en-GB', { month: 'long' }) + ' ' +
           ordinal(dt.getDate()) + ', ' + dt.getFullYear();
  }

  /* ---- reading a weekday and a time out of the schedule note ----
     "Tuesdays, 5pm - 6:30pm" and the shapes near it. Anything this cannot
     read falls back to an all-day entry on the start date, which is always
     better than a confidently wrong time in someone's calendar. */
  var DAYS = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 };
  var BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

  function readSchedule(note) {
    if (!note) return null;
    var low = String(note).toLowerCase();
    var day = null;
    Object.keys(DAYS).forEach(function (name) { if (low.indexOf(name) > -1) day = DAYS[name]; });

    /* times: 5pm, 5.30pm, 5:30pm, 17:00 */
    var re = /(\d{1,2})[:.]?(\d{2})?\s*(am|pm)?/g, found = [], m;
    while ((m = re.exec(low))) {
      var h = +m[1], min = m[2] ? +m[2] : 0, ap = m[3];
      if (h > 23 || min > 59) continue;
      if (ap === 'pm' && h < 12) h += 12;
      if (ap === 'am' && h === 12) h = 0;
      if (!ap && h < 8) continue;                 /* a bare "6" is more likely a count than 6am */
      found.push(h * 60 + min);
      if (found.length === 2) break;
    }
    if (!found.length) return day == null ? null : { day: day };
    var start = found[0], end = found.length > 1 && found[1] > found[0] ? found[1] : found[0] + 90;
    return { day: day, start: start, end: end };
  }

  function stamp(dt) {
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return dt.getFullYear() + p2(dt.getMonth() + 1) + p2(dt.getDate()) +
      'T' + p2(dt.getHours()) + p2(dt.getMinutes()) + '00';
  }
  function dayStamp(dt) {
    var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    return dt.getFullYear() + p2(dt.getMonth() + 1) + p2(dt.getDate());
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
      if (r.ends_on) bits.push('until ' + pretty(r.ends_on));
      if (r.schedule_note) bits.push(r.schedule_note);
      if (r.price) bits.push(r.price + (r.installments ? ' (or ' + r.installments + ')' : ''));
      else if (r.installments) bits.push(r.installments);
      return bits.join(' \u00B7 ');
    },

    /* a Google Calendar link for the course, or '' when there is no date */
    calendarUrl: function (slug, title) {
      var r = this.row(slug);
      if (!r || !r.starts_on) return '';
      var sch = readSchedule(r.schedule_note);
      var first = new Date(r.starts_on + 'T12:00:00');
      if (isNaN(first)) return '';

      /* if the note names a weekday, move to the first one on or after the start */
      if (sch && sch.day != null) {
        var shift = (sch.day - first.getDay() + 7) % 7;
        first.setDate(first.getDate() + shift);
      }

      var dates, timed = !!(sch && sch.start != null);
      if (timed) {
        var a = new Date(first); a.setHours(Math.floor(sch.start / 60), sch.start % 60, 0, 0);
        var b = new Date(first); b.setHours(Math.floor(sch.end / 60), sch.end % 60, 0, 0);
        dates = stamp(a) + '/' + stamp(b);
      } else {
        var nextDay = new Date(first); nextDay.setDate(nextDay.getDate() + 1);
        dates = dayStamp(first) + '/' + dayStamp(nextDay);
      }

      var detail = [];
      if (r.ends_on) detail.push('Runs until ' + pretty(r.ends_on) + '.');
      if (r.schedule_note) detail.push(r.schedule_note);
      if (r.price) detail.push(r.price + (r.installments ? ' (or ' + r.installments + ')' : ''));
      detail.push('https://thetesoltrainer.com/course.html?c=' + slug);

      var q = [
        'action=TEMPLATE',
        'text=' + encodeURIComponent(title + ' \u00B7 The TESOL Trainer'),
        'dates=' + dates,
        'details=' + encodeURIComponent(detail.join('\n')),
        'location=' + encodeURIComponent('Online')
      ];
      if (sch && sch.day != null) {
        /* A repeat with no end fills somebody's calendar for ever. UNTIL
           closes it on the last day of the course, and the rule requires
           that moment in UTC, so it is built from the date in UTC rather
           than from the reader's own clock. */
        var rule = 'RRULE:FREQ=WEEKLY;BYDAY=' + BYDAY[sch.day];
        var last = r.ends_on ? new Date(r.ends_on + 'T12:00:00Z') : null;
        if (last && !isNaN(last)) {
          rule += ';UNTIL=' + r.ends_on.replace(/-/g, '') + 'T235959Z';
        }
        q.push('recur=' + encodeURIComponent(rule));
      }
      return 'https://calendar.google.com/calendar/render?' + q.join('&');
    },

    /* the three parts of the line, for the box on a course page */
    whenParts: function (slug) {
      var r = this.row(slug);
      if (!r) return null;
      var out = [];
      if (r.starts_on) out.push(['Starts', pretty(r.starts_on)]);
      if (r.ends_on) out.push(['Ends', pretty(r.ends_on)]);
      if (r.schedule_note) out.push(['When', r.schedule_note]);
      if (r.price || r.installments) {
        out.push(['Price', r.price
          ? r.price + (r.installments ? '<small>or ' + r.installments + '</small>' : '')
          : r.installments]);
      }
      return out.length ? out : null;
    },

    /* course-info.js content, with the live fields laid over the top */
    blend: function (slug, info) {
      var r = this.row(slug);
      if (!r) return info;
      var out = Object.assign({}, info);
      if (r.status && STATUS[r.status]) out.status = STATUS[r.status];
      if (r.edition) out.edition = r.edition;

      out.whenParts = this.whenParts(slug);
      out.calendarUrl = this.calendarUrl(slug, info.title || slug);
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
