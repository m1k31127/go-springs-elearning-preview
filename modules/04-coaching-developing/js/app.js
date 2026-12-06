/* G&O Springs — Management & Leadership · Module 4: Coaching & Developing People — player */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "rate", l: "Honest self-rating" }, { id: "styles", l: "Coach or instruct" },
    { id: "cot", l: "Game: Coach or Tell?" }, { id: "s1", l: "Repeat error" }, { id: "grow", l: "Game: GROW Builder" },
    { id: "needs", l: "Development needs" }, { id: "s2", l: "Future team leaders" }, { id: "s3", l: "One-to-ones" },
    { id: "plan", l: "Game: Plan the 1:1" }, { id: "quiz", l: "Quiz" }, { id: "after", l: "Before & after" }, { id: "commit", l: "My commitments" }
  ];
  var S = { sec: 0, done: {}, r1: [0, 0, 0, 0, 0, 0, 0, 0], r2: [0, 0, 0, 0, 0, 0, 0, 0], open: {}, g1: -1, g2: -1, g3: -1,
    sp: { s1: [], s2: [], s3: [] }, rf: { s1: "", s2: "", s3: "" }, cm: { st: "", sp: "", kp: "", a: ["", "", ""], d: ["", "", ""] },
    passed: false, attempts: 0, best: 0 };
  var Q = null, saveT = null, sel = null, timers = [];
  var RATE_L = ["", "Rarely", "Sometimes", "Often", "Usually", "Always"];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clearTimers() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; }

  /* ---------- SCORM persistence ---------- */
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    var o = { s: S.sec, d: d, r1: S.r1.join(""), r2: S.r2.join(""), op: Object.keys(S.open).join(","), g: [S.g1, S.g2, S.g3],
      sp: [S.sp.s1.join(""), S.sp.s2.join(""), S.sp.s3.join("")], rf: [S.rf.s1, S.rf.s2, S.rf.s3], cm: S.cm, p: S.passed ? 1 : 0, a: S.attempts, b: S.best };
    var out = JSON.stringify(o);
    if (out.length > 4000) { o.rf = o.rf.map(function (x) { return x.slice(0, 250); }); out = JSON.stringify(o); }
    return out;
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      if (o.r1 && o.r1.length === 8) S.r1 = o.r1.split("").map(Number);
      if (o.r2 && o.r2.length === 8) S.r2 = o.r2.split("").map(Number);
      (o.op || "").split(",").forEach(function (k) { if (k) S.open[k] = true; });
      if (o.g) { S.g1 = o.g[0]; S.g2 = o.g[1]; S.g3 = o.g[2]; }
      if (o.sp) ["s1", "s2", "s3"].forEach(function (k, n) { S.sp[k] = (o.sp[n] || "").split("").map(Number); });
      if (o.rf) ["s1", "s2", "s3"].forEach(function (k, n) { S.rf[k] = String(o.rf[n] || ""); });
      if (o.cm) { S.cm.st = o.cm.st || ""; S.cm.sp = o.cm.sp || ""; S.cm.kp = o.cm.kp || ""; S.cm.a = (o.cm.a || ["", "", ""]).map(String); S.cm.d = (o.cm.d || ["", "", ""]).map(String); }
      S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0;
    } catch (e) {}
  }
  function save(now) {
    clearTimeout(saveT);
    var run = function () { G.setValue("cmi.suspend_data", pack()); G.setValue("cmi.core.lesson_location", String(S.sec)); G.commit(); };
    if (now) run(); else saveT = setTimeout(run, 600);
  }

  /* ---------- Shell ---------- */
  function unlocked(i) { return i === 0 || !!S.done[SECS[i - 1].id]; }
  function renderNav() {
    $("#stepNav").innerHTML = SECS.map(function (s, i) {
      var dn = !!S.done[s.id];
      var cls = "step-pill" + (i === S.sec ? " is-active" : "") + (dn ? " is-done" : "") + (!unlocked(i) ? " is-locked" : "");
      return '<button type="button" class="' + cls + '" data-i="' + i + '"' + (!unlocked(i) ? " disabled" : "") + '><span class="num">' + (dn && i !== S.sec ? "&#10003;" : i + 1) + "</span>" + s.l + "</button>";
    }).join("");
    var n = 0; SECS.forEach(function (s) { if (S.done[s.id]) n++; });
    $("#progressFill").style.width = Math.round(n / SECS.length * 100) + "%";
    var a = $(".step-pill.is-active"); if (a && a.scrollIntoView) { try { a.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {} }
  }
  var NOTES = { rate: "Rate all 8 statements to continue", styles: "Open all three cards to continue", cot: "Play the game to continue", s1: "Finish the scenario and write your reflection",
    grow: "Sort every question to continue", needs: "Sort every situation to continue", s2: "Finish the scenario and write your reflection", s3: "Finish the scenario and write your reflection",
    plan: "Build the agenda to continue", quiz: "Answer all 10 questions correctly to pass", after: "Re-rate all 8 statements to continue", commit: "Fill in Start, Stop, Keep and 3 dated actions" };
  function updateDock() {
    var id = SECS[S.sec].id, ok = !!S.done[id];
    $("#btnBack").disabled = S.sec === 0;
    var nx = $("#btnNext");
    nx.textContent = id === "welcome" ? "Let's start" : id === "commit" ? "Finish" : "Continue";
    nx.disabled = !ok && id !== "welcome";
    $("#dockNote").textContent = ok ? "" : (NOTES[id] || "");
  }
  function complete(id) { if (!S.done[id]) { S.done[id] = true; save(true); } renderNav(); updateDock(); }
  function uncomplete(id) { if (S.done[id]) { delete S.done[id]; save(); renderNav(); updateDock(); } }
  function go(i) { if (i < 0 || i >= SECS.length || !unlocked(i)) return; S.sec = i; renderNav(); updateDock(); drawSection(); window.scrollTo(0, 0); save(); }
  function kick(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return "Section " + (i + 1) + " of " + SECS.length + " · " + SECS[i].l; return ""; }

  /* ---------- Drag & drop (mouse, touch, tap-to-place, keyboard) ---------- */
  function clearSel() { if (sel) sel.classList.remove("sel"); sel = null; }
  function dragSetup(root, onDrop) {
    var justDragged = false;
    function pick(chip) { if (sel === chip) { clearSel(); return; } clearSel(); sel = chip; chip.classList.add("sel"); }
    root.addEventListener("pointerdown", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip || chip.classList.contains("placed") || (e.pointerType === "mouse" && e.button !== 0)) return;
      var sx = e.clientX, sy = e.clientY, ghost = null, moved = false, rect = chip.getBoundingClientRect(), over = null;
      function hl(x, y) { var el = document.elementFromPoint(x, y), t = el && el.closest("[data-drop]"); if (over && over !== t) over.classList.remove("over"); over = t; if (t) t.classList.add("over"); }
      function mv(ev) {
        if (!moved) {
          if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
          moved = true; ghost = chip.cloneNode(true); ghost.className = "chip ghost"; ghost.style.width = rect.width + "px";
          document.body.appendChild(ghost); chip.classList.add("dragging"); clearSel();
        }
        ghost.style.left = (ev.clientX - rect.width / 2) + "px"; ghost.style.top = (ev.clientY - 22) + "px"; hl(ev.clientX, ev.clientY);
      }
      function end(ev, cancel) {
        document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", cn);
        if (!moved) { if (!cancel) pick(chip); return; }
        justDragged = true; setTimeout(function () { justDragged = false; }, 80);
        ghost.remove(); chip.classList.remove("dragging");
        var el = document.elementFromPoint(ev.clientX, ev.clientY), t = el && el.closest("[data-drop]");
        if (over) over.classList.remove("over");
        if (t && !cancel) onDrop(chip, t);
      }
      function up(ev) { end(ev, false); } function cn(ev) { end(ev, true); }
      document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", cn);
    });
    root.addEventListener("click", function (e) {
      if (justDragged) return;
      var t = e.target.closest("[data-drop]");
      if (t && sel && !e.target.closest(".chip")) { var c = sel; clearSel(); onDrop(c, t); }
    });
    root.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var chip = e.target.closest(".chip");
      if (chip && !chip.classList.contains("placed")) { e.preventDefault(); pick(chip); return; }
      var t = e.target.closest("[data-drop]");
      if (t && sel) { e.preventDefault(); var c = sel; clearSel(); onDrop(c, t); }
    });
  }
  function chipHtml(txt, k) { return '<div class="chip" tabindex="0" role="button" data-k="' + k + '">' + esc(txt) + "</div>"; }
  function stars(n, t) { var s = ""; for (var i = 0; i < t; i++) s += i < n ? "&#9733;" : "&#9734;"; return s; }
  function lc(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function fmt(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  function sliders(arr, key, prefix) {
    return '<div class="panel">' + C.rate.map(function (q, i) {
      return '<div class="slider-row ' + (arr[i] ? "" : "un") + '" id="' + prefix + i + '"><div class="st">' + (i + 1) + ". How often do I really… " + esc(lc(q)) + '?</div><div class="sr"><small>Rarely</small><input type="range" min="1" max="5" step="1" value="' + (arr[i] || 3) + '" data-' + key + '="' + i + '" aria-label="' + esc(q) + '"><small>Always</small><span class="val" id="' + prefix + "v" + i + '">' + (arr[i] ? RATE_L[arr[i]] : "Slide me") + "</span></div></div>";
    }).join("") + "</div>";
  }
  function bindSliders(el, arr, key, prefix, onAll) {
    $$("input[data-" + key + "]", el).forEach(function (r) {
      var f = function () { var i = +r.getAttribute("data-" + key); arr[i] = +r.value; $("#" + prefix + "v" + i).textContent = RATE_L[arr[i]]; $("#" + prefix + i).classList.remove("un"); save(); onAll(); };
      r.addEventListener("input", f); r.addEventListener("change", f);
    });
    onAll();
  }

  /* ---------- Screens ---------- */
  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="hero"><div class="hero-copy"><p class="kicker">Management &amp; Leadership pathway · Module 4</p><h1 class="display">Coaching &amp; Developing People</h1>' +
        '<p class="lead">Telling fixes today. Coaching fixes tomorrow. This module is about how you grow the people around you, and how honestly you look at what you do now.</p>' +
        '<div class="chips-row"><span class="tag">About 20–25 minutes</span><span class="tag">3 real G&amp;O scenarios</span><span class="tag">3 games</span><span class="tag">10-question quiz</span><span class="tag">Your commitments</span></div></div><div class="hero-img coach"></div></div>' +
        '<div class="first-step"><div><b>This is a first step, not a tick-box.</b><p style="margin:4px 0 0">You\'ll rate yourself honestly at the start, ask "what would I actually do?" after every scenario, and finish with what you\'ll start, stop and keep doing. Take that to your next one-to-one with your own manager.</p></div></div>' +
        '<div class="panel"><h3>What you\'ll cover</h3><div class="grid3" style="margin-top:10px">' +
        '<div><b>1. Coaching vs instructing</b><p class="hint">When to tell, when to show and when to ask, with the GROW model to shape a coaching conversation.</p></div>' +
        '<div><b>2. Developing people</b><p class="hint">Spotting development needs, supporting someone who is underperforming, and growing your future team leaders.</p></div>' +
        '<div><b>3. One-to-ones that work</b><p class="hint">How to plan and run a one-to-one that ends in action, even when it starts as a moan.</p></div></div></div>';
      complete("welcome");
    },
    rate: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("rate") + '</p><h2>Be honest. How often do you really…?</h2><p class="lead">Nobody else sees this. Rate what you actually do on a normal busy week, not what you\'d like to do. We\'ll come back to it at the end.</p>' + sliders(S.r1, "r", "ra") + '<div id="rsum"></div>';
      bindSliders(el, S.r1, "r", "ra", function () {
        if (!S.r1.every(function (v) { return v > 0; })) return;
        var lo = 9, li = 0; S.r1.forEach(function (v, i) { if (v < lo) { lo = v; li = i; } });
        var tot = S.r1.reduce(function (a, b) { return a + b; }, 0);
        $("#rsum").innerHTML = '<div class="rate-sum"><p><b>Your starting score: ' + tot + ' out of 40.</b> Your lowest-rated area is "' + esc(lc(C.rate[li])) + '". Keep it in mind as you go through the module.</p></div>';
        complete("rate");
      });
    },
    styles: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("styles") + '</p><h2>Coaching vs instructing</h2><p class="lead">Instructing gives people the answer. Coaching helps them find it, so they understand it, own it and can do it again without you. Good managers move along the scale depending on the situation. Open each card.</p>' +
        '<div class="spectrum"><span>TELL</span><div class="track"></div><span style="color:var(--red)">ASK</span></div><p class="hint" style="margin:0 0 14px">More you, quicker today &nbsp;→&nbsp; more them, stronger tomorrow</p>' +
        '<div class="grid3">' + C.styles.map(function (s, i) { return '<button type="button" class="style-card' + (S.open["y" + i] ? " open" : "") + '" data-y="' + i + '"><span class="s">' + esc(s.s) + '</span><span class="big">' + esc(s.t) + '</span><span>' + esc(s.b) + '</span><span class="more"><b>When:</b> ' + esc(s.w) + '<br><br><b>Watch out:</b> ' + esc(s.r) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + "</div>" +
        '<div class="quote-band">Rule of thumb: <span>if it\'s unsafe or urgent, tell.</span> If they could work it out, ask.</div>';
      function chk() { if ([0, 1, 2].every(function (i) { return S.open["y" + i]; })) complete("styles"); }
      $$("[data-y]", el).forEach(function (b) { b.onclick = function () { S.open["y" + b.dataset.y] = true; b.classList.add("open"); save(); chk(); }; });
      chk();
    },
    cot: function (el) { cotGame(el); },
    s1: function (el) { scenario(el, 0, '<h3 style="margin-top:22px">Supporting someone who is underperforming</h3><p>Dan isn\'t underperforming, the process was. But when performance really is the issue, the same coaching mindset applies:</p>' + stepsHtml(C.under, "")); },
    grow: function (el) {
      var intro = '<div class="grow-row">' + [["G", "Goal", "What do you want to achieve?"], ["R", "Reality", "What's happening now?"], ["O", "Options", "What could you do?"], ["W", "Will", "What will you do, and by when?"]].map(function (g) { return "<div><b>" + g[0] + "</b><span>" + g[1] + "</span><p>" + esc(g[2]) + "</p></div>"; }).join("") + "</div>";
      bucketGame(el, C.grow, "grow", "You can now shape a coaching conversation. Try GROW at your next one-to-one.", '<p class="lead" style="margin-bottom:10px">GROW is a simple shape for a coaching conversation. You don\'t need a script, just good questions in a sensible order.</p>' + intro, true);
    },
    needs: function (el) {
      bucketGame(el, C.needs, "needs", "The right support depends on the gap. Training won't fix a will gap, and a pep talk won't fix a skill gap.", '<p class="lead" style="margin-bottom:10px">Identifying development needs starts with watching and asking: what does this person want to get better at, and what does the job need from them next? When something isn\'t right, ask: can\'t they, or won\'t they, yet?</p>', false);
    },
    s2: function (el) { scenario(el, 1, "", '<h3>Developing future team leaders</h3><p>Your next team leaders are usually already in your team. A simple path:</p>' + stepsHtml(C.ladder, " ladder")); },
    s3: function (el) { scenario(el, 2, "", '<h3>What makes a one-to-one effective?</h3><div class="grid2" style="margin-bottom:6px">' + C.oneToOne.map(function (o, i) { return '<div class="icard"><div class="n">' + (i + 1) + "</div><h3>" + esc(o.t) + '</h3><p style="margin:0">' + esc(o.b) + "</p></div>"; }).join("") + "</div>"); },
    plan: function (el) { planGame(el); },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done.</p><button class="btn btn-ghost" id="qre">Practise again</button></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); }; return;
      }
      if (!Q) startQuiz(); drawQuiz(el);
    },
    after: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("after") + '</p><h2>Before &amp; after</h2><p class="lead">Now you\'ve seen what good looks like, rate yourself again, just as honestly. A lower score isn\'t a failure. It often means you\'re seeing yourself more clearly, and that\'s where change starts.</p>' + sliders(S.r2, "a", "af") + '<div id="bares"></div>';
      bindSliders(el, S.r2, "a", "af", function () {
        if (!S.r2.every(function (v) { return v > 0; })) return;
        var t1 = S.r1.reduce(function (a, b) { return a + b; }, 0), t2 = S.r2.reduce(function (a, b) { return a + b; }, 0), d = t2 - t1;
        var lo = 9, li = 0; S.r2.forEach(function (v, i) { if (v < lo) { lo = v; li = i; } });
        $("#bares").innerHTML = '<div class="panel" style="margin-top:16px"><h3>Start: ' + t1 + '/40 &nbsp;→&nbsp; Now: ' + t2 + '/40 <span class="delta ' + (d >= 0 ? "up" : "down") + '">(' + (d > 0 ? "+" : "") + d + ')</span></h3>' +
          C.rate.map(function (q, i) { var dd = S.r2[i] - S.r1[i]; return '<div class="ba-row"><div class="q">' + esc(q) + ' ' + (dd ? '<span class="delta ' + (dd > 0 ? "up" : "down") + '">' + (dd > 0 ? "+" : "") + dd + "</span>" : "") + '</div><div class="ba-bars"><div class="b b1"><span>Before</span><div class="t"><i style="width:' + S.r1[i] * 20 + '%"></i></div><span>' + S.r1[i] + '</span></div><div class="b b2"><span>Now</span><div class="t"><i style="width:' + S.r2[i] * 20 + '%"></i></div><span>' + S.r2[i] + "</span></div></div></div>"; }).join("") +
          '<p style="margin:12px 0 0"><b>Your focus area:</b> "' + esc(lc(C.rate[li])) + '". Build your commitments around it on the next page.</p></div>';
        complete("after");
      });
    },
    commit: function (el) {
      var name = learnerName();
      function sg(k) { return '<div class="sg">' + C.suggest[k].map(function (t, i) { return '<button type="button" data-sg="' + k + '" data-n="' + i + '">+ ' + esc(t) + "</button>"; }).join("") + "</div>"; }
      el.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">Module passed' + (name ? " · " + esc(name) : "") + '</p><div class="bigscore">100<small>%</small></div><h2>Now make it real</h2><p>Your result is recorded. The learning only counts if something changes on Monday. Write your commitments in your own words.</p></div>' +
        '<div class="commit" style="margin-top:18px"><div class="ssk">' +
        '<div class="box"><h3>Start</h3><p class="hint">One thing I\'ll start doing</p><textarea id="cmst" maxlength="200">' + esc(S.cm.st) + "</textarea>" + sg("start") + "</div>" +
        '<div class="box stop"><h3>Stop</h3><p class="hint">One thing I\'ll stop doing</p><textarea id="cmsp" maxlength="200">' + esc(S.cm.sp) + "</textarea>" + sg("stop") + "</div>" +
        '<div class="box keep"><h3>Keep doing</h3><p class="hint">One thing that works, that I\'ll keep</p><textarea id="cmkp" maxlength="200">' + esc(S.cm.kp) + "</textarea>" + sg("keep") + "</div></div>" +
        '<div class="panel" style="margin-top:16px"><h3>My 3 specific actions</h3><p class="hint">Make them specific: who, what and by when. For example: "Hold a GROW-style one-to-one with Priya about her development by 15 January."</p>' +
        [0, 1, 2].map(function (i) { return '<div class="act"><div class="no">' + (i + 1) + '</div><input type="text" id="ca' + i + '" maxlength="160" placeholder="Action ' + (i + 1) + '" value="' + esc(S.cm.a[i]) + '" aria-label="Action ' + (i + 1) + '"><input type="date" id="cd' + i + '" value="' + esc(S.cm.d[i]) + '" aria-label="Date for action ' + (i + 1) + '"></div>'; }).join("") + "</div>" +
        '<div class="one2one"><svg viewBox="0 0 48 48" fill="none" stroke="#C60231" stroke-width="3"><circle cx="16" cy="16" r="7"/><circle cx="34" cy="16" r="7"/><path d="M4 42c0-7 5-12 12-12s12 5 12 12M22 42c0-7 5-12 12-12s12 5 12 12" stroke="#fff"/></svg><p><b>Take this to your next one-to-one with your manager.</b> Print it or download it, share your commitments, and ask them to check in on your actions.</p></div>' +
        '<div class="plan-actions" style="margin-top:16px"><button class="btn btn-primary" id="pPrint">Print / save as PDF</button><button class="btn btn-dark" id="pDown">Download as text file</button><span class="saved" id="csv"></span></div></div>' +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/quality.jpg)"></div><div class="txt"><h3>Thank you</h3><p>Every time you ask instead of tell, you\'re building a stronger team for G&amp;O. Press Finish when your commitments are complete.</p></div></div>';
      var flds = [["cmst", "st"], ["cmsp", "sp"], ["cmkp", "kp"]];
      function chk() {
        var ok = true;
        flds.forEach(function (f) { var v = S.cm[f[1]].trim().length >= 3; $("#" + f[0]).classList.toggle("ok", v); ok = ok && v; });
        [0, 1, 2].forEach(function (i) { var v = S.cm.a[i].trim().length >= 3, dv = !!S.cm.d[i]; $("#ca" + i).classList.toggle("ok", v); $("#cd" + i).classList.toggle("ok", dv); ok = ok && v && dv; });
        if (ok) { complete("commit"); $("#csv").textContent = "\u2713 Saved"; } else { uncomplete("commit"); $("#csv").textContent = ""; }
        buildPrint();
      }
      flds.forEach(function (f) { $("#" + f[0]).addEventListener("input", function (e) { S.cm[f[1]] = e.target.value; save(); chk(); }); });
      [0, 1, 2].forEach(function (i) {
        $("#ca" + i).addEventListener("input", function (e) { S.cm.a[i] = e.target.value; save(); chk(); });
        $("#cd" + i).addEventListener("input", function (e) { S.cm.d[i] = e.target.value; save(); chk(); });
        $("#cd" + i).addEventListener("change", function (e) { S.cm.d[i] = e.target.value; save(); chk(); });
      });
      $$("[data-sg]", el).forEach(function (b) {
        b.onclick = function () { var k = b.dataset.sg, map = { start: ["cmst", "st"], stop: ["cmsp", "sp"], keep: ["cmkp", "kp"] }[k]; var v = C.suggest[k][+b.dataset.n]; S.cm[map[1]] = v; $("#" + map[0]).value = v; save(); chk(); $("#" + map[0]).focus(); };
      });
      $("#pPrint").onclick = doPrint; $("#pDown").onclick = doDownload;
      chk(); confetti(60);
    }
  };

  function stepsHtml(arr, extra) {
    return '<div class="steps' + extra + '">' + arr.map(function (s, i) { return '<div class="st"><div class="k">' + (i + 1) + "</div><h3>" + esc(s.t) + "</h3><p>" + esc(s.b) + "</p></div>"; }).join("") + "</div>";
  }

  /* ---------- Branching scenarios ---------- */
  function scenario(el, idx, after, before) {
    var sc = C.scen[idx], id = sc.id, path = S.sp[id];
    el.innerHTML = '<p class="kicker">' + kick(id) + "</p>" + (before ? '<div style="margin-bottom:18px">' + before + "</div>" : "") +
      '<h2>Scenario: ' + esc(sc.title) + '</h2><div class="scen"><div class="pic" style="background-image:url(assets/img/' + sc.img + ')"></div><div class="txt"><span class="scn-tag">' + esc(sc.tag) + '</span><p style="margin-top:12px">' + esc(sc.intro) + "</p></div></div>" +
      '<div id="sbody"></div>' + (after ? '<div id="safter" style="display:none">' + after + "</div>" : "");
    function render() {
      var node = "a", html = "", score = 0, L = "ABC";
      for (var step = 0; step <= path.length; step++) {
        var nd = sc.nodes[node]; if (!nd) break;
        var picked = path[step];
        html += '<div class="panel"><div class="trail"><i class="on"></i><i class="' + (step ? "on" : "") + '"></i></div><div class="sit-text">' + esc(nd.q) + '</div><div class="opts">' +
          nd.o.map(function (o, k) { var cls = picked == null ? "" : (k === picked ? (o.s === 2 ? " right" : o.s === 1 ? " ok" : " wrong") : ""); return '<button type="button" class="opt' + cls + '" data-st="' + step + '" data-k="' + k + '"' + (picked != null ? " disabled" : "") + '><span class="l">' + L[k] + "</span>" + esc(o.t) + "</button>"; }).join("") + "</div>";
        if (picked != null) { var op = nd.o[picked]; score += op.s; html += '<div class="conseq s' + op.s + '"><b>' + (op.s === 2 ? "Strong choice. " : op.s === 1 ? "Partly there. " : "What happens: ") + "</b>" + esc(op.f) + "</div>"; html += "</div>"; node = op.n; if (!node) break; }
        else { html += "</div>"; break; }
      }
      var finished = path.length && (function () { var n = "a"; for (var i = 0; i < path.length; i++) { n = sc.nodes[n].o[path[i]].n; } return !n; })();
      if (finished) {
        html += '<div class="verdict"><span class="sc">' + score + "/4</span><h3>" + (score === 4 ? "Coaching mindset" : score >= 2 ? "Getting there" : "Telling, not coaching") + "</h3><p>" + esc(sc.best) + '</p><button class="btn btn-ghost" id="sre" style="margin-top:12px;color:#fff;border-color:#555">Try a different route</button></div>' +
          '<div class="reflect"><h3>What would YOU actually do? Be honest.</h3><p>' + esc(sc.reflect) + '</p><textarea id="rf" maxlength="400" placeholder="Write a few honest lines. Only you and your LMS record will see this.">' + esc(S.rf[id]) + '</textarea><div class="cnt"><span class="saved" id="rfs"></span> <span id="rfc"></span></div></div>';
      }
      $("#sbody").innerHTML = html;
      if ($("#safter")) $("#safter").style.display = finished ? "block" : "none";
      $$(".opt:not(:disabled)", el).forEach(function (b) { b.onclick = function () { path.push(+b.dataset.k); save(true); render(); var p = $$("#sbody .panel"); var last = $("#sbody .verdict") || p[p.length - 1]; if (last && last.scrollIntoView) last.scrollIntoView({ behavior: "smooth", block: "center" }); }; });
      if (finished) {
        if (score === 4 && !el.dataset.cf) { el.dataset.cf = 1; confetti(30); }
        $("#sre").onclick = function () { path.length = 0; S.sp[id] = path; uncomplete(id); save(true); render(); };
        var ta = $("#rf");
        function rc() { var n = S.rf[id].trim().length; $("#rfc").textContent = S.rf[id].length + "/400"; if (n >= 10) { $("#rfs").textContent = "\u2713 Saved"; complete(id); } else { $("#rfs").textContent = "Write at least a sentence to continue"; uncomplete(id); } }
        ta.addEventListener("input", function () { S.rf[id] = ta.value; save(); rc(); }); rc();
      } else uncomplete(id);
    }
    render();
  }

  /* ---------- Game 1: Coach or Tell? ---------- */
  function cotGame(el) {
    var T = 15, order, i, pts, right, streak, best, left, answered, tmr;
    function intro() {
      el.innerHTML = '<p class="kicker">' + kick("cot") + '</p><h2>Game: Coach or Tell?</h2><p class="lead">8 real situations. You have 15 seconds for each: is this a moment to <b>tell</b> or to <b>coach</b>? Faster correct answers score more, and streaks earn a bonus.</p>' +
        '<div class="game"><div class="game-end"><p style="color:#ddd">Use the buttons, swipe the card (left = Tell, right = Coach) or press your ← / → arrow keys.</p>' + (S.g1 >= 0 ? '<p style="color:#f3b3c0;font-weight:800">Your best: ' + S.g1 + ' points</p>' : "") + '<button class="btn btn-primary" id="gstart">' + (S.g1 >= 0 ? "Play again" : "Start the game") + "</button></div></div>";
      $("#gstart").onclick = start;
    }
    function start() { order = shuffle(C.cot.map(function (x, k) { return k; })); i = 0; pts = 0; right = 0; streak = 0; best = 0; card(); }
    function card() {
      clearTimers(); answered = false; left = T; var it = C.cot[order[i]];
      el.innerHTML = '<p class="kicker">' + kick("cot") + '</p><h2>Game: Coach or Tell?</h2><div class="game"><div class="hud"><span class="pts">' + pts + ' <small>points</small></span><span>Card ' + (i + 1) + ' of 8</span>' + (streak >= 2 ? '<span class="streak">\u{1F525} ' + streak + ' in a row</span>' : "<span></span>") + '<span class="clock" id="gclk">' + left + 's</span></div>' +
        '<div class="tbar" id="tbar"><i id="tfill"></i></div><div class="cot-stage" id="cst"><div class="cot-card" id="ccard" tabindex="0"><span class="n">Situation ' + (i + 1) + "</span>" + esc(it.s) + '</div></div>' +
        '<div class="cot-btns"><button type="button" class="tell" data-a="tell">← TELL<small>Instruct</small></button><button type="button" class="coach" data-a="coach">COACH →<small>Ask</small></button></div><div id="gfb"></div></div>';
      var t0 = Date.now();
      tmr = setInterval(function () {
        var el2 = (Date.now() - t0) / 1000; left = Math.max(0, Math.ceil(T - el2));
        var f = $("#tfill"); if (!f) return; f.style.width = Math.max(0, (T - el2) / T * 100) + "%"; $("#gclk").textContent = left + "s"; $("#tbar").classList.toggle("low", left <= 5);
        if (el2 >= T) answer(null);
      }, 100); timers.push(tmr);
      $$("[data-a]", el).forEach(function (b) { b.onclick = function () { answer(b.dataset.a); }; });
      var cc = $("#ccard"), sx = null;
      cc.addEventListener("pointerdown", function (e) { sx = e.clientX; });
      cc.addEventListener("pointerup", function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (dx < -60) answer("tell"); else if (dx > 60) answer("coach"); });
    }
    function answer(a) {
      if (answered) return; answered = true; clearTimers();
      var it = C.cot[order[i]], ok = a === it.k, gain = 0;
      if (ok) { streak++; best = Math.max(best, streak); right++; gain = 100 + left * 10 + (streak >= 3 ? 50 : 0); pts += gain; } else streak = 0;
      var cc = $("#ccard"); cc.classList.add(a === "tell" ? "out-l" : a === "coach" ? "out-r" : "out-l");
      $$("[data-a]", el).forEach(function (b) { b.disabled = true; });
      var lab = { tell: "TELL", coach: "COACH" };
      setTimeout(function () {
        var cst = $("#cst"); if (!cst) return;
        cst.innerHTML = '<div class="cot-card res ' + (ok ? "good" : "bad") + '"><span class="n">' + (a ? "You said " + lab[a] : "No answer") + " · Best answer: " + lab[it.k] + '</span><span class="mark">' + (ok ? "\u2713" : "\u2717") + "</span>" + esc(it.s) + "</div>";
        if (ok) { var p = document.createElement("div"); p.className = "pop-pts"; p.textContent = "+" + gain; cst.appendChild(p); }
      }, 330);
      $("#gfb").innerHTML = '<div class="cot-fb ' + (ok ? "good" : "bad") + '"><span>' + (a == null ? "Time's up! " : ok ? "Correct! " : "Not this time. ") + esc(it.w) + '</span><button class="btn btn-primary" id="gnext">' + (i === 7 ? "See my score" : "Next card") + "</button></div>";
      $("#gnext").onclick = function () { i++; if (i < 8) card(); else end(); }; $("#gnext").focus();
    }
    function end() {
      clearTimers(); if (pts > S.g1) S.g1 = pts;
      var st = right === 8 ? 3 : right >= 6 ? 2 : 1;
      el.innerHTML = '<p class="kicker">' + kick("cot") + '</p><h2>Game: Coach or Tell?</h2><div class="game"><div class="game-end"><p style="color:#f3b3c0;font-weight:800;letter-spacing:.14em;text-transform:uppercase;font-size:12px">Final score</p><div class="bigscore">' + pts + '</div><div class="stars" style="font-size:30px;margin:6px 0">' + stars(st, 3) + '</div><p style="color:#ddd">' + right + " of 8 correct · best streak " + best + ". " +
        (right === 8 ? "Spot on. You know when to tell and when to coach." : right >= 6 ? "Good instincts. Check the ones you missed: most managers over-tell." : "Worth another go. Remember: tell when it's unsafe or urgent, coach when they could work it out.") + '</p><p style="color:#fff;font-weight:700">Be honest: in a normal week, which do you do more of, telling or coaching?</p><button class="btn btn-ghost" id="gagain" style="color:#fff;border-color:#555">Play again</button></div></div>';
      $("#gagain").onclick = start; if (right >= 6) confetti(40); complete("cot");
    }
    intro();
  }

  /* ---------- Bucket sort (GROW / Skill-Will) ---------- */
  function bucketGame(el, D, id, endMsg, pre, timed) {
    var B = D.buckets, total = D.items.length, n = 0, first = 0, tried = {}, t0 = Date.now(), tm;
    el.innerHTML = '<p class="kicker">' + kick(id) + "</p><h2>" + (timed ? "Game: " : "") + D.title + "</h2>" + (pre || "") + '<p class="hint" style="font-size:14px">' + D.intro + '</p><div class="score-strip"><div class="meter"><i id="mt"></i></div><div class="stars" id="st"></div>' + (timed ? '<span class="clock" id="clk">0:00</span>' : "") + '</div><div class="dd-wrap" id="dd">' +
      '<div class="pool" id="pool" data-pool="1">' + shuffle(D.items.map(function (it, i) { return { it: it, i: i }; })).map(function (o) { return chipHtml(o.it.t, o.i); }).join("") + "</div>" +
      '<div class="buckets n' + B.length + '">' + B.map(function (b) { return '<div class="bucket ' + b.cls + '" data-drop="' + b.id + '" tabindex="0"><h3>' + b.name + '</h3><div class="sub">' + b.sub + '</div><div class="drop"></div></div>'; }).join("") + '</div></div><div class="fb" id="fb">Drag a card into a box, or tap a card then tap a box.</div>';
    if (B.length === 2) $(".buckets", el).className = "buckets";
    if (timed) { tm = setInterval(function () { var c = $("#clk"); if (c) c.textContent = fmt(Math.floor((Date.now() - t0) / 1000)); }, 500); timers.push(tm); }
    function upd() { $("#mt").style.width = n / total * 100 + "%"; $("#st").innerHTML = stars(Math.round(first / total * 5), 5); }
    dragSetup($("#dd"), function (chip, box) {
      var it = D.items[+chip.dataset.k], fb = $("#fb");
      if (!box.dataset.drop) return;
      if (it.k === box.dataset.drop) {
        box.querySelector(".drop").appendChild(chip); chip.classList.add("placed", "good"); chip.removeAttribute("tabindex");
        n++; if (!tried[chip.dataset.k]) first++; fb.className = "fb good"; fb.textContent = "\u2713 " + it.w; upd();
        if (n === total) {
          clearTimers(); var secs = Math.floor((Date.now() - t0) / 1000), bonus = timed && secs <= 90;
          var score = first * 100 + (bonus ? 200 : 0);
          if (timed && score > S.g2) S.g2 = score;
          fb.textContent = "All sorted! " + first + " of " + total + " first time" + (timed ? " in " + fmt(secs) + (bonus ? " (speed bonus +200)" : "") + ". Score: " + score + ". " : ". ") + endMsg;
          confetti(40); complete(id);
        }
      } else { tried[chip.dataset.k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "Not quite. Have another think and try another box."; }
    });
    upd();
    if (S.done[id]) $("#fb").textContent = "You've completed this before. Sort them again for practice, or press Continue.";
  }

  /* ---------- Game 3: Plan the 1:1 ---------- */
  function planGame(el) {
    var P = C.plan, LIM = 120, items = P.slots.map(function (t, i) { return { t: t, k: "s" + i }; }).concat(P.junk.map(function (t, i) { return { t: t, k: "x" + i }; }));
    var placed = 0, first = 0, tried = {}, t0 = Date.now(), over = false, tm;
    el.innerHTML = '<p class="kicker">' + kick("plan") + '</p><h2>Game: Plan the 1:1</h2><p class="lead">You\'ve got 2 minutes before Mark arrives. Build a one-to-one agenda in the best order, and bin the three things that don\'t belong. Drag, or tap a card and then tap a slot.</p>' +
      '<div class="score-strip"><div class="meter"><i id="mt"></i></div><div class="stars" id="st"></div><span class="clock" id="clk">2:00</span></div><div class="dd-wrap" id="dd"><div class="pool" id="pool">' + shuffle(items).map(function (o) { return '<div class="chip" tabindex="0" role="button" data-k="' + o.k + '">' + esc(o.t) + "</div>"; }).join("") + "</div>" +
      '<div class="agenda"><div>' + P.slots.map(function (s, i) { return '<div class="aslot"><div class="no">' + (i + 1) + '</div><div class="slot" data-drop="s' + i + '" tabindex="0">' + esc(P.hints[i]) + "</div></div>"; }).join("") + '</div><div class="bin" data-drop="x" tabindex="0"><h3>\u{1F5D1} Leave it out</h3><div class="sub hint">Doesn\'t belong in a one-to-one</div><div class="drop"></div></div></div></div><div class="fb" id="fb">Tip: start with the person, end with actions.</div>';
    tm = setInterval(function () {
      var s = Math.max(0, LIM - Math.floor((Date.now() - t0) / 1000)), c = $("#clk"); if (!c) return; c.textContent = fmt(s);
      if (s === 0 && !over) { over = true; clearTimers(); c.textContent = "Time's up"; var fb = $("#fb"); fb.className = "fb bad"; fb.textContent = "Mark's here! Time's up, but finish the agenda anyway. In real life, a few minutes of planning makes a one-to-one far better."; }
    }, 250); timers.push(tm);
    function upd() { $("#mt").style.width = placed / items.length * 100 + "%"; $("#st").innerHTML = stars(Math.round(first / items.length * 5), 5); }
    dragSetup($("#dd"), function (chip, slot) {
      var k = chip.dataset.k, d = slot.dataset.drop, fb = $("#fb"), ok = (d === "x" && k.charAt(0) === "x") || d === k;
      if (ok) {
        if (d === "x") { slot.querySelector(".drop").appendChild(chip); fb.textContent = "\u2713 Binned. " + P.junkWhy[+k.slice(1)]; }
        else { slot.textContent = ""; slot.appendChild(chip); slot.classList.add("done"); fb.textContent = "\u2713 Slot " + (+k.slice(1) + 1) + ": " + P.hints[+k.slice(1)] + "."; }
        chip.classList.add("placed", "good"); chip.removeAttribute("tabindex"); fb.className = "fb good"; placed++; if (!tried[k]) first++; upd();
        if (placed === items.length) {
          clearTimers(); var secs = Math.floor((Date.now() - t0) / 1000), left = Math.max(0, LIM - secs), score = first * 100 + (over ? 0 : left * 5);
          if (score > S.g3) S.g3 = score;
          fb.textContent = "Agenda built! " + first + " of " + items.length + " first time" + (over ? "" : ", " + left + "s to spare") + ". Score: " + score + ". Now ask yourself: does your real one-to-one look like this?";
          confetti(50); complete("plan");
        }
      } else { tried[k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = d === "x" ? "That one belongs in a good one-to-one. Find its slot." : k.charAt(0) === "x" ? "Does this really belong in a one-to-one?" : "Right idea, wrong slot. Think about what should come first."; }
    });
    upd();
  }

  /* ---------- Quiz ---------- */
  function startQuiz() {
    var qo = shuffle(C.quiz.map(function (q, i) { return i; }));
    Q = { i: 0, qo: qo, ans: [], right: 0, order: qo.map(function (qi) { return shuffle(C.quiz[qi].o.map(function (t, k) { return k; })); }), fin: false, locked: false };
  }
  function drawQuiz(el) {
    var T = C.quiz.length; if (Q.fin) return drawQuizEnd(el);
    var q = C.quiz[Q.qo[Q.i]], ord = Q.order[Q.i], L = "ABCD";
    el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><div class="qdots">' + Q.qo.map(function (x, i) { return '<i class="' + (i === Q.i ? "cur" : Q.ans[i] === true ? "ok" : Q.ans[i] === false ? "no" : "") + '"></i>'; }).join("") + "</div>" +
      '<div class="panel"><div class="q-count">Question ' + (Q.i + 1) + " of " + T + ' · 100% needed to pass</div><div class="q-text">' + esc(q.q) + '</div><div class="opts">' +
      ord.map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + L[j] + "</span>" + esc(q.o[k]) + "</button>"; }).join("") + '</div><div id="qx"></div></div>';
    Q.locked = false;
    $$(".opt", el).forEach(function (b) {
      b.onclick = function () {
        if (Q.locked) return; Q.locked = true;
        var ok = +b.dataset.k === q.c; Q.ans[Q.i] = ok; if (ok) Q.right++;
        $$(".opt", el).forEach(function (x) { x.disabled = true; if (+x.dataset.k === q.c) x.classList.add("right"); });
        if (!ok) b.classList.add("wrong");
        $("#qx").innerHTML = '<div class="explain ' + (ok ? "good" : "bad") + '">' + (ok ? "Correct! " : "Not quite. ") + esc(q.e) + '</div><div style="margin-top:14px;text-align:right"><button class="btn btn-primary" id="qn">' + (Q.i === T - 1 ? "See my result" : "Next question") + "</button></div>";
        $("#qn").onclick = function () { if (Q.i === T - 1) { Q.fin = true; finishQuiz(); } else Q.i++; drawQuiz(el); window.scrollTo(0, 0); };
        $("#qn").focus();
      };
    });
  }
  function finishQuiz() {
    var T = C.quiz.length, pct = Math.round(Q.right / T * 100);
    S.attempts++; if (pct > S.best) S.best = pct;
    if (!S.passed) G.setValue("cmi.core.score.raw", String(pct));
    if (pct === 100) { S.passed = true; G.setValue("cmi.core.score.raw", "100"); G.setValue("cmi.core.lesson_status", "passed"); S.done.quiz = true; confetti(90); }
    else if (!S.passed) G.setValue("cmi.core.lesson_status", "incomplete");
    save(true); renderNav(); updateDock();
  }
  function drawQuizEnd(el) {
    var T = C.quiz.length, pct = Math.round(Q.right / T * 100), pass = pct === 100;
    var missed = Q.qo.map(function (qi, i) { var q = C.quiz[qi]; return Q.ans[i] ? "" : "<li><b>" + esc(q.q) + "</b><br>" + esc(q.o[q.c]) + "</li>"; }).join("");
    el.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">' + (pass ? "Passed" : "Nearly there") + '</p><div class="bigscore">' + pct + "<small>%</small></div><h2>" + (pass ? "Perfect score. You passed!" : Q.right + " of " + T + " correct. You need 100% to pass") + "</h2><p>" +
      (pass ? "Press Continue to compare your before and after ratings." : "Look at the answers below and try again. The questions and answers are reshuffled each time, and you can retry as often as you like.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>');
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- Print / download ---------- */
  function learnerName() { var n = G.getValue("cmi.core.student_name") || ""; if (n.indexOf(",") > -1) { var p = n.split(","); n = p[1].trim() + " " + p[0].trim(); } return n; }
  function today() { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function dfmt(d) { if (!d) return ""; var x = new Date(d + "T12:00:00"); return isNaN(x) ? d : x.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function tot(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function buildPrint() {
    var n = learnerName();
    $("#printSheet").innerHTML = '<div class="ph"><img src="assets/logo.svg" alt="G&amp;O Springs"><div style="text-align:right;font-weight:700">Management &amp; Leadership · Module 4<br>Coaching &amp; Developing People<br><span style="font-weight:500;font-size:13px">' + today() + '</span></div></div><h1>My coaching commitments</h1>' +
      '<div class="row"><b>Name:</b> ' + (n ? esc(n) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + '</div>' +
      '<div class="ssk"><div><b>START</b><br>' + esc(S.cm.st) + '</div><div><b>STOP</b><br>' + esc(S.cm.sp) + '</div><div><b>KEEP DOING</b><br>' + esc(S.cm.kp) + "</div></div>" +
      '<h2>My 3 actions</h2>' + [0, 1, 2].map(function (i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(S.cm.a[i]) + (S.cm.d[i] ? ' <em style="font-weight:500;font-size:13px">by ' + dfmt(S.cm.d[i]) + "</em>" : "") + "</div>"; }).join("") +
      '<h2>Self-rating: before ' + tot(S.r1) + '/40, after ' + tot(S.r2) + '/40</h2><table><tr><th>How often do I really…</th><th>Before</th><th>After</th></tr>' + C.rate.map(function (q, i) { return "<tr><td>" + esc(q) + "</td><td>" + (S.r1[i] || "") + "</td><td>" + (S.r2[i] || "") + "</td></tr>"; }).join("") + "</table>" +
      '<h2>My reflections</h2>' + C.scen.map(function (s) { return S.rf[s.id] ? '<div class="refl"><b>' + esc(s.title) + ":</b> " + esc(S.rf[s.id]) + "</div>" : ""; }).join("") +
      '<div class="row" style="margin-top:16px"><b>Take this to your next one-to-one with your manager.</b> Date discussed:<div class="line"></div></div><div class="row"><b>Manager\'s notes / support agreed:</b><div class="line"></div><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function doDownload() {
    var n = learnerName();
    var txt = "G&O Springs - Management & Leadership pathway\nModule 4: Coaching & Developing People\nMY COACHING COMMITMENTS\n" + (n ? "Name: " + n + "\n" : "") + "Date: " + today() + "\n\n" +
      "START: " + S.cm.st + "\nSTOP: " + S.cm.sp + "\nKEEP DOING: " + S.cm.kp + "\n\nMy 3 actions:\n" + [0, 1, 2].map(function (i) { return (i + 1) + ". " + S.cm.a[i] + (S.cm.d[i] ? " (by " + dfmt(S.cm.d[i]) + ")" : ""); }).join("\n") +
      "\n\nSelf-rating: before " + tot(S.r1) + "/40, after " + tot(S.r2) + "/40\n" + C.rate.map(function (q, i) { return "- " + q + ": " + S.r1[i] + " -> " + S.r2[i]; }).join("\n") +
      "\n\nMy reflections:\n" + C.scen.map(function (s) { return "- " + s.title + ": " + S.rf[s.id]; }).join("\n") + "\n\nTake this to your next one-to-one with your manager.\n";
    var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-Coaching-Commitments.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-Coaching-Commitments.txt"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function confetti(n) {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#fff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.border = "1px solid rgba(0,0,0,.15)"; b.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; b.style.animationDelay = Math.random() * .5 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { l.remove(); }, 4200);
  }

  /* ---------- Boot ---------- */
  function drawSection() { clearSel(); clearTimers(); var st = $("#stage"); delete st.dataset.cf; draw[SECS[S.sec].id](st); updateDock(); }
  function init() {
    G.initialize();
    var raw = G.getValue("cmi.suspend_data"); if (raw) unpack(raw);
    if (S.passed) S.done.quiz = true;
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); });
    $("#btnBack").onclick = function () { go(S.sec - 1); };
    $("#btnNext").onclick = function () {
      if (SECS[S.sec].id === "commit") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result and commitments are saved. You can close this window."; $("#btnNext").disabled = true; return; }
      go(S.sec + 1);
    };
    document.addEventListener("keydown", function (e) {
      if (SECS[S.sec].id !== "cot") return; var b = e.key === "ArrowLeft" ? $('[data-a="tell"]') : e.key === "ArrowRight" ? $('[data-a="coach"]') : null;
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    });
    window.addEventListener("beforeprint", buildPrint);
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { G.finish(); });
    if (!S.passed && S.sec > 10) S.sec = 10;
    renderNav(); drawSection(); renderNav();
    window.GO_STATE = S; // exposed for the test harness only
  }
  init();
})();
