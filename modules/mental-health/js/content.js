/* G&O Springs — Mental Health Awareness content. Offline, no external resources. */
window.GO_MH = {
  signs: [
    { t: "Changes in behaviour", icon: "👥", p: "Pulling away from the team, skipping breaks or social time, or becoming unusually quiet. Or the opposite: being much louder or more restless than usual." },
    { t: "Changes in mood", icon: "🌦", p: "More irritable, tearful, anxious or flat than normal. Snapping at people over small things, or seeming ‘not themselves’." },
    { t: "Physical signs", icon: "😴", p: "Looking tired, not sleeping well, changes in appetite, frequent headaches or aches, or seeming run down." },
    { t: "Changes at work", icon: "🏭", p: "Making mistakes, finding it hard to concentrate or decide, missing deadlines, being late, or taking more time off than usual." }
  ],
  myths: [
    { s: "Mental health problems are rare.", myth: true, why: "They are common. Mind reports that around 1 in 4 people in England experience a mental health problem each year. You will work with people who are affected." },
    { s: "People never recover from a mental health problem.", myth: true, why: "Many people recover, or learn to manage their symptoms well, especially when they get support early." },
    { s: "Asking a colleague if they’re OK can make things worse.", myth: true, why: "Asking shows you care. You don’t need all the answers: often being listened to is a relief in itself." },
    { s: "Everyone has mental health, and it can change over time.", myth: false, why: "True. Like physical health, it can be good, poor, or anywhere in between, and it can change with work, home life and events." }
  ],
  sort: [
    { s: "Listens without judging", yes: true, why: "Listening is the heart of the role." },
    { s: "Helps you find the right support, such as your GP, Samaritans or an Employee Assistance Programme", yes: true, why: "This is called signposting." },
    { s: "Keeps what you share confidential", yes: true, why: "Confidential, unless there is a serious risk to you or someone else." },
    { s: "Diagnoses a condition", yes: false, why: "An MHFA is not a clinician and does not diagnose." },
    { s: "Provides therapy or counselling", yes: false, why: "An MHFA is not a therapist. They point you to professional help when you need it." },
    { s: "Tells your manager or HR that you asked to talk", yes: false, why: "In People Hub, your manager and HR cannot see that you asked or what you wrote." }
  ],
  hubSteps: [
    { h: "Open Wellbeing", p: "Sign in to People Hub, open <b>Wellbeing</b> and choose <b>Speak to a Mental Health Aider</b>.", hi: "nav" },
    { h: "Choose who", p: "Pick <b>Lisa Faulkner</b> from the list, or choose <b>Any Mental Health Aider</b>.", hi: "who" },
    { h: "Choose how", p: "Phone call, video call (for example Teams), in person somewhere private, or a message first. Add a contact detail if you like.", hi: "how" },
    { h: "Say when", p: "Tell them your best time, and how soon: whenever suits this week, in the next day or two, or today if possible.", hi: "when" },
    { h: "Add a note (optional) and send", p: "Keep any note short. You can say more when you talk. Press <b>Send request</b>. Only the Aider you chose sees it.", hi: "send" },
    { h: "Follow it up", p: "You can see whether your request is Waiting or In touch, and cancel it at any time. If it is urgent, use the emergency numbers on every Wellbeing page.", hi: "status" }
  ],
  scenarios: [
    { place: "On the factory floor", story: "A colleague who is normally chatty has been quiet for a couple of weeks. They are skipping breaks and you’ve noticed a few mistakes. You get a quiet moment with them.",
      opts: [
        { t: "Say nothing. It’s none of your business.", g: 0, f: "Staying silent means they may feel nobody noticed or cares." },
        { t: "Say ‘You’ve been quiet lately. How are you doing?’ somewhere private, then listen.", g: 2, f: "Best answer. A private, open question, then listening without rushing to fix it." },
        { t: "Tell the whole team you’re worried about them.", g: 0, f: "This could embarrass them. Keep it private and respect their dignity." }
      ] },
    { place: "After work", story: "A colleague tells you they’re struggling to cope, then says ‘Please don’t tell anyone’.",
      opts: [
        { t: "Promise to keep it a secret whatever happens.", g: 0, f: "Don’t promise absolute secrecy. If someone might be at risk, you may need to get help." },
        { t: "Thank them for trusting you, listen, and gently suggest speaking to Lisa or their GP.", g: 2, f: "Best answer. Thank them, listen, respect their privacy and signpost to support." },
        { t: "Tell them to ‘pull yourself together’.", g: 0, f: "This dismisses how they feel and can stop them from asking for help again." }
      ] },
    { place: "In a break room", story: "A colleague says they feel hopeless and have thought about ending their life.",
      opts: [
        { t: "Change the subject to avoid making it worse.", g: 0, f: "Avoiding the subject can leave them alone with those thoughts." },
        { t: "Stay with them, listen, ask directly if they are thinking of suicide, and get help. Call 999 first if they are in immediate danger, then Samaritans on 116 123 (free, 24/7).", g: 2, f: "Best answer. Asking directly does not put the idea in someone’s head. Stay with them and get help straight away." },
        { t: "Wait to see if they feel better tomorrow.", g: 0, f: "Don’t wait. Take it seriously and get support now." }
      ] }
  ],
  five: [
    { t: "Connect", p: "Spend time with people you care about. Have a proper chat at break." },
    { t: "Be active", p: "A walk at lunch, cycling in, or anything that gets you moving." },
    { t: "Learn", p: "Try something new, or pick up a skill you’ve been meaning to." },
    { t: "Give", p: "Small acts of kindness: a thank you, a brew, or offering to help." },
    { t: "Take notice", p: "Pay attention to the present moment. Notice how you feel, and take a breath." }
  ],
  /* Illustrative survey. Not real G&O data. */

  continuum: [
    { t: "Feeling well", c: "g", notice: "Sleeping reasonably, in a steady mood, able to cope, and interested in work and life.", helps: "Keep up what works: breaks, time with people, activity. Check in on others.", who: "You’re in a good place to be the person others lean on." },
    { t: "Under pressure", c: "y", notice: "More tired or tense than usual, a shorter temper, or finding it harder to switch off. This is common and often temporary.", helps: "Slow down where you can. Talk to someone, take your breaks, protect your sleep.", who: "A friend, family, a colleague you trust, or your line manager." },
    { t: "Struggling", c: "o", notice: "Poor sleep for weeks, pulling away from people, mistakes at work, feeling overwhelmed or low most days.", helps: "Don’t wait for it to pass. Reach out early and ask for support.", who: "Lisa (MHFA) through People Hub, your GP, or Samaritans on 116 123." },
    { t: "In crisis", c: "r", notice: "Feeling hopeless, thinking about self-harm or suicide, or unable to keep yourself safe.", helps: "This needs urgent help. Do not wait. Stay with the person if it’s someone else.", who: "Call 999 first if there is immediate danger, then Samaritans on 116 123 (free, 24/7). NHS 111, mental health option." }
  ],
  factors: [
    { s: "Unmanageable workload or constant deadlines", risk: true, why: "Sustained pressure without recovery is a common cause of work-related stress." },
    { s: "Feeling valued and recognised", risk: false, why: "Recognition helps people feel they matter and that their work counts." },
    { s: "Working alone with little contact for long periods", risk: true, why: "Isolation can make worries feel bigger. Connection protects wellbeing." },
    { s: "A manager who checks in and listens", risk: false, why: "Regular, genuine check-ins help problems get raised early." },
    { s: "Unclear role or shifting expectations", risk: true, why: "Not knowing what is expected is a well-known source of stress." },
    { s: "Having some say in how you do your work", risk: false, why: "A sense of control is protective, even when the work is busy." },
    { s: "Bullying, harassment or unfair treatment", risk: true, why: "These harm mental health. Raise concerns using the handbook routes." },
    { s: "Regular breaks and time to recover", risk: false, why: "Recovery time lets people sustain effort over a long day or week." }
  ],
  rate: [
    "I’m sleeping well most nights.",
    "I have the energy I need for my day.",
    "I feel able to cope with the demands of work.",
    "I feel connected to people at work.",
    "I make time for things I enjoy.",
    "I know who I’d talk to if I needed support."
  ],
  warn: ["Sleeping badly", "A shorter temper", "Pulling away from people", "Skipping breaks", "Constant worry", "Feeling tired all the time", "Eating or drinking more or less", "Struggling to concentrate"],
  circle: ["Family", "A friend", "A colleague I trust", "My line manager", "Lisa (MHFA) via People Hub", "My GP", "Samaritans 116 123"],
  conv: { intro: "Sam is a colleague who has seemed quiet and tired for a few weeks. Build the conversation step by step.", steps: [
    { k: "Notice", q: "Choose how you pick the moment.", o: [
      { t: "Mention it to others in the canteen first.", g: 0, f: "Talking about Sam behind their back could break trust." },
      { t: "Pick a private, quiet moment where Sam won’t be overheard.", g: 2, f: "Privacy and time make it safe to open up." },
      { t: "Wait until Sam’s work clearly suffers.", g: 0, f: "Don’t wait. Early, caring conversations help the most." } ], say: "Finds a private, unhurried moment." },
    { k: "Ask", q: "Choose how you start.", o: [
      { t: "“What’s wrong with you lately?”", g: 0, f: "This can sound accusing and make Sam defensive." },
      { t: "“I’ve noticed you seem a bit quieter. How are you doing?”", g: 2, f: "Specific, kind and open. It invites Sam to talk without pressure." },
      { t: "“You should really cheer up.”", g: 0, f: "This dismisses how Sam feels." } ], say: "“I’ve noticed you seem a bit quieter. How are you doing?”" },
    { k: "Listen", q: "Sam starts to open up. What do you do?", o: [
      { t: "Listen without interrupting, and reflect back what you hear.", g: 2, f: "Listening and checking you’ve understood shows you take Sam seriously." },
      { t: "Share your own story so Sam knows you understand.", g: 0, f: "It can take the focus away from Sam. Keep it about them." },
      { t: "Offer quick fixes straight away.", g: 0, f: "You don’t need to solve it. Being heard matters most." } ], say: "Listens, doesn’t interrupt, and reflects back what Sam says." },
    { k: "Signpost", q: "Choose how you end the conversation.", o: [
      { t: "“Would it help to speak to Lisa, our Mental Health First Aider? You can ask through People Hub.”", g: 2, f: "A gentle suggestion, with a clear next step, leaves the choice with Sam." },
      { t: "“Just forget about it, you’ll feel better soon.”", g: 0, f: "This closes the door and doesn’t point to any support." },
      { t: "“I’ll sort it with your manager for you.”", g: 0, f: "Don’t take action behind Sam’s back. Respect their choices unless there is a safety risk." } ], say: "“Would it help to speak to Lisa, our Mental Health First Aider? You can ask through People Hub.”" }
  ] },
  rounds: [
    { q: "Name a sign that a colleague might be struggling with their mental health.", a: [
      { t: "Withdrawn or quieter than usual", p: 32, k: ["withdraw", "quiet", "isolat", "avoid", "alone", "social", "distant"] },
      { t: "Tired or not sleeping well", p: 24, k: ["tired", "sleep", "fatigue", "exhaust", "energy"] },
      { t: "Irritable or mood swings", p: 19, k: ["irritab", "mood", "snap", "angry", "anger", "temper", "tearful", "cry", "emotion"] },
      { t: "Losing focus or making mistakes", p: 15, k: ["focus", "concentrat", "mistake", "error", "forget", "distract", "perform"] },
      { t: "More time off or lateness", p: 10, k: ["sick", "absen", "late", "time off", "off work", "attend", "punctual"] }
    ], d: ["Always arrives early", "Brings in cakes", "Super tidy desk"] },
    { q: "Name something you can do to look after your mental health.", a: [
      { t: "Talk to someone", p: 30, k: ["talk", "friend", "family", "share", "chat", "speak", "open up", "someone", "conversation"] },
      { t: "Exercise or get outdoors", p: 26, k: ["exercis", "walk", "outside", "outdoor", "gym", "run", "fresh air", "active", "sport", "cycl"] },
      { t: "Get enough sleep", p: 18, k: ["sleep", "rest", "bed"] },
      { t: "Take breaks", p: 15, k: ["break", "pause", "time out", "switch off", "lunch", "holiday", "leave"] },
      { t: "Hobbies and things you enjoy", p: 11, k: ["hobb", "enjoy", "fun", "music", "read", "creative", "relax", "mindful", "meditat"] }
    ], d: ["Skip meals", "Work through every break", "Stay up late scrolling"] },
    { q: "Name something helpful to say to a colleague who seems down.", a: [
      { t: "“Are you OK?”", p: 34, k: ["are you ok", "you ok", "how are you", "you alright", "how you doing", "check in", "all right", "you okay", "are you okay"] },
      { t: "“I’m here to listen”", p: 26, k: ["listen", "here for you", "here if", "support you", "ear"] },
      { t: "“Fancy a brew or a walk?”", p: 16, k: ["brew", "tea", "coffee", "cuppa", "walk", "lunch", "drink"] },
      { t: "“Have you thought about talking to someone?”", p: 14, k: ["talk to someone", "gp", "doctor", "lisa", "help", "professional", "counsel", "therap", "mhfa", "aider"] },
      { t: "“It’s OK not to be OK”", p: 10, k: ["not to be ok", "not be ok", "not to be okay", "not be okay", "normal", "not alone", "you matter"] }
    ], d: ["“Just get on with it”", "“Everyone has problems”", "“Don’t tell anyone”"] },
    { q: "Name someone or somewhere you could turn to for support.", a: [
      { t: "A Mental Health First Aider (Lisa)", p: 38, k: ["lisa", "mhfa", "first aider", "aider", "mental health"] },
      { t: "Line manager", p: 24, k: ["manager", "supervisor", "boss", "team leader", "lead"] },
      { t: "HR or People Hub", p: 18, k: ["hr", "human", "people hub", "hub", "personnel"] },
      { t: "Samaritans (116 123)", p: 11, k: ["samaritan", "116", "helpline", "hotline"] },
      { t: "GP or doctor", p: 9, k: ["gp", "doctor", "nhs", "surgery"] }
    ], d: ["Gossip in the canteen", "Social media", "Nobody, keep it to myself"] },
    { q: "Name a common myth about mental health.", a: [
      { t: "“It’s a sign of weakness”", p: 33, k: ["weak", "soft", "pathetic"] },
      { t: "“You can just snap out of it”", p: 25, k: ["snap", "get over", "cheer up", "pull yourself", "just get on", "choose"] },
      { t: "“It only affects certain people”", p: 17, k: ["certain", "only", "rare", "other people", "some people", "not me", "not common"] },
      { t: "“Talking about it makes it worse”", p: 15, k: ["talking", "talk", "worse", "bring up"] },
      { t: "“People never recover”", p: 10, k: ["recover", "never", "cure", "forever", "permanent"] }
    ], d: ["“Talking can help”", "“Early support helps”", "“Breaks are good for you”"] }
    ,{ q: "Name something that can put pressure on people at work.", a: [
      { t: "Heavy workload or tight deadlines", p: 30, k: ["workload", "deadline", "busy", "overload", "too much", "pressure", "targets"] },
      { t: "Long hours or overtime", p: 22, k: ["hours", "overtime", "tired", "early", "late", "long"] },
      { t: "Worries outside work (money, family)", p: 18, k: ["money", "family", "home", "bills", "financ", "debt", "health", "bereave", "relationship"] },
      { t: "Conflict with colleagues or managers", p: 17, k: ["conflict", "bully", "argu", "colleague", "manager", "boss", "toxic", "harass"] },
      { t: "Unclear role or lack of control", p: 13, k: ["unclear", "control", "role", "expectation", "say", "change", "uncertain", "job security"] }
    ], d: ["Free tea and coffee", "A friendly team", "A tidy workstation"] }
  ],
  quiz: [
    { q: "Who is Lisa Faulkner at G&O?", a: "G&O’s Mental Health First Aider (MHFA)", w: ["The Managing Director", "G&O’s company doctor", "A therapist who provides treatment"], why: "Lisa is G&O’s MHFA: a trained colleague you can talk to in confidence." },
    { q: "What is a Mental Health First Aider?", a: "A trained colleague who listens, reassures and points you to support", w: ["A qualified therapist who treats mental illness", "A manager who monitors staff wellbeing", "Someone who decides if you are fit for work"], why: "An MHFA is a first point of contact. They are not a therapist." },
    { q: "Which of these is NOT something an MHFA does?", a: "Diagnose a condition or provide therapy", w: ["Listen without judging", "Signpost to other support", "Keep what you say confidential"], why: "MHFAs do not diagnose or treat. They listen and signpost." },
    { q: "How do you ask to speak to Lisa through People Hub?", a: "Wellbeing, then Speak to a Mental Health Aider", w: ["Leave a comment on your timesheet", "Send a leave request", "Raise it in the training catalogue"], why: "Open Wellbeing in People Hub and choose Speak to a Mental Health Aider." },
    { q: "Who can see your request to speak to a Mental Health Aider in People Hub?", a: "Only the Aider you chose. Your manager and HR cannot see it", w: ["Your line manager", "The whole HR team", "Everyone in your department"], why: "Requests are private to the Aider you choose, so use it with confidence." },
    { q: "A colleague has been withdrawn and tired for weeks. What is a good first step?", a: "Find a private moment, ask how they are, and listen", w: ["Wait until it affects their work", "Tell the rest of the team", "Tell them to cheer up"], why: "A private, caring conversation is the best start." },
    { q: "Someone is in immediate danger. What should you do?", a: "Call 999 first. Then Samaritans (116 123) are free, 24/7, for support", w: ["Wait and see how they feel tomorrow", "Email HR when you are next in", "Ask them to keep it to themselves"], why: "In immediate danger call 999 first. Then Samaritans are available 24/7 on 116 123." },
    { q: "Which of these is a myth?", a: "People never recover from mental health problems", w: ["Everyone has mental health", "Support early can help", "Mental health problems are common"], why: "Many people recover or manage well, particularly with early support." },
    { q: "Which is one of the NHS ‘5 steps to mental wellbeing’?", a: "Connect with other people", w: ["Work longer hours", "Avoid talking about feelings", "Skip breaks to catch up"], why: "The five steps: connect, be active, learn, give and take notice." },
    { q: "A colleague confides they are struggling and asks you to keep it secret. What is the best approach?", a: "Listen, thank them for trusting you, and encourage support such as Lisa or their GP", w: ["Promise to tell absolutely nobody, ever", "Tell their manager straight away", "Tell them it’s not that serious"], why: "Listen and encourage support. Don’t promise secrecy if someone may be at risk." }
    ,{ q: "Which of these is more likely to PROTECT mental wellbeing at work?", a: "Feeling valued, having some control, and a manager who listens", w: ["Constant deadlines with no breaks", "Working alone with no contact", "Unclear expectations that keep changing"], why: "Recognition, control, connection and recovery time all protect wellbeing." },
    { q: "A colleague is ‘struggling’ on the mental health continuum. What are they most likely to benefit from?", a: "A caring conversation and being pointed to support", w: ["Being left alone until they ask for help", "Being told to stop talking about it", "Being ignored so they can ‘get on with it’"], why: "Reaching out early, listening and signposting helps most at this stage." }
  ]
};
