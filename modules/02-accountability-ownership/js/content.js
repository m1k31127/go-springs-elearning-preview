/* G&O Springs - Management & Leadership pathway - Module 2: Accountability & Ownership
   All learner-facing wording below was written for this module (not taken from a G&O source). */
window.GO_CONTENT = {
  rate: {
    scale: ["", "Never", "Rarely", "Sometimes", "Often", "Always"],
    q: [
      "I take ownership of a problem in my area, even when it wasn't my mistake.",
      "When I delegate, I give a clear outcome, deadline and standard.",
      "I follow up delegated actions on the date I said I would.",
      "I only close an action once I've checked it's really done.",
      "When someone doesn't deliver, I raise it with them directly and early.",
      "When something goes wrong, I ask \"what happened?\" before \"who did it?\""
    ],
    tips: [
      "Start saying \"I'll find out and come back to you by...\" instead of passing problems on.",
      "Use the 6-point hand-off every time I delegate something that matters.",
      "Put a check-in date in my diary the moment I delegate an action.",
      "Ask to see the evidence before I close any action.",
      "Have the conversation within 48 hours when an agreed action slips, not at the next review.",
      "Open every problem review with \"what happened, and what allowed it?\""
    ]
  },
  owner: [
    { t: "Notice it", b: "See the problem and say so. Owners don't walk past a late order, a missed check or a messy action log." },
    { t: "Own it", b: "\"This is mine to get sorted.\" You may not have caused it, but you'll make sure it gets resolved." },
    { t: "Act on it", b: "Take the next step now: a call, a decision, a clear hand-off. Small and quick beats perfect and late." },
    { t: "Follow it up", b: "Check it actually happened. Most dropped balls fall between \"I asked\" and \"it's done\"." },
    { t: "Learn from it", b: "Ask what would stop it happening again, and change the process, not just the person." }
  ],
  below: ["Blame others", "Make excuses", "Deny or ignore it", "Wait and hope"],
  above: ["Notice it", "Own it", "Act on it", "Follow it up"],
  scenarios: [
    { id: "order", tag: "Office & factory floor", img: "flowline", title: "The order nobody owned",
      intro: "A customer order for compression springs ships three days late. The customer rings Sales, unhappy. In the review, Planning says \"Production didn't finish it in time.\" Production says \"The wire came in late.\" Stores says \"Nobody told us it was urgent.\" The area is yours.",
      d1: { q: "Everyone is looking at you. What do you say first?", o: [
        { t: "\"Right, who dropped the ball? I need a name to give the customer.\"", r: 0, c: "The room goes quiet. People start protecting themselves, and nobody mentions the real gap. You leave with a name but no fix." },
        { t: "\"Getting this sorted is on me. Let's walk through it step by step, from order to dispatch. No names yet, just facts.\"", r: 2, c: "People relax and start talking. Within ten minutes it's clear: the urgent flag sat in an email that nobody actioned. Now you've found something you can fix." },
        { t: "\"Let's not dwell on it. These things happen. Just make sure it doesn't happen again.\"", r: 1, c: "Relief all round, but nothing changes. Nobody knows what \"make sure\" means, and two weeks later a similar order is at risk." } ] },
      d2: { q: "The customer wants an answer today. What do you do next?", o: [
        { t: "Call the customer yourself. Apologise, give a realistic recovery date and say what you're changing so it doesn't happen again.", r: 2, f: "Strong ownership. Customers forgive a problem far more readily than they forgive excuses or silence." },
        { t: "Ask Sales to tell the customer it was a wire supplier problem.", r: 0, f: "This passes the blame outside the business, and it's only part of the story. If the customer finds out, trust takes a much bigger hit." },
        { t: "Email the customer a new date and leave the process as it is.", r: 1, f: "It answers the customer, but the gap that caused the delay is still there. Ownership means fixing the cause too." } ] }
    },
    { id: "audit", tag: "Factory floor", img: "heat", title: "The audit action that went quiet",
      intro: "Two weeks ago, after an internal audit, you asked Sam, one of your team leaders, to \"sort the labelling in the coiling area\". You haven't heard anything since. The audit follow-up is in three days.",
      d1: { q: "What do you do today?", o: [
        { t: "Stay late and do it yourself. It's quicker than chasing.", r: 0, c: "It gets done, but Sam has learned that if he waits, you'll pick it up. You now have two jobs, and the real problem hasn't been touched." },
        { t: "Find Sam today. Ask how it's going and what's in the way, then re-agree what \"done\" looks like, the date, and when you'll check in.", r: 2, c: "Sam admits he wasn't sure what \"sort\" meant and was waiting on labels from Purchasing. Ten minutes of conversation clears both blockers." },
        { t: "Send Sam a sharp email, copying in the Operations Manager: \"This is now overdue.\"", r: 0, c: "Sam feels ambushed and gets defensive. The action is no closer, and the relationship has taken a knock. It's also the first time you've chased it." } ] },
      d2: { q: "Looking back, your original request was vague, with no date and no check-in. What will you change?", o: [
        { t: "Stop giving important actions to Sam.", r: 0, f: "This punishes Sam for a gap in how the task was handed over, and it means he never develops." },
        { t: "Use the 6-point hand-off when I delegate, and put a halfway check-in in my diary straight away.", r: 2, f: "Spot on. Clear hand-offs and planned check-ins stop actions going quiet, and they make it easy for people to succeed." },
        { t: "Ask Sam to send me updates \"whenever he can\".", r: 1, f: "Better than nothing, but \"whenever\" usually means never. Agree a specific date and take ownership of the follow-up yourself." } ] }
    },
    { id: "reject", tag: "Production & quality", img: "quality", title: "The reject that bounced",
      intro: "A batch of springs fails final inspection on free length. Quality says Production didn't follow the set-up sheet. Production says Quality signed off the first-off sample, so it's Quality's problem. The batch sits in quarantine and the two team leaders have stopped speaking. You manage Production, and the Quality lead is your peer.",
      d1: { q: "Your team leader is waiting to see whose side you're on. What do you do?", o: [
        { t: "Back your team: \"Quality passed the first-off, so this one's on them.\"", r: 0, c: "Quality digs in. Now it's managers against managers, the batch is still in quarantine and the customer clock keeps ticking." },
        { t: "Get both team leaders and the Quality lead together at the batch: \"Let's fix the problem, not the blame. What do we actually know?\"", r: 2, c: "Facts come out quickly. The set-up sheet was revised last month, but an old copy was still at the machine, and the first-off was checked against the same old copy." },
        { t: "Escalate it to the Operations Manager to decide who's at fault.", r: 1, c: "A decision gets made above you, but neither team learns anything and the bad feeling lingers. You've handed the problem upward." } ] },
      d2: { q: "The root cause is an out-of-date set-up sheet at the machine. What now?", o: [
        { t: "Take formal action against the setter for using the wrong sheet.", r: 0, f: "The system let the old sheet stay in use. Punishing one person for a process gap teaches everyone to hide mistakes. (Where there's genuine misconduct, follow the G&O procedure and speak to HR.)" },
        { t: "Agree one joint action with Quality to control set-up sheet revisions at the machine, with an owner and a date, then share what you learned with both teams.", r: 2, f: "This is ownership across a boundary. You've fixed the cause, rebuilt the relationship and shown both teams how problems get solved here." },
        { t: "Swap the sheet for the right one and move on.", r: 1, f: "It fixes today's batch, but the same thing can happen with the next revision. Fix the process, not just the paperwork." } ] }
    }
  ],
  blame: {
    title: "Blame or Own?",
    intro: "Language gives it away. Sort each phrase into Blame or Own as fast as you can. You get bonus points for time left on the clock and for getting it right first time.",
    a: { name: "Own", sub: "Takes responsibility and moves forward", cls: "b-good" },
    b: { name: "Blame", sub: "Points elsewhere or looks for excuses", cls: "b-bad" },
    items: [
      { t: "\"I'll find out what happened and come back to you by 3pm.\"", k: "a", w: "Own. A clear next step and a time you can be held to." },
      { t: "\"That's on me. Here's what I'm doing to fix it.\"", k: "a", w: "Own. It accepts the problem and moves straight to action." },
      { t: "\"What could I have done differently?\"", k: "a", w: "Own. Leaders who ask this first make it safe for others to do the same." },
      { t: "\"Let's look at the process, not the person.\"", k: "a", w: "Own. It looks for the cause, not someone to blame." },
      { t: "\"I didn't make that clear enough. Let me reset it.\"", k: "a", w: "Own. It takes responsibility for a vague hand-off." },
      { t: "\"I'll check it's actually done before we close it.\"", k: "a", w: "Own. Following through is where accountability lives." },
      { t: "\"That's not my department.\"", k: "b", w: "Blame. Even if it isn't yours, you can still help get it to the right person." },
      { t: "\"Nobody told me.\"", k: "b", w: "Blame. An owner asks: \"What did I need to know, and who do I ask?\"" },
      { t: "\"Quality should have caught it.\"", k: "b", w: "Blame. It passes responsibility down the line." },
      { t: "\"I sent the email, so it's not my problem.\"", k: "b", w: "Blame. Sending a message isn't the same as making sure it's done." },
      { t: "\"It's always the same people.\"", k: "b", w: "Blame. It labels people instead of solving the problem." },
      { t: "\"I was only doing what I was told.\"", k: "b", w: "Blame. It hands your judgement to someone else." }
    ]
  },
  handoff: {
    vague: "\"Sam, can you sort the labelling in coiling?\"",
    parts: [
      { k: "What", t: "The outcome", add: "Every rack and bin in the coiling area needs a clear, correct label, so anyone can find the right material first time.", tip: "Describe the result you want, not just the task." },
      { k: "Why", t: "Why it matters", add: "It was raised at the internal audit, and mislabelled material is a quality risk.", tip: "People own things they understand." },
      { k: "By when", t: "The deadline", add: "Please have it finished by this Friday, before the audit follow-up.", tip: "A real date, not \"when you can\"." },
      { k: "Standard", t: "What \"done\" looks like", add: "Done means it matches the layout in the audit report, with nothing handwritten, and you've walked it with me.", tip: "Agree how you'll both know it's finished." },
      { k: "Authority", t: "What they can decide", add: "You can order labels from Purchasing and ask two operators for an hour each.", tip: "Hand over the authority with the task." },
      { k: "Check-in", t: "When you'll review", add: "Let's catch up for ten minutes on Tuesday to see how it's going.", tip: "Book it in the diary now. Don't leave it to chance." }
    ]
  },
  tracker: {
    intro: "You're back from two days off and your action log is overflowing. Each action burns down on a fuse. Decide quickly: Delegate it, Chase it or Close it. Answer right before the fuse runs out to score. A wrong call or a burnt-out fuse is a dropped ball.",
    rules: [
      { k: "delegate", t: "Delegate", d: "No owner yet, or you're holding something another person should own." },
      { k: "chase", t: "Chase", d: "Someone owns it, but it's overdue, has gone quiet or hasn't been checked." },
      { k: "close", t: "Close", d: "It's done to the agreed standard and you've seen the evidence." }
    ],
    items: [
      { t: "Customer complaint reply", d: "You drafted and sent it. The customer has confirmed they're happy with the response.", a: "close", w: "Done, and the customer has confirmed. Close it." },
      { t: "6S labelling in coiling", d: "Given to Sam two weeks ago. No update since.", a: "chase", w: "Sam owns it, but it's gone quiet. Chase it today." },
      { t: "New starter training plan", d: "Needed for next week. Nobody has been given it. Priya has the skills and wants to develop.", a: "delegate", w: "No owner, and Priya is ready to grow. Delegate it properly." },
      { t: "Gauge calibration", d: "Dan said it was \"nearly done\" last Friday. It's now overdue.", a: "chase", w: "\"Nearly done\" isn't done. Chase it with Dan." },
      { t: "Guard repair on press 4", d: "The engineer says it's fixed, but nobody has checked it yet.", a: "chase", w: "Never close a safety action on someone's word alone. Get it checked first." },
      { t: "Toolroom quote", d: "Returned, approved and filed. The requester has it.", a: "close", w: "Complete, with evidence. Close it." },
      { t: "Weekly scrap report", d: "You've done it yourself every week for a year. Jo in Quality is well placed to own it.", a: "delegate", w: "You're holding something Jo should own. Delegate it with a clear hand-off." },
      { t: "Packing instruction update", d: "Delegated to Chris and due yesterday. You haven't received it.", a: "chase", w: "It's overdue with a clear owner. Chase it now." }
    ]
  },
  steps: [
    "Restate the expectation that was agreed",
    "Describe the gap with facts, not opinions",
    "Explain the impact on the team or customer",
    "Ask, and really listen: what got in the way?",
    "Agree the action, the owner and the date",
    "Follow up when you said you would"
  ],
  stepWhy: [
    "Start from common ground: what you both agreed.",
    "\"The report was due Monday and I haven't had it\" is a fact. \"You're unreliable\" is a judgement.",
    "People step up when they see who is affected.",
    "There's often a blocker you didn't know about. Listen before you decide.",
    "Make it specific, so you both know what happens next.",
    "This is the step most managers skip, and it's the one that builds a culture."
  ],
  culture: [
    { t: "Was the expectation clear?", b: "Was it written down, agreed and understood, or just mentioned in passing?" },
    { t: "Did they have what they needed?", b: "Training, tools, time and information. Gaps here are management problems, not people problems." },
    { t: "Does the process make the mistake easy?", b: "Old documents left out, similar parts stored side by side, unclear handovers between teams." },
    { t: "What will stop it happening again?", b: "Fix the cause, share the learning and thank the person who raised it." }
  ],
  quiz: [
    { q: "What does ownership mean for a manager?", o: ["Taking responsibility for getting a problem resolved, even if you didn't cause it", "Doing every important task yourself", "Finding out who caused a problem as quickly as possible", "Only answering for the tasks in your job description"], c: 0, e: "Ownership is about making sure the problem gets resolved, whoever caused it." },
    { q: "When you delegate a task, what do you hand over?", o: ["The task and the authority to do it, while you stay accountable for the result", "Everything, including the accountability", "Only the parts of the task you don't enjoy", "Nothing until the person has proved themselves"], c: 0, e: "You can hand over the work and the authority, but as the manager you still own the outcome." },
    { q: "Which of these is the most complete delegation?", o: ["The outcome, why it matters, a deadline, the standard, their authority and a check-in date", "\"Can you sort this when you get a minute?\"", "A deadline and nothing else", "An email with the task title in the subject line"], c: 0, e: "The 6-point hand-off covers what, why, by when, the standard, authority and the check-in." },
    { q: "A delegated action has had no update for two weeks. What's the best first step?", o: ["Talk to the person, find out what's in the way, and re-agree the action and a check-in", "Do it yourself so it's off the list", "Email their manager to escalate it", "Wait. They'll tell you when it's done"], c: 0, e: "Talk first. There's often a blocker, and the original hand-off may have been unclear." },
    { q: "When should an action be closed?", o: ["When you've seen evidence it's done to the agreed standard", "When the person says it's nearly finished", "When the deadline has passed", "When nobody has mentioned it for a while"], c: 0, e: "Close on evidence, never on assumption, especially for anything to do with safety or quality." },
    { q: "Something has gone wrong. Which question should come first?", o: ["What happened, and what in the process allowed it?", "Who did this?", "How do we stop the customer finding out?", "Whose department is this?"], c: 0, e: "Start with facts and the process. \"Who\" questions shut people down." },
    { q: "Which phrase is ownership language?", o: ["\"I'll find out and come back to you by 3pm.\"", "\"Nobody told me.\"", "\"That's not my department.\"", "\"I sent the email, so it's not my problem.\""], c: 0, e: "It commits to a clear next step and a time you can be held to." },
    { q: "What's the main purpose of holding someone accountable?", o: ["To agree how to close the gap and help them deliver", "To punish them so they don't do it again", "To have a record for their file", "To show the team who's in charge"], c: 0, e: "Accountability looks forward: close the gap and help the person succeed." },
    { q: "Production and Quality are blaming each other for a reject. As a manager, what's your best move?", o: ["Bring both sides together around the facts and fix the process jointly", "Back your own team, whatever happened", "Let them sort it out between themselves", "Pick the side with the strongest argument"], c: 0, e: "Problems that cross team boundaries need owners who work across those boundaries." },
    { q: "What does a blame culture usually lead to?", o: ["Problems being hidden and the same mistakes coming back", "Higher standards and fewer mistakes", "Faster decisions", "Better teamwork"], c: 0, e: "When people fear blame, they hide problems, and nothing gets fixed." }
  ]
};
