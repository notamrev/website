import { escapeHtml } from "./util.js";

const NAV_ITEMS = [
  { key: "home", label: "Home", href: "index.html" },
  { key: "notes", label: "Notes", href: "notes/index.html" },
  { key: "trips", label: "Trips", href: "trips/index.html" },
  { key: "projects", label: "Projects", href: "projects/index.html" },
  { key: "about", label: "About Me", href: "resume/index.html" },
];

// `base` is the relative path back to the dist/ root: "" for root-level
// pages (index.html), "../" for anything one directory deep (notes/*,
// trips/*, projects/index.html, resume/index.html). All internal links are
// built from it so the same template works regardless of where the page
// ends up on disk.
const ICON_SUN =
  '<svg class="icon-sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>';
const ICON_MOON =
  '<svg class="icon-moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';

export function renderLayout({ title, base, activeNav, bodyHtml, name }) {
  const navHtml = NAV_ITEMS.map((item) => {
    const current = item.key === activeNav ? ' aria-current="page"' : "";
    return `<a href="${base}${item.href}"${current}>${escapeHtml(item.label)}</a>`;
  }).join("\n        ");

  const isHome = activeNav === "home";
  const footerNameHtml = isHome ? "" : `<span>${escapeHtml(name)}</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" type="image/svg+xml" href="${base}favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${base}styles.css">
  <script>
    (function () {
      var saved = localStorage.getItem("theme");
      var theme = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      document.documentElement.dataset.theme = theme;
    })();
  </script>
</head>
<body>
  <header class="site-header">
    <nav class="site-nav">
      <div class="nav-links">
        ${navHtml}
      </div>
      <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Toggle theme" aria-pressed="false">
        ${ICON_SUN}
        ${ICON_MOON}
      </button>
    </nav>
  </header>
  <main>
${bodyHtml}
  </main>
  <footer class="site-footer">
    ${footerNameHtml}
    <span>Built with node and my notion databases.</span>
  </footer>
  <script src="${base}theme.js" defer></script>
</body>
</html>
`;
}
