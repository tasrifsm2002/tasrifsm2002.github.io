/* The small working pictures on the Projects page.
   Each one is a <div class="viz" data-viz="name"> in the page and a function called "name" below. */
(function () {
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var path = function (n, f) { var d = ""; for (var i = 0; i <= n; i++) { var p = f(i / n); d += (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); } return d; };

  /* Calls tick(seconds since last frame) only while the picture is on screen. */
  var animate = function (el, tick) {
    var seen = false, last = 0, queued = false;
    var frame = function (t) { queued = false; if (!seen) return; tick(Math.min(0.05, (t - last) / 1000)); last = t; go(); };
    var go = function () { if (!queued && seen) { queued = true; requestAnimationFrame(frame); } };
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }).observe(el);
  };

  var make = {
    /* ---------------- projects ---------------- */
    lift: function (el) {
      var svg = el.querySelector("svg"), Y = function (f) { return 172 - f * 52; }, s = "";
      for (var f = 0; f < 4; f++) s += '<path class="grid" d="M60 ' + (Y(f) + 46) + 'H340"/><text x="62" y="' + (Y(f) + 28) + '">' + (f ? "Floor " + f : "Ground") + '</text><circle class="f-alt call" cx="250" cy="' + (Y(f) + 24) + '" r="7" opacity="0"/>';
      svg.innerHTML = '<rect class="f-line" x="160" y="14" width="64" height="206" rx="4"/>' + s + '<g id="cab"><rect class="f-bg" x="166" y="0" width="52" height="44" rx="3"/><rect class="f-main l" y="0" x="166" width="26" height="44"/><rect class="f-main r" y="0" x="192" width="26" height="44"/></g><path id="way" class="f-main" d="M296 104l14 22h-28z" opacity="0"/>';
      var calls = [0, 0, 0, 0], pos = 0, dir = 1, door = 0, hold = 0, state = "idle", touched = false, idle = 0;
      var cab = svg.querySelector("#cab"), L = cab.querySelector(".l"), R = cab.querySelector(".r"), way = svg.querySelector("#way"), marks = svg.querySelectorAll(".call"), out = el.querySelector("output"), keys = el.querySelectorAll("button");
      var ahead = function () { return calls.some(function (c, i) { return c && (dir > 0 ? i > pos + 0.01 : i < pos - 0.01); }); };
      var call = function (f) { calls[f] = 1; if (calm) { pos = f; calls[f] = 0; state = "idle"; draw(); out.textContent = "At " + (f ? "floor " + f : "ground"); } };
      var draw = function () {
        cab.setAttribute("transform", "translate(0 " + Y(pos).toFixed(1) + ")");
        L.setAttribute("width", 26 - 22 * door); R.setAttribute("width", 26 - 22 * door); R.setAttribute("x", 192 + 22 * door);
        way.setAttribute("opacity", state === "move" ? 1 : 0); way.setAttribute("transform", dir > 0 ? "" : "rotate(180 296 115)");
        calls.forEach(function (c, i) { marks[i].setAttribute("opacity", c); keys[i].classList.toggle("on", !!c); });
      };
      var tick = function (dt) {
        var at = Math.round(pos), here = Math.abs(pos - at) < 0.02;
        if (state === "open") { door = Math.min(1, door + dt * 2.5); if (door === 1 && (hold -= dt) < 0) state = "close"; }
        else if (state === "close") { door = Math.max(0, door - dt * 2.5); if (!door) state = "idle"; }
        else if (here && calls[at]) { pos = at; calls[at] = 0; state = "open"; hold = 0.8; }
        else if (ahead()) { state = "move"; pos = clamp(pos + dir * dt * 0.85, 0, 3); }
        else if (calls.some(Boolean)) dir = -dir;
        else { state = "idle"; idle += dt; if (!touched && idle > 1) { idle = 0; [[2, 0], [3, 1], [1, 3], [0, 2]][Math.floor(Math.random() * 4)].forEach(call); } }
        out.textContent = { idle: "Waiting", open: "Doors open", close: "Doors closing", move: dir > 0 ? "Going up" : "Going down" }[state];
        draw();
      };
      el.addEventListener("click", function (e) { if (e.target.dataset.floor) { touched = true; call(Number(e.target.dataset.floor)); } });
      draw(); if (!calm) animate(el, tick);
    },

    lna: function (el) {
      var svg = el.querySelector("svg"), gain = Math.pow(10, 18.79 / 20), extra = Math.pow(10, 0.52 / 20), A = 7, p = 0, noise = [];
      for (var i = 0; i < 400; i++) noise.push((Math.random() + Math.random() - 1) * 0.16);
      svg.innerHTML = '<path class="ink" d="M24 150V96M24 96L10 74M24 96L38 74M10 74H38"/><path class="faint" d="M24 115H150M232 115H392"/><path class="alt" id="in"/><path class="main" id="out"/><path class="f-main" d="M150 72L232 115L150 158Z"/>' +
        '<text class="t-alt" x="62" y="96">From antenna</text><text class="t-main" x="252" y="38">To the receiver</text><text x="150" y="192">18.8 dB gain</text><text x="150" y="210">0.52 dB noise figure</text>';
      var draw = function (dt) {
        p += dt * 1.1;
        var wave = function (x, k) { return A * Math.sin(x / 9 - p * 6) + A * k * noise[((Math.floor(x + p * 40) % 400) + 400) % 400]; };
        svg.querySelector("#in").setAttribute("d", path(90, function (u) { var x = 48 + u * 98; return [x, 115 - wave(x, 1)]; }));
        svg.querySelector("#out").setAttribute("d", path(140, function (u) { var x = 236 + u * 154; return [x, 115 - gain * wave(x, extra)]; }));
      };
      draw(0); if (!calm) animate(el, draw);
    },

    bode: function (el) {
      var svg = el.querySelector("svg"), slide = el.querySelector("input"), out = el.querySelector("output"), top = 114;
      var dB = function (f) { return 20 * Math.log10(5e5 / Math.sqrt(1 + Math.pow(f / 24, 2)) / Math.sqrt(1 + Math.pow(f / 17e6, 2))); };
      var X = function (l) { return 44 + l * 43; }, Y = function (d) { return 22 + (120 - d) * 1.16; };
      var grid = [0, 2, 4, 6, 8].map(function (l) { return '<path class="grid" d="M' + X(l) + ' 20V196"/><text x="' + X(l) + '" y="216" text-anchor="' + (l === 8 ? "end" : "middle") + '">' + ["1 Hz", "100 Hz", "10 kHz", "1 MHz", "100 MHz"][l / 2] + "</text>"; }).join("") +
        [120, 80, 40, 0].map(function (d) { return '<path class="grid" d="M44 ' + Y(d) + 'H388"/><text x="38" y="' + (Y(d) + 4) + '" text-anchor="end">' + d + "</text>"; }).join("");
      svg.innerHTML = '<g>' + grid + '</g><path class="main" d="' + path(200, function (u) { return [X(u * 8), Y(dB(Math.pow(10, u * 8)))]; }) + '"/>' +
        '<text x="' + (X(1.38) + 30) + '" y="' + (Y(top) + 10) + '">24 Hz</text><text x="' + (X(7.23) - 8) + '" y="' + (Y(0) + 18) + '" text-anchor="end">17 MHz</text><path class="faint" id="v"/><circle class="f-alt" id="d" r="6"/>';
      
      var show = function () {
        var l = Number(slide.value), f = Math.pow(10, l), g = dB(f), x = X(l), y = Y(g);
        svg.querySelector("#v").setAttribute("d", "M" + x + " 20V196");
        svg.querySelector("#d").setAttribute("cx", x); svg.querySelector("#d").setAttribute("cy", clamp(y, 16, 200));
        out.textContent = (f < 1e3 ? f.toFixed(0) + " Hz" : f < 1e6 ? (f / 1e3).toFixed(1) + " kHz" : (f / 1e6).toFixed(1) + " MHz") + ", " + g.toFixed(0) + " dB";
      };
      slide.addEventListener("input", show); show();
    },

    sun: function (el) {
      /* Power in watts every half hour from 07:00, read from the graph in the project report. */
      var fixed = [0, 0.3, 0.75, 1.7, 2.85, 4, 5.9, 8, 9.7, 13.7, 15.1, 15.9, 15.6, 10.4, 8, 5.7, 4.6, 3.8, 2.9], turned = [0.1, 1.9, 5.8, 6.6, 8.8, 9.8, 10, 11.6, 14.1, 15, 15.4, 15.7, 15, 14.7, 14, 12.8, 10.7, 9, 6.9];
      var svg = el.querySelector("svg"), slide = el.querySelector("input"), out = el.querySelector("output"), auto = !calm;
      var X = function (i) { return 40 + i * 18.6; }, Y = function (w) { return 200 - w * 7.2; };
      var at = function (a, t) { var i = Math.min(17, Math.floor(t)); return a[i] + (a[i + 1] - a[i]) * (t - i); };
      var line = function (a) { return path(18, function (u) { return [X(u * 18), Y(a[Math.round(u * 18)])]; }); };
      svg.innerHTML = [0, 5, 10, 15].map(function (w) { return '<path class="grid" d="M40 ' + Y(w) + 'H376"/><text x="34" y="' + (Y(w) + 4) + '" text-anchor="end">' + w + (w === 15 ? " W" : "") + "</text>"; }).join("") +
        [0, 6, 12, 18].map(function (i) { return '<text x="' + X(i) + '" y="219" text-anchor="middle">' + ["07:00", "10:00", "13:00", "16:00"][i / 6] + "</text>"; }).join("") +
        '<path class="alt" d="' + line(turned) + '"/><path class="main" d="' + line(fixed) + '"/><path class="faint" id="v"/><circle id="a" class="f-alt" r="5"/><circle id="b" class="f-main" r="5"/>' +
        '<text class="t-alt" x="62" y="104" id="ta">Tracking</text><text class="t-main" x="152" y="176">Fixed</text><circle id="s" r="9" fill="#e0a418"/>';
      var show = function () {
        var t = Number(slide.value), x = X(t), h = 7 + t / 2;
        svg.querySelector("#v").setAttribute("d", "M" + x + " 24V200");
        svg.querySelector("#a").setAttribute("cx", x); svg.querySelector("#a").setAttribute("cy", Y(at(turned, t)));
        svg.querySelector("#b").setAttribute("cx", x); svg.querySelector("#b").setAttribute("cy", Y(at(fixed, t)));
        svg.querySelector("#s").setAttribute("cx", x); svg.querySelector("#s").setAttribute("cy", 58 - 40 * Math.sin(Math.PI * (h - 5.5) / 12.5));
        out.textContent = String(Math.floor(h)).padStart(2, "0") + ":" + String(Math.floor(h % 1 * 60)).padStart(2, "0") + ", " + at(turned, t).toFixed(1) + " W against " + at(fixed, t).toFixed(1) + " W";
      };
      slide.addEventListener("input", function (e) { if (e.isTrusted) auto = false; show(); }); show();
      if (auto) { var t = 4; animate(el, function (dt) { if (!auto) return; t = (t + dt * 1.6) % 18; slide.value = t; show(); }); }
    },

    car: function (el) {
      var svg = el.querySelector("svg"), x = 200, y = 120, a = -90, v = 0, turn = 0, keys = el.querySelectorAll("button"), trail = [], heard = "stop", level = 0, p = 0;
      svg.innerHTML = '<path class="grid" d="M0 75H400M0 130H400M0 185H400M80 0V230M160 0V230M240 0V230M320 0V230"/><path class="faint" id="t" stroke-dasharray="3 5"/><g id="c"><rect class="f-line" x="-17" y="-15" width="9" height="30" rx="2"/><rect class="f-line" x="8" y="-15" width="9" height="30" rx="2"/><rect class="f-main" x="-21" y="-10" width="42" height="20" rx="5"/><rect class="f-alt" x="12" y="-7" width="6" height="14" rx="2"/></g><rect class="f-bg" x="0" y="0" width="400" height="40"/><path class="alt" id="w"/>';
      var draw = function () {
        svg.querySelector("#c").setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(1) + ")");
        svg.querySelector("#t").setAttribute("d", trail.map(function (q, i) { return (i && Math.hypot(q[0] - trail[i - 1][0], q[1] - trail[i - 1][1]) < 40 ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(""));
        svg.querySelector("#w").setAttribute("d", path(160, function (u) { return [u * 400, 20 + 15 * level * Math.exp(-Math.pow((u - 0.45) * 5, 2)) * Math.sin(u * 190 + p) * Math.sin(u * 23 + heard.length * 2)]; }));
      };
      var tick = function (dt) {
        p += dt * 30; level = Math.max(0.04, level - dt * 0.9);
        a += turn * dt * 95; x += Math.cos(a * Math.PI / 180) * v * dt; y += Math.sin(a * Math.PI / 180) * v * dt;
        if (x < -20) x = 420; if (x > 420) x = -20; if (y < 45) y = 245; if (y > 245) y = 45;
        if (v) { trail.push([x, y]); if (trail.length > 160) trail.shift(); }
        draw();
      };
      var say = function (word) {
        heard = word; level = 1;
        keys.forEach(function (k) { k.classList.toggle("on", k.dataset.word === word); });
        v = word === "stop" ? 0 : word === "reverse" ? -55 : 75; turn = word === "left" ? -1 : word === "right" ? 1 : 0;
        if (calm) for (var i = 0; i < 20; i++) tick(0.04);
      };
      el.addEventListener("click", function (e) { if (e.target.dataset.word) say(e.target.dataset.word); });
      say("right"); draw(); if (!calm) animate(el, tick);
    }
  };

  /* Research page: hold the videos still for people who ask for less motion. */
  if (calm) document.querySelectorAll(".sim video").forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); v.controls = true; });

  document.querySelectorAll("[data-viz]").forEach(function (el) { make[el.dataset.viz](el); });
})();
