# Linesmith v2 design review (Persuade mode)

Based on v2 desktop/mobile screenshots + styles.css/index.html. Transit-map concept is distinctive and the strongest asset. No gradient slop. Problems are mostly execution.

## Top 10

**1. P0: Mobile comparison table clips content; no scroll cue** 
Where: `#compare` table on <=520px. Second column ("Cursor cloud agents") is cut at the right edge and the other competitor columns are invisible, so the key claim of the section is unreadable.
Fix: wrap in `.table-scroll{overflow-x:auto;scroll-snap-type:x mandatory}`, `table{min-width:640px}`, sticky first column (`th:first-child{position:sticky;left:0;background:var(--paper)}`) plus a right-edge fade (`mask-image:linear-gradient(90deg,#000 85%,transparent)`). Better: on mobile render as stacked cards, one per competitor, with Linesmith first.

**2. P0: Hero is text-only above the fold; graph starts at ~630px, cut off (desktop and mobile)**
Where: `.hero` to the demo shell. The "Simulated demo" is the product proof but only its top edge shows. Right side of the hero is empty (lead is fixing).
Fix: put the mini fleet panel at right (`.hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:48px}`) and cap the h1 at `clamp(44px,6vw,80px)` so it fits in the left column. Aim for the graph's first line to be visible at 900px height: reduce hero top padding and `.lede` margin to 20px. On mobile, trim the lede to 2 lines.

**3. P0: Station labels collide in the desktop graph**
Where: map SVG. "Codes & links" label is overlapped by the a1 badge; "Rewards" is clipped by the line; the dashed dependency lines cross "Fraud rules", "a4" and "Flag + rollout". Labels are ~11px with grey on white.
Fix: offset line titles with `paint-order:stroke;stroke:#fff;stroke-width:4px` on SVG `text`; move agent badges to the right of the node (`dx=14`) instead of above; route dependency edges as orthogonal paths with opacity .35, shown only on hover/selected station; raise station label size to 13px, `fill:var(--ink)`.

**4. P1: Mobile graph is tall (~1300px) and the "idea" input is truncated**
Where: `.map` mobile, `@media (max-width:560px)`. The prompt shows "build a referral p" with a Plan it button crowding it. Vertical map labels are 12px grey, and "Dashboard" is clipped at the right edge. The simulated-demo bar wraps awkwardly (controls on their own line).
Fix: the prompt becomes a 2-row block (`.prompt{flex-wrap:wrap}` textarea full width, button full width below). Add right padding (`padding-right:24px`) to the SVG viewBox or shorten the label to "Dash". Put chips in one horizontal scroller (`overflow-x:auto;flex-wrap:nowrap`). Pin the legend into a collapsible `<details>`.

**5. P1: Page is far too long on mobile (~32,500px)**
Where: whole page; 12 sections. Fleet, Slack, gates, context, integrations, compare, pricing, trust, FAQ, founder each get full stacks.
Fix: cut or collapse. Merge `#integrations` into a single logo row; make `#context` file-tree a `<details>`; limit FAQ to 5 open-on-tap items; move founder note below the final CTA as a 2-line quote. Target <=18,000px on mobile.

**6. P1: Tiny/low-contrast mono text everywhere**
Where: `.stats`, `.map-bar`, fleet table headers ("On it", "Ckpt", "Retry"), legend. 3 declarations at 9-12px; `--ink-3 #5d656e` on `--ground` is ~5.6:1 (OK) but fleet `.board` dim text (#9aa3ad on #0e1116 at 11-12px) reads weak.
Fix: floor all functional text at 13px (`--fs-min:13px`), board-dim to `#b4bcc5`, headers uppercase with `letter-spacing:.06em` at 12px minimum. Rename "On it" to "Time" so it stops wrapping onto two lines.

**7. P1: Fleet table wraps task names; looks unfinished**
Where: `.board td` on the fleet section (desktop and mobile). "Apply / credit", "Fraud / rules", "Invite / email" break onto two lines, with the colour chip inline, so row heights are uneven.
Fix: `.board td.task{white-space:nowrap}` with `min-width:150px`; table `table-layout:fixed`; drop the Retry column on <=600px (`.hide-s` already exists, apply it). Put the line colour dot in its own `td` (10px wide) so alignment holds.

**8. P1: Hero CTA is weak: one email field, no secondary path**
Where: `.wl .row`, `.btn`. The same "Join the waitlist" text appears in the nav, hero and final CTA; no "see how it works" link. Mobile input looks squashed at the same height as the placeholder line, with an oversized black button below it.
Fix: add `.btn.ghost` "Watch the 40s demo" (anchors to `#demo`) beside the submit; set mobile input `height:52px;font-size:16px` (prevents iOS zoom) and button `height:52px` rather than the larger stacked pair; vary copy ("Get early access" in the nav).

**9. P2: Section rhythm is monotonous**
Where: sections 2 to 10 all use `h2` left + paragraph right + card below, on the same `--ground` background. Only the dark fleet and the orange final CTA break the pattern.
Fix: alternate backgrounds (`.gates{background:var(--paper)}`; `.pricing{background:var(--board);color:var(--board-ink)}`), vary the h2 scale (use 56px for 2 key sections, 36px for the others), and use thick colored line rules (the metro stripe, 6px `--harbor`/`--moss`) as section dividers so the metaphor carries through the page.

**10. P2: Sticky nav overlaps content, and the mobile nav loses its links**
Where: `.nav`; `@media (max-width:860px){.nav ul{display:none}}`. Mobile users get no way to reach Compare/Pricing. The translucent bar (.92 alpha) lets text show through during scroll (seen in the mobile compare shot).
Fix: add a menu button opening a full-width sheet (`<details class="menu">`), set nav background to solid `var(--ground)`, and add `scroll-margin-top` to section headings.

## Quick wins
- Add `aria-label`s on station nodes and a text list alternative for the map.
- `prefers-reduced-motion`: confirm the demo autoplay is paused.
- Add focus-visible styling to chips and the speed button (currently subtle).
