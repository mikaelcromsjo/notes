const fs = require('fs');
const path = require('path');
const multer = require('multer');
const AdmZip = require('adm-zip');

const uploadsDir = path.join(__dirname, '..', 'data', 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

// Stored extension comes from an allowlist keyed to the uploaded MIME type, never
// from the client-supplied filename — otherwise an `x.html` "image" lands under
// /uploads and executes as script on this origin. Shared by the attachment
// upload in routes/notes.js and the PWA share target in routes/share.js.
//
// SVG *is* allowed: index.js serves /uploads with `X-Content-Type-Options:
// nosniff` + `Content-Security-Policy: default-src 'none'; sandbox`, so an SVG
// opened top-level is a scriptless opaque-origin document, and an SVG in an
// <img> (how the app shows image notes) never runs script in any browser.
const IMAGE_EXT = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'image/heic': '.heic',
  'image/heif': '.heif',
  'image/svg+xml': '.svg',
};
const AUDIO_EXT = {
  'audio/webm': '.webm',
  'audio/ogg': '.ogg',
  'audio/mpeg': '.mp3',
  'audio/mp4': '.m4a',
  'audio/aac': '.aac',
  'audio/wav': '.wav',
  'audio/x-wav': '.wav',
  'audio/wave': '.wav',
};

// Generic (non-image, non-audio) file attachments: a broad allowlist of common
// document / archive / data / video MIME types, stored (and therefore served)
// under their own extension. Anything outside it still attaches — see
// repackUnsafeUpload — it just travels inside a .zip.
const FILE_EXT = {
  'application/pdf': '.pdf',
  'application/zip': '.zip',
  'application/x-zip-compressed': '.zip',
  'application/x-7z-compressed': '.7z',
  'application/x-tar': '.tar',
  'application/gzip': '.gz',
  'application/x-gzip': '.gz',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
  'application/vnd.ms-excel': '.xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '.xlsx',
  'application/vnd.ms-powerpoint': '.ppt',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation': '.pptx',
  'application/vnd.oasis.opendocument.text': '.odt',
  'application/vnd.oasis.opendocument.spreadsheet': '.ods',
  'application/vnd.oasis.opendocument.presentation': '.odp',
  'application/rtf': '.rtf',
  'text/plain': '.txt',
  'text/csv': '.csv',
  'text/markdown': '.md',
  'text/calendar': '.ics',
  'application/json': '.json',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/quicktime': '.mov',
};

// Extensions that must never land under /uploads regardless of the declared
// MIME — they execute as script / markup, or run as a program.
const BLOCKED_FILE_EXT = new Set([
  '.html', '.htm', '.xhtml', '.shtml', '.xml', '.js', '.mjs', '.cjs',
  '.wasm', '.php', '.phtml', '.php3', '.php4', '.php5', '.pht', '.asp', '.aspx',
  '.jsp', '.sh', '.bash', '.bat', '.cmd', '.com', '.exe', '.scr', '.msi',
  '.hta', '.jar', '.vbs', '.ps1',
]);

// For a generic file whose MIME isn't in FILE_EXT (e.g. application/octet-stream):
// keep the client filename's extension only if it's a short alphanumeric run
// that isn't on the executable/markup denylist. Otherwise store it as `.bin`.
function safeFileExt(originalname) {
  const m = /(\.[A-Za-z0-9]{1,8})$/.exec(originalname || '');
  if (!m) return '.bin';
  const ext = m[1].toLowerCase();
  return BLOCKED_FILE_EXT.has(ext) ? '.bin' : ext;
}

// True for MIME types that render/execute as markup or script on this origin.
function isExecutableMime(mime) {
  return /^(?:text\/html|application\/xhtml|application\/x-?httpd-php|application\/(?:x-)?javascript|application\/ecmascript|text\/javascript)\b/i.test(
    mime || ''
  );
}

// A multer instance that writes uploads to data/uploads/ with a random name +
// safe extension. Every type is accepted — one we can't serve under its own
// extension lands as `.bin` and is repacked by repackUnsafeUpload.
function diskUpload() {
  return multer({
    storage: multer.diskStorage({
      destination: (req, file, cb) => cb(null, uploadsDir),
      filename: (req, file, cb) => {
        const ext =
          IMAGE_EXT[file.mimetype] ||
          AUDIO_EXT[file.mimetype] ||
          FILE_EXT[file.mimetype] ||
          safeFileExt(file.originalname);
        cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`);
      },
    }),
    limits: { fileSize: 50 * 1024 * 1024 },
    // Browsers and the companion APK send filename="…" as raw UTF-8; busboy's
    // latin1 default turned "Möte.pdf" into "MÃ¶te.pdf".
    defParamCharset: 'utf8',
  });
}

// True when a stored upload could not keep its own name/extension: its MIME
// renders as script/markup on this origin, or its extension is on the denylist.
// Such a file is already on disk as `.bin` (safeFileExt) — repackUnsafeUpload
// turns it into a .zip so the original name and bytes survive.
function isUnsafeUpload(file) {
  if (!file) return false;
  if (IMAGE_EXT[file.mimetype] || AUDIO_EXT[file.mimetype] || FILE_EXT[file.mimetype]) return false;
  if (isExecutableMime(file.mimetype)) return true;
  const m = /(\.[A-Za-z0-9]{1,8})$/.exec(file.originalname || '');
  return !!m && BLOCKED_FILE_EXT.has(m[1].toLowerCase());
}

// Any file at all can be attached: one we refuse to serve from /uploads as
// itself (.html, .js, .exe …) is repacked in place as a .zip holding it under
// its original name — inert on this origin, and the user still gets the file
// back by unzipping. Same rule mail-in (attachment-kind.js `classify`) and the
// share target already use. Mutates and returns the multer file descriptor, so
// callers downstream see a plain application/zip upload; `repacked` marks it.
function repackUnsafeUpload(file) {
  if (!isUnsafeUpload(file)) return file;
  const name = path.basename(String(file.originalname || '')).trim() || 'attachment';
  const buf = zipAttachments([{ filename: name, content: fs.readFileSync(file.path) }]);
  fs.unlink(file.path, () => {});
  const w = writeUpload(buf, '.zip');
  Object.assign(file, {
    path: w.path,
    filename: w.filename,
    size: w.size,
    mimetype: 'application/zip',
    originalname: `${name}.zip`,
    repacked: true,
  });
  return file;
}

// Write a buffer under /uploads with a random name + the given (already safe)
// extension — the multer-free counterpart of diskUpload's storage.
function writeUpload(buf, ext) {
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
  const full = path.join(uploadsDir, filename);
  fs.writeFileSync(full, buf);
  return { path: full, filename, size: buf.length };
}

// Several files ([{filename, content}]) -> one .zip buffer, names sanitised
// and de-duplicated. Mail-in (2+ attachments) and the share target (2+ files).
function zipAttachments(atts) {
  const zip = new AdmZip();
  const used = new Set();
  atts.forEach((a, i) => {
    let name =
      path.basename(String(a.filename || '')).replace(/[\\/:*?"<>|\x00-\x1f]/g, '_').trim() ||
      `attachment-${i + 1}`;
    const base = name;
    for (let n = 2; used.has(name.toLowerCase()); n++) {
      const e = path.extname(base);
      name = `${base.slice(0, base.length - e.length)} (${n})${e}`;
    }
    used.add(name.toLowerCase());
    zip.addFile(name, a.content);
  });
  return zip.toBuffer();
}

module.exports = {
  uploadsDir,
  writeUpload,
  zipAttachments,
  IMAGE_EXT,
  AUDIO_EXT,
  FILE_EXT,
  safeFileExt,
  isExecutableMime,
  isUnsafeUpload,
  repackUnsafeUpload,
  diskUpload,
};
