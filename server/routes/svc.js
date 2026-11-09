// /_svc/: the machine API (scripts, Claude Code sessions, the mailrouter acting for a
// client). Bearer tokens from data/svc-tokens.json via the shared guard in
// ../svc-auth.js (copied from /srv/platform/svc, see /srv/platform/svc/README.md); localhost only,
// never through nginx, never with a cookie. Calls are logged to data/svc.log.
//
// A token acts as one user (`user`) and is narrowed further by
//   spaces:   share ids it may touch (absent = every space that user is in)
//   personal: true = also that user's personal notes (default false)
// Scopes: read, write (create/edit/append), attach (file notes), ingest (mail-in,
// for service:mailrouter; the mail itself decides the account). No delete.
// Everything goes through server/notes.js, so links, history and undo work
// exactly as for an edit in the app.
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');
const express = require('express');
const db = require('../db');
const notesCore = require('../notes');
const { resolveNoteAccess } = require('../note-access');
const { HttpError } = require('../http-error');
const { writeUpload, IMAGE_EXT, AUDIO_EXT, FILE_EXT, uploadsDir } = require('../upload-config');
const { svcAuth, requireScope, isDirectLocal, sha256 } = require('../svc-auth');
const { ingestFromRequest } = require('./mail-in');

const dataDir = path.dirname(db.name);
const router = express.Router();
const guard = svcAuth({ store: path.join(dataDir, 'svc-tokens.json'), log: path.join(dataDir, 'svc.log') });
const findConnection = db.prepare('SELECT * FROM app_connections WHERE hash = ? AND revoked_at IS NULL');

// A token a user made by approving an app in the browser (routes/connect.js, table app_connections): same local-only
// rule as the guard, the user's personal notes and the scopes stored with it. Anything else goes to the guard.
router.use((req, res, next) => {
  const m = /^Bearer\s+(\S+)$/.exec(req.headers.authorization || '');
  const row = m && isDirectLocal(req) ? findConnection.get(sha256(m[1])) : null;
  if (!row) return guard(req, res, next);
  const scopes = new Set(row.scopes.split(','));
  req.svc = { id: `connection:${row.id}`, principal: `connection:${row.app}`, scopes, can: (s) => scopes.has(s), token: { user: row.user_id, personal: true }, connectionId: row.id };
  fs.appendFile(path.join(dataDir, 'svc.log'), JSON.stringify({ t: new Date().toISOString(), who: req.svc.principal, user: row.user_id, m: req.method, p: req.originalUrl.split('?')[0] }) + '\n', { mode: 0o600 }, () => {});
  next();
});

function wrap(fn, status = 200) {
  return (req, res) => {
    try {
      res.status(status).json(fn(req, res));
    } catch (err) {
      if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
      throw err;
    }
  };
}

function who(req) {
  const t = req.svc.token;
  const userId = Number(t.user);
  if (!Number.isInteger(userId) || userId <= 0) throw new HttpError(500, 'token has no user');
  const spaces = t.spaces == null ? null : [].concat(t.spaces).map(Number);
  return { userId, spaces, personal: t.personal === true };
}

function spaceAllowed(w, shareId) {
  if (shareId == null) return w.personal;
  return w.spaces == null || w.spaces.includes(Number(shareId));
}

// The note, if this token may see it; 404 otherwise (same answer as "missing").
function noteFor(req, id) {
  const w = who(req);
  const { role, note } = resolveNoteAccess(db, w.userId, Number(id));
  if (!role || !spaceAllowed(w, note.share_id)) throw new HttpError(404, 'not found');
  return { w, note };
}

const isEncrypted = (s) => typeof s === 'string' && s.startsWith('ncv1:');

function shape(note, withContent) {
  const out = {
    id: note.id,
    title: note.title,
    type: note.type,
    status: note.status,
    space: note.share_id,
    parent: note.created_from_note_id,
    attachment: note.type === 'text' ? null : note.attachment_path,
    created_at: note.created_at,
    updated_at: note.updated_at,
  };
  if (withContent) {
    out.encrypted = isEncrypted(note.content);
    out.content = out.encrypted ? null : note.content;
  }
  return out;
}

router.get(
  '/whoami',
  wrap((req) => ({ principal: req.svc.principal, scopes: [...req.svc.scopes], ...(req.svc.token.user ? who(req) : {}) }))
);

router.get(
  '/spaces',
  requireScope('read'),
  wrap((req) => {
    const w = who(req);
    return db
      .prepare(
        `SELECT s.id, s.title, m.role FROM share_members m JOIN shares s ON s.id = m.share_id
         WHERE m.user_id = ? ORDER BY s.id`
      )
      .all(w.userId)
      .filter((s) => spaceAllowed(w, s.id));
  })
);

// SQL for "notes this token may list" in ?space=<id>|personal (absent = all), or null if none.
function spaceScope(w, space) {
  const args = [];
  const memberOf = db.prepare('SELECT share_id FROM share_members WHERE user_id = ?').all(w.userId).map((r) => r.share_id);
  const spaces = memberOf.filter((id) => spaceAllowed(w, id));
  const scope = [];
  if (space === 'personal' || space == null) {
    if (w.personal) {
      scope.push('(share_id IS NULL AND user_id = ?)');
      args.push(w.userId);
    }
  }
  if (space !== 'personal') {
    const want = space == null ? spaces : spaces.filter((id) => id === Number(space));
    if (want.length) scope.push(`share_id IN (${want.map(() => '?').join(',')})`);
    args.push(...want);
  }
  return scope.length ? { sql: `(${scope.join(' OR ')})`, args } : null;
}

// ?space=<id>|personal  ?q=<text in title or content>  ?limit=  (default 500)
router.get(
  '/notes',
  requireScope('read'),
  wrap((req) => {
    const w = who(req);
    const scope = spaceScope(w, req.query.space);
    if (!scope) return [];
    const where = ["status != 'deleted'", scope.sql];
    const args = [...scope.args];
    if (req.query.q) {
      where.push('(title LIKE ? OR content LIKE ?)');
      args.push(`%${req.query.q}%`, `%${req.query.q}%`);
    }
    const limit = Math.min(Math.max(Number(req.query.limit) || 500, 1), 5000);
    return db
      .prepare(`SELECT * FROM notes WHERE ${where.join(' AND ')} ORDER BY updated_at DESC LIMIT ${limit}`)
      .all(...args)
      .map((n) => shape(n, false));
  })
);

// Contact attachments (type 'contact', payload JSON {name,phone,email} in attachment_path) the
// token may see, each with the note it hangs under. ?phone= / ?email= match on digits (last 9, so
// +46 70 and 070 agree) / lower-cased address; ?q= on the name; ?space= as for /notes. Encrypted
// payloads can't be read here and are left out. Used by appsystem's customer <-> contact link.
const phoneKey = require('../../public/phone.js').matchKey;

router.get(
  '/contacts',
  requireScope('read'),
  wrap((req) => {
    const w = who(req);
    const scope = spaceScope(w, req.query.space);
    if (!scope) return [];
    const phone = phoneKey(req.query.phone);
    const email = String(req.query.email || '').trim().toLowerCase();
    const q = String(req.query.q || '').trim().toLowerCase();
    const limit = Math.min(Math.max(Number(req.query.limit) || 200, 1), 1000);
    const rows = db
      .prepare(`SELECT * FROM notes WHERE type = 'contact' AND status != 'deleted' AND ${scope.sql} ORDER BY updated_at DESC`)
      .all(...scope.args);
    const out = [];
    for (const n of rows) {
      let c;
      try {
        c = JSON.parse(n.attachment_path);
      } catch {
        continue;
      }
      if (!c || typeof c !== 'object') continue;
      if (phone.length >= 6 || email || q) {
        const hit =
          (phone.length >= 6 && phoneKey(c.phone) === phone) ||
          (email && String(c.email || '').trim().toLowerCase() === email) ||
          (q && String(c.name || '').toLowerCase().includes(q));
        if (!hit) continue;
      }
      const parent = n.created_from_note_id ? db.prepare('SELECT * FROM notes WHERE id = ?').get(n.created_from_note_id) : null;
      out.push({
        ...shape(n, false),
        attachment: undefined,
        contact: { name: c.name || '', phone: c.phone || '', email: c.email || '' },
        space_title: n.share_id ? (db.prepare('SELECT title FROM shares WHERE id = ?').get(n.share_id) || {}).title || null : null,
        parent_note: parent && parent.status !== 'deleted' ? { id: parent.id, title: parent.title } : null,
      });
      if (out.length >= limit) break;
    }
    return out;
  })
);

// { name, phone?, email? } -> a standalone private contact note (what sharing a vCard to the app makes), unless
// this user already has a contact with that phone or email: 409 with that note's id. Scope write.
router.post(
  '/contacts',
  requireScope('write'),
  wrap((req) => {
    const w = who(req);
    if (!w.personal) throw new HttpError(404, 'personal notes are not allowed for this token');
    const { name, phone = '', email = '' } = req.body || {};
    if (typeof name !== 'string' || !name.trim()) throw new HttpError(400, 'name is required');
    if (typeof phone !== 'string' || typeof email !== 'string') throw new HttpError(400, 'strings only');
    const pk = phoneKey(phone);
    const ek = email.trim().toLowerCase();
    const rows = db
      .prepare("SELECT id, attachment_path FROM notes WHERE type = 'contact' AND status != 'deleted' AND share_id IS NULL AND user_id = ?")
      .all(w.userId);
    for (const n of rows) {
      let c;
      try {
        c = JSON.parse(n.attachment_path);
      } catch {
        continue;
      }
      if ((pk.length >= 6 && phoneKey(c.phone) === pk) || (ek && String(c.email || '').trim().toLowerCase() === ek))
        throw new HttpError(409, `already a contact (note ${n.id})`);
    }
    const note = notesCore.createAttachmentNote(db, w.userId, null, {
      type: 'contact',
      contactName: name,
      contactPhone: phone,
      contactEmail: email,
    });
    return shape(note, false);
  }, 201)
);

// A connection made in the browser ends itself (the app's Disconnect); a `svc token` is revoked with the CLI.
router.delete('/connection', (req, res) => {
  if (!req.svc.connectionId) return res.status(404).json({ error: 'not a browser connection' });
  db.prepare('UPDATE app_connections SET revoked_at = ? WHERE id = ?').run(new Date().toISOString(), req.svc.connectionId);
  res.json({ ok: true });
});

router.get(
  '/notes/:id',
  requireScope('read'),
  wrap((req) => {
    const { w, note } = noteFor(req, req.params.id);
    const links = db
      .prepare(
        `SELECT n.* FROM links l JOIN notes n ON n.id = CASE WHEN l.note_a = ? THEN l.note_b ELSE l.note_a END
         WHERE (l.note_a = ? OR l.note_b = ?) AND n.status != 'deleted'`
      )
      .all(note.id, note.id, note.id)
      .filter((n) => resolveNoteAccess(db, w.userId, n.id).role && spaceAllowed(w, n.share_id))
      .map((n) => ({ id: n.id, title: n.title, type: n.type, parent: n.created_from_note_id }));
    return { ...shape(note, true), links };
  })
);

// The ```receipt / ```invoice fences (🔎 Read text, server/ocr.js) in notes, one entry per
// fence: { id: "<note id>:<hash>", note_id, index, kind, hash, document, note, parent }.
// hash = sha256 of the parsed JSON, so an importer can tell a fence apart from its
// position in the note. ?space=<id>|personal (absent = all). Encrypted notes and
// fences that don't parse are left out.
const FENCE_RE = /```(receipt|invoice)\n([\s\S]*?)\n```/g;

router.get(
  '/documents',
  requireScope('read'),
  wrap((req) => {
    const w = who(req);
    const scope = spaceScope(w, req.query.space);
    if (!scope) return [];
    const notes = db
      .prepare(
        `SELECT * FROM notes WHERE status != 'deleted' AND ${scope.sql}
         AND (content LIKE '%\`\`\`receipt%' OR content LIKE '%\`\`\`invoice%') ORDER BY updated_at DESC`
      )
      .all(...scope.args);
    const out = [];
    for (const note of notes) {
      if (isEncrypted(note.content)) continue;
      let parent = null;
      if (note.created_from_note_id) {
        const p = resolveNoteAccess(db, w.userId, note.created_from_note_id);
        if (p.role && p.note.status !== 'deleted' && spaceAllowed(w, p.note.share_id)) parent = { id: p.note.id, title: p.note.title };
      }
      let index = 0;
      for (const m of note.content.matchAll(FENCE_RE)) {
        let document;
        try {
          document = JSON.parse(m[2]);
        } catch {
          continue;
        }
        if (!document || typeof document !== 'object' || Array.isArray(document)) continue;
        const hash = crypto.createHash('sha256').update(JSON.stringify(document)).digest('hex').slice(0, 16);
        out.push({ id: `${note.id}:${hash}`, note_id: note.id, index: index++, kind: m[1], hash, document, note: shape(note, false), parent });
      }
    }
    return out;
  })
);

// The attachment file of a file/image/audio note.
router.get('/notes/:id/file', requireScope('read'), (req, res) => {
  try {
    const { note } = noteFor(req, req.params.id);
    if (!['image', 'audio', 'file'].includes(note.type) || !note.attachment_path) throw new HttpError(404, 'no file');
    res.sendFile(path.join(uploadsDir, path.basename(note.attachment_path)));
  } catch (err) {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    throw err;
  }
});

// { title, content?, parent?: note id, space?: share id } -> new text note.
// With parent it lands in the parent's space, linked under it.
router.post(
  '/notes',
  requireScope('write'),
  wrap((req) => {
    const w = who(req);
    const { title, content = '', parent, space } = req.body || {};
    let shareId = space == null ? null : Number(space);
    if (parent != null) shareId = noteFor(req, parent).note.share_id;
    if (!spaceAllowed(w, shareId)) throw new HttpError(404, 'space not found');
    if (typeof content !== 'string') throw new HttpError(400, 'content must be a string');
    return shape(notesCore.create(db, w.userId, { title, content, linkTo: parent, shareId }), true);
  }, 201)
);

// { title?, content? } replaces; { append } adds a paragraph at the end.
router.patch(
  '/notes/:id',
  requireScope('write'),
  wrap((req) => {
    const { w, note } = noteFor(req, req.params.id);
    const { title, content, append } = req.body || {};
    if (note.type !== 'text' && (content !== undefined || append !== undefined)) throw new HttpError(400, 'not a text note');
    if (isEncrypted(note.content) && (content !== undefined || append !== undefined)) {
      throw new HttpError(409, 'note is end-to-end encrypted; edit it in the app');
    }
    for (const v of [title, content, append]) if (v !== undefined && typeof v !== 'string') throw new HttpError(400, 'strings only');
    let next = content;
    if (append !== undefined) next = (content !== undefined ? content : note.content).replace(/\s*$/, '') + '\n\n' + append;
    return shape(notesCore.update(db, w.userId, note.id, { title, content: next }), true);
  })
);

// Raw file body (Content-Type = its MIME, X-Filename optional) -> a file/image/audio
// note linked under :id. ?title= sets the note title. Same type allowlist as the app.
router.post(
  '/notes/:id/attachments',
  requireScope('attach'),
  express.raw({ type: () => true, limit: '50mb' }),
  wrap((req) => {
    const { w } = noteFor(req, req.params.id);
    if (!Buffer.isBuffer(req.body) || !req.body.length) throw new HttpError(400, 'empty body');
    const mime = String(req.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const ext = IMAGE_EXT[mime] || AUDIO_EXT[mime] || FILE_EXT[mime];
    if (!ext) throw new HttpError(415, `type ${mime || '(none)'} not allowed`);
    const original = path.basename(String(req.get('x-filename') || `file${ext}`));
    const file = { ...writeUpload(req.body, ext), mimetype: mime, originalname: original };
    try {
      const note = notesCore.createAttachmentNote(db, w.userId, Number(req.params.id), { type: 'file', title: req.query.title || original }, file);
      return shape(note, false);
    } catch (err) {
      fs.unlink(file.path, () => {});
      throw err;
    }
  }, 201)
);

// Raw RFC 822 mail from the mailrouter (+notes@), same headers as /api/mail-in/ingest:
// X-Gm-Msgid, X-Gm-Labels, X-Internal-Date. The sender lookup is mail-ingest's own.
router.post('/mail-in', requireScope('ingest'), express.raw({ type: () => true, limit: '40mb' }), ingestFromRequest);

router.use((req, res) => res.status(404).json({ error: 'not found' }));

module.exports = router;
