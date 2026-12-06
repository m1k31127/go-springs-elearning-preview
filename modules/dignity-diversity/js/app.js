/* G&O Springs — Dignity & Diversity at Work player (all colleagues) */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "rate", l: "Honest self-rating" }, { id: "dignity", l: "Dignity at work" }, { id: "law", l: "The 9 characteristics" },
    { id: "match", l: "Game: Match it" }, { id: "types", l: "Types of discrimination" }, { id: "banter", l: "Game: Banter or bullying?" }, { id: "bias", l: "Unconscious bias" },
    { id: "scen", l: "Real situations" }, { id: "handle", l: "Handling it" }, { id: "quiz", l: "Quiz" }, { id: "after", l: "Before & after" }, { id: "commit", l: "My commitments" }
  ];
  var QI = 10;
  var S = { sec: 0, done: {}, r1: [0, 0, 0, 0, 0, 0], r2: [0, 0, 0, 0, 0, 0], dg: {}, ds: 0, lc: {}, mb: -1, ty: {}, tm: {}, bb: -1, hb: -1, ho: {}, hs: 0,
    sc: [[-1, -1], [-1, -1], [-1, -1]], rf: ["", "", ""], passed: false, attempts: 0, best: 0, ac: [["", ""], ["", ""], ["", ""]] };
  var Q = null, saveT = null, sel = null, TIMERS = [];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function every(a, f) { for (var i = 0; i < a.length; i++) if (!f(a[i], i)) return false; return true; }
  function allBits(o, n) { for (var i = 0; i < n; i++) if (!o[i]) return false; return true; }
  function clearTimers() { TIMERS.forEach(function (t) { clearInterval(t); clearTimeout(t); }); TIMERS = []; }

  /* ---------- SCORM persistence (cmi.suspend_data, keep under 4096 chars) ---------- */
  function bits(o, n) { var r = ""; for (var i = 0; i < n; i++) r += o[i] ? "1" : "0"; return r; }
  function unbits(str, o) { for (var i = 0; i < (str || "").length; i++) if (str.charAt(i) === "1") o[i] = true; }
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    return JSON.stringify({ s: S.sec, d: d, r1: S.r1.join(""), r2: S.r2.join(""), dg: bits(S.dg, 5), ds: S.ds, lc: bits(S.lc, 9), mb: S.mb, ty: bits(S.ty, 4), tm: bits(S.tm, 4),
      bb: S.bb, hb: S.hb, ho: bits(S.ho, 3), hs: S.hs, sc: S.sc.map(function (x) { return x.join(","); }).join(";"), rf: S.rf, p: S.passed ? 1 : 0, a: S.attempts, b: S.best, ac: S.ac });
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      if (o.r1 && o.r1.length === 6) S.r1 = o.r1.split("").map(Number);
      if (o.r2 && o.r2.length === 6) S.r2 = o.r2.split("").map(Number);
      unbits(o.dg, S.dg); unbits(o.lc, S.lc); unbits(o.ty, S.ty); unbits(o.tm, S.tm); unbits(o.ho, S.ho);
      S.ds = o.ds || 0; S.hs = o.hs || 0; S.mb = o.mb == null ? -1 : o.mb; S.bb = o.bb == null ? -1 : o.bb; S.hb = o.hb == null ? -1 : o.hb;
      if (o.sc) S.sc = o.sc.split(";").map(function (x) { return x.split(",").map(Number); });
      if (o.rf && o.rf.length === 3) S.rf = o.rf.map(String);
      S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0;
      if (o.ac && o.ac.length === 3) S.ac = o.ac.map(function (a) { return [String(a[0] || ""), String(a[1] || "")]; });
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
    rate: "Rate all 6 statements honestly to continue", dignity: "Open all 5 cards and sort every example", law: "Open all 9 characteristics to continue",
    match: "Finish the game with 6 or more right to continue", types: "Open all 4 types and answer every question", banter: "Finish the game with 9 or more right to continue",
    bias: "Finish the Spot the issue hunt to continue", scen: "Complete all 3 situations and your reflections", handle: "Open all 3 tabs and sort every situation",
    quiz: "Answer all 10 questions correctly to pass", after: "Re-rate all 6 statements to continue", commit: "Write 3 commitments, each with a date"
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
  /* simple two-bucket sort used in sections 3 and 10 */
  function sortBlock(L, key, done) {
    var it = L.items, oi = ord(key, it.length);
    return '<div class="dd-wrap" id="dd"><div class="pool" id="pool">' + (done ? "" : oi.map(function (k) { return chipHtml(it[k].t, k); }).join("")) + '</div><div class="buckets">' +
      L.buckets.map(function (b) { return '<div class="bucket ' + b.c + '" data-drop="' + b.k + '" tabindex="0"><h3>' + b.t + '</h3><div class="drop">' + (done ? it.map(function (x, k) { return x.k === b.k ? chipHtml(x.t, k).replace('class="chip"', 'class="chip placed"') : ""; }).join("") : "") + "</div></div>"; }).join("") +
      '</div><div class="fb" id="fb">' + (done ? "All sorted." : "Sort all " + it.length + ".") + "</div></div>";
  }
  function bindSort(L, okMsg, badMsg, onDone) {
    var it = L.items;
    dragSetup($("#dd"), function (chip, box) {
      var k = +chip.dataset.k, want = it[k].k, fb = $("#fb");
      if (box.dataset.drop === want) {
        chip.classList.add("placed", "good"); box.querySelector(".drop").appendChild(chip);
        fb.className = "fb good"; fb.textContent = okMsg(want);
        if (!$("#pool .chip")) { fb.textContent = "All sorted. Nice work."; confetti(25); onDone(); }
      } else {
        chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450);
        fb.className = "fb bad"; fb.textContent = badMsg(want);
      }
    });
  }
  function ring(id) { return '<div class="timer" id="' + id + '"><svg viewBox="0 0 34 34"><circle class="bg" cx="17" cy="17" r="14" fill="none" stroke-width="4"/><circle class="fg" id="' + id + 'fg" cx="17" cy="17" r="14" fill="none" stroke-width="4" stroke-dasharray="87.96" stroke-dashoffset="0"/></svg><span id="' + id + 'n">15</span>s</div>'; }

  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="screen"><div class="hero"><div class="hero-copy"><p class="kicker">All colleagues &middot; Dignity &amp; Diversity</p><h1 class="display">Dignity &amp; Diversity at Work</h1>' +
        '<p class="lead">Everyone at G&amp;O deserves to come to work and be treated with respect, whoever they are. This module is about how we treat each other: on the factory floor, in the office and in the group chat.</p>' +
        '<div class="chips-row"><span class="tag">About 20&ndash;25 minutes</span><span class="tag">The 9 protected characteristics</span><span class="tag">3 games</span><span class="tag">Real G&amp;O situations</span><span class="tag">10-question quiz</span></div></div>' +
        '<div class="hero-img team"></div></div>' +
        '<div class="panel"><h3>What you\'ll do</h3><div class="grid3" style="margin-top:10px"><div><b>1. Be honest</b><p class="hint">Rate how you really treat people today. Nobody else scores it.</p></div>' +
        '<div><b>2. Learn and play</b><p class="hint">The Equality Act 2010, banter versus bullying, unconscious bias, three games and three real situations, each with a "what would I actually do?" reflection.</p></div>' +
        '<div><b>3. Commit</b><p class="hint">Pass a 10-question quiz (100% to pass, retries allowed), compare your before and after ratings, and leave with 3 personal commitments.</p></div></div></div>' +
        '<div class="first-step"><div class="big">You</div><div><b>Respect isn\'t a policy. It\'s what you do on an ordinary Tuesday.</b><p class="hint" style="margin:4px 0 0">Keep asking yourself as you go: <i>how do my words and actions actually land with the people around me?</i></p></div></div></div>';
      complete("welcome");
    },
    rate: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("rate") + '</p><h2>Honest self-rating</h2><p class="lead">Think about the last month, not your best day. How often do you <b>really</b> do each of these? This isn\'t scored. It\'s your starting point, and you\'ll come back to it at the end.</p>' +
        '<div class="panel">' + sliderBlock(S.r1, "r") + "</div></div>";
      bindSliders(el, "r", S.r1, function () { if (every(S.r1, function (v) { return v > 0; })) complete("rate"); });
    },
    dignity: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("dignity") + '</p><h2>What dignity at work means</h2><p class="lead">Dignity at work means everyone is treated with respect, valued for what they bring, and able to do their job without being humiliated, intimidated or left out.</p>' +
        '<div class="quote-band"><span class="qm">&ldquo;</span><p>G&amp;O commits to a neutral working environment in which no employee or worker feels under threat or intimidated.</p><small>G&amp;O Equal Opportunities Policy</small></div>' +
        '<h3 style="margin-top:18px">Five ways to show respect. Open all five.</h3><div class="grid3 grid5">' + C.respect.map(function (c, i) {
          return '<button type="button" class="habit' + (S.dg[i] ? " open" : "") + '" data-h="' + i + '"><span class="hn">RESPECT ' + (i + 1) + '</span><span class="ht">' + esc(c.t) + '</span><span class="hb">' + esc(c.b) + '</span><span class="tap">Tap to open</span></button>';
        }).join("") + '</div>' +
        '<div class="panel" style="margin-top:18px"><h3>Quick sort: respectful or crosses the line?</h3><p class="hint">Drag each one into the right box, or tap it and then tap the box.</p>' + sortBlock(C.respectSort, "rs", S.ds) + "</div>" +
        photoBand("heat.jpg", "Fair doesn't mean identical", "<p>Treating people fairly sometimes means treating them differently. A colleague with a disability may need a reasonable adjustment. Someone may need a different break time for prayer. That isn't special treatment. It's giving everyone a fair chance to do their job well.</p>") + "</div>";
      function upd() { if (S.ds && allBits(S.dg, 5)) complete("dignity"); }
      $$(".habit", el).forEach(function (b) { b.onclick = function () { S.dg[+b.dataset.h] = true; b.classList.add("open"); save(); upd(); }; });
      bindSort(C.respectSort, function (w) { return w === "r" ? "Yes. Small things like that make people feel they belong." : "Right. That would leave someone feeling small."; },
        function (w) { return w === "r" ? "Look again. That one helps someone feel included." : "Look again. How would it feel if it was aimed at you?"; },
        function () { S.ds = 1; save(true); upd(); });
      upd();
    },
    law: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("law") + '</p><h2>The 9 protected characteristics</h2><p class="lead">The Equality Act 2010 protects people at work from discrimination, harassment and victimisation because of nine protected characteristics. Open every card to see what each one covers and how it can show up at work.</p>' +
        '<div class="pc-grid">' + C.pcs.map(function (c, i) {
          return '<button type="button" class="habit pc' + (S.lc[i] ? " open" : "") + '" data-c="' + i + '"><span class="hn"><span class="pic">' + c.ic + "</span> " + (i + 1) + " of 9</span><span class=\"ht\">" + esc(c.n) + '</span><span class="hx"><b>What it covers</b>' + esc(c.cov) + "<b>At work, it could look like</b>" + esc(c.ex) + '</span><span class="tap">Tap to open</span></button>';
        }).join("") + '</div><div class="fb" id="lfb">' + countMsg() + "</div>" +
        photoBand("quality.jpg", "Three things people often miss", "<ul><li><b>It protects everyone.</b> We all have an age, a sex, a race and a sexual orientation. The law isn't only about minorities.</li><li><b>It can be about what people think or who you're linked to.</b> Treating someone worse because of a characteristic you assume they have, or because of someone close to them, can still be discrimination.</li><li><b>It's personal.</b> Individual colleagues, not just the company, can be held legally responsible for discrimination or harassment.</li></ul>") + "</div>";
      function countMsg() { var n = 0; for (var i = 0; i < 9; i++) if (S.lc[i]) n++; return n === 9 ? "All 9 opened. You'll need them in the next game." : n + " of 9 opened"; }
      $$(".pc", el).forEach(function (b) { b.onclick = function () { S.lc[+b.dataset.c] = true; b.classList.add("open"); save(); var f = $("#lfb"); f.textContent = countMsg(); if (allBits(S.lc, 9)) { f.className = "fb good"; complete("law"); } }; });
      if (allBits(S.lc, 9)) complete("law");
    },
    match: function (el) {
      var P = C.pcs, M = C.match, PER = 15;
      function head() { return '<div class="screen"><p class="kicker">' + kick("match") + '</p><h2>Game: Match it</h2>'; }
      function intro() {
        el.innerHTML = head() + '<p class="lead">Nine things that could happen at work. For each one, pick the protected characteristic it relates to. You get 15 seconds a card: +10 for a right answer, plus a speed bonus.</p><div class="panel startcard">' +
          (S.mb >= 0 ? '<p class="hint">Your best: <b>' + S.mb + "</b> points</p>" : "") + '<button class="btn btn-primary" id="mgo">' + (S.mb >= 0 ? "Play again" : "Start the game") + '</button><p class="hint" style="margin-top:10px">Get 6 or more right to unlock the next section.</p></div></div>';
        $("#mgo").onclick = play;
      }
      function play() {
        var order = shuffle(M.map(function (x, i) { return i; })), idx = 0, score = 0, right = 0, streak = 0;
        function round() {
          clearTimers();
          var m = M[order[idx]], others = shuffle(P.map(function (x, i) { return i; }).filter(function (i) { return i !== m.k; })).slice(0, 3), opts = shuffle(others.concat([m.k])), left = PER * 10, locked = false;
          el.innerHTML = head() + '<div class="game"><div class="gtop"><span class="gbadge">Match it</span><span class="gstat">Card ' + (idx + 1) + " of " + M.length + ' &middot; Score <b id="msc">' + score + "</b></span>" + ring("mt") + '</div>' +
            '<div class="mcard"><span class="n">SCENARIO ' + (idx + 1) + '</span>' + esc(m.t) + '</div><div class="mopts">' + opts.map(function (k) { return '<button type="button" class="mopt" data-k="' + k + '"><span class="pic">' + P[k].ic + "</span>" + esc(P[k].n) + "</button>"; }).join("") + '</div><div id="mfb"></div></div></div>';
          var tm = $("#mt");
          TIMERS.push(setInterval(function () {
            if (locked) return; left--; $("#mtn").textContent = Math.ceil(left / 10); $("#mtfg").setAttribute("stroke-dashoffset", (87.96 * (1 - left / (PER * 10))).toFixed(2));
            if (left <= 50) tm.classList.add("low");
            if (left <= 0) pick(-1);
          }, 100));
          function pick(k) {
            if (locked) return; locked = true; clearTimers();
            var ok = k === m.k, bonus = ok ? Math.ceil(left / 20) : 0;
            if (ok) { right++; streak++; score += 10 + bonus; } else streak = 0;
            $$(".mopt", el).forEach(function (b) { b.disabled = true; var bk = +b.dataset.k; if (bk === m.k) b.classList.add("right"); else if (bk === k) b.classList.add("wrong"); });
            $("#msc").textContent = score;
            $("#mfb").innerHTML = '<div class="explain ' + (ok ? "good" : "bad") + '">' + (ok ? "+" + (10 + bonus) + (streak >= 3 ? " &middot; " + streak + " in a row! " : ". ") : k < 0 ? "Time's up. " : "Not quite. ") + "<b>" + esc(P[m.k].n) + ":</b> " + esc(P[m.k].cov) + '</div><div style="text-align:right;margin-top:12px"><button class="btn btn-primary" id="mnx">' + (idx === M.length - 1 ? "See my score" : "Next card") + "</button></div>";
            $("#mnx").onclick = function () { idx++; if (idx < M.length) round(); else end(); }; $("#mnx").focus();
          }
          $$(".mopt", el).forEach(function (b) { b.onclick = function () { pick(+b.dataset.k); }; });
        }
        function end() {
          clearTimers(); if (score > S.mb) S.mb = score;
          var pass = right >= 6, n = starsFor(right, 9, 7, 5);
          el.innerHTML = head() + '<div class="result"><div class="stars" style="font-size:34px;color:#f3b3c0">' + stars(n, 3) + '</div><div class="bigscore">' + score + '<small> pts</small></div><h2>' + right + " of " + M.length + " matched</h2><p>" +
            (pass ? (right === 9 ? "Perfect. You know your nine." : "Good work. Look back at any you missed before you move on.") : "You need 6 or more right to move on. Have another go: the order changes each time.") + '</p><button class="btn btn-ghost" id="magain" style="color:#fff;border-color:#777">Play again</button></div></div>';
          $("#magain").onclick = play; if (pass) { confetti(45); complete("match"); } save(true);
        }
        round();
      }
      intro();
    },
    types: function (el) {
      var T = C.types, MO = C.typeMoments;
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("types") + '</p><h2>Types of discrimination</h2><p class="lead">The Equality Act 2010 describes several ways people can be treated unfairly. Tap each card.</p>' +
        '<div class="grid2 types4">' + T.map(function (s, i) {
          return '<button type="button" class="style-card' + (S.ty[i] ? " open" : "") + '" data-s="' + i + '"><span class="em">' + s.ic + '</span><span class="k">' + esc(s.k) + '</span><span class="s">' + esc(s.d) + '</span><span class="more"><b>Good to know</b>' + esc(s.more) + "<b>For example</b>" + esc(s.ex) + '</span><span class="tap">Tap to open</span></button>';
        }).join("") + '</div><div class="panel" id="tq" style="margin-top:16px;display:none"><span class="req">Check yourself</span><h3>Which type is it?</h3>' +
        MO.map(function (m, i) { return '<div class="tmo' + (S.tm[i] ? " ok" : "") + '" data-m="' + i + '"><p>' + esc(m.t) + '</p><div class="tbtns">' + T.map(function (t, k) { return '<button type="button" data-k="' + k + '" class="' + (S.tm[i] && k === m.k ? "on" : "") + '"' + (S.tm[i] ? " disabled" : "") + ">" + esc(t.k) + "</button>"; }).join("") + '</div><div class="tfb">' + (S.tm[i] ? "Correct." : "") + "</div></div>"; }).join("") + "</div>" +
        photoBand("design.jpg", "Reasonable adjustments", "<p>Employers have a legal duty to make reasonable adjustments so disabled people aren't put at a substantial disadvantage. That could be a written recap of a noisy briefing, a different workstation or a clearer checklist. If someone asks, listen and pass it on. Don't decide for them that it's not needed.</p>") + "</div>";
      function upd() { $("#tq").style.display = allBits(S.ty, 4) ? "block" : "none"; if (allBits(S.ty, 4) && allBits(S.tm, 4)) complete("types"); }
      $$(".style-card", el).forEach(function (b) { b.onclick = function () { S.ty[+b.dataset.s] = true; b.classList.add("open"); save(); upd(); }; });
      $$(".tmo", el).forEach(function (row) {
        var i = +row.dataset.m;
        $$("button", row).forEach(function (b) {
          b.onclick = function () {
            var k = +b.dataset.k, f = $(".tfb", row);
            if (k === MO[i].k) { S.tm[i] = true; row.classList.add("ok"); b.classList.add("on"); $$("button", row).forEach(function (x) { x.disabled = true; }); f.className = "tfb good"; f.textContent = "Correct. " + T[k].d; save(true); upd(); }
            else { b.classList.add("shake"); setTimeout(function () { b.classList.remove("shake"); }, 450); f.className = "tfb bad"; f.textContent = "Not quite. " + T[k].k + " means: " + T[k].d.charAt(0).toLowerCase() + T[k].d.slice(1) + " Try again."; }
          };
        });
      });
      upd();
    },
    banter: function (el) {
      var D = C.banter, TIME = 75;
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("banter") + '</p><h2>Game: Banter or bullying?</h2><p class="lead">A laugh at work is a good thing. But "it\'s just banter" is one of the most common excuses for behaviour that crosses the line. Before you play, here\'s a quick test.</p>' +
        '<div class="btest">' + C.banterTest.map(function (b, i) { return '<div class="icard"><div class="n">' + (i + 1) + "</div><h3>" + esc(b.t) + '</h3><p class="hint">' + esc(b.b) + "</p></div>"; }).join("") + '</div><div id="g" style="margin-top:16px"></div>' +
        '<div class="reveal" style="margin-top:16px"><p><b>Bullying</b> isn\'t defined in law, but Acas describes it as unwanted behaviour that is offensive, intimidating, malicious or insulting, or an abuse or misuse of power that undermines, humiliates or injures someone. When it\'s related to a protected characteristic, it can be harassment, which is unlawful.</p></div></div>';
      var g = $("#g", el);
      function intro() {
        g.innerHTML = '<div class="panel startcard"><h3>12 cards. 75 seconds.</h3><p class="hint">Swipe or drag each card left for <b>Banter</b> or right for <b>Crosses the line</b>. You can also use the buttons or the &larr; / &rarr; keys. 3 in a row earns a combo bonus.</p>' + (S.bb >= 0 ? '<p class="hint">Your best: <b>' + S.bb + "</b> of 12</p>" : "") + '<button class="btn btn-primary" id="gs">' + (S.bb >= 0 ? "Play again" : "Start the game") + '</button><p class="hint" style="margin-top:10px">Get 9 or more right to unlock the next section.</p></div>';
        $("#gs").onclick = play;
      }
      function play() {
        var order = shuffle(D.map(function (x, i) { return i; })), idx = 0, score = 0, right = 0, streak = 0, t0 = Date.now(), over = false, busy = false, cnt = { b: 0, x: 0 };
        g.innerHTML = '<div class="game-head"><div class="sstat" id="gt"><small>Time</small>75s</div><div class="timerbar"><i id="gb" style="width:100%"></i></div><div class="sstat"><small>Score</small><span id="gsc">0</span></div><div class="sstat"><small>Card</small><span id="gc">1/12</span></div></div>' +
          '<div class="arena"><div class="side ok" id="sideB">&larr; Banter<small>Mutual and harmless</small><span class="cnt" id="cB">0</span></div><div class="deck" id="deck"></div><div class="side no" id="sideX">Crosses the line &rarr;<small>Bullying or harassment</small><span class="cnt" id="cX">0</span></div></div>' +
          '<div class="swipe-btns"><button class="btn btn-dark" id="bB">&larr; Banter</button><button class="btn btn-primary" id="bX">Crosses the line &rarr;</button></div><div class="fb" id="sfb">Make your call.</div>';
        var deck = $("#deck");
        function tick() {
          var left = Math.max(0, TIME - Math.floor((Date.now() - t0) / 1000)), gt = $("#gt"); if (!gt) return;
          gt.innerHTML = "<small>Time</small>" + left + "s"; gt.classList.toggle("warn", left <= 10); $("#gb").style.width = left / TIME * 100 + "%";
          if (left <= 0 && !over) end(true);
        }
        TIMERS.push(setInterval(tick, 250));
        function render() {
          if (idx >= order.length) return end(false);
          var it = D[order[idx]], nx = order[idx + 1];
          deck.innerHTML = (nx != null ? '<div class="scard back">' + esc(D[nx].t) + "</div>" : "") + '<div class="scard top" id="card" tabindex="0"><span class="n">CARD ' + (idx + 1) + "</span>" + esc(it.t) + "</div>";
          $("#gc").textContent = (idx + 1) + "/12"; bindDrag($("#card"));
        }
        function decide(k) {
          if (over || busy) return; busy = true;
          var it = D[order[idx]], card = $("#card"), ok = it.k === k, fb = $("#sfb");
          cnt[it.k]++; $("#cB").textContent = cnt.b; $("#cX").textContent = cnt.x;
          if (ok) { right++; streak++; score += 10; if (streak >= 3) { score += 5; deck.insertAdjacentHTML("beforeend", '<span class="combo">Combo x' + streak + " +5</span>"); } }
          else streak = 0;
          card.classList.add(ok ? "right" : "wrong"); card.insertAdjacentHTML("beforeend", '<span class="stamp ' + (ok ? "ok" : "no") + '">' + (ok ? "Correct" : "Not quite") + "</span>");
          fb.className = "fb " + (ok ? "good" : "bad"); fb.textContent = it.w; $("#gsc").textContent = score;
          var side = it.k === "b" ? $("#sideB") : $("#sideX"); side.classList.add("hot");
          TIMERS.push(setTimeout(function () { card.style.transform = ""; card.classList.add(it.k === "b" ? "fly-l" : "fly-r"); }, ok ? 450 : 1300));
          TIMERS.push(setTimeout(function () { side.classList.remove("hot"); idx++; busy = false; render(); }, ok ? 850 : 1800));
        }
        function bindDrag(card) {
          var sx = null, dx = 0;
          card.addEventListener("pointerdown", function (e) { if (busy) return; sx = e.clientX; dx = 0; card.style.transition = "none"; try { card.setPointerCapture(e.pointerId); } catch (x) {} });
          card.addEventListener("pointermove", function (e) { if (sx == null) return; dx = e.clientX - sx; card.style.transform = "translateX(" + dx + "px) rotate(" + dx / 18 + "deg)"; $("#sideB").classList.toggle("hot", dx < -60); $("#sideX").classList.toggle("hot", dx > 60); });
          function up() { if (sx == null) return; sx = null; card.style.transition = ""; $("#sideB").classList.remove("hot"); $("#sideX").classList.remove("hot"); if (dx < -90) decide("b"); else if (dx > 90) decide("x"); else card.style.transform = ""; }
          card.addEventListener("pointerup", up); card.addEventListener("pointercancel", up);
        }
        function key(e) { if (!document.body.contains(deck)) { document.removeEventListener("keydown", key); return; } if (e.key === "ArrowLeft") { e.preventDefault(); decide("b"); } if (e.key === "ArrowRight") { e.preventDefault(); decide("x"); } }
        document.addEventListener("keydown", key);
        $("#bB").onclick = function () { decide("b"); }; $("#bX").onclick = function () { decide("x"); };
        function end(timeout) {
          over = true; clearTimers(); document.removeEventListener("keydown", key);
          var secs = Math.min(TIME, Math.round((Date.now() - t0) / 1000)), bonus = timeout ? 0 : Math.max(0, TIME - secs);
          score += bonus; if (right > S.bb) S.bb = right;
          var pass = right >= 9, st = right >= 12 ? 5 : right >= 11 ? 4 : right >= 9 ? 3 : right >= 6 ? 2 : 1;
          g.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">' + (timeout ? "Time's up" : "Round complete") + '</p><div class="bigscore">' + score + '<small> pts</small></div><h2>' + right + " of 12 right</h2><p class=\"stars\" style=\"color:#fff;font-size:26px\">" + stars(st, 5) + "</p><p>" + (timeout ? "" : "Time bonus: +" + bonus + ". ") + (pass ? "Nice work. The line is clearer than people pretend." : "You need 9 or more right to move on. Have another go.") + '</p><button class="btn btn-ghost" id="again" style="color:#fff;border-color:#777">Play again</button></div>' +
            '<div class="panel" style="margin-top:16px"><span class="req">Be honest</span><h3>Have you ever said "it was only a joke" after someone didn\'t laugh?</h3><p class="hint">Just think about it. You don\'t need to write anything. Most of us have. What matters is what you do the next time.</p></div>';
          $("#again").onclick = play;
          if (pass) { confetti(50); complete("banter"); } save(true);
        }
        render(); tick();
      }
      intro();
    },
    bias: function (el) {
      var H = C.hunt, L = H.lines, TIME = 90, NB = L.filter(function (x) { return x.bad; }).length;
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("bias") + '</p><h2>Unconscious bias</h2><p class="lead">Our brains take shortcuts to save time. Those shortcuts help us drive to work on autopilot, but they also make quick judgements about people, often without us noticing. Everyone has them. The trick is to catch them before they turn into decisions.</p>' +
        '<div class="grid2 bias4">' + C.biases.map(function (b) { return '<div class="icard bcard"><h3>' + esc(b.t) + '</h3><p class="hint">' + esc(b.b) + "</p></div>"; }).join("") + '</div><div id="hg" style="margin-top:18px"></div></div>';
      var g = $("#hg");
      function intro() {
        g.innerHTML = '<div class="panel startcard"><h3>Game: Spot the issue</h3><p class="hint">' + esc(H.intro) + "</p>" + (S.hb >= 0 ? '<p class="hint">Your best: <b>' + S.hb + "</b> points</p>" : "") + '<button class="btn btn-primary" id="hgo">' + (S.hb >= 0 ? "Play again" : "Start the hunt") + "</button></div>";
        $("#hgo").onclick = play;
      }
      function play() {
        var found = 0, wrong = 0, score = 0, t0 = Date.now(), over = false;
        g.innerHTML = '<div class="huntwrap"><div class="game-head"><div class="sstat" id="ht"><small>Time</small>90s</div><div class="timerbar"><i id="hbar" style="width:100%"></i></div><div class="sstat"><small>Found</small><span id="hf">0/' + NB + '</span></div><div class="sstat"><small>Score</small><span id="hs">0</span></div></div>' +
          '<div class="chat">' + L.map(function (x, i) { return '<button type="button" class="hline w' + x.w + '" data-l="' + i + '"><span class="av">' + H.who[x.w].charAt(0) + '</span><span class="tx"><b>' + H.who[x.w] + "</b>" + esc(x.t) + '</span><span class="why"></span></button>'; }).join("") + '</div><div class="fb" id="hfb">Tap the lines that show bias.</div></div>';
        function tick() {
          var left = Math.max(0, TIME - Math.floor((Date.now() - t0) / 1000)), ht = $("#ht"); if (!ht) return;
          ht.innerHTML = "<small>Time</small>" + left + "s"; ht.classList.toggle("warn", left <= 10); $("#hbar").style.width = left / TIME * 100 + "%";
          if (left <= 0 && !over) end(true);
        }
        TIMERS.push(setInterval(tick, 250));
        $$(".hline", g).forEach(function (b) {
          b.onclick = function () {
            if (over || b.classList.contains("hit") || b.classList.contains("miss")) return;
            var x = L[+b.dataset.l], fb = $("#hfb");
            if (x.bad) { found++; score += 20; b.classList.add("hit"); $(".why", b).textContent = x.bad; fb.className = "fb good"; fb.textContent = "+20. Found one."; }
            else { wrong++; score = Math.max(0, score - 10); b.classList.add("miss"); fb.className = "fb bad"; fb.textContent = "\u221210. That line is actually good practice."; TIMERS.push(setTimeout(function () { b.classList.remove("miss"); }, 900)); }
            $("#hf").textContent = found + "/" + NB; $("#hs").textContent = score;
            if (found === NB) end(false);
          };
        });
        function end(timeout) {
          over = true; clearTimers();
          var left = Math.max(0, TIME - Math.floor((Date.now() - t0) / 1000)), bonus = timeout ? 0 : Math.floor(left / 3);
          score += bonus; if (score > S.hb) S.hb = score;
          $$(".hline", g).forEach(function (b) { var x = L[+b.dataset.l]; b.disabled = true; if (x.bad && !b.classList.contains("hit")) { b.classList.add("missed"); $(".why", b).textContent = x.bad; } if (!x.bad) b.classList.add("goodp"); });
          g.insertAdjacentHTML("afterbegin", '<div class="result" style="margin-bottom:16px"><p class="kicker" style="color:#f3b3c0">' + (timeout ? "Time's up" : "All found") + '</p><div class="bigscore">' + score + '<small> pts</small></div><h2>' + found + " of " + NB + " found</h2><p>" + (timeout ? "" : "Time bonus: +" + bonus + ". ") + wrong + " wrong tap" + (wrong === 1 ? "" : "s") + '. The lines in green are what fair decisions sound like: same criteria, ask don\'t assume, and write down why.</p><button class="btn btn-ghost" id="hagain" style="color:#fff;border-color:#777">Play again</button></div>');
          $("#hagain").onclick = function () { play(); window.scrollTo(0, g.offsetTop - 80); };
          if (found >= 4) confetti(40); save(true); complete("bias");
        }
        tick();
      }
      intro();
    },
    scen: function (el) {
      var SC = C.scen, V = 0;
      function ok(i) { return S.sc[i][0] >= 0 && S.sc[i][1] >= 0 && S.rf[i].trim().length >= 15; }
      for (V = 0; V < SC.length - 1 && ok(V); V++);
      function score() { var t = 0; S.sc.forEach(function (a, si) { a.forEach(function (v, j) { if (v >= 0) t += SC[si].steps[j].o[v].v; }); }); return t; }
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
          h += '<div class="reflect"><span class="req" style="color:#f3b3c0">What would YOU actually do? Be honest</span><h3>' + esc(s.reflect) + '</h3><p>Not what you know you should do, but what you would really do. Your answer is saved with your progress and appears on your printed commitments.</p><textarea id="rf" maxlength="300" placeholder="Write at least a sentence...">' + esc(S.rf[V]) + '</textarea><div class="cc" id="rfc"></div></div>' +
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
    handle: function (el) {
      var TABS = [["Calling it out", "callout"], ["If it happens to you", "toYou"], ["If you see it", "witness"]];
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("handle") + '</p><h2>Handling difficult situations</h2><p class="lead">Knowing the law is one thing. Knowing what to say when it happens in front of you is harder. Open all three tabs.</p>' +
        '<div class="panel"><div class="tabs">' + TABS.map(function (t, i) { return '<button type="button" data-t="' + i + '">' + t[0] + "</button>"; }).join("") + '</div><div id="hx"></div></div>' +
        '<div class="panel" style="margin-top:16px"><h3>Quiet word or straight to your manager or HR?</h3><p class="hint">A quiet word is often the quickest fix, but it\'s never a must. Drag each situation into the box you\'d choose, or tap it and then tap the box.</p>' + sortBlock(C.escSort, "es", S.hs) + "</div>" +
        '<h3 style="margin-top:18px">Resolving a disagreement calmly</h3><div class="grid2 bias4">' +
        [["Pause", "Take a breath before you react. Anger makes everything harder to fix."], ["Private", "Have the conversation away from an audience, not in the middle of the factory floor or a meeting."], ["Plain facts", "Talk about what was said or done and how it landed, not about what kind of person they are."], ["Plan", "Agree what happens next. If it isn't sorted, or it's serious, follow the G&amp;O procedure and speak to HR."]].map(function (p, i) { return '<div class="icard bcard"><div class="n">' + (i + 1) + "</div><h3>" + p[0] + '</h3><p class="hint">' + p[1] + "</p></div>"; }).join("") + "</div>" +
        photoBand("test.jpg", "You're protected for speaking up", "<p>Anyone who raises a concern in good faith, or helps someone who does, won't be treated less favourably for it. If you're not sure what to do, follow the G&amp;O procedure and speak to HR.</p>") + "</div>";
      function show(t) {
        S.ho[t] = true;
        $$(".tabs button", el).forEach(function (b) { var i = +b.dataset.t; b.classList.toggle("on", i === t); b.classList.toggle("seen", !!S.ho[i]); });
        var h;
        if (t === 0) h = '<p class="hint">A widely used bystander approach is the <b>four Ds</b>. Pick the one that feels safe and right at the time. Any of them is better than nothing.</p><div class="grid2 bias4">' + C.callout.map(function (c) { return '<div class="icard bcard"><h3>' + esc(c.t) + '</h3><p class="hint">' + esc(c.b) + "</p></div>"; }).join("") + '</div><div class="reveal"><p><b>Lines you could use:</b> "Not cool, that one." &middot; "I don\'t think that\'s funny." &middot; "Would you say that if they were here?" &middot; "Come on, let\'s get back to it."</p></div>';
        else h = '<ol class="steps">' + C[TABS[t][1]].map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" + (t === 1 ? '<p class="hint">If someone outside G&amp;O, such as a customer, supplier or visitor, is the one doing it, tell your team leader straight away.</p>' : "");
        $("#hx").innerHTML = h; save(); upd();
      }
      function upd() { if (allBits(S.ho, 3) && S.hs) complete("handle"); }
      $$(".tabs button", el).forEach(function (b) { b.onclick = function () { show(+b.dataset.t); }; });
      bindSort(C.escSort, function (w) { return w === "i" ? "Yes. If you feel able to, a calm word often sorts that out." : "Yes. That needs your manager or HR."; },
        function (w) { return w === "e" ? "Think again. That's serious or repeated, so it needs your manager or HR." : "You could escalate it, but a quiet word is often enough here."; },
        function () { S.hs = 1; save(true); upd(); });
      show(0);
    },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<div class="screen"><p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done.</p><button class="btn btn-ghost" id="qre">Practise again</button></div></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); }; return;
      }
      if (!Q) startQuiz(); drawQuiz(el);
    },
    after: function (el) {
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("after") + '</p><h2>Before and after</h2><p class="lead">Rate yourself again, honestly. Rate what you actually <b>do</b>, not what you now know.</p><div class="panel">' + sliderBlock(S.r2, "a") + '</div><div id="cmp"></div></div>';
      function cmp() {
        if (!every(S.r2, function (v) { return v > 0; })) { $("#cmp").innerHTML = ""; return; }
        var b = 0, a = 0, lo = 0; S.r1.forEach(function (v, i) { b += v; a += S.r2[i]; if (S.r2[i] < S.r2[lo]) lo = i; });
        var msg = a < b ? "Your scores went down. That's a good sign: you're judging yourself against a clearer standard now. That honesty is where change starts." : a > b ? "Your scores went up. Careful, though: 20 minutes of e-learning doesn't change habits. What you do over the next few weeks does. Your commitments are where that starts." : "Your scores are the same. You now know what good looks like, so the next step is doing it. Your commitments are where that starts.";
        $("#cmp").innerHTML = '<div class="panel" style="margin-top:16px"><h3>Your before and after</h3><div class="legend"><span><i style="background:#9a9a96"></i>Start of module</span><span><i style="background:var(--red)"></i>Now</span></div>' +
          C.rateShort.map(function (s, i) { var d = S.r2[i] - S.r1[i]; return '<div class="ba"><span>' + esc(s) + '</span><div class="bars"><div class="b1"><i style="width:' + S.r1[i] * 20 + '%"></i></div><div class="b2"><i style="width:' + S.r2[i] * 20 + '%"></i></div></div><span class="chg" style="color:' + (d > 0 ? "var(--success)" : d < 0 ? "var(--red)" : "var(--muted)") + '">' + (d > 0 ? "+" : "") + d + "</span></div>"; }).join("") +
          '<div class="reveal"><p>' + esc(msg) + '</p></div><div class="mgrbox"><h3>Your focus area: ' + esc(C.rateShort[lo]) + "</h3><p style=\"color:#e2e2de;margin:0\">" + esc(C.rateTips[lo]) + "</p></div></div>";
        complete("after");
      }
      bindSliders(el, "a", S.r2, cmp); cmp();
    },
    commit: function (el) {
      var lo = focusIdx(), nm = learnerName();
      var PH = ["e.g. Speak up the next time a joke in the group chat crosses the line", "e.g. Ask people what they'd like, instead of assuming", "e.g. Invite the newest person on my team to join us at break"];
      el.innerHTML = '<div class="screen"><p class="kicker">' + kick("commit") + '</p><h2>My commitments' + (nm ? ", " + esc(nm.split(" ")[0]) : "") + '</h2><p class="lead">Three things you will actually do differently, each with a date. Be specific. "Be more respectful" won\'t survive a busy week.</p>' +
        '<div class="panel"><h3>My 3 personal commitments</h3><p class="hint">&#128161; Your focus area from the self-rating was <b>' + esc(C.rateShort[lo]) + "</b>: " + esc(C.rateTips[lo]) + "</p>" +
        [0, 1, 2].map(function (i) { return '<div class="act"><span class="n">' + (i + 1) + '</span><input type="text" maxlength="150" data-a="' + i + '" aria-label="Commitment ' + (i + 1) + '" placeholder="' + esc(PH[i]) + '" value="' + esc(S.ac[i][0]) + '"><input type="date" data-d="' + i + '" aria-label="Date for commitment ' + (i + 1) + '" value="' + esc(S.ac[i][1]) + '"></div>'; }).join("") + "</div>" +
        '<div class="take"><span class="ic">&#129309;</span><p><b style="color:#fff">Talk it through with your manager at your next one-to-one.</b> Share your before and after ratings and these commitments, and check back on them together.</p></div>' +
        '<div class="panel" style="margin-top:16px"><div class="plan-actions"><button class="btn btn-primary" id="pPrint" disabled>Print my commitments</button><button class="btn btn-ghost" id="pDown" disabled>Download as text</button></div><p class="hint" id="pnote" style="margin:10px 0 0">Complete all three commitments and dates to print or download.</p></div></div>';
      function chk() {
        var ok = every(S.ac, function (a) { return a[0].trim().length >= 3 && !!a[1]; });
        $("#pPrint").disabled = !ok; $("#pDown").disabled = !ok; $("#pnote").textContent = ok ? "Ready. Print it or download it, then press Finish." : "Complete all three commitments and dates to print or download.";
        if (ok) complete("commit"); else uncomplete("commit");
      }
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
    $("#printSheet").innerHTML = '<div class="ph"><div><h1>My dignity &amp; diversity commitments</h1><div>Dignity &amp; Diversity at Work</div></div><img src="assets/logo.svg" alt="G&amp;O Springs"></div>' +
      '<div class="row"><b>Name:</b> ' + (nm ? esc(nm) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + " &nbsp;&nbsp; <b>Date:</b> " + today() + "</div>" +
      "<h2>Before and after self-rating (1 = rarely, 5 = always)</h2><table><tr><th>Area</th><th>Start</th><th>Now</th></tr>" + C.rateShort.map(function (s, i) { return "<tr><td>" + esc(s) + "</td><td>" + (S.r1[i] || "") + "</td><td>" + (S.r2[i] || "") + "</td></tr>"; }).join("") + "</table>" +
      "<h2>My 3 personal commitments</h2>" + S.ac.map(function (a, i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(a[0]) + ' <span style="background:none;color:#1D1D1B;width:auto;border-radius:0;font-weight:600">&nbsp;by ' + esc(fmtD(a[1])) + "</span></div>"; }).join("") +
      "<h2>My honest reflections</h2>" + C.scen.map(function (s, i) { return '<div class="refl"><b>' + esc(s.t) + ":</b> " + esc(S.rf[i]) + "</div>"; }).join("") +
      '<div class="row" style="margin-top:18px"><b>Talk this through with your manager at your next one-to-one.</b></div><div class="row"><b>Review date:</b><div class="line"></div></div><div class="row"><b>Notes:</b><div class="line"></div><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function textPlan() {
    var nm = learnerName();
    return "G&O Springs - Dignity & Diversity at Work\nMY COMMITMENTS\n" + (nm ? "Name: " + nm + "\n" : "") + "Date: " + today() + "\n\n" +
      "BEFORE AND AFTER SELF-RATING (1 = rarely, 5 = always)\n" + C.rateShort.map(function (s, i) { return "- " + s + ": " + S.r1[i] + " -> " + S.r2[i]; }).join("\n") + "\n\n" +
      "MY 3 PERSONAL COMMITMENTS\n" + S.ac.map(function (a, i) { return (i + 1) + ". " + a[0] + " (by " + fmtD(a[1]) + ")"; }).join("\n") + "\n\n" +
      "MY HONEST REFLECTIONS\n" + C.scen.map(function (s, i) { return "- " + s.t + ": " + S.rf[i]; }).join("\n") + "\n\nTalk this through with your manager at your next one-to-one.\nReview date: ____________________\n";
  }
  function doDownload() {
    var blob = new Blob([textPlan()], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-Dignity-Diversity-Commitments.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-Dignity-Diversity-Commitments.txt"; document.body.appendChild(a); a.click();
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
      if (SECS[S.sec].id === "commit") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result is saved. Talk your commitments through with your manager at your next one-to-one. You can close this window."; $("#btnNext").disabled = true; confetti(60); return; }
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
