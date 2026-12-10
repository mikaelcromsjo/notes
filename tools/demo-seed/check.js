#!/usr/bin/env node
/* Post-seed sanity check, through the running server's own API rather than the
 * tables: every hub must fit the 3x3 grid (parent + 7 — server/neighbors.js's
 * NEIGHBOR_LIMIT), and the agenda must actually have something in it.
 *
 *   node tools/demo-seed/check.js [http://127.0.0.1:8050]
 *
 * It mints a throwaway session for the demo user and deletes it again. */
const crypto = require('crypto');
const H = require('./lib.js');

const ORIGIN = process.argv[2] || `http://127.0.0.1:${process.env.PORT || 8050}`;
const token = crypto.randomBytes(32).toString('base64url');
const sid = crypto.createHash('sha256').update(token).digest('hex');
const now = new Date().toISOString();
H.db.prepare(
  `INSERT INTO sessions (id, user_id, created_at, last_seen_at, expires_at, ua, ip_hash)
   VALUES (?, ?, ?, ?, ?, 'demo-seed check', NULL)`
).run(sid, H.UID, now, now, new Date(Date.now() + 36e5).toISOString());

const get = async (p) => {
  const r = await fetch(ORIGIN + p, { headers: { cookie: 'nico_sess=' + token } });
  if (!r.ok) throw new Error(`${p} -> ${r.status}`);
  return r.json();
};

(async () => {
  let problems = 0;
  try {
    const hubs = H.db
      .prepare(
        `SELECT n.id, n.title, COUNT(l.id) AS links
         FROM notes n LEFT JOIN links l ON l.note_a = n.id OR l.note_b = n.id
         WHERE n.user_id = ? AND n.status != 'deleted'
         GROUP BY n.id HAVING links >= 3 ORDER BY links DESC`
      )
      .all(H.UID);
    for (const hub of hubs) {
      const d = await get(`/api/notes/${hub.id}/neighbors`);
      const shown = (d.parent ? 1 : 0) + d.neighbors.length;
      const over = d.linkCount > 8;
      if (over) problems++;
      console.log(`${over ? '⚠ ' : '  '}${hub.title} — ${d.linkCount} links, ${shown} in the grid` +
        (over ? `  (${d.linkCount - shown} never shown)` : ''));
      console.log(`     ↑ ${d.parent ? d.parent.title : '—'}  →  ${d.neighbors.map((n) => n.title).join(' · ')}`);
    }

    const a = await get(`/api/agenda?tz=${encodeURIComponent(H.TZ)}`);
    const r = a.reminders;
    console.log(`\nagenda — overdue ${r.overdue.length}, today ${r.today.length}, this week ${r.week.length},` +
      ` later ${(r.later || []).length} | nudges ${a.nudges.length} | to-dos ${a.todos.length}` +
      ` | open tasks ${a.openTasks.length} | orphans ${a.orphans.length}`);
    if (r.overdue.length) { problems++; console.log('⚠ something is overdue — it will ring on first open'); }
    if (!r.today.length && !r.week.length) { problems++; console.log('⚠ nothing due this week'); }

    const pins = H.db.prepare("SELECT COUNT(*) c FROM notes WHERE user_id = ? AND pinned = 1 AND status != 'deleted'").get(H.UID).c;
    const gps = H.db.prepare("SELECT COUNT(*) c FROM notes WHERE user_id = ? AND lat IS NOT NULL AND status != 'deleted'").get(H.UID).c;
    const trail = H.db.prepare('SELECT COUNT(*) c FROM location_log WHERE user_id = ?').get(H.UID).c;
    const events = H.db.prepare('SELECT COUNT(*) c FROM reminder_events WHERE user_id = ?').get(H.UID).c;
    console.log(`pins ${pins} | notes with GPS ${gps} | trail points ${trail} | logged nudge answers ${events}`);
    console.log(problems ? `\n${problems} thing(s) to look at` : '\nall good');
  } finally {
    H.db.prepare('DELETE FROM sessions WHERE id = ?').run(sid);
  }
  process.exit(problems ? 1 : 0);
})();
