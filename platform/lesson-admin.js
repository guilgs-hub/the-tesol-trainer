/* Lesson overrides.

   The lessons themselves are files in the repo, which is what makes them fast
   and what lets them work offline. But their labels should not need a deploy
   to change, so this table sits over the top: move a lesson to another course,
   retitle it, change its module label, or hide it.

   The library reads TT.lessonAdmin.apply() at load and uses whatever it finds. */
window.TT = window.TT || {};
TT.lessonAdmin = (function () {
  'use strict';

  var cache = null;

  return {
    /* every override, keyed by lesson_key */
    async all(force) {
      if (cache && !force) return cache;
      var c = TT.sb && TT.sb();
      if (!c) return (cache = {});
      var r = await c.from('lesson_overrides')
        .select('lesson_key, course_slug, module_label, title, level, position, hidden');
      if (r.error) return (cache = {});
      var out = {};
      (r.data || []).forEach(function (row) { out[row.lesson_key] = row; });
      return (cache = out);
    },

    async save(fields) {
      var c = TT.sb();
      var row = {
        lesson_key: fields.lesson_key,
        course_slug: fields.course_slug || null,
        module_label: fields.module_label || '',
        title: fields.title || null,
        level: fields.level || null,
        hidden: !!fields.hidden,
        updated_at: new Date().toISOString()
      };
      var r = await c.from('lesson_overrides').upsert(row);
      if (r.error) throw r.error;
      cache = null;
    },

    /* the lessons the site knows about, from the static catalogue */
    catalogue() {
      var out = [];
      (TT.CATALOG || []).forEach(function (l) {
        out.push({
          key: l.key || (l.course + '/' + (l.href || l.title)),
          title: l.title,
          course: l.course,
          module: l.module || '',
          level: l.level || '',
          group: l.group || ''
        });
      });
      return out;
    },

    /* apply the overrides to a list of items that carry a key */
    apply(items, overrides) {
      return items.filter(function (i) {
        var o = overrides[i.key];
        return !(o && o.hidden);
      }).map(function (i) {
        var o = overrides[i.key];
        if (!o) return i;
        var copy = Object.assign({}, i);
        if (o.title) copy.title = o.title;
        if (o.course_slug) copy.course = o.course_slug;
        if (o.module_label != null) copy.module = o.module_label;
        if (o.level) copy.level = o.level;
        return copy;
      });
    }
  };
})();
