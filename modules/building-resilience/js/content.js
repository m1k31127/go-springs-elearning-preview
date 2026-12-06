/* G&O Springs — Building Resilience: content */
window.GO_CONTENT = {
  moods: [
    { n: 1, t: "Running on empty", m: "Thanks for being honest. This module is short, practical and made for days like this." },
    { n: 2, t: "A bit stretched", m: "Very common. Small habits make the biggest difference when you're stretched." },
    { n: 3, t: "Okay", m: "Good place to be. Let's make \"okay\" even more solid." },
    { n: 4, t: "Pretty good", m: "Great. Resilience is also about staying strong so you can support others." },
    { n: 5, t: "Bouncing", m: "Brilliant. Keep hold of what is working for you and share it with the team." }
  ],
  habits: [
    { t: "Pause and breathe", b: "When pressure builds, stop for a moment. Breathe in slowly for 4, out for 6, a few times. It gives your thinking brain time to catch up before you react.", f: "After a stoppage, take three slow breaths and check your next step before you restart.", o: "Before replying to a tense email, pause, breathe, and read it again." },
    { t: "Look after the basics", b: "Sleep, water, regular food, movement and your proper breaks. They are not extras. A rested, fuelled body copes far better with a hard day.", f: "Take your full break away from the machine, and keep water close by.", o: "Step away from the screen at lunch, and stand up and stretch regularly." },
    { t: "Check your thinking", b: "Notice the story you are telling yourself. Swap \"I always get this wrong\" for \"I haven't got this yet, so what can I learn?\"", f: "After a scrapped part, ask \"what can we learn about the process?\" instead of \"I'm rubbish\".", o: "After tough feedback, ask \"what can I use from this?\" instead of \"I'm no good\"." },
    { t: "Stay connected", b: "Talk to people. A quick chat on a break, a thank you, or checking in on a colleague who is quiet makes the whole team stronger.", f: "Have a quick chat at the start of the day, and offer a hand to someone who is falling behind.", o: "Pick up the phone or walk over instead of only sending messages." },
    { t: "Focus on what you control", b: "You cannot control every order, change or mood. You can control your next step, your attitude and who you ask for help. Start there, one thing at a time.", f: "When the schedule changes, ask \"what is the next job I can do well?\"", o: "Write your top three jobs for the day and park the rest." },
    { t: "Ask early, learn, celebrate", b: "Ask for help before things pile up. After a tough day, ask \"what went well and what will I try next time?\" and notice your small wins.", f: "Tell your team leader about a problem early, before it becomes a delay.", o: "At the end of the week, note one thing that went well." }
  ],
  suggestions: [
    "Take my full break away from my workstation every day.",
    "Pause and take three slow breaths before I react to something stressful.",
    "Thank or check in with one colleague each day.",
    "Ask for help as soon as I feel stuck, not at the end of the day.",
    "Write down one thing that went well at the end of each week.",
    "Drink water regularly and get a proper night's sleep, especially before a long day."
  ],
  thinking: {
    title: "Helpful or unhelpful thinking?",
    intro: "Drag each thought into the right box. On a phone you can also tap a thought, then tap the box.",
    a: { name: "Helpful thought", sub: "Moves me forward", cls: "b-good" },
    b: { name: "Unhelpful thought", sub: "Holds me back", cls: "b-bad" },
    items: [
      { t: "I haven't got this yet. What can I learn?", k: "a", w: "Yes. \"Yet\" keeps the door open to learning." },
      { t: "I always get this wrong.", k: "b", w: "\"Always\" is rarely true. This thought makes it harder to try again." },
      { t: "That didn't go to plan. What can I change next time?", k: "a", w: "Spot on. It turns a setback into a plan." },
      { t: "It's all my fault.", k: "b", w: "Blaming yourself for everything is unhelpful. Look at what happened, not who to blame." },
      { t: "I'll ask for help. That's what a team is for.", k: "a", w: "Right. Asking early is a sign of good judgement." },
      { t: "There's no point even trying.", k: "b", w: "This thought stops you before you start." },
      { t: "This is hard, but I've handled hard things before.", k: "a", w: "Yes. Remembering past successes builds confidence." },
      { t: "Everyone else copes better than me.", k: "b", w: "You only see other people's outsides. Comparing rarely helps." }
    ]
  },
  scenarios: {
    title: "Match the strategy to the scenario",
    intro: "Drag a strategy onto the situation it fits best. Or tap a strategy, then tap a situation.",
    pairs: [
      { s: "A rush order lands mid-afternoon and everything feels urgent.", a: "Pause, list the jobs, and tackle one priority at a time.", w: "Right. Breaking it down stops overwhelm." },
      { s: "Feedback from a manager feels harsh.", a: "Take a breath, ask for an example, and pick out what you can use.", w: "Yes. Staying curious beats staying defensive." },
      { s: "A colleague has seemed quiet and withdrawn lately.", a: "Check in with a kind, private chat and listen.", w: "Exactly. A small conversation can mean a lot." },
      { s: "You are worn out after a run of long days.", a: "Protect your rest: take full breaks, drink water, wind down before sleep.", w: "Correct. Recovery is part of performing well." },
      { s: "A job didn't go right and you feel bad about it.", a: "Reflect without blame: what happened, and what will I try next time?", w: "Yes. Learning from it makes you stronger." }
    ]
  },
  control: {
    title: "What is in your control?",
    intro: "Sort these into things you can influence and things you can't. Drag, or tap then tap.",
    a: { name: "In my control", sub: "I can act on this", cls: "b-good" },
    b: { name: "Outside my control", sub: "Let it go, plan around it", cls: "b-bad" },
    items: [
      { t: "How I respond to feedback", k: "a", w: "Yes. Your response is always yours." },
      { t: "Whether I take my proper breaks", k: "a", w: "Yes, and it helps." },
      { t: "Asking for help when I'm stuck", k: "a", w: "That one is entirely up to you." },
      { t: "My attitude to a new task", k: "a", w: "Right. You can choose how you approach it." },
      { t: "A customer changing an order", k: "b", w: "You can't control it, but you can plan how you respond." },
      { t: "Traffic on the way to work", k: "b", w: "Leave earlier if you can, but you can't control it." },
      { t: "Other people's moods", k: "b", w: "You can be kind, but you can't control how others feel." },
      { t: "A last-minute change of plan", k: "b", w: "You can't stop it, but you can decide your next step." }
    ]
  },
  quiz: [
    { q: "Which best describes resilience?", o: ["Never feeling stress or pressure", "Adapting to pressure and bouncing back from setbacks", "Working longer hours than everyone else", "Keeping problems to yourself"], c: 1, e: "Resilience is not about being unaffected. It is about adapting, recovering and keeping going." },
    { q: "What is the difference between pressure and stress?", o: ["There is no difference", "Pressure is the demand on you. Stress is how you react when the demand feels bigger than your resources", "Pressure is always bad and stress is always good", "Stress only happens outside of work"], c: 1, e: "Pressure comes from outside (deadlines, rush orders). Stress is our response when we feel we can't cope with it." },
    { q: "You make a mistake on a job. Which thought is most helpful?", o: ["I'm useless at this.", "It's always me.", "What can I learn, and what will I change next time?", "I'll hide it and hope nobody notices."], c: 2, e: "Learning-focused thinking helps you recover and improve." },
    { q: "A pile of urgent jobs makes you feel overwhelmed. What is a good first step?", o: ["Rush and do them all at once", "Pause, breathe, list them and pick one priority", "Ignore them until later", "Stay late without telling anyone"], c: 1, e: "Pausing and breaking it down brings the pressure back to a manageable size." },
    { q: "Which of these is within your control?", o: ["A customer changing their order", "The weather", "How you respond to a change", "Another person's mood"], c: 2, e: "You can't control events, but you can choose your response." },
    { q: "A colleague has gone very quiet recently. What should you do?", o: ["Avoid them so you don't make it awkward", "Talk about them with others", "Check in with a kind, private chat", "Tell them to cheer up"], c: 2, e: "A kind, private check-in shows you care and opens the door to support." },
    { q: "Which could be a sign that a colleague is struggling with stress?", o: ["A noticeable change from how they normally are, such as being withdrawn, snappy, or making more mistakes", "They asked a question in a meeting", "They took their lunch break", "They had a busy day"], c: 0, e: "Look for changes from someone's normal. Small changes noticed early make it easier to help." },
    { q: "Resilience is...", o: ["Something you are born with or without", "A skill you can build with practice", "Only for people in senior roles", "Only needed in a crisis"], c: 1, e: "It can be learned and strengthened, just like any other skill." },
    { q: "When is the best time to ask for help?", o: ["Early, before things pile up", "Only when everything has gone wrong", "Never, it shows weakness", "After you've left for the day"], c: 0, e: "Asking early is a sign of good judgement and is what teams are for." },
    { q: "Which makes the best self-target?", o: ["\"Be less stressed\"", "\"Take my full break away from my workstation every day this month\"", "\"Be perfect\"", "\"Never make a mistake\""], c: 1, e: "Small, specific and realistic targets are the ones you actually achieve." }
  ],
  pressure: {
    p: "Pressure is the demand on you from outside: a deadline, a rush order, an audit, a change of plan.",
    s: "Stress is how you react when those demands feel bigger than the resources you have to cope: time, skills, energy, support."
  },
  zones: [
    { n: "Too little", x: 58, y: 145, f: "Bored, flat, switched off, drifting through the day.", d: "Look for more challenge, ask for new tasks or to learn a new skill." },
    { n: "Sweet spot", x: 222, y: 63, f: "Challenged but in control. Focused, engaged and doing your best work.", d: "Notice what is working and keep your good habits going." },
    { n: "Strain", x: 375, y: 88, f: "Tired, irritable, finding it hard to switch off. Small mistakes creep in.", d: "This is the time to act: pause, use your habits and talk to someone before it builds." },
    { n: "Overload", x: 471, y: 153, f: "Exhausted, overwhelmed, withdrawn, more errors, may feel unwell.", d: "Get support now. Speak to your manager, HR or a trusted person. You don't have to cope alone." }
  ],
  signs: {
    title: "Spot the signs of stress",
    intro: "Stress shows up differently for everyone, in ourselves and in others. Sort each sign into where you might notice it. Drag, or tap a card then tap a box.",
    buckets: [
      { id: "body", name: "In the body", sub: "What you might feel physically", cls: "b-neutral" },
      { id: "mind", name: "In thoughts and feelings", sub: "What's going on inside", cls: "b-neutral" },
      { id: "beh", name: "In behaviour", sub: "What others might notice", cls: "b-neutral" }
    ],
    items: [
      { t: "Headaches or tense shoulders", k: "body", w: "Yes, tension often shows up physically first." },
      { t: "Tiredness that sleep doesn't fix", k: "body", w: "Right. Ongoing exhaustion is a common sign." },
      { t: "Changes in appetite", k: "body", w: "Yes, eating more or less than usual can be a sign." },
      { t: "Feeling anxious or on edge", k: "mind", w: "Yes. Feeling constantly on edge is a common sign." },
      { t: "Feeling low or tearful", k: "mind", w: "Right. Notice changes in mood." },
      { t: "Losing confidence in your own ability", k: "mind", w: "Yes. Self-doubt can grow under strain." },
      { t: "Snapping at colleagues", k: "beh", w: "Yes. Irritability is something others often notice first." },
      { t: "Withdrawing from the team", k: "beh", w: "Right. A usually sociable person going quiet is worth noticing." },
      { t: "More mistakes, or being late more often", k: "beh", w: "Yes. A change in performance can be a sign." }
    ],
    end: "The key is spotting a change from someone's normal, in yourself or in a colleague."
  },
  situations: [
    { tag: "Factory floor", title: "The rush order", steps: [
      { s: "It's 2pm. A rush order lands on your cell while two other jobs are already running late. Your stomach tightens and your mind starts racing.", o: [
        { t: "Start the new job straight away and try to do everything at once.", r: 0, f: "Rushing with no plan raises the risk of errors and makes the pressure feel even bigger." },
        { t: "Take 30 seconds to pause and breathe, then list the jobs and agree priorities with your team leader.", r: 2, f: "Best choice. Pausing, planning and asking early turns a pile of panic into a clear list." },
        { t: "Carry on with the jobs in order and say nothing.", r: 1, f: "You're coping, but you've missed a chance to ask for help or re-plan. Speaking up early often solves it faster." } ] },
      { s: "With the priorities agreed, one part comes out of tolerance and has to be reworked. You feel annoyed with yourself.", o: [
        { t: "Tell yourself \"I always get it wrong\" and carry on in a bad mood.", r: 0, f: "Harsh self-talk drains your energy and makes mistakes more likely." },
        { t: "Report it, fix it, and note what could be done differently next time.", r: 2, f: "Best choice. Owning it, fixing it and learning from it is resilience in action." },
        { t: "Quietly rework it and hope nobody notices.", r: 0, f: "Hiding problems is risky for quality and adds to your stress. Reporting it keeps everyone safe and supported." } ] }
    ] },
    { tag: "Factory floor", title: "A quiet colleague", steps: [
      { s: "A colleague who is normally chatty has been quiet for a couple of weeks. They seem tired and a bit snappy.", o: [
        { t: "Ignore it. It's none of your business.", r: 0, f: "Noticing is the first step. A small, kind conversation can mean a lot." },
        { t: "Wait a few more days to see if it passes.", r: 1, f: "Understandable, but earlier is usually better. A gentle check-in does no harm." },
        { t: "Find a quiet moment and say \"I've noticed you seem a bit quiet lately. How are you doing?\"", r: 2, f: "Best choice. Private, kind and open, with no pressure on them to answer." } ] },
      { s: "They tell you they have been struggling to sleep and feel overwhelmed.", o: [
        { t: "\"Everyone feels like that. You just have to get on with it.\"", r: 0, f: "This dismisses how they feel and may stop them speaking up again." },
        { t: "Listen, thank them for telling you, and suggest talking to their manager or HR. Offer to support them.", r: 2, f: "Best choice. You listen, you don't judge, and you help them find the right support." },
        { t: "Promise to keep it totally secret and try to fix it yourself.", r: 1, f: "Kind, but you aren't a counsellor. Be honest that you can't promise secrecy if someone's safety is at risk, and signpost to support." } ] }
    ] },
    { tag: "Office", title: "The busy manager", steps: [
      { s: "You manage a small team. A customer audit is next week and workload is high. In a one-to-one, a team member says they are finding it hard to keep up.", o: [
        { t: "\"Everyone is busy. We all just need to push through.\"", r: 0, f: "This closes the conversation down and can make the person feel alone." },
        { t: "Ask what is making it hard, listen, then agree together what can be reprioritised or supported.", r: 2, f: "Best choice. Listening first, then agreeing a plan together, builds trust and a realistic workload." },
        { t: "Quietly take some of their work without discussing it.", r: 1, f: "Well meant, but without a conversation you may take the wrong thing, or they may feel judged." } ] },
      { s: "They also mention they've been skipping breaks and working late to cope.", o: [
        { t: "Praise their commitment and ask them to keep it up.", r: 0, f: "Praising overwork can reinforce it. Long hours without breaks are a risk to health and safety." },
        { t: "Encourage proper breaks and sensible hours, agree a plan, and book a check-in for next week.", r: 2, f: "Best choice. A clear plan and a follow-up shows you mean it." },
        { t: "Agree a plan, but leave the check-in until after the audit.", r: 1, f: "A good plan, but waiting means problems can grow unseen. Check in sooner." } ] }
    ] }
  ],
  assess: {
    areas: [
      { id: "body", n: "Looking after myself", tips: ["Plan your breaks like you plan a job: take them, away from your workstation.", "Keep water close by and eat regularly through the day.", "Wind down before bed: a regular routine helps you feel rested."] },
      { id: "mind", n: "My mindset", tips: ["Pause and take three slow breaths before reacting to something stressful.", "Catch \"always\" and \"never\" thoughts and rewrite them.", "End each day by naming one thing that went well."] },
      { id: "conn", n: "Connection and support", tips: ["Start one small conversation with a colleague each day.", "Choose someone you trust to talk to if things get tough.", "Ask for help at the first sign of things piling up."] },
      { id: "ctrl", n: "Control and change", tips: ["When stressed, write \"in my control\" and \"not in my control\" and focus on the first list.", "Break big jobs into the next small step.", "Keep a rough plan B for busy days."] }
    ],
    q: [
      { a: 0, t: "I take my proper breaks during the working day." },
      { a: 0, t: "I get enough rest to feel ready for the day." },
      { a: 1, t: "When something goes wrong, I focus on what I can learn." },
      { a: 1, t: "I can pause and calm myself when I'm under pressure." },
      { a: 2, t: "I have people at work I can talk to if things get tough." },
      { a: 2, t: "I ask for help early rather than struggling alone." },
      { a: 3, t: "I focus on what I can control, not what I can't." },
      { a: 3, t: "I cope well when plans change at short notice." }
    ]
  },
  tools: ["Three slow breaths", "A proper break away from my workstation", "A chat with a colleague I trust", "Writing down my top three jobs", "A short walk", "Asking my team leader for help", "Noting one thing that went well", "Drinking water and eating regularly", "Rewriting an unhelpful thought", "A wind-down routine before sleep"],
  convo: [
    { t: "Notice", b: "Spot a change from the person's normal: mood, energy, behaviour, quality of work, attendance. Pick a private moment, not in front of others." },
    { t: "Ask", b: "Start gently and openly: \"I've noticed you seem a bit quiet. How are you doing?\" Ask once, kindly, and don't push if they aren't ready." },
    { t: "Listen", b: "Give your full attention. Don't rush to fix, judge or compare. Say \"thank you for telling me\" and ask \"what would help?\"" },
    { t: "Signpost", b: "You are not a counsellor. Help them find support: their manager, HR, the company's wellbeing support, or their GP. Agree a follow-up." }
  ],
  mgr: ["Hold regular one-to-ones and ask how people are, not just how the jobs are going.", "Lead by example: take your breaks and finish on time.", "Act early on changes you notice, and follow up.", "Keep conversations private and be honest about what you can and can't keep confidential.", "Look at workload and priorities, not just the person."],
  say: {
    title: "What would you say?",
    intro: "Sort these phrases into helpful and unhelpful things to say to a colleague who is struggling.",
    a: { name: "Helpful to say", sub: "Opens the door", cls: "b-good" },
    b: { name: "Better not to say", sub: "Closes the door", cls: "b-bad" },
    items: [
      { t: "I've noticed you seem quieter lately. How are you doing?", k: "a", w: "Yes. Specific, kind and open." },
      { t: "Take your time. I'm listening.", k: "a", w: "Right. It gives them space." },
      { t: "Thank you for telling me. What would help right now?", k: "a", w: "Yes. It values their trust and moves towards support." },
      { t: "Would it help to talk to your manager or HR? I can go with you.", k: "a", w: "Right. You signpost without taking it all on yourself." },
      { t: "Everyone's stressed. Just get on with it.", k: "b", w: "This dismisses their experience." },
      { t: "You look fine to me.", k: "b", w: "Stress isn't always visible, and this can make people clam up." },
      { t: "Cheer up, it could be worse.", k: "b", w: "Comparing doesn't help. It can make someone feel guilty." },
      { t: "I'm sure it's nothing. You'll be fine.", k: "b", w: "It brushes the issue aside before you've listened." }
    ]
  }
};
