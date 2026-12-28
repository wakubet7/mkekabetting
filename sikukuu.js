/* Mapambo ya sikukuu – Mkeka Betting
   Krismasi: hadi 26 Des 2026 · Mwaka Mpya: 27 Des 2026 – 3 Jan 2027
   Yanajiondoa yenyewe ifikapo 4 Jan 2027 (saa za Tanzania). Faili hili linaweza kufutwa baadaye.
   Kuanzia 1 Jan 2027 (00:00): ujumbe wa Heri ya Mwaka Mpya + fataki.
   Jaribio: ongeza ?sikukuu=xmas, ?sikukuu=ny au ?sikukuu=ny2027 kwenye URL. */
(function () {
  "use strict";
  var TZ = "Africa/Dar_es_Salaam";
  function today() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    } catch (e) {
      var d = new Date(Date.now() + 3 * 3600e3);
      return d.toISOString().slice(0, 10);
    }
  }
  var force = (location.search.match(/[?&]sikukuu=(xmas|ny2027|ny|off)/) || [])[1];
  var d = today(), mode = null;
  if (d >= "2026-12-01" && d < "2026-12-27") mode = "xmas";
  else if (d >= "2026-12-27" && d < "2027-01-04") mode = "ny";
  if (force) mode = force === "off" ? null : (force === "ny2027" ? "ny" : force);
  if (!mode) return;

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NY_AT = Date.parse("2027-01-01T00:00:00+03:00");
  function now() { return force === "ny2027" ? NY_AT + 1000 : Date.now(); }

  var css = [
    ".skk-bar{position:relative;z-index:21;display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 44px 8px 14px;font:600 .92rem/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;text-align:center;color:#fff;overflow:hidden}",
    ".skk-bar b{color:#FFD45C}",
    ".skk-bar .skk-x{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:15px;line-height:28px;cursor:pointer}",
    ".skk-bar .skk-x:hover{background:rgba(255,255,255,.28)}",
    ".skk-xmas{background:linear-gradient(90deg,#8E1020,#C3192D 50%,#8E1020)}",
    ".skk-ny{background:linear-gradient(90deg,#062F1E,#0D5A39 50%,#062F1E);border-bottom:1px solid rgba(233,164,0,.5)}",
    ".skk-cd{display:inline-flex;gap:4px;margin-left:4px}",
    ".skk-cd span{min-width:30px;padding:1px 5px;border-radius:6px;background:rgba(0,0,0,.28);font-variant-numeric:tabular-nums;color:#FFD45C}",
    ".skk-lights{position:absolute;left:0;right:0;bottom:-9px;height:12px;pointer-events:none;overflow:hidden;z-index:1}",
    ".skk-lights i{position:absolute;top:0;width:8px;height:11px;border-radius:50% 50% 45% 45%;box-shadow:0 0 8px currentColor;background:currentColor;animation:skkTw 1.6s ease-in-out infinite}",
    ".skk-lights i:nth-child(4n+1){color:#FF3B3B}.skk-lights i:nth-child(4n+2){color:#FFD24A;animation-delay:.4s}.skk-lights i:nth-child(4n+3){color:#3BE07A;animation-delay:.8s}.skk-lights i:nth-child(4n){color:#5AB8FF;animation-delay:1.2s}",
    "@keyframes skkTw{0%,100%{opacity:1}50%{opacity:.35}}",
    ".skk-hat{position:absolute;left:-6px;top:-12px;width:30px;height:24px;pointer-events:none;transform:rotate(-18deg)}",
    "#skk-fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:26}",
    "@media (max-width:600px){.skk-bar{font-size:.8rem;padding:7px 40px 7px 10px}.skk-cd span{min-width:24px;padding:1px 3px}.skk-hat{width:24px;height:19px;top:-9px}}",
    "@media (prefers-reduced-motion:reduce){.skk-lights i{animation:none}}"
  ].join("");

  function ready(fn) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn(); }

  ready(function () {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    /* Bango juu ya ukurasa */
    var closed = false;
    try { closed = sessionStorage.getItem("skk-closed-" + mode) === "1"; } catch (e) {}
    if (!closed) {
      var bar = document.createElement("div");
      bar.className = "skk-bar " + (mode === "xmas" ? "skk-xmas" : "skk-ny");
      bar.setAttribute("role", "note");
      var msg = document.createElement("span");
      bar.appendChild(msg);
      var x = document.createElement("button");
      x.className = "skk-x"; x.type = "button"; x.setAttribute("aria-label", "Funga"); x.textContent = "✕";
      x.onclick = function () { bar.remove(); try { sessionStorage.setItem("skk-closed-" + mode, "1"); } catch (e) {} };
      bar.appendChild(x);
      document.body.insertBefore(bar, document.body.firstChild);

      if (mode === "xmas") {
        msg.innerHTML = "🎄 <b>Heri ya Krismasi!</b> Mkeka Betting inakutakia sikukuu njema. Furahia mechi za Boxing Day kwa kiasi 🎁";
      } else {
        var tick = function () {
          var left = NY_AT - now();
          if (left > 0 && force !== "ny") {
            var s = Math.floor(left / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
            var p = function (n) { return (n < 10 ? "0" : "") + n; };
            msg.innerHTML = "🎆 <b>Mwaka Mpya 2027</b> unakaribia! Zimebaki <span class='skk-cd'><span>" + dd + "</span></span> siku <span class='skk-cd'><span>" + p(hh) + ":" + p(mm) + ":" + p(ss) + "</span></span> · Asante kwa kuwa nasi 2026 🥂";
          } else if (left > 0) {
            msg.innerHTML = "🎆 <b>Mwaka Mpya 2027</b> unakaribia! Asante kwa kuwa nasi mwaka 2026 🥂";
          } else {
            msg.innerHTML = "🎉 <b>Heri ya Mwaka Mpya 2027!</b> Mwaka mpya, mikeka mipya. Cheza kwa kiasi 🥂";
          }
        };
        tick();
        setInterval(tick, 1000);
      }
    }

    /* Taa za Krismasi chini ya header + kofia ya Santa kwenye logo */
    var header = document.querySelector("header.top");
    if (header && mode === "xmas") {
      var lights = document.createElement("div"); lights.className = "skk-lights"; lights.setAttribute("aria-hidden", "true");
      var n = Math.ceil(window.innerWidth / 34);
      for (var i = 0; i < n; i++) { var b = document.createElement("i"); b.style.left = (i * 34 + 12) + "px"; lights.appendChild(b); }
      header.appendChild(lights);
      var logo = header.querySelector(".logo");
      if (logo) {
        if (getComputedStyle(logo).position === "static") logo.style.position = "relative";
        var hat = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        hat.setAttribute("viewBox", "0 0 40 32"); hat.setAttribute("class", "skk-hat"); hat.setAttribute("aria-hidden", "true");
        hat.innerHTML = '<path d="M4 25 C8 10 20 2 33 6 C30 10 28 16 30 23 Z" fill="#D2232F"/><rect x="1" y="22" width="32" height="8" rx="4" fill="#fff"/><circle cx="34" cy="7" r="4.5" fill="#fff"/>';
        logo.appendChild(hat);
      }
    }

    /* Fataki za Mwaka Mpya: zinaanza 1 Jan 2027 saa 00:00 (hata ukurasa ukiwa wazi) */
    var fwDone = false;
    function fireworks(RUN) {
      var c = document.createElement("canvas"); c.id = "skk-fw"; c.setAttribute("aria-hidden", "true");
      c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:27";
      document.body.appendChild(c);
      var x = c.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
      function sz() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
      sz(); addEventListener("resize", sz);
      var cols = ["#FFD45C", "#E9A400", "#FF4D5E", "#3BE07A", "#5AB8FF", "#FFFFFF", "#C77DFF"];
      var rockets = [], sparks = [], t0 = performance.now(), last = 0, raf;
      function pick() { return cols[(Math.random() * cols.length) | 0]; }
      function launch() { rockets.push({ x: W * (.15 + Math.random() * .7), y: H + 5, vx: (Math.random() - .5) * 1.2, vy: -(Math.sqrt(H) * .55 + Math.random() * 2), ty: H * (.12 + Math.random() * .3), c: pick() }); }
      function burst(r) {
        var n = 46 + ((Math.random() * 30) | 0), c2 = Math.random() < .35 ? pick() : r.c;
        for (var i = 0; i < n; i++) { var a = i / n * 6.283, sp = 1.4 + Math.random() * 3.2; sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < .5 ? r.c : c2 }); }
      }
      function fr(t) {
        var el = t - t0, fade = el > RUN ? Math.max(0, 1 - (el - RUN) / 2500) : 1;
        x.globalCompositeOperation = "destination-out"; x.fillStyle = "rgba(0,0,0,.22)"; x.fillRect(0, 0, W, H);
        x.globalCompositeOperation = "lighter";
        if (el < RUN && t - last > (W < 600 ? 650 : 420)) { last = t; launch(); if (Math.random() < .35) launch(); }
        for (var i = rockets.length - 1; i >= 0; i--) {
          var r = rockets[i]; r.x += r.vx; r.y += r.vy; r.vy += .06;
          x.globalAlpha = fade; x.fillStyle = r.c; x.beginPath(); x.arc(r.x, r.y, 2.2, 0, 6.283); x.fill();
          if (r.vy >= -1 || r.y <= r.ty) { burst(r); rockets.splice(i, 1); }
        }
        for (i = sparks.length - 1; i >= 0; i--) {
          var p = sparks[i]; p.x += p.vx; p.y += p.vy; p.vx *= .985; p.vy = p.vy * .985 + .045; p.life -= .012;
          if (p.life <= 0) { sparks.splice(i, 1); continue; }
          x.globalAlpha = fade * p.life; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 1.8, 0, 6.283); x.fill();
        }
        x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
        if (fade > 0) raf = requestAnimationFrame(fr); else c.remove();
      }
      raf = requestAnimationFrame(fr);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) cancelAnimationFrame(raf); else if (c.isConnected) raf = requestAnimationFrame(fr);
      });
    }
    if (mode === "ny" && !reduce) {
      var wasBefore = now() < NY_AT;
      var fwCheck = function () {
        if (fwDone || now() < NY_AT) return;
        fwDone = true;
        var old = document.getElementById("skk-fx"); if (old) old.remove();
        fireworks(wasBefore ? 60000 : 30000);
      };
      fwCheck();
      if (!fwDone) var fwT = setInterval(function () { fwCheck(); if (fwDone) clearInterval(fwT); }, 1000);
    }

    /* Theluji (Krismasi) au vipande vya dhahabu (Mwaka Mpya) */
    if (reduce || fwDone) return;
    var cv = document.createElement("canvas"); cv.id = "skk-fx"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), parts = [];
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    var count = Math.round(Math.min(46, Math.max(18, innerWidth / 32)));
    var cols = ["#E9A400", "#FFD45C", "#FFFFFF", "#3BE07A", "#C3192D"];
    function mk(top) {
      return mode === "xmas"
        ? { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 1.2 + Math.random() * 2.6, vy: .35 + Math.random() * .8, vx: 0, ph: Math.random() * 6.28, a: .55 + Math.random() * .4 }
        : { x: Math.random() * W, y: top ? -10 : Math.random() * H, w: 4 + Math.random() * 4, h: 7 + Math.random() * 6, vy: .6 + Math.random() * 1.1, ph: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .12, c: cols[(Math.random() * cols.length) | 0] };
    }
    for (var k = 0; k < count; k++) parts.push(mk(false));
    var start = performance.now(), RUN = mode === "xmas" ? 45000 : 20000, raf;
    function frame(t) {
      var el = t - start, fade = el > RUN ? Math.max(0, 1 - (el - RUN) / 3000) : 1;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.ph += .02; p.y += p.vy; p.x += Math.sin(p.ph) * (mode === "xmas" ? .45 : .8);
        if (p.y > H + 12) { if (fade < 1) continue; parts[i] = p = mk(true); }
        ctx.globalAlpha = fade * (p.a || .9);
        if (mode === "xmas") { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
        else { p.rot += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.ph * 2)), p.w, p.h * Math.abs(Math.cos(p.ph * 2)) + 1); ctx.restore(); }
      }
      ctx.globalAlpha = 1;
      if (fade > 0) raf = requestAnimationFrame(frame); else cv.remove();
    }
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancelAnimationFrame(raf); else if (cv.isConnected) raf = requestAnimationFrame(frame);
    });
  });
})();
