/* Lesson data file. Upper-intermediate, AI companions.
   Task types: overview | pick | discuss | findfalse | match | reveal | statements |
               brainstorm | pairwork | gapfill | quiz | vocab | group | dialogue     */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'ai-and-relationships',
  level: 'B2/C1',
  levels: ['B2', 'C1'],
  title: 'Is AI Replacing Our Relationships?',
  subtitle: 'Companion Chatbots and the Loneliness Market',
  topic: 'AI companions, the business behind them, and what they are replacing',
  time: '90 min',
  tags: ['Listening', 'Vocabulary', 'Business English', 'Discussion'],
  blurb: 'A news report on romantic chatbots: a hundred million downloads, a market heading for nine and a half billion dollars, and a device worn round the neck that listens to everything. Eighteen items of vocabulary, a detailed listening, and an argument worth having.',
  source: 'Adapted from Linguahouse.',

  audio: {
    title: 'News report: AI companions',
    note: 'The recording is not on the site yet. Play it from your own copy, or read the transcript in task 6 aloud.'
  },

  tasks: [

    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan',
      title: 'Is AI Replacing Our Relationships?',
      rubric: 'B2 to C1 · around 90 minutes · listening, vocabulary and discussion. Work through the numbered tabs in order. Tasks 2, 3, 4 and 5 mark themselves and explain every wrong answer.',
      inClass: 'tasks 2, 3, 4 and 5 mark themselves, and every wrong answer says why it is wrong. ' +
        'Notes and answers stay in this browser until you press Reset.',
      stages: [
        ['1', 'Lead-in', 'Four kinds of companionship, and whether a machine could stand in for any of them.'],
        ['2–3', 'Eighteen words', 'Two sets of nine, defined, then put to work on six business questions.'],
        ['4–5', 'The report', 'What is mentioned and what is not, then seven questions on the detail.'],
        ['6', 'Two phrases', 'Creep into and roll back, both worth having.'],
        ['7–8', 'The argument', 'Four positions on AI companions, then a structured debate.']
      ],
      note: 'Tasks 4 and 5 need the recording. The full transcript is in task 6 if you would rather read it aloud.'
    },

    {
      id: 't1', type: 'discuss', num: 1, label: 'Warm up', sub: 'speaking',
      title: 'Four kinds of company',
      rubric: 'Take them one at a time, and be concrete.',
      lead: '<p>Picture four evenings: <b>a</b> dinner with three old friends &middot; <b>b</b> a long phone call with a sibling &middot; ' +
            '<b>c</b> a quiet night in with a partner &middot; <b>d</b> an evening talking to an app that knows everything you told it last week.</p>',
      questions: [
        'Which of the four appeals to you most, and why?',
        'Are all kinds of relationship equally important, or do some matter more?',
        'Could a machine ever replace a friend? Could it replace a romantic partner?',
        'If your answer to those two is different, what is the difference made of?'
      ],
      noteLabel: 'My Notes'
    },

    {
      id: 't2', type: 'match', num: 2, label: 'Vocabulary A', sub: 'self-marking',
      title: 'Nine words from the report',
      rubric: 'Choose a definition and press Check on that line, or check the whole set at the bottom. A wrong line stays open so you can try again.',
      phrases: [
        { id: 'v1', text: 'the pleasant feeling of having a friendly relationship with somebody and not being alone', defines: 'companionship', inSentence: '1' },
        { id: 'v2', text: 'to suddenly increase in value',                                       defines: 'surge',           inSentence: '2' },
        { id: 'v3', text: 'a real or imagined line marking the edge of something',               defines: 'boundary',        inSentence: '3' },
        { id: 'v4', text: 'data about a population and the different groups within it',          defines: 'demographics',    inSentence: '4' },
        { id: 'v5', text: 'a sudden rapid increase in how often something bad happens',          defines: 'epidemic',        inSentence: '5' },
        { id: 'v6', text: 'to change the shape or sound of something so that it is unclear',     defines: 'distort',         inSentence: '6' },
        { id: 'v7', text: 'a person who pays to receive a service',                              defines: 'subscriber',      inSentence: '7' },
        { id: 'v8', text: 'a person somebody is having a romantic relationship with',            defines: 'sweetheart',      inSentence: '8' },
        { id: 'v9', text: 'very strong in effect, or very large in amount',                      defines: 'overwhelmingly',  inSentence: '9' }
      ],
      items: [
        { l: '1', word: 'companionship', a: 'v1',
          s: 'The technology is becoming popular as an alternative to human <b>companionship</b>.',
          gloss: 'the feeling of not being alone, rather than the person providing it' },
        { l: '2', word: 'surge', a: 'v2',
          s: 'Material prices <b>surged</b> unexpectedly and the budget collapsed.',
          gloss: 'a sharp, sudden rise, usually in price or demand' },
        { l: '3', word: 'boundary', a: 'v3',
          s: 'Companies are finding new ways to distort the <b>boundaries</b> between reality and the digital world.',
          gloss: 'the line where one thing stops and another begins' },
        { l: '4', word: 'demographics', a: 'v4',
          s: 'People from all kinds of <b>demographics</b> use chatbots.',
          gloss: 'the statistical make-up of a population by age, sex, income and so on' },
        { l: '5', word: 'epidemic', a: 'v5',
          s: 'Countries around the world are experiencing loneliness <b>epidemics</b>.',
          gloss: 'originally about disease, now used for any fast-spreading problem' },
        { l: '6', word: 'distort', a: 'v6',
          s: 'The device is designed to <b>distort</b> the line between a friend and a product.',
          gloss: 'to bend something out of its true shape' },
        { l: '7', word: 'subscriber', a: 'v7',
          s: 'Sixty percent of <b>subscribers</b> have a romantic element in their relationship.',
          gloss: 'someone paying regularly, as opposed to a one-off buyer' },
        { l: '8', word: 'sweetheart', a: 'v8',
          s: 'Users can receive selfies "taken" by their AI <b>sweetheart</b>.',
          gloss: 'an affectionate, slightly old-fashioned word for a romantic partner' },
        { l: '9', word: 'overwhelmingly', a: 'v9',
          s: 'Romantic AI companions are <b>overwhelmingly</b> sought by men.',
          gloss: 'by a very large margin, not merely mostly' }
      ],
      ipa: [['companionship', '/kəmˈpænjənʃɪp/'], ['surge', '/sɜːdʒ/'], ['boundary', '/ˈbaʊndri/'],
            ['demographics', '/ˌdeməˈɡræfɪks/'], ['epidemic', '/ˌepɪˈdemɪk/'], ['distort', '/dɪˈstɔːt/'],
            ['subscriber', '/səbˈskraɪbə/'], ['sweetheart', '/ˈswiːthɑːt/'], ['overwhelmingly', '/ˌəʊvəˈwelmɪŋli/']]
    },

    {
      id: 't3', type: 'match', num: 3, label: 'Vocabulary B', sub: 'self-marking',
      title: 'Nine more, mostly about selling',
      rubric: 'Same again. These nine are the words the business side of the story runs on.',
      phrases: [
        { id: 'w1', text: 'weak and easily hurt, physically or emotionally',                     defines: 'vulnerable', inSentence: '1' },
        { id: 'w2', text: 'a person who shares your experiences, good or bad',                   defines: 'companion',  inSentence: '2' },
        { id: 'w3', text: 'a person who buys or uses a particular product or service',           defines: 'punter',     inSentence: '3' },
        { id: 'w4', text: 'a person you trust and tell private things to',                       defines: 'confidant',  inSentence: '4' },
        { id: 'w5', text: 'an extremely large number of something',                              defines: 'myriad',     inSentence: '5' },
        { id: 'w6', text: 'exciting and slightly shocking, especially where sex is suggested',   defines: 'racy',       inSentence: '6' },
        { id: 'w7', text: 'carefully collected and organised for people to enjoy',               defines: 'curated',    inSentence: '7' },
        { id: 'w8', text: 'to look or behave like something else',                               defines: 'mimic',      inSentence: '8' },
        { id: 'w9', text: 'to attract attention or encourage someone to buy',                    defines: 'hook',       inSentence: '9' }
      ],
      items: [
        { l: '1', word: 'vulnerable', a: 'w1',
          s: 'Companies use targeted marketing to appeal directly to lonely and <b>vulnerable</b> men.',
          gloss: 'open to being harmed, and in this story also open to being sold to' },
        { l: '2', word: 'companion', a: 'w2',
          s: 'Luka offer a virtual <b>companion</b> that can fill several roles.',
          gloss: 'someone who is with you through things, not merely nearby' },
        { l: '3', word: 'punter', a: 'w3',
          s: 'The product is aimed at <b>punters</b> who would not call themselves lonely.',
          gloss: 'informal British English for a customer' },
        { l: '4', word: 'confidant', a: 'w4',
          s: 'The app offers a role from <b>confidant</b> to lover.',
          gloss: 'the person you tell the things you tell nobody else' },
        { l: '5', word: 'myriad', a: 'w5',
          s: 'The swell in public interest has inspired <b>myriad</b> AI companies.',
          gloss: 'a very large number, used as both noun and adjective' },
        { l: '6', word: 'racy', a: 'w6',
          s: 'Role play scenarios range from innocent family outings to <b>racy</b> affairs.',
          gloss: 'suggestive, and usually said with a raised eyebrow' },
        { l: '7', word: 'curated', a: 'w7',
          s: 'Nomi.ai offers users a <b>curated</b> experience.',
          gloss: 'chosen and arranged by someone, originally a museum word' },
        { l: '8', word: 'mimic', a: 'w8',
          s: 'Users can <b>mimic</b> a human relationship with family portraits.',
          gloss: 'to copy the appearance of something, without being it' },
        { l: '9', word: 'hook', a: 'w9',
          s: 'Many apps hope to <b>hook</b> customers through role play scenarios.',
          gloss: 'to catch and keep, with everything the fishing image implies' }
      ],
      ipa: [['vulnerable', '/ˈvʌlnərəbl/'], ['companion', '/kəmˈpænjən/'], ['punter', '/ˈpʌntə/'],
            ['confidant', '/ˈkɒnfɪdænt/'], ['myriad', '/ˈmɪriəd/'], ['racy', '/ˈreɪsi/'],
            ['curated', '/kjʊˈreɪtɪd/'], ['mimic', '/ˈmɪmɪk/'], ['hook', '/hʊk/']],
      follow: 'Now use them: What is the best way for a company to attract users? What are the advantages of a <b>curated</b> experience? Is it a good idea to have a <b>confidant</b> at work? Can a customer service chatbot ever successfully <b>mimic</b> a human?'
    },

        {
      id: 't4', type: 'reveal', num: 4, label: 'What is mentioned', sub: 'listening',
      title: 'Seven of these ten come up. Three do not.',
      rubric: 'Listen once through and note the three that are never mentioned. Then open the panels to check.',
      lead: '<p>relationship &middot; boyfriend &middot; globe &middot; lover &middot; photographs &middot; ' +
            'weddings &middot; user &middot; scenarios &middot; therapist &middot; gifts</p>',
      items: [
        { h: 'The seven you do hear', t: 'relationship &middot; globe &middot; lover &middot; photographs &middot; ' +
            'user &middot; scenarios &middot; gifts' },
        { h: 'The three you do not', t: '<b>boyfriend</b>, <b>weddings</b> and <b>therapist</b>.' },
        { h: 'The one worth arguing about', t: 'The report says companies sometimes market the software ' +
            '<i>as a therapy tool</i>, but the word <b>therapist</b> itself never appears. The gap between what is ' +
            'implied and what is actually said is the whole trick of this kind of listening.' }
      ],
      noteLabel: 'The three I did not hear'
    },

    {
      id: 't5', type: 'quiz', num: 5, label: 'The detail', sub: 'self-marking',
      title: 'Seven questions on the report',
      rubric: 'Listen again and choose. Each answer explains itself once you pick.',
      groups: [
        { h: 'The story', items: [
          { q: 'What is the name of the 2013 film about a man who starts a relationship with a computer program?',
            o: [ { t: 'Her',  c: true,  w: 'The report opens with it, eleven years before the story it is telling.' },
                 { t: 'Hair', c: false, w: 'A different film entirely.' },
                 { t: 'Here', c: false, w: 'Close to the right answer in sound, but not the title.' } ] },
          { q: 'Which actor voiced the computer program in that film?',
            o: [ { t: 'Scarlett Johansson', c: true,  w: 'Named directly in the opening line.' },
                 { t: 'Scarlett O’Hara',    c: false, w: 'A character in Gone with the Wind, not an actor.' },
                 { t: 'Joaquin Phoenix',    c: false, w: 'He played the man, not the program.' } ] },
          { q: 'Who or what is Luka?',
            o: [ { t: 'a company that created Replika AI', c: true,  w: 'The report calls Luka the creators of Replika AI.' },
                 { t: 'a person who created Replika AI',   c: false, w: 'Listen again to whether it is a person or a firm.' },
                 { t: 'the name of an AI companion',       c: false, w: 'That would be Replika, not Luka.' } ] }
        ] },
        { h: 'The numbers', items: [
          { q: 'What percentage of Replika subscribers have a romantic element in their relationship with the chatbot?',
            o: [ { t: '60', c: true,  w: 'The company itself states sixty percent.' },
                 { t: '25', c: false, w: 'Too low. The figure is startling, which is why it is in the report.' },
                 { t: '40', c: false, w: 'Forty percent is in the report, but it is the fall in time spent with friends.' } ] },
          { q: 'How much was the AI Girlfriend market worth in 2023?',
            o: [ { t: '$2.8 billion', c: true,  w: 'And it is projected to reach $9.5 billion by the end of 2028.' },
                 { t: '$28 billion',  c: false, w: 'Ten times too high. Listen for where the decimal point falls.' },
                 { t: '$8 million',   c: false, w: 'Far too small for a market this report is worried about.' } ] },
          { q: 'What percentage of Replika’s user base are male?',
            o: [ { t: '70', c: true,  w: 'Seventy percent, according to Replika’s own creators.' },
                 { t: '60', c: false, w: 'Sixty is the romantic-element figure, not the male one. Two numbers, easily swapped.' },
                 { t: '40', c: false, w: 'Forty is the drop in time spent with friends.' } ] },
          { q: 'How will customers wear the "Friend" device?',
            o: [ { t: 'round their necks',   c: true,  w: 'Worn like a pendant, and it records everything you say.' },
                 { t: 'around their wrists', c: false, w: 'That would be a watch. This one is described as puck-shaped.' },
                 { t: 'on their fingers',    c: false, w: 'Not a ring.' } ] }
        ] }
      ]
    },

    {
      id: 't6', type: 'reveal', num: 6, label: 'Two phrases', sub: 'language point',
      title: 'Creep into, and roll back',
      rubric: 'Both come up in this topic again and again. Work out what each one means from the pairs below, then open the panel.',
      lead: '<p><b>1.</b> Do you feel like AI is <u>creeping into</u> every aspect of our lives?<br>' +
            'When you are tired, mistakes can start to <u>creep into</u> your work.</p>' +
            '<p><b>2.</b> Advertising has begun <u>creeping into</u> conversations with chatbots.</p>',
      items: [
        { h: 'creep into', t: 'To appear gradually and without being noticed, and almost always something unwelcome. ' +
            'Mistakes creep into your work; doubt creeps into your mind; adverts creep into a conversation. ' +
            'Nobody says happiness crept into the room.' },
        { h: 'roll back', t: 'To undo a change and return to the previous version. It comes from software, where a company ' +
            'rolls back an update that broke something, and has spread to policy: a government rolls back a regulation.' },
        { h: 'Why they matter here', t: 'Both describe change that is hard to see while it happens. One is about something ' +
            'arriving unnoticed, the other about trying to put it back. That is most of this topic in two phrases.' },
        { h: 'Talk about it', t: 'Can you think of a reason for a tech company to roll back an update? ' +
            'Have you noticed any particular topic beginning to creep into public discussion recently?' }
      ]
    },

    {
      id: 't7', type: 'statements', num: 7, label: 'Four positions', sub: 'speaking',
      title: 'Say how far you agree, and why',
      rubric: 'Take each statement in turn. Say where you stand and what your reason rests on, then open the panel for the case on the other side.',
      items: [
        { s: 'If an AI companion makes a lonely person less lonely, that is a good outcome and the rest is detail.',
          rev: ['The case for: loneliness has measurable effects on health, and a person who feels less alone tonight is better off tonight.',
                'The case against: the report notes that seventy percent of Replika users are men, and that companies market deliberately at lonely and vulnerable ones. Relief that is sold by subscription has an interest in the loneliness continuing.'] },
        { s: 'Handing personal information to a chatbot is no different from handing it to any other app.',
          rev: ['The case for: we already give social media, search engines and messaging apps a great deal.',
                'The case against: over ninety percent of AI companionship apps were found to share or sell data to third parties, and what people tell a confidant is not what they put in a search box.'] },
        { s: 'The "Friend" device, which records everything you say, is a step too far.',
          rev: ['The case for: continuous recording of everyone near you is a different thing from an app you open.',
                'The case against: phones already listen on command, and a clear boundary is hard to draw once you start.'] },
        { s: 'Companies should be free to sell AI companions to adults who want them.',
          rev: ['The case for: adults make their own decisions about what they buy and who they talk to.',
                'The case against: the report describes software marketed initially as a therapy tool, and advertising creeping into intimate conversations. Consent given to a companion is not consent given to an advertiser.'] }
      ],
      noteLabel: 'My Notes'
    },

    {
      id: 't8', type: 'pairwork', num: 8, label: 'The debate', sub: 'speaking',
      title: 'Argue it out',
      rubric: 'Take a side, whether or not it is yours. Prepare for five minutes using the vocabulary from tasks 2 and 3, then debate. At the end, say honestly whether anything moved you.',
      cards: {
        'Side A: a reasonable product': [
          'Loneliness is real and widespread, and this is one answer to it.',
          'Adults are entitled to choose their own company.',
          'A regulated market is better than an unregulated one, so engage rather than ban.',
          'The same was said about online dating, and that is now ordinary.'
        ],
        'Side B: a problem being sold as a solution': [
          'The business model requires the loneliness to continue.',
          'Marketing is aimed at the people least able to resist it.',
          'Ninety percent of these apps share or sell what users tell them.',
          'Advertising inside an intimate conversation is a new kind of thing.'
        ]
      },
      example: 'Use at least four words from tasks 2 and 3. Pushing back on a number is stronger than pushing back on a feeling.'
    },

    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '2 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'rev', type: 'gapfill', sub: 'self-marking',
          title: 'Complete the words, then choose the right one',
          rubric: 'First complete the six words and press Check words. Then choose the word that replaces the phrase in bold.',
          stemsTitle: 'Complete the words',
          stems: [
            { l: 'A', stem: 'compan', a: 'companionship' },
            { l: 'B', stem: 'vulner', a: 'vulnerable' },
            { l: 'C', stem: 'cur', a: 'curated' },
            { l: 'D', stem: 'myr', a: 'myriad' },
            { l: 'E', stem: 'bound', a: 'boundary' },
            { l: 'F', stem: 'subscr', a: 'subscriber' }
          ],
          words: ['companionship', 'vulnerable', 'curated', 'myriad', 'boundary', 'subscriber'],
          glosses: {
            companionship: 'the feeling of not being alone',
            vulnerable: 'easily hurt or taken advantage of',
            curated: 'chosen and arranged for you',
            myriad: 'a very large number',
            boundary: 'the line where one thing ends and another begins',
            subscriber: 'someone paying regularly for a service'
          },
          sentences: [
            { n: 1, text: 'The app sells <b>the feeling of not being on your own</b> by the month.',
              bold: 'the feeling of not being on your own', a: 'companionship', why: 'the feeling itself, not the person' },
            { n: 2, text: 'Marketing is aimed at people who are <b>lonely and easily taken advantage of</b>.',
              bold: 'lonely and easily taken advantage of', a: 'vulnerable', why: 'open to harm' },
            { n: 3, text: 'Everything you see has been <b>selected and arranged for you</b> by the company.',
              bold: 'selected and arranged for you', a: 'curated', why: 'chosen on your behalf' },
            { n: 4, text: 'The surge of interest has produced <b>an enormous number of</b> new companies.',
              bold: 'an enormous number of', a: 'myriad', why: 'a very large number' },
            { n: 5, text: 'The device blurs <b>the line between</b> a product and a friend.',
              bold: 'the line between', a: 'boundary', why: 'where one thing stops and another starts' },
            { n: 6, text: 'Sixty percent of <b>people paying monthly</b> report a romantic element.',
              bold: 'people paying monthly', a: 'subscriber', why: 'a recurring customer' }
          ]
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Everything worth taking away from the lesson, with pronunciation and word families.',
          entries: [
            { w: 'companionship', ipa: '/kəmˈpænjənʃɪp/', pos: 'noun', d: 'the pleasant feeling of not being alone',
              ex: 'Chatbots are sold as an alternative to human companionship.', f: 'companion (n) · accompany (v)' },
            { w: 'surge', ipa: '/sɜːdʒ/', pos: 'verb, noun', d: 'to rise suddenly and sharply',
              ex: 'Material prices surged and the project went over budget.', f: 'a surge in demand · surging (adj)' },
            { w: 'boundary', ipa: '/ˈbaʊndri/', pos: 'noun', d: 'the line where one thing ends and another begins',
              ex: 'Companies are distorting the boundary between reality and the digital world.', f: 'bound (v) · boundless (adj)' },
            { w: 'demographics', ipa: '/ˌdeməˈɡræfɪks/', pos: 'noun', d: 'the statistical make-up of a population',
              ex: 'People from all kinds of demographics use chatbots.', f: 'demographic (adj) · demography (n)' },
            { w: 'epidemic', ipa: '/ˌepɪˈdemɪk/', pos: 'noun', d: 'a fast-spreading problem, originally a disease',
              ex: 'Countries are experiencing loneliness epidemics.', f: 'epidemiology (n) · pandemic (n)' },
            { w: 'distort', ipa: '/dɪˈstɔːt/', pos: 'verb', d: 'to bend something out of its true shape',
              ex: 'The device distorts the line between a friend and a product.', f: 'distortion (n) · distorted (adj)' },
            { w: 'subscriber', ipa: '/səbˈskraɪbə/', pos: 'noun', d: 'someone paying regularly for a service',
              ex: 'Sixty percent of subscribers report a romantic element.', f: 'subscribe (v) · subscription (n)' },
            { w: 'vulnerable', ipa: '/ˈvʌlnərəbl/', pos: 'adjective', d: 'easily hurt or taken advantage of',
              ex: 'Marketing appeals directly to lonely and vulnerable men.', f: 'vulnerability (n)' },
            { w: 'confidant', ipa: '/ˈkɒnfɪdænt/', pos: 'noun', d: 'the person you tell private things to',
              ex: 'The app offers roles from confidant to lover.', f: 'confide (v) · confidence (n) · confidante (fem)' },
            { w: 'myriad', ipa: '/ˈmɪriəd/', pos: 'noun, adjective', d: 'a very large number',
              ex: 'Public interest has inspired myriad AI companies.', f: 'used both as myriad companies and a myriad of companies' },
            { w: 'curated', ipa: '/kjʊˈreɪtɪd/', pos: 'adjective', d: 'chosen and arranged for people to enjoy',
              ex: 'Nomi.ai offers users a curated experience.', f: 'curate (v) · curator (n) · curation (n)' },
            { w: 'mimic', ipa: '/ˈmɪmɪk/', pos: 'verb', d: 'to copy the appearance or behaviour of something',
              ex: 'Users can mimic a human relationship with family portraits.', f: 'mimicry (n) · mimicked (past)' },
            { w: 'hook', ipa: '/hʊk/', pos: 'verb', d: 'to catch a customer and keep them',
              ex: 'Apps hope to hook customers through role play.', f: 'hooked (adj) · a hook (n)' },
            { w: 'creep into', ipa: '/kriːp ˈɪntə/', pos: 'phrasal verb', d: 'to appear gradually and unnoticed, usually unwelcome',
              ex: 'Advertising has begun creeping into conversations.', f: 'crept (past) · creepy (adj)' },
            { w: 'roll back', ipa: '/rəʊl bæk/', pos: 'phrasal verb', d: 'to undo a change and return to what was there before',
              ex: 'The company rolled the update back after it crashed every machine.', f: 'a rollback (n)' }
          ]
        }
      ]
    }
  ]
});
