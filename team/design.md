# UI/UX: Linesmith v2 design direction

Process: impeccable (mode = Persuade, redesign: old warm-paper + orange world is replaced; product truth, waitlist, /log, RSS kept). Launcher unavailable, so the direction was derived manually from new-work.md and craft-floor.md. References looked at for craft level (popular-web-designs): Linear (density, restraint), Vercel (type discipline), Stripe (diagram-as-hero). We take their craft level, not their look.

## Direction contract
- THESIS: the plan is a transit map. An idea becomes lines (features) with stations (tasks), interchanges (dependencies) and one trunk through signal gates to a terminus called Production. Agents are the trains. The category default we refuse: dark gradient + glowing agent cards, or a chat box hero.
- OWN-WORLD: cool signage white ground (#F5F6F4), ink #0E1116, a full transit palette with named roles (line colours: Ember #E4500F = the Linesmith line/brand, Harbor #0B63CE, Moss #138A4B, Plum #7A3FC1, Amber #E8A300), hairline rules #D9DDD8. Type: Overpass (Highway Gothic lineage, signage DNA) for everything, heavy 800-900 for display; Overpass Mono only for data, logs, code and measurements. Stations = white circles with ink stroke; done = filled line colour; running = pulsing ring; gate = diamond; terminus = rounded square (from the logo).
- STORY: visitor reads the promise, sees an idea split into a map, watches trains move and stations fill, hits a gate that waits for a human, sees Production check green. Believes: it's planned, parallel, and gated. Does: joins the waitlist.
- FIRST VIEWPORT: H1 left-aligned at ~88px desktop over two lines, lede 20px max 60ch, waitlist row (email + button) right under it, counter line. Map panel begins inside the first viewport (desktop 1440x900 shows the idea bar and top of the map).
- FORM: transit diagram / wayfinding signage system. seed: none (unavailable).
- FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Type scale (Overpass)
- Display: clamp(44px, 6.6vw, 92px) / 0.95, weight 850, tracking -0.035em.
- H2: clamp(32px, 4.2vw, 56px) / 1.0, weight 800, tracking -0.03em.
- H3: 20-22px / 1.2, weight 750.
- Body: 17-18px / 1.55, weight 400; measure 62ch.
- Small/label: 13px weight 650 (no uppercase tracked eyebrows; banned).
- Mono (data only): 12.5-13px Overpass Mono, tabular numerals everywhere numbers change.

## Color tokens
--ground #F5F6F4 · --paper #FFFFFF · --ink #0E1116 · --ink-2 #3B424A (4.5:1+ on ground) · --rule #D9DDD8 · --ember #E4500F · --harbor #0B63CE · --moss #138A4B · --plum #7A3FC1 · --amber #E8A300 (fills only, never text on white) · --ok #138A4B · --hold #B26B00 (text-safe amber) · --stop #C62828.
Dark board (fleet): --board #0E1116 with #E9ECEF text, line colours as status chips. Only the board is dark: it's a departures board, a physical object in the world.

## Motion
- One authored moment: the map run. Lines draw with stroke-dashoffset (ease-out expo), stations fill, trains glide along segments, the trunk lights gate by gate, terminus pulses once.
- Everything else static by default; Slack thread messages reveal once on scroll (the conversation is time-based, so it earns it).
- prefers-reduced-motion: no trains, no drawing; map shows the finished state with a "Run" button that steps instantly.

## Layout per section
1. Hero: text block (max 760px) left; map panel full container width below.
2. Control room: two columns at ≥1080px: Fleet board (dark, departures-board grammar: Agent · Task · State · On it · Ckpt · Retries) and Workflow viewer (white, timeline with tool calls, diffs, tests, decisions; scrubber). Stacked on mobile.
3. Slack thread: narrow column (560px) centered-left with a margin note column on the right explaining each beat (desktop); notes inline on mobile.
4. Gates: the trunk line continues horizontally as five gate signals; each gate has a title + 1-2 lines. Vertical on mobile.
5. Org context: file tree (left) + open ADR file (right) with "cited by" chips.
6. Integrations: one line of wordmarks set in our type, monochrome, separated by station dots. No third-party logo artwork.
7. Comparison: real table, sticky first column on mobile, horizontal scroll inside its own box.
8. Pricing: three columns, no cards-with-icons; hairline columns like a timetable.
9. Trust: two-column list with status pills (in progress / planned / design partners first).
10. FAQ: details/summary.
11. Founder note: photo + letter, measure 62ch.
12. Final CTA: big Ember band (the Linesmith line colour drenches the close).

## Interaction spec: features graph
- Idea bar: 3 picks (Referral program, Usage alerts, SSO for enterprise) + free text input + Run. Free text maps to the nearest scripted plan by keywords; the panel says so.
- Layout: columns = dependency depth, rows = feature lines; diagonal 45° connectors for cross-line dependencies; all lines merge into the trunk: Preview → Checks → Approval → Deploy → Production.
- States: planned (hollow), queued (hollow + small clock), running (ring pulse + train), checkpoint (tick on the ring), retry (stop-red flash, then running), waiting approval (amber diamond), done (filled), shipped (terminus check).
- Click/tap a station → task drawer: subtasks (with ticks), agent, deps, context used, status. Keyboard: stations are buttons in tab order with aria-labels.
- Header strip of the panel: sim clock (T+hh:mm), counts (features · tasks · subtasks · agents), legend; label "Simulated demo: scripted, no models running".
- Mobile (<720px): the map flips to vertical (depth goes down, lines are columns), short labels to the right of stations; the drawer becomes a bottom sheet inside the panel.

## Fleet + workflow viewer
- Fleet rows update from the same clock; state chips coloured by line; row click selects the agent in the viewer.
- Workflow viewer: header (agent, task, model "Claude · your plan"), timeline of steps: context read, plan, tool call (mono), diff hunk (+/− lines), test run (pass/fail counts), decision note, checkpoint, retry, handoff, PR + preview link. Range scrubber replays the steps; "Live" pill when following the sim.

## Mobile behaviour
- 390px: hero H1 44px, form stacks (email full width, button full width), map vertical, fleet board columns collapse to Agent · Task · State, workflow viewer full width, comparison table scrolls in its box with sticky row headers.
