/* G&O Springs — Continuous Improvement (Management & Leadership pathway, module 6). All wording written for this module. */
window.GO_CONTENT = {
  rate: [
    "When a problem comes back, I dig for the root cause instead of fixing the symptom again.",
    "I go and see the problem where it happens, with the people and the parts, before deciding what went wrong.",
    "I look at the process and the system before I look at the person.",
    "I check weeks later that a fix has actually worked, not just on the day.",
    "I spot and remove waste in my area as part of normal work.",
    "I involve the people who do the job when we change how it's done.",
    "I explain the 'why' behind a change before I ask people to adopt it."
  ],
  scale: ["Rarely", "Sometimes", "Often", "Usually", "Always"],

  sort: {
    title: "Firefighting or fixing?",
    intro: "Both have a place. Containment protects the customer today, but only a real fix stops the problem coming back. Sort each action.",
    buckets: [
      { id: "f", name: "\uD83D\uDD25 Firefighting", sub: "Deals with today's symptom", cls: "b-bad" },
      { id: "x", name: "\u2713 Fixing", sub: "Removes the cause for good", cls: "b-good" }
    ],
    items: [
      { t: "Re-sort the batch and ship it", k: "f", w: "Right. It protects the customer, but it's containment. The cause is still there." },
      { t: "Ask 'why?' until you reach something in the process you can change", k: "x", w: "Yes. That's how you reach a cause you can actually remove." },
      { t: "Adjust the machine and carry on", k: "f", w: "Right. It works today, and the same thing will happen next week." },
      { t: "Go and see the problem where it happens", k: "x", w: "Yes. The facts are at the machine or the desk, not in the meeting room." },
      { t: "Find out who was on the job and have a word", k: "f", w: "Right. Blame stops the questions before you reach the cause." },
      { t: "Update the standard so the fix sticks", k: "x", w: "Yes. If the standard doesn't change, the old way creeps back." },
      { t: "Add an extra inspection check and leave it there forever", k: "f", w: "Right. Inspection catches defects, it doesn't stop them being made." },
      { t: "Check weeks later that the problem hasn't come back", k: "x", w: "Yes. A fix isn't proven until the data says so over time." },
      { t: "Tell everyone to 'keep an eye on it'", k: "f", w: "Right. Hope isn't a countermeasure." },
      { t: "Use data to see when, where and how often it happens", k: "x", w: "Yes. Patterns in the data point you towards the cause." }
    ]
  },

  scenarios: {
    s1: {
      tag: "Factory floor", img: "flowline.jpg", title: "The fault that keeps coming back",
      intro: "Every week or so, final inspection finds a batch of compression springs over their free length. Each time, the setter adjusts the machine, the batch is re-sorted and the order goes out on time. It has happened five times in six weeks. Your production meeting starts in ten minutes.",
      start: "a",
      nodes: {
        a: { q: "What do you do?", o: [
          { t: "Report that it's sorted again, and ask the team to keep an eye on it.", r: 0, fb: "It feels efficient, but nothing has changed. The cause is still in the process, waiting.", n: "a2" },
          { t: "Go to the machine with the setter and the inspector, look at the parts and the data, and agree to find the root cause.", r: 2, fb: "Good call. You've gone to where the problem is, with the people who know it best.", n: "b2" },
          { t: "Put 100% inspection on that part so nothing can escape.", r: 1, fb: "Sensible containment: the customer is protected. But containment isn't a cure.", n: "c2" } ] },
        a2: { q: "Two weeks later it happens again, and this time some springs have already shipped. The customer raises a complaint. Now what?", o: [
          { t: "Pull the setter, inspector and quality together at the machine and start a proper root cause investigation, with an owner and a date.", r: 2, fb: "You got there in the end. The lesson: a repeat problem is a signal to stop and investigate, not to adjust again.", n: null },
          { t: "Find out who set the machine and give them a warning.", r: 0, fb: "The setter did what everyone always did. Blame makes people hide problems, and the fault still comes back next month.", n: null } ] },
        b2: { q: "The setter says: \"We've always just adjusted it. Nobody's ever had time to look properly.\" Doing it right will take a few hours of their time this week.", o: [
          { t: "Protect the time: agree who leads it, when you'll meet, and when you'll review it together.", r: 2, fb: "Excellent. You've made improvement part of the job, not an extra. Fixing it once is far cheaper than fixing it every week.", n: null },
          { t: "Ask them to fit it in around everything else.", r: 1, fb: "Good intention, but 'when you get a minute' rarely comes. Three weeks on, it's still being adjusted every week.", n: null } ] },
        c2: { q: "Nothing escapes now, but inspection has become a bottleneck, costs are rising and the fault still happens every week.", o: [
          { t: "Keep the inspection as temporary containment, and start a root cause investigation with a named owner and a date.", r: 2, fb: "Right balance. Protect the customer now, then remove the cause so the extra inspection can come off.", n: null },
          { t: "Leave it. It's working.", r: 0, fb: "It's working at hiding the problem. You're paying every week to catch a defect that you could stop being made.", n: null } ] }
      }
    },
    s2: {
      tag: "Factory floor", img: "hall.jpg", title: "The new 6S layout",
      intro: "You've introduced a new 6S layout on an assembly cell: shadow boards, marked floor areas and a home for every tool. A week in, tools are back on the benches. Two experienced team members say \"It was fine before,\" and one has started calling it \"the tidy police\".",
      start: "a",
      nodes: {
        a: { q: "What do you do?", o: [
          { t: "Remind everyone it isn't optional and that you'll be checking every day.", r: 0, fb: "You may get compliance while you're watching, but you won't get commitment.", n: "a2" },
          { t: "Get the team round the cell, explain why (safety, finding tools fast, quality), and ask: \"What isn't working for you?\"", r: 2, fb: "Great start. Resistance is often information. Now you'll find out what's really going on.", n: "b2" },
          { t: "Leave it. They'll get used to it eventually.", r: 0, fb: "Change that isn't led tends to fade.", n: "c2" } ] },
        a2: { q: "The cell looks tidy when you walk past, but people quietly work around it. One of your most experienced team members has stopped offering ideas in team meetings.", o: [
          { t: "Stop, sit down with the team, explain the why properly and ask what needs to change.", r: 2, fb: "Good recovery. Admitting you rushed it builds more trust than pushing harder.", n: null },
          { t: "Push harder: add a daily audit score to the team board.", r: 0, fb: "Now 6S is something done to the team, not by them. It will last as long as you keep policing it.", n: null } ] },
        b2: { q: "They tell you the torque driver's new home is four metres from where it's used, and nobody asked them where it should go.", o: [
          { t: "Let the team redesign that part of the layout, trial it for two weeks, then agree a simple daily check together.", r: 2, fb: "That's how change sticks: the people who do the job own the standard. 6S is built with the team, not imposed on them.", n: null },
          { t: "Thank them, but keep the layout. It's already been signed off.", r: 0, fb: "You asked, they answered, and nothing changed. Next time they won't bother telling you.", n: null } ] },
        c2: { q: "A month later the cell is back to how it was. The next time you introduce a change, people expect it to fade away too.", o: [
          { t: "Restart it properly: explain why, involve the team in the design, trial it and review it together.", r: 2, fb: "Better late than never. Change needs leading all the way through, not just launching.", n: null },
          { t: "Accept that 6S doesn't work on this cell.", r: 0, fb: "The method wasn't the problem. Without leadership, any change will slide back.", n: null } ] }
      }
    },
    s3: {
      tag: "Factory floor & office", img: "test.jpg", title: "The quick fix",
      intro: "For three months, an experienced operator has nudged a setting on her machine every morning to get the first parts into tolerance. It works, nobody has complained, and it's become \"just how we do it\". Then she's off for two weeks. Her cover doesn't know the trick, the first batch fails inspection and a delivery to the customer is late.",
      start: "a",
      nodes: {
        a: { q: "What do you do?", o: [
          { t: "Ask her to write the trick down when she's back so everyone can do it.", r: 1, fb: "That stops this exact failure, but the machine still drifts every morning. You've just made the quick fix official.", n: "a2" },
          { t: "Thank her for keeping things running, then ask: \"Why does the machine need nudging every morning?\" and investigate it together.", r: 2, fb: "Spot on. A workaround is a sign of a problem someone has been absorbing quietly.", n: "b2" },
          { t: "Ask why nobody told you about this.", r: 0, fb: "Fair question, wrong tone. People hear blame, and get defensive.", n: "c2" } ] },
        a2: { q: "The trick is in the instructions, but every morning still starts with a correction, and the first parts are still a risk.", o: [
          { t: "Treat the morning drift as a problem to solve. Get maintenance, the setter and the operator together to find out why.", r: 2, fb: "Good. You've moved from coping with the problem to removing it.", n: null },
          { t: "Leave it. The instructions cover it now.", r: 0, fb: "The cause is still there. The quick fix is just better hidden.", n: null } ] },
        b2: { q: "She's relieved: \"I've been saying for months it isn't right.\" The investigation points to a warm-up problem that maintenance can fix.", o: [
          { t: "Involve her in the fix, recognise her in front of the team and ask everyone what other workarounds they're using.", r: 2, fb: "Brilliant. You've fixed one problem and opened the door to finding the hidden ones.", n: null },
          { t: "Hand it to maintenance and move on.", r: 1, fb: "The fix will probably happen, but you've missed the chance to show the team that raising workarounds is valued.", n: null } ] },
        c2: { q: "The team goes quiet. You get the feeling there are other workarounds you don't know about.", o: [
          { t: "Change tack: thank people for keeping things going, and make it safe to raise every workaround so you can fix them properly.", r: 2, fb: "Good recovery. People bring problems to leaders who respond with curiosity, not blame.", n: null },
          { t: "Make a rule: no unapproved adjustments, ever.", r: 0, fb: "Workarounds won't go away. They'll just go underground, and you'll find out at the next late delivery.", n: null } ] }
      }
    }
  },

  whys: {
    problem: "About once a week, a batch of compression springs fails the free-length check at final inspection.",
    levels: [
      { q: "Why are the springs over length?", clue: "The first-off parts were in tolerance. A chart of the run shows length creeping up after about two hours.", o: [
        { t: "The operator wasn't concentrating.", ok: 0, trap: "Blame", fb: "Blame stops the questions. The evidence points at the process, not the person." },
        { t: "Length drifts during the run, even though the first-off was good.", ok: 1, fb: "Yes. That fits the evidence. Now, why does it drift?" },
        { t: "The wire is poor quality, so change supplier.", ok: 0, trap: "Jumping to a solution", fb: "Is there evidence? The wire certificate is in specification. Don't fix what you haven't proven." } ] },
      { q: "Why does length drift during the run?", clue: "The coiling point shows wear marks. When it was last changed, the drift disappeared for a few weeks.", o: [
        { t: "The machine is old, so we need a new one.", ok: 0, trap: "Jumping to a solution", fb: "Expensive, and not proven. The evidence points at one worn part, not the whole machine." },
        { t: "The inspector measures differently from the setter.", ok: 0, trap: "Guessing", fb: "Worth ruling out, but the gauge study is fine. Follow the evidence." },
        { t: "The coiling tooling is worn, so it can't hold length for long.", ok: 1, fb: "Yes. The wear marks and the pattern after each change back it up. Keep going." } ] },
      { q: "Why is the tooling worn?", clue: "The tooling is only changed when parts start failing. There's no set life or change point.", o: [
        { t: "There's no set change interval. It's only replaced when it fails.", ok: 1, fb: "Yes. Now you're into the system. Why is there no interval?" },
        { t: "The setter forgot to change it.", ok: 0, trap: "Blame", fb: "Forgot what? There's no standard to remember. That's a system gap, not a person." },
        { t: "It's cheap tooling.", ok: 0, trap: "Guessing", fb: "Possible, but untested. The evidence says it's never planned, whatever it costs." } ] },
      { q: "Why is there no change interval?", clue: "The planned maintenance schedule lists the machine itself, but not wear parts like tooling.", o: [
        { t: "Everyone's too busy.", ok: 0, trap: "Excuse", fb: "Everyone is busy. That's a reason to fix it once, not a cause." },
        { t: "The maintenance plan covers the machine, but not its wear parts.", ok: 1, fb: "Yes. One more why." },
        { t: "Maintenance don't care.", ok: 0, trap: "Blame", fb: "Blaming a team is still blame. What does the evidence say?" } ] },
      { q: "Why doesn't the plan cover wear parts?", clue: "When the plan was set up, nobody was given ownership of tooling life. It fell between production and maintenance.", o: [
        { t: "Nobody owns tooling life, so there's no standard for it.", ok: 1, fb: "Root cause found! It's a gap in ownership and standards, something you can actually fix." },
        { t: "Management didn't think of it.", ok: 0, trap: "Blame", fb: "It isn't about who. It's about what's missing in the system: an owner and a standard." },
        { t: "It's always been that way.", ok: 0, trap: "Excuse", fb: "That's exactly why it keeps happening. Keep digging for what's missing." } ] }
    ],
    counter: { q: "Case cracked. Which countermeasure will stop it coming back?", o: [
      { t: "Remind everyone to be more careful.", ok: 0, fb: "Being careful can't stop tooling wearing out." },
      { t: "Keep 100% inspection on this part forever.", ok: 0, fb: "Fine as short-term containment, but it pays to catch the problem instead of stopping it." },
      { t: "Give tooling life an owner, set a change interval, add it to the maintenance plan, then check the data for six weeks.", ok: 1, fb: "Exactly. Owner, standard, plan, then check. That's eliminating a recurring problem." } ] }
  },

  fish: {
    head: "Springs rejected for free length",
    bones: [
      { id: "p", n: "People" }, { id: "m", n: "Machine" }, { id: "me", n: "Method" },
      { id: "ma", n: "Material" }, { id: "mz", n: "Measurement" }, { id: "e", n: "Environment" }
    ],
    items: [
      { t: "New setter not yet trained on this part", k: "p" },
      { t: "No one sure what 'good' looks like at first-off", k: "p" },
      { t: "Worn coiling tooling", k: "m" },
      { t: "Feed rollers slipping", k: "m" },
      { t: "Set-up sheet out of date", k: "me" },
      { t: "No standard for in-process checks", k: "me" },
      { t: "Wire diameter at the top of its tolerance", k: "ma" },
      { t: "Wire batch changed part-way through the run", k: "ma" },
      { t: "Gauge overdue for calibration", k: "mz" },
      { t: "Two inspectors measure in different ways", k: "mz" },
      { t: "Machine cold first thing, warm by mid-morning", k: "e" },
      { t: "Poor lighting at the inspection bench", k: "e" }
    ]
  },

  lean: {
    principles: [
      ["Value", "What the customer is actually willing to pay for."],
      ["Value stream", "Every step from order to delivery. Which ones add value?"],
      ["Flow", "Work moves smoothly, without stops, queues or loops."],
      ["Pull", "Make what the customer needs, when they need it."],
      ["Perfection", "Keep improving, a little every day."]
    ],
    sixS: [
      ["Sort", "Remove what isn't needed in the area."],
      ["Set in order", "A place for everything, everything in its place, close to where it's used."],
      ["Shine", "Clean and inspect. Cleaning is a chance to spot problems early."],
      ["Standardise", "Agree the best way and make it visual, so anyone can see what normal looks like."],
      ["Sustain", "Make it a habit: short regular checks, led by the team."],
      ["Safety", "Build safety into every step: hazards removed, walkways clear, risks seen and fixed."]
    ]
  },

  wastes: [
    { k: "T", n: "Transport", d: "Moving materials or parts more than needed." },
    { k: "I", n: "Inventory", d: "More stock or work in progress than you need right now." },
    { k: "M", n: "Motion", d: "People walking, reaching or searching more than needed." },
    { k: "W", n: "Waiting", d: "People or parts standing idle, waiting for the next step." },
    { k: "O", n: "Overproduction", d: "Making more, or earlier, than the customer needs." },
    { k: "O", n: "Over-processing", d: "Doing more work than the customer requires." },
    { k: "D", n: "Defects", d: "Scrap, rework and anything that isn't right first time." },
    { k: "S", n: "Skills (unused)", d: "Not using people's ideas, knowledge and experience." }
  ],
  hunt: [
    { w: 0, x: 500, y: 92, d: "Parts travel the full length of the site between two steps that follow each other." },
    { w: 1, x: 300, y: 300, d: "Crates of work in progress stacked up between machines, some waiting for weeks." },
    { w: 2, x: 880, y: 330, d: "An operator walks to a cabinet across the floor every time a tool is needed." },
    { w: 3, x: 140, y: 250, d: "The machine is ready, but the operator is waiting for a first-off approval." },
    { w: 4, x: 640, y: 420, d: "The order is for 2,000 springs. 5,000 have been made, just in case." },
    { w: 5, x: 470, y: 470, d: "Every spring is checked three times, though the customer only requires one check." },
    { w: 6, x: 790, y: 470, d: "The reject bin is full again. Scrap and rework cost time and material." },
    { w: 7, x: 120, y: 450, d: "The ideas board is full of suggestions. Nobody has replied since March." }
  ],

  change: [
    ["Explain the why", "People support what they understand. Link the change to safety, quality or the customer."],
    ["Involve people early", "The people who do the job know where the problems are. Design it with them."],
    ["Trial and adjust", "Start small, test it, listen, and change what doesn't work."],
    ["Support and train", "Make it easy to do the new thing right."],
    ["Check and sustain", "Review it with the team until it becomes the new normal."]
  ],

  quiz: [
    { q: "The same fault keeps coming back every week. What does that most likely tell you?", o: ["The team needs to be more careful", "The symptom is being fixed, but the root cause hasn't been found and removed", "The customer's specification is too tight", "It's normal and nothing can be done"], c: 1, e: "A recurring problem is a sign that only the symptom has been treated." },
    { q: "What is the purpose of the 5 Whys?", o: ["To find out who made the mistake", "To produce a report quickly", "To dig past the symptoms to a root cause you can act on", "To ask five different people"], c: 2, e: "Keep asking why, using evidence, until you reach something in the process or system you can change." },
    { q: "During a 5 Whys, the answer is \"the operator wasn't careful\". What should you do?", o: ["Stop there and retrain the operator", "Keep asking: why did the process allow it to happen?", "Write it up as the root cause", "Move the operator to another job"], c: 1, e: "Stopping at a person is stopping at blame. Ask what in the process let it happen." },
    { q: "What is a fishbone (cause and effect) diagram used for?", o: ["Organising possible causes into categories so nothing is missed", "Tracking who is responsible for each action", "Showing production output over time", "Planning a 6S audit"], c: 0, e: "Categories like people, machine, method, material, measurement and environment help a team think wide before narrowing down." },
    { q: "Which of these is NOT one of the 8 wastes?", o: ["Waiting", "Over-processing", "Unused skills", "Planned maintenance"], c: 3, e: "The 8 wastes are transport, inventory, motion, waiting, overproduction, over-processing, defects and unused skills." },
    { q: "Making more springs than the customer ordered, \"just in case\", is which waste?", o: ["Overproduction", "Transport", "Motion", "Defects"], c: 0, e: "Making more or earlier than needed is overproduction. It often creates other wastes, like inventory." },
    { q: "What does the sixth S add in 6S?", o: ["Speed", "Safety", "Savings", "Schedule"], c: 1, e: "6S is Sort, Set in order, Shine, Standardise, Sustain and Safety." },
    { q: "Your team is pushing back on a new layout. What's the best first step?", o: ["Tell them it's not optional", "Wait for them to get used to it", "Explain why, ask what isn't working and involve them in improving it", "Bring the old layout back"], c: 2, e: "Resistance is often useful information. People commit to changes they help to shape." },
    { q: "A quick fix is in place to protect the customer. What should happen next?", o: ["Nothing, it's working", "Treat it as temporary containment and find and remove the root cause", "Add it to the standard as the permanent method", "Hide it so the customer doesn't worry"], c: 1, e: "Containment is right for now, but on its own it hides the problem and costs you every time." },
    { q: "How do you know a recurring problem has really been eliminated?", o: ["Nobody has mentioned it this week", "The person involved has been spoken to", "The data shows it hasn't come back over time and the new standard is being followed", "A report has been written"], c: 2, e: "That's the 'Check' in Plan, Do, Check, Act: prove the fix with data over time, then standardise it." }
  ],

  sugg: {
    start: ["Going to see problems where they happen before I decide anything", "Asking 'why?' with the team when a problem comes back", "Checking my fixes with data a few weeks later"],
    stop: ["Accepting 'we've always just adjusted it'", "Asking 'who?' before asking 'why?'", "Launching changes without asking the team first"],
    keep: ["Protecting the customer with containment when needed", "Thanking people who raise problems", "Holding short team reviews of what's working"],
    act: ["Run a 5 Whys on our most frequent problem with the team", "Ask my team which workarounds they use every day", "Walk my area and list the top 3 wastes I see", "Review one recent fix and check the data that it's held"]
  }
};
