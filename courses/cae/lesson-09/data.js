/* CAE Prep · Module 2 · Sessions 11–12 – Treasure Caves */

const LESSON = {
  id: 'cae-m02-s1112',
  title: 'Treasure Caves',
  series: 'CAE Prep · Module 2 · Sessions 11–12',
  papers: ['Writing Part 2', 'Reading & Use of English Part 8', 'Speaking'],
  types: ['Vocabulary', 'Reading', 'Writing', 'Speaking'],
  length: '2 × 90 minutes',
  blurb: 'Two sessions on caves and the cost of visiting them. The first takes a flat holiday letter and upgrades it word by word, which is exactly what the Writing paper rewards. The second is a full Part 8 multiple matching on tourism underground, with the lexis the article runs on.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Underground', skill: 'Speaking',
      instr: 'In pairs. Five or six minutes on part A, then two on part B.',
      prompts: [
        { q: 'A. Discuss:',
          sub: ['Have you ever visited a cave or any natural underground site? What was it like?',
                'Should tourism be allowed in delicate natural environments like caves or glaciers? Why or why not?',
                'How do you feel about extreme nature-based activities, like trekking, caving, or hiking in remote areas?',
                'What are some things tourists should never do when visiting protected natural sites?',
                'What makes a travel experience truly memorable – the place, the people, or something unexpected?'] },
        { q: 'B. Mammoth Cave National Park is a tourist attraction in Kentucky, in the US.',
          sub: ['How do you think it got its name?',
                'What do you think you can do there?',
                'Do you think you would enjoy visiting? Why, or why not?'] }
      ],
      note: 'Do not correct the guesses in part B. They are checked against the letter in Activity 2, and the checking is the point.'
    },

    {
      n: 2, type: 'text', title: "Beth's letter", skill: 'Reading',
      instr: 'Read it once for the information. Use it to update your answers to part B above. The pairs of words are for the next activity.',
      heading: 'A LETTER FROM KENTUCKY',
      html: `<p>Dear Gill,</p>
<p>We are having a <b>(1) splendid / great</b> time on our tour of the States and are seeing some really <b>(2) interesting / memorable</b> things! Yesterday, we arrived at Mammoth Cave which is the longest known cave system in the world, with over 397 miles of passages.</p>
<p>We went down into the cave with a guide. Apparently nearly 400,000 people visit the caves each year, so they organize a range of tours depending on what you want – there's even a wheelchair accessible route. We chose a medium level of difficulty and the gigantic geological formations we saw were truly <b>(3) amazing / awesome</b>.</p>
<p>I was <b>(4) staggered / surprised</b> to learn that the caves have been a tourist attraction for over 200 years! Before that, they were mined for minerals, first by Native Americans and then, for a short time, by enslaved workers. There is also an exhibition in the Visitor's Center which explains how the caves were formed – much to my surprise, this actually turned out to be <b>(5) interesting / riveting</b> and we were there for a couple of hours.</p>
<p>Mammoth Cave is part of a National Park, and the scenery is <b>(6) beautiful / sublime</b>, so we've decided to camp here for a couple of days to do some activities. Someone we met at the campsite has just been out horse-riding and said it was <b>(7) exciting / exhilarating</b>. There's also hiking, cycling and fishing. This is such a <b>(8) fabulous / nice</b> place.</p>
<p>Hope you are well. Will write again soon. Love to all,<br>Beth</p>`,
      question: 'How long have the caves been a tourist attraction?',
      answer: '200 years',
      accept: ['200 years', 'over 200 years', '200', 'more than 200 years', 'two hundred years'],
      explain: 'Over <strong>200 years</strong>. Before that they were mined for minerals, first by Native Americans and then by enslaved workers – a detail the article in Activity 8 comes back to.'
    },

    {
      n: 3, type: 'gapfill', title: 'The better word', skill: 'Writing Part 2',
      instr: 'Writing a letter or email is one possible task on the C1 Advanced Writing paper, and a range of interesting language raises the band. Choose the stronger word from each pair and type it in.',
      hint: 'The stronger word is almost always the more specific one. Ask what each adds that <em>nice</em> or <em>interesting</em> does not.',
      items: [
        { s: '1. We are having a ___ time on our tour of the States. (splendid / great)', a: 'splendid',
          m: '<strong>splendid</strong> – <em>great</em> is the default. <em>Splendid</em> is specific, slightly formal, and carries real enthusiasm.' },
        { s: '2. We are seeing some really ___ things. (interesting / memorable)', a: 'memorable',
          m: '<strong>memorable</strong> – it says the thing will stay with her. <em>Interesting</em> says almost nothing.' },
        { s: '3. The gigantic geological formations we saw were truly ___. (amazing / awesome)', a: 'awesome',
          m: '<strong>awesome</strong> – used here in its literal sense: inspiring awe, even a little fear. That is why it suits a cave and not a sandwich.' },
        { s: '4. I was ___ to learn that the caves have been a tourist attraction for over 200 years. (staggered / surprised)', a: 'staggered',
          m: '<strong>staggered</strong> – a much stronger degree of surprise. It collocates with <em>to learn</em> and <em>to discover</em>.' },
        { s: '5. Much to my surprise, this actually turned out to be ___. (interesting / riveting)', a: 'riveting',
          m: '<strong>riveting</strong> – so interesting that it holds you in place. It explains the two hours; <em>interesting</em> would not.' },
        { s: '6. Mammoth Cave is part of a National Park, and the scenery is ___. (beautiful / sublime)', a: 'sublime',
          m: '<strong>sublime</strong> – the adjective for landscape, music, writing and art on a scale that overwhelms.' },
        { s: '7. Someone had just been out horse-riding and said it was ___. (exciting / exhilarating)', a: 'exhilarating',
          m: '<strong>exhilarating</strong> – intense happiness and excitement together. Note the spelling and the stress: ex-HIL-a-rating.' },
        { s: '8. This is such a ___ place. (fabulous / nice)', a: 'fabulous',
          m: '<strong>fabulous</strong> – <em>nice</em> is the weakest adjective in the language and examiners notice it.' }
      ]
    },

    {
      n: 4, type: 'vocab', title: 'The adjectives, pinned down (A)', skill: 'Vocabulary',
      instr: 'Four of them. match each adjective from the letter to its meaning.',
      defs: [
        'Of a landscape, a piece of music or art: beautiful on an overwhelming scale.',
        'Very shocked or surprised.',
        'Combining intense happiness and excitement.',
        'Extremely interesting, holding your attention completely.'
      ],
      items: [
        { word: 'exhilarating', pos: '(adj)', key: 'c', ipa: '/ɪɡˈzɪləreɪtɪŋ/', phon: 'ig-ZIL-uh-ray-ting', example: 'The ride down was exhilarating.' },
        { word: 'riveting', pos: '(adj)', key: 'd', ipa: '/ˈrɪvɪtɪŋ/', phon: 'RIV-i-ting', example: 'The exhibition turned out to be riveting.' },
        { word: 'staggered', pos: '(adj)', key: 'b', ipa: '/ˈstæɡəd/', phon: 'STAG-uhd', example: 'I was staggered to learn how old it was.' },
        { word: 'sublime', pos: '(adj)', key: 'a', ipa: '/səˈblaɪm/', phon: 'suh-BLIME', example: 'The scenery is sublime. Also: sublime faith, a sublime idea.' }
      ]
    },
    {
      n: 5, type: 'vocab', title: 'The adjectives, pinned down (B)', skill: 'Vocabulary',
      instr: 'Four of them. match each adjective from the letter to its meaning.',
      defs: [
        'Very good indeed, with some formality to it.',
        'Very good indeed, with none.',
        'Inspiring wonder, or even a little fear.',
        'Worth remembering; it stays with you.'
      ],
      items: [
        { word: 'memorable', pos: '(adj)', key: 'd', ipa: '/ˈmemərəbl/', phon: 'MEM-uh-ruh-bl', example: 'A memorable view, a memorable opportunity.' },
        { word: 'awesome', pos: '(adj)', key: 'c', ipa: '/ˈɔːsəm/', phon: 'AW-suhm', example: 'An awesome moment, an amazing performance.' },
        { word: 'splendid', pos: '(adj)', key: 'a', ipa: '/ˈsplendɪd/', phon: 'SPLEN-did', example: 'We had a splendid time.' },
        { word: 'fabulous', pos: '(adj)', key: 'b', ipa: '/ˈfæbjələs/', phon: 'FAB-yuh-luhs', example: 'Such a fabulous place.' }
      ]
    },

    {
      n: 6, type: 'gapfill', title: 'Six verbs', skill: 'Vocabulary',
      instr: 'Put the verb in brackets into the right form for the sentence.',
      hint: 'Groups 1 and 2 share a pattern each. Group 1 all end in <em>-ate</em>; Group 2 are all two syllables with the stress on the second.',
      items: [
        { s: 'The number of tourists ___ since the introduction of direct flights to the area. (accelerate)', a: 'has accelerated',
          m: '<strong>has accelerated</strong> – present perfect after <em>since</em>. Meaning: to increase in speed or rate.' },
        { s: 'The condition of the campsite ___ if too many visitors use the facilities. (deteriorate)', a: 'will deteriorate',
          m: '<strong>will deteriorate</strong> – first conditional. Meaning: to become worse.' },
        { s: 'The new law ___ that all visitors to the cave wear safety helmets. (mandate)', a: 'mandates',
          m: '<strong>mandates</strong> – present simple, third person. Meaning: to officially require or order something.' },
        { s: 'A few years ago the facilities ___ areas for tents and a toilet block, but showers have since been added. (comprise)', a: 'comprised',
          m: '<strong>comprised</strong> – past simple. Meaning: to consist of, to be made up of. Never <em>comprised of</em>.' },
        { s: 'We need to ___ a way to attach our tent rope to this tree. (devise)', a: 'devise',
          m: '<strong>devise</strong> – bare infinitive after <em>need to</em>. Meaning: to plan or invent something.' },
        { s: 'I ___ so much already during this road trip. (mature)', a: 'have matured',
          m: '<strong>have matured</strong> – present perfect with <em>already</em>. Meaning: to become more developed mentally and emotionally.' }
      ]
    },

    {
      n: 7, type: 'match', title: 'Six more verbs', skill: 'Vocabulary',
      instr: 'Match each sentence (1–6) with the meaning of the verb in it (a–f).',
      options: [
        { k: 'a', h: 'admired, appreciated and enjoyed' },
        { k: 'b', h: 'became the beginning of something' },
        { k: 'c', h: 'got great pleasure from a situation' },
        { k: 'd', h: 'hiked through the countryside, properly equipped' },
        { k: 'e', h: 'touched and damaged something you should not be involved with' },
        { k: 'f', h: 'was very impressed' }
      ],
      stems: [
        'We just sat and <i>marvelled at</i> the beautiful scenery all around us.',
        'I stayed in the hot shower for thirty minutes and <i>revelled in</i> the feeling of being clean.',
        'If you <i>tampered with</i> anything in the cave, you could get into a lot of trouble.',
        'That experience <i>sparked</i> a lifelong interest in horses for me.',
        'On the third day we <i>trekked</i> over the mountain to a lake and went swimming.',
        'I was totally <i>wowed</i> by the excellent film we saw in the visitor’s center.'
      ],
      answers: ['a', 'c', 'e', 'b', 'd', 'f'],
      meanings: [
        '<strong>marvel at</strong> \u2013 to admire and enjoy something impressive. Always with <em>at</em>.',
        '<strong>revel in</strong> \u2013 to take great pleasure in a situation or feeling. Always with <em>in</em>.',
        '<strong>tamper with</strong> \u2013 to touch and damage something you have no business touching. Always with <em>with</em>.',
        '<strong>spark</strong> \u2013 to be the beginning of something larger: an interest, a debate, a movement.',
        '<strong>trek</strong> \u2013 to walk a long way through rough country, properly equipped.',
        '<strong>wow</strong> \u2013 to impress somebody greatly. Informal, and usually passive: <em>be wowed by</em>.'
      ],
      note: 'Then ask what the three items in each half have in common. Group 3 – marvel, revel, tamper – all take a dependent preposition. Group 4 – spark, trek, wow – are all one syllable.'
    },

    {
      n: 8, type: 'gapfill', title: 'Practice', skill: 'Vocabulary',
      instr: 'Complete the sentences with the most suitable word from this lesson.',
      items: [
        { s: 'The landscape in this region is absolutely ___; I have rarely seen anything so breathtaking.', a: 'sublime',
          m: '<strong>sublime</strong> – the landscape adjective. <em>Breathtaking</em> in the second half is the clue.' },
        { s: 'Visitors are strongly encouraged to ___ the peaceful atmosphere of the caves without using their phones.', a: 'revel in',
          m: '<strong>revel in</strong> – or <em>marvel at</em>. Both fit; both need their preposition.' },
        { s: 'The organization is trying to ___ new ways to limit the environmental damage caused by tourism.', a: 'devise',
          m: '<strong>devise</strong> – to plan or invent. <em>Devise a way / a method / a plan</em>.' },
        { s: 'I was ___ to learn how ancient civilizations used this place for rituals.', a: 'staggered',
          m: '<strong>staggered</strong> – the same collocation as in the letter: <em>staggered to learn</em>.' },
        { s: 'The guided tours usually ___ a short hike, a museum visit, and a local food tasting.', a: 'comprise',
          m: '<strong>comprise</strong> – to be made up of. Present simple with <em>usually</em>.' }
      ]
    },

    {
      n: 9, type: 'text', title: 'Treasure Caves', skill: 'Reading & Use of English Part 8',
      instr: 'Paper 1 ends with Part 8, a multiple matching task: ten questions against four to six short sections. Read the whole article once before you look at the questions.',
      heading: 'TREASURE CAVES',
      html: `<p>The universal desire to explore caves is understandable given the wonders they contain. But tourism raises a range of issues for this type of attraction.</p>
<p><b>A</b> &nbsp; Mammoth Cave is one of the most impressive underground systems in the US. Prehistoric Native Americans visited here to extract minerals, leaving behind art, artifacts and deliberate burials. Later European explorers encountered these human remains and, as Mammoth Cave became one of the earliest tourist destinations in North America, these attracted a lot of attention. Skeletons and mummies were displayed within the cave or the museum or sold to traveling exhibitions or museums for study. Towards the end of the 20th century, native peoples expressed outrage about the disrespectful way these remains had been treated, especially when compared to the remains of white people. A law was passed in 1990 which mandated that all prehistoric and historic human remains had to be treated with dignity and respect. Human remains are no longer on display at Mammoth Cave and museum staff are partnering with local tribes to devise other ways to educate and inform visitors.</p>
<p><b>B</b> &nbsp; The island of Lanzarote offers many natural wonders, one being Los Jameos del Agua, although, to be fair, this venue is not 100% natural. A jameo is a type of cave formed when the roof of a volcanic lava tube collapses. In 1966, artist César Manrique began what might be called a visionary environmental intervention, and adapted a large jameo into areas that accommodate a restaurant, a café, an auditorium with excellent acoustics and several natural pools. The attraction opened in 1977, just as mass tourism was accelerating here. Visitors are invited to enjoy the juxtaposition of nature and culture. Reviews have been mixed – the experience has wowed some tourists while leaving others a bit bemused by the entrance fee. Los Jameos is also home to an endangered species of tiny white lobster, blind after generations living in the dark. To protect it, no swimming is allowed, and it is also forbidden to throw metal coins into the water.</p>
<p><b>C</b> &nbsp; The iconic cave paintings created 36,000 years ago by early humans at Altamira in northern Spain feature animal figures and human hands. Their discovery in 1868 sparked a huge debate about the origins and antiquity of such works. Unsurprisingly, sightseers flocked to visit, but in the 1970s, experts were dismayed to discover that the paintings were deteriorating because of moisture from the breath of so many visitors. Altamira closed completely in 1977 and when it reopened in 1982, offered such restricted access that there was a three-year waiting list to visit. The caves had to close once again in 2002 due to the presence of green mould. An innovative solution was completed in 2001 – this was a visitors' center offering a complete replica of the cave and its artworks, including some which had not originally been accessible to visitors. Further replicas have opened elsewhere in Spain and in Germany and Japan. The original cave remains closed, and the paintings are once again stable.</p>
<p><b>D</b> &nbsp; Caves don't have to be made of rock – Iceland's Glacial Caves offer visitors a unique and spectacular frozen adventure. Obviously, these attractions are only available to visit during the colder months, and as they are actually part of a moving glacier, their sizes and forms are dynamic and change from year to year. Visitors should be prepared to trek quite a long way to access a glacial cave, and must be warmly dressed, properly equipped and led by a guide. Although access may be complicated, the colors, and even sounds, produced by the ice are unforgettable. There's a certain irony involved though. Tourist numbers in Iceland have soared since 2010, but the island is really only accessible by plane. This means that traveling to revel in its attractions also contributes to global warming, ultimately destroying these sublime features of the landscape, which have been thousands of years in the making. Is this a case of enjoy it now, so nobody else can?</p>
<p><b>E</b> &nbsp; Many Kiwis have fond childhood memories of visiting the caves at Waitomo, in New Zealand, and marvelling at the resident glowworms, which live on the roof of one of the caves, their tiny lights reflected in the water of the underground river that passes through the cavern. These little insects and their habitat feature in a Māori origin myth and comprise a precious taonga, or treasure, for the country. Visitors must observe a strict rule of silence when viewing the glowworms, as they are highly sensitive to noise. They are also dependent on a complex environmental chain for their food, feeding on insects which in turn feed on organic matter in the water. The custodians of Waitomo must therefore ensure the health of the above-ground portion of the stream that serves the cavern by planting trees and fencing the area to keep livestock out. No one wants a repeat of the massive die-off of the 1970s, which resulted in a huge loss of income for the caves.</p>
<p class="src">Sources: nps.gov, cactlanzarote.com, icelandtravelguide.is</p>`,
      question: 'Which of the five places is not entirely natural?',
      answer: 'Los Jameos del Agua',
      accept: ['los jameos del agua', 'los jameos', 'lanzarote', 'b', 'jameos'],
      explain: 'Section <strong>B</strong>, Los Jameos del Agua on Lanzarote, which César Manrique adapted into a restaurant, café, auditorium and pools – what the writer calls a visionary environmental intervention.'
    },

    {
      n: 10, type: 'gapfill', title: 'Multiple matching', skill: 'Reading & Use of English Part 8',
      instr: 'For questions 1 to 10, choose from sections A to E. Each section can be chosen more than once. Type a single letter.',
      hint: 'Match on meaning, not on repeated words. Two questions point at the same section more than once.',
      items: [
        { s: '1. Which section describes a constantly evolving landscape?', a: 'D',
          m: '<strong>D</strong> – the glacial caves are part of a moving glacier, so "their sizes and forms are dynamic and change from year to year".' },
        { s: '2. Which section describes the unethical treatment of one group of people?', a: 'A',
          m: '<strong>A</strong> – native peoples "expressed outrage about the disrespectful way these remains had been treated".' },
        { s: '3. Which section explains how an invaluable ancient treasure was nearly lost forever?', a: 'C',
          m: '<strong>C</strong> – the Altamira paintings were deteriorating from visitors’ breath; the original cave remains closed and the paintings are stable again.' },
        { s: '4. Which section explains how one attraction nearly experienced financial ruin?', a: 'E',
          m: '<strong>E</strong> – the die-off of the 1970s "resulted in a huge loss of income for the caves".' },
        { s: '5. Which section indicates that some visitors may be disappointed by the facilities on offer?', a: 'B',
          m: '<strong>B</strong> – "Reviews have been mixed", leaving some "a bit bemused by the entrance fee".' },
        { s: '6. Which section makes a case for limiting tourist numbers?', a: 'D',
          m: '<strong>D</strong> – the irony that flying in to see the ice helps destroy it: "enjoy it now, so nobody else can?" Most learners pick C here, because C describes closing a site. But C reports what was done; D is the one that argues.' },
        { s: '7. Which section refers to a major historical controversy?', a: 'C',
          m: '<strong>C</strong> – the 1868 discovery "sparked a huge debate about the origins and antiquity of such works".' },
        { s: '8. Which section refers to an ongoing productive collaboration?', a: 'A',
          m: '<strong>A</strong> – "museum staff are partnering with local tribes". Note the present continuous: ongoing.' },
        { s: '9. Which section states that the attraction is much beloved?', a: 'E',
          m: '<strong>E</strong> – "Many Kiwis have fond childhood memories of visiting".' },
        { s: '10. Which section suggests how the extensive alteration of a natural feature can be understood?', a: 'B',
          m: '<strong>B</strong> – "what might be called a visionary environmental intervention" is the writer offering a way to read the alteration.' }
      ]
    },

    {
      n: 11, type: 'rephrase', title: 'Five phrases from the article', skill: 'Vocabulary',
      instr: 'Explain what each phrase in bold means. There is no single right wording – press Check, then compare.',
      items: [
        { s: 'Native peoples <b>expressed outrage</b> about the way the remains had been treated.',
          model: 'showed their extreme anger and shock publicly',
          m: '<strong>express outrage</strong> – outrage is anger plus moral shock. The verb is formal; you express it, you do not feel it quietly.' },
        { s: 'The experience has wowed some tourists while leaving others a bit <b>bemused</b> by the entrance fee.',
          model: 'confused, puzzled, slightly bewildered',
          m: '<strong>bemused</strong> – confused, not amused. English speakers mix it with <em>amused</em> constantly; the exam does not.' },
        { s: 'Unsurprisingly, sightseers <b>flocked to</b> visit.',
          model: 'came in very large numbers',
          m: '<strong>flock to</strong> – from birds. It carries the sense of crowding, all at once and all in the same direction.' },
        { s: 'Traveling to <b>revel in</b> its attractions also contributes to global warming.',
          model: 'to take great pleasure and delight in them',
          m: '<strong>revel in</strong> – strong, and always with <em>in</em>. You revel in a feeling or a situation, not in an object.' },
        { s: 'No one wants a repeat of the massive <b>die-off</b> of the 1970s.',
          model: 'a sudden large-scale death of a population of animals or plants',
          m: '<strong>a die-off</strong> – a noun made from a phrasal verb. Used of populations, never of one creature.' }
      ]
    },

    {
      n: 12, type: 'discuss', title: 'Closing', skill: 'Speaking Parts 3–4',
      instr: 'In pairs or threes. Ten minutes.',
      prompts: [
        { q: 'How should natural or cultural sites be protected from mass tourism?',
          sub: ['limiting visitor numbers', 'building a replica, as Altamira did', 'raising the price', 'closing the site completely', 'leaving it to the local community to decide'] },
        { q: 'What role should local communities and Indigenous peoples have in deciding how a site is run?' },
        { q: 'Section D asks whether this is a case of "enjoy it now, so nobody else can". Is it?' },
        { q: 'Which items from this lesson do you think will be most useful to you? Why?' }
      ],
      note: 'The ranking prompt is the Part 3 shape. Push them to disagree with the replica option – it is the one that splits a class, and it needs the lesson’s lexis to argue either way.'
    }
  ],

  target: [
    { item: 'sublime', note: 'of landscape, music, writing, art – overwhelming beauty' },
    { item: 'riveting', note: 'so interesting it holds you in place' },
    { item: 'staggered to learn', note: 'the collocation, not just the adjective' },
    { item: 'exhilarating', note: 'happiness and excitement together; stress on the second syllable' },
    { item: 'memorable', note: 'a memorable view, a memorable opportunity' },
    { item: 'accelerate', note: 'of a rate or a number, not only of a vehicle' },
    { item: 'deteriorate', note: 'to become worse, gradually' },
    { item: 'mandate', note: 'to require officially – the verb a law takes' },
    { item: 'comprise', note: 'to be made up of – never <em>comprised of</em>' },
    { item: 'devise', note: 'devise a way, a method, a plan' },
    { item: 'marvel at / revel in / tamper with', note: 'three verbs that cannot appear without their preposition' },
    { item: 'flock to', note: 'come in large numbers, all at once' },
    { item: 'bemused', note: 'confused, not amused' },
    { item: 'a die-off', note: 'a noun from a phrasal verb, used of populations' }
  ]
};
