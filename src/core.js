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
  // Sidebar
  hideSideNav: false,
  hideRecommendedChannels: true,
  hideStories: true,
  hideOfflineFollows: false,
  hideSideNavHeader: false,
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
  // Chat
  hideChatMessages: false,
  hideCommunityHighlights: false,
  hidePinnedHypeChat: false,
  autoClaimBonus: false,
  chatWidth: 'default', // TF.ENUMS.chatWidth
  chatFontSize: 'default', // TF.ENUMS.chatFontSize
  // Look
  siteFont: 'default', // TF.ENUMS.siteFont
  squareAvatars: false,
  reduceAnimations: false,
  // Settings menu
  panelTheme: 'auto', // TF.ENUMS.panelTheme; auto follows Twitch's dark mode
  navButton: true, // gear button in Twitch's top bar
});

/** Allowed values for string settings. */
TF.ENUMS = Object.freeze({
  homeRedirect: ['off', 'following', 'browse'],
  directorySort: ['off', 'RELEVANCE', 'VIEWER_COUNT', 'VIEWER_COUNT_ASC', 'RECENT'],
  chatWidth: ['default', 'narrow', 'wide', 'wider'],
  chatFontSize: ['default', 'small', 'large', 'huge'],
  siteFont: ['default', 'system', 'arial'],
  panelTheme: ['auto', 'light', 'dark'],
});

/** Numeric ranges [min, max]; out-of-range values are clamped. (No numeric settings yet; kept for the schema contract.) */
TF.RANGES = Object.freeze({});

TF.STORAGE_KEY = 'untwitch.settings';
TF.NAME = 'UnTwitch';

/** Coerce a raw stored object into a valid settings object (unknown keys dropped, bad types reset). */
TF.normalizeSettings = function normalizeSettings(raw) {
  const out = {};
  const src = raw && typeof raw === 'object' ? raw : {};
  for (const [key, def] of Object.entries(TF.DEFAULTS)) {
    const val = src[key];
    if (typeof def === 'boolean') {
      out[key] = typeof val === 'boolean' ? val : def;
    } else if (typeof def === 'number') {
      const n = Number(val);
      const [min, max] = TF.RANGES[key] || [0, Infinity];
      out[key] = val !== null && val !== '' && Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : def;
    } else if (TF.ENUMS[key]) {
      out[key] = TF.ENUMS[key].includes(val) ? val : def;
    } else {
      out[key] = typeof val === typeof def ? val : def;
    }
  }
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
    if (ext) ext.local.set({ [TF.STORAGE_KEY]: value }).catch((e) => console.error(`[${TF.NAME}]`, e));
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
    ext.local.get(TF.STORAGE_KEY).then((r) => adopt(r[TF.STORAGE_KEY])).catch(() => {});
    ext.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes[TF.STORAGE_KEY]) adopt(changes[TF.STORAGE_KEY].newValue);
    });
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

/** Detect SPA navigation. Twitch uses history.pushState from the page world, which a sandboxed script cannot hook, so poll the URL. */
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
  setInterval(() => TF.checkNavigation(), 250);
};

/**
 * Create or update a <style id=...> element. Works before <head> exists (document_start): the element is
 * attached as soon as the root appears, instead of throwing and leaving the page unstyled.
 */
TF.injectStyle = function injectStyle(id, css) {
  let style = document.getElementById(id) || TF.pendingStyles.get(id);
  if (!style) style = TF.el('style', { id });
  style.textContent = css;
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
