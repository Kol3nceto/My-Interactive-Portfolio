// Light/dark theme toggle, shared by every page.
// Needs layout.js (creates the button) and storage.js to load first.
(() => {
  "use strict";

  const THEME_KEY = "portfolio.theme.v1";
  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;

  const getTheme = () => {
    const explicit = document.documentElement.dataset.theme;
    if (explicit) return explicit;

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  };

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    toggle.textContent = theme === "dark" ? "☀️ Light theme" : "🌙 Dark theme";
  };

  toggle.addEventListener("click", () => {
    const next = getTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    Store.write(THEME_KEY, next);
  });

  applyTheme(getTheme());
})();
