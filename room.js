(function () {
  "use strict";
  var app = window.App, C = window.CONFIG, R = C.room;
  var $ = function (s) { return document.querySelector(s); };
  var room = $("#room"), plug = $("#plug"), socket = $("#socket"), stocking = $("#stocking"), hint = $("#hint"), reread = $("#reread");
  var ms = function (n) { return app.reduced ? 0 : n; };
  var wait = function (n) { return new Promise(function (ok) { setTimeout(ok, ms(n)); }); };
  function anim(el, frames, opt) {
    if (app.reduced) return Promise.resolve();
    var a = el.animate(frames, Object.assign({ fill: "both", easing: "cubic-bezier(.22,.8,.24,1)" }, opt));
    return a.finished.then(function () { a.commitStyles(); a.cancel(); }).catch(function () {});
  }

  /* ---------- ข้อความ ---------- */
  document.title = C.pageTitle;
  $("#sign small").textContent = R.signTop; $("#sign b").textContent = R.signMain;
  reread.textContent = R.reread;
  $("#letter-close").textContent = C.letter.close;
  $("#tree-box h2").textContent = C.tree.title; $("#tree-box p").textContent = C.tree.hint; $("#tree-box button").textContent = C.tree.close;
  var popup = $("#popup");
  app.C = C; app.$ = $;
  app.popup = function (title, text, close) {
    $("#popup-title").textContent = title; $("#popup-title").hidden = !title;
    $("#popup-text").textContent = text; $("#popup-close").textContent = close;
    popup.showModal();
  };
  document.querySelectorAll("[data-secret]").forEach(function (el) {
    var k = el.dataset.secret;
    el.setAttribute("aria-label", C.secrets[k + "Label"]);
    el.addEventListener("click", function () { app.popup(C.secrets.title, C.secrets[k], C.secrets.close); });
  });

  /* ---------- ภาพวาด ---------- */
  $("#wreath").innerHTML = '<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="19" fill="none" stroke="#1f7a4a" stroke-width="12"/><circle cx="30" cy="30" r="19" fill="none" stroke="#2fa061" stroke-width="7" stroke-dasharray="6 4"/><g fill="#e23b4e"><circle cx="14" cy="24" r="3"/><circle cx="46" cy="36" r="3"/><circle cx="22" cy="47" r="3"/><path d="M30 14L16 6v14zM30 14l14-8v14z"/><circle cx="30" cy="13" r="4"/></g></svg>';
  $("#gifts").innerHTML = '<svg viewBox="0 0 150 70" aria-hidden="true"><g><rect x="4" y="30" width="38" height="40" rx="3" fill="#2e8b57"/><rect x="19" y="30" width="8" height="40" fill="#f3d27a"/><rect x="9" y="12" width="28" height="18" rx="3" fill="#d63a4c"/><path d="M23 12q-14-14-11 0zm0 0q14-14 11 0z" fill="#f3d27a"/></g><g><rect x="54" y="56" width="50" height="14" rx="2" fill="#b32d3f"/><rect x="58" y="43" width="44" height="13" rx="2" fill="#2f7d56"/><rect x="52" y="31" width="46" height="12" rx="2" fill="#c9433f"/><path d="M60 59h40M63 46h35M57 34h37" stroke="#fff3d6" stroke-width="3"/></g><g><path d="M112 42h26v22q0 6-6 6h-14q-6 0-6-6z" fill="#d63a4c"/><path d="M138 48q11 0 8 8t-9 7" fill="none" stroke="#d63a4c" stroke-width="4"/><path d="M118 56l7-7 7 7-7 7z" fill="#fff"/><ellipse cx="125" cy="42" rx="13" ry="4" fill="#fff4e4"/></g></svg>';
  var deco = "", cols = ["#e23b4e", "#ffd45e", "#fff"];
  [[50,44],[68,56],[40,70],[60,80],[82,74],[30,96],[52,104],[76,98],[92,104],[60,58]].forEach(function (p, i) {
    deco += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 2 ? 4 : 5) + '" fill="' + cols[i % 3] + '"/>';
  });
  $("#mini-tree").innerHTML = '<svg viewBox="0 0 120 170" aria-hidden="true"><defs><linearGradient id="fir" x1="0" x2="1"><stop offset="0" stop-color="#3fae6c"/><stop offset="1" stop-color="#145a38"/></linearGradient><radialGradient id="shine"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#ffd45e" stop-opacity="0"/></radialGradient></defs><path d="M60 16Q76 48 90 56Q80 60 75 58Q90 82 104 88Q92 94 84 91Q100 112 112 120Q60 142 8 120Q20 112 36 91Q28 94 16 88Q30 82 45 58Q40 60 30 56Q44 48 60 16Z" fill="url(#fir)"/>' + deco + '<circle class="star-glow" cx="60" cy="17" r="24" fill="url(#shine)"/><path d="M60 3l4 10 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1z" fill="#ffd45e"/><path d="M34 130h52l-7 34q-1 6-8 6H49q-7 0-8-6z" fill="#fbf6ea"/><rect x="31" y="126" width="58" height="10" rx="4" fill="#fff"/></svg>';
  stocking.innerHTML = '<svg viewBox="0 0 90 120" aria-hidden="true"><path d="M45 0v14" stroke="#e8d3a0" stroke-width="3"/><path d="M22 34h44v44q18 12 14 27t-24 14L22 100q-14-9-6-23l6-9z" fill="#d52f42"/><path d="M22 100q-14-9-6-23q18 0 22 17q-5 11-16 6zM60 114q-9-18 8-28q12 1 12 12q-2 16-20 16z" fill="#1f7a4a"/><rect x="15" y="14" width="58" height="26" rx="11" fill="#fff8ea"/></svg><span></span>';
  stocking.querySelector("span").textContent = R.stockingTag;

  /* ---------- รูปบนราวไฟ ---------- */
  var mountain = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#9fc3d9"/><circle cx="72" cy="26" r="11" fill="#fff6cf"/><path d="M0 80L32 40l24 32 16-20 28 34v14H0z" fill="#4d7d78"/><path d="M0 86q30-14 55-2t45-4v20H0z" fill="#f4f8ff"/></svg>';
  function picture(src) {
    var d = document.createElement("div"); d.className = "picture";
    if (!src) { d.innerHTML = mountain; return d; }
    var img = new Image(); img.alt = "";
    img.onerror = function () { d.innerHTML = mountain; };
    img.src = src; d.appendChild(img); return d;
  }
  var photos = C.photos.slice(0, 5).map(function (src, i) {
    var b = document.createElement("button");
    b.className = "polaroid"; b.setAttribute("aria-label", "รูปที่ " + (i + 1));
    b.appendChild(picture(src));
    var wrap = document.createElement("div"); wrap.className = "hang-point";
    wrap.innerHTML = '<i class="peg"></i>'; wrap.appendChild(b);
    $("#photos").appendChild(wrap);
    var p = { el: b, wrap: wrap, src: src, i: i };
    b.addEventListener("click", function () { view(p); });
    return p;
  });

  /* ---------- จัดวางตามขนาดจอ ---------- */
  var W, H, home, end, pos, bulbs = [];
  function layout() {
    W = room.clientWidth; H = room.clientHeight;
    var tall = W < H;
    var pw = tall ? Math.min(W * 0.245, H * 0.125) : Math.min(W * 0.11, H * 0.145);
    room.style.setProperty("--pw", pw + "px");
    var wires = tall ? [[0.245, 0.028], [0.435, 0.028]] : [[0.25, 0.045], [0.485, 0.045]];
    var spots = tall ? [[0.17, 0], [0.5, 0], [0.83, 0], [0.3, 1], [0.7, 1]] : [[0.2, 0], [0.5, 0], [0.8, 0], [0.33, 1], [0.67, 1]];
    var y = function (w, t) { return (wires[w][0] + wires[w][1] * 4 * t * (1 - t)) * H; };
    var paths = "";
    wires.forEach(function (w) { paths += '<path d="M0 ' + w[0] * H + " Q" + W / 2 + " " + (w[0] + w[1] * 2) * H + " " + W + " " + w[0] * H + '"/>'; });
    $("#wires").innerHTML = paths;
    var n = tall ? 9 : 17, holder = $("#bulbs");
    holder.innerHTML = ""; bulbs = [];
    wires.forEach(function (_, w) {
      for (var i = 0; i < n; i++) {
        var t = (i + 0.5) / n, s = document.createElement("i");
        s.className = "bulb c" + ((i + w) % 3) + (app.lit ? " on" : "");
        s.style.left = t * W + "px"; s.style.top = y(w, t) + "px"; s.style.animationDelay = -((i * 0.37 + w) % 2.4) + "s";
        holder.appendChild(s); bulbs.push({ el: s, t: t });
      }
    });
    photos.forEach(function (p, i) {
      var s = spots[i];
      p.wrap.style.left = s[0] * W + "px"; p.wrap.style.top = y(s[1], s[0]) + "px";
      p.wrap.style.rotate = [-3, 2, 4, 3, -4][i] + "deg"; p.t = s[0];
    });
    home = { x: W * (tall ? 0.24 : 0.14), y: H * 0.945 };
    end = { x: W * 0.9 - 46, y: H * 0.945 };
    socket.style.left = W * 0.9 + "px"; socket.style.top = H * 0.945 + "px";
    $("#guide").setAttribute("d", "M" + (home.x + 34) + " " + home.y + "L" + (end.x - 30) + " " + end.y);
    var at = app.lit ? end : home; place(at.x, at.y);
  }
  function place(x, y) {
    pos = { x: x, y: y };
    plug.style.left = x + "px"; plug.style.top = y + "px";
    $("#wire").setAttribute("d", "M-10 " + H * 0.66 + "C0 " + (H * 1.01) + " " + x * 0.55 + " " + H * 1.0 + " " + (x - 24) + " " + y);
  }
  function glide(to, time) {
    var from = { x: pos.x, y: pos.y }, t0 = performance.now();
    return new Promise(function (ok) {
      (function step(t) {
        var k = Math.min(1, (t - t0) / Math.max(1, ms(time))), e = 1 - Math.pow(1 - k, 3);
        place(from.x + (to.x - from.x) * e, from.y + (to.y - from.y) * e);
        if (k < 1) requestAnimationFrame(step); else ok();
      })(t0);
    });
  }
  function swing(el, deg) {
    anim(el, [{ rotate: "0deg" }, { rotate: deg + "deg" }, { rotate: -deg * 0.65 + "deg" }, { rotate: deg * 0.38 + "deg" }, { rotate: -deg * 0.18 + "deg" }, { rotate: "0deg" }],
      { duration: 1700, easing: "ease-in-out", fill: "none" });
  }

  /* ---------- เสียบปลั๊ก: ไฟติดไล่จากซ้ายไปขวา ห้องค่อย ๆ สว่าง รูปค่อย ๆ ขึ้นภาพ ---------- */
  var connecting = false, drag = null, viewed = new Set(), letterRead = false;
  var lockables = [$("#photos"), stocking, $("#gifts"), $("#mini-tree"), $("#moon")];
  function say(text) {
    if (hint.textContent === text && hint.classList.contains("show")) return;
    hint.classList.remove("show"); void hint.offsetWidth;
    hint.textContent = text; hint.classList.add("show");
  }
  function connect() {
    if (connecting) return;
    connecting = true; drag = null; plug.disabled = socket.disabled = true;
    glide(end, 620).then(function () {
      app.lit = true; room.classList.add("plugged"); hint.classList.remove("show");
      anim(socket, [{ scale: 1 }, { scale: 1.22 }, { scale: 1 }], { duration: 450 });
      return wait(350);
    }).then(function () {
      room.classList.add("lit");
      bulbs.forEach(function (b) { setTimeout(function () { b.el.classList.add("on"); }, ms(b.t * 1300)); });
      photos.forEach(function (p) {
        setTimeout(function () { swing(p.el, p.i % 2 ? -11 : 11); }, ms(p.t * 1300));
        setTimeout(function () { p.el.classList.add("developed"); }, ms(700 + p.i * 330));
      });
      return wait(2700);
    }).then(function () {
      room.classList.add("signed");
      return wait(1100);
    }).then(function () {
      lockables.forEach(function (el) { el.inert = false; });
      progress();
    });
  }
  function progress() {
    if (letterRead) return say(R.after);
    var all = viewed.size >= photos.length;
    stocking.classList.toggle("glow", all);
    say(all ? R.stockingHint : R.photoHint + "\n" + R.seen + " " + viewed.size + "/" + photos.length);
  }
  plug.addEventListener("pointerdown", function (e) {
    if (connecting) return;
    drag = { sx: e.clientX, sy: e.clientY, x: pos.x, y: pos.y, moved: false };
    plug.setPointerCapture(e.pointerId);
  });
  plug.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    place(Math.min(Math.max(drag.x + dx, 30), end.x), Math.min(Math.max(drag.y + dy, H * 0.6), H - 20));
    if (Math.hypot(pos.x - end.x, pos.y - end.y) < 30) connect();
  });
  plug.addEventListener("pointerup", function () {
    if (!drag) return;
    var near = Math.hypot(pos.x - end.x, pos.y - end.y) < 90, tap = !drag.moved;
    drag = null;
    if (near || tap) connect(); else glide(home, 500);
  });
  plug.addEventListener("pointercancel", function () { drag = null; glide(home, 400); });
  plug.addEventListener("click", function (e) { if (e.detail === 0) connect(); });
  socket.addEventListener("click", connect);

  /* ---------- รูปลอยออกจากราวมากลางจอ ---------- */
  var viewer = $("#viewer"), current = null, busy = false;
  function flight(p, big) {
    var a = p.el.getBoundingClientRect(), b = big.getBoundingClientRect();
    return "translate(" + (a.left + a.width / 2 - b.left - b.width / 2) + "px," + (a.top + a.height / 2 - b.top - b.height / 2) + "px) scale(" + a.width / b.width + ")";
  }
  function view(p) {
    if (busy || current) return;
    busy = true;
    var big = document.createElement("div"); big.className = "polaroid big developed";
    big.appendChild(picture(p.src));
    viewer.replaceChildren(big); viewer.hidden = false; room.inert = true;
    var from = flight(p, big);
    p.el.style.visibility = "hidden"; current = { p: p, big: big };
    requestAnimationFrame(function () { viewer.classList.add("show"); });
    anim(big, [{ transform: from, filter: "blur(0px)" }, { filter: "blur(5px)", offset: 0.3 }, { transform: "translate(0,-8px) scale(1.04) rotate(2deg)", filter: "blur(0px)", offset: 0.75 }, { transform: "none", filter: "blur(0px)" }], { duration: 700 })
      .then(function () { busy = false; viewer.focus({ preventScroll: true }); });
  }
  function unview() {
    if (busy || !current) return;
    busy = true;
    var c = current;
    viewer.classList.remove("show");
    anim(c.big, [{ transform: "none", filter: "blur(0px)" }, { filter: "blur(4px)", offset: 0.5 }, { transform: flight(c.p, c.big), filter: "blur(0px)" }], { duration: 550, easing: "cubic-bezier(.5,0,.2,1)" })
      .then(function () {
        c.p.el.style.visibility = ""; viewer.hidden = true; viewer.replaceChildren(); room.inert = false;
        current = null; busy = false; swing(c.p.el, 9); viewed.add(c.p.i); progress();
      });
  }
  viewer.addEventListener("click", unview);

  /* ---------- ม้วนจดหมายลอยจากถุงเท้า → คลี่ → กระดาษโปรย ---------- */
  var letter = $("#letter"), scroll = $("#scroll"), sheet = $("#sheet"), paper = $("#paper"), timers = [];
  function add(tag, cls, text) { var el = document.createElement(tag); el.className = cls; el.textContent = text; paper.appendChild(el); return el; }
  add("h2", "line", C.letter.greeting);
  C.letter.paragraphs.forEach(function (t) { add("p", "line", t); });
  add("p", "line right", C.letter.closing); add("p", "line right name", C.letter.signature);
  var lines = [].slice.call(paper.children);
  function showAll() { timers.forEach(clearTimeout); lines.forEach(function (l) { l.classList.add("shown"); }); }
  paper.addEventListener("click", showAll);
  function fromStocking() {
    var a = stocking.getBoundingClientRect(), b = scroll.getBoundingClientRect();
    return "translate(" + (a.left + a.width / 2 - b.left - b.width / 2) + "px," + (a.top + a.height * 0.2 - b.top - b.height / 2) + "px) scale(.18) rotate(-35deg)";
  }
  function openLetter() {
    if (busy || !letter.hidden) return;
    busy = true; room.inert = true; reread.hidden = true; hint.classList.remove("show"); stocking.classList.remove("glow");
    letter.hidden = false; scroll.className = "scroll"; sheet.style.height = "0px";
    lines.forEach(function (l) { l.classList.remove("shown"); }); paper.scrollTop = 0;
    requestAnimationFrame(function () { letter.classList.add("show"); });
    anim(scroll, [{ transform: fromStocking() }, { transform: "translate(0,-26px) scale(1.12) rotate(8deg)", offset: 0.7 }, { transform: "none" }], { duration: 1100 })
      .then(function () { swing(scroll, 5); return wait(550); })
      .then(function () {
        scroll.classList.add("untied");
        return wait(350);
      }).then(function () {
        var h = paper.offsetHeight;
        app.confetti();
        lines.forEach(function (l, i) { timers.push(setTimeout(function () { l.classList.add("shown"); }, ms(350 + i * 450))); });
        return anim(sheet, [{ height: "0px" }, { height: h + "px" }], { duration: 1200, easing: "cubic-bezier(.3,.9,.3,1)" }).then(function () {
          sheet.style.height = h + "px"; scroll.classList.add("open"); busy = false;
          paper.focus({ preventScroll: true });
        });
      });
  }
  function closeLetter() {
    if (busy || letter.hidden) return;
    busy = true; showAll(); scroll.classList.remove("open");
    anim(sheet, [{ height: sheet.offsetHeight + "px" }, { height: "0px" }], { duration: 600, easing: "ease-in-out" }).then(function () {
      sheet.style.height = "0px"; scroll.classList.remove("untied"); letter.classList.remove("show");
      return anim(scroll, [{ transform: "none" }, { transform: fromStocking() }], { duration: 750, easing: "cubic-bezier(.5,0,.3,1)" });
    }).then(function () {
      letter.hidden = true; scroll.style.transform = ""; room.inert = false; busy = false; letterRead = true;
      swing(stocking, 14); say(R.after); reread.hidden = false;
    });
  }
  stocking.addEventListener("click", function () {
    if (letterRead || viewed.size >= photos.length) openLetter();
    else { swing(stocking, 14); say(R.locked + "\n" + R.seen + " " + viewed.size + "/" + photos.length); }
  });
  reread.addEventListener("click", openLetter);
  $("#letter-close").addEventListener("click", closeLetter);
  $("#mini-tree").addEventListener("click", function () { $("#tree-box").showModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") unview(); });

  lockables.forEach(function (el) { el.inert = true; });
  window.addEventListener("resize", layout);
  layout(); say(R.plugHint);
})();
