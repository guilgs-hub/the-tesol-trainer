/* Lesson data file. See lessons/why-are-we-late.js for the full task-type list. */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'symptoms-and-treatment',
  level: 'B2/C1',
  levels: ['B2', 'C1'],
  title: 'Symptoms and Medical Treatment',
  topic: 'Describing symptoms and talking about treatment',
  time: '90 min',
  tags: ['Audio', 'Vocabulary', 'Speaking', 'Role-play'],
  blurb: 'Symptoms and treatment, from a tingly nose to an open fracture. Students build two sets of vocabulary, fill the gaps in a hospital conversation, role-play doctor and patient, and play a guessing game with fifteen word cards.',
  source: 'Adapted from the ESL Brains worksheet “Symptoms and medical treatment”.',
  video: {
    id: '8SEVrRT8zo8',
    url: 'https://youtu.be/8SEVrRT8zo8',
    title: 'Mr Rossi and his doctor',
    segments: [{ label: 'The conversation', from: 0, to: 0 }]
  },

  tasks: [
    /* ---------------------------------------------------------- overview */
    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan & audio',
      title: 'Symptoms and Medical Treatment',
      rubric: 'B2 to C1 · around 90 minutes · vocabulary, listening and speaking. Work through the numbered tabs in order. Tasks 2, 3, 5 and 7 mark themselves and explain every wrong answer.',
      stages: [
        ['1–2', 'Warm-up and symptom vocabulary', 'A quick brainstorm, then eight symptoms built from pairs of words that share a missing letter.'],
        ['3–4', 'Word forms and speculation', 'Noun or adjective, then what people in six situations might feel.'],
        ['5–6', 'Treatment vocabulary', 'Eight treatments in context, then what five injured people might need.'],
        ['7', 'The conversation', 'Ten gaps in a hospital dialogue: guess first, then listen and check.'],
        ['8–9', 'Role-play and guessing game', 'Doctor and patient with word cards, then fifteen cards drawn one at a time.'],
        ['R', 'Revision', 'Story building, a quiz that reshuffles, discussion with the new words, and the vocabulary bank.'],
        ['↓', 'Lesson resources', 'A summary of everything new, ready to save as a PDF for the learner.']
      ]
    },

    /* --------------------------------------------------------------- 1 */
    {
      id: 't1', type: 'brainstorm', num: 1, label: 'Warm-up', sub: 'lead-in · audio',
      title: 'A person with a cold',
      rubric: 'List three symptoms a person with a cold might experience, and three elements of their possible treatment. The conversation for task 7 is cued up here too.',
      seg: 0,
      prompt: 'My Ideas',
      placeholder: 'Symptoms …\nTreatment …',
      revealTitle: 'Possible answers',
      reveal: [
        'Symptoms: a runny nose, a sore throat and a cough.',
        'Treatment: resting, drinking lots of fluids and taking medication.'
      ],
      follow: 'Which of those treatments do people reach for first where you live? Is there one your family swears by?'
    },

    /* --------------------------------------------------------------- 2 */
    {
      id: 't2', type: 'letters', num: 2, label: 'Missing letters', sub: 'symptoms',
      title: 'One letter completes both words',
      rubric: 'In each pair, the two words in bold are missing the same letter. Type it and press Check. Once the pair is solved, answer the questions about what the words mean.',
      glosses: {
        feverish: 'hot and unwell, as if your temperature is up',
        dizzy: 'unsteady, as though the room is spinning',
        numb: 'unable to feel anything in that part of your body',
        nauseated: 'feeling that you might vomit',
        tingling: 'the pins-and-needles feeling',
        swelling: 'a part of the body that has become bigger',
        fracture: 'a break or crack in a bone',
        fatigue: 'extreme tiredness'
      },
      pairs: [
        { l: 'A', letter: 'i',
          words: [
            { before: 'fever', after: 'sh', w: 'feverish', s: 'I’ve been feeling a bit {w} ever since I went swimming in the lake.' },
            { before: 'd', after: 'zzy', w: 'dizzy', s: 'I feel really {w}; I need to sit down.' }
          ],
          qs: [
            { q: 'Which symptom has to do with body temperature?', a: 'feverish', why: 'Feverish is the temperature one: hot and unwell, as if you are running a fever.' },
            { q: 'Which symptom has to do with losing balance?', a: 'dizzy', why: 'Dizzy is the unsteady, spinning feeling that makes you want to sit down.' }
          ] },
        { l: 'B', letter: 'n',
          words: [
            { before: '', after: 'umb', w: 'numb', s: 'I’ve sat in the same position for hours and my legs feel {w}.' },
            { before: '', after: 'auseated', w: 'nauseated', s: 'When she was pregnant, she felt {w} every time she smelled garlic, and would immediately rush to the bathroom.' }
          ],
          qs: [
            { q: 'Which symptom is a warning sign of vomiting?', a: 'nauseated', why: 'Nauseated is the sick feeling that comes before vomiting.' },
            { q: 'Which symptom makes you not feel something?', a: 'numb', why: 'Numb is the loss of sensation, the dead feeling in a limb you have sat on.' }
          ] },
        { l: 'C', letter: 'l',
          words: [
            { before: 'ting', after: 'ing', w: 'tingling', s: 'He accidentally hit his elbow on the doorframe and a sharp {w} sensation shot down his arm.' },
            { before: 'swe', after: 'ling', w: 'swelling', s: 'There is some {w} in your ankle, probably from when you twisted it earlier.' }
          ],
          qs: [
            { q: 'Which symptom makes something bigger?', a: 'swelling', why: 'Swelling is the part getting bigger, as an ankle does after a twist.' },
            { q: 'Which symptom feels like many sharp points are stinging you?', a: 'tingling', why: 'Tingling is the pins-and-needles feeling that shoots along a limb.' }
          ] },
        { l: 'D', letter: 'f',
          words: [
            { before: '', after: 'racture', w: 'fracture', s: 'She had a car accident and sustained a {w} to her arm.' },
            { before: '', after: 'atigue', w: 'fatigue', s: 'He yawned repeatedly, a clear sign of his {w} after working the night shift.' }
          ],
          qs: [
            { q: 'Which condition is extreme tiredness?', a: 'fatigue', why: 'Fatigue is exhaustion deep enough that ordinary rest does not fix it.' },
            { q: 'Which condition is a bone injury?', a: 'fracture', why: 'A fracture is a break or crack in a bone.' }
          ] }
      ],
      follow: 'What do people do, or what should they do, when they are feverish, feel dizzy, have numb legs after sitting too long, feel nauseated, have tingling in their fingers, have swelling in a knee, or think they have fractured a toe?'
    },

    /* --------------------------------------------------------------- 3 */
    {
      id: 't3', type: 'gapfill', num: 3, label: 'Word forms', sub: 'noun or adjective',
      title: 'Put the word in the right form',
      rubric: 'The word in brackets is the starting point. Type the form the gap needs, then press Check on that line. A wrong line stays open so you can try again.',
      formsTitle: 'Complete the gaps',
      forms: [
        { l: 'A', s: 'experiencing {gap} because of a smell you particularly hate', cue: 'nauseated', a: 'nausea',
          why: 'the noun for the feeling', hint: 'After “experiencing” the gap needs a noun, not the adjective.' },
        { l: 'B', s: 'having a {gap} index finger on your dominant hand', cue: 'swelling', a: 'swollen',
          why: 'the adjective describing the finger', hint: 'The gap describes the finger, so it needs an adjective.' },
        { l: 'C', s: 'feeling {gap} and tingling in your arm because you fell asleep on it', cue: 'numb', a: 'numbness',
          why: 'the noun, to match “tingling”', hint: 'It is paired with “tingling”, so the gap needs a noun.' },
        { l: 'D', s: 'having a {gap} nose due to allergies', cue: 'tingling', a: 'tingly',
          why: 'the adjective describing the nose', hint: 'The gap describes the nose, so it needs an adjective.' },
        { l: 'E', s: 'experiencing {gap} due to low blood sugar from hunger', cue: 'dizzy', a: 'dizziness',
          why: 'the noun for the state', hint: '“Experiencing” is followed by a noun.' },
        { l: 'F', s: 'having a {gap} on a beautiful, sunny day', cue: 'feverish', a: 'fever',
          why: 'the noun: you have a fever, you feel feverish', hint: 'After “having a” the gap needs a noun.' },
        { l: 'G', s: 'finding out you have a {gap} toe before going on a trip', cue: 'fracture', a: 'fractured',
          why: 'the adjective describing the toe', hint: 'The gap describes the toe, so it needs an adjective.' }
      ],
      noteLabel: 'My Notes',
      follow: 'Say how inconvenient each of these would be and how easy it would be to deal with. Give reasons.'
    },

    /* --------------------------------------------------------------- 4 */
    {
      id: 't4', type: 'reveal', num: 4, label: 'How would they feel?', sub: 'speculate',
      title: 'Say how the people might feel',
      rubric: 'Use the words from tasks 2 and 3 and your own ideas. Say what you think first, then open the panel to compare with a possible answer.',
      items: [
        { h: 'A person has spent 20 minutes in the cold wearing summer clothes.',
          t: 'Their face might feel numb and they might feel tingling in their fingers.' },
        { h: 'A person has slipped and fallen.',
          t: 'They might have a fractured bone, swelling in their ankle, or tingling in their arm if they landed on it.' },
        { h: 'A person is having an allergic reaction to something they ate.',
          t: 'They might have nausea, their face might be swollen and they might be feverish.' },
        { h: 'A person has bumped into furniture and hit their little toe.',
          t: 'The toe might feel numb or tingly.' },
        { h: 'A person has received very bad news.',
          t: 'They might feel dizzy and nauseated.' },
        { h: 'A person has run a marathon.',
          t: 'They might suffer from fatigue, have swelling in their feet and numbness in their fingers. They might also feel dizzy and nauseated.' }
      ],
      wordbank: [
        { w: 'dizziness', d: 'the unsteady, spinning feeling (noun)' },
        { w: 'dizzy', d: 'unsteady, as though the room is spinning (adjective)' },
        { w: 'fatigue', d: 'extreme tiredness (noun)' },
        { w: 'fever', d: 'a temperature above normal (noun)' },
        { w: 'feverish', d: 'hot and unwell (adjective)' },
        { w: 'fracture', d: 'a break or crack in a bone (noun)' },
        { w: 'fractured', d: 'broken or cracked (adjective)' },
        { w: 'nausea', d: 'the feeling that you might vomit (noun)' },
        { w: 'nauseated', d: 'feeling that you might vomit (adjective)' },
        { w: 'numb', d: 'unable to feel anything there (adjective)' },
        { w: 'numbness', d: 'loss of feeling (noun)' },
        { w: 'swelling', d: 'a part that has become bigger (noun)' },
        { w: 'swollen', d: 'bigger than normal (adjective)' },
        { w: 'tingling', d: 'pins and needles (noun)' },
        { w: 'tingly', d: 'feeling pins and needles (adjective)' }
      ]
    },

    /* --------------------------------------------------------------- 5 */
    {
      id: 't5', type: 'gapfill', num: 5, label: 'Treatment', sub: 'vocabulary',
      title: 'Complete the gaps with the right treatment',
      rubric: 'Choose a word for each gap and press Check on that line. A wrong line stays open, so you can try again.',
      sentTitle: 'Eight treatments in context',
      words: ['antibiotics', 'antiseptic', 'cast', 'dressing', 'IV fluids', 'plasters', 'prescription', 'stitches'],
      glosses: {
        antibiotics: 'medicine that clears a bacterial infection',
        antiseptic: 'a liquid that kills germs on the skin',
        cast: 'a rigid casing that holds a broken bone still',
        dressing: 'a covering placed over a wound',
        'IV fluids': 'liquid given straight into a vein',
        plasters: 'small adhesive strips for minor cuts',
        prescription: 'a doctor’s written order for medicine',
        stitches: 'thread used to close a deep cut'
      },
      sentences: [
        { n: 1, text: 'She fractured her wrist and had to wear a <b>______</b> for several weeks.', a: 'cast',
          why: 'the rigid casing that holds a broken bone still while it heals', hint: 'A fractured wrist needs something rigid for weeks.' },
        { n: 2, text: 'Having been ill for so long, he was dehydrated so doctors decided to administer <b>______</b>.', a: 'IV fluids',
          why: 'liquid given straight into a vein when someone is dehydrated', hint: 'Dehydration is treated with liquid given into a vein.' },
        { n: 3, text: 'I cut my hand pretty badly and had to get <b>______</b>.', a: 'stitches',
          why: 'the thread a doctor uses to close a deep cut', hint: 'A bad cut has to be held closed.' },
        { n: 4, text: 'A nurse changes the <b>______</b> on the wound every day to help it heal.', a: 'dressing',
          why: 'the covering placed over a wound and changed regularly', hint: 'Something that covers a wound and is changed daily.' },
        { n: 5, text: 'Please sterilize the wound with <b>______</b>.', a: 'antiseptic',
          why: 'the liquid that kills germs on a wound', hint: 'Sterilizing means killing germs.' },
        { n: 6, text: 'With four kids in the house, we go through an entire box of <b>______</b> every month because someone is always coming home with a scraped knee or a mystery cut.', a: 'plasters',
          why: 'the small adhesive strips you stick on a minor cut', hint: 'They come in a box and deal with scraped knees.' },
        { n: 7, text: 'She was prescribed a course of <b>______</b> to clear the infection before it could spread further.', a: 'antibiotics',
          why: 'the medicine that clears a bacterial infection', hint: 'You are prescribed a course of these for an infection.' },
        { n: 8, text: 'Antidepressants are <b>______</b> medications. This means a doctor must determine whether you need them, as you can’t buy them over the counter.', a: 'prescription',
          why: 'the word for medicine you can only get with a doctor’s written order', hint: 'The gap describes medicine you cannot buy over the counter.' }
      ]
    },

    /* --------------------------------------------------------------- 6 */
    {
      id: 't6', type: 'reveal', num: 6, label: 'What would they need?', sub: 'speculate',
      title: 'Say what treatment the people might need',
      rubric: 'Use the words from task 5 and your own ideas. Decide together first, then open the panel.',
      items: [
        { h: 'A person fell and cut their forehead.', t: 'They might need some antiseptic and a plaster, or stitches.' },
        { h: 'A person was bitten by a dog in the stomach.', t: 'They will need a dressing on the wound as well as a course of antibiotics.' },
        { h: 'An elderly person has a severe ear infection and has been feverish for several days.', t: 'They need antibiotics and they might need to be given IV fluids.' },
        { h: 'A person has burnt their hand badly.', t: 'They might need a non-stick dressing and prescription painkillers.' },
        { h: 'A person has an open fracture of the leg.', t: 'They will need stitches and antibiotics. After the wound heals, they will need to wear a cast.' }
      ],
      wordbank: [
        { w: 'antibiotics', d: 'medicine that clears a bacterial infection' },
        { w: 'antiseptic', d: 'a liquid that kills germs on the skin' },
        { w: 'cast', d: 'a rigid casing that holds a broken bone still' },
        { w: 'dressing', d: 'a covering placed over a wound' },
        { w: 'IV fluids', d: 'liquid given straight into a vein' },
        { w: 'plasters', d: 'small adhesive strips for minor cuts' },
        { w: 'prescription', d: 'a doctor’s written order for medicine' },
        { w: 'stitches', d: 'thread used to close a deep cut' }
      ],
      follow: 'Have you ever seen any of these treatments up close? What surprised you about it?'
    },

    /* --------------------------------------------------------------- 7 */
    {
      id: 't7', type: 'dialogue', num: 7, label: 'The conversation', sub: 'listen · 10 gaps',
      title: 'Mr Rossi and his doctor',
      rubric: 'Mr Rossi has recently been in a car accident and is now in hospital. Guess what is missing in each gap, press Check, then listen and finish it off.',
      seg: 0,
      lines: [
        { sp: 'D', t: 'Hello Mr Rossi. It’s good to see you again. How have you been?' },
        { sp: 'R', t: 'Not that great, doctor; I feel {1} whenever I try to stand up.' },
        { sp: 'D', t: 'Have you been eating and drinking properly?' },
        { sp: 'R', t: 'Not really. I feel {2} at the sight of food. I also feel this overwhelming {3} and I can barely get out of bed.' },
        { sp: 'D', t: 'In that case, we’ll start you on {4}.' },
        { sp: 'R', t: 'And what about my leg? The {5} has gotten worse, see? And I keep feeling this annoying {6} in my toes.' },
        { sp: 'D', t: 'That’s what I wanted to talk to you about. The scan we took this morning confirms that your leg is {7} because of a {8} just above your ankle.' },
        { sp: 'R', t: 'Oh no, that doesn’t sound good.' },
        { sp: 'D', t: 'Don’t worry, we’ll stabilize your leg with a {9}. But first, I’ll check the wound and ask the nurse to change your {10}.' },
        { sp: 'R', t: 'Thanks, doctor.' }
      ],
      gaps: [
        { n: 1, a: 'dizzy', hint: 'An adjective for the unsteady feeling that hits him when he stands up.' },
        { n: 2, a: 'nauseated', hint: 'An adjective for feeling sick, here at the sight of food.' },
        { n: 3, a: 'fatigue', hint: 'A noun for exhaustion heavy enough to keep him in bed.' },
        { n: 4, a: 'IV fluids', alt: ['iv fluids', 'fluids'], hint: 'What a patient who is not eating or drinking is given into a vein.' },
        { n: 5, a: 'swelling', hint: 'A noun: the leg has got bigger, and he can show it to the doctor.' },
        { n: 6, a: 'tingling', hint: 'A noun for the pins-and-needles feeling, here in his toes.' },
        { n: 7, a: 'swollen', hint: 'An adjective after “is”, describing the leg.' },
        { n: 8, a: 'fracture', hint: 'A noun for the break in the bone just above his ankle.' },
        { n: 9, a: 'cast', hint: 'The rigid thing that will stabilize a fractured leg.' },
        { n: 10, a: 'dressing', hint: 'What a nurse changes on a wound.' }
      ],
      follow: 'How many did you get before listening? Which gap had more than one sensible answer?'
    },

    /* --------------------------------------------------------------- 8 */
    {
      id: 't8', type: 'pairwork', num: 8, label: 'Role-play', sub: 'doctor & patient',
      title: 'Doctor and patient',
      rubric: 'Show one card at a time so each student sees only their own words. Talk about symptoms and treatment using the words on your card. Be creative and do not take it too seriously. Whoever uses all four words first wins, then swap roles and run the second role-play.',
      cards: {
        'Role-play 1 · Student A (doctor)': ['tingling', 'antiseptic', 'feverish', 'numb'],
        'Role-play 1 · Student B (patient)': ['antibiotics', 'fatigue', 'IV fluids', 'dressing'],
        'Role-play 2 · Student A (patient)': ['swelling', 'prescription', 'plaster', 'numbness'],
        'Role-play 2 · Student B (doctor)': ['stitches', 'dizzy', 'nauseated', 'cast']
      },
      examples: [
        'A: What seems to be the problem?',
        'B: There’s some swelling in my wrist.',
        'A: Ok, let me give you a prescription for some cream that will help with that.',
        'B: But I can’t move my wrist.',
        'A: I see. Please tell me what happened exactly.',
        'B: I slipped and fell, right hand down. But you see, I broke the arm last year and wore a cast for two months.'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 9 */
    {
      id: 't9', type: 'cardgame', num: 9, label: 'Guessing game', sub: '15 cards',
      title: 'Yes or no questions',
      rubric: 'Draw a card and show the word to Student A only. Student B asks yes or no questions until they can name it. Then draw the next card and swap roles.',
      words: ['antiseptic', 'antibiotics', 'dizziness', 'IV fluids', 'cast', 'fatigue', 'feverish', 'fracture',
              'nauseated', 'tingly', 'swelling', 'stitches', 'prescription', 'plaster', 'numb'],
      glosses: {
        antiseptic: 'a liquid that kills germs on the skin',
        antibiotics: 'medicine that clears a bacterial infection',
        dizziness: 'the unsteady, spinning feeling',
        'IV fluids': 'liquid given straight into a vein',
        cast: 'a rigid casing that holds a broken bone still',
        fatigue: 'extreme tiredness',
        feverish: 'hot and unwell, as if your temperature is up',
        fracture: 'a break or crack in a bone',
        nauseated: 'feeling that you might vomit',
        tingly: 'feeling pins and needles',
        swelling: 'a part of the body that has become bigger',
        stitches: 'thread used to close a deep cut',
        prescription: 'a doctor’s written order for medicine',
        plaster: 'a small adhesive strip for a minor cut',
        numb: 'unable to feel anything there'
      },
      example: [
        'A: Is it something you feel in your body?',
        'B: No.',
        'A: Do doctors provide it at the hospital?',
        'B: Yes.',
        'A: Do patients get it when they’re bleeding?',
        'B: Yes.',
        'A: Is it “dressing”?',
        'B: Yes.'
      ],
      follow: 'Which words were hardest to describe without saying them? Those are the ones to practise again.'
    },

    /* --------------------------------------------------------- revision */
    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '4 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'stories', type: 'discuss', sub: 'speaking or writing',
          title: 'Build a story from three words',
          rubric: 'Use the words in the order given to tell a logical story. Each one has to make sense as a sequence of events.',
          questions: [
            '<b>A.</b> cast &rarr; plaster &rarr; nauseated',
            '<b>B.</b> antibiotics &rarr; IV fluids &rarr; prescription',
            '<b>C.</b> tingling &rarr; nausea &rarr; antiseptic',
            '<b>D.</b> dressing &rarr; feverish &rarr; swelling'
          ],
          note: 'Example, using dizzy, stitches and numbness: Alessandro felt a bit dizzy and the next thing he knew, he was lying on the floor. His hand was bleeding, so he must have cut himself when he fell. He went to the hospital, where a doctor gave him stitches. Alessandro felt numbness in his hand afterwards.',
          noteLabel: 'My Stories'
        },
        {
          id: 'quiz', type: 'quiz', sub: 'two sets',
          title: 'Check yourself',
          rubric: 'The words in new contexts, then what the conversation said. Click an answer and the reason appears, for the key and for the option you picked. Reset and shuffle deals everything in a new order.',
          groups: [
            { h: 'The words in new contexts', items: [
              { q: 'After the injection my whole jaw went ______ and I could not feel my lip at all.',
                o: [ { t: 'numb', c: 1, w: 'Numb is the loss of sensation, which is exactly what the second half describes.' },
                     { t: 'dizzy', w: 'Dizzy is about balance, not about losing feeling in a part of the body.' },
                     { t: 'swollen', w: 'Swollen means bigger than normal. You can be swollen and still feel everything.' },
                     { t: 'feverish', w: 'Feverish is about temperature, which the sentence says nothing about.' } ] },
              { q: 'She could not walk because of the ______ in her knee.',
                o: [ { t: 'swelling', c: 1, w: 'The gap needs a noun after “the”, and swelling is the noun.' },
                     { t: 'swollen', w: 'Right idea, wrong form: swollen is the adjective, and “the swollen in her knee” does not work.' },
                     { t: 'tingly', w: 'An adjective, and the wrong meaning: tingly is pins and needles, not size.' },
                     { t: 'numb', w: 'An adjective, and numbness would not usually stop someone walking in this way.' } ] },
              { q: 'The wound was cleaned with ______ before the nurse put a dressing on it.',
                o: [ { t: 'antiseptic', c: 1, w: 'Antiseptic is what kills germs on the skin, so it is what you clean a wound with.' },
                     { t: 'antibiotics', w: 'Antibiotics are swallowed or injected to treat an infection. You do not clean a wound with them.' },
                     { t: 'IV fluids', w: 'IV fluids go into a vein for dehydration. Nothing to do with cleaning.' },
                     { t: 'plasters', w: 'Plasters cover a cut; they do not clean it.' } ] },
              { q: 'Which sentence uses <i>prescription</i> correctly?',
                o: [ { t: 'You need a prescription for these tablets.', c: 1, w: 'A prescription is the doctor’s written order that lets you get the medicine.' },
                     { t: 'The nurse put a fresh prescription on the cut.', w: 'What goes on a cut is a dressing.' },
                     { t: 'He wore a prescription for six weeks after the break.', w: 'What you wear after a break is a cast.' },
                     { t: 'They put four prescriptions in his hand at the hospital.', w: 'What closes a cut is stitches.' } ] },
              { q: 'He has been ______ since Tuesday: 38.5 degrees again this morning.',
                o: [ { t: 'feverish', c: 1, w: 'After “has been” the gap needs an adjective, and feverish is the adjective for a raised temperature.' },
                     { t: 'fever', w: 'Fever is the noun. You have a fever, but you are feverish.' },
                     { t: 'fatigue', w: 'A noun, and it means exhaustion rather than temperature.' },
                     { t: 'nausea', w: 'A noun, and it means the feeling of being about to vomit.' } ] },
              { q: 'Which pair are <b>both</b> nouns?',
                o: [ { t: 'nausea and dizziness', c: 1, w: 'Both are nouns. Their adjectives are nauseated and dizzy.' },
                     { t: 'nauseated and dizzy', w: 'Both of these are adjectives.' },
                     { t: 'numb and tingly', w: 'Both adjectives. The nouns are numbness and tingling.' },
                     { t: 'swollen and fractured', w: 'Both adjectives. The nouns are swelling and fracture.' } ] },
              { q: 'After the marathon she felt such ______ that she slept for twelve hours.',
                o: [ { t: 'fatigue', c: 1, w: '“Such” is followed by a noun, and fatigue is the noun for exhaustion that deep.' },
                     { t: 'fatigued', w: 'The adjective. You can feel fatigued, but not feel “such fatigued”.' },
                     { t: 'tingling', w: 'A noun, but it means pins and needles, which would not explain twelve hours of sleep.' },
                     { t: 'nausea', w: 'A noun, but it means feeling sick rather than being tired.' } ] },
              { q: 'Which word goes with a small, shallow cut on your finger?',
                o: [ { t: 'a plaster', c: 1, w: 'A plaster is the small adhesive strip used for exactly this kind of cut.' },
                     { t: 'a cast', w: 'A cast is for a broken bone, not for a cut.' },
                     { t: 'IV fluids', w: 'IV fluids are for dehydration, given into a vein.' },
                     { t: 'stitches', w: 'Stitches are for a deep cut that will not stay closed on its own.' } ] }
            ] },
            { h: 'What the conversation said', items: [
              { q: 'When does Mr Rossi feel dizzy?',
                o: [ { t: 'Whenever he tries to stand up.', c: 1, w: 'His first line: he feels dizzy whenever he tries to stand up.' },
                     { t: 'At the sight of food.', w: 'That is when he feels nauseated, not dizzy.' },
                     { t: 'When the nurse changes the dressing.', w: 'The dressing comes up at the end, with no mention of dizziness.' },
                     { t: 'Only at night.', w: 'Not said in the conversation.' } ] },
              { q: 'Why does the doctor start him on IV fluids?',
                o: [ { t: 'Because he has not been eating or drinking properly.', c: 1, w: 'The doctor asks about eating and drinking, hears that he has not been, and starts the fluids.' },
                     { t: 'To treat the fracture.', w: 'A fracture is stabilized with a cast, not with fluids.' },
                     { t: 'Because he is feverish.', w: 'A fever is never mentioned in the conversation.' },
                     { t: 'To stop the tingling in his toes.', w: 'The tingling is a symptom of the leg injury, and the fluids are not offered for it.' } ] },
              { q: 'What has got worse?',
                o: [ { t: 'The swelling in his leg.', c: 1, w: 'He points at it: the swelling has gotten worse, see?' },
                     { t: 'The fracture.', w: 'The fracture is what the scan found. He does not say it has got worse.' },
                     { t: 'The dressing.', w: 'A dressing is a covering; it is changed, not made worse.' },
                     { t: 'His appetite.', w: 'He talks about food, but that is nausea rather than something getting worse.' } ] },
              { q: 'What does the scan confirm?',
                o: [ { t: 'His leg is swollen because of a fracture just above the ankle.', c: 1, w: 'That is the doctor’s line after the scan: swollen, because of a fracture above the ankle.' },
                     { t: 'The ankle is only sprained.', w: 'The word used is fracture, which is a break, not a sprain.' },
                     { t: 'The bone has already healed.', w: 'The opposite: they still have to stabilize it.' },
                     { t: 'He needs stitches in his toes.', w: 'The toes are where he feels tingling. Stitches are not mentioned.' } ] },
              { q: 'How will the doctor stabilize the leg?',
                o: [ { t: 'With a cast.', c: 1, w: 'A cast holds the bone still, which is what stabilize means here.' },
                     { t: 'With a dressing.', w: 'The dressing covers the wound. The nurse changes it; it does not hold the bone.' },
                     { t: 'With stitches.', w: 'Stitches close a cut. They do not stabilize a bone.' },
                     { t: 'With IV fluids.', w: 'Those were for not eating or drinking.' } ] },
              { q: 'What will the nurse do?',
                o: [ { t: 'Change his dressing.', c: 1, w: 'The doctor will check the wound and ask the nurse to change the dressing.' },
                     { t: 'Put the cast on.', w: 'The cast is the doctor’s plan, and it comes after checking the wound.' },
                     { t: 'Take another scan.', w: 'The scan was taken that morning, before the conversation.' },
                     { t: 'Give him a prescription.', w: 'No prescription is mentioned in this conversation.' } ] }
            ] }
          ]
        },
        {
          id: 'talk', type: 'discuss', sub: 'new words',
          title: 'Discussion with the new vocabulary',
          rubric: 'Each question carries one of the new words. Use the word in your answer, and at least two more from the bank by the end of the round. Click a word to see what it means.',
          questions: [
            'Which is harder to work through, <span class="target">nausea</span> or <span class="target">dizziness</span>? Why?',
            'Do people where you live go to a doctor for a <span class="target">fever</span>, or wait it out?',
            'How easy is it to get <span class="target">antibiotics</span> where you live? Should it be easier or harder?',
            'What do people keep at home for small injuries: <span class="target">plasters</span>, <span class="target">antiseptic</span>, something else?',
            'Have you ever had to describe a symptom in another language? How did it go?',
            'Why do people ignore <span class="target">fatigue</span> for so long?',
            'Does a <span class="target">prescription</span> system protect people, or just slow them down?',
            'What would be hardest about wearing a <span class="target">cast</span> for six weeks?',
            'Which is harder to explain to a doctor, <span class="target">tingling</span> or <span class="target">numbness</span>?',
            'Should “I feel <span class="target">feverish</span>” be enough to stay home from work?'
          ],
          wordbank: [
            { w: 'sustain a fracture', d: 'formal: to get a break in a bone' },
            { w: 'a course of antibiotics', d: 'the full set of doses you are told to finish' },
            { w: 'over the counter', d: 'available without a prescription' },
            { w: 'administer IV fluids', d: 'formal: to give fluids into a vein' },
            { w: 'run a fever', d: 'to have a temperature above normal' },
            { w: 'suffer from fatigue', d: 'to be affected by extreme tiredness' },
            { w: 'get stitches', d: 'to have a cut closed with thread' },
            { w: 'change a dressing', d: 'to replace the covering on a wound' }
          ],
          noteLabel: 'My Notes'
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Symptoms first, then treatment, with pronunciation and word families.',
          entries: [
            { w: 'feverish', ipa: '/ˈfiː.vər.ɪʃ/', pos: 'adjective', d: 'hot and unwell, as if your temperature is up',
              ex: 'He has been feverish since Tuesday.', f: 'fever (n) · have a fever · run a fever' },
            { w: 'fever', ipa: '/ˈfiː.vər/', pos: 'noun', d: 'a body temperature above normal',
              ex: 'She is running a fever of 38.5.', f: 'feverish (adj)' },
            { w: 'dizzy', ipa: '/ˈdɪz.i/', pos: 'adjective', d: 'unsteady, as though the room is spinning',
              ex: 'I feel dizzy whenever I stand up.', f: 'dizziness (n)' },
            { w: 'dizziness', ipa: '/ˈdɪz.i.nəs/', pos: 'noun', d: 'the unsteady, spinning feeling',
              ex: 'Dizziness due to low blood sugar.', f: 'dizzy (adj)' },
            { w: 'numb', ipa: '/nʌm/', pos: 'adjective', d: 'unable to feel anything in that part of your body',
              ex: 'My legs feel numb after sitting so long.', f: 'numbness (n) · go numb' },
            { w: 'numbness', ipa: '/ˈnʌm.nəs/', pos: 'noun', d: 'loss of feeling in part of the body',
              ex: 'Numbness and tingling in the arm.', f: 'numb (adj)' },
            { w: 'nauseated', ipa: '/ˈnɔː.zi.eɪ.tɪd/', pos: 'adjective', d: 'feeling that you might vomit',
              ex: 'She felt nauseated at the smell of garlic.', f: 'nausea (n) · nauseating (adj: causing it)' },
            { w: 'nausea', ipa: '/ˈnɔː.zi.ə/', pos: 'noun', d: 'the feeling that you might vomit',
              ex: 'Nausea because of a smell you hate.', f: 'nauseated (adj)' },
            { w: 'tingling', ipa: '/ˈtɪŋ.ɡlɪŋ/', pos: 'noun, adjective', d: 'the pins-and-needles feeling',
              ex: 'A sharp tingling sensation shot down his arm.', f: 'tingly (adj) · tingle (v)' },
            { w: 'tingly', ipa: '/ˈtɪŋ.ɡli/', pos: 'adjective', d: 'feeling pins and needles',
              ex: 'A tingly nose due to allergies.', f: 'tingling (n)' },
            { w: 'swelling', ipa: '/ˈswel.ɪŋ/', pos: 'noun', d: 'a part of the body that has become bigger',
              ex: 'There is some swelling in your ankle.', f: 'swollen (adj) · swell (v)' },
            { w: 'swollen', ipa: '/ˈswəʊ.lən/', pos: 'adjective', d: 'bigger than normal, usually after an injury',
              ex: 'A swollen index finger.', f: 'swelling (n)' },
            { w: 'fracture', ipa: '/ˈfræk.tʃər/', pos: 'noun, verb', d: 'a break or crack in a bone',
              ex: 'She sustained a fracture to her arm.', f: 'fractured (adj) · an open fracture' },
            { w: 'fractured', ipa: '/ˈfræk.tʃəd/', pos: 'adjective', d: 'broken or cracked',
              ex: 'A fractured toe before a trip.', f: 'fracture (n, v)' },
            { w: 'fatigue', ipa: '/fəˈtiːɡ/', pos: 'noun', d: 'extreme tiredness that rest does not quickly fix',
              ex: 'A clear sign of his fatigue after the night shift.', f: 'fatigued (adj) · suffer from fatigue' },
            { w: 'cast', ipa: '/kɑːst/', pos: 'noun', d: 'a rigid casing that holds a broken bone still',
              ex: 'She had to wear a cast for several weeks.', f: 'put a leg in a cast · wear a cast' },
            { w: 'plaster', ipa: '/ˈplɑː.stər/', pos: 'noun', d: 'a small adhesive strip for a minor cut',
              ex: 'We go through a box of plasters every month.', f: 'US English: Band-Aid, adhesive bandage' },
            { w: 'stitches', ipa: '/ˈstɪtʃ.ɪz/', pos: 'noun, plural', d: 'thread used to close a deep cut',
              ex: 'I cut my hand badly and had to get stitches.', f: 'get stitches · have stitches out · stitch (v)' },
            { w: 'dressing', ipa: '/ˈdres.ɪŋ/', pos: 'noun', d: 'a covering placed over a wound',
              ex: 'A nurse changes the dressing every day.', f: 'change a dressing · a non-stick dressing' },
            { w: 'antiseptic', ipa: '/ˌæn.tiˈsep.tɪk/', pos: 'noun, adjective', d: 'a substance that kills germs on the skin',
              ex: 'Please sterilize the wound with antiseptic.', f: 'antiseptic cream · antiseptic wipes' },
            { w: 'antibiotics', ipa: '/ˌæn.ti.baɪˈɒt.ɪks/', pos: 'noun, plural', d: 'medicine that treats a bacterial infection',
              ex: 'She was prescribed a course of antibiotics.', f: 'a course of antibiotics · antibiotic (sing.)' },
            { w: 'IV fluids', ipa: '/ˌaɪˈviː ˈfluː.ɪdz/', pos: 'noun, plural', d: 'liquid given straight into a vein',
              ex: 'Doctors decided to administer IV fluids.', f: 'be on a drip · administer IV fluids' },
            { w: 'prescription', ipa: '/prɪˈskrɪp.ʃən/', pos: 'noun', d: 'a doctor’s written order for medicine',
              ex: 'Antidepressants are prescription medications.', f: 'prescribe (v) · prescription medication · over the counter (opp)' }
          ]
        }
      ]
    },

    /* -------------------------------------------------------- resources */
    {
      id: 'resources', type: 'resources', num: '↓', label: 'Lesson resources', sub: 'save as PDF',
      title: 'Lesson resources',
      rubric: 'Everything new from this lesson on one page. Download it as a PDF and send it to the learner.',
      sections: [
        { h: 'Target vocabulary', kind: 'vocab', from: 'vocab' },
        { h: 'Phrases to reuse', kind: 'list', items: [
          'sustain a fracture · have an open fracture',
          'be prescribed a course of antibiotics · finish the course',
          'administer IV fluids · be on a drip',
          'get stitches · have the stitches out',
          'change the dressing on a wound',
          'sterilize a wound with antiseptic',
          'buy something over the counter, without a prescription',
          'run a fever · feel feverish',
          'suffer from fatigue',
          'feel tingling in your fingers · have swelling in your ankle'
        ] },
        { h: 'Language patterns', kind: 'pairs', items: [
          ['Noun or adjective for the same symptom', 'swelling / swollen · nausea / nauseated · numbness / numb · dizziness / dizzy · fever / feverish'],
          ['have, feel or experience + symptom', 'have a fever · feel nauseated · experience dizziness'],
          ['might + infinitive, to speculate', 'They might have a fractured bone.'],
          ['due to / because of + noun', 'a tingly nose due to allergies'],
          ['be prescribed + treatment, passive', 'She was prescribed a course of antibiotics.'],
          ['so + adjective + that', 'He was so dehydrated that doctors administered IV fluids.'],
          ['having or experiencing + noun, as a topic', 'having a swollen index finger on your dominant hand']
        ] },
        { h: 'What the conversation said', kind: 'list', items: [
          'He feels dizzy whenever he tries to stand up, and nauseated at the sight of food.',
          'An overwhelming fatigue keeps him in bed, so the doctor starts him on IV fluids.',
          'The swelling in his leg has got worse and he feels tingling in his toes.',
          'The scan confirms the leg is swollen because of a fracture just above the ankle.',
          'The leg will be stabilized with a cast, and a nurse will change the dressing.'
        ] },
        { h: 'Practise this week', kind: 'list', items: [
          'Describe, in English, a minor injury you have seen this month, using three of the new words.',
          'Say each symptom pair aloud until the switch is automatic: swelling and swollen, nausea and nauseated, numbness and numb.',
          'Watch a hospital scene in a series with the subtitles on and note every symptom or treatment word you hear.'
        ] }
      ]
    }
  ],

  /* --------------------------------------- procedure notes for the guide */
  teacher: [
    { h: 'Before you start', b: ['Open this guide in its own tab and keep it on your screen only. The lesson tab is the one to share.',
      'Tasks 2, 3, 5 and 7 mark themselves and explain every wrong answer, so the student can drive.'] },
    { h: 'Task 2 · Extension', b: ['Ask what people do, or should do, when they are feverish, feel dizzy, have numb legs from sitting too long, are nauseated, feel tingling in their fingers, have swelling in a knee, suffer from fatigue, or think they have fractured a toe.'] },
    { h: 'Task 3 · Extension', b: ['Ask what else might cause: nausea, swelling in a finger, numbness and tingling in a limb, a tingly nose, dizziness.'] },
    { h: 'Task 6 · Extension', b: ['Ask whether students have been in similar situations and, if so, what treatment they underwent. Let them decline; some will not want to discuss it.'] },
    { h: 'Task 7 · The audio', b: ['Students guess the gaps before listening. The Check button marks what they have and keeps the wrong gaps open; Correct answers fills the rest in after the second listen.'] },
    { h: 'Task 8 · Setup', b: ['Use the card buttons so each student sees only their own words.',
      'Make sure each student takes both roles: run role-play 1, then swap for role-play 2.'] },
    { h: 'Task 9 · Setup', b: ['Draw a card and show the word to one student only, using the Show the word button.',
      'The other student asks yes or no questions until they can name it. Draw again and swap.'] },
    { h: 'Timing', b: ['Tasks 1 to 4: about 35 minutes. Tasks 5 to 7: about 30 minutes. Tasks 8 to 9: about 25 minutes.',
      'The story-building revision works well as homework. Send the learner the Lesson resources handout at the end.'] }
  ]
});
