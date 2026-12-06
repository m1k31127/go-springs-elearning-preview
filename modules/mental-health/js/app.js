/* G&O Springs — Mental Health Awareness player */
(function () {
  "use strict";
  var C = window.GO_MH;
  var SECTIONS = [
    { id: "welcome", label: "Welcome" },
    { id: "work", label: "Mental health at work" },
    { id: "lisa", label: "Meet Lisa, our MHFA" },
    { id: "checkin", label: "Your check-in" },
    { id: "support", label: "Supporting & self-care" },
    { id: "game", label: "G&O Family Fortunes" },
    { id: "check", label: "Knowledge check" }
  ];
  var S = {
    section: "welcome", done: {},
    signs: {}, myths: {}, cont: {}, fac: {}, rate: {}, warn: {}, circ: {}, conv: {}, sort: {}, hub: 0, hubMax: 0, sc: {}, five: {},
    game: { round: 0, r: [], score: 0, finished: false, msg: "", opts: false, shake: 0 },
    q: { i: 0, ans: {}, order: null, res: null, passed: false, tries: 0 }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function count(o) { return Object.keys(o).length; }
  function idx(id) { for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return i; return 0; }
  function unlocked(id) { var n = idx(id); for (var i = 0; i < n; i++) if (!S.done[SECTIONS[i].id]) return false; return true; }

  /* ---- sound (WebAudio, optional) ---- */
  var actx = null;
  function beep(f, d, type, when, vol) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = type || "sine"; o.frequency.value = f;
      g.gain.value = vol || 0.07; o.connect(g); g.connect(actx.destination);
      var t = actx.currentTime + (when || 0);
      g.gain.setValueAtTime(vol || 0.07, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.start(t); o.stop(t + d);
    } catch (e) {}
  }
  function ding() { beep(880, 0.18, "sine", 0); beep(1320, 0.3, "sine", 0.12); }
  function buzz() { beep(120, 0.5, "sawtooth", 0, 0.09); }
  function fanfare() { [523, 659, 784, 1047].forEach(function (f, i) { beep(f, 0.3, "triangle", i * 0.14); }); }

  /* ---- persistence ---- */
  function save() {
    var d = { v: 1, section: S.section, done: S.done, score: S.game.score, passed: S.q.passed };
    GOScorm.setValue("cmi.core.lesson_location", S.section);
    GOScorm.setValue("cmi.suspend_data", JSON.stringify(d));
    GOScorm.commit();
  }
  function restore() {
    try {
      var d = JSON.parse(GOScorm.getValue("cmi.suspend_data") || "null");
      if (!d || d.v !== 1) return;
      S.done = d.done || {}; S.section = d.section || "welcome"; S.q.passed = !!d.passed;
      if (S.done.game) { S.game.finished = true; S.game.score = d.score || 0; }
      if (!unlocked(S.section)) S.section = "welcome";
    } catch (e) {}
  }

  /* ---- requirements ---- */
  function met(id) {
    if (id === "welcome") return true;
    if (id === "work") return count(S.signs) >= C.signs.length && count(S.myths) >= C.myths.length && count(S.cont) >= C.continuum.length && count(S.fac) >= C.factors.length;
    if (id === "checkin") return count(S.rate) >= C.rate.length && count(S.warn) >= 1 && count(S.circ) >= 1;
    if (id === "lisa") return count(S.sort) >= C.sort.length && S.hubMax >= C.hubSteps.length - 1;
    if (id === "support") return count(S.sc) >= C.scenarios.length && count(S.five) >= 1 && count(S.conv) >= C.conv.steps.length;
    if (id === "game") return S.game.finished;
    if (id === "check") return S.q.passed;
    return false;
  }
  function need(id) {
    if (id === "work") return "Open the sign cards, the 4 stages, the 8 work factors and the 4 myth cards";
    if (id === "checkin") return "Rate all 6 statements, then choose at least one warning sign and one person";
    if (id === "lisa") return "Sort all 6 statements and step through the People Hub walkthrough";
    if (id === "support") return "Answer 3 scenarios, build the conversation and choose a self-care step";
    if (id === "game") return "Play all 6 rounds to continue";
    if (id === "check") return "You need 100% to pass";
    return "";
  }
  function update() {
    var id = S.section;
    if (met(id) && !S.done[id]) { S.done[id] = true; save(); }
    paintChrome();
  }

  function paintChrome() {
    var h = "";
    SECTIONS.forEach(function (s, i) {
      var cls = "step-pill" + (S.section === s.id ? " is-active" : "") + (S.done[s.id] ? " is-done" : "") + (!unlocked(s.id) ? " is-locked" : "");
      h += '<button type="button" class="' + cls + '" data-go="' + s.id + '"' + (!unlocked(s.id) ? " disabled" : "") + '><span class="num">' + (S.done[s.id] ? "✓" : i + 1) + "</span>" + esc(s.label) + "</button>";
    });
    $("#stepNav").innerHTML = h;
    var pct = Math.round(SECTIONS.filter(function (s) { return S.done[s.id]; }).length / SECTIONS.length * 100);
    $("#progressFill").style.width = pct + "%";
    var i = idx(S.section), last = i === SECTIONS.length - 1;
    $("#btnBack").style.visibility = i === 0 ? "hidden" : "visible";
    var nx = $("#btnNext");
    nx.textContent = last ? (S.q.passed ? "Finish" : "Continue") : "Continue";
    nx.disabled = last ? !S.q.passed : !S.done[S.section];
    nx.style.display = (last && !S.q.passed) ? "none" : "";
    $("#dockNote").textContent = S.done[S.section] ? "Section complete" : need(S.section);
  }

  function go(id) {
    if (!unlocked(id)) return;
    S.section = id; save(); render(true); window.scrollTo(0, 0);
  }
  function render(anim) {
    var st = $("#stage"), id = S.section, y = window.pageYOffset;
    var fn = { welcome: rWelcome, work: rWork, lisa: rLisa, checkin: rCheck_in, support: rSupport, game: rGame, check: rCheck }[id];
    st.innerHTML = '<div class="screen' + (anim ? " enter" : "") + '">' + fn() + "</div>";
    if (!anim) window.scrollTo(0, y);
    update();
  }

  /* ---- Welcome ---- */
  function rWelcome() {
    return '<section class="hero hero-photo"><div class="hero-copy"><p class="kicker">Colleague learning · Wellbeing</p><h1>Mental Health Awareness</h1>' +
      '<p class="lead">Looking after yourself and each other, whatever your role at G&amp;O. Meet Lisa Faulkner, G&amp;O’s Mental Health First Aider, then play G&amp;O Family Fortunes.</p>' +
      '<div class="hero-goals">' +
      goal("1", "Spot the signs", "What changes to look out for in yourself and colleagues.") +
      goal("2", "Know who to talk to", "How Lisa can help, and how to reach her through People Hub.") +
      goal("3", "Play and prove it", "A game-show quiz, then a short check. 100% to pass.") +
      '</div></div></section>' +
      '<div class="panel panel-note"><h3>Before you start</h3><p>This module covers sensitive topics. Take it at your own pace and take a break if you need one. You can leave and come back: your progress is saved.</p>' +
      '<p><b>If you are in crisis or in immediate danger, call 999 first. Then Samaritans are free, 24/7, on 116 123.</b></p></div>';
  }
  function goal(n, t, s) { return '<div class="goal-card"><div class="ic num-ic">' + n + "</div><strong>" + esc(t) + "</strong><span>" + esc(s) + "</span></div>"; }

  /* ---- Work ---- */
  function rWork() {
    var h = '<p class="kicker">Section 1</p><h2>Mental health at work</h2><p class="lead">Everyone has mental health, just like physical health. It changes over time and can be affected by work and by life outside work. Noticing early makes a big difference.</p>';
    h += '<div class="panel"><div class="panel-head"><h3>Signs to look out for</h3><span class="hint">' + count(S.signs) + " of " + C.signs.length + ' opened</span></div><p class="hint">Tap each card. One sign on its own doesn’t mean something is wrong. Look for changes from what is normal for that person.</p><div class="sign-grid">';
    C.signs.forEach(function (s, i) {
      var on = S.signs[i];
      h += '<button type="button" class="sign' + (on ? " is-open" : "") + '" data-sign="' + i + '"><span class="sign-n">' + (i + 1) + "</span><strong>" + esc(s.t) + "</strong>" + (on ? "<span>" + esc(s.p) + "</span>" : '<span class="tap">Tap to read</span>') + "</button>";
    });
    h += "</div></div>";
    h += '<div class="panel"><div class="panel-head"><h3>The mental health continuum</h3><span class="hint">' + count(S.cont) + " of " + C.continuum.length + ' stages read</span></div><p class="hint">Mental health isn’t ‘well’ or ‘ill’. People move along a scale, and can move in both directions. Tap each stage.</p><div class="cont-bar">';
    C.continuum.forEach(function (c, i) { h += '<button type="button" class="cont c-' + c.c + (S.cont[i] ? " is-seen" : "") + (S.contNow === i ? " is-now" : "") + '" data-cont="' + i + '"><span>' + (i + 1) + "</span>" + esc(c.t) + "</button>"; });
    h += "</div>";
    if (S.contNow != null) { var cc = C.continuum[S.contNow]; h += '<div class="cont-detail c-' + cc.c + '"><h3>' + esc(cc.t) + "</h3><p><b>What you might notice:</b> " + esc(cc.notice) + "</p><p><b>What helps:</b> " + esc(cc.helps) + "</p><p><b>Who to turn to:</b> " + esc(cc.who) + "</p></div>"; }
    h += "</div>";
    h += '<div class="panel"><div class="panel-head"><h3>What adds pressure, and what protects?</h3><span class="hint">' + count(S.fac) + " of " + C.factors.length + ' answered</span></div><p class="hint">Work can affect mental health for better or worse. Decide whether each factor adds pressure or protects wellbeing.</p><div class="sort-list">';
    C.factors.forEach(function (x, i) {
      var a = S.fac[i], ok = a != null && ((a === "r") === x.risk);
      h += '<div class="sort-row' + (a != null ? (ok ? " ok" : " no") : "") + '"><p>' + esc(x.s) + "</p>";
      if (a == null) h += '<div class="sort-btns"><button type="button" class="btn-nope" data-fac="' + i + '" data-v="r">Adds pressure</button><button type="button" class="btn-yes" data-fac="' + i + '" data-v="p">Protects</button></div>';
      else h += '<div class="sort-fb"><b>' + (ok ? "Correct: " : "Not quite: ") + (x.risk ? "adds pressure. " : "protects. ") + "</b>" + esc(x.why) + "</div>";
      h += "</div>";
    });
    h += "</div></div>";
    h += '<div class="panel"><div class="panel-head"><h3>True or myth?</h3><span class="hint">' + count(S.myths) + " of " + C.myths.length + " answered</span></div>";
    C.myths.forEach(function (m, i) {
      var a = S.myths[i];
      h += '<div class="myth-row"><p class="myth-s">“' + esc(m.s) + "”</p>";
      if (a == null) h += '<div class="myth-btns"><button type="button" class="btn-true" data-myth="' + i + '" data-v="t">True</button><button type="button" class="btn-myth" data-myth="' + i + '" data-v="m">Myth</button></div>';
      else {
        var ok = (a === "m") === m.myth;
        h += '<div class="myth-fb ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "Correct. " : "Not quite. ") + (m.myth ? "This is a myth." : "This is true.") + "</b> " + esc(m.why) + "</div>";
      }
      h += "</div>";
    });
    return h + "</div>";
  }

  /* ---- Lisa ---- */
  function rLisa() {
    var h = '<p class="kicker">Section 2</p><h2>Meet Lisa, G&amp;O’s Mental Health First Aider</h2>';
    h += '<section class="lisa-card"><div class="avatar" aria-hidden="true">LF</div><div><h3>Lisa Faulkner</h3><div class="role">Mental Health First Aider (MHFA)</div>' +
      '<p>A colleague trained to be a <b>confidential first point of contact</b>. Lisa listens, reassures and helps you find the right support. <b>She is not a therapist or counsellor</b>, and she doesn’t diagnose or treat.</p></div></section>';
    h += '<div class="panel"><h3>What can an MHFA do for you?</h3><div class="ben-grid">' +
      ben("Someone to listen", "Talk it through with someone who won’t judge you or rush to fix it.") +
      ben("Confidential", "What you share stays between you and Lisa, unless there is a serious risk to you or someone else.") +
      ben("Find the right help", "Lisa can point you to your GP, Samaritans and other support, so you don’t have to work it out alone.") +
      ben("An early step", "Talking early can stop small worries becoming bigger ones. You don’t have to be in crisis to ask.") + "</div></div>";
    h += '<div class="panel"><div class="panel-head"><h3>Does an MHFA do this?</h3><span class="hint">' + count(S.sort) + " of " + C.sort.length + ' answered</span></div><div class="sort-list">';
    C.sort.forEach(function (x, i) {
      var a = S.sort[i];
      h += '<div class="sort-row' + (a != null ? ((a === "y") === x.yes ? " ok" : " no") : "") + '"><p>' + esc(x.s) + "</p>";
      if (a == null) h += '<div class="sort-btns"><button type="button" class="btn-yes" data-sort="' + i + '" data-v="y">Yes</button><button type="button" class="btn-nope" data-sort="' + i + '" data-v="n">No</button></div>';
      else h += '<div class="sort-fb"><b>' + ((a === "y") === x.yes ? "Correct: " : "Not quite: ") + (x.yes ? "Yes. " : "No. ") + "</b>" + esc(x.why) + "</div>";
      h += "</div>";
    });
    h += "</div></div>";
    var st = C.hubSteps[S.hub];
    h += '<div class="panel"><h3>How to get in touch with Lisa through People Hub</h3><p class="hint">Step through the walkthrough. This is an illustrative sketch, not the live screen.</p><div class="hub-wrap"><div class="hub-mock">' + hubMock(st.hi) + '</div><div class="hub-step"><div class="hub-count">Step ' + (S.hub + 1) + " of " + C.hubSteps.length + "</div><h3>" + esc(st.h) + "</h3><p>" + st.p + '</p><div class="hub-btns"><button type="button" class="btn btn-ghost" data-hub="-1"' + (S.hub === 0 ? " disabled" : "") + '>Previous</button><button type="button" class="btn btn-dark" data-hub="1"' + (S.hub === C.hubSteps.length - 1 ? " disabled" : "") + ">Next step</button></div></div></div>";
    h += '<p class="source-note">Your request is private to the Mental Health Aider you choose. Your manager and HR can’t see that you asked or what you wrote. You can have up to 3 requests open at once.</p></div>';
    return h;
  }
  function ben(t, p) { return '<div class="ben"><strong>' + esc(t) + "</strong><span>" + esc(p) + "</span></div>"; }
  function hubMock(hi) {
    function f(k, inner) { return '<div class="mk' + (hi === k ? " mk-hi" : "") + '">' + inner + "</div>"; }
    return '<div class="mk-bar"><span class="mk-dot"></span>People Hub</div>' +
      '<div class="mk-body">' +
      f("nav", '<div class="mk-nav">Wellbeing <span>›</span> <b>Speak to a Mental Health Aider</b></div>') +
      f("who", '<label>Who would you like to speak to?</label><div class="mk-in">Lisa Faulkner ▾</div>') +
      f("how", '<label>How should they contact you?</label><div class="mk-in">Phone call ▾</div>') +
      f("when", '<div class="mk-two"><div><label>Best time</label><div class="mk-in">e.g. after 3pm</div></div><div><label>How soon?</label><div class="mk-in">Soon, in the next day or two ▾</div></div></div>') +
      f("send", '<label>Anything you’d like them to know first (optional)</label><div class="mk-in mk-ta">Keep it short…</div><div class="mk-send">Send request</div>') +
      f("status", '<label>Your requests</label><div class="mk-status"><b>Lisa Faulkner</b><span class="pill-s">Waiting</span></div>') +
      "</div>";
  }

  /* ---- Check-in (private, never saved) ---- */
  function rCheck_in() {
    var h = '<p class="kicker">Section 3</p><h2>Your own wellbeing check-in</h2><p class="lead">Before supporting others, look at yourself. This is private: <b>nothing you choose here is saved, scored or shared</b> with anyone, including the LMS.</p>';
    h += '<div class="panel"><div class="panel-head"><h3>How are things right now?</h3><span class="hint">' + count(S.rate) + " of " + C.rate.length + ' rated</span></div><p class="hint">1 = not at all true, 5 = completely true.</p>';
    C.rate.forEach(function (t, i) {
      h += '<div class="rate-row"><p>' + esc(t) + '</p><div class="rate-btns">';
      for (var n = 1; n <= 5; n++) h += '<button type="button" class="rate-b' + (S.rate[i] === n ? " is-on" : "") + '" data-rate="' + i + '" data-n="' + n + '" aria-label="' + n + '">' + n + "</button>";
      h += "</div></div>";
    });
    if (count(S.rate) >= C.rate.length) {
      var low = 0; C.rate.forEach(function (_, i) { if (S.rate[i] < S.rate[low]) low = i; });
      var tot = 0; C.rate.forEach(function (_, i) { tot += S.rate[i]; });
      h += '<div class="panel panel-note"><h3>' + (tot >= 24 ? "That looks like a good place to be" : tot >= 16 ? "A mixed picture, and that’s normal" : "It sounds like things are tough right now") + "</h3><p>Your lowest rating was: <b>“" + esc(C.rate[low]) + "”</b>. Think about one small thing you could do this week to move that up by one." + (tot < 16 ? " Please consider talking to Lisa through People Hub, your GP, or Samaritans on 116 123." : "") + "</p></div>";
    }
    h += "</div>";
    h += '<div class="panel"><div class="panel-head"><h3>My early warning signs</h3><span class="hint">Choose any that apply to you</span></div><p class="hint">Knowing your own signs helps you act early.</p><div class="chips2">';
    C.warn.forEach(function (t, i) { h += '<button type="button" class="chip2' + (S.warn[i] ? " is-on" : "") + '" data-warn="' + i + '">' + esc(t) + "</button>"; });
    h += "</div></div>";
    h += '<div class="panel"><div class="panel-head"><h3>My support circle</h3><span class="hint">Who could you turn to?</span></div><div class="chips2">';
    C.circle.forEach(function (t, i) { h += '<button type="button" class="chip2' + (S.circ[i] ? " is-on" : "") + '" data-circ="' + i + '">' + esc(t) + "</button>"; });
    h += "</div>";
    if (count(S.warn) && count(S.circ)) {
      h += '<div class="pledge">My plan: if I notice <b>' + Object.keys(S.warn).map(function (k) { return C.warn[k].toLowerCase(); }).join(", ") + "</b>, I will reach out to <b>" + Object.keys(S.circ).map(function (k) { return C.circle[k]; }).join(", ") + "</b>.</div>";
    }
    return h + "</div>";
  }

  /* ---- Support ---- */
  function rSupport() {
    var h = '<p class="kicker">Section 4</p><h2>Supporting a colleague, and looking after yourself</h2><p class="lead">You don’t need to be an expert. A simple pattern helps: <b>notice, ask, listen, signpost</b>.</p>';
    h += '<div class="steps4">' + ["Notice", "Ask", "Listen", "Signpost"].map(function (t, i) { return '<div class="s4"><span>' + (i + 1) + "</span><strong>" + t + "</strong><em>" + ["a change in someone", "how they are, in private", "without judging or fixing", "to Lisa, GP or Samaritans"][i] + "</em></div>"; }).join("") + "</div>";
    h += '<div class="panel"><div class="panel-head"><h3>What would you do?</h3><span class="hint">' + count(S.sc) + " of " + C.scenarios.length + " answered</span></div>";
    C.scenarios.forEach(function (sc, i) {
      var a = S.sc[i];
      h += '<div class="scn"><div class="scn-where">' + esc(sc.place) + "</div><p>" + esc(sc.story) + "</p>";
      sc.opts.forEach(function (o, j) {
        var cls = "choice" + (a != null ? (o.g === 2 ? " is-best" : (a === j ? " is-poor" : "")) : "");
        h += '<button type="button" class="' + cls + '" data-sc="' + i + '" data-o="' + j + '"' + (a != null ? " disabled" : "") + '><span class="letter">' + "ABC".charAt(j) + "</span><span>" + esc(o.t) + "</span></button>";
      });
      if (a != null) h += '<div class="scn-fb ' + (sc.opts[a].g === 2 ? "best" : "poor") + '"><b>' + (sc.opts[a].g === 2 ? "Good choice. " : "Think again. ") + "</b>" + esc(sc.opts[a].f) + (sc.opts[a].g !== 2 ? " The best answer is highlighted." : "") + "</div>";
      h += "</div>";
    });
    h += "</div>";
    var V = C.conv, cd = count(S.conv);
    h += '<div class="panel"><div class="panel-head"><h3>Practise the conversation</h3><span class="hint">' + cd + " of " + V.steps.length + ' steps</span></div><p class="hint">' + esc(V.intro) + "</p>";
    V.steps.forEach(function (st, i) {
      if (i > cd) return;
      var a = S.conv[i];
      h += '<div class="scn"><div class="scn-where">Step ' + (i + 1) + ": " + esc(st.k) + "</div><p>" + esc(st.q) + "</p>";
      st.o.forEach(function (o, j) {
        var cls = "choice" + (a != null ? (o.g === 2 ? " is-best" : (a === j ? " is-poor" : "")) : "");
        h += '<button type="button" class="' + cls + '" data-cv="' + i + '" data-o="' + j + '"' + (a != null ? " disabled" : "") + '><span class="letter">' + "ABC".charAt(j) + "</span><span>" + esc(o.t) + "</span></button>";
      });
      if (a != null) h += '<div class="scn-fb ' + (st.o[a].g === 2 ? "best" : "poor") + '"><b>' + (st.o[a].g === 2 ? "Good choice. " : "Think again. ") + "</b>" + esc(st.o[a].f) + "</div>";
      h += "</div>";
    });
    if (cd >= V.steps.length) h += '<div class="transcript"><b>The conversation, done well:</b><ol>' + V.steps.map(function (s) { return "<li><em>" + esc(s.k) + ":</em> " + esc(s.say) + "</li>"; }).join("") + "</ol></div>";
    h += "</div>";
    h += '<div class="panel"><div class="panel-head"><h3>Look after yourself: the NHS 5 steps to mental wellbeing</h3><span class="hint">Choose at least one you’ll try this week</span></div><div class="five">';
    C.five.forEach(function (f, i) {
      h += '<button type="button" class="five-card' + (S.five[i] ? " is-on" : "") + '" data-five="' + i + '"><span class="tick">' + (S.five[i] ? "✓" : "") + "</span><strong>" + esc(f.t) + "</strong><span>" + esc(f.p) + "</span></button>";
    });
    h += "</div>" + (count(S.five) ? '<p class="pledge">Your pledge for this week: <b>' + Object.keys(S.five).map(function (k) { return C.five[k].t; }).join(", ") + "</b>.</p>" : "") + "</div>";
    h += '<div class="panel panel-note"><h3>If someone may be at risk</h3><p><b>Immediate danger: call 999 first.</b> Then Samaritans: <b>116 123</b> (free, 24/7). Text <b>SHOUT</b> to <b>85258</b>. NHS 111: choose the mental health option. Speak to Lisa through People Hub for support at G&amp;O.</p></div>';
    return h;
  }

  /* ---- Game ---- */
  function initGame() {
    if (S.game.r.length) return;
    S.game.r = C.rounds.map(function () { return { rev: {}, strikes: 0, over: false, order: null }; });
  }
  function norm(s) { return " " + s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function match(round, st, guess) {
    var g = norm(guess), toks = g.trim().split(" "), best = -1, bl = 0;
    round.a.forEach(function (a, i) {
      a.k.forEach(function (k) {
        var kk = norm(k).trim(), hit = kk.length <= 3 ? toks.indexOf(kk) >= 0 : g.indexOf(kk) >= 0;
        if (hit && kk.length > bl) { bl = kk.length; best = i; }
      });
    });
    return best;
  }
  function rGame() {
    initGame();
    var G = S.game;
    if (G.finished && G.round >= C.rounds.length) return rGameEnd();
    var round = C.rounds[G.round], st = G.r[G.round];
    var h = '<div class="fortunes"><div class="bulbs"></div><div class="fx-head"><span class="fx-brand">G&amp;O</span><span class="fx-title">FAMILY FORTUNES</span><span class="fx-score">SCORE <b id="fxScore">' + G.score + '</b></span></div>';
    h += '<div class="fx-sub">Round ' + (G.round + 1) + " of " + C.rounds.length + " · We asked 100 G&amp;O colleagues… <em>(illustrative survey, not real G&amp;O data)</em></div>";
    h += '<div class="fx-q">' + esc(round.q) + "</div>";
    h += '<div class="fx-board">';
    round.a.forEach(function (a, i) {
      var shown = st.rev[i] || st.over;
      h += '<div class="fx-slot' + (st.rev[i] ? " is-hit" : st.over ? " is-miss" : "") + '"><span class="fx-n">' + (i + 1) + "</span>" + (shown ? '<span class="fx-t">' + esc(a.t) + '</span><span class="fx-p">' + a.p + "</span>" : '<span class="fx-blank"></span>') + "</div>";
    });
    h += "</div>";
    h += '<div class="fx-strikes">' + [0, 1, 2].map(function (i) { return '<span class="xbox' + (i < st.strikes ? " on" : "") + '">✕</span>'; }).join("") + "</div>";
    if (!st.over) {
      h += '<form class="fx-form" id="fxForm" autocomplete="off"><input type="text" id="fxIn" maxlength="60" placeholder="Type your answer…" aria-label="Your guess" /><button class="btn btn-primary" type="submit">Guess</button><button class="btn btn-ghost fx-opt" type="button" id="fxOpts">' + (G.opts ? "Hide options" : "Show me options") + "</button></form>";
      if (G.opts) {
        if (!st.order) st.order = shuffle(round.a.map(function (a, i) { return { t: a.t, i: i }; }).concat(round.d.map(function (d) { return { t: d, i: -1 }; })));
        h += '<div class="fx-chips">' + st.order.map(function (o, j) { var used = o.i >= 0 && st.rev[o.i]; return '<button type="button" class="chip" data-chip="' + j + '"' + (used ? " disabled" : "") + ">" + esc(o.t) + "</button>"; }).join("") + "</div>";
      }
    }
    h += '<div class="fx-msg" id="fxMsg" aria-live="polite">' + esc(G.msg || "") + "</div>";
    if (st.over) {
      var got = 0; round.a.forEach(function (a, i) { if (st.rev[i]) got += a.p; });
      h += '<div class="fx-end"><span>Round total: <b>' + got + '</b> points</span><button type="button" class="btn btn-primary btn-lg" id="fxNext">' + (G.round === C.rounds.length - 1 ? "See my result" : "Next round") + "</button></div>";
    }
    h += '<div class="fx-x" id="fxX" aria-hidden="true">✕</div></div>';
    h += '<p class="source-note">The survey numbers are illustrative, made up for this game. They are not real G&amp;O data. Three wrong answers (three X’s) ends a round.</p>';
    return h;
  }
  function maxScore() { var m = 0; C.rounds.forEach(function (r) { r.a.forEach(function (a) { m += a.p; }); }); return m; }
  function rGameEnd() {
    var G = S.game, pct = Math.round(G.score / maxScore() * 100);
    var title = pct >= 70 ? "Top of the board!" : pct >= 40 ? "Great game!" : "Well played!";
    return '<div class="fortunes end"><div class="bulbs"></div><div class="fx-head"><span class="fx-brand">G&amp;O</span><span class="fx-title">FAMILY FORTUNES</span><span class="fx-score">SCORE <b>' + G.score + '</b></span></div><div class="trophy">★</div><h2 class="fx-big">' + title + '</h2><p class="fx-fin">You scored <b>' + G.score + "</b> out of a possible <b>" + maxScore() + "</b> points.</p><p class=\"fx-fin2\">Remember: the real prize is knowing how to spot the signs, how to start the conversation, and that Lisa is just a People Hub request away.</p><button class=\"btn btn-ghost fx-replay\" id=\"fxReplay\">Play again</button></div>";
  }
  function afterGuess(hit, st, round, points) {
    var G = S.game;
    var over = st.strikes >= 3 || count(st.rev) >= round.a.length;
    if (over) st.over = true;
    return over;
  }
  function guess(txt, forced) {
    var G = S.game, round = C.rounds[G.round], st = G.r[G.round];
    if (st.over) return;
    var i = forced != null ? forced : match(round, st, txt);
    if (forced == null && txt.trim().length < 2) { G.msg = "Type an answer first."; return paint(); }
    if (i >= 0 && st.rev[i]) { G.msg = "That one’s already on the board. Try another!"; return paint(); }
    if (i >= 0) {
      st.rev[i] = true; G.score += round.a[i].p; G.msg = "Survey says… " + round.a[i].t + "! +" + round.a[i].p; ding();
    } else {
      st.strikes++; G.msg = st.strikes >= 3 ? "Three strikes! Here are the answers." : "Sorry, not on the board."; buzz(); flashX();
    }
    if (st.strikes >= 3 || count(st.rev) >= round.a.length) st.over = true;
    G.opts = G.opts && !st.over;
    paint(true);
  }
  function flashX() { var x = $("#fxX"); if (x) { x.classList.remove("show"); void x.offsetWidth; x.classList.add("show"); } }
  function paint(keepX) {
    var x = $("#fxX"), was = x && x.classList.contains("show");
    var y = window.pageYOffset; $("#stage").innerHTML = '<div class="screen">' + rGame() + "</div>"; window.scrollTo(0, y);
    var nx = $("#fxX");
    if (keepX && was && nx) nx.classList.add("show");
    var inp = $("#fxIn"); if (inp) inp.focus();
    update();
  }

  /* ---- Quiz ---- */
  function startQuiz() {
    S.q.order = C.quiz.map(function (q) { return shuffle([{ t: q.a, c: true }].concat(q.w.map(function (w) { return { t: w, c: false }; }))); });
    S.q.i = 0; S.q.ans = {}; S.q.res = null;
  }
  function rCheck() {
    var Q = S.q;
    if (Q.passed && Q.res) return rResult();
    if (Q.passed) return rPassed();
    if (!Q.order) startQuiz();
    if (Q.res) return rResult();
    var q = C.quiz[Q.i], opts = Q.order[Q.i];
    var h = '<p class="kicker">Section 6</p><h2>Knowledge check</h2><p class="lead">12 questions. You need <b>100%</b> to pass. You can retake as many times as you need.</p>';
    h += '<div class="quiz-meta"><span class="hint">Question ' + (Q.i + 1) + " of " + C.quiz.length + '</span><div class="q-dots">' + C.quiz.map(function (_, i) { return '<span class="q-dot' + (i === Q.i ? " is-now" : Q.ans[i] != null ? " is-ans" : "") + '">' + (i + 1) + "</span>"; }).join("") + "</div></div>";
    h += '<div class="panel q-card"><div class="q-type">Question ' + (Q.i + 1) + '</div><p class="q-text">' + esc(q.q) + "</p>";
    opts.forEach(function (o, j) { h += '<button type="button" class="opt' + (Q.ans[Q.i] === j ? " is-sel" : "") + '" data-opt="' + j + '"><span class="letter">' + "ABCD".charAt(j) + "</span><span>" + esc(o.t) + "</span></button>"; });
    h += '</div><div class="quiz-nav"><button type="button" class="btn btn-ghost" id="qPrev"' + (Q.i === 0 ? " disabled" : "") + ">Previous</button>";
    if (Q.i < C.quiz.length - 1) h += '<button type="button" class="btn btn-dark" id="qNext"' + (Q.ans[Q.i] == null ? " disabled" : "") + ">Next question</button>";
    else h += '<button type="button" class="btn btn-primary" id="qSubmit"' + (count(Q.ans) < C.quiz.length ? " disabled" : "") + ">Submit answers</button>";
    return h + "</div>";
  }
  function submitQuiz() {
    var Q = S.q, right = 0, items = [];
    C.quiz.forEach(function (q, i) { var o = Q.order[i][Q.ans[i]]; var ok = o && o.c; if (ok) right++; items.push({ q: q.q, ok: ok, yours: o ? o.t : "", right: q.a, why: q.why }); });
    var pct = Math.round(right / C.quiz.length * 100);
    Q.res = { right: right, pct: pct, items: items }; Q.tries++;
    GOScorm.setValue("cmi.core.score.raw", String(pct));
    if (pct === 100) { Q.passed = true; GOScorm.setValue("cmi.core.lesson_status", "passed"); S.done.check = true; }
    else GOScorm.setValue("cmi.core.lesson_status", "incomplete");
    save();
  }
  function rResult() {
    var R = S.q.res, ok = R.pct === 100;
    var h = '<div class="result-hero ' + (ok ? "pass" : "fail") + '"><div class="badge-ring"><div><div class="pct">' + R.pct + '%</div><div class="over">' + R.right + "/" + C.quiz.length + "</div></div></div><h2>" + (ok ? "You passed. Well done!" : "Not quite there yet") + "</h2><p>" + (ok ? "You scored 100%. You know the signs, who to talk to, and how to get in touch with Lisa through People Hub." : "You need 100% to pass. Have a look at the review below, then try again. You can retake as many times as you like.") + "</p></div>";
    R.items.forEach(function (it, i) {
      if (it.ok && !ok) return;
      h += '<div class="review-item"><h3>' + (i + 1) + ". " + esc(it.q) + '</h3><span class="review-flag ' + (it.ok ? "ok" : "no") + '">' + (it.ok ? "Correct" : "Incorrect") + "</span>" + (it.ok ? "" : '<p class="ans">Your answer: ' + esc(it.yours) + "</p>") + '<p class="ans"><b>Answer:</b> ' + esc(it.right) + '</p><p class="why">' + esc(it.why) + "</p></div>";
    });
    h += ok ? '<div class="panel panel-note"><h3>Remember</h3><p>Lisa Faulkner is G&amp;O’s Mental Health First Aider. Find her through <b>Wellbeing → Speak to a Mental Health Aider</b> in People Hub. In immediate danger call <b>999</b> first; then Samaritans are on <b>116 123</b> (free, 24/7).</p></div><div style="text-align:center;margin-top:16px"><button class="btn btn-primary btn-lg" id="qFinish">Finish and close</button></div>' : '<div style="text-align:center;margin-top:16px"><button class="btn btn-primary btn-lg" id="qRetry">Retake the check</button></div>';
    if (ok) setTimeout(function () { fanfare(); confetti(); }, 200);
    return h;
  }
  function rPassed() { return '<div class="result-hero pass"><div class="badge-ring"><div><div class="pct">100%</div></div></div><h2>You have already passed</h2><p>Your 100% is recorded.</p></div><div style="text-align:center"><button class="btn btn-primary btn-lg" id="qFinish">Finish and close</button></div>'; }

  function confetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var l = document.createElement("div"); l.className = "confetti-layer"; document.body.appendChild(l);
    var cols = ["#C60231", "#1D1D1B", "#B2B2B2", "#FFFFFF", "#9E0227"];
    for (var i = 0; i < 90; i++) {
      var b = document.createElement("span"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length];
      b.style.animationDelay = Math.random() * 0.8 + "s"; b.style.animationDuration = 2 + Math.random() * 1.4 + "s"; b.style.width = 6 + Math.random() * 6 + "px"; b.style.height = 10 + Math.random() * 10 + "px"; l.appendChild(b);
    }
    setTimeout(function () { if (l.parentNode) l.parentNode.removeChild(l); }, 4200);
  }
  function exitModule() {
    if (S.q.passed) { GOScorm.setValue("cmi.core.score.raw", "100"); GOScorm.setValue("cmi.core.lesson_status", "passed"); }
    GOScorm.setValue("cmi.core.exit", S.q.passed ? "" : "suspend");
    GOScorm.commit(); GOScorm.finish();
    $("#stage").innerHTML = '<div class="screen gate panel"><h2>You can close this window.</h2><p>Your progress has been saved' + (S.q.passed ? " and your pass has been recorded" : "") + ".</p></div>";
    $("#btnNext").disabled = true; $("#btnBack").disabled = true; $("#dockNote").textContent = "Session finished.";
  }

  /* ---- events ---- */
  function bind() {
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b && !b.disabled) go(b.getAttribute("data-go")); });
    $("#btnBack").addEventListener("click", function () { var i = idx(S.section); if (i > 0) go(SECTIONS[i - 1].id); });
    $("#btnNext").addEventListener("click", function () {
      var i = idx(S.section);
      if (i === SECTIONS.length - 1) { exitModule(); return; }
      if (S.done[S.section]) go(SECTIONS[i + 1].id);
    });
    var st = $("#stage");
    st.addEventListener("click", function (e) {
      var t = e.target, b;
      if ((b = t.closest("[data-sign]"))) { S.signs[b.getAttribute("data-sign")] = 1; return render(); }
      if ((b = t.closest("[data-cont]"))) { var ci = parseInt(b.getAttribute("data-cont"), 10); S.cont[ci] = 1; S.contNow = ci; return render(); }
      if ((b = t.closest("[data-fac]"))) { S.fac[b.getAttribute("data-fac")] = b.getAttribute("data-v"); return render(); }
      if ((b = t.closest("[data-rate]"))) { S.rate[b.getAttribute("data-rate")] = parseInt(b.getAttribute("data-n"), 10); return render(); }
      if ((b = t.closest("[data-warn]"))) { var w = b.getAttribute("data-warn"); if (S.warn[w]) delete S.warn[w]; else S.warn[w] = 1; return render(); }
      if ((b = t.closest("[data-circ]"))) { var cq = b.getAttribute("data-circ"); if (S.circ[cq]) delete S.circ[cq]; else S.circ[cq] = 1; return render(); }
      if ((b = t.closest("[data-cv]"))) { S.conv[b.getAttribute("data-cv")] = parseInt(b.getAttribute("data-o"), 10); return render(); }
      if ((b = t.closest("[data-myth]"))) { S.myths[b.getAttribute("data-myth")] = b.getAttribute("data-v"); return render(); }
      if ((b = t.closest("[data-sort]"))) { S.sort[b.getAttribute("data-sort")] = b.getAttribute("data-v"); return render(); }
      if ((b = t.closest("[data-hub]"))) { S.hub = Math.max(0, Math.min(C.hubSteps.length - 1, S.hub + parseInt(b.getAttribute("data-hub"), 10))); S.hubMax = Math.max(S.hubMax, S.hub); return render(); }
      if ((b = t.closest("[data-sc]"))) { S.sc[b.getAttribute("data-sc")] = parseInt(b.getAttribute("data-o"), 10); return render(); }
      if ((b = t.closest("[data-five]"))) { var k = b.getAttribute("data-five"); if (S.five[k]) delete S.five[k]; else S.five[k] = 1; return render(); }
      if ((b = t.closest("[data-chip]"))) { var o = S.game.r[S.game.round].order[parseInt(b.getAttribute("data-chip"), 10)]; return guess(o.t, o.i); }
      if (t.closest("#fxOpts")) { S.game.opts = !S.game.opts; return paint(); }
      if (t.closest("#fxNext")) { window.scrollTo(0, 0); var G = S.game; G.msg = ""; G.opts = false; if (G.round >= C.rounds.length - 1) { G.round = C.rounds.length; G.finished = true; S.done.game = true; fanfare(); confetti(); save(); } else G.round++; return render(); }
      if (t.closest("#fxReplay")) { S.game = { round: 0, r: [], score: 0, finished: true, msg: "", opts: false }; S.game.finished = false; render(); return; }
      if ((b = t.closest("[data-opt]"))) { S.q.ans[S.q.i] = parseInt(b.getAttribute("data-opt"), 10); return render(); }
      if (t.closest("#qPrev")) { S.q.i--; return render(); }
      if (t.closest("#qNext")) { S.q.i++; return render(); }
      if (t.closest("#qSubmit")) { submitQuiz(); return render(); }
      if (t.closest("#qRetry")) { startQuiz(); return render(); }
      if (t.closest("#qFinish")) { exitModule(); return; }
    });
    st.addEventListener("submit", function (e) { if (e.target.id === "fxForm") { e.preventDefault(); var v = $("#fxIn").value; guess(v); } });
  }

  function boot() {
    GOScorm.initialize();
    restore();
    if (GOScorm.getValue("cmi.core.lesson_status") === "passed") { S.q.passed = true; SECTIONS.forEach(function (x) { S.done[x.id] = true; }); }
    bind(); render();
    window.addEventListener("beforeunload", function () { save(); GOScorm.finish(); });
  }
  boot();
})();
