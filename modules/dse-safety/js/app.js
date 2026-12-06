/* G&O Springs — DSE Safety interactive player */
(function () {
  "use strict";
  var C = window.GO, S = window.GOScenes, SC = window.GOScorm;
  var SECTIONS = C.SECTIONS;

  var state = {
    section: "welcome", completed: {},
    users: {}, trig: {}, spot: {}, found: {}, misses: 0,
    flip: {}, brk: null, eyeDone: false, myth: {}, scen: {}, self: {}, train: {}, sort: {}, desk: {}, plan: {}, match: {},
    quiz: { passed: false, pct: 0, tries: 0 }
  };
  var ui = { mSel: null, mBad: null, hs: null, hsMsg: null, hazMsg: null, q: null, scenPick: {}, timer: null };
  var order = {};   // shuffled option orders (not persisted)

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function ic(n) { return C.ICON[n] || C.ICON.shield; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function idx(id) { for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return i; return 0; }
  function count(o) { return Object.keys(o).length; }
  function shuffled(key, n) { if (!order[key]) { var a = []; for (var i = 0; i < n; i++) a.push(i); order[key] = shuffle(a); } return order[key]; }

  /* ---------- requirements ---------- */
  var HS = C.hotspots, HZ = C.hazards;
  function met(id) {
    switch (id) {
      case "welcome": return count(state.self) >= 1;
      case "users": return count(state.users) >= C.userCases.length && count(state.trig) >= C.triggers.length && count(state.train) >= C.trainingTiles.length;
      case "setup": return count(state.spot) >= HS.length;
      case "hazards": return count(state.found) >= HZ.length;
      case "screen": return count(state.flip) >= C.screenCards.length + C.inputCards.length;
      case "laptop": return count(state.sort) >= C.laptopItems.length;
      case "mydesk": return count(state.desk) >= C.deskCheck.length;
      case "recap": return count(state.match) >= C.recap.length;
      case "breaks": return !!state.brk && state.eyeDone && count(state.myth) >= C.eyeMyths.length && planDone();
      case "report": return count(state.scen) >= C.scenarios.length;
      case "quiz": return !!state.quiz.passed;
    }
    return false;
  }
  function unlocked(id) { for (var i = 0; i < idx(id); i++) if (!state.completed[SECTIONS[i].id]) return false; return true; }
  function need(id) {
    switch (id) {
      case "welcome": return "Choose at least one option (or 'None of these') to begin";
      case "users": return "Answer all 4 cases, reveal 4 triggers and 6 training topics";
      case "laptop": return "Sort all " + C.laptopItems.length + " statements (" + count(state.sort) + "/" + C.laptopItems.length + ")";
      case "mydesk": return "Answer all " + C.deskCheck.length + " questions about your desk (" + count(state.desk) + "/" + C.deskCheck.length + ")";
      case "recap": return "Match all " + C.recap.length + " pairs (" + count(state.match) + "/" + C.recap.length + ")";
      case "setup": return "Set up all " + HS.length + " hotspots (" + count(state.spot) + "/" + HS.length + ")";
      case "hazards": return "Spot all " + HZ.length + " hazards (" + count(state.found) + "/" + HZ.length + ")";
      case "screen": return "Reveal every tip card (" + count(state.flip) + "/" + (C.screenCards.length + C.inputCards.length) + ")";
      case "laptop": return count(state.sort) >= C.laptopItems.length;
      case "mydesk": return count(state.desk) >= C.deskCheck.length;
      case "recap": return count(state.match) >= C.recap.length;
      case "breaks": return "Pick a break pattern, plan your morning, try the screen break and answer the 3 statements";
      case "report": return "Work through all " + C.scenarios.length + " scenarios (" + count(state.scen) + "/" + C.scenarios.length + ")";
      case "quiz": return "Score 100% to finish";
    }
    return "";
  }
  function pctDone() {
    var d = 0; SECTIONS.forEach(function (s) { if (state.completed[s.id]) d++; });
    return Math.round(d / SECTIONS.length * 100);
  }

  /* ---------- persistence ---------- */
  function persist(commit) {
    try {
      var pl = JSON.stringify({ s: state.section, c: state.completed, u: state.users, t: state.trig, sp: state.spot, f: state.found, fl: state.flip, b: state.brk, e: state.eyeDone, m: state.myth, sc: state.scen, se: state.self, tr: state.train, so: state.sort, dk: state.desk, pl: state.plan, mt: state.match, q: state.quiz });
      SC.setValue("cmi.suspend_data", pl);
      SC.setValue("cmi.core.lesson_location", state.section);
      var st = SC.getValue("cmi.core.lesson_status");
      if (st !== "passed") SC.setValue("cmi.core.lesson_status", state.quiz.passed ? "passed" : (st === "failed" ? "failed" : "incomplete"));
      if (commit) SC.commit();
    } catch (e) {}
  }
  function restore() {
    try {
      var raw = SC.getValue("cmi.suspend_data"); if (!raw) return;
      var o = JSON.parse(raw);
      state.section = o.s || "welcome"; state.completed = o.c || {}; state.users = o.u || {}; state.trig = o.t || {};
      state.spot = o.sp || {}; state.found = o.f || {}; state.flip = o.fl || {}; state.brk = o.b || null; state.eyeDone = !!o.e;
      state.myth = o.m || {}; state.scen = o.sc || {}; state.self = o.se || {}; state.train = o.tr || {}; state.sort = o.so || {}; state.desk = o.dk || {}; state.plan = o.pl || {}; state.match = o.mt || {}; state.quiz = o.q || state.quiz;
      if (!unlocked(state.section)) state.section = "welcome";
    } catch (e) {}
  }
  function complete(id) { if (met(id) && !state.completed[id]) { state.completed[id] = true; persist(true); } }

  /* ---------- shell ---------- */
  function renderNav() {
    var h = "";
    SECTIONS.forEach(function (s, i) {
      var cls = "step-pill" + (s.id === state.section ? " is-active" : "") + (state.completed[s.id] ? " is-done" : "") + (!unlocked(s.id) ? " is-locked" : "");
      h += '<button type="button" class="' + cls + '" data-go="' + s.id + '"' + (!unlocked(s.id) ? " disabled" : "") + '><span class="num">' + (state.completed[s.id] ? "✓" : i + 1) + '</span>' + esc(s.short) + '</button>';
    });
    $("#stepNav").innerHTML = h;
    $("#progressFill").style.width = pctDone() + "%";
    var ap = $(".step-pill.is-active"); if (ap && ap.scrollIntoView) { try { ap.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {} }
  }
  function renderDock() {
    var i = idx(state.section), last = i === SECTIONS.length - 1;
    var ok = !!state.completed[state.section] || met(state.section);
    $("#btnBack").style.visibility = i === 0 ? "hidden" : "visible";
    var nx = $("#btnNext");
    nx.style.display = last ? "none" : "";
    nx.disabled = !ok;
    nx.textContent = i === 0 ? "Let's start" : "Continue";
    $("#dockNote").textContent = ok ? (last ? "" : "Section complete — well done") : need(state.section);
    $("#dockNote").className = "lock-note" + (ok ? " ok" : "");
  }
  function go(id) {
    if (!unlocked(id)) return;
    state.section = id; ui.anim = true; persist(true); render(); window.scrollTo(0, 0);
  }
  function render() {
    var id = state.section;
    var fn = { welcome: vWelcome, users: vUsers, setup: vSetup, hazards: vHazards, screen: vScreen, laptop: vLaptop, mydesk: vMyDesk, breaks: vBreaks, report: vReport, recap: vRecap, quiz: vQuiz }[id];
    $("#stage").innerHTML = '<div class="screen' + (ui.anim ? " enter" : "") + '">' + fn() + '</div>'; ui.anim = false;
    bind(id);
    renderNav(); renderDock();
  }
  function refresh() { render(); }
  function soft(id) { // update dock + nav without wiping the stage
    complete(id); renderNav(); renderDock();
  }

  /* ---------- views ---------- */
  function vWelcome() {
    var devs = ["PCs", "Laptops", "Tablets", "Smartphones", "Touch screens"];
    return '<section class="hero hero-photo"><div class="hero-img" style="background-image:url(assets/img/design.jpg)"></div>' +
      '<div class="hero-copy"><p class="kicker">Health & safety · Colleague learning</p><h1 class="display">Display Screen Equipment (DSE) safety</h1>' +
      '<p class="lead">Set up your workstation so it works for you. About 20–25 minutes, based on HSE guidance, finishing with a quiz.</p></div></section>' +
      '<div class="hero-goals goals3">' +
      goal("clipboard", "Know the basics", "Who is a DSE user and when an assessment is needed.") +
      goal("chair", "Set up & spot hazards", "Adjust a workstation, then find what's wrong in one that isn't.") +
      goal("shield", "Look after yourself", "Breaks, eye tests and speaking up early about discomfort.") + '</div>' +
      '<div class="panel"><h3>What is DSE?</h3><p>Devices with a screen — ' + devs.map(function (d) { return '<span class="chip">' + d + '</span>'; }).join(" ") + '</p>' +
      '<h3 style="margin-top:14px">Why it matters</h3><p>Poor set-up or poorly designed workstations can lead to pain in the <strong>neck, shoulders, back, arms, wrists and hands</strong> as well as <strong>fatigue and eye strain</strong>. The cause isn\'t always obvious.</p>' +
      '<p class="source-note">Based on HSE guidance — Health and Safety (Display Screen Equipment) Regulations 1992, hse.gov.uk/msd/dse and leaflet INDG36.</p></div>' + welcomeExtra();
  }
  function welcomeExtra() {
    var h = '<div class="panel"><div class="panel-head"><h3>Where are you starting from?</h3></div><p class="hint">Tap anything that applies to you at work. We\'ll point you to where it\'s covered.</p><div class="chips-sel">';
    C.selfChecks.forEach(function (c, i) { h += '<button class="poll-opt' + (state.self[i] ? " is-on" : "") + '" data-self="' + i + '"><span class="box">' + (state.self[i] ? "✓" : "") + '</span>' + esc(c.t) + '</button>'; });
    h += '</div>';
    var shown = Object.keys(state.self).map(function (k) { return C.selfChecks[k]; });
    if (shown.length) h += '<div class="poll-reveal">' + shown.map(function (c) { return '<p><strong>' + esc(c.t) + '</strong> → ' + esc(c.w) + '</p>'; }).join("") + '</div>';
    h += '</div><div class="panel"><div class="panel-head"><h3>Your learning route</h3><span class="hint">About 20–25 minutes in total</span></div><ol class="route-list">';
    SECTIONS.forEach(function (s, i) { if (i) h += '<li><span class="rn">' + i + '</span><span>' + esc(s.label) + '</span><em>' + s.mins + ' min</em></li>'; });
    return h + '</ol><p class="hint">You need to score 100% in the final quiz — you can retry as often as you like.</p></div>';
  }
  function goal(i, t, d) { return '<div class="goal-card dark"><div class="ic">' + ic(i) + '</div><strong>' + t + '</strong><span>' + d + '</span></div>'; }

  function vUsers() {
    var h = '<p class="kicker">Section 1</p><h2>Who is a DSE user — and when do we assess?</h2><p class="lead">HSE says the Regulations apply to workers who use DSE <strong>daily, for continuous periods of an hour or more</strong>. Is each person a DSE user?</p>';
    C.userCases.forEach(function (u, i) {
      var a = state.users[i];
      h += '<div class="panel case" data-case="' + i + '"><p class="case-q">' + esc(u.who) + '</p>';
      if (a == null) h += '<div class="yn"><button class="btn btn-dark" data-yn="' + i + ':1">DSE user</button><button class="btn btn-ghost" data-yn="' + i + ':0">Not a DSE user</button></div>';
      else {
        var right = (a === "1") === u.yes;
        h += '<div class="fb ' + (right ? "good" : "bad") + '"><strong>' + (right ? "Correct" : "Not quite") + '</strong><p>' + esc(u.why) + '</p></div>';
      }
      h += '</div>';
    });
    h += '<div class="panel"><div class="panel-head"><h3>When must an assessment be done?</h3><span class="explore-status">Revealed <em>' + count(state.trig) + '/' + C.triggers.length + '</em></span></div>' +
      '<p class="hint">Employers must look at the whole workstation, the job being done, and any special requirements of the user. Tap each trigger.</p><div class="tile-grid">';
    C.triggers.forEach(function (t, i) {
      var on = state.trig[i];
      h += '<button class="tile' + (on ? " on" : "") + '" data-trig="' + i + '"><span class="tile-n">' + (i + 1) + '</span><strong>' + esc(t.t) + '</strong><span class="tile-d">' + (on ? esc(t.d) : "Tap to reveal") + '</span></button>';
    });
    h += '</div></div><div class="panel"><div class="panel-head"><h3>What should your DSE training cover?</h3><span class="explore-status">Revealed <em>' + count(state.train) + '/' + C.trainingTiles.length + '</em></span></div><p class="hint">Employers must provide information, instruction and health and safety training for DSE users. HSE suggests covering these six topics.</p><div class="tile-grid three">';
    C.trainingTiles.forEach(function (t, i) { var on = state.train[i]; h += '<button class="tile' + (on ? " on" : "") + '" data-train="' + i + '"><span class="tile-n">' + (i + 1) + '</span><strong>' + esc(t.t) + '</strong><span class="tile-d">' + (on ? esc(t.d) : "Tap to reveal") + '</span></button>'; });
    h += '</div></div><div class="panel"><h3>Employers must, by law</h3><ul class="tick-list">' + C.employerDuties.map(function (d) { return '<li>' + ic("check") + esc(d) + '</li>'; }).join("") + '</ul></div>';
    return h;
  }

  function vSetup() {
    var done = count(state.spot), all = done >= HS.length;
    var h = '<p class="kicker">Section 2</p><h2>Set up the workstation correctly</h2><p class="lead">Tap each numbered hotspot and choose the right setting. Correct choices turn green and reveal the HSE tip.</p>';
    h += '<div class="setup-grid"><div class="panel scene-panel"><div class="scene-wrap" id="sceneWrap">' + S.good(all);
    h += '<div class="hs-layer">';
    HS.forEach(function (p) {
      var ok = state.spot[p.id];
      h += '<button class="hs' + (ok ? " ok" : "") + (ui.hs === p.id ? " act" : "") + '" style="left:' + (p.x / 8) + '%;top:' + (p.y / 5) + '%" data-hs="' + p.id + '" aria-label="Hotspot ' + p.n + ': ' + esc(p.title) + '">' + (ok ? "✓" : p.n) + '</button>';
    });
    h += '</div></div><div class="scene-foot"><span class="explore-status">Set <em>' + done + '/' + HS.length + '</em></span><div class="mini-bar"><i style="width:' + (done / HS.length * 100) + '%"></i></div></div></div>';
    h += '<div class="panel side" id="hsPanel">' + hsPanel() + '</div></div>';
    if (all) h += '<div class="fb good big"><strong>Workstation set up correctly</strong><p>Eyes level with the top of the screen, about an arm\'s length away; forearms roughly horizontal with the keyboard just below elbow height; shoulders relaxed; back supported; space for your legs; glare avoided.</p></div>';
    return h;
  }
  function hsPanel() {
    var p = null; HS.forEach(function (x) { if (x.id === ui.hs) p = x; });
    if (!p) return '<div class="side-empty">' + ic("hand") + '<h3>Pick a hotspot</h3><p>Start with <strong>1</strong> — screen height.</p></div>';
    var ord = shuffled("hs_" + p.id, 3), solved = state.spot[p.id];
    var h = '<p class="kicker">Hotspot ' + p.n + ' · ' + esc(p.title) + '</p><h3>' + esc(p.q) + '</h3>';
    ord.forEach(function (oi, k) {
      var correct = oi === 0, cls = "opt" + (solved && correct ? " is-correct" : "") + (ui.hsMsg === oi && !correct ? " is-wrong" : "");
      h += '<button class="' + cls + '" data-hsopt="' + oi + '"' + (solved ? " disabled" : "") + '><span class="letter">' + "ABC"[k] + '</span>' + esc(p.opts[oi]) + '</button>';
    });
    if (solved) h += '<div class="fb good"><strong>Correct</strong><p>' + esc(p.tip) + '</p></div>' + nextHs(p);
    else if (ui.hsMsg != null) h += '<div class="fb bad"><strong>Not quite</strong><p>Have another look — think about what keeps your body relaxed and neutral.</p></div>';
    return h;
  }
  function nextHs(p) {
    var nx = null; for (var i = 0; i < HS.length; i++) { var q = HS[(HS.indexOf(p) + 1 + i) % HS.length]; if (!state.spot[q.id]) { nx = q; break; } }
    return nx ? '<button class="btn btn-primary" data-hsnext="' + nx.id + '">Next: ' + esc(nx.title) + '</button>' : "";
  }

  function vHazards() {
    var f = count(state.found);
    var h = '<p class="kicker">Section 3</p><h2>Spot the hazard</h2><p class="lead">This workstation has <strong>' + HZ.length + '</strong> DSE problems. Tap each one you can see. Tapping something that\'s fine costs nothing.</p>';
    h += '<div class="panel scene-panel"><div class="scene-wrap haz" id="hazWrap">' + S.messy();
    h += '<div class="hs-layer">';
    HZ.forEach(function (z) {
      var ok = state.found[z.id];
      h += '<button class="haz-hit' + (ok ? " ok" : "") + '" data-haz="' + z.id + '" style="left:' + ((z.x - z.r) / 8) + '%;top:' + ((z.y - z.r) / 5) + '%;width:' + (z.r * 2 / 8) + '%;height:' + (z.r * 2 / 5) + '%" aria-label="Possible hazard"><span>' + (ok ? "✓" : "") + '</span></button>';
    });
    h += '</div></div><div class="scene-foot"><span class="explore-status">Found <em>' + f + '/' + HZ.length + '</em></span><div class="mini-bar"><i style="width:' + (f / HZ.length * 100) + '%"></i></div>' +
      '<button class="btn btn-ghost btn-sm" data-hint="1">Show a hint</button></div></div>';
    h += '<div id="hazMsg">' + (ui.hazMsg || "") + '</div><div class="found-list">';
    HZ.forEach(function (z) { if (state.found[z.id]) h += '<div class="found"><span class="fi">' + ic("alert") + '</span><div><strong>' + esc(z.t) + '</strong><p>' + esc(z.fix) + '</p></div></div>'; });
    return h + '</div>';
  }

  function cards(list, prefix) {
    var h = '<div class="flip-grid">';
    list.forEach(function (c, i) {
      var k = prefix + i, on = state.flip[k];
      h += '<button class="flip' + (on ? " is-flipped" : "") + '" data-flip="' + k + '" aria-pressed="' + (on ? "true" : "false") + '"><div class="flip-inner"><div class="flip-face flip-front"><div class="icon-badge">' + ic(c.ic) + '</div><h3>' + esc(c.t) + '</h3><span class="flip-cta">Tap to reveal</span></div><div class="flip-face flip-back"><div class="tag">' + esc(c.t) + '</div><p>' + esc(c.b) + '</p></div></div></button>';
    });
    return h + '</div>';
  }
  function vScreen() {
    return '<p class="kicker">Section 4</p><h2>Screen, light, keyboard & mouse</h2><p class="lead">Tap every card to reveal the HSE advice.</p>' +
      '<div class="panel-head"><h3>Screen & lighting</h3><span class="explore-status">Revealed <em>' + count(state.flip) + '/' + (C.screenCards.length + C.inputCards.length) + '</em></span></div>' + cards(C.screenCards, "s") +
      '<div class="panel-head" style="margin-top:22px"><h3>Keyboard, mouse & laptops</h3></div>' + cards(C.inputCards, "i");
  }

  function vBreaks() {
    var h = '<p class="kicker">Section 7</p><h2>Breaks & your eyes</h2><p class="lead">Employers must plan work so DSE users get breaks or changes of activity. The law doesn\'t set how long or how often.</p>';
    h += '<div class="panel"><h3>Which break pattern is better?</h3><div class="yn two">';
    var o = [["a", "5–10 minutes every hour"], ["b", "20 minutes every 2 hours"]];
    o.forEach(function (x) {
      var cls = "opt big" + (state.brk === x[0] ? (x[0] === "a" ? " is-correct" : " is-wrong") : "") + (state.brk && x[0] === "a" ? " is-correct" : "");
      h += '<button class="' + cls + '" data-brk="' + x[0] + '"' + (state.brk === "a" ? " disabled" : "") + '><span class="letter">' + x[0].toUpperCase() + '</span>' + x[1] + '</button>';
    });
    h += '</div>';
    if (state.brk === "a") h += '<div class="fb good"><strong>Correct</strong><p>HSE says take short breaks often rather than longer ones less often. Ideally you choose when. Use the break to get up, move around, or at least stretch and change posture. Phone calls, meetings and other tasks can all count as a change of activity.</p></div>';
    else if (state.brk) h += '<div class="fb bad"><strong>Try the other one</strong><p>Short breaks often are better than longer ones less often.</p></div>';
    h += '</div>';
    h += planHtml();
    h += '<div class="panel eyebox"><div><h3>Give your eyes a break</h3><p>HSE advice: look into the distance from time to time, and blink often. Try it now.</p>' +
      '<button class="btn btn-primary" id="eyeBtn"' + (state.eyeDone ? " disabled" : "") + '>' + (state.eyeDone ? "Done ✓" : "Start 10-second break") + '</button></div>' +
      '<div class="eye-anim" id="eyeAnim"><div class="ring r1"></div><div class="ring r2"></div><div class="eye-ic">' + ic("eye") + '</div><div class="eye-txt" id="eyeTxt">' + (state.eyeDone ? "Nice one" : "Ready?") + '</div></div></div>';
    h += '<div class="panel"><div class="panel-head"><h3>Eye tests — true or false?</h3></div>';
    C.eyeMyths.forEach(function (m, i) {
      var a = state.myth[i];
      h += '<div class="myth"><p class="case-q">' + esc(m.s) + '</p>';
      if (a == null) h += '<div class="yn"><button class="btn btn-dark" data-myth="' + i + ':1">True</button><button class="btn btn-ghost" data-myth="' + i + ':0">False</button></div>';
      else h += '<div class="fb ' + ((a === "1") === m.ans ? "good" : "bad") + '"><strong>' + ((a === "1") === m.ans ? "Correct" : "Not quite") + '</strong><p>' + esc(m.why) + '</p></div>';
      h += '</div>';
    });
    return h + '<p class="source-note">Ask how eye-test arrangements work where you are — it\'s up to the employer how they provide them (for example, you book it and claim the cost back, or you attend one named optician).</p></div>';
  }

  function vReport() {
    var h = '<p class="kicker">Section 8</p><h2>Reporting discomfort</h2><p class="lead">Poor set-up can show up as aches long before it becomes a problem. Tell someone early.</p>' +
      '<div class="panel"><h3>Watch for</h3><p>' + C.symptoms.map(function (s) { return '<span class="chip red">' + s + '</span>'; }).join(" ") + '</p>' +
      '<p>Report pain or discomfort to your <strong>line manager</strong> (or whoever your employer has named as your contact for DSE problems). When a user complains of pain or discomfort, the workstation should be assessed again.</p></div>';
    C.scenarios.forEach(function (s, i) {
      var a = state.scen[i];
      h += '<div class="panel scene-card"><div class="scene-banner"><span class="where">' + s.place + '</span></div><div class="scene-body"><p class="story">' + esc(s.story) + '</p>';
      s.opts.forEach(function (o, k) {
        var cls = "choice" + (a != null ? (o.r === "best" ? " is-best" : (String(k) === a ? (o.r === "weak" ? " is-weak" : " is-poor") : "")) : "");
        h += '<button class="' + cls + '" data-scen="' + i + ':' + k + '"' + (a != null ? " disabled" : "") + '><span class="letter">' + "ABC"[k] + '</span>' + esc(o.t) + '</button>';
      });
      if (a != null) { var o2 = s.opts[+a]; h += '<div class="scene-fb ' + (o2.r === "best" ? "best" : o2.r === "weak" ? "ok" : "poor") + '"><p>' + esc(o2.f) + '</p></div>'; }
      h += '</div></div>';
    });
    return h;
  }

  function vLaptop() {
    var h = '<p class="kicker">Section 5</p><h2>Laptops, hot-desking & working at home</h2><p class="lead">The same controls apply to portable computers — and the law covers mobile workers, home workers and people who hot-desk. Is each statement good practice, or something to avoid?</p>';
    C.laptopItems.forEach(function (it, i) {
      var a = state.sort[i];
      h += '<div class="panel case"><p class="case-q">' + esc(it.s) + '</p>';
      if (a == null) h += '<div class="yn"><button class="btn btn-dark" data-sort="' + i + ':1">Good practice</button><button class="btn btn-ghost" data-sort="' + i + ':0">Avoid / not true</button></div>';
      else { var r = (a === "1") === it.good; h += '<div class="fb ' + (r ? "good" : "bad") + '"><strong>' + (r ? "Correct" : "Not quite") + '</strong><p>' + esc(it.why) + '</p></div>'; }
      h += '</div>';
    });
    return h;
  }
  function vMyDesk() {
    var h = '<p class="kicker">Section 6</p><h2>Check your own desk</h2><p class="lead">A quick self-check using the points you\'ve just learned. Think of the desk you use most. This is not a formal assessment — it\'s a prompt to spot what to fix.</p>';
    C.deskCheck.forEach(function (d, i) {
      var a = state.desk[i];
      h += '<div class="panel case"><p class="case-q"><span class="qn">' + (i + 1) + '</span>' + esc(d.t) + '</p><div class="yn">';
      [["y", "Yes"], ["n", "No"], ["u", "Not sure"]].forEach(function (o) { h += '<button class="btn ' + (a === o[0] ? "btn-primary" : "btn-ghost") + '" data-desk="' + i + ':' + o[0] + '">' + o[1] + '</button>'; });
      h += '</div></div>';
    });
    if (count(state.desk) >= C.deskCheck.length) {
      var fix = C.deskCheck.filter(function (d, i) { return state.desk[i] !== "y"; });
      h += '<div class="panel result-panel"><div class="badge-ring small"><div><div class="pct">' + (C.deskCheck.length - fix.length) + '/' + C.deskCheck.length + '</div><div class="over">Sorted</div></div></div><div>';
      if (!fix.length) h += '<h3>Looking good</h3><p>Everything on the list is in place. Keep reviewing it whenever your desk, equipment or the way you work changes.</p>';
      else { h += '<h3>Your action list</h3><ul class="tick-list">' + fix.map(function (d) { return '<li>' + ic("alert") + d.tip + '</li>'; }).join("") + '</ul><p>If you can\'t fix something yourself, or you get any pain or discomfort, tell your line manager and ask for your workstation to be assessed.</p>'; }
      h += '</div></div>';
    }
    return h + '<p class="source-note">✎ This self-check is a summary of the HSE advice in this module. For a full self-assessment, use HSE\'s DSE workstation checklist.</p>';
  }
  function vRecap() {
    var left = C.recap.map(function (r, i) { return i; }), right = shuffled("recapR", C.recap.length);
    var h = '<p class="kicker">Section 9</p><h2>Recap match-up</h2><p class="lead">Before the quiz, match each item on the left with its answer. Tap one on the left, then its partner on the right.</p>';
    h += '<div class="panel"><div class="panel-head"><span class="explore-status">Matched <em>' + count(state.match) + '/' + C.recap.length + '</em></span></div><div class="match-board">';
    h += '<div>' + left.map(function (i) { var d = state.match[i] != null; return '<button class="mcard' + (d ? " done" : "") + (ui.mSel === i ? " sel" : "") + '" data-ml="' + i + '"' + (d ? " disabled" : "") + '>' + esc(C.recap[i].l) + '</button>'; }).join("") + '</div>';
    h += '<div>' + right.map(function (i) { var d = state.match[i] != null; return '<button class="mcard r' + (d ? " done" : "") + (ui.mBad === i ? " bad" : "") + '" data-mr="' + i + '"' + (d ? " disabled" : "") + '>' + esc(C.recap[i].r) + '</button>'; }).join("") + '</div></div></div>';
    return h;
  }
  function planDone() { return C.planner.blocks.every(function (b, i) { return state.plan[i] && state.plan[i] !== "stay"; }); }
  function planHtml() {
    var h = '<div class="panel"><h3>Plan your morning at the screen</h3><p class="hint">Choose what you\'ll do in each hour. Staying put the whole hour isn\'t the answer — pick a change of activity for every block.</p><div class="plan">';
    C.planner.blocks.forEach(function (b, i) {
      var cur = state.plan[i];
      h += '<div class="plan-row"><span class="plan-t">' + b + '</span><div class="plan-opts">';
      C.planner.opts.forEach(function (o) { h += '<button class="pill' + (cur === o.id ? (o.ok ? " ok" : " no") : "") + '" data-plan="' + i + ':' + o.id + '">' + esc(o.t) + '</button>'; });
      h += '</div></div>';
    });
    h += '</div>';
    if (planDone()) h += '<div class="fb good"><strong>Nice plan</strong><p>Short, regular changes of activity. Remember, HSE says to break up long spells before you get tired, rather than to recover.</p></div>';
    else if (Object.keys(state.plan).some(function (k) { return state.plan[k] === "stay"; })) h += '<div class="fb bad"><strong>Try a change here</strong><p>Break up prolonged DSE use with a change of activity — a call, a meeting, another task or a stretch.</p></div>';
    return h + '</div>';
  }

  /* ---------- quiz ---------- */
  function qInit() {
    var qs = shuffle(C.questions.map(function (q, i) { return i; }));
    ui.q = { list: qs.map(function (qi) { return { qi: qi, opts: shuffle([0, 1, 2, 3]), pick: null, checked: false }; }), i: 0, done: false, score: 0 };
  }
  function vQuiz() {
    if (state.quiz.passed && !ui.q) return vPass();
    if (!ui.q) qInit();
    var Q = ui.q;
    if (Q.done) return Q.score === Q.list.length ? vPass() : vFail();
    var it = Q.list[Q.i], q = C.questions[it.qi];
    var h = '<p class="kicker">Final quiz</p><h2>Question ' + (Q.i + 1) + ' of ' + Q.list.length + '</h2><p class="hint">You need 100% to pass. You can retry as many times as you like.</p>';
    h += '<div class="quiz-meta"><div class="q-dots">' + Q.list.map(function (x, k) { return '<span class="q-dot' + (k === Q.i ? " is-now" : x.checked ? (x.pick === 0 ? " is-ok" : " is-no") : "") + '">' + (k + 1) + '</span>'; }).join("") + '</div></div>';
    h += '<div class="panel q-card"><p class="q-type">Choose one answer</p><p class="q-text">' + esc(q.q) + '</p>';
    it.opts.forEach(function (oi, k) {
      var cls = "opt" + (it.checked ? (oi === 0 ? " is-correct" : (it.pick === oi ? " is-wrong" : "")) : (it.pick === oi ? " is-sel" : ""));
      h += '<button class="' + cls + '" data-qopt="' + oi + '"' + (it.checked ? " disabled" : "") + '><span class="letter">' + "ABCD"[k] + '</span>' + esc(q.a[oi]) + '</button>';
    });
    if (it.checked) h += '<div class="fb ' + (it.pick === 0 ? "good" : "bad") + '"><strong>' + (it.pick === 0 ? "Correct" : "Not quite") + '</strong><p>' + esc(q.why) + '</p></div>';
    h += '<div class="quiz-nav"><span></span>' + (it.checked ? '<button class="btn btn-primary" data-qnext="1">' + (Q.i === Q.list.length - 1 ? "See my result" : "Next question") + '</button>' : '<button class="btn btn-primary" data-qcheck="1"' + (it.pick == null ? " disabled" : "") + '>Check answer</button>') + '</div></div>';
    return h;
  }
  function vPass() {
    return '<div class="result-hero pass"><div class="badge-ring"><div><div class="pct">100%</div><div class="over">Passed</div></div></div><h2>DSE safety complete</h2><p>You scored 100%. Your result has been recorded. Remember: set up, take breaks, and speak up early.</p></div>' +
      '<div class="panel photo-panel"><img src="assets/img/team.jpg" alt="Colleagues at their workstations"/><div><h3>Your quick checklist</h3><ul class="tick-list">' +
      ["Top of screen level with your eyes, an arm's length away", "Keyboard just below elbow height, mouse in line with elbow", "Back supported, shoulders relaxed, space for your legs", "Avoid glare — don't face windows or bright lights", "Short breaks often; look into the distance and blink", "Ask for an eye test if you want one; report discomfort early"].map(function (t) { return '<li>' + ic("check") + t + '</li>'; }).join("") + '</ul></div></div>' +
      '<div style="text-align:center;margin-top:16px"><button class="btn btn-dark" data-finish="1">Finish & close</button></div>';
  }
  function vFail() {
    var Q = ui.q, h = '<div class="result-hero fail"><div class="badge-ring"><div><div class="pct">' + Math.round(Q.score / Q.list.length * 100) + '%</div><div class="over">Not yet</div></div></div><h2>So close — 100% needed</h2><p>You got ' + Q.score + ' of ' + Q.list.length + '. Review the ones you missed, then try again.</p></div>';
    Q.list.forEach(function (it) {
      if (it.pick === 0) return; var q = C.questions[it.qi];
      h += '<div class="review-item"><span class="review-flag no">Missed</span><h3>' + esc(q.q) + '</h3><p class="ans"><strong>Right answer:</strong> ' + esc(q.a[0]) + '</p><p class="why">' + esc(q.why) + '</p></div>';
    });
    return h + '<div style="text-align:center;margin-top:12px"><button class="btn btn-primary btn-lg" data-qretry="1">Try again</button></div>';
  }

  /* ---------- events ---------- */
  function bind(id) {}
  function onClick(e) {
    var t = e.target.closest("[data-go],[data-yn],[data-self],[data-train],[data-sort],[data-desk],[data-plan],[data-ml],[data-mr],[data-trig],[data-hs],[data-hsopt],[data-hsnext],[data-haz],[data-hint],[data-flip],[data-brk],[data-myth],[data-scen],[data-qopt],[data-qcheck],[data-qnext],[data-qretry],[data-finish],#eyeBtn,#hazWrap .scene-svg");
    if (!t) return;
    var d = t.dataset;
    if (d.go) return go(d.go);
    if (d.yn != null) { var p = d.yn.split(":"); state.users[p[0]] = p[1]; persist(); refresh(); return; }
    if (d.self != null) { if (state.self[d.self]) delete state.self[d.self]; else state.self[d.self] = 1; persist(); refresh(); return; }
    if (d.train != null) { state.train[d.train] = 1; persist(); refresh(); return; }
    if (d.sort != null) { var p3 = d.sort.split(":"); state.sort[p3[0]] = p3[1]; persist(); refresh(); return; }
    if (d.desk != null) { var p4 = d.desk.split(":"); state.desk[p4[0]] = p4[1]; persist(); refresh(); return; }
    if (d.plan != null) { var p5 = d.plan.split(":"); state.plan[p5[0]] = p5[1]; persist(); refresh(); return; }
    if (d.ml != null) { ui.mSel = +d.ml; ui.mBad = null; return refresh(); }
    if (d.mr != null) {
      if (ui.mSel == null) return;
      if (+d.mr === ui.mSel) { state.match[ui.mSel] = 1; ui.mSel = null; ui.mBad = null; persist(); } else ui.mBad = +d.mr;
      return refresh();
    }
    if (d.trig != null) { state.trig[d.trig] = 1; persist(); refresh(); return; }
    if (d.hs) { ui.hs = d.hs; ui.hsMsg = null; return refreshSetup(); }
    if (d.hsopt != null) {
      var cur = HS.filter(function (x) { return x.id === ui.hs; })[0]; if (!cur) return;
      if (+d.hsopt === 0) { state.spot[cur.id] = 1; ui.hsMsg = null; persist(); } else ui.hsMsg = +d.hsopt;
      return refreshSetup();
    }
    if (d.hsnext) { ui.hs = d.hsnext; ui.hsMsg = null; return refreshSetup(); }
    if (d.haz) {
      if (!state.found[d.haz]) { state.found[d.haz] = 1; ui.hazMsg = ""; persist(); }
      return refresh();
    }
    if (d.hint) {
      var left = HZ.filter(function (z) { return !state.found[z.id]; })[0]; if (!left) return;
      var el = $('[data-haz="' + left.id + '"]'); if (el) { el.classList.add("hint"); setTimeout(function () { el.classList.remove("hint"); }, 2600); }
      return;
    }
    if (t.classList && t.classList.contains("scene-svg")) {
      ui.hazMsg = '<div class="fb bad miss"><strong>That\'s fine</strong><p>Nothing wrong there — keep looking.</p></div>'; var m = $("#hazMsg"); if (m) { m.innerHTML = ui.hazMsg; setTimeout(function () { if (m) { m.innerHTML = ""; ui.hazMsg = ""; } }, 1800); } return;
    }
    if (d.flip) { state.flip[d.flip] = 1; persist(); var el2 = t; el2.classList.add("is-flipped"); el2.setAttribute("aria-pressed", "true"); $$(".explore-status em").forEach(function (n) { n.textContent = count(state.flip) + "/" + (C.screenCards.length + C.inputCards.length); }); soft("screen"); return; }
    if (d.brk) { state.brk = d.brk; persist(); return refresh(); }
    if (t.id === "eyeBtn") return eyeBreak(t);
    if (d.myth != null) { var q = d.myth.split(":"); state.myth[q[0]] = q[1]; persist(); return refresh(); }
    if (d.scen != null) { var s2 = d.scen.split(":"); state.scen[s2[0]] = s2[1]; persist(); return refresh(); }
    if (d.qopt != null) { ui.q.list[ui.q.i].pick = +d.qopt; return refresh(); }
    if (d.qcheck) { var it = ui.q.list[ui.q.i]; it.checked = true; if (it.pick === 0) ui.q.score++; return refresh(); }
    if (d.qnext) { if (ui.q.i === ui.q.list.length - 1) finishQuiz(); else ui.q.i++; return refresh(); }
    if (d.qretry) { state.quiz.tries++; qInit(); return refresh(); }
    if (d.finish) { SC.setValue("cmi.core.exit", "logout"); SC.commit(); SC.finish(); $("#stage").innerHTML = '<div class="gate panel"><div class="icon-badge" style="margin:0 auto 12px">' + ic("check") + '</div><h2>All done</h2><p>Your result has been saved. You can now close this window.</p></div>'; $("#dockNote").textContent = ""; return; }
  }
  function refreshSetup() {
    var w = $("#hsPanel"); if (!w) return refresh();
    w.innerHTML = hsPanel();
    $$(".hs").forEach(function (b) { var id = b.dataset.hs; b.classList.toggle("act", ui.hs === id); b.classList.toggle("ok", !!state.spot[id]); if (state.spot[id]) b.textContent = "✓"; });
    $$(".explore-status em")[0].textContent = count(state.spot) + "/" + HS.length;
    $(".mini-bar i").style.width = (count(state.spot) / HS.length * 100) + "%";
    if (count(state.spot) >= HS.length && !$(".guides")) { refresh(); } else soft("setup");
  }
  function eyeBreak(btn) {
    if (ui.timer) return;
    btn.disabled = true; var a = $("#eyeAnim"), tx = $("#eyeTxt"), n = 10; a.classList.add("go");
    function tick() { tx.textContent = (n % 4 > 1 ? "Blink…" : "Look into the distance") + " " + n; if (n-- <= 0) { clearInterval(ui.timer); ui.timer = null; a.classList.remove("go"); state.eyeDone = true; persist(); refresh(); } }
    tick(); ui.timer = setInterval(tick, 1000);
  }
  function finishQuiz() {
    var Q = ui.q; Q.done = true; var pct = Math.round(Q.score / Q.list.length * 100);
    state.quiz.pct = pct; SC.setValue("cmi.core.score.min", "0"); SC.setValue("cmi.core.score.max", "100"); SC.setValue("cmi.core.score.raw", String(pct));
    if (pct === 100) { state.quiz.passed = true; state.completed.quiz = true; SC.setValue("cmi.core.lesson_status", "passed"); setTimeout(confetti, 200); }
    else { SC.setValue("cmi.core.lesson_status", "failed"); }
    persist(true);
  }
  function confetti() {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#ffffff", "#9E0227", "#B2B2B2"];
    for (var i = 0; i < 70; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.animationDelay = Math.random() * 0.8 + "s"; b.style.animationDuration = 2 + Math.random() * 1.6 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { if (l.parentNode) l.parentNode.removeChild(l); }, 4200);
  }

  function init() {
    SC.initialize(); restore();
    if (state.quiz.passed) { state.completed.quiz = true; }
    document.addEventListener("click", onClick);
    $("#btnBack").addEventListener("click", function () { var i = idx(state.section); if (i > 0) go(SECTIONS[i - 1].id); });
    $("#btnNext").addEventListener("click", function () { complete(state.section); var i = idx(state.section); if (i < SECTIONS.length - 1) go(SECTIONS[i + 1].id); });
    // auto-complete sections whose requirements are met via re-render
    var origRender = render; render = function () { complete(state.section); origRender(); };
    window.addEventListener("beforeunload", function () { SC.setValue("cmi.core.exit", state.quiz.passed ? "logout" : "suspend"); persist(true); SC.finish(); });
    ui.anim = true; render();
  }
  var render0 = render;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
