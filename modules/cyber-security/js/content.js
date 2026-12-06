/* G&O Springs — Cyber Security Basics: content.
   All wording is author-written general good practice (no G&O IT policy). */
(function (g) {
  "use strict";
  var sections = [
    {
      id: "why", title: "Why cyber security matters", short: "Why it matters", photo: "assets/img/quality.jpg", mins: 1.5,
      kicker: "Section 1", lead: "Cyber security is not just an IT job. Most incidents start with an ordinary person on an ordinary day.",
      points: ["Tap each card to flip it."],
      activity: { type: "cards", cards: [
        ["Everyone is a target", "Attackers go after people as well as computers. A convincing email or a friendly stranger can be easier than breaking a system."],
        ["Small slips, big impact", "An unlocked PC, a USB stick plugged in or a link clicked in a hurry can be all it takes to cause a serious problem."],
        ["We handle information that matters", "Drawings, specifications, customer and colleague details all need protecting. Losing them can hurt customers and colleagues."],
        ["You are the first line of defence", "You are the person most likely to spot something odd first. Noticing and reporting it is the most useful thing you can do."]
      ] },
      questions: [
        { q: "Who is responsible for keeping G&O Springs information safe?", o: ["Only the IT team", "Only managers", "Everyone who works here", "Only people who use computers"], a: 2, why: "Everyone has a part to play, on the office floor and the factory floor." },
        { q: "What is a very common way for attackers to get in?", o: ["Tricking a person into clicking, opening or sharing something", "Guessing which day is quietest", "Only by breaking complicated code", "Switching off the lights"], a: 0, why: "Many incidents start with someone being tricked, which is why awareness matters." }
      ]
    },
    {
      id: "lock", title: "Lock your screen", short: "Lock screen", photo: "assets/img/hero.jpg", mins: 1.5,
      kicker: "Section 2", lead: "Leaving your desk? Lock it. It takes one second and stops anyone else using your account.",
      points: [
        "A PC that is left unlocked lets anyone read your email, open files and act as you.",
        "Lock it every time you step away, even for a minute, even on the factory floor.",
        "On Windows, press the Windows key and L together (Win + L). On a Mac, press Control + Command + Q.",
        "Unlock again with your normal sign-in. Never share it."
      ],
      activity: { type: "keys" },
      questions: [
        { q: "You are stepping away for two minutes to speak to a colleague. What do you do?",
          o: ["Leave it, you are only gone for two minutes", "Lock it with Win + L", "Turn the monitor off", "Ask the person next to you to keep an eye on it"], a: 1,
          why: "Locking takes one second and works even if you are gone for less than a minute. Win + L is the habit to build." },
        { q: "You have finished on a shared PC and someone else is about to use it. What is best?",
          o: ["Lock it and walk away", "Sign out, so they use their own account", "Leave it open so they can carry on", "Switch the monitor off"], a: 1,
          why: "Locking is for when you are coming back. If someone else will use the PC, sign out so they use their own account." }
      ]
    },
    {
      id: "doors", title: "Doors and physical security", short: "Doors", photo: "assets/img/floor.jpg", mins: 1.5,
      kicker: "Section 3", lead: "Cyber security starts at the door. If someone can walk in, they can walk out with information.",
      points: ["Tap each card to flip it."],
      activity: { type: "cards", cards: [
        ["Close doors behind you", "Do not leave doors wedged or propped open. A door that is open is not protecting anything."],
        ["Lock rooms that should be locked", "If you are last out of a room that is meant to be kept locked, lock it. Check it has actually latched."],
        ["Visitors", "Visitors should be signed in and accompanied. If you see someone on their own and you do not know why, ask politely."],
        ["Spot something wrong?", "A door that will not close, a lock that is broken or a gate left open: report it, do not just walk past."]
      ] },
      questions: [
        { q: "You are the last person to leave a room that is meant to be kept locked. The door looks shut. What do you do?",
          o: ["Walk away, someone else will check it", "Check it has latched and is locked", "Prop it slightly open so others can get back in", "Leave it, the room is probably empty"], a: 1,
          why: "A door that looks closed is not always locked. Take a second to check it." },
        { q: "A door to a store room will not latch properly. What is the right thing to do?",
          o: ["Ignore it, it is not your job", "Report it so it can be fixed, and tell your manager", "Wedge it shut with a box", "Tell a colleague at lunch"], a: 1,
          why: "A door that will not close is a gap in your security. Report it so it gets fixed." }
      ]
    },
    {
      id: "tailgate", title: "Tailgating", short: "Tailgating", photo: "assets/img/floor.jpg", mins: 1.5,
      kicker: "Section 4", lead: "Tailgating is when someone follows you through a secure door without opening it themselves.",
      points: ["Tap each card to flip it."],
      activity: { type: "cards", cards: [
        ["It feels rude to challenge", "That is exactly why it works. Most people hold the door. A polite question is not rude."],
        ["Ask politely", "\u201cHi, can I help you? Who are you here to see?\u201d Then walk them to reception."],
        ["Do not hold the door", "Let people go through one at a time. Even if they look busy, carry boxes or seem friendly."],
        ["Report it", "If someone gives you a bad feeling or will not say why they are there, tell your manager or report it to IT."]
      ] },
      questions: [
        { q: "Someone you do not recognise follows you to a secure door carrying a box and says they are \u201cjust popping in\u201d. What is the best response?",
          o: ["Hold the door, they have their hands full", "Politely ask who they are here to see and take them to reception", "Ignore them and walk on", "Let them in but tell no one"], a: 1,
          why: "A polite question and a walk to reception keeps everyone safe, and it is not rude." },
        { q: "Why does tailgating work so often?",
          o: ["Doors are too heavy", "People feel awkward challenging someone", "Visitors are always honest", "Nobody uses doors any more"], a: 1,
          why: "It relies on politeness. A friendly, calm question is all it takes to stop it." }
      ]
    },
    {
      id: "files", title: "Files, documents and USB sticks", short: "Files & USB", photo: "assets/img/flowline.jpg", mins: 2,
      kicker: "Section 5", lead: "Information is easy to lose when it is left lying about. Keep it tidy, keep it safe. Sort the habits below.",
      points: [],
      activity: { type: "sort", yes: "Good habit", no: "Risky", items: [
        ["Locking your screen and putting papers away before you leave your desk", 1, "Clear desk, locked screen."],
        ["Leaving a customer drawing on the printer tray", 0, "Collect print-outs straight away."],
        ["Plugging in a USB stick you found in the car park", 0, "Unknown sticks can carry malware. Hand them to IT."],
        ["Putting sensitive paper in confidential waste or a shredder", 1, "Secure disposal keeps it private."],
        ["Putting a printed drawing in the ordinary bin", 0, "Sensitive paper should never go in the ordinary bin."],
        ["Handing a stick you do not recognise to IT", 1, "Exactly right."]
      ] },
      questions: [
        { q: "You find a USB stick on the floor. What do you do?",
          o: ["Plug it in to see who owns it", "Hand it to IT without plugging it in", "Take it home to check it", "Put it in the bin"], a: 1,
          why: "Unknown USB sticks can carry malware. Do not plug it in; pass it to IT." },
        { q: "You have a printed drawing with customer information that you no longer need. What do you do?",
          o: ["Put it in the ordinary bin", "Shred it or use confidential waste", "Leave it on the desk for someone else", "Fold it up and keep it in your pocket"], a: 1,
          why: "Sensitive paper goes in a shredder or confidential waste." }
      ]
    },
    {
      id: "phishing", title: "Spotting phishing emails", short: "Phishing", photo: "assets/img/quality.jpg", mins: 3,
      kicker: "Section 6", lead: "Phishing emails try to trick you into clicking, opening or handing over information. Tap the four warning signs in the email below.",
      points: [],
      activity: { type: "email" },
      questions: [
        { q: "An email says it is from IT and asks you to confirm your sign-in within 10 minutes using a link. What do you do?",
          o: ["Click the link quickly before it expires", "Do not click. Report it to IT", "Reply and ask them to confirm", "Forward it to your team to warn them"], a: 1,
          why: "Urgency plus a link asking for your details are classic warning signs. Do not click; report it to IT." },
        { q: "You get an unexpected attachment from a sender you do not know. What do you do?",
          o: ["Open it, it might be important", "Do not open it. Report it", "Open it on a spare PC", "Save it and open it later"], a: 1,
          why: "Unexpected attachments are a common way to deliver malware." },
        { q: "A message that looks like it is from your manager asks you to buy gift cards urgently and keep it quiet. What should you do?",
          o: ["Do it, it is your manager", "Check with them another way, such as in person, and report it", "Reply asking for more detail", "Do half now and half later"], a: 1,
          why: "Secrecy, urgency and unusual money requests are warning signs. Check by another route and report it." }
      ]
    },
    {
      id: "passwords", title: "Passwords", short: "Passwords", photo: "assets/img/hero.jpg", mins: 1.5,
      kicker: "Section 7", lead: "Good passwords are long, unique and private. In this module we never show a real one. Sort the habits below.",
      points: [],
      activity: { type: "sort", yes: "Good habit", no: "Risky", items: [
        ["Using a long passphrase made of several unrelated words", 1, "Longer is stronger, and easier to remember."],
        ["Using the same password for work and personal accounts", 0, "One leak could open everything."],
        ["Sharing your login with a colleague who is covering for you", 0, "Never share it, even with colleagues or managers."],
        ["Changing your password and reporting it if you think someone knows it", 1, "Quick action limits the damage."],
        ["Keeping it on a note under the keyboard", 0, "Written-down passwords get found."],
        ["Using an extra sign-in check, like a code, wherever it is offered", 1, "A second check stops most stolen-password attacks."]
      ] },
      questions: [
        { q: "Someone phones saying they are from IT and asks for your password to \u201cfix a problem\u201d. What do you do?",
          o: ["Give it, they are from IT", "Give half of it", "Never share it, end the call and report it", "Ask them to email you for it"], a: 2,
          why: "Real IT teams do not need your password. Never share it, whoever is asking." },
        { q: "Which is best practice?",
          o: ["One easy password for everything", "A long, unique password for each account", "Writing it on a note on the monitor", "Telling a trusted colleague in case you forget it"], a: 1,
          why: "Long and unique, every time." }
      ]
    },
    {
      id: "report", title: "Reporting incidents", short: "Reporting", photo: "assets/img/floor.jpg", mins: 2,
      kicker: "Section 8", lead: "If something looks wrong, say so quickly. Reporting a false alarm is always better than missing a real one. Put the steps in order.",
      points: [],
      activity: { type: "order", steps: [
        ["Stop. Do not click, open or type anything else.", "Stop first so you do not make it worse."],
        ["Report it to IT straight away.", "Speed limits the damage."],
        ["Let your manager know.", "They can help and keep others safe."],
        ["Give the details: what happened, when, what you clicked or opened.", "Clear details help IT act quickly."]
      ] },
      questions: [
        { q: "You clicked a link in a suspicious email and now you are worried. What do you do?",
          o: ["Say nothing and hope it is fine", "Tell IT straight away", "Delete the email and carry on", "Wait until the end of the week"], a: 1,
          why: "Quick reporting limits the damage. Tell IT straight away." },
        { q: "You are not sure whether something is a real problem. Should you report it?",
          o: ["No, only report when you are certain", "Yes, report it and let IT decide", "Ask three colleagues first", "Only if it happens twice"], a: 1,
          why: "A false alarm costs a minute. A missed incident can cost much more." }
      ]
    }
  ];

  /* Final knowledge check, after the game. */
  var review = [
    { q: "You are called away from your desk for a few minutes. What is the quickest way to protect your PC?",
      o: ["Win + L", "Close the lid on a desktop", "Turn off your phone", "Nothing, you will be quick"], a: 0, why: "Win + L locks a Windows PC in a second." },
    { q: "A stranger follows you towards a secure door saying they have lost their way. What do you do?",
      o: ["Let them through", "Ask who they are here to see and take them to reception", "Tell them to wait outside and say nothing", "Walk away quickly"], a: 1, why: "Polite challenge, then reception." },
    { q: "Which of these should go in a shredder or confidential waste?",
      o: ["A canteen menu", "A printed drawing with customer information", "A blank sheet", "A pen"], a: 1, why: "Sensitive paper needs secure disposal." },
    { q: "Which is the biggest warning sign in this email? \u201cYour account closes in 10 minutes. Click here to keep it.\u201d",
      o: ["It says Hello", "Urgency plus a link asking you to act", "It is written in English", "It is short"], a: 1, why: "Urgency and a link are classic phishing signs." },
    { q: "A caller asks for your password to fix a problem. What do you do?",
      o: ["Give it", "Never share it, end the call and report it", "Give them a hint", "Ask them to call back later"], a: 1, why: "Never share a password with anyone." },
    { q: "You think you may have made a mistake with an email. When do you report it?",
      o: ["Straight away", "At the end of the week", "Only if something goes wrong", "Never, it is embarrassing"], a: 0, why: "Straight away. Quick reporting limits the damage." }
  ];

  var email = {
    from: "Helpdesk Support <support@springs-aero-helpdesk.example>",
    subject: "URGENT: your account will be closed today",
    lines: ["Dear user,", "We have detected a problem with your mailbox. Verify your account within 10 minutes or it will be closed.", "Click here to verify: http://springs-secure-login.example/verify", "See the attached form."],
    attach: "account_form.zip",
    spots: [
      { id: "sender", label: "Sender", tip: "Check the address, not just the name. This domain is not one you recognise from the company." },
      { id: "link", label: "Link", tip: "Hover (or press and hold) before you click. The link goes somewhere that does not match who the email claims to be from." },
      { id: "urgent", label: "Urgency", tip: "\u201cWithin 10 minutes\u201d is pressure. Scammers want you to act before you think." },
      { id: "attach", label: "Attachment", tip: "An unexpected attachment, especially a .zip, is a common way to deliver malware." }
    ]
  };

  /* Phishing inbox pool. ph: true = phish. Fake domains use the reserved .example suffix. */
  var emails = [
    { ph: 0, from: "Quality Team <quality@springs.aero>", subject: "Updated audit schedule for next month", body: "Hi all, the internal audit schedule has been updated. Please see the shared calendar for your slot. Thanks.", link: "", att: "", why: "Known sender on the company domain, no pressure, nothing unusual." },
    { ph: 1, from: "IT Support <helpdesk@springs-aero-support.example>", subject: "Your password expires in 1 hour!", body: "Your password expires in 1 hour. Click the link below to keep your account active or you will be locked out.", link: "http://springs-account-verify.example/login", att: "", why: "Urgency, and the sender and link are not the company domain." },
    { ph: 0, from: "Reception <reception@springs.aero>", subject: "Visitor arriving at 2pm", body: "A supplier visitor will arrive at reception at 2pm. Please let me know if you will meet them.", link: "", att: "", why: "Internal sender, ordinary request, no link or attachment." },
    { ph: 1, from: "Payroll <payroll@payslips-online.example>", subject: "Your payslip is ready: open attached file", body: "Your new payslip is attached. You must open it and enter your details to receive your payment.", link: "", att: "payslip.html", why: "Unexpected attachment asking for personal details, from an outside domain." },
    { ph: 0, from: "Facilities <facilities@springs.aero>", subject: "Car park resurfacing on Friday", body: "The car park will be resurfaced on Friday. Please use the overflow area. Sorry for any inconvenience.", link: "", att: "", why: "Normal notice from an internal sender." },
    { ph: 1, from: "CEO Office <ceo.office@mail-springs.example>", subject: "Urgent: I need a favour", body: "I am in a meeting and cannot talk. I need you to buy gift cards for a client now and send me the codes. Keep this between us.", link: "", att: "", why: "Impersonation, secrecy and an urgent unusual money request." },
    { ph: 0, from: "Production Planning <planning@springs.aero>", subject: "Weekly schedule attached", body: "Hi team, this week's schedule is attached for your reference. Let me know if you spot any clashes.", link: "", att: "schedule.xlsx", why: "Expected internal attachment from a known team." },
    { ph: 1, from: "Delivery Service <track@parcel-delivery-uk.example>", subject: "We tried to deliver your parcel", body: "We could not deliver your parcel. Pay a small fee now to rearrange delivery.", link: "http://parcel-fee-pay.example/redeliver", att: "", why: "Unexpected parcel, a fee to pay, and an unfamiliar link." },
    { ph: 0, from: "HR Team <hr@springs.aero>", subject: "Reminder: book your training session", body: "A reminder to book your place on the next training session. You can do this through the usual route.", link: "", att: "", why: "Internal sender with a plain reminder and no suspicious links." },
    { ph: 1, from: "Microsoft Security <alert@m1crosoft-security.example>", subject: "Unusual sign-in detected", body: "We saw an unusual sign-in. Confirm your identity now or your account will be suspended.", link: "http://m1crosoft-confirm.example/id", att: "", why: "Misspelt brand name in the address, a threat and a link to a lookalike site." },
    { ph: 0, from: "Maintenance <maintenance@springs.aero>", subject: "Planned downtime on Sunday", body: "Machine 4 will be down for servicing on Sunday. No action needed unless you are on the rota.", link: "", att: "", why: "Internal sender, information only." },
    { ph: 1, from: "Supplier Accounts <accounts@steel-supply-invoice.example>", subject: "Invoice overdue, pay today", body: "Your invoice is overdue. Open the attached invoice and we need payment details changed today.", link: "", att: "invoice_4471.exe", why: "An .exe attachment, urgency and a request to change payment details." },
    { ph: 0, from: "Canteen <canteen@springs.aero>", subject: "This week's lunch menu", body: "Here is this week's menu. Enjoy!", link: "", att: "menu.pdf", why: "Expected internal attachment, low risk, friendly." },
    { ph: 1, from: "Prize Draw <winner@big-prize-uk.example>", subject: "You have won! Claim your reward", body: "Congratulations, you have been selected. Claim your reward within 24 hours using the link below.", link: "http://claim-reward-now.example/win", att: "", why: "Too good to be true, with a deadline and an unknown link." },
    { ph: 0, from: "Training Team <training@springs.aero>", subject: "Your course certificate", body: "Your certificate is available in the usual place. Well done on completing the course.", link: "", att: "", why: "Internal sender and no pressure." },
    { ph: 1, from: "IT Admin <it-admin@springs.aero.verify-login.example>", subject: "Mailbox full: act now", body: "Your mailbox is full. Click here to increase your storage or messages will be deleted.", link: "http://springs.aero.verify-login.example/storage", att: "", why: "The company name appears at the start but the real domain is verify-login.example." },
    { ph: 0, from: "Health & Safety <safety@springs.aero>", subject: "Fire drill on Thursday", body: "A fire drill will take place on Thursday morning. Please follow the usual instructions.", link: "", att: "", why: "Routine internal notice." },
    { ph: 1, from: "Customer Order <orders@aerospace-customer-po.example>", subject: "New purchase order, open now", body: "Please open the attached purchase order immediately to confirm the order. Enable editing to view.", link: "", att: "PO_88213.docm", why: "An unexpected order, a macro-enabled file and pressure to open it." },
    { ph: 0, from: "Line Manager <manager@springs.aero>", subject: "1-to-1 moved to Wednesday", body: "Our 1-to-1 has moved to Wednesday at 10. Let me know if that does not work.", link: "", att: "", why: "Known sender, ordinary request." },
    { ph: 1, from: "Bank Alert <secure@bank-verify-uk.example>", subject: "Your card has been blocked", body: "Your card has been blocked. Confirm your PIN and card number using the link to unblock it.", link: "http://bank-unblock.example/card", att: "", why: "A bank would never ask for your PIN. Unfamiliar link, fear and pressure." }
  ];

  g.GOContent = { sections: sections, review: review, email: email, emails: emails };
})(window);
