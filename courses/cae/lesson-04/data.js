/* CAE Prep · Session 06 – Careers and Work */

const LESSON = {
  id: 'cae-m03-s06',
  title: 'Careers and Work',
  series: 'CAE Prep · Session 06',
  papers: ['Reading & Use of English Part 2', 'Speaking Parts 3–4'],
  types: ['Reading', 'Vocabulary', 'Speaking'],
  length: '90 minutes',
  blurb: 'The language of work beyond <em>job</em> and <em>salary</em>: the sideways move, the plateau, the thing you are good at and tired of. A reading on why people leave jobs they are succeeding in, the collocations that carry it, and a Part 3 task that makes learners rank rather than list.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Before we start', skill: 'Speaking',
      instr: 'In pairs. Short answers, then change partner after each one.',
      prompts: [
        { q: 'What is the difference, in your language and in English, between <em>a job</em>, <em>a career</em> and <em>work</em>? Is one of them harder to translate?' },
        { q: 'Think of someone who left a job everyone thought they should keep. What do you think the real reason was?' },
        { q: 'Which of these would make you leave a job you were good at?', sub: ['no one notices what you do', 'you stop learning', 'the hours', 'the person above you', 'nothing is wrong, exactly'] }
      ],
      note: 'The last prompt is the one to hold them on. "Nothing is wrong, exactly" is the reading, and most learners have no phrase for it yet.'
    },

    {
      n: 2, type: 'vocab', title: 'The vocabulary of a working life (A)', skill: 'Vocabulary',
      instr: 'Five items from the reading. Match each to its meaning, then check – the answer brings the pronunciation and an example with it.',
      defs: [
        'A period away from a job, usually agreed and temporary.',
        'The feeling that your work has no meaning or value.',
        'Move to a job at the same level rather than a higher one.',
        'A stage at which progress stops although nothing has gone wrong.',
        'Gradual exhaustion caused by work that never lets up.'
      ],
      items: [
        { word: 'plateau', pos: '(n)', key: 'd', ipa: '/ˈplætəʊ/', phon: 'PLAT-oh', example: 'She hit a plateau in her third year and no one could tell her why.' },
        { word: 'a sideways move', pos: '(n)', key: 'c', ipa: '/ˈsaɪdweɪz muːv/', phon: 'SIDE-ways moov', example: 'He took a sideways move into research and has never regretted it.' },
        { word: 'burnout', pos: '(n)', key: 'e', ipa: '/ˈbɜːnaʊt/', phon: 'BURN-out', example: 'Burnout is not tiredness; you cannot sleep it off.' },
        { word: 'disillusionment', pos: '(n)', key: 'b', ipa: '/ˌdɪsɪˈluːʒnmənt/', phon: 'diss-i-LOO-zhuhn-muhnt', example: 'The disillusionment set in long before she handed in her notice.' },
        { word: 'a sabbatical', pos: '(n)', key: 'a', ipa: '/səˈbætɪkl/', phon: 'suh-BAT-i-kuhl', example: 'He took a six-month sabbatical and came back a different teacher.' }
      ]
    },
    {
      n: 3, type: 'vocab', title: 'The vocabulary of a working life (B)', skill: 'Vocabulary',
      instr: 'Five items from the reading. Match each to its meaning, then check – the answer brings the pronunciation and an example with it.',
      defs: [
        'A skill or quality that makes you difficult to replace.',
        'Leave a job quietly, without a fuss or a confrontation.',
        'Persuade someone to leave their job and join you.',
        'The unwritten expectations between an employer and an employee.',
        'Work that fills the hours without producing anything useful.'
      ],
      items: [
        { word: 'the psychological contract', pos: '(n)', key: 'd', ipa: '/ˌsaɪkəˈlɒdʒɪkl ˈkɒntrækt/', phon: 'sy-kuh-LOJ-i-kuhl KON-trakt', example: 'Nothing in writing was broken, but the psychological contract was.' },
        { word: 'poach', pos: '(v)', key: 'c', ipa: '/pəʊtʃ/', phon: 'pohch – rhymes with "coach"', example: 'Their best engineer was poached by a rival within a month.' },
        { word: 'leverage', pos: '(n)', key: 'a', ipa: '/ˈliːvərɪdʒ/', phon: 'LEE-vuh-rij', example: 'Being the only person who understands the system gives her real leverage.' },
        { word: 'busywork', pos: '(n)', key: 'e', ipa: '/ˈbɪziwɜːk/', phon: 'BIZ-ee-wurk', example: 'Most of the week was busywork, and everybody in the room knew it.' },
        { word: 'bow out', pos: '(phr v)', key: 'b', ipa: '/baʊ aʊt/', phon: 'bow (as in "now") OUT', example: 'She bowed out at the end of the project without a word of complaint.' }
      ]
    },

    {
      n: 4, type: 'text', title: 'Reading for gist', skill: 'Reading',
      instr: 'Read it straight through. The question is what the writer thinks the real reason is.',
      heading: 'LEAVING WHILE YOU ARE WINNING',
      html: `<p>The exit interview is the least honest conversation in professional life. People give the reasons that are easy to say – a shorter commute, a better offer, a wish to spend more time with family – and the company writes them down, because written-down reasons can be managed. Nobody says the true one, which is often closer to this: nothing was wrong, and that was the problem.</p>
<p>We have good language for the dramatic departures. <em>Burnout</em> has entered ordinary speech, and rightly, because the thing it names is real and serious. But burnout accounts for a minority of leavings. The larger group is quieter, and it is made up of people who are doing well. They are promoted on schedule. Their reviews are good. They are, by every measure the organisation uses, succeeding – and they are bored in a way they find embarrassing to admit.</p>
<p>What has happened is usually a <em>plateau</em>. Not a fall, not a failure: a flattening. The work that took everything they had two years ago now takes most of a morning. The difficult part has become the familiar part. There is still plenty to do, but almost none of it is new, and a great deal of it is <em>busywork</em> – hours that fill without producing. Being good at something is not the same as being interested in it, and the gap between the two widens silently.</p>
<p>At this point the organisation usually offers the one thing it has: upward movement. More people to manage, more meetings, a better title. For some this is exactly right. For many it is a promotion out of the work they actually liked, and six months later they are managing a team doing the thing they used to enjoy doing themselves. What would have helped was <em>a sideways move</em> – a different problem at the same level – and few companies are built to offer one.</p>
<p>Underneath this sits what researchers call <em>the psychological contract</em>: the set of expectations neither side has written down. You will stretch me. I will stay. When nothing in the written contract has been broken and the person leaves anyway, it is almost always this unwritten one that has quietly failed. The employer is left baffled, and the employee is left explaining the commute.</p>
<p>There is a version of this that ends well, and it is unglamorous. People who stay happily tend to have engineered, often without permission, a change of problem every few years: a transfer, a <em>sabbatical</em>, a project nobody asked for. They treat being <em>poached</em> as a reasonable thing to consider rather than a betrayal. And when they do leave, they <em>bow out</em> well, because the industry is small and the exit interview is not the last conversation.</p>
<p>The advice that follows is not to chase novelty. It is simply to notice the flattening early, while you still have the energy to do something about it, and to say the real reason out loud – at least to yourself.</p>`,
      question: 'According to the writer, why do successful people usually leave their jobs?',
      answer: 'plateau',
      accept: ['plateau', 'they hit a plateau', 'boredom', 'bored', 'the work stops being new', 'they stop learning', 'no new problems', 'the psychological contract', 'nothing is wrong', 'flattening'],
      explain: 'The writer argues that the common reason is a <strong>plateau</strong> – the work flattens, stops being new, and the person is bored while still succeeding. The failure is in the unwritten <strong>psychological contract</strong> (<em>you will stretch me, I will stay</em>), not in pay or conditions. "Burnout" is specifically rejected as the explanation for most cases.'
    },

    {
      n: 5, type: 'gapfill', title: 'Open cloze', skill: 'Reading & Use of English Part 2',
      instr: 'Complete each sentence with one word from the lesson. Watch the form – two of these need a different ending from the one you met in Activity 2.',
      hint: 'plateau · sideways · burnout · disillusionment · sabbatical · contract · poached · leverage · busywork · bow',
      items: [
        { s: 'Her reviews were excellent, but she had hit a ___ and she knew it.', a: 'plateau', m: '<strong>hit / reach a plateau</strong> – the standard collocation. Not <em>arrive at</em>.' },
        { s: 'He turned down the promotion and asked for a ___ move instead.', a: 'sideways', m: '<strong>a sideways move</strong> – same level, different problem. The adjective comes before <em>move</em>, never after.' },
        { s: 'This is not tiredness. ___ is what happens when the work never lets up.', a: 'burnout', m: '<strong>burnout</strong> – uncountable, one word. The verb is two: <em>to burn out</em>.' },
        { s: 'The ___ had set in long before she handed in her notice.', a: 'disillusionment', m: '<strong>disillusionment sets in</strong> – a very natural partner verb for slow feelings.' },
        { s: 'After eleven years he took a six-month ___ and came back changed.', a: 'sabbatical', m: '<strong>take a sabbatical</strong> – countable, and it takes <em>take</em>, not <em>do</em> or <em>make</em>.' },
        { s: 'Nothing in writing had been broken; the psychological ___ had.', a: 'contract', m: '<strong>the psychological contract</strong> – the unwritten expectations on both sides.' },
        { s: 'Their best engineer was ___ by a rival inside a month.', a: 'poached', m: '<strong>be poached (by / from)</strong> – passive is the usual voice here.' },
        { s: 'Being the only person who understands the system gives her enormous ___.', a: 'leverage', m: '<strong>leverage</strong> – uncountable. <em>Give / have / gain leverage.</em>' },
        { s: 'Most of the week was ___: hours that filled without producing anything.', a: 'busywork', m: '<strong>busywork</strong> – uncountable, one word, faintly contemptuous.' },
        { s: 'She chose to ___ out at the end of the project rather than make a scene.', a: 'bow', m: '<strong>bow out</strong> – leave with dignity. Pronounced like <em>now</em>, not like <em>low</em>.' }
      ]
    },

    {
      n: 6, type: 'rephrase', title: 'Say it another way', skill: 'Use of English – paraphrase',
      instr: 'Rephrase each sentence using the language from this lesson, keeping the meaning. Press Check, then compare yours with the model.',
      items: [
        { s: 'She was doing well but had stopped making progress and could not say why.',
          model: 'She had hit a plateau, although nothing had gone wrong.',
          m: '<strong>hit a plateau</strong> compresses the whole idea. The useful partner clause is <em>although nothing had gone wrong</em>.' },
        { s: 'He moved to a job at the same level in a different department.',
          model: 'He made a sideways move into another department.',
          m: '<strong>make a sideways move</strong> – note <em>make</em>, not <em>take</em> or <em>do</em>.' },
        { s: 'A competitor persuaded their best developer to come and work for them.',
          model: 'Their best developer was poached by a competitor.',
          m: '<strong>be poached</strong>. The passive puts the person first, which is where the interest is.' },
        { s: 'Slowly she lost her belief that the work meant anything.',
          model: 'Disillusionment gradually set in.',
          m: '<strong>disillusionment sets in</strong> – a noun plus <em>set in</em> is far more C1 than <em>she became disillusioned</em>.' },
        { s: 'He left at the right moment and without any argument.',
          model: 'He bowed out at the right moment.',
          m: '<strong>bow out</strong> already contains "without a fuss", so the second half of the sentence is redundant once you use it.' },
        { s: 'She is the only one who can do it, which puts her in a strong position.',
          model: 'That gives her considerable leverage.',
          m: '<strong>give somebody leverage</strong> – and the adjectives that collocate: <em>considerable / real / enormous leverage</em>.' }
      ]
    },

    {
      n: 7, type: 'match', title: 'Make the sentences', skill: 'Vocabulary',
      instr: 'Match each beginning (1–8) with its ending (a–h). Go by the collocation, not the topic.',
      options: [
        { k: 'a', h: 'and came back with an entirely different idea of the job.' },
        { k: 'b', h: 'so she asked for a different problem instead of a bigger title.' },
        { k: 'c', h: 'which is why nobody could point to anything that had been broken.' },
        { k: 'd', h: 'long before anyone in the office noticed.' },
        { k: 'e', h: 'and the exit interview recorded the commute.' },
        { k: 'f', h: 'because the industry is smaller than people think.' },
        { k: 'g', h: 'none of which produced anything anyone would miss.' },
        { k: 'h', h: 'within a month of the product launching.' }
      ],
      stems: [
        'She had <i>hit a plateau</i>,',
        'The <i>psychological contract</i> was never written down,',
        '<i>Disillusionment</i> had set in',
        'He took a <i>sabbatical</i>',
        'Their lead designer was <i>poached</i>',
        'The week was three days of <i>busywork</i>,',
        'It is worth <i>bowing out</i> well,',
        'The real reason was never said out loud,'
      ],
      answers: ['b', 'c', 'd', 'a', 'h', 'g', 'f', 'e'],
      meanings: [
        '<strong>hit a plateau</strong> – progress flattens though nothing has failed.',
        '<strong>the psychological contract</strong> – unwritten, which is exactly why breaking it is hard to prove.',
        '<strong>disillusionment sets in</strong> – slow and usually invisible to others.',
        '<strong>take a sabbatical</strong> – a planned absence, and often a change of view.',
        '<strong>be poached</strong> – and the time phrase that usually follows it.',
        '<strong>busywork</strong> – the giveaway is that nobody would miss the output.',
        '<strong>bow out</strong> – leave with dignity; the reason is practical as much as moral.',
        '<strong>say something out loud</strong> – the writer’s closing advice, and the contrast with the exit interview.'
      ]
    },

    {
      n: 8, type: 'discuss', title: 'Speaking task', skill: 'Speaking Parts 3–4',
      instr: 'In pairs or threes. Two minutes on the options, then one minute to agree. Use at least four items from Activities 2 and 4.',
      prompts: [
        { q: 'Here are things a company could offer someone who has hit a plateau. Talk about how effective each would be, then decide which two are worth the money.',
          sub: ['a promotion', 'a sideways move', 'a paid sabbatical', 'a pay rise', 'a new manager', 'a budget for a project of their own'] },
        { q: 'Part 4: is it the employer’s job to keep someone interested, or the employee’s?' },
        { q: 'Should people say the real reason in an exit interview? What is lost if nobody ever does?' },
        { q: 'Is "being good at something" a good enough reason to keep doing it?' }
      ],
      note: 'If a pair agrees inside thirty seconds, add "a four-day week at the same pay" and make them rank again – it splits most rooms.'
    }
  ],

  target: [
    { item: 'hit / reach a plateau', note: 'progress flattens although nothing has gone wrong' },
    { item: 'make a sideways move', note: 'same level, different problem – <em>make</em>, not <em>take</em>' },
    { item: 'burnout', note: 'uncountable noun; the verb is two words, <em>burn out</em>' },
    { item: 'disillusionment sets in', note: 'the natural partner verb for a slow feeling' },
    { item: 'take a sabbatical', note: 'countable, and it takes <em>take</em>' },
    { item: 'the psychological contract', note: 'the unwritten expectations on both sides' },
    { item: 'be poached (by / from)', note: 'usually passive' },
    { item: 'leverage', note: 'uncountable – give / have / gain considerable leverage' },
    { item: 'busywork', note: 'hours that fill without producing; faintly contemptuous' },
    { item: 'bow out', note: 'leave with dignity; rhymes with <em>now</em>' },
    { item: 'say something out loud', note: 'admit it in words, even only to yourself' }
  ]
};
