// ============================================================
// INTRO - PERDEAUA DE BUN VENIT (anotimpuri + sărbători)
// Folosește configurările din date.js (MESAJE_INTRO etc.)
// Rulează direct pe GitHub Pages, fără server.
// ============================================================
(function () {
  "use strict";

  var root = document.documentElement;
  var curtain = document.getElementById("introCurtain");

  // Semnal către scriptul de siguranță din <head> că fișierul s-a încărcat
  window.__introReady = true;

  var SESSION_KEY = "criss_intro_seen";

  // ---------- Teme vizuale ----------
  // c1/c2/c3 = culorile fundalului, glow = lumina din spate, accent = culoarea numelui
  // straturi: fall (cad), rise (urcă), twinkle (clipesc pe loc)
  var TEME = {
    primavara: {
      eticheta: "🌸 Primăvara",
      c: ["#1d0f1c", "#4a1d3d", "#7a2f55"], glow: "rgba(255,179,209,0.38)", accent: "#ffc2dc",
      straturi: [
        { tip: "fall", simboluri: ["🌸", "💮", "🌷"], nr: 16 },
        { tip: "twinkle", simboluri: ["✦"], nr: 8 }
      ]
    },
    vara: {
      eticheta: "☀️ Vara",
      c: ["#04202b", "#0f5a6b", "#d9703a"], glow: "rgba(255,224,138,0.42)", accent: "#ffe08a",
      straturi: [
        { tip: "rise", simboluri: ["🫧", "✨", "🌻", "🦋"], nr: 14 },
        { tip: "twinkle", simboluri: ["✦", "✧"], nr: 10 }
      ]
    },
    toamna: {
      eticheta: "🍂 Toamna",
      c: ["#1c0a0a", "#5a1e12", "#a0521a"], glow: "rgba(255,179,92,0.36)", accent: "#ffb35c",
      straturi: [
        { tip: "fall", simboluri: ["🍂", "🍁", "🍃"], nr: 18 },
        { tip: "twinkle", simboluri: ["✦"], nr: 6 }
      ]
    },
    iarna: {
      eticheta: "❄️ Iarna",
      c: ["#060b1a", "#14274e", "#3b5f93"], glow: "rgba(207,232,255,0.36)", accent: "#cfe8ff",
      straturi: [
        { tip: "fall", simboluri: ["❄️", "❅", "❆", "✦"], nr: 22 },
        { tip: "twinkle", simboluri: ["✧"], nr: 8 }
      ]
    },
    craciun: {
      eticheta: "🎄 Crăciun fericit",
      c: ["#1a0608", "#6b0f1a", "#14532d"], glow: "rgba(255,209,102,0.36)", accent: "#ffd166",
      straturi: [
        { tip: "fall", simboluri: ["❄️", "❅", "🎄", "⭐"], nr: 20 },
        { tip: "twinkle", simboluri: ["✨", "✦"], nr: 10 }
      ]
    },
    revelion: {
      eticheta: "🥂 Revelion",
      c: ["#07040f", "#1e0f3f", "#3b1a63"], glow: "rgba(255,209,102,0.4)", accent: "#ffd166",
      straturi: [
        { tip: "rise", simboluri: ["✨", "🎇", "🥂", "✦"], nr: 16 },
        { tip: "fall", simboluri: ["🎊", "⭐"], nr: 10 }
      ]
    },
    anulnou: {
      eticheta: "🎆 La mulți ani",
      c: ["#050816", "#0f2a4a", "#4a3b6b"], glow: "rgba(220,230,255,0.38)", accent: "#e8eeff",
      straturi: [
        { tip: "rise", simboluri: ["🎆", "✨", "🎇"], nr: 14 },
        { tip: "twinkle", simboluri: ["✦", "✧"], nr: 12 }
      ]
    },
    paste: {
      eticheta: "🐣 Paște fericit",
      c: ["#0f1a10", "#2f5233", "#8a7a1f"], glow: "rgba(255,226,154,0.38)", accent: "#ffe29a",
      straturi: [
        { tip: "fall", simboluri: ["🥚", "🐣", "🌼", "🌷"], nr: 16 },
        { tip: "twinkle", simboluri: ["✨"], nr: 8 }
      ]
    },
    valentine: {
      eticheta: "💘 Valentine’s Day",
      c: ["#1a0210", "#7a0f2f", "#d11a4a"], glow: "rgba(255,194,209,0.4)", accent: "#ffc2d1",
      straturi: [
        { tip: "rise", simboluri: ["♥", "💖", "💕", "💘"], nr: 20 },
        { tip: "twinkle", simboluri: ["✦"], nr: 8 }
      ]
    },
    dragobete: {
      eticheta: "🐦 Dragobete",
      c: ["#0e1a12", "#5a1a3d", "#c22b63"], glow: "rgba(255,209,230,0.38)", accent: "#ffd1e6",
      straturi: [
        { tip: "fall", simboluri: ["🌸", "♥", "🌿", "🐦"], nr: 16 },
        { tip: "twinkle", simboluri: ["✦"], nr: 8 }
      ]
    },
    martisor: {
      eticheta: "🌷 Mărțișor",
      c: ["#1c070b", "#8a1226", "#c01f3a"], glow: "rgba(255,255,255,0.3)", accent: "#ffffff",
      straturi: [
        { tip: "fall", simboluri: ["🌷", "🌸", "❀", "♥"], nr: 16 },
        { tip: "twinkle", simboluri: ["✧"], nr: 8 }
      ]
    },
    aniversare: {
      eticheta: "🥂 Ziua noastră",
      c: ["#1a0f05", "#7a1c3a", "#b4741a"], glow: "rgba(253,230,138,0.42)", accent: "#fde68a",
      straturi: [
        { tip: "rise", simboluri: ["🥂", "♥", "✨", "💛"], nr: 18 },
        { tip: "twinkle", simboluri: ["✦"], nr: 10 }
      ]
    }
  };

  // ---------- Ce temă se potrivește azi? ----------
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z]/g, "");
  }

  var ALIASE = {
    primavara: "primavara", vara: "vara", toamna: "toamna", iarna: "iarna",
    craciun: "craciun", revelion: "revelion", anulnou: "anulnou",
    paste: "paste", pasti: "paste",
    valentine: "valentine", valentines: "valentine", valentin: "valentine", sfantulvalentin: "valentine",
    dragobete: "dragobete", martisor: "martisor",
    aniversare: "aniversare", ziuanoastra: "aniversare"
  };

  // Paștele ortodox (calendar iulian + 13 zile, valabil 1900-2099)
  function paste(year) {
    var a = year % 4, b = year % 7, c = year % 19;
    var d = (19 * c + 15) % 30;
    var e = (2 * a + 4 * b - d + 34) % 7;
    var luna = Math.floor((d + e + 114) / 31);
    var zi = ((d + e + 114) % 31) + 1;
    return new Date(year, luna - 1, zi + 13);
  }

  function themeFromUrl() {
    try {
      var v = new URLSearchParams(window.location.search).get("sezon");
      var id = ALIASE[norm(v)];
      return id && TEME[id] ? id : null;
    } catch (e) {
      return null;
    }
  }

  function themeFromDate(now) {
    var luna = now.getMonth() + 1;
    var zi = now.getDate();
    var md = luna * 100 + zi;

    // 1) Aniversarea (ziua de început, în fiecare an)
    var start = new Date(typeof DATA_INCEPUT !== "undefined" ? DATA_INCEPUT : "2022-06-15T00:00:00");
    if (!isNaN(start) && start.getMonth() + 1 === luna && start.getDate() === zi) return "aniversare";

    // 2) Sărbători cu dată fixă (din date.js)
    var sarbatori = typeof INTRO_SARBATORI !== "undefined" && Array.isArray(INTRO_SARBATORI) ? INTRO_SARBATORI : [];
    for (var i = 0; i < sarbatori.length; i++) {
      var s = sarbatori[i];
      if (!s || !TEME[s.id] || !s.de || !s.pana) continue;
      var de = s.de[0] * 100 + s.de[1];
      var pana = s.pana[0] * 100 + s.pana[1];
      if (md >= de && md <= pana) return s.id;
    }

    // 3) Paștele ortodox (dată mobilă)
    var inainte = typeof PASTE_ZILE_INAINTE === "number" ? PASTE_ZILE_INAINTE : 2;
    var dupa = typeof PASTE_ZILE_DUPA === "number" ? PASTE_ZILE_DUPA : 1;
    var azi = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diff = Math.round((azi - paste(now.getFullYear())) / 86400000);
    if (diff >= -inainte && diff <= dupa) return "paste";

    // 4) Anotimpul calendaristic
    var lim = typeof INTRO_ANOTIMPURI !== "undefined" && INTRO_ANOTIMPURI ? INTRO_ANOTIMPURI : {};
    var pr = (lim.primavara || [3, 20]); pr = pr[0] * 100 + pr[1];
    var va = (lim.vara || [6, 21]); va = va[0] * 100 + va[1];
    var to = (lim.toamna || [9, 23]); to = to[0] * 100 + to[1];
    var ia = (lim.iarna || [12, 21]); ia = ia[0] * 100 + ia[1];

    if (md >= ia || md < pr) return "iarna";
    if (md >= to) return "toamna";
    if (md >= va) return "vara";
    return "primavara";
  }

  var themeId = themeFromUrl() || themeFromDate(new Date());
  var tema = TEME[themeId];

  // ---------- Culori: ajutoare ----------
  function hex2rgb(h) {
    h = h.replace("#", "");
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
  }
  function mix(h1, h2, t) {
    var a = hex2rgb(h1), b = hex2rgb(h2);
    return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); });
  }
  function triple(a) { return a.join(", "); }

  // ---------- Tema pe pagina principală (culori + particule discrete) ----------
  // Poți regla aici:
  // BAZA_MIX = cât de mult se colorează fundalul paginii după temă (0 = rămâne ca la început, 1 = ca perdeaua)
  // PARTICULE_PAGINA = fracțiunea din particulele perdelei care apar și pe pagină
  // PONDERE_PRINCIPAL = cât la sută din particule sunt emoji-ul principal al temei (0.6 = 60%)
  var BAZA_MIX = 0.12;
  var PARTICULE_PAGINA = 0.6;
  var PONDERE_PRINCIPAL = 0.6;

  // Emoji-ul (emoji-urile) care predomină pe pagină pentru fiecare temă
  var PRINCIPALE = {
    primavara: ["🌷"],
    vara: ["🌻"],
    toamna: ["🍂"],
    iarna: ["❄️"],
    craciun: ["🎄", "❄️"],
    revelion: ["🥂", "✨"],
    anulnou: ["🎆"],
    paste: ["🥚", "🐣"],
    valentine: ["💖", "♥"],
    dragobete: ["🌸"],
    martisor: ["🌷"],
    aniversare: ["🥂", "♥"]
  };

  function applyPageTheme() {
    var b = document.body;
    b.classList.add("has-theme", "theme-" + themeId);
    b.style.setProperty("--t-base", triple(mix("#0a070c", tema.c[1], BAZA_MIX)));
    b.style.setProperty("--t-a", triple(hex2rgb(tema.c[2])));
    b.style.setProperty("--t-b", triple(hex2rgb(tema.accent)));
    b.style.setProperty("--t-c", triple(hex2rgb(tema.c[1])));

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var box = document.createElement("div");
    box.className = "theme-particles";
    box.setAttribute("aria-hidden", "true");
    var small = window.innerWidth < 600;
    tema.straturi.forEach(function (strat) {
      if (strat.tip === "twinkle") return;
      var n = Math.max(3, Math.round(strat.nr * PARTICULE_PAGINA * (small ? 0.65 : 1)));
      for (var i = 0; i < n; i++) {
        var el = document.createElement("span");
        el.className = "ip ip-" + strat.tip;
        var principale = PRINCIPALE[themeId] || [];
        el.textContent = principale.length && Math.random() < PONDERE_PRINCIPAL
          ? principale[Math.floor(Math.random() * principale.length)]
          : strat.simboluri[i % strat.simboluri.length];
        el.style.left = (2 + Math.random() * 94) + "%";
        el.style.fontSize = (14 + Math.random() * 10) + "px";
        var dur = 14 + Math.random() * 14;
        el.style.animationDuration = dur + "s";
        el.style.animationDelay = -(Math.random() * dur) + "s";
        el.style.setProperty("--dx", (-50 + Math.random() * 100) + "px");
        box.appendChild(el);
      }
    });
    b.appendChild(box);
  }
  applyPageTheme();

  if (!curtain) {
    root.classList.remove("intro-active");
    return;
  }
  if (typeof INTRO_ACTIV !== "undefined" && INTRO_ACTIV === false) {
    root.classList.remove("intro-active");
    curtain.remove();
    return;
  }
  if (!root.classList.contains("intro-active")) {
    curtain.remove(); // deja văzut în această sesiune
    return;
  }


  // ---------- Aplicăm tema ----------
  function rnd(a, b) { return a + Math.random() * (b - a); }

  curtain.style.setProperty("--i-c1", tema.c[0]);
  curtain.style.setProperty("--i-c2", tema.c[1]);
  curtain.style.setProperty("--i-c3", "rgb(" + triple(mix(tema.c[1], tema.c[2], 0.75)) + ")");
  curtain.style.setProperty("--i-glow", tema.glow);
  curtain.style.setProperty("--i-accent", tema.accent);

  var pillEl = document.getElementById("introPill");
  var msgEl = document.getElementById("introMessage");
  var hintTextEl = document.getElementById("introHintText");
  var particlesEl = document.getElementById("introParticles");

  if (pillEl) pillEl.textContent = tema.eticheta;

  var lista = [];
  if (typeof MESAJE_INTRO !== "undefined" && MESAJE_INTRO && Array.isArray(MESAJE_INTRO[themeId])) {
    lista = MESAJE_INTRO[themeId].map(function (m) { return String(m).trim(); }).filter(Boolean);
  }
  if (msgEl) {
    msgEl.textContent = lista.length ? lista[Math.floor(Math.random() * lista.length)] : "Mă bucur că ești aici ♥";
  }

  var isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  if (hintTextEl) hintTextEl.textContent = isTouch ? "Trage în sus ♥" : "Derulează în jos sau trage în sus ♥";

  if (particlesEl) {
    var small = window.innerWidth < 600;
    var frag = document.createDocumentFragment();
    tema.straturi.forEach(function (strat) {
      var n = small ? Math.round(strat.nr * 0.7) : strat.nr;
      for (var i = 0; i < n; i++) {
        var el = document.createElement("span");
        el.className = "ip ip-" + strat.tip;
        el.textContent = strat.simboluri[i % strat.simboluri.length];
        el.style.left = rnd(2, 96) + "%";
        el.style.fontSize = rnd(14, 28) + "px";
        if (strat.tip === "twinkle") {
          el.style.top = rnd(6, 88) + "%";
          el.style.fontSize = rnd(10, 20) + "px";
          el.style.animationDuration = rnd(1.6, 3.6) + "s";
          el.style.animationDelay = -rnd(0, 3) + "s";
        } else {
          var dur = rnd(7, 15);
          el.style.animationDuration = dur + "s";
          el.style.animationDelay = -rnd(0, dur) + "s";
          el.style.setProperty("--dx", rnd(-60, 60) + "px");
        }
        frag.appendChild(el);
      }
    });
    particlesEl.appendChild(frag);
  }

  // ---------- Gesturi: swipe / scroll / taste ----------
  var progress = 0;
  var done = false;
  var dragging = false;
  var startY = 0, lastY = 0, lastT = 0, velocity = 0;
  var wheelTimer = null;

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function heightPx() { return window.innerHeight + 36; }

  function setProgress(p) {
    progress = clamp(p);
    curtain.style.transform = "translateY(" + (-progress * heightPx()) + "px)";
    curtain.style.setProperty("--p", progress);
  }

  function snapBack() {
    curtain.classList.remove("is-dragging");
    curtain.classList.add("is-snapping");
    setProgress(0);
    setTimeout(function () { curtain.classList.remove("is-snapping"); }, 450);
  }

  function open() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch (e) { }
    if (navigator.vibrate) { try { navigator.vibrate(25); } catch (e) { } }

    curtain.classList.remove("is-dragging", "is-snapping");
    curtain.classList.add("is-opening");
    curtain.style.setProperty("--p", 1);
    curtain.style.transform = "translateY(-112%)";

    setTimeout(destroy, 1050);
  }

  function destroy() {
    window.removeEventListener("wheel", onWheel, { passive: false });
    document.removeEventListener("keydown", onKey);
    curtain.remove();
    root.classList.remove("intro-active");
    root.classList.add("intro-skip");
    document.body.classList.add("intro-revealed");
    window.scrollTo(0, 0);
  }

  // Touch + mouse (Pointer Events)
  curtain.addEventListener("pointerdown", function (e) {
    if (done) return;
    dragging = true;
    startY = lastY = e.clientY;
    lastT = performance.now();
    velocity = 0;
    clearTimeout(wheelTimer);
    curtain.classList.remove("is-snapping");
    curtain.classList.add("is-dragging");
    try { curtain.setPointerCapture(e.pointerId); } catch (err) { }
  });

  curtain.addEventListener("pointermove", function (e) {
    if (!dragging || done) return;
    var now = performance.now();
    var dt = Math.max(1, now - lastT);
    velocity = (lastY - e.clientY) / dt; // px/ms, pozitiv = în sus
    lastY = e.clientY;
    lastT = now;
    setProgress((startY - e.clientY) / heightPx());
  });

  function endDrag() {
    if (!dragging || done) return;
    dragging = false;
    if (progress > 0.25 || (velocity > 0.5 && progress > 0.04)) open();
    else snapBack();
  }
  curtain.addEventListener("pointerup", endDrag);
  curtain.addEventListener("pointercancel", endDrag);

  // Rotița mouse-ului / touchpad
  function onWheel(e) {
    if (done || e.ctrlKey) return;
    e.preventDefault();
    curtain.classList.remove("is-snapping");
    setProgress(progress + e.deltaY / (heightPx() * 0.8));
    if (progress >= 0.8) { open(); return; }
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(function () {
      if (done) return;
      if (progress > 0.3) open();
      else snapBack();
    }, 320);
  }
  window.addEventListener("wheel", onWheel, { passive: false });

  // Taste (bonus pentru laptop)
  function onKey(e) {
    if (done) return;
    var k = e.key;
    if (k === "ArrowDown" || k === "ArrowUp" || k === "PageDown" || k === " " || k === "Enter") {
      e.preventDefault();
      open();
    }
  }
  document.addEventListener("keydown", onKey);
})();
