/* G&O Springs — Managing Performance player */
(function () {
  "use strict";
  var C = window.GO_CONTENT, G = window.GOScorm;
  var SECS = [
    { id: "welcome", l: "Welcome" }, { id: "honest", l: "Honest start" }, { id: "cycle", l: "The cycle" },
    { id: "sc_cell", l: "Cell 3" }, { id: "dash", l: "Read the dashboard" }, { id: "sc_monday", l: "Third Monday" },
    { id: "sc_better", l: "\u201cDo better\u201d" }, { id: "smart", l: "SMART or not?" }, { id: "convo", l: "The conversation" },
    { id: "quiz", l: "Quiz" }, { id: "again", l: "Look again" }, { id: "commit", l: "My commitments" }
  ];
  var NR = C.rate.length;
  var S = { sec: 0, done: {}, r0: z(NR), r1: z(NR), cyc: {}, sc: { cell: [-1, -1], monday: [-1, -1], better: [-1, -1] }, rf: { cell: "", monday: "", better: "" },
    dash: 0, smart: 0, bld: [-1, -1, -1, -1, -1], cv: 0, passed: false, attempts: 0, best: 0,
    cm: { name: "", start: "", stop: "", keep: "", a: ["", "", ""], d: ["", "", ""] } };
  var Q = null, saveT = null, timers = [];
  function z(n) { var a = []; for (var i = 0; i < n; i++) a.push(0); return a; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function clearTimers() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; }

  /* ---------- SCORM persistence ---------- */
  function pack() {
    var d = ""; for (var i = 0; i < SECS.length; i++) d += S.done[SECS[i].id] ? "1" : "0";
    var cy = ""; for (i = 0; i < C.cycle.length; i++) cy += S.cyc[i] ? "1" : "0";
    var o = { s: S.sec, d: d, r0: S.r0.join(""), r1: S.r1.join(""), cy: cy, sc: [S.sc.cell, S.sc.monday, S.sc.better], rf: [S.rf.cell, S.rf.monday, S.rf.better],
      ds: S.dash, sm: S.smart, bl: S.bld, cv: S.cv, p: S.passed ? 1 : 0, a: S.attempts, b: S.best, cm: S.cm };
    var out = JSON.stringify(o);
    if (out.length > 4000) { o.rf = o.rf.map(function (t) { return t.slice(0, 150); }); out = JSON.stringify(o); }
    return out;
  }
  function unpack(raw) {
    try {
      var o = JSON.parse(raw); if (!o) return;
      S.sec = Math.min(o.s || 0, SECS.length - 1);
      for (var i = 0; i < SECS.length; i++) if (o.d && o.d.charAt(i) === "1") S.done[SECS[i].id] = true;
      if (o.r0 && o.r0.length === NR) S.r0 = o.r0.split("").map(Number);
      if (o.r1 && o.r1.length === NR) S.r1 = o.r1.split("").map(Number);
      for (i = 0; i < (o.cy || "").length; i++) if (o.cy.charAt(i) === "1") S.cyc[i] = true;
      if (o.sc && o.sc.length === 3) { S.sc.cell = o.sc[0]; S.sc.monday = o.sc[1]; S.sc.better = o.sc[2]; }
      if (o.rf && o.rf.length === 3) { S.rf.cell = o.rf[0] || ""; S.rf.monday = o.rf[1] || ""; S.rf.better = o.rf[2] || ""; }
      S.dash = o.ds || 0; S.smart = o.sm || 0; if (o.bl && o.bl.length === 5) S.bld = o.bl; S.cv = o.cv || 0;
      S.passed = !!o.p; S.attempts = o.a || 0; S.best = o.b || 0;
      if (o.cm) { for (var k in S.cm) if (o.cm[k] != null) S.cm[k] = o.cm[k]; }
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
    honest: "Rate all six statements honestly to continue", cycle: "Open all five stages to continue",
    sc_cell: "Make both decisions and write your reflection", sc_monday: "Make both decisions and write your reflection", sc_better: "Make both decisions and write your reflection",
    dash: "Solve all three dashboards to continue", smart: "Finish the quick-fire round and build the objective", convo: "Score 40 or more out of 50 to continue",
    quiz: "Answer all 10 questions correctly to pass", again: "Re-rate all six statements to continue", commit: "Fill in Start, Stop, Keep and your 3 dated actions"
  };
  function updateDock() {
    var id = SECS[S.sec].id, ok = !!S.done[id];
    $("#btnBack").disabled = S.sec === 0;
    var nx = $("#btnNext");
    nx.textContent = id === "welcome" ? "Let's start" : id === "commit" ? "Finish" : "Continue";
    nx.disabled = !ok;
    $("#dockNote").textContent = ok ? "" : (NOTES[id] || "");
  }
  function complete(id) { if (!S.done[id]) { S.done[id] = true; save(true); } renderNav(); updateDock(); }
  function uncomplete(id) { if (S.done[id]) { delete S.done[id]; save(); renderNav(); updateDock(); } }
  function go(i) {
    if (i < 0 || i >= SECS.length || !unlocked(i)) return;
    S.sec = i; renderNav(); drawSection(); window.scrollTo(0, 0); save();
  }
  function kick(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return "Section " + (i + 1) + " of " + SECS.length + " &middot; " + SECS[i].l; return ""; }
  function confetti(n) {
    var l = document.createElement("div"); l.className = "confetti-layer"; var cols = ["#C60231", "#1D1D1B", "#fff", "#B2B2B2", "#9E0227"];
    for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.className = "confetti-bit"; b.style.left = Math.random() * 100 + "%"; b.style.background = cols[i % cols.length]; b.style.border = "1px solid rgba(0,0,0,.15)"; b.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; b.style.animationDelay = Math.random() * .5 + "s"; l.appendChild(b); }
    document.body.appendChild(l); setTimeout(function () { l.remove(); }, 4200);
  }
  function stars(n, t) { var s = ""; for (var i = 0; i < t; i++) s += i < n ? "&#9733;" : "&#9734;"; return s; }
  function pop(el, txt, cls) { var p = document.createElement("span"); p.className = "pts-pop " + (cls || ""); p.textContent = txt; el.appendChild(p); setTimeout(function () { p.remove(); }, 1100); }

  /* ---------- Sliders (honest start & look again) ---------- */
  function sliders(key) {
    return C.rate.map(function (t, i) {
      var v = S[key][i];
      return '<div class="slider-row' + (v ? "" : " un") + '"><div class="st">' + (i + 1) + ". How often do I really&hellip; " + esc(t.charAt(0).toLowerCase() + t.slice(1)) + '?</div><div class="sr"><small>Never</small><input type="range" min="1" max="5" step="1" value="' + (v || 3) + '" data-i="' + i + '" aria-label="' + esc(t) + '"><small>Always</small><span class="val">' + (v ? C.scale[v - 1] : "Not rated") + "</span></div></div>";
    }).join("");
  }
  function bindSliders(el, key, onAll) {
    $$("input[type=range]", el).forEach(function (r) {
      var f = function () { var i = +r.dataset.i, v = +r.value; S[key][i] = v; var row = r.closest(".slider-row"); row.classList.remove("un"); row.querySelector(".val").textContent = C.scale[v - 1]; save(); if (S[key].indexOf(0) < 0) onAll(); };
      r.addEventListener("input", f); r.addEventListener("change", f);
      r.addEventListener("pointerdown", function () { if (!S[key][+r.dataset.i]) setTimeout(f, 0); });
      r.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && !S[key][+r.dataset.i]) { e.preventDefault(); f(); } });
    });
  }
  function avg(a) { var s = 0; a.forEach(function (x) { s += x; }); return a.length ? s / a.length : 0; }

  /* ---------- Charts ---------- */
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  function chartSvg(D, ov) {
    var W = 720, H = 300, L = 46, B = 40, T = 22, n = D.vals.length, max = D.kind === "out" ? 1400 : D.kind === "scrap" ? 7 : 6;
    var bw = (W - L - 10) / n, s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(D.title) + '">';
    var y = function (v) { return H - B - (v / max) * (H - B - T); };
    var ticks = D.kind === "out" ? [0, 400, 800, 1200] : D.kind === "scrap" ? [0, 2, 4, 6] : [0, 2, 4, 6];
    ticks.forEach(function (t) { s += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + y(t) + '" y2="' + y(t) + '" stroke="#E3E3E0"/><text x="' + (L - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end" class="ax">' + (D.kind === "out" ? t.toLocaleString("en-GB") : t + (D.kind === "scrap" ? "%" : "")) + "</text>"; });
    if (D.target) s += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + y(D.target) + '" y2="' + y(D.target) + '" stroke="#1D1D1B" stroke-dasharray="6 5" stroke-width="1.5"/><text x="' + (W - 8) + '" y="' + (y(D.target) - 6) + '" text-anchor="end" class="ax b">Target</text>';
    for (var i = 0; i < n; i++) {
      var v = D.vals[i], x = L + i * bw + bw * 0.16, w = bw * 0.68, h = (v / max) * (H - B - T), col = "#C60231";
      if (ov.who && D.who) col = D.who.charAt(i) === "A" ? "#1D1D1B" : "#9A9A96";
      s += '<g class="barg" data-b="' + i + '" tabindex="0" style="animation-delay:' + (i * 30) + 'ms"><rect class="bar-r" x="' + x + '" y="' + (H - B - h) + '" width="' + w + '" height="' + h + '" rx="3" fill="' + col + '"/>';
      if (ov.split && D.split && D.split[i]) { var hs = (D.split[i] / max) * (H - B - T); s += '<rect x="' + x + '" y="' + (H - B - hs) + '" width="' + w + '" height="' + hs + '" rx="3" fill="#1D1D1B"/><text x="' + (x + w / 2) + '" y="' + (H - B - hs / 2 + 4) + '" text-anchor="middle" class="ax w">1 person</text>'; }
      if (ov.co && D.mark && D.mark.indexOf(i) > -1) s += '<path class="tri" d="M' + (x + w / 2 - 8) + " " + (H - B - h - 18) + " l16 0 l-8 12z\" fill=\"#1D1D1B\"/>";
      s += "</g>";
      var lab = D.labels ? D.labels[i] : DAYS[i % 5].charAt(0);
      s += '<text x="' + (x + w / 2) + '" y="' + (H - B + 16) + '" text-anchor="middle" class="ax">' + lab + "</text>";
      if (!D.labels && i % 5 === 0) s += '<text x="' + (x + w / 2) + '" y="' + (H - B + 32) + '" text-anchor="start" class="ax b">Week ' + (i / 5 + 1) + "</text>";
    }
    return s + "</svg>";
  }
  function barInfo(D, i) {
    var lab = D.labels ? D.labels[i] : "Week " + (Math.floor(i / 5) + 1) + ", " + DAYS[i % 5];
    var v = D.kind === "out" ? D.vals[i].toLocaleString("en-GB") + " springs" : D.kind === "scrap" ? D.vals[i] + "% scrap" : D.vals[i] + " days absent";
    var extra = "";
    if (D.who) extra += " &middot; Run by " + (D.who.charAt(i) === "A" ? "Dan" : "Lee");
    if (D.mark && D.kind === "out") extra += D.mark.indexOf(i) > -1 ? " &middot; Changeover day" : "";
    if (D.split && D.split[i]) extra += " &middot; " + D.split[i] + " of these are the same person";
    return "<b>" + lab + ":</b> " + v + extra;
  }

  /* ---------- Screens ---------- */
  var draw = {
    welcome: function (el) {
      el.innerHTML = '<div class="hero"><div class="hero-copy"><p class="kicker">Management &amp; Leadership pathway &middot; Module 5</p><h1 class="display">Managing Performance</h1>' +
        '<p class="lead">Great performance doesn\'t happen by accident. It comes from clear objectives, honest data, fair conversations and follow-up. This is your first step. Be honest with yourself as you go.</p>' +
        '<div class="chips-row"><span class="tag">About 20 minutes</span><span class="tag">3 real G&amp;O scenarios</span><span class="tag">3 games</span><span class="tag">10-question quiz</span><span class="tag">My commitments</span></div></div>' +
        '<div class="hero-img" style="background-image:url(assets/img/hall.jpg)"></div></div>' +
        '<div class="grid3"><div class="icard"><div class="n">1</div><h3>Rate yourself</h3><p>Start with an honest look at how you manage performance today. You\'ll come back to it at the end.</p></div>' +
        '<div class="icard"><div class="n">2</div><h3>Decide and play</h3><p>Make calls in real situations from the factory floor and the office. Read dashboards, fix objectives and run a performance conversation.</p></div>' +
        '<div class="icard"><div class="n">3</div><h3>Commit</h3><p>Leave with Start, Stop and Keep doing, plus 3 dated actions to take to your next one-to-one with your manager.</p></div></div>' +
        '<div class="photo-band"><div class="img" style="background-image:url(assets/img/team.jpg)"></div><div class="txt"><h3>What this module covers</h3><ul><li>Setting objectives that mean something</li><li>Monitoring performance with real data</li><li>Managing attendance and conduct fairly</li><li>Performance conversations that change things</li><li>Using data to make decisions</li></ul></div></div>';
      complete("welcome");
    },
    honest: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("honest") + '</p><h2>An honest start</h2><p class="lead">Nobody sees this but you. Rate how often you <b>really</b> do each of these today, not how often you\'d like to. You\'ll rate yourself again at the end.</p>' +
        '<div class="panel">' + sliders("r0") + '</div><div class="reveal" id="hrv" style="display:none"></div>';
      var show = function () { var r = $("#hrv"), lo = S.r0.indexOf(Math.min.apply(null, S.r0)); r.style.display = "block"; r.innerHTML = "<p><b>Thank you for being honest.</b> Your lowest score is on <b>&ldquo;" + esc(C.rate[lo].toLowerCase()) + "&rdquo;</b>. Keep that in mind as you go. The scenarios ahead will test it.</p>"; complete("honest"); };
      bindSliders(el, "r0", show); if (S.r0.indexOf(0) < 0) show();
    },
    cycle: function (el) {
      var N = C.cycle.length, cx = 170, cy = 170, R = 118;
      var svg = '<svg class="cyc-svg" viewBox="0 0 340 340" aria-hidden="false"><circle cx="170" cy="170" r="' + R + '" fill="none" stroke="#E3E3E0" stroke-width="16"/><circle class="cyc-ring" cx="170" cy="170" r="' + R + '" fill="none" stroke="#C60231" stroke-width="16" stroke-dasharray="' + (2 * Math.PI * R) + '" stroke-dashoffset="' + (2 * Math.PI * R) + '" transform="rotate(-90 170 170)"/>';
      C.cycle.forEach(function (c, i) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / N, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        svg += '<g class="cyc-node" data-c="' + i + '" tabindex="0" role="button" aria-label="' + c.t + '"><circle cx="' + x + '" cy="' + y + '" r="34"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle">' + c.t + "</text></g>";
      });
      svg += '<text x="170" y="164" text-anchor="middle" class="cyc-mid">Performance</text><text x="170" y="186" text-anchor="middle" class="cyc-mid s">a cycle, not an event</text></svg>';
      el.innerHTML = '<p class="kicker">' + kick("cycle") + '</p><h2>Performance is a cycle, not a once-a-year event</h2><p class="lead">Most performance problems start with a gap in one of these five stages. Tap each stage to open it, and answer the question honestly in your head.</p>' +
        '<div class="cyc-wrap"><div>' + svg + '</div><div class="zinfo" id="cinfo"><h3>Tap a stage to start</h3><p>Set &rarr; Monitor &rarr; Feedback &rarr; Support &rarr; Review, then round again.</p></div></div>' +
        '<div class="panel" style="margin-top:16px"><h3>Using data to decide: three questions before you act</h3><div class="grid3 q3"><div><b>1</b> What does the data <em>actually</em> show?</div><div><b>2</b> Is it a pattern or a one-off?</div><div><b>3</b> What else could explain it?</div></div><p class="hint" style="margin:10px 0 0">Feelings and corridor comments are a reason to look, not a reason to act.</p></div>';
      function upd() { var n = 0; for (var i = 0; i < N; i++) if (S.cyc[i]) n++; var ring = $(".cyc-ring"), L = 2 * Math.PI * R; ring.style.strokeDashoffset = L - L * n / N; $$(".cyc-node").forEach(function (g) { g.classList.toggle("seen", !!S.cyc[+g.dataset.c]); }); if (n === N) complete("cycle"); }
      function open(i) { var c = C.cycle[i]; S.cyc[i] = true; $$(".cyc-node").forEach(function (g) { g.classList.toggle("on", +g.dataset.c === i); }); $("#cinfo").innerHTML = '<b>Stage ' + (i + 1) + " &middot; " + c.t + "</b><h3>" + esc(c.h) + "</h3><p>" + esc(c.b) + '</p><b>Ask yourself</b><p><em>' + esc(c.q) + "</em></p>"; $("#cinfo").classList.remove("anim"); void $("#cinfo").offsetWidth; $("#cinfo").classList.add("anim"); save(); upd(); }
      $$(".cyc-node").forEach(function (g) { g.addEventListener("click", function () { open(+g.dataset.c); }); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(+g.dataset.c); } }); });
      upd();
    },
    sc_cell: function (el) { scenario(el, 0); }, sc_monday: function (el) { scenario(el, 1); }, sc_better: function (el) { scenario(el, 2); },
    dash: function (el) { dashGame(el); },
    smart: function (el) { smartGame(el); },
    convo: function (el) { convoGame(el); },
    quiz: function (el) { if (!Q) startQuiz(); drawQuiz(el); },
    again: function (el) {
      el.innerHTML = '<p class="kicker">' + kick("again") + '</p><h2>Look again: be honest</h2><p class="lead">Same six statements as the start. Now that you\'ve worked through the scenarios and games, how often do you <b>really</b> do each one?</p><div class="panel">' + sliders("r1") + '</div><div id="cmp"></div>';
      function show() {
        var rows = C.rate.map(function (t, i) { var a = S.r0[i], b = S.r1[i], d = b - a; return '<div class="cmp-row"><div class="ct">' + esc(t) + '</div><div class="cbars"><div class="cb"><span>Start</span><div class="t"><i class="g" style="width:' + a * 20 + '%"></i></div><em>' + C.scale[a - 1] + '</em></div><div class="cb"><span>Now</span><div class="t"><i style="width:' + b * 20 + '%"></i></div><em>' + C.scale[b - 1] + "</em></div></div>" + '<div class="cd ' + (d < 0 ? "dn" : d > 0 ? "up" : "") + '">' + (d > 0 ? "+" + d : d) + "</div></div>"; }).join("");
        var down = S.r1.some(function (b, i) { return b < S.r0[i]; });
        var lo = S.r1.indexOf(Math.min.apply(null, S.r1));
        $("#cmp").innerHTML = '<div class="panel cmp"><h3>Before and after</h3>' + rows + '</div><div class="reveal"><p>' + (down ? "<b>Some of your scores went down. That's a good sign.</b> It usually means you're now seeing your habits more clearly. That's where real change starts. " : "<b>Thanks for re-rating.</b> ") + "Your biggest opportunity looks like <b>&ldquo;" + esc(C.rate[lo].toLowerCase()) + "&rdquo;</b>. Build one of your commitments around it on the next page.</p></div>";
        complete("again");
      }
      bindSliders(el, "r1", show); if (S.r1.indexOf(0) < 0) show();
    },
    commit: function (el) { commitPage(el); }
  };

  /* ---------- Branching scenarios ---------- */
  function scenario(el, n) {
    var D = C.scenarios[n], id = "sc_" + D.id, ch = S.sc[D.id], RL = ["Poor choice", "Partly there", "Strong choice"], RC = ["wrong", "ok", "right"], EC = ["bad", "ok", "good"];
    var orders = D.steps.map(function (st) { return shuffle(st.o.map(function (o, k) { return k; })); });
    function render() {
      var h = '<p class="kicker">' + kick(id) + '</p><div class="scn-head"><div class="sit-pic" style="background-image:url(assets/img/' + D.img + ')"></div><div><span class="scn-tag">' + D.tag + "</span><span class=\"scn-tag dark\">Scenario " + (n + 1) + " of 3</span><h2 style=\"margin-top:10px\">" + esc(D.title) + '</h2><p class="sit-text">' + esc(D.setup) + "</p></div></div>";
      for (var s = 0; s < D.steps.length; s++) {
        if (s > 0 && ch[s - 1] < 0) break;
        var st = D.steps[s], picked = ch[s];
        h += '<div class="panel step"><div class="q-count">Decision ' + (s + 1) + " of " + D.steps.length + '</div><div class="q-text">' + esc(st.q) + '</div><div class="opts">' +
          orders[s].map(function (k, j) { var o = st.o[k], cls = picked < 0 ? "" : picked === k ? " " + RC[o.r] : " dim"; return '<button type="button" class="opt' + cls + '" data-s="' + s + '" data-k="' + k + '"' + (picked >= 0 ? " disabled" : "") + '><span class="l">' + "ABC"[j] + "</span>" + esc(o.t) + "</button>"; }).join("") + "</div>";
        if (picked >= 0) { var po = st.o[picked]; h += '<div class="explain ' + EC[po.r] + '"><b>' + RL[po.r] + ".</b> " + esc(po.f) + (po.r < 2 ? '<div class="better">Stronger option: ' + esc(st.o.filter(function (o) { return o.r === 2; })[0].t) + "</div>" : "") + "</div>"; }
        h += "</div>";
      }
      if (ch[D.steps.length - 1] >= 0) {
        var score = ch.reduce(function (a, k, s) { return a + D.steps[s].o[k].r; }, 0);
        h += '<div class="outcome"><div class="o-meter"><span>Your path</span><div class="meter"><i style="width:' + score / (D.steps.length * 2) * 100 + '%"></i></div><b>' + (score === 4 ? "Strong" : score >= 2 ? "Mixed" : "Risky") + '</b></div><h3>What good looks like</h3><ul>' + D.key.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("") + '</ul><button type="button" class="btn btn-ghost light" id="replay">Try a different path</button></div>' +
          '<div class="panel reflect"><h3>What would YOU actually do? Be honest.</h3><p class="hint">Not the textbook answer. Think of a time something like this happened in your area. What did you do, and what would you do differently now? This is saved for your commitments page.</p><textarea id="rf" maxlength="300" rows="4" placeholder="Honestly, I would...">' + esc(S.rf[D.id]) + '</textarea><div class="cc" id="rfc"></div></div>';
      }
      el.innerHTML = h;
      $$(".opt", el).forEach(function (b) { b.onclick = function () { var s = +b.dataset.s; ch[s] = +b.dataset.k; save(true); render(); var p = $$(".step", el)[s + 1] || $(".outcome", el); if (p && p.scrollIntoView) try { p.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }; });
      var rp = $("#replay"); if (rp) rp.onclick = function () { for (var i = 0; i < ch.length; i++) ch[i] = -1; orders = D.steps.map(function (st) { return shuffle(st.o.map(function (o, k) { return k; })); }); save(true); render(); window.scrollTo(0, 0); };
      var t = $("#rf"); if (t) { var chk = function () { S.rf[D.id] = t.value; var L = t.value.trim().length; $("#rfc").textContent = L < 20 ? "Write at least 20 characters (" + L + "/20)" : "Saved \u2713"; t.closest(".reflect").classList.toggle("ok", L >= 20); if (L >= 20) complete(id); else uncomplete(id); save(); }; t.addEventListener("input", chk); chk(); }
      updateDock();
    }
    render();
  }

  /* ---------- Game 1: Read the Dashboard ---------- */
  function dashGame(el) {
    var R = 0, total = 0, tries = 0, left = 45, ov = {}, solved = false, TL = 45;
    function intro() {
      el.innerHTML = '<p class="kicker">' + kick("dash") + '</p><div class="game-hero"><div><span class="scn-tag">Game 1</span><h2>Read the Dashboard</h2><p>Three charts. Three tough calls. You have <b>45 seconds</b> a round to spot what the data really shows. Get it right first time for <b>100 points plus a speed bonus</b>. Tap the bars and use the overlay buttons to dig deeper.</p>' +
        (S.dash ? '<p class="best">Your best: <b>' + S.dash + "</b> points</p>" : "") + '<button class="btn btn-primary" id="dgo">Start the game</button></div><div class="game-pic" style="background-image:url(assets/img/team.jpg)"></div></div>';
      $("#dgo").onclick = function () { R = 0; total = 0; round(); };
    }
    function round() {
      clearTimers(); var D = C.dash[R]; tries = 0; left = TL; ov = {}; solved = false;
      var ord = shuffle(D.o.map(function (o, k) { return k; }));
      el.innerHTML = '<p class="kicker">' + kick("dash") + '</p><div class="game-bar"><span class="scn-tag">Round ' + (R + 1) + " of 3</span><div class=\"timer\"><i id=\"tbar\"></i></div><span class=\"tnum\" id=\"tnum\">" + TL + 's</span><span class="score-badge" id="sb">' + total + ' pts</span></div>' +
        '<div class="panel chart-panel"><h3>' + esc(D.title) + '</h3><p class="hint" style="margin:0 0 6px">' + esc(D.sub) + ' Illustrative data.</p><div class="ovl">' + D.overlays.map(function (o) { return '<button type="button" class="tog" data-o="' + o.id + '">' + esc(o.l) + "</button>"; }).join("") + '</div><div id="chart"></div><div class="legend" id="lg"></div><div class="binfo" id="bi">Tap or click any bar for the detail.</div></div>' +
        '<div class="panel"><div class="q-text">' + esc(D.q) + '</div><div class="opts">' + ord.map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + "ABCD"[j] + "</span>" + esc(D.o[k].t) + "</button>"; }).join("") + '</div><div id="dx"></div></div>';
      function paint() {
        $("#chart").innerHTML = chartSvg(D, ov);
        $("#lg").innerHTML = ov.who ? '<span><i style="background:#1D1D1B"></i>Dan</span><span><i style="background:#9A9A96"></i>Lee</span>' : ov.co ? '<span><i class="tri-i"></i>Changeover day</span>' : ov.split ? '<span><i style="background:#1D1D1B"></i>One person</span><span><i style="background:#C60231"></i>Everyone else</span>' : "";
        if (ov.co && ov.who) $("#lg").innerHTML += '<span><i class="tri-i"></i>Changeover day</span>';
        $$(".barg", el).forEach(function (g) { var f = function () { $$(".barg", el).forEach(function (x) { x.classList.remove("hl"); }); g.classList.add("hl"); $("#bi").innerHTML = barInfo(D, +g.dataset.b); }; g.addEventListener("click", f); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } }); });
      }
      paint();
      $$(".tog", el).forEach(function (b) { b.onclick = function () { ov[b.dataset.o] = !ov[b.dataset.o]; b.classList.toggle("on", !!ov[b.dataset.o]); paint(); }; });
      var tk = setInterval(function () { if (solved) return; left = Math.max(0, left - 1); $("#tbar").style.width = left / TL * 100 + "%"; $("#tnum").textContent = left + "s"; if (left <= 10) $("#tnum").classList.add("low"); if (left === 0) { clearInterval(tk); $("#dx").innerHTML = '<div class="explain ok">Time\'s up! No speed bonus this round, but you can still answer.</div>'; } }, 1000);
      timers.push(tk);
      $$(".opt", el).forEach(function (b) {
        b.onclick = function () {
          if (solved) return; var o = D.o[+b.dataset.k]; tries++;
          if (o.c) {
            solved = true; clearTimers(); var pts = tries === 1 ? 100 + left * 2 : 40; total += pts; b.classList.add("right");
            $$(".opt", el).forEach(function (x) { x.disabled = true; }); $("#sb").textContent = total + " pts"; pop($("#sb").parentNode, "+" + pts);
            $("#dx").innerHTML = '<div class="explain good"><b>' + (tries === 1 ? "Nailed it! +" + pts + " points" + (left ? " (including a " + left * 2 + "-point speed bonus)" : "") : "Got there. +" + pts + " points") + ".</b> " + esc(o.f) + '</div><div style="text-align:right;margin-top:12px"><button class="btn btn-primary" id="dn">' + (R < 2 ? "Next round" : "See my score") + "</button></div>";
            if (D.overlays.length) { D.overlays.forEach(function (x) { ov[x.id] = true; }); $$(".tog", el).forEach(function (t) { t.classList.add("on"); }); if (D.kind === "out") ov.who = false, $$('.tog[data-o="who"]', el).forEach(function (t) { t.classList.remove("on"); }); paint(); }
            $("#dn").onclick = function () { if (R < 2) { R++; round(); window.scrollTo(0, 0); } else end(); };
          } else {
            b.classList.add("wrong", "shake"); b.disabled = true; setTimeout(function () { b.classList.remove("shake"); }, 450);
            $("#dx").innerHTML = '<div class="explain bad"><b>Not quite.</b> ' + esc(o.f) + "</div>";
          }
        };
      });
    }
    function end() {
      clearTimers(); if (total > S.dash) S.dash = total; var st = total >= 450 ? 3 : total >= 300 ? 2 : 1;
      el.innerHTML = '<p class="kicker">' + kick("dash") + '</p><div class="result"><p class="kicker" style="color:#f3b3c0">Read the Dashboard</p><div class="bigscore">' + total + '<small> pts</small></div><div class="stars big">' + stars(st, 3) + '</div><h2>' + (st === 3 ? "Data detective!" : st === 2 ? "Good eye" : "Getting there") + '</h2><p>Best score: ' + S.dash + ' points.</p></div>' +
        '<div class="panel" style="margin-top:16px"><h3>What the three charts taught you</h3><ul class="tips"><li><b>Cell 3:</b> it looked like a people problem, but it was a process problem. Look for the pattern.</li><li><b>Cell 1:</b> one bad day isn\'t a trend. Find its cause, and don\'t overhaul a stable process.</li><li><b>Absence:</b> a team-wide email avoids the real, private conversation with one person.</li></ul><button class="btn btn-ghost" id="dre">Play again for a better score</button></div>';
      $("#dre").onclick = function () { R = 0; total = 0; round(); };
      if (st === 3) confetti(60); complete("dash");
    }
    if (S.done.dash) end_view(); else intro();
    function end_view() { intro(); }
  }

  /* ---------- Game 2: SMART or Not? ---------- */
  function smartGame(el) {
    var items, i, score, streak, left, TL = 60, locked;
    function head() { return '<p class="kicker">' + kick("smart") + "</p>"; }
    function intro() {
      el.innerHTML = head() + '<div class="game-hero"><div><span class="scn-tag">Game 2</span><h2>SMART or Not?</h2><p><b>Round 1, quick-fire:</b> 8 objectives, 60 seconds. Is each one SMART or not? Streaks score bonus points. Use the buttons, swipe the card, or press the &larr; and &rarr; keys.</p><p><b>Round 2, fix it:</b> turn Callum\'s &ldquo;do better&rdquo; into a proper objective.</p>' +
        '<div class="smart-key">' + ["Specific", "Measurable", "Achievable", "Relevant", "Time-bound"].map(function (w) { return "<span><b>" + w.charAt(0) + "</b>" + w.slice(1) + "</span>"; }).join("") + "</div>" +
        (S.smart ? '<p class="best">Your best: <b>' + S.smart + "</b> points</p>" : "") + '<button class="btn btn-primary" id="sgo">Start round 1</button>' + (S.smart ? ' <button class="btn btn-ghost" id="sskip">Go to round 2</button>' : "") + '</div><div class="game-pic" style="background-image:url(assets/img/cnc.jpg)"></div></div>';
      $("#sgo").onclick = play; if ($("#sskip")) $("#sskip").onclick = builder;
    }
    function play() {
      clearTimers(); items = shuffle(C.smart); i = 0; score = 0; streak = 0; left = TL; locked = false;
      el.innerHTML = head() + '<div class="game-bar"><span class="scn-tag">Round 1 &middot; Quick-fire</span><div class="timer"><i id="tbar"></i></div><span class="tnum" id="tnum">' + TL + 's</span><span class="score-badge" id="sb">0 pts</span></div>' +
        '<div class="swipe-zone"><div class="sw-count" id="swc"></div><div class="sw-card" id="card" tabindex="0"></div><div class="sw-btns"><button class="btn sw-no" id="bn">&larr; Not SMART</button><span class="streak" id="stk"></span><button class="btn sw-yes" id="by">SMART &rarr;</button></div><div class="fb" id="fb">Is this objective SMART?</div></div>';
      show();
      var tk = setInterval(function () { left = Math.max(0, left - 1); $("#tbar").style.width = left / TL * 100 + "%"; $("#tnum").textContent = left + "s"; if (left <= 10) $("#tnum").classList.add("low"); if (left === 0) finish(); }, 1000); timers.push(tk);
      $("#bn").onclick = function () { ans(0); }; $("#by").onclick = function () { ans(1); };
      var card = $("#card"), sx = null;
      card.addEventListener("pointerdown", function (e) { sx = e.clientX; card.setPointerCapture && card.setPointerCapture(e.pointerId); });
      card.addEventListener("pointermove", function (e) { if (sx == null) return; var dx = e.clientX - sx; card.style.transform = "translateX(" + dx + "px) rotate(" + dx / 20 + "deg)"; });
      card.addEventListener("pointerup", function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; card.style.transform = ""; if (dx > 70) ans(1); else if (dx < -70) ans(0); });
      document.onkeydown = function (e) { if (SECS[S.sec].id !== "smart" || !$("#card")) return; if (e.key === "ArrowRight") ans(1); if (e.key === "ArrowLeft") ans(0); };
    }
    function show() { var c = $("#card"); c.className = "sw-card in"; c.textContent = items[i].t; $("#swc").textContent = "Objective " + (i + 1) + " of " + items.length; }
    function ans(k) {
      if (locked || !items[i]) return; locked = true; var it = items[i], ok = it.k === k, c = $("#card"), fb = $("#fb");
      if (ok) { streak++; var pts = 100 + (streak > 1 ? (streak - 1) * 20 : 0); score += pts; pop($("#sb").parentNode, "+" + pts); fb.className = "fb good"; fb.textContent = "\u2713 " + it.w; c.classList.add(k ? "out-r" : "out-l"); }
      else { streak = 0; fb.className = "fb bad"; fb.textContent = "\u2717 " + it.w; c.classList.add("shake", k ? "out-r" : "out-l"); }
      $("#sb").textContent = score + " pts"; $("#stk").innerHTML = streak > 1 ? "&#128293; Streak x" + streak : "";
      setTimeout(function () { i++; locked = false; if (i >= items.length) finish(); else show(); }, ok ? 650 : 1500);
    }
    function finish() {
      clearTimers(); document.onkeydown = null; if (score > S.smart) S.smart = score; save(true);
      var max = 0; for (var s = 1; s <= C.smart.length; s++) max += 100 + (s - 1) * 20;
      el.innerHTML = head() + '<div class="result"><p class="kicker" style="color:#f3b3c0">Round 1 complete</p><div class="bigscore">' + score + '<small> pts</small></div><div class="stars big">' + stars(score >= max * 0.75 ? 3 : score >= max * 0.4 ? 2 : 1, 3) + '</div><h2>' + (i < items.length ? "Time's up!" : "All 8 done!") + '</h2><p>Best score: ' + S.smart + ' points. If an objective doesn\'t have a measure and a date, it\'s a wish, not an objective.</p></div><div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap"><button class="btn btn-ghost" id="sre">Play round 1 again</button><button class="btn btn-primary" id="s2">Round 2: fix &ldquo;do better&rdquo;</button></div>';
      $("#sre").onclick = play; $("#s2").onclick = builder; if (score >= max * 0.75) confetti(50);
    }
    function builder() {
      clearTimers(); document.onkeydown = null;
      el.innerHTML = head() + '<span class="scn-tag">Round 2 &middot; Fix it</span><h2 style="margin-top:10px">Turn &ldquo;do better&rdquo; into a SMART objective</h2><p class="lead">Callum\'s team have had 6 first-off rejects a month on Press 4. Pick one piece for each letter to build his new objective, then check it.</p>' +
        '<div class="obj-preview" id="pv"></div>' + C.build.map(function (b, r) { return '<div class="bld-row" data-r="' + r + '"><div class="bl"><b>' + b.l + "</b><span>" + b.n + '</span></div><div class="bo">' + b.o.map(function (o, k) { return '<button type="button" class="bopt' + (S.bld[r] === k ? " on" : "") + '" data-r="' + r + '" data-k="' + k + '">' + esc(o) + "</button>"; }).join("") + "</div></div>"; }).join("") +
        '<div style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap"><button class="btn btn-primary" id="chk">Check my objective</button><button class="btn btn-ghost" id="back1">Back to round 1</button></div><div class="fb" id="bfb">Pick one option on every row.</div>';
      function pv() { $("#pv").innerHTML = "<span>Objective:</span> " + C.build.map(function (b, r) { return S.bld[r] >= 0 ? '<em class="pc">' + esc(b.o[S.bld[r]]) + "</em>" : '<em class="ph">[' + b.n + "]</em>"; }).join(" ") + "."; }
      pv();
      $$(".bopt", el).forEach(function (b) { b.onclick = function () { var r = +b.dataset.r; S.bld[r] = +b.dataset.k; $$('.bopt[data-r="' + r + '"]', el).forEach(function (x) { x.classList.toggle("on", x === b); }); b.closest(".bld-row").classList.remove("good", "bad"); pv(); save(); }; });
      $("#back1").onclick = intro;
      $("#chk").onclick = function () {
        var fb = $("#bfb"); if (S.bld.indexOf(-1) > -1) { fb.className = "fb bad"; fb.textContent = "Pick one option on every row first."; return; }
        var wrong = 0; C.build.forEach(function (b, r) { var ok = S.bld[r] === b.c; if (!ok) wrong++; var row = $('.bld-row[data-r="' + r + '"]', el); row.classList.remove("good", "bad"); void row.offsetWidth; row.classList.add(ok ? "good" : "bad"); });
        if (wrong) { fb.className = "fb bad"; fb.textContent = wrong + " letter" + (wrong > 1 ? "s aren't" : " isn't") + " right yet. Look at the red rows: would Callum know exactly what to do and when he's done it?"; uncomplete("smart"); }
        else { fb.className = "fb good"; fb.innerHTML = "<b>That's a SMART objective.</b> Callum knows what, how much, how he'll be supported, why it matters and by when. Compare that with &ldquo;do better&rdquo;."; confetti(50); complete("smart"); }
      };
    }
    intro();
  }

  /* ---------- Game 3: The Performance Conversation ---------- */
  function face(tr) {
    var m = tr >= 65 ? "M44 74 Q60 88 76 74" : tr >= 40 ? "M46 78 L74 78" : "M44 82 Q60 70 76 82";
    var brow = tr >= 40 ? "" : '<path d="M40 46 L54 50 M80 46 L66 50" stroke="#1D1D1B" stroke-width="3" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 120 130" class="face" aria-hidden="true"><rect x="22" y="104" width="76" height="30" rx="16" fill="#1D1D1B"/><rect x="50" y="98" width="20" height="10" fill="#D9A27A"/><circle cx="60" cy="60" r="40" fill="#E8B48C"/><path d="M22 52 Q24 18 60 18 Q96 18 98 52 Q88 32 60 32 Q34 32 22 52z" fill="#3B2A20"/><g class="eyes"><circle cx="46" cy="58" r="4.5" fill="#1D1D1B"/><circle cx="74" cy="58" r="4.5" fill="#1D1D1B"/></g>' + brow + '<path d="' + m + '" stroke="#1D1D1B" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="60" y="124" text-anchor="middle" font-size="9" font-weight="700" fill="#C60231">G&amp;O</text></svg>';
  }
  function convoGame(el) {
    var V = C.convo, step, pts, trust, log;
    function intro() {
      el.innerHTML = '<p class="kicker">' + kick("convo") + '</p><div class="game-hero"><div><span class="scn-tag">Game 3</span><h2>The Performance Conversation</h2><p>' + esc(V.intro) + '</p><p><b>Score 40 or more out of 50 to pass.</b> Watch Jordan\'s face and the trust meter.</p>' + (S.cv ? '<p class="best">Your best: <b>' + S.cv + "</b> / 50</p>" : "") + '<button class="btn btn-primary" id="cgo">Start the conversation</button></div><div class="game-pic" style="background-image:url(assets/img/design.jpg)"></div></div>';
      $("#cgo").onclick = start;
    }
    function start() { step = 0; pts = 0; trust = 50; log = []; render(); }
    function render() {
      var done = step >= V.steps.length, st = V.steps[Math.min(step, V.steps.length - 1)];
      var h = '<p class="kicker">' + kick("convo") + '</p><div class="cv-grid"><aside class="cv-side"><div class="cv-face" id="cf">' + face(trust) + '</div><div class="cv-name">' + V.who + "<small>" + V.role + '</small></div><div class="cv-m"><span>Trust</span><div class="meter"><i style="width:' + trust + '%"></i></div><b>' + trust + '%</b></div><div class="cv-m"><span>Score</span><div class="meter"><i style="width:' + pts * 2 + '%"></i></div><b>' + pts + '/50</b></div><ol class="cv-stages">' + V.steps.map(function (s, i) { return '<li class="' + (i < step ? "d" : i === step ? "c" : "") + '">' + s.stage + "</li>"; }).join("") + '</ol></aside><div class="cv-main"><div class="chat" id="chat">' +
        log.map(function (m) { return '<div class="bub ' + m.w + '">' + (m.tag ? '<span class="gtag g' + m.g + '">' + m.tag + "</span>" : "") + esc(m.t) + "</div>"; }).join("");
      if (!done) h += '<div class="bub them">' + esc(st.say) + "</div>";
      h += "</div>";
      if (!done) h += '<div class="q-count" style="margin-top:12px">Stage ' + (step + 1) + " of 5 &middot; " + st.stage + ' &middot; What do you say?</div><div class="opts">' + shuffle(st.o.map(function (o, k) { return k; })).map(function (k, j) { return '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + "ABC"[j] + "</span>" + esc(st.o[k].t) + "</button>"; }).join("") + "</div>";
      else {
        var pass = pts >= 40; if (pts > S.cv) S.cv = pts;
        h += '<div class="result" style="margin-top:14px"><p class="kicker" style="color:#f3b3c0">Conversation over</p><div class="bigscore">' + pts + '<small>/50</small></div><div class="stars big">' + stars(pts >= 48 ? 3 : pts >= 40 ? 2 : 1, 3) + '</div><h2>' + (pts >= 48 ? "Performance pro" : pass ? "Solid conversation" : "Not there yet") + "</h2><p>" + (pass ? "Fair, factual, listened, agreed and followed up. That's a conversation that changes things." : "You need 40 or more. Replay it, and use the feedback tags to steer each stage.") + '</p></div><div class="panel" style="margin-top:14px"><h3>The five stages to remember</h3><ol class="tips"><li><b>Open</b> calmly, and say why you\'re meeting.</li><li><b>Facts</b>: specific, observed, not opinions.</li><li><b>Listen</b>: ask, and find the real cause.</li><li><b>Agree</b> specific actions, both sides.</li><li><b>Close</b>: record it and set a review date.</li></ol><button class="btn ' + (pass ? "btn-ghost" : "btn-primary") + '" id="crp">Replay the conversation</button></div>';
      }
      h += "</div></div>";
      el.innerHTML = h;
      var ch = $("#chat"); if (ch) ch.scrollTop = ch.scrollHeight;
      $$(".opt", el).forEach(function (b) {
        b.onclick = function () {
          var o = st.o[+b.dataset.k], g = o.p >= 10 ? 2 : o.p > 0 ? 1 : 0;
          pts += o.p; trust = Math.max(0, Math.min(100, trust + o.tr));
          log.push({ w: "me", t: o.t, tag: (g === 2 ? "Strong +" : g === 1 ? "OK +" : "Poor +") + o.p, g: g }); log.push({ w: "them", t: o.re });
          step++; render(); var f = $("#cf"); if (f) { f.classList.add("react"); }
          if (step >= V.steps.length) { save(true); if (pts >= 40) { complete("convo"); confetti(60); } }
        };
      });
      if ($("#crp")) $("#crp").onclick = start;
      updateDock();
    }
    intro();
  }

  /* ---------- Quiz ---------- */
  function startQuiz() {
    var qo = shuffle(C.quiz.map(function (q, i) { return i; }));
    Q = { i: 0, qo: qo, ans: [], right: 0, order: C.quiz.map(function (q) { return shuffle(q.o.map(function (t, k) { return k; })); }), fin: false, locked: false };
  }
  function drawQuiz(el) {
    var T = C.quiz.length;
    if (Q.fin) return drawQuizEnd(el);
    var qi = Q.qo[Q.i], q = C.quiz[qi], ord = Q.order[qi], L = "ABCD";
    el.innerHTML = '<p class="kicker">' + kick("quiz") + '</p><h2>Check your understanding</h2><p class="lead">10 questions. You need all 10 right to pass, and you can retry as often as you like. Questions are reshuffled each time.</p><div class="qdots">' + Q.qo.map(function (x, i) { return '<i class="' + (i === Q.i ? "cur" : Q.ans[i] === true ? "ok" : Q.ans[i] === false ? "no" : "") + '"></i>'; }).join("") + "</div>" +
      '<div class="panel"><div class="q-count">Question ' + (Q.i + 1) + " of " + T + (S.attempts ? " &middot; Attempt " + (S.attempts + 1) : "") + '</div><div class="q-text">' + esc(q.q) + '</div><div class="opts">' +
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
    updateDock();
  }
  function finishQuiz() {
    var T = C.quiz.length, pct = Math.round(Q.right / T * 100);
    S.attempts++; if (pct > S.best) S.best = pct;
    if (S.passed) { G.setValue("cmi.core.score.raw", "100"); }
    else { G.setValue("cmi.core.score.raw", String(pct)); }
    if (pct === 100) { S.passed = true; G.setValue("cmi.core.score.raw", "100"); G.setValue("cmi.core.lesson_status", "passed"); S.done.quiz = true; confetti(90); }
    else if (!S.passed) G.setValue("cmi.core.lesson_status", "incomplete");
    save(true); renderNav(); updateDock();
  }
  function drawQuizEnd(el) {
    var T = C.quiz.length, pct = Math.round(Q.right / T * 100), pass = pct === 100;
    var missed = Q.qo.map(function (qi, i) { var q = C.quiz[qi]; return Q.ans[i] ? "" : "<li><b>" + esc(q.q) + "</b><br>" + esc(q.o[q.c]) + "</li>"; }).join("");
    el.innerHTML = '<div class="result"><p class="kicker" style="color:#f3b3c0">' + (pass ? "Passed" : "Nearly there") + '</p><div class="bigscore">' + pct + "<small>%</small></div><h2>" + (pass ? "Perfect score. You passed!" : Q.right + " of " + T + " correct. You need 100% to pass") + "</h2><p>" +
      (pass ? "Press Continue to take one last honest look at yourself." : "Have a look at the answers below and try again. The questions will be reshuffled.") + "</p></div>" +
      (pass ? "" : '<div class="panel" style="margin-top:16px"><h3>Worth another look</h3><ol style="padding-left:18px;color:var(--body)">' + missed + '</ol><button class="btn btn-primary" id="qtry">Try again</button></div>');
    if (!pass) $("#qtry").onclick = function () { startQuiz(); drawQuiz(el); window.scrollTo(0, 0); };
    updateDock();
  }

  /* ---------- Commitments ---------- */
  function learnerName() { var n = G.getValue("cmi.core.student_name") || ""; if (n.indexOf(",") > -1) { var p = n.split(","); n = (p[1] || "").trim() + " " + p[0].trim(); } return n.trim(); }
  function today() { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
  function fmtD(d) { if (!d) return ""; var p = d.split("-"); if (p.length !== 3) return d; return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function commitOk() { var c = S.cm; return c.start.trim().length >= 3 && c.stop.trim().length >= 3 && c.keep.trim().length >= 3 && c.a.every(function (a, i) { return a.trim().length >= 5 && !!c.d[i]; }) && (learnerName() || c.name.trim().length >= 2); }
  function commitPage(el) {
    var ln = learnerName(), lowIdx = S.r1.map(function (v, i) { return { v: v || S.r0[i], i: i }; }).sort(function (a, b) { return a.v - b.v; }).slice(0, 3).map(function (o) { return o.i; });
    var sug = lowIdx.map(function (i) { return C.suggest[i][0]; });
    el.innerHTML = '<p class="kicker">' + kick("commit") + '</p><div class="commit-head"><div><h2>My commitments</h2><p class="lead">This is where the module becomes real. Be specific. <b>Take this to your next one-to-one with your manager</b> and talk it through.</p></div><div class="namecard"><span>Name</span>' + (ln ? "<b>" + esc(ln) + "</b>" : '<input id="cmn" maxlength="60" placeholder="Your name" value="' + esc(S.cm.name) + '">') + "<em>" + today() + "</em></div></div>" +
      '<div class="ssk"><div class="sskc s"><h3>Start</h3><p class="hint">One thing I will start doing</p><textarea data-f="start" maxlength="200" rows="3">' + esc(S.cm.start) + '</textarea></div><div class="sskc x"><h3>Stop</h3><p class="hint">One thing I will stop doing</p><textarea data-f="stop" maxlength="200" rows="3">' + esc(S.cm.stop) + '</textarea></div><div class="sskc k"><h3>Keep doing</h3><p class="hint">One thing that works, which I will keep doing</p><textarea data-f="keep" maxlength="200" rows="3">' + esc(S.cm.keep) + "</textarea></div></div>" +
      '<div class="panel"><h3>My 3 specific actions, with dates</h3><p class="hint">Based on your lowest ratings, you could start with one of these. Tap one to use it, then make it your own.</p><div class="sugg">' + sug.map(function (t, i) { return '<button type="button" data-s="' + i + '">' + esc(t) + "</button>"; }).join("") + "</div>" +
      [0, 1, 2].map(function (i) { return '<div class="act-row"><span class="tn">' + (i + 1) + '</span><input type="text" class="act" data-a="' + i + '" maxlength="140" placeholder="I will..." value="' + esc(S.cm.a[i]) + '"><label class="dl">By<input type="date" class="actd" data-d="' + i + '" value="' + esc(S.cm.d[i]) + '"></label></div>'; }).join("") + "</div>" +
      '<div class="panel oneone"><div><h3>Take it to your one-to-one</h3><p>Print it or save it as a PDF, and book time with your manager. Ask them to hold you to it, and review it again in 4&ndash;6 weeks.</p></div><div class="plan-actions"><button class="btn btn-primary" id="pPrint">Print / save as PDF</button><button class="btn btn-dark" id="pDown">Download as text</button></div></div>' +
      '<div class="photo-band"><div class="img" style="background-image:url(assets/img/flowline.jpg)"></div><div class="txt"><h3>This is step one</h3><p>Clear objectives, honest data, fair conversations and follow-up. Do the basics every time and performance looks after itself. Press Finish when your commitments are complete.</p></div></div>';
    function chk() { if (commitOk()) complete("commit"); else uncomplete("commit"); }
    $$("textarea[data-f]", el).forEach(function (t) { t.addEventListener("input", function () { S.cm[t.dataset.f] = t.value; save(); chk(); }); });
    $$(".act", el).forEach(function (t) { t.addEventListener("input", function () { S.cm.a[+t.dataset.a] = t.value; save(); chk(); }); });
    $$(".actd", el).forEach(function (t) { t.addEventListener("input", function () { S.cm.d[+t.dataset.d] = t.value; save(); chk(); }); t.addEventListener("change", function () { S.cm.d[+t.dataset.d] = t.value; save(); chk(); }); });
    if ($("#cmn")) $("#cmn").addEventListener("input", function (e) { S.cm.name = e.target.value; save(); chk(); });
    $$(".sugg button", el).forEach(function (b) { b.onclick = function () { var i = S.cm.a.findIndex ? S.cm.a.findIndex(function (a) { return !a.trim(); }) : S.cm.a.indexOf(""); if (i < 0) i = 2; S.cm.a[i] = sug[+b.dataset.s]; $('.act[data-a="' + i + '"]').value = S.cm.a[i]; b.disabled = true; save(); chk(); }; });
    $("#pPrint").onclick = doPrint; $("#pDown").onclick = doDownload; chk();
  }
  function nm() { return learnerName() || S.cm.name.trim(); }
  function buildPrint() {
    var rows = C.rate.map(function (t, i) { return "<tr><td>" + esc(t) + "</td><td>" + (S.r0[i] ? C.scale[S.r0[i] - 1] : "") + "</td><td>" + (S.r1[i] ? C.scale[S.r1[i] - 1] : "") + "</td></tr>"; }).join("");
    var rf = C.scenarios.map(function (s) { return S.rf[s.id].trim() ? "<div class=\"row\"><b>" + esc(s.title) + ":</b> " + esc(S.rf[s.id]) + "</div>" : ""; }).join("");
    $("#printSheet").innerHTML = '<div class="ph"><img src="assets/logo.svg" alt="G&amp;O Springs"><div style="text-align:right;font-weight:700">Managing Performance<br><span style="font-weight:500;font-size:13px">Management &amp; Leadership pathway &middot; ' + today() + "</span></div></div><h1>My commitments</h1>" +
      '<div class="row"><b>Name:</b> ' + (nm() ? esc(nm()) : '<span style="display:inline-block;width:260px;border-bottom:1px solid #000">&nbsp;</span>') + "</div>" +
      '<div class="pgrid"><div class="pt"><span>S</span><b>Start:</b> ' + esc(S.cm.start) + '</div><div class="pt"><span>S</span><b>Stop:</b> ' + esc(S.cm.stop) + '</div><div class="pt"><span>K</span><b>Keep doing:</b> ' + esc(S.cm.keep) + "</div></div>" +
      '<h2 class="ph2">My 3 actions</h2>' + S.cm.a.map(function (a, i) { return '<div class="pt"><span>' + (i + 1) + "</span>" + esc(a) + (S.cm.d[i] ? ' <em style="float:right;font-weight:600">by ' + fmtD(S.cm.d[i]) + "</em>" : "") + "</div>"; }).join("") +
      '<h2 class="ph2">My honest self-rating</h2><table class="ptab"><tr><th>How often do I really&hellip;</th><th>Start</th><th>End</th></tr>' + rows + "</table>" +
      (rf ? '<h2 class="ph2">My reflections</h2>' + rf : "") +
      '<h2 class="ph2">One-to-one with my manager</h2><div class="row"><b>Date discussed:</b><div class="line"></div></div><div class="row"><b>Manager\'s comments and support agreed:</b><div class="line"></div><div class="line"></div></div><div class="row"><b>Review date:</b><div class="line"></div></div>';
  }
  function doPrint() { buildPrint(); try { window.print(); } catch (e) { doDownload(); } }
  function doDownload() {
    var L = []; L.push("G&O Springs - Managing Performance (Management & Leadership pathway)", "My commitments", "Name: " + (nm() || "________________"), "Date: " + today(), "");
    L.push("START: " + S.cm.start, "STOP: " + S.cm.stop, "KEEP DOING: " + S.cm.keep, "", "My 3 actions:");
    S.cm.a.forEach(function (a, i) { L.push((i + 1) + ". " + a + (S.cm.d[i] ? "  (by " + fmtD(S.cm.d[i]) + ")" : "")); });
    L.push("", "My honest self-rating (start -> end):"); C.rate.forEach(function (t, i) { L.push("- " + t + ": " + (S.r0[i] ? C.scale[S.r0[i] - 1] : "-") + " -> " + (S.r1[i] ? C.scale[S.r1[i] - 1] : "-")); });
    var any = false; C.scenarios.forEach(function (s) { if (S.rf[s.id].trim()) { if (!any) { L.push("", "My reflections:"); any = true; } L.push("- " + s.title.replace(/"/g, "") + ": " + S.rf[s.id]); } });
    L.push("", "Take this to your next one-to-one with your manager.", "Date discussed: ____________   Review date: ____________");
    var blob = new Blob([L.join("\n") + "\n"], { type: "text/plain;charset=utf-8" });
    if (window.navigator.msSaveBlob) { window.navigator.msSaveBlob(blob, "My-Performance-Commitments.txt"); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "My-Performance-Commitments.txt"; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- Boot ---------- */
  function drawSection() { clearTimers(); document.onkeydown = null; var el = $("#stage"); draw[SECS[S.sec].id](el); updateDock(); }
  function init() {
    G.initialize();
    var raw = G.getValue("cmi.suspend_data"); if (raw) unpack(raw);
    if (S.passed) S.done.quiz = true;
    $("#stepNav").addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) go(+b.dataset.i); });
    $("#btnBack").onclick = function () { go(S.sec - 1); };
    $("#btnNext").onclick = function () {
      if (SECS[S.sec].id === "commit") { save(true); G.commit(); $("#dockNote").textContent = "All done. Your result and commitments are saved. You can close this window."; $("#btnNext").disabled = true; confetti(80); return; }
      go(S.sec + 1);
    };
    window.addEventListener("beforeprint", buildPrint);
    window.addEventListener("beforeunload", function () { save(true); G.finish(); });
    window.addEventListener("pagehide", function () { save(true); G.finish(); });
    while (S.sec > 0 && !unlocked(S.sec)) S.sec--;
    renderNav(); drawSection(); renderNav();
    window.GO_STATE = S; // exposed for the test harness only
  }
  init();
})();
