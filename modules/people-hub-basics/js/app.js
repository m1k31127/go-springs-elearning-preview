/* G&O Springs — People Hub Basics player */
(function () {
  "use strict";
  var C = window.GO_CONTENT, S = window.GOScorm;
  var SECTIONS = [
    { id: "welcome", label: "Meet Steve" },
    { id: "what", label: "What it is" },
    { id: "tour", label: "Home & holiday" },
    { id: "access", label: "Who sees what" },
    { id: "practice", label: "Practice" },
    { id: "check", label: "What would you do?" },
    { id: "quiz", label: "Quiz" }
  ];
  var TASKS = [
    { t: "Sign in as Alex", role: "Colleague", steps: [{ a: "signin", h: "Press the red Sign in button. Your work email and password are already filled in for this practice." }] },
    { t: "Check how much holiday you can still book", role: "Colleague", steps: [{ a: "stat-avail", h: "Look at the My holiday card on Home and press the Available to book figure." }] },
    { t: "Request 2 days off", role: "Colleague", steps: [{ a: "req-open", h: "Press Request holiday on the My holiday card." }, { a: "req-submit", h: "Read the quote (what it uses, what’s left and who approves it), then press Submit request." }] },
    { t: "Update an emergency contact", role: "Colleague", steps: [{ a: "nav-myhr", h: "Open My HR from the menu on the left." }, { a: "ec-send", h: "Scroll to Emergency contacts and press Send for approval." }] },
    { t: "Open a document HR has shared", role: "Colleague", steps: [{ a: "doc-open", h: "In My documents, press the title of the document to open it." }] },
    { t: "Sign out. It’s a shared PC!", role: "Colleague", steps: [{ a: "signout", h: "Sign out is at the top right of the screen." }] },
    { t: "Sign in as Chris, Alex’s line manager", role: "Manager", steps: [{ a: "signin", h: "Press Sign in to go in as the manager." }] },
    { t: "Check the team calendar for clashes", role: "Manager", steps: [{ a: "nav-calendar", h: "Under My team on the left, open Team calendar." }, { a: "cal-cell", h: "Press the highlighted request on Alex’s row to check it against the team." }] },
    { t: "Approve Alex’s holiday request", role: "Manager", steps: [{ a: "nav-approvals", h: "Under My team on the left, open Approvals." }, { a: "approve", h: "Check the dates, the amount and the remaining balance, then press Approve." }] }
  ];
  var st = {
    sec: "welcome", done: {}, opened: {}, notOpened: {}, flipped: {}, sorted: {}, sortMiss: 0, tourSeen: {}, bal: {}, tf: {},
    sim: { task: 0, step: 0, who: "alex", screen: "login", req: false, ec: false, approved: false, msg: null },
    scn: {}, quiz: { i: 0, ans: {}, sub: false, passed: false, pct: 0, tries: 0 }
  };
  var stage = document.getElementById("stage"), dock = document.getElementById("steveDock");
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function idx(id) { for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return i; return 0; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function steveHTML(cls) {
    return '<div class="steve ' + (cls || "") + '" aria-hidden="true"><img class="body" src="assets/img/steve-body.png" alt=""><img class="hand" src="assets/img/steve-hand.png" alt=""><i class="lid l"></i><i class="lid r"></i></div>';
  }
  var typeTimer = null;
  function typeInto(el, text, done) {
    clearInterval(typeTimer); var i = 0; el.innerHTML = '<span class="caret"></span>';
    var stv = el.closest(".steve-stack, .steve-dock, .hero-in"); var fig = stv && $(".steve", stv);
    if (fig) fig.classList.add("talking");
    typeTimer = setInterval(function () {
      i += 2; el.innerHTML = esc(text.slice(0, i)) + (i < text.length ? '<span class="caret"></span>' : "");
      if (i >= text.length) { clearInterval(typeTimer); if (fig) fig.classList.remove("talking"); if (done) done(); }
    }, 22);
  }
  function say(text, mood, cls) {
    dock.innerHTML = '<div class="bubble ' + (mood || "") + '"><span class="who">Steve</span><span class="txt"></span></div>' + steveHTML("small " + (cls || ""));
    dock.classList.add("show"); typeInto($(".txt", dock), text);
  }
  function hideDock() { dock.classList.remove("show"); dock.innerHTML = ""; }

  /* ---------- SCORM ---------- */
  function save() {
    try { S.setValue("cmi.suspend_data", JSON.stringify({ d: st.done, s: st.sec }).slice(0, 4000)); S.setValue("cmi.core.lesson_location", st.sec); S.commit(); } catch (e) {}
  }
  function restore() {
    try { var o = JSON.parse(S.getValue("cmi.suspend_data") || "null"); if (o && o.d) { st.done = o.d; } } catch (e) {}
  }

  /* ---------- Shell ---------- */
  function req(id) {
    if (id === "welcome") return true;
    if (id === "what") return Object.keys(st.opened).length >= C.can.length && Object.keys(st.notOpened).length >= C.notIn.length;
    if (id === "tour") return Object.keys(st.tourSeen).length >= C.tour.length && Object.keys(st.bal).length >= C.balance.length && Object.keys(st.tf).length >= C.tf.length;
    if (id === "access") return Object.keys(st.flipped).length >= 4 && Object.keys(st.sorted).length >= C.menuItems.length;
    if (id === "practice") return st.sim.task >= TASKS.length;
    if (id === "check") return Object.keys(st.scn).length >= C.scenarios.length;
    if (id === "quiz") return st.quiz.passed;
  }
  function unlocked(id) { var k = idx(id); for (var i = 0; i < k; i++) if (!st.done[SECTIONS[i].id]) return false; return true; }
  function refresh() {
    if (req(st.sec)) st.done[st.sec] = true;
    var n = 0; SECTIONS.forEach(function (s) { if (st.done[s.id]) n++; });
    $("#progressFill").style.width = Math.round(n / SECTIONS.length * 100) + "%";
    $("#stepNav").innerHTML = SECTIONS.map(function (s, i) {
      return '<button class="stepbtn ' + (s.id === st.sec ? "active " : "") + (st.done[s.id] ? "done" : "") + '" data-go="' + s.id + '"' + (unlocked(s.id) ? "" : " disabled") + '><span class="n">' + (st.done[s.id] ? "✓" : i + 1) + "</span>" + s.label + "</button>";
    }).join("");
    var k = idx(st.sec), next = $("#btnNext");
    $("#btnBack").style.visibility = k === 0 ? "hidden" : "visible";
    next.style.visibility = k === SECTIONS.length - 1 ? "hidden" : "visible";
    next.disabled = !st.done[st.sec];
    $("#dockNote").textContent = st.done[st.sec] ? (k === SECTIONS.length - 1 ? "" : "Section complete. Carry on when you’re ready") : lockMsg();
    save();
  }
  function lockMsg() {
    return { what: "Open all 9 cards to continue", tour: "Explore all 4 hotspots, match the 4 terms and answer all 6 statements", access: "Flip at least 4 role cards and sort every menu item", practice: "Finish all practice tasks to continue", check: "Answer every situation to continue", quiz: "Score 100% to pass" }[st.sec] || "";
  }
  function go(id) {
    if (!unlocked(id)) return; st.sec = id; hideDock(); clearInterval(typeTimer);
    stage.innerHTML = ""; window.scrollTo(0, 0);
    R[id](); refresh(); stage.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]"); if (b && !b.disabled) go(b.getAttribute("data-go"));
  });
  $("#btnNext").onclick = function () { var k = idx(st.sec); if (k < SECTIONS.length - 1) go(SECTIONS[k + 1].id); };
  $("#btnBack").onclick = function () { var k = idx(st.sec); if (k > 0) go(SECTIONS[k - 1].id); };

  var R = {};
  /* ---------- Welcome ---------- */
  R.welcome = function () {
    stage.innerHTML = '<section class="hero fade-in"><div class="hero-bg" style="background-image:url(assets/img/office.jpg)"></div><div class="hero-in">' +
      '<div class="hero-text"><div class="kicker" style="color:#fff">People Hub · Basics</div><h1>Your guide to <em>People Hub</em></h1>' +
      '<p class="lead">What People Hub is, what it does and how to use it, followed by a hands-on practice in a safe copy of the system.</p>' +
      '<div class="chips"><span class="chip">For colleagues &amp; managers</span><span class="chip">About 20 minutes</span><span class="chip">100% pass mark</span></div>' +
      '<button class="btn btn-primary" data-go="what" id="startBtn">Let’s go</button></div>' +
      '<div class="steve-stack"><div class="bubble" id="wBubble"><span class="who">Steve Boyd · Managing Director</span><span class="txt"></span></div>' + steveHTML("waving") + '</div></div></section>';
    st.done.welcome = true;
    setTimeout(function () { typeInto($("#wBubble .txt"), C.steve.welcome); }, 400);
    var s = $(".hero .steve"); s.addEventListener("click", function () { s.classList.remove("waving"); void s.offsetWidth; s.classList.add("waving"); });
    s.style.pointerEvents = "auto"; s.style.cursor = "pointer"; s.title = "Give Steve a wave";
  };
  /* ---------- What ---------- */
  R.what = function () {
    var h = '<div class="fade-in"><div class="kicker">Section 2</div><h2>What is People Hub?</h2><p class="lead">The G&amp;O People Hub is the company’s internal system for people, holiday, onboarding and, in a later release, learning and competence. What you see depends on your role.</p>' +
      '<h3 style="margin-top:26px">What you can do in it <span class="chip light" id="cnt1">0 / ' + C.can.length + '</span></h3><div class="grid g3">';
    C.can.forEach(function (c, i) { h += '<button class="reveal" data-can="' + i + '"><span class="tick">✓</span><div class="ic">' + c.ic + '</div><h3>' + esc(c.t) + '</h3><div class="tap">Tap to reveal</div><div class="more">' + esc(c.d) + "</div></button>"; });
    h += '</div><div class="split" style="margin-top:30px"><div><h3>What isn’t in People Hub <span class="chip light" id="cnt2">0 / ' + C.notIn.length + '</span></h3><div class="grid">';
    C.notIn.forEach(function (c, i) { h += '<button class="reveal notin" data-not="' + i + '" style="min-height:0"><span class="tick">✓</span><div class="ic">' + c.ic + '</div><h3 style="color:#fff">' + esc(c.t) + '</h3><div class="tap">Tap to reveal</div><div class="more">' + esc(c.d) + "</div></button>"; });
    h += '</div></div><div class="photo" style="min-height:420px;background-image:url(assets/img/factory.jpg)"><div class="cap">Office, factory floor or on the move. People Hub works on your own computer, tablet or phone.</div></div></div></div>';
    stage.innerHTML = h; say(C.steve.what);
    $$("[data-can]").forEach(function (b) { b.onclick = function () { b.classList.add("open"); st.opened[b.dataset.can] = 1; $("#cnt1").textContent = Object.keys(st.opened).length + " / " + C.can.length; refresh(); cheer(); }; });
    $$("[data-not]").forEach(function (b) { b.onclick = function () { b.classList.add("open"); st.notOpened[b.dataset.not] = 1; $("#cnt2").textContent = Object.keys(st.notOpened).length + " / " + C.notIn.length; refresh(); cheer(); }; });
    function cheer() { if (req("what")) say("Nice one. You’ve opened them all! Press Continue.", "good", "waving"); }
  };
  /* ---------- Tour ---------- */
  R.tour = function () {
    var h = '<div class="fade-in"><div class="kicker">Section 3</div><h2>Home and your holiday</h2><p class="lead">After you sign in you land on Home. Press each numbered hotspot to find out what it does.</p>' +
      '<div class="split"><div class="browser"><div class="browser-bar"><i></i><i></i><i></i><div class="url">People Hub · Home</div></div><div class="tourwrap"><div class="hub-body" style="background:#f7f7f6"><h2>Good morning, Alex</h2><div class="date">Thursday, 3 December 2026 · <span class="chip sample">Sample data</span></div>' +
      '<div class="card tz" style="display:flex;gap:26px;font-size:13px"><span><b style="font-size:22px">7</b> days left</span><span><b style="font-size:22px">1</b> item due</span><span>Next day off <b>14 Jan</b></span><button class="hbtn" style="margin-left:auto">Request holiday</button></div>' +
      '<div class="hcols"><div class="card tz"><div class="card-h">Your areas</div><div class="tiles"><div class="tile">My HR</div><div class="tile">My holiday</div><div class="tile">Notifications</div></div></div><div><div class="card tz"><div class="card-h">What’s due</div><div class="row">Holiday decision <span class="pill">1</span></div></div><div class="card tz"><div class="card-h">Announcements</div><div style="font-size:12px">📌 Sample announcement</div></div></div></div></div>' +
      C.tour.map(function (t, i) { return '<button class="hs" data-hs="' + i + '" aria-label="' + esc(t.t) + '">' + (i + 1) + "</button>"; }).join("") + '</div></div>' +
      '<div class="panel" id="tourInfo"><div class="kicker">Hotspots <span id="hsCount">0 / ' + C.tour.length + '</span></div><h3>Press a number on the screen</h3><p style="color:var(--muted)">Each hotspot explains part of Home.</p></div></div>' +
      '<div class="panel" style="margin-top:26px"><h3>Read your balance</h3><p style="margin:0 0 12px;color:var(--muted)">Match each figure on My holiday to what it means: tap a figure, then tap its meaning.</p><div class="g2 grid"><div class="grid" id="balT"></div><div class="grid" id="balD"></div></div></div>' +
      '<div class="panel" style="margin-top:26px"><h3>True or false?</h3><p style="margin:0 0 12px;color:var(--muted)">Requesting, changing and cancelling time off.</p><div class="grid g2" id="tfBox"></div></div></div>';
    stage.innerHTML = h; say(C.tourSay);
    $$("[data-hs]").forEach(function (b) { b.onclick = function () { var t = C.tour[b.dataset.hs]; st.tourSeen[b.dataset.hs] = 1; b.classList.add("seen"); $$(".tz").forEach(function (z, i) { z.classList.toggle("lit", i == b.dataset.hs); });
      $("#tourInfo").innerHTML = '<div class="kicker">Hotspot ' + (+b.dataset.hs + 1) + ' · <span>' + Object.keys(st.tourSeen).length + " / " + C.tour.length + "</span></div><h3>" + esc(t.t) + "</h3><p>" + esc(t.d) + "</p>"; refresh(); }; });
    var selT = null;
    C.balance.forEach(function (b, i) { var x = document.createElement("button"); x.className = "opt"; x.innerHTML = "<b>" + esc(b.t) + "</b>"; x.dataset.i = i; x.onclick = function () { if (st.bal[i]) return; $$("#balT .opt").forEach(function (y) { y.classList.remove("sel"); }); x.classList.add("sel"); selT = i; }; $("#balT").appendChild(x); });
    shuffle(C.balance.map(function (b, i) { return i; })).forEach(function (i) { var x = document.createElement("button"); x.className = "opt"; x.textContent = C.balance[i].d; x.onclick = function () {
      if (selT === null) { say("Tap a figure on the left first.", "bad"); return; }
      if (selT === i) { st.bal[i] = 1; x.classList.add("right"); $('#balT .opt[data-i="' + i + '"]').classList.remove("sel"); $('#balT .opt[data-i="' + i + '"]').classList.add("right"); selT = null; say(Object.keys(st.bal).length >= C.balance.length ? "All matched. Remember, Awaiting approval still reduces what you can book." : "That’s a match!", "good"); refresh(); }
      else { x.classList.add("wrong", "shake"); setTimeout(function () { x.classList.remove("wrong", "shake"); }, 600); say("Not that one. Try again.", "bad"); } }; $("#balD").appendChild(x); });
    C.tf.forEach(function (q, i) { var p = document.createElement("div"); p.className = "reveal"; p.style.minHeight = "0"; p.innerHTML = "<h3 style=\"font-size:16px\">" + esc(q.q) + '</h3><div style="display:flex;gap:8px;margin-top:10px"><button class="btn btn-ghost" data-v="1">True</button><button class="btn btn-ghost" data-v="0">False</button></div>';
      $$("[data-v]", p).forEach(function (b) { b.onclick = function () { if (st.tf[i]) return; var ok = (b.dataset.v === "1") === q.a; var fb = $(".fb", p) || p.appendChild(document.createElement("div"));
        if (ok) { st.tf[i] = 1; fb.className = "fb good"; fb.textContent = "✓ " + q.fb; b.style.background = "var(--ok-bg)"; b.style.borderColor = "var(--ok)"; say("Correct!", "good"); } else { fb.className = "fb bad"; fb.textContent = "Not quite. Think again."; say("Hmm, have another think about that one.", "bad"); } refresh(); }; });
      $("#tfBox").appendChild(p); });
  };
  /* ---------- Access ---------- */
  R.access = function () {
    var h = '<div class="fade-in"><div class="kicker">Section 4</div><h2>Who sees what</h2><p class="lead">What you can do is set by your roles. The left-hand menu is built just for you: it only shows areas that are switched on and that your role may open.</p><div class="grid g4">';
    C.roles.forEach(function (r, i) { h += '<button class="flip" data-flip="' + i + '"><div class="flip-in"><div class="face front"><b>' + esc(r.t) + '</b><span>Flip ↻</span></div><div class="face back"><b>' + esc(r.t) + "</b>" + esc(r.d) + "</div></div></button>"; });
    h += '</div><div class="panel" style="margin-top:28px"><h3>Sort the menu</h3><p style="margin:0;color:var(--muted)">Drag each item into the menu group where you’d find it, or tap an item and then tap a group. <span class="score-line" id="sortScore"></span></p><div class="sort-items" id="pool"></div><div class="bins">';
    C.groups.forEach(function (g) { h += '<div class="bin" data-bin="' + g.id + '"><h3>' + esc(g.t) + "</h3><small>" + esc(g.s) + '</small><div class="in"></div></div>'; });
    h += "</div></div></div>";
    stage.innerHTML = h; say(C.steve.access);
    $$("[data-flip]").forEach(function (b) { b.onclick = function () { b.classList.toggle("on"); st.flipped[b.dataset.flip] = 1; refresh(); }; });
    var pool = $("#pool"), sel = null;
    shuffle(C.menuItems.map(function (m, i) { return i; })).forEach(function (i) {
      if (st.sorted[i]) return;
      var t = document.createElement("button"); t.className = "tok"; t.textContent = C.menuItems[i].t; t.draggable = true; t.dataset.i = i;
      t.onclick = function () { $$(".tok.sel").forEach(function (x) { x.classList.remove("sel"); }); sel = t; t.classList.add("sel"); };
      t.ondragstart = function (e) { sel = t; e.dataTransfer.setData("text/plain", i); };
      pool.appendChild(t);
    });
    Object.keys(st.sorted).forEach(function (i) { place(i); });
    function place(i) { var it = C.menuItems[i], b = $('[data-bin="' + it.g + '"] .in'); var d = document.createElement("span"); d.className = "tok"; d.textContent = "✓ " + it.t; b.appendChild(d); }
    function drop(bin) {
      if (!sel) { say("Pick a menu item first, then choose its group.", "bad"); return; }
      var i = sel.dataset.i, it = C.menuItems[i];
      if (it.g === bin.dataset.bin) { st.sorted[i] = 1; sel.remove(); place(i); sel = null; refresh(); upd();
        if (req("access")) say("Spot on! Remember: if a screen is missing, it’s usually your role, or the module is switched off.", "good", "waving");
      } else { st.sortMiss++; var s = sel; s.classList.add("shake"); setTimeout(function () { s.classList.remove("shake"); }, 400); say("Not quite. “" + it.t + "” lives somewhere else. Have another go.", "bad"); }
    }
    function upd() { $("#sortScore").textContent = Object.keys(st.sorted).length + " / " + C.menuItems.length + " sorted"; }
    upd();
    $$(".bin").forEach(function (b) {
      b.onclick = function () { drop(b); };
      b.ondragover = function (e) { e.preventDefault(); b.classList.add("over"); };
      b.ondragleave = function () { b.classList.remove("over"); };
      b.ondrop = function (e) { e.preventDefault(); b.classList.remove("over"); drop(b); };
    });
  };
  /* ---------- Practice sim ---------- */
  var NAME = { alex: { n: "Alex Morgan", i: "AM", r: "Employee" }, chris: { n: "Chris Patel", i: "CP", r: "Line Manager" } };
  function cur() { var t = TASKS[st.sim.task]; return t ? t.steps[st.sim.step] : null; }
  R.practice = function () {
    stage.innerHTML = '<div class="fade-in"><div class="kicker">Section 5 · Hands-on</div><h2>Practise in People Hub</h2><p class="lead">A safe practice copy of People Hub with sample data. Complete each task. The pulsing red outline appears if you ask for a hint.</p>' +
      '<div class="sim-wrap"><aside class="tasklist" id="tasks"></aside><div class="browser"><div class="browser-bar"><i></i><i></i><i></i><div class="url">People Hub · practice copy</div></div><div id="hub"></div></div></div></div>';
    say(C.steve.practice); drawTasks(); drawHub();
  };
  function drawTasks() {
    var h = '<h3>Your tasks</h3><div class="sub">' + Math.min(st.sim.task, TASKS.length) + " of " + TASKS.length + " done</div>";
    TASKS.forEach(function (t, i) { var c = i < st.sim.task ? "done" : i === st.sim.task ? "cur" : ""; h += '<div class="task ' + c + '"><span class="d">' + (i < st.sim.task ? "✓" : i + 1) + "</span><div><span class=\"role\">" + t.role + "</span>" + esc(t.t) + "</div></div>"; });
    if (st.sim.task < TASKS.length) h += '<button class="hint-btn" id="hintBtn">💡 Show me where</button>';
    $("#tasks").innerHTML = h;
    var hb = $("#hintBtn"); if (hb) hb.onclick = function () { var c = cur(); say(c.h); var el = $('[data-act="' + c.a + '"]'); if (el) { el.classList.add("hot", "pulse"); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); } };
  }
  function nav(a, label, on) { return '<button class="navi ' + (on ? "on" : "") + '" data-act="' + a + '">' + label + "</button>"; }
  function drawHub() {
    var s = st.sim, h = "", m = s.msg; s.msg = null;
    if (s.screen === "login" || s.screen === "signing") {
      var who = s.who === "alex" ? "alex.morgan" : "chris.patel";
      h = '<div class="login"><div class="box"><img src="assets/logo.svg" alt="G&amp;O Springs"><h3 style="margin:0 0 4px">People Hub</h3><p style="font-size:12px;color:#777;margin:0 0 16px">Sign in with the work email HR set up for you.</p>' +
        '<div class="field"><label>Work email</label><input value="' + who + '@springs.aero" readonly></div>' +
        '<div class="field"><label>Password</label><input type="password" value="practice-only" readonly aria-label="Password (hidden)"></div>' +
        '<button class="hbtn" style="width:100%;padding:11px" data-act="signin">' + (s.screen === "signing" ? "Signing in…" : "Sign in") + "</button>" +
        '<p style="font-size:11px;color:#888;margin:12px 0 0">Forgotten your password? Ask HR to reset it.</p><div style="margin-top:10px"><span class="chip sample">Sample data</span></div></div></div>';
      $("#hub").innerHTML = h; bind(); return;
    }
    if (s.screen === "out") {
      $("#hub").innerHTML = '<div class="login"><div class="box" style="text-align:center"><img src="assets/logo.svg" alt="" style="margin:0 auto 12px"><h3>You’ve signed out</h3><p style="font-size:13px;color:#666">Good habit on a shared device.</p><button class="hbtn" data-act="relogin">Continue as manager →</button></div></div>';
      bind(); return;
    }
    var u = NAME[s.who], mgr = s.who === "chris";
    var pending = s.req && !s.approved ? 1 : 0;
    h = '<div class="hub"><aside class="hub-side"><div class="hub-brand"><div class="lg"><img src="assets/favicon.svg" alt=""></div><div><b>People Hub</b><small>G&amp;O Springs</small></div></div>' +
      '<div class="navgrp">Me</div>' + nav("nav-home", "Home", s.screen === "home") + nav("nav-myhr", "My HR", s.screen === "myhr") + nav("nav-holiday", "My holiday", s.screen === "holiday") + nav("nav-notif", "Notifications", false) +
      (mgr ? '<div class="navgrp">My team</div>' + nav("nav-approvals", "Approvals" + (pending ? ' <span class="pill" style="float:right">' + pending + "</span>" : ""), s.screen === "approvals") + nav("nav-calendar", "Team calendar", s.screen === "calendar") : "") +
      '</aside><div class="hub-main"><div class="hub-top"><span class="chip sample">Sample data</span><span class="sp"></span><button class="bell" data-act="bell">🔔' + (mgr && pending ? '<span class="dot">1</span>' : "") + '</button><div class="avatar">' + u.i + '</div><div class="who">' + u.n + "<small>" + u.r + '</small></div><button class="linkbtn" data-act="signout">Sign out</button></div><div class="hub-body">';
    h += screen(s, u);
    h += "</div></div>" + (m ? '<div class="toast">' + esc(m) + "</div>" : "") + "</div>";
    $("#hub").innerHTML = h; bind();
  }
  function holidayCard(s) {
    var avail = s.req ? 5 : 7;
    return '<div class="card"><div class="card-h">My holiday 2026 <button class="hbtn" data-act="req-open">Request holiday</button></div>' +
      '<div class="stats"><button class="stat" data-act="stat-avail"><b>' + avail + '</b> days<small>Available to book</small></button><div class="stat"><b>28</b> days<small>Entitlement this year</small></div><div class="stat"><b>5</b> days<small>Taken so far</small></div></div>' +
      '<div class="barline"><span style="width:39%;background:#b9b9b6"></span><span style="width:18%;background:var(--charcoal)"></span><span style="width:' + (s.req ? 25 : 18) + '%;background:var(--red)"></span></div>' +
      '<div style="font-size:11px;color:#777;margin-top:6px">■ Bank holidays &amp; shutdown · <b style="color:var(--charcoal)">■</b> Approved · <b style="color:var(--red)">■</b> Awaiting approval</div></div>';
  }
  function screen(s, u) {
    var first = u.n.split(" ")[0];
    if (s.screen === "home") {
      return "<h2>Good morning, " + first + '</h2><div class="date">Thursday, 3 December 2026</div><div class="hcols"><div>' +
        (s.who === "alex" ? holidayCard(s) : '<div class="card"><div class="card-h">My team today</div><div class="row">Open approvals <span class="pill">' + (s.req && !s.approved ? 1 : 0) + '</span></div><div class="row">People off today <span class="pill ok">0</span></div></div>') +
        '<div class="card"><div class="card-h">Your areas</div><div class="tiles"><button class="tile" data-act="nav-myhr">My HR<small>Record &amp; documents</small></button><button class="tile" data-act="nav-holiday">My holiday<small>Balance &amp; requests</small></button><button class="tile" data-act="nav-notif">Notifications<small>Updates for you</small></button></div></div></div>' +
        '<div><div class="card"><div class="card-h">What’s due</div>' + (s.req && s.who === "alex" ? '<div class="row">Holiday 14–15 Jan <span class="pill ' + (s.approved ? "ok" : "") + '">' + (s.approved ? "Approved" : "Awaiting approval") + "</span></div>" : '<div style="font-size:13px;color:#777">You’re all caught up.</div>') + '</div>' +
        '<div class="card"><div class="card-h">Announcements</div><div style="font-size:13px;color:#555">📌 Welcome to People Hub. (Sample announcement)</div></div></div></div>';
    }
    if (s.screen === "holiday" || s.screen === "reqform") {
      var form = s.screen === "reqform" ? '<div class="card"><div class="card-h">Request time off</div><div class="hcols"><div><div class="field"><label>Reason</label><select><option>Annual leave</option></select></div><div class="field"><label>First day off</label><input value="14/01/2027" readonly></div><div class="field"><label>Last day off</label><input value="15/01/2027" readonly></div><div class="field"><label>Note for your manager (optional)</label><input value="Family visit" readonly></div></div><div><div class="quote"><b>Your quote</b><br>This uses <b>2 days</b>.<br>You’ll have <b>5 days</b> left to book.<br>Goes to <b>Chris Patel</b> (your reports-to) for approval.</div><p style="font-size:11px;color:#777">Time off is booked in full days. There are no half days.</p><button class="hbtn" data-act="req-submit">Submit request</button></div></div></div>' : "";
      return '<h2>My holiday</h2><div class="date">Holiday year 2026</div>' + form + holidayCard(s) +
        '<div class="card"><div class="card-h">Upcoming holiday</div>' + (s.req ? '<div class="row">14 Jan 2027 – 15 Jan 2027 · 2 days <span class="pill ' + (s.approved ? "ok" : "") + '">' + (s.approved ? "Approved" : "Awaiting approval") + "</span></div>" : '<div style="font-size:13px;color:#777">Nothing booked yet.</div>') + "</div>";
    }
    if (s.screen === "myhr") {
      return '<h2>My HR</h2><div class="date">Your employment record as HR holds it</div><div class="hcols"><div><div class="card"><div class="card-h">Employment</div><div class="row">Department <b>Production</b></div><div class="row">Job title <b>Operator</b></div><div class="row">Reports to <b>Chris Patel</b></div><div class="row">Contracted hours <b>37.5</b></div></div>' +
        '<div class="card"><div class="card-h">Emergency contacts ' + (s.ec ? '<span class="pill">Waiting for HR</span>' : "") + '</div><div class="field"><label>Contact 1 · Name</label><input value="Jamie Morgan" readonly></div><div class="field"><label>Relationship</label><input value="Partner" readonly></div><div class="field"><label>Phone</label><input value="07700 900123" readonly></div><button class="hbtn" data-act="ec-send"' + (s.ec ? " disabled" : "") + ">" + (s.ec ? "Sent to HR ✓" : "Send for approval") + '</button> <button class="hbtn sec" data-act="askhr">Ask HR to correct something else</button></div></div>' +
        '<div><div class="card"><div class="card-h">My documents</div><div class="row"><button class="linkbtn" style="color:var(--red);padding:0" data-act="doc-open">📄 Colleague Handbook</button><span style="font-size:11px;color:#888">Policy</span></div><div class="row"><button class="linkbtn" style="padding:0" data-act="doc-other">📄 Statement of terms</button><span style="font-size:11px;color:#888">Contract</span></div><p style="font-size:11px;color:#888;margin:8px 0 0">Downloads are audited.</p></div><div class="card" style="font-size:12px;color:#666">Payslips aren’t in People Hub. Ask HR or payroll.</div></div></div>';
    }
    if (s.screen === "approvals") {
      return '<h2>Approvals</h2><div class="date">Requests waiting for you</div><div class="card">' + (s.approved ? '<div class="row">Alex Morgan · 14–15 Jan 2027 · 2 days <span class="pill ok">Approved</span></div>' :
        '<div class="card-h">Alex Morgan · Annual leave</div><div class="row">Dates <b>14 Jan 2027 – 15 Jan 2027</b></div><div class="row">Amount <b>2 days</b></div><div class="row">Remaining balance after this <b>5 days</b></div><div class="row">Team calendar <b>No clashes</b></div><div class="field" style="margin-top:10px"><label>Comment</label><input value="Enjoy your break" readonly></div><button class="hbtn ok" data-act="approve">Approve</button> <button class="hbtn sec" data-act="decline">Decline</button>') + "</div>";
    }
    if (s.screen === "calendar") {
      var days = ["Mon 11", "Tue 12", "Wed 13", "Thu 14", "Fri 15"], ppl = [["Alex Morgan", [3, 4]], ["Taylor Brooks", [0]], ["Jordan Reid", []]];
      var g = '<div class="h"></div>' + days.map(function (d) { return '<div class="h">' + d + "</div>"; }).join("");
      ppl.forEach(function (p, pi) { g += '<div class="h">' + p[0] + "</div>"; days.forEach(function (d, di) { var off = p[1].indexOf(di) > -1; g += off ? '<div class="off"' + (pi === 0 && di === 3 ? ' data-act="cal-cell"' : "") + ">" + (pi === 0 && !s.approved ? "Requested" : "Off") + "</div>" : "<div></div>"; }); });
      return '<h2>Team calendar</h2><div class="date">January 2027 · your reporting line</div><div class="card"><div class="cal">' + g + "</div></div>";
    }
    return "";
  }
  function bind() { $$("#hub [data-act]").forEach(function (el) { el.onclick = function (e) { e.preventDefault(); act(el.dataset.act); }; }); }
  function act(a) {
    var s = st.sim, c = cur();
    if (a === "relogin" && s.screen === "out") { s.who = "chris"; s.screen = "login"; drawHub(); return; }
    if (!c) return;
    if (a !== c.a) {
      var tip = { "nav-notif": "Notifications shows updates for you, but that isn’t this task.", "bell": "That’s your notifications bell. Not this time!", "decline": "If you decline, add a comment. This request is fine though, so let’s approve it.", "askhr": "That route is for other corrections, like job title. For contacts, use Send for approval.", "doc-other": "Close! The task asks for the Colleague Handbook." }[a];
      say((tip ? tip + " " : "Not quite. ") + c.h, "bad"); return;
    }
    // correct
    if (a === "signin") { s.screen = "signing"; drawHub(); setTimeout(function () { s.screen = "home"; s.msg = "Signed in as " + NAME[s.who].n; adv("You’re in! This is Home: holiday remaining, What’s due and announcements."); }, 700); return; }
    var good = "";
    if (a === "stat-avail") { s.msg = "7 days available to book"; good = "Spot on: 7 days available to book. Requests awaiting approval still reduce what you can book."; }
    if (a === "req-open") { s.screen = "reqform"; good = "Check the on-screen quote before you submit."; }
    if (a === "req-submit") { s.req = true; s.screen = "holiday"; s.msg = "Request sent to Chris Patel"; good = "Sent! It’s awaiting approval by your reports-to. You can withdraw it while it’s undecided."; }
    if (a === "nav-myhr") { s.screen = "myhr"; good = "This is your record. Now find Emergency contacts."; }
    if (a === "ec-send") { s.ec = true; s.msg = "Sent to HR for approval"; good = "Sent to HR. You can watch it under Waiting for HR, and withdraw it while it’s pending."; }
    if (a === "doc-open") { s.msg = "Opening Colleague Handbook…"; good = "Opened. Downloads are audited, and an empty list just means nothing has been shared yet."; }
    if (a === "signout") { s.screen = "out"; good = "Always sign out on a shared or borrowed device. Now let’s look from the manager’s side."; }
    if (a === "nav-approvals") { s.screen = "approvals"; good = "Here’s Alex’s request with dates, amount and balance."; }
    if (a === "approve") { s.approved = true; s.msg = "Approved. Alex has been told"; good = "Approved, with a comment. Add one especially if you ever decline."; }
    if (a === "nav-calendar") { s.screen = "calendar"; good = "The calendar shows who in your scope is off, including bank holidays and shutdown."; }
    if (a === "cal-cell") { s.msg = "No clashes for 14–15 Jan"; good = "No clashes. Alex’s request is safe to approve."; }
    adv(good);
  }
  function adv(msg) {
    var s = st.sim, t = TASKS[s.task];
    s.step++; if (s.step >= t.steps.length) { s.task++; s.step = 0; }
    if (s.task >= TASKS.length) { msg = "That’s every task done. You’ve used People Hub as a colleague and as a manager. Great work!"; burst(); }
    drawHub(); drawTasks(); say(msg, "good", s.task >= TASKS.length ? "cheer" : ""); refresh();
  }
  /* ---------- Check ---------- */
  R.check = function () {
    var h = '<div class="fade-in"><div class="kicker">Section 6</div><h2>What would you do?</h2><p class="lead">Five everyday situations. Pick the best answer, then read the feedback.</p><div class="split"><div class="grid" id="scns"></div><div class="photo" style="min-height:520px;background-image:url(assets/img/operator.jpg);position:sticky;top:150px"><div class="cap">Using People Hub well keeps your record right and your requests moving.</div></div></div></div>';
    stage.innerHTML = h; say(C.steve.check);
    var box = $("#scns");
    C.scenarios.forEach(function (sc, i) {
      var p = document.createElement("div"); p.className = "panel";
      p.innerHTML = '<div class="kicker">Situation ' + (i + 1) + "</div><h3>" + esc(sc.q) + '</h3><div class="scn">' + sc.o.map(function (o, j) { return '<button class="opt" data-j="' + j + '">' + esc(o) + "</button>"; }).join("") + "</div>";
      box.appendChild(p);
      $$(".opt", p).forEach(function (b) { b.onclick = function () {
        var j = +b.dataset.j; $$(".opt", p).forEach(function (x) { x.classList.remove("wrong"); });
        var fb = $(".fb", p) || p.appendChild(document.createElement("div"));
        if (j === sc.a) { b.classList.add("right"); fb.className = "fb good"; fb.textContent = "✓ " + sc.fb; st.scn[i] = 1; $$(".opt", p).forEach(function (x) { x.disabled = true; }); say(Object.keys(st.scn).length >= C.scenarios.length ? "All five sorted. On to the quiz!" : "Exactly right.", "good", "waving"); }
        else { b.classList.add("wrong"); fb.className = "fb bad"; fb.textContent = "Not the best choice. Try again."; say("Hmm, think again. What would keep you and your record safe?", "bad"); }
        refresh(); }; });
    });
  };
  /* ---------- Quiz ---------- */
  var order = null;
  R.quiz = function () {
    var q = st.quiz;
    if (q.passed) return result();
    if (!order) order = shuffle(C.quiz.map(function (x, i) { return i; }));
    if (q.sub) return result();
    var k = order[q.i], item = C.quiz[k];
    var dots = order.map(function (x, i) { return "<i class=\"" + (i === q.i ? "on" : q.ans[order[i]] != null ? "done" : "") + "\"></i>"; }).join("");
    stage.innerHTML = '<div class="fade-in" style="max-width:820px;margin:0 auto"><div class="qhead"><div class="kicker">Quiz · question ' + (q.i + 1) + " of " + order.length + '</div><div class="dots">' + dots + '</div></div><div class="panel"><h2 style="font-size:26px">' + esc(item.q) + '</h2><div class="scn" id="opts"></div><div style="display:flex;justify-content:space-between;margin-top:20px"><button class="btn btn-ghost" id="qPrev">Previous</button><button class="btn btn-primary" id="qNext" disabled>' + (q.i === order.length - 1 ? "Submit answers" : "Next question") + "</button></div></div></div>";
    if (q.i === 0) say(C.steve.quiz);
    var opts = $("#opts");
    item.o.forEach(function (o, j) { var b = document.createElement("button"); b.className = "opt" + (q.ans[k] === j ? " sel" : ""); b.textContent = o; b.onclick = function () { q.ans[k] = j; $$(".opt", opts).forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); $("#qNext").disabled = false; }; opts.appendChild(b); });
    $("#qNext").disabled = q.ans[k] == null;
    $("#qPrev").style.visibility = q.i === 0 ? "hidden" : "visible";
    $("#qPrev").onclick = function () { q.i--; R.quiz(); };
    $("#qNext").onclick = function () { if (q.i < order.length - 1) { q.i++; R.quiz(); } else submit(); };
  };
  function submit() {
    var q = st.quiz, right = 0; C.quiz.forEach(function (it, i) { if (q.ans[i] === it.a) right++; });
    q.pct = Math.round(right / C.quiz.length * 100); q.sub = true; q.tries++; q.passed = q.pct === 100;
    S.setValue("cmi.core.score.raw", String(q.pct));
    S.setValue("cmi.core.lesson_status", q.passed ? "passed" : "failed");
    S.commit(); refresh(); result();
  }
  function result() {
    var q = st.quiz;
    if (q.passed) {
      stage.innerHTML = '<div class="hero fade-in" style="min-height:440px"><div class="hero-bg" style="background-image:url(assets/img/machine.jpg)"></div><div class="hero-in"><div class="hero-text"><div class="kicker" style="color:#fff">Module complete</div><h1>You’ve <em>passed</em>!</h1><p class="lead">Score: <b style="color:#fff">' + q.pct + '%</b>. You know what People Hub is, what it does, and how to use it day to day.</p><div class="chips"><span class="chip">✓ What it is</span><span class="chip">✓ Home &amp; holiday</span><span class="chip">✓ Who sees what</span><span class="chip">✓ Hands-on practice</span><span class="chip">✓ Quiz 100%</span></div><p style="color:#bbb;font-size:13px">Your result has been recorded. You can now close this window.</p></div><div class="steve-stack"><div class="bubble"><span class="who">Steve</span><span class="txt" id="pTxt"></span></div>' + steveHTML("cheer jump") + "</div></div></div>";
      typeInto($("#pTxt"), C.steve.pass); burst(); hideDock(); return;
    }
    var rows = C.quiz.map(function (it, i) { var ok = q.ans[i] === it.a; return '<div class="row" style="font-size:14px"><span>' + (ok ? "✅" : "❌") + " " + esc(it.q) + "</span></div>"; }).join("");
    stage.innerHTML = '<div class="fade-in" style="max-width:820px;margin:0 auto"><div class="panel result"><div class="kicker" style="justify-content:center">Not quite there</div><div class="big">' + q.pct + '%</div><p class="lead" style="margin:10px auto">You need 100% to pass. Check the questions marked ❌, then try again. There’s no limit on attempts.</p><div style="text-align:left;margin:18px 0">' + rows + '</div><button class="btn btn-primary" id="retry">Try again</button></div></div>';
    say("So close! Have another look and try again.", "bad");
    $("#retry").onclick = function () { q.sub = false; q.i = 0; q.ans = {}; order = null; R.quiz(); };
  }
  function burst() {
    var c = document.createElement("div"); c.className = "confetti"; var cols = ["#C60231", "#1D1D1B", "#ffffff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < 90; i++) { var p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length]; p.style.animationDelay = Math.random() * 0.8 + "s"; p.style.animationDuration = 2 + Math.random() * 1.6 + "s"; c.appendChild(p); }
    document.body.appendChild(c); setTimeout(function () { c.remove(); }, 4200);
  }
  /* ---------- boot ---------- */
  S.initialize(); restore();
  if (S.getValue("cmi.core.lesson_status") === "passed") { st.quiz.passed = true; st.quiz.pct = 100; SECTIONS.forEach(function (s) { st.done[s.id] = true; }); st.sim.task = TASKS.length; }
  window.addEventListener("beforeunload", function () { if (!st.quiz.passed) S.setValue("cmi.core.exit", "suspend"); S.finish(); });
  window.GO_PHB = { st: st, go: go };
  go("welcome");
})();
