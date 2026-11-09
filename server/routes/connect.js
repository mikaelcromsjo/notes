// "Connect <app> to my notes": the user approves in the browser, the app's server trades a one-time code for a
// token. No pasting. The token lands in app_connections (db.js) and is accepted by routes/svc.js with the scopes
// below and the user's personal notes. Only apps listed here, only to the return addresses listed in
// CONNECT_APPSYSTEM_ORIGINS (comma separated origins; default https://system.ia-ai.se).
//   GET  /connect/appsystem?return=<url>&state=<s>  the approval page (needs the notes login)
//   POST /connect/appsystem                         approve -> 303 to <return>?code=&state=
//   POST /connect/exchange {code}                   the app's server -> { token }  (code: once, 60 s)
const crypto = require('crypto');
const express = require('express');
const db = require('../db');
const sessions = require('../sessions');
const { sha256 } = require('../svc-auth');

const router = express.Router();
const APPS = {
  appsystem: {
    label: 'Appsystem',
    scopes: ['read', 'write'],
    origins: (process.env.CONNECT_APPSYSTEM_ORIGINS || 'https://system.ia-ai.se').split(',').map((s) => s.trim()).filter(Boolean),
  },
};
const CODE_MS = 60 * 1000;
const codes = new Map(); // code -> { userId, app, exp }

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function page(res, status, body) {
  res
    .status(status)
    .set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY' })
    .send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Connect to notes</title><body style="font-family:system-ui;max-width:28rem;margin:3rem auto;padding:0 1rem">${body}</body>`);
}

function userOf(req) {
  const m = /(?:^|;\s*)nico_sess=([^;]+)/.exec(req.headers.cookie || '');
  const sess = m ? sessions.resolve(decodeURIComponent(m[1])) : null;
  return sess ? sess.user_id : null;
}

function target(app, ret, state) {
  let u;
  try {
    u = new URL(String(ret));
  } catch {
    return null;
  }
  if (!app.origins.includes(u.origin) || typeof state !== 'string' || state.length < 8 || state.length > 200) return null;
  return u;
}

router.post('/exchange', express.json(), (req, res) => {
  const { code } = req.body || {};
  const row = typeof code === 'string' ? codes.get(code) : null;
  codes.delete(code);
  for (const [k, v] of codes) if (v.exp < Date.now()) codes.delete(k);
  if (!row || row.exp < Date.now()) return res.status(400).json({ error: 'invalid or expired code' });
  const app = APPS[row.app];
  const token = crypto.randomBytes(32).toString('base64url');
  const now = new Date().toISOString();
  db.transaction(() => {
    db.prepare('UPDATE app_connections SET revoked_at = ? WHERE user_id = ? AND app = ? AND revoked_at IS NULL').run(now, row.userId, row.app);
    db.prepare('INSERT INTO app_connections (user_id, app, hash, scopes, created_at) VALUES (?, ?, ?, ?, ?)').run(
      row.userId, row.app, sha256(token), app.scopes.join(','), now
    );
  })();
  res.set('Cache-Control', 'no-store').json({ token });
});

router.get('/:app', (req, res) => {
  const app = APPS[req.params.app];
  if (!app) return res.status(404).end();
  const dest = target(app, req.query.return, req.query.state);
  if (!dest) return page(res, 400, '<p>This connection link is not valid.</p>');
  if (!userOf(req)) {
    return page(res, 200, `<h2>Connect ${esc(app.label)}</h2><p>Log in to notes first, then open the connect button in ${esc(app.label)} again.</p><p><a href="/">Open notes</a></p>`);
  }
  page(
    res,
    200,
    `<h2>Connect ${esc(app.label)}</h2>
<p>${esc(app.label)} (${esc(dest.host)}) will be able to <b>read your notes' contacts</b> and <b>add contacts</b> to your personal notes. It does not see anything else you write, and you can disconnect it in ${esc(app.label)}.</p>
<form method="post" action="/connect/${esc(req.params.app)}">
<input type="hidden" name="return" value="${esc(req.query.return)}"><input type="hidden" name="state" value="${esc(req.query.state)}">
<button style="font-size:1rem;padding:.6rem 1.2rem">Allow</button> <a href="${esc(dest.origin)}">Cancel</a></form>`
  );
});

router.post('/:app', express.urlencoded({ extended: false }), (req, res) => {
  const app = APPS[req.params.app];
  if (!app) return res.status(404).end();
  const userId = userOf(req);
  const dest = target(app, req.body.return, req.body.state);
  const origin = req.headers.origin;
  if (!userId || !dest || (origin && origin !== `${req.protocol}://${req.get('host')}` && origin !== 'null')) {
    return page(res, 400, '<p>This connection link is not valid.</p>');
  }
  const code = crypto.randomBytes(32).toString('base64url');
  codes.set(code, { userId, app: req.params.app, exp: Date.now() + CODE_MS });
  dest.searchParams.set('code', code);
  dest.searchParams.set('state', req.body.state);
  res.redirect(303, dest.toString());
});

module.exports = router;
