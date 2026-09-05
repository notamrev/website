# Extractable Components — Personal Website

Menu of components worth extracting as reusable Superdesign `DraftComponent`
entities. Note: this codebase has no component framework, so "extraction"
here means design-level reuse (same visual component appears in multiple
draft pages), not literal shared React/Vue files.

## Layout Components (appear on every page)

### SiteHeader
- Source: `src/templates/layout.js` (`renderLayout()`, header/nav portion)
- Category: layout
- Description: Top nav bar with 5 text links (Home/Notes/Trips/Projects/
  About Me) plus a light/dark theme toggle, all on one line separated by
  " · ". Active page indicated by color-only state change (no underline
  removal needed, already no-underline via `aria-current`).
- Extractable props: `activeNav` (string enum: home|notes|trips|projects|
  about, default "home"), `theme` (light|dark, for toggle initial state)
- Hardcoded: nav item labels/hrefs (5 fixed items), "dark"/"light" toggle
  button text

### SiteFooter
- Source: `src/templates/layout.js` (`renderLayout()`, footer portion)
- Category: layout
- Description: Thin top-border footer, muted small text, site name +
  static tagline (name omitted on Home page only)
- Extractable props: `showName` (boolean, default: true — false only on
  Home), `name` (string)
- Hardcoded: "Built with node and my notion databases." tagline text

### PageShell
- Source: `src/templates/layout.js` (`renderLayout()`, full wrapper)
- Category: layout
- Description: The single app-shell wrapper (head/meta/theme-init-script +
  header + main + footer + theme.js) every page renders through
- Extractable props: `title` (string), `activeNav` (enum, see SiteHeader)
- Hardcoded: meta tags, favicon link, inline theme-init script, stylesheet link

## Basic / Content Components (used across pages)

### ListCard (post/trip/project row)
- Source: pattern shared by `src/templates/notes.js`, `trips.js`,
  `projects.js` (`.post-list`/`.trip-list`/`.project-list` li)
- Category: basic
- Description: Bordered-top list row with title link, muted meta line
  (date/language/stars), optional summary paragraph, optional tag pills.
  This is the single most reused visual pattern on the site and the best
  candidate for a real "card" redesign (currently zero elevation/fill).
- Extractable props: `title` (string), `href` (string), `meta` (string),
  `summary` (string, optional), `tags` (string[], optional), `coverImage`
  (string, optional — Trips variant only)
- Hardcoded: `.tag::before/::after` bracket decoration, border/spacing values

### Tag / TypeBadge
- Source: `.tag` CSS class, used in Notes (topic tags) and Trips (`[Trip]`
  type badge)
- Category: basic
- Description: Plain bracketed text badge, no fill color today — good
  redesign target for a real pill/chip treatment using the semantic/accent
  system
- Extractable props: `label` (string)
- Hardcoded: bracket pseudo-content styling

### ThemeToggle
- Source: `public/theme.js` + `.theme-toggle` CSS + inline script in
  `layout.js`
- Category: basic
- Description: Text-link-styled button that swaps light/dark and persists
  choice; currently lives inside SiteHeader nav line, not a standalone
  visual control — good candidate for the sun/moon icon-switch upgrade
  mentioned as a general "modernize" direction
- Extractable props: `theme` (light|dark)
- Hardcoded: "dark"/"light" text labels (could become icon-based)

### SectionBlock
- Source: `.section` CSS class, used throughout `resume.js` (Résumés/Work/
  Projects/Education/Additional) and `home.js` (Skills Graph/Recent Activity)
- Category: basic
- Description: Bare heading + bottom-margin grouping wrapper, no
  card/border/fill — the most generic, most-in-need-of-redesign primitive
  on the whole site
- Extractable props: `heading` (string)
- Hardcoded: none — fully generic wrapper

### ActivityHeatmap
- Source: `src/templates/activity.js` + `.activity-*` CSS
- Category: basic
- Description: Server-rendered GitHub-style push-count heatmap grid (5-tier
  shading, week columns), summary line above it
- Extractable props: `days` (array of {date, count}), `githubProfileUrl`
  (string, optional)
- Hardcoded: 5-level bucketing thresholds, cell size (10px), gap (3px)

### SkillsGraph (canvas)
- Source: `public/graph.js` + `src/templates/graph-data.js`
- Category: basic
- Description: Force-directed canvas graph (GitHub account → category →
  language → project), draggable/clickable nodes, theme-aware palette
- Extractable props: `nodes`/`edges` (graph data), legend labels
- Hardcoded: physics constants, radius-per-type, canvas dimensions
  (680×320 default)

### ContactLinksRow
- Source: `src/templates/resume.js` (`.contact-links`)
- Category: basic
- Description: Inline row of email + external profile links (LinkedIn/
  GitHub) at top of About Me page
- Extractable props: `email` (string), `links` ({label, url}[])
- Hardcoded: none

### ResumeDownloadCard
- Source: `src/templates/resume.js` (`.resume-links` li)
- Category: basic
- Description: PDF download link (bold) + description blurb, ×2 today
  (Backend/SDE resume, SRE resume) — a strong candidate for real card
  treatment (icon, accent border) given it's a key recruiter CTA
- Extractable props: `label` (string), `url` (string), `blurb` (string)
- Hardcoded: "(PDF)" suffix text
