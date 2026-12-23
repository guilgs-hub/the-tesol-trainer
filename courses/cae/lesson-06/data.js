/* CAE Prep · Session 08 – Culture and Traditions */

const LESSON = {
  id: 'cae-m03-s08',
  title: 'Culture and Traditions',
  series: 'CAE Prep · Session 08',
  papers: ['Reading & Use of English Part 4', 'Speaking Parts 3–4'],
  types: ['Reading', 'Vocabulary', 'Speaking'],
  length: '90 minutes',
  blurb: 'Tradition as something people do, not something people have. A reading on why living traditions keep changing and dead ones never do, the lexis of heritage and belonging, and a speaking task that gets past <em>it is part of our culture</em>.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Before we start', skill: 'Speaking',
      instr: 'In pairs. Short answers, change partner after each.',
      prompts: [
        { q: 'Name a tradition in your family that has changed in your lifetime. Who changed it, and did anyone object?' },
        { q: 'Which of these is still a tradition if you do it alone?', sub: ['a festival meal', 'a song', 'a way of greeting someone', 'a holiday', 'a superstition'] },
        { q: 'Is there anything from your culture you would not want explained to outsiders? Why?' }
      ],
      note: 'The second prompt is doing the work: it separates <em>tradition</em> from <em>habit</em>, which is the distinction the reading turns on.'
    },

    {
      n: 2, type: 'vocab', title: 'The vocabulary of heritage (A)', skill: 'Vocabulary',
      instr: 'Five items from the reading. Match each to its meaning, then check.',
      defs: [
        'Taken from another culture without permission or understanding.',
        'The sense of belonging to a particular group.',
        'Passed from one generation to the next.',
        'Deeply established and difficult to change.',
        'Kept in its original state, deliberately and often artificially.'
      ],
      items: [
        { word: 'handed down', pos: '(phr v)', key: 'c', ipa: '/ˌhændɪd ˈdaʊn/', phon: 'HAN-did DOWN', example: 'The recipe was handed down through four generations and altered by every one of them.' },
        { word: 'preserved', pos: '(adj)', key: 'e', ipa: '/prɪˈzɜːvd/', phon: 'pri-ZURVD', example: 'A carefully preserved ceremony can be the one nobody actually takes part in.' },
        { word: 'cultural identity', pos: '(n)', key: 'b', ipa: '/ˈkʌltʃərəl aɪˈdentəti/', phon: 'KUL-chuh-ruhl eye-DEN-ti-tee', example: 'Food turned out to matter more to their cultural identity than language did.' },
        { word: 'appropriated', pos: '(adj)', key: 'a', ipa: '/əˈprəʊprieɪtɪd/', phon: 'uh-PROH-pree-ay-tid', example: 'The pattern was appropriated by a fashion house that had never asked.' },
        { word: 'entrenched', pos: '(adj)', key: 'd', ipa: '/ɪnˈtrentʃt/', phon: 'in-TRENCHT', example: 'The custom is so entrenched that nobody remembers choosing it.' }
      ]
    },
    {
      n: 3, type: 'vocab', title: 'The vocabulary of heritage (B)', skill: 'Vocabulary',
      instr: 'Five items from the reading. Match each to its meaning, then check.',
      defs: [
        'Something regarded as too important to question.',
        'Made simpler and more appealing for visitors.',
        'The gradual mixing of cultures through contact and trade.',
        'Existing in practice rather than in writing.',
        'Revived after a period of being forgotten.'
      ],
      items: [
        { word: 'sanitised', pos: '(adj)', key: 'b', ipa: '/ˈsænɪtaɪzd/', phon: 'SAN-i-tized', example: 'What the tourists see is a sanitised version, forty minutes long.' },
        { word: 'cross-pollination', pos: '(n)', key: 'c', ipa: '/ˌkrɒs pɒlɪˈneɪʃn/', phon: 'kross pol-i-NAY-shuhn', example: 'Centuries of cross-pollination produced the dish they now call authentic.' },
        { word: 'sacrosanct', pos: '(adj)', key: 'a', ipa: '/ˈsækrəʊsæŋkt/', phon: 'SAK-roh-sankt', example: 'The date is sacrosanct; everything else about the festival is negotiable.' },
        { word: 'revived', pos: '(adj)', key: 'e', ipa: '/rɪˈvaɪvd/', phon: 'ri-VYVD', example: 'The revived dance is danced faster than the original ever was.' },
        { word: 'unwritten', pos: '(adj)', key: 'd', ipa: '/ʌnˈrɪtn/', phon: 'un-RIT-uhn', example: 'The rules are unwritten, which is precisely why they are obeyed.' }
      ]
    },

    {
      n: 4, type: 'text', title: 'Reading for gist', skill: 'Reading',
      instr: 'Read it straight through. The question is what the writer thinks a living tradition is.',
      heading: 'THE RECIPE THAT NEVER EXISTED',
      html: `<p>Every family has a dish that is made the proper way, and every family is wrong about it. Ask three relatives and you will get three versions, each certain, each describing a method that was settled long ago and <em>handed down</em> unchanged. Ask what the grandmother actually did and you will usually find she improvised, substituted, and once left an ingredient out for twenty years because it had become expensive.</p>
<p>This is not a failure of memory. It is how traditions work. We experience them as fixed because they are older than we are, and we assume that what reached us is what was always done. But a tradition that is genuinely alive is being adjusted constantly by the people practising it – which is why the ones that never change are so often the ones nobody practises any more.</p>
<p>Consider what happens when a custom is formally <em>preserved</em>. A dance is recorded, a costume standardised, a date fixed. The intention is protective and the result is a kind of freezing: the version from the year of the recording becomes the correct one, and every later variation becomes a mistake. Meanwhile the dance as people actually danced it – faster each decade, with new steps borrowed from somewhere else – is now, officially, wrong.</p>
<p>The same thing happens on a larger scale with tourism. Festivals get shortened, explained, made punctual; the parts that were confusing or slow or slightly frightening are quietly removed. What remains is a <em>sanitised</em> version, performed on time, and often performed by people who go home afterwards to celebrate the real one privately. Two traditions now exist where there was one.</p>
<p>Underneath all this sits an awkward historical fact. Almost everything we call authentic is the product of <em>cross-pollination</em>: trade routes, migration, invasions, intermarriage, somebody’s grandmother trying something she had seen elsewhere. The national dishes of half of Europe depend on plants from the Americas. The instruments in the folk music arrived with foreigners. Purity is a story told backwards about a mixture.</p>
<p>None of which means that objections to <em>appropriation</em> are confused. There is a clear difference between a culture borrowing because it chose to and a culture being borrowed from while it is being ignored – between exchange and extraction. The test is not whether something moved but whether the people it came from were asked, credited, or in the room.</p>
<p>So what is worth keeping? The writer’s answer is unfashionable: not the form but the function. Ask what the tradition is for – marking a year, binding a family, remembering a dead person, making a hard season bearable – and let the form move. The families whose traditions survive are rarely the strictest. They are the ones who let the recipe change and kept the Sunday.</p>`,
      question: 'What does the writer say keeps a tradition alive?',
      answer: 'change',
      accept: ['change', 'changing', 'adaptation', 'adapting', 'letting it change', 'the function not the form', 'function', 'keeping the purpose', 'being practised', 'use'],
      explain: 'The writer argues that a living tradition is one that <strong>keeps changing</strong> because people are still practising it, and that preserving the <strong>function</strong> (what it is for) matters more than preserving the form. Freezing the form – recording, standardising, sanitising for visitors – is what kills it. "Preserving it exactly" is the position the text argues against.'
    },

    {
      n: 5, type: 'gapfill', title: 'Key word transformations', skill: 'Reading & Use of English Part 4',
      instr: 'Complete each sentence with one word from the lesson so that it means the same as the sentence above it. Watch the form.',
      hint: 'handed · preserved · identity · appropriated · entrenched · sanitised · cross-pollination · sacrosanct · revived · unwritten',
      items: [
        { s: 'The recipe passed from mother to daughter for four generations. → It was ___ down through four generations.', a: 'handed', m: '<strong>hand something down</strong> – the fixed phrasal verb for generations. <em>Pass down</em> also works; <em>give down</em> does not.' },
        { s: 'Nobody has let the ceremony change at all. → The ceremony has been carefully ___.', a: 'preserved', m: '<strong>preserve</strong> – and note the writer’s irony: carefully preserved often means no longer practised.' },
        { s: 'Food mattered more to who they felt they were than language did. → Food mattered more to their cultural ___.', a: 'identity', m: '<strong>cultural identity</strong> – a fixed pair. Not <em>cultural personality</em>.' },
        { s: 'A fashion house used the pattern without asking anyone. → The pattern was ___ by a fashion house.', a: 'appropriated', m: '<strong>be appropriated</strong> – passive, and it carries the criticism. Compare the neutral <em>borrowed</em>.' },
        { s: 'The custom is so old that nobody remembers choosing it. → The custom is deeply ___.', a: 'entrenched', m: '<strong>deeply entrenched</strong> – the adverb that almost always comes with it.' },
        { s: 'The version performed for visitors leaves out everything difficult. → Visitors get a ___ version.', a: 'sanitised', m: '<strong>a sanitised version</strong> – cleaned up and made easy. Strongly disapproving.' },
        { s: 'Cultures mixed through trade and migration for centuries. → Centuries of ___ produced the dish.', a: 'cross-pollination', m: '<strong>cross-pollination</strong> – hyphenated, uncountable here. A metaphor from botany.' },
        { s: 'The date cannot be questioned; everything else can. → The date is ___.', a: 'sacrosanct', m: '<strong>sacrosanct</strong> – too important to question. Often used slightly drily, as here.' },
        { s: 'The dance was forgotten for fifty years and then brought back. → The ___ dance is danced faster than the original.', a: 'revived', m: '<strong>revived</strong> – before the noun. The verb is <em>revive</em>; the noun is <em>a revival</em>.' },
        { s: 'The rules are not written anywhere, and that is why they hold. → The rules are ___, which is why they are obeyed.', a: 'unwritten', m: '<strong>unwritten rules</strong> – a very common collocation, and the one examiners like.' }
      ]
    },

    {
      n: 6, type: 'rephrase', title: 'Say it another way', skill: 'Use of English – paraphrase',
      instr: 'Rephrase each sentence with the language from this lesson. Press Check, then compare with the model.',
      items: [
        { s: 'The festival they show tourists has had all the difficult parts taken out.',
          model: 'What the tourists see is a sanitised version.',
          m: '<strong>a sanitised version</strong> – one noun phrase for a whole clause, and it carries the judgement.' },
        { s: 'The dish exists because ingredients and ideas moved between cultures for centuries.',
          model: 'The dish is the product of centuries of cross-pollination.',
          m: '<strong>the product of</strong> plus <strong>cross-pollination</strong> – the frame the reading uses twice.' },
        { s: 'Everyone accepts the date without question; nothing else is fixed.',
          model: 'The date is sacrosanct; everything else is negotiable.',
          m: '<strong>sacrosanct</strong> against <strong>negotiable</strong> – a neat pair for contrast.' },
        { s: 'Nobody wrote the rules down, and yet everybody follows them.',
          model: 'The rules are unwritten, which is precisely why they are obeyed.',
          m: '<strong>unwritten rules</strong>, plus the <em>which is precisely why</em> structure – useful in Part 4 writing too.' },
        { s: 'They took the design and never credited where it came from.',
          model: 'The design was appropriated without credit.',
          m: '<strong>be appropriated</strong> – and <em>without credit</em>, which names the actual objection.' },
        { s: 'The habit is so old that nobody can remember a time before it.',
          model: 'The habit is deeply entrenched.',
          m: '<strong>deeply entrenched</strong> – and notice how much shorter the English gets.' }
      ]
    },

    {
      n: 7, type: 'match', title: 'Make the sentences', skill: 'Vocabulary',
      instr: 'Match each beginning (1–8) with its ending (a–h).',
      options: [
        { k: 'a', h: 'and every generation altered it.' },
        { k: 'b', h: 'which is why they are obeyed without discussion.' },
        { k: 'c', h: 'so the version from 1974 became the correct one.' },
        { k: 'd', h: 'performed on time and forty minutes long.' },
        { k: 'e', h: 'while the people it came from were never asked.' },
        { k: 'f', h: 'though half its ingredients crossed an ocean to get there.' },
        { k: 'g', h: 'but everything else about the festival is negotiable.' },
        { k: 'h', h: 'that nobody remembers anyone choosing it.' }
      ],
      stems: [
        'The recipe was <i>handed down</i>',
        'The dance was recorded and <i>preserved</i>,',
        'What the visitors get is a <i>sanitised</i> version,',
        'The pattern was <i>appropriated</i>',
        'The dish is called authentic,',
        'The date is <i>sacrosanct</i>,',
        'The rules are <i>unwritten</i>,',
        'The custom is so <i>entrenched</i>'
      ],
      answers: ['a', 'c', 'd', 'e', 'f', 'g', 'b', 'h'],
      meanings: [
        '<strong>hand down</strong> – and the reading’s point: handing down includes altering.',
        '<strong>preserve</strong> – freezing one year’s version and making all others wrong.',
        '<strong>sanitised</strong> – shortened, punctual, with the difficult parts removed.',
        '<strong>appropriated</strong> – the test is whether the people were asked.',
        '<strong>cross-pollination</strong> – authenticity as a story told backwards about a mixture.',
        '<strong>sacrosanct</strong> – one fixed element, the rest open.',
        '<strong>unwritten rules</strong> – unwritten and therefore unarguable.',
        '<strong>deeply entrenched</strong> – so established that its origin is invisible.'
      ]
    },

    {
      n: 8, type: 'discuss', title: 'Speaking task', skill: 'Speaking Parts 3–4',
      instr: 'In pairs or threes. Two minutes on the options, one minute to agree. Use at least four items from Activities 2 and 4.',
      prompts: [
        { q: 'Here are ways a country might look after a tradition. Talk about how well each would work, then decide which two do the most good.',
          sub: ['recording it and fixing the correct version', 'teaching it in schools', 'funding the families who practise it', 'promoting it to tourists', 'leaving it entirely alone', 'putting it in a museum'] },
        { q: 'Part 4: who has the right to change a tradition – anyone who practises it, or only the people it came from?' },
        { q: 'Is there a clear line between borrowing from a culture and appropriating it? Where would you draw it?' },
        { q: 'If a tradition only survives because tourists pay for it, has it survived?' }
      ],
      note: 'Prompt 2 reliably splits a room. Push them to use <em>entrenched</em>, <em>sacrosanct</em> and <em>the function rather than the form</em> instead of "it is part of our culture".'
    }
  ],

  target: [
    { item: 'hand something down', note: 'pass between generations – and it includes altering' },
    { item: 'preserved', note: 'kept unchanged, often at the cost of being practised' },
    { item: 'cultural identity', note: 'a fixed pair – not <em>cultural personality</em>' },
    { item: 'be appropriated', note: 'taken without asking or crediting; passive, and critical' },
    { item: 'deeply entrenched', note: 'the adverb almost always comes with it' },
    { item: 'a sanitised version', note: 'cleaned up for visitors; disapproving' },
    { item: 'cross-pollination', note: 'the mixing that produces what we later call authentic' },
    { item: 'sacrosanct', note: 'too important to question; often used drily' },
    { item: 'revived', note: 'brought back after being forgotten; noun <em>a revival</em>' },
    { item: 'unwritten rules', note: 'unwritten and therefore unarguable' },
    { item: 'the function rather than the form', note: 'the writer’s test for what is worth keeping' }
  ]
};
