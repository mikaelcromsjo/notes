#!/usr/bin/env node
/* Get into the demo account without waiting for a magic-link email.
 *
 *   node tools/demo-seed/access.js login [n]   # n single-use sign-in links (default 1)
 *   node tools/demo-seed/access.js preview     # a public read-only link to the root note
 *
 * `login` writes a row to login_tokens exactly as routes/auth.js would — the
 * table stores only sha256(secret), so the link printed here is the only copy.
 * It signs in as the demo user and nothing is emailed. `preview` mints the same
 * read-only token the app's "Preview link" action makes (server/shares.js):
 * no account needed, and it covers the root note and everything under it.
 */
const crypto = require('crypto');
const H = require('./lib.js');

const ORIGIN = process.env.PUBLIC_ORIGIN || 'https://notes.ia-ai.se';
const cmd = process.argv[2] || 'login';
const sha256 = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');

if (cmd === 'login') {
  const count = Math.max(1, Math.min(10, Number(process.argv[3]) || 1));
  const days = Number(process.env.TOKEN_DAYS) || 30;
  const now = new Date().toISOString();
  const expires = new Date(Date.now() + days * 864e5).toISOString();
  const ins = H.db.prepare(
    'INSERT INTO login_tokens (token_hash, email, created_at, expires_at) VALUES (?, ?, ?, ?)'
  );
  H.db.transaction(() => {
    for (let i = 0; i < count; i++) {
      const token = crypto.randomBytes(32).toString('base64url');
      ins.run(sha256(token), H.DEMO_EMAIL, now, expires);
      console.log(`${ORIGIN}/api/auth/callback?token=${token}`);
    }
  })();
  console.log(`\nOne use each, valid until ${expires.slice(0, 10)}. The session it opens lasts 60 days.`);
} else if (cmd === 'preview') {
  const root = H.db.prepare('SELECT root_note_id AS id FROM users WHERE id = ?').get(H.UID);
  const noteId = Number(process.argv[3]) || root.id;
  if (!noteId) throw new Error('no root note set — pass a note id');
  const existing = H.db.prepare('SELECT token FROM note_preview_tokens WHERE note_id = ?').get(noteId);
  const token = existing ? existing.token : crypto.randomBytes(24).toString('hex');
  if (!existing) {
    H.db.prepare(
      'INSERT INTO note_preview_tokens (note_id, user_id, token, created_at) VALUES (?, ?, ?, ?)'
    ).run(noteId, H.UID, token, new Date().toISOString());
  }
  const { title } = H.db.prepare('SELECT title FROM notes WHERE id = ?').get(noteId);
  console.log(`${ORIGIN}/space-view.html?preview=${token}`);
  console.log(`\nRead-only, no sign-in: "${title}" and everything under it.`);
  console.log('Delete the note_preview_tokens row to revoke it.');
} else {
  console.error('usage: access.js login [n] | access.js preview [noteId]');
  process.exit(1);
}
