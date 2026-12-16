// Linesmith site worker: static assets + waitlist API on Workers KV.
// KV layout
//   s:<emailHash>  -> JSON entry, metadata {ts, refs}
//   c:<refCode>    -> emailHash
//   rl:<ipHash>:<hourBucket> -> count (TTL 2h)
const REF_BONUS = 5;           // each referral jumps you this many places
const RL_PER_HOUR = 6;         // signups per IP per hour
const SIZES = ['1-9', '10-49', '50-99', '100-200', '200+'];
const ROLES = ['Engineering manager', 'Staff / principal engineer', 'CTO / VP Engineering', 'Software engineer', 'Platform / DevEx', 'Product', 'Other'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    try {
      if (p === '/api/waitlist' && request.method === 'POST') return await signup(request, env, url);
      if (p === '/api/waitlist' && request.method === 'OPTIONS') return new Response(null, { status: 204 });
      if (p === '/api/stats') return await stats(env);
      if (p === '/api/status') return await status(env, url);
      if (p === '/api/admin/export') return await adminExport(request, env, url);
      if (p === '/api/admin/entry' && request.method === 'DELETE') return await adminDelete(request, env, url);
      if (p.startsWith('/api/')) return json({ error: 'not_found' }, 404);
      if (p === '/demo' || p === '/demo/') {
        const r = await env.ASSETS.fetch(new Request(new URL('/', url), request));
        return new Response(r.body, { status: 200, headers: r.headers });
      }
      return env.ASSETS.fetch(request);
    } catch (e) {
      return json({ error: 'server_error' }, 500);
    }
  },
};

function json(obj, status = 200, extra = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });
}

async function sha256(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function refCode() {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  const b = crypto.getRandomValues(new Uint8Array(7));
  return [...b].map((x) => alphabet[x % alphabet.length]).join('');
}

const clean = (v, n) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n) : '');
const EMAIL_RE = /^[^\s@<>()",;:]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,24}$/i;

async function listEntries(env) {
  const out = [];
  let cursor;
  do {
    const r = await env.WAITLIST.list({ prefix: 's:', cursor, limit: 1000 });
    for (const k of r.keys) out.push({ key: k.name, ts: k.metadata?.ts ?? 0, refs: k.metadata?.refs ?? 0 });
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  return out;
}

// Base order = signup time; each referral moves you REF_BONUS places up.
function rank(entries) {
  const base = [...entries].sort((a, b) => a.ts - b.ts);
  base.forEach((e, i) => (e.eff = i - REF_BONUS * e.refs));
  base.sort((a, b) => a.eff - b.eff || a.ts - b.ts);
  const pos = new Map();
  base.forEach((e, i) => pos.set(e.key, i + 1));
  return pos;
}

async function positionOf(env, key) {
  const entries = await listEntries(env);
  if (!entries.find((e) => e.key === key)) entries.push({ key, ts: Date.now(), refs: 0 }); // list is eventually consistent
  return { position: rank(entries).get(key), total: entries.length };
}

async function signup(request, env, url) {
  let body;
  const ct = request.headers.get('content-type') || '';
  if (ct.includes('application/json')) body = await request.json().catch(() => ({}));
  else body = Object.fromEntries(await request.formData().catch(() => new FormData()));

  // Honeypot: bots fill the hidden "website" field. Pretend success, store nothing.
  if (clean(body.website, 200)) return json({ ok: true, position: null, total: null, code: null });

  const email = clean(body.email, 254).toLowerCase();
  if (!EMAIL_RE.test(email)) return json({ error: 'invalid_email', message: 'That email doesn\u2019t look right.' }, 400);
  const company = clean(body.company, 120);
  const size = SIZES.includes(body.size) ? body.size : '';
  const role = ROLES.includes(body.role) ? body.role : clean(body.role, 60);
  const automate = clean(body.automate, 600);
  const ref = clean(body.ref, 16).toLowerCase().replace(/[^a-z0-9]/g, '');

  // Rate limit per IP (hashed, never stored raw).
  const ip = request.headers.get('cf-connecting-ip') || '0.0.0.0';
  const ipHash = (await sha256((env.IP_SALT || 'salt') + ip)).slice(0, 24);
  const bucket = Math.floor(Date.now() / 3600000);
  const rlKey = `rl:${ipHash}:${bucket}`;
  const used = parseInt((await env.WAITLIST.get(rlKey)) || '0', 10);
  if (used >= RL_PER_HOUR) return json({ error: 'rate_limited', message: 'Too many signups from this network. Try again in an hour.' }, 429);
  await env.WAITLIST.put(rlKey, String(used + 1), { expirationTtl: 7200 });

  const h = await sha256(email);
  const key = `s:${h}`;
  const existing = await env.WAITLIST.get(key, 'json');
  if (existing) {
    const { position, total } = await positionOf(env, key);
    return json({ ok: true, existing: true, position, total, code: existing.code, refs: existing.refs || 0 });
  }

  let code = refCode();
  for (let i = 0; i < 3 && (await env.WAITLIST.get(`c:${code}`)); i++) code = refCode();

  // Credit the referrer (not yourself).
  let referredBy = '';
  if (ref) {
    const rh = await env.WAITLIST.get(`c:${ref}`);
    if (rh && rh !== h) {
      const r = await env.WAITLIST.getWithMetadata(`s:${rh}`, 'json');
      if (r.value) {
        r.value.refs = (r.value.refs || 0) + 1;
        await env.WAITLIST.put(`s:${rh}`, JSON.stringify(r.value), { metadata: { ts: r.value.ts, refs: r.value.refs } });
        referredBy = ref;
      }
    }
  }

  const ts = Date.now();
  const entry = {
    email, company, size, role, automate, code, referred_by: referredBy, refs: 0, ts,
    created_at: new Date(ts).toISOString(),
    country: request.cf?.country || request.headers.get('cf-ipcountry') || '',
    ua: clean(request.headers.get('user-agent') || '', 300),
    ip_hash: ipHash,
  };
  await env.WAITLIST.put(key, JSON.stringify(entry), { metadata: { ts, refs: 0 } });
  await env.WAITLIST.put(`c:${code}`, h);
  const { position, total } = await positionOf(env, key);
  return json({ ok: true, position, total, code, refs: 0 });
}

async function stats(env) {
  const entries = await listEntries(env);
  return json({ teams: entries.length }, 200, { 'cache-control': 'public, max-age=30' });
}

// Lets a signed-up visitor refresh their place by referral code (shows referral gains).
async function status(env, url) {
  const code = clean(url.searchParams.get('code') || '', 16).toLowerCase();
  const h = code && (await env.WAITLIST.get(`c:${code}`));
  if (!h) return json({ error: 'unknown_code' }, 404);
  const e = await env.WAITLIST.get(`s:${h}`, 'json');
  const { position, total } = await positionOf(env, `s:${h}`);
  return json({ position, total, code, refs: e?.refs || 0 });
}

function authed(request, env, url) {
  const t = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '') || url.searchParams.get('token') || '';
  if (!env.ADMIN_TOKEN || t.length !== env.ADMIN_TOKEN.length) return false;
  let d = 0;
  for (let i = 0; i < t.length; i++) d |= t.charCodeAt(i) ^ env.ADMIN_TOKEN.charCodeAt(i);
  return d === 0;
}

async function adminExport(request, env, url) {
  if (!authed(request, env, url)) return json({ error: 'unauthorized' }, 401);
  const entries = await listEntries(env);
  const pos = rank(entries);
  const cols = ['position', 'email', 'company', 'size', 'role', 'automate', 'code', 'referred_by', 'refs', 'created_at', 'country', 'ua'];
  const esc = (v) => {
    let s = v == null ? '' : String(v);
    if (/^[=+\-@]/.test(s)) s = "'" + s; // no formula injection in spreadsheets
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const rows = [cols.join(',')];
  const full = await Promise.all(entries.map(async (e) => ({ ...(await env.WAITLIST.get(e.key, 'json')), position: pos.get(e.key) })));
  full.sort((a, b) => a.position - b.position);
  for (const r of full) rows.push(cols.map((c) => esc(r[c])).join(','));
  return new Response(rows.join('\n') + '\n', {
    headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="linesmith-waitlist.csv"', 'cache-control': 'no-store' },
  });
}

async function adminDelete(request, env, url) {
  if (!authed(request, env, url)) return json({ error: 'unauthorized' }, 401);
  const email = clean(url.searchParams.get('email') || '', 254).toLowerCase();
  const h = await sha256(email);
  const e = await env.WAITLIST.get(`s:${h}`, 'json');
  if (!e) return json({ ok: false, error: 'not_found' }, 404);
  if (e.referred_by) {
    const rh = await env.WAITLIST.get(`c:${e.referred_by}`);
    const r = rh && (await env.WAITLIST.get(`s:${rh}`, 'json'));
    if (r) {
      r.refs = Math.max(0, (r.refs || 0) - 1);
      await env.WAITLIST.put(`s:${rh}`, JSON.stringify(r), { metadata: { ts: r.ts, refs: r.refs } });
    }
  }
  await env.WAITLIST.delete(`s:${h}`);
  await env.WAITLIST.delete(`c:${e.code}`);
  return json({ ok: true, deleted: email });
}
