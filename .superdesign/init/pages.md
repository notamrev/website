# Pages — Dependency Trees

All pages share the same root wrapper and stylesheet; trees below show each
page's own template plus that shared shell.

## / (Home)
Entry: `src/templates/home.js` → `renderHome()`
Dependencies:
- `src/templates/layout.js` → `renderLayout()` (shell, all pages)
  - `src/templates/util.js` → `escapeHtml`
  - `public/theme.js` (client, dark/light toggle)
- `src/templates/util.js` → `escapeHtml`
- `src/templates/graph-data.js` → `buildSkillsGraph()`
- `src/templates/activity.js` → `renderActivity()`
  - `src/templates/util.js` → `escapeHtml`
- `public/graph.js` (client, renders `#skills-graph` canvas from inline JSON data island)
- `public/styles.css` (global)
- Data: `data/resume.json` (bio, name, GitHub link), `data/projects.json` (skills graph), `data/github-activity.json` (activity heatmap)

## /notes/ (Notes index)
Entry: `src/templates/notes.js` → `renderNotesIndex()`
Dependencies:
- `src/templates/layout.js` → `renderLayout()`
- `src/templates/util.js` → `escapeHtml`, `formatDate`
- `public/styles.css` (global)
- Data: `data/notes.json` (currently empty — renders empty state)

## /notes/<slug>.html (Notes post)
Entry: `src/templates/notes.js` → `renderNotesPost()`
Dependencies:
- `src/templates/layout.js` → `renderLayout()`
- `src/templates/util.js` → `escapeHtml`, `formatDate`
- `public/styles.css` (global, `.post-content` markdown styles: pre/code/table)
- Data: per-post object from `data/notes.json` (title, date, tags, contentHtml from Notion markdown)

## /trips/ (Trips index)
Entry: `src/templates/trips.js` → `renderTripsIndex()`
Dependencies:
- `src/templates/layout.js` → `renderLayout()`
- `src/templates/util.js` → `escapeHtml`, `formatDate`
- `public/styles.css` (global, `.trip-card`/`.trip-cover` styles)
- Data: `data/trips.json` (slug, title, type, date, location, summary, coverImage)

## /trips/<slug>.html (Trip post)
Entry: `src/templates/trips.js` → `renderTripPost()`
Dependencies:
- `src/templates/layout.js` → `renderLayout()`
- `src/templates/util.js` → `escapeHtml`, `formatDate`
- `public/styles.css` (global, `.trip-content img` styles)
- Data: per-trip object from `data/trips.json` (contentHtml with `__ASSET_BASE__` placeholder swapped for real relative path), images copied from `data/trip-images/` → `dist/assets/trips/`

## /projects/ (Projects)
Entry: `src/templates/projects.js` → `renderProjects()`
Dependencies:
- `src/templates/layout.js` → `renderLayout()`
- `src/templates/util.js` → `escapeHtml`, `formatDate`
- `public/styles.css` (global, `.project-list`/`.project-meta`)
- Data: `data/projects.json` (name, description, language, url, stars, updatedAt) — synced from GitHub at build time

## /resume/ (About Me)
Entry: `src/templates/resume.js` → `renderResume()`
Dependencies:
- `src/templates/layout.js` → `renderLayout()`
- `src/templates/util.js` → `escapeHtml`
- `public/styles.css` (global, `.contact-links`/`.resume-links`/`.section` styles)
- Data: `data/resume.json` (full object: contact links, summary, resumes[] w/ PDF links + blurbs, experience[], projects[], education[], additional.awards/publications)
- Static files: `public/resume/siddhant-verma-sde.pdf`, `public/resume/siddhant-verma-sre.pdf` (downloadable PDFs linked from `resumes[].url`)

## Orchestrator (not a page, but ties everything together)
`src/build.js` — reads all `data/*.json`, calls each `render*()` above,
wraps each with `renderLayout()`, writes to `dist/`, and copies static
assets (`styles.css`, `graph.js`, `theme.js`, `favicon.svg`, `public/resume/`,
`data/trip-images/`) into `dist/`.
