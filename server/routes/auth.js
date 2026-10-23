const crypto = require('crypto');
const express = require('express');
const db = require('../db');
const sessions = require('../sessions');
const mailer = require('../mailer');
const authBackend = require('../auth-backend');
const { seedSampleGraph } = require('../onboarding');

const router = express.Router();

const LEGACY_COOKIE = 'nico_uid';
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const TOKEN_TTL_MS = 15 * 60 * 1000;

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

// Pin the link base with PUBLIC_ORIGIN behind a proxy; else trust forwarded
// headers (mirrors server/routes/widget.js).
function originFor(req) {
  if (process.env.PUBLIC_ORIGIN) return process.env.PUBLIC_ORIGIN.replace(/\/+$/, '');
  const proto = req.headers['x-forwarded-proto'] || req.protocol;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return `${proto}://${host}`;
}

// --- tiny in-memory rate limiter (resets on restart; one box) ---
const hits = new Map(); // key -> [timestamps]
function rateLimited(key, max, windowMs) {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(key, arr);
  return arr.length > max;
}

const insertToken = db.prepare(
  `INSERT INTO login_tokens (token_hash, email, created_at, expires_at)
   VALUES (?, ?, ?, ?)`
);
const findToken = db.prepare(
  'SELECT token_hash, email, expires_at, consumed_at, purpose FROM login_tokens WHERE token_hash = ?'
);
const consumeToken = db.prepare(
  'UPDATE login_tokens SET consumed_at = ? WHERE token_hash = ? AND consumed_at IS NULL'
);
const purgeTokens = db.prepare(
  "DELETE FROM login_tokens WHERE expires_at < ? OR consumed_at IS NOT NULL"
);

router.post('/request-link', async (req, res) => {
  if (authBackend.backend() !== 'local') return res.status(403).json({ error: 'sign in through your organisation' });
  const email = String((req.body && req.body.email) || '').trim().toLowerCase();
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';

  // Uniform response — never reveal whether the address is known or was sent.
  const ok = () => res.status(202).json({ ok: true });

  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'a valid email is required' });
  if (rateLimited(`ip:${ip}`, 12, 10 * 60 * 1000)) return ok();
  if (rateLimited(`em:${email}`, 4, 10 * 60 * 1000)) return ok();

  try {
    purgeTokens.run(new Date().toISOString());
  } catch {
    /* best effort */
  }

  const token = crypto.randomBytes(32).toString('base64url');
  const nowMs = Date.now();
  insertToken.run(
    sha256(token),
    email,
    new Date(nowMs).toISOString(),
    new Date(nowMs + TOKEN_TTL_MS).toISOString()
  );

  const link = `${originFor(req)}/api/auth/callback?token=${token}`;
  const subject = 'Your login link';
  const text = `Click to sign in:\n${link}\n\nThis link expires in 15 minutes. If you didn't request it, ignore this email.`;
  const html = `<!doctype html><html><body style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#f4f5f7;padding:24px;color:#1c1e21">
<div style="max-width:520px;margin:auto;background:#fff;border:1px solid #e2e4e9;border-radius:12px;padding:28px;text-align:center">
<h2 style="margin:0 0 12px">Sign in</h2>
<p style="font-size:15px;line-height:1.5;margin:0 0 20px">Click the button to sign in to your notes.</p>
<p style="margin:0 0 20px"><a href="${link}" style="display:inline-block;background:#4f6df5;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-weight:600">Sign in</a></p>
<p style="font-size:12px;color:#767a82;margin:0">This link expires in 15 minutes. If you didn't request it, ignore this email.</p>
</div></body></html>`;

  try {
    if (mailer.configured()) {
      await mailer.sendMail({ to: email, subject, text, html });
    } else {
      console.log(`[auth] mailer not configured — login link for ${email}: ${link}`);
    }
  } catch (err) {
    console.error('[auth] failed to send login link:', err && err.message);
  }

  return ok();
});

router.get('/callback', (req, res) => {
  const token = String(req.query.token || '');
  const fail = () => res.redirect('/?login=invalid');
  if (!token) return fail();

  const row = findToken.get(sha256(token));
  if (!row || row.consumed_at || (row.purpose || 'login') !== 'login') return fail();
  if (Date.parse(row.expires_at) < Date.now()) return fail();

  const consumed = consumeToken.run(new Date().toISOString(), row.token_hash);
  if (consumed.changes !== 1) return fail(); // lost a race

  signIn(req, res, row.email);
});

// Find-or-create the user by email, start a session, go to the app. Returns the user id.
function signIn(req, res, email, { redirect = '/' } = {}) {
  let user = db.prepare('SELECT id, email FROM users WHERE email = ?').get(email);
  let isNew = false;
  if (!user) {
    const info = db.prepare('INSERT INTO users (email) VALUES (?)').run(email);
    user = { id: info.lastInsertRowid, email };
    isNew = true;
    seedSampleGraph(user.id);
  }

  const sessionId = sessions.create(user.id, req);
  res.cookie(sessions.SESSION_COOKIE, sessionId, sessions.COOKIE_OPTS);
  res.clearCookie(LEGACY_COOKIE, { path: '/' });
  res.redirect(isNew && redirect === '/' ? '/?fresh=1' : redirect);
  return user.id;
}

// --- AUTH_BACKEND=appsystem (server/auth-backend.js) ---
// state: a nonce in a short-lived cookie, echoed back by appsystem, so a callback this browser
// did not start is refused. ?next= (a local path) survives the round trip in the same cookie.
const STATE_COOKIE = 'nico_sso';
const STATE_OPTS = { ...sessions.COOKIE_OPTS, maxAge: 10 * 60 * 1000, path: '/api/auth/appsystem' };

router.get('/appsystem/start', (req, res) => {
  if (authBackend.backend() !== 'appsystem') return res.redirect('/');
  const state = crypto.randomBytes(24).toString('base64url');
  const next = String(req.query.next || '');
  const local = next.startsWith('/') && !next.startsWith('//') ? next : '/';
  res.cookie(STATE_COOKIE, JSON.stringify({ state, next: local }), STATE_OPTS);
  res.redirect(authBackend.authorizeUrl(state));
});

router.get('/appsystem/callback', (req, res, next) => appsystemCallback(req, res).catch(next));

async function appsystemCallback(req, res) {
  const fail = () => res.redirect('/?login=invalid');
  if (authBackend.backend() !== 'appsystem') return fail();
  let saved = {};
  try {
    saved = JSON.parse(cookieValue(req, STATE_COOKIE) || '{}');
  } catch {
    /* treated as missing */
  }
  res.clearCookie(STATE_COOKIE, { path: STATE_OPTS.path });
  const state = String(req.query.state || '');
  if (!saved.state || !state || saved.state.length !== state.length ||
      !crypto.timingSafeEqual(Buffer.from(saved.state), Buffer.from(state))) return fail();

  let identity;
  try {
    identity = await authBackend.redeem(String(req.query.code || ''));
  } catch (err) {
    console.error('[auth] appsystem login failed:', err.message);
    return res.redirect('/?login=unavailable');
  }
  if (!identity || !identity.email) return fail();
  const userId = signIn(req, res, String(identity.email).toLowerCase(), { redirect: saved.next || '/' });
  authBackend.remember(userId, identity);
  console.log(`[auth] appsystem login: ${identity.email} (tenant ${identity.tenant.slug})`);
}

function cookieValue(req, name) {
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}

// --- Session management ("signed-in devices" / log out everywhere) ---------
// Mounted above the cookie gate, so guard on req.userId (set by resolveSession).
// The raw session id is the auth secret and is never sent to the client — each
// row is addressed by a short hash of it.
const publicSid = (id) => sha256(id).slice(0, 16);

router.get('/sessions', (req, res) => {
  if (!req.userId) return res.status(401).json({ error: 'no active session' });
  const rows = sessions.list(req.userId).map((s) => ({
    sid: publicSid(s.id),
    current: s.id === req.sessionId,
    created_at: s.created_at,
    last_seen_at: s.last_seen_at,
    expires_at: s.expires_at,
    ua: s.ua || null,
  }));
  res.json({ sessions: rows });
});

// Revoke every other session for this user; the caller's stays live.
router.delete('/sessions', (req, res) => {
  if (!req.userId) return res.status(401).json({ error: 'no active session' });
  sessions.destroyOthers(req.userId, req.sessionId);
  res.status(204).end();
});

router.delete('/sessions/:sid', (req, res) => {
  if (!req.userId) return res.status(401).json({ error: 'no active session' });
  const sid = String(req.params.sid || '');
  const row = sessions.list(req.userId).find((s) => publicSid(s.id) === sid);
  if (!row) return res.status(404).json({ error: 'session not found' });
  sessions.destroy(row.id);
  if (row.id === req.sessionId) res.clearCookie(sessions.SESSION_COOKIE, { path: '/' });
  res.status(204).end();
});

module.exports = router;
