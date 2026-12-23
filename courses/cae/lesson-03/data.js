/* CAE Prep · Session 05 – Artificial Intelligence */

const LESSON = {
  id: 'cae-m03-s05',
  title: 'Artificial Intelligence',
  series: 'CAE Prep · Session 05',
  papers: ['Reading & Use of English Part 1', 'Speaking Parts 3–4'],
  types: ['Reading', 'Vocabulary', 'Speaking'],
  length: '90 minutes',
  blurb: 'The language we use about machines that decide things. A multiple-choice cloze on everyday smart technology, the vocabulary of automation and trust, and two speaking tasks that push learners past <em>good</em> and <em>bad</em> into <em>accountable</em>, <em>opaque</em> and <em>worth the trade-off</em>.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Before we start', skill: 'Speaking',
      instr: 'In pairs. Two minutes on each, then change partner.',
      prompts: [
        { q: 'Name three things you did today that a machine helped you decide. Did you notice at the time?' },
        { q: 'Where would you refuse to let software make the decision?', sub: ['who gets a job', 'who gets a loan', 'what a court decides', 'what you watch tonight'] },
        { q: 'Is there a difference between a machine being <em>wrong</em> and a person being <em>wrong</em>? Should there be?' }
      ],
      note: 'Keep this to eight minutes. The lexis they need is in Activities 2 and 3 – this is only to find out what they already reach for, and it is usually "good", "bad" and "dangerous".'
    },

    {
      n: 2, type: 'vocab', title: 'The vocabulary of automation (A)', skill: 'Vocabulary',
      instr: 'Five items you will meet in the reading. Match each to its meaning, then check – the answer brings the pronunciation and an example with it.',
      defs: [
        'Gradual worsening of something, often without anyone noticing.',
        'A balance in which you accept something worse to gain something better.',
        'Hidden or impossible to see into; the opposite of transparent.',
        'Done without a human being asked or involved.',
        'Required to explain your decisions and take the blame for them.'
      ],
      items: [
        { word: 'opaque', pos: '(adj)', key: 'c', ipa: '/əʊˈpeɪk/', phon: 'oh-PAKE – rhymes with "cake"', example: 'The bank could not say why it refused her: the model is completely opaque.' },
        { word: 'drift', pos: '(n)', key: 'a', ipa: '/drɪft/', phon: 'drift', example: 'Nobody retrained the system, and the drift in its accuracy went unnoticed for a year.' },
        { word: 'accountable', pos: '(adj)', key: 'e', ipa: '/əˈkaʊntəbl/', phon: 'uh-KOWN-tuh-buhl', example: 'If a machine signs the letter, who is accountable when it is wrong?' },
        { word: 'trade-off', pos: '(n)', key: 'b', ipa: '/ˈtreɪd ɒf/', phon: 'TRADE-off', example: 'Faster diagnosis for less privacy is a trade-off worth arguing about.' },
        { word: 'unprompted', pos: '(adj)', key: 'd', ipa: '/ʌnˈprɒmptɪd/', phon: 'un-PROMP-tid', example: 'The assistant reordered the milk unprompted, which was helpful until it was not.' }
      ]
    },
    {
      n: 3, type: 'vocab', title: 'The vocabulary of automation (B)', skill: 'Vocabulary',
      instr: 'Five items you will meet in the reading. Match each to its meaning, then check – the answer brings the pronunciation and an example with it.',
      defs: [
        'Happening again and again in a way that reinforces itself.',
        'To hand a task or a decision over to someone or something else.',
        'A tendency to favour one group unfairly, built into a system.',
        'Careful and unwilling to take risks.',
        'The point at which something starts to happen or take effect.'
      ],
      items: [
        { word: 'bias', pos: '(n)', key: 'c', ipa: '/ˈbaɪəs/', phon: 'BY-uhss', example: 'The bias was not in the code but in the records it learned from.' },
        { word: 'threshold', pos: '(n)', key: 'e', ipa: '/ˈθreʃhəʊld/', phon: 'THRESH-hold', example: 'Above a certain threshold of confidence, the system acts on its own.' },
        { word: 'delegate', pos: '(v)', key: 'b', ipa: '/ˈdelɪɡeɪt/', phon: 'DEL-i-gayt – the verb, not DEL-i-gut', example: 'We delegate small judgements to software a hundred times a day.' },
        { word: 'self-reinforcing', pos: '(adj)', key: 'a', ipa: '/ˌself riːɪnˈfɔːsɪŋ/', phon: 'self ree-in-FOR-sing', example: 'Recommendations create a self-reinforcing loop: you watch it, so it shows you more of it.' },
        { word: 'cautious', pos: '(adj)', key: 'd', ipa: '/ˈkɔːʃəs/', phon: 'KAW-shuhss', example: 'Hospitals have been cautious, and reasonably so.' }
      ]
    },

    {
      n: 4, type: 'text', title: 'Reading for gist', skill: 'Reading',
      instr: 'Read it straight through. You are after the writer’s position, not the detail.',
      heading: 'THE QUIET HANDOVER',
      html: `<p>There was no announcement. No morning when we were asked whether we would like machines to begin deciding things on our behalf. Instead there was a route suggested rather than chosen, a sentence finished before we had finished thinking it, a song that followed the last one without anyone pressing anything. The handover has been quiet, and the quietness is the point.</p>
<p>Most writing on this subject arrives at one of two destinations. Either the machines are coming for everything we value, or they are a tool like any other and the worry is a kind of superstition. Both positions have the advantage of being easy to hold. Neither survives much contact with how the technology is actually used, which is neither dramatic nor neutral but small, constant and <em>unprompted</em>.</p>
<p>Consider the ordinary case. A system sorts job applications before a person reads them. It was trained on the records of who was hired before, which means it has learned, faithfully and without malice, the shape of past decisions – including the ones nobody would defend out loud. The <em>bias</em> is not in the code. It is in the history the code was handed. Ask the company why a particular application was rejected and you will often find that no one can say, because the model is <em>opaque</em> even to the people who run it.</p>
<p>This is where the argument usually turns to accuracy, and where it usually goes wrong. The question is rarely whether the system is right more often than a person. Frequently it is. The question is what happens in the cases where it is not: whether anyone notices, whether anyone can appeal, and whether anyone is <em>accountable</em>. A tired human being who makes a bad decision at four in the afternoon makes one bad decision. A model with the same flaw makes it at scale, identically, for a year.</p>
<p>Nor is the failure usually sudden. It is <em>drift</em>: the world moves, the data it learned from does not, and the gap widens quietly while the outputs continue to look exactly as confident as they did before. Confidence is the thing these systems are best at producing, and it is produced whether or not it is earned.</p>
<p>None of which is an argument for refusing them. The gains are not imaginary. Radiologists working with these tools catch things they would otherwise miss; a <em>cautious</em> hospital that uses them well saves lives it would otherwise lose. What the gains require is that we stop describing the choice as one between trusting machines and distrusting them, and start describing it as what it is: a <em>trade-off</em>, and one we should be able to state in words. Faster, but less explainable. Cheaper, but harder to appeal.</p>
<p>The useful habit is small and slightly unfashionable. Before we <em>delegate</em> a decision, we might ask what we would need to see in order to take it back. If the answer is that we would never know, we have not delegated the decision. We have abandoned it.</p>`,
      question: 'What is the writer’s main point about machine decision-making?',
      answer: 'trade-off',
      accept: ['trade-off', 'tradeoff', 'trade off', 'accountability', 'accountable', 'we should state the trade-off', 'it is a trade-off', 'not good or bad but a trade-off', 'know how to take the decision back', 'be able to appeal'],
      explain: 'The writer rejects both the alarmed and the dismissive position, and argues that the real question is <strong>accountability and the trade-off we are accepting</strong> – who notices when the system is wrong, who can appeal, and whether we could take the decision back. Anything naming the trade-off, accountability or the ability to appeal counts as a right answer. "AI is dangerous" does not: the writer says the gains are real.'
    },

    {
      n: 5, type: 'gapfill', title: 'Multiple-choice cloze', skill: 'Reading & Use of English Part 1',
      instr: 'Complete each sentence with the word that fits best. One word only, and watch the form – two of these need a different ending from the one in the box.',
      hint: 'opaque · drift · accountable · trade-off · unprompted · bias · threshold · delegate · self-reinforcing · cautious',
      items: [
        { s: 'Nobody could explain the refusal, because the model was entirely ___ even to its own engineers.', a: 'opaque', m: '<strong>opaque</strong> – impossible to see into. The collocation to teach is <em>an opaque system / process / decision</em>.' },
        { s: 'Accuracy fell slowly over eighteen months; the team called it ___ and nobody raised it.', a: 'drift', m: '<strong>drift</strong> – gradual worsening nobody notices. Often <em>model drift</em> or <em>data drift</em> in this field.' },
        { s: 'If the letter is signed by software, it is still the bank that is ___ for it.', a: 'accountable', m: '<strong>accountable (for something / to somebody)</strong> – required to explain and take the blame. Note the two prepositions.' },
        { s: 'Speed in exchange for explanation is a ___ worth saying out loud.', a: 'trade-off', m: '<strong>a trade-off</strong> – accepting something worse to gain something better. Countable: <em>a trade-off between X and Y</em>.' },
        { s: 'The assistant reordered the coffee ___, which nobody had asked it to do.', a: 'unprompted', m: '<strong>unprompted</strong> – without being asked. Adverbial here, after the verb.' },
        { s: 'The ___ was not written into the code; it was learned from who had been hired before.', a: 'bias', m: '<strong>bias</strong> – an unfair tendency built into a system. Uncountable in this sense.' },
        { s: 'Above a certain confidence ___, the system stops asking and simply acts.', a: 'threshold', m: '<strong>a threshold</strong> – the point at which something takes effect. <em>Above / below / cross a threshold.</em>' },
        { s: 'We ___ a hundred small judgements a day without calling it that.', a: 'delegate', m: '<strong>delegate (a decision / a task) to somebody</strong> – hand it over. Stress the verb on the first syllable, DEL-i-gayt.' },
        { s: 'You watch one, so it offers you three more: the loop is ___.', a: 'self-reinforcing', m: '<strong>self-reinforcing</strong> – feeding itself. Hyphenated, and it sits after the verb or before the noun.' },
        { s: 'Hospitals have been ___ about adopting it, and with good reason.', a: 'cautious', m: '<strong>cautious (about something)</strong> – unwilling to take risks. Compare <em>careful</em>, which is about attention rather than risk.' }
      ]
    },

    {
      n: 6, type: 'rephrase', title: 'Say it another way', skill: 'Use of English – paraphrase',
      instr: 'Rephrase each sentence so that the meaning stays the same, using the language from Activities 2 and 4. There is no single right wording – press Check, then compare yours with the model.',
      items: [
        { s: 'Nobody at the company could explain how the decision had been reached.',
          model: 'The process was completely opaque, even inside the company.',
          m: '<strong>opaque</strong> does the work of the whole clause. Useful in Part 4 transformations, where the examiner is testing whether you can compress.' },
        { s: 'The system got slowly worse over a year and nobody spotted it.',
          model: 'The model drifted over a year without anyone noticing.',
          m: '<strong>drift</strong> as a verb as well as a noun. <em>Without anyone noticing</em> is the natural partner phrase.' },
        { s: 'You gain speed but you lose the ability to explain yourself.',
          model: 'It is a trade-off between speed and explainability.',
          m: '<strong>a trade-off between X and Y</strong> – the fixed frame. Learners reach for "advantage and disadvantage"; this is tighter and more C1.' },
        { s: 'The software ordered it without being asked to.',
          model: 'The software ordered it unprompted.',
          m: '<strong>unprompted</strong> replaces a whole subordinate clause. Position it after the verb phrase.' },
        { s: 'Someone has to be able to answer for it when it goes wrong.',
          model: 'Someone has to be accountable for it when it goes wrong.',
          m: '<strong>be accountable for</strong>. Compare <em>responsible for</em> (the duty) with <em>accountable for</em> (the duty plus the reckoning).' },
        { s: 'Hospitals have not rushed into using it, and they were right not to.',
          model: 'Hospitals have been cautious about adopting it, and rightly so.',
          m: '<strong>cautious about doing something</strong>, plus <em>and rightly so</em> – a short, very natural agreement tag at C1.' }
      ]
    },

    {
      n: 7, type: 'match', title: 'Make the sentences', skill: 'Vocabulary',
      instr: 'Match each beginning (1\u20138) with its ending (a\u2013h). The collocation is the clue, not the topic.',
      options: [
        { k: 'a', h: 'and the gap between them widens every month.' },
        { k: 'b', h: 'it acts without asking anybody.' },
        { k: 'c', h: 'before a human being has read a single one.' },
        { k: 'd', h: 'which is why the recommendations narrow so quickly.' },
        { k: 'e', h: 'and take the blame when it goes wrong.' },
        { k: 'f', h: 'but nobody can tell you on what grounds.' },
        { k: 'g', h: 'rather than pretending there is no cost at all.' },
        { k: 'h', h: 'so the same mistake is made ten thousand times.' }
      ],
      stems: [
        'The system sorts every application',
        'It gives an answer in under a second,',
        'A flaw in a model operates <i>at scale</i>,',
        'We ought to <i>state the trade-off</i>',
        'The world moves and the training data does not,',
        'The loop is <i>self-reinforcing</i>,',
        'Once it crosses the confidence <i>threshold</i>,',
        'Somebody has to be <i>accountable</i>'
      ],
      answers: ['c', 'f', 'h', 'g', 'a', 'd', 'b', 'e'],
      meanings: [
        '<strong>sort / screen applications</strong> \u2013 filter them before a person sees them.',
        '<strong>on what grounds</strong> \u2013 for what reason. A very C1 way of asking why a decision was made.',
        '<strong>at scale</strong> \u2013 repeated across a very large number of cases. The whole argument of the reading sits in this phrase.',
        '<strong>state the trade-off</strong> \u2013 say out loud what you are giving up. Pairs with <em>rather than pretending there is no cost</em>.',
        '<strong>drift</strong> \u2013 the training data stays still while the world moves, so the gap widens.',
        '<strong>self-reinforcing</strong> \u2013 the loop feeds itself and the range narrows.',
        '<strong>cross a threshold</strong> \u2013 pass the point at which the behaviour changes.',
        '<strong>be accountable</strong> \u2013 answer for it and take the blame. Note it pairs naturally with <em>take the blame</em>.'
      ]
    },

    {
      n: 8, type: 'discuss', title: 'Speaking task', skill: 'Speaking Parts 3–4',
      instr: 'In pairs or threes. Part 3 first: two minutes to talk through the options, then one minute to agree on an answer. Use at least four items from Activities 2 and 4 – the examiner is listening for range.',
      prompts: [
        { q: 'Here are some decisions a machine could make for you. Talk about how comfortable you would be with each, and then decide which one would need the most human oversight.',
          sub: ['marking your written exam', 'choosing which news you see', 'deciding your insurance price', 'reading your scan at the hospital', 'shortlisting you for a job'] },
        { q: 'Part 4, open discussion: who should be accountable when an automated decision is wrong – the company, the engineer who built it, or the person who chose to use it?' },
        { q: 'Some people say that if a system is more accurate than a human on average, arguing about how it works is a luxury. How far do you agree?' },
        { q: 'What would you need to be told about a system before you would be willing to let it decide something that mattered to you?' }
      ],
      note: 'Push for the trade-off frame rather than "it is good / it is bad". If a pair settles too quickly in Part 3, give them the extra option "deciding whether you get bail" and make them rank again.'
    }
  ],

  target: [
    { item: 'opaque', note: 'impossible to see into \u2013 an opaque system / process / decision' },
    { item: 'drift', note: 'gradual worsening nobody notices; also as a verb, <em>the model drifted</em>' },
    { item: 'accountable (for / to)', note: 'required to explain and take the blame; stronger than <em>responsible</em>' },
    { item: 'a trade-off (between X and Y)', note: 'accepting something worse to gain something better' },
    { item: 'unprompted', note: 'without being asked; replaces a whole clause' },
    { item: 'bias', note: 'an unfair tendency built into a system, usually learned from the data' },
    { item: 'a threshold', note: 'the point at which something takes effect \u2013 cross / above / below a threshold' },
    { item: 'delegate (something to somebody)', note: 'hand a task or decision over; verb stress DEL-i-gayt' },
    { item: 'self-reinforcing', note: 'feeding itself \u2013 a self-reinforcing loop' },
    { item: 'cautious (about)', note: 'unwilling to take risks; compare <em>careful</em>, which is about attention' },
    { item: 'at scale', note: 'repeated across a very large number of cases' },
    { item: 'on what grounds', note: 'for what reason \u2013 a C1 way of asking why a decision was made' },
    { item: 'and rightly so', note: 'a short agreement tag: <em>they were cautious, and rightly so</em>' },
    { item: 'without anyone noticing', note: 'the natural partner phrase for <em>drift</em>' }
  ]
};
