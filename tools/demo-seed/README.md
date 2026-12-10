# demo-seed

Builds the **showcase demo workspace** — a whole invented life (notes, links,
reminders, nudge history, GPS, a map trail) in one account, so the app can be
demoed on real-looking data instead of the onboarding chain.

Standalone tooling, like `tools/launch-capture`: not part of the app runtime
(`npm start` / `server/`). It has no deps of its own — it borrows the app's
`better-sqlite3`, `public/themes.js`, `public/phone.js` and
`server/upload-config.js`, so attachments, contact numbers and themes are
written exactly the way the app writes them.

## The account

`DEMO_EMAIL`, default **alf.cromsjo+demo@gmail.com**. The account must already
exist (sign in once to create it). Every statement is scoped to that one
`user_id`, and seeding user 1 is refused outright.

## Run

```
node tools/demo-seed/seed.js              # build it, print the totals, roll back
node tools/demo-seed/seed.js --commit     # keep it
node tools/demo-seed/check.js             # verify it through the running server's API
node tools/demo-seed/access.js login 2    # 2 sign-in links, no email sent
node tools/demo-seed/access.js preview    # public read-only link to the root note
```

`DB_PATH` works here as it does for the app, so a rehearsal can run against a
`Database(src).backup(dest)` copy first. Attachment files are **not** scoped by
`DB_PATH` — they always land in `data/uploads` — which is why a rolled-back dry
run sweeps the files it wrote.

**A re-run is not an update.** It soft-deletes (`status='deleted'`) whatever the
account currently has and builds a fresh graph with new note ids, so any preview
link, pinned shortcut or bookmarked `#id` from the old graph stops resolving —
mint a new preview link afterwards. Nothing is hard-deleted, but take a snapshot
of a `.backup()` copy first anyway (`box snap`, see `/srv/CLAUDE.md`).

## Files

| File | What's in it |
|---|---|
| `lib.js` | the DB handle, timezone maths, insert helpers, the attachment writers, a seeded RNG so a re-run is reproducible |
| `graph.js` | the content — every note, link, reminder, nudge-history row, nav event and GPS point |
| `seed.js` | entry point: runs `graph.js` in one transaction, rolls back unless `--commit` |
| `access.js` | sign-in links and preview links, minted straight into the DB |
| `check.js` | post-seed verification: grid fan-out per hub, agenda contents, pins/GPS/history counts |

## Two things that bite when seeding by hand

- **The grid holds parent + 7** (`NEIGHBOR_LIMIT` in `server/neighbors.js`), and
  the ranking is 60% transition probability from `nav_events`, 25% link recency,
  15% popularity. So a hub with nine children silently hides two of them, and
  `links.created_at` (the per-note `linkAt`) decides which ones show. `check.js`
  flags any hub whose links outnumber its grid.
- **A recurring reminder with `ack_at` NULL rings the moment the app opens**
  (`alarmTriggered` in `public/app.js`) and the alarm popup covers the grid.
  `graph.js` acknowledges them as of *now* — not as of the last local
  occurrence, because "triggered" is evaluated in the *viewer's* timezone, not
  this box's.
