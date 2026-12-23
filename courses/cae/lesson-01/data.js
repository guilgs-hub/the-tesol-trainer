/* CAE Prep · Module 2 · Sessions 01–02 – You've Been Verbed! */

const LESSON = {
  id: 'cae-m02-s0102',
  title: "You've Been Verbed!",
  series: 'CAE Prep · Module 2 · Sessions 01–02',
  papers: ['Reading & Use of English Part 7'],
  types: ['Speaking', 'Vocabulary', 'Reading'],
  length: '90 minutes',
  blurb: 'Language change, and the habit English has of turning nouns into verbs. Builds from a photo-led warm-up on non-verbal communication, through ten items of topic vocabulary, to a full Part 7 gapped text and a closing discussion.',

  activities: [
    {
      n: 1, type: 'discuss', title: 'Communicating without words', skill: 'Speaking',
      instr: 'Look at the photographs and answer the questions.',
      photos: [
        { src: 'img/p1.jpg', alt: 'A woman in a gold satin dress sitting in the open door of a white luxury car' },
        { src: 'img/p2.jpg', alt: 'A woman in a black corset dress with spiked hair and a chain necklace, hands on hips' },
        { src: 'img/p3.jpg', alt: 'A young man in a feathered headdress and beaded necklaces with painted face markings, in a forest' }
      ],
      prompts: [
        { q: 'In what way are the people in the photographs communicating a message about themselves?' },
        { q: 'In what other ways do people communicate without using words?' },
        { q: 'How do animals communicate…', sub: ['with each other?', 'with people?'] },
        { q: 'What makes somebody a good communicator? Is it mainly facility with language?' }
      ],
      note: 'Push for speculation rather than description – <em>she might be signalling…</em>, <em>presumably he wants us to…</em> That is the same language Speaking Part 2 rewards, so it is worth naming here.'
    },

    {
      n: 2, type: 'vocab', title: 'Vocabulary from the article (A)', skill: 'Vocabulary',
      instr: 'Five of them. these ten items all appear in the reading. Match each one to its meaning, then check – the answer brings the pronunciation and an example sentence with it.',
      defs: [
        'To enjoy something with great pleasure.',
        'Full of energy, brightness and life.',
        'Empty, abandoned, with no people around.',
        'Continuous change or instability.',
        'Able to read and write; knowledgeable in a particular area.'
      ],
      items: [
        { word: 'deserted', pos: '(adj)', key: 'c', ipa: '/dɪˈzɜːrtɪd/', phon: 'dih-ZUR-tid', example: 'The streets were deserted at midnight.' },
        { word: 'flux', pos: '(n)', key: 'd', ipa: '/flʌks/', phon: 'fluhks – rhymes with "ducks"', example: 'The company is in a state of flux as new policies are introduced.' },
        { word: 'literate', pos: '(adj)', key: 'e', ipa: '/ˈlɪtərɪt/', phon: 'LIT-uh-rit', example: 'She is highly literate in both English and French.' },
        { word: 'revel (in something)', pos: '(v)', key: 'a', ipa: '/ˈrɛvəl/', phon: 'REV-uhl', example: 'He revelled in the praise he received for his performance.' },
        { word: 'vibrant', pos: '(adj)', key: 'b', ipa: '/ˈvaɪbrənt/', phon: 'VY-bruhnt', example: 'The city has a vibrant nightlife.' }
      ]
    },
    {
      n: 3, type: 'vocab', title: 'Vocabulary from the article (B)', skill: 'Vocabulary',
      instr: 'Five of them. these ten items all appear in the reading. Match each one to its meaning, then check – the answer brings the pronunciation and an example sentence with it.',
      defs: [
        'Almost, nearly – often used to stress that something is close to being true.',
        'A large amount of something valuable.',
        'To tease or annoy someone deliberately.',
        'Noticeable in an annoying or unwanted way.',
        'Trying to appear more important or sophisticated than one really is.'
      ],
      items: [
        { word: 'obtrusive', pos: '(adj)', key: 'd', ipa: '/əbˈtruːsɪv/', phon: 'uhb-TROO-siv', example: 'The bright sign was obtrusive and distracted drivers.' },
        { word: 'pretentious', pos: '(adj)', key: 'e', ipa: '/prɪˈtɛnʃəs/', phon: 'prih-TEN-shuhs', example: 'His pretentious speech made him seem arrogant.' },
        { word: 'virtually', pos: '(adv)', key: 'a', ipa: '/ˈvɜːrtʃuəli/', phon: 'VUR-choo-uh-lee', example: 'The project is virtually complete.' },
        { word: '(a) wealth of something', pos: '(n)', key: 'b', ipa: '/wɛlθ/', phon: 'welth – rhymes with "health"', example: 'The library has a wealth of historical documents.' },
        { word: 'wind (someone) up', pos: '(phr v)', key: 'c', ipa: '/waɪnd/', phon: 'wynd – rhymes with "kind", not the weather word', example: 'He kept winding me up by hiding my keys.' }
      ]
    },

    {
      n: 4, type: 'text', title: 'Reading for gist', skill: 'Reading',
      instr: 'Read the article straight through. Ignore the gaps for now – you are only after the main idea.',
      heading: "YOU'VE BEEN VERBED!",
      html: `<p>Mothers and fathers used to bring up children: now they <em>parent</em>. Critics used to review plays: now they <em>critique</em> them. Executives <em>flipchart</em> and almost everybody <em>googles</em>. The English language is in a constant state of flux. New words are formed all the time, while old ones fall into disuse.</p>
<p>Further evidence of this linguistic phenomenon is found in all areas of life, though some are more productive than others. Financiers have a wealth of imaginative ideas. As do politicians, who have come up with the verb <em>to doughnut</em>. Apparently, this means to sit in a ring around a colleague who is making a parliamentary announcement, so that it is not clear to television viewers that the room is practically deserted.</p>
<p>Yet another productive field is technology, partly because it's constantly seeking names for things which did not previously exist: we <em>text</em> from our mobiles, <em>bookmark</em> websites, <em>inbox</em> our email contacts and <em>friend</em> our acquaintances on Facebook – only, in some cases, to <em>unfriend</em> them later. <em>Blog</em> had scarcely arrived as a noun before it was adopted as a verb. Conversely, verbs such as <em>twitter</em> and <em>tweet</em> have been transformed into nouns, although the process of verbing – or denominalisation, as it is known to grammarians – is much more common.</p>
<p>There is a difference today, though, in that potential changes in our language are picked up and repeated faster than they would have been five or six hundred years ago when print was the only mass communication medium, and fewer people were literate. They can now be tried out around the world and given the green light (or <em>greenlighted</em>!) straightaway.</p>
<p>So while in French the noun <em>action</em> has to become the verb <em>actionner</em>, English can use the same form for both verb and noun. In German, (apart from <em>essen</em>, meaning food or to eat) such words are virtually unknown; the same is true of Chinese – although the noun meaning thunder can also be used as the verb to shock. In Arabic, such formations are not found at all.</p>
<p>Which is fine, but sometimes the results are ridiculous – notably when verbs come from nouns which were formed from verbs in the first place. To say 'Let's conference,' instead of 'Let's confer,' or 'I'll signature it' instead of 'I'll sign it' makes the speaker come across as either ignorant or pretentious.</p>
<p>Certain verbs seem to upset people more than others. Verbs connected to place are particularly clumsy: 'I'd like to showcase/workshop this.' And <em>actioning</em>, <em>progressing</em> and <em>impacting</em> seem to wind people up too. Of course, not every newly invented word or phrase passes into general use and hopefully some will gently fade away. But as for trying to end verbing altogether, no chance! There is no turning back the clock.</p>`,
      question: 'What aspect of language change is the text about?',
      answer: 'verbing',
      accept: ['verbing', 'denominalisation', 'denominalization', 'nouns into verbs', 'nouns becoming verbs', 'turning nouns into verbs', 'making verbs from nouns', 'verbing nouns', 'noun to verb'],
      explain: 'The article is about <strong>verbing</strong>, also called <strong>denominalisation</strong>: turning nouns into verbs. The title gives it away, and the first three sentences are all examples – <em>parent</em>, <em>critique</em>, <em>flipchart</em>, <em>google</em>. Anything naming that process counts as a right answer.'
    },

    {
      n: 5, type: 'gapped', title: 'Gapped text', skill: 'Reading & Use of English Part 7',
      instr: 'Six paragraphs have been removed from the article. Choose from the paragraphs A–G the one which fits each gap. There is one extra paragraph you do not need. Work on the links, not the topic: a pronoun with nothing to point at, a determiner, a contrast word.',
      chunks: [
        { t:'p', h: "Mothers and fathers used to bring up children: now they <em>parent</em>. Critics used to review plays: now they <em>critique</em> them. Executives <em>flipchart</em> and almost everybody <em>googles</em>. The English language is in a constant state of flux. New words are formed all the time, while old ones fall into disuse." },
        { t:'g', n: 1 },
        { t:'p', h: "Further evidence of this linguistic phenomenon is found in all areas of life, though some are more productive than others. Financiers have a wealth of imaginative ideas. As do politicians, who have come up with the verb <em>to doughnut</em>. Apparently, this means to sit in a ring around a colleague who is making a parliamentary announcement, so that it is not clear to television viewers that the room is practically deserted." },
        { t:'g', n: 2 },
        { t:'p', h: "Yet another productive field is technology, partly because it's constantly seeking names for things which did not previously exist: we <em>text</em> from our mobiles, <em>bookmark</em> websites, <em>inbox</em> our email contacts and <em>friend</em> our acquaintances on Facebook – only, in some cases, to <em>unfriend</em> them later. <em>Blog</em> had scarcely arrived as a noun before it was adopted as a verb. Conversely, verbs such as <em>twitter</em> and <em>tweet</em> have been transformed into nouns, although the process of verbing – or denominalisation, as it is known to grammarians – is much more common." },
        { t:'g', n: 3 },
        { t:'p', h: "There is a difference today, though, in that potential changes in our language are picked up and repeated faster than they would have been five or six hundred years ago when print was the only mass communication medium, and fewer people were literate. They can now be tried out around the world and given the green light (or <em>greenlighted</em>!) straightaway." },
        { t:'g', n: 4 },
        { t:'p', h: "So while in French the noun <em>action</em> has to become the verb <em>actionner</em>, English can use the same form for both verb and noun. In German, (apart from <em>essen</em>, meaning food or to eat) such words are virtually unknown; the same is true of Chinese – although the noun meaning thunder can also be used as the verb to shock. In Arabic, such formations are not found at all." },
        { t:'g', n: 5 },
        { t:'p', h: "Which is fine, but sometimes the results are ridiculous – notably when verbs come from nouns which were formed from verbs in the first place. To say 'Let's conference,' instead of 'Let's confer,' or 'I'll signature it' instead of 'I'll sign it' makes the speaker come across as either ignorant or pretentious." },
        { t:'g', n: 6 },
        { t:'p', h: "Certain verbs seem to upset people more than others. Verbs connected to place are particularly clumsy: 'I'd like to showcase/workshop this.' And <em>actioning</em>, <em>progressing</em> and <em>impacting</em> seem to wind people up too. Of course, not every newly invented word or phrase passes into general use and hopefully some will gently fade away. But as for trying to end verbing altogether, no chance! There is no turning back the clock." }
      ],
      paras: [
        { k: 'A', h: "What is the driving force behind wanting to do it, though? 'Looking for short cuts, especially if you have to say something over and over again, is a common motivator,' says the editor of a popular dictionary." },
        { k: 'B', h: "Sport is another ready source: Rollerblade, skateboard and snowboard have all graduated from names of equipment to actual activities. Football referees used to book players or send them off, now they card them." },
        { k: 'C', h: "On the other hand, it has been welcomed by linguists as evidence of a vibrant linguistic culture. Many people applaud its entertainment value, especially when it is applied to someone's name." },
        { k: 'D', h: "What makes these innovations so easy is that English, unlike other Indo-European languages, uses few inflections. It rarely changes the form of its words to show different meanings." },
        { k: 'E', h: "Using a complicated verb when there is a far simpler alternative, such as dialogue for talk, has the same effect, which is why some lovers of the language dislike the whole business of verbing so much." },
        { k: 'F', h: "No trend has been more obtrusive in recent years, though, than the changing of nouns into verbs. 'Trend' itself (which used to be a noun and is now also used as a verb meaning change or develop in a general direction) is an example of the way the language is adapting." },
        { k: 'G', h: "The practice goes back a long way too. Steven Pinker, in his book The Language Instinct, points out that 'easy conversion of nouns to verbs has been part of English grammar for centuries; it is one of the processes that makes English English'. Sixteenth-century writers such as Shakespeare revelled in it and there are many examples of nouns used as verbs in his plays." }
      ],
      answers: ['F', 'B', 'G', 'D', 'A', 'E'],
      explain: [
        'The opening paragraph gives examples without ever naming the process. <strong>F</strong> names it – <em>the changing of nouns into verbs</em> – and the paragraph after the gap then calls it <em>this linguistic phenomenon</em>. That backward-pointing <em>this</em> needs F to have been there.',
        'The paragraph before the gap works through fields that produce new verbs: finance, politics. <strong>B</strong> adds one more – <em>Sport is another ready source</em> – and the paragraph after the gap opens <em>Yet another productive field</em>. <em>Another … yet another</em> is the chain.',
        'Everything so far has been about the present day. <strong>G</strong> turns to history: <em>The practice goes back a long way too</em>, Shakespeare, centuries. That sets up the next paragraph exactly: <em>There is a difference today, though</em>.',
        'The gap sits between a point about speed of adoption and a sentence beginning <em>So while in French…</em>, which compares languages. <strong>D</strong> is the bridge: English <em>uses few inflections</em>, unlike other Indo-European languages. Without D, the comparison with French arrives from nowhere.',
        'The paragraph before the gap finishes the cross-language comparison. <strong>A</strong> changes direction with a question – <em>What is the driving force…?</em> – and answers it with short cuts. The next paragraph then begins <em>Which is fine, but…</em>, conceding the point A has just made.',
        'Before the gap, using <em>signature</em> for <em>sign</em> makes the speaker sound <em>ignorant or pretentious</em>. <strong>E</strong> picks that up with <em>has the same effect</em> – which only works if an effect has just been described – and extends it to <em>dialogue</em> for <em>talk</em>.'
      ],
      extraNote: '<strong>C</strong> is the extra paragraph. It is on topic and reads well, which is exactly why it tempts: <em>On the other hand</em> promises a contrast the article never sets up, and no gap has a negative view of verbing immediately before it for C to answer.'
    },

    {
      n: 6, type: 'discuss', title: 'Should we resist language change?', skill: 'Speaking',
      instr: 'Discuss in pairs, then open it up.',
      prompts: [
        { q: 'Do you think people should resist language change? Is it generally better or worse to change?' },
        { q: 'Think about things which have affected your own language:', sub: ['words and expressions from other languages', "slang and 'teen speak'", 'text language'] }
      ],
      note: 'This question reappears as Activity 1 of the next lesson, so leave something in the tank. Feed in the vocabulary from Activity 2 – <em>vibrant</em>, <em>obtrusive</em>, <em>pretentious</em> and <em>a state of flux</em> all earn their keep here.'
    }
  ],

  target: [
    { item: 'verbing / denominalisation', note: 'turning a noun into a verb – <em>to google, to parent, to text</em>' },
    { item: 'deserted (adj)', note: 'empty, abandoned, with no people around' },
    { item: 'flux (n)', note: 'continuous change – usually <em>in a state of flux</em>' },
    { item: 'literate (adj)', note: 'able to read and write; knowledgeable in an area' },
    { item: 'revel in something', note: 'to enjoy it with great pleasure' },
    { item: 'vibrant (adj)', note: 'full of energy, brightness and life' },
    { item: 'obtrusive (adj)', note: 'noticeable in an annoying or unwanted way' },
    { item: 'pretentious (adj)', note: 'trying to seem more important or sophisticated than you are' },
    { item: 'virtually (adv)', note: 'almost, nearly – stresses how close something is to being true' },
    { item: 'a wealth of something', note: 'a large amount of something valuable' },
    { item: 'wind someone up', note: 'to tease or annoy them deliberately' },
    { item: 'Part 7 strategy', note: 'choose on the links – pronouns, determiners, contrast words – never on the topic' }
  ]
};
