# CLAUDE.md

Personal notes app: notes are a link graph, rendered as a 3x3 grid around one centered note. Express + better-sqlite3 (`server/`), no-build vanilla-JS IIFE (`public/`). No bundler, no tests, no lint.

This checkout (`/srv/apps/notes`, port **8050**) serves **notes.ia-ai.se** and is the only running copy of the app. (`test.ia-ai.se` is now a separate client test-sites server in `/srv/platform/websites`, unrelated to this app.)

`notes-android/` is a sub-project in this same git repo: `se.iaai.notes`, native home-screen widgets (a live 3x3 grid, an agenda summary, a nudge tile) plus `SetAlarmActivity` (the web app's "Add phone alarm") for whichever `base_url` (currently notes.ia-ai.se) is baked into it. No app UI of its own, deliberately — the app itself is installed via "Add to Home Screen" on the PWA, not this APK; see `notes-android/CLAUDE.md` for why. Its own Gradle build, unrelated to `npm`/`server/`.

## Run

- `npm start` (= `node server/index.js`). `npm install` for deps.
- **Restart after any `server/` change** — code and `db.js` migrations only load on boot. `public/` static, no restart — but `sw.js` precaches the shell (stale-while-revalidate), so a `public/` change lands on the **2nd** load; bump `CACHE_VERSION` to purge.
- A PostToolUse hook in `.claude/settings.local.json` (gitignored, per-machine) runs `systemctl restart notes.service` after any `server/**` edit. It works for `devuser` (non-root Claude runs as it) via the polkit rule `/etc/polkit-1/rules.d/50-notes-restart.rules` (installed 2026-10-05), which lets `devuser` start/stop/restart `notes.service` only.
- Search with `rg <pattern> .` (ripgrep, `~/.local/bin/rg`, devuser only). Always give a path: without one `rg` reads stdin and hangs when scripted. It follows `.gitignore`, so `node_modules` is skipped.

Env, login backend and the Docker service: [docs/run.md](docs/run.md).

## Rules that do not change

- `data/notes.db` is the **only copy of real user data**. Never rm/reset it. To test server logic, `Database(src).backup(dest)` and run with `DB_PATH` on another `PORT`.
- Schema changes: idempotent `PRAGMA table_info` + `ALTER TABLE` in `db.js`, not `CREATE TABLE` edits.
- **Backups and new schema.** A new *column* needs nothing: backups copy whole rows and restore takes the columns both sides have. A new *table* that points at notes or holds per-user graph data must be added to `server/snapshots.js` (`TABLES`, `clearCurrent`, `loadRows`, `writeAccountDb`'s `sources`) — otherwise backups silently leave it out (and a restore can hit its foreign keys). Same for a new per-user setting column on `users` (`USER_COLS`).

## Where things are written down

Open the one the task needs — none of this is in this file.

| Doc | Open it when |
|---|---|
| [docs/run.md](docs/run.md) | env vars, the `AUTH_BACKEND` login choice, how the Docker service is put together |
| [docs/notes-model.md](docs/notes-model.md) | notes, links, neighbours, attachments, the done-cascade, write conflicts, contacts |
| [docs/offline.md](docs/offline.md) | the PWA: IndexedDB mirror, outbox, warm cache, what works with no network |
| [docs/spaces.md](docs/spaces.md) | shared spaces, what crosses a scope, preview links, leaving a space or deleting an account |
| [docs/reminders.md](docs/reminders.md) | reminders, nudges, their statistics, calendar feed and phone alarm |
| [docs/auth-and-access.md](docs/auth-and-access.md) | sessions and cookies, the widget/calendar/preview tokens, `/_svc/`, push |
| [docs/backup-restore.md](docs/backup-restore.md) | undo coverage, snapshots, backup/export/import and their formats |
| [docs/themes.md](docs/themes.md) | theming, `themes.js`, per-note styles |
| [docs/ocr.md](docs/ocr.md) | 🔎 Read text, the receipt/invoice fences, the app's one Claude call |
| [docs/encryption.md](docs/encryption.md) | the per-note 🔒 lock, the account-wide switch, and their invariants |
| [docs/server-map.md](docs/server-map.md) · [docs/client-map.md](docs/client-map.md) | which file does what, server and client |
| [docs/strategy.md](docs/strategy.md) · [docs/plan/](docs/plan/) | where the app is going |
| `notes-android/CLAUDE.md` | the widget APK |
