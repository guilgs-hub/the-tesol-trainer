/* CAE Prep · Module 2 · Sessions 07–08 – Phones and Other Tongues */

const LESSON = {
  id: 'cae-m02-s0708',
  title: 'Phones and Other Tongues',
  series: 'CAE Prep · Module 2 · Sessions 07–08',
  papers: ['Reading & Use of English Part 3', 'Listening Part 4', 'Speaking'],
  types: ['Word formation', 'Listening', 'Vocabulary', 'Speaking'],
  length: '2 × 90 minutes',
  blurb: 'Two sessions in one file. The first builds Part 3 word formation out of a text on mobile phones, including the items that need two changes rather than one. The second is a full Listening Part 4 on learning a foreign language, with the audio and both tasks, plus the lexis the speakers use.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Phones: for and against', skill: 'Speaking',
      instr: 'Two minutes each way, in pairs. Keep a list on the board.',
      prompts: [
        { q: 'What are the advantages of mobile phones?' },
        { q: 'What are the disadvantages?' }
      ],
      note: 'Keep this short. The point is to seed the vocabulary of the reading – contact, reassurance, nuisance, availability – before learners meet it in Activity 3.'
    },

    {
      n: 2, type: 'text', title: 'Reading for gist', skill: 'Reading',
      instr: 'Read it straight through, ignoring the gaps for now.',
      heading: 'MOBILE PHONES: A BENEFIT OR SOCIAL NUISANCE?',
      html: `<p>Few people under 30 will be able to imagine a time before the <b>(0) existence</b> of mobile phones. Neither will they be aware of the <b>(1) ___</b> effect that many people predicted text language would have on young people's language skills.</p>
<p>Interestingly, linguists nowadays believe that expressing oneself clearly in texts is evidence of a good <b>(2) ___</b> in grammar and sentence structure. Mobile phones are credited with encouraging people to communicate more. They can also provide <b>(3) ___</b> to people who are alone in dangerous situations. Some people use mobile phones as a kind of barrier to unwelcome social contact; texting can signal your <b>(4) ___</b> to other people in the same way that wearing sunglasses and headphones does.</p>
<p>Some issues with mobile phones are still <b>(5) ___</b>. Talking loudly on the phone while on public transport is thought to be rude and <b>(6) ___</b> by many people in the UK. However, a significant <b>(7) ___</b> of people still do it, despite the sighing and other obvious signs of <b>(8) ___</b> from their fellow passengers.</p>`,
      question: 'Name one advantage and one disadvantage the text mentions.',
      answer: 'reassurance',
      accept: ['reassurance', 'safety', 'communicate more', 'communication', 'barrier', 'noise', 'rude', 'loud', 'nuisance', 'public transport', 'grammar', 'advantage and disadvantage'],
      explain: 'Advantages: phones make people communicate more, they offer <strong>reassurance</strong> to someone alone in a dangerous situation, and texting is evidence of a good <strong>grounding</strong> in grammar. Disadvantages: loud calls on public transport are rude and <strong>inconsiderate</strong>, and texting can be used as a barrier to signal <strong>unavailability</strong>. Any pair of those is right.'
    },

    {
      n: 3, type: 'gapfill', title: 'Word formation', skill: 'Reading & Use of English Part 3',
      instr: 'Now go back and fill the gaps. Use the word in capitals to form a word that fits the gap in the same line.',
      hint: 'Three of these need two changes, not one: a prefix as well as a suffix.',
      items: [
        { s: "Neither will they be aware of the ___ effect that many people predicted text language would have. (HARM)",
          a: 'harmful', m: '<strong>harmful</strong> – adjective before the noun <em>effect</em>. Not <em>harming</em>, which would need an object.' },
        { s: 'Expressing oneself clearly in texts is evidence of a good ___ in grammar and sentence structure. (GROUND)',
          a: 'grounding', m: '<strong>grounding</strong> – noun after <em>a good</em>. <em>a good grounding in</em> something = a solid base of basic knowledge. Note the preposition.' },
        { s: 'They can also provide ___ to people who are alone in dangerous situations. (REASSURE)',
          a: 'reassurance', m: '<strong>reassurance</strong> – uncountable noun after <em>provide</em>. <em>Reassurement</em> does not exist.' },
        { s: 'Texting can signal your ___ to other people in the same way that sunglasses do. (AVAILABLE)',
          a: 'unavailability', m: '<strong>unavailability</strong> – two changes: the negative prefix <em>un-</em> and the noun suffix <em>-ity</em>. The sentence needs the negative: the phone is a <em>barrier</em>.' },
        { s: 'Some issues with mobile phones are still ___. (CONTROVERSY)',
          a: 'controversial', m: '<strong>controversial</strong> – adjective after <em>are still</em>. The noun <em>controversy</em> would not fit the structure.' },
        { s: 'Talking loudly on the phone on public transport is thought to be rude and ___. (CONSIDER)',
          a: 'inconsiderate', m: '<strong>inconsiderate</strong> – two changes again. It is paired with <em>rude</em>, so it must be negative. <em>Unconsiderate</em> is not the form.' },
        { s: 'However, a significant ___ of people still do it. (MINOR)',
          a: 'minority', m: '<strong>minority</strong> – noun after <em>a significant</em>. Watch the sense: a minority still do it, which is why the writer says <em>however</em>.' },
        { s: 'They do it despite the sighing and other obvious signs of ___ from fellow passengers. (APPROVE)',
          a: 'disapproval', m: '<strong>disapproval</strong> – two changes: <em>dis-</em> plus <em>-al</em>. Sighing is a sign of disapproval, not approval.' }
      ]
    },

    {
      n: 4, type: 'discuss', title: 'Task analysis', skill: 'Exam strategy',
      instr: 'Look back at what you just wrote before you move on. Two minutes.',
      prompts: [
        { q: 'Why was more than one change required for some items?',
          sub: ['Which three needed a prefix as well as a suffix?', 'What in the sentence told you a negative was needed?'] },
        { q: 'Make a note of the words in capitals and the words you formed from them. Underline the stressed syllables.',
          sub: ['CON-si-der becomes in-con-SI-de-rate', 'con-TRO-ver-sy becomes con-tro-VER-sial', 'a-VAI-la-ble becomes un-a-vai-la-BI-li-ty'] },
        { q: 'Where does the stress move when the part of speech changes? Which suffixes always pull the stress towards them?' }
      ],
      note: 'The stress point is worth the time. Part 3 is marked on spelling, but Speaking is marked on what they then say, and learners who build the word correctly and stress it wrongly lose in the second place what they gained in the first.'
    },

    {
      n: 5, type: 'discuss', title: 'Texting and public space', skill: 'Speaking',
      instr: 'In pairs or threes.',
      prompts: [
        { q: 'Do you think that texting encourages creative use of language? Why? Why not?' },
        { q: 'How many textspeak abbreviations can you think of? What about in Portuguese?',
          sub: ['cu l8r', 'brb', 'idk', 'vc, tb, blz, pq'] },
        { q: "What 'rules' would you like to introduce for the use of mobile phones in public?" }
      ],
      note: 'End of the first session. The Portuguese question usually produces the best talk, because it makes them analyse rather than report.'
    },

    {
      n: 6, type: 'discuss', title: 'Which language, and why', skill: 'Speaking',
      instr: 'Second session starts here. In pairs.',
      prompts: [
        { q: 'Which foreign language do you think is the most useful to learn?' },
        { q: 'Which is the easiest, the most difficult, the most attractive?' },
        { q: 'Which would you most like to learn, apart from English, and why?' },
        { q: 'What would people find hard or interesting about learning your own language?' }
      ]
    },

    {
      n: 7, type: 'vocab', title: 'Before you listen (A)', skill: 'Vocabulary',
      instr: 'Five items the speakers use. Match each to its meaning, then check.',
      defs: [
        'Reduce a long list of possibilities to a short one.',
        'Something you do only in order to get something else, not for itself.',
        'From the very beginning, with nothing already prepared.',
        'Not good enough, or not enough of it.',
        'A reason that makes someone want to do something.'
      ],
      items: [
        { word: 'a means to an end', pos: '(n)', key: 'b', ipa: '/\u0259 mi\u02d0nz tu \u0259n \u02c8end/', phon: 'uh MEENZ too uhn END', example: 'For her the certificate was only a means to an end.' },
        { word: 'from scratch', pos: '(adv)', key: 'c', ipa: '/fr\u0259m \u02c8skr\u00e6t\u0283/', phon: 'from SKRATCH', example: 'I had to learn the alphabet from scratch.' },
        { word: 'inadequate', pos: '(adj)', key: 'd', ipa: '/\u026an\u02c8\u00e6d\u026akw\u0259t/', phon: 'in-AD-i-kwuht', example: 'My Spanish was completely inadequate for the meeting.' },
        { word: 'an incentive', pos: '(n)', key: 'e', ipa: '/\u026an\u02c8sent\u026av/', phon: 'in-SEN-tiv', example: 'Living there gave me a real incentive to learn.' },
        { word: 'narrow something down', pos: '(v)', key: 'a', ipa: '/\u02c8n\u00e6r\u0259\u028a da\u028an/', phon: 'NA-roh DOWN', example: 'I narrowed it down to German or Japanese.' }
      ]
    },
    {
      n: 8, type: 'vocab', title: 'Before you listen (B)', skill: 'Vocabulary',
      instr: 'Five items the speakers use. Match each to its meaning, then check.',
      defs: [
        'Hard, slow and demanding progress.',
        'The reward or result you finally get for the effort you put in.',
        'Spare time with nothing to fill it.',
        'Change from one thing to another.',
        'Trapped in a boring, unchanging routine.'
      ],
      items: [
        { word: 'the payoff', pos: '(n)', key: 'b', ipa: '/\u02c8pe\u026a\u0252f/', phon: 'PAY-off', example: 'The payoff came two years later, in an interview.' },
        { word: 'stuck in a rut', pos: '(adj)', key: 'e', ipa: '/\u02ccst\u028ck \u026an \u0259 \u02c8r\u028ct/', phon: 'stuk in uh RUT', example: 'I was stuck in a rut and wanted something new.' },
        { word: 'switch', pos: '(v)', key: 'd', ipa: '/sw\u026at\u0283/', phon: 'SWICH', example: 'I switched from French to Mandarin after a year.' },
        { word: 'time on my hands', pos: '(n)', key: 'c', ipa: '/\u02ccta\u026am \u0252n ma\u026a \u02c8h\u00e6ndz/', phon: 'TIME on my HANDZ', example: 'After I retired I had time on my hands.' },
        { word: 'tough going', pos: '(adj)', key: 'a', ipa: '/\u02cct\u028cf \u02c8\u0261\u0259\u028a\u026a\u014b/', phon: 'TUF GOH-ing', example: 'The first six months were tough going.' }
      ]
    },

    {
      n: 9, type: 'text', title: 'Listening Part 4', skill: 'Listening Part 4',
      instr: 'Five short extracts, two tasks, one listening. Read both lists before you press play, and do both tasks while you listen. You hear the recording twice.',
      heading: 'LEARNING A FOREIGN LANGUAGE',
      html: `<p><audio controls preload="none" src="listening.mp3" style="width:100%;max-width:560px"></audio></p>

<p><b>TASK ONE</b> &nbsp; For questions 1–5, choose from the list A–H <b>why each speaker decided to start learning a language</b>.</p>
<ul>
<li><b>A</b> to improve job prospects</li>
<li><b>B</b> to obtain a qualification</li>
<li><b>C</b> to go travelling</li>
<li><b>D</b> to meet people</li>
<li><b>E</b> to keep busy</li>
<li><b>F</b> to support a family member</li>
<li><b>G</b> to impress people</li>
<li><b>H</b> to deepen knowledge of a culture</li>
</ul>
<p>Speaker 1 ____ &nbsp; Speaker 2 ____ &nbsp; Speaker 3 ____ &nbsp; Speaker 4 ____ &nbsp; Speaker 5 ____</p>

<p><b>TASK TWO</b> &nbsp; For questions 6–10, choose from the list A–H <b>how learning a foreign language affected each speaker's life</b>.</p>
<ul>
<li><b>A</b> It enabled my business to expand.</li>
<li><b>B</b> It helped me to find a partner.</li>
<li><b>C</b> It inspired me to change my course.</li>
<li><b>D</b> It led to me changing my career.</li>
<li><b>E</b> It helped me to find my dream job.</li>
<li><b>F</b> It challenged me intellectually.</li>
<li><b>G</b> It helped me to fulfil my potential.</li>
<li><b>H</b> It made me re-evaluate my life.</li>
</ul>
<p>Speaker 1 ____ &nbsp; Speaker 2 ____ &nbsp; Speaker 3 ____ &nbsp; Speaker 4 ____ &nbsp; Speaker 5 ____</p>`,
      question: 'Which of the ten items from Activity 7 did you hear?',
      answer: 'several',
      accept: ['several', 'most', 'all', 'many', 'some'],
      explain: 'Collect them on the board as they come up. The point of the question is to make learners listen for the lexis as well as for the answers, which is what the second hearing is really for.',
      note: 'Answers are not auto-checked here yet. Mark Tasks One and Two from the recording in class – or send Gus the ten letters and the activity becomes self-checking like the rest.'
    },

    {
      n: 10, type: 'discuss', title: 'Speaking task', skill: 'Speaking Parts 3–4',
      instr: 'In pairs or threes. Use at least four items from Activity 7.',
      prompts: [
        { q: 'How important are foreign languages in life?' },
        { q: 'Do you think everyone is capable of learning another language successfully? Why? Why not?' },
        { q: 'What is your motivation for learning a language? Which person in the extracts, if any, do you identify with?' },
        { q: 'What tips would you give to somebody who wants to learn a foreign language?' }
      ],
      note: 'The third prompt is the one that pays: it forces them back into the recording and into the lexis at the same time.'
    },

    {
      n: 11, type: 'gapfill', title: 'Word formation workout', skill: 'Reading & Use of English Part 3',
      instr: 'Forty items, in pairs, as fast as you can go without guessing. Put the word in brackets into the right form. The answer may be positive or negative.',
      hint: 'Decide the part of speech first, then the prefix. Roughly a quarter of these need a negative.',
      items: [
        { s: 'Many people often make a ___ between London and New York. (COMPARE)', a: 'comparison', m: '<strong>comparison</strong> – noun after <em>a</em>. <em>make a comparison between</em>.' },
        { s: 'This book ___ as a series of lectures about shipwrecks, given two decades ago. (ORIGIN)', a: 'originated', m: '<strong>originated</strong> – verb in the past. <em>originate as</em> = begin life as.' },
        { s: 'There are power stations across Europe that use the ___ rise and fall of the ocean tides. (DAY)', a: 'daily', m: '<strong>daily</strong> – adjective before the noun phrase.' },
        { s: "If you weren't so ___ of Ben, he'd be happier to spend time with you. (CRITIC)", a: 'critical', m: '<strong>critical</strong> – adjective. Note the dependent preposition: <em>critical of</em>.' },
        { s: 'Don’t you find it ___ how Jeremy always comes to work looking so untidy? (INTRIGUE)', a: 'intriguing', m: '<strong>intriguing</strong> – <em>-ing</em> adjective: the thing causes the feeling.' },
        { s: "A glass of warm milk before bedtime can result in a more ___ night's sleep. (REST)", a: 'restful', m: '<strong>restful</strong> – adjective meaning <em>giving rest</em>. Compare <em>restless</em> in item 32.' },
        { s: 'Tim Berners-Lee has received many awards as the ___ of the world wide web. (INVENT)', a: 'inventor', m: '<strong>inventor</strong> – person noun. <em>Invention</em> is the thing, not the person.' },
        { s: 'On the final day, we visited the ___ Victoria Falls and then flew home. (MAJESTY)', a: 'majestic', m: '<strong>majestic</strong> – adjective from an abstract noun.' },
        { s: 'The ___ recommended intake of Vitamin C varies from country to country. (DAY)', a: 'daily', m: '<strong>daily</strong> – same form as item 3, different position: here it modifies <em>recommended intake</em>.' },
        { s: 'When shopping online, many people make use of price ___ websites. (COMPARE)', a: 'comparison', m: '<strong>comparison</strong> – noun used attributively: a <em>price comparison</em> website.' },
        { s: 'The book tracks the anxiety and ___ pains of a teenager in 1970s Germany. (GROW)', a: 'growing', m: '<strong>growing</strong> – <em>growing pains</em> is a fixed expression.' },
        { s: 'This wine has a very fruity flavour and a ___ after-taste. I really like it. (PLEASE)', a: 'pleasing', m: '<strong>pleasing</strong> – the after-taste causes the pleasure, so <em>-ing</em>, not <em>-ed</em>.' },
        { s: "I've lost all ___ for this concert, I'm finding it boring. Can we go? (ENTHUSE)", a: 'enthusiasm', m: '<strong>enthusiasm</strong> – uncountable noun. Watch the spelling.' },
        { s: 'The new restaurant should satisfy the ___ of local Indonesian food fans. (SOPHISTICATED)', a: 'sophistication', m: '<strong>sophistication</strong> – noun from an adjective, <em>-ed</em> to <em>-ion</em>.' },
        { s: "You don't respond well to positive ___, which is only made to help you. (CRITIC)", a: 'criticism', m: '<strong>criticism</strong> – noun. <em>Critique</em> is countable and more formal; the sentence wants the uncountable one.' },
        { s: '___ as it may seem, mammoths were alive only five thousand years ago. (CREDIBLE)', a: 'Incredible', m: '<strong>Incredible</strong> – negative prefix, and a capital because it starts the sentence. The structure is <em>Adjective as it may seem</em>.' },
        { s: 'Large spiders, ___ from South East Asia, are now seen in the local countryside. (ORIGIN)', a: 'originally', m: '<strong>originally</strong> – adverb, three steps from the noun: origin, original, originally.' },
        { s: 'Collecting garden gnomes might seem an unusual ___, but many people do it. (ACTIVE)', a: 'activity', m: '<strong>activity</strong> – countable noun after <em>an unusual</em>.' },
        { s: "Professor Watkins wasn't only an ___ to me, but to thousands of others. (INSPIRE)", a: 'inspiration', m: '<strong>inspiration</strong> – noun after <em>an</em>. <em>be an inspiration to somebody</em>.' },
        { s: 'For someone so young, Carl is a very literate and ___ young man. (ELOQUENCE)', a: 'eloquent', m: '<strong>eloquent</strong> – adjective, paired with <em>literate</em>.' },
        { s: 'The new year ___ in this area involve dancing and a drink made from melons. (CELEBRATE)', a: 'celebrations', m: '<strong>celebrations</strong> – plural noun: the verb is <em>involve</em>, so the subject must be plural.' },
        { s: 'The ___ of the Rubik’s Cube peaked in the early 1980s. (POPULAR)', a: 'popularity', m: '<strong>popularity</strong> – uncountable noun after <em>The</em>.' },
        { s: "This musician's work is very ___ and difficult to understand. (CONCEPT)", a: 'conceptual', m: '<strong>conceptual</strong> – adjective after <em>very</em>.' },
        { s: "Tom ___ told us he wasn't coming, then he turns up with two guests! (INITIAL)", a: 'initially', m: '<strong>initially</strong> – adverb. The contrast with <em>then</em> is what signals it.' },
        { s: 'Though expensive, the ___ tour we took in Jerusalem was worth every penny. (GUIDE)', a: 'guided', m: '<strong>guided</strong> – participle adjective: a <em>guided tour</em>.' },
        { s: '___, local police say the people sleeping on the streets have mental health issues. (INCREASE)', a: 'Increasingly', m: '<strong>Increasingly</strong> – sentence adverb, capitalised.' },
        { s: 'The Lavet Institute fights against ___ in movies and literature. (CENSOR)', a: 'censorship', m: '<strong>censorship</strong> – the <em>-ship</em> suffix makes the practice, not the person.' },
        { s: "Baron's latest thriller ends with an ___ final chapter that keeps you guessing. (INTRIGUE)", a: 'intriguing', m: '<strong>intriguing</strong> – same form as item 5. The chapter does the intriguing.' },
        { s: 'The true ___ of spoken language remain an area of fierce debate. (ORIGIN)', a: 'origins', m: '<strong>origins</strong> – plural: the verb is <em>remain</em>.' },
        { s: "Mr Dawson said Caroline wouldn't be a ___ wife for his son. (SUIT)", a: 'suitable', m: '<strong>suitable</strong> – adjective before the noun. <em>suitable for</em>.' },
        { s: "It is the bride's father who has ___ paid for a wedding. (TRADITION)", a: 'traditionally', m: '<strong>traditionally</strong> – adverb inside the verb phrase.' },
        { s: "I had a ___ night's sleep. My back hurt and the storm made such a noise. (REST)", a: 'restless', m: '<strong>restless</strong> – negative in meaning without a prefix. The opposite of item 6.' },
        { s: 'The Age of Enlightenment was one of great inventions and revolutionary ___. (DISCOVER)', a: 'discoveries', m: '<strong>discoveries</strong> – plural noun to match <em>inventions</em>. Note the <em>-y</em> to <em>-ies</em> spelling.' },
        { s: 'The judge was forced to acquit, saying the evidence was wholly ___. (CONCLUDE)', a: 'inconclusive', m: '<strong>inconclusive</strong> – negative prefix. An acquittal means the evidence proved nothing.' },
        { s: 'The ___ of the opening of the new bridge continued until nearly midnight. (CELEBRATE)', a: 'celebrations', m: '<strong>celebrations</strong> – plural; <em>continued</em> works with either, but the plural is the natural collocation here.' },
        { s: 'Harry Stevens is most often credited as being the ___ of the hot dog. (CREATE)', a: 'creator', m: '<strong>creator</strong> – person noun, like <em>inventor</em> in item 7.' },
        { s: 'Can you think of one ___ reason why I should give you your job back? (SOLITUDE)', a: 'solitary', m: '<strong>solitary</strong> – here it means <em>single</em>: <em>one solitary reason</em> is an emphatic way of saying not even one.' },
        { s: 'That the Vikings had horns on their helmets is a common ___. (CONCEPT)', a: 'misconception', m: '<strong>misconception</strong> – the prefix is <em>mis-</em>, not <em>un-</em> or <em>dis-</em>.' },
        { s: 'Officials were surprised at the scale of the ___ against plans for a casino. (CRY)', a: 'outcry', m: '<strong>outcry</strong> – noun built with a particle rather than a suffix. Stress on the first syllable.' },
        { s: "I agree with the sentiments so ___ expressed in David's speech. (ELOQUENCE)", a: 'eloquently', m: '<strong>eloquently</strong> – adverb modifying <em>expressed</em>. Compare item 20.' }
      ]
    }
  ],

  target: [
    { item: 'a good grounding in something', note: 'a solid base of basic knowledge – note the preposition' },
    { item: 'provide reassurance', note: 'uncountable: <em>provide reassurance to</em> someone' },
    { item: 'signal your unavailability', note: 'prefix plus suffix – the kind of double change Part 3 likes' },
    { item: 'rude and inconsiderate', note: 'a fixed pairing in complaints about public behaviour' },
    { item: 'a significant minority', note: 'the quantifier Part 3 tests against <em>majority</em>' },
    { item: 'signs of disapproval', note: 'sighing, tutting, raised eyebrows' },
    { item: 'a means to an end', note: 'done only for what it leads to' },
    { item: 'from scratch', note: 'with nothing prepared in advance' },
    { item: 'an incentive to do something', note: 'the reason that makes you want to' },
    { item: 'narrow something down', note: 'reduce a long list to a short one' },
    { item: 'the payoff', note: 'the reward that finally arrives' },
    { item: 'stuck in a rut', note: 'trapped in an unchanging routine' },
    { item: 'time on my hands', note: 'spare time with nothing in it' },
    { item: 'tough going', note: 'hard and slow – used of a process, not a person' }
  ]
};
