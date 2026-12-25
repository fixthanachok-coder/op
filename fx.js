/* หิมะ (ในหน้าต่างและในห้อง) กับกระดาษโปรย */
(function () {
  "use strict";
  var reduced = false; /* เล่นแอนิเมชันเสมอ แม้เครื่องตั้งค่าลดการเคลื่อนไหว */
  var low = (navigator.hardwareConcurrency || 8) <= 4;
  var app = window.App = { reduced: reduced, low: low, lit: false };
  var dpr = Math.min(window.devicePixelRatio || 1, low ? 1 : 2);
  function fit(c) {
    var w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    var x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    return { x: x, w: w, h: h };
  }
  function flakes(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push({ x: Math.random(), y: Math.random(), d: i % 3, p: Math.random() * 6.28 });
    return a;
  }
  var win = document.getElementById("window-snow"), air = document.getElementById("room-snow"), conf = document.getElementById("confetti");
  var winF = flakes(low ? 40 : 90), airF = flakes(low ? 20 : 45), stars = flakes(40), bits = [], last = 0;

  function snow(c, list, t, dt, alpha, size) {
    list.forEach(function (f) {
      f.y += dt * (0.035 + f.d * 0.03) * (300 / Math.max(c.h, 300)) * (c.h < 200 ? 4 : 1);
      if (f.y > 1.03) { f.y = -0.03; f.x = Math.random(); }
      var px = f.x * c.w + Math.sin(t / 1300 + f.p) * (6 + f.d * 5), py = f.y * c.h, r = (0.8 + f.d * 0.8) * size;
      var g = c.x.createRadialGradient(px, py, 0, px, py, r * 2);
      g.addColorStop(0, "rgba(255,255,255," + alpha + ")"); g.addColorStop(1, "rgba(255,255,255,0)");
      c.x.fillStyle = g; c.x.beginPath(); c.x.arc(px, py, r * 2, 0, 6.29); c.x.fill();
    });
  }
  function frame(t) {
    var dt = Math.min((t - last) / 1000 || 0, 0.05); last = t;
    var w = fit(win);
    stars.forEach(function (s) {
      w.x.fillStyle = "rgba(255,244,200," + (0.25 + 0.55 * Math.abs(Math.sin(t / 900 + s.p))) + ")";
      w.x.fillRect(s.x * w.w, s.y * w.h, 1.6, 1.6);
    });
    snow(w, winF, t, dt, 0.95, 1);
    snow(fit(air), airF, t, dt, app.lit ? 0.6 : 0.3, 1.2);
    var k = fit(conf);
    bits = bits.filter(function (b) { return b.life > 0 && b.y < k.h + 20; });
    bits.forEach(function (b) {
      b.vy = Math.min(b.vy + 520 * dt, 120 + b.s * 8); b.vx *= Math.pow(0.25, dt);
      b.x += (b.vx + Math.sin(t / 300 + b.p) * 30) * dt; b.y += b.vy * dt; b.life -= dt; b.a += b.spin * dt;
      k.x.save(); k.x.translate(b.x, b.y); k.x.rotate(b.a); k.x.scale(1, Math.cos(t / 130 + b.p));
      k.x.globalAlpha = Math.min(1, b.life); k.x.fillStyle = b.c; k.x.fillRect(-b.s / 2, -b.s / 2, b.s, b.s * 0.6); k.x.restore();
    });
    requestAnimationFrame(frame);
  }
  app.confetti = function () {
    if (reduced) return;
    var W = innerWidth, H = innerHeight, cols = ["#f6d77a", "#ffffff", "#e8465c", "#54c98b", "#8ec5ff"];
    for (var i = 0; i < (low ? 110 : 240); i++) {
      var side = i % 3;
      bits.push(side === 2
        ? { x: Math.random() * W, y: -Math.random() * H * 0.6, vx: 0, vy: 30 }
        : { x: side ? W + 5 : -5, y: H * (0.45 + Math.random() * 0.2), vx: (side ? -1 : 1) * (200 + Math.random() * W * 1.1), vy: -(150 + Math.random() * 450) });
      Object.assign(bits[bits.length - 1], { s: 5 + Math.random() * 7, c: cols[i % 5], a: Math.random() * 6, p: Math.random() * 6, spin: Math.random() * 8 - 4, life: 4 + Math.random() * 2.5 });
    }
  };
  if (!reduced) requestAnimationFrame(frame);
})();
