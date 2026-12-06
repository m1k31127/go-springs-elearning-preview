/* G&O Springs — Building Resilience player */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "what", l: "Resilience" }, { id: "curve", l: "Stress & pressure" }, { id: "signs", l: "Spot the signs" },
    { id: "habits", l: "Habits" }, { id: "think", l: "Thinking" }, { id: "control", l: "Control" }, { id: "match", l: "Strategies" },
    { id: "situations", l: "Real situations" }, { id: "assess", l: "Self-check" }, { id: "toolkit", l: "My toolkit" }, { id: "targets", l: "My targets" },
    { id: "support", l: "Supporting others" }, { id: "say", l: "What to say" }, { id: "quiz", l: "Quiz" }, { id: "finish", l: "My plan" }
  ];
  var S = { sec: 0, done: {}, targets: ["", "", ""], mood: null, opened: {}, zones: {}, convo: {}, passed: false, attempts: 0, best: 0, assess: [0, 0, 0, 0, 0, 0, 0, 0], tk: [], tkNote: "", sc: [-1, -1, -1, -1, -1, -1] };
  var Q = null;
  var saveT = null, sel = null;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------- SCORM persistence (cmi.suspend_data) ---------- */
  function bits(o, n) { var r = ""; for (var i = 0; i < n; i++) r += o[i] ? "1" : "0"; return r; }
  function unbits(str, o) { for (var i = 0; i < (str || "").length; i++) if (str.charAt(i) === "1") o[i] = true; }
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    return JSON.stringify({ s: S.sec, d: d, t: S.targets, p: S.passed ? 1 : 0, a: S.attempts, b: S.best, m: S.mood, o: bits(S.opened, 6), z: bits(S.zones, 4), c: bits(S.convo, 4),
      as: S.assess.join(""), tk: S.tk, tn: S.tkNote, sc: S.sc.join("") .replace(/-1/g, "x") });
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      if (o.t && o.t.length === 3) S.targets = o.t.map(String);
      S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0; S.mood = o.m == null ? null : o.m;
      unbits(o.o, S.opened); unbits(o.z, S.zones); unbits(o.c, S.convo);
      if (o.as && o.as.length === 8) S.assess = o.as.split("").map(Number);
      if (o.tk && o.tk.length) S.tk = o.tk.map(Number);
      S.tkNote = o.tn || "";
      if (o.sc && o.sc.length === 6) S.sc = o.sc.split("").map(function (c) { return c === "x" ? -1 : +c; });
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
    curve: "Open all four zones to continue", signs: "Sort every sign to continue", habits: "Open all six habit cards to continue", think: "Sort every thought to continue",
    control: "Sort everything to continue", match: "Match every strategy to continue", situations: "Make all 6 decisions to continue", assess: "Answer all 8 statements to continue",
    toolkit: "Choose 4 tools for your toolkit", targets: "Write all 3 targets to continue", support: "Open all four steps to continue", say: "Sort every phrase to continue",
    quiz: "Answer all 10 questions correctly to pass"
  };
  function updateDock() {
    var id = SECS[S.sec].id, ok = !!S.done[id];
    $("#btnBack").disabled = S.sec === 0;
    var nx = $("#btnNext");
    nx.textContent = id === "welcome" ? "Let's start" : id === "finish" ? "Finish" : "Continue";
    nx.disabled = !ok && id !== "welcome";
    $("#dockNote").textContent = ok ? "" : (NOTES[id] || "");
  }
  function complete(id) { if (!S.done[id]) { S.done[id] = true; save(true); } renderNav(); updateDock(); }
  function uncomplete(id) { if (S.done[id]) { delete S.done[id]; renderNav(); updateDock(); } }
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

  /* ---------- Screens ---------- */
  function springSvg() {
    var pts = "", y = 18, i;
    for (i = 0; i < 9; i++) { pts += (i % 2 ? 48 : 12) + "," + y + " "; y += 10; }
    return '<svg class="spring-svg" viewBox="0 0 60 120" aria-hidden="true"><rect x="2" y="108" width="56" height="8" rx="2" fill="#B2B2B2"/><g class="coil"><polyline points="' + pts + '30,108" fill="none" stroke="#C60231" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g><rect class="cap" x="2" y="6" width="56" height="9" rx="2" fill="#fff"/></svg>';
  }
  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="hero"><div class="hero-copy"><p class="kicker">Wellbeing &amp; performance</p><h1 class="display">Building Resilience</h1>' +
        '<p class="lead">Like a G&amp;O spring, resilient people take the load, flex, and come back strong. A practical module for everyone, from the factory floor to the office.</p>' +
        '<div class="chips-row"><span class="tag">About 20–25 minutes</span><span class="tag">Real G&amp;O situations</span><span class="tag">Self-check &amp; toolkit</span><span class="tag">Set 3 self-targets</span><span class="tag">10-question quiz</span></div></div>' +
        '<div class="hero-img"><div class="hero-spring">' + springSvg() + "</div></div></div>" +
        '<div class="panel"><h3>Quick check-in: how are you feeling today?</h3><p class="hint">There\'s no right answer and nothing is recorded. It just gets you thinking.</p><div class="mood">' +
        C.moods.map(function (m, i) { return '<button type="button" data-m="' + i + '" class="' + (S.mood === i ? "on" : "") + '"><span class="big">' + m.n + "</span>" + m.t + "</button>"; }).join("") +
        '</div><div id="moodMsg">' + (S.mood != null ? '<div class="reveal"><p>' + esc(C.moods[S.mood].m) + "</p></div>" : "") + "</div></div>" +
        '<div class="panel" style="margin-top:16px"><h3>What you\'ll do</h3><div class="grid3" style="margin-top:10px"><div><b>1. Understand</b><p class="hint">What resilience is, how pressure becomes stress, and the signs to look out for in yourself and others.</p></div><div><b>2. Practise</b><p class="hint">Habits, drag &amp; drop activities and real situations from the factory floor and the office. Try a self-check and build your own toolkit.</p></div><div><b>3. Commit</b><p class="hint">Set three self-targets, learn how to support colleagues, pass a 10-question quiz (100% to pass, retries allowed) and take a printable plan away.</p></div></div></div>';
      $$("[data-m]", el).forEach(function (b) {
        b.onclick = function () {
          S.mood = +b.dataset.m; $$("[data-m]", el).forEach(function (x) { x.classList.toggle("on", x === b); });
          $("#moodMsg").innerHTML = '<div class="reveal"><p>' + esc(C.moods[S.mood].m) + "</p></div>"; save();
        };
      });
      complete("welcome");
    },
    what: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("what") + '</p><h2>What is resilience?</h2><p class="lead">Resilience is the ability to adapt to pressure and change, and to recover after setbacks. It doesn\'t mean you never feel stressed or never need support. It means you keep going, learn, and bounce back.</p>' +
        '<div class="grid3"><div class="icard"><div class="n">1</div><h3>Adapt</h3><p>Orders change, machines stop, plans move. Resilient people adjust and find the next step.</p></div>' +
        '<div class="icard"><div class="n">2</div><h3>Recover</h3><p>Tough days happen. Rest, support and the right mindset help you get back to your best.</p></div>' +
        '<div class="icard"><div class="n">3</div><h3>Grow</h3><p>Every setback is a chance to learn something and do it differently next time.</p></div></div>' +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/flowline.jpg)"></div><div class="txt"><h3>Why it matters at work</h3><ul><li><b>Safety:</b> a rested, focused mind makes safer decisions.</li><li><b>Quality:</b> calm, clear thinking helps us get it right first time.</li><li><b>Teamwork:</b> supported people support each other.</li><li><b>Wellbeing:</b> good habits help you feel better at work and at home.</li></ul></div></div>' +
        '<div class="panel"><h3>Resilience is a skill, not a trait</h3><p>Nobody is born unbreakable. Like any skill on the factory floor, it gets better with practice, and it looks different for everyone.</p><p style="margin:0"><b>Over this module you will:</b> understand how pressure turns into stress, spot the signs, practise habits and real situations, build a toolkit and set three targets. You will also learn how to support others.</p></div>';
      complete("what");
    },
    curve: function (el) {
      var Z = C.zones, cur = null;
      el.innerHTML = '<p class="kicker">' + kick("curve") + '</p><h2>Pressure, stress and the stress curve</h2><p class="lead">Pressure and stress are not the same thing, and a little pressure can actually help.</p>' +
        '<div class="vs"><div class="icard"><h3>Pressure</h3><p style="margin:0">' + esc(C.pressure.p) + '</p></div><div class="icard"><h3>Stress</h3><p style="margin:0">' + esc(C.pressure.s) + '</p></div></div>' +
        '<div class="curve-wrap"><h3 style="margin:0 0 4px">The stress curve</h3><p class="hint" style="margin:0 0 6px">Performance usually rises with pressure up to a point, then falls. Tap each zone to explore.</p>' +
        '<svg class="curve-svg" viewBox="0 0 520 230" role="img" aria-label="Stress curve: performance against pressure"><defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#B2B2B2"/><stop offset=".45" stop-color="#1B6B45"/><stop offset=".75" stop-color="#C98A1B"/><stop offset="1" stop-color="#C60231"/></linearGradient></defs>' +
        [0, 1, 2, 3].map(function (i) { var xs = [20, 170, 300, 410], ws = [150, 130, 110, 90]; return '<rect class="zone-band" data-z="' + i + '" x="' + xs[i] + '" y="10" width="' + ws[i] + '" height="185"/>'; }).join("") +
        '<line x1="20" y1="195" x2="500" y2="195" stroke="#1D1D1B" stroke-width="2"/><line x1="20" y1="195" x2="20" y2="10" stroke="#1D1D1B" stroke-width="2"/>' +
        '<path d="M20 180 Q260 -60 500 180" fill="none" stroke="url(#cg)" stroke-width="7" stroke-linecap="round"/>' +
        '<text x="260" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#636363">PRESSURE (demands on you)  →</text>' +
        '<text x="12" y="105" font-size="12" font-weight="700" fill="#636363" transform="rotate(-90 12 105)" text-anchor="middle">PERFORMANCE</text>' +
        '<g class="curve-dot" id="cdot" style="transform:translate(' + Z[1].x + 'px,' + Z[1].y + 'px);opacity:0"><circle r="13" fill="#C60231" stroke="#fff" stroke-width="3"/><circle r="4" fill="#fff"/></g></svg>' +
        '<div class="zbtns">' + Z.map(function (z, i) { return '<button type="button" data-z="' + i + '" class="' + (S.zones[i] ? "seen" : "") + '">' + z.n + "</button>"; }).join("") + '</div>' +
        '<div class="zinfo" id="zinfo"><p>Tap a zone on the curve, or a button, to see how it feels and what to do.</p></div></div>';
      function show(i) {
        S.zones[i] = true; cur = i; var z = Z[i], d = $("#cdot");
        d.style.opacity = 1; d.style.transform = "translate(" + z.x + "px," + z.y + "px)";
        $$("[data-z]", el).forEach(function (x) { var on = +x.dataset.z === i; if (x.tagName === "BUTTON") { x.classList.toggle("on", on); if (S.zones[x.dataset.z]) x.classList.add("seen"); } else x.classList.toggle("on", on); });
        $("#zinfo").innerHTML = "<h3>" + esc(z.n) + "</h3><p>" + (i === 1 ? "" : "") + "</p><b>How it feels</b><p>" + esc(z.f) + "</p><b>What to do</b><p>" + esc(z.d) + "</p>";
        save(); if (Z.every(function (q, k) { return S.zones[k]; })) complete("curve");
      }
      $$("[data-z]", el).forEach(function (x) { x.addEventListener("click", function () { show(+x.dataset.z); }); });
      if (S.done.curve) show(1);
    },
    signs: function (el) { bucketGame(el, C.signs, "signs", C.signs.end); },
    habits: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("habits") + '</p><h2>Six practical habits</h2><p class="lead">Tap each card to open it and see how it looks in practice on the factory floor and in the office. Small, everyday habits add up.</p><div class="counter" id="hcount"></div><div class="grid3" id="hgrid">' +
        C.habits.map(function (h, i) { return '<button type="button" class="habit' + (S.opened[i] ? " open" : "") + '" data-h="' + i + '"><span class="hn">HABIT ' + (i + 1) + '</span><span class="ht">' + esc(h.t) + '</span><span class="hb">' + esc(h.b) + '</span><span class="hx"><b>On the factory floor</b>' + esc(h.f) + '<b>In the office</b>' + esc(h.o) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + "</div>" +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/team.jpg)"></div><div class="txt"><h3>Quick tip for managers</h3><p>Model these habits yourself. Take your breaks, say thank you, and make it normal to ask for help. Teams copy what they see.</p></div></div>';
      function upd() {
        var n = C.habits.filter(function (h, i) { return S.opened[i]; }).length;
        $("#hcount").innerHTML = C.habits.map(function (h, i) { return '<span class="dot' + (S.opened[i] ? " on" : "") + '"></span>'; }).join("") + "&nbsp; " + n + " of 6 explored";
        if (n === 6) complete("habits");
      }
      $$("[data-h]", el).forEach(function (b) { b.onclick = function () { S.opened[b.dataset.h] = true; b.classList.add("open"); upd(); save(); }; });
      upd();
    },
    think: function (el) { bucketGame(el, C.thinking, "think", "Great sorting. Catching unhelpful thoughts is the first step to changing them."); },
    control: function (el) { bucketGame(el, C.control, "control", "Focusing your energy on what you can control is a real resilience booster."); },
    match: function (el) {
      var P = C.scenarios.pairs, placed = 0, firstTry = 0, tried = {};
      el.innerHTML = '<p class="kicker">' + kick("match") + '</p><h2>' + C.scenarios.title + "</h2><p class=\"lead\">" + C.scenarios.intro + '</p><div class="score-strip"><div class="meter"><i id="mt"></i></div><div class="stars" id="st"></div></div>' +
        '<div class="dd-wrap" id="dd"><div class="pool" id="pool">' + shuffle(P.map(function (p, i) { return { a: p.a, i: i }; })).map(function (o) { return chipHtml(o.a, o.i); }).join("") + "</div>" +
        P.map(function (p, i) { return '<div class="matchrow"><div class="scn"><span class="ic">' + (i + 1) + "</span>" + esc(p.s) + '</div><div class="slot" data-drop="' + i + '" tabindex="0">Drop strategy here</div></div>'; }).join("") +
        '</div><div class="fb" id="fb">Drag a strategy onto the situation it fits best.</div>';
      function upd() { $("#mt").style.width = placed / P.length * 100 + "%"; $("#st").innerHTML = stars(firstTry, P.length); }
      dragSetup($("#dd"), function (chip, slot) {
        var k = +chip.dataset.k, si = +slot.dataset.drop, fb = $("#fb");
        if (slot.classList.contains("done")) return;
        if (k === si) {
          slot.innerHTML = ""; slot.appendChild(chip); chip.classList.add("placed", "good"); chip.removeAttribute("tabindex"); slot.classList.add("done"); slot.removeAttribute("data-drop");
          placed++; if (!tried[k]) firstTry++; fb.className = "fb good"; fb.textContent = P[k].w; upd();
          if (placed === P.length) { fb.textContent = "All matched! " + firstTry + " of " + P.length + " first time. Knowing which strategy to reach for is half the battle."; confetti(40); complete("match"); }
        } else { tried[k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "Not quite. Think about what would help most in that situation, and try another."; }
      });
      upd();
    },
    situations: function (el) {
      var SC = C.situations, order = [], pos = 0, i, j;
      for (i = 0; i < SC.length; i++) for (j = 0; j < SC[i].steps.length; j++) order.push([i, j]);
      var allDone = order.every(function (o, n) { return S.sc[n] >= 0; });
      var photos = ["heat", "quality", "design"];
      function total() { return S.sc.reduce(function (a, v) { return a + (v > 0 ? v : 0); }, 0); }
      function step() {
        if (pos >= order.length) return summary();
        var o = order[pos], sc = SC[o[0]], st = sc.steps[o[1]], L = "ABCD";
        el.innerHTML = '<p class="kicker">' + kick("situations") + '</p><h2>Real situations</h2><p class="lead">What would you do? Choose the response that is most helpful. There are 3 short scenarios with 2 decisions each.</p>' +
          '<div class="panel"><div class="sit-pic" style="background-image:url(assets/img/' + photos[o[0]] + '.jpg)"></div><span class="scn-tag">' + esc(sc.tag) + '</span><b>' + esc(sc.title) + ' · Decision ' + (o[1] + 1) + ' of 2</b><div class="hint">Scenario ' + (o[0] + 1) + ' of 3 · Choice ' + (pos + 1) + ' of ' + order.length + '</div>' +
          '<div class="sit-text">' + esc(st.s) + '</div><div class="opts">' + shuffle(st.o.map(function (x, k) { return k; })).map(function (k, n) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + L[n] + "</span>" + esc(st.o[k].t) + "</button>"; }).join("") + '</div><div id="sx"></div></div>';
        var locked = false;
        $$(".opt", el).forEach(function (b) {
          b.onclick = function () {
            if (locked) return; locked = true; var k = +b.dataset.k, c = st.o[k];
            S.sc[pos] = c.r; save();
            $$(".opt", el).forEach(function (x) { x.disabled = true; var oo = st.o[+x.dataset.k]; if (oo.r === 2) x.classList.add("right"); });
            if (c.r === 1) b.classList.add("ok"); else if (c.r === 0) b.classList.add("wrong");
            $("#sx").innerHTML = '<div class="explain ' + (c.r === 2 ? "good" : c.r === 1 ? "ok" : "bad") + '">' + (c.r === 2 ? "Strong choice. " : c.r === 1 ? "Reasonable, but there's a better one. " : "Not the most helpful. ") + esc(c.f) + '</div><div style="margin-top:14px;text-align:right"><button class="btn btn-primary" id="sn">' + (pos === order.length - 1 ? "See how I did" : "Next") + "</button></div>";
            $("#sn").onclick = function () { pos++; step(); window.scrollTo(0, 0); };
            $("#sn").focus();
          };
        });
      }
      function summary() {
        var strong = S.sc.filter(function (v) { return v === 2; }).length;
        complete("situations");
        el.innerHTML = '<p class="kicker">' + kick("situations") + '</p><h2>How did you do?</h2><div class="result" style="padding:26px"><div class="bigscore">' + strong + '<small> / ' + order.length + '</small></div><p style="margin:6px 0 0">strongest choices</p></div>' +
          '<div class="panel" style="margin-top:16px"><h3>Key takeaways</h3><ul class="tips"><li>Pause and plan before you react, then ask for help early.</li><li>Own mistakes, fix them and learn from them. Don\'t hide them.</li><li>Notice changes in colleagues and check in with kindness and privacy.</li><li>Listen first, then signpost to support. You don\'t have to fix everything yourself.</li></ul><div style="margin-top:14px"><button class="btn btn-ghost" id="sre">Try the scenarios again</button></div></div>';
        $("#sre").onclick = function () { S.sc = [-1, -1, -1, -1, -1, -1]; pos = 0; step(); window.scrollTo(0, 0); };
        if (strong === order.length) confetti(40);
      }
      pos = allDone ? order.length : Math.max(0, S.sc.indexOf(-1)); step();
    },
    assess: function (el) {
      var A = C.assess, labels = ["", "Rarely", "Sometimes", "Often", "Mostly", "Almost always"];
      el.innerHTML = '<p class="kicker">' + kick("assess") + '</p><h2>Your resilience self-check</h2><p class="lead">Slide each statement to show how true it is for you right now. It isn\'t scored and it isn\'t part of your result. It\'s just for you, so be honest.</p>' +
        '<div class="panel" id="sl">' + A.q.map(function (q, i) { return '<div class="slider-row ' + (S.assess[i] ? "" : "un") + '" id="sr' + i + '"><div class="st">' + (i + 1) + ". " + esc(q.t) + '</div><div class="sr"><small>Rarely</small><input type="range" min="1" max="5" step="1" value="' + (S.assess[i] || 3) + '" data-i="' + i + '" aria-label="' + esc(q.t) + '"><small>Almost always</small><span class="val" id="sv' + i + '">' + (S.assess[i] ? labels[S.assess[i]] : "Slide me") + "</span></div></div>"; }).join("") + '</div><div id="sres"></div>';
      function res() {
        if (!S.assess.every(function (v) { return v > 0; })) { $("#sres").innerHTML = ""; return; }
        var tot = A.areas.map(function (a, ai) { return { a: a, v: A.q.reduce(function (s2, q, i) { return s2 + (q.a === ai ? S.assess[i] : 0); }, 0) }; });
        var sorted = tot.slice().sort(function (x, y) { return x.v - y.v; }), low = sorted.slice(0, 2), high = sorted[sorted.length - 1];
        $("#sres").innerHTML = '<div class="panel" style="margin-top:16px"><h3>Your snapshot</h3>' + tot.map(function (t) { return '<div class="bar"><span>' + esc(t.a.n) + '</span><div class="t"><i style="width:' + (t.v / 10 * 100) + '%"></i></div><span>' + t.v + "/10</span></div>"; }).join("") +
          '<p style="margin-top:12px"><b>Your strongest area:</b> ' + esc(high.a.n) + '. Keep it going and share what works with others.</p></div>' +
          '<div class="panel"><h3>Personalised tips: where to focus</h3>' + low.map(function (t) { return "<p style=\"margin:10px 0 2px\"><b>" + esc(t.a.n) + "</b></p><ul class=\"tips\">" + t.a.tips.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }).join("") + '<p class="hint" style="margin:12px 0 0">You\'ll see ideas like these as suggestions when you set your targets.</p></div>';
        complete("assess");
      }
      $$("input[type=range]", el).forEach(function (r) {
        function on() { var i = +r.dataset.i; S.assess[i] = +r.value; $("#sr" + i).classList.remove("un"); $("#sv" + i).textContent = labels[+r.value]; res(); save(); }
        r.addEventListener("input", on); r.addEventListener("change", on);
      });
      res();
    },
    toolkit: function (el) {
      var T = C.tools, MAX = 4;
      var inTk = S.tk.slice();
      el.innerHTML = '<p class="kicker">' + kick("toolkit") + '</p><h2>Build your resilience toolkit</h2><p class="lead">Which tools would you really use? Drag <b>4</b> into your toolkit, or tap a tool then tap the toolkit. Tap or drag a tool back out to swap it.</p>' +
        '<div class="dd-wrap" id="dd"><div class="pool" id="pool" data-drop="pool">' + T.map(function (t, i) { return inTk.indexOf(i) < 0 ? chipHtml(t, i) : ""; }).join("") + '</div>' +
        '<div class="toolbox" id="tbox" data-drop="tk" tabindex="0"><h3><span>&#129520; My resilience toolkit</span><span id="tkc"></span></h3><div class="drop" id="tkd">' + inTk.map(function (i) { return chipHtml(T[i], i); }).join("") + '</div></div></div>' +
        '<div class="panel" id="tkn" style="display:none"><h3>Reflect (optional)</h3><label for="tkn_i" class="hint">When will you reach for your toolkit? For example, "when a rush order lands".</label><textarea id="tkn_i" class="tknote" maxlength="100"></textarea></div>';
      function upd() {
        $("#tkc").textContent = inTk.length + " / " + MAX; var full = inTk.length === MAX;
        $("#tkn").style.display = full ? "block" : "none";
        if (full) complete("toolkit"); else uncomplete("toolkit");
        S.tk = inTk.slice(); save();
      }
      $("#tkn_i").value = S.tkNote; $("#tkn_i").addEventListener("input", function (e) { S.tkNote = e.target.value; save(); });
      dragSetup($("#dd"), function (chip, box) {
        var k = +chip.dataset.k, where = box.dataset.drop, was = inTk.indexOf(k) >= 0;
        if (where === "tk") { if (was) return; if (inTk.length >= MAX) { chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); return; } inTk.push(k); $("#tkd").appendChild(chip); }
        else { if (!was) return; inTk.splice(inTk.indexOf(k), 1); $("#pool").appendChild(chip); }
        chip.classList.add("good"); setTimeout(function () { chip.classList.remove("good"); }, 450); upd();
        if (inTk.length === MAX) confetti(25);
      });
      upd();
    },
    targets: function (el) {
      var sg = C.suggestions.slice();
      if (S.assess.every(function (v) { return v > 0; })) {
        var A = C.assess, sc = A.areas.map(function (a, ai) { return { a: a, v: A.q.reduce(function (s2, q, i) { return s2 + (q.a === ai ? S.assess[i] : 0); }, 0) }; }).sort(function (x, y) { return x.v - y.v; });
        var per = []; sc.slice(0, 2).forEach(function (t) { per.push(t.a.tips[0], t.a.tips[1]); });
        sg = per.concat(sg.slice(0, 2));
      }
      el.innerHTML = '<p class="kicker">' + kick("targets") + '</p><h2>Set your 3 self-targets</h2><p class="lead">Choose three small, specific things you will do to build your resilience over the next month. Type your own, or tap a suggestion to start you off' + (sg.length === 6 && S.assess.every(function (v) { return v > 0; }) ? " (the first four come from your self-check)" : "") + '.</p><div class="panel" id="tpanel"></div>' +
        '<div class="panel"><h3>Ideas to get you started</h3><div class="sugg" id="sugg">' + sg.map(function (s, i) { return '<button type="button" data-s="' + i + '">+ ' + esc(s) + "</button>"; }).join("") + '</div><p class="hint" style="margin:10px 0 0">Tip: a good target says what you will do and how often.</p></div>';
      var tp = $("#tpanel"), ph = ["e.g. I will take my full break away from my workstation every shift", "e.g. I will say thank you to one colleague each day", "e.g. I will ask for help as soon as I feel stuck"];
      tp.innerHTML = [0, 1, 2].map(function (i) {
        return '<div class="target" id="tg' + i + '"><div class="tn">' + (i + 1) + '</div><div><label for="t' + i + '">My target ' + (i + 1) + '</label><textarea id="t' + i + '" maxlength="140" placeholder="' + esc(ph[i]) + '">' + esc(S.targets[i]) + '</textarea><div class="cc" id="cc' + i + '"></div></div></div>';
      }).join("");
      function chk() {
        var all = true;
        for (var i = 0; i < 3; i++) {
          var v = S.targets[i].trim(), ok = v.length >= 8; if (!ok) all = false;
          $("#tg" + i).classList.toggle("ok", ok); $("#cc" + i).textContent = S.targets[i].length + " / 140" + (v.length > 0 && !ok ? " · a little more detail please" : "");
        }
        if (all) complete("targets"); else uncomplete("targets");
      }
      [0, 1, 2].forEach(function (i) {
        $("#t" + i).addEventListener("input", function (e) { S.targets[i] = e.target.value; chk(); save(); });
      });
      $$("[data-s]", el).forEach(function (b) {
        b.onclick = function () {
          var i = S.targets.findIndex(function (t) { return !t.trim(); });
          if (i < 0) i = 2;
          S.targets[i] = sg[+b.dataset.s]; $("#t" + i).value = S.targets[i]; chk(); save();
        };
      });
      chk();
    },
    support: function (el) {
      var K = C.convo;
      el.innerHTML = '<p class="kicker">' + kick("support") + '</p><h2>Supporting colleagues</h2><p class="lead">You don\'t need to be an expert to make a difference. A simple, kind conversation can be a turning point, whether you\'re a colleague or a manager. Use <b>Notice, Ask, Listen, Signpost</b>. Tap each step.</p><div class="counter" id="ccount"></div>' +
        '<div class="grid2" id="cgrid">' + K.map(function (k, i) { return '<button type="button" class="habit' + (S.convo[i] ? " open" : "") + '" data-c="' + i + '"><span class="hn">STEP ' + (i + 1) + '</span><span class="ht">' + esc(k.t) + '</span><span class="hb">' + esc(k.b) + '</span><span class="tap">Tap to open</span></button>'; }).join("") + '</div>' +
        '<div class="mgrbox"><h3>If you manage people</h3><ul style="margin:6px 0 0;padding-left:18px">' + C.mgr.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + '</ul></div>' +
        '<div class="support" style="margin-top:16px"><b>Remember:</b> you are not a counsellor. If someone may be in danger, or you are worried about their safety, get help straight away and tell your manager or HR.</div>';
      function upd() {
        var n = K.filter(function (k, i) { return S.convo[i]; }).length;
        $("#ccount").innerHTML = K.map(function (k, i) { return '<span class="dot' + (S.convo[i] ? " on" : "") + '"></span>'; }).join("") + "&nbsp; " + n + " of 4 explored";
        if (n === 4) complete("support");
      }
      $$("[data-c]", el).forEach(function (b) { b.onclick = function () { S.convo[b.dataset.c] = true; b.classList.add("open"); upd(); save(); }; });
      upd();
    },
    say: function (el) { bucketGame(el, C.say, "say", "Listening, asking openly and signposting are the heart of a supportive conversation."); },
    quiz: function (el) {
      if (S.passed && !Q) {
        el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><h2>Quiz complete</h2><div class="panel"><p>You passed with 100%. Well done.</p><button class="btn btn-ghost" id="qre">Practise again</button></div>';
        $("#qre").onclick = function () { startQuiz(); drawQuiz(el); };
        return;
      }
      if (!Q) startQuiz();
      drawQuiz(el);
    },
    finish: function (el) {
      var plan = S.targets.map(function (t, i) { return "<li><b>" + (i + 1) + "</b><span>" + esc(t) + "</span></li>"; }).join("");
      var tk = S.tk.map(function (i) { return "<span>" + esc(C.tools[i]) + "</span>"; }).join("");
      el.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">Module passed</p><div class="bigscore">100<small>%</small></div><h2>You\'re building resilience. Well done!</h2><p>Your result has been recorded. Now take your plan away and put it into practice.</p></div>' +
        '<div class="plan"><h3>My resilience action plan</h3><h4>My three self-targets</h4><ol>' + plan + '</ol>' + (tk ? '<h4>My resilience toolkit</h4><div class="tkl">' + tk + "</div>" : "") + (S.tkNote.trim() ? '<h4>I\'ll reach for it</h4><p style="margin:0;color:var(--ink);font-weight:600">' + esc(S.tkNote) + "</p>" : "") + '<p style="margin:16px 0 14px" class="hint">Tip: tell a colleague or your manager what you\'re working on, and check back in a month.</p>' +
        '<div class="plan-actions"><button class="btn btn-primary" id="pPrint">Print / save as PDF</button><button class="btn btn-dark" id="pDown">Download as text file</button></div></div>' +
        '<div class="support"><b>Support is there when you need it.</b> If things feel too much, talk to your line manager or HR in confidence, and use the wellbeing support your company offers. If you ever feel unsafe or in crisis, call 999, or call Samaritans free on 116 123, 24 hours a day.</div>' +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/design.jpg)"></div><div class="txt"><h3>Thank you</h3><p>Small habits, practised often, build strong people and a strong team. Press Finish when you\'re done.</p></div></div>';
      complete("finish"); buildPrint(); $("#pPrint").onclick = doPrint; $("#pDown").onclick = doDownload; confetti(70);
    }
  };

  function bucketGame(el, D, id, endMsg) {
    var B = D.buckets || [{ id: "a", name: "\u2713 " + D.a.name, sub: D.a.sub, cls: D.a.cls }, { id: "b", name: "\u2717 " + D.b.name, sub: D.b.sub, cls: D.b.cls }];
    var total = D.items.length, n = 0, first = 0, tried = {};
    el.innerHTML = '<p class="kicker">' + kick(id) + "</p><h2>" + D.title + "</h2><p class=\"lead\">" + D.intro + '</p><div class="score-strip"><div class="meter"><i id="mt"></i></div><div class="stars" id="st"></div></div><div class="dd-wrap" id="dd">' +
      '<div class="pool" id="pool">' + shuffle(D.items.map(function (it, i) { return { it: it, i: i }; })).map(function (o) { return chipHtml(o.it.t, o.i); }).join("") + "</div>" +
      '<div class="buckets' + (B.length === 3 ? " n3" : "") + '">' + B.map(function (b) { return '<div class="bucket ' + b.cls + '" data-drop="' + b.id + '" tabindex="0"><h3>' + b.name + '</h3><div class="sub">' + b.sub + '</div><div class="drop"></div></div>'; }).join("") + '</div></div><div class="fb" id="fb">Drag a card into a box, or tap a card then tap a box.</div>';
    function upd() { $("#mt").style.width = n / total * 100 + "%"; $("#st").innerHTML = stars(first, total); }
    dragSetup($("#dd"), function (chip, box) {
      var it = D.items[+chip.dataset.k], fb = $("#fb");
      if (it.k === box.dataset.drop) {
        box.querySelector(".drop").appendChild(chip); chip.classList.add("placed", "good"); chip.removeAttribute("tabindex");
        n++; if (!tried[chip.dataset.k]) first++; fb.className = "fb good"; fb.textContent = it.w; upd();
        if (n === total) { fb.textContent = "All sorted! " + first + " of " + total + " first time. " + endMsg; confetti(40); complete(id); }
      } else { tried[chip.dataset.k] = true; chip.classList.add("shake"); setTimeout(function () { chip.classList.remove("shake"); }, 450); fb.className = "fb bad"; fb.textContent = "Not quite. Have another think and try another box."; }
    });
    upd();
  }

  /* ---------- Quiz ---------- */
  function startQuiz() {
    Q = { i: 0, ans: [], right: 0, order: C.quiz.map(function (q) { return shuffle(q.o.map(function (t, k) { return k; })); }), fin: false, locked: false };
  }
  function drawQuiz(el) {
    var T = C.quiz.length;
    if (Q.fin) { return drawQuizEnd(el); }
    var q = C.quiz[Q.i], ord = Q.order[Q.i], L = "ABCD";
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
    G.setValue("cmi.core.score.raw", String(pct));
    if (pct === 100) { S.passed = true; G.setValue("cmi.core.lesson_status", "passed"); S.done.quiz = true; confetti(90); }
    else if (!S.passed) G.setValue("cmi.core.lesson_status", "incomplete");
    save(true); renderNav(); updateDock();
  }
  function drawQuizEnd(el) {
    var T = C.quiz.length, pct = Math.round(Q.right / T * 100), pass = pct === 100;
    var missed = C.quiz.map(function (q, i) { return Q.ans[i] ? "" : "<li><b>" + esc(q.q) + "</b><br>" + esc(q.o[q.c]) + "</li>"; }).join("");
    el.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">' + (pass ? "Passed" : "Nearly there") + '</p><div class="bigscore">' + pct + "<small>%</small></div><h2>" + (pass ? "Perfect score. You passed!" : Q.right + " of " + T + " correct. You need 100% to pass") + "</h2><p>" +
      (pass ? "Press Continue to see your action plan." : "No problem. Have a look at the answers below and try again. You can retry as many times as you like.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>');
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- Print / download ---------- */
  function learnerName() {
    var n = G.getValue("cmi.core.student_name") || ""; if (n.indexOf(",") > -1) { var p = n.split(","); n = p[1].trim() + " " + p[0].trim(); } return n;
  }
  function today() { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function buildPrint() {
    $("#printSheet").innerHTML = '<div class="ph"><img src="assets/logo.svg" alt="G&amp;O Springs"><div style="text-align:right;font-weight:700">Building Resilience<br><span style="font-weight:500;font-size:13px">' + today() + '</span></div></div><h1>My resilience action plan</h1>' +
      '<div class="row"><b>Name:</b> ' + (learnerName() ? esc(learnerName()) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + "</div><div class=\"row\">My three self-targets for the next month:</div>" +
      S.targets.map(function (t, i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(t) + "</div>"; }).join("") +
      (S.tk.length ? '<div class="row" style="margin-top:16px"><b>My resilience toolkit:</b> ' + S.tk.map(function (i) { return esc(C.tools[i]); }).join(" &nbsp;&bull;&nbsp; ") + "</div>" + (S.tkNote.trim() ? '<div class="row"><b>I\'ll reach for it:</b> ' + esc(S.tkNote) + "</div>" : "") : "") +
      '<div class="row" style="margin-top:22px"><b>Check-in date with my manager or a colleague:</b><div class="line"></div></div><div class="row"><b>How am I getting on? Notes:</b><div class="line"></div><div class="line"></div><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function doDownload() {
    var txt = "G&O Springs - Building Resilience\nMy resilience action plan\n" + (learnerName() ? "Name: " + learnerName() + "\n" : "") + "Date: " + today() + "\n\nMy three self-targets for the next month:\n\n" +
      S.targets.map(function (t, i) { return (i + 1) + ". " + t; }).join("\n\n") + "\n\n" + (S.tk.length ? "My resilience toolkit:\n" + S.tk.map(function (i) { return "- " + C.tools[i]; }).join("\n") + (S.tkNote.trim() ? "\nI'll reach for it: " + S.tkNote : "") + "\n\n" : "") + "Check-in date: ____________________\n";
    var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-Resilience-Plan.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-Resilience-Plan.txt"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- Confetti ---------- */
  function confetti(n) {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#fff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.border = "1px solid rgba(0,0,0,.15)"; b.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; b.style.animationDelay = Math.random() * .5 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { l.remove(); }, 4200);
  }

  /* ---------- Boot ---------- */
  function drawSection() { clearSel(); draw[SECS[S.sec].id]($("#stage")); updateDock(); }
  function init() {
    G.initialize();
    var raw = G.getValue("cmi.suspend_data"); if (raw) unpack(raw);
    if (S.passed) { S.done.quiz = true; }
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); });
    $("#btnBack").onclick = function () { go(S.sec - 1); };
    $("#btnNext").onclick = function () {
      if (SECS[S.sec].id === "finish") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result is saved. You can close this window."; $("#btnNext").disabled = true; return; }
      go(S.sec + 1);
    };
    window.addEventListener("beforeprint", buildPrint);
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { G.finish(); });
    if (SECS[S.sec].id === "finish" && !S.passed) S.sec = 14;
    renderNav(); drawSection(); renderNav();
    window.GO_STATE = S; // exposed for test harness only
  }
  init();
})();
