# Domain 9 — Encrypted Spaces & Key Vault

> Research + design, not code. Grew out of a 2026-11-04 question: *"how do you
> create an encrypted space? Today a space is always unencrypted. If the owner
> picks 'Encrypt space', a new group key is created and the owner emails it to
> the members. Also: a password-vault function, where one long keyphrase
> unlocks the private and shared keys as well as other saved keys/passwords."*
>
> Builds directly on Domain 8 (`08-offline-privacy.md`), which shipped
> zero-knowledge encryption for a **single account's personal** notes. Read
> §2 of this file before touching anything: the single hardest part of this
> domain is that Domain 8's central invariant — *"a note in a shared space is
> plaintext"* — is load-bearing in about a dozen places, and this domain
> deliberately breaks it.

## 0. Status (2026-11-04)

Nothing built. This file is the spec.

## 1. Goal

1. **Per-space group encryption.** An owner can turn on encryption for one
   shared space. Note content in that space becomes ciphertext under a key
   the server never sees and that every *member* holds — not the per-account
   key, which no other member could ever have.
2. **A key vault.** One long passphrase unlocks a per-account keystore that
   holds the account content key, an identity keypair, every space group key,
   and arbitrary saved secrets (logins/passwords/API keys). It is what makes
   a second device, and eventually key rotation and per-member key handover,
   practical rather than a retyping chore.

Non-goals for this domain: attachment-file encryption (still deferred, see
`08-offline-privacy.md` §3.6 — unchanged by anything here), encrypting note
**titles** or reminder due-times (the plaintext boundary that keeps push,
digest, calendar feed and the Android widget working stays exactly where
Domain 8 put it), and an offline mirror for spaces (v1 spaces are
deliberately online-only; see §5).

## 2. Current state in code — and the invariant this breaks

### 2.1 What account encryption is today

- `public/crypto.js` — the only crypto. Recovery key = 20 random bytes in
  Crockford base32 → `PBKDF2(600k, SHA-256, users.enc_salt)` → one AES-GCM
  256 key. Format `ncv1:<b64 iv>:<b64 ct>`. **The recovery key *is* the
  content key** (via a fixed salt): there is no indirection, so the recovery
  key can never be changed without re-encrypting every note, and
  `server/encryption.js`'s `setup()` rightly refuses to move the salt once
  `enc_enabled_at` is set.
- `server/encryption.js` — stores bytes, flips flags, does no crypto.
  `getPrefs` / `setup` / `cancelSetup` / `migrate` (one-time, one
  transaction) / `pending` + `sweep` + `convertOne` (the catch-up sweep).
- `public/app.js` — the seam is two functions, `encryptOutgoing(content)` and
  `decryptIncoming(content)`, called at every point content crosses the
  network: `api.createNote`, `api.updateNote`, `api.getNote`,
  `api.getNeighbors`, `warmCache`'s `GET /api/notes/full`, and the outbox's
  `sendEntry` (`note.create` / `note.update`). The IndexedDB mirror and
  everything over it (rendering, `cache.localSearch`, the outbox) always
  holds plaintext. The derived key lives in `meta['encKeyRaw-<uid>']`.
- Scope is wider than content: `notes.geo`, `reminders.geo` and
  `location_log.geo` are nullable ciphertext columns with a background
  sweep (`sweepGeoEncryption`), never a one-time migration.

### 2.2 The invariant

From `CLAUDE.md` and `encryptOutgoing`'s own doc comment:

> an encrypted account's **personal** notes are `ncv1:` ciphertext, its notes
> **in a shared space** are plaintext (no other member has the key).

Both halves are enforced in code, in both directions:

| Place | What it does today |
| --- | --- |
| `public/app.js` `encryptOutgoing` | returns content **unchanged** when `currentSpace` is set |
| `public/app.js` `encryptGeoOutgoing` | same bail on `currentSpace` |
| `server/encryption.js` `pending()` | `encrypt` = personal notes not `LIKE 'ncv1:%'`; **`decrypt` = this user's notes with `share_id IS NOT NULL` that are `ncv1:%'`** — i.e. it actively undoes any space ciphertext it finds |
| `server/encryption.js` `convertOne` | hard direction check: `share_id IS NULL` → may only go plaintext→cipher; in a space → only cipher→plaintext |
| `server/shares.js` `decryptMoved` | `createShare` / `addNoteToShare` take a `plaintext` array; moving **into** a space writes the client's decrypted text in the move's transaction |
| `public/app.js` `contentUnavailableMessage` | a null content in a space is explained as *"saved encrypted by another account… have that member reopen and resave it"* — today that is a bug report, under this domain it becomes a normal state |

`pending().decrypt` is the one that will actively fight a new scheme, and it
is also the reason for the single most important decision in §3.1: **group
ciphertext gets its own prefix.** With `ncs1:`, every query above keeps
working unchanged and means exactly what it says — `ncv1:` is "account key",
`ncs1:` is "space group key", and `pending()` never sees group ciphertext at
all.

### 2.3 Everything server-side that reads a space note's content

Found by `rg '\bcontent\b' server/`. Each is a decision, not an accident:

| Reader | Effect once a space is encrypted |
| --- | --- |
| `server/agenda.js` `taskNotesStmt` (`content LIKE '%[ ]%'`) | open `- [ ]` tasks in that space silently vanish from `GET /api/agenda`, the 🔔 overlay, the digest and the widget. Harmless-by-construction (the `LIKE` matches nothing), same as for an encrypted account. |
| `server/agenda.js` `todoNotesStmt` → `extractTags` | `@context` tag grouping for that space's to-dos is lost. |
| `server/notes.js` `searchScoped` | FTS5 over ciphertext is useless. **Already parameterised** — it takes an `encrypted` flag and degrades to title-only with no snippet. Passing it `true` for an encrypted space is a one-line fix (§3.6). |
| `server/routes/widget.js` (`SNIPPET_LEN`, 280 chars) | the Android grid widget's content snippet for a note in that space must degrade to title-only. `RemoteViews`, no crypto — same call Domain 8 already made for accounts. |
| `server/routes/shares.js` viewer + preview feed | already has the machinery: `encryption.isCipher(n.content)` → `{content:'', encrypted:true}` and a 🔒 notice in `space-view.html`. Reuse, or do better (§3.7). |
| `server/routes/svc.js` `/documents` | `` ```receipt ``/`` ```invoice `` fences in that space become invisible to appsystem's expense import. `shape()` already sets `encrypted:true` and `/documents` already skips encrypted notes, so this degrades rather than breaks — but `CLAUDE.md` calls that fence an API, so it is a real product consequence. |
| `server/routes/svc.js` note write | already returns 409 *"note is end-to-end encrypted; edit it in the app"* — extend the same refusal to any write targeting a note in an encrypted space. |
| `server/snapshots.js` `writeAccountDb` / `restoreFromFile` | writes `content` straight through, and `shares` / `share_members` / `share_keys` are **not** in `TABLES` at all. See §5's backup item — this is the sharpest edge in the whole domain. |
| `server/mail-ingest.js`, `server/importer.js` | personal notes only. No change needed, but do not let that drift. |

### 2.4 Server-side writers into a space

Only three, and each needs a verdict in §3.5: `restoreFromFile`
(`{untrusted:true}` restore, writes notes with a `share_id` for spaces you're
in), `routes/history.js`'s undo of an `unshare` / redo of a `share`
(`moveNotesIntoShare` — moves rows, never rewrites content), and
`POST /_svc/notes` with `space=`.

### 2.5 Two client-side bugs that are benign today and fatal tomorrow

1. **`encryptOutgoing`/`decryptIncoming` key off `currentSpace`, not off the
   note.** `api.getNote`'s own comment already notes the hole: *"a jump from
   the personal view into a space note (to-do/alarm bar, agenda) fetches it
   while still in personal scope."* Today that is harmless — space content is
   plaintext and `decryptIncoming` checks the `ncv1:` prefix before anything
   else. With encrypted spaces it means reading a space note from the
   personal view would try the wrong key, and writing one would encrypt it
   with the *account* key — the exact "readable only by whoever wrote it"
   corruption Domain 8's comment warns about. The header bars, the 🔔 agenda
   and cross-scope search all do precisely this jump.
2. **A note leaving an encrypted space keeps its ciphertext.**
   `moveNotesOutOfShare` never touches `content` (verified: it only rewrites
   `share_id`, links and refs). There is a `plaintext` path *into* a space
   (`decryptMoved`) and **none out of it**. An `ncs1:` blob landing in a
   personal graph would be picked up by `pending().encrypt` only if that
   account has encryption on *and* still holds the group key; an account with
   encryption **off** sweeps nothing at all and is left with a permanently
   unreadable note. Affects: Remove from space, undo of a `share` entry,
   `detachMember` (leaver's notes → owner), `transferShare`, and
   `dissolveShare` (notes → each author, who may have no key and no account
   encryption). **Move-out must carry client-decrypted plaintext**, mirroring
   `decryptMoved`. Non-negotiable.

## 3. Proposed design

### 3.1 Never let the distributed secret *be* the content key

The one architectural rule for this whole domain, and the thing today's
account encryption gets wrong:

```
  unlock secret  ──KDF──>  KEK  ──unwraps──>  content key  ──encrypts──>  notes
  (typed, emailed,                            (random, immutable
   or vault-held)                              for the life of the data)
```

A space gets a random 256-bit **group key (GK)**, generated client-side, that
never changes unless the space is deliberately re-keyed. What gets emailed is
a **join key** — a fresh 20-byte Crockford string in exactly the format
`generateRecoveryKey()` already produces — which PBKDF2-derives a KEK that
unwraps a server-stored `AES-GCM(KEK, GK)` blob.

Consequences worth the extra table:

- Changing or re-issuing the emailed secret is a **re-wrap** — one row, zero
  notes re-encrypted.
- Adding a second unlock path (§3.9's per-member wrap to an identity public
  key, or the vault) is just another wrap row. The email step becomes one
  grant among several, not the architecture.
- A member who loses the join key but has the space in their vault is fine.

Do the same, retroactively, for the account key when §3.8 lands: keep
deriving it from the recovery key, but store the result in the vault so the
recovery key becomes merely the first grant. That is how the recovery key
finally becomes changeable.

**Ciphertext prefix: `ncs1:`** (`ncs` = notes-content-space, v1). Format
otherwise identical to `ncv1:`. This is what keeps `encryption.js`'s
`pending()` / `convertOne` queries correct with no edits, and makes
"encrypted with the wrong key family" a server-checkable condition.

### 3.2 Schema (idempotent `PRAGMA table_info` + `ALTER TABLE` in `db.js`)

```sql
-- on shares: public, non-secret KDF/state, same split as users.enc_*
ALTER TABLE shares ADD COLUMN enc_enabled_at TEXT;   -- NULL = plaintext space
ALTER TABLE shares ADD COLUMN enc_key_id     TEXT;   -- random hex; bumped by a re-key,
                                                     -- so a stale device can say
                                                     -- "this space was re-keyed" instead
                                                     -- of "decryption failed"

-- one row per way of unlocking the GK. v1 writes exactly one ('join').
CREATE TABLE IF NOT EXISTS share_key_grants (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  share_id    INTEGER NOT NULL REFERENCES shares(id) ON DELETE CASCADE,
  key_id      TEXT    NOT NULL,              -- which GK generation this wraps
  kind        TEXT    NOT NULL,              -- 'join' (passphrase) | 'member' (§3.9)
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,  -- NULL for 'join'
  wrapped_key TEXT    NOT NULL,              -- ncs1:-format AES-GCM(KEK, GK)
  salt        TEXT,                          -- PBKDF2 salt   (kind='join')
  iterations  INTEGER,                       -- PBKDF2 rounds (kind='join')
  created_by  INTEGER NOT NULL REFERENCES users(id),
  created_at  TEXT    NOT NULL,
  UNIQUE(share_id, key_id, kind, user_id)
);
CREATE INDEX IF NOT EXISTS idx_share_key_grants_share ON share_key_grants(share_id, key_id);
```

Nothing here is secret: a salt, an iteration count, and a blob that is
useless without the join key. `GET /api/shares/:id` can return
`{encEnabled, keyId}` and the member's applicable grants freely.

### 3.3 Routes

| Route | Does |
| --- | --- |
| `POST /api/shares/:id/encryption` | **owner only.** Body `{keyId, salt, iterations, wrappedKey, items:[{id, content, expect}]}`. One transaction: insert the `join` grant, write every `items` row with a compare-and-set on `expect`, set `enc_enabled_at` + `enc_key_id`. Refuses if already enabled. The owner's client generated the GK + join key, pulled every note's content, and encrypted it — the server does no crypto, exactly like `migrate()`. |
| `GET /api/shares/:id/notes/full` | **new, needed.** `{id, content, updated_at}` for every note in the space — the space-side equivalent of `GET /api/notes/full`. Required by the migration above, by the catch-up sweep, and by §3.6's space search/agenda options. |
| `GET /api/shares/:id/encryption/pending` | notes in an enabled space whose content is not `ncs1:%` (a server writer got there, or a member raced the migration) — plus, for the move-out direction, this user's own personal notes that are `ncs1:%`, tagged with the space they came from. |
| `POST /api/shares/:id/encryption/sweep` | `{items:[{id, content, expect}]}`, compare-and-set, direction-checked: a note in an enabled space may only go plain→`ncs1:`, a personal note may only go `ncs1:`→(`ncv1:` or plain). No `updated_at`, no history — same contract as `encryption.sweep`. |
| `POST /api/shares/:id/encryption/rekey` | **owner only.** New `keyId` + GK + join key + every note re-encrypted, in one transaction; old grants deleted. This is the only honest answer to revocation (§4). |
| `POST /api/shares/:id/encryption/grants` | add a grant for the current `keyId` — §3.9's per-member wraps, and re-issuing a join key without re-encrypting. |

`moveNotesIntoShare`'s existing `plaintext` parameter becomes
`content:[{id, content, expect}]` carrying **GK ciphertext** when the target
space is encrypted (the client has both keys, so it can transcode in one
step), and `moveNotesOutOfShare` gains the mirror parameter — account
ciphertext, or plaintext for an account with encryption off (§2.5 item 2).

### 3.4 The client seam: make it scope-aware

One keyring, one lookup, and the two seam functions take a scope:

```js
// keys by scope. null = personal (account key, meta['encKeyRaw-<uid>']);
// a share id = that space's GK (meta['spaceKeyRaw-<uid>-<shareId>']).
const keyring = new Map();
function keyForScope(shareId) { ... }

async function encryptOutgoing(content, shareId) { ... }   // was: (content)
async function decryptIncoming(content, shareId) { ... }   // was: (content)
```

`shareId` **must come from the note row, never from `currentSpace`** (§2.5
item 1). Every call site already has the note or its id to hand:
`api.getNote` has `n.share_id`, `api.updateNote` has `currentNote`,
`api.getNeighbors` has each row, `sendEntry` has the outbox payload (which
must start carrying `shareId` — the outbox is personal-only today, so for v1
that is always `null`, but write it explicitly rather than implying it).
Prefix-first dispatch stays: `decryptIncoming` looks at `ncv1:` vs `ncs1:`
*before* consulting any preference, so wrong-key-family content degrades to
the existing `content == null` "not available" path instead of rendering
garbage or being autosaved over.

`contentUnavailableMessage` gains a third case: *"🔒 This space is encrypted
— enter the space key to read it"* with a button into the unlock sheet, which
is the ordinary state for a member who has not yet joined, not an error.

Key storage: `meta['spaceKeyRaw-<uid>-<shareId>']`, same persistence choice
as the account key (kept across sign-out, deliberately — see §4).

### 3.5 Server-side writers into an enabled space

- **Guard**: `notes.js`'s update/create path rejects a content write to a
  note in an enabled space when the content is not `ncs1:`-prefixed (400,
  `space is encrypted`). Cheap, and it turns §2.5's corruption class into a
  loud failure. Exempt the three writers below, which then rely on the sweep.
- `restoreFromFile` — may legitimately write plaintext (or `ncv1:`!) rows
  into a space. Let it, and let `.../encryption/pending` catch them up.
  Already the established pattern for mail-in/import on accounts.
- undo of `unshare` / redo of `share` — moves rows, never rewrites content;
  correct as-is **provided** the matching move-out decrypted on the way out
  (§2.5 item 2), so what comes back is the account's own ciphertext and the
  re-entry transcodes it. Give `applyShare`/`undoShare` the same `content`
  parameter as the live routes.
- `POST /_svc/notes` with `space=` — 409, same wording as the existing
  per-note refusal. A machine token has no key and must not get one.

### 3.6 Degradations, decided explicitly

- **Search.** `searchShare` / `searchAllShares` already pass an `encrypted`
  flag into `searchScoped`; change it to `userEncrypted || spaceEncrypted`.
  Result: title-only, no snippet, for that space. Full content search in an
  encrypted space needs a client-side corpus, i.e. a space mirror — out of
  scope here, see §5.
- **Agenda / digest / widget.** `- [ ]` open tasks and `@tag` grouping for an
  encrypted space disappear server-side. Options: (a) accept it (the account
  case already does, and the digest's per-space grouping just shows fewer
  rows); (b) have the client recompute them for spaces the way
  `localOpenTasksAndTodos` does for personal notes, fed by the new
  `GET /api/shares/:id/notes/full` — online-only, and only for spaces you
  hold a key for. **Recommend (a) for v1, (b) as a follow-up** — (b) means
  the 🔔 overlay pulling every encrypted space's full text on open, which is
  a real cost for a feature nobody has asked for yet.
- **Widget snippet** → title-only for notes in an encrypted space. Mirror of
  the decision Domain 8 §6 already took for accounts; no Android code change.
- **`/_svc/documents`** → receipts/invoices in an encrypted space stop
  reaching appsystem's expense import. Say so in the "Encrypt space" dialog;
  it is a surprising consequence of an unrelated-sounding switch.

### 3.7 Viewer links and preview links into an encrypted space

The server cannot hand an anonymous viewer plaintext it does not have.

- **v1: refuse.** Turning on encryption revokes the space's viewer token and
  blocks new ones + preview links inside it; the dialog says so. The
  existing `{content:'', encrypted:true}` + 🔒 notice path in
  `routes/shares.js` / `space-view.html` already covers any that slip
  through.
- **Nicer, and cheap enough to consider:** carry the key in the URL
  **fragment** — `/space-view.html?preview=<token>#k=<join key>` — which
  browsers never send to the server. `space-view.html` loads `crypto.js`
  (it already loads `marked`/`purify`), derives the KEK, unwraps the GK from
  the grant the feed hands it, and decrypts client-side. Zero-knowledge
  holds. The catch is a link that now carries real key material in a chat
  message, which is a worse failure mode than a read-only token. Recommend
  v1 refuse, and only build the fragment variant if someone actually wants
  it.

### 3.8 The vault

**What it is.** One long passphrase → `vault KEK` → a keystore of *items*,
each individually encrypted. Not one blob (see the conflict note below).

```
vault passphrase ──Argon2id/PBKDF2(users.vault_salt)──> vault KEK
        │
        ├─ unwraps  account content key      (so the recovery key is just one grant)
        ├─ unwraps  identity private key     (§3.9; public half stays plaintext)
        ├─ unwraps  each space group key     (no more retyping a join key per device)
        └─ decrypts saved logins/passwords/keys
```

Schema:

```sql
ALTER TABLE users ADD COLUMN vault_salt       TEXT;    -- public KDF params
ALTER TABLE users ADD COLUMN vault_kdf        TEXT;    -- 'pbkdf2-sha256' | 'argon2id'
ALTER TABLE users ADD COLUMN vault_iterations INTEGER; -- or argon2 m/t/p, JSON
ALTER TABLE users ADD COLUMN vault_check      TEXT;    -- ncv1: of a known constant,
                                                       -- so a wrong passphrase fails fast
                                                       -- (an AES-GCM tag, never a hash
                                                       -- of the passphrase)
ALTER TABLE users ADD COLUMN vault_pubkey     TEXT;    -- plaintext, §3.9

CREATE TABLE IF NOT EXISTS vault_items (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL,      -- 'account-key' | 'identity' | 'space-key' | 'login' | 'note'
  ref        TEXT,               -- share id for 'space-key'; NULL otherwise
  blob       TEXT NOT NULL,      -- the whole item, JSON, AES-GCM under the vault KEK
  updated_at TEXT NOT NULL,
  UNIQUE(user_id, kind, ref)
);
CREATE INDEX IF NOT EXISTS idx_vault_items_user ON vault_items(user_id);
```

Routes: `GET /api/vault` (params + items, blobs opaque),
`PUT /api/vault/setup` (params + `vault_check`; refuses to move the salt once
items exist, same rule as `encryption.setup`), `PUT /api/vault/items/:id` /
`POST /api/vault/items` / `DELETE`, each with `baseUpdatedAt` compare-and-set,
and `POST /api/vault/rewrap` (passphrase change: every item's blob re-sent,
new params, one transaction).

Six design points that matter more than the schema:

1. **Per-item rows, not one blob.** A single `users.vault_blob` loses a
   write whenever two devices touch the vault; the notes app already learned
   this lesson and has `baseUpdatedAt` LWW for it. Per-item also means the
   keyring can sync without re-sending every password.
2. **The vault key is memory-only; content keys are not.** The vault auto-locks
   (idle timeout, deliberate "Lock" button) and is never written to
   IndexedDB. The *keys it hands out* keep living in
   `meta['encKeyRaw-…']` / `meta['spaceKeyRaw-…']` exactly as today, so
   locking the vault never makes your notes unreadable. The vault is for
   getting keys onto a device and for reading secrets — not a gate in front
   of normal use. Without this split, every app open would demand the
   passphrase.
3. **This is the first offline-guessable secret in the app.** Today every
   secret is either server-minted (tokens, sessions) or ~100-bit random (the
   recovery key); nothing an attacker who stole `notes.db` could grind.
   A human-chosen vault passphrase is exactly that. Mitigations, in order of
   value: *generate* a 5-6 word diceware phrase by default (≈64-78 bits) and
   let the user override only past a strength meter; **Argon2id via vendored
   WASM** (the open question Domain 8 §7.1 answered "PBKDF2, no new
   dependency" — that reasoning does not transfer here, because PBKDF2's
   GPU-friendliness is precisely what hurts against a guessable secret);
   and keep `vault_check` an AES-GCM tag, never a hash.
4. **Keep secrets out of `notes`.** The tempting shortcut is a
   `type:'secret'` note. Don't: a note is in the link graph, in `notes_fts`,
   in backups, in the digest, in the widget feed, in `/_svc`, in search
   across scopes, and can be moved into a space — every one of those is a
   leak path to audit. One table with one choke point is a far smaller
   surface. A separate `#vault-overlay` (Settings → Vault), reveal +
   copy-to-clipboard with an auto-clear, optional TOTP; no browser autofill
   (a PWA has no credential-provider API worth using).
5. **Backups.** `vault_items` and the `users.vault_*` columns must go into
   `snapshots.js` (`TABLES` / `USER_COLS` / `clearCurrent` / `loadRows` /
   `writeAccountDb`'s `sources`) per `CLAUDE.md`'s standing rule, or a
   restore silently drops every key you hold — including the only copy of a
   dissolved space's GK. This is the single most important line in §3.8.
6. **No server-side reset, ever.** Same as the recovery key. The vault needs
   its own printable recovery sheet (the generated passphrase, and ideally a
   second random unlock grant kept offline), because losing it now costs
   more than losing one recovery key did.

### 3.9 Identity keypair — and the end of the email step

With a vault in place, add an **ECDH P-256** keypair per account (native
WebCrypto, no new dependency; `deriveBits` + HKDF → an AES-KW/AES-GCM wrapping
key). Public half in `users.vault_pubkey`, plaintext. Private half as a
`kind:'identity'` vault item.

Then `POST /api/shares/:id/encryption/grants` can write a
`kind:'member'` grant: the owner fetches the member's public key, derives a
shared secret, wraps the GK to it. The member's device unwraps it with no
typing and no email at all. Invite flow unchanged — accepting an invite and
being granted a key become two steps, the second automatic once the member
has a vault.

That is strictly better than emailing a key, so why not build it first?
Because it requires **every** member to have a vault, and a member who has
not set one up cannot be granted anything. The emailed join key works for a
brand-new collaborator with no encryption set up at all, which is what makes
it the right v1 — and because §3.1 made it one grant among several, §3.9 is
purely additive when it lands.

## 4. Revocation — say this out loud in the UI

Removing a member does **not** revoke their key. They keep the GK on their
device (and in their vault), and `meta['spaceKeyRaw-…']` is deliberately
kept across sign-out. What they lose is API access, so practically they
keep only what they already read — and spaces have no offline mirror, so
that is little. But the honest statement is:

> Removing someone does not take back what they could already read. To make
> a member's key useless, re-key the space.

`POST .../encryption/rekey` (§3.3) is the real answer: new GK, every note
re-encrypted, new join key, old grants deleted. Offer it in the same dialog
as "Remove member", and make the member-removal confirmation link to it.
Same machinery as the initial migration, so it is cheap to build once that
exists.

## 5. Risks & sharp edges

- **The invariant is referenced in a dozen doc comments.** `CLAUDE.md`'s
  Content-encryption bullet, `encryptOutgoing`, `decryptIncoming`,
  `contentUnavailableMessage`, `convertOne`, `pending`, `searchScoped`,
  `shares.js`'s `searchShare` all state "space notes are plaintext" as a
  fact. All of them need updating in the same pass as the code, or the next
  reader will "fix" the new behaviour back.
- **Backups do not carry the key material.** `snapshots.js`'s `TABLES` has
  no `shares` / `share_members`, and `writeAccountDb` writes `content`
  straight through. So an account backup of a member of an encrypted space
  contains `ncs1:` blobs and **no grant**. Restoring onto a server where the
  space still exists is fine (the live grant is still there); restoring after
  the space was dissolved yields permanently unreadable notes. Either add the
  relevant grant rows to the backup (they are wrapped, so this is safe) or
  state plainly that the vault is the only thing that keeps those notes
  readable — and get §3.8 point 5 right.
- **Multi-writer migration race.** The account migration is safe because one
  account owns all its devices; a space has several writers. Mitigate with
  per-note compare-and-set on `expect`, the §3.5 write guard flipping on in
  the same transaction as `enc_enabled_at`, and the sweep as the net. Expect
  to lose nothing, but rehearse it: `Database(src).backup(dest)` + `DB_PATH`
  on another `PORT`, per `CLAUDE.md`.
- **A member without the key sees a space of locked notes.** Titles,
  structure, reminders and attachments all still work — which is the right
  degradation, but the empty-state copy has to make "you need the key" the
  obvious action, not look like breakage.
- **Email is not a secure channel for the join key.** It is the user's
  explicit choice and it is one grant, not the architecture (§3.1). Mint the
  join key client-side, show it once with a Copy button and a "send this
  however you like" framing — do **not** build an "email the key for me"
  button that puts it through `server/mailer.js`, which would hand the
  server the key and break zero-knowledge outright.
- **Space mirror.** Spaces are online-only by design, which is why encrypted
  spaces lose content search and in-space open-task scanning rather than
  moving them client-side like Domain 8 did. If those turn out to matter, the
  fix is an IndexedDB mirror for spaces — a Domain-8-sized piece of work in
  its own right, not a bullet in this one.

## 6. Milestones

1. **[S] Scope-aware key seam.** `keyForScope`, `encryptOutgoing(content,
   shareId)` / `decryptIncoming(content, shareId)`, every call site passing
   the **note's** `share_id`, outbox payloads carrying `shareId`. No schema,
   no new behaviour — with no space keys in the ring this is byte-identical
   to today. Fixes §2.5 item 1 on its own merits.
2. **[S] Move-out plaintext.** `moveNotesOutOfShare` + the undo/redo paths
   gain the mirror of `decryptMoved`. Also a standalone correctness fix
   (§2.5 item 2) — nothing in §1 depends on it, and it must land before any
   space is ever encrypted.
3. **[M] Space key plumbing + ceremony.** `shares.enc_*`,
   `share_key_grants`, `GET /api/shares/:id/notes/full`, the enable/join/
   unlock UI, `ncs1:`. Dark-launchable: nothing is encrypted yet.
4. **[M] Encrypt a space.** `POST /api/shares/:id/encryption`, the §3.5
   write guard, `.../encryption/pending` + `/sweep`. Rehearse on a copy.
5. **[S] Degradations.** `searchScoped`'s flag, the widget snippet, the
   `/_svc` refusals, viewer/preview-link handling, every doc comment in §5's
   first bullet.
6. **[S] Re-key.** `POST .../encryption/rekey` + the member-removal copy.
7. **[M] Vault keystore — keys only.** `vault_items`, params, Argon2id,
   `snapshots.js` wiring, the lock/unlock model of §3.8 point 2. Absorbs the
   account key and every space key; the join key becomes a one-time thing.
8. **[M] Vault — saved logins/passwords.** The `#vault-overlay` UI, reveal/
   copy/auto-clear, optional TOTP. Pure addition on top of 7.
9. **[M] Identity keypair + member grants.** §3.9. Retires the email step.

Order: 1 → 2 (both independent, ship anytime) → 3 → 4 (+5 in the same
release) → 6 → 7 → 8 → 9. Do not start 9 before 7: it has nowhere to keep a
private key.

## 7. Open questions

1. **Argon2id (vendored WASM) or PBKDF2 at ≥1M rounds for the vault?** §3.8
   point 3 argues Argon2id, reversing Domain 8 §7.1's answer for a different
   threat. Decide before milestone 7 — it is baked into `users.vault_kdf`,
   so a later switch is a re-wrap, not a disaster.
2. **Generated diceware passphrase mandatory, or user-chosen above a
   strength bar?** Mandatory is meaningfully safer and meaningfully more
   annoying.
3. **Fragment-key viewer links for encrypted spaces** (§3.7) — build, or
   just refuse?
4. **Client-side open-task/tag recompute for encrypted spaces** (§3.6 option
   b) — worth pulling every encrypted space's full text on 🔔 open?
5. **Do wrapped grant rows travel in an account backup?** They are useless
   without the join key, so including them is defensible and makes restores
   whole (§5, bullet 2).
6. **Encrypt space titles and `shares.title`?** Currently plaintext and
   shown in the spacesbar, the digest's per-space grouping, search-result
   tags and the widget. Same call as note titles: recommend leaving them
   plaintext, but it is a metadata leak worth naming rather than assuming.
