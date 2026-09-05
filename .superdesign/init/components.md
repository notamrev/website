# Components — Personal Website

## Stack
No frontend framework, no component library, no Tailwind/CSS-in-JS. Static
HTML is generated at build time by Node scripts (`src/templates/*.js`) that
return raw HTML **template-literal strings**. Styling is one plain CSS file
(`public/styles.css`) using CSS custom properties for theming. Two small
vanilla-JS files (`public/theme.js`, `public/graph.js`) provide the only
client-side interactivity (dark-mode toggle, canvas skills graph). There is
no JSX/React — "components" below are the HTML-string-returning JS functions
that stand in for UI primitives, plus the CSS classes that style them.

## `escapeHtml` / `formatDate` — src/templates/util.js
Shared string helpers used by every template (XSS-safe HTML escaping, human
date formatting). Not visual, but every other file below depends on them.

```js
export function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatDate(isoDate) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return escapeHtml(isoDate);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
```

## Tag pill — `.tag` (CSS only, public/styles.css)
Used for note tags and trip type badges. Purely CSS bracket decoration
around plain text, no color fill:
```css
.tag::before { content: "["; }
.tag::after { content: "]"; }
```

## Theme toggle button — `#theme-toggle` (public/theme.js + layout.js)
Text-only button (`dark` / `light` label swap) that flips
`document.documentElement.dataset.theme` and persists to `localStorage`.
Full source:
```js
(function () {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  function updateLabel() {
    const isDark = document.documentElement.dataset.theme === "dark";
    btn.textContent = isDark ? "light" : "dark";
    btn.setAttribute("aria-pressed", String(isDark));
  }

  updateLabel();

  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    updateLabel();
  });
})();
```
Inline blocking script in `layout.js` `<head>` sets the initial theme before
paint (reads `localStorage`, falls back to `prefers-color-scheme`) to avoid
a flash of wrong theme.

## List-item card (posts/trips/projects) — CSS classes `.post-list`, `.trip-list`, `.project-list`
Same underlying pattern reused by Notes, Trips, and Projects index pages: a
plain `<ul>` with no bullets, each `<li>` separated by a top border, title
as `<h3><a>`, a muted `.post-meta`/`.project-meta` line, optional summary
paragraph, optional `.tag` list. Trips additionally prepend a full-width
cover `<img class="trip-cover">` (or an empty placeholder div when no
image) inside an `<a>` wrapping the whole card (`.trip-card`).

```css
.post-list, .trip-list, .project-list { list-style: none; padding: 0; }
.post-list li, .trip-list li, .project-list li {
  border-top: 1px solid var(--border);
  padding: 1rem 0;
}
.post-list h3, .trip-card-body h3, .project-list h3 {
  margin: 0 0 0.25rem;
  font-size: 1.1rem;
}
.post-meta, .project-meta {
  font-size: 0.9rem;
  color: var(--muted);
  margin-bottom: 0.35rem;
}
```

## Section block — `.section`
Generic vertical block used to group résumé sections (Résumés, Work,
Projects, Education, Additional) and home-page sections (Skills Graph,
Recent Activity). Just a bottom margin + `<h2>` heading; no border/card
chrome at all today — this is the "bare colored text / no component detail"
pattern the redesign should move away from.
```css
.section { margin-bottom: 2rem; }
.section h2 { font-size: 1.2rem; }
```

## GitHub contribution activity grid — src/templates/activity.js + `.activity-*` CSS
Server-rendered heatmap (no client JS) of push counts bucketed into 5
shading levels via `data-level="0..4"`, grouped into Sunday–Saturday week
columns matching GitHub's own calendar layout.
```js
function level(count) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 7) return 3;
  return 4;
}

function toWeeks(days) {
  if (!days.length) return [];
  const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const padded = [...Array(firstDow).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

export function renderActivity(days, githubProfileUrl) {
  if (!days?.length) return "";

  const weeks = toWeeks(days);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const weeksHtml = weeks
    .map((week) => {
      const cellsHtml = week
        .map((day) => {
          if (!day) return `<span class="activity-cell activity-empty"></span>`;
          const title = `${day.count} push${day.count === 1 ? "" : "es"} on ${escapeHtml(day.date)}`;
          return `<span class="activity-cell" data-level="${level(day.count)}" title="${title}"></span>`;
        })
        .join("");
      return `<span class="activity-week">${cellsHtml}</span>`;
    })
    .join("\n        ");

  const profileLink = githubProfileUrl
    ? ` on <a href="${escapeHtml(githubProfileUrl)}">GitHub</a>`
    : "";

  return `<section class="section">
      <h2>Recent Activity</h2>
      <p class="activity-summary">${total} push${total === 1 ? "" : "es"} in the last 12 weeks${profileLink}</p>
      <div class="activity-grid">
        ${weeksHtml}
      </div>
    </section>`;
}
```
```css
.activity-summary { font-size: 0.9rem; color: var(--muted); margin-bottom: 0.75rem; }
.activity-grid { display: flex; gap: 3px; overflow-x: auto; }
.activity-week { display: flex; flex-direction: column; gap: 3px; }
.activity-cell { width: 10px; height: 10px; border-radius: 2px; background: var(--activity-0); }
.activity-cell[data-level="1"] { background: var(--activity-1); }
.activity-cell[data-level="2"] { background: var(--activity-2); }
.activity-cell[data-level="3"] { background: var(--activity-3); }
.activity-cell[data-level="4"] { background: var(--activity-4); }
```

## Skills graph (canvas) — public/graph.js + src/templates/graph-data.js
Client-side force-directed node/edge graph rendered on `<canvas
id="skills-graph">`, fed by an inline `<script type="application/json">`
data island built server-side. 4-tier graph: root (GitHub account) →
category → language → project. No external libraries — hand-rolled physics
(repulsion + spring + centering) and hit-testing for drag/click-to-open.
Full renderer is 239 lines; see `public/graph.js` in the repo for the
complete implementation (physics loop, palette-per-theme, pointer/touch
handling). Data shape:
```js
// src/templates/graph-data.js — buildSkillsGraph(projects, githubProfileUrl)
// returns { nodes: [{id, label, type, count, url?}], edges: [{source, target}] }
// type is one of: "root" | "category" | "language" | "project"
```
Legend uses colored dots (`.legend-dot` + per-type modifier classes) next
to plain text, matching the graph's node palette.
