/* Lesson data file. Medical English, pre-intermediate.
   Task types: overview | pick | discuss | findfalse | match | reveal | statements |
               brainstorm | pairwork | gapfill | quiz | vocab | group | dialogue     */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'a-long-day',
  level: 'A2/B1',
  levels: ['A2', 'B1'],
  title: 'A Long Day',
  subtitle: 'Medical English · Shifts and Duties',
  topic: 'What a paramedic and a nurse actually do all day',
  time: '90 min',
  tags: ['Medical English', 'Listening', 'Vocabulary', 'Speaking'],
  blurb: 'A radio interview with Priya, a paramedic, and Ollie, a nurse. Students sort out who does what, listen for detail, build the collocations of hospital work, and finish by interviewing each other in role.',
  source: 'Adapted from Linguahouse.',

  audio: {
    title: 'Interview at Mendfield Hospital',
    tracks: [
      { label: 'The interview', src: 'media/a-long-day-1.mp3' },
      { label: 'Extension: the altered version', src: 'media/a-long-day-2.mp3' }
    ]
  },

  tasks: [

    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan',
      title: 'A Long Day',
      rubric: 'A2 to B1 · around 90 minutes · medical English, listening and speaking. Work through the numbered tabs in order. Tasks 2, 3, 4 and 5 mark themselves and explain every wrong answer. Both recordings are in the player at the top.',
      inClass: 'tasks 2, 3, 4 and 5 mark themselves, and every wrong answer says why it is wrong. ' +
        'Notes and answers stay in this browser until you press Reset.',
      stages: [
        ['1–2', 'Who does what', 'Students meet Priya and Ollie, then predict which of eight duties belongs to which of them.'],
        ['3', 'Listening for detail', 'Six statements to judge true, false or not given.'],
        ['4–5', 'The language of the job', 'The verbs that go with hospital duties, then six sentence frames for describing a routine.'],
        ['6–7', 'Saying it', 'Where the stress falls in those frames, then a list of duties for another profession.'],
        ['8–9', 'Speaking', 'Interview Priya and Ollie in role, then write and perform a conversation at a medical convention.']
      ],
      note: 'Tasks 2, 3 and 6 use the first recording in the player above. The second recording is the altered version for the extension activity in task 9: students listen and spot where it differs from what they heard the first time.'
    },

    {
      id: 't1', type: 'discuss', num: 1, label: 'Warm up', sub: 'speaking',
      title: 'Two people, two very different days',
      rubric: 'Before anyone listens, talk it through.',
      lead: '<p>Priya is a <b>paramedic</b>. She works from an ambulance. Ollie is a <b>nurse</b>. He works on a ward at Mendfield Hospital.</p>',
      questions: [
        'What sort of things does a paramedic do at work?',
        'What sort of things does a nurse do at work?',
        'Which of the two jobs would you find harder, and why?',
        'Do you know anyone who works in a hospital? What do they say about it?'
      ],
      noteLabel: 'My Notes'
    },

    {
      id: 't2', type: 'match', num: 2, label: 'Who does it?', sub: 'before you listen',
      title: 'Ollie, Priya, or neither?',
      rubric: 'Decide who does each thing, then listen and check. One of the eight belongs to neither of them, which is the point of that one.',
      phrases: [
        { id: 'w1', text: 'Ollie, the nurse',                 defines: 'Ollie',   inSentence: 'the ward' },
        { id: 'w2', text: 'Priya, the paramedic',             defines: 'Priya',   inSentence: 'the ambulance' },
        { id: 'w3', text: 'neither of them',                  defines: 'neither', inSentence: 'someone else' }
      ],
      items: [
        { l: '1', word: 'read reports', a: 'w1',
          s: 'Someone <b>reads reports</b> at the start of the shift to see how everyone is.',
          gloss: 'Ollie starts his day this way, so that he knows the state of every patient' },
        { l: '2', word: 'help patients eat', a: 'w1',
          s: 'Someone <b>helps patients eat</b> and have a shower.',
          gloss: 'ward work, which is Ollie' },
        { l: '3', word: 'check the ambulance', a: 'w2',
          s: 'Someone <b>checks the equipment in the ambulance</b>, the defibrillator and the stretcher.',
          gloss: 'Priya does this before she leaves the hospital' },
        { l: '4', word: 'give medication', a: 'w3',
          s: 'Someone <b>gives medication</b> to the patients on the ward.',
          gloss: 'this is the med pass, and other nurses do it, not Ollie' },
        { l: '5', word: 'fill out reports', a: 'w1',
          s: 'Someone <b>fills out reports</b> for the next shift before going home.',
          gloss: 'the last thing Ollie does each day' },
        { l: '6', word: 'respond to calls', a: 'w2',
          s: 'Someone <b>responds to calls</b>, eight to twelve of them in a shift.',
          gloss: 'that is most of Priya’s day' },
        { l: '7', word: 'provide first aid', a: 'w2',
          s: 'Someone <b>provides first aid</b> as soon as they arrive at the scene.',
          gloss: 'Priya, at every call she goes to' },
        { l: '8', word: 'explain treatment', a: 'w1',
          s: 'Someone <b>explains treatments</b> to patients and their relatives.',
          gloss: 'Ollie does this, though a doctor may do it too' }
      ],
      ipa: [['paramedic', '/ˌpærəˈmedɪk/'], ['nurse', '/nɜːs/'], ['stretcher', '/ˈstretʃə/'],
            ['defibrillator', '/diːˈfɪbrɪleɪtə/'], ['relatives', '/ˈrelətɪvz/']],
      follow: 'Number 4 is the trap. Ollie is a nurse, but the <b>med pass</b> is not his job. Not every nursing duty belongs to every nurse.'
    },

        {
      id: 't3', type: 'quiz', num: 3, label: 'True or false', sub: 'self-marking',
      title: 'Listen again. True, false, or not given?',
      rubric: 'Not given means the recording simply does not say. That is not the same as false. Each answer explains itself once you choose.',
      groups: [
        { h: 'Priya, the paramedic', items: [
          { q: 'Priya checks the ambulance first.',
            o: [ { t: 'True',      c: false, w: 'The bag comes first, then the ambulance.' },
                 { t: 'False',     c: true,  w: 'She checks her <b>bag</b> first, and the equipment in the ambulance after that.' },
                 { t: 'Not given', c: false, w: 'She does say the order, so the recording settles it.' } ] },
          { q: 'Priya responds to up to 12 calls every day.',
            o: [ { t: 'True',      c: true,  w: 'She says they usually have about eight to twelve in one shift.' },
                 { t: 'False',     c: false, w: 'Twelve is exactly the top of the range she gives.' },
                 { t: 'Not given', c: false, w: 'She gives the number herself.' } ] },
          { q: 'Priya always takes the patients to hospital.',
            o: [ { t: 'True',      c: false, w: 'She has a decision to make each time, so it is not always.' },
                 { t: 'False',     c: true,  w: 'She has to <b>decide</b> whether to transport the patient or not.' },
                 { t: 'Not given', c: false, w: 'She tells us about the decision, so it is given.' } ] }
        ] },
        { h: 'Ollie, the nurse', items: [
          { q: 'Ollie often works for 12 hours a day.',
            o: [ { t: 'True',      c: true,  w: 'He says his shift is often twelve hours long.' },
                 { t: 'False',     c: false, w: 'Twelve hours is exactly what he says.' },
                 { t: 'Not given', c: false, w: 'He states the length himself.' } ] },
          { q: 'Ollie sees all his patients every day.',
            o: [ { t: 'True',      c: true,  w: 'He says he sees all the patients and helps them eat and shower.' },
                 { t: 'False',     c: false, w: 'He uses the word <b>all</b> himself.' },
                 { t: 'Not given', c: false, w: 'It is given, in his own words.' } ] },
          { q: 'Ollie eats and has a shower at the hospital.',
            o: [ { t: 'True',      c: false, w: 'Listen again. Who is eating and showering in that sentence?' },
                 { t: 'False',     c: false, w: 'The recording does not deny it either. It simply never comes up.' },
                 { t: 'Not given', c: true,  w: 'He helps <b>patients</b> eat and shower. Whether he does either himself is never mentioned.' } ] }
        ] }
      ]
    },

    {
      id: 't4', type: 'gapfill', num: 4, label: 'Staff profiles', sub: 'self-marking',
      title: 'Complete the two profiles',
      rubric: 'These are the staff pages on the Mendfield Hospital website. Put each verb in the right place, in the right form.',
      formsTitle: 'Priya Anand, paramedic',
      forms: [
        { l: '1', s: 'Before she leaves the hospital, she {gap} her bag and the equipment in the ambulance.', a: 'checks', cue: 'check',
          why: 'she looks at it to make sure everything is there', hint: 'Third person singular, so it takes an s.' },
        { l: '2', s: 'She {gap} to up to 12 calls a day.', a: 'responds', cue: 'respond',
          why: 'respond to is the verb that goes with calls', hint: 'The preposition <b>to</b> after the gap is the clue.' },
        { l: '3', s: 'When she arrives and the place is safe, she {gap} first aid.', a: 'provides', cue: 'provide',
          why: 'provide first aid is the fixed phrase', hint: 'Not gives. There is a more formal verb that goes with first aid.' },
        { l: '4', s: 'Then she has to decide whether to {gap} the patient back to the hospital.', a: 'transport', cue: 'transport',
          why: 'after to, the verb has no ending', hint: 'An infinitive after <b>to</b>, so no s.' },
        { l: '5', s: 'Ollie reads and {gap} out reports.', a: 'fills', cue: 'fill',
          why: 'fill out a report is the phrasal verb for completing one', hint: 'Look at the word <b>out</b> straight after the gap.' },
        { l: '6', s: 'He doesn’t do the med pass, so he doesn’t {gap} medication to patients.', a: 'give', cue: 'give',
          why: 'after doesn’t the verb goes back to its plain form', hint: 'There is already a <b>doesn’t</b>, so the verb takes no s.' },
        { l: '7', s: 'He often {gap} blood for tests.', a: 'draws', cue: 'draw',
          why: 'draw blood is what English says, not take blood', hint: 'Third person singular of a verb that also means to pull.' },
        { l: '8', s: 'He also {gap} treatments to patients and their relatives.', a: 'explains', cue: 'explain',
          why: 'explain something to someone', hint: 'Third person singular, and the preposition after it is to.' }
      ]
    },

    {
      id: 't5', type: 'gapfill', num: 5, label: 'Routine phrases', sub: 'self-marking',
      title: 'Six ways to describe a working day',
      rubric: 'Each of these is a frame you can reuse for any job. Complete the missing part, then listen and check.',
      formsTitle: 'Complete the frames',
      forms: [
        { l: '1', s: 'The first {gap} I do is check my bag.', a: 'thing', cue: 'the opening frame',
          why: 'the first thing I do is, followed by a plain verb', hint: 'One word, and it is not task or job.' },
        { l: '2', s: 'I spend {gap} of my day helping people.', a: 'most', cue: 'proportion',
          why: 'spend most of my day doing something', hint: 'Not much. A word that means the larger part.' },
        { l: '3', s: 'Before I go home, I {gap} to check patient charts.', a: 'have', cue: 'obligation',
          why: 'have to for something the job requires', hint: 'Two words would be have to. The gap takes the first.' },
        { l: '4', s: 'My day {gap} with reading patient reports.', a: 'starts', cue: 'the opening frame',
          why: 'my day starts with, then a gerund', hint: 'Third person singular, and the preposition after it is with.' },
        { l: '5', s: 'It’s important for me {gap} know how everyone is.', a: 'to', cue: 'importance',
          why: 'it’s important for me to, then the plain verb', hint: 'One very short word.' },
        { l: '6', s: 'I’m {gap} for preparing patients for exams.', a: 'responsible', cue: 'duty',
          why: 'responsible for, then a gerund', hint: 'An adjective. It is what the whole lesson is about.' }
      ],
      follow: 'Swap your own job into all six frames. They work for any work at all, not only hospital work.'
    },

    {
      id: 't6', type: 'reveal', num: 6, label: 'Stress', sub: 'pronunciation',
      title: 'Where does the stress fall?',
      rubric: 'English does not give every word the same weight. Say each sentence aloud and decide which words carry the stress, then open the panel to check and drill it.',
      items: [
        { h: '1. The first thing I do is check my bag.', t: 'Stressed: <b>first</b>, <b>check</b>. Everything else is light.' },
        { h: '2. I spend most of my day helping people.', t: 'Stressed: <b>most</b>, <b>helping</b>.' },
        { h: '3. Before I go home, I have to check patient charts.', t: 'Stressed: <b>before</b>, <b>home</b>, <b>check</b>, <b>patient</b>.' },
        { h: '4. My day starts with reading patient reports.', t: 'Stressed: <b>starts</b>, <b>reading</b>, <b>patient</b>.' },
        { h: '5. It’s important to know how everyone is.', t: 'Stressed: <b>important</b>, <b>everyone</b>.' },
        { h: '6. I’m responsible for preparing patients for exams.', t: 'Stressed: <b>responsible</b>, <b>preparing</b>, <b>exams</b>.' },
        { h: 'The pattern', t: 'The stress lands on the words carrying the information: what you do and to whom. Grammar words such as of, for, to and is stay light. That is why a sentence can be long and still sound quick.' }
      ]
    },

    {
      id: 't7', type: 'brainstorm', num: 7, label: 'Another job', sub: 'preparation',
      title: 'Choose a profession and list its duties',
      rubric: 'Pick one and write down everything that person does in a day. Use the verbs from task 4.',
      prompt: 'My list',
      showBtn: 'Show some possible duties', hideBtn: 'Hide the duties',
      placeholder: 'One duty per line …',
      lead: '<p>Choose one: <b>doctor · ambulance driver · pharmacist · psychologist · surgeon</b></p>',
      revealTitle: 'Some possible answers',
      reveal: [
        'Doctor: see patients, draw blood, explain treatments to patients and relatives.',
        'Ambulance driver: respond to calls, check the ambulance, transport patients.',
        'Pharmacist: give medication to patients, assess patients, fill out reports.',
        'Psychologist: see patients, explain treatments, help patients with their problems.',
        'Surgeon: prepare for surgery, operate on patients, explain treatments to relatives.'
      ]
    },

    {
      id: 't8', type: 'pairwork', num: 8, label: 'Interviews', sub: 'speaking',
      title: 'Interview Priya, then Ollie',
      rubric: 'Student A interviews Priya, played by Student B. Then swap, and Student B interviews Ollie. You will have to invent most of the answers, which is the point: use the frames from task 5.',
      cards: {
        'Student A asks Priya': [
          'What is your favourite thing about your job?',
          'What time do you usually start? And finish?',
          'Who do you work with?',
          'How often do you take a day off?',
          'One question of your own.'
        ],
        'Student B asks Ollie': [
          'How many patients do you have?',
          'Who is your favourite patient at the moment, and what do they do?',
          'What is the best part of your job? And the worst?',
          'Do you have time to eat or sleep during your shift?',
          'One question of your own.'
        ]
      },
      example: 'Answer in full sentences. "My day starts with reading patient reports" is worth more than "reports".'
    },

    {
      id: 't9', type: 'discuss', num: 9, label: 'At the convention', sub: 'writing & speaking',
      title: 'Write a conversation, then perform it',
      rubric: 'In pairs, imagine you meet at a medical convention. Choose a different profession each, and write the dialogue between you. Then practise it and perform it.',
      questions: [
        'Introduce yourselves.',
        'Describe your routine: your tasks, your day, your shift.',
        'Say what you like and do not like about the job.',
        'Say where you work and who you work with.',
        'Say what you like doing outside work.'
      ],
      noteLabel: 'Our dialogue'
    },

    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '2 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'rev', type: 'gapfill', sub: 'self-marking',
          title: 'Complete the words, then choose the right one',
          rubric: 'First complete the five words and press Check words. Then choose the verb that fits each sentence.',
          stemsTitle: 'Complete the words',
          stems: [
            { l: 'A', stem: 'para', a: 'paramedic' },
            { l: 'B', stem: 'stret', a: 'stretcher' },
            { l: 'C', stem: 'rela', a: 'relatives' },
            { l: 'D', stem: 'shi', a: 'shift' },
            { l: 'E', stem: 'treat', a: 'treatment' }
          ],
          words: ['checks', 'responds', 'provides', 'transports', 'draws'],
          glosses: {
            checks: 'looks at something to be sure it is right',
            responds: 'goes when called',
            provides: 'gives, in a formal sense',
            transports: 'carries someone from one place to another',
            draws: 'takes blood for testing'
          },
          sentences: [
            { n: 1, text: 'She <b>goes out when the emergency line rings</b>, up to twelve times a shift.',
              bold: 'goes out when the emergency line rings', a: 'responds', why: 'exactly what respond to a call means' },
            { n: 2, text: 'He <b>takes blood</b> from patients for testing.',
              bold: 'takes blood', a: 'draws', why: 'the verb English uses for blood' },
            { n: 3, text: 'She <b>looks over</b> her bag and the equipment before she leaves.',
              bold: 'looks over', a: 'checks', why: 'making sure everything is there and working' },
            { n: 4, text: 'At the scene, she <b>gives</b> first aid.',
              bold: 'gives', a: 'provides', why: 'the formal verb that goes with first aid' },
            { n: 5, text: 'The ambulance <b>carries</b> the patient back to the hospital.',
              bold: 'carries', a: 'transports', why: 'moving a patient from one place to another' }
          ]
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Everything worth taking away from the lesson, with pronunciation and word families.',
          entries: [
            { w: 'paramedic', ipa: '/ˌpærəˈmedɪk/', pos: 'noun', d: 'someone trained to give emergency care, usually from an ambulance',
              ex: 'The paramedic arrived four minutes after the call.', f: 'paramedical (adj)' },
            { w: 'shift', ipa: '/ʃɪft/', pos: 'noun', d: 'the block of hours you work',
              ex: 'His shift is often twelve hours long.', f: 'the night shift · shift work' },
            { w: 'respond to a call', ipa: '/rɪˈspɒnd tə ə kɔːl/', pos: 'phrase', d: 'to go out when the emergency line rings',
              ex: 'She responds to about ten calls a shift.', f: 'response (n) · responsive (adj)' },
            { w: 'provide first aid', ipa: '/prəˈvaɪd fɜːst eɪd/', pos: 'phrase', d: 'to give emergency care at the scene',
              ex: 'At each call, I provide first aid.', f: 'provision (n) · provider (n)' },
            { w: 'transport a patient', ipa: '/ˈtrænspɔːt ə ˈpeɪʃnt/', pos: 'phrase', d: 'to take them to hospital',
              ex: 'She decides whether to transport the patient or not.', f: 'transport (n) · transportation (n)' },
            { w: 'draw blood', ipa: '/drɔː blʌd/', pos: 'phrase', d: 'to take blood for testing',
              ex: 'He draws blood for tests when necessary.', f: 'a blood draw (n)' },
            { w: 'fill out a report', ipa: '/fɪl aʊt ə rɪˈpɔːt/', pos: 'phrase', d: 'to complete it in writing',
              ex: 'Before I go home, I fill out reports for the next shift.', f: 'also fill in a form' },
            { w: 'the med pass', ipa: '/ðə med pɑːs/', pos: 'noun', d: 'the round where medication is given out to patients',
              ex: 'Ollie does not do the med pass. Other nurses do that.', f: 'medication (n)' },
            { w: 'stretcher', ipa: '/ˈstretʃə/', pos: 'noun', d: 'the flat frame used to carry someone who cannot walk',
              ex: 'The defibrillator and the stretcher are both in the ambulance.', f: 'stretcher-bearer (n)' },
            { w: 'relatives', ipa: '/ˈrelətɪvz/', pos: 'noun', d: 'members of someone’s family',
              ex: 'He explains treatments to patients and their relatives.', f: 'relative (sing) · related (adj)' },
            { w: 'be responsible for', ipa: '/bi rɪˈspɒnsəbl fɔː/', pos: 'phrase', d: 'to have it as your duty',
              ex: 'I am responsible for preparing patients for exams.', f: 'responsibility (n) · responsibly (adv)' }
          ]
        }
      ]
    }
  ]
});
