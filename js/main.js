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
    // Lets the "living details" below react (day/night bloom).
    if (animate) document.dispatchEvent(new CustomEvent("themechange", { detail: theme }));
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
     1. Click bloom: petals and pollen where you click
     3. Bloom in on scroll (+ lily icons and portrait lily on touch screens)
     4. The hero flower leans away from the mouse (on top of its sway)
     5. Day/night bloom: the flower closes and reopens when the theme changes
   (2. Pollen around the flower is CSS only, see .pollen in styles.css)
   ========================================================================== */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  var root = document.documentElement;
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var COLORS = ["#5BB8F5", "#9AA8EA", "#F7A3A2"];

  /* ---------- Particles (used by 1 and 5) ---------- */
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

  // One petal or pollen dot flying out from (x, y) and fading away.
  function spawn(x, y, isPetal, spread, fall) {
    if (live > 80) return; // keep it light, even on fast clicking
    var el = document.createElement("span");
    var color = COLORS[Math.floor(Math.random() * COLORS.length)];
    el.className = isPetal ? "fx-petal" : "fx-dot";
    el.style.backgroundColor = color;
    if (isPetal) {
      el.style.opacity = "0.7";
    } else {
      var size = random(3, 5.5);
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.margin = -size / 2 + "px 0 0 " + -size / 2 + "px";
    }
    getLayer().appendChild(el);
    live++;

    var angle = random(0, Math.PI * 2);
    var distance = random(spread * 0.45, spread);
    var dx = Math.cos(angle) * distance;
    var dy = Math.sin(angle) * distance;
    var spin = random(-220, 220);
    var start = "translate(" + x + "px, " + y + "px) rotate(" + (angle * 57.3 + 90) + "deg) scale(0.3)";
    var mid = "translate(" + (x + dx * 0.8) + "px, " + (y + dy * 0.8) + "px) rotate(" + (angle * 57.3 + 90 + spin * 0.6) + "deg) scale(1)";
    var end = "translate(" + (x + dx) + "px, " + (y + dy + fall) + "px) rotate(" + (angle * 57.3 + 90 + spin) + "deg) scale(0.8)";

    var animation = el.animate(
      [
        { transform: start, opacity: 0 },
        { transform: mid, opacity: isPetal ? 0.75 : 0.95, offset: 0.35 },
        { transform: end, opacity: 0 }
      ],
      { duration: random(1000, 1500), easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" }
    );
    animation.onfinish = function () {
      el.remove();
      live--;
    };
  }

  function burst(x, y, petals, dots, spread, fall) {
    for (var i = 0; i < petals; i++) spawn(x, y, true, spread, fall);
    for (var j = 0; j < dots; j++) spawn(x, y, false, spread * 1.1, fall * 0.6);
  }

  /* ---------- 1. Click bloom ---------- */
  document.addEventListener("click", function (event) {
    if (event.target.closest("a, button, input, textarea, select, label, summary, [role='button']")) return;
    if (event.detail === 0) return; // keyboard "click", no pointer position
    burst(event.clientX, event.clientY, 7, 6, 60, 26);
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

  /* ---------- 5. Day/night bloom ---------- */
  document.addEventListener("themechange", function (event) {
    var blooms = document.querySelectorAll(".flower__bloom");
    blooms.forEach(function (bloom) {
      bloom.classList.remove("is-blooming");
      void bloom.offsetWidth; // restart the animation
      bloom.classList.add("is-blooming");
    });

    // A few sparkles around the head of the visible flower
    var visible = Array.prototype.find.call(blooms, function (bloom) {
      return bloom.offsetParent !== null;
    });
    if (!visible) return;
    var box = visible.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return; // flower not on screen
    var x = box.left + box.width * 0.5;
    var y = box.top + box.height * 0.3;
    setTimeout(function () {
      burst(x, y, event.detail === "dark" ? 0 : 4, 10, box.width * 0.35, 10);
    }, 500);
  });

  // Clean up after the last animation (in dark mode the glow runs longest)
  document.addEventListener("animationend", function (event) {
    if (!event.target.classList || !event.target.classList.contains("flower__bloom")) return;
    var last = root.getAttribute("data-theme") === "dark" ? "flower-night-glow" : "flower-close-open";
    if (event.animationName === last) event.target.classList.remove("is-blooming");
  });
})();
