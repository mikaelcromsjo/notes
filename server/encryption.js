// Pure logic for the account's zero-knowledge note-content encryption —
// docs/plan/08-offline-privacy.md §3.3/§3.4. The server never sees a
// plaintext recovery key or the derived AES key, and never encrypts or
// decrypts anything itself: it only stores/returns whatever bytes the client
// hands it (salt, iteration count, ciphertext). All crypto happens in
// public/crypto.js.
//
// Two account-level flags plus one per-note flag:
//   enc_salt / enc_iterations — set once, at the "Set up encryption" ceremony
//     (milestone 3). Not secret (a KDF salt/work-factor is meant to be
//     public); this alone encrypts nothing. Having a salt is what makes
//     *any* encryption possible for the account, per-note or account-wide.
//   notes.encrypted — the per-note lock (docs/encryption.md): 1 means this
//     one note's `content` is ciphertext. Set by setNote() below, from the
//     card menu's 🔒 action, on an account that has a salt. This is the
//     normal, partial state — most notes plaintext, a few locked.
//   enc_enabled_at — set once the one-time re-encryption migration below has
//     actually run. From this instant on, *every* `notes.content` is
//     ciphertext for this user, for every future read/write, account-wide,
//     whatever the per-note flags say. There is no partial-migration state:
//     migrate() re-encrypts every note in a single transaction and flips the
//     flag atomically.
//
// shouldBeCipher() below is the one place those three meet: it answers "is
// this row supposed to hold ciphertext right now?", and pending()/convertOne()
// derive everything else from it.
const { HttpError } = require('./http-error');

const now = () => new Date().toISOString();

// Generous bounds — not a security boundary (the client always sends a value
// it just used to derive its own key), just sanity limits against a garbage
// or hostile request.
const MIN_ITERATIONS = 100000;
const MAX_ITERATIONS = 5000000;

function getPrefs(db, userId) {
  const row = db
    .prepare('SELECT enc_salt, enc_iterations, enc_enabled_at FROM users WHERE id = ?')
    .get(userId);
  if (!row) throw new HttpError(404, 'not found');
  return {
    salt: row.enc_salt,
    iterations: row.enc_iterations,
    enabled: Boolean(row.enc_enabled_at),
  };
}

// Record the KDF parameters a device just used to derive its key. Callable
// again before enable (e.g. the ceremony was abandoned and restarted) but
// never once content has actually been re-encrypted — changing the salt
// afterwards would orphan it.
function setup(db, userId, { salt, iterations }) {
  if (typeof salt !== 'string' || salt.length < 16 || salt.length > 256) {
    throw new HttpError(400, 'salt must be a base64 string');
  }
  const iter = Number(iterations);
  if (!Number.isInteger(iter) || iter < MIN_ITERATIONS || iter > MAX_ITERATIONS) {
    throw new HttpError(400, `iterations must be between ${MIN_ITERATIONS} and ${MAX_ITERATIONS}`);
  }
  const row = db.prepare('SELECT enc_enabled_at FROM users WHERE id = ?').get(userId);
  if (!row) throw new HttpError(404, 'not found');
  if (row.enc_enabled_at) throw new HttpError(409, 'encryption is already enabled; salt is fixed');

  db.prepare('UPDATE users SET enc_salt = ?, enc_iterations = ? WHERE id = ?').run(salt, iter, userId);
  return getPrefs(db, userId);
}

// Undo setup() — only while nothing is encrypted yet, so there's nothing to
// lose. Lets an abandoned ceremony start clean. Refused once the account-wide
// migration has run *or* a single note has been locked: dropping the salt
// would orphan that ciphertext forever (the recovery key alone can't derive
// the key again without it).
function cancelSetup(db, userId) {
  const row = db.prepare('SELECT enc_enabled_at FROM users WHERE id = ?').get(userId);
  if (!row) throw new HttpError(404, 'not found');
  if (row.enc_enabled_at) throw new HttpError(409, 'encryption is already enabled; cannot cancel');
  const locked = db
    .prepare("SELECT COUNT(*) AS n FROM notes WHERE user_id = ? AND (encrypted = 1 OR content LIKE 'ncv1:%')")
    .get(userId).n;
  if (locked) {
    throw new HttpError(409, `${locked} note(s) are still encrypted — unlock them before forgetting the key`);
  }
  db.prepare('UPDATE users SET enc_salt = NULL, enc_iterations = NULL WHERE id = ?').run(userId);
}

// The one-time re-encryption migration (§3.4). `items` is the client's own
// encrypt-every-note-with-the-freshly-derived-key pass over its
// GET /api/notes/full pull — the server does no crypto, just writes the
// bytes it's given and flips enc_enabled_at, all inside one transaction so
// there's no window where some notes are ciphertext and others aren't.
function migrate(db, userId, items) {
  const prefs = getPrefs(db, userId);
  if (!prefs.salt) throw new HttpError(400, 'call setup first');
  if (prefs.enabled) throw new HttpError(409, 'encryption is already enabled');
  if (!Array.isArray(items)) throw new HttpError(400, 'items must be an array');

  const ownedIds = new Set(
    db.prepare('SELECT id FROM notes WHERE user_id = ?').all(userId).map((r) => r.id)
  );
  for (const item of items) {
    if (!item || !ownedIds.has(Number(item.id)) || typeof item.content !== 'string') {
      throw new HttpError(400, 'every item must be { id, content } for a note you own');
    }
  }

  const updateContent = db.prepare('UPDATE notes SET content = ?, encrypted = 1 WHERE id = ?');
  const runMigration = db.transaction(() => {
    for (const item of items) updateContent.run(item.content, Number(item.id));
    // Every personal note is ciphertext from here on, so every per-note flag
    // is true — including the notes the client left out of `items` because
    // they were already locked and so already encrypted.
    db.prepare('UPDATE notes SET encrypted = 1 WHERE user_id = ? AND share_id IS NULL').run(userId);
    db.prepare('UPDATE users SET enc_enabled_at = ? WHERE id = ?').run(now(), userId);
  });
  runMigration();

  return { ok: true, count: items.length };
}

// Background catch-up for content written while the server couldn't
// encrypt (it never holds the key): mail-in notes (server/mail-ingest.js),
// the Markdown importer, a backup restore of older plaintext rows, notes
// moved back out of a shared space by someone else or by undo, and the
// locked note some other device of this account edited before it knew the
// note was locked. And the mirror case: a locked note the account owns
// inside a shared space must be plaintext (no other member has this key —
// see public/app.js's encryptOutgoing), so any still-ciphertext one there
// gets decrypted, as does a note the user has just unlocked.
//
// pending() lists both sides; sweep() writes back what the client
// converted. Neither touches updated_at or history — the text itself is
// unchanged, only its at-rest encoding.
const PREFIX = 'ncv1:';
const isCipher = (s) => typeof s === 'string' && s.startsWith(PREFIX);

// Is this row supposed to hold ciphertext right now? The single rule the
// whole module turns on (see the header comment). A note in a shared space
// is never ciphertext whatever its own flag says — the flag stays set so
// that moving it back out re-encrypts it.
function shouldBeCipher(note, accountWide) {
  if (!note || note.share_id != null) return false;
  return Boolean(accountWide || note.encrypted);
}

function pending(db, userId) {
  const { salt, enabled } = getPrefs(db, userId);
  if (!salt) return { encrypt: [], decrypt: [] };
  // The SQL halves of shouldBeCipher(): what should be ciphertext but is
  // plaintext, and what is ciphertext but shouldn't be.
  const locked = enabled ? 'share_id IS NULL' : 'share_id IS NULL AND encrypted = 1';
  const unlocked = enabled ? 'share_id IS NOT NULL' : 'share_id IS NOT NULL OR encrypted = 0';
  return {
    encrypt: db
      .prepare(
        `SELECT id, content FROM notes
          WHERE user_id = ? AND (${locked}) AND content IS NOT NULL AND content NOT LIKE 'ncv1:%'`
      )
      .all(userId),
    decrypt: db
      .prepare(`SELECT id, content FROM notes WHERE user_id = ? AND (${unlocked}) AND content LIKE 'ncv1:%'`)
      .all(userId),
  };
}

// Writes one converted note, compare-and-set on the exact text the client
// read (`expect`) so a concurrent real edit always wins. Direction-checked
// against shouldBeCipher, so a sweep can only ever move a row *towards* the
// encoding it's supposed to have. Returns whether it wrote; caller owns the
// transaction. `accountWide` is looked up when not passed (sweep passes it
// once for the whole batch).
function convertOne(db, userId, item, accountWide) {
  const id = Number(item && item.id);
  const { content, expect } = item || {};
  if (!Number.isInteger(id) || typeof content !== 'string' || typeof expect !== 'string') {
    throw new HttpError(400, 'every item must be { id, content, expect }');
  }
  const note = db
    .prepare('SELECT share_id, encrypted FROM notes WHERE id = ? AND user_id = ?')
    .get(id, userId);
  if (!note) return false;
  const wide = accountWide === undefined ? getPrefs(db, userId).enabled : accountWide;
  const toCipher = shouldBeCipher(note, wide);
  if (isCipher(content) !== toCipher || isCipher(expect) === toCipher) return false;
  return db.prepare('UPDATE notes SET content = ? WHERE id = ? AND content = ?').run(content, id, expect).changes > 0;
}

function sweep(db, userId, items) {
  const { salt, enabled } = getPrefs(db, userId);
  if (!salt) throw new HttpError(409, 'encryption is not set up');
  if (!Array.isArray(items)) throw new HttpError(400, 'items must be an array');
  let count = 0;
  db.transaction(() => {
    for (const item of items) if (convertOne(db, userId, item, enabled)) count++;
  })();
  return { ok: true, count };
}

// Lock or unlock ONE note (docs/encryption.md) — the per-note 🔒 action.
// The server does no crypto here either: the client reads the note's
// at-rest text, converts it with the account key, and posts both the new
// text and the exact text it converted from (`expect`), so a concurrent
// edit from another device loses nothing — it just fails and the user
// retries. The flag and the content move together, in one statement, so
// there is never a row claiming to be encrypted while holding plaintext.
//
// No history entry and no updated_at bump, exactly like the sweep: the
// note's text has not changed, only its at-rest encoding. (Undo of an
// *older* content edit can therefore restore plaintext into a locked note —
// pending()/sweep() re-encrypt it on the next pass.)
function setNote(db, userId, noteId, body) {
  const { salt, enabled } = getPrefs(db, userId);
  if (!salt) throw new HttpError(409, 'set up encryption first');
  const { encrypted, content, expect } = body || {};
  if (typeof encrypted !== 'boolean') throw new HttpError(400, 'encrypted must be true or false');
  if (typeof content !== 'string' || typeof expect !== 'string') {
    throw new HttpError(400, 'content and expect must be strings');
  }
  if (enabled && !encrypted) {
    throw new HttpError(409, 'this account encrypts every note; per-note unlocking does not apply');
  }
  if (isCipher(content) !== encrypted) {
    throw new HttpError(400, encrypted ? 'content must be ciphertext' : 'content must be plaintext');
  }

  const id = Number(noteId);
  const note = db.prepare('SELECT share_id FROM notes WHERE id = ? AND user_id = ?').get(id, userId);
  if (!note) throw new HttpError(404, 'not found');
  // A shared space has members on other accounts with other keys (or none):
  // anything encrypted in there is unreadable by everyone, its own owner
  // included. Lock it before sharing it, or not at all.
  if (note.share_id != null) {
    throw new HttpError(409, "a note in a shared space can't be encrypted — move it back to your own notes first");
  }

  const res = db
    .prepare("UPDATE notes SET content = ?, encrypted = ? WHERE id = ? AND IFNULL(content, '') = ?")
    .run(content, encrypted ? 1 : 0, id, expect);
  if (!res.changes) {
    throw new HttpError(409, 'this note changed while it was being encrypted — reopen it and try again');
  }
  return { ok: true, id, encrypted };
}

module.exports = {
  getPrefs,
  setup,
  cancelSetup,
  migrate,
  pending,
  sweep,
  convertOne,
  setNote,
  shouldBeCipher,
  isCipher,
  MIN_ITERATIONS,
  MAX_ITERATIONS,
};
