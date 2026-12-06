/* G&O Springs — Communication & Conflict Management: content (all wording module-authored) */
window.GO_CONTENT = {
  rate: [
    "Tackle a difficult conversation within a day or two, instead of hoping it goes away",
    "Listen to understand, without planning my reply while they're still talking",
    "Give feedback on what I saw and its impact, not my opinion of the person",
    "Stay calm and neutral when two people in my team disagree",
    "Ask questions before I give my own view",
    "Follow up after a difficult conversation to check things have actually changed"
  ],
  rateShort: ["Tackling it early", "Really listening", "Fact-based feedback", "Staying neutral", "Asking first", "Following up"],
  rateScale: ["Rarely", "Sometimes", "Often", "Usually", "Always"],
  rateTips: [
    "Pick the one conversation you've been putting off and book it in this week.",
    "In your next three conversations, summarise what you heard before you reply.",
    "Write your next piece of feedback down as Situation, Behaviour, Impact before you deliver it.",
    "Next time people clash, take it off the factory floor and hear each side one at a time.",
    "Open your next one-to-one with a question and let them talk first.",
    "Put a follow-up date in your diary at the end of every difficult conversation."
  ],
  styles: [
    { k: "Avoid", ic: "&#128566;", sub: "\"It'll sort itself out.\"", cost: "Problems grow quietly. The team sees the behaviour is tolerated, good people get frustrated, and by the time you act it's a much bigger conversation.", sign: "You notice it, feel the knot in your stomach, and find a reason to do it 'next week'." },
    { k: "Attack", ic: "&#128548;", sub: "\"Right, that's it!\"", cost: "You get the problem off your chest but lose the person. People get defensive, stop telling you things and comply only while you're watching.", sign: "You wait until you're annoyed, then it all comes out at once, often in front of others." },
    { k: "Address", ic: "&#129309;", sub: "\"Can we have a quick word?\"", cost: "Early, calm, private and specific. It feels uncomfortable for five minutes and saves weeks of tension. This is what we're aiming for.", sign: "You raise it while it's small, stick to facts, listen, and agree what happens next." }
  ],
  listen: [
    { t: "Full attention", b: "Stop what you're doing. Step away from the noise of the machine, put the phone away and face them. People can tell in seconds whether you're really there." },
    { t: "Open questions", b: "Start with what, how or tell me. \"What's been happening?\" gets a story. \"Are you OK?\" gets \"Fine.\"" },
    { t: "Reflect and check", b: "Say back what you heard in your own words: \"So you're losing set-up time and it's making you look slow. Have I got that right?\"" },
    { t: "Pause before replying", b: "Let them finish. A three-second pause often brings out the real issue. Don't jump in with your own story or a quick fix." },
    { t: "Summarise and agree", b: "Close by summarising what was said and what happens next, who does what and by when. Then do it." }
  ],
  listenSort: { buckets: [{ k: "l", t: "Listening", c: "b-good" }, { k: "x", t: "Blocking", c: "b-bad" }], items: [
    { t: "\"Tell me more about that.\"", k: "l" },
    { t: "\"So what you're saying is...\"", k: "l" },
    { t: "\"What would help?\"", k: "l" },
    { t: "Checking your phone while they talk", k: "x" },
    { t: "\"That's nothing, when I was on the tools...\"", k: "x" },
    { t: "\"Yeah, yeah, I know. Look, just...\"", k: "x" },
    { t: "Nodding and letting a silence sit", k: "l" },
    { t: "Finishing their sentences for them", k: "x" }
  ] },
  meter: {
    who: "Dean, setter",
    intro: "Dean stops you on the factory floor. He looks wound up. Every reply you choose moves his trust up or down. You have 20 seconds to choose each reply, just like a real conversation. You can't go away and think about it for an hour.",
    start: 30,
    rounds: [
      { d: "Can I have a word? I'm fed up. My jobs keep getting moved around and nobody tells me anything.", o: [
        { t: "\"Of course. Let's step away from the machine so I can give you my full attention. What's been happening?\"", v: 15, r: "Dean relaxes a little. \"Thanks. It's been doing my head in.\"", tip: "Full attention plus an open question. Strong start." },
        { t: "\"Sure, go on. I've got two minutes before a meeting.\"", v: 0, r: "Dean hesitates. \"Doesn't matter if you're busy...\"", tip: "Half attention says 'you're not a priority'. If you really can't talk, book a time today." },
        { t: "\"Everyone's jobs get moved, Dean. It's the nature of the place.\"", v: -15, r: "Dean folds his arms. \"Right. Forget I said anything.\"", tip: "Dismissing the issue before you've heard it shuts the conversation down." } ] },
      { d: "Three times this week I've set up for a job and then been told to strip it down for a rush order. Hours wasted. It makes me look slow.", o: [
        { t: "\"So you're losing hours of set-up time, and you're worried it makes you look slow. Have I got that right?\"", v: 15, r: "\"Yes! That's exactly it.\"", tip: "Reflecting back shows you've understood both the facts and the feeling." },
        { t: "\"That happened to me all the time when I was setting. Here's what I used to do...\"", v: -5, r: "Dean waits for you to finish, then goes quiet.", tip: "Jumping in with your own story makes it about you. Save it for later, if at all." },
        { t: "\"Rush orders are what pay the wages, mate.\"", v: -15, r: "\"I know that. I'm not stupid.\"", tip: "True, but it misses his point and sounds like a telling-off." } ] },
      { d: "Exactly. And I only find out when someone turns up with a new job card.", o: [
        { t: "\"Who usually tells you, and how much notice do you get?\"", v: 10, r: "\"Whoever's free. Usually no notice at all.\"", tip: "Open questions get to the real cause before you try to fix anything." },
        { t: "\"Right, leave it with me. I'll sort it.\"", v: 0, r: "\"OK...\" He doesn't look convinced.", tip: "Well meant, but you've jumped to a fix before understanding the problem." },
        { t: "\"Well, you could ask planning yourself every morning.\"", v: -10, r: "\"So it's my fault now?\"", tip: "Pushing it back on him feels like blame, even if it's a fair idea. Ask first." } ] },
      { d: "I just think someone could give me a heads-up. That's all.", o: [
        { t: "(Pause for a moment.) \"What would a good heads-up look like for you?\"", v: 15, r: "\"Even half an hour's notice, from one person, would make a big difference.\"", tip: "Pausing and involving him in the solution builds ownership and trust." },
        { t: "\"I hear you, but I can't promise anything.\"", v: -5, r: "\"Thought so.\"", tip: "Honest, but it closes the door. Explore what's possible before you rule things out." },
        { t: "\"OK. Anything else? I really do need to go.\"", v: -15, r: "Dean shrugs and walks back to his machine.", tip: "Rushing the end undoes the good work. He'll remember how it felt." } ] },
      { d: "So... what happens now?", o: [
        { t: "\"So you want notice before a job changes, ideally from one person. I'll speak to planning today and come back to you by Thursday with what we've agreed. Fair?\"", v: 15, r: "\"Fair. Thanks for listening.\" He shakes your hand.", tip: "Summarise, commit, give a date. Then make sure you follow up by Thursday." },
        { t: "\"Thanks for telling me. Leave it with me.\"", v: 0, r: "\"Right.\" He's heard that before.", tip: "Vague endings mean nothing changes. Agree who does what, by when." },
        { t: "\"Let's see how next week goes.\"", v: -10, r: "Dean sighs. \"Same as this week, probably.\"", tip: "Waiting and seeing tells him nothing will change." } ] }
    ]
  },
  build: {
    buckets: [
      { k: "s", t: "Situation", sub: "When and where" },
      { k: "b", t: "Behaviour", sub: "What they did or said, the facts" },
      { k: "i", t: "Impact", sub: "The effect it had" },
      { k: "x", t: "Bin it", sub: "Judgements and labels" }
    ],
    items: [
      { t: "In Tuesday's production meeting", k: "s" },
      { t: "On the coiling cell at 10am today", k: "s" },
      { t: "During yesterday's customer call", k: "s" },
      { t: "You signed off the batch without the final length check", k: "b" },
      { t: "You raised your voice at Sam in front of the team", k: "b" },
      { t: "You talked over Priya twice when she raised the gauge issue", k: "b" },
      { t: "The customer could have received out-of-tolerance springs", k: "i" },
      { t: "Sam went quiet and hasn't spoken up since", k: "i" },
      { t: "We didn't get to the bottom of the gauge problem", k: "i" },
      { t: "You've got a bad attitude", k: "x" },
      { t: "You're always so careless", k: "x" },
      { t: "Everyone's fed up with you", k: "x" }
    ],
    why: { s: "A Situation is a specific time and place.", b: "A Behaviour is something you could see or hear, without judging it.", i: "An Impact is the effect on people, quality, the customer or the team.", x: "That's a judgement or a label. It starts an argument, not a conversation." },
    fix: [
      { bad: "You're useless at paperwork.", o: [
        "\"On Monday's job, the inspection record was missing two signatures. The batch was held at goods-out for a day. What happened?\"",
        "\"Your paperwork really needs to improve, OK?\"",
        "\"A few people have noticed your paperwork isn't great.\"" ], c: 0, e: "Specific situation, observable behaviour, clear impact, then a question." },
      { bad: "Great job, as usual.", o: [
        "\"You're a star, keep it up.\"",
        "\"On Friday's urgent order you re-planned the setting sequence without being asked. We shipped on time and the customer noticed. Thank you.\"",
        "\"Nice one on Friday.\"" ], c: 1, e: "Positive SBI tells people exactly what to repeat." },
      { bad: "You need to sort your attitude out.", o: [
        "\"Your attitude is affecting everyone.\"",
        "\"I'm not the only one who thinks you're being difficult.\"",
        "\"In this morning's briefing you walked off when I asked for volunteers. Others weren't sure whether to step up. Can we talk about it?\"" ], c: 2, e: "Swap the label ('attitude') for what you actually saw and its effect." },
      { bad: "Why do you never listen?", o: [
        "\"We agreed the new labelling layout on Monday, and the old labels were used again yesterday. Goods-out had to relabel 200 boxes. What's getting in the way?\"",
        "\"How many times do I have to tell you?\"",
        "\"You never listen and it's getting ridiculous.\"" ], c: 0, e: "'Never' and 'always' invite an argument. Facts and a question invite a solution." }
    ]
  },
  scen: [
    { tag: "Factory floor", t: "Machine time", img: "cnc.jpg",
      set: "Two setters, Kev and Raj, are arguing loudly beside a coiling machine. Both have urgent jobs that need it this afternoon. Other operators have stopped work to watch.",
      steps: [
        { q: "What do you do first?", o: [
          { t: "Step in calmly and ask them both to come off the floor with you to talk it through.", v: 2, r: "The audience disappears and the volume drops. Taking the heat off the factory floor lets both of them back down without losing face." },
          { t: "Tell them to pack it in and decide yourself: Kev goes first because his job came in first.", v: 1, r: "The noise stops, but you've decided without the facts. Raj feels unheard, and the real issue, two urgent jobs and one machine, will come back." },
          { t: "Leave them to it. They're grown-ups and it'll blow over.", v: 0, r: "The row carries on in front of the team, and your silence says this is acceptable. Conflict rarely blows over. It goes underground." } ] },
        { q: "You're in the office with both of them. What next?", o: [
          { t: "Hear each one out without interruption, then ask: \"What do we both need here?\" Check the real customer dates with planning and agree a plan together.", v: 2, r: "They move from 'me versus him' to a shared problem. The plan is theirs, so they'll stick to it." },
          { t: "Split the machine time 50/50 so it's fair.", v: 1, r: "It looks fair, but both jobs might end up late. Fair isn't always right. Start from the shared goal: on time and right first time for the customer." },
          { t: "Tell them how unprofessional they were and send them back to work.", v: 0, r: "You've dealt with the behaviour but not the cause. They'll be back at the same machine tomorrow with the same problem." } ] }
      ],
      reflect: "Think of the last disagreement in your team. Did you step in early, decide for them, or leave it? What would you actually do differently?" },
    { tag: "Factory floor", t: "Back late from breaks", img: "hall.jpg",
      set: "For two weeks Jordan, an operator, has come back from breaks 10 to 15 minutes late most days. Others have started to comment. The last time you dropped a hint, Jordan laughed it off.",
      steps: [
        { q: "How do you raise it?", o: [
          { t: "Arrange a private chat today and use SBI with the facts: the dates and times you've noted.", v: 2, r: "Private, early and specific. Jordan can't wave away facts, and nobody is embarrassed in front of the team." },
          { t: "Send the whole team a reminder about break times.", v: 1, r: "It feels safer, but everyone who's on time feels accused and Jordan may not realise it's about them. A group message is no substitute for a direct conversation." },
          { t: "Make a joke in front of everyone: \"Nice of you to join us!\"", v: 0, r: "Sarcasm in public humiliates people and makes them defensive. It also tells the team this is how we handle problems here." } ] },
        { q: "Jordan gets defensive: \"Everyone does it. Why are you picking on me?\" What do you say?", o: [
          { t: "\"If I see it with anyone else, I'll speak to them too. Right now I'm talking about the times I've noted for you. Is something making it hard to get back on time?\"", v: 2, r: "Calm, fair and back on the facts, followed by a genuine question. It may uncover a reason you didn't know about. If it carries on, follow the G&O procedure and speak to HR." },
          { t: "\"Don't turn this round on me!\"", v: 1, r: "You're right to keep it about Jordan, but a raised voice escalates things. Stay calm and repeat the facts." },
          { t: "\"Fine. Let's leave it this time.\"", v: 0, r: "Defensiveness worked, so Jordan learns that pushing back makes the problem go away. Next time will be harder." } ] }
      ],
      reflect: "Is there a conversation you've been putting off right now? What's stopping you, and when will you actually have it?" },
    { tag: "Quality vs production", t: "The reject", img: "test.jpg",
      set: "Amira in quality has rejected a batch of springs on free length. Gary, the production lead, says it's within tolerance and the customer needs it tomorrow. They both come to you, each expecting you to back them.",
      steps: [
        { q: "What's your first move?", o: [
          { t: "Get them both together at the inspection bench, look at the drawing and the data, and agree the facts first.", v: 2, r: "Facts before opinions. It stops the conversation from being about who wins and makes it about what's true." },
          { t: "Back quality and tell production to deal with it.", v: 1, r: "Right on conformance, but Gary feels overruled and nobody looks for the cause. Next time, problems may be hidden rather than raised." },
          { t: "Back production. The customer needs the springs.", v: 0, r: "In aerospace you never trade conformance for delivery. This puts the customer, and G&O's reputation, at risk." } ] },
        { q: "The data shows the batch is out of tolerance. Gary is frustrated. What now?", o: [
          { t: "Acknowledge the pressure Gary's under, confirm the reject stands, then work together on the root cause and on telling the customer early, following the G&O quality procedure.", v: 2, r: "Gary feels heard, quality is protected, and the two teams finish working on the same side of the problem." },
          { t: "Ask Amira to re-check, just in case, and tell the customer it'll ship.", v: 1, r: "Re-checking isn't wrong, but promising the customer before you know undermines quality and sets up another clash." },
          { t: "Tell Gary that's what happens when people rush.", v: 0, r: "Blame ends the conversation and makes the next problem less likely to be raised." } ] }
      ],
      reflect: "When two people or teams clash, do you look for the facts and the shared goal, or for who's right? What will you do next time?" }
  ],
  resolve: [
    { t: "Cool it", b: "Take it somewhere private and let the heat drop. Nobody thinks clearly with an audience." },
    { t: "Hear both sides", b: "One at a time, without interruptions. Reflect back what each person said." },
    { t: "Find the shared goal", b: "\"What do we both need here?\" Usually it's the customer, quality or the team." },
    { t: "Agree actions", b: "Who does what, by when. Let them build it, so they own it." },
    { t: "Follow up", b: "Check back on the date you agreed. This is the step most managers skip." }
  ],
  quiz: [
    { q: "What does SBI stand for?", o: ["Situation, Behaviour, Impact", "Summary, Blame, Improvement", "Skill, Behaviour, Intention", "Situation, Belief, Instruction"], c: 0, e: "Situation (when and where), Behaviour (what you saw or heard), Impact (the effect)." },
    { q: "Which of these is a Behaviour, in SBI terms?", o: ["\"You left the gauge on the bench, not in the cabinet.\"", "\"You're careless.\"", "\"You don't care about quality.\"", "\"You've got a bad attitude.\""], c: 0, e: "A behaviour is observable fact. The others are judgements, which make people defensive." },
    { q: "Two team members are arguing loudly on the factory floor. What's the best first step?", o: ["Calmly separate them from the audience and talk off the floor", "Ignore it and let them sort it out", "Decide who's right on the spot", "Email them both afterwards"], c: 0, e: "Take the heat away from the audience first. Then hear each side one at a time." },
    { q: "Which of these is active listening?", o: ["Reflecting back what you heard and checking you've got it right", "Planning your answer while they're still talking", "Sharing a similar story of your own", "Offering a solution in the first minute"], c: 0, e: "Reflecting back shows you've understood and often brings out the real issue." },
    { q: "When is the best time to raise a recurring issue such as lateness?", o: ["As soon as you notice a pattern, privately and with facts", "At their annual review", "In the next team meeting, so everyone hears", "After waiting a few more weeks to see if it sorts itself out"], c: 0, e: "Early, private and specific. Small conversations now prevent big ones later." },
    { q: "A colleague says \"Everyone does it, why pick on me?\" What's the best response?", o: ["Stay calm, keep to the facts about them, and ask what's getting in the way", "Drop it to avoid an argument", "List everyone else who does it", "Raise your voice to show you're serious"], c: 0, e: "Stay calm, keep it about them, then ask a genuine question." },
    { q: "Quality has rejected a batch and production says the customer needs it tomorrow. What's the right approach?", o: ["Agree the facts against the drawing and data, and follow the quality procedure", "Ship it and sort the paperwork later", "Side with whoever is more senior", "Split the difference and ship half"], c: 0, e: "Facts first. Conformance is never traded for delivery." },
    { q: "Which of these is an open question?", o: ["\"What's making it hard to get back on time?\"", "\"Are you OK?\"", "\"Did you know you were late?\"", "\"You understand, don't you?\""], c: 0, e: "Open questions start with what, how or tell me, and they get a real answer." },
    { q: "What should you do after a difficult conversation?", o: ["Follow up on the date you agreed to check things have changed", "Nothing. It's been said now", "Tell the rest of the team how it went", "Wait for the person to come back to you"], c: 0, e: "Following up shows you meant it. It's the step most often missed." },
    { q: "Why does positive SBI feedback matter?", o: ["It tells people exactly what to keep doing, so good work is repeated", "It's only needed at appraisals", "It softens the blow before criticism", "It isn't needed, because people are paid to do a good job"], c: 0, e: "Specific praise makes good behaviour more likely to happen again." }
  ]
};
