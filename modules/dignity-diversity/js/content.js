/* G&O Springs — Dignity & Diversity at Work: content.
   Equality Act 2010 facts are UK law. Handbook lines match the G&O Equal Opportunities module.
   Everything else (examples, scenarios, names, games) is module-authored. Names are made up. */
window.GO_CONTENT = {
  rate: [
    "Treat everyone with the same courtesy, whoever they are and whatever their role",
    "Stop and think about how a joke or comment might land before I say it",
    "Speak up when I hear a comment that crosses the line",
    "Notice when someone is being left out, and include them",
    "Check my assumptions about people before I make a judgement",
    "Respond calmly and openly if someone tells me something I said upset them"
  ],
  rateShort: ["Same courtesy for all", "Thinking before joking", "Speaking up", "Including people", "Checking assumptions", "Taking feedback well"],
  rateScale: ["Rarely", "Sometimes", "Often", "Usually", "Always"],
  rateTips: [
    "This week, notice who you greet and who you don't, and make a point of including the people you usually miss.",
    "Before your next joke about someone, ask yourself: would they laugh if I wasn't in the room?",
    "Practise one short line you could use, such as \"Not cool, that one\", so it's ready when you need it.",
    "In your next break or team chat, bring someone in who usually sits on the edge.",
    "Next time you make a quick judgement about someone, ask: what is that based on, facts or a feeling?",
    "If someone tells you a comment hurt, say \"Thanks for telling me, I didn't realise\", before anything else."
  ],
  respect: [
    { t: "Courtesy", b: "Say hello, use people's names and say thank you, whether they're the MD, a visitor, a contractor or someone who started yesterday." },
    { t: "Fairness", b: "Make decisions on skills, facts and effort, not on who you get on with or assumptions about who someone is." },
    { t: "Inclusion", b: "Notice who's left out of the conversation, the brew round or the group chat, and bring them in." },
    { t: "Listening", b: "When someone says something bothered them, listen first. Don't argue about whether they should be bothered." },
    { t: "Owning your impact", b: "It's how your words land that counts, not what you meant. If you get it wrong, say sorry and change it." }
  ],
  respectSort: { buckets: [{ k: "r", t: "Respectful", c: "b-good" }, { k: "x", t: "Crosses the line", c: "b-bad" }], items: [
    { t: "Asking a new colleague how they'd like their name said", k: "r" },
    { t: "Talking over the one woman in the meeting", k: "x" },
    { t: "Saying \"you lot\" about colleagues from another country", k: "x" },
    { t: "Inviting the quiet new starter to join you at break", k: "r" },
    { t: "Rolling your eyes when someone asks for a prayer space", k: "x" },
    { t: "Checking a colleague is OK after a comment upset them", k: "r" },
    { t: "Doing an impression of a colleague's stammer", k: "x" },
    { t: "Thanking the cleaner by name", k: "r" }
  ] },
  pcs: [
    { n: "Age", ic: "&#9203;", cov: "Being a particular age or in an age group, for example \"over 50s\" or \"18 to 21 year olds\". It protects people of every age, young and old.", ex: "Assuming an older colleague won't be able to learn the new inspection software, so not offering them the training." },
    { n: "Disability", ic: "&#9855;", cov: "A physical or mental impairment that has a substantial and long-term effect on normal day-to-day activities. Long-term usually means 12 months or more. Cancer, HIV and multiple sclerosis count from diagnosis. Many disabilities can't be seen.", ex: "A colleague with dyslexia asks for a clearer checklist format and is told \"everyone else manages\". Employers must consider reasonable adjustments." },
    { n: "Gender reassignment", ic: "&#9895;", cov: "Someone who is proposing to undergo, is undergoing or has undergone a process to change their sex. They don't need to be under medical supervision to be protected.", ex: "Colleagues deliberately using a trans colleague's old name and laughing about it." },
    { n: "Marriage and civil partnership", ic: "&#128141;", cov: "Being married or in a civil partnership. At work, people are protected from being treated less favourably because of this. Being single isn't covered by this characteristic.", ex: "Offering a training trip to someone else because \"he's just got married, he won't want to be away\"." },
    { n: "Pregnancy and maternity", ic: "&#129328;", cov: "Being pregnant, pregnancy-related illness, and being on or having taken maternity leave.", ex: "Not putting a colleague forward for a team leader role \"because she'll be off on maternity leave soon\"." },
    { n: "Race", ic: "&#127758;", cov: "Colour, nationality, and ethnic or national origins.", ex: "Mimicking a colleague's accent, or repeatedly asking where they're \"really from\"." },
    { n: "Religion or belief", ic: "&#128330;", cov: "Any religion, any religious or philosophical belief, and having no religion or belief.", ex: "Mocking a colleague for fasting, or refusing to even consider a request to move a break for prayer." },
    { n: "Sex", ic: "&#9893;", cov: "Being a man or a woman.", ex: "Only asking the men if they want to train on a machine \"because it's heavy work\", whatever the women's skills or interest." },
    { n: "Sexual orientation", ic: "&#10084;", cov: "Whether a person is attracted to people of the same sex, the opposite sex, or either sex. That includes gay, lesbian, bisexual and heterosexual people.", ex: "Telling a colleague to \"keep that private\" when he mentions his husband, while others chat about their wives." }
  ],
  match: [
    { k: 0, t: "A team leader doesn't shortlist a 59-year-old applicant, saying he \"won't want to learn the new CNC software\"." },
    { k: 1, t: "A colleague with a hearing impairment asks for a written recap after noisy briefings and is told \"just stand closer\"." },
    { k: 2, t: "After Sam transitions, a few colleagues keep \"forgetting\" her new name and make jokes about it at break." },
    { k: 3, t: "A manager gives an overseas customer visit to someone else because \"Dan's just got married, he'll want to stay home\"." },
    { k: 4, t: "Jo is told she won't be considered for promotion this year because \"you'll be off having the baby\"." },
    { k: 5, t: "Whenever Tomasz speaks in the team meeting, someone puts on a Polish accent and the room laughs." },
    { k: 6, t: "Yusuf is mocked for fasting during Ramadan, and someone hides his water bottle \"for a laugh\"." },
    { k: 7, t: "Only the men are asked if they want to learn the new coiling machine, \"because the women won't want the heavy work\"." },
    { k: 8, t: "Chris mentions his husband at lunch and is told \"we don't need to hear about that\", while others talk about their partners freely." }
  ],
  types: [
    { k: "Direct discrimination", ic: "&#127919;", d: "Treating someone less favourably because of a protected characteristic.", more: "It also covers treating someone worse because of a characteristic they're thought to have, or because of someone they're linked to, such as a parent caring for a disabled child.", ex: "Not shortlisting a capable applicant because she's pregnant." },
    { k: "Indirect discrimination", ic: "&#128208;", d: "A rule or practice that applies to everyone but puts people with a protected characteristic at a particular disadvantage.", more: "It's unlawful unless it can be justified as a proportionate way of achieving a legitimate aim. \"That's how we've always done it\" isn't a justification.", ex: "A rule that all briefings run late on a Friday, with no flexibility, which particularly disadvantages colleagues who need to leave for religious observance." },
    { k: "Harassment", ic: "&#128683;", d: "Unwanted conduct that violates someone's dignity, or creates an intimidating, hostile, degrading, humiliating or offensive environment.", more: "It's the effect that matters, not whether it was meant as a joke. The G&O handbook says a single incident can be enough, and lists \"banter\" as conduct that can be harassment. Unwanted conduct of a sexual nature is sexual harassment, and since October 2024 employers have had a legal duty to take reasonable steps to prevent it.", ex: "Repeated jokes about a colleague's accent after they've made it clear it bothers them." },
    { k: "Victimisation", ic: "&#128584;", d: "Treating someone badly because they've made a complaint about discrimination or harassment, or helped someone who did, for example as a witness.", more: "People who raise a concern in good faith are protected. So are witnesses.", ex: "Freezing someone out of the team, or leaving them off a training course, after they raised a concern." }
  ],
  typeMoments: [
    { t: "Priya raised a concern about comments at work. Now the team has stopped inviting her to lunch and calls her \"the grass\".", k: 3 },
    { t: "A new rule says everyone must work late every Friday, with no exceptions and no reason given, and it particularly affects colleagues who attend Friday prayers.", k: 1 },
    { t: "A manager refuses to interview a candidate because he uses a wheelchair.", k: 0 },
    { t: "A colleague keeps commenting on a co-worker's body as she walks past, after she's asked him to stop.", k: 2 }
  ],
  banterTest: [
    { t: "Is everyone laughing?", b: "Including the person it's about, and not just laughing along to get through it." },
    { t: "Has anyone said stop?", b: "Or gone quiet, walked off or stopped joining in? That's a stop sign." },
    { t: "Is it about who they are?", b: "Their age, race, religion, sex, sexuality, disability or anything else they can't or shouldn't have to change." },
    { t: "Is it one-way or repeated?", b: "Banter goes both ways. When it's always aimed at the same person, it's something else." }
  ],
  banter: [
    { t: "Two mates winding each other up about whose football team lost at the weekend. Both are laughing.", k: "b", w: "Banter. It's mutual, light and not about who either of them is." },
    { t: "Calling a colleague \"Grandad\" every day after he's asked people to stop.", k: "x", w: "Crosses the line. He's asked people to stop, and it's about his age." },
    { t: "Putting on an accent whenever a colleague from Poland speaks in a meeting.", k: "x", w: "Crosses the line. Mocking someone's accent relates to race, and it can be harassment." },
    { t: "Joking together about your own terrible parking.", k: "b", w: "Banter. Laughing at yourself doesn't put anyone else down." },
    { t: "Sharing a meme mocking a colleague's religion in the team group chat.", k: "x", w: "Crosses the line. Group chats about work count, and this targets religion." },
    { t: "\"Jokes\" about whether a pregnant colleague will \"even bother coming back\".", k: "x", w: "Crosses the line. It relates to pregnancy and maternity, and it undermines her." },
    { t: "A team quiz-night rivalry that everyone signed up for.", k: "b", w: "Banter. Everyone's in on it and it's not personal." },
    { t: "Hiding a colleague's tools every day \"for a laugh\" when they've clearly had enough.", k: "x", w: "Crosses the line. It's repeated, one-way and they've had enough. That's bullying." },
    { t: "Comments about a colleague's body as she walks across the factory floor.", k: "x", w: "Crosses the line. Unwanted comments of a sexual nature can be sexual harassment." },
    { t: "Teasing a colleague that the coffee machine \"has it in for her\" after it ate her coins again. She's laughing hardest.", k: "b", w: "Banter. It's about a situation, not who she is, and she's enjoying it." },
    { t: "Giving someone a nickname based on their stammer.", k: "x", w: "Crosses the line. A stammer can be a disability, and the nickname makes it the joke." },
    { t: "A friendly \"Morning, early bird!\" to a colleague who's always in first, and they grin and give it back.", k: "b", w: "Banter. It's warm, mutual and they're giving it back." }
  ],
  biases: [
    { t: "Affinity bias", b: "Favouring people who are like us: same school, same football team, same background." },
    { t: "Stereotyping", b: "Assuming something about a person because of a group they belong to." },
    { t: "Horns and halo", b: "Letting one bad (or good) thing colour everything else about someone." },
    { t: "Confirmation bias", b: "Noticing the things that prove what we already thought, and missing the rest." }
  ],
  hunt: {
    intro: "Two colleagues are choosing who goes on two places on a new inspection training course. Five of their lines show bias. Tap them before the clock runs out. +20 for each one you find, \u221210 for each wrong tap.",
    who: ["Kerry", "Lee"],
    lines: [
      { w: 0, t: "Right, we've got four names for two places on the inspection course." },
      { w: 1, t: "Put Tom down. He went to my old school, so I've got a good feeling about him.", bad: "Affinity bias: favouring someone because they're like you, not because of their skills." },
      { w: 0, t: "What do their training records say about each of them?" },
      { w: 1, t: "Grace is great, but she's got young kids. She won't want the travel.", bad: "Stereotyping: deciding for her because of assumptions about mothers. Ask her." },
      { w: 0, t: "Arjun's English isn't perfect, so customers might not take him seriously.", bad: "Stereotyping linked to race and national origin. Judge the skills the role actually needs." },
      { w: 1, t: "Let's ask all four if they're interested, rather than guess." },
      { w: 0, t: "Mark made one mistake last year, so I wouldn't trust him with anything now.", bad: "The horns effect: one mistake colouring everything. Look at the whole record." },
      { w: 1, t: "We'll score them all against the same criteria." },
      { w: 0, t: "Linda's nearly 60. She won't want to learn a new system at her age.", bad: "Age stereotyping. Many people learn new systems at any age. Ask her." },
      { w: 1, t: "And we'll write down why we picked who we picked, so it's fair." }
    ]
  },
  scen: [
    { t: "The group chat", tag: "You witness it \u00b7 Team group chat", img: "team.jpg",
      set: "It's Saturday night. Someone posts a \"funny\" meme in the team's group chat that mocks the religion Yusuf follows. A few laughing emojis appear. Yusuf is in the group and hasn't replied.",
      steps: [
        { q: "What do you do?", o: [
          { t: "Add a laughing emoji. It's the weekend and it's not a big deal.", v: 0, r: "Your emoji tells Yusuf the whole team finds it funny. G&O's handbook covers work-related situations, including social media, so this counts even at the weekend." },
          { t: "Message the poster privately to say it's not OK, and check in with Yusuf.", v: 2, r: "The poster deletes it with a quick \"sorry, didn't think\". Yusuf messages back: \"Thanks. I didn't want to make a fuss.\" Small actions like this change what the group thinks is normal." },
          { t: "Say nothing and mute the chat.", v: 1, r: "You haven't added to it, but Yusuf only sees the laughing emojis. Silence often reads as agreement." }
        ] },
        { q: "On Monday the poster says: \"It was a joke. Yusuf didn't say anything, so he's obviously fine.\"", o: [
          { t: "Agree. If Yusuf had a problem he'd have said.", v: 0, r: "Many people stay quiet because they don't want to be seen as the problem. The effect counts, not the intent." },
          { t: "Explain that silence doesn't mean he's OK, ask them not to do it again, and tell your manager if it carries on.", v: 2, r: "Calm, clear and about the behaviour, not the person. The poster grumbles but doesn't post anything similar again." },
          { t: "Drop it, but keep an eye on whether it happens again.", v: 1, r: "Watching is better than ignoring, but the poster still thinks it was fine. A short, calm word now saves a bigger problem later." }
        ] }
      ], reflect: "When something in a group chat makes you uncomfortable, what do you actually do?" },
    { t: "It's happening to you", tag: "It happens to you \u00b7 Factory floor", img: "flowline.jpg",
      set: "Imagine this is you. For three weeks, Gaz on the next cell has called you \"Grandad\" and asks loudly if you need help \"with all this new technology\". Others laugh. You've laughed it off so far, but it's getting to you.",
      steps: [
        { q: "What's your first move?", o: [
          { t: "Keep laughing along so you don't look sensitive.", v: 0, r: "Gaz takes your laugh as permission, and it carries on. Laughing it off is understandable, but it doesn't make it stop." },
          { t: "Have a calm, private word: name what he's doing, say it isn't welcome and ask him to stop.", v: 2, r: "Gaz looks surprised: \"I thought you didn't mind.\" Many people genuinely don't realise until they're told. If you feel able to, this is often the quickest fix." },
          { t: "Avoid him and hope he gets bored.", v: 1, r: "Avoiding him protects you for now, but nothing changes, and you shouldn't have to work around it." }
        ] },
        { q: "A week later he's started again, in front of the whole cell.", o: [
          { t: "Note the dates, what was said and who heard it, and raise it with your manager or HR.", v: 2, r: "You've tried informally and it hasn't worked, so this is the right time to escalate. Your notes make it much easier to deal with fairly." },
          { t: "Talk to a colleague you trust about it first, then decide.", v: 1, r: "Getting support is a good step and the handbook suggests it. Just don't let it stall there: it's repeated, so it needs raising." },
          { t: "Get the others to give him a taste of his own medicine.", v: 0, r: "Now there are two problems, and you could end up in the conversation for the wrong reasons." }
        ] }
      ], reflect: "If someone kept making comments about you, what would really stop you raising it?" },
    { t: "After the complaint", tag: "You witness it \u00b7 Office and factory floor", img: "hall.jpg",
      set: "Priya raised a concern about a colleague's comments. Since then, a few people have stopped inviting her to lunch, and you heard someone say, \"Careful what you say, she'll report you.\"",
      steps: [
        { q: "What do you do?", o: [
          { t: "Keep your distance from Priya too. You don't want to get dragged in.", v: 0, r: "Priya ends up isolated for doing the right thing. Treating someone badly because they raised a concern can be victimisation." },
          { t: "Stay friendly with Priya, but say nothing to the others.", v: 1, r: "Your support matters to Priya, but the freezing-out carries on around her." },
          { t: "Keep including Priya, and tell your manager what you've seen and heard.", v: 2, r: "Your manager now knows and can act before it gets worse. Priya notices who stood by her." }
        ] },
        { q: "Your manager asks if you've seen anything. What do you say?", o: [
          { t: "Say you didn't see anything, to stay out of trouble.", v: 0, r: "The behaviour carries on, and Priya's left on her own. Witnesses are protected from victimisation too." },
          { t: "Give your opinion on who's right in the original complaint.", v: 1, r: "Your manager needs what you saw and heard, not a verdict. Stick to facts." },
          { t: "Be honest and factual: what you saw, what you heard, when, and who was there.", v: 2, r: "Facts help it get sorted fairly for everyone, including the people involved." }
        ] }
      ], reflect: "Have you ever kept your distance from someone after a complaint or a fallout? What would you do now?" }
  ],
  callout: [
    { t: "Direct", b: "Say something there and then, calmly: \"That's not OK.\" Name the behaviour, not the person." },
    { t: "Distract", b: "Interrupt it: change the subject, ask the person a question, or get them away from the situation." },
    { t: "Delegate", b: "If you can't step in yourself, get someone who can: a team leader, your manager or HR." },
    { t: "Delay", b: "If it's not safe or right to act at the time, check in with the person afterwards: \"I saw that. Are you OK?\"" }
  ],
  toYou: [
    "If you feel able to, tell the person clearly that the behaviour isn't welcome and must stop.",
    "Talk to your team leader or a colleague you trust for advice and support.",
    "Keep a note of what happened: dates, what was said or done, and who saw it.",
    "If it carries on, or you'd rather not raise it yourself, go to your manager. Do the same if it's your own team leader.",
    "If talking informally doesn't work or isn't right, follow the G&O procedure and speak to HR."
  ],
  witness: [
    "Step in if you feel able to: one of the four Ds.",
    "Support the person. Check they're OK and offer to go with them to report it.",
    "Report it yourself if needed, including on their behalf.",
    "Stick to the facts if you're asked what you saw.",
    "Witnesses are protected from victimisation, the same as the person who raised it."
  ],
  escSort: { buckets: [{ k: "i", t: "Try a quiet word first", c: "b-good" }, { k: "e", t: "Go to your manager or HR", c: "b-bad" }], items: [
    { t: "A one-off thoughtless comment from a colleague who seems unaware", k: "i" },
    { t: "Someone touching you when you've made it clear you don't want it", k: "e" },
    { t: "It's carried on after you asked them to stop", k: "e" },
    { t: "A nickname you don't like that a friend uses without realising", k: "i" },
    { t: "Your own team leader is the one doing it", k: "e" },
    { t: "You're being frozen out after raising a concern", k: "e" },
    { t: "A colleague keeps talking over you in a meeting", k: "i" },
    { t: "You feel unsafe or threatened", k: "e" }
  ] },
  quiz: [
    { q: "How many protected characteristics are there in the Equality Act 2010?", o: ["9", "5", "7", "12"], c: 0, e: "There are nine: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation." },
    { q: "Which of these is NOT a protected characteristic under the Equality Act 2010?", o: ["Length of service", "Religion or belief", "Marriage and civil partnership", "Age"], c: 0, e: "Length of service isn't one of the nine protected characteristics." },
    { q: "A manager doesn't shortlist a capable applicant because she's pregnant. What is this?", o: ["Direct discrimination", "Indirect discrimination", "Victimisation", "A reasonable adjustment"], c: 0, e: "Treating someone less favourably because of a protected characteristic is direct discrimination." },
    { q: "What is indirect discrimination?", o: ["A rule that applies to everyone but puts people with a protected characteristic at a particular disadvantage, and can't be justified", "Discrimination that happens outside work", "Discrimination by someone who didn't mean it", "Treating someone badly because they complained"], c: 0, e: "It looks neutral, but its effect falls harder on some groups, and it isn't a proportionate way to achieve a legitimate aim." },
    { q: "Someone says, \"It was only banter, I didn't mean anything by it.\" Can it still be harassment?", o: ["Yes. What counts is the effect on the person, not the intent", "No. If it was meant as a joke, it can't be harassment", "Only if it happened more than three times", "Only if a manager said it"], c: 0, e: "The handbook says it's the impact, not the intent, that decides. A single incident can be enough." },
    { q: "Which of these is victimisation?", o: ["Leaving someone off a training course because they raised a concern", "Mimicking a colleague's accent", "A rule that disadvantages part-time staff", "Forgetting to invite someone to a meeting by accident"], c: 0, e: "Victimisation is treating someone badly because they complained, or helped someone who did." },
    { q: "A colleague posts an offensive meme about a co-worker in the team group chat on a Sunday. Does it count?", o: ["Yes. Work-related situations, including social media, are covered", "No. It's outside working hours", "Only if it's posted on a work phone", "Only if the co-worker is in the group"], c: 0, e: "The G&O handbook covers bullying and harassment in any work-related situation, including social functions and social media." },
    { q: "You see a colleague being mocked. What should you do?", o: ["Step in if you feel able, support them, and report it, including on their behalf", "Nothing. It's not aimed at you", "Join in so you don't stand out", "Wait to see if they complain first"], c: 0, e: "Witnesses are encouraged to take appropriate steps, and they're protected from victimisation." },
    { q: "Which is the best way to reduce unconscious bias when choosing someone for an opportunity?", o: ["Use the same clear criteria for everyone and check your assumptions", "Go with your gut feeling", "Pick the person you get on best with", "Only ask the people you think will want it"], c: 0, e: "Same criteria, asking rather than assuming, and writing down your reasons all help to keep decisions fair." },
    { q: "When should you go straight to your manager or HR rather than try a quiet word?", o: ["When it's serious, keeps happening, involves your own team leader, or you don't feel able to raise it yourself", "Never. Always sort it out yourself first", "Only if you have a witness", "Only after it's happened at least five times"], c: 0, e: "A quiet word is an option, not a rule. Follow the G&O procedure and speak to HR whenever it's needed." }
  ]
};
