/* core.js: settings store, DOM helpers, route tracking. */

TF.DEFAULTS = Object.freeze({
  // Home & browse
  hideHomeFeed: false,
  hideHomeCarousel: false,
  hideHomeLiveRecs: false,
  hideHomeCategoryRecs: false,
  hideHomeContinueWatching: false,
  hideHomeClips: false,
  homeRedirect: 'off', // TF.ENUMS.homeRedirect
  directorySort: 'off', // TF.ENUMS.directorySort; Twitch's own ?sort= values
  stopHomeAutoplay: true,
  hideBrowseLink: false,
  hideViewerCounts: false,
  // Following page
  hideFollowingStories: false,
  hideFollowingRecs: false,
  hideFollowingContinue: false,
  // Sidebar
  hideSideNav: false,
  hideRecommendedChannels: true,
  hideStories: true,
  hideOfflineFollows: false,
  hideSideNavHeader: false,
  expandFollows: false,
  // Top bar
  minimalNav: false,
  hidePrimeLoot: true,
  hideBits: false,
  hideWhispers: false,
  hideNotifications: false,
  hideTurboPromo: false,
  // Channel & player
  autoTheatre: false,
  skipMatureGate: false,
  hideExtensions: false,
  hidePanels: false,
  hideLeaderboard: false,
  hideGiftButtons: false,
  hideCelebrations: false,
  hideSaleBanners: false,
  blockRaids: false,
  wheelVolume: 'off', // TF.ENUMS.wheelVolume
  // Chat
  hideChatMessages: false,
  hideCommunityHighlights: false,
  hidePinnedHypeChat: false,
  autoClaimBonus: false,
  chatWidth: 0, // px, 0 = Twitch's own width; TF.RANGES.chatWidth
  chatFontSize: 'default', // TF.ENUMS.chatFontSize
  // Look
  siteFont: 'default', // TF.ENUMS.siteFont
  squareAvatars: false,
  reduceAnimations: false,
  customCss: '',
  // Blocking (lowercase names or slugs)
  blockedCategories: [],
  blockedChannels: [],
  blockedTags: [],
  // Per-channel values for TF.CHANNEL_KEYS: { channel: { key: value } }
  channelOverrides: {},
  // Settings menu
  panelTheme: 'auto', // TF.ENUMS.panelTheme; auto follows Twitch's dark mode
  navButton: true, // menu button in Twitch's top bar
  floatingButton: true, // menu button in the page's corner, also in theatre mode
  hotkey: 'Alt+U', // opens the menu; see TF.hotkeyFrom
  language: 'auto', // TF.ENUMS.language; auto follows Twitch's interface language
});

/** Allowed values for string settings. */
TF.ENUMS = Object.freeze({
  homeRedirect: ['off', 'following', 'browse'],
  directorySort: ['off', 'RELEVANCE', 'VIEWER_COUNT', 'VIEWER_COUNT_ASC', 'RECENT'],
  wheelVolume: ['off', 'wheel', 'shift'],
  chatFontSize: ['default', 'small', 'large', 'huge'],
  siteFont: ['default', 'system', 'arial'],
  panelTheme: ['auto', 'light', 'dark'],
  language: ['auto', 'en', 'pt'],
});

/** Numeric ranges [min, max]; out-of-range values are clamped. 0 always means "Twitch default". */
TF.RANGES = Object.freeze({ chatWidth: [240, 800] });

/** Settings that can have a different value on a single channel. */
TF.CHANNEL_KEYS = Object.freeze(['autoTheatre', 'autoClaimBonus', 'chatWidth', 'chatFontSize', 'hideChatMessages',
  'hideCommunityHighlights', 'hideExtensions', 'hidePanels']);

TF.STORAGE_KEY = 'untwitch.settings';
TF.NAME = 'UnTwitch';

/** Comparable form of a category, channel or tag name: "Just Chatting" and "just-chatting" match. Pure (unit-tested). */
TF.blockKey = (name) => String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\s-]+/g, ' ').trim();

/** Clean list of names: trimmed, without empties or duplicates. */
TF.normalizeList = function normalizeList(val) {
  const out = new Map();
  for (const item of Array.isArray(val) ? val : []) {
    if (typeof item !== 'string') continue;
    const name = item.trim().slice(0, 100);
    const key = TF.blockKey(name);
    if (key && !out.has(key)) out.set(key, name);
  }
  return [...out.values()];
};

/** Round and clamp to TF.RANGES; anything that isn't a positive number is the default. */
TF.normalizeNumber = function normalizeNumber(key, val) {
  if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return TF.DEFAULTS[key];
  const [min, max] = TF.RANGES[key];
  return Math.min(max, Math.max(min, Math.round(val)));
};

/** Coerce one value to the type of its default. Returns the default when it can't. */
TF.normalizeValue = function normalizeValue(key, val) {
  const def = TF.DEFAULTS[key];
  if (TF.NORMALIZERS[key]) return TF.NORMALIZERS[key](val, def);
  if (TF.ENUMS[key]) return TF.ENUMS[key].includes(val) ? val : def;
  if (Array.isArray(def)) return TF.normalizeList(val);
  if (typeof def === 'number') return TF.normalizeNumber(key, val);
  return typeof val === typeof def ? val : def;
};

TF.LEGACY_CHAT_WIDTHS = Object.freeze({ narrow: 280, wide: 420, wider: 520 }); // named widths used up to v0.5

/** Settings that need more than a type check. */
TF.NORMALIZERS = {
  chatWidth: (val) => TF.normalizeNumber('chatWidth', Object.hasOwn(TF.LEGACY_CHAT_WIDTHS, val) ? TF.LEGACY_CHAT_WIDTHS[val] : val),
  hotkey: (val, def) => (TF.HOTKEY_PATTERN.test(val) ? val : def),
  channelOverrides(val) {
    const out = {};
    for (const [channel, values] of Object.entries(val && typeof val === 'object' ? val : {})) {
      if (!/^[a-z0-9_]{1,25}$/.test(channel) || !values || typeof values !== 'object') continue;
      const kept = TF.CHANNEL_KEYS.filter((k) => Object.hasOwn(values, k)).map((k) => [k, TF.normalizeValue(k, values[k])]);
      if (kept.length) out[channel] = Object.fromEntries(kept);
    }
    return out;
  },
};

/** A shortcut needs Ctrl, Alt or Meta plus a letter or digit, or a function key. */
TF.HOTKEY_PATTERN = /^(?:(?=.*(?:Ctrl|Alt|Meta)\+)(?:Ctrl\+)?(?:Alt\+)?(?:Shift\+)?(?:Meta\+)?[A-Z0-9]|(?:Ctrl\+)?(?:Alt\+)?(?:Shift\+)?(?:Meta\+)?F(?:[1-9]|1[0-2]))$/;

/** Shortcut text for a keydown event, such as "Alt+U", or '' for a combination that can't be used. Pure (unit-tested). */
TF.hotkeyFrom = function hotkeyFrom(e) {
  const code = /^(?:Key([A-Z])|Digit([0-9])|(F[0-9]{1,2}))$/.exec(e.code || '');
  // Prefer the printed letter (AZERTY, Dvorak); macOS Alt+letter prints a symbol, so fall back to the physical key.
  const key = /^[a-z]$/i.test(e.key) ? e.key.toUpperCase() : (code && (code[1] || code[2] || code[3])) || String(e.key || '').toUpperCase();
  const combo = `${e.ctrlKey ? 'Ctrl+' : ''}${e.altKey ? 'Alt+' : ''}${e.shiftKey ? 'Shift+' : ''}${e.metaKey ? 'Meta+' : ''}${key}`;
  return TF.HOTKEY_PATTERN.test(combo) ? combo : '';
};

/** Coerce a raw stored object into a valid settings object (unknown keys dropped, bad types reset). */
TF.normalizeSettings = function normalizeSettings(raw) {
  const out = {};
  const src = raw && typeof raw === 'object' ? raw : {};
  for (const key of Object.keys(TF.DEFAULTS)) out[key] = TF.normalizeValue(key, src[key]);
  return out;
};

/** WebExtension storage API when running as the Firefox add-on, else null. */
TF.extStorage = function extStorage() {
  try {
    if (TF.PLATFORM === 'extension' && typeof browser !== 'undefined' && browser.storage && browser.storage.local) return browser.storage;
  } catch (_) { /* not an extension context */ }
  return null;
};

/**
 * Storage backends, in order:
 * - userscript: GM_getValue / GM_setValue (shared across tabs by the manager)
 * - extension:  browser.storage.local is the source of truth, but it is async. The page's localStorage keeps a
 *               synchronous copy so the stylesheet can be built at document_start with no flash of Twitch's layout.
 * - fallback:   localStorage only.
 */
TF.storage = {
  /** Writes to storage.local still in flight. */
  writing: 0,
  /** Re-read storage.local once our own writes have settled (set by TF.watchStorage in the add-on). */
  sync() {},
  get() {
    try {
      if (typeof GM_getValue === 'function') return GM_getValue(TF.STORAGE_KEY, null);
    } catch (_) { /* fall through */ }
    try { return JSON.parse(localStorage.getItem(TF.STORAGE_KEY)); } catch (_) { return null; }
  },
  set(value) {
    try {
      if (typeof GM_setValue === 'function') return GM_setValue(TF.STORAGE_KEY, value);
    } catch (_) { /* fall through */ }
    const ext = TF.extStorage();
    if (ext) {
      this.writing += 1;
      ext.local.set({ [TF.STORAGE_KEY]: value }).catch((e) => console.error(`[${TF.NAME}]`, e))
        .finally(() => { this.writing -= 1; this.sync(); });
    }
    try { localStorage.setItem(TF.STORAGE_KEY, JSON.stringify(value)); } catch (_) { /* quota/private mode */ }
  },
};

TF.settings = TF.normalizeSettings(TF.storage.get());
TF.listeners = new Set();

TF.emitSettings = function emitSettings() {
  for (const fn of TF.listeners) {
    try { fn(TF.settings); } catch (e) { console.error(`[${TF.NAME}]`, e); }
  }
};

TF.saveSettings = function saveSettings(patch) {
  TF.settings = TF.normalizeSettings({ ...TF.settings, ...patch });
  TF.storage.set(TF.settings);
  TF.emitSettings();
};

TF.onSettings = (fn) => TF.listeners.add(fn);

/** Settings for a channel: the global ones with that channel's own values on top. */
TF.settingsFor = (channel, s = TF.settings) => (Object.hasOwn(s.channelOverrides, channel) ? { ...s, ...s.channelOverrides[channel] } : s);

/** Settings in effect on the current page. */
TF.effective = () => TF.settingsFor(TF.route.channel);

/** Set (or, with undefined, clear) one setting on one channel. */
TF.saveChannelSetting = function saveChannelSetting(channel, key, value) {
  const values = { ...TF.settings.channelOverrides[channel] };
  if (value === undefined) delete values[key]; else values[key] = value;
  TF.saveSettings({ channelOverrides: { ...TF.settings.channelOverrides, [channel]: values } });
};

/** Re-read settings (from storage or a given raw value) and notify listeners if they changed. */
TF.reloadSettings = function reloadSettings(raw = TF.storage.get()) {
  const next = TF.normalizeSettings(raw);
  if (JSON.stringify(next) === JSON.stringify(TF.settings)) return false;
  TF.settings = next;
  TF.emitSettings();
  return true;
};

/** Keep TF.settings in sync with changes made in other tabs (and, for the add-on, with storage.local). */
TF.watchStorage = function watchStorage() {
  try {
    if (typeof GM_addValueChangeListener === 'function') {
      GM_addValueChangeListener(TF.STORAGE_KEY, (_key, _old, value, remote) => { if (remote) TF.reloadSettings(value); });
    }
  } catch (_) { /* manager without change listeners; the events below still cover it */ }
  const ext = TF.extStorage();
  if (ext) {
    const adopt = (value) => {
      if (value === undefined) return;
      try { localStorage.setItem(TF.STORAGE_KEY, JSON.stringify(value)); } catch (_) { /* ignore */ }
      TF.reloadSettings(value);
    };
    // onChanged also reports our own writes, late. Reading the current value instead of the event's keeps an old echo
    // from undoing a newer toggle.
    TF.storage.sync = () => ext.local.get(TF.STORAGE_KEY)
      .then((r) => { if (!TF.storage.writing) adopt(r[TF.STORAGE_KEY]); }).catch(() => {});
    TF.storage.sync();
    ext.onChanged.addListener((changes, area) => { if (area === 'local' && changes[TF.STORAGE_KEY]) TF.storage.sync(); });
  }
  window.addEventListener('storage', (e) => { if (e.key === TF.STORAGE_KEY) TF.reloadSettings(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) TF.reloadSettings(); });
};

/**
 * Element builder. Builds nodes with createElement/textContent only (no innerHTML), which keeps the code
 * safe to run in any page and passes AMO review without unsafe-assignment warnings.
 */
TF.el = function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'style') node.style.cssText = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (k in node && typeof v !== 'string') node[k] = v;
    else node.setAttribute(k, v);
  }
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    node.append(c instanceof Node ? c : String(c));
  }
  return node;
};

/** First-level paths that are Twitch pages, not channel names. */
TF.RESERVED_PATHS = new Set(['directory', 'search', 'settings', 'subscriptions', 'inventory', 'wallet', 'drops',
  'friends', 'messages', 'payments', 'prime', 'turbo', 'store', 'bits', 'downloads', 'jobs', 'p', 'u', 'login',
  'signup', 'popout', 'moderator', 'broadcast', 'videos', 'following', 'team', 'creatorcamp', 'privacy']);

/**
 * Classify a Twitch pathname. Pure (unit-tested).
 * Returns { name, channel } where name is one of: home, following, directory, search, video, clip, channel, other.
 */
TF.routeFor = function routeFor(pathname) {
  const parts = String(pathname || '/').split('/').filter(Boolean).map((p) => p.toLowerCase());
  if (!parts.length) return { name: 'home', channel: '' };
  const [first, second] = parts;
  if (first === 'directory') return { name: second === 'following' ? 'following' : 'directory', channel: '' };
  if (first === 'search') return { name: 'search', channel: '' };
  if (first === 'videos') return { name: 'video', channel: '' };
  if (first === 'moderator' && second) return { name: 'other', channel: second };
  if (TF.RESERVED_PATHS.has(first) || !/^[a-z0-9_]{1,25}$/.test(first)) return { name: 'other', channel: '' };
  if (second === 'clip') return { name: 'clip', channel: first };
  if (second === 'video' || second === 'v') return { name: 'video', channel: first };
  return { name: 'channel', channel: first };
};

TF.route = TF.routeFor(location.pathname);
TF.navListeners = new Set();
TF.lastHref = '';

/** Detect SPA navigation. Twitch uses history.pushState from the page world, which a sandboxed script cannot hook. */
TF.checkNavigation = function checkNavigation() {
  if (location.href === TF.lastHref) return false;
  TF.lastHref = location.href;
  TF.route = TF.routeFor(location.pathname);
  const root = document.documentElement;
  if (root) root.dataset.untwitchRoute = TF.route.name;
  for (const fn of TF.navListeners) {
    try { fn(TF.route); } catch (e) { console.error(`[${TF.NAME}]`, e); }
  }
  return true;
};

TF.navWatcherStarted = false;

/** Run fn on every SPA navigation, and once now (or at DOMContentLoaded). */
TF.onNavigate = function onNavigate(fn) {
  TF.navListeners.add(fn);
  const run = () => { try { fn(TF.route); } catch (e) { console.error(`[${TF.NAME}]`, e); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  if (TF.navWatcherStarted) return;
  TF.navWatcherStarted = true;
  TF.lastHref = location.href;
  if (document.documentElement) document.documentElement.dataset.untwitchRoute = TF.route.name;
  window.addEventListener('popstate', () => TF.checkNavigation());
  // The Navigation API (Chrome 102+, Firefox 147+) reports pushState right away; the poll is then only a safety net.
  // The check is deferred so Twitch's router finishes its own update first.
  const nav = window.navigation;
  const hasNavApi = !!(nav && typeof nav.addEventListener === 'function');
  if (hasNavApi) nav.addEventListener('currententrychange', () => setTimeout(() => TF.checkNavigation(), 0));
  setInterval(() => TF.checkNavigation(), hasNavApi ? 2000 : 250);
};

/** Replace the current page inside Twitch's own router, without reloading the site (its router listens to popstate). */
TF.softReplace = function softReplace(target) {
  history.replaceState(null, '', target);
  window.dispatchEvent(new PopStateEvent('popstate'));
};

/**
 * Create or update a <style id=...> element. Works before <head> exists (document_start): the element is
 * attached as soon as the root appears, instead of throwing and leaving the page unstyled.
 */
TF.injectStyle = function injectStyle(id, css) {
  let style = document.getElementById(id) || TF.pendingStyles.get(id);
  if (!style) style = TF.el('style', { id });
  if (style.textContent !== css) style.textContent = css; // rewriting identical CSS still restyles the whole page
  if (!style.isConnected) TF.attachStyle(style);
  return style;
};

TF.pendingStyles = new Map();

TF.attachStyle = function attachStyle(style) {
  const parent = document.head || document.documentElement;
  if (parent) {
    TF.pendingStyles.delete(style.id);
    parent.append(style);
    return;
  }
  if (TF.pendingStyles.has(style.id)) return;
  TF.pendingStyles.set(style.id, style);
  const obs = new MutationObserver(() => {
    if (!document.documentElement) return;
    obs.disconnect();
    for (const s of TF.pendingStyles.values()) TF.attachStyle(s);
  });
  obs.observe(document, { childList: true });
};
