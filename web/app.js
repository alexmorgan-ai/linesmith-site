/* Linesmith v2 landing: waitlist + referrals, deterministic features-graph simulation,
   fleet board, workflow viewer, Slack thread. Everything here is scripted: no models run. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = (name, data) => { try { window.umami && window.umami.track(name, data); } catch (e) {} };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- nav ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $$('[data-cta]').forEach((a) => a.addEventListener('click', () => {
    track('cta_click', { where: a.dataset.cta });
    if (a.getAttribute('href') === '#join') setTimeout(() => { const e = $('#f-email'); if (e && !$('#join').hidden) e.focus({ preventScroll: true }); }, reduce ? 0 : 450);
  }));

  /* ---------- waitlist (backend unchanged: /api/waitlist, /api/stats, /api/status) ---------- */
  const params = new URLSearchParams(location.search);
  const refIn = (params.get('ref') || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16);
  if (refIn) { try { localStorage.setItem('ls_ref', refIn); } catch (e) {} track('ref_landing'); }
  const getRef = () => { try { return localStorage.getItem('ls_ref') || ''; } catch (e) { return refIn; } };

  const form = $('#join'), more = $('#f-more'), err = $('#f-err'), done = $('#done');
  const EMAIL = /^[^\s@<>()",;:]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$/i;
  const setCount = (n) => {
    if (typeof n !== 'number') return;
    $('#count-t').textContent = n >= 1
      ? `${n.toLocaleString('en-US')} ${n === 1 ? 'team' : 'teams'} on the waitlist. Pilots start Q1 2027.`
      : 'Waitlist just opened. Be the first team on it.';
  };
  fetch('/api/stats').then((r) => r.json()).then((d) => setCount(d.teams)).catch(() => {});

  const showDone = (d) => {
    form.hidden = true; done.hidden = false;
    const link = `${location.origin}/?ref=${d.code}`;
    $('#d-pos').textContent = `#${d.position}`;
    $('#d-of').textContent = d.total ? `of ${d.total.toLocaleString('en-US')} on the waitlist` : 'on the waitlist';
    const refs = d.refs || 0;
    $$('.ladder i').forEach((el, i) => el.classList.toggle('on', i < refs));
    $('#d-refs').textContent = refs >= 3 ? `${refs} teammates joined through your link. Nice.` : `${refs} of 3 invites joined`;
    $('#d-msg').textContent = d.position <= 1
      ? 'You\u2019re at the front. Invite teammates anyway: pilots go to teams, and someone has to own the gates.'
      : `You\u2019re #${d.position}. Each signup through your link moves you up 5 places. Invite the people who\u2019d approve the risky stuff with you.`;
    $('#d-link').value = link;
    const txt = 'Joined the Linesmith waitlist: production-grade vibe coding. Ideas in from Slack, a fleet of agents on a live plan, gates before prod. Skip the line with my link:';
    $('#d-x').href = `https://x.com/intent/post?text=${encodeURIComponent(txt)}&url=${encodeURIComponent(link)}`;
    $('#d-li').href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}`;
  };

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('ls_me') || 'null'); } catch (e) {}
  if (saved && saved.code) {
    showDone(saved);
    fetch(`/api/status?code=${encodeURIComponent(saved.code)}`).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (d) { saved = { ...saved, ...d }; localStorage.setItem('ls_me', JSON.stringify(saved)); showDone(saved); }
      else { localStorage.removeItem('ls_me'); form.hidden = false; done.hidden = true; }
    }).catch(() => {});
  }
  $('#d-copy').addEventListener('click', async () => {
    const i = $('#d-link');
    try { await navigator.clipboard.writeText(i.value); } catch (e) { i.select(); document.execCommand('copy'); }
    $('#d-copy').textContent = 'Copied'; track('ref_copy');
    setTimeout(() => ($('#d-copy').textContent = 'Copy'), 1600);
  });
  $('#d-x').addEventListener('click', () => track('share_x'));
  $('#d-li').addEventListener('click', () => track('share_linkedin'));

  const emailIn = $('#f-email');
  const setErr = (msg, info) => {
    err.textContent = msg || ''; err.classList.toggle('info', !!info);
    emailIn.setAttribute('aria-invalid', msg && !info ? 'true' : 'false');
  };
  const emailProblem = (v) => {
    if (!v) return 'Enter your work email to join.';
    if (!v.includes('@')) return 'That\u2019s missing an @. Try name@company.com.';
    const dom = v.split('@').pop();
    if (!dom) return 'Add the part after the @, like company.com.';
    if (!/\.[a-z]{2,}$/i.test(dom)) return `\u201c${dom}\u201d needs an ending, like ${dom}.com.`;
    if (/\s/.test(v)) return 'Emails can\u2019t have spaces. Check for a stray one.';
    return EMAIL.test(v) ? '' : 'That email doesn\u2019t look right. Check for a typo?';
  };
  emailIn.addEventListener('input', () => { if (emailIn.getAttribute('aria-invalid') === 'true') setErr(''); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setErr('');
    const email = emailIn.value.trim();
    const bad = emailProblem(email);
    if (bad) { setErr(bad); emailIn.focus(); return; }
    if (more.hidden) {
      more.hidden = false; $('#f-go').hidden = true;
      $('#f-company').focus(); track('waitlist_step1'); track('waitlist_step2');
      return;
    }
    const btn = $('#f-submit');
    btn.disabled = true; btn.textContent = 'Reserving\u2026';
    const body = {
      email, company: $('#f-company').value, size: $('#f-size').value, role: $('#f-role').value,
      automate: $('#f-auto').value, website: $('#f-website').value, ref: getRef(),
    };
    track('waitlist_submit');
    try {
      const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (r.status === 400 && d.error === 'invalid_email') { more.hidden = true; $('#f-go').hidden = false; setErr('That email doesn\u2019t look right. Check for a typo?'); emailIn.focus(); return; }
      if (r.status === 429) throw new Error(d.message || 'Too many signups from this network. Try again in an hour.');
      if (!r.ok || !d.ok) throw new Error('Something broke on our side and nothing was saved. Try again in a minute.');
      if (!d.code) { form.hidden = true; return; }
      localStorage.setItem('ls_me', JSON.stringify(d));
      showDone(d); setCount(d.total);
      if (d.existing) $('#d-msg').textContent = `You were already on the list, so nothing changed. You\u2019re #${d.position}. Your link still moves you up 5 places per signup.`;
      track('waitlist_joined', { size: body.size || 'na', role: body.role || 'na', ref: body.ref ? 'yes' : 'no' });
      done.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    } catch (x) {
      setErr(navigator.onLine === false ? 'You\u2019re offline. Nothing was sent; reconnect and press Reserve again.' : (x.message && !/fetch|network|JSON/i.test(x.message) ? x.message : 'Couldn\u2019t reach the server. Nothing was saved; try again in a minute.'), false);
    } finally {
      btn.disabled = false; btn.textContent = 'Reserve my spot';
    }
  });

  /* =====================================================================
     Simulation data. Three scripted plans. Times are simulated minutes.
     ===================================================================== */
  const COL = { harbor: '#0b63ce', moss: '#138a4b', plum: '#7a3fc1', amber: '#e8a300' };
  const AGENTS = [
    { id: 'ag-1', eng: 'Claude Code' }, { id: 'ag-2', eng: 'Claude Code' }, { id: 'ag-3', eng: 'Codex' },
    { id: 'ag-4', eng: 'Claude Code' }, { id: 'ag-5', eng: 'Codex' }, { id: 'ag-6', eng: 'Claude Code' },
  ];
  const C = {
    adr14: 'adr/ADR-014-money-in-cents.md', adr21: 'adr/ADR-021-feature-flags.md', adr9: 'adr/ADR-009-sessions.md',
    inc: 'incidents/2026-09-12-double-credit.md', inc2: 'incidents/2026-04-02-replay.md',
    ds: 'design-system/InviteDialog.md', tok: 'design-system/tokens.json', mem: 'memory/billing-renewals.md',
    api: 'docs/referrals-api.md', per: 'docs/usage-periods.md',
  };
  const IDEAS = [
    {
      key: 'referral', label: 'Referral program', prompt: 'build a referral program: invite a teammate, both get a month free',
      kw: /refer|invite|viral|share|friend|growth|reward|credit/i, pr: 482, owner: '@dana',
      gates: ['4 previews', 'locked tests', '@dana', '10 → 100%'],
      feats: [
        { name: 'Codes & links', c: 'harbor', tasks: [
          { id: 'r1', s: 'Schema', n: 'Referrals schema and migration', d: 1, deps: [], dur: 90, tests: 6, tier: 3, appr: '@dana + @lee', files: ['db/migrations/0142_referrals.sql', 'src/referrals/model.ts'], ctx: [], sub: ['referrals table + migration', 'unique index on code', 'backfill codes for 1,204 workspaces'] },
          { id: 'r2', s: 'Code API', n: 'Referral code API', d: 2, deps: ['r1'], dur: 150, tests: 9, tier: 1, files: ['src/referrals/api.ts'], ctx: [C.api], sub: ['POST /referrals/code', 'GET /r/:code redirect', 'rate limit per workspace'] },
          { id: 'r3', s: 'Share page', n: 'Public share page', d: 3, deps: ['r2'], dur: 120, tests: 5, tier: 1, files: ['web/pages/r/[code].tsx'], ctx: [C.tok], sub: ['landing for /r/:code', 'OG card', 'legal note under the offer'] },
        ] },
        { name: 'Rewards', c: 'moss', tasks: [
          { id: 'r4', s: 'Credit ledger', n: 'Credit ledger', d: 2, deps: ['r1'], dur: 170, tests: 12, tier: 2, appr: '@dana', files: ['src/billing/credits/ledger.ts'], ctx: [C.adr14, C.mem], sub: ['ledger entries in integer cents', 'idempotency key per referral', 'admin view of credits'] },
          { id: 'r5', s: 'Apply credit', n: 'Apply credit at renewal', d: 3, deps: ['r4'], dur: 200, tests: 14, tier: 2, appr: '@dana', files: ['src/billing/renewal/apply-credit.ts'], ctx: [C.adr14, C.mem], sub: ['apply on the next invoice', 'annual plans: apply at next renewal', 'receipt line item'],
            retry: { test: 'annual plan gets the whole month of credit, not prorated', why: 'Annual plans renew yearly. memory/billing-renewals.md says referral credit applies whole to the next invoice, so proration was wrong.',
              d1: ['+ export function applyReferralCredit(invoice, plan) {', '+   const credit = referralCredit(plan)      // integer cents, ADR-014', '+   const amount = prorate(credit, plan.periodDays)', '+   return ledger.apply(invoice.id, amount)', '+ }'],
              d2: ['  const credit = referralCredit(plan)', '- const amount = prorate(credit, plan.periodDays)', '+ const amount = plan.interval === "year"', '+   ? credit                                  // memory/billing-renewals.md', '+   : prorate(credit, plan.periodDays)'] } },
          { id: 'r6', s: 'Fraud rules', n: 'Fraud rules', d: 4, deps: ['r2', 'r4'], dur: 150, tests: 14, tier: 2, appr: '@dana', files: ['src/referrals/fraud.ts'], ctx: [C.inc], sub: ['block self-referral (same domain or card)', 'cap at 10 credits a year', 'send flagged ones to review'],
            d1: ['+ if (sameDomain(referrer, invitee) || sameCard(referrer, invitee)) {', '+   return flag("self_referral")             // incident 2026-09-12', '+ }', '+ if (await creditsThisYear(referrer) >= 10) return deny("annual_cap")'] },
        ] },
        { name: 'Invite UX', c: 'plum', tasks: [
          { id: 'r7', s: 'Invite modal', n: 'Invite modal', d: 3, deps: ['r2'], dur: 140, tests: 8, tier: 1, files: ['web/components/InviteDialog.tsx'], ctx: [C.ds, C.tok], sub: ['InviteDialog from the design system', 'copy link + email invite', 'empty and error states'] },
          { id: 'r8', s: 'Invite email', n: 'Invite email', d: 4, deps: ['r7'], dur: 80, tests: 4, tier: 1, files: ['emails/referral-invite.tsx'], ctx: [C.tok], sub: ['email template', 'plain-text version', 'unsubscribe footer'] },
          { id: 'r9', s: 'Nudge banner', n: 'Nudge banner', d: 5, deps: ['r7'], dur: 90, tests: 5, tier: 1, files: ['web/components/ReferralBanner.tsx'], ctx: [C.ds], sub: ['banner after the 3rd teammate joins', 'dismiss state', 'behind its own flag'] },
        ] },
        { name: 'Rollout', c: 'amber', tasks: [
          { id: 'r10', s: 'Events', n: 'Analytics events', d: 4, deps: ['r7'], dur: 70, tests: 3, tier: 1, files: ['src/analytics/referrals.ts'], ctx: [], sub: ['referral_sent, joined, credited', 'tracking plan entry'] },
          { id: 'r11', s: 'Dashboard', n: 'Referral dashboard', d: 5, deps: ['r10'], dur: 100, tests: 4, tier: 1, files: ['web/admin/referrals.tsx'], ctx: [C.tok], sub: ['funnel chart', 'credits issued per week', 'CSV export'] },
          { id: 'r12', s: 'Flag + rollout', n: 'Flag and rollout plan', d: 6, deps: ['r3', 'r5', 'r6', 'r8', 'r9', 'r11'], dur: 50, tests: 2, tier: 1, files: ['flags/referrals.v1.yml'], ctx: [C.adr21], sub: ['flag referrals.v1', '10% → 50% → 100% plan', 'kill switch runbook'] },
        ] },
      ],
    },
    {
      key: 'usage', label: 'Usage alerts', prompt: 'email workspace admins at 80% and 100% of their plan limits',
      kw: /alert|usage|limit|quota|notif|threshold|meter|billing|plan/i, pr: 517, owner: '@dana',
      gates: ['3 previews', 'locked tests', '@dana', 'internal → 25%'],
      feats: [
        { name: 'Metering', c: 'harbor', tasks: [
          { id: 'u1', s: 'Usage rollup', n: 'Hourly usage rollup', d: 1, deps: [], dur: 120, tests: 7, tier: 3, appr: '@dana + @lee', files: ['db/migrations/0143_usage_hourly.sql', 'src/usage/rollup.ts'], ctx: [], sub: ['hourly rollup per workspace', 'backfill 90 days', 'index on (workspace, hour)'] },
          { id: 'u2', s: 'Threshold job', n: 'Threshold job', d: 2, deps: ['u1'], dur: 150, tests: 10, tier: 1, files: ['src/usage/thresholds.ts'], ctx: [C.per], sub: ['80% and 100% checks', 'alert once per period', 'workspace timezone boundaries'],
            retry: { test: 'period rolls over at workspace midnight, not UTC', why: 'docs/usage-periods.md: periods follow the workspace timezone. The window was computed in UTC.',
              d1: ['+ export async function checkThresholds(ws) {', '+   const periodStart = startOfDay(now, "UTC")', '+   const used = await usageSince(ws.id, periodStart)', '+   return crossings(used, ws.plan.limit, [0.8, 1])', '+ }'],
              d2: ['- const periodStart = startOfDay(now, "UTC")', '+ const periodStart = startOfDay(now, ws.timezone)   // docs/usage-periods.md'] } },
        ] },
        { name: 'Notify', c: 'plum', tasks: [
          { id: 'u3', s: 'Alert email', n: 'Alert emails', d: 3, deps: ['u2'], dur: 90, tests: 5, tier: 1, files: ['emails/usage-alert.tsx'], ctx: [C.tok], sub: ['80% email', '100% email', 'plain-text versions'] },
          { id: 'u4', s: 'In-app alert', n: 'In-app alert', d: 4, deps: ['u2'], dur: 110, tests: 6, tier: 1, files: ['web/components/UsageBanner.tsx'], ctx: [C.ds, C.tok], sub: ['banner for admins', 'link to upgrade', 'snooze for 7 days'] },
        ] },
        { name: 'Settings', c: 'moss', tasks: [
          { id: 'u5', s: 'Admin prefs', n: 'Alert preferences', d: 1, deps: [], dur: 100, tests: 6, tier: 1, files: ['web/settings/usage-alerts.tsx'], ctx: [C.tok], sub: ['who gets alerts', 'editable thresholds', 'defaults per plan'] },
          { id: 'u6', s: 'Audit log', n: 'Audit entries', d: 2, deps: ['u5'], dur: 60, tests: 3, tier: 1, files: ['src/audit/usage.ts'], ctx: [], sub: ['log preference changes', 'show on the audit page'] },
        ] },
        { name: 'Rollout', c: 'amber', tasks: [
          { id: 'u7', s: 'Flag + rollout', n: 'Flag and rollout plan', d: 5, deps: ['u3', 'u4', 'u6'], dur: 50, tests: 2, tier: 1, files: ['flags/usage_alerts.v1.yml'], ctx: [C.adr21], sub: ['flag usage_alerts.v1', 'internal workspaces, then 25%', 'kill switch'] },
        ] },
      ],
    },
    {
      key: 'sso', label: 'SAML SSO', prompt: 'add SAML single sign-on for enterprise workspaces',
      kw: /sso|saml|okta|entra|login|auth|enterprise|sign.?in|idp/i, pr: 533, owner: '@lior + @amit',
      gates: ['2 previews', 'locked tests', '@lior + @amit', '2 internal ws'],
      feats: [
        { name: 'Protocol', c: 'harbor', tasks: [
          { id: 's1', s: 'ACS endpoint', n: 'SAML ACS endpoint', d: 1, deps: [], dur: 180, tests: 12, tier: 3, appr: '@lior + @amit', files: ['src/auth/saml/acs.ts'], ctx: [C.adr9, C.inc2], sub: ['parse SAML responses', 'signature and audience checks', 'XML parser with DTD disabled'],
            retry: { test: 'assertion 4 minutes old is rejected (3m skew)', why: 'incidents/2026-04-02-replay.md set max clock skew to 3 minutes. The first version allowed 5.',
              d1: ['+ const MAX_SKEW_MS = 5 * 60_000', '+ export function verifyAssertion(xml, sp) {', '+   const a = parseSigned(xml, { dtd: false })', '+   assertAudience(a, sp.entityId)', '+ }'],
              d2: ['- const MAX_SKEW_MS = 5 * 60_000', '+ const MAX_SKEW_MS = 3 * 60_000   // incidents/2026-04-02-replay.md'] } },
          { id: 's2', s: 'Metadata', n: 'SP metadata', d: 2, deps: ['s1'], dur: 80, tests: 4, tier: 3, appr: '@lior + @amit', files: ['src/auth/saml/metadata.ts'], ctx: [], sub: ['SP metadata XML', 'schema validation'] },
          { id: 's3', s: 'Cert rotation', n: 'IdP cert rotation', d: 3, deps: ['s2'], dur: 110, tests: 5, tier: 3, appr: '@lior + @amit', files: ['src/auth/saml/certs.ts'], ctx: [], sub: ['two active certs', 'rotate without downtime', 'expiry alert'] },
        ] },
        { name: 'Provisioning', c: 'moss', tasks: [
          { id: 's4', s: 'JIT users', n: 'Just-in-time provisioning', d: 2, deps: ['s1'], dur: 140, tests: 8, tier: 3, appr: '@lior + @amit', files: ['src/auth/provision.ts'], ctx: [C.adr9], sub: ['create member on first login', 'map email domains', 'block unknown domains'] },
          { id: 's5', s: 'Role mapping', n: 'Role mapping', d: 3, deps: ['s4'], dur: 120, tests: 7, tier: 3, appr: '@lior + @amit', files: ['src/auth/roles.ts'], ctx: [], sub: ['IdP groups to roles', 'default role', 'audit on change'] },
        ] },
        { name: 'Admin UI', c: 'plum', tasks: [
          { id: 's6', s: 'IdP form', n: 'IdP settings form', d: 1, deps: [], dur: 130, tests: 6, tier: 1, files: ['web/settings/sso/IdpForm.tsx'], ctx: [C.ds, C.tok], sub: ['upload metadata or URL', 'validation messages', 'test connection button'] },
          { id: 's7', s: 'Test login', n: 'Test login', d: 3, deps: ['s1', 's6'], dur: 90, tests: 4, tier: 1, files: ['web/settings/sso/TestLogin.tsx'], ctx: [], sub: ['dry-run login', 'show assertion fields', 'copy debug info'] },
        ] },
        { name: 'Policy', c: 'amber', tasks: [
          { id: 's8', s: 'SSO-only', n: 'SSO-only policy', d: 4, deps: ['s5'], dur: 120, tests: 9, tier: 3, appr: '@lior + @amit', files: ['src/auth/policy.ts'], ctx: [C.adr9], sub: ['enforce SSO per workspace', 'block password login', 'owner break-glass login'] },
          { id: 's9', s: 'Flag + rollout', n: 'Flag and rollout plan', d: 5, deps: ['s3', 's7', 's8'], dur: 50, tests: 2, tier: 1, files: ['flags/sso.saml.yml'], ctx: [C.adr21], sub: ['flag sso.saml', '2 internal workspaces first', 'Okta and Entra test logins'] },
        ] },
      ],
    },
  ];

  /* ---------- schedule: greedy list scheduling over 6 agents, deterministic ---------- */
  const APPROVE_WAIT = 45, MERGE = 4, RETRY_X = 1.38;
  const schedule = (idea) => {
    const tasks = [];
    idea.feats.forEach((f, li) => f.tasks.forEach((t) => tasks.push({ ...t, li, color: COL[f.c], feat: f.name })));
    const byId = Object.fromEntries(tasks.map((t) => [t.id, t]));
    const free = AGENTS.map(() => 0), last = AGENTS.map(() => null);
    const pending = new Set(tasks.map((t) => t.id));
    let prn = idea.pr;
    while (pending.size) {
      let best = null;
      for (const id of pending) {
        const t = byId[id];
        if (!t.deps.every((d) => byId[d].merged != null)) continue;
        const ready = Math.max(0, ...t.deps.map((d) => byId[d].merged));
        // prefer handing off to the agent that just finished a dependency
        let ai = AGENTS.findIndex((_, i) => last[i] && t.deps.includes(last[i]) && free[i] <= ready);
        if (ai < 0) ai = free.indexOf(Math.min(...free));
        const start = Math.max(ready, free[ai]);
        const key = [start, t.d, t.li];
        if (!best || key[0] < best.key[0] || (key[0] === best.key[0] && (key[1] < best.key[1] || (key[1] === best.key[1] && key[2] < best.key[2])))) best = { t, ai, start, key };
      }
      const { t, ai, start } = best;
      const active = t.retry ? t.dur * RETRY_X : t.dur;
      t.agent = ai; t.start = start; t.end = start + active;
      t.handoff = last[ai] && t.deps.includes(last[ai]) ? last[ai] : null;
      t.merged = t.end + (t.appr ? APPROVE_WAIT : MERGE);
      t.prn = prn++;
      free[ai] = t.end; last[ai] = t.id;
      pending.delete(t.id);
    }
    const allMerged = Math.max(...tasks.map((t) => t.merged));
    const g = [allMerged + 25, allMerged + 60, allMerged + 105, allMerged + 160];
    return { idea, tasks, byId, gatesAt: [allMerged, ...g], total: g[3] + 10, tests: tasks.reduce((a, t) => a + t.tests, 0) };
  };

  /* task state at sim time T */
  const progress = (t, T) => {
    if (T <= t.start) return 0;
    if (T >= t.end) return 1;
    const f = (T - t.start) / t.dur;
    if (!t.retry) return f;
    if (f < 0.7) return f;               // failing test at 0.7
    if (f < 0.8) return 0.7;             // reading failure, deciding
    return Math.min(1, 0.55 + ((f - 0.8) / (RETRY_X - 0.8)) * 0.45); // retried from checkpoint 2 (0.55)
  };
  const stateOf = (t, T) => {
    if (T < t.start) return 'plan';
    if (T < t.end) {
      const f = (T - t.start) / t.dur;
      if (t.retry && f >= 0.7 && f < 0.8) return 'retry';
      return 'run';
    }
    if (T < t.merged && t.appr) return 'wait';
    return 'done';
  };

  /* ---------- workflow steps for one task (time = sim minutes) ---------- */
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7); };
  const stepsFor = (t, run) => {
    const at = (f) => t.start + f * t.dur;
    const slug = `ls/${run.idea.key}-${t.id}`;
    const ctx = t.ctx.length ? t.ctx : ['context/memory/ (no matches)'];
    const st = [];
    st.push({ t: at(0.02), k: 'ctx', h: `<b>Read context</b> <span class="mono">${ctx.map(esc).join(', ')}</span>` });
    if (t.handoff) st.push({ t: at(0.03), k: 'hand', h: `<b>Handoff</b> from ${esc(run.byId[t.handoff].n)}, notes and branch carried over` });
    st.push({ t: at(0.06), k: 'plan', h: `<b>Plan</b> ${t.sub.length} subtasks`, d: t.sub.map((s, i) => `${i + 1}. ${s}`) });
    st.push({ t: at(0.12), k: 'tool', h: `<b>Tool</b> <span class="mono">read ${esc(t.files[0])}</span>` });
    const dstat = t.files.map((f) => { const n = parseInt(hash(f + t.id).slice(0, 2), 16); return `${f}  +${20 + (n % 140)} -${n % 17}`; });
    const d1 = (t.retry && t.retry.d1) || t.d1 || dstat;
    st.push({ t: at(0.24), k: 'edit', h: `<b>Edit</b> <span class="mono">${esc(t.files[t.files.length - 1])}</span>`, d: d1 });
    st.push({ t: at(0.3), k: 'ckpt', h: `<b>Checkpoint 1</b> <span class="mono">${slug} @ ${hash(t.id + 'a')}</span>` });
    st.push({ t: at(0.55), k: 'ckpt', h: `<b>Checkpoint 2</b> <span class="mono">${slug} @ ${hash(t.id + 'b')}</span>` });
    if (t.retry) {
      st.push({ t: at(0.7), k: 'fail', h: `<b>Tests</b> ${t.tests - 1} passed, <b>1 failed</b>`, d: [`✗ ${t.retry.test}`] });
      st.push({ t: at(0.74), k: 'dec', h: `<b>Decision</b> ${esc(t.retry.why)}` });
      st.push({ t: at(0.8), k: 'retry', h: `<b>Retry 1</b> from checkpoint 2 (budget: 1 retry left)` });
      st.push({ t: at(1.0), k: 'edit', h: `<b>Edit</b> <span class="mono">${esc(t.files[t.files.length - 1])}</span>`, d: t.retry.d2 });
      st.push({ t: at(RETRY_X - 0.06), k: 'test', h: `<b>Tests</b> ${t.tests}/${t.tests} locked tests passed` });
    } else {
      st.push({ t: at(0.86), k: 'test', h: `<b>Tests</b> ${t.tests}/${t.tests} locked tests passed` });
    }
    st.push({ t: t.end, k: 'pr', h: `<b>PR #${t.prn}</b> opened · preview <span class="mono">pr-${t.prn}.preview.northwind.dev</span>` });
    if (t.appr) {
      st.push({ t: t.end + 1, k: 'wait', h: `<b>Tier ${t.tier}</b>: waiting for ${esc(t.appr)} in the Slack thread` });
      st.push({ t: t.merged, k: 'test', h: `<b>Approved</b> by ${esc(t.appr)}, merged` });
    } else {
      st.push({ t: t.end + 2, k: 'test', h: `<b>Tier 1</b>: merged on green, spot check queued` });
    }
    return st;
  };
  const KCH = { ctx: 'C', hand: 'H', plan: 'P', tool: 'T', edit: 'E', ckpt: 'K', fail: '!', dec: 'D', retry: 'R', test: '✓', pr: 'PR', wait: '…' };

  const fmt = (m) => { m = Math.max(0, Math.round(m)); const h = Math.floor(m / 60), mm = m % 60; return `${h}:${String(mm).padStart(2, '0')}`; };
  const fmtT = (m) => { m = Math.max(0, Math.round(m)); const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60; return `T+${d ? d + 'd ' : ''}${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; };

  /* =====================================================================
     Map renderer
     ===================================================================== */
  const svg = $('#graph'), stage = $('.map-stage'), drawer = $('#drawer');
  let run = null, T = 0, playing = false, speed = 1, lastTs = 0, raf = 0, phase = 'idle', vert = false, W = 0;
  let nodes = {}, gateEls = [], termEl = null, trunkLit = null, trunkLen = 0, trains = [], selTask = null;
  const REAL_MS = 34000; // a full run takes ~34 s at 1x

  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // geometry: u = depth axis (columns on desktop, rows on mobile), v = lane
  let OFF = 1.6;
  const layout = () => {
    const tasks = run.tasks, lanes = run.idea.feats.length;
    const maxD = Math.max(...tasks.map((t) => t.d));
    W = Math.round(stage.clientWidth);
    vert = W < 820;
    OFF = vert ? 1.1 : 1.6;
    const J = maxD + OFF + 0.9;            // junction where lines join the trunk
    const cols = J + 4.9;                  // gates J+0.9..J+3.9, terminus J+4.9
    const mid = (lanes - 1) / 2;
    let P, H, colW, laneH;
    if (!vert) {
      const padL = 56, padR = 150; laneH = 84;
      colW = (W - padL - padR) / cols;
      const padT = 64;
      H = padT + (lanes - 1) * laneH + 84;
      P = (u, v) => [padL + u * colW, padT + v * laneH];
    } else {
      const padX = 24, padR = 72; laneH = (W - padX - padR) / (lanes - 1);
      colW = 64;
      const padT = 84;
      H = padT + cols * colW + 40;
      P = (u, v) => [padX + v * laneH, padT + u * colW];
    }
    return { P, H, colW, laneH, maxD, cols, mid, lanes, J };
  };
  const SU = (t) => t.d + OFF;

  // 45-degree transit routing in pixel space along the depth axis
  const route = (a, b, early) => {
    const [x1, y1] = a, [x2, y2] = b;
    if (!vert) {
      const db = Math.abs(y2 - y1);
      if (db < 0.5) return `L${x2},${y2}`;
      if (early) { const xm = Math.min(x2, x1 + db); return `L${xm},${y2} L${x2},${y2}`; }
      const xm = Math.max(x1, x2 - db); return `L${xm},${y1} L${x2},${y2}`;
    }
    const db = Math.abs(x2 - x1);
    if (db < 0.5) return `L${x2},${y2}`;
    if (early) { const ym = Math.min(y2, y1 + db); return `L${x2},${ym} L${x2},${y2}`; }
    const ym = Math.max(y1, y2 - db); return `L${x1},${ym} L${x2},${y2}`;
  };

  const render = () => {
    const L = layout();
    const { P, H, maxD, mid, J } = L;
    svg.innerHTML = '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    el('title', { id: 'graph-t' }, svg).textContent = `Features graph for "${run.idea.label}": ${run.idea.feats.length} features, ${run.tasks.length} tasks, merging through preview, checks, approval and deploy into production.`;
    const gXfer = el('g', {}, svg), gLines = el('g', {}, svg), gTrunk = el('g', {}, svg), gSt = el('g', {}, svg), gTr = el('g', {}, svg);
    const origin = P(0, mid), g1 = P(J, mid);
    const drawn = [];

    // feature (line) names
    run.idea.feats.forEach((f, li) => {
      const t = el('text', { class: 'fname', fill: COL[f.c] }, gLines);
      if (!vert) {
        const [, y] = P(0, li);
        const xs = origin[0] + Math.abs(y - origin[1]);
        t.setAttribute('x', xs + (li === 0 || li === run.idea.feats.length - 1 ? 10 : 28)); t.setAttribute('y', y - 13);
      } else {
        const colw = (W - 24) / 2;
        const bx = 24 + (li % 2) * colw, by = 22 + Math.floor(li / 2) * 22;
        el('rect', { x: bx, y: by - 7, width: 18, height: 6, rx: 3, fill: COL[f.c] }, gLines);
        t.setAttribute('x', bx + 26); t.setAttribute('y', by);
        t.textContent = f.name; return;
      }
      t.textContent = f.name;
    });

    // cross-feature dependencies (transfers)
    run.tasks.forEach((t) => t.deps.forEach((d) => {
      const s = run.byId[d]; if (s.li === t.li) return;
      const a = P(SU(s), s.li), b = P(SU(t), t.li);
      el('path', { class: 'xfer', d: `M${a[0]},${a[1]} ${route(a, b)}` }, gXfer);
    }));

    // lines: origin -> stations -> merge into trunk
    run.idea.feats.forEach((f, li) => {
      const ts = run.tasks.filter((t) => t.li === li).sort((a, b) => a.d - b.d);
      let d = `M${origin[0]},${origin[1]}`, prev = origin;
      ts.forEach((t, i) => { const p = P(SU(t), li); d += ' ' + route(prev, p, i === 0); prev = p; });
      d += ' ' + route(prev, g1);
      const path = el('path', { class: 'ln', d, stroke: COL[f.c] }, gLines);
      drawn.push(path);
    });

    // trunk
    const term = P(J + 4.9, mid);
    const tpath = `M${g1[0]},${g1[1]} L${term[0]},${term[1]}`;
    el('path', { class: 'trunk-ln', d: tpath }, gTrunk);
    trunkLit = el('path', { class: 'trunk-ln lit', d: tpath }, gTrunk);
    trunkLen = Math.hypot(term[0] - g1[0], term[1] - g1[1]);
    trunkLit.style.strokeDasharray = `${trunkLen} ${trunkLen}`;
    trunkLit.style.strokeDashoffset = trunkLen;

    // origin
    const og = el('g', { class: 'origin' }, gSt);
    const ow = 62;
    el('rect', { class: 'ob', x: origin[0] - ow / 2, y: origin[1] - 15, width: ow, height: 30, rx: 8 }, og);
    el('text', { class: 'ot', x: origin[0], y: origin[1] + 5, 'text-anchor': 'middle' }, og).textContent = 'Idea';

    // stations
    nodes = {};
    run.tasks.forEach((t) => {
      const [x, y] = P(SU(t), t.li);
      const g = el('g', { class: 'st plan', tabindex: '0', role: 'button', 'aria-label': `${t.n}: planned`, style: `color:${t.color}` }, gSt);
      g.dataset.id = t.id;
      el('rect', { class: 'hit', x: x - 20, y: y - 20, width: 40, height: 40, rx: 10 }, g);
      el('circle', { class: 'halo', cx: x, cy: y, r: 13, stroke: t.color }, g);
      const ring = el('circle', { class: 'ring', cx: x, cy: y, r: 15, stroke: t.color }, g);
      const C2 = 2 * Math.PI * 15; ring.style.strokeDasharray = `0 ${C2}`;
      el('circle', { class: 'dot', cx: x, cy: y, r: 9.5 }, g);
      el('path', { class: 'chk', d: `M${x - 4.2},${y + 0.3} l3,3 l5.6,-6.2` }, g);
      el('rect', { class: 'wait', x: x - 7, y: y - 7, width: 14, height: 14, rx: 2, transform: `rotate(45 ${x} ${y})`, fill: '#ffe7ad', stroke: '#9a5c00', 'stroke-width': 2.5 }, g);
      const above = !vert && t.d % 2 === 0;
      const lbl = el('text', { class: 'lbl' }, g);
      if (!vert) { lbl.setAttribute('x', x); lbl.setAttribute('y', above ? y - 21 : y + 31); lbl.setAttribute('text-anchor', 'middle'); lbl.textContent = t.s; }
      else {
        lbl.setAttribute('x', x + 16); lbl.setAttribute('y', y + 4);
        const words = t.s.split(' ');
        if (t.s.length > 9 && words.length > 1) {
          const cut = words.length === 2 ? 1 : Math.ceil(words.length / 2);
          const a1 = el('tspan', { x: x + 16, y: y - 2.5 }, lbl); a1.textContent = words.slice(0, cut).join(' ');
          const a2 = el('tspan', { x: x + 16, y: y + 10.5 }, lbl); a2.textContent = words.slice(cut).join(' ');
        } else lbl.textContent = t.s;
      }
      nodes[t.id] = { g, ring, C2, x, y, above, last: '' };
      g.addEventListener('click', () => openDrawer(t.id));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer(t.id); } });
    });

    // gates
    gateEls = [];
    ['Preview', 'Checks', 'Approval', 'Deploy'].forEach((name, i) => {
      const [x, y] = P(J + 0.9 + i, mid);
      const g = el('g', { class: 'gate' }, gSt);
      el('rect', { class: 'gd', x: x - 10, y: y - 10, width: 20, height: 20, rx: 3, transform: `rotate(45 ${x} ${y})` }, g);
      const sub = i === 1 ? `${run.tests} tests` : run.idea.gates[i];
      if (!vert) {
        el('text', { class: 'glbl', x, y: y + 34, 'text-anchor': 'middle' }, g).textContent = name;
        el('text', { class: 'gsub', x, y: y + 50, 'text-anchor': 'middle' }, g).textContent = sub;
      } else {
        el('text', { class: 'glbl', x: x + 20, y: y + 1 }, g).textContent = name;
        el('text', { class: 'gsub', x: x + 20, y: y + 16 }, g).textContent = sub;
      }
      gateEls.push(g);
    });
    // terminus
    termEl = el('g', { class: 'term' }, gSt);
    const tw = 122, th = 40;
    const tx = vert ? term[0] - tw / 2 : term[0] - 18, ty = term[1] - th / 2;
    el('rect', { class: 'tb', x: tx, y: ty, width: tw, height: th, rx: 10 }, termEl);
    el('text', { class: 'tt', x: tx + 14, y: ty + 25.5 }, termEl).textContent = 'Production';
    el('path', { class: 'tchk', d: `M${tx + tw - 25},${ty + 20} l4,4 l7.5,-8` }, termEl);

    // trains (one per agent)
    trains = AGENTS.map((a, i) => {
      const g = el('g', { class: 'train', style: 'opacity:0' }, gTr);
      el('rect', { x: -4, y: 0, width: 44, height: 18, rx: 5 }, g);
      el('text', { x: 18, y: 13, 'text-anchor': 'middle' }, g).textContent = a.id;
      return { g, at: null };
    });

    // draw-in animation for the plan
    if (!reduce && phase === 'reveal') {
      drawn.forEach((p, i) => {
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len} ${len}`; p.style.strokeDashoffset = len;
        p.style.animation = `draw 1.1s cubic-bezier(.16,1,.3,1) ${0.12 * i}s forwards`;
      });
      Object.values(nodes).forEach((n, i) => { n.g.style.opacity = 0; n.g.style.transition = `opacity .45s ${0.35 + i * 0.05}s`; requestAnimationFrame(() => requestAnimationFrame(() => (n.g.style.opacity = 1))); });
    }
    update(true);
  };

  const trainPos = (n) => (vert ? [n.x - 18, n.y - 31] : n.above ? [n.x - 18, n.y + 15] : [n.x - 18, n.y - 37]);

  const update = (force) => {
    if (!run) return;
    const st = run.tasks;
    st.forEach((t) => {
      const n = nodes[t.id]; if (!n) return;
      const s = stateOf(t, T);
      if (s !== n.last || force) {
        n.g.setAttribute('class', `st ${s}${selTask === t.id ? ' sel' : ''}`);
        n.g.setAttribute('aria-label', `${t.n}: ${({ plan: 'planned', run: 'agent working', retry: 'retrying from checkpoint', wait: 'waiting for approval', done: 'done' })[s]}`);
        n.last = s;
      }
      if (s === 'run' || s === 'retry') n.ring.style.strokeDasharray = `${progress(t, T) * n.C2} ${n.C2}`;
    });
    // trains
    AGENTS.forEach((a, i) => {
      const t = st.find((x) => x.agent === i && T >= x.start && T < x.end);
      const tr = trains[i]; if (!tr) return;
      if (t) {
        const [x, y] = trainPos(nodes[t.id]);
        if (tr.at !== t.id) { tr.g.style.transform = `translate(${x}px, ${y}px)`; tr.at = t.id; }
        tr.g.style.opacity = 1;
        tr.g.classList.toggle('retry', stateOf(t, T) === 'retry');
      } else tr.g.style.opacity = 0;
    });
    // gates + trunk
    const ga = run.gatesAt;
    gateEls.forEach((g, i) => {
      const on = T >= ga[i + 1], waiting = i === 2 && T >= ga[2] && T < ga[3];
      g.setAttribute('class', `gate${on ? ' on' : waiting ? ' wait' : ''}`);
    });
    const tf = T <= ga[0] ? 0 : Math.min(1, (T - ga[0]) / (ga[4] - ga[0]));
    if (trunkLit) trunkLit.style.strokeDashoffset = trunkLen * (1 - tf);
    termEl && termEl.setAttribute('class', `term${T >= ga[4] ? ' on' : ''}`);
    $('#clock').textContent = `${fmtT(T)}${T >= run.total ? '' : playing ? '' : ' · paused'}`;
    const ph = T >= ga[4] ? 'live' : T >= ga[0] ? 'gates' : T > 0 ? 'build' : 'plan';
    if (ph !== lastPh || force) {
      lastPh = ph; const order = ['plan', 'build', 'gates', 'live'], k = order.indexOf(ph);
      $$('#rail li').forEach((li, i) => { li.classList.toggle('passed', i < k || (ph === 'live' && i === k)); if (i === k) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    }
    showShip(T >= run.total);
    updateBoard(force);
    updateViewer(force);
    if (!drawer.hidden && selTask) fillDrawer(selTask);
  };

  /* ---------- ship moment ---------- */
  let lastPh = '', shipOn = false;
  const ship = $('#ship');
  const showShip = (on) => {
    if (on === shipOn) return; shipOn = on;
    if (!on) { ship.hidden = true; ship.classList.remove('in'); return; }
    const merged = run.tasks.length, tests = run.tests;
    const retried = run.tasks.filter((t) => t.retry).length;
    $('#ship-t').textContent = `${run.idea.label} is live`;
    $('#ship-m').textContent = `${merged} PRs merged · ${tests} tests added · ${retried} ${retried === 1 ? 'retry' : 'retries'} from a checkpoint · 1 human approval · behind ${(run.tasks.find((t) => /^Flag/.test(t.s)) || { sub: ['a flag'] }).sub[0]}`;
    ship.hidden = false; if (!reduce) { ship.classList.remove('in'); void ship.offsetWidth; ship.classList.add('in'); }
  };
  $('#ship-replay').addEventListener('click', () => { track('demo_replay_ship'); load(IDEAS.indexOf(run.idea), $('#idea-note').textContent); });

  /* ---------- drawer ---------- */
  const openDrawer = (id) => {
    selTask = id; drawer.hidden = false; fillDrawer(id, true); update(true);
    track('station_open', { idea: run.idea.key });
    viewSel = { task: id }; live = true; updateViewer(true);
  };
  const fillDrawer = (id, first) => {
    const t = run.byId[id], s = stateOf(t, T), p = progress(t, T);
    const nDone = s === 'done' || s === 'wait' ? t.sub.length : Math.floor(p * t.sub.length + 0.001);
    const label = ({ plan: 'planned', run: 'agent working', retry: 'retrying from checkpoint 2', wait: `waiting for ${t.appr}`, done: 'merged' })[s];
    const html = `<button type="button" class="icon x" aria-label="Close"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8"/></svg></button>
      <h3>${esc(t.n)}</h3><p class="feat"><i style="background:${t.color}"></i>${esc(t.feat)}</p>
      <dl><dt>Status</dt><dd>${label}</dd><dt>Agent</dt><dd class="mono">${T >= t.start ? `${AGENTS[t.agent].id} · ${AGENTS[t.agent].eng}` : 'not started'}</dd>
      <dt>Needs</dt><dd>${t.deps.length ? t.deps.map((d) => esc(run.byId[d].s)).join(', ') : 'nothing'}</dd>
      <dt>Risk</dt><dd>Tier ${t.tier}${t.appr ? ` · ${esc(t.appr)}` : ' · merge on green'}</dd><dt>Tests</dt><dd class="mono">${t.tests} locked</dd></dl>
      <ul>${t.sub.map((x, i) => `<li class="${i < nDone ? 'ok' : ''}">${esc(x)}</li>`).join('')}</ul>
      ${t.ctx.length ? `<p class="ctxs mono">context: ${t.ctx.map(esc).join(', ')}</p>` : ''}
      ${T >= t.start ? '<button type="button" class="open-run">Open the run in the workflow viewer</button>' : ''}`;
    if (drawer.dataset.sig !== `${id}|${s}|${nDone}|${T >= t.start}` || first) {
      drawer.innerHTML = html; drawer.dataset.sig = `${id}|${s}|${nDone}|${T >= t.start}`;
      $('.x', drawer).addEventListener('click', closeDrawer);
      const o = $('.open-run', drawer);
      if (o) o.addEventListener('click', () => { viewSel = { task: id }; live = true; updateViewer(true); $('#fleet').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
    }
  };
  const closeDrawer = () => { drawer.hidden = true; const prev = selTask; selTask = null; update(true); if (prev && nodes[prev]) nodes[prev].g.focus(); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) closeDrawer(); });

  /* ---------- fleet board ---------- */
  const tbody = $('#fleet-t tbody');
  let boardSig = '';
  const agentNow = (i) => {
    const mine = run.tasks.filter((t) => t.agent === i).sort((a, b) => a.start - b.start);
    const cur = mine.find((t) => T >= t.start && T < t.end);
    const lastDone = mine.filter((t) => T >= t.end).pop();
    const ck = mine.reduce((a, t) => a + (T >= t.start + 0.3 * t.dur ? 1 : 0) + (T >= t.start + 0.55 * t.dur ? 1 : 0), 0);
    const rt = mine.reduce((a, t) => a + (t.retry && T >= t.start + 0.8 * t.dur ? 1 : 0), 0);
    let state = 'idle', label = 'idle', task = cur || lastDone || null, on = 0;
    if (cur) {
      const f = (T - cur.start) / cur.dur;
      on = T - cur.start;
      if (stateOf(cur, T) === 'retry') { state = 'retry'; label = 'retrying'; }
      else if (cur.handoff && f < 0.06) { state = 'hand'; label = 'handoff'; }
      else if ((f > 0.28 && f < 0.34) || (f > 0.53 && f < 0.59)) { state = 'ckpt'; label = 'checkpoint'; }
      else { state = 'work'; label = 'working'; }
    } else if (lastDone && lastDone.appr && T < lastDone.merged) { state = 'wait'; label = 'PR waits for human'; }
    else if (lastDone) { label = T >= run.total ? 'done' : 'idle'; }
    return { state, label, task, on, ck, rt };
  };
  const updateBoard = (force) => {
    const rows = AGENTS.map((a, i) => agentNow(i));
    const sig = rows.map((r) => `${r.state}${r.task && r.task.id}${Math.floor(r.on / 5)}${r.ck}${r.rt}`).join('|') + (viewAgent());
    if (sig === boardSig && !force) return;
    boardSig = sig;
    const sel = viewAgent();
    tbody.innerHTML = rows.map((r, i) => `<tr data-a="${i}" class="${sel === i ? 'sel' : ''}" tabindex="0">
      <td class="ag">${AGENTS[i].id}<small>${AGENTS[i].eng}</small></td>
      <td class="task">${r.task ? `<i style="background:${r.task.color}"></i>${esc(r.task.s)}` : (T > 0 ? '<span class="dim">between tasks</span>' : '<span class="dim">queued</span>')}</td>
      <td><span class="chip ${r.state}">${r.label}</span></td>
      <td class="num hide-s hide-m">${r.on ? fmt(r.on) : '·'}</td><td class="num hide-s">${r.ck}</td><td class="num hide-s hide-m">${r.rt}</td></tr>`).join('');
    const working = rows.filter((r) => ['work', 'ckpt', 'retry', 'hand'].includes(r.state)).length;
    const waiting = run.tasks.filter((t) => stateOf(t, T) === 'wait').length;
    const doneN = run.tasks.filter((t) => stateOf(t, T) === 'done').length;
    $('#fleet-sum').textContent = T <= 0 ? `${run.tasks.length} tasks queued · run starts with the graph above` : `${working} working · ${waiting} waiting on people · ${doneN}/${run.tasks.length} merged`;
  };
  const pickRow = (tr) => { if (!tr) return; const i = +tr.dataset.a; viewSel = { agent: i }; live = true; track('fleet_row'); boardSig = ''; updateBoard(true); updateViewer(true); };
  tbody.addEventListener('click', (e) => pickRow(e.target.closest('tr')));
  tbody.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickRow(e.target.closest('tr')); } });

  /* ---------- workflow viewer ---------- */
  let viewSel = null, live = true, vSteps = [], vSig = '', replayTimer = 0;
  const stepsEl = $('#steps'), range = $('#v-range');
  const viewTask = () => {
    if (!run) return null;
    if (viewSel && viewSel.task) return run.byId[viewSel.task];
    let ai = viewSel && viewSel.agent != null ? viewSel.agent : null;
    if (ai == null) {
      // follow the most interesting run: the retry task once it starts, else the first agent with work
      const r = run.tasks.find((t) => t.retry && T >= t.start);
      if (r) return r;
      ai = 0;
    }
    const mine = run.tasks.filter((t) => t.agent === ai && T >= t.start).sort((a, b) => a.start - b.start);
    return mine.pop() || null;
  };
  const viewAgent = () => { const t = viewTask(); return t ? t.agent : -1; };
  const renderSteps = (list, t) => {
    stepsEl.innerHTML = list.length ? list.map((s) => `<li class="step ${s.k}"><span class="t">${fmt(s.t - t.start)}</span><span class="k">${KCH[s.k] || '·'}</span><div class="b">${s.h}</div>${s.d ? `<div class="d">${s.d.map((l) => `<span class="${l.startsWith('+') ? 'a' : l.startsWith('-') ? 'r' : l.startsWith('✗') ? 'r' : 'm'}">${esc(l)}</span>`).join('\n')}</div>` : ''}</li>`).join('')
      : '<li class="empty">Starting\u2026</li>';
    stepsEl.scrollTop = stepsEl.scrollHeight;
  };
  const updateViewer = (force) => {
    const t = viewTask();
    if (!t) {
      if (vSig !== 'none') { vSig = 'none'; stepsEl.innerHTML = '<li class="empty">Runs show up here as agents start working.</li>'; $('#v-title').textContent = 'Workflow'; $('#v-meta').textContent = 'pick an agent or a station'; range.max = 0; range.value = 0; $('#v-pos').textContent = '0/0'; }
      return;
    }
    vSteps = stepsFor(t, run);
    const vis = live ? vSteps.filter((s) => s.t <= T).length : +range.value;
    const sig = `${t.id}|${vis}|${live}`;
    if (sig === vSig && !force) return;
    vSig = sig;
    $('#v-title').textContent = t.n;
    $('#v-meta').textContent = `${AGENTS[t.agent].id} · ${AGENTS[t.agent].eng} · your plan · PR #${t.prn}`;
    $('#v-live').classList.toggle('on', live && T < run.total && T < t.merged);
    $('#v-live').textContent = live ? (T >= t.merged ? 'Finished' : 'Live') : 'Replay';
    range.max = vSteps.length; range.value = vis;
    $('#v-pos').textContent = `${vis}/${vSteps.length}`;
    renderSteps(vSteps.slice(0, vis), t);
  };
  range.addEventListener('input', () => { live = false; clearInterval(replayTimer); vSig = ''; updateViewer(true); track('workflow_scrub'); });
  $('#v-live').addEventListener('click', () => { live = true; clearInterval(replayTimer); updateViewer(true); });
  $('#v-replay').addEventListener('click', () => {
    const t = viewTask(); if (!t) return;
    live = false; clearInterval(replayTimer);
    const max = vSteps.filter((s) => s.t <= Math.max(T, t.start)).length || vSteps.length;
    range.value = 0; updateViewer(true);
    replayTimer = setInterval(() => { range.value = +range.value + 1; vSig = ''; updateViewer(true); if (+range.value >= max) clearInterval(replayTimer); }, reduce ? 0 : 420);
    track('workflow_scrub');
  });

  /* ---------- run control ---------- */
  const minPerMs = () => (run.total / REAL_MS);
  const loop = (ts) => {
    if (!playing) return;
    const dt = Math.min(120, ts - (lastTs || ts)); lastTs = ts;
    T = Math.min(run.total, T + dt * minPerMs() * speed);
    update(false);
    if (T >= run.total) { playing = false; setPlayBtn(); track('demo_complete', { idea: run.idea.key }); return; }
    raf = requestAnimationFrame(loop);
  };
  const setPlayBtn = () => {
    const b = $('#play');
    const fin = run && T >= run.total;
    b.classList.toggle('paused', !playing);
    b.setAttribute('aria-label', playing ? 'Pause' : fin ? 'Replay' : 'Play');
  };
  const play = () => { if (!run) return; if (T >= run.total) T = 0; playing = true; lastTs = 0; setPlayBtn(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };
  const pause = () => { playing = false; cancelAnimationFrame(raf); setPlayBtn(); update(true); };

  const load = (i, note) => {
    pause();
    run = schedule(IDEAS[i]); T = 0; selTask = null; drawer.hidden = true; viewSel = null; live = true; vSig = ''; boardSig = '';
    $$('.pick').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.idea === i)));
    const subs = run.tasks.reduce((a, t) => a + t.sub.length, 0);
    $('#stats').textContent = `${run.idea.feats.length} features · ${run.tasks.length} tasks · ${subs} subtasks · ${AGENTS.length} agents`;
    $('#idea-note').textContent = note || '';
    if (!$('#idea-in').matches(':focus') && !note) $('#idea-in').value = '';
    $('#idea-in').placeholder = run.idea.prompt;
    if (reduce) { phase = 'run'; T = run.total; render(); setPlayBtn(); return; }
    phase = 'reveal'; render();
    setTimeout(() => { phase = 'run'; play(); }, 1500);
  };

  $$('.pick').forEach((b) => b.addEventListener('click', () => { track('demo_pick', { idea: IDEAS[+b.dataset.idea].key }); load(+b.dataset.idea); }));
  $('#idea').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#idea-in').value.trim();
    if (!v) { load(IDEAS.findIndex((x) => x === run.idea)); return; }
    let i = IDEAS.findIndex((x) => x.kw.test(v));
    const matched = i >= 0;
    if (!matched) i = 0;
    track('demo_custom', { matched: matched ? IDEAS[i].key : 'none' });
    load(i, matched
      ? ` · your idea is matched to the scripted “${IDEAS[i].label}” plan`
      : ' · no scripted plan for that one yet, so here’s “Referral program”. The real planner reads your repo.');
  });
  $('#play').addEventListener('click', () => (playing ? pause() : play()));
  $('#replay').addEventListener('click', () => { T = 0; if (reduce) { T = run.total; update(true); return; } load(IDEAS.indexOf(run.idea), $('#idea-note').textContent); });
  $('#speed').addEventListener('click', () => { speed = speed === 1 ? 3 : speed === 3 ? 0.5 : 1; $('#speed').textContent = `${speed === 0.5 ? '½' : speed}×`; });

  let rz = 0, lastW = 0;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { const w = stage.clientWidth; if (run && Math.abs(w - lastW) > 24) { lastW = w; const p = phase; phase = 'run'; render(); phase = p; } }, 150); });

  // first paint: draw the plan at T=0; start when the map is on screen (or straight away on /demo)
  run = schedule(IDEAS[0]); lastW = stage.clientWidth;
  const subs0 = run.tasks.reduce((a, t) => a + t.sub.length, 0);
  $('#stats').textContent = `${run.idea.feats.length} features · ${run.tasks.length} tasks · ${subs0} subtasks · ${AGENTS.length} agents`;
  phase = 'run'; render(); setPlayBtn();
  const startDemo = () => { track('demo_autoplay'); load(0); };
  if (/^\/demo\/?$/.test(location.pathname)) {
    addEventListener('load', () => { $('#demo').scrollIntoView({ behavior: 'auto', block: 'start' }); setTimeout(startDemo, 300); });
  } else {
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); startDemo(); } }, { threshold: 0.25 });
    io.observe($('#map'));
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) { pause(); resumeOnShow = true; } else if (!document.hidden && resumeOnShow) { resumeOnShow = false; play(); } });
  let resumeOnShow = false;

  /* ---------- Slack thread: reveal in order, wait at the approval ---------- */
  const msgs = $$('#msgs .msg'), ask = $('#ask'), approve = $('#approve');
  const before = msgs.filter((m) => !m.classList.contains('after')), after = msgs.filter((m) => m.classList.contains('after'));
  let approved = false, autoT = 0;
  const doApprove = (by) => {
    if (approved) return; approved = true; clearTimeout(autoT);
    approve.classList.remove('pulse'); approve.setAttribute('aria-pressed', 'true'); approve.textContent = 'Approved';
    after.forEach((m, i) => setTimeout(() => m.classList.remove('pending'), reduce ? 0 : 500 + i * 900));
    if (by === 'click') track('slack_approve_click');
  };
  approve.addEventListener('click', () => doApprove('click'));
  if (reduce) { doApprove('auto'); }
  else {
    msgs.forEach((m) => m.classList.add('pending'));
    const io2 = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io2.disconnect();
      before.forEach((m, i) => setTimeout(() => {
        m.classList.remove('pending');
        if (m === ask) { approve.classList.add('pulse'); autoT = setTimeout(() => doApprove('auto'), 6000); }
      }, 200 + i * 850));
    }, { threshold: 0.3 });
    io2.observe($('#slack-mock'));
  }

  /* ---------- gates: light the trunk once, gate by gate ---------- */
  const trunk = $('.trunk');
  if (trunk) {
    if (reduce) trunk.classList.add('lit');
    else { const io3 = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io3.disconnect(); trunk.classList.add('lit'); } }, { threshold: 0.5 }); io3.observe(trunk); }
  }
  /* ---------- mobile menu: close on pick, Esc, outside ---------- */
  const menu = $('#menu');
  if (menu) {
    menu.addEventListener('click', (e) => { if (e.target.closest('.menu-sheet a')) menu.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
    document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }

  /* ---------- small analytics hooks ---------- */
  $$('.qs details').forEach((d, i) => d.addEventListener('toggle', () => { if (d.open) track('faq_open', { q: i + 1 }); }));
  $$('#sources a').forEach((a) => a.addEventListener('click', () => track('compare_source')));
})();
