/* G&O Springs - Management & Leadership pathway - Module 2: Accountability & Ownership player */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "rate", l: "Be honest" }, { id: "owner", l: "Ownership" }, { id: "sc0", l: "Scenario 1" },
    { id: "blame", l: "Blame or Own?" }, { id: "handoff", l: "Delegation" }, { id: "sc1", l: "Scenario 2" }, { id: "tracker", l: "Action Tracker" },
    { id: "account", l: "Holding to account" }, { id: "sc2", l: "Scenario 3" }, { id: "culture", l: "Blame culture" }, { id: "rerate", l: "Before & after" },
    { id: "quiz", l: "Quiz" }, { id: "commit", l: "My commitments" }
  ];
  var IDX = {}; SECS.forEach(function (s, i) { IDX[s.id] = i; });
  var S = { sec: 0, done: {}, r1: [0, 0, 0, 0, 0, 0], r2: [0, 0, 0, 0, 0, 0], scd: [[-1, -1], [-1, -1], [-1, -1]], ref: ["", "", ""], ow: {}, ho: {}, cu: {},
    bb: 0, tb: null, td: null, passed: false, attempts: 0, best: 0, com: { st: "", sp: "", kp: "", a: [{ t: "", d: "" }, { t: "", d: "" }, { t: "", d: "" }] } };
  var Q = null, saveT = null, sel = null, timers = [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clearTimers() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; }

  /* ---------- SCORM persistence ---------- */
  function bits(o, n) { var r = ""; for (var i = 0; i < n; i++) r += o[i] ? "1" : "0"; return r; }
  function unbits(str, o) { for (var i = 0; i < (str || "").length; i++) if (str.charAt(i) === "1") o[i] = true; }
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    var o = { s: S.sec, d: d, r1: S.r1.join(""), r2: S.r2.join(""), sc: S.scd.map(function (x) { return x.map(function (v) { return v < 0 ? "x" : v; }).join(""); }).join(""),
      rf: S.ref, ow: bits(S.ow, 5), ho: bits(S.ho, 6), cu: bits(S.cu, 4), bb: S.bb, tb: S.tb, td: S.td, p: S.passed ? 1 : 0, a: S.attempts, b: S.best,
      c: [S.com.st, S.com.sp, S.com.kp, S.com.a.map(function (x) { return x.t; }), S.com.a.map(function (x) { return x.d; })] };
    var out = JSON.stringify(o);
    if (out.length > 4000) { o.rf = S.ref.map(function (r) { return r.slice(0, 200); }); out = JSON.stringify(o); }
    return out;
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      if (o.r1 && o.r1.length === 6) S.r1 = o.r1.split("").map(Number);
      if (o.r2 && o.r2.length === 6) S.r2 = o.r2.split("").map(Number);
      if (o.sc && o.sc.length === 6) for (var k = 0; k < 3; k++) S.scd[k] = [o.sc.charAt(k * 2), o.sc.charAt(k * 2 + 1)].map(function (c) { return c === "x" ? -1 : +c; });
      if (o.rf && o.rf.length === 3) S.ref = o.rf.map(String);
      unbits(o.ow, S.ow); unbits(o.ho, S.ho); unbits(o.cu, S.cu);
      S.bb = o.bb || 0; S.tb = o.tb == null ? null : o.tb; S.td = o.td == null ? null : o.td;
      S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0;
      if (o.c) { S.com.st = o.c[0] || ""; S.com.sp = o.c[1] || ""; S.com.kp = o.c[2] || ""; for (var j = 0; j < 3; j++) S.com.a[j] = { t: (o.c[3] || [])[j] || "", d: (o.c[4] || [])[j] || "" }; }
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
  var NOTES = { rate: "Rate all 6 statements to continue", owner: "Open all five steps to continue", sc0: "Make both decisions and write your reflection", blame: "Sort every phrase to continue",
    handoff: "Add all 6 parts to the hand-off", sc1: "Make both decisions and write your reflection", tracker: "Play the Action Tracker to continue", account: "Put all 6 steps in order",
    sc2: "Make both decisions and write your reflection", culture: "Open all four questions to continue", rerate: "Re-rate all 6 statements to continue", quiz: "Answer all 10 questions correctly to pass",
    commit: "Fill in Start, Stop, Keep and your 3 dated actions" };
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
  function go(i) {
    if (i < 0 || i >= SECS.length || !unlocked(i)) return;
    S.sec = i; renderNav(); updateDock(); drawSection(); window.scrollTo(0, 0); save();
  }
  function kick(id) { return "Section " + (IDX[id] + 1) + " of " + SECS.length + " · " + SECS[IDX[id]].l; }
  function stars(n, t) { var s = ""; for (var i = 0; i < t; i++) s += i < n ? "&#9733;" : "&#9734;"; return s; }

  /* ---------- Drag & drop engine (mouse + touch + tap + keyboard) ---------- */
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
          moved = true; ghost = chip.cloneNode(true); ghost.className = "chip ghost"; ghost.style.width = rect.width + "px"; document.body.appendChild(ghost); chip.classList.add("dragging"); clearSel();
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
    root.addEventListener("click", function (e) { if (justDragged) return; var t = e.target.closest("[data-drop]"); if (t && sel && !e.target.closest(".chip")) { var c = sel; clearSel(); onDrop(c, t); } });
    root.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var chip = e.target.closest(".chip"); if (chip && !chip.classList.contains("placed")) { e.preventDefault(); pick(chip); return; }
      var t = e.target.closest("[data-drop]"); if (t && sel) { e.preventDefault(); var c = sel; clearSel(); onDrop(c, t); }
    });
  }
  function chipHtml(txt, k) { return '<div class="chip" tabindex="0" role="button" data-k="' + k + '">' + esc(txt) + "</div>"; }

  /* ---------- Shared bits ---------- */
  function sliders(el, arr, id, prefix) {
    var R = C.rate, L = R.scale;
    el.innerHTML = R.q.map(function (q, i) {
      return '<div class="slider-row ' + (arr[i] ? "" : "un") + '" id="' + prefix + 'r' + i + '"><div class="st">' + (i + 1) + ". " + esc(q) + '</div><div class="sr"><small>Never</small><input type="range" min="1" max="5" step="1" value="' + (arr[i] || 3) + '" data-i="' + i + '" aria-label="' + esc(q) + '"><small>Always</small><span class="val" id="' + prefix + 'v' + i + '">' + (arr[i] ? L[arr[i]] : "Slide me") + "</span></div></div>";
    }).join("");
    $$("input[type=range]", el).forEach(function (r) {
      function set() { var i = +r.dataset.i; arr[i] = +r.value; $("#" + prefix + "v" + i).textContent = L[arr[i]]; $("#" + prefix + "r" + i).classList.remove("un"); save(); if (el.onrate) el.onrate(); }
      r.addEventListener("input", set); r.addEventListener("change", set);
    });
  }
  function confetti(n) {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#fff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.border = "1px solid rgba(0,0,0,.15)"; b.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; b.style.animationDelay = Math.random() * .5 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { l.remove(); }, 4200);
  }
  function chainSvg() {
    return '<svg class="hero-chain" viewBox="0 0 200 60" aria-hidden="true"><g fill="none" stroke-width="6" stroke-linecap="round">' +
      '<rect class="lk l1" x="6" y="18" width="52" height="24" rx="12" stroke="#fff"/><rect class="lk l2" x="44" y="18" width="52" height="24" rx="12" stroke="#C60231"/>' +
      '<rect class="lk l3" x="104" y="18" width="52" height="24" rx="12" stroke="#fff"/><path class="gap" d="M100 30h0" stroke="#C60231"/><rect class="lk l4" x="142" y="18" width="52" height="24" rx="12" stroke="#fff"/></g></svg>';
  }

  /* ---------- Screens ---------- */
  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="hero"><div class="hero-copy"><p class="kicker">Management &amp; Leadership pathway · Module 2</p><h1 class="display">Accountability &amp; Ownership</h1>' +
        '<p class="lead">Most dropped balls don\'t fall because people don\'t care. They fall between "I asked" and "it\'s done". This module is about closing that gap, starting with you.</p>' +
        '<div class="chips-row"><span class="tag">About 20 minutes</span><span class="tag">3 real G&amp;O scenarios</span><span class="tag">2 games</span><span class="tag">10-question quiz</span><span class="tag">Your commitments</span></div></div>' +
        '<div class="hero-img">' + chainSvg() + "</div></div>" +
        '<div class="panel firststep"><div class="fs-badge">Step 1</div><div><h3>This is the first step, not a tick-box</h3><p style="margin:0">You\'ll rate yourself honestly, work through three situations every manager here will recognise, and decide what you\'ll actually do differently. Your ratings and reflections aren\'t scored. They\'re for you, and for your next one-to-one with your manager.</p></div></div>' +
        '<div class="panel" style="margin-top:16px"><h3>What you\'ll cover</h3><div class="grid3" style="margin-top:10px"><div><b>1. Own it</b><p class="hint">What ownership really looks like, the language of blame versus ownership, and a late order nobody owned.</p></div><div><b>2. Delegate and follow up</b><p class="hint">The 6-point hand-off, an audit action that went quiet, and the Action Tracker game.</p></div><div><b>3. Hold to account, without blame</b><p class="hint">The accountability conversation, a reject that bounced between Production and Quality, and how to avoid a blame culture.</p></div></div></div>';
      complete("welcome");
    },
    rate: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("rate") + '</p><h2>Be honest: how often do you really...?</h2><p class="lead">Rate yourself as you are today, not as you\'d like to be. Think about the last month, not your best week. You\'ll come back to this at the end.</p><div class="panel" id="rl"></div><div class="honest"><b>Tip:</b> if you\'re not sure, ask yourself what your team would say. That\'s usually the honest answer.</div>';
      var box = $("#rl"); box.onrate = function () { if (S.r1.every(function (v) { return v > 0; })) complete("rate"); }; sliders(box, S.r1, "rate", "a"); box.onrate();
    },
    owner: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("owner") + '</p><h2>What ownership really looks like</h2><p class="lead">Ownership isn\'t about whose fault it was. It\'s about who makes sure it gets sorted. Every problem gives you a choice: drop below the line, or step above it.</p>' +
        '<div class="line-model"><div class="lm above"><h3>Above the line: owner</h3><div class="lm-chips">' + C.above.map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("") + '</div></div><div class="lm-bar"><span>THE LINE</span></div><div class="lm below"><h3>Below the line: blame</h3><div class="lm-chips">' + C.below.map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("") + "</div></div></div>" +
        '<h3 style="margin-top:22px">The ownership loop</h3><p class="hint" style="margin-top:0">Tap each step to open it.</p><div class="counter" id="ocount"></div><div class="loop" id="loop">' +
        C.owner.map(function (o, i) { return '<button type="button" class="habit' + (S.ow[i] ? " open" : "") + '" data-o="' + i + '"><span class="hn">STEP ' + (i + 1) + '</span><span class="ht">' + esc(o.t) + '</span><span class="hb">' + esc(o.b) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + "</div>" +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/team.jpg)"></div><div class="txt"><h3>Your team copies what you do</h3><p>If you walk past an overdue action, a missing label or a half-finished job, you\'ve just set the standard. If you own it, so will they.</p></div></div>';
      function upd() { var n = C.owner.filter(function (o, i) { return S.ow[i]; }).length; $("#ocount").innerHTML = C.owner.map(function (o, i) { return '<span class="dot' + (S.ow[i] ? " on" : "") + '"></span>'; }).join("") + "&nbsp; " + n + " of 5 explored"; if (n === 5) complete("owner"); }
      $$("[data-o]", el).forEach(function (b) { b.onclick = function () { S.ow[b.dataset.o] = true; b.classList.add("open"); upd(); save(); }; });
      upd();
    },
    sc0: function (el) { scenario(el, 0); }, sc1: function (el) { scenario(el, 1); }, sc2: function (el) { scenario(el, 2); },
    blame: function (el) { blameGame(el); },
    handoff: function (el) {
      var H = C.handoff;
      el.innerHTML = '<p class="kicker">' + kick("handoff") + '</p><h2>Delegation: hand over the task, not the accountability</h2><p class="lead">Most actions that go quiet were handed over badly. Here\'s a real-sounding request. Make it impossible to misunderstand by adding each part of the <b>6-point hand-off</b>.</p>' +
        '<div class="ho-wrap"><div class="ho-btns" id="hob">' + H.parts.map(function (p, i) { return '<button type="button" class="hp' + (S.ho[i] ? " on" : "") + '" data-h="' + i + '"><span class="hk">' + esc(p.k) + '</span><span class="ht2">' + esc(p.t) + '</span><span class="hti">' + esc(p.tip) + "</span></button>"; }).join("") + '</div>' +
        '<div class="ho-msg"><div class="ho-head"><span class="av">You</span><div><b>Message to Sam</b><div class="hint" style="margin:0">Clarity <span id="hcl">0</span> / 6</div></div></div><div class="meter" style="margin:8px 0 12px"><i id="hm"></i></div><div class="bubble" id="hbub"></div></div></div>' +
        '<div class="panel" style="margin-top:16px"><h3>Delegating isn\'t dumping</h3><ul class="tips"><li><b>You keep the accountability.</b> If it goes wrong, "I gave it to Sam" isn\'t an answer.</li><li><b>Pick the right person,</b> and think about who would grow by owning it.</li><li><b>Agree it, don\'t just announce it.</b> Ask them to play back what "done" means.</li><li><b>Book the check-in before you walk away.</b></li></ul></div>';
      function upd() {
        var n = 0, parts = [];
        H.parts.forEach(function (p, i) { if (S.ho[i]) { n++; parts.push('<span class="add">' + esc(p.add) + "</span>"); } });
        $("#hbub").innerHTML = (n ? '<span class="was">' + esc(H.vague) + "</span> " : esc(H.vague)) + parts.join(" ");
        $("#hcl").textContent = n; $("#hm").style.width = n / 6 * 100 + "%";
        if (n === 6) { if (!S.done.handoff) confetti(30); complete("handoff"); }
      }
      $$("[data-h]", el).forEach(function (b) { b.onclick = function () { S.ho[b.dataset.h] = true; b.classList.add("on"); upd(); save(); }; });
      upd();
    },
    tracker: function (el) { trackerGame(el); },
    account: function (el) {
      var order = shuffle(C.steps.map(function (s, i) { return i; })), next = 0, miss = 0, already = !!S.done.account;
      el.innerHTML = '<p class="kicker">' + kick("account") + '</p><h2>Holding people to account</h2><p class="lead">Holding someone to account isn\'t telling them off. It\'s a calm, fair conversation that closes the gap. Tap the six steps of a good accountability conversation <b>in the right order</b>.</p>' +
        '<div class="seq"><div class="seq-pool" id="sqp">' + order.map(function (i) { return '<button type="button" class="sq" data-q="' + i + '">' + esc(C.steps[i]) + "</button>"; }).join("") + '</div><ol class="seq-list" id="sql"></ol></div><div class="fb" id="sqf">Which step comes first?</div>' +
        '<div class="panel" style="margin-top:16px"><h3>Make it normal, not dramatic</h3><p style="margin:0">Have the conversation within a day or two of the slip, in private, and keep it to facts. The earlier and calmer it is, the less it feels like a big deal, and the more likely the action gets back on track. If it turns into a conduct or capability matter, follow the G&amp;O procedure and speak to HR.</p></div>';
      function place(i) {
        var li = document.createElement("li"); li.innerHTML = "<b>" + esc(C.steps[i]) + '</b><span>' + esc(C.stepWhy[i]) + "</span>"; $("#sql").appendChild(li);
      }
      if (already) { C.steps.forEach(function (s, i) { place(i); }); $("#sqp").innerHTML = ""; $("#sqf").className = "fb good"; $("#sqf").textContent = "All six in order. Step 6 is the one most managers skip."; return; }
      $$(".sq", el).forEach(function (b) {
        b.onclick = function () {
          var i = +b.dataset.q, f = $("#sqf");
          if (i === next) { b.remove(); place(i); next++; f.className = "fb good"; f.textContent = next === 6 ? "All six in order" + (miss ? " (" + miss + " wrong tap" + (miss > 1 ? "s" : "") + ")" : ", first time") + ". Step 6 is the one most managers skip." : "Yes. What comes next?"; if (next === 6) { confetti(30); complete("account"); } }
          else { miss++; b.classList.add("shake"); setTimeout(function () { b.classList.remove("shake"); }, 450); f.className = "fb bad"; f.textContent = "Not yet. Think about what has to happen before that."; }
        };
      });
    },
    culture: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("culture") + '</p><h2>Accountability without a blame culture</h2><p class="lead">High accountability and low blame go together. When people are afraid of blame, they hide problems, and hidden problems come back as rejects, complaints and accidents.</p>' +
        '<div class="cmp"><div class="cb bad"><h3>Blame</h3><ul><li>Looks back for a name</li><li>"Who did this?"</li><li>People hide mistakes</li><li>The same problem comes back</li></ul></div><div class="cb good"><h3>Accountability</h3><ul><li>Looks forward for a fix</li><li>"What happened, and what allowed it?"</li><li>People raise problems early</li><li>The cause gets removed</li></ul></div></div>' +
        '<h3 style="margin-top:20px">Before you judge the person, ask these four questions</h3><div class="counter" id="ucount"></div><div class="grid2" id="ugrid">' +
        C.culture.map(function (k, i) { return '<button type="button" class="habit' + (S.cu[i] ? " open" : "") + '" data-u="' + i + '"><span class="hn">QUESTION ' + (i + 1) + '</span><span class="ht">' + esc(k.t) + '</span><span class="hb">' + esc(k.b) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + "</div>" +
        '<div class="mgrbox"><h3>Your words set the culture</h3><p style="margin:0">Thank people who raise problems, especially their own mistakes. The first time someone owns up and gets blamed, the whole team learns to keep quiet. Accountability still applies: where there\'s a deliberate breach or a conduct concern, follow the G&amp;O procedure and speak to HR.</p></div>';
      function upd() { var n = C.culture.filter(function (k, i) { return S.cu[i]; }).length; $("#ucount").innerHTML = C.culture.map(function (k, i) { return '<span class="dot' + (S.cu[i] ? " on" : "") + '"></span>'; }).join("") + "&nbsp; " + n + " of 4 explored"; if (n === 4) complete("culture"); }
      $$("[data-u]", el).forEach(function (b) { b.onclick = function () { S.cu[b.dataset.u] = true; b.classList.add("open"); upd(); save(); }; });
      upd();
    },
    rerate: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("rerate") + '</p><h2>Before and after: rate yourself again</h2><p class="lead">Same six statements. Knowing what you know now, how often do you <b>really</b> do these? Many managers score themselves lower the second time. That\'s not failure. It means you\'re seeing it more clearly.</p><div class="panel" id="rr"></div><div id="ba"></div>';
      var box = $("#rr");
      box.onrate = function () {
        if (!S.r2.every(function (v) { return v > 0; })) { $("#ba").innerHTML = ""; return; }
        var low = lowest();
        $("#ba").innerHTML = '<div class="panel" style="margin-top:16px"><h3>Your before and after</h3><div class="ba-key"><span class="k1"></span>Start of module <span class="k2"></span>Now</div>' +
          C.rate.q.map(function (q, i) { var d = S.r2[i] - S.r1[i]; return '<div class="ba-row' + (low.indexOf(i) > -1 ? " low" : "") + '"><div class="ba-q">' + esc(q) + (low.indexOf(i) > -1 ? ' <em>Focus area</em>' : "") + '</div><div class="ba-bars"><div class="b1" style="width:' + S.r1[i] * 20 + '%"></div><div class="b2" style="width:' + S.r2[i] * 20 + '%"></div></div><div class="ba-d ' + (d < 0 ? "dn" : d > 0 ? "up" : "") + '">' + (d > 0 ? "+" + d : d) + "</div></div>"; }).join("") +
          '<p class="hint" style="margin:12px 0 0">Your two focus areas are highlighted. You\'ll use them on your commitments page.</p></div>';
        complete("rerate");
      };
      sliders(box, S.r2, "rerate", "b"); box.onrate();
    },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done.</p><button class="btn btn-ghost" id="qre">Practise again</button></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); }; return;
      }
      if (!Q) startQuiz(); drawQuiz(el);
    },
    commit: function (el) { commitPage(el); }
  };

  function lowest() {
    var arr = S.r2.every(function (v) { return v > 0; }) ? S.r2 : S.r1;
    return arr.map(function (v, i) { return { v: v, i: i }; }).sort(function (a, b) { return a.v - b.v || a.i - b.i; }).slice(0, 2).map(function (o) { return o.i; });
  }

  /* ---------- Scenarios (branching + honest reflection) ---------- */
  function scenario(el, n) {
    var sc = C.scenarios[n], id = "sc" + n, st = S.scd[n], L = "ABC";
    function head() { return '<p class="kicker">' + kick(id) + '</p><div class="scn-banner" style="background-image:url(assets/img/' + sc.img + '.jpg)"><div><span class="scn-tag">' + esc(sc.tag) + '</span><h2>' + esc(sc.title) + "</h2></div></div>"; }
    function opts(D, pre) { return '<div class="opts">' + shuffle(D.o.map(function (x, k) { return k; })).map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + L[j] + "</span>" + esc(D.o[k].t) + "</button>"; }).join("") + "</div>"; }
    function mark(D, b, k) {
      $$(".opt", el).forEach(function (x) { x.disabled = true; if (D.o[+x.dataset.k].r === 2) x.classList.add("right"); });
      var r = D.o[k].r; if (r === 1) b.classList.add("ok"); else if (r === 0) b.classList.add("wrong");
      return r;
    }
    function step1() {
      el.innerHTML = head() + '<div class="panel"><div class="sit-text">' + esc(sc.intro) + '</div><div class="dstep"><span>Decision 1 of 2</span>' + esc(sc.d1.q) + "</div>" + opts(sc.d1) + '<div id="sx"></div></div>';
      var lock = false;
      $$(".opt", el).forEach(function (b) {
        b.onclick = function () {
          if (lock) return; lock = true; var k = +b.dataset.k, r = mark(sc.d1, b, k); st[0] = k; st[1] = -1; save();
          $("#sx").innerHTML = '<div class="conseq ' + ["bad", "ok", "good"][r] + '"><b>What happens next</b><p>' + esc(sc.d1.o[k].c) + '</p></div><div style="margin-top:14px;text-align:right"><button class="btn btn-primary" id="sn">Next decision</button></div>';
          $("#sn").onclick = function () { step2(); window.scrollTo(0, 0); }; $("#sn").focus();
        };
      });
    }
    function step2() {
      var c1 = sc.d1.o[st[0]];
      el.innerHTML = head() + '<div class="panel"><div class="sofar"><b>So far:</b> ' + esc(c1.c) + '</div><div class="dstep"><span>Decision 2 of 2</span>' + esc(sc.d2.q) + "</div>" + opts(sc.d2) + '<div id="sx"></div></div>';
      var lock = false;
      $$(".opt", el).forEach(function (b) {
        b.onclick = function () {
          if (lock) return; lock = true; var k = +b.dataset.k, r = mark(sc.d2, b, k); st[1] = k; save();
          $("#sx").innerHTML = '<div class="explain ' + ["bad", "ok", "good"][r] + '">' + ["Not the strongest choice. ", "Reasonable, but there's a better one. ", "Strong choice. "][r] + esc(sc.d2.o[k].f) + '</div><div style="margin-top:14px;text-align:right"><button class="btn btn-primary" id="sn">Now be honest</button></div>';
          $("#sn").onclick = function () { reflect(); window.scrollTo(0, 0); }; $("#sn").focus();
        };
      });
    }
    function reflect() {
      var p = sc.d1.o[st[0]].r + sc.d2.o[st[1]].r, out = p === 4 ? ["Ownership in action", "good"] : p >= 2 ? ["Partly owned", "ok"] : ["Ball dropped", "bad"];
      el.innerHTML = head() + '<div class="outcome ' + out[1] + '"><div class="oc-score">' + p + "<small>/4</small></div><div><b>" + out[0] + '</b><p>Decision 1: ' + esc(sc.d1.o[st[0]].t) + '<br>Decision 2: ' + esc(sc.d2.o[st[1]].t) + "</p></div></div>" +
        '<div class="reflect"><h3>What would YOU actually do? Be honest.</h3><p>Not the "right" answer, but what you\'d really do on a busy day. Think about the last time something like this happened in your area. What did you do, and what would you do differently now?</p>' +
        '<textarea id="rf" maxlength="300" placeholder="e.g. Honestly, I\'d probably have... Next time I will...">' + esc(S.ref[n]) + '</textarea><div class="cc" id="rfc"></div><p class="hint" style="margin:6px 0 0">Saved privately with your progress. It isn\'t scored.</p></div>' +
        '<div style="margin-top:14px"><button class="btn btn-ghost" id="srp">Replay this scenario</button></div>';
      function chk() { var v = S.ref[n].trim(); $("#rfc").textContent = S.ref[n].length + " / 300" + (v.length > 0 && v.length < 15 ? " · a little more, please" : ""); if (v.length >= 15 && st[0] >= 0 && st[1] >= 0) complete(id); else uncomplete(id); }
      $("#rf").addEventListener("input", function (e) { S.ref[n] = e.target.value; chk(); save(); });
      $("#srp").onclick = function () { st[0] = -1; st[1] = -1; save(); step1(); window.scrollTo(0, 0); };
      chk();
    }
    if (st[0] >= 0 && st[1] >= 0) reflect(); else if (st[0] >= 0) step2(); else step1();
  }

  /* ---------- Game 1: Blame or Own? (timed sort) ---------- */
  function blameGame(el) {
    var D = C.blame, total = D.items.length, n = 0, first = 0, tried = {}, left = 60, over = false;
    el.innerHTML = '<p class="kicker">' + kick("blame") + "</p><h2>Game: " + D.title + '</h2><p class="lead">' + D.intro + "</p>" +
      '<div class="gamebar"><div class="g-timer" id="gt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></svg><span id="gtv">60</span>s</div><div class="g-score">Score <b id="gs">0</b></div><div class="stars" id="st"></div>' + (S.bb ? '<div class="g-best">Best ' + S.bb + "</div>" : "") + '</div>' +
      '<div class="gstart" id="gst"><button class="btn btn-primary" id="gGo">Start the clock</button></div><div class="dd-wrap hidden" id="dd">' +
      '<div class="pool" id="pool">' + shuffle(D.items.map(function (it, i) { return { it: it, i: i }; })).map(function (o) { return chipHtml(o.it.t, o.i); }).join("") + "</div>" +
      '<div class="buckets">' + [["a", "\u2713 "], ["b", "\u2717 "]].map(function (p) { var b = D[p[0]]; return '<div class="bucket ' + b.cls + '" data-drop="' + p[0] + '" tabindex="0"><h3>' + p[1] + b.name + '</h3><div class="sub">' + b.sub + '</div><div class="drop"></div></div>'; }).join("") + '</div></div><div class="fb" id="fb">Drag a phrase into a box, or tap a phrase then tap a box.</div>';
    function score() { return first * 100 + (over ? 0 : 0); }
    function upd() { $("#gs").textContent = score() + (n === total && !over ? left * 10 : 0); $("#st").innerHTML = stars(Math.round(first / total * 5), 5); }
    $("#gGo").onclick = function () {
      $("#gst").classList.add("hidden"); $("#dd").classList.remove("hidden");
      var t = setInterval(function () {
        if (n === total) return clearInterval(t);
        left--; $("#gtv").textContent = Math.max(0, left); if (left <= 10) $("#gt").classList.add("hot");
        if (left <= 0) { clearInterval(t); over = true; $("#fb").className = "fb bad"; $("#fb").textContent = "Time's up! No time bonus, but finish sorting the rest to continue."; }
      }, 1000); timers.push(t);
    };
    dragSetup($("#dd"), function (chip, box) {
      var it = D.items[+chip.dataset.k], fb = $("#fb");
      if (it.k === box.dataset.drop) {
        box.querySelector(".drop").appendChild(chip); chip.classList.add("placed", "good"); chip.removeAttribute("tabindex");
        n++; if (!tried[chip.dataset.k]) first++; fb.className = "fb good"; fb.textContent = it.w; upd();
        if (n === total) {
          var fin = first * 100 + (over ? 0 : Math.max(0, left) * 10); S.bb = Math.max(S.bb, fin);
          fb.textContent = "All sorted! " + first + " of " + total + " right first time" + (over ? "" : " with " + left + "s left") + ". Score: " + fin + ". Listen out for these phrases in your own team, and in yourself.";
          $("#gs").textContent = fin; confetti(50); complete("blame"); save(true);
        }
      } else { tried[chip.dataset.k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "Not quite. Read it again: does it move things forward, or point somewhere else?"; }
    });
    upd();
  }

  /* ---------- Game 2: Action Tracker (juggle 8 actions against fuses) ---------- */
  function trackerGame(el) {
    var T = C.tracker, FUSE = 15000, SLOTS = 3;
    el.innerHTML = '<p class="kicker">' + kick("tracker") + '</p><h2>Game: Action Tracker</h2><p class="lead">' + esc(T.intro) + '</p>' +
      '<div class="rules">' + T.rules.map(function (r) { return '<div class="rule r-' + r.k + '"><b>' + r.t + "</b><span>" + esc(r.d) + "</span></div>"; }).join("") + "</div>" +
      '<div class="gamebar"><div class="g-score">Score <b id="ts">0</b></div><div class="g-balls" id="tballs"></div><div class="g-left">Actions left <b id="tl">8</b></div>' + (S.tb != null ? '<div class="g-best">Best ' + S.tb + "</div>" : "") + '</div>' +
      '<div class="trk" id="trk"><div class="trk-start"><div class="juggle" aria-hidden="true"><i></i><i></i><i></i></div><button class="btn btn-primary" id="tGo">Start the clock</button><p class="hint">Each action has a 15-second fuse. Up to three are live at once.</p></div></div><div id="tend"></div>';
    $("#tGo").onclick = run;
    function run() {
      clearTimers();
      var queue = shuffle(T.items.map(function (x, i) { return i; })), live = {}, score = 0, dropped = 0, resolved = 0, log = [];
      $("#trk").innerHTML = '<div class="slots">' + [0, 1, 2].map(function (s) { return '<div class="slot-t" id="ts' + s + '"></div>'; }).join("") + '</div><div class="tlog" id="tlog"></div>';
      $("#tend").innerHTML = "";
      function hud() { $("#ts").textContent = score; $("#tl").textContent = T.items.length - resolved; $("#tballs").innerHTML = "Dropped balls " + '<span class="balls">' + [0, 1, 2, 3, 4, 5, 6, 7].slice(0, Math.max(dropped, 0)).map(function () { return "<i></i>"; }).join("") + "</span> <b>" + dropped + "</b>"; }
      function spawn(s) {
        if (!queue.length) return;
        var i = queue.shift(), it = T.items[i], slot = $("#ts" + s); if (!slot) return;
        live[s] = { i: i, t0: Date.now() };
        slot.innerHTML = '<div class="tcard" data-i="' + i + '"><div class="tc-t">' + esc(it.t) + '</div><div class="tc-d">' + esc(it.d) + '</div><div class="fuse"><i id="tf' + s + '"></i></div><div class="tbtns">' +
          T.rules.map(function (r) { return '<button type="button" class="tb tb-' + r.k + '" data-a="' + r.k + '">' + r.t + "</button>"; }).join("") + "</div></div>";
        $$(".tb", slot).forEach(function (b) { b.onclick = function () { answer(s, b.dataset.a, b); }; });
      }
      function resolve(s, ok, msg, cls) {
        var L = live[s]; if (!L) return; delete live[s]; resolved++;
        var it = T.items[L.i], card = $("#ts" + s + " .tcard");
        if (card) { card.classList.add(cls); card.querySelector(".tbtns").innerHTML = '<div class="tc-res">' + msg + "</div>"; }
        log.unshift({ it: it, ok: ok, msg: msg }); log = log.slice(0, 8);
        $("#tlog").innerHTML = log.slice(0, 3).map(function (x) { return '<div class="tl ' + (x.ok ? "good" : "bad") + '"><b>' + esc(x.it.t) + ":</b> " + esc(x.it.w) + "</div>"; }).join("");
        hud();
        var tt = setTimeout(function () { var sl = $("#ts" + s); if (sl) sl.innerHTML = ""; if (queue.length) spawn(s); else if (resolved === T.items.length) end(); }, 1300); timers.push(tt);
      }
      function answer(s, a, b) {
        var L = live[s]; if (!L) return; var it = T.items[L.i];
        if (a === it.a) { var frac = Math.max(0, 1 - (Date.now() - L.t0) / FUSE); var pts = 100 + Math.round(frac * 50); score += pts; resolve(s, true, "&#10003; +" + pts + " · " + esc(it.a.charAt(0).toUpperCase() + it.a.slice(1)), "win"); }
        else { score -= 50; dropped++; resolve(s, false, "&#10007; &minus;50 · it was " + esc(it.a.toUpperCase()), "lose"); }
      }
      var tick = setInterval(function () {
        Object.keys(live).forEach(function (s) {
          var L = live[s], f = 1 - (Date.now() - L.t0) / FUSE, bar = $("#tf" + s);
          if (bar) { bar.style.width = Math.max(0, f * 100) + "%"; bar.className = f < 0.3 ? "hot" : ""; }
          if (f <= 0) { score -= 75; dropped++; resolve(+s, false, "&#128165; Fuse burnt out &minus;75 · it was " + esc(T.items[L.i].a.toUpperCase()), "lose"); }
        });
      }, 100); timers.push(tick);
      function end() {
        clearTimers();
        var good = T.items.length - dropped, st = dropped === 0 ? 5 : dropped === 1 ? 4 : dropped <= 3 ? 3 : dropped <= 5 ? 2 : 1;
        S.tb = S.tb == null ? score : Math.max(S.tb, score); S.td = S.td == null ? dropped : Math.min(S.td, dropped);
        $("#trk").innerHTML = '<div class="result" style="padding:26px"><p class="kicker" style="color:#f3b3c0">Action log cleared</p><div class="bigscore">' + score + '<small> pts</small></div><div class="stars big">' + stars(st, 5) + '</div><p style="margin:6px 0 0">' + good + " of 8 handled well · " + dropped + " dropped ball" + (dropped === 1 ? "" : "s") + "</p></div>";
        $("#tend").innerHTML = '<div class="panel" style="margin-top:16px"><h3>The right call for each action</h3><div class="trev">' + T.items.map(function (it) { return '<div class="tr-row"><span class="tb tb-' + it.a + ' static">' + it.a.charAt(0).toUpperCase() + it.a.slice(1) + "</span><div><b>" + esc(it.t) + "</b><br><span class=\"hint\">" + esc(it.w) + "</span></div></div>"; }).join("") + '</div>' +
          '<div class="mgrbox" style="margin-top:14px"><h3>The lesson behind the game</h3><p style="margin:0">Actions rarely fail because nobody cared. They fail when nobody owns them, when they go quiet, or when they get closed on someone\'s word. Keep one live action log, review it weekly, and give every line an owner and a date.</p></div>' +
          '<div style="margin-top:14px"><button class="btn btn-ghost" id="tAgain">Play again</button></div></div>';
        $("#tAgain").onclick = run;
        if (dropped <= 1) confetti(60);
        complete("tracker"); save(true);
      }
      hud(); for (var s = 0; s < SLOTS; s++) (function (s) { var tt = setTimeout(function () { spawn(s); }, s * 2500); timers.push(tt); })(s);
    }
  }

  /* ---------- Quiz (100% to pass, reshuffled every attempt) ---------- */
  function startQuiz() {
    var qo = shuffle(C.quiz.map(function (q, i) { return i; }));
    Q = { i: 0, qo: qo, ans: [], right: 0, order: qo.map(function (qi) { return shuffle(C.quiz[qi].o.map(function (t, k) { return k; })); }), fin: false, locked: false };
  }
  function drawQuiz(el) {
    var T = C.quiz.length; if (Q.fin) return drawQuizEnd(el);
    var qi = Q.qo[Q.i], q = C.quiz[qi], ord = Q.order[Q.i], L = "ABCD";
    el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><div class="qdots">' + C.quiz.map(function (x, i) { return '<i class="' + (i === Q.i ? "cur" : Q.ans[i] === true ? "ok" : Q.ans[i] === false ? "no" : "") + '"></i>'; }).join("") + "</div>" +
      '<div class="panel"><div class="q-count">Question ' + (Q.i + 1) + " of " + T + (S.attempts ? " · Attempt " + (S.attempts + 1) : "") + '</div><div class="q-text" data-q="' + qi + '">' + esc(q.q) + '</div><div class="opts">' +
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
      (pass ? "Press Continue to write your commitments." : "Have a look at the answers below and try again. The questions and answers will be reshuffled. You can retry as many times as you like.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>');
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- Commitments ---------- */
  function learnerName() { var n = G.getValue("cmi.core.student_name") || ""; if (n.indexOf(",") > -1) { var p = n.split(","); n = p[1].trim() + " " + p[0].trim(); } return n; }
  function today() { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function fmtDate(d) { if (!d) return ""; var p = d.split("-"); if (p.length !== 3) return d; return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function commitOk() { var c = S.com; return c.st.trim().length >= 5 && c.sp.trim().length >= 5 && c.kp.trim().length >= 5 && c.a.every(function (x) { return x.t.trim().length >= 8 && !!x.d; }); }
  function commitPage(el) {
    var nm = learnerName(), low = lowest(), c = S.com;
    el.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">Quiz passed · 100%</p><h2>' + (nm ? esc(nm.split(" ")[0]) + ", now" : "Now") + ' make it real</h2><p>Learning only counts if something changes on Monday. Write down what you\'ll start, stop and keep doing, and three specific actions with dates.</p>' + (nm ? '<p style="margin-top:8px;color:#fff;font-weight:700">Name: ' + esc(nm) + "</p>" : "") + "</div>" +
      '<div class="panel" style="margin-top:16px"><h3>Your focus areas from the self-rating</h3><div class="sugg" id="csg">' + low.map(function (i) { return '<button type="button" data-cs="' + i + '">+ ' + esc(C.rate.tips[i]) + "</button>"; }).join("") + '</div><p class="hint" style="margin:8px 0 0">Tap one to drop it into "Start doing", or write your own.</p></div>' +
      '<div class="ssk">' + [["st", "Start doing", "Something new you'll do from this week", "e.g. Booking a check-in date every time I delegate"], ["sp", "Stop doing", "A habit that lets balls drop or creates blame", "e.g. Doing overdue actions myself instead of having the conversation"], ["kp", "Keep doing", "Something that already works, so protect it", "e.g. Owning customer issues personally"]].map(function (f) {
        return '<div class="ssk-c ssk-' + f[0] + '"><h3>' + f[1] + '</h3><p class="hint">' + f[2] + '</p><textarea id="c_' + f[0] + '" maxlength="160" placeholder="' + esc(f[3]) + '">' + esc(c[f[0]]) + "</textarea></div>"; }).join("") + "</div>" +
      '<div class="panel" style="margin-top:16px"><h3>My 3 specific actions</h3><p class="hint" style="margin-top:0">Make them specific: who, what and by when.</p>' + [0, 1, 2].map(function (i) {
        return '<div class="act-row"><span class="an">' + (i + 1) + '</span><input type="text" id="ca' + i + '" maxlength="120" value="' + esc(c.a[i].t) + '" placeholder="' + ["e.g. Review my open action log with each team leader and give every line an owner and date", "e.g. Re-brief Sam on the coiling labels using the 6-point hand-off", "e.g. Agree a joint document-control action with the Quality lead"][i] + '" aria-label="Action ' + (i + 1) + '"><input type="date" id="cd' + i + '" value="' + esc(c.a[i].d) + '" aria-label="Date for action ' + (i + 1) + '"></div>'; }).join("") + "</div>" +
      '<div class="one2one"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2.5-5 5-5s5 2 5 5M11 20c0-3 2.5-5 5-5s5 2 5 5"/></svg><div><b>Take this to your next one-to-one with your manager.</b> Print it or save it, talk it through, and ask them to check in with you on your dates. That\'s accountability in action.</div></div>' +
      '<div class="plan-actions" style="margin-top:16px"><button class="btn btn-primary" id="pPrint">Print / save as PDF</button><button class="btn btn-dark" id="pDown">Download as text file</button></div><div class="hint" id="cst" style="margin-top:8px"></div>';
    function chk() { var ok = commitOk(); $("#cst").textContent = ok ? "All filled in. Your commitments are saved." : "Fill in all three boxes and three actions with dates to finish."; if (ok) { if (!S.done.commit) confetti(70); complete("commit"); } else uncomplete("commit"); }
    ["st", "sp", "kp"].forEach(function (k) { $("#c_" + k).addEventListener("input", function (e) { c[k] = e.target.value; chk(); save(); }); });
    [0, 1, 2].forEach(function (i) {
      $("#ca" + i).addEventListener("input", function (e) { c.a[i].t = e.target.value; chk(); save(); });
      $("#cd" + i).addEventListener("input", function (e) { c.a[i].d = e.target.value; chk(); save(); });
      $("#cd" + i).addEventListener("change", function (e) { c.a[i].d = e.target.value; chk(); save(); });
    });
    $$("[data-cs]", el).forEach(function (b) { b.onclick = function () { var t = C.rate.tips[+b.dataset.cs]; c.st = c.st.trim() ? (c.st.trim() + " " + t).slice(0, 160) : t; $("#c_st").value = c.st; chk(); save(); }; });
    $("#pPrint").onclick = doPrint; $("#pDown").onclick = doDownload; buildPrint(); chk();
  }
  function buildPrint() {
    var nm = learnerName(), c = S.com;
    $("#printSheet").innerHTML = '<div class="ph"><img src="assets/logo.svg" alt="G&amp;O Springs"><div style="text-align:right;font-weight:700">Management &amp; Leadership · Module 2<br>Accountability &amp; Ownership<br><span style="font-weight:500;font-size:13px">' + today() + "</span></div></div><h1>My commitments</h1>" +
      '<div class="row"><b>Name:</b> ' + (nm ? esc(nm) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + "</div>" +
      '<div class="pssk"><div><h4>Start doing</h4><p>' + esc(c.st) + "</p></div><div><h4>Stop doing</h4><p>" + esc(c.sp) + "</p></div><div><h4>Keep doing</h4><p>" + esc(c.kp) + "</p></div></div>" +
      '<div class="row"><b>My 3 specific actions</b></div>' + c.a.map(function (a, i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(a.t) + (a.d ? ' <em style="float:right;font-weight:600">by ' + esc(fmtDate(a.d)) + "</em>" : "") + "</div>"; }).join("") +
      '<div class="row" style="margin-top:14px"><b>My self-rating (start of module → end):</b></div><table class="prt">' + C.rate.q.map(function (q, i) { return "<tr><td>" + esc(q) + "</td><td>" + (C.rate.scale[S.r1[i]] || "-") + " → " + (C.rate.scale[S.r2[i]] || "-") + "</td></tr>"; }).join("") + "</table>" +
      '<div class="row" style="margin-top:16px"><b>Discussed at my one-to-one with my manager on:</b><div class="line"></div></div><div class="row"><b>Manager\'s notes and check-in dates:</b><div class="line"></div><div class="line"></div><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function doDownload() {
    var nm = learnerName(), c = S.com;
    var txt = "G&O Springs - Management & Leadership pathway\nModule 2: Accountability & Ownership\nMY COMMITMENTS\n" + (nm ? "Name: " + nm + "\n" : "") + "Date: " + today() + "\n\n" +
      "START doing: " + c.st + "\nSTOP doing: " + c.sp + "\nKEEP doing: " + c.kp + "\n\nMy 3 specific actions:\n" + c.a.map(function (a, i) { return (i + 1) + ". " + a.t + (a.d ? " (by " + fmtDate(a.d) + ")" : ""); }).join("\n") +
      "\n\nMy self-rating (start -> end of module):\n" + C.rate.q.map(function (q, i) { return "- " + q + " " + (C.rate.scale[S.r1[i]] || "-") + " -> " + (C.rate.scale[S.r2[i]] || "-"); }).join("\n") +
      "\n\nTake this to your next one-to-one with your manager.\nDiscussed on: ____________________\n";
    var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-Commitments-Accountability-Ownership.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-Commitments-Accountability-Ownership.txt"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- Boot ---------- */
  function drawSection() { clearSel(); clearTimers(); draw[SECS[S.sec].id]($("#stage")); updateDock(); }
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
    window.addEventListener("beforeprint", buildPrint);
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { save(true); G.finish(); });
    if (SECS[S.sec].id === "commit" && !S.passed) S.sec = IDX.quiz;
    while (S.sec > 0 && !unlocked(S.sec)) S.sec--;
    renderNav(); drawSection(); renderNav();
    window.GO_STATE = S; // exposed for the test harness only
  }
  init();
})();
