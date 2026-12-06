/* G&O Springs — Phishing Inbox round (DOM). */
(function (g) {
  "use strict";
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function Phish(root, cfg, hooks) {
    var pool = g.GOContent.emails;
    var ph = shuffle(pool.filter(function (e) { return e.ph; })), sf = shuffle(pool.filter(function (e) { return !e.ph; }));
    var nPh = Math.ceil(cfg.count / 2);
    var queue = shuffle(ph.slice(0, nPh).concat(sf.slice(0, cfg.count - nPh)));
    var i = -1, timer = null, left = 0, score = 0, streak = 0, locked = true, done = false, correct = 0, nextT = null;

    root.innerHTML =
      '<div class="pw-window">' +
      '<div class="pw-title"><span>G&amp;O MAIL &mdash; INBOX</span><span class="pw-count" id="pwCount"></span></div>' +
      '<div class="pw-timer"><div class="pw-timer-fill" id="pwTimer"></div></div>' +
      '<div class="pw-mail" id="pwMail"></div>' +
      '<div class="pw-feedback" id="pwFb" aria-live="polite"></div>' +
      '<div class="pw-actions">' +
      '<button type="button" class="pw-btn pw-safe" id="pwSafe"><span class="pw-key">&larr; / S</span>SAFE</button>' +
      '<button type="button" class="pw-btn pw-phish" id="pwPhish"><span class="pw-key">P / &rarr;</span>PHISH</button>' +
      '</div></div>';
    var mail = root.querySelector("#pwMail"), fb = root.querySelector("#pwFb"), bar = root.querySelector("#pwTimer"), cnt = root.querySelector("#pwCount");
    var bS = root.querySelector("#pwSafe"), bP = root.querySelector("#pwPhish");

    function hud() { hooks.onHud({ score: score, streak: streak, n: Math.max(0, i + 1), total: cfg.count }); }

    function show() {
      i++;
      if (i >= queue.length) { return end("win"); }
      var e = queue[i]; locked = false; left = cfg.seconds; fb.className = "pw-feedback"; fb.innerHTML = "";
      cnt.textContent = "EMAIL " + (i + 1) + " / " + cfg.count;
      mail.innerHTML =
        '<div class="pw-row"><span class="pw-k">From</span><span class="pw-v">' + esc(e.from) + '</span></div>' +
        '<div class="pw-row"><span class="pw-k">Subject</span><span class="pw-v pw-subj">' + esc(e.subject) + '</span></div>' +
        '<div class="pw-body">' + esc(e.body) + '</div>' +
        (e.link ? '<div class="pw-link"><span class="pw-k">Link goes to</span> ' + esc(e.link) + '</div>' : '') +
        (e.att ? '<div class="pw-att"><span class="pw-clip"></span>' + esc(e.att) + '</div>' : '');
      bS.disabled = bP.disabled = false;
      hud();
      clearInterval(timer);
      var t0 = performance.now();
      timer = setInterval(function () {
        var el = (performance.now() - t0) / 1000; left = cfg.seconds - el;
        bar.style.width = Math.max(0, left / cfg.seconds * 100) + "%";
        bar.className = "pw-timer-fill" + (left < cfg.seconds * .3 ? " low" : "");
        if (left <= 0) { clearInterval(timer); answer(null); }
      }, 50);
    }

    function answer(says) {
      if (locked || done) return; locked = true; clearInterval(timer);
      bS.disabled = bP.disabled = true;
      var e = queue[i], ok = says !== null && (says === !!e.ph), lives = null;
      if (ok) {
        correct++; streak++; var pts = 100 + Math.round(Math.max(0, left) * 10) + Math.min(streak, 5) * 10; score += pts;
        fb.className = "pw-feedback ok"; fb.innerHTML = "<strong>Correct! +" + pts + "</strong> " + esc(e.why); hooks.sfx && hooks.sfx("ok");
      } else {
        streak = 0; lives = hooks.loseLife();
        fb.className = "pw-feedback bad";
        fb.innerHTML = "<strong>" + (says === null ? "Time's up! " : (e.ph ? "That was a phish! " : "That one was safe. ")) + "</strong>" + esc(e.why); hooks.sfx && hooks.sfx("bad");
      }
      hud();
      if (lives === 0) { return setTimeout(function () { end("lose"); }, 1800); }
      nextT = setTimeout(show, ok ? 1500 : 2600);
    }

    function end(result) { if (done) return; done = true; clearInterval(timer); clearTimeout(nextT); hooks.onEnd({ result: result, score: score }); }

    function kd(e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === "ArrowLeft" || k === "s") { e.preventDefault(); answer(false); }
      else if (k === "ArrowRight" || k === "p") { e.preventDefault(); answer(true); }
    }
    bS.addEventListener("click", function () { answer(false); });
    bP.addEventListener("click", function () { answer(true); });
    window.addEventListener("keydown", kd);

    return {
      start: function () { show(); },
      stop: function () { done = true; clearInterval(timer); clearTimeout(nextT); window.removeEventListener("keydown", kd); },
      qaAnswerCorrect: function () { if (!locked) answer(!!queue[i].ph); }
    };
  }
  g.GOPhish = Phish;
})(window);
