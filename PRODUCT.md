# Product

<!-- impeccable:product-schema 1 -->

> Written by `impeccable init` on 2026-12-16 from BRIEF.md (v2 section), COMPETITORS.md, team/pm.md, team/growth.md and the owner's request. No interview round ran: the owner ordered the full pipeline end to end, so facts below are taken from those documents. Lines marked *(inferred)* are my reading of them, not a confirmed answer.

## Platform

web

## Users

- **Primary: the person with the idea** on a product-led software team of 10 to 200 engineers: head of product, PM, founder/CEO of a 20 to 150 person company. They already pay for AI coding tools and still ship one idea at a time. Job: "when I have a clear product idea, get it broken down and built without writing tickets for a week, so it ships while it still matters."
- **Buyer / co-decider: VP Eng, CTO, engineering manager.** Job: "when agents produce a lot of code, see what is happening across all of it without reading every diff, and keep production safe."
- **Champion: the staff or platform engineer** who will own the gates, risk rules and context repo.
- **Not for:** solo no-code founders with no engineer to own risk rules; regulated orgs that need on-prem on day one.
- Evaluation situation *(inferred)*: a skeptical, technical reader arriving from a share on X/LinkedIn or a referral link, comparing against Factory, Devin, Cursor, Codex, Obvious, Mastra in other tabs.

## Product Purpose

Linesmith is production-grade vibe coding for product teams. You throw an idea in from Slack or Linear (or chat); Linesmith turns it into a live **features graph** (features, tasks, subtasks, dependencies), puts a **fleet of long-running agents** on it in parallel, and ships **outcomes** to production only through the team's gates. Success for a team: ideas reach production in days, reviewers read plans and risky diffs instead of every line, and nothing ships that the team's rules didn't allow.

Stage: pre-launch. Private beta waitlist open (Dec 2026); pilots with 3 to 5 teams from Q1 2027. Founder-engineer: Alex Morgan, building in public.

## Positioning

"Software factory" and "outcomes" alone no longer differentiate (Factory, Devin Bots/Outcomes, Obvious, Mastra Factory all use them; see COMPETITORS.md). What a neighbour could not truthfully copy today:

1. **The plan as a visible object for the person with the idea:** the features graph, not a terminal or a session list.
2. **Production-level by default:** preview per feature, tests written from the plan and locked before code, risk-tiered approval from rules in the repo, flagged deploy, watch window, rollback.
3. **Fewer, smaller, risk-routed reviews** instead of more PRs.
4. **Inspectable org context:** memory, design system, docs, ADRs, incidents as plain files the team owns and edits by PR; every step cites what it used.
5. **Economics:** agents run on the team's Claude or Codex plan or API keys; flat price per active project, no per-token markup.
6. **Exit guarantee:** plans, run logs and context export as plain files.

Hero line in use: "Say it in Slack. See it in production." with "Production-grade vibe coding" opening the lede.

## Operating Context

- Inputs: Slack mention (@linesmith), Linear issues, chat. Jira after beta.
- Code host: GitHub via a GitHub App (no admin scope). GitLab and self-hosted GHE not supported yet.
- Engines: Claude Code and Codex. API keys are the supported path today; use under an existing Claude/Codex plan only where the provider's terms explicitly allow it.
- Deploy: drives the team's own CI/CD (Vercel, Cloudflare, others via webhooks); preview per feature; flags 10/50/100%.
- Repo contract: `.linesmith/setup.yml` (build/test/preview), `.linesmith/risk.yml` (tiers), a `context/` repo.
- Per task defaults (configurable): 4 h budget, 2 retries, then a human is asked; auto-merge off by default.

## Capabilities and Constraints

- Live today: landing page, simulated features-graph demo (scripted, no models), REAL waitlist (Cloudflare Worker + KV: `POST /api/waitlist`, `/api/stats`, `/api/status`, admin export/delete; honeypot, per-IP rate limit, referral codes, +5 places per referral), `/demo`, `/log/` build log + `/log/rss.xml`, open-source blueprint and agentlint.
- Not live: the product itself, Slack/Linear/GitHub integrations (planned for the design-partner beta, Slack/Linear/GitHub first).
- Undecided: exact prices (published before beta wave 1), pilot fee range, definition of "active project".
- Trust status (must stay as statuses): SOC 2 Type I in progress; Type II planned; pen test planned before GA; SSO planned for GA; VPC runners design partners first; no training on customer code.

## Brand Commitments

- Name: Linesmith. Logo: a short line with two stations ending in an ember square (terminus).
- Voice: candid founder-engineer, plain sentences, no hype words, admits what isn't built. Competitors are named fairly, with sources and a "checked on" date.
- Country-neutral: no country, city or local-scene references on the site. No mention of any other company the founder is or was linked to beyond his own open-source projects.
- Every demo/mock is labelled "simulated" or "illustration". The waitlist counter shows only real numbers.

## Evidence on Hand

- Real: the waitlist (live counts via `/api/stats`), the build log entries in `web/log/`, the open repos github.com/alexmorgan-ai/software-factory and github.com/alexmorgan-ai/agentlint, founder photo `web/alex.jpg`, sourced competitor facts in COMPETITORS.md.
- Absent, never fabricate: customers, logos, testimonials, benchmarks, throughput or quality metrics, real run recordings, compliance badges, prices.

## Product Principles

1. Show the mechanism, never a made-up number. With no customers, proof is the visible plan, the gates and the honesty labels.
2. The person with the idea gets the vibe; the engineer gets the control. Every claim should serve one of the two and not cost the other.
3. Production is the product: anything about speed is paired with the gate that makes it safe.
4. Yours, in plain files: rules, context and history live in the customer's repo and leave with them.
5. Say what isn't true yet, before the reader asks.

## Accessibility & Inclusion

WCAG 2.2 AA for the marketing site *(inferred standard)*. Motion-heavy demos must respect `prefers-reduced-motion`; the features graph needs a keyboard path and a text alternative.
