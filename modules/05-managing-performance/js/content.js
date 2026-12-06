/* G&O Springs — Managing Performance: content (all scenario names and figures are illustrative) */
window.GO_CONTENT = {
  rate: [
    "Set objectives that are specific, measurable and have a date",
    "Look at the data and the work myself before I decide what's wrong",
    "Hold a return-to-work conversation after every absence",
    "Give feedback within a day or two of seeing something, good or bad",
    "Tackle a performance problem early, rather than hoping it goes away",
    "Write down what we agreed, and follow it up when I said I would"
  ],
  scale: ["Never", "Rarely", "Sometimes", "Usually", "Always"],
  cycle: [
    { t: "Set", h: "Set clear expectations", b: "Agree SMART objectives and make sure people know what \"good\" looks like in their job. If they can't see the target, they can't hit it.", q: "Could each of my team tell me their objectives right now?" },
    { t: "Monitor", h: "Monitor, little and often", b: "Look at the numbers and go and see the work. Spot trends early, while they're still small and easy to fix.", q: "When did I last look at my team's data, and walk the area?" },
    { t: "Feedback", h: "Give feedback close to the moment", b: "Specific, timely and balanced. Recognise what's going well as well as what needs to change. No surprises at review time.", q: "What did I last say \"thank you\" for, and how specific was it?" },
    { t: "Support", h: "Support and remove blockers", b: "Ask what's getting in the way. Training, tools, time and coaching often fix more than pressure does.", q: "Do I ask \"what's getting in the way?\" before I ask for more?" },
    { t: "Review", h: "Review fairly and act", b: "Review against what was agreed. Recognise good performance. Address gaps early and consistently, and follow the G&O procedure, speaking to HR when it's needed.", q: "Is there a conversation I've been putting off?" }
  ],
  scenarios: [
    {
      id: "cell", tag: "Factory floor", title: "The cell that slipped", img: "mandrel.jpg",
      setup: "Output on Cell 3 has dropped over the last four weeks. The production manager catches you in the corridor: \"It's Dan. He's not pulling his weight. Have a word with him today.\"",
      steps: [
        { q: "What do you do first?", o: [
          { t: "Find Dan straight away and tell him his output needs to go up.", r: 0, f: "Dan is confused and hurt. He's been working flat out. You've dented his trust in you, and you still don't know why output fell." },
          { t: "Pull the daily output figures and walk the cell before you speak to anyone.", r: 2, f: "Good call. Facts first. Walking the cell, you notice a lot of waiting around the tooling rack." },
          { t: "Leave it for a few weeks. It might pick up on its own.", r: 0, f: "Another month of lost output. Customer orders start to slip, and the conversation is now much harder." }
        ] },
        { q: "The data shows the low days line up with changeovers. Since the new tooling arrived, changeovers are taking about twice as long. Now what?", o: [
          { t: "Tell the production manager it isn't Dan, and leave it there.", r: 1, f: "You've protected Dan, which matters. But the real problem is still costing output every week." },
          { t: "Get Dan and the setter together, look at the changeover step by step, agree a target time and track it on the cell board.", r: 2, f: "Spot on. The people doing the work find the fix, the target is clear, and the data will tell you if it's working." },
          { t: "Ask Dan to work faster on changeover days to make up the numbers.", r: 0, f: "You've blamed the person for a process problem. Corners get cut, and quality risk goes up." }
        ] }
      ],
      key: ["Data first, people second. Look before you judge.", "Look for the pattern, not just the total.", "Ask the people doing the work. They usually know why."]
    },
    {
      id: "monday", tag: "Attendance", title: "The third Monday", img: "quality.jpg",
      setup: "Priya, a reliable quality inspector, has phoned in sick on a Monday for the third time in three months. Each time she's been back on the Tuesday.",
      steps: [
        { q: "It's Tuesday and Priya is back. What do you do?", o: [
          { t: "Send her a message: \"Another Monday? This needs to stop.\"", r: 0, f: "Priya feels judged before anyone has asked her a single question. She shuts down, and you learn nothing." },
          { t: "Say nothing. She's a good worker and you don't want to upset her.", r: 0, f: "The pattern carries on. Others notice and it starts to feel unfair. When it does come up, it's a much bigger conversation." },
          { t: "Hold a private return-to-work conversation: welcome her back, check she's well, share the dates calmly, and ask if anything is going on.", r: 2, f: "Fair, private and factual. Priya can see you've noticed, and that you care about the reason." }
        ] },
        { q: "Priya goes quiet, then tells you weekends are hard. She's caring for her mum, and Sundays are often the hardest day.", o: [
          { t: "\"I'm sorry, but rules are rules. Next time it goes formal.\"", r: 0, f: "Consistency matters, but this shuts the door on support. You've probably lost a good inspector's trust." },
          { t: "\"Thanks for telling me. Let's look at what support could help, and I'll speak to HR about the options. We'll agree how we keep in touch and review it in a month.\"", r: 2, f: "Supportive and fair. You're following the procedure, involving HR and setting a review, so nothing drifts." },
          { t: "\"Don't worry about it. Just take Mondays off when you need to.\"", r: 1, f: "Kind, but it isn't your decision to make alone. It isn't fair on the team, and nothing is recorded. Follow the G&O procedure and speak to HR." }
        ] }
      ],
      key: ["Every absence gets a return-to-work conversation, every time, for everyone.", "A pattern is a fact to explore, not proof of anything.", "Be consistent. Follow the G&O absence procedure and speak to HR. The same goes for conduct: deal with it early, in private, with facts, and record it."]
    },
    {
      id: "better", tag: "Objectives", title: "\"Do better\"", img: "cnc.jpg",
      setup: "You've taken over Callum, a CNC operator. His objective from last year's review simply says: \"Do better.\" At his review he says, \"I thought I was doing better. Nobody told me otherwise.\"",
      steps: [
        { q: "How do you respond?", o: [
          { t: "\"Well, I don't think you have.\"", r: 0, f: "It's your opinion against his, with no measure either of you can point to. The review turns into an argument." },
          { t: "\"That's fair. That objective never said what better meant. Let's agree what good looks like together.\"", r: 2, f: "You've owned it. Callum relaxes and starts talking about what he could actually improve." },
          { t: "Give him an average rating and move on to the next review.", r: 0, f: "Callum leaves feeling it was a tick-box exercise. Nothing changes this year either." }
        ] },
        { q: "Which new objective do you agree?", o: [
          { t: "\"Be more proactive.\"", r: 0, f: "Another \"do better\". Proactive at what? How would either of you know?" },
          { t: "\"Cut your average setup time on CNC 2 from 50 to 40 minutes by the end of March, with no drop in first-off pass rate. We'll check progress at our monthly one-to-one.\"", r: 2, f: "Specific, measurable, achievable, relevant and time-bound, with a built-in check-in. Callum knows exactly what good looks like." },
          { t: "\"Hit 100% of everything, every day.\"", r: 0, f: "Nobody can hit that, so it isn't motivating. It sets Callum up to fail." }
        ] }
      ],
      key: ["If they can't see the target, they can't hit it.", "Agree objectives with people, not for them.", "Check in regularly so there are no surprises at review time."]
    }
  ],
  dash: [
    { title: "Cell 3: springs made per day", sub: "Last 4 weeks (20 working days). Target: 1,200 a day.", kind: "out", target: 1200,
      vals: [1240,1210,880,1230,1250, 1220,860,1240,1200,1230, 1250,1190,1210,840,1220, 870,1240,1230,1210,850],
      mark: [2,6,13,15,19], who: "ABABAABABBABBAABABAB",
      overlays: [{ id: "who", l: "Show who ran the cell" }, { id: "co", l: "Show changeover days" }],
      q: "What does the data really show?",
      o: [
        { t: "Output is down whenever Dan runs the cell.", c: 0, f: "Turn on \"Show who ran the cell\". The low days are split between both operators. It isn't about one person." },
        { t: "The dips all fall on changeover days. The changeover is the problem.", c: 1, f: "Yes. Every low day is a changeover day. Fix the changeover and the output comes back." },
        { t: "Output is falling steadily week after week.", c: 0, f: "Look again. Most days are on target. It's a few sharp dips, not a steady slide." },
        { t: "Fridays are the problem.", c: 0, f: "Only one of the five low days is a Friday. There's no Friday pattern." }
      ] },
    { title: "Cell 1: scrap rate per day (%)", sub: "Last 4 weeks (20 working days).", kind: "scrap",
      vals: [1.8,2.1,1.6,2.0,1.9, 2.2,1.7,1.9,2.0,1.8, 2.1,6.4,1.9,1.7,2.0, 1.8,2.2,1.9,1.6,2.0],
      mark: [11], overlays: [],
      q: "Your manager says: \"Scrap's out of control on Cell 1.\" What does the data show?",
      o: [
        { t: "Scrap is rising every week. Change the whole process.", c: 0, f: "There's no upward trend. 19 of the 20 days sit between 1.6% and 2.2%." },
        { t: "One spike in an otherwise steady month. Find out what happened on that day.", c: 1, f: "Right. Treat it as a one-off: find what was different that day (material, tooling, setting) and deal with it. Don't overhaul a stable process." },
        { t: "The team is getting careless.", c: 0, f: "The data doesn't support that at all. Blaming people for one bad day damages trust." },
        { t: "Nothing to see here. Ignore it.", c: 0, f: "A one-off still has a cause. Find it so it doesn't come back." }
      ] },
    { title: "Team absence by weekday", sub: "Days absent across a team of 8, last 3 months.", kind: "abs",
      vals: [5,1,1,2,1], labels: ["Mon","Tue","Wed","Thu","Fri"], split: [3,0,0,0,0],
      overlays: [{ id: "split", l: "Split out one person" }],
      q: "What's the right next step?",
      o: [
        { t: "Email the whole team warning them about Monday absence.", c: 0, f: "Turn on \"Split out one person\". A blanket email hits the wrong people and avoids the real conversation." },
        { t: "3 of the 5 Monday absences are the same person. Explore it with them, privately and fairly.", c: 1, f: "Yes. That's a pattern for one person, so have a private, factual conversation and follow the G&O procedure." },
        { t: "Absence is low overall, so do nothing.", c: 0, f: "The total might be low, but there's a clear pattern for one person. Patterns are worth a conversation." },
        { t: "Friday absence is the bigger problem.", c: 0, f: "Friday has 1 day. Monday has 5. Read the bars again." }
      ] }
  ],
  smart: [
    { t: "Reduce first-off rejects on Press 4 from 6 to 2 a month by 30 June.", k: 1, w: "SMART: a clear measure, a target and a date." },
    { t: "Improve quality.", k: 0, w: "Not SMART: which quality? By how much? By when?" },
    { t: "Complete the coiling machine setter training and be signed off by the end of May.", k: 1, w: "SMART: specific, checkable and dated." },
    { t: "Be more of a team player.", k: 0, w: "Not SMART: vague, with no measure and no date." },
    { t: "Work harder this year.", k: 0, w: "Not SMART: what does \"harder\" look like, and how would you know?" },
    { t: "Update all 12 work instructions in Cell 2 to the new format by 15 April.", k: 1, w: "SMART: specific, countable and dated." },
    { t: "Never make a mistake again.", k: 0, w: "Not SMART: nobody can achieve that." },
    { t: "Cut average changeover time on Cell 3 from 40 to 25 minutes by the end of Q3.", k: 1, w: "SMART: a baseline, a target and a deadline." }
  ],
  build: [
    { l: "S", n: "Specific", o: ["Get better at stuff", "Reduce first-off inspection rejects on Press 4", "Be more careful"], c: 1 },
    { l: "M", n: "Measurable", o: ["from 6 to 2 a month", "a lot", "as much as possible"], c: 0 },
    { l: "A", n: "Achievable", o: ["working on your own with no help", "with a refresher on the setting procedure and a weekly check-in with me", "by doing double hours"], c: 1 },
    { l: "R", n: "Relevant", o: ["so our customers get right-first-time parts", "because I said so", "to keep the office happy"], c: 0 },
    { l: "T", n: "Time-bound", o: ["at some point", "eventually", "by 30 June"], c: 2 }
  ],
  convo: {
    who: "Jordan", role: "Press setter",
    intro: "An audit found that on 4 jobs in the last 2 weeks, Jordan's first-off inspection record wasn't completed before the run started. You've booked a private room for 20 minutes. Choose what you say. Every choice moves the score and Jordan's trust.",
    steps: [
      { stage: "Open", say: "Jordan sits down, arms folded. \"What's this about?\"", o: [
        { t: "\"Thanks for coming in. I want to talk about first-off records. I've got some facts to share, and I want to hear your side too.\"", p: 10, tr: 15, re: "Jordan unfolds his arms a little. \"OK. Go on.\"" },
        { t: "\"I'll keep it quick. You keep missing your first-off checks, so sort it out.\"", p: 0, tr: -25, re: "\"Right. So I'm already guilty, then.\"" },
        { t: "\"How was your weekend? How's the family?\" (ten minutes of chat)", p: 4, tr: 0, re: "Jordan is friendly, but he's wondering why he's really here. Time is ticking." }
      ] },
      { stage: "Facts", say: "\"So what's the problem?\"", o: [
        { t: "\"Quality are moaning about you again.\"", p: 0, tr: -20, re: "\"Quality always moan. What have they said?\"" },
        { t: "\"On 4 jobs in the last 2 weeks, the first-off record wasn't done before the run started. Those parts had to be quarantined and re-inspected.\"", p: 10, tr: 10, re: "Jordan nods slowly. \"Yeah. I know which ones you mean.\"" },
        { t: "\"Your records just haven't been great lately.\"", p: 4, tr: -5, re: "\"Which ones? I fill loads in.\"" }
      ] },
      { stage: "Listen", say: "\"Look, I've been covering two presses since Sam left, and the inspector isn't always free when I'm ready to run.\"", o: [
        { t: "\"That's not an excuse.\"", p: 0, tr: -25, re: "Jordan goes quiet. You won't hear anything else useful today." },
        { t: "\"OK, tell me more. When does it happen, and what gets in the way?\"", p: 10, tr: 15, re: "Jordan explains the waits, and that he's felt pressure to keep the press running." },
        { t: "\"Right, leave it with me. I'll sort it with quality.\"", p: 5, tr: 5, re: "\"Cheers.\" But you've taken the problem off him. He hasn't agreed to anything." }
      ] },
      { stage: "Agree", say: "\"So what happens now?\"", o: [
        { t: "\"Just try harder, yeah?\"", p: 0, tr: -10, re: "\"Sure.\" Nothing has changed, and you both know it." },
        { t: "\"Let's both keep an eye on it.\"", p: 4, tr: 0, re: "Friendly, but vague. In two weeks neither of you will remember what was agreed." },
        { t: "\"What would make sure the check is done every time?\" Then agree: no run starts until the record is signed, Jordan flags straight away if the inspector isn't free, and you look at the two-press cover by Friday.", p: 10, tr: 15, re: "\"Yeah, I can do that. And it helps if you sort the cover.\"" }
      ] },
      { stage: "Close", say: "Jordan stands up to leave.", o: [
        { t: "\"I'll write up what we've agreed and send it to you today. We'll review in two weeks, and I'll check in with you before then.\"", p: 10, tr: 10, re: "\"Fair enough. Thanks.\" Clear, recorded, followed up." },
        { t: "\"Great, glad that's sorted.\" (nothing recorded, no review date)", p: 4, tr: 0, re: "It feels fine today. In a month, nobody can say what was agreed." },
        { t: "\"Don't let me down again.\"", p: 0, tr: -15, re: "Jordan walks out feeling told off, not supported." }
      ] }
    ]
  },
  quiz: [
    { q: "Which of these objectives is SMART?", o: ["Improve your quality this year.", "Reduce first-off rejects on Press 4 from 6 to 2 a month by 30 June.", "Be more proactive with customers.", "Work harder and make fewer mistakes."], c: 1, e: "It's specific, measurable, achievable, relevant and has a date." },
    { q: "Output on a cell has dropped for three weeks. What should you do first?", o: ["Tell the operator to speed up.", "Wait and see if it picks up.", "Look at the data and walk the cell before you decide what's wrong.", "Email the whole team about output."], c: 2, e: "Data first, people second. Look for the pattern before you judge." },
    { q: "Scrap on a cell is steady all month, apart from one high day. What does that most likely call for?", o: ["Find out what was different on that day.", "Change the whole process.", "Tell the team they're getting careless.", "Ignore it completely."], c: 0, e: "A one-off spike in a stable process needs its own cause found, not a full overhaul." },
    { q: "When should a manager hold a return-to-work conversation?", o: ["Only after long absences.", "Only when HR asks.", "Only for people with poor attendance.", "After every absence, for everyone."], c: 3, e: "Every time, for everyone. It's fair, consistent and it's where you find out how to help." },
    { q: "You notice someone's absences keep falling on Mondays. What's the best approach?", o: ["Give them a formal warning straight away.", "Have a private, factual conversation, ask what's going on, and follow the G&O procedure.", "Mention it in the team meeting.", "Say nothing, as they're a good worker."], c: 1, e: "A pattern is a fact to explore privately and fairly, not proof of anything." },
    { q: "In a performance conversation, what should you do after stating the facts?", o: ["Ask for their view and listen.", "Move straight to the consequences.", "Tell them what they must do.", "End the meeting."], c: 0, e: "Listening first is how you find the real cause, and it builds the trust needed for change." },
    { q: "Why is \"do better\" a poor objective?", o: ["It's too hard.", "It's too long.", "It isn't specific or measurable, so neither of you knows when it's achieved.", "It doesn't mention pay."], c: 2, e: "If they can't see the target, they can't hit it." },
    { q: "How often should people get feedback on their performance?", o: ["Once a year at their review.", "Regularly, and close to the moment it happens.", "Only when something goes wrong.", "Only when they ask."], c: 1, e: "Little and often, specific and timely. No surprises at review time." },
    { q: "A team member is repeatedly rude to colleagues. What's the right approach?", o: ["Leave it, as it's just their personality.", "Tell them off in front of the team so everyone sees it's dealt with.", "Address it early and in private with specific examples, and follow the G&O procedure, speaking to HR if needed.", "Move them to another area without saying why."], c: 2, e: "Conduct works like performance: deal with it early and in private, with facts, consistently, following the procedure." },
    { q: "What should happen at the end of a performance conversation?", o: ["Agree specific actions, write them down and set a review date.", "Nothing. The chat was enough.", "Tell them you'll be watching them.", "Send a summary to the whole team."], c: 0, e: "Clear, recorded and followed up. Otherwise nothing changes." }
  ],
  suggest: [
    ["Rewrite my team's objectives so every one has a measure and a date."],
    ["Check my team's data every week and walk the area before I decide what's wrong."],
    ["Hold a return-to-work conversation after every absence, for everyone."],
    ["Give one piece of specific feedback every day, good or developmental."],
    ["Have the conversation I've been putting off within the next week."],
    ["Write up what we agree in every one-to-one and set a review date."]
  ]
};
