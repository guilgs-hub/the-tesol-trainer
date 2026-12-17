/* Badges, worked out from what a learner has actually done.

   Nothing here is awarded by hand. The counts come from lesson_completions
   and download_log, so a badge can never claim something that did not happen.
   The badges table only records when each one was first earned, which is what
   lets the app mark one as new. */

(function () {
  'use strict';
  var TT = window.TT = window.TT || {};

  /* ---------------------------------------------------------- the badges */
  var LADDERS = [
    { family: 'lessons', metric: 'lessons', icon: 'book', tone: 'teal',
      steps: [
        { n: 1,  code: 'lesson-1',  name: 'Day One',          blurb: 'One lesson down. Everything starts here.' },
        { n: 5,  code: 'lesson-5',  name: 'Baby Steps',       blurb: 'Five lessons in. The habit is forming.' },
        { n: 10, code: 'lesson-10', name: 'Double Digits',    blurb: 'Ten lessons. You are properly under way.' },
        { n: 15, code: 'lesson-15', name: 'Regular Fixture',  blurb: 'Fifteen lessons. You keep turning up.' },
        { n: 20, code: 'lesson-20', name: 'Old Hand',         blurb: 'Twenty lessons. You know how this works now.' },
        { n: 25, code: 'lesson-25', name: 'Unstoppable',      blurb: 'Twenty-five or more. This is who you are.' }
      ] },

    { family: 'downloads', metric: 'downloads', icon: 'magnifier', tone: 'gold',
      steps: [
        { n: 1,  code: 'dl-1',  name: 'First Find',         blurb: 'You went looking and came back with something.' },
        { n: 5,  code: 'dl-5',  name: 'Resource Detective', blurb: 'Five files found. Nothing gets past you.' },
        { n: 10, code: 'dl-10', name: 'Magpie',             blurb: 'Ten files. You take the shiny ones.' },
        { n: 15, code: 'dl-15', name: 'Hoarder of Handouts', blurb: 'Fifteen files. Your folder is getting heavy.' },
        { n: 25, code: 'dl-25', name: 'The Whole Library',  blurb: 'Twenty-five or more. There may be nothing left.' }
      ] },

    { family: 'mocks', metric: 'mocks', icon: 'stopwatch', tone: 'terra',
      steps: [
        { n: 1, code: 'mock-1', name: 'Dress Rehearsal', blurb: 'Your first full paper, under the clock.' },
        { n: 2, code: 'mock-2', name: 'Second Sitting',  blurb: 'Twice through. Less frightening already.' },
        { n: 3, code: 'mock-3', name: 'Hat Trick',       blurb: 'Three papers done.' },
        { n: 4, code: 'mock-4', name: 'Nerves of Steel', blurb: 'Four papers. The timer has stopped bothering you.' },
        { n: 5, code: 'mock-5', name: 'Exam Ready',      blurb: 'Five papers. You know this exam by heart.' }
      ] },

    /* workshops are not running yet; the ladder is here so that the day they
       are, the badges already exist and nothing has to be renamed */
    { family: 'workshops', metric: 'workshops', icon: 'people', tone: 'peach', soon: true,
      steps: [
        { n: 1, code: 'ws-1', name: 'Showed Up',         blurb: 'Your first workshop. Half the battle.' },
        { n: 3, code: 'ws-3', name: 'Face in the Crowd', blurb: 'Three workshops. People know you now.' },
        { n: 5, code: 'ws-5', name: 'Front Row',         blurb: 'Five workshops. You sit at the front.' }
      ] }
  ];

  /* course completion gets one badge per course, named after the course */
  function courseBadge(slug, title) {
    return { code: 'course-' + slug, family: 'courses', icon: 'trophy', tone: 'deep',
             name: title + ' Conquered',
             blurb: 'Every lesson in ' + title + ', finished. The whole thing.' };
  }

  function isMock(key) { return /mock/i.test(key || ''); }

  /* What the teacher has changed in the admin area: name, the line under
     it, and the art. Loaded once per page; until it arrives every badge
     shows the wording and art it was built with. */
  var DEFS = {};

  TT.badges = {

    LADDERS: LADDERS,
    DEFS: DEFS,

    /* fold any override over a badge, and work out its art */
    dressed: function (b) {
      var d = DEFS[b.code];
      if (d) {
        if (d.name)   b.name = d.name;
        if (d.blurb)  b.blurb = d.blurb;
        if (d.icon)   b.icon = d.icon;
        if (d.shape)  b.shape = d.shape;
        if (d.metal)  b.metal = d.metal;
        if (d.enamel) b.enamel = d.enamel;
        if (d.pips != null) b.pips = d.pips;
        if (d.image_url) b.image_url = d.image_url;
        if (d.card_url)  b.card_url  = d.card_url;
        b.edited = true;
      }
      b.art = TT.badgeArtFor ? TT.badgeArtFor(b) : null;
      return b;
    },

    /* read the overrides. Quiet about a store that has no table yet. */
    async loadDefs() {
      if (!TT.auth || !TT.auth.configured) return DEFS;
      try {
        var r = await TT.sb().from('badge_defs')
          .select('code, name, blurb, icon, shape, metal, enamel, pips, image_url, card_url');
        if (!r.error && r.data) {
          r.data.forEach(function (row) { DEFS[row.code] = row; });
        }
      } catch (e) {}
      return DEFS;
    },

    /* everything a learner has done, counted */
    async counts(userId) {
      var out = { lessons: 0, downloads: 0, mocks: 0, workshops: 0,
                  byCourse: {}, done: {}, gate: { all: true, keys: {} } };
      if (!TT.auth || !TT.auth.configured) return out;
      var c = TT.sb();

      var lc = await c.from('lesson_completions')
        .select('lesson_key, course_slug').eq('user_id', userId);
      if (!lc.error && lc.data) {
        lc.data.forEach(function (row) {
          out.done[row.lesson_key] = true;
          if (isMock(row.lesson_key)) out.mocks++;
          else out.lessons++;
          var slug = row.course_slug;
          if (slug) out.byCourse[slug] = (out.byCourse[slug] || 0) + 1;
        });
      }

      var dl = await c.from('download_log').select('id').eq('user_id', userId);
      if (!dl.error && dl.data) out.downloads = dl.data.length;

      /* which lessons this learner has been given, so a course badge is
         measured against those and not against the whole catalogue */
      var ass = await c.from('assignments').select('lesson_key').eq('user_id', userId);
      if (!ass.error && ass.data && ass.data.length) {
        out.gate = { all: false, keys: {} };
        ass.data.forEach(function (row) { out.gate.keys[row.lesson_key] = true; });
      }

      return out;
    },

    /* which badges those counts earn, in display order */
    earned(counts) {
      var list = [];

      LADDERS.forEach(function (lad) {
        if (lad.soon) return;
        var have = counts[lad.metric] || 0;
        lad.steps.forEach(function (st, i) {
          list.push(TT.badges.dressed({
            code: st.code, name: st.name, blurb: st.blurb, family: lad.family,
            icon: lad.icon, tone: lad.tone, need: st.n, have: have, got: have >= st.n,
            step: i + 1, of: lad.steps.length
          }));
        });
      });

      /* One per course. The target is the lessons the learner has actually
         been given, so a course badge means "finished everything opened to
         me". It is held back until the teacher has opened a fair few, so
         nobody conquers a course in their first week; for anything short of
         that the teacher awards it by hand in the admin area. */
      var gate = counts.gate || { all: true, keys: {} };
      (window.TT.COURSES || []).forEach(function (course) {
        var all = (window.TT.CATALOG || []).filter(function (l) {
          return l.course === course.slug && !isMock(l.key) &&
                 (gate.all || gate.keys[l.key]);
        });
        if (all.length < 5) return;
        var done = all.filter(function (l) { return counts.done[l.key]; }).length;
        var b = courseBadge(course.slug, course.title);
        list.push(TT.badges.dressed({
          code: b.code, name: b.name, blurb: b.blurb, family: 'courses',
          icon: b.icon, tone: b.tone, need: all.length, have: done,
          got: done >= all.length, step: 1, of: 1
        }));
      });

      return list;
    },

    /* write down the first time each badge is earned, quietly */
    async record(userId, list) {
      if (!TT.auth || !TT.auth.configured) return {};
      var c = TT.sb();
      var known = {};
      var got = await c.from('badges').select('code, earned_at').eq('user_id', userId);
      if (!got.error && got.data) got.data.forEach(function (r) { known[r.code] = r.earned_at; });

      var fresh = list.filter(function (b) { return b.got && !known[b.code]; });
      if (fresh.length) {
        var rows = fresh.map(function (b) { return { user_id: userId, code: b.code }; });
        var put = await c.from('badges').insert(rows);
        if (!put.error) fresh.forEach(function (b) { known[b.code] = new Date().toISOString(); });
      }
      return known;
    },

    /* the whole picture for one learner, ready to paint */
    async forUser(userId) {
      await this.loadDefs();
      var counts = await this.counts(userId);
      var list = this.earned(counts);
      var when = await this.record(userId, list);
      list.forEach(function (b) { b.earned_at = when[b.code] || null; });
      return { counts: counts, badges: list,
               total: list.filter(function (b) { return b.got; }).length };
    },

    /* ------------------------------------------------- marking a lesson */
    async markDone(userId, lessonKey, courseSlug) {
      var c = TT.sb();
      var r = await c.from('lesson_completions')
        .upsert({ user_id: userId, lesson_key: lessonKey, course_slug: courseSlug || null },
                { onConflict: 'user_id,lesson_key' });
      if (r.error) throw r.error;
      return true;
    },

    async markUndone(userId, lessonKey) {
      var c = TT.sb();
      var r = await c.from('lesson_completions').delete()
        .eq('user_id', userId).eq('lesson_key', lessonKey);
      if (r.error) throw r.error;
      return true;
    },

    async isDone(userId, lessonKey) {
      var c = TT.sb();
      var r = await c.from('lesson_completions').select('lesson_key')
        .eq('user_id', userId).eq('lesson_key', lessonKey);
      return !r.error && r.data && r.data.length > 0;
    },

    /* ------------------------------------------------------- downloads */
    async noteDownload(userId, courseSlug, item) {
      try {
        await TT.sb().from('download_log')
          .insert({ user_id: userId, course_slug: courseSlug || null, item: item || '' });
      } catch (e) { /* a badge is never worth breaking a download over */ }
    }
  };
})();

/* ---------------------------------------------------------------------
   A badge as a picture, for posting somewhere else.
   Drawn on a canvas at 1080 square, which is what Instagram wants and
   LinkedIn is happy with. No server, no upload: the file is made in the
   browser and saved straight to the learner's machine.
   ------------------------------------------------------------------ */
(function () {
  'use strict';
  var TT = window.TT;

  var TONES = {
    teal:  ['#35645e', '#244743', '#f3efe7'],
    gold:  ['#e6b370', '#c98f44', '#3f2d12'],
    terra: ['#d16644', '#a55321', '#fdf3ee'],
    peach: ['#e5a88b', '#c17f5f', '#42281c'],
    deep:  ['#244743', '#152e2b', '#f3efe7']
  };

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function wrap(c, text, x, y, maxW, lh) {
    var words = String(text).split(' '), line = '', lines = [];
    words.forEach(function (w) {
      var test = line ? line + ' ' + w : w;
      if (c.measureText(test).width > maxW && line) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    lines.forEach(function (l, i) { c.fillText(l, x, y + i * lh); });
    return lines.length;
  }

  TT.badgeImage = {

    /* returns a canvas with the badge drawn on it */
    draw: function (badge, who) {
      var S = 1080;
      var cv = document.createElement('canvas');
      cv.width = S; cv.height = S;
      var c = cv.getContext('2d');
      var tone = TONES[badge.tone] || TONES.teal;

      /* ground */
      c.fillStyle = tone[1];
      c.fillRect(0, 0, S, S);
      var g = c.createLinearGradient(0, 0, S, S);
      g.addColorStop(0, tone[0]);
      g.addColorStop(1, tone[1]);
      c.fillStyle = g;
      c.fillRect(0, 0, S, S);

      /* a quiet ring behind the mark */
      c.strokeStyle = 'rgba(255,255,255,.14)';
      c.lineWidth = 2;
      [300, 360, 420].forEach(function (r) {
        c.beginPath(); c.arc(S / 2, 400, r, 0, Math.PI * 2); c.stroke();
      });

      c.fillStyle = tone[2];
      c.textAlign = 'center';

      /* the name */
      c.font = '600 72px "Zilla Slab", Georgia, serif';
      var lines = wrap(c, badge.name, S / 2, 700, 860, 84);

      /* the line under it */
      c.font = '400 34px Inter, system-ui, sans-serif';
      c.globalAlpha = .82;
      wrap(c, badge.blurb, S / 2, 700 + lines * 84 + 26, 800, 46);
      c.globalAlpha = 1;

      /* who, and where from */
      c.font = '600 28px Inter, system-ui, sans-serif';
      c.globalAlpha = .7;
      if (who) c.fillText(who, S / 2, 150);
      c.fillText('thetesoltrainer.com', S / 2, S - 70);
      c.globalAlpha = 1;

      return { canvas: cv, tone: tone };
    },

    /* drop the badge's own art into the middle, at picture size */
    async withIcon(badge, who) {
      var made = this.draw(badge, who);
      var art = badge.art || (TT.badgeArtFor ? TT.badgeArtFor(badge) : null);
      var own = badge.image_url || (art && art.image_url);

      var url, revoke = false;
      if (own) {
        url = own;
      } else {
        var svg = art && TT.badgeArt ? TT.badgeArt(art, 380) : TT.icon(badge.icon, 24);
        if (!svg) return made.canvas;
        url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
        revoke = true;
      }

      await new Promise(function (done) {
        var img = new Image();
        /* an uploaded picture comes from the file store, so it has to be
           fetched in a way that still lets the canvas be saved */
        if (own) img.crossOrigin = 'anonymous';
        img.onload = function () {
          made.canvas.getContext('2d').drawImage(img, 1080 / 2 - 190, 400 - 190, 380, 380);
          if (revoke) URL.revokeObjectURL(url);
          done();
        };
        img.onerror = function () { if (revoke) URL.revokeObjectURL(url); done(); };
        img.src = url;
      });
      return made.canvas;
    },

    /* The picture as a file, which is what both saving and sharing need.
       When the teacher has uploaded a card for this badge, that is the
       picture: it is fetched as it stands rather than redrawn, so what a
       learner posts is exactly the artwork that was made for it. */
    async file(badge, who) {
      var own = badge.card_url || (badge.art && badge.art.card_url);
      if (own) {
        try {
          var got = await fetch(own, { mode: 'cors', cache: 'no-store' });
          if (got.ok) {
            var blob = await got.blob();
            var ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
            var nm = 'badge-' + String(badge.code).replace(/[^a-z0-9-]/gi, '-') + '.' + ext;
            return { canvas: null, blob: blob, name: nm,
                     file: (typeof File === 'function')
                       ? new File([blob], nm, { type: blob.type }) : null };
          }
        } catch (e) {
          /* fall through and draw one, rather than leave them with nothing */
        }
      }

      var cv = await this.withIcon(badge, who);
      var blob = await new Promise(function (done) {
        if (cv.toBlob) cv.toBlob(done, 'image/png');
        else done(null);
      });
      var name = 'badge-' + String(badge.code).replace(/[^a-z0-9-]/gi, '-') + '.png';
      if (!blob) return { canvas: cv, blob: null, name: name };
      return { canvas: cv, blob: blob, name: name,
               file: (typeof File === 'function')
                 ? new File([blob], name, { type: 'image/png' }) : null };
    },

    /* save it to the learner's machine */
    async download(badge, who) {
      var made = await this.file(badge, who);
      var a = document.createElement('a');
      a.download = made.name;
      if (made.blob) {
        var url = URL.createObjectURL(made.blob);
        a.href = url;
        a.click();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      } else if (made.canvas) {
        a.href = made.canvas.toDataURL('image/png');
        a.click();
      }
    },

    /* Can this device hand the picture straight to another app? On a phone
       that means Instagram, WhatsApp and the rest in one tap. */
    canShare: function () {
      try {
        return !!(navigator.share && navigator.canShare &&
          typeof File === 'function' &&
          navigator.canShare({ files: [new File([new Blob()], 'a.png', { type: 'image/png' })] }));
      } catch (e) { return false; }
    },

    /* Pass it to whatever the person picks. Returns false when they close
       the sheet without choosing, so nothing is reported as shared. */
    async share(badge, who) {
      var made = await this.file(badge, who);
      if (!made.file) return false;
      try {
        await navigator.share({
          files: [made.file],
          title: badge.name,
          text: badge.name + ' \u2014 earned at The TESOL Trainer. ' +
                'https://thetesoltrainer.com/'
        });
        return true;
      } catch (e) {
        if (e && e.name === 'AbortError') return false;
        throw e;
      }
    },

    /* LinkedIn takes a link and writes the post around it */
    linkedInUrl: function (badge) {
      return 'https://www.linkedin.com/sharing/share-offsite/?url=' +
        encodeURIComponent('https://thetesoltrainer.com/');
    }
  };
})();

/* ---------------------------------------------------------------------
   What the teacher can do: see everyone's badges, award one by hand for
   something the platform cannot count (a workshop, a piece of work), and
   withdraw one. A hand-awarded badge is marked, so it is never confused
   with one that was earned by the counting.
   ------------------------------------------------------------------ */
(function () {
  'use strict';
  var TT = window.TT;

  TT.badgeAdmin = {

    /* every badge row on the platform, keyed by learner */
    async all() {
      var r = await TT.sb().from('badges')
        .select('user_id, code, earned_at, manual, note')
        .order('earned_at', { ascending: false });
      if (r.error) throw r.error;
      var by = {};
      (r.data || []).forEach(function (row) {
        (by[row.user_id] = by[row.user_id] || []).push(row);
      });
      return by;
    },

    /* the full list of badge codes the platform knows about */
    catalogue() {
      var out = [];
      TT.badges.LADDERS.forEach(function (lad) {
        lad.steps.forEach(function (st, i) {
          out.push(TT.badges.dressed({
            code: st.code, name: st.name, blurb: st.blurb,
            family: lad.family, icon: lad.icon, tone: lad.tone,
            need: st.n, soon: !!lad.soon, step: i + 1, of: lad.steps.length }));
        });
      });
      (window.TT.COURSES || []).forEach(function (c) {
        out.push(TT.badges.dressed({
          code: 'course-' + c.slug, name: c.title + ' Conquered',
          blurb: 'Every lesson in ' + c.title + ', finished.',
          family: 'courses', icon: 'trophy', tone: 'deep', need: null,
          step: 1, of: 1 }));
      });
      return out;
    },

    /* save a badge's wording and art, or put it back to how it was built */
    async save(code, fields) {
      var row = { code: code };
      ['name', 'blurb', 'icon', 'shape', 'metal', 'enamel'].forEach(function (k) {
        row[k] = fields[k] == null ? null : String(fields[k]);
      });
      row.pips = fields.pips == null || fields.pips === '' ? null : Number(fields.pips);
      /* the artwork is uploaded on its own and is not touched here */
      var had = TT.badges.DEFS[code];
      if (had && had.image_url) row.image_url = had.image_url;
      if (had && had.card_url)  row.card_url  = had.card_url;
      var r = await TT.sb().from('badge_defs').upsert(row, { onConflict: 'code' });
      if (r.error) throw r.error;
      TT.badges.DEFS[code] = row;
    },

    /* ------------------------------------------------- your own artwork */
    /* The file goes in the public badge-art bucket under the badge's own
       code, so uploading again replaces what was there. The address is
       stamped so a browser that has the old one does not keep showing it. */
    async setImage(code, file, slot) {
      slot = slot === 'card_url' ? 'card_url' : 'image_url';
      var spec = slot === 'card_url' ? TT.badgeCardFile : TT.badgeFile;
      var wrong = spec.check(file);
      if (wrong) throw new Error(wrong);

      var c = TT.sb();
      var stem = code + (slot === 'card_url' ? '-card' : '');
      var ext = spec.exts[file.type] || 'png';
      var path = stem + '.' + ext;

      /* a slot holds one picture, so clear any left in another format */
      var others = Object.keys(spec.exts).map(function (t) { return stem + '.' + spec.exts[t]; })
        .filter(function (n) { return n !== path; });
      try { await c.storage.from('badge-art').remove(others); } catch (e) {}

      var up = await c.storage.from('badge-art')
        .upload(path, file, { upsert: true, contentType: file.type, cacheControl: '3600' });
      if (up.error) throw up.error;

      var url = c.storage.from('badge-art').getPublicUrl(path).data.publicUrl +
        '?v=' + Date.now();

      var patch = { code: code };
      patch[slot] = url;
      var r = await c.from('badge_defs').upsert(patch, { onConflict: 'code' });
      if (r.error) throw r.error;

      TT.badges.DEFS[code] = Object.assign({}, TT.badges.DEFS[code], patch);
      return url;
    },

    async clearImage(code, slot) {
      slot = slot === 'card_url' ? 'card_url' : 'image_url';
      var spec = slot === 'card_url' ? TT.badgeCardFile : TT.badgeFile;
      var stem = code + (slot === 'card_url' ? '-card' : '');
      var c = TT.sb();
      var names = Object.keys(spec.exts).map(function (t) { return stem + '.' + spec.exts[t]; });
      try { await c.storage.from('badge-art').remove(names); } catch (e) {}

      var patch = {};
      patch[slot] = null;
      var r = await c.from('badge_defs').update(patch).eq('code', code);
      if (r.error) throw r.error;
      if (TT.badges.DEFS[code]) TT.badges.DEFS[code][slot] = null;
    },

    async reset(code) {
      try { await TT.badgeAdmin.clearImage(code, 'image_url'); } catch (e) {}
      try { await TT.badgeAdmin.clearImage(code, 'card_url'); } catch (e) {}
      var r = await TT.sb().from('badge_defs').delete().eq('code', code);
      if (r.error) throw r.error;
      delete TT.badges.DEFS[code];
    },

    async award(userId, code, note) {
      var r = await TT.sb().from('badges').upsert(
        { user_id: userId, code: code, manual: true, note: note || '' },
        { onConflict: 'user_id,code' });
      if (r.error) throw r.error;
    },

    async withdraw(userId, code) {
      var r = await TT.sb().from('badges').delete().eq('user_id', userId).eq('code', code);
      if (r.error) throw r.error;
    }
  };
})();
