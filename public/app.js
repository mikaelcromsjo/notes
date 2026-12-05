(() => {
  const grid = document.getElementById('grid');
  const tabbar = document.getElementById('tabbar');
  const spacesbar = document.getElementById('spacesbar');
  const pinbar = document.getElementById('pinbar');
  const orphanbar = document.getElementById('orphanbar');
  const latestbar = document.getElementById('latestbar');
  const todobar = document.getElementById('todobar');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const newNoteBtn = document.getElementById('new-note-btn');

  const colorModeBtn = document.getElementById('color-mode-btn');
  const imageOverlay = document.getElementById('image-overlay');
  const imageOverlayClose = document.getElementById('image-overlay-close');
  const imageOverlayImg = document.getElementById('image-overlay-img');
  const mapBtn = document.getElementById('map-btn');
  const graphBtn = document.getElementById('graph-btn');
  const graphOverlay = document.getElementById('graph-overlay');
  const graphOverlayClose = document.getElementById('graph-overlay-close');
  const graphCanvasWrap = document.getElementById('graph-canvas-wrap');
  const graphCanvas = document.getElementById('graph-canvas');
  const graphLevelInput = document.getElementById('graph-level');
  const graphLevelLabel = document.getElementById('graph-level-label');
  const graphLayoutToggleBtn = document.getElementById('graph-layout-toggle');
  const graphScoreToggleBtn = document.getElementById('graph-score-toggle');
  const graphDoneToggleBtn = document.getElementById('graph-done-toggle');
  const graphSpacesToggleBtn = document.getElementById('graph-spaces-toggle');
  const insightsBtn = document.getElementById('insights-btn');
  const insightsOverlay = document.getElementById('insights-overlay');
  const insightsClose = document.getElementById('insights-close');
  const insightsBody = document.getElementById('insights-body');
  const historyBtn = document.getElementById('history-btn');
  const historyOverlay = document.getElementById('history-overlay');
  const historyClose = document.getElementById('history-close');
  const historyBody = document.getElementById('history-body');
  const agendaBtn = document.getElementById('agenda-btn');
  const agendaBadge = document.getElementById('agenda-badge');
  const agendaOverlay = document.getElementById('agenda-overlay');
  const agendaClose = document.getElementById('agenda-close');
  const agendaBody = document.getElementById('agenda-body');
  const accountBtn = document.getElementById('account-btn');
  const loginOverlay = document.getElementById('login-overlay');
  const loginEmail = document.getElementById('login-email');
  const loginError = document.getElementById('login-error');
  const loginBtn = document.getElementById('login-btn');

  const pickerOverlay = document.getElementById('picker-overlay');
  const pickerHeading = document.getElementById('picker-heading');
  const pickerNewTitle = document.getElementById('picker-new-title');
  const pickerCreateBtn = document.getElementById('picker-create-btn');
  const pickerCancelBtn = document.getElementById('picker-cancel-btn');
  const pickerCurrentAttachment = document.getElementById('picker-current-attachment');
  const pickerCurrentAttachmentLabel = document.getElementById('picker-current-attachment-label');
  const pickerRemoveAttachmentBtn = document.getElementById('picker-remove-attachment-btn');
  const pickerStyleRow = document.getElementById('picker-style-row');
  const pickerScopeRow = document.getElementById('picker-scope-row');
  const pickerPhotoRow = document.getElementById('picker-photo-row');
  const pickerPhotoInput = document.getElementById('picker-photo-input');
  const pickerCameraInput = document.getElementById('picker-camera-input');
  const pickerCameraBtn = document.getElementById('picker-camera-btn');
  const pickerGalleryBtn = document.getElementById('picker-gallery-btn');
  const pickerPhotoStatus = document.getElementById('picker-photo-status');
  const pickerFileRow = document.getElementById('picker-file-row');
  const pickerFileInput = document.getElementById('picker-file-input');
  const pickerFileBtn = document.getElementById('picker-file-btn');
  const pickerFileStatus = document.getElementById('picker-file-status');
  const pickerAudioRow = document.getElementById('picker-audio-row');
  const pickerRecordBtn = document.getElementById('picker-record-btn');
  const pickerRecordStatus = document.getElementById('picker-record-status');
  const pickerContactRow = document.getElementById('picker-contact-row');
  const pickerContactName = document.getElementById('picker-contact-name');
  const pickerContactPhone = document.getElementById('picker-contact-phone');
  const pickerContactEmail = document.getElementById('picker-contact-email');
  const pickerContactPickBtn = document.getElementById('picker-contact-pick-btn');
  const pickerAppUri = document.getElementById('picker-app-uri');
  const pickerNewContent = document.getElementById('picker-new-content');
  const pickerMenuRow = document.getElementById('picker-menu-row');
  const pickerTagBtn = document.getElementById('picker-tag-btn');
  const pickerPinBtn = document.getElementById('picker-pin-btn');
  const pickerAlarmBtn = document.getElementById('picker-alarm-btn');
  const pickerStatusBtn = document.getElementById('picker-status-btn');

  // Separate modal: only links the current note to an existing one (see
  // openLinkModal). #picker-overlay above only ever creates.
  const linkOverlay = document.getElementById('link-overlay');
  const linkOverlayTitle = document.getElementById('link-overlay-title');
  const linkSearch = document.getElementById('link-search');
  const linkResults = document.getElementById('link-results');
  const linkCancelBtn = document.getElementById('link-cancel-btn');

  const noteOverlay = document.getElementById('note-overlay');
  const noteOverlayBody = document.getElementById('note-overlay-body');
  const noteOverlayClose = document.getElementById('note-overlay-close');

  const alarmbar = document.getElementById('alarmbar');
  const alarmOverlay = document.getElementById('alarm-overlay');
  const alarmTimeInput = document.getElementById('alarm-time-input');
  const alarmDaysRow = document.getElementById('alarm-days-row');
  const alarmDateWrap = document.getElementById('alarm-date-wrap');
  const alarmDateInput = document.getElementById('alarm-date-input');
  const alarmKindRow = document.getElementById('alarm-kind-row');
  const alarmTimeFields = document.getElementById('alarm-time-fields');
  const alarmWindowFields = document.getElementById('alarm-window-fields');
  const alarmWindowStartInput = document.getElementById('alarm-window-start-input');
  const alarmWindowEndInput = document.getElementById('alarm-window-end-input');
  // A nudge's `track`: 0 info only, 1 Done/Skip/Snooze, 2 + ★ rating.
  // Two on/off toggle buttons. Rate implies Track: turning Rate on turns
  // Track on, turning Track off turns Rate off.
  const alarmTrackBtn = document.getElementById('alarm-track-btn');
  const alarmRateBtn = document.getElementById('alarm-rate-btn');
  let alarmTrack = 0;
  const setAlarmTrack = (t) => {
    alarmTrack = t;
    alarmTrackBtn.classList.toggle('active', t >= 1);
    alarmTrackBtn.setAttribute('aria-pressed', String(t >= 1));
    alarmRateBtn.classList.toggle('active', t === 2);
    alarmRateBtn.setAttribute('aria-pressed', String(t === 2));
  };
  alarmTrackBtn.addEventListener('click', () => setAlarmTrack(alarmTrack ? 0 : 1));
  // 📈 — only for a saved, tracked nudge (there's nothing logged otherwise).
  const alarmStatsBtn = document.getElementById('alarm-stats-btn');
  let alarmStatsTarget = null;
  alarmStatsBtn.addEventListener('click', () => alarmStatsTarget && openNudgeStats(alarmStatsTarget, 'month'));
  alarmRateBtn.addEventListener('click', () => setAlarmTrack(alarmTrack === 2 ? 1 : 2));
  const alarmPlaceFields = document.getElementById('alarm-place-fields');
  const alarmRadiusInput = document.getElementById('alarm-radius-input');
  const alarmLocReadout = document.getElementById('alarm-loc-readout');
  const alarmLocCurrentBtn = document.getElementById('alarm-loc-current');
  const alarmLocPickBtn = document.getElementById('alarm-loc-pick');
  const mapPickBanner = document.getElementById('map-pick-banner');
  const alarmSaveBtn = document.getElementById('alarm-save-btn');
  const alarmRemoveBtn = document.getElementById('alarm-remove-btn');
  const alarmCancelBtn = document.getElementById('alarm-cancel-btn');
  const alarmPopupOverlay = document.getElementById('alarm-popup-overlay');
  const alarmPopupList = document.getElementById('alarm-popup-list');

  const zoomOutBtn = document.getElementById('zoom-out-btn');
  const zoomInBtn = document.getElementById('zoom-in-btn');
  const zoomResetBtn = document.getElementById('zoom-reset-btn');
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const headerToggleBtn = document.getElementById('header-toggle-btn');
  const depthCycleBtn = document.getElementById('depth-cycle-btn');

  const accountOverlay = document.getElementById('account-overlay');
  const accountEmail = document.getElementById('account-email');
  const accountWidgetUrl = document.getElementById('account-widget-url');
  const accountCopyBtn = document.getElementById('account-copy-btn');
  const accountResetWidgetBtn = document.getElementById('account-reset-widget-btn');
  const accountSwitchBtn = document.getElementById('account-switch-btn');
  const accountDeleteBtn = document.getElementById('account-delete-btn');
  const exportBtn = document.getElementById('export-btn');
  const backupBtn = document.getElementById('backup-btn');
  const attachmentsBtn = document.getElementById('attachments-btn');
  const restoreBtn = document.getElementById('restore-btn');
  const restoreFile = document.getElementById('restore-file');
  const restoreStatus = document.getElementById('restore-status');
  const snapshotCreateBtn = document.getElementById('snapshot-create-btn');
  const snapshotList = document.getElementById('snapshot-list');
  const sessionList = document.getElementById('session-list');
  const sessionRevokeOthersBtn = document.getElementById('session-revoke-others-btn');
  const accountCloseBtn = document.getElementById('account-close-btn');
  const importFormat = document.getElementById('import-format');
  const importFile = document.getElementById('import-file');
  const importRunBtn = document.getElementById('import-run-btn');
  const importStatus = document.getElementById('import-status');
  const digestCadence = document.getElementById('digest-cadence');
  const digestHour = document.getElementById('digest-hour');
  const digestChannel = document.getElementById('digest-channel');
  const digestStatus = document.getElementById('digest-status');
  const digestTestBtn = document.getElementById('digest-test-btn');
  const settingsNav = document.getElementById('settings-nav');

  // Privacy section (encryption ceremony) — see the "Encryption" block near
  // the `store` const and the wiring below, near loadDigestPrefs.
  const encPanelOff = document.getElementById('enc-panel-off');
  const encPanelSetup = document.getElementById('enc-panel-setup');
  const encPanelOn = document.getElementById('enc-panel-on');
  const encSetupBtn = document.getElementById('enc-setup-btn');
  const encEnableBtn = document.getElementById('enc-enable-btn');
  const encCancelSetupBtn = document.getElementById('enc-cancel-setup-btn');
  const encSetupPanelStatus = document.getElementById('enc-setup-panel-status');
  const encLockedCount = document.getElementById('enc-locked-count');
  const encUnlockBtn = document.getElementById('enc-unlock-btn');
  const encSetupOverlay = document.getElementById('enc-setup-overlay');
  const encSetupCancelBtn = document.getElementById('enc-setup-cancel-btn');
  const encSetupContinueBtn = document.getElementById('enc-setup-continue-btn');
  const encRecoveryKeyEl = document.getElementById('enc-recovery-key');
  const encConfirmSaved = document.getElementById('enc-confirm-saved');
  const encSetupStatus = document.getElementById('enc-setup-status');
  const encUnlockOverlay = document.getElementById('enc-unlock-overlay');
  const encUnlockCancelBtn = document.getElementById('enc-unlock-cancel-btn');
  const encUnlockSubmitBtn = document.getElementById('enc-unlock-submit-btn');
  const encUnlockInput = document.getElementById('enc-unlock-input');
  const encUnlockStatus = document.getElementById('enc-unlock-status');

  // --- Header-row visibility (per device, like zoom / colour mode). A row is
  // shown only when its toggle is on AND it has something to display. ---
  const BAR_PREF_KEY = {
    tabs: 'nico-notes-bar-tabs',
    spaces: 'nico-notes-bar-spaces',
    pins: 'nico-notes-bar-pins',
    latest: 'nico-notes-bar-latest',
    todos: 'nico-notes-bar-todos',
    alarms: 'nico-notes-bar-alarms',
    orphans: 'nico-notes-bar-orphans',
  };
  const barPrefs = Object.fromEntries(
    Object.entries(BAR_PREF_KEY).map(([k, key]) => {
      let v = '1';
      try {
        v = localStorage.getItem(key) ?? '1';
      } catch {
        /* private mode — default on */
      }
      return [k, v !== '0'];
    })
  );

  function setBarPref(key, on) {
    barPrefs[key] = on;
    try {
      localStorage.setItem(BAR_PREF_KEY[key], on ? '1' : '0');
    } catch {
      /* ignore */
    }
    renderTabbar();
    renderPinbar();
    renderLatestbar();
    renderAlarmbar();
    renderOrphanbar();
  }

  // --- In-app replacements for native alert()/confirm() ---
  // `onClick` (the nudge toast) makes it tappable and gives it longer to be
  // noticed than a plain fire-and-forget toast; `duration` overrides the
  // default dismiss delay.
  // `onClick` adds an action button (label `action`, default "Open"): only the
  // button takes taps — the rest of the toast, like a plain one, lets them
  // through to whatever is underneath (#toast-host is pointer-events:none).
  // `actions` = several buttons instead: [{label, title?, onClick(btn)}] —
  // each dismisses the toast, then runs with its own button (an anchor for a
  // follow-up openActionMenu). Empty `msg` = buttons only; `className` is
  // added to the toast element.
  function toast(msg, { onClick, action = 'Open', actions, duration = 2600, className = '' } = {}) {
    let host = document.getElementById('toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'toast-host';
      document.body.appendChild(host);
    }
    const buttons = actions || (onClick ? [{ label: action, onClick }] : []);
    const el = document.createElement('div');
    el.className = 'toast' + (buttons.length ? ' toast-action' : '') + (className ? ` ${className}` : '');
    if (msg) {
      const text = document.createElement('span');
      text.textContent = msg;
      el.appendChild(text);
    }
    const dismiss = () => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 200);
    };
    if (buttons.length) {
      const row = document.createElement('div');
      row.className = 'toast-buttons';
      for (const b of buttons) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = b.label;
        if (b.title) btn.title = b.title;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          dismiss();
          b.onClick(btn);
        });
        row.appendChild(btn);
      }
      el.appendChild(row);
    }
    host.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(dismiss, duration);
    return dismiss;
  }

  // "<msg> [Undo]" for an action the server recorded as history entry
  // `historyId` (null/undefined = nothing to undo, e.g. it was queued
  // offline: just the plain message). `after` runs once the undo landed.
  function undoToast(msg, historyId, after) {
    if (historyId == null) return toast(msg);
    toast(msg, {
      action: 'Undo',
      duration: 7000,
      onClick: async () => {
        const u = await api.undoHistory(historyId);
        if (!u.ok) return toast(u.error || "Couldn't undo that.");
        await refreshAfterUndo(u);
        if (after) await after(u);
        toast('Undone.');
      },
    });
  }

  function confirmDialog(message, { confirmLabel = 'OK', danger = false } = {}) {
    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      const box = document.createElement('div');
      box.className = 'picker';
      const p = document.createElement('p');
      p.className = 'confirm-message';
      p.textContent = message;
      const actions = document.createElement('div');
      actions.className = 'picker-actions';
      const ok = document.createElement('button');
      ok.textContent = confirmLabel;
      if (danger) ok.className = 'danger';
      const cancel = document.createElement('button');
      cancel.className = 'secondary';
      cancel.textContent = 'Cancel';
      actions.append(ok, cancel);
      box.append(p, actions);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      const done = (val) => {
        overlay.remove();
        document.removeEventListener('keydown', onKey);
        resolve(val);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') done(false);
        if (e.key === 'Enter') done(true);
      };
      ok.addEventListener('click', () => done(true));
      cancel.addEventListener('click', () => done(false));
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) done(false);
      });
      document.addEventListener('keydown', onKey);
      ok.focus();
    });
  }

  // Chrome on Android remembers "Desktop site" per site, and an installed
  // PWA has no menu to untick it: the page is then laid out ~980px wide on a
  // phone-sized screen, so everything is tiny. The app can't override that.
  // Tell: a touch phone whose layout is much wider than its screen; the
  // factor (0 when not in that mode) is how much the page has been shrunk.
  function desktopSiteFactor() {
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const phone = Math.min(screen.width, screen.height) <= 600;
    const factor = window.innerWidth / screen.width;
    return coarse && phone && factor >= 1.3 ? Math.min(factor, 3) : 0;
  }

  // In that mode the whole UI is scaled back up to phone size: every
  // top-level element is zoomed by the factor (style.css, html.desktop-site;
  // the grid through applyZoom), --vh/--vw stand in for the viewport units
  // (which don't shrink with zoom), and the stylesheet's width/height media
  // queries are answered for the phone-sized viewport instead of the 980px
  // one. On a real desktop the factor is 0 and nothing is touched.
  // Scripted positions on a zoomed element are in its own (unzoomed) px while
  // getBoundingClientRect / pointer coordinates are on-screen px — divide by
  // uiScale() to convert.
  const uiScale = () => desktopSiteFactor() || 1;

  const mediaOriginal = new Map(); // CSSMediaRule → its own condition text
  const SIZE_QUERY = /^\(\s*(max|min)-(width|height)\s*:\s*([\d.]+)px\s*\)$/;
  function applyEffectiveMedia(factor) {
    const size = { width: window.innerWidth / (factor || 1), height: window.innerHeight / (factor || 1) };
    for (const sheet of document.styleSheets) {
      let rules;
      try {
        rules = sheet.cssRules;
      } catch {
        continue; // cross-origin sheet
      }
      for (const rule of rules) {
        if (!(rule instanceof CSSMediaRule)) continue;
        if (!mediaOriginal.has(rule)) mediaOriginal.set(rule, rule.media.mediaText);
        const original = mediaOriginal.get(rule);
        let want = original;
        if (factor) {
          const parts = original.split(',').map((q) => q.trim().match(SIZE_QUERY));
          // Anything but plain size queries (pointer, print…) is left alone.
          if (parts.every(Boolean)) {
            const hit = parts.some(([, bound, dim, px]) =>
              bound === 'max' ? size[dim] <= Number(px) : size[dim] >= Number(px)
            );
            want = hit ? 'all' : 'not all';
          }
        }
        if (rule.media.mediaText !== want) rule.media.mediaText = want;
      }
    }
  }

  function applyDesktopSiteMode() {
    const factor = desktopSiteFactor();
    const root = document.documentElement;
    root.classList.toggle('desktop-site', factor > 0);
    root.style.setProperty('--desktop-site-zoom', String(factor || 1));
    if (factor) {
      root.style.setProperty('--vh', `${window.innerHeight / factor / 100}px`);
      root.style.setProperty('--vw', `${window.innerWidth / factor / 100}px`);
    } else {
      root.style.removeProperty('--vh');
      root.style.removeProperty('--vw');
    }
    applyEffectiveMedia(factor);
  }
  applyDesktopSiteMode();
  window.addEventListener('resize', applyDesktopSiteMode);

  // Startup hint.
  function warnDesktopSiteMode() {
    if (!desktopSiteFactor()) return;
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    const box = document.createElement('div');
    box.className = 'picker';
    const p = document.createElement('p');
    p.className = 'confirm-message';
    p.textContent =
      'Chrome is showing Notes in "Desktop site" mode, so everything looks very small.\n\n' +
      'To fix it: Chrome → Settings → Site settings → Desktop site — turn it off and remove ' +
      `${location.hostname} from the list — then close Notes completely and open it again.`;
    const actions = document.createElement('div');
    actions.className = 'picker-actions';
    const ok = document.createElement('button');
    ok.textContent = 'OK';
    actions.appendChild(ok);
    box.append(p, actions);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    ok.addEventListener('click', () => overlay.remove());
  }

  // Owner leaving a space that has other members: hand it to one of them, or
  // delete it for everyone. Resolves { action: 'transfer', toUserId } |
  // { action: 'delete' } | null (cancelled).
  function spaceHandoverDialog(title, members, extra = '') {
    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      const box = document.createElement('div');
      box.className = 'picker';
      const p = document.createElement('p');
      p.className = 'confirm-message';
      p.textContent =
        `What should happen to "${title}"? Hand it over and it carries on with a new owner — the notes you wrote stay in it. ` +
        `Delete it and it's gone for everyone: each member gets the notes they wrote back as private notes.${extra}`;
      const label = document.createElement('label');
      label.className = 'settings-inline-row';
      label.textContent = 'New owner ';
      const select = document.createElement('select');
      for (const m of members) {
        const o = document.createElement('option');
        o.value = m.id;
        o.textContent = m.email;
        select.append(o);
      }
      label.append(select);
      const actions = document.createElement('div');
      actions.className = 'picker-actions';
      const hand = document.createElement('button');
      hand.textContent = 'Hand over & leave';
      const del = document.createElement('button');
      del.className = 'danger';
      del.textContent = 'Delete for everyone';
      const cancel = document.createElement('button');
      cancel.className = 'secondary';
      cancel.textContent = 'Cancel';
      actions.append(hand, del, cancel);
      box.append(p, label, actions);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      const done = (val) => {
        overlay.remove();
        document.removeEventListener('keydown', onKey);
        resolve(val);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') done(null);
      };
      hand.addEventListener('click', () => done({ action: 'transfer', toUserId: Number(select.value) }));
      del.addEventListener('click', () => done({ action: 'delete' }));
      cancel.addEventListener('click', () => done(null));
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) done(null);
      });
      document.addEventListener('keydown', onKey);
      hand.focus();
    });
  }

  // In-app replacement for native prompt(). Resolves to the trimmed-not-here
  // (caller's job) input string, or null on cancel/Escape/backdrop-click —
  // same null-means-cancelled contract as window.prompt.
  function promptDialog(message, { defaultValue = '', placeholder = '', confirmLabel = 'OK' } = {}) {
    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      const box = document.createElement('div');
      box.className = 'picker';
      const p = document.createElement('p');
      p.className = 'confirm-message';
      p.textContent = message;
      const input = document.createElement('input');
      input.type = 'text';
      input.value = defaultValue;
      if (placeholder) input.placeholder = placeholder;
      const actions = document.createElement('div');
      actions.className = 'picker-actions';
      const ok = document.createElement('button');
      ok.textContent = confirmLabel;
      const cancel = document.createElement('button');
      cancel.className = 'secondary';
      cancel.textContent = 'Cancel';
      actions.append(ok, cancel);
      box.append(p, input, actions);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      const done = (val) => {
        overlay.remove();
        document.removeEventListener('keydown', onKey);
        resolve(val);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') done(null);
        if (e.key === 'Enter') {
          e.preventDefault();
          done(input.value);
        }
      };
      ok.addEventListener('click', () => done(input.value));
      cancel.addEventListener('click', () => done(null));
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) done(null);
      });
      document.addEventListener('keydown', onKey);
      input.focus();
      input.select();
    });
  }

  // --- Offline support. The service worker serves the shell; this layer mirrors
  // note/link data into IndexedDB on every successful read and serves it back
  // when a fetch fails (phase 1), and queues writes made offline in an `outbox`
  // that drains, in order, once the connection returns (phase 2). ---
  const store = window.NicoStore && window.NicoStore.available ? window.NicoStore : null;

  // --- Zero-knowledge note-content encryption (docs/plan/08-offline-privacy.md
  // §3.3/§3.4). The server (server/encryption.js) never sees a plaintext
  // recovery key, the derived key, or plaintext content once an account has
  // opted in — it only stores/returns whatever bytes it's given. This is the
  // single seam: every place `content` crosses the network (api.createNote/
  // updateNote/getNote, warmCache, the outbox's sendEntry) encrypts right
  // before the request and decrypts right after the response; the IndexedDB
  // mirror and everything built on it (rendering, cache.localSearch, the
  // outbox itself) always holds plaintext, exactly as before encryption
  // existed at all.
  const ENC_KEY_META = () => `encKeyRaw-${currentUser && currentUser.id}`;

  // The account has a key (the setup ceremony ran) AND this device holds it,
  // so this device can read and write ciphertext. True for both ways of
  // using encryption: individual locked notes (notes.encrypted — see
  // docs/encryption.md) and the account-wide switch below.
  function encryptionReady() {
    return Boolean(encPrefs && encPrefs.salt && encKey);
  }

  // The account-wide switch (server/encryption.js's enc_enabled_at): *every*
  // personal note is ciphertext, not just the locked ones. Still what the
  // location half (notes.geo, reminders, the GPS trail) keys off — a
  // per-note lock covers that note's own text and position, not
  // account-level location data.
  function accountWideEncryption() {
    return Boolean(encPrefs && encPrefs.enabled);
  }

  // The account has encrypted material somewhere but this device has no key
  // — it can't read any of it. (Before the ceremony, or with the key in
  // IndexedDB, this is false and nothing is ever shown as locked.)
  function encryptionLocked() {
    return Boolean(encPrefs && encPrefs.salt && !encKey);
  }

  // Is this note's content supposed to be ciphertext? The client mirror of
  // server/encryption.js's shouldBeCipher: a per-note lock, or everything at
  // once under the account-wide switch. Reads the flag from whatever is
  // freshest — allNotesCache is refetched after every write, so it is
  // normally ahead of the offline mirror. A stale `false` here is safe but
  // not free: the write lands as plaintext and the next
  // sweepContentEncryption() re-encrypts it.
  function noteLocked(id, fallback) {
    if (accountWideEncryption()) return true;
    const row = allNotesCache && allNotesCache.find((n) => n.id === id);
    if (row && row.encrypted != null) return Boolean(row.encrypted);
    if (currentNote && currentNote.id === id && currentNote.encrypted != null) {
      return Boolean(currentNote.encrypted);
    }
    return Boolean(fallback && fallback.encrypted);
  }

  async function loadEncKeyFromStore() {
    if (!store || !currentUser) return null;
    try {
      const raw = await store.meta(ENC_KEY_META(), null);
      if (!raw) return null;
      encKey = await window.NicoCrypto.importKeyRaw(raw);
      return encKey;
    } catch {
      return null;
    }
  }

  async function saveEncKeyToStore(key) {
    encKey = key;
    if (!store || !currentUser) return;
    try {
      await store.setMeta(ENC_KEY_META(), await window.NicoCrypto.exportKeyRaw(key));
    } catch {
      /* IndexedDB unavailable — the key still works for this page load */
    }
  }

  // content === undefined means "this write doesn't touch content at all"
  // (a title-only or status-only update) — pass it through unchanged so the
  // server's own "no fields = plain overwrite" behaviour still applies.
  //
  // Never encrypt a shared-space note (currentSpace truthy), even when this
  // device's own account has encryption on: account encryption is a
  // zero-knowledge, *account-wide* key (public/crypto.js's own doc comment:
  // "the caller always knows... for the signed-in account") — a shared
  // space can have members on entirely different accounts with different
  // keys (or no key at all), and there is no shared key between them. Any
  // ciphertext written into a shared note is only ever readable again by
  // the one account that happened to write it — everyone else, including
  // its own owner, just sees garbage forever. See decryptIncoming below for
  // the read-side half of this.
  //
  // `locked` is this note's own notes.encrypted flag (see noteLocked above);
  // under the account-wide switch every note is treated as locked.
  async function encryptOutgoing(content, locked) {
    if (content === undefined || currentSpace || !encryptionReady()) return content;
    if (!locked && !accountWideEncryption()) return content;
    return window.NicoCrypto.encryptText(encKey, content);
  }

  // Returns null — the same "not available" sentinel the ordinary
  // never-cached-offline case already uses (see CLAUDE.md's Warm cache
  // section) — rather than raw ciphertext, whenever this device can't read
  // it. That keeps a locked note exactly as inert as an uncached one: no
  // garbled bytes rendered, and no risk of autosaving them back over the
  // real text (buildNoteEditor/makeCenterCell key off `content == null`
  // either way — see contentUnavailableMessage below for which wording).
  //
  // isEncrypted() is checked *before* this account's own encPrefs, not
  // after — content can be ciphertext this device has no hope of reading
  // even when its own encryption is off entirely (a shared note some other,
  // encrypted account wrote to before encryptOutgoing above knew to skip
  // shared notes). The old order returned that raw ciphertext blob
  // unchanged for a non-encrypting account, which is exactly what looked
  // like a corrupted note.
  async function decryptIncoming(content) {
    if (content == null) return content;
    if (!window.NicoCrypto.isEncrypted(content)) return content;
    if (!encryptionReady()) return null;
    try {
      return await window.NicoCrypto.decryptText(encKey, content);
    } catch {
      return null; // wrong/corrupt ciphertext — surfaced the same way as "locked"
    }
  }

  // The two "content isn't here" messages (buildNoteEditor's editable
  // placeholder, makeCenterCell's read-only one) differ only in wording.
  function contentUnavailableMessage(short, note) {
    // Locked rather than uncached only when this note really is encrypted —
    // with per-note locks (docs/encryption.md) most notes on the same
    // account are plaintext, and "enter your recovery key" would be
    // nonsense for one of those that simply isn't cached offline yet.
    if (encryptionLocked() && (accountWideEncryption() || (note && note.encrypted))) {
      return short ? '🔒 Locked' : '🔒 Locked — enter your recovery key in Settings → Privacy to view this note.';
    }
    // Shared spaces have no offline mirror at all (v1 is online-only — see
    // currentSpace's doc comment), so content == null here can never mean
    // "never cached offline": it means the note still holds ciphertext some
    // other member's account encrypted with a key only that account has
    // (see encryptOutgoing/decryptIncoming above) — real and online, just
    // unreadable by this account. The offline wording below would be
    // actively misleading here (the user IS online).
    if (currentSpace) {
      return short
        ? '🔒 Unreadable'
        : "🔒 This note was saved encrypted by another account and can't be read here — have that member reopen and resave it.";
    }
    return short ? 'Not available offline' : 'Not available offline — open this note once online to load and edit it.';
  }

  // --- Location encryption (docs/plan/08-offline-privacy.md's `notes.geo`
  // comment in server/db.js). A separate mechanism from content's ceremony —
  // nothing here has a one-time migrate() to run through, since every writer
  // either already has the key (encrypts inline) or never will (the Android
  // widget, which leaves its own points "pending" for sweepGeoEncryption to
  // catch up later). `extra` is folded into the plaintext JSON before
  // encrypting (radiusM for a reminder, accuracy for a trail point). Same
  // "never for a shared-space note" exemption as encryptOutgoing above —
  // callers already treat a null return as "send plain lat/lon instead", so
  // this alone is enough to keep a shared note's geo unencrypted too.
  //
  // Split in two: encryptGeoBlob is the crypto ("encrypt these coordinates
  // if this device can"), encryptGeoOutgoing adds the policy ("...and if
  // this account encrypts location at all"). A caller that has already
  // decided the target should be encrypted — the geo sweep over a 🔒 locked
  // note, whose position belongs to the note — uses the blob directly.
  async function encryptGeoBlob(lat, lon, extra) {
    if (currentSpace || !encryptionReady() || lat == null || lon == null) return null;
    return window.NicoCrypto.encryptText(encKey, JSON.stringify({ lat, lon, ...extra }));
  }

  async function encryptGeoOutgoing(lat, lon, extra) {
    if (!accountWideEncryption()) return null;
    return encryptGeoBlob(lat, lon, extra);
  }

  // Returns null when there's nothing to decrypt, this device is locked, or
  // decryption fails — callers then fall back to whatever plain lat/lon the
  // server sent alongside (real coordinates for a still-pending row, or the
  // (0, 0) placeholder for location_log — see server/location.js — which a
  // locked-device caller must NOT mistake for a real point).
  async function decryptGeoIncoming(geo) {
    if (!geo || !encKey || !window.NicoCrypto.isEncrypted(geo)) return null;
    try {
      return JSON.parse(await window.NicoCrypto.decryptText(encKey, geo));
    } catch {
      return null;
    }
  }

  // Mutates `note` in place: when it carries a `geo` blob this device can
  // read, overwrites lat/lon with the decrypted values (server sends them
  // NULL alongside geo, so a locked device just sees no pin — same
  // degrade-gracefully rule as note content). Notes with no location at all
  // are a no-op. Returns `note` for chaining into Promise.all(rows.map(...)).
  async function decryptNoteGeo(note) {
    if (note && note.geo) {
      const g = await decryptGeoIncoming(note.geo);
      if (g) {
        note.lat = g.lat;
        note.lon = g.lon;
      }
    }
    return note;
  }

  // Same idea, for a kind='location' reminder body/row — bundles radiusM
  // into the encrypted blob alongside lat/lon since a geofence needs all
  // three. `body` here is whatever's about to be POST/PUT-ed to /api/alarms;
  // a non-location reminder (or one with no lat/lon yet) passes through
  // untouched.
  async function encryptReminderBody(body) {
    if (
      !body ||
      body.kind !== 'location' ||
      !encryptionReady() ||
      !accountWideEncryption() ||
      body.lat == null ||
      body.lon == null
    ) {
      return body;
    }
    const { lat, lon, radiusM, ...rest } = body;
    const geo = await encryptGeoOutgoing(lat, lon, { radiusM });
    return geo ? { ...rest, geo } : body;
  }
  async function decryptReminderRow(row) {
    if (row && row.geo) {
      const g = await decryptGeoIncoming(row.geo);
      if (g) {
        row.lat = g.lat;
        row.lon = g.lon;
        row.radiusM = g.radiusM;
      }
    }
    return row;
  }

  // Counts surfaced by the pill; kept current by refreshPending().
  let pendingCount = 0;
  let failedCount = 0;
  let syncing = false;

  const net = {
    _pill: null,
    get online() {
      return navigator.onLine;
    },
    pill() {
      if (!this._pill) {
        const el = document.createElement('button');
        el.id = 'net-pill';
        el.type = 'button';
        el.className = 'net-pill hidden';
        el.addEventListener('click', () => {
          if (pendingCount || failedCount) openSyncPanel();
        });
        const host = document.querySelector('.header-controls') || document.querySelector('.topbar');
        if (host) host.insertBefore(el, host.firstChild);
        this._pill = el;
      }
      return this._pill;
    },
    render() {
      const el = this.pill();
      let text = '';
      let cls = 'net-pill';
      if (!this.online) {
        text = pendingCount ? `⚡ Offline · ${pendingCount} unsynced` : '⚡ Offline';
        cls += ' net-pill--offline';
      } else if (syncing) {
        text = '↻ Syncing…';
        cls += ' net-pill--syncing';
      } else if (failedCount) {
        text = `⚠ ${failedCount} need${failedCount === 1 ? 's' : ''} attention`;
        cls += ' net-pill--failed';
      } else if (pendingCount) {
        text = `${pendingCount} unsynced`;
        cls += ' net-pill--syncing';
      } else {
        el.className = 'net-pill hidden';
        el.textContent = '';
        return;
      }
      el.className = cls + ((pendingCount || failedCount) ? ' net-pill--clickable' : '');
      el.textContent = text;
    },
  };

  // Excerpt ~60 chars of `content` around the first matched term, for
  // cache.localSearch below — the client-side analogue of the server FTS
  // route's snippet(notes_fts, ...) call. Plain text, no match markers (the
  // result row never highlighted the server's either — see buildResultRow).
  function snippetFor(content, terms) {
    const text = String(content || '');
    if (!text) return '';
    const lower = text.toLowerCase();
    let hitAt = -1;
    for (const t of terms) {
      const i = lower.indexOf(t);
      if (i !== -1 && (hitAt === -1 || i < hitAt)) hitAt = i;
    }
    if (hitAt === -1) return '';
    const RADIUS = 30;
    const start = Math.max(0, hitAt - RADIUS);
    const end = Math.min(text.length, hitAt + RADIUS);
    return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
  }

  // Note rows arrive in two shapes: the list (GET /api/notes, no `content`) and
  // the full row (GET /api/notes/:id). Merge so a list refresh never drops the
  // `content` a prior full read cached.
  const cache = {
    async mergeNotes(rows) {
      if (!store) return;
      try {
        // One transaction (read → clear → write) so a concurrent flush write
        // can't be wiped by the clear.
        await store.tx('notes', 'readwrite', async (t) => {
          const os = t.objectStore('notes');
          const existing = new Map(
            (await store.reqAsPromise(os.getAll())).map((n) => [n.id, n])
          );
          const listed = new Set(rows.map((r) => r.id));
          os.clear();
          for (const r of rows) {
            const prev = existing.get(r.id);
            // A note with an unsynced local edit stays fully local until its
            // outbox entry lands; otherwise merge (list rows carry no `content`,
            // so the spread keeps a cached body) and track the conflict base.
            os.put(prev && prev._dirty ? prev : { ...prev, ...r, _serverUpdatedAt: r.updated_at });
          }
          // Keep local-only tmp: rows the server list can't know about yet.
          for (const n of existing.values()) {
            if (!listed.has(n.id) && typeof n.id === 'string') os.put(n);
          }
        });
      } catch {
        /* storage unavailable — run online-only */
      }
    },
    // Bulk warm-cache merge (phase 5): folds { id, content, attachment_path,
    // updated_at } — the fields the list payload omits — for every note into
    // the mirror in one transaction. Same merge rule as mergeNotes: a note
    // with an unsynced local edit is left alone until its outbox entry lands.
    async mergeFullNotes(rows) {
      if (!store) return;
      try {
        await store.tx('notes', 'readwrite', async (t) => {
          const os = t.objectStore('notes');
          for (const r of rows) {
            const prev = await store.reqAsPromise(os.get(r.id));
            if (prev && prev._dirty) continue;
            if (
              prev &&
              prev.content === r.content &&
              prev.attachment_path === r.attachment_path &&
              prev._serverUpdatedAt === r.updated_at
            ) {
              continue;
            }
            os.put({
              ...prev,
              id: r.id,
              content: r.content,
              attachment_path: r.attachment_path,
              updated_at: r.updated_at,
              _serverUpdatedAt: r.updated_at,
            });
          }
        });
      } catch {
        /* storage unavailable — run online-only, same as mergeNotes */
      }
    },
    // A note straight from the server (full row): authoritative, so it clears
    // the local-edit flag unless the outbox still holds an entry for it.
    async putNote(note, { fromServer = true } = {}) {
      if (!store || !note || note.id == null) return;
      try {
        const prev = await store.get('notes', note.id);
        const next = { ...prev, ...note };
        delete next.historyId; // response-only (the toast's Undo), never note data
        if (fromServer) {
          next._serverUpdatedAt = note.updated_at;
          next._dirty = outbox.hasPendingFor(note.id);
        }
        await store.put('notes', next);
      } catch {
        /* ignore */
      }
    },
    async cachedList() {
      if (!store) return [];
      try {
        return (await store.getAll('notes')).filter((n) => n.status !== 'deleted');
      } catch {
        return [];
      }
    },
    async cachedNote(id) {
      if (!store) return null;
      try {
        const key = typeof id === 'string' && /^\d+$/.test(id) ? Number(id) : id;
        return (await store.get('notes', key)) || null;
      } catch {
        return null;
      }
    },
    async putLinks(rows) {
      if (!store) return;
      try {
        await store.tx('links', 'readwrite', async (t) => {
          const os = t.objectStore('links');
          // Keep any local-only link (a tmp: endpoint, or one added offline and
          // not yet synced) the server list doesn't know about yet.
          const local = (await store.reqAsPromise(os.getAll())).filter((l) => l._dirty);
          const seen = new Set();
          os.clear();
          for (const r of rows) {
            const key = linkKey(r.a, r.b);
            seen.add(key);
            os.put({ key, a: r.a, b: r.b, created_at: r.created_at });
          }
          for (const l of local) if (!seen.has(l.key)) os.put(l);
        });
      } catch {
        /* ignore */
      }
    },
    async cachedLinks() {
      if (!store) return [];
      try {
        return await store.getAll('links');
      } catch {
        return [];
      }
    },
    // Rebuild the { parent, neighbors, links, linkCount } shape loadNeighbors
    // wants, from the local link + note mirror. No nav_events offline, so the
    // ranking degrades to link-recency (exactly the server's cold-start order)
    // and `parent` falls back to recorded provenance, then to the oldest link
    // (same hierarchy heuristic as the server — see notes.js /neighbors).
    async localNeighbors(id) {
      const nid = typeof id === 'string' && /^\d+$/.test(id) ? Number(id) : id;
      const [links, notesArr] = [await this.cachedLinks(), await this.cachedList()];
      const byId = new Map(notesArr.map((n) => [n.id, n]));
      const rows = links
        .filter((l) => !l._deleted && (l.a === nid || l.b === nid))
        .map((l) => ({ other: l.a === nid ? l.b : l.a, at: l.created_at }))
        .sort((x, y) => String(y.at).localeCompare(String(x.at)))
        .map(({ other, at }) => {
          const n = byId.get(other);
          if (!n || n.status === 'deleted') return null;
          return {
            id: n.id,
            title: n.title,
            type: n.type,
            status: n.status,
            created_from_note_id: n.created_from_note_id,
            note_created_at: n.created_at,
            linked_at: at,
          };
        })
        .filter(Boolean);

      const center = byId.get(nid);
      let parent = null;
      if (center && center.created_from_note_id) {
        parent = rows.find((r) => r.id === center.created_from_note_id) || null;
      }
      // Structural fallback: no recorded provenance. First, drop any
      // candidate that's provably this note's child rather than its parent:
      // created_from_note_id says so explicitly, or its own created_at
      // exactly matches the link's created_at — born at the moment this link
      // was made, same shape as created_from_note_id, just on notes old
      // enough to predate that column being recorded.
      if (!parent) {
        const candidates = rows.filter(
          (r) => r.created_from_note_id !== nid && r.note_created_at !== r.linked_at
        );
        // `rows` (and so `candidates`) is newest-link-first, so the last
        // entry is the oldest link (mirrors the server's /neighbors logic).
        parent = candidates[candidates.length - 1] || null;
      }
      const parentId = parent ? parent.id : null;
      const ordered = rows.filter((r) => r.id !== parentId);
      // 'done' neighbours sink, same as the server.
      ordered.sort((a, b) => (a.status === 'done' ? 1 : 0) - (b.status === 'done' ? 1 : 0));
      const neighbors = ordered.slice(0, parent ? 7 : 8);
      return { parent, neighbors, links: rows, linkCount: rows.length };
    },
    // Bulk version of localNeighbors' parent inference, run once for the
    // whole cached graph so features that need "children of X" (the
    // subtree-scoped to-do bar) don't recompute per note. Same rules as the
    // server's buildHierarchy (server/hierarchy.js). Caveat: a note never
    // individually opened may be missing created_from_note_id/created_at in
    // the mirror (the notes list endpoint doesn't carry them), so its child
    // detection degrades to plain oldest-link — the same best-effort trade
    // every offline path here already makes.
    async buildLocalHierarchy() {
      const [links, notesArr] = [await this.cachedLinks(), await this.cachedList()];
      const byId = new Map(notesArr.map((n) => [n.id, n]));

      const neighborsOf = new Map(notesArr.map((n) => [n.id, []]));
      const degree = new Map();
      for (const l of links) {
        if (l._deleted) continue;
        degree.set(l.a, (degree.get(l.a) || 0) + 1);
        degree.set(l.b, (degree.get(l.b) || 0) + 1);
        if (neighborsOf.has(l.a) && neighborsOf.has(l.b)) {
          neighborsOf.get(l.a).push({ id: l.b, linked_at: l.created_at });
          neighborsOf.get(l.b).push({ id: l.a, linked_at: l.created_at });
        }
      }

      const parentOf = new Map();
      for (const n of notesArr) {
        const rows = neighborsOf
          .get(n.id)
          .slice()
          .sort((a, b) => String(b.linked_at).localeCompare(String(a.linked_at))) // newest first
          .map(({ id, linked_at }) => {
            const other = byId.get(id);
            return other ? { ...other, linked_at } : null;
          })
          .filter(Boolean);

        let parent = null;
        if (n.created_from_note_id) {
          const fb = rows.find((r) => r.id === n.created_from_note_id);
          if (fb) parent = fb.id;
        }
        if (parent == null) {
          const candidates = rows.filter(
            (r) => r.created_from_note_id !== n.id && r.created_at !== r.linked_at
          );
          const oldest = candidates[candidates.length - 1]; // rows are newest-first
          parent = oldest ? oldest.id : null;
        }
        parentOf.set(n.id, parent);
      }

      // Break any cycle the per-note heuristic produced (most visibly the
      // graph's own root, which nothing marks as deliberately parentless) by
      // cutting the parent pointer out of whichever cycle member has the
      // highest degree — mirrors the server's buildHierarchy exactly.
      const state = new Map();
      for (const n of notesArr) {
        if (state.get(n.id) === 2) continue;
        const path = [];
        let cur = n.id;
        while (cur != null && !state.has(cur)) {
          state.set(cur, 1);
          path.push(cur);
          cur = parentOf.get(cur);
        }
        if (cur != null && state.get(cur) === 1) {
          const cycle = path.slice(path.indexOf(cur));
          let root = cycle[0];
          for (const id of cycle) if ((degree.get(id) || 0) > (degree.get(root) || 0)) root = id;
          parentOf.set(root, null);
        }
        for (const id of path) state.set(id, 2);
      }

      const childrenOf = new Map();
      for (const [id, p] of parentOf) {
        if (p == null) continue;
        if (!childrenOf.has(p)) childrenOf.set(p, []);
        childrenOf.get(p).push(id);
      }
      return { byId, parentOf, childrenOf, degree };
    },
    // Every descendant id of rootId, any depth (BFS, cycle-safe) — excludes
    // rootId itself. Mirrors the server's hierarchy.js subtreeIds.
    _walkSubtreeIds(childrenOf, rootId) {
      const out = [];
      const seen = new Set([rootId]);
      const queue = [...(childrenOf.get(rootId) || [])];
      for (const id of queue) seen.add(id);
      while (queue.length) {
        const id = queue.shift();
        out.push(id);
        for (const c of childrenOf.get(id) || []) {
          if (!seen.has(c)) {
            seen.add(c);
            queue.push(c);
          }
        }
      }
      return out;
    },
    // Every 'todo'-flagged note anywhere under rootId in the inferred
    // hierarchy, any depth.
    async localSubtreeTodos(rootId) {
      const nid = typeof rootId === 'string' && /^\d+$/.test(rootId) ? Number(rootId) : rootId;
      const { byId, childrenOf } = await this.buildLocalHierarchy();
      return this._walkSubtreeIds(childrenOf, nid)
        .map((id) => byId.get(id))
        .filter((n) => n && n.status === 'todo')
        .map((n) => ({ id: n.id, title: n.title }));
    },
    // Every note id anywhere under rootId, any depth — generic version of
    // localSubtreeTodos, for scoping other per-note lists (the alarm bar).
    async localSubtreeIds(rootId) {
      const nid = typeof rootId === 'string' && /^\d+$/.test(rootId) ? Number(rootId) : rootId;
      const { childrenOf } = await this.buildLocalHierarchy();
      return this._walkSubtreeIds(childrenOf, nid);
    },
    // The most globally significant root: among every parentless note, the
    // one anchoring the largest subtree. Mirrors the server's hierarchy.js
    // probableRoot (see there for why degree alone is the wrong proxy).
    async localProbableRoot() {
      const { byId, parentOf, childrenOf } = await this.buildLocalHierarchy();
      let best = null;
      let bestSize = -1;
      for (const [id, p] of parentOf) {
        if (p != null) continue;
        const size = this._walkSubtreeIds(childrenOf, id).length;
        if (size > bestSize) {
          best = id;
          bestSize = size;
        }
      }
      return best == null ? null : byId.get(best);
    },
    // Client-side content search over the IndexedDB mirror (docs/plan/
    // 08-offline-privacy.md §3.2) — the primary search path, online or off,
    // so a query never has to round-trip to the server (or leave the device)
    // just to search the notes already sitting in this browser. Same
    // tokenizing as the server's FTS5 query (server/notes.js's `search`):
    // split into \p{L}\p{N}_ runs, every term must appear (AND) somewhere in
    // title+content; a note ranks by title match first, then content match,
    // tied-broken by recency. This is a plain substring scan, not a real
    // index — fine at personal-notebook scale (hundreds to low thousands of
    // notes).
    async localSearch(q) {
      const terms = String(q || '')
        .toLowerCase()
        .match(/[\p{L}\p{N}_]+/gu);
      if (!terms || !terms.length) return [];

      const notesArr = await this.cachedList(); // already excludes status 'deleted'
      const scored = [];
      for (const n of notesArr) {
        const title = (n.title || '').toLowerCase();
        // A note not yet full-warmed has content === undefined (never
        // fetched) vs. '' (a real empty note) — search only what's actually
        // mirrored, same "undefined vs ''" tell the offline editor uses.
        const content = (n.content || '').toLowerCase();
        const titleHit = terms.every((t) => title.includes(t));
        const anyHit = titleHit || terms.every((t) => title.includes(t) || content.includes(t));
        if (!anyHit) continue;
        scored.push({ n, titleHit, content: n.content });
      }
      scored.sort((a, b) => {
        // 'done' notes sink below everything else, same as the server search.
        const ad = a.n.status === 'done', bd = b.n.status === 'done';
        if (ad !== bd) return ad ? 1 : -1;
        if (a.titleHit !== b.titleHit) return a.titleHit ? -1 : 1;
        return String(b.n.updated_at).localeCompare(String(a.n.updated_at));
      });

      const results = scored.slice(0, 12).map(({ n, content }) => {
        const snippet = snippetFor(content, terms);
        return { id: n.id, title: n.title, type: n.type, status: n.status, snippet };
      });

      // A result with no content snippet (title-only match, or an attachment
      // note with nothing to excerpt) falls back to the inferred parent's
      // title as a disambiguating subtitle — same UX the server-side search
      // gave via buildHierarchy, rebuilt here from the local link mirror.
      if (results.some((r) => !r.snippet)) {
        const { byId, parentOf } = await this.buildLocalHierarchy();
        for (const r of results) {
          if (r.snippet) continue;
          const parentId = parentOf.get(r.id);
          const parent = parentId != null ? byId.get(parentId) : null;
          if (parent) r.parentTitle = parent.title || 'Untitled';
        }
      }
      return results;
    },

    // --- Cached neighbour responses (phase 4): the last server-ranked
    // { parent, neighbors, links, linkCount } per centred note, so the grid keeps
    // its exact arrangement offline instead of a link-recency guess.
    nkey(id) {
      return typeof id === 'string' && /^\d+$/.test(id) ? Number(id) : id;
    },
    async putNeighbors(id, data) {
      if (!store || id == null || isTmp(id)) return;
      if (!data || !Array.isArray(data.neighbors)) return; // don't cache an error body
      try {
        await store.put('neighbors', { id: this.nkey(id), data, at: Date.now() });
      } catch {
        /* ignore */
      }
    },
    async getNeighborsBlob(id) {
      if (!store || isTmp(id)) return null;
      try {
        const row = await store.get('neighbors', this.nkey(id));
        return row ? row.data : null;
      } catch {
        return null;
      }
    },
    // Drop cached entries for notes that no longer exist / were deleted since the
    // blob was stored (locally or on another device).
    filterNeighborBlob(data) {
      if (!data) return data;
      const live = new Set(
        allNotesCache.filter((n) => n.status !== 'deleted').map((n) => n.id)
      );
      const keep = (n) => n && live.has(n.id);
      const neighbors = (data.neighbors || []).filter(keep);
      const links = (data.links || []).filter(keep);
      return {
        ...data,
        parent: keep(data.parent) ? data.parent : null,
        neighbors,
        links,
        linkCount: links.length,
      };
    },
    // Keep both endpoints' cached blobs consistent with a link change made
    // offline, so the grid doesn't show a stale / missing neighbour.
    async patchNeighborLink(a, b, { removed = false } = {}) {
      if (!store) return;
      for (const [center, other] of [[a, b], [b, a]]) {
        let row;
        try {
          row = await store.get('neighbors', this.nkey(center));
        } catch {
          row = null;
        }
        if (!row) continue;
        const d = row.data;
        const present =
          (d.neighbors || []).some((n) => n.id === other) ||
          (d.parent && d.parent.id === other);
        if (removed) {
          d.neighbors = (d.neighbors || []).filter((n) => n.id !== other);
          d.links = (d.links || []).filter((n) => n.id !== other);
          if (d.parent && d.parent.id === other) d.parent = null;
        } else if (!present) {
          const o = allNotesCache.find((n) => n.id === other);
          const entry = {
            id: other,
            title: o ? o.title : String(other),
            type: o ? o.type : 'text',
            status: o ? o.status : 'active',
            p: 0,
            score: 0,
          };
          d.neighbors = [entry, ...(d.neighbors || [])].slice(0, 8);
          d.links = [entry, ...(d.links || [])];
        } else {
          continue;
        }
        d.linkCount = (d.links || []).length;
        try {
          await store.put('neighbors', row);
        } catch {
          /* ignore */
        }
      }
    },
  };

  window.addEventListener('online', () => reconnect());
  window.addEventListener('offline', () => net.render());

  // Back online: drain whatever queued while away, then pull authoritative
  // state (which also picks up edits made on other devices).
  async function reconnect() {
    net.render();
    await flushOutbox();
    if (!syncing) await resyncFromServer();
    if (currentUser) checkAlarms({ popup: false });
    syncThemePrefs();
    warmCache();
    sweepGeoEncryption();
    sweepContentEncryption();
    flushPendingShares();
  }

  // --- Warm cache (phase 5): note text is cheap even at thousands of notes,
  // so pull it all in the background on every online app-open/reconnect
  // instead of only ever caching a note once it's been individually opened.
  // Attachment *files* are a different budget — see warmAttachmentCache.
  // Never awaited by a caller that needs to render now; failures just mean
  // the next run (next open / next reconnect) tries again.
  async function warmCache() {
    if (!store || !navigator.onLine || !currentUser) return;
    try {
      const rows = await fetch('/api/notes/full').then((r) => (r.ok ? r.json() : null));
      if (rows) {
        await Promise.all(
          rows.map(async (r) => {
            r.content = await decryptIncoming(r.content);
          })
        );
        await cache.mergeFullNotes(rows);
      }
    } catch {
      /* offline mid-flight — next warm cache run retries */
    }
    await warmAttachmentCache();
    await warmThemeImages();
  }

  // Background catch-up sweep for note *content* (server/encryption.js's
  // pending()): whatever the server wrote while it couldn't encrypt — mail-in
  // notes, imports, restores of plaintext rows, notes moved back out of a
  // shared space — gets encrypted; this account's own notes sitting in a
  // space still as ciphertext (no other member has the key) get decrypted.
  // Compare-and-set on the text read, so a concurrent edit always wins; the
  // IndexedDB mirror holds plaintext either way, so nothing to update there.
  async function sweepContentEncryption() {
    if (!encryptionReady() || !navigator.onLine) return;
    try {
      const p = await fetch('/api/encryption/pending').then((r) => (r.ok ? r.json() : null));
      if (!p) return;
      const items = [];
      for (const n of p.encrypt) {
        items.push({ id: n.id, expect: n.content, content: await window.NicoCrypto.encryptText(encKey, n.content) });
      }
      for (const n of p.decrypt) {
        try {
          items.push({ id: n.id, expect: n.content, content: await window.NicoCrypto.decryptText(encKey, n.content) });
        } catch {
          /* not this key's ciphertext — leave it */
        }
      }
      if (items.length) await postJson('/api/encryption/sweep', { items });
    } catch {
      /* next run (next open / reconnect) retries */
    }
  }

  // Lock (encrypt) or unlock ONE note — the per-note half of
  // docs/encryption.md, talking to server/encryption.js's setNote(). The
  // server holds no key, so this device reads the note's exact at-rest text,
  // converts it here, and posts the result together with what it converted
  // from (compare-and-set: a concurrent edit from another device makes this
  // fail rather than overwrite). Online only — offline there is no at-rest
  // text to compare against, and a lock that may or may not have been
  // applied is worse than one deferred until you're back.
  async function setNoteLocked(id, lock) {
    if (!navigator.onLine) throw new Error('Encrypting a note needs a connection — try again when you’re online.');
    if (!encryptionReady()) {
      throw new Error('This device has no key — set up or unlock encryption in Settings → Privacy.');
    }
    const r = await fetch(`/api/notes/${id}`);
    if (!r.ok) throw new Error('Could not load this note.');
    const row = await r.json();
    if (row.share_id != null) {
      throw new Error('A note in a shared space can’t be encrypted — move it back to your own notes first.');
    }
    // NULL content (an attachment note with no text of its own) is '' at
    // rest, which is what the server's IFNULL compare-and-set expects.
    const expect = row.content == null ? '' : row.content;
    const held = window.NicoCrypto.isEncrypted(expect);
    let content = expect;
    // Already in the target encoding (a flag that drifted out of step, e.g.
    // a note the sweep converted) — post it unchanged and just fix the flag.
    if (lock && !held) content = await window.NicoCrypto.encryptText(encKey, expect);
    if (!lock && held) {
      try {
        content = await window.NicoCrypto.decryptText(encKey, expect);
      } catch {
        // A key that doesn't match this ciphertext (another account wrote
        // it, or this device holds an older key) — WebCrypto's own message
        // says nothing useful.
        throw new Error('This device’s key can’t read this note, so it can’t be decrypted here.');
      }
    }
    // Not putJson: this route's 409s are the explanation the user needs
    // (a concurrent edit, a note in a space), and reqJson would flatten
    // them to "HTTP 409".
    const res = await fetch(`/api/encryption/note/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ encrypted: lock, content, expect }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => null);
      throw new Error((j && j.error) || `Could not change this note’s encryption (HTTP ${res.status}).`);
    }
  }

  // Background catch-up sweep for location encryption (see server/db.js's
  // `notes.geo` comment) — unlike content, there's no one-time ceremony:
  // this just finds whatever's still plaintext across notes, geofence
  // reminders, and the GPS trail, and encrypts it, every time it runs.
  // Naturally catches up an account that turned encryption on *before* this
  // feature existed, and a device that just unlocked and can suddenly read
  // (and so encrypt) what was pending. Best-effort — a failure in one table
  // doesn't stop the others, and there's always a next call to retry.
  async function sweepGeoEncryption() {
    if (!encryptionReady()) return;

    try {
      const notes = await api.listNotes();
      // A locked note's own position is part of that note, so it follows the
      // note's flag; with no account-wide switch, an unlocked note's
      // position stays plaintext (the map, the agenda and the geofence
      // matcher all still work server-side for it).
      const pending = notes.filter(
        (n) => !n.geo && n.lat != null && n.lon != null && (accountWideEncryption() || n.encrypted)
      );
      if (pending.length) {
        const items = (
          await Promise.all(pending.map(async (n) => ({ id: n.id, geo: await encryptGeoBlob(n.lat, n.lon) })))
        ).filter((it) => it.geo);
        if (items.length) await api.encryptNoteGeo(items);
      }
    } catch {
      /* retry next sweep */
    }

    // Reminder geofences and the GPS trail are account-level location data,
    // not any one note's — only the account-wide switch covers them.
    if (!accountWideEncryption()) return;

    try {
      const rems = await api.listAlarms();
      const pending = rems.filter((a) => a.kind === 'location' && !a.geo && a.lat != null && a.lon != null);
      if (pending.length) {
        const items = await Promise.all(
          pending.map(async (a) => ({
            id: a.id,
            geo: await encryptGeoOutgoing(a.lat, a.lon, { radiusM: a.radiusM }),
          }))
        );
        await api.encryptReminderGeo(items);
      }
    } catch {
      /* retry next sweep */
    }

    try {
      const { points } = await api.getLocationTrail(90); // the full retention window, not just the map's current view
      const pending = points.filter((p) => !p.geo);
      if (pending.length) {
        const items = await Promise.all(
          pending.map(async (p) => ({
            id: p.id,
            geo: await encryptGeoOutgoing(p.lat, p.lon, { accuracy: p.accuracy }),
          }))
        );
        await api.encryptLocationLogGeo(items);
      }
    } catch {
      /* retry next sweep */
    }
  }

  // Detected once at load: how durable this origin's IndexedDB actually is.
  // An installed Android PWA gets Chrome's automatic persistent-storage grant
  // and a real quota that's a large slice of free disk, so it's safe to keep
  // far more than a bare browser tab (which can vanish on uninstall / manual
  // clear, no separate "app" to preserve) or iOS Safari (which purges unused
  // site data after 7 days unless the app is added to the home screen).
  const STANDALONE =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    navigator.standalone === true;
  const IS_ANDROID = /Android/i.test(navigator.userAgent);
  const IS_IOS = /iP(hone|ad|od)/i.test(navigator.userAgent);
  const ASSET_CACHE_BASELINE = IS_ANDROID
    ? STANDALONE
      ? 500 * 1024 * 1024
      : 150 * 1024 * 1024
    : IS_IOS
    ? STANDALONE
      ? 200 * 1024 * 1024
      : 50 * 1024 * 1024
    : 500 * 1024 * 1024; // desktop: rarely storage-constrained

  // The environment baseline above, clamped to what the browser actually
  // reports as free (never plan to use more than half of current headroom,
  // so a nearly-full phone degrades instead of hitting QuotaExceededError).
  async function assetCacheBudget() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().catch(() => {});
      }
      const est = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null;
      const quota = (est && est.quota) || 0;
      const usage = (est && est.usage) || 0;
      const headroom = quota ? Math.max(0, quota * 0.5 - usage) : 0;
      return headroom ? Math.min(ASSET_CACHE_BASELINE, headroom) : ASSET_CACHE_BASELINE;
    } catch {
      return ASSET_CACHE_BASELINE;
    }
  }

  // Downloads the most-recently-updated attachments up to the size budget,
  // newest first, and evicts anything that no longer fits or no longer
  // exists. `meta['assetIndex']` tracks {size, updatedAt} per cached path
  // without touching the blob-carrying `assets` store, so the budget/eviction
  // math never has to load the blobs themselves into memory.
  async function warmAttachmentCache() {
    if (!store) return;
    let manifest;
    try {
      manifest = await fetch('/api/notes/attachments-manifest').then((r) => (r.ok ? r.json() : null));
    } catch {
      return;
    }
    if (!Array.isArray(manifest)) return;

    const budget = await assetCacheBudget();
    const index = (await store.meta('assetIndex', {})) || {};
    const live = new Set(manifest.map((m) => m.attachment_path));

    for (const p of Object.keys(index)) {
      if (!live.has(p)) {
        delete index[p];
        await store.del('assets', p).catch(() => {});
      }
    }

    let total = 0;
    for (const m of manifest) {
      const size = m.attachment_size || 0;
      const cached = index[m.attachment_path];
      if (total + size > budget) {
        // Past the budget line — drop it if an earlier, looser run cached it.
        if (cached) {
          delete index[m.attachment_path];
          await store.del('assets', m.attachment_path).catch(() => {});
        }
        continue;
      }
      total += size;
      if (cached && cached.updatedAt === m.updated_at) continue; // already current
      try {
        const blob = await fetch(m.attachment_path).then((r) => (r.ok ? r.blob() : null));
        if (!blob) continue;
        await store.put('assets', { path: m.attachment_path, blob, noteId: m.id });
        index[m.attachment_path] = { size, updatedAt: m.updated_at, noteId: m.id };
      } catch {
        /* network dropped mid-download — next warm cache run retries */
      }
    }
    await store.setMeta('assetIndex', index);
  }

  async function resyncFromServer() {
    if (!net.online || !currentUser) return;
    try {
      allNotesCache = await api.listNotes();
      await syncLinks();
      renderPinbar();
      if (currentId != null) {
        await loadNeighbors(currentId);
        await refreshColorData();
        await render();
      }
    } catch {
      /* transient — the next online event or reload will catch up */
    }
  }

  async function syncLinks() {
    if (!net.online) return;
    try {
      const rows = await fetch('/api/links').then((r) => (r.ok ? r.json() : null));
      if (rows) await cache.putLinks(rows);
    } catch {
      /* offline — keep the mirror we have */
    }
  }

  // ---------------------------------------------------------------------------
  // Write queue (phase 2). A mutation made while offline (or one whose request
  // drops mid-flight) is applied optimistically to the IndexedDB mirror and
  // appended to the `outbox` store; flushOutbox() replays entries in order once
  // the connection is back. Offline-created notes get a `tmp:<id>` id that is
  // rewritten to the real server id on create-sync (remapId).
  // ---------------------------------------------------------------------------

  function genId() {
    return (crypto.randomUUID && crypto.randomUUID()) ||
      `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}`;
  }
  const isTmp = (v) => typeof v === 'string' && v.startsWith('tmp:');
  const anyTmp = (...ids) => ids.some(isTmp);

  // Canonical local link key: numeric pairs keep the server's a<b ordering;
  // anything involving a tmp id sorts lexically. Consistent either way.
  function linkKey(a, b) {
    if (typeof a === 'number' && typeof b === 'number') return a < b ? `${a}:${b}` : `${b}:${a}`;
    return [String(a), String(b)].sort().join(':');
  }

  function httpErr(status, msg) {
    const e = new Error(msg || `HTTP ${status}`);
    e.httpStatus = status;
    return e;
  }
  async function reqJson(url, method, body) {
    const opts = { method };
    if (body !== undefined) {
      opts.headers = { 'Content-Type': 'application/json' };
      opts.body = JSON.stringify(body);
    }
    let res;
    try {
      res = await fetch(url, opts);
    } catch {
      throw httpErr(0, 'offline'); // network failure — retryable
    }
    if (!res.ok) throw httpErr(res.status, `HTTP ${res.status}`);
    if (res.status === 204) return null;
    return res.json().catch(() => null);
  }
  const postJson = (u, b) => reqJson(u, 'POST', b);
  const putJson = (u, b) => reqJson(u, 'PUT', b);

  // tmp -> real id map, persisted so a reload mid-sync still resolves.
  const idmapMem = new Map();
  async function loadIdmap() {
    if (!store) return;
    const m = await store.meta('idmap', {});
    for (const [k, v] of Object.entries(m || {})) idmapMem.set(k, v);
  }
  const idResolve = (id) => (idmapMem.has(id) ? idmapMem.get(id) : id);

  const outbox = {
    hasPendingFor(id) {
      return pendingRefs.has(id);
    },
  };
  const pendingRefs = new Set();

  async function refreshPending() {
    pendingRefs.clear();
    let all = [];
    if (store) {
      try {
        all = await store.getAll('outbox');
      } catch {
        /* ignore */
      }
    }
    pendingCount = all.filter((e) => e.status !== 'failed').length;
    failedCount = all.filter((e) => e.status === 'failed').length;
    for (const e of all) for (const r of e.refs || []) pendingRefs.add(r);
    net.render();
  }

  // Append a mutation, coalescing with a compatible pending entry where that is
  // safe (repeated edits to one note, a link then its unlink, …) so the queue
  // stays short and produces the minimum number of requests.
  async function enqueue(kind, payload, refs = []) {
    if (!store) return;
    const pend = (await store.getAll('outbox')).filter((e) => e.status !== 'failed');
    const find = (fn) => pend.find(fn);

    if (kind === 'note.update') {
      const create = find((e) => e.kind === 'note.create' && e.payload.tmpId === payload.id);
      if (create) {
        if (payload.title !== undefined) create.payload.title = payload.title;
        if (payload.content !== undefined) create.payload.content = payload.content;
        await store.put('outbox', create);
        return refreshPending();
      }
      const up = find((e) => e.kind === 'note.update' && e.payload.id === payload.id);
      if (up) {
        if (payload.title !== undefined) up.payload.title = payload.title;
        if (payload.content !== undefined) up.payload.content = payload.content;
        up.payload.clientUpdatedAt = payload.clientUpdatedAt; // keep the earliest baseUpdatedAt
        await store.put('outbox', up);
        return refreshPending();
      }
    } else if (kind === 'note.status' && !payload.cascade) {
      const prev = find((e) => e.kind === 'note.status' && e.payload.id === payload.id && !e.payload.cascade);
      if (prev) {
        prev.payload.status = payload.status;
        await store.put('outbox', prev);
        return refreshPending();
      }
    } else if (kind === 'note.theme') {
      const prev = find((e) => e.kind === 'note.theme' && e.payload.id === payload.id);
      if (prev) {
        prev.payload.theme = payload.theme;
        prev.payload.children = payload.children;
        await store.put('outbox', prev);
        return refreshPending();
      }
    } else if (kind === 'note.pin' || kind === 'note.unpin') {
      const opp = kind === 'note.pin' ? 'note.unpin' : 'note.pin';
      const cancel = find((e) => e.kind === opp && e.payload.id === payload.id);
      if (cancel) {
        await store.del('outbox', cancel.seq);
        return refreshPending();
      }
      if (find((e) => e.kind === kind && e.payload.id === payload.id)) return refreshPending();
    } else if (kind === 'link' || kind === 'unlink') {
      const samePair = (e) => {
        const p = e.payload;
        return (p.a === payload.a && p.b === payload.b) || (p.a === payload.b && p.b === payload.a);
      };
      const opp = kind === 'link' ? 'unlink' : 'link';
      const cancel = find(
        (e) => e.kind === opp && samePair(e) && !e.payload.rehomeFrom && !payload.rehomeFrom
      );
      if (cancel) {
        await store.del('outbox', cancel.seq);
        return refreshPending();
      }
      if (!payload.rehomeFrom && find((e) => e.kind === kind && samePair(e))) return refreshPending();
    } else if (kind === 'reminder.update') {
      const create = find((e) => e.kind === 'reminder.create' && e.payload.tmpId === payload.id);
      if (create) {
        create.payload.body = { ...create.payload.body, ...payload.body };
        await store.put('outbox', create);
        return refreshPending();
      }
      const up = find((e) => e.kind === 'reminder.update' && e.payload.id === payload.id);
      if (up) {
        up.payload.body = payload.body;
        await store.put('outbox', up);
        return refreshPending();
      }
    } else if (
      kind === 'reminder.ack' ||
      kind === 'reminder.snooze' ||
      kind === 'reminder.arrive'
    ) {
      const prev = find((e) => e.kind === kind && e.payload.id === payload.id);
      if (prev) {
        prev.payload = payload;
        await store.put('outbox', prev);
        return refreshPending();
      }
    } else if (kind === 'reminder.delete') {
      // Drop every queued op for this reminder; only send a delete if it was a
      // real (already-synced) reminder.
      const wasLocalOnly = Boolean(
        find((e) => e.kind === 'reminder.create' && e.payload.tmpId === payload.id)
      );
      for (const d of pend) {
        if (
          d.kind &&
          d.kind.startsWith('reminder.') &&
          (d.payload.id === payload.id || d.payload.tmpId === payload.id)
        ) {
          await store.del('outbox', d.seq);
        }
      }
      if (wasLocalOnly) return refreshPending();
    }

    await store.put('outbox', {
      kind,
      payload,
      refs,
      createdAt: new Date().toISOString(),
      tries: 0,
      lastError: null,
      status: 'pending',
    });
    return refreshPending();
  }

  let flushScheduled = false;
  async function flushOutbox() {
    if (syncing || !navigator.onLine || !store || !currentUser) return;
    syncing = true;
    net.render();
    let drainedAny = false;
    try {
      for (;;) {
        const next = (await store.getAll('outbox'))
          .filter((e) => e.status !== 'failed')
          .sort((a, b) => a.seq - b.seq)[0];
        if (!next) break;
        try {
          await sendEntry(next);
          await store.del('outbox', next.seq);
          drainedAny = true;
        } catch (err) {
          const st = err && err.httpStatus;
          next.tries = (next.tries || 0) + 1;
          next.lastError = (err && err.message) || 'sync failed';
          if (next.kind === 'nav' || next.kind === 'reminder.arrive') {
            await store.del('outbox', next.seq); // best-effort signal — don't surface
            continue;
          }
          if (
            (next.kind === 'link' ||
              next.kind === 'unlink' ||
              next.kind === 'reminder.delete') &&
            (st === 404 || st === 409)
          ) {
            await store.del('outbox', next.seq); // converges / already gone — done
            continue;
          }
          if (st && st >= 400 && st < 500 && st !== 408 && st !== 429) {
            next.status = 'failed';
            await store.put('outbox', next);
            continue; // keep draining the rest
          }
          await store.put('outbox', next); // network / 5xx — stop, retry later
          break;
        }
      }
    } finally {
      syncing = false;
      await refreshPending();
      await reconcileDirty();
    }
    if (drainedAny && navigator.onLine) await resyncFromServer();
  }

  // A note's `_dirty` flag must exactly track "has a pending outbox entry". The
  // per-write helpers set it; this clears it once the queue no longer holds
  // anything for that note (putNote can't do it alone — the entry is still in
  // the store when its own response is being cached).
  async function reconcileDirty() {
    if (!store) return;
    try {
      for (const n of await store.getAll('notes')) {
        const want = pendingRefs.has(n.id);
        if (Boolean(n._dirty) !== want) {
          n._dirty = want;
          await store.put('notes', n);
        }
      }
    } catch {
      /* ignore */
    }
  }

  function scheduleFlush() {
    if (flushScheduled) return;
    flushScheduled = true;
    setTimeout(() => {
      flushScheduled = false;
      flushOutbox();
    }, 400);
  }

  async function sendEntry(e) {
    const p = e.payload;

    if (e.kind === 'note.create') {
      const body = { title: p.title, content: await encryptOutgoing(p.content || '') };
      const linkTo = p.linkTo != null ? idResolve(p.linkTo) : null;
      if (linkTo != null && !isTmp(linkTo)) body.linkTo = linkTo;
      if (p.lat != null && p.lon != null) {
        const geo = await encryptGeoOutgoing(p.lat, p.lon);
        if (geo) body.geo = geo;
        else {
          body.lat = p.lat;
          body.lon = p.lon;
        }
      }
      const note = await postJson('/api/notes', body);
      note.content = await decryptIncoming(note.content);
      await decryptNoteGeo(note);
      await remapId(p.tmpId, note.id);
      await cache.putNote(note);
      return;
    }

    if (e.kind === 'note.update') {
      const id = idResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'note not synced yet');
      const note = await putJson(`/api/notes/${id}`, {
        title: p.title,
        // p.encrypted: the note's lock as it stood when the edit was queued
        // (queueUpdateNote stamps it) — the flag can't be changed offline,
        // and noteLocked covers the account-wide case regardless.
        content: await encryptOutgoing(p.content, noteLocked(id, p)),
        baseUpdatedAt: p.baseUpdatedAt || null,
        clientUpdatedAt: p.clientUpdatedAt || null,
      });
      note.content = await decryptIncoming(note.content);
      if (note && note.conflict) await handleConflict(note, p);
      if (note) delete note.conflict;
      await cache.putNote(note);
      return;
    }

    if (e.kind === 'note.status') {
      const id = idResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'note not synced yet');
      const cascade = (p.cascade || []).map(idResolve).filter((c) => !isTmp(c));
      await cache.putNote(
        await putJson(`/api/notes/${id}/status`, cascade.length ? { status: p.status, cascade } : { status: p.status })
      );
      return;
    }

    if (e.kind === 'note.theme') {
      const id = idResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'note not synced yet');
      await cache.putNote(await putJson(`/api/notes/${id}/theme`, { theme: p.theme, children: p.children }));
      return;
    }

    if (e.kind === 'note.mail') {
      const id = idResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'note not synced yet');
      try {
        await cache.putNote(await reqJson(`/api/notes/${id}/mail`, 'DELETE'));
      } catch (err) {
        if (err.httpStatus !== 409) throw err; // 409 = already gone: done
      }
      return;
    }

    if (e.kind === 'note.pin' || e.kind === 'note.unpin') {
      const id = idResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'note not synced yet');
      const note = await reqJson(`/api/notes/${id}/pin`, e.kind === 'note.pin' ? 'PUT' : 'DELETE');
      await cache.putNote(note);
      return;
    }

    if (e.kind === 'link' || e.kind === 'unlink') {
      const a = idResolve(p.a);
      const b = idResolve(p.b);
      if (anyTmp(a, b)) throw httpErr(0, 'note not synced yet');
      const rf = p.rehomeFrom != null ? idResolve(p.rehomeFrom) : undefined;
      const rehoming = e.kind === 'link' && rf != null && !isTmp(rf) && rf !== b;
      await reqJson(
        '/api/links',
        e.kind === 'link' ? 'POST' : 'DELETE',
        rehoming ? { a, b, rehomeFrom: rf } : { a, b }
      );
      await mirrorLink(a, b, { removed: e.kind === 'unlink' });
      if (rehoming) await mirrorLink(rf, b, { removed: true });
      return;
    }

    if (e.kind === 'attachment.create') {
      const parentId = p.parentId != null ? idResolve(p.parentId) : null;
      if (isTmp(parentId)) throw httpErr(0, 'parent not synced yet');
      const fd = new FormData();
      for (const [k, v] of Object.entries(p.fields || {})) fd.set(k, v);
      if (p.blobKey) {
        const rec = await store.get('blobs', p.blobKey);
        if (!rec || !rec.blob) throw httpErr(0, 'upload data lost');
        fd.set('file', rec.blob, rec.name || 'upload');
      }
      const url = parentId != null ? `/api/notes/${parentId}/attachments` : '/api/notes/attachments';
      let res;
      try {
        res = await fetch(url, { method: 'POST', body: fd });
      } catch {
        throw httpErr(0, 'offline');
      }
      if (!res.ok) throw httpErr(res.status, `HTTP ${res.status}`);
      const note = await res.json().catch(() => null);
      if (p.tmpId && note && note.id != null) {
        await decryptNoteGeo(note);
        await remapId(p.tmpId, note.id);
        await cache.putNote(note);
      }
      if (p.blobKey) await store.del('blobs', p.blobKey).catch(() => {});
      return;
    }

    if (e.kind === 'note.attachment') {
      const id = idResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'note not synced yet');
      const fd = new FormData();
      for (const [k, v] of Object.entries(p.fields || {})) fd.set(k, v);
      if (p.blobKey) {
        const rec = await store.get('blobs', p.blobKey);
        if (!rec || !rec.blob) throw httpErr(0, 'upload data lost');
        fd.set('file', rec.blob, rec.name || 'upload');
      }
      let res;
      try {
        res = await fetch(`/api/notes/${id}/attachment`, { method: 'PUT', body: fd });
      } catch {
        throw httpErr(0, 'offline');
      }
      if (!res.ok) throw httpErr(res.status, `HTTP ${res.status}`);
      const note = await res.json().catch(() => null);
      if (note && note.id != null) await cache.putNote(note);
      if (p.blobKey) await store.del('blobs', p.blobKey).catch(() => {});
      return;
    }

    if (e.kind === 'nav') {
      const to = idResolve(p.to);
      if (isTmp(to)) return; // target never synced — drop
      const from = p.from != null ? idResolve(p.from) : null;
      await postJson('/api/nav', { from: isTmp(from) ? null : from, to, via: p.via });
      return;
    }

    if (e.kind === 'reminder.create') {
      const noteId = idResolve(p.noteId);
      if (isTmp(noteId)) throw httpErr(0, 'note not synced yet');
      const row = await postJson('/api/alarms', await encryptReminderBody({ ...p.body, noteId }));
      await decryptReminderRow(row);
      await remapReminderId(p.tmpId, row.id);
      await mirrorUpsertAlarm(row);
      return;
    }
    if (e.kind === 'reminder.update') {
      const id = ridResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'reminder not synced yet');
      const row = await putJson(`/api/alarms/${id}`, await encryptReminderBody(p.body));
      await decryptReminderRow(row);
      await mirrorUpsertAlarm(row);
      return;
    }
    if (e.kind === 'reminder.delete') {
      const id = ridResolve(p.id);
      if (isTmp(id)) return; // never reached the server
      await reqJson(`/api/alarms/${id}`, 'DELETE');
      return;
    }
    if (e.kind === 'reminder.ack') {
      const id = ridResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'reminder not synced yet');
      await postJson(`/api/alarms/${id}/ack`, { at: p.at, nextAt: p.nextAt || null, outcome: p.outcome || 'done' });
      return;
    }
    if (e.kind === 'reminder.rate') {
      const id = ridResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'reminder not synced yet');
      try {
        await postJson(`/api/alarms/${id}/rate`, { at: p.at, rating: p.rating });
      } catch (err) {
        // Its ack was coalesced away by a later offline one — nothing to rate.
        if (err.httpStatus !== 404) throw err;
      }
      return;
    }
    if (e.kind === 'reminder.snooze') {
      const id = ridResolve(p.id);
      if (isTmp(id)) throw httpErr(0, 'reminder not synced yet');
      await postJson(`/api/alarms/${id}/snooze`, { until: p.until, at: p.at });
      return;
    }
    if (e.kind === 'reminder.arrive') {
      const id = ridResolve(p.id);
      if (isTmp(id)) return;
      await postJson(`/api/alarms/${id}/arrive`, {});
      return;
    }
  }

  // Rewrite a freshly-synced note's tmp id to its real server id everywhere it
  // could still be referenced: the IndexedDB mirror, the rest of the outbox, and
  // the in-memory view state.
  async function remapId(tmp, real) {
    if (tmp == null || tmp === real) return;
    idmapMem.set(tmp, real);
    if (store) {
      await store.setMeta('idmap', Object.fromEntries(idmapMem)).catch(() => {});
      await store.del('notes', tmp).catch(() => {});
      for (const l of await store.getAll('links')) {
        if (l.a === tmp || l.b === tmp) {
          await store.del('links', l.key);
          const a = l.a === tmp ? real : l.a;
          const b = l.b === tmp ? real : l.b;
          await store.put('links', { ...l, key: linkKey(a, b), a, b });
        }
      }
      for (const entry of await store.getAll('outbox')) {
        let touched = false;
        for (const f of ['id', 'a', 'b', 'to', 'from', 'linkTo', 'parentId', 'rehomeFrom', 'noteId']) {
          if (entry.payload && entry.payload[f] === tmp) {
            entry.payload[f] = real;
            touched = true;
          }
        }
        if (Array.isArray(entry.refs)) {
          const i = entry.refs.indexOf(tmp);
          if (i >= 0) {
            entry.refs[i] = real;
            touched = true;
          }
        }
        if (touched) await store.put('outbox', entry);
      }
      // Rewrite the tmp id inside any cached neighbour blob it was patched into.
      for (const row of await store.getAll('neighbors')) {
        const d = row.data || {};
        let touched = false;
        const fix = (n) => {
          if (n && n.id === tmp) {
            n.id = real;
            touched = true;
          }
          return n;
        };
        (d.neighbors || []).forEach(fix);
        (d.links || []).forEach(fix);
        fix(d.parent);
        if (touched) await store.put('neighbors', row);
      }
    }

    for (const n of allNotesCache) {
      if (n.id === tmp) n.id = real;
      if (n.created_from_note_id === tmp) n.created_from_note_id = real;
    }
    if (currentId === tmp) currentId = real;
    if (currentNote && currentNote.id === tmp) currentNote.id = real;
    for (const t of tabs) if (t.note_id === tmp) t.note_id = real;
    for (const nb of neighbors) if (nb && nb.id === tmp) nb.id = real;
    if (parentNeighbor && parentNeighbor.id === tmp) parentNeighbor.id = real;
    for (const l of allLinks) if (l && l.id === tmp) l.id = real;
    if (location.hash === `#${tmp}`) history.replaceState(null, '', `#${real}`);
  }

  // Keep the local link mirror in step with a link change the server accepted
  // (from the outbox or straight through online), so offline rendering later is
  // correct without waiting for the next full syncLinks().
  async function mirrorLink(a, b, { removed = false } = {}) {
    if (!store) return;
    const key = linkKey(a, b);
    if (removed) {
      await store.del('links', key).catch(() => {});
      return;
    }
    const prev = await store.get('links', key);
    await store.put('links', {
      key,
      a,
      b,
      created_at: (prev && prev.created_at) || new Date().toISOString(),
    });
  }

  // The server won a field the user had edited offline: keep the user's version
  // as a new linked "conflicted copy" note rather than dropping it.
  async function handleConflict(serverNote, payload) {
    if (payload.content === undefined || serverNote.content === payload.content) {
      toast(`"${serverNote.title}" also changed on another device.`);
      return;
    }
    await queueCreateNote({
      title: `${serverNote.title} (conflicted copy)`,
      content: payload.content,
      linkTo: serverNote.id,
    });
    toast(`"${serverNote.title}" changed elsewhere — your version was kept as a conflicted copy.`);
  }

  // --- Optimistic local writers, shared by the offline api.* paths ---

  function patchListCache(id, fields) {
    const i = allNotesCache.findIndex((n) => n.id === id);
    if (i >= 0) allNotesCache[i] = { ...allNotesCache[i], ...fields };
  }

  async function putLocalLink(a, b, ts, deleted) {
    if (!store) return;
    const key = linkKey(a, b);
    if (deleted) {
      await store.del('links', key).catch(() => {});
      return;
    }
    await store.put('links', { key, a, b, created_at: ts || new Date().toISOString(), _dirty: true });
  }

  async function queueCreateNote(body) {
    const tmpId = `tmp:${genId()}`;
    const ts = new Date().toISOString();
    const note = {
      id: tmpId,
      title: (body.title || '').trim(),
      content: body.content || '',
      type: 'text',
      status: 'active',
      pinned: 0,
      created_at: ts,
      updated_at: ts,
      created_from_note_id: body.linkTo != null ? body.linkTo : null,
      lat: body.lat != null ? body.lat : null,
      lon: body.lon != null ? body.lon : null,
      _dirty: true,
      _localUpdatedAt: ts,
    };
    if (store) await store.put('notes', note);
    allNotesCache.push({
      id: tmpId,
      title: note.title,
      updated_at: ts,
      pinned: 0,
      type: 'text',
      status: 'active',
      lat: note.lat,
      lon: note.lon,
    });
    if (body.linkTo != null) await putLocalLink(body.linkTo, tmpId, ts);
    await enqueue(
      'note.create',
      {
        tmpId,
        title: note.title,
        content: note.content,
        linkTo: body.linkTo != null ? body.linkTo : null,
        lat: note.lat,
        lon: note.lon,
      },
      [tmpId, body.linkTo].filter((v) => v != null)
    );
    scheduleFlush();
    return note;
  }

  async function queueUpdateNote(id, data, prev) {
    const ts = new Date().toISOString();
    const note = {
      ...prev,
      id,
      title: data.title !== undefined ? data.title.trim() : prev.title,
      content: data.content !== undefined ? data.content : prev.content,
      updated_at: ts,
      _dirty: true,
      _localUpdatedAt: ts,
    };
    if (store) await store.put('notes', note);
    patchListCache(id, { title: note.title, updated_at: ts });
    await enqueue(
      'note.update',
      {
        id,
        title: data.title,
        content: data.content,
        // Whether this note is 🔒 locked, as of when the edit was made — so
        // the outbox still encrypts it correctly hours later, even if
        // allNotesCache has been rebuilt since (see sendEntry's note.update).
        encrypted: prev && prev.encrypted ? 1 : 0,
        baseUpdatedAt: prev._serverUpdatedAt || prev.updated_at || null,
        clientUpdatedAt: ts,
      },
      [id]
    );
    scheduleFlush();
    return note;
  }

  // An attachment FormData split for the outbox: the plain fields, and the
  // file (if any) parked in the `blobs` store under `blobKey`.
  async function parkAttachmentForm(formData) {
    const fields = {};
    let blob = null;
    let blobName = 'upload';
    for (const [k, v] of formData.entries()) {
      if (v instanceof Blob) {
        blob = v;
        blobName = (v && v.name) || 'upload';
      } else {
        fields[k] = v;
      }
    }
    let blobKey = null;
    if (blob && store) {
      blobKey = `blob:${genId()}`;
      await store.put('blobs', { key: blobKey, blob, name: blobName });
    }
    return { fields, blobKey, blobName };
  }

  // What attachment_path reads as locally until the queued upload lands.
  function pendingAttachmentPath(type, fields, blobKey) {
    if (type === 'contact') {
      return JSON.stringify({
        name: fields.contactName || '',
        phone: fields.contactPhone || '',
        email: fields.contactEmail || '',
      });
    }
    if (type === 'app') return fields.appUri || '';
    return blobKey ? `blob-pending:${blobKey}` : null;
  }

  async function queueAttachment(parentId, formData) {
    const { fields, blobKey, blobName } = await parkAttachmentForm(formData);
    const type = fields.type || 'text';
    const ts = new Date().toISOString();
    const tmpId = `tmp:${genId()}`;
    const title =
      (fields.title && fields.title.trim()) ||
      (type === 'image'
        ? 'Photo'
        : type === 'audio'
          ? 'Recording'
          : type === 'file'
            ? blobName || 'File'
            : fields.contactName || fields.appLabel || fields.appUri || 'Attachment');
    const note = {
      id: tmpId,
      title,
      content: fields.content || '',
      type,
      status: 'active',
      pinned: 0,
      created_at: ts,
      updated_at: ts,
      created_from_note_id: parentId,
      // Offline + encryption active: api.createAttachment already swapped
      // lat/lon for an encrypted `geo` field in formData (this device has the
      // key regardless of connectivity), so there's nothing plain left to
      // read here — the optimistic local copy just has no pin until this
      // syncs and the server's decrypted response overwrites it.
      lat: fields.lat != null ? Number(fields.lat) : null,
      lon: fields.lon != null ? Number(fields.lon) : null,
      attachment_path: pendingAttachmentPath(type, fields, blobKey),
      _dirty: true,
    };
    if (store) await store.put('notes', note);
    allNotesCache.push({
      id: tmpId,
      title,
      updated_at: ts,
      pinned: 0,
      type,
      status: 'active',
      lat: note.lat,
      lon: note.lon,
    });
    if (parentId != null) await putLocalLink(parentId, tmpId, ts);
    await enqueue(
      'attachment.create',
      { parentId, tmpId, fields, blobKey },
      [tmpId, parentId].filter((v) => v != null)
    );
    scheduleFlush();
    return note;
  }

  // Offline (or a note not synced yet): set an existing note's own
  // attachment optimistically and queue the PUT — see api.setNoteAttachment.
  async function queueSetAttachment(id, formData) {
    const { fields, blobKey } = await parkAttachmentForm(formData);
    const type = fields.type || 'text';
    const prev = await localNoteFor(id);
    const note = {
      ...prev,
      id,
      ...(fields.title ? { title: fields.title } : {}),
      type,
      attachment_path: pendingAttachmentPath(type, fields, blobKey),
      updated_at: new Date().toISOString(),
      _dirty: true,
    };
    if (store) await store.put('notes', note);
    patchListCache(id, { type, ...(fields.title ? { title: fields.title } : {}) });
    await enqueue('note.attachment', { id, fields, blobKey }, [id]);
    scheduleFlush();
    return note;
  }

  // --- Reminders (phase 3) --------------------------------------------------
  // The client already treats reminders as one flat array; mirror it whole in
  // meta['alarms'] rather than adding an object store.

  const ridmapMem = new Map(); // rtmp: -> real reminder id
  async function loadRidmap() {
    if (!store) return;
    const m = await store.meta('ridmap', {});
    for (const [k, v] of Object.entries(m || {})) ridmapMem.set(k, v);
  }
  const ridResolve = (id) => (ridmapMem.has(id) ? ridmapMem.get(id) : id);

  async function alarmMirrorArr() {
    return store ? await store.meta('alarms', []) : [];
  }
  async function mirrorUpsertAlarm(row) {
    if (!store || !row || row.id == null) return;
    const arr = await alarmMirrorArr();
    const i = arr.findIndex((a) => a.id === row.id);
    if (i >= 0) arr[i] = row;
    else arr.push(row);
    await store.setMeta('alarms', arr);
  }
  async function mirrorRemoveAlarm(id) {
    if (!store) return;
    await store.setMeta('alarms', (await alarmMirrorArr()).filter((a) => a.id !== id));
  }
  async function mirrorPatchAlarm(id, patch) {
    if (!store) return;
    const arr = await alarmMirrorArr();
    const i = arr.findIndex((a) => a.id === id);
    if (i >= 0) {
      arr[i] = { ...arr[i], ...patch };
      await store.setMeta('alarms', arr);
    }
  }

  // An update body -> the alarm-shaped fields it changes (matches the server's
  // serialize()). Both PUT branches reset ack/next/snooze, so mirror that.
  function alarmUpdateToPatch(b) {
    if (b && b.kind === 'location') {
      return {
        kind: 'location', time: '', days: [], date: null,
        lat: b.lat, lon: b.lon, radiusM: b.radiusM || 250,
        windowStart: null, windowEnd: null,
        tz: b.tz || null, nextAt: null, snoozeUntil: null,
      };
    }
    if (b && b.kind === 'anytime') {
      return {
        kind: 'anytime', time: '', days: b.days || [], date: b.date || null,
        lat: null, lon: null, radiusM: null,
        windowStart: b.windowStart, windowEnd: b.windowEnd, track: b.track || 0,
        tz: b.tz || null,
        ackAt: b.ackAt || new Date().toISOString(),
        nextAt: b.nextAt || null, snoozeUntil: null,
      };
    }
    return {
      kind: 'time', time: b.time, days: b.days || [], date: b.date || null,
      lat: null, lon: null, radiusM: null, windowStart: null, windowEnd: null,
      tz: b.tz || null,
      ackAt: b.ackAt || new Date().toISOString(),
      nextAt: b.nextAt || null, snoozeUntil: null,
    };
  }

  function synthAlarm(p) {
    const b = p.body || {};
    const note = allNotesCache.find((n) => n.id === p.noteId);
    const loc = b.kind === 'location';
    const nudge = b.kind === 'anytime';
    return {
      id: p.tmpId,
      noteId: p.noteId,
      title: (note && note.title) || 'Reminder',
      kind: loc ? 'location' : nudge ? 'anytime' : 'time',
      time: loc || nudge ? '' : b.time,
      days: loc ? [] : b.days || [],
      date: loc ? null : b.date || null,
      lat: loc ? b.lat : null,
      lon: loc ? b.lon : null,
      radiusM: loc ? b.radiusM || 250 : null,
      windowStart: nudge ? b.windowStart : null,
      windowEnd: nudge ? b.windowEnd : null,
      track: nudge ? b.track || 0 : 0,
      tz: b.tz || null,
      ackAt: b.ackAt || new Date().toISOString(),
      nextAt: b.nextAt || null,
      snoozeUntil: null,
    };
  }

  function mergeAlarmOp(a, kind, p) {
    if (kind === 'reminder.update') return { ...a, ...alarmUpdateToPatch(p.body) };
    if (kind === 'reminder.ack') {
      return { ...a, ackAt: p.at, nextAt: p.nextAt || null, snoozeUntil: null };
    }
    if (kind === 'reminder.snooze') return { ...a, snoozeUntil: p.until, ackAt: p.at || a.ackAt };
    if (kind === 'reminder.arrive') return { ...a, nextAt: p.at || new Date().toISOString() };
    return a;
  }

  // Overlay any queued reminder ops onto a row array so what the UI shows always
  // matches what the user did offline, even if a stale server list slips in.
  async function applyLocalAlarmOps(rows) {
    if (!store) return rows;
    let out = Array.isArray(rows) ? rows.slice() : [];
    let q = [];
    try {
      q = (await store.getAll('outbox')).filter((e) => e.kind && e.kind.startsWith('reminder.'));
    } catch {
      return out;
    }
    for (const e of q.sort((x, y) => x.seq - y.seq)) {
      const p = e.payload;
      if (e.kind === 'reminder.create') {
        if (!out.some((a) => a.id === p.tmpId)) out.push(synthAlarm(p));
      } else if (e.kind === 'reminder.delete') {
        out = out.filter((a) => a.id !== p.id);
      } else {
        const i = out.findIndex((a) => a.id === p.id);
        if (i >= 0) out[i] = mergeAlarmOp(out[i], e.kind, p);
      }
    }
    return out;
  }

  async function remapReminderId(tmp, real) {
    if (tmp == null || tmp === real) return;
    ridmapMem.set(tmp, real);
    if (store) {
      await store.setMeta('ridmap', Object.fromEntries(ridmapMem)).catch(() => {});
      const arr = await alarmMirrorArr();
      let changed = false;
      for (const a of arr) if (a.id === tmp) { a.id = real; changed = true; }
      if (changed) await store.setMeta('alarms', arr);
      for (const entry of await store.getAll('outbox')) {
        if (!entry.kind || !entry.kind.startsWith('reminder.')) continue;
        let touched = false;
        for (const f of ['id', 'tmpId']) {
          if (entry.payload && entry.payload[f] === tmp) {
            entry.payload[f] = real;
            touched = true;
          }
        }
        if (Array.isArray(entry.refs)) {
          const i = entry.refs.indexOf(tmp);
          if (i >= 0) {
            entry.refs[i] = real;
            touched = true;
          }
        }
        if (touched) await store.put('outbox', entry);
      }
    }
    for (const a of alarms) if (a && a.id === tmp) a.id = real;
  }

  let currentId = null;
  let currentNote = null;
  let neighbors = [];
  let parentNeighbor = null;
  let allLinks = [];
  let linkCount = 0;
  const LINK_LIST_THRESHOLD = 8;
  let allNotesCache = [];
  // Shared note spaces (server/shares.js): null = browsing the personal
  // graph (unchanged behaviour everywhere below). Set by switchSpace() —
  // the *only* place that reassigns it. { id, title, role: 'owner'|'editor' }
  // while browsing a shared space instead. v1 is online-only while a space
  // is active: no IndexedDB mirroring/outbox for shared-space browsing (see
  // switchSpace's doc comment) — avoids a store.js schema bump and avoids
  // combining multi-writer LWW with offline replay, a materially harder
  // problem than either alone.
  let currentSpace = null;
  let saveTimer = null;
  // The open note editor's "append to the text" hook — see ocrAttachmentImage.
  let editorAppend = null;
  let currentUser = null;
  let widgetToken = null;
  // Calendar subscription feed (GET /calendar.ics?token=, server/routes/
  // calendar.js) — token + when a calendar app last polled it, from
  // GET /api/session. See calendarFeedLive().
  let calendarToken = null;
  let calendarFetchedAt = null;
  // Contact phone numbers are stored in E.164 (public/phone.js). phoneCountry
  // mirrors GET /api/session's field: the account's default country code for a
  // number typed without one, or null = never picked, in which case this device
  // guesses from its locale (and the server falls back to +46).
  const Phone = window.NicoPhone;
  let phoneCountry = null;
  const contactDial = () => Phone.dialCode(phoneCountry || Phone.detectDial() || Phone.DEFAULT_DIAL);
  // Rewrite a phone <input> in place, so what gets saved is what's on screen.
  function attachPhoneNormalize(input) {
    input.addEventListener('blur', () => {
      const next = Phone.normalize(input.value, contactDial());
      if (next !== input.value) input.value = next;
    });
  }
  // Zero-knowledge note-content encryption (docs/plan/08-offline-privacy.md
  // §3.3/§3.4) — see the "Encryption" block below (near the api object) for
  // the actual encrypt/decrypt seam. encPrefs mirrors GET /api/session's
  // `encryption` field: { salt, iterations, enabled }, enabled meaning
  // "notes.content is ciphertext for this account, account-wide, forever
  // after". encKey is the derived AES-GCM CryptoKey for *this device*,
  // loaded from IndexedDB at boot if this device has already unlocked —
  // never sent anywhere, never derived from anything the server holds.
  let encPrefs = null;
  let encKey = null;

  const TYPE_ICON = { image: '🖼️', audio: '🎤', file: '📎', contact: '👤', app: '🔗' };

  // --- Markdown rendering (vendored marked + DOMPurify, no build step) ---
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  // Set while a note's own markdown is being rendered, so [[Title]] never
  // resolves a note to itself (common when several notes share a title).
  let mdRenderContextId = null;

  // Resolve a [[wikilink]] target ("Some Title" or "#123") to a cached note.
  function wikiResolve(target) {
    if (!target) return null;
    const hashId = /^#(\d+)$/.exec(target.trim());
    if (hashId) return allNotesCache.find((n) => n.id === Number(hashId[1])) || null;
    const t = target.trim().toLowerCase();
    return (
      allNotesCache.find(
        (n) => n.id !== mdRenderContextId && (n.title || '').trim().toLowerCase() === t
      ) || null
    );
  }

  const md = (() => {
    const ready =
      typeof window.marked !== 'undefined' && typeof window.DOMPurify !== 'undefined';
    if (ready) {
      window.marked.use({
        gfm: true,
        breaks: true,
        renderer: {
          // ```receipt / ```invoice (🔎 Read text) → a table; anything else,
          // or JSON that no longer parses, stays a plain code block.
          code(code, lang) {
            const kind = (lang || '').trim().split(/\s+/)[0];
            return (kind === 'receipt' || kind === 'invoice') && renderDocFence(kind, code);
          },
        },
        extensions: [
          {
            name: 'wikilink',
            level: 'inline',
            start(src) {
              const i = src.indexOf('[[');
              return i < 0 ? undefined : i;
            },
            tokenizer(src) {
              const m = /^\[\[([^\][\n]+?)\]\]/.exec(src);
              if (m) return { type: 'wikilink', raw: m[0], target: m[1].trim() };
              return undefined;
            },
            renderer(token) {
              const hit = wikiResolve(token.target);
              if (hit) {
                return `<a class="wikilink" data-note-id="${hit.id}" href="#${hit.id}">${escapeHtml(
                  hit.title || token.target
                )}</a>`;
              }
              return `<a class="wikilink missing" data-wiki="${escapeHtml(
                token.target
              )}" href="#">${escapeHtml(token.target)}</a>`;
            },
          },
        ],
      });
      window.DOMPurify.addHook('afterSanitizeAttributes', (node) => {
        if (node.tagName === 'A' && /^https?:/i.test(node.getAttribute('href') || '')) {
          node.setAttribute('target', '_blank');
          node.setAttribute('rel', 'noopener noreferrer');
        }
      });
    }
    return { ready };
  })();

  // A ```receipt / ```invoice fence as a card + table. Every value carries
  // data-field="<json key>" (item cells inside data-item="<index>") and the
  // card keeps the fence's own JSON in data-json, so the 📋 button and any
  // tool reading the page get the exact fields back. Returns false if the
  // JSON doesn't parse (marked then falls back to a code block).
  function renderDocFence(kind, src) {
    let d;
    try {
      d = JSON.parse(src);
    } catch {
      return false;
    }
    if (!d || typeof d !== 'object' || Array.isArray(d)) return false;
    const esc = (v) => escapeHtml(v == null ? '' : String(v));
    const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
    const money = (v, cur) =>
      isNum(v)
        ? new Intl.NumberFormat(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) +
          (cur ? ` ${cur}` : '')
        : esc(v);
    const cur = typeof d.currency === 'string' ? d.currency : '';
    const f = (key, html = esc(d[key])) => `<span data-field="${key}">${html}</span>`;
    const has = (key) => d[key] != null && d[key] !== '';

    const head = (icon, label, nameKey, sumKey) =>
      `<div class="doc-head"><span class="doc-kind">${icon} ${label}</span>` +
      (has(nameKey) ? `<span class="doc-name">${f(nameKey)}</span>` : '') +
      (has(sumKey) ? `<span class="doc-sum">${f(sumKey, money(d[sumKey], cur))}</span>` : '') +
      `<button type="button" class="doc-copy" title="Copy the ${label.toLowerCase()} data">📋</button></div>`;

    const items = Array.isArray(d.items) ? d.items.filter((x) => x && typeof x === 'object') : [];
    const showQty = items.some((x) => x.qty != null || x.unit);
    const showPrice = items.some((x) => x.unit_price != null);
    const cols = 2 + (showQty ? 1 : 0) + (showPrice ? 1 : 0);
    const totals = [];
    if (has('net')) totals.push(['Net', 'net', d.net]);
    for (const [i, v] of (Array.isArray(d.vat) ? d.vat : []).entries()) {
      if (v && v.amount != null) {
        totals.push([`VAT${v.rate != null ? ` ${esc(v.rate)} %` : ''}`, `vat.${i}.amount`, v.amount]);
      }
    }
    if (has('total')) totals.push(['Total', 'total', d.total, 'doc-total']);
    if (has('to_pay')) totals.push(['To pay', 'to_pay', d.to_pay, 'doc-total']);
    const table =
      items.length || totals.length
        ? '<div class="doc-table-wrap"><table class="doc-table">' +
          (items.length
            ? '<thead><tr><th>Item</th>' +
              (showQty ? '<th class="num">Qty</th>' : '') +
              (showPrice ? '<th class="num">Price</th>' : '') +
              '<th class="num">Amount</th></tr></thead><tbody>' +
              items
                .map(
                  (x, i) =>
                    `<tr data-item="${i}"><td data-field="name">${esc(x.name)}</td>` +
                    (showQty
                      ? `<td class="num" data-field="qty">${esc(x.qty)}${x.unit ? ` ${esc(x.unit)}` : ''}</td>`
                      : '') +
                    (showPrice ? `<td class="num" data-field="unit_price">${money(x.unit_price)}</td>` : '') +
                    `<td class="num" data-field="amount">${money(x.amount)}</td></tr>`
                )
                .join('') +
              '</tbody>'
            : '') +
          (totals.length
            ? '<tfoot>' +
              totals
                .map(
                  ([label, key, v, cls]) =>
                    `<tr${cls ? ` class="${cls}"` : ''}><td colspan="${cols - 1}">${label}</td>` +
                    `<td class="num" data-field="${key}">${money(v, cur)}</td></tr>`
                )
                .join('') +
              '</tfoot>'
            : '') +
          '</table></div>'
        : '';

    let body;
    if (kind === 'receipt') {
      const meta = [
        [has('date') && f('date'), has('time') && f('time')].filter(Boolean).join(' '),
        has('payment') ? f('payment') : '',
        has('receipt_no') ? `No ${f('receipt_no')}` : '',
        has('org_nr') ? `Org.nr ${f('org_nr')}` : '',
        has('address') ? f('address') : '',
      ].filter(Boolean);
      body =
        head('🧾', 'Receipt', 'merchant', 'total') +
        (meta.length ? `<div class="doc-meta">${meta.join(' · ')}</div>` : '') +
        table;
    } else {
      const rows = [
        ['Invoice no', 'invoice_no'], ['Invoice date', 'invoice_date'], ['Due date', 'due_date'],
        ['OCR', 'ocr_ref'], ['Bankgiro', 'bankgiro'], ['Plusgiro', 'plusgiro'], ['IBAN', 'iban'], ['BIC', 'bic'],
        ['Customer no', 'customer_no'], ['Reference', 'reference'], ['Buyer', 'buyer'],
        ['Buyer address', 'buyer_address'], ['Seller address', 'seller_address'],
        ['Org.nr', 'seller_org_nr'], ['VAT no', 'seller_vat_nr'],
      ].filter(([, k]) => has(k));
      body =
        head('📑', 'Invoice', 'seller', has('to_pay') ? 'to_pay' : 'total') +
        (rows.length
          ? '<dl class="doc-fields">' +
            rows
              .map(([label, k]) => `<div${k === 'due_date' ? ' class="doc-due"' : ''}><dt>${label}</dt><dd>${f(k)}</dd></div>`)
              .join('') +
            '</dl>'
          : '') +
        table;
    }
    return `<div class="doc-card doc-${kind}" data-doc="${kind}" data-json="${esc(src.trim())}">${body}</div>`;
  }

  function mdToHtml(text) {
    if (!md.ready) return null;
    return window.DOMPurify.sanitize(window.marked.parse(text || ''), { ADD_ATTR: ['target'] });
  }

  // Which note's content is being rendered — passed by renderMarkdownInto so
  // wikiResolve can exclude it. Cleared immediately after the sync parse.
  function mdToHtmlFor(text, selfId) {
    mdRenderContextId = selfId == null ? null : selfId;
    try {
      return mdToHtml(text);
    } finally {
      mdRenderContextId = null;
    }
  }

  // Flip the Nth GFM task checkbox (0-based, document order) in `src`.
  function toggleTaskInSource(src, n) {
    let i = -1;
    return (src || '')
      .split('\n')
      .map((line) => {
        const m = /^(\s*(?:[-*+]|\d+\.)\s+)\[([ xX])\](.*)$/.exec(line);
        if (!m) return line;
        i += 1;
        if (i !== n) return line;
        return `${m[1]}[${m[2].toLowerCase() === 'x' ? ' ' : 'x'}]${m[3]}`;
      })
      .join('\n');
  }

  // Render markdown into `el`; wire [[wikilinks]] and (optionally) task checkboxes.
  // opts.onToggleTask(idx) — called when a checkbox is toggled (else read-only).
  // opts.onCreateWiki(name) — called when a missing [[link]] is clicked.
  // Text copied from Google Docs / chat exports often arrives with Markdown
  // escaped (`\# Title`, `\*`, `1\.`), which then renders as literal characters.
  // Drop the backslash before those characters; `\\` and fenced/inline code stay.
  function unescapeMarkdown(text) {
    return String(text)
      .split(/(```[\s\S]*?```|`[^`\n]*`)/)
      .map((part, i) => (i % 2 ? part : part.replace(/\\([\\#*\-.\[\]_>!()+~|])/g, (m, c) => (c === '\\' ? m : c))))
      .join('');
  }

  function renderMarkdownInto(el, text, opts = {}) {
    const html = mdToHtmlFor(text, opts.selfId);
    if (html == null) {
      el.textContent = text || '';
      return;
    }
    el.innerHTML = html;
    el.classList.add('markdown-body');

    el.querySelectorAll('a.wikilink').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = Number(a.dataset.noteId);
        if (id) {
          // Close the fullscreen editor first, else navigation happens behind it.
          if (!noteOverlay.classList.contains('hidden')) closeNoteFullscreen();
          jumpTo(id, 'wikilink');
        } else if (opts.onCreateWiki) {
          opts.onCreateWiki(a.dataset.wiki || a.textContent || '');
        }
      });
    });

    el.querySelectorAll('.doc-card .doc-copy').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const card = btn.closest('.doc-card');
        const fence = '```' + card.dataset.doc + '\n' + card.dataset.json + '\n```';
        navigator.clipboard.writeText(fence).then(
          () => toast('Copied.'),
          () => toast("Couldn't copy.")
        );
      });
    });

    el.querySelectorAll('input[type="checkbox"]').forEach((box, idx) => {
      box.disabled = !opts.onToggleTask;
      if (!opts.onToggleTask) return;
      box.addEventListener('click', (e) => e.stopPropagation());
      box.addEventListener('change', () => opts.onToggleTask(idx));
    });
  }

  // Clicking a [[link]] whose target doesn't exist: offer to create it, link it
  // to the note we're on, and jump there. Never duplicates this note or links
  // it to itself; if a note with that title already exists, links to it instead.
  async function createLinkedNote(name) {
    const title = (name || '').trim();
    if (!title || !currentId) return;
    const key = title.toLowerCase();

    if (currentNote && (currentNote.title || '').trim().toLowerCase() === key) {
      toast('That link points to this note.');
      return;
    }

    const existing = allNotesCache.find(
      (n) => (n.title || '').trim().toLowerCase() === key
    );
    if (existing && existing.id !== currentId) {
      await api.link(currentId, existing.id);
      allNotesCache = await api.listNotes();
      await loadNeighbors(currentId);
      await refreshColorData();
      if (!noteOverlay.classList.contains('hidden')) closeNoteFullscreen();
      jumpTo(existing.id, 'wikilink');
      return;
    }

    if (!(await confirmDialog(`Create note "${title}" and link it here?`, { confirmLabel: 'Create' }))) {
      return;
    }
    const created = await api.createNote({ title, linkTo: currentId });
    allNotesCache = await api.listNotes();
    if (!noteOverlay.classList.contains('hidden')) closeNoteFullscreen();
    jumpTo(created.id, 'wikilink-new');
  }

  // Small anchored dropdown for a button with more than one action — currently
  // just the note editor's ➕. Closes on an outside click, Escape, or picking an
  // item; only one instance is ever open.
  let openActionMenuEl = null;
  function closeActionMenu() {
    if (!openActionMenuEl) return;
    openActionMenuEl.remove();
    openActionMenuEl = null;
    document.removeEventListener('mousedown', onActionMenuOutside, true);
    document.removeEventListener('keydown', onActionMenuKey, true);
  }
  function onActionMenuOutside(e) {
    if (openActionMenuEl && !openActionMenuEl.contains(e.target)) closeActionMenu();
  }
  function onActionMenuKey(e) {
    if (e.key === 'Escape') closeActionMenu();
  }
  // An item with `children` (instead of onClick) is a foldable section: tap
  // its header to expand its items inline, collapsing whichever other section
  // was open — keeps a long menu (the grid card's long-press one) short.
  function openActionMenu(anchor, items) {
    closeActionMenu();
    const menu = document.createElement('div');
    menu.className = 'action-menu';
    const place = () => {
      const r = anchor.getBoundingClientRect();
      const s = uiScale();
      menu.style.left = `${Math.max(8, Math.min(r.left / s, window.innerWidth / s - menu.offsetWidth - 8))}px`;
      menu.style.top = `${Math.max(8, Math.min(r.bottom / s + 4, window.innerHeight / s - menu.offsetHeight - 8))}px`;
    };
    const itemButton = ({ label, onClick, active }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'action-menu-item' + (active ? ' active' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        closeActionMenu();
        onClick();
      });
      return btn;
    };
    const sections = [];
    items.forEach((item) => {
      if (!item.children) {
        menu.appendChild(itemButton(item));
        return;
      }
      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'action-menu-item action-menu-section';
      head.textContent = item.label;
      const body = document.createElement('div');
      body.className = 'action-menu-sub hidden';
      item.children.forEach((c) => body.appendChild(itemButton(c)));
      head.addEventListener('click', () => {
        const opening = body.classList.contains('hidden');
        sections.forEach(([h, b]) => {
          b.classList.add('hidden');
          h.classList.remove('open');
        });
        if (opening) {
          body.classList.remove('hidden');
          head.classList.add('open');
        }
        place();
      });
      sections.push([head, body]);
      menu.append(head, body);
    });
    document.body.appendChild(menu);
    place();
    openActionMenuEl = menu;
    // Deferred so the click that opened the menu doesn't immediately close it
    // via the same outside-mousedown listener (capture phase fires before this
    // handler is even attached, but the listener add is itself post-microtask
    // relative to the click that's still bubbling).
    setTimeout(() => document.addEventListener('mousedown', onActionMenuOutside, true), 0);
    document.addEventListener('keydown', onActionMenuKey, true);
  }

  // Inline "[[" autocomplete for a <textarea>: type "[[" then at least one
  // character, then pick a note — or a "Create …" row for a brand-new one — to
  // insert [[Title]] and make the graph link. Safety rules: never auto-commits
  // on a bare Enter (only an arrow-key/hover-highlighted row or a click), never
  // offers the current note, never creates a note that would duplicate the
  // current one's title or an existing note's title (links to it instead), and
  // never links a note to itself.
  function attachWikiAutocomplete(textarea, { getCurrentId, onLinked }) {
    let menu = null;
    let items = [];
    let active = -1; // -1 = nothing highlighted; only arrow keys / hover set it
    let span = null; // { start, end } of the query text between [[ and the caret

    const close = () => {
      if (menu) menu.remove();
      menu = null;
      items = [];
      active = -1;
      span = null;
    };

    function queryAtCaret() {
      const pos = textarea.selectionStart;
      if (pos !== textarea.selectionEnd) return null;
      const before = textarea.value.slice(0, pos);
      const open = before.lastIndexOf('[[');
      if (open === -1) return null;
      const between = before.slice(open + 2);
      // Bail if we're not inside an open, single-line, not-yet-closed [[ .
      if (/[\][\n]/.test(between) || between.length < 1) return null;
      // Bail if the caret sits just before a "]]" — that's an existing link.
      if (/^\s*\]/.test(textarea.value.slice(pos))) return null;
      return { q: between, start: open + 2, end: pos };
    }

    function buildItems(q) {
      const raw = q.trim();
      const ql = raw.toLowerCase();
      const cur = getCurrentId();
      const curTitle = (currentNote && currentNote.title ? currentNote.title : '')
        .trim()
        .toLowerCase();
      const list = allNotesCache
        .filter((n) => n.id !== cur && (n.title || '').toLowerCase().includes(ql))
        .slice(0, 8)
        .map((n) => ({ kind: 'note', id: n.id, title: n.title }));
      // "Create" only for a genuinely new title that isn't this note's own.
      const exists = allNotesCache.some(
        (n) => (n.title || '').trim().toLowerCase() === ql
      );
      if (raw && !exists && ql !== curTitle) {
        list.push({ kind: 'create', title: raw });
      }
      return list;
    }

    function render() {
      if (!menu) {
        menu = document.createElement('div');
        menu.className = 'wiki-menu';
        document.body.appendChild(menu);
      }
      const r = textarea.getBoundingClientRect();
      const s = uiScale();
      menu.style.left = `${r.left / s}px`;
      menu.style.top = `${Math.min(r.bottom / s + 2, window.innerHeight / s - 200)}px`;
      menu.style.width = `${r.width / s}px`;
      menu.innerHTML = '';
      items.forEach((it, i) => {
        const row = document.createElement('div');
        row.className =
          'wiki-item' + (i === active ? ' active' : '') + (it.kind === 'create' ? ' create' : '');
        const name = document.createElement('span');
        const hint = document.createElement('span');
        hint.className = 'wiki-item-id';
        if (it.kind === 'create') {
          name.textContent = `➕ Create “${it.title}”`;
          hint.textContent = 'new';
        } else {
          name.textContent = it.title || 'Untitled';
          hint.textContent = `#${it.id}`;
        }
        row.append(name, hint);
        row.addEventListener('mouseenter', () => {
          active = i;
          menu.querySelectorAll('.wiki-item').forEach((el, j) =>
            el.classList.toggle('active', j === i)
          );
        });
        row.addEventListener('mousedown', (e) => {
          e.preventDefault();
          choose(i);
        });
        menu.appendChild(row);
      });
    }

    async function choose(i) {
      const it = items[i];
      if (!it || !span) return close();
      const cur = getCurrentId();
      let targetId;
      let targetTitle;

      if (it.kind === 'create') {
        const name = it.title.trim();
        const existing = allNotesCache.find(
          (n) => (n.title || '').trim().toLowerCase() === name.toLowerCase()
        );
        if (existing && existing.id === cur) return close(); // that's this note
        if (existing) {
          targetId = existing.id;
          targetTitle = existing.title;
          await api.link(cur, targetId);
        } else {
          const created = await api.createNote({ title: name, linkTo: cur });
          allNotesCache = await api.listNotes();
          targetId = created.id;
          targetTitle = created.title;
        }
      } else {
        if (it.id === cur) return close();
        targetId = it.id;
        targetTitle = it.title;
        await api.link(cur, targetId);
      }

      const v = textarea.value;
      const insert = `[[${targetTitle}]]`;
      textarea.value = v.slice(0, span.start - 2) + insert + v.slice(span.end);
      const caret = span.start - 2 + insert.length;
      close();
      textarea.focus();
      textarea.setSelectionRange(caret, caret);
      textarea.dispatchEvent(new Event('input'));
      if (onLinked) await onLinked();
    }

    function update() {
      const cq = queryAtCaret();
      if (!cq) return close();
      span = { start: cq.start, end: cq.end };
      items = buildItems(cq.q);
      if (!items.length) return close();
      if (active >= items.length) active = items.length - 1;
      render();
    }

    textarea.addEventListener('input', update);
    textarea.addEventListener('click', update);
    textarea.addEventListener('keydown', (e) => {
      if (!menu) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        active = active + 1 >= items.length ? 0 : active + 1;
        render();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        active = active <= 0 ? items.length - 1 : active - 1;
        render();
      } else if ((e.key === 'Enter' || e.key === 'Tab') && active >= 0) {
        // Only commit when a row is actually highlighted — a bare Enter keeps
        // its normal "new line" behaviour and just dismisses the menu.
        e.preventDefault();
        choose(active);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'Enter') {
        close();
      }
    });
    textarea.addEventListener('blur', () => setTimeout(close, 150));
  }

  // --- Colour coding (toggleable) ---
  // Just off / note heat. A "path heat" mode (tint by how likely each
  // neighbour is as the next step from here) used to sit in between, but the
  // grid already orders neighbours by that same score, and its tint was
  // hard to tell apart from note heat's — so it was dropped.
  const COLOR_MODES = ['off', 'note'];
  const COLOR_LABEL = { off: 'off', note: 'note heat' };
  let colorMode = localStorage.getItem('nico-notes-color-mode') || 'off';
  if (colorMode === 'path') colorMode = 'note'; // was on — keep it on
  if (!COLOR_MODES.includes(colorMode)) colorMode = 'off';
  let noteHeat = {};
  // Bumped whenever noteHeat is (re)fetched — lets the map's marker-diffing
  // notice a heat-driven colour change even though note ids/updated_at didn't move.
  let noteHeatVersion = 0;

  async function loadNeighbors(id) {
    const data = await api.getNeighbors(id);
    neighbors = (data && data.neighbors) || [];
    parentNeighbor = (data && data.parent) || null;
    allLinks = (data && data.links) || [];
    linkCount = (data && data.linkCount) || 0;

    // Cross-scope references (server/shares.js's personal_refs) show up as
    // pseudo-neighbor cards too, prepended so a rare-but-important reference
    // never gets crowded out of the grid by ordinary neighbors — marked
    // with isRef (makeNeighborCell gives them a 🔗 badge, no drag/rehome, no
    // theme, and "remove" calls api.removeRef instead of api.unlink) since
    // they're never a real links row, never counted in allLinks/linkCount.
    if (!isTmp(id)) {
      const refs = await api.getRefsForNote(id);
      if (refs.length) {
        const pseudo = refs.map((ref) => {
          const targetIsShared = ref.personal_note_id === id;
          return {
            id: targetIsShared ? ref.shared_note_id : ref.personal_note_id,
            // noAccess (server/shares.js's listRefsForNote): the space this
            // ref points into was dissolved, or this member was removed
            // from it — the ref itself is kept rather than silently
            // dropped, but its real title is never leaked once this
            // account can't actually open it any more.
            title: ref.noAccess ? `No access to "${ref.shareTitle}"` : ref.title,
            status: ref.status,
            type: null,
            isRef: true,
            noAccess: Boolean(ref.noAccess),
            refId: ref.id,
            refShareId: ref.share_id,
            refTargetIsShared: targetIsShared,
          };
        });
        neighbors = pseudo.concat(neighbors);
      }
    }

    // Fold in not-yet-synced local neighbours (offline-created notes/attachments
    // linked to this one) that a server response can't know about yet.
    if (store && pendingCount > 0 && !isTmp(id)) {
      const known = new Set(neighbors.map((n) => n.id));
      if (parentNeighbor) known.add(parentNeighbor.id);
      const local = await cache.localNeighbors(id);
      const extra = (local.neighbors || []).filter((n) => isTmp(n.id) && !known.has(n.id));
      if (extra.length) {
        neighbors = neighbors.concat(extra);
        allLinks = allLinks.concat(extra);
        linkCount += extra.length;
      }
    }
  }

  async function afterAttach() {
    allNotesCache = await api.listNotes();
    await loadNeighbors(currentId);
    await refreshColorData();
    renderPinbar();
    await render();
    if (!noteOverlay.classList.contains('hidden')) renderNoteFullscreen();
  }

  let tabs = [];
  let activeTabId = null;

  // --- Alarms ---
  let alarms = [];
  let triggeredAlarmIds = new Set();
  let reminderKindSig = ''; // see checkAlarms: redraw the grid's info icons when it changes
  const alarmDismissed = new Set(); // "✕" on the popup — clears when it next rings, or on reload
  const alarmNotified = new Set(); // fired a Notification this cycle already
  let alarmEditNote = null;

  const ALARM_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const ALARM_DAY_NUM = [1, 2, 3, 4, 5, 6, 0]; // JS getDay() for each chip

  // A small deterministic hash -> [0,1), so the same reminder + calendar day
  // always agrees on its picked minute (checkAlarms polls every 30s and must
  // not keep sliding the target forward), while a different day lands at a
  // different point in the window — a kind='anytime' reminder doesn't quietly
  // calcify into a fixed-time one just because it always resolves the same way.
  function seededFraction(seedStr) {
    let h = 0;
    for (let i = 0; i < seedStr.length; i += 1) h = (Math.imul(h, 31) + seedStr.charCodeAt(i)) | 0;
    h = Math.imul(h ^ (h >>> 15), 1 | h);
    h ^= h + Math.imul(h ^ (h >>> 7), 61 | h);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  }

  function parseHHMM(s) {
    if (!s || !/^\d{2}:\d{2}$/.test(s)) return null;
    const [h, m] = s.split(':').map(Number);
    return h * 60 + m;
  }

  // The [h, m] a reminder lands on for calendar day `d`: the committed clock
  // time for kind='time', or — for kind='anytime' — a minute picked
  // pseudo-randomly (but stably, see seededFraction) from [windowStart, windowEnd).
  function hmForAlarmDay(a, d) {
    if (a.kind !== 'anytime') {
      const [h, m] = (a.time || '00:00').split(':').map(Number);
      return [h, m];
    }
    const startM = parseHHMM(a.windowStart) ?? 8 * 60;
    const endM = Math.max(startM + 1, parseHHMM(a.windowEnd) ?? 23 * 60);
    const dayKey = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const mins = startM + Math.floor(seededFraction(`${a.id}:${dayKey}`) * (endM - startM));
    return [Math.floor(mins / 60), mins % 60];
  }

  // Most recent scheduled datetime at or before `ref`, in the viewer's local
  // timezone, or null if none applies. Mirrors the (now removed) server logic —
  // computed here so "07:00" means 07:00 where the user is, not on the server.
  function mostRecentAlarmTrigger(a, ref) {
    if (a.kind !== 'anytime' && (!a.time || !/^\d{2}:\d{2}$/.test(a.time))) return null;
    if (a.kind === 'anytime' && (!a.windowStart || !a.windowEnd)) return null;

    if (a.days && a.days.length) {
      for (let back = 0; back < 8; back += 1) {
        const d = new Date(ref);
        d.setDate(d.getDate() - back);
        const [h, m] = hmForAlarmDay(a, d);
        d.setHours(h, m, 0, 0);
        if (d > ref) continue;
        if (a.days.includes(d.getDay())) return d;
      }
      return null;
    }

    if (a.date && /^\d{4}-\d{2}-\d{2}$/.test(a.date)) {
      const d = new Date(`${a.date}T00:00:00`);
      const [h, m] = hmForAlarmDay(a, d);
      d.setHours(h, m, 0, 0);
      return d <= ref ? d : null;
    }
    return null;
  }

  function alarmTriggered(a, ref) {
    if (a.snoozeUntil) {
      const s = new Date(a.snoozeUntil);
      if (s > ref) return false; // snoozed into the future — stays quiet
      return !a.ackAt || new Date(a.ackAt) < s; // snooze elapsed — ring until acked
    }
    // A location reminder has no clock — it "fires" the moment the geofence
    // watch POSTs /arrive, which stamps nextAt. Ring until acked.
    const t =
      a.kind === 'location'
        ? a.nextAt
          ? new Date(a.nextAt)
          : null
        : mostRecentAlarmTrigger(a, ref);
    if (!t || t > ref) return false;
    return !a.ackAt || new Date(a.ackAt) < t;
  }

  // "Remind me later" snoozes, computed in the viewer's timezone. `tonight`
  // means 20:00 today, or tomorrow if it's already past.
  const SNOOZE_OPTIONS = [
    { label: '10 minutes', minutes: 10 },
    { label: '1 hour', hours: 1 },
    { label: '3 hours', hours: 3 },
    { label: 'Tonight', tonight: true },
    { label: 'Tomorrow', days: 1 },
    { label: '1 week', weeks: 1 },
    { label: '2 weeks', weeks: 2 },
    { label: '3 weeks', weeks: 3 },
    { label: '1 month', months: 1 },
    { label: '2 months', months: 2 },
    { label: '3 months', months: 3 },
  ];

  function snoozeUntilIso(
    { minutes = 0, hours = 0, days = 0, weeks = 0, months = 0, tonight = false },
    ref = new Date()
  ) {
    const d = new Date(ref);
    if (tonight) {
      d.setHours(20, 0, 0, 0);
      if (d <= ref) d.setDate(d.getDate() + 1);
      return d.toISOString();
    }
    if (minutes) d.setMinutes(d.getMinutes() + minutes);
    if (hours) d.setHours(d.getHours() + hours);
    if (days) d.setDate(d.getDate() + days);
    if (weeks) d.setDate(d.getDate() + weeks * 7);
    if (months) d.setMonth(d.getMonth() + months);
    return d.toISOString();
  }

  // Next scheduled datetime strictly after `ref`, in the viewer's timezone, or
  // null (a one-time alarm whose date/time has already passed). Sent to the
  // server as an absolute instant so the push scheduler knows when to ring.
  function nextAlarmOccurrence(a, ref) {
    if (a.kind !== 'anytime' && (!a.time || !/^\d{2}:\d{2}$/.test(a.time))) return null;
    if (a.kind === 'anytime' && (!a.windowStart || !a.windowEnd)) return null;

    if (a.days && a.days.length) {
      for (let fwd = 0; fwd < 8; fwd += 1) {
        const d = new Date(ref);
        d.setDate(d.getDate() + fwd);
        const [h, m] = hmForAlarmDay(a, d);
        d.setHours(h, m, 0, 0);
        if (d <= ref) continue;
        if (a.days.includes(d.getDay())) return d;
      }
      return null;
    }

    if (a.date && /^\d{4}-\d{2}-\d{2}$/.test(a.date)) {
      const d = new Date(`${a.date}T00:00:00`);
      const [h, m] = hmForAlarmDay(a, d);
      d.setHours(h, m, 0, 0);
      return d > ref ? d : null;
    }
    return null;
  }

  const isoOrNull = (d) => (d ? d.toISOString() : null);

  function alarmWhenText(a) {
    if (a.kind === 'location') return `📍 On arrival · ${a.radiusM || 250} m`;
    if (a.kind === 'anytime') {
      const range = `${a.windowStart || ''}–${a.windowEnd || ''}`;
      if (a.days && a.days.length) {
        if (a.days.length === 7) return `🌊 Sometime daily · ${range}`;
        const labels = ALARM_DAY_NUM.map((num, i) => (a.days.includes(num) ? ALARM_DAYS[i] : null)).filter(
          Boolean
        );
        return `🌊 ${labels.join(' ')} · sometime ${range}`;
      }
      if (a.date) return `🌊 ${a.date} · sometime ${range}`;
      return `🌊 Sometime · ${range}`;
    }
    if (a.days && a.days.length) {
      if (a.days.length === 7) return `Every day · ${a.time}`;
      const labels = ALARM_DAY_NUM.map((num, i) => (a.days.includes(num) ? ALARM_DAYS[i] : null)).filter(
        Boolean
      );
      return `${labels.join(' ')} · ${a.time}`;
    }
    if (a.date) return `${a.date} · ${a.time}`;
    return a.time || '';
  }

  // Grid view, cycled by the 🔲 header button: 'titles' (default — neighbours
  // show title + icons only), 'text' (neighbour cards show their note text,
  // like the centre), 'nested' (each neighbour expands into its own mini 3x3).
  const GRID_VIEWS = ['titles', 'text', 'nested'];
  const GRID_VIEW_LABEL = { text: 'Neighbour text', titles: 'Titles only', nested: 'Nested 3x3' };
  let gridView = (() => {
    try {
      const v = localStorage.getItem('nico-notes-grid-view');
      if (GRID_VIEWS.includes(v)) return v;
      // Older builds stored a nested depth (1|2).
      return localStorage.getItem('nico-notes-grid-depth') === '2' ? 'nested' : 'titles';
    } catch {
      return 'titles';
    }
  })();

  // Opportunistic GPS trail sample: any time the app already asked for the
  // device's current position for something else (tagging a new note or
  // attachment, "use current location" for a reminder, centering the map
  // when there's nothing else to fit), piggyback a location_log point off
  // that same fix — same ~30-min cadence as the Android widget's own
  // background sampling (server/routes/widget.js's POST /location, which
  // this reuses token-and-all) — so the map's Trail toggle stays populated
  // for web-only use without needing the widget app installed. Best-effort
  // and fire-and-forget: never blocks or fails whatever asked for the
  // location in the first place, and a missed sample (offline, no token yet)
  // just waits for the next opportunity rather than retrying on a timer.
  const TRAIL_LOG_INTERVAL_MS = 30 * 60 * 1000;
  let trailLogPending = false;

  async function maybeLogTrailPoint(loc) {
    if (!widgetToken || !loc || trailLogPending) return;
    const last = Number(localStorage.getItem('nico-trail-last-logged')) || 0;
    if (Date.now() - last < TRAIL_LOG_INTERVAL_MS) return;
    trailLogPending = true;
    // A web-authored point always has the key on hand (this function only
    // ever runs in the browser), so it can encrypt inline and never touch
    // the DB as plaintext at all — unlike the Android widget's own samples
    // through this same endpoint, which always start "pending" (see
    // server/location.js's encryptGeo / sweepGeoEncryption below).
    const geo = await encryptGeoOutgoing(loc.lat, loc.lon, { accuracy: loc.accuracy ?? null });
    const body = geo
      ? { geo, recordedAt: new Date().toISOString() }
      : { lat: loc.lat, lon: loc.lon, accuracy: loc.accuracy ?? null, recordedAt: new Date().toISOString() };
    fetch(`/api/widget/location?token=${encodeURIComponent(widgetToken)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
      .then((r) => {
        // Only start the next 30-min window on an actual success — a failed
        // attempt (offline, server hiccup) should retry next time, not wait
        // out the interval it never accomplished.
        if (r.ok) localStorage.setItem('nico-trail-last-logged', String(Date.now()));
      })
      .catch(() => {})
      .finally(() => {
        trailLogPending = false;
      });
  }

  // --- Vetting a position fix before believing it.
  //
  // getCurrentPosition can answer out of a cache well below the browser, and
  // `maximumAge` doesn't reach that far — it only bounds the browser's own
  // copy. On Android the coarse wifi/cell provider returns Google's *stored*
  // position for the access points in range; on a laptop, which has no GPS at
  // all, Windows serves its own last-known fix whenever there's no fresh wifi
  // scan to work from (tethered, on ethernet, scanning idle). Either can be
  // days old and hundreds of km out. Two notes here were stamped with the
  // same phantom coordinate — identical to six decimals, accuracy 241 m —
  // three weeks apart, while the phone was demonstrably 330 km away on a 20 m
  // GPS fix, so what the device hands back now gets checked first:
  //
  //   * Worse than FIX_MAX_ACCURACY_M is a coarse guess at a region, not a
  //     position. Counts as "no fix".
  //   * A fix implying travel faster than FIX_MAX_SPEED_KMH since the last
  //     accepted one is impossible, and we can't tell which of the two is the
  //     lie — so nothing at all is saved, and the bad fix is not remembered.
  //     The test scales with elapsed time, so it heals itself: a genuine long
  //     hop stops looking impossible once enough time has passed.
  //
  // "No fix" (denied, timed out, or too coarse) falls back to the last
  // accepted fix while it's still fresh enough to describe where we are —
  // in practice the position the previous note got — and to nothing once it
  // isn't. A note with no coordinates beats a note with the wrong ones.
  const FIX_MAX_ACCURACY_M = 200;
  const FIX_MAX_SPEED_KMH = 250;
  const FIX_FALLBACK_MAX_AGE_MS = 30 * 60 * 1000;
  // Device-scoped, not account-scoped: where this machine last was doesn't
  // change with who is signed in, and it never leaves the device.
  const LAST_FIX_KEY = 'nico-last-fix';

  function readLastFix() {
    try {
      const f = JSON.parse(localStorage.getItem(LAST_FIX_KEY) || 'null');
      if (!f || !Number.isFinite(f.lat) || !Number.isFinite(f.lon) || !Number.isFinite(f.at)) {
        return null;
      }
      return f;
    } catch {
      return null;
    }
  }

  function rememberFix(loc) {
    try {
      localStorage.setItem(
        LAST_FIX_KEY,
        JSON.stringify({ lat: loc.lat, lon: loc.lon, accuracy: loc.accuracy ?? null, at: Date.now() })
      );
    } catch {
      /* private mode / blocked storage: vetting still works, just not across reloads */
    }
  }

  // The last accepted fix, but only while it can still plausibly stand in for
  // where the device is right now.
  function lastFixAsFallback() {
    const f = readLastFix();
    if (!f || Date.now() - f.at > FIX_FALLBACK_MAX_AGE_MS) return null;
    return { lat: f.lat, lon: f.lon, accuracy: f.accuracy ?? null, fromLastFix: true };
  }

  // Could the device really have got from the last accepted fix to this one?
  // Short hops are waved through — two fixes seconds apart a few hundred
  // metres apart are GPS jitter, not a sprint — and the elapsed time is
  // floored at a minute so a rapid pair can't divide its way to plausible.
  // With nothing to compare against, a fix is innocent.
  function fixIsPlausible(loc) {
    const prev = readLastFix();
    if (!prev) return true;
    const km = haversineM(prev, loc) / 1000;
    if (km < 1) return true;
    const hours = Math.max(Date.now() - prev.at, 60 * 1000) / (60 * 60 * 1000);
    return km / hours <= FIX_MAX_SPEED_KMH;
  }

  // Best-effort current position: resolves to {lat, lon} if permission is
  // already granted (or granted promptly), null otherwise — never blocks
  // note creation waiting on a slow/denied prompt. Only a fix that passes
  // both checks above is remembered or logged to the trail; the phantom
  // points that started all this were logged by the old unconditional path.
  function getLocation() {
    if (!navigator.geolocation) return Promise.resolve(lastFixAsFallback());
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          };
          if (!Number.isFinite(loc.lat) || !Number.isFinite(loc.lon)) {
            resolve(lastFixAsFallback()); // no coordinates at all = no fix
            return;
          }
          if (!fixIsPlausible(loc)) {
            resolve(null); // nothing here is trustworthy, not even the fallback
            return;
          }
          if (!Number.isFinite(loc.accuracy) || loc.accuracy > FIX_MAX_ACCURACY_M) {
            resolve(lastFixAsFallback()); // a coarse blob is "no fix", not a place
            return;
          }
          rememberFix(loc);
          maybeLogTrailPoint(loc);
          resolve(loc);
        },
        () => resolve(lastFixAsFallback()),
        { timeout: 5000, maximumAge: 60000 }
      );
    });
  }

  // --- Location reminders: a foreground geofence. While the app is open and at
  // least one kind='location' reminder exists, watch the viewer's position; on
  // an outside->inside crossing of a reminder's radius, POST /arrive so the
  // normal triggered/push path fires. Background geofencing needs the native
  // wrapper (Domain 7) — this only runs with the tab alive.
  let geoWatchId = null;
  const geoInside = new Map(); // reminderId -> was inside on the last fix
  const geoArrivedAt = new Map(); // reminderId -> ms of last /arrive (jitter guard)
  const GEO_REARM_MS = 10 * 60 * 1000;

  function haversineM(a, b) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function onGeoPosition(pos) {
    const here = { lat: pos.coords.latitude, lon: pos.coords.longitude };
    const slack = Math.min(pos.coords.accuracy || 0, 100);
    for (const a of alarms) {
      if (a.kind !== 'location' || !Number.isFinite(a.lat) || !Number.isFinite(a.lon)) continue;
      const inside = haversineM(here, { lat: a.lat, lon: a.lon }) <= (a.radiusM || 250) + slack;
      const was = geoInside.get(a.id);
      geoInside.set(a.id, inside);
      if (!inside || was) continue; // fire on the outside/unknown -> inside edge only
      if (Date.now() - (geoArrivedAt.get(a.id) || 0) < GEO_REARM_MS) continue;
      geoArrivedAt.set(a.id, Date.now());
      api.arriveAlarm(a.id).then((r) => {
        if (r && r.armed) checkAlarms();
      });
    }
  }

  function syncGeofenceWatch() {
    const want = alarms.some(
      (a) => a.kind === 'location' && Number.isFinite(a.lat) && Number.isFinite(a.lon)
    );
    if (want && geoWatchId == null && navigator.geolocation) {
      geoWatchId = navigator.geolocation.watchPosition(onGeoPosition, () => {}, {
        enableHighAccuracy: true,
        maximumAge: 30000,
        timeout: 27000,
      });
    } else if (!want && geoWatchId != null) {
      navigator.geolocation.clearWatch(geoWatchId);
      geoWatchId = null;
      geoInside.clear();
    }
  }

  // Read whatever we have locally for a note (full row, else the list row).
  async function localNoteFor(id) {
    return (await cache.cachedNote(id)) || allNotesCache.find((n) => n.id === id) || {};
  }

  // GET /api/stats/<path>, caching the body in meta['<metaKey>'] and returning
  // the cached copy (or `fallback`) when offline.
  async function cachedStat(path, metaKey, fallback) {
    try {
      const r = await fetch(`/api/stats/${path}`);
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      if (store) store.setMeta(metaKey, j).catch(() => {});
      return j;
    } catch {
      const hit = store ? await store.meta(metaKey, null) : null;
      return hit != null ? hit : fallback;
    }
  }

  // v1 shared spaces are online-only (see currentSpace's doc comment) — no
  // outbox/offline-queue path makes sense there (nothing's mirrored to
  // replay against). Every write helper that would otherwise fall through
  // to an offline-queue branch calls this first so an offline attempt while
  // browsing a space fails fast with a clear message instead of silently
  // queuing something that can never be replayed correctly.
  function assertSpaceOnline() {
    assertScopeOnline(currentSpace ? currentSpace.id : null);
  }

  function assertScopeOnline(shareId) {
    if (shareId != null && !navigator.onLine) {
      toast('This needs a connection while browsing a shared space.');
      throw httpErr(0, 'offline');
    }
  }

  async function togglePin(id, pin) {
    assertSpaceOnline();
    if (navigator.onLine && !isTmp(id)) {
      try {
        const note = await reqJson(`/api/notes/${id}/pin`, pin ? 'PUT' : 'DELETE');
        if (!currentSpace) await cache.putNote(note);
        return note;
      } catch (err) {
        if (err.httpStatus) throw err;
        if (currentSpace) throw httpErr(0, 'offline');
      }
    }
    const prev = await localNoteFor(id);
    const note = { ...prev, id, pinned: pin ? 1 : 0, _dirty: true };
    if (store) await store.put('notes', note);
    patchListCache(id, { pinned: pin ? 1 : 0 });
    await enqueue(pin ? 'note.pin' : 'note.unpin', { id }, [id]);
    scheduleFlush();
    return note;
  }

  const api = {
    // Read: refresh the IndexedDB mirror when the network answers, fall back to
    // it when it doesn't.
    listNotes: async () => {
      // A shared space's note list is never mirrored into IndexedDB (v1 is
      // online-only there — see currentSpace's doc comment): mixing it into
      // the same store used to rebuild the *personal* offline graph would
      // let a shared note bleed into the personal cache.
      if (currentSpace) {
        try {
          const rows = await fetch(`/api/shares/${currentSpace.id}/notes`).then((r) => r.json());
          await Promise.all(rows.map(decryptNoteGeo));
          return rows;
        } catch {
          toast('Could not load this space — check your connection.');
          return [];
        }
      }
      try {
        const rows = await fetch('/api/notes').then((r) => r.json());
        await Promise.all(rows.map(decryptNoteGeo));
        await cache.mergeNotes(rows);
        return rows;
      } catch {
        return cache.cachedList();
      }
    },
    // Client-side content search over the mirror (docs/plan/
    // 08-offline-privacy.md §3.2) — always local now, online or off, so a
    // personal search query never round-trips to the server. GET
    // /api/notes/search still exists server-side as a fallback path (see
    // server/notes.js) but nothing here calls it any more for the personal
    // case. A shared space is the opposite: it has no offline mirror at all
    // (v1 is online-only for shares — same rule as getShareNotes/
    // getShareLinks), so there's no local corpus to search there — this is
    // a live call every debounced keystroke, same as those two.
    // The header search: every scope at once — personal from the local mirror
    // (offline-capable, sees decrypted content) plus every space you're in
    // from one server call (online only; GET /api/shares/search). Each row
    // carries shareId/shareTitle (null = personal); ordering is the caller's
    // job (orderSearchRows).
    searchEverywhere: async (q) => {
      const [personal, spaces] = await Promise.all([
        cache.localSearch(q).catch(() => []),
        navigator.onLine
          ? fetch(`/api/shares/search?q=${encodeURIComponent(q)}`)
              .then((r) => (r.ok ? r.json() : []))
              .catch(() => [])
          : [],
      ]);
      return [...personal.map((r) => ({ ...r, shareId: null, shareTitle: null })), ...spaces];
    },
    searchNotes: (q) =>
      currentSpace
        ? fetch(`/api/shares/${currentSpace.id}/search?q=${encodeURIComponent(q)}`)
            .then((r) => (r.ok ? r.json() : []))
            .catch(() => [])
        : cache.localSearch(q),
    // The orphan row (GET /api/notes/inbox): one item per note outside its
    // scope's home tree — orphans, in-between notes, disconnected trees' tops —
    // across personal and every space. Offline: personal orphans only (no
    // links at all), from the local mirror.
    getInbox: async () => {
      if (navigator.onLine) {
        try {
          const r = await fetch('/api/notes/inbox');
          if (r.ok) return (await r.json()).items || [];
        } catch {
          /* fall through to local */
        }
      }
      const [links, notesArr] = [await cache.cachedLinks(), await cache.cachedList()];
      const linked = new Set();
      links.filter((l) => !l._deleted).forEach((l) => {
        linked.add(l.a);
        linked.add(l.b);
      });
      return notesArr
        .filter((n) => n.status !== 'deleted' && n.status !== 'done' && !linked.has(n.id))
        .sort((x, y) => String(y.updated_at).localeCompare(String(x.updated_at)))
        .map((n) => ({ noteId: n.id, title: n.title }));
    },
    // Every open ('todo') note anywhere below `id` in the inferred hierarchy —
    // powers the to-do bar's "under here" scoping. On the home note it's every
    // note (server/notes.js's crossScopeSubtree); offline too, from the mirror.
    getSubtreeTodos: async (id) => {
      if (id == null || isTmp(id)) return [];
      if (navigator.onLine) {
        try {
          const r = await fetch(`/api/notes/${id}/subtree-todos`);
          if (r.ok) return (await r.json()).todos || [];
        } catch {
          /* fall through to local */
        }
      }
      if (id === homeNoteId) {
        return (await cache.cachedList())
          .filter((n) => n.id !== id && n.status === 'todo')
          .map((n) => ({ id: n.id, title: n.title }));
      }
      return cache.localSubtreeTodos(id);
    },
    // Every note id anywhere below `id` in the inferred hierarchy — powers
    // the alarm bar's "under here" scoping, same idea as getSubtreeTodos.
    getSubtreeIds: async (id) => {
      if (id == null || isTmp(id)) return [];
      if (navigator.onLine) {
        try {
          const r = await fetch(`/api/notes/${id}/subtree-ids`);
          if (r.ok) return (await r.json()).ids || [];
        } catch {
          /* fall through to local */
        }
      }
      if (id === homeNoteId) {
        return (await cache.cachedList()).filter((n) => n.id !== id && n.status !== 'deleted').map((n) => n.id);
      }
      return cache.localSubtreeIds(id);
    },
    // The graph's most globally significant root — used as the landing note
    // when there's no better context to resume (e.g. the last tab just closed).
    getProbableRoot: async () => {
      if (navigator.onLine) {
        try {
          const r = await fetch('/api/notes/probable-root');
          if (r.ok) return (await r.json()).note || null;
        } catch {
          /* fall through to local */
        }
      }
      return cache.localProbableRoot();
    },
    // Context tags already in use somewhere (`@word` in a note's title or
    // content), most-used first, plus a few common GTD defaults — for the
    // tag-insert menu, not a source of truth (the note text is that).
    // No offline mirror: typing `@word` directly works with no connection
    // either way, this is only a reuse convenience.
    getTags: async () => {
      try {
        const r = await fetch('/api/notes/tags');
        if (r.ok) return (await r.json()).tags || [];
      } catch {
        /* offline or failed — the menu just shows the empty-state message */
      }
      return [];
    },
    rotateWidgetToken: () =>
      fetch('/api/session/widget-token', { method: 'POST' }).then((r) => r.json()),
    rotateCalendarToken: () =>
      fetch('/api/session/calendar-token', { method: 'POST' }).then((r) => r.json()),
    getNote: async (id) => {
      try {
        const n = await fetch(`/api/notes/${id}`).then((r) => (r.ok ? r.json() : null));
        if (n) {
          n.content = await decryptIncoming(n.content);
          await decryptNoteGeo(n);
          // Never mirror a shared-space note into the personal IndexedDB
          // cache (v1 shared spaces are online-only — see currentSpace's
          // doc comment) — it would sit among personal notes in the same
          // store and be reconstructed as part of the personal offline graph.
          // Checked on the note itself, not currentSpace: a jump from the
          // personal view into a space note (to-do/alarm bar, agenda) fetches
          // it while still in personal scope.
          if (n.share_id == null) await cache.putNote(n);
        }
        return n || (currentSpace ? null : await cache.cachedNote(id));
      } catch {
        return currentSpace ? null : cache.cachedNote(id);
      }
    },
    // Writes: online, hit the server and mirror the result; on a genuine HTTP
    // error, surface it; on a network drop (or when already offline), apply the
    // change locally and queue it (see the write-queue section above).
    // `opts.shareId` (null = personal) overrides the current scope — the
    // create picker's scope row can file a note into any space you're in.
    createNote: async (data, opts = {}) => {
      const scopeId = opts.shareId !== undefined ? opts.shareId : currentSpace ? currentSpace.id : null;
      assertScopeOnline(scopeId);
      const loc = await getLocation();
      const geo = loc ? await encryptGeoOutgoing(loc.lat, loc.lon) : null;
      const spaced = scopeId != null ? { ...data, shareId: scopeId } : data;
      const body = loc ? (geo ? { ...spaced, geo } : { ...spaced, lat: loc.lat, lon: loc.lon }) : spaced;
      if (navigator.onLine) {
        try {
          const wireBody = { ...body, content: await encryptOutgoing(body.content) };
          const note = await postJson('/api/notes', wireBody);
          note.content = await decryptIncoming(note.content);
          await decryptNoteGeo(note);
          if (scopeId == null) await cache.putNote(note);
          return note;
        } catch (err) {
          if (err.httpStatus) throw err;
          // A mid-request network drop (not a clean offline start, which
          // assertSpaceOnline already caught above) — queueCreateNote's
          // tmp: id + outbox replay assumes the personal graph (it syncs
          // against /api/notes, not this space's own notes endpoint), so a
          // shared-space create can't be queued at all; surface the failure
          // instead of silently misfiling it into the personal graph later.
          if (scopeId != null) throw httpErr(0, 'offline');
        }
      }
      return queueCreateNote(body);
    },
    createAttachment: async (parentId, formData, opts = {}) => {
      const scopeId = opts.shareId !== undefined ? opts.shareId : currentSpace ? currentSpace.id : null;
      assertScopeOnline(scopeId);
      if (scopeId != null) formData.set('shareId', String(scopeId));
      const loc = await getLocation();
      if (loc) {
        const geo = await encryptGeoOutgoing(loc.lat, loc.lon);
        if (geo) {
          formData.set('geo', geo);
        } else {
          formData.set('lat', String(loc.lat));
          formData.set('lon', String(loc.lon));
        }
      }
      const inline = formData.get('inline') === '1' || formData.get('inline') === 'true';
      // No parentId = a standalone attachment note (header/PWA-shortcut "new
      // note"), which has no note to link to or nest the URL under.
      const url = parentId != null ? `/api/notes/${parentId}/attachments` : '/api/notes/attachments';
      if (navigator.onLine && !anyTmp(parentId)) {
        try {
          const res = await fetch(url, {
            method: 'POST',
            body: formData,
          });
          if (!res.ok) throw httpErr(res.status, `HTTP ${res.status}`);
          const note = await res.json();
          if (note && note.id != null) {
            await decryptNoteGeo(note);
            if (scopeId == null) await cache.putNote(note);
          }
          return note;
        } catch (err) {
          if (err.httpStatus) throw err;
          if (scopeId != null) throw httpErr(0, 'offline'); // see createNote's same comment
        }
      }
      if (inline) {
        // An inline image is referenced by a /uploads URL that only exists once
        // uploaded — there's nothing meaningful to store offline.
        toast('Photos in the text need a connection.');
        throw httpErr(0, 'offline');
      }
      return queueAttachment(parentId, formData);
    },
    // Replace or add *this* note's own attachment (its title/content/links stay
    // put — only type + file change). Unlike createAttachment, needs a live
    // connection: there's no meaningful offline queue for "replace the file a
    // note already has" (nothing to show until the upload actually lands, and
    // a second offline edit before that would have no real file to diff against).
    // 🔎 Read text (server/ocr.js): online-only, nothing to queue — the
    // result is appended to the note as an ordinary edit.
    ocrStart: async (noteId, mode, blobs) => {
      const fd = new FormData();
      fd.set('noteId', String(noteId));
      fd.set('mode', mode);
      blobs.forEach((b, i) => fd.append('images', b, `part-${i + 1}.jpg`));
      let res;
      try {
        res = await fetch('/api/ocr', { method: 'POST', body: fd });
      } catch {
        throw httpErr(0, 'offline');
      }
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw httpErr(res.status, j.error || `HTTP ${res.status}`);
      return j.job;
    },
    ocrStatus: async (job) => {
      const res = await fetch(`/api/ocr/${job}`);
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw httpErr(res.status, j.error || `HTTP ${res.status}`);
      return j;
    },
    // Offline (or the note itself still queued): applied locally and queued
    // like a new attachment note — except in a space (online-only).
    setNoteAttachment: async (id, formData) => {
      if (!navigator.onLine || isTmp(id)) {
        if (!currentSpace) return queueSetAttachment(id, formData);
        toast('Changing an attachment needs a connection.');
        throw httpErr(0, 'offline');
      }
      let res;
      try {
        res = await fetch(`/api/notes/${id}/attachment`, { method: 'PUT', body: formData });
      } catch {
        if (!currentSpace) return queueSetAttachment(id, formData);
        throw httpErr(0, 'offline');
      }
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw httpErr(res.status, j.error || `HTTP ${res.status}`);
      }
      const note = await res.json();
      await cache.putNote(note);
      patchListCache(id, { type: note.type });
      return note;
    },
    removeNoteAttachment: async (id) => {
      if (!navigator.onLine || isTmp(id)) {
        toast('Removing an attachment needs a connection.');
        throw httpErr(0, 'offline');
      }
      const note = await reqJson(`/api/notes/${id}/attachment`, 'DELETE');
      await cache.putNote(note);
      patchListCache(id, { type: note.type });
      return note;
    },
    // Drop a mail-in note's email info (notes.mail). Offline: optimistic +
    // outbox, like the theme.
    removeNoteMail: async (id) => {
      if (navigator.onLine && !isTmp(id)) {
        try {
          const note = await reqJson(`/api/notes/${id}/mail`, 'DELETE');
          if (!currentSpace) await cache.putNote(note);
          patchListCache(id, { mail: null });
          return note;
        } catch (err) {
          if (err.httpStatus) throw err;
          if (currentSpace) throw httpErr(0, 'offline');
        }
      }
      const prev = await localNoteFor(id);
      const note = { ...prev, id, mail: null, _dirty: true };
      if (store) await store.put('notes', note);
      patchListCache(id, { mail: null });
      await enqueue('note.mail', { id }, [id]);
      scheduleFlush();
      return note;
    },
    updateNote: async (id, data) => {
      assertSpaceOnline();
      // A shared note is never mirrored into the personal IndexedDB cache
      // (see getNote's same reasoning), so localNoteFor(id) has nothing
      // useful to say here — fall back to the in-memory currentNote, which
      // is always the note this came from (the editor only ever opens on
      // the centered note).
      const prev = currentSpace
        ? currentNote && currentNote.id === id
          ? currentNote
          : {}
        : await localNoteFor(id);
      if (navigator.onLine && !isTmp(id)) {
        try {
          const note = await putJson(`/api/notes/${id}`, {
            title: data.title,
            content: await encryptOutgoing(data.content, noteLocked(id, prev)),
            baseUpdatedAt: prev._serverUpdatedAt || prev.updated_at || null,
            clientUpdatedAt: new Date().toISOString(),
          });
          note.content = await decryptIncoming(note.content);
          if (note && note.conflict) await handleConflict(note, data);
          if (note) delete note.conflict;
          if (!currentSpace) await cache.putNote(note);
          return note;
        } catch (err) {
          if (err.httpStatus) throw err;
          if (currentSpace) throw httpErr(0, 'offline'); // see createNote's same comment
        }
      }
      return queueUpdateNote(id, data, prev);
    },
    // `cascade` (optional): sub-note ids ticked in openStatusCascadeDialog —
    // closed along with this note, or (when reopening it) restored to what
    // they were before being closed with it. See server/notes.js's setStatus.
    setStatus: async (id, status, cascade) => {
      assertSpaceOnline();
      const body = cascade && cascade.length ? { status, cascade } : { status };
      if (navigator.onLine && !isTmp(id)) {
        try {
          const note = await putJson(`/api/notes/${id}/status`, body);
          if (!currentSpace) await cache.putNote(note);
          return note;
        } catch (err) {
          if (err.httpStatus) throw err;
          if (currentSpace) throw httpErr(0, 'offline');
        }
      }
      const prev = await localNoteFor(id);
      const now = new Date().toISOString();
      const note = { ...prev, id, status, done_with_note_id: null, updated_at: now, _dirty: true };
      if (store) await store.put('notes', note);
      patchListCache(id, { status, done_with_note_id: null });
      // Optimistic mirror of the server's cascade rules; the outbox entry
      // carries the ids so the server applies (and records) the real thing.
      for (const cid of body.cascade || []) {
        const c = await localNoteFor(cid);
        if (c.id == null) continue;
        const closing = status === 'done';
        const patch = closing
          ? { status: 'done', done_with_note_id: id }
          : { status: (c.done_prev_status && c.done_prev_status !== 'done') ? c.done_prev_status : 'active', done_with_note_id: null };
        if (store) await store.put('notes', { ...c, ...patch, updated_at: now, _dirty: true });
        patchListCache(cid, patch);
      }
      await enqueue('note.status', body.cascade ? { id, status, cascade: body.cascade } : { id, status }, [id, ...(body.cascade || [])]);
      scheduleFlush();
      return note;
    },
    pinNote: (id) => togglePin(id, true),
    unpinNote: (id) => togglePin(id, false),
    // Per-note theme: `theme` is a style object (or null to clear), `children`
    // lets it cascade to sub notes. Cosmetic — offline it's optimistic + outbox
    // like status, but never touches updated_at.
    setNoteTheme: async (id, theme, children) => {
      assertSpaceOnline(); // shared notes don't support theme overrides at all — see server/notes.js's setTheme
      const clean = theme && Object.keys(theme).length ? theme : null;
      if (navigator.onLine && !isTmp(id)) {
        try {
          const note = await putJson(`/api/notes/${id}/theme`, { theme: clean, children: Boolean(children) });
          if (!currentSpace) await cache.putNote(note);
          patchListCache(id, { theme: note.theme, theme_children: note.theme_children });
          return note;
        } catch (err) {
          if (err.httpStatus) throw err;
        }
      }
      const fields = {
        theme: clean ? JSON.stringify(clean) : null,
        theme_children: clean && children ? 1 : 0,
      };
      const prev = await localNoteFor(id);
      const note = { ...prev, id, ...fields, _dirty: true };
      if (store) await store.put('notes', note);
      patchListCache(id, fields);
      await enqueue('note.theme', { id, theme: clean, children: Boolean(children) }, [id]);
      scheduleFlush();
      return note;
    },
    // The inferred hierarchy as { childId: parentId }, for resolving a note's
    // theme through its ancestors. Mirrored into meta so it works offline (as of
    // the last online visit).
    getHierarchyParents: async () => {
      try {
        const r = await fetch('/api/notes/hierarchy-parents');
        if (!r.ok) throw new Error(String(r.status));
        const j = await r.json();
        if (store) store.setMeta('hierarchyParents', j).catch(() => {});
        return j.parents || {};
      } catch {
        const hit = store ? await store.meta('hierarchyParents', null) : null;
        return (hit && hit.parents) || {};
      }
    },
    getThemePrefs: () => fetch('/api/theme').then((r) => (r.ok ? r.json() : null)),
    saveThemePrefs: (prefs) => putJson('/api/theme', prefs),
    // One background image → { path }; needs the network (a file can't be queued
    // as a theme reference before it exists server-side).
    uploadThemeImage: async (blob) => {
      const fd = new FormData();
      fd.append('file', blob, 'background.jpg');
      const r = await fetch('/api/theme/image', { method: 'POST', body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || `upload failed (${r.status})`);
      return j;
    },
    getNeighbors: async (id) => {
      if (isTmp(id)) return cache.localNeighbors(id);
      try {
        const d = await fetch(`/api/notes/${id}/neighbors`).then((r) => r.json());
        // Neighbour cards show the note text too (makeNeighborCell).
        await Promise.all(
          [d.parent, ...(d.neighbors || [])].filter(Boolean).map(async (n) => {
            n.content = await decryptIncoming(n.content);
          })
        );
        if (!currentSpace) await cache.putNeighbors(id, d);
        return d;
      } catch {
        // Offline: the last server-ranked arrangement if we have it (keeps the
        // grid coherent), else a link-recency recompute. Not meaningful for a
        // shared note (never mirrored — see getNote's same reasoning).
        if (currentSpace) return { parent: null, neighbors: [], linkCount: 0, links: [] };
        const blob = await cache.getNeighborsBlob(id);
        const d = blob ? cache.filterNeighborBlob(blob) : await cache.localNeighbors(id);
        // The blob's text is from the last online visit; the note mirror is
        // fresher (offline edits, warmCache).
        const byId = new Map((await cache.cachedList()).map((n) => [n.id, n]));
        const withText = (n) => {
          const m = n && byId.get(n.id);
          return m && m.content !== undefined ? { ...n, content: m.content } : n;
        };
        return { ...d, parent: withText(d.parent), neighbors: (d.neighbors || []).map(withText) };
      }
    },
    link: async (a, b, rehomeFrom) => {
      assertSpaceOnline();
      const rehoming = rehomeFrom != null && rehomeFrom !== b;
      if (navigator.onLine && !anyTmp(a, b, rehomeFrom)) {
        try {
          const r = await reqJson('/api/links', 'POST', rehoming ? { a, b, rehomeFrom } : { a, b });
          if (!currentSpace) {
            await mirrorLink(a, b);
            await cache.patchNeighborLink(a, b);
            if (rehoming) {
              await mirrorLink(rehomeFrom, b, { removed: true });
              await cache.patchNeighborLink(rehomeFrom, b, { removed: true });
              // A move is stronger evidence than link chronology — mirror the
              // server's provenance stamp so the offline hierarchy fallback
              // reflects it too (see server/routes/links.js's rehome handler).
              await cache.putNote({ id: b, created_from_note_id: a }, { fromServer: false });
            }
          }
          return r;
        } catch (err) {
          if (err.httpStatus) throw err;
          if (currentSpace) throw httpErr(0, 'offline'); // see createNote's same comment
        }
      }
      const ts = new Date().toISOString();
      await putLocalLink(a, b, ts);
      await cache.patchNeighborLink(a, b);
      if (rehoming) {
        await putLocalLink(rehomeFrom, b, ts, true);
        await cache.patchNeighborLink(rehomeFrom, b, { removed: true });
        await cache.putNote({ id: b, created_from_note_id: a }, { fromServer: false });
      }
      await enqueue(
        'link',
        rehoming ? { a, b, rehomeFrom } : { a, b },
        [a, b, rehomeFrom].filter((v) => v != null)
      );
      scheduleFlush();
      return { a, b };
    },
    unlink: async (a, b) => {
      assertSpaceOnline();
      if (navigator.onLine && !anyTmp(a, b)) {
        try {
          const r = await reqJson('/api/links', 'DELETE', { a, b });
          if (!currentSpace) {
            await mirrorLink(a, b, { removed: true });
            await cache.patchNeighborLink(a, b, { removed: true });
          }
          return r;
        } catch (err) {
          if (err.httpStatus) throw err;
          if (currentSpace) throw httpErr(0, 'offline');
        }
      }
      await putLocalLink(a, b, null, true);
      await cache.patchNeighborLink(a, b, { removed: true });
      await enqueue('unlink', { a, b }, [a, b]);
      scheduleFlush();
      return null;
    },
    listTabs: async () => {
      try {
        const t = await fetch('/api/tabs').then((r) => r.json());
        if (store) store.setMeta('tabs', t).catch(() => {});
        return t;
      } catch {
        return store ? store.meta('tabs', []) : [];
      }
    },
    // Tab state is online-best-effort: offline (or when the request drops),
    // the change is applied to the local `tabs` list instead — so switching,
    // moving, opening and closing still visibly work — and mirrored to
    // meta['tabs'] for an offline boot. The server's list wins again on the
    // next successful call / listTabs().
    openTab: (noteId) =>
      tabRequest('/api/tabs', 'POST', { note_id: noteId }, () => {
        const order = tabs.reduce((m, t) => Math.max(m, t.sort_order ?? -1), -1) + 1;
        return [
          ...tabs.map((t) => ({ ...t, is_active: 0 })),
          { id: `ltab:${Date.now()}`, ...tabNoteFields(noteId), sort_order: order, is_active: 1 },
        ];
      }),
    moveTab: (tabId, noteId) =>
      tabRequest(`/api/tabs/${tabId}`, 'PUT', { note_id: noteId }, () =>
        tabs.map((t) => (t.id === tabId ? { ...t, ...tabNoteFields(noteId) } : t))
      ),
    activateTab: (tabId) =>
      tabRequest(`/api/tabs/${tabId}/activate`, 'PUT', null, () =>
        tabs.map((t) => ({ ...t, is_active: t.id === tabId ? 1 : 0 }))
      ),
    closeTab: (tabId) =>
      tabRequest(`/api/tabs/${tabId}`, 'DELETE', null, () => {
        const i = tabs.findIndex((t) => t.id === tabId);
        if (i < 0) return tabs;
        const rest = tabs.filter((t) => t.id !== tabId);
        if (tabs[i].is_active && rest.length) {
          const next = rest[Math.min(i, rest.length - 1)];
          return rest.map((t) => ({ ...t, is_active: t === next ? 1 : 0 }));
        }
        return rest;
      }),
    logNav: (from, to, via) => {
      if (!to) return;
      const queue = () => {
        if (store) enqueue('nav', { from: from || null, to, via }, [to, from].filter((v) => v != null));
      };
      if (!navigator.onLine) return queue();
      fetch('/api/nav', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: from || null, to, via }),
      }).catch(queue);
    },
    getSession: async () => {
      try {
        const s = await fetch('/api/session').then((r) => (r.ok ? r.json() : { user: null }));
        if (s && s.user && store) store.setMeta('session', s).catch(() => {});
        return s;
      } catch {
        // Offline: boot from the last session we saw so the app opens to the
        // grid instead of the login screen.
        const cached = store ? await store.meta('session', null) : null;
        return cached && cached.user ? { ...cached, offline: true } : { user: null };
      }
    },
    requestLoginLink: (email) =>
      fetch('/api/auth/request-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      }),
    logout: () => fetch('/api/session', { method: 'DELETE' }),
    listSessions: () => fetch('/api/auth/sessions').then((r) => (r.ok ? r.json() : { sessions: [] })).catch(() => ({ sessions: [] })),
    revokeSession: (sid) => fetch(`/api/auth/sessions/${sid}`, { method: 'DELETE' }),
    revokeOtherSessions: () => fetch('/api/auth/sessions', { method: 'DELETE' }),
    // Stats blobs are cached so the grid's colour modes keep their tints offline
    // (rather than falling back to no colour) — updated on every online fetch.
    getNoteHeat: () => cachedStat('note-heat', 'statNoteHeat', {}),
    getInsights: () => cachedStat('insights', 'statInsights', null),
    // The periodic GPS trail (map overlay's Trail toggle) — online-only, no
    // offline mirror, same as the geofence reminder circles it's drawn beside.
    // Each point either already has plain lat/lon (never encrypted, or still
    // "pending" — see sweepGeoEncryption) or a `geo` blob to decrypt; a point
    // this device can't decrypt (locked, or the (0, 0) placeholder alongside
    // a geo it can't read) is dropped rather than plotted as a fake location.
    async getLocationTrail(days) {
      let points;
      try {
        const r = await fetch(`/api/location-log?days=${encodeURIComponent(days)}`);
        points = r.ok ? (await r.json()).points || [] : [];
      } catch {
        return { points: [] };
      }
      const resolved = await Promise.all(
        points.map(async (p) => {
          if (!p.geo) return p;
          const g = await decryptGeoIncoming(p.geo);
          return g ? { ...p, lat: g.lat, lon: g.lon, accuracy: g.accuracy } : null;
        })
      );
      return { points: resolved.filter(Boolean) };
    },
    getHistory: () => fetch('/api/history').then((r) => (r.ok ? r.json() : [])).catch(() => []),
    undoHistory: (id) =>
      fetch(`/api/history/${id}/undo`, { method: 'POST' })
        .then((r) => r.json().then((j) => ({ ok: r.ok, ...j })))
        .catch(() => ({ ok: false, error: 'network error' })),
    redoHistory: (id) =>
      fetch(`/api/history/${id}/redo`, { method: 'POST' })
        .then((r) => r.json().then((j) => ({ ok: r.ok, ...j })))
        .catch(() => ({ ok: false, error: 'network error' })),
    // Reminders (phase 3). The whole list is mirrored in meta['alarms'];
    // mutations follow the same online / HTTP-error / queue pattern as notes,
    // with reminder tmp ids prefixed `rtmp:` and their own id map.
    listAlarms: async () => {
      try {
        const rows = await fetch('/api/alarms').then((r) => (r.ok ? r.json() : []));
        await Promise.all(rows.map(decryptReminderRow));
        const merged = await applyLocalAlarmOps(rows);
        if (store) store.setMeta('alarms', merged).catch(() => {});
        return merged;
      } catch {
        return applyLocalAlarmOps(store ? await store.meta('alarms', []) : []);
      }
    },
    createAlarm: async (data) => {
      const { noteId, ...body } = data;
      if (navigator.onLine && !isTmp(noteId)) {
        try {
          const row = await postJson('/api/alarms', await encryptReminderBody(data));
          await decryptReminderRow(row);
          await mirrorUpsertAlarm(row);
          return row;
        } catch (err) {
          if (err.httpStatus) throw err;
        }
      }
      const tmpId = `rtmp:${genId()}`;
      const payload = { tmpId, noteId, body };
      const synth = synthAlarm(payload);
      await mirrorUpsertAlarm(synth);
      await enqueue('reminder.create', payload, [tmpId, noteId].filter((v) => v != null));
      scheduleFlush();
      return synth;
    },
    updateAlarm: async (id, data) => {
      if (navigator.onLine && !isTmp(id)) {
        try {
          const row = await putJson(`/api/alarms/${id}`, await encryptReminderBody(data));
          await decryptReminderRow(row);
          await mirrorUpsertAlarm(row);
          return row;
        } catch (err) {
          if (err.httpStatus) throw err;
        }
      }
      const patch = alarmUpdateToPatch(data);
      await mirrorPatchAlarm(id, patch);
      await enqueue('reminder.update', { id, body: data }, [id]);
      scheduleFlush();
      return { id, ...patch };
    },
    removeAlarm: async (id) => {
      if (navigator.onLine && !isTmp(id)) {
        try {
          const r = await reqJson(`/api/alarms/${id}`, 'DELETE');
          await mirrorRemoveAlarm(id);
          return r;
        } catch (err) {
          if (err.httpStatus) throw err;
        }
      }
      await mirrorRemoveAlarm(id);
      await enqueue('reminder.delete', { id }, [id]);
      scheduleFlush();
      return null;
    },
    // `outcome` 'done' | 'skip' (server logs it in reminder_events). Returns
    // { at } — the key a later rateAlarm points back at.
    ackAlarm: async (id, nextAt, outcome = 'done') => {
      const at = new Date().toISOString();
      const patch = { ackAt: at, nextAt: nextAt || null, snoozeUntil: null };
      if (navigator.onLine && !isTmp(id)) {
        try {
          await reqJson(`/api/alarms/${id}/ack`, 'POST', { at, nextAt: nextAt || null, outcome });
          await mirrorPatchAlarm(id, patch);
          return { ok: true, at };
        } catch (err) {
          if (err.httpStatus) throw err;
        }
      }
      await mirrorPatchAlarm(id, patch);
      await enqueue('reminder.ack', { id, at, nextAt: nextAt || null, outcome }, [id]);
      scheduleFlush();
      return { ok: true, at };
    },
    // Practice statistics (server/reminders.js stats) — online-only, null
    // when offline or it fails.
    getAlarmStats: async (id, range) => {
      if (!navigator.onLine || isTmp(id)) return null;
      try {
        return await reqJson(`/api/alarms/${id}/stats?range=${encodeURIComponent(range)}`, 'GET');
      } catch {
        return null;
      }
    },
    // 1-5 "how did it go" on the 'done' ack stamped `at`.
    rateAlarm: async (id, at, rating) => {
      if (navigator.onLine && !isTmp(id)) {
        try {
          return await reqJson(`/api/alarms/${id}/rate`, 'POST', { at, rating });
        } catch (err) {
          if (err.httpStatus) throw err;
        }
      }
      await enqueue('reminder.rate', { id, at, rating }, [id]);
      scheduleFlush();
      return { ok: true };
    },
    snoozeAlarm: async (id, until) => {
      const at = new Date().toISOString();
      if (navigator.onLine && !isTmp(id)) {
        try {
          const r = await reqJson(`/api/alarms/${id}/snooze`, 'POST', { until, at });
          await mirrorPatchAlarm(id, { snoozeUntil: until, ackAt: at });
          return r;
        } catch (err) {
          if (err.httpStatus) throw err;
        }
      }
      await mirrorPatchAlarm(id, { snoozeUntil: until, ackAt: at });
      await enqueue('reminder.snooze', { id, until, at }, [id]);
      scheduleFlush();
      return { ok: true };
    },
    // Rolling next_at forward is only useful while online (it arms the server
    // push scheduler); offline it's a no-op and checkAlarms skips it.
    scheduleAlarm: (id, nextAt) => {
      if (!navigator.onLine || isTmp(id)) return Promise.resolve();
      return fetch(`/api/alarms/${id}/schedule`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nextAt: nextAt || null }),
      }).catch(() => {});
    },
    arriveAlarm: async (id) => {
      if (navigator.onLine && !isTmp(id)) {
        return fetch(`/api/alarms/${id}/arrive`, { method: 'POST' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null);
      }
      if (isTmp(id)) return null;
      const at = new Date().toISOString();
      await mirrorPatchAlarm(id, { nextAt: at });
      await enqueue('reminder.arrive', { id, at }, [id]);
      scheduleFlush();
      return { ok: true, armed: true };
    },
    // Server-computed extras (to-do notes, open tasks, waiting-for) — mirror the
    // last successful response so the agenda overlay still shows them offline,
    // same pattern as listTabs/listAlarms rather than going blank.
    agenda: async () => {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      try {
        const r = await fetch(`/api/agenda${tz ? `?tz=${encodeURIComponent(tz)}` : ''}`);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = await r.json();
        if (store) store.setMeta('agenda', data).catch(() => {});
        return data;
      } catch {
        return store ? store.meta('agenda', null) : null;
      }
    },
    getDigestPrefs: () =>
      fetch('/api/digest/prefs').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    saveDigestPrefs: (p) =>
      fetch('/api/digest/prefs', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(p),
      })
        .then((r) => r.json())
        .catch(() => null),
    sendTestDigest: (cadence) =>
      fetch('/api/digest/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cadence, tz: Intl.DateTimeFormat().resolvedOptions().timeZone || '' }),
      })
        .then((r) => r.json().then((j) => ({ ok: r.ok, ...j })))
        .catch(() => ({ ok: false, error: 'network error' })),
    // Encryption (docs/plan/08-offline-privacy.md §3.3/§3.4) — thin wrappers;
    // all crypto happens in public/crypto.js / the helpers near the `store`
    // const above. These throw with the server's own message on a non-2xx
    // response (409 "already enabled", etc.) so the settings UI can show it.
    async getEncryptionPrefs() {
      const r = await fetch('/api/encryption');
      if (!r.ok) throw httpErr(r.status, 'could not load encryption status');
      return r.json();
    },
    async setupEncryption(salt, iterations) {
      const r = await fetch('/api/encryption/setup', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ salt, iterations }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw httpErr(r.status, j.error || `HTTP ${r.status}`);
      return j;
    },
    cancelEncryptionSetup: () => fetch('/api/encryption/setup', { method: 'DELETE' }),
    async migrateEncryption(items) {
      const r = await fetch('/api/encryption/migrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw httpErr(r.status, j.error || `HTTP ${r.status}`);
      return j;
    },
    // Location-geo catch-up sweep (see sweepGeoEncryption below) — three
    // small write-back endpoints, one per table, each { items: [{id, geo}] }.
    encryptNoteGeo: (items) =>
      fetch('/api/notes/encrypt-geo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      }).then((r) => r.ok),
    encryptReminderGeo: (items) =>
      fetch('/api/alarms/encrypt-geo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      }).then((r) => r.ok),
    encryptLocationLogGeo: (items) =>
      fetch('/api/location-log/encrypt-geo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      }).then((r) => r.ok),
    onboardingBegin: () =>
      fetch('/api/onboarding/begin', { method: 'POST' }).then((r) => r.ok).catch(() => false),
    getPushKey: () => fetch('/api/push/key').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    subscribePush: (sub) =>
      fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sub),
      }).catch(() => {}),

    // --- Shared note spaces (server/shares.js) — all online-only, no
    // offline mirror; see currentSpace's doc comment. ---
    getMyShares: () => fetch('/api/shares').then((r) => (r.ok ? r.json() : [])).catch(() => []),
    getShareCandidates: (rootNoteId) =>
      reqJson(`/api/shares/candidates?rootNoteId=${rootNoteId}`, 'GET'),
    // `plaintext` = plaintextForShare's decrypted text for notes moving in.
    createShare: (title, noteIds, plaintext) => postJson('/api/shares', { title, noteIds, plaintext }),
    addNoteToShare: (shareId, noteId, plaintext) => postJson(`/api/shares/${shareId}/notes`, { noteId, plaintext }),
    removeNoteFromShare: (shareId, noteId) => reqJson(`/api/shares/${shareId}/notes/${noteId}`, 'DELETE'),
    inviteShareEditor: (shareId, email) => postJson(`/api/shares/${shareId}/invite`, { email }),
    // Idempotent — returns the existing link if one's already live, mints
    // one only if none exists. Use this for "copy the link" (a re-click
    // must never invalidate copies already handed out); mintShareViewerLink
    // is the explicit, always-rotates "regenerate" action.
    getShareViewerLink: (shareId) => reqJson(`/api/shares/${shareId}/viewer-token`, 'GET'),
    // A note's own preview link (read-only: the note + everything under it).
    // create is idempotent — it returns the live link if there is one.
    getPreviewLink: (noteId) => reqJson(`/api/shares/preview-link/${noteId}`, 'GET'),
    createPreviewLink: (noteId) => postJson(`/api/shares/preview-link/${noteId}`, {}),
    revokePreviewLink: (noteId) => reqJson(`/api/shares/preview-link/${noteId}`, 'DELETE'),
    mintShareViewerLink: (shareId) => postJson(`/api/shares/${shareId}/viewer-token`, {}),
    revokeShareViewerLink: (shareId) => reqJson(`/api/shares/${shareId}/viewer-token`, 'DELETE'),
    getShare: (shareId) => reqJson(`/api/shares/${shareId}`, 'GET'),
    // Non-owner leaves (their notes stay in the space); owner hands it over.
    leaveShare: (shareId) => reqJson(`/api/shares/${shareId}/leave`, 'POST'),
    transferShare: (shareId, toUserId, leave) =>
      reqJson(`/api/shares/${shareId}/transfer`, 'POST', { toUserId, leave }),
    // The landing note for entering a share — { note: {id,title}|null }, same
    // "probable root" pick as a personal graph's own landing note. See
    // switchSpace's doc comment on why this replaced "most recently updated".
    getShareRoot: (shareId) => reqJson(`/api/shares/${shareId}/root`, 'GET'),
    getShareNotes: (shareId) =>
      fetch(`/api/shares/${shareId}/notes`).then((r) => (r.ok ? r.json() : [])).catch(() => []),
    // Only real caller is graph view's buildGraphAdjacency — a space's links
    // never get an offline mirror, same as getShareNotes.
    getShareLinks: (shareId) =>
      fetch(`/api/shares/${shareId}/links`).then((r) => (r.ok ? r.json() : [])).catch(() => []),
    // Mirrors getHierarchyParents, scoped to a share — see
    // refreshThemeContext's doc comment. Same online-only rule as
    // getShareNotes/getShareLinks, so no store.meta fallback here.
    getShareHierarchyParents: (shareId) =>
      fetch(`/api/shares/${shareId}/hierarchy-parents`)
        .then((r) => (r.ok ? r.json() : { parents: {} }))
        .then((j) => j.parents || {})
        .catch(() => ({})),
    getRefsForNote: (noteId) =>
      fetch(`/api/shares/refs/${noteId}`).then((r) => (r.ok ? r.json() : [])).catch(() => []),
    // Bulk sibling of getRefsForNote, scoped to the current graph-view
    // scope rather than one note — see server/shares.js's listRefsForScope.
    // Only real caller is graph view's computeGraphData.
    getAllRefs: () =>
      fetch(`/api/shares/refs${currentSpace ? `?shareId=${currentSpace.id}` : ''}`)
        .then((r) => (r.ok ? r.json() : []))
        .catch(() => []),
    addRef: (shareId, personalNoteId, sharedNoteId) =>
      postJson(`/api/shares/${shareId}/refs`, { personalNoteId, sharedNoteId }),
    removeRef: (refId) => reqJson(`/api/shares/refs/${refId}`, 'DELETE'),
    // Owner-only: dissolves the whole space, notes move back to personal.
    dissolveShare: (shareId) => reqJson(`/api/shares/${shareId}`, 'DELETE'),
    // Owner-only: removes one other member (editor) from the space.
    removeShareMember: (shareId, memberUserId) =>
      reqJson(`/api/shares/${shareId}/members/${memberUserId}`, 'DELETE'),

    // Correct how a link is treated for hierarchy purposes (server/links.js's
    // setRelation) — "mark `other`, as seen from `center`, as..." 'child' |
    // 'cross' | 'auto'.
    setLinkRelation: (center, other, relation) => putJson('/api/links/relation', { center, other, relation }),

    // The graph root (server/notes.js's getRootNote/setRootNote) — explicit
    // or inferred; { note: {id,title}|null, marked: bool }. noteId null
    // clears an explicit mark, reverting to inferred.
    getRootNote: () => reqJson('/api/notes/root', 'GET'),
    setRootNote: (noteId) => putJson('/api/notes/root', { noteId }),
  };

  // Pull whatever the current colour mode needs (nothing for off/path).
  async function refreshColorData() {
    if (colorMode === 'note') {
      noteHeat = await api.getNoteHeat();
    }
    noteHeatVersion++;
  }

  // The translucent tint for a note under the active colour mode, or null.
  function tintFor(note) {
    if (colorMode !== 'note' || !note) return null;
    const h = noteHeat[note.id] || 0;
    // --note-heat: the theme's own "note heat" colour (themes.js COLOR_GROUPS).
    if (h > 0) return `color-mix(in srgb, var(--note-heat) ${Math.round(h * 55)}%, transparent)`;
    return null;
  }

  // Paint one grid cell (outer or mini) for the active colour mode (no-op when off).
  function applyCellColor(cell, note) {
    cell.removeAttribute('data-tint');
    cell.style.removeProperty('--cell-tint');
    const tint = tintFor(note);
    if (tint) {
      cell.style.setProperty('--cell-tint', tint);
      cell.setAttribute('data-tint', '');
    }
  }

  function setHash(id) {
    history.replaceState(null, '', `#${id}`);
  }

  // A local tab id (`ltab:` — made by an offline openTab) means nothing to
  // the server, so anything touching one stays local too.
  async function tabRequest(url, method, body, applyLocally) {
    const local = () => {
      const next = applyLocally();
      if (store) store.setMeta('tabs', next).catch(() => {});
      return next;
    };
    if (!navigator.onLine || /ltab:|\/local(\/|$)/.test(url)) return local();
    try {
      const res = await fetch(url, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) return res.status >= 500 ? local() : tabs;
      const list = await res.json();
      if (store) store.setMeta('tabs', list).catch(() => {});
      return list;
    } catch {
      return local();
    }
  }

  // The display fields a tab row carries for its note (server/tabs.js's list()).
  function tabNoteFields(noteId) {
    const n =
      (currentNote && currentNote.id === noteId && currentNote) || allNotesCache.find((x) => x.id === noteId);
    return { note_id: noteId, title: n ? n.title : '', share_id: n && n.share_id != null ? n.share_id : null };
  }

  // Applies a fresh tabs list from the server: shows whichever tab is
  // flagged active, promotes a tab to active if none is flagged, or opens
  // a tab on the most recent note (or shows the empty state) if none exist.
  async function refreshFromTabs(tabsList) {
    tabs = Array.isArray(tabsList) ? tabsList : [];
    let active = tabs.find((t) => t.is_active);

    // No tab flagged active: promote the first (only worth a server round
    // trip online; otherwise just pick it here).
    if (!active && tabs.length > 0) {
      if (net.online) {
        const activated = await api.activateTab(tabs[0].id);
        if (Array.isArray(activated) && activated.some((t) => t.is_active)) {
          return refreshFromTabs(activated);
        }
      }
      active = tabs[0];
    }

    if (active) {
      activeTabId = active.id;
      currentId = active.note_id;
      currentNote =
        (await api.getNote(currentId)) ||
        allNotesCache.find((n) => n.id === currentId) ||
        null;
      // This personal tab's note has moved into a shared space since the
      // tab was opened (server/shares.js's createShare/addNoteToShare) —
      // follow it in rather than silently showing it as if still personal
      // (which is what used to happen: the fetch above succeeds either
      // way, scope-transparently, but nothing here checked it). goTo
      // itself now calls ensureScope, so just hand off to it.
      if (currentNote && currentNote.share_id != null) {
        await goTo(currentNote.id, 'tab');
        return;
      }
      // …and the reverse: a personal tab picked while a space is showing has
      // to leave the space, or the grid draws it against the space's notes.
      if (currentNote) await ensureScope(null);
      if (!currentNote) {
        // Offline and this note was never cached — fall back to something we have.
        if (allNotesCache.length > 0) {
          currentId = allNotesCache[0].id;
          currentNote = (await api.getNote(currentId)) || allNotesCache[0];
        } else {
          activeTabId = null;
          currentId = null;
          renderTabbar();
          renderPinbar();
          renderEmptyState();
          return;
        }
      }
      await loadNeighbors(currentId);
      await refreshColorData();
      setHash(currentId);
      renderTabbar();
      renderPinbar();
      await render();
      return;
    }

    activeTabId = null;
    currentId = null;
    currentNote = null;
    neighbors = [];
    parentNeighbor = null;
    renderTabbar();
    renderPinbar();

    if (allNotesCache.length === 0) {
      renderEmptyState();
      return;
    }
    // No tabs left (e.g. you just closed the last one) — land on the graph's
    // probable root rather than an arbitrary note, with the most-recently-
    // updated one as a fallback if that lookup comes up empty.
    const root = await api.getProbableRoot();
    const landingId =
      root && allNotesCache.some((n) => n.id === root.id) ? root.id : allNotesCache[0].id;
    if (net.online) {
      const opened = await api.openTab(landingId);
      if (Array.isArray(opened) && opened.length > tabs.length) {
        await refreshFromTabs(opened);
        return;
      }
    }
    // Offline (or the open didn't take): centre the landing note without a
    // server tab row.
    tabs = [{ id: 'local', note_id: landingId, is_active: 1 }];
    await refreshFromTabs(tabs);
  }

  // Makes currentSpace/allNotesCache consistent with `shareId` (null =
  // personal) — WITHOUT navigating anywhere; the caller does that part.
  // This is what makes landing on a shared note through *any* path (a tab
  // opened before it was shared, a hash bookmark, a wikilink, a search
  // result, a neighbor click, not just the explicit "Share this note"/
  // "Shared spaces" entry points) transparently enter or leave its space —
  // see goTo's and refreshFromTabs' calls into this below. A no-op if we're
  // already in the right scope.
  async function ensureScope(shareId, meta) {
    const already = currentSpace ? currentSpace.id : null;
    if (already === (shareId == null ? null : shareId)) return;
    if (shareId == null) {
      currentSpace = null;
      allNotesCache = await api.listNotes();
      return;
    }
    currentSpace = meta && meta.id === shareId ? meta : null;
    if (!currentSpace) {
      const shares = await api.getMyShares();
      const match = shares.find((s) => s.id === shareId);
      // We can already see the note (that's how we got here), so a member
      // row should always exist — this fallback is just belt-and-suspenders
      // against a race (e.g. just-removed) rather than an expected path.
      currentSpace = match ? { id: shareId, title: match.title, role: match.role } : { id: shareId, title: 'Shared space', role: 'viewer' };
    }
    allNotesCache = await api.listNotes();
  }

  // Recenter the grid on a note (neighbor clicks, hash navigation, fallbacks).
  async function goTo(id, via = 'neighbor') {
    const note = await api.getNote(id);
    if (!note) return;
    await ensureScope(note.share_id != null ? note.share_id : null);
    if (note.share_id == null) lastPersonalNoteId = note.id;
    const from = currentId;
    currentId = note.id;
    currentNote = note;
    // Tabs are unified across personal and shared notes — the same tab bar
    // tracks either kind, a space-centered tab just carries a 🔗 badge (see
    // renderTabbar) — so this always runs, not just for personal notes.
    setHash(currentId);
    if (activeTabId) tabs = await api.moveTab(activeTabId, currentId);
    await loadNeighbors(currentId);
    await refreshColorData();
    renderTabbar();
    renderPinbar();
    await render();
    api.logNav(from, id, via);
  }

  // Deleting the centred note lands on its parent in the inferred hierarchy,
  // or on the scope's root note (home / the space's root) when it has none.
  // landingAfterDelete is read *before* the delete — the hierarchy map still
  // has the note then — and goAfterDelete runs once the tabs are refreshed.
  function landingAfterDelete(id) {
    const parent = hierarchyParents[String(id)];
    if (parent != null) return parent;
    const root = pinRootId();
    return root != null && root !== id ? root : null;
  }
  async function goAfterDelete(target) {
    if (target == null || target === currentId) return;
    if (!allNotesCache.some((n) => n.id === target)) return;
    await goTo(target, 'delete');
  }

  // Used by "jump to note": switch to an existing tab already open on that
  // note instead of recentering the active tab onto it.
  async function jumpTo(id, via = 'search') {
    const existing = tabs.find((t) => t.note_id === id);
    if (existing && existing.id !== activeTabId) {
      const from = currentId;
      const activated = await api.activateTab(existing.id);
      await refreshFromTabs(activated);
      api.logNav(from, id, via);
      return;
    }
    await goTo(id, via);
  }

  // Enter a shared note space and land on its "probable root" note — the
  // explicit entry points (➕ → "Share this note…"/"Reference in a
  // space…", the Spaces bar, the Account → Shared spaces panel, an invite-
  // accept link). Tabs are unified (see goTo's doc comment), so this is
  // just an ordinary jump: ensureScope makes allNotesCache reflect the
  // space, then goTo (which repoints the active tab, same as any other
  // navigation) lands on a note in it. `shareId == null` only refreshes
  // scope/allNotesCache back to personal, with nothing else to do — no
  // tabs were ever hidden while a space was active, so there's nothing to
  // restore.
  //
  // Landing note = server/shares.js's shareRootNote (same "probable root"
  // heuristic as a personal graph's own landing note, and the anonymous
  // viewer's pickCenter) — NOT "most recently updated", which used to land
  // on whatever note in the space someone last touched, however unrelated
  // to the space itself (e.g. a space named "Work" opening on a throwaway
  // note titled "Sol" just because it was the last one edited).
  async function switchSpace(shareId, meta) {
    await ensureScope(shareId, meta);
    if (shareId == null) return;
    if (!allNotesCache.length) {
      toast('That space has no notes yet.');
      return;
    }
    const rootInfo = await api.getShareRoot(shareId).catch(() => null);
    const rootId = rootInfo && rootInfo.note && rootInfo.note.id;
    const landingId = rootId && allNotesCache.some((n) => n.id === rootId) ? rootId : allNotesCache[0].id;
    await goTo(landingId, 'tab');
  }

  // "Share this note…" (editor ➕ menu, only offered outside a space — see
  // its wiring below). The candidate list is the note's own
  // created_from_note_id lineage (server/shares.js's candidateLineage,
  // deliberately never arbitrary link-reachability — see its own doc
  // comment for why); this lists exactly what's about to move before
  // asking for a name, so nothing moves without the user actually seeing
  // the list first.
  // A note moving into a space must be stored as plaintext — no other
  // member has this account's key (see encryptOutgoing). The server can't
  // decrypt, so the notes' decrypted text goes along with the move request
  // (server/shares.js's decryptMoved, same transaction). Throws when this
  // device can't decrypt them, so nothing moves half-readable.
  async function plaintextForShare(ids) {
    if (!(encPrefs && encPrefs.salt)) return [];
    if (!encKey) throw new Error('Unlock this device first (Settings → Privacy) — your notes are encrypted.');
    const want = new Set(ids.map(Number));
    const rows = await fetch('/api/notes/full').then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load the notes to share.'))));
    const out = [];
    for (const r of rows) {
      if (!want.has(r.id) || !window.NicoCrypto.isEncrypted(r.content)) continue;
      const content = await decryptIncoming(r.content);
      if (content == null) throw new Error(`Could not decrypt note ${r.id} — nothing was shared.`);
      out.push({ id: r.id, content, expect: r.content });
    }
    return out;
  }

  async function openShareFlow(anchor, note) {
    let candidates;
    try {
      candidates = (await api.getShareCandidates(note.id)).notes;
    } catch (e) {
      // The private link needs no server, so it is still offered offline.
      if (!navigator.onLine) return openActionMenu(anchor, [privateLinkItem(note)]);
      toast(e.message || "Couldn't prepare this note for sharing.");
      return;
    }
    const existing = (await api.getMyShares()).filter((s) => s.role === 'owner' || s.role === 'editor');

    // Share, then land in the space with an Undo toast — undo moves
    // the notes straight back (routes/history.js's undoShare) and returns
    // here to the note in personal notes.
    const finish = async (share, historyId, count) => {
      closeNoteFullscreen();
      await switchSpace(share.id, share);
      const label = count === 1 ? '1 note' : `${count} notes`;
      toast(`Shared ${label} into “${share.title}”`, {
        action: 'Undo',
        duration: 8000,
        onClick: async () => {
          const u = await api.undoHistory(historyId);
          if (!u.ok) return toast(u.error || "Couldn't undo that.");
          await switchSpace(null);
          await goTo(note.id, 'tab');
          toast('Undone — back in your notes.');
        },
      });
    };

    const items = [
      {
        label: '➕ New shared space…',
        onClick: async () => {
          const picked = await openShareDialog(note, candidates, null);
          if (!picked) return;
          try {
            forgetMovedPersonal(picked.ids);
            const share = await api.createShare(picked.title, picked.ids, await plaintextForShare(picked.ids));
            await finish({ id: share.id, title: share.title, role: 'owner' }, share.historyId, picked.ids.length);
          } catch (e) {
            toast(e.message || "Couldn't create the shared space.");
          }
        },
      },
      ...existing.map((s) => ({
        label: `📂 Add to "${s.title}"`,
        onClick: async () => {
          const picked = await openShareDialog(note, candidates, s);
          if (!picked) return;
          try {
            forgetMovedPersonal(picked.ids);
            const res = await api.addNoteToShare(s.id, picked.ids, await plaintextForShare(picked.ids));
            await finish({ id: s.id, title: s.title, role: s.role }, res.historyId, picked.ids.length);
          } catch (e) {
            toast(e.message || "Couldn't add this note to that space.");
          }
        },
      })),
      previewLinkItem(anchor, note),
      privateLinkItem(note),
    ];
    openActionMenu(anchor, items);
  }

  // "Preview link": a read-only link to this note and everything under it —
  // no account needed, nothing else in your notes or the space is reachable
  // through it (server/shares.js's previewScope). The first tap makes the
  // link and copies it; once there is one, the same item opens Copy / Open /
  // Turn off. Online-only.
  const previewLinkItem = (anchor, note) => ({
    label: '👁️ Preview link…',
    onClick: () => previewLinkFlow(anchor, note),
  });

  // "Private link": the note's own #id address, which the installed app has
  // no address bar to copy from. It grants nothing — it opens only for
  // someone signed in who can already see the note.
  const privateLinkItem = (note) => ({
    label: '🔑 Private link',
    onClick: () => {
      // Created offline: still a tmp: id, which means nothing elsewhere.
      if (!Number.isInteger(note.id)) return toast('This note gets its number once it has synced.');
      copyLink(
        `${location.origin}/#${note.id}`,
        `Private link to #${note.id} copied — it opens only for someone who can already see the note.`
      );
    },
  });

  async function copyLink(url, msg) {
    try {
      await navigator.clipboard.writeText(url);
      toast(msg, { duration: 6000 });
    } catch {
      // No clipboard without a fresh tap (the request took too long) — the
      // toast's own button is one.
      toast(msg.replace('copied', 'ready'), {
        action: 'Copy',
        duration: 10000,
        onClick: () => navigator.clipboard.writeText(url).catch(() => {}),
      });
    }
  }

  // The 👁 on the cards comes from the note list's `preview_link` flag.
  async function refreshPreviewEyes() {
    try {
      allNotesCache = await api.listNotes();
      await render();
    } catch {
      /* the next list refresh picks it up */
    }
  }

  async function previewLinkFlow(anchor, note) {
    const urlFor = (token) => `${location.origin}/space-view.html?preview=${token}`;
    const name = note.title || 'Untitled';
    try {
      const { token } = await api.getPreviewLink(note.id);
      if (!token) {
        const made = await api.createPreviewLink(note.id);
        refreshPreviewEyes();
        await copyLink(
          urlFor(made.token),
          `Preview link copied — anyone with it can read “${name}” and everything under it.`
        );
        return;
      }
      openActionMenu(anchor, [
        { label: '📋 Copy preview link', onClick: () => copyLink(urlFor(token), 'Preview link copied.') },
        { label: '👁️ Open preview', onClick: () => window.open(urlFor(token), '_blank', 'noopener') },
        {
          label: '🚫 Turn off preview link',
          onClick: async () => {
            const ok = await confirmDialog(
              `Turn off the preview link for "${name}"?\n\nIt stops working for everyone who has it.`,
              { confirmLabel: 'Turn off' }
            );
            if (!ok) return;
            try {
              await api.revokePreviewLink(note.id);
              refreshPreviewEyes();
              toast('Preview link turned off.');
            } catch (e) {
              toast(e.message || "Couldn't turn off the preview link.");
            }
          },
        },
      ]);
    } catch (e) {
      // reqJson only carries the status, so spell out the known refusals.
      const why = {
        0: 'Preview links need a connection.',
        403: 'Only the space owner can manage preview links.',
      }[e.httpStatus];
      toast(why || "Couldn't get the preview link.");
    }
  }

  // The "Share this note" checklist — same look as the done-cascade dialog.
  // `candidates` = server/shares.js's candidateLineage (the note first, then
  // its sub-notes, each with a parentId), shown as an indented tree, all
  // ticked; the note itself is always included. Unticking a row unticks
  // everything under it. `share` null = a new space, so the dialog also
  // asks for its name. Resolves { ids, title } or null if cancelled.
  function openShareDialog(note, candidates, share) {
    const childrenOf = new Map();
    const inSet = new Set(candidates.map((c) => c.id));
    for (const c of candidates) {
      if (c.id === note.id || c.parentId == null || !inSet.has(c.parentId)) continue;
      if (!childrenOf.has(c.parentId)) childrenOf.set(c.parentId, []);
      childrenOf.get(c.parentId).push(c);
    }
    const rows = [];
    const seen = new Set();
    const walk = (c, depth) => {
      if (seen.has(c.id)) return;
      seen.add(c.id);
      rows.push({ note: c, depth, checked: true, fixed: c.id === note.id });
      for (const k of [...(childrenOf.get(c.id) || [])].sort((a, b) => String(a.title).localeCompare(String(b.title)))) {
        walk(k, depth + 1);
      }
    };
    const self = candidates.find((c) => c.id === note.id) || { id: note.id, title: note.title, status: note.status };
    walk(self, 0);
    for (const c of candidates) walk(c, 1); // anything the tree didn't place

    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      const box = document.createElement('div');
      box.className = 'picker cascade-dialog';
      const h = document.createElement('h2');
      h.textContent = share ? `Add to “${share.title}”` : 'Share into a new space';
      const msg = document.createElement('p');
      msg.className = 'confirm-message';
      msg.textContent =
        'These notes move into the space (they leave your personal notes). Untick any that should stay private.' +
        (encPrefs && encPrefs.salt
          ? ' Notes in a space are not encrypted (other members have no key), so the server can read these — including any 🔒 locked one — until they move back out.'
          : '');
      let nameInput = null;
      if (!share) {
        nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = 'Name of the space';
        nameInput.value = note.title || '';
      }
      const list = document.createElement('div');
      list.className = 'cascade-list';
      const okBtn = document.createElement('button');
      const cancelBtn = document.createElement('button');
      cancelBtn.className = 'secondary';
      cancelBtn.textContent = 'Cancel';

      const subtreeOf = (i) => {
        const out = [];
        for (let j = i + 1; j < rows.length && rows[j].depth > rows[i].depth; j++) out.push(j);
        return out;
      };
      const update = () => {
        const n = rows.filter((r) => r.checked).length;
        const label = n === 1 ? '1 note' : `${n} notes`;
        okBtn.textContent = share ? `Add ${label}` : `Share ${label}`;
        okBtn.disabled = Boolean(nameInput && !nameInput.value.trim());
      };
      const draw = () => {
        list.replaceChildren();
        rows.forEach((r, i) => {
          const row = document.createElement('label');
          row.className = 'cascade-row' + (r.note.status === 'done' ? ' dimmed' : '');
          row.style.paddingLeft = `${r.depth * 1.1}rem`;
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = r.checked;
          cb.disabled = r.fixed;
          cb.addEventListener('change', () => {
            r.checked = cb.checked;
            for (const j of subtreeOf(i)) rows[j].checked = cb.checked;
            draw();
          });
          const title = document.createElement('span');
          title.className = 'cascade-title';
          title.textContent = r.note.title || 'Untitled';
          row.append(cb, title);
          list.appendChild(row);
        });
        update();
      };
      if (nameInput) nameInput.addEventListener('input', update);

      const actions = document.createElement('div');
      actions.className = 'picker-actions';
      actions.append(okBtn, cancelBtn);
      box.append(h, ...(nameInput ? [nameInput] : []), msg, list, actions);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      draw();

      const done = (val) => {
        overlay.remove();
        document.removeEventListener('keydown', onKey);
        resolve(val);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') done(null);
      };
      okBtn.addEventListener('click', () => {
        if (okBtn.disabled) return;
        done({ ids: rows.filter((r) => r.checked).map((r) => r.note.id), title: nameInput ? nameInput.value.trim() : null });
      });
      cancelBtn.addEventListener('click', () => done(null));
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) done(null);
      });
      document.addEventListener('keydown', onKey);
      (nameInput || okBtn).focus();
    });
  }

  // "Remove from space" (editor ➕ menu, only inside a space). Moves the note back to its author's
  // personal graph (server/shares.js's removeNoteFromShare). Lands on it in
  // personal notes when it's yours; otherwise re-enters the space.
  async function removeFromSpaceFlow(note) {
    const space = currentSpace;
    if (!space) return;
    const ok = await confirmDialog(
      `Remove "${note.title}" from "${space.title}"?\n\nIt moves back to its author's personal notes; links to other notes in the space become references.`,
      { confirmLabel: 'Remove' }
    );
    if (!ok) return;
    let res;
    try {
      res = await api.removeNoteFromShare(space.id, note.id);
    } catch (e) {
      toast(e.message || "Couldn't remove this note from the space.");
      return;
    }
    undoToast(`Removed from "${space.title}"`, res && res.historyId, async () => {
      await goTo(note.id, 'tab'); // back in the space — goTo re-enters it
    });
    closeNoteFullscreen();
    if (res && res.mine) {
      await switchSpace(null);
      await goTo(note.id, 'tab');
    } else {
      await switchSpace(space.id, space);
    }
  }

  // Mark (or clear) this user's explicit graph root (server/notes.js's
  // getRootNote/setRootNote) — the stable anchor server/shares.js's
  // candidateLineage uses, and the one thing that stops the grid's "back"
  // slot guessing a parent for it (server/neighbors.js's
  // skipStructuralFallback). noteId null clears the mark, reverting to the
  // inferred root.
  async function setGraphRoot(noteId) {
    try {
      const result = await api.setRootNote(noteId);
      pinRootCache.key = null; // re-fetch the root for the pin bar's ordering
      toast(
        noteId != null
          ? `"${result.note.title}" is now your home note.`
          : 'Cleared — back to guessing your home note automatically.'
      );
      await loadNeighbors(currentId);
      await render();
      if (!noteOverlay.classList.contains('hidden')) renderNoteFullscreen();
    } catch (e) {
      toast(e.message || "Couldn't update your home note.");
    }
  }

  // --- Sync panel: opened from the topbar pill when something is queued or
  // stuck. Lists outbox entries; failed ones get Retry / Discard. ---
  function describeEntry(e) {
    const p = e.payload || {};
    switch (e.kind) {
      case 'note.create':
        return `New note “${p.title || 'Untitled'}”`;
      case 'note.update':
        return 'Note edit';
      case 'note.status':
        return `Set status “${p.status}”`;
      case 'note.theme':
        return 'Note theme';
      case 'note.mail':
        return 'Remove email info';
      case 'note.pin':
        return 'Pin note';
      case 'note.unpin':
        return 'Unpin note';
      case 'link':
        return p.rehomeFrom != null ? 'Move a link' : 'Link two notes';
      case 'unlink':
        return 'Unlink two notes';
      case 'attachment.create':
        return `Upload ${(p.fields && p.fields.type) || 'attachment'}`;
      case 'note.attachment':
        return `Attach ${(p.fields && p.fields.type) || 'attachment'}`;
      case 'nav':
        return 'Navigation';
      case 'reminder.create':
        return 'New reminder';
      case 'reminder.update':
        return 'Reminder change';
      case 'reminder.delete':
        return 'Delete reminder';
      case 'reminder.ack':
        return e.payload && e.payload.outcome === 'skip' ? 'Skip reminder' : 'Reminder done';
      case 'reminder.rate':
        return 'Rate reminder';
      case 'reminder.snooze':
        return 'Snooze reminder';
      case 'reminder.arrive':
        return 'Reminder arrival';
      default:
        return e.kind;
    }
  }

  async function discardEntry(e) {
    if (!store) return;
    await store.del('outbox', e.seq);
    // Discarding a create also drops everything queued that depends on its
    // tmp id (edits, links, reminders on it).
    const tmp = (e.kind === 'note.create' || e.kind === 'reminder.create') && e.payload.tmpId;
    if (tmp) {
      for (const dep of await store.getAll('outbox')) {
        if ((dep.refs || []).includes(tmp)) await store.del('outbox', dep.seq);
      }
    }
    if (e.kind === 'note.create' && e.payload.tmpId) {
      await store.del('notes', tmp).catch(() => {});
      for (const l of await store.getAll('links')) {
        if (l.a === tmp || l.b === tmp) await store.del('links', l.key);
      }
      allNotesCache = allNotesCache.filter((n) => n.id !== tmp);
      if (currentId === tmp) {
        currentId = null;
        currentNote = null;
        await refreshFromTabs(tabs);
      } else {
        renderPinbar();
      }
    } else if ((e.kind === 'note.update' || e.kind === 'note.status') && navigator.onLine) {
      // Drop the local change and take the server's version back.
      const fresh = await api.getNote(idResolve(e.payload.id));
      if (fresh && currentId === fresh.id) {
        currentNote = fresh;
        await render();
      }
    } else if (e.kind === 'reminder.create' && e.payload.tmpId) {
      await mirrorRemoveAlarm(e.payload.tmpId);
      alarms = alarms.filter((a) => a.id !== e.payload.tmpId);
      renderAlarmbar();
    } else if (e.kind && e.kind.startsWith('reminder.') && navigator.onLine) {
      await checkAlarms({ popup: false }); // re-pull the true reminder state
    }
    await refreshPending();
    await reconcileDirty();
  }

  async function openSyncPanel() {
    if (!store) return;
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    const box = document.createElement('div');
    box.className = 'picker sync-panel';
    overlay.appendChild(box);
    const close = () => overlay.remove();
    overlay.addEventListener('click', (ev) => {
      if (ev.target === overlay) close();
    });

    async function paint() {
      // 'nav' entries are just background nav-history pings — not interesting
      // for the user to review, retry, or discard, so keep them out of the list.
      const all = (await store.getAll('outbox'))
        .filter((e) => e.kind !== 'nav')
        .sort((a, b) => a.seq - b.seq);
      box.innerHTML = '';
      const h = document.createElement('h2');
      const failed = all.filter((e) => e.status === 'failed');
      h.textContent = all.length
        ? `Sync — ${all.length} queued${failed.length ? `, ${failed.length} stuck` : ''}`
        : 'Sync — all caught up';
      box.appendChild(h);

      if (!navigator.onLine) {
        const p = document.createElement('p');
        p.className = 'sync-hint';
        p.textContent = 'Offline — these send when you reconnect.';
        box.appendChild(p);
      }

      const list = document.createElement('div');
      list.className = 'sync-list';
      for (const e of all) {
        const row = document.createElement('div');
        row.className = 'sync-row' + (e.status === 'failed' ? ' failed' : '');
        const label = document.createElement('span');
        label.className = 'sync-row-label';
        label.textContent = describeEntry(e);
        row.appendChild(label);
        if (e.status === 'failed') {
          const why = document.createElement('span');
          why.className = 'sync-row-why';
          why.textContent = e.lastError || 'failed';
          row.appendChild(why);
          const retry = document.createElement('button');
          retry.textContent = 'Retry';
          retry.addEventListener('click', async () => {
            e.status = 'pending';
            e.lastError = null;
            await store.put('outbox', e);
            await refreshPending();
            flushOutbox().then(paint);
            paint();
          });
          const drop = document.createElement('button');
          drop.className = 'secondary';
          drop.textContent = 'Discard';
          drop.addEventListener('click', async () => {
            await discardEntry(e);
            paint();
          });
          row.append(retry, drop);
        }
        list.appendChild(row);
      }
      box.appendChild(list);

      const actions = document.createElement('div');
      actions.className = 'picker-actions';
      if (failed.length) {
        const retryAll = document.createElement('button');
        retryAll.textContent = 'Retry all';
        retryAll.addEventListener('click', async () => {
          for (const e of failed) {
            e.status = 'pending';
            e.lastError = null;
            await store.put('outbox', e);
          }
          await refreshPending();
          flushOutbox().then(paint);
          paint();
        });
        actions.appendChild(retryAll);
      }
      const done = document.createElement('button');
      done.className = 'secondary';
      done.textContent = 'Close';
      done.addEventListener('click', close);
      actions.appendChild(done);
      box.appendChild(actions);
    }

    document.body.appendChild(overlay);
    await paint();
  }

  // A persistent bottom bar with a Reload button — unlike toast(), it doesn't
  // auto-dismiss, for messages the user must act on.
  function showReloadBar(message) {
    let host = document.getElementById('toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'toast-host';
      document.body.appendChild(host);
    }
    const bar = document.createElement('div');
    bar.className = 'toast update-toast';
    const label = document.createElement('span');
    label.textContent = message;
    const btn = document.createElement('button');
    btn.textContent = 'Reload';
    btn.addEventListener('click', () => location.reload());
    bar.append(label, btn);
    host.appendChild(bar);
    requestAnimationFrame(() => bar.classList.add('show'));
  }

  // The service worker precaches the shell, so an already-open tab keeps running
  // the previous app.js/style.css after a deploy until it's reloaded. When a new
  // worker takes control, offer a reload rather than forcing one.
  let workerUpdatePrompted = false;
  function listenForWorkerUpdate() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.addEventListener('message', (e) => {
      if (!e.data || e.data.type !== 'sw-activated' || workerUpdatePrompted) return;
      workerUpdatePrompted = true;
      showReloadBar('A new version is ready.');
    });
  }

  // "Check for updates" (Settings → Account). Two things can be stale: sw.js
  // itself (a new worker installs → skipWaiting → 'sw-activated' → the toast
  // above), and shell files whose bytes changed without touching sw.js — those
  // otherwise only land on the *second* load via stale-while-revalidate. So also
  // revalidate the cached text assets against the server and swap in any that
  // differ. Images/fonts are skipped: they change rarely and cost the most to diff.
  const updateBtn = document.getElementById('update-check-btn');
  const updateStatus = document.getElementById('update-status');
  const SHELL_DIFFABLE = /\.(js|css|html|webmanifest)$/;

  function sameBytes(a, b) {
    if (a.byteLength !== b.byteLength) return false;
    const x = new Uint8Array(a);
    const y = new Uint8Array(b);
    for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
    return true;
  }

  async function shellCacheName() {
    const names = window.caches ? (await caches.keys()).filter((k) => k.startsWith('nico-shell-')) : [];
    return names.sort().pop() || null;
  }

  // → 'unsupported' | 'offline' | 'updating' | 'update-ready' | 'current'
  async function checkForUpdate() {
    if (!('serviceWorker' in navigator) || !window.caches) return 'unsupported';
    if (!navigator.onLine) return 'offline';
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg) return 'unsupported';
    await reg.update().catch(() => {});
    // A changed sw.js is now installing; its activation raises the reload toast.
    if (reg.installing || reg.waiting) return 'updating';

    const name = await shellCacheName();
    if (!name) return 'current';
    const cache = await caches.open(name);
    let changed = false;
    for (const req of await cache.keys()) {
      const path = new URL(req.url).pathname;
      if (path === '/' || !SHELL_DIFFABLE.test(path)) continue;
      // `__update` makes sw.js skip its stale-while-revalidate and hit the network.
      const fresh = await fetch(`${req.url}?__update=${Date.now()}`, { cache: 'no-cache' }).catch(() => null);
      const old = await cache.match(req);
      if (!fresh || !fresh.ok || !old) continue;
      const [a, b] = await Promise.all([old.arrayBuffer(), fresh.clone().arrayBuffer()]);
      if (!sameBytes(a, b)) {
        await cache.put(req, fresh);
        changed = true;
      }
    }
    return changed ? 'update-ready' : 'current';
  }

  // The Android widget app polls its own update manifest in the background
  // (UpdateChecker in notes-android), but that only actually runs once a
  // widget's been placed on a home screen (its refresh cycle is what drives
  // the check) and only on a build new enough to carry that code at all — an
  // install from before UpdateChecker existed has no way to ever notice.
  // Piggybacking the same version manifest onto this button covers both
  // gaps: it needs nothing installed or running natively, just this page.
  async function latestWidgetAppVersion() {
    try {
      const res = await fetch(`/downloads/notes-version.json?_=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const v = await res.json();
      return v && v.versionName ? v.versionName : null;
    } catch {
      return null; // offline, or nothing published yet — skip silently, it's a bonus line
    }
  }

  async function runUpdateCheck() {
    updateBtn.disabled = true;
    updateStatus.textContent = 'Checking for updates…';
    let result;
    try {
      result = await checkForUpdate();
    } catch {
      updateStatus.textContent = "Couldn't check for updates. Try again in a moment.";
      updateBtn.disabled = false;
      return;
    }
    let statusText;
    if (result === 'update-ready' || result === 'updating') {
      statusText = 'A new version was found — reload to use it.';
      if (!workerUpdatePrompted) {
        workerUpdatePrompted = true;
        showReloadBar('A new version is ready.');
      }
    } else if (result === 'offline') {
      statusText = "You're offline — connect and try again.";
    } else if (result === 'unsupported') {
      statusText = "This browser can't check in the background. Reload the page to get the latest version.";
    } else {
      const name = await shellCacheName();
      statusText = `You're up to date${name ? ` (${name.replace('nico-shell-', '')})` : ''}.`;
    }
    // This page has no way to see what's actually installed on a phone —
    // that's native/OS-sandboxed state — so this is just naming the latest
    // published build, not claiming yours is behind it.
    if (result !== 'offline') {
      const widgetVersion = await latestWidgetAppVersion();
      if (widgetVersion) statusText += ` Latest Android widget app: v${widgetVersion}.`;
    }
    updateStatus.textContent = statusText;
    updateBtn.disabled = false;
  }
  updateBtn.addEventListener('click', runUpdateCheck);

  // --- Themes (model + sanitizer shared with the server: public/themes.js) ---
  // Two layers of style, same shape: the account's *app theme* (a built-in or a
  // user-made one, synced via /api/theme) and each note's own theme
  // (notes.theme, optionally cascading to sub notes in the inferred hierarchy).
  // A note's effective style = app theme ← ancestors that cascade (root first) ←
  // its own, merged field by field. The centered note's style repaints the whole
  // screen; every card is drawn in its own note's style (inline CSS vars on the
  // cell, only when they differ from the screen's).
  const Themes = window.NicoThemes;
  const themeBtn = document.getElementById('theme-btn');
  const themeOverlay = document.getElementById('theme-overlay');
  const themeBody = document.getElementById('theme-body');
  const themeTabs = document.getElementById('theme-tabs');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  let themePrefs = { active: 'light', custom: [] };
  let themePrefsDirty = false;
  let themeSyncing = false;
  let themeSaveTimer = null;
  // childId → parentId, server/hierarchy.js's inferred hierarchy. Used by the
  // theme cascade (styleFor) *and*, since it's the same "probable parent"
  // signal, to resolve a neighbor card's relation icon when nothing was
  // explicitly marked — see linkRelationOf below.
  let hierarchyParents = {};
  let themeScreenKey = '';
  let themeScope = 'app';
  const themeParseMemo = new Map();
  const themeUrlMap = new Map(); // upload path → object URL, offline only

  const themePrefsKey = () => `nico-theme-prefs-${currentUser ? currentUser.id : 0}`;

  function loadThemePrefsLocal() {
    try {
      const j = JSON.parse(localStorage.getItem(themePrefsKey()) || 'null');
      if (j && j.prefs) {
        themePrefs = { active: j.prefs.active || 'light', custom: j.prefs.custom || [] };
        themePrefsDirty = Boolean(j.dirty);
      }
    } catch {
      /* storage blocked or corrupt — start from the default theme */
    }
  }

  function saveThemePrefsLocal() {
    try {
      localStorage.setItem(themePrefsKey(), JSON.stringify({ prefs: themePrefs, dirty: themePrefsDirty }));
    } catch {
      /* storage blocked — the server copy still syncs */
    }
  }

  // Local edits win until they've reached the server (dirty); otherwise adopt
  // whatever the server has, which is how a theme chosen on another device lands.
  async function syncThemePrefs() {
    if (!navigator.onLine || !currentUser || themeSyncing) return;
    themeSyncing = true;
    let editedInFlight = false;
    try {
      if (themePrefsDirty) {
        const sent = JSON.stringify(themePrefs);
        await api.saveThemePrefs(themePrefs);
        if (JSON.stringify(themePrefs) === sent) {
          themePrefsDirty = false;
          saveThemePrefsLocal();
        } else {
          editedInFlight = true;
        }
      } else {
        const srv = await api.getThemePrefs();
        if (srv && JSON.stringify(srv) !== JSON.stringify(themePrefs)) {
          themePrefs = srv;
          saveThemePrefsLocal();
          restyleAll();
        }
      }
    } catch {
      /* offline or server error — stays dirty, retried on reconnect */
    } finally {
      themeSyncing = false;
    }
    if (editedInFlight) commitThemePrefs();
  }

  function commitThemePrefs() {
    themePrefsDirty = true;
    saveThemePrefsLocal();
    clearTimeout(themeSaveTimer);
    themeSaveTimer = setTimeout(syncThemePrefs, 600);
  }

  function activeAppStyle() {
    const a = themePrefs.active;
    if (Themes.PRESETS[a]) return Themes.PRESETS[a].style;
    const custom = themePrefs.custom.find((t) => t.id === a);
    return (custom && custom.style) || {};
  }

  function parseNoteTheme(json) {
    if (!json) return null;
    let s = themeParseMemo.get(json);
    if (s === undefined) {
      try {
        s = Themes.sanitizeStyle(JSON.parse(json));
      } catch {
        s = null;
      }
      themeParseMemo.set(json, s);
    }
    return s;
  }

  const themeNoteRow = (id) =>
    allNotesCache.find((n) => n.id === id) || (currentNote && currentNote.id === id ? currentNote : null);

  async function refreshThemeContext() {
    // Needed on every render for relation icons (linkRelationOf below), not
    // just while some note cascades a theme, so no more skipping it based on
    // theme_children alone. A shared space uses its own scoped hierarchy
    // (server/shares.js's hierarchyParents) rather than the personal one —
    // theme cascading still makes no sense there (a space has no
    // theme_children of its own to walk; styleFor's chain lookup just comes
    // up empty), but the guessed-relation use needs the real map, not `{}`,
    // or every neighbor card in a space fell back to an unearned
    // auto-cross reading even where a parent/child was clearly inferrable.
    hierarchyParents = currentSpace
      ? await api.getShareHierarchyParents(currentSpace.id)
      : await api.getHierarchyParents();
  }

  // Effective style for a note. skipOwn = what it *inherits*, before its own
  // overrides (the theme editor shows those values as the "unset" defaults).
  function styleFor(noteId, { skipOwn = false } = {}) {
    let style = activeAppStyle();
    if (noteId == null) return style;
    const chain = [];
    const seen = new Set([noteId]);
    for (let cur = hierarchyParents[String(noteId)]; cur != null && !seen.has(cur); cur = hierarchyParents[String(cur)]) {
      seen.add(cur);
      chain.push(cur);
    }
    for (const id of chain.reverse()) {
      const n = themeNoteRow(id);
      if (n && n.theme_children) style = Themes.mergeStyles(style, parseNoteTheme(n.theme));
    }
    if (skipOwn) return style;
    const own = themeNoteRow(noteId);
    return Themes.mergeStyles(style, parseNoteTheme(own && own.theme));
  }

  // The nearest ancestor whose theme cascades down to this note, for the modal.
  function themeInheritSource(noteId) {
    const seen = new Set([noteId]);
    for (let cur = hierarchyParents[String(noteId)]; cur != null && !seen.has(cur); cur = hierarchyParents[String(cur)]) {
      seen.add(cur);
      const n = themeNoteRow(cur);
      if (n && n.theme_children && parseNoteTheme(n.theme)) return n;
    }
    return null;
  }

  // Uploaded images are shown straight from the network online; offline they come
  // out of the `assets` store as object URLs (warmThemeImages puts them there).
  const themeUrl = (p) => (navigator.onLine ? p : themeUrlMap.get(p) || null);

  function themeImagePaths() {
    const out = new Set();
    const add = (s) => {
      for (const k of ['bg', 'card']) {
        if (s && s[k] && typeof s[k].img === 'string' && s[k].img.startsWith('/uploads/')) out.add(s[k].img);
      }
    };
    themePrefs.custom.forEach((t) => add(t.style));
    allNotesCache.forEach((n) => add(parseNoteTheme(n.theme)));
    return out;
  }

  async function prepareOfflineThemeImages() {
    if (navigator.onLine || !store) return;
    for (const p of themeImagePaths()) {
      if (themeUrlMap.has(p)) continue;
      const rec = await store.get('assets', p).catch(() => null);
      if (rec && rec.blob) themeUrlMap.set(p, URL.createObjectURL(rec.blob));
    }
  }

  async function warmThemeImages() {
    if (!store || !navigator.onLine) return;
    for (const p of themeImagePaths()) {
      try {
        if (await store.get('assets', p)) continue;
        const blob = await fetch(p).then((r) => (r.ok ? r.blob() : null));
        if (blob) await store.put('assets', { path: p, blob, themeImg: true });
      } catch {
        /* dropped mid-download — next warm cache run retries */
      }
    }
  }

  // Two scopes. The *app theme* styles the chrome (header, bars, dialogs) on
  // <html>. The centered note's resolved style (app ← ancestors ← own) styles only
  // the note surfaces — the grid's cards, the note editor and the page background —
  // as inline vars on those elements, so a note theme never changes the header.
  const themeBgEl = document.querySelector('.theme-bg');
  const themeNoteScopes = [grid, noteOverlay, themeBgEl];

  function applyScreenTheme() {
    const appVars = Themes.cssVars(activeAppStyle(), themeUrl);
    const noteVars = Themes.cssVars(styleFor(currentId), themeUrl);
    const root = document.documentElement;
    Themes.applyVars(root, appVars);
    themeScreenKey = JSON.stringify(noteVars);
    const sameAsApp = themeScreenKey === JSON.stringify(appVars);
    for (const el of themeNoteScopes) {
      if (sameAsApp) for (const k of Object.keys(noteVars)) el.style.removeProperty(k);
      else Themes.applyVars(el, noteVars);
    }
    // The fixed background layer shows whenever the note area's backdrop differs
    // from a plain app-coloured page: an image, or just a different colour.
    root.classList.toggle('has-bg', noteVars['--bg-img'] !== 'none' || noteVars['--bg'] !== appVars['--bg']);
    if (themeBgEl) layoutCrop(themeBgEl);
    if (themeMeta) themeMeta.setAttribute('content', appVars['--surface']);
    if (navigator.onLine) {
      try {
        // Boot pre-paints the app-level look only; the note scope lands at first render.
        localStorage.setItem(
          Themes.BOOT_KEY,
          JSON.stringify({ vars: appVars, hasBg: appVars['--bg-img'] !== 'none' })
        );
      } catch {
        /* storage blocked — boot just won't pre-paint */
      }
    }
  }

  // Cropped theme images: the safe-area/focus maths needs the box's real size
  // and the image's natural size, so it runs per element (and again on every
  // resize) rather than living in the theme's vars. `kind` = 'bg' | 'card'.
  const cropImgSizes = new Map(); // url -> Promise<{w, h} | null>
  function imageNaturalSize(url) {
    if (!cropImgSizes.has(url)) {
      cropImgSizes.set(
        url,
        new Promise((res) => {
          const im = new Image();
          im.onload = () => res({ w: im.naturalWidth, h: im.naturalHeight });
          im.onerror = () => {
            cropImgSizes.delete(url);
            res(null);
          };
          im.src = url;
        })
      );
    }
    return cropImgSizes.get(url);
  }
  const cropObserver =
    typeof ResizeObserver === 'function'
      ? new ResizeObserver((entries) => entries.forEach((e) => layoutCrop(e.target)))
      : null;
  async function layoutCrop(el) {
    const kind = el === themeBgEl ? 'bg' : 'card';
    const clear = () => {
      el.style.removeProperty(`--${kind}-size`);
      el.style.removeProperty(`--${kind}-pos`);
    };
    const unobserve = () => {
      if (cropObserver && el._cropObserved) cropObserver.unobserve(el);
      el._cropObserved = false;
    };
    if (!el.isConnected) return unobserve();
    const cs = getComputedStyle(el);
    const raw = cs.getPropertyValue(`--${kind}-crop`).trim();
    const m = /^url\("(.+)"\)$/.exec(cs.getPropertyValue(`--${kind}-img`).trim());
    if (!raw || raw === 'none' || !m) {
      clear();
      return unobserve();
    }
    if (cropObserver && !el._cropObserved) {
      el._cropObserved = true;
      cropObserver.observe(el); // its first callback lands here again with a size
    }
    const [x, y, w, h, fx, fy] = raw.split(/\s+/).map(Number);
    const size = await imageNaturalSize(m[1]);
    // Restyled meanwhile? That pass lays itself out.
    if (cs.getPropertyValue(`--${kind}-crop`).trim() !== raw) return;
    const lay = size && Themes.cropLayout({ x, y, w, h, fx, fy }, size.w, size.h, el.clientWidth, el.clientHeight);
    if (!lay) return clear();
    el.style.setProperty(`--${kind}-size`, lay.size);
    el.style.setProperty(`--${kind}-pos`, lay.pos);
  }

  // A card inherits the screen's vars unless its own note's style differs.
  function applyCellTheme(cell, noteId) {
    cell._themeNoteId = noteId;
    const vars = Themes.cssVars(styleFor(noteId), themeUrl);
    if (JSON.stringify(vars) === themeScreenKey) {
      for (const k of Object.keys(vars)) cell.style.removeProperty(k);
    } else {
      Themes.applyVars(cell, vars);
    }
    cell.classList.toggle('has-card-img', vars['--card-img'] !== 'none');
    // Usually called before the cell is in the grid — measure once it is.
    requestAnimationFrame(() => layoutCrop(cell));
  }

  function restyleAll() {
    applyScreenTheme();
    for (const cell of grid.querySelectorAll('.cell')) {
      if (cell._themeNoteId !== undefined) applyCellTheme(cell, cell._themeNoteId);
    }
  }

  // --- Theme modal ---
  const tmk = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  // Copy of `style` with one field set (or removed when value is undefined).
  function withField(style, key, sub, value) {
    const next = JSON.parse(JSON.stringify(style || {}));
    if (sub === null) {
      if (value === undefined) delete next[key];
      else next[key] = value;
    } else {
      next[key] = next[key] || {};
      if (value === undefined) delete next[key][sub];
      else next[key][sub] = value;
      if (!Object.keys(next[key]).length) delete next[key];
    }
    return next;
  }

  // Backgrounds are downsized before upload: a 12 MP photo is wasted on a page
  // background, and this keeps the offline cache small.
  async function downscaleImage(file, maxSide) {
    let bmp;
    try {
      bmp = await createImageBitmap(file);
    } catch {
      throw new Error("Couldn't read that image.");
    }
    const s = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * s));
    c.height = Math.max(1, Math.round(bmp.height * s));
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    if (bmp.close) bmp.close();
    return new Promise((res, rej) =>
      c.toBlob((b) => (b ? res(b) : rej(new Error("Couldn't process that image."))), 'image/jpeg', 0.82)
    );
  }

  // The shared style editor. `style` is the sparse own style being edited, `base`
  // what it inherits from (defaults for the app theme). onChange gets each new
  // style; continuous inputs don't redraw (that would drop a slider mid-drag),
  // discrete ones do.
  function buildStyleEditor(style, base, onChange) {
    const wrap = tmk('div', 'theme-editor');
    let cur = style || {};
    const update = (next, redraw) => {
      cur = next;
      onChange(cur);
      if (redraw) draw();
    };

    const merged = () => Themes.mergeStyles(base, cur);

    function draw() {
      wrap.textContent = '';

      // Colours — grouped (Core / Tabs & status) so a 12-colour palette still
      // reads as two short lists rather than one long one.
      const eff = Themes.effectiveColors(merged());
      for (const [groupLabel, keys] of Themes.COLOR_GROUPS) {
        const colors = tmk('div', 'theme-section');
        colors.appendChild(tmk('h3', null, groupLabel === 'Core' ? 'Colours' : groupLabel));
        for (const k of keys) {
          const set = cur.colors && cur.colors[k];
          const row = tmk('div', 'theme-row' + (set ? '' : ' unset'));
          row.appendChild(tmk('label', null, Themes.COLOR_LABELS[k]));
          const input = tmk('input');
          input.type = 'color';
          input.value = set || eff[k];
          const reset = tmk('button', 'theme-mini-btn', 'Reset');
          reset.type = 'button';
          reset.classList.toggle('hidden', !set);
          input.addEventListener('input', () => {
            row.classList.remove('unset');
            reset.classList.remove('hidden');
            update(withField(cur, 'colors', k, input.value), false);
          });
          reset.addEventListener('click', () => update(withField(cur, 'colors', k, undefined), true));
          row.append(input, reset);
          colors.appendChild(row);
        }
        wrap.appendChild(colors);
      }

      // Font
      const font = tmk('div', 'theme-section');
      font.appendChild(tmk('h3', null, 'Font'));
      const frow = tmk('div', 'theme-row');
      const sel = tmk('select');
      sel.appendChild(new Option('Default', ''));
      for (const [key, f] of Object.entries(Themes.FONTS)) sel.appendChild(new Option(f.label, key));
      sel.value = cur.font || '';
      const sample = tmk('p', 'theme-font-sample', 'The quick brown fox jumps over the lazy dog — 0123456789');
      const paintSample = () => {
        sample.style.fontFamily = (Themes.FONTS[merged().font] || Themes.FONTS.system).stack;
      };
      paintSample();
      sel.addEventListener('change', () => {
        update(withField(cur, 'font', null, sel.value || undefined), false);
        paintSample();
      });
      frow.appendChild(sel);
      font.append(frow, sample);
      wrap.appendChild(font);

      wrap.appendChild(buildImageSection('bg', 'Page background'));
      wrap.appendChild(buildImageSection('card', 'Note card background'));

      // Card effects: transparency (stored as opacity %, shown as transparency %
      // since 0 = solid is the natural starting point) and glow.
      const glow = tmk('div', 'theme-section');
      glow.appendChild(tmk('h3', null, 'Note cards'));
      const trow = tmk('div', 'theme-row');
      const tr = tmk('input');
      tr.type = 'range';
      tr.min = '0';
      tr.max = '100';
      const alpha = cur.cardAlpha != null ? cur.cardAlpha : merged().cardAlpha != null ? merged().cardAlpha : 100;
      tr.value = String(100 - alpha);
      const tv = tmk('span', 'theme-val', `${tr.value}%`);
      tr.addEventListener('input', () => {
        tv.textContent = `${tr.value}%`;
        update(withField(cur, 'cardAlpha', null, 100 - Number(tr.value)), false);
      });
      trow.append(tmk('label', null, 'Transparency'), tr, tv);
      glow.appendChild(trow);
      const frow2 = tmk('div', 'theme-row');
      const fx = tmk('select');
      for (const [v, label] of [
        ['auto', 'Auto — only over busy backgrounds'],
        ['shadow', 'Always: shadow'],
        ['outline', 'Always: outline'],
        ['off', 'Off'],
      ]) {
        fx.appendChild(new Option(label, v));
      }
      fx.value = cur.textFx || merged().textFx || 'auto';
      fx.addEventListener('change', () => update(withField(cur, 'textFx', null, fx.value), false));
      frow2.append(tmk('label', null, 'Text contrast'), fx);
      glow.appendChild(frow2);
      const grow = tmk('div', 'theme-row');
      const gr = tmk('input');
      gr.type = 'range';
      gr.min = '0';
      gr.max = '100';
      gr.value = String(cur.glow != null ? cur.glow : merged().glow || 0);
      const gv = tmk('span', 'theme-val', `${gr.value}%`);
      gr.addEventListener('input', () => {
        gv.textContent = `${gr.value}%`;
        update(withField(cur, 'glow', null, Number(gr.value)), false);
      });
      grow.append(tmk('label', null, 'Card glow'), gr, gv);
      glow.appendChild(grow);
      wrap.appendChild(glow);
    }

    function buildImageSection(kind, title) {
      const sec = tmk('div', 'theme-section');
      sec.appendChild(tmk('h3', null, title));
      const im = cur[kind] || {};
      const gal = tmk('div', 'theme-imgs');
      const thumbs = [];
      const pick = (img) => update(withField(cur, kind, 'img', img), true);

      const mkThumb = (label, img, css) => {
        const b = tmk('button', 'theme-img' + (im.img === img ? ' active' : ''), css ? '' : label);
        b.type = 'button';
        b.title = label;
        if (css) {
          b.style.backgroundImage = css;
          thumbs.push(b);
        }
        b.addEventListener('click', () => pick(img));
        return b;
      };
      gal.appendChild(mkThumb('Default', undefined, null));
      gal.appendChild(mkThumb('None', 'none', null));
      for (const [key, p] of Object.entries(Themes.IMAGES)) {
        gal.appendChild(mkThumb(p.label, `preset:${key}`, p.css));
      }
      if (im.img && im.img.startsWith('/uploads/')) {
        const url = themeUrl(im.img);
        gal.appendChild(mkThumb('Your image', im.img, url ? `url("${url}")` : null));
      }
      const up = tmk('button', 'theme-img', '＋ Upload');
      up.type = 'button';
      const file = tmk('input');
      file.type = 'file';
      file.accept = 'image/jpeg,image/png,image/webp,image/gif';
      file.className = 'hidden';
      const msg = tmk('p', 'theme-msg');
      up.addEventListener('click', () => file.click());
      file.addEventListener('change', async () => {
        const f = file.files[0];
        file.value = '';
        if (!f) return;
        msg.textContent = 'Uploading…';
        try {
          if (!navigator.onLine) throw new Error('Uploading an image needs a connection.');
          const blob = await downscaleImage(f, 1600);
          const { path } = await api.uploadThemeImage(blob);
          if (store) store.put('assets', { path, blob, themeImg: true }).catch(() => {});
          pick(path);
        } catch (e) {
          msg.textContent = e.message || 'Upload failed.';
        }
      });
      gal.appendChild(up);
      sec.append(gal, file, msg);

      // Hue + dim only make sense with an image in play (own or inherited).
      const eff = merged()[kind] || {};
      if (eff.img && eff.img !== 'none') {
        const hrow = tmk('div', 'theme-row');
        const hue = tmk('input', 'theme-hue-range');
        hue.type = 'range';
        hue.min = '0';
        hue.max = '359';
        hue.value = String(im.hue != null ? im.hue : eff.hue || 0);
        const hv = tmk('span', 'theme-val', `${hue.value}°`);
        const paintThumbs = () => thumbs.forEach((t) => (t.style.filter = `hue-rotate(${hue.value}deg)`));
        paintThumbs();
        hue.addEventListener('input', () => {
          hv.textContent = `${hue.value}°`;
          paintThumbs();
          update(withField(cur, kind, 'hue', Number(hue.value)), false);
        });
        hrow.append(tmk('label', null, 'Colour shift'), hue, hv);

        const drow = tmk('div', 'theme-row');
        const dim = tmk('input');
        dim.type = 'range';
        dim.min = '0';
        dim.max = '90';
        dim.value = String(im.dim != null ? im.dim : eff.dim || 0);
        const dv = tmk('span', 'theme-val', `${dim.value}%`);
        dim.addEventListener('input', () => {
          dv.textContent = `${dim.value}%`;
          update(withField(cur, kind, 'dim', Number(dim.value)), false);
        });
        drow.append(tmk('label', null, 'Fade to colour'), dim, dv);
        sec.append(hrow, drow);

        // Safe area + focus — uploads only (presets are gradients that
        // scale to any box anyway).
        if (eff.img.startsWith('/uploads/')) {
          const crow = tmk('div', 'theme-row');
          const cropped = eff.crop && eff.crop.src === eff.img;
          const cb = tmk('button', null, cropped ? '✂️ Edit crop' : '✂️ Crop / focus');
          cb.type = 'button';
          cb.addEventListener('click', async () => {
            const url = themeUrl(eff.img);
            if (!url) return toast('Not available offline.');
            const c = await openImageCropper(url, cropped ? eff.crop : null, { title: title + ' — crop' });
            if (c) update(withField(cur, kind, 'crop', { src: eff.img, ...c }), true);
          });
          crow.append(tmk('label', null, 'Crop'), cb);
          if (cropped) {
            const rm = tmk('button', null, 'Show whole image');
            rm.type = 'button';
            // An explicit full-image crop (not just deleting ours), so a crop
            // inherited from an ancestor's same image is overridden too.
            rm.addEventListener('click', () =>
              update(withField(cur, kind, 'crop', { src: eff.img, x: 0, y: 0, w: 1000, h: 1000, fx: 500, fy: 500 }), true)
            );
            crow.appendChild(rm);
          }
          sec.appendChild(crow);
        }
      }
      return sec;
    }

    draw();
    return wrap;
  }

  function themeSwatch(label, style, active, onPick, onDelete) {
    const b = tmk('button', 'theme-swatch' + (active ? ' active' : ''));
    b.type = 'button';
    const c = Themes.effectiveColors(style);
    const vars = Themes.cssVars(style, themeUrl);
    const prev = tmk('div', 'theme-swatch-prev');
    prev.style.backgroundColor = c.bg;
    if (vars['--bg-img'] !== 'none') prev.style.backgroundImage = vars['--bg-img'];
    for (const col of [c.surface, c.text, c.accent]) {
      const d = tmk('span', 'theme-swatch-dot');
      d.style.background = col;
      prev.appendChild(d);
    }
    b.append(prev, tmk('span', 'theme-swatch-label', label));
    b.addEventListener('click', onPick);
    if (onDelete) {
      const x = tmk('span', 'theme-swatch-del', '✕');
      x.title = 'Delete theme';
      x.addEventListener('click', (e) => {
        e.stopPropagation();
        onDelete();
      });
      b.appendChild(x);
    }
    return b;
  }

  function newThemeId() {
    return `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  }

  function buildAppPanel() {
    const frag = document.createDocumentFragment();

    const gallerySec = tmk('div', 'theme-section');
    const nameSec = tmk('div', 'theme-section');
    const editorSec = tmk('div', 'theme-section');

    const drawGallery = () => {
      gallerySec.textContent = '';
      gallerySec.appendChild(tmk('h3', null, 'Theme'));
      const gal = tmk('div', 'theme-gallery');
      const choose = (id) => {
        themePrefs.active = id;
        commitThemePrefs();
        restyleAll();
        renderThemeModal();
      };
      for (const [id, p] of Object.entries(Themes.PRESETS)) {
        gal.appendChild(themeSwatch(p.label, p.style, themePrefs.active === id, () => choose(id)));
      }
      for (const t of themePrefs.custom) {
        gal.appendChild(
          themeSwatch(t.name, t.style, themePrefs.active === t.id, () => choose(t.id), async () => {
            if (!(await confirmDialog(`Delete the theme “${t.name}”?`, { confirmLabel: 'Delete', danger: true })))
              return;
            themePrefs.custom = themePrefs.custom.filter((x) => x.id !== t.id);
            if (themePrefs.active === t.id) themePrefs.active = 'light';
            commitThemePrefs();
            restyleAll();
            renderThemeModal();
          })
        );
      }
      gallerySec.appendChild(gal);
    };

    const drawName = () => {
      nameSec.textContent = '';
      const custom = themePrefs.custom.find((t) => t.id === themePrefs.active);
      if (custom) {
        const row = tmk('div', 'theme-row');
        const input = tmk('input');
        input.type = 'text';
        input.maxLength = 40;
        input.value = custom.name;
        input.addEventListener('input', () => {
          custom.name = input.value.trim() || 'My theme';
          commitThemePrefs();
        });
        input.addEventListener('change', drawGallery);
        row.append(tmk('label', null, 'Theme name'), input);
        nameSec.appendChild(row);
      } else {
        nameSec.appendChild(
          tmk('p', 'theme-info', 'Built-in theme. Change anything below to save it as your own theme.')
        );
      }
    };

    const onChange = (next) => {
      let t = themePrefs.custom.find((c) => c.id === themePrefs.active);
      if (!t) {
        // Editing a built-in forks it. The editor already holds the built-in's
        // values, so the copy starts identical.
        t = { id: newThemeId(), name: `My ${Themes.PRESETS[themePrefs.active].label}`, style: {} };
        themePrefs.custom.push(t);
        themePrefs.active = t.id;
        drawName();
      }
      t.style = next;
      drawGallery(); // keeps the swatch preview in step with the edit
      commitThemePrefs();
      restyleAll();
    };

    drawGallery();
    drawName();
    editorSec.appendChild(buildStyleEditor(activeAppStyle(), {}, onChange));
    frag.append(gallerySec, nameSec, editorSec);
    return frag;
  }

  const noteThemeTimers = new Map();
  function saveNoteThemeSoon(id, style, children) {
    const fields = {
      theme: style && Object.keys(style).length ? JSON.stringify(style) : null,
    };
    fields.theme_children = fields.theme && children ? 1 : 0;
    patchListCache(id, fields); // live preview reads the list cache
    if (fields.theme_children || children) {
      refreshThemeContext().then(restyleAll);
    } else {
      restyleAll();
    }
    clearTimeout(noteThemeTimers.get(id));
    noteThemeTimers.set(
      id,
      setTimeout(() => {
        noteThemeTimers.delete(id);
        api.setNoteTheme(id, style, children).catch(() => toast("Couldn't save the note theme."));
      }, 500)
    );
  }

  function buildNotePanel() {
    const frag = document.createDocumentFragment();
    const id = currentId;
    const row = id != null ? themeNoteRow(id) : null;
    if (!row) {
      frag.appendChild(tmk('p', 'theme-info', 'Open a note first — its theme is set here.'));
      return frag;
    }
    let own = parseNoteTheme(row.theme) || {};
    let children = Boolean(row.theme_children);

    const head = tmk('div', 'theme-section');
    head.appendChild(tmk('h3', null, `Theme for “${row.title}”`));
    const src = themeInheritSource(id);
    head.appendChild(
      tmk(
        'p',
        'theme-info',
        (src
          ? `Inherits from “${src.title}” (its theme applies to sub notes), then your app theme. `
          : 'Starts from your app theme. ') +
          'Anything you set here overrides it for this note; anything you leave alone is inherited. It restyles this note’s cards, the editor and the page background — the header and bars keep your app theme.'
      )
    );

    const startSec = tmk('div', 'theme-row');
    const start = tmk('select');
    start.appendChild(new Option('Start from a theme…', ''));
    for (const [pid, p] of Object.entries(Themes.PRESETS)) start.appendChild(new Option(p.label, pid));
    for (const t of themePrefs.custom) start.appendChild(new Option(t.name, t.id));
    start.addEventListener('change', () => {
      if (!start.value) return;
      const p = Themes.PRESETS[start.value] || themePrefs.custom.find((t) => t.id === start.value);
      own = JSON.parse(JSON.stringify((p && p.style) || {}));
      saveNoteThemeSoon(id, own, children);
      renderThemeModal();
    });
    startSec.append(tmk('label', null, 'Copy a theme'), start);
    head.appendChild(startSec);

    const cascade = tmk('label', 'theme-check');
    const box = tmk('input');
    box.type = 'checkbox';
    box.checked = children;
    box.addEventListener('change', () => {
      children = box.checked;
      saveNoteThemeSoon(id, own, children);
    });
    cascade.append(box, document.createTextNode('Also apply to sub notes (they can override any part)'));
    head.appendChild(cascade);

    const editorSec = tmk('div', 'theme-section');
    editorSec.appendChild(
      buildStyleEditor(own, styleFor(id, { skipOwn: true }), (next) => {
        own = next;
        saveNoteThemeSoon(id, own, children);
      })
    );

    const clear = tmk('button', 'secondary danger', 'Clear this note’s theme');
    clear.type = 'button';
    clear.addEventListener('click', () => {
      own = {};
      children = false;
      saveNoteThemeSoon(id, own, children);
      renderThemeModal();
    });

    frag.append(head, editorSec, clear);
    return frag;
  }

  function renderThemeModal() {
    for (const b of themeTabs.querySelectorAll('.theme-tab')) {
      b.classList.toggle('active', b.dataset.scope === themeScope);
    }
    themeBody.textContent = '';
    themeBody.appendChild(themeScope === 'app' ? buildAppPanel() : buildNotePanel());
  }

  // Opens on "This note" (the common case: styling what you're looking at);
  // "App" is one tab away. No note open → App.
  async function openThemeModal() {
    themeScope = currentNote ? 'note' : 'app';
    await refreshThemeContext();
    themeOverlay.classList.remove('hidden');
    renderThemeModal();
  }
  const closeThemeModal = () => themeOverlay.classList.add('hidden');

  themeBtn.addEventListener('click', openThemeModal);
  document.getElementById('theme-close-btn').addEventListener('click', closeThemeModal);
  themeOverlay.addEventListener('click', (e) => {
    if (e.target === themeOverlay) closeThemeModal();
  });
  themeTabs.addEventListener('click', (e) => {
    const b = e.target.closest('.theme-tab');
    if (!b) return;
    themeScope = b.dataset.scope;
    renderThemeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !themeOverlay.classList.contains('hidden')) closeThemeModal();
  });

  async function init() {
    net.render();
    listenForWorkerUpdate();
    const sess = await api.getSession();
    if (!sess.user) {
      loginAuth = sess.auth || loginAuth;
      showLogin();
      return;
    }
    currentUser = sess.user;
    widgetToken = sess.widgetToken || null;
    calendarToken = sess.calendarToken || null;
    calendarFetchedAt = sess.calendarFetchedAt || null;
    encPrefs = sess.encryption || null;
    phoneCountry = sess.phoneCountry || null;
    await loadEncKeyFromStore();
    accountBtn.title = `Signed in as ${currentUser.email}`;
    loadThemePrefsLocal();
    applyScreenTheme();
    syncThemePrefs(); // background; the cached prefs already painted the first frame
    // A cold load landing on `#123` (a widget tap, the agenda, a shared or
    // magic-link URL — anything that opens a fresh tab/instance rather than
    // reusing an already-running one) only ever fires 'hashchange' on a
    // *later* change, never for the hash already present at load — so without
    // the check below, a fresh instance always showed whatever tab the server
    // last had active instead of the note that was actually tapped. Captured
    // here, before refreshFromTabs below has a chance to overwrite it first
    // (it ends by calling setHash() for whatever tab it restores).
    const deepLinkHashId = hashNoteId();
    try {
      await loadIdmap();
      await loadRidmap();
      await refreshPending();
      await reconcileDirty();
      allNotesCache = await api.listNotes();
      await syncLinks();
      const tabsList = await api.listTabs();
      await refreshFromTabs(tabsList);
      if (deepLinkHashId && deepLinkHashId !== currentId) await goTo(deepLinkHashId, 'hash');
      await checkAlarms({ nudge: true });
      warmCache(); // background; never blocks first render
      sweepGeoEncryption(); // background; also catches up an account encrypted before this feature existed
      sweepContentEncryption(); // background; mail-in / imported / un-shared notes the server stored as plaintext
      flushPendingShares(); // background; share-sheet items parked by sw.js while offline
    } catch (err) {
      // Any unhandled throw in this chain (most likely an offline edge case)
      // used to leave the page stuck on the bare shell forever, nothing ever
      // rendered and no error surfaced. Log it and hand the user a way out —
      // the recurring timers below still get scheduled, so a retriable failure
      // (network) can also self-heal without a reload.
      console.error('init: failed partway through boot', err);
      showReloadBar("Couldn't finish loading — reload to try again.");
    }
    ensurePushSubscription();
    flushOutbox();
    setInterval(() => checkAlarms(), 30000);
    setInterval(() => flushOutbox(), 30000);
    // Re-check the moment the app is foregrounded again — a backgrounded PWA's
    // timers are throttled, so an alarm that came due while away rings now.
    // `nudge: true` here too — maybeShowNudgeToast's own per-note cooldown
    // (not a session flag any more) is what actually rate-limits it.
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        checkAlarms({ nudge: true });
        flushOutbox();
      }
    });
    handleDeepLink();
    consumeOpenedFiles();
    syncCompanionManifest();
    offerRestoreUndo();
    warnDesktopSiteMode();
  }

  // Right after a backup restore reloads the page: the restore's own undo.
  function offerRestoreUndo() {
    let id = null;
    try {
      id = sessionStorage.getItem('nico-restore-undo');
      sessionStorage.removeItem('nico-restore-undo');
    } catch {}
    if (id && id !== 'undefined' && id !== 'null') undoToast('Backup restored', Number(id));
  }

  // Deep links into a fresh load:
  //   /?d=agenda | /?d=insights  — from a digest notification / its web page
  //   /?compose=1                — the manifest "New note" shortcut / widget ＋
  //   /?preview=1#<id>           — open straight into the fullscreen preview of
  //                                whatever note the URL centers on (the
  //                                #<id> itself is handled separately, by
  //                                init()'s own cold-boot hash check, which
  //                                runs first and always centers the grid on
  //                                it regardless of this flag) — the Android
  //                                widget's centre-cell tap uses this so
  //                                landing on the grid re-centered isn't
  //                                mistaken for nothing having happened.
  //   a `nico_share` cookie      — text handed over by POST /share while logged
  //                                out (see server/routes/share.js)
  //   /?shared=queued            — sw.js parked an offline share (flushPendingShares)
  //   /?shared=nofile[&name=]    — a share whose file never arrived, only its
  //                                name (server/routes/share.js); offer the
  //                                picker's file chooser instead
  //   /?d=integrate              — "Add phone alarm"'s fallback when the Android
  //                                companion app isn't installed (alarmIntentUrl)
  // Consume whatever we act on so a reload is clean.
  function handleDeepLink() {
    const params = new URLSearchParams(location.search);
    const d = params.get('d');
    const handledD = d === 'agenda' || d === 'insights' || d === 'integrate';
    const sharedQueued = params.get('shared') === 'queued';
    const sharedNoFile = params.get('shared') === 'nofile';
    const wantsCompose = params.get('compose') === '1';
    const isFresh = params.get('fresh') === '1';
    const wantsBegin = params.get('ob') === 'begin';
    const wantsPreview = params.get('preview') === '1';
    const shared = consumePendingShare();
    // /?space=<id> — the invite-accept redirect (GET /api/shares/invites/accept)
    // lands here.
    const spaceParam = params.get('space');
    const wantsSpace = spaceParam != null && spaceParam !== 'invalid';
    // /?note=<id> — a link from appsystem's customer card (a contact's note)
    const noteParam = Number(params.get('note'));
    const wantsNote = Number.isInteger(noteParam) && noteParam > 0;
    if (spaceParam === 'invalid') toast('That invite link is invalid or has expired.');

    if (
      !handledD && !wantsCompose && !isFresh && !wantsBegin && !wantsPreview && !shared && !spaceParam && !wantsNote &&
      !sharedQueued && !sharedNoFile
    )
      return;

    const url = new URL(location.href);
    if (handledD) url.searchParams.delete('d');
    if (wantsCompose) url.searchParams.delete('compose');
    if (isFresh) url.searchParams.delete('fresh');
    if (wantsBegin) url.searchParams.delete('ob');
    if (wantsPreview) url.searchParams.delete('preview');
    if (spaceParam != null) url.searchParams.delete('space');
    if (wantsNote) url.searchParams.delete('note');
    if (sharedQueued || sharedNoFile) {
      url.searchParams.delete('shared');
      url.searchParams.delete('name');
    }
    history.replaceState(null, '', url.pathname + url.search + url.hash);

    if (d === 'agenda') openAgenda();
    else if (d === 'insights') openInsights();
    else if (d === 'integrate') {
      accountBtn.click();
      showSettingsSection('integrate');
      toast('Phone alarms need the Android companion app — download it below.', { duration: 6000 });
    }
    if (sharedQueued) toast("You're offline — the shared item will be added once you're back online.", { duration: 5000 });
    if (sharedNoFile) offerSharedFilePick(params.get('name'));

    if (wantsSpace) switchSpace(Number(spaceParam));
    else if (wantsNote) jumpTo(noteParam, 'from-link');
    else if (shared) createSharedNote(shared);
    else if (wantsCompose) openPicker({ standalone: true });
    else if (isFresh || wantsPreview) openNoteFullscreen('preview');
    else if (wantsBegin) {
      // A link clicked inside a note's own content (Skip-the-intro or the
      // tour's closing state) — see server/onboarding.js. Reload rather than
      // hand-patch every client cache, same call the restore flow makes
      // after replacing all account data wholesale.
      api.onboardingBegin().finally(() => location.reload());
    }
  }

  // With the companion APK (se.iaai.notes) on this phone, its own "Notes"
  // share / "Open with" entry replaces ours (Chrome can lose a shared file on
  // the way to a web app): link the manifest variant without share_target /
  // file_handlers, and back again once the APK is gone. Remembered for the
  // inline script in index.html, so the right manifest is linked from the
  // first byte; Chrome rewrites the installed app on its next manifest check.
  async function syncCompanionManifest() {
    if (!navigator.getInstalledRelatedApps) return;
    let has = false;
    try {
      has = (await navigator.getInstalledRelatedApps()).some((a) => a.id === 'se.iaai.notes');
    } catch {
      return;
    }
    try {
      if (has) localStorage.setItem('nico-companion', '1');
      else localStorage.removeItem('nico-companion');
    } catch {
      /* storage blocked — the swap below still holds for this page */
    }
    const link = document.getElementById('manifest-link');
    const href = has ? '/manifest-companion.webmanifest' : '/manifest.webmanifest';
    if (link && link.getAttribute('href') !== href) link.setAttribute('href', href);
  }

  // "Open with" (manifest `file_handlers`, action /?opened=1): the files come
  // through the launch queue, not the URL. They go to the same POST /share as
  // the share sheet, so a file becomes the same note either way (one file =
  // its own image/audio/contact/file note, several = one .zip note).
  function consumeOpenedFiles() {
    if (new URLSearchParams(location.search).has('opened')) {
      const url = new URL(location.href);
      url.searchParams.delete('opened');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
    if (!('launchQueue' in window)) return;
    window.launchQueue.setConsumer(async (params) => {
      if (!params.files || !params.files.length) return;
      if (!navigator.onLine) {
        toast("You're offline — open the file again once you're back online.", { duration: 5000 });
        return;
      }
      const saved = savingToast();
      try {
        const fd = new FormData();
        for (const handle of params.files) fd.append('media', await handle.getFile());
        const res = await fetch('/share?json=1', { method: 'POST', body: fd });
        const body = await res.json().catch(() => ({}));
        if (!res.ok || body.id == null) throw new Error(body.error || `HTTP ${res.status}`);
        saved();
        allNotesCache = await api.listNotes();
        await goTo(body.id, 'new');
        toast('Saved as a note');
      } catch (e) {
        saved();
        toast(`Couldn't save the file: ${e.message}`);
      }
    });
  }

  // The phone handed over a share without its file (just the name, if that).
  // The dialog's button is a fresh tap, so the file chooser may open from it.
  async function offerSharedFilePick(name) {
    const what = name ? `"${name}"` : 'the file';
    const ok = await confirmDialog(
      `The share arrived without ${what} itself, so nothing was saved. Choose it here to add it as a note.`,
      { confirmLabel: 'Choose file' }
    );
    if (!ok) return;
    openPicker({ standalone: true });
    pickerStyleRow.querySelector('.picker-style-btn[data-style="file"]').click();
    pickerFileInput.click();
  }

  // Read + clear the `nico_share` cookie left by a logged-out POST /share.
  function consumePendingShare() {
    const m = document.cookie.match(/(?:^|;\s*)nico_share=([^;]*)/);
    if (!m) return null;
    document.cookie = 'nico_share=; Max-Age=0; path=/';
    try {
      const data = JSON.parse(decodeURIComponent(m[1]));
      if (data && (data.title || data.content)) return data;
    } catch {
      /* malformed stash — ignore */
    }
    return null;
  }

  async function createSharedNote({ title, content }) {
    try {
      const note = await api.createNote({
        title: (title || 'Shared note').slice(0, 200),
        content: content || '',
      });
      allNotesCache = await api.listNotes();
      renderPinbar();
      await refreshFromTabs(await api.openTab(note.id));
      undoToast('Saved shared note', note.historyId);
    } catch {
      toast('Could not save the shared note.');
    }
  }

  // Share-sheet items made while offline: sw.js parks each share-target POST
  // body in the 'nico-pending-shares' cache; replay them oldest first to
  // POST /share?json=1. Network failure / 5xx / 401 stops and keeps the rest
  // for the next try (app open, reconnect); any other 4xx will never succeed,
  // so that item is dropped.
  let shareFlushing = false;
  async function flushPendingShares() {
    if (shareFlushing || !navigator.onLine || !currentUser || !('caches' in window)) return;
    shareFlushing = true;
    let made = 0;
    let lastId = null;
    try {
      if (!(await caches.has('nico-pending-shares'))) return;
      const cache = await caches.open('nico-pending-shares');
      const keys = (await cache.keys()).sort((a, b) => a.url.localeCompare(b.url));
      for (const req of keys) {
        const saved = await cache.match(req);
        if (!saved) continue;
        let res;
        try {
          res = await fetch('/share?json=1', {
            method: 'POST',
            headers: { 'Content-Type': saved.headers.get('Content-Type') || '' },
            body: await saved.blob(),
          });
        } catch {
          break;
        }
        if (res.status >= 500 || res.status === 401) break;
        await cache.delete(req);
        if (res.ok) {
          made += 1;
          lastId = (await res.json().catch(() => ({}))).id || lastId;
        }
      }
    } catch {
      /* Cache Storage unavailable — nothing to replay */
    } finally {
      shareFlushing = false;
    }
    if (!made) return;
    allNotesCache = await api.listNotes();
    renderPinbar();
    sweepContentEncryption();
    const msg = made === 1 ? 'Added the item you shared while offline' : `Added ${made} items you shared while offline`;
    if (lastId) toast(msg, { duration: 6000, onClick: () => goTo(lastId, 'share') });
    else toast(`${msg}.`);
  }

  function renderEmptyState() {
    grid.innerHTML = '';
    const div = document.createElement('div');
    div.className = 'empty-state';
    div.innerHTML = `<button id="first-note-btn">Create your first note</button>`;
    grid.appendChild(div);
    document.getElementById('first-note-btn').addEventListener('click', () => openPicker());
  }

  // An attachment note created offline stores its file in the `blobs` store and
  // carries a "blob-pending:<key>" path until it uploads. Resolve it to a URL
  // usable as-is (a same-origin path, or an object URL for the in-memory blob).
  // Offline (and not blob-pending), skip the network and go straight to
  // whatever warmAttachmentCache() has already downloaded into `assets` —
  // null if this file was never opened before and fell outside the cache
  // budget, which callers turn into a "not available offline" notice.
  function resolveMediaUrl(path) {
    const m = /^blob-pending:(.+)$/.exec(path || '');
    if (m) {
      if (!store) return Promise.resolve(null);
      return store
        .get('blobs', m[1])
        .then((rec) => (rec && rec.blob ? URL.createObjectURL(rec.blob) : null))
        .catch(() => null);
    }
    if (!path) return Promise.resolve(null);
    if (navigator.onLine) return Promise.resolve(path);
    if (!store) return Promise.resolve(null);
    return store
      .get('assets', path)
      .then((rec) => (rec && rec.blob ? URL.createObjectURL(rec.blob) : null))
      .catch(() => null);
  }

  // A blob: URL is same-origin with this page, so an SVG opened *top-level*
  // from one would run its own script as the app — the scriptless sandbox CSP
  // the server puts on /uploads can't reach a blob. So offline (the only time
  // resolveMediaUrl hands back a blob) an SVG is shown in the <img>, where no
  // browser runs script, but never linked anywhere a new tab could land.
  function topLevelMediaUrl(path, url) {
    if (url && url.startsWith('blob:') && /\.svg$/i.test(path || '')) return null;
    return url;
  }

  function setMediaSrc(el, path, onMissing) {
    resolveMediaUrl(path).then((url) => {
      if (url) el.src = url;
      else if (onMissing) onMissing();
    });
  }

  // Small muted "can't show this offline" stand-in for a missing image/audio/
  // download — same treatment everywhere a resolveMediaUrl() comes back null.
  function mediaUnavailableNotice(label) {
    const span = document.createElement('span');
    span.className = 'center-attachment-unavailable';
    span.textContent = label || '📵 Not available offline';
    return span;
  }

  // Suggested filename for a downloaded attachment: the note's title, sanitized,
  // with the uploaded file's real extension appended (from the stored path —
  // never the client-supplied name, see upload-config.js) unless it's already there.
  function attachmentFilename(note) {
    const ext = (/\.[A-Za-z0-9]{1,8}$/.exec(note.attachment_path || '') || [''])[0];
    const base = (note.title || 'attachment').replace(/[^\w.\- ]+/g, '_').trim() || 'attachment';
    return ext && !base.toLowerCase().endsWith(ext.toLowerCase()) ? base + ext : base;
  }

  // A small "⬇ Download" link, forcing save-as instead of navigating — resolves
  // blob-pending (not-yet-synced offline) attachments the same as the preview.
  // `label` overrides the default "⬇ Download" text (the file type shows its name).
  function buildDownloadLink(note, label) {
    const link = document.createElement('a');
    link.className = 'center-attachment-file center-attachment-download';
    link.textContent = label || '⬇ Download';
    link.download = attachmentFilename(note);
    link.href = '#';
    resolveMediaUrl(note.attachment_path).then((url) => {
      if (url) {
        link.href = url;
        return;
      }
      link.removeAttribute('href');
      link.removeAttribute('download');
      link.classList.add('center-attachment-unavailable');
      link.textContent = `${label || '⬇ Download'} — not available offline`;
      link.addEventListener('click', (e) => e.preventDefault());
    });
    return link;
  }

  // Renders the type-specific payload of an attachment note (image/audio/contact/app).
  // `compact` (the grid center cell) caps it at one button — tap-to-view/play
  // stays, but "extra" actions like Download drop out; the fullscreen editor
  // passes nothing and gets the full set.
  // `editable` (the fullscreen editor only) adds an inline ✏️ Edit to a
  // contact card — see buildContactEditForm.
  function buildAttachmentPreview(note, { compact = false, editable = false } = {}) {
    if (note.type === 'image' && note.attachment_path) {
      // Wrap the image in a link (`display: contents` in CSS, so the <img>
      // stays the actual flex item — see style.css) so a click opens the
      // full-size original in the in-app lightbox (not `target="_blank"`,
      // which in a standalone/installed PWA can open a bare window with no
      // way back — see openImageLightbox). The href still resolves, so
      // middle-click / long-press / "open in new tab" keep working normally.
      const frag = document.createDocumentFragment();
      const viewLink = document.createElement('a');
      viewLink.className = 'center-attachment-image-link';
      viewLink.title = 'Open full size';
      viewLink.href = '#';
      const img = document.createElement('img');
      img.className = 'center-attachment-image';
      img.alt = note.title;
      viewLink.appendChild(img);
      frag.appendChild(viewLink);
      let resolvedUrl = null;
      resolveMediaUrl(note.attachment_path).then((url) => {
        if (url) {
          img.src = url;
          const navUrl = topLevelMediaUrl(note.attachment_path, url);
          if (navUrl) viewLink.href = navUrl;
          resolvedUrl = url;
        } else {
          viewLink.replaceWith(mediaUnavailableNotice('🖼 Not available offline'));
        }
      });
      viewLink.addEventListener('click', (e) => {
        if (!resolvedUrl) return;
        e.preventDefault();
        openImageLightbox(resolvedUrl, note.title, note);
      });
      if (!compact) {
        const download = buildDownloadLink(note);
        if (editable) {
          // Same element + classes as Download, so they look the same.
          const action = (label, onClick) => {
            const a = document.createElement('a');
            a.className = 'center-attachment-file center-attachment-download';
            a.href = '#';
            a.textContent = label;
            a.addEventListener('click', (e) => {
              e.preventDefault();
              onClick(a);
            });
            return a;
          };
          const row = document.createElement('div');
          row.className = 'center-attachment-actions';
          row.append(download);
          // Not a GIF (the canvas would keep only its first frame) and not an
          // SVG (cropping would replace the vector with a small raster).
          if (!/\.(gif|svg)$/i.test(note.attachment_path)) {
            row.append(action('✂️ Crop / rotate', () => cropAttachmentImage(note)));
          }
          row.append(action('🔎 Read text', (a) => ocrAttachmentImage(note, a)));
          frag.appendChild(row);
        } else {
          frag.appendChild(download);
        }
      }
      return frag;
    }
    if (note.type === 'audio' && note.attachment_path) {
      const frag = document.createDocumentFragment();
      const audio = document.createElement('audio');
      audio.className = 'center-attachment-audio';
      audio.controls = true;
      setMediaSrc(audio, note.attachment_path, () =>
        audio.replaceWith(mediaUnavailableNotice('🔊 Not available offline'))
      );
      frag.appendChild(audio);
      if (!compact) frag.appendChild(buildDownloadLink(note));
      return frag;
    }
    if (note.type === 'file' && note.attachment_path) {
      return buildDownloadLink(note, `📎 ${note.title || 'Download file'}`);
    }
    if (note.type === 'contact' && note.attachment_path) {
      let contact;
      try {
        contact = JSON.parse(note.attachment_path);
      } catch {
        return null;
      }
      const box = document.createElement('div');
      box.className = 'center-attachment-contact';
      if (contact.phone) {
        const tel = document.createElement('a');
        tel.href = `tel:${contact.phone}`;
        tel.textContent = `📞 ${contact.phone}`;
        box.appendChild(tel);
      }
      // Compact (grid) view: the call button above already covers the one
      // thing worth a tap at a glance — email and vcard-import are fullscreen-only.
      if (compact) return box.childElementCount ? box : null;
      if (contact.email) {
        const mail = document.createElement('a');
        mail.href = `mailto:${contact.email}`;
        mail.textContent = `✉️ ${contact.email}`;
        box.appendChild(mail);
      }

      const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${contact.name || note.title}`,
        contact.phone ? `TEL:${contact.phone}` : '',
        contact.email ? `EMAIL:${contact.email}` : '',
        'END:VCARD',
      ].filter(Boolean).join('\n');
      const vcardLink = document.createElement('a');
      vcardLink.href = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;
      vcardLink.download = `${(contact.name || note.title || 'contact').replace(/[^\w.-]+/g, '_')}.vcf`;
      vcardLink.textContent = '📇 Open in Contacts';
      box.appendChild(vcardLink);

      if (editable) {
        const editBtn = document.createElement('a');
        editBtn.href = '#';
        editBtn.textContent = '✏️ Edit';
        editBtn.addEventListener('click', (e) => {
          e.preventDefault();
          box.replaceWith(buildContactEditForm(note, contact));
        });
        box.appendChild(editBtn);
      }

      return box;
    }
    if (note.type === 'app' && note.attachment_path) {
      const box = document.createElement('div');
      box.className = 'center-attachment-link';
      const link = document.createElement('a');
      link.className = 'center-attachment-app';
      link.href = note.attachment_path;
      link.textContent = '🔗 Open';
      const url = document.createElement('span');
      url.className = 'center-attachment-link-url';
      url.textContent = note.attachment_path;
      box.append(link, url);
      return box;
    }
    return null;
  }

  // Inline name/phone/email form that replaces a contact card in place. Saves
  // through the same PUT /:id/attachment route as the picker's 'attach' mode
  // (so it's undoable as an 'attach' history entry, and online-only). A title
  // still equal to the old contact name follows the rename; a custom one stays.
  function buildContactEditForm(note, contact) {
    const form = document.createElement('form');
    form.className = 'center-attachment-contact-edit';
    // One labelled row per field: icon + caption above a full-width input.
    const field = (icon, caption, value, placeholder, type, autocomplete) => {
      const row = document.createElement('label');
      row.className = 'contact-edit-field';
      const cap = document.createElement('span');
      cap.className = 'contact-edit-caption';
      cap.textContent = `${icon} ${caption}`;
      const input = document.createElement('input');
      input.type = type;
      input.value = value || '';
      input.placeholder = placeholder;
      input.autocomplete = autocomplete;
      row.append(cap, input);
      form.appendChild(row);
      return input;
    };
    const name = field('👤', 'Name', contact.name, 'Full name', 'text', 'name');
    const phone = field('📞', 'Phone', contact.phone, 'Optional', 'tel', 'tel');
    attachPhoneNormalize(phone);
    const email = field('✉️', 'Email', contact.email, 'Optional', 'email', 'email');
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cancel.click();
      }
    });
    const actions = document.createElement('div');
    actions.className = 'center-attachment-contact-edit-actions';
    const save = document.createElement('button');
    save.type = 'submit';
    save.textContent = 'Save';
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'secondary';
    cancel.textContent = 'Cancel';
    actions.append(save, cancel);
    form.appendChild(actions);

    cancel.addEventListener('click', () => form.replaceWith(buildAttachmentPreview(note, { editable: true })));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newName = name.value.trim();
      if (!newName) {
        toast('Contact name is required.');
        name.focus();
        return;
      }
      const formData = new FormData();
      formData.set('type', 'contact');
      formData.set('contactName', newName);
      formData.set('contactPhone', Phone.normalize(phone.value, contactDial()));
      formData.set('contactEmail', email.value.trim());
      if (note.title === (contact.name || '')) formData.set('title', newName);
      save.disabled = true;
      try {
        const updated = await api.setNoteAttachment(note.id, formData);
        if (updated.id === currentId) currentNote = updated;
        undoToast('Contact saved', updated.historyId);
        await afterAttach();
      } catch (err) {
        if (err.httpStatus) toast(err.message || "Couldn't save the contact.");
        save.disabled = false;
      }
    });
    setTimeout(() => name.focus(), 0);
    return form;
  }

  // Small metadata line: when the note was created, where (GPS), and — if it
  // was spawned from another note (e.g. an attachment) — a link back to it.
  function buildMetaLine(note) {
    const line = document.createElement('div');
    line.className = 'center-meta';

    const parts = [];

    const time = document.createElement('span');
    time.textContent = `🕒 ${new Date(note.created_at).toLocaleString()}`;
    parts.push(time);

    if (note.lat != null && note.lon != null) {
      const gps = document.createElement('a');
      gps.href = `https://maps.google.com/?q=${note.lat},${note.lon}`;
      gps.target = '_blank';
      gps.rel = 'noopener';
      gps.textContent = `📍 ${note.lat.toFixed(5)}, ${note.lon.toFixed(5)}`;
      parts.push(gps);
    }

    if (!accountWideEncryption() && noteLocked(note.id, note)) {
      const lock = document.createElement('span');
      lock.textContent = '🔒 encrypted';
      lock.title = 'Only this note’s text is encrypted; its title is not. Long-press the note to remove it.';
      parts.push(lock);
    }

    if (note.created_from_note_id) {
      const source = allNotesCache.find((n) => n.id === note.created_from_note_id);
      const from = document.createElement('a');
      // A real `#<id>` href (same as a wikilink), so hover / copy link /
      // open-in-new-tab point at the note rather than a bare '#'.
      from.href = `#${note.created_from_note_id}`;
      from.textContent = `⤴ from ${source ? source.title : `note #${note.created_from_note_id}`}`;
      from.addEventListener('click', (e) => {
        e.preventDefault();
        // Close the fullscreen editor first, else navigation happens behind it.
        if (!noteOverlay.classList.contains('hidden')) closeNoteFullscreen();
        jumpTo(note.created_from_note_id, 'from-link');
      });
      parts.push(from);
    }

    parts.forEach((p, i) => {
      if (i > 0) line.appendChild(document.createTextNode(' · '));
      line.appendChild(p);
    });

    return line;
  }

  // How long a press-and-hold has to last, with no drag, to count as a
  // long-press rather than a tap — shared by attachCardDrag's card long-
  // press and attachLongPress's plain-element one below.
  const LONG_PRESS_MS = 500;

  // Minimal press-and-hold detector for elements that don't otherwise
  // handle pointer events (the >8-links overflow list's rows — cards use
  // attachCardDrag's own integrated version instead, since they already
  // own the full pointer lifecycle for drag-to-rehome). Swallows the
  // synthetic click a long-press would otherwise also fire, same trick
  // attachCardDrag uses for a completed drag.
  //
  // A `contextmenu` event (desktop right-click, or the browser's own long-press
  // menu on a touch screen) opens the same callback and never the browser's
  // menu; `firedAt` keeps a touch long-press from opening it twice when the
  // browser's contextmenu lands just after our own timer.
  function attachLongPress(el, callback) {
    let timer = null;
    let fired = false;
    let firedAt = 0;
    let startX = 0;
    let startY = 0;
    const cancel = () => {
      clearTimeout(timer);
      timer = null;
    };
    el.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || (e.button != null && e.button > 0)) return;
      fired = false;
      startX = e.clientX;
      startY = e.clientY;
      timer = setTimeout(() => {
        fired = true;
        firedAt = Date.now();
        callback(e.clientX, e.clientY);
      }, LONG_PRESS_MS);
    });
    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (Date.now() - firedAt < 1000) return;
      const pressing = timer != null;
      cancel();
      if (pressing) fired = true; // touch: swallow the click its pointerup ends with
      firedAt = Date.now();
      callback(e.clientX, e.clientY);
    });
    el.addEventListener('pointermove', (e) => {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > DRAG_THRESHOLD) cancel();
    });
    el.addEventListener('pointerup', () => {
      cancel();
      if (fired) {
        const swallow = (ev) => {
          ev.stopPropagation();
          ev.preventDefault();
        };
        document.addEventListener('click', swallow, true);
        setTimeout(() => document.removeEventListener('click', swallow, true), 60);
      }
    });
    el.addEventListener('pointercancel', cancel);
    el.addEventListener('pointerleave', cancel);
  }

  // The relationship a link (as seen from the centered note) currently
  // reads as, from the same signals server/hierarchy.js's buildRootedTree
  // looks at: an explicit links.kind='cross' always wins; otherwise
  // 'child' when the OTHER note's created_from_note_id points at CENTER
  // (other is center's child), 'parent' when CENTER's created_from_note_id
  // points at OTHER (the reverse — other is center's parent); these two
  // are mutually exclusive by construction (a note has exactly one
  // created_from_note_id, so at most one direction can ever be true for a
  // given link) — never both, which is exactly what "only one can be
  // child" means.
  //
  // Nothing recorded either way doesn't mean nothing to show: the server
  // already guesses a direction for these (the same "probable parent" rules
  // as GET /notes/:id/neighbors and buildHierarchy) — parentNeighbor *is*
  // that guess for the parent direction (computeNeighbors returns it
  // pre-picked, so no extra lookup), and hierarchyParents (the graph-wide
  // version of the same guess, fetched by refreshThemeContext — the
  // personal graph or, while viewing a shared space, that space's own
  // scoped hierarchy) answers it for the child direction: other reads as
  // center's guessed child when the wider hierarchy separately arrived at
  // center as *other's* parent. 'auto-parent'/'auto-child' for those; when
  // even the guess has no direction to offer (a genuine cross-link between
  // two independently-rooted areas — the only remaining case, now that
  // server/hierarchy.js's guessLinkKind and buildHierarchy both resolve
  // every other link to some direction), 'auto-cross' — never an
  // unlabelled, meaningless "unmarked" state (no ⚙ gear; the three real
  // relations, explicit or guessed, are the only outcomes a user should
  // ever see here). `other` needs `.id`, `.created_from_note_id` and
  // `.link_kind` — present on both a neighbor row and an allLinks row
  // (server/neighbors.js includes all three in each).
  function linkRelationOf(other) {
    if (other.link_kind === 'cross') return 'cross';
    if (other.created_from_note_id === currentId) return 'child';
    if (currentNote && currentNote.created_from_note_id === other.id) return 'parent';
    if (parentNeighbor && parentNeighbor.id === other.id) return 'auto-parent';
    if (hierarchyParents[String(other.id)] === currentId) return 'auto-child';
    return 'auto-cross';
  }
  // ⤵ other hangs off center (center is the parent); ⤴ the reverse (other
  // is center's parent) — deliberately not the previous 👶, which gave
  // both directions the same icon and made an actual parent-child pair
  // look symmetric ("both children of each other") instead of directional.
  // The guessed variants reuse the same arrows (still directional, still
  // useful) rather than a separate glyph — dimmed instead via the button's
  // `is-guessed` class (see makeNeighborCell/buildLinksPanel) so a guess
  // never reads as visually identical to something the user actually set.
  const RELATION_ICON = {
    child: '⤵',
    parent: '⤴',
    cross: '⇄',
    'auto-child': '⤵',
    'auto-parent': '⤴',
    'auto-cross': '⇄',
  };
  const RELATION_LABEL = {
    child: 'child',
    parent: 'parent',
    cross: 'cross-reference',
    'auto-child': 'probable child',
    'auto-parent': 'probable parent',
    'auto-cross': 'probable cross-reference',
  };

  // Done-cascade: before a status change, offer to carry it to sub-notes.
  // Resolves to an array of note ids to pass as setStatus's `cascade` (empty
  // = just this note), or null if the user cancelled the whole change.
  //  - Closing (→ done): every still-open note under this one in the
  //    inferred hierarchy (hierarchyParents — the same map the relation
  //    icons use, personal or space-scoped). A row is pre-ticked only when
  //    every link from here down to it is explicit (created_from_note_id);
  //    guessed ones start unticked and carry a "Not a child" button that
  //    marks that link a cross-reference (setLinkRelation 'cross'), which
  //    also fixes the guess for good. Ticking/unticking a row does the same
  //    to everything under it.
  //  - Reopening (done → anything but deleted): the notes that were closed
  //    *with* this one (done_with_note_id) and are still done — all ticked;
  //    each goes back to its own earlier status, not this note's new one.
  // No dialog at all when there's nothing to offer.
  async function openStatusCascadeDialog(note, from, to) {
    const rowById = new Map(allNotesCache.map((n) => [n.id, n]));
    let rows = [];
    let mode;
    if (to === 'done' && from !== 'done') {
      mode = 'close';
      const childrenOf = new Map();
      for (const [cid, pid] of Object.entries(hierarchyParents)) {
        if (!childrenOf.has(pid)) childrenOf.set(pid, []);
        childrenOf.get(pid).push(Number(cid));
      }
      const seen = new Set([note.id]);
      const walk = (pid, depth, explicitChain) => {
        const kids = (childrenOf.get(pid) || [])
          .map((id) => rowById.get(id))
          .filter((n) => n && !seen.has(n.id))
          .sort((a, b) => String(a.title).localeCompare(String(b.title)));
        for (const n of kids) {
          seen.add(n.id);
          const explicit = explicitChain && n.created_from_note_id === pid;
          const open = n.status !== 'done' && n.status !== 'deleted';
          // A done note isn't offered, but whatever's still open under it is.
          if (open) rows.push({ note: n, parentId: pid, depth, explicit, checked: explicit });
          walk(n.id, open ? depth + 1 : depth, explicit);
        }
      };
      walk(note.id, 0, true);
    } else if (from === 'done' && to !== 'done' && to !== 'deleted') {
      mode = 'reopen';
      rows = allNotesCache
        .filter((n) => n.done_with_note_id === note.id && n.status === 'done')
        .map((n) => ({ note: n, parentId: null, depth: 0, explicit: true, checked: true }));
    }
    if (!rows.length) return [];

    return new Promise((resolve) => {
      const overlay = document.createElement('div');
      overlay.className = 'overlay';
      const box = document.createElement('div');
      box.className = 'picker cascade-dialog';
      const h = document.createElement('h2');
      h.textContent = mode === 'close' ? 'Also mark these done?' : 'Also reopen these?';
      const msg = document.createElement('p');
      msg.className = 'confirm-message';
      msg.textContent =
        mode === 'close'
          ? `Open notes under “${note.title}”. Guessed sub-notes start unticked.`
          : `These were marked done together with “${note.title}”. Each goes back to the status it had before.`;
      const list = document.createElement('div');
      list.className = 'cascade-list';
      const okBtn = document.createElement('button');
      const justBtn = document.createElement('button');
      justBtn.className = 'secondary';
      justBtn.textContent = 'Just this note';
      const cancelBtn = document.createElement('button');
      cancelBtn.className = 'secondary';
      cancelBtn.textContent = 'Cancel';

      // Everything under rows[i] (rows are in depth-first order).
      const subtreeOf = (i) => {
        const out = [];
        for (let j = i + 1; j < rows.length && rows[j].depth > rows[i].depth; j++) out.push(j);
        return out;
      };
      const draw = () => {
        list.replaceChildren();
        rows.forEach((r, i) => {
          const row = document.createElement('label');
          row.className = 'cascade-row' + (r.explicit ? '' : ' is-guessed');
          row.style.paddingLeft = `${r.depth * 1.1}rem`;
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = r.checked;
          cb.addEventListener('change', () => {
            r.checked = cb.checked;
            for (const j of subtreeOf(i)) rows[j].checked = cb.checked;
            draw();
          });
          const title = document.createElement('span');
          title.className = 'cascade-title';
          const st = r.note.status !== 'active' && mode === 'close' ? ` (${r.note.status})` : '';
          title.textContent = (r.note.title || 'Untitled') + st;
          row.append(cb, title);
          if (!r.explicit) {
            const tag = document.createElement('span');
            tag.className = 'cascade-guess';
            tag.textContent = 'guessed';
            const notChild = document.createElement('button');
            notChild.type = 'button';
            notChild.className = 'secondary cascade-notchild';
            notChild.textContent = 'Not a child';
            notChild.title = 'Mark this connection as a cross-reference, not parent → child';
            notChild.addEventListener('click', async (e) => {
              e.preventDefault();
              notChild.disabled = true;
              try {
                await api.setLinkRelation(r.parentId, r.note.id, 'cross');
                const drop = new Set([i, ...subtreeOf(i)]);
                rows = rows.filter((_, j) => !drop.has(j));
                if (!rows.length) return done([]);
                draw();
              } catch (err) {
                notChild.disabled = false;
                toast(err.message || "Couldn't update that connection.");
              }
            });
            row.append(tag, notChild);
          }
          list.appendChild(row);
        });
        const n = rows.filter((r) => r.checked).length;
        okBtn.textContent = mode === 'close' ? `Mark ${n + 1} done` : `Reopen ${n + 1}`;
      };

      const actions = document.createElement('div');
      actions.className = 'picker-actions';
      actions.append(okBtn, justBtn, cancelBtn);
      box.append(h, msg, list, actions);
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      draw();

      const done = (val) => {
        overlay.remove();
        document.removeEventListener('keydown', onKey);
        resolve(val);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') done(null);
      };
      okBtn.addEventListener('click', () => done(rows.filter((r) => r.checked).map((r) => r.note.id)));
      justBtn.addEventListener('click', () => done([]));
      cancelBtn.addEventListener('click', () => done(null));
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) done(null);
      });
      document.addEventListener('keydown', onKey);
      okBtn.focus();
    });
  }

  // The "choose relationship" menu (server/links.js's setRelation) — "mark
  // `other`, as seen from `centerId`, as a child / a parent / a cross-
  // reference", plus "Remove connection" (a plain unlink — no separate ✕
  // button any more, this is the only place that action lives now).
  // Reachable from a card or an overflow-list row either by clicking its
  // single relation button, or by long-pressing the card/row itself (see
  // attachCardDrag/attachLongPress) — the same two trigger styles, so
  // touch users never have to hit a small target precisely.
  function openRelationMenu(anchor, centerId, other) {
    openActionMenu(anchor, relationMenuItems(centerId, other));
  }

  function relationMenuItems(centerId, other) {
    const current = linkRelationOf(other);
    const apply = async (relation) => {
      try {
        await api.setLinkRelation(centerId, other.id, relation);
        await loadNeighbors(currentId);
        await render();
        if (!noteOverlay.classList.contains('hidden')) renderNoteFullscreen();
      } catch (e) {
        toast(e.message || "Couldn't update that connection.");
      }
    };
    return [
      { label: '⤵ Mark as child', active: current === 'child', onClick: () => apply('child') },
      { label: '⤴ Mark as parent', active: current === 'parent', onClick: () => apply('parent') },
      { label: '⇄ Mark as cross-reference', active: current === 'cross', onClick: () => apply('cross') },
      {
        label: '✕ Remove connection',
        onClick: async () => {
          const r = await api.unlink(centerId, other.id);
          undoToast('Connection removed', r && r.historyId);
          await loadNeighbors(currentId);
          await refreshColorData();
          await render();
          if (!noteOverlay.classList.contains('hidden')) renderNoteFullscreen();
        },
      },
    ];
  }

  // Scrollable list of every note linked to the current one, each row a
  // click-to-open title plus one relation button (its icon reflects the
  // current child/cross/auto state — see linkRelationOf/RELATION_ICON) that
  // opens the same menu as a card's (child / cross-reference / remove).
  // Only shown in the fullscreen view, and only once the grid can no longer
  // surface every link (see LINK_LIST_THRESHOLD).
  function buildLinksPanel() {
    const panel = document.createElement('div');
    panel.className = 'center-links';

    const heading = document.createElement('div');
    heading.className = 'center-links-heading';
    heading.textContent = `Links (${allLinks.length})`;
    panel.appendChild(heading);

    const list = document.createElement('div');
    list.className = 'center-links-list';

    allLinks.forEach((link) => {
      const row = document.createElement('div');
      row.className = 'center-links-row' + (link.status === 'done' ? ' dimmed' : '');

      const name = document.createElement('button');
      name.className = 'center-links-name';
      const icon = TYPE_ICON[link.type];
      name.textContent = icon ? `${icon} ${link.title}` : link.title;
      name.title = link.title;
      name.addEventListener('click', () => {
        closeNoteFullscreen();
        goTo(link.id, 'link-list');
      });

      const relBtn = document.createElement('button');
      const relation = linkRelationOf(link);
      relBtn.className = 'center-links-relation' + (relation.startsWith('auto-') ? ' is-guessed' : '');
      relBtn.textContent = RELATION_ICON[relation];
      relBtn.title = `Link relationship (${RELATION_LABEL[relation]}) — tap to change`;
      relBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openRelationMenu(relBtn, currentId, link);
      });
      // A long press (or right-click) anywhere on the row opens the grid
      // card's full menu, connection section included.
      attachLongPress(row, () => openCardMenu(row, link));

      row.appendChild(name);
      row.appendChild(relBtn);
      list.appendChild(row);
    });

    panel.appendChild(list);
    return panel;
  }

  // Builds the editable UI for the fullscreen note view — attachment preview,
  // title + content with autosave, the meta line, and the pin / 🗑 delete / ✅
  // done footer. (The grid center cell renders a read-only version, not this.)
  // `onRerender` runs after a pin/done toggle; `afterDelete` after a soft-delete.
  // A mail-in note's email info (notes.mail JSON {from, to, date, subject,
  // forwarded?}): "✉ Sender · date" under the title, with ✕ (remove the
  // info; undoable) and the address as a reply button in the editor;
  // `readOnly` (the grid's centre card) = just the sender line.
  function parseMailInfo(raw) {
    if (!raw) return null;
    try {
      const m = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return m && typeof m.from === 'string' && m.from ? m : null;
    } catch {
      return null;
    }
  }

  function mailAddress(field) {
    const s = String(field || '');
    const m = /<([^<>\s@]+@[^<>\s@]+)>/.exec(s) || /([^\s<>"',;]+@[^\s<>"',;]+\.[^\s<>"',;]+)/.exec(s);
    return m ? m[1] : '';
  }

  function buildMailInfo(note, onRerender, { readOnly = false } = {}) {
    const info = parseMailInfo(note && note.mail);
    if (!info) return null;
    const row = document.createElement('div');
    row.className = 'mail-info';

    const addr = mailAddress(info.from);
    const name = info.from.replace(/<[^>]*>/, '').replace(/^["'\s]+|["'\s]+$/g, '') || addr || info.from;
    const when = /^\d{4}-\d\d-\d\dT/.test(info.date || '')
      ? new Date(info.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
      : info.date || '';
    const text = document.createElement('span');
    text.className = 'mail-info-text';
    text.textContent = `✉️ ${name}${when ? ` · ${when}` : ''}`;
    text.title = [
      `From: ${info.from}`,
      info.to ? `To: ${info.to}` : '',
      info.date ? `Date: ${info.date}` : '',
      info.subject ? `Subject: ${info.subject}` : '',
      info.forwarded ? '(forwarded to notes)' : '',
    ].filter(Boolean).join('\n');
    row.appendChild(text);
    if (readOnly) return row;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'mail-info-btn';
    remove.textContent = '✕';
    remove.title = 'Remove email info';
    remove.addEventListener('click', async () => {
      remove.disabled = true;
      try {
        const updated = await api.removeNoteMail(note.id);
        if (note.id === currentId) currentNote = { ...currentNote, mail: null };
        undoToast('Email info removed', updated.historyId);
        if (onRerender) await onRerender();
      } catch (e) {
        remove.disabled = false;
        toast(e.message || "Couldn't remove the email info.");
      }
    });
    row.appendChild(remove);

    // The sender's address as a button, like a contact card's email button —
    // a reply with "Re: <subject>" filled in.
    if (!addr) return row;
    const block = document.createElement('div');
    block.className = 'mail-info-block';
    const buttons = document.createElement('div');
    buttons.className = 'center-attachment-contact';
    const mail = document.createElement('a');
    mail.href = `mailto:${encodeURIComponent(addr).replace(/%40/g, '@')}?subject=${encodeURIComponent(
      `Re: ${info.subject || note.title || ''}`
    )}`;
    mail.textContent = `✉️ ${addr}`;
    mail.title = `Reply to ${addr}`;
    buttons.appendChild(mail);
    block.append(row, buttons);
    return block;
  }

  function buildNoteEditor({ onRerender, afterDelete, startPreview }) {
    const frag = document.createDocumentFragment();

    const preview = buildAttachmentPreview(currentNote, { editable: true });
    if (preview) frag.appendChild(preview);

    const title = document.createElement('input');
    title.className = 'center-title';
    title.value = currentNote.title;
    title.placeholder = 'Title';

    const status = document.createElement('span');
    status.className = 'save-status';
    status.textContent = '';

    // Offline and this note's full row was never cached (never opened before,
    // or created on another device since this one last synced): `content` is
    // simply absent, not empty. Editing blind would autosave that absence
    // over the real text once back online, so the title and text area go
    // read-only instead of showing a blank/garbled editor — pin/status/delete
    // below stay live since none of them touch content.
    const contentCached = currentNote.content != null;
    title.readOnly = !contentCached;

    const content = document.createElement('textarea');
    content.className = 'center-content' + (contentCached ? '' : ' offline-unavailable');
    content.value = contentCached ? currentNote.content : contentUnavailableMessage(false, currentNote);
    content.placeholder = 'Write here…';
    content.readOnly = !contentCached;

    function scheduleSave() {
      status.textContent = 'Saving…';
      clearTimeout(saveTimer);
      saveTimer = setTimeout(async () => {
        const updated = await api.updateNote(currentId, {
          title: title.value,
          content: content.value,
        });
        currentNote = updated;
        status.textContent = '';
        toast('Saved');
        allNotesCache = await api.listNotes();
        renderPinbar();

        const tabEntry = tabs.find((t) => t.id === activeTabId);
        if (tabEntry) {
          tabEntry.title = updated.title;
          renderTabbar();
        }
      }, 500);
    }

    // Everything below wires up actual editing — skipped entirely when the
    // text isn't cached, so there's no live listener that could autosave the
    // placeholder over real content once back online.
    if (contentCached) {
      title.addEventListener('input', scheduleSave);
      content.addEventListener('input', scheduleSave);

      attachWikiAutocomplete(content, {
        getCurrentId: () => currentId,
        onLinked: async () => {
          await loadNeighbors(currentId);
          await refreshColorData();
        },
      });

      // Inline images: paste or drop an image into the editor → upload it (no
      // graph node) and drop a `![](…)` at the caret. A placeholder marks the
      // spot while the upload is in flight.
      async function insertInlineImage(file) {
        if (!file || !file.type.startsWith('image/')) return;
        const tag = `![](uploading…#${Date.now().toString(36)})`;
        const pos = content.selectionStart;
        content.value = content.value.slice(0, pos) + tag + content.value.slice(content.selectionEnd);
        content.dispatchEvent(new Event('input'));
        try {
          const fd = new FormData();
          fd.set('inline', '1');
          fd.set('file', file, file.name || 'pasted.png');
          const res = await fetch(`/api/notes/${currentId}/attachments`, { method: 'POST', body: fd });
          const data = res.ok ? await res.json() : null;
          if (!data || !data.path) throw new Error('upload failed');
          content.value = content.value.replace(tag, `![](${data.path})`);
        } catch (e) {
          content.value = content.value.replace(tag, '');
          toast('Image upload failed.');
        }
        content.dispatchEvent(new Event('input'));
      }

      content.addEventListener('paste', (e) => {
        const pasted = e.clipboardData?.getData('text/plain') || '';
        const clean = unescapeMarkdown(pasted);
        if (clean !== pasted && ![...(e.clipboardData?.items || [])].some((it) => it.kind === 'file')) {
          e.preventDefault();
          // execCommand keeps the browser's native undo; fall back for browsers without it.
          if (!document.execCommand('insertText', false, clean)) {
            content.setRangeText(clean, content.selectionStart, content.selectionEnd, 'end');
            content.dispatchEvent(new Event('input'));
          }
          return;
        }
        const item = [...(e.clipboardData?.items || [])].find(
          (it) => it.kind === 'file' && it.type.startsWith('image/')
        );
        if (!item) return;
        e.preventDefault();
        insertInlineImage(item.getAsFile());
      });
      content.addEventListener('dragover', (e) => {
        if ([...(e.dataTransfer?.types || [])].includes('Files')) e.preventDefault();
      });
      content.addEventListener('drop', (e) => {
        const file = [...(e.dataTransfer?.files || [])].find((f) => f.type.startsWith('image/'));
        if (!file) return;
        e.preventDefault();
        insertInlineImage(file);
      });
    }

    // Markdown preview toggle. Checkboxes stay interactive in preview mode.
    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'md-preview-toggle secondary';
    previewBtn.textContent = '👁 Preview';

    const previewDiv = document.createElement('div');
    previewDiv.className = 'center-content markdown-body preview';
    previewDiv.hidden = true;

    let previewing = false;
    const paintPreview = () =>
      renderMarkdownInto(previewDiv, content.value, {
        selfId: currentId,
        onCreateWiki: createLinkedNote,
        onToggleTask: (idx) => {
          content.value = toggleTaskInSource(content.value, idx);
          paintPreview();
          scheduleSave();
        },
      });
    previewBtn.addEventListener('click', () => {
      previewing = !previewing;
      previewActive = previewing;
      if (previewing) paintPreview();
      previewDiv.hidden = !previewing;
      content.hidden = previewing;
      previewBtn.textContent = previewing ? '✏️ Edit' : '👁 Preview';
    });
    if (startPreview) {
      previewing = true;
      paintPreview();
      previewDiv.hidden = false;
      content.hidden = true;
      previewBtn.textContent = '✏️ Edit';
    }

    // 🔎 Read text lands here while this editor is open on the note, so it
    // goes through the same autosave as typing (and can't race it).
    if (contentCached) {
      editorAppend = {
        noteId: currentNote.id,
        el: content,
        // Saved right away, not debounced: closing the editor drops a
        // pending autosave (closeNoteFullscreen clears saveTimer).
        async append(text) {
          content.value = appendBlock(content.value, text);
          if (previewing) paintPreview();
          clearTimeout(saveTimer);
          currentNote = await api.updateNote(currentId, { title: title.value, content: content.value });
          allNotesCache = await api.listNotes();
        },
      };
    }

    frag.appendChild(title);
    const mailRow = buildMailInfo(currentNote, onRerender);
    if (mailRow) frag.appendChild(mailRow);
    frag.appendChild(previewBtn);
    frag.appendChild(content);
    frag.appendChild(previewDiv);

    if (linkCount > LINK_LIST_THRESHOLD) frag.appendChild(buildLinksPanel());

    // Center-cell status button — notes.status is one of four states: active
    // (no marker/"Normal") → waiting (blocked on something else, a GTD
    // "waiting for" — link it to whoever/whatever like any other note) → todo
    // (an open thing to do) → done. 'waiting' and 'todo' both surface in the
    // in-app agenda; only 'todo' (not 'waiting' — it isn't actionable yet) is
    // pushed/emailed by the digest. Only 'done' dims. A click opens a list of
    // all four (openActionMenu, same as the ➕ button) rather than stepping
    // through them one at a time.
    const STATUS_ORDER = ['active', 'waiting', 'todo', 'done'];
    const statusFace = {
      active: { icon: '○', label: 'Normal', cls: '' },
      waiting: { icon: '⏳', label: 'Waiting', cls: ' waiting' },
      todo: { icon: '📋', label: 'To-do', cls: ' todo' },
      done: { icon: '✅', label: 'Done', cls: ' active' },
    };
    const curStatus = statusFace[currentNote.status] ? currentNote.status : 'active';

    const footer = document.createElement('div');
    footer.className = 'center-footer';

    const actions = document.createElement('div');
    actions.className = 'footer-actions';

    const pinBtn = document.createElement('button');
    pinBtn.className = 'pin-btn' + (currentNote.pinned ? ' active' : '');
    pinBtn.textContent = '📌';
    pinBtn.title = currentNote.pinned ? 'Unpin note' : 'Pin note';
    pinBtn.setAttribute('aria-pressed', String(Boolean(currentNote.pinned)));

    const doneBtn = document.createElement('button');
    doneBtn.className = 'done-btn' + statusFace[curStatus].cls;
    doneBtn.textContent = statusFace[curStatus].icon;
    doneBtn.title = `Status: ${statusFace[curStatus].label} — tap to change`;
    doneBtn.setAttribute('aria-pressed', String(curStatus === 'done'));

    const alarmBtn = document.createElement('button');
    const hasAlarm = alarms.some((a) => a.noteId === currentId);
    alarmBtn.className = 'alarm-btn' + (hasAlarm ? ' active' : '');
    alarmBtn.textContent = '⏰';
    alarmBtn.title = hasAlarm ? 'Edit alarm' : 'Set alarm';
    alarmBtn.addEventListener('click', () => onAlarmButton(alarmBtn, currentNote));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '🗑️';
    deleteBtn.disabled = Boolean(currentNote.pinned);
    deleteBtn.title = currentNote.pinned ? 'Unpin before deleting' : 'Delete note';

    const addBtn = document.createElement('button');
    addBtn.className = 'add-link-btn';
    addBtn.textContent = '➕';
    addBtn.title = 'Create, attach, or connect';
    addBtn.addEventListener('click', () => {
      // Shared with the grid card menu's "Add" section — see noteAddItems.
      const open = async () => currentNote;
      openActionMenu(addBtn, noteAddItems({ anchor: () => addBtn, focus: open, full: open }));
    });

    // GTD context tags: no stored field — a tag is just an `@word` in the
    // note's own text (see server/agenda.js-style content scanning), so
    // there's nothing to keep in sync and the vocabulary is whatever you've
    // ever typed. This button is a convenience for reusing one instead of
    // typing it from scratch (and a nudge against spelling drift); typing
    // `@anything` directly works exactly the same with no button at all.
    const tagBtn = document.createElement('button');
    tagBtn.className = 'tag-btn';
    tagBtn.textContent = '🏷️';
    tagBtn.title = 'Add a context tag (e.g. @phone)';
    tagBtn.disabled = !contentCached;

    tagBtn.addEventListener('click', () => openTagModal((tag) => insertTagAt(content, tag)));

    actions.appendChild(addBtn);
    actions.appendChild(tagBtn);
    actions.appendChild(pinBtn);
    actions.appendChild(alarmBtn);
    actions.appendChild(deleteBtn);
    actions.appendChild(doneBtn);
    footer.appendChild(status);
    footer.appendChild(actions);

    pinBtn.addEventListener('click', async () => {
      currentNote = currentNote.pinned
        ? await api.unpinNote(currentId)
        : await api.pinNote(currentId);
      allNotesCache = await api.listNotes();
      renderPinbar();
      await onRerender();
    });

    doneBtn.addEventListener('click', () => {
      openActionMenu(
        doneBtn,
        STATUS_ORDER.map((s) => ({
          label: `${statusFace[s].icon} ${statusFace[s].label}`,
          active: s === curStatus,
          onClick: async () => {
            if (s === curStatus) return;
            const cascade = await openStatusCascadeDialog(currentNote, curStatus, s);
            if (cascade == null) return; // dialog cancelled — change nothing
            currentNote = await api.setStatus(currentId, s, cascade);
            allNotesCache = await api.listNotes();
            renderPinbar();
            renderAlarmbar();
            await onRerender();
          },
        }))
      );
    });

    deleteBtn.addEventListener('click', async () => {
      if (currentNote.pinned) return;
      if (!(await confirmDialog(`Delete "${currentNote.title}"?`, { confirmLabel: 'Delete', danger: true }))) return;
      const landing = landingAfterDelete(currentId);
      const deleted = await api.setStatus(currentId, 'deleted');
      allNotesCache = await api.listNotes();
      renderPinbar();
      await afterDelete();
      await goAfterDelete(landing);
      undoToast('Note deleted', deleted && deleted.historyId);
    });

    frag.appendChild(buildMetaLine(currentNote));
    frag.appendChild(footer);
    return frag;
  }

  // The grid center cell is a read-only preview — attachment, title, text.
  // A click anywhere opens the fullscreen editor, focused on whichever of
  // title / text was clicked. Attachment links stay live.
  function makeCenterCell() {
    const cell = document.createElement('div');
    cell.className =
      'cell center' +
      (currentNote.status === 'done' ? ' dimmed' : '') +
      (triggeredAlarmIds.has(currentNote.id) ? ' alarm-triggered' : '');
    cell.style.gridColumn = '2';
    cell.style.gridRow = '2';

    applyCellColor(cell, currentNote);
    applyCellTheme(cell, currentNote.id);

    const preview = buildAttachmentPreview(currentNote, { compact: true });

    const title = document.createElement('div');
    title.className = 'center-title readonly';
    title.textContent = currentNote.title || 'Untitled';

    const content = document.createElement('div');
    const hasContent = Boolean(currentNote.content && currentNote.content.trim());
    content.className = 'center-content readonly' + (hasContent ? '' : ' placeholder');
    if (hasContent) {
      const paint = () =>
        renderMarkdownInto(content, currentNote.content, {
          selfId: currentNote.id,
          onCreateWiki: createLinkedNote,
          onToggleTask: async (idx) => {
            currentNote = await api.updateNote(currentId, {
              title: currentNote.title,
              content: toggleTaskInSource(currentNote.content, idx),
            });
            allNotesCache = await api.listNotes();
            paint();
          },
        });
      paint();
    } else if (currentNote.content == null) {
      // Not truly empty — either never cached offline, or (see
      // contentUnavailableMessage) this device hasn't unlocked encryption.
      // Distinct from the "Write here…" invitation below, which would
      // otherwise wrongly suggest an empty note.
      content.textContent = contentUnavailableMessage(true, currentNote);
    }

    cell.appendChild(title);
    const mailRow = buildMailInfo(currentNote, null, { readOnly: true });
    if (mailRow) cell.appendChild(mailRow);
    if (preview) cell.appendChild(preview);
    cell.appendChild(content);

    // Lower-right corner: info icons, then the "+N" links badge.
    const corner = document.createElement('div');
    corner.className = 'card-corner';
    const info = buildCardInfoIcons(currentNote);
    if (info) corner.appendChild(info);
    const eye = buildPreviewEye(currentNote);
    if (eye) corner.appendChild(eye);
    if (linkCount > LINK_LIST_THRESHOLD) {
      const badge = document.createElement('div');
      badge.className = 'center-link-badge';
      badge.textContent = `+${linkCount - LINK_LIST_THRESHOLD}`;
      badge.title = `${linkCount} links — open the note to manage them`;
      corner.appendChild(badge);
    }
    if (corner.children.length) cell.appendChild(corner);

    // Tap anywhere → open read-only/rendered (peek at it, click wikilinks);
    // the ✏️ in the lower-left corner opens straight into the textarea.
    cell.appendChild(makeEditPen(() => openNoteFullscreen('edit')));
    cell.addEventListener('click', (e) => {
      if (e.target.closest('a, audio, input, label')) return;
      openNoteFullscreen('preview');
    });
    // Long-press: the card menu (attachLongPress swallows the click it ends with).
    attachLongPress(cell, () => openCardMenu(cell, currentNote, { isCenter: true }));

    return cell;
  }

  // A card's lower-left ✎: open the note straight into editing (centre
  // card) or centre it and then do so (neighbour) — a small explicit target,
  // since the old "bottom half of the card = edit" split was easy to hit by
  // mistake. The card's own tap (anywhere else) previews / centres.
  function makeEditPen(onClick) {
    const pen = document.createElement('button');
    pen.type = 'button';
    pen.className = 'edit-pen';
    pen.textContent = '\u270E\uFE0E'; // ✎, text presentation — thin + gray like the relation arrows
    pen.title = 'Edit note';
    pen.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
    // Not the card's long-press menu / drag (attachLongPress, attachCardDrag).
    pen.addEventListener('pointerdown', (e) => e.stopPropagation());
    return pen;
  }

  // --- Drag a neighbor card onto another card to re-home its connection:
  // it unlinks from the centered note and links to the drop-target note.
  // Pointer Events so the same path works for mouse and Android touch. ---
  const DRAG_THRESHOLD = 8;

  function makeDragGhost(cell, grabX, grabY) {
    const r = cell.getBoundingClientRect();
    const ghost = cell.cloneNode(true);
    ghost.classList.add('drag-ghost');
    ghost.classList.remove('dragging', 'drop-target');
    // Set layout inline: stylesheet `.cell.neighbor` rules outrank `.drag-ghost`
    // and would otherwise pin it `position: relative` at the end of <body>.
    ghost.style.cssText +=
      `;position:fixed;margin:0;z-index:60;pointer-events:none;` +
      `width:${r.width / uiScale()}px;height:${r.height / uiScale()}px;`;
    // Offset so the card holds its grab point under the pointer.
    ghost._ox = Math.min(Math.max(grabX - r.left, 0), r.width);
    ghost._oy = Math.min(Math.max(grabY - r.top, 0), r.height);
    document.body.appendChild(ghost);
    return ghost;
  }

  function moveGhost(ghost, x, y) {
    if (!ghost) return;
    ghost.style.left = `${(x - ghost._ox) / uiScale()}px`;
    ghost.style.top = `${(y - ghost._oy) / uiScale()}px`;
  }

  function dropTargetAt(x, y, sourceCell) {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const cell = el.closest('.cell.neighbor');
    if (!cell || cell === sourceCell || !cell.dataset.noteId) return null;
    return cell;
  }

  async function rehomeCard(cardId, fromId, toId) {
    if (!toId || cardId === toId || fromId === toId) return;
    // The server links (toId ↔ cardId), drops (fromId ↔ cardId), and logs the
    // pair as one undoable "moved" entry — all in one transaction.
    await api.link(toId, cardId, fromId);
    await loadNeighbors(currentId);
    await refreshColorData();
    await render();
  }

  // `onLongPress`, when given, fires if the pointer is held on the cell for
  // LONG_PRESS_MS with no drag started — a touch-friendly alternative to a
  // small on-card button (see makeNeighborCell's relation button/menu). It's
  // integrated into this same pointer lifecycle, rather than a second
  // attachLongPress on top of it, so the two gestures (drag, long-press)
  // never fight over the same pointerdown.
  function attachCardDrag(cell, note, onLongPress) {
    cell.dataset.noteId = String(note.id);

    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let dragging = false;
    let ghost = null;
    let hovered = null;
    let longPressTimer = null;
    let longPressFired = false;
    let longPressAt = 0;

    const clearHover = () => {
      if (hovered) hovered.classList.remove('drop-target');
      hovered = null;
    };
    const clearLongPress = () => {
      clearTimeout(longPressTimer);
      longPressTimer = null;
    };

    cell.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || (e.button != null && e.button > 0)) return;
      if (e.target.closest('.relation-btn, .edit-pen')) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      dragging = false;
      longPressFired = false;
      if (onLongPress) {
        longPressTimer = setTimeout(() => {
          if (dragging) return;
          longPressFired = true;
          longPressAt = Date.now();
          onLongPress();
        }, LONG_PRESS_MS);
      }
    });

    cell.addEventListener('pointermove', (e) => {
      if (pointerId == null || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!dragging) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
        clearLongPress();
        dragging = true;
        try { cell.setPointerCapture(pointerId); } catch {}
        cell.classList.add('dragging');
        ghost = makeDragGhost(cell, startX, startY);
      }

      e.preventDefault();
      moveGhost(ghost, e.clientX, e.clientY);
      const target = dropTargetAt(e.clientX, e.clientY, cell);
      if (target !== hovered) {
        clearHover();
        if (target) target.classList.add('drop-target');
        hovered = target;
      }
    });

    const finish = (e, cancelled) => {
      if (pointerId == null || (e.pointerId != null && e.pointerId !== pointerId)) return;
      clearLongPress();
      const wasDragging = dragging;
      const wasLongPress = longPressFired;
      const target = hovered;

      try {
        if (cell.hasPointerCapture(pointerId)) cell.releasePointerCapture(pointerId);
      } catch {}
      pointerId = null;
      dragging = false;
      cell.classList.remove('dragging');
      if (ghost) { ghost.remove(); ghost = null; }
      clearHover();

      if (!wasDragging && !wasLongPress) return;

      // Swallow the click this drag or long-press would otherwise synthesize.
      const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      document.addEventListener('click', swallow, true);
      setTimeout(() => document.removeEventListener('click', swallow, true), 60);

      if (wasLongPress || cancelled || !target) return;
      rehomeCard(note.id, currentId, Number(target.dataset.noteId));
    };

    cell.addEventListener('pointerup', (e) => finish(e, false));
    cell.addEventListener('pointercancel', (e) => finish(e, true));
    // Right-click / the browser's touch long-press menu: same menu as our
    // long-press, never the native one (see attachLongPress).
    cell.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (!onLongPress || dragging || Date.now() - longPressAt < 1000) return;
      const pressing = longPressTimer != null;
      clearLongPress();
      if (pressing) longPressFired = true;
      longPressAt = Date.now();
      onLongPress();
    });
  }

  // A card's at-a-glance info row: attachment type, pin, one icon per kind of
  // reminder on it, and status (normal shows nothing). Icons only — each one's
  // meaning is in the row's tooltip. Neighbor rows don't carry `pinned`, so
  // that comes from the list cache. Null when there's nothing to show.
  const REMINDER_KIND_ICON = { time: '⏰', anytime: '🌊', location: '📍' };
  const STATUS_INFO_ICON = { waiting: '⏳', todo: '📋', done: '✅' };

  function buildCardInfoIcons(note) {
    const cached = allNotesCache.find((n) => n.id === note.id);
    const parts = [];
    if (TYPE_ICON[note.type]) parts.push([TYPE_ICON[note.type], note.type]);
    if (note.mail || (cached && cached.mail)) parts.push(['✉️', 'from email']);
    if (note.pinned || (cached && cached.pinned)) parts.push(['📌', 'pinned']);
    // Per-note encryption (docs/encryption.md). Not shown on an account-wide
    // encrypted account: there every note carries it, so the badge would be
    // on every card and say nothing.
    if (!accountWideEncryption() && (note.encrypted || (cached && cached.encrypted))) {
      parts.push(['🔒', 'encrypted']);
    }
    const kinds = new Set(alarms.filter((a) => a.noteId === note.id).map((a) => a.kind || 'time'));
    for (const kind of ['time', 'anytime', 'location']) {
      if (kinds.has(kind)) parts.push([REMINDER_KIND_ICON[kind], `${kind} reminder`]);
    }
    if (STATUS_INFO_ICON[note.status]) parts.push([STATUS_INFO_ICON[note.status], note.status]);
    if (!parts.length) return null;
    const row = document.createElement('div');
    row.className = 'card-info-icons';
    row.textContent = parts.map((p) => p[0]).join('');
    row.title = parts.map((p) => p[1]).join(' · ');
    return row;
  }

  // 👁 in the card's lower-right corner while the note has a live preview
  // link (`preview_link` on the list rows). A button, unlike the info icons:
  // tapping it opens the link's Copy / Open / Turn off menu.
  function buildPreviewEye(note) {
    const cached = allNotesCache.find((n) => n.id === note.id);
    if (!cached || !cached.preview_link) return null;
    const eye = document.createElement('button');
    eye.type = 'button';
    eye.className = 'preview-eye';
    eye.textContent = '👁️';
    eye.title = 'Has a preview link — tap to copy, open or turn it off';
    eye.addEventListener('click', (e) => {
      e.stopPropagation();
      previewLinkFlow(eye, cached);
    });
    // Not the card's long-press menu / drag.
    eye.addEventListener('pointerdown', (e) => e.stopPropagation());
    return eye;
  }

  // subNeighbors, when given, renders this cell as its own nested 3x3
  // (that neighbor as sub-center + up to 8 of its own neighbors).
  // isBack marks the "probable parent" slot.
  function makeNeighborCell(neighbor, subNeighbors, isBack) {
    const navVia = isBack ? 'parent' : 'neighbor';
    const cell = document.createElement('div');
    cell.className =
      'cell neighbor' +
      (subNeighbors ? ' nested' : '') +
      (isBack ? ' back' : '') +
      // Only the side that's actually shared gets the "leads to a shared
      // space" treatment — a reference viewed from *inside* that space,
      // pointing back at an ordinary personal note, shouldn't look shared
      // itself just because it's a reference.
      (neighbor.isRef && neighbor.refTargetIsShared ? ' ref-link' : '') +
      (neighbor.isRef && neighbor.noAccess ? ' ref-noaccess' : '') +
      (neighbor.status === 'done' ? ' dimmed' : '') +
      (triggeredAlarmIds.has(neighbor.id) ? ' alarm-triggered' : '');

    applyCellColor(cell, neighbor);
    if (!neighbor.isRef) {
      // A reference is never a real link and never carries its own theme —
      // applyCellTheme/attachCardDrag both assume a normal linked neighbor
      // in this same graph, which a cross-scope reference isn't; nor is
      // there a relationship to correct on one, so no long-press menu either.
      applyCellTheme(cell, neighbor.id);
      attachCardDrag(cell, neighbor, () => openCardMenu(cell, neighbor));
    }

    // One button per card: a reference just removes itself (there's no
    // relationship to correct on one), a real link opens the relationship
    // menu (child / cross-reference / remove) — see openRelationMenu.
    // Click for a precise pointer, long-press (wired into attachCardDrag
    // above) as the touch-friendly alternative that doesn't need to land on
    // this exactly.
    const actionBtn = document.createElement('button');
    actionBtn.className = 'relation-btn';
    if (neighbor.isRef) {
      actionBtn.textContent = '✕';
      actionBtn.title = 'Remove reference';
      actionBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const r = await api.removeRef(neighbor.refId);
        undoToast('Reference removed', r && r.historyId);
        await loadNeighbors(currentId);
        await render();
      });
    } else {
      const relation = linkRelationOf(neighbor);
      if (relation.startsWith('auto-')) actionBtn.classList.add('is-guessed');
      actionBtn.textContent = RELATION_ICON[relation];
      actionBtn.title = `Link relationship (${RELATION_LABEL[relation]}) — tap to change`;
      actionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openRelationMenu(actionBtn, currentId, neighbor);
      });
    }
    cell.appendChild(actionBtn);

    if (subNeighbors) {
      const miniGrid = document.createElement('div');
      miniGrid.className = 'mini-grid';
      const miniCells = new Array(9).fill(null);

      const miniCenter = document.createElement('div');
      miniCenter.className = 'mini-cell mini-center' + (neighbor.status === 'done' ? ' dimmed' : '');
      miniCenter.textContent = (isBack ? '↩ ' : '') + neighbor.title;
      miniCenter.title = neighbor.title;
      applyCellColor(miniCenter, neighbor);
      miniCenter.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(neighbor.id, navVia);
      });
      miniCells[4] = miniCenter;

      const slots = [0, 1, 2, 3, 5, 6, 7, 8];
      slots.forEach((slotIndex, i) => {
        const sub = subNeighbors[i];
        const miniCell = document.createElement('div');
        if (sub) {
          miniCell.className = 'mini-cell mini-neighbor' + (sub.status === 'done' ? ' dimmed' : '');
          const icon = TYPE_ICON[sub.type];
          miniCell.textContent = icon ? `${icon} ${sub.title}` : sub.title;
          miniCell.title = sub.title;
          applyCellColor(miniCell, sub);
          miniCell.addEventListener('click', (e) => {
            e.stopPropagation();
            goTo(sub.id, 'neighbor');
          });
        } else {
          miniCell.className = 'mini-cell mini-empty';
        }
        miniCells[slotIndex] = miniCell;
      });

      miniCells.forEach((c) => miniGrid.appendChild(c));
      cell.appendChild(miniGrid);
    } else {
      const title = document.createElement('div');
      title.className = 'neighbor-title';
      // 🔗 marks a reference (server/shares.js's personal_refs) either way:
      // from a personal note into a space, or from inside a space back out
      // to a personal note — both cross a scope boundary. (Only the
      // shared-target side also gets the .ref-link card styling above.)
      // 🚫 overrides that for a noAccess ref (the space it pointed into was
      // dissolved, or this member was removed from it) — its title is
      // already the "No access to..." placeholder, not a real note title.
      // A normal note's attachment type lives in the info-icon row instead.
      const icon = neighbor.isRef ? (neighbor.noAccess ? '🚫' : '🔗') : null;
      const base = icon ? `${icon} ${neighbor.title}` : neighbor.title;
      title.textContent = (isBack ? '↩ ' : '') + base;
      cell.appendChild(title);

      if (!neighbor.isRef) {
        const preview = buildAttachmentPreview(neighbor, { compact: true });
        if (preview) cell.appendChild(preview);
        // The note's text, rendered like the centre card's (read-only here —
        // a tap still just centres the note).
        if (gridView === 'text' && neighbor.content && neighbor.content.trim()) {
          const text = document.createElement('div');
          text.className = 'neighbor-content';
          renderMarkdownInto(text, neighbor.content, { selfId: neighbor.id });
          cell.appendChild(text);
        }
        const info = buildCardInfoIcons(neighbor);
        const eye = buildPreviewEye(neighbor);
        if (info || eye) {
          const corner = document.createElement('div');
          corner.className = 'card-corner';
          if (info) corner.appendChild(info);
          if (eye) corner.appendChild(eye);
          cell.appendChild(corner);
        }
      }

      cell.addEventListener('click', async (e) => {
        // Let the attachment's own link/player take the tap (view/download/
        // play) instead of navigating the grid to this note.
        if (e.target.closest('a, audio, input, label')) return;
        if (neighbor.isRef) {
          if (neighbor.noAccess) {
            // Nothing to navigate to — goTo would just 404 silently against
            // a note this account can no longer resolve at all. The ✕
            // button (server/shares.js's removeRef) is still the way to
            // clear this reference away, same as any other ref.
            toast(neighbor.title); // already "No access to \"<space>\""
            return;
          }
          // Cross-scope, possibly into or out of a space — goTo's own
          // ensureScope call handles that transparently now (tabs are
          // unified, so this is just an ordinary jump).
          await goTo(neighbor.id, navVia);
          return;
        }
        // Just center it (the center cell is already a read-only preview —
        // opening fullscreen too is redundant); the ✏️ centers + edits.
        await goTo(neighbor.id, navVia);
      });
      if (!neighbor.noAccess) {
        cell.appendChild(
          makeEditPen(async () => {
            await goTo(neighbor.id, navVia);
            await openNoteFullscreen('edit');
          })
        );
      }
    }

    return cell;
  }

  // Preview is the default and persists across re-renders of the *same*
  // open note (pin/status/delete etc. all rebuild the editor via onRerender
  // with no mode argument) — an action button must never flip you out of
  // whatever mode you're already in. Only an explicit mode — a fresh open,
  // or the user's own Preview/Edit toggle — changes it.
  let previewActive = true;

  // Fullscreen editor for the current center note (title/content, meta,
  // pin/delete/done). mode: 'preview' opens rendered/read-only (clickable
  // wikilinks, no keyboard); 'edit' opens straight into the textarea, cursor
  // at the end; omitted (a rerender after pin/status/delete) reuses whatever
  // previewActive already is, with no focus change.
  function renderNoteFullscreen(mode) {
    if (mode === 'preview' || mode === 'edit') previewActive = mode === 'preview';
    noteOverlayBody.innerHTML = '';
    const inner = document.createElement('div');
    inner.className = 'cell center' + (currentNote.status === 'done' ? ' dimmed' : '');
    inner.appendChild(
      buildNoteEditor({
        startPreview: previewActive,
        onRerender: async () => {
          await render();
          renderNoteFullscreen();
        },
        afterDelete: async () => {
          closeNoteFullscreen();
          const tabsList = await api.listTabs();
          await refreshFromTabs(tabsList);
        },
      })
    );
    noteOverlayBody.appendChild(inner);

    if (mode === 'edit') {
      const el = inner.querySelector('.center-content');
      if (el) {
        el.focus();
        const end = el.value.length;
        try { el.setSelectionRange(end, end); } catch {}
      }
    }
  }

  async function openNoteFullscreen(mode) {
    if (!currentId) return;
    currentNote = await api.getNote(currentId);
    if (!currentNote) return;
    // Nothing to read → straight into editing. (`null` = not cached offline,
    // which stays in preview — see buildNoteEditor.)
    if (mode === 'preview' && currentNote.content != null && !currentNote.content.trim()) mode = 'edit';
    renderNoteFullscreen(mode);
    noteOverlay.classList.remove('hidden');
  }

  function closeNoteFullscreen() {
    clearTimeout(saveTimer);
    noteOverlay.classList.add('hidden');
    noteOverlayBody.innerHTML = '';
    previewActive = true;
  }

  // Manual dismiss: also redraw the grid so edits made in the overlay show through.
  async function dismissNoteFullscreen() {
    closeNoteFullscreen();
    if (currentId) await render();
  }

  noteOverlayClose.addEventListener('click', dismissNoteFullscreen);
  noteOverlay.addEventListener('click', (e) => {
    if (e.target === noteOverlay) dismissNoteFullscreen();
  });

  let pendingLinkTarget = null; // currentId, fixed each time the create modal opens

  function makeEmptyCell() {
    const cell = document.createElement('div');
    cell.className = 'cell empty';
    cell.textContent = '+';
    // Same two options as the note editor's ➕ (minus "add/remove attachment" —
    // there's no note here yet to attach to): fill this slot with a new note,
    // or connect an existing one into it.
    cell.addEventListener('click', () =>
      openActionMenu(cell, [
        { label: '📝 Create a note', onClick: () => openPicker() },
        { label: '🔗 Connect to note', onClick: () => openLinkModal() },
      ])
    );
    return cell;
  }

  async function render() {
    renderAlarmbar();
    await prepareOfflineThemeImages();
    await refreshThemeContext();
    applyScreenTheme();
    const outerSlots = [0, 1, 2, 3, 5, 6, 7, 8];
    const BACK_SLOT = 1; // top-center: the probable-parent "back" cell

    const queue = neighbors.slice();
    const slotNote = {};
    for (const slot of outerSlots) {
      if (slot === BACK_SLOT && parentNeighbor) {
        slotNote[slot] = { note: parentNeighbor, isBack: true };
      } else {
        const next = queue.shift();
        if (next) slotNote[slot] = { note: next, isBack: false };
      }
    }

    let subById = {};
    if (gridView === 'nested') {
      // A reference isn't a real note in this graph — no mini sub-grid for it.
      const forSub = Object.values(slotNote).map((s) => s.note).filter((n) => !n.isRef);
      if (forSub.length > 0) {
        const results = await Promise.all(forSub.map((n) => api.getNeighbors(n.id)));
        forSub.forEach((n, i) => {
          const d = results[i] || {};
          subById[n.id] = [d.parent, ...(d.neighbors || [])]
            .filter(Boolean)
            .filter((sub) => sub.id !== currentId);
        });
      }
    }

    grid.innerHTML = '';
    const cells = new Array(9).fill(null);
    cells[4] = makeCenterCell();

    for (const slot of outerSlots) {
      const entry = slotNote[slot];
      cells[slot] = entry
        ? makeNeighborCell(entry.note, subById[entry.note.id], entry.isBack)
        : makeEmptyCell();
    }

    cells.forEach((cell) => grid.appendChild(cell));
  }

  // Long-press / right-click on a header-row chip: the grid card's menu for
  // that note (no Connection section — a chip isn't a link of the centre).
  function attachHeaderMenu(chip, note) {
    attachLongPress(chip, () => openCardMenu(chip, note, { isCenter: true }));
  }

  // --- Tab bar --- One unified bar for personal and shared notes alike — a
  // tab centered on a shared note differs only by a 🔗 badge on its title
  // (server/tabs.js's list() includes each tab's note's share_id for this).
  function renderTabbar() {
    tabbar.innerHTML = '';
    tabbar.classList.toggle('hidden', !barPrefs.tabs);

    tabs.forEach((tab) => {
      const chip = document.createElement('div');
      chip.className =
        'tab' +
        (tab.id === activeTabId ? ' active' : '') +
        (triggeredAlarmIds.has(tab.note_id) ? ' alarm-triggered' : '');

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = tab.share_id != null ? `🔗 ${tab.title}` : tab.title;

      const closeBtn = document.createElement('button');
      closeBtn.className = 'tab-close';
      closeBtn.textContent = '✕';
      closeBtn.title = 'Close tab';
      closeBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const tabsList = await api.closeTab(tab.id);
        await refreshFromTabs(tabsList);
      });

      chip.appendChild(title);
      chip.appendChild(closeBtn);
      attachHeaderMenu(chip, { id: tab.note_id, title: tab.title });
      chip.addEventListener('click', async () => {
        if (tab.id === activeTabId) return;
        const from = currentId;
        const tabsList = await api.activateTab(tab.id);
        await refreshFromTabs(tabsList);
        api.logNav(from, tab.note_id, 'tab');
      });

      tabbar.appendChild(chip);
    });

    const newTabBtn = document.createElement('button');
    newTabBtn.className = 'tab-new-btn';
    newTabBtn.textContent = '+';
    newTabBtn.title = 'Open a new tab on the current note';
    newTabBtn.addEventListener('click', async () => {
      if (!currentId) return;
      const tabsList = await api.openTab(currentId);
      await refreshFromTabs(tabsList);
    });
    tabbar.appendChild(newTabBtn);
  }

  // --- Spaces bar: quick-jump to a shared space you belong to (the ➕
  // menu's "Share this note…" and the Account →
  // Shared spaces panel are the other ways in). Fire-and-forget — a fetch,
  // never awaited by rendering (same convention as warmCache); it just
  // paints in whenever it resolves. ---
  // Where the spaces bar's 👤 Personal chip returns to: the last personal
  // note centred (set in goTo), else the graph root.
  let lastPersonalNoteId = null;
  // Notes about to leave the personal graph (moved into a space): if the
  // remembered note is one of them, step up its personal parents to the
  // first one staying behind, else forget it (→ the root). Call before the
  // move, while hierarchyParents is still the personal map.
  function forgetMovedPersonal(ids) {
    const moving = new Set(ids.map(Number));
    let id = lastPersonalNoteId;
    const seen = new Set();
    while (id != null && moving.has(Number(id)) && !seen.has(id)) {
      seen.add(id);
      id = hierarchyParents[String(id)] ?? null;
    }
    lastPersonalNoteId = id;
  }
  async function backToPersonal() {
    if (!currentSpace) return;
    let id = lastPersonalNoteId;
    // It may have moved into a space (or been deleted) by another route
    // since — then goTo would follow it there instead of coming home.
    if (id != null) {
      const note = await api.getNote(id).catch(() => null);
      if (!note || note.share_id != null) id = lastPersonalNoteId = null;
    }
    if (id == null) {
      const root = await api.getRootNote().catch(() => null);
      id = root && root.note ? root.note.id : null;
    }
    if (id == null) {
      const root = await api.getProbableRoot().catch(() => null);
      id = root ? root.id : null;
    }
    if (id != null) await goTo(id, 'tab');
    else await switchSpace(null);
  }

  async function renderSpacesbar() {
    if (!spacesbar) return;
    const shares = await api.getMyShares();
    spacesbar.innerHTML = '';
    spacesbar.classList.toggle('hidden', shares.length === 0 || !barPrefs.spaces);

    const personal = document.createElement('div');
    personal.className = 'tab' + (currentSpace ? '' : ' active');
    const personalTitle = document.createElement('span');
    personalTitle.className = 'tab-title';
    personalTitle.textContent = '👤 Personal';
    personal.appendChild(personalTitle);
    personal.addEventListener('click', backToPersonal);
    spacesbar.appendChild(personal);

    shares.forEach((share) => {
      const chip = document.createElement('div');
      chip.className = 'tab' + (currentSpace && currentSpace.id === share.id ? ' active' : '');

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = `🔗 ${share.title}`;

      chip.appendChild(title);
      chip.addEventListener('click', () => switchSpace(share.id, { id: share.id, title: share.title, role: share.role }));
      spacesbar.appendChild(chip);
    });
  }

  // --- Pin bar: shortcuts to pinned notes (done ones drop out, like the alarm bar) ---
  // The current scope's root note id (personal: getRootNote, a space:
  // getShareRoot), so the pin bar can put it first. Fetched once per scope
  // and re-painted when it lands; cached in localStorage for offline boots.
  // pinRootCache.key = scope ('p' | 's<shareId>'); setGraphRoot invalidates.
  const pinRootCache = { key: null, id: null, pending: null };
  // The personal home note's id, as last seen by pinRootId — lets the to-do/
  // alarm bars' offline fallback treat home as "everything" like the server.
  let homeNoteId = null;
  function pinRootId() {
    const key = currentSpace ? `s${currentSpace.id}` : 'p';
    if (pinRootCache.key !== key) {
      pinRootCache.key = key;
      pinRootCache.id = null;
      try {
        const saved = localStorage.getItem(`nico-pin-root-${currentUser && currentUser.id}-${key}`);
        if (saved) pinRootCache.id = Number(saved);
      } catch (_) {}
      if (key === 'p') homeNoteId = pinRootCache.id;
      pinRootCache.pending = null;
    }
    if (!pinRootCache.pending) {
      const fetch = currentSpace ? api.getShareRoot(currentSpace.id) : api.getRootNote();
      pinRootCache.pending = fetch
        .then((info) => {
          if (pinRootCache.key !== key) return;
          const id = info && info.note ? info.note.id : null;
          try {
            localStorage.setItem(`nico-pin-root-${currentUser && currentUser.id}-${key}`, id == null ? '' : String(id));
          } catch (_) {}
          if (key === 'p') homeNoteId = id;
          if (id !== pinRootCache.id) {
            pinRootCache.id = id;
            renderPinbar();
          }
        })
        .catch(() => {
          // Offline / error: keep the cached guess, try again on a later render.
          if (pinRootCache.key === key) pinRootCache.pending = null;
        });
    }
    return pinRootCache.id;
  }

  function renderPinbar() {
    const rootId = pinRootId();
    const pinned = allNotesCache.filter((n) => n.pinned && n.status !== 'done');
    // The root note (if pinned) always leads the row.
    const rootIdx = pinned.findIndex((n) => n.id === rootId);
    if (rootIdx > 0) pinned.unshift(...pinned.splice(rootIdx, 1));
    pinbar.innerHTML = '';
    pinbar.classList.toggle('hidden', pinned.length === 0 || !barPrefs.pins);

    pinned.forEach((note) => {
      const chip = document.createElement('div');
      chip.className =
        'tab' +
        (note.id === currentId ? ' active' : '') +
        (triggeredAlarmIds.has(note.id) ? ' alarm-triggered' : '');

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = `📌 ${note.title}`;

      chip.appendChild(title);
      chip.addEventListener('click', () => jumpTo(note.id, 'pin'));
      attachHeaderMenu(chip, note);
      pinbar.appendChild(chip);
    });

    // The latest and to-do bars track the same note cache, so keep them in lockstep.
    renderLatestbar();
    renderTodobar();
    renderSpacesbar();
    renderOrphanbar();
  }

  // --- Orphan bar: every note outside its scope's home tree — orphans (no
  // links), notes linked but under nothing (e.g. only cross links), and the
  // top of each disconnected tree — across personal and every space, as
  // server/notes.js's inbox orders them (personal first, then spaces by name);
  // while viewing a space, just that space's. ---
  let orphanbarGen = 0;
  async function renderOrphanbar() {
    if (!orphanbar) return;
    const gen = ++orphanbarGen;
    const all = await api.getInbox().catch(() => []);
    if (gen !== orphanbarGen) return; // a newer call already landed — drop this one
    // Inside a space the row is that space's own lost notes only — one-way,
    // like the to-do/alarm bars: personal reaches into spaces, never back.
    const space = currentSpace;
    const items = space ? all.filter((o) => o.shareId === space.id) : all;

    orphanbar.innerHTML = '';
    orphanbar.classList.toggle('hidden', items.length === 0 || !barPrefs.orphans);

    items.forEach((o) => {
      const chip = document.createElement('div');
      chip.className =
        'tab' +
        (o.noteId === currentId ? ' active' : '') +
        (triggeredAlarmIds.has(o.noteId) ? ' alarm-triggered' : '');

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = `🔌 ${o.title}` + (o.shareTitle && !space ? ` 🔗${o.shareTitle}` : '');

      chip.appendChild(title);
      chip.addEventListener('click', () => jumpTo(o.noteId, 'orphan'));
      attachHeaderMenu(chip, { id: o.noteId, title: o.title });
      orphanbar.appendChild(chip);
    });
  }

  // --- Latest bar: shortcuts to the most recently edited notes account-wide. ---
  const LATEST_BAR_COUNT = 8;
  function renderLatestbar() {
    const latest = [...allNotesCache]
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, LATEST_BAR_COUNT);
    latestbar.innerHTML = '';
    latestbar.classList.toggle('hidden', latest.length === 0 || !barPrefs.latest);

    latest.forEach((note) => {
      const chip = document.createElement('div');
      chip.className =
        'tab' +
        (note.id === currentId ? ' active' : '') +
        (triggeredAlarmIds.has(note.id) ? ' alarm-triggered' : '');

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = `🕓 ${note.title}`;

      chip.appendChild(title);
      chip.addEventListener('click', () => jumpTo(note.id, 'latest'));
      attachHeaderMenu(chip, note);
      latestbar.appendChild(chip);
    });
  }

  // --- To-do bar: a row (like the pin bar) of every open note under the
  // current one in the inferred hierarchy — not every open note account-wide,
  // so it reads as "what's left to do in this project" rather than a global
  // task list. ---
  let todobarGen = 0;
  async function renderTodobar() {
    const gen = ++todobarGen;
    const root = currentId;
    const fetched = root != null ? await api.getSubtreeTodos(root) : [];
    if (gen !== todobarGen) return; // a newer call already landed — drop this one
    // Personal to-dos first, then each space's grouped by space name (same
    // order as the agenda's bySpace grouping); stable within a group.
    const todos = [...fetched].sort((a, b) => {
      if (!a.shareId !== !b.shareId) return a.shareId ? 1 : -1;
      return (a.shareTitle || '').localeCompare(b.shareTitle || '');
    });

    todobar.innerHTML = '';
    todobar.classList.toggle('hidden', todos.length === 0 || !barPrefs.todos);

    todos.forEach((note) => {
      const chip = document.createElement('div');
      chip.className =
        'tab' +
        (note.id === currentId ? ' active' : '') +
        (triggeredAlarmIds.has(note.id) ? ' alarm-triggered' : '');

      const title = document.createElement('span');
      title.className = 'tab-title';
      // A to-do pulled in from a space referenced under here (server/notes.js's
      // crossScopeSubtree) carries its space's name.
      title.textContent = `📋 ${note.title}` + (note.shareTitle ? ` 🔗${note.shareTitle}` : '');

      chip.appendChild(title);
      chip.addEventListener('click', () => jumpTo(note.id, 'todo'));
      attachHeaderMenu(chip, note);
      todobar.appendChild(chip);
    });
  }

  // --- Alarm bar: a row (like the pin bar) of every alarm under the current
  // note in the inferred hierarchy — scoped the same way as the to-do bar, so
  // it reads as "what's ringing in this project" rather than every alarm
  // account-wide. ---
  let alarmbarGen = 0;
  async function renderAlarmbar() {
    const gen = ++alarmbarGen;
    const root = currentId;
    const subtreeIds = root != null ? await api.getSubtreeIds(root) : [];
    if (gen !== alarmbarGen) return; // a newer call already landed — drop this one
    const underHere = new Set(subtreeIds);

    alarmbar.innerHTML = '';
    // Location and anytime reminders have no single committed clock time —
    // `⏰ ${a.time} ${a.title}` would read as a broken chip with a blank time.
    // They're surfaced via the map/toast/agenda instead, not this time-based bar.
    const scheduled = alarms.filter(
      (a) => a.kind !== 'location' && a.kind !== 'anytime' && underHere.has(a.noteId) && !alarmNoteDone(a)
    );
    alarmbar.classList.toggle('hidden', scheduled.length === 0 || !barPrefs.alarms);

    scheduled.forEach((a) => {
      const chip = document.createElement('div');
      chip.className =
        'tab' +
        (a.noteId === currentId ? ' active' : '') +
        (a.triggered ? ' alarm-triggered' : '');

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = `⏰ ${a.time} ${a.title}` + (a.shareTitle ? ` 🔗${a.shareTitle}` : '');

      chip.appendChild(title);
      chip.addEventListener('click', () => jumpTo(a.noteId, 'alarm'));
      attachHeaderMenu(chip, { id: a.noteId, title: a.title, status: a.noteStatus });
      alarmbar.appendChild(chip);
    });
  }

  // Per-note cooldown for the nudge toast below — persisted (survives an app
  // restart, not just an in-memory flag) so re-opening the app a few times in
  // a row can't re-nag about the same note. Map noteId -> ISO instant it was
  // last *shown* (not acked — showing it at all is what should be rate
  // limited). localStorage is fine here: purely a per-viewer convenience, never
  // read back by the server, and a lost/empty read just means "no cooldown
  // yet" — see the try/catch.
  const NUDGE_COOLDOWN_MS = 30 * 60 * 1000;
  const nudgeShownKey = () => `nico-nudge-shown-${currentUser ? currentUser.id : 0}`;
  function loadNudgeShown() {
    try {
      return JSON.parse(localStorage.getItem(nudgeShownKey()) || '{}') || {};
    } catch {
      return {};
    }
  }
  function markNudgeShown(noteId) {
    const map = loadNudgeShown();
    map[noteId] = new Date().toISOString();
    try {
      localStorage.setItem(nudgeShownKey(), JSON.stringify(map));
    } catch {
      // storage full/blocked — worst case the cooldown doesn't stick, not fatal
    }
  }

  // The soft surface for kind='anytime' reminders: at app start/foreground-resume
  // (see checkAlarms' `nudge` param), a random pick among whatever's due *and*
  // outside its own note's 30-min cooldown, as a plain toast. If every due nudge is
  // still on cooldown, shows nothing this time rather than repeating one —
  // "exhausted" is a quiet outcome, not a fallback to spam the same note.
  // Skipped while the note editor is open so it can never interrupt
  // typing/reading. Deliberately not a hard popup/push — see checkAlarms'
  // `ringing` filter and alarm-scheduler.js for the other halves of that same
  // "soft" contract.
  function maybeShowNudgeToast() {
    if (!noteOverlay.classList.contains('hidden')) return;
    const due = alarms.filter((a) => a.kind === 'anytime' && a.triggered);
    if (!due.length) return;
    const shown = loadNudgeShown();
    const cutoff = Date.now() - NUDGE_COOLDOWN_MS;
    const eligible = due.filter((a) => {
      const last = shown[a.noteId] ? Date.parse(shown[a.noteId]) : 0;
      return !(last > cutoff);
    });
    if (!eligible.length) return; // every due nudge was shown within the last 30 min
    const pick = eligible[Math.floor(Math.random() * eligible.length)];
    markNudgeShown(pick.noteId);
    // Info-only nudge (track 0, the default): a plain passing thought.
    if (!pick.track) {
      toast(`🌊 ${pick.title}`, { duration: 6000 });
      return;
    }
    // Opted in: Done / Skip / Snooze are logged (reminder_events) for the
    // practice stats; ignoring it is fine too — it comes back after the cooldown.
    toast(`🌊 ${pick.title}?`, {
      duration: 12000,
      actions: [
        { label: '✓ Done', onClick: () => finishReminder(pick, 'done') },
        { label: 'Skip', title: 'Not today', onClick: () => finishReminder(pick, 'skip') },
        { label: 'Snooze', onClick: (btn) => openActionMenu(btn, snoozeMenuItems(pick, NUDGE_SNOOZE_COUNT)) },
      ],
    });
  }

  // Done or Skip on a ringing reminder: quiet until its next occurrence, and
  // logged with that outcome. A nudge opted into rating (track 2) then asks ★1-5.
  async function finishReminder(a, outcome, after) {
    let r;
    try {
      r = await api.ackAlarm(a.id, isoOrNull(nextAlarmOccurrence(a, new Date())), outcome);
    } catch {
      toast("Couldn't save that.");
      return;
    }
    alarmDismissed.delete(a.id);
    await checkAlarms({ popup: false });
    if (after) after();
    if (outcome === 'done' && a.kind === 'anytime' && a.track === 2 && r && r.at) askNudgeRating(a, r.at);
  }

  // "How did it go?" after a nudge's Done — five ★ buttons and nothing else;
  // the nth star = rating n. Let it time out to skip.
  function askNudgeRating(a, at) {
    toast('', {
      duration: 10000,
      className: 'toast-rating',
      actions: [1, 2, 3, 4, 5].map((n) => ({
        label: '★',
        title: `${n} of 5`,
        onClick: async () => {
          try {
            await api.rateAlarm(a.id, at, n);
            toast(`Rated ${n} of 5 ★`);
          } catch {
            toast("Couldn't save the rating.");
          }
        },
      })),
    });
  }

  // The toast's Snooze menu: the short end of SNOOZE_OPTIONS (a nudge is
  // about today, not "in 3 months").
  const NUDGE_SNOOZE_COUNT = 5;
  function snoozeMenuItems(a, count = SNOOZE_OPTIONS.length) {
    return SNOOZE_OPTIONS.slice(0, count).map((opt) => ({
      label: opt.label,
      onClick: async () => {
        await api.snoozeAlarm(a.id, snoozeUntilIso(opt));
        alarmDismissed.delete(a.id);
        await checkAlarms({ popup: false });
        toast(`Snoozed · ${opt.label}`);
      },
    }));
  }

  // Fetch alarms, decide (in the viewer's timezone) which are ringing, repaint
  // the triggered tint, roll each alarm's next-ring instant forward on the
  // server so the push scheduler stays armed, and surface the popup /
  // notification for anything newly due. `nudge: true` additionally offers one
  // due-and-off-cooldown kind='anytime' reminder as a toast (see
  // maybeShowNudgeToast) — only passed at startup/foreground-resume, never
  // the 30s background poll.
  async function checkAlarms({ popup = true, nudge = false } = {}) {
    const ref = new Date();
    // A reminder on a 'done' note is silenced: never `triggered`, so no popup,
    // notification, nudge toast, tint or badge. Its next_at still rolls forward
    // below, so un-doning the note picks the schedule straight back up.
    alarms = (await api.listAlarms()).map((a) => ({
      ...a,
      triggered: !alarmNoteDone(a) && alarmTriggered(a, ref),
    }));

    // Grid / tab / pin tint is keyed by NOTE id — a note glows if any of its
    // reminders is ringing.
    const nextNotes = new Set(alarms.filter((a) => a.triggered).map((a) => a.noteId));
    const changed =
      nextNotes.size !== triggeredAlarmIds.size ||
      [...nextNotes].some((id) => !triggeredAlarmIds.has(id));
    triggeredAlarmIds = nextNotes;
    // The grid cards' info icons show each note's reminder kinds, so a reminder
    // added/removed/re-kinded (or the first load after boot) also redraws.
    const kindSig = alarms.map((a) => `${a.noteId}:${a.kind || 'time'}`).sort().join(',');
    const kindsChanged = kindSig !== reminderKindSig;
    reminderKindSig = kindSig;

    // Popup dismiss / notified bookkeeping is keyed by REMINDER id.
    const ringingIds = new Set(alarms.filter((a) => a.triggered).map((a) => a.id));
    for (const id of [...alarmDismissed]) if (!ringingIds.has(id)) alarmDismissed.delete(id);
    for (const id of [...alarmNotified]) if (!ringingIds.has(id)) alarmNotified.delete(id);

    // Keep the server's next_at pointing at the upcoming occurrence — but leave
    // a reminder that is snoozed into the future alone. Location reminders carry
    // no clock: their next_at is stamped by /arrive and cleared by /ack, so the
    // client must never roll it. Only meaningful online (it arms the server push
    // scheduler); offline the reconnect does a fresh checkAlarms that catches up.
    if (net.online) {
      for (const a of alarms) {
        // Location reminders carry no clock (arms via /arrive); kind='anytime'
        // has one, but a fresh random minute is fine to compute repeatedly
        // (hmForAlarmDay is seeded per-day, so this is a no-op most polls).
        if (a.kind === 'location' || isTmp(a.id)) continue;
        if (a.snoozeUntil && new Date(a.snoozeUntil) > ref) continue;
        const want = isoOrNull(nextAlarmOccurrence(a, ref));
        if (want !== (a.nextAt || null)) api.scheduleAlarm(a.id, want);
      }
    }

    syncGeofenceWatch();
    renderAlarmbar();
    // Nudges (kind='anytime') are soft — they don't count toward the 🔔 badge.
    updateAgendaBadge(alarms.filter((a) => a.triggered && a.kind !== 'anytime').length);
    if (changed) {
      renderTabbar();
      renderPinbar();
    }
    if (changed || kindsChanged) {
      if (currentId) await render();
    }
    if (changed) {
      if (!agendaOverlay.classList.contains('hidden')) openAgenda();
    }

    // kind='anytime' is excluded here — it's the *soft* reminder kind (see
    // db.js/alarm-scheduler.js): grid/tab/pin tint and the agenda still pick it
    // up via `triggered` above, but it never opens the hard "⏰ Alarm" popup or
    // a foreground Notification. Its own surface is maybeShowNudgeToast, below.
    const ringing = alarms.filter((a) => a.triggered && a.kind !== 'anytime' && !alarmDismissed.has(a.id));
    // Auto-open only at startup or when something newly fired — not on every
    // poll while an alarm sits unacknowledged (the bar/grid tint show that).
    if (popup && changed && ringing.length) showAlarmPopup(ringing);
    notifyAlarms(ringing);
    if (nudge) maybeShowNudgeToast();
  }

  // Foreground fallback notification (the server push covers the background
  // case). Android/installed PWAs reject `new Notification()`, so go through
  // the service worker registration.
  function notifyAlarms(ringing) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if (!('serviceWorker' in navigator)) return;
    const fresh = ringing.filter((a) => !alarmNotified.has(a.id));
    if (!fresh.length) return;
    navigator.serviceWorker.ready
      .then((reg) => {
        fresh.forEach((a) => {
          alarmNotified.add(a.id);
          reg.showNotification(`⏰ ${a.title}`, {
            body: alarmWhenText(a),
            tag: `alarm-${a.noteId}`,
            renotify: true,
            data: { url: `/#${a.noteId}` },
          });
        });
      })
      .catch(() => {});
  }

  function hideAlarmPopupRow(row) {
    row.remove();
    if (!alarmPopupList.childElementCount) alarmPopupOverlay.classList.add('hidden');
  }

  // A "Snooze…" dropdown for one reminder, shared by the ring popup and the
  // agenda. `after` runs once the snooze has been persisted and alarms refreshed.
  function buildSnoozeSelect(a, after) {
    const sel = document.createElement('select');
    sel.className = 'apo-snooze';
    sel.title = 'Remind me again later';
    const ph = document.createElement('option');
    ph.value = '';
    ph.textContent = 'Snooze…';
    sel.appendChild(ph);
    SNOOZE_OPTIONS.forEach((opt, i) => {
      const o = document.createElement('option');
      o.value = String(i);
      o.textContent = opt.label;
      sel.appendChild(o);
    });
    sel.addEventListener('change', async () => {
      const opt = SNOOZE_OPTIONS[Number(sel.value)];
      sel.value = '';
      if (!opt) return;
      await api.snoozeAlarm(a.id, snoozeUntilIso(opt));
      alarmDismissed.delete(a.id);
      await checkAlarms({ popup: false });
      if (after) after();
    });
    return sel;
  }

  function showAlarmPopup(ringing) {
    alarmPopupList.innerHTML = '';
    ringing.forEach((a) => {
      const row = document.createElement('div');
      row.className = 'alarm-popup-item';

      const info = document.createElement('div');
      info.className = 'apo-info';
      const t = document.createElement('div');
      t.className = 'apo-title';
      t.textContent = a.title;
      const w = document.createElement('div');
      w.className = 'apo-when';
      w.textContent = alarmWhenText(a);
      info.appendChild(t);
      info.appendChild(w);

      const snooze = buildSnoozeSelect(a, () => hideAlarmPopupRow(row));

      const skip = document.createElement('button');
      skip.className = 'apo-skip secondary';
      skip.textContent = 'Skip';
      skip.title = 'Not this time — quiet until it next goes off';
      skip.addEventListener('click', () => {
        hideAlarmPopupRow(row);
        finishReminder(a, 'skip');
      });

      const ok = document.createElement('button');
      ok.className = 'apo-ok';
      ok.textContent = 'Done';
      ok.title = 'Done — quiet until it next goes off';
      ok.addEventListener('click', () => {
        hideAlarmPopupRow(row);
        finishReminder(a, 'done');
      });

      const x = document.createElement('button');
      x.className = 'apo-x';
      x.textContent = '✕';
      x.title = 'Dismiss — show again on next start';
      x.addEventListener('click', () => {
        alarmDismissed.add(a.id);
        hideAlarmPopupRow(row);
      });

      row.appendChild(info);
      row.appendChild(snooze);
      row.appendChild(skip);
      row.appendChild(ok);
      row.appendChild(x);
      alarmPopupList.appendChild(row);
    });
    alarmPopupOverlay.classList.remove('hidden');
  }

  // --- Agenda: one "what's due" view across every reminder --------------------
  function startOfDay(x) {
    const d = new Date(x);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  // A reminder's next fire instant, snooze-aware: the snooze time while it is
  // still in the future, else the next normal occurrence (null once a one-shot
  // has passed).
  function effectiveNextFire(a, ref = new Date()) {
    if (a.snoozeUntil) {
      const s = new Date(a.snoozeUntil);
      if (s > ref) return s;
    }
    return nextAlarmOccurrence(a, ref);
  }

  function agendaWhenText(d, ref = new Date()) {
    if (!d) return '';
    const hh = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const dd = Math.round((startOfDay(d) - startOfDay(ref)) / 86400000);
    if (dd === 0) return `Today ${hh}`;
    if (dd === 1) return `Tomorrow ${hh}`;
    if (dd > 1 && dd < 7) return `${d.toLocaleDateString(undefined, { weekday: 'short' })} ${hh}`;
    return `${d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })} ${hh}`;
  }

  function updateAgendaBadge(n) {
    if (n > 0) {
      agendaBadge.textContent = n > 9 ? '9+' : String(n);
      agendaBadge.classList.remove('hidden');
    } else {
      agendaBadge.classList.add('hidden');
    }
  }

  // ✅ on an agenda to-do / waiting / open-task row (reminder rows have 🔕
  // instead): close that note (status → done), same as the editor's
  // status menu — including its done-cascade dialog when the note belongs to
  // the scope currently open (hierarchyParents/allNotesCache only cover that
  // one). A note from the other scope (a space row while personal is open)
  // goes straight to the server: online-only, no cascade, and never mirrored
  // into this scope's cache. Done notes drop out of the agenda (and their
  // reminders stop ringing), so the list simply redraws without it.
  function agendaDoneButton(noteId, shareId) {
    const b = document.createElement('button');
    b.className = 'agenda-done';
    b.textContent = '✅';
    b.title = 'Mark the note done';
    b.addEventListener('click', async () => {
      b.disabled = true;
      let historyId = null;
      try {
        const inScope = (shareId == null ? null : shareId) === (currentSpace ? currentSpace.id : null);
        const note = inScope ? allNotesCache.find((n) => n.id === noteId) : null;
        if (note) {
          const cascade = await openStatusCascadeDialog(note, note.status, 'done');
          if (cascade == null) {
            b.disabled = false;
            return; // dialog cancelled
          }
          const updated = await api.setStatus(noteId, 'done', cascade);
          historyId = updated && updated.historyId;
          if (currentNote && currentNote.id === noteId) currentNote = updated;
          allNotesCache = await api.listNotes();
        } else {
          historyId = (await putJson(`/api/notes/${noteId}/status`, { status: 'done' })).historyId;
        }
      } catch {
        b.disabled = false;
        toast(navigator.onLine ? "Couldn't mark it done." : 'Space notes need a connection.');
        return;
      }
      renderPinbar();
      await checkAlarms({ popup: false });
      renderAlarmbar();
      render();
      openAgenda();
      undoToast('Marked done', historyId, async () => {
        await checkAlarms({ popup: false });
        renderAlarmbar();
        if (!agendaOverlay.classList.contains('hidden')) openAgenda();
      });
    });
    return b;
  }

  function agendaRow(a, overdue) {
    const row = document.createElement('div');
    row.className = 'agenda-item' + (overdue ? ' agenda-overdue' : '');

    const info = document.createElement('div');
    info.className = 'agenda-info';
    const t = document.createElement('div');
    t.className = 'agenda-title linkish';
    t.textContent = a.title;
    t.addEventListener('click', () => {
      agendaOverlay.classList.add('hidden');
      jumpTo(a.noteId, 'agenda');
    });
    const w = document.createElement('div');
    w.className = 'agenda-when';
    const snoozed = a.snoozeUntil && new Date(a.snoozeUntil) > new Date();
    // kind='anytime' always reads as "🌊 Sometime 08:00–23:00" (alarmWhenText)
    // rather than the resolved clock instant (agendaWhenText) — it's in its
    // own end-of-agenda section regardless of overdue, so `overdue` here is
    // only ever true for a real time/location reminder.
    w.textContent = snoozed
      ? `Snoozed · ${agendaWhenText(a.fireAt)}`
      : overdue || a.kind === 'anytime'
        ? alarmWhenText(a)
        : agendaWhenText(a.fireAt);
    info.appendChild(t);
    info.appendChild(w);

    const snooze = buildSnoozeSelect(a, openAgenda);
    const ok = document.createElement('button');
    ok.className = 'agenda-ok';
    ok.textContent = '✓';
    ok.title = 'Done — quiet until it next goes off';
    ok.addEventListener('click', () => finishReminder(a, 'done', openAgenda));
    const skip = document.createElement('button');
    skip.className = 'agenda-skip';
    skip.textContent = '⏭';
    skip.title = 'Skip — not this time';
    skip.addEventListener('click', () => finishReminder(a, 'skip', openAgenda));

    // Remove the reminder outright (not just this ring) — undoable via the
    // toast, so no confirm.
    const remove = document.createElement('button');
    remove.className = 'agenda-remove';
    remove.textContent = '🔕';
    remove.title = 'Remove this reminder';
    remove.addEventListener('click', async () => {
      remove.disabled = true;
      let r = null;
      try {
        r = await api.removeAlarm(a.id);
      } catch {
        remove.disabled = false;
        toast("Couldn't remove the reminder.");
        return;
      }
      // Same as the alarm editor's Remove: remember the settings in
      // last_reminder so re-adding one starts from them.
      const { kind, time, days, date, lat, lon, radiusM, geo, windowStart, windowEnd, track } = a;
      const last = JSON.stringify({ kind, time, days, date, lat, lon, radiusM, geo, windowStart, windowEnd, track });
      const cached = allNotesCache.find((n) => n.id === a.noteId);
      if (cached) cached.last_reminder = last;
      if (currentNote && currentNote.id === a.noteId) currentNote.last_reminder = last;
      await afterAlarmChange();
      openAgenda();
      undoToast('Reminder removed', r && r.historyId);
    });

    row.appendChild(info);
    row.appendChild(snooze);
    // ✓/⏭ only on a reminder that's going off right now — and not on an
    // info-only nudge (track 0), which has nothing to answer.
    if (a.triggered && !(a.kind === 'anytime' && !a.track)) row.append(skip, ok);
    row.appendChild(remove);
    return row;
  }

  // A note carrying unchecked `- [ ]` tasks — the agenda's secondary list.
  // Counts come from GET /api/agenda (the client note cache has no `content`).
  function openTaskRow(t) {
    const row = document.createElement('div');
    row.className = 'agenda-item agenda-task';
    const info = document.createElement('div');
    info.className = 'agenda-info';
    const title = document.createElement('div');
    title.className = 'agenda-title linkish';
    title.textContent = t.title;
    title.addEventListener('click', () => {
      agendaOverlay.classList.add('hidden');
      jumpTo(t.noteId, 'agenda');
    });
    const w = document.createElement('div');
    w.className = 'agenda-when';
    w.textContent = `${t.open} open task${t.open === 1 ? '' : 's'}`;
    info.appendChild(title);
    info.appendChild(w);
    row.appendChild(info);
    row.appendChild(agendaDoneButton(t.noteId, t.shareId));
    return row;
  }

  // A standing location reminder (armed, not ringing) — no clock, so no snooze.
  function placeRow(a) {
    const row = document.createElement('div');
    row.className = 'agenda-item agenda-place';
    const info = document.createElement('div');
    info.className = 'agenda-info';
    const t = document.createElement('div');
    t.className = 'agenda-title linkish';
    t.textContent = a.title;
    t.addEventListener('click', () => {
      agendaOverlay.classList.add('hidden');
      jumpTo(a.noteId, 'agenda');
    });
    const w = document.createElement('div');
    w.className = 'agenda-when';
    w.textContent = `When you arrive · ${a.radiusM || 250} m`;
    info.appendChild(t);
    info.appendChild(w);
    row.appendChild(info);
    const mapB = document.createElement('button');
    mapB.className = 'agenda-ok';
    mapB.textContent = '📍';
    mapB.title = 'Show on map';
    mapB.addEventListener('click', () => {
      agendaOverlay.classList.add('hidden');
      openMap();
    });
    row.appendChild(mapB);
    return row;
  }

  // A note the user flagged to-do via the center-cell status button (also
  // used for waiting and orphaned notes — `withDone` false for orphans, which
  // aren't tasks, just notes nothing links to).
  function todoRow(t, withDone = true) {
    const row = document.createElement('div');
    row.className = 'agenda-item agenda-task';
    const info = document.createElement('div');
    info.className = 'agenda-info';
    const title = document.createElement('div');
    title.className = 'agenda-title linkish';
    title.textContent = t.title;
    title.addEventListener('click', () => {
      agendaOverlay.classList.add('hidden');
      jumpTo(t.noteId, 'agenda');
    });
    info.appendChild(title);
    row.appendChild(info);
    if (withDone) row.appendChild(agendaDoneButton(t.noteId, t.shareId));
    return row;
  }

  // Once this account's content is encrypted (docs/plan/08-offline-privacy.md
  // §3.5), server/agenda.js can no longer scan notes.content for open
  // `- [ ]` tasks or todo @tags — it only ever reads reminders (plaintext by
  // design) now. Recompute both from the local mirror instead, which already
  // holds decrypted plaintext (see decryptIncoming) — an additive override
  // in openAgenda below, not a server contract change; GET /api/agenda's
  // shape stays the same either way.
  const CLIENT_TAG_RE = /(?:^|\s)@([a-zA-Z][\w-]*)/g; // keep in sync with server/tags.js
  function clientExtractTags(text) {
    if (!text) return [];
    const out = new Set();
    for (const m of String(text).matchAll(CLIENT_TAG_RE)) out.add(m[1].toLowerCase());
    return [...out];
  }
  // Same grammar as server/agenda.js's OPEN_TASK_RE / toggleTaskInSource above.
  const CLIENT_OPEN_TASK_RE = /^[ \t]*(?:[-*+]|\d+\.)[ \t]+\[ \][ \t]*\S/gm;
  const CLIENT_OPEN_TASKS_LIMIT = 20;

  async function localOpenTasksAndTodos() {
    const notesArr = await cache.cachedList();
    const openTasks = [];
    for (const n of notesArr) {
      if (n.content == null) continue; // not cached, or locked — can't scan it
      if (n.status === 'done' || n.status === 'deleted') continue; // same as server/agenda.js
      const open = (n.content.match(CLIENT_OPEN_TASK_RE) || []).length;
      if (open > 0) openTasks.push({ noteId: n.id, title: n.title, open, updatedAt: n.updated_at });
    }
    openTasks.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));

    const todos = notesArr
      .filter((n) => n.status === 'todo')
      .map((n) => ({
        noteId: n.id,
        title: n.title,
        updatedAt: n.updated_at,
        tags:
          n.content == null
            ? []
            : [...new Set([...clientExtractTags(n.title), ...clientExtractTags(n.content)])],
      }));

    return { openTasks: openTasks.slice(0, CLIENT_OPEN_TASKS_LIMIT), todos };
  }

  // 'done' notes are finished business: the agenda (reminders, to-dos, open
  // tasks, orphans) leaves them out, matching server/agenda.js.
  function noteIsDone(id) {
    const n = allNotesCache.find((x) => x.id === id);
    return !!n && n.status === 'done';
  }
  // Same for a reminder: its note may be outside allNotesCache (a space note
  // seen from the personal view), so fall back to the status the server
  // attached to the reminder (server/reminders.js's serialize).
  function alarmNoteDone(a) {
    return noteIsDone(a.noteId) || a.noteStatus === 'done';
  }

  async function openAgenda() {
    agendaOverlay.classList.remove('hidden');
    agendaBody.textContent = 'Loading…';
    const ref = new Date();
    const list = (await api.listAlarms()).filter((a) => !alarmNoteDone(a)).map((a) => ({
      ...a,
      triggered: alarmTriggered(a, ref),
      fireAt: effectiveNextFire(a, ref),
    }));

    // Secondary lists (server-computed): notes flagged to-do, then notes
    // carrying open `- [ ]` tasks in their body. The server can't see into
    // ciphertext, so as soon as this account encrypts anything at all — one
    // locked note is enough (docs/encryption.md) — its answer for the
    // personal half is incomplete and the local recompute replaces it
    // wholesale (see localOpenTasksAndTodos above; it scans every personal
    // note in the plaintext mirror, locked or not).
    const extra = await api.agenda();
    if (extra && encryptionReady()) {
      // Space notes are plaintext (only personal ones are encrypted), so the
      // server's rows for them — tagged shareId — are right and stay; only
      // the personal half is swapped for the local recompute.
      const local = await localOpenTasksAndTodos();
      const spaceRows = (rows) => (rows || []).filter((r) => r.shareId != null);
      extra.openTasks = [...local.openTasks, ...spaceRows(extra.openTasks)]
        .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
        .slice(0, CLIENT_OPEN_TASKS_LIMIT);
      extra.todos = [...local.todos, ...spaceRows(extra.todos)].sort((a, b) =>
        String(b.updatedAt).localeCompare(String(a.updatedAt))
      );
    }
    // Everything is grouped by space — personal first, then each space by
    // name — with the usual sections inside each (server/digest.js's bySpace
    // does the same for the digest). Space headings only appear once
    // something actually comes from a space, so a personal-only agenda reads
    // exactly as before. Reminders, to-dos, tasks and orphans carry
    // shareId/shareTitle from the server; waiting comes from allNotesCache,
    // i.e. whichever scope is open.
    const groups = new Map();
    const groupFor = (key, title) => {
      if (!groups.has(key)) {
        groups.set(key, {
          key,
          title: key == null ? 'Personal' : title || 'Shared space',
          buckets: { overdue: [], today: [], week: [], later: [] },
          places: [],
          todos: [],
          waiting: [],
          openTasks: [],
          orphans: [],
          nudges: [],
        });
      }
      return groups.get(key);
    };
    const groupOf = (r) => groupFor(r.shareId != null ? r.shareId : null, r.shareTitle);

    for (const a of list) {
      const g = groupOf(a);
      // kind='anytime' has no committed clock time to bucket by — showing it
      // as "Overdue"/"Today" would misrepresent a reminder that was
      // deliberately left untimed. It gets its own section at the end instead
      // (see 'Nudges' below), whether due or not.
      if (a.kind === 'anytime') {
        g.nudges.push(a);
        continue;
      }
      if (a.triggered) {
        g.buckets.overdue.push(a);
        continue;
      }
      // Standing geofence reminders that aren't currently ringing.
      if (a.kind === 'location') g.places.push(a);
      if (!a.fireAt) continue; // acked one-shot in the past — nothing to show
      const dd = Math.round((startOfDay(a.fireAt) - startOfDay(ref)) / 86400000);
      if (dd <= 0) g.buckets.today.push(a);
      else if (dd < 7) g.buckets.week.push(a);
      else g.buckets.later.push(a);
    }
    ((extra && extra.todos) || []).forEach((t) => groupOf(t).todos.push(t));
    ((extra && extra.openTasks) || []).forEach((t) => groupOf(t).openTasks.push(t));
    ((extra && extra.orphans) || []).forEach((o) => groupOf(o).orphans.push(o));
    // Waiting: local (allNotesCache already has status for every note) — not
    // server-computed like the others, since it's deliberately left out of
    // buildAgenda/the digest (blocked on someone else isn't something to
    // act on yet, so it shouldn't be pushed/emailed as if it were).
    allNotesCache
      .filter((n) => n.status === 'waiting')
      .forEach((n) =>
        groupFor(n.share_id != null ? n.share_id : null, currentSpace && currentSpace.title).waiting.push({
          noteId: n.id,
          title: n.title,
          shareId: n.share_id,
        })
      );

    agendaBody.innerHTML = '';
    let any = false;
    const heading = (text) => {
      any = true;
      const h = document.createElement('h3');
      h.textContent = text;
      agendaBody.appendChild(h);
    };
    const renderTagGroups = (items) => {
      const byTag = new Map();
      const untagged = [];
      items.forEach((t) => {
        const tags = t.tags || [];
        if (!tags.length) {
          untagged.push(t);
          return;
        }
        tags.forEach((tag) => {
          if (!byTag.has(tag)) byTag.set(tag, []);
          byTag.get(tag).push(t);
        });
      });
      [...byTag.keys()].sort().forEach((tag) => {
        const sub = document.createElement('div');
        sub.className = 'agenda-subhead';
        sub.textContent = `@${tag}`;
        agendaBody.appendChild(sub);
        byTag.get(tag).forEach((t) => agendaBody.appendChild(todoRow(t)));
      });
      if (untagged.length) {
        if (byTag.size) {
          const sub = document.createElement('div');
          sub.className = 'agenda-subhead';
          sub.textContent = 'Other';
          agendaBody.appendChild(sub);
        }
        untagged.forEach((t) => agendaBody.appendChild(todoRow(t)));
      }
    };

    // A group can end up empty (its only reminder was an acked one-shot).
    const nonEmpty = (g) =>
      Object.values(g.buckets).some((l) => l.length) ||
      [g.places, g.todos, g.waiting, g.openTasks, g.orphans, g.nudges].some((l) => l.length);
    const ordered = [...groups.values()]
      .filter(nonEmpty)
      .sort((a, b) => (a.key == null ? -1 : b.key == null ? 1 : a.title.localeCompare(b.title)));
    const showSpaceHeads = ordered.some((g) => g.key != null);
    for (const g of ordered) {
      if (showSpaceHeads) {
        const sub = document.createElement('div');
        sub.className = 'agenda-spacehead';
        sub.textContent = g.key == null ? `👤 ${g.title}` : `🔗 ${g.title}`;
        agendaBody.appendChild(sub);
      }
      for (const [label, items] of [
        ['Overdue', g.buckets.overdue],
        ['Today', g.buckets.today],
        ['This week', g.buckets.week],
        ['Later', g.buckets.later],
      ]) {
        if (!items.length) continue;
        items.sort((x, y) => (x.fireAt || 0) - (y.fireAt || 0));
        heading(label);
        items.forEach((a) => agendaBody.appendChild(agendaRow(a, label === 'Overdue')));
      }
      if (g.places.length) {
        heading('Places');
        g.places.forEach((a) => agendaBody.appendChild(placeRow(a)));
      }
      // To-dos are further grouped by @context tag (server/tags.js).
      if (g.todos.length) {
        heading('To-do');
        renderTagGroups(g.todos);
      }
      if (g.waiting.length) {
        heading('Waiting');
        g.waiting.forEach((t) => agendaBody.appendChild(todoRow(t)));
      }
      if (g.openTasks.length) {
        heading('Open tasks');
        g.openTasks.forEach((t) => agendaBody.appendChild(openTaskRow(t)));
      }
      // Structurally disconnected notes (no links at all) — easy to forget since
      // nothing points at them and they never turn up while navigating the grid.
      if (g.orphans.length) {
        heading('Orphaned notes');
        g.orphans.forEach((o) => agendaBody.appendChild(todoRow(o, false)));
      }
      // "Anytime" nudges — deliberately last: due ones ring no differently from
      // upcoming ones here (no popup/push either, see checkAlarms), so there's
      // nothing urgent about their position, unlike everything above.
      if (g.nudges.length) {
        g.nudges.sort((x, y) => y.triggered - x.triggered || (x.fireAt || 0) - (y.fireAt || 0));
        heading('Nudges');
        g.nudges.forEach((a) => agendaBody.appendChild(agendaRow(a, false)));
      }
    }

    if (!any) {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Nothing scheduled.';
      agendaBody.appendChild(p);
    }
  }

  agendaBtn.addEventListener('click', openAgenda);
  agendaClose.addEventListener('click', () => agendaOverlay.classList.add('hidden'));
  agendaOverlay.addEventListener('click', (e) => {
    if (e.target === agendaOverlay) agendaOverlay.classList.add('hidden');
  });

  // --- Alarm editor (Android-style: time wheel + weekday circles + one-time date) ---
  function selectedAlarmDays() {
    return [...alarmDaysRow.querySelectorAll('.alarm-day-btn.active')].map((b) => Number(b.dataset.day));
  }

  function syncAlarmDateVisibility() {
    alarmDateWrap.classList.toggle('hidden', selectedAlarmDays().length > 0);
  }

  function defaultAlarmDate(hhmm) {
    const [h, m] = (hhmm || '00:00').split(':').map(Number);
    const d = new Date();
    const at = new Date();
    at.setHours(h, m, 0, 0);
    if (at <= d) d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
  }

  // 'time' (clock) vs 'anytime' (untimed nudge, day pattern + window) vs
  // 'location' (geofence) — the three alarm-editor modes.
  let alarmKind = 'time';
  // The place chosen in the current editor session (current-location or map
  // pick); null falls back to the note's own lat/lon.
  let alarmPickedLoc = null;
  // Whether this editor session has already applied the nudge day defaults
  // (see the alarmKindRow click handler).
  let alarmNudgeDefaultsDone = false;

  function currentAlarmLoc() {
    if (alarmPickedLoc) return alarmPickedLoc;
    const n = alarmEditNote;
    if (n && Number.isFinite(n.lat) && Number.isFinite(n.lon)) {
      return { lat: n.lat, lon: n.lon, fromNote: true };
    }
    return null;
  }

  function refreshAlarmLocReadout() {
    const loc = currentAlarmLoc();
    if (!loc) {
      alarmLocReadout.textContent = 'No location set';
      return;
    }
    const coords = `${loc.lat.toFixed(5)}, ${loc.lon.toFixed(5)}`;
    alarmLocReadout.textContent = loc.fromNote ? `Note's location · ${coords}` : coords;
  }

  function setAlarmKind(kind) {
    alarmKind = kind === 'location' ? 'location' : kind === 'anytime' ? 'anytime' : 'time';
    alarmKindRow.querySelectorAll('button').forEach((b) => {
      b.classList.toggle('active', b.dataset.kind === alarmKind);
    });
    alarmTimeFields.classList.toggle('hidden', alarmKind === 'location');
    alarmPlaceFields.classList.toggle('hidden', alarmKind !== 'location');
    // Within alarm-time-fields (shown for both 'time' and 'anytime' — they
    // share the days/date repeat picker below), swap the single clock input
    // for the window pair, or back.
    alarmTimeInput.classList.toggle('hidden', alarmKind === 'anytime');
    alarmWindowFields.classList.toggle('hidden', alarmKind !== 'anytime');
    if (alarmKind === 'location') refreshAlarmLocReadout();
  }

  // --- Note → other apps (editor ➕ → "Share to app…") ---
  // The OS share sheet (Web Share API) with this note: its (decrypted) text,
  // or the attachment file itself. Without a share sheet (desktop Firefox),
  // the text goes to the clipboard instead.
  function plainShareText(note) {
    // [[Title]] / [[#id]] mean nothing outside the app — keep just the title.
    return String(note.content || '')
      .replace(/\[\[([^\][\n]+?)\]\]/g, (m, target) => {
        const hit = wikiResolve(target);
        return hit ? hit.title : target.replace(/^#/, '');
      })
      .trim();
  }

  async function shareNoteToApp(note) {
    const title = note.title || '';
    const text = plainShareText(note);
    const data = { title };
    if (note.type === 'app' && note.attachment_path) {
      data.url = new URL(note.attachment_path, location.href).href;
      if (text) data.text = text;
    } else if (note.type === 'contact') {
      let c = {};
      try {
        c = JSON.parse(note.attachment_path || '{}');
      } catch {}
      data.text = [c.name || title, c.phone, c.email, text].filter(Boolean).join('\n');
    } else if ((note.type === 'image' || note.type === 'audio' || note.type === 'file') && note.attachment_path) {
      // navigator.share() has to run within a few seconds of the tap, so
      // prefer the offline copy (instant), else fetch; a slow fetch gets a
      // second tap via the toast instead of failing silently.
      const started = Date.now();
      let blob = null;
      try {
        const rec = store ? await store.get('assets', note.attachment_path) : null;
        blob = rec && rec.blob ? rec.blob : null;
        if (!blob && navigator.onLine) {
          const r = await fetch(note.attachment_path);
          if (r.ok) blob = await r.blob();
        }
      } catch {
        blob = null;
      }
      if (blob) {
        const name = note.attachment_path.split('/').pop();
        const file = new File([blob], name, { type: blob.type || 'application/octet-stream' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          const fileData = { files: [file], title };
          if (text) fileData.text = text;
          if (Date.now() - started < 3000) return runShare(fileData);
          toast('File ready', { action: 'Share', duration: 8000, onClick: () => runShare(fileData) });
          return;
        }
      }
      if (!text) {
        toast(navigator.onLine ? "This file can't be shared from here." : 'Not available offline.');
        return;
      }
      data.text = text;
    } else {
      if (note.content == null) {
        toast('Not available offline.');
        return;
      }
      data.text = text;
    }
    return runShare(data);
  }

  async function runShare(data) {
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch (err) {
        if (err && err.name !== 'AbortError') toast("Couldn't open the share sheet.");
      }
      return;
    }
    const plain = [data.title, data.text, data.url].filter(Boolean).join('\n\n');
    try {
      await navigator.clipboard.writeText(plain);
      toast('Copied to clipboard');
    } catch {
      toast("Sharing isn't supported in this browser.");
    }
  }

  // --- Reminder → phone (⏰ in the note editor, when the note has a timed
  // reminder): "Add to calendar" (Google Calendar event template, offered
  // only while no calendar subscription is polling the feed) and
  // "Add phone alarm" (Android clock app, via the companion APK's
  // SetAlarmActivity — Chrome won't launch the clock's own SET_ALARM intent
  // from a page). Both are one-way copies: later edits here don't follow.
  const isAndroid = /Android/i.test(navigator.userAgent);
  const CALENDAR_LIVE_MS = 3 * 24 * 60 * 60 * 1000;

  function calendarFeedLive() {
    return !!calendarFetchedAt && Date.now() - Date.parse(calendarFetchedAt) < CALENDAR_LIVE_MS;
  }

  function calendarFeedUrl() {
    return calendarToken ? `${location.origin}/calendar.ics?token=${calendarToken}` : '';
  }

  const ICS_BYDAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const compactLocal = (d) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T` +
    `${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

  // A Google Calendar "new event" link for a kind='time' reminder, in the
  // viewer's zone (same wall-clock semantics the reminder itself has).
  function googleCalendarEventUrl(a, title) {
    let start = nextAlarmOccurrence(a, new Date());
    if (!start && a.date) {
      start = new Date(`${a.date}T${a.time}:00`);
    }
    if (!start) return null;
    const end = new Date(start.getTime() + 15 * 60 * 1000);
    const p = new URLSearchParams({
      action: 'TEMPLATE',
      text: title || 'Reminder',
      dates: `${compactLocal(start)}/${compactLocal(end)}`,
      details: `${location.origin}/#${a.noteId}`,
    });
    try {
      p.set('ctz', Intl.DateTimeFormat().resolvedOptions().timeZone);
    } catch {}
    if (a.days && a.days.length) p.set('recur', `RRULE:FREQ=WEEKLY;BYDAY=${a.days.map((d) => ICS_BYDAY[d]).join(',')}`);
    return `https://calendar.google.com/calendar/render?${p}`;
  }

  // A clock alarm is a time of day + weekdays, no date: fine for a repeating
  // reminder, or a one-time one within the next 24 h — anything further out
  // would ring on the wrong day.
  function phoneAlarmFits(a) {
    if (a.kind !== 'time' || !/^\d{2}:\d{2}$/.test(a.time || '')) return false;
    if (a.days && a.days.length) return true;
    const next = nextAlarmOccurrence(a, new Date());
    return !!next && next.getTime() - Date.now() < 24 * 60 * 60 * 1000;
  }

  // intent: URL for the companion APK's SetAlarmActivity (notes-android). If
  // the app (or a build with that activity) isn't installed, Chrome follows
  // browser_fallback_url instead — the Integrate section, to download it.
  function alarmIntentUrl(a, title) {
    const [h, m] = a.time.split(':').map(Number);
    const q = new URLSearchParams({ hour: String(h), minutes: String(m), label: (title || 'Reminder').slice(0, 100) });
    if (a.days && a.days.length) q.set('days', a.days.join(','));
    const fallback = encodeURIComponent(`${location.origin}/?d=integrate`);
    return `intent://alarm?${q}#Intent;scheme=iaainotes;package=se.iaai.notes;S.browser_fallback_url=${fallback};end`;
  }

  // ⏰ in the note editor: straight to the reminder editor, unless there's a
  // timed reminder with somewhere else to send it.
  function onAlarmButton(anchor, note) {
    const items = reminderExportItems(note);
    if (!items.length) return openAlarmEditor(note);
    openActionMenu(anchor, [{ label: '✏️ Edit reminder', onClick: () => openAlarmEditor(note) }, ...items]);
  }

  // "Add to calendar" / "Add phone alarm" for a note's timed reminder, where
  // they apply (empty otherwise) — the ⏰ button's menu and the grid card menu.
  function reminderExportItems(note) {
    const a = alarms.find((x) => x.noteId === note.id && x.kind === 'time');
    const items = [];
    if (a && !calendarFeedLive()) {
      const url = googleCalendarEventUrl(a, note.title);
      if (url) items.push({ label: '📅 Add to calendar', onClick: () => window.open(url, '_blank', 'noopener') });
    }
    if (a && isAndroid && phoneAlarmFits(a)) {
      items.push({ label: '⏰ Add phone alarm', onClick: () => (location.href = alarmIntentUrl(a, note.title)) });
    }
    return items;
  }

  // The 🏷️ tag picker (note editor footer + the create dialog's menu row):
  // `insertTag(tag)` gets the cleaned tag; insertTagAt drops it into a
  // textarea at the cursor.
  function insertTagAt(content, tag) {
    const pos = content.selectionStart;
    const before = content.value.slice(0, pos);
    const needsSpace = pos > 0 && !/\s$/.test(before);
    const insert = `${needsSpace ? ' ' : ''}@${tag} `;
    content.value = before + insert + content.value.slice(content.selectionEnd);
    const newPos = pos + insert.length;
    content.dispatchEvent(new Event('input'));
    content.focus();
    content.setSelectionRange(newPos, newPos);
  }

  async function openTagModal(insertTag) {
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    const box = document.createElement('div');
    box.className = 'picker tag-modal';
    overlay.appendChild(box);
    const close = () => {
      overlay.remove();
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });

    const h = document.createElement('h2');
    h.textContent = 'Add a tag';
    box.appendChild(h);

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'New tag — e.g. phone';
    input.autocomplete = 'off';
    box.appendChild(input);

    const results = document.createElement('div');
    results.className = 'picker-results';
    box.appendChild(results);

    // Same normalization either way in: a picked existing tag is already
    // clean, but free-typed text (leading @, stray spaces) gets tidied up
    // so it stays a single `@word` token in the note text.
    function commit(raw) {
      const tag = raw.trim().replace(/^@+/, '').trim().replace(/\s+/g, '-');
      if (!tag) return;
      insertTag(tag);
      close();
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commit(input.value);
      }
    });

    const addBtn = document.createElement('button');
    addBtn.textContent = 'Add';
    addBtn.addEventListener('click', () => commit(input.value));

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'secondary';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.addEventListener('click', close);

    const actionsRow = document.createElement('div');
    actionsRow.className = 'picker-actions';
    actionsRow.appendChild(addBtn);
    actionsRow.appendChild(cancelBtn);
    box.appendChild(actionsRow);

    document.body.appendChild(overlay);
    input.focus();

    const tags = await api.getTags();
    results.innerHTML = '';
    if (!tags.length) {
      const p = document.createElement('p');
      p.className = 'picker-hint';
      p.textContent = 'No tags yet — type one above.';
      results.appendChild(p);
      return;
    }
    const label = document.createElement('p');
    label.className = 'picker-hint';
    label.textContent = 'Or pick one already in use:';
    results.appendChild(label);
    tags.forEach((t) => {
      const div = document.createElement('div');
      div.className = 'result';
      div.textContent = `@${t}`;
      div.addEventListener('click', () => commit(t));
      results.appendChild(div);
    });
  }

  // The ➕ actions for one note. The single source for both the note editor's
  // ➕ menu and the grid card long-press menu's "Add" section — add a new
  // ➕ action here and both get it. `focus()` resolves to the note once it's
  // the open/centred one (create/attach/connect/space flows all act on
  // currentId); `full()` to the note with its content, without moving
  // anything (share to app). In the editor both are just currentNote.
  function noteAddItems({ anchor, focus, full }) {
    return [
      { label: '📝 Create a note', onClick: async () => (await focus(), openPicker()) },
      { label: '📎 Add / remove attachment', onClick: async () => (await focus(), openPicker({ mode: 'attach' })) },
      { label: '🔗 Connect to note', onClick: async () => (await focus(), openLinkModal()) },
      {
        label: '📲 Share to app…',
        onClick: async () => {
          const n = await full();
          if (n) shareNoteToApp(n);
        },
      },
      // "Share this note…" only outside a space — a shared note is already
      // shared; moving notes between two different shares isn't supported.
      // Referencing a note in another space is just "Connect to note" — its
      // search spans your spaces and makes a cross-space reference.
      ...(!currentSpace
        ? [{ label: '🔗 Share this note…', onClick: async () => openShareFlow(anchor(), await focus()) }]
        : [
            { label: '📤 Remove from space', onClick: async () => removeFromSpaceFlow(await focus()) },
            // Owner-only, like the whole-space viewer link.
            ...(currentSpace.role === 'owner'
              ? [{ label: '👁️ Preview link…', onClick: async () => previewLinkFlow(anchor(), await focus()) }]
              : []),
            // Any role. full(), not focus(): copying needn't move the grid.
            {
              label: '🔑 Private link',
              onClick: async () => {
                const n = await full();
                if (n) privateLinkItem(n).onClick();
              },
            },
          ]),
    ];
  }

  // --- Grid card long-press: every per-note action in one compact menu ---
  // Keep it in step with the editor footer: its ➕ items come from
  // noteAddItems, the connection items from relationMenuItems and the
  // reminder extras from reminderExportItems (all shared); pin / status /
  // delete mirror the footer's 📌 / status / 🗑️ buttons by hand.
  // Quick one-tap actions (pin, delete) at the top level; the
  // rest folded into sections (status, reminder, add, connection), one open
  // at a time (openActionMenu's `children`). Status/pin/delete/share act on
  // the card's note in place; anything the editor runs against "the open
  // note" (create/attach/connect/share into a space, the reminder editor)
  // first centres this note, then runs exactly what the editor's own buttons
  // run. `isCenter` = the centre card (no connection section — it's the
  // note every link is relative to).
  const CARD_STATUSES = [
    ['active', '○', 'Normal'],
    ['waiting', '⏳', 'Waiting'],
    ['todo', '📋', 'To-do'],
    ['done', '✅', 'Done'],
  ];

  async function refreshAfterCardAction(noteId, patch) {
    if (patch && currentNote && currentNote.id === noteId) currentNote = { ...currentNote, ...patch };
    allNotesCache = await api.listNotes();
    renderPinbar();
    renderAlarmbar();
    await loadNeighbors(currentId);
    await render();
    if (!noteOverlay.classList.contains('hidden')) renderNoteFullscreen();
  }

  // The 🔒 row in the card menu (docs/encryption.md). Absent when there is
  // nothing to decide: inside a shared space (no key the other members
  // have), and on an account whose every note is already encrypted by the
  // account-wide switch. First use runs the recovery-key ceremony, then
  // locks the note it was asked about.
  function noteLockMenuItem(n, after) {
    if (currentSpace || n.share_id != null || accountWideEncryption()) return null;
    const locked = Boolean(noteLocked(n.id, n));

    const apply = async (lock) => {
      try {
        await setNoteLocked(n.id, lock);
        // Only the flag changes — the text is the same text, so the patch
        // below is the whole update. Deliberately NOT a re-fetch of the
        // note: that would overwrite whatever is in the open editor, debounced
        // keystrokes included. (A save that lands mid-lock instead makes the
        // compare-and-set fail, which is what the caught error says.)
        await after({ encrypted: lock ? 1 : 0 });
        toast(lock ? '🔒 This note is encrypted.' : 'Encryption removed from this note.');
      } catch (e) {
        toast(e.message || 'Could not change this note’s encryption.');
      }
    };

    if (locked) {
      return {
        label: '🔓 Remove encryption',
        onClick: async () => {
          // Removing it means decrypting it, which this device can't do
          // without the key — say so before asking anything.
          if (encryptionLocked()) {
            return toast('Unlock this device first — Settings → Privacy.');
          }
          const ok = await confirmDialog(
            `Store “${n.title}” as plain text again? The server will be able to read this note’s text from then on.`,
            { confirmLabel: 'Remove encryption' }
          );
          if (ok) await apply(false);
        },
      };
    }

    return {
      label: '🔒 Encrypt this note',
      onClick: async () => {
        if (encryptionLocked()) {
          return toast('Unlock this device first — Settings → Privacy.');
        }
        const ok = await confirmDialog(
          `Encrypt “${n.title}”? Only this note’s text is scrambled — its title, attachments, reminders and position stay readable to the server, which is what keeps search, the agenda and reminders working. ` +
            (encPrefs && encPrefs.salt
              ? 'It opens on any device that has your recovery key.'
              : 'You’ll be given a recovery key to save — without it the text is gone for good.'),
          { confirmLabel: 'Encrypt' }
        );
        if (!ok) return;
        // No key for this account yet: run the one-time ceremony, then come
        // straight back and lock the note that asked for it.
        if (!(encPrefs && encPrefs.salt)) return openEncSetupCeremony(() => apply(true));
        await apply(true);
      },
    };
  }

  function openCardMenu(anchor, card, { isCenter = false } = {}) {
    const n = allNotesCache.find((x) => x.id === card.id) || card;
    const status = CARD_STATUSES.some(([s]) => s === n.status) ? n.status : 'active';
    const face = CARD_STATUSES.find(([s]) => s === status);
    const hasReminder = alarms.some((a) => a.noteId === n.id);
    const focus = async () => {
      if (currentId !== n.id) {
        // From the editor's links list: leave the editor for the new centre.
        if (!noteOverlay.classList.contains('hidden')) closeNoteFullscreen();
        await goTo(n.id, 'neighbor');
      }
      return currentNote;
    };
    const centerCell = () => grid.querySelector('.cell.center') || anchor;

    const items = [
      {
        label: n.pinned ? '📌 Unpin' : '📌 Pin',
        onClick: async () => {
          try {
            const r = n.pinned ? await api.unpinNote(n.id) : await api.pinNote(n.id);
            await refreshAfterCardAction(n.id, { pinned: n.pinned ? 0 : 1 });
            undoToast(n.pinned ? 'Unpinned' : 'Pinned', r && r.historyId);
          } catch (e) {
            toast(e.message || "Couldn't change the pin.");
          }
        },
      },
      {
        label: `${face[1]} Status: ${face[2]}`,
        children: CARD_STATUSES.map(([s, icon, label]) => ({
          label: `${icon} ${label}`,
          active: s === status,
          onClick: async () => {
            if (s === status) return;
            const cascade = await openStatusCascadeDialog(n, status, s);
            if (cascade == null) return;
            try {
              const r = await api.setStatus(n.id, s, cascade);
              await refreshAfterCardAction(n.id, { status: s });
              await checkAlarms({ popup: false });
              undoToast(`${icon} ${label}`, r && r.historyId);
            } catch (e) {
              toast(e.message || "Couldn't change the status.");
            }
          },
        })),
      },
      {
        label: hasReminder ? '⏰ Reminder' : '⏰ Reminder (none)',
        children: [
          {
            label: hasReminder ? '✏️ Edit reminder…' : '➕ Set reminder…',
            onClick: async () => openAlarmEditor(await focus()),
          },
          ...reminderExportItems(n),
        ],
      },
      {
        label: '➕ Add',
        children: noteAddItems({
          anchor: centerCell,
          focus,
          full: async () => (n.id === currentId ? currentNote : api.getNote(n.id)),
        }),
      },
      ...(!isCenter && !card.isRef ? [{ label: '🔀 Connection', children: relationMenuItems(currentId, card) }] : []),
      ...(card.isRef
        ? []
        : [noteLockMenuItem(n, (patch) => refreshAfterCardAction(n.id, patch))].filter(Boolean)),
      {
        label: '🗑️ Delete',
        onClick: async () => {
          if (n.pinned) return toast('Unpin before deleting.');
          if (!(await confirmDialog(`Delete "${n.title}"?`, { confirmLabel: 'Delete', danger: true }))) return;
          try {
            const landing = n.id === currentId ? landingAfterDelete(n.id) : null;
            const r = await api.setStatus(n.id, 'deleted');
            if (n.id === currentId) {
              allNotesCache = await api.listNotes();
              renderPinbar();
              await refreshFromTabs(await api.listTabs());
              await goAfterDelete(landing);
            } else {
              await refreshAfterCardAction(n.id);
            }
            undoToast('Note deleted', r && r.historyId);
          } catch (e) {
            toast(e.message || "Couldn't delete the note.");
          }
        },
      },
    ];
    openActionMenu(anchor, items);
  }

  async function openAlarmEditor(note) {
    alarmEditNote = note;
    alarmPickedLoc = null;
    const current = alarms.find((a) => a.noteId === note.id);
    // No reminder now: start from the last one removed from this note
    // (notes.last_reminder), if any.
    let existing = current;
    if (!existing && note.last_reminder) {
      try {
        existing = await decryptReminderRow(JSON.parse(note.last_reminder));
      } catch {
        existing = null;
      }
    }

    const d = new Date();
    alarmTimeInput.value =
      existing && existing.time
        ? existing.time
        : `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

    const activeDays = new Set(existing ? existing.days : []);
    alarmDaysRow.innerHTML = '';
    ALARM_DAYS.forEach((label, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'alarm-day-btn' + (activeDays.has(ALARM_DAY_NUM[i]) ? ' active' : '');
      b.textContent = label[0];
      b.title = label;
      b.dataset.day = String(ALARM_DAY_NUM[i]);
      b.addEventListener('click', () => {
        b.classList.toggle('active');
        syncAlarmDateVisibility();
      });
      alarmDaysRow.appendChild(b);
    });

    // A remembered one-time date that has already passed isn't a useful default.
    const t = new Date();
    const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    const pastRemembered = !current && existing && existing.date && existing.date < today;
    alarmDateInput.value =
      existing && existing.date && !pastRemembered ? existing.date : defaultAlarmDate(alarmTimeInput.value);
    syncAlarmDateVisibility();

    if (existing && existing.kind === 'location') {
      alarmPickedLoc = { lat: existing.lat, lon: existing.lon };
      alarmRadiusInput.value = String(existing.radiusM || 250);
    } else {
      alarmRadiusInput.value = alarmRadiusInput.value || '250';
    }
    alarmWindowStartInput.value = existing && existing.windowStart ? existing.windowStart : '08:00';
    alarmWindowEndInput.value = existing && existing.windowEnd ? existing.windowEnd : '23:00';
    setAlarmTrack((existing && existing.kind === 'anytime' && existing.track) || 0);
    alarmStatsTarget = current && current.kind === 'anytime' && current.track >= 1 && !isTmp(current.id) ? current : null;
    alarmStatsBtn.classList.toggle('hidden', !alarmStatsTarget);
    // An existing nudge already carries the user's own days (possibly none, if
    // it's a one-time date) — don't let the all-days default below stomp them.
    alarmNudgeDefaultsDone = !!(existing && existing.kind === 'anytime');
    setAlarmKind(existing ? existing.kind : 'time');

    alarmRemoveBtn.classList.toggle('hidden', !current);
    alarmOverlay.classList.remove('hidden');
  }

  function closeAlarmEditor() {
    alarmOverlay.classList.add('hidden');
    alarmEditNote = null;
    alarmPickedLoc = null;
  }

  alarmKindRow.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-kind]');
    if (!b) return;
    // A nudge is almost always "every day, at some point" — so the first time
    // the user picks Nudge in this editor session, fill the shared day row in
    // for them (an empty one would otherwise drop it onto the one-time-date
    // path). Once per session only, so toggling the kind back and forth never
    // overwrites days they went on to change.
    if (b.dataset.kind === 'anytime' && !alarmNudgeDefaultsDone) {
      alarmNudgeDefaultsDone = true;
      alarmDaysRow.querySelectorAll('.alarm-day-btn').forEach((d) => d.classList.add('active'));
      syncAlarmDateVisibility();
    }
    setAlarmKind(b.dataset.kind);
  });

  alarmLocCurrentBtn.addEventListener('click', async () => {
    alarmLocCurrentBtn.disabled = true;
    const loc = await getLocation();
    alarmLocCurrentBtn.disabled = false;
    if (!loc) {
      toast('Location unavailable.');
      return;
    }
    alarmPickedLoc = loc;
    refreshAlarmLocReadout();
  });

  alarmLocPickBtn.addEventListener('click', () => {
    alarmOverlay.classList.add('hidden');
    openMap({
      pick: true,
      onPick: (c) => {
        alarmPickedLoc = c;
        refreshAlarmLocReadout();
      },
      onClose: () => {
        alarmOverlay.classList.remove('hidden');
      },
    });
  });

  async function afterAlarmChange() {
    await checkAlarms({ popup: false });
    if (!noteOverlay.classList.contains('hidden')) renderNoteFullscreen();
    if (!pickerOverlay.classList.contains('hidden')) syncPickerMenu();
  }

  // --- Web Push registration (so alarms ring when the app is closed) ---
  function urlBase64ToUint8Array(base64) {
    const padding = '='.repeat((4 - (base64.length % 4)) % 4);
    const b64 = (base64 + padding).replace(/-/g, '+').replace(/_/g, '/');
    const raw = atob(b64);
    const out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
    return out;
  }

  let pushSyncing = false;
  async function ensurePushSubscription() {
    if (pushSyncing) return;
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    pushSyncing = true;
    try {
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        const keyData = await api.getPushKey();
        if (!keyData || !keyData.key) return;
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(keyData.key),
        });
      }
      await api.subscribePush(sub.toJSON());
    } catch (err) {
      // permission revoked, key rotated, or the browser refused — ignore
    } finally {
      pushSyncing = false;
    }
  }

  // Ask for notification permission (once) then register for push.
  async function enableAlarmDelivery() {
    if ('Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {}
    }
    await ensurePushSubscription();
  }

  alarmSaveBtn.addEventListener('click', async () => {
    if (!alarmEditNote) return;
    const existingAny = alarms.find((a) => a.noteId === alarmEditNote.id);

    if (alarmKind === 'location') {
      const loc = currentAlarmLoc();
      if (!loc) {
        toast('Set a location — use current or pick on map.');
        return;
      }
      const body = {
        kind: 'location',
        lat: loc.lat,
        lon: loc.lon,
        radiusM: Number(alarmRadiusInput.value) || 250,
      };
      try {
        body.tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
      } catch {
        body.tz = null;
      }
      if (existingAny) await api.updateAlarm(existingAny.id, body);
      else await api.createAlarm({ ...body, noteId: alarmEditNote.id });
      await enableAlarmDelivery();
      closeAlarmEditor();
      await afterAlarmChange();
      return;
    }

    if (alarmKind === 'anytime') {
      const windowStart = alarmWindowStartInput.value;
      const windowEnd = alarmWindowEndInput.value;
      if (!/^\d{2}:\d{2}$/.test(windowStart) || !/^\d{2}:\d{2}$/.test(windowEnd) || windowEnd <= windowStart) {
        toast('Pick a window — end after start.');
        return;
      }
      const days = selectedAlarmDays();
      const body = { kind: 'anytime', windowStart, windowEnd, days, track: alarmTrack };
      if (days.length === 0) {
        if (!alarmDateInput.value) {
          toast('Pick a date, or choose repeat days.');
          return;
        }
        body.date = alarmDateInput.value;
      }
      // Same seeding as the 'time' branch below, just via the shared
      // day-pattern loop in mostRecentAlarmTrigger/nextAlarmOccurrence — id is
      // a placeholder pre-creation; the very next checkAlarms poll corrects
      // next_at once the server hands back the real reminder id.
      const nowRef = new Date();
      const scheduleShape = {
        id: existingAny ? existingAny.id : 'new', kind: 'anytime', windowStart, windowEnd,
        days, date: body.date || null,
      };
      const seed = mostRecentAlarmTrigger(scheduleShape, nowRef);
      body.ackAt = (seed || nowRef).toISOString();
      body.nextAt = isoOrNull(nextAlarmOccurrence(scheduleShape, nowRef));
      try {
        body.tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
      } catch {
        body.tz = null;
      }
      // No enableAlarmDelivery() — a nudge never pushes (alarm-scheduler.js
      // excludes kind='anytime'), so there's nothing to ask permission for.
      if (existingAny) await api.updateAlarm(existingAny.id, body);
      else await api.createAlarm({ ...body, noteId: alarmEditNote.id });
      closeAlarmEditor();
      await afterAlarmChange();
      return;
    }

    const time = alarmTimeInput.value;
    if (!/^\d{2}:\d{2}$/.test(time)) {
      toast('Pick a time.');
      return;
    }
    const days = selectedAlarmDays();
    const body = { time, days };
    if (days.length === 0) {
      if (!alarmDateInput.value) {
        toast('Pick a date, or choose repeat days.');
        return;
      }
      body.date = alarmDateInput.value;
    }
    // Seed the ack to this cycle's trigger so it doesn't ring the instant it's
    // set; nextAt arms the server-side push scheduler.
    const nowRef = new Date();
    const scheduleShape = { time, days, date: body.date || null };
    const seed = mostRecentAlarmTrigger(scheduleShape, nowRef);
    body.ackAt = (seed || nowRef).toISOString();
    body.nextAt = isoOrNull(nextAlarmOccurrence(scheduleShape, nowRef));
    try {
      body.tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
    } catch {
      body.tz = null;
    }
    const existing = alarms.find((a) => a.noteId === alarmEditNote.id);
    if (existing) await api.updateAlarm(existing.id, body);
    else await api.createAlarm({ ...body, noteId: alarmEditNote.id });
    await enableAlarmDelivery();
    closeAlarmEditor();
    await afterAlarmChange();
  });

  alarmRemoveBtn.addEventListener('click', async () => {
    if (!alarmEditNote) return;
    const existing = alarms.find((a) => a.noteId === alarmEditNote.id);
    let r = null;
    if (existing) {
      r = await api.removeAlarm(existing.id);
      // Same as the server's notes.last_reminder, so re-adding one right
      // away (even offline) starts from these settings.
      const { kind, time, days, date, lat, lon, radiusM, geo, windowStart, windowEnd, track } = existing;
      const last = JSON.stringify({ kind, time, days, date, lat, lon, radiusM, geo, windowStart, windowEnd, track });
      alarmEditNote.last_reminder = last;
      if (currentNote && currentNote.id === alarmEditNote.id) currentNote.last_reminder = last;
    }
    closeAlarmEditor();
    await afterAlarmChange();
    if (existing) undoToast('Reminder removed', r && r.historyId);
  });

  alarmCancelBtn.addEventListener('click', closeAlarmEditor);
  alarmOverlay.addEventListener('click', (e) => {
    if (e.target === alarmOverlay) closeAlarmEditor();
  });

  // --- Topbar search (jump to note) ---
  let searchSeq = 0;
  let searchDebounce = null;

  // Shared two-line result row (icon + title, then a content snippet or the
  // inferred parent's title as a fallback subtitle) — used by both the
  // header's "jump to note" search and the "Connect to note" modal below, so
  // the two searches look and read the same.
  function buildResultRow(n) {
    const div = document.createElement('div');
    div.className = 'result' + (n.status === 'done' ? ' dimmed' : '');
    // isCross (the link modal's cross-scope candidates only — never set on
    // a header-search result) means picking this row creates a reference,
    // not a real link — the 🔗 and subtitle make that clear before you tap it.
    const icon = n.isCross ? '🔗 ' : TYPE_ICON[n.type] ? `${TYPE_ICON[n.type]} ` : '';
    const title = document.createElement('div');
    title.className = 'result-title';
    title.textContent = icon + (n.title || 'Untitled');
    // Header search rows from another scope than the one open (shareId is
    // only ever set — null included — on those): name where it lives.
    if (n.shareId !== undefined && n.shareId !== (currentSpace ? currentSpace.id : null)) {
      const where = document.createElement('span');
      where.className = 'result-scope';
      where.textContent = n.shareId == null ? ' 👤 Personal' : ` 🔗 ${n.shareTitle || 'Shared space'}`;
      title.appendChild(where);
    }
    div.appendChild(title);
    if (n.isCross) {
      const snip = document.createElement('div');
      snip.className = 'result-snippet result-parent';
      snip.textContent = n.crossShareId != null ? `reference — in shared space "${n.crossShareTitle}"` : 'reference — your personal notes';
      div.appendChild(snip);
    } else if (n.snippet) {
      const snip = document.createElement('div');
      snip.className = 'result-snippet';
      snip.textContent = n.snippet;
      div.appendChild(snip);
    } else if (n.parentTitle) {
      const snip = document.createElement('div');
      snip.className = 'result-snippet result-parent';
      snip.textContent = `in ${n.parentTitle}`;
      div.appendChild(snip);
    }
    return div;
  }

  // Both searches list 'done' notes last (stable — relative order kept).
  function sinkDone(list) {
    return [...list].sort((a, b) => (a.status === 'done' ? 1 : 0) - (b.status === 'done' ? 1 : 0));
  }

  // Header search order: not-done before done (as everywhere), then the scope
  // you're in, then personal, then other spaces (already name-ordered by the
  // server); within each, that search's own ranking. Stable sort.
  const SEARCH_MAX_ROWS = 30;
  function orderSearchRows(rows) {
    const cur = currentSpace ? currentSpace.id : null;
    const scopeRank = (r) => (r.shareId === cur ? 0 : r.shareId == null ? 1 : 2);
    return rows
      .map((r, i) => ({ r, i }))
      .sort(
        (a, b) =>
          (a.r.status === 'done') - (b.r.status === 'done') || scopeRank(a.r) - scopeRank(b.r) || a.i - b.i
      )
      .map((x) => x.r)
      .slice(0, SEARCH_MAX_ROWS);
  }

  function renderSearchResults(list) {
    searchResults.innerHTML = '';
    list.forEach((n) => {
      const div = buildResultRow(n);
      div.addEventListener('click', () => {
        searchInput.value = '';
        searchResults.classList.add('hidden');
        jumpTo(n.id, 'search');
      });
      searchResults.appendChild(div);
    });
    searchResults.classList.toggle('hidden', list.length === 0);
  }

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim();
    if (!q) {
      searchResults.classList.add('hidden');
      searchResults.innerHTML = '';
      return;
    }
    // Instant first paint from the local title cache…
    const ql = q.toLowerCase();
    renderSearchResults(
      sinkDone(allNotesCache.filter((n) => (n.title || '').toLowerCase().includes(ql))).slice(0, 8)
    );
    // …then replace with ranked full-text results from the server.
    const seq = ++searchSeq;
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(async () => {
      const rows = orderSearchRows(await api.searchEverywhere(q));
      if (seq === searchSeq && searchInput.value.trim() === q) renderSearchResults(rows);
    }, 180);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search')) {
      searchResults.classList.add('hidden');
    }
  });

  newNoteBtn.addEventListener('click', () => openPicker({ standalone: true }));

  // --- Picker (create a note — of any attachment style — or connect an
  // existing one to the current center, which is always the default target) ---
  const PICKER_TITLE_PLACEHOLDER = {
    text: 'New note title…',
    image: 'Caption (optional)…',
    audio: 'Caption (optional)…',
    file: 'Override name (optional)…',
    contact: 'Override title (optional)…',
    app: 'Label…',
  };

  let pickerStyle = 'text';
  // 'create' = the picker's original job (a new, optionally linked note, or
  // search-and-connect to an existing one). 'attach' = editing the currently
  // open note's *own* attachment instead — see openPicker's mode option.
  let pickerMode = 'create';
  let pickerScope = null; // create target: null = personal, else a share id
  let pickerAttachTarget = null; // the note id 'attach' mode edits
  let pickerHasAttachment = false; // that note already carries one, going in
  let pickerRecorder = null;
  let pickerRecordedBlob = null;
  // The note the create dialog works on (see ensurePickerDraft): the note
  // itself once made, the in-flight create before that, and its status.
  let pickerDraft = null;
  let pickerDraftPending = null;
  let pickerDraftSession = 0; // bumped per open, so a late create from a closed dialog is discarded
  let pickerStatus = 'active';
  const pickerTextStyleBtn = pickerStyleRow.querySelector('[data-style="text"]');

  function applyPickerStyleVisibility() {
    pickerPhotoRow.classList.toggle('hidden', pickerStyle !== 'image');
    pickerFileRow.classList.toggle('hidden', pickerStyle !== 'file');
    pickerAudioRow.classList.toggle('hidden', pickerStyle !== 'audio');
    pickerContactRow.classList.toggle('hidden', pickerStyle !== 'contact');
    pickerAppUri.classList.toggle('hidden', pickerStyle !== 'app');
    // 'attach' mode edits an existing note's file/type, not its title or the
    // graph — no "make it plain text" option here (that's the Remove button
    // below), no title field, and no search-and-connect section.
    pickerTextStyleBtn.classList.toggle('hidden', pickerMode === 'attach');
    pickerNewTitle.classList.toggle('hidden', pickerMode === 'attach');
    pickerCurrentAttachment.classList.toggle('hidden', !(pickerMode === 'attach' && pickerHasAttachment));
    pickerContactPickBtn.classList.toggle('hidden', !(navigator.contacts && navigator.contacts.select));
    pickerNewTitle.placeholder = PICKER_TITLE_PLACEHOLDER[pickerStyle];
    syncPickerMenu();
  }

  pickerStyleRow.querySelectorAll('.picker-style-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      pickerStyle = btn.dataset.style;
      pickerStyleRow
        .querySelectorAll('.picker-style-btn')
        .forEach((b) => b.classList.toggle('active', b === btn));
      applyPickerStyleVisibility();
    });
  });

  // Builds the FormData for one of the non-text attachment styles from
  // whatever's currently filled in the picker's fields. Shared by "create a
  // new attachment note" (below) and "replace/set this note's own
  // attachment" (openPicker mode 'attach') — same fields, same validation.
  // Returns null (after a toast naming what's missing) if nothing was
  // supplied for the chosen style.
  function collectAttachmentFormData(style, appLabel) {
    const formData = new FormData();
    if (style === 'image') {
      const file = pickerCameraInput.files[0] || pickerPhotoInput.files[0];
      if (!file) {
        toast('Take a photo or choose one from your gallery first.');
        return null;
      }
      formData.set('type', 'image');
      formData.set('file', file);
    } else if (style === 'file') {
      const file = pickerFileInput.files[0];
      if (!file) {
        toast('Choose a file first.');
        return null;
      }
      formData.set('type', 'file');
      formData.set('file', file);
    } else if (style === 'audio') {
      if (!pickerRecordedBlob) {
        toast('Record something first.');
        return null;
      }
      formData.set('type', 'audio');
      formData.set('file', pickerRecordedBlob, 'recording.webm');
    } else if (style === 'contact') {
      const name = pickerContactName.value.trim();
      if (!name) {
        toast('Contact name is required.');
        return null;
      }
      formData.set('type', 'contact');
      formData.set('contactName', name);
      formData.set('contactPhone', Phone.normalize(pickerContactPhone.value, contactDial()));
      formData.set('contactEmail', pickerContactEmail.value);
    } else if (style === 'app') {
      const uri = pickerAppUri.value.trim();
      if (!uri) {
        toast('Link is required.');
        return null;
      }
      formData.set('type', 'app');
      formData.set('appUri', uri);
      if (appLabel) formData.set('appLabel', appLabel);
    }
    return formData;
  }

  // Photo: two paths to the same <input type=file>. The camera input carries
  // `capture`, the gallery one doesn't; picking from one clears the other so
  // only a single file is ever submitted.
  function showPhotoPick(fromInput) {
    const other = fromInput === pickerCameraInput ? pickerPhotoInput : pickerCameraInput;
    other.value = '';
    const f = fromInput.files[0];
    pickerPhotoStatus.textContent = f ? f.name : '';
  }
  pickerCameraBtn.addEventListener('click', () => pickerCameraInput.click());
  pickerGalleryBtn.addEventListener('click', () => pickerPhotoInput.click());
  pickerCameraInput.addEventListener('change', () => showPhotoPick(pickerCameraInput));
  pickerPhotoInput.addEventListener('change', () => showPhotoPick(pickerPhotoInput));

  pickerFileBtn.addEventListener('click', () => pickerFileInput.click());
  pickerFileInput.addEventListener('change', () => {
    const f = pickerFileInput.files[0];
    pickerFileStatus.textContent = f ? f.name : '';
  });

  pickerRecordBtn.addEventListener('click', async () => {
    if (pickerRecorder) {
      pickerRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      toast('Audio recording is not supported in this browser.');
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      toast('Microphone permission was denied.');
      return;
    }
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    recorder.addEventListener('dataavailable', (e) => chunks.push(e.data));
    recorder.addEventListener('stop', () => {
      stream.getTracks().forEach((t) => t.stop());
      pickerRecorder = null;
      pickerRecordBtn.textContent = '🎤 Start recording';
      pickerRecordedBlob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      pickerRecordStatus.textContent = 'Recording captured — tap again to re-record';
    });
    recorder.start();
    pickerRecorder = recorder;
    pickerRecordBtn.textContent = '⏹ Stop recording';
    pickerRecordStatus.textContent = 'Recording…';
  });

  attachPhoneNormalize(pickerContactPhone);
  pickerContactPickBtn.addEventListener('click', async () => {
    try {
      const [picked] = await navigator.contacts.select(['name', 'tel', 'email'], { multiple: false });
      if (!picked) return;
      pickerContactName.value = (picked.name && picked.name[0]) || '';
      pickerContactPhone.value = Phone.normalize((picked.tel && picked.tel[0]) || '', contactDial());
      pickerContactEmail.value = (picked.email && picked.email[0]) || '';
    } catch {
      // cancelled or unsupported
    }
  });

  // `standalone: true` forces a plain, unlinked create even with a note
  // centered — the header's "new note" button is a fresh, independent note,
  // not a child of whatever you happen to be looking at (unlike the footer's
  // "add a linked note" button or clicking an empty grid cell, which are
  // both explicitly about the centered note). Attachment styles need a note to
  // hang off of the same way "Create & connect" does — reflect pendingLinkTarget.
  function syncPickerConnectUI() {
    // Across two different spaces there's nothing to connect with (a
    // reference always has one personal side) — see movePickerDraft.
    const here = currentSpace ? currentSpace.id : null;
    const canConnect = pendingLinkTarget && (pickerScope === here || here == null || pickerScope == null);
    pickerCreateBtn.textContent =
      pickerMode === 'attach' ? 'Save attachment' : canConnect ? 'Create & connect' : 'Create';
    syncPickerMenu();
  }

  // The create dialog's text box + menu row (🏷️ 📌 ⏰ status — the note
  // editor footer's buttons). The note itself is made the moment the dialog
  // opens (ensurePickerDraft), in the current scope and linked like any new
  // note, so the buttons act on it directly; Create fills in the rest and
  // moves it if another scope was picked, Cancel deletes it.
  function syncPickerMenu() {
    const create = pickerMode === 'create';
    pickerMenuRow.classList.toggle('hidden', !create);
    pickerNewContent.classList.toggle('hidden', !create);
    const pinned = Boolean(pickerDraft && pickerDraft.pinned);
    pickerPinBtn.classList.toggle('active', pinned);
    pickerPinBtn.title = pinned ? 'Unpin note' : 'Pin note';
    pickerPinBtn.setAttribute('aria-pressed', String(pinned));
    const hasAlarm = Boolean(pickerDraft) && alarms.some((a) => a.noteId === pickerDraft.id);
    pickerAlarmBtn.classList.toggle('active', hasAlarm);
    pickerAlarmBtn.title = hasAlarm ? 'Edit alarm' : 'Set alarm';
    const [, icon, label] = CARD_STATUSES.find(([st]) => st === pickerStatus);
    pickerStatusBtn.textContent = icon;
    pickerStatusBtn.className =
      'done-btn' + ({ waiting: ' waiting', todo: ' todo', done: ' active' }[pickerStatus] || '');
    pickerStatusBtn.title = `Status: ${label} — tap to change`;
  }

  // Title for the draft and, if none is typed, for the note it becomes —
  // the attachment's own name where there is one.
  function pickerDraftTitle() {
    const t = pickerNewTitle.value.trim();
    if (t) return t;
    if (pickerStyle === 'contact' && pickerContactName.value.trim()) return pickerContactName.value.trim();
    if (pickerStyle === 'app' && pickerAppUri.value.trim()) return pickerAppUri.value.trim();
    const f =
      pickerStyle === 'image'
        ? pickerCameraInput.files[0] || pickerPhotoInput.files[0]
        : pickerStyle === 'file'
          ? pickerFileInput.files[0]
          : null;
    if (f) return f.name.replace(/\.[^.]+$/, '') || f.name;
    return 'Untitled';
  }

  // Created linked (same as a normal create), so Create only has to update it.
  // Resolves to null if the create failed or the dialog closed meanwhile (the
  // late note is deleted again). Also called by Create, which retries a
  // failed one.
  function ensurePickerDraft() {
    if (pickerDraft) return Promise.resolve(pickerDraft);
    if (pickerDraftPending) return pickerDraftPending;
    const session = pickerDraftSession;
    const data = { title: pickerDraftTitle(), content: pickerNewContent.value };
    if (pendingLinkTarget) data.linkTo = pendingLinkTarget;
    pickerDraftPending = api
      .createNote(data)
      .then(async (note) => {
        if (session !== pickerDraftSession) {
          await discardPickerDraft(note);
          return null;
        }
        pickerDraft = note;
        return note;
      })
      .catch((e) => {
        toast(e.message || "Couldn't create the note.");
        return null;
      })
      .finally(() => {
        if (session === pickerDraftSession) {
          pickerDraftPending = null;
          syncPickerMenu();
        }
      });
    syncPickerMenu();
    return pickerDraftPending;
  }

  // Cancel: the same soft delete as the editor's 🗑️ (unpinned first — a
  // pinned note can't be deleted). Its reminder needs no removing: nothing
  // rings or lists for a deleted note.
  async function discardPickerDraft(note) {
    try {
      if (note.pinned) await api.unpinNote(note.id);
      await api.setStatus(note.id, 'deleted');
    } catch {
      /* best effort — it's an unfinished note either way */
    }
    allNotesCache = await api.listNotes();
    renderPinbar();
    renderAlarmbar();
    if (currentId) {
      await loadNeighbors(currentId);
      await render();
    }
  }

  pickerTagBtn.addEventListener('click', () => openTagModal((tag) => insertTagAt(pickerNewContent, tag)));

  pickerPinBtn.addEventListener('click', async () => {
    const draft = await ensurePickerDraft();
    if (!draft) return;
    try {
      const note = draft.pinned ? await api.unpinNote(draft.id) : await api.pinNote(draft.id);
      pickerDraft = { ...draft, pinned: note.pinned };
    } catch (e) {
      toast(e.message || "Couldn't change the pin.");
    }
    syncPickerMenu();
  });

  pickerAlarmBtn.addEventListener('click', async () => {
    const draft = await ensurePickerDraft();
    if (draft) onAlarmButton(pickerAlarmBtn, draft);
  });

  pickerStatusBtn.addEventListener('click', () => {
    openActionMenu(
      pickerStatusBtn,
      CARD_STATUSES.map(([st, icon, label]) => ({
        label: `${icon} ${label}`,
        active: st === pickerStatus,
        onClick: async () => {
          if (st === pickerStatus) return;
          const draft = await ensurePickerDraft();
          if (!draft) return;
          try {
            await api.setStatus(draft.id, st);
            pickerStatus = st;
          } catch (e) {
            toast(e.message || "Couldn't change the status.");
          }
          syncPickerMenu();
        },
      }))
    );
  });

  const ATTACHABLE_TYPES = new Set(['image', 'audio', 'file', 'contact', 'app']);

  // Creates a new note (any style, optionally linked to whatever note it was
  // opened from) — mode 'attach' instead repurposes this same overlay to
  // replace or set *the currently open note's own* attachment (see the ➕ menu
  // in the note editor). Connecting to an *existing* note is a separate modal
  // now (openLinkModal) — this one only ever creates.
  function openPicker({ standalone = false, mode = 'create' } = {}) {
    pickerMode = mode;
    pendingLinkTarget = standalone ? null : currentId;
    pickerAttachTarget = mode === 'attach' ? currentId : null;
    pickerNewTitle.value = '';
    pickerPhotoInput.value = '';
    pickerCameraInput.value = '';
    pickerPhotoStatus.textContent = '';
    pickerFileInput.value = '';
    pickerFileStatus.textContent = '';
    pickerAppUri.value = '';
    pickerContactName.value = '';
    pickerContactPhone.value = '';
    pickerContactEmail.value = '';
    pickerRecordedBlob = null;
    pickerRecordStatus.textContent = '';
    pickerRecordBtn.textContent = '🎤 Start recording';
    pickerNewContent.value = '';
    pickerDraft = null;
    pickerDraftPending = null;
    pickerDraftSession += 1;
    pickerStatus = 'active';

    pickerHasAttachment = mode === 'attach' && ATTACHABLE_TYPES.has(currentNote && currentNote.type);
    // Start on whatever this note already is, so "change attachment" opens
    // straight onto e.g. its photo, not defaulting back to the first style.
    pickerStyle = pickerHasAttachment ? currentNote.type : mode === 'attach' ? 'image' : 'text';
    pickerStyleRow
      .querySelectorAll('.picker-style-btn')
      .forEach((b) => b.classList.toggle('active', b.dataset.style === pickerStyle));

    pickerHeading.textContent = mode === 'attach' ? 'Change attachment' : 'Create a note';
    pickerCurrentAttachmentLabel.textContent = pickerHasAttachment
      ? `Current: ${TYPE_ICON[currentNote.type] || ''} ${currentNote.title}`.trim()
      : '';
    // Pre-fill contact/app fields from what's already there, so "change" starts
    // from the existing value instead of a blank form.
    if (pickerHasAttachment && currentNote.type === 'contact') {
      try {
        const c = JSON.parse(currentNote.attachment_path || '{}');
        pickerContactName.value = c.name || '';
        pickerContactPhone.value = c.phone || '';
        pickerContactEmail.value = c.email || '';
      } catch {
        /* stored payload isn't parseable JSON — start from blank fields */
      }
    } else if (pickerHasAttachment && currentNote.type === 'app') {
      pickerAppUri.value = currentNote.attachment_path || '';
    }

    pickerScope = currentSpace ? currentSpace.id : null;
    syncPickerConnectUI();
    applyPickerStyleVisibility();
    renderPickerScopeRow();
    if (mode === 'create') ensurePickerDraft();

    pickerOverlay.classList.remove('hidden');
    if (mode !== 'attach') {
      // In 'attach' mode there's no title field; leave focus on the
      // already-selected style row instead.
      pickerNewTitle.focus();
      pickerNewTitle.select();
    }
  }

  // Where a new note lands: null = personal, else a share id. One button
  // each — Personal, the current space (the default), then every other space
  // you're a member of. Spaces are online-only (getMyShares is [] offline),
  // so offline this collapses to just the current scope and hides itself.
  let pickerScopeSeq = 0;
  async function renderPickerScopeRow() {
    pickerScope = currentSpace ? currentSpace.id : null;
    pickerScopeRow.innerHTML = '';
    pickerScopeRow.classList.add('hidden');
    if (pickerMode !== 'create') return;
    const seq = ++pickerScopeSeq;
    const shares = await api.getMyShares();
    if (seq !== pickerScopeSeq) return;
    const options = [{ id: null, label: '👤 Personal' }];
    if (currentSpace) options.push({ id: currentSpace.id, label: `📂 ${currentSpace.title}` });
    for (const sh of shares) {
      if (currentSpace && sh.id === currentSpace.id) continue;
      options.push({ id: sh.id, label: `📂 ${sh.title}` });
    }
    if (options.length < 2) return;
    for (const o of options) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'picker-style-btn' + (o.id === pickerScope ? ' active' : '');
      b.textContent = o.label;
      b.addEventListener('click', () => {
        pickerScope = o.id;
        pickerScopeRow.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
        syncPickerConnectUI();
      });
      pickerScopeRow.appendChild(b);
    }
    pickerScopeRow.classList.remove('hidden');
  }

  // Another scope picked: the note moves there the usual way (Share this
  // note / Remove from space), which turns its link to the note it was
  // opened from into a cross-scope reference where one side is personal.
  // Between two spaces there's nothing to connect with, so it's unlinked
  // first. Returns whether it moved.
  async function movePickerDraft(id) {
    const here = currentSpace ? currentSpace.id : null;
    if (pickerScope === here) return false;
    if (here != null) {
      if (pickerScope != null && pendingLinkTarget) await api.unlink(pendingLinkTarget, id);
      await api.removeNoteFromShare(here, id);
    }
    if (pickerScope != null) await api.addNoteToShare(pickerScope, [id], await plaintextForShare([id]));
    return true;
  }

  // `keep`: Create used the draft, so it stays.
  function closePicker({ keep = false } = {}) {
    pickerOverlay.classList.add('hidden');
    // A create still in flight sees the new session and discards itself.
    const draft = pickerDraft;
    pickerDraft = null;
    pickerDraftPending = null;
    pickerDraftSession += 1;
    if (draft && !keep) discardPickerDraft(draft);
    pendingLinkTarget = null;
    pickerMode = 'create';
    pickerAttachTarget = null;
    if (pickerRecorder) pickerRecorder.stop();
  }

  pickerRemoveAttachmentBtn.addEventListener('click', async () => {
    if (!pickerAttachTarget) return;
    if (
      !(await confirmDialog('Remove this attachment? The note becomes a plain text note.', {
        confirmLabel: 'Remove',
      }))
    ) {
      return;
    }
    pickerRemoveAttachmentBtn.disabled = true;
    try {
      const note = await api.removeNoteAttachment(pickerAttachTarget);
      if (note.id === currentId) currentNote = note;
      closePicker();
      undoToast('Attachment removed', note.historyId);
      await afterAttach();
    } catch (e) {
      if (e.httpStatus) toast(e.message || "Couldn't remove the attachment.");
    } finally {
      pickerRemoveAttachmentBtn.disabled = false;
    }
  });

  pickerCancelBtn.addEventListener('click', closePicker);
  pickerOverlay.addEventListener('click', (e) => {
    if (e.target === pickerOverlay) closePicker();
  });

  // --- Link modal: connects the currently open/centered note to an existing
  // one. Separate from the create modal above (openPicker) on purpose — that
  // one always makes something new; this one never does. Also reused, in
  // 'home' mode, as the picker for "any note can be home" (Account →
  // Home note → Change…) — same search UI, different candidate pool and
  // click action; see openLinkModal/renderLinkResults below.
  let linkTarget = null;
  let linkModalMode = 'connect'; // 'connect' | 'home'
  let homeNoteCandidates = [];

  // Candidates from the *other* scope than linkTarget's — a real `links`
  // row can never span scopes (server/links.js's create), so offering
  // them here at all only makes sense if picking one creates a reference
  // instead (server/shares.js's addRef). Loaded once per modal open;
  // filtered by the search query the same way the same-scope candidates
  // already are. Without this, a note that moved into (or already lived
  // in) a different scope than the one you're centered on would just
  // never appear here, with no explanation why "Connect to note" can't
  // find it.
  let linkCrossCandidates = [];
  async function loadLinkCrossCandidates() {
    try {
      if (currentSpace) {
        // Centered on a shared note — the only meaningful cross-scope
        // targets are your own personal notes. Deliberately a raw fetch,
        // not api.listNotes (which is scope-branched to whatever
        // currentSpace currently is) — this always wants the personal list
        // regardless of where you're browsing.
        const rows = await fetch('/api/notes').then((r) => (r.ok ? r.json() : []));
        linkCrossCandidates = rows.map((n) => ({ ...n, isCross: true, crossShareId: null }));
      } else {
        const shares = await api.getMyShares();
        const lists = await Promise.all(shares.map((s) => api.getShareNotes(s.id)));
        linkCrossCandidates = lists.flatMap((list, i) =>
          list.map((n) => ({ ...n, isCross: true, crossShareId: shares[i].id, crossShareTitle: shares[i].title }))
        );
      }
    } catch {
      linkCrossCandidates = [];
    }
  }

  async function openLinkModal(mode = 'connect') {
    linkModalMode = mode;
    linkTarget = currentId;
    linkSearch.value = '';
    linkResults.innerHTML = '';
    linkCrossCandidates = [];
    if (mode === 'home') {
      linkOverlayTitle.textContent = 'Set home note';
      // Personal notes only, and deliberately not allNotesCache — that's
      // scope-relative (whatever you're currently browsing), but a home
      // note is always personal, regardless of where this picker happens
      // to be opened from (e.g. from Account settings, or while inside a
      // shared space).
      homeNoteCandidates = currentSpace
        ? await fetch('/api/notes').then((r) => (r.ok ? r.json() : [])).catch(() => [])
        : allNotesCache;
    } else {
      linkOverlayTitle.textContent = 'Connect to note';
      loadLinkCrossCandidates(); // fire-and-forget — ready by the time typing settles
    }
    linkOverlay.classList.remove('hidden');
    linkSearch.focus();
  }
  function closeLinkModal() {
    linkOverlay.classList.add('hidden');
  }
  linkCancelBtn.addEventListener('click', closeLinkModal);
  linkOverlay.addEventListener('click', (e) => {
    if (e.target === linkOverlay) closeLinkModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !linkOverlay.classList.contains('hidden')) closeLinkModal();
  });

  let linkSearchSeq = 0;
  let linkSearchDebounce = null;

  function renderLinkResults(list) {
    if (linkModalMode === 'home') {
      const q = linkSearch.value.trim().toLowerCase();
      const matches = (q ? homeNoteCandidates.filter((n) => (n.title || '').toLowerCase().includes(q)) : homeNoteCandidates).slice(0, 8);
      linkResults.innerHTML = '';
      matches.forEach((n) => {
        const div = buildResultRow(n);
        div.addEventListener('click', async () => {
          closeLinkModal();
          await setGraphRoot(n.id);
        });
        linkResults.appendChild(div);
      });
      return;
    }
    const linkedIds = new Set(neighbors.map((n) => n.id));
    const sameScope = list.filter((n) => n.id !== linkTarget && !linkedIds.has(n.id));
    const q = linkSearch.value.trim().toLowerCase();
    const crossScope = (q
      ? linkCrossCandidates.filter((n) => (n.title || '').toLowerCase().includes(q))
      : linkCrossCandidates
    ).filter((n) => n.id !== linkTarget);
    // Best title match first, whichever scope it's in — otherwise a handful
    // of same-scope text hits fills the 8 rows and the note you actually
    // typed the name of (in the other scope) never shows. Stable sort.
    const titleRank = (n) => {
      const t = (n.title || '').toLowerCase();
      return !q || t === q ? 0 : t.startsWith(q) ? 1 : t.includes(q) ? 2 : 3;
    };
    const matches = sinkDone([...sameScope, ...crossScope].sort((x, y) => titleRank(x) - titleRank(y))).slice(0, 8);
    // Both scopes in one list (e.g. "work" in this space next to your
    // personal "Work"): say where the plain-link rows live too, not only
    // the reference ones.
    const mixed = matches.some((n) => n.isCross) && matches.some((n) => !n.isCross);

    linkResults.innerHTML = '';
    matches.forEach((n) => {
      const div = buildResultRow(n);
      if (mixed && !n.isCross) {
        const where = document.createElement('span');
        where.className = 'result-scope';
        where.textContent = currentSpace ? ` 🔗 ${currentSpace.title}` : ' 👤 Personal';
        div.querySelector('.result-title').appendChild(where);
      }
      div.addEventListener('click', async () => {
        try {
          if (n.isCross) {
            // A real link can never span scopes — this is a reference
            // instead (server/shares.js's addRef), always expressed as
            // {shareId, personalNoteId, sharedNoteId} regardless of which
            // side (linkTarget or n) is the personal one.
            const shareId = currentSpace ? currentSpace.id : n.crossShareId;
            const personalNoteId = currentSpace ? n.id : linkTarget;
            const sharedNoteId = currentSpace ? linkTarget : n.id;
            await api.addRef(shareId, personalNoteId, sharedNoteId);
          } else {
            await api.link(linkTarget, n.id);
          }
        } catch (e) {
          toast(e.message || "Couldn't connect that note.");
          return;
        }
        await loadNeighbors(currentId);
        await refreshColorData();
        closeLinkModal();
        await render();
        if (!noteOverlay.classList.contains('hidden')) renderNoteFullscreen();
      });
      linkResults.appendChild(div);
    });
  }

  linkSearch.addEventListener('input', () => {
    const q = linkSearch.value.trim();
    // Instant first paint from the local title cache…
    const ql = q.toLowerCase();
    renderLinkResults(
      q ? allNotesCache.filter((n) => (n.title || '').toLowerCase().includes(ql)) : allNotesCache
    );
    // 'home' mode ignores this list entirely (renderLinkResults filters
    // homeNoteCandidates itself) — no point round-tripping a server search
    // whose results would just be thrown away.
    if (!q || linkModalMode === 'home') {
      clearTimeout(linkSearchDebounce);
      return;
    }
    // …then replace with ranked full-text results (with snippets) from the
    // server, same as the header search.
    const seq = ++linkSearchSeq;
    clearTimeout(linkSearchDebounce);
    linkSearchDebounce = setTimeout(async () => {
      const rows = await api.searchNotes(q);
      if (seq === linkSearchSeq && linkSearch.value.trim() === q) renderLinkResults(rows);
    }, 180);
  });

  // Shown the moment Create/Save is tapped — an upload can take a while —
  // and taken down (the returned function) as soon as the server answers.
  const savingToast = () => toast('Saving…', { duration: 120000 });

  let pickerCreating = false;

  // Create: the note already exists (made when the dialog opened, already
  // linked) — it only needs its attachment, title and text, then a move if
  // another scope was picked.
  async function createFromPickerDraft(formData) {
    const linked = Boolean(pendingLinkTarget);
    pickerCreating = true;
    pickerCreateBtn.disabled = true;
    const saved = savingToast();
    try {
      const draft = await ensurePickerDraft();
      if (!draft) return;
      if (formData) await api.setNoteAttachment(draft.id, formData);
      await api.updateNote(draft.id, { title: pickerDraftTitle(), content: pickerNewContent.value });
      const moved = await movePickerDraft(draft.id);
      saved();
      closePicker({ keep: true });
      undoToast('Created', draft.historyId);
      if (moved) {
        allNotesCache = await api.listNotes();
        await goTo(draft.id, 'new');
      } else if (linked) {
        await afterAttach();
      } else {
        allNotesCache = await api.listNotes();
        renderPinbar();
        if (navigator.onLine && !isTmp(draft.id)) await refreshFromTabs(await api.openTab(draft.id));
        else await goTo(draft.id, 'new');
      }
    } catch (e) {
      if (e.httpStatus) toast(e.message || "Couldn't save the note.");
    } finally {
      saved();
      pickerCreating = false;
      pickerCreateBtn.disabled = false;
    }
  }

  pickerCreateBtn.addEventListener('click', async () => {
    if (pickerCreating) return;

    if (pickerMode === 'attach') {
      const formData = collectAttachmentFormData(pickerStyle);
      if (!formData) return;
      pickerCreating = true;
      pickerCreateBtn.disabled = true;
      const saved = savingToast();
      try {
        const note = await api.setNoteAttachment(pickerAttachTarget, formData);
        saved();
        if (note.id === currentId) currentNote = note;
        closePicker();
        undoToast('Attachment saved', note.historyId);
        await afterAttach();
      } catch (e) {
        if (e.httpStatus) toast(e.message || "Couldn't save the attachment.");
      } finally {
        saved();
        pickerCreating = false;
        pickerCreateBtn.disabled = false;
      }
      return;
    }

    const title = pickerNewTitle.value.trim();
    if (pickerStyle === 'text') {
      if (!title) return;
    }
    const formData = pickerStyle === 'text' ? null : collectAttachmentFormData(pickerStyle, title);
    if (pickerStyle !== 'text' && !formData) return;
    await createFromPickerDraft(formData);
  });

  // Shared by the cold-boot check in init() and the listener below — a plain
  // numeric id, same as every `#${id}` link this app hands out itself (widget
  // taps, the agenda/digest, a shared/magic-link deep link); never a `tmp:`
  // offline id, so no need to consult idmap here.
  function hashNoteId() {
    const n = Number(location.hash.replace('#', ''));
    return n || null;
  }

  window.addEventListener('hashchange', () => {
    const hashId = hashNoteId();
    if (hashId && hashId !== currentId) goTo(hashId, 'hash');
  });

  // --- Zoom controls (scales the note grid + editor text, not the header/tab bar) ---
  const ZOOM_MIN = 0.6;
  const ZOOM_MAX = 2;
  const ZOOM_STEP = 0.1;

  let zoom = Number(localStorage.getItem('nico-notes-zoom')) || 1;

  function applyZoom() {
    zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom));
    // A phone in "Desktop site" mode: scaled back up to phone size as well.
    grid.style.zoom = zoom * (desktopSiteFactor() || 1);
    // The fullscreen editor isn't inside #grid, so it reads the same level as
    // a font-size multiplier on its title/text (style.css, #note-overlay).
    document.documentElement.style.setProperty('--note-zoom', String(zoom));
    zoomResetBtn.textContent = `${Math.round(zoom * 100)}%`;
    localStorage.setItem('nico-notes-zoom', String(zoom));
  }

  zoomInBtn.addEventListener('click', () => {
    zoom += ZOOM_STEP;
    applyZoom();
  });
  zoomOutBtn.addEventListener('click', () => {
    zoom -= ZOOM_STEP;
    applyZoom();
  });
  zoomResetBtn.addEventListener('click', () => {
    zoom = 1;
    applyZoom();
  });

  applyZoom();
  window.addEventListener('resize', applyZoom); // the desktop-site factor follows rotation

  // --- Grid view cycle button: titles only → neighbour text → nested 3x3 ---
  // The icon shows the current view: the same square outline, empty / with
  // text lines / split 3x3 (inline SVG on currentColor, so all three are the
  // same size and follow the theme).
  const GRID_VIEW_ICON_INNER = {
    titles: '',
    text: '<path d="M7 8h10M7 12h10M7 16h6"/>',
    nested: '<path d="M9.67 4v16M14.33 4v16M4 9.67h16M4 14.33h16"/>',
  };
  function paintDepthBtn() {
    depthCycleBtn.innerHTML =
      '<svg class="grid-view-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"' +
      ' stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<rect x="4" y="4" width="16" height="16" rx="2.5"/>' +
      GRID_VIEW_ICON_INNER[gridView] +
      '</svg>';
    depthCycleBtn.title = `Grid view: ${GRID_VIEW_LABEL[gridView]} — tap to change`;
    depthCycleBtn.setAttribute('aria-label', `Grid view: ${GRID_VIEW_LABEL[gridView]}`);
  }
  paintDepthBtn();

  async function applyGridDepth() {
    paintDepthBtn();
    try {
      localStorage.setItem('nico-notes-grid-view', gridView);
    } catch {
      /* ignore */
    }
    await render();
  }

  depthCycleBtn.addEventListener('click', async () => {
    gridView = GRID_VIEWS[(GRID_VIEWS.indexOf(gridView) + 1) % GRID_VIEWS.length];
    toast(GRID_VIEW_LABEL[gridView]);
    await applyGridDepth();
  });

  // --- Keep the app exactly window-sized ---
  // html/body are 100dvh, but on Android that value sometimes comes back
  // stale (after a reload from the update bar, leaving fullscreen, a reload
  // while the keyboard was up), and Chrome restores the previous scroll offset
  // on reload — either leaves the grid partly below the screen until
  // something forces a relayout. So: pin --app-h (style.css) to the measured
  // window height on every viewport change, and since the document itself is
  // never meant to scroll, reset any leftover offset — except while typing,
  // where the browser may have scrolled to keep the caret in view.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function fitViewport() {
    document.documentElement.style.setProperty('--app-h', `${window.innerHeight}px`);
    const ae = document.activeElement;
    const typing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable);
    if (!typing && (window.scrollY || document.body.scrollTop)) {
      window.scrollTo(0, 0);
      document.body.scrollTop = 0;
    }
  }
  ['resize', 'orientationchange', 'pageshow'].forEach((ev) => window.addEventListener(ev, fitViewport));
  document.addEventListener('fullscreenchange', fitViewport);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) fitViewport();
  });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fitViewport);
  // Right after load the window can still be settling (standalone splash,
  // system bars) without a resize event reaching us — re-measure a few times.
  fitViewport();
  requestAnimationFrame(fitViewport);
  [300, 1000, 2500].forEach((ms) => setTimeout(fitViewport, ms));

  // --- Fullscreen toggle ---
  if (document.fullscreenEnabled) {
    fullscreenBtn.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    });
    document.addEventListener('fullscreenchange', () => {
      const isFullscreen = Boolean(document.fullscreenElement);
      fullscreenBtn.classList.toggle('active', isFullscreen);
      fullscreenBtn.setAttribute('aria-pressed', String(isFullscreen));
    });
  } else {
    fullscreenBtn.style.display = 'none';
  }

  // --- Header hide/show toggle ---
  let headerHidden = localStorage.getItem('nico-notes-header-hidden') === '1';

  function applyHeaderVisibility() {
    document.body.classList.toggle('header-hidden', headerHidden);
    headerToggleBtn.textContent = headerHidden ? '▼' : '▲';
    const label = headerHidden ? 'Show header' : 'Hide header';
    headerToggleBtn.title = label;
    headerToggleBtn.setAttribute('aria-label', label);
    headerToggleBtn.setAttribute('aria-pressed', String(headerHidden));
    localStorage.setItem('nico-notes-header-hidden', headerHidden ? '1' : '0');
  }

  headerToggleBtn.addEventListener('click', () => {
    headerHidden = !headerHidden;
    applyHeaderVisibility();
  });

  applyHeaderVisibility();

  // --- Colour coding toggle ---
  function applyColorModeButton() {
    colorModeBtn.title = `Colour coding: ${COLOR_LABEL[colorMode]}`;
    // Each mode gets its own colour (off = transparent) so the button itself
    // shows which one is active, not just its hover tooltip.
    colorModeBtn.classList.toggle('mode-note', colorMode === 'note');
    localStorage.setItem('nico-notes-color-mode', colorMode);
  }

  colorModeBtn.addEventListener('click', async () => {
    const i = COLOR_MODES.indexOf(colorMode);
    colorMode = COLOR_MODES[(i + 1) % COLOR_MODES.length];
    applyColorModeButton();
    await refreshColorData();
    renderPinbar();
    if (currentId) await render();
  });

  applyColorModeButton();

  // --- Insights overlay ---
  function insightsList(items, render) {
    if (!items || items.length === 0) {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Nothing yet.';
      return p;
    }
    const ol = document.createElement('ol');
    items.forEach((item) => {
      const li = document.createElement('li');
      render(li, item);
      ol.appendChild(li);
    });
    return ol;
  }

  function jumpFromInsights(id) {
    insightsOverlay.classList.add('hidden');
    jumpTo(id, 'search');
  }

  async function openInsights() {
    insightsBody.innerHTML = 'Loading…';
    insightsOverlay.classList.remove('hidden');
    const data = await api.getInsights();
    if (!data) {
      insightsBody.textContent = 'Could not load insights.';
      return;
    }
    insightsBody.innerHTML = '';

    const total = document.createElement('p');
    total.className = 'muted';
    total.textContent = `${data.totalEvents} navigation events on record (last 90 days).`;
    insightsBody.appendChild(total);

    const practice = await insightsPracticeSection();
    if (practice) insightsBody.appendChild(practice);

    const h1 = document.createElement('h3');
    h1.textContent = 'Most visited';
    insightsBody.appendChild(h1);
    insightsBody.appendChild(
      insightsList(data.topNotes, (li, n) => {
        const a = document.createElement('span');
        a.className = 'linkish';
        a.textContent = n.title;
        a.addEventListener('click', () => jumpFromInsights(n.id));
        li.appendChild(a);
        li.appendChild(document.createTextNode(` — ${n.visits} visits`));
      })
    );

    const h2 = document.createElement('h3');
    h2.textContent = 'Strongest paths';
    insightsBody.appendChild(h2);
    insightsBody.appendChild(
      insightsList(data.topPaths, (li, p) => {
        const from = document.createElement('span');
        from.className = 'linkish';
        from.textContent = p.from_title;
        from.addEventListener('click', () => jumpFromInsights(p.from_id));
        const to = document.createElement('span');
        to.className = 'linkish';
        to.textContent = p.to_title;
        to.addEventListener('click', () => jumpFromInsights(p.to_id));
        li.appendChild(from);
        li.appendChild(document.createTextNode(' → '));
        li.appendChild(to);
        li.appendChild(document.createTextNode(` (${p.count}×)`));
      })
    );

    const h3 = document.createElement('h3');
    h3.textContent = 'Orphans';
    insightsBody.appendChild(h3);
    insightsBody.appendChild(
      insightsList(data.orphans, (li, n) => {
        const a = document.createElement('span');
        a.className = 'linkish';
        a.textContent = n.title;
        a.addEventListener('click', () => jumpFromInsights(n.id));
        li.appendChild(a);
      })
    );
  }

  // --- Practice statistics for a tracked nudge (📈) ---------------------------
  // GET /api/alarms/:id/stats → per-day states (server/reminders.js daySeries)
  // for the last 30 days / 365 days / everything. Month = a calendar of days;
  // Year/All = done-rate bars per week / per month. Below either, the ★ rating
  // line over the same buckets (its own chart — never a second y-axis), then a
  // table view of the same numbers. Online-only.
  const nudgeStatsOverlay = document.getElementById('nudge-stats-overlay');
  const nudgeStatsTitle = document.getElementById('nudge-stats-title');
  const nudgeStatsBody = document.getElementById('nudge-stats-body');
  const nudgeStatsRangeRow = document.getElementById('nudge-stats-range');
  let nudgeStatsFor = null;
  let nudgeStatsRange = 'month';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs = {}, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (parent) parent.appendChild(el);
    return el;
  }
  const STAT_STATE_LABEL = { done: 'Done', skip: 'Skipped', missed: 'Missed', open: 'Not answered yet' };
  const utcDate = (day) => new Date(`${day}T00:00:00Z`);
  const fmtDay = (day, opts) => utcDate(day).toLocaleDateString(undefined, { timeZone: 'UTC', ...opts });
  function weekStartOf(day) {
    const d = utcDate(day);
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); // back to Monday
    return d.toISOString().slice(0, 10);
  }
  const pct = (n, of) => (of ? Math.round((n / of) * 100) : 0);
  const avg = (xs) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);

  // Days → chart buckets: one per day (month), Monday-week (year), calendar
  // month (all). `answered` = done + skip + missed (an open today isn't yet).
  function statBuckets(days, range) {
    const keyOf = range === 'month' ? (d) => d : range === 'year' ? weekStartOf : (d) => d.slice(0, 7);
    const out = [];
    for (const d of days) {
      const key = keyOf(d.day);
      let b = out[out.length - 1];
      if (!b || b.key !== key) {
        b = { key, from: d.day, done: 0, answered: 0, ratings: [], snoozes: 0, day: d };
        out.push(b);
      }
      if (d.state === 'done') b.done++;
      if (d.state === 'done' || d.state === 'skip' || d.state === 'missed') b.answered++;
      if (d.rating != null) b.ratings.push(d.rating);
      b.snoozes += d.snoozes;
    }
    for (const b of out) b.rating = avg(b.ratings);
    return out;
  }
  function bucketLabel(b, range) {
    if (range === 'month') return fmtDay(b.key, { weekday: 'short', day: 'numeric', month: 'short' });
    if (range === 'year') return `Week of ${fmtDay(b.key, { day: 'numeric', month: 'short' })}`;
    return fmtDay(`${b.key}-01`, { month: 'long', year: 'numeric' });
  }

  // Month: a Mon–Sun calendar. Fill + outline both encode the state, so it
  // never rests on colour alone: done = solid, skipped = pale fill, missed =
  // outline only, open = dashed outline, not scheduled = faint.
  function monthCalendar(days, width) {
    const gap = 4;
    const cell = Math.min(40, Math.floor((width - gap * 6) / 7));
    const lead = (utcDate(days[0].day).getUTCDay() + 6) % 7;
    const rows = Math.ceil((lead + days.length) / 7);
    const head = 16;
    const svg = svgEl('svg', {
      class: 'stats-chart',
      width: cell * 7 + gap * 6,
      height: head + rows * (cell + gap),
      role: 'img',
      'aria-label': 'Each day of the last 30 days',
    });
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((t, i) => {
      const tx = svgEl('text', { x: i * (cell + gap) + cell / 2, y: 11, class: 'stats-axis', 'text-anchor': 'middle' }, svg);
      tx.textContent = t;
    });
    days.forEach((d, i) => {
      const k = lead + i;
      const x = (k % 7) * (cell + gap);
      const y = head + Math.floor(k / 7) * (cell + gap);
      const g = svgEl('g', { class: 'stats-hit', 'data-tip': dayTip(d) }, svg);
      svgEl('rect', { x: x + 1, y: y + 1, width: cell - 2, height: cell - 2, rx: 4, class: `stats-day is-${d.state || 'none'}` }, g);
      const num = svgEl('text', { x: x + 5, y: y + 13, class: `stats-daynum${d.state === 'done' ? ' on-accent' : ''}` }, g);
      num.textContent = String(Number(d.day.slice(8)));
      if (d.rating != null && cell >= 30) {
        const r = svgEl('text', { x: x + cell - 5, y: y + cell - 6, 'text-anchor': 'end', class: `stats-daynum${d.state === 'done' ? ' on-accent' : ''}` }, g);
        r.textContent = `★${d.rating}`;
      }
    });
    return svg;
  }
  function dayTip(d) {
    const bits = [fmtDay(d.day, { weekday: 'short', day: 'numeric', month: 'short' }), STAT_STATE_LABEL[d.state] || 'Not scheduled'];
    if (d.rating != null) bits.push(`★ ${d.rating}`);
    if (d.snoozes) bits.push(`snoozed ${d.snoozes}×`);
    return bits.join(' · ');
  }

  // A bar with only its data end rounded, anchored flat on the baseline.
  function topRoundedBar(x, y, w, h, r) {
    r = Math.min(r, w / 2, h);
    return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
  }

  // Shared frame for the bar + rating charts: plot area, y gridlines with
  // labels, x labels thinned so they never collide, and one full-height
  // transparent hit column per bucket carrying the tooltip.
  function statsFrame(buckets, width, height, yTicks, yFmt, xLabel, tipOf, label) {
    const pad = { l: 34, r: 6, t: 8, b: 20 };
    const svg = svgEl('svg', { class: 'stats-chart', width, height, role: 'img', 'aria-label': label });
    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;
    const step = pw / buckets.length;
    const [y0, y1] = [yTicks[0], yTicks[yTicks.length - 1]];
    const yAt = (v) => pad.t + ph - ((v - y0) / (y1 - y0)) * ph;
    for (const t of yTicks) {
      svgEl('line', { x1: pad.l, x2: width - pad.r, y1: yAt(t), y2: yAt(t), class: t === y0 ? 'stats-base' : 'stats-grid' }, svg);
      const tx = svgEl('text', { x: pad.l - 6, y: yAt(t) + 4, 'text-anchor': 'end', class: 'stats-axis' }, svg);
      tx.textContent = yFmt(t);
    }
    let lastX = -Infinity;
    buckets.forEach((b, i) => {
      const lbl = xLabel(b, i, buckets);
      const cx = pad.l + step * (i + 0.5);
      if (lbl && cx - lastX >= 34) {
        const tx = svgEl('text', { x: cx, y: height - 5, 'text-anchor': 'middle', class: 'stats-axis' }, svg);
        tx.textContent = lbl;
        lastX = cx;
      }
    });
    const marks = svgEl('g', {}, svg);
    const hits = svgEl('g', {}, svg);
    buckets.forEach((b, i) => {
      svgEl('rect', { x: pad.l + step * i, y: pad.t, width: step, height: ph, class: 'stats-hit stats-col', 'data-tip': tipOf(b) }, hits);
    });
    return { svg, marks, step, pad, yAt, x: (i) => pad.l + step * i };
  }

  // Year: a month name on each month's first week. All: the year on
  // January, the month's initial otherwise.
  function xLabelFor(range) {
    if (range === 'year') {
      return (b, i, all) =>
        i === 0 || all[i - 1].key.slice(5, 7) !== b.key.slice(5, 7) ? fmtDay(b.key, { month: 'short' }) : '';
    }
    return (b) => (b.key.slice(5) === '01' ? b.key.slice(0, 4) : fmtDay(`${b.key}-01`, { month: 'narrow' }));
  }

  function doneBars(buckets, range, width) {
    const f = statsFrame(
      buckets,
      width,
      160,
      [0, 50, 100],
      (t) => `${t}%`,
      xLabelFor(range),
      (b) => `${bucketLabel(b, range)} · ${b.answered ? `${b.done}/${b.answered} done (${pct(b.done, b.answered)}%)` : 'nothing scheduled'}`,
      range === 'year' ? 'Share of days done, per week' : 'Share of days done, per month'
    );
    const gap = f.step > 6 ? 2 : f.step > 3 ? 1 : 0;
    buckets.forEach((b, i) => {
      if (!b.answered) return;
      const y = f.yAt(pct(b.done, b.answered));
      const h = f.yAt(0) - y;
      if (h <= 0) return;
      svgEl('path', { d: topRoundedBar(f.x(i) + gap / 2, y, Math.max(1, f.step - gap), h, 4), class: 'stats-bar' }, f.marks);
    });
    return f.svg;
  }

  function ratingLine(buckets, range, width) {
    const f = statsFrame(
      buckets,
      width,
      130,
      [1, 2, 3, 4, 5],
      (t) => `${t}★`,
      range === 'month' ? (b, i) => (i % 7 === 0 ? fmtDay(b.key, { day: 'numeric', month: 'short' }) : '') : xLabelFor(range),
      (b) => `${bucketLabel(b, range)} · ${b.rating != null ? `★ ${b.rating}${b.ratings.length > 1 ? ` (${b.ratings.length} ratings)` : ''}` : 'no rating'}`,
      'Average rating'
    );
    // Unrated buckets are skipped and the line runs straight through them —
    // it's the trend that matters, and isolated dots read as noise.
    const pts = buckets.map((b, i) => (b.rating != null ? [f.x(i) + f.step / 2, f.yAt(b.rating)] : null)).filter(Boolean);
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
    if (d) svgEl('path', { d, class: 'stats-line' }, f.marks);
    const r = f.step >= 10 ? 4 : 2.5;
    pts.forEach((p) => svgEl('circle', { cx: p[0], cy: p[1], r, class: 'stats-dot' }, f.marks));
    return f.svg;
  }

  function statTile(value, label, sub) {
    const t = document.createElement('div');
    t.className = 'stats-tile';
    const v = document.createElement('div');
    v.className = 'stats-tile-value';
    v.textContent = value;
    const l = document.createElement('div');
    l.className = 'stats-tile-label';
    l.textContent = label;
    t.append(v, l);
    if (sub) {
      const s = document.createElement('div');
      s.className = 'stats-tile-sub';
      s.textContent = sub;
      t.appendChild(s);
    }
    return t;
  }

  function statsHeading(text) {
    const h = document.createElement('h3');
    h.textContent = text;
    return h;
  }

  function renderNudgeStats(data) {
    const { days, summary: s, range } = data;
    nudgeStatsBody.innerHTML = '';
    if (!days.length) {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Nothing logged yet — answer this nudge with Done, Skip or Snooze and it shows up here.';
      nudgeStatsBody.appendChild(p);
      return;
    }
    const ratingCount = days.filter((d) => d.rating != null).length;
    const tiles = document.createElement('div');
    tiles.className = 'stats-tiles';
    tiles.append(
      statTile(`${pct(s.done, s.scheduled)}%`, 'Done', `${s.done} of ${s.scheduled} days`),
      statTile(`🔥 ${s.streak}`, 'Streak', `best ${s.bestStreak}`),
      statTile(s.avgRating != null ? `★ ${s.avgRating}` : '–', 'Rating', `${ratingCount} rated`),
      statTile(String(s.skip + s.missed), 'Not done', `${s.skip} skipped · ${s.missed} missed`)
    );
    nudgeStatsBody.appendChild(tiles);

    const width = Math.max(240, nudgeStatsBody.clientWidth || 320);
    const buckets = statBuckets(days, range);
    if (range === 'month') {
      nudgeStatsBody.appendChild(statsHeading('Each day'));
      nudgeStatsBody.appendChild(monthCalendar(days, width));
      const legend = document.createElement('div');
      legend.className = 'stats-legend';
      for (const [st, lbl] of [['done', 'Done'], ['skip', 'Skipped'], ['missed', 'Missed'], ['open', 'Today']]) {
        const item = document.createElement('span');
        const sw = svgEl('svg', { width: 12, height: 12, 'aria-hidden': 'true' });
        svgEl('rect', { x: 1, y: 1, width: 10, height: 10, rx: 2, class: `stats-day is-${st}` }, sw);
        item.append(sw, document.createTextNode(lbl));
        legend.appendChild(item);
      }
      nudgeStatsBody.appendChild(legend);
    } else {
      nudgeStatsBody.appendChild(statsHeading(range === 'year' ? 'Done, per week' : 'Done, per month'));
      nudgeStatsBody.appendChild(doneBars(buckets, range, width));
    }
    if (ratingCount) {
      nudgeStatsBody.appendChild(statsHeading('How it went'));
      nudgeStatsBody.appendChild(ratingLine(buckets, range, width));
    }

    // The same numbers as a table, for reading exact values.
    const det = document.createElement('details');
    det.className = 'stats-table-wrap';
    const sum = document.createElement('summary');
    sum.textContent = 'Show as table';
    const table = document.createElement('table');
    table.className = 'stats-table';
    const headRow = table.createTHead().insertRow();
    for (const h of [range === 'month' ? 'Day' : range === 'year' ? 'Week' : 'Month', 'Done', 'Rating']) {
      const th = document.createElement('th');
      th.textContent = h;
      headRow.appendChild(th);
    }
    const tb = table.createTBody();
    for (const b of [...buckets].reverse()) {
      const row = tb.insertRow();
      row.insertCell().textContent = bucketLabel(b, range);
      row.insertCell().textContent =
        range === 'month' ? STAT_STATE_LABEL[b.day.state] || '–' : b.answered ? `${b.done}/${b.answered}` : '–';
      row.insertCell().textContent = b.rating != null ? `★ ${b.rating}` : '–';
    }
    det.append(sum, table);
    nudgeStatsBody.appendChild(det);
  }

  async function openNudgeStats(a, range = nudgeStatsRange) {
    nudgeStatsFor = a;
    nudgeStatsRange = range;
    nudgeStatsTitle.textContent = `📈 ${a.title || 'Statistics'}`;
    nudgeStatsRangeRow.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.range === range));
    nudgeStatsBody.textContent = 'Loading…';
    nudgeStatsOverlay.classList.remove('hidden');
    const data = await api.getAlarmStats(a.id, range);
    if (nudgeStatsFor !== a || nudgeStatsRange !== range) return; // a newer open/range won
    if (!data) {
      nudgeStatsBody.textContent = net.online ? "Couldn't load the statistics." : 'Statistics need a connection.';
      return;
    }
    renderNudgeStats(data);
  }

  nudgeStatsRangeRow.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-range]');
    if (b && nudgeStatsFor) openNudgeStats(nudgeStatsFor, b.dataset.range);
  });
  const closeNudgeStats = () => {
    nudgeStatsOverlay.classList.add('hidden');
    nudgeStatsFor = null;
    hideStatsTip();
  };
  document.getElementById('nudge-stats-close').addEventListener('click', closeNudgeStats);
  nudgeStatsOverlay.addEventListener('click', (e) => {
    if (e.target === nudgeStatsOverlay) closeNudgeStats();
  });

  // One tooltip for every stats chart (here and the Insights mini strips):
  // any element with data-tip, on hover or tap.
  let statsTip = null;
  function hideStatsTip() {
    if (statsTip) statsTip.classList.add('hidden');
  }
  function showStatsTip(target, x, y) {
    if (!statsTip) {
      statsTip = document.createElement('div');
      statsTip.className = 'stats-tip hidden';
      document.body.appendChild(statsTip);
    }
    statsTip.textContent = target.getAttribute('data-tip');
    statsTip.classList.remove('hidden');
    const w = statsTip.offsetWidth;
    const h = statsTip.offsetHeight;
    const s = uiScale();
    x /= s;
    y /= s;
    statsTip.style.left = `${Math.max(8, Math.min(x - w / 2, window.innerWidth / s - w - 8))}px`;
    statsTip.style.top = `${y - h - 12 < 8 ? y + 16 : y - h - 12}px`;
  }
  for (const root of [nudgeStatsBody, insightsBody]) {
    root.addEventListener('pointermove', (e) => {
      const t = e.target.closest('[data-tip]');
      if (t) showStatsTip(t, e.clientX, e.clientY);
      else hideStatsTip();
    });
    root.addEventListener('pointerdown', (e) => {
      const t = e.target.closest('[data-tip]');
      if (t) showStatsTip(t, e.clientX, e.clientY);
    });
    root.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') hideStatsTip();
    });
  }
  document.addEventListener('scroll', hideStatsTip, true);

  // Insights' "Practice" section: each tracked nudge with its last 30 days as
  // a small strip of squares (same encoding as the month calendar), done %
  // and average rating; the title opens the full statistics.
  async function insightsPracticeSection() {
    const tracked = alarms.filter((a) => a.kind === 'anytime' && a.track >= 1 && !isTmp(a.id));
    if (!tracked.length || !net.online) return null;
    const results = await Promise.all(tracked.map((a) => api.getAlarmStats(a.id, 'month')));
    const wrap = document.createElement('div');
    wrap.appendChild(statsHeading('Practice — last 30 days'));
    const list = document.createElement('ul');
    list.className = 'practice-list';
    tracked.forEach((a, i) => {
      const data = results[i];
      if (!data || !data.days.length) return;
      const li = document.createElement('li');
      const name = document.createElement('span');
      name.className = 'linkish';
      name.textContent = a.title;
      name.addEventListener('click', () => openNudgeStats(a, 'month'));
      const strip = svgEl('svg', { class: 'stats-strip', width: 30 * 8, height: 10, role: 'img', 'aria-label': 'Last 30 days' });
      const pad = 30 - data.days.length;
      data.days.forEach((d, k) => {
        const g = svgEl('g', { 'data-tip': dayTip(d) }, strip);
        svgEl('rect', { x: (pad + k) * 8 + 1, y: 1, width: 6, height: 8, rx: 1.5, class: `stats-day is-${d.state || 'none'}` }, g);
      });
      const s = data.summary;
      const meta = document.createElement('span');
      meta.className = 'muted';
      meta.textContent = ` ${pct(s.done, s.scheduled)}%${s.avgRating != null ? ` · ★ ${s.avgRating}` : ''}${s.streak >= 2 ? ` · 🔥 ${s.streak}` : ''}`;
      const top = document.createElement('div');
      top.append(name, meta);
      li.append(top, strip);
      list.appendChild(li);
    });
    if (!list.childElementCount) return null;
    wrap.appendChild(list);
    return wrap;
  }

  // --- Map overlay: every located note as a pin on OpenStreetMap ---
  const mapOverlay = document.getElementById('map-overlay');
  const mapOverlayClose = document.getElementById('map-overlay-close');
  const mapStatusEl = document.getElementById('map-status');
  const mapModesEl = document.getElementById('map-modes');
  const mapNotesBtn = document.getElementById('map-notes-btn');
  const mapTrailBtn = document.getElementById('map-trail-btn');
  const mapEl = document.getElementById('map');
  const mapDateSliderEl = document.getElementById('map-date-slider');
  const mapDateSelectionEl = document.getElementById('map-date-selection');
  const mapDateFromThumb = document.getElementById('map-date-from');
  const mapDateToThumb = document.getElementById('map-date-to');
  const mapDateLabelEl = document.getElementById('map-date-label');
  const mapDateTicksEl = document.getElementById('map-date-ticks');
  [mapDateFromThumb, mapDateToThumb].forEach((el) => {
    el.setAttribute('aria-valuemin', '0');
    el.setAttribute('aria-valuemax', '100');
  });

  let leafletMap = null;
  let mapMarkers = null;
  // The periodic location trail (server/routes/location.js, fed by the Android
  // widget app's opt-in LocationLogger) is a separate layer from mapMarkers so
  // toggling it never disturbs note/reminder pin redraws (e.g. on zoomend).
  // Persisted so reopening the map (or a future session) keeps it showing.
  let trailVisible = localStorage.getItem('nico-map-trail-visible') === '1';
  let trailPoints = null; // cached fetch — null = not loaded yet this session
  let mapTrailLayer = null;

  // Note pins on/off — a plain visibility toggle like Trail's, replacing the
  // old Plain/Heat colour-mode buttons (that just duplicated the header's 🔥
  // colour-coding toggle without doing anything map-specific). Colour mode
  // itself is still whatever 🔥 is set to app-wide; this only shows/hides
  // the pins. Defaults on.
  let notesVisible = localStorage.getItem('nico-map-notes-visible') !== '0';

  // Map date-range slider: a "today - forever" filter over note pins/trail
  // points, on an exponential scale (recent time gets most of the track,
  // everything past a few years compresses toward "forever" = no lower bound).
  // Stops are (percent along the track, age in days-ago) checkpoints;
  // log-space interpolation between them gives the exponential feel while
  // still landing exactly on "a week", "a month", etc. Past the last stop the
  // age climbs asymptotically to Infinity as percent -> 100.
  const DATE_SLIDER_STOPS = [
    { pct: 0, days: 0 }, // now
    { pct: 14, days: 1 }, // yesterday
    { pct: 28, days: 7 }, // a week ago
    { pct: 46, days: 30 }, // a month ago
    { pct: 66, days: 365 }, // a year ago
    { pct: 84, days: 365 * 5 }, // five years ago
  ];

  function sliderPercentToAgeDays(pct) {
    pct = clamp(pct, 0, 100);
    const stops = DATE_SLIDER_STOPS;
    for (let i = 1; i < stops.length; i++) {
      if (pct <= stops[i].pct) {
        const a = stops[i - 1];
        const b = stops[i];
        const t = (pct - a.pct) / (b.pct - a.pct);
        const la = Math.log(a.days + 1);
        const lb = Math.log(b.days + 1);
        return Math.exp(la + (lb - la) * t) - 1;
      }
    }
    const last = stops[stops.length - 1];
    if (pct >= 100) return Infinity;
    const t = (pct - last.pct) / (100 - last.pct); // 0..1, ->1 as pct->100
    return last.days / (1 - t);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  // Percent positions of the two thumbs — 0 = now, 100 = forever. Persisted so
  // reopening the map keeps whatever window you last looked at.
  let mapDateFromPct = clamp(Number(localStorage.getItem('nico-map-date-from')) || 0, 0, 100);
  let mapDateToPct = clamp(
    localStorage.getItem('nico-map-date-to') == null
      ? 100
      : Number(localStorage.getItem('nico-map-date-to')),
    0,
    100
  );
  if (mapDateFromPct > mapDateToPct) mapDateToPct = mapDateFromPct;

  function isMapDateRangeFull() {
    return mapDateFromPct <= 0.01 && mapDateToPct >= 99.99;
  }

  // Resolved millisecond bounds for the current slider selection. `newestMs`
  // is the more-recent edge (from the "from" thumb, closer to now), `oldestMs`
  // is the older edge (from the "to" thumb; -Infinity once it's at "forever").
  function mapDateRangeMs() {
    const now = Date.now();
    const newestAgeDays = sliderPercentToAgeDays(mapDateFromPct);
    const oldestAgeDays = sliderPercentToAgeDays(mapDateToPct);
    return {
      newestMs: now - newestAgeDays * 86400000,
      oldestMs: Number.isFinite(oldestAgeDays) ? now - oldestAgeDays * 86400000 : -Infinity,
    };
  }

  function fmtSliderBound(pct) {
    if (pct <= 0.01) return 'now';
    const ageDays = sliderPercentToAgeDays(pct);
    if (!Number.isFinite(ageDays)) return 'forever';
    const ms = Date.now() - ageDays * 86400000;
    return new Date(ms).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  function renderMapDateSlider() {
    mapDateFromThumb.style.left = `${mapDateFromPct}%`;
    mapDateToThumb.style.left = `${mapDateToPct}%`;
    mapDateSelectionEl.style.left = `${mapDateFromPct}%`;
    mapDateSelectionEl.style.width = `${mapDateToPct - mapDateFromPct}%`;
    mapDateFromThumb.setAttribute('aria-valuenow', String(Math.round(mapDateFromPct)));
    mapDateToThumb.setAttribute('aria-valuenow', String(Math.round(mapDateToPct)));
    mapDateLabelEl.innerHTML = isMapDateRangeFull()
      ? '<span>All time</span>'
      : `<span>${fmtSliderBound(mapDateFromPct)} &ndash; ${fmtSliderBound(mapDateToPct)}</span>`;
  }

  function buildMapDateTicks() {
    if (mapDateTicksEl.childElementCount) return; // built once, geometry never changes
    [
      { pct: 0, label: 'Now' },
      { pct: 28, label: 'Week' },
      { pct: 46, label: 'Month' },
      { pct: 66, label: 'Year' },
      { pct: 100, label: 'Forever' },
    ].forEach(({ pct, label }) => {
      const span = document.createElement('span');
      span.textContent = label;
      span.style.left = `${pct}%`;
      if (pct === 0) span.style.transform = 'translateX(0)';
      if (pct === 100) span.style.transform = 'translateX(-100%)';
      mapDateTicksEl.appendChild(span);
    });
  }

  // Persisted only on release (not every drag tick) — matches trailVisible's
  // "commit on toggle" pattern rather than hammering localStorage mid-drag.
  function persistMapDateRange() {
    localStorage.setItem('nico-map-date-from', String(mapDateFromPct));
    localStorage.setItem('nico-map-date-to', String(mapDateToPct));
  }

  function mapDateSliderPosition(event) {
    const rect = mapDateSliderEl.getBoundingClientRect();
    return clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
  }

  // Shared by drawMapMarkers and the drag-time "did anything actually change"
  // check below — one filter definition, so the two can never disagree.
  function visibleGeoNotes() {
    const located = allNotesCache.filter(
      (n) => Number.isFinite(n.lat) && Number.isFinite(n.lon)
    );
    if (isMapDateRangeFull()) return { located, geo: located };
    const { oldestMs, newestMs } = mapDateRangeMs();
    const geo = located.filter((n) => {
      const ms = Date.parse(n.created_at || n.updated_at);
      if (!Number.isFinite(ms)) return true; // no date to judge by — never hide it
      return ms >= oldestMs && ms <= newestMs;
    });
    return { located, geo };
  }

  let mapDateDrag = null;

  mapDateSliderEl.addEventListener('pointerdown', (event) => {
    const at = mapDateSliderPosition(event);
    if (event.target === mapDateSelectionEl) {
      mapDateDrag = { type: 'selection', start: at, from: mapDateFromPct, to: mapDateToPct };
    } else if (event.target === mapDateFromThumb) {
      mapDateDrag = { type: 'from' };
    } else if (event.target === mapDateToThumb) {
      mapDateDrag = { type: 'to' };
    } else {
      mapDateDrag = {
        type: Math.abs(at - mapDateFromPct) <= Math.abs(at - mapDateToPct) ? 'from' : 'to',
      };
    }
    mapDateSliderEl.setPointerCapture(event.pointerId);
    moveMapDateSlider(event);
  });

  function moveMapDateSlider(event) {
    if (!mapDateDrag) return;
    const at = mapDateSliderPosition(event);
    if (mapDateDrag.type === 'from') mapDateFromPct = clamp(at, 0, mapDateToPct);
    if (mapDateDrag.type === 'to') mapDateToPct = clamp(at, mapDateFromPct, 100);
    if (mapDateDrag.type === 'selection') {
      const width = mapDateDrag.to - mapDateDrag.from;
      mapDateFromPct = clamp(mapDateDrag.from + (at - mapDateDrag.start), 0, 100 - width);
      mapDateToPct = mapDateFromPct + width;
    }
    renderMapDateSlider();
    // Real-time — drawMapMarkers/drawMapTrail are themselves incremental now
    // (they only touch what actually changed), so no outer gate is needed.
    drawMapMarkers();
    drawMapTrail();
  }

  mapDateSliderEl.addEventListener('pointermove', moveMapDateSlider);
  mapDateSliderEl.addEventListener('pointerup', () => {
    mapDateDrag = null;
    persistMapDateRange();
  });
  mapDateSliderEl.addEventListener('pointercancel', () => {
    mapDateDrag = null;
    persistMapDateRange();
  });

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  // Leaflet writes fillColor as an SVG fill attribute, so resolve to a concrete
  // rgb()/hsl() string here rather than a CSS var or color-mix().
  function lerpHex(a, b, t) {
    const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16));
    const pb = b.match(/\w\w/g).map((h) => parseInt(h, 16));
    const m = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
    return `rgb(${m[0]}, ${m[1]}, ${m[2]})`;
  }

  // Solid pin colour for the active colour mode (map has no "path" mode).
  function mapColorFor(note) {
    if (colorMode === 'note') {
      return lerpHex('4f6df5', 'c9821a', noteHeat[note.id] || 0);
    }
    return '#4f6df5';
  }

  // Persistent per-bucket layer state, so a date-slider tick that doesn't
  // change what's at a given map spot never has to touch that spot's marker
  // (that clear-and-rebuild-everything was the flicker). Keyed by the same
  // lat/lon grid cell as the bucketing below, which stays stable across
  // redraws at a fixed zoom — only the notes *inside* a cell change as the
  // date range moves. `sig` captures everything that would change how a
  // bucket is drawn even with the same notes in it (title/type edits via
  // updated_at, colour mode, note-heat refreshes).
  let mapMarkerLayers = new Map(); // bucketKey -> { layer, isSingle, sig }
  let mapMarkerGroupCellDeg = null; // the latCellDeg the current layers were bucketed at

  async function drawMapMarkers() {
    if (!notesVisible) {
      mapMarkerLayers.forEach(({ layer }) => mapMarkers.removeLayer(layer));
      mapMarkerLayers.clear();
      mapMarkerGroupCellDeg = null; // force a full re-bucket next time notes come back on
      mapStatusEl.textContent = 'Notes hidden';
      return;
    }

    const { geo } = visibleGeoNotes();
    mapStatusEl.textContent = `${geo.length} mapped`;

    // Notes captured at (nearly) the same spot stack invisibly — one pin hides
    // the rest. Bucket by a lat/lon grid and draw a stack as a single counted
    // marker whose popup lists every note there. The grid cell is loose and
    // zoom-aware: ~40 screen-pixels wide but never under 50 m, so zooming in
    // shrinks the buckets and stacks split back into individual pins.
    const groupM = Math.max(50, 40 * mapMetersPerPixel());
    const latCellDeg = groupM / 111320;

    // A zoom change redefines every bucket's geometry — the old layer
    // identities aren't meaningful any more, so start clean rather than try
    // to diff across it (only happens on an actual zoom gesture, not a drag).
    if (mapMarkerGroupCellDeg !== latCellDeg) {
      mapMarkerLayers.forEach(({ layer }) => mapMarkers.removeLayer(layer));
      mapMarkerLayers.clear();
      mapMarkerGroupCellDeg = latCellDeg;
    }

    const noteLink = (note) => {
      const icon = TYPE_ICON[note.type] ? `${TYPE_ICON[note.type]} ` : '';
      return (
        `<a href="#${note.id}" data-note-id="${note.id}">` +
        `${icon}${escapeHtml(note.title || 'Untitled')}</a>`
      );
    };

    const groups = new Map();
    geo.forEach((note) => {
      const lonCellDeg =
        latCellDeg / Math.max(Math.cos((note.lat * Math.PI) / 180), 1e-6);
      const key =
        Math.round(note.lat / latCellDeg) + ':' + Math.round(note.lon / lonCellDeg);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(note);
    });

    const sigOf = (notes) =>
      notes
        .map((n) => `${n.id}:${n.updated_at || ''}`)
        .sort()
        .join(',') + `|${colorMode}|${noteHeatVersion}`;

    const stackPopup = (notes) =>
      `<b>${notes.length} notes here</b>` +
      `<ul class="map-stack-list">` +
      notes.map((n) => `<li>${noteLink(n)}</li>`).join('') +
      `</ul>`;
    const stackIcon = (lead, count) =>
      L.divIcon({
        className: 'map-stack-icon',
        html: `<span style="background:${mapColorFor(lead)}">${count}</span>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14],
      });
    const singlePopup = (lead) => {
      const icon = TYPE_ICON[lead.type] ? `${TYPE_ICON[lead.type]} ` : '';
      return (
        `<b>${icon}${escapeHtml(lead.title || 'Untitled')}</b><br />` +
        `<a href="#${lead.id}" data-note-id="${lead.id}">Open note</a>`
      );
    };
    const centroid = (notes) => [
      notes.reduce((s, n) => s + n.lat, 0) / notes.length,
      notes.reduce((s, n) => s + n.lon, 0) / notes.length,
    ];

    // Drop buckets that no longer have any note in range.
    for (const [key, entry] of mapMarkerLayers) {
      if (!groups.has(key)) {
        mapMarkers.removeLayer(entry.layer);
        mapMarkerLayers.delete(key);
      }
    }

    groups.forEach((notes, key) => {
      const isSingle = notes.length === 1;
      const sig = sigOf(notes);
      const existing = mapMarkerLayers.get(key);
      if (existing && existing.sig === sig) return; // nothing about this pin changed

      if (existing && existing.isSingle === isSingle) {
        // Same kind of marker as before — update it in place rather than
        // tearing it down and recreating it.
        if (isSingle) {
          const lead = notes[0];
          existing.layer
            .setLatLng([lead.lat, lead.lon])
            .setStyle({ fillColor: mapColorFor(lead) })
            .setPopupContent(singlePopup(lead));
        } else {
          const lead = notes[0];
          existing.layer
            .setLatLng(centroid(notes))
            .setIcon(stackIcon(lead, notes.length))
            .setPopupContent(stackPopup(notes));
        }
        existing.sig = sig;
        return;
      }

      // New bucket, or it flipped between a single pin and a stack — those
      // are different Leaflet layer types, so this one spot does need replacing.
      if (existing) mapMarkers.removeLayer(existing.layer);

      let layer;
      if (isSingle) {
        const lead = notes[0];
        layer = L.circleMarker([lead.lat, lead.lon], {
          radius: 8,
          color: '#fff',
          weight: 2,
          fillColor: mapColorFor(lead),
          fillOpacity: 0.95,
        }).bindPopup(singlePopup(lead));
      } else {
        const lead = notes[0];
        layer = L.marker(centroid(notes), { icon: stackIcon(lead, notes.length) }).bindPopup(
          stackPopup(notes)
        );
      }
      layer.addTo(mapMarkers);
      mapMarkerLayers.set(key, { layer, isSingle, sig });
    });
  }

  // Location reminders: their own layer group, entirely separate from note
  // pins — reminders aren't affected by the date-range slider at all, so
  // they used to get needlessly torn down and rebuilt on every drag tick as
  // a side effect of sharing drawMapMarkers's layer group. Redrawn on open
  // and on zoom (bucket geometry is zoom-dependent, same as notes); reminders
  // rarely change while the map is sitting open, so a plain rebuild here
  // (not the incremental diffing above) is fine.
  let reminderMarkerLayer = null;

  function drawReminderMarkers() {
    reminderMarkerLayer.clearLayers();
    const rems = (alarms || []).filter(
      (a) => a.kind === 'location' && Number.isFinite(a.lat) && Number.isFinite(a.lon)
    );
    if (!rems.length) return;

    const groupM = Math.max(50, 40 * mapMetersPerPixel());
    const latCellDeg = groupM / 111320;

    const groups = new Map();
    rems.forEach((r) => {
      const lonCellDeg = latCellDeg / Math.max(Math.cos((r.lat * Math.PI) / 180), 1e-6);
      const key = Math.round(r.lat / latCellDeg) + ':' + Math.round(r.lon / lonCellDeg);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(r);
    });

    groups.forEach((list) => {
      list.forEach((r) => {
        L.circle([r.lat, r.lon], {
          radius: r.radiusM || 250,
          color: '#e8590c',
          weight: 1,
          fillColor: '#e8590c',
          fillOpacity: 0.12,
        }).addTo(reminderMarkerLayer);
      });
      const lat = list.reduce((s, r) => s + r.lat, 0) / list.length;
      const lon = list.reduce((s, r) => s + r.lon, 0) / list.length;
      const popup =
        list.length === 1
          ? `<b>🔔 ${escapeHtml(list[0].title || 'Untitled')}</b><br />` +
            `Reminds when you arrive · ${list[0].radiusM || 250} m<br />` +
            `<a href="#${list[0].noteId}" data-note-id="${list[0].noteId}">Open note</a>`
          : `<b>${list.length} arrival reminders here</b>` +
            `<ul class="map-stack-list">` +
            list
              .map(
                (r) =>
                  `<li><a href="#${r.noteId}" data-note-id="${r.noteId}">` +
                  `${escapeHtml(r.title || 'Untitled')}</a> · ${r.radiusM || 250} m</li>`
              )
              .join('') +
            `</ul>`;
      L.marker([lat, lon], {
        icon: L.divIcon({
          className: 'map-rem-icon',
          html: `<span>${list.length === 1 ? '🔔' : list.length}</span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -14],
        }),
      })
        .bindPopup(popup)
        .addTo(reminderMarkerLayer);
    });
  }

  // Fetch the full 90-day retention window once (server/routes/location.js
  // clamps to this anyway) and let the date-range slider narrow what's drawn
  // client-side, rather than re-fetching every time the slider moves.
  const TRAIL_FETCH_DAYS = 90;

  // The periodic location trail: connects the logged points oldest-to-newest,
  // colouring both the points and the connecting segments by age — lighter
  // (recent) fading to darker (older) — so the shape of a longer trail reads
  // at a glance without a legend. A stale-vs-fresh visual, not a heatmap: it
  // shares mapColorFor's colour-mode tint for nothing, since a trail has no
  // "note" to tint by.
  const TRAIL_NEW_HEX = '7dd3fc'; // light sky blue — most recent point
  const TRAIL_OLD_HEX = '0c4a6e'; // dark navy — oldest point in range

  // The render set has to stay cheap even at "now - forever" (up to
  // location.js's MAX_POINTS=3000 over the full 90-day window). Thin to an
  // evenly-spaced subset rather than shrink the fetch: index-spaced sampling
  // always keeps the first/last point, so the oldest/newest bounds stay
  // exact — only the shape in between gets coarser.
  const TRAIL_MAX_RENDER_POINTS = 400;

  function decimateTrailPoints(points) {
    if (points.length <= TRAIL_MAX_RENDER_POINTS) return points;
    const stride = (points.length - 1) / (TRAIL_MAX_RENDER_POINTS - 1);
    const out = [];
    for (let i = 0; i < TRAIL_MAX_RENDER_POINTS; i++) {
      out.push(points[Math.round(i * stride)]);
    }
    return out;
  }

  // trailRenderPoints is a fixed, time-sorted, decimated view of the fetched
  // trail — built once per fetch, index-stable for as long as it lives.
  // trailPointLayers holds one pre-built {marker, segment} per index (segment
  // connects it to the *previous* index; null for index 0), created once and
  // never rebuilt — the date slider only ever toggles which contiguous
  // [trailWindowStart, trailWindowEnd) slice of them is actually on the map,
  // so a drag that doesn't cross a point's boundary touches nothing at all.
  // Colour is fixed at creation from this set's own oldest/newest span (not
  // whatever's currently in view), which is what lets it stay untouched too.
  let trailRenderPoints = null;
  let trailPointLayers = [];
  let trailWindowStart = 0;
  let trailWindowEnd = 0;

  function setSegmentVisible(i, visible) {
    const entry = trailPointLayers[i];
    if (!entry || !entry.segment) return;
    if (visible) mapTrailLayer.addLayer(entry.segment);
    else mapTrailLayer.removeLayer(entry.segment);
  }

  function addTrailPoint(i) {
    const entry = trailPointLayers[i];
    if (!entry) return;
    mapTrailLayer.addLayer(entry.marker);
    if (entry.segment) mapTrailLayer.addLayer(entry.segment); // boundary fixed up by the caller
  }

  function removeTrailPoint(i) {
    const entry = trailPointLayers[i];
    if (!entry) return;
    mapTrailLayer.removeLayer(entry.marker);
    if (entry.segment) mapTrailLayer.removeLayer(entry.segment);
  }

  function resetTrailRenderState() {
    if (mapTrailLayer) mapTrailLayer.remove();
    mapTrailLayer = null;
    trailRenderPoints = null;
    trailPointLayers = [];
    trailWindowStart = 0;
    trailWindowEnd = 0;
  }

  async function drawMapTrail() {
    if (!trailVisible) {
      resetTrailRenderState();
      return;
    }

    if (!trailPoints) {
      const { points } = await api.getLocationTrail(TRAIL_FETCH_DAYS);
      trailPoints = points || [];
      trailRenderPoints = null; // fresh fetch — rebuild the stable render set below
    }
    if (!trailPoints.length) return;

    if (!trailRenderPoints) {
      trailRenderPoints = decimateTrailPoints(trailPoints);
      const oldestMs = Date.parse(trailRenderPoints[0].recordedAt);
      const newestMs = Date.parse(trailRenderPoints[trailRenderPoints.length - 1].recordedAt);
      const span = Math.max(newestMs - oldestMs, 1);
      const colorAt = (iso) =>
        lerpHex(TRAIL_OLD_HEX, TRAIL_NEW_HEX, (Date.parse(iso) - oldestMs) / span);

      if (mapTrailLayer) mapTrailLayer.remove();
      mapTrailLayer = L.layerGroup().addTo(leafletMap);
      trailPointLayers = trailRenderPoints.map((p, i) => {
        const marker = L.circleMarker([p.lat, p.lon], {
          radius: 3,
          color: '#fff',
          weight: 1,
          fillColor: colorAt(p.recordedAt),
          fillOpacity: 0.9,
        }).bindTooltip(relTime(p.recordedAt));
        let segment = null;
        if (i > 0) {
          const prev = trailRenderPoints[i - 1];
          segment = L.polyline(
            [[prev.lat, prev.lon], [p.lat, p.lon]],
            { color: colorAt(p.recordedAt), weight: 3, opacity: 0.75 }
          );
        }
        return { marker, segment };
      });
      trailWindowStart = 0;
      trailWindowEnd = 0; // nothing actually on the map yet
    }

    // The contiguous [start, end) slice of the fixed, time-sorted render set
    // that falls in the current date range — a linear scan is plenty for
    // <=400 points.
    let newStart = 0;
    let newEnd = trailRenderPoints.length;
    if (!isMapDateRangeFull()) {
      const { oldestMs, newestMs } = mapDateRangeMs();
      newStart = trailRenderPoints.findIndex((p) => Date.parse(p.recordedAt) >= oldestMs);
      if (newStart === -1) newStart = trailRenderPoints.length;
      while (
        newEnd > newStart &&
        Date.parse(trailRenderPoints[newEnd - 1].recordedAt) > newestMs
      ) {
        newEnd--;
      }
    }

    const oldStart = trailWindowStart;
    const oldEnd = trailWindowEnd;
    // Four-way clamp so only the actual difference between the old and new
    // windows is touched — a stable middle is never removed or re-added.
    for (let i = oldStart; i < Math.min(newStart, oldEnd); i++) removeTrailPoint(i);
    for (let i = Math.max(newEnd, oldStart); i < oldEnd; i++) removeTrailPoint(i);
    for (let i = newStart; i < Math.min(oldStart, newEnd); i++) addTrailPoint(i);
    for (let i = Math.max(oldEnd, newStart); i < newEnd; i++) addTrailPoint(i);

    // The window's left edge never shows a connecting segment (nothing
    // visible to its left) — fix up whichever index holds that role now.
    if (newStart !== oldStart) {
      if (oldStart >= newStart && oldStart < newEnd) setSegmentVisible(oldStart, true);
      if (newStart < newEnd) setSegmentVisible(newStart, false);
    }

    trailWindowStart = newStart;
    trailWindowEnd = newEnd;
  }

  // Metres per screen pixel at the map's current zoom and centre latitude.
  function mapMetersPerPixel() {
    const lat = leafletMap.getCenter().lat;
    return (156543.03392 * Math.cos((lat * Math.PI) / 180)) / 2 ** leafletMap.getZoom();
  }

  // Initial view when the map opens — fit all located notes, or fall back to the
  // viewer's own position (then the whole world) when there are none. Kept out
  // of drawMapMarkers so re-bucketing on zoom doesn't yank the view around.
  async function centerMapOnNotes() {
    const pts = allNotesCache
      .filter((n) => Number.isFinite(n.lat) && Number.isFinite(n.lon))
      .map((n) => [n.lat, n.lon]);
    (alarms || []).forEach((a) => {
      if (a.kind === 'location' && Number.isFinite(a.lat) && Number.isFinite(a.lon)) {
        pts.push([a.lat, a.lon]);
      }
    });
    if (pts.length > 0) {
      leafletMap.fitBounds(pts, { padding: [40, 40], maxZoom: 16 });
      return;
    }
    const here = await getLocation();
    if (here) {
      leafletMap.setView([here.lat, here.lon], 13);
      mapStatusEl.textContent = 'No located notes yet — showing your location';
    } else {
      leafletMap.setView([20, 0], 2);
      mapStatusEl.textContent = 'No located notes yet';
    }
  }

  // While set, the next map background click is captured as a location pick
  // (for the alarm editor's "Pick on map") instead of doing nothing.
  let mapPick = null;

  async function openMap(opts = {}) {
    mapOverlay.classList.remove('hidden');
    mapPick = opts.pick ? { onPick: opts.onPick || null, onClose: opts.onClose || null } : null;
    mapPickBanner.classList.toggle('hidden', !mapPick);

    if (!leafletMap) {
      leafletMap = L.map('map');
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(leafletMap);
      leafletMap.setView([20, 0], 2);
      mapMarkers = L.layerGroup().addTo(leafletMap);
      reminderMarkerLayer = L.layerGroup().addTo(leafletMap);

      // Re-bucket the stacks for the new zoom (fires once per zoom gesture,
      // after the animation settles).
      leafletMap.on('zoomend', () => {
        drawMapMarkers();
        drawReminderMarkers();
      });

      // Pick mode: a tap on the map hands its coords back and closes.
      leafletMap.on('click', (e) => {
        if (!mapPick) return;
        const cb = mapPick.onPick;
        if (cb) cb({ lat: e.latlng.lat, lon: e.latlng.lng });
        closeMap();
      });

      mapEl.addEventListener('click', (e) => {
        const a = e.target.closest('a[data-note-id]');
        if (!a) return;
        e.preventDefault();
        closeMap();
        goTo(Number(a.dataset.noteId), 'map');
      });
    }

    // The container had zero size while hidden; Leaflet must re-measure it.
    requestAnimationFrame(() => leafletMap.invalidateSize());

    mapNotesBtn.classList.toggle('active', notesVisible);
    mapTrailBtn.classList.toggle('active', trailVisible);
    buildMapDateTicks();
    renderMapDateSlider();
    await refreshColorData();
    await drawMapMarkers();
    drawReminderMarkers();
    await drawMapTrail();
    await centerMapOnNotes();
  }

  function closeMap() {
    mapOverlay.classList.add('hidden');
    mapPickBanner.classList.add('hidden');
    const onClose = mapPick && mapPick.onClose;
    mapPick = null;
    if (onClose) onClose();
  }

  // Full-size image viewer: an in-app overlay (with its own close button)
  // instead of `target="_blank"`, which — in an installed/standalone PWA —
  // can open a bare window with no back/close affordance at all.
  // `note` (an image attachment note) adds 🔎 Read text and ✂️ Crop beside the ✕.
  let lightboxNote = null;
  const imageOverlayCrop = document.getElementById('image-overlay-crop');
  const imageOverlayOcr = document.getElementById('image-overlay-ocr');
  function openImageLightbox(url, alt, note) {
    imageOverlayImg.src = url;
    imageOverlayImg.alt = alt || '';
    lightboxNote = note && note.type === 'image' && note.attachment_path ? note : null;
    // Not a GIF: the canvas would keep only its first frame.
    const canCrop = Boolean(lightboxNote) && !/\.gif$/i.test(lightboxNote.attachment_path);
    imageOverlayCrop.classList.toggle('hidden', !canCrop);
    imageOverlayOcr.classList.toggle('hidden', !lightboxNote);
    imageOverlayOcr.classList.toggle('beside-crop', canCrop);
    imageOverlay.classList.remove('hidden');
  }
  imageOverlayCrop.addEventListener('click', () => {
    const note = lightboxNote;
    closeImageLightbox();
    if (note) cropAttachmentImage(note);
  });
  imageOverlayOcr.addEventListener('click', () => {
    const note = lightboxNote;
    if (!note) return;
    // Same menu as the editor's 🔎 Read text; picking a mode closes the
    // close-up so the toast and the appended text are visible.
    openActionMenu(
      imageOverlayOcr,
      OCR_MODES.map(([mode, label]) => ({
        label,
        onClick: () => {
          closeImageLightbox();
          runOcr(note, mode);
        },
      }))
    );
  });

  function closeImageLightbox() {
    imageOverlay.classList.add('hidden');
    // Not `src = ''` — that re-requests the current page in some browsers.
    imageOverlayImg.removeAttribute('src');
  }

  // Draw `src` (an <img> or ImageBitmap) turned `rot` degrees clockwise (a
  // multiple of 90) onto a new canvas.
  function rotatedCanvas(src, rot) {
    const w = src.naturalWidth || src.width;
    const h = src.naturalHeight || src.height;
    const side = rot === 90 || rot === 270;
    const cv = document.createElement('canvas');
    cv.width = side ? h : w;
    cv.height = side ? w : h;
    const ctx = cv.getContext('2d');
    ctx.translate(cv.width / 2, cv.height / 2);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.drawImage(src, -w / 2, -h / 2);
    return cv;
  }

  // Image cropper: drag the safe area's corners (or the box itself) and, with
  // `focus`, the focus dot. Resolves {x, y, w, h, fx, fy} in per-mille of the
  // image, or null on cancel. With `rotate`, ⟲/⟳ buttons too, and the result
  // carries `rot` (0/90/180/270 clockwise) — the crop is then in the rotated
  // image's coordinates. Theme images keep it as a mask (Themes.cropLayout);
  // an image attachment is cut to the safe area for real (cropAttachmentImage).
  function openImageCropper(url, initial, { focus = true, rotate = false, title = 'Crop image' } = {}) {
    return new Promise((resolve) => {
      const MIN = 0.05;
      const c0 = initial || {};
      const st = {
        x: (c0.x || 0) / 1000,
        y: (c0.y || 0) / 1000,
        w: (c0.w || 1000) / 1000,
        h: (c0.h || 1000) / 1000,
      };
      st.fx = c0.fx != null ? c0.fx / 1000 : st.x + st.w / 2;
      st.fy = c0.fy != null ? c0.fy / 1000 : st.y + st.h / 2;

      const ov = tmk('div', 'crop-overlay');
      const head = tmk('div', 'crop-head', title);
      const stage = tmk('div', 'crop-stage');
      const frame = tmk('div', 'crop-frame');
      const img = tmk('img');
      img.alt = '';
      img.draggable = false;
      const box = tmk('div', 'crop-box');
      for (const k of ['nw', 'ne', 'sw', 'se']) {
        const hd = tmk('div', `crop-handle crop-${k}`);
        hd.dataset.handle = k;
        box.appendChild(hd);
      }
      const dot = tmk('div', 'crop-focus');
      dot.hidden = !focus;
      // The shade lives in its own clipped layer, so the frame itself needn't
      // clip — corner handles at the image's edge stay whole and grabbable.
      const clip = tmk('div', 'crop-clip');
      const shade = tmk('div', 'crop-shade');
      clip.appendChild(shade);
      frame.append(img, clip, box, dot);
      stage.appendChild(frame);
      const hint = tmk(
        'p',
        'crop-hint',
        focus
          ? 'The box is the safe area — nothing outside it is ever shown. The dot is the focus: kept in view when a screen or card needs less than the whole box. Drag a corner, drag across the picture to draw a new box, or span one with two fingers.'
          : `Drag a corner or the box, drag across the picture to draw a new box, or span one with two fingers${rotate ? '; ⟲/⟳ turns it' : ''}. Undo brings the original back.`
      );
      const bar = tmk('div', 'crop-bar');
      const rotL = tmk('button', null, '⟲');
      const rotR = tmk('button', null, '⟳');
      rotL.title = 'Rotate left';
      rotR.title = 'Rotate right';
      for (const b of [rotL, rotR]) {
        b.type = 'button';
        b.hidden = !rotate;
      }
      const reset = tmk('button', null, 'Reset');
      const cancel = tmk('button', null, 'Cancel');
      const save = tmk('button', 'primary', 'Save');
      for (const b of [reset, cancel, save]) b.type = 'button';
      bar.append(rotL, rotR, reset, cancel, save);
      ov.append(head, stage, hint, bar);
      document.body.appendChild(ov);

      const pct = (v) => `${v * 100}%`;
      const paint = () => {
        for (const el of [box, shade]) {
          el.style.left = pct(st.x);
          el.style.top = pct(st.y);
          el.style.width = pct(st.w);
          el.style.height = pct(st.h);
        }
        dot.style.left = pct(st.fx);
        dot.style.top = pct(st.fy);
      };
      const clampFocus = () => {
        st.fx = Math.min(st.x + st.w, Math.max(st.x, st.fx));
        st.fy = Math.min(st.y + st.h, Math.max(st.y, st.fy));
      };
      const fit = () => {
        if (!img.naturalWidth) return;
        // Room round the image for the corner handles.
        const pad = 48;
        const s = Math.min(
          (stage.clientWidth - pad) / img.naturalWidth,
          (stage.clientHeight - pad) / img.naturalHeight
        );
        frame.style.width = `${Math.floor(img.naturalWidth * s)}px`;
        frame.style.height = `${Math.floor(img.naturalHeight * s)}px`;
      };
      img.onload = () => {
        fit();
        paint();
      };
      img.onerror = () => {
        hint.textContent = "Couldn't load the image.";
        save.disabled = true;
      };
      // Rotation redraws the original (`base`) turned by the total angle, so
      // repeated turns never stack up quality loss in the preview.
      let rot = 0;
      let base = null;
      let rotUrl = null;
      const showRotated = () => {
        const cv = rotatedCanvas(base, rot);
        cv.toBlob((b) => {
          if (!b) return;
          if (rotUrl) URL.revokeObjectURL(rotUrl);
          rotUrl = URL.createObjectURL(b);
          img.src = rotUrl;
        }, 'image/jpeg', 0.85);
      };
      const turn = (dir) => {
        if (!base) return;
        rot = (rot + (dir > 0 ? 90 : 270)) % 360;
        // Carry the safe area (and focus) round with the picture.
        const { x, y, w, h, fx, fy } = st;
        if (dir > 0) Object.assign(st, { x: 1 - (y + h), y: x, w: h, h: w, fx: 1 - fy, fy: fx });
        else Object.assign(st, { x: y, y: 1 - (x + w), w: h, h: w, fx: fy, fy: 1 - fx });
        if (rot === 0) img.src = url;
        else showRotated();
      };
      rotL.addEventListener('click', () => turn(-1));
      rotR.addEventListener('click', () => turn(1));
      if (rotate) {
        const b = new Image();
        b.onload = () => (base = b);
        b.src = url;
      }
      img.src = url;
      window.addEventListener('resize', fit);

      // Pointer maths in fractions of the frame: getBoundingClientRect ratios
      // stay right under the desktop-site zoom too.
      const at = (e) => {
        const r = frame.getBoundingClientRect();
        return {
          px: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
          py: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
        };
      };
      // One finger: a corner resizes, the box moves, the dot (or a tap inside
      // the box) sets the focus. Two fingers anywhere: the box spans between
      // them, live — lift both to keep it. Listens on the stage, so a finger
      // just off the image still counts (at() clamps to its edge).
      let drag = null;
      const touches = new Map(); // pointerId -> {px, py}
      const spanTouches = () => {
        const [a, b] = [...touches.values()];
        const x0 = Math.min(a.px, b.px);
        const y0 = Math.min(a.py, b.py);
        st.w = Math.max(MIN, Math.abs(a.px - b.px));
        st.h = Math.max(MIN, Math.abs(a.py - b.py));
        st.x = Math.min(x0, 1 - st.w);
        st.y = Math.min(y0, 1 - st.h);
        st.fx = st.x + st.w / 2;
        st.fy = st.y + st.h / 2;
      };
      stage.addEventListener('pointerdown', (e) => {
        const p = at(e);
        touches.set(e.pointerId, p);
        stage.setPointerCapture(e.pointerId);
        e.preventDefault();
        if (touches.size >= 2) {
          drag = { mode: 'span' };
          spanTouches();
          paint();
          return;
        }
        const handle = e.target.dataset && e.target.dataset.handle;
        // A box covering the whole image can't move anyway, so dragging on
        // it draws a new one — as does dragging anywhere outside the box.
        const whole = st.w > 0.995 && st.h > 0.995;
        if (handle) drag = { mode: handle };
        else if (e.target === dot) drag = { mode: 'focus' };
        else if (e.target === box && !whole)
          drag = focus ? { mode: 'tap', p, s: { ...st } } : { mode: 'move', p, s: { ...st } };
        else drag = { mode: 'draw', p, tap: e.target === box && focus };
      });
      stage.addEventListener('pointermove', (e) => {
        if (!touches.has(e.pointerId)) return;
        const { px, py } = at(e);
        touches.set(e.pointerId, { px, py });
        if (!drag) return;
        if (drag.mode === 'span') {
          if (touches.size >= 2) spanTouches();
        } else if (drag.mode === 'draw') {
          // Corner to opposite corner: the box spans from where the drag began.
          if (!drag.moved && Math.hypot(px - drag.p.px, py - drag.p.py) < 0.02) return;
          drag.moved = true;
          const { px: ax, py: ay } = drag.p;
          st.w = Math.max(MIN, Math.abs(px - ax));
          st.h = Math.max(MIN, Math.abs(py - ay));
          st.x = Math.min(Math.min(px, ax), 1 - st.w);
          st.y = Math.min(Math.min(py, ay), 1 - st.h);
          st.fx = st.x + st.w / 2;
          st.fy = st.y + st.h / 2;
        } else if (drag.mode === 'tap') {
          // Inside the box with a focus dot: a drag moves the box, a tap
          // (pointerup without moving) sets the focus.
          if (Math.hypot(px - drag.p.px, py - drag.p.py) > 0.01) drag.mode = 'move';
          else return;
        }
        if (drag.mode === 'focus') {
          st.fx = px;
          st.fy = py;
        } else if (drag.mode === 'move') {
          const s0 = drag.s;
          st.x = Math.min(1 - s0.w, Math.max(0, s0.x + px - drag.p.px));
          st.y = Math.min(1 - s0.h, Math.max(0, s0.y + py - drag.p.py));
          st.fx = s0.fx + st.x - s0.x;
          st.fy = s0.fy + st.y - s0.y;
        } else if (drag.mode !== 'span' && drag.mode !== 'draw') {
          const right = st.x + st.w;
          const bottom = st.y + st.h;
          if (drag.mode.includes('w')) st.x = Math.min(px, right - MIN);
          if (drag.mode.includes('e')) st.w = Math.max(MIN, px - st.x);
          else st.w = right - st.x;
          if (drag.mode.includes('n')) st.y = Math.min(py, bottom - MIN);
          if (drag.mode.includes('s')) st.h = Math.max(MIN, py - st.y);
          else st.h = bottom - st.y;
        }
        clampFocus();
        paint();
      });
      const endDrag = (e) => {
        touches.delete(e.pointerId);
        const tapped = drag && e.type === 'pointerup' && (drag.mode === 'tap' || (drag.mode === 'draw' && drag.tap && !drag.moved));
        if (tapped) {
          st.fx = drag.p.px;
          st.fy = drag.p.py;
          clampFocus();
          paint();
        }
        // A span ends with both fingers up — the last one lifting mustn't
        // turn into a one-finger move.
        if (!drag || drag.mode !== 'span' || touches.size === 0) drag = null;
      };
      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);

      const done = (result) => {
        if (rotUrl) URL.revokeObjectURL(rotUrl);
        window.removeEventListener('resize', fit);
        document.removeEventListener('keydown', onKey, true);
        ov.remove();
        resolve(result);
      };
      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          done(null);
        }
      };
      document.addEventListener('keydown', onKey, true);
      reset.addEventListener('click', () => {
        Object.assign(st, { x: 0, y: 0, w: 1, h: 1, fx: 0.5, fy: 0.5 });
        if (rot) {
          rot = 0;
          img.src = url;
        }
        paint();
      });
      cancel.addEventListener('click', () => done(null));
      save.addEventListener('click', () => {
        const m = (v) => Math.round(v * 1000);
        const out = { x: m(st.x), y: m(st.y), w: m(st.w), h: m(st.h), fx: m(st.fx), fy: m(st.fy) };
        out.w = Math.min(out.w, 1000 - out.x);
        out.h = Math.min(out.h, 1000 - out.y);
        if (rotate) out.rot = rot;
        done(out);
      });
      paint();
    });
  }

  // Cut an image attachment to a safe area for real: a new file through the
  // ordinary replace route, so Undo restores the original (which stays on disk).
  async function cropAttachmentImage(note) {
    const url = await resolveMediaUrl(note.attachment_path);
    if (!url) return toast('Not available offline.');
    if (!navigator.onLine) return toast('Cropping an image needs a connection.');
    const c = await openImageCropper(url, null, { focus: false, rotate: true, title: 'Crop / rotate image' });
    if (!c || (!c.rot && c.x === 0 && c.y === 0 && c.w === 1000 && c.h === 1000)) return;
    let blob;
    try {
      const src = await fetch(url).then((r) => r.blob());
      const bmp = await createImageBitmap(src);
      // Rotate first: the crop is in the rotated picture's coordinates.
      const turned = c.rot ? rotatedCanvas(bmp, c.rot) : bmp;
      const sx = Math.round((c.x / 1000) * turned.width);
      const sy = Math.round((c.y / 1000) * turned.height);
      const sw = Math.max(1, Math.round((c.w / 1000) * turned.width));
      const sh = Math.max(1, Math.round((c.h / 1000) * turned.height));
      const cv = document.createElement('canvas');
      cv.width = sw;
      cv.height = sh;
      cv.getContext('2d').drawImage(turned, sx, sy, sw, sh, 0, 0, sw, sh);
      if (bmp.close) bmp.close();
      const type = ['image/png', 'image/webp'].includes(src.type) ? src.type : 'image/jpeg';
      blob = await new Promise((res, rej) =>
        cv.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), type, 0.92)
      );
    } catch {
      return toast("Couldn't crop that image.");
    }
    const fd = new FormData();
    fd.set('type', 'image');
    const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
    fd.set('file', blob, `cropped.${ext}`);
    const saved = savingToast();
    try {
      const updated = await api.setNoteAttachment(note.id, fd);
      saved();
      if (updated.id === currentId) currentNote = updated;
      undoToast(c.rot ? 'Image updated' : 'Image cropped', updated.historyId);
      await afterAttach();
    } catch (e) {
      if (e.httpStatus) toast(e.message || "Couldn't save the cropped image.");
    } finally {
      saved();
    }
  }

  // --- 🔎 Read text: Claude reads an image note (server/ocr.js) ---
  // Every document found is appended to the note's text as its own block:
  // text → Markdown under a heading, a receipt/invoice → a ```receipt /
  // ```invoice JSON fence (drawn as a table by renderDocFence).
  const OCR_MODES = [
    ['auto', '✨ Auto-detect'],
    ['text', '📄 All text'],
    ['receipt', '🧾 Receipt'],
    ['invoice', '📑 Invoice'],
  ];
  function ocrAttachmentImage(note, anchor) {
    openActionMenu(anchor, OCR_MODES.map(([mode, label]) => ({ label, onClick: () => runOcr(note, mode) })));
  }

  // The image as JPEGs Claude reads well (≤ ~1500 px). A tall one — a long
  // receipt — is cut into overlapping slices instead of being shrunk until
  // the small print is gone; the server tells Claude they're one image.
  async function ocrImagePieces(url) {
    const src = await fetch(url).then((r) => r.blob());
    const bmp = await createImageBitmap(src);
    const MAX = 1500, SLICE = 1500, OVERLAP = 150, MAX_SLICES = 8, TALL_W = 1200;
    const tall = bmp.height / bmp.width > 2;
    let scale = Math.min(1, (tall ? TALL_W / bmp.width : MAX / Math.max(bmp.width, bmp.height)));
    if (tall) {
      const most = MAX_SLICES * (SLICE - OVERLAP) + OVERLAP;
      scale = Math.min(scale, most / bmp.height);
    }
    const sw = Math.max(1, Math.round(bmp.width * scale));
    const sh = Math.max(1, Math.round(bmp.height * scale));
    const pieces = [];
    for (let top = 0; ; top += SLICE - OVERLAP) {
      const ph = tall ? Math.min(SLICE, sh - top) : sh;
      const cv = document.createElement('canvas');
      cv.width = sw;
      cv.height = ph;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; // transparent PNGs: dark text on black reads badly
      ctx.fillRect(0, 0, sw, ph);
      ctx.drawImage(bmp, 0, top / scale, bmp.width, ph / scale, 0, 0, sw, ph);
      pieces.push(
        await new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/jpeg', 0.9))
      );
      if (!tall || top + ph >= sh) break;
    }
    if (bmp.close) bmp.close();
    return pieces;
  }

  // JSON with one line per field and per item — readable in the textarea,
  // still plain JSON for anything that parses it.
  function docFenceJson(obj) {
    const lines = Object.entries(obj).map(([k, v]) => {
      const val =
        Array.isArray(v) && v.length
          ? `[\n${v.map((x) => '    ' + JSON.stringify(x)).join(',\n')}\n  ]`
          : JSON.stringify(v);
      return `  ${JSON.stringify(k)}: ${val}`;
    });
    return `{\n${lines.join(',\n')}\n}`;
  }

  function ocrBlock(doc) {
    if (doc.kind === 'text') return `#### 📄 ${doc.title || 'Text from image'}\n\n${doc.markdown}`;
    return '```' + doc.kind + '\n' + docFenceJson({ type: doc.kind, v: 1, ...doc.data }) + '\n```';
  }

  function appendBlock(text, block) {
    const base = (text || '').replace(/\s+$/, '');
    return (base ? base + '\n\n' : '') + block + '\n';
  }

  async function appendToNote(id, block) {
    if (editorAppend && editorAppend.noteId === id && editorAppend.el.isConnected) {
      return editorAppend.append(block);
    }
    // The editor was closed (or moved on) while Claude was reading.
    const n = await api.getNote(id);
    if (!n || n.content == null) throw new Error("Couldn't load the note's text.");
    const updated = await api.updateNote(id, { title: n.title, content: appendBlock(n.content, block) });
    if (id === currentId) currentNote = updated;
    allNotesCache = await api.listNotes();
    if (currentId) await render();
  }

  async function runOcr(note, mode) {
    if (!navigator.onLine) return toast('Reading an image needs a connection.');
    const url = await resolveMediaUrl(note.attachment_path);
    if (!url) return toast('Not available offline.');
    const busy = toast('🔎 Claude is reading the image…', { duration: 300000 });
    let docs;
    try {
      let pieces;
      try {
        pieces = await ocrImagePieces(url);
      } catch {
        throw httpErr(415, "This image format can't be read here.");
      }
      const job = await api.ocrStart(note.id, mode, pieces);
      const until = Date.now() + 5 * 60 * 1000;
      while (!docs) {
        if (Date.now() > until) throw httpErr(504, 'Reading the image took too long.');
        await new Promise((r) => setTimeout(r, 1500));
        let st;
        try {
          st = await api.ocrStatus(job);
        } catch (e) {
          if (e.httpStatus) throw e;
          continue; // a dropped poll — the job keeps running server-side
        }
        if (st.status === 'error') throw httpErr(500, st.error || "Couldn't read the image.");
        if (st.status === 'done') docs = st.documents || [];
      }
    } catch (e) {
      busy();
      return toast(e.httpStatus ? e.message : "Couldn't reach the server.");
    }
    busy();
    if (!docs.length) return toast(mode === 'text' ? 'No text found in the image.' : 'Nothing found to extract.');
    try {
      await appendToNote(note.id, docs.map(ocrBlock).join('\n\n'));
    } catch (e) {
      return toast(e.message || "Couldn't save the text.");
    }
    const names = { text: 'text', receipt: 'receipt', invoice: 'invoice' };
    const kinds = [...new Set(docs.map((d) => d.kind))];
    toast(
      docs.length === 1
        ? `Added the ${names[docs[0].kind]} to the note.`
        : `Added ${docs.length} ${kinds.length === 1 ? names[kinds[0]] + ' blocks' : 'blocks'} to the note.`
    );
  }

  imageOverlayClose.addEventListener('click', closeImageLightbox);
  imageOverlay.addEventListener('click', (e) => {
    if (e.target === imageOverlay) closeImageLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !imageOverlay.classList.contains('hidden')) closeImageLightbox();
  });

  mapBtn.addEventListener('click', () => openMap());
  mapOverlayClose.addEventListener('click', closeMap);
  mapOverlay.addEventListener('click', (e) => {
    if (e.target === mapOverlay) closeMap();
  });
  mapModesEl.addEventListener('click', async (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn === mapTrailBtn) {
      trailVisible = !trailVisible;
      localStorage.setItem('nico-map-trail-visible', trailVisible ? '1' : '0');
      mapTrailBtn.classList.toggle('active', trailVisible);
      if (trailVisible) trailPoints = null; // force a fresh fetch on re-enable
      await drawMapTrail();
      return;
    }
    if (btn === mapNotesBtn) {
      notesVisible = !notesVisible;
      localStorage.setItem('nico-map-notes-visible', notesVisible ? '1' : '0');
      mapNotesBtn.classList.toggle('active', notesVisible);
      await drawMapMarkers();
      return;
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mapOverlay.classList.contains('hidden')) closeMap();
  });

  // ---------------------------------------------------------------------------
  // Graph view: a 2D visual map of the link graph, separate from the geo map
  // above and from the 3x3 grid's "one note + ranked neighbours" navigation —
  // a global overview/orientation tool, not a navigation replacement. Purely
  // client-side: it walks the (online or offline-mirrored) link graph and the
  // already-cached note-heat stat, so it works offline the same as the grid.
  //
  // Browsing here — recentring on a tapped node — never calls api.logNav, so
  // it doesn't skew the grid's nav_events-based neighbour ranking elsewhere;
  // only actually opening a note (tapping the already-centred node a second
  // time) does, the same as any other way of opening one (search, a neighbor
  // card, …).
  //
  // Two layouts, kept both rather than picking one up front (radial = rings
  // by hop-distance from the centred note, deterministic, no settling force =
  // an organic spring layout, needs to settle but groups clusters visually).
  // ---------------------------------------------------------------------------

  let graphState = null; // { centerId, nodes, edges, pos, camera:{x,y,scale} }
  // The app scope (null = personal, else a share id) active when the graph
  // overlay was opened — see closeGraph's doc comment on why it's restored
  // there by default.
  let graphOriginalShareId = null;
  let graphLayoutMode = localStorage.getItem('nico-graph-layout') || 'radial';
  let graphLevel = parseInt(localStorage.getItem('nico-graph-level'), 10) || 20;
  // What the user last set on the slider. graphLevel is this clamped to the
  // current scope's bounds (syncGraphLevelBounds) — kept apart so a visit to
  // a small space doesn't permanently shrink the remembered setting.
  let graphLevelPref = graphLevel;
  let graphShowDone = localStorage.getItem('nico-graph-show-done') === '1'; // default off
  // 'heat' = the existing usage/proximity blend (weight grows with level);
  // 'link' = ranked purely by link-hop distance from the centred note,
  // ignoring usage entirely, regardless of the level slider.
  let graphScoreMode = localStorage.getItem('nico-graph-score-mode') || 'heat';
  // 🔗 Spaces: graph every scope at once — personal notes plus every space
  // you're in, joined where a personal note references a space note —
  // instead of only the scope the centred note lives in. graphSpacesData is
  // the merged snapshot ({notes, adj, scopeOf, refKeys, noAccessRefs}, see
  // loadGraphSpaces), loaded once per open/toggle and null while the mode
  // is off.
  let graphShowSpaces = localStorage.getItem('nico-graph-show-spaces') === '1'; // default off
  let graphSpacesData = null;
  const graphPointers = new Map(); // pointerId -> last-seen {x,y} in client coords
  let graphPanStart = null; // {x,y, camX, camY} while exactly one pointer is down
  let graphPinchStartDist = null;
  let graphPinchStartScale = 1;
  let graphPinchMid = null; // {x,y,camX,camY} anchor for two-pointer pinch/pan
  let graphTapCandidate = null; // {x,y} — cleared once movement exceeds the tap slop
  let graphPendingTap = null; // a finished tap, waiting for its click event (graphClick)
  let graphLevelDebounce = null;
  let graphBuildSeq = 0; // bumped per rebuildGraph and on close — see rebuildGraph
  let graphWantCenter = null;
  const GRAPH_TAP_SLOP = 8; // px of movement still counted as a tap, not a drag

  // Animated transitions between rebuilds (recentring, level change, layout
  // switch): graphVisual is what actually gets drawn — positions/opacity
  // eased from graphAnimFrom toward graphAnimTo over GRAPH_TRANSITION_MS.
  // graphState.nodes/edges stay the logical *target* (used for hit-testing —
  // an exiting node fading out is no longer tappable); graphAnimNodesById
  // additionally carries exiting nodes purely so drawGraph can fade them out
  // in place before dropping them.
  const GRAPH_TRANSITION_MS = 380;
  let graphVisual = new Map(); // id -> {x,y,opacity}
  let graphAnimNodesById = new Map(); // id -> node (current + exiting)
  let graphAnimEdges = [];
  let graphAnimFrom = new Map();
  let graphAnimTo = new Map();
  let graphAnimHandle = null;
  let graphAnimStartTime = 0;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function graphActiveNotes() {
    return (graphSpacesData ? graphSpacesData.notes : allNotesCache).filter((n) => n.status !== 'deleted');
  }

  // Which scope a graphed note lives in (null = personal). Without 🔗 Spaces
  // every node is in the scope being graphed.
  function graphScopeOf(id) {
    if (graphSpacesData) return graphSpacesData.scopeOf.get(id) ?? null;
    return currentSpace ? currentSpace.id : null;
  }

  function graphEdgeKey(a, b) {
    return a < b ? `${a}:${b}` : `${b}:${a}`;
  }

  // The merged, every-scope snapshot behind 🔗 Spaces. Personal notes/links
  // come from the usual mirror-backed sources, each space's from its own
  // online-only routes (so offline this degrades to the personal graph
  // alone), and each of this user's personal_refs becomes a real edge
  // between its two notes — that's what joins the scopes into one graph.
  // A ref into a space you've lost access to has no far note to draw, so
  // it's kept aside for computeGraphData's 🚫 pseudo-node instead.
  async function loadGraphSpaces() {
    const inSpace = currentSpace ? currentSpace.id : null;
    const personal =
      inSpace == null
        ? allNotesCache
        : await fetch('/api/notes')
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error('notes'))))
            .catch(() => cache.cachedList());
    const notes = [...personal];
    const scopeOf = new Map(personal.map((n) => [n.id, null]));
    const adj = new Map();
    const add = (a, b) => {
      if (!adj.has(a)) adj.set(a, new Set());
      adj.get(a).add(b);
    };
    const addLinks = (links) => {
      for (const l of links) {
        if (l._deleted) continue;
        add(l.a, l.b);
        add(l.b, l.a);
      }
    };
    addLinks(await cache.cachedLinks());

    const shares = await api.getMyShares();
    await Promise.all(
      shares.map(async (s) => {
        const [rows, links] = await Promise.all([
          s.id === inSpace ? allNotesCache : api.getShareNotes(s.id),
          api.getShareLinks(s.id),
        ]);
        for (const n of rows) {
          notes.push(n);
          scopeOf.set(n.id, s.id);
        }
        addLinks(links);
      })
    );

    const refs = await fetch('/api/shares/refs')
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => []);
    const refKeys = new Set();
    const noAccessRefs = [];
    for (const ref of refs) {
      if (ref.noAccess) {
        noAccessRefs.push(ref);
        continue;
      }
      if (!scopeOf.has(ref.personal_note_id) || !scopeOf.has(ref.shared_note_id)) continue;
      add(ref.personal_note_id, ref.shared_note_id);
      add(ref.shared_note_id, ref.personal_note_id);
      refKeys.add(graphEdgeKey(ref.personal_note_id, ref.shared_note_id));
    }
    graphSpacesData = { notes, adj, scopeOf, refKeys, noAccessRefs };
  }

  // Notes actually eligible to be shown — excludes done ones while the Done
  // toggle is off, so the slider's ceiling (and the weight blend below,
  // which divides by it) reflect what's really selectable, not the whole
  // graph including notes the toggle is hiding.
  function graphVisibleNotes() {
    return graphActiveNotes().filter((n) => graphShowDone || n.status !== 'done');
  }

  // The node-count slider's ceiling — generous enough to show the whole
  // visible graph for the vast majority of accounts without ever laying out
  // an unbounded set.
  function graphMaxLevel() {
    return Math.max(6, Math.min(graphVisibleNotes().length, 150));
  }

  // Undirected adjacency over the (online or offline-mirrored) link graph —
  // same source cache.localNeighbors draws on for one note, walked globally.
  // In a shared space, cache.cachedLinks() is the wrong source entirely: it's
  // the *personal* link mirror (see its own doc comment), never populated
  // with a space's links, so graph view would find no edges out of the
  // center note and every other space note would sit undiscovered even
  // though graphActiveNotes() already has them. Space links have no offline
  // mirror (same "online-only" rule as getShareNotes), so this is a live
  // fetch each time the overlay opens or rebuilds.
  async function buildGraphAdjacency() {
    const links = currentSpace ? await api.getShareLinks(currentSpace.id) : await cache.cachedLinks();
    const adj = new Map();
    const add = (a, b) => {
      if (!adj.has(a)) adj.set(a, new Set());
      adj.get(a).add(b);
    };
    for (const l of links) {
      if (l._deleted) continue;
      add(l.a, l.b);
      add(l.b, l.a);
    }
    return adj;
  }

  // BFS out from `centerId` for hop-distance, then keep the `level` best-
  // scoring notes. In 'heat' mode, score blends usage (note-heat) and
  // closeness, and the blend shifts toward closeness as `level` grows: at a
  // small level you see what you actually use near here; at a large one,
  // even unused-but-close notes eventually outrank a heavily-used note
  // several hops away. In 'link' mode usage is ignored outright — the
  // weight is pinned to 1 (pure closeness) regardless of `level`, so it's
  // always just the closest notes by link hops.
  async function computeGraphData(centerId, level, showDone, scoreMode) {
    const notesById = new Map(graphActiveNotes().map((n) => [n.id, n]));
    if (!notesById.has(centerId)) return { nodes: [], edges: [] };
    const spaces = graphSpacesData;
    const adj = spaces ? spaces.adj : await buildGraphAdjacency();
    const heat = (await api.getNoteHeat()) || {};

    // BFS distance walks through every active note (including done ones) so
    // hiding done notes below only drops them from what's *shown*, never
    // disconnects the graph structurally — a done note doesn't have to be
    // displayed to still count as a hop on the way to something past it.
    const dist = new Map([[centerId, 0]]);
    const queue = [centerId];
    while (queue.length) {
      const cur = queue.shift();
      for (const nb of adj.get(cur) || []) {
        if (dist.has(nb) || !notesById.has(nb)) continue;
        dist.set(nb, dist.get(cur) + 1);
        queue.push(nb);
      }
    }

    const weight = scoreMode === 'link' ? 1 : Math.min(1, level / graphMaxLevel());
    const scored = [];
    for (const [id, d] of dist) {
      if (id === centerId) continue;
      const note = notesById.get(id);
      if (!showDone && note.status === 'done') continue; // the centre itself is exempt — see below
      const h = heat[id] || 0;
      const proximity = 1 / (1 + d);
      scored.push({ id, note, distance: d, heat: h, score: (1 - weight) * h + weight * proximity });
    }
    scored.sort((a, b) => b.score - a.score);

    const chosen = [
      { id: centerId, note: notesById.get(centerId), distance: 0, heat: heat[centerId] || 0, score: 1 },
      ...scored.slice(0, Math.max(0, level - 1)),
    ];

    const chosenIds = new Set(chosen.map((c) => c.id));
    const edges = [];
    const seen = new Set();
    for (const c of chosen) {
      for (const nb of adj.get(c.id) || []) {
        if (!chosenIds.has(nb)) continue;
        const key = graphEdgeKey(c.id, nb);
        if (seen.has(key)) continue;
        seen.add(key);
        // Third slot = "this is a reference, not a link" (🔗 Spaces only) —
        // drawGraph dashes it.
        edges.push([c.id, nb, Boolean(spaces && spaces.refKeys.has(key))]);
      }
    }

    // Cross-scope references (server/shares.js's personal_refs) are never a
    // `links` row, so buildGraphAdjacency's adjacency above has no edges for
    // them at all — without this, a note with one just silently showed no
    // trace of it here even though the 3x3 grid marks it with a 🔗
    // pseudo-neighbor card (loadNeighbors). Every ref belonging to a chosen
    // note is included as its own one-hop pseudo-node off that note,
    // unconditionally — same "never crowded out by ranking" rule
    // loadNeighbors applies, and cheap since a real account has few of
    // these. The far end lives in a different scope than the one being
    // graphed (out of a personal note into a space, or vice versa), so
    // unlike a real neighbor it can't be looked up in notesById — id'd as
    // `ref:<refId>` (never collides with a real numeric note id) and
    // carries its own display title (or the noAccess placeholder) straight
    // from the server, same shape loadNeighbors builds for the grid.
    // `targetShareId` is which scope the far end actually lives in (null =
    // personal) — handleGraphTap's recenterGraph needs it to follow the
    // reference: a ref's own share_id is the far scope when it's being
    // viewed from personal, but personal (null) when it's being viewed
    // from inside that same space.
    // With 🔗 Spaces on, the far end *is* in notesById and the ref is an
    // ordinary edge already (loadGraphSpaces) — only the no-access ones are
    // left to show this way, always seen from their personal end.
    const fromSpace = spaces ? null : currentSpace;
    const refs = spaces ? spaces.noAccessRefs : await api.getAllRefs();
    for (const ref of refs) {
      const localId = fromSpace ? ref.shared_note_id : ref.personal_note_id;
      const targetId = fromSpace ? ref.personal_note_id : ref.shared_note_id;
      if (!chosenIds.has(localId)) continue;
      const localNode = chosen.find((c) => c.id === localId);
      const pseudoId = `ref:${ref.id}`;
      chosen.push({
        id: pseudoId,
        note: { title: ref.noAccess ? `No access to "${ref.shareTitle}"` : ref.title, status: ref.status },
        distance: localNode.distance + 1,
        heat: 0,
        score: 0,
        isRef: true,
        noAccess: Boolean(ref.noAccess),
        targetId,
        targetShareId: fromSpace ? null : ref.share_id,
      });
      edges.push([localId, pseudoId]);
    }

    return { nodes: chosen, edges };
  }

  // Shared with layoutForce's ring-radius normalization below, so both
  // layouts agree on how far out a given hop-distance should sit.
  const GRAPH_RING_GAP = 110;

  function graphNodesByDistance(nodes) {
    const byDistance = new Map();
    for (const node of nodes) {
      if (node.distance === 0) continue;
      if (!byDistance.has(node.distance)) byDistance.set(node.distance, []);
      byDistance.get(node.distance).push(node);
    }
    return byDistance;
  }

  // Deterministic: concentric rings by hop-distance, evenly spread by angle
  // within a ring (highest-scoring first). No settling, no jitter.
  function layoutRadial(nodes) {
    const pos = new Map();
    const byDistance = graphNodesByDistance(nodes);
    for (const node of nodes) {
      if (node.distance === 0) pos.set(node.id, { x: 0, y: 0 });
    }
    for (const distance of [...byDistance.keys()].sort((a, b) => a - b)) {
      const list = byDistance.get(distance).sort((a, b) => b.score - a.score);
      const r = distance * GRAPH_RING_GAP;
      list.forEach((node, i) => {
        const angle = (i / list.length) * Math.PI * 2;
        pos.set(node.id, { x: Math.cos(angle) * r, y: Math.sin(angle) * r });
      });
    }
    return pos;
  }

  // Organic: force-directed (all-pairs repulsion + spring edges), baked once
  // per rebuild rather than animated — cheap enough at the node counts the
  // level slider allows (≤150) to just settle synchronously.
  function layoutForce(nodes, edges) {
    const pos = new Map();
    const n = nodes.length;
    nodes.forEach((node, i) => {
      if (node.distance === 0) {
        pos.set(node.id, { x: 0, y: 0 });
        return;
      }
      const angle = (i / n) * Math.PI * 2;
      const r = 50 + node.distance * 55;
      pos.set(node.id, { x: Math.cos(angle) * r, y: Math.sin(angle) * r });
    });
    const idealLen = 90;
    const repulsion = 6000;
    const ITER = 220;
    for (let iter = 0; iter < ITER; iter++) {
      const disp = new Map(nodes.map((node) => [node.id, { x: 0, y: 0 }]));
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = pos.get(nodes[i].id);
          const b = pos.get(nodes[j].id);
          const dx = a.x - b.x || (Math.random() - 0.5) * 0.1;
          const dy = a.y - b.y || (Math.random() - 0.5) * 0.1;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq);
          const force = repulsion / distSq;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          disp.get(nodes[i].id).x += fx;
          disp.get(nodes[i].id).y += fy;
          disp.get(nodes[j].id).x -= fx;
          disp.get(nodes[j].id).y -= fy;
        }
      }
      for (const [a, b] of edges) {
        const pa = pos.get(a);
        const pb = pos.get(b);
        if (!pa || !pb) continue;
        const dx = pb.x - pa.x || 0.1;
        const dy = pb.y - pa.y || 0.1;
        const dist = Math.hypot(dx, dy);
        const force = (dist - idealLen) * 0.02;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        disp.get(a).x += fx;
        disp.get(a).y += fy;
        disp.get(b).x -= fx;
        disp.get(b).y -= fy;
      }
      const cooling = Math.max(0.02, 1 - iter / ITER);
      for (const node of nodes) {
        if (node.distance === 0) continue; // keep the centred note pinned
        const p = pos.get(node.id);
        const d = disp.get(node.id);
        p.x += d.x * cooling * 0.06;
        p.y += d.y * cooling * 0.06;
      }
    }
    // The settled spring layout's ring radii don't reliably match radial's
    // fixed spacing (repulsion/idealLen settle wherever they settle, and a
    // flat fudge factor drifts as the node count/mix changes) — normalize
    // each hop-distance ring's *average* radius to radial's GRAPH_RING_GAP
    // exactly, scaling that ring alone so relative spread within it (and its
    // organic layout) is unchanged, only the overall size matches.
    for (const [distance, list] of graphNodesByDistance(nodes)) {
      let sum = 0;
      for (const node of list) sum += Math.hypot(pos.get(node.id).x, pos.get(node.id).y);
      const avgRadius = sum / list.length || 1;
      const scale = (distance * GRAPH_RING_GAP) / avgRadius;
      for (const node of list) {
        const p = pos.get(node.id);
        p.x *= scale;
        p.y *= scale;
      }
    }
    return pos;
  }

  function layoutFor(nodes, edges) {
    return graphLayoutMode === 'force' ? layoutForce(nodes, edges) : layoutRadial(nodes);
  }

  // Animate from whatever's currently on screen (graphVisual) toward a new
  // node/edge set + layout: nodes present in both fade nowhere and just ease
  // to their new position; nodes only in the new set fade in in place; nodes
  // only in the old set fade out in place, then get dropped once opacity
  // reaches 0. Reused for a full rebuild (recentre/level change) and for a
  // pure layout-mode switch (same nodes, new positions).
  function transitionGraphTo(newState, newPos) {
    const newIds = new Set(newState.nodes.map((n) => n.id));
    const nodesById = new Map(newState.nodes.map((n) => [n.id, n]));
    const from = new Map();
    const to = new Map();

    for (const node of newState.nodes) {
      const target = newPos.get(node.id) || { x: 0, y: 0 };
      const old = graphVisual.get(node.id);
      from.set(node.id, old ? { x: old.x, y: old.y, opacity: old.opacity } : { x: target.x, y: target.y, opacity: 0 });
      to.set(node.id, { x: target.x, y: target.y, opacity: 1 });
    }
    // Exiting nodes: keep drawing them at their last position while fading out.
    for (const [id, vis] of graphVisual) {
      if (newIds.has(id)) continue;
      const oldNode = graphAnimNodesById.get(id);
      if (!oldNode) continue;
      nodesById.set(id, oldNode);
      from.set(id, { x: vis.x, y: vis.y, opacity: vis.opacity });
      to.set(id, { x: vis.x, y: vis.y, opacity: 0 });
    }

    graphAnimNodesById = nodesById;
    graphAnimEdges = newState.edges;
    graphAnimFrom = from;
    graphAnimTo = to;
    graphState = newState;
    graphAnimStartTime = performance.now();
    cancelAnimationFrame(graphAnimHandle);
    graphAnimHandle = requestAnimationFrame(graphAnimStep);
  }

  function graphAnimStep(now) {
    const t = Math.min(1, (now - graphAnimStartTime) / GRAPH_TRANSITION_MS);
    const e = easeOutCubic(t);
    const visual = new Map();
    for (const [id, toV] of graphAnimTo) {
      const fromV = graphAnimFrom.get(id) || toV;
      visual.set(id, {
        x: fromV.x + (toV.x - fromV.x) * e,
        y: fromV.y + (toV.y - fromV.y) * e,
        opacity: fromV.opacity + (toV.opacity - fromV.opacity) * e,
      });
    }
    graphVisual = visual;
    drawGraph();
    if (t < 1) {
      graphAnimHandle = requestAnimationFrame(graphAnimStep);
      return;
    }
    graphAnimHandle = null;
    // Drop fully faded-out exiting nodes now that the animation has settled.
    const liveIds = new Set(graphState.nodes.map((n) => n.id));
    for (const id of [...graphVisual.keys()]) {
      if (!liveIds.has(id)) {
        graphVisual.delete(id);
        graphAnimNodesById.delete(id);
      }
    }
  }

  // Rebuilds are async (links/refs may be fetched), so two can be in flight
  // at once — a tap on A then B, or a tap while a slider/toggle rebuild is
  // still loading. Only the newest may land: an older one finishing last
  // used to put the graph back on a centre the user had already left, and
  // the next "tap the centre" then went to the wrong note. graphWantCenter
  // is the centre most recently asked for, which slider/toggle rebuilds
  // reuse (refreshGraph) instead of the possibly stale graphState.centerId.
  async function rebuildGraph(centerId) {
    if (graphOverlay.classList.contains('hidden')) return;
    const seq = ++graphBuildSeq;
    graphWantCenter = centerId;
    const { nodes, edges } = await computeGraphData(centerId, graphLevel, graphShowDone, graphScoreMode);
    if (seq !== graphBuildSeq) return; // superseded, or the overlay was closed meanwhile
    if (nodes.length === 0) {
      // Only happens if centerId itself no longer exists — the level slider
      // already shows "notes shown" for the normal case, so this is the one
      // case still worth a word.
      toast('Nothing to show.');
      graphState = null;
      return;
    }
    const camera = graphState ? graphState.camera : { x: 0, y: 0, scale: 1 };
    const newState = { centerId, nodes, edges, camera };
    resizeGraphCanvas(); // sizes the canvas before the first animated frame draws
    transitionGraphTo(newState, layoutFor(nodes, edges));
  }

  // Same centre, new settings (level slider, score mode, Done toggle).
  function refreshGraph() {
    if (graphState && graphWantCenter != null) rebuildGraph(graphWantCenter);
  }

  function graphCssVar(name, fallback) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  }

  function resizeGraphCanvas() {
    const rect = graphCanvasWrap.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    graphCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    graphCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    graphCanvas._w = rect.width;
    graphCanvas._h = rect.height;
    graphCanvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGraph();
  }

  function drawGraph() {
    if (!graphState || !graphCanvas._w) return;
    const ctx = graphCanvas.getContext('2d');
    const w = graphCanvas._w;
    const h = graphCanvas._h;
    const cam = graphState.camera;
    const border = graphCssVar('--border', '#ccc');
    const accent = graphCssVar('--accent', '#4f6df5');
    const text = graphCssVar('--text', '#222');
    const surface = graphCssVar('--surface', '#fff');

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2 + cam.x, h / 2 + cam.y);
    ctx.scale(cam.scale, cam.scale);

    const posOf = (id) => graphVisual.get(id) || { x: 0, y: 0, opacity: 1 };
    const centerScope = graphScopeOf(graphState.centerId);
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.2 / cam.scale;
    for (const [a, b, isRefEdge] of graphAnimEdges) {
      const pa = posOf(a);
      const pb = posOf(b);
      // A cross-scope reference edge is dashed — it's not a real `links`
      // row (see computeGraphData's ref pseudo-nodes), just a pointer into
      // another scope, so it reads visually different from an ordinary link.
      const nodeA = graphAnimNodesById.get(a);
      const nodeB = graphAnimNodesById.get(b);
      ctx.setLineDash(
        isRefEdge || (nodeA && nodeA.isRef) || (nodeB && nodeB.isRef) ? [4 / cam.scale, 3 / cam.scale] : []
      );
      ctx.globalAlpha = Math.min(pa.opacity, pb.opacity);
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    for (const [id, vis] of graphVisual) {
      const node = graphAnimNodesById.get(id);
      if (!node || vis.opacity <= 0) continue;
      const isCenter = id === graphState.centerId;
      const radius = isCenter ? 15 : node.isRef ? 6 : 7 + node.heat * 7;
      ctx.globalAlpha = vis.opacity * (node.note.status === 'done' ? 0.45 : 1) * (node.noAccess ? 0.6 : 1);
      ctx.beginPath();
      ctx.arc(vis.x, vis.y, radius, 0, Math.PI * 2);
      // A reference node gets a fixed, neutral colour instead of the usual
      // heat gradient — it isn't a note in this scope at all, so its own
      // heat/status would be meaningless here.
      ctx.fillStyle = isCenter ? accent : node.isRef ? (node.noAccess ? '#999999' : '#8a5fd8') : lerpHex('4f6df5', 'c9821a', node.heat);
      ctx.fill();
      if (isCenter) {
        ctx.lineWidth = 2.5 / cam.scale;
        ctx.strokeStyle = surface;
        ctx.stroke();
      } else if (graphSpacesData && !node.isRef && graphScopeOf(id) !== centerScope) {
        // 🔗 Spaces: a note in another scope than the centred one gets a
        // ring in the reference colour, so the scope boundary stays visible.
        ctx.lineWidth = 2 / cam.scale;
        ctx.strokeStyle = '#8a5fd8';
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Labels: drawn in screen space (outside the zoom transform) so text
    // stays a constant, legible size regardless of zoom level. Anchored
    // outward along each node's own direction from the centred note (which
    // sits at the origin in both layouts) rather than uniformly to the
    // right — a ring's nodes span every angle, so "always right" stacked
    // unrelated nodes into the same rows; radiating out from centre spreads
    // them around the circle instead.
    ctx.textBaseline = 'middle';
    for (const [id, vis] of graphVisual) {
      const node = graphAnimNodesById.get(id);
      if (!node || vis.opacity <= 0) continue;
      const sx = w / 2 + cam.x + vis.x * cam.scale;
      const sy = h / 2 + cam.y + vis.y * cam.scale;
      if (sx < -60 || sx > w + 60 || sy < -20 || sy > h + 20) continue; // off-screen
      const isCenter = id === graphState.centerId;
      let title = (node.note && node.note.title) || 'Untitled';
      // 🔗 flags a cross-scope reference node (🚫 when access to its space
      // is gone — its title is already the "No access to..." placeholder in
      // that case, same icon rule as the grid's neighbor cards).
      if (node.isRef) title = (node.noAccess ? '🚫 ' : '🔗 ') + title;
      if (title.length > 22) title = title.slice(0, 21) + '…';
      ctx.font = isCenter ? 'bold 12px sans-serif' : '12px sans-serif';

      const worldRadius = isCenter ? 15 : node.isRef ? 6 : 7 + node.heat * 7;
      const len = Math.hypot(vis.x, vis.y) || 1;
      const dirX = isCenter ? 1 : vis.x / len;
      const dirY = isCenter ? 0 : vis.y / len;
      const clear = worldRadius * cam.scale + 6;
      const anchorX = sx + dirX * clear;
      const anchorY = sy + dirY * clear;

      ctx.textAlign = dirX >= 0 ? 'left' : 'right';
      const tw = ctx.measureText(title).width;
      const boxX = dirX >= 0 ? anchorX - 2 : anchorX - tw - 2;
      const dim = node.note.status === 'done' ? 0.55 : 1;
      ctx.globalAlpha = vis.opacity * dim * 0.82;
      ctx.fillStyle = surface;
      ctx.fillRect(boxX, anchorY - 8, tw + 4, 16);
      ctx.globalAlpha = vis.opacity * dim;
      ctx.fillStyle = isCenter ? accent : text;
      ctx.fillText(title, anchorX, anchorY);
    }
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }

  function graphScreenToWorld(clientX, clientY) {
    const rect = graphCanvas.getBoundingClientRect();
    const cam = graphState.camera;
    return {
      x: (clientX - rect.left - graphCanvas._w / 2 - cam.x) / cam.scale,
      y: (clientY - rect.top - graphCanvas._h / 2 - cam.y) / cam.scale,
    };
  }

  function graphHitTest(clientX, clientY) {
    if (!graphState) return null;
    const world = graphScreenToWorld(clientX, clientY);
    let best = null;
    let bestDist = 24 / graphState.camera.scale;
    // Only the current logical node set is tappable — an exiting node still
    // fading out in graphVisual shouldn't intercept a tap.
    for (const node of graphState.nodes) {
      const p = graphVisual.get(node.id);
      if (!p) continue;
      const d = Math.hypot(p.x - world.x, p.y - world.y);
      if (d <= bestDist) {
        bestDist = d;
        best = node;
      }
    }
    return best;
  }

  // Recentre the graph on `centerId`, switching the app's scope first if it
  // lives somewhere other than the one currently graphed (ensureScope is a
  // no-op when it's already the right scope — the common, same-scope case).
  // This is just a peek, not a commit: closeGraph restores the original
  // scope by default if the overlay closes without the user having
  // actually opened a note (see its own doc comment).
  // With 🔗 Spaces on the graph doesn't depend on the app's scope at all, so
  // it's left alone until a note is actually opened.
  async function recenterGraph(centerId, shareId) {
    graphWantCenter = centerId;
    if (!graphSpacesData) {
      await ensureScope(shareId);
      // Closed, or another node tapped, while the scope was loading.
      if (!graphState || graphWantCenter !== centerId) return;
    }
    syncGraphLevelBounds(); // scope may just have changed — keep the slider honest about it
    await rebuildGraph(centerId);
  }

  // A tap always centres the graph on whatever it hit — including a 🔗
  // reference, which recentres across the scope boundary it points into —
  // except the already-centred node, which leaves the graph for the 3x3
  // grid centred on that note (logged as a nav event; the note itself isn't
  // opened). While a recentre is still loading or easing in, "centred" is
  // the node being centred on (graphWantCenter), not the one still drawn in
  // the middle.
  async function handleGraphTap(clientX, clientY) {
    const hit = graphHitTest(clientX, clientY);
    if (!hit) return;
    if (hit.isRef) {
      if (hit.noAccess) {
        toast(hit.note.title); // already "No access to \"<space>\""
        return;
      }
      await recenterGraph(hit.targetId, hit.targetShareId);
      return;
    }
    if (hit.id === graphWantCenter) {
      const id = hit.id;
      await closeGraph({ restoreScope: false }); // goTo below sets the real scope itself
      await goTo(id, 'graph');
    } else {
      await recenterGraph(hit.id, graphScopeOf(hit.id));
    }
  }

  function graphPointerDown(e) {
    graphPendingTap = null;
    if (!graphState) return;
    try {
      graphCanvas.setPointerCapture(e.pointerId);
    } catch {}
    graphPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (graphPointers.size === 1) {
      graphPanStart = { x: e.clientX, y: e.clientY, camX: graphState.camera.x, camY: graphState.camera.y };
      graphTapCandidate = { x: e.clientX, y: e.clientY };
    } else if (graphPointers.size === 2) {
      graphTapCandidate = null;
      const pts = [...graphPointers.values()];
      graphPinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      graphPinchStartScale = graphState.camera.scale;
      graphPinchMid = {
        x: (pts[0].x + pts[1].x) / 2,
        y: (pts[0].y + pts[1].y) / 2,
        camX: graphState.camera.x,
        camY: graphState.camera.y,
      };
    }
  }

  function graphPointerMove(e) {
    if (!graphState || !graphPointers.has(e.pointerId)) return;
    graphPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (graphPointers.size === 2 && graphPinchMid) {
      const pts = [...graphPointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      graphState.camera.scale = Math.min(4, Math.max(0.2, graphPinchStartScale * (dist / graphPinchStartDist)));
      graphState.camera.x = graphPinchMid.camX + (mid.x - graphPinchMid.x);
      graphState.camera.y = graphPinchMid.camY + (mid.y - graphPinchMid.y);
      drawGraph();
      return;
    }

    if (graphPointers.size === 1 && graphPanStart) {
      if (graphTapCandidate && Math.hypot(e.clientX - graphTapCandidate.x, e.clientY - graphTapCandidate.y) > GRAPH_TAP_SLOP) {
        graphTapCandidate = null;
      }
      graphState.camera.x = graphPanStart.camX + (e.clientX - graphPanStart.x);
      graphState.camera.y = graphPanStart.camY + (e.clientY - graphPanStart.y);
      drawGraph();
    }
  }

  // A cancelled pointer (the browser took the gesture over) ends the
  // gesture like a lift does, but is never a tap.
  function graphPointerCancel(e) {
    graphTapCandidate = null;
    graphPointerUp(e);
  }

  function graphPointerUp(e) {
    const wasTap = graphPointers.size === 1 && graphTapCandidate;
    const tap = graphTapCandidate;
    graphPointers.delete(e.pointerId);
    try {
      graphCanvas.releasePointerCapture(e.pointerId);
    } catch {}
    if (graphPointers.size < 2) {
      graphPinchStartDist = null;
      graphPinchMid = null;
    }
    if (graphPointers.size === 0) graphPanStart = null;
    // One finger of a pinch lifted: re-anchor the pan on the finger still
    // down, from where the camera is now — the old anchor predates the
    // pinch, so the next move would jump the graph back by the whole pinch.
    if (graphPointers.size === 1 && graphState) {
      const [rest] = graphPointers.values();
      graphPanStart = { x: rest.x, y: rest.y, camX: graphState.camera.x, camY: graphState.camera.y };
    }
    graphTapCandidate = null;
    graphPendingTap = wasTap ? tap : null;
  }

  // The tap is acted on at `click`, not at pointerup: tapping the centred
  // node hides the overlay, and the browser hit-tests the click that follows
  // a pointerup afresh — with the overlay already gone it landed on whatever
  // grid card lay underneath (opening or centring that note instead).
  function graphClick() {
    const tap = graphPendingTap;
    graphPendingTap = null;
    if (tap) handleGraphTap(tap.x, tap.y);
  }

  function graphWheel(e) {
    if (!graphState) return;
    e.preventDefault();
    const rect = graphCanvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const cam = graphState.camera;
    const newScale = Math.min(4, Math.max(0.2, cam.scale * (e.deltaY < 0 ? 1.1 : 0.9)));
    // Zoom around the cursor rather than the canvas centre.
    const wx = (cx - graphCanvas._w / 2 - cam.x) / cam.scale;
    const wy = (cy - graphCanvas._h / 2 - cam.y) / cam.scale;
    cam.scale = newScale;
    cam.x = cx - graphCanvas._w / 2 - wx * newScale;
    cam.y = cy - graphCanvas._h / 2 - wy * newScale;
    drawGraph();
  }

  // Keeps the slider's bounds (and the clamped current level) in sync with
  // graphMaxLevel() — needed on open, whenever the Done toggle changes
  // what's eligible to be counted, and (recenterGraph) whenever a tap
  // follows a reference across a scope boundary: graphMaxLevel() reads
  // allNotesCache, which ensureScope just repointed at the new scope's own
  // notes, so without this the slider kept showing bounds sized to
  // whichever scope was active when the graph was last opened/toggled —
  // e.g. capped at a small space's note count while actually browsing a
  // much bigger personal graph, or vice versa.
  function syncGraphLevelBounds() {
    const min = Math.min(6, graphMaxLevel());
    const max = graphMaxLevel();
    graphLevelInput.min = String(min);
    graphLevelInput.max = String(max);
    graphLevel = Math.min(max, Math.max(min, graphLevelPref));
    graphLevelInput.value = String(graphLevel);
    graphLevelLabel.textContent = String(graphLevel);
  }

  async function openGraph() {
    const startId = currentId != null ? currentId : allNotesCache[0] && allNotesCache[0].id;
    if (startId == null) {
      toast('No notes to map yet.');
      return;
    }
    graphOriginalShareId = currentSpace ? currentSpace.id : null;
    graphOverlay.classList.remove('hidden');
    graphSpacesData = null;
    if (graphShowSpaces) await loadGraphSpaces();
    syncGraphLevelBounds();
    graphLayoutToggleBtn.textContent = graphLayoutMode === 'force' ? '🌀 Force' : '🎯 Radial';
    graphLayoutToggleBtn.title = graphLayoutMode === 'force' ? 'Switch to radial layout' : 'Switch to force layout';
    graphScoreToggleBtn.textContent = graphScoreMode === 'link' ? '📏 Link' : '🔥 Heat';
    graphScoreToggleBtn.title =
      graphScoreMode === 'link' ? 'Switch to usage-based ranking' : 'Switch to link-distance-only ranking';
    graphDoneToggleBtn.classList.toggle('active', graphShowDone);
    graphSpacesToggleBtn.classList.toggle('active', graphShowSpaces);
    await rebuildGraph(startId);
  }

  // restoreScope: a tap-to-recentre (recenterGraph) can leave the app's
  // scope pointed at wherever the graph last wandered into, without the
  // user ever having actually opened a note there — it's just a peek, not
  // a commit. Closing any other way (✕, Escape, outside-tap) should leave
  // the app exactly where it was, so this restores the scope active when
  // the graph was opened. handleGraphTap's "go to the centred note" branch
  // passes false, since goTo (called right after) is about to set the
  // correct scope for real.
  async function closeGraph({ restoreScope = true } = {}) {
    graphOverlay.classList.add('hidden');
    graphBuildSeq++; // drop any rebuild still loading
    graphWantCenter = null;
    cancelAnimationFrame(graphAnimHandle);
    graphAnimHandle = null;
    graphState = null;
    graphSpacesData = null;
    graphVisual = new Map();
    graphAnimNodesById = new Map();
    graphAnimEdges = [];
    graphPointers.clear();
    graphPanStart = null;
    graphPinchStartDist = null;
    graphPinchMid = null;
    if (restoreScope && graphOriginalShareId !== (currentSpace ? currentSpace.id : null)) {
      await ensureScope(graphOriginalShareId);
    }
  }

  graphBtn.addEventListener('click', openGraph);
  graphOverlayClose.addEventListener('click', closeGraph);
  graphOverlay.addEventListener('click', (e) => {
    if (e.target === graphOverlay) closeGraph();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !graphOverlay.classList.contains('hidden')) closeGraph();
  });
  window.addEventListener('resize', () => {
    if (!graphOverlay.classList.contains('hidden')) resizeGraphCanvas();
  });

  graphCanvas.addEventListener('pointerdown', graphPointerDown);
  graphCanvas.addEventListener('pointermove', graphPointerMove);
  graphCanvas.addEventListener('pointerup', graphPointerUp);
  graphCanvas.addEventListener('pointercancel', graphPointerCancel);
  graphCanvas.addEventListener('click', graphClick);
  graphCanvas.addEventListener('wheel', graphWheel, { passive: false });

  graphLevelInput.addEventListener('input', () => {
    graphLevel = graphLevelPref = Number(graphLevelInput.value);
    graphLevelLabel.textContent = String(graphLevel);
    localStorage.setItem('nico-graph-level', String(graphLevel));
    clearTimeout(graphLevelDebounce);
    graphLevelDebounce = setTimeout(() => {
      refreshGraph();
    }, 150);
  });

  function setGraphLayoutMode(mode) {
    graphLayoutMode = mode;
    localStorage.setItem('nico-graph-layout', mode);
    graphLayoutToggleBtn.textContent = mode === 'force' ? '🌀 Force' : '🎯 Radial';
    graphLayoutToggleBtn.title = mode === 'force' ? 'Switch to radial layout' : 'Switch to force layout';
    // Same node/edge set, new positions — transitionGraphTo eases every node
    // from where it's currently drawn to its new spot instead of snapping.
    if (graphState) transitionGraphTo(graphState, layoutFor(graphState.nodes, graphState.edges));
  }
  graphLayoutToggleBtn.addEventListener('click', () =>
    setGraphLayoutMode(graphLayoutMode === 'force' ? 'radial' : 'force')
  );

  // Unlike layout mode, this changes *which* notes get selected (not just
  // where they're drawn), so it has to rebuild rather than just relayout.
  function setGraphScoreMode(mode) {
    graphScoreMode = mode;
    localStorage.setItem('nico-graph-score-mode', mode);
    graphScoreToggleBtn.textContent = mode === 'link' ? '📏 Link' : '🔥 Heat';
    graphScoreToggleBtn.title = mode === 'link' ? 'Switch to usage-based ranking' : 'Switch to link-distance-only ranking';
    refreshGraph();
  }
  graphScoreToggleBtn.addEventListener('click', () =>
    setGraphScoreMode(graphScoreMode === 'link' ? 'heat' : 'link')
  );

  graphDoneToggleBtn.addEventListener('click', () => {
    graphShowDone = !graphShowDone;
    localStorage.setItem('nico-graph-show-done', graphShowDone ? '1' : '0');
    graphDoneToggleBtn.classList.toggle('active', graphShowDone);
    syncGraphLevelBounds();
    refreshGraph();
  });

  // Changes the whole note/link set being graphed. Turning it off while
  // centred on a note in another scope first moves the app's scope there
  // (same peek recenterGraph does; closeGraph restores it), since the
  // single-scope graph is drawn from allNotesCache.
  graphSpacesToggleBtn.addEventListener('click', async () => {
    graphShowSpaces = !graphShowSpaces;
    localStorage.setItem('nico-graph-show-spaces', graphShowSpaces ? '1' : '0');
    graphSpacesToggleBtn.classList.toggle('active', graphShowSpaces);
    const centerId = graphState ? graphWantCenter : null;
    if (graphShowSpaces) {
      await loadGraphSpaces();
    } else {
      const scope = centerId != null ? graphScopeOf(centerId) : null;
      graphSpacesData = null;
      if (centerId != null) await ensureScope(scope);
    }
    syncGraphLevelBounds();
    if (centerId != null) rebuildGraph(centerId);
  });

  insightsBtn.addEventListener('click', openInsights);
  insightsClose.addEventListener('click', () => insightsOverlay.classList.add('hidden'));
  insightsOverlay.addEventListener('click', (e) => {
    if (e.target === insightsOverlay) insightsOverlay.classList.add('hidden');
  });

  // --- History / undo ---------------------------------------------------------
  const HISTORY_ICON = {
    link: '🔗',
    unlink: '✂️',
    rehome: '↔️',
    create: '✨',
    update: '✏️',
    status: '✅',
    share: '📂',
    unshare: '📤',
    ref: '🔗',
    unref: '✂️',
    reminder: '⏰',
    restore: '🗄️',
    pin: '📌',
    unpin: '📌',
  };

  function closeHistory() {
    historyOverlay.classList.add('hidden');
  }

  // Full app-state resync after an undo — the reversed op may have added/removed
  // a link, flipped a status, or soft-deleted the centered note, so rebuild from
  // the tab list (which drops tabs whose note is now deleted) and, if the
  // fullscreen editor is open, refresh or dismiss it.
  // `res` = the undo/redo response: `reload` (a backup restore was swapped
  // — everything changed), `unshared`/`reshared` (a note left/rejoined a
  // space), `reminders` (reminder list changed).
  async function refreshAfterUndo(res = {}) {
    if (res.reload) {
      location.reload();
      return;
    }
    if (res.unshared && currentSpace && currentSpace.id === res.shareId) await switchSpace(null);
    if (res.reminders) await checkAlarms({ popup: false });
    const editingId = noteOverlay.classList.contains('hidden') ? null : currentId;
    allNotesCache = await api.listNotes();
    const tabsList = await api.listTabs();
    await refreshFromTabs(tabsList);
    if (editingId != null) {
      const n = currentId === editingId ? await api.getNote(currentId) : null;
      if (n && n.status !== 'deleted') {
        currentNote = n;
        renderNoteFullscreen();
      } else {
        closeNoteFullscreen();
      }
    }
  }

  async function openHistory() {
    historyBody.innerHTML = 'Loading…';
    historyOverlay.classList.remove('hidden');
    const rows = await api.getHistory();
    historyBody.innerHTML = '';

    if (!rows.length) {
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = 'Nothing to undo yet.';
      historyBody.appendChild(p);
      return;
    }

    rows.forEach((row) => {
      const item = document.createElement('div');
      item.className =
        'history-item' + (row.undone_at ? ' undone' : '') + (row.stale ? ' stale' : '');

      const icon = document.createElement('div');
      icon.className = 'history-icon';
      icon.textContent = HISTORY_ICON[row.action] || '•';

      const info = document.createElement('div');
      info.className = 'history-info';
      const summary = document.createElement('div');
      summary.className = 'history-summary';
      summary.textContent = row.summary;
      const undone = Boolean(row.undone_at);

      const when = document.createElement('div');
      when.className = 'history-when';
      when.textContent = new Date(row.created_at).toLocaleString();
      if (undone) when.textContent += row.stale ? ' · undone · can’t redo' : ' · undone';
      else if (row.stale) when.textContent += ' · already reverted elsewhere';
      info.appendChild(summary);
      info.appendChild(when);

      const btn = document.createElement('button');
      btn.className = 'history-undo';
      btn.textContent = undone ? '↻' : '↩';
      btn.title = undone ? 'Redo this' : 'Undo this';
      btn.addEventListener('click', async () => {
        btn.disabled = true;
        const res = undone ? await api.redoHistory(row.id) : await api.undoHistory(row.id);
        if (!res.ok) {
          when.textContent = res.error || (undone ? 'Could not redo' : 'Could not undo');
          when.classList.add('history-error');
          return;
        }
        await refreshAfterUndo(res);
        await openHistory();
      });

      item.appendChild(icon);
      item.appendChild(info);
      item.appendChild(btn);
      historyBody.appendChild(item);
    });
  }

  historyBtn.addEventListener('click', openHistory);
  historyClose.addEventListener('click', closeHistory);
  historyOverlay.addEventListener('click', (e) => {
    if (e.target === historyOverlay) closeHistory();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !historyOverlay.classList.contains('hidden')) closeHistory();
  });

  // --- Login (passwordless magic link) ---
  const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  // From GET /api/session (server/auth-backend.js): 'local' = mailed link,
  // 'appsystem' = one button to the organisation's login, no email box.
  let loginAuth = { backend: 'local' };

  function showLogin() {
    loginError.textContent = '';
    loginError.style.color = 'var(--danger)';
    loginOverlay.classList.remove('hidden');
    const viaOrg = loginAuth.backend === 'appsystem';
    loginEmail.classList.toggle('hidden', viaOrg);
    loginOverlay.querySelector('.picker-hint').textContent = viaOrg
      ? 'Sign in with the account your organisation gave you.'
      : "Enter your email and we'll send you a login link. No password.";
    loginBtn.textContent = viaOrg ? loginAuth.label : 'Email me a link';
    if (!viaOrg) loginEmail.focus();
    const params = new URLSearchParams(location.search);
    if (params.get('login') === 'invalid') {
      loginError.textContent = viaOrg
        ? 'That sign-in did not work — try again.'
        : 'That login link was invalid or expired — request a new one.';
    } else if (params.get('login') === 'unavailable') {
      loginError.textContent = 'Sign-in is unavailable right now — try again in a minute.';
    }
  }

  let linkSending = false;
  async function doLogin() {
    if (loginAuth.backend === 'appsystem') {
      const back = new URLSearchParams(location.search);
      back.delete('login');
      const next = location.pathname + (back.toString() ? `?${back}` : '');
      location.href = `/api/auth/appsystem/start?next=${encodeURIComponent(next)}`;
      return;
    }
    if (linkSending) return;
    const email = loginEmail.value.trim();
    if (!EMAIL_RE.test(email)) {
      loginError.style.color = 'var(--danger)';
      loginError.textContent = 'Enter a valid email address.';
      return;
    }
    linkSending = true;
    loginBtn.disabled = true;
    loginError.textContent = '';
    try {
      await api.requestLoginLink(email);
    } catch {
      /* uniform outcome regardless */
    }
    linkSending = false;
    loginBtn.disabled = false;
    toast(`Login link sent to ${email} — check your inbox.`, { duration: 6000 });
  }

  loginBtn.addEventListener('click', doLogin);
  loginEmail.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') doLogin();
  });

  function renderAccountWidgetUrl() {
    accountWidgetUrl.value = widgetToken
      ? `${location.origin}/api/widget?token=${widgetToken}`
      : '(unavailable — reload the page)';
    renderCalendarFeed();
  }

  const calendarFeedInput = document.getElementById('calendar-feed-url');
  const calendarFeedStatus = document.getElementById('calendar-feed-status');
  const calendarGoogleBtn = document.getElementById('calendar-google-btn');

  function renderCalendarFeed() {
    const url = calendarFeedUrl();
    calendarFeedInput.value = url || '(unavailable — reload the page)';
    // Google adds a subscription from a webcal:// cid (its Android app can't
    // add one by URL at all, so this opens the web page either way).
    calendarGoogleBtn.href = url
      ? `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(url.replace(/^https?:/, 'webcal:'))}`
      : '#';
    calendarFeedStatus.textContent = calendarFetchedAt
      ? `Last fetched by a calendar ${new Date(calendarFetchedAt).toLocaleString()}${
          calendarFeedLive() ? ' — subscribed.' : ' — not recently; is the subscription still there?'
        }`
      : 'Not subscribed yet — no calendar has fetched it.';
  }

  document.getElementById('calendar-copy-btn').addEventListener('click', async () => {
    if (!calendarToken) return;
    try {
      await navigator.clipboard.writeText(calendarFeedInput.value);
      toast('Calendar URL copied');
    } catch {
      calendarFeedInput.focus();
      calendarFeedInput.select();
      toast('Copy the selected URL');
    }
  });

  document.getElementById('calendar-reset-btn').addEventListener('click', async () => {
    if (
      !(await confirmDialog(
        'Reset the calendar URL? Calendars subscribed to the current one stop updating and must be re-added.',
        { confirmLabel: 'Reset', danger: true }
      ))
    )
      return;
    const res = await api.rotateCalendarToken();
    calendarToken = res.calendarToken || calendarToken;
    calendarFetchedAt = null;
    renderCalendarFeed();
    toast('New calendar URL generated');
  });

  // --- Email to note (Integrate) --------------------------------------------
  // The mail-in address plus this account's extra sender addresses
  // (server/mail-aliases.js). Online-only, like the rest of Settings' server
  // lists; an alias only counts once its emailed link has been clicked.
  const mailinAddress = document.getElementById('mailin-address');
  const mailinAliasList = document.getElementById('mailin-alias-list');
  const mailinAliasInput = document.getElementById('mailin-alias-input');
  const mailinAliasAddBtn = document.getElementById('mailin-alias-add-btn');
  const mailinStatus = document.getElementById('mailin-status');

  async function mailinJson(res) {
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
    return body;
  }

  async function renderMailIn() {
    document.getElementById('mailin-account-email').textContent = currentUser ? currentUser.email : '';
    mailinStatus.textContent = '';
    mailinAliasList.textContent = 'Loading…';
    let data;
    try {
      data = await mailinJson(await fetch('/api/mail-in/aliases'));
    } catch {
      mailinAddress.value = '';
      mailinAliasList.textContent = 'Unavailable offline.';
      return;
    }
    mailinAddress.value = data.ingestAddress || '(not set up on this server)';
    if (!data.enabled) mailinStatus.textContent = 'Mail-in is switched off on this server right now.';
    mailinAliasList.innerHTML = '';
    if (!data.aliases.length) mailinAliasList.textContent = 'None yet.';
    for (const a of data.aliases) {
      const row = document.createElement('div');
      row.className = 'session-row multi-action';
      const meta = document.createElement('div');
      meta.className = 'session-meta';
      const name = document.createElement('span');
      name.className = 'session-name';
      name.textContent = a.address;
      const sub = document.createElement('span');
      sub.className = 'session-sub';
      sub.textContent = a.verifiedAt
        ? `✓ confirmed ${relTime(a.verifiedAt)}`
        : a.expired
          ? 'Link expired — resend it'
          : 'Waiting for you to click the link sent to it';
      meta.append(name, sub);
      const actions = document.createElement('div');
      actions.className = 'session-actions';
      if (!a.verifiedAt) {
        const resend = document.createElement('button');
        resend.className = 'secondary';
        resend.textContent = 'Resend link';
        resend.addEventListener('click', () => addMailAlias(a.address, resend));
        actions.append(resend);
      }
      const del = document.createElement('button');
      del.className = 'secondary';
      del.textContent = 'Remove';
      del.addEventListener('click', async () => {
        del.disabled = true;
        await fetch(`/api/mail-in/aliases/${encodeURIComponent(a.address)}`, { method: 'DELETE' }).catch(() => {});
        renderMailIn();
      });
      actions.append(del);
      row.append(meta, actions);
      mailinAliasList.append(row);
    }
  }

  async function addMailAlias(address, btn) {
    btn.disabled = true;
    try {
      await mailinJson(
        await fetch('/api/mail-in/aliases', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ address }),
        })
      );
      await renderMailIn();
      mailinStatus.textContent = `Confirmation link sent to ${address} — click it to start using that address.`;
      return true;
    } catch (err) {
      mailinStatus.textContent = navigator.onLine ? `Couldn't add it: ${err.message}` : 'You are offline.';
      return false;
    } finally {
      btn.disabled = false;
    }
  }

  async function onAddMailAlias() {
    const address = mailinAliasInput.value.trim();
    if (!address) return;
    if (await addMailAlias(address, mailinAliasAddBtn)) mailinAliasInput.value = '';
  }
  mailinAliasAddBtn.addEventListener('click', onAddMailAlias);
  mailinAliasInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') onAddMailAlias();
  });

  document.getElementById('mailin-copy-btn').addEventListener('click', async () => {
    if (!mailinAddress.value || mailinAddress.value.startsWith('(')) return;
    try {
      await navigator.clipboard.writeText(mailinAddress.value);
      toast('Address copied');
    } catch {
      mailinAddress.focus();
      mailinAddress.select();
      toast('Copy the selected address');
    }
  });

  function closeAccount() {
    accountOverlay.classList.add('hidden');
  }

  // Settings section list: clicking a nav item swaps the visible panel.
  function showSettingsSection(name) {
    settingsNav.querySelectorAll('.settings-nav-item').forEach((b) => {
      b.classList.toggle('active', b.dataset.section === name);
    });
    accountOverlay.querySelectorAll('.settings-section').forEach((s) => {
      s.classList.toggle('active', s.dataset.section === name);
    });
  }
  settingsNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.settings-nav-item');
    if (btn) showSettingsSection(btn.dataset.section);
  });

  // Header-row toggles (the "Header rows" section).
  const barToggleEls = {
    tabs: document.getElementById('bar-toggle-tabs'),
    spaces: document.getElementById('bar-toggle-spaces'),
    pins: document.getElementById('bar-toggle-pins'),
    latest: document.getElementById('bar-toggle-latest'),
    todos: document.getElementById('bar-toggle-todos'),
    alarms: document.getElementById('bar-toggle-alarms'),
    orphans: document.getElementById('bar-toggle-orphans'),
  };
  Object.entries(barToggleEls).forEach(([key, el]) => {
    el.addEventListener('change', () => setBarPref(key, el.checked));
  });
  function syncBarToggles() {
    Object.entries(barToggleEls).forEach(([key, el]) => {
      el.checked = barPrefs[key];
    });
  }

  accountBtn.addEventListener('click', () => {
    if (!currentUser) {
      showLogin();
      return;
    }
    accountEmail.textContent = `Signed in as ${currentUser.email}`;
    renderAccountWidgetUrl();
    syncBarToggles();
    showSettingsSection('account');
    loadDigestPrefs();
    renderSessions();
    renderEncryptionPanel();
    renderSharesSection();
    renderMailIn();
    renderRootNoteSection();
    renderPhoneCountry();
    renderSnapshots();
    accountOverlay.classList.remove('hidden');
  });

  // --- Phone numbers (Account section) ----------------------------------
  // The default country code a contact's phone number is read against when it
  // was typed without one. Unset = this device's locale guess, only stored once
  // the user actually picks something; existing contacts keep their own numbers.
  const phoneCountrySelect = document.getElementById('account-phone-country');
  const phoneCountryStatus = document.getElementById('phone-country-status');
  Phone.COUNTRIES.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.dial;
    opt.textContent = `${c.name} (${c.dial})`;
    phoneCountrySelect.appendChild(opt);
  });
  function renderPhoneCountry() {
    const detected = Phone.detectDial();
    phoneCountrySelect.value = contactDial();
    phoneCountryStatus.textContent = phoneCountry
      ? `New numbers without a country code become ${phoneCountry}…`
      : detected
        ? `Detected ${detected} from this device — pick one to make it stick.`
        : `Defaulting to ${Phone.DEFAULT_DIAL} until you pick one.`;
  }
  phoneCountrySelect.addEventListener('change', async () => {
    const dial = phoneCountrySelect.value;
    try {
      const res = await fetch('/api/session/phone-country', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneCountry: dial }),
      });
      if (!res.ok) throw new Error('save failed');
      phoneCountry = (await res.json()).phoneCountry || dial;
      renderPhoneCountry();
    } catch {
      toast("Couldn't save the country code.");
      renderPhoneCountry();
    }
  });

  // --- Signed-in devices (Account section) ------------------------------
  function deviceLabel(ua) {
    if (!ua) return 'Unknown device';
    const os =
      /Android/i.test(ua) ? 'Android' :
      /iPhone/i.test(ua) ? 'iPhone' :
      /iPad/i.test(ua) ? 'iPad' :
      /Macintosh|Mac OS X/i.test(ua) ? 'Mac' :
      /Windows/i.test(ua) ? 'Windows' :
      /Linux/i.test(ua) ? 'Linux' : 'Device';
    const browser =
      /Edg\//i.test(ua) ? 'Edge' :
      /OPR\/|Opera/i.test(ua) ? 'Opera' :
      /Firefox\//i.test(ua) ? 'Firefox' :
      /Chrome\//i.test(ua) ? 'Chrome' :
      /Safari\//i.test(ua) ? 'Safari' : '';
    return browser ? `${browser} on ${os}` : os;
  }

  function relTime(iso) {
    const then = new Date(iso).getTime();
    if (!then) return '';
    const s = Math.round((Date.now() - then) / 1000);
    if (s < 90) return 'just now';
    const m = Math.round(s / 60);
    if (m < 90) return `${m} min ago`;
    const h = Math.round(m / 60);
    if (h < 36) return `${h} h ago`;
    return `${Math.round(h / 24)} d ago`;
  }

  async function renderSessions() {
    sessionList.textContent = 'Loading…';
    const { sessions: rows } = await api.listSessions();
    sessionList.innerHTML = '';
    if (!rows.length) {
      sessionList.textContent = 'No other sessions.';
      sessionRevokeOthersBtn.disabled = true;
      return;
    }
    sessionRevokeOthersBtn.disabled = rows.length < 2;
    for (const s of rows) {
      const row = document.createElement('div');
      row.className = 'session-row';
      const meta = document.createElement('div');
      meta.className = 'session-meta';
      const name = document.createElement('span');
      name.className = 'session-name';
      name.textContent = deviceLabel(s.ua) + (s.current ? ' — this device' : '');
      const sub = document.createElement('span');
      sub.className = 'session-sub';
      sub.textContent = `active ${relTime(s.last_seen_at)}`;
      meta.append(name, sub);
      row.append(meta);
      if (!s.current) {
        const btn = document.createElement('button');
        btn.className = 'secondary';
        btn.textContent = 'Sign out';
        btn.addEventListener('click', async () => {
          btn.disabled = true;
          await api.revokeSession(s.sid);
          renderSessions();
        });
        row.append(btn);
      }
      sessionList.append(row);
    }
  }

  // --- Server backups (Account → Backup) -----------------------------------
  // Exact snapshots (server/snapshots.js) — create, restore (undoable: the
  // server snapshots the current state first and records a 'restore'
  // history entry, offered as a toast after the reload), delete.
  const SNAPSHOT_KIND = {
    manual: 'Backup',
    'pre-restore': 'Automatic — before a restore',
    'post-restore': 'Automatic — before an undo',
  };
  async function renderSnapshots() {
    snapshotList.textContent = 'Loading…';
    let rows = [];
    try {
      rows = await reqJson('/api/account/snapshots', 'GET');
    } catch {
      snapshotList.textContent = 'Server backups need a connection.';
      return;
    }
    snapshotList.innerHTML = '';
    if (!rows.length) {
      snapshotList.textContent = 'No server backups yet.';
      return;
    }
    for (const s of rows) {
      const row = document.createElement('div');
      row.className = 'session-row';
      const meta = document.createElement('div');
      meta.className = 'session-meta';
      const name = document.createElement('span');
      name.className = 'session-name';
      name.textContent = new Date(s.createdAt).toLocaleString();
      const sub = document.createElement('span');
      sub.className = 'session-sub';
      sub.textContent = `${SNAPSHOT_KIND[s.kind] || s.kind} · ${(s.bytes / 1e6).toFixed(1)} MB`;
      meta.append(name, sub);
      const restore = document.createElement('button');
      restore.className = 'secondary';
      restore.textContent = 'Restore';
      restore.addEventListener('click', async () => {
        let warnings = [];
        try {
          warnings = restoreWarnings({ exact: true, ...(await reqJson(`/api/account/snapshots/${encodeURIComponent(s.id)}/check`, 'GET')) });
        } catch {
          toast("Couldn't read that backup.");
          return;
        }
        const ok = await confirmDialog(
          `Restore the server backup from ${name.textContent}?\n\nEverything in this account is replaced with that backup — anything made since disappears.` +
            (warnings.length ? `\n\n⚠ ${warnings.join('\n\n⚠ ')}` : '') +
            `\n\nWhat's here now is backed up first, so you can undo this afterwards.`,
          { confirmLabel: 'Restore', danger: true }
        );
        if (!ok) return;
        restore.disabled = true;
        try {
          const res = await postJson(`/api/account/snapshots/${encodeURIComponent(s.id)}/restore`, {});
          try {
            sessionStorage.setItem('nico-restore-undo', String(res.historyId));
          } catch {}
          location.reload();
        } catch (e) {
          restore.disabled = false;
          toast(e.message || 'Restore failed.');
        }
      });
      const del = document.createElement('button');
      del.className = 'secondary';
      del.textContent = 'Delete';
      del.addEventListener('click', async () => {
        if (!(await confirmDialog(`Delete the server backup from ${name.textContent}?`, { confirmLabel: 'Delete', danger: true }))) return;
        try {
          await reqJson(`/api/account/snapshots/${encodeURIComponent(s.id)}`, 'DELETE');
        } catch {
          toast("Couldn't delete that backup.");
        }
        renderSnapshots();
      });
      row.append(meta, restore, del);
      snapshotList.append(row);
    }
  }

  snapshotCreateBtn.addEventListener('click', async () => {
    snapshotCreateBtn.disabled = true;
    try {
      await postJson('/api/account/snapshots', {});
      toast('Backup created.');
    } catch (e) {
      toast(e.httpStatus === 429 ? 'Too many backups — try again later.' : "Couldn't create a backup.");
    } finally {
      snapshotCreateBtn.disabled = false;
    }
    renderSnapshots();
  });

  // --- Home note (Account → Account section) ------------------------------
  // A switch, not buttons: the underlying fact is exactly one boolean
  // (info.marked — "set by you" vs. "our best guess"), so flipping it on
  // locks in whichever note is *currently* shown (today's guess, usually)
  // as the real, explicit home; flipping it off clears back to guessing —
  // the same two actions a note's own ➕ menu offers, just reachable
  // without leaving this screen.
  const rootNoteTitle = document.getElementById('root-note-title');
  const rootNoteStatus = document.getElementById('root-note-status');
  const rootNoteToggle = document.getElementById('root-note-toggle');
  let rootNoteInfo = null;
  async function renderRootNoteSection() {
    if (!rootNoteTitle) return;
    rootNoteTitle.textContent = 'Loading…';
    rootNoteStatus.textContent = '';
    rootNoteInfo = await api.getRootNote().catch(() => null);
    if (!rootNoteInfo || !rootNoteInfo.note) {
      rootNoteTitle.textContent = 'Home note';
      rootNoteStatus.textContent = 'No notes yet to guess a home from.';
      rootNoteToggle.disabled = true;
      return;
    }
    rootNoteTitle.textContent = `Home: "${rootNoteInfo.note.title}"`;
    rootNoteStatus.textContent = rootNoteInfo.marked ? 'Set by you' : 'Our best guess — not set by you yet';
    rootNoteToggle.disabled = false;
    rootNoteToggle.checked = rootNoteInfo.marked;
  }
  rootNoteToggle.addEventListener('change', async () => {
    if (!rootNoteInfo || !rootNoteInfo.note) return;
    await setGraphRoot(rootNoteToggle.checked ? rootNoteInfo.note.id : null);
    await renderRootNoteSection();
  });
  // Picks any note (not just today's current/guessed one) as home — opens
  // the same search modal as a note's own ➕ → "Connect to note", just in
  // 'home' mode (see openLinkModal). Closing the account overlay first: the
  // picker is its own overlay and setGraphRoot re-renders the grid, which
  // would otherwise happen underneath the settings modal.
  document.getElementById('root-note-change-btn').addEventListener('click', () => {
    closeAccount();
    openLinkModal('home');
  });

  // --- Shared spaces (Account → Shared spaces section) -------------------
  const sharesList = document.getElementById('shares-list');
  // Leaving a space, whichever way fits the caller's role — the one place that
  // asks. Owner with other members: hand over (and leave) or delete for
  // everyone. Owner alone: delete (notes back to private). Member: leave, their
  // notes stay in the space. `forDeletion` = part of deleting the account
  // (wording only). Resolves true once out of the space, false if cancelled
  // or it failed.
  async function exitSpace(s, { forDeletion = false } = {}) {
    const later = forDeletion ? ' (and are then deleted with your account)' : '';
    let action;
    let toUserId;
    if (s.role === 'owner' && s.memberCount > 1) {
      const full = await api.getShare(s.id).catch(() => null);
      const others = ((full && full.members) || []).filter((m) => m.role !== 'owner');
      if (!others.length) return toast("Couldn't load that space's members."), false;
      const choice = await spaceHandoverDialog(s.title, others, forDeletion ? ' Your own notes there would come back to you only to be deleted with your account.' : '');
      if (!choice) return false;
      ({ action, toUserId } = choice);
    } else if (s.role === 'owner') {
      const ok = await confirmDialog(`Delete "${s.title}"? Its notes move back to your private notes${later}.`, {
        confirmLabel: 'Delete space',
        danger: true,
      });
      if (!ok) return false;
      action = 'delete';
    } else {
      const ok = await confirmDialog(
        `Leave "${s.title}"? The notes you wrote in it stay there for the others, owned by the space's owner from now on.`,
        { confirmLabel: 'Leave space', danger: true }
      );
      if (!ok) return false;
      action = 'leave';
    }
    try {
      if (action === 'delete') await api.dissolveShare(s.id);
      else if (action === 'transfer') await api.transferShare(s.id, toUserId, true);
      else await api.leaveShare(s.id);
    } catch (e) {
      toast(e.message || "Couldn't do that — try again.");
      return false;
    }
    if (!forDeletion) {
      toast(
        action === 'delete'
          ? `"${s.title}" deleted — its notes are back with whoever wrote them.`
          : action === 'transfer'
            ? `"${s.title}" handed over — you've left it.`
            : `You left "${s.title}".`
      );
    }
    if (currentSpace && currentSpace.id === s.id) {
      // A dissolved space's notes are personal again, so the current one
      // stays reachable; after leaving, nothing in it is.
      if (action === 'delete') await goTo(currentId, 'tab');
      else await switchSpace(null);
    }
    renderSharesSection();
    renderSpacesbar();
    return true;
  }

  async function renderSharesSection() {
    if (!sharesList) return;
    sharesList.textContent = 'Loading…';
    const shares = await api.getMyShares();
    sharesList.innerHTML = '';
    if (!shares.length) {
      sharesList.textContent = 'No shared spaces yet — create one from a note\'s ➕ menu.';
      return;
    }
    for (const s of shares) {
      const row = document.createElement('div');
      // multi-action: up to 3 buttons (Open/Invite/Copy viewer link) is too
      // much for one line next to the title — see style.css's comment on
      // this class for why that needs its own layout, not the plain
      // single-button .session-row (e.g. "Sign out") this is shared with.
      row.className = 'session-row multi-action';
      const meta = document.createElement('div');
      meta.className = 'session-meta';
      const name = document.createElement('span');
      name.className = 'session-name';
      name.textContent = `${s.title} (${s.role}, ${s.memberCount} member${s.memberCount === 1 ? '' : 's'})`;
      meta.append(name);
      row.append(meta);

      const actions = document.createElement('div');
      actions.className = 'session-actions';
      row.append(actions);

      const openBtn = document.createElement('button');
      openBtn.className = 'secondary';
      openBtn.textContent = 'Open';
      openBtn.addEventListener('click', async () => {
        closeAccount();
        await switchSpace(s.id, { id: s.id, title: s.title, role: s.role });
      });
      actions.append(openBtn);

      if (s.role === 'owner') {
        const inviteBtn = document.createElement('button');
        inviteBtn.className = 'secondary';
        inviteBtn.textContent = 'Invite…';
        inviteBtn.addEventListener('click', async () => {
          const email = await promptDialog(`Invite someone to edit "${s.title}" — their email:`, {
            confirmLabel: 'Invite',
            placeholder: 'name@example.com',
          });
          if (!email || !email.trim()) return;
          try {
            await api.inviteShareEditor(s.id, email.trim());
            toast(`Invite sent to ${email.trim()}.`);
          } catch (e) {
            toast(e.message || "Couldn't send that invite.");
          }
        });
        actions.append(inviteBtn);

        const linkBtn = document.createElement('button');
        linkBtn.className = 'secondary';
        linkBtn.textContent = 'Copy viewer link';
        linkBtn.addEventListener('click', async () => {
          try {
            // Idempotent — re-clicking to grab another copy must never
            // rotate (and so break) a link already handed out.
            const { token } = await api.getShareViewerLink(s.id);
            const url = `${location.origin}/space-view.html?id=${s.id}&token=${token}`;
            await navigator.clipboard.writeText(url).catch(() => {});
            toast('Viewer link copied — anyone with it can view (read-only), no account needed.');
          } catch (e) {
            toast(e.message || "Couldn't create a viewer link.");
          }
        });
        actions.append(linkBtn);

        // "Remove space…" — hand over to another member, or delete for
        // everyone (exitSpace).
        const removeSpaceBtn = document.createElement('button');
        removeSpaceBtn.className = 'secondary danger';
        removeSpaceBtn.textContent = 'Remove space…';
        removeSpaceBtn.addEventListener('click', async () => {
          removeSpaceBtn.disabled = true;
          await exitSpace(s);
          removeSpaceBtn.disabled = false;
        });
        actions.append(removeSpaceBtn);
      } else {
        const leaveBtn = document.createElement('button');
        leaveBtn.className = 'secondary danger';
        leaveBtn.textContent = 'Leave';
        leaveBtn.addEventListener('click', async () => {
          leaveBtn.disabled = true;
          await exitSpace(s);
          leaveBtn.disabled = false;
        });
        actions.append(leaveBtn);
      }

      sharesList.append(row);

      // Member list, owner-only, so an invited editor can be removed — same
      // "remove a invited user" action as removeMember's DELETE route, just
      // with a UI. Fetched only for shares that actually have another
      // member (memberCount includes the owner), so opening this panel
      // doesn't fire one extra request per owned space for nothing.
      if (s.role === 'owner' && s.memberCount > 1) {
        const full = await api.getShare(s.id).catch(() => null);
        for (const m of (full && full.members) || []) {
          if (m.role === 'owner') continue;
          const mrow = document.createElement('div');
          mrow.className = 'session-row';
          mrow.style.marginLeft = '1.25rem';
          const mmeta = document.createElement('div');
          mmeta.className = 'session-meta';
          const mname = document.createElement('span');
          mname.className = 'session-name';
          mname.textContent = `${m.email} (${m.role})`;
          mmeta.append(mname);
          mrow.append(mmeta);

          const removeMemberBtn = document.createElement('button');
          removeMemberBtn.className = 'secondary danger';
          removeMemberBtn.textContent = 'Remove';
          removeMemberBtn.addEventListener('click', async () => {
            if (!(await confirmDialog(`Remove ${m.email} from "${s.title}"? The notes they wrote stay in the space, owned by you.`, { confirmLabel: 'Remove', danger: true }))) return;
            removeMemberBtn.disabled = true;
            try {
              await api.removeShareMember(s.id, m.id);
              toast(`${m.email} removed from "${s.title}".`);
              renderSharesSection();
            } catch (e) {
              toast(e.message || "Couldn't remove that member.");
              removeMemberBtn.disabled = false;
            }
          });
          mrow.append(removeMemberBtn);
          sharesList.append(mrow);
        }
      }
    }
  }

  sessionRevokeOthersBtn.addEventListener('click', async () => {
    if (!(await confirmDialog('Sign out every other device? They will need to sign in again.', { confirmLabel: 'Sign out others' }))) return;
    sessionRevokeOthersBtn.disabled = true;
    await api.revokeOtherSessions();
    toast('Signed out all other devices.');
    renderSessions();
  });

  accountCloseBtn.addEventListener('click', closeAccount);
  accountOverlay.addEventListener('click', (e) => {
    if (e.target === accountOverlay) closeAccount();
  });

  accountCopyBtn.addEventListener('click', async () => {
    if (!widgetToken) return;
    try {
      await navigator.clipboard.writeText(accountWidgetUrl.value);
      toast('Widget URL copied');
    } catch {
      accountWidgetUrl.focus();
      accountWidgetUrl.select();
      toast('Copy the selected URL');
    }
  });

  accountSwitchBtn.addEventListener('click', async () => {
    if (!(await confirmDialog('Sign out and sign in as someone else?', { confirmLabel: 'Sign out' }))) return;
    await api.logout();
    try {
      localStorage.removeItem(Themes.BOOT_KEY); // don't pre-paint this account's theme for the next sign-in
    } catch {
      /* storage blocked */
    }
    location.reload();
  });

  // Server-built downloads go through a hidden iframe: the response is
  // Content-Disposition: attachment, so the browser saves it without
  // navigating away from the app. `fields` (optional) turns it into a form
  // POST targeting that iframe.
  function serverDownload(btn, url, fields) {
    btn.disabled = true;
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.name = `dl-${Date.now()}`;
    document.body.appendChild(iframe);
    if (fields) {
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = url;
      form.target = iframe.name;
      form.style.display = 'none';
      for (const [k, v] of Object.entries(fields)) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = k;
        input.value = v;
        form.append(input);
      }
      document.body.appendChild(form);
      form.submit();
      form.remove();
    } else {
      iframe.src = url;
    }
    setTimeout(() => {
      iframe.remove();
      btn.disabled = false;
    }, 8000);
  }

  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  const exportStamp = () => new Date().toISOString().slice(0, 10);

  // Every personal note's text, decrypted on this device. Throws when any
  // can't be (a locked device) rather than export ciphertext as "text".
  async function fullDecryptedNotes() {
    if (encryptionLocked()) throw new Error('Unlock this device first (Settings → Privacy) — your notes are encrypted.');
    const r = await fetch('/api/notes/full');
    if (!r.ok) throw new Error('Could not load your notes — are you online?');
    const rows = await r.json();
    for (const row of rows) {
      const content = await decryptIncoming(row.content);
      if (content == null) throw new Error(`Could not decrypt note ${row.id}.`);
      row.content = content;
    }
    return rows;
  }

  const uploadNamesIn = (text) => [...String(text || '').matchAll(/\/uploads\/([A-Za-z0-9._-]+)/g)].map((m) => m[1]);

  backupBtn.addEventListener('click', () => {
    serverDownload(backupBtn, '/api/account/backup');
    toast('Preparing your backup…');
  });

  // The server lists attachment_path files itself, but can't see inline
  // ![](/uploads/…) embeds in encrypted text — this device adds those.
  attachmentsBtn.addEventListener('click', async () => {
    let names = [];
    if (encPrefs && encPrefs.salt) {
      try {
        names = [...new Set((await fullDecryptedNotes()).flatMap((n) => uploadNamesIn(n.content)))];
      } catch (e) {
        toast(e.message);
        return;
      }
    }
    serverDownload(attachmentsBtn, '/api/account/attachments', { names: names.join(',') });
    toast('Preparing your attachments…');
  });

  function exportSlug(s) {
    return (
      String(s || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 60) || 'note'
    );
  }

  // Quote a front-matter scalar only when it could otherwise be misread as YAML.
  function yamlScalar(v) {
    const s = String(v);
    return /^[\w .,/@()+&']*$/.test(s) && s.trim() === s ? s : JSON.stringify(s);
  }

  // The readable export, built here (not on the server) because only this
  // device can decrypt. One Markdown file per personal note, front-matter +
  // a "## Links" list of [[wikilinks]]; files are linked as
  // ../attachments/<name>, so extracting this zip and the attachments zip
  // into one folder gives a working vault — and server/importer.js reads
  // the pair back the same way.
  exportBtn.addEventListener('click', async () => {
    if (!window.fflate) return toast('Export is unavailable — reload the app and try again.');
    exportBtn.disabled = true;
    try {
      const [rows, list, links] = await Promise.all([
        fullDecryptedNotes(),
        api.listNotes(),
        fetch('/api/links').then((r) => (r.ok ? r.json() : Promise.reject(new Error('Could not load your links.')))),
      ]);
      const meta = new Map(list.map((n) => [n.id, n]));
      const titleById = new Map(list.map((n) => [n.id, n.title]));
      const neighbours = new Map();
      for (const l of links) {
        for (const [x, y] of [[l.a, l.b], [l.b, l.a]]) {
          if (!neighbours.has(x)) neighbours.set(x, []);
          neighbours.get(x).push(y);
        }
      }
      const enc = window.fflate.strToU8;
      const files = {};
      for (const row of rows) {
        const n = { ...meta.get(row.id), ...row };
        const fm = ['---', `title: ${yamlScalar(n.title || 'Untitled')}`, `id: ${n.id}`];
        if (n.created_at) fm.push(`created: ${n.created_at}`);
        if (n.updated_at) fm.push(`updated: ${n.updated_at}`);
        fm.push(`type: ${n.type || 'text'}`, `status: ${n.status || 'normal'}`);
        if (n.lat != null && n.lon != null) fm.push(`lat: ${n.lat}`, `lon: ${n.lon}`);
        fm.push('---', '');
        const parts = [fm.join('\n'), (n.content || '').replace(/\]\(\/uploads\//g, '](../attachments/')];
        if (n.attachment_path && n.attachment_path.startsWith('/uploads/')) {
          const f = n.attachment_path.slice('/uploads/'.length);
          parts.push('', n.type === 'image' ? `![${n.title || ''}](../attachments/${f})` : `[${n.type}: ${f}](../attachments/${f})`);
        } else if (n.attachment_path) {
          parts.push('', `<${n.attachment_path}>`);
        }
        const outs = (neighbours.get(n.id) || []).filter((id) => titleById.has(id));
        if (outs.length) parts.push('', '## Links', ...outs.map((id) => `- [[${titleById.get(id)}]]`));
        files[`notes/${n.id}-${exportSlug(n.title)}.md`] = enc(parts.join('\n'));
      }
      files['README.txt'] = enc(
        `Your notes export
=================

notes/        One Markdown file per note (your personal notes; shared spaces
              are not included). The YAML front-matter carries the metadata;
              a "## Links" list names the notes it connects to as [[wikilinks]].
attachments/  Not in this file — "Download attachments" gives a second zip.
              Extract both into the same folder and the links resolve.

Re-import: Settings -> Import & export -> Import, picking both zips.
For an exact restore use "Download backup" instead.

Generated ${new Date().toISOString()}
`
      );
      saveBlob(new Blob([window.fflate.zipSync(files, { level: 6 })], { type: 'application/zip' }), `notes-export-${exportStamp()}.zip`);
    } catch (e) {
      toast((e && e.message) || 'Export failed.');
    } finally {
      exportBtn.disabled = false;
    }
  });

  restoreBtn.addEventListener('click', () => restoreFile.click());
  // Warnings for a restore, from the server's analysis (server/snapshots.js's
  // analyze) — one line each.
  function restoreWarnings(a) {
    const out = [];
    const cols = Object.entries(a.missingColumns || {}).map(([t, c]) => `${t}: ${c.join(', ')}`);
    if (cols.length || (a.missingTables || []).length) {
      out.push(
        `This backup was made by an older version. What it didn't store yet comes back empty/default — ${[
          ...cols,
          ...(a.missingTables || []).map((t) => `${t} (none)`),
        ].join('; ')}.`
      );
    }
    if (a.leavingSpaces) out.push(`${a.leavingSpaces} note(s) were in shared spaces you're no longer in — they come back as private notes.`);
    if (a.remap) out.push('This backup is from another account or server: notes get new ids and the undo history in it is not restored.');
    if (a.files && a.files.unavailable) {
      out.push(
        `${a.files.unavailable} attachment file(s) are missing on this server` +
          (a.filesToken ? ' and not in the attachments file' : ' — cancel and pick the attachments .zip together with the backup') +
          ', or those notes will show the file as missing.'
      );
    }
    return out;
  }

  // .zip restore: upload once to check (the server stages the backup — and
  // the attachments zip, if picked too — and says what the restore would
  // do), confirm with those warnings, then apply.
  restoreFile.addEventListener('change', async () => {
    const picked = [...restoreFile.files].slice(0, 2);
    if (!picked.length) return;
    restoreFile.value = '';
    const file = picked.find((f) => !/attachments/i.test(f.name)) || picked[0];
    restoreBtn.disabled = true;
    restoreStatus.textContent = `Uploading ${picked.map((f) => `“${f.name}”`).join(' and ')}…`;
    try {
      const fd = new FormData();
      for (const f of picked) fd.append('files', f);
      const res = await fetch('/api/account/import/check', { method: 'POST', body: fd });
      const check = await res.json().catch(() => ({}));
      if (!res.ok) {
        restoreStatus.textContent =
          check.error || (res.status === 413 ? 'That file is larger than the server accepts.' : 'Could not read that backup.');
        return;
      }
      restoreStatus.textContent = '';
      const warnings = restoreWarnings(check);
      const when = check.createdAt ? ` (made ${new Date(check.createdAt).toLocaleString()})` : '';
      const ok = await confirmDialog(
        `Restore from “${file.name}”${when}?\n\nThis REPLACES every note, link, tab, reminder and attachment in this account with the backup — anything made since disappears.` +
          (warnings.length ? `\n\n⚠ ${warnings.join('\n\n⚠ ')}` : '') +
          `\n\nWhat's here now is backed up on the server first, so you can undo this afterwards.`,
        { confirmLabel: 'Replace everything', danger: true }
      );
      if (!ok) return;
      restoreStatus.textContent = 'Restoring…';
      const ar = await fetch('/api/account/import/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: check.token, filesToken: check.filesToken }),
      });
      const body = await ar.json().catch(() => ({}));
      if (!ar.ok) {
        restoreStatus.textContent = body.error || 'Restore failed.';
        return;
      }
      const r = body.restored || {};
      restoreStatus.textContent = `Restored ${r.notes || 0} notes, ${r.links || 0} links, ${r.reminders || 0} reminders, ${r.attachments || 0} files. Reloading…`;
      try {
        sessionStorage.setItem('nico-restore-undo', String(body.historyId));
      } catch {}
      setTimeout(() => location.reload(), 1200);
    } catch (e) {
      restoreStatus.textContent = (e && e.message) || 'Restore failed.';
    } finally {
      restoreBtn.disabled = false;
    }
  });

  accountDeleteBtn.addEventListener('click', async () => {
    // Spaces first: the server refuses to delete an account still in one, so
    // every space is handed over, deleted or left explicitly (exitSpace).
    const spaces = await api.getMyShares();
    if (spaces.length) {
      const go = await confirmDialog(
        `You're in ${spaces.length} shared space${spaces.length === 1 ? '' : 's'}. Before deleting your account, decide what happens to ${spaces.length === 1 ? 'it' : 'each one'}.`,
        { confirmLabel: 'Continue' }
      );
      if (!go) return;
      for (const sp of spaces) {
        if (!(await exitSpace(sp, { forDeletion: true }))) {
          toast('Account deletion stopped — spaces you already handled stay that way.', { duration: 5000 });
          return;
        }
      }
    }
    const ok = await confirmDialog(
      'Delete your account and every note, link, reminder and file in it? We’ll email you a link to confirm. This cannot be undone.',
      { confirmLabel: 'Email me the link', danger: true }
    );
    if (!ok) return;
    accountDeleteBtn.disabled = true;
    try {
      const res = await fetch('/api/account/delete-request', { method: 'POST' });
      if (res.ok) {
        toast('Check your email for a link to confirm deletion.');
      } else if (res.status === 409) {
        toast("You're still in a shared space — try again.");
      } else {
        toast('Could not start account deletion.');
      }
    } catch {
      toast('Could not start account deletion.');
    } finally {
      accountDeleteBtn.disabled = false;
    }
  });

  accountResetWidgetBtn.addEventListener('click', async () => {
    if (
      !(await confirmDialog('Reset the widget feed URL? The current URL will stop working.', {
        confirmLabel: 'Reset',
        danger: true,
      }))
    )
      return;
    const res = await api.rotateWidgetToken();
    widgetToken = res.widgetToken || widgetToken;
    renderAccountWidgetUrl();
    toast('New widget URL generated');
  });

  // --- Import (in the account overlay) ------------------------------------
  let importBusy = false;

  async function pollImport(jobId) {
    importStatus.textContent = 'Importing…';
    for (;;) {
      await new Promise((r) => setTimeout(r, 1500));
      let job;
      try {
        job = await fetch(`/api/import/${jobId}`).then((r) => (r.ok ? r.json() : null));
      } catch {
        continue;
      }
      if (!job) continue;
      if (job.status === 'error') {
        importStatus.textContent = `Import failed: ${job.error || 'unknown error'}`;
        return;
      }
      if (job.status === 'done') {
        const t = job.totals || {};
        const bits = [`${t.notes || 0} notes`];
        if (t.updated) bits.push(`${t.updated} updated`);
        if (t.links) bits.push(`${t.links} links`);
        if (t.hubs) bits.push(`${t.hubs} hubs`);
        if (t.images) bits.push(`${t.images} images`);
        if (t.skipped) bits.push(`${t.skipped} skipped`);
        if (t.unresolvedCount) bits.push(`${t.unresolvedCount} dead links`);
        importStatus.textContent = `Imported ${bits.join(', ')}.`;
        allNotesCache = await api.listNotes();
        renderPinbar();
        return;
      }
    }
  }

  importRunBtn.addEventListener('click', async () => {
    if (importBusy) return;
    const files = [...importFile.files];
    if (!files.length) {
      importStatus.textContent = 'Choose a .zip or .md file first.';
      return;
    }
    if (files.length > 2) {
      importStatus.textContent = 'At most two files: the notes .zip and its attachments .zip.';
      return;
    }

    importBusy = true;
    importRunBtn.disabled = true;
    try {
      importStatus.textContent = 'Uploading…';
      const fd = new FormData();
      fd.set('format', importFormat.value);
      for (const f of files) fd.append('files', f);
      const res = await fetch('/api/import', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `upload failed (${res.status})`);
      await pollImport(data.jobId);
      // server/importer.js writes plaintext (it never has the key) — encrypt
      // what it wrote now rather than waiting for the next app open.
      await sweepContentEncryption();
    } catch (e) {
      importStatus.textContent = `Import failed: ${e.message}`;
    } finally {
      importBusy = false;
      importRunBtn.disabled = false;
    }
  });

  // --- Digest settings (in the account overlay) -----------------------------
  const localTzName = () => Intl.DateTimeFormat().resolvedOptions().timeZone || '';

  function fillDigestHours() {
    if (digestHour.options.length) return;
    for (let h = 0; h < 24; h += 1) {
      const o = document.createElement('option');
      o.value = String(h);
      o.textContent = `${String(h).padStart(2, '0')}:00`;
      digestHour.appendChild(o);
    }
  }

  function renderDigestStatus(p) {
    if (!p || p.cadence === 'off') {
      digestStatus.textContent = 'Off — no scheduled digest.';
      return;
    }
    const when = p.cadence === 'weekly' ? 'Mondays' : 'every day';
    const chan = { push: 'push', email: 'email', both: 'push + email' }[p.channel] || p.channel;
    let s = `On — ${when} at ${String(p.hour).padStart(2, '0')}:00 ${p.tz || localTzName() || 'UTC'}, via ${chan}.`;
    if (p.channel !== 'push' && p.mailConfigured === false) {
      s += ' ⚠️ email is not configured on this server.';
    }
    if (p.lastSentAt) s += ` Last sent ${new Date(p.lastSentAt).toLocaleString()}.`;
    digestStatus.textContent = s;
  }

  async function loadDigestPrefs() {
    fillDigestHours();
    const p = await api.getDigestPrefs();
    if (!p) {
      digestStatus.textContent = '';
      return;
    }
    digestCadence.value = p.cadence || 'off';
    digestHour.value = String(p.hour == null ? 8 : p.hour);
    digestChannel.value = p.channel || 'push';
    renderDigestStatus(p);
  }

  async function saveDigestPrefs() {
    const body = {
      cadence: digestCadence.value,
      hour: Number(digestHour.value),
      channel: digestChannel.value,
      tz: localTzName(),
    };
    const p = await api.saveDigestPrefs(body);
    if (!p) {
      toast('Could not save digest settings');
      return;
    }
    renderDigestStatus(p);
    if (body.cadence !== 'off' && body.channel !== 'email') enableAlarmDelivery();
    toast('Digest settings saved');
  }

  [digestCadence, digestHour, digestChannel].forEach((el) =>
    el.addEventListener('change', saveDigestPrefs)
  );

  digestTestBtn.addEventListener('click', async () => {
    digestTestBtn.disabled = true;
    try {
      const r = await api.sendTestDigest(digestCadence.value === 'weekly' ? 'weekly' : 'daily');
      if (!r.ok) {
        toast(r.error || 'Could not send a test digest');
      } else if (r.errors && r.errors.length) {
        toast(`Sent with problems: ${r.errors.join('; ')}`);
      } else {
        const via = Object.entries(r.sent || {})
          .filter(([, v]) => v)
          .map(([k]) => k)
          .join(' + ');
        toast(via ? `Test digest sent via ${via}` : 'Nothing was sent');
      }
    } finally {
      digestTestBtn.disabled = false;
    }
  });

  // --- Privacy: encryption ceremony (docs/plan/08-offline-privacy.md §3.3/§3.4) ---

  const ENC_ITERATIONS = 600000; // PBKDF2-SHA256; within server/encryption.js's sanity bounds

  function renderEncryptionPanel() {
    const enabled = Boolean(encPrefs && encPrefs.enabled);
    // Having a key without the account-wide switch is a normal resting
    // state, not an unfinished ceremony: it's what per-note locks need
    // (docs/encryption.md). The panel reports how many notes are locked and
    // keeps offering, but never pushes, the all-or-nothing switch.
    const setupOnly = Boolean(encPrefs && encPrefs.salt && !enabled);
    encPanelOff.classList.toggle('hidden', enabled || setupOnly);
    encPanelSetup.classList.toggle('hidden', !setupOnly);
    encPanelOn.classList.toggle('hidden', !enabled);
    encUnlockBtn.classList.toggle('hidden', !encryptionLocked());
    encSetupPanelStatus.textContent = '';
    if (setupOnly) {
      const n = (allNotesCache || []).filter((x) => x.encrypted).length;
      encLockedCount.textContent = encryptionLocked()
        ? 'This device doesn’t have the key — unlock it to read your encrypted notes.'
        : n
          ? `🔒 ${n} note${n === 1 ? '' : 's'} encrypted. Long-press a note to encrypt it or remove it.`
          : 'Nothing is encrypted yet. Long-press any note and pick 🔒 Encrypt this note.';
      encCancelSetupBtn.classList.toggle('hidden', n > 0);
    }
  }

  // The one-time ceremony: show a fresh recovery key, make the user tick
  // that they saved it, then record the salt and keep the derived key on this
  // device. `then` runs once that has succeeded — how "🔒 Encrypt this note"
  // on an account with no key yet gets the key set up and still ends with
  // the note it was asked about encrypted (see noteLockMenuItem).
  let encSetupThen = null;
  function openEncSetupCeremony(then) {
    encSetupThen = then || null;
    const key = window.NicoCrypto.generateRecoveryKey();
    encRecoveryKeyEl.textContent = key;
    encRecoveryKeyEl.dataset.key = key;
    encConfirmSaved.checked = false;
    encSetupContinueBtn.disabled = true;
    encSetupStatus.textContent = '';
    encSetupOverlay.classList.remove('hidden');
  }

  encSetupBtn.addEventListener('click', () => openEncSetupCeremony(null));

  encConfirmSaved.addEventListener('change', () => {
    encSetupContinueBtn.disabled = !encConfirmSaved.checked;
  });

  function closeEncSetup() {
    encSetupOverlay.classList.add('hidden');
    delete encRecoveryKeyEl.dataset.key;
    encSetupThen = null;
  }
  encSetupCancelBtn.addEventListener('click', closeEncSetup);
  encSetupOverlay.addEventListener('click', (e) => {
    if (e.target === encSetupOverlay) closeEncSetup();
  });

  encSetupContinueBtn.addEventListener('click', async () => {
    const key = encRecoveryKeyEl.dataset.key;
    if (!key || !encConfirmSaved.checked) return;
    encSetupContinueBtn.disabled = true;
    encSetupStatus.textContent = 'Setting up…';
    try {
      const salt = window.NicoCrypto.randomSalt();
      const derived = await window.NicoCrypto.deriveKey(key, salt, ENC_ITERATIONS);
      const prefs = await api.setupEncryption(salt, ENC_ITERATIONS);
      encPrefs = prefs;
      await saveEncKeyToStore(derived);
      const then = encSetupThen;
      closeEncSetup(); // clears encSetupThen — hence the local copy above
      renderEncryptionPanel();
      if (then) await then();
      else toast('Encryption set up on this device. Long-press any note to 🔒 encrypt it.');
    } catch (err) {
      encSetupStatus.textContent = err.message || 'Could not set up encryption.';
      encSetupContinueBtn.disabled = false;
    }
  });

  encCancelSetupBtn.addEventListener('click', async () => {
    if (
      !(await confirmDialog(
        'Forget the recovery key? Nothing of yours is encrypted, so nothing is lost — you can set a new key up later.',
        { confirmLabel: 'Forget the key' }
      ))
    ) {
      return;
    }
    try {
      await api.cancelEncryptionSetup();
    } catch {
      /* best effort */
    }
    encPrefs = await api.getEncryptionPrefs().catch(() => encPrefs);
    encKey = null;
    if (store && currentUser) store.setMeta(ENC_KEY_META(), null).catch(() => {});
    renderEncryptionPanel();
    toast('Recovery key forgotten.');
  });

  // Fetches every note's plaintext, encrypts each with this device's key, and
  // migrates the account — the one-time "Encrypt my notes now" action
  // (§3.4). Throws on failure; updates encPrefs on success. Requires encKey.
  async function encryptAllNotes() {
    if (!encKey) throw new Error('this device is missing its key');
    const rows = await fetch('/api/notes/full').then((r) => (r.ok ? r.json() : []));
    const items = await Promise.all(
      rows
        // Already-locked notes (docs/encryption.md) are already ciphertext —
        // encrypting their stored text again would wrap one ncv1: blob in
        // another and lose the real content. migrate() stamps every
        // personal note's flag itself, so leaving them out is enough.
        .filter((r) => !window.NicoCrypto.isEncrypted(r.content))
        .map(async (r) => ({
          id: r.id,
          content: await window.NicoCrypto.encryptText(encKey, r.content || ''),
        }))
    );
    await api.migrateEncryption(items);
    encPrefs = await api.getEncryptionPrefs();
  }

  encEnableBtn.addEventListener('click', async () => {
    if (!encKey) {
      toast('This device is missing its key — reopen "Set up encryption".');
      return;
    }
    const ok = await confirmDialog(
      'Encrypt every note now? All your note text — and every note you write from here on — becomes unreadable to the server, and to any device without your recovery key. Individual notes can no longer be left unencrypted.',
      { confirmLabel: 'Encrypt my notes' }
    );
    if (!ok) return;
    encEnableBtn.disabled = true;
    encSetupPanelStatus.textContent = 'Encrypting your notes…';
    try {
      await encryptAllNotes();
      renderEncryptionPanel();
      toast('Your notes are now encrypted.');
      sweepGeoEncryption(); // background; picks up any existing note/reminder/trail locations too
    } catch (err) {
      encSetupPanelStatus.textContent = err.message || 'Could not encrypt your notes.';
    } finally {
      encEnableBtn.disabled = false;
    }
  });

  function closeEncUnlock() {
    encUnlockOverlay.classList.add('hidden');
    encUnlockInput.value = '';
    encUnlockStatus.textContent = '';
  }
  encUnlockBtn.addEventListener('click', () => {
    encUnlockStatus.textContent = '';
    encUnlockInput.value = '';
    encUnlockOverlay.classList.remove('hidden');
    encUnlockInput.focus();
  });
  encUnlockCancelBtn.addEventListener('click', closeEncUnlock);
  encUnlockOverlay.addEventListener('click', (e) => {
    if (e.target === encUnlockOverlay) closeEncUnlock();
  });

  encUnlockSubmitBtn.addEventListener('click', async () => {
    const typed = encUnlockInput.value.trim();
    if (!typed || !encPrefs || !encPrefs.salt) return;
    encUnlockSubmitBtn.disabled = true;
    encUnlockStatus.textContent = 'Unlocking…';
    try {
      const derived = await window.NicoCrypto.deriveKey(typed, encPrefs.salt, encPrefs.iterations);
      // Verify against a real piece of ciphertext rather than trusting the
      // derivation blindly — a wrong recovery key still produces *a* key,
      // just one that can't decrypt anything real. It has to be an encrypted
      // row: with per-note locks (docs/encryption.md) most notes on the
      // account are plaintext, and handing one of those to decryptText would
      // fail for the wrong reason. Nothing encrypted to verify against yet
      // just accepts the key.
      const rows = await fetch('/api/notes/full').then((r) => (r.ok ? r.json() : []));
      const sample = rows.find((r) => window.NicoCrypto.isEncrypted(r.content));
      if (sample) await window.NicoCrypto.decryptText(derived, sample.content);
      await saveEncKeyToStore(derived);
      closeEncUnlock();
      renderEncryptionPanel();
      toast('Unlocked. Refreshing your notes…');
      allNotesCache = await api.listNotes();
      warmCache();
      sweepGeoEncryption(); // this device can now read (and so encrypt) whatever was pending
      sweepContentEncryption();
      if (currentId != null) {
        currentNote = await api.getNote(currentId);
        await render();
      }
    } catch {
      encUnlockStatus.textContent = 'That recovery key could not unlock your notes.';
    } finally {
      encUnlockSubmitBtn.disabled = false;
    }
  });

  init();
})();
