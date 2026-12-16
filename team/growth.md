# Growth / conversion: Linesmith v2

## Funnel
1. Land (direct, X/LinkedIn share, referral link ?ref=CODE, /log RSS).
2. Engage: demo autoplays when the map scrolls into view (once); picking an idea or typing one is the activation event.
3. Step 1: email only (low friction). Step 2: company, team size, role, "what would you throw in first?" (optional). Submit.
4. Done state: queue position (real), referral link, share to X / LinkedIn, copy.
5. Re-visit: localStorage remembers the signup and refreshes position via /api/status.

## Referral mechanics (kept from v1, backend unchanged)
- Each signup through your link moves you up 5 places (REF_BONUS=5 in worker).
- Ladder of 3 invites shown; message: pilots go to teams, so invite the people who'd approve gates with you.
- Self-referral blocked server-side; honeypot + 6/hour/IP rate limit.

## Social proof without fakes
- Real counter only ("N teams on the waitlist"; under 1 it says "be the first team").
- No logos, no testimonials, no invented metrics. Proof = the mechanism (demo), sources in the comparison, the open blueprint + agentlint repos, and a dated build log.
- Candour line in comparison: "they ship today, we don't yet" (pattern from Cruise/Tembo in COMPETITORS.md).

## Share texts
- Done-state X: "Joined the Linesmith waitlist: production-grade vibe coding. Ideas in from Slack, a fleet of agents on a live plan, gates before prod. Skip the line with my link:" + link
- LinkedIn: share-offsite with the referral URL (OG card carries the message).
- Founder launch post (X, <=280 incl. 23-char URL): "We stopped saying 'spec in, PR out'. Nobody wants a PR. Linesmith v2: throw an idea in Slack, watch it become a plan graph, a fleet of agents builds it, gates decide what ships. Simulated demo, real waitlist:" + URL

## Analytics events (Umami, proxied first-party at /u)
waitlist_step1, waitlist_step2, waitlist_submit, waitlist_joined{size,role,ref}, ref_landing, ref_copy, share_x, share_linkedin, demo_autoplay, demo_pick{idea}, demo_custom, demo_complete{idea}, station_open, fleet_row, workflow_scrub, cta_click{where}, faq_open{q}, compare_source.

## Experiments for later (not now)
- Headline A vs C (needs traffic; keep A).
- Step-2 field order; whether asking "what would you throw in first" lifts pilot qualification.
