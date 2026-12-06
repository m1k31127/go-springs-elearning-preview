/* G&O Springs — Communication & Conflict Management player (Management & Leadership pathway, module 3) */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "rate", l: "Honest self-rating" }, { id: "styles", l: "Your default" }, { id: "listen", l: "Active listening" },
    { id: "meter", l: "Listening Meter" }, { id: "sbi", l: "SBI feedback" }, { id: "build", l: "Build the SBI" }, { id: "scen", l: "Real situations" },
    { id: "resolve", l: "Resolving disagreements" }, { id: "quiz", l: "Quiz" }, { id: "after", l: "Before & after" }, { id: "commit", l: "My commitments" }
  ];
  var QI = 9;
  var S = { sec: 0, done: {}, r1: [0, 0, 0, 0, 0, 0], r2: [0, 0, 0, 0, 0, 0], st: -1, so: {}, lo: {}, ls: 0, mt: -1, bd: -1, sbt: {},
    sc: [[-1, -1], [-1, -1], [-1, -1]], rf: ["", "", ""], ro: 0, passed: false, attempts: 0, best: 0,
    cm: ["", "", ""], ac: [["", ""], ["", ""], ["", ""]] };
  var Q = null, saveT = null, sel = null, TIMERS = [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function every(a, f) { for (var i = 0; i < a.length; i++) if (!f(a[i], i)) return false; return true; }
  function clearTimers() { TIMERS.forEach(function (t) { clearInterval(t); clearTimeout(t); }); TIMERS = []; }

  /* ---------- SCORM persistence (cmi.suspend_data, keep under 4096 chars) ---------- */
  function bits(o, n) { var r = ""; for (var i = 0; i < n; i++) r += o[i] ? "1" : "0"; return r; }
  function unbits(str, o) { for (var i = 0; i < (str || "").length; i++) if (str.charAt(i) === "1") o[i] = true; }
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    return JSON.stringify({ s: S.sec, d: d, r1: S.r1.join(""), r2: S.r2.join(""), st: S.st, so: bits(S.so, 3), lo: bits(S.lo, 5), ls: S.ls, mt: S.mt, bd: S.bd, sb: bits(S.sbt, 2),
      sc: S.sc.map(function (x) { return x.join(","); }).join(";"), rf: S.rf, ro: S.ro, p: S.passed ? 1 : 0, a: S.attempts, b: S.best, cm: S.cm, ac: S.ac });
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      if (o.r1 && o.r1.length === 6) S.r1 = o.r1.split("").map(Number);
      if (o.r2 && o.r2.length === 6) S.r2 = o.r2.split("").map(Number);
      S.st = o.st == null ? -1 : o.st; unbits(o.so, S.so); unbits(o.lo, S.lo); unbits(o.sb, S.sbt);
      S.ls = o.ls || 0; S.mt = o.mt == null ? -1 : o.mt; S.bd = o.bd == null ? -1 : o.bd; S.ro = o.ro || 0;
      if (o.sc) S.sc = o.sc.split(";").map(function (x) { return x.split(",").map(Number); });
      if (o.rf && o.rf.length === 3) S.rf = o.rf.map(String);
      S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0;
      if (o.cm && o.cm.length === 3) S.cm = o.cm.map(String);
      if (o.ac && o.ac.length === 3) S.ac = o.ac;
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
    rate: "Rate all 6 statements honestly to continue", styles: "Open all three cards and pick your default", listen: "Open all 5 skills and sort every phrase",
    meter: "Finish the conversation with Dean to continue", sbi: "Look at both examples to continue", build: "Finish both rounds to continue",
    scen: "Complete all 3 situations and your reflections", resolve: "Put the 5 steps in order to continue", quiz: "Answer all 10 questions correctly to pass",
    after: "Re-rate all 6 statements to continue", commit: "Complete Start, Stop, Keep and 3 dated actions"
  };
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
  function kick(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return "Section " + (i + 1) + " &middot; " + SECS[i].l; return ""; }
  function photoBand(img, h, body) { return '<div class="photo-band"><div class="img" style="background-image:url(assets/img/' + img + ')"></div><div class="txt"><h3>' + h + "</h3>" + body + "</div></div>"; }
  /* ---------- Drag & drop engine (mouse + touch + tap-to-place + keyboard) ---------- */
  function clearSel() { if (sel) sel.classList.remove("sel"); sel = null; }
  function dragSetup(root, onDrop) {
    var justDragged = false;
    function pick(chip) { if (sel === chip) { clearSel(); return; } clearSel(); sel = chip; chip.classList.add("sel"); }
    root.addEventListener("pointerdown", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip || chip.classList.contains("placed") || (e.pointerType === "mouse" && e.button !== 0)) return;
      var sx = e.clientX, sy = e.clientY, ghost = null, moved = false, rect = chip.getBoundingClientRect(), over = null;
      function hl(x, y) {
        var el = document.elementFromPoint(x, y), t = el && el.closest("[data-drop]");
        if (over && over !== t) over.classList.remove("over");
        over = t; if (t) t.classList.add("over");
      }
      function mv(ev) {
        if (!moved) {
          if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
          moved = true; ghost = chip.cloneNode(true); ghost.className = "chip ghost"; ghost.style.width = rect.width + "px";
          document.body.appendChild(ghost); chip.classList.add("dragging"); clearSel();
        }
        ghost.style.left = (ev.clientX - rect.width / 2) + "px"; ghost.style.top = (ev.clientY - 22) + "px";
        hl(ev.clientX, ev.clientY);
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
  /* ---------- Confetti ---------- */
  function confetti(n) {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#fff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.border = "1px solid rgba(0,0,0,.15)"; b.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; b.style.animationDelay = Math.random() * .5 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { l.remove(); }, 4200);
  }

  /* ---------- Small helpers ---------- */
  var ORD = {};
  function ord(key, n) { if (!ORD[key]) { var a = []; for (var i = 0; i < n; i++) a.push(i); ORD[key] = shuffle(a); } return ORD[key]; }
  function starsFor(v, a, b, c) { return v >= a ? 3 : v >= b ? 2 : v >= c ? 1 : 0; }
  function deanSvg(t) {
    var m = 92 + (t - 50) / 50 * 10, k = (50 - t) / 50 * 5;
    return '<svg viewBox="0 0 130 130" aria-hidden="true"><circle cx="65" cy="65" r="62" fill="#2e2e2b"/>' +
      '<path d="M18 130 Q20 100 65 98 Q110 100 112 130 Z" fill="#111"/><path d="M52 99 L65 112 L78 99" fill="none" stroke="#C60231" stroke-width="4"/>' +
      '<rect x="56" y="84" width="18" height="16" fill="#d9a77f"/><ellipse cx="65" cy="62" rx="30" ry="34" fill="#e8b98f"/>' +
      '<path d="M35 55 Q36 26 65 26 Q94 26 95 55 Q88 38 65 38 Q42 38 35 55 Z" fill="#3a2a1d"/>' +
      '<circle cx="53" cy="64" r="3.6" fill="#1D1D1B"/><circle cx="77" cy="64" r="3.6" fill="#1D1D1B"/>' +
      '<path class="brow" d="M45 ' + (55 - k) + ' L60 ' + (55 + k) + '" stroke="#3a2a1d" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path class="brow" d="M70 ' + (55 + k) + ' L85 ' + (55 - k) + '" stroke="#3a2a1d" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path class="mouth" d="M52 84 Q65 ' + (84 + (m - 92)) + ' 78 84" fill="none" stroke="#7a3b2a" stroke-width="3.5" stroke-linecap="round"/></svg>';
  }
  function trustCol(t) { return t >= 70 ? "#5fd39a" : t >= 45 ? "#e7b85a" : "#ff7d97"; }
  function sliderBlock(arr, pre) {
    return C.rate.map(function (s, i) {
      var v = arr[i];
      return '<div class="slider-row' + (v ? "" : " un") + '"><div class="st">' + (i + 1) + ". How often do I really&hellip; " + esc(s.charAt(0).toLowerCase() + s.slice(1)) + "?</div>" +
        '<div class="sr"><small>Rarely</small><input type="range" min="1" max="5" step="1" value="' + (v || 3) + '" data-' + pre + '="' + i + '" aria-label="' + esc(s) + '"><small>Always</small><span class="val">' + (v ? C.rateScale[v - 1] : "Not rated") + "</span></div></div>";
    }).join("");
  }
  function bindSliders(el, pre, arr, onAll) {
    $$("input[data-" + pre + "]", el).forEach(function (r) {
      var f = function () { var i = +r.getAttribute("data-" + pre); arr[i] = +r.value; var row = r.closest(".slider-row"); row.classList.remove("un"); row.querySelector(".val").textContent = C.rateScale[arr[i] - 1]; save(); onAll(); };
      r.addEventListener("input", f); r.addEventListener("change", f);
    });
  }

  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="screen"><div class="hero"><div class="hero-copy"><p class="kicker">Management &amp; Leadership pathway &middot; Module 3</p><h1 class="display">Communication &amp; Conflict Management</h1>' +
        '<p class="lead">The conversations you avoid are the ones that cost you most. This module is about having the right conversation, early, calmly and with the facts, whether it\'s on the factory floor or in the office.</p>' +
        '<div class="chips-row"><span class="tag">About 20&ndash;25 minutes</span><span class="tag">Honest self-rating</span><span class="tag">Listening Meter game</span><span class="tag">Build the SBI game</span><span class="tag">Real G&amp;O situations</span><span class="tag">10-question quiz</span></div></div>' +
        '<div class="hero-img team"></div></div>' +
        '<div class="panel"><h3>What you\'ll do</h3><div class="grid3" style="margin-top:10px"><div><b>1. Be honest</b><p class="hint">Rate how you really handle difficult conversations today and spot your default style under pressure.</p></div>' +
        '<div><b>2. Practise</b><p class="hint">Active listening, Situation&ndash;Behaviour&ndash;Impact feedback, two games and three real situations, each with a "what would I actually do?" reflection.</p></div>' +
        '<div><b>3. Commit</b><p class="hint">Pass a 10-question quiz (100% to pass, retries allowed), compare your before and after ratings, and leave with Start, Stop, Keep and 3 dated actions.</p></div></div></div>' +
        '<div class="first-step"><div class="big">1st</div><div><b>This is a first step, not a tick-box.</b><p class="hint" style="margin:4px 0 0">Nothing changes because you\'ve watched a module. It changes when you have a different conversation on Monday. Keep asking yourself: <i>what am I actually going to do differently?</i></p></div></div></div>';
      complete("welcome");
    },
    rate: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("rate") + '</p><h2>Honest self-rating</h2><p class="lead">Think about the last month, not your best day. How often do you <b>really</b> do each of these? This isn\'t scored. It\'s your starting point, and you\'ll come back to it at the end.</p>' +
        '<div class="panel">' + sliderBlock(S.r1, "r") + "</div></div>";
      bindSliders(el, "r", S.r1, function () { if (every(S.r1, function (v) { return v > 0; })) complete("rate"); });
    },
    styles: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("styles") + '</p><h2>Avoid, Attack or Address?</h2><p class="lead">Under pressure, most of us fall back on one of three habits. Tap each card to see what it really costs.</p>' +
        '<div class="grid3">' + C.styles.map(function (s, i) {
          return '<button type="button" class="style-card' + (S.so[i] ? " open" : "") + '" data-s="' + i + '"><span class="em">' + s.ic + '</span><span class="k">' + s.k + '</span><span class="s">' + esc(s.sub) + '</span><span class="more"><b>What it costs</b>' + esc(s.cost) + "<b>You'll recognise it when</b>" + esc(s.sign) + '</span><span class="tap">Tap to open</span></button>';
        }).join("") + '</div><div class="panel" id="pickp" style="margin-top:16px;display:none"><span class="req">Be honest</span><h3>When a conversation gets difficult, what do you actually tend to do?</h3><div class="pick3">' +
        C.styles.map(function (s, i) { return '<button type="button" data-p="' + i + '" class="' + (S.st === i ? "on" : "") + '">' + s.k + "</button>"; }).join("") + '</div><div id="pickm"></div></div></div>';
      var MSG = ["Most managers avoid more than they'd like to admit, so it's good you've spotted it. In this module, notice the moments you'd normally walk away.", "Your heart's in the right place: you want things fixed. The skill to work on is timing and tone. Raise it earlier, before you're annoyed.", "Great, if that's really true. Test it: is there a conversation you've been putting off right now? If there is, you might avoid more than you think."];
      function upd() {
        var all = S.so[0] && S.so[1] && S.so[2];
        $("#pickp").style.display = all ? "block" : "none";
        $("#pickm").innerHTML = S.st >= 0 ? '<div class="reveal"><p>' + esc(MSG[S.st]) + "</p></div>" : "";
        if (all && S.st >= 0) complete("styles");
      }
      $$(".style-card", el).forEach(function (b) { b.onclick = function () { var i = +b.dataset.s; S.so[i] = true; b.classList.add("open"); save(); upd(); }; });
      $$("[data-p]", el).forEach(function (b) { b.onclick = function () { S.st = +b.dataset.p; $$("[data-p]", el).forEach(function (x) { x.classList.toggle("on", x === b); }); save(); upd(); }; });
      upd();
    },
    listen: function (el) {
      var L = C.listenSort, it = L.items, oi = ord("ls", it.length);
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("listen") + '</p><h2>Active listening</h2><p class="lead">Most conflict gets worse because people don\'t feel heard. Listening properly is the fastest way to calm a situation down. Open all five skills.</p>' +
        '<div class="grid3 grid5">' + C.listen.map(function (c, i) {
          return '<button type="button" class="habit' + (S.lo[i] ? " open" : "") + '" data-h="' + i + '"><span class="hn">SKILL ' + (i + 1) + '</span><span class="ht">' + esc(c.t) + '</span><span class="hb">' + esc(c.b) + '</span><span class="tap">Tap to open</span></button>';
        }).join("") + '</div><div class="panel" style="margin-top:18px"><h3>Quick sort: listening or blocking?</h3><p class="hint">Drag each one into the right box, or tap it and then tap the box.</p>' +
        '<div class="dd-wrap" id="dd"><div class="pool" id="pool">' + (S.ls ? "" : oi.map(function (k) { return chipHtml(it[k].t, k); }).join("")) + '</div><div class="buckets">' +
        L.buckets.map(function (b) { return '<div class="bucket ' + b.c + '" data-drop="' + b.k + '" tabindex="0"><h3>' + b.t + '</h3><div class="drop">' + (S.ls ? it.map(function (x, k) { return x.k === b.k ? chipHtml(x.t, k).replace('class="chip"', 'class="chip placed"') : ""; }).join("") : "") + "</div></div>"; }).join("") +
        '</div><div class="fb" id="fb">' + (S.ls ? "All sorted." : "Sort all 8.") + "</div></div></div></div>";
      function upd() { if (S.ls && every([0, 1, 2, 3, 4], function (i) { return S.lo[i]; })) complete("listen"); }
      $$(".habit", el).forEach(function (b) { b.onclick = function () { S.lo[+b.dataset.h] = true; b.classList.add("open"); save(); upd(); }; });
      dragSetup($("#dd"), function (chip, box) {
        var k = +chip.dataset.k, want = it[k].k, fb = $("#fb");
        if (box.dataset.drop === want) {
          chip.classList.add("placed", "good"); box.querySelector(".drop").appendChild(chip);
          fb.className = "fb good"; fb.textContent = want === "l" ? "Yes, that helps people feel heard." : "Right, that shuts people down.";
          if (!$("#pool .chip")) { S.ls = 1; save(true); fb.textContent = "All sorted. Nice work."; confetti(25); upd(); }
        } else {
          chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450);
          fb.className = "fb bad"; fb.textContent = want === "l" ? "Not quite. That one actually helps people open up." : "Not quite. Think about how that would feel if you were the one talking.";
        }
      });
      upd();
    },
    meter: function (el) {
      var M = C.meter, R = M.rounds, st = { i: -1, t: M.start };
      function frame(inner) {
        return '<div class="screen"><p class="kicker">' + kick("meter") + '</p><h2>Game: the Listening Meter</h2><div class="game"><div class="gtop"><span class="gbadge">Listening Meter</span><span class="gstat" id="gstat"></span><div class="timer" id="tmr" style="visibility:hidden"><svg viewBox="0 0 34 34"><circle class="bg" cx="17" cy="17" r="14" fill="none" stroke-width="4"/><circle class="fg" id="tfg" cx="17" cy="17" r="14" fill="none" stroke-width="4" stroke-dasharray="87.96" stroke-dashoffset="0"/></svg><span id="tnum">20</span>s</div></div>' +
          '<div class="mgrid"><div class="dean" id="dean">' + deanSvg(st.t) + '<div class="nm">Dean</div><div class="rl">Setter</div><div class="trust"><div class="lbl"><span>Trust</span><span id="tv">' + st.t + '</span></div><div class="tr"><i id="tb" style="width:' + st.t + "%;background:" + trustCol(st.t) + '"></i></div></div></div><div id="gm">' + inner + "</div></div></div></div>";
      }
      function setTrust(nt, dv) {
        st.t = Math.max(0, Math.min(100, nt));
        $("#tv").textContent = st.t; var b = $("#tb"); b.style.width = st.t + "%"; b.style.background = trustCol(st.t);
        var d = $("#dean"), mm = 92 + (st.t - 50) / 50 * 10, k = (50 - st.t) / 50 * 5, br = $$("path.brow", d);
        $("path.mouth", d).setAttribute("d", "M52 84 Q65 " + (84 + (mm - 92)) + " 78 84");
        br[0].setAttribute("d", "M45 " + (55 - k) + " L60 " + (55 + k)); br[1].setAttribute("d", "M70 " + (55 + k) + " L85 " + (55 - k));
        d.classList.remove("bump"); void d.offsetWidth; d.classList.add("bump");
        if (dv) { var x = document.createElement("span"); x.className = "delta " + (dv > 0 ? "up" : "dn"); x.textContent = (dv > 0 ? "+" : "") + dv; d.appendChild(x); setTimeout(function () { x.remove(); }, 1300); }
      }
      function intro() {
        el.innerHTML = frame('<div class="bubble">' + esc(M.intro) + '</div><p>Aim to finish with Dean\'s trust as high as you can. Good listening builds trust. Dismissing, rushing or jumping to fixes loses it.</p>' +
          (S.mt >= 0 ? '<p class="gstat">Your best so far: ' + S.mt + " trust</p>" : "") + '<button class="btn btn-primary" id="gstart">' + (S.mt >= 0 ? "Play again" : "Start the conversation") + "</button>");
        $("#gstart").onclick = function () { st.i = 0; st.t = M.start; setTrust(M.start); round(); };
      }
      function round() {
        clearTimers();
        var r = R[st.i], o = ord("m" + st.i + "_" + Math.random(), 3), left = 200, locked = false;
        $("#gstat").textContent = "Reply " + (st.i + 1) + " of " + R.length;
        $("#gm").innerHTML = '<div class="bubble">Dean: "' + esc(r.d) + '"</div>' + o.map(function (k) { return '<button type="button" class="reply" data-k="' + k + '">' + esc(r.o[k].t) + "</button>"; }).join("") + '<div id="gfb"></div>';
        var tm = $("#tmr"); tm.style.visibility = "visible"; tm.classList.remove("low");
        TIMERS.push(setInterval(function () {
          if (locked) return; left--; $("#tnum").textContent = Math.ceil(left / 10); $("#tfg").setAttribute("stroke-dashoffset", (87.96 * (1 - left / 200)).toFixed(2));
          if (left <= 50) tm.classList.add("low");
          if (left <= 0) pickIt(-1);
        }, 100));
        function pickIt(k) {
          if (locked) return; locked = true; clearTimers(); tm.style.visibility = "hidden";
          var opt = k >= 0 ? r.o[k] : { v: -10, r: "Dean waits, then shakes his head. \"You're not really listening, are you?\"", tip: "Silence while you're distracted feels like not caring. In real life, a simple \"Tell me more\" buys you thinking time." };
          var top = Math.max.apply(null, r.o.map(function (x) { return x.v; }));
          $$(".reply", el).forEach(function (b) { b.disabled = true; var v = r.o[+b.dataset.k].v; if (+b.dataset.k === k || v === top) b.classList.add(v === top ? "good" : v === 0 ? "meh" : "bad"); });
          setTrust(st.t + opt.v, opt.v);
          $("#gfb").innerHTML = '<div class="bubble react">Dean: ' + esc(opt.r) + '</div><p class="tipline">&#128161; ' + esc(opt.tip) + '</p><button class="btn btn-primary" id="gnext">' + (st.i === R.length - 1 ? "See how it went" : "Next") + "</button>";
          $("#gnext").onclick = function () { st.i++; if (st.i < R.length) round(); else end(); };
          $("#gnext").focus();
        }
        $$(".reply", el).forEach(function (b) { b.onclick = function () { pickIt(+b.dataset.k); }; });
      }
      function end() {
        var n = starsFor(st.t, 90, 70, 50); if (st.t > S.mt) S.mt = st.t;
        var msg = st.t >= 90 ? "Dean walked away feeling heard, and he'll come to you first next time." : st.t >= 70 ? "Solid. Dean feels mostly heard. Look back at which replies cost you trust." : st.t >= 50 ? "Dean got some of what he needed, but he's not convinced. Try again and listen before you fix." : "Dean's gone back to his machine more wound up than before. Play again and try the replies that reflect and ask.";
        $("#gstat").textContent = "Conversation complete";
        $("#gm").innerHTML = '<div class="gend"><div class="stars">' + stars(n, 3) + '</div><div class="bigscore">' + st.t + '<small>/100</small></div><h3>Final trust</h3><p>' + esc(msg) + '</p><p class="tipline">In real life you don\'t get a replay. The five habits that won here: full attention, reflect back, ask open questions, involve them in the fix, and summarise with a date.</p><button class="btn btn-ghost" id="gagain" style="color:#fff;border-color:#777">Play again</button></div>';
        $("#gagain").onclick = function () { st.i = 0; st.t = M.start; setTrust(M.start); round(); };
        if (n >= 2) confetti(40);
        save(true); complete("meter");
      }
      intro();
    },
    sbi: function (el) {
      var EX = [
        { s: "In this morning's team briefing", b: "you talked over Priya twice when she raised the gauge issue.", i: "She stopped contributing, and we didn't get to the bottom of the problem.", q: "\"What was going on for you?\" Then agree what happens next time." },
        { s: "On Friday's urgent order", b: "you re-planned the setting sequence without being asked.", i: "We shipped on time and the customer noticed.", q: "\"Thank you. That's exactly the kind of ownership we need.\"" }
      ];
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("sbi") + '</p><h2>Constructive feedback with SBI</h2><p class="lead">Situation&ndash;Behaviour&ndash;Impact takes the opinion out of feedback. You describe what happened and why it mattered, then you <b>ask</b> and <b>listen</b>.</p>' +
        '<div class="grid3"><div class="icard"><div class="n">S</div><h3>Situation</h3><p class="hint">When and where. Be specific: "In Tuesday\'s meeting", not "lately".</p></div><div class="icard"><div class="n">B</div><h3>Behaviour</h3><p class="hint">What they did or said. Something a camera would have picked up, with no labels.</p></div><div class="icard"><div class="n">I</div><h3>Impact</h3><p class="hint">The effect on people, quality, the customer or the team.</p></div></div>' +
        '<div class="panel" style="margin-top:16px"><div class="tabs"><button type="button" data-t="0">To improve</button><button type="button" data-t="1">To praise</button></div><div id="sbx"></div></div>' +
        photoBand("design.jpg", "Three traps to avoid", "<ul><li><b>Always and never.</b> \"You're always late\" starts an argument about the word 'always'.</li><li><b>The praise sandwich.</b> People learn to wait for the 'but'. Keep praise and improvement separate and genuine.</li><li><b>Feedback by email.</b> Anything that might sting needs a conversation.</li></ul>") + "</div>";
      function show(t) {
        S.sbt[t] = true; var e = EX[t];
        $$(".tabs button", el).forEach(function (b) { var i = +b.dataset.t; b.classList.toggle("on", i === t); b.classList.toggle("seen", !!S.sbt[i]); });
        $("#sbx").innerHTML = '<div class="sbi-line"><div class="sbi-part s"><b>Situation</b>' + esc(e.s) + '</div><div class="sbi-part b"><b>Behaviour</b>' + esc(e.b) + '</div><div class="sbi-part i"><b>Impact</b>' + esc(e.i) + '</div><div class="sbi-part q"><b>Then</b>' + esc(e.q) + "</div></div>" +
          '<p class="hint">' + (t ? "Positive SBI is just as important. \"Good job\" is nice. Specific praise tells people exactly what to repeat." : "Notice there's no judgement, just facts, the effect and a genuine question. That keeps the conversation open.") + "</p>";
        save(); if (S.sbt[0] && S.sbt[1]) complete("sbi");
      }
      $$(".tabs button", el).forEach(function (b) { b.onclick = function () { show(+b.dataset.t); }; });
      show(S.sbt[0] && !S.sbt[1] ? 1 : 0);
    },
    build: function (el) {
      var B = C.build, it = B.items, g = { score: 0, wrong: 0, t0: Date.now(), fi: 0, fr: 0 };
      function hud() { var s = Math.floor((Date.now() - g.t0) / 1000); return '<div class="hud"><span>Score <b id="hs">' + g.score + '</b></span><span>Time <b id="ht">' + Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2) + '</b></span><span>Best <b>' + (S.bd >= 0 ? S.bd : "&ndash;") + "</b></span></div>"; }
      function tick() { TIMERS.push(setInterval(function () { var h = $("#ht"); if (!h) return; var s = Math.floor((Date.now() - g.t0) / 1000); h.textContent = Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }, 500)); }
      function head(r) { return '<div class="screen"><p class="kicker">' + kick("build") + '</p><h2>Game: Build the SBI</h2><p class="lead">' + r + "</p>"; }
      function intro() {
        el.innerHTML = head("Two rounds. First, sort 12 pieces of feedback into Situation, Behaviour, Impact, or bin the judgements. Then fix four pieces of bad feedback. +10 for each right answer, &minus;3 for each wrong drop. The clock is running.") +
          '<div class="panel" style="text-align:center"><p>' + (S.bd >= 0 ? "Your best: <b>" + S.bd + "</b> / 160" : "Ready?") + '</p><button class="btn btn-primary" id="bgo">' + (S.bd >= 0 ? "Play again" : "Start round 1") + "</button></div></div>";
        $("#bgo").onclick = r1;
      }
      function r1() {
        g = { score: 0, wrong: 0, t0: Date.now(), fi: 0, fr: 0 }; clearTimers();
        var oi = ord("b" + Math.random(), it.length);
        el.innerHTML = head("Round 1 of 2: drag each piece into the right box, or tap it and then tap the box.") + hud() +
          '<div class="dd-wrap" id="dd"><div class="pool" id="pool">' + oi.map(function (k) { return chipHtml(it[k].t, k); }).join("") + '</div><div class="buckets n4">' +
          B.buckets.map(function (b) { return '<div class="bucket b-' + b.k + '" data-drop="' + b.k + '" tabindex="0"><h3>' + (b.k === "x" ? "&#128465; " : "") + b.t + '</h3><div class="sub">' + b.sub + '</div><div class="drop"></div></div>'; }).join("") +
          '</div><div class="fb" id="fb">Go!</div><div id="r1end"></div></div></div>';
        tick();
        dragSetup($("#dd"), function (chip, box) {
          var k = +chip.dataset.k, want = it[k].k, fb = $("#fb");
          if (box.dataset.drop === want) { g.score += 10; chip.classList.add("placed", "good"); box.querySelector(".drop").appendChild(chip); fb.className = "fb good"; fb.textContent = "+10. " + B.why[want]; }
          else { g.score = Math.max(0, g.score - 3); g.wrong++; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "\u22123. " + B.why[want] + " Try another box."; }
          $("#hs").textContent = g.score;
          if (!$("#pool .chip")) { $("#r1end").innerHTML = '<div style="text-align:right;margin-top:12px"><button class="btn btn-primary" id="r2go">Round 2: fix the feedback</button></div>'; $("#r2go").onclick = r2; $("#r2go").focus(); }
        });
      }
      function r2() {
        var f = B.fix[g.fi], oo = ord("f" + g.fi + Math.random(), 3);
        el.innerHTML = head("Round 2 of 2: pick the best SBI rewrite. (" + (g.fi + 1) + " of " + B.fix.length + ")") + hud() +
          '<div class="fixcard"><span class="req">Bad feedback</span><div class="fixbad">"' + esc(f.bad) + '"</div><div class="opts">' + oo.map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + "ABC"[j] + "</span>" + esc(f.o[k]) + "</button>"; }).join("") + '</div><div id="fx"></div></div></div>';
        $$(".opt", el).forEach(function (b) {
          b.onclick = function () {
            var ok = +b.dataset.k === f.c; if (ok) { g.score += 10; g.fr++; }
            $$(".opt", el).forEach(function (x) { x.disabled = true; if (+x.dataset.k === f.c) x.classList.add("right"); }); if (!ok) b.classList.add("wrong");
            $("#hs").textContent = g.score;
            $("#fx").innerHTML = '<div class="explain ' + (ok ? "good" : "bad") + '">' + (ok ? "+10. " : "Not that one. ") + esc(f.e) + '</div><div style="text-align:right;margin-top:12px"><button class="btn btn-primary" id="fn">' + (g.fi === B.fix.length - 1 ? "See my score" : "Next") + "</button></div>";
            $("#fn").onclick = function () { g.fi++; if (g.fi < B.fix.length) r2(); else end(); }; $("#fn").focus();
          };
        });
      }
      function end() {
        clearTimers(); var s = Math.floor((Date.now() - g.t0) / 1000), n = starsFor(g.score, 150, 120, 90);
        if (g.score > S.bd) S.bd = g.score;
        el.innerHTML = head("Game over.") + '<div class="result"><div class="stars" style="font-size:34px;color:#f3b3c0">' + stars(n, 3) + '</div><div class="bigscore">' + g.score + '<small>/160</small></div><h2>' + (n === 3 ? "SBI expert!" : n === 2 ? "Nearly there" : "Keep practising") + '</h2><p>' + it.length + " pieces sorted with " + g.wrong + " wrong drop" + (g.wrong === 1 ? "" : "s") + ", " + g.fr + " of 4 rewrites right, in " + Math.floor(s / 60) + "m " + (s % 60) + 's.</p><p>The test that matters: next time you give feedback, could a camera have recorded your "B"?</p><button class="btn btn-ghost" id="bagain" style="color:#fff;border-color:#777">Play again</button></div></div>';
        $("#bagain").onclick = r1; if (n >= 2) confetti(50); save(true); complete("build");
      }
      intro();
    },
    scen: function (el) {
      var SC = C.scen, L = ["Partly", "Strongest"], V = 0;
      function ok(i) { return S.sc[i][0] >= 0 && S.sc[i][1] >= 0 && S.rf[i].trim().length >= 15; }
      for (V = 0; V < SC.length - 1 && ok(V); V++);
      function score() { var t = 0; S.sc.forEach(function (a) { a.forEach(function (v, j) { if (v >= 0) t += SC[S.sc.indexOf(a)].steps[j].o[v].v; }); }); return t; }
      function render() {
        var s = SC[V], ch = S.sc[V];
        var h = '<div class="screen"><p class="kicker">' + kick("scen") + '</p><h2>Real situations</h2><p class="lead">Three situations you could face at G&amp;O. Choose what you\'d do, see what happens, then answer honestly: what would you <b>actually</b> do?</p>' +
          '<div class="scn-tabs">' + SC.map(function (x, i) { return '<button type="button" data-v="' + i + '" class="' + (i === V ? "on " : "") + (ok(i) ? "ok" : "") + '"' + (i > 0 && !ok(i - 1) ? " disabled" : "") + ">" + (i + 1) + ". " + esc(x.t) + "</button>"; }).join("") +
          '<span class="hint" style="margin-left:auto;align-self:center">Decision score: <b>' + score() + " / 12</b></span></div>" +
          '<div class="scn-card"><div class="pic" style="background-image:url(assets/img/' + s.img + ')"></div><div class="body"><span class="scn-tag">' + esc(s.tag) + '</span><b>' + esc(s.t) + '</b><p class="sit-text">' + esc(s.set) + "</p>";
        for (var j = 0; j < 2; j++) {
          if (j === 1 && ch[0] < 0) break;
          var st = s.steps[j], oo = ord("s" + V + j, 3);
          h += '<div class="stepq">' + (j + 1) + ". " + esc(st.q) + '</div><div class="opts">' + oo.map(function (k, n) {
            var c = ch[j] < 0 ? "" : (k === ch[j] ? (st.o[k].v === 2 ? "right" : st.o[k].v === 1 ? "ok" : "wrong") : "");
            return '<button type="button" class="opt ' + c + '" data-j="' + j + '" data-k="' + k + '"' + (ch[j] >= 0 ? " disabled" : "") + '><span class="l">' + "ABC"[n] + "</span>" + esc(st.o[k].t) + "</button>";
          }).join("") + "</div>";
          if (ch[j] >= 0) {
            var o = st.o[ch[j]], best = st.o.filter(function (x) { return x.v === 2; })[0];
            h += '<div class="conseq v' + o.v + '"><b>' + (o.v === 2 ? "Strongest choice" : o.v === 1 ? "Partly there" : "This makes it worse") + "</b>" + esc(o.r) + "</div>" + (o.v < 2 ? '<div class="conseq v2"><b>The stronger move</b>' + esc(best.t) + " " + esc(best.r) + "</div>" : "");
          }
        }
        if (ch[0] >= 0 && ch[1] >= 0) {
          h += '<div class="reflect"><span class="req" style="color:#f3b3c0">What would YOU actually do? Be honest</span><h3>' + esc(s.reflect) + '</h3><p>Not what you know you should do, but what you would really do on a busy day. Only you and your manager will see this, on your printed commitments.</p><textarea id="rf" maxlength="300" placeholder="Write at least a sentence...">' + esc(S.rf[V]) + '</textarea><div class="cc" id="rfc"></div></div>' +
            '<div style="text-align:right;margin-top:12px"><button class="btn btn-primary" id="snext"' + (ok(V) ? "" : " disabled") + ">" + (V < SC.length - 1 ? "Next situation" : "All three done") + "</button></div>";
        }
        el.innerHTML = h + "</div></div></div>";
        $$(".scn-tabs button[data-v]", el).forEach(function (b) { b.onclick = function () { V = +b.dataset.v; render(); }; });
        $$(".opt[data-j]", el).forEach(function (b) { b.onclick = function () { S.sc[V][+b.dataset.j] = +b.dataset.k; save(true); render(); var q = $$(".conseq", el).pop(); if (q && q.scrollIntoView) q.scrollIntoView({ block: "nearest", behavior: "smooth" }); }; });
        var ta = $("#rf");
        if (ta) {
          var cc = function () { var n = ta.value.trim().length; $("#rfc").textContent = n < 15 ? "Write a little more (" + n + " / 15 characters minimum)" : n + " / 300"; };
          cc();
          ta.addEventListener("input", function () { S.rf[V] = ta.value; cc(); save(); $("#snext").disabled = !ok(V); $$(".scn-tabs button")[V].classList.toggle("ok", ok(V)); if (V < SC.length - 1) $$(".scn-tabs button")[V + 1].disabled = !ok(V); if (ok(0) && ok(1) && ok(2)) complete("scen"); else uncomplete("scen"); });
          $("#snext").onclick = function () { if (V < SC.length - 1) { V++; render(); window.scrollTo(0, 0); } else { complete("scen"); $("#btnNext").focus(); } };
        }
        if (ok(0) && ok(1) && ok(2)) complete("scen");
      }
      render();
    },
    resolve: function (el) {
      var R = C.resolve, oo = ord("ro", R.length);
      function render() {
        el.innerHTML = '<div class="screen"><p class="kicker">' + kick("resolve") + '</p><h2>Resolving disagreements</h2><p class="lead">When two people clash, a simple sequence keeps you neutral and gets to a fix that lasts. Tap the five steps in the order you\'d use them.</p>' +
          '<div class="order-pool">' + oo.filter(function (k) { return k >= S.ro; }).map(function (k) { return '<button type="button" data-o="' + k + '">' + esc(R[k].t) + "</button>"; }).join("") + "</div>" +
          '<div class="seq">' + R.map(function (r, i) { return i < S.ro ? '<div class="sl f"><div class="n">' + (i + 1) + "</div><b>" + esc(r.t) + "</b>" + esc(r.b) + "</div>" : '<div class="sl"><div class="n">' + (i + 1) + "</div>Step " + (i + 1) + "</div>"; }).join("") + "</div>" +
          '<div class="fb' + (S.ro === 5 ? " good" : "") + '" id="fb">' + (S.ro === 5 ? "That's the sequence. Most managers jump straight to step 4 (\"Here's what we'll do\") and skip step 5. Which steps do you tend to skip?" : "Which comes first?") + "</div>" +
          (S.ro === 5 ? photoBand("hall.jpg", "Remember", "<p>You don't have to decide who's right. Your job is to get both people back to the shared goal, agree what happens next, and check that it did.</p><p>For anything involving conduct, bullying or a formal complaint, follow the G&amp;O procedure and speak to HR.</p>") : "") + "</div>";
        $$("[data-o]", el).forEach(function (b) {
          b.onclick = function () {
            if (+b.dataset.o === S.ro) { S.ro++; save(true); render(); if (S.ro === 5) { confetti(30); complete("resolve"); } }
            else { b.classList.add("shake"); setTimeout(function () { b.classList.remove("shake"); }, 450); var f = $("#fb"); f.className = "fb bad"; f.textContent = "Not yet. Think about what has to happen before that can work."; }
          };
        });
      }
      render(); if (S.ro === 5) complete("resolve");
    },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<div class="screen"><p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done.</p><button class="btn btn-ghost" id="qre">Practise again</button></div></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); }; return;
      }
      if (!Q) startQuiz(); drawQuiz(el);
    },
    after: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("after") + '</p><h2>Before and after</h2><p class="lead">Rate yourself again, honestly, now that you know what good looks like. Rate what you actually <b>do</b>, not what you now know.</p><div class="panel">' + sliderBlock(S.r2, "a") + '</div><div id="cmp"></div></div>';
      function cmp() {
        if (!every(S.r2, function (v) { return v > 0; })) { $("#cmp").innerHTML = ""; return; }
        var b = 0, a = 0, lo = 0; S.r1.forEach(function (v, i) { b += v; a += S.r2[i]; if (S.r2[i] < S.r2[lo]) lo = i; });
        var msg = a < b ? "Your scores went down. That's a good sign: you're judging yourself against a clearer standard now. That honesty is where change starts." : a > b ? "Your scores went up. Careful, though: 20 minutes of e-learning doesn't change habits. What you do over the next four weeks does. Your commitments are where that starts." : "Your scores are the same. You now know exactly what good looks like, so the next step is doing it. Your commitments are where that starts.";
        $("#cmp").innerHTML = '<div class="panel" style="margin-top:16px"><h3>Your before and after</h3><div class="legend"><span><i style="background:#9a9a96"></i>Start of module</span><span><i style="background:var(--red)"></i>Now</span></div>' +
          C.rateShort.map(function (s, i) { var d = S.r2[i] - S.r1[i]; return '<div class="ba"><span>' + esc(s) + '</span><div class="bars"><div class="b1"><i style="width:' + S.r1[i] * 20 + '%"></i></div><div class="b2"><i style="width:' + S.r2[i] * 20 + '%"></i></div></div><span class="chg" style="color:' + (d > 0 ? "var(--success)" : d < 0 ? "var(--red)" : "var(--muted)") + '">' + (d > 0 ? "+" : "") + d + "</span></div>"; }).join("") +
          '<div class="reveal"><p>' + esc(msg) + '</p></div><div class="mgrbox"><h3>Your focus area: ' + esc(C.rateShort[lo]) + "</h3><p style=\"color:#e2e2de;margin:0\">" + esc(C.rateTips[lo]) + "</p></div></div>";
        complete("after");
      }
      bindSliders(el, "a", S.r2, cmp); cmp();
    },
    commit: function (el) {
      var lo = focusIdx(), nm = learnerName();
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("commit") + '</p><h2>My commitments' + (nm ? ", " + esc(nm.split(" ")[0]) : "") + '</h2><p class="lead">This is the part that matters. Be specific: who, what and when. Vague promises ("communicate better") don\'t survive a busy week.</p>' +
        '<div class="panel"><div class="cm">' + [["s1", "Start doing", "e.g. Raise issues within 48 hours, privately, using SBI"], ["s2", "Stop doing", "e.g. Dropping hints instead of having the conversation"], ["s3", "Keep doing", "e.g. Thanking people for specific things they've done well"]].map(function (x, i) {
          return '<div class="' + x[0] + '"><label for="cm' + i + '">' + x[1] + '</label><textarea id="cm' + i + '" data-c="' + i + '" maxlength="200" placeholder="' + esc(x[2]) + '">' + esc(S.cm[i]) + "</textarea></div>";
        }).join("") + '</div><p class="hint" style="margin-top:10px">&#128161; Your focus area from the self-rating was <b>' + esc(C.rateShort[lo]) + "</b>: " + esc(C.rateTips[lo]) + "</p></div>" +
        '<div class="panel"><h3>My 3 specific actions</h3><p class="hint">Something you will actually do, with a date. For example, the conversation you thought of in the situations section.</p>' +
        [0, 1, 2].map(function (i) { return '<div class="act"><span class="n">' + (i + 1) + '</span><input type="text" maxlength="150" data-a="' + i + '" aria-label="Action ' + (i + 1) + '" placeholder="Action ' + (i + 1) + '" value="' + esc(S.ac[i][0]) + '"><input type="date" data-d="' + i + '" aria-label="Date for action ' + (i + 1) + '" value="' + esc(S.ac[i][1]) + '"></div>'; }).join("") + "</div>" +
        '<div class="take"><span class="ic">&#129309;</span><p><b style="color:#fff">Take this to your next one-to-one with your manager.</b> Talk through your before and after ratings, your reflections and these actions, and agree when you\'ll review them together.</p></div>' +
        '<div class="panel" style="margin-top:16px"><div class="plan-actions"><button class="btn btn-primary" id="pPrint" disabled>Print my commitments</button><button class="btn btn-ghost" id="pDown" disabled>Download as text</button></div><p class="hint" id="pnote" style="margin:10px 0 0">Complete all the boxes to print or download.</p></div></div>';
      function chk() {
        var ok = every(S.cm, function (v) { return v.trim().length >= 3; }) && every(S.ac, function (a) { return a[0].trim().length >= 3 && !!a[1]; });
        $("#pPrint").disabled = !ok; $("#pDown").disabled = !ok; $("#pnote").textContent = ok ? "Ready. Print it or download it, then press Finish." : "Complete all the boxes to print or download.";
        if (ok) complete("commit"); else uncomplete("commit");
      }
      $$("[data-c]", el).forEach(function (t) { t.addEventListener("input", function () { S.cm[+t.dataset.c] = t.value; save(); chk(); }); });
      $$("[data-a]", el).forEach(function (t) { t.addEventListener("input", function () { S.ac[+t.dataset.a][0] = t.value; save(); chk(); }); });
      $$("[data-d]", el).forEach(function (t) { var f = function () { S.ac[+t.dataset.d][1] = t.value; save(); chk(); }; t.addEventListener("input", f); t.addEventListener("change", f); });
      $("#pPrint").onclick = doPrint; $("#pDown").onclick = doDownload; chk();
    }
  };
  function focusIdx() { var lo = 0, a = every(S.r2, function (v) { return v > 0; }) ? S.r2 : S.r1; a.forEach(function (v, i) { if (v < a[lo]) lo = i; }); return lo; }

  /* ---------- Quiz (questions and options reshuffle on every attempt) ---------- */
  function startQuiz() {
    Q = { i: 0, ans: [], right: 0, qo: shuffle(C.quiz.map(function (q, i) { return i; })), order: C.quiz.map(function (q) { return shuffle(q.o.map(function (t, k) { return k; })); }), fin: false, locked: false };
  }
  function drawQuiz(el) {
    var T = C.quiz.length;
    if (Q.fin) return drawQuizEnd(el);
    var qi = Q.qo[Q.i], q = C.quiz[qi], od = Q.order[qi], L = "ABCD";
    el.innerHTML = '<div class="screen"><p class="kicker">' + kick("quiz") + '</p><div class="qdots">' + Q.qo.map(function (x, i) { return '<i class="' + (i === Q.i ? "cur" : Q.ans[i] === true ? "ok" : Q.ans[i] === false ? "no" : "") + '"></i>'; }).join("") + "</div>" +
      '<div class="panel"><div class="q-count">Question ' + (Q.i + 1) + " of " + T + '</div><div class="q-text">' + esc(q.q) + '</div><div class="opts">' +
      od.map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + L[j] + "</span>" + esc(q.o[k]) + "</button>"; }).join("") + '</div><div id="qx"></div></div></div>';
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
    el.innerHTML = '<div class="screen"><div class="result"><p class="kicker" style="color:#f3b3c0">' + (pass ? "Passed" : "Nearly there") + '</p><div class="bigscore">' + pct + "<small>%</small></div><h2>" + (pass ? "Perfect score. You passed!" : Q.right + " of " + T + " correct. You need 100% to pass") + "</h2><p>" +
      (pass ? "Press Continue to compare your before and after ratings." : "Have a look at the answers below and try again. The questions and answers are reshuffled each time, and you can retry as often as you like.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>') + "</div>";
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- Print / download ---------- */
  function learnerName() { var n = G.getValue("cmi.core.student_name") || ""; if (n.indexOf(",") > -1) { var p = n.split(","); n = p[1].trim() + " " + p[0].trim(); } return n; }
  function today() { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function fmtD(d) { if (!d) return ""; var x = new Date(d + "T12:00:00"); return isNaN(x) ? d : x.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function buildPrint() {
    var nm = learnerName();
    $("#printSheet").innerHTML = '<div class="ph"><div><h1>My communication &amp; conflict commitments</h1><div>Management &amp; Leadership pathway &middot; Module 3</div></div><img src="assets/logo.svg" alt="G&amp;O Springs"></div>' +
      '<div class="row"><b>Name:</b> ' + (nm ? esc(nm) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + " &nbsp;&nbsp; <b>Date:</b> " + today() + "</div>" +
      "<h2>Before and after self-rating (1 = rarely, 5 = always)</h2><table><tr><th>Area</th><th>Start</th><th>Now</th></tr>" + C.rateShort.map(function (s, i) { return "<tr><td>" + esc(s) + "</td><td>" + (S.r1[i] || "") + "</td><td>" + (S.r2[i] || "") + "</td></tr>"; }).join("") + "</table>" +
      "<h2>Start / Stop / Keep</h2><table><tr><th>Start doing</th><th>Stop doing</th><th>Keep doing</th></tr><tr>" + S.cm.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr></table>" +
      "<h2>My 3 actions</h2>" + S.ac.map(function (a, i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(a[0]) + ' <span style="background:none;color:#1D1D1B;width:auto;border-radius:0;font-weight:600">&nbsp;by ' + esc(fmtD(a[1])) + "</span></div>"; }).join("") +
      "<h2>My honest reflections</h2>" + C.scen.map(function (s, i) { return '<div class="refl"><b>' + esc(s.t) + ":</b> " + esc(S.rf[i]) + "</div>"; }).join("") +
      '<div class="row" style="margin-top:18px"><b>Take this to your next one-to-one with your manager.</b></div><div class="row"><b>Review date agreed with my manager:</b><div class="line"></div></div><div class="row"><b>Manager notes:</b><div class="line"></div><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function textPlan() {
    var nm = learnerName();
    return "G&O Springs - Management & Leadership pathway\nModule 3: Communication & Conflict Management\nMY COMMITMENTS\n" + (nm ? "Name: " + nm + "\n" : "") + "Date: " + today() + "\n\n" +
      "BEFORE AND AFTER SELF-RATING (1 = rarely, 5 = always)\n" + C.rateShort.map(function (s, i) { return "- " + s + ": " + S.r1[i] + " -> " + S.r2[i]; }).join("\n") + "\n\n" +
      "START DOING: " + S.cm[0] + "\nSTOP DOING: " + S.cm[1] + "\nKEEP DOING: " + S.cm[2] + "\n\nMY 3 ACTIONS\n" + S.ac.map(function (a, i) { return (i + 1) + ". " + a[0] + " (by " + fmtD(a[1]) + ")"; }).join("\n") + "\n\n" +
      "MY HONEST REFLECTIONS\n" + C.scen.map(function (s, i) { return "- " + s.t + ": " + S.rf[i]; }).join("\n") + "\n\nTake this to your next one-to-one with your manager.\nReview date: ____________________\n";
  }
  function doDownload() {
    var blob = new Blob([textPlan()], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-Communication-Commitments.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-Communication-Commitments.txt"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- Boot ---------- */
  function drawSection() { clearTimers(); clearSel(); draw[SECS[S.sec].id]($("#stage")); updateDock(); }
  function init() {
    G.initialize();
    var raw = G.getValue("cmi.suspend_data"); if (raw) unpack(raw);
    if (S.passed) S.done.quiz = true;
    if (S.sec > QI && !S.passed) S.sec = QI;
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); });
    $("#btnBack").onclick = function () { go(S.sec - 1); };
    $("#btnNext").onclick = function () {
      if (SECS[S.sec].id === "commit") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result is saved. Take your commitments to your next one-to-one. You can close this window."; $("#btnNext").disabled = true; confetti(60); return; }
      go(S.sec + 1);
    };
    window.addEventListener("beforeprint", buildPrint);
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { save(true); G.finish(); });
    renderNav(); drawSection(); renderNav();
    window.GO_STATE = S; // exposed for test harness only
  }
  init();
})();
