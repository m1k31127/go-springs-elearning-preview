/* G&O Springs — People Hub Basics content.
   Facts are taken from the G&O People Hub User Guide v2.0 (Nov 2026) and the People Hub app.
   Names and figures in the practice session are sample data. */
window.GO_CONTENT = {
  steve: {
    welcome: "Hi, I'm Steve. I'll be your guide to People Hub today. Let's look at what it is, what it does, and then you can have a go yourself.",
    what: "People Hub is our own system for people, holiday and onboarding. Tap each card to see what you can do in it.",
    access: "What you see depends on your role. Flip the cards, then sort the menu items into the right groups.",
    practice: "Time to practise! This is a safe copy of People Hub with sample data, so nothing you do here is real. Follow the tasks on the left.",
    check: "Quick check: what would you do in each of these situations?",
    quiz: "Last stop: 8 questions. You need every one right to pass, but you can try again as many times as you like.",
    pass: "Brilliant, you've passed! You're ready to use People Hub. Thanks for taking the time."
  },
  tourSay: "Let’s take a tour of Home, then crack what the numbers on My holiday mean.",
  tour: [
    { t: "The hero strip", d: "Along the top: holiday remaining, items due (and how many are overdue), your next approved day off, and quick actions for the next useful things you can do." },
    { t: "Your areas", d: "Tiles that take you into each part of the Hub you’re allowed to use. A tile only appears when that module is switched on and you have permission. Some show a badge, for example a count of items waiting." },
    { t: "What’s due", d: "Things that need you, for example a holiday decision or a review that’s due. If the list is empty, you’re all caught up." },
    { t: "Announcements", d: "Posted by authorised colleagues and can be pinned. Home is dated in UK time and greets you by name." }
  ],
  balance: [
    { t: "Available to book", d: "What you can still request now." },
    { t: "Entitlement", d: "Your allowance for this holiday year." },
    { t: "Approved", d: "Already agreed, with a note of how much has been taken." },
    { t: "Awaiting approval", d: "Requested, not yet decided. It still reduces what you can book." }
  ],
  tf: [
    { q: "You type in your own holiday entitlement.", a: false, fb: "False. Your entitlement is calculated from your HR record and the holiday policy." },
    { q: "You can book half days for a day-based reason.", a: false, fb: "False. Time off is booked in full days, with no half days. For an hours-based reason you pick a single date and the number of hours." },
    { q: "You can withdraw a request that hasn’t been decided yet, and your balance updates straight away.", a: true, fb: "True. Withdraw it any time before it’s decided." },
    { q: "If you ask to cancel approved holiday, the days stay booked until your manager agrees.", a: true, fb: "True. The original booking stays in place until the cancellation is agreed." },
    { q: "If your holiday request is declined, read the comment. You can submit a different request.", a: true, fb: "True. Talk to your manager if you need to understand the reason." },
    { q: "Holiday is approved by whoever has the most senior job title on site.", a: false, fb: "False. It’s the person you report to, the name on your record. If that looks wrong, ask HR to correct your reporting line." }
  ],
  can: [
    { ic: "🔐", t: "Sign in securely", d: "Sign in with the work email HR set up for you. New accounts get a temporary password, and you set your own (at least 10 characters) before you can do anything else." },
    { ic: "🏠", t: "Home", d: "Your starting point: holiday remaining, What’s due, announcements and quick actions. Tiles only appear for areas that are switched on and that you have permission to use." },
    { ic: "🗂️", t: "My record (My HR)", d: "Your employment record as HR holds it: employment and contact details, emergency contacts and documents HR has shared with you. You can ask HR for corrections." },
    { ic: "🏖️", t: "Holiday and absence", d: "Read your balance, request time off and follow the decision. Requests go to the person you report to, the name on your record." },
    { ic: "👥", t: "Manager tools", d: "If you manage people, you get My team: Approvals for holiday requests, changes and cancellations, and a Team calendar to spot clashes." },
    { ic: "📱", t: "Any device", d: "Use People Hub on your own computer, tablet or phone. On a phone, the menu sits behind the control at the top of the screen." }
  ],
  notIn: [
    { ic: "💷", t: "Payslips and payroll", d: "Not in People Hub. Payslips are handled separately. Contact HR or payroll the way they have already told you to." },
    { ic: "🎁", t: "Benefits enrolment", d: "There is no benefits screen in the Hub today. Raise pay, pension, sick pay or employee-assistance questions with HR directly." },
    { ic: "🎓", t: "Learning (coming later)", d: "Learning (the catalogue, courses, quizzes and certificates) is designed but not switched on in the current build. HR will confirm when it goes live." }
  ],
  roles: [
    { t: "Employee", d: "Everyone has this role. Your own record, holiday, documents and probation." },
    { t: "Line Manager", d: "Your direct reports: holiday approvals, the team calendar and probation reviews." },
    { t: "Department Manager", d: "People in the departments you head, which is a wider scope than direct reports." },
    { t: "HR Administrator", d: "All employee records and HR workflows." },
    { t: "System Administrator", d: "Modules, users, permissions, organisation, settings and the audit log." },
    { t: "Senior Management", d: "Company-wide dashboards and aggregate reports, not day-to-day casework." },
    { t: "Trainer / Assessor", d: "Assigned training, assessments and competency records. Most of this lands with Learning later." },
    { t: "More than one?", d: "Yes. A person can hold more than one role, and everyone also holds Employee." }
  ],
  groups: [
    { id: "me", t: "Me", s: "Everyone" },
    { id: "team", t: "My team", s: "If you manage people" },
    { id: "hr", t: "HR", s: "HR and some managers" },
    { id: "ins", t: "Insights", s: "When you have access" },
    { id: "adm", t: "Administration", s: "System admins only" }
  ],
  menuItems: [
    { t: "Home", g: "me" }, { t: "My record", g: "me" }, { t: "My holiday", g: "me" }, { t: "Notifications", g: "me" },
    { t: "Approvals", g: "team" }, { t: "Team calendar", g: "team" },
    { t: "People", g: "hr" }, { t: "Holiday admin", g: "hr" },
    { t: "Dashboards", g: "ins" }, { t: "Reports", g: "ins" }, { t: "Organisation chart", g: "ins" },
    { t: "Permissions", g: "adm" }, { t: "Audit log", g: "adm" }
  ],
  scenarios: [
    { q: "You’ve forgotten your People Hub password. What do you do?",
      o: ["Ask a colleague to let you use their login for today", "Ask HR to reset it, then sign in with the temporary password and set a new one", "Keep guessing until it works"],
      a: 1, fb: "The current system doesn’t email a reset link, so HR resets it. Never share a login, and after several failed attempts stop and contact HR rather than guessing." },
    { q: "A colleague mentions a screen in People Hub that you can’t see. Why?",
      o: ["Your account is broken", "You probably don’t have that role, or an administrator has turned that module off", "You need to reinstall the app"],
      a: 1, fb: "The menu only shows areas that are switched on and that your role may open. The Hub shows a plain explanation rather than a broken page." },
    { q: "You need a copy of last month’s payslip. Where do you go?",
      o: ["My documents in People Hub", "HR or payroll, through the route they’ve already given you", "The Learning tile"],
      a: 1, fb: "Payslips and payroll aren’t in People Hub. Go to HR or payroll the usual way." },
    { q: "You’ve moved house and your next of kin has changed.",
      o: ["Update your emergency contacts in My record and send the change to HR for approval", "Wait for your annual review", "Email the new number to your team"],
      a: 0, fb: "Keep at least one emergency contact up to date. Review them after a house move, a change of next of kin, or at least once a year." },
    { q: "You used a shared PC in the office to check your holiday.",
      o: ["Leave it open for the next person", "Sign out when you finish", "Close the browser tab only"],
      a: 1, fb: "On a shared or borrowed device, always sign out. Notifications and holiday requests are personal." }
  ],
  quiz: [
    { q: "What is the G&O People Hub?",
      o: ["G&O’s internal system for people, holiday and onboarding, with learning to come in a later release", "A public website for customers", "The payroll system that issues payslips", "A social network for colleagues"], a: 0 },
    { q: "Who approves your holiday request?",
      o: ["Any manager on site", "HR only", "The person you report to, which is the name on your record", "The System Administrator"], a: 2 },
    { q: "You’ve forgotten your password. What should you do?",
      o: ["Use a colleague’s login", "Ask HR to reset it, then set a new password after signing in", "Use a password from another workplace", "Create a second account"], a: 1 },
    { q: "How long must your new People Hub password be?",
      o: ["At least 4 characters", "At least 6 characters", "At least 10 characters", "There is no minimum"], a: 2 },
    { q: "Where do you get your payslip?",
      o: ["My documents in People Hub", "The Home page hero strip", "From HR or payroll. Payslips are not in People Hub", "The Learning tile"], a: 2 },
    { q: "You want to cancel holiday that has already been approved. What happens?",
      o: ["It disappears straight away", "You ask to cancel, and the days stay booked until your manager agrees", "You can’t cancel approved holiday", "HR deletes it automatically"], a: 1 },
    { q: "A screen your colleague uses doesn’t appear in your menu. What is the most likely reason?",
      o: ["You don’t have that role, or the module is switched off", "Your browser is too old", "Your account has been deleted", "The Hub is broken"], a: 0 },
    { q: "As a line manager, what should you check before approving a holiday request?",
      o: ["Nothing. Just approve it", "The dates, the amount, the reason and the employee’s remaining balance, using the team calendar to spot clashes", "Only the employee’s job title", "Whether HR has approved it first"], a: 1 }
  ]
};
