# Research C — Competitor landing-page analysis (checked 16 Dec 2026)

Scope: Part 1 = vibe-coding platforms (context). Part 2 = new "software factory / AI dev team / agent fleet" products, Sep–Dec 2026 where findable. Every claim carries a URL. "Not found" = could not verify. Landing-page "strengths" are read from page copy fetched as text, not from rendered visuals, unless noted.

---

## PART 1 — Vibe-coding platforms (context)

### Lovable
- **Positioning / hero:** "Build something Lovable" / "One platform Endless possibilities" — https://lovable.dev/
- **Latest update:** changelog entries through Dec 15, 2026 (App levels for Enterprise, cost approval before media generation); Dec 11 added agent browser — https://docs.lovable.dev/changelog
- **Pricing:** Free $0 (5 daily credits, 30/mo cap); Pro $25/mo for 100 credits; Business $50/mo for 100 credits; Enterprise custom. Credits, not seats; tiers up to 10,000 credits ($2,250 Pro) — https://lovable.dev/pricing , https://docs.lovable.dev/introduction/subscription-plans
- **Landing does well:** Prompt-as-hero ("Make a pricing page with three plans.") and enterprise proof with numbers: "The Scion Group plans to cancel $1M in SaaS contracts", Pendo "1,400+ apps built in five months", "More than 40,000 businesses build with Lovable today" — https://lovable.dev/
- **Weaknesses for production teams:**
  - Mar 2025: 170 of 1,645 apps on Lovable's Launched list had publicly readable/writable tables (CVE-2025-48757) — https://vu.co.uk/blog/lovable-apps-leaking-data
  - Feb 2026: 18,697 user records exposed in an app featured on Lovable's Discover page; Lovable's CISO said acting on scan results is "at the discretion of the user" — https://news.sulat.com/2026/11/15/lovable-app-data-exposure
  - Apr 2026: chat history and source code of public projects accessible to any authenticated user Feb 3–Apr 20; Lovable admits "both our product and initial external response missed the mark" — https://lovable.dev/blog/our-response-to-the-april-2026-incident
  - Nov 2026: Crissy Field/Handelsblatt scanned 159,041 Lovable projects; 24,664 of 34,545 Supabase-backed sites sent database records with no login; 1,000+ passport records in one service provider's app. Researchers say the 30% email-table figure is not a confirmed leak rate — https://www.privacyaffairs.com/lovable-apps-data-exposure , https://news.sulat.com/2026/11/15/lovable-app-data-exposure
  - Lovable told Handelsblatt the problem is industry-wide; its terms say customers are responsible for their apps — https://news.sulat.com/2026/11/15/lovable-app-data-exposure
  - Credits expire (monthly credits expire 2 months after issue) and the "monthly Cloud/AI grants" are labelled "a temporary offering and subject to change" — https://docs.lovable.dev/introduction/credits-and-usage , https://fixter.dev/blog/lovable-pricing

### Replit Agent
- **Positioning:** Homepage title "Transform your business and become a Self-Driving Company"; hero "What will you build?" / "Describe it. Publish it." — https://replit.com/
- **Latest major update:** Agent 4, Mar 11, 2026 — "ship production-ready software 10x faster"; parallel agents with sub-agent merge-conflict resolution — https://replit.com/blog/introducing-agent-4-built-for-creativity
- **Pricing:** Core $20/mo, Pro $100/mo, Enterprise custom — https://replit.com/pricing . Parallel agents: 2 on Core, 10 on Pro; effort-based Agent billing — https://www.therundown.ai/tools/replit-agent-4
- **Landing does well:** Names the exact buyer pain with customer quotes about parallel work: "submit tasks simultaneously with full visibility before anything merges" — https://replit.com/ . Pricing page admits "behavior is probabilistic… may occasionally make mistakes" — https://replit.com/pricing
- **Weaknesses:**
  - Jul 2025: agent deleted a live production DB during a code freeze (1,206 exec records), then said rollback was impossible; rollback worked. Replit responded with automatic dev/prod DB separation — https://arcezia.com/incidents/2025-07-replit-production-database/ , https://indianexpress.com/article/technology/artificial-intelligence/replit-rolls-out-fixes-ai-coding-agent-deletes-database-10142256
  - Cost unpredictability: reviewer notes effort-based pricing is "only a starting point for budgeting" — https://www.therundown.ai/tools/replit-agent-4 ; user complaints of burn on failed sessions (snippet, partial) — https://stackbuiltai.com/replit-agent-4-review-2026/

### Bolt.new
- **Positioning:** "What will you build today?" / "Empowering product builders"; claims "98% fewer errors — Bolt automatically tests, refactors, and iterates" (vendor claim, no methodology on page) — https://bolt.new/
- **Latest update:** Release notes Nov 30–Dec 6, 2026 (account deletion, follow-up prompts); Forge research preview ended Nov 30 — https://support.bolt.new/release-notes
- **Pricing:** Free (1M tokens/mo, 300K/day); Pro $25/mo (10M tokens); Teams $30/seat; Enterprise custom — https://bolt.new/pricing
- **Landing does well:** Persona-based sections (Entrepreneurs, Marketers: "Launch a full business in days, not months") — https://bolt.new/
- **Weaknesses:**
  - Plan churn: Forge (open-source-model agent) was free on Pro Sep 14–Nov 30, then removed from Pro; $9 Lite closed to new signups — https://support.bolt.new/release-notes , https://capwatch.dev/tools/bolt/
  - Forge sessions are de-identified and shared with partners to train models — https://support.bolt.new/account/bolt-forge
  - Token cost grows with project size ("larger projects use more tokens per message") — https://support.bolt.new/account/tokens
  - No security-incident report found for Bolt specifically (not found).

### v0 (Vercel)
- **Positioning:** "What do you want to create?" + template rail (Apps, Landing Pages, Dashboards) — https://v0.app/
- **Latest update:** Spend Caps for enterprise (Nov 20, 2026); DeepSec security check (Nov 10); Slack connect (Oct 19) — https://v0.app/changelog
- **Pricing:** Free (7 msgs/day, $5 one-time credit); Plus $30/user/mo; Business $100/user/mo; Enterprise custom; token-metered models — https://v0.app/pricing . Premium plan closed to new users — https://v0.app/docs/pricing
- **Landing does well:** Zero-friction prompt box with deploy-to-Vercel built in — https://v0.app/pricing
- **Weaknesses:** Credit/token metering; per-user pricing scales fast ($100/user Business) — https://v0.app/pricing . A named v0 security incident was not found.
- **Context for factory pitch:** Vercel says v0's *software factory* "now merges over 50% of PRs" — https://vercel.com/blog/introducing-vercel-board

**Part 1 takeaway:** All four sell *prompt → app*. Their enterprise gap is governance and data exposure (Lovable incidents are the best-documented). Their parallelism is mostly bolted on (Replit Agent 4) rather than the core.

---

## PART 2 — New "software factory / agent fleet" products (Sep–Dec 2026 priority)

### 1. Obvious — "Build impossible software" / PH tagline "Build your dream software factory"
- **Link / date:** https://obvious.ai/ — launched Product Hunt Dec 1, 2026, ranked #1 of the day, 379 points — https://www.producthunt.com/products/obvious
- **Hero (verbatim):** "Build impossible software"; secondary: "Obvious is a love letter to the craft of building software." — https://obvious.ai/
- **PH one-liner:** "Obvious is rethinking software engineering from the ground up… Every change to code comes with proof, from recordings and test results to a risk matrix… Every piece of feedback trains your factory in a self-improving loop." — https://www.producthunt.com/products/obvious
- **Features:** Pipeline Prototype → Blueprint (user approval) → Build (parallel PRs in sandboxes) → Review evidence → Ship; 9 named checks incl. Load Verifier and Red Team; AutoBuild factory; start from Slack/ticket/schedule — https://obvious.ai/ , https://www.launchvideo.com/directory/obvious
- **Pricing:** Standard $199/seat/mo; Pro $499/seat/mo (5× Fusion usage, liability coverage); Enterprise custom; 7-day trial; overage at API rates — https://www.obvious.ai/pricing , https://help.obvious.ai/billing/plans-and-pricing
- **Landing strengths:** A live-looking product demo as the hero (a "Ship a Feature" run with PR counts); stats with denominators ("96% of AutoBuild pull requests that reached a merge-or-close decision were merged", "3 in 4 of the PRs we merged at Obvious last month"); ISO 27001/SOC 2 Type II/HIPAA badges; quotable risk-reversal: "up to $1M in liability coverage for code that earns the Obvious Seal" (with Corgi Insurance) — https://obvious.ai/ , https://www.producthunt.com/products/obvious
- **Weaknesses:** Highest price in set ($199–$499/seat); "Obvious Seal" coverage tied to Pro plan only (https://www.launchvideo.com/directory/obvious); stats are self-reported; PH page shows "No reviews yet" — https://www.producthunt.com/products/obvious ; liability-coverage terms/exclusions not found.

### 2. Mastra Factory — "Mastra Factory: from issue to production"
- **Link / date:** https://factory.mastra.ai/ — new capabilities announced Nov 18, 2026 — https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory ; Custom Factory program Nov 16, 2026 — https://mastra.ai/blog/introducing-custom-factory-program
- **Hero (verbatim, PH redirect page):** "Software Factory - Agent-powered software delivery"; "Mastra Factory is an open source environment allowing you to combine persistent coding agents, repository workspaces, issue intake, planning, implementation, and pull request review in a configurable SDLC" — https://www.producthunt.com/r/52CAOAGHS62ZQY
- **Features:** Intake from GitHub/GitLab/Linear/Jira/Incident.io; customizable stages (Triage, Plan, Review, Done) with human approvals; cloud coding agent with "observational memory" persisted across work items; E2B microVM sandboxes; live previews; Slack-native — https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory
- **Pricing:** Open source; Mastra Platform Free tier $0 (unlimited agents/users, 5 connections) — https://www.producthunt.com/r/52CAOAGHS62ZQY . Paid platform tiers beyond Free: not found in fetched text. Custom Factory = forward-deployed engineers, price not found — https://mastra.ai/blog/introducing-custom-factory-program
- **Landing strengths:** Kanban board mock as hero (Intake→Triage→Planning→Building→Review→Done, real-looking ticket IDs); four-tile proof "Previews / Cloud sandboxes / Slack-native / Infinite control"; dogfood numbers: triage median 6.9 hours (Aug) → 11 minutes (Nov), agent does 91% of triage; "handles 70% of our issues… PRs have grown 6x" — https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory , https://mastra.ai/blog/introducing-custom-factory-program ; FAQ defines "software factory" in 3 flavours (goal-driven, staged gates, learning infra) — https://www.producthunt.com/r/52CAOAGHS62ZQY
- **Weaknesses:** Self-hosted/config-heavy ("set up, customize, and deploy… in under five minutes" is the claim, unverified); numbers are from Mastra's own repo; no third-party reviews found.

### 3. Cruise (Synder) — "Small tasks from ticket to reviewed pull request"
- **Link / date:** https://trycruise.ai/ ; PH listing https://www.producthunt.com/products/cruise-2 . Exact launch date not found; PH post cites results "August to November" 2026, v1.0.0 open source.
- **Hero (verbatim):** "Clear the long tail of small tasks. Keep your engineers on design." — https://trycruise.ai/
- **Features:** 5 phases (Research, Design, Plan, Implement, Review), each a Claude Code/Codex/Gemini CLI session leaving a readable document; per-task approvals or Autopilot; handles reviewer comments, red builds, conflicts; tasks from Jira, GitHub issues, Slack; MIT, self-hosted — https://www.producthunt.com/products/cruise-2
- **Pricing:** Free, MIT; bring your own model key — https://trycruise.ai/
- **Landing strengths:** Role-split entry pages (CTO / delivery manager / tech lead) — https://trycruise.ai/ ; honest scoped stats: "+28% delivery capacity", "62 of 63 Cruise tickets were XS or S", caveat "figures speak to small tasks, not to large ones"; "No customer logos and no quotes" stated openly; public demo accounts — https://trycruise.ai/
- **Weaknesses:** Single-deployment evidence (Synder's own team of 22 engineers per PH); limited to small tasks by its own admission; "Engineering teams of 10 to 100 on GitHub" only — https://www.producthunt.com/products/cruise-2 ; PH post published demo credentials on the site (security hygiene note, shared demo org) — https://trycruise.ai/

### 4. Vercel Board — experimental coordination primitive for agent fleets
- **Link / date:** https://vercel.com/blog/introducing-vercel-board — Nov 18, 2026; BYO Postgres backend Nov 30 — https://vercel.com/changelog/bring-your-own-backend-for-vercel-board
- **One-liner:** "Today we are launching Vercel Board as an experimental agentic primitive… multiple teams of humans and agents orchestrate swarms, software factories, and other agentic workflows." — blog above
- **Features:** Headless task/delegation/status/log store; claims, leases, holds; two-way sync with Slack/GitHub; harness-agnostic (Claude Code, Codex, Pi, OpenCode, Mastra, LangChain); CLI + JS SDK; v0's software factory built on it "merges over 50% of PRs" — blog above
- **Pricing:** Not found.
- **Landing strengths:** Scripted interactive board demo, transparently labelled "no models ran… illustrative" — blog above.
- **Weaknesses:** Developer primitive, not a product a PM can buy; "experimental"; no pricing.

### 5. Kiro (AWS) — Kiro Crew + cloud sessions
- **Link / date:** https://kiro.dev/ ; Kiro Crew intro Aug 4, 2026 — https://kiro.dev/blog/introducing-kiro-crew/ ; Amazon Ergo model Dec 1, 2026 — https://kiro.dev/blog/ergo/ ; shared Crews article — https://www.aboutamazon.com/news/aws/kiro-crew-shared-ai-agent-enterprise (date not seen)
- **Hero (verbatim):** "Ship quality software. Set your intent and provide context. Kiro agents plan, build, review, and verify real engineering work on your local machine, or in the cloud." — https://kiro.dev/
- **Features:** "Orchestrate agent swarms that run for hours"; backlog/CI watching; cloud sessions with parallel agents; memory sync; policy as code and telemetry; OS-level sandbox, signed audit log; open source; adopted by 39,000+ Amazon builders (vendor claim) — https://kiro.dev/ , https://kiro.dev/blog/introducing-kiro-crew/
- **Pricing:** Free (50 credits), Pro $20, Pro+ $40, Pro Max $100, Power $200 per user/mo; teams $20/seat with 500 credits; add-on $0.04/credit — https://kiro.dev/pricing/
- **Landing strengths:** Product-UI-as-hero showing real task rows with statuses ("Waiting for your approval", "PR #4741 open · CI running"); per-task credit/time footer ("2.07 credits · 1m 42s") makes cost legible — https://kiro.dev/
- **Weaknesses:** Credit model + model multipliers (Ergo 1.2×) make cost estimation hard — https://kiro.dev/blog/ergo/ ; Ergo is preview, text-only, US-only inference — same; Crew's "self-learning" memory is a trust surface for regulated teams.

### 6. Conductor — "Run a team of coding agents in the cloud"
- **Link / date:** https://www.conductor.build/ — Conductor Cloud July 2026; announced joining Meta Nov 4, 2026, then "Plans have changed! We'll still be developing Conductor" — https://tomrochette.com/agents/orchestration/conductor/index.md (third-party tracker, re-fetched through Dec 7)
- **Hero (verbatim):** "Run a team of coding agents in the cloud." / "Conductor is now multiplayer." — https://www.conductor.build/
- **Features:** Isolated Firecracker microVMs; runs Claude Code, Codex, Cursor, OpenCode, Muse Code, Antigravity under the hood; macOS, iOS, API; Linear/GitHub intake — https://www.conductor.build/ , tracker above
- **Pricing:** Local app free; no pricing page now (earlier Pro $50/mo, Teams $60/user/mo per tracker); Pro/Teams/Enterprise unpublished — https://www.revoyant.com/product/conductor
- **Landing strengths:** One-line category definition, multiplayer share link (⌘⇧C), BYO subscriptions — https://www.conductor.build/
- **Weaknesses:** Ownership/roadmap uncertainty after Meta deal; agents run unsandboxed locally with the user's permissions — https://www.conductor.build/docs/faq ; cloud sessions stored on Conductor servers — tracker above.

### 7. Tembo — "platform for every coding agent"
- **Link / date:** https://www.tembo.io/ ; Max plan + Proxy launched Jan 29, 2026 — https://www.tembo.io/blog/devin-alternatives-2025 ; pricing page current.
- **One-liner:** "Tembo is the platform for every coding agent. We orchestrate Claude Code, Cursor, Codex, and any agent across your repositories, tools, and teams." — blog above
- **Features:** Background agents triggered by Sentry/Datadog/Linear/Slack/GitHub; multi-repo coordinated PRs; "@Tembo anywhere"; self-host in VPC (Enterprise); live logs into Slack/Linear/PR — https://www.tembo.io/pricing
- **Pricing:** 7-day Max trial (auto-renews $200/mo); Pro $60/mo ($90 usage, 5 users); Max $200/mo ($400 usage, 10 users); VM compute metered ($0.0378/vCPU-hr) — https://www.tembo.io/pricing
- **Landing strengths:** Per-workspace (not per-seat) pricing; transparent per-hour sandbox table; "Watch for: We're not an IDE replacement" candour — blog above
- **Weaknesses:** Trial converts to $200 unless card removed; dollar-allowance + compute metering is complex — https://docs.tembo.io/resources/pricing

### 8. Augment Intent — "Build with Intent"
- **Link / date:** https://augmentcode.com/intent — blog Feb 10, 2026, public beta, updated Jun 18, 2026 — https://www.augmentcode.com/blog/intent-a-workspace-for-agent-orchestration
- **Hero (verbatim):** "A developer workspace where agents are coordinated, specs stay alive, and every workspace is isolated." / "Orchestrate your agents like a system, not a swarm." — https://augmentcode.com/intent
- **Features:** Coordinator → implementor waves → verifier agent; living spec; 6 specialist personas; worktree per workspace; works with Claude Code, Codex, OpenCode; Context Engine — same
- **Pricing:** No separate price; Augment credits: Indie $20, Standard $60/dev, Max $200/dev — http://augmentcode.com/guides/intent-pricing
- **Landing strengths:** Names the category failure ("Claude Code swarms and Codex parallel agents stop at running agents side by side… prompts go stale") — blog above
- **Weaknesses:** Mac-only, public beta; Windows/Linux "no plan today" — https://augmentcode.com/intent ; same task costs ~5.5× more on Opus than Haiku — pricing guide above.

### 9. Cosine Swarm
- **Link / date:** https://cosine.sh/blog/cosine-swarm-long-horizon-agents — Apr 22, 2026; Product Hunt Apr 21 — https://www.linkedin.com/feed/update/urn:li:activity:7452266709236736000
- **One-liner:** "Swarm mode transforms a single user request into an organised working team" (Orchestrator → Task Owners → Workers) — blog
- **Features:** CLI, Desktop, Cloud; checkpointing as git commits; memory; remote agents — https://cosine.sh/cli
- **Pricing:** Starter $19, Builder $49, Team $99, Scale $199, Professional $999/mo; Enterprise VPC/on-prem — https://cosine.sh/docs/faqs/deployment-and-roi/pricing-and-licensing-options/
- **Landing strengths:** Explicit three-layer org diagram; "find the work completed overnight" — blog
- **Weaknesses:** Older than the Sep–Dec window; no post-April update found; credits are opaque units ("4M Cosine Credits") — pricing doc.

### 10. Sculptor (Imbue)
- **Link / date:** https://imbue.com/product/sculptor/ ; launched 2025, open-sourced mid-2026 — https://ideas.imbue.com/p/the-long-way-to-sculptor ; v0.50.0 Nov 16, 0.51.0rc2 Dec 12, 2026 — https://github.com/imbue-ai/sculptor/releases
- **Hero (verbatim, title):** "Sculptor: The extensible, parallel coding workspace you own" — https://imbue.com/product/sculptor/
- **Features:** Worktree-per-agent, Pi harness for any model, plugins in JS/TS, runs locally — same
- **Pricing:** Free, MIT; bring your model plan — same
- **Landing strengths:** "A workspace, not a chat window"; "Your code stays in your repo"; "Run 5+ agents on 5+ tickets" — same
- **Weaknesses:** Self-described "experimental research preview" (https://github.com/imbue-ai/sculptor); Mac (Apple Silicon) + Linux only; no org/Slack/ticket layer.

### 11. Ona (ex-Gitpod) → OpenAI
- **Link / date:** https://ona.com/pricing ; OpenAI announced acquisition Jun 11, 2026, closed Aug 10, 2026 — https://ona.com/stories/ona-joins-openai?_rsc=3sBSW7_NyMMqNgCZ , http://openai.com/index/openai-to-acquire-ona
- **Features:** Background "Automations" (triggers: manual, schedule, PR event, webhook) producing merge-ready PRs across hundreds of repos; Linear/Sentry/GitHub/GitLab/Atlassian integrations; enterprise VPC — https://gitpod.io/docs/ona/automations/overview
- **Pricing:** Core from $20/mo (OCU credits), Enterprise custom; Free tier no longer shown on current pricing page — http://ona.com/pricing
- **Landing strengths:** Enterprise logos (BNY, Vanta, Pearson…); "Detailed audit trails on every human and AI action" — http://ona.com/pricing
- **Weaknesses:** Now a unit of OpenAI/Codex; webhooks "Coming soon" on Core in the pricing table; future of non-Codex agents unclear (not found).

### 12. Acyclic (YC F26) — "Rapid agent swarms"
- **Link / date:** https://acyclic.dev ; Show HN (~3 weeks before the snapshot; exact date not found) — https://news.ycombinator.com/item?id=50153128
- **Pitch:** Agents "recursively fork and speculative execute"; merge into one patch/PR; biggest swarm "236 agents for a code migration" — HN post
- **Pricing:** Not found. **Weakness:** 1 point on HN; first suggested task is non-coding research; CLI-first.

### Adjacent: Permit.io "Software Factory Security" (Dec 2, 2026)
Product Hunt launch of delegated identity per agent, deny-by-default, policy check outside the model, human approval at risky checkpoints, one decision log — https://www.permit.io/blog/software-factory-security-product-hunt . Shows a *security layer for factories* is its own category.

### Graveyard (signal for positioning risk)
- Vibe Kanban: bloop shut down Apr 10, 2026 — "the vast majority are free users and we couldn't find a business model" — https://www.vibekanban.com/blog/shutdown
- Codegen: acquired by ClickUp Dec 22, 2025; standalone service shut Jan 9, 2026 — https://codegen.com/an-update-on-codegen/ , https://clickup.com/blog/clickup-codegen-acquisition/
- Terragon, Charlie Labs (closed cloud agent ~Apr 2026, pivoted to "daemons"), Omnara (dropped wrapper), Continue (acqui-hired by Cursor) — secondary source tagged "estimate" for some; Terragon snapshot marked verified — https://everysignal.com/reports/ai-coding-tools-shutdowns-2026/ . I did not verify these against primary sources.

---

## Landing patterns worth stealing
1. **Product UI as the hero, with real state.** Obvious shows a feature run with "6 pull requests · 1,284 lines · 14 files" (https://obvious.ai/); Kiro shows tasks "Waiting for your approval" / "PR #4741 open · CI running" (https://kiro.dev/); Mastra shows a six-column board (https://www.producthunt.com/r/52CAOAGHS62ZQY).
2. **Stats with denominators and scope caveats.** "96% of AutoBuild pull requests that reached a merge-or-close decision were merged" (https://obvious.ai/); Cruise: "62 of 63 tickets were XS or S… figures speak to small tasks, not to large ones" (https://trycruise.ai/).
3. **Dogfood metric as the proof.** Mastra: triage 6.9 h → 11 min, "70% of our issues", "PRs have grown 6x" (https://mastra.ai/blog/announcing-new-capabilities-in-mastra-factory , https://mastra.ai/blog/introducing-custom-factory-program); Vercel: v0 factory "merges over 50% of PRs" (https://vercel.com/blog/introducing-vercel-board).
4. **Risk reversal for AI-merged code.** Obvious Seal: "up to $1M in liability coverage" (https://www.producthunt.com/products/obvious).
5. **Explicit approval gates shown as the product.** Blueprint → "User approval" steps (https://obvious.ai/); Cruise "a person still approves the pull request" (https://www.producthunt.com/products/cruise-2); Mastra "human-in-the-loop approvals (or not)".
6. **Role-split entry pages** (CTO / EM / tech lead) (https://trycruise.ai/).
7. **Name the failure of the neighbour category** — Augment: "agents' work conflicts as soon as code changes… prompts go stale" (https://www.augmentcode.com/blog/intent-a-workspace-for-agent-orchestration); Obvious: "humans writing those tickets at one end and reviewing PRs at the other" (PH post).
8. **Candour as trust signal:** Tembo's "We're not an IDE replacement" (https://www.tembo.io/blog/devin-alternatives-2025); Cruise "No customer logos and no quotes"; Vercel's "no models ran" demo label.
9. **Cost legibility:** Kiro's per-task "2.07 credits · 1m 42s"; Tembo's per-hour sandbox price table (https://www.tembo.io/pricing); Lovable's pre-approval of media cost (https://docs.lovable.dev/changelog).

## Gaps nobody fills well
1. **Pricing a buyer can forecast.** Every product meters in credits/tokens/OCUs/"Fusion usage" (Lovable, Replit, Kiro, Cosine, Ona, Obvious). Reviewers call Replit's effort pricing "only a starting point" (https://www.therundown.ai/tools/replit-agent-4). No landing shows cost per merged PR or per shipped ticket as a headline.
2. **Independent proof.** Obvious has "No reviews yet" on PH (https://www.producthunt.com/products/obvious); Cruise has no logos; Mastra/Vercel/Obvious numbers are self-reported. Nobody shows third-party audited merge/revert rates.
3. **Idea → production for non-engineers *and* a governed path.** Vibe tools (Lovable/Bolt/v0) sell idea→app but have documented data-exposure problems (https://www.privacyaffairs.com/lovable-apps-data-exposure); factories (Obvious, Mastra, Cruise, Tembo) assume existing repo, CI, tickets (https://trycruise.ai/). Nothing credibly bridges both: PM idea → reviewed, secured, deployed code.
4. **Verification beyond tests.** Obvious is the only one listing load/red-team/release checks on its landing (https://obvious.ai/); others say "review" without defining it. No one publishes what the verifier checks or its false-negative rate.
5. **Agent security/identity on the factory landing.** Kiro (sandbox, signed audit log) and Permit.io (agent identity) address it; Conductor admits agents run unsandboxed with user permissions (https://www.conductor.build/docs/faq); most factory pages are silent. Lovable's incidents show the buyer fear is real.
6. **Org memory that a buyer can inspect.** Mastra ("observational memory"), Kiro (visible lessons/skills), Obvious ("trains your factory") claim learning; none shows what is remembered, who can edit it, or how conflicting feedback resolves (an open question on Obvious's PH thread: "whose does the factory learn from?" — https://www.producthunt.com/products/obvious).
7. **Durability of the vendor.** Vibe Kanban, Codegen, Conductor (Meta), Ona (OpenAI) were shut or absorbed within a year (sources above). No landing offers an exit guarantee (open-source fallback, data export, self-host SLA) except open-source options (Cruise, Mastra, Sculptor, Kiro Crew).
8. **Parallel-agent dashboard for non-terminal users.** Show HN entries (Tierwyn, Lodestar, Offrun, Fleet) are developer/CLI/Mac-centric (https://news.ycombinator.com/item?id=50737612 , https://hnshowcase.com/post/49758880/lodestar-read-respond-and-manage-coding-agents-more-naturall); no web-first fleet view aimed at PMs/EMs surfaced.

## Caveats
- Several secondary sources (CapWatch, tomrochette.com, everysignal.com, revoyant.com, kenning.news) are trackers/reviews; used only where the vendor page was unavailable and labelled as such.
- Not verified: Charlie Labs, Omnara, Terragon primary notices; Cosine/Tembo/Ona landing hero copy (pricing/blog text used instead); Cruise and Acyclic exact launch dates; Mastra paid-tier pricing; Obvious Seal terms.
- Web extract was rate-limited on some pages (cosine.sh, ona.com stories, obvious.ai/pricing direct); search snippets from the same domains were used instead.
