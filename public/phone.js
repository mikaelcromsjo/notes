// Phone-number model shared by the browser (window.NicoPhone) and the server
// (require('../public/phone.js')) — same rule wherever a contact is written, so
// the picker, the inline contact editor, mail-in, a shared .vcf and /_svc all
// store the same shape.
//
// Every contact phone is stored in E.164: '+' + country code + subscriber
// digits, no spaces or dashes. A number typed without a country code is read as
// a local one and gets the account's default dial code (users.phone_country,
// '+46' when unset). Anything that doesn't look like a dialable number — a
// misfiled name, a short code, something with letters in it — is stored exactly
// as typed rather than mangled into a wrong number.
//
// NOTE: the server require()s this file, so a change here needs a restart.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NicoPhone = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const DEFAULT_DIAL = '+46';

  // Dial codes offered in Settings. Not exhaustive — enough to cover where the
  // app is actually used plus the usual suspects; a number typed with its own
  // '+' or '00' prefix works whether or not its country is listed here.
  const COUNTRIES = [
    { dial: '+46', name: 'Sweden' },
    { dial: '+45', name: 'Denmark' },
    { dial: '+47', name: 'Norway' },
    { dial: '+358', name: 'Finland' },
    { dial: '+354', name: 'Iceland' },
    { dial: '+1', name: 'USA / Canada' },
    { dial: '+44', name: 'United Kingdom' },
    { dial: '+353', name: 'Ireland' },
    { dial: '+49', name: 'Germany' },
    { dial: '+43', name: 'Austria' },
    { dial: '+41', name: 'Switzerland' },
    { dial: '+31', name: 'Netherlands' },
    { dial: '+32', name: 'Belgium' },
    { dial: '+33', name: 'France' },
    { dial: '+34', name: 'Spain' },
    { dial: '+351', name: 'Portugal' },
    { dial: '+39', name: 'Italy' },
    { dial: '+30', name: 'Greece' },
    { dial: '+48', name: 'Poland' },
    { dial: '+420', name: 'Czechia' },
    { dial: '+36', name: 'Hungary' },
    { dial: '+40', name: 'Romania' },
    { dial: '+359', name: 'Bulgaria' },
    { dial: '+385', name: 'Croatia' },
    { dial: '+386', name: 'Slovenia' },
    { dial: '+372', name: 'Estonia' },
    { dial: '+371', name: 'Latvia' },
    { dial: '+370', name: 'Lithuania' },
    { dial: '+7', name: 'Russia / Kazakhstan' },
    { dial: '+380', name: 'Ukraine' },
    { dial: '+90', name: 'Türkiye' },
    { dial: '+972', name: 'Israel' },
    { dial: '+971', name: 'United Arab Emirates' },
    { dial: '+966', name: 'Saudi Arabia' },
    { dial: '+20', name: 'Egypt' },
    { dial: '+212', name: 'Morocco' },
    { dial: '+27', name: 'South Africa' },
    { dial: '+234', name: 'Nigeria' },
    { dial: '+254', name: 'Kenya' },
    { dial: '+91', name: 'India' },
    { dial: '+92', name: 'Pakistan' },
    { dial: '+86', name: 'China' },
    { dial: '+81', name: 'Japan' },
    { dial: '+82', name: 'South Korea' },
    { dial: '+65', name: 'Singapore' },
    { dial: '+66', name: 'Thailand' },
    { dial: '+62', name: 'Indonesia' },
    { dial: '+63', name: 'Philippines' },
    { dial: '+84', name: 'Vietnam' },
    { dial: '+61', name: 'Australia' },
    { dial: '+64', name: 'New Zealand' },
    { dial: '+52', name: 'Mexico' },
    { dial: '+55', name: 'Brazil' },
    { dial: '+54', name: 'Argentina' },
    { dial: '+56', name: 'Chile' },
    { dial: '+57', name: 'Colombia' },
  ];

  // Region code (the tail of a BCP-47 tag or a bare 'SE') -> dial code, for the
  // "detected from this device" guess in Settings. Only the countries above.
  const DIAL_BY_REGION = {
    SE: '+46', DK: '+45', NO: '+47', FI: '+358', IS: '+354',
    US: '+1', CA: '+1', GB: '+44', UK: '+44', IE: '+353',
    DE: '+49', AT: '+43', CH: '+41', NL: '+31', BE: '+32',
    FR: '+33', ES: '+34', PT: '+351', IT: '+39', GR: '+30',
    PL: '+48', CZ: '+420', HU: '+36', RO: '+40', BG: '+359',
    HR: '+385', SI: '+386', EE: '+372', LV: '+371', LT: '+370',
    RU: '+7', KZ: '+7', UA: '+380', TR: '+90', IL: '+972',
    AE: '+971', SA: '+966', EG: '+20', MA: '+212', ZA: '+27',
    NG: '+234', KE: '+254', IN: '+91', PK: '+92', CN: '+86',
    JP: '+81', KR: '+82', SG: '+65', TH: '+66', ID: '+62',
    PH: '+63', VN: '+84', AU: '+61', NZ: '+64', MX: '+52',
    BR: '+55', AR: '+54', CL: '+56', CO: '+57',
  };

  const DIALS = new Set(COUNTRIES.map((c) => c.dial));

  // A stored/incoming setting value -> '+<digits>', or the default. Accepts
  // '+46', '46' and 'SE' so a hand-set column value still works.
  function dialCode(value) {
    const s = String(value == null ? '' : value).trim();
    if (!s) return DEFAULT_DIAL;
    if (/^[A-Za-z]{2}$/.test(s)) return DIAL_BY_REGION[s.toUpperCase()] || DEFAULT_DIAL;
    const digits = s.replace(/\D/g, '');
    if (!digits || digits.length > 4) return DEFAULT_DIAL;
    return `+${digits}`;
  }

  // Dial code for this browser's locale, or null — the Settings suggestion for
  // an account that has never picked one.
  function detectDial() {
    const tags = [];
    try {
      if (typeof navigator !== 'undefined') {
        if (navigator.languages) tags.push(...navigator.languages);
        if (navigator.language) tags.push(navigator.language);
      }
    } catch {
      /* no navigator (server) — nothing to detect */
    }
    for (const tag of tags) {
      const m = /[-_]([A-Za-z]{2})\b/.exec(String(tag));
      if (m && DIAL_BY_REGION[m[1].toUpperCase()]) return DIAL_BY_REGION[m[1].toUpperCase()];
    }
    return null;
  }

  // The one rule. `raw` as typed, `defaultCountry` the account setting.
  // Returns E.164 ('+46701234567'), '' for an empty value, or `raw` trimmed
  // when it isn't a number we can safely rewrite.
  function normalize(raw, defaultCountry) {
    const input = String(raw == null ? '' : raw).trim();
    if (!input) return '';
    // Letters mean it isn't (only) a number: a name typed into the phone field,
    // "070 - ring hem", "ext 12". Leave it alone.
    if (/[A-Za-z]/.test(input)) return input;
    // '+46 (0)70…' — the written form that carries both the country code and
    // the national trunk prefix. Drop the parenthesised 0 before counting.
    const s = input.replace(/\(\s*0\s*\)/g, '');
    const digits = s.replace(/\D/g, '');
    if (!digits) return input;
    const dial = dialCode(defaultCountry).slice(1);

    let e164;
    if (s.trim().startsWith('+')) e164 = digits;
    else if (digits.startsWith('00')) e164 = digits.slice(2); // 00 = international prefix
    // A leading 0 is the national trunk prefix in Sweden and most of Europe
    // (not everywhere — Italy keeps it — but the field is one number, not a
    // dial string, so dropping it is the right read for the default country).
    else if (digits.startsWith('0')) e164 = dial + digits.replace(/^0+/, '');
    // Typed without the '+' but already starting with the country code.
    else if (dial && digits.startsWith(dial) && digits.length >= dial.length + 6) e164 = digits;
    else e164 = dial + digits;

    // E.164 allows 15 digits; under 8 is a short code or a fragment, and
    // prefixing a country code onto those would invent a number.
    if (e164.length < 8 || e164.length > 15) return input;
    return `+${e164}`;
  }

  // Already stored in international form? (Used to decide whether a value
  // needs converting at all.)
  const isNormalized = (value, defaultCountry) =>
    String(value || '') === normalize(value, defaultCountry);

  // Match key for "is this the same number": the last 9 digits, so +46 70…
  // and 070… agree. Kept here so /_svc and any caller share one definition.
  const matchKey = (value) => String(value || '').replace(/\D/g, '').slice(-9);

  return { DEFAULT_DIAL, COUNTRIES, DIAL_BY_REGION, DIALS, dialCode, detectDial, normalize, isNormalized, matchKey };
});
