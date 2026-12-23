/* CAE Prep · Session 07 – Creative Minds */

const LESSON = {
  id: 'cae-m03-s07',
  title: 'Creative Minds',
  series: 'CAE Prep · Session 07',
  papers: ['Reading & Use of English Part 3', 'Speaking Parts 3–4'],
  types: ['Reading', 'Word formation', 'Speaking'],
  length: '90 minutes',
  blurb: 'Creativity without the clichés. A reading that argues originality is mostly revision, the word families examiners actually test in Part 3, and a speaking task that forces learners off <em>inspiration</em> and onto <em>persistence</em>, <em>constraint</em> and <em>a body of work</em>.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Before we start', skill: 'Speaking',
      instr: 'In pairs. Two minutes each, then feed back to the room.',
      prompts: [
        { q: 'Think of something you have made that you were pleased with. How much of it arrived at once, and how much was changed afterwards?' },
        { q: 'Who counts as creative?', sub: ['a novelist', 'a chef', 'an accountant who finds a better way to file', 'a teacher adapting a lesson at 8am', 'a child'] },
        { q: 'Do limits help or hurt? Think of a time having fewer options made something better.' }
      ],
      note: 'Hold them on the third prompt. The reading is about constraint, and the clichéd answer – "limits kill creativity" – is the one worth having on the board before they read.'
    },

    {
      n: 2, type: 'vocab', title: 'The vocabulary of making things (A)', skill: 'Vocabulary',
      instr: 'Five items from the reading. Match each to its meaning, then check.',
      defs: [
        'The first rough version, made to be changed.',
        'Taking something apart to see how it was built.',
        'A limit that shapes what can be made.',
        'All the work one person has produced over time.',
        'Continuing although results are slow or absent.'
      ],
      items: [
        { word: 'a constraint', pos: '(n)', key: 'c', ipa: '/kənˈstreɪnt/', phon: 'kuhn-STRAYNT', example: 'The budget was a constraint, and the film was better for it.' },
        { word: 'a body of work', pos: '(n)', key: 'd', ipa: '/ˈbɒdi əv wɜːk/', phon: 'BOD-ee uhv WURK', example: 'Judge her on the body of work, not on one bad exhibition.' },
        { word: 'a draft', pos: '(n)', key: 'a', ipa: '/drɑːft/', phon: 'drahft', example: 'The first draft is allowed to be bad; that is what it is for.' },
        { word: 'persistence', pos: '(n)', key: 'e', ipa: '/pəˈsɪstəns/', phon: 'puh-SIST-uhns', example: 'Persistence looks unremarkable until you see ten years of it at once.' },
        { word: 'reverse-engineer', pos: '(v)', key: 'b', ipa: '/rɪˈvɜːs ˌendʒɪˈnɪə/', phon: 'ri-VURSS en-ji-NEER', example: 'He reverse-engineered the opening chapter to see how the tension was built.' }
      ]
    },
    {
      n: 3, type: 'vocab', title: 'The vocabulary of making things (B)', skill: 'Vocabulary',
      instr: 'Five items from the reading. Match each to its meaning, then check.',
      defs: [
        'Sudden understanding that reorganises what you already knew.',
        'Carefully selecting and arranging the work of others.',
        'Borrowing openly and transforming, rather than copying.',
        'Doing something so often it stops requiring attention.',
        'Afraid to begin because the result might be poor.'
      ],
      items: [
        { word: 'curate', pos: '(v)', key: 'b', ipa: '/kjʊˈreɪt/', phon: 'kyuu-RATE', example: 'Curating what you take in matters as much as what you put out.' },
        { word: 'an insight', pos: '(n)', key: 'a', ipa: '/ˈɪnsaɪt/', phon: 'IN-site', example: 'The insight was not new information but a new arrangement of old information.' },
        { word: 'internalise', pos: '(v)', key: 'd', ipa: '/ɪnˈtɜːnəlaɪz/', phon: 'in-TUR-nuh-lize', example: 'After a thousand sketches the proportions are internalised.' },
        { word: 'inhibited', pos: '(adj)', key: 'e', ipa: '/ɪnˈhɪbɪtɪd/', phon: 'in-HIB-i-tid', example: 'Beginners are often too inhibited to make anything badly.' },
        { word: 'derivative', pos: '(adj)', key: 'c', ipa: '/dɪˈrɪvətɪv/', phon: 'di-RIV-uh-tiv', example: 'The early songs were derivative, and he says so himself.' }
      ]
    },

    {
      n: 4, type: 'text', title: 'Reading for gist', skill: 'Reading',
      instr: 'Read it straight through for the argument, not the examples.',
      heading: 'NOBODY STARTS FROM NOTHING',
      html: `<p>Ask people where ideas come from and most will describe a moment: the bath, the walk, the sudden arrival of the thing fully formed. Ask them to describe the following six months and the story goes quiet, because the following six months consist of revision, and revision does not make an anecdote.</p>
<p>The romantic account survives because it is flattering and short. The alternative account is neither. It holds that almost nothing is made from nothing; that work begins <em>derivative</em> and becomes original through accumulated change; and that the interesting question is not where an idea came from but what its maker did to it afterwards.</p>
<p>Take the first <em>draft</em>, which almost every experienced maker treats as disposable and almost every beginner treats as a verdict. The beginner is too <em>inhibited</em> to produce something bad, and so produces nothing, or produces one careful thing and stops. The experienced writer produces a bad version on purpose, quickly, because a bad version can be argued with and a blank page cannot. What looks like confidence is mostly a willingness to be embarrassed in private.</p>
<p>Then there is the matter of limits. We are told that creativity needs freedom, and sometimes it does. But ask anyone who has worked to a brief: a <em>constraint</em> – a fixed length, a missing colour, no budget, a client who will not move – rules out the obvious solutions early and forces the search somewhere less crowded. A poet choosing a sonnet is not choosing a smaller room; they are choosing a room where the furniture is already arranged, so the argument has to be about something else.</p>
<p>Where, then, does the material come from? Mostly from what the maker has taken in and how carefully they have <em>curated</em> it. There is a practice, common and rarely discussed, of taking finished work apart to see how it functions – to <em>reverse-engineer</em> a chapter, a recipe, a chord change – not to copy it but to make its machinery visible. Do this often enough and the moves are <em>internalised</em>; they become available without being summoned. What is later described as instinct is usually this, forgotten.</p>
<p>The <em>insight</em>, when it arrives, is seldom new information. It is a rearrangement: two things that were already in the room, suddenly placed next to each other. That is why it feels like a gift rather than an achievement, and why so many people conclude they were lucky. They were, but luck of this kind is highly correlated with volume.</p>
<p>All of which makes <em>persistence</em> the least glamorous and most reliable predictor of the lot. Not grim endurance – simply continuing to make things while the results are still mediocre, long enough to build <em>a body of work</em> that can be looked at as a whole. Judged one piece at a time, every maker looks inconsistent. Judged across ten years, the ones who kept going look like geniuses, and some of them are. The rest merely finished.</p>`,
      question: 'What does the writer say originality actually depends on?',
      answer: 'revision',
      accept: ['revision', 'persistence', 'revising', 'changing it afterwards', 'what you do afterwards', 'volume', 'keeping going', 'accumulated change', 'constraint and persistence', 'rearrangement'],
      explain: 'The writer replaces the moment-of-inspiration story with <strong>revision and persistence</strong>: work starts derivative and becomes original through accumulated change, helped by constraint and by taking other work apart. Anything naming revision, persistence, volume or what the maker does afterwards is right. "Inspiration" or "talent" is exactly the account the writer is arguing against.'
    },

    {
      n: 5, type: 'gapfill', title: 'Word formation', skill: 'Reading & Use of English Part 3',
      instr: 'Put the word in brackets into the right form. One word per gap – and look at whether the gap needs a noun, an adjective or a verb before you decide.',
      hint: 'Part 3 tests the family, not the word: persist → persistence → persistent → persistently',
      items: [
        { s: 'What looks like talent is usually ___ over a very long period. (PERSIST)', a: 'persistence', m: '<strong>persistence</strong> – noun after <em>is</em>. The adjective <em>persistent</em> would need a noun after it.' },
        { s: 'His early songs were openly ___ and he has never pretended otherwise. (DERIVE)', a: 'derivative', m: '<strong>derivative</strong> – adjective. Note the meaning shift: not simply "derived", but <em>unoriginal</em>.' },
        { s: 'Beginners are often too ___ to make anything badly. (INHIBIT)', a: 'inhibited', m: '<strong>inhibited</strong> – adjective from a past participle, after <em>too</em>.' },
        { s: 'A missing colour can be a productive ___. (CONSTRAIN)', a: 'constraint', m: '<strong>constraint</strong> – noun after <em>a</em>. Not <em>constrainment</em>, which does not exist.' },
        { s: 'She ___ the proportions after a thousand drawings. (INTERNAL)', a: 'internalised', m: '<strong>internalised</strong> – verb in the past. The <em>-ise / -ize</em> suffix turns the adjective into a verb.' },
        { s: 'The exhibition was beautifully ___ by someone who knew the field. (CURATE)', a: 'curated', m: '<strong>curated</strong> – past participle in the passive.' },
        { s: 'The ___ came from putting two familiar ideas side by side. (INSIGHT)', a: 'insight', m: '<strong>insight</strong> – already a noun; Part 3 sometimes tests whether you resist changing it. The adjective is <em>insightful</em>.' },
        { s: 'Judge her on the whole body of work, not on one ___ piece. (REVISE)', a: 'revised', m: '<strong>revised</strong> – participle used as an adjective before the noun.' },
        { s: 'He took the chapter apart ___, line by line. (SYSTEM)', a: 'systematically', m: '<strong>systematically</strong> – adverb modifying the verb. Two steps from the noun: system → systematic → systematically.' },
        { s: 'The first draft is ___ bad, and deliberately so. (RELIABLE)', a: 'reliably', m: '<strong>reliably</strong> – adverb before the adjective <em>bad</em>. Watch the spelling: the <em>-le</em> becomes <em>-ly</em>, not <em>-lely</em>.' }
      ]
    },

    {
      n: 6, type: 'rephrase', title: 'Say it another way', skill: 'Use of English – paraphrase',
      instr: 'Rephrase each sentence with the language from this lesson. Press Check, then compare with the model.',
      items: [
        { s: 'He kept making things for years before any of them were good.',
          model: 'It took years of persistence before the work was any good.',
          m: '<strong>years of persistence</strong> – the noun carries more weight here than <em>he kept going</em>.' },
        { s: 'Having less money to spend actually improved the film.',
          model: 'The budget was a constraint, and the film was better for it.',
          m: '<strong>a constraint</strong>, plus <em>be better for it</em> – a compact and very idiomatic ending.' },
        { s: 'She took the opening chapter apart to work out how it had been built.',
          model: 'She reverse-engineered the opening chapter.',
          m: '<strong>reverse-engineer</strong> – one verb for a whole clause. Hyphenated as a verb.' },
        { s: 'After enough practice he no longer had to think about it.',
          model: 'After enough practice the moves were internalised.',
          m: '<strong>be internalised</strong> – passive, and much more precise than <em>he got used to it</em>.' },
        { s: 'Look at everything she has made, not at one piece.',
          model: 'Judge her on the body of work.',
          m: '<strong>judge somebody on the body of work</strong> – note the preposition.' },
        { s: 'His first attempts were obviously copied from other people.',
          model: 'His early work was frankly derivative.',
          m: '<strong>derivative</strong>, usually with an adverb of concession: <em>frankly / openly / admittedly derivative</em>.' }
      ]
    },

    {
      n: 7, type: 'match', title: 'Make the sentences', skill: 'Vocabulary',
      instr: 'Match each beginning (1–8) with its ending (a–h).',
      options: [
        { k: 'a', h: 'which is why it feels like luck rather than work.' },
        { k: 'b', h: 'so he produces nothing at all.' },
        { k: 'c', h: 'and the film was better for it.' },
        { k: 'd', h: 'not to copy it but to see the machinery.' },
        { k: 'e', h: 'they stop having to be summoned.' },
        { k: 'f', h: 'looked at across ten years rather than one piece.' },
        { k: 'g', h: 'because a bad version can be argued with.' },
        { k: 'h', h: 'and he is the first to say so.' }
      ],
      stems: [
        'The first <i>draft</i> is deliberately rough,',
        'He is too <i>inhibited</i> to make something badly,',
        'The budget was a <i>constraint</i>,',
        'She <i>reverse-engineered</i> the chapter',
        'Once the moves are <i>internalised</i>,',
        'The <i>insight</i> was a rearrangement of old material,',
        'The early albums were <i>derivative</i>,',
        'A <i>body of work</i> only makes sense'
      ],
      answers: ['g', 'b', 'c', 'd', 'e', 'a', 'h', 'f'],
      meanings: [
        '<strong>a draft</strong> – disposable on purpose; its value is that it can be revised.',
        '<strong>inhibited</strong> – the fear of a bad result producing no result.',
        '<strong>a constraint</strong> – and the idiom <em>be better for it</em>.',
        '<strong>reverse-engineer</strong> – taking apart to understand, not to steal.',
        '<strong>internalise</strong> – available without effort; what gets called instinct.',
        '<strong>an insight</strong> – new arrangement, not new information.',
        '<strong>derivative</strong> – and the honesty that usually accompanies admitting it.',
        '<strong>a body of work</strong> – judged whole, over time.'
      ]
    },

    {
      n: 8, type: 'discuss', title: 'Speaking task', skill: 'Speaking Parts 3–4',
      instr: 'In pairs or threes. Two minutes on the options, one minute to agree. Use at least four items from Activities 2 and 4.',
      prompts: [
        { q: 'Here are things that might make someone more creative. Talk about how much each would really help, then decide which two matter most.',
          sub: ['more free time', 'a tighter deadline', 'studying other people’s work closely', 'an audience waiting', 'permission to fail', 'a smaller budget'] },
        { q: 'Part 4: can creativity be taught, or only encouraged?' },
        { q: 'Is it fair to call early work derivative, or is that just how everyone starts?' },
        { q: 'Which matters more in the end – one outstanding piece, or a consistent body of work?' }
      ],
      note: 'The last prompt is the useful one for Part 4 practice: it has no safe answer and both positions need the lesson’s lexis to argue well.'
    }
  ],

  target: [
    { item: 'a constraint', note: 'a limit that shapes the work – and <em>be better for it</em>' },
    { item: 'a body of work', note: 'judge somebody <em>on</em> the body of work' },
    { item: 'a draft', note: 'the first draft is disposable; that is its purpose' },
    { item: 'persistence', note: 'uncountable – <em>years of persistence</em>' },
    { item: 'reverse-engineer', note: 'take apart to understand how it was built' },
    { item: 'curate', note: 'select and arrange carefully – of input as well as output' },
    { item: 'an insight', note: 'a rearrangement of what you already knew' },
    { item: 'internalise', note: 'usually passive: <em>the moves are internalised</em>' },
    { item: 'inhibited', note: 'too afraid of a bad result to begin' },
    { item: 'derivative', note: 'unoriginal – frankly / openly / admittedly derivative' },
    { item: 'Part 3 families', note: 'persist → persistence → persistent → persistently; system → systematic → systematically' }
  ]
};
