// Who may log in, and how. The only place that knows. Two backends, picked by AUTH_BACKEND:
//
//   local      (default) a mailed magic link to any address (routes/auth.js /request-link);
//              the first login creates the account. Standalone installs and this server.
//   appsystem  appsystem on the same install is the login (its routers/sso.py): the login
//              button goes to APPSYSTEM_URL/sso/authorize, back to /api/auth/appsystem/callback
//              with a one-time code, redeemed over appsystem's /_svc/. Mailed links are off.
//              Org admins manage people in appsystem; someone removed there loses their notes
//              sessions at the next re-check (RECHECK_MS).
//
// appsystem needs: APPSYSTEM_URL (what the browser opens, e.g. https://system.example.com),
// APPSYSTEM_SVC_URL (default http://127.0.0.1:8070/_svc), APPSYSTEM_SVC_TOKEN (principal
// service:<app>, scope read, limit app=<app>), APPSYSTEM_APP (default notes; must be in
// appsystem's SSO_APPS with this app's callback URL), optional APPSYSTEM_LABEL (button text).
//
// Plan: /srv/apps/appsystem/docs/SUITE_PLAN.md, step 3. Same shape as video's
// shared/auth/access.js.

const db = require('./db');
const sessions = require('./sessions');

const RECHECK_MS = 15 * 60 * 1000;

// Read at call time, like video's access.js: tests and scripts set env after require.
function backend() {
  const b = (process.env.AUTH_BACKEND || 'local').toLowerCase();
  if (!['local', 'appsystem'].includes(b)) throw new Error(`AUTH_BACKEND must be local or appsystem, not ${b}`);
  return b;
}

function config() {
  const url = process.env.APPSYSTEM_URL;
  const token = process.env.APPSYSTEM_SVC_TOKEN;
  if (!url || !token) throw new Error('AUTH_BACKEND=appsystem needs APPSYSTEM_URL and APPSYSTEM_SVC_TOKEN');
  return {
    url: url.replace(/\/+$/, ''),
    svc: (process.env.APPSYSTEM_SVC_URL || 'http://127.0.0.1:8070/_svc').replace(/\/+$/, ''),
    token,
    app: process.env.APPSYSTEM_APP || 'notes',
  };
}

// What the login screen needs (GET /api/session when signed out).
function publicInfo() {
  const b = backend();
  return b === 'appsystem' ? { backend: b, label: process.env.APPSYSTEM_LABEL || 'Sign in with your organisation' } : { backend: b };
}

function authorizeUrl(state) {
  const { url, app } = config();
  return `${url}/sso/authorize?${new URLSearchParams({ app, state })}`;
}

// → { status, body }; throws when appsystem cannot be reached.
async function svc(pathAndQuery, init = {}) {
  const { svc: base, token } = config();
  const res = await fetch(`${base}${pathAndQuery}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(5000),
  });
  return { status: res.status, body: await res.json().catch(() => ({})) };
}

// The identity for a callback code, or null (bad, used or expired code; not a member).
async function redeem(code) {
  const r = await svc('/sso/redeem', { method: 'POST', body: JSON.stringify({ code }) });
  if (r.status === 404) return null;
  if (r.status !== 200) throw new Error(`appsystem ${r.status}: ${r.body.error || 'error'}`);
  return r.body;
}

const setTenant = db.prepare('UPDATE users SET appsystem_tenant = ? WHERE id = ?');
const getUser = db.prepare('SELECT email, appsystem_tenant FROM users WHERE id = ?');
const lastCheck = new Map(); // userId -> ms; in memory, so a restart re-checks everyone once

function remember(userId, identity) {
  setTenant.run(identity.tenant.slug, userId);
  lastCheck.set(userId, Date.now());
}

// Called for every signed-in request (index.js resolveSession); does nothing in local mode,
// otherwise at most every RECHECK_MS per user, in the background. Still a member → nothing;
// gone from the tenant (404) → every session of the user ends. appsystem unreachable → logged,
// sessions kept: a login needs appsystem, staying logged in does not.
function recheck(userId) {
  if (backend() !== 'appsystem') return;
  const now = Date.now();
  if (now - (lastCheck.get(userId) || 0) < RECHECK_MS) return;
  lastCheck.set(userId, now);
  const u = getUser.get(userId);
  if (!u) return;
  if (!u.appsystem_tenant) {
    // Signed in before AUTH_BACKEND=appsystem: never vouched for by appsystem
    sessions.destroyAll(userId);
    console.log(`[auth] user ${userId} has no appsystem login; sessions ended`);
    return;
  }
  svc(`/sso/user?${new URLSearchParams({ email: u.email, tenant: u.appsystem_tenant })}`)
    .then((r) => {
      if (r.status === 404) {
        sessions.destroyAll(userId);
        console.log(`[auth] ${u.email} is no longer in appsystem tenant ${u.appsystem_tenant}; sessions ended`);
      } else if (r.status !== 200) {
        console.error(`[auth] appsystem re-check for user ${userId}: ${r.status} ${r.body.error || ''}`);
      }
    })
    .catch((err) => console.error(`[auth] appsystem re-check for user ${userId} failed: ${err.message}`));
}

module.exports = { backend, publicInfo, authorizeUrl, redeem, remember, recheck };
