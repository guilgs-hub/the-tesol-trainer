/* Lesson data file.
   To add a lesson: copy this file, change the id, fill in the tasks,
   and add a <script src="lessons/your-lesson.js"></script> line to index.html.
   Task types: overview | pick | discuss | findfalse | match | reveal | statements |
               brainstorm | pairwork | gapfill | quiz | vocab | group | resources   */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'why-are-we-late',
  level: 'C1',
  title: 'Why Are We Late?',
  subtitle: 'Personality Traits',
  topic: 'Punctuality, personality and habit change',
  time: '90 min',
  tags: ['Video', 'Vocabulary', 'Speaking', 'Critical thinking'],
  blurb: 'Timekeepers and timebenders. Students watch a video in five segments, build a set of C1 personality adjectives, interview each other and argue about whether lateness is a trait or a choice.',
  source: 'Adapted from the ESL Brains worksheet “Why are we late? (personality traits)”.',
  video: {
    id: 'uk-JuzGlSgs',
    url: 'https://youtu.be/uk-JuzGlSgs',
    title: 'Why some people are always late',
    segments: [
      { label: 'Intro · 0:00–0:37', from: 0,   to: 37  },
      { label: 'Part 2 · 0:37–1:21', from: 37,  to: 81  },
      { label: 'Part 3 · 1:18–2:59', from: 78,  to: 179 },
      { label: 'Part 4 · 3:00–4:57', from: 180, to: 297 },
      { label: 'Final · from 4:57',  from: 297, to: 0   }
    ]
  },

  tasks: [
    /* ---------------------------------------------------------- overview */
    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan & video',
      title: 'Why Are We Late? (Personality Traits)',
      rubric: 'C1 · around 90 minutes · video, vocabulary and discussion. Work through the numbered tabs in order. Tasks 3, 4 and the revision mark themselves and explain every wrong answer.',
      stages: [
        ['1–2', 'Lead-in and intro video', 'Students commit to a definition of time, then watch the opening and react to it.'],
        ['3–4', 'Video comprehension and target vocabulary', 'A spot-the-false-claim task, then seven personality adjectives defined by each other.'],
        ['5–7', 'Prediction, viewing and response', 'Students answer before watching, compare with the video, then argue with three statements.'],
        ['8–9', 'Change and habits', 'Which traits can be changed, and what makes someone more conscientious.'],
        ['10–11', 'Pair interview and evaluation', 'Students interview each other, write a verdict, then challenge the whole timekeeper and timebender split.'],
        ['R', 'Revision', 'Self-marking revision, a quiz that reshuffles, discussion with the new words, and the vocabulary bank.'],
        ['↓', 'Lesson resources', 'A one-page summary of everything new, ready to save as a PDF for the learner.']
      ]
    },

    /* --------------------------------------------------------------- 1 */
    {
      id: 't1', type: 'pick', num: 1, label: 'Attitudes to time', sub: 'lead-in',
      title: 'Choose a definition that best reflects your attitude to time',
      rubric: 'Pick the one that fits you and explain your choice. There is no right answer here, and you are allowed to argue with the wording.',
      options: [
        'Time is a resource to be managed and optimized.',
        'Time is a profound mystery to be studied and understood.',
        'Time is a constant pressure, always running out.',
        'Time is a series of milestones and goals.',
        'Time exists only in the present moment.'
      ],
      after: 'Now explain it',
      starters: [
        'The one that fits me best is … because …',
        'I would never choose … because for me time is …',
        'At work I would pick …, but outside work …',
        'Ten years ago I would have chosen …'
      ],
      noteLabel: 'My Notes',
      note: 'Which definition would the most punctual person you know choose?'
    },

    /* --------------------------------------------------------------- 2 */
    {
      id: 't2', type: 'discuss', num: 2, label: 'Intro video', sub: 'watch · 0:00–0:37',
      title: 'Watch the intro and discuss',
      rubric: 'Watch to 0:37, then take the questions one at a time.',
      seg: 0,
      questions: [
        'Can you relate to what the person said?',
        'How annoying do you find it when people are late?',
        'Are you more likely to be late for work or for a meeting with friends?',
        'What do you expect to learn from the video?'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 3 */
    {
      id: 't3', type: 'findfalse', num: 3, label: 'True or false?', sub: 'watch · 0:37–1:21',
      title: 'Find the one thing that is not true',
      rubric: 'Watch 0:37 to 1:21. Then read the paragraph and click the sentence that does not match what the speaker says. Every sentence you click explains itself.',
      seg: 1,
      sentences: [
        { t: 'Timekeepers typically display a sense of punctuality, often feeling anxious if they are not ahead of schedule.',
          ok: true,
          why: 'This matches the speaker. Timekeepers are the punctual group, and the anxiety comes from not being ahead of schedule rather than from being late as such.' },
        { t: 'Timebenders are not fans of routine, often finding themselves quickly losing interest in familiar tasks.',
          ok: true,
          why: 'This matches the speaker. Routine and familiar tasks are exactly what timebenders lose interest in.' },
        { t: 'They can focus deeply on subjects that capture their interest and prefer tackling tasks sequentially, one at a time.',
          ok: false,
          why: 'The problem is the second half: “prefer tackling tasks sequentially, one at a time”. Working through tasks strictly one by one is not what the speaker says about timebenders; that orderly habit belongs to the other profile. The first half, deep focus on something that interests them, is true.' },
        { t: 'They might have a messy desk but demonstrate a remarkable ability to work efficiently under tight deadlines.',
          ok: true,
          why: 'This matches the speaker. The messy desk and the ability to deliver against a tight deadline both belong to the timebender picture, and the video returns to tidiness later.' }
      ],
      follow: 'Think of three personality traits a timekeeper might have, and three a timebender might have. Which list sounds more like you?'
    },

    /* --------------------------------------------------------------- 4 */
    {
      id: 't4', type: 'match', num: 4, label: 'Word meanings', sub: 'vocabulary',
      title: 'Find the definition or synonym of each word in bold',
      rubric: 'Every word in bold is defined somewhere in one of the other sentences. Choose a phrase and press Check on that line, or check the whole set at the bottom. A wrong line stays open, so you can try again.',
      phrases: [
        { id: 'p1', text: 'relaxed and carefree',                          defines: 'nonchalant',    inSentence: 'A' },
        { id: 'p2', text: 'determined to pursue goals',                    defines: 'tenacious',     inSentence: 'B' },
        { id: 'p3', text: 'diligent',                                      defines: 'conscientious', inSentence: 'C' },
        { id: 'p4', text: 'polite and considerate',                        defines: 'courteous',     inSentence: 'D' },
        { id: 'p5', text: 'restless',                                      defines: 'fidgety',       inSentence: 'E' },
        { id: 'p6', text: 'careless and disorganized',                     defines: 'sloppy',        inSentence: 'F' },
        { id: 'p7', text: 'not caring much about other people’s feelings', defines: 'inconsiderate', inSentence: 'G' }
      ],
      items: [
        { l: 'A', word: 'sloppy', a: 'p6',
          s: 'I admire his <u>relaxed and carefree</u> attitude to work, but he can be quite <b>sloppy</b> at times, which results in many errors.',
          gloss: 'careless and untidy in the way you work, so mistakes slip through' },
        { l: 'B', word: 'inconsiderate', a: 'p7',
          s: 'She’s so <u>determined to pursue goals</u> that she sometimes forgets about everything and everyone and displays <b>inconsiderate</b> behaviour.',
          gloss: 'not thinking about how your actions affect other people' },
        { l: 'C', word: 'fidgety', a: 'p5',
          s: 'Despite his brilliant mind and <u>diligent</u> approach to everything, he often appears <b>fidgety</b> during meetings, tapping his feet or playing with a pen.',
          gloss: 'unable to keep still, usually because you are bored or nervous' },
        { l: 'D', word: 'conscientious', a: 'p3',
          s: 'Apart from being the most <b>conscientious</b> person I know, always double-checking her work for errors, she’s also consistently <u>polite and considerate</u> in dealing with others.',
          gloss: 'careful and thorough about doing things properly' },
        { l: 'E', word: 'nonchalant', a: 'p1',
          s: 'With my <u>restless</u> nature, I always wonder how she manages to remain <b>nonchalant</b> even in stressful situations, never letting pressure get to her.',
          gloss: 'calm and unbothered, as though nothing could worry you' },
        { l: 'F', word: 'courteous', a: 'p4',
          s: 'Her <b>courteous</b> manner made her well-liked by her colleagues and clients even when she was <u>careless and disorganized</u>.',
          gloss: 'polite and respectful towards other people' },
        { l: 'G', word: 'tenacious', a: 'p2',
          s: 'His <b>tenacious</b> personality helped him overcome many obstacles in his career, but <u>not caring much about other people’s feelings</u> stopped him from becoming a good leader.',
          gloss: 'determined, refusing to let go of a goal' }
      ],
      ipa: [
        ['nonchalant', '/ˈnɒnʃəl(ə)nt/'], ['conscientious', '/ˌkɒn.ʃiˈen.ʃəs/'],
        ['courteous', '/ˈkɜː.ti.əs/'], ['inconsiderate', '/ˌɪn.kənˈsɪd.ər.ət/']
      ],
      follow: 'Which of the seven sentences are more likely to be about a timekeeper, which about a timebender, and which could be about either? Say why.'
    },

    /* --------------------------------------------------------------- 5 */
    {
      id: 't5', type: 'discuss', num: 5, label: 'Discussion', sub: 'predict',
      title: 'Discuss the questions',
      rubric: 'Answer these before the next video segment. Whatever you write here comes back in task 6, so you can compare it with the video.',
      questions: [
        'What do you think the major personality trait that affects a person’s punctuality is?',
        'If you wanted to find out if someone is punctual, what kind of questions would you ask them?',
        'Do you think timekeepers and timebenders perceive time differently? Can it be measured or proved scientifically?'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 6 */
    {
      id: 't6', type: 'reveal', num: 6, label: 'Video check', sub: 'watch · 1:18–2:59',
      title: 'Compare your answers with the video',
      rubric: 'Your notes from task 5 are below. Watch 1:18 to 2:59, then open each point to see what the video says. The timestamps jump straight to the moment.',
      seg: 2,
      mirror: 't5',
      items: [
        { h: 'The trait that matters most', t: 'Conscientiousness is one of the major personality traits that affect lateness.', ts: 90 },
        { h: 'The question to ask', t: 'If you want to know how punctual someone is, ask them how tidy and organized they are.', ts: 102 },
        { h: 'Perceiving time differently', t: 'Timebenders do perceive time differently. They get engrossed in a task and time can slow down or speed up for them. One study found that some people are naturally better at estimating time passing.', ts: 129 }
      ],
      follow: 'Which prediction in task 5 came closest? Did anything in the video surprise you?'
    },

    /* --------------------------------------------------------------- 7 */
    {
      id: 't7', type: 'statements', num: 7, label: 'Statements', sub: 'watch · 3:00–4:57',
      title: 'Elaborate on the statements',
      rubric: 'Watch 3:00 to 4:57. Take each statement, say how far you agree and why, then open the panel to see the line the video takes.',
      seg: 3,
      items: [
        { s: 'I can be on time when it matters.',
          rev: ['People are not late for everything. <ts t="198">3:18</ts>',
                'Saying you are on time when it matters can be hurtful, because it tells the other person they did not matter enough. <ts t="220">3:40</ts>'] },
        { s: 'Deadlines should have consequences.',
          rev: ['Deadlines work when they are real and external and carry consequences. That is what makes you take them seriously. <ts t="234">3:54</ts>'] },
        { s: 'Social expectations make it harder for you to change your habits.',
          rev: ['If you know people expect you to be late, you probably will be. <ts t="267">4:27</ts>',
                'It is self-sabotaging, because you stop believing that a bit of effort would change anything. <ts t="293">4:53</ts>'] }
      ]
    },

    /* --------------------------------------------------------------- 8 */
    {
      id: 't8', type: 'discuss', num: 8, label: 'Traits and change', sub: 'examples',
      title: 'Think about the points below and give examples',
      rubric: 'One example each, from your own life or someone you know. Push each other for the detail.',
      questions: [
        'Situations when people’s perception of themselves is self-sabotaging.',
        'Personality traits that are set in stone, or extremely difficult to change.',
        'Personality traits that are easily malleable and can be improved.'
      ],
      noteLabel: 'My Notes',
      note: 'For any trait you call malleable, say exactly how a person would go about improving it.'
    },

    /* --------------------------------------------------------------- 9 */
    {
      id: 't9', type: 'brainstorm', num: 9, label: 'Being conscientious', sub: 'watch · from 4:57',
      title: 'How can a person become more conscientious?',
      rubric: 'List your ideas first. Then watch from 4:57 and see how many of them come up.',
      seg: 4,
      prompt: 'My Ideas',
      placeholder: 'One idea per line …',
      revealTitle: 'What the video suggests',
      reveal: [
        'Create a comprehensive daily schedule.',
        'Allocate specific times to organize your desk or room if they are untidy.',
        'Be conscious about when you do these things, rather than leaving them to whenever you feel like it.'
      ],
      follow: 'Which of these would survive a week in your life? Which would you abandon by Wednesday?'
    },

    /* -------------------------------------------------------------- 10 */
    {
      id: 't10', type: 'pairwork', num: 10, label: 'Pair interview', sub: 'speaking',
      title: 'Interview your partner, then write the verdict',
      rubric: 'Show one card at a time so each student only reads their own questions. Ask, listen, then write a short summary saying whether your partner is a timekeeper or a timebender, and why. If you cannot decide, explain what makes them hard to place.',
      cards: {
        'Student A': ['Is your daily schedule set in stone, or are you comfortable with last-minute changes?',
            'Are you conscientious about being early for meetings and appointments?',
            'When running late, do you become fidgety or anxious?',
            'Do you often get engrossed in an activity so that you lose track of time?'],
        'Student B': ['Are you often sloppy with estimating how long tasks will take?',
            'Do you notice that time speeds up or slows down when you do an engrossing activity?',
            'Do you think a person is inconsiderate if they’re late for a meeting because of external circumstances, for example a late bus or heavy traffic?',
            'Do you often engage in self-sabotage by procrastinating?']
      },
      example: 'I think you lean towards being a timekeeper. You are thorough in planning, value punctuality and have courteous regard for others’ time.',
      wordbank: [
        { w: 'timekeeper', d: 'someone who plans around the clock and is uneasy unless they are early' },
        { w: 'timebender', d: 'someone who treats time loosely, gets absorbed in things and tends to run late' },
        { w: 'punctual', ipa: '/ˈpʌŋk.tʃu.əl/', d: 'arriving at the arranged time' },
        { w: 'conscientious', ipa: '/ˌkɒn.ʃiˈen.ʃəs/', d: 'careful and thorough about doing things properly' },
        { w: 'fidgety', ipa: '/ˈfɪdʒ.ɪ.ti/', d: 'unable to keep still, usually from boredom or nerves' },
        { w: 'nonchalant', ipa: '/ˈnɒnʃəl(ə)nt/', d: 'calm and unbothered, as if nothing could worry you' },
        { w: 'courteous', ipa: '/ˈkɜː.ti.əs/', d: 'polite and respectful towards other people' },
        { w: 'inconsiderate', ipa: '/ˌɪn.kənˈsɪd.ər.ət/', d: 'not thinking about how your actions affect others' },
        { w: 'sloppy', ipa: '/ˈslɒp.i/', d: 'careless and untidy in your work' },
        { w: 'tenacious', ipa: '/təˈneɪ.ʃəs/', d: 'determined, refusing to let go of a goal' },
        { w: 'get engrossed in', ipa: '/ɪnˈɡrəʊst/', d: 'become so absorbed that you notice nothing else' },
        { w: 'lose track of time', d: 'stop noticing how much time has passed' },
        { w: 'set in stone', d: 'fixed, very hard to change' },
        { w: 'self-sabotage', ipa: '/ˌself ˈsæb.ə.tɑːʒ/', d: 'behaving in a way that defeats your own goal' }
      ],
      noteLabel: 'My Summary'
    },

    /* -------------------------------------------------------------- 11 */
    {
      id: 't11', type: 'discuss', num: 11, label: 'Final discussion', sub: 'evaluate',
      title: 'Discuss the questions',
      rubric: 'Read your summary to your partner first, then take these.',
      questions: [
        'Do you agree with your partner’s summary about your punctuality? What did they get right or wrong?',
        'How accurate is the division into two types to categorize people’s punctuality? Should there be more types?',
        'Do you think people should have the same regard for time, or is it fine for it to differ because of personal or cultural characteristics?'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------- revision */
    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '4 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'rev', type: 'gapfill', sub: 'self-marking',
          title: 'Complete the words, then replace the phrases',
          rubric: 'First complete the seven adjectives and press Check words. Then choose the word that replaces the phrase in bold in each sentence. A wrong line stays open so you can try again.',
          stems: [
            { l: 'A', stem: 'nonc', a: 'nonchalant' }, { l: 'B', stem: 'fid', a: 'fidgety' },
            { l: 'C', stem: 'ten', a: 'tenacious' },   { l: 'D', stem: 'cour', a: 'courteous' },
            { l: 'E', stem: 'conscie', a: 'conscientious' }, { l: 'F', stem: 'incon', a: 'inconsiderate' },
            { l: 'G', stem: 'slo', a: 'sloppy' }
          ],
          words: ['nonchalant', 'fidgety', 'tenacious', 'courteous', 'conscientious', 'inconsiderate', 'sloppy'],
          glosses: {
            nonchalant: 'calm and unbothered', fidgety: 'unable to keep still',
            tenacious: 'determined, refusing to give up', courteous: 'polite and respectful',
            conscientious: 'careful and thorough', inconsiderate: 'not thinking about other people',
            sloppy: 'careless and untidy'
          },
          sentences: [
            { n: 1, text: 'Despite being <b>restless and impatient</b>, she always delivers astounding results at work.',
              bold: 'restless and impatient', a: 'fidgety', why: 'restlessness you can see, the tapping and shifting kind' },
            { n: 2, text: 'Fans still love him even though he can be so <b>thoughtless and insensitive</b>.',
              bold: 'thoughtless and insensitive', a: 'inconsiderate', why: 'a disregard for how his behaviour lands on other people' },
            { n: 3, text: 'If she wasn’t <b>diligent and meticulous</b>, the company would be in big financial trouble.',
              bold: 'diligent and meticulous', a: 'conscientious', why: 'care and thoroughness over the detail' },
            { n: 4, text: 'His ability to remain <b>casually indifferent and relaxed</b> always appeals to clients.',
              bold: 'casually indifferent and relaxed', a: 'nonchalant', why: 'unbothered calm, with nothing getting through' },
            { n: 5, text: 'In her line of work, it is absolutely crucial to be <b>polite and respectful</b>.',
              bold: 'polite and respectful', a: 'courteous', why: 'good manners towards other people' },
            { n: 6, text: 'The company didn’t care about his moral values; they hired him because he seemed <b>determined and persistent</b>.',
              bold: 'determined and persistent', a: 'tenacious', why: 'refusing to let go of a goal' },
            { n: 7, text: 'The management tolerate the fact that she’s <b>careless and untidy</b> because of her brilliant ideas.',
              bold: 'careless and untidy', a: 'sloppy', why: 'carelessness in the work itself' }
          ],
          follow: 'Read each sentence again and say what the person might do for a living. Defend your guess with the adjective.'
        },
        {
          id: 'quiz', type: 'quiz', sub: 'two sets',
          title: 'Check yourself',
          rubric: 'The words in new contexts, then what the video said. Click an answer and the reason appears, for the key and for the option you picked. Reset and shuffle deals the questions and options in a new order.',
          groups: [
            { h: 'The words in new contexts', items: [
              { q: 'Which word describes someone who double-checks their work and takes the details seriously?',
                o: [ { t: 'nonchalant', w: 'Nonchalant is about staying calm and unbothered. It says nothing about care over detail, and often suggests the opposite.' },
                     { t: 'conscientious', c: 1, w: 'Careful, thorough and diligent about doing things properly.' },
                     { t: 'tenacious', w: 'Tenacious is about refusing to give up on a goal. You can be tenacious and still careless with detail.' },
                     { t: 'courteous', w: 'Courteous is about politeness towards people, not about standards of work.' } ] },
              { q: 'He stayed ______ all through the crisis, as though nothing unusual were happening.',
                o: [ { t: 'fidgety', w: 'Fidgety is restless and unable to keep still, which is what the sentence rules out.' },
                     { t: 'nonchalant', c: 1, w: 'Calm and unbothered, with the pressure never getting through.' },
                     { t: 'sloppy', w: 'Sloppy is careless and untidy. It tells you nothing about how calm someone stays.' },
                     { t: 'inconsiderate', w: 'Inconsiderate is about disregarding other people, not about composure.' } ] },
              { q: 'The video links lateness to one trait. Which form names it as a noun?',
                o: [ { t: 'conscientiousness', c: 1, w: 'The noun from conscientious, and the trait the video points to.' },
                     { t: 'consciousness', w: 'A different word: being awake and aware. The two are easy to confuse and mean nothing like each other.' },
                     { t: 'conscience', w: 'Your sense of right and wrong. Related in spelling only.' },
                     { t: 'conscientious', w: 'Right word, wrong form. This is the adjective; the question asks for the noun.' } ] },
              { q: 'Which sentence uses <i>sloppy</i> correctly?',
                o: [ { t: 'His report was sloppy: wrong figures and no proofreading.', c: 1, w: 'Sloppy describes careless, untidy work, and wrong figures are exactly that.' },
                     { t: 'She was sloppy to her colleagues and never thanked anyone.', w: 'That behaviour is discourteous or inconsiderate. Sloppy is about carelessness in work, not manners.' },
                     { t: 'He is sloppy about his goals and never gives up.', w: 'Never giving up is tenacious. The two halves of the sentence contradict each other.' },
                     { t: 'They were sloppy and arrived twenty minutes early.', w: 'Arriving early points to punctual or conscientious, not careless.' } ] },
              { q: 'Taking a call on speaker in a shared office is ______.',
                o: [ { t: 'courteous', w: 'The opposite: courteous means polite and respectful towards the people around you.' },
                     { t: 'inconsiderate', c: 1, w: 'It ignores the effect on everyone else in the room.' },
                     { t: 'tenacious', w: 'Tenacious is about persistence towards a goal, which is not what this describes.' },
                     { t: 'fidgety', w: 'Fidgety describes restless movement, not a disregard for other people.' } ] },
              { q: 'Which is closest in meaning to <i>set in stone</i>?',
                o: [ { t: 'fixed and unlikely to change', c: 1, w: 'That is the idiom: settled, not open to adjustment.' },
                     { t: 'easily shaped', w: 'That is malleable, which is the opposite of set in stone.' },
                     { t: 'written down somewhere', w: 'Being recorded is not the same as being unchangeable. Plenty of written plans change.' },
                     { t: 'heavy and slow to move', w: 'The idiom is about permanence, not weight.' } ] },
              { q: 'She was so ______ in the edit that she missed two calls.',
                o: [ { t: 'engrossed', c: 1, w: 'Absorbed to the point of noticing nothing else, which is how the video explains losing track of time.' },
                     { t: 'nonchalant', w: 'Being relaxed and unbothered does not explain missing calls through concentration.' },
                     { t: 'tenacious', w: 'Tenacious describes persistence towards a goal, not absorption in the moment.' },
                     { t: 'malleable', w: 'Malleable means easily shaped or influenced. It does not describe attention.' } ] },
              { q: 'Her ______ got her through four rejections before the funding came.',
                o: [ { t: 'tenacity', c: 1, w: 'The usual noun from tenacious, and the one that fits after <i>her</i>.' },
                     { t: 'tenacious', w: 'The adjective. After <i>her</i> the gap needs a noun.' },
                     { t: 'tenaciously', w: 'The adverb, which cannot follow <i>her</i> either.' },
                     { t: 'tenaciousness', w: 'A real word, but rare. In natural English the noun is tenacity.' } ] }
            ] },
            { h: 'What the video said', items: [
              { q: 'Which trait does the video connect most closely with lateness?',
                o: [ { t: 'Conscientiousness', c: 1, w: 'Named as one of the major traits affecting lateness, at 01:30.' },
                     { t: 'Extraversion', w: 'The video does not make this link. The trait it names is conscientiousness.' },
                     { t: 'Tenacity', w: 'Tenacity belongs to the vocabulary of the lesson, not to the video’s explanation of lateness.' },
                     { t: 'Courtesy', w: 'Courtesy appears in how lateness affects other people, not as the trait behind it.' } ] },
              { q: 'What question does the video suggest for working out how punctual someone is?',
                o: [ { t: 'Ask how tidy and organized they are.', c: 1, w: 'At 01:42. Tidiness stands in for conscientiousness, which is the trait you are really asking about.' },
                     { t: 'Ask how often they check the time.', w: 'Plausible, but not the video’s suggestion, and clock-checking can just as easily mean anxiety.' },
                     { t: 'Ask whether they enjoy deadlines.', w: 'Deadlines come up later, as motivation, not as a way of spotting a punctual person.' },
                     { t: 'Ask how fast they walk.', w: 'Not in the video.' } ] },
              { q: 'What does the video say about how timebenders experience time?',
                o: [ { t: 'It can slow down or speed up when they are engrossed in something.', c: 1, w: 'At 02:09, along with a study finding that some people are naturally better at estimating time passing.' },
                     { t: 'They always underestimate by the same amount.', w: 'Too neat. The video points to differences between people in estimating time, not to one fixed error.' },
                     { t: 'They never notice time passing at all.', w: 'Too absolute. Their sense of time stretches and shrinks; it does not disappear.' },
                     { t: 'They experience it exactly as timekeepers do.', w: 'The opposite of the claim made at 02:09.' } ] },
              { q: 'Why can saying “I can be on time when it matters” hurt someone?',
                o: [ { t: 'It tells them they were not important enough.', c: 1, w: 'At 03:40. The sentence sorts people into those worth being on time for and everyone else.' },
                     { t: 'It admits you were never going to come.', w: 'Not the point made in the video.' },
                     { t: 'It blames traffic instead of yourself.', w: 'External excuses come up elsewhere; this line is about the implied ranking of people.' },
                     { t: 'It promises something you cannot deliver.', w: 'The video treats the claim as true, and that is exactly why it stings.' } ] },
              { q: 'According to the video, what makes a deadline actually work?',
                o: [ { t: 'It is real and external, and it carries consequences.', c: 1, w: 'At 03:54. All three conditions matter.' },
                     { t: 'It is set by you, so you feel ownership.', w: 'The video goes the other way: a self-imposed deadline is the easiest one to move.' },
                     { t: 'It is far enough away to plan around.', w: 'Distance is not what the video identifies as the motivating element.' },
                     { t: 'It is shared with a friend.', w: 'Not the condition named in the video.' } ] },
              { q: 'Why do other people’s expectations make change harder?',
                o: [ { t: 'If they expect you to be late, you probably will be, and you stop believing effort would change it.', c: 1, w: 'At 04:27 and 04:53. The expectation becomes the prediction, and the prediction becomes self-sabotage.' },
                     { t: 'Because they will remind you constantly.', w: 'Not the mechanism the video describes.' },
                     { t: 'Because they stop inviting you.', w: 'A consequence you could argue for, but not the video’s point.' },
                     { t: 'Because habits are fixed from childhood.', w: 'The video argues the opposite, that a bit of effort does change things.' } ] }
            ] }
          ]
        },
        {
          id: 'talk', type: 'discuss', sub: 'new words',
          title: 'Discussion with the new vocabulary',
          rubric: 'Each question carries one of the new words. Use the word in your answer, and at least two more from the bank by the end of the round. Click a word to see what it means.',
          questions: [
            'Do you know anyone who is <span class="target">nonchalant</span> about deadlines? How do the people around them cope with it?',
            'Can someone be <span class="target">conscientious</span> at work and <span class="target">sloppy</span> at home? What would explain the split?',
            'When does <span class="target">tenacity</span> stop being a strength and turn into stubbornness?',
            'Is being <span class="target">courteous</span> about other people’s time a cultural habit or a personal one?',
            'Tell us about a time you got <span class="target">engrossed</span> in something and <span class="target">lost track of time</span>. What were you doing?',
            'Which of your habits are <span class="target">set in stone</span>, and which are <span class="target">malleable</span>?',
            'Is calling lateness <span class="target">inconsiderate</span> fair, or too harsh?',
            'What makes you <span class="target">fidgety</span>? Waiting rooms, long meetings, slow queues?',
            'Have you ever <span class="target">self-sabotaged</span> before something important? What did it look like?',
            'Should employers test candidates for <span class="target">conscientiousness</span>? How would you do it without asking directly?'
          ],
          wordbank: [
            { w: 'punctual', ipa: '/ˈpʌŋk.tʃu.əl/', d: 'arriving at the arranged time' },
            { w: 'diligent', ipa: '/ˈdɪl.ɪ.dʒənt/', d: 'working carefully and with steady effort' },
            { w: 'ahead of schedule', d: 'earlier than planned' },
            { w: 'a tight deadline', d: 'very little time in which to finish something' },
            { w: 'procrastinate', ipa: '/prəʊˈkræs.tɪ.neɪt/', d: 'keep putting off what you should be doing' },
            { w: 'restless', d: 'unable to settle or stay still' },
            { w: 'carefree', d: 'free from worry or responsibility' },
            { w: 'malleable', ipa: '/ˈmæl.i.ə.bəl/', d: 'easily shaped, changed or influenced' }
          ],
          noteLabel: 'My Notes'
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Everything worth taking away from the lesson, with pronunciation and word families.',
          entries: [
            { w: 'nonchalant', ipa: '/ˈnɒnʃəl(ə)nt/', pos: 'adjective', d: 'calm and unbothered, as if nothing could worry you',
              ex: 'She was nonchalant about the deadline, which drove the rest of us mad.', f: 'nonchalance (n) · nonchalantly (adv)' },
            { w: 'fidgety', ipa: '/ˈfɪdʒ.ɪ.ti/', pos: 'adjective', d: 'unable to keep still, usually from boredom or nerves',
              ex: 'He gets fidgety in any meeting that runs past twenty minutes.', f: 'fidget (v, n) · to fidget with something' },
            { w: 'tenacious', ipa: '/təˈneɪ.ʃəs/', pos: 'adjective', d: 'determined, refusing to let go of a goal',
              ex: 'Tenacious enough to call back eleven times.', f: 'tenacity (n) · tenaciously (adv)' },
            { w: 'courteous', ipa: '/ˈkɜː.ti.əs/', pos: 'adjective', d: 'polite and respectful towards other people',
              ex: 'A courteous reply, even to a rude email.', f: 'courtesy (n) · courteously (adv) · discourteous (opp)' },
            { w: 'conscientious', ipa: '/ˌkɒn.ʃiˈen.ʃəs/', pos: 'adjective', d: 'careful and thorough about doing things properly',
              ex: 'Too conscientious to leave a form half-finished.', f: 'conscientiousness (n) · conscientiously (adv) · not the same word as conscious' },
            { w: 'inconsiderate', ipa: '/ˌɪn.kənˈsɪd.ər.ət/', pos: 'adjective', d: 'not thinking about how your actions affect other people',
              ex: 'Replying to messages while someone is talking looks inconsiderate.', f: 'considerate (opp) · consideration (n) · inconsiderately (adv)' },
            { w: 'sloppy', ipa: '/ˈslɒp.i/', pos: 'adjective', d: 'careless and untidy in your work or appearance',
              ex: 'Sloppy figures in the report cost us the contract.', f: 'sloppiness (n) · sloppily (adv)' },
            { w: 'punctual', ipa: '/ˈpʌŋk.tʃu.əl/', pos: 'adjective', d: 'arriving or happening at the arranged time',
              ex: 'Punctual to the minute, every time.', f: 'punctuality (n) · punctually (adv)' },
            { w: 'diligent', ipa: '/ˈdɪl.ɪ.dʒənt/', pos: 'adjective', d: 'working carefully and with steady effort',
              ex: 'A diligent reader of the small print.', f: 'diligence (n) · diligently (adv)' },
            { w: 'get engrossed in', ipa: '/ɪnˈɡrəʊst/', pos: 'phrase', d: 'become so absorbed in something that you notice nothing else',
              ex: 'I got engrossed in the edit and missed two calls.', f: 'engrossing (adj) · an engrossing task' },
            { w: 'lose track of time', ipa: '—', pos: 'phrase', d: 'stop noticing how much time has passed',
              ex: 'I lose track of time whenever I am marking.', f: 'keep track of time (opp)' },
            { w: 'set in stone', ipa: '—', pos: 'phrase', d: 'fixed, impossible or very hard to change',
              ex: 'My Sunday routine is set in stone.', f: 'nothing is set in stone · opposite idea: malleable' },
            { w: 'malleable', ipa: '/ˈmæl.i.ə.bəl/', pos: 'adjective', d: 'easily shaped, changed or influenced',
              ex: 'Habits are more malleable than character.', f: 'malleability (n)' },
            { w: 'self-sabotage', ipa: '/ˌself ˈsæb.ə.tɑːʒ/', pos: 'noun, verb', d: 'behaving in a way that defeats your own goal',
              ex: 'Leaving at the last possible minute is self-sabotage.', f: 'self-sabotaging (adj)' },
            { w: 'procrastinate', ipa: '/prəʊˈkræs.tɪ.neɪt/', pos: 'verb', d: 'keep putting off what you should be doing',
              ex: 'I procrastinate most on the tasks I care about.', f: 'procrastination (n) · procrastinator (n)' },
            { w: 'ahead of schedule', ipa: '—', pos: 'phrase', d: 'earlier than planned',
              ex: 'He is uneasy unless he is ahead of schedule.', f: 'behind schedule (opp) · on schedule' },
            { w: 'a tight deadline', ipa: '—', pos: 'phrase', d: 'very little time in which to finish something',
              ex: 'She works best against a tight deadline.', f: 'meet, miss, push back a deadline' }
          ]
        }
      ]
    },

    /* -------------------------------------------------------- resources */
    {
      id: 'resources', type: 'resources', num: '↓', label: 'Lesson resources', sub: 'save as PDF',
      title: 'Lesson resources',
      rubric: 'Everything new from this lesson on one page. Download it as a PDF and send it to the learner.',
      sections: [
        { h: 'Target vocabulary', kind: 'vocab', from: 'vocab' },
        { h: 'Phrases to reuse', kind: 'list', items: [
          'be ahead of schedule · run behind schedule',
          'work under a tight deadline · meet a deadline · push a deadline back',
          'get engrossed in something and lose track of time',
          'be set in stone, as opposed to malleable',
          'engage in self-sabotage by procrastinating',
          'have regard for other people’s time',
          'lean towards being a timekeeper or a timebender'
        ] },
        { h: 'Language patterns', kind: 'pairs', items: [
          ['Adverb + adjective, to grade a trait', 'consistently polite · quite sloppy · remarkably efficient'],
          ['Despite + noun or -ing, to concede', 'Despite his diligent approach, he often appears fidgety.'],
          ['Apart from being + adjective', 'Apart from being the most conscientious person I know, she is also courteous.'],
          ['even when / even if', 'They liked her even when she was careless and disorganized.'],
          ['so + adjective + that, for result', 'She is so determined that she forgets everyone around her.'],
          ['lean towards + -ing, to hedge a verdict', 'I think you lean towards being a timekeeper.'],
          ['It is + adjective + to + infinitive', 'In her line of work it is crucial to be courteous.']
        ] },
        { h: 'What the video said', kind: 'list', items: [
          'Conscientiousness is one of the major traits behind lateness. [01:30]',
          'To gauge punctuality, ask someone how tidy and organized they are. [01:42]',
          'Timebenders experience time differently: it stretches and shrinks when they are engrossed, and one study found some people estimate time passing better than others. [02:09]',
          '“I can be on time when it matters” can hurt, because it ranks the people you are late for. [03:40]',
          'Deadlines motivate when they are real, external and carry consequences. [03:54]',
          'If people expect you to be late, you probably will be, and that becomes self-sabotage. [04:27]',
          'To become more conscientious: a comprehensive daily schedule, specific times for tidying, and awareness of when you do these things. [04:57]'
        ] },
        { h: 'Try this during the week', kind: 'list', items: [
          'Estimate how long three tasks will take, write the number down, then time yourself and compare.',
          'Pick one recurring appointment and arrive five minutes early all week. Notice what you had to change.',
          'Describe three people you work with out loud, in English, using three of the new adjectives.'
        ] }
      ]
    }
  ],

  /* --------------------------------------- procedure notes for the guide */
  teacher: [
    { h: 'Before you start', b: ['Open this guide in its own tab and keep it on your screen only. The lesson tab is the one to share.',
      'Tasks 3, 4 and the revision mark themselves in the app, so you can let the student drive and step in on the explanations.'] },
    { h: 'Task 1 · Lead-in', b: ['No key. Press for the reason behind the choice, not the choice itself.',
      'Useful follow-up: which definition would their most punctual colleague choose?'] },
    { h: 'Task 3 · After the answer', b: ['Ask students to think of three traits for each type. It feeds straight into task 4.'] },
    { h: 'Task 4 · Extra', b: ['Ask which sentences fit a timekeeper, a timebender, both or neither, and why.',
      'Drill the four awkward words: nonchalant, conscientious, courteous, inconsiderate.'] },
    { h: 'Task 10 · Setup', b: ['Use the card buttons so each student sees only their own questions.',
      'Collect two or three summaries aloud before task 11; they make the final discussion sharper.'] },
    { h: 'Timing', b: ['Tasks 1 to 4: about 35 minutes. Tasks 5 to 9: about 35 minutes. Tasks 10 to 11: about 20 minutes.',
      'Revision and the vocabulary bank work as homework or as a second lesson.',
      'Send the learner the Lesson resources handout at the end.'] }
  ]
});
