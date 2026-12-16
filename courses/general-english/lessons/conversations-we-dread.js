/* Lesson data file. Advanced, difficult conversations.
   Task types: overview | pick | discuss | findfalse | match | reveal | statements |
               brainstorm | pairwork | gapfill | quiz | vocab | group | dialogue     */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'conversations-we-dread',
  level: 'C1/C2',
  levels: ['C1', 'C2'],
  title: 'Conversations We Dread',
  subtitle: 'The Language of Difficult Talks',
  topic: 'Quitting, firing, confronting, negotiating, and the phrases that keep them survivable',
  time: '90 min',
  tags: ['Video', 'Vocabulary', 'Functional language', 'Role play'],
  blurb: 'Six verbs that double as metaphors, eight phrases that buy you room, and four role plays where someone has to say the thing nobody wants to say. Built around a short talk on how to hold a difficult conversation without it running away from you.',
  source: 'Adapted from ESL Brains.',

  video: {
    id: 'TQ48GVMfvMg',
    url: 'https://youtu.be/TQ48GVMfvMg',
    title: 'How to have difficult conversations',
    segments: [
      { label: 'Acknowledge responsibility · from 1:31', from: 91, to: 117 },
      { label: 'Define the outcome · from 1:57', from: 117, to: 210 },
      { label: 'Listen and validate · from 3:30', from: 210, to: 241 },
      { label: 'The two that matter · from 4:01', from: 241, to: null },
      { label: 'The whole talk', from: 0, to: null }
    ]
  },

  tasks: [

    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan',
      title: 'Conversations We Dread',
      rubric: 'C1 to C2 · around 90 minutes · vocabulary, a short talk, and role play. Work through the numbered tabs in order. Tasks 2, 6 and 7 mark themselves and explain every wrong answer.',
      inClass: 'tasks 2, 6 and 7 mark themselves, and every wrong answer says why it is wrong. ' +
        'Notes and answers stay in this browser until you press Reset.',
      stages: [
        ['1', 'Lead-in', 'Seven kinds of conversation, and which of them you have actually had.'],
        ['2–3', 'Six double-lives', 'Verbs that work literally and emotionally, then the stories behind them.'],
        ['4–5', 'The talk', 'Predict four techniques, then watch and compare, then argue with the claims.'],
        ['6–7', 'Eight phrases', 'Two correct options per sentence, then put each phrase to work in a situation.'],
        ['8', 'Role play', 'Four difficult conversations, each with a desired outcome to reach.'],
        ['R', 'Revision', 'Self-marking recap plus the vocabulary bank.']
      ]
    },

    {
      id: 't1', type: 'discuss', num: 1, label: 'Warm up', sub: 'speaking',
      title: 'Which of these would you dread?',
      rubric: 'Take the questions one at a time. The fourth is the one worth the most time.',
      lead: '<p>quitting your job &middot; firing someone &middot; admitting failure to someone &middot; ' +
            'dealing with a very upset customer &middot; refusing to lend money to someone &middot; ' +
            'confronting a friend about their behaviour &middot; negotiating the terms of a contract</p>',
      questions: [
        'Which of these would you consider difficult, and why?',
        'Would any of them be easier in your first language than in English? Why, or why not?',
        'What advice would you give to someone who finds these conversations difficult?',
        'Which of them have you actually had? Pick one and tell it: how hard it was, and how it turned out.'
      ],
      noteLabel: 'My Notes'
    },

    {
      id: 't2', type: 'gapfill', num: 2, label: 'Six verbs', sub: 'self-marking',
      title: 'One word, two lives',
      rubric: 'Each of these six verbs works literally and emotionally. Complete both sentences in each pair with the same word, in the right form. A wrong line stays open so you can try again.',
      lead: '<p><b>defuse &middot; hijack &middot; stabilize &middot; untangle &middot; validate &middot; wrench</b></p>',
      formsTitle: 'Complete the gaps',
      forms: [
        { l: 'a1', s: 'You need to {gap} your emotions from the subject matter.', a: 'untangle', cue: 'emotional',
          why: 'separating things that have become knotted together', hint: 'Think of cables, and what you do to them.' },
        { l: 'a2', s: 'I tried to {gap} the cables on the floor.', a: 'untangle', cue: 'literal',
          why: 'the same verb, doing its original job', hint: 'The same word as the line above.' },
        { l: 'b1', s: 'I got {gap} by my emotions and overreacted to her words.', a: 'hijacked', cue: 'emotional',
          why: 'something took control of you and went somewhere you did not choose', hint: 'Passive, so you need the past participle.' },
        { l: 'b2', s: 'The aircraft has been {gap}. We have alerted the authorities.', a: 'hijacked', cue: 'literal',
          why: 'the original meaning, from which the emotional one borrows', hint: 'The same word as the line above.' },
        { l: 'c1', s: 'She did not feel {gap} by her family because they overlooked her efforts.', a: 'validated', cue: 'emotional',
          why: 'nobody recognised that what she did had worth', hint: 'Passive again, so a past participle.' },
        { l: 'c2', s: 'The theory has been {gap} by experimental results.', a: 'validated', cue: 'literal',
          why: 'confirmed as sound, which is the scientific sense', hint: 'The same word as the line above.' },
        { l: 'd1', s: 'I am having trouble {gap} my thoughts after the call.', a: 'stabilizing', cue: 'emotional',
          why: 'bringing something back to steady', hint: 'After "trouble", the verb takes -ing.' },
        { l: 'd2', s: 'Water also provides the means of {gap} body temperature.', a: 'stabilizing', cue: 'literal',
          why: 'holding something at a steady level', hint: 'After "of", the verb takes -ing.' },
        { l: 'e1', s: 'She cracked a joke to {gap} tension.', a: 'defuse', cue: 'emotional',
          why: 'taking the danger out of a moment', hint: 'After "to", the plain form.' },
        { l: 'e2', s: 'The road was closed while the police tried to {gap} the bomb.', a: 'defuse', cue: 'literal',
          why: 'removing the fuse, which is where the word comes from', hint: 'The same word as the line above.' },
        { l: 'f1', s: 'It was a gut-{gap} experience.', a: 'wrenching', cue: 'emotional',
          why: 'something that twists you internally', hint: 'Hyphenated after "gut", in the -ing form.' },
        { l: 'f2', s: 'They tried to {gap} the bag from him but he managed to keep it.', a: 'wrench', cue: 'literal',
          why: 'to pull something away with a violent twist', hint: 'After "to", the plain form.' }
      ],
      follow: 'Every one of these starts physical and becomes emotional. That is not decoration: it is how English talks about feelings it has no plain word for.'
    },

    {
      id: 't3', type: 'brainstorm', num: 3, label: 'What happened?', sub: 'speaking',
      title: 'Invent the lead-up',
      rubric: 'Take the first sentence of each pair in task 2 and say what might have happened just before someone said it. Write your versions, then open the panel for one possibility each.',
      prompt: 'My versions',
      showBtn: 'Show one possibility for each', hideBtn: 'Hide them',
      placeholder: 'One per line, a sentence or two each …',
      lead: '<p><b>Example.</b> "You need to untangle your emotions from the subject matter." ' +
            'Someone had a heated argument with a partner about their financial problems, and ended up saying things they did not mean.</p>',
      revealTitle: 'One possibility each',
      reveal: [
        'Hijacked: the person had an emotional outburst with their business partner while discussing company values, and it turned out their opinions differ sharply.',
        'Validated: she tried hard to progress her career and did not succeed, and her family told her she should have worked harder.',
        'Stabilizing: the person had just received troubling news, that their flat had been broken into.',
        'Defuse: she raised her voice at the people who report to her and the room went silent.',
        'Gut-wrenching: the person was telling a friend about a car accident they had been in.'
      ]
    },

    {
      id: 't4', type: 'brainstorm', num: 4, label: 'Before you watch', sub: 'predict',
      title: 'Two ways to do each of these',
      rubric: 'Before the talk, think of two ways to achieve each of these during a difficult conversation. Write them down, then open the panel.',
      prompt: 'My ideas',
      showBtn: 'Show some ideas', hideBtn: 'Hide them',
      placeholder: 'Two for each, one per line …',
      lead: '<p><b>stabilize your thoughts</b> &middot; <b>defuse tension</b> &middot; ' +
            '<b>validate the other person’s emotions</b> &middot; <b>not get hijacked by your emotions</b></p>' +
            '<p>Example: stabilize your thoughts, go for a walk first.</p>',
      revealTitle: 'Some possibilities',
      reveal: [
        'Stabilize your thoughts: write the outcome you want on one line before you start, and go for a walk.',
        'Defuse tension: name the awkwardness out loud, or open with something you genuinely agree on.',
        'Validate the other person: repeat their point back in your own words before you answer it.',
        'Avoid being hijacked: rehearse with a friend, and decide in advance what you will not respond to.'
      ]
    },

    {
      id: 't5', type: 'reveal', num: 5, label: 'The talk', sub: 'watch · compare',
      title: 'Complete each sentence, then compare with the speaker',
      rubric: 'Finish each sentence with your own idea first. Then watch the segment and open the panel to see where the speaker goes. The buttons in the player jump straight to each moment.',
      seg: 4,
      items: [
        { h: 'It is important to acknowledge responsibility at the beginning because …',
          t: 'The speaker: because it defuses the other person’s emotions, and only then can they actually listen.', ts: 91 },
        { h: 'You need a defined outcome before the conversation starts because …',
          t: 'The speaker: the conversation will be an emotional roller-coaster, and the outcome is what stabilizes your thoughts through it.', ts: 117 },
        { h: 'It is a powerful thing to validate what the other person is saying because …',
          t: 'The speaker: it makes them stop defending themselves, and a person who is not defending themselves can hear you.', ts: 210 },
        { h: 'The two most important things to remember are …',
          t: 'The speaker: repeatedly validating the other person, and holding on to the outcome you defined.', ts: 241 },
        { h: 'The four techniques, in short',
          t: 'Acknowledge your responsibility &middot; define the outcome and restate it throughout &middot; listen and validate &middot; rehearse with a friend.' }
      ]
    },

    {
      id: 't6', type: 'statements', num: 6, label: 'Argue with it', sub: 'speaking',
      title: 'How far do you agree?',
      rubric: 'Take each claim, say where you stand and why, then open the panel for the other side.',
      items: [
        { s: 'Which of the four techniques do you find most useful? And which would be hardest to actually apply?',
          rev: ['No right answer here. Push for the reason rather than the choice.',
                'A common answer: defining the outcome is easiest to agree with and hardest to do, because most people start these conversations wanting to be understood rather than wanting a result.'] },
        { s: '"Difficult conversations come down to the ability to separate your emotions about having it from the things you need to talk about and the outcome you want."',
          rev: ['The case for: the emotion is usually about the conversation itself, not the subject, and separating them is what makes it possible to speak.',
                'The case against: in a personal relationship the emotion often <i>is</i> the subject. Stripping it out can leave you solving the wrong problem efficiently.'] },
        { s: '"There is an epidemic right now of people that are unwilling to have uncomfortable conversations."',
          rev: ['The case for: avoidance has become easy. A message can be left unanswered in a way a person in a room cannot.',
                'The case against: every generation says this. It may be that the conversations have moved rather than disappeared.'] },
        { s: '"67% of managers are uncomfortable talking to the people they manage." Is that surprising?',
          rev: ['The case for surprise: it is their job, and most of them asked for it.',
                'The case against: most managers were promoted for being good at something else entirely, and were never taught this.',
                'Follow on: how can the language we use in a difficult conversation change its outcome? Ask for specific wording, not general advice.'] }
      ],
      noteLabel: 'My Notes'
    },

    {
      id: 't7', type: 'quiz', num: 7, label: 'Eight phrases', sub: 'self-marking',
      title: 'Which option fits?',
      rubric: 'Each sentence takes one of these. Choose and the answer explains itself.',
      groups: [
        { h: 'Opening and softening', items: [
          { q: 'If there is anything you want to add at any point, feel free to …',
            o: [ { t: 'chime in',  c: true,  w: 'To join a conversation, usually briefly and helpfully. <b>Interject</b> works here too.' },
                 { t: 'kick in',   c: false, w: 'Kick in is what a drug or a rule does when it starts taking effect.' },
                 { t: 'intercept', c: false, w: 'That is catching something in transit, like a pass or a message.' } ] },
          { q: 'In the spirit of …, I must admit that I have been feeling quite overwhelmed lately.',
            o: [ { t: 'full disclosure', c: true,  w: 'Signals that you are about to say something you were not obliged to. <b>Transparency</b> also fits.' },
                 { t: 'impartiality',    c: false, w: 'Impartiality is about not taking sides, which is not what admitting something is.' },
                 { t: 'sensibility',     c: false, w: 'Not a phrase English uses this way.' } ] },
          { q: 'To put it …, your daughter has been causing some issues this semester.',
            o: [ { t: 'mildly',    c: true,  w: 'Signals understatement: it is worse than I am saying. <b>Gently</b> also works.' },
                 { t: 'neutrally', c: false, w: 'Not a collocation. To put it neutrally is not said.' },
                 { t: 'sufficiently', c: false, w: 'Not a collocation either.' } ] },
          { q: '…, I have been struggling with workload and could use some support.',
            o: [ { t: 'If I am being honest', c: true,  w: 'Flags that what follows costs you something to say. <b>In all honesty</b> works too.' },
                 { t: 'With honesty',         c: false, w: 'Grammatical but not idiomatic. English does not open this way.' },
                 { t: 'Being brutally honest', c: false, w: 'Brutally changes the register entirely, and brutal is rarely what you want here.' } ] }
        ] },
        { h: 'Acknowledging and resolving', items: [
          { q: 'I feel like my feelings are not being …, which is making me feel undervalued.',
            o: [ { t: 'validated',    c: true,  w: 'Recognised as having worth. <b>Acknowledged</b> also fits, slightly more neutrally.' },
                 { t: 'defused',      c: false, w: 'You defuse tension, not feelings.' },
                 { t: 'identified',   c: false, w: 'Identified means named or spotted, which is not the complaint being made.' } ] },
          { q: 'I … where you are coming from. My marriage fell apart too.',
            o: [ { t: 'see',    c: true,  w: 'I see where you are coming from. <b>Know</b> also works and is slightly warmer.' },
                 { t: 'notice', c: false, w: 'Notice is about perception, not understanding.' },
                 { t: 'honour', c: false, w: 'Too formal, and not a collocation with this phrase.' } ] },
          { q: 'I know you might be mad at me right now, but …, I think you are an amazing artist.',
            o: [ { t: 'for what it is worth', c: true,  w: 'Offers something without insisting on it. <b>Just so you know</b> also fits.' },
                 { t: 'to my liking',         c: false, w: 'Means according to my taste, which is not what this is doing.' },
                 { t: 'as a consolation prize', c: false, w: 'Would reduce the compliment to a booby prize.' } ] },
          { q: 'We need to … Otherwise I honestly do not see a future for our friendship.',
            o: [ { t: 'meet halfway', c: true,  w: 'Both sides move. <b>Find the middle ground</b> is the other way to say it.' },
                 { t: 'be halfway through', c: false, w: 'That is about progress through a task, not compromise.' },
                 { t: 'untangle equally',   c: false, w: 'Not a phrase. Untangle does not take an adverb like this.' } ] }
        ] }
      ],
      follow: 'Most of these have a twin: chime in and interject, transparency and full disclosure, mildly and gently, validate and acknowledge, see and know, for what it is worth and just so you know, meet halfway and find the middle ground, if I am being honest and in all honesty. Learn them in pairs.'
    },

    {
      id: 't8', type: 'pairwork', num: 8, label: 'Role play', sub: 'speaking',
      title: 'Four difficult conversations',
      rubric: 'Before each one, choose three phrases from task 7 that you intend to use. Read only your own card. Each role play has an outcome one side is trying to reach, and the other side does not know what is coming.',
      cards: {
        'Colleagues': [
          'A: You have worked with this colleague for years and enjoy their company. But on your shared projects they do not deliver, and you do the heavy lifting while they report the success to your boss. Outcome you want: they acknowledge it and commit to doing more.',
          'B: You have worked with this colleague for years. They are competent, you trust their expertise, and you have learned a lot from them. They seem confident about their ideas, so you tend to agree with whatever they decide. They have just asked to talk to you.'
        ],
        'Project management': [
          'A: You are the CEO of a construction company. You delegated a major residential development to an experienced project manager with full autonomy. Lately you have sensed something is wrong. They have just asked to talk to you.',
          'B: You are the project manager. To cut costs you delayed buying most of the materials, expecting prices to fall. They rose instead, and the project is late and over budget. Outcome you want: the CEO understands and helps you work out how to proceed.'
        ],
        'Roommates': [
          'A: You rent a room to someone whose company you genuinely enjoy, with many evenings spent cooking and playing games together. But they are very messy and do not clean the shared kitchen or bathroom, despite being asked. You now want to live with your partner. Outcome you want: they agree to move out at the end of the month.',
          'B: You rent a room from someone whose company you really enjoy. They are, however, a bit fussy. Last night they asked you to wash a single mug. You think they could relax about such things. They have just asked to speak with you.'
        ],
        'Problems at school': [
          'A: You are the parent of a teenage girl. Her teacher says she has been acting up and picking fights. You have talked to her, punished her, taken her away for a weekend, and she seems completely uninterested. The teacher has asked to talk to you again.',
          'B: You are the teacher. The student has been caught cheating repeatedly and picking fights. You have informed the parent before. You must now tell them that if the behaviour does not change she will be expelled in a month. Outcome you want: the parent grasps how serious it is and acknowledges their part in it.'
        ]
      },
      example: 'Afterwards, ask each pair whether they actually reached mutual understanding, or only reached the end of the conversation. They are not the same thing.'
    },

    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '2 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'rev', type: 'gapfill', sub: 'self-marking',
          title: 'Complete the words, then choose the right one',
          rubric: 'First complete the six verbs and press Check words. Then choose the phrase that fits each reply.',
          stemsTitle: 'Complete the verbs',
          stems: [
            { l: 'A', stem: 'gut-w', a: 'gut-wrenching' },
            { l: 'B', stem: 'def', a: 'defuse' },
            { l: 'C', stem: 'val', a: 'validated' },
            { l: 'D', stem: 'hij', a: 'hijacked' },
            { l: 'E', stem: 'stab', a: 'stabilize' },
            { l: 'F', stem: 'unt', a: 'untangle' }
          ],
          words: ['just so you know', 'for what it is worth', 'in the spirit of full disclosure',
                  'I see where you are coming from', 'to put it mildly', 'find the middle ground', 'in all honesty'],
          glosses: {
            'just so you know': 'offering a piece of information without pressing it',
            'for what it is worth': 'offering an opinion while admitting it may not help',
            'in the spirit of full disclosure': 'about to volunteer something you were not obliged to say',
            'I see where you are coming from': 'I understand your position, even if I do not share it',
            'to put it mildly': 'it is worse than I am about to say',
            'find the middle ground': 'reach a compromise where both sides move',
            'in all honesty': 'what follows is candid and may be uncomfortable'
          },
          sentences: [
            { n: 1, text: '"I detest public speaking. It is absolutely gut-wrenching." &rarr; "… I could share some strategies that have helped me."',
              a: 'I see where you are coming from', why: 'it answers a confession with recognition before offering help' },
            { n: 2, text: '"I thought being honest would defuse the situation. She did not take it well." &rarr; "… she is not the easiest person to talk to."',
              a: 'for what it is worth', why: 'it offers comfort while admitting it may not change anything' },
            { n: 3, text: '"The demonstration got hijacked by a group of aggressive activists." &rarr; "… I was a part of it."',
              a: 'in the spirit of full disclosure', why: 'volunteering your own involvement when nobody asked' },
            { n: 4, text: '"The government did not manage to stabilize prices, and unemployment is still high." &rarr; "… it is rather concerning how ineffective they have been."',
              a: 'to put it mildly', why: 'signalling understatement: the real view is stronger' },
            { n: 5, text: '"I am not the best teacher, so just chime in if you have questions." &rarr; "… I have had no issues understanding you so far."',
              a: 'just so you know', why: 'a small reassurance, offered lightly' },
            { n: 6, text: '"This argument has become too complex. We need to untangle what matters." &rarr; "You are right. Let’s … and move forward."',
              a: 'find the middle ground', why: 'the compromise phrase, and the one that moves things on' },
            { n: 7, text: '"She said she did not feel validated as an employee and she quit." &rarr; "… I think it might turn out well for the company."',
              a: 'in all honesty', why: 'introducing a candid view that may not be welcome' }
          ]
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Everything worth taking away, with pronunciation and word families.',
          entries: [
            { w: 'defuse', ipa: '/ˌdiːˈfjuːz/', pos: 'verb', d: 'to take the danger out of a situation, or the fuse out of a bomb',
              ex: 'She cracked a joke to defuse the tension.', f: 'do not confuse with diffuse, which means to spread out' },
            { w: 'hijack', ipa: '/ˈhaɪdʒæk/', pos: 'verb', d: 'to seize control of something and take it where it was not going',
              ex: 'I got hijacked by my emotions and overreacted.', f: 'hijacker (n) · hijacking (n)' },
            { w: 'stabilize', ipa: '/ˈsteɪbəlaɪz/', pos: 'verb', d: 'to bring something back to a steady state',
              ex: 'I am having trouble stabilizing my thoughts after the call.', f: 'stable (adj) · stability (n)' },
            { w: 'untangle', ipa: '/ʌnˈtæŋɡl/', pos: 'verb', d: 'to separate things that have become knotted together',
              ex: 'You need to untangle your emotions from the subject matter.', f: 'tangle (n, v) · tangled (adj)' },
            { w: 'validate', ipa: '/ˈvælɪdeɪt/', pos: 'verb', d: 'to recognise that a person or their feelings have worth',
              ex: 'She did not feel validated by her family.', f: 'validation (n) · valid (adj)' },
            { w: 'gut-wrenching', ipa: '/ˈɡʌt renʧɪŋ/', pos: 'adjective', d: 'causing intense distress, as if twisted inside',
              ex: 'It was a gut-wrenching experience.', f: 'wrench (v, n) · heart-wrenching (adj)' },
            { w: 'chime in', ipa: '/tʃaɪm ɪn/', pos: 'phrasal verb', d: 'to join a conversation, usually briefly',
              ex: 'Feel free to chime in at any point.', f: 'near twin: interject' },
            { w: 'in the spirit of full disclosure', ipa: '/fʊl dɪsˈkləʊʒə/', pos: 'phrase', d: 'signals you are about to volunteer something',
              ex: 'In the spirit of full disclosure, I have decided to leave the company.', f: 'near twin: in the spirit of transparency' },
            { w: 'to put it mildly', ipa: '/tə pʊt ɪt ˈmaɪldli/', pos: 'phrase', d: 'understatement: it is worse than I am saying',
              ex: 'To put it mildly, the trip was more of an adventure than we bargained for.', f: 'near twin: to put it gently' },
            { w: 'I see where you are coming from', ipa: '/aɪ siː weə juː ə ˈkʌmɪŋ frɒm/', pos: 'phrase', d: 'I understand your position',
              ex: 'I see where you are coming from. I used to have a horrible boss too.', f: 'near twin: I know where you are coming from' },
            { w: 'for what it is worth', ipa: '/fə wɒt ɪts wɜːθ/', pos: 'phrase', d: 'offering something without insisting on it',
              ex: 'For what it is worth, I really enjoyed us living together.', f: 'near twin: just so you know' },
            { w: 'meet halfway', ipa: '/miːt ˈhɑːfweɪ/', pos: 'phrase', d: 'to compromise, with both sides moving',
              ex: 'We need to meet halfway or we will not reach a consensus.', f: 'near twin: find the middle ground' },
            { w: 'in all honesty', ipa: '/ɪn ɔːl ˈɒnɪsti/', pos: 'phrase', d: 'introducing something candid and possibly unwelcome',
              ex: 'In all honesty, I have been struggling with the workload.', f: 'near twin: if I am being honest' }
          ]
        }
      ]
    }
  ]
});
