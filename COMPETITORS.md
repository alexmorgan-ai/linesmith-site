# Linesmith: competitive landscape (checked 16 Dec 2026)

Scope: who a product lead or eng manager would compare us with when we say "throw ideas in, get outcomes in production". Every claim has a source URL. "not found" = could not verify. Deeper notes on vibe-coding tools and the newest factory startups: `team/research-c.md` (same rules, more products).

## TL;DR: what changed in the last 60 days

- "Software factory" and "outcomes" are now everyone's words. Factory renamed its whole pitch to "software factories" (https://factory.com/news/software-factory), Cognition launched Devin Bots "from tasks to outcomes" on Nov 17 (https://devin.ai/blog/introducing-devin-bots) and Devin Outcomes with KPIs and budgets on Dec 15, which The New Stack headlines as "the age of outcome engineering" (https://thenewstack.io/cognition-devin-outcomes-budgets/). Obvious hit #1 on Product Hunt on Dec 1 as "Build your dream software factory" (https://www.producthunt.com/products/obvious). Mastra Factory shipped "from issue to production" on Nov 18 (https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory). **Consequence:** the word "factory" or "outcomes" alone no longer differentiates. Our wedge has to be visible: the idea graph a product person can read, and production gates an eng lead can trust.
- Slack is table stakes. Cursor made cloud agents multiplayer in Slack/Teams/Linear/GitHub/Jira on Dec 7 (https://cursor.com/changelog); Claude Code in Slack creates cloud sessions from an @mention (https://code.claude.com/docs/en/slack?sa=X); Devin joins threads on @Devin (https://devin.ai/); Linear's own cloud coding agent turns issues into draft PRs with Claude Code or Codex (https://linear.app/docs/coding-sessions).
- Bring-your-own-subscription is spreading: Amp is free when you bring your own compute and model subscriptions/keys (https://ampcode.com/chronicle); Devin plans list "Use your ChatGPT plan" (https://devin.ai/pricing); Factory Free is "bring your own inference" via ChatGPT/Copilot sign-in or keys (https://factory.com/pricing). Cursor Teams charges $0.25 per million tokens even on your own key (https://www.sinatra.dev/blog/cursor-cloud-agents-explained). So "works with your Claude plan" is a real buying reason but not unique; "no per-token markup" is the sharper claim.
- General proactive agents moved into "throw it an idea" territory: OpenAI dots (Sep 29, global Dec 14) bring "complete PRs to review with attached videos" (https://openai.com/index/introducing-dots/); Claude Duet left research preview Dec 10 and "breaks [goals] down into tasks" (https://claude.com/product/claude-duet). They are personal assistants, not team delivery systems with gates.
- Churn is real: Google is winding Jules down on Dec 31, 2026 (https://jules.google/docs/changelog/2026-10-29/); Codegen was absorbed by ClickUp (https://codegen.com/an-update-on-codegen/); Vibe Kanban shut down (https://www.vibekanban.com/blog/shutdown). Buyers will ask "will you exist next year, and can I leave?"
- The pain buyers voice is review, not generation: "It takes 5x longer to review Claude merge requests and I barely understand what I approve" (https://www.hacker-news.news/post/49934037); "I'm tired of reviewing one, two, three thousand line PRs" (https://news.ycombinator.com/item?id=49305558); teams report ADRs in the repo improve agent review (https://news.ycombinator.com/item?id=50076575).

---

## Established players

### 1. Factory (Droids, Missions, Workstreams)
- Link: https://factory.ai/ · latest: Droid 1.0 harness Oct 29, 2026 (https://factory.com/news/frontier-harness); Workstreams, successor to Missions, reported Dec 15, 2026 (https://thenewstack.io/factory-workstreams-coding-agents/).
- Positioning: hero "AI Coding Agents for the Enterprise. Model agnostic. Deployed anywhere." then "Build your software factory" (https://factory.ai/). Factory 2.0 (Jun 15, 2026) defines the factory loop: signals → triage → planned changes → build, test, review, secure, ship, monitor (https://factory.com/news/software-factory).
- Key features: Missions decompose a project into milestones and features, spawn worker sessions, coordinate handoffs through git and validate each milestone; median mission ~2 h, longest 16 days (https://factory.com/news/missions). Droid Computers = persistent cloud or BYO machines (https://factory.com/news/droid-computers). Workstreams: goal-based orchestrator, fleets sharing memory across services (https://thenewstack.io/factory-workstreams-coding-agents/). 30+ models plus Factory Router (https://factory.ai/).
- Pricing: Free (BYO inference), Pro $20, Plus $100, Max $200 per individual; Teams $60/team + $40/seat; Business/Enterprise custom (https://factory.com/pricing). Usage is rolling 5h/7d/30d rate limits with per-model multipliers (https://buildful.ai/knowledge-base/factory-pricing).
- Integrations: GitHub, GitLab, Jira, Linear, Notion, Sentry, PagerDuty, Slack, Teams, Confluence and more (https://factory.ai/).
- Landing strengths: outcome stats in big type ("3x faster" feature delivery, "10,000 person-days of work delivered in 45 days", "15 minutes to deliver a 2-3 day fix") and an NVIDIA quote (https://factory.ai/); a "Workstreams film" with the CTO.
- Weaknesses: developer/enterprise-platform framing (CLI, desktop, SDK) rather than a product person's view; pricing is a rate-limit puzzle with model multipliers (https://buildful.ai/knowledge-base/factory-pricing); Missions require Extra Usage enabled and pause on rate limits (https://docs.factory.com/pricing/individuals).

### 2. Devin (Cognition): Devin Bots + Outcomes
- Link: https://devin.ai/ · latest: Devin Bots Nov 17, 2026 (https://devin.ai/blog/introducing-devin-bots); Devin Outcomes (KPIs + budgets) Dec 15, 2026 (https://thenewstack.io/cognition-devin-outcomes-budgets/); SWE-2.1 model Nov 24 (https://www.cognition.ai/blog/swe-2-1).
- Positioning: "Meet Devin, your team's autonomous software engineer" and "Meet Devin Bots. Build, test, and ship while you sleep." (https://devin.ai/). Bots "own your goals and lead teams of Devins to deliver them" (https://devin.ai/blog/introducing-devin-bots).
- Key features: Bot templates (Software Factory, QA Engineer, Product Engineer, Chief of Staff, Latency Optimizer); tests in its own VMs and records itself; splits big tasks across parallel cloud agents; @Devin in Slack/Teams; Devin Review; automations on alerts and failed CI (https://devin.ai/). Case: one Bot merged 1,134 PRs in 44 days from 183 human messages (https://devin.ai/blog/introducing-devin-bots).
- Pricing: Free; Pro $20; Max $200; Teams $80/month flat for up to 100 members (credits pool); Enterprise custom; "Use your ChatGPT plan" (https://devin.ai/pricing). Jira and Teams integrations are Enterprise-only (https://docs.devin.ai/admin/billing/self-serve).
- Landing strengths: concrete role templates, a live-looking Bot board inside the launch post (sessions Working / In review / Up next / Complete), video, security checklist (VM per session, ZDR, SSO/SCIM) (https://devin.ai/, https://devin.ai/blog/introducing-devin-bots).
- Weaknesses: credit-pool billing that needs admin top-ups and usage tiers (https://docs.devin.ai/admin/billing/self-serve); the product is the agent, not the plan: no product-person view of how an idea decomposes; Bots still need engineers reviewing every PR (https://thenewstack.io/cognition-devin-outcomes-budgets/).

### 3. Cursor Cloud Agents
- Link: https://cursor.com/ · latest: "Multiplayer Agents Everywhere you Work" Dec 7, 2026 (https://cursor.com/changelog); Agent SDK Oct 20; Live Apps Nov 5 (https://cursor.com/changelog).
- Positioning: "Cursor is your coding agent for building ambitious software." (https://cursor.com/).
- Key features: cloud agents in isolated VMs with computer use producing merge-ready PRs with videos/screenshots (https://cursor.com/changelog/02-24-26); /goal long-lived objectives, subscriptions to PRs/Slack threads, subagents on their own machines (https://cursor.com/changelog/08-19-26); @Build in Slack/Teams, team service accounts, per-user auth and billing (https://cursor.com/changelog); Live Apps with security checks before publish (https://cursor.com/changelog).
- Pricing: sold inside "The X Subscription": Plus $8 (no cloud agents), Premium $30, Super $100, Ultra $200; Teams $30/$100/$200 per seat; third-party models at API list price, plus $0.25/M tokens on Teams even with BYOK (https://cursor.com/help/account-and-billing/pricing, https://www.sinatra.dev/blog/cursor-cloud-agents-explained).
- Landing strengths: interactive product UI is the hero (desktop + CLI demo with real-looking diffs and plans); big-name quotes (Patrick Collison, Greg Brockman) (https://cursor.com/).
- Weaknesses: IDE-first mental model; pricing churn (legacy plans, bundle with Grok/X) (https://christopheralarcon.com/blog/cursor-pricing); custom API keys "only work with chat models", so BYOK cloud agents are not documented (https://www.sinatra.dev/blog/cursor-cloud-agents-explained).

### 4. OpenAI Codex (cloud) + dots
- Links: https://learn.chatgpt.com/docs/changelog · https://openai.com/index/introducing-dots/
- Latest: Codex Cloud got a browser and desktop, SSH, OIDC short-lived creds, GitLab and GHE Cloud (Dec 1-2, 2026) (https://community.openai.com/t/icymi-codex-cloud-gets-a-browser-and-desktop/1423525, https://www.techzine.eu/news/devops/146224/openai-lets-codex-cloud-test-applications-independently/); CLI 0.178 on Dec 15 adds `/goal` and Persistent mode (https://learn.chatgpt.com/docs/changelog). dots: launched Sep 29, global on Plus/Pro/Business Dec 14 (https://openai.com/index/introducing-dots/).
- Positioning (dots): "remarkably capable, always-on agents built to handle everything"; for developers: "brings you complete PRs to review with attached videos" (https://openai.com/index/introducing-dots/).
- Pricing: Codex Cloud on ChatGPT Plus, Pro or Business plans (https://community.openai.com/t/icymi-codex-cloud-gets-a-browser-and-desktop/1423525); Pro costs $100-$500/month per NBC (https://www.nbcnews.com/tech/tech-news/openai-launches-dots-ai-agents-safety-questions-rcna600338).
- Weaknesses: single-agent-per-user mental model ("For now, you can only create one Dot") (https://www.theverge.com/ai-artificial-intelligence/1002033/openai-dots-launch-muse-competitor); safety questions at launch (https://www.nbcnews.com/tech/tech-news/openai-launches-dots-ai-agents-safety-questions-rcna600338); no team-level plan/gate view.

### 5. Claude Code (web, Slack) + Claude Duet
- Links: https://code.claude.com/docs/en/slack?sa=X · https://claude.com/product/claude-duet
- Latest: Claude Duet out of research preview Dec 10, 2026 (https://claude.com/changelog/claude-duet-out-of-research-preview); Claude Code in Slack being replaced by "Claude Tag" for Team/Enterprise (https://code.claude.com/docs/en/slack?_rsc=18mgw).
- Features: @Claude in a Slack channel creates a Claude Code cloud session, posts progress, ends with "View Session" / "Create PR" (https://code.claude.com/docs/en/slack?sa=X). Duet "breaks [goals] down into tasks", works in its own cloud VM, can start Claude Code sessions (https://claude.com/product/claude-duet, https://claude.com/resources/articles/claude-duet-waitlist-lifted).
- Pricing: included in Pro, Max, Ultra, Team plans, shared limits (https://claude.com/product/claude-duet).
- Weaknesses: Slack sessions run "under your own Claude account" and Claude "may follow directions from other messages in the context" (https://code.claude.com/docs/en/slack?sa=X); no multi-agent plan graph, preview envs or risk-tiered approvals; Duet not in EEA/UK/Switzerland (https://claude.com/changelog/claude-duet-out-of-research-preview).
- For us: this is the engine many of our buyers already pay for. "Works with your Claude plan" means we orchestrate on top of it rather than compete with it.

### 6. Amp (Sourcegraph spin-out)
- Link: https://ampcode.com/ · latest: Boxes (always-on computers) Dec 3, Spaces "a new, higher-level way to work with many agents and teammates" Nov 6, Linear assignment Oct 19 (https://ampcode.com/chronicle).
- Pricing: "Amp is now free to use when you bring your own compute and model subscriptions/keys" (Sep 13, 2026) (https://ampcode.com/chronicle); model selector shows which subscription is billed (https://ampcode.com/news/bye-bye-dial).
- Landing strengths: candid, opinionated changelog voice ("We said Amp does not have a model selector. Now it has one") and a public work graph (https://ampcode.com/chronicle, https://ampcode.com/).
- Weaknesses: developer-only surface (CLI, threads, orbs); product changes fast (Dial introduced July, removed November) (https://ampcode.com/news/bye-bye-dial).

### 7. GitHub Copilot cloud agent / Agent HQ
- Link: https://github.blog/news-insights/company-news/pick-your-agent-use-claude-and-codex-on-agent-hq · latest: Universe releases Oct 28, 2026, cloud sessions continue across VS Code, mobile, github.com, Slack/Teams DMs (https://github.blog/changelog/2026-10-28-github-copilot-in-vs-code-universe-releases).
- Features: run Copilot, Claude or Codex agents inside GitHub; mission control to assign tasks across repos and steer mid-run (https://github.blog/ai-and-ml/github-copilot/how-to-orchestrate-agents-using-mission-control); one premium request per session (https://github.blog/news-insights/company-news/pick-your-agent-use-claude-and-codex-on-agent-hq).
- Weaknesses: repo/issue-centric; third-party agents still public preview (https://www.aiformortals.co/blog/what-is-github-agent-hq).

### 8. Google Jules: winding down
- Jules winds down Dec 31, 2026; read-only since Nov 11; learnings go into Antigravity (https://jules.google/docs/changelog/2026-10-29/, https://www.theverge.com/tech/1022729/google-is-sunsetting-its-ai-coding-agent-jules). Useful as a durability talking point: we promise export of plans, run logs and memory from day one.

### 9. Linear (native cloud coding agent)
- Linear's cloud coding agent "turns issues into draft pull requests using Claude Code or Codex"; GitHub permissions and review rules still decide what ships (https://linear.app/docs/coding-sessions). Date of launch: not found. Implication: "Linear issue → PR" is now a feature of Linear itself; we must sell what happens above (idea → plan graph) and after (preview, gates, deploy, rollback).

## New factory-style launches (Aug-Dec 2026), short form (details + sources in team/research-c.md)

| Product | Date | One-liner | Price | Note |
|---|---|---|---|---|
| Obvious https://obvious.ai/ | PH #1 Dec 1, 2026 (https://www.producthunt.com/products/obvious) | "Build impossible software"; every change comes with proof and a risk matrix | $199-$499/seat/mo (https://www.obvious.ai/pricing) | $1M liability coverage on "Obvious Seal" code; best-in-class proof stats with denominators |
| Mastra Factory https://factory.mastra.ai/ | Nov 18, 2026 (https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory) | "from issue to production"; open source, Slack-native, previews, observational memory | OSS + free platform tier (https://www.producthunt.com/r/52CAOAGHS62ZQY) | Kanban hero; dogfood triage 6.9 h → 11 min |
| Vercel Board https://vercel.com/blog/introducing-vercel-board | Nov 18, 2026 | experimental coordination primitive for agent fleets | not found | scripted demo labelled "no models ran" |
| Kiro Crew (AWS) https://kiro.dev/ | Aug 4 + Dec 1, 2026 (https://kiro.dev/blog/introducing-kiro-crew/) | "Ship quality software"; agent swarms that run for hours | $20-$200/user + credits (https://kiro.dev/pricing/) | per-task cost shown in hero ("2.07 credits · 1m 42s") |
| Cruise https://trycruise.ai/ | Aug-Nov 2026 (exact: not found) | "Clear the long tail of small tasks" | free, MIT | candour: "No customer logos and no quotes" |
| Conductor https://www.conductor.build/ | Meta deal Nov 4, 2026, then reversed (https://tomrochette.com/agents/orchestration/conductor/index.md) | "Run a team of coding agents in the cloud." | unpublished | BYO subscriptions; ownership uncertainty |
| Sculptor (Imbue) https://imbue.com/product/sculptor/ | v0.50 Nov 16, 2026 (https://github.com/imbue-ai/sculptor/releases) | parallel coding workspace you own | free, MIT | dev-only, local |
| Permit.io Software Factory Security https://www.permit.io/blog/software-factory-security-product-hunt | Dec 2, 2026 | agent identity, deny-by-default, approvals | n/a | shows "factory security" is its own buyer concern |

Vibe-coding context (Lovable, Replit, Bolt, v0): all sell prompt → app; documented production problems include Lovable's 2026 data-exposure incidents (https://lovable.dev/blog/our-response-to-the-april-2026-incident, https://www.privacyaffairs.com/lovable-apps-data-exposure) and Replit's 2025 production-DB deletion (https://arcezia.com/incidents/2025-07-replit-production-database/). That is exactly the fear "production-grade vibe coding" answers.

---

## What their landings do well (patterns)
1. Product UI with real state is the hero (Cursor interactive demo https://cursor.com/; Kiro task rows with "Waiting for your approval" https://kiro.dev/; Mastra kanban; Devin Bot board in the launch post https://devin.ai/blog/introducing-devin-bots).
2. Outcome numbers in display type (Factory "10,000 person-days … in 45 days" https://factory.ai/; Devin "1,134 pull requests merged" https://devin.ai/blog/introducing-devin-bots). We have no customers yet, so we can't use this. We show the mechanism instead and say so.
3. Stats with denominators and scope caveats (Obvious "96% of AutoBuild pull requests that reached a merge-or-close decision were merged" https://obvious.ai/; Cruise "figures speak to small tasks" https://trycruise.ai/).
4. Explicit approval gates as product (Obvious Blueprint → user approval; Cursor in-thread permissions https://cursor.com/changelog).
5. Honest demo labels (Vercel "no models ran", https://vercel.com/blog/introducing-vercel-board).
6. Cost legibility per task (Kiro credits/time per row, https://kiro.dev/).

## Weak spots we can attack (grounded)
- Nobody shows a product person the idea decomposed into features, tasks and dependencies as a live object; Factory/Devin show sessions and boards, not the plan graph (https://factory.com/news/missions describes decomposition but surfaces it in CLI "Mission Control").
- Pricing nobody can forecast: rate-limit windows and multipliers (Factory), credit pools (Devin), API list price plus token rate on BYOK (Cursor) (sources above).
- Review overload is the #1 complaint (HN threads above). Most landings sell more PRs; few sell fewer, smaller, risk-routed reviews.
- Org memory is claimed but not inspectable (research-c gap 6: Mastra "observational memory", Obvious "trains your factory", no one shows what is remembered or who edits it).
- Durability: Jules, Codegen, Vibe Kanban gone within a year (sources above).

## What we steal / what we beat

**Steal**
- Product UI as hero, but make it the *features graph*, which nobody else has (Cursor/Kiro/Mastra pattern).
- Honest "simulated demo" label (Vercel Board).
- Approval gates shown as UI, in Slack threads (Cursor, Obvious).
- Per-task cost and time on every node (Kiro).
- Candour section: what we don't do yet (Cruise, Tembo).

**Beat**
1. Visibility for the person with the idea: the graph, not a terminal. (vs Factory Missions in CLI, Devin sessions list, Codex tasks.)
2. Production-level by default: preview env per feature, verification gates, risk-tiered approval, rollback, all on the page as mechanics. (vs vibe tools' incident record.)
3. Fewer, smaller, risk-routed reviews: humans read plans and tier-3 diffs, not 3,000-line PRs.
4. Bring your Claude/Codex plan, zero per-token markup, flat price per active project. (vs Cursor's $0.25/M on BYOK, Factory multipliers, Devin credit pools.)
5. Inspectable org context: memory, design system, ADRs, incidents as files you can read, edit, export.
6. Exit guarantee: plans, run logs and memory exportable as plain files (lesson from Jules/Codegen).

## Feature matrix (Linesmith = planned for design-partner beta; competitors = as documented)

| | Linesmith | Factory | Devin | Cursor Cloud | Codex Cloud | Claude Code (Slack/web) | Obvious |
|---|---|---|---|---|---|---|---|
| Idea → feature/task graph visible to non-engineers | **core** | Missions plan in CLI/app (https://factory.com/news/missions) | Bot board (https://devin.ai/blog/introducing-devin-bots) | plans in IDE (https://cursor.com/) | no (not found) | Duet task breakdown (https://claude.com/product/claude-duet) | Blueprint (https://obvious.ai/) |
| Parallel long-running agents | yes | yes, days (https://factory.com/news/missions) | yes (https://devin.ai/) | yes (https://cursor.com/changelog/08-19-26) | yes (https://learn.chatgpt.com/docs/changelog) | per-session | yes (https://obvious.ai/) |
| Slack: start + approve in thread | yes | Slack integration (https://factory.ai/) | yes (https://devin.ai/) | yes, multiplayer (https://cursor.com/changelog) | via dots in Slack (https://openai.com/index/introducing-dots/) | yes (https://code.claude.com/docs/en/slack?sa=X) | start from Slack (https://obvious.ai/) |
| Linear in / status out | yes | yes (https://factory.ai/) | Pro+ (https://docs.devin.ai/admin/billing/self-serve) | yes (https://cursor.com/changelog) | not found | via Linear agent (https://linear.app/docs/coding-sessions) | ticket intake (https://obvious.ai/) |
| Preview env per change | yes | not found | VM + recordings (https://devin.ai/) | live preview/artifacts (https://cursor.com/changelog/02-24-26) | live preview (https://community.openai.com/t/icymi-codex-cloud-gets-a-browser-and-desktop/1423525) | no (not found) | evidence + recordings (https://obvious.ai/) |
| Risk-tiered human approval as code | **core** | approvals for risky ops (https://factory.com/news/factory-desktop) | review + budgets (https://thenewstack.io/cognition-devin-outcomes-budgets/) | in-thread permissions (https://cursor.com/changelog) | not found | no (not found) | risk matrix (https://www.producthunt.com/products/obvious) |
| Deploy + rollback in the loop | yes (your CI/CD) | ship + monitor in vision (https://factory.com/news/software-factory) | not found | Live Apps publish (https://cursor.com/changelog) | no | no | Ship step (https://obvious.ai/) |
| Inspectable org context (ADRs, design system, incidents) | **core** | shared memory (https://thenewstack.io/factory-workstreams-coding-agents/) | wiki + memory (https://devin.ai/) | skills/rules | AGENTS.md | memory/skills (https://claude.com/product/claude-duet) | self-improving loop |
| Use your Claude/ChatGPT subscription | yes (Claude, Codex) | Free tier BYO inference (https://factory.com/pricing) | ChatGPT plan (https://devin.ai/pricing) | no; BYOK chat only (https://www.sinatra.dev/blog/cursor-cloud-agents-explained) | is the plan | is the plan | no (not found) |
| Per-token markup | none | rate limits + multipliers | credits at API price | +$0.25/M on Teams | plan limits | plan limits | overage at API rates (https://help.obvious.ai/billing/plans-and-pricing) |
| Price entry for a team | Pilot fixed fee (TBD) | $60 + $40/seat (https://factory.com/pricing) | $80/mo flat (https://devin.ai/pricing) | $30+/seat | ChatGPT Business | Claude Team | $199/seat (https://www.obvious.ai/pricing) |
| Shipping today | **no, waitlist** | yes | yes | yes | yes | yes | yes |

Honesty note for the page: every competitor above ships today and we don't. The comparison section must say "planned" for us and link sources for them.
