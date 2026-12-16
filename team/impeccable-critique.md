# Linesmith landing: impeccable critique (before)

Method: dual-agent (A: sa-0-0db97bb4 · B: sa-1-f205aec1). Landing personas Jordan, Riley, Casey.
Target: https://linesmith.alexmorgan.workers.dev (web/index.html) · 16 Dec 2026 · 1440x900 and 390x844
Sources: team/critique-A.md (design review), team/critique-B.md (detector + browser), team/impeccable-audit.md, competitor captures shots/ref-*.png.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Sim clock, legend, Simulated tag, live waitlist count. Two clocks (hero board vs map) disagree. |
| 2 | Match System / Real World | 3 | Metro metaphor + Slack thread fit; "Ckpt", "ADR", "tier" unexplained for the PM reader. |
| 3 | User Control and Freedom | 3 | Pause, replay, speed, drawer with Esc, scrubber; no mobile nav to jump sections. |
| 4 | Consistency and Standards | 3 | One system; but agent ids a1 vs ag-1, and two CTAs ("Join the waitlist" / "Get a pilot slot"). |
| 5 | Error Prevention | 3 | Email-only first step, honeypot, inputmode/autocomplete, optional fields later. |
| 6 | Recognition Rather Than Recall | 3 | Legend always visible; fleet columns lost on mobile. |
| 7 | Flexibility and Efficiency | n/a | Single-task landing page. |
| 8 | Aesthetic and Minimalist Design | 2 | 11.2k px desktop / 17.2k mobile; signature map below the fold, duplicate dark board above it; monotone split-head rhythm. |
| 9 | Error Recovery | 2 | One message for empty and invalid, field not marked, no aria linkage, generic network error. |
| 10 | Help and Documentation | 3 | FAQ of 8 real questions, sourced compare, build log. (A missed the FAQ; corrected.) |
| **Total** | | **25/36** | **Acceptable (69%)** |

## Design Specificity Verdict
**LLM assessment (A):** DISTINCT, not generic. No competitor draws the plan as an object; the transit map, semantic line colours, signage type and honesty labels are authored for this product. Against Factory (giant display type on a photographic plate with a real app window), Devin (layered product UI collage), Obvious (input → output composition with mono labels) the page is weaker on the first screen: a small dark widget hero that looks like the category's two-column default, while the ownable map starts at y≈715, cropped.

**Deterministic scan (B):** 41 findings on the HTML (3 low-contrast warnings: white on ember 3.9:1 / 3.5:1; 5 advisories at 4.4:1 on moss and the placeholder; 6 cramped-padding, judged false positives on wrappers; 3 pulsing-dot, the hero live dot; 1 aphoristic-cadence; 23 design-system colour/radius drift). 160 with source drift (55 off-ramp font sizes, 44 colours, 18 radii). No hard slop patterns. Detector and A agree on contrast and drift; B adds the tap-target and 11 px text evidence A only suspected.

**Visual overlays:** first injection blocked by Chrome's local-network access check (not CSP); retried with the check disabled, script loaded, but no console findings or markers appeared, so no user-visible overlay is claimed.

## Decision: refine, not redesign
The world (transit map) is distinct and is the one thing competitors can't copy. What is weak is its *expression*: it is the second thing you see. Per "refinement preserves, redesign replaces", the identity stays; the composition changes: the features graph becomes the hero, the duplicate dark board goes, and the story graph → fleet → shipped is told in one motion line.

## Priority Issues
- **[P1] The signature is below the fold, a weaker duplicate sits above it.** Why: the first 5 s decide if a skeptic thinks this is different. Fix: hero = headline/lede/form band + the map panel directly under it, visible at 1440x900; delete the hero mini-board. Command: /impeccable layout
- **[P1] Mobile breaks.** Fleet board forces 483 px width at 390; board header collides; code lines clipped; no nav. Fix: 3-column mobile board, wrapping header, pre-wrap code, menu disclosure. Command: /impeccable adapt
- **[P2] Error recovery on the waitlist.** Fix: distinct empty/invalid/offline/rate-limit/already-joined messages, aria-invalid + describedby, red border. Command: /impeccable harden
- **[P2] Length and equal weight.** Fix: merge integrations + repo, tighten mobile artefacts (viewer height, tree), one CTA label. Command: /impeccable layout / distill
- **[P3] Competing motion.** Fix: one sim drives map + fleet + viewer; the end state ("shipped") is a moment; gates light in order. Command: /impeccable animate

## Persona Red Flags
- **Jordan (first-timer):** "Ckpt", "tier", "ADR" unexplained; nav says "Demo/Gates" (internal words); pricing has two different CTAs.
- **Riley (stress tester):** empty submit says "typo"; a returning signup isn't told they're already on the list; resizing to 320 scrolls sideways.
- **Casey (mobile):** 17k px with no menu; 7x14 footnotes, 34 px icon buttons; fleet columns cut off.

## Minor Observations
- White on ember fails in the compare header and the final band paragraph.
- 11 px labels (hf-tag, agent engine, footnotes, trains).
- Hero live dot pulses forever (detector: pulsing-dot).

## Questions to Consider
- If the map is the only thing a competitor can't copy, why is it second?
- What does a skeptic lose if integrations and repo requirements share one section?
- Can the end of the demo feel like a ship moment instead of a clock that says "live"?

Questions skipped: one-shot run, no user present to answer; the owner's brief already fixes scope (full pipeline, all heuristics >= good).

## Re-critique (after, 16 Dec 2026, live, 1440 and 390)

| # | Heuristic | Before | After | Note |
|---|-----------|--------|-------|------|
| 1 | Visibility of System Status | 3 | 4 | One clock; phase rail Plan/Build/Gates/Live with aria-current; ship card at run end. |
| 2 | Match System / Real World | 3 | 3 | Glossary tooltips on ADR and tier, Checkpoints spelled out; agent ids unified (ag-1). |
| 3 | User Control and Freedom | 3 | 3 | Mobile menu (Esc/outside close), "Run it again" / "Open the fleet" on ship card. |
| 4 | Consistency and Standards | 3 | 4 | One CTA label "Join the waitlist" everywhere; ag-n ids in map and fleet. |
| 5 | Error Prevention | 3 | 3 | Unchanged, already good. |
| 6 | Recognition Rather Than Recall | 3 | 3 | Fleet fits 390 (Agent/Task/State), desktop drops Time/Retries under 1500 px so tasks read. |
| 7 | Flexibility and Efficiency | n/a | n/a | Single-task landing. |
| 8 | Aesthetic and Minimalist Design | 2 | 3 | Map is the hero, visible at 1440x900 from y≈460; hero mini-board deleted; 11.2k → 10.8k desktop, 17.2k → 16.1k mobile. Still long. |
| 9 | Error Recovery | 2 | 3 | Empty / missing @ / no TLD / spaces / server-invalid / 429 / offline / already-on-list messages; aria-invalid + describedby + role=alert, red border + icon. |
| 10 | Help and Documentation | 3 | 3 | FAQ + glossary. |
| **Total** | | **25/36** | **32/36** | **Good (89%)**, every heuristic >= 3 (good). |

Contrast: white-on-ember moved to ember-deep (5.2:1), moss text to moss-ink. Remaining P3: mobile length, train tag can sit on a feature label mid-run for a second.
