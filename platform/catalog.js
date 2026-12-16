/* Every lesson a learner can be given. lesson_key is what progress and
   assignments are recorded against, so these strings must not change.
   course + group decide where it sits in the teacher's list. */
window.TT = window.TT || {};
TT.CATALOG = [
  { key:'ge/why-are-we-late', course:'general-english', levels:['C1'], level:'C1',
    title:'Why Are We Late? (Personality Traits)',
    href:'courses/general-english/index.html#why-are-we-late' },
  { key:'ge/symptoms-and-treatment', course:'general-english', levels:['B2','C1'], level:'B2/C1',
    title:'Symptoms and Medical Treatment',
    href:'courses/general-english/index.html#symptoms-and-treatment' },
  { key:'ge/beyond-resolutions', course:'general-english', levels:['C1'], level:'C1',
    title:'Beyond Resolutions',
    href:'courses/general-english/index.html#beyond-resolutions' },

  { key:'ge/having-a-bad-day', course:'general-english', group:'Lessons', level:'A2\u2013B1',
    title:'Having a Bad Day', href:'courses/general-english/index.html#having-a-bad-day' },

  { key:'ge/a-long-day', course:'general-english', group:'Lessons', level:'A2/B1',
    title:'A Long Day', href:'courses/general-english/index.html#a-long-day' },
  { key:'ge/describing-character', course:'general-english', group:'Lessons', level:'A2/B1',
    title:'Describing Character and Behaviour', href:'courses/general-english/index.html#describing-character' },
  { key:'ge/ai-and-relationships', course:'general-english', group:'Lessons', level:'B2/C1',
    title:'Is AI Replacing Our Relationships?', href:'courses/general-english/index.html#ai-and-relationships' },
  { key:'ge/chatbots-and-mental-health', course:'general-english', group:'Lessons', level:'C1/C2',
    title:'Chatbots and Mental Health', href:'courses/general-english/index.html#chatbots-and-mental-health' },

  { key:'ge/conversations-we-dread', course:'general-english', group:'Lessons', level:'C1/C2',
    title:'Conversations We Dread', href:'courses/general-english/index.html#conversations-we-dread' },

  { key:'cae/lesson-01', course:'cae', group:'Lessons', module:'Module 2', level:'C1',
    title:"You've Been Verbed!", href:'courses/cae/lesson-01/index.html' },
  { key:'cae/lesson-02', course:'cae', group:'Lessons', module:'Module 2', level:'C1',
    title:'Getting the Message Over', href:'courses/cae/lesson-02/index.html' },
  { key:'cae/lesson-03', course:'cae', group:'Lessons', level:'C1',
    title:'Artificial Intelligence', href:'courses/cae/lesson-03/index.html' },
  { key:'cae/lesson-04', course:'cae', group:'Lessons', level:'C1',
    title:'Careers and Work', href:'courses/cae/lesson-04/index.html' },
  { key:'cae/lesson-05', course:'cae', group:'Lessons', level:'C1',
    title:'Creative Minds', href:'courses/cae/lesson-05/index.html' },
  { key:'cae/lesson-06', course:'cae', group:'Lessons', level:'C1',
    title:'Culture and Traditions', href:'courses/cae/lesson-06/index.html' },

  { key:'cae/lesson-08', course:'cae', group:'Lessons', module:'Module 2', level:'C1',
    title:'Idioms, and Writing With Them', href:'courses/cae/lesson-08/index.html' },
  { key:'cae/lesson-09', course:'cae', group:'Lessons', module:'Module 2', level:'C1',
    title:'Treasure Caves', href:'courses/cae/lesson-09/index.html' },

  { key:'cae/mock-1', course:'cae', group:'Mocks', level:'C1',
    title:'Mock Test 1 – full paper', href:'courses/cae/mock-cae-1/index.html' }
];

/* the shape of the teacher's list: course, then the groups inside it */
TT.LEVELS = ['A2', 'B1', 'B2', 'C1', 'C2'];
TT.TREE = [
  { course:'general-english', by:'level', groups: TT.LEVELS },
  { course:'cae', by:'group', groups: ['Lessons', 'Mocks'] },
  { course:'cpe', by:'group', groups: ['Lessons', 'Mocks'] }
];

TT.lessonByKey = function (k) {
  return TT.CATALOG.filter(function (l) { return l.key === k; })[0] || null;
};
TT.courseTitle = function (slug) {
  var c = (TT.COURSES || []).filter(function (x) { return x.slug === slug; })[0];
  return c ? c.title : slug;
};
/* the lessons of one course that sit in one group */
TT.lessonsIn = function (course, by, group) {
  return TT.CATALOG.filter(function (l) {
    if (l.course !== course) return false;
    if (by === 'level') return (l.levels || [l.level]).indexOf(group) > -1;
    return l.group === group;
  });
};
