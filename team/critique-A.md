# Critique A — Linesmith landing (live), design-director review
Live URL: https://linesmith.alexmorgan.workers.dev · Desktop 1440x900, mobile 390x844 · Persuade mode (join waitlist)
Method: patchright screenshots (first viewport, full page, #map after ~15 s of demo, #fleet, #slack, #compare, #pricing), DOM probing, waitlist error-state test (no signup submitted; zero POSTs fired). Page height: 11,178 px desktop, 17,296 px mobile.
Note: the sticky header appears inside element shots (#fleet, #compare, #slack). That is a screenshot artifact, not a bug.

## 1. Design specificity verdict: **DISTINCT, with a weak first impression**
Verdict: **DISTINCT, not generic**. The category default is a dark gradient, glowing agent cards and a chat-box hero. Linesmith is a cool off-white signage ground, ink type, a heavy Overpass grotesque and a metro-map graph. That reads as authored.

Why it holds up against Factory, Devin and Cursor:
- **The artefact is the argument.** The features graph is drawn as a transit map: lines are features, stations are tasks, diamonds are gates, and the trunk ends at "Production". Factory, Devin and Cursor show sessions, terminals and chat. None of them shows the plan as an object. This is the most ownable thing on the page.
- **Colour has jobs.** Harbor means working, moss means done, hold/amber means waiting for a human, ember means Linesmith. The legend explains it. This is more disciplined than most category landings.
- **Honesty is a visual system.** "Simulated demo, scripted, no models running" and "ILLUSTRATION" labels, plus a sourced compare table with a "checked on" date. Competitors rarely do this. It matches the brand voice and works as a trust signal.

Where it is still weaker than Linear/Cursor/Factory-level craft:
- **The first screen undersells the idea.** The hero H1 "Say it in Slack. See it in production." is solid. But the right-hand panel is a small, dark, dense mini-board with 11–12 px mono text. The signature metro map is pushed below the fold, cropped by the next panel. The strongest asset is not the hero.
- **There is no product-shaped hero moment.** There is no large, cinematic, readable plan-becoming-production image. It is text plus a mini-widget, close to the "SaaS two-column hero" default.
- **The middle of the page is template-like.** Split head (H2 left, paragraph right) then a panel, repeated for every section (fleet, compare, pricing). The rhythm is monotone and there is no set-piece for the peak.
- **Finish gaps.** Overpass is a safe, slightly utilitarian choice and the page has no illustration, motion signature or photography beyond the founder photo. Craft is high in the graph and low in the rest.

Net: the concept is DISTINCT and ahead of the category on idea. Execution is about 70% of the way to top-tier. The graph is the best asset and it is under-used above the fold.

## 2. Nielsen heuristics (0–4; 4 = genuinely excellent)
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of status | 3 | Demo clock, legend, pause/reset/speed and Simulated labels are strong. The hero fleet clock (T+01:00:00) and the main demo clock disagree, so it is unclear which is "the" demo. Waitlist count is only "just opened" (honest, but no sense of progress). |
| 2 | Match with real world | 3 | Metro metaphor and Slack-thread mock are apt. "Ckpt", "Retries", "agentlint", "ADR-014" and "vibe coding" assume an engineer. The PM persona gets lost in the fleet and log. |
| 3 | User control & freedom | 3 | Pause, reset, 1x speed, tap-to-drill, scrubber. No way to skip long sections. Sticky header CTA is good. |
| 4 | Consistency & standards | 3 | One system, colours with fixed meaning. Inconsistent: two different mini-fleets (hero vs #fleet) with different agent names and states; a second sticky "Linesmith" header overlaps content on mobile (see issues). |
| 5 | Error prevention | 3 | Honeypot, inputMode=email, autocomplete, optional fields hidden behind step 2. Good. |
| 6 | Recognition vs recall | 3 | Graph legend is always visible. Table row labels persist. On mobile, the first column of the fleet table is the only anchor and the rest is cut off. |
| 7 | Flexibility & efficiency | n/a | Landing page, one task (join). Excluded from the total. |
| 8 | Aesthetic & minimalist | 2 | Very long (11k px desktop, 17k px mobile). Too many full artefacts: hero board, map, fleet, run log, Slack, gates, files, compare, pricing, founder, final CTA. Every one is individually good; together they compete. |
| 9 | Error recovery | 2 | Error text is visible, red, adjacent and `role=alert` (good), but it is the same message for empty and for "abc" ("That email doesn't look right. Check for a typo?"). Empty should say "Enter your work email". `novalidate` is on so browser tooltips are suppressed (fine). The field has no `aria-invalid`/`aria-describedby` linkage; the error does not mark the field red. |
| 10 | Help & documentation | 3 | Sourced footnotes, build log, "what isn't built" statements, explicit exit guarantee. No FAQ for the first-timer. |
| | **Total** | **25 / 36** (9 scored; 7 n/a) | = 69%, equivalent to about 2.8 / 4. |

Reason for 7 = n/a: a pre-launch page has a single path and no repeat users; flexibility accelerators do not apply.

## 3. Cognitive load checklist (8 items) — 4 failures
| Item | Result |
|---|---|
| Single focus | PASS at the hero (one CTA). FAIL in the map section: prompt box + 3 scenario chips + play controls + stats + legend compete. |
| Chunking ≤4 | FAIL. The nav has 5 links + CTA; the hero stat line lists 4 counts, then a legend of 5 states; the pricing and Slack steps are 4 (pass), but gates, files and compare tables run 6+ rows. |
| Grouping | PASS. Clear section boundaries, consistent split heads. |
| Visual hierarchy | PASS in hero and headings. FAIL inside boards (12 px mono at equal weight; no focal row). |
| One thing at a time | FAIL on first load: hero board animates while the map demo animates below. Two simultaneous moving visuals. |
| Minimal choices ≤4 | PASS (CTA path is single). |
| Working memory | FAIL. A reader must remember agent IDs (a1..a6, ag-1..ag-6), line colours and state colours across three artefacts. |
| Progressive disclosure | PASS. Waitlist step 2 is hidden until the email; station drill-down; run log scrubber. |

Failures: single focus (map), chunking, one thing at a time, working memory. Total: 4 of 8 failed (counting chunking and visual hierarchy-in-boards as one each would make 5; I count the strict 4).

## 4. Emotional journey (peak-end)
- **Open (0–5 s): confident, slightly cold.** The big headline is clear and the CTA is above the fold. Tone: capable, plain.
- **Early middle: curiosity peak.** The metro map after about 10 s: stations turning, agents arriving. This is the best moment on the page and it sits about 700 px down, half-covered by the next panel.
- **Mid: fatigue valley.** Fleet board, run log, Slack, gates, repo files. Dense mono text, cropped tables. The reader has to work.
- **Trust bump: compare table.** "If you need an agent this week, use one of them… they ship today and we don't yet." The disarming honesty is the emotional high of the page. Citations make it credible.
- **End: warm but soft.** Founder note, then a final CTA band in ember. The end is human and honest, but there is no proof object and no sense of momentum (no count, no next step beyond "join").
- Peak-end read: the peak (map + compare honesty) is strong; the end is decent but plain. The valley in the middle is the cost.

## 5. Strengths
1. **The transit-map graph.** A genuinely ownable visual that shows the product's mechanism, with a legend, a clock, drill-down and honest labelling. No competitor has this.
2. **Candid copy and honest compare.** "They ship today and we don't yet", sourced footnotes, "checked on 16 Dec 2026". This builds trust in a no-customer, no-logo situation.
3. **Waitlist form craft.** Single email field first, optional details only after, inline error visible on both empty and invalid input, focus ring visible, mobile button full width.

## 6. Priority issues
### P1 — The best asset is hidden; hero board is the weaker one
- **What:** The metro map (the signature) starts at about y=715 on desktop and is cropped by the fold. The hero shows a small dark mini-board with 11 px mono text.
- **Why:** The first 5 seconds decide whether a skeptic believes this is different. Today it looks like a standard dark-widget hero. Peak-end suffers because the peak is below the fold.
- **Fix:** Make the hero visual the metro map itself, light-ground, large (about 620 px wide), with labels at 14 px or more and a single "Simulated" tag. Drop the dark mini-board from the hero (it duplicates #fleet). Move the prompt box under the map as the caption.

### P1 — Mobile: horizontal overflow, sticky header overlap, clipped tables
- **What:** `scrollWidth` is 401 px at a 390 px viewport (11 px sideways scroll). In the mobile map, the "Dashboard" label is clipped at the right edge. The fleet board's Ckpt/Retries columns are off-screen and the "Fleet" title collides with its stat line ("1 working · 0 waiting…"). In the mobile run log, code lines are cut off. In the shots, a second "Linesmith / Join the waitlist" bar sits across Slack and fleet content (sticky header over content; it should be the only header).
- **Why:** Casey (one-handed phone) sees clipped data and a page that wobbles sideways. The page is 17,296 px tall, about 20 screens.
- **Fix:** `html,body{overflow-x:clip}` and find the 401 px offender; give the fleet table `overflow-x:auto` with a visible fade, or on mobile show 3 columns (Agent, Task, State) and fold Time/Ckpt/Retries into a sub-line; stack the board title and stats; wrap long code lines with `white-space:pre-wrap`; shorten the mobile map labels; confirm only one sticky header exists.

### P2 — Page is too long, sections are equally weighted
- **What:** About 11 sections with full artefacts each. Fleet, run log, Slack thread and gates all explain "what happens after you ask", in similar dark/light boards.
- **Why:** Cognitive load rises, peak is diluted, and a Jordan-type visitor leaves before the compare table (the trust peak).
- **Fix:** Merge fleet + run log into one section with a toggle; cut mobile length by collapsing the run log and files tree behind "Show the log" disclosures; move the compare table up to right after the map. Target mobile under 10,000 px.

### P2 — Form error states are one message, no field linkage
- **What:** Empty submit and "abc" both show "That email doesn't look right. Check for a typo?". The input is focused but not marked invalid (`aria-invalid`, `aria-describedby` are not set; no red border).
- **Why:** Empty input is not a typo. Screen-reader users hear the alert but the field is not associated; sighted users get colour-only text.
- **Fix:** Empty: "Enter your work email so we can tell you when your wave opens." Invalid: "That email is missing an @ or domain, like name@company.com." Set `aria-invalid="true"` and `aria-describedby="f-err"`, add a 2 px stop-red border plus an icon.

### P3 — Competing motion and duplicated boards
- **What:** Hero board and main demo animate at once; they show different agent names (a1–a6 vs ag-1–ag-6) and clocks.
- **Why:** Violates one-thing-at-a-time and working memory; undercuts "show the mechanism" if two mechanisms disagree.
- **Fix:** Use one agent naming scheme and one scenario across all boards; pause off-screen demos (IntersectionObserver) and respect `prefers-reduced-motion`.

## 7. Persona red flags
- **Jordan (first-timer):** "Ckpt", "Retries", "ADR", "agentlint", "vibe coding" and gate jargon go unexplained. The "Simulated demo" label is great, but nothing says what to look at first. There is no FAQ. Pricing says "Numbers go public before the first beta wave", which is honest but gives no anchor and no price range, so the reader may feel nothing is decidable. Step-2 form asks for role and size; a first-timer may not know what "active project" means.
- **Riley (stress tester):** Empty and "abc" both give the same message, so a wrong error reads as a bug. The page has no error state for network failure that I could test without posting. Rapidly clicking the scenario chips and 1x speed during the demo is likely fine, but demos run in the background with no off-screen pause. Resizing below 400 px produces sideways scroll (401 px).
- **Casey (mobile, one-handed):** The primary button is full-width and thumb-reachable (good). But 17k px of scroll, a sticky bar overlapping the content, clipped fleet-table columns, a small 1x/pause control (approx. 30 px) at the top of a long map, and the station labels (about 11–12 px) are hard to hit. The pricing CTA "Get a pilot slot" is a second, different CTA to the waitlist, which splits the decision.

## 8. Minor observations
- The hero's "Waitlist just opened. Be the first team on it." line is honest. But the green dot reads as "live" status without a number.
- Nav "Gates" and "Demo" labels are internal vocabulary; "How it works" would help a first-timer.
- Compare table: Linesmith column highlight in ember is good, but the "Available: Waitlist. Pilots Q1 2027" cell is the key honest fact and has the same weight as the others.
- Placeholder text colour in the email field is light; contrast is borderline (about 3.5:1). Placeholders must not be the label (the label is `sr`-only, which is fine).
- Pricing tiers have no prices (by design), so the section is mostly reassurance; consider turning "Pilot" into the single visible CTA.
- Body copy at 18 px with 1.55 line-height reads well; mono labels at 11–12.5 px are small on dark boards.

## 9. Three provocative questions
1. If the metro map is the only thing a competitor cannot copy, why is it the second thing the visitor sees and the dark mini-board the first?
2. Do you want a visitor to leave convinced, or to leave impressed that you were honest? The compare table makes the second easy and the first hard: what is the one proof that Linesmith actually ships to production?
3. If you cut every section except the hero, the map, the compare table and the form, what would a skeptic lose, and is that loss worth 6,000 pixels?

## Screenshots
Saved under /opt/data/personas/alex-morgan/code/factory-saas/shots/ as before-{desktop,mobile}-{first,full,map,fleet,slack,compare,pricing}.png (14 files). Form-error captures: /opt/data/profiles/alex/cache/scratch/critA/err-empty.png and err-abc.png.
