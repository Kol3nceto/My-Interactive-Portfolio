// Builds the shared header (title, navigation, theme button) on every page,
// so it is written once instead of being copied into each HTML file.
(() => {
  "use strict";

  const PAGES = [
    { href: "index.html", label: "Plan" },
    { href: "quiz.html", label: "Quiz" },
    { href: "stats.html", label: "Stats" },
  ];

  const header = document.getElementById("site-header");
  if (!header) return;

  // "quiz.html", "/quiz" and "/" all need to match their menu link.
  const clean = (name) => name.replace(/\.html$/, "");
  const current = clean(location.pathname.split("/").pop() || "index");

  const title = document.createElement("h1");
  title.textContent = "My Portfolio";

  const nav = document.createElement("nav");
  nav.className = "nav";
  nav.setAttribute("aria-label", "Main");

  PAGES.forEach(({ href, label }) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    if (clean(href) === current) link.setAttribute("aria-current", "page");
    nav.appendChild(link);
  });

  const themeButton = document.createElement("button");
  themeButton.id = "theme-toggle";
  themeButton.className = "btn";
  themeButton.type = "button";

  header.append(title, nav, themeButton);
})();
