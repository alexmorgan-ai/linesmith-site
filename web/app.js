/* Linesmith landing: nav, ribbon, waitlist + referrals, deterministic factory demo, mock chart. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = (name, data) => { try { window.umami && window.umami.track(name, data); } catch (e) {} };

  /* ---------- nav border on scroll ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- hero ribbon ---------- */
  const rib = $$('#ribbon li'), token = $('#token');
  let ri = 0;
  const tickRibbon = () => {
    rib.forEach((li, i) => li.classList.toggle('on', i === ri));
    if (token) token.style.transform = `translateX(${ri * 100}%)`;
    ri = (ri + 1) % rib.length;
  };
  tickRibbon();
  if (!reduce) setInterval(tickRibbon, 1700);

  /* ---------- waitlist ---------- */
  const params = new URLSearchParams(location.search);
  const refIn = (params.get('ref') || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16);
  if (refIn) { try { localStorage.setItem('ls_ref', refIn); } catch (e) {} track('ref_landing'); }
  const getRef = () => { try { return localStorage.getItem('ls_ref') || ''; } catch (e) { return refIn; } };

  const form = $('#join'), more = $('#f-more'), err = $('#f-err'), done = $('#done');
  const EMAIL = /^[^\s@<>()",;:]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$/i;

  const setCount = (n) => {
    const t = $('#count-t');
    if (typeof n !== 'number') return;
    t.textContent = n >= 1 ? `${n.toLocaleString('en-US')} ${n === 1 ? 'team' : 'teams'} on the waitlist` : 'Waitlist just opened. Be the first team on it.';
  };
  fetch('/api/stats').then((r) => r.json()).then((d) => setCount(d.teams)).catch(() => {});

  const showDone = (d) => {
    form.hidden = true; done.hidden = false;
    const link = `${location.origin}/?ref=${d.code}`;
    $('#d-pos').textContent = `#${d.position}`;
    $('#d-of').textContent = d.total ? `of ${d.total.toLocaleString('en-US')} on the waitlist` : 'on the waitlist';
    const refs = d.refs || 0;
    $$('.ladder div').forEach((el, i) => el.classList.toggle('on', i < refs));
    $('#d-refs').textContent = refs >= 3 ? `${refs} teammates joined through your link. Nice.` : `${refs} of 3 invites joined`;
    $('#d-msg').textContent = d.position <= 1
      ? 'You\u2019re at the front. Invite teammates anyway: pilots go to teams, not individuals.'
      : `You\u2019re #${d.position}. Invite 3 teammates to jump ahead: each signup through your link moves you up 5 places.`;
    $('#d-link').value = link;
    const txt = 'Joined the Linesmith private beta waitlist: a managed software factory where agents build in isolated worktrees and get judged by tests they can\u2019t edit. Skip ahead with my link:';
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
    $('#d-copy').textContent = 'Copied'; setTimeout(() => ($('#d-copy').textContent = 'Copy'), 1600);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    const email = $('#f-email').value.trim();
    if (!EMAIL.test(email)) { err.textContent = 'That email doesn\u2019t look right.'; $('#f-email').focus(); return; }
    if (more.hidden) {
      more.hidden = false; form.classList.add('open'); $('#f-go').hidden = true;
      $('#f-company').focus(); track('waitlist_step2');
      return;
    }
    const btn = $('#f-submit');
    btn.disabled = true; btn.firstChild.textContent = 'Reserving ';
    const body = {
      email, company: $('#f-company').value, size: $('#f-size').value, role: $('#f-role').value,
      automate: $('#f-auto').value, website: $('#f-website').value, ref: getRef(),
    };
    try {
      const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.message || 'Something broke on our side. Try again in a minute.');
      if (!d.code) { form.hidden = true; return; }
      localStorage.setItem('ls_me', JSON.stringify(d));
      showDone(d); setCount(d.total);
      track('waitlist_joined', { size: body.size || 'na', ref: body.ref ? 'yes' : 'no' });
      done.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    } catch (x) {
      err.textContent = x.message;
    } finally {
      btn.disabled = false; btn.firstChild.textContent = 'Reserve my spot ';
    }
  });

  /* ---------- mock chart ---------- */
  const t1 = [6, 8, 9, 12, 14, 15, 19, 21], t2 = [4, 5, 5, 7, 8, 9, 10, 12], t3 = [1, 1, 2, 1, 2, 2, 3, 2];
  const max = Math.max(...t1.map((v, i) => v + t2[i] + t3[i]));
  $('#bars').innerHTML = t1.map((v, i) => `<div class="wk" title="Week ${i + 1}: ${v} T1, ${t2[i]} T2, ${t3[i]} T3">
    <i class="c1" style="height:${(v / max) * 100}%"></i><i class="c2" style="height:${(t2[i] / max) * 100}%"></i><i class="c3" style="height:${(t3[i] / max) * 100}%"></i></div>`).join('');
  $('#bars-x').innerHTML = t1.map((_, i) => `<span>W${i + 1}</span>`).join('');

  /* ---------- demo ---------- */
  const SPECS = [
    {
      key: 'BILL-412', tier: 1, src: 'Linear', title: 'Invoice due dates drift by a day for customers west of UTC',
      criteria: 3, map: '412 files, 3 services',
      slices: [
        { id: 'a1', task: 'Compute due dates as local dates in the workspace timezone', files: ['src/billing/due-date.ts', 'src/billing/invoice.ts'], d: 4200, edits: [['src/billing/due-date.ts', 48, 19], ['src/billing/invoice.ts', 12, 6]] },
        { id: 'a2', task: 'Render PDF and email with the same timezone', files: ['src/render/invoice-pdf.ts', 'src/email/invoice.tsx'], d: 3600, edits: [['src/render/invoice-pdf.ts', 21, 9], ['src/email/invoice.tsx', 14, 3]] },
        { id: 'a3', task: 'Backfill open invoices, idempotent and dry-run first', files: ['scripts/backfill/due-dates.ts'], d: 3000, edits: [['scripts/backfill/due-dates.ts', 47, 0]] },
      ],
      tests: ['due date = issue date + terms, in workspace tz', 'UTC-8 invoice at 23:30 local keeps its day', 'DST week keeps due date stable', 'PDF and email show the same due date', 'backfill is idempotent', 'backfill skips paid invoices'],
      deny: null,
      pr: { no: 1288, title: 'Fix due-date drift for workspaces west of UTC', plus: 142, minus: 37, files: 7 },
      tierWhy: 'touches src/billing/** only, no schema or auth change',
      route: 'Tier 1: merge on green, spot check by 1 billing owner',
      approvals: ['@ori spot-checked in 2m: approved'],
      ship: ['preview pr-1288.northwind.dev healthy', 'backfill dry run: 37 of 1,204 open invoices change', 'flag billing.tz_due_dates 10% > 50% > 100%'],
      run: 'error rate flat for 30m after 100%, no alerts',
      learn: 'lint rule billing/no-naive-date added; BILL-412 joins the regression eval set',
      m: { lead: '2h 10m', edits: 0, cost: '$3.40' },
    },
    {
      key: 'API-219', tier: 2, src: 'Jira', title: 'Rate-limit the public export API per workspace',
      criteria: 4, map: '412 files, 3 services',
      slices: [
        { id: 'a1', task: 'Token-bucket limiter middleware, keyed by workspace', files: ['src/export/limiter.ts', 'src/middleware/index.ts'], d: 4600, edits: [['src/export/limiter.ts', 61, 4], ['src/middleware/index.ts', 6, 1]] },
        { id: 'a2', task: 'Redis-backed buckets with TTL, fail open if Redis is down', files: ['src/infra/redis/buckets.ts'], d: 4000, edits: [['src/infra/redis/buckets.ts', 88, 0]] },
        { id: 'a3', task: '429 responses with retry_after', files: ['src/export/errors.ts'], d: 3400, edits: [['src/export/errors.ts', 34, 9]] },
        { id: 'a4', task: 'OpenAPI and docs for the new 429', files: ['openapi/export.yaml', 'docs/api/export.md'], d: 2600, edits: [['openapi/export.yaml', 29, 2], ['docs/api/export.md', 40, 6]] },
      ],
      tests: ['60 req/min per workspace allowed', '61st request in window gets 429', '429 body carries retry_after seconds', 'limits are per workspace, not per key', 'bucket refills after the window', 'admin exports are exempt', 'fails open and logs if Redis is down', 'OpenAPI documents the 429', 'p95 overhead under 3 ms'],
      deny: { agent: 'a3', file: 'tests/export/ratelimit.spec.ts', q: '429 body: JSON or empty?', a: '@dana: JSON {"retry_after": seconds}' },
      pr: { no: 1285, title: 'Rate-limit the public export API per workspace', plus: 318, minus: 22, files: 11 },
      tierWhy: 'public API surface + new infra dependency (redis)',
      route: 'Tier 2: 1 API code owner + OpenAPI diff check',
      approvals: ['openapi-diff: 1 additive change, 0 breaking', '@dana approved'],
      ship: ['preview pr-1285.northwind.dev healthy', 'canary 5% > 25% > 100% over 40m', '429 rate 0.4%: two known scrapers, expected'],
      run: 'triage agent: 429 spike from ws_7f3 matches API-219, no page',
      learn: 'eval added: export SDK must retry on 429 with retry_after',
      m: { lead: '7h 42m', edits: 0, cost: '$11.80' },
    },
    {
      key: 'AUTH-88', tier: 3, src: 'GitHub Issues', title: 'Add SAML single sign-on for enterprise workspaces',
      criteria: 6, map: '412 files, 3 services',
      slices: [
        { id: 'a1', task: 'SAML metadata and ACS endpoint', files: ['src/auth/saml/acs.ts', 'src/auth/saml/metadata.ts'], d: 5200, edits: [['src/auth/saml/acs.ts', 142, 0], ['src/auth/saml/metadata.ts', 66, 0]] },
        { id: 'a2', task: 'IdP settings screen for workspace owners', files: ['web/settings/sso/IdpForm.tsx'], d: 4600, edits: [['web/settings/sso/IdpForm.tsx', 188, 0]] },
        { id: 'a3', task: 'Just-in-time provisioning with role mapping', files: ['src/auth/provision.ts'], d: 4200, edits: [['src/auth/provision.ts', 97, 12]] },
        { id: 'a4', task: 'SSO-only policy with an owner break-glass login', files: ['src/auth/policy.ts'], d: 3800, edits: [['src/auth/policy.ts', 54, 8]] },
        { id: 'a5', task: 'Audit events for every SSO config change', files: ['src/audit/events.ts'], d: 2800, edits: [['src/audit/events.ts', 31, 2]] },
      ],
      tests: ['valid assertion signs the user in', 'unsigned assertion rejected', 'expired assertion rejected (3m skew)', 'audience mismatch rejected', 'replayed assertion rejected', 'JIT creates member with mapped role', 'SSO-only blocks password login', 'owner keeps break-glass login', 'metadata XML passes schema', 'IdP cert rotation, no downtime', 'audit event on SSO config change', 'XML parser has DTD disabled'],
      deny: null,
      pr: { no: 1279, title: 'SAML SSO for enterprise workspaces', plus: 611, minus: 22, files: 14 },
      tierWhy: 'touches src/auth/** and session handling',
      route: 'Tier 3: 2 auth code owners + security review, human edits expected',
      approvals: ['security review: 1 finding (clock skew 5m > 3m), fixed by @lior', '@lior approved with 2 edits', '@amit approved with 1 edit'],
      ship: ['preview pr-1279.northwind.dev healthy', 'flag sso.saml on for 2 internal workspaces', 'IdP test logins: Okta ok, Entra ID ok'],
      run: 'triage agent: 1 failed login in a test workspace, IdP cert mismatch: config, not code',
      learn: 'semgrep rule added: XML parsers must disable DTD',
      m: { lead: '2d 6h', edits: 3, cost: '$27.90' },
    },
  ];
  const ST = ['spec', 'plan', 'build', 'verify', 'review', 'ship', 'run', 'learn'];

  let cur = 0, speed = 1, steps = [], vnow = 0, last = 0, raf = 0, running = false, total = 1, cells = [];
  const logEl = $('#log');
  let nLog = 0;

  const fmtClock = (frac, lead) => {
    const m = lead.match(/(?:(\d+)d\s*)?(?:(\d+)h\s*)?(?:(\d+)m)?/);
    const mins = (+(m[1] || 0)) * 1440 + (+(m[2] || 0)) * 60 + (+(m[3] || 0));
    const t = Math.round(mins * frac);
    const d = Math.floor(t / 1440), h = Math.floor((t % 1440) / 60), mm = t % 60;
    return `T+${d ? d + 'd ' : ''}${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  };

  const setSt = (name, cls, meta) => {
    const el = $(`.st[data-st="${name}"]`);
    el.classList.remove('run', 'ok', 'hold');
    if (cls) el.classList.add(cls);
    if (meta != null) $('.meta', el).textContent = meta;
    const idx = ST.indexOf(name);
    if (cls === 'ok' || cls === 'run') $('#prog').style.width = `${((idx + (cls === 'ok' ? 1 : 0.5)) / ST.length) * 100}%`;
  };

  const log = (who, msg, cls = '') => {
    if (nLog === 0) logEl.innerHTML = '';
    nLog++;
    const li = document.createElement('li');
    li.className = cls;
    li.innerHTML = `<span class="t">${fmtClock(vnow / total, SPECS[cur].m.lead).replace('T+', '')}</span><span class="w">${who}</span><span class="m"></span>`;
    li.querySelector('.m').textContent = msg;
    logEl.appendChild(li);
    logEl.scrollTop = logEl.scrollHeight;
    $('#log-n').textContent = `${nLog} event${nLog === 1 ? '' : 's'}`;
  };

  const reset = () => {
    cancelAnimationFrame(raf); clearTimeout(raf); running = false; vnow = 0; nLog = 0; cells = [];
    ST.forEach((s) => setSt(s, '', 'waiting'));
    $('#prog').style.width = '0';
    logEl.innerHTML = '<li class="empty">Press <b>Run the line</b>. Events from every station land here.</li>';
    $('#log-n').textContent = '0 events';
    $('#cells').innerHTML = '<div class="out"><p class="waiting">Agents spawn here, one per slice, each in its own git worktree.</p></div>';
    $('#cells-n').textContent = '0 agents';
    $('#tests').hidden = true; $('#tests-l').innerHTML = ''; $('#lockbar').classList.remove('on');
    $('#pr').innerHTML = '<p class="waiting">The PR appears when Verify is green: diff, risk tier, review route and a provenance manifest.</p>';
    $('#pr-state').textContent = 'not yet';
    $('#runm').hidden = true;
    $('#clock').textContent = 'T+00:00 \u00b7 idle';
    $('#run').firstChild.textContent = 'Run the line ';
  };

  const build = (S) => {
    const st = []; let t = 0;
    const at = (dt, fn) => { t += dt; st.push({ at: t, fn }); };
    const tests = S.tests;
    // Spec
    at(200, () => { setSt('spec', 'run', 'parsing'); log('spec', `pulled ${S.key} from ${S.src}`); });
    at(900, () => log('spec', `contract: ${S.criteria} acceptance criteria, out-of-scope listed`));
    at(700, () => { log('spec', 'ambiguity check passed', 'ok'); setSt('spec', 'ok', `${S.criteria} criteria`); });
    // Plan
    at(500, () => { setSt('plan', 'run', 'cutting'); log('plan', `repo map: ${S.map}`); });
    at(1000, () => log('plan', `${S.slices.length} slices, no two touch the same file`));
    at(600, () => { setSt('plan', 'ok', `${S.slices.length} slices`); log('plan', 'plan approved by policy (no forbidden paths)', 'ok'); });
    // Verify first: generate + red + lock
    at(500, () => {
      setSt('verify', 'run', 'writing tests');
      $('#tests').hidden = false; $('#tests-n').textContent = `${tests.length} tests`;
      $('#tests-l').innerHTML = tests.map((x) => `<li class="pend"><span class="s">\u00b7</span><span>${x}</span></li>`).join('');
      log('verify', `${tests.length} tests generated from ${S.criteria} criteria`);
    });
    at(1100, () => { $$('#tests-l li').forEach((li) => { li.className = 'red'; li.firstChild.textContent = '\u00d7'; }); log('verify', `baseline on main: ${tests.length} failing (expected)`, 'bad'); });
    at(800, () => {
      const h = (S.key.length * 2654435761 >>> 0).toString(16).padStart(8, '0');
      $('#lockbar').classList.add('on'); $('#lock-t').textContent = `locked \u00b7 sha256:${h.slice(0, 4)}..${h.slice(-4)} \u00b7 read-only for agents`;
      log('verify', `tests locked sha256:${h.slice(0, 4)}..${h.slice(-4)}`, 'sig');
      setSt('verify', 'hold', 'locked, waiting');
    });
    // Build
    at(500, () => { setSt('build', 'run', `${S.slices.length} agents`); $('#cells').innerHTML = ''; });
    let bStart = t;
    S.slices.forEach((sl, i) => {
      at(i === 0 ? 0 : 350, () => {
        const el = document.createElement('div');
        el.className = 'cell';
        el.innerHTML = `<div class="top"><b>${sl.id}</b><span>wt/${S.key.toLowerCase()}-${sl.id}</span></div><div class="task"></div><div class="bar"><i></i></div><div class="files">${sl.files.join('  ')}</div>`;
        el.querySelector('.task').textContent = sl.task;
        $('#cells').appendChild(el);
        cells.push({ el, s: vnow, e: vnow + sl.d });
        $('#cells-n').textContent = `${i + 1} agent${i ? 's' : ''}`;
        log(`build ${sl.id}`, `worktree wt/${S.key.toLowerCase()}-${sl.id} on branch ls/${S.key.toLowerCase()}/${sl.id}`);
      });
    });
    const spawnEnd = t;
    // edits interleaved
    const evs = [];
    S.slices.forEach((sl, i) => sl.edits.forEach((ed, j) => evs.push({ at: spawnEnd - (S.slices.length - 1 - i) * 350 + (sl.d * (j + 1)) / (sl.edits.length + 1), fn: () => log(`build ${sl.id}`, `edit ${ed[0]}  +${ed[1]} -${ed[2]}`) })));
    if (S.deny) {
      const sl = S.slices.find((x) => x.id === S.deny.agent);
      const base = spawnEnd - (S.slices.length - 1 - S.slices.indexOf(sl)) * 350 + sl.d * 0.55;
      evs.push({ at: base, fn: () => log(`build ${sl.id}`, `edit ${S.deny.file}`) });
      evs.push({ at: base + 250, fn: () => log('verify', `write denied: ${S.deny.file} is locked`, 'bad') });
      evs.push({ at: base + 600, fn: () => log(`build ${sl.id}`, `question posted on ${S.key}: "${S.deny.q}"`, 'sig') });
      evs.push({ at: base + 1500, fn: () => log('spec', `answered by ${S.deny.a}`, 'ok') });
    }
    const buildEnd = Math.max(...S.slices.map((sl, i) => spawnEnd - (S.slices.length - 1 - i) * 350 + sl.d));
    S.slices.forEach((sl, i) => evs.push({ at: spawnEnd - (S.slices.length - 1 - i) * 350 + sl.d, fn: () => log(`build ${sl.id}`, 'slice done, unit tests green, rebased on main', 'ok') }));
    st.push(...evs);
    t = buildEnd + 300;
    at(0, () => { setSt('build', 'ok', `${S.slices.length} slices merged`); log('build', `integrated ${S.slices.length} branches into ls/${S.key.toLowerCase()}`, 'ok'); });
    // Verify run green
    at(400, () => setSt('verify', 'run', 'running locked tests'));
    tests.forEach((x, i) => at(260, () => { const li = $$('#tests-l li')[i]; li.className = 'green'; li.firstChild.textContent = '\u2713'; }));
    at(300, () => { setSt('verify', 'ok', `${tests.length}/${tests.length} green`); log('verify', `${tests.length}/${tests.length} passing, lock intact, 0 test edits`, 'ok'); $('#lockbar').classList.add('on'); });
    // Review
    at(500, () => {
      setSt('review', 'run', `Tier ${S.tier}`);
      log('review', `risk tier ${S.tier}: ${S.tierWhy}`, S.tier === 3 ? 'sig' : '');
      renderPR(S, 'review');
    });
    S.approvals.forEach((a) => at(S.tier === 3 ? 1300 : 1000, () => log('review', a, 'ok')));
    at(500, () => { setSt('review', 'ok', S.tier === 3 ? '2 owners + security' : 'approved'); $('#pr-state').textContent = 'approved'; renderPR(S, 'approved'); });
    // Ship
    at(400, () => setSt('ship', 'run', 'rolling out'));
    S.ship.forEach((x) => at(900, () => log('ship', x, 'ok')));
    at(300, () => { setSt('ship', 'ok', 'merged, 100%'); $('#pr-state').textContent = 'merged'; renderPR(S, 'merged'); });
    // Run + Learn
    at(500, () => { setSt('run', 'run', 'watching'); log('run', 'watching error rate, latency and alerts for 30m'); });
    at(1200, () => { setSt('run', 'ok', 'quiet'); log('run', S.run, 'ok'); });
    at(500, () => { setSt('learn', 'run', 'promoting'); });
    at(900, () => { setSt('learn', 'ok', '+1 rule'); log('learn', S.learn, 'sig'); });
    at(300, () => finish(S));
    return st.sort((a, b) => a.at - b.at);
  };

  const renderPR = (S, state) => {
    const tcls = S.tier === 1 ? ' t1' : '';
    const stLabel = state === 'merged' ? 'merged' : state === 'approved' ? 'approved' : 'open';
    $('#pr').innerHTML = `<div class="pr">
      <div class="hd"><div class="no"><span class="open">${stLabel}</span>#${S.pr.no} \u00b7 ls/${S.key.toLowerCase()} \u2192 main</div><div class="ti"></div></div>
      <dl>
        <dt>spec</dt><dd>${S.key} v2 \u00b7 ${S.criteria} criteria</dd>
        <dt>diff</dt><dd><span class="mono">+${S.pr.plus} -${S.pr.minus} \u00b7 ${S.pr.files} files</span></dd>
        <dt>risk</dt><dd>Tier ${S.tier} \u00b7 <span class="mono">${S.tierWhy}</span></dd>
        <dt>agents</dt><dd><span class="mono">${S.slices.map((s) => s.id).join(' ')}</span> \u00b7 plan + build + review</dd>
        <dt>tests</dt><dd>${S.tests.length} locked \u00b7 <span class="mono">0 edited by agents</span></dd>
        <dt>provenance</dt><dd><span class="mono">manifest.json \u00b7 signed</span></dd>
      </dl>
      <div class="checks"><span>\u2713 ci / unit + integration</span><span>\u2713 verify / ${S.tests.length} locked tests</span><span>\u2713 preview / healthy</span></div>
      <div class="route${tcls}">${S.route}</div></div>`;
    $('#pr .ti').textContent = S.pr.title;
    if (state === 'review') $('#pr-state').textContent = 'in review';
  };

  const finish = (S) => {
    running = false;
    $('#runm').hidden = false;
    $('#m-lead').textContent = S.m.lead; $('#m-edits').textContent = String(S.m.edits);
    $('#m-tests').textContent = `${S.tests.length}/${S.tests.length}`; $('#m-cost').textContent = S.m.cost;
    $('#clock').textContent = `${S.m.lead.replace(/^/, 'T+')} \u00b7 done`;
    $('#run').firstChild.textContent = 'Replay ';
    track('demo_complete', { spec: S.key });
  };

  const loop = () => {
    if (!running) return;
    const ts = performance.now();
    const dt = Math.min(1000, ts - (last || ts)); last = ts;
    vnow += dt * speed;
    while (steps.length && steps[0].at <= vnow) steps.shift().fn();
    cells.forEach((c) => {
      const f = Math.max(0, Math.min(1, (vnow - c.s) / (c.e - c.s)));
      c.el.querySelector('.bar i').style.width = `${f * 100}%`;
      if (f >= 1) c.el.classList.add('ok');
    });
    if (running) $('#clock').textContent = `${fmtClock(Math.min(1, vnow / total), SPECS[cur].m.lead)} \u00b7 running`;
    if (running) raf = document.hidden ? setTimeout(loop, 100) : requestAnimationFrame(loop);
  };

  const run = () => {
    reset();
    steps = build(SPECS[cur]);
    total = steps[steps.length - 1].at;
    running = true; last = 0;
    $('#run').firstChild.textContent = 'Restart ';
    raf = setTimeout(loop, 0);
  };

  $('#run').addEventListener('click', () => run());
  $$('.spec').forEach((b) => b.addEventListener('click', () => {
    cur = +b.dataset.spec;
    $$('.spec').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    track('demo_pick', { spec: SPECS[cur].key });
    run();
  }));
  const setSpeed = (v) => { speed = v; $('#speed1').setAttribute('aria-pressed', String(v === 1)); $('#speed4').setAttribute('aria-pressed', String(v === 4)); };
  $('#speed1').addEventListener('click', () => setSpeed(1));
  $('#speed4').addEventListener('click', () => setSpeed(4));
  reset();

  // Deep link: /demo (optionally ?spec=0..2) scrolls to the room and runs it.
  if (/^\/demo\/?$/.test(location.pathname)) {
    const s = parseInt(params.get('spec') || '0', 10);
    if (s >= 0 && s < SPECS.length) { cur = s; $$('.spec').forEach((x, i) => x.setAttribute('aria-pressed', String(i === s))); }
    addEventListener('load', () => { $('#demo').scrollIntoView({ behavior: 'auto', block: 'start' }); setTimeout(run, 400); });
  } else {
    // Autoplay once when the room scrolls into view.
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting && !running && nLog === 0) { run(); io.disconnect(); } }, { threshold: 0.35 });
    io.observe($('#room'));
  }
})();
