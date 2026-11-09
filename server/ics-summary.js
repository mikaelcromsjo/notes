// Reads an uploaded .ics (an invite or exported event) into note text: the
// first event's SUMMARY becomes the default title, and when / where /
// description go into the body. No reminder is made — it's a plain note with
// the file still attached.
const fs = require('fs');

const unescapeText = (s) =>
  s.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1').trim();

// "20261027T140000Z" / "20261027T140000" / "20261027" -> "2026-10-27 14:00 UTC"
function formatWhen(params, value) {
  const m = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/.exec(value || '');
  if (!m) return '';
  const date = `${m[1]}-${m[2]}-${m[3]}`;
  if (!m[4]) return date;
  const tz = m[7] ? 'UTC' : (/TZID=([^;:]+)/i.exec(params) || [])[1];
  return `${date} ${m[4]}:${m[5]}${tz ? ` (${tz.replace(/^"|"$/g, '')})` : ''}`;
}

function parseEvents(text) {
  const lines = String(text).replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
  const events = [];
  let ev = null;
  for (const line of lines) {
    if (/^BEGIN:VEVENT/i.test(line)) ev = {};
    else if (/^END:VEVENT/i.test(line)) {
      if (ev) events.push(ev);
      ev = null;
    } else if (ev) {
      const m = /^([A-Z-]+)((?:;[^:]*)?):(.*)$/i.exec(line);
      if (m && !(m[1].toUpperCase() in ev)) ev[m[1].toUpperCase()] = { params: m[2], value: m[3] };
    }
  }
  return events;
}

// { title, content } for a .ics at `file.path`, or null if it holds no event.
function summarizeIcs(file) {
  let events;
  try {
    events = parseEvents(fs.readFileSync(file.path, 'utf8').slice(0, 1e6));
  } catch {
    return null;
  }
  if (!events.length) return null;
  const blocks = events.slice(0, 20).map((ev) => {
    const lines = [];
    const title = ev.SUMMARY ? unescapeText(ev.SUMMARY.value) : '';
    const start = ev.DTSTART && formatWhen(ev.DTSTART.params, ev.DTSTART.value);
    const end = ev.DTEND && formatWhen(ev.DTEND.params, ev.DTEND.value);
    if (start) lines.push(`🕐 ${start}${end && end !== start ? ` → ${end}` : ''}`);
    if (ev.RRULE) lines.push(`🔁 ${ev.RRULE.value}`);
    if (ev.LOCATION) lines.push(`📍 ${unescapeText(ev.LOCATION.value)}`);
    if (ev.DESCRIPTION) lines.push('', unescapeText(ev.DESCRIPTION.value));
    return { title, text: lines.join('\n').trim() };
  });
  const first = blocks[0].title;
  const title = first && (blocks.length > 1 ? `${first} + ${blocks.length - 1} more` : first);
  const content =
    blocks.length === 1
      ? blocks[0].text
      : blocks.map((b) => `#### ${b.title || 'Event'}\n${b.text}`).join('\n\n');
  return { title: title || '', content };
}

module.exports = { summarizeIcs };
