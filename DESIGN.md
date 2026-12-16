---
name: Linesmith
description: Production-grade vibe coding. Say it in Slack, see it in production.
colors:
  ground: "#f5f6f4"
  paper: "#ffffff"
  ink: "#0e1116"
  ink-2: "#3b424a"
  ink-3: "#5d656e"
  rule: "#d9ddd8"
  rule-2: "#e8ebe7"
  ember: "#e4500f"
  ember-ink: "#b33a05"
  harbor: "#0b63ce"
  moss: "#138a4b"
  plum: "#7a3fc1"
  amber: "#e8a300"
  hold: "#9a5c00"
  stop: "#c62828"
  board: "#0e1116"
  board-2: "#1a1f26"
  board-ink: "#e9ecef"
  board-dim: "#b4bcc5"
typography:
  display:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(44px, 5.6vw, 82px)"
    fontWeight: 850
    lineHeight: 0.94
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 4.4vw, 58px)"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Overpass, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Overpass Mono, ui-monospace, Menlo, monospace"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "14px"
  xl: "18px"
  panel: "20px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(80px, 10vw, 140px)"
  container: "1180px"
  container-wide: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "#262c34"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "52px"
  button-inverse:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "0 16px"
  chip-pick:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    height: "36px"
  chip-pick-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  status-pill:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.board-ink}"
    rounded: "{rounded.xl}"
---

# Design System: Linesmith

<!-- Captured by `impeccable document` (scan mode) on 2026-12-16 from web/styles.css, web/index.html and web/app.js as deployed (styles.css?v=22). Qualitative language follows the team's own direction contract in team/design.md; no separate interview ran. -->

## Overview

**Creative North Star: "The Transit Map"**

The plan is drawn as a metro diagram. An idea becomes lines (features) with stations (tasks), interchanges (dependencies) and one trunk that runs through signal gates to a terminus called Production. Agents are the trains. The page borrows the grammar of wayfinding signage: a cool off-white ground, heavy grotesque display type with signage lineage, one strong brand colour (Ember, the Linesmith line) and a full set of line colours that each carry a role.

Density is moderate and editorial: big left-aligned headlines over a split head (headline left, paragraph right), then one large product artefact per section (graph, fleet board, Slack thread, gate trunk, file tree, comparison table, tier columns). Only two surfaces go dark: the hero fleet panel and the departures-style fleet board, both read as physical boards inside the world.

The incumbent rejects the category default of dark gradients, glowing agent cards and chat-box heroes, and it never shows invented logos or metrics.

**Key Characteristics:**
- Cool signage white ground, ink type, one ember accent plus named line colours.
- Overpass everywhere, 800 to 850 for display; Overpass Mono only for data, clocks, logs and code.
- Metro geometry as the shared motif: 7 to 9 px line strokes, circle stations, diamond gates, rounded-square terminus.
- Product artefacts as the section heroes; prose kept short beside them.
- Honesty labels (simulated, illustration) are part of the visual system.

## Colors

A neutral signage base with one brand line colour and four supporting line colours, each tied to a state or role.

### Primary
- **Ember Line** (ember): the Linesmith line. Brand square in the logo, the lit trunk and terminus in the graph, the final CTA band, the Linesmith column head in the comparison. Its text-safe partner **Ember Ink** (ember-ink) is used where ember sits as text on white.

### Secondary
- **Harbor Blue** (harbor): "agent working" and interaction. Running station rings, @mentions, links inside mocks, focus rings.
- **Moss Green** (moss): done, approved, healthy. Finished stations, approve buttons, the waitlist live dot, "never" pill.

### Tertiary
- **Plum** (plum): context and checkpoints (context-read steps, checkpoint chips, one avatar).
- **Signal Amber** (amber) as fill only, with **Hold Brown** (hold) as its text-safe partner: waiting for a human (gate diamonds, gate messages).
- **Stop Red** (stop): retry and error states, form errors.

### Neutral
- **Signage White** (ground): page background.
- **Paper** (paper): panels, tables, inputs, cards.
- **Ink** (ink): text, primary buttons, station strokes, trunk line, rules files.
- **Ink 2 / Ink 3** (ink-2, ink-3): secondary text and meta.
- **Rule / Rule 2** (rule, rule-2): borders and hairline dividers.
- **Board / Board 2 / Board Ink / Board Dim**: the dark departures boards.

### Named Rules
**The Line Colour Rule.** A line colour always means the same thing: harbor = working, moss = done/approved, amber/hold = waiting for a person, stop = retry/error, plum = context/checkpoint, ember = Linesmith/production. Never use one decoratively.

**The Text-Safe Partner Rule.** Amber and ember are fills; when the same meaning needs text on white, use hold and ember-ink.

## Typography

**Display Font:** Overpass (with ui-sans-serif, system-ui)
**Body Font:** Overpass
**Label/Mono Font:** Overpass Mono (with ui-monospace, Menlo)

**Character:** Overpass descends from highway signage gothic, so heavy weights read like station names and wayfinding, and the mono sibling keeps data in the same family.

### Hierarchy
- **Display** (850, clamp(44px, 5.6vw, 82px), 0.94): the hero H1 only.
- **Headline** (850, clamp(32px, 4.4vw, 58px), 1.0, -0.032em): section H2s, often split over two lines with a manual break.
- **Title** (750 to 800, 18 to 30px, 1.15 to 1.25): gate names, tier names, card titles, drawer titles.
- **Body** (400, 18px, 1.55): lede at 18 to 21px max 60ch; sub paragraphs max 56ch.
- **Label** (Overpass Mono 500 to 650, 11 to 13px, tabular numerals): clocks, stats, table data, pills, file paths.

### Named Rules
**The Data-Wears-Mono Rule.** Anything that changes with time or is a literal (clock, counts, paths, YAML) is Overpass Mono with tabular numerals; prose never is.

## Layout

Single column container of 1180px (1320px for the demo map) with fluid gutters clamp(20px, 4vw, 48px). Sections are separated by large vertical space (clamp(80px, 10vw, 140px)) on one continuous ground; there are no alternating section backgrounds except the ember final band. Most sections open with a two-column head (headline 1.1fr, paragraph 1fr, bottom-aligned) that collapses to one column under 900px. The hero is a two-column grid (copy 1.12fr, dark fleet panel 0.88fr) that stacks under 980px. Gates run as a horizontal five-step trunk that turns vertical under 900px. The comparison is a horizontally scrolling table with a sticky first column. Breakpoints in use: 520, 560, 600, 640, 700, 760, 860, 900, 960, 980, 1000, 1060px.

## Elevation & Depth

Mostly flat with tonal layering: paper panels with 1.5px rule borders on the ground. Shadows appear only on the three "objects": the map panel (soft long drop), the hero fleet panel (deeper drop) and the station drawer (lifted overlay).

### Shadow Vocabulary
- **Map lift** (`box-shadow: 0 1px 0 rgba(14,17,22,.04), 0 24px 48px -32px rgba(14,17,22,.28)`): the features-graph panel.
- **Board lift** (`box-shadow: 0 1px 0 #fff inset, 0 30px 60px -30px rgba(14,17,22,.45)`): the hero fleet panel.
- **Drawer** (`box-shadow: 0 18px 40px -20px rgba(14,17,22,.45)`): station detail overlay.

### Named Rules
**The Objects-Only Rule.** Only product artefacts float. Text, cards and tables sit flat on the ground with a rule border.

## Shapes

Soft-rounded rectangles: 18 to 20px for big panels, 14 to 16px for cards, 12px for inputs, pills (999px) for buttons, chips and status labels. Metro geometry supplies the signature forms: round stations with 3px ink strokes, 45° diamond gates, a rounded-square terminus, and thick 7 to 9px line strokes reused as section rules (the 9px ink bar above the integrations row and pricing tiers).

## Components

### Buttons
- **Shape:** full pill (999px), 52px tall (40px small).
- **Primary:** ink fill, white Overpass 700 17px, padding 0 22px.
- **Hover / Focus:** fill lightens to #262c34; 1px press on active; 2.5px harbor focus ring with 3px offset.
- **Ghost:** transparent with a 1.5px inset rule ring that turns ink on hover. **Inverse:** white on the ember band.

### Chips
- **Idea picks:** 36px pills, paper with rule border; selected = ink fill with white text (`aria-pressed`).
- **Fleet state chips:** tinted translucent fills on the dark board, coloured by the Line Colour Rule.
- **Status pills:** mono 12.5px; in progress = harbor tint, planned = neutral, design partners = plum tint, never = moss tint.

### Cards / Containers
- **Corner Style:** 16 to 20px.
- **Background:** paper on ground, 1.5px rule border.
- **Shadow Strategy:** none, except the objects listed in Elevation.
- **Internal Padding:** 16 to 24px.

### Inputs / Fields
- **Style:** paper, 1.5px rule border, 12px radius, 52px tall, 17px text.
- **Focus:** border goes ink plus a 4px harbor halo at 16% opacity.
- **Error:** stop-red 15px/600 message below the row (`role=alert`).

### Navigation
Sticky 64px bar on the ground colour, brand left, five text links (15px/600, ink-2 to ink on hover), pill CTA right. A rule border appears once scrolled. Under 860px the links are hidden and only brand + CTA remain.

### Features Graph (signature)
An SVG transit map in a paper panel: idea bar with @linesmith prefix, three idea picks, a status strip (Simulated demo tag, stats, mono sim clock, play/replay/speed), the map, and a legend. States: planned (hollow), running (harbor ring + halo pulse + train), retry (stop red), waiting (amber diamond), done (filled line colour + check), shipped (ember terminus + check). Stations are buttons that open a detail drawer.

### Fleet Board + Workflow Viewer (signature)
A dark departures board (Agent, Task, State, Time, Ckpt, Retries) next to a white timeline of one run's steps (context, tool, edit, test, decision, checkpoint, retry, PR) with a replay scrubber.

## Do's and Don'ts

### Do:
- **Do** keep line colours semantic (The Line Colour Rule) in every new artefact.
- **Do** set every changing number in Overpass Mono with tabular numerals.
- **Do** label every mock or demo "simulated" or "illustration" in the artefact itself.
- **Do** reuse metro geometry (stations, diamonds, terminus, thick line rules) for new diagrams instead of icons.

### Don't:
- **Don't** add dark gradient heroes, glowing agent cards or chat-box heroes (the rejected category default).
- **Don't** use amber or ember as text on white; use hold or ember-ink.
- **Don't** float plain cards with shadows; only product artefacts lift.
- **Don't** show logos, testimonials or metrics that don't exist.
