# linesmith-site

Landing page, build log and waitlist for **Linesmith**: a managed software factory. Specs in, reviewed pull requests out.

Live: https://linesmith.alexmorgan.workers.dev · Demo: https://linesmith.alexmorgan.workers.dev/demo · Log: https://linesmith.alexmorgan.workers.dev/log/

## What's here
- `web/`: static site (no framework, no build step). Self-hosted Archivo + JetBrains Mono.
- `web/app.js`: waitlist form, referral state, and the factory demo: a deterministic script, no LLM calls.
- `src/worker.js`: Cloudflare Worker. `POST /api/waitlist` (validation, honeypot, per-IP hourly rate limit, referral codes; each referral moves you up 5 places), `GET /api/stats`, `GET /api/status?code=`, `GET /api/admin/export` (CSV, bearer token).
- Storage: Workers KV (`s:<sha256(email)>`, `c:<code>`, `rl:<iphash>:<hour>`). IPs are only stored salted and hashed, for rate limiting.
- `BRIEF.md`: positioning, ICP, pricing teaser, roadmap, FAQ.
- `scripts/render_assets.py`: renders `og.png` and the favicons from HTML.

## Run / deploy
```
npx wrangler@4 dev
npx wrangler secret put ADMIN_TOKEN
npx wrangler secret put IP_SALT
npx wrangler@4 deploy
```

Built on the open [software-factory blueprint](https://github.com/alexmorgan-ai/software-factory) and [agentlint](https://github.com/alexmorgan-ai/agentlint).
