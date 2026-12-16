/* Lesson data file. Pre-intermediate, personality adjectives and "is being".
   Task types: overview | pick | discuss | findfalse | match | reveal | statements |
               brainstorm | pairwork | gapfill | quiz | vocab | group | dialogue     */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'describing-character',
  level: 'A2/B1',
  levels: ['A2', 'B1'],
  title: 'Describing Character and Behaviour',
  subtitle: 'Personality, Labels and "is being"',
  topic: 'Adjectives for people, their opposites, and the difference between what someone is and what they are doing',
  time: '90 min',
  tags: ['Video', 'Listening', 'Vocabulary', 'Grammar', 'Speaking'],
  blurb: 'Ten adjectives for describing people, their opposites, and a photo of seven friends to match them to. Ends on the grammar point that separates a person from their behaviour: John is funny, against John is being funny.',
  source: 'Adapted from Linguahouse.',

  video: {
    id: 'hNS_D-pw8y4',
    url: 'https://youtu.be/hNS_D-pw8y4',
    title: 'Labels',
    segments: [ { label: 'The whole film', from: 0, to: null } ]
  },

  audio: {
    title: 'Nora and her father look at a photo',
    src: 'media/describing-character.mp3'
  },

  tasks: [

    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan',
      title: 'Describing Character and Behaviour',
      rubric: 'A2 to B1 · around 90 minutes · vocabulary, listening and a grammar point. Work through the numbered tabs in order. Tasks 2, 3, 5, 6, 8 and 9 mark themselves and explain every wrong answer.',
      inClass: 'tasks 3, 5, 6, 8 and 9 mark themselves, and every wrong answer says why it is wrong. ' +
        'Notes and answers stay in this browser until you press Reset.',
      stages: [
        ['1', 'Labels', 'A short video about what happens when we label people, then four questions.'],
        ['2–4', 'Ten adjectives', 'Five to guess from context, five to drag onto their meanings, then all ten said aloud.'],
        ['5', 'Seven friends', 'Nora describes a photo to her father. Match each person to the adjective she uses.'],
        ['6–7', 'Opposites and Taboo', 'Six pairs of opposites, then a describing game where the word itself is banned.'],
        ['8', 'is being', 'The grammar point: what someone is, against how they are behaving right now.'],
        ['9', 'The whole conversation', 'Ten gaps across the dialogue, for homework or revision.']
      ],
      note: 'The video for task 1 and the recording for task 5 are both in the players at the top of the lesson.'
    },

    {
      id: 't1', type: 'discuss', num: 1, label: 'Labels', sub: 'video & speaking',
      title: 'What happens when we label people',
      rubric: 'Watch the video in the player above, then take the questions in pairs.',
      seg: 0,
      lead: '<p>A <b>label</b> is the small printed tag on a bottle or a shirt that tells you what it is. We also give labels to people: the quiet one, the funny one, the difficult one.</p>',
      questions: [
        'What labels did the people give the man in the video?',
        'What happened when he got the label <b>loved</b>?',
        'Why do we label people without knowing them very well?',
        'What can we do to stop labelling others?'
      ],
      noteLabel: 'My Notes'
    },

        {
      id: 't2', type: 'guessfirst', num: 2, label: 'Five adjectives', sub: 'guess first',
      title: 'What do these five mean?',
      rubric: 'Each sentence explains the word in bold, if you read the second half first. Write what you think each one means, then open the definitions and compare.',
      prompt: 'What I think they mean',
      placeholder: 'friendly = …',
      items: [
        { w: 'friendly', ipa: '/ˈfrendli/',
          s: 'Joseph is very <b>friendly</b>. Everybody likes him!',
          d: 'warm and easy with people, so that people like being around him' },
        { w: 'generous', ipa: '/ˈdʒenərəs/',
          s: 'My grandmother is very <b>generous</b>. Every time I see her, she gives me 10 dollars!',
          d: 'happy to give what you have, whether money, time or help' },
        { w: 'funny', ipa: '/ˈfʌni/',
          s: 'George is so <b>funny</b>. I always laugh when I spend time with him.',
          d: 'making other people laugh' },
        { w: 'arrogant', ipa: '/ˈærəɡənt/',
          s: 'Darrel is very <b>arrogant</b>. He thinks he is better than everybody else.',
          d: 'having too high an opinion of yourself; not the same as confident' },
        { w: 'smart', ipa: '/smɑːt/',
          s: 'Jack is very <b>smart</b>. He can learn a new language in only one month!',
          d: 'quick to learn and understand' }
      ],
      follow: 'Watch <b>arrogant</b>. Confident is a compliment, arrogant is not, and the line between them is one of the hardest things to hear in a second language.'
    },

    {
      id: 't2b', type: 'dragmatch', num: 3, label: 'Five more', sub: 'drag and drop',
      title: 'Drag each adjective onto its meaning',
      rubric: 'Drag a word onto its definition, or tap the word and then tap the definition. Tap a placed word to send it back.',
      pairs: [
        { w: 'boring', d: 'not interesting to listen to or be with',
          why: 'Steven is boring. When I listen to him, I want to sleep. The person is boring; you are bored.' },
        { w: 'honest', d: 'telling the truth',
          why: 'Akiko is honest. She never lies. The h is silent: /ˈɒnɪst/.' },
        { w: 'rude', d: 'without manners',
          why: 'Kate is rude. She never says please, thank you or you are welcome.' },
        { w: 'shy', d: 'uncomfortable around people you do not know',
          why: 'Angela is shy. She does not speak when there are a lot of people.' },
        { w: 'cheerful', d: 'happy, and showing it',
          why: 'Pedro is cheerful. He likes smiling and laughing. Not the same as funny.' }
      ],
      ipa: [['boring', '/ˈbɔːrɪŋ/'], ['honest', '/ˈɒnɪst/'], ['rude', '/ruːd/'],
            ['shy', '/ʃaɪ/'], ['cheerful', '/ˈtʃɪəfl/']],
      follow: 'Two traps here: the silent h in <b>honest</b>, and the difference between boring and bored.'
    },

    {
      id: 't3', type: 'reveal', num: 4, label: 'Saying them', sub: 'pronunciation',
      title: 'Ten adjectives, said aloud',
      rubric: 'Open each one, say it twice, and notice where the stress falls. The stressed part is in capitals.',
      items: [
        { h: 'friendly', t: '/ˈfrendli/ &middot; <b>FRIEND</b>-ly &middot; two syllables, stress on the first.' },
        { h: 'generous', t: '/ˈdʒenərəs/ &middot; <b>GEN</b>-er-ous &middot; three syllables, stress on the first. The g sounds like the j in jam.' },
        { h: 'funny', t: '/ˈfʌni/ &middot; <b>FUN</b>-ny &middot; the u is short, as in cup.' },
        { h: 'arrogant', t: '/ˈærəɡənt/ &middot; <b>A</b>-rro-gant &middot; three syllables, stress on the first.' },
        { h: 'smart', t: '/smɑːt/ &middot; one syllable, long a.' },
        { h: 'boring', t: '/ˈbɔːrɪŋ/ &middot; <b>BOR</b>-ing &middot; the person is boring, you are bored.' },
        { h: 'honest', t: '/ˈɒnɪst/ &middot; <b>ON</b>-est &middot; the h is silent, which catches almost everyone.' },
        { h: 'rude', t: '/ruːd/ &middot; one syllable, and it rhymes with food.' },
        { h: 'shy', t: '/ʃaɪ/ &middot; one syllable, rhymes with my.' },
        { h: 'cheerful', t: '/ˈtʃɪəfl/ &middot; <b>CHEER</b>-ful &middot; stress on the first part.' }
      ]
    },

    {
      id: 't4', type: 'match', num: 5, label: 'Seven friends', sub: 'listening',
      title: 'Match each person to the adjective Nora uses',
      rubric: 'Nora is showing her father a photo of her friends. Listen, then match. Each line quotes what she actually says about that person.',
      phrases: [
        { id: 'a1', text: 'funny',    defines: 'Aurora', inSentence: 'the jokes' },
        { id: 'a2', text: 'generous', defines: 'Milena', inSentence: 'helping others' },
        { id: 'a3', text: 'smart',    defines: 'Jake',   inSentence: 'almost a doctor' },
        { id: 'a4', text: 'cheerful', defines: 'Galina', inSentence: 'the selfie' },
        { id: 'a5', text: 'shy',      defines: 'Marcos', inSentence: 'looks confident' },
        { id: 'a6', text: 'friendly', defines: 'Nikos',  inSentence: 'the blue T-shirt' },
        { id: 'a7', text: 'rude',     defines: 'Alexei', inSentence: 'the tall one' }
      ],
      items: [
        { l: 'i', word: 'Marcos', a: 'a5',
          s: 'Her father says he <b>looks confident</b>. Nora says: actually, he’s usually very &hellip;',
          gloss: 'the trap of the whole task: he looks like one thing and is another' },
        { l: 'ii', word: 'Aurora', a: 'a1',
          s: 'She’s always <b>making jokes</b>, she’s so &hellip;',
          gloss: 'jokes, so this is the laughing one' },
        { l: 'iii', word: 'Jake', a: 'a3',
          s: 'He’s really &hellip; He’s <b>almost a doctor</b>!',
          gloss: 'about intelligence and study' },
        { l: 'iv', word: 'Galina', a: 'a4',
          s: 'The one <b>taking the selfie</b>. She’s such a good friend, always so &hellip;',
          gloss: 'happy and bright, rather than funny' },
        { l: 'v', word: 'Alexei', a: 'a7',
          s: 'The <b>tall one</b>. He’s the only one I don’t like very much. He can be a bit &hellip; sometimes.',
          gloss: 'bad manners, and the only negative one in the photo' },
        { l: 'vi', word: 'Milena', a: 'a2',
          s: 'She’s really &hellip; <b>Always helping others!</b>',
          gloss: 'about giving, in time as much as money' },
        { l: 'vii', word: 'Nikos', a: 'a6',
          s: 'The one with the <b>blue T-shirt</b>. He was here before. He was very &hellip;',
          gloss: 'warm and easy with people' }
      ],
      ipa: [['Marcos', '/ˈmɑːkɒs/'], ['Aurora', '/ɔːˈrɔːrə/'], ['Jake', '/dʒeɪk/'],
            ['Galina', '/ɡəˈliːnə/'], ['Alexei', '/əˈlekseɪ/'], ['Milena', '/mɪˈleɪnə/'], ['Nikos', '/ˈniːkɒs/']],
      follow: 'Marcos is the one worth stopping on. He <b>looks</b> confident and <b>is</b> shy. That gap is what task 7 is about.'
    },

    {
      id: 't5', type: 'match', num: 6, label: 'Opposites', sub: 'self-marking',
      title: 'Match each adjective to its opposite',
      rubric: 'Choose an opposite and press Check on that line, or check the whole set at the bottom.',
      phrases: [
        { id: 'o1', text: 'mean',        defines: 'generous', inSentence: '1' },
        { id: 'o2', text: 'interesting', defines: 'boring',   inSentence: '2' },
        { id: 'o3', text: 'confident',   defines: 'shy',      inSentence: '3' },
        { id: 'o4', text: 'polite',      defines: 'rude',     inSentence: '4' },
        { id: 'o5', text: 'miserable',   defines: 'cheerful', inSentence: '5' },
        { id: 'o6', text: 'modest',      defines: 'arrogant', inSentence: '6' }
      ],
      items: [
        { l: '1', word: 'generous', a: 'o1',
          s: 'She gives away whatever she has. Her brother is the opposite: he <b>will not even lend a pen</b>.',
          gloss: 'unwilling to give or share, about money or anything else' },
        { l: '2', word: 'boring', a: 'o2',
          s: 'That lecture put me to sleep. The next one <b>kept everybody awake and talking</b>.',
          gloss: 'worth paying attention to' },
        { l: '3', word: 'shy', a: 'o3',
          s: 'He says nothing in a group. She <b>walks in and introduces herself to everyone</b>.',
          gloss: 'sure of yourself with other people' },
        { l: '4', word: 'rude', a: 'o4',
          s: 'He never says thank you. She <b>says please and thank you to everyone</b>.',
          gloss: 'good manners' },
        { l: '5', word: 'cheerful', a: 'o5',
          s: 'Pedro is always smiling. His flatmate <b>has not smiled since Tuesday</b>.',
          gloss: 'unhappy, and showing it' },
        { l: '6', word: 'arrogant', a: 'o6',
          s: 'He tells everyone how good he is. She won the prize and <b>mentioned it to nobody</b>.',
          gloss: 'not talking up your own abilities' }
      ],
      ipa: [['mean', '/miːn/'], ['interesting', '/ˈɪntrəstɪŋ/'], ['confident', '/ˈkɒnfɪdənt/'],
            ['polite', '/pəˈlaɪt/'], ['miserable', '/ˈmɪzrəbl/'], ['modest', '/ˈmɒdɪst/']]
    },

    {
      id: 't6', type: 'pairwork', num: 7, label: 'Taboo', sub: 'speaking',
      title: 'Describe the word without saying it',
      rubric: 'Student A picks an adjective from their card and describes it to Student B, without using the word itself or any of the words listed under it. Then swap. After that, describe four people you know, and say why.',
      cards: {
        'Student A': [
          'funny &middot; banned: laugh, smile, joke, serious',
          'mean &middot; banned: give, share, things, generous',
          'rude &middot; banned: please, thank you, respect, polite',
          'honest &middot; banned: lie, lies, truth, cheat, dishonest'
        ],
        'Student B': [
          'miserable &middot; banned: unhappy, sad, smile, cheerful',
          'arrogant &middot; banned: better, proud, important, modest',
          'boring &middot; banned: sleep, tired, exciting, interesting',
          'shy &middot; banned: quiet, nervous, people, confident'
        ]
      },
      example: 'Then: think of four friends or relatives your teacher does not know. Describe their personality and give a reason for each. "My cousin is generous because he always pays for everyone" beats "my cousin is generous".'
    },

    {
      id: 't7', type: 'quiz', num: 8, label: 'is being', sub: 'grammar',
      title: 'What he is, or how he is behaving?',
      rubric: 'Read the explanation, then decide how John is behaving in each case. Each answer explains itself once you choose.',
      lead: '<p>We do not usually put the verb <b>be</b> in the present continuous. When we talk about someone’s <b>behaviour right now</b>, we can.</p>' +
            '<p><b>John is funny.</b> He is a funny person, generally.<br>' +
            '<b>John is being funny.</b> He is behaving in a funny way at this moment, and he may not be like that normally.</p>' +
            '<p>John is a forty-year-old American tourist in Paris. Here is what he says.</p>',
      groups: [
        { h: 'How is John behaving?', items: [
          { q: '"I learned French in a week. I’m so wonderful."',
            o: [ { t: 'He is being arrogant.', c: true,  w: 'He is announcing how good he is, which is the definition of it.' },
                 { t: 'He is being smart.',    c: false, w: 'Learning French in a week would be smart. <i>Saying</i> it that way is something else.' },
                 { t: 'He is being modest.',   c: false, w: 'Modest is the exact opposite of what he is doing.' } ] },
          { q: '"I can’t help you. I’m not from France. Please go away!"',
            o: [ { t: 'He is being rude.',  c: true,  w: '"Please go away" to a stranger asking for help is bad manners.' },
                 { t: 'He is being shy.',   c: false, w: 'Shy would be saying nothing, not telling someone to leave.' },
                 { t: 'He is being honest.', c: false, w: 'He is telling the truth, but it is the manner that stands out.' } ] },
          { q: '"I hate this job. I do the same thing every day. I don’t want to go back to work."',
            o: [ { t: 'He is being miserable.', c: true,  w: 'Unhappy, and saying so to everyone around him.' },
                 { t: 'He is being boring.',    c: false, w: 'Possibly, but the sentence is about how he feels, not about the listener.' },
                 { t: 'He is being mean.',      c: false, w: 'Mean is about not giving. Nothing here is about giving.' } ] },
          { q: '"I’m 40 years old."',
            o: [ { t: 'He is being honest.',   c: true,  w: 'He is simply telling the truth about himself.' },
                 { t: 'He is being arrogant.', c: false, w: 'There is no boast in it at all.' },
                 { t: 'He is being rude.',     c: false, w: 'Stating your own age is not rude.' } ] },
          { q: '"I look older, but I’m only 28 years old."',
            o: [ { t: 'He is being dishonest.', c: true,  w: 'We know from the sentence before that he is forty.' },
                 { t: 'He is being modest.',    c: false, w: 'Modest is playing down something true. This is not true.' },
                 { t: 'He is being funny.',     c: false, w: 'He may think so, but as a description of the behaviour it does not fit.' } ] },
          { q: '"Thank you very much for your help."',
            o: [ { t: 'He is being polite.',   c: true,  w: 'Thanking someone properly is the plainest example of it.' },
                 { t: 'He is being generous.', c: false, w: 'Generous is about giving things, not about thanking.' },
                 { t: 'He is being cheerful.', c: false, w: 'Possibly, but what the sentence shows is manners.' } ] }
        ] }
      ]
    },

    {
      id: 't8', type: 'dialogue', num: 9, label: 'The conversation', sub: 'self-marking',
      title: 'Complete the whole conversation',
      rubric: 'One word in each gap. Some you will remember, some you can work out from the grammar. Then listen again and check, and read it in pairs.',
      lines: [
        { sp: 'F', t: 'This is a nice photo!' },
        { sp: 'N', t: 'Let me see&hellip; oh yes, those {1} my friends. I took that photo while they were {2} a selfie.' },
        { sp: 'F', t: 'They seem nice. I don’t {3} I know any of them&hellip;' },
        { sp: 'N', t: 'I think you do, you just don’t remember. Starting {4} the left, this is Marcos.' },
        { sp: 'F', t: 'He looks confident.' },
        { sp: 'N', t: 'Actually, he’s usually very shy! Next {5} him, there’s Aurora. She’s always making jokes, she’s so funny. Then behind her, with the curly hair, is Jake.' },
        { sp: 'F', t: 'What’s he like?' },
        { sp: 'N', t: 'He’s really smart. He’s almost a doctor! Who else: the one taking the selfie is Galina. She’s such {6} good friend, always so cheerful. The tall one behind her is called Alexei. He’s the only one I don’t like very much.' },
        { sp: 'F', t: 'Why’s that?' },
        { sp: 'N', t: 'Well, he can be a {7} rude sometimes. But he’s OK. That is Milena, she’s really generous. Always helping others!' },
        { sp: 'F', t: 'I think I remember this last {8} now. The one with the blue T-shirt. What’s his name?' },
        { sp: 'N', t: 'Nikos.' },
        { sp: 'F', t: 'Yes, he was here before, {9} he? He was very friendly.' },
        { sp: 'N', t: 'Yes, that’s him! I’m really lucky to have them {10} friends!' }
      ],
      gaps: [
        { n: 1,  a: 'are',    hint: 'The subject is "those", which is plural.' },
        { n: 2,  a: 'taking', hint: 'After "were", in a continuous tense. You take a selfie.' },
        { n: 3,  a: 'think',  hint: '"I don’t ___ I know any of them." The usual verb for an opinion.' },
        { n: 4,  a: 'from',   hint: 'Starting ___ the left. A preposition of origin.' },
        { n: 5,  a: 'to',     hint: 'Next ___ him. Two words that mean beside.' },
        { n: 6,  a: 'a',      hint: 'Such ___ good friend. One letter.' },
        { n: 7,  a: 'bit',    hint: 'He can be a ___ rude. A small amount.' },
        { n: 8,  a: 'one',    hint: 'This last ___. It stands in for "person".' },
        { n: 9,  a: 'wasn’t', hint: 'A question tag. The sentence before it is positive, so this is negative.' },
        { n: 10, a: 'as',     hint: 'Lucky to have them ___ friends. One short word.' }
      ],
      follow: 'Once it is complete, read it in pairs, one of you as Nora and one as her father.'
    },

    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '2 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'rev', type: 'gapfill', sub: 'self-marking',
          title: 'Complete the words, then choose the right one',
          rubric: 'First complete the six adjectives and press Check words. Then choose the word that replaces the phrase in bold.',
          stemsTitle: 'Complete the adjectives',
          stems: [
            { l: 'A', stem: 'gen', a: 'generous' },
            { l: 'B', stem: 'arro', a: 'arrogant' },
            { l: 'C', stem: 'chee', a: 'cheerful' },
            { l: 'D', stem: 'mod', a: 'modest' },
            { l: 'E', stem: 'mis', a: 'miserable' },
            { l: 'F', stem: 'hon', a: 'honest' }
          ],
          words: ['generous', 'arrogant', 'cheerful', 'modest', 'miserable', 'honest'],
          glosses: {
            generous: 'happy to give',
            arrogant: 'thinking you are better than others',
            cheerful: 'happy and showing it',
            modest: 'not talking up your own abilities',
            miserable: 'unhappy and showing it',
            honest: 'telling the truth'
          },
          sentences: [
            { n: 1, text: 'She paid for everyone’s dinner again. She is <b>always happy to give</b>.',
              bold: 'always happy to give', a: 'generous', why: 'giving freely' },
            { n: 2, text: 'He tells everyone he is the best in the office. He is <b>sure he is better than the rest</b>.',
              bold: 'sure he is better than the rest', a: 'arrogant', why: 'too high an opinion of yourself' },
            { n: 3, text: 'She won the prize and said nothing about it. She is <b>quiet about what she can do</b>.',
              bold: 'quiet about what she can do', a: 'modest', why: 'the opposite of the one above' },
            { n: 4, text: 'He smiles at everybody before eight in the morning. He is <b>bright and happy</b>.',
              bold: 'bright and happy', a: 'cheerful', why: 'happy, and visibly so' },
            { n: 5, text: 'She has complained every day this week. She is <b>unhappy and says so constantly</b>.',
              bold: 'unhappy and says so constantly', a: 'miserable', why: 'unhappy and showing it' },
            { n: 6, text: 'He told the shop they had given him too much change. He is <b>someone who tells the truth</b>.',
              bold: 'someone who tells the truth', a: 'honest', why: 'truthful, even when it costs something' }
          ]
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Everything worth taking away from the lesson, with pronunciation and opposites.',
          entries: [
            { w: 'friendly', ipa: '/ˈfrendli/', pos: 'adjective', d: 'warm and easy with people',
              ex: 'Joseph is very friendly. Everybody likes him.', f: 'friend (n) · friendliness (n) · opposite: unfriendly' },
            { w: 'generous', ipa: '/ˈdʒenərəs/', pos: 'adjective', d: 'happy to give what you have',
              ex: 'Milena is really generous. Always helping others.', f: 'generosity (n) · opposite: mean' },
            { w: 'funny', ipa: '/ˈfʌni/', pos: 'adjective', d: 'making other people laugh',
              ex: 'Aurora is always making jokes, she is so funny.', f: 'fun (n) · opposite: serious' },
            { w: 'arrogant', ipa: '/ˈærəɡənt/', pos: 'adjective', d: 'thinking you are better than everybody else',
              ex: 'Darrel is arrogant. He thinks he is better than everyone.', f: 'arrogance (n) · opposite: modest' },
            { w: 'smart', ipa: '/smɑːt/', pos: 'adjective', d: 'quick to learn and understand',
              ex: 'Jack is smart. He learned a language in a month.', f: 'opposite: slow · in British English, smart can also mean well dressed' },
            { w: 'boring', ipa: '/ˈbɔːrɪŋ/', pos: 'adjective', d: 'not interesting to listen to or be with',
              ex: 'Steven is boring. When I listen to him I want to sleep.', f: 'bore (v) · bored (adj, how you feel) · opposite: interesting' },
            { w: 'honest', ipa: '/ˈɒnɪst/', pos: 'adjective', d: 'telling the truth',
              ex: 'Akiko is honest. She never lies.', f: 'honesty (n) · opposite: dishonest · the h is silent' },
            { w: 'rude', ipa: '/ruːd/', pos: 'adjective', d: 'without manners',
              ex: 'Kate is rude. She never says please or thank you.', f: 'rudeness (n) · opposite: polite' },
            { w: 'shy', ipa: '/ʃaɪ/', pos: 'adjective', d: 'uncomfortable around people you do not know',
              ex: 'Angela is shy. She does not speak in a big group.', f: 'shyness (n) · opposite: confident' },
            { w: 'cheerful', ipa: '/ˈtʃɪəfl/', pos: 'adjective', d: 'happy and showing it',
              ex: 'Pedro is cheerful. He likes smiling and laughing.', f: 'cheer (n) · opposite: miserable' },
            { w: 'is being', ipa: '/ɪz ˈbiːɪŋ/', pos: 'grammar', d: 'describes behaviour right now, not character in general',
              ex: 'John is being arrogant, though he is not usually like that.', f: 'compare: John is arrogant (always)' }
          ]
        }
      ]
    }
  ]
});
