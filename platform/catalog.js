/* Every lesson a learner can be given. lesson_key is what progress and
   assignments are recorded against, so these strings must not change. */
window.TT = window.TT || {};
TT.CATALOG = [
  { key:'ge/why-are-we-late',        course:'general-english', level:'C1',
    title:'Why Are We Late? (Personality Traits)',
    href:'courses/general-english/index.html#why-are-we-late' },
  { key:'ge/symptoms-and-treatment', course:'general-english', level:'B2/C1',
    title:'Symptoms and Medical Treatment',
    href:'courses/general-english/index.html#symptoms-and-treatment' },
  { key:'ge/beyond-resolutions',     course:'general-english', level:'C1',
    title:'Beyond Resolutions',
    href:'courses/general-english/index.html#beyond-resolutions' },

  { key:'cae/lesson-01', course:'cae', level:'C1',
    title:"You've Been Verbed!", href:'courses/cae/lesson-01/index.html' },
  { key:'cae/lesson-02', course:'cae', level:'C1',
    title:'Getting the Message Over', href:'courses/cae/lesson-02/index.html' },
  { key:'cae/mock-1',    course:'cae', level:'C1',
    title:'Mock Test 1 — full paper', href:'courses/cae/mock-cae-1/index.html' }
];
TT.lessonByKey = function (k) {
  return TT.CATALOG.filter(function (l) { return l.key === k; })[0] || null;
};
TT.courseTitle = function (slug) {
  var c = (TT.COURSES || []).filter(function (x) { return x.slug === slug; })[0];
  return c ? c.title : slug;
};
