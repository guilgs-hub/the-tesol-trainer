/* Lesson data file.
   Task types: overview | pick | discuss | findfalse | match | reveal | statements |
               brainstorm | pairwork | gapfill | quiz | vocab | group | resources   */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'having-a-bad-day',
  level: 'A2/B1',
  levels: ['A2', 'B1'],
  title: 'Having a Bad Day',
  subtitle: 'Sequence Words and Mishaps',
  topic: 'Everyday mishaps, telling a story in order, how a bad day feels',
  time: '90 min',
  tags: ['Listening', 'Vocabulary', 'Narrative', 'Speaking'],
  blurb: 'Everything that can go wrong in one day. Students build a set of mishap collocations, follow Sarah through the worst day of her week, sort the sequence words that hold a story together, and end by telling a bad day of their own from start to finish.',
  source: 'Adapted from Linguahouse.',

  audio: {
    missing: true,
    note: 'The recording for task 5 is not on the site. Play it from your own copy, or read the transcript in task 6 aloud twice: once straight through, then slowly for the gaps.'
  },

  tasks: [

    /* ------------------------------------------------------------ plan */
    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan',
      title: 'Having a Bad Day',
      rubric: 'A2 to B1 · around 90 minutes · listening, vocabulary and storytelling. Work through the numbered tabs in order. Tasks 2, 5, 7 and the revision mark themselves and explain every wrong answer.',
      stages: [
        ['1–3', 'Lead-in and mishap language', 'Students talk about their own day, then build six collocations for things that go wrong and use them on each other.'],
        ['4–6', 'Sarah’s bad day', 'Predict the order of events, listen for the missing verbs, then read the transcript and pull out the words that hold the story together.'],
        ['7–8', 'How it feels', 'Five adjectives defined by matching, then applied to three situations.'],
        ['9–11', 'Telling the story', 'Pair storytelling from prompts, then what people do to recover, then each student tells a bad day of their own.'],
        ['R', 'Revision', 'Self-marking recap of the collocations and the sequence words, plus the vocabulary bank.']
      ],
      inClass: 'tasks 2, 5, 7 and the revision mark themselves, and every wrong answer says why it is wrong. ' +
        'Notes and answers stay in this browser until you press Reset.',
      note: 'Task 5 needs the recording. If you do not have it to hand, read the transcript in task 6 aloud instead: once at normal speed, then slowly.'
    },

    /* --------------------------------------------------------------- 1 */
    {
      id: 't1', type: 'discuss', num: 1, label: 'Warm up', sub: 'speaking',
      title: 'Three small disasters',
      rubric: 'Picture each one for a moment, then take the questions one at a time.',
      lead: '<p>Someone drops a hot pan and dinner goes across the kitchen floor. Someone comes out to the car and finds a flat tyre. Someone comes home to a dog sitting beside a chewed shoe. What do the three have in common?</p>',
      questions: [
        'Are you having a good day or a bad day today? Why?',
        'When was the last time you had a bad day?',
        'What sort of thing can turn a day bad?',
        'Can you think of two words that mean the same as <b>bad</b>?'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 2 */
    {
      id: 't2', type: 'match', num: 2, label: 'What can go wrong', sub: 'vocabulary',
      title: 'Build the six phrases',
      rubric: 'Each verb on the left goes with one ending on the right. Choose an ending and press Check on that line, or check the whole set at the bottom. A wrong line stays open, so you can try again.',
      phrases: [
        { id: 'p1', text: 'an argument / an accident', defines: 'have',               inSentence: 'A' },
        { id: 'p2', text: 'stuck in a traffic jam',    defines: 'get',                inSentence: 'B' },
        { id: 'p3', text: 'a flight / a bus / a train', defines: 'miss',              inSentence: 'C' },
        { id: 'p4', text: 'for work',                  defines: 'be late',            inSentence: 'D' },
        { id: 'p5', text: 'sick',                      defines: 'get',                inSentence: 'E' },
        { id: 'p6', text: 'something',                 defines: 'lose / break / forget', inSentence: 'F' }
      ],
      items: [
        { l: 'A', word: 'have', a: 'p1',
          s: 'They <b>had</b> <u>an argument</u> on the way to the airport and did not speak for the whole flight.',
          gloss: 'used for arguments and accidents, the things that happen to you rather than things you do on purpose' },
        { l: 'B', word: 'get', a: 'p2',
          s: 'We <b>got</b> <u>stuck in a traffic jam</u> on the bridge and sat there for forty minutes.',
          gloss: 'to become unable to move, held in one place by something' },
        { l: 'C', word: 'miss', a: 'p3',
          s: 'She <b>missed</b> <u>the bus</u> by about ten seconds and watched it pull away.',
          gloss: 'to arrive too late for something that leaves at a fixed time' },
        { l: 'D', word: 'be late', a: 'p4',
          s: 'He <b>was late</b> <u>for work</u> three times last week and his manager noticed.',
          gloss: 'to arrive after the time you were supposed to' },
        { l: 'E', word: 'get', a: 'p5',
          s: 'I <b>got</b> <u>sick</u> the day before the holiday and spent the week in bed.',
          gloss: 'to become ill, with get carrying the change from well to unwell' },
        { l: 'F', word: 'lose / break / forget', a: 'p6',
          s: 'In one morning she <b>lost</b> her keys, <b>broke</b> a glass and <b>forgot</b> <u>her lunch</u>.',
          gloss: 'the three things that happen to objects: it goes missing, it stops working, or it stays behind' }
      ],
      ipa: [['have', '/hæv/'], ['get', '/ɡet/'], ['miss', '/mɪs/'], ['be late', '/bi leɪt/'],
            ['lose', '/luːz/'], ['break', '/breɪk/'], ['forget', '/fəˈɡet/']],
      follow: 'Notice that <b>get</b> turns up twice, with two different meanings. That is normal for get, and worth pointing out early.'
    },

    /* --------------------------------------------------------------- 3 */
    {
      id: 't3', type: 'discuss', num: 3, label: 'Ever happened?', sub: 'speaking',
      title: 'In pairs, ask each other',
      rubric: 'Use the phrases from task 2 in your answers, not just in the questions.',
      questions: [
        'Have you ever missed a flight?',
        'Are you often late for work?',
        'Have you ever broken anything valuable?',
        'Have you had an accident recently?',
        'Do you lose things often?',
        'Is getting stuck in traffic common where you live?',
        'When was the last time you had an argument with someone?'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 4 */
    {
      id: 't4', type: 'brainstorm', num: 4, label: 'Sarah’s day', sub: 'predict',
      title: 'Six things went wrong. What order?',
      rubric: 'These six things all happened to Sarah on the same day. Put them in the order you think they happened, then open the panel to see the order she tells them in.',
      prompt: 'My order',
      showBtn: 'Show the order she tells it in', hideBtn: 'Hide the order',
      placeholder: 'One event per line, first to last …',
      lead: '<p>All six, in the wrong order: she dropped her phone and broke the screen &middot; she got soaking wet in the rain &middot; she missed the bus &middot; she took a cold shower &middot; she forgot her lunch &middot; she was late for work.</p>',
      revealTitle: 'The order Sarah tells it in',
      reveal: [
        'She missed the bus.',
        'She was late for work, and her boss was not happy.',
        'She forgot her lunch and had to go out and buy some.',
        'She got soaking wet, because it was raining.',
        'She dropped her phone and broke the screen.',
        'There was no hot water, so she took a cold shower.'
      ],
      follow: 'The order is not random. Each thing follows the one before it through the day, from the morning bus to the shower at night.'
    },

    /* --------------------------------------------------------------- 5 */
    {
      id: 't5', type: 'gapfill', num: 5, label: 'Listening', sub: 'self-marking',
      title: 'Listen and write the missing word',
      rubric: 'Listen again and complete each sentence with one word. Everything is in the past, so watch the verb forms. A wrong line stays open so you can try again.',
      note: 'If you do not have the recording, your teacher will read the transcript in task 6 aloud.',
      formsTitle: 'Complete the gaps',
      forms: [
        { l: '1', s: 'She {gap} the bus.', a: 'missed', cue: 'miss',
          why: 'she arrived after it had gone', hint: 'The verb is <b>miss</b>. Put it in the past.' },
        { l: '2', s: 'She {gap} late for work.', a: 'was', cue: 'be',
          why: 'late is an adjective here, so it needs the verb be', hint: 'Not a past participle. You need the past of <b>be</b>.' },
        { l: '3', s: 'She {gap} her lunch.', a: 'forgot', cue: 'forget',
          why: 'she left it behind at home', hint: 'The verb is <b>forget</b>, and it is irregular.' },
        { l: '4', s: 'She {gap} soaking wet in the rain.', a: 'got', cue: 'get',
          why: 'get carries the change from dry to wet', hint: 'The same verb you met in task 2 for getting sick.' },
        { l: '5', s: 'She {gap} her phone and broke the screen.', a: 'dropped', cue: 'drop',
          why: 'it fell out of her hand', hint: 'The verb is <b>drop</b>. Double the p before the ending.' },
        { l: '6', s: 'There {gap} no hot water, so she took a cold shower.', a: 'was', cue: 'be',
          why: 'there was is how English says something did not exist at that moment', hint: 'After <b>there</b>, in the past, with no hot water.' }
      ]
    },

    /* --------------------------------------------------------------- 6 */
    {
      id: 't6', type: 'reveal', num: 6, label: 'Sequence words', sub: 'language point',
      title: 'The words that hold a story together',
      rubric: 'Read Sarah’s account below and find the four words that tell you where you are in the story. Then sort the twelve words underneath into beginning, middle and ending, and open each panel to check.',
      lead: '<p class="scriptbox">I had the worst day! <b>First</b>, I missed the bus and was late for work. <b>Then</b>, I realized I had forgotten my lunch, so I had to go and buy some, but it was raining, and I got soaking wet. <b>Later</b>, I dropped my phone and broke the screen. <b>Finally</b>, when I got home, all I wanted was a shower but there was no hot water, so I had to take a cold shower.</p><p>Sort these: after that · finally · first · in the end · it all started when · lastly · later · next · start with · suddenly · then · today</p>',
      items: [
        { h: 'Beginning', t: 'first · today · start with · it all started when' },
        { h: 'Middle', t: 'later · suddenly · then · next · after that' },
        { h: 'Ending', t: 'finally · in the end · lastly' },
        { h: 'Why it matters', t: 'Sequence words tell the listener where they are in the story. Without them the six events in task 4 are just a list of bad luck. With them, they become one day.' }
      ]
    },

    /* --------------------------------------------------------------- 7 */
    {
      id: 't7', type: 'match', num: 7, label: 'How it feels', sub: 'vocabulary',
      title: 'Match the adjective to its meaning',
      rubric: 'Choose a meaning and press Check on that line, or check the whole set at the bottom. A wrong line stays open, so you can try again.',
      phrases: [
        { id: 'q1', text: 'having strong feelings about something you dislike very much', defines: 'angry',      inSentence: 'A' },
        { id: 'q2', text: 'slightly angry',                                              defines: 'annoyed',    inSentence: 'B' },
        { id: 'q3', text: 'feeling disappointed, because you cannot do what you want',   defines: 'frustrated', inSentence: 'C' },
        { id: 'q4', text: 'worried and nervous',                                         defines: 'stressed',   inSentence: 'D' },
        { id: 'q5', text: 'very tired',                                                  defines: 'exhausted',  inSentence: 'E' }
      ],
      items: [
        { l: 'A', word: 'angry', a: 'q1',
          s: 'He was <b>angry</b> about the way he had been treated and said so.',
          gloss: 'the strong one of the five, and the one people apologise for afterwards' },
        { l: 'B', word: 'annoyed', a: 'q2',
          s: 'She was <b>annoyed</b> that the train was late again, but it did not ruin her morning.',
          gloss: 'mild and short-lived, the everyday version of angry' },
        { l: 'C', word: 'frustrated', a: 'q3',
          s: 'After the third failed attempt he was <b>frustrated</b> and wanted to stop.',
          gloss: 'what you feel when something blocks you, not when someone wrongs you' },
        { l: 'D', word: 'stressed', a: 'q4',
          s: 'She gets <b>stressed</b> in the week before an exam and sleeps badly.',
          gloss: 'about pressure and worry rather than anger' },
        { l: 'E', word: 'exhausted', a: 'q5',
          s: 'By the end of that day she was completely <b>exhausted</b>.',
          gloss: 'stronger than tired, with nothing left' }
      ],
      ipa: [['angry', '/ˈæŋɡri/'], ['annoyed', '/əˈnɔɪd/'], ['frustrated', '/frʌˈstreɪtɪd/'],
            ['stressed', '/strest/'], ['exhausted', '/ɪɡˈzɔːstɪd/']]
    },

    /* --------------------------------------------------------------- 8 */
    {
      id: 't8', type: 'discuss', num: 8, label: 'How would you feel?', sub: 'speaking',
      title: 'Take each one and say how you would feel, and why',
      rubric: 'Use the five adjectives from task 7, or any others you prefer. The why matters more than the word.',
      questions: [
        'Your friend loses the headphones you lent them.',
        'You are late for work and miss an important meeting.',
        'You wake up at three in the morning and cannot get back to sleep.'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 9 */
    {
      id: 't9', type: 'pairwork', num: 9, label: 'Short stories', sub: 'speaking',
      title: 'Tell each other about a day that went wrong',
      rubric: 'Take your own card and do not read your partner’s. Build a short story out of your three mishaps, in order, using the sequence words from task 6. Listen to your partner and take notes, because you will report their day back to the class.',
      cards: {
        'Student A': [
          'You overslept because your phone battery died in the night.',
          'You spilled coffee down your shirt on the way out.',
          'You arrived to find the meeting had been moved to yesterday.'
        ],
        'Student B': [
          'You left your umbrella at home on the one rainy morning of the month.',
          'Your card was declined in front of a long queue.',
          'You got home and realised your keys were still on your desk at work.'
        ]
      },
      example: 'Use at least one word from each of the three groups in task 6: one to start, one in the middle, one to finish.'
    },

    /* -------------------------------------------------------------- 10 */
    {
      id: 't10', type: 'brainstorm', num: 10, label: 'Feeling better', sub: 'speaking',
      title: 'What do you do after a bad day?',
      rubric: 'List your own ideas first. Then open the panel and see which of them come up.',
      prompt: 'My Ideas',
      showBtn: 'Show the common answers', hideBtn: 'Hide the answers',
      placeholder: 'One idea per line …',
      lead: '<p>What did Sarah do at the end of her day? And what else can a person do to turn a bad day around?</p>',
      revealTitle: 'Common answers',
      reveal: [
        'Go straight to bed and hope tomorrow is better, which is what Sarah did.',
        'Call or message someone and tell them about it.',
        'Go for a walk or do some exercise.',
        'Cook or order the food you actually want.',
        'Watch something undemanding.',
        'Have a long shower, assuming there is hot water.'
      ]
    },

    /* -------------------------------------------------------------- 11 */
    {
      id: 't11', type: 'discuss', num: 11, label: 'Your bad day', sub: 'speaking',
      title: 'Think of a bad day you have had, and tell it',
      rubric: 'Make notes on the four points first. Then tell the story in small groups, in order, with the sequence words doing the work. The others can ask questions. At the end, decide who had the worst day.',
      questions: [
        'What were you doing?',
        'What happened?',
        'How did you feel?',
        'What did you do to make yourself feel better?'
      ],
      noteLabel: 'My Notes'
    },

    /* -------------------------------------------------------- revision */
    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '2 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'rev', type: 'gapfill', sub: 'self-marking',
          title: 'Complete the words, then choose the right one',
          rubric: 'First complete the five adjectives and press Check words. Then choose the word that fits each sentence. A wrong line stays open so you can try again.',
          stemsTitle: 'Complete the adjectives',
          stems: [
            { l: 'A', stem: 'ann', a: 'annoyed' },
            { l: 'B', stem: 'frust', a: 'frustrated' },
            { l: 'C', stem: 'stre', a: 'stressed' },
            { l: 'D', stem: 'exha', a: 'exhausted' },
            { l: 'E', stem: 'ang', a: 'angry' }
          ],
          words: ['annoyed', 'frustrated', 'stressed', 'exhausted', 'angry'],
          glosses: {
            annoyed: 'slightly angry',
            frustrated: 'blocked from doing what you want',
            stressed: 'worried and under pressure',
            exhausted: 'very tired, with nothing left',
            angry: 'strongly upset about something'
          },
          sentences: [
            { n: 1, text: 'After twelve hours on her feet she was completely <b>worn out</b>.',
              bold: 'worn out', a: 'exhausted', why: 'tiredness taken to its limit' },
            { n: 2, text: 'He was <b>slightly cross</b> about the noise, but he did not say anything.',
              bold: 'slightly cross', a: 'annoyed', why: 'the mild, everyday kind of anger' },
            { n: 3, text: 'She has three deadlines this week and is <b>under a lot of pressure</b>.',
              bold: 'under a lot of pressure', a: 'stressed', why: 'worry and pressure rather than anger' },
            { n: 4, text: 'The printer jammed for the fourth time and he was <b>unable to get anywhere</b>.',
              bold: 'unable to get anywhere', a: 'frustrated', why: 'something is in the way, and that is the feeling' },
            { n: 5, text: 'She was <b>furious</b> when she found out what he had said.',
              bold: 'furious', a: 'angry', why: 'the strong feeling about something you dislike very much' }
          ]
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Everything worth taking away from the lesson, with pronunciation and word families.',
          entries: [
            { w: 'miss the bus', ipa: '/mɪs ðə bʌs/', pos: 'phrase', d: 'to arrive too late for it',
              ex: 'I missed the bus by seconds and had to wait twenty minutes.', f: 'also miss a flight · miss a train' },
            { w: 'be late for', ipa: '/bi leɪt fɔː/', pos: 'phrase', d: 'to arrive after the time you were supposed to',
              ex: 'He was late for work again on Monday.', f: 'lateness (n) · a latecomer (n)' },
            { w: 'get stuck', ipa: '/ɡet stʌk/', pos: 'phrase', d: 'to become unable to move',
              ex: 'We got stuck in traffic for forty minutes.', f: 'stuck (adj) · a traffic jam (n)' },
            { w: 'have an argument', ipa: '/hæv ən ˈɑːɡjumənt/', pos: 'phrase', d: 'to quarrel with someone',
              ex: 'They had an argument about money and nobody won.', f: 'argue (v) · argumentative (adj)' },
            { w: 'get sick', ipa: '/ɡet sɪk/', pos: 'phrase', d: 'to become ill',
              ex: 'She got sick the day before the trip.', f: 'sickness (n) · sickly (adj)' },
            { w: 'soaking wet', ipa: '/ˈsəʊkɪŋ wet/', pos: 'adjective', d: 'completely wet, as wet as you can be',
              ex: 'I walked ten minutes without an umbrella and arrived soaking wet.', f: 'soak (v) · soaked (adj)' },
            { w: 'annoyed', ipa: '/əˈnɔɪd/', pos: 'adjective', d: 'slightly angry',
              ex: 'She was annoyed that the train was late again.', f: 'annoy (v) · annoying (adj) · annoyance (n)' },
            { w: 'frustrated', ipa: '/frʌˈstreɪtɪd/', pos: 'adjective', d: 'disappointed because something is blocking you',
              ex: 'He grew frustrated after the third failed attempt.', f: 'frustrate (v) · frustrating (adj) · frustration (n)' },
            { w: 'stressed', ipa: '/strest/', pos: 'adjective', d: 'worried and under pressure',
              ex: 'I get stressed the week before an exam.', f: 'stress (n, v) · stressful (adj)' },
            { w: 'exhausted', ipa: '/ɪɡˈzɔːstɪd/', pos: 'adjective', d: 'very tired, with nothing left',
              ex: 'By the end of that day she was exhausted.', f: 'exhaust (v) · exhausting (adj) · exhaustion (n)' },
            { w: 'first', ipa: '/fɜːst/', pos: 'sequence word', d: 'opens the story',
              ex: 'First, I missed the bus.', f: 'also today · start with · it all started when' },
            { w: 'then', ipa: '/ðen/', pos: 'sequence word', d: 'moves the story on',
              ex: 'Then I realized I had forgotten my lunch.', f: 'also later · next · after that · suddenly' },
            { w: 'finally', ipa: '/ˈfaɪnəli/', pos: 'sequence word', d: 'closes the story',
              ex: 'Finally, when I got home, there was no hot water.', f: 'also in the end · lastly' }
          ]
        }
      ]
    }
  ]
});
