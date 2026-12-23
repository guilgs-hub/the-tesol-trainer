/* CAE Prep · Module 2 · Sessions 05–06 – Idioms, and Writing With Them */

const LESSON = {
  id: 'cae-m02-s0506',
  title: 'Idioms, and Writing With Them',
  series: 'CAE Prep · Module 2 · Sessions 05–06',
  papers: ['Writing Part 2', 'Reading & Use of English Part 4', 'Speaking'],
  types: ['Vocabulary', 'Writing', 'Speaking'],
  length: '2 × 90 minutes',
  blurb: 'Idiom as a register choice rather than decoration. Twelve high-frequency idioms met in a narrative, pinned down, then forced into key word transformations and into a Part 2 informal email, where the examiner is looking for exactly this kind of range.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Before we start', skill: 'Speaking',
      instr: 'Five minutes, in pairs.',
      prompts: [
        { q: 'What is the difference between knowing an idiom and being able to use one?' },
        { q: 'Think of an idiom in Portuguese that does not survive translation. What happens when you try?' },
        { q: 'Where would an idiom be wrong in English?',
          sub: ['a job application', 'a formal report', 'an email to a friend', 'a university essay'] }
      ],
      note: 'The third prompt is the one that matters for the exam. Candidates lose marks for idioms in the wrong register far more often than for not using any at all. Part 2 is where they belong, because Part 2 lets you choose the reader.'
    },

    {
      n: 2, type: 'text', title: 'Reading for gist', skill: 'Reading',
      instr: 'Read it straight through. Twelve idioms are hiding in it, in italics. Do not stop for them yet.',
      heading: 'THE SECOND WEEK IS WORSE',
      html: `<p>Everybody warns you about the first day. Nobody warns you about the second week, which is when the welcome has worn off and you are expected to know things.</p>
<p>My first day went well enough. The manager turned out to be <em>down to earth</em>, which was a relief, and somebody suggested a ten-minute quiz before the morning meeting to <em>break the ice</em>. By lunchtime I had decided the job was going to be fine. By the following Tuesday I was <em>out of my depth</em> and trying hard not to show it.</p>
<p>The trouble was a project nobody had explained. I had been <em>kept in the dark</em> about who was running it, which meant that when a client rang to ask about the timeline I could not tell her anything useful. I promised to find out, put the phone down and sat still for a moment, <em>keeping an eye on</em> the door in case anybody had heard.</p>
<p>What I should have done was ask. What I actually did was spend two days quietly <em>learning the ropes</em> from whoever would answer a question that sounded casual. It worked, more or less. It also meant I was <em>burning the candle at both ends</em>, arriving early to read files and staying late to finish the work I had not done while reading them.</p>
<p>On the Thursday my manager asked how it was going. I said fine. She looked at me for slightly too long and said that in her experience new people spend a fortnight <em>playing with fire</em>, pretending to understand, and that the ones who last are the ones who stop. Then she told me to go home.</p>
<p>I thought that was <em>a bit rich</em> coming from somebody who answered emails at eleven at night, and I nearly said so. I did not, which was sensible, because she was right. The next morning I asked four direct questions before ten o'clock and got four straight answers. Nobody thought less of me. The project was not complicated; it had simply never been explained, and I had been <em>barking up the wrong tree</em> by treating ignorance as a character flaw rather than a gap somebody could fill in ninety seconds.</p>
<p>Three months on, I am the one running the morning quiz. When somebody new arrives looking slightly grey around the edges, I tell them the second week is worse, and that asking is not <em>hitting below the belt</em> or admitting defeat. Mostly they do not believe me. Then the second week arrives and they <em>take the bull by the horns</em>, and we get on with it.</p>`,
      question: 'What does the writer say new people get wrong?',
      answer: 'not asking',
      accept: ['not asking', "they don't ask", 'pretending to understand', 'pretending', 'hiding it', 'treating ignorance as a flaw', 'asking', 'they pretend'],
      explain: 'The argument is that new people <strong>pretend to understand instead of asking</strong>, and that this is what makes the second week hard. The writer calls it treating ignorance as a character flaw rather than a gap that somebody could fill in ninety seconds.'
    },

    {
      n: 3, type: 'vocab', title: 'Twelve idioms (A)', skill: 'Vocabulary',
      instr: 'Six of them. match each idiom to its meaning. They are all in the reading.',
      defs: [
        'Watch carefully, often discreetly.',
        'In a situation you do not have the knowledge or skill to handle.',
        'Gradually learn how a job is done.',
        'Practical, modest and easy to talk to.',
        'Deliberately not told something you needed to know.',
        'Do something that makes strangers relax with each other.'
      ],
      items: [
        { word: 'down to earth', pos: '(adj)', key: 'd', ipa: '/ˌdaʊn tu ˈɜːθ/', phon: 'down too URTH', example: 'Her manager was down to earth, which was a relief.' },
        { word: 'break the ice', pos: '(v)', key: 'f', ipa: '/ˌbreɪk ði ˈaɪs/', phon: 'brayk thee ICE', example: 'A ten-minute quiz is enough to break the ice.' },
        { word: 'out of your depth', pos: '(adj)', key: 'b', ipa: '/ˌateʊt əv jɔː ˈdepθ/', phon: 'owt uhv yor DEPTH', example: 'By the second week I was out of my depth.' },
        { word: 'keep somebody in the dark', pos: '(v)', key: 'e', ipa: '/ˌkɪːp ˈsʌmbədi ɪn ðə ˈdɑːk/', phon: 'keep SUM-buh-dee in thuh DARK', example: 'I had been kept in the dark about who was running it.' },
        { word: 'keep an eye on', pos: '(v)', key: 'a', ipa: '/ˌkɪːp ən ˈaɪ ɒn/', phon: 'keep uhn EYE on', example: 'He kept an eye on the door while he thought.' },
        { word: 'learn the ropes', pos: '(v)', key: 'c', ipa: '/ˌlɜːn ðə ˈrəʊps/', phon: 'lurn thuh ROHPS', example: 'She spent two days learning the ropes.' }
      ]
    },
    {
      n: 4, type: 'vocab', title: 'Twelve idioms (B)', skill: 'Vocabulary',
      instr: 'Six of them. match each idiom to its meaning. They are all in the reading.',
      defs: [
        'Pursuing completely the wrong explanation.',
        'Unfair or hypocritical, coming from that particular person.',
        'Attack somebody unfairly, below the level of fair argument.',
        'Deal with a difficult thing directly and bravely.',
        'Behave in a way that is likely to cause you trouble later.',
        'Exhaust yourself by working early and late.'
      ],
      items: [
        { word: 'burn the candle at both ends', pos: '(v)', key: 'f', ipa: '/ˌbɜːn ðə ˈkændl ət ˌbəʊθ ˈendz/', phon: 'burn thuh KAN-dl at bohth ENDZ', example: 'Arriving early and staying late is burning the candle at both ends.' },
        { word: 'play with fire', pos: '(v)', key: 'e', ipa: '/ˌpleɪ wɪð ˈfaɪə/', phon: 'play widh FY-uh', example: 'Pretending to understand is playing with fire.' },
        { word: 'a bit rich', pos: '(adj)', key: 'b', ipa: '/ə ˌbɪt ˈrɪtʃ/', phon: 'uh bit RICH', example: 'That was a bit rich from someone who emails at eleven at night.' },
        { word: 'bark up the wrong tree', pos: '(v)', key: 'a', ipa: '/ˌbɑːk ʌp ðə ˌrɒŋ ˈtriː/', phon: 'bark up thuh rong TREE', example: 'I was barking up the wrong tree entirely.' },
        { word: 'hit below the belt', pos: '(v)', key: 'c', ipa: '/ˌhɪt bɪˌləʊ ðə ˈbelt/', phon: 'hit bi-LOH thuh BELT', example: 'Bringing up his divorce was hitting below the belt.' },
        { word: 'take the bull by the horns', pos: '(v)', key: 'd', ipa: '/ˌteɪk ðə ˈbʊl baɪ ðə ˈhɔːnz/', phon: 'tayk thuh BUUL by thuh HORNZ', example: 'She took the bull by the horns and asked.' }
      ]
    },

    {
      n: 5, type: 'gapfill', title: 'Put them to work', skill: 'Vocabulary',
      instr: 'Complete each sentence with the right form of the idiom in brackets. Mind the tense and the pronoun.',
      hint: 'Idioms are fixed, but the verb inside them still has to agree and inflect.',
      items: [
        { s: 'Nobody told her the deadline had moved; she was ___ for a fortnight. (KEEP IN THE DARK)', a: 'kept in the dark', m: '<strong>kept in the dark</strong> – passive, past. The agent is usually left out, which is part of the complaint.' },
        { s: 'He admitted he was ___ in the meeting and had understood almost none of it. (OUT OF DEPTH)', a: 'out of his depth', m: '<strong>out of his depth</strong> – the possessive changes with the subject: <em>my / your / his / her</em> depth.' },
        { s: 'Three weeks of early starts and late finishes: she was ___ and it showed. (BURN THE CANDLE)', a: 'burning the candle at both ends', m: '<strong>burning the candle at both ends</strong> – continuous, because it describes a stretch of time.' },
        { s: 'Someone sang before the food arrived, which ___ nicely. (BREAK THE ICE)', a: 'broke the ice', m: '<strong>broke the ice</strong> – irregular past. The subject is the event, not a person.' },
        { s: 'If you think the fault is in the wiring, you are ___. (BARK UP THE WRONG TREE)', a: 'barking up the wrong tree', m: '<strong>barking up the wrong tree</strong> – continuous after <em>you are</em>.' },
        { s: 'Rather than wait for it to get worse, he ___ and resigned. (TAKE THE BULL)', a: 'took the bull by the horns', m: '<strong>took the bull by the horns</strong> – past simple, and the whole phrase stays intact.' },
        { s: 'Lecturing me about punctuality is ___, given that you were late twice this week. (A BIT RICH)', a: 'a bit rich', m: '<strong>a bit rich</strong> – no verb inside this one. It needs the <em>given that</em> clause to make sense.' },
        { s: 'She spent her first month quietly ___ before she suggested a single change. (LEARN THE ROPES)', a: 'learning the ropes', m: '<strong>learning the ropes</strong> – <em>-ing</em> after <em>spent her first month</em>.' }
      ]
    },

    {
      n: 6, type: 'gapfill', title: 'Key word transformations', skill: 'Reading & Use of English Part 4',
      instr: 'Complete the second sentence so it means the same as the first, using the word given. Between three and six words, including the word given.',
      hint: 'Part 4 rewards the fixed expression. If your answer is grammatical but plain, it is probably not the one being tested.',
      items: [
        { s: 'Nobody had told me anything about the merger. DARK → I had completely ___ the merger.', a: 'been kept in the dark about',
          m: '<strong>been kept in the dark about</strong> – five words. Passive, and the preposition <em>about</em> is part of the answer.' },
        { s: 'His joke made everyone relax at the start of the evening. ICE → His joke ___ at the start of the evening.', a: 'broke the ice',
          m: '<strong>broke the ice</strong> – three words, the minimum allowed.' },
        { s: 'She decided to deal with the problem directly instead of waiting. HORNS → She decided to ___ instead of waiting.', a: 'take the bull by the horns',
          m: '<strong>take the bull by the horns</strong> – six words, the maximum. Infinitive after <em>decided to</em>.' },
        { s: 'I did not have the experience that job needed. DEPTH → I ___ in that job.', a: 'was out of my depth',
          m: '<strong>was out of my depth</strong> – five words. The possessive must match <em>I</em>.' },
        { s: 'Mentioning his illness during the argument was unfair. BELOW → Mentioning his illness during the argument ___.', a: 'was hitting below the belt',
          m: '<strong>was hitting below the belt</strong> – five words. <em>Was below the belt</em> alone is only four and loses the verb being tested.' },
        { s: 'You are looking for the cause in completely the wrong place. TREE → You ___ entirely.', a: 'are barking up the wrong tree',
          m: '<strong>are barking up the wrong tree</strong> – six words. Continuous, to match <em>are looking</em>.' }
      ]
    },

    {
      n: 7, type: 'discuss', title: 'Reading the writing task', skill: 'Writing Part 2',
      instr: 'Read the prompt below, then answer the four questions before anybody writes a word.',
      prompts: [
        { q: 'The prompt: an English friend has written to you. Part of the email says:',
          sub: ['"I have been offered a place on a course abroad, starting in two months. It is what I always said I wanted. Now it is real I keep finding reasons not to go, and my family think I am mad to hesitate. You have done something like this. What did it actually feel like, and what would you do in my position?"',
                'Write your reply in 220 to 260 words.'] },
        { q: 'What two things is the reader actually asking for? Underline them in the prompt.' },
        { q: 'Formal, informal or neutral? What in the prompt tells you?' },
        { q: 'How many paragraphs, and what is each one for? Agree a plan before you write.' },
        { q: 'Which four idioms from Activity 3 could go in naturally? Which would be forced?' }
      ],
      note: 'Hold them on the first question. Candidates lose Content marks by answering only one of the two requests – usually the advice, and not the "what did it feel like", which is the harder and more interesting half.'
    },

    {
      n: 8, type: 'discuss', title: 'Four sentences first', skill: 'Writing Part 2',
      instr: 'Before the full answer, write four sentences you could actually use in the reply. One idiom in each. Read them to your partner and cut any that sound bolted on.',
      prompts: [
        { q: 'One sentence describing how you felt at the time.' },
        { q: 'One sentence about what you got wrong.' },
        { q: 'One sentence of direct advice.' },
        { q: 'One sentence that ends the email warmly.' },
        { q: 'Now test each one: would you say this out loud to a friend? If not, it is decoration, not range.' }
      ],
      note: 'This is the step that makes the difference. Four tested sentences before drafting produces a far better script than telling them to "use idioms where you can".'
    },

    {
      n: 9, type: 'discuss', title: 'Write it', skill: 'Writing Part 2',
      instr: 'Now write the reply, 220 to 260 words. Use the four sentences you kept. Twenty-five minutes.',
      prompts: [
        { q: 'Before you hand it in, check these four things:',
          sub: ['Have you answered both of the questions she asked?',
                'Is every idiom one you would say aloud to a friend?',
                'Does paragraph one do something other than repeat her question back to her?',
                'Are you inside 220 to 260 words?'] },
        { q: 'Swap with a partner. Mark only one thing: where does the register slip?' }
      ],
      note: 'Collect the scripts. The common failure is a formal opening bolted onto an informal body, usually because the candidate started writing before deciding who they were writing to.'
    }
  ],

  target: [
    { item: 'down to earth', note: 'of a person: practical and unpretentious' },
    { item: 'break the ice', note: 'the subject can be a person or the event itself' },
    { item: 'out of your depth', note: 'the possessive changes with the subject' },
    { item: 'keep somebody in the dark about something', note: 'usually passive, and the agent disappears' },
    { item: 'learn the ropes', note: 'gradually, by doing – not by being taught' },
    { item: 'burn the candle at both ends', note: 'early and late, not simply hard' },
    { item: 'play with fire', note: 'risk trouble that is clearly foreseeable' },
    { item: 'a bit rich', note: 'needs a <em>coming from</em> or <em>given that</em> to land' },
    { item: 'bark up the wrong tree', note: 'wrong explanation, not wrong place' },
    { item: 'hit below the belt', note: 'unfair in argument, from boxing' },
    { item: 'take the bull by the horns', note: 'act directly on the difficult thing' }
  ]
};
