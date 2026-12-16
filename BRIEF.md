# Linesmith: brief

**Tagline:** Specs in. Reviewed pull requests out.
**One line:** A managed software factory: connect a repo and a tracker, and agents turn specs into tested, risk-tiered PRs with provenance, judged by tests they can't edit.
**Stage:** pre-launch, private beta waitlist open (Dec 2026). Founder-engineer: Alex Morgan.
**Live:** https://linesmith.alexmorgan.workers.dev

## Problem
Engineering teams already use AI in the editor. It speeds up typing, not shipping. When agents get whole tickets, what breaks is process, not code: vague specs, agents rewriting the tests that judge them, risky changes reviewed like typo fixes, and no record of how a change was made. So teams cap agents at autocomplete, and the throughput gain never reaches main.

## Positioning
Not another coding agent. A **line**: stations with contracts and gates between them, so agent output is trustworthy by construction. For the eng manager, it's measured throughput. For the staff engineer, it's control: the tests and the risk rules are theirs, in the repo.

| | Copilot in an IDE | Linesmith |
|---|---|---|
| Unit of work | a keystroke, a function | a ticket, end to end |
| Who's judged | the developer, by review | agents, by locked tests from the spec |
| Review | every line, same scrutiny | routed by risk tier |
| Record | none | provenance manifest on every PR |
| Measured as | seats, acceptance rate | lead time, % merged without human edits, escaped defects |

## The line (8 stations)
1. **Spec**: ticket becomes a contract: acceptance criteria, out-of-scope, ambiguity check.
2. **Plan**: repo map, cut into slices that don't touch the same files.
3. **Build**: parallel agents, one isolated git worktree per slice.
4. **Verify**: tests generated from the spec *before* code, run red on main, then locked (path + hash manifest, runner config included). Agents can't edit them; a denied write becomes a question on the ticket.
5. **Review**: risk tier from rules in the repo (tier 1 merge-on-green + spot check, tier 2 code owner, tier 3 two owners + security). Models explain a tier; they never pick it.
6. **Ship**: CI gates, preview env per PR, flags/canary, one-click rollback.
7. **Run**: triage agent links alerts to the change that caused them.
8. **Learn**: every incident becomes a test, lint rule or eval, so the line gets stricter over time.

## Differentiators
- Locked tests written from the spec, not by the agent being judged.
- Risk tiers as code (paths, owners, blast radius), versioned and reviewed.
- Provenance manifest on every PR: spec version, plan, agent runs, models, tokens, test hashes, approvals.
- Factory metrics: lead time, % PRs merged without human edits, escaped defects, cost per merged PR.
- BYO model keys, model routing per station.
- Runs on our runners, or in your cloud/VPC (design partners first).
- Built on the open [software-factory blueprint](https://github.com/alexmorgan-ai/software-factory) and [agentlint](https://github.com/alexmorgan-ai/agentlint).

## ICP
Engineering teams of **10 to 200 developers**, GitHub-hosted, Linear/Jira/GitHub Issues, CI already in place, already paying for AI coding tools and frustrated that the gain stops at the editor. Buyer: eng manager / VP Eng / CTO. Champion: staff or platform engineer.

## Pricing (teaser, not final)
- **Pilot**: one repo, one team, 6 weeks, hands-on onboarding. Fixed fee, credited to the first year.
- **Team**: per active repo per month, plus your own model spend (BYO keys, no markup).
- **Enterprise**: VPC deployment, SSO/SCIM, custom risk policy, audit export. Talk to us.

## Trust (honest status)
- SOC 2 Type I: **in progress**. Type II: **planned** after Type I.
- Code is processed in ephemeral runners; no training on customer code; BYO keys mean model traffic is under the customer's contract.
- VPC / self-hosted runners: **design partners first**.
- SSO (SAML/OIDC): **planned for GA**. Pen test: **planned before GA**.

## Roadmap
- **Now (Dec 2026)**: waitlist, public blueprint, agentlint, scripted demo, build log.
- **Q1 2027**: 3 to 5 design partners on Spec, Plan, Verify, Review with humans reading every plan. Provenance manifest v1.
- **Q2 2027**: Build at parallel scale, Ship gates and previews, factory metrics dashboard, private beta waves.
- **H2 2027**: Run + Learn stations, VPC runners, SOC 2 Type I report, GA.

## FAQ
- **Is this a coding agent?** It runs agents, but the product is the line around them: contracts, locked tests, risk routing, receipts.
- **Which models?** Your keys, any frontier model, routed per station.
- **Does it replace reviewers?** No. It spends reviewer attention where risk is, and gives them a record of how each change was made.
- **What if the spec is bad?** Spec linting stops it at station one and asks questions on the ticket.
- **What does "merged without human edits" mean?** PRs merged with no human commits on the branch. It's the headline metric because it's hard to fake.
- **When can we use it?** Private beta opens in waves from Q1 2027; teams that tell us what they'd automate first get onboarded first.

## Metrics we'll report (only real numbers)
Waitlist teams (public counter, real count), design partners, PRs through the line, % merged without human edits, escaped defects per 100 merged PRs, median lead time.
