# Critique B — deterministic detector + browser evidence
Target: web/ (live https://linesmith.alexmorgan.workers.dev), run 2026-12-16. Raw: /opt/data/profiles/alex/cache/scratch/d1.json (3 files), d2.json (`detect web`), critB/res.json, res2.json, screenshots critB/*.png.

## 1. CLI detector (`impeccable detect --json`)
Exit 2 (findings) on both runs. **Line numbers are 0 for all HTML findings** (detector renders the DOM; it gives element/snippet, not file:line). Only styles.css/app.js findings carry real lines.

### Per-file run (index.html, log/index.html, 404.html): 41 findings
| rule | sev | file | n |
|---|---|---|---|
| low-contrast | warning | index.html | 3 |
| low-contrast | advisory | index.html | 5 |
| cramped-padding | warning | index.html | 6 |
| aphoristic-cadence | warning | index.html | 1 |
| pulsing-dot | warning | index.html, log/index.html, 404.html | 1 each (3) |
| design-system-color | advisory | index.html | 16 |
| design-system-radius | advisory | index.html 6, log/index.html 1 | 7 |

Details:
- low-contrast warnings: white on ember #e4500f = **3.9:1** (x2), #fdf1ec on #e4500f = **3.5:1** (the ember CTA / thead `.cmp thead .us`, styles.css:378 uses `--ember` + #fff).
- low-contrast advisories: white on green #138a4b = **4.4:1** (x4); idea-input placeholder #6b737c on #f5f6f4 = **4.4:1**.
- cramped-padding: `.tablebox` (all sides), `.tier` x3 (right edge), `.qs` (top), `section.final` (all sides).
- pulsing-dot: `.hf-live i` 8x8px, infinite `hfp` animation (on all 3 pages; shared component).
- aphoristic-cadence: 3 aphoristic constructions, e.g. "Reserve my spot / One email when your wave opens. No newsletter."
- design-system-color (16, index.html): rgb(47,191,113), #f3c64d, #5a4a17, #6aa8ff, #fff3c8, #ecd27a, #ffe7ad, #2a313a, #fff8e3, #e7cf8f, #fff8e6, #eef8f2, #fff4ee, #e6f0fc, #5a2c94, #f1eafb — outside DESIGN.md palette.
- design-system-radius: 10px, 2px, 9px, 4px, 7px, 16px (index); 4px on `code` (log).

### `detect web`: 160 findings
Same 41 plus 119 source-level, with real lines: design-system-font-size 55 (styles.css, e.g. :42 15px, :56 20px, :59 15px, :65 clamp(44px,7.2vw,96px) endpoint 96px, :80/:83 14px), design-system-color 44 (styles.css) + 2 (app.js:431 #ffe7ad, app.js:591 #9aa3ad), design-system-radius 18 (styles.css, e.g. :25 4px).
Net: **zero** hard structural antipatterns (no gradient text, glass, side-stripe, etc.); the findings are contrast, cramped padding, 1 motion, 1 copy, and DESIGN.md token drift.

## 2. Overlay injection
- First attempt FAILED. Exact reason: Chrome Local Network Access / private-network block: `Access to script at 'http://localhost:8400/detect.js' from origin 'https://linesmith.alexmorgan.workers.dev' has been blocked by CORS policy: Permission was denied for this request to access the loopback address space.` (Not CSP — the live site sends no CSP header; not classic mixed content.) Live-server was on port 8400.
- Fallback: relaunched with `--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests,PrivateNetworkAccessSendPreflights`; script then loaded (19 desktop / 25 mobile `[class*=impeccable]` elements injected). **No console messages containing "impeccable"** were emitted at either viewport; the screenshots (critB/overlay2-desktop.png, overlay2-mobile.png) show no visible outline markers at top of page (only a small banner strip at top). So overlay gave no extra findings beyond the CLI. Failed-attempt shots: overlay-desktop.png / overlay-mobile.png. Server stopped with `--keep-inject`.

## 3. Browser measurements (live, headless chromium)
| | desktop 1440x900 | mobile 390x844 |
|---|---|---|
| page height | 11078px | 17196px |
| scrollWidth/innerWidth | 1440/1440 | 390/390 (no page-level h-scroll) |
| FCP | 436ms | 484ms |
| LCP | not reported (no LCP entry in headless) | same |
| DCL/load | 7735/7744ms | 7373/7380ms (**suspicious**: likely the blocked analytics request/sandbox network; FCP is fast; unverified) |
| nav doc transfer | 36.7KB | 36.7KB |

Transferred bytes (resources): woff2 via link 39.7KB + via css 22.3KB (**62KB fonts**), css 10.8KB, js 19.0KB, svg 0.5KB, fetch 0.3KB. Total ≈ 36.7 + 92.7 ≈ 129KB. Light.

Console/page errors (both viewports, identical): `https://analytics.pomegra.io/script.js` requestfailed / `net::ERR_CONNECTION_REFUSED` (analytics script unreachable from this sandbox; may not reproduce for real users). No pageerrors, no JS exceptions.

Horizontal overflow: only inside `.tablebox` (overflow-x:auto) — `table.cmp` min-width 880px → right edge 901px at mobile; this is an intentional scroller (styles.css:370-371), plus 2 `span.c` at right=398/472 (hf-graph/code strip, 8-82px past the viewport; check whether that container clips/scrolls — not verified). Sticky first column `.cmp tbody th` is set.

Text < 12px (both viewports): `span.hf-tag` 11px "simulated"; `.hf-tag.illo` 11px "illustration"; SVG text 11.5px "4 previews"; SVG text 11px "a1"; `small` 11px "Claude Code"; footnote `a` 11px (sup numbers; `.cmp sup` 11px styles.css:379).

Tap targets <44px — desktop 49 / mobile 54 flagged. Mobile list:
- 40px high: "Join the waitlist" (142x40), "Plan it" (77x40), SVG graph nodes `g` x11 (68–98 x 40).
- 36px: `button.pick` x3 (Referral program 141, Usage alerts 111, SAML SSO 98).
- 34x34: Play, Replay, "Replay this run"; 40x30 speed "1×"; 77x30 "Approve"; 129x31 brand link; range input `#v-range` 220x16.
- Idea input 119x38 on mobile (heading to a narrow box — only 119px wide!). 
- Footnote ref links `sup a` 7x14 (x13, worst).
- Source/citation links 17px high (7 on desktop; Codex/Cursor ones wrap to 39 on mobile), footer links 22–23px (Log, RSS, Demo, Blueprint, agentlint, X 8x22, GitHub). Desktop nav links 19px high (Demo, Gates, Compare, Pricing, Log).

Contrast (measured worst per class; all pass AA): .sub 9.38 (18px) · .fine 5.45 (13.5px, #5d656e on #f5f6f4) · .legend 10.17 · .board th 9.85 · .hf-rows 15.95 · .note: **no elements** · .count 9.38 · .pill 5.95 (#0d6a39 on #e7f5ec) · .cmp td 10.17. Failing contrast is thus confined to colored fills (ember/green buttons, placeholder), as the detector said.

## 4. Likely false positives / low-signal detector findings
- **cramped-padding `.tablebox`, `.tier`, `.qs`, `section.final`**: structural wrappers whose children are intentionally flush (table with its own cell padding 16/18px at styles.css:372; tier grid cells separated by borders; full-bleed final band). Cells carry the padding, so likely false positives. Verify `.tier` right edge visually.
- **design-system-color / radius / font-size (119+23)**: token-drift advisories against DESIGN.md, mostly tints for status pills/simulated-demo chrome (#fff3c8 "simulated" amber, #e6f0fc in-progress blue, #f1eafb purple). Real drift but not user-facing defects; 55 font-size hits indicate the type ramp in DESIGN.md is out of sync with styles.css (15/14/20px are everywhere) — fix the doc or ramp, not 55 sites.
- **pulsing-dot `.hf-live i`**: 8px status dot indicating a live-feel demo; it's meaningful state, not decoration (and the demo is labelled simulated). Check `prefers-reduced-motion` is respected (not measured).
- **aphoristic-cadence**: 3 short constructions in the CTA ("One email… No newsletter.") — stylistic, borderline.
- **low-contrast 4.4:1** (white on #138a4b, placeholder #6b737c): marginal misses by 0.1, advisory-level; trivial fix (darken green to ~#107a42, placeholder to ~#646c75). Which elements use #138a4b was not identified (detector gave no selector).
- **Genuine**: white on ember #e4500f at 3.9:1/3.5:1 (text size matters: passes only if large ≥24px/18.66px bold; check whether it is on 15px bold `.cmp thead .us` — it is, styles.css:378, so a real failure).
- Not detector-visible but real: small tap targets (footnote refs 7x14, nav 19px, 11px labels) and the 11px text.
