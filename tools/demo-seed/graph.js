/* The demo graph itself: every note, link, reminder, nudge-history row, nav
 * event and GPS point. Nothing here decides whether to keep it — seed.js runs
 * this inside a transaction and rolls back unless --commit was passed. */
const H = require('./lib.js');
const { db, UID, N, link, reminder, ids, upload, svg, wavTone, ago, dayAgo, localDay, localDow,
  insEvent, insNav, insLoc, insTab, rnd, pick, randint, NOW, phone } = H;

const dial = '+46';
const contact = (name, ph, email) =>
  JSON.stringify({ name, phone: phone.normalize(ph, dial), email });

/* ---------- attachment files (written to data/uploads before the transaction) ---------- */
const FOX = upload(svg(`
  <rect width="600" height="400" fill="#1b1033"/>
  <g transform="translate(300 215)">
    <path d="M-150 -40 L-110 -150 L-55 -80 Z" fill="#e2762f"/>
    <path d="M150 -40 L110 -150 L55 -80 Z" fill="#e2762f"/>
    <path d="M-150 -40 Q0 -120 150 -40 Q110 130 0 150 Q-110 130 -150 -40 Z" fill="#f08a3c"/>
    <path d="M-95 40 Q0 10 95 40 Q60 125 0 140 Q-60 125 -95 40 Z" fill="#fff4e6"/>
    <circle cx="-55" cy="-5" r="13" fill="#20102e"/><circle cx="55" cy="-5" r="13" fill="#20102e"/>
    <circle cx="-50" cy="-10" r="4" fill="#fff"/><circle cx="60" cy="-10" r="4" fill="#fff"/>
    <path d="M0 70 l-22 -18 h44 Z" fill="#20102e"/>
    <path d="M0 88 q-30 26 -52 6 M0 88 q30 26 52 6" stroke="#20102e" stroke-width="5" fill="none"/>
  </g>
  <text x="300" y="372" font-family="sans-serif" font-size="22" fill="#9d8ec4" text-anchor="middle">Fox head — pattern v3 (ears 15% bigger)</text>`), '.svg');

const SKETCH = upload(svg(`
  <rect width="600" height="400" fill="#0f1720"/>
  <g font-family="monospace" font-size="15" fill="#d7e3ef">
    <rect x="30" y="40" width="150" height="62" rx="10" fill="none" stroke="#64d2ff" stroke-width="2"/>
    <text x="48" y="78" fill="#64d2ff">phone / web</text>
    <rect x="225" y="40" width="150" height="62" rx="10" fill="none" stroke="#7c9cff" stroke-width="2"/>
    <text x="256" y="78" fill="#7c9cff">the agent</text>
    <rect x="420" y="40" width="150" height="62" rx="10" fill="none" stroke="#34d399" stroke-width="2"/>
    <text x="452" y="78" fill="#34d399">tool belt</text>
    <rect x="225" y="190" width="150" height="62" rx="10" fill="none" stroke="#fbbf24" stroke-width="2"/>
    <text x="252" y="228" fill="#fbbf24">memory db</text>
    <rect x="225" y="300" width="150" height="62" rx="10" fill="none" stroke="#f472b6" stroke-width="2"/>
    <text x="243" y="338" fill="#f472b6">the humans</text>
    <g stroke="#55657a" stroke-width="2" fill="none">
      <path d="M180 71 H225"/><path d="M375 71 H420"/>
      <path d="M300 102 V190"/><path d="M300 252 V300"/>
    </g>
    <text x="392" y="64" fill="#55657a" font-size="12">calls</text>
    <text x="310" y="150" fill="#55657a" font-size="12">remembers</text>
    <text x="310" y="282" fill="#55657a" font-size="12">asks when unsure</text>
  </g>`), '.svg');

const THUMB = upload(svg(`
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ff2bd6"/><stop offset="1" stop-color="#00e5ff"/></linearGradient></defs>
  <rect width="600" height="400" fill="url(#g)"/>
  <circle cx="470" cy="120" r="70" fill="#fff" opacity=".2"/>
  <text x="40" y="180" font-family="sans-serif" font-weight="800" font-size="62" fill="#120626">60 SECONDS</text>
  <text x="40" y="250" font-family="sans-serif" font-weight="800" font-size="62" fill="#fff">TO EXPLAIN</text>
  <text x="40" y="320" font-family="sans-serif" font-weight="800" font-size="62" fill="#120626">AN AGENT</text>
  <text x="40" y="365" font-family="sans-serif" font-size="20" fill="#2c0b3f">thumbnail draft — take 4</text>`), '.svg');

const VOICE = upload(wavTone(4), '.wav');

const RIDER = upload(Buffer.from(
`PUPPET SHOW — TECHNICAL RIDER
"The Moon Cheese Heist" (25 min, ages 4-9)

Stage        1 table, 180 x 80 cm, black cloth (we bring the cloth)
Power        2 sockets behind the table
Light         warm wash front, one cold spot for the moon
Sound        1 small speaker, 3.5 mm jack. Cues on my phone.
Blackout     needed for the glow-in-the-dark moon prop (scene 4)
Get-in       45 min. Get-out 20 min.
Audience     max 60 kids seated on the floor

Bring:  fox, mouse, moon, 2 clouds, cheese wheel, the hat
Do NOT forget the hat. Again.
`, 'utf8'), '.txt');

/* =================== the graph =================== */
const build = db.transaction(() => {
  const old = db.prepare("SELECT COUNT(*) c FROM notes WHERE user_id = ? AND status != 'deleted'").get(UID).c;
  if (old) console.log('retiring', old, 'notes from the previous demo graph (soft delete, reversible)');
  db.prepare("UPDATE notes SET status = 'deleted', pinned = 0 WHERE user_id = ? AND status != 'deleted'").run(UID);
  db.prepare('DELETE FROM reminders WHERE user_id = ?').run(UID);
  db.prepare('DELETE FROM reminder_events WHERE user_id = ?').run(UID);
  db.prepare('DELETE FROM tabs WHERE user_id = ?').run(UID);
  db.prepare('DELETE FROM nav_events WHERE user_id = ?').run(UID);
  db.prepare('DELETE FROM location_log WHERE user_id = ?').run(UID);

  /* ---- root ---- */
  N('me', {
    title: 'Me',
    pinned: 1,
    created: ago(240, 9, 12), updated: ago(1, 21, 40),
    content: `Everything hangs off this card. Tap a neighbour to walk into it.

- [[Mom]] — Sunday calls, the 70th, the orchid situation
- [[Work]] — two things in flight: [[AI Agent]] and [[Video Presenter]]
- [[Hobbies]] — mostly [[Puppet Shows]] these days
- [[Health & Body]] — breathwork, and the dentist I keep postponing
- [[Travel & Van]] — Lofoten in June, Tenerife in February
- [[Home]] — plants, a sourdough with a name
- [[Someday / Maybe]] — the fun list

@me`,
  });

  /* ================= MOM ================= */
  N('mom', {
    title: 'Mom', parent: 'me', pinned: 1, linkAt: ago(205, 12, 0),
    created: ago(230, 18, 20), updated: ago(2, 19, 5),
    content: `Birgitta. 69 (for eight more weeks).

Calls on Sundays — see [[Sunday call with Mom]]. The big one is [[Mom's 70th birthday party]].

She has decided she "doesn't need a smartphone", which is why [[Fix Mom's wifi]] exists.

@calls`,
  });
  N('mom-contact', {
    title: 'Mom 📞', parent: 'mom', type: 'contact', linkAt: ago(230, 12, 0),
    attachment_path: contact('Birgitta Lindell', '0702 14 88 31', 'birgitta.lindell@example.com'),
    created: ago(230, 18, 22), updated: ago(230, 18, 22),
  });
  N('mom-call', {
    title: 'Sunday call with Mom', parent: 'mom', linkAt: ago(20, 12, 0),
    created: ago(210, 17, 0), updated: ago(3, 18, 2),
    content: `Six o'clock, every Sunday. She answers on the second ring and says "oh, is it Sunday already".

Running list of things to tell her:
- [ ] the puppet show got booked at the city library
- [ ] Nordkap signed
- [x] no, the van did not break down again
- [ ] ask what she actually wants for the 70th

@calls`,
  });
  N('mom-70', {
    title: "Mom's 70th birthday party", parent: 'mom', status: 'todo', linkAt: ago(10, 12, 0),
    created: ago(60, 20, 10), updated: ago(4, 22, 30),
    lat: 56.8790, lon: 14.8059,
    content: `14 February. Her kitchen holds 11 people if nobody brings a coat.

- [ ] book the fiddler (Åke, says yes to everything, shows up 50% of the time)
- [ ] cake: three layers, no marzipan, she is very clear about the marzipan
- [x] borrow chairs from the neighbour
- [ ] secretly invite cousin Lo
- [ ] print the 1976 photos — the one of her on the moped

Venue: her kitchen in Växjö, same as [[Mom's house]].
@errand`,
  });
  N('mom-house', {
    title: "Mom's house", parent: 'mom', linkAt: ago(228, 12, 0),
    lat: 56.8790, lon: 14.8059,
    created: ago(228, 12, 0), updated: ago(40, 11, 0),
    content: `Växjö. Yellow, two apple trees, the gate that sticks.

Spare key is in the green boot by the door. The orchids are a standing instruction — see the arrival reminder on this note.

@errand`,
  });
  N('mom-wifi', {
    title: "Fix Mom's wifi", parent: 'mom', status: 'waiting', linkAt: ago(45, 12, 0),
    created: ago(45, 19, 0), updated: ago(9, 20, 12),
    content: `Waiting on the ISP to post the new router. They said "5-7 working days" on 24 November.

Her diagnosis: "the internet is in the wrong room."
She may be right.

@waiting @calls`,
  });
  N('mom-orchid', {
    title: 'Orchid rescue plan', parent: 'mom', linkAt: ago(38, 12, 0),
    created: ago(38, 16, 0), updated: ago(38, 16, 0),
    content: `Three ice cubes a week. Not a watering can. Not "a good soak". Three ice cubes.

Written down because I will be asked again.`,
  });

  /* ================= WORK ================= */
  N('work', {
    title: 'Work', parent: 'me', pinned: 1, linkAt: ago(200, 12, 0),
    created: ago(235, 8, 30), updated: ago(1, 16, 45),
    theme_children: 1,
    theme: { colors: { bg: '#0f1720', surface: '#17202b', text: '#dbe6f1', accent: '#64d2ff', border: '#26323f' }, font: 'inter' },
    content: `Two things in flight, one invoice out the door.

- [[AI Agent]] — the Nordkap pilot
- [[Video Presenter]] — the talking-head pipeline
- [[Office]] · [[Standup]] · [[Invoice #104 — Nordkap AB]]

Rule for this quarter: no third project. (Written down so I can ignore it later.)
@work`,
  });
  N('office', {
    title: 'Office', parent: 'work',
    lat: 59.3155, lon: 18.0720,
    created: ago(220, 8, 10), updated: ago(12, 9, 0),
    content: `Södermalm, third floor, the door code that changes every January.

Good light until 14:00, then it's a lamp situation. The receipts live in the desk drawer — there's an arrival reminder on this note for exactly that reason.

@office`,
  });
  N('standup', {
    title: 'Standup', parent: 'work',
    created: ago(180, 9, 15), updated: ago(5, 9, 20),
    content: `09:15, weekdays, eleven minutes if nobody says "quick question".

Format: yesterday / today / stuck on.
@work`,
  });
  N('invoice', {
    title: 'Invoice #104 — Nordkap AB', parent: 'work', status: 'done',
    created: ago(70, 15, 0), updated: ago(21, 10, 15),
    content: `48 500 SEK, 30 days. Paid 19 November, two days early, which has never happened before and will not happen again.

@admin`,
  });

  /* ---- AI Agent ---- */
  N('agent', {
    title: 'AI Agent', parent: 'work', pinned: 1,
    created: ago(120, 10, 0), updated: ago(1, 17, 20),
    content: `The Nordkap pilot: an agent that reads their support inbox, drafts a reply, and asks a human before anything leaves the building.

- [[Demo day — Nordkap]] — Thursday, 13:00, their office
- [[Agent demo script]] · [[Prompt library]] · [[Architecture sketch]]
- [[🐛 Agent loops on an empty tool result]]
- [[Sara Lindqvist]] is the one to convince
- [[Agent dashboard]] (link)

Cross-reference for later: [[Puppet show about an AI agent]].
@work`,
  });
  N('agent-script', {
    title: 'Agent demo script', parent: 'agent', status: 'todo',
    created: ago(30, 14, 0), updated: ago(2, 23, 10),
    content: `Nine minutes. Boring on purpose — nothing live that can fail.

- [x] 0:00 one real customer email, read out loud
- [x] 1:30 the agent drafts a reply
- [ ] 3:00 the agent gets it wrong on purpose and asks for help  ← **this is the whole pitch**
- [ ] 5:00 the approve button
- [ ] 6:30 numbers: 41 min → 4 min per ticket
- [ ] 8:00 shut up and let Sara talk

@work @demo`,
  });
  N('agent-prompts', {
    title: 'Prompt library', parent: 'agent',
    created: ago(100, 11, 30), updated: ago(8, 13, 45),
    content: `Things that actually moved the needle:

1. "If the answer isn't in the docs, say so and stop." — cut invented policies to zero.
2. Give it the refund rules as a table, not prose.
3. One example of a *bad* reply beats five good ones.
4. Let it ask one clarifying question. Only one.

Things that did nothing: being polite to it, ALL CAPS, promising it a tip.
@work`,
  });
  N('agent-sketch', {
    title: 'Architecture sketch', parent: 'agent', type: 'image',
    attachment_path: SKETCH.attachment_path, attachment_size: SKETCH.attachment_size,
    created: ago(99, 12, 0), updated: ago(99, 12, 0),
    content: 'Five boxes. If it needs a sixth box, it needs a second meeting.',
  });
  N('agent-bug', {
    title: '🐛 Agent loops on an empty tool result', parent: 'agent', status: 'todo',
    created: ago(6, 23, 40), updated: ago(1, 8, 15),
    content: `Search returns zero rows → the agent re-runs the same search. Forever. Cheerfully.

Repro: ask about order "NK-00000".
Fix idea: an empty result is a *fact*, not a failure — feed it back as "0 rows, stop searching".

Found this at 23:40 which is when all the good bugs are found.
@work @bug`,
  });
  N('agent-demo-day', {
    title: 'Demo day — Nordkap', parent: 'agent', status: 'todo',
    lat: 59.3345, lon: 18.0713,
    created: ago(20, 9, 0), updated: ago(1, 18, 0),
    content: `Thursday 13:00, their office at Norrmalm. Nine minutes of [[Agent demo script]], then questions.

- [ ] laptop charged + the backup laptop
- [ ] offline copy of the demo data
- [ ] HDMI dongle (the real one, not the one from the drawer)
- [ ] print four pages of [[Prompt library]]

@work @demo`,
  });
  N('sara', {
    title: 'Sara Lindqvist', parent: 'agent-demo-day', type: 'contact',
    attachment_path: contact('Sara Lindqvist (Nordkap AB)', '070-918 44 02', 'sara.lindqvist@nordkap.example'),
    created: ago(118, 9, 40), updated: ago(118, 9, 40),
  });
  N('agent-dash', {
    title: 'Agent dashboard', parent: 'agent-demo-day', type: 'app',
    attachment_path: 'https://notes.ia-ai.se/',
    created: ago(90, 10, 0), updated: ago(90, 10, 0),
    content: 'Tap 🔗 Open. Tickets in, drafts out, how often a human changed something.',
  });

  /* ---- Video Presenter ---- */
  N('video', {
    title: 'Video Presenter', parent: 'work',
    created: ago(110, 13, 0), updated: ago(2, 20, 30),
    content: `A pipeline that turns a written script into a talking head that doesn't look haunted.

- [[Script: 60 seconds on agents]] · [[Thumbnail draft]]
- [[Record intro — take 4]] — the eyes are still wrong
- [[Studio]] — and the mic cable curse
- [[Render queue is 3 h long]]
- [[Voice memo — intro idea]]

@work`,
  });
  N('video-script', {
    title: 'Script: 60 seconds on agents', parent: 'video',
    created: ago(40, 16, 0), updated: ago(7, 21, 0),
    content: `**0-8s** "An agent is a program that can decide what to do next."
**8-20s** A chatbot answers. An agent *acts* — it reads, it looks things up, it writes back.
**20-35s** The interesting part isn't the answer. It's knowing when to stop and ask a human.
**35-50s** Here's one doing that. (cut to the Nordkap demo)
**50-60s** "It asked. That's the feature."

Read it slower than feels natural. Every single time.`,
  });
  N('video-thumb', {
    title: 'Thumbnail draft', parent: 'video', type: 'image',
    attachment_path: THUMB.attachment_path, attachment_size: THUMB.attachment_size,
    created: ago(39, 17, 0), updated: ago(39, 17, 0),
    content: 'Take 4. Too much pink? There is no such thing as too much pink. (There is.)',
  });
  N('video-take4', {
    title: 'Record intro — take 4', parent: 'video', status: 'todo',
    created: ago(10, 11, 0), updated: ago(3, 14, 20),
    content: `Takes 1-3 are on the drive, all unusable:

1. blinked once in 40 seconds, like a hostage
2. said "basically" nine times
3. neighbour's leaf blower, 0:41

Take 4: morning light, blink like a human, no "basically".
@studio`,
  });
  N('studio', {
    title: 'Studio', parent: 'video',
    lat: 59.3027, lon: 18.0953,
    created: ago(108, 10, 0), updated: ago(15, 12, 0),
    content: `Borrowed corner of a friend's workshop in Hammarby. Blackout curtain, one soft box, a chair that squeaks in B flat.

The mic cable with the intermittent fault is the grey one. Throw it away. There is an arrival reminder on this note about exactly that, and the cable is still here.
@studio`,
  });
  N('video-queue', {
    title: 'Render queue is 3 h long', parent: 'video', status: 'waiting',
    created: ago(4, 22, 0), updated: ago(4, 22, 0),
    content: `Started 22:05. Will finish while I'm asleep, which is the only good thing about a 3-hour render.

@waiting`,
  });
  N('video-voice', {
    title: 'Voice memo — intro idea', parent: 'video', type: 'audio',
    attachment_path: VOICE.attachment_path, attachment_size: VOICE.attachment_size,
    created: ago(12, 7, 40), updated: ago(12, 7, 40),
    content: 'Recorded while walking. Four seconds of humming, then the actual idea. Mostly humming.',
  });

  /* ================= HOBBIES ================= */
  N('hobbies', {
    title: 'Hobbies', parent: 'me', linkAt: ago(210, 12, 0),
    created: ago(232, 20, 0), updated: ago(2, 21, 10),
    content: `- [[Puppet Shows]] — the serious one
- [[Climbing]] — Tuesdays, badly
- [[Accordion practice]] — 20 minutes, three times a week
- [[Bird list 2026]] — 61 species, one disputed

@fun`,
  });
  N('puppets', {
    title: 'Puppet Shows', parent: 'hobbies', pinned: 1, linkAt: ago(8, 12, 0),
    created: ago(200, 19, 30), updated: ago(1, 22, 15),
    theme_children: 1,
    theme: { colors: { bg: '#1b1033', surface: '#271a46', text: '#f3eaff', accent: '#f08a3c', border: '#46306e', pin: '#ff8ad1', todo: '#ffd166' }, font: 'nunito', bg: { img: 'preset:aurora', hue: 285, dim: 25 }, cardAlpha: 92, glow: 35 },
    content: `Hand puppets, a folding table, 25 minutes, no interval.

In flight: [[Show: City Library]] on Saturday.
- [[🦊 Fox puppet head]] · [[Fox head — pattern v3]]
- [[Script: The Moon Cheese Heist]] · [[Technical rider]]
- [[Puppet theatre build]] — stalled, as all theatre builds are
- [[Eva Nyström — library booking]]
- [[Moon prop glow test]] ✅

@fun`,
  });
  N('fox-head', {
    title: '🦊 Fox puppet head', parent: 'puppets', status: 'todo',
    created: ago(35, 21, 0), updated: ago(2, 22, 40),
    content: `Third attempt. The first two looked like a very worried dog.

- [x] cut pattern v3 (ears 15% bigger)
- [x] foam base
- [ ] glue the snout — hot glue, not wood glue, remember the incident
- [ ] eyes: 12 mm, slightly too far apart (reads better from row 3)
- [ ] the fur, which is the part I'm avoiding

@craft`,
  });
  N('fox-pattern', {
    title: 'Fox head — pattern v3', parent: 'fox-head', type: 'image',
    attachment_path: FOX.attachment_path, attachment_size: FOX.attachment_size,
    created: ago(34, 20, 0), updated: ago(34, 20, 0),
    content: 'The ears are the whole personality. Bigger than feels sensible.',
  });
  N('moon-script', {
    title: 'Script: The Moon Cheese Heist', parent: 'puppets',
    created: ago(150, 18, 0), updated: ago(6, 23, 0),
    content: `25 minutes, ages 4-9. Four scenes, one blackout, zero rehearsal time.

**1. The rumour** — Mouse hears the moon is made of cheese. Fox does not believe it but is hungry.
**2. The ladder** — They build a ladder out of chairs. The kids are asked to count the chairs. They will count wrong, loudly, and that's the best 40 seconds of the show.
**3. The climb** — Clouds get in the way. One cloud has opinions.
**4. The moon** — Blackout. The glow-in-the-dark moon prop. Mouse takes one bite: it's *not* cheese, it's better — it's "the place you can see your whole house from".
Fox, grudgingly: "...fine. That is better than cheese."

Curtain. Cheese is handed out at the door. Real cheese.

Note from the last show: do not let a four-year-old hold the moon.`,
  });
  N('library-show', {
    title: 'Show: City Library', parent: 'puppets', status: 'todo', pinned: 1,
    lat: 59.3416, lon: 18.0556,
    created: ago(25, 10, 0), updated: ago(1, 20, 0),
    content: `Saturday 15:00, the children's floor. 60 kids, 20 parents, one librarian who has seen things.

- [x] confirm with [[Eva Nyström — library booking]]
- [x] send [[Technical rider]]
- [ ] pack: fox, mouse, moon, 2 clouds, cheese wheel, **the hat**
- [ ] cue sounds on the phone, airplane mode on
- [ ] buy the real cheese (Friday, not Saturday — learned this the hard way)
- [ ] 45 min get-in, so arrive 14:00

@errand @fun`,
  });
  N('rider', {
    title: 'Technical rider', parent: 'library-show', type: 'file',
    attachment_path: RIDER.attachment_path, attachment_size: RIDER.attachment_size,
    created: ago(80, 12, 0), updated: ago(80, 12, 0),
    content: 'One page to send to whoever is booking. Includes the hat clause.',
  });
  N('theatre-build', {
    title: 'Puppet theatre build', parent: 'puppets', status: 'waiting',
    created: ago(95, 17, 0), updated: ago(30, 19, 0),
    content: `Folding frame, 180 x 80, black cloth. Waiting on the hinges I ordered from a man in Jönköping who answers email on Thursdays.

@waiting @craft`,
  });
  N('eva', {
    title: 'Eva Nyström — library booking', parent: 'library-show', type: 'contact',
    attachment_path: contact('Eva Nyström (Stadsbiblioteket)', '08 508 310 60', 'eva.nystrom@bibliotek.example'),
    created: ago(26, 9, 0), updated: ago(26, 9, 0),
  });
  N('moon-prop', {
    title: 'Moon prop glow test', parent: 'puppets', status: 'done',
    created: ago(33, 22, 0), updated: ago(28, 22, 30),
    content: `Charged it under the desk lamp for 20 minutes: glows for 11 minutes, which is 7 minutes longer than scene 4.

Verdict: ✅. Do it again on the day, in the actual room.`,
  });
  N('climbing', {
    title: 'Climbing', parent: 'hobbies', linkAt: ago(30, 12, 0),
    lat: 59.3058, lon: 18.1283,
    created: ago(190, 18, 0), updated: ago(5, 21, 30),
    content: `Tuesdays at the gym in Sickla. Currently stuck on the same purple 6a as in September. The 6a is fine. I am the problem.

Grip strength is up, patience is down.
@fun`,
  });
  N('accordion', {
    title: 'Accordion practice', parent: 'hobbies', linkAt: ago(20, 12, 0),
    created: ago(130, 19, 0), updated: ago(1, 19, 40),
    content: `20 minutes, Mon/Wed/Fri, bellows exercises first.

Repertoire: one waltz, half a polka, and the theme from [[Script: The Moon Cheese Heist]] which I am writing myself and which is, honestly, not good yet.

The neighbours have said nothing, which I'm choosing to read as encouragement.
@fun`,
  });
  N('birds', {
    title: 'Bird list 2026', parent: 'hobbies', linkAt: ago(40, 12, 0),
    created: ago(300, 7, 0), updated: ago(11, 8, 10),
    content: `61 species. Target 75 before New Year, which is not going to happen.

- [x] waxwing — a flock of 40 in the rowan outside the office, 2 December
- [x] goshawk — over the allotments, probably
- [ ] bullfinch — every winter except this one
- [ ] great grey owl — the dream, the unrealistic dream
- [ ] whatever was making that noise at [[Summer house]] in August (disputed, counted anyway)

@fun`,
  });

  /* ================= HEALTH ================= */
  N('health', {
    title: 'Health & Body', parent: 'me', linkAt: ago(215, 12, 0),
    created: ago(225, 7, 0), updated: ago(1, 7, 30),
    content: `- [[Morning breathwork]] — the streak I actually keep
- [[Push-ups]] — the streak I don't
- [[Dentist — Dr. Palm]] — booked at last
- [[Sleep notes]]

@me`,
  });
  N('breathwork', {
    title: 'Morning breathwork', parent: 'health', linkAt: ago(12, 12, 0),
    created: ago(120, 6, 45), updated: ago(1, 7, 10),
    content: `Ten minutes, before coffee, before the phone. 4-7-8, then two minutes of nothing.

The nudge on this note is a soft one: it picks a minute somewhere in the morning window instead of ringing at an exact time. Done/skip and a ★ rating get logged — tap **📈 Statistics** in the alarm editor to see the last month.

What the ratings actually track: 5 = didn't think about the day once. 2 = made a mental to-do list the whole time.
@me`,
  });
  N('pushups', {
    title: 'Push-ups', parent: 'health', linkAt: ago(40, 12, 0),
    created: ago(80, 8, 0), updated: ago(2, 18, 0),
    content: `Three sets, somewhere in the day. The nudge asks; I answer honestly, which is the only reason the numbers are interesting.

@me`,
  });
  N('dentist', {
    title: 'Dentist — Dr. Palm', parent: 'health', status: 'todo', linkAt: ago(15, 12, 0),
    lat: 59.3345, lon: 18.0632,
    created: ago(15, 11, 0), updated: ago(15, 11, 0),
    content: `8 January, 10:30. Booked after fourteen months of "I'll call next week".

- [ ] actually go
@errand`,
  });
  N('sleep', {
    title: 'Sleep notes', parent: 'health', linkAt: ago(60, 12, 0),
    created: ago(60, 23, 0), updated: ago(3, 23, 50),
    content: `Pattern so far: screens after 22:30 cost about 45 minutes. Known. Ignored nightly.

Best week this autumn was the one with no evening renders. There's a lesson in there and I'm not taking it.`,
  });

  /* ================= TRAVEL ================= */
  N('travel', {
    title: 'Travel & Van', parent: 'me', linkAt: ago(225, 12, 0),
    created: ago(220, 21, 0), updated: ago(2, 22, 0),
    theme: { colors: { accent: '#ea580c' }, bg: { img: 'preset:sunset', dim: 20 }, cardAlpha: 94 },
    content: `- [[Lofoten road trip]] — June, the real one
- [[Winter sun — Tenerife]] — February, the cheap one
- [[Van: service before spring]] · [[Passport renewal]]
- [[Summer house]]

@travel`,
  });
  N('lofoten', {
    title: 'Lofoten road trip', parent: 'travel', linkAt: ago(8, 12, 0),
    lat: 68.2089, lon: 13.6180,
    created: ago(120, 22, 0), updated: ago(8, 23, 15),
    content: `June. 2 100 km up, the ferry at Bodø, then sleep wherever the light looks good.

- [ ] book the ferry the day bookings open (1 February, 08:00)
- [ ] new water pump for the van
- [ ] the drying line that doesn't strangle the back door
- [x] tide tables saved offline
- [ ] decide whether the accordion comes (it comes)

Midnight sun means no headlamp and no excuse to stop driving. Set an alarm to sleep.
@travel`,
  });
  N('tenerife', {
    title: 'Winter sun — Tenerife', parent: 'travel', linkAt: ago(12, 12, 0),
    lat: 28.2916, lon: -16.6291,
    created: ago(50, 20, 0), updated: ago(10, 21, 0),
    content: `Nine days in February, flights were 1 190 SEK which felt illegal.

Plan: walk in the mornings, write in the afternoons, no laptop after 16:00. That last one is a lie but it's a nice lie.
@travel`,
  });
  N('van', {
    title: 'Van: service before spring', parent: 'travel', status: 'todo', linkAt: ago(20, 12, 0),
    lat: 59.2704, lon: 17.9959,
    created: ago(42, 16, 0), updated: ago(6, 17, 0),
    content: `Workshop in Tumba, the one that doesn't sigh at a 2006 Transit.

- [ ] cambelt (overdue, don't think about it)
- [ ] rear brakes
- [ ] the heater fan that only works on 3
- [ ] ask about the smell. Describe the smell. "Warm biscuit."

@errand`,
  });
  N('passport', {
    title: 'Passport renewal', parent: 'travel', status: 'todo', linkAt: ago(30, 12, 0),
    created: ago(18, 9, 0), updated: ago(18, 9, 0),
    content: `Expires in April. Tenerife is in February. This is fine, but only just.

- [ ] book a slot at the police station
- [ ] photo (no smiling, apparently a rule)
@errand`,
  });

  /* ================= HOME ================= */
  N('home', {
    title: 'Home', parent: 'me', linkAt: ago(220, 12, 0),
    created: ago(226, 19, 0), updated: ago(1, 19, 0),
    content: `- [[Sourdough: Sixten]] — yes, the starter has a name
- [[Plants]] — four survivors
- [[Summer house]] — the one with the noise
- [[The attic shelf]] ✅

@home`,
  });
  N('sourdough', {
    title: 'Sourdough: Sixten', parent: 'home', linkAt: ago(10, 12, 0),
    created: ago(400, 8, 0), updated: ago(2, 8, 20),
    content: `Three years old in March. Named by a four-year-old who was very firm about it.

Feed twice a week: 50 g flour, 50 g water, stir, back in the fridge. He smells like green apples when happy and like nail polish when neglected.

Current state: happy.
@home`,
  });
  N('plants', {
    title: 'Plants', parent: 'home', linkAt: ago(20, 12, 0),
    created: ago(210, 10, 0), updated: ago(4, 10, 0),
    content: `The monstera (enormous), the fiddle leaf (sulking), two succulents (indestructible), and the basil (dead, twice).

Thursday is watering day. The nudge on this one is info-only — it just says the thing and logs nothing.
@home`,
  });
  N('summerhouse', {
    title: 'Summer house', parent: 'home', linkAt: ago(30, 12, 0),
    lat: 57.9436, lon: 19.1452,
    created: ago(215, 14, 0), updated: ago(20, 15, 0),
    content: `Fårö. Not mine — a cousin's — but mine for two weeks in August.

No wifi, which is the entire point. The outdoor shower, the gate, the noise in the roof in [[Bird list 2026]].
@travel`,
  });
  N('attic', {
    title: 'The attic shelf', parent: 'home', status: 'done', linkAt: ago(50, 12, 0),
    created: ago(55, 15, 0), updated: ago(48, 18, 0),
    content: `Built it. It's level. Nobody believes me, so: it's level.`,
  });

  /* ================= SOMEDAY ================= */
  N('someday', {
    title: 'Someday / Maybe', parent: 'me', linkAt: ago(230, 12, 0),
    created: ago(218, 23, 0), updated: ago(3, 23, 30),
    content: `No dates, no pressure, no guilt. Just the good list.

- [[Puppet show about an AI agent]]
- [[Learn to play the moon waltz properly]]
- [[Build a treehouse]]
- [[Open a nine-seat cinema]]

@someday`,
  });
  N('puppet-agent', {
    title: 'Puppet show about an AI agent', parent: 'someday',
    cross: ['puppets', 'agent'],
    created: ago(14, 23, 20), updated: ago(1, 23, 55),
    content: `The idea that will not leave: a puppet who can only do what it's told, learning to say "I don't know".

Working title: *The Puppet Who Asked*.
Scene one: the strings ask the puppet what it wants. Nobody has ever asked before.

This one links sideways to both [[Puppet Shows]] and [[AI Agent]] — a cross-reference, not a child of either. Which is the point: it's the same idea wearing two hats.`,
  });
  N('moon-waltz', {
    title: 'Learn to play the moon waltz properly', parent: 'someday',
    cross: ['accordion'],
    created: ago(90, 22, 0), updated: ago(20, 22, 0),
    content: `It's three chords. It has been three chords for four months.`,
  });
  N('treehouse', {
    title: 'Build a treehouse', parent: 'someday',
    lat: 59.3621, lon: 17.8721,
    created: ago(170, 20, 0), updated: ago(60, 20, 0),
    content: `The oak by the allotments. Two platforms, a rope ladder, a bucket on a string for sending up sandwiches.

Entirely theoretical. The bucket is the part I've thought about most.
@someday`,
  });
  N('cinema', {
    title: 'Open a nine-seat cinema', parent: 'someday',
    created: ago(160, 23, 0), updated: ago(95, 23, 0),
    content: `Nine seats. One film a week, chosen by whoever came last week. Popcorn included in the ticket, no large sizes, no adverts, no trailers.

Economics: terrible. Everything else: perfect.`,
  });

  /* ---------- a couple of extra cross-links, so the graph isn't a pure tree ---------- */
  link('mom-70', 'mom-house', 'cross', ago(60, 20, 15));
  link('video-script', 'agent', 'cross', ago(40, 16, 10));
  link('lofoten', 'accordion', 'cross', ago(8, 23, 20));
  link('birds', 'summerhouse', 'cross', ago(11, 8, 15));
  link('fox-head', 'library-show', 'cross', ago(25, 11, 0));

  /* =================== reminders =================== */
  const R = {};
  R.momCall = reminder('mom-call', { time: '18:00', days: [0], track: 1, created: ago(210, 17, 5) });
  R.mom70 = reminder('mom-70', { time: '09:00', date: '2027-02-14', created: ago(60, 20, 20) });
  R.orchid = reminder('mom-house', {
    kind: 'location', lat: 56.8790, lon: 14.8059, radiusM: 250, days: [], date: null,
    created: ago(38, 16, 10),
  });
  R.standup = reminder('standup', { time: '09:15', days: [1, 2, 3, 4, 5], created: ago(180, 9, 20) });
  R.demoDay = reminder('agent-demo-day', { time: '12:00', date: dayAgo(-7).slice(0, 10), created: ago(20, 9, 10) });
  R.mic = reminder('studio', {
    kind: 'location', lat: 59.3027, lon: 18.0953, radiusM: 150, created: ago(15, 12, 10),
  });
  R.receipts = reminder('office', {
    kind: 'location', lat: 59.3155, lon: 18.0720, radiusM: 120, created: ago(12, 9, 10),
  });
  R.show = reminder('library-show', { time: '13:00', date: nextSaturday(), created: ago(25, 10, 15) });
  R.breath = reminder('breathwork', {
    kind: 'anytime', days: [0, 1, 2, 3, 4, 5, 6], windowStart: '06:30', windowEnd: '09:30',
    track: 2, created: ago(120, 6, 50), ack_at: ago(0, 7, 12),
  });
  R.accordion = reminder('accordion', {
    kind: 'anytime', days: [1, 3, 5], windowStart: '17:00', windowEnd: '21:00',
    track: 1, created: ago(130, 19, 10), ack_at: ago(1, 19, 40),
  });
  R.sixten = reminder('sourdough', {
    kind: 'anytime', days: [2, 6], windowStart: '08:00', windowEnd: '20:00',
    track: 1, created: ago(200, 8, 10), ack_at: ago(2, 8, 20),
  });
  R.plants = reminder('plants', {
    kind: 'anytime', days: [4], windowStart: '09:00', windowEnd: '20:00',
    track: 0, created: ago(210, 10, 10),
  });
  R.pushups = reminder('pushups', {
    kind: 'anytime', days: [1, 2, 3, 4, 5, 6, 0], windowStart: '07:00', windowEnd: '22:00',
    track: 1, created: ago(80, 8, 10), ack_at: ago(2, 18, 0),
  });
  R.dentist = reminder('dentist', { time: '09:30', date: '2027-01-08', created: ago(15, 11, 10) });
  R.passport = reminder('passport', { time: '10:00', date: dayAgo(-18).slice(0, 10), created: ago(18, 9, 10) });
  R.van = reminder('van', { time: '08:30', date: dayAgo(-21).slice(0, 10), created: ago(42, 16, 10) });
  R.climb = reminder('climbing', { time: '18:30', days: [2], created: ago(190, 18, 10) });
  // Two one-shots later today, so the agenda's "Today" section is never empty
  // on the day the demo is shown.
  R.take4Today = reminder('video-take4', { time: '18:00', date: H.localDay(NOW), created: ago(2, 12, 0) });
  R.foxToday = reminder('fox-head', { time: '20:30', date: H.localDay(NOW), created: ago(2, 12, 0) });
  R.pep = reminder('sleep', {
    kind: 'anytime', days: [0, 1, 2, 3, 4, 5, 6], windowStart: '22:00', windowEnd: '23:30',
    track: 0, created: ago(60, 23, 10),
  });

  /* ---- invented nudge history, so the ★ statistics view has something to draw ---- */
  // breathwork: 100 days, strong streaks, a holiday gap, ratings 2-5
  for (let d = 100; d >= 0; d--) {
    if (d >= 44 && d <= 52) continue;                       // away, nothing logged
    const at = ago(d, 7, randint(0, 50));
    const day = dayAgo(d);
    const r = rnd();
    if (r < 0.13) { insEvent.run(R.breath, ids['breathwork'], UID, 'skip', null, day, at); continue; }
    if (r < 0.19) continue;                                  // missed
    const rating = pick([3, 4, 4, 4, 5, 5, 5, 2]);
    insEvent.run(R.breath, ids['breathwork'], UID, 'done', rating, day, at);
  }
  // accordion: Mon/Wed/Fri only, 70 days
  for (let d = 70; d >= 0; d--) {
    if (![1, 3, 5].includes(localDow(NOW - d * 864e5))) continue;
    const r = rnd();
    if (r < 0.28) { if (r < 0.14) insEvent.run(R.accordion, ids['accordion'], UID, 'skip', null, dayAgo(d), ago(d, 19, randint(0, 55))); continue; }
    insEvent.run(R.accordion, ids['accordion'], UID, 'done', null, dayAgo(d), ago(d, 19, randint(0, 55)));
  }
  // push-ups: honest, i.e. patchy
  for (let d = 60; d >= 0; d--) {
    const r = rnd();
    if (r < 0.45) continue;
    insEvent.run(R.pushups, ids['pushups'], UID, r < 0.62 ? 'skip' : 'done', null, dayAgo(d), ago(d, randint(8, 20), randint(0, 59)));
  }
  // sourdough: Tue/Sat, very reliable (Sixten is loved)
  for (let d = 90; d >= 0; d--) {
    if (![2, 6].includes(localDow(NOW - d * 864e5))) continue;
    insEvent.run(R.sixten, ids['sourdough'], UID, rnd() < 0.08 ? 'skip' : 'done', null, dayAgo(d), ago(d, randint(8, 19), randint(0, 59)));
  }

  /* =================== navigation history (ranks the grid neighbours) =================== */
  const walks = [
    ['me', 'work', 'agent', 'agent-script', 'agent', 'agent-demo-day'],
    ['me', 'puppets', 'library-show', 'rider', 'puppets', 'fox-head'],
    ['me', 'mom', 'mom-call', 'mom', 'mom-70'],
    ['me', 'work', 'video', 'video-take4', 'video', 'video-script'],
    ['me', 'health', 'breathwork'],
    ['me', 'hobbies', 'puppets', 'moon-script'],
    ['me', 'travel', 'lofoten'],
    ['me', 'home', 'sourdough'],
    ['me', 'someday', 'puppet-agent', 'puppets'],
    ['me', 'work', 'agent', 'agent-bug'],
  ];
  let navCount = 0;
  for (let d = 34; d >= 0; d--) {
    const walksToday = randint(1, 4);
    for (let w = 0; w < walksToday; w++) {
      const walk = pick(walks);
      let hour = randint(7, 23);
      let prev = null;
      walk.forEach((key, i) => {
        const at = ago(d, hour, Math.min(59, randint(0, 55) + i));
        insNav.run(UID, prev, ids[key], prev ? 'grid' : pick(['hash', 'pin', 'search']), at);
        prev = ids[key];
        navCount++;
      });
    }
  }

  // The root's children get an extra, weighted dose: transition probability is
  // 60% of the grid ranking, so this is what puts Work and Mom in the first
  // cells rather than whichever hub happens to have the newest link.
  for (const [key, count] of [['work', 30], ['mom', 18], ['hobbies', 14], ['health', 10],
    ['home', 6], ['travel', 4], ['someday', 3]]) {
    for (let i = 0; i < count; i++) {
      insNav.run(UID, ids['me'], ids[key], 'grid', ago(randint(0, 10), randint(7, 22), randint(0, 59)));
      navCount++;
    }
  }

  /* =================== a GPS trail (map overlay) =================== */
  // Home -> office -> studio -> library, sampled every ~30 min on three recent days
  const route = [
    [59.3182, 18.0662], [59.3171, 18.0668], [59.3160, 18.0695], [59.3155, 18.0720],
    [59.3155, 18.0720], [59.3140, 18.0790], [59.3098, 18.0880], [59.3027, 18.0953],
    [59.3060, 18.0820], [59.3200, 18.0640], [59.3320, 18.0600], [59.3416, 18.0556],
    [59.3350, 18.0590], [59.3250, 18.0650], [59.3182, 18.0662],
  ];
  let locCount = 0;
  for (const d of [1, 3, 6, 9]) {
    route.forEach(([lat, lon], i) => {
      const jitter = () => (rnd() - 0.5) * 0.0012;
      const at = ago(d, 8 + Math.floor(i / 2), (i % 2) * 30 + randint(0, 8));
      insLoc.run(UID, +(lat + jitter()).toFixed(6), +(lon + jitter()).toFixed(6), randint(8, 42), at, at);
      locCount++;
    });
  }

  /* =================== tabs + account settings =================== */
  [['me', 1], ['puppets', 0], ['agent', 0]].forEach(([key, active], i) =>
    insTab.run(ids[key], i, active, ago(2, 9, 0), UID)
  );

  // A recurring reminder whose ack_at is NULL reads as "ringing right now" the
  // moment the app opens (alarmTriggered in public/app.js), which buries the
  // grid under the alarm popup. Acknowledge them as of now — *now*, not the
  // last local occurrence, because "triggered" is computed in the viewer's
  // timezone, which is not necessarily this box's.
  const acked = db
    .prepare("UPDATE reminders SET ack_at = ? WHERE user_id = ? AND days != ''")
    .run(new Date(NOW - 60000).toISOString(), UID).changes;
  console.log('acknowledged', acked, 'recurring reminders, so nothing rings on first open');

  db.prepare('UPDATE users SET root_note_id = ?, phone_country = ?, theme_prefs = ? WHERE id = ?')
    .run(ids['me'], '+46', JSON.stringify({ active: 'aurora', custom: [] }), UID);

  console.log(`notes ${Object.keys(ids).length} | reminders ${Object.keys(R).length} | ` +
    `nav_events ${navCount} | GPS points ${locCount}`);
});

function nextSaturday() {
  for (let i = 1; i <= 7; i++) {
    const ts = NOW + i * 864e5;
    if (localDow(ts) === 6) return localDay(ts);
  }
}

module.exports = { build };
