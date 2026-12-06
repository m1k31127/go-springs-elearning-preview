/* G&O Springs — Management & Leadership pathway · Module 4: Coaching & Developing People — content */
window.GO_CONTENT = {
  rate: [
    "Ask a question before I give someone the answer",
    "Find out why before I react to a repeated mistake",
    "Let people try their own solution, even when mine would be quicker",
    "Know what each person in my team wants to develop next",
    "Give people stretch work that helps them grow",
    "Hold a planned, protected one-to-one with each person",
    "Keep one-to-ones about the person, not just the jobs",
    "Follow up on what we agreed last time"
  ],
  styles: [
    { t: "Tell", s: "Instructing", b: "You give the answer: what to do, how and by when.", w: "Use it when there's a safety risk, an emergency, or the person is brand new and doesn't know yet.", r: "Overused, people stop thinking and bring every problem to you." },
    { t: "Show", s: "Demonstrating", b: "You do it with them, step by step, then watch them do it.", w: "Use it for a new skill, a new machine or a new process.", r: "Overused, people copy you without understanding why." },
    { t: "Coach", s: "Asking", b: "You ask questions so they work out the answer and own it.", w: "Use it when they have some know-how, for repeat problems, and for growth.", r: "Overused in a crisis, it wastes time. If it's urgent and unsafe, tell." }
  ],
  cot: [
    { s: "An operator is about to reach into a machine without isolating it.", k: "tell", w: "Tell, now. Safety first. Stop them, then coach afterwards about why it happened." },
    { s: "An experienced setter's first-off parts are drifting and they already have a theory why.", k: "coach", w: "Coach. They have the know-how. Ask what they think is going on and what they'd try." },
    { s: "A new starter on day two asks how to fill in the inspection record.", k: "tell", w: "Tell and show. They can't work out something they've never been taught." },
    { s: "Someone keeps missing the same step, even though they've been shown twice.", k: "coach", w: "Coach. Showing a third time won't fix it. Ask what's getting in the way." },
    { s: "An urgent customer drawing change has landed and the cell needs the new spec right now.", k: "tell", w: "Tell. It's urgent and clear-cut. Give the spec, and review together later." },
    { s: "A capable operator says they'd like to get their changeover time down.", k: "coach", w: "Coach. They're motivated. Help them find and own the ideas." },
    { s: "A team leader asks how they should handle a tricky conversation with one of their team.", k: "coach", w: "Coach. Ask how they'd approach it. They'll grow far more than if you script it." },
    { s: "The fire alarm sounds and a new starter doesn't know where to go.", k: "tell", w: "Tell. Emergency. Clear, direct instruction." }
  ],
  scen: [
    {
      id: "s1", title: "The same setting error", tag: "Factory floor", img: "cnc.jpg",
      intro: "Dan has run his machine for three years and he's good at it. This is the third time this month his first-off spring has been out on free length because a setting was entered wrong. You've just been called over again.",
      nodes: {
        a: { q: "What do you do first?", o: [
          { t: "Re-enter the setting yourself and remind Dan of the right value. Job done.", s: 0, f: "The job's running again in two minutes. But nothing has changed, and Dan has learned that you'll fix it. Next week…", n: "b2" },
          { t: "Tell him, in front of the others, that it's the third time and it has to stop.", s: 0, f: "Dan goes red and quiet. The team watch. He's now focused on not being embarrassed, not on the cause. Next week…", n: "b2" },
          { t: "Get the job safe, then take Dan aside: \"Talk me through how you set this up. What's different on the days it goes wrong?\"", s: 2, f: "Dan relaxes. He shows you the setup sheet: it lists two values for that setting and he's been guessing which one applies.", n: "g2" }
        ]},
        g2: { q: "Dan has found the cause. What next?", o: [
          { t: "Tell him which value is right and move on.", s: 1, f: "Fixed for Dan, but the next person who uses that sheet will hit the same trap.", n: null },
          { t: "Ask: \"What would stop this happening again, for anyone?\" Agree he'll draft a clearer sheet with quality, and set a date to review it.", s: 2, f: "Dan owns the fix. The sheet gets corrected for everyone and the error stops. You've built his confidence too.", n: null },
          { t: "Note it as a performance issue so there's a record.", s: 0, f: "The process caused the error. Dan feels punished for something he flagged, and is less likely to speak up next time.", n: null }
        ]},
        b2: { q: "…it happens again. Same machine, same setting. Now what?", o: [
          { t: "Take Dan aside and ask him to talk you through his setup. Find the cause together.", s: 1, f: "Better late than never. You discover the confusing setup sheet, but it's cost two weeks and some scrap.", n: null },
          { t: "Move Dan to another machine.", s: 0, f: "The next operator hits the same problem. Dan feels blamed and the cause is still there.", n: null },
          { t: "Go straight to HR about his performance.", s: 0, f: "HR will ask what support and conversations have happened. The honest answer is: none yet.", n: null }
        ]}
      },
      best: "Make it safe, then ask before you tell. A repeat error is a signal to find the cause: skill, process, tools or something else. Coaching gets you the real reason and the person owns the fix.",
      reflect: "Think of the last time you fixed something yourself instead of finding out why. What happened the next time?"
    },
    {
      id: "s2", title: "The quiet high performer", tag: "Factory floor", img: "team.jpg",
      intro: "Priya is one of the most reliable people in the cell: right first time, never late, helps new starters without being asked. She rarely speaks in team meetings. In her one-to-one she says, quietly, that she'd like to be a team leader one day.",
      nodes: {
        a: { q: "What do you say?", o: [
          { t: "\"Great, I'll put your name forward when something comes up.\"", s: 0, f: "It sounds supportive, but nothing actually happens. Months pass. Three months on…", n: "b2" },
          { t: "\"Honestly? You're too quiet to lead people.\"", s: 0, f: "Priya nods and says \"OK\". She doesn't raise it again. Three months on…", n: "b2" },
          { t: "\"I'd love to help with that. What draws you to it? Where do you feel ready, and where not yet?\"", s: 2, f: "Priya opens up. She's confident with the work, but nervous about speaking up in front of the team.", n: "g2" }
        ]},
        g2: { q: "You've found the development need. What now?", o: [
          { t: "Agree a stretch: Priya runs the 10-minute team brief once a week, you debrief after each one, and you review progress together in a month.", s: 2, f: "Week one is wobbly. By week four she's leading it with confidence, and the team respond. You both have evidence of real growth.", n: null },
          { t: "Book her on a leadership course and leave it there.", s: 1, f: "The course helps, but without practice and feedback back at work, very little sticks.", n: null },
          { t: "Tell her she just needs to speak up more.", s: 0, f: "She knows that already. Without a safe way to practise, nothing changes.", n: null }
        ]},
        b2: { q: "…Priya seems flat and has stopped helping new starters. What do you do?", o: [
          { t: "Book a proper development conversation and ask what she wants and what would help.", s: 1, f: "You win back some trust, but she's wondering why it took so long.", n: null },
          { t: "Assume she's not that interested after all.", s: 0, f: "You may lose a future team leader, and the team loses its best helper.", n: null },
          { t: "Promote her straight away to keep her happy.", s: 0, f: "Thrown in without support, she struggles and her confidence drops further.", n: null }
        ]}
      },
      best: "Future team leaders are usually already in your team. Spot them, ask what they want, find the real gap, then stretch them with support and regular feedback. Don't just promise and forget.",
      reflect: "Who in your team could be a future team leader? What one stretch could you give them in the next month?"
    },
    {
      id: "s3", title: "The one-to-one that became a moan", tag: "Office", img: "design.jpg",
      intro: "Ten minutes into Mark's one-to-one, it's all complaints: \"The planning is a joke. Quality always hold my jobs up. Nobody listens.\" There's some truth in it, and your agenda is slipping away.",
      nodes: {
        a: { q: "How do you respond?", o: [
          { t: "\"Tell me about it. Planning drives me mad too.\"", s: 0, f: "Now there are two of you moaning. Mark leaves feeling validated but with nothing to do, and so do you. Next month…", n: "b2" },
          { t: "\"Mark, enough moaning. Let's be positive.\"", s: 0, f: "Mark shuts down and gives one-word answers. The real issues go underground. Next month…", n: "b2" },
          { t: "Listen, then: \"I can hear you're frustrated. Of those three, which is the biggest one for you? And what part of it is in your control?\"", s: 2, f: "Mark stops and thinks. \"Quality hold-ups. Honestly, I could get my paperwork to them earlier.\"", n: "g2" }
        ]},
        g2: { q: "Mark has picked one issue. What next?", o: [
          { t: "Ask what he'll do and what he needs from you. Agree one action each, with dates, and write them down.", s: 2, f: "Mark leaves with a plan he owns. Next month you start by reviewing it, and the hold-ups have dropped.", n: null },
          { t: "Promise you'll sort quality out for him.", s: 1, f: "Kind, but you've taken the problem off him. Next month he'll bring you another one to fix.", n: null },
          { t: "Move on to your own agenda items.", s: 0, f: "He feels unheard, and the issue will come back at the next one-to-one.", n: null }
        ]},
        b2: { q: "…the next one-to-one goes exactly the same way. What do you do?", o: [
          { t: "Agree a simple structure together: how are you, wins, last actions, one issue to act on, development, new actions.", s: 1, f: "It takes a couple of goes, but the conversations become useful.", n: null },
          { t: "Cancel his one-to-ones. They're a waste of time.", s: 0, f: "His frustration grows with nowhere to go, and you lose your best early-warning system.", n: null },
          { t: "Raise his attitude with HR.", s: 0, f: "Being frustrated isn't a conduct issue. You haven't yet tried to help him act on it.", n: null }
        ]}
      },
      best: "Listen first. People need to feel heard. Then move from complaint to control: pick one issue, ask what they can do, agree actions on both sides and follow them up next time.",
      reflect: "Think about your last one-to-one. Who did most of the talking, and did it end with clear actions?"
    }
  ],
  grow: {
    title: "GROW Builder",
    intro: "Drag each coaching question into the right stage of GROW. On a phone, tap a question and then tap a box. Beat the clock for a bonus star.",
    buckets: [
      { id: "g", name: "G · Goal", sub: "What do you want?", cls: "b-g" },
      { id: "r", name: "R · Reality", sub: "Where are you now?", cls: "b-r" },
      { id: "o", name: "O · Options", sub: "What could you do?", cls: "b-o" },
      { id: "w", name: "W · Will", sub: "What will you do?", cls: "b-w" }
    ],
    items: [
      { t: "What do you want to achieve?", k: "g", w: "Goal. Start with where they want to get to." },
      { t: "What would good look like by the end of the month?", k: "g", w: "Goal. It makes the target clear and specific." },
      { t: "What would you like to get out of this conversation?", k: "g", w: "Goal. It sets the purpose of the chat." },
      { t: "What's happening at the moment?", k: "r", w: "Reality. Get the facts before jumping to fixes." },
      { t: "What have you tried so far?", k: "r", w: "Reality. Respect what they've already done." },
      { t: "What's getting in the way?", k: "r", w: "Reality. This often uncovers the real cause." },
      { t: "What could you do?", k: "o", w: "Options. Let them generate ideas first." },
      { t: "What else could you try?", k: "o", w: "Options. \"What else?\" is the most powerful coaching question." },
      { t: "Who could help you with this?", k: "o", w: "Options. It widens their thinking." },
      { t: "What will you do, and by when?", k: "w", w: "Will. Turn ideas into a commitment." },
      { t: "What's your first step?", k: "w", w: "Will. A clear first step makes action likely." },
      { t: "How will we both know you've done it?", k: "w", w: "Will. It builds in follow-up." }
    ]
  },
  needs: {
    title: "Skill gap or will gap?",
    intro: "Before you support someone, work out what kind of gap it is. Sort each situation. Tap a card, then tap a box, or drag it.",
    buckets: [
      { id: "s", name: "Skill gap", sub: "Can't yet: train, show, practise", cls: "b-good" },
      { id: "w", name: "Will gap", sub: "Can, but isn't: talk, find out why", cls: "b-bad" }
    ],
    items: [
      { t: "Hasn't been trained on the new inspection gauge yet.", k: "s", w: "Skill. They need training and practice, not a pep talk." },
      { t: "Did the job well for years, but has seemed to stop caring lately.", k: "w", w: "Will. Something has changed. Have a private conversation and find out what." },
      { t: "Wants to lead the team brief but has never done it.", k: "s", w: "Skill. A stretch with support and feedback builds it." },
      { t: "Knows the 6S standard but leaves the area untidy when nobody's looking.", k: "w", w: "Will. They know how. Explore why it isn't happening." },
      { t: "Struggles to read the new drawing format.", k: "s", w: "Skill. Show them, then check understanding." },
      { t: "Capable, but keeps rushing paperwork because they see no point in it.", k: "w", w: "Will. Explain the why and listen to their view." }
    ]
  },
  under: [
    { t: "Be clear on the gap", b: "Use facts, not feelings. What's expected, and what's actually happening?" },
    { t: "Ask why", b: "Is it skill, will, or something else, like tools, the process, workload or personal circumstances?" },
    { t: "Agree support", b: "Training, coaching, buddying or changes to the process. Agree actions on both sides." },
    { t: "Review and recognise", b: "Check in regularly, and notice and praise progress, however small." },
    { t: "If it isn't improving", b: "Follow the G&O procedure and speak to HR. Your notes from the steps above will help." }
  ],
  ladder: [
    { t: "Spot", b: "Who helps others, owns problems and earns respect?" },
    { t: "Ask", b: "What do they want? Where do they feel ready, and where not yet?" },
    { t: "Stretch", b: "Give them real responsibility: a brief, an improvement project, a new starter to buddy." },
    { t: "Support", b: "Debrief, feed back and coach after each stretch." },
    { t: "Step up", b: "Grow the responsibility as their confidence and evidence build." }
  ],
  oneToOne: [
    { t: "Regular and protected", b: "Put it in the diary and keep it. Cancelling sends a message about how much the person matters." },
    { t: "Mostly their time", b: "Aim for them to talk more than you. Ask, listen, then ask again." },
    { t: "Structured, not scripted", b: "A simple shape keeps it useful without making it feel like a form." },
    { t: "Ends with actions", b: "Agree who does what by when, write it down, and start next time by reviewing it." }
  ],
  plan: {
    slots: ["Check in: how are you doing?", "Wins since last time", "Review last time's actions", "What's getting in the way? What support do you need?", "Development: what do you want to grow in?", "Agree actions, owners and dates"],
    hints: ["Start with the person", "Build confidence first", "Follow up builds trust", "Find the barriers", "Look to the future", "Close with commitment"],
    junk: ["Read through the whole production report line by line", "Talk about another team member's performance", "Cut it short if the cell gets busy"],
    junkWhy: ["Data has its place, but this turns it into a report review, not a conversation about them.", "Never discuss another colleague's performance with someone. It destroys trust.", "Protect the time. If you must move it, rebook it straight away."]
  },
  suggest: {
    start: ["Asking \"what do you think?\" before I give the answer", "Booking a monthly one-to-one with everyone in my team", "Using GROW questions when someone brings me a problem"],
    stop: ["Fixing repeat problems myself without finding the cause", "Cancelling one-to-ones when it gets busy", "Promising development and not following through"],
    keep: ["Making it safe first, then coaching", "Recognising progress, however small", "Writing down and following up on agreed actions"]
  },
  quiz: [
    { q: "What is the main difference between coaching and instructing?", o: ["Coaching helps people find the answer through questions. Instructing gives them the answer.", "Coaching is only for senior managers.", "Instructing is always better because it's faster.", "There is no real difference."], c: 0, e: "Coaching builds thinking and ownership. Instructing gives the answer, which is right for some situations but not all." },
    { q: "When is telling, rather than coaching, the right approach?", o: ["When someone has an idea you don't like.", "When there's an immediate safety risk or an emergency.", "Whenever you're busy.", "Never. You should always coach."], c: 1, e: "Safety and emergencies need clear, direct instruction. Coach afterwards." },
    { q: "What does GROW stand for?", o: ["Goal, Results, Outcome, Work", "Gather, Review, Organise, Win", "Goal, Reality, Options, Will", "Grow, Reflect, Own, Win"], c: 2, e: "Goal, Reality, Options, Will: a simple shape for a coaching conversation." },
    { q: "Which of these is a \"Reality\" question?", o: ["What's happening at the moment?", "What will you do by Friday?", "What else could you try?", "What would good look like?"], c: 0, e: "Reality questions explore the facts now, before looking at options." },
    { q: "An experienced operator makes the same mistake for the third time. What's the best first step once it's safe?", o: ["Fix it yourself so the job keeps running.", "Warn them in front of the team.", "Move them to another machine.", "Ask them to talk you through how they do it, to find the cause."], c: 3, e: "Repeat errors usually have a cause: skill, process, tools or something else. Asking finds it." },
    { q: "Someone can do a task well but seems to have lost interest. This is mainly…", o: ["a skill gap, so send them on training.", "a will gap, so have a private conversation to find out what's changed.", "nothing to worry about.", "a reason to start a formal process straight away."], c: 1, e: "They can do it, so it's a will gap. Talk first and find out why." },
    { q: "Which best describes an effective one-to-one?", o: ["A quick update on job numbers, cancelled when it's busy.", "Regular, protected time, mostly about the person, ending with agreed actions that get followed up.", "A meeting where the manager does most of the talking.", "Only needed when there's a problem."], c: 1, e: "Protected, person-focused and action-based, with follow-up next time." },
    { q: "A one-to-one has turned into a list of complaints. What's the best move?", o: ["Agree with everything so they feel supported.", "Tell them to stop moaning.", "Listen and acknowledge, then ask which issue matters most and what's in their control.", "End the meeting early."], c: 2, e: "Listen first, then move from complaint to control and agree actions." },
    { q: "A quiet, high-performing colleague wants to become a team leader. What's most likely to develop them?", o: ["A stretch task, like running the team brief, with support and regular feedback.", "Promising to put them forward one day.", "Telling them to speak up more.", "Promoting them immediately without support."], c: 0, e: "Stretch plus support plus feedback builds real capability and confidence." },
    { q: "You've set clear expectations, given support and reviewed regularly, but performance still isn't improving. What now?", o: ["Ignore it and hope it improves.", "Discuss it with the rest of the team.", "Do their work for them.", "Follow the G&O procedure and speak to HR."], c: 3, e: "Use the proper procedure and HR's support. Your notes from earlier steps will help." }
  ]
};
