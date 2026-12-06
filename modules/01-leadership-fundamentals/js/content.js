/* G&O Springs - Management & Leadership pathway, Module 1: Leadership Fundamentals - content */
window.GO_CONTENT = {
  scale: ["Never", "Rarely", "Sometimes", "Often", "Always"],
  rating: [
    { t: "Explain the why, not just the what, when I give someone a task", s: "Explain the why behind every task I give this month" },
    { t: "Set clear expectations: what, by when and to what standard", s: "Use what / by when / to what standard for every task I hand out" },
    { t: "Follow the rules I expect my team to follow, even when I'm busy", s: "Do every check and wear every bit of PPE I expect from my team, every time" },
    { t: "Stop and challenge a skipped standard rather than walk past it", s: "Stop and challenge every skipped standard I see, calmly, on the spot" },
    { t: "Treat everyone the same, including people I'm friends with", s: "Use the same rules and criteria for everyone, friends included" },
    { t: "Ask my team for their ideas and really listen to the answer", s: "Ask my team one open question a week about what's getting in their way" },
    { t: "Do what I said I'd do, when I said I'd do it", s: "Write down every promise I make to my team and close it out by the date" },
    { t: "Spend time developing people, not just getting today's work out", s: "Book 15 minutes with one team member each week to talk about their development" }
  ],
  roles: [
    { t: "Keep people safe", b: "Everyone goes home in the same condition they came in. You set the tone on guards, checks, PPE and housekeeping, and you act when something isn't right.", g: "Safety" },
    { t: "Deliver quality and on time", b: "Our springs go into aerospace products. Your team's standards on every check and every record protect the customer, and our reputation.", g: "Customer" },
    { t: "Set and hold standards", b: "Procedures, 6S and check sheets only work if someone holds the line. That someone is now you, consistently, for everyone.", g: "Standards" },
    { t: "Develop your people", b: "Spot potential, build skills and grow the next team leader. A team that only works when you're there isn't a strong team yet.", g: "People" },
    { t: "Communicate both ways", b: "Explain what's happening and why, and carry your team's concerns and ideas upwards. People can't follow a plan they don't understand.", g: "Communication" },
    { t: "Be fair and look after wellbeing", b: "Treat people consistently, notice when someone isn't OK, and follow the G&O procedure or speak to HR when something needs more than a chat.", g: "Fairness" }
  ],
  vs: {
    sup: ["Focuses on today's output", "Checks that the work is done", "Tells people what to do", "Reacts to problems", "Relies on authority: \"because I said so\""],
    lead: ["Focuses on today and tomorrow", "Builds people who do it right without being watched", "Explains why and asks for ideas", "Prevents problems by setting standards", "Earns respect: \"because it makes sense\""]
  },
  swipe: [
    { t: "Checking this morning's output against the plan", k: "s", w: "Supervising: making sure today's work is on track. Essential, but it's the task, not the people." },
    { t: "Allocating jobs to machines for the day", k: "s", w: "Supervising: organising the work." },
    { t: "Chasing a late delivery of wire from a supplier", k: "s", w: "Supervising: removing a blocker for today's work." },
    { t: "Checking check sheets have been filled in", k: "s", w: "Supervising: confirming the task has been done." },
    { t: "Approving holiday requests on time", k: "s", w: "Supervising: important admin that keeps things running." },
    { t: "Moving people between jobs to cover a gap", k: "s", w: "Supervising: getting today's work covered." },
    { t: "Explaining why a new inspection step matters to the customer", k: "l", w: "Leading: people commit to a standard when they understand why." },
    { t: "Coaching an operator to solve a problem themselves", k: "l", w: "Leading: building capability, so they don't need you next time." },
    { t: "Asking the team what's getting in their way", k: "l", w: "Leading: listening builds trust and surfaces problems early." },
    { t: "Doing the guard check yourself, even when you're rushing", k: "l", w: "Leading by example: your team copies what you do, not what you say." },
    { t: "Talking with someone about where they want to be in two years", k: "l", w: "Leading: developing your people and your future team leaders." },
    { t: "Thanking someone for specific good work in front of the team", k: "l", w: "Leading: specific recognition shows what good looks like." }
  ],
  standard: [
    { task: "Your work area needs bringing back to 6S standard after a busy week.", vague: "\"Can you tidy up a bit when you get a chance?\"",
      slots: {
        what: [{ t: "Get the area back to the 6S standard: tools on shadow boards, floor clear, bins emptied", ok: 1 }, { t: "Sort the area out", ok: 0 }, { t: "Make it look nice", ok: 0 }],
        when: [{ t: "By 3pm today, before the end-of-day check", ok: 1 }, { t: "When you get a minute", ok: 0 }, { t: "ASAP", ok: 0 }],
        std: [{ t: "So it matches the 6S photo board, and we'll check it together at 3pm", ok: 1 }, { t: "Do your best", ok: 0 }, { t: "Better than last time", ok: 0 }]
      } },
    { task: "A new starter needs to complete first-off inspection paperwork correctly.", vague: "\"Make sure you do the paperwork.\"",
      slots: {
        what: [{ t: "Complete the first-off inspection record for every new batch before running on", ok: 1 }, { t: "Do the forms", ok: 0 }, { t: "Fill in whatever you can", ok: 0 }],
        when: [{ t: "Before the second part of every batch is made", ok: 1 }, { t: "At the end of the week", ok: 0 }, { t: "Whenever Quality asks", ok: 0 }],
        std: [{ t: "Every box filled, signed, and measurements within the drawing tolerance", ok: 1 }, { t: "Roughly right", ok: 0 }, { t: "Same as everyone else does it", ok: 0 }]
      } },
    { task: "You need a team member to update the team training records.", vague: "\"Can you look at the training stuff?\"",
      slots: {
        what: [{ t: "Update the team skills matrix with the training done this month", ok: 1 }, { t: "Look at the training", ok: 0 }, { t: "Sort out the records thing", ok: 0 }],
        when: [{ t: "By Friday at 12, so I can review it before Monday's meeting", ok: 1 }, { t: "Sometime soon", ok: 0 }, { t: "Before it becomes a problem", ok: 0 }],
        std: [{ t: "Each person's name, the skill, the date and the trainer, with gaps highlighted in red", ok: 1 }, { t: "However you think", ok: 0 }, { t: "Just get it done", ok: 0 }]
      } }
  ],
  scenarios: [
    { id: "friend", tag: "Factory floor", img: "flowline.jpg", title: "From colleague to manager",
      setup: "You've just been promoted to team leader of the team you've worked in for six years. On your first Friday, your good mate Dan catches you at the coffee machine: \"You'll see me right with the easy jobs, yeah? And you won't mind if I'm a bit late back from break now and then. We go way back.\"",
      steps: [
        { q: "What do you do?", o: [
          { t: "Laugh it off, say \"course, mate\", and plan to deal with it later", r: 0, tr: -1, sd: -2, f: "Two weeks later Dan has been late back three times and has had the easy jobs all week. Others have noticed. You overhear: \"It's who you know round here now.\"", n: "Now you have a fairness problem as well as a Dan problem. A week later you have to decide who gets a popular training place on the new machine." },
          { t: "Have a quiet word with Dan in private: the friendship stays, but the rules are the same for everyone, including him", r: 2, tr: 1, sd: 2, f: "Dan is a bit quiet for a day. Then he says: \"Fair enough. I'd probably do the same.\" The team see the same rules applied to everyone, so they start to trust your decisions.", n: "A week later you have to decide who gets a popular training place on the new machine." },
          { t: "Avoid Dan, and be extra strict with him so nobody can say you're biased", r: 0, tr: -2, sd: 1, f: "Dan feels picked on and stops talking to you. The team see someone treated unfairly, just in the other direction. Being harder on friends is still being unfair.", n: "Things are tense. A week later you have to decide who gets a popular training place on the new machine." }
        ] },
        { q: "Dan and Priya both want the training place. Priya's skills record and attendance are stronger. What do you do?", o: [
          { t: "Give it to Priya, and explain the criteria openly so Dan knows what he needs to do next time", r: 2, tr: 2, sd: 2, f: "Priya is delighted. Dan is disappointed, but he can see the decision was fair and knows exactly what to work on. The team learn that your decisions are based on clear criteria." },
          { t: "Give it to Dan, to keep him on side", r: 0, tr: -2, sd: -2, f: "Priya feels overlooked and starts looking at jobs elsewhere. The team decide that friendship beats performance. Trust is hard to win back once it's gone." },
          { t: "Let them sort it out between themselves", r: 1, tr: -1, sd: -1, f: "It turns into an argument, and the decision you avoided lands back on your desk. Making fair calls is part of the job, even when it's uncomfortable." }
        ] }
      ],
      learn: "Friendship isn't the problem. Inconsistency is. Same rules, same criteria, for everyone, and explain your decisions." },
    { id: "guard", tag: "Factory floor", img: "cnc.jpg", title: "The thing you walk past",
      setup: "You're late for a customer quality meeting in the office. As you cut across the factory floor, you see an experienced operator start a machine without doing the guard check. They see you see them.",
      steps: [
        { q: "What do you do?", o: [
          { t: "Keep walking. You'll mention it later when you're not so rushed", r: 0, tr: -1, sd: -2, f: "You forget. The next day two other people skip the check too. Everyone saw you see it and say nothing, so the message landed: when we're busy, the check is optional.", n: "Later that week, you raise it with the operator. They shrug." },
          { t: "Stop. Ask them to stop the machine and do the check with you, then message the meeting that you'll be five minutes late", r: 2, tr: 1, sd: 2, f: "It takes four minutes. The operator is a bit embarrassed but does the check properly. The people nearby noticed that you stopped, even though you were in a hurry.", n: "Once the check is done, the operator says something." },
          { t: "Shout \"Do your checks!\" across the floor and keep walking", r: 1, tr: -1, sd: 0, f: "The check gets done, grudgingly, and the operator feels shown up in front of everyone. You stopped the risk this time, but you didn't find out why it happened.", n: "Later, the operator comes to find you." }
        ] },
        { q: "\"Everyone skips it when we're busy. The targets are tight.\" How do you respond?", o: [
          { t: "Thank them for being honest, ask what makes it hard, and agree to raise the time pressure with the team and your own manager", r: 2, tr: 2, sd: 2, f: "You find out the check takes longer than it should because the guard is awkward to open. You raise it, it gets looked at, and the team see that safety comes first, and that speaking up gets results." },
          { t: "\"Rules are rules. Next time it's formal.\"", r: 1, tr: -2, sd: 1, f: "The check gets done while you're watching. But the reason it was skipped, the time pressure, is still there, and people now hide it from you instead of telling you." },
          { t: "\"Fair enough. Just make sure nothing happens.\"", r: 0, tr: -1, sd: -2, f: "You've just agreed a new, lower standard. If someone is hurt, you'll have to explain why you knew and accepted it." }
        ] }
      ],
      learn: "The standard you walk past is the standard you accept. Stop, fix it calmly, then find out why it happened." },
    { id: "starter", tag: "Factory floor", img: "test.jpg", title: "What does good look like?",
      setup: "Sam joined three weeks ago and works on the press. Quality keep querying Sam's parts. When you ask what's going on, Sam says: \"Honestly, nobody's told me what good looks like. I just copy what Jo does.\"",
      steps: [
        { q: "What do you do?", o: [
          { t: "Tell Sam to watch Jo more closely", r: 0, tr: -1, sd: -1, f: "Jo has a few shortcuts of their own, so Sam picks those up too. The queries carry on, and Sam's confidence drops.", n: "Two days later, Sam's parts are still being queried, and Sam is getting anxious." },
          { t: "Sit with Sam. Go through the drawing and the check sheet, show a good part next to a reject, and agree when you'll check back", r: 2, tr: 2, sd: 2, f: "Sam suddenly gets it: \"Oh, so that's what they're measuring.\" The next batch passes. Sam knows what good looks like, and knows you'll be back.", n: "Two days later, Sam's parts are good, but slower than Jo's." },
          { t: "Send Sam the procedure document to read", r: 1, tr: 0, sd: 1, f: "Sam reads it, but the procedure doesn't show what a borderline part looks like. Some queries stop and some carry on.", n: "Two days later, Sam's parts are better but slow, and Sam isn't sure if that's OK." }
        ] },
        { q: "What do you say to Sam now?", o: [
          { t: "Praise the specific progress on quality, then agree a realistic speed target and a date to review it", r: 2, tr: 2, sd: 2, f: "Sam feels noticed and knows exactly what's next. Quality first, then speed, with a clear target. That's an expectation Sam can actually meet." },
          { t: "\"Good, but you need to match Jo's speed now\"", r: 0, tr: -2, sd: -1, f: "Sam rushes to keep up and the quality slips again. Setting an expectation without a realistic timescale sets people up to fail." },
          { t: "Say nothing. No news is good news", r: 1, tr: -1, sd: 0, f: "Sam has no idea whether it's going well. New starters need feedback most of all, and silence often feels like disapproval." }
        ] }
      ],
      learn: "People can't hit a standard they've never been shown. Show it, explain it, check it, and give feedback." }
  ],
  trust: {
    title: "Trust bank: deposit or withdrawal?",
    intro: "Every interaction with your team either pays into their trust in you or takes something out. Sort each action.",
    buckets: [{ id: "d", name: "\u2713 Deposit", sub: "Builds trust and respect", cls: "b-good" }, { id: "w", name: "\u2717 Withdrawal", sub: "Takes trust away", cls: "b-bad" }],
    items: [
      { t: "Doing what you said you'd do, on time", k: "d", w: "Deposit: reliability is the foundation of trust." },
      { t: "Admitting \"I got that wrong\"", k: "d", w: "Deposit: owning mistakes makes it safe for others to own theirs." },
      { t: "Backing your team in front of others, then dealing with issues in private", k: "d", w: "Deposit: praise in public, challenge in private." },
      { t: "Asking for ideas, and acting on some of them", k: "d", w: "Deposit: people trust leaders who listen and act." },
      { t: "Promising to \"look into it\" and never coming back", k: "w", w: "Withdrawal: broken promises add up fast." },
      { t: "Talking about one team member to another", k: "w", w: "Withdrawal: if you talk about them, they'll assume you talk about everyone." },
      { t: "Bending the rules for people you like", k: "w", w: "Withdrawal: favouritism destroys fairness." },
      { t: "Taking the credit for the team's idea", k: "w", w: "Withdrawal: give the credit away and you'll get more ideas." }
    ]
  },
  example: [
    { h: "They watch your feet, not your mouth", p: "If you skip PPE \"just for a second\", your team learn that PPE is optional. What you do every day sets the real standard." },
    { h: "Your mood is contagious", p: "Walk in stressed and snapping, and the whole area tightens up. Stay calm under pressure, and people copy that too." },
    { h: "Busy is when it counts", p: "Anyone can follow the standard on a quiet day. Your team learn what really matters by what you do when it's busy." },
    { h: "Own it out loud", p: "\"I said I'd sort that and I didn't. That's on me.\" When you own your mistakes, your team stop hiding theirs." }
  ],
  quiz: [
    { q: "What is the main difference between supervising and leading?", o: ["Supervising focuses on today's task; leading also builds people and standards for the future", "Leaders don't need to check the work", "Supervising is for team leaders and leading is for senior managers", "There is no real difference"], c: 0, e: "You need both. Supervising keeps today on track; leading builds a team that does it right without being watched." },
    { q: "Which of these is a clear expectation?", o: ["\"Get the area back to the 6S standard by 3pm, matching the photo board. We'll check it together.\"", "\"Tidy up when you get a chance.\"", "\"Make it better than last time.\"", "\"Sort it ASAP.\""], c: 0, e: "A clear expectation says what, by when and to what standard." },
    { q: "Your good friend is now in your team and expects favours. What's the best approach?", o: ["Talk privately: the friendship stays, but the same rules apply to everyone", "Give small favours to keep the friendship", "Be extra strict with them to prove you're fair", "Ask HR to move them to another team"], c: 0, e: "Fairness means the same rules for everyone. Neither favours nor extra strictness." },
    { q: "You're rushing to a meeting and see someone skip a guard check. What should you do?", o: ["Stop, make sure the check is done, and find out why it was skipped", "Keep walking and mention it later", "Shout across to them and keep going", "Report them without speaking to them"], c: 0, e: "The standard you walk past is the standard you accept. Fix it calmly on the spot, then find out why." },
    { q: "A new starter's parts keep getting queried. What's the most effective first step?", o: ["Show them the standard: the drawing, the check sheet, a good part next to a reject", "Tell them to copy an experienced colleague", "Email them the procedure", "Wait to see if it improves"], c: 0, e: "People can't hit a standard they've never been shown." },
    { q: "Which action is a trust deposit?", o: ["Doing what you said you'd do, on time", "Promising to look into something and never coming back", "Taking credit for a team idea", "Discussing one team member with another"], c: 0, e: "Reliability builds trust. The others are withdrawals." },
    { q: "Why should you explain the \"why\" behind a task?", o: ["People commit to a standard when they understand why it matters", "It makes the conversation longer", "So you don't have to check the work", "It only matters for big tasks"], c: 0, e: "Understanding the why turns compliance into commitment." },
    { q: "What does \"leading by example\" mean day to day?", o: ["Following every standard you expect from others, especially when you're busy", "Doing your team's jobs for them", "Working longer hours than everyone else", "Never admitting mistakes"], c: 0, e: "Your team copy what you do, especially under pressure." },
    { q: "Someone tells you a check gets skipped because \"the targets are tight\". What's the best response?", o: ["Thank them, find out what makes it hard, and raise the pressure issue so it can be fixed", "Agree it's fine when you're busy", "Threaten formal action and walk away", "Ignore it, as it's not your problem"], c: 0, e: "Hold the standard and fix the cause. That way people keep telling you the truth." },
    { q: "Which of these is part of a manager's responsibilities at G&O?", o: ["All of these: safety, quality and delivery, standards, developing people, communication and fairness", "Only hitting output targets", "Only keeping people safe", "Only passing messages down from senior managers"], c: 0, e: "The job is broad. Most new managers spend most of their time on the task and least on people. Watch that balance." }
  ],
  commitSugg: {
    start: ["Explaining the why when I hand out a task", "Using what / by when / to what standard", "Asking my team what's getting in their way", "Giving specific feedback within 24 hours"],
    stop: ["Walking past standards when I'm busy", "Saying \"I'll look into it\" without a date", "Doing tasks myself that I should be teaching", "Letting friendships affect decisions"],
    keep: ["Being approachable", "Following up on safety", "Recognising good work", "Being honest with my team"]
  }
};
