# Linesmith v2 page: skeptical VP Eng review (80 engineers, burned by AI tool hype)

The page is more honest than most: the demo is labelled, the security table uses statuses, and the comparison admits competitors ship today. What still stops me from giving my work email:

## Top 10, ranked

1. **"How it works with my repo" is never answered.** I don't know the GitHub permissions, where agents run, how a runner builds my monorepo, or how it gets env, secrets and test deps. Previews need infra from me, and that isn't said.
   *Fix:* add a "What we need from your repo" block. List the GitHub App scopes (no admin), a runner per task with no prod secrets, a `.linesmith/setup.yml` for build, test and env, and a "Not supported yet" line (monorepos? Jira? self-hosted CI?).

2. **The demo is too clean.** Idea to 100% rollout in a day, one tidy retry, flat error rate. "1 to 2 days with 6 agents" is an invented estimate.
   *Fix:* add a failure run (plan rejected, agent blocked, flaky test, auto-rollback). Delete the estimate or write "illustrative, no benchmarks yet".

3. **Tier 1 "merges on green with a spot check" is how incidents happen.** Tests locked "from the plan" are still written by the same system.
   *Fix:* say "Auto-merge is off by default; enable per path." Explain who reviews the locked tests (you, as part of plan approval).

4. **Pricing is unclear.** "Flat per project" with no number. "Active project" is undefined. The pilot fee has no range. The table says flat per project and Pilot says "fixed fee", so I can't tell what applies when.
   *Fix:* give ranges or say "not set; expect $X to $Y per project". Define "active project". State what the pilot costs in money and engineer time (hours per week for six weeks).

5. **"Works with your Claude plan" is a terms-of-service risk.** "Where the provider's terms allow it" hides the real answer. Long-running parallel agents and subscription rate limits don't fit together.
   *Fix:* "API keys are the supported path today. Subscription use only where the provider's terms explicitly allow it; we'll list which plans." Add one line on rate-limit handling.

6. **Security is honest but thin.** Missing: where code and prompts are stored, retention, subprocessors (model providers see my code), runner network egress, prompt injection via Slack/Linear text, and who can approve in Slack. SAML only at GA blocks 80 engineers. "Isolated runner per task: how the beta is built" is a promise, not a status.
   *Fix:* add a six-line threat model and a downloadable one-page security overview. Relabel those rows "designed, not audited".

7. **Solo founder, and the page doesn't address the risk.** If you vanish, what then? Export helps, but there's nothing on support or team size.
   *Fix:* in the founder note, state team size, pilot support commitment, and "blueprint and agentlint are open source, so you keep working if we stop". Link the repos with their real licence.

8. **Social proof theatre.** The Slack mock uses Northwind, Sam, Dana, a made-up incident id and a preview URL; "names are made up" sits in small print. "#1 on the waitlist" plus a jump-ahead referral program is growth-hack noise when there are 3 to 5 pilot slots.
   *Fix:* put a visible "Illustration" badge on the mock. Remove the referral jump-ahead and queue number. Say "pilot slots go by fit, not order".

9. **The comparison table reads as spin.** The Linesmith column is aspirational against shipping products, and cells like "Your normal PR review" vs "Risk tiers" flatter you (Cursor and Codex can use rules and CODEOWNERS). One stale competitor cell damages trust, and prices change weekly.
   *Fix:* cut it to four defensible rows, add "Where they're better today", and mark every Linesmith cell "planned". Keep the "Checked on" date.

10. **The form asks too much with no stakes explained.** Four fields plus an optional idea.
    *Fix:* require email only; ask the rest after submit. Add the pilot ask next to the button.

## Claims that need a basis
- "35 subtasks", "14 locked tests green": illustration only, so say so on the graph.
- 30 min watch window, 10/50/100%, 4h budget, 2 retries: say "defaults, configurable".
- "Agents can't edit the rules": name the mechanism (branch protection, separate token).
- "Rollback is one click": true for flags, not for tier-3 migrations. Qualify.
- "Models never pick the tier": show the code path or a test.

## Cheap wins
- Add a 90-second unscripted recording of a real run on a toy repo as soon as one exists. It beats every section above.
- Make the open source work the most visible proof on the page.
