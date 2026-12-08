/* G&O Springs — Getting it Right First Time: Rework and its Knock-on Effect (all colleagues) */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "checks", l: "The six checks" }, { id: "check", l: "Quick checklist" },
    { id: "game", l: "Game: Follow the spring" }, { id: "summary", l: "Key points" }, { id: "quiz", l: "Final quiz" }
  ];
  var QI = 5;
  function newGame() { return { st: 0, p: 0, t: 0, h: 1, s: 0, w: 0, r: 0, n: 0, rt: -1, rh: -1, end: 0 }; }
  var S = { sec: 0, done: {}, rf: {}, ck: {}, ch: 0, cl: {}, gm: newGame(), gb: -1, passed: false, attempts: 0, best: 0 };
  var Q = null, saveT = null, sel = null, TIMERS = [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function every(a, f) { for (var i = 0; i < a.length; i++) if (!f(a[i], i)) return false; return true; }
  function allBits(o, n) { for (var i = 0; i < n; i++) if (!o[i]) return false; return true; }
  function clearTimers() { TIMERS.forEach(function (t) { clearInterval(t); clearTimeout(t); cancelAnimationFrame(t); }); TIMERS = []; }

  /* ---------- SCORM persistence (cmi.suspend_data, keep under 4096 chars) ---------- */
  function bits(o, n) { var r = ""; for (var i = 0; i < n; i++) r += o[i] ? "1" : "0"; return r; }
  function unbits(str, o) { for (var i = 0; i < (str || "").length; i++) if (str.charAt(i) === "1") o[i] = true; }
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    return JSON.stringify({ s: S.sec, d: d, rf: bits(S.rf, 4), ck: bits(S.ck, 6), ch: S.ch, cl: bits(S.cl, 5), gm: S.gm, gb: S.gb, p: S.passed ? 1 : 0, a: S.attempts, b: S.best });
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      unbits(o.rf, S.rf); unbits(o.ck, S.ck); unbits(o.cl, S.cl); S.ch = o.ch || 0;
      if (o.gm && typeof o.gm.st === "number") { var g = newGame(); for (var k in g) if (typeof o.gm[k] === "number") g[k] = o.gm[k]; S.gm = g; }
      S.gb = o.gb == null ? -1 : o.gb; S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0;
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
    rft: "Open all 4 cards to continue", checks: "Open all 6 checks to continue", chain: "Reveal every link in the chain to continue",
    check: "Get all 5 checklist questions right to continue", game: "Follow the spring all the way to the end to continue", quiz: "Answer all 6 questions correctly to pass"
  };
  function updateDock() {
    var id = SECS[S.sec].id, ok = !!S.done[id];
    $("#btnBack").disabled = S.sec === 0;
    var nx = $("#btnNext");
    nx.textContent = id === "welcome" ? "Let's start" : id === "quiz" ? "Finish" : "Continue";
    nx.disabled = !ok && id !== "welcome";
    $("#dockNote").textContent = ok ? "" : (NOTES[id] || "");
  }
  function complete(id) { if (!S.done[id]) { S.done[id] = true; save(true); } renderNav(); updateDock(); }
  function go(i) {
    if (i < 0 || i >= SECS.length || !unlocked(i)) return;
    S.sec = i; renderNav(); updateDock(); drawSection(); window.scrollTo(0, 0); save();
  }
  function kick(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return "Section " + (i + 1) + " &middot; " + SECS[i].l; return ""; }
  function photoBand(img, h, body) { return '<div class="photo-band"><div class="img" style="background-image:url(assets/img/' + img + ')"></div><div class="txt"><h3>' + h + "</h3>" + body + "</div></div>"; }

  /* ---------- Icons (inline SVG, drawn for this module) ---------- */
  var SV = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICON = {
    sm: SV + '<path d="M14 8h20M14 40h20"/><path d="M14 12l20 4-20 4 20 4-20 4 20 4-20 4"/></svg>',
    ht: SV + '<rect x="7" y="16" width="34" height="26" rx="3"/><rect x="13" y="24" width="22" height="12" rx="2"/><path d="M19 12c0-3 3-4 3-7M27 12c0-3 3-4 3-7"/></svg>',
    q: SV + '<circle cx="21" cy="21" r="12"/><path d="M30 30l10 10"/><path d="M15.5 21l4 4 7-8"/></svg>',
    sq: SV + '<path d="M10 6v34h30"/><path d="M18 14h14M18 34h14"/><path d="M18 17l14 3-14 3 14 3-14 3 14 3"/></svg>',
    id: SV + '<path d="M12 10h24M12 38h24"/><path d="M12 14l24 4-24 4 24 4-24 4 24 4"/><path d="M24 2v44" stroke-width="4" stroke-dasharray="1 0"/></svg>',
    od: SV + '<path d="M6 10h36v6H6z"/><path d="M10 16v20l4 4M22 16v20l-4 4"/><rect x="28" y="4" width="10" height="6" rx="1"/></svg>',
    fl: SV + '<path d="M6 24h36M6 24l6-6M6 24l6 6M42 24l-6-6M42 24l-6 6"/><path d="M6 12v24M42 12v24"/></svg>',
    dw: SV + '<path d="M12 4h17l9 9v31H12z"/><path d="M29 4v9h9"/><path d="M17 22h16M17 29h16M17 36h10"/></svg>',
    sc: SV + '<circle cx="20" cy="20" r="12"/><path d="M29 29l11 11"/><path d="M14 24l5-8M19 25l5-8"/></svg>',
    clock: SV + '<circle cx="24" cy="26" r="16"/><path d="M24 16v10l7 5M18 4h12"/></svg>',
    tray: '<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M3 8h42l-4 20H7z" fill="currentColor" opacity=".9"/><path d="M10 6c2-4 4 0 6-4M20 6c2-4 4 0 6-4M30 6c2-4 4 0 6-4" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
    warn: SV + '<path d="M24 5l20 36H4z"/><path d="M24 19v10M24 35v.5"/></svg>',
    ok: SV + '<circle cx="24" cy="24" r="18"/><path d="M15 24l6 6 12-13"/></svg>'
  };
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

  /* ---------- Map geometry (viewBox 0..100 = % of the map box) ---------- */
  var POS = { sm: [14, 68], ht: [50, 24], q: [86, 68] };
  var NAMES = { sm: "Spring maker", ht: "Heat treatment", q: "Quality" };
  var LEGS = ["M14 68 Q 24 28 50 24", "M50 24 Q 40 62 14 68", "M14 68 L 86 68", "M86 68 Q 50 104 14 68", "M14 68 Q 50 34 86 68"];
  function waitLevel(w) { return Math.min(4, Math.ceil(w / 1.5)); }

  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="screen"><div class="hero"><div class="hero-copy"><p class="kicker">All colleagues &middot; Quality on the factory floor</p><h1 class="display">Getting it Right First Time</h1>' +
        '<p class="lead">Rework and its knock-on effect. Every spring that leaves your station right saves time, handling and hold-ups further down the line. This module shows what to check, and what happens when a check gets missed.</p><p class="lead"><b>Rework</b> is when a spring has to go back and be worked on again because it wasn\'t right the first time it was checked. G&amp;O makes precision springs for aerospace, so every spring has to pass inspection, seat correctly and hold as designed.</p>' +
        '<div class="chips-row"><span class="tag">About 15 minutes</span><span class="tag">The six checks</span><span class="tag">Quick checklist</span><span class="tag">Game: Follow the spring</span><span class="tag">6-question quiz</span></div></div>' +
        '<div class="hero-img"></div></div>' +
        '<div class="panel"><h3>What you\'ll do</h3><div class="grid3" style="margin-top:10px"><div><b>1. Learn the checks</b><p class="hint">What rework is, and the six checks every spring needs before it moves on.</p></div>' +
        '<div><b>2. See the knock-on effect</b><p class="hint">Follow one spring round the factory, from coiling to heat treatment to quality, and back again when it\'s rejected.</p></div>' +
        '<div><b>3. Prove it</b><p class="hint">A quick checklist, then a 9-question quiz. You need 100% to pass, and you can retry as often as you like.</p></div></div></div>' +
        '<div class="first-step"><div class="big">1&times;</div><div><b>Right first time means the spring goes through once.</b><p class="hint" style="margin:4px 0 0">Keep asking yourself as you go: <i>if this spring came back to me, what would it cost?</i></p></div></div></div>';
      complete("welcome");
    },
    rft: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("rft") + '</p><h2>Right first time</h2><p class="lead">Before we look at the checks, here\'s what we mean by rework, and why getting it right first time matters at G&amp;O.</p>' +
        photoBand("mandrel-coiling.jpg", "Precision from the first coil", "<p>Every spring starts with coiling. After coiling, springs are heat treated, then the ends are ground. Squaring and gauging corrects the ends so the spring passes dimensional inspection, seats correctly and holds as designed.</p>") +
        '<h3>Open all four cards</h3><div class="grid2 rft4">' + C.rft.map(function (c, i) {
          return '<button type="button" class="habit' + (S.rf[i] ? " open" : "") + '" data-h="' + i + '"><span class="hn">' + (i + 1) + '</span><span class="ht">' + esc(c.t) + '</span><span class="hb">' + esc(c.b) + '</span><span class="tap">Tap to open</span></button>';
        }).join("") + "</div></div>";
      $$(".habit", el).forEach(function (b) { b.onclick = function () { S.rf[+b.dataset.h] = true; b.classList.add("open"); save(); if (allBits(S.rf, 4)) complete("rft"); }; });
    },
    checks: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("checks") + '</p><h2>The six checks before a spring moves on</h2><p class="lead">These come from the G&amp;O squaring and gauging procedure, plus a look for scuffs. Open each one: the tool, how to do it, what a pass looks like, and what to do if it doesn\'t pass.</p>' +
        '<div class="grid3 chk6">' + C.checks.map(function (c, i) {
          return '<button type="button" class="ccard' + (S.ck[i] ? " open" : "") + '" data-c="' + i + '"><span class="cic">' + ICON[c.k] + '</span><span class="ct">' + esc(c.t) + '</span><span class="ctool">' + esc(c.tool) + '</span>' +
            '<span class="cbody"><span class="row1"><b>How</b>' + esc(c.how) + '</span><span class="row1 g"><b>Pass</b>' + esc(c.good) + '</span><span class="row1 r"><b>If not</b>' + esc(c.bad) + '</span></span><span class="tap">Tap to open</span></button>';
        }).join("") + '</div>' +
        '<div class="safety"><span class="sic">' + ICON.warn + '</span><div><b>Stay safe while you check</b><p>Wear safety glasses and closed footwear. Keep your hands clear of the press ram when you use the V-tool. The ends can be sharp after grinding. Never force the ID gauge.</p></div></div>' +
        '<div class="first-step"><div class="big">?</div><div><b>If in doubt, ask your supervisor.</b><p class="hint" style="margin:4px 0 0">Always follow the current drawing and quality procedures.</p></div></div>' +
        '<div class="fb" id="cfb">' + countC() + "</div></div>";
      function countC() { var n = 0; for (var i = 0; i < 6; i++) if (S.ck[i]) n++; return n === 6 ? "All six opened. Those are the checks that stop rework." : n + " of 6 opened"; }
      $$(".ccard", el).forEach(function (b) { b.onclick = function () { S.ck[+b.dataset.c] = true; b.classList.add("open"); save(); var f = $("#cfb"); f.textContent = countC(); if (allBits(S.ck, 6)) { f.className = "fb good"; complete("checks"); } }; });
      if (allBits(S.ck, 6)) $("#cfb").className = "fb good";
    },
    chain: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("chain") + '</p><h2>The knock-on effect</h2><p class="lead">Rework is never just one job. When a spring is rejected, it sets off a chain. Reveal it one link at a time.</p>' +
        '<div class="routes"><div class="route ok"><b>Right first time</b><div class="rline"><span>Spring maker</span><i>&rarr;</i><span>Quality</span><i>&rarr;</i><span class="pass">Passed</span></div></div>' +
        '<div class="route bad"><b>With rework</b><div class="rline"><span>Spring maker</span><i>&rarr;</i><span class="rej">Rejected</span><i>&rarr;</i><span>Spring maker</span><i>&rarr;</i><span>Recheck</span><i>&rarr;</i><span>Quality</span><i>&rarr;</i><span class="pass">Passed</span></div></div></div>' +
        '<div class="chainbox" id="chainbox"></div><div style="text-align:center;margin-top:14px"><button class="btn btn-primary" id="chn">Show the next link</button></div><div id="chend"></div></div>';
      function paint() {
        $("#chainbox").innerHTML = C.chain.map(function (c, i) {
          return '<div class="link' + (i < S.ch ? " on" : "") + '"><span class="ln">' + (i + 1) + '</span><div><b>' + esc(c.t) + '</b><p>' + esc(c.b) + '</p></div><div class="lt">' + ICON.clock + "</div></div>";
        }).join("");
        var b = $("#chn"); b.style.display = S.ch >= C.chain.length ? "none" : "";
        if (S.ch >= C.chain.length) {
          $("#chend").innerHTML = '<div class="quote-band"><span class="qm">&ldquo;</span><p>Every extra handling is another chance for a knock or a scuff. Every hold-up is felt further down the line. And in aerospace, the customer is counting on every spring being right.</p></div>';
          complete("chain");
        }
      }
      $("#chn").onclick = function () { if (S.ch < C.chain.length) { S.ch++; save(); paint(); var l = $$(".link.on", el); if (l.length) l[l.length - 1].classList.add("pop"); } };
      paint();
    },
    check: function (el) {
      var L = C.checklist;
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("check") + '</p><h2>Quick checklist</h2><p class="lead">Five quick questions on what to check, which tool to use and what a pass looks like. Get each one right to move on. If you miss one, read the feedback and try again.</p>' +
        '<div class="panel">' + L.map(function (q, i) {
          return '<div class="tmo' + (S.cl[i] ? " ok" : "") + '" data-q="' + i + '"><p>' + (i + 1) + ". " + esc(q.q) + '</p><div class="tbtns">' + q.o.map(function (o, k) {
            return '<button type="button" data-k="' + k + '"' + (S.cl[i] ? (k === q.c ? ' class="on" disabled' : " disabled") : "") + ">" + esc(o) + "</button>";
          }).join("") + '</div><div class="tfb' + (S.cl[i] ? " good" : "") + '">' + (S.cl[i] ? esc(q.ok) : "") + "</div></div>";
        }).join("") + '</div><div class="fb" id="clfb"></div></div>';
      function cnt() { var n = 0; for (var i = 0; i < L.length; i++) if (S.cl[i]) n++; var f = $("#clfb"); f.textContent = n === L.length ? "All five right. You know your checks." : n + " of " + L.length + " right"; if (n === L.length) { f.className = "fb good"; complete("check"); } }
      $$(".tmo", el).forEach(function (row) {
        var i = +row.dataset.q, q = L[i];
        $$("button", row).forEach(function (b) {
          b.onclick = function () {
            if (S.cl[i]) return;
            var k = +b.dataset.k, fb = row.querySelector(".tfb");
            if (k === q.c) { S.cl[i] = true; b.classList.add("on"); $$("button", row).forEach(function (x) { x.disabled = true; }); row.classList.add("ok"); fb.className = "tfb good"; fb.textContent = q.ok; save(); cnt(); }
            else { b.classList.add("shake"); b.disabled = true; setTimeout(function () { b.classList.remove("shake"); }, 450); fb.className = "tfb bad"; fb.textContent = q.no; }
          };
        });
      });
      cnt();
    },
    game: function (el) { drawGame(el); },
    summary: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("summary") + '</p><h2>Key points</h2><p class="lead">Right first time means every check, on every spring, before it moves on.</p>' +
        '<div class="panel"><h3>Your checklist before a spring moves on</h3><table class="ktab"><tr><th></th><th>Check</th><th>Tool</th><th>A pass looks like</th></tr>' +
        C.checks.map(function (c) { return '<tr><td class="ki">' + ICON[c.k] + "</td><td><b>" + esc(c.t) + "</b></td><td>" + esc(c.tool) + "</td><td>" + esc(c.good) + "</td></tr>"; }).join("") + "</table></div>" +
        '<div class="grid2" style="margin-top:16px"><div class="panel"><h3>The rework loop</h3><ol class="steps"><li>Quality rejects the spring</li><li>Back to the spring maker</li><li>Reworked: V-tool, pliers, recheck</li><li>Every check done again</li><li>Back through quality</li></ol><p class="hint">Extra trips, extra handling, more risk of damage, and other work and orders waiting.</p></div>' +
        '<div class="panel"><h3>Remember</h3><ol class="steps"><li>Check against the current drawing, every time</li><li>Square: both ends, not just one</li><li>Never force the ID gauge</li><li>Free length 3,650 to 3,680 (confirm on the drawing)</li><li>Look for scuffs before it moves on</li><li>If in doubt, ask your supervisor</li></ol></div></div></div>';
      complete("summary");
    },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<div class="screen"><p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done. Press Finish to complete the module.</p><button class="btn btn-ghost" id="qre">Practise again</button></div></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); }; return;
      }
      if (!Q) startQuiz(); drawQuiz(el);
    }
  };

  /* ---------- Game: Follow the spring ---------- */
  function hud() {
    var g = S.gm, lv = waitLevel(g.w), trays = "";
    for (var i = 0; i < Math.max(g.w, 0); i++) trays += '<span class="trayi">' + ICON.tray + "</span>";
    return '<div class="ghud"><div class="sstat"><small>Trips</small><span id="ht">' + g.t + '</span></div><div class="sstat"><small>Times handled</small><span>' + g.h + '</span></div>' +
      '<div class="sstat' + (g.s ? " warn" : "") + '"><small>Rework steps added</small><span>' + g.s + '</span></div>' +
      '<div class="tlost lv' + lv + '"><span class="tci">' + ICON.clock + '</span><div><small>Time lost</small><b>' + esc(C.waitLabels[lv]) + '</b><div class="tbar"><i style="width:' + lv * 25 + '%"></i></div></div></div></div>' +
      '<div class="queue"><small>Other work waiting <em>(illustration)</em></small><div class="qrow">' + (trays || '<span class="qnone">Nothing waiting</span>') + "</div></div>";
  }
  function mapHtml(upto, at) {
    var g = S.gm;
    var paths = LEGS.map(function (d, i) { return '<path id="leg' + i + '" d="' + d + '" class="leg' + (i >= 3 ? " rw" : "") + (i < upto ? " on" : "") + '" vector-effect="non-scaling-stroke"/>'; }).join("");
    var st = Object.keys(POS).map(function (k) {
      var p = POS[k], cls = "stn" + (k === at ? " here" : "") + (g.rt >= 0 && k === "q" && g.st === 3 ? " rej" : "") + (g.end && k === "q" ? " pas" : "");
      return '<div class="' + cls + '" style="left:' + p[0] + "%;top:" + p[1] + '%"><span class="si">' + ICON[k] + '</span><span class="sl">' + NAMES[k] + "</span></div>";
    }).join("");
    var p0 = POS[at] || POS.sm;
    return '<div class="jmap" id="jmap"><svg class="jlines" viewBox="0 0 100 100" preserveAspectRatio="none">' + paths + "</svg>" + st +
      '<div class="token" id="tok" style="left:' + p0[0] + "%;top:" + p0[1] + '%">' + ICON.sm + "</div></div>";
  }
  function legsDone() { return [0, 0, 1, 2, 3, 4][S.gm.st] || 0; }
  function drawGame(el) {
    var g = S.gm;
    if (g.end) return drawGameEnd(el);
    var stg = C.stages[g.st];
    el.innerHTML = '<div class="screen"><p class="kicker">' + kick("game") + '</p><h2>Game: Follow the spring</h2>' +
      (g.st === 0 && g.p === 0 ? '<p class="lead">Follow one spring round the factory: spring maker, heat treatment, back to the spring maker, then quality. Answer the prompts at each station. Watch the counters: they show the knock-on effect as it happens.</p>' : "") +
      '<div class="gwrap"><div class="gleft">' + mapHtml(legsDone(), stg.at) + hud() + '</div>' +
      '<div class="gright"><div class="stage-card' + (stg.reject ? " reject" : "") + (stg.pass ? " passed" : "") + '"><span class="stag">' + stg.tag + " &middot; " + NAMES[stg.at] + "</span><h3>" + esc(stg.t) + "</h3>" +
      (stg.reject ? '<div class="stamp bad">' + ICON.warn + "REJECTED &middot; NOT SQUARE</div>" : "") + (stg.pass ? '<div class="stamp good">' + ICON.ok + "PASSED</div>" : "") +
      (g.st === 0 ? '<div class="sphoto" style="background-image:url(assets/img/cnc-autocoiling.jpg)"><span>Coiling at G&amp;O</span></div>' : "") +
      '<p class="story">' + esc(stg.story) + '</p><div id="gp"></div></div></div></div></div>';
    if (stg.reject && g.p === 0) setTimeout(function () { var s = $(".stamp", el); if (s) s.classList.add("slam"); }, 30);
    drawPrompt(el);
  }
  function drawPrompt(el) {
    var g = S.gm, stg = C.stages[g.st], gp = $("#gp");
    if (g.p >= stg.prompts.length) {
      if (stg.mv) {
        gp.innerHTML = '<div class="mvbox"><p>' + (stg.mv.rw ? "<b>Rework route.</b> " : "") + "All prompts done at this station.</p><button class=\"btn btn-primary\" id=\"gmv\">" + esc(stg.mv.l) + " &rarr;</button></div>";
        $("#gmv").onclick = function () { this.disabled = true; move(el); };
      } else {
        gp.innerHTML = '<div class="mvbox"><button class="btn btn-primary" id="gfin">See how the two routes compare &rarr;</button></div>';
        $("#gfin").onclick = function () { g.end = 1; if (g.r > S.gb) S.gb = g.r; save(true); complete("game"); drawGameEnd(el); window.scrollTo(0, 0); };
      }
      return;
    }
    var pr = stg.prompts[g.p], L = "ABCDE", first = true, picked = {};
    gp.innerHTML = '<div class="gq"><div class="q-count">Prompt ' + (g.p + 1) + " of " + stg.prompts.length + '</div><div class="q-text">' + esc(pr.q) + '</div><div class="opts">' +
      pr.o.map(function (o, k) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + (pr.m ? "&#9634;" : L[k]) + "</span>" + esc(o) + "</button>"; }).join("") + "</div>" +
      (pr.m ? '<div style="margin-top:10px"><button class="btn btn-dark" id="gchk">Check my answer</button></div>' : "") + '<div id="gx"></div></div>';
    function next() { g.p++; save(); drawPrompt(el); }
    function ok(msg) {
      $$(".opt", gp).forEach(function (x) { x.disabled = true; });
      if (first) g.r++; g.n++;
      $("#gx").innerHTML = '<div class="explain good">' + esc(msg) + '</div><div style="margin-top:12px;text-align:right"><button class="btn btn-primary" id="gnx">Next &rarr;</button></div>';
      $("#gnx").onclick = next; $("#gnx").focus(); save();
    }
    function bad(msg) { first = false; $("#gx").innerHTML = '<div class="explain bad">' + esc(msg) + " Try again.</div>"; }
    if (pr.m) {
      $$(".opt", gp).forEach(function (b) { b.onclick = function () { var k = +b.dataset.k; picked[k] = !picked[k]; b.classList.toggle("picked", !!picked[k]); b.querySelector(".l").innerHTML = picked[k] ? "&#10003;" : "&#9634;"; }; });
      $("#gchk").onclick = function () {
        var right = pr.o.every(function (o, k) { return !!picked[k] === pr.c.indexOf(k) > -1; });
        if (right) { $$(".opt", gp).forEach(function (x) { if (pr.c.indexOf(+x.dataset.k) > -1) x.classList.add("right"); }); this.disabled = true; ok(pr.e); }
        else bad(pr.w);
      };
      return;
    }
    $$(".opt", gp).forEach(function (b) {
      b.onclick = function () {
        var k = +b.dataset.k;
        if (pr.rush) {
          b.classList.add(k === pr.c ? "right" : "wrong"); if (k !== pr.c) first = false;
          $$(".opt", gp).forEach(function (x) { x.disabled = true; });
          if (k === pr.c) g.r++; g.n++;
          $("#gx").innerHTML = '<div class="explain ' + (k === pr.c ? "good" : "ok") + '">' + esc(k === pr.c ? pr.e : pr.w) + '</div><div style="margin-top:12px;text-align:right"><button class="btn btn-primary" id="gnx">Next &rarr;</button></div>';
          $("#gnx").onclick = next; save(); return;
        }
        if (k === pr.c) { b.classList.add("right"); ok(pr.e); }
        else { b.classList.add("wrong", "shake"); b.disabled = true; bad(pr.w); }
      };
    });
  }
  function move(el) {
    var g = S.gm, stg = C.stages[g.st], leg = stg.mv.leg, path = $("#leg" + leg), tok = $("#tok");
    path.classList.add("on", "drawing");
    var len = path.getTotalLength(), t0 = null, DUR = 1300;
    function step(ts) {
      if (!t0) t0 = ts; var f = Math.min(1, (ts - t0) / DUR), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2, pt = path.getPointAtLength(len * e);
      tok.style.left = pt.x + "%"; tok.style.top = pt.y + "%";
      if (f < 1) TIMERS.push(requestAnimationFrame(step)); else arrive();
    }
    function arrive() {
      g.t++; g.h++; g.st++; g.p = 0;
      var nx = C.stages[g.st];
      if (nx.at === "q" && g.rt < 0) { g.rt = g.t; g.rh = g.h + 1; }
      var a = nx.add || {}; g.h += a.h || 0; g.s += a.s || 0; g.w += a.w || 0;
      save(true); drawGame(el);
    }
    TIMERS.push(requestAnimationFrame(step));
  }
  function routeMini(list) {
    return '<div class="rmini">' + list.map(function (x, i) { return (i ? '<i class="' + (x[1] === "rw" ? "rwa" : "") + '">&rarr;</i>' : "") + '<span class="' + (x[1] || "") + '">' + x[0] + "</span>"; }).join("") + "</div>";
  }
  function drawGameEnd(el) {
    var g = S.gm, tot = 0; C.stages.forEach(function (s) { tot += s.prompts.length; });
    var rt = g.rt > 0 ? g.rt : 3, rh = g.rh > 0 ? g.rh : 5, sr = Math.round(g.r / tot * 3);
    el.innerHTML = '<div class="screen"><p class="kicker">' + kick("game") + '</p><h2>Two routes compared</h2><p class="lead">Same spring, same factory. The only difference is one skipped check at the spring maker.</p>' +
      '<div class="grid2 cmp2"><div class="cmpc ok"><span class="ch">' + ICON.ok + ' Right first time</span>' +
      routeMini([["Spring maker"], ["Heat treatment"], ["Spring maker"], ["Quality &#10003;", "pass"]]) +
      '<div class="cnums"><div><b>' + rt + '</b><small>trips</small></div><div><b>' + rh + '</b><small>times handled</small></div><div><b>0</b><small>rework steps</small></div></div>' +
      '<p>The spring passes first time. The batch moves on, and the spring maker carries on with the next job.</p></div>' +
      '<div class="cmpc bad"><span class="ch">' + ICON.warn + ' With rework</span>' +
      routeMini([["Spring maker"], ["Heat treatment"], ["Spring maker"], ["Quality &#10007;", "rej"], ["Spring maker", "rw"], ["Quality &#10003;", "pass"]]) +
      '<div class="cnums"><div><b>' + g.t + '</b><small>trips</small></div><div><b>' + g.h + '</b><small>times handled</small></div><div><b>' + g.s + '</b><small>rework steps</small></div></div>' +
      '<p>Two extra trips, more handling and more chances for a knock or scuff. The spring maker\'s own work waited, the batch waited for re-inspection, and other work and orders were held up behind it.</p></div></div>' +
      '<div class="panel gscore" style="margin-top:16px"><div class="stars">' + stars(sr, 3) + '</div><p><b>' + g.r + " of " + tot + '</b> prompts right first time.' + (S.gb >= 0 ? " Your best: " + S.gb + "." : "") + '</p>' +
      '<p class="hint">The counters are from this game, to show the idea. Real times and costs vary by job.</p><button class="btn btn-ghost" id="gagain">Play again</button></div></div>';
    $("#gagain").onclick = function () { S.gm = newGame(); save(true); drawGame(el); window.scrollTo(0, 0); };
    if (!el.dataset.cf) { confetti(50); }
  }

  /* ---------- Final quiz ---------- */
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
      (pass ? "Press Finish to complete the module." : "Have a look at the answers below and try again. The questions and answers are reshuffled each time, and you can retry as often as you like.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>') + "</div>";
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- Boot ---------- */
  function drawSection() { clearTimers(); clearSel(); draw[SECS[S.sec].id]($("#stage")); updateDock(); }
  function init() {
    G.initialize();
    var raw = G.getValue("cmi.suspend_data"); if (raw) unpack(raw);
    if (S.passed) S.done.quiz = true;
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); });
    $("#btnBack").onclick = function () { go(S.sec - 1); };
    $("#btnNext").onclick = function () {
      if (SECS[S.sec].id === "quiz") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result is saved. Right first time, every time. You can close this window."; $("#btnNext").disabled = true; confetti(60); return; }
      go(S.sec + 1);
    };
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { save(true); G.finish(); });
    renderNav(); drawSection(); renderNav();
  }
  init();
})();
