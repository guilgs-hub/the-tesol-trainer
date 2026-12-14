/* CAE Prep · Module 2 · Sessions 03–04 — Getting the Message Over */

const LESSON = {
  id: 'cae-m02-s0304',
  title: 'Getting the Message Over',
  series: 'CAE Prep · Module 2 · Sessions 03–04',
  papers: ['Speaking Parts 3–4', 'Use of English — lexis'],
  types: ['Speaking', 'Vocabulary'],
  length: '90 minutes',
  blurb: 'The language of talking about talking: six phrasal verbs of communication, eight fixed expressions, and the <em>talk / speak / say</em> family. Two extended speaking tasks at the end push the whole set into use.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Resisting language change', skill: 'Speaking',
      instr: 'Pick up where the last session finished.',
      prompts: [
        { q: 'Do you think people should resist language change? Is it generally better or worse to change?' },
        { q: 'Think about things which have affected your language:', sub: ['words and expressions from other languages', "slang and 'teen speak'", 'text language'] }
      ],
      note: 'Short and brisk — five minutes. The weight of this lesson is in Activities 5 and 6, and learners need the lexis from 2–4 before they can do those well.'
    },

    {
      n: 2, type: 'rephrase', title: 'Phrasal verbs of communication', skill: 'Vocabulary',
      instr: 'Rephrase each sentence by saying the phrasal verb in italics another way. There is no single right wording — press Check, then compare yours with the model and the meaning.',
      items: [
        { s: "I dropped hints that she should go, but I obviously hadn't <i>got my message over</i>.", pv: true,
          model: "but I obviously hadn't communicated my message effectively", m: '<strong>get (a message) over</strong> — communicate something successfully, so that it is understood.' },
        { s: "It's quite hard to <i>get through to</i> my uncle at times.", pv: true,
          model: "It's quite hard to make my uncle understand at times", m: '<strong>get through to (someone)</strong> — make someone understand your point of view.' },
        { s: "There are some subjects I try not to <i>bring up</i> very often.", pv: true,
          model: 'There are some subjects I try not to mention very often', m: '<strong>bring up (a topic)</strong> — start talking about a subject.' },
        { s: "When I'm chatting to my friends, the same topics <i>crop up</i> again and again.", pv: true,
          model: 'the same topics appear / arise again and again', m: '<strong>crop up</strong> — appear or happen unexpectedly.' },
        { s: 'I finally managed to <i>talk</i> my son <i>out of</i> playing rugby.', pv: true,
          model: 'I finally managed to persuade my son not to play rugby', m: '<strong>talk (someone) out of (doing something)</strong> — persuade someone not to do something.' },
        { s: 'I encourage my children to <i>talk over</i> potential issues before they become a problem.', pv: true,
          model: 'I encourage my children to discuss potential issues before they become a problem', m: '<strong>talk over (something)</strong> — discuss something thoroughly.' }
      ]
    },

    {
      n: 3, type: 'match', title: 'Make the sentences', skill: 'Vocabulary',
      instr: 'Match each beginning (1–8) with its ending (a–h).',
      options: [
        { k: 'a', h: 'so try not to get offended by him.' },
        { k: 'b', h: "we won't be able to hear a word." },
        { k: 'c', h: 'because you know my opinion already.' },
        { k: 'd', h: 'but he looks just like him.' },
        { k: 'e', h: "but I'm going to give up sugar." },
        { k: 'f', h: 'of her client.' },
        { k: 'g', h: 'but she likes the sound of her own voice.' },
        { k: 'h', h: "I'm not coming with you!" }
      ],
      stems: [
        'Unless you <i>speak up</i>,',
        "It's <i>easier said than done</i>",
        "If you're going to <i>talk business</i> all night,",
        "I'm not going to <i>say a word</i>",
        'Andrew always <i>speaks his mind</i>',
        "She doesn't always <i>know what she's talking about</i>",
        "I can't <i>say for certain</i> that it's Jane's husband",
        "She's here to <i>speak on behalf</i>"
      ],
      answers: ['b', 'e', 'h', 'c', 'a', 'g', 'd', 'f'],
      meanings: [
        '<strong>speak up</strong> — speak louder.',
        '<strong>easier said than done</strong> — it sounds simple but it is difficult to do.',
        '<strong>talk business</strong> — discuss work or business matters.',
        '<strong>not say a word</strong> — not speak at all about something.',
        "<strong>speak one's mind</strong> — say exactly what you think, even if it offends.",
        '<strong>not know what one is talking about</strong> — speak without being informed.',
        '<strong>say for certain</strong> — state something as a definite fact.',
        '<strong>speak on behalf of</strong> — represent and express the views of someone else.'
      ]
    },

    {
      n: 4, type: 'gapfill', title: 'talk, speak or say?', skill: 'Vocabulary',
      instr: 'Complete each sentence with <strong>talk</strong>, <strong>speak</strong> or <strong>say</strong> in the correct form. Watch the form as well as the word — three of these need an <em>-ing</em>.',
      hint: 'talk / speak / say',
      items: [
        { s: "She's half an hour late again, needless to ___.", a: 'say', m: '<strong>needless to say</strong> — obviously; as everyone already knows.' },
        { s: "I'm afraid I'm still not on ___ terms with Clarissa after our row.", a: 'speaking', m: '<strong>on speaking terms</strong> — willing to talk to someone after a disagreement.' },
        { s: "Sorry I'm late. I've been trying to ___ some sense into my son.", a: 'talk', m: '<strong>talk sense into someone</strong> — persuade them to act more sensibly.' },
        { s: "He hasn't done his homework and is ___ nonsense again.", a: 'talking', m: '<strong>talk nonsense</strong> — say things that are untrue or make no sense.' },
        { s: 'Bad? You can ___ that again! It was terrible!', a: 'say', m: '<strong>You can say that again!</strong> — used to agree strongly with what has just been said.' },
        { s: 'Tim was ___ very highly of you yesterday.', a: 'speaking', m: '<strong>speak highly of someone</strong> — praise them.' },
        { s: "I'm useless at making small ___ to people I'll never see again.", a: 'talk', m: '<strong>small talk</strong> — polite conversation about unimportant things.' },
        { s: "It goes without ___ that I'll do anything I can to help.", a: 'saying', m: '<strong>it goes without saying</strong> — it is obvious.' }
      ]
    },

    {
      n: 5, type: 'discuss', title: 'What would you say if…?', skill: 'Speaking task 1',
      instr: 'Discuss these situations with a partner or in a small group. In each case, say <strong>what</strong> you would say and <strong>how</strong> you would say it. Use at least three expressions from Activities 2–4.',
      prompts: [
        { q: 'A friend keeps cancelling plans at the last minute. What would you say?' },
        { q: 'A colleague often interrupts you in meetings. How would you get your message over?' },
        { q: 'Your younger sibling is about to make a bad decision. How would you talk them out of it?' },
        { q: 'Someone at a party is talking nonsense about a topic you know well. How would you respond?' },
        { q: 'A friend brings up a very awkward topic in front of other people. How would you handle it?' }
      ],
      note: 'Keep a tally on the board of the target expressions as they come out. Learners who reach for <em>say</em> where the collocation wants <em>talk</em> or <em>speak</em> should hear it back immediately — that error fossilises fast.'
    },

    {
      n: 6, type: 'discuss', title: 'Agree or disagree — and explain', skill: 'Speaking task 2',
      instr: 'In pairs or small groups: decide whether you agree or disagree with each statement, explain your position, and work in at least two phrasal verbs and two <em>talk / speak / say</em> expressions. Ask follow-up questions to keep it going.',
      prompts: [
        { q: 'People speak their mind too often these days — it causes more problems than it solves.' },
        { q: 'It’s rude to bring up sensitive topics at family dinners.' },
        { q: 'Most people don’t get their message over on social media — it’s just noise.' },
        { q: 'It’s always better to talk over problems than to keep them to yourself.' },
        { q: 'Politicians rarely speak on behalf of the people they represent.' },
        { q: 'Slang and ‘teen speak’ make a language richer, not poorer.' },
        { q: 'It’s better to avoid saying anything than to risk offending someone.' },
        { q: 'Important social changes happen faster when people speak up in public.' }
      ],
      note: 'This is Speaking Part 4 in all but name: abstract statements, opinions to justify, a partner to respond to. Mark it that way — claim, reason, example — and point out that hedging (<em>by and large, it rather depends on</em>) is what separates a 3 from a 5 on Discourse Management.'
    }
  ],

  target: [
    { item: 'get (a message) over', note: 'communicate something successfully, so it is understood' },
    { item: 'get through to someone', note: 'make someone understand your point of view' },
    { item: 'bring up a topic', note: 'start talking about a subject' },
    { item: 'crop up', note: 'appear or happen unexpectedly' },
    { item: 'talk someone out of something', note: 'persuade them not to do it' },
    { item: 'talk something over', note: 'discuss it thoroughly' },
    { item: 'speak up', note: 'speak louder' },
    { item: 'easier said than done', note: 'it sounds simple but it is difficult' },
    { item: 'talk business', note: 'discuss work matters' },
    { item: 'not say a word', note: 'not speak at all about something' },
    { item: "speak one's mind", note: 'say exactly what you think, even if it offends' },
    { item: 'not know what one is talking about', note: 'speak without being informed' },
    { item: 'say for certain', note: 'state something as a definite fact' },
    { item: 'speak on behalf of', note: "represent and express someone else's views" },
    { item: 'needless to say', note: 'obviously; as everyone already knows' },
    { item: 'on speaking terms', note: 'willing to talk to someone after a disagreement' },
    { item: 'talk sense into someone', note: 'persuade them to act more sensibly' },
    { item: 'talk nonsense', note: 'say things that are untrue or make no sense' },
    { item: 'You can say that again!', note: 'used to agree strongly' },
    { item: 'speak highly of someone', note: 'praise them' },
    { item: 'small talk', note: 'polite conversation about unimportant things' },
    { item: 'it goes without saying', note: 'it is obvious' }
  ]
};
