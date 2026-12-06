/* G&O Springs — Security Sweep (office level). Canvas, pixel-art, no assets. */
(function (g) {
  "use strict";
  var T = 16, W = 640, H = 400;
  var C = { red: "#C60231", redD: "#7A011E", ink: "#1D1D1B", wall: "#34342f", wall2: "#2a2a27", floorA: "#242422", floorB: "#2a2a28", white: "#f4f4f2", grey: "#8a8a86", green: "#3ddc84", blue: "#8fd3ff", skin: "#e2b48f" };

  function R(x, y, w, h) { return { x: x * T, y: y * T, w: w * T, h: h * T }; }
  var desks = [R(3, 6, 6, 2), R(13, 6, 6, 2), R(23, 6, 6, 2), R(3, 14, 6, 2), R(13, 14, 6, 2), R(23, 14, 6, 2)];
  var solids = desks.concat([R(31, 3, 8, 2), R(32, 9, 3, 2), R(37, 9, 2, 2), R(31, 17, 6, 3), R(0, 0, 40, 3), R(0, 24, 40, 1), R(0, 0, 1, 25), R(39, 0, 1, 25)]);
  // Door openings sit inside the wall rects; keep players out of the wall anyway.

  function slotsDef() {
    var s = [], i;
    for (i = 0; i < 6; i++) s.push({ type: "pc", x: desks[i].x + 48, y: desks[i].y + 12 });
    s.push({ type: "file", x: desks[0].x + 16, y: desks[0].y + 18 });
    s.push({ type: "file", x: desks[2].x + 16, y: desks[2].y + 18 });
    s.push({ type: "file", x: desks[4].x + 16, y: desks[4].y + 18 });
    s.push({ type: "file", x: 33.5 * T, y: 9.6 * T });
    s.push({ type: "usb", x: desks[1].x + 82, y: desks[1].y + 20 });
    s.push({ type: "usb", x: desks[3].x + 82, y: desks[3].y + 20 });
    s.push({ type: "usb", x: desks[5].x + 82, y: desks[5].y + 20 });
    s.push({ type: "door", x: 20 * T, y: 23.3 * T, door: "front" });
    s.push({ type: "door", x: 1.3 * T, y: 13.2 * T, door: "side" });
    s.push({ type: "door", x: 38.2 * T, y: 12 * T, door: "server" });
    s.push({ type: "visitor", x: 20 * T, y: 21.5 * T });
    for (i = 0; i < s.length; i++) { s[i].active = false; s[i].t = 0; s[i].id = i; }
    return s;
  }

  var MSG = {
    pc: "Screen locked (Win + L). Never leave it open.",
    file: "Papers put away. Clear desk, clear mind.",
    usb: "USB stick handed to IT. Never plug in unknown sticks.",
    door: "Door closed and locked.",
    visitor: "Visitor challenged and taken to reception."
  };

  function Office(canvas, cfg, hooks) {
    var ctx = canvas.getContext("2d");
    canvas.width = W; canvas.height = H;
    ctx.imageSmoothingEnabled = false;
    var keys = {}, raf = 0, last = 0, running = false, paused = false, ended = false;
    var p = { x: 20 * T, y: 11 * T, dir: "down", step: 0, moving: false };
    var target = null, slots = slotsDef(), parts = [], floats = [], shake = 0, flash = 0;
    var st = { time: cfg.time, fixed: 0, score: 0, spawn: 1.2, combo: 0 };
    var bg = null, tClock = 0, hudT = 0;

    function buildBg() {
      var c = document.createElement("canvas"); c.width = W; c.height = H;
      var x = c.getContext("2d"), i, j;
      x.imageSmoothingEnabled = false;
      for (j = 0; j < 25; j++) for (i = 0; i < 40; i++) { x.fillStyle = ((i + j) % 2) ? C.floorA : C.floorB; x.fillRect(i * T, j * T, T, T); }
      // red safety walkway lines
      x.fillStyle = "#5c0b1b";
      x.fillRect(0, 10 * T + 6, 31 * T, 2); x.fillRect(0, 12 * T + 6, 31 * T, 2);
      // top wall with windows
      x.fillStyle = C.wall; x.fillRect(0, 0, W, 3 * T);
      x.fillStyle = C.red; x.fillRect(0, 3 * T - 4, W, 4);
      for (i = 0; i < 5; i++) { var wx = (2 + i * 6) * T; x.fillStyle = "#111"; x.fillRect(wx, 6, 4 * T, 2 * T - 4); x.fillStyle = "#1f3a4d"; x.fillRect(wx + 3, 9, 4 * T - 6, 2 * T - 10); x.fillStyle = "#29506b"; x.fillRect(wx + 3, 9, 4 * T - 6, 8); }
      x.font = "8px 'Press Start 2P'"; x.fillStyle = C.white; x.fillText("G&O", 33 * T, 2 * T);
      x.fillStyle = C.red; x.fillText("SPRINGS", 33 * T + 0, 2 * T + 12);
      // side & bottom walls
      x.fillStyle = C.wall2; x.fillRect(0, 3 * T, T, 22 * T); x.fillRect(39 * T, 3 * T, T, 22 * T); x.fillRect(0, 24 * T, W, T);
      x.fillStyle = C.red; x.fillRect(T - 2, 3 * T, 2, 22 * T); x.fillRect(39 * T, 3 * T, 2, 22 * T); x.fillRect(0, 24 * T, W, 2);
      // desks
      desks.forEach(function (d) {
        x.fillStyle = "#3b2d22"; x.fillRect(d.x, d.y, d.w, d.h);
        x.fillStyle = "#5a4636"; x.fillRect(d.x, d.y, d.w, 4);
        x.fillStyle = "#241a12"; x.fillRect(d.x, d.y + d.h - 3, d.w, 3);
        // chair
        x.fillStyle = "#111"; x.fillRect(d.x + 40, d.y + d.h + 4, 16, 10); x.fillStyle = C.red; x.fillRect(d.x + 40, d.y + d.h + 4, 16, 2);
      });
      // cabinets
      x.fillStyle = "#555"; x.fillRect(31 * T, 3 * T, 8 * T, 2 * T);
      for (i = 0; i < 4; i++) { x.fillStyle = "#6a6a66"; x.fillRect(31 * T + i * 32 + 2, 3 * T + 3, 28, 26); x.fillStyle = "#222"; x.fillRect(31 * T + i * 32 + 10, 3 * T + 12, 12, 4); }
      // printer
      x.fillStyle = "#777"; x.fillRect(32 * T, 9 * T, 48, 32); x.fillStyle = "#ddd"; x.fillRect(32 * T + 4, 9 * T + 4, 40, 8); x.fillStyle = "#222"; x.fillRect(32 * T + 4, 9 * T + 18, 40, 4);
      x.font = "6px 'Press Start 2P'"; x.fillStyle = C.white; x.fillText("PRINT", 32 * T + 6, 9 * T + 29);
      // confidential bin
      x.fillStyle = C.red; x.fillRect(37 * T, 9 * T, 32, 32); x.fillStyle = C.redD; x.fillRect(37 * T, 9 * T, 32, 6); x.fillStyle = C.white; x.fillText("SHRED", 37 * T + 1, 9 * T + 24);
      // meeting table
      x.fillStyle = "#4a3a2c"; x.fillRect(31 * T, 17 * T, 6 * T, 3 * T); x.fillStyle = "#6a5644"; x.fillRect(31 * T, 17 * T, 6 * T, 4);
      for (i = 0; i < 4; i++) { x.fillStyle = "#111"; x.fillRect(31 * T + 8 + i * 22, 16 * T + 4, 14, 10); x.fillRect(31 * T + 8 + i * 22, 20 * T + 2, 14, 10); }
      // plants
      [[1.2, 4], [29.6, 21.5], [37.4, 22]].forEach(function (q) { x.fillStyle = "#6b4a2b"; x.fillRect(q[0] * T, q[1] * T + 10, 12, 8); x.fillStyle = "#2f8f4e"; x.fillRect(q[0] * T - 2, q[1] * T - 2, 16, 14); x.fillStyle = "#43b566"; x.fillRect(q[0] * T + 2, q[1] * T - 6, 8, 8); });
      bg = c;
    }

    function drawDoor(s) {
      var open = s.active, x = ctx, a = s.door;
      if (a === "front") {
        x.fillStyle = open ? "#d9e6ee" : "#1a1a19"; x.fillRect(18 * T, 24 * T, 4 * T, T);
        if (open) { x.fillStyle = "#6b6b66"; x.fillRect(18 * T, 22 * T + 8, 4, 2 * T - 2); x.fillStyle = "#9a9a94"; x.fillRect(18 * T + 4, 22 * T + 8, 3, 2 * T - 2); }
        else { x.fillStyle = C.red; x.fillRect(19.7 * T, 24 * T + 5, 8, 6); }
      } else if (a === "side") {
        x.fillStyle = open ? "#d9e6ee" : "#1a1a19"; x.fillRect(0, 12 * T, T, 3 * T);
        if (open) { x.fillStyle = "#6b6b66"; x.fillRect(T, 12 * T, 2 * T - 2, 4); } else { x.fillStyle = C.red; x.fillRect(4, 13.2 * T, 6, 8); }
      } else {
        x.fillStyle = open ? "#d9e6ee" : "#1a1a19"; x.fillRect(39 * T, 10 * T, T, 3 * T);
        if (open) { x.fillStyle = "#6b6b66"; x.fillRect(37.2 * T, 10 * T, 2 * T - 6, 4); } else { x.fillStyle = C.red; x.fillRect(39 * T + 6, 11.4 * T, 6, 8); x.font = "5px 'Press Start 2P'"; x.fillStyle = C.white; x.fillText("SRV", 38 * T - 4, 10 * T - 3); }
      }
    }

    function drawPerson(x, y, dir, frame, body, trim, hair, carry) {
      // x,y = feet centre. 12x16 sprite.
      ctx.save(); ctx.translate(x, y); ctx.scale(1.4, 1.4); ctx.translate(-x, -y);
      var f = frame ? 1 : 0, px = Math.round(x - 6), py = Math.round(y - 16);
      ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.fillRect(px + 1, py + 15, 10, 3);
      ctx.fillStyle = "#1a1a1a";                       // legs
      ctx.fillRect(px + 2, py + 11, 3, 4 + (f ? 1 : 0)); ctx.fillRect(px + 7, py + 11, 3, 4 + (f ? 0 : 1));
      ctx.fillStyle = body; ctx.fillRect(px + 1, py + 5, 10, 7);   // torso
      ctx.fillStyle = trim; ctx.fillRect(px, py + 5, 2, 4); ctx.fillRect(px + 10, py + 5, 2, 4);
      ctx.fillStyle = C.skin; ctx.fillRect(px + 3, py, 6, 5);        // head
      ctx.fillStyle = hair; ctx.fillRect(px + 3, py - 1, 6, 2);
      if (dir === "up") { ctx.fillRect(px + 3, py, 6, 4); }
      else if (dir === "down") { ctx.fillStyle = "#111"; ctx.fillRect(px + 4, py + 2, 1, 1); ctx.fillRect(px + 7, py + 2, 1, 1); }
      else { ctx.fillStyle = "#111"; ctx.fillRect(dir === "left" ? px + 3 : px + 8, py + 2, 1, 1); }
      if (carry) { ctx.fillStyle = "#b5895a"; ctx.fillRect(px + 1, py + 7, 10, 6); ctx.fillStyle = "#8c6a42"; ctx.fillRect(px + 1, py + 9, 10, 1); }
      ctx.restore();
    }

    function drawSlot(s) {
      var x = ctx, bob = Math.sin(tClock * 6 + s.id) * 2, pulse = (Math.sin(tClock * 8) + 1) / 2;
      if (s.type === "pc") {
        x.fillStyle = "#111"; x.fillRect(s.x - 11, s.y - 10, 22, 16);
        x.fillStyle = s.active ? (pulse > .5 ? "#bfe6ff" : "#8fd3ff") : "#0b0b0b"; x.fillRect(s.x - 9, s.y - 8, 18, 11);
        if (s.active) { x.fillStyle = "#4a8fc0"; x.fillRect(s.x - 8, s.y - 7, 8, 3); x.fillRect(s.x - 8, s.y - 3, 14, 1); } else { x.fillStyle = C.green; x.fillRect(s.x - 3, s.y - 3, 6, 5); x.fillRect(s.x - 2, s.y - 6, 4, 3); x.fillStyle = "#0b0b0b"; x.fillRect(s.x - 1, s.y - 5, 2, 1); }
        x.fillStyle = "#333"; x.fillRect(s.x - 3, s.y + 6, 6, 3); x.fillStyle = "#777"; x.fillRect(s.x - 8, s.y + 12, 16, 4);
      } else if (s.type === "file" && s.active) {
        x.fillStyle = "#fff"; x.fillRect(s.x - 8, s.y - 4, 14, 10); x.fillStyle = "#ddd"; x.fillRect(s.x - 6, s.y - 6, 14, 10); x.fillStyle = "#999"; x.fillRect(s.x - 4, s.y - 3, 9, 1); x.fillRect(s.x - 4, s.y, 9, 1); x.fillStyle = C.red; x.fillRect(s.x - 4, s.y + 3, 3, 1);
      } else if (s.type === "usb" && s.active) {
        x.fillStyle = "#222"; x.fillRect(s.x - 5, s.y - 2, 10, 5); x.fillStyle = "#bbb"; x.fillRect(s.x - 8, s.y - 1, 4, 3); x.fillStyle = C.red; x.fillRect(s.x + 2, s.y - 1, 2, 2);
      } else if (s.type === "door") { drawDoor(s); }
      else if (s.type === "visitor" && s.active) { drawPerson(s.x, s.y + 4, "up", Math.floor(tClock * 4) % 2, "#6b7a8f", "#556", "#2b2118", true); }
      if (s.active) {
        var my = s.y - (s.type === "door" ? 18 : 22) + bob;
        x.fillStyle = C.red; x.fillRect(s.x - 5, my - 1, 10, 11); x.fillStyle = C.white; x.fillRect(s.x - 1, my + 1, 2, 5); x.fillRect(s.x - 1, my + 7, 2, 2);
      }
    }

    function blocked(nx, ny) {
      var bx = nx - 5, by = ny - 6, bw = 10, bh = 6, i, s;
      for (i = 0; i < solids.length; i++) { s = solids[i]; if (bx < s.x + s.w && bx + bw > s.x && by < s.y + s.h && by + bh > s.y) return true; }
      return false;
    }

    function addParts(x, y, col, n) { for (var i = 0; i < n; i++) parts.push({ x: x, y: y, vx: (Math.random() - .5) * 120, vy: -Math.random() * 100 - 20, l: .6, c: col }); }

    function activeCount() { return slots.filter(function (s) { return s.active; }).length; }

    function spawn() {
      var pool = slots.filter(function (s) { return !s.active && (s.type !== "visitor" || cfg.visitor); });
      if (!pool.length) return;
      var s = pool[Math.floor(Math.random() * pool.length)];
      s.active = true; s.t = 0;
      if (hooks.sfx) hooks.sfx("alert");
    }

    function fix(s) {
      s.active = false; st.fixed += 1; st.combo += 1;
      var pts = 100 + Math.min(st.combo, 5) * 10; st.score += pts;
      addParts(s.x, s.y, C.green, 14); floats.push({ x: s.x, y: s.y - 20, t: "+" + pts, l: 1 });
      if (hooks.sfx) hooks.sfx("ok");
      hooks.onToast(MSG[s.type], "ok");
      hud(true);
      if (st.fixed >= cfg.goal) finish("win");
    }

    function tryFix() {
      if (!running || paused) return;
      var best = null, bd = 9999;
      slots.forEach(function (s) { if (!s.active) return; var d = Math.hypot(s.x - p.x, s.y - (p.y - 6)); if (d < bd) { bd = d; best = s; } });
      if (best && bd <= 36) fix(best);
      else { st.combo = 0; hooks.onToast("Nothing to fix here. Walk up to a flashing risk, then press Space.", "info"); }
    }

    function finish(result) {
      if (ended) return; ended = true; running = false; cancelAnimationFrame(raf);
      var bonus = result === "win" ? Math.max(0, Math.round(st.time)) * 5 : 0; st.score += bonus;
      draw(); hud(true);
      hooks.onEnd({ result: result, score: st.score, fixed: st.fixed, bonus: bonus });
    }

    function hud(force) {
      hooks.onHud({ time: Math.max(0, Math.ceil(st.time)), fixed: st.fixed, goal: cfg.goal, active: activeCount(), cap: cfg.cap, score: st.score });
    }

    function update(dt) {
      tClock += dt;
      st.time -= dt;
      st.spawn -= dt;
      if (st.spawn <= 0) { spawn(); st.spawn = cfg.every * (0.8 + Math.random() * 0.4); }
      slots.forEach(function (s) { if (s.active) s.t += dt; });
      var dx = 0, dy = 0;
      if (keys.ArrowLeft || keys.a) dx -= 1; if (keys.ArrowRight || keys.d) dx += 1;
      if (keys.ArrowUp || keys.w) dy -= 1; if (keys.ArrowDown || keys.s) dy += 1;
      if (dx || dy) target = null;
      else if (target) {
        var tx = target.x - p.x, ty = target.y - p.y, td = Math.hypot(tx, ty);
        if (td < 3) target = null; else { dx = tx / td; dy = ty / td; }
      }
      p.moving = !!(dx || dy);
      if (p.moving) {
        var l = Math.hypot(dx, dy); dx /= l; dy /= l;
        var sp = 92 * dt, nx = p.x + dx * sp, ny = p.y + dy * sp, mv = false;
        if (!blocked(nx, p.y)) { p.x = nx; mv = true; }
        if (!blocked(p.x, ny)) { p.y = ny; mv = true; }
        if (!mv) target = null;
        if (Math.abs(dx) > Math.abs(dy)) p.dir = dx < 0 ? "left" : "right"; else p.dir = dy < 0 ? "up" : "down";
        p.step += dt * 9;
      }
      for (var i = parts.length - 1; i >= 0; i--) { var q = parts[i]; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 300 * dt; q.l -= dt; if (q.l <= 0) parts.splice(i, 1); }
      for (i = floats.length - 1; i >= 0; i--) { floats[i].y -= 18 * dt; floats[i].l -= dt; if (floats[i].l <= 0) floats.splice(i, 1); }
      shake = Math.max(0, shake - dt * 14); flash = Math.max(0, flash - dt * 2);
      if (activeCount() >= cfg.cap) { shake = 6; flash = 1; if (hooks.sfx) hooks.sfx("bad"); finish("breach"); return; }
      if (st.time <= 0) { st.time = 0; finish("timeout"); }
    }

    function draw() {
      if (!bg) return;
      ctx.save();
      if (shake) ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      ctx.drawImage(bg, 0, 0);
      slots.forEach(function (s) { if (s.type !== "visitor") drawSlot(s); });
      // depth sort: player and visitor
      var order = [{ y: p.y, f: function () { drawPerson(p.x, p.y, p.dir, p.moving && Math.floor(p.step) % 2, "#161616", C.red, "#2b2118"); } }];
      slots.forEach(function (s) { if (s.type === "visitor") order.push({ y: s.y + 4, f: function () { drawSlot(s); } }); });
      order.sort(function (a, b) { return a.y - b.y; }).forEach(function (o) { o.f(); });
      if (target) { ctx.fillStyle = C.red; ctx.fillRect(target.x - 2, target.y - 1, 4, 2); }
      parts.forEach(function (q) { ctx.fillStyle = q.c; ctx.fillRect(q.x, q.y, 3, 3); });
      ctx.font = "8px 'Press Start 2P'";
      floats.forEach(function (f) { ctx.fillStyle = "#000"; ctx.fillText(f.t, f.x - 11, f.y + 1); ctx.fillStyle = C.green; ctx.fillText(f.t, f.x - 12, f.y); });
      // near-risk hint ring
      slots.forEach(function (s) { if (s.active && Math.hypot(s.x - p.x, s.y - (p.y - 6)) <= 36) { ctx.strokeStyle = C.green; ctx.lineWidth = 1; ctx.strokeRect(s.x - 14, s.y - 14, 28, 28); } });
      if (flash > 0) { ctx.fillStyle = "rgba(198,2,49," + (flash * .5) + ")"; ctx.fillRect(0, 0, W, H); }
      ctx.restore();
    }

    function loop(ts) {
      if (!running) return;
      var dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
      if (!paused) update(dt);
      draw();
      hudT += dt; if (hudT > .2) { hudT = 0; hud(); }
      if (running) raf = requestAnimationFrame(loop);
    }

    function kd(e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "a", "d", "w", "s", "e", "p"].indexOf(k) < 0) return;
      e.preventDefault();
      if (k === " " || k === "e") { if (!e.repeat) tryFix(); return; }
      if (k === "p") { paused = !paused; hooks.onToast(paused ? "Paused. Press P to resume." : "Back to it.", "info"); return; }
      keys[k] = true;
    }
    function ku(e) { var k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = false; }
    function click(e) {
      if (!running || paused) return;
      var r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
      var hit = null; slots.forEach(function (s) { if (s.active && Math.hypot(s.x - x, s.y - y) < 22) hit = s; });
      if (hit && Math.hypot(hit.x - p.x, hit.y - (p.y - 6)) <= 36) { fix(hit); return; }
      target = { x: x, y: Math.min(y, 23 * T) };
    }
    function vis() { if (document.hidden) paused = true; }

    var api = {
      start: function () {
        buildBg(); running = true; last = performance.now();
        slots.forEach(function (s) { s.active = false; });
        for (var i = 0; i < cfg.initial; i++) spawn();
        window.addEventListener("keydown", kd); window.addEventListener("keyup", ku); canvas.addEventListener("pointerdown", click); document.addEventListener("visibilitychange", vis);
        hud(true); raf = requestAnimationFrame(loop);
      },
      stop: function () { running = false; cancelAnimationFrame(raf); window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); canvas.removeEventListener("pointerdown", click); document.removeEventListener("visibilitychange", vis); },
      press: function (k, on) { keys[k] = on; },
      fix: tryFix,
      resume: function () { paused = false; },
      // QA helpers (used by the automated check only, via ?qa=1)
      qaFixAll: function () { slots.forEach(function (s) { if (s.active && !ended) fix(s); }); },
      qaSpawn: function (n) { for (var i = 0; i < n; i++) spawn(); },
      qaSlots: function () { return slots.filter(function (s) { return s.active; }).map(function (s) { return { x: s.x, y: s.y, type: s.type }; }); },
      qaSpawnType: function (t) { slots.forEach(function (s) { if (s.type === t) s.active = true; }); },
      qaTeleport: function (x, y) { p.x = x; p.y = y; }
    };
    return api;
  }

  g.GOOffice = Office;
})(window);
