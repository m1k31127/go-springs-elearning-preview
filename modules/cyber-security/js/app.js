/* G&O Springs — Cyber Security Basics: flow, sections, game wrapper, SCORM. */
(function () {
  "use strict";
  var C = window.GOContent, S = window.GOScorm, SEC = C.sections;
  var stage = document.getElementById("stage"), stepNav = document.getElementById("stepNav"), fill = document.getElementById("progressFill"), scoreVal = document.getElementById("scoreVal");
  var QA = /[?&]qa=1/.test(location.search);
  var state = { view: "title", sec: 0, done: SEC.map(function () { return false; }), gameDone: false, lives: 3, score: 0, level: 0, passed: false, reviewDone: false };
  var cur = null; // active game object
  var LEVELS = [
    { type: "office", name: "Office Sweep", blurb: "Walk the office and fix the risks before they pile up. Fix 8 risks before the clock runs out. If 6 risks are open at once, it is a breach.", cfg: { time: 75, goal: 8, every: 6.5, cap: 6, initial: 2, visitor: false } },
    { type: "phish", name: "Phishing Inbox", blurb: "Sort 8 emails into SAFE or PHISH before the timer runs out. A wrong answer or a timeout costs a life.", cfg: { count: 8, seconds: 14 } },
    { type: "office", name: "Late Shift", blurb: "Faster and busier. Fix 13 risks. Watch the front door: visitors may tailgate in. Challenge them.", cfg: { time: 75, goal: 13, every: 4.8, cap: 7, initial: 2, visitor: true } },
    { type: "phish", name: "Phish Storm", blurb: "12 emails and less time. Look at the sender, the link, the urgency and the attachment.", cfg: { count: 12, seconds: 9 } }
  ];

  /* ---------- tiny helpers ---------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function heart(on) { return '<svg class="heart' + (on ? "" : " off") + '" viewBox="0 0 9 8" aria-hidden="true"><path fill="currentColor" d="M1 0h2v1h1v1h1V1h1V0h2v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/></svg>'; }

  /* ---------- sound ---------- */
  var sound = false, actx = null;
  function beep(f, d, type, v) {
    if (!sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain(); o.type = type || "square"; o.frequency.value = f; g.gain.value = v || .04;
      o.connect(g); g.connect(actx.destination); o.start(); g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + d); o.stop(actx.currentTime + d);
    } catch (e) {}
  }
  function sfx(n) { if (n === "ok") { beep(660, .08); setTimeout(function () { beep(990, .1); }, 70); } else if (n === "bad") { beep(150, .25, "sawtooth"); } else if (n === "alert") { beep(420, .06); } else if (n === "win") { [523, 659, 784, 1046].forEach(function (f, i) { setTimeout(function () { beep(f, .15); }, i * 110); }); } }
  document.getElementById("btnSound").addEventListener("click", function () { sound = !sound; this.textContent = "Sound: " + (sound ? "on" : "off"); this.setAttribute("aria-pressed", sound); sfx("ok"); });

  /* ---------- SCORM ---------- */
  function save() {
    S.setValue("cmi.suspend_data", JSON.stringify({ s: state.done.map(function (d) { return d ? 1 : 0; }), g: state.gameDone ? 1 : 0 }));
    S.setValue("cmi.core.lesson_location", state.view === "sec" ? String(state.sec) : state.view);
    if (!state.passed && S.getValue("cmi.core.lesson_status") !== "passed") S.setValue("cmi.core.lesson_status", "incomplete");
    S.commit();
  }
  function restore() {
    try { var d = JSON.parse(S.getValue("cmi.suspend_data") || "{}"); if (d.s) state.done = SEC.map(function (_, i) { return !!d.s[i]; }); state.gameDone = !!d.g; } catch (e) {}
    if (S.getValue("cmi.core.lesson_status") === "passed") { state.passed = true; state.gameDone = true; state.reviewDone = true; state.done = SEC.map(function () { return true; }); }
  }
  function complete() {
    state.passed = true; state.gameDone = true; state.reviewDone = true;
    S.setValue("cmi.core.score.min", "0"); S.setValue("cmi.core.score.max", "100"); S.setValue("cmi.core.score.raw", "100");
    S.setValue("cmi.core.lesson_status", "passed"); S.setValue("cmi.core.exit", "logout");
    S.setValue("cmi.suspend_data", JSON.stringify({ s: SEC.map(function () { return 1; }), g: 1 }));
    S.commit();
  }

  /* ---------- nav ---------- */
  function unlockedSec(i) { for (var k = 0; k < i; k++) if (!state.done[k]) return false; return true; }
  function allSecDone() { return state.done.every(Boolean); }
  function renderNav() {
    stepNav.innerHTML = "";
    SEC.forEach(function (s, i) {
      var b = el("button", "step" + (state.view === "sec" && state.sec === i ? " on" : "") + (state.done[i] ? " done" : ""), '<span class="n">' + (state.done[i] ? "&#10003;" : (i + 1)) + "</span>" + esc(s.short));
      b.type = "button"; b.disabled = !unlockedSec(i);
      b.addEventListener("click", function () { go("sec", i); });
      stepNav.appendChild(b);
    });
    var gb = el("button", "step game" + (state.view === "game" || state.view === "gameintro" ? " on" : "") + (state.gameDone ? " done" : ""), '<span class="n">' + (state.gameDone ? "&#10003;" : "&#9654;") + "</span>Game");
    gb.type = "button"; gb.disabled = !allSecDone();
    gb.addEventListener("click", function () { go("gameintro"); });
    stepNav.appendChild(gb);
    var rb = el("button", "step" + (state.view === "review" ? " on" : "") + (state.reviewDone ? " done" : ""), '<span class="n">' + (state.reviewDone ? "&#10003;" : "?") + "</span>Final check");
    rb.type = "button"; rb.disabled = !state.gameDone;
    rb.addEventListener("click", function () { go("review"); });
    stepNav.appendChild(rb);
    var n = state.done.filter(Boolean).length + (state.gameDone ? LEVELS.length : Math.min(state.level, LEVELS.length)) + (state.reviewDone ? 1 : 0);
    fill.style.width = Math.round(n / (SEC.length + LEVELS.length + 1) * 100) + "%";
    scoreVal.textContent = state.score;
  }
  function killGame() { if (cur) { cur.stop(); cur = null; } }
  function go(view, i) {
    killGame(); state.view = view; if (i != null) state.sec = i;
    renderNav(); stage.scrollTop = 0; window.scrollTo(0, 0);
    ({ title: renderTitle, sec: renderSection, gameintro: renderGameIntro, game: renderGame, review: renderReview, pass: renderPass })[view]();
    save();
  }

  /* ---------- title ---------- */
  function renderTitle() {
    var started = state.done.some(Boolean);
    stage.className = "stage stage-title";
    stage.innerHTML =
      '<section class="hero" style="background-image:linear-gradient(100deg,rgba(10,10,9,.95) 35%,rgba(10,10,9,.55)),url(assets/img/hero.jpg)">' +
      '<div class="hero-in"><div class="kicker">Cyber security &middot; about 20 minutes</div>' +
      "<h1>Cyber Security<br><span>Basics</span></h1>" +
      '<p class="lead">Eight short sections, a retro security game, then a final knowledge check. Plan for about 20 minutes. You need every knowledge question right (retries allowed) and to clear all four game levels to pass.</p>' +
      '<div class="parts"><div class="part"><b>Part 1 &middot; about 14 min</b>Why it matters, locking screens, doors, tailgating, files and USB sticks, phishing, passwords, reporting.</div>' +
      '<div class="part"><b>Part 2 &middot; about 6 min</b>Walk the office, fix the risks, sort the inbox. Score points, keep your lives. Then a short final check.</div></div>' +
      '<button type="button" class="btn btn-primary" id="goStart">' + (started ? "Continue" : "Start training") + '<i class="arr"></i></button></div></section>';
    document.getElementById("goStart").addEventListener("click", function () {
      if (allSecDone()) return go("gameintro");
      var i = 0; while (i < SEC.length - 1 && state.done[i]) i++; go("sec", i);
    });
  }

  /* ---------- sections ---------- */
  function renderSection() {
    var s = SEC[state.sec], i = state.sec;
    stage.className = "stage";
    var actDone = state.done[i], qOK = state.done[i];
    stage.innerHTML = "";
    var wrap = el("div", "wrap");
    wrap.appendChild(el("div", "sec-banner", '<div class="sb-img" style="background-image:url(' + s.photo + ')"></div><div class="sb-txt"><div class="kicker">' + s.kicker + ' of ' + SEC.length + ' &middot; about ' + s.mins + ' min</div><h2>' + esc(s.title) + "</h2></div>"));
    var body = el("div", "sec-body");
    body.appendChild(el("p", "lead", esc(s.lead)));
    if (s.points.length > 1 || (s.points[0] && s.activity.type === "keys")) { var ul = el("ul", "pts"); s.points.forEach(function (p) { ul.appendChild(el("li", "", esc(p))); }); body.appendChild(ul); }
    var actBox = el("div", "activity"), qBox = el("div", "qbox" + (actDone ? "" : " hidden"));
    body.appendChild(actBox); body.appendChild(qBox);
    var nav = el("div", "navrow");
    var back = el("button", "btn btn-ghost", "Back"); back.type = "button"; back.addEventListener("click", function () { go(i === 0 ? "title" : "sec", i === 0 ? null : i - 1); });
    var next = el("button", "btn btn-primary", (i === SEC.length - 1 ? "Start the game" : "Next section") + '<i class="arr"></i>'); next.type = "button"; next.disabled = !state.done[i];
    next.addEventListener("click", function () { if (i === SEC.length - 1) go("gameintro"); else go("sec", i + 1); });
    var note = el("span", "lock-note", state.done[i] ? "" : "Finish the activity and answer every question correctly to continue.");
    nav.appendChild(back); nav.appendChild(note); nav.appendChild(next);
    body.appendChild(nav); wrap.appendChild(body); stage.appendChild(wrap);

    function unlockQ() { qBox.classList.remove("hidden"); }
    function allQ() { state.done[i] = true; next.disabled = false; note.textContent = ""; renderNav(); save(); next.classList.add("pulse"); }
    buildQuestions(qBox, s.questions, allQ, state.done[i]);
    var a = s.activity;
    if (a.type === "keys") actKeys(actBox, unlockQ);
    else if (a.type === "sort") actSort(actBox, a, unlockQ);
    else if (a.type === "order") actOrder(actBox, a, unlockQ);
    else if (a.type === "cards") actCards(actBox, a.cards, unlockQ);
    else actEmail(actBox, unlockQ);
    if (state.done[i]) actBox.dataset.revisit = "1";
  }

  function actCards(box, cards, onDone) {
    var seen = 0, grid = el("div", "cards");
    box.appendChild(el("div", "act-title", "Tap each card <span class='cnt'>0 / " + cards.length + "</span>"));
    cards.forEach(function (c, k) {
      var b = el("button", "flip", '<span class="f-front"><b>' + (k + 1) + "</b>" + esc(c[0]) + '</span><span class="f-back"><b>' + esc(c[0]) + "</b>" + esc(c[1]) + "</span>");
      b.type = "button";
      b.addEventListener("click", function () { if (!b.classList.contains("on")) { b.classList.add("on"); seen++; box.querySelector(".cnt").textContent = seen + " / " + cards.length; sfx("ok"); if (seen === cards.length) onDone(); } });
      grid.appendChild(b);
    });
    box.appendChild(grid);
    if (state.done[state.sec]) { Array.prototype.forEach.call(grid.children, function (b) { b.classList.add("on"); }); seen = cards.length; box.querySelector(".cnt").textContent = seen + " / " + cards.length; onDone(); }
  }

  function actSort(box, a, onDone) {
    var left = a.items.length, list = el("div", "sortlist");
    box.appendChild(el("div", "act-title", "Sort each one <span class='cnt'>0 / " + a.items.length + "</span>"));
    a.items.forEach(function (it) {
      var row = el("div", "sortrow", '<div class="st-t">' + esc(it[0]) + '</div><div class="st-b"><button type="button" class="sb sb-y">' + esc(a.yes) + '</button><button type="button" class="sb sb-n">' + esc(a.no) + '</button></div><div class="st-fb"></div>');
      var done = false;
      function pick(ans) {
        if (done) return;
        if (ans === it[1]) { done = true; row.classList.add("ok"); row.querySelector(".st-fb").innerHTML = "<b>" + esc(it[1] ? a.yes : a.no) + ".</b> " + esc(it[2]); Array.prototype.forEach.call(row.querySelectorAll(".sb"), function (b) { b.disabled = true; }); sfx("ok"); left--; box.querySelector(".cnt").textContent = (a.items.length - left) + " / " + a.items.length; if (!left) onDone(); }
        else { row.classList.remove("bad"); void row.offsetWidth; row.classList.add("bad"); row.querySelector(".st-fb").textContent = "Not quite. Think again."; sfx("bad"); }
      }
      row.querySelector(".sb-y").addEventListener("click", function () { pick(1); });
      row.querySelector(".sb-n").addEventListener("click", function () { pick(0); });
      list.appendChild(row);
      if (state.done[state.sec]) { done = true; row.classList.add("ok"); row.querySelector(".st-fb").innerHTML = "<b>" + esc(it[1] ? a.yes : a.no) + ".</b> " + esc(it[2]); Array.prototype.forEach.call(row.querySelectorAll(".sb"), function (b) { b.disabled = true; }); left--; }
    });
    box.appendChild(list);
    if (state.done[state.sec]) { box.querySelector(".cnt").textContent = a.items.length + " / " + a.items.length; onDone(); }
  }

  function actOrder(box, a, onDone) {
    var n = a.steps.length, next = 0, order = n === 4 ? [2, 0, 3, 1] : a.steps.map(function (_, i) { return i; }).reverse();
    box.appendChild(el("div", "act-title", "Tap the steps in the right order <span class='cnt'>0 / " + n + "</span>"));
    var list = el("div", "orderlist"); box.appendChild(list);
    order.forEach(function (idx) {
      var b = el("button", "ostep", '<span class="on-n"></span>' + esc(a.steps[idx][0]) + '<em></em>'); b.type = "button";
      b.addEventListener("click", function () {
        if (b.classList.contains("set")) return;
        if (idx === next) { b.classList.add("set"); b.querySelector(".on-n").textContent = next + 1; b.querySelector("em").textContent = a.steps[idx][1]; next++; sfx("ok"); box.querySelector(".cnt").textContent = next + " / " + n; if (next === n) onDone(); }
        else { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); sfx("bad"); }
      });
      list.appendChild(b);
      if (state.done[state.sec]) { b.classList.add("set"); b.querySelector(".on-n").textContent = idx + 1; b.querySelector("em").textContent = a.steps[idx][1]; }
    });
    if (state.done[state.sec]) { box.querySelector(".cnt").textContent = n + " / " + n; onDone(); }
  }

  function actKeys(box, onDone) {
    box.innerHTML =
      '<div class="act-title">Try it: lock the screen</div><div class="keys-act">' +
      '<div class="monitor"><div class="screen" id="kScreen"><div class="desk-ui"><i></i><i></i><i></i><div class="doc"><b>Customer drawing</b><span></span><span></span><span></span></div><div class="mail">New email &bull; Quality</div></div>' +
      '<div class="lockui"><svg viewBox="0 0 24 24" width="64" height="64"><rect x="5" y="11" width="14" height="10" rx="2" fill="#3ddc84"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="#3ddc84" stroke-width="2.4"/></svg><b>LOCKED</b><span>Only you can sign back in</span></div></div><div class="stand"></div></div>' +
      '<div class="kb"><p>Press both keys: click <b>Win</b>, then <b>L</b>.</p><div class="keycaps"><button type="button" class="key" id="kWin">&#8862; Win</button><span>+</span><button type="button" class="key" id="kL">L</button></div>' +
      '<button type="button" class="btn btn-ghost sm" id="kReset">Unlock and try again</button><p class="mac">On a Mac: Control + Command + Q.</p></div></div>';
    var win = box.querySelector("#kWin"), l = box.querySelector("#kL"), sc = box.querySelector("#kScreen");
    function check() { if (win.classList.contains("down") && l.classList.contains("down")) { sc.classList.add("locked"); sfx("ok"); onDone(); } }
    win.addEventListener("click", function () { win.classList.toggle("down"); check(); });
    l.addEventListener("click", function () { l.classList.toggle("down"); check(); });
    box.querySelector("#kReset").addEventListener("click", function () { win.classList.remove("down"); l.classList.remove("down"); sc.classList.remove("locked"); });
    if (state.done[state.sec]) { onDone(); }
  }

  function actEmail(box, onDone) {
    var m = C.email, found = {};
    box.innerHTML =
      '<div class="act-title">Find the 4 warning signs <span class="cnt">0 / 4</span></div><div class="mail-act"><div class="mailwin">' +
      '<div class="mw-bar"><i></i><i></i><i></i> Inbox</div>' +
      '<div class="mw-row"><b>From</b><button type="button" class="spot" data-s="sender">' + esc(m.from) + '<em></em></button></div>' +
      '<div class="mw-row"><b>Subject</b><span>' + esc(m.subject) + "</span></div>" +
      '<div class="mw-body"><p>' + esc(m.lines[0]) + '</p><p>We have detected a problem with your mailbox. <button type="button" class="spot" data-s="urgent">Verify your account within 10 minutes or it will be closed.<em></em></button></p>' +
      '<p><button type="button" class="spot" data-s="link">Click here to verify: http://springs-secure-login.example/verify<em></em></button></p><p>See the attached form.</p>' +
      '<button type="button" class="spot att" data-s="attach">&#128206; ' + esc(m.attach) + "<em></em></button></div></div>" +
      '<div class="tipbox" id="tipbox"><b>Tap a flashing spot</b><p>Each one shows why it is a warning sign.</p></div></div>';
    var cnt = box.querySelector(".cnt"), tip = box.querySelector("#tipbox");
    function reveal(id, btn) {
      var sp = m.spots.filter(function (s) { return s.id === id; })[0];
      tip.innerHTML = "<b>" + esc(sp.label) + "</b><p>" + esc(sp.tip) + "</p>"; btn.classList.add("found");
      if (!found[id]) { found[id] = 1; sfx("ok"); }
      var n = Object.keys(found).length; cnt.textContent = n + " / 4"; if (n === 4) onDone();
    }
    Array.prototype.forEach.call(box.querySelectorAll(".spot"), function (b) { b.addEventListener("click", function () { reveal(b.dataset.s, b); }); });
    if (state.done[state.sec]) { Array.prototype.forEach.call(box.querySelectorAll(".spot"), function (b) { b.classList.add("found"); }); found = { a: 1, b: 1, c: 1, d: 1 }; cnt.textContent = "4 / 4"; onDone(); }
  }

  function buildQuestions(box, qs, onAll, already) {
    var okN = 0;
    qs.forEach(function (q, qi) {
      var card = el("div", "q"), opts = el("div", "opts");
      card.appendChild(el("div", "q-n", "Knowledge check " + (qi + 1) + " of " + qs.length));
      card.appendChild(el("h3", "", esc(q.q)));
      var fbk = el("div", "q-fb"); var solved = false;
      q.o.forEach(function (t, oi) {
        var b = el("button", "opt", '<span class="ol">' + "ABCD".charAt(oi) + "</span>" + esc(t)); b.type = "button";
        b.addEventListener("click", function () {
          if (solved) return;
          if (oi === q.a) { solved = true; b.classList.add("right"); Array.prototype.forEach.call(opts.children, function (x) { x.disabled = true; }); fbk.className = "q-fb ok"; fbk.innerHTML = "<b>Correct.</b> " + esc(q.why); sfx("ok"); okN++; if (okN === qs.length) onAll(); }
          else { b.classList.add("wrong"); b.disabled = true; fbk.className = "q-fb bad"; fbk.innerHTML = "<b>Not quite.</b> Have another go."; sfx("bad"); }
        });
        opts.appendChild(b);
      });
      card.appendChild(opts); card.appendChild(fbk); box.appendChild(card);
      if (already) { solved = true; opts.children[q.a].classList.add("right"); Array.prototype.forEach.call(opts.children, function (x) { x.disabled = true; }); fbk.className = "q-fb ok"; fbk.innerHTML = "<b>Correct.</b> " + esc(q.why); okN++; }
    });
  }

  /* ---------- game ---------- */
  function renderGameIntro() {
    stage.className = "stage stage-game";
    state.lives = 3; if (!state.gameDone) { state.level = Math.min(state.level, LEVELS.length - 1); }
    stage.innerHTML =
      '<div class="crt"><div class="g-card g-title"><div class="g-logo"><img src="assets/logo-white.svg" alt="G&O Springs" width="120"></div>' +
      '<h2 class="px">SECURITY<br>SWEEP</h2><p class="g-sub">Part 2 &middot; Prove it</p>' +
      '<div class="how"><div><b>Office levels</b>Move: arrow keys / WASD, or tap the office. FIX: Space or E, or the FIX button. Walk up to a flashing risk and fix it.</div>' +
      '<div><b>Inbox levels</b>Decide SAFE or PHISH before the timer ends. Keys: &larr; or S for safe, &rarr; or P for phish.</div>' +
      '<div><b>Rules</b>3 lives. 4 levels. Clear them all to pass the module. P pauses the office.</div></div>' +
      '<button type="button" class="btn btn-primary px-btn" id="gStart">PRESS START</button></div></div>';
    document.getElementById("gStart").addEventListener("click", function () { state.level = 0; state.score = 0; state.lives = 3; go("game"); });
  }

  function renderGame() { playLevel(); }

  function overlay(root, html, btnLabel, onClick, extraClass) {
    var o = el("div", "g-overlay " + (extraClass || ""), '<div class="g-card">' + html + '<button type="button" class="btn btn-primary px-btn" id="ovBtn">' + btnLabel + "</button></div>");
    root.appendChild(o);
    var b = o.querySelector("#ovBtn"); b.focus();
    function go1() { window.removeEventListener("keydown", kk); o.remove(); onClick(); }
    function kk(e) { if (e.key === "Enter") { e.preventDefault(); go1(); } }
    window.addEventListener("keydown", kk); b.addEventListener("click", go1);
  }

  function playLevel() {
    killGame();
    var L = LEVELS[state.level], startScore = state.score;
    stage.className = "stage stage-game";
    stage.innerHTML = "";
    var crt = el("div", "crt"); stage.appendChild(crt);
    var hud = el("div", "g-hud"); crt.appendChild(hud);
    var field = el("div", "g-field"); crt.appendChild(field);
    var toast = el("div", "g-toast", "&nbsp;"); crt.appendChild(toast);
    var lastH = null;
    function setHud(h) {
      lastH = h;
      var hearts = ""; for (var k = 0; k < 3; k++) hearts += heart(k < state.lives);
      var mid = L.type === "office" ? '<div class="h-box"><i>TIME</i><b class="' + (h.time <= 15 ? "warn" : "") + '">' + h.time + 's</b></div><div class="h-box"><i>FIXED</i><b>' + h.fixed + "/" + h.goal + '</b></div><div class="h-box meter"><i>RISK</i><div class="mt"><div style="width:' + Math.min(100, h.active / h.cap * 100) + '%" class="' + (h.active >= h.cap - 1 ? "hot" : "") + '"></div></div></div>'
        : '<div class="h-box"><i>EMAIL</i><b>' + h.n + "/" + h.total + '</b></div><div class="h-box"><i>STREAK</i><b>' + h.streak + "</b></div>";
      hud.innerHTML = '<div class="h-box h-lvl"><i>LEVEL ' + (state.level + 1) + "/4</i><b>" + esc(L.name.toUpperCase()) + '</b></div>' + mid + '<div class="h-box"><i>LIVES</i><span class="hearts">' + hearts + '</span></div><div class="h-box"><i>SCORE</i><b>' + (startScore + (h.score || 0)) + "</b></div>";
      scoreVal.textContent = startScore + (h.score || 0);
    }
    function say(t, k) { toast.className = "g-toast " + (k || ""); toast.textContent = t; }
    setHud({ time: L.cfg.time || 0, fixed: 0, goal: L.cfg.goal || 0, active: 0, cap: L.cfg.cap || 1, score: 0, n: 0, total: L.cfg.count || 0, streak: 0 });
    renderNav();

    overlay(crt, '<div class="g-kick">LEVEL ' + (state.level + 1) + " OF 4</div><h2 class=\"px sm\">" + esc(L.name.toUpperCase()) + "</h2><p>" + esc(L.blurb) + "</p>", "START", begin);

    function lose(msg, title, already) {
      if (!already) state.lives--;
      var over = state.lives <= 0;
      if (over) { sfx("bad"); }
      setHud({ time: 0, fixed: 0, goal: L.cfg.goal || 0, active: 0, cap: 1, score: 0 });
      overlay(crt, '<div class="g-kick bad">' + (over ? "GAME OVER" : title) + "</div><p>" + esc(msg) + "</p><p>" + (over ? "You are out of lives. Start this level again with 3 fresh lives." : "You have " + state.lives + " " + (state.lives === 1 ? "life" : "lives") + " left. Try again.") + "</p>", "TRY AGAIN", function () { if (over) state.lives = 3; state.score = startScore; playLevel(); }, "bad");
    }
    function win(res) {
      state.score = startScore + res.score; scoreVal.textContent = state.score; sfx("win");
      state.level++; renderNav();
      if (state.level >= LEVELS.length) {
        state.gameDone = true; save(); renderNav();
        overlay(crt, '<div class="g-kick ok">ALL LEVELS CLEARED</div><h2 class="px sm">ACCESS GRANTED</h2><p>Final game score: <b>' + state.score + "</b>. One last step: a short final knowledge check.</p>", "FINAL CHECK", function () { go("review"); }, "ok");
      } else {
        save();
        overlay(crt, '<div class="g-kick ok">LEVEL CLEAR</div><h2 class="px sm">+' + res.score + "</h2><p>Score so far: <b>" + state.score + "</b>. Next up: " + esc(LEVELS[state.level].name) + ".</p>", "NEXT LEVEL", function () { playLevel(); }, "ok");
      }
    }

    function begin() {
      if (L.type === "office") {
        var cv = el("canvas", "g-canvas"); cv.setAttribute("aria-label", "Office game board"); field.appendChild(cv);
        var pad = el("div", "dpad", '<button type="button" data-k="ArrowUp" class="u">&#9650;</button><button type="button" data-k="ArrowLeft" class="l">&#9664;</button><button type="button" data-k="ArrowRight" class="r">&#9654;</button><button type="button" data-k="ArrowDown" class="d">&#9660;</button><button type="button" class="fixbtn" id="fixBtn">FIX</button>');
        crt.appendChild(pad);
        var game = new window.GOOffice(cv, L.cfg, {
          onHud: setHud, onToast: say, sfx: sfx,
          onEnd: function (r) {
            game.stop(); cur = null;
            if (r.result === "win") win(r);
            else lose(r.result === "breach" ? "Too many risks were left open at once. That is how breaches happen." : "Time ran out before you had fixed enough risks.", r.result === "breach" ? "SECURITY BREACH" : "TIME UP");
          }
        });
        cur = game; game.start(); cv.focus && cv.setAttribute("tabindex", "0");
        say("Walk up to a flashing risk and press Space (or FIX).", "info");
        Array.prototype.forEach.call(pad.querySelectorAll("[data-k]"), function (b) {
          var k = b.dataset.k, on = function (e) { e.preventDefault(); game.press(k, true); }, off = function (e) { e.preventDefault(); game.press(k, false); };
          b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointerleave", off); b.addEventListener("pointercancel", off);
        });
        pad.querySelector("#fixBtn").addEventListener("click", function () { game.fix(); });
        if (QA) window.__qa = { game: game, type: "office" };
      } else {
        var box = el("div", "g-phish"); field.appendChild(box);
        var ph = new window.GOPhish(box, L.cfg, {
          onHud: function (h) { setHud(h); },
          loseLife: function () { state.lives--; setHud(lastH); return state.lives; },
          sfx: sfx,
          onEnd: function (r) {
            ph.stop(); cur = null;
            if (r.result === "win") win(r); else lose("You ran out of lives in the inbox. Slow down and check each sender, link, urgency and attachment.", "INBOX LOCKED", true);
          }
        });
        cur = ph; ph.start(); say("SAFE or PHISH? Check the sender, link, urgency and attachment.", "info");
        if (QA) window.__qa = { game: ph, type: "phish" };
      }
    }
  }

  /* ---------- final review ---------- */
  function renderReview() {
    killGame(); stage.className = "stage";
    stage.innerHTML = "";
    var wrap = el("div", "wrap");
    wrap.appendChild(el("div", "sec-banner", '<div class="sb-img" style="background-image:url(assets/img/floor.jpg)"></div><div class="sb-txt"><div class="kicker">Final check &middot; about 2 min</div><h2>Final knowledge check</h2></div>'));
    var body = el("div", "sec-body");
    body.appendChild(el("p", "lead", "Six quick questions to finish. Every one must be answered correctly. You can have as many tries as you need."));
    var qBox = el("div", "qbox"); body.appendChild(qBox);
    var nav = el("div", "navrow"), fin = el("button", "btn btn-primary", 'Finish<i class="arr"></i>'); fin.type = "button"; fin.disabled = !state.reviewDone;
    nav.appendChild(el("span", "lock-note", "Answer every question correctly to finish.")); nav.appendChild(fin); body.appendChild(nav);
    wrap.appendChild(body); stage.appendChild(wrap);
    buildQuestions(qBox, C.review, function () { state.reviewDone = true; fin.disabled = false; fin.classList.add("pulse"); renderNav(); }, state.reviewDone);
    fin.addEventListener("click", function () { complete(); go("pass"); });
  }

  /* ---------- pass ---------- */
  function renderPass() {
    killGame(); stage.className = "stage";
    stage.innerHTML =
      '<div class="wrap"><section class="pass"><div class="pass-badge"><div><b>100%</b><span>PASSED</span></div></div>' +
      '<div class="kicker">Module complete</div><h2>Cyber Security Basics: done</h2>' +
      '<p class="lead">You answered every knowledge question correctly, cleared all four game levels and passed the final check. Thank you for helping keep G&amp;O Springs safe.</p>' +
      '<div class="pass-grid"><div><b>8 / 8</b><span>Sections complete</span></div><div><b>4 / 4</b><span>Game levels cleared</span></div><div><b>' + state.score + '</b><span>Game score</span></div></div>' +
      '<div class="remember"><h3>Remember</h3><ul><li>Lock your screen: Win + L.</li><li>Challenge tailgaters, politely.</li><li>Clear desk, secure disposal, no unknown USB sticks.</li><li>Sender, link, urgency, attachment.</li><li>Report to IT straight away.</li></ul></div>' +
      '<p class="fine">Your result has been recorded. You can close this window.</p>' +
      '<button type="button" class="btn btn-ghost" id="replay">Replay the game</button></section></div>';
    document.getElementById("replay").addEventListener("click", function () { state.level = 0; state.lives = 3; state.score = 0; go("game"); });
    S.commit();
  }

  /* ---------- boot ---------- */
  window.addEventListener("beforeunload", function () { if (!state.passed) S.setValue("cmi.core.exit", "suspend"); S.commit(); S.finish(); });
  window.addEventListener("pagehide", function () { S.finish(); });
  S.initialize(); restore();
  var loc = S.getValue("cmi.core.lesson_location");
  var ready = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("8px 'Press Start 2P'"), document.fonts.load("16px Raleway")]).catch(function () {}) : Promise.resolve();
  ready.then(function () {
    if (state.passed) { state.level = 4; go("pass"); }
    else if (state.gameDone) go("review");
    else go("title");
  });
  if (QA) window.__goState = state;
})();
