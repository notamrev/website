# Theme — Personal Website

## Part 1 — Compact token summary

**Colors** (CSS custom properties, `:root` = light, `[data-theme="dark"]`
override — theme switch is a manual toggle persisted to `localStorage`,
defaulting to `prefers-color-scheme`):

| Token | Light | Dark |
|---|---|---|
| `--text` | `#1a1a1a` | `#e8e8e8` |
| `--muted` | `#595959` | `#a3a3a3` |
| `--bg` | `#ffffff` | `#111111` |
| `--bg-subtle` | `#ffffff` (unused-distinct, same as `--bg`) | `#111111` (same as `--bg`) |
| `--accent` | `#0000ee` (classic hyperlink blue) | `#8ab4f8` |
| `--border` | `#ccc` | `#444` |
| `--code-bg` | `#f2f2f2` | `#1e1e1e` |
| `--activity-0..4` | `#ebedf0 → #c6dcf5 → #8ab4f0 → #4c85d6 → #0000ee` | `#1e1e1e → #1a3a63 → #2c5da3 → #4f85d6 → #8ab4f8` |

Skills-graph node colors are a **second, disconnected palette** hardcoded
in `public/graph.js`/`.legend-*` CSS, not tokenized: light
`root #0d1b2a / category #1a5fb4 / language #5b9bd9 / project #a9c4e0`,
dark `root #e8e8e8 / category #7aa9e0 / language #5588c2 / project #3a5a80`.

**Typography** — single font, single weight, everywhere:
- Font stack: `Georgia, "Times New Roman", serif` (body copy, headings, nav,
  buttons — no distinct display font).
- Base size: `16px`, `line-height: 1.5`.
- Type scale is nearly flat: body `16px` → `.post-list h3` `1.1rem` →
  `.section h2` `1.2rem` → nav/meta text `0.9–0.95rem`. No large hero/display
  sizes anywhere on the site (e.g. no big number treatment, no oversized
  `<h1>`).
- No explicit font-weight overrides found — everything renders at the
  browser default weight for its tag (headings ~bold via UA stylesheet,
  body normal).

**Spacing** — ad-hoc rem/px values, not on a fixed scale: `0.25rem, 0.3rem,
0.35rem, 0.4rem, 0.5rem, 0.75rem, 0.9rem, 1rem, 1.25rem, 1.5rem, 2rem,
3rem, 4rem` all appear across `styles.css`.

**Radius** — only two uses: `.activity-cell` (`2px`) and `.legend-dot`
(`50%`, circular). No radius token; cards/list items/buttons are otherwise
square with border-only separation.

**Shadows** — none. Zero `box-shadow` usage anywhere in the stylesheet.

**Breakpoints** — none. Zero `@media` queries in `styles.css`; single fixed
`max-width: 640px` centered column at all viewport widths.

**Borders** — `1px solid var(--border)` used for: list-item top rule
(`.post-list li`, `.trip-list li`, `.project-list li`), table cells
(`.post-content th/td`), skills-graph canvas outline, footer top rule. No
full-card borders/boxes anywhere.

## Part 2 — Raw source dump

No `tailwind.config.*`, no CSS-in-JS, no separate theme-provider file — the
entire design system lives in one hand-written CSS file, reproduced in full
below (also present verbatim in `components.md`/`layouts.md` per relevant
section — kept here once more for a single canonical raw dump).

```css
:root {
  --text: #1a1a1a;
  --muted: #595959;
  --bg: #ffffff;
  --bg-subtle: #ffffff;
  --accent: #0000ee;
  --border: #ccc;
  --code-bg: #f2f2f2;
  --activity-0: #ebedf0;
  --activity-1: #c6dcf5;
  --activity-2: #8ab4f0;
  --activity-3: #4c85d6;
  --activity-4: #0000ee;
}

[data-theme="dark"] {
  --text: #e8e8e8;
  --muted: #a3a3a3;
  --bg: #111111;
  --bg-subtle: #111111;
  --accent: #8ab4f8;
  --border: #444;
  --code-bg: #1e1e1e;
  --activity-0: #1e1e1e;
  --activity-1: #1a3a63;
  --activity-2: #2c5da3;
  --activity-3: #4f85d6;
  --activity-4: #8ab4f8;
}

* { box-sizing: border-box; }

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
```

(Full file is 365 lines — see `public/styles.css` in the repo root for the
complete raw source; the block above captures the root token + base body
declarations, and `components.md`/`layouts.md` already carry every other
selector verbatim so nothing is duplicated at full length here.)

## What the redesign should evolve away from (per confirmed direction)

Same ruleset the Study Tracker redesign used, applied here:
- **One dominant neutral + one confident accent**, not the current
  classic-hyperlink `#0000ee` blue used identically for every link, the
  active-nav state, the theme-toggle, AND all five activity-heatmap shades
  — there is currently exactly one color doing every job.
- **Distinctive display typography for headings/big numbers** instead of
  Georgia everywhere at one weight — body copy can stay serif/legible, but
  titles and any new hero/stat treatment need real character and weight
  contrast (current scale is ~16–19px across the whole site).
- **Real hierarchy via weight + size extremes**, replacing the current flat
  0.9rem–1.2rem scale.
- **8px spacing rhythm**, replacing today's ungoverned rem/px mix.
- **Considered component detail** (tinted cards, accent borders) instead of
  bare bordered lists with no card chrome — `.section`, `.post-list li`,
  etc. are currently just a heading + a top rule, no elevation or fill at
  all.
- **Avoid generic SaaS/AI-template patterns**: no boilerplate hero + 3
  identical feature cards, no purple gradients, no default blue CTA button
  clichés — this is a personal, editorial-feeling site (bio + writing +
  trips + code), not a SaaS landing page, and the redesign should read as
  considered/personal rather than templated.
