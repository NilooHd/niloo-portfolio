/* Niloo Portfolio: theme toggle (the only JavaScript on the site).
   The initial theme is set by the small inline script in <head> to avoid a flash.
   This file wires up the Light | Dark toggle buttons:
     <button type="button" data-theme-option="light" aria-pressed="true">Light</button>
     <button type="button" data-theme-option="dark"  aria-pressed="false">Dark</button>
*/
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "theme";
  var systemDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function savedTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* Private mode or storage blocked: the theme still works for this visit. */
    }
  }

  // Sync every toggle button's pressed state with the current theme.
  function updateToggles(theme) {
    var buttons = document.querySelectorAll("[data-theme-option]");
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute("data-theme-option") === theme;
      buttons[i].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  var fadeTimer;
  function applyTheme(theme, animate) {
    if (animate) {
      // Cross-fade colours for 300ms (see .theme-transition in styles.css).
      root.classList.add("theme-transition");
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(function () {
        root.classList.remove("theme-transition");
      }, 300);
    }
    root.setAttribute("data-theme", theme);
    updateToggles(theme);
  }

  // Click on Light / Dark: switch, remember the choice.
  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-theme-option]") : null;
    if (!button) return;
    var theme = button.getAttribute("data-theme-option");
    if (theme === root.getAttribute("data-theme")) return;
    applyTheme(theme, true);
    saveTheme(theme);
  });

  // No saved choice yet: follow the operating system if it changes.
  if (systemDark) {
    var onSystemChange = function (event) {
      if (!savedTheme()) applyTheme(event.matches ? "dark" : "light", true);
    };
    if (systemDark.addEventListener) systemDark.addEventListener("change", onSystemChange);
    else if (systemDark.addListener) systemDark.addListener(onSystemChange);
  }

  updateToggles(root.getAttribute("data-theme") || "light");
})();

/* ==========================================================================
   Living details: small touches that make the page feel alive.
   All of them stay off for visitors who prefer reduced motion.
     1. Click bloom: round petals and pollen dots where you click
     3. Bloom in on scroll (+ lily icons and portrait lily on touch screens)
     4. The hero flower leans away from the mouse (on top of its sway)
   (2. Pollen around the flower is CSS only, see .pollen in styles.css)
   ========================================================================== */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  // Flat (2D) glowing circles in the flower's petal colours, no outlines
  var GLASS = [
    { fill: "91, 184, 245" }, // flower blue
    { fill: "154, 168, 234" }, // lavender
    { fill: "247, 163, 162" } // brand pink
  ];

  /* ---------- Particles for the click bloom ---------- */
  var layer = null;
  var live = 0;

  function getLayer() {
    if (!layer) {
      layer = document.createElement("div");
      layer.className = "fx-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
    }
    return layer;
  }

  function random(min, max) {
    return min + Math.random() * (max - min);
  }

  // One flat circle floating out from (x, y), twinkling and fading away.
  // ring: a soft see-through glowing circle; spark: a tiny bright glowing dot
  function spawn(x, y, kind, minSize, maxSize, spread, rise) {
    if (live > 90) return; // keep it light, even on fast clicking
    var el = document.createElement("span");
    var size = random(minSize, maxSize);
    var glass = GLASS[Math.floor(Math.random() * GLASS.length)];
    el.className = "fx-dot";
    if (kind === "ring") {
      // Soft see-through circle with a glow, no outline
      el.style.backgroundColor = "rgba(" + glass.fill + ", 0.32)";
      el.style.boxShadow = "0 0 10px 1px rgba(" + glass.fill + ", 0.6)";
    } else {
      el.style.backgroundColor = "rgba(" + glass.fill + ", 0.95)";
      el.style.boxShadow = "0 0 6px 1px rgba(" + glass.fill + ", 0.85)";
    }
    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.margin = -size / 2 + "px 0 0 " + -size / 2 + "px";
    getLayer().appendChild(el);
    live++;

    var angle = random(0, Math.PI * 2);
    var distance = random(spread * 0.4, spread);
    var dx = Math.cos(angle) * distance;
    var dy = Math.sin(angle) * distance;
    var at = function (f, lift, scale) {
      return "translate(" + (x + dx * f) + "px, " + (y + dy * f - lift) + "px) scale(" + scale + ")";
    };
    // Bursts out, then floats gently upwards while it twinkles and fades
    var animation = el.animate(
      [
        { transform: at(0, 0, 0.2), opacity: 0 },
        { transform: at(0.7, 0, 1), opacity: 1, offset: 0.25 },
        { transform: at(0.85, rise * 0.4, 0.85), opacity: 0.35, offset: 0.45 },
        { transform: at(0.95, rise * 0.7, 1), opacity: 0.9, offset: 0.65 },
        { transform: at(1, rise, 0.6), opacity: 0 }
      ],
      { duration: random(1300, 1900), delay: random(0, 140), easing: "cubic-bezier(0.25, 0.7, 0.35, 1)", fill: "backwards" }
    );
    animation.onfinish = function () {
      el.remove();
      live--;
    };
  }

  // A few see-through rings and tiny glowing sparks
  function burst(x, y) {
    for (var i = 0; i < 6; i++) spawn(x, y, "ring", 9, 15, 58, 22);
    for (var j = 0; j < 8; j++) spawn(x, y, "spark", 3, 5, 70, 34);
  }

  /* ---------- 1. Click bloom ---------- */
  document.addEventListener("click", function (event) {
    if (event.target.closest("a, button, input, textarea, select, label, summary, [role='button']")) return;
    if (event.detail === 0) return; // keyboard "click", no pointer position
    burst(event.clientX, event.clientY);
  });

  /* ---------- 3. Bloom in on scroll ---------- */
  var revealItems = document.querySelectorAll("[data-reveal]");

  function playStage(stage) {
    var index = parseFloat(stage.style.getPropertyValue("--i")) || 0;
    setTimeout(function () {
      stage.classList.add("is-playing");
      // With a mouse the icon goes back to rest, so hover can grow it again.
      if (canHover) {
        setTimeout(function () {
          stage.classList.remove("is-playing");
        }, 1900);
      }
    }, 500 + index * 140);
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add("is-visible");
          observer.unobserve(el);
          if (el.classList.contains("stage")) playStage(el);
          // Touch screens can't hover: let the portrait lily grow on its own.
          if (el.classList.contains("portrait") && !canHover) {
            setTimeout(function () {
              el.classList.add("is-bloomed");
            }, 700);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- 4. The flower leans away from the mouse ---------- */
  var art = document.querySelector(".hero__flower-art");
  var lean = document.querySelector(".flower-lean");
  if (art && lean && canHover) {
    var pending = false;
    var lastX = 0;
    var lastY = 0;

    var updateLean = function () {
      pending = false;
      var box = art.getBoundingClientRect();
      // The flower head sits around 30% down the art box
      var headX = box.left + box.width * 0.5;
      var headY = box.top + box.height * 0.3;
      var dx = lastX - headX;
      var dy = lastY - headY;
      var reach = Math.max(260, box.width * 0.85);
      var distance = Math.sqrt(dx * dx + dy * dy);
      var angle = 0;
      if (distance < reach) {
        var closeness = 1 - distance / reach; // 0 far away, 1 right at the head
        var side = dx / (Math.abs(dx) + 50); // smooth left/right sign
        angle = -side * closeness * 9; // max about 9 degrees, away from the pointer
      }
      lean.style.setProperty("--lean", angle.toFixed(2) + "deg");
    };

    window.addEventListener("pointermove", function (event) {
      lastX = event.clientX;
      lastY = event.clientY;
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(updateLean);
      }
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      lean.style.setProperty("--lean", "0deg");
    });
  }
})();
