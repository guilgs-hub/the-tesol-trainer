/* Lesson data file. See lessons/why-are-we-late.js for the full task-type list. */

window.TTL_LESSONS = window.TTL_LESSONS || [];
window.TTL_LESSONS.push({
  id: 'beyond-resolutions',
  level: 'C1',
  title: 'Beyond Resolutions',
  topic: 'New Year’s resolutions, goals and habits',
  time: '90 min',
  tags: ['Video', 'Collocations', 'Idioms', 'Speaking'],
  blurb: 'Goals, habits and resolutions, and what to do when they fall apart. Students build three collocation sets, watch street interviews about New Year’s resolutions, learn eight idioms for sticking at something, and give advice to four people who have lost their way.',
  source: 'Adapted from the ESL Brains worksheet “Beyond resolutions”.',
  video: {
    id: '9wxMGWomwDQ',
    url: 'https://youtu.be/9wxMGWomwDQ',
    title: 'New Year’s resolutions: street interviews',
    segments: [
      { label: 'Watch to 2:40', from: 0, to: 160 },
      { label: 'Full video', from: 0, to: 0 }
    ]
  },

  tasks: [
    /* ---------------------------------------------------------- overview */
    {
      id: 'overview', type: 'overview', num: '·', label: 'Overview', sub: 'plan & video',
      title: 'Beyond Resolutions',
      rubric: 'C1 · around 90 minutes · collocations, video and discussion. Work through the numbered tabs in order. Tasks 1 and 5 mark themselves, and every Check button will show the answer if you press it with nothing chosen, or twice on the same wrong answer.',
      stages: [
        ['1–2', 'Collocations and warm-up', 'Three spidergrams for goal, habit and resolution, then resolutions for six moments in life.'],
        ['3–4', 'Video and response', 'Street interviews to 2:40, then four questions about resolutions and start dates.'],
        ['5–6', 'Eight idioms', 'Choose the right word in each tip, then argue with three of the tips.'],
        ['7–8', 'Advice and alternatives', 'Four people who have lost their way, then six alternatives to resolutions.'],
        ['9', 'Three sayings', 'New year, new me. New year, same me. New year, new excuses.'],
        ['R', 'Revision', 'Eight dialogues to answer in writing, a quiz that reshuffles, discussion with the new words, and the vocabulary bank.'],
        ['↓', 'Lesson resources', 'A summary of everything new, ready to save as a PDF for the learner.']
      ]
    },

    /* --------------------------------------------------------------- 1 */
    {
      id: 't1', type: 'spidergram', num: 1, label: 'Collocations', sub: 'lead-in · video',
      title: 'Goal, habit or resolution?',
      rubric: 'Each set of verbs goes with one noun. Type the noun in the middle and press Check. Then add one more verb of your own in the dashed box. The video for task 3 is cued up here too.',
      seg: 0,
      grams: [
        { id: 'g1', noun: 'habit', verbs: ['pick up', 'kick', 'get out of'], extra: 'adopt',
          why: 'You pick up, kick, get out of or adopt a habit: something you do repeatedly, without deciding each time.',
          hint: 'All three verbs are about starting or stopping something you do automatically.' },
        { id: 'g2', noun: 'goal', verbs: ['pursue', 'give up', 'work towards'], extra: 'achieve',
          why: 'You pursue, give up, work towards or achieve a goal: the result you are aiming at.',
          hint: 'All three verbs are about something you aim at over a long stretch of time.' },
        { id: 'g3', noun: 'resolution', verbs: ['make', 'break', 'revisit'], extra: 'stick to',
          why: 'You make, break, revisit or stick to a resolution: a firm decision to do or stop doing something.',
          hint: 'You make this one and you can break it. It is the New Year word.' }
      ],
      noteLabel: 'My Notes',
      follow: 'Use one collocation from each set to say three things you are pleased about from the year that is ending, or has just ended.'
    },

    /* --------------------------------------------------------------- 2 */
    {
      id: 't2', type: 'discuss', num: 2, label: 'When people resolve', sub: 'speaking',
      title: 'Give an example of a resolution for each moment',
      rubric: 'One resolution people might realistically make in each situation. Say who the person is and what changes for them.',
      questions: [
        'on New Year’s Day',
        'on Monday',
        'when they start a new job',
        'when they move to a new place',
        'when they start a family',
        'when they come back from holiday'
      ],
      noteLabel: 'My Notes',
      note: 'Which of these six is the weakest moment for a resolution, in your experience?'
    },

    /* --------------------------------------------------------------- 3 */
    {
      id: 't3', type: 'reveal', num: 3, label: 'The interviews', sub: 'watch · to 2:40',
      title: 'How does everyone feel about resolutions?',
      rubric: 'Watch to 2:40 and say how the interviewer and the people he talks to feel about New Year’s resolutions. Say your answer first, then open the panel.',
      seg: 0,
      items: [
        { h: 'A possible answer',
          t: 'The interviewer seems genuinely interested in people’s resolutions and wants to help them take the first step towards achieving their goals. The people have different resolutions, ranging from small changes to bigger goals, but they all seem to be taking them seriously.' }
      ],
      noteLabel: 'My Notes',
      follow: 'Whose resolution in the video sounded most likely to survive February?'
    },

    /* --------------------------------------------------------------- 4 */
    {
      id: 't4', type: 'discuss', num: 4, label: 'Discussion', sub: 'after watching',
      title: 'Discuss the questions',
      rubric: 'Take them one at a time. The video is still cued above if you want to check something.',
      seg: 0,
      questions: [
        'Have you ever made resolutions similar to those in the video?',
        'What is your experience with New Year’s resolutions? How do you feel about them?',
        'Look at two resolutions from the video. What could be the first step towards achieving each goal? <b>Doing five pull-ups</b> and <b>being a good father</b>.',
        'Is having a specific start date, 1st January for instance, helpful for achieving a goal or adopting a habit? Why, or why not?'
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 5 */
    {
      id: 't5', type: 'choose', num: 5, label: 'Choose the word', sub: 'idioms',
      title: 'Choose the correct word in each tip',
      rubric: 'Click an option, then press Check on that line. A wrong choice explains itself and stays open; press Check again on the same answer and it shows you the right one.',
      items: [
        { l: 'A', s: 'If you tend to get {opt}, create a vision board and put it somewhere visible to remind yourself why your goal matters.',
          opts: ['sidetracked', 'sidelined', 'backtracked'], a: 'sidetracked',
          why: 'get sidetracked = become distracted from what you originally set out to do.',
          wrong: { sidelined: 'Sidelined means pushed out of an activity by someone else, the way a player is left out of a team.',
                   backtracked: 'Backtracked means went back on something you said or did, or retraced your steps.' } },
        { l: 'B', s: 'To help you stay the {opt}, join a community of people working towards similar goals.',
          opts: ['lane', 'course', 'path'], a: 'course',
          why: 'stay the course = keep going despite difficulties or setbacks.',
          wrong: { lane: '“Stay in your lane” exists, but it means keep to your own business, and “stay the lane” is not an expression.',
                   path: 'You can stay on a path, but the fixed expression for keeping going is stay the course.' } },
        { l: 'C', s: 'Make a list of small achievements and victories to look back at when you hit a {opt}.',
          opts: ['slump', 'dip', 'slide'], a: 'slump',
          why: 'hit a slump = go through a period when your motivation, energy or progress drops.',
          wrong: { dip: 'You can talk about a dip in motivation, but the fixed phrase with hit is hit a slump.',
                   slide: 'A slide suggests a steady decline, and “hit a slide” is not an expression.' } },
        { l: 'D', s: '{opt} things up when your routine becomes boring by trying a different approach or way of doing things.',
          opts: ['Stir', 'Shake', 'Wind'], a: 'Shake',
          why: 'shake things up = make changes to a routine so that it feels different or more interesting.',
          wrong: { Stir: 'You stir things up when you deliberately cause trouble or an argument, which is not the idea here.',
                   Wind: 'Wind up means annoy someone, or bring something to an end. Neither fits.' } },
        { l: 'E', s: 'Commit {opt} small, manageable steps instead of trying to change your entire life overnight.',
          opts: ['to', 'on', 'for'], a: 'to',
          why: 'commit to something = make a firm decision to do it and give it time and effort.',
          wrong: { on: 'Commit does not take “on”. You commit to a plan, a person or a course of action.',
                   for: 'Commit does not take “for” either. The preposition is to.' } },
        { l: 'F', s: '{opt} your mind to something you genuinely care about, rather than something you feel you should achieve.',
          opts: ['Put', 'Get', 'Set'], a: 'Set',
          why: 'set your mind to something = decide you are going to achieve it, and be determined about it.',
          wrong: { Put: '“If you put your mind to it” is a real expression, but the one in this tip, and the usual one with a goal you care about, is set your mind to.',
                   Get: '“Get your mind to” is not an expression. You can get your head around something.' } },
        { l: 'G', s: 'If you fall behind and find it hard to get back on {opt}, take a break and don’t think about your resolution for a while.',
          opts: ['train', 'track', 'trail'], a: 'track',
          why: 'get back on track = return to your plan, or start making progress again after a setback.',
          wrong: { train: 'A train is the vehicle. The image here is the track you were following.',
                   trail: 'You can be on the trail of something you are hunting for, but the fixed phrase is get back on track.' } },
        { l: 'H', s: 'If at some point your resolution feels too difficult to keep, it’s OK to {opt} in the towel.',
          opts: ['throw', 'give', 'put'], a: 'throw',
          why: 'throw in the towel = stop trying because something seems too difficult. It comes from boxing, where a trainer threw a towel into the ring to stop the fight.',
          wrong: { give: 'Give in means surrender, and it works on its own, but the idiom with towel is throw in the towel.',
                   put: 'Put in has plenty of meanings, but not this one.' } }
      ],
      follow: 'Read each tip again with the right word in place. Which one sounds most like advice you would actually follow?'
    },

    /* --------------------------------------------------------------- 6 */
    {
      id: 't6', type: 'discuss', num: 6, label: 'The tips', sub: 'react',
      title: 'Choose three tips and comment on them',
      rubric: 'Pick three you like or dislike and say why. Use the phrase itself in what you say. Click a phrase below to check what it means.',
      questions: [
        'If you tend to <b>get sidetracked</b>, create a vision board and put it somewhere visible to remind yourself why your goal matters.',
        'To help you <b>stay the course</b>, join a community of people working towards similar goals.',
        'Make a list of small achievements and victories to look back at when you <b>hit a slump</b>.',
        '<b>Shake things up</b> when your routine becomes boring by trying a different approach or way of doing things.',
        '<b>Commit to</b> small, manageable steps instead of trying to change your entire life overnight.',
        '<b>Set your mind to</b> something you genuinely care about, rather than something you feel you should achieve.',
        'If you fall behind and find it hard to <b>get back on track</b>, take a break and don’t think about your resolution for a while.',
        'If at some point your resolution feels too difficult to keep, it’s OK to <b>throw in the towel</b>.'
      ],
      wordbank: [
        { w: 'get sidetracked', d: 'become distracted from what you originally set out to do' },
        { w: 'stay the course', d: 'keep going despite difficulties or setbacks' },
        { w: 'hit a slump', d: 'go through a period when motivation, energy or progress drops' },
        { w: 'shake things up', d: 'make changes to a routine so that it feels different or more interesting' },
        { w: 'commit to', d: 'make a firm decision to do something and give it time and effort' },
        { w: 'set your mind to', d: 'decide you are going to achieve something and be determined about it' },
        { w: 'get back on track', d: 'return to your plan, or start making progress again after a setback' },
        { w: 'throw in the towel', d: 'stop trying because something seems too difficult' }
      ],
      noteLabel: 'My Notes'
    },

    /* --------------------------------------------------------------- 7 */
    {
      id: 't7', type: 'discuss', num: 7, label: 'Give advice', sub: 'four people',
      title: 'What would you say to each of them?',
      rubric: 'Four people have asked you for advice. Use the phrases from task 5 in what you tell them, and be specific about the first step they should take.',
      questions: [
        '<b>Olivia</b> has resolved to read 30 books this year. She used to love reading, but now she finds it difficult to concentrate on a long text. She usually ends up scrolling through social media instead.',
        '<b>Mia</b> has set herself a goal of saving enough money to travel around Japan. She is enthusiastic at the beginning of each month, but somehow always ends up spending her savings on clothes or eating out.',
        '<b>Thomas</b> has decided to learn Italian. He has bought a textbook, signed up for an online course and downloaded several apps. But now he struggles to find time for any of them.',
        '<b>Jack</b> promised himself he would cook more meals at home this year. Things went well for the first two weeks, but then he had a particularly stressful week at work and ordered takeaway every evening. Now he does not feel motivated to stick to his promise.'
      ],
      wordbank: [
        { w: 'commit to', d: 'make a firm decision to do something and give it time and effort' },
        { w: 'get back on track', d: 'return to your plan, or start making progress again after a setback' },
        { w: 'get sidetracked', d: 'become distracted from what you originally set out to do' },
        { w: 'hit a slump', d: 'go through a period when motivation, energy or progress drops' },
        { w: 'set your mind to', d: 'decide you are going to achieve something and be determined about it' },
        { w: 'shake things up', d: 'make changes to a routine so that it feels different or more interesting' },
        { w: 'stay the course', d: 'keep going despite difficulties or setbacks' },
        { w: 'throw in the towel', d: 'stop trying because something seems too difficult' }
      ],
      noteLabel: 'My Advice',
      note: 'Whose problem is the easiest to fix, and whose is the hardest? Say why.'
    },

    /* --------------------------------------------------------------- 8 */
    {
      id: 't8', type: 'discuss', num: 8, label: 'Alternatives', sub: 'weigh them up',
      title: 'Six alternatives to New Year’s resolutions',
      rubric: 'Name one advantage and one disadvantage of each. Then say whether you would like to try any of them, and why.',
      questions: [
        '<b>Word of the year</b> &mdash; selecting a word that reflects one goal or value you want to focus on in the new year',
        '<b>Monthly resolutions</b> &mdash; setting goals for just one month at a time',
        '<b>The “to-don’t” list</b> &mdash; listing things you want to stop doing',
        '<b>Person of the year</b> &mdash; choosing a specific person in your life you would like to invest more time and energy in',
        '<b>Bingo cards</b> &mdash; creating a grid of fun, low-pressure experiences or mini-goals and checking them off',
        '<b>Saying “no” more often</b>'
      ],
      noteLabel: 'My Notes',
      note: 'For whichever one you would try: how would you put it into practice next week, not next year?'
    },

    /* --------------------------------------------------------------- 9 */
    {
      id: 't9', type: 'reveal', num: 9, label: 'Three sayings', sub: 'discuss',
      title: 'New year, …',
      rubric: 'Explain what you think each saying expresses, then open the panel to compare.',
      items: [
        { h: '“New year, new me”', t: 'You see a new year as a chance to change yourself and develop new habits.' },
        { h: '“New year, same me”', t: 'You do not feel the need to change just because a new year has started.' },
        { h: '“New year, new excuses”', t: 'You make plans to change but keep finding reasons not to take action.' }
      ],
      noteLabel: 'My Notes',
      follow: 'Which saying resonates with you most, and why? Then finish “New year, …” with your own idea about yourself or the year ahead.'
    },

    /* --------------------------------------------------------- revision */
    {
      id: 'revision', type: 'group', num: 'R', label: 'Revision', sub: '4 sections',
      title: 'Revision',
      rubric: 'Open one section at a time.',
      children: [
        {
          id: 'dialogues', type: 'respond', sub: 'writing',
          title: 'Answer each line with a different phrase',
          rubric: 'Write b’s reply to each line, using a different phrase from the bank each time and at least ten words. The bank ticks phrases off as you use them.',
          minWords: 10,
          phrases: [
            { w: 'commit to', re: 'commit(s|ted|ting)?\\s+to' },
            { w: 'get back on track', re: '(get|got|getting|gets)\\s+back\\s+on\\s+track' },
            { w: 'get sidetracked', re: 'sidetrack' },
            { w: 'hit a slump', re: '(hit|hitting|hits)\\s+a\\s+slump' },
            { w: 'set your mind to', re: '(set|sets|setting)\\s+(my|your|his|her|their|our)\\s+mind' },
            { w: 'shake things up', re: '(shake|shook|shaken|shaking|shakes)\\s+(things|it)\\s+up' },
            { w: 'stay the course', re: '(stay|stayed|staying|stays)(ed)?\\s+the\\s+course' },
            { w: 'throw in the towel', re: '(throw|threw|thrown|throwing|throws)\\s+in\\s+the\\s+towel' }
          ],
          items: [
            { l: 'A', a: 'You’ve been learning Spanish for ages! How come you’re suddenly making so much progress?' },
            { l: 'B', a: 'I thought you were going to finish decorating your flat last weekend. What happened?' },
            { l: 'C', a: 'You used to love your job. Why are you thinking of leaving?' },
            { l: 'D', a: 'You’ve been working on that novel for three years. Aren’t you tempted to give up?' },
            { l: 'E', a: 'I thought you were trying to save money. Why did you book another holiday?' },
            { l: 'F', a: 'You’ve been looking exhausted lately. How’s your new business going?' },
            { l: 'G', a: 'I haven’t been to the gym in a month. I feel like all my previous effort was wasted.' },
            { l: 'H', a: 'You’ve been talking about moving abroad for years. What’s stopping you?' }
          ],
          follow: 'Read two of your replies aloud. Do they sound like something you would actually say?'
        },
        {
          id: 'quiz', type: 'quiz', sub: 'two sets',
          title: 'Check yourself',
          rubric: 'The phrases in new contexts, then the collocations and the video. Click an answer and the reason appears, for the key and for the option you picked. Reset and shuffle deals everything in a new order.',
          groups: [
            { h: 'The phrases in new contexts', items: [
              { q: 'I sat down to write the report and ______ reorganising my entire desk.',
                o: [ { t: 'got sidetracked', c: 1, w: 'Exactly the idea: you set out to do one thing and drifted into another.' },
                     { t: 'hit a slump', w: 'A slump is a drop in motivation or progress over a period, not a single distraction.' },
                     { t: 'threw in the towel', w: 'That would mean abandoning the report altogether, not getting distracted from it.' },
                     { t: 'stayed the course', w: 'The opposite: that would mean finishing the report despite the distractions.' } ] },
              { q: 'Which phrase means to keep going despite setbacks?',
                o: [ { t: 'stay the course', c: 1, w: 'Keep going through the difficult stretch, without stopping.' },
                     { t: 'get back on track', w: 'Close, but that is returning after you have already slipped, not pushing through.' },
                     { t: 'shake things up', w: 'That is changing your approach, which may or may not mean continuing.' },
                     { t: 'commit to', w: 'That is the decision at the start, not the persistence later on.' } ] },
              { q: 'Sales were flat for the whole of February. The team had clearly ______.',
                o: [ { t: 'hit a slump', c: 1, w: 'A period when energy, motivation or results drop. Often used of teams and businesses.' },
                     { t: 'got sidetracked', w: 'That would mean they were distracted by something else, which flat sales do not show.' },
                     { t: 'set their mind to it', w: 'That is determination, which is the opposite of what February suggests.' },
                     { t: 'stayed the course', w: 'That describes persistence, not a drop in results.' } ] },
              { q: 'After three weeks off, she ______ with a short run on Monday.',
                o: [ { t: 'got back on track', c: 1, w: 'Returning to the plan after a break is exactly what this phrase is for.' },
                     { t: 'shook things up', w: 'That would mean changing her routine, not resuming it.' },
                     { t: 'threw in the towel', w: 'That would mean giving up running altogether.' },
                     { t: 'got sidetracked', w: 'That would describe what caused the three weeks off, not the return.' } ] },
              { q: 'Which phrase comes from boxing and means stopping because something is too hard?',
                o: [ { t: 'throw in the towel', c: 1, w: 'A trainer threw a towel into the ring to stop the fight.' },
                     { t: 'hit a slump', w: 'A slump is a low period, and you can come out of it.' },
                     { t: 'stay the course', w: 'That is the opposite: carrying on.' },
                     { t: 'shake things up', w: 'That is changing your approach, not abandoning it.' } ] },
              { q: 'If you ______ it, you will finish the course by June.',
                o: [ { t: 'set your mind to', c: 1, w: 'Decide you are going to achieve it and be determined about it.' },
                     { t: 'shake things up', w: 'Changing your routine does not by itself promise a finish date.' },
                     { t: 'hit a slump', w: 'That is a drop in motivation, which would delay the finish, not bring it.' },
                     { t: 'get sidetracked', w: 'That would be the thing stopping you from finishing.' } ] },
              { q: 'Which preposition goes with <i>commit</i> in the sense of deciding to do something?',
                o: [ { t: 'to', c: 1, w: 'Commit to a plan, to a person, to small manageable steps.' },
                     { t: 'on', w: 'Not used with commit in this sense.' },
                     { t: 'for', w: 'Not used with commit in this sense either.' },
                     { t: 'with', w: 'Not used with commit in this sense.' } ] },
              { q: 'The lessons had become predictable, so I decided to ______.',
                o: [ { t: 'shake things up', c: 1, w: 'Change the routine so it feels different or more interesting.' },
                     { t: 'stay the course', w: 'That would mean carrying on with the predictable lessons.' },
                     { t: 'commit to them', w: 'That would also mean sticking with what is already there.' },
                     { t: 'throw in the towel', w: 'That would mean stopping teaching the course altogether, which is more than the sentence suggests.' } ] }
            ] },
            { h: 'Collocations and the video', items: [
              { q: 'Which verb means to <b>start</b> a habit?',
                o: [ { t: 'pick up', c: 1, w: 'You pick up a habit, often without meaning to.' },
                     { t: 'kick', w: 'Kick a habit means stop one, usually a bad one.' },
                     { t: 'get out of', w: 'Get out of a habit also means stop it.' },
                     { t: 'break', w: 'Break a habit means end it, and break also goes with a resolution.' } ] },
              { q: 'Which verb goes with <i>resolution</i> and means to keep it?',
                o: [ { t: 'stick to', c: 1, w: 'Stick to a resolution: carry on doing what you decided.' },
                     { t: 'pursue', w: 'Pursue goes with a goal.' },
                     { t: 'adopt', w: 'Adopt goes with a habit.' },
                     { t: 'kick', w: 'Kick goes with a habit, and it means stop.' } ] },
              { q: 'He ______ his goal of running a marathon after the injury.',
                o: [ { t: 'gave up', c: 1, w: 'Give up a goal: stop aiming at it.' },
                     { t: 'broke', w: 'You break a resolution or a habit, not a goal.' },
                     { t: 'kicked', w: 'You kick a habit, not a goal.' },
                     { t: 'picked up', w: 'You pick up a habit, and in any case that would mean starting, not stopping.' } ] },
              { q: 'Which two resolutions come up in the lesson as examples from the video?',
                o: [ { t: 'Doing five pull-ups and being a good father', c: 1, w: 'Both are named in task 4, where you work out the first step towards each.' },
                     { t: 'Learning Italian and saving for Japan', w: 'Those are Thomas and Mia in task 7, not the video.' },
                     { t: 'Reading 30 books and cooking at home', w: 'Those are Olivia and Jack in task 7.' },
                     { t: 'Quitting smoking and running a marathon', w: 'Neither is named in this lesson.' } ] },
              { q: 'How does the interviewer come across?',
                o: [ { t: 'Genuinely interested, and keen to help people take a first step', c: 1, w: 'That is the reading in task 3: he wants to help them towards their goals.' },
                     { t: 'Sceptical about whether resolutions work', w: 'Nothing in the task points to scepticism.' },
                     { t: 'Amused by the people he talks to', w: 'The interest reads as genuine rather than as a joke at their expense.' },
                     { t: 'In a hurry to finish the interviews', w: 'Not suggested anywhere in the lesson.' } ] },
              { q: 'How do the people in the video treat their resolutions?',
                o: [ { t: 'They range from small changes to bigger goals, and all seem to be taken seriously', c: 1, w: 'That is the answer in task 3.' },
                     { t: 'They laugh them off as something nobody keeps', w: 'The opposite of the reading in task 3.' },
                     { t: 'They have all abandoned them already', w: 'Nothing in the lesson says that.' },
                     { t: 'They all share the same resolution', w: 'The point is that the resolutions differ.' } ] }
            ] }
          ]
        },
        {
          id: 'talk', type: 'discuss', sub: 'new words',
          title: 'Discussion with the new vocabulary',
          rubric: 'Each question carries one of the new phrases. Use the phrase in your answer, and at least two more from the bank by the end of the round.',
          questions: [
            'What <span class="target">sidetracks</span> you most reliably: your phone, other people, or a better idea?',
            'Is there something you are glad you <span class="target">threw in the towel</span> on? What did stopping free you up for?',
            'When you <span class="target">hit a slump</span> at work, what gets you out of it?',
            'Who in your life would you turn to if you needed to <span class="target">get back on track</span>?',
            'Is it better to <span class="target">stay the course</span> or to <span class="target">shake things up</span> when something stops working? How do you tell which it is?',
            'What have you genuinely <span class="target">set your mind to</span> in the last five years?',
            'Would you rather <span class="target">commit to</span> one big change or five small ones? Why?',
            'Do vision boards work, or are they just decoration?',
            'Which is harder to <span class="target">kick</span>: a habit you enjoy or one you do not notice?',
            'If you had to pick a word of the year for yourself, what would it be, and what would it change on Monday morning?'
          ],
          wordbank: [
            { w: 'a vision board', d: 'pictures of what you want, kept somewhere you will see them' },
            { w: 'fall behind', d: 'fail to keep up with a plan or a schedule' },
            { w: 'overnight', d: 'in a very short time, as if all at once' },
            { w: 'manageable', d: 'small or simple enough to deal with' },
            { w: 'a setback', d: 'a problem that stops progress or pushes you backwards' },
            { w: 'low-pressure', d: 'relaxed, with little expectation of success attached' }
          ],
          noteLabel: 'My Notes'
        },
        {
          id: 'vocab', type: 'vocab', sub: 'bank',
          title: 'Vocabulary bank',
          rubric: 'The eight phrases first, then the collocation sets from task 1.',
          entries: [
            { w: 'get sidetracked', ipa: '/ˈsaɪd.trækt/', pos: 'phrase', d: 'become distracted from what you originally set out to do',
              ex: 'I sat down to write and got sidetracked by the news.', f: 'sidetrack somebody (v) · a sidetrack (n)' },
            { w: 'stay the course', ipa: '/kɔːs/', pos: 'phrase', d: 'keep going despite difficulties or setbacks',
              ex: 'Join a community of people with similar goals to help you stay the course.', f: 'often with help, manage, be determined to' },
            { w: 'hit a slump', ipa: '/slʌmp/', pos: 'phrase', d: 'go through a period when motivation, energy or progress drops',
              ex: 'Make a list of small victories to look back at when you hit a slump.', f: 'be in a slump · come out of a slump' },
            { w: 'shake things up', ipa: '/ʃeɪk/', pos: 'phrase', d: 'make changes to a routine so that it feels different or more interesting',
              ex: 'Shake things up when your routine becomes boring.', f: 'a shake-up (n) · shake up a team, a department' },
            { w: 'commit to', ipa: '/kəˈmɪt/', pos: 'phrase', d: 'make a firm decision to do something and give it time and effort',
              ex: 'Commit to small, manageable steps.', f: 'commitment (n) · committed (adj) · commit to doing something' },
            { w: 'set your mind to', ipa: '/maɪnd/', pos: 'phrase', d: 'decide you are going to achieve something and be determined about it',
              ex: 'Set your mind to something you genuinely care about.', f: 'also: put your mind to something' },
            { w: 'get back on track', ipa: '/træk/', pos: 'phrase', d: 'return to your plan, or start making progress again after a setback',
              ex: 'If you find it hard to get back on track, take a break first.', f: 'be on track · be off track · keep something on track' },
            { w: 'throw in the towel', ipa: '/ˈtaʊ.əl/', pos: 'phrase', d: 'stop trying because something seems too difficult',
              ex: 'If it feels too difficult to keep, it is OK to throw in the towel.', f: 'from boxing · compare: give up, call it a day' },
            { w: 'a habit', ipa: '/ˈhæb.ɪt/', pos: 'collocations', d: 'something you do repeatedly, without deciding each time',
              ex: 'It took her a year to kick the habit.', f: 'pick up · adopt · kick · get out of · break a habit' },
            { w: 'a goal', ipa: '/ɡəʊl/', pos: 'collocations', d: 'the result you are aiming at',
              ex: 'He gave up his goal of running a marathon.', f: 'pursue · work towards · achieve · give up a goal · set yourself a goal' },
            { w: 'a resolution', ipa: '/ˌrez.əˈluː.ʃən/', pos: 'collocations', d: 'a firm decision to do or stop doing something',
              ex: 'Most people break their resolutions by February.', f: 'make · break · revisit · stick to a resolution · resolve to do something' },
            { w: 'a vision board', ipa: '/ˈvɪʒ.ən/', pos: 'noun', d: 'pictures of what you want, kept somewhere you will see them',
              ex: 'Create a vision board and put it somewhere visible.', f: 'make, create, keep a vision board' },
            { w: 'fall behind', ipa: '/bɪˈhaɪnd/', pos: 'phrasal verb', d: 'fail to keep up with a plan, a schedule or other people',
              ex: 'If you fall behind, take a break rather than panicking.', f: 'fall behind with, fall behind on something' },
            { w: 'overnight', ipa: '/ˌəʊ.vəˈnaɪt/', pos: 'adverb', d: 'in a very short time, as if all at once',
              ex: 'Nobody changes their entire life overnight.', f: 'an overnight success (n phrase)' }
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
        { h: 'Collocations worth memorising', kind: 'list', items: [
          'a habit: pick up · adopt · kick · get out of · break',
          'a goal: pursue · work towards · achieve · give up · set yourself',
          'a resolution: make · break · revisit · stick to',
          'take the first step towards something',
          'change your entire life overnight',
          'small, manageable steps'
        ] },
        { h: 'Language patterns', kind: 'pairs', items: [
          ['tend to + infinitive, for what usually happens', 'If you tend to get sidetracked, create a vision board.'],
          ['If + present, + imperative, for advice', 'If you fall behind, take a break.'],
          ['instead of + -ing', 'Commit to small steps instead of trying to change everything.'],
          ['rather than + noun or -ing', 'Something you care about, rather than something you feel you should achieve.'],
          ['it’s OK to + infinitive, to give permission', 'It’s OK to throw in the towel.'],
          ['find it hard to + infinitive', 'She finds it hard to concentrate on a long text.'],
          ['end up + -ing, for an unplanned result', 'She usually ends up scrolling through social media.']
        ] },
        { h: 'What the video showed', kind: 'list', items: [
          'The interviewer seems genuinely interested in people’s resolutions and wants to help them take the first step.',
          'The resolutions range from small changes to bigger goals.',
          'Everyone interviewed seems to be taking their resolution seriously.',
          'Two of the resolutions: doing five pull-ups, and being a good father.'
        ] },
        { h: 'Practise this week', kind: 'list', items: [
          'Write one resolution for the year and the first step you will take towards it this week.',
          'Use three of the eight phrases out loud, about your own life, in English.',
          'Pick one alternative from task 8 and try it for seven days: a word of the year, a to-don’t list, or a bingo card.'
        ] }
      ]
    }
  ],

  /* --------------------------------------- procedure notes for the guide */
  teacher: [
    { h: 'Before you start', b: ['Open this guide in its own tab and keep it on your screen only. The lesson tab is the one to share.',
      'Tasks 1 and 5 mark themselves. Every Check button reveals the answer when pressed with nothing chosen, or twice on the same wrong answer.'] },
    { h: 'Task 1 · Key', b: ['habit: pick up, kick, get out of, and one more such as adopt.',
      'goal: pursue, give up, work towards, and one more such as achieve.',
      'resolution: make, break, revisit, and one more such as stick to.',
      'Then the speaking half: three things they are pleased about from the year ending, one collocation from each set.'] },
    { h: 'Task 5 · Key', b: ['A sidetracked · B course · C slump · D Shake · E to · F Set · G track · H throw'] },
    { h: 'Task 5 · Extension', b: ['Read out each definition and ask students to find the matching phrase:',
      'decide that you’re going to achieve something and be determined to do it (set your mind to); make a firm decision to do something and devote time and effort to it (commit to); continue doing something despite difficulties or setbacks (stay the course); become distracted from what you originally intended to do (get sidetracked); make changes to a situation or routine to make it different or more interesting (shake things up); experience a period when your motivation, energy or progress drops (hit a slump); stop trying to do something because it seems too difficult (throw in the towel); return to your original plan or start making progress again after a setback (get back on track).'] },
    { h: 'Task 8 · Follow-up questions', b: [
      'General: How would you put it into practice?',
      'Person of the year: Who would you choose? Why? How could you invest in this person more?',
      'Bingo cards: What would you put on the card and why?',
      'Word of the year: What word would you choose? How would you translate it into everyday actions?',
      'Monthly resolutions: What would you focus on in the first month? A new goal each month, or building on the last?',
      'The to-don’t list: What would be at the top of it? Which habit would be hardest to give up?',
      'Saying no more often: What kinds of requests would you like to start saying no to?'] },
    { h: 'Task 9 · Possible answers', b: [
      'New year, new me: you see a new year as a chance to change yourself and develop new habits.',
      'New year, same me: you don’t feel the need to change just because a new year has started.',
      'New year, new excuses: you make plans to change but keep finding reasons not to take action.'] },
    { h: 'Revision · The dialogues', b: ['Each reply uses a different phrase and at least ten words. The phrase bank in the app ticks each phrase off as the student uses it, so they can see what is left.',
      'Works well as homework, or as the warm-up for the next lesson.'] },
    { h: 'Timing', b: ['Tasks 1 to 4: about 35 minutes. Tasks 5 to 7: about 35 minutes. Tasks 8 to 9: about 20 minutes.',
      'Send the learner the Lesson resources handout at the end.'] }
  ]
});
