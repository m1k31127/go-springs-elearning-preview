/* G&O Springs — Leadership Fundamentals player (SCORM 1.2) */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "rate", l: "Honest self-rating" }, { id: "role", l: "The manager's job" }, { id: "vs", l: "Leading vs supervising" },
    { id: "swipe", l: "Game: Leader or Supervisor?" }, { id: "s0", l: "Scenario: the friend" }, { id: "expect", l: "Setting expectations" }, { id: "standard", l: "Game: Set the Standard" },
    { id: "s2", l: "Scenario: the new starter" }, { id: "example", l: "Leading by example" }, { id: "s1", l: "Scenario: walking past" }, { id: "trust", l: "Trust & respect" },
    { id: "rerate", l: "Before & after" }, { id: "quiz", l: "Quiz" }, { id: "commit", l: "My commitments" }
  ];
  var MINREF = 20, MAXREF = 400;
  var S = { sec: 0, done: {}, r1: [0, 0, 0, 0, 0, 0, 0, 0], r2: [0, 0, 0, 0, 0, 0, 0, 0], least: -1, ro: {}, eo: {}, lp: -1, sw: 0, st: 0,
    sc: [{ p: [], ref: "" }, { p: [], ref: "" }, { p: [], ref: "" }], passed: false, attempts: 0, best: 0, cm: { start: "", stop: "", keep: "", a: [{ t: "", d: "" }, { t: "", d: "" }, { t: "", d: "" }] } };
  var Q = null, saveT = null, sel = null, timers = [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function stars(n, t) { var s = ""; for (var i = 0; i < t; i++) s += i < n ? "&#9733;" : "&#9734;"; return s; }
  function kill() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; }

  /* ---------- SCORM persistence (cmi.suspend_data, 4096 char limit) ---------- */
  function bits(o, n) { var r = ""; for (var i = 0; i < n; i++) r += o[i] ? "1" : "0"; return r; }
  function unbits(str, o) { for (var i = 0; i < (str || "").length; i++) if (str.charAt(i) === "1") o[i] = true; }
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    var o = { s: S.sec, d: d, r1: S.r1.join(""), r2: S.r2.join(""), l: S.least, ro: bits(S.ro, 6), eo: bits(S.eo, 4), lp: S.lp, sw: S.sw, st: S.st,
      sc: S.sc.map(function (x) { return [x.p.join(""), x.ref]; }), p: S.passed ? 1 : 0, a: S.attempts, b: S.best,
      cm: [S.cm.start, S.cm.stop, S.cm.keep].concat(S.cm.a.map(function (x) { return x.t + "|" + x.d; })) };
    var out = JSON.stringify(o), cut = MAXREF;
    while (out.length > 4000 && cut > 60) { cut -= 40; o.sc = S.sc.map(function (x) { return [x.p.join(""), x.ref.slice(0, cut)]; }); out = JSON.stringify(o); }
    return out;
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      if (o.r1 && o.r1.length === 8) S.r1 = o.r1.split("").map(Number);
      if (o.r2 && o.r2.length === 8) S.r2 = o.r2.split("").map(Number);
      S.least = o.l == null ? -1 : o.l; unbits(o.ro, S.ro); unbits(o.eo, S.eo); S.lp = o.lp == null ? -1 : o.lp; S.sw = o.sw || 0; S.st = o.st || 0;
      if (o.sc && o.sc.length === 3) S.sc = o.sc.map(function (x) { return { p: (x[0] || "").split("").map(Number), ref: x[1] || "" }; });
      S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0;
      if (o.cm && o.cm.length === 6) { S.cm.start = o.cm[0]; S.cm.stop = o.cm[1]; S.cm.keep = o.cm[2]; S.cm.a = o.cm.slice(3).map(function (x) { var p = String(x).split("|"); return { t: p[0] || "", d: p[1] || "" }; }); }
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
  var NOTES = {
    rate: "Rate all 8 statements honestly to continue", role: "Open all six cards and pick one to continue", swipe: "Finish the game with 9 or more correct", s0: "Make both decisions and write your reflection",
    standard: "Build all 3 expectations to continue", s2: "Make both decisions and write your reflection", example: "Open all four cards to continue", s1: "Make both decisions and write your reflection",
    trust: "Sort every action to continue", rerate: "Re-rate all 8 statements to continue", quiz: "Answer all 10 questions correctly to pass", commit: "Complete Start, Stop, Keep and 3 dated actions"
  };
  function updateDock() {
    var id = SECS[S.sec].id, ok = !!S.done[id];
    $("#btnBack").disabled = S.sec === 0;
    var nx = $("#btnNext");
    nx.textContent = id === "welcome" ? "Let's start" : id === "commit" ? "Finish" : "Continue";
    nx.disabled = !ok && id !== "welcome" && id !== "vs" && id !== "expect";
    $("#dockNote").textContent = ok ? "" : (NOTES[id] || "");
  }
  function complete(id) { if (!S.done[id]) { S.done[id] = true; save(true); } renderNav(); updateDock(); }
  function uncomplete(id) { if (S.done[id]) { delete S.done[id]; save(); renderNav(); updateDock(); } }
  function go(i) {
    var cur = SECS[S.sec].id; if (i > S.sec && (cur === "welcome" || cur === "vs" || cur === "expect")) S.done[cur] = true;
    if (i < 0 || i >= SECS.length || !unlocked(i)) return;
    S.sec = i; renderNav(); updateDock(); drawSection(); window.scrollTo(0, 0); save();
  }
  function kick(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return "Section " + (i + 1) + " · " + SECS[i].l; return ""; }

  /* ---------- Drag & drop engine (bucket sorts) ---------- */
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
    root.addEventListener("click", function (e) { if (justDragged) return; var t = e.target.closest("[data-drop]"); if (t && sel && !e.target.closest(".chip")) { var c = sel; clearSel(); onDrop(c, t); } });
    root.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var chip = e.target.closest(".chip");
      if (chip && !chip.classList.contains("placed")) { e.preventDefault(); pick(chip); return; }
      var t = e.target.closest("[data-drop]"); if (t && sel) { e.preventDefault(); var c = sel; clearSel(); onDrop(c, t); }
    });
  }
  function chipHtml(txt, k) { return '<div class="chip" tabindex="0" role="button" data-k="' + k + '">' + esc(txt) + "</div>"; }

  /* ---------- Shared bits ---------- */
  function sliders(el, arr, onAll) {
    el.innerHTML = C.rating.map(function (r, i) {
      var v = arr[i];
      return '<div class="slider-row' + (v ? "" : " un") + '"><div class="st">' + (i + 1) + ". How often do I really&hellip; " + esc(r.t.charAt(0).toLowerCase() + r.t.slice(1)) + '?</div><div class="sr"><small>Never</small><input type="range" min="1" max="5" step="1" value="' + (v || 3) + '" data-i="' + i + '" aria-label="' + esc(r.t) + '"><small>Always</small><span class="val">' + (v ? C.scale[v - 1] : "Not rated") + "</span></div></div>";
    }).join("");
    $$("input[type=range]", el).forEach(function (inp) {
      var h = function () { var i = +inp.dataset.i, v = +inp.value; arr[i] = v; var row = inp.closest(".slider-row"); row.classList.remove("un"); row.querySelector(".val").textContent = C.scale[v - 1]; save(); onAll(arr.every(function (x) { return x > 0; })); };
      inp.addEventListener("input", h); inp.addEventListener("change", h); inp.addEventListener("pointerdown", function () { if (!arr[+inp.dataset.i]) h(); });
    });
    onAll(arr.every(function (x) { return x > 0; }));
  }
  function confetti(n) {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#fff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.border = "1px solid rgba(0,0,0,.15)"; b.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; b.style.animationDelay = Math.random() * .5 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { l.remove(); }, 4200);
  }

  /* ---------- Screens ---------- */
  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="screen"><div class="hero"><div class="hero-copy"><p class="kicker">Management &amp; Leadership pathway · Module 1</p><h1 class="display">Leadership Fundamentals</h1>' +
        '<p class="lead">This isn\'t a tick-box course. It\'s the first step in looking honestly at how you lead, and deciding what you\'ll do differently from Monday.</p>' +
        '<div class="chips-row"><span class="tag">About 20 minutes</span><span class="tag">2 games</span><span class="tag">3 real scenarios</span><span class="tag">10-question quiz · 100% to pass</span></div></div><div class="hero-img"></div></div>' +
        '<div class="first-step"><b class="big">1</b><div><h3 style="margin:0 0 4px">Why this is step one</h3><p style="margin:0">Everything else in the pathway, from accountability and feedback to coaching, performance and continuous improvement, is built on the basics in this module: knowing your job as a manager, setting clear expectations, leading by example and earning trust.</p></div></div>' +
        '<div class="panel"><h3>How it works</h3><div class="grid3" style="margin-top:10px"><div><b>1. Be honest</b><p class="hint">Rate yourself on 8 everyday leadership habits. They\'re not marked. They\'re for you.</p></div><div><b>2. Play and decide</b><p class="hint">Two quick games and three G&amp;O scenarios with choices and consequences. After each one: what would <em>you</em> actually do?</p></div><div><b>3. Commit</b><p class="hint">Re-rate yourself, pass the quiz, and leave with Start / Stop / Keep and three dated actions to take to your next one-to-one.</p></div></div></div>' +
        '<p class="hint" style="margin-top:14px">Your progress and answers save automatically, so you can stop and come back.</p></div>';
    },
    rate: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("rate") + '</p><h2>How do you <em>really</em> lead?</h2><p class="lead">Rate how often you actually do each of these, not how often you mean to. Think about the last two weeks.</p>' +
        '<div class="honest"><p><b>Be honest.</b> These scores aren\'t marked and there are no right answers. They\'re saved with your progress, and at the end of the module you\'ll rate yourself again and see what\'s changed.</p></div><div class="panel" id="rs"></div></div>';
      sliders($("#rs"), S.r1, function (all) { if (all) complete("rate"); });
    },
    role: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("role") + '</p><h2>What is a manager actually responsible for?</h2><p class="lead">Moving into management changes your job completely. Your success is no longer what <em>you</em> produce. It\'s what your <em>team</em> produces, safely, to standard, again and again. Open each card.</p>' +
        '<div class="grid3" id="roles">' + C.roles.map(function (r, i) { return '<button type="button" class="role' + (S.ro[i] ? " open" : "") + '" data-r="' + i + '"><span class="g">' + r.g + '</span><span class="t">' + esc(r.t) + '</span><span class="b">' + esc(r.b) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + "</div>" +
        '<div class="panel" id="lq" style="margin-top:16px;display:none"><h3>Honest check: which one do you spend the <em>least</em> time on?</h3><p class="hint">There\'s no wrong answer. We\'ll come back to it in your commitments.</p><div class="least">' + C.roles.map(function (r, i) { return '<button type="button" data-l="' + i + '" class="' + (S.least === i ? "on" : "") + '">' + esc(r.g) + "</button>"; }).join("") + "</div></div></div>";
      function chk() { var all = [0, 1, 2, 3, 4, 5].every(function (i) { return S.ro[i]; }); $("#lq").style.display = all ? "block" : "none"; if (all && S.least > -1) complete("role"); }
      $$("[data-r]", el).forEach(function (b) { b.onclick = function () { b.classList.add("open"); S.ro[+b.dataset.r] = true; save(); chk(); }; });
      $$("[data-l]", el).forEach(function (b) { b.onclick = function () { S.least = +b.dataset.l; $$("[data-l]", el).forEach(function (x) { x.classList.toggle("on", x === b); }); save(); chk(); }; });
      chk();
    },
    vs: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("vs") + '</p><h2>Leading vs supervising</h2><p class="lead">You need both. Supervising keeps <em>today</em> on track. Leading builds a team that does the right thing even when you\'re not there. The trap for busy managers is spending all day supervising and never getting round to leading.</p>' +
        '<div class="vsrow"><div class="s"><h3>A supervisor&hellip;</h3><ul>' + C.vs.sup.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></div><div class="l"><h3>A leader&hellip;</h3><ul>' + C.vs.lead.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></div>" +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/flowline.jpg)"></div><div class="txt"><h3>The real test</h3><p>If you were off for two weeks, would your team keep to the standards, solve problems and keep improving? If the honest answer is "not really", you\'ve been supervising more than leading.</p><p style="margin:0">Next: a quick game to see if you can tell the difference under time pressure.</p></div></div></div>';
    },
    swipe: function (el) { swipeGame(el); },
    s0: function (el) { scenario(el, 0, "s0"); },
    s1: function (el) { scenario(el, 1, "s1"); },
    s2: function (el) { scenario(el, 2, "s2"); },
    expect: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("expect") + '</p><h2>Setting expectations: say what good looks like</h2><p class="lead">Most "performance problems" start as unclear expectations. If you can\'t say exactly what good looks like, your team are guessing.</p>' +
        '<div class="grid3"><div class="icard"><div class="n">1</div><h3>What</h3><p class="hint">The specific task or result. Not "sort it out", but exactly what needs to be done.</p></div><div class="icard"><div class="n">2</div><h3>By when</h3><p class="hint">A real time or date. "ASAP" means something different to everyone.</p></div><div class="icard"><div class="n">3</div><h3>To what standard</h3><p class="hint">How you\'ll both know it\'s right: the drawing, the check sheet, the photo board, the tolerance.</p></div></div>' +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/quality.jpg)"></div><div class="txt"><h3>Then add the why</h3><p>"Because every spring we make could end up in an aircraft" lands far better than "because I said so".</p><ul><li>Check understanding: "Talk me through what you\'re going to do."</li><li>Agree when you\'ll check back, and then do it.</li></ul></div></div></div>';
    },
    standard: function (el) { standardGame(el); },
    example: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("example") + '</p><h2>Leading by example</h2><p class="lead">Your team will copy what you do far more than what you say. Open each card and ask yourself: <em>what is my example teaching them?</em></p>' +
        '<div class="grid2" id="ex">' + C.example.map(function (x, i) { return '<button type="button" class="role' + (S.eo[i] ? " open" : "") + '" data-e="' + i + '"><span class="g">Example ' + (i + 1) + '</span><span class="t">' + esc(x.h) + '</span><span class="b">' + esc(x.p) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + "</div>" +
        '<div class="learn"><b>Remember</b><p>The standard you walk past is the standard you accept.</p></div></div>';
      function chk() { if ([0, 1, 2, 3].every(function (i) { return S.eo[i]; })) complete("example"); }
      $$("[data-e]", el).forEach(function (b) { b.onclick = function () { b.classList.add("open"); S.eo[+b.dataset.e] = true; save(); chk(); }; });
      chk();
    },
    trust: function (el) {
      var D = C.trust, total = D.items.length, n = 0, first = 0, tried = {};
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("trust") + '</p><h2>' + D.title + '</h2><p class="lead">' + D.intro + ' Respect comes from your position on day one, but after that it has to be earned.</p>' +
        '<div class="score-strip"><div class="meter"><i id="mt"></i></div><div class="stars" id="st"></div></div><div class="dd-wrap" id="dd"><div class="pool" id="pool">' +
        shuffle(D.items.map(function (it, i) { return { it: it, i: i }; })).map(function (o) { return chipHtml(o.it.t, o.i); }).join("") + '</div><div class="buckets">' +
        D.buckets.map(function (b) { return '<div class="bucket ' + b.cls + '" data-drop="' + b.id + '" tabindex="0"><h3>' + b.name + '</h3><div class="sub">' + b.sub + '</div><div class="drop"></div></div>'; }).join("") +
        '</div></div><div class="fb" id="fb">Drag a card into a box, or tap a card and then tap a box.</div></div>';
      function upd() { $("#mt").style.width = n / total * 100 + "%"; $("#st").innerHTML = stars(first, total); }
      dragSetup($("#dd"), function (chip, box) {
        var it = D.items[+chip.dataset.k], fb = $("#fb");
        if (it.k === box.dataset.drop) {
          box.querySelector(".drop").appendChild(chip); chip.classList.add("placed", "good"); chip.removeAttribute("tabindex");
          n++; if (!tried[chip.dataset.k]) first++; fb.className = "fb good"; fb.textContent = it.w; upd();
          if (n === total) { fb.textContent = "All sorted! " + first + " of " + total + " right first time. Now think: which withdrawal have you made in the last month?"; confetti(40); complete("trust"); }
        } else { tried[chip.dataset.k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "Not quite. Think about how your team would feel, and try the other box."; }
      });
      upd();
    },
    rerate: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("rerate") + '</p><h2>Rate yourself again</h2><p class="lead">Now you\'ve worked through the scenarios, rate the same 8 habits again. Many managers score themselves <em>lower</em> the second time, and that\'s a good sign. It means you\'re seeing more clearly.</p><div class="panel" id="rs"></div><div id="cmpw"></div></div>';
      sliders($("#rs"), S.r2, function (all) { if (all) { complete("rerate"); drawCmp(); } });
      function drawCmp() {
        var gaps = C.rating.map(function (r, i) { return { i: i, v: S.r2[i] }; }).sort(function (a, b) { return a.v - b.v; });
        $("#cmpw").innerHTML = '<div class="panel" style="margin-top:16px"><h3>Before and after</h3><div class="cmp head"><span>Habit</span><span>Start of module</span><span>Now</span><span style="text-align:right">Change</span></div>' +
          C.rating.map(function (r, i) { var d = S.r2[i] - S.r1[i]; return '<div class="cmp"><span>' + esc(r.t) + '</span><span class="bb b1"><i style="width:' + S.r1[i] * 20 + '%"></i></span><span class="bb b2"><i style="width:' + S.r2[i] * 20 + '%"></i></span><span class="dl ' + (d > 0 ? "up" : d < 0 ? "dn" : "") + '">' + (d > 0 ? "+" + d : d === 0 ? "=" : d) + "</span></div>"; }).join("") +
          '<div class="learn"><b>Your focus areas</b><p>Your lowest-rated habits right now: &ldquo;' + esc(C.rating[gaps[0].i].t) + '&rdquo; and &ldquo;' + esc(C.rating[gaps[1].i].t) + '&rdquo;. Keep these in mind for your commitments.</p></div></div>';
      }
    },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<div class="screen"><p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done.</p><button class="btn btn-ghost" id="qre">Practise again</button></div></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); };
        return;
      }
      if (!Q) startQuiz();
      drawQuiz(el);
    },
    commit: function (el) { commitPage(el); }
  };

  /* ---------- Game 1: Leader or Supervisor? ---------- */
  function swipeGame(el) {
    var D = C.swipe, TIME = 90;
    el.innerHTML = '<div class="screen"><p class="kicker">' + kick("swipe") + '</p><h2>Game: Leader or Supervisor?</h2><p class="lead">12 things managers do. Is each one <b>supervising</b> (keeping today\'s task on track) or <b>leading</b> (building people and standards)? Swipe or drag the card, use the buttons, or press the &larr; / &rarr; arrow keys. You have 90 seconds. Get 3 in a row for a combo bonus.</p><div id="g"></div></div>';
    var g = $("#g", el);
    function intro() {
      g.innerHTML = '<div class="panel startcard">' + (S.sw ? '<p class="hint">Your best score: <b>' + S.sw + '</b></p>' : "") + '<button class="btn btn-primary" id="gs">Start the game</button><p class="hint" style="margin-top:10px">Score 9 or more correct to unlock the next section.</p></div>';
      $("#gs").onclick = play;
    }
    function play() {
      var order = shuffle(D.map(function (x, i) { return i; })), idx = 0, score = 0, right = 0, streak = 0, t0 = Date.now(), over = false, busy = false, cnt = { s: 0, l: 0 };
      g.innerHTML = '<div class="game-head"><div class="gstat" id="gt"><small>Time</small>90s</div><div class="timerbar"><i id="gb" style="width:100%"></i></div><div class="gstat"><small>Score</small><span id="gsc">0</span></div><div class="gstat"><small>Card</small><span id="gc">1/12</span></div></div>' +
        '<div class="arena"><div class="side sup" id="sideS">&larr; Supervising<small>Today\'s task</small><span class="cnt" id="cS">0</span></div><div class="deck" id="deck"></div><div class="side lead" id="sideL">Leading &rarr;<small>People &amp; standards</small><span class="cnt" id="cL">0</span></div></div>' +
        '<div class="swipe-btns"><button class="btn btn-dark" id="bS">&larr; Supervising</button><button class="btn btn-primary" id="bL">Leading &rarr;</button></div><div class="fb" id="fb">Make your call.</div>';
      var deck = $("#deck");
      function tick() {
        var left = Math.max(0, TIME - Math.floor((Date.now() - t0) / 1000)), gt = $("#gt"); if (!gt) return;
        gt.innerHTML = "<small>Time</small>" + left + "s"; gt.classList.toggle("warn", left <= 10); $("#gb").style.width = left / TIME * 100 + "%";
        if (left <= 0 && !over) end(true);
      }
      timers.push(setInterval(tick, 250));
      function render() {
        if (idx >= order.length) return end(false);
        var it = D[order[idx]], nx = order[idx + 1];
        deck.innerHTML = (nx != null ? '<div class="scard back">' + esc(D[nx].t) + "</div>" : "") + '<div class="scard top" id="card" tabindex="0"><span class="n">CARD ' + (idx + 1) + "</span>" + esc(it.t) + "</div>";
        $("#gc").textContent = (idx + 1) + "/12"; bindDrag($("#card"));
      }
      function decide(k) {
        if (over || busy) return; busy = true;
        var it = D[order[idx]], card = $("#card"), ok = it.k === k, fb = $("#fb");
        cnt[it.k]++; $("#cS").textContent = cnt.s; $("#cL").textContent = cnt.l;
        if (ok) { right++; streak++; score += 10; if (streak >= 3) { score += 5; deck.insertAdjacentHTML("beforeend", '<span class="combo">Combo x' + streak + " +5</span>"); } }
        else streak = 0;
        card.classList.add(ok ? "right" : "wrong"); card.insertAdjacentHTML("beforeend", '<span class="stamp ' + (ok ? "ok" : "no") + '">' + (ok ? "Correct" : "It's " + (it.k === "s" ? "supervising" : "leading")) + "</span>");
        fb.className = "fb " + (ok ? "good" : "bad"); fb.textContent = it.w; $("#gsc").textContent = score;
        var side = it.k === "s" ? $("#sideS") : $("#sideL"); side.classList.add("hot");
        setTimeout(function () { card.style.transform = ""; card.classList.add(it.k === "s" ? "fly-l" : "fly-r"); }, ok ? 250 : 900);
        setTimeout(function () { side.classList.remove("hot"); idx++; busy = false; render(); }, ok ? 650 : 1300);
      }
      function bindDrag(card) {
        var sx = null, dx = 0;
        card.addEventListener("pointerdown", function (e) { if (busy) return; sx = e.clientX; dx = 0; card.style.transition = "none"; try { card.setPointerCapture(e.pointerId); } catch (x) {} });
        card.addEventListener("pointermove", function (e) { if (sx == null) return; dx = e.clientX - sx; card.style.transform = "translateX(" + dx + "px) rotate(" + dx / 18 + "deg)"; $("#sideS").classList.toggle("hot", dx < -60); $("#sideL").classList.toggle("hot", dx > 60); });
        function up() { if (sx == null) return; sx = null; card.style.transition = ""; $("#sideS").classList.remove("hot"); $("#sideL").classList.remove("hot"); if (dx < -90) decide("s"); else if (dx > 90) decide("l"); else card.style.transform = ""; }
        card.addEventListener("pointerup", up); card.addEventListener("pointercancel", up);
      }
      function key(e) { if (!document.body.contains(deck)) { document.removeEventListener("keydown", key); return; } if (e.key === "ArrowLeft") { e.preventDefault(); decide("s"); } if (e.key === "ArrowRight") { e.preventDefault(); decide("l"); } }
      document.addEventListener("keydown", key);
      $("#bS").onclick = function () { decide("s"); }; $("#bL").onclick = function () { decide("l"); };
      function end(timeout) {
        over = true; kill(); document.removeEventListener("keydown", key);
        var secs = Math.min(TIME, Math.round((Date.now() - t0) / 1000)), bonus = timeout ? 0 : Math.max(0, TIME - secs);
        score += bonus; if (score > S.sw) S.sw = score;
        var pass = right >= 9, st = right >= 12 ? 5 : right >= 11 ? 4 : right >= 9 ? 3 : right >= 6 ? 2 : 1;
        g.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">' + (timeout ? "Time's up" : "Round complete") + '</p><div class="bigscore">' + score + '<small> pts</small></div><h2>' + right + " of 12 correct</h2><p class=\"stars\" style=\"color:#fff;font-size:26px\">" + stars(st, 5) + "</p><p>" + (timeout ? "" : "Time bonus: +" + bonus + ". ") + (pass ? "Nice work." : "You need 9 or more correct to move on. Have another go.") + "</p></div>" +
          '<div class="panel" style="margin-top:16px"><h3>Now the honest bit: last week, how much of your time was leading?</h3><p class="hint">Drag the slider. There\'s no right answer, but notice what it tells you.</p><div class="sr" style="display:flex;gap:12px;align-items:center"><small>All supervising</small><input type="range" id="lp" min="0" max="10" value="' + (S.lp > -1 ? S.lp : 3) + '"><small>All leading</small><b id="lpv" style="min-width:110px;color:var(--red)"></b></div>' +
          '<p style="margin-top:10px" id="lpm"></p><button class="btn btn-ghost" id="again">Play again</button></div>';
        function lpu(set) { var v = +$("#lp").value; if (set) { S.lp = v; save(); } $("#lpv").textContent = v * 10 + "% leading"; $("#lpm").textContent = v <= 3 ? "Most new managers find most of their week goes on supervising. The aim isn't to stop supervising. It's to protect some time every week for leading." : v <= 6 ? "A reasonable balance. Keep protecting that leading time when things get busy, because that's when it disappears first." : "Great if it's true. Check it with your team: would they say the same?"; }
        $("#lp").addEventListener("input", function () { lpu(true); }); lpu(false);
        $("#again").onclick = play;
        if (pass) { confetti(50); complete("swipe"); } save(true);
      }
      render(); tick();
    }
    intro();
  }

  /* ---------- Game 2: Set the Standard ---------- */
  function standardGame(el) {
    var R = C.standard, RT = 40, LBL = { what: "What", when: "By when", std: "To what standard" };
    el.innerHTML = '<div class="screen"><p class="kicker">' + kick("standard") + '</p><h2>Game: Set the Standard</h2><p class="lead">Turn three vague requests into clear expectations. For each one, pick the right <b>What</b>, <b>By when</b> and <b>To what standard</b>. Be quick: you get a time bonus, and lose points for vague picks.</p><div id="g"></div></div>';
    var g = $("#g", el), total = 0, r = 0;
    function intro() { g.innerHTML = '<div class="panel startcard">' + (S.st ? '<p class="hint">Your best score: <b>' + S.st + "</b></p>" : "") + '<button class="btn btn-primary" id="gs">Start building</button></div>'; $("#gs").onclick = function () { total = 0; r = 0; round(); }; }
    function round() {
      kill();
      var T = R[r], got = {}, t0 = Date.now(), pts = 0, doneR = false;
      g.innerHTML = '<div class="game-head"><div class="rounds">' + R.map(function (x, i) { return '<i class="' + (i < r ? "ok" : i === r ? "on" : "") + '"></i>'; }).join("") + '</div><div class="gstat" id="gt"><small>Time bonus</small>' + RT + 's</div><div class="timerbar"><i id="gb" style="width:100%"></i></div><div class="gstat"><small>Score</small><span id="gsc">' + total + "</span></div></div>" +
        '<div class="task-card"><h3>Round ' + (r + 1) + " of 3: " + esc(T.task) + '</h3><span class="vague">' + esc(T.vague) + "</span></div>" +
        '<div class="slots3">' + ["what", "when", "std"].map(function (k) {
          return '<div class="sslot" id="sl-' + k + '"><h4>' + LBL[k] + '</h4><div class="pick" id="pk-' + k + '"></div><div class="sopts">' + shuffle(T.slots[k].map(function (o, i) { return i; })).map(function (i) { return '<button type="button" class="sopt" data-s="' + k + '" data-i="' + i + '">' + esc(T.slots[k][i].t) + "</button>"; }).join("") + "</div></div>";
        }).join("") + '</div><div class="fb" id="fb">Pick one card for each box.</div><div id="bw"></div>';
      function left() { return Math.max(0, RT - Math.floor((Date.now() - t0) / 1000)); }
      timers.push(setInterval(function () { var l = left(), gt = $("#gt"); if (!gt || doneR) return; gt.innerHTML = "<small>Time bonus</small>" + l + "s"; gt.classList.toggle("warn", l > 0 && l <= 8); $("#gb").style.width = l / RT * 100 + "%"; }, 250));
      $$(".sopt", g).forEach(function (b) {
        b.onclick = function () {
          var k = b.dataset.s, o = T.slots[k][+b.dataset.i], fb = $("#fb");
          if (got[k] || doneR) return;
          if (o.ok) {
            got[k] = o.t; pts += 10; $("#sl-" + k).classList.add("filled"); $("#pk-" + k).textContent = "\u2713 " + o.t;
            $$('.sopt[data-s="' + k + '"]', g).forEach(function (x) { x.remove(); });
            fb.className = "fb good"; fb.textContent = "Clear and specific. +10";
          } else { pts -= 3; b.classList.add("shake"); b.disabled = true; fb.className = "fb bad"; fb.textContent = "Too vague. Could two people read that differently? -3"; }
          $("#gsc").textContent = total + pts;
          if (got.what && got.when && got.std) {
            doneR = true; kill(); var bonus = Math.round(left() / 2); pts += bonus; total += pts; $("#gsc").textContent = total;
            fb.className = "fb good"; fb.textContent = "Expectation built! Round score " + pts + " (including time bonus +" + bonus + ").";
            $("#bw").innerHTML = '<div class="built"><b style="color:var(--success);font-size:11px;letter-spacing:.14em;text-transform:uppercase">Vague</b><p style="text-decoration:line-through;color:var(--muted)">' + esc(T.vague) + '</p><b style="color:var(--success);font-size:11px;letter-spacing:.14em;text-transform:uppercase">Clear</b><p>&ldquo;' + esc(got.what) + ". " + esc(got.when) + ". " + esc(got.std) + '.&rdquo;</p></div><div style="text-align:right;margin-top:12px"><button class="btn btn-primary" id="nr">' + (r < R.length - 1 ? "Next round" : "See my score") + "</button></div>";
            $("#nr").onclick = function () { r++; if (r < R.length) round(); else finish(); }; $("#nr").focus();
          }
        };
      });
    }
    function finish() {
      if (total > S.st) S.st = total;
      var st = total >= 100 ? 5 : total >= 85 ? 4 : total >= 70 ? 3 : 2;
      g.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">All 3 expectations built</p><div class="bigscore">' + total + '<small> pts</small></div><p class="stars" style="color:#fff;font-size:26px">' + stars(st, 5) + '</p><p>Notice how much easier the clear versions would be to get right first time, and to follow up on.</p></div>' +
        '<div class="panel" style="margin-top:16px"><h3>Try it for real</h3><p>Think of the last task you handed out. Did you say what, by when and to what standard? If not, what would the clear version have been?</p><button class="btn btn-ghost" id="again">Play again</button></div>';
      $("#again").onclick = function () { total = 0; r = 0; round(); };
      confetti(50); complete("standard"); save(true);
    }
    intro();
  }

  /* ---------- Scenarios (branching + reflection) ---------- */
  function scenario(el, si, id) {
    var D = C.scenarios[si], st = S.sc[si];
    function meters(upTo) {
      var tr = 50, sd = 50, dtr = 0, dsd = 0;
      for (var j = 0; j < upTo; j++) { var o = D.steps[j].o[st.p[j]]; dtr = o.tr * 12; dsd = o.sd * 12; tr = Math.max(5, Math.min(100, tr + dtr)); sd = Math.max(5, Math.min(100, sd + dsd)); }
      function d(v) { return v ? '<span class="d ' + (v > 0 ? "up" : "dn") + '">' + (v > 0 ? "&#9650;" : "&#9660;") + "</span>" : '<span class="d"></span>'; }
      return '<div class="meters"><div class="mrow"><span>Team trust</span><span class="t"><i style="width:' + tr + '%"></i></span>' + d(upTo ? dtr : 0) + '</div><div class="mrow"><span>Standards</span><span class="t"><i style="width:' + sd + '%"></i></span>' + d(upTo ? dsd : 0) + "</div></div>";
    }
    function render() {
      var n = st.p.length, html = '<div class="screen"><p class="kicker">' + kick(id) + '</p><h2>' + esc(D.title) + "</h2>" +
        '<div class="scn-grid"><div><span class="scn-tag">' + D.tag + '</span><div class="path">' + D.steps.map(function (s, j) { return '<i class="' + (j < n ? "r" + s.o[st.p[j]].r : "") + '"></i>'; }).join("") + '</div><p class="sit-text">' + esc(D.setup) + '</p></div><div><div class="scn-pic" style="background-image:url(assets/img/' + D.img + ')"></div><div id="mtr">' + meters(Math.max(0, n - 1)) + "</div></div></div>";
      for (var j = 0; j <= Math.min(n, D.steps.length - 1); j++) {
        var stp = D.steps[j], ch = st.p[j];
        if (j > 0) html += '<p class="nexttxt">' + esc(D.steps[0].o[st.p[0]].n) + "</p>";
        html += '<div class="panel" style="margin-top:12px"><h3>' + esc(stp.q) + '</h3><div class="opts">' + stp.o.map(function (o, k) {
          var cls = ch == null ? "" : k === ch ? (o.r === 2 ? " right" : o.r === 1 ? " ok" : " wrong") : "";
          return '<button type="button" class="opt' + cls + '" data-j="' + j + '" data-k="' + k + '"' + (ch != null ? " disabled" : "") + '><span class="l">' + "ABC"[k] + "</span>" + esc(o.t) + "</button>";
        }).join("") + "</div>" + (ch != null ? '<div class="cons r' + stp.o[ch].r + '"><b>' + (stp.o[ch].r === 2 ? "Strong choice. What happens" : stp.o[ch].r === 1 ? "Partly there. What happens" : "What happens") + "</b>" + esc(stp.o[ch].f) + "</div>" : "") + "</div>";
      }
      if (n === D.steps.length) {
        html += '<div class="learn"><b>The leadership point</b><p>' + esc(D.learn) + '</p></div>' +
          '<div class="reflect' + (st.ref.trim().length >= MINREF ? " ok" : "") + '"><h3>What would YOU actually do? Be honest.</h3><p class="hint" style="margin:0">Not the "right" answer, but what you\'d really do on a busy day. Have you faced something like this? What did you do, and what will you do differently next time? (At least ' + MINREF + ' characters. It\'s saved with your progress and appears on your commitments printout, ready to talk through with your manager.)</p>' +
          '<textarea id="ref" maxlength="' + MAXREF + '" placeholder="Honestly, I would probably...">' + esc(st.ref) + '</textarea><div class="cc"><span id="refc">' + st.ref.length + "</span>/" + MAXREF + '</div><div class="saved" id="refs"></div></div>' +
          '<div style="margin-top:12px"><button class="btn btn-ghost" id="retry">Try a different path</button></div>';
      }
      html += "</div>";
      el.innerHTML = html;
      $$(".opt:not([disabled])", el).forEach(function (b) {
        b.onclick = function () { st.p[+b.dataset.j] = +b.dataset.k; save(); render(); var c = $$(".cons", el).pop(); if (c && c.scrollIntoView) try { c.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {} };
      });
      if (n) { var m = $("#mtr"); setTimeout(function () { if (m && document.body.contains(m)) m.innerHTML = meters(n); }, 60); }
      var ta = $("#ref", el);
      if (ta) ta.addEventListener("input", function () {
        st.ref = ta.value; $("#refc").textContent = ta.value.length; var ok = ta.value.trim().length >= MINREF;
        ta.closest(".reflect").classList.toggle("ok", ok); $("#refs").textContent = ok ? "\u2713 Saved" : "";
        if (ok) complete(id); else uncomplete(id); save();
      });
      var rt = $("#retry", el); if (rt) rt.onclick = function () { st.p = []; save(); render(); window.scrollTo(0, 0); };
      if (n === D.steps.length && st.ref.trim().length >= MINREF) complete(id);
    }
    render();
  }

  /* ---------- Quiz (100% to pass, reshuffled each attempt) ---------- */
  function startQuiz() { Q = { i: 0, ans: [], right: 0, qo: shuffle(C.quiz.map(function (q, i) { return i; })), order: C.quiz.map(function (q) { return shuffle(q.o.map(function (t, k) { return k; })); }), fin: false, locked: false }; }
  function drawQuiz(el) {
    var T = C.quiz.length; if (Q.fin) return drawQuizEnd(el);
    var qi = Q.qo[Q.i], q = C.quiz[qi], ord = Q.order[qi], L = "ABCD";
    el.innerHTML = '<div class="screen"><p class="kicker">' + kick("quiz") + '</p><div class="qdots">' + Q.qo.map(function (x, i) { return '<i class="' + (i === Q.i ? "cur" : Q.ans[i] === true ? "ok" : Q.ans[i] === false ? "no" : "") + '"></i>'; }).join("") + "</div>" +
      '<div class="panel"><div class="q-count">Question ' + (Q.i + 1) + " of " + T + '</div><div class="q-text">' + esc(q.q) + '</div><div class="opts">' +
      ord.map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + L[j] + "</span>" + esc(q.o[k]) + "</button>"; }).join("") + '</div><div id="qx"></div></div></div>';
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
    if (!S.passed) G.setValue("cmi.core.score.raw", String(pct)); else G.setValue("cmi.core.score.raw", "100");
    if (pct === 100) { S.passed = true; G.setValue("cmi.core.score.raw", "100"); G.setValue("cmi.core.lesson_status", "passed"); S.done.quiz = true; confetti(90); }
    else if (!S.passed) G.setValue("cmi.core.lesson_status", "incomplete");
    save(true); renderNav(); updateDock();
  }
  function drawQuizEnd(el) {
    var T = C.quiz.length, pct = Math.round(Q.right / T * 100), pass = pct === 100;
    var missed = Q.qo.map(function (qi, i) { var q = C.quiz[qi]; return Q.ans[i] ? "" : "<li><b>" + esc(q.q) + "</b><br>" + esc(q.o[q.c]) + "</li>"; }).join("");
    el.innerHTML = '<div class="screen"><div class="result"><p class="kicker" style="color:#f3b3c0">' + (pass ? "Passed" : "Nearly there") + '</p><div class="bigscore">' + pct + "<small>%</small></div><h2>" + (pass ? "Perfect score. You passed!" : Q.right + " of " + T + " correct. You need 100% to pass") + "</h2><p>" +
      (pass ? "Press Continue to write your commitments." : "Have a look at the answers below and try again. The questions and answers will be reshuffled. You can retry as many times as you need.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>') + "</div>";
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- My commitments ---------- */
  function learnerName() { var n = G.getValue("cmi.core.student_name") || ""; if (n.indexOf(",") > -1) { var p = n.split(","); n = (p[1] || "").trim() + " " + p[0].trim(); } return n.trim(); }
  function today() { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function fmtD(d) { if (!d) return ""; var x = new Date(d + "T12:00:00"); return isNaN(x) ? d : x.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function lowest() { var src = S.r2.every(function (x) { return x; }) ? S.r2 : S.r1; return C.rating.map(function (r, i) { return { i: i, v: src[i] || 3 }; }).sort(function (a, b) { return a.v - b.v; }).slice(0, 3).map(function (o) { return o.i; }); }
  function cmDone() { var c = S.cm; return c.start.trim() && c.stop.trim() && c.keep.trim() && c.a.every(function (a) { return a.t.trim().length >= 5 && a.d; }); }
  function commitPage(el) {
    var nm = learnerName(), lo = lowest(), minD = new Date().toISOString().slice(0, 10);
    var sugg = { start: C.commitSugg.start, stop: C.commitSugg.stop, keep: C.commitSugg.keep };
    el.innerHTML = '<div class="screen"><div class="result"><p class="kicker" style="color:#f3b3c0">Quiz passed · 100%</p><h2>' + (nm ? esc(nm.split(" ")[0]) + ", now" : "Now") + ' make it real</h2><p>Learning only changes things when you act on it. Write what you\'ll start, stop and keep doing, and three specific actions with dates.</p></div>' +
      '<div class="panel" style="margin-top:16px"><p style="margin:0"><b>Name:</b> ' + (nm ? '<span class="namechip">' + esc(nm) + "</span>" : '<span class="hint">Your name will appear here when launched from the LMS.</span>') + "</p></div>" +
      '<div class="ssk" style="margin-top:16px">' + [["start", "Start doing", ""], ["stop", "Stop doing", " stop"], ["keep", "Keep doing", " keep"]].map(function (x) {
        return '<div class="cm' + x[2] + '"><h3>' + x[1] + '</h3><textarea data-c="' + x[0] + '" maxlength="160" placeholder="I will ' + (x[0] === "stop" ? "stop..." : x[0] === "keep" ? "keep..." : "start...") + '">' + esc(S.cm[x[0]]) + '</textarea><div class="sugg">' + sugg[x[0]].map(function (s) { return '<button type="button" data-cs="' + x[0] + '">' + esc(s) + "</button>"; }).join("") + "</div></div>";
      }).join("") + "</div>" +
      '<div class="panel" style="margin-top:16px"><h3>My 3 specific actions</h3>' + (S.least > -1 ? '<p style="margin:0 0 6px">Earlier you said the part of the job you spend least time on is <b>' + esc(C.roles[S.least].t.toLowerCase()) + '</b>. Could one of your actions tackle that?</p>' : "") + '<p class="hint">Make them specific and dated. Ideas based on your lowest self-ratings: ' + lo.map(function (i) { return '<button type="button" class="sugg-a" data-sa="' + i + '" style="background:#f1f1ef;border:1px dashed #bbb;border-radius:99px;padding:4px 10px;font-size:12px;font-weight:600;margin:2px">' + esc(C.rating[i].s) + "</button>"; }).join("") + "</p>" +
      [0, 1, 2].map(function (i) { return '<div class="act"><span class="tn">' + (i + 1) + '</span><input type="text" maxlength="140" data-a="' + i + '" placeholder="Action ' + (i + 1) + '" value="' + esc(S.cm.a[i].t) + '" aria-label="Action ' + (i + 1) + '"><input type="date" data-d="' + i + '" min="' + minD + '" value="' + esc(S.cm.a[i].d) + '" aria-label="Date for action ' + (i + 1) + '"></div>'; }).join("") + "</div>" +
      '<div class="oneone"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 3-5 6-5"/></svg><p><b>Take this to your next one-to-one with your manager.</b><br>Print it or download it, talk it through, and agree how you\'ll both know it\'s working.</p></div>' +
      '<div class="panel"><div class="plan-actions"><button class="btn btn-primary" id="pPrint">Print / save as PDF</button><button class="btn btn-dark" id="pDown">Download as text file</button></div><p class="hint" id="cmn" style="margin-top:10px"></p></div>' +
      '<div class="photo-band"><div class="img" style="background-image:url(assets/img/team.jpg)"></div><div class="txt"><h3>This is step one</h3><p>Next in the pathway: Accountability &amp; Ownership. Bring your commitments with you, because we\'ll build on them.</p><p style="margin:0">Press Finish when you\'re done.</p></div></div></div>';
    function chk() { var ok = cmDone(); $("#cmn").textContent = ok ? "\u2713 Commitments saved. Your result has been recorded." : "Fill in Start, Stop, Keep and all 3 actions with dates to finish."; if (ok) complete("commit"); else uncomplete("commit"); }
    $$("textarea[data-c]", el).forEach(function (t) { t.addEventListener("input", function () { S.cm[t.dataset.c] = t.value; save(); chk(); }); });
    $$("[data-cs]", el).forEach(function (b) { b.onclick = function () { var k = b.dataset.cs, t = $('textarea[data-c="' + k + '"]', el); t.value = b.textContent; S.cm[k] = t.value; save(); chk(); t.focus(); }; });
    $$("input[data-a]", el).forEach(function (t) { t.addEventListener("input", function () { S.cm.a[+t.dataset.a].t = t.value; save(); chk(); }); });
    $$("input[data-d]", el).forEach(function (t) { var h = function () { S.cm.a[+t.dataset.d].d = t.value; save(); chk(); }; t.addEventListener("input", h); t.addEventListener("change", h); });
    $$("[data-sa]", el).forEach(function (b) { b.onclick = function () { var i = S.cm.a.findIndex(function (a) { return !a.t.trim(); }); if (i < 0) i = 2; var inp = $('input[data-a="' + i + '"]', el); inp.value = C.rating[+b.dataset.sa].s; S.cm.a[i].t = inp.value; save(); chk(); inp.focus(); }; });
    $("#pPrint").onclick = doPrint; $("#pDown").onclick = doDownload; chk();
  }
  function buildPrint() {
    var nm = learnerName();
    $("#printSheet").innerHTML = '<div class="ph"><img src="assets/logo.svg" alt="G&amp;O Springs"><div style="text-align:right;font-weight:700">Leadership Fundamentals<br><span style="font-weight:500;font-size:13px">Management &amp; Leadership pathway · Module 1<br>' + today() + "</span></div></div><h1>My leadership commitments</h1>" +
      '<div class="row"><b>Name:</b> ' + (nm ? esc(nm) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + "</div>" +
      "<h2>Start / Stop / Keep</h2>" + [["Start doing", "start"], ["Stop doing", "stop"], ["Keep doing", "keep"]].map(function (x) { return '<div class="box"><b>' + x[0] + ":</b> " + esc(S.cm[x[1]]) + "</div>"; }).join("") +
      (S.least > -1 ? '<div class="row"><b>The part of the job I spend least time on:</b> ' + esc(C.roles[S.least].t) + "</div>" : "") + "<h2>My 3 actions</h2>" + S.cm.a.map(function (a, i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(a.t) + (a.d ? ' <span style="background:none;color:#C60231;width:auto;border-radius:0;margin-left:8px">by ' + esc(fmtD(a.d)) + "</span>" : "") + "</div>"; }).join("") +
      "<h2>My self-rating</h2><table><tr><th>How often do I really&hellip;</th><th>Start</th><th>End</th></tr>" + C.rating.map(function (r, i) { return "<tr><td>" + esc(r.t) + "</td><td>" + (S.r1[i] ? C.scale[S.r1[i] - 1] : "") + "</td><td>" + (S.r2[i] ? C.scale[S.r2[i] - 1] : "") + "</td></tr>"; }).join("") + "</table>" +
      "<h2>My reflections</h2>" + [0, 2, 1].map(function (i) { var s = C.scenarios[i]; return '<div class="box"><b>' + esc(s.title) + ":</b> " + esc(S.sc[i].ref) + "</div>"; }).join("") +
      '<div class="row" style="margin-top:16px"><b>Discussed at my one-to-one with my manager on:</b><div class="line"></div></div><div class="row"><b>Manager\'s notes:</b><div class="line"></div><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function doDownload() {
    var nm = learnerName();
    var txt = "G&O Springs - Management & Leadership pathway\nModule 1: Leadership Fundamentals\nMY LEADERSHIP COMMITMENTS\n" + (nm ? "Name: " + nm + "\n" : "Name: ____________________\n") + "Date: " + today() + "\n\n" +
      "START doing: " + S.cm.start + "\nSTOP doing: " + S.cm.stop + "\nKEEP doing: " + S.cm.keep + "\n\n" + (S.least > -1 ? "The part of the job I spend least time on: " + C.roles[S.least].t + "\n\n" : "") + "My 3 actions:\n" + S.cm.a.map(function (a, i) { return (i + 1) + ". " + a.t + (a.d ? " (by " + fmtD(a.d) + ")" : ""); }).join("\n") +
      "\n\nMy self-rating (start -> end):\n" + C.rating.map(function (r, i) { return "- " + r.t + ": " + (S.r1[i] ? C.scale[S.r1[i] - 1] : "-") + " -> " + (S.r2[i] ? C.scale[S.r2[i] - 1] : "-"); }).join("\n") +
      "\n\nMy reflections:\n" + [0, 2, 1].map(function (i) { var s = C.scenarios[i]; return "- " + s.title + ": " + S.sc[i].ref; }).join("\n") +
      "\n\nTake this to your next one-to-one with your manager.\nDiscussed on: ____________________\n";
    var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-Leadership-Commitments.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-Leadership-Commitments.txt"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- Boot ---------- */
  function drawSection() { kill(); clearSel(); draw[SECS[S.sec].id]($("#stage")); updateDock(); }
  function init() {
    G.initialize();
    var raw = G.getValue("cmi.suspend_data"); if (raw) unpack(raw);
    if (S.passed) S.done.quiz = true;
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); });
    $("#btnBack").onclick = function () { go(S.sec - 1); };
    $("#btnNext").onclick = function () {
      if (SECS[S.sec].id === "commit") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result is saved. You can close this window."; $("#btnNext").disabled = true; return; }
      go(S.sec + 1);
    };
    window.addEventListener("beforeprint", buildPrint);
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { G.finish(); });
    if (!unlocked(S.sec)) S.sec = 0;
    renderNav(); drawSection(); renderNav();
    window.GO_STATE = S; // exposed for test harness only
  }
  init();
})();
