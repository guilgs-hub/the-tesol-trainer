/* Speaking paper – built from the uploaded Cambridge C1 Advanced handbook pages:
   both sample tests, interlocutor frames, Part 3 tasks, Part 4 questions and the
   C1 assessment scales. Photographs recovered from the same pack.
   Chunks and the teaching tips are written for this build. */

EXAM.speaking = {
  id: 'speaking',
  title: 'Speaking',
  time: 15,
  note: 'Two examiners, two candidates, 15 minutes. The <strong>interlocutor</strong> runs the test and gives a mark for Global achievement. The <strong>assessor</strong> takes no part in the interaction and marks the five analytical scales. With an uneven number of candidates the test may be taken by three together: same material, same procedure, 23 minutes.',

  /* ---------- shared interlocutor frame ---------- */
  frame: {
    open: 'Good morning / afternoon / evening. My name is …… and this is my colleague …… . And your names are? Can I have your mark sheets, please? Thank you.',
    openThen: 'First of all, we’d like to know something about you.',
    warmup: ['Where are you from?', 'What do you do here / there?', 'How long have you been studying English?', 'What do you enjoy most about learning English?'],
    warmupNote: 'Select one or two and ask the candidates in turn, then move to the test-specific questions below.',
    p2intro: 'In this part of the test, I’m going to give each of you three pictures. I’d like you to talk about two of them on your own for about a minute, and also to answer a question briefly about your partner’s pictures.',
    p2hand: 'Here are your pictures. They show ',
    p2close: 'Thank you. (Can I have the booklet, please?)',
    p3intro: 'Now, I’d like you to talk about something together for about two minutes. Here are some … and a question for you to discuss. First you have some time to look at the task.',
    p3pause: 'Place the prompt in front of the candidates. Allow 15 seconds.',
    p4prompts: ['What do you think?', 'Do you agree?', 'How about you?'],
    end: 'Thank you. That is the end of the test.',
    threes: 'For groups of three: Part 2 is 6 minutes, Part 3 is 6 minutes (3 + 2), Part 4 is 8 minutes.'
  },

  /* ---------- the two sample tests ---------- */
  tests: [
    {
      id: 't1', name: 'Test 1', label: 'A',
      p1: [
        'What has been your most interesting travel experience? … (Why?)',
        'Do you prefer to get the news from newspapers, television or the internet? … (Why?)',
        'What do you think is the best way to keep in touch with friends and family? … (Why?)',
        'How important do you think it is to speak more than one language? … (Why?)',
        'What did you like most about the area where you grew up?',
        'Who has more influence on your life – your friends or your family? … (Why?)',
        'What do you hope to be doing in five years’ time?',
        'Do you ever wish you were rich and famous? … (Why? / Why not?)'
      ],
      p2: [
        {
          label: 'A', who: 'Candidate A', task: 'Task 1', theme: 'Doing things together',
          show: 'people doing things together',
          instruction: 'I’d like you to compare two of the pictures, and say why the people might be doing these things together, and how the people might be feeling. All right?',
          bullets: ['Why might the people be doing these things together?', 'How might the people be feeling?'],
          followUp: '(Candidate B), in which situation do you think the people benefit most from being together? … (Why?)',
          imgs: [
            { src: 'spk/a1.jpg', alt: 'A line of people on skis crossing a snowfield with backpacks' },
            { src: 'spk/a2.jpg', alt: 'Three young children making biscuits together at a low table' },
            { src: 'spk/a3.jpg', alt: 'Teenagers rehearsing in a band with guitar, drums and keyboard' }
          ]
        },
        {
          label: 'B', who: 'Candidate B', task: 'Task 2', theme: 'Student life',
          show: 'students doing different activities',
          instruction: 'I’d like you to compare two of the pictures, and say how students can benefit from doing these different activities, and how helpful the activities might be in preparing them for their future lives. All right?',
          bullets: ['How can students benefit from doing these different activities?', 'How helpful might the activities be in preparing them for their future lives?'],
          followUp: '(Candidate A), which of these activities do you think is most useful? … (Why?)',
          imgs: [
            { src: 'spk/b1.jpg', alt: 'A student reading at a table in a library' },
            { src: 'spk/b2.jpg', alt: 'A young person speaking into a microphone on a stage in a large hall' },
            { src: 'spk/b3.jpg', alt: 'A group of young people outdoors building a structure from poles' }
          ]
        }
      ],
      p3: {
        label: 'A', title: 'Making decisions',
        lead: 'Here are some things that people often have to make decisions about and a question for you to discuss.',
        centre: 'What might people have to consider when making these decisions?',
        ideas: ['choosing a university', 'finding a job', 'starting a family', 'getting married', 'moving to another country'],
        stage1: 'Now, talk to each other about what people might have to consider when making these decisions. <em>(2 minutes)</em>',
        stage2: 'Now you have about a minute to decide in which situation it is most important to make the right decision. <em>(1 minute)</em>'
      },
      p4: {
        label: 'A', title: 'Making decisions',
        qs: [
          'Is it best for people to make decisions on their own or to ask others for advice? … (Why? / Why not?)',
          'Some people think it is best to plan their lives carefully; others prefer to make spontaneous decisions. What is your opinion? … (Why? / Why not?)',
          'Why do you think some people find it harder to make decisions than others?',
          'Do you think countries should work together to solve environmental problems? … (Why? / Why not?)',
          'How do you think young people can be helped to take on responsibilities?',
          'Do you think that people whose jobs involve making important decisions should be highly paid? … (Why? / Why not?)'
        ]
      }
    },
    {
      id: 't2', name: 'Test 2', label: 'B',
      p1: [
        'What free time activity do you most enjoy? … (Why?)',
        'What sort of work would you like to do in the future? … (Why?)',
        'Do you think you spend too much time working or studying? … (Why? / Why not?)',
        'Do you like using the internet to keep in touch with people?',
        'Have you celebrated anything recently? … (How?)',
        'If you could travel to one country in the world, where would you go? … (Why?)',
        'How important is it to you to spend time with your family? … (Why? / Why not?)',
        'Who do you think has had the greatest influence on your life? … (Why?)'
      ],
      p2: [
        {
          label: 'C', who: 'Candidate A', task: 'Task 1', theme: 'Attending special events',
          show: 'people attending special events',
          instruction: 'I’d like you to compare two of the pictures, and say what the people might find interesting about these events, and how difficult the events might be to organise. All right?',
          bullets: ['What might the people find interesting about these events?', 'How difficult might the events be to organise?'],
          followUp: '(Candidate B), which of these events do you think would attract the largest audience? … (Why?)',
          imgs: [
            { src: 'spk/c1.jpg', alt: 'A crowd with raised arms in front of an outdoor concert stage' },
            { src: 'spk/c2.jpg', alt: 'A packed open-air tennis stadium surrounded by mountains' },
            { src: 'spk/c3.jpg', alt: 'Models on a circular catwalk at a fashion show with a seated audience' }
          ]
        },
        {
          label: 'D', who: 'Candidate B', task: 'Task 2', theme: 'Different ways of learning',
          show: 'people learning in different ways',
          instruction: 'I’d like you to compare two of the pictures, and say how the students might react to these different ways of learning, and how effective these ways of learning might be. All right?',
          bullets: ['How might the students react to these different ways of learning?', 'How effective might these ways of learning be?'],
          followUp: '(Candidate A), which way of learning do you think will be the most memorable? … (Why?)',
          imgs: [
            { src: 'spk/d1.jpg', alt: 'A full tiered lecture theatre seen from the back row' },
            { src: 'spk/d2.jpg', alt: 'Children working at a long row of laptops in a classroom' },
            { src: 'spk/d3.jpg', alt: 'Children sitting outdoors around a kangaroo with a handler' }
          ]
        }
      ],
      p3: {
        label: 'B', title: 'Ways of communicating',
        lead: 'Here are some different ways in which people communicate and a question for you to discuss.',
        centre: 'What are the advantages and disadvantages of communicating in these different ways?',
        ideas: ['having a face-to-face meeting', 'giving a lecture', 'writing a letter', 'having a video conference', 'chatting online'],
        stage1: 'Now, talk to each other about the advantages and disadvantages of communicating in these different ways. <em>(2 minutes)</em>',
        stage2: 'Now you have about a minute to decide which two ways of communicating are the least effective. <em>(1 minute)</em>'
      },
      p4: {
        label: 'B', title: 'Ways of communicating',
        qs: [
          'Do you think it’s important to have good communication skills to do a job well? … (Why? / Why not?)',
          'Some people say that because of modern technology we are losing our communication skills. What’s your opinion? … (Why? / Why not?)',
          'Do you think people can be taught good communication skills or is it something we are born with? … (Why? / Why not?)',
          'How important do you think it is for families to find time to communicate with each other? … (Why? / Why not?)',
          'Do you think that all children should be taught at least one foreign language at school? … (Why? / Why not?)',
          'Do you think that it’s likely that one day there will be an international ‘world language’ that everyone speaks? … (Why? / Why not?)'
        ]
      }
    }
  ],

  /* ---------- the four parts: what they test, tips, chunks ---------- */
  parts: [
    {
      n: 1, name: 'Interview', time: '2 minutes', who: 'Interlocutor to each candidate in turn',
      what: 'General social and interactional language. The interlocutor asks for some information about the candidates, then widens the scope to leisure, studies, travel and daily life. Candidates are not invited to talk to each other here.',
      assesses: 'General social and interactional language; settling before the harder tasks.',
      tips: [
        'Answer promptly and fully, but do not dominate. Two or three sentences is the shape.',
        'Extend every answer with a reason or an example – a one-word answer wastes the question.',
        'Rehearsed speeches are easily spotted and often do not fit the question asked.',
        'Vary tense and structure here. It costs nothing and sets the examiner’s expectations for the rest of the test.',
        'A short pause to gather your thoughts is fine; a long one eats into your own speaking time.'
      ],
      chunks: [
        { h: 'Answering and extending', items: ['I suppose the main reason is…', 'What I’d say is…', 'To be honest, I’ve always…', 'The thing about … is that…'] },
        { h: 'Giving an example', items: ['For instance, just last week…', 'A good example of that would be…', 'Take … , for example.'] },
        { h: 'Hedging a general claim', items: ['It depends, really, but on the whole…', 'Broadly speaking, …', 'More often than not, …'] },
        { h: 'Thinking aloud', items: ['That’s something I’ve never really thought about, but…', 'On reflection, I’d say…', 'Let me think for a second.'] }
      ]
    },
    {
      n: 2, name: 'Long turn', time: '4 minutes', who: '1 minute each, then 30 seconds from the partner',
      what: 'Each candidate compares two of three photographs and answers a two-part question written above the pictures. The listening candidate then comments briefly on their partner’s pictures.',
      assesses: 'Producing an extended piece of discourse: comparing, speculating, organising ideas.',
      tips: [
        'Compare, do not describe. Candidates are never asked merely to describe the visuals.',
        'Only <strong>two</strong> of the three pictures – taking all three is the most common error in this part.',
        'Answer both parts of the question. Point out similarities and differences, then deal with the question with reference to both pictures.',
        'Speculate. <em>These people look like they’re on an expedition – it could be a personal challenge, or they might be colleagues</em> scores far above <em>this picture shows two people on an expedition</em>.',
        'Do not close with <em>That’s all!</em> Keep going until the interlocutor says <em>Thank you</em>.',
        'The 30-second turn answers the question asked about your partner’s pictures. It is not a second long turn.'
      ],
      chunks: [
        { h: 'Choosing and framing', items: ['I’d like to talk about the first and the third.', 'I’ll compare these two, because they strike me as the most different.'] },
        { h: 'Comparing', items: ['Whereas the first one shows … , in the second…', 'Both of these involve … , but…', 'The obvious difference between them is…', 'What they have in common is…', 'This one is far more … than the other.'] },
        { h: 'Speculating (the scoring language)', items: ['They might well be…', 'It could be that…', 'Judging by their faces, I’d say…', 'Presumably they’ve…', 'I imagine they’re…', 'It looks as though…', 'It’s hard to say for certain, but my guess is…', 'Either way, they must…'] },
        { h: 'Moving to the second bullet', items: ['As for how they might be feeling, …', 'Turning to the second question, …'] },
        { h: 'The 30-second response', items: ['I’d go along with that, although for me…', 'For me it would have to be … , because…', 'I’d add one thing to that: …'] }
      ]
    },
    {
      n: 3, name: 'Collaborative task', time: '4 minutes', who: 'Candidates together',
      what: 'A written prompt with five ideas around a central question. Two minutes discussing the ideas, then one minute negotiating towards a decision. 15 seconds to read the task first.',
      assesses: 'Engaging in discussion and working towards a negotiated decision.',
      tips: [
        'There is no requirement to talk about all five prompts. Several in depth beats all five superficially.',
        'Do not divide the prompts and take turns – the mark is for interaction.',
        'Invite your partner in without leaning on them to do the work: <em>What do you make of that one?</em>',
        'Simply agreeing, disagreeing or echoing your partner shows the examiner very little. Add something of your own each time.',
        'Use fillers to buy thinking time – <em>well, now, let me see</em> – but sparingly, or they limit your range.',
        'You are not penalised for failing to reach a decision, but you must try. There is no right answer.'
      ],
      chunks: [
        { h: 'Opening and choosing', items: ['Shall we start with this one?', 'Why don’t we look at … first?', 'Which one shall we take first?'] },
        { h: 'Inviting your partner', items: ['What do you make of this one?', 'Would you go along with that?', 'How do you feel about the … one?', 'Does that match your experience?'] },
        { h: 'Agreeing and building', items: ['That’s a fair point.', 'I’d second that.', 'Picking up on what you said, …', 'That ties in with what I was thinking about…'] },
        { h: 'Disagreeing politely', items: ['I see what you mean, but…', 'I’m not entirely convinced that…', 'I’d question whether…', 'Up to a point, though I’d say…'] },
        { h: 'Negotiating the decision', items: ['So where does that leave us?', 'Shall we settle on this one, then?', 'Can we agree that … matters most?', 'If we had to pick just one, I’d lean towards…'] }
      ]
    },
    {
      n: 4, name: 'Discussion', time: '5 minutes', who: 'Interlocutor-led, both candidates',
      what: 'Questions that broaden and deepen the Part 3 topic, often towards more abstract issues.',
      assesses: 'Exchanging information, expressing and justifying opinions, agreeing and disagreeing.',
      tips: [
        'Longer answers than Part 1: make a claim, give a reason, add an example.',
        'Listen to your partner and join in where it is appropriate – but do not interrupt before they have finished, and do not dominate.',
        'You are not assessed on your ideas. You are assessed on the language you produce while expressing them.',
        'Hedge rather than overstate. Absolute claims are hard to defend and invite a follow-up.',
        'The impression you leave at the end matters as much as the one you made at the start.'
      ],
      chunks: [
        { h: 'Stating a position', items: ['I’d argue that…', 'It seems to me that…', 'My own view is that…'] },
        { h: 'Justifying it', items: ['The reason I say that is…', 'What makes me think so is…', 'You only have to look at … to see that.'] },
        { h: 'Conceding ground', items: ['Admittedly, …', 'There’s something in that, but…', 'I’d accept that up to a point.'] },
        { h: 'Careful generalisation', items: ['By and large, …', 'On the whole, …', 'It rather depends on…', 'That tends to be the case where…'] },
        { h: 'Bringing your partner in', items: ['Do you see it that way too?', 'I wonder whether you’d agree.'] }
      ]
    }
  ],

  /* ---------- C1 assessment scales ---------- */
  criteria: [
    { k:'gr', name:'Grammatical Resource', by:'Assessor', bands: {
      5:'Maintains control of a wide range of grammatical forms.',
      3:'Shows a good degree of control of a range of simple and some complex grammatical forms.',
      1:'Shows a good degree of control of simple grammatical forms, and attempts some complex grammatical forms.' } },
    { k:'lr', name:'Lexical Resource', by:'Assessor', bands: {
      5:'Uses a wide range of appropriate vocabulary to give and exchange views on familiar and unfamiliar topics.',
      3:'Uses a range of appropriate vocabulary to give and exchange views on familiar and unfamiliar topics.',
      1:'Uses appropriate vocabulary to give and exchange views, but only when talking about familiar topics.' } },
    { k:'dm', name:'Discourse Management', by:'Assessor', bands: {
      5:'Produces extended stretches of language with ease and with very little hesitation. Contributions are relevant, coherent and varied. Uses a wide range of cohesive devices and discourse markers.',
      3:'Produces extended stretches of language with very little hesitation. Contributions are relevant and there is a clear organisation of ideas. Uses a range of cohesive devices and discourse markers.',
      1:'Produces extended stretches of language despite some hesitation. Contributions are relevant and there is very little repetition. Uses a range of cohesive devices.' } },
    { k:'pr', name:'Pronunciation', by:'Assessor', bands: {
      5:'Is intelligible. Phonological features are used effectively to convey and enhance meaning.',
      3:'Is intelligible. Intonation is appropriate. Sentence and word stress is accurately placed. Individual sounds are articulated clearly.',
      1:'Is intelligible. Intonation is generally appropriate. Sentence and word stress is generally accurately placed. Individual sounds are generally articulated clearly.' } },
    { k:'ic', name:'Interactive Communication', by:'Assessor', bands: {
      5:'Interacts with ease, linking contributions to those of other speakers. Widens the scope of the interaction and negotiates towards an outcome.',
      3:'Initiates and responds appropriately, linking contributions to those of other speakers. Maintains and develops the interaction and negotiates towards an outcome.',
      1:'Initiates and responds appropriately. Maintains and develops the interaction and negotiates towards an outcome with very little support.' } },
    { k:'ga', name:'Global Achievement', by:'Interlocutor', bands: {
      5:'Handles communication on a wide range of topics, including unfamiliar and abstract ones, with very little hesitation. Uses accurate and appropriate linguistic resources to express complex ideas and concepts and produce extended discourse that is coherent and easy to follow.',
      3:'Handles communication on a range of familiar and unfamiliar topics, with very little hesitation. Uses accurate and appropriate linguistic resources to express ideas and produce extended discourse that is generally coherent.',
      1:'Handles communication on familiar topics, despite some hesitation. Organises extended discourse but occasionally produces utterances that lack coherence, and some inaccuracies and inappropriate usage occur.' } }
  ],
  bandGaps: { 4:'Performance shares features of Bands 3 and 5.', 2:'Performance shares features of Bands 1 and 3.', 0:'Performance below Band 1.' }
};
