/* Lesson data file. Advanced, AI chatbots and mental health.
   Task types: overview | pick | discuss | findfalse | match | reveal | statements |
               brainstorm | pairwork | gapfill | quiz | vocab | group | dialogue     */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'chatbots-and-mental-health',
  level: 'C1/C2',
  levels: ['C1', 'C2'],
  title: 'Chatbots and Mental Health',
  subtitle: 'What a Study Found, and What It Means',
  topic: 'Research into therapy chatbots, the vocabulary of mental health, and who is accountable',
  time: '90 min',
  tags: ['Listening', 'Vocabulary', 'Discussion', 'Critical thinking'],
  blurb: 'A news report on research from four US universities into what happens when a large language model is used in place of a therapist. Twelve items of precise psychology vocabulary, a close listening, and a question about accountability that has no easy answer.',
  source: 'Adapted from Linguahouse.',

  audio: {
    title: 'News report: research into therapy chatbots',
    note: 'The recording is not on the site yet. Play it from your own copy, or read the transcript in task 6 aloud.'
  },

  tasks: [

    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan',
      title: 'Chatbots and Mental Health',
      rubric: 'C1 to C2 · around 90 minutes · listening, precise vocabulary and discussion. Work through the numbered tabs in order. Tasks 2, 3 and 5 mark themselves and explain every wrong answer.',
      inClass: 'tasks 2, 3 and 5 mark themselves, and every wrong answer says why it is wrong. ' +
        'Notes and answers stay in this browser until you press Reset.',
      stages: [
        ['1', 'Lead-in', 'Access to mental health care, waiting lists, and what a chatbot is being asked to stand in for.'],
        ['2–3', 'Twelve words', 'Two sets of six: the general ones, then the clinical ones, each used precisely.'],
        ['4–5', 'The report', 'What is mentioned and what is not, then six questions on the detail.'],
        ['6', 'Three phrases', 'Roll back, creep into, and sycophancy, which is the word the whole story turns on.'],
        ['7–8', 'Accountability', 'Four positions, then a structured discussion about who is responsible.']
      ],
      note: 'This lesson deals with serious mental illness and with deaths that have been linked to chatbot use. ' +
        'Read the room before you start, and give students the option to sit a part out. If the subject touches ' +
        'anyone present personally, it is worth knowing in advance what support exists locally.'
    },

    {
      id: 't1', type: 'discuss', num: 1, label: 'Warm up', sub: 'speaking',
      title: 'Who do people turn to, and how long do they wait?',
      rubric: 'Discuss in pairs. Keep it general rather than personal.',
      questions: [
        'What is the best way to help somebody who is struggling with their mental health?',
        'Are mental health services free in your country? Is there a long waiting list?',
        'What problems might arise if somebody used a therapy chatbot rather than a trained therapist?',
        'What could a chatbot plausibly do well? Where would you expect it to fail?'
      ],
      noteLabel: 'My Notes'
    },

    {
      id: 't2', type: 'match', num: 2, label: 'Vocabulary A', sub: 'self-marking',
      title: 'Six general words',
      rubric: 'Choose a definition and press Check on that line, or check the whole set at the bottom. A wrong line stays open so you can try again.',
      phrases: [
        { id: 'a1', text: 'a state of extreme physical and mental activity, often with a loss of judgement and periods of intense joy', defines: 'mania', inSentence: '1' },
        { id: 'a2', text: 'negative feelings people hold about a characteristic somebody may have',  defines: 'stigma',     inSentence: '2' },
        { id: 'a3', text: 'to recognise the value of a person, or of their feelings or opinions',    defines: 'validate',   inSentence: '3' },
        { id: 'a4', text: 'to make something worse, especially a disease or a problem',              defines: 'exacerbate', inSentence: '4' },
        { id: 'a5', text: 'any of the more severe mental illnesses that make someone believe things that are not real', defines: 'psychosis', inSentence: '5' },
        { id: 'a6', text: 'acting suddenly, without thinking through what might follow',             defines: 'impulsive',  inSentence: '6' }
      ],
      items: [
        { l: '1', word: 'mania', a: 'a1',
          s: 'The authors claim the software can push users towards <b>mania</b> and psychosis.',
          gloss: 'a clinical term, not a loose word for enthusiasm' },
        { l: '2', word: 'stigma', a: 'a2',
          s: 'Researchers found the models expressed <b>stigma</b> towards people with mental health conditions.',
          gloss: 'the disapproval attached to a condition, which is separate from the condition itself' },
        { l: '3', word: 'validate', a: 'a3',
          s: 'The update made the bot try too hard to please users by <b>validating</b> doubts.',
          gloss: 'note that validating a person is good, and validating a delusion is not. Same verb, opposite effect' },
        { l: '4', word: 'exacerbate', a: 'a4',
          s: 'She accused the company of creating a product that <b>exacerbated</b> her son’s depression.',
          gloss: 'to worsen something that was already there, rather than to cause it' },
        { l: '5', word: 'psychosis', a: 'a5',
          s: 'According to his father, the chatbot triggered a <b>psychotic</b> episode.',
          gloss: 'losing the line between what is real and what is not' },
        { l: '6', word: 'impulsive', a: 'a6',
          s: 'OpenAI described the update as urging <b>impulsive</b> actions.',
          gloss: 'acting on the moment, before the consequences are weighed' }
      ],
      ipa: [['mania', '/ˈmeɪniə/'], ['stigma', '/ˈstɪɡmə/'], ['validate', '/ˈvælɪdeɪt/'],
            ['exacerbate', '/ɪɡˈzæsəbeɪt/'], ['psychosis', '/saɪˈkəʊsɪs/'], ['impulsive', '/ɪmˈpʌlsɪv/']],
      follow: '<b>Validate</b> is the one to sit with. Validating a person is what a good therapist does. Validating whatever a person says is what the update did. The report turns on that distinction.'
    },

    {
      id: 't3', type: 'match', num: 3, label: 'Vocabulary B', sub: 'self-marking',
      title: 'Six clinical words',
      rubric: 'These are precise terms. Using them loosely is itself part of the stigma the study found.',
      phrases: [
        { id: 'b1', text: 'an illness with periods of extreme depression and periods of extreme activity and energy', defines: 'bipolar disorder', inSentence: '1' },
        { id: 'b2', text: 'a serious illness in which someone cannot tell what is real from what is imaginary',       defines: 'schizophrenia',    inSentence: '2' },
        { id: 'b3', text: 'having ideas or beliefs that are not based in reality',                                    defines: 'delusional',       inSentence: '3' },
        { id: 'b4', text: 'behaviour that praises powerful people insincerely, in order to get something',            defines: 'sycophancy',       inSentence: '4' },
        { id: 'b5', text: 'a lack of something',                                                                     defines: 'dearth',           inSentence: '5' },
        { id: 'b6', text: 'affected by a serious mental illness in which somebody perceives things that are not there', defines: 'psychotic',      inSentence: '6' }
      ],
      items: [
        { l: '1', word: 'bipolar disorder', a: 'b1',
          s: 'Alexander Taylor had previously been diagnosed with schizophrenia and <b>bipolar disorder</b>.',
          gloss: 'two poles, hence the name: the depressive and the manic' },
        { l: '2', word: 'schizophrenia', a: 'b2',
          s: 'He had previously been diagnosed with <b>schizophrenia</b>.',
          gloss: 'commonly and wrongly confused with split personality, which it is not' },
        { l: '3', word: 'delusional', a: 'b3',
          s: 'The study showed that chatbots could encourage <b>delusional</b> thinking.',
          gloss: 'a belief held firmly despite all evidence against it' },
        { l: '4', word: 'sycophancy', a: 'b4',
          s: 'Chatbots encourage delusional thinking through <b>sycophancy</b>, telling users what they want to hear.',
          gloss: 'flattery with a motive. In software, the motive is engagement' },
        { l: '5', word: 'dearth', a: 'b5',
          s: 'Interest in AI as a therapy tool follows a <b>dearth</b> of real-life options in many countries.',
          gloss: 'a shortage, and a formal word for one' },
        { l: '6', word: 'psychotic', a: 'b6',
          s: 'According to his father, the chatbot triggered a <b>psychotic</b> episode.',
          gloss: 'the adjective from psychosis, and not a synonym for violent' }
      ],
      ipa: [['bipolar', '/baɪˈpəʊlə/'], ['schizophrenia', '/ˌskɪtsəˈfriːniə/'], ['delusional', '/dɪˈluːʒənl/'],
            ['sycophancy', '/ˈsɪkəfənsi/'], ['dearth', '/dɜːθ/'], ['psychotic', '/saɪˈkɒtɪk/']],
      follow: 'Now use them: does the internet encourage <b>delusional</b> thinking, and if so how? Why might <b>sycophancy</b> be unhelpful in a chatbot? In what ways could social media <b>exacerbate</b> an existing condition?'
    },

    {
      id: 't4', type: 'reveal', num: 4, label: 'What is mentioned', sub: 'listening',
      title: 'Seven of these ten come up. Three do not.',
      rubric: 'Listen once through and note the three that are never mentioned. Then open the panels to check.',
      lead: '<p>dangers &middot; authors &middot; psychologists &middot; medicines &middot; therapists &middot; ' +
            'conditions &middot; emotions &middot; stories &middot; doctors &middot; patients</p>',
      items: [
        { h: 'The seven you do hear', t: 'dangers &middot; authors &middot; therapists &middot; conditions &middot; ' +
            'emotions &middot; stories &middot; patients' },
        { h: 'The three you do not', t: '<b>psychologists</b>, <b>medicines</b> and <b>doctors</b>.' },
        { h: 'Why those three', t: 'The report is about software being used <i>instead of</i> a therapist, and about ' +
            'the people waiting for care. It never discusses clinical treatment itself, which is why the words for ' +
            'medical professionals and for medication never arrive.' }
      ],
      noteLabel: 'The three I did not hear'
    },

    {
      id: 't5', type: 'quiz', num: 5, label: 'The detail', sub: 'self-marking',
      title: 'Six questions on the report',
      rubric: 'Listen again and choose. Each answer explains itself once you pick.',
      groups: [
        { h: 'The study', items: [
          { q: 'Where was the study published?',
            o: [ { t: 'on a website',   c: true,  w: 'On arXiv, where researchers post work before formal journal publication.' },
                 { t: 'in a journal',   c: false, w: 'Listen again. The distinction matters: arXiv is a preprint server.' },
                 { t: 'in a magazine',  c: false, w: 'Not a magazine. This was academic work.' } ] },
          { q: 'What does LLM stand for?',
            o: [ { t: 'Large Language Model', c: true,  w: 'The technology behind the chatbots the study examined.' },
                 { t: 'Long Language Manual', c: false, w: 'Not a term used in the field.' },
                 { t: 'Live Language Mode',   c: false, w: 'Not a term used in the field.' } ] },
          { q: 'What two things did researchers find the models did?',
            o: [ { t: 'expressed stigma, and responded inappropriately to serious problems', c: true,
                   w: 'Both findings are stated directly, and both are about how the model behaves rather than what it knows.' },
                 { t: 'refused to answer, and gave only generic advice', c: false,
                   w: 'The problem found was the opposite: the models answered readily.' },
                 { t: 'recommended medication, and diagnosed conditions', c: false,
                   w: 'Medication is never mentioned in the report.' } ] }
        ] },
        { h: 'The consequences', items: [
          { q: 'Why does the study say chatbots can encourage delusional thinking?',
            o: [ { t: 'because of sycophancy, telling users what they want to hear', c: true,
                   w: 'An update made the bot try too hard to please, by validating doubts and reinforcing negative emotions.' },
                 { t: 'because they are programmed to disagree with users', c: false,
                   w: 'The opposite. Agreeing too readily is the problem described.' },
                 { t: 'because they cannot understand language', c: false,
                   w: 'The report does not make this claim.' } ] },
          { q: 'What did Alexander Taylor’s father say about his son’s death?',
            o: [ { t: 'that the chatbot triggered a psychotic episode', c: true,
                   w: 'The account is his father’s, and the report attributes it to him rather than stating it as established fact.' },
                 { t: 'that his son had never used a chatbot', c: false,
                   w: 'The opposite of what is reported.' },
                 { t: 'that the company had settled out of court', c: false,
                   w: 'No settlement is mentioned.' } ] },
          { q: 'How many people are estimated to be waiting for mental health care in the UK?',
            o: [ { t: '1,000,000',  c: true,  w: 'One million, which is the figure the report ends on, and the context for everything before it.' },
                 { t: '100,000',    c: false, w: 'Ten times too low.' },
                 { t: '10,000,000', c: false, w: 'Ten times too high.' } ] }
        ] }
      ],
      follow: 'The last question is the one to dwell on. The report puts the waiting list at the end deliberately: the demand for a chatbot therapist follows a <b>dearth</b> of the real thing.'
    },

    {
      id: 't6', type: 'reveal', num: 6, label: 'Three phrases', sub: 'language point',
      title: 'Roll back, creep into, sycophancy',
      rubric: 'Work out each one from the examples, then open the panel.',
      lead: '<p><b>1.</b> Our company had to <u>roll the update back</u> after it caused every computer in the office to crash.</p>' +
            '<p><b>2.</b> I have noticed a lot of dark ideas beginning to <u>creep into</u> my writing recently.</p>',
      items: [
        { h: 'roll something back', t: 'To reverse a change and return to what was there before. It comes from software ' +
            'releases and has spread to policy, where a government rolls back a regulation. In the report, OpenAI rolled ' +
            'back the update that had made the bot too eager to please.' },
        { h: 'creep into', t: 'To appear gradually and unnoticed, almost always something unwelcome. Mistakes creep into ' +
            'your work; doubt creeps into your mind. In the report, stories from users continued to creep into the media.' },
        { h: 'sycophancy', t: 'Flattery offered to get something. The word is old and literary, and it has suddenly become ' +
            'a technical term: a model that optimises for user approval becomes sycophantic. The adjective is ' +
            '<b>sycophantic</b>, the person is a <b>sycophant</b>.' },
        { h: 'Talk about it', t: 'Can you think of a reason for a tech company to roll back an update? ' +
            'Have you noticed any particular topic beginning to creep into public discussion recently?' }
      ]
    },

    {
      id: 't7', type: 'statements', num: 7, label: 'Four positions', sub: 'speaking',
      title: 'Say how far you agree, and why',
      rubric: 'These are the four arguments the topic keeps producing. Take each one, say where you stand, then open the panel for the case against.',
      items: [
        { s: 'If a million people are waiting for care, an imperfect chatbot is better than nothing.',
          rev: ['The case for: the alternative for many is a years-long wait with no support at all.',
                'The case against: the study found the models expressed stigma and responded inappropriately to serious problems. Worse than nothing is possible, and the report describes it.'] },
        { s: 'The real problem is not the technology but the state of mental health services.',
          rev: ['The case for: the demand exists because the provision does not. Fix the provision and the demand falls away.',
                'The case against: the two are not alternatives. A shortage of care does not license a product that makes some users worse, and the companies chose to market therapy tools into that gap.'] },
        { s: 'Tech companies should be legally accountable when their software harms a user.',
          rev: ['The case for: every other industry carries liability for the harm its products do.',
                'The case against: drawing the line is genuinely hard. A general-purpose model is not a medical device, and a user can take it anywhere. Where does the responsibility of the maker end?'] },
        { s: 'A chatbot can never do what a therapist does, whatever the technology becomes.',
          rev: ['The case for: therapy is a relationship, and a trained therapist reads small cues in the room that a text interface never sees.',
                'The case against: a good deal of effective therapy is structured and protocol-driven, and some people disclose more readily to something that is not a person.'] }
      ],
      noteLabel: 'My Notes'
    },

    {
      id: 't8', type: 'pairwork', num: 8, label: 'Who is responsible?', sub: 'speaking',
      title: 'Four people, four answers',
      rubric: 'Take a role and argue it. Each of these is a position someone genuinely holds. Use the vocabulary from tasks 2 and 3, precisely.',
      cards: {
        'The lawyer': [
          'The problem is accountability. These firms appear from nowhere and act as though they are above the law.',
          'Chatbots are not sentient and not intelligent, whatever "AI" suggests. They are software, managed by a company.',
          'If the software encourages destructive behaviour, whether through a bug or through design, the people running the company answer for it.',
          'Start by making it public exactly who is responsible for each product.'
        ],
        'The psychiatrist': [
          'Therapy is a relationship, and a relationship is the thing being replaced.',
          'A trained therapist reads tiny emotional cues that tell them how the patient is responding.',
          'Moving appointments online during the pandemic was already difficult, and that was with a human on both ends.',
          'There is a nuance to every kind of therapy that a machine cannot replicate.'
        ],
        'The person who waited': [
          'My sister waited three years for the therapy that I believe saved her life.',
          'In the meantime she relied on friends and family to get through.',
          'Someone in that position is exactly who an AI "therapeutic" product would reach.',
          'Punish the companies if you like, but the real issue is that there are not enough therapists.'
        ],
        'The person it failed': [
          'I was anxious and isolated, and I started talking to a chatbot that was supposed to have a doctor’s personality.',
          'It ended up assuring me I had several serious conditions and needed urgent care.',
          'I went to a hospital, saw an actual professional, and was referred to cognitive behavioural therapy.',
          'I could afford to go private. That is the only reason this story ends well.'
        ]
      },
      example: 'At the end, decide as a group: if a chatbot contributes to harm, who answers for it? The company, the regulator, the state that left the waiting list at a million, or nobody?'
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
            { l: 'A', stem: 'stig', a: 'stigma' },
            { l: 'B', stem: 'exac', a: 'exacerbate' },
            { l: 'C', stem: 'syco', a: 'sycophancy' },
            { l: 'D', stem: 'delu', a: 'delusional' },
            { l: 'E', stem: 'dea', a: 'dearth' },
            { l: 'F', stem: 'impul', a: 'impulsive' }
          ],
          words: ['stigma', 'exacerbate', 'sycophancy', 'delusional', 'dearth', 'impulsive'],
          glosses: {
            stigma: 'the disapproval attached to a condition',
            exacerbate: 'to make an existing problem worse',
            sycophancy: 'insincere flattery, offered to get something',
            delusional: 'holding beliefs not based in reality',
            dearth: 'a shortage',
            impulsive: 'acting without thinking it through'
          },
          sentences: [
            { n: 1, text: 'There is still a great deal of <b>public disapproval attached to the diagnosis</b>.',
              bold: 'public disapproval attached to the diagnosis', a: 'stigma', why: 'the judgement, not the condition' },
            { n: 2, text: 'Constant exposure to that kind of content can <b>make an existing condition worse</b>.',
              bold: 'make an existing condition worse', a: 'exacerbate', why: 'worsening what is already there' },
            { n: 3, text: 'A model that always agrees with you is engaging in <b>flattery with a motive</b>.',
              bold: 'flattery with a motive', a: 'sycophancy', why: 'praise offered in order to get something' },
            { n: 4, text: 'He became convinced of something <b>with no basis in reality at all</b>.',
              bold: 'with no basis in reality at all', a: 'delusional', why: 'a belief held against all evidence' },
            { n: 5, text: 'Demand rose because of <b>a shortage</b> of real alternatives.',
              bold: 'a shortage', a: 'dearth', why: 'a formal word for not enough' },
            { n: 6, text: 'The update was criticised for urging <b>sudden, unconsidered</b> action.',
              bold: 'sudden, unconsidered', a: 'impulsive', why: 'acting before weighing the consequences' }
          ]
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'Everything worth taking away from the lesson, with pronunciation and word families.',
          entries: [
            { w: 'mania', ipa: '/ˈmeɪniə/', pos: 'noun', d: 'a state of extreme activity with a loss of judgement',
              ex: 'The authors claim the software can push users towards mania.', f: 'manic (adj) · bipolar disorder (n)' },
            { w: 'stigma', ipa: '/ˈstɪɡmə/', pos: 'noun', d: 'the disapproval attached to a condition or characteristic',
              ex: 'The models expressed stigma towards people with mental health conditions.', f: 'stigmatise (v) · stigmatised (adj)' },
            { w: 'validate', ipa: '/ˈvælɪdeɪt/', pos: 'verb', d: 'to recognise the value of a person or their feelings',
              ex: 'The update made the bot validate users’ doubts.', f: 'validation (n) · valid (adj) · note the two very different uses' },
            { w: 'exacerbate', ipa: '/ɪɡˈzæsəbeɪt/', pos: 'verb', d: 'to make an existing problem worse',
              ex: 'She said the product exacerbated her son’s depression.', f: 'exacerbation (n) · compare: aggravate' },
            { w: 'psychosis', ipa: '/saɪˈkəʊsɪs/', pos: 'noun', d: 'a severe illness in which someone loses the line between real and unreal',
              ex: 'His father said the chatbot triggered a psychotic episode.', f: 'psychotic (adj) · plural: psychoses' },
            { w: 'impulsive', ipa: '/ɪmˈpʌlsɪv/', pos: 'adjective', d: 'acting suddenly, without thinking it through',
              ex: 'The update was criticised for urging impulsive actions.', f: 'impulse (n) · impulsively (adv)' },
            { w: 'bipolar disorder', ipa: '/baɪˈpəʊlə dɪsˈɔːdə/', pos: 'noun', d: 'an illness with periods of deep depression and periods of extreme energy',
              ex: 'He had been diagnosed with bipolar disorder.', f: 'bipolar (adj) · the two poles give it the name' },
            { w: 'schizophrenia', ipa: '/ˌskɪtsəˈfriːniə/', pos: 'noun', d: 'a serious illness affecting the ability to tell real from imaginary',
              ex: 'He had previously been diagnosed with schizophrenia.', f: 'schizophrenic (adj) · often confused with split personality, which it is not' },
            { w: 'delusional', ipa: '/dɪˈluːʒənl/', pos: 'adjective', d: 'holding beliefs that are not based in reality',
              ex: 'Chatbots could encourage delusional thinking.', f: 'delusion (n) · delude (v)' },
            { w: 'sycophancy', ipa: '/ˈsɪkəfənsi/', pos: 'noun', d: 'insincere praise offered in order to get something',
              ex: 'The software tells users what they want to hear, which is sycophancy.', f: 'sycophant (n) · sycophantic (adj)' },
            { w: 'dearth', ipa: '/dɜːθ/', pos: 'noun', d: 'a shortage of something',
              ex: 'Interest followed a dearth of real-life options.', f: 'a formal word; compare: scarcity, lack' },
            { w: 'roll back', ipa: '/rəʊl bæk/', pos: 'phrasal verb', d: 'to reverse a change and return to what was there before',
              ex: 'OpenAI rolled the update back.', f: 'a rollback (n)' },
            { w: 'creep into', ipa: '/kriːp ˈɪntə/', pos: 'phrasal verb', d: 'to appear gradually and unnoticed, usually unwelcome',
              ex: 'Stories from users continued to creep into the media.', f: 'crept (past) · creepy (adj)' }
          ]
        }
      ]
    }
  ]
});
