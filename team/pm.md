# PM: Linesmith v2 positioning and page plan

Inputs: COMPETITORS.md, BRIEF.md (v1), the boss's new positioning ("production-level vibe coding").

## ICP
- Company: product-led software teams, 10-200 engineers, on GitHub, using Slack and Linear (Jira later), CI in place, already paying for Claude/ChatGPT/Cursor seats.
- Buyer: head of product, founder/CEO of a 20-150 person company, or VP Eng. Champion: the staff/platform engineer who will own the gates.
- Not for: solo no-code founders with no engineer (we need someone to own risk rules), regulated orgs needing on-prem on day one.

## Jobs to be done
1. "When I have a clear product idea, I want it broken down and built without writing tickets for a week, so the idea ships while it still matters."
2. "When agents produce a lot of code, I want to see what's happening across all of it without reading every diff, so I can trust the pace." (review overload is the loudest complaint: see COMPETITORS.md HN threads)
3. "When something ships, I want it to match how we build (design system, money rules, past incidents) and be reversible, so speed doesn't cost me a 2am incident."
4. "When I evaluate this, I want to use the Claude/Codex plan we already pay for, so finance doesn't get a second token bill."

## Positioning
For product teams who already have AI coding tools but still ship one idea at a time, Linesmith is production-grade vibe coding: you throw ideas in from Slack or Linear, it turns each one into a live graph of features and tasks, runs a fleet of long-running agents on them in parallel, and only ships through your gates. Unlike Cursor, Devin or Codex, which give each engineer a faster agent, Linesmith gives the *team* a visible plan, gates tied to risk, and one place to watch it all reach production.

Market note: "software factory" and "outcomes" are now crowded words (Factory 2.0, Devin Bots/Outcomes, Obvious, Mastra Factory). We keep "factory" as a description, not as the hook. Our hook is the graph you can watch and the gates you can trust.

## Messaging hierarchy
1. Promise: say it where you already talk (Slack/Linear), see it in production.
2. Mechanism (prove it on the page): idea → features graph → agent fleet → gates → production.
3. Trust: production-level (preview, tests before code, risk-tiered approval, rollback, watch), org context, honest pre-launch status.
4. Economics: works with your Claude or Codex plan or keys; we charge for the factory, never per token.
5. Founder credibility: built in public, open blueprint + agentlint.

## Hero options (tested in BRIEF.md)
- A. "Say it in Slack. See it in production." Concrete loop, names the integration, no category jargon. Weakness: Slack-specific (Linear users fine with lede).
- B. "Throw ideas. Ship outcomes." Energetic, but "outcomes" now belongs to Devin ("from tasks to outcomes", "outcome engineering", Dec 2026). Would read as a follower.
- C. "Production-grade vibe coding." Names the category we want to own; but "vibe coding" scares the eng buyer when it's the whole headline.
- Pick: A as H1; C as the first words of the lede and the <title>. Both concepts land in 5 seconds.

## Page outline (order)
1. Hero: H1, lede, waitlist (email first, details second), live counter (real only). Directly under: the features-graph demo (simulated, labelled), idea picker + free text.
2. Fleet board + workflow viewer, synced to the same simulation (what's running, for how long, checkpoints, retries; one agent's run in detail with replay).
3. Slack thread: the same story told where the buyer lives (plan → approvals → shipped).
4. Production-level: the five gates between "done" and "live".
5. Org context: memory, design system, docs, ADRs, incidents as files agents cite.
6. Integrations strip (Slack, Linear, GitHub, Claude, Codex, Vercel, Cloudflare) + "your plan, no markup".
7. Why not just Cursor/Devin/Codex: honest table with sources, admits they ship today.
8. Pricing teaser: Pilot / Team / Enterprise.
9. Security & trust: statuses, nothing faked.
10. FAQ.
11. Founder note.
12. Final CTA.

## CTA strategy
- One primary action everywhere: "Join the waitlist" (reserve a pilot slot). Secondary: "Watch an idea ship" (scroll to demo).
- Form step 2 asks role/size/"what would you throw in first" (qualifies pilots).
- Repeat CTA after demo, after pricing, and at the end. No modals.

## Pricing teaser
- Pilot: one product area, 6 weeks, hands-on setup of gates and context; fixed fee credited to year one.
- Team: flat price per active project per month; agents run on your Claude or Codex plan or your API keys; no per-token markup, no credits.
- Enterprise: runners in your cloud, SSO/SCIM, audit export, custom risk policy.
- Numbers published before beta wave 1. Don't invent them now.
