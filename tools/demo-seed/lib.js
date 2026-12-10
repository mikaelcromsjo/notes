/* Shared plumbing for the demo-workspace seeder — see README.md.
 *
 * Everything here is scoped to ONE user_id: every INSERT carries it and every
 * UPDATE filters on it, so this can never touch another account's notes. */
const path = require('path');
const APP = path.resolve(__dirname, '..', '..');
const Database = require(APP + '/node_modules/better-sqlite3');
const themes = require(APP + '/public/themes.js');
const phone = require(APP + '/public/phone.js');
const { writeUpload } = require(APP + '/server/upload-config.js');

const DEMO_EMAIL = process.env.DEMO_EMAIL || 'alf.cromsjo+demo@gmail.com';
const TZ = process.env.DEMO_TZ || 'Europe/Stockholm';
const DB_PATH = process.env.DB_PATH || APP + '/data/notes.db';
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const user = db.prepare('SELECT id FROM users WHERE email = ?').get(DEMO_EMAIL);
if (!user) throw new Error(`no such user: ${DEMO_EMAIL} (set DEMO_EMAIL, or sign in once to create it)`);
const UID = user.id;
if (UID === 1) throw new Error('refusing to seed user 1 — that is the real account');
console.log(`demo user ${DEMO_EMAIL} (id ${UID}) in ${DB_PATH}`);

/* ---------- time helpers (the box is UTC; "09:15" means 09:15 in Stockholm) ---------- */
function tzOffset(ts, tz) {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const p = {};
  for (const { type, value } of dtf.formatToParts(ts)) p[type] = value;
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, p.hour === '24' ? 0 : +p.hour, +p.minute, +p.second);
  return asUTC - Math.floor(ts / 1000) * 1000;
}
function utcFromLocal(y, m, d, hh, mi) {
  const guess = Date.UTC(y, m - 1, d, hh, mi);
  let ts = guess - tzOffset(guess, TZ);
  const off2 = tzOffset(ts, TZ);
  ts = guess - off2;
  return new Date(ts).toISOString();
}
const localParts = (ts) => {
  const p = {};
  for (const { type, value } of new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, hour12: false, weekday: 'short',
    year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(ts)) p[type] = value;
  return p;
};
const localDay = (ts) => { const p = localParts(ts); return `${p.year}-${p.month}-${p.day}`; };
const DOW = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const localDow = (ts) => DOW[localParts(ts).weekday];
const NOW = Date.now();
// next future instant matching a CSV day pattern + HH:MM, searching 0..13 days out
function nextAtFor(daysCsv, time) {
  const [hh, mi] = time.split(':').map(Number);
  const days = daysCsv ? daysCsv.split(',').map(Number) : [];
  for (let i = 0; i <= 14; i++) {
    const probe = NOW + i * 864e5;
    const p = localParts(probe);
    if (days.length && !days.includes(DOW[p.weekday])) continue;
    const at = utcFromLocal(+p.year, +p.month, +p.day, hh, mi);
    if (Date.parse(at) > NOW) return at;
  }
  return null;
}
const oneShotAt = (date, time) => {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mi] = time.split(':').map(Number);
  return utcFromLocal(y, m, d, hh, mi);
};
// an ISO stamp `days` ago at a given Stockholm wall time
function ago(days, hh = 9, mi = 0) {
  const p = localParts(NOW - days * 864e5);
  return utcFromLocal(+p.year, +p.month, +p.day, hh, mi);
}
const dayAgo = (days) => localDay(NOW - days * 864e5);

/* deterministic pseudo-random, so a re-run is reproducible */
let seed = 20261210;
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const randint = (a, b) => a + Math.floor(rnd() * (b - a + 1));

/* ---------- statements ---------- */
const insNote = db.prepare(
  `INSERT INTO notes (title, content, created_at, updated_at, type, attachment_path, attachment_size,
                      created_from_note_id, user_id, status, pinned, lat, lon, theme, theme_children)
   VALUES (@title, @content, @created, @updated, @type, @attachment_path, @attachment_size,
           @parent, @uid, @status, @pinned, @lat, @lon, @theme, @theme_children)`
);
const insLink = db.prepare(
  'INSERT OR IGNORE INTO links (note_a, note_b, created_at, user_id, kind) VALUES (?, ?, ?, ?, ?)'
);
const insReminder = db.prepare(
  `INSERT INTO reminders (note_id, user_id, kind, time, days, date, tz, next_at, ack_at,
                          lat, lon, radius_m, window_start, window_end, track, created_at)
   VALUES (@note_id, @uid, @kind, @time, @days, @date, @tz, @next_at, @ack_at,
           @lat, @lon, @radius_m, @window_start, @window_end, @track, @created)`
);
const insEvent = db.prepare(
  `INSERT INTO reminder_events (reminder_id, note_id, user_id, outcome, rating, day, at)
   VALUES (?, ?, ?, ?, ?, ?, ?)`
);
const insNav = db.prepare(
  'INSERT INTO nav_events (user_id, from_note_id, to_note_id, via, created_at) VALUES (?, ?, ?, ?, ?)'
);
const insLoc = db.prepare(
  'INSERT INTO location_log (user_id, lat, lon, accuracy_m, recorded_at, created_at) VALUES (?, ?, ?, ?, ?, ?)'
);
const insTab = db.prepare(
  'INSERT INTO tabs (note_id, sort_order, is_active, created_at, user_id) VALUES (?, ?, ?, ?, ?)'
);

const ids = {};
function N(key, o) {
  const row = {
    title: o.title,
    content: o.content || '',
    created: o.created || ago(30, 10, 0),
    updated: o.updated || o.created || ago(30, 10, 0),
    type: o.type || 'text',
    attachment_path: o.attachment_path || null,
    attachment_size: o.attachment_size || null,
    parent: o.parent ? ids[o.parent] : null,
    uid: UID,
    status: o.status || 'active',
    pinned: o.pinned ? 1 : 0,
    lat: o.lat == null ? null : o.lat,
    lon: o.lon == null ? null : o.lon,
    theme: o.theme ? JSON.stringify(themes.sanitizeStyle(o.theme)) : null,
    theme_children: o.theme_children ? 1 : 0,
  };
  const id = insNote.run(row).lastInsertRowid;
  ids[key] = id;
  // `linkAt` dates the edge to the parent independently of when the note was
  // written: link recency is 25% of the grid ranking (server/neighbors.js), so
  // it decides which children land in the 3x3 grid first.
  if (o.parent) link(o.parent, key, 'child', o.linkAt || row.created);
  (o.cross || []).forEach((k) => link(key, k, 'cross', row.created));
  return id;
}
function link(aKey, bKey, kind, ts) {
  const a = ids[aKey], b = ids[bKey];
  if (!a || !b) throw new Error(`link: unknown note ${!a ? aKey : bKey}`);
  insLink.run(Math.min(a, b), Math.max(a, b), ts || ago(30, 10, 0), UID, kind);
}
function reminder(noteKey, o) {
  const kind = o.kind || 'time';
  const days = o.days ? o.days.join(',') : '';
  const row = {
    note_id: ids[noteKey], uid: UID, kind,
    time: kind === 'time' ? o.time : '',
    days, date: o.date || null, tz: TZ,
    next_at: o.next_at !== undefined ? o.next_at
      : kind === 'time' ? (o.date ? oneShotAt(o.date, o.time) : nextAtFor(days, o.time))
      : kind === 'anytime' ? nextAtFor(days, o.windowStart || '09:00')
      : null,
    ack_at: o.ack_at || null,
    lat: o.lat == null ? null : o.lat,
    lon: o.lon == null ? null : o.lon,
    radius_m: o.radiusM || null,
    window_start: o.windowStart || null,
    window_end: o.windowEnd || null,
    track: o.track || 0,
    created: o.created || ago(25, 11, 0),
  };
  return insReminder.run(row).lastInsertRowid;
}

/* ---------- invented attachments ---------- */
function svg(body, w = 600, h = 400) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`,
    'utf8'
  );
}
function wavTone(seconds = 3) {
  const rate = 8000, n = rate * seconds, data = Buffer.alloc(n * 2);
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    const env = Math.min(1, t * 4) * Math.min(1, (seconds - t) * 4);
    const v = Math.sin(2 * Math.PI * (220 + 40 * Math.sin(t * 2)) * t) * 0.25 * env;
    data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * 32767))), i * 2);
  }
  const head = Buffer.alloc(44);
  head.write('RIFF', 0); head.writeUInt32LE(36 + data.length, 4); head.write('WAVE', 8);
  head.write('fmt ', 12); head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20);
  head.writeUInt16LE(1, 22); head.writeUInt32LE(rate, 24); head.writeUInt32LE(rate * 2, 28);
  head.writeUInt16LE(2, 32); head.writeUInt16LE(16, 34);
  head.write('data', 36); head.writeUInt32LE(data.length, 40);
  return Buffer.concat([head, data]);
}
const writtenFiles = [];
function upload(buf, ext) {
  const w = writeUpload(buf, ext);
  writtenFiles.push(w.path);
  return { attachment_path: '/uploads/' + w.filename, attachment_size: w.size };
}
// Attachment files land on disk outside the transaction, so a rolled-back dry
// run has to sweep them itself.
function removeWrittenFiles() {
  const fs = require('fs');
  for (const f of writtenFiles) try { fs.unlinkSync(f); } catch {}
  return writtenFiles.length;
}
module.exports = { db, UID, DEMO_EMAIL, N, link, reminder, ids, upload, removeWrittenFiles, svg,
  wavTone, ago, dayAgo, localDay, localDow, utcFromLocal, localParts, nextAtFor, oneShotAt, insEvent,
  insNav, insLoc, insTab, rnd, pick, randint, NOW, TZ, phone };
