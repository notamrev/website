---
version: "superdesign-alpha"
name: "Skybound Line Illustration"
description: "A pale-cyan flat-illustration system built on thin-stroke line art, a single dense-dot texture field, and a soft white cloud horizon dividing sky from ground."
colors:
  background: "#B0E0E9"
  surface: "#FFFFFF"
  text-primary: "#000000"
  text-secondary: "#226D7A"
  accent: "#22B8D1"
typography:
  display-lg:
    fontFamily: "Roboto"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "1.28"
  body-md:
    fontFamily: "Open Sans"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "1.4"
  accent-serif:
    fontFamily: "Times New Roman"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.4"
spacing:
  base: "10px"
  gap: "20px"
  section-padding: "60px"
rounded:
  control: "0px"
  card: "0px"
  pill: "9999px"
components:
  card:
    background: "transparent"
    radius: "0px"
    padding: "0px"
    border: "none"
    text-color: "#226D7A"
---
# Skybound Line Illustration
Source: https://www.davidobodo.com

## Overview
This is a flat, illustration-led error/status screen built almost entirely from thin-stroke line art on a single flat pale-cyan field — closer to editorial iconography than to product UI. There are no cards, no shadows, no gradients on the ground plane: the system's entire visual weight is carried by a centered line-drawn monitor glyph, a scatter of matching geometric line ornaments (circles, triangles, chevrons, a squiggle, a hatch mark), and one dot-matrix texture disc glowing behind the illustration. The palette is a two-note teal system — deep teal ink for structure and text, a brighter cyan for the single filled accent shape — set against sky-blue and resolved by a soft white cloud bank at the base. It reads as friendly, minimal, and diagrammatic rather than commercial.

## Composition
The page is a single centered vertical stack, not a grid: ornament scatter → illustration → headline → subcopy → cloud horizon. The illustration and its dot-texture halo sit dead-center in the upper two-thirds, flanked symmetrically by loose, hand-placed line ornaments (circles upper-left/right, triangles far left/right, a diagonal hatch and a curled squiggle at the lower corners) that create depth without any actual grid structure. Below the illustration, a bold short headline and a single line of muted supporting copy are centered on the same vertical axis. The lower third of the frame is entirely consumed by a layered white cloud silhouette that fills to the bottom edge, converting the composition from "sky scene" to "flat white ground" — the one deliberate move here is treating that cloud band as a hard content/negative-space divider rather than continuing illustration motifs into a footer; the rejected alternative would be extending the sky and ornaments full-bleed to the bottom, which this system explicitly avoids in favor of a calm, empty lower stage.

## Colors
Background is a flat `#B0E0E9` sky-cyan covering effectively the entire frame — confirmed dominant in the pixel field (~56% plus adjacent near-identical cyan tones). White (`#FFFFFF`) is the second major mass, arriving late as the cloud bank (~40% of pixels) and as the fill of the monitor-screen backing card inside the illustration. All linework — monitor body, ornament shapes, headline text — uses a single deep teal ink, `#226D7A`, doing double duty as both stroke color and secondary/muted text color. Pure black (`#000000`) is reserved for the primary headline only. The one saturated accent, a brighter cyan `#22B8D1`, is rationed to a single small filled shape: the padlock body inside the monitor illustration — it appears nowhere else, no buttons, no links, no badges are colored with it. Everything else — ornaments, dots, secondary text — stays in the teal/white/sky triad, leaving the palette deliberately quiet outside that one accent.

## Typography
A three-family system, each locked to one role. The headline uses Roboto at 36px/700, line-height 1.28, set in pure black — short, centered, and the only bold, high-contrast text on the page. Supporting copy uses Open Sans at 20px/400, line-height 1.4, in the muted teal ink, sitting directly beneath the headline as a single centered line. A serif family, Times New Roman at 16px/400, is present in the system as the character-weighted body default — treat it as the accent/legacy face for any incidental or fine-print text distinct from the two primary UI faces; it is not used for the headline or the visible subcopy line. There is no label or eyebrow text on this screen — hierarchy is carried entirely by the black-headline/teal-subcopy contrast.

## Layout
There is no card grid or column system on this screen — content max-width of 1240px bounds a single centered column, and the spacing rhythm (60px section gaps, 20px/10px/40px increments) governs only the vertical gaps between ornament field, illustration, headline, and subcopy. The measured card family (×3, transparent, radius 0px, padding 0px) corresponds to the invisible bounding boxes of the illustration and ornament groups, not to visible bordered cards — confirming this system uses zero-chrome containers: shapes are drawn directly with strokes, never boxed. The layout is inherently centered/symmetrical rather than responsive-grid-based; at narrower widths the same stack simply compresses, with ornaments scaling and repositioning around the fixed central illustration.

## Components
- **Illustration glyph (monitor + padlock)** — appears once, dead-center, as the page's sole hero visual. Surface: transparent vector strokes in `#226D7A`, no fill except the white screen backing and the single `#22B8D1` padlock body. Anatomy top-to-bottom: three small dot "window controls" top-left of the screen, a bordered rectangular screen frame containing the centered cyan padlock icon, then a thin monitor neck and flat base beneath. No hover state — this is a static illustration.
- **Dot-matrix texture disc** — one instance, positioned behind and slightly right of the monitor glyph, partially overlapping it. Rendered as a dense circular grid of small pale dots against the sky-cyan field, functioning as a soft halo/glow device rather than a content container.
- **Line ornaments (circles, triangles, chevrons, hatch, squiggle)** — scattered ×8 across the four quadrants around the central illustration, no two identical: open circles (upper-left, upper-right, far-right), solid-outline triangles (far-left downward, far-right upward, mid-right small downward), a diagonal double-hatch mark (lower-left), and a curled line squiggle (lower-right). All share the same teal stroke weight as the main illustration and carry no fill, text, or interactivity — pure compositional balance devices.
- **Headline + subcopy block** — one instance, centered beneath the illustration. No surface/card — text sits directly on the sky background. Anatomy: single bold black headline line, followed by one line of smaller muted-teal supporting copy directly below with tight vertical spacing.
- **Cloud horizon band** — one instance, full-bleed across the bottom of the frame. Surface: solid white, rendered as overlapping rounded cloud-puff silhouettes forming a jagged top edge and a flat solid mass extending to the bottom edge of the viewport. Functions as a page-ending ground plane / footer stage rather than a component with content — no icons, text, or links sit on it here, leaving it as pure negative space beneath the message.

## Graphics & Effects
No gradients, glassmorphism, or shadows are present anywhere in this system — it is flat vector color throughout. The only textural device is the dot-matrix disc: a circular field of small evenly-spaced pale dots layered behind the monitor illustration, reading as a halo/glow rather than a photographic or noise texture; reproduce it as a static radial dot-grid, not a blur or gradient. The cloud band at the base is a solid flat white shape (multiple overlapping puff silhouettes forming one continuous mass) — no drop shadow separates it from the sky above; the separation is achieved purely by the hard color-value jump from cyan to white and the scalloped cloud-top edge. There is no imagery, photography, or screenshot content anywhere on this screen.

## Motion
No animation, transition, or scroll-linked behavior is evidenced or implied by this static illustrative composition — treat all elements (ornaments, illustration, cloud band, text) as fixed, motionless artwork. If motion is added in a rebuild, it should stay minimal and decorative only (e.g., a slow idle float on the ornament shapes), never affecting layout or introducing color shifts, to preserve the calm, static-diagram character of the source.

## Guardrails
- Never fill the monitor illustration, ornaments, or cloud band with anything but flat solid color — no gradients, no shadows, no glass.
- Keep the `#22B8D1` accent confined to the single padlock shape; do not extend it to buttons, links, or additional ornaments.
- Do not box any element in a visible card, border, or panel — all shapes are drawn as direct, unchromed vector strokes on the flat sky background.
- Preserve the asymmetric-but-balanced scatter of line ornaments; do not arrange them into a grid or repeating pattern.
- Keep the cloud band as a solid flat-white mass with a scalloped top edge only — do not add depth, gradient, or texture to it.
- Reserve pure black exclusively for the headline; all other text and strokes stay in the muted teal ink.