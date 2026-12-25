/* ต้นคริสต์มาสแตะได้ */
(function () {
  "use strict";
  var app = window.App, $ = app.$, C = app.C.tree;
  var spots = [[180, 112], [156, 165], [211, 180], [132, 236], [199, 246], [247, 270],
    [101, 318], [164, 310], [226, 335], [125, 386], [200, 396], [275, 390]];
  var order = [0, 1, 2, 4, 3, 5, 6, 8, 9, 11, 7, 10];
  var colors = [["#d94b5c", "#7a1727"], ["#ffe4a3", "#a97d2c"], ["#5fbf8b", "#12553a"], ["#f4f7fb", "#8b99b0"]];

  var defs = colors.map(function (c, i) {
    return '<radialGradient id="ball' + i + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></radialGradient>';
  }).join("");

  var tiers = [[52, 150, 70], [105, 225, 100], [170, 300, 126], [240, 370, 148], [310, 440, 166]];
  var needles = tiers.slice().reverse().map(function (t, i) {
    var top = t[0], y = t[1], w = t[2], d = "M180 " + top + "Q" + (180 + w * 0.35) + " " + (y - 35) + " " + (180 + w) + " " + y;
    for (var k = 1; k <= 8; k++) {
      var x = 180 + w - (2 * w * k) / 8;
      d += "Q" + (x + w / 8) + " " + (y + 20) + " " + x + " " + y;
    }
    d += "Q" + (180 - w * 0.35) + " " + (y - 35) + " 180 " + top + "Z";
    return '<path d="' + d + '" fill="' + ["#0f3326", "#123d2c", "#164833", "#1a533a", "#1f5d41"][i] + '"/>';
  }).join("");

  var lights = "";
  [[150, 130, 215, 125], [128, 205, 238, 195], [103, 270, 260, 250], [78, 345, 285, 310], [55, 420, 305, 372]].forEach(function (s, r) {
    for (var k = 0; k <= 10; k++) {
      var t = k / 10, x = s[0] + (s[2] - s[0]) * t, y = s[1] + (s[3] - s[1]) * t + Math.sin(t * Math.PI) * 24;
      lights += '<circle class="bulb b' + ((k + r) % 3) + '" cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="3" fill="#ffe2a0"/>';
    }
  });

  var balls = C.messages.slice(0, spots.length).map(function (m, i) {
    var p = spots[order[i]];
    return '<g class="hang" data-i="' + i + '" role="button" tabindex="0" aria-label="' + C.baubleLabel + " " + (i + 1) + '" transform="translate(' + p[0] + " " + p[1] + ')">' +
      '<circle r="24" fill="transparent"/><g class="ball"><rect x="-4" y="-19" width="8" height="6" fill="#d8b97a"/>' +
      '<circle r="15" fill="url(#ball' + (i % 4) + ')"/><ellipse cx="-5" cy="-6" rx="4" ry="2.5" fill="#fff" opacity=".55"/></g></g>';
  }).join("");

  var star = '<g class="topstar" data-i="star" role="button" tabindex="0" aria-label="' + C.starLabel + '" transform="translate(180 46)">' +
    '<circle r="34" fill="transparent"/><circle class="halo" r="30" fill="#ffd98a" opacity=".2"/>' +
    '<path d="M0-26L7-9L25-8L11 4L16 22L0 12L-16 22L-11 4L-25-8L-7-9Z" fill="#f3d589" stroke="#fff3cd"/></g>';

  $("#tree").innerHTML = '<svg viewBox="0 0 360 500"><defs>' + defs + "</defs>" +
    '<ellipse cx="180" cy="478" rx="160" ry="16" fill="#dfe9fb" opacity=".85"/>' +
    '<path d="M160 435h40l5 42h-50z" fill="#4a2c1f"/>' + needles + lights + balls + star + "</svg>";

  function pick(el) {
    el.classList.remove("wiggle");
    void el.getBoundingClientRect();
    el.classList.add("wiggle");
    var i = el.dataset.i;
    setTimeout(function () {
      app.popup("", i === "star" ? C.starMessage : C.messages[+i], C.close);
    }, app.reduced ? 0 : 420);
  }
  $("#tree").querySelectorAll("[data-i]").forEach(function (el) {
    el.addEventListener("click", function () { pick(el); });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(el); }
    });
  });
})();
