/* G&O Springs — Management & Leadership pathway · Module 6: Continuous Improvement player (SCORM 1.2) */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "rate", l: "Honest start" }, { id: "why", l: "Fire or fix?" }, { id: "s1", l: "Scenario 1" },
    { id: "whys", l: "5 Whys Detective" }, { id: "fish", l: "Fishbone" }, { id: "lean", l: "Lean & 6S" }, { id: "hunt", l: "Waste Hunt" },
    { id: "s2", l: "Scenario 2" }, { id: "s3", l: "Scenario 3" }, { id: "quiz", l: "Quiz" }, { id: "commit", l: "My commitments" }
  ];
  var NR = C.rate.length;
  function fill(n, v) { var a = []; for (var i = 0; i < n; i++) a.push(v); return a; }
  var S = { sec: 0, done: {}, mp: "", r0: fill(NR, -1), r1: fill(NR, -1), p: { s1: "", s2: "", s3: "" }, rf: { s1: "", s2: "", s3: "" },
    g: { w: 0, f: 0, h: 0 }, six: {}, ssk: ["", "", ""], act: [["", ""], ["", ""], ["", ""]], passed: false, attempts: 0, best: 0 };
  var Q = null, saveT = null, sel = null, tick = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

  /* ---------- SCORM persistence (cmi.suspend_data, max 4096 chars in SCORM 1.2) ---------- */
  function rs(a) { return a.map(function (v) { return v < 0 ? "x" : String(v); }).join(""); }
  function unrs(s, n) { var a = fill(n, -1); for (var i = 0; i < n && s && i < s.length; i++) a[i] = s.charAt(i) === "x" ? -1 : +s.charAt(i); return a; }
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    var six = ""; for (i = 0; i < 6; i++) six += S.six[i] ? "1" : "0";
    var o = { s: S.sec, d: d, mp: S.mp, a0: rs(S.r0), a1: rs(S.r1), p: S.p, rf: S.rf, g: S.g, x: six, k: S.ssk, ac: S.act, ps: S.passed ? 1 : 0, at: S.attempts, b: S.best };
    var out = JSON.stringify(o);
    if (out.length > 4000) { ["s1", "s2", "s3"].forEach(function (k) { o.rf[k] = o.rf[k].slice(0, 180); }); out = JSON.stringify(o); }
    return out;
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      S.mp = o.mp || ""; S.r0 = unrs(o.a0, NR); S.r1 = unrs(o.a1, NR);
      if (o.p) S.p = { s1: o.p.s1 || "", s2: o.p.s2 || "", s3: o.p.s3 || "" };
      if (o.rf) S.rf = { s1: o.rf.s1 || "", s2: o.rf.s2 || "", s3: o.rf.s3 || "" };
      if (o.g) S.g = { w: o.g.w || 0, f: o.g.f || 0, h: o.g.h || 0 };
      for (i = 0; i < 6; i++) if (o.x && o.x.charAt(i) === "1") S.six[i] = true;
      if (o.k && o.k.length === 3) S.ssk = o.k.map(String);
      if (o.ac && o.ac.length === 3) S.act = o.ac.map(function (r) { return [String(r[0] || ""), String(r[1] || "")]; });
      S.passed = !!o.ps; S.attempts = o.at || 0; S.best = o.b || 0;
    } catch (e) {}
  }
  function save(now) {
    clearTimeout(saveT);
    var run = function () { G.setValue("cmi.suspend_data", pack()); G.setValue("cmi.core.lesson_location", String(S.sec)); G.commit(); };
    if (now) run(); else saveT = setTimeout(run, 600);
  }

  /* ---------- Shell: nav, progress, dock ---------- */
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
    rate: "Rate all 7 statements to continue", why: "Sort every action to continue", s1: "Finish the scenario and write your reflection", whys: "Crack the case to continue",
    fish: "Place every cause on the fishbone", lean: "Open all six 6S cards to continue", hunt: "Find and name all 8 wastes", s2: "Finish the scenario and write your reflection",
    s3: "Finish the scenario and write your reflection", quiz: "Answer all 10 questions correctly to pass", commit: "Complete your re-rating, Start / Stop / Keep and 3 dated actions"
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
  function kick(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return "Section " + i + " · " + SECS[i].l; return ""; }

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
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function photo(img, h, body) { return '<div class="photo-band"><div class="img" style="background-image:url(assets/img/' + img + ')"></div><div class="txt"><h3>' + h + "</h3>" + body + "</div></div>"; }

  /* ---------- Self-rating sliders ---------- */
  function ratingRows(arr) {
    return C.rate.map(function (t, i) {
      var v = arr[i];
      return '<div class="slider-row' + (v < 0 ? " un" : "") + '"><div class="st">' + (i + 1) + ". " + esc(t) + '</div><div class="sr"><small>Rarely</small><input type="range" min="0" max="4" step="1" value="' + (v < 0 ? 2 : v) + '" data-i="' + i + '" aria-label="' + esc(t) + '"><small>Always</small><span class="val">' + (v < 0 ? "Move me" : C.scale[v]) + "</span></div></div>";
    }).join("");
  }
  function bindRating(root, arr, onChange) {
    $$("input[type=range]", root).forEach(function (r) {
      function set() { var i = +r.dataset.i; arr[i] = +r.value; var row = r.closest(".slider-row"); row.classList.remove("un"); row.querySelector(".val").textContent = C.scale[arr[i]]; onChange(); save(); }
      r.addEventListener("input", set); r.addEventListener("change", set);
    });
  }
  function allSet(a) { return a.every(function (v) { return v >= 0; }); }

  /* ---------- Reflection box ---------- */
  var PROMPTS = {
    s1: "Think of a problem in your area that keeps coming back. What have you really been doing about it: firefighting or fixing? What will you do differently?",
    s2: "When you last introduced a change, did you explain why and involve the team, or did you just tell them? What would you do differently next time?",
    s3: "Which quick fixes or workarounds are hiding problems in your area right now? Pick one. What will you do about it?"
  };
  function reflBox(id) {
    return '<div class="refl' + (S.rf[id].trim().length >= 15 ? " ok" : "") + '" id="rfw"><h3><span class="q">?</span>What would YOU actually do? Be honest.</h3><p class="hint" style="margin:0 0 10px">' + esc(PROMPTS[id]) +
      ' This is for you. It goes into your commitments at the end.</p><textarea id="rf" maxlength="280" placeholder="Write a few honest lines…">' + esc(S.rf[id]) + '</textarea><div class="cc" id="rfc">' + S.rf[id].length + "/280</div></div>";
  }
  function bindRefl(id, isDone) {
    var t = $("#rf"); if (!t) return;
    t.addEventListener("input", function () {
      S.rf[id] = t.value; $("#rfc").textContent = t.value.length + "/280";
      var ok = t.value.trim().length >= 15; $("#rfw").classList.toggle("ok", ok);
      if (ok && isDone()) complete(id); else if (!ok) uncomplete(id); save();
    });
  }

  /* ---------- Branching scenario engine ---------- */
  function scenario(el, id) {
    var D = C.scenarios[id], cls = ["wrong", "ok", "right"];
    el.innerHTML = '<p class="kicker">' + kick(id) + '</p><div class="sc-head"><div class="t"><span class="scn-tag">' + D.tag + "</span><h2 style=\"margin-top:10px\">" + D.title + "</h2><p>" + esc(D.intro) + '</p></div><div class="im" style="background-image:url(assets/img/' + D.img + ')"></div></div><div id="tl"></div><div id="after"></div>';
    function walk() {
      var node = D.nodes[D.start], path = S.p[id], html = "", pts = 0, steps = 0, ended = false, key = D.start;
      for (var i = 0; i < path.length; i++) {
        var k = +path.charAt(i), op = node.o[k]; pts += op.r; steps++;
        html += '<div class="node"><div class="nq">' + esc(node.q) + "</div>" + node.o.map(function (o, j) { return '<button type="button" class="opt ' + (j === k ? cls[o.r] : "dim") + '" disabled><span class="l">' + "ABC".charAt(j) + "</span>" + esc(o.t) + "</button>"; }).join("") + '<div class="cons r' + op.r + '">' + esc(op.fb) + "</div></div>";
        if (op.n) { key = op.n; node = D.nodes[key]; } else { ended = true; break; }
      }
      if (!ended) html += '<div class="node"><div class="nq">' + esc(node.q) + "</div>" + node.o.map(function (o, j) { return '<button type="button" class="opt" data-k="' + j + '"><span class="l">' + "ABC".charAt(j) + "</span>" + esc(o.t) + "</button>"; }).join("") + "</div>";
      $("#tl").innerHTML = html;
      $$("#tl .opt[data-k]").forEach(function (b) { b.onclick = function () { S.p[id] += b.dataset.k; save(); walk(); var n = $$("#tl .node"); n[n.length - 1].scrollIntoView({ behavior: "smooth", block: "center" }); }; });
      if (ended) {
        var max = steps * 2, msg = pts === max ? ["Strong leadership", "You went for the cause, not the symptom, and took people with you."] : pts >= max / 2 ? ["You got there", "Some of those choices cost time, trust or money. Notice which ones."] : ["A learning moment", "This is how recurring problems survive. Try another path and see the difference."];
        $("#after").innerHTML = '<div class="outcome"><div class="pts">' + pts + "<small>/" + max + '</small></div><div style="flex:1;min-width:220px"><h3>' + msg[0] + "</h3><p>" + msg[1] + '</p></div><button type="button" class="btn btn-ghost" id="replay" style="color:#fff;border-color:#666">Try a different path</button></div>' + (EXTRA[id] ? EXTRA[id]() : "") + reflBox(id);
        $("#replay").onclick = function () { S.p[id] = ""; save(); walk(); };
        bindRefl(id, function () { return true; });
        if (S.rf[id].trim().length >= 15) complete(id);
      } else $("#after").innerHTML = "";
    }
    walk();
  }
  var EXTRA = {
    s1: function () { return '<div class="panel" style="margin-top:16px"><h3>Why repeat problems survive</h3><p style="margin:0">Adjusting, re-sorting and inspecting feel like progress, and they keep the customer happy today. But each repeat costs time, material and trust, and teaches the team that this is normal. As a manager, a problem that comes back is your signal to <b>stop, go and see, and find the cause</b>.</p></div>'; },
    s2: function () { return '<div class="panel" style="margin-top:16px"><h3>Leading change that sticks</h3><p class="hint" style="margin:0">Resistance is rarely about the change itself. It\'s usually about not knowing why, not being asked, or past changes that faded away.</p><div class="chg">' + C.change.map(function (c, i) { return "<div><b>" + (i + 1) + ". " + esc(c[0]) + "</b>" + esc(c[1]) + "</div>"; }).join("") + "</div></div>"; },
    s3: function () { return '<div class="panel" style="margin-top:16px"><h3>Workarounds are clues</h3><p style="margin:0">Every workaround is someone quietly absorbing a problem. Thank them, then make it safe to raise these things so you can fix the cause. The question to ask your team is: <b>"What do you have to work around to get the job done?"</b></p></div>'; }
  };

  /* ---------- Screens ---------- */
  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="hero"><div class="hero-copy"><p class="kicker">Management &amp; Leadership pathway · Module 6</p><h1 class="display">Continuous Improvement</h1>' +
        '<p class="lead">Stop fixing the same problem twice. Find the real cause, remove waste, and lead change that sticks, on the factory floor and in the office.</p>' +
        '<div class="chips-row"><span class="tag">About 20–25 minutes</span><span class="tag">3 real scenarios</span><span class="tag">3 games</span><span class="tag">10-question quiz</span><span class="tag">My commitments</span></div></div><div class="hero-img"></div></div>' +
        '<div class="panel"><h3>This is a first step, not a tick-box</h3><p>The aim isn\'t to pass a quiz. It\'s to change what you do on Monday morning. You\'ll be asked to be honest with yourself throughout, and you\'ll leave with commitments to take to your next one-to-one with your manager.</p>' +
        '<label for="mp" style="font-weight:800;display:block;margin:14px 0 6px">Before you start: what\'s one problem in your area that keeps coming back?</label><input class="mp-in" id="mp" maxlength="100" placeholder="e.g. the same reject on one part, late paperwork, missing tools" value="' + esc(S.mp) + '"><p class="hint" style="margin:6px 0 0">Optional, but keep it in mind. You\'ll come back to it at the end.</p></div>' +
        '<div class="panel" style="margin-top:16px"><h3>What you\'ll do</h3><div class="grid3" style="margin-top:10px"><div><b>1. Face it</b><p class="hint">Rate yourself honestly, then learn why problems come back and the difference between firefighting and fixing.</p></div><div><b>2. Practise</b><p class="hint">Crack a case with the 5 Whys, build a fishbone, hunt for the 8 wastes, and lead three real G&amp;O situations.</p></div><div><b>3. Commit</b><p class="hint">Pass a 10-question quiz (100% to pass, retries allowed), re-rate yourself and set Start, Stop and Keep actions with dates.</p></div></div></div>';
      $("#mp").addEventListener("input", function (e) { S.mp = e.target.value; save(); });
      complete("welcome");
    },
    rate: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("rate") + '</p><h2>An honest start</h2><p class="lead">How often do you <b>really</b> do these things? Not what you\'d like to do, what you actually do on a busy day. It isn\'t scored. You\'ll compare it with yourself at the end.</p><div class="panel" id="rt">' + ratingRows(S.r0) + "</div>";
      bindRating($("#rt"), S.r0, function () { if (allSet(S.r0)) complete("rate"); });
      if (allSet(S.r0)) complete("rate");
    },
    why: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("why") + '</p><h2>Why problems keep coming back</h2><p class="lead">Most recurring problems aren\'t a mystery. They come back because we deal with what we can see, not what\'s causing it.</p>' +
        '<div class="berg"><svg viewBox="0 0 320 260" role="img" aria-label="Iceberg: the symptom is above the water, the causes are below"><rect width="320" height="260" rx="14" fill="#1D1D1B"/><rect y="92" width="320" height="168" fill="#2c3440"/><path d="M120 92 L160 34 L196 92 Z" fill="#fff"/><path d="M120 92 L196 92 L250 200 L210 246 L110 246 L66 190 Z" fill="#8a96a6" opacity=".8"/><line x1="0" y1="92" x2="320" y2="92" stroke="#C60231" stroke-width="3"/><text x="160" y="24" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">What you see: springs over length</text><text x="160" y="140" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="700">Worn tooling</text><text x="160" y="170" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="700">No change interval</text><text x="160" y="200" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="700">No owner, no standard</text><text x="160" y="236" text-anchor="middle" fill="#f3b3c0" font-size="11" font-weight="800" letter-spacing="1.5">ROOT CAUSES</text></svg>' +
        '<div class="ladder"><div class="rung"><b>Contain</b><span>Protect the customer now: stop, sort, check. Necessary, but temporary.</span></div><div class="rung"><b>Correct</b><span>Put this occurrence right: rework, adjust, replace.</span></div><div class="rung top"><b>Prevent</b><span>Find and remove the root cause, update the standard and check it holds. This is the part that gets skipped.</span></div><p class="hint" style="margin:4px 0 0"><b>Go and see.</b> The facts are where the work happens: at the machine, the bench or the desk, with the people who do it.</p></div></div>' +
        '<h3 style="margin:22px 0 10px">Your problem-solving toolkit</h3><div class="tools4"><div class="icard"><h3>5 Whys</h3><p class="hint" style="margin:0">Ask why, with evidence, until you reach a cause in the process you can change.</p></div><div class="icard"><h3>Fishbone</h3><p class="hint" style="margin:0">Map possible causes into categories so the team thinks wide before narrowing down.</p></div><div class="icard"><h3>Pareto</h3><p class="hint" style="margin:0">Count problems by type. A few causes usually drive most of the pain, so start there.</p></div><div class="icard"><h3>Plan, Do, Check, Act</h3><p class="hint" style="margin:0">Plan the fix, try it, check the data, then make it the standard (or try again).</p></div></div><div id="sg" style="margin-top:24px"></div>';
      bucketGame($("#sg"), C.sort, "why", "Containment buys you time. Use it to fix the cause.");
    },
    s1: function (el) { scenario(el, "s1"); },
    s2: function (el) { scenario(el, "s2"); },
    s3: function (el) { scenario(el, "s3"); },
    whys: function (el) { whysGame(el); },
    fish: function (el) { fishGame(el); },
    lean: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("lean") + '</p><h2>Lean thinking and 6S</h2><p class="lead">Lean means delivering what the customer values, with as little waste as possible. Its five principles:</p><div class="flow5">' +
        C.lean.principles.map(function (p) { return "<div><b>" + p[0] + "</b><span>" + esc(p[1]) + "</span></div>"; }).join("") + '</div><h3>The 8 wastes (remember TIMWOODS)</h3><p class="hint">Learn these. You\'ll need them in the Waste Hunt next.</p><div class="tim">' +
        C.wastes.map(function (w) { return "<div><b>" + w.k + "</b><strong>" + esc(w.n) + "</strong><span>" + esc(w.d) + "</span></div>"; }).join("") + '</div>' +
        photo("flowline.jpg", "6S is how a workplace shows what normal looks like", "<p>When everything has a home and the standard is visible, problems stand out straight away: a missing tool, a blocked walkway, a growing pile of work in progress. 6S isn't about being tidy. It's a foundation for safety, quality and flow.</p>") +
        '<h3>Open each of the 6S cards</h3><div class="counter" id="cnt"></div><div class="six">' + C.lean.sixS.map(function (s, i) { return '<button type="button" class="habit' + (S.six[i] ? " open" : "") + '" data-s="' + i + '"><span class="hn">S' + (i + 1) + '</span><span class="ht">' + s[0] + '</span><span class="hb">' + esc(s[1]) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + "</div>";
      function cnt() { var n = 0; for (var i = 0; i < 6; i++) if (S.six[i]) n++; $("#cnt").innerHTML = C.lean.sixS.map(function (x, i) { return '<span class="dot' + (S.six[i] ? " on" : "") + '"></span>'; }).join("") + " " + n + " of 6"; if (n === 6) complete("lean"); }
      $$("[data-s]", el).forEach(function (b) { b.onclick = function () { S.six[+b.dataset.s] = true; b.classList.add("open"); cnt(); save(); }; });
      cnt();
    },
    hunt: function (el) { huntGame(el); },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done.</p><button class="btn btn-ghost" id="qre">Practise again</button></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); };
        return;
      }
      if (!Q) startQuiz();
      drawQuiz(el);
    },
    commit: function (el) { commitPage(el); }
  };

  function bucketGame(el, D, id, endMsg) {
    var B = D.buckets, total = D.items.length, n = 0, first = 0, tried = {};
    el.innerHTML = "<h2>" + D.title + "</h2><p class=\"lead\">" + D.intro + '</p><div class="score-strip"><div class="meter"><i id="mt"></i></div><div class="stars" id="st"></div></div><div class="dd-wrap" id="dd">' +
      '<div class="pool" id="pool">' + shuffle(D.items.map(function (it, i) { return { it: it, i: i }; })).map(function (o) { return chipHtml(o.it.t, o.i); }).join("") + "</div>" +
      '<div class="buckets">' + B.map(function (b) { return '<div class="bucket ' + b.cls + '" data-drop="' + b.id + '" tabindex="0"><h3>' + b.name + '</h3><div class="sub">' + b.sub + '</div><div class="drop"></div></div>'; }).join("") + '</div></div><div class="fb" id="fb">Drag a card into a box, or tap a card then tap a box.</div>';
    function upd() { $("#mt").style.width = n / total * 100 + "%"; $("#st").innerHTML = stars(first, total); }
    dragSetup($("#dd"), function (chip, box) {
      var it = D.items[+chip.dataset.k], fb = $("#fb");
      if (it.k === box.dataset.drop) {
        box.querySelector(".drop").appendChild(chip); chip.classList.add("placed", "good"); chip.removeAttribute("tabindex");
        n++; if (!tried[chip.dataset.k]) first++; fb.className = "fb good"; fb.textContent = it.w; upd();
        if (n === total) { fb.textContent = "All sorted! " + first + " of " + total + " first time. " + endMsg; confetti(40); complete(id); }
      } else { tried[chip.dataset.k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "Not quite. Have another think and try the other box."; }
    });
    upd();
  }

  /* ---------- Game: 5 Whys Detective ---------- */
  function whysGame(el) {
    var D = C.whys, L = D.levels.concat([D.counter]), W = { lvl: 0, sc: 0, wr: 0, t: 30, chain: [], busy: false };
    el.innerHTML = '<p class="kicker">' + kick("whys") + '</p><h2>5 Whys Detective</h2><p class="lead">A fault keeps coming back. Your job: follow the evidence, not your hunch, and dig down to a root cause you can fix. Watch out for the traps: <span class="trap">Blame</span><span class="trap">Guessing</span><span class="trap">Jumping to a solution</span><span class="trap">Excuse</span></p>' +
      '<div class="case"><div class="board" id="board"></div><div><div class="hud"><span>Score <b id="hsc">0</b></span><span>Why <b id="hlv">1</b> of 5</span><span>Time <b id="htm">0:30</b></span></div><div class="tbar" id="tb"><i id="tbi" style="width:100%"></i></div><div class="panel" id="wq"></div></div></div>';
    function board() {
      $("#board").innerHTML = '<h3>Case board</h3><div class="pin prob"><small>The problem</small>' + esc(D.problem) + "</div>" + W.chain.map(function (c, i) { return '<div class="pin' + (i === 4 ? " root" : "") + '"><small>' + (i === 4 ? "Root cause" : "Why " + (i + 1)) + "</small>" + esc(c) + "</div>"; }).join("") + (W.chain.length < 5 ? '<div class="pin" style="opacity:.35;background:#fff"><small>Why ' + (W.chain.length + 1) + "</small>?</div>" : "");
      $("#hsc").textContent = W.sc; $("#hlv").textContent = Math.min(W.lvl + 1, 5);
    }
    function intro() {
      board();
      $("#wq").innerHTML = '<h3>Ready, detective?</h3><p>You get 30 seconds per question for a speed bonus. Check the evidence before you answer: wrong turns cost points. There\'s no time limit on getting it right.</p><button class="btn btn-primary" id="wgo">Start the investigation</button>';
      $("#wgo").onclick = function () { level(); };
    }
    function level() {
      stopTick(); var q = L[W.lvl], isC = W.lvl === 5; W.t = 30; W.wr = 0; W.busy = false; board();
      $("#hlv").textContent = isC ? "✓" : W.lvl + 1;
      $("#wq").innerHTML = '<div class="q-count">' + (isC ? "Countermeasure" : "Why " + (W.lvl + 1)) + '</div><div class="q-text">' + esc(q.q) + "</div>" + (q.clue ? '<button type="button" class="btn btn-dark" id="clb" style="margin-bottom:12px">&#128269; Examine the evidence</button><div id="clw"></div>' : "") +
        '<div class="opts">' + shuffle(q.o.map(function (o, k) { return k; })).map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + "ABC".charAt(j) + "</span>" + esc(q.o[k].t) + "</button>"; }).join("") + '</div><div id="wfb"></div>';
      if (q.clue) $("#clb").onclick = function () { $("#clw").innerHTML = '<div class="clue"><b>Evidence:</b> ' + esc(q.clue) + "</div>"; $("#clb").remove(); };
      tick = setInterval(function () {
        W.t = Math.max(0, W.t - 0.25); $("#tbi").style.width = W.t / 30 * 100 + "%"; $("#tb").classList.toggle("low", W.t < 10); $("#htm").textContent = mmss(W.t);
        if (W.t <= 0) { stopTick(); if (!W.busy) $("#wfb").innerHTML = '<div class="explain ok">Time\'s up for the bonus. Take your time and get it right.</div>'; }
      }, 250);
      $$("#wq .opt").forEach(function (b) {
        b.onclick = function () {
          if (W.busy) return; var o = q.o[+b.dataset.k];
          if (o.ok) {
            W.busy = true; stopTick(); var pts = Math.max(0, 10 - 4 * W.wr) + Math.ceil(W.t / 3); W.sc += pts;
            b.classList.add("right"); $$("#wq .opt").forEach(function (x) { x.disabled = true; });
            $("#wfb").innerHTML = '<div class="explain good">+' + pts + " · " + esc(o.fb) + "</div>";
            if (!isC) W.chain.push(o.t); board();
            setTimeout(function () { W.lvl++; if (W.lvl < L.length) level(); else end(); }, 1600);
          } else {
            W.wr++; b.classList.add("wrong"); b.disabled = true;
            $("#wfb").innerHTML = '<div class="explain bad">' + (o.trap ? '<span class="trap">' + esc(o.trap) + "</span>" : "") + esc(o.fb) + "</div>";
          }
        };
      });
    }
    function end() {
      stopTick(); var st = W.sc >= 100 ? 5 : W.sc >= 85 ? 4 : W.sc >= 70 ? 3 : W.sc >= 50 ? 2 : 1; if (W.sc > S.g.w) S.g.w = W.sc;
      $("#wq").innerHTML = '<div class="q-count">Case closed</div><div class="bigscore" style="color:var(--ink)">' + W.sc + '<small style="color:var(--red)"> pts</small></div><div class="stars" style="font-size:26px">' + stars(st, 5) + '</div><p style="margin-top:10px">Look at the board: the chain runs from a symptom (springs over length) to a gap in the <b>system</b>: no owner and no standard. Not one link is "someone wasn\'t careful". That\'s what a good root cause looks like.</p><p class="hint">Best score: ' + S.g.w + ' pts</p><button class="btn btn-ghost" id="wre">Play again</button>';
      $("#wre").onclick = function () { whysGame(el); };
      confetti(60); complete("whys");
    }
    intro();
  }

  /* ---------- Game: Fishbone ---------- */
  function fishGame(el) {
    var D = C.fish, total = D.items.length, n = 0, first = 0, tried = {}, t0 = null, secs = 0;
    function bone(b, row) { return '<div class="bone ' + row + '" data-drop="' + b.id + '" tabindex="0"><h3>' + b.n + '<span data-c="' + b.id + '">0/2</span></h3><div class="drop"></div></div>'; }
    el.innerHTML = '<p class="kicker">' + kick("fish") + '</p><h2>Fishbone: think wide before you narrow down</h2><p class="lead">A team investigating the free-length rejects came up with 12 possible causes. Put each one on the right bone. Each bone takes two. Thinking in categories stops you jumping to the first idea.</p>' +
      '<div class="hud"><span>Placed <b id="fn">0</b>/12</span><span>First time <b id="ff">0</b></span><span>Time <b id="ft">0:00</b></span></div><div class="dd-wrap" id="fd"><div class="pool" id="pool">' +
      shuffle(D.items.map(function (it, i) { return i; })).map(function (i) { return chipHtml(D.items[i].t, i); }).join("") + '</div><div class="fish">' +
      D.bones.slice(0, 3).map(function (b) { return bone(b, "r1"); }).join("") + '<div class="spine"></div><div class="fhead">' + esc(D.head) + "</div>" + D.bones.slice(3).map(function (b) { return bone(b, "r3"); }).join("") + '</div></div><div class="fb" id="fb">Drag a cause onto a bone, or tap a cause then tap a bone. The timer starts with your first move.</div>';
    function upd() { $("#fn").textContent = n; $("#ff").textContent = first; D.bones.forEach(function (b) { var c = $$('.bone[data-drop="' + b.id + '"] .chip').length; $('[data-c="' + b.id + '"]').textContent = c + "/2"; $('.bone[data-drop="' + b.id + '"]').classList.toggle("full", c === 2); }); }
    function startT() { if (t0) return; t0 = Date.now(); tick = setInterval(function () { secs = (Date.now() - t0) / 1000; $("#ft").textContent = mmss(secs); }, 500); }
    $("#fd").addEventListener("pointerdown", startT);
    $("#fd").addEventListener("keydown", startT);
    dragSetup($("#fd"), function (chip, box) {
      startT(); var it = D.items[+chip.dataset.k], fb = $("#fb");
      if (!box.classList.contains("bone")) return;
      if (it.k === box.dataset.drop) {
        box.querySelector(".drop").appendChild(chip); chip.classList.add("placed", "good"); chip.removeAttribute("tabindex");
        n++; if (!tried[chip.dataset.k]) first++; fb.className = "fb good"; fb.textContent = "Yes, that's a " + box.querySelector("h3").firstChild.textContent.toLowerCase() + " cause."; upd();
        if (n === total) {
          stopTick(); if (first > S.g.f) S.g.f = first;
          fb.innerHTML = "<b>Fishbone complete in " + mmss(secs) + ", " + first + " of 12 first time " + stars(Math.round(first / 12 * 5), 5) + "</b><br>Notice how many possible causes there were. Only some are real: next, the team checks each one against the evidence. The point is to look wide first, so you don't fix the wrong thing.";
          confetti(50); complete("fish");
        }
      } else { tried[chip.dataset.k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "Not that bone. Ask yourself: is this about people, the machine, the method, the material, how we measure, or the surroundings?"; }
    });
    upd();
  }

  /* ---------- Game: Waste Hunt ---------- */
  function person(x, y, c) { return '<g transform="translate(' + x + "," + y + ')"><circle cx="0" cy="-44" r="11" fill="#E8C4A8"/><rect x="-14" y="-32" width="28" height="34" rx="9" fill="' + (c || "#1D1D1B") + '"/><rect x="-11" y="0" width="9" height="22" rx="3" fill="#3C3C3C"/><rect x="2" y="0" width="9" height="22" rx="3" fill="#3C3C3C"/><rect x="-6" y="-26" width="12" height="4" rx="2" fill="#C60231"/></g>'; }
  function machine(x, y, w, h, lbl) { return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#5b6470"/><rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="' + (w - 16) + '" height="' + (h * 0.45) + '" rx="4" fill="#cfd6dd"/><rect x="' + x + '" y="' + (y + h - 10) + '" width="' + w + '" height="10" rx="4" fill="#C60231"/>' + (lbl ? '<text x="' + (x + w / 2) + '" y="' + (y + h * 0.33 + 10) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#1D1D1B">' + lbl + "</text>" : "") + "</g>"; }
  function crate(x, y) { return '<g><rect x="' + x + '" y="' + y + '" width="46" height="30" rx="3" fill="#b88a4a" stroke="#8a6230" stroke-width="2"/><text x="' + (x + 23) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="10" font-weight="800" fill="#4a3210">WIP</text></g>'; }
  function sceneSvg() {
    var s = '<svg class="scene" id="scene" viewBox="0 0 1000 560" role="img" aria-label="A factory floor scene with 8 wastes to find"><rect width="1000" height="560" fill="#e6e7e3"/>' +
      '<rect x="0" y="150" width="1000" height="30" fill="#3fa34d" opacity=".55"/><rect x="0" y="180" width="1000" height="200" fill="#3d7fc1" opacity=".18"/>' +
      '<rect x="0" y="0" width="1000" height="40" fill="#1D1D1B"/><text x="20" y="26" fill="#fff" font-size="15" font-weight="800">G&amp;O SPRINGS · PRODUCTION HALL</text><text x="980" y="26" fill="#f3b3c0" font-size="12" font-weight="700" text-anchor="end">Find the 8 wastes</text>' +
      '<rect x="14" y="60" width="110" height="44" rx="6" fill="#1D1D1B"/><text x="69" y="87" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Coiling</text><rect x="876" y="60" width="110" height="44" rx="6" fill="#1D1D1B"/><text x="931" y="87" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Grinding</text>' +
      '<path d="M128 82 C 300 140, 700 30, 870 82" fill="none" stroke="#C60231" stroke-width="4" stroke-dasharray="12 8"/><polygon points="870,82 852,72 856,92" fill="#C60231"/>' +
      '<g transform="translate(470,70)"><rect x="0" y="12" width="56" height="26" rx="5" fill="#f2b705"/><rect x="40" y="0" width="16" height="16" rx="3" fill="#f2b705"/><rect x="-26" y="2" width="6" height="40" fill="#555"/><rect x="-34" y="18" width="30" height="16" fill="#b88a4a"/><circle cx="12" cy="42" r="7" fill="#333"/><circle cx="46" cy="42" r="7" fill="#333"/></g>' +
      machine(60, 190, 120, 110, "Press 2") + '<g transform="translate(205,200)"><rect x="0" y="0" width="12" height="40" rx="3" fill="#333"/><circle cx="6" cy="8" r="5" fill="#C60231"/><circle cx="6" cy="20" r="5" fill="#777"/><circle cx="6" cy="32" r="5" fill="#777"/></g>' + person(200, 312) +
      '<g transform="translate(232,236)"><circle r="20" fill="#fff" stroke="#1D1D1B" stroke-width="3"/><line x1="0" y1="0" x2="0" y2="-12" stroke="#1D1D1B" stroke-width="3"/><line x1="0" y1="0" x2="9" y2="4" stroke="#C60231" stroke-width="3"/></g>' +
      crate(270, 330) + crate(318, 330) + crate(270, 300) + crate(318, 300) + crate(294, 270) + crate(294, 240) + crate(342, 270) +
      machine(420, 196, 130, 110, "Coiler 4") + person(580, 300, "#1D1D1B") + machine(640, 196, 130, 110, "Coiler 5") +
      '<g><rect x="925" y="250" width="60" height="100" rx="6" fill="#C60231"/><rect x="933" y="260" width="44" height="80" rx="3" fill="#9E0227"/><text x="955" y="245" text-anchor="middle" font-size="11" font-weight="800" fill="#1D1D1B">TOOLS</text></g>' +
      '<path d="M840 356 C 870 380, 900 380, 922 330" fill="none" stroke="#1D1D1B" stroke-width="3" stroke-dasharray="4 8"/>' + person(828, 350, "#3C3C3C") +
      '<g transform="translate(590,400)"><path d="M0 0 L100 0 L92 60 L8 60 Z" fill="#636363"/>' + [10, 28, 46, 64, 82].map(function (x) { return '<path d="M' + x + ' 2 q4 -14 8 0 q4 -14 8 0" stroke="#B2B2B2" stroke-width="3" fill="none"/>'; }).join("") + '<path d="M6 -6 q4 -14 8 0 q4 -14 8 0 M70 -10 q4 -14 8 0 q4 -14 8 0" stroke="#B2B2B2" stroke-width="3" fill="none"/><rect x="-4" y="66" width="108" height="30" rx="4" fill="#fff" stroke="#1D1D1B"/><text x="50" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1D1D1B">ORDER 2,000</text><text x="50" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#C60231">MADE 5,000</text></g>' +
      '<g transform="translate(400,440)"><rect x="0" y="20" width="140" height="14" rx="3" fill="#8a96a6"/><rect x="10" y="34" width="8" height="40" fill="#5b6470"/><rect x="122" y="34" width="8" height="40" fill="#5b6470"/><text x="70" y="12" text-anchor="middle" font-size="12" font-weight="800" fill="#1D1D1B">INSPECTION</text><text x="70" y="62" text-anchor="middle" font-size="22" font-weight="800" fill="#1B6B45">&#10003;&#10003;&#10003;</text></g>' + person(560, 520, "#3C3C3C") +
      '<g transform="translate(750,430)"><path d="M0 0 L80 0 L72 70 L8 70 Z" fill="#C60231"/><text x="40" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">REJECT</text><path d="M10 -4 q4 -14 8 0 q4 -14 8 0 M44 -6 q4 -14 8 0 q4 -14 8 0" stroke="#B2B2B2" stroke-width="3" fill="none"/></g>' +
      '<g transform="translate(40,400)"><rect x="0" y="0" width="150" height="100" rx="6" fill="#fff" stroke="#1D1D1B" stroke-width="3"/><text x="75" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#1D1D1B">IDEAS BOARD</text>' + [[10, 28], [56, 26], [102, 30], [14, 62], [60, 60], [104, 64]].map(function (p, i) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="36" height="28" fill="' + (i % 2 ? "#ffe680" : "#ffd0da") + '" transform="rotate(' + (i % 3 - 1) * 4 + " " + (p[0] + 18) + " " + (p[1] + 14) + ')"/>'; }).join("") + '<text x="75" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#636363">Last reply: March</text></g>' +
      '<g transform="translate(400,40)"></g>';
    C.hunt.forEach(function (h, i) {
      s += '<g class="hs" data-h="' + i + '" tabindex="0" role="button" aria-label="Possible waste ' + (i + 1) + '"><circle class="hit" cx="' + h.x + '" cy="' + h.y + '" r="66"/><g class="tagf"><rect x="' + (h.x - 70) + '" y="' + (h.y - 82) + '" width="140" height="24" rx="12" fill="#1B6B45"/><text x="' + h.x + '" y="' + (h.y - 65) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">' + esc(C.wastes[h.w].n) + "</text></g></g>";
    });
    return s + "</svg>";
  }
  function huntGame(el) {
    var T = 150, H = { found: {}, n: 0, sc: 0, t: T, on: false, cur: -1, over: false };
    el.innerHTML = '<p class="kicker">' + kick("hunt") + '</p><h2>Waste Hunt</h2><p class="lead">Walk the floor. There are 8 wastes hidden in this production hall, one of each type. Tap anything that looks wasteful, then name the waste. Faster finds score more.</p>' +
      '<div class="hud"><span>Found <b id="hn">0</b>/8</span><span>Score <b id="hsc">0</b></span><span>Time <b id="htm">' + mmss(T) + '</b></span></div><div class="tbar" id="tb"><i id="tbi" style="width:100%"></i></div>' +
      '<div class="scene-wrap" id="sw">' + sceneSvg() + '<div id="ov" style="position:absolute;inset:0;background:rgba(29,29,27,.72);display:grid;place-items:center"><div style="text-align:center;color:#fff;padding:20px"><h3 style="color:#fff;font-size:22px">Ready to walk the floor?</h3><p style="color:#ddd">150 seconds. 8 wastes. Go and see.</p><button class="btn btn-primary" id="hgo">Start the hunt</button></div></div></div><div class="hq" id="hq"></div>';
    function hud() { $("#hn").textContent = H.n; $("#hsc").textContent = H.sc; }
    $("#hgo").onclick = function () {
      $("#ov").remove(); H.on = true; var t0 = Date.now();
      tick = setInterval(function () {
        H.t = Math.max(0, T - (Date.now() - t0) / 1000); $("#htm").textContent = mmss(H.t); $("#tbi").style.width = H.t / T * 100 + "%"; $("#tb").classList.toggle("low", H.t < 40);
        if (H.t <= 0) { stopTick(); H.over = true; $$(".hs").forEach(function (g) { if (!H.found[g.dataset.h]) g.classList.add("reveal"); }); if (H.cur < 0) $("#hq").innerHTML = '<div class="explain ok">Time\'s up! The remaining wastes are flashing. Find and name them to finish (no points now).</div>'; }
      }, 250);
    };
    function ask(i) {
      if (!H.on || H.found[i]) return; H.cur = i; var h = C.hunt[i];
      var opts = shuffle([h.w].concat(shuffle(C.wastes.map(function (w, k) { return k; }).filter(function (k) { return k !== h.w; })).slice(0, 2)));
      $("#hq").innerHTML = '<div class="panel"><div class="q-count">You spotted something</div><div class="q-text" style="font-size:18px">' + esc(h.d) + '</div><p class="hint">Which waste is it?</p><div class="opts">' + opts.map(function (k, j) { return '<button type="button" class="opt" data-w="' + k + '"><span class="l">' + C.wastes[k].k + "</span>" + esc(C.wastes[k].n) + "</button>"; }).join("") + '</div><div id="hfb"></div></div>';
      $$("#hq .opt").forEach(function (b) {
        b.onclick = function () {
          if (+b.dataset.w === h.w) {
            var pts = H.over ? 0 : 10 + Math.ceil(H.t / 15); H.sc += pts; H.found[i] = true; H.n++; H.cur = -1;
            $('.hs[data-h="' + i + '"]').classList.remove("reveal"); $('.hs[data-h="' + i + '"]').classList.add("found"); hud();
            var r = $("#sw").getBoundingClientRect(), p = document.createElement("div"); p.className = "popscore"; p.textContent = "+" + pts; p.style.left = h.x / 1000 * r.width + "px"; p.style.top = h.y / 560 * r.height + "px"; $("#sw").appendChild(p); setTimeout(function () { p.remove(); }, 1100);
            $("#hq").innerHTML = '<div class="explain good">' + esc(C.wastes[h.w].n) + ": " + esc(C.wastes[h.w].d) + (H.n < 8 ? " Keep looking." : "") + "</div>";
            if (H.n === 8) finish();
          } else { b.classList.add("wrong"); b.disabled = true; H.sc = Math.max(0, H.sc - 2); hud(); $("#hfb").innerHTML = '<div class="explain bad" style="margin-top:10px">Not quite (−2). Look at the definitions: which one fits?</div>'; }
        };
      });
    }
    $$(".hs").forEach(function (g) { g.addEventListener("click", function (e) { e.stopPropagation(); ask(+g.dataset.h); }); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ask(+g.dataset.h); } }); });
    $("#scene").addEventListener("click", function (e) {
      if (!H.on) return; var r = $("#sw").getBoundingClientRect(), m = document.createElement("div"); m.className = "miss"; m.textContent = "Nothing wasteful here"; m.style.left = (e.clientX - r.left - 60) + "px"; m.style.top = (e.clientY - r.top - 10) + "px"; $("#sw").appendChild(m); setTimeout(function () { m.remove(); }, 1000);
    });
    function finish() {
      stopTick(); if (H.sc > S.g.h) S.g.h = H.sc; var st = H.sc >= 140 ? 5 : H.sc >= 120 ? 4 : H.sc >= 100 ? 3 : H.sc >= 70 ? 2 : 1;
      $("#hq").innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">All 8 wastes found</p><div class="bigscore">' + H.sc + '<small> pts</small></div><div class="stars" style="color:#fff;font-size:24px">' + stars(st, 5) + '</div><p style="margin-top:10px">Now the real test: how many of these are in your area right now? Waste becomes invisible when you walk past it every day. Go and look with fresh eyes this week.</p><button class="btn btn-ghost" id="hre" style="color:#fff;border-color:#666">Play again</button></div>';
      $("#hre").onclick = function () { huntGame(el); };
      confetti(60); complete("hunt");
    }
  }

  /* ---------- Quiz (100% to pass, questions and options reshuffled each attempt) ---------- */
  function startQuiz() {
    Q = { i: 0, ans: [], right: 0, qo: shuffle(C.quiz.map(function (q, i) { return i; })), order: C.quiz.map(function (q) { return shuffle(q.o.map(function (t, k) { return k; })); }), fin: false, locked: false };
  }
  function drawQuiz(el) {
    var T = C.quiz.length;
    if (Q.fin) { return drawQuizEnd(el); }
    var qi = Q.qo[Q.i], q = C.quiz[qi], ord = Q.order[qi], L = "ABCD";
    el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><div class="qdots">' + C.quiz.map(function (x, i) { return '<i class="' + (i === Q.i ? "cur" : Q.ans[i] === true ? "ok" : Q.ans[i] === false ? "no" : "") + '"></i>'; }).join("") + "</div>" +
      '<div class="panel"><div class="q-count">Question ' + (Q.i + 1) + " of " + T + '</div><div class="q-text">' + esc(q.q) + '</div><div class="opts">' +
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
    if (!S.passed || pct === 100) G.setValue("cmi.core.score.raw", String(S.passed ? 100 : pct));
    if (pct === 100) { S.passed = true; G.setValue("cmi.core.lesson_status", "passed"); S.done.quiz = true; confetti(90); }
    else if (!S.passed) G.setValue("cmi.core.lesson_status", "incomplete");
    save(true); renderNav(); updateDock();
  }
  function drawQuizEnd(el) {
    var T = C.quiz.length, pct = Math.round(Q.right / T * 100), pass = pct === 100;
    var missed = Q.qo.map(function (qi, i) { var q = C.quiz[qi]; return Q.ans[i] ? "" : "<li><b>" + esc(q.q) + "</b><br>" + esc(q.o[q.c]) + "</li>"; }).join("");
    el.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">' + (pass ? "Passed" : "Nearly there") + '</p><div class="bigscore">' + pct + "<small>%</small></div><h2>" + (pass ? "Perfect score. You passed!" : Q.right + " of " + T + " correct. You need 100% to pass") + "</h2><p>" +
      (pass ? "Press Continue to write your commitments. That's where this module really counts." : "Have a look at the answers below and try again. The questions will be reshuffled. You can retry as many times as you like.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>');
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- My commitments ---------- */
  function commitOk() { return allSet(S.r1) && S.ssk.every(function (t) { return t.trim().length >= 5; }) && S.act.every(function (a) { return a[0].trim().length >= 5 && a[1]; }); }
  function cmpHtml() {
    if (!allSet(S.r1)) return '<p class="hint" style="margin:10px 0 0">Your before and after comparison appears here once you\'ve rated all 7.</p>';
    var d0 = 0, d1 = 0; S.r0.forEach(function (v) { d0 += Math.max(v, 0); }); S.r1.forEach(function (v) { d1 += v; });
    return '<div class="legend"><span><i style="background:#B2B2B2"></i>At the start</span><span><i style="background:#C60231"></i>Now</span></div>' + C.rate.map(function (t, i) { return '<div class="cmp"><span>' + esc(t) + '</span><div class="bars"><i class="b0" style="width:' + (Math.max(S.r0[i], 0) + 1) * 20 + '%"></i><i class="b1" style="width:' + (S.r1[i] + 1) * 20 + '%"></i></div></div>'; }).join("") +
      '<div class="reveal"><p>' + (d1 < d0 ? "Your score went down. That's common, and it's a good sign: you're seeing your habits more honestly. Pick the lowest one and act on it." : d1 === d0 ? "No change overall. Look at your lowest-rated statement. That's where your first action should go." : "You rate yourself higher now. Make sure that's what you'll do, not just what you know. Your actions below are how you prove it.") + "</p></div>";
  }
  function commitPage(el) {
    var td = new Date().toISOString().slice(0, 10), acts = C.sugg.act.slice(); if (S.mp.trim()) acts.unshift("Run a 5 Whys with the team on: " + S.mp.trim());
    function sg(list, tgt) { return '<div class="sugg">' + list.map(function (s) { return '<button type="button" data-t="' + tgt + '">' + esc(s) + "</button>"; }).join("") + "</div>"; }
    el.innerHTML = '<p class="kicker">' + kick("commit") + '</p><h2>My commitments</h2><p class="lead">This is where the module counts. Be specific, be honest and put dates on it.</p>' +
      '<div class="panel"><h3>1. Rate yourself again</h3><p class="hint">Same statements as at the start. Having been through the module, how often do you really do these?</p><div id="rt">' + ratingRows(S.r1) + '</div><div id="cmp">' + cmpHtml() + "</div></div>" +
      '<div class="panel"><h3>2. Start, Stop, Keep doing</h3><div class="ssk"><div class="st"><label for="k0">Start doing</label><textarea id="k0" data-k="0" maxlength="160">' + esc(S.ssk[0]) + "</textarea>" + sg(C.sugg.start, "k0") + '</div><div class="sp"><label for="k1">Stop doing</label><textarea id="k1" data-k="1" maxlength="160">' + esc(S.ssk[1]) + "</textarea>" + sg(C.sugg.stop, "k1") + '</div><div><label for="k2">Keep doing</label><textarea id="k2" data-k="2" maxlength="160">' + esc(S.ssk[2]) + "</textarea>" + sg(C.sugg.keep, "k2") + "</div></div></div>" +
      '<div class="panel"><h3>3. Three specific actions, with dates</h3><p class="hint">What will you actually do, and by when? Make it something someone could see you do.</p>' +
      [0, 1, 2].map(function (i) { return '<div class="act" id="aw' + i + '"><span class="tn">' + (i + 1) + '</span><input id="a' + i + '" data-a="' + i + '" maxlength="120" placeholder="I will…" value="' + esc(S.act[i][0]) + '" aria-label="Action ' + (i + 1) + '"><input type="date" id="d' + i + '" data-d="' + i + '" min="' + td + '" value="' + esc(S.act[i][1]) + '" aria-label="Date for action ' + (i + 1) + '"></div>'; }).join("") + sg(acts, "act") + "</div>" +
      '<div class="one2one"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="3.5"/><circle cx="17" cy="9" r="3"/><path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 20c0-2.6 1.3-4.6 3.5-4.6S21 17.4 21 20"/></svg><div><b>Take this to your next one-to-one with your manager.</b>Talk through your before and after ratings and agree how you\'ll check progress on your three actions.</div></div>' +
      '<div class="plan summ" id="summ"></div>';
    bindRating($("#rt"), S.r1, function () { $("#cmp").innerHTML = cmpHtml(); chk(); });
    $$("[data-k]", el).forEach(function (t) { if (t.tagName === "TEXTAREA") t.addEventListener("input", function () { S.ssk[+t.dataset.k] = t.value; chk(); save(); }); });
    $$("[data-a]", el).forEach(function (t) { t.addEventListener("input", function () { S.act[+t.dataset.a][0] = t.value; chk(); save(); }); });
    $$("[data-d]", el).forEach(function (t) { t.addEventListener("input", function () { S.act[+t.dataset.d][1] = t.value; chk(); save(); }); t.addEventListener("change", function () { S.act[+t.dataset.d][1] = t.value; chk(); save(); }); });
    $$(".sugg button", el).forEach(function (b) {
      b.onclick = function () {
        var tg = b.dataset.t, inp;
        if (tg === "act") { for (var i = 0; i < 3; i++) if (!S.act[i][0].trim()) { inp = $("#a" + i); break; } if (!inp) inp = $("#a2"); }
        else inp = $("#" + tg);
        inp.value = b.textContent; inp.dispatchEvent(new Event("input", { bubbles: true })); inp.focus();
      };
    });
    function chk() {
      [0, 1, 2].forEach(function (i) { $("#aw" + i).classList.toggle("ok", S.act[i][0].trim().length >= 5 && !!S.act[i][1]); });
      $("#summ").innerHTML = '<h3>My continuous improvement commitments' + (learnerName() ? " · " + esc(learnerName()) : "") + "</h3>" + (S.mp.trim() ? "<h4>My recurring problem</h4><p>" + esc(S.mp) + "</p>" : "") +
        "<h4>Start</h4><p>" + (esc(S.ssk[0]) || "…") + "</p><h4>Stop</h4><p>" + (esc(S.ssk[1]) || "…") + "</p><h4>Keep</h4><p>" + (esc(S.ssk[2]) || "…") + "</p><h4>My three actions</h4><ol>" +
        S.act.map(function (a, i) { return "<li><b>" + (i + 1) + "</b><span>" + (esc(a[0]) || "…") + (a[1] ? ' <span class="hint">by ' + fmtDate(a[1]) + "</span>" : "") + "</span></li>"; }).join("") + '</ol><div class="plan-actions"><button class="btn btn-primary" id="pPrint">Print / save as PDF</button><button class="btn btn-dark" id="pDown">Download as text file</button></div>' +
        (commitOk() ? "" : '<p class="hint" style="margin:10px 0 0">Complete all three parts above to finish the module.</p>');
      $("#pPrint").onclick = doPrint; $("#pDown").onclick = doDownload;
      if (commitOk()) { if (!S.done.commit) confetti(70); complete("commit"); } else uncomplete("commit");
      buildPrint();
    }
    chk();
  }
  function fmtDate(iso) { var p = String(iso).split("-"); if (p.length !== 3) return esc(iso); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }

  /* ---------- Print / download ---------- */
  function learnerName() {
    var n = G.getValue("cmi.core.student_name") || ""; if (n.indexOf(",") > -1) { var p = n.split(","); n = p[1].trim() + " " + p[0].trim(); } return n;
  }
  function today() { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function buildPrint() {
    var nm = learnerName();
    $("#printSheet").innerHTML = '<div class="ph"><img src="assets/logo.svg" alt="G&amp;O Springs"><div style="text-align:right;font-weight:700">Continuous Improvement<br><span style="font-weight:500;font-size:13px">Management &amp; Leadership pathway · ' + today() + '</span></div></div><h1>My continuous improvement commitments</h1>' +
      '<div class="row"><b>Name:</b> ' + (nm ? esc(nm) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + "</div>" + (S.mp.trim() ? '<div class="row"><b>A problem in my area that keeps coming back:</b> ' + esc(S.mp) + "</div>" : "") +
      "<h2>How often do I really…? (before → now, out of 5)</h2>" + C.rate.map(function (t, i) { return '<div class="row">' + esc(t) + " <b>" + (S.r0[i] + 1) + " → " + (S.r1[i] < 0 ? "–" : S.r1[i] + 1) + "</b></div>"; }).join("") +
      '<h2>Start, Stop, Keep doing</h2><div class="box"><b>Start:</b> ' + esc(S.ssk[0]) + '</div><div class="box"><b>Stop:</b> ' + esc(S.ssk[1]) + '</div><div class="box"><b>Keep:</b> ' + esc(S.ssk[2]) + "</div>" +
      "<h2>My three actions</h2>" + S.act.map(function (a, i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(a[0]) + (a[1] ? " · by " + fmtDate(a[1]) : "") + "</div>"; }).join("") +
      "<h2>My honest reflections</h2>" + ["s1", "s2", "s3"].map(function (k) { return S.rf[k].trim() ? '<div class="box"><b>' + esc(C.scenarios[k].title) + ":</b> " + esc(S.rf[k]) + "</div>" : ""; }).join("") +
      '<div class="row" style="margin-top:18px"><b>Bring this to your next one-to-one with your manager. Date of one-to-one:</b><div class="line"></div></div><div class="row"><b>Manager notes / how we\'ll check progress:</b><div class="line"></div><div class="line"></div><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function doDownload() {
    var nm = learnerName(), L = ["G&O Springs - Management & Leadership pathway", "Module 6: Continuous Improvement", "My continuous improvement commitments", (nm ? "Name: " + nm : "Name: ____________________"), "Date: " + today(), ""];
    if (S.mp.trim()) L.push("A problem in my area that keeps coming back: " + S.mp, "");
    L.push("How often do I really...? (before -> now, out of 5)"); C.rate.forEach(function (t, i) { L.push("- " + t + "  " + (S.r0[i] + 1) + " -> " + (S.r1[i] < 0 ? "-" : S.r1[i] + 1)); });
    L.push("", "START doing: " + S.ssk[0], "STOP doing: " + S.ssk[1], "KEEP doing: " + S.ssk[2], "", "My three actions:");
    S.act.forEach(function (a, i) { L.push((i + 1) + ". " + a[0] + (a[1] ? " (by " + fmtDate(a[1]) + ")" : "")); });
    L.push("", "My honest reflections:"); ["s1", "s2", "s3"].forEach(function (k) { if (S.rf[k].trim()) L.push("- " + C.scenarios[k].title + ": " + S.rf[k]); });
    L.push("", "Take this to your next one-to-one with your manager.", "One-to-one date: ____________________");
    var blob = new Blob([L.join("\n") + "\n"], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-CI-Commitments.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-CI-Commitments.txt"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function confetti(n) {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#fff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.border = "1px solid rgba(0,0,0,.15)"; b.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; b.style.animationDelay = Math.random() * .5 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { l.remove(); }, 4200);
  }


  /* ---------- Boot ---------- */
  function drawSection() { stopTick(); clearSel(); draw[SECS[S.sec].id]($("#stage")); updateDock(); }
  function init() {
    G.initialize();
    var raw = G.getValue("cmi.suspend_data"); if (raw) unpack(raw);
    if (S.passed) { S.done.quiz = true; }
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); });
    $("#btnBack").onclick = function () { go(S.sec - 1); };
    $("#btnNext").onclick = function () {
      if (SECS[S.sec].id === "commit") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result is saved. You can close this window."; $("#btnNext").disabled = true; return; }
      go(S.sec + 1);
    };
    window.addEventListener("beforeprint", buildPrint);
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { G.finish(); });
    if (SECS[S.sec].id === "commit" && !S.passed) S.sec = 10;
    renderNav(); drawSection(); renderNav();
    window.GO_STATE = S; // exposed for the test harness only
  }
  init();
})();
