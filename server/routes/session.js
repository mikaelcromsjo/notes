const crypto = require('crypto');
const express = require('express');
const db = require('../db');
const sessions = require('../sessions');
const authBackend = require('../auth-backend');
const { ensureWidgetToken, ensureCalendarToken } = require('../widget-token');
const encryption = require('../encryption');
const phone = require('../../public/phone.js');

const router = express.Router();

const LEGACY_COOKIE = 'nico_uid';

// Current user for the session cookie, or { user: null } when signed out.
// Also hands back the widget feed token, minting one on first read.
router.get('/', (req, res) => {
  // auth: which login the sign-in screen shows (server/auth-backend.js)
  if (!req.userId) return res.json({ user: null, auth: authBackend.publicInfo() });
  const user = db
    .prepare('SELECT id, email, calendar_fetched_at, phone_country FROM users WHERE id = ?')
    .get(req.userId);
  if (!user) return res.json({ user: null, auth: authBackend.publicInfo() });

  res.json({
    user: { id: user.id, email: user.email },
    widgetToken: ensureWidgetToken(user.id),
    // Calendar subscription feed (routes/calendar.js). calendarFetchedAt =
    // when a calendar app last polled it — the client's "is it set up" signal.
    calendarToken: ensureCalendarToken(user.id),
    calendarFetchedAt: user.calendar_fetched_at || null,
    // Not secret — see server/encryption.js. Lets the client know on boot
    // whether this account's note content is ciphertext, and (if so) whether
    // *this* device still needs the recovery key re-entered to unlock it.
    encryption: encryption.getPrefs(db, user.id),
    // Country code a contact's phone number is read against when it was typed
    // without one (public/phone.js). null = never picked, so the client offers
    // its own locale guess and the server falls back to phone.DEFAULT_DIAL.
    phoneCountry: user.phone_country || null,
  });
});

// Rotate the widget feed token — the previous value stops working immediately.
// Use this if the URL (which carries the token as a query param) has leaked.
router.post('/widget-token', (req, res) => {
  if (!req.userId) return res.status(401).json({ error: 'no active session' });
  const token = crypto.randomBytes(24).toString('hex');
  db.prepare('UPDATE users SET widget_token = ? WHERE id = ?').run(token, req.userId);
  res.json({ widgetToken: token });
});

// Revoke the widget feed token. GET /api/session mints a fresh one on next read.
router.delete('/widget-token', (req, res) => {
  if (!req.userId) return res.status(401).json({ error: 'no active session' });
  db.prepare('UPDATE users SET widget_token = NULL WHERE id = ?').run(req.userId);
  res.status(204).end();
});

// Rotate the calendar feed token — every existing subscription stops updating
// (the calendar keeps its last copy) and has to be re-added with the new URL.
router.post('/calendar-token', (req, res) => {
  if (!req.userId) return res.status(401).json({ error: 'no active session' });
  const token = crypto.randomBytes(24).toString('hex');
  db.prepare('UPDATE users SET calendar_token = ?, calendar_fetched_at = NULL WHERE id = ?').run(
    token,
    req.userId
  );
  res.json({ calendarToken: token });
});

// Default country dial code for contact phone numbers (Settings -> Account ->
// Phone numbers). Only changes what *new* numbers typed without a country code
// become — contacts already stored keep their own.
router.post('/phone-country', (req, res) => {
  if (!req.userId) return res.status(401).json({ error: 'no active session' });
  const raw = String((req.body && req.body.phoneCountry) || '').trim();
  const dial = raw ? phone.dialCode(raw) : '';
  if (!phone.DIALS.has(dial)) return res.status(400).json({ error: 'unknown country code' });
  db.prepare('UPDATE users SET phone_country = ? WHERE id = ?').run(dial, req.userId);
  res.json({ phoneCountry: dial });
});

// Legacy unauthenticated "log in with just an email" — removed. A session is
// now only minted by the magic-link callback (POST /api/auth/request-link ->
// GET /api/auth/callback). Kept as a 410 so any stale client gets a clear
// signal instead of a silent failure.
router.post('/', (req, res) => {
  res
    .status(410)
    .json({ error: 'use POST /api/auth/request-link', endpoint: '/api/auth/request-link' });
});

router.delete('/', (req, res) => {
  sessions.destroy(req.sessionId);
  res.clearCookie(sessions.SESSION_COOKIE, { path: '/' });
  res.clearCookie(LEGACY_COOKIE, { path: '/' });
  res.status(204).end();
});

module.exports = router;
