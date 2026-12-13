// Builds the shared header (title, navigation, theme button) on every page,
// so it is written once instead of being copied into each HTML file.
(() => {
  "use strict";

  // "icon" is the path data of a 24x24 line icon (drawn in layout.js, styled in style.css)
  const PAGES = [
    { href: "index.html", label: "Plan", icon: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" },
    { href: "quiz.html", label: "Quiz", icon: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01" },
    { href: "stats.html", label: "Stats", icon: "M5 20V10M12 20V4M19 20v-7" },
  ];

  const header = document.getElementById("site-header");
  if (!header) return;

  // "quiz.html", "/quiz" and "/" all need to match their menu link.
  const clean = (name) => name.replace(/\.html$/, "");
  const current = clean(location.pathname.split("/").pop() || "index");

  const title = document.createElement("h1");
  const brandMark = document.createElement("span");
  brandMark.className = "brand-mark";
  brandMark.textContent = "N";
  brandMark.setAttribute("aria-hidden", "true");
  title.append(brandMark, "My Portfolio");

  const nav = document.createElement("nav");
  nav.className = "nav";
  nav.setAttribute("aria-label", "Main");

  const createIcon = (pathData) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathData);
    svg.append(path);
    return svg;
  };

  PAGES.forEach(({ href, label, icon }) => {
    const link = document.createElement("a");
    link.href = href;
    link.append(createIcon(icon), label);
    if (clean(href) === current) link.setAttribute("aria-current", "page");
    nav.appendChild(link);
  });

  const themeButton = document.createElement("button");
  themeButton.id = "theme-toggle";
  themeButton.className = "btn";
  themeButton.type = "button";

  header.append(title, nav, themeButton);
})();
