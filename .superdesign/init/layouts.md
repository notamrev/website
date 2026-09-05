# Layouts — Personal Website

Single shared layout wraps every page. No sidebar, no separate
mobile/desktop shells — one `<body>` structure, max-width centered column
(`max-width: 640px`), CSS-only responsiveness (none currently — it's a
fixed narrow reading column at all viewport sizes, no explicit `@media`
queries in `styles.css` at all today).

## App shell — `renderLayout()` — src/templates/layout.js (FULL SOURCE)

```js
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
export function renderLayout({ title, base, activeNav, bodyHtml, name }) {
  const navHtml = NAV_ITEMS.map((item) => {
    const current = item.key === activeNav ? ' aria-current="page"' : "";
    return `<a href="${base}${item.href}"${current}>${escapeHtml(item.label)}</a>`;
  }).join(" ·\n      ");

  const isHome = activeNav === "home";
  const footerName = isHome ? "" : `${escapeHtml(name)} · `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" type="image/svg+xml" href="${base}favicon.svg">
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
      ${navHtml} ·
      <button id="theme-toggle" class="theme-toggle" type="button" aria-pressed="false">dark</button>
    </nav>
  </header>
  <main>
${bodyHtml}
  </main>
  <footer class="site-footer">
    ${footerName}Built with node and my notion databases.
  </footer>
  <script src="${base}theme.js" defer></script>
</body>
</html>
`;
}
```

Renders:
- `<header class="site-header">` — single-line nav: 5 text links separated
  by `·`, active page marked via `aria-current="page"` (styled plain, no
  underline, `--text` color instead of `--accent`), plus the text-only
  theme toggle button at the end of the same line.
- `<main>` — the only per-page slot; every template below just returns
  `bodyHtml` for this.
- `<footer class="site-footer">` — top border, muted small text, "Built
  with node and my notion databases." (name prefix omitted on Home only).

## Body-level CSS backing the shell (public/styles.css, relevant excerpt)

```css
body {
  max-width: 640px;
  margin: 0 auto;
  padding: 2rem 1.25rem 4rem;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 16px;
  color: var(--text);
  background: var(--bg);
  line-height: 1.5;
}

header.site-header { margin-bottom: 2rem; }
nav.site-nav { font-size: 0.95rem; }
nav.site-nav a { color: var(--accent); margin-right: 0.75rem; }
nav.site-nav a[aria-current="page"] { color: var(--text); text-decoration: none; }

.theme-toggle {
  font-family: inherit;
  font-size: 0.95rem;
  color: var(--accent);
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  text-decoration: underline;
}

main { min-height: 60vh; }

footer.site-footer {
  margin-top: 3rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.9rem;
}
```

No separate footer/nav component files — both are inlined directly inside
`renderLayout()` above; there is nothing else to trace.
