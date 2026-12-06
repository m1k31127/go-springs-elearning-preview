/* G&O Springs — DSE Safety: content. Source: HSE (hse.gov.uk/msd/dse, INDG36 rev4). */
window.GO = (function () {
  var ICON = {
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
    keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
    mouse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 3v6"/></svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M2 19h20"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12l2 2 4-4"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V6a1.5 1.5 0 013 0v5M11 11V4.5a1.5 1.5 0 013 0V11M14 11V6a1.5 1.5 0 013 0v7c0 5-3 8-6 8-3 0-5-2-6-5l-1-3a1.5 1.5 0 012.5-1.5L8 14"/></svg>',
    chair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v10h10M7 13v4M17 13v4M5 21h14M12 17v4"/></svg>'
  };

  var SECTIONS = [
    { id: "welcome", label: "Welcome", short: "Welcome", mins: 2 },
    { id: "users", label: "Users & assessments", short: "Who & why", mins: 3 },
    { id: "setup", label: "Set up your workstation", short: "Set-up", mins: 3 },
    { id: "hazards", label: "Spot the hazard", short: "Hazards", mins: 2 },
    { id: "screen", label: "Screen, light, keyboard & mouse", short: "Screen & kit", mins: 3 },
    { id: "laptop", label: "Laptops, hot-desking & home", short: "Laptops", mins: 2 },
    { id: "mydesk", label: "Check your own desk", short: "My desk", mins: 2 },
    { id: "breaks", label: "Breaks & eyes", short: "Breaks", mins: 3 },
    { id: "report", label: "Reporting discomfort", short: "Speak up", mins: 2 },
    { id: "recap", label: "Recap match-up", short: "Recap", mins: 1 },
    { id: "quiz", label: "Quiz", short: "Quiz", mins: 3 }
  ];

  var selfChecks = [
    { t: "Aches in my neck, shoulders or back", w: "Set-up, Hazards and Speak up" },
    { t: "Tired or sore eyes", w: "Screen & kit, and Breaks & eyes" },
    { t: "Glare or reflections on my screen", w: "Set-up, Hazards and Screen & kit" },
    { t: "I sit for hours without a break", w: "Breaks & eyes" },
    { t: "I use a laptop for long spells", w: "Laptops, hot-desking & home" },
    { t: "I change desks or work from home", w: "Laptops, hot-desking & home" },
    { t: "None of these", w: "Great — the module will help you keep it that way" }
  ];
  var trainingTiles = [
    { t: "Risks and controls", d: "The risks from DSE work and the controls in place to reduce them." },
    { t: "Adjusting furniture", d: "How to adjust your chair, desk and screen." },
    { t: "Organising your workspace", d: "How to arrange things so you avoid awkward or frequently repeated stretching movements." },
    { t: "Cleaning", d: "How to clean the screen and mouse." },
    { t: "Who to contact", d: "Who to contact for help, and to report problems or symptoms." },
    { t: "The checklist", d: "How to use the DSE workstation checklist if you are going to make your own assessment." }
  ];
  var laptopItems = [
    { s: "For long laptop sessions, use a separate keyboard and mouse.", good: true, why: "Good practice. A separate keyboard and mouse lets the screen be raised on a laptop riser or similar." },
    { s: "Use the laptop on your knees for hours at a time.", good: false, why: "Avoid. Whenever possible use a docking station or firm surface and a full-sized keyboard and mouse." },
    { s: "Raise the laptop screen so the top is about level with your eyes.", good: true, why: "Good practice. Raiser blocks are commonly used to help with screen height, and angling the screen helps minimise reflection." },
    { s: "Carry heavy equipment and papers around all day without thinking about the weight.", good: false, why: "Avoid. Portable equipment can bring manual handling risks, and fatigue and postural problems." },
    { s: "If you change desks regularly, do a basic risk assessment of the desk you're using.", good: true, why: "Good practice. HSE says hot-desking workers should carry out a basic risk assessment if they change desks regularly." },
    { s: "Home workers aren't covered by the DSE rules.", good: false, why: "Avoid believing this. The law applies to fixed workstations, mobile workers, home workers and hot-desking." },
    { s: "If you can't avoid long spells and awkward postures on a laptop, plan more changes of activity.", good: true, why: "Good practice. More changes in activity may be needed if the risks can't be reduced to suitable levels." },
    { s: "Screens only count if they're on a desktop PC — tablets and smartphones don't.", good: false, why: "Avoid believing this. HSE lists PCs, laptops, tablets and smartphones as DSE." }
  ];
  var deskCheck = [
    { t: "The top of my screen is level with my eyes.", tip: "Raise or lower the screen so the top is level with your eyes." },
    { t: "My screen is about an arm's length away, directly in front of me.", tip: "Move the screen and keyboard so they're central, about an arm's length away, so you don't twist your back." },
    { t: "My shoulders are relaxed, not shrugged.", tip: "Adjust your seat height so you don't need to shrug your shoulders." },
    { t: "My keyboard is just below elbow height and my wrists are straight.", tip: "Bring the keyboard just below elbow height, with forearms roughly horizontal and wrists straight." },
    { t: "My mouse is close, in line with my elbow.", tip: "Move the mouse in line with your elbow and within easy reach. Sit upright and close to the desk." },
    { t: "My lower back is supported by the chair.", tip: "The back of the seat should support your lower back. A cushion can help." },
    { t: "There's a gap of about 2–3 cm between my seat and the back of my knees.", tip: "Adjust the seat so there's a 2–3 cm gap, and consider a footrest if your feet don't reach." },
    { t: "I have space under my desk to move my legs.", tip: "Clear the space under the desk so you can move your legs." },
    { t: "My screen isn't facing a window or bright light, and I can't see glare.", tip: "Move or angle the screen so it isn't facing windows or bright lights, and adjust blinds, brightness and contrast." },
    { t: "I take short breaks or change activity regularly.", tip: "Take short breaks often — for example 5–10 minutes every hour — and use them to move around or stretch." }
  ];
  var planner = {
    blocks: ["9:00 – 10:00", "10:00 – 11:00", "11:00 – 12:00", "12:00 – 13:00"],
    opts: [
      { id: "stay", t: "Stay at the screen", ok: false },
      { id: "call", t: "Phone call away from the desk", ok: true },
      { id: "walk", t: "Walk to speak to a colleague", ok: true },
      { id: "stretch", t: "Stand, stretch, look into the distance", ok: true },
      { id: "meet", t: "Meeting / other task", ok: true }
    ]
  };
  var recap = [
    { l: "Gap between seat and back of knee", r: "About 2–3 cm" },
    { l: "Screen distance", r: "About an arm's length" },
    { l: "Top of the screen", r: "Level with your eyes" },
    { l: "Better break pattern", r: "5–10 minutes every hour" },
    { l: "Eye test on request", r: "Employer provides and pays" },
    { l: "A DSE user", r: "Daily use, an hour or more at a time" }
  ];


  /* Section 2 */
  var userCases = [
    { who: "Priya in planning uses a PC every day, working on spreadsheets for a couple of hours at a time.", yes: true,
      why: "Yes — she uses DSE daily, for continuous periods of an hour or more. She is a DSE user, so the Regulations apply." },
    { who: "Tom works on the factory floor and checks a screen for a few minutes now and then.", yes: false,
      why: "Probably not. The Regulations don't apply to people who use DSE infrequently or only for short periods. HSE adds that the same good habits are still useful." },
    { who: "Aisha works from home with a laptop, daily, in long spells of work.", yes: true,
      why: "Yes — the law applies to fixed workstations, mobile workers, home workers and hot-desking. What matters is daily use in spells of an hour or more." },
    { who: "Dan sits at a hot desk and uses a computer most of the day, every day.", yes: true,
      why: "Yes — and because he changes desks, he should carry out a basic risk assessment of the desk he is using." }
  ];
  var triggers = [
    { t: "A new workstation is set up", d: "A fresh assessment is needed whenever a new workstation is put in." },
    { t: "A new user starts work", d: "A new member of staff using DSE needs an assessment." },
    { t: "A change is made", d: "If the workstation, or the way it is used, changes, the assessment needs to be done again." },
    { t: "Someone reports pain or discomfort", d: "If a user complains of pain or discomfort, the workstation should be assessed." }
  ];
  var employerDuties = [
    "Do a DSE workstation assessment",
    "Reduce risks, including breaks or changes of activity",
    "Provide an eye test if a worker asks for one",
    "Provide training and information"
  ];

  /* Section 3 — hotspots on the side-view scene. Correct option is first; app shuffles. */
  var hotspots = [
    { id: "screenh", n: 1, x: 507, y: 118, title: "Screen height", q: "Where should the top of your screen be?",
      opts: ["Level with your eyes", "Well above eye level, so you look up", "Lower than the keyboard"],
      tip: "Top of the screen level with your eyes. Setting it too high or too low makes you bend or tip your neck." },
    { id: "dist", n: 2, x: 360, y: 168, title: "Screen distance", q: "How far away should the screen be?",
      opts: ["About an arm's length", "As close as possible, to read the small text", "Across the other side of the desk"],
      tip: "About an arm's length away, directly in front of you — screen and keyboard central so you don't twist your back." },
    { id: "shoulders", n: 3, x: 150, y: 200, title: "Shoulders", q: "What should your shoulders be doing?",
      opts: ["Relaxed — not shrugged", "Lifted up towards the ears", "Pulled right back and held there"],
      tip: "Relax your shoulders. Position yourself high enough so you don't need to shrug them." },
    { id: "keyboard", n: 4, x: 384, y: 262, title: "Keyboard & forearms", q: "Where should the keyboard sit?",
      opts: ["Just below elbow height, forearms roughly horizontal", "Well above elbow height", "Right at the far side of the desk"],
      tip: "Keyboard just below elbow height, with forearms about horizontal and wrists kept straight." },
    { id: "mouse", n: 5, x: 440, y: 270, title: "Mouse", q: "Where should the mouse be?",
      opts: ["Close, in line with your elbow", "Out at arm's stretch to one side", "On a shelf above the desk"],
      tip: "Mouse in line with the elbow and within easy reach, so you can use it with a straight wrist. Sit upright and close to the desk." },
    { id: "seat", n: 6, x: 215, y: 378, title: "Seat height", q: "How should the seat height feel?",
      opts: ["It supports the front and back of the thighs equally", "As low as it goes", "Perched on the front edge"],
      tip: "Seat height should support the front and back of your thighs equally. A cushion can raise your seated position if needed." },
    { id: "back", n: 7, x: 92, y: 280, title: "Lower back", q: "What should the chair back do?",
      opts: ["Support the lower back", "Be tipped as far back as possible", "Be removed so you can move freely"],
      tip: "The back of the seat should give good lower-back support. A cushion can add extra support." },
    { id: "knee", n: 8, x: 290, y: 372, title: "Seat edge & knees", q: "What gap should be between the seat edge and the back of your knee?",
      opts: ["About 2–3 cm", "No gap — seat tight against the knee", "A hand's width or more"],
      tip: "A gap of 2–3 cm between the front of the seat and the back of the knee avoids pressure on the backs of the legs." },
    { id: "legs", n: 9, x: 345, y: 418, title: "Legroom & feet", q: "What should be under the desk?",
      opts: ["Space to move your legs; a footrest if feet don't reach", "Storage boxes and bags", "Nothing matters under there"],
      tip: "Keep space under the desk to move your legs. A footrest may help, particularly for smaller users." },
    { id: "light", n: 10, x: 440, y: 52, title: "Lighting & glare", q: "How should your screen sit in relation to windows and lights?",
      opts: ["Not directly facing windows or bright lights; blinds and screen brightness adjusted", "Facing a sunny window so the room feels bright", "Turn the screen brightness to maximum"],
      tip: "Arrange desk and screen to avoid glare or bright reflections. It's often easiest if the screen isn't facing windows or bright lights. Adjust blinds and the screen's brightness/contrast." }
  ];

  /* Section 4 — hazards on messy scene */
  var hazards = [
    { id: "glare", x: 715, y: 205, r: 58, t: "Glare from the window", fix: "The screen is facing a bright, uncovered window. Move the screen so it isn't facing windows or bright lights, and adjust blinds." },
    { id: "high", x: 590, y: 130, r: 52, t: "Screen too high", fix: "The monitor is propped on books so its top is above eye level. Lower it so the top of the screen is level with your eyes." },
    { id: "reach", x: 335, y: 225, r: 64, t: "Leaning forward to reach", fix: "Keyboard and mouse are too far away, so the arm is stretched. Sit upright and close to the desk with the mouse in easy reach." },
    { id: "boxes", x: 410, y: 432, r: 62, t: "No legroom", fix: "Boxes under the desk block leg movement. Keep space under the desk to move your legs." },
    { id: "papers", x: 521, y: 288, r: 26, t: "Papers flat on the desk", fix: "Looking down at flat documents means awkward neck and eye movements. A document holder beside the screen can help." },
    { id: "kneeseat", x: 312, y: 350, r: 36, t: "Seat pressing on the knees", fix: "The seat edge presses on the backs of the knees. Aim for a 2–3 cm gap, and use a footrest if feet don't reach." },
    { id: "closeup", x: 82, y: 62, r: 62, t: "Poor screen display", fix: "The screen is dirty, flickering and shows red text on blue. Keep it clean, sharp and steady, and avoid red-on-blue colour combinations. A flickering screen may need servicing or adjusting." }
  ];

  /* Section 5 — flip cards */
  var screenCards = [
    { ic: "monitor", t: "Sharp and steady", b: "Characters on screen should be sharp, in focus and not flicker or move. If they do, the equipment may need servicing or adjusting." },
    { ic: "sun", t: "Brightness & contrast", b: "Adjust the brightness and contrast controls to suit the lighting in the room." },
    { ic: "hand", t: "Keep it clean", b: "Make sure the screen surface is clean." },
    { ic: "eye", t: "Text size and colours", b: "Choose text that's large enough to read easily from a comfortable working position. Pick colours that are easy on the eye — avoid red text on a blue background, or vice versa." },
    { ic: "sun", t: "Glare & reflections", b: "Arrange desk and screen to avoid glare or bright reflections. It's often easiest if the screen isn't directly facing windows or bright lights." },
    { ic: "clipboard", t: "Blinds and curtains", b: "Adjust curtains or blinds to prevent intrusive light." }
  ];
  var inputCards = [
    { ic: "keyboard", t: "Keyboard space", b: "Leave a space in front of the keyboard so you can rest your hands and wrists when you're not typing." },
    { ic: "keyboard", t: "Straight wrists, soft touch", b: "Try to keep wrists straight when typing. Use a soft touch on the keys and don't overstretch your fingers." },
    { ic: "mouse", t: "Mouse within reach", b: "Position the mouse within easy reach so it can be used with a straight wrist. Sit upright and close to the desk." },
    { ic: "mouse", t: "Relaxed mouse grip", b: "Support your forearm on the desk and don't grip the mouse too tightly. Rest your fingers lightly on the buttons and don't press hard. Move the keyboard out of the way if you're not using it." },
    { ic: "laptop", t: "Laptops: separate kit", b: "For prolonged laptop use, use a separate keyboard and mouse and raise the screen with a laptop riser or similar. A docking station or firm surface and full-size keyboard and mouse help." },
    { ic: "clipboard", t: "Space for your work", b: "Make sure there's enough room for all documents and equipment. A document holder may help avoid awkward neck and eye movements." }
  ];

  /* Section 6 */
  var eyeMyths = [
    { s: "DSE work causes permanent damage to your eyes.", ans: false, why: "False. HSE says there's no evidence DSE work causes permanent damage to eyes or eyesight, but long spells can lead to tired eyes, discomfort, temporary short-sightedness and headaches." },
    { s: "If you ask for one, your employer must arrange and pay for an eye test for DSE users.", ans: true, why: "True. Employers must provide an eye and eyesight test for DSE users on request, and pay for it. It should be a full test by an optometrist or doctor." },
    { s: "Employers always have to pay for your glasses.", ans: false, why: "False. They only have to pay if the test shows you need special glasses prescribed for the distance you view the screen at. If an ordinary prescription is suitable, they don't." }
  ];

  /* Section 7 */
  var scenarios = [
    { place: "Scenario 1", story: "You moved desks a week ago and now have a nagging ache in your right wrist. It's not bad yet.",
      opts: [
        { t: "Tell my manager and ask for my workstation to be assessed.", r: "best", f: "Best. A workstation should be assessed when a user reports pain or discomfort, and a change of desk is itself a reason to review. Early reporting stops small aches turning into bigger problems." },
        { t: "Carry on and see if it clears up by itself.", r: "poor", f: "Not ideal. Pain and discomfort should be reported, so the cause can be found and put right." },
        { t: "Buy my own wrist support and say nothing.", r: "weak", f: "Partly helpful, but the cause may be the set-up (a straight wrist, mouse in reach). Tell someone so it can be assessed." }
      ] },
    { place: "Scenario 2", story: "By mid-afternoon your eyes feel tired and the screen text looks a little blurry.",
      opts: [
        { t: "Check the screen position, lighting and breaks — and ask for an eye test.", r: "best", f: "Best. Check position, brightness and glare, take regular breaks, and ask for an eye test. For DSE users the employer must arrange and pay for one on request." },
        { t: "Turn the brightness right up and push on.", r: "poor", f: "Not ideal. Brightness and contrast should suit the room lighting, and a break would help more." },
        { t: "Wait until my next routine optician visit.", r: "weak", f: "You don't have to wait. DSE users can ask for an eye test, which the employer must provide and pay for." }
      ] },
    { place: "Scenario 3", story: "You've just started in an office role using a computer all day. Nobody has looked at your desk set-up.",
      opts: [
        { t: "Ask for a DSE workstation assessment.", r: "best", f: "Best. A new user starting work is one of the times an assessment is needed." },
        { t: "Assume it's fine as it came.", r: "poor", f: "Not ideal. A new user needs an assessment — a desk that suits someone else may not suit you." },
        { t: "Only ask if I get pain.", r: "weak", f: "Better to ask now. An assessment is needed for a new user, and it helps stop problems before they start." }
      ] }
  ];
  scenarios.push({ place: "Scenario 4", story: "The team moves to hot-desking. You'll be at a different desk most days.",
      opts: [
        { t: "Do a basic risk assessment of each desk before I start, and adjust the chair, screen and keyboard.", r: "best", f: "Best. HSE says hot-desking workers should carry out a basic risk assessment if they change desks regularly." },
        { t: "Use whatever the last person left.", r: "poor", f: "Not ideal. Set-up that suited someone else may not suit you — check and adjust each time." },
        { t: "Only adjust things if something hurts.", r: "weak", f: "Better to check first. Problems can be prevented by setting up before you start work." }
      ] });
  scenarios.push({ place: "Scenario 5", story: "You notice a colleague squinting because the afternoon sun is hitting their screen.",
      opts: [
        { t: "Suggest adjusting the blinds or turning the screen so it isn't facing the window.", r: "best", f: "Best. Glare is reduced by adjusting blinds or curtains and by not facing the screen towards windows or bright lights." },
        { t: "Suggest turning the brightness to maximum.", r: "poor", f: "Not ideal. Brightness and contrast should be set to suit the lighting in the room — not maxed out." },
        { t: "Say nothing — it's their problem.", r: "weak", f: "Speaking up helps. Glare can lead to eye strain, tired eyes and headaches." }
      ] });
  var symptoms = ["Neck", "Shoulders", "Back", "Arms", "Wrists & hands", "Eye strain", "Headaches", "Fatigue"];

  /* Quiz — correct answer first, app shuffles */
  var questions = [
    { q: "Who counts as a 'DSE user' under HSE guidance?", a: ["Someone who uses DSE daily, for continuous periods of an hour or more", "Anyone who has ever used a computer", "Only people who work from home", "Only people who use a computer for 8 hours or more"],
      why: "The Regulations apply to workers who use DSE daily, for continuous periods of an hour or more." },
    { q: "When should a DSE workstation assessment be done?", a: ["When a workstation is set up, a new user starts, something changes, or a user reports pain or discomfort", "Only once, on a person's first day", "Only when an inspector visits", "Only if someone is over 40"],
      why: "Assessments are needed for a new workstation, new user, a change, and when users complain of pain or discomfort." },
    { q: "Where should the top of your screen be?", a: ["Level with your eyes, about an arm's length away", "Well above eye level", "Below keyboard height", "As close to you as possible"],
      why: "Top of screen level with your eyes, about an arm's length away." },
    { q: "Where should the keyboard be?", a: ["Just below elbow height, with straight wrists", "Above shoulder height", "Pushed far away so your arms are stretched", "On your lap"],
      why: "Keyboard just below elbow height; forearms about horizontal, wrists straight." },
    { q: "How can you reduce glare on your screen?", a: ["Avoid facing windows or bright lights, adjust blinds, and set brightness and contrast to suit the room", "Face a window for natural light", "Set brightness to maximum", "Tilt your head away from the screen"],
      why: "Arrange desk and screen to avoid glare and bright reflections, and adjust blinds and screen controls." },
    { q: "Which break pattern does HSE say is better?", a: ["Short breaks often, e.g. 5–10 minutes every hour", "One long break every 2 hours", "No breaks if you feel fine", "Only breaks at lunchtime"],
      why: "Take short breaks often rather than longer ones less often — 5 to 10 minutes every hour is better than 20 minutes every 2 hours." },
    { q: "A DSE user asks for an eye test. What must the employer do?", a: ["Provide the test and pay for it", "Nothing — it's the employee's cost", "Pay only if the user is over 40", "Provide it only once a decade"],
      why: "Employers must provide an eye and eyesight test for DSE users on request, and pay for it." },
    { q: "When does the employer have to pay for glasses?", a: ["Only if the test shows you need special glasses for the distance you view the screen", "Always, for any glasses", "Never", "Only designer frames"],
      why: "Only if the test shows you need glasses specifically for DSE work. If an ordinary prescription is suitable they don't have to pay." },
    { q: "You get an ache in your wrist that seems to be caused by your set-up. What's the best action?", a: ["Report it early so the workstation can be reviewed", "Ignore it", "Wait until it's painful", "Work through it with no changes"],
      why: "Report pain or discomfort early. A workstation should be assessed when a user complains of pain or discomfort." },
    { q: "You use a laptop for long periods. What helps most?", a: ["A separate keyboard and mouse, with the screen raised on a riser or similar", "Using it on your lap on the sofa", "Typing with the laptop flat and the screen low", "Nothing — laptops aren't covered"],
      why: "For prolonged laptop use: separate keyboard and mouse so the screen can be raised (e.g. riser or similar)." }
  ];

  return { ICON: ICON, SECTIONS: SECTIONS, userCases: userCases, triggers: triggers, employerDuties: employerDuties,
    hotspots: hotspots, hazards: hazards, screenCards: screenCards, inputCards: inputCards, eyeMyths: eyeMyths,
    scenarios: scenarios, selfChecks: selfChecks, trainingTiles: trainingTiles, laptopItems: laptopItems, deskCheck: deskCheck, planner: planner, recap: recap, symptoms: symptoms, questions: questions };
})();
