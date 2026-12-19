// ============================================================
// CERUL CU STEA CĂZĂTOARE - variantă nouă (se încarcă după app.js)
// Nu modifică logica dorințelor din app.js: doar înlocuiește aspectul
// stelelor și al animației. Cota de 3 stele/zi și trimiterea pe
// WhatsApp rămân exact ca înainte.
// ============================================================
(function () {
  "use strict";

  var sky = document.getElementById("nightSky");
  if (!sky) return;

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // ---------- 1. Stelele: mărimi, culori și straturi diferite ----------
  // Scoatem stelele mici create de app.js
  sky.querySelectorAll(".twinkle-star").forEach(function (el) { el.remove(); });

  var layer = document.createElement("div");
  layer.className = "sky-stars";
  layer.setAttribute("aria-hidden", "true");

  // Evităm zona lunii (dreapta sus), ca să nu se aglomereze
  function freeSpot() {
    for (var t = 0; t < 8; t++) {
      var x = rnd(1, 99), y = rnd(2, 96);
      if (!(x > 78 && y < 32)) return { x: x, y: y };
    }
    return { x: rnd(1, 70), y: rnd(2, 96) };
  }

  var tipuri = [
    { cls: "sk sk-far",  n: 40, size: [1, 1.7],   dur: [2.5, 6],   lo: 0.12, hi: 0.7,  glow: false, cols: ["#e0e7ff", "#ffffff", "#fef3c7"] },
    { cls: "sk sk-mid",  n: 22, size: [1.8, 2.6], dur: [2, 4.5],   lo: 0.25, hi: 0.95, glow: true,  cols: ["#fffbeb", "#fde68a", "#ffe4e6"] },
    { cls: "sk sk-near", n: 8,  size: [3, 4],     dur: [2.2, 4],   lo: 0.4,  hi: 1,    glow: true,  cols: ["#fde68a", "#fecdd3", "#ffffff"] }
  ];

  tipuri.forEach(function (tip) {
    for (var i = 0; i < tip.n; i++) {
      var p = freeSpot();
      var size = rnd(tip.size[0], tip.size[1]);
      var color = pick(tip.cols);
      var el = document.createElement("span");
      el.className = tip.cls;
      el.style.left = p.x + "%";
      el.style.top = p.y + "%";
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.background = color;
      if (tip.glow) el.style.boxShadow = "0 0 " + (size * 3) + "px " + color;
      el.style.setProperty("--d", rnd(tip.dur[0], tip.dur[1]) + "s");
      el.style.setProperty("--dl", -rnd(0, 5) + "s");
      el.style.setProperty("--lo", tip.lo);
      el.style.setProperty("--hi", tip.hi);
      layer.appendChild(el);
    }
  });

  // Câteva scântei în formă de stea cu patru colțuri
  for (var s = 0; s < 5; s++) {
    var sp = freeSpot();
    var spark = document.createElement("span");
    spark.className = "sk sk-spark";
    spark.textContent = "✦";
    spark.style.left = sp.x + "%";
    spark.style.top = sp.y + "%";
    spark.style.fontSize = rnd(10, 15) + "px";
    spark.style.color = pick(["#fde68a", "#ffffff", "#fecdd3"]);
    spark.style.setProperty("--d", rnd(2.5, 4.5) + "s");
    spark.style.setProperty("--dl", -rnd(0, 4) + "s");
    spark.style.setProperty("--lo", 0.35);
    spark.style.setProperty("--hi", 1);
    layer.appendChild(spark);
  }

  // Un strop de inimioare, foarte mici și discrete
  for (var h = 0; h < 4; h++) {
    var hp = freeSpot();
    var heart = document.createElement("span");
    heart.className = "sk sk-heart";
    heart.textContent = "♥";
    heart.style.left = hp.x + "%";
    heart.style.top = hp.y + "%";
    heart.style.fontSize = rnd(8, 11) + "px";
    heart.style.setProperty("--d", rnd(3, 5) + "s");
    heart.style.setProperty("--dl", -rnd(0, 4) + "s");
    heart.style.setProperty("--lo", 0.2);
    heart.style.setProperty("--hi", 0.7);
    layer.appendChild(heart);
  }

  sky.insertBefore(layer, sky.firstChild);

  // ---------- 2. Explozia de la sfârșitul stelei ----------
  function burst(x, y) {
    var box = document.createElement("div");
    box.className = "sky-burst";
    box.style.left = x + "px";
    box.style.top = y + "px";

    var ring = document.createElement("span");
    ring.className = "sky-ring";
    box.appendChild(ring);

    var glyphs = ["✦", "✦", "♥", "✧", "♥", "·"];
    var cols = ["#fde68a", "#fff7ed", "#fb7185", "#fbbf24", "#fecdd3"];
    var n = 14;
    for (var i = 0; i < n; i++) {
      var sp = document.createElement("span");
      sp.className = "sky-spark";
      sp.textContent = pick(glyphs);
      var ang = (Math.PI * 2 * i) / n + rnd(-0.25, 0.25);
      var dist = rnd(26, 72);
      sp.style.setProperty("--tx", Math.cos(ang) * dist + "px");
      sp.style.setProperty("--ty", Math.sin(ang) * dist + "px");
      sp.style.setProperty("--rot", rnd(-80, 80) + "deg");
      sp.style.color = pick(cols);
      sp.style.fontSize = rnd(9, 16) + "px";
      box.appendChild(sp);
    }

    sky.appendChild(box);
    sky.classList.add("is-wishing");
    setTimeout(function () {
      box.remove();
      sky.classList.remove("is-wishing");
    }, 1400);
  }

  // ---------- 3. Steaua căzătoare nouă ----------
  // Zboară spre punctul atins; acolo explodează în scântei și inimioare.
  function launchComet(left, top) {
    var x = parseFloat(left), y = parseFloat(top);
    if (isNaN(x) || isNaN(y)) return;

    if (reduce) {
      burst(x, y);
      return;
    }

    var comet = document.createElement("div");
    comet.className = "sky-comet";
    comet.style.left = x + "px";
    comet.style.top = y + "px";
    comet.innerHTML =
      '<div class="comet-rot">' +
      '<span class="comet-aura"></span>' +
      '<span class="comet-tail"></span>' +
      '<span class="comet-head"></span>' +
      "</div>";
    sky.appendChild(comet);

    setTimeout(function () { burst(x, y); }, 1280);
    setTimeout(function () { comet.remove(); }, 1700);
  }

  // app.js creează steaua veche la atingere; o înlocuim cu cea nouă
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      m.addedNodes.forEach(function (n) {
        if (n.nodeType === 1 && n.classList && n.classList.contains("shooting-star")) {
          var left = n.style.left;
          var top = n.style.top;
          n.remove();
          launchComet(left, top);
        }
      });
    });
  }).observe(sky, { childList: true });

  // ---------- 4. Meteor discret din când în când ----------
  function ambientMeteor() {
    if (!document.hidden && !reduce) {
      var m = document.createElement("div");
      m.className = "sky-meteor";
      m.style.left = rnd(45, 98) + "%";
      m.style.top = rnd(6, 45) + "%";
      sky.appendChild(m);
      setTimeout(function () { m.remove(); }, 1300);
    }
    setTimeout(ambientMeteor, rnd(7000, 14000));
  }
  if (!reduce) setTimeout(ambientMeteor, rnd(3000, 6000));
})();