/* G&O Springs — Equal Opportunities module content
   Handbook-aligned items are marked source: "handbook".
   Author-written examples, scenarios and explanations are marked source: "author".
   Equality Act 2010 definitions are marked source: "ea2010". */
(function (global) {
  "use strict";

  var ICON = {
    age: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    disability: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5" r="2"/><path d="M8 8v5h6l3 6"/><circle cx="8" cy="18" r="3"/><path d="M8 13c2.5 0 4.5-1 6-3"/></svg>',
    gender: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="5"/><path d="M14 10l6-6M16 4h4v4"/></svg>',
    marriage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="11" r="3.5"/><circle cx="15.5" cy="11" r="3.5"/><path d="M8.5 14.5c0 3 3.5 5 3.5 5s3.5-2 3.5-5"/></svg>',
    pregnancy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M10 8c-1.5 1-3 3-3 6 0 2 1.5 5 5 5s5-3 5-5c0-3-1.5-5-3-6"/><path d="M9 22v-3M15 22v-3"/></svg>',
    race: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    belief: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.5H21l-5.4 4 2.1 6.5L12 16.5 6.3 20l2.1-6.5L3 9.5h6.8z"/></svg>',
    sex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="4"/><path d="M12 13v8M9 18h6"/></svg>',
    orientation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.6-7 10-7 10z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16v10H7l-3 3V6z"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4l13 5V5L4 10z"/><path d="M8 14v4a3 3 0 0 0 3 0"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-3z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12l5 5 9-10"/></svg>'
  };

  var CONTENT = {
    title: "Equal Opportunities in the Workplace",
    time: "About 15 minutes",
    handbookRev: "06/04/2026",

    goals: [
      { title: "Know the 9 characteristics", text: "Recognise the protected characteristics in the Equality Act 2010 and in G&O’s Equal Opportunities Policy.", ic: "shield" },
      { title: "Spot what isn’t fair", text: "Tell the difference between direct and indirect discrimination, harassment, victimisation and reasonable adjustments.", ic: "target" },
      { title: "Speak up with confidence", text: "Know your responsibilities — and the G&O handbook routes for raising a concern.", ic: "megaphone" }
    ],

    welcomeLead: "Before anyone can lead, support or work well with others, they need to understand what a fair workplace looks like — and the impact their behaviour has on the people around them.",
    welcomeBody: "G&O Springs is committed to a culture of equality, diversity and inclusion, and to a safe, respectful workplace for every member of staff. This module is practical and short. You will explore the rules, try a few challenges, and finish with a 10-question assessment. You need 100% to pass — you can retake it if you need to.",

    pollQ: "What does a fair workplace look like to you?",
    pollHint: "Choose as many as you like — there is no wrong answer. Then continue.",
    pollOptions: [
      { id: "chance", label: "Everyone gets a fair chance to learn, progress and be heard." },
      { id: "respect", label: "People can be themselves without fear of comments or “banter” that cross the line." },
      { id: "merit", label: "Decisions on overtime, training and development are made on merit — not assumptions." },
      { id: "voice", label: "If something feels wrong, you can speak up and be taken seriously." }
    ],
    pollReveal: "All of these belong in a fair workplace. G&O’s Equal Opportunities Policy aims to make sure no job applicant, employee or worker is discriminated against, directly or indirectly, because of a protected characteristic. The company also commits to a “neutral working environment in which no employee or worker feels under threat or intimidated.” That is the standard this module is built around.",

    characteristicsIntro: "UK law — the Equality Act 2010 — and G&O’s Equal Opportunities Policy protect people from discrimination on nine grounds, known as the protected characteristics. Tap every card to see a realistic workplace example. You will need all 9 to continue.",
    characteristics: [
      { id: "age", name: "Age", icon: "age", example: "Assuming an experienced colleague is “too old” for a new CNC programme, or that a younger starter “won’t be reliable on overtime”, and quietly leaving them off the list." },
      { id: "disability", name: "Disability", icon: "disability", example: "A colleague with a hearing impairment asks for a short written follow-up after noisy factory-floor briefings. Refusing to consider that request, without a good reason, can be unlawful." },
      { id: "gender", name: "Gender reassignment", icon: "gender", example: "Repeatedly using the wrong name or pronouns for a trans colleague, or gossiping about their status, can be harassment — even if someone claims it was “only a joke”." },
      { id: "marriage", name: "Marriage and civil partnership", icon: "marriage", example: "Passing someone over for a development day because “they’ve just got married, they won’t want the extra responsibility.” Personal life is not a reason to close a door." },
      { id: "pregnancy", name: "Pregnancy and maternity", icon: "pregnancy", example: "Not offering a pregnant colleague a training place “because she’ll be on leave soon”, or making remarks about maternity leave as if it were a problem for the team." },
      { id: "race", name: "Race", icon: "race", example: "Jokes about a colleague’s accent or nationality on the factory floor, or leaving someone out of conversations because of their race, colour, nationality, or ethnic or national origin." },
      { id: "belief", name: "Religion or belief", icon: "belief", example: "Mocking a colleague’s faith, or refusing a simple, workable request around break times for religious observance when it could reasonably be accommodated." },
      { id: "sex", name: "Sex", icon: "sex", example: "Only offering a stretch role or a higher-skill rotation to men, on the assumption that “the women won’t want the heavier work”, regardless of ability or interest." },
      { id: "orientation", name: "Sexual orientation", icon: "orientation", example: "So-called banter about a colleague’s sexual orientation, or threatening to “out” someone, is harassment. People should not have to hide who they are at work." }
    ],

    typesIntro: "Discrimination is not one thing. Match each workplace moment to the correct type. You will get instant feedback — and a score for every correct first-time match.",
    types: [
      { id: "direct", name: "Direct discrimination", short: "Treating someone worse because of a protected characteristic.", explain: "Direct discrimination is treating a person less favourably because of a protected characteristic — for example, not shortlisting a capable applicant because she is pregnant." },
      { id: "indirect", name: "Indirect discrimination", short: "A rule that applies to everyone but particularly disadvantages some people, and is not justified.", explain: "Indirect discrimination is a policy or practice that looks neutral but particularly disadvantages people with a protected characteristic, and is not a proportionate way of achieving a genuine business aim." },
      { id: "harassment", name: "Harassment", short: "Unwanted conduct that violates dignity or creates a hostile or offensive environment.", explain: "G&O defines harassment as unwanted physical, verbal or non-verbal conduct that has the purpose or effect of violating a person’s dignity or creating an intimidating, hostile, degrading, humiliating or offensive environment. A single incident can be enough. Impact matters, not intent." },
      { id: "victimisation", name: "Victimisation", short: "Treating someone badly because they raised a concern, or helped someone who did.", explain: "Victimisation is treating someone less favourably because they have made a complaint, intend to, or have supported a colleague who did — for example, leaving them off overtime or a training course afterwards." },
      { id: "adjustments", name: "Reasonable adjustments", short: "Practical changes to remove or reduce a disadvantage for a disabled person.", explain: "Under the Equality Act 2010, employers have a duty to make reasonable adjustments for disabled people. The right response is to listen, discuss what would help, and take reasonable steps — not to wait for a “visible” disability." }
    ],
    moments: [
      { id: "m1", type: "direct", text: "A team leader does not shortlist a well-qualified applicant because she is pregnant." },
      { id: "m2", type: "indirect", text: "A new rule says every Friday briefing must run late, with no exceptions. It particularly disadvantages colleagues whose religious observance falls at that time, and it has not been justified." },
      { id: "m3", type: "harassment", text: "Repeated “banter” on the factory floor about a colleague’s accent continues after they have said it makes them uncomfortable." },
      { id: "m4", type: "victimisation", text: "A colleague who supported someone at a grievance meeting is then left off the overtime list they would normally be on." },
      { id: "m5", type: "adjustments", text: "A colleague returning after treatment for a disability-related condition asks for a slightly later start and a quieter workstation. You discuss what would help and put a reasonable change in place." }
    ],

    mythsIntro: "Five quick statements you may hear at work. Mark each one Myth or Reality. Be honest — some of these still get said out loud.",
    myths: [
      { id: "banter", quote: "“It was just harmless banter.”", answer: "myth", verdict: "That’s a myth.", why: "G&O’s handbook is clear: verbal abuse, “banter”, offensive comments, jokes, taunts or pranks can amount to harassment, whether or not they relate to a protected characteristic. A single incident can be enough. It is the impact of the conduct, not the intent, that matters." },
      { id: "identical", quote: "“Equal opportunities means treating everyone identically.”", answer: "myth", verdict: "That’s a myth.", why: "Fair treatment is not the same as identical treatment. Promotion should be on merit — but a disabled colleague may need a reasonable adjustment, and pregnancy or maternity may need different support. Treating everyone exactly the same can itself be unfair." },
      { id: "managers", quote: "“Only managers can be responsible for discrimination.”", answer: "myth", verdict: "That’s a myth.", why: "Anyone can discriminate, harass or victimise — colleagues, team leaders, contractors or visitors. Staff can also be personally liable. Everyone at G&O is expected to treat others with dignity and respect, and witnesses are encouraged to take appropriate steps." },
      { id: "gates", quote: "“It doesn’t apply outside the factory gates — work socials don’t count.”", answer: "myth", verdict: "That’s a myth.", why: "G&O will not tolerate bullying or harassment of any kind: whether at work (on or away from our premises), during any situation related to work — including business trips, social functions or social media — or outside work where the incident is relevant to your suitability to carry out your role." },
      { id: "visible", quote: "“You can’t ask about adjustments unless someone has a visible disability.”", answer: "myth", verdict: "That’s a myth.", why: "Many disabilities are not visible. A colleague can ask for a reasonable adjustment, and managers should listen and consider what is reasonable. You do not wait for something to “look like” a disability before you take a request seriously." }
    ],

    scenariosIntro: "Three realistic G&O situations. Choose what you would do. You will get feedback on the impact of your choice — there is a strongest answer in each one.",
    scenarios: [
      {
        id: "s1",
        where: "Factory floor",
        title: "Banter crossing the line",
        story: "On a busy morning on the factory floor, a small group keeps up a running joke about a colleague’s accent and “where they’re really from”. The colleague has gone quiet. One of the group laughs and says, “Relax, it’s only banter.” You are standing close enough to hear it clearly.",
        choices: [
          { id: "a", label: "Join in briefly so you are not the odd one out — it’s just a joke and you don’t want to make it awkward.", quality: "poor", feedback: "Going along with it adds to the problem. Banter of this kind can be harassment, even if someone claims it is a joke. Impact matters, not intent — and a person can be affected even when they are not “in on it”." },
          { id: "b", label: "Speak up if you feel able to: make clear the comments are not okay, check in with the colleague, and report it if it does not stop — or report it on their behalf.", quality: "best", feedback: "That’s the right instinct. G&O encourages staff who witness bullying or harassment to take appropriate steps: intervening where you feel able, supporting the person to report it, reporting it on their behalf, and cooperating with any investigation. Witnesses are protected from victimisation." },
          { id: "c", label: "Say nothing. It isn’t aimed at you, and raising it will only stir things up.", quality: "poor", feedback: "Staying silent leaves the colleague isolated. You do not have to be the target for harassment to be happening — and witnesses are asked to take appropriate steps, not look the other way." }
        ]
      },
      {
        id: "s2",
        where: "Overtime and development",
        title: "Who gets the training place?",
        story: "A weekend overtime slot and a short upskilling session on a new process are being lined up. A team leader says they will only ask “the younger lads” — they assume an older colleague “won’t want the late hours”, and that a colleague who recently announced her pregnancy “will be off soon anyway”. Both people are fully capable and have not been asked.",
        choices: [
          { id: "a", label: "Challenge the assumption and make sure the opportunities are offered fairly, based on skill and availability — not age or pregnancy.", quality: "best", feedback: "Yes. G&O’s policy is that no employee or worker should be discriminated against directly or indirectly on the grounds of age, pregnancy or maternity, or any other protected characteristic. Promotion and advancement should be on merit. Assumptions close doors that should stay open." },
          { id: "b", label: "Let it go this time — the team leader is trying to be practical, and the two colleagues can be included next month.", quality: "poor", feedback: "“Next month” does not undo the unfairness of being left out now. Being passed over because of age or pregnancy is direct discrimination. Practical planning is fine; deciding for someone, because of a protected characteristic, is not." },
          { id: "c", label: "Tell the two colleagues afterwards that they were left out “for their own good” so they understand it wasn’t personal.", quality: "poor", feedback: "Framing it as a favour does not make it fair. They should have been asked. Explaining it away can add insult to the original discrimination." }
        ]
      },
      {
        id: "s3",
        where: "Office and factory floor",
        title: "A reasonable adjustment request",
        story: "A colleague who works between the office and the factory floor tells you they have a hearing impairment — it is not obvious to everyone. Factory-floor briefings are noisy and they are missing key points. They ask if they could have a short written follow-up, or a quieter one-to-one recap, after the briefing.",
        choices: [
          { id: "a", label: "Say you can only consider adjustments for visible disabilities, and they should just stand closer to the speaker.", quality: "poor", feedback: "That’s not right. Many disabilities are not visible, and “just stand closer” may not remove the disadvantage. Under the Equality Act 2010, reasonable adjustments should be considered when a disabled person is placed at a substantial disadvantage." },
          { id: "b", label: "Listen, discuss what would help, and put a reasonable written follow-up or quieter recap in place.", quality: "best", feedback: "That’s the right response. A short written follow-up or a quieter recap is a practical, reasonable step. You don’t need a formal battle — you need to remove or reduce the disadvantage so the colleague can do their job safely and well." },
          { id: "c", label: "Agree it is a problem, but say the briefing style can’t change because “that’s how the factory floor works”.", quality: "ok", feedback: "Recognising the issue is a start, but stopping there leaves the disadvantage in place. The briefing itself may stay as it is — the adjustment can be the follow-up. “That’s how we do it” is not a reason to refuse a reasonable request out of hand." }
        ]
      }
    ],

    speakIntro: "Everyone at G&O has a part to play. If something is wrong, there is a clear way to raise it — set out in the Colleague Handbook.",
    roles: [
      { title: "Everyone", items: ["Treat colleagues, contractors, visitors and applicants with dignity and respect.", "Do not take part in, laugh along with, or ignore discrimination, harassment, bullying or victimisation.", "If you witness it, take appropriate steps: intervene if you feel able, support the person, or report it — including on their behalf.", "Keep complaints and investigations confidential, on a need-to-know basis."] },
      { title: "Team leaders and managers", items: ["Set the tone. Model fair decisions on overtime, training and recruitment.", "Take every concern seriously, whatever the seniority of the person involved, and whether it is a one-off or repeated.", "Consider reasonable adjustments and do not decide for people on the basis of a protected characteristic.", "If a concern is raised, follow the handbook procedure — do not hope it blows over."] }
    ],
    informalSteps: [
      "You may be able to resolve it yourself by explaining clearly to the person that their behaviour is not welcome, is contrary to policy, and must stop.",
      "Alternatively, you can speak with your Team Lead or another colleague for advice and support.",
      "If that does not work, you do not want to try it, or you are being bullied by your own team leader, raise the issue with your manager."
    ],
    formalSteps: [
      "If informal resolution is inappropriate or unsuccessful, make a formal written complaint about the harassment or bullying to the Managing Director.",
      "Include the name of the alleged perpetrator(s); the nature of what happened; dates and times; the names of any witnesses; and any informal action already taken.",
      "You will be invited to a meeting to discuss the matter. You have the right to be accompanied by a work colleague of your choice.",
      "For other work-related grievances (not personal harassment), raise the matter first with the person named in your Statement of Main Terms of Employment."
    ],
    thirdParty: "If you are bullied or harassed by a third party — such as a customer, supplier or visitor — raise this with your immediate team leader without delay. Third-party harassment will not be tolerated.",
    quoteHarassment: "“Harassment” is any unwanted physical, verbal or non-verbal conduct that has the purpose or effect of violating a person’s dignity or creating an intimidating, hostile, degrading, humiliating, or offensive environment for that person.",
    quoteImpact: "A single incident can amount to harassment. It is the impact of the conduct and not the intent of the action that determines whether harassment has taken place.",
    quoteScope: "We will not tolerate any bullying or harassment of any kind: whether at work (on or away from our premises), during any situation related to work (including on business trips, at social functions or on social media), or against anyone outside of a work situation where the incident is relevant to your suitability to carry out your role.",
    external: [
      "The Equality Advisory and Support Service (www.equalityadvisoryservice.com)",
      "Protect (www.protect-advice.org.uk)",
      "Victim Support (www.victimsupport.org.uk)",
      "Rape Crisis (www.rapecrisis.org.uk)",
      "Rights of Women (England and Wales) (www.rightsofwomen.org.uk)",
      "Scottish Women’s Rights Centre (Scotland) (www.scottishwomensrightscentre.org.uk)"
    ],
    goodFaith: "Individuals who make allegations of bullying or harassment in good faith will not be treated less favourably as a result. False allegations made in bad faith will be dealt with under the disciplinary procedure.",
    ackLabel: "I understand my responsibilities and how to raise a concern using the G&O handbook routes.",

    quizIntro: "Ten questions. You need 10 out of 10 — 100% — to pass. Read each one carefully. You can move back and forth before you submit. If you do not get 100%, you will see where you went wrong and can retake the assessment.",
    questions: [
      {
        id: "q1",
        type: "mcq",
        question: "Which of the following is a protected characteristic under the Equality Act 2010 and G&O’s Equal Opportunities Policy?",
        options: [
          { id: "a", text: "Length of service with the company" },
          { id: "b", text: "Gender reassignment", correct: true },
          { id: "c", text: "Home postcode" },
          { id: "d", text: "Whether someone works full-time or part-time" }
        ],
        why: "The nine protected characteristics are: age; disability; gender reassignment; marriage and civil partnership; pregnancy and maternity; race; religion or belief; sex; and sexual orientation. Length of service, postcode and working pattern are not protected characteristics."
      },
      {
        id: "q2",
        type: "tf",
        question: "If comments were only meant as a joke, they cannot be harassment.",
        options: [
          { id: "t", text: "True" },
          { id: "f", text: "False", correct: true }
        ],
        why: "Intent does not decide it. G&O’s handbook says a single incident can amount to harassment, and that it is the impact of the conduct — not the intent — that determines whether harassment has taken place. “Banter” is specifically listed as a form of conduct that can be harassment."
      },
      {
        id: "q3",
        type: "mcq",
        question: "A manager only offers weekend overtime to the younger members of a team, assuming older colleagues will not want it, and does not ask them. This is an example of:",
        options: [
          { id: "a", text: "A reasonable adjustment" },
          { id: "b", text: "Direct discrimination because of age", correct: true },
          { id: "c", text: "Victimisation" },
          { id: "d", text: "Fair rotas, because it is “only overtime”" }
        ],
        why: "Treating someone less favourably because of age — including by making the decision for them — is direct discrimination. Overtime and training should be offered fairly, not on assumptions about a protected characteristic."
      },
      {
        id: "q4",
        type: "mcq",
        question: "A rule says all factory-floor briefings must be 40-minute standing meetings, with no exceptions. This particularly disadvantages a colleague with a mobility impairment, and no adjustment is considered. This is most likely:",
        options: [
          { id: "a", text: "Indirect discrimination — and a reasonable adjustment should be considered", correct: true },
          { id: "b", text: "Victimisation, because a complaint has already been made" },
          { id: "c", text: "Not a problem, because the same rule applies to everyone" },
          { id: "d", text: "Harassment, because standing meetings are always unlawful" }
        ],
        why: "A ‘one-size-fits-all’ rule can be indirect discrimination if it particularly disadvantages disabled people and is not justified. The duty to consider reasonable adjustments still applies even though the rule is applied to everyone."
      },
      {
        id: "q5",
        type: "mcq",
        question: "After a colleague raises a concern about harassment, they are left off the next training course they would normally attend. This is an example of:",
        options: [
          { id: "a", text: "Indirect discrimination" },
          { id: "b", text: "A reasonable management decision" },
          { id: "c", text: "Victimisation", correct: true },
          { id: "d", text: "Harassment of a third party" }
        ],
        why: "Victimisation is treating someone badly because they have made a complaint, or might do so, or have supported someone who did. G&O will not tolerate retaliation or victimisation of anyone involved in bringing a complaint."
      },
      {
        id: "q6",
        type: "tf",
        question: "Equal opportunities means treating every person identically in every situation.",
        options: [
          { id: "t", text: "True" },
          { id: "f", text: "False", correct: true }
        ],
        why: "Fairness is not the same as identical treatment. Disabled people may need reasonable adjustments, and pregnancy or maternity may need different support. Treating everyone exactly the same can leave a disadvantage in place."
      },
      {
        id: "q7",
        type: "tf",
        question: "G&O’s bullying and harassment rules only apply on company premises during working hours.",
        options: [
          { id: "t", text: "True" },
          { id: "f", text: "False", correct: true }
        ],
        why: "The handbook says G&O will not tolerate bullying or harassment at work on or away from its premises, in any work-related situation — including business trips, social functions and social media — or outside work where the incident is relevant to someone’s suitability for their role."
      },
      {
        id: "q8",
        type: "mcq",
        question: "According to the G&O Colleague Handbook, a formal written complaint about harassment or bullying should be made to:",
        options: [
          { id: "a", text: "Any colleague you get on with" },
          { id: "b", text: "The Managing Director", correct: true },
          { id: "c", text: "A customer or supplier" },
          { id: "d", text: "The local newspaper" }
        ],
        why: "If informal resolution is inappropriate or unsuccessful, the handbook says you should make a formal written complaint about the harassment or bullying to the Managing Director. Informal routes include your Team Lead, another colleague, or your manager."
      },
      {
        id: "q9",
        type: "mcq",
        question: "A colleague with a hearing impairment — which is not obvious — asks for a short written follow-up after noisy factory-floor briefings. What is the right first response?",
        options: [
          { id: "a", text: "Explain that adjustments are only available for visible disabilities." },
          { id: "b", text: "Tell them to stand closer to the speaker and keep the briefing unchanged, with no follow-up." },
          { id: "c", text: "Listen, discuss what would help, and consider a reasonable adjustment such as a written follow-up.", correct: true },
          { id: "d", text: "Ask them to put up with it, because “that’s how the factory floor works”." }
        ],
        why: "Many disabilities are not visible. Under the Equality Act 2010, reasonable adjustments should be considered to remove or reduce a disadvantage. A short written follow-up is a practical example of a reasonable step."
      },
      {
        id: "q10",
        type: "mcq",
        question: "You overhear repeated comments on the factory floor that are making a colleague uncomfortable, even though the comments are not directed at you. What should you do?",
        options: [
          { id: "a", text: "Ignore it, because it is none of your business if you are not the target." },
          { id: "b", text: "Join in so that you do not stand out." },
          { id: "c", text: "Take appropriate steps: intervene if you feel able to, support the colleague to report it, or report it yourself — witnesses are protected from victimisation.", correct: true },
          { id: "d", text: "Tell the colleague they should learn to take a joke." }
        ],
        why: "Staff who witness bullying or harassment are encouraged to intervene where they feel able, support the person to report it, report it on their behalf, and cooperate with any investigation. All witnesses will be given appropriate support and protected from victimisation. A person may also be harassed even if they were not the intended target."
      }
    ]
  };

  CONTENT.ICON = ICON;
  global.GO_CONTENT = CONTENT;
})(window);
