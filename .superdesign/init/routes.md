# Routes — Personal Website

No client router — static HTML files generated at build time by
`src/build.js`, written straight to `dist/`. "Routes" below are the actual
output file paths (relative to the deployed site root).

| URL path | Output file | Template(s) | `activeNav` |
|---|---|---|---|
| `/` | `dist/index.html` | `renderHome()` | `home` |
| `/notes/` | `dist/notes/index.html` | `renderNotesIndex()` | `notes` |
| `/notes/<slug>.html` | `dist/notes/<slug>.html` | `renderNotesPost()` | `notes` |
| `/trips/` | `dist/trips/index.html` | `renderTripsIndex()` | `trips` |
| `/trips/<slug>.html` | `dist/trips/<slug>.html` | `renderTripPost()` | `trips` |
| `/projects/` | `dist/projects/index.html` | `renderProjects()` | `projects` |
| `/resume/` | `dist/resume/index.html` | `renderResume()` | `about` (nav label "About Me") |

Every route is wrapped by the single `renderLayout()` shell (see
`layouts.md`). Content sources are JSON files in `data/` (fetched at build
time from Notion for notes/trips, from GitHub for projects/activity, and a
hand-maintained `resume.json`) — not part of the UI itself, but they define
what real content looks like:

- `data/resume.json` — name, location, email, links (LinkedIn/GitHub), bio
  (array of sentences), summary (array), resumes (label/blurb/pdf url ×2),
  experience (company/title/location/dates), projects, education,
  additional (awards/publications).
- `data/notes.json` — currently **empty** (`[]`) — Notes page is presently
  in its empty state (`renderNotesIndex` empty-state branch).
- `data/trips.json` — trip posts with slug/title/type/date/location/summary/
  coverImage/contentHtml (rendered Notion markdown, images use an
  `__ASSET_BASE__` placeholder token swapped for the real relative base at
  render time).
- `data/projects.json` — GitHub repos with name/description/language/url/
  stars/updatedAt, feeds both the `/projects/` list and the Home page
  skills graph.
- `data/github-activity.json` — daily `{date, count}` push counts, feeds
  the Home page activity heatmap.

## Page summaries

**Home (`/`)** — Name as `<h2>`, bio bullet list, then two optional data-
driven sections if data exists: a canvas-rendered "Skills Graph" (force
graph of GitHub repos by category/language) and a server-rendered "Recent
Activity" GitHub-style push heatmap.

**Notes index / post** — Blog-style list (title, date, optional summary,
tags) or empty state; detail page is rendered Notion markdown with a back
link.

**Trips index / post** — Same list pattern as Notes but with a cover image
per card and a `[Type]` tag (e.g. "Trip"); detail page is a photo-heavy
Notion-markdown dump with a summary line.

**Projects (`/projects/`)** — Flat list of GitHub repos: name+link,
description, language · stars · last-updated meta line.

**About Me / Résumé (`/resume/`)** — The most content-dense page: contact
links, summary paragraphs, then five `.section` blocks (Résumés w/ PDF
download links + blurbs, Work, Projects, Education, Additional
awards/publications) — all plain `<ul>` lists, no cards.
