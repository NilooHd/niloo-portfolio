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
