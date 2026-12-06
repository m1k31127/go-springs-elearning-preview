/* G&O Springs — Equal Opportunities interactive player */
(function () {
  "use strict";

  var C = window.GO_CONTENT;
  var SECTIONS = [
    { id: "welcome", label: "Welcome", short: "Welcome" },
    { id: "cards", label: "Protected characteristics", short: "Protect" },
    { id: "match", label: "Match-up", short: "Match-up" },
    { id: "myths", label: "Myth vs Reality", short: "Myths" },
    { id: "scenarios", label: "Scenarios", short: "Scenarios" },
    { id: "speak", label: "Speaking up", short: "Speak up" },
    { id: "quiz", label: "Assessment", short: "Quiz" }
  ];

  var state = {
    section: "welcome",
    completed: {},
    poll: [],
    flipped: {},
    match: { selected: null, locked: {}, score: 0, streak: 0, attempts: 0, firstTry: {}, feedback: null, orderM: null, orderT: null },
    myths: { index: 0, answers: {} },
    scenarios: { index: 0, answers: {} },
    speakAck: false,
    quiz: { index: 0, answers: {}, submitted: false, review: null, shuffleMap: {}, passed: false, score: 0, pct: 0, retakes: 0, passedAt: null },
    startedAt: Date.now()
  };

  var saveTimer = null;
  var confettiTimer = null;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function icon(name) { return C.ICON[name] || C.ICON.shield; }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sectionIndex(id) {
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return i;
    return 0;
  }

  function isUnlocked(id) {
    var idx = sectionIndex(id);
    if (idx === 0) return true;
    for (var i = 0; i < idx; i++) {
      if (!state.completed[SECTIONS[i].id]) return false;
    }
    return true;
  }

  function requirementsMet(id) {
    if (id === "welcome") return state.poll.length > 0;
    if (id === "cards") return Object.keys(state.flipped).length >= C.characteristics.length;
    if (id === "match") return Object.keys(state.match.locked).length >= C.moments.length;
    if (id === "myths") return Object.keys(state.myths.answers).length >= C.myths.length;
    if (id === "scenarios") return Object.keys(state.scenarios.answers).length >= C.scenarios.length;
    if (id === "speak") return !!state.speakAck;
    if (id === "quiz") return !!state.quiz.passed;
    return false;
  }

  function markCompleteIfReady(id) {
    if (requirementsMet(id)) state.completed[id] = true;
    persist();
    paintChrome();
  }

  function progressPct() {
    var n = 0;
    for (var i = 0; i < SECTIONS.length; i++) if (state.completed[SECTIONS[i].id]) n++;
    return Math.round((n / SECTIONS.length) * 100);
  }

  /* —— Persistence —— */
  function serialise() {
    return JSON.stringify({
      v: 1,
      section: state.section,
      completed: state.completed,
      poll: state.poll,
      flipped: state.flipped,
      match: {
        locked: state.match.locked,
        score: state.match.score,
        streak: state.match.streak,
        attempts: state.match.attempts,
        firstTry: state.match.firstTry
      },
      myths: state.myths,
      scenarios: state.scenarios,
      speakAck: state.speakAck,
      quiz: {
        passed: state.quiz.passed,
        score: state.quiz.score,
        pct: state.quiz.pct,
        retakes: state.quiz.retakes,
        passedAt: state.quiz.passedAt,
        submitted: !!state.quiz.submitted,
        answers: state.quiz.answers || {}
      }
    });
  }

  function restore(raw) {
    if (!raw) return;
    try {
      var d = JSON.parse(raw);
      if (!d || d.v !== 1) return;
      state.section = d.section || "welcome";
      state.completed = d.completed || {};
      state.poll = d.poll || [];
      state.flipped = d.flipped || {};
      if (d.match) {
        state.match.locked = d.match.locked || {};
        state.match.score = d.match.score || 0;
        state.match.streak = d.match.streak || 0;
        state.match.attempts = d.match.attempts || 0;
        state.match.firstTry = d.match.firstTry || {};
      }
      if (d.myths) state.myths = d.myths;
      if (d.scenarios) state.scenarios = d.scenarios;
      state.speakAck = !!d.speakAck;
      if (d.quiz) {
        state.quiz.passed = !!d.quiz.passed;
        state.quiz.score = d.quiz.score || 0;
        state.quiz.pct = d.quiz.pct || 0;
        state.quiz.retakes = d.quiz.retakes || 0;
        state.quiz.passedAt = d.quiz.passedAt || null;
        state.quiz.submitted = !!d.quiz.submitted;
        state.quiz.answers = d.quiz.answers || {};
      }
      if (state.section === "quiz" && !isUnlocked("quiz") && !state.quiz.passed) {
        state.section = firstIncomplete();
      }
    } catch (e) {}
  }

  function firstIncomplete() {
    for (var i = 0; i < SECTIONS.length; i++) {
      if (!state.completed[SECTIONS[i].id]) return SECTIONS[i].id;
    }
    return "quiz";
  }

  function writeSuspend() {
    var payload = serialise();
    if (payload.length > 4000) {
      var slim = JSON.parse(payload);
      payload = JSON.stringify(slim);
    }
    window.GOScorm.setValue("cmi.suspend_data", payload);
    window.GOScorm.setValue("cmi.core.lesson_location", state.section);
    if (!state.quiz.passed && !state.quiz.submitted) {
      var st = window.GOScorm.getValue("cmi.core.lesson_status");
      if (st !== "passed" && st !== "failed") {
        window.GOScorm.setValue("cmi.core.lesson_status", "incomplete");
      }
    }
    window.GOScorm.commit();
  }

  function persist(immediate) {
    if (immediate) {
      if (saveTimer) clearTimeout(saveTimer);
      writeSuspend();
      return;
    }
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(writeSuspend, 80);
  }

  /* —— Chrome —— */
  function paintChrome() {
    var fill = $("#progressFill");
    if (fill) fill.style.width = progressPct() + "%";
    var nav = $("#stepNav");
    if (nav) {
      nav.innerHTML = SECTIONS.map(function (s, i) {
        var unlocked = isUnlocked(s.id);
        var done = !!state.completed[s.id];
        var active = state.section === s.id;
        var cls = "step-pill";
        if (active) cls += " is-active";
        if (done) cls += " is-done";
        if (!unlocked) cls += " is-locked";
        return '<button type="button" class="' + cls + '" data-go="' + s.id + '" ' + (unlocked ? "" : "disabled") + ' aria-current="' + (active ? "page" : "false") + '"><span class="num">' + (done && !active ? "✓" : (i + 1)) + "</span>" + escapeHtml(s.short) + "</button>";
      }).join("");
    }
    paintDock();
  }

  function paintDock() {
    var back = $("#btnBack");
    var next = $("#btnNext");
    var note = $("#dockNote");
    var idx = sectionIndex(state.section);
    back.disabled = idx === 0;
    var label = "Continue";
    var enabled = true;
    var hint = "";
    if (state.section === "quiz") {
      if (state.quiz.passed) {
        label = "Save & Exit";
        enabled = true;
        hint = "Your result has been saved to the learning record.";
      } else if (state.quiz.submitted) {
        label = "Review above";
        enabled = false;
        hint = "100% is required to pass — review the feedback and retake the assessment.";
      } else {
        var answered = Object.keys(state.quiz.answers).length;
        label = answered === C.questions.length ? "Submit assessment" : "Answer all 10 to submit";
        enabled = answered === C.questions.length;
        hint = answered + " of 10 answered";
      }
    } else if (!requirementsMet(state.section)) {
      enabled = false;
      var need = {
        welcome: "Choose at least one option in the pulse check to continue.",
        cards: "Explore all 9 protected characteristics to continue.",
        match: "Match all 5 workplace moments to continue.",
        myths: "Complete all 5 Myth vs Reality cards to continue.",
        scenarios: "Choose a response in all 3 scenarios to continue.",
        speak: "Confirm you understand how to raise a concern to continue."
      };
      hint = need[state.section] || "Complete this section to continue.";
      label = "Complete this section";
    } else {
      label = idx === SECTIONS.length - 2 ? "Start the assessment" : "Continue";
    }
    next.textContent = label;
    next.disabled = !enabled;
    next.dataset.action = (state.section === "quiz" && state.quiz.passed) ? "exit" : (state.section === "quiz" && !state.quiz.submitted ? "submit" : "next");
    note.textContent = hint;
  }

  /* —— Navigation —— */
  function go(id) {
    if (!isUnlocked(id) && !(id === "quiz" && state.quiz.passed)) return;
    state.section = id;
    if (id === "quiz" && !state.quiz.submitted && !state.quiz.shuffleMap._ready) ensureQuizShuffle();
    persist();
    render();
    window.scrollTo(0, 0);
  }

  function goNext() {
    var action = $("#btnNext").dataset.action;
    if (action === "exit") { exitModule(); return; }
    if (action === "submit") { submitQuiz(); return; }
    markCompleteIfReady(state.section);
    var idx = sectionIndex(state.section);
    if (idx < SECTIONS.length - 1 && isUnlocked(SECTIONS[idx + 1].id)) go(SECTIONS[idx + 1].id);
    else render();
  }

  function goBack() {
    var idx = sectionIndex(state.section);
    if (idx > 0) go(SECTIONS[idx - 1].id);
  }

  /* —— Screens —— */
  function render() {
    paintChrome();
    var root = $("#stage");
    var id = state.section;
    if (id === "welcome") root.innerHTML = viewWelcome();
    else if (id === "cards") root.innerHTML = viewCards();
    else if (id === "match") root.innerHTML = viewMatch();
    else if (id === "myths") root.innerHTML = viewMyths();
    else if (id === "scenarios") root.innerHTML = viewScenarios();
    else if (id === "speak") root.innerHTML = viewSpeak();
    else if (id === "quiz") root.innerHTML = viewQuiz();
    bindScreen();
    paintDock();
  }

  function viewWelcome() {
    var goals = C.goals.map(function (g) {
      return '<div class="goal-card"><div class="ic">' + icon(g.ic) + "</div><strong>" + escapeHtml(g.title) + "</strong><span>" + escapeHtml(g.text) + "</span></div>";
    }).join("");
    var opts = C.pollOptions.map(function (o) {
      var on = state.poll.indexOf(o.id) !== -1;
      return '<button type="button" class="poll-opt' + (on ? " is-on" : "") + '" data-poll="' + o.id + '"><span class="box">' + (on ? icon("check") : "") + "</span><span>" + escapeHtml(o.label) + "</span></button>";
    }).join("");
    var reveal = state.poll.length ? '<div class="poll-reveal"><p><strong>A fair workplace at G&amp;O.</strong> ' + escapeHtml(C.pollReveal) + "</p></div>" : "";
    return '<div class="screen" data-screen="welcome">' +
      '<section class="hero">' +
        '<p class="kicker">G&amp;O Springs · Colleague learning</p>' +
        "<h1 class=\"display\">Equal Opportunities in the Workplace</h1>" +
        '<p class="lead">' + escapeHtml(C.welcomeLead) + "</p>" +
        '<div class="hero-goals">' + goals + "</div>" +
      "</section>" +
      '<div class="panel">' +
        "<p>" + escapeHtml(C.welcomeBody) + "</p>" +
        '<div class="panel-head" style="margin-top:18px"><h3>' + escapeHtml(C.pollQ) + "</h3></div>" +
        '<p class="hint">' + escapeHtml(C.pollHint) + "</p>" +
        '<div class="poll-grid">' + opts + "</div>" +
        reveal +
      "</div></div>";
  }

  function viewCards() {
    var n = Object.keys(state.flipped).length;
    var cards = C.characteristics.map(function (c) {
      var flipped = !!state.flipped[c.id];
      return '<button type="button" class="flip' + (flipped ? " is-flipped" : "") + '" data-flip="' + c.id + '" aria-pressed="' + flipped + '" aria-label="' + escapeHtml(c.name) + '">' +
        '<div class="flip-inner">' +
          '<div class="flip-face flip-front"><div class="icon-badge">' + icon(c.icon) + "</div><h3>" + escapeHtml(c.name) + '</h3><div class="flip-cta">' + (flipped ? "Explored · tap to flip back" : "Tap to flip") + "</div></div>" +
          '<div class="flip-face flip-back"><div class="tag">Workplace example</div><h3>' + escapeHtml(c.name) + "</h3><p>" + escapeHtml(c.example) + "</p></div>" +
        "</div></button>";
    }).join("");
    return '<div class="screen" data-screen="cards">' +
      '<p class="kicker">Section 2 of 7</p>' +
      "<h2>The 9 protected characteristics</h2>" +
      '<p class="lead">' + escapeHtml(C.characteristicsIntro) + "</p>" +
      '<div class="panel-head"><span class="explore-status"><em>' + n + "</em> of " + C.characteristics.length + " explored</span></div>" +
      '<div class="flip-grid">' + cards + "</div></div>";
  }

  function ensureMatchOrder() {
    if (!state.match.orderM) state.match.orderM = shuffle(C.moments.map(function (m) { return m.id; }));
    if (!state.match.orderT) state.match.orderT = shuffle(C.types.map(function (t) { return t.id; }));
  }

  function viewMatch() {
    ensureMatchOrder();
    var momentsById = {};
    C.moments.forEach(function (m) { momentsById[m.id] = m; });
    var typesById = {};
    C.types.forEach(function (t) { typesById[t.id] = t; });
    var moments = state.match.orderM.map(function (id) {
      var m = momentsById[id];
      var locked = !!state.match.locked[m.id];
      var sel = state.match.selected && state.match.selected.kind === "m" && state.match.selected.id === m.id;
      var cls = "moment" + (locked ? " is-locked" : "") + (sel ? " is-sel" : "");
      return '<button type="button" class="' + cls + '" data-moment="' + m.id + '" ' + (locked ? "disabled" : "") + ">" + escapeHtml(m.text) + "</button>";
    }).join("");
    var types = state.match.orderT.map(function (id) {
      var t = typesById[id];
      var used = Object.keys(state.match.locked).some(function (mid) { return state.match.locked[mid] === t.id; });
      var sel = state.match.selected && state.match.selected.kind === "t" && state.match.selected.id === t.id;
      var cls = "type-card" + (used ? " is-locked" : "") + (sel ? " is-sel" : "");
      return '<button type="button" class="' + cls + '" data-type="' + t.id + '" ' + (used ? "disabled" : "") + '><span class="dot"></span>' + escapeHtml(t.name) + "</button>";
    }).join("");
    var fb = "";
    if (state.match.feedback) {
      var f = state.match.feedback;
      fb = '<div class="match-feedback ' + (f.good ? "is-good" : "is-bad") + '"><strong>' + escapeHtml(f.title) + "</strong><p>" + escapeHtml(f.text) + "</p></div>";
    }
    var done = Object.keys(state.match.locked).length >= C.moments.length;
    return '<div class="screen" data-screen="match">' +
      '<p class="kicker">Section 3 of 7 · Mini-game</p>' +
      "<h2>Know the types — match-up</h2>" +
      '<p class="lead">' + escapeHtml(C.typesIntro) + "</p>" +
      '<div class="match-hud">' +
        '<div class="hud-chip">Score <strong>' + state.match.score + "</strong></div>" +
        '<div class="hud-chip">Streak <strong>' + state.match.streak + "</strong></div>" +
        '<div class="hud-chip">Matched <strong>' + Object.keys(state.match.locked).length + " / " + C.moments.length + "</strong></div>" +
      "</div>" +
      '<div class="match-board">' +
        '<div><p class="col-label">Workplace moments</p>' + moments + "</div>" +
        '<div><p class="col-label">The type</p>' + types + "</div>" +
      "</div>" + fb +
      (done ? '<div class="match-feedback is-good" style="margin-top:14px"><strong>All five matched.</strong><p>You can continue when you are ready. Remember: impact matters more than intent, and a fair rule still needs a reasonable adjustment if it disadvantages a disabled colleague.</p></div>' : "") +
      "</div>";
  }

  function viewMyths() {
    var i = state.myths.index;
    var m = C.myths[i];
    var answered = state.myths.answers[m.id];
    var dots = C.myths.map(function (item, idx) {
      var cls = "myth-dot";
      if (state.myths.answers[item.id]) cls += " is-done";
      if (idx === i) cls += " is-now";
      return '<span class="' + cls + '"></span>';
    }).join("");
    var reveal = "";
    if (answered) {
      var ok = answered === m.answer;
      reveal = '<div class="myth-reveal ' + (ok ? "is-yes" : "is-no") + '"><div class="verdict">' + (ok ? "Correct — " : "Not quite — ") + escapeHtml(m.verdict) + "</div><p>" + escapeHtml(m.why) + "</p></div>" +
        (i < C.myths.length - 1 ? '<div style="margin-top:14px"><button type="button" class="btn btn-primary" id="mythNext">Next statement</button></div>' : '<div class="match-feedback is-good" style="margin-top:14px"><strong>Challenge complete.</strong><p>You have worked through all five statements. Continue when you are ready.</p></div>');
    }
    return '<div class="screen" data-screen="myths">' +
      '<p class="kicker">Section 4 of 7 · Quick-fire</p>' +
      "<h2>Myth vs Reality</h2>" +
      '<p class="lead">' + escapeHtml(C.mythsIntro) + "</p>" +
      '<div class="myth-progress">' + dots + "</div>" +
      '<p class="hint">Statement ' + (i + 1) + " of " + C.myths.length + "</p>" +
      '<div class="myth-card">' +
        '<p class="quote">' + escapeHtml(m.quote) + "</p>" +
        '<div class="myth-actions">' +
          '<button type="button" class="btn-myth" data-myth="myth" ' + (answered ? "disabled" : "") + ">Myth</button>" +
          '<button type="button" class="btn-real" data-myth="reality" ' + (answered ? "disabled" : "") + ">Reality</button>" +
        "</div>" + reveal +
      "</div></div>";
  }

  function viewScenarios() {
    var i = state.scenarios.index;
    var s = C.scenarios[i];
    var picked = state.scenarios.answers[s.id];
    var letters = ["A", "B", "C"];
    var choices = s.choices.map(function (ch, n) {
      var cls = "choice";
      if (picked === ch.id) cls += " is-picked is-" + ch.quality;
      return '<button type="button" class="' + cls + '" data-choice="' + ch.id + '" ' + (picked ? "disabled" : "") + '><span class="letter">' + letters[n] + "</span><span>" + escapeHtml(ch.label) + "</span></button>";
    }).join("");
    var fb = "";
    if (picked) {
      var ch = s.choices.filter(function (c) { return c.id === picked; })[0];
      var qlabel = ch.quality === "best" ? "Strong choice" : ch.quality === "ok" ? "Part way there" : "Not the best path";
      fb = '<div class="scene-fb ' + (ch.quality === "best" ? "best" : ch.quality === "ok" ? "ok" : "poor") + '"><p><strong>' + qlabel + ".</strong> " + escapeHtml(ch.feedback) + "</p></div>";
      if (i < C.scenarios.length - 1) {
        fb += '<div style="margin-top:14px"><button type="button" class="btn btn-primary" id="sceneNext">Next scenario</button></div>';
      } else {
        fb += '<div class="match-feedback is-good" style="margin-top:14px"><strong>All three scenarios complete.</strong><p>Continue to see how to speak up, and what happens next.</p></div>';
      }
    }
    return '<div class="screen" data-screen="scenarios">' +
      '<p class="kicker">Section 5 of 7 · What would you do?</p>' +
      "<h2>" + escapeHtml(s.title) + "</h2>" +
      '<p class="lead">' + escapeHtml(C.scenariosIntro) + "</p>" +
      '<div class="panel scene-card">' +
        '<div class="scene-banner"><span class="where">' + escapeHtml(s.where) + "</span><span>Scenario " + (i + 1) + " of " + C.scenarios.length + "</span></div>" +
        '<div class="scene-body"><p class="story">' + escapeHtml(s.story) + "</p>" + choices + fb + "</div>" +
      "</div></div>";
  }

  function viewSpeak() {
    var informal = C.informalSteps.map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("");
    var formal = C.formalSteps.map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("");
    var roles = C.roles.map(function (r) {
      return '<div class="route"><h3>' + escapeHtml(r.title) + "</h3><ul>" + r.items.map(function (i) { return "<li>" + escapeHtml(i) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    var ext = C.external.map(function (e) { return "<li>" + escapeHtml(e) + "</li>"; }).join("");
    return '<div class="screen" data-screen="speak">' +
      '<p class="kicker">Section 6 of 7</p>' +
      "<h2>Speaking up &amp; your responsibilities</h2>" +
      '<p class="lead">' + escapeHtml(C.speakIntro) + "</p>" +
      '<div class="quote-block"><p>' + escapeHtml(C.quoteHarassment) + '</p><cite>G&amp;O Springs Colleague Handbook — Harassment, Anti-Bullying and Victimisation Policy</cite></div>' +
      '<div class="quote-block"><p>' + escapeHtml(C.quoteImpact) + "</p><cite>Same policy — impact, not intent</cite></div>" +
      '<div class="role-grid">' + roles + "</div>" +
      '<div class="route-grid" style="margin-top:14px">' +
        '<div class="route"><h3>1. Informal resolution</h3><ol>' + informal + "</ol></div>" +
        '<div class="route"><h3>2. Formal complaint</h3><ol>' + formal + "</ol></div>" +
      "</div>" +
      '<div class="panel" style="margin-top:14px"><h3>Third parties, and work beyond the factory gates</h3><p>' + escapeHtml(C.thirdParty) + "</p><p>" + escapeHtml(C.quoteScope) + "</p><p>" + escapeHtml(C.goodFaith) + "</p></div>" +
      '<div class="panel" style="margin-top:14px"><h3>Further support</h3><p class="hint">The handbook also lists these independent services if you want advice outside the company.</p><ul class="ext-list">' + ext + "</ul></div>" +
      '<button type="button" class="ack' + (state.speakAck ? " is-on" : "") + '" id="speakAck"><span class="box" style="flex:0 0 22px;width:22px;height:22px;border-radius:6px;border:1.5px solid currentColor;display:grid;place-items:center">' + (state.speakAck ? icon("check") : "") + "</span><span>" + escapeHtml(C.ackLabel) + "</span></button>" +
      '<p class="source-note">Aligned with the G&amp;O Springs Colleague Handbook — Equal Opportunities Policy and Harassment, Anti-Bullying and Victimisation Policy (latest revision ' + C.handbookRev + "), and the Equality Act 2010. Short quoted passages above are taken from the handbook and have not been altered.</p>" +
      "</div>";
  }

  function ensureQuizShuffle() {
    if (state.quiz.shuffleMap._ready) return;
    var map = {};
    C.questions.forEach(function (q) {
      map[q.id] = shuffle(q.options.map(function (o) { return o.id; }));
    });
    map._ready = true;
    state.quiz.shuffleMap = map;
  }

  function questionById(id) {
    for (var i = 0; i < C.questions.length; i++) if (C.questions[i].id === id) return C.questions[i];
    return C.questions[0];
  }

  function correctId(q) {
    for (var i = 0; i < q.options.length; i++) if (q.options[i].correct) return q.options[i].id;
    return null;
  }

  function optionById(q, id) {
    for (var i = 0; i < q.options.length; i++) if (q.options[i].id === id) return q.options[i];
    return null;
  }

  function viewQuiz() {
    if (state.quiz.submitted) return viewResults();
    ensureQuizShuffle();
    var i = state.quiz.index;
    var q = C.questions[i];
    var dots = C.questions.map(function (item, idx) {
      var cls = "q-dot";
      if (idx === i) cls += " is-now";
      else if (state.quiz.answers[item.id]) cls += " is-ans";
      return '<button type="button" class="' + cls + '" data-qjump="' + idx + '" aria-label="Question ' + (idx + 1) + '">' + (idx + 1) + "</button>";
    }).join("");
    var order = state.quiz.shuffleMap[q.id];
    var letters = ["A", "B", "C", "D"];
    var opts = order.map(function (oid, n) {
      var o = optionById(q, oid);
      var sel = state.quiz.answers[q.id] === o.id;
      return '<button type="button" class="opt' + (sel ? " is-sel" : "") + '" data-opt="' + o.id + '"><span class="letter">' + letters[n] + "</span><span>" + escapeHtml(o.text) + "</span></button>";
    }).join("");
    var type = q.type === "tf" ? "True or false" : "Multiple choice";
    return '<div class="screen" data-screen="quiz">' +
      '<p class="kicker">Section 7 of 7 · Final assessment</p>' +
      "<h2>Show what you know</h2>" +
      '<p class="lead">' + escapeHtml(C.quizIntro) + "</p>" +
      '<div class="quiz-meta"><div class="q-dots">' + dots + '</div><span class="hint">Question ' + (i + 1) + " of " + C.questions.length + ' · 100% to pass</span></div>' +
      '<div class="panel q-card"><p class="q-type">' + type + '</p><p class="q-text">' + escapeHtml(q.question) + "</p>" + opts +
        '<div class="quiz-nav">' +
          '<button type="button" class="btn btn-ghost" id="qPrev" ' + (i === 0 ? "disabled" : "") + ">Previous</button>" +
          '<button type="button" class="btn btn-dark" id="qNext" ' + (i === C.questions.length - 1 ? "disabled" : "") + ">Next question</button>" +
        "</div></div></div>";
  }

  function viewResults() {
    var passed = state.quiz.passed;
    var items = C.questions.map(function (q, idx) {
      var chosen = state.quiz.answers[q.id];
      var right = correctId(q);
      var ok = chosen === right;
      var chosenText = optionById(q, chosen) ? optionById(q, chosen).text : "Not answered";
      var rightText = optionById(q, right).text;
      return '<div class="review-item"><span class="review-flag ' + (ok ? "ok" : "no") + '">' + (ok ? "Correct" : "Not correct") + "</span>" +
        "<h3>" + (idx + 1) + ". " + escapeHtml(q.question) + "</h3>" +
        '<p class="ans">Your answer: <strong>' + escapeHtml(chosenText) + "</strong>" + (ok ? "" : " · Correct answer: <strong>" + escapeHtml(rightText) + "</strong>") + "</p>" +
        '<p class="why">' + escapeHtml(q.why) + "</p></div>";
    }).join("");
    var hero;
    if (passed) {
      hero = '<div class="result-hero pass" id="passHero">' +
        '<div class="badge-ring"><div><div class="pct">100%</div><div class="over">Passed</div></div></div>' +
        "<h2>You passed — well done.</h2>" +
        "<p>You scored 10 / 10 — 100%. You have shown a clear understanding of equal opportunities at G&amp;O Springs.</p>" +
        (state.quiz.passedAt ? '<p class="hint" style="margin-top:10px;color:#cfcfc8">Completed ' + escapeHtml(state.quiz.passedAt) + "</p>" : "") +
        '<div style="margin-top:18px"><button type="button" class="btn btn-primary btn-lg" id="btnExit">Save &amp; Exit</button></div>' +
        "</div>";
    } else {
      hero = '<div class="result-hero fail">' +
        '<div class="badge-ring"><div><div class="pct">' + state.quiz.pct + '%</div><div class="over">' + state.quiz.score + " / 10</div></div></div>" +
        "<h2>100% is required to pass</h2>" +
        "<p>You scored " + state.quiz.score + " / 10 — " + state.quiz.pct + "%. Review the feedback below and try again. You can retake the assessment as many times as you need.</p>" +
        '<div style="margin-top:18px"><button type="button" class="btn btn-primary btn-lg" id="btnRetake">Retake assessment</button></div>' +
        "</div>";
    }
    return '<div class="screen" data-screen="results">' + hero +
      "<h3 style=\"margin:8px 0 12px\">Review of every question</h3>" + items + "</div>";
  }

  /* —— Binding & interactions —— */
  function bindScreen() {
    var root = $("#stage");
    $all("[data-poll]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-poll");
        var i = state.poll.indexOf(id);
        if (i === -1) state.poll.push(id); else state.poll.splice(i, 1);
        markCompleteIfReady("welcome");
        render();
      });
    });
    $all("[data-flip]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-flip");
        state.flipped[id] = true;
        btn.classList.toggle("is-flipped");
        markCompleteIfReady("cards");
        var n = Object.keys(state.flipped).length;
        var status = root.querySelector(".explore-status");
        if (status) status.innerHTML = "<em>" + n + "</em> of " + C.characteristics.length + " explored";
        var cta = btn.querySelector(".flip-cta");
        if (cta && state.flipped[id]) cta.textContent = "Explored · tap to flip back";
      });
    });
    $all("[data-moment]", root).forEach(function (btn) {
      btn.addEventListener("click", function () { selectMatch("m", btn.getAttribute("data-moment")); });
    });
    $all("[data-type]", root).forEach(function (btn) {
      btn.addEventListener("click", function () { selectMatch("t", btn.getAttribute("data-type")); });
    });
    $all("[data-myth]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var m = C.myths[state.myths.index];
        if (state.myths.answers[m.id]) return;
        state.myths.answers[m.id] = btn.getAttribute("data-myth");
        markCompleteIfReady("myths");
        render();
      });
    });
    var mythNext = $("#mythNext", root);
    if (mythNext) mythNext.addEventListener("click", function () {
      if (state.myths.index < C.myths.length - 1) { state.myths.index += 1; render(); }
    });
    $all("[data-choice]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var s = C.scenarios[state.scenarios.index];
        if (state.scenarios.answers[s.id]) return;
        state.scenarios.answers[s.id] = btn.getAttribute("data-choice");
        markCompleteIfReady("scenarios");
        render();
      });
    });
    var sceneNext = $("#sceneNext", root);
    if (sceneNext) sceneNext.addEventListener("click", function () {
      if (state.scenarios.index < C.scenarios.length - 1) { state.scenarios.index += 1; render(); }
    });
    var ack = $("#speakAck", root);
    if (ack) ack.addEventListener("click", function () {
      state.speakAck = !state.speakAck;
      markCompleteIfReady("speak");
      if (!state.speakAck) { state.completed.speak = false; persist(); }
      render();
    });
    $all("[data-opt]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var q = C.questions[state.quiz.index];
        state.quiz.answers[q.id] = btn.getAttribute("data-opt");
        persist();
        render();
      });
    });
    $all("[data-qjump]", root).forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.quiz.index = parseInt(btn.getAttribute("data-qjump"), 10);
        render();
      });
    });
    var qp = $("#qPrev", root); var qn = $("#qNext", root);
    if (qp) qp.addEventListener("click", function () { if (state.quiz.index > 0) { state.quiz.index -= 1; render(); } });
    if (qn) qn.addEventListener("click", function () { if (state.quiz.index < C.questions.length - 1) { state.quiz.index += 1; render(); } });
    var retake = $("#btnRetake", root);
    if (retake) retake.addEventListener("click", retakeQuiz);
    var ex = $("#btnExit", root);
    if (ex) ex.addEventListener("click", exitModule);
    if (passedJustNow) {
      passedJustNow = false;
      burstConfetti();
    }
  }

  function selectMatch(kind, id) {
    if (kind === "m" && state.match.locked[id]) return;
    if (kind === "t") {
      var used = Object.keys(state.match.locked).some(function (mid) { return state.match.locked[mid] === id; });
      if (used) return;
    }
    if (!state.match.selected || state.match.selected.kind === kind) {
      state.match.selected = { kind: kind, id: id };
      render();
      return;
    }
    var mid = kind === "m" ? id : state.match.selected.id;
    var tid = kind === "t" ? id : state.match.selected.id;
    if (state.match.selected.kind === "m") { mid = state.match.selected.id; tid = id; }
    var moment = C.moments.filter(function (m) { return m.id === mid; })[0];
    var typ = C.types.filter(function (t) { return t.id === tid; })[0];
    state.match.attempts += 1;
    state.match.selected = null;
    if (moment.type === tid) {
      state.match.locked[mid] = tid;
      if (!state.match.firstTry[mid]) {
        state.match.score += 1;
        state.match.streak += 1;
        state.match.firstTry[mid] = "correct";
      } else {
        state.match.firstTry[mid] = "correct-later";
      }
      state.match.feedback = { good: true, title: "That's a match — " + typ.name + ".", text: typ.explain };
    } else {
      state.match.streak = 0;
      if (!state.match.firstTry[mid]) state.match.firstTry[mid] = "miss";
      state.match.feedback = { good: false, title: "Not that pair.", text: "Have another look. " + typ.short + " The moment you picked is a better fit for a different type — try again." };
    }
    markCompleteIfReady("match");
    render();
  }

  function formatStamp() {
    var d = new Date();
    var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    var hh = d.getHours(); var mm = d.getMinutes();
    var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
    return pad(hh) + ":" + pad(mm) + " " + "Europe/London" + " · " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
  }

  var passedJustNow = false;

  function submitQuiz() {
    if (Object.keys(state.quiz.answers).length < C.questions.length) return;
    var score = 0;
    C.questions.forEach(function (q) {
      if (state.quiz.answers[q.id] === correctId(q)) score += 1;
    });
    var pct = Math.round((score / C.questions.length) * 100);
    state.quiz.score = score;
    state.quiz.pct = pct;
    state.quiz.submitted = true;
    var passed = score === C.questions.length;
    state.quiz.passed = passed;
    window.GOScorm.setValue("cmi.core.score.min", "0");
    window.GOScorm.setValue("cmi.core.score.max", "100");
    window.GOScorm.setValue("cmi.core.score.raw", String(pct));
    if (passed) {
      state.quiz.passedAt = formatStamp();
      state.completed.quiz = true;
      window.GOScorm.setValue("cmi.core.lesson_status", "passed");
      passedJustNow = true;
    } else {
      state.completed.quiz = false;
      window.GOScorm.setValue("cmi.core.lesson_status", "failed");
    }
    persist(true);
    render();
  }

  function retakeQuiz() {
    state.quiz.index = 0;
    state.quiz.answers = {};
    state.quiz.submitted = false;
    state.quiz.passed = false;
    state.quiz.score = 0;
    state.quiz.pct = 0;
    state.quiz.shuffleMap = {};
    state.quiz.retakes += 1;
    state.completed.quiz = false;
    ensureQuizShuffle();
    persist();
    render();
  }

  function burstConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var layer = document.createElement("div");
    layer.className = "confetti-layer";
    document.body.appendChild(layer);
    var colours = ["#C60231", "#1D1D1B", "#B2B2B2", "#FFFFFF", "#9E0227"];
    for (var i = 0; i < 80; i++) {
      var bit = document.createElement("span");
      bit.className = "confetti-bit";
      bit.style.left = Math.random() * 100 + "%";
      bit.style.background = colours[i % colours.length];
      bit.style.animationDelay = (Math.random() * 0.8) + "s";
      bit.style.animationDuration = (2 + Math.random() * 1.4) + "s";
      bit.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      bit.style.width = (6 + Math.random() * 6) + "px";
      bit.style.height = (10 + Math.random() * 10) + "px";
      layer.appendChild(bit);
    }
    if (confettiTimer) clearTimeout(confettiTimer);
    confettiTimer = setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 3800);
  }

  function exitModule() {
    if (state.quiz.passed) {
      window.GOScorm.setValue("cmi.core.score.raw", "100");
      window.GOScorm.setValue("cmi.core.lesson_status", "passed");
    }
    window.GOScorm.setValue("cmi.core.exit", "logout");
    window.GOScorm.commit();
    window.GOScorm.finish();
    var stage = $("#stage");
    stage.innerHTML = '<div class="screen gate panel"><h2>You can close this window.</h2><p>Your progress has been saved' + (state.quiz.passed ? " and your pass has been recorded" : "") + ". If this module was opened from your learning system, you can return there now.</p></div>";
    $("#btnNext").disabled = true;
    $("#btnBack").disabled = true;
    $("#dockNote").textContent = "Session finished.";
  }

  /* —— Events —— */
  function bindChrome() {
    $("#stepNav").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-go]");
      if (!btn || btn.disabled) return;
      go(btn.getAttribute("data-go"));
    });
    $("#btnBack").addEventListener("click", goBack);
    $("#btnNext").addEventListener("click", goNext);
    window.addEventListener("beforeunload", function () {
      window.GOScorm.setValue("cmi.core.exit", "suspend");
      persist();
      window.GOScorm.commit();
    });
  }

  function boot() {
    window.GOScorm.initialize();
    restore(window.GOScorm.getValue("cmi.suspend_data"));
    var loc = window.GOScorm.getValue("cmi.core.lesson_location");
    if (loc && isUnlocked(loc)) state.section = loc;
    if (window.GOScorm.getValue("cmi.core.lesson_status") === "passed") {
      state.quiz.passed = true;
      state.completed.quiz = true;
    }
    bindChrome();
    render();
  }

  window.__GO_EO__ = {
    getState: function () { return state; },
    go: go,
    submitQuiz: submitQuiz,
    retakeQuiz: retakeQuiz,
    setAnswer: function (qid, oid) { state.quiz.answers[qid] = oid; },
    content: C
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
