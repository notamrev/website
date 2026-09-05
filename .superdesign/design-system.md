# Design System — Siddhant's Personal Website

## Product context

A personal portfolio/journal site (Home / Notes / Trips / Projects / About
Me), statically generated from Notion + GitHub data (see
`.superdesign/init/routes.md` for the full route map). Visited by
recruiters (About Me/résumés), friends (Trips/Notes), and Siddhant himself.
Currently a plain, classic-hyperlink-blue, Georgia-serif "text blog" with
zero component chrome — functional but generic-looking and dated.

**Who this needs to say "I" is**: a backend/SRE engineer (Java, Kotlin,
Python, Spring Boot, Kubernetes, distributed systems, observability,
incident response) who is also a motorcyclist, saxophone player,
aviation-documentary watcher, climber, footballer, and trekking
photographer. The redesign should read as personal and considered —
technical precision with a warm, adventurous edge — not as a templated
SaaS/startup site and not as a sterile engineering-only aesthetic either.

**Confirmed decision (from user feedback)**: go with a **fully new
modernized identity** ("a modernized identity that shows me"), not a light
refinement of the current look. **Home** is the anchor/reproduction page.

**Core structure to preserve (not up for redesign):**
- Top nav: Home · Notes · Trips · Projects · About Me, plus a manual
  light/dark toggle — keep as persistent global nav (can be restyled).
- Home page sections in this order: name/bio, Skills Graph (canvas force
  graph of GitHub repos by category/language), Recent Activity (GitHub-style
  push heatmap).
- Notes/Trips/Projects: list-of-cards index pages + detail pages.
- About Me: contact links, summary, then Résumés (2 PDF downloads +
  blurbs) / Work / Projects / Education / Additional sections.
- Skills Graph and Activity Heatmap are real, working data-driven widgets
  (see `components.md`) — restyle them, don't replace them with static
  decoration.

## Visual direction (confirmed: fully new modernized identity)

Applying the same anti-generic-AI ruleset used for the Study Tracker
redesign, adapted to this site's own identity (a related but DISTINCT
palette/type pairing from the tracker's Warm Editorial system — this is a
different product with a different personality, not a reskin of the same
theme):

- **One dominant neutral + one confident accent.** A deep, near-black ink
  neutral system (light: warm-white paper surfaces; dark: true near-black,
  not pure `#000`) + **one signal accent — a warm burnt-amber/copper**
  (`#C9662B`-family in light mode, brightened to `#E58A52`-family in dark
  mode) used ONLY for: primary links/CTAs, the active nav item underline,
  the accent ring/fill on the skills-graph root node, and as the top shade
  of the activity heatmap. This one color is the entire "signature" of the
  site — evokes motorcycle/aviation instrumentation and warmth without
  being a corporate-SaaS blue or a purple-gradient cliché. Existing
  semantic meanings (if any status colors are introduced later) stay
  clearly secondary to this one accent.
- **Distinctive display typography.** Use **Space Grotesk** (geometric
  grotesque, technical but characterful) for all headings, nav wordmark,
  and any big number/stat treatment (e.g. GitHub push-count total, skills
  graph root label). Do **NOT** use Inter, Roboto, Open Sans, or generic
  system-UI for headings. Body copy (bio text, résumé lines, note/trip
  paragraphs) moves off Georgia serif onto a clean, highly legible sans
  stack (`ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`)
  for a more modern, less "blog-from-2010" reading feel — the display font
  is reserved for titles/labels, not paragraph copy.
- **Real hierarchy via weight + size extremes, but RESTRAINED at the top of
  the scale — this is a minimalist personal portfolio, not a landing-page
  hero.** (Revised per user feedback on the first Home draft: the name was
  too large and the page read as "a very generic dev profile.") Current
  scale is flat (14–19px); fix that with real contrast, but the name/hero
  treatment should be modest and quiet, not a billboard: roughly 14px (meta
  text) → 16px (body) → 20px (h3) → 26–28px (h2) → **28–34px** for the name
  on Home (NOT 48–56px) — closer to a signature/label than a headline.
  Hierarchy comes from generous whitespace and confident weight (600–700)
  at that modest size, not from making it huge. Section headings stay
  understated (small-caps-weight or simply bold at body-adjacent size), so
  no single element on the page shouts.
- **Avoid recognizable "generic dev portfolio" clichés specifically**
  (per user feedback — the goal is a considered, personal, minimalist feel,
  not the templated genre): no giant centered "Hi, I'm [Name] — a [Job
  Title]" hero block, no big circular profile photo, no gradient-blob or
  abstract-shape background decoration, no colorful pill/badge row of tech
  logos, no symmetrical dead-centered page layout. Prefer an asymmetric,
  quiet, whitespace-driven composition — content can sit left-aligned or
  off-grid rather than centered, with the copper accent appearing as a
  single small deliberate detail (a thin rule, a link underline, one
  accent word) rather than a filled block or badge.
- **8px spacing rhythm.** Replace today's ad-hoc rem/px values with a
  strict 8px-multiple scale (8/16/24/32/48/64...).
- **Considered component detail, not bare bordered lists.** Today's
  `.post-list`/`.trip-list`/`.project-list` rows and `.section` blocks are
  just a heading + a top rule — no elevation, no fill. Redesign these as
  real cards: subtle paper-toned fill in light mode / subtly-lifted
  charcoal fill in dark mode, soft 1px border, modest radius (not
  over-rounded), with a left accent border or accent-tinted corner detail
  used sparingly for emphasis (e.g. the Résumé download cards on About Me,
  which are a real recruiter CTA and deserve the most visual weight after
  the Home hero).
- **Avoid generic SaaS/AI-template patterns.** No hero-plus-three-identical-
  feature-cards layout, no purple/blue gradients, no default "Get Started"
  button clichés, no generic stock-icon bullet lists. Differentiate list
  cards by their actual content (trip cover photos are real photography —
  let them be large and unapologetically photographic, not thumbnail-sized
  like today; GitHub project cards differentiate by language/star count,
  not a repeated icon template).
- **Manual light/dark toggle** stays exactly as-is functionally (a visible
  switch in the nav bar) — restyle its affordance (e.g. a sun/moon icon
  toggle) rather than the current plain underlined text link.

## Editorial chapter-label motif (from user reference, "Steve Jobs" filter)

User shared an editorial print-portfolio deck reference (bold condensed
type, one huge rotated/vertical word per spread — "portfolio", "about me",
"concept", "goal", "outcome" — paired with one photo and a thin rule) and
asked for it "if Steve Jobs had to design it." Read as: keep the ONE-BIG-
WORD-PER-SECTION structural idea, but run it through radical reduction —
strip every piece of that reference's decoration that doesn't carry
meaning:

- **Adopt**: one oversized single-word label (in Space Grotesk, ink color
  — not the copper accent, to keep the accent rationed to its one job) per
  major page section, set large and confident but not filling the frame;
  generous surrounding negative space; a single thin 1px rule as the only
  divider between sections (no boxed card fills at the page-section level
  — reserve card/fill treatment for list-item rows on Notes/Trips/Projects/
  Résumé, a different, denser context).
- **Reject (the Jobs cut)**: the reference's red circular badge/accent
  shape, its repeated numbered chapter badges ("1.", "2.", "3."), its dense
  small-print body columns, and its warm-grey/red print-deck palette —
  none of that survives. One idea per screen, rendered in this site's
  existing near-black-ink/warm-paper/single-copper-accent system, nothing
  decorative added just to fill space.
- **Applies to**: Home's "Skills Graph" and "Recent Activity" section
  labels now (e.g. a large "WORK" or "GRAPH"/"ACTIVITY" word beside each,
  not a small `.section h2`), and later to About Me / Projects section
  labels when those pages are designed, for a consistent chapter feel
  across the site.

## Structural reference (content only, not visual style)

User also shared (1) a generic UI/UX-designer template screenshot and (2)
a generic "Anatomy of a Strong Homepage" marketing wireframe, and
confirmed explicitly: use these for **structure only, not style** — their
actual visual execution (stat-counter row, pill CTA buttons, circular
headshot photo, "trusted by" logo grid, generic 3-icon feature row) is
exactly the templated-SaaS look this design system already rejects above,
and stays rejected.

What DOES carry over structurally — mapped onto this site's real content,
already close to this shape:
- Nav/logo → existing SiteHeader.
- Hero statement → existing name + bio (kept modest per the "restrained"
  rule above, NOT the wireframe's bold hero-plus-CTA-button pattern).
- "Proof of work" / features → the Skills Graph and Activity Heatmap,
  which are real personal GitHub data, not generic feature icons or fake
  stat counters (15+ years / 280+ projects style numbers are exactly what
  to avoid — the real heatmap and graph already ARE the proof).
- Closing → existing footer.
No new sections, no photo, no CTA buttons, no stats row, no logo grid are
being added because of these two references — they confirmed the existing
structure is already sound, just needed the editorial label treatment
above instead of bare `.section h2` text.

## Component inventory

Full existing component/token source lives in `.superdesign/init/`:
`components.md` (nav, theme toggle, list-item card pattern, tag/badge,
section block, activity heatmap, skills graph canvas), `layouts.md` (app
shell / `renderLayout()`), `theme.md` (current token values — the
"evolve-away-from" baseline), `pages.md` (per-route dependency trees),
`extractable-components.md` (component menu: SiteHeader, SiteFooter,
PageShell, ListCard, Tag, ThemeToggle, SectionBlock, ActivityHeatmap,
SkillsGraph, ContactLinksRow, ResumeDownloadCard).
