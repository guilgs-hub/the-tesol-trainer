/* Resources: one folder per course, holding uploaded files and links.
   Access is by course enrolment, so a learner put on C1 Advanced sees the
   C1 Advanced folder and nothing else. Files live in a private Supabase
   Storage bucket and are handed out as signed URLs that expire in an hour. */
window.TT = window.TT || {};
TT.resources = (function () {
  'use strict';

  var BUCKET = 'resources';

  function slugify(name) {
    return String(name)
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z0-9.\-_ ]/g, '')
      .replace(/\s+/g, '-')
      .slice(-120) || 'file';
  }

  return {
    /* every course row, with its admin fields */
    async courses() {
      var c = TT.sb(); if (!c) return [];
      var r = await c.from('courses')
        .select('id, slug, title, kind, summary, href, status, starts_on, ends_on, schedule_note, price, installments, form_url, whatsapp_url, edition, position')
        .order('position');
      if (r.error) throw r.error;
      return r.data || [];
    },

    /* the courses this person may open: all of them for the teacher */
    async mine() {
      var c = TT.sb(); if (!c) return [];
      var me = await TT.auth.profile();
      var all = await this.courses();
      if (me && me.role === 'teacher') return all;
      var r = await c.from('enrolments').select('course_id');
      if (r.error) return [];
      var ids = (r.data || []).map(function (e) { return e.course_id; });
      return all.filter(function (x) { return ids.indexOf(x.id) > -1; });
    },

    async list(courseId) {
      var c = TT.sb(); if (!c) return [];
      var r = await c.from('resources')
        .select('id, kind, title, note, url, path, bytes, mime, position, created_at')
        .eq('course_id', courseId)
        .order('position').order('created_at');
      if (r.error) throw r.error;
      return r.data || [];
    },

    async addLink(courseId, title, url, note) {
      var c = TT.sb();
      var r = await c.from('resources').insert({
        course_id: courseId, kind: 'link', title: title, url: url, note: note || ''
      }).select().single();
      if (r.error) throw r.error;
      return r.data;
    },

    /* file goes to Storage first, then the row that points at it */
    async addFile(courseSlug, courseId, file, title, note, onProgress) {
      var c = TT.sb();
      var key = courseSlug + '/' + Date.now().toString(36) + '-' + slugify(file.name);
      if (onProgress) onProgress('uploading');
      var up = await c.storage.from(BUCKET).upload(key, file, {
        cacheControl: '3600', upsert: false, contentType: file.type || undefined
      });
      if (up.error) throw up.error;
      if (onProgress) onProgress('saving');
      var r = await c.from('resources').insert({
        course_id: courseId, kind: 'file', title: title || file.name, note: note || '',
        path: key, bytes: file.size, mime: file.type || ''
      }).select().single();
      if (r.error) {
        await c.storage.from(BUCKET).remove([key]);   // don't leave an orphan
        throw r.error;
      }
      return r.data;
    },

    /* short-lived download link */
    async downloadUrl(path) {
      var c = TT.sb();
      var r = await c.storage.from(BUCKET).createSignedUrl(path, 3600, { download: true });
      if (r.error) throw r.error;
      return r.data.signedUrl;
    },

    async remove(res) {
      var c = TT.sb();
      if (res.kind === 'file' && res.path) await c.storage.from(BUCKET).remove([res.path]);
      var r = await c.from('resources').delete().eq('id', res.id);
      if (r.error) throw r.error;
    },

    async rename(id, title, note) {
      var c = TT.sb();
      var r = await c.from('resources').update({ title: title, note: note || '' }).eq('id', id);
      if (r.error) throw r.error;
    },

    /* who is on a course, and putting someone on or off it */
    async learners(courseId) {
      var c = TT.sb();
      var r = await c.from('enrolments')
        .select('user_id, granted_at, profiles:user_id (id, full_name, avatar_url, role, bio)')
        .eq('course_id', courseId);
      if (r.error) throw r.error;
      return (r.data || []).map(function (row) {
        var p = row.profiles || {};
        return { id: row.user_id, granted_at: row.granted_at, full_name: p.full_name || '',
                 avatar_url: p.avatar_url, role: p.role, bio: p.bio || '' };
      }).sort(function (a, b) { return a.full_name.localeCompare(b.full_name); });
    },

    async enrol(userId, courseId) {
      var c = TT.sb();
      var r = await c.from('enrolments').upsert({ user_id: userId, course_id: courseId });
      if (r.error) throw r.error;
    },

    async unenrol(userId, courseId) {
      var c = TT.sb();
      var r = await c.from('enrolments').delete().eq('user_id', userId).eq('course_id', courseId);
      if (r.error) throw r.error;
    },

    /* every enrolment, for the admin student list */
    async allEnrolments() {
      var c = TT.sb();
      var r = await c.from('enrolments').select('user_id, course_id, granted_at');
      return r.error ? [] : (r.data || []);
    },

    /* admin: the course fields that feed the public pages */
    async saveCourse(id, fields) {
      var c = TT.sb();
      var r = await c.from('courses').update(fields).eq('id', id);
      if (r.error) throw r.error;
    },

    prettyBytes: function (n) {
      if (!n && n !== 0) return '';
      if (n < 1024) return n + ' B';
      if (n < 1048576) return Math.round(n / 1024) + ' KB';
      return (n / 1048576).toFixed(1) + ' MB';
    }
  };
})();
