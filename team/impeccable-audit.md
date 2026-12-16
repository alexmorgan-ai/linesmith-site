# Linesmith landing: impeccable audit (before)

Target: https://linesmith.alexmorgan.workers.dev (web/index.html, styles.css?v=22, app.js?v=22) · 16 Dec 2026 · desktop 1440x900, mobile 390x844 (+320 check)
Evidence: `impeccable detect --json` (team/critique-B.md: 41 findings on HTML, 160 incl. source drift), patchright probe (`cache/scratch/audit/probe.py`, raw `before.json`): tab order, drawer keyboard, form errors, reduced motion, overflow at 390/320, 200% text, route status.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | White on ember 3.9:1 and white on moss 4.4:1 on text; email field never marked invalid; 7x14 px footnote links, 19 px tall nav links |
| 2 | Performance | 3 | ~129 KB total, fonts self-hosted woff2, rAF only while playing; two simultaneous animation loops on first load |
| 3 | Theming | 2 | Tokens exist, but 44 hard-coded colours in styles.css and 2 in app.js; DESIGN.md type ramp not used as a scale |
| 4 | Responsive Design | 2 | Fleet board forces page width to 483 px at 390 (393 at 320): sideways scroll; nav links vanish under 860 px with no menu |
| 5 | Implementation Integrity | 3 | Coherent transit-map system; hero mini-board duplicates the fleet with different agent names (a1 vs ag-1) and clock |
| **Total** | | **12/20** | **Acceptable** |

## Implementation Integrity Verdict
Pass, with drift. The page expresses one product-specific system (metro map, semantic line colours, mono data, honesty labels) and the detector found no slop patterns (no gradient text, no side-stripes, no glow cards). Drift: 16 off-palette colours in the HTML, 44 in CSS, 55 off-ramp font sizes, and a second simulated fleet in the hero that disagrees with the main one.

## Executive Summary
- Audit Health Score: **12/20 (Acceptable)**
- Issues: P0 0 · P1 4 · P2 5 · P3 3
- Top issues: mobile horizontal overflow from the fleet board; failing contrast on ember/moss fills with text; form error not tied to the field and identical for empty vs invalid; tap targets far under 24 px (footnotes, nav, footer); no mobile navigation.
- Next: adapt (mobile board, nav), harden (form states), polish (contrast, tokens), layout (hero duplication, length).

## Detailed Findings by Severity

### P1
- **[P1] Page-level horizontal scroll on mobile**
  - Location: `.board` / `#fleet-t` (styles.css:220-244, 511-519; app.js updateBoard)
  - Category: Responsive · Impact: at 390 px the document is 483 px wide (393 at 320); every section wobbles sideways, the Time column is off-screen. · WCAG 1.4.10 Reflow
  - Recommendation: board `overflow:hidden`, table `table-layout:fixed`, on <=600 px show Agent · Task · State only, ellipsis on task, shorter state labels ("needs OK"), wrap `.board-h`. Add `overflow-x:clip` on body as a backstop. · Command: /impeccable adapt
- **[P1] Text contrast on ember and moss fills**
  - Location: `.cmp thead .us` (styles.css:378), `.final p` 20 px on ember (434-436), `.sbtn.pri`, `.av-d` (moss), placeholder #6b737c on ground
  - Impact: 3.9:1 / 3.5:1 / 4.4:1 for normal-size text. · WCAG 1.4.3
  - Recommendation: deep ember (#b93d06 range) for text-bearing ember fills, moss-ink (#0d7a40) for buttons, placeholder #5f6770. · Command: /impeccable polish
- **[P1] Form error not associated with the field; same copy for empty and invalid**
  - Location: index.html:59-80, app.js:71-102
  - Impact: screen readers hear an alert but the input has no `aria-invalid`/`aria-describedby`; an empty submit is told it has a typo; the 429/500/offline paths all show one generic line; an existing signup gets no "you're already on it". · WCAG 3.3.1, 3.3.3
  - Recommendation: distinct messages (empty / missing @ / domain), `aria-invalid` + `aria-describedby`, stop-red border, clear on input, offline message, `existing` branch copy. · Command: /impeccable harden
- **[P1] Tap targets under 24 px**
  - Location: `.cmp sup a` 7x14 (13 links), nav links 19 px tall, footer links 22 px, icon buttons 34 px, `.pick` 36 px, `#v-range` 16 px
  - Impact: misses on touch; footnotes are effectively unusable. · WCAG 2.5.8
  - Recommendation: padding to >=24 px everywhere, >=44 px on mobile for primary controls. · Command: /impeccable adapt

### P2
- **[P2] No navigation on mobile** — `.nav ul{display:none}` under 860 px (styles.css:61); Compare/Pricing unreachable except by scrolling 17k px. Add a disclosure menu. · /impeccable adapt
- **[P2] Two animated demos at once, disagreeing** — hero `.hf` setInterval loop (app.js:753-797) runs while the map runs below; names a1..a6 vs ag-1..ag-6. Remove the duplicate or derive both from one sim. · /impeccable layout
- **[P2] Fleet board empty state** — scrolling to #fleet before the map starts shows six "none yet / idle" rows (sim only starts when #map intersects). Start the sim earlier or show a planned-state board. · /impeccable harden
- **[P2] Reduced motion uses a global 0.001 ms kill** (styles.css:462-464) — state is preserved because app.js jumps to the finished run, but the kill also removes useful feedback (drawer, msg reveal). Prefer per-component reduced variants. · /impeccable animate
- **[P2] Page length** — 11,178 px desktop, 17,210 px mobile (19,164 at 320). · /impeccable layout

### P3
- **[P3] Hard-coded colours/radii drift** (44 + 18 in CSS, 2 in JS) — move status tints into tokens. · /impeccable polish
- **[P3] Code lines clipped in workflow viewer on mobile** (`.step .d` white-space:pre) — wrap on small screens. · /impeccable adapt
- **[P3] 11 px text** — `.hf-tag`, `.board .ag small`, `.cmp sup`, train labels. Floor at 12 px. · /impeccable typeset

## Patterns & Systemic Issues
- Small-target habit: every secondary control (footnotes, nav, footer, icons, chips) sits under 40 px; mobile never enlarges them.
- Status tints are written inline as hex instead of tokens, so contrast was never checked per pair.
- Mobile layouts were handled per section, but data tables (fleet, compare) carry desktop column sets down to 320 px.

## Positive Findings
- Skip link, one H1, logical H2/H3 outline, labelled form fields, `role=alert` error, `aria-live` count.
- Graph stations are focusable `role=button` with live state in `aria-label`; Enter opens the drawer, Escape closes it and returns focus.
- Reduced motion keeps meaning: the map renders the finished run (12/12 stations done, clock "live") and the Slack thread shows the approved state.
- Light page: ~129 KB transferred, 37 KB HTML, fonts preloaded, no framework; rAF stops when paused or hidden; IntersectionObserver starts the demo.
- /log/, /log/rss.xml, /demo, /api/stats return 200; unknown routes 404.

## Recommended Actions
1. **[P1] `/impeccable adapt`**: fleet board columns + overflow, mobile nav menu, tap targets, viewer code wrap.
2. **[P1] `/impeccable harden`**: waitlist error states, aria linkage, offline/429/existing paths, fleet empty state.
3. **[P1] `/impeccable polish`**: contrast on ember/moss/placeholder, tokens for tints.
4. **[P2] `/impeccable layout`**: remove the duplicate hero fleet, put the map in the first viewport, shorten the page.
5. **[P2] `/impeccable animate`**: one motion story, per-component reduced-motion variants.
6. **[P3] `/impeccable typeset`**: 12 px floor, ramp from DESIGN.md.
7. `/impeccable polish` final pass.
