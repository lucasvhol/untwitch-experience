// ==UserScript==
// @name         UnTwitch Experience
// @namespace    https://github.com/lucasvhol/untwitch-experience
// @version      0.8.0
// @description  A calmer Twitch: hide recommendations, upsells and clutter, plus a few practical player and chat tweaks.
// @author       lucasvhol
// @license      MIT
// @homepageURL  https://github.com/lucasvhol/untwitch-experience
// @supportURL   https://github.com/lucasvhol/untwitch-experience/issues
// @updateURL    https://raw.githubusercontent.com/lucasvhol/untwitch-experience/main/dist/untwitch.user.js
// @downloadURL  https://raw.githubusercontent.com/lucasvhol/untwitch-experience/main/dist/untwitch.user.js
// @icon         data:image/png;base64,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
// @match        https://www.twitch.tv/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @noframes
// ==/UserScript==

(function () {
'use strict';
const TF = {"ICON_URL": "data:image/png;base64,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", "PLATFORM": "userscript", "VERSION": "0.8.0"};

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

/* layout.js: builds the stylesheet from settings. Pure CSS on top of the current Twitch UI.
 *
 * Selectors prefer Twitch's data-a-target / data-test-selector attributes, which survive restyles better than
 * class names. Several selectors follow the ones FrankerFaceZ maintains (Apache-2.0); see the README credits.
 */

/** Hide everything matching a selector list. */
TF.hide = (...selectors) => `${selectors.join(',\n    ')} { display: none !important; }`;

/** CSS scoped to a route (html[data-untwitch-route] is set by TF.checkNavigation). */
TF.onRoute = (name, selector) => `html[data-untwitch-route="${name}"] ${selector}`;

/** Boolean settings -> CSS applied when the setting is true. */
TF.LAYOUT_RULES = {
  // Home & browse
  hideHomeFeed: TF.hide(
    TF.onRoute('home', '.root-scrollable__wrapper > *:not(#untwitch-home-note)'),
    TF.onRoute('home', '[data-untwitch-shelf]'),
    TF.onRoute('home', '.front-page-carousel'),
    TF.onRoute('home', '[data-a-target="front-page-carousel"]'),
    TF.onRoute('home', '.shelf-card__impression-wrapper'),
  ),
  // Per-shelf hides: TF.features.markShelves tags each front-page row by what its cards link to (language-independent).
  hideHomeCarousel: TF.hide(TF.onRoute('home', '.front-page-carousel'), TF.onRoute('home', '[data-a-target="front-page-carousel"]')),
  hideHomeLiveRecs: TF.hide(TF.onRoute('home', '[data-untwitch-shelf="live"]')),
  hideHomeCategoryRecs: TF.hide(TF.onRoute('home', '[data-untwitch-shelf="categories"]')),
  hideHomeContinueWatching: TF.hide(TF.onRoute('home', '[data-untwitch-shelf="videos"]')),
  hideHomeClips: TF.hide(TF.onRoute('home', '[data-untwitch-shelf="clips"]')),
  hideBrowseLink: TF.hide(
    'a[data-a-target="browse-link"]',
    '.top-nav__menu div:has(> a[data-a-target="browse-link"])',
  ),
  hideViewerCounts: TF.hide(
    '.side-nav-card__live-status span',
    '[data-a-target="animated-channel-viewers-count"]',
    '[data-a-target="channel-viewers-count"]',
    // Past broadcasts and clips use the same element for their length and date, which stay.
    '.tw-media-card-stat:not(a[href*="/videos/"] *):not(a[href*="/clip/"] *):not(a[href*="clips.twitch.tv"] *)',
    '.game-card p.game-card__ellipsis:not(.game-card__ellipsis--title)',
    '.front-page-carousel .carousel-metadata p:nth-child(3):last-child',
  ),
  // Following page: rows are tagged by TF.features.markFollowingRows; Stories sit next to the main content.
  hideFollowingStories: TF.hide(TF.onRoute('following', '.common-centered-column div:has(~ .skip-to-target):has(> .scrollable-area)')),
  hideFollowingRecs: TF.hide(TF.onRoute('following', '[data-untwitch-follow="recommended"]')),
  hideFollowingContinue: TF.hide(TF.onRoute('following', '[data-untwitch-follow="continue"]')),
  // Sidebar
  hideSideNav: `${TF.hide('.side-nav', '#sideNav', '#side-nav')}
    .side-nav--hover-exp ~ .twilight-main { margin-left: 0 !important; }`,
  hideRecommendedChannels: TF.hide(
    '.side-nav .recommended-channels',
    '.side-nav .side-nav-section + .side-nav-section:not(.online-friends):not(.bd--shelf)',
    // Every section except the followed one (aria-labels are translated, the followed header class is not).
    '.side-nav .side-nav-section:not(:has(.followed-side-nav-header))',
  ),
  hideStories: TF.hide(
    '#side-nav [class*="storiesLeftNavSection"]',
    '#side-nav [style*="margin-top"]:has(button [class*="storiesLeftNavSectionCollapsedButton"])',
  ),
  hideOfflineFollows: TF.hide(
    '.side-nav-section .tw-transition:has(.side-nav-card__avatar--offline)',
    '.side-nav-section [role="group"] > div:has(.side-nav-card__avatar--offline)',
  ),
  hideSideNavHeader: TF.hide('.side-nav .side-nav__title'),
  // Top bar
  minimalNav: `
    #root .top-nav { position: relative; height: 1rem !important; top: -4rem !important; transition: top ease-in-out 75ms; }
    #root .top-nav > div { height: 5rem !important; }
    #root .top-nav .top-nav__search-container, #root .top-nav .tw-svg__asset--logotwitch { opacity: 0; transition: opacity ease-in-out 75ms; }
    #root .top-nav:hover, #root .top-nav:focus-within { top: 0 !important; }
    #root .top-nav:hover .top-nav__search-container, #root .top-nav:focus-within .top-nav__search-container,
    #root .top-nav:hover .tw-svg__asset--logotwitch, #root .top-nav:focus-within .tw-svg__asset--logotwitch { opacity: 1; }`,
  hidePrimeLoot: TF.hide('.top-nav__prime', '[data-a-target="prime-offers-icon"]', '.top-nav__external-link[data-a-target="try-presto-link"]'),
  hideBits: TF.hide(
    '.get-bits-button',
    'button[data-a-target="top-nav-get-bits-button"]',
    '.chat-input button[data-a-target="bits-button"]',
    '.gem-notif-icon',
  ),
  hideNotifications: TF.hide(
    '.top-nav__menu .onsite-notifications',
    '.top-nav__menu div:has(> .onsite-notifications)',
    '.top-nav__menu [data-a-target*="notifications"]',
    '.top-nav__menu [data-test-selector*="notifications"]',
  ),
  // "Turbo" is a brand name and stays untranslated, so TF.features.markTopNav tags the promo by its text too.
  hideTurboPromo: TF.hide(
    '.top-nav__menu [data-untwitch-turbo]',
    '.top-nav__menu [data-a-target*="turbo"]',
    '.top-nav__menu a[href*="/turbo"]',
  ),
  hideWhispers: TF.hide('body .whispers-open-threads', '.tw-core-button[data-a-target="whisper-box-button"]', '.whispers__pill',
    'button[data-a-target="whisper-box-button"]'),
  // Channel & player
  hideExtensions: TF.hide(
    '.video-player .extension-taskbar', '.video-player .extension-container', '.video-player .extensions-dock__layout',
    '.video-player .extensions-notifications', '.video-player .extensions-video-overlay-size-container',
  ),
  hidePanels: TF.hide('#live-channel-about-panel', '.channel-panels', '.channel-panels-container'),
  hideLeaderboard: TF.hide(
    '.pinned-cheer', '.pinned-cheer-v2', '.channel-leaderboard', '.channel-leaderboard-marquee',
    'div[data-test-selector="channel-leaderboard-container"]',
  ),
  hideGiftButtons: TF.hide('.channel-info-content button[data-a-target="gift-button"]', 'button[data-a-target="gift-button"]'),
  hideCelebrations: TF.hide('body .celebration__overlay', '.subtember-gradient'),
  hideSaleBanners: TF.hide(
    // The rotating strip above chat: arrows around a transition group.
    '.chat-room__content > div:first-child:has(.tw-transition-group):not(:has([data-a-target="chat-input"])):not(.chat-list--default)',
    '.channel-info-content div[class*="tw-root--theme"]:has([data-a-target*="callout-copy"])',
  ),
  // Chat
  hideChatMessages: `${TF.hide('.chat-scrollable-area__message-container', '.chat-list--default .chat-list__lines')}
    .chat-room__content .chat-list--default::before, .chat-room__content .chat-list::before {
      content: 'Chat messages hidden by UnTwitch'; display: block; padding: 2rem 1rem; text-align: center; opacity: .6; font-size: 1.2rem;
    }`,
  hideCommunityHighlights: TF.hide('.community-highlight-stack__card', '.community-highlight-stack__scroll-area--disable'),
  hidePinnedHypeChat: TF.hide('.paid-pinned-chat-message-list', '.last-x-events_container'),
  // Look
  squareAvatars: `
    .tw-halo, .tw-avatar, .user-avatar-animated, .search-result-card { --border-radius-rounded: 0 !important; }
    .tw-image-avatar, .user-avatar-card__halo, .channel-info-content .tw-halo, .channel-info-content .tw-halo::before,
    a > [class*="intermediateHalo-"] { border-radius: 0 !important; }
    .user-avatar-animated .user-avatar-animated__halo { visibility: hidden; }`,
  reduceAnimations: `
    #root *:not(.video-player *), #root *:not(.video-player *)::before, #root *:not(.video-player *)::after {
      transition-duration: 0s !important; transition-delay: 0s !important;
      animation-duration: 0s !important; animation-delay: 0s !important;
    }`,
};

TF.CHAT_FONT_SIZES = Object.freeze({ small: '1.2rem', large: '1.6rem', huge: '2rem' });

/** String settings -> CSS. Each returns '' at its default. */
TF.LAYOUT_VALUE_RULES = {
  chatWidth: (v) => {
    if (!v) return '';
    // Twitch keeps the column at zero width, slides a 34rem panel in with a transform, and sizes the player and the page
    // content around it. All of them have to follow the new width, or an empty strip stays next to the chat.
    // Chat hidden by the viewer keeps Twitch's own layout: the --expanded and --with-chat classes are gone then.
    return `
    body { --untwitch-chat-width: ${v / 10}rem; }
    .chat-shell__expanded { min-width: unset !important; }
    .right-column--beside .channel-root__right-column { width: var(--untwitch-chat-width) !important; }
    .right-column--beside:not(.right-column--theatre) .channel-root__right-column--expanded {
      transform: translateX(calc(-1 * var(--untwitch-chat-width))) translateZ(0) !important;
    }
    .channel-root__info--with-chat .channel-info-content, .channel-root__player--with-chat,
    .channel-root--watch-chat + .persistent-player:not(.persistent-player--theatre) {
      width: calc(100% - var(--untwitch-chat-width)) !important;
    }
    .channel-root--watch-chat .channel-root__info--with-chat {
      margin-top: min(calc((100% - var(--untwitch-chat-width)) * .5625), calc(100vh - 16rem)) !important;
    }
    .right-column--theatre.right-column--beside:not(.right-column--collapsed) { width: var(--untwitch-chat-width) !important; }
    .persistent-player--theatre:not([style*="width: 100%"]):not([style*="width: 100vw"]) {
      width: calc(100% - var(--untwitch-chat-width)) !important;
    }
    .reward-center__content { width: calc(var(--untwitch-chat-width) - 2rem) !important; }`;
  },
  chatFontSize: (v) => {
    const size = TF.CHAT_FONT_SIZES[v];
    if (!size) return '';
    return `
    .chat-list, .chat-list--default, .chat-list--other, .video-chat__message-list-wrapper, .whispers-thread__content {
      font-size: ${size} !important; line-height: 1.5 !important;
    }
    div[data-a-target="chat-input"], div[data-a-target="video-chat-input"] { font-size: ${size} !important; }`;
  },
  siteFont: (v) => {
    if (v === 'default') return '';
    const family = v === 'arial' ? 'Arial, Helvetica, sans-serif' : 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    return `html body { font-family: ${family} !important; --font-base: ${family} !important; --font-display: ${family} !important; }`;
  },
};

/** Build the full CSS text for a settings object. Pure function (unit-tested). */
TF.buildLayoutCss = function buildLayoutCss(s) {
  const parts = [];
  for (const [key, css] of Object.entries(TF.LAYOUT_RULES)) {
    if (s[key]) parts.push(`/* ${key} */\n    ${css}`);
  }
  for (const [key, rule] of Object.entries(TF.LAYOUT_VALUE_RULES)) {
    const css = rule(s[key]);
    if (css) parts.push(`/* ${key} */${css}`);
  }
  if (TF.hasBlocks(s)) parts.push(`/* blocked */\n    ${TF.hide('[data-untwitch-blocked]')}`);
  return parts.join('\n');
};

/** Apply the settings in effect here. `preview` overrides some of them without saving (chat width slider). */
TF.applyLayout = function applyLayout(preview = {}) {
  TF.injectStyle('untwitch-layout', TF.buildLayoutCss({ ...TF.effective(), ...preview }));
  // Its own element, so a mistake in custom CSS can't break the built-in rules.
  if (TF.settings.customCss || document.getElementById('untwitch-custom')) TF.injectStyle('untwitch-custom', TF.settings.customCss);
};

/* features.js: small JS behaviors that CSS can't do (redirects, clicks, autoplay, volume, tagging rows and cards). */

TF.HOME_TARGETS = Object.freeze({ following: '/directory/following', browse: '/directory' });

/** Where should a page be redirected? Returns a path or null. Pure (unit-tested). */
TF.redirectFor = function redirectFor(pathname, search, s) {
  const target = TF.HOME_TARGETS[s.homeRedirect];
  if (target && TF.routeFor(pathname).name === 'home' && !search) return target;
  return TF.sortRedirect(pathname, search, s.directorySort);
};

/** Directory pages whose live-channel grid Twitch sorts with ?sort=: a category, and Browse > Live channels. */
TF.SORTABLE_PATH = /^\/directory\/(all|(category|game)\/[^/]+)\/?$/i;

/**
 * Force a default sort order (like FrankerFaceZ's "Force Default Sorting"). Only when the URL has no sort yet, so
 * picking another order from Twitch's dropdown still works. Pure (unit-tested).
 */
TF.sortRedirect = function sortRedirect(pathname, search, mode) {
  if (!mode || mode === 'off' || !TF.SORTABLE_PATH.test(pathname)) return null;
  const params = new URLSearchParams(search);
  if (params.has('sort')) return null;
  params.set('sort', mode);
  return `${pathname}?${params}`;
};

/** Selectors for elements the features click. Kept together so a Twitch rename is a one-line fix. */
TF.SEL = Object.freeze({
  // The live player's theatre button has no data-a-target; its label is translated but always ends in "(alt+t)".
  theatreButton: 'button[data-a-target="player-theatre-mode-button"], button[aria-label*="alt+t" i]',
  theatreActive: '.persistent-player--theatre, .channel-page__video-player--theatre-mode, .video-player--theatre',
  matureGate: [
    'button[data-a-target="content-classification-gate-overlay-start-watching-button"]',
    'button[data-a-target="player-overlay-mature-accept"]',
  ].join(','),
  claimBonus: '.community-points-summary .claimable-bonus__icon, .community-points-summary button[aria-label="Claim Bonus"]',
  homeVideos: '.front-page-carousel video, [data-a-target="front-page-carousel"] video, .root-scrollable__wrapper video',
  player: '.video-player',
  volume: 'input[data-a-target="player-volume-slider"]',
  playerMenus: '[role="menu"], [role="dialog"], [data-a-target="player-settings-menu"]',
  followedHeader: '.followed-side-nav-header',
  showMore: 'button[data-a-target="side-nav-show-more-button"]',
  offlineCard: '.side-nav-card__avatar--offline',
  main: 'main.twilight-main, main',
});

/** Which kind of front-page shelf a link target is. Pure (unit-tested). */
TF.linkKind = function linkKind(href) {
  let url;
  try { url = new URL(href, 'https://www.twitch.tv/'); } catch (_) { return ''; }
  if (url.hostname === 'clips.twitch.tv' || /\/clip\//.test(url.pathname)) return 'clips';
  const route = TF.routeFor(url.pathname);
  if (route.name === 'video') return 'videos';
  if (/^\/directory\/(category|game)\//i.test(url.pathname)) return 'categories';
  if (route.name === 'channel') return 'live';
  return '';
};

/**
 * Classify a shelf by its thumbnail links (links that wrap an image), so it works in every UI language.
 * Avatars link to channels on every kind of card, so the more specific kinds win: videos > clips > categories > live.
 */
TF.shelfKind = function shelfKind(shelf) {
  const kinds = new Set();
  for (const a of shelf.querySelectorAll('a[href]')) {
    if (a.querySelector('img')) kinds.add(TF.linkKind(a.getAttribute('href')));
  }
  return ['videos', 'clips', 'categories', 'live'].find((k) => kinds.has(k)) || '';
};

/**
 * Front-page shelves. Rows are the children of the shallowest element (inside the front page's main content) that has
 * at least two children with a heading. Card titles are headings too, so the shallowest match is the row list, not a
 * card grid. Returns [row, kind] pairs. Pure DOM read (unit-tested against the live page structure).
 */
TF.findShelves = function findShelves(root) {
  const main = root.querySelector('[data-a-target="front-page-main-content"]') || root;
  const hasHeading = (el) => !!el.querySelector('h2, h3');
  let list = null;
  for (const el of [main, ...main.querySelectorAll('*')]) {
    if ([...el.children].filter(hasHeading).length >= 2) { list = el; break; }
  }
  if (!list) return [];
  return [...list.children].map((row) => [row, TF.shelfKind(row)]).filter(([, kind]) => kind);
};

/**
 * Rows of the Following page as [row, kind] pairs; kind is 'recommended', 'continue' or 'other'. A section is a header
 * row followed by rows without one, so a row keeps the kind of the last header. Titles are translated, so headers are
 * told apart by data-a-target; the recommended one is the only header without it. Pure DOM read (unit-tested).
 */
TF.findFollowingRows = function findFollowingRows(root) {
  const anchor = root.querySelector('[data-a-target="live-channels-header"], [data-a-target="followed-videos-header"]');
  const main = anchor && anchor.closest('.skip-to-target');
  const list = main && main.firstElementChild;
  if (!list) return [];
  let kind = 'other';
  return [...list.children].map((row) => {
    const title = row.querySelector('h2.tw-title, h3.tw-title');
    if (title) {
      const target = title.getAttribute('data-a-target');
      kind = target === 'followed-videos-continue-watching-header' ? 'continue' : target ? 'other' : 'recommended';
    }
    return [row, kind];
  });
};

/** What a stream or category card shows, as TF.blockKey values. Pure DOM read (unit-tested). */
TF.cardInfo = function cardInfo(card) {
  const info = { channels: new Set(), categories: new Set(), tags: new Set() };
  for (const a of card.querySelectorAll('a[href]')) {
    let path;
    try { path = decodeURIComponent(new URL(a.getAttribute('href'), 'https://www.twitch.tv/').pathname); } catch (_) { continue; }
    const category = /^\/directory\/(?:category|game)\/([^/]+)/i.exec(path);
    if (category) {
      info.categories.add(TF.blockKey(category[1]));
      if (a.textContent.trim()) info.categories.add(TF.blockKey(a.textContent));
    } else {
      const { channel } = TF.routeFor(path);
      if (channel) info.channels.add(TF.blockKey(channel));
    }
  }
  if (card.matches('.game-card')) {
    const title = card.querySelector('h2, h3');
    if (title) info.categories.add(TF.blockKey(title.textContent));
  }
  for (const tag of card.querySelectorAll('.tw-tag')) info.tags.add(TF.blockKey(tag.textContent));
  return info;
};

/** The grid cell around a card: the outermost wrapper that holds nothing else. Hiding it leaves no gap. */
TF.cardCell = function cardCell(card) {
  let cell = card;
  for (let i = 0; i < 8; i++) {
    const parent = cell.parentElement;
    if (!parent || parent.children.length > 1 || parent.matches('.tw-tower, section, main, body')) break;
    cell = parent;
  }
  return cell;
};

TF.hasBlocks = (s) => s.blockedCategories.length + s.blockedChannels.length + s.blockedTags.length > 0;

TF.features = {
  /** Page (channel or VOD) we already applied theatre mode to, so a manual exit sticks while you stay on it. */
  theatreFor: '',

  /**
   * Go to the preferred page. While the site is loading, a plain replace is cheapest. Once Twitch is running, its
   * own router switches pages, which keeps the mini player and avoids downloading the site again.
   */
  redirect({ booting = false } = {}) {
    const target = TF.redirectFor(location.pathname, location.search, TF.settings);
    if (!target) return false;
    if (booting) { location.replace(target); return true; }
    const wasHome = TF.route.name === 'home';
    TF.softReplace(target);
    // If the router ignored us, the front page is still there: fall back to a normal load.
    if (wasHome) {
      setTimeout(() => {
        if (location.pathname === target && document.querySelector('[data-a-target="front-page-main-content"]')) location.replace(target);
      }, 3000);
    }
    return true;
  },

  /** Run fn every `every` ms until it returns true or `timeout` passes. Returns a cancel function. */
  until(fn, { every = 250, timeout = 15000 } = {}) {
    const started = Date.now();
    const timer = setInterval(() => {
      let done = false;
      try { done = fn(); } catch (e) { console.error(`[${TF.NAME}]`, e); done = true; }
      if (done || Date.now() - started > timeout) clearInterval(timer);
    }, every);
    return () => clearInterval(timer);
  },

  /** Identifies the page theatre mode applies to: a channel, or one past broadcast. '' elsewhere. */
  theatreKey() {
    if (TF.route.name === 'channel') return TF.route.channel;
    return TF.route.name === 'video' && /\/(?:videos|video|v)\/\d+/.test(location.pathname) ? location.pathname : '';
  },

  /** Theatre mode once per visit. Returns true once handled (or not applicable). */
  applyTheatre() {
    const key = this.theatreKey();
    if (!TF.effective().autoTheatre || !key || this.theatreFor === key) return true;
    const btn = document.querySelector(TF.SEL.theatreButton);
    if (!btn) return false; // player not rendered yet
    const active = !!document.querySelector(TF.SEL.theatreActive);
    if (!active) btn.click();
    this.theatreFor = key;
    return true;
  },

  /** Click "Start Watching" on the content-classification / mature-content gate. */
  skipMatureGate() {
    if (!TF.settings.skipMatureGate) return;
    const btn = document.querySelector(TF.SEL.matureGate);
    if (btn) btn.click();
  },

  /** Claim the channel-points bonus chest when it appears. */
  claimBonus() {
    if (!TF.effective().autoClaimBonus) return;
    const icon = document.querySelector(TF.SEL.claimBonus);
    const btn = icon && (icon.closest('button') || icon);
    if (btn) btn.click();
  },

  /** When you last clicked or pressed a key inside a front-page player: playback right after that is wanted. */
  playerUsedAt: -Infinity,

  /** Pause a front-page video that started by itself. */
  stopAutoplay(v) {
    if (TF.route.name !== 'home' || !(TF.settings.stopHomeAutoplay || TF.settings.hideHomeFeed)) return;
    if (!v.matches(TF.SEL.homeVideos) || v.closest('.persistent-player')) return; // the mini player you chose to keep
    if (performance.now() - this.playerUsedAt < 3000) return;
    if (!v.paused) v.pause();
  },

  /** Media events don't bubble but can be captured, so every start is caught, also when the carousel moves on. */
  watchAutoplay() {
    for (const type of ['play', 'playing']) {
      document.addEventListener(type, (e) => { if (e.target instanceof HTMLVideoElement) this.stopAutoplay(e.target); }, true);
    }
    for (const type of ['pointerdown', 'keydown']) {
      document.addEventListener(type, (e) => {
        if (e.isTrusted && e.target instanceof Element && e.target.closest(TF.SEL.player)) this.playerUsedAt = performance.now();
      }, true);
    }
  },

  stopHomeAutoplay() {
    for (const v of document.querySelectorAll(TF.SEL.homeVideos)) this.stopAutoplay(v);
  },

  /** Calm placeholder where the hidden front page used to be. */
  syncHomeNote() {
    const existing = document.getElementById('untwitch-home-note');
    const show = TF.settings.hideHomeFeed && TF.route.name === 'home';
    if (!show) { if (existing) existing.remove(); return true; }
    if (existing) return true;
    const wrapper = document.querySelector('.root-scrollable__wrapper') || document.querySelector(TF.SEL.main);
    if (!wrapper) return false;
    const link = (href, text) => TF.el('a', {
      href, text,
      style: 'color:var(--color-text-link,#a970ff);font-weight:600;text-decoration:none;margin:0 .8rem;',
    });
    wrapper.prepend(TF.el('div', {
      id: 'untwitch-home-note',
      style: 'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;min-height:60vh;'
        + 'font-size:1.6rem;color:var(--color-text-alt-2,#adadb8);text-align:center;padding:2rem;',
    }, [
      TF.el('div', { text: TF.t('Front page hidden.'), style: 'font-size:2rem;font-weight:600;color:var(--color-text-base,inherit);' }),
      TF.el('div', {}, [link('/directory/following', TF.t('Following')), link('/directory', TF.t('Browse')), link('/search', TF.t('Search'))]),
    ]));
    return true;
  },

  /**
   * Tag the Turbo upsell in the top bar for the hideTurboPromo rule. Its text changes ("Turbo", "Get Ad-Free") and is
   * translated, but it is the only text button on the right side without a label or a data-a-target of its own.
   */
  markTopNav() {
    const menu = document.querySelector('.top-nav__menu');
    if (!menu || !TF.settings.hideTurboPromo) return;
    const right = menu.lastElementChild;
    for (const el of menu.querySelectorAll('a, button')) {
      if (el.id === 'untw-gear' || el.hasAttribute('data-untwitch-turbo')) continue;
      const text = el.textContent.trim();
      const unnamed = el.matches('button:not([data-a-target]):not([aria-label])') && right.contains(el)
        && !el.closest('[role="dialog"], [role="menu"], [data-a-target="user-menu"]');
      if ((text && unnamed) || /\bturbo\b/i.test(text) || /\/turbo\b/.test(el.getAttribute('href') || '')) {
        el.setAttribute('data-untwitch-turbo', '');
      }
    }
  },

  /** Tag front-page shelves with data-untwitch-shelf so the CSS rules can hide them per kind. */
  markShelves() {
    if (TF.route.name !== 'home') return;
    const root = document.querySelector('.root-scrollable__wrapper') || document.querySelector(TF.SEL.main);
    if (!root) return;
    for (const [el, kind] of TF.findShelves(root)) {
      if (el.dataset.untwitchShelf !== kind) el.dataset.untwitchShelf = kind;
    }
  },

  /** Tag Following page rows with data-untwitch-follow so the CSS rules can hide them per kind. */
  markFollowingRows() {
    for (const [el, kind] of TF.findFollowingRows(document)) {
      if (el.dataset.untwitchFollow !== kind) el.dataset.untwitchFollow = kind;
    }
  },

  /** Tag cards of blocked categories, channels and tags. Twitch reuses card elements, so tags are also removed. */
  markBlocked() {
    const s = TF.settings;
    const sets = [['categories', s.blockedCategories], ['channels', s.blockedChannels], ['tags', s.blockedTags]]
      .map(([kind, names]) => [kind, names.map(TF.blockKey)]);
    const blocked = new Set();
    for (const card of document.querySelectorAll('main article, main .game-card')) {
      const info = TF.cardInfo(card);
      if (sets.some(([kind, names]) => names.some((n) => info[kind].has(n)))) blocked.add(TF.cardCell(card));
    }
    for (const el of document.querySelectorAll('[data-untwitch-blocked]')) if (!blocked.has(el)) el.removeAttribute('data-untwitch-blocked');
    for (const el of blocked) el.setAttribute('data-untwitch-blocked', '');
  },

  /** Taggers the current page needs with the current settings. */
  pageMarkers() {
    const s = TF.settings;
    const { name } = TF.route;
    const out = [];
    if (name === 'home' && (s.hideHomeLiveRecs || s.hideHomeCategoryRecs || s.hideHomeContinueWatching || s.hideHomeClips)) {
      out.push(() => this.markShelves());
    }
    if (name === 'following' && (s.hideFollowingRecs || s.hideFollowingContinue)) out.push(() => this.markFollowingRows());
    if (['home', 'directory'].includes(name) && TF.hasBlocks(s)) out.push(() => this.markBlocked());
    return out;
  },

  /** Rows and cards load lazily as you scroll; re-tag (batched per frame), only while some option needs it. */
  pageObserver: null,
  watchPage() {
    if (this.pageObserver) { this.pageObserver.disconnect(); this.pageObserver = null; }
    const markers = this.pageMarkers();
    if (!markers.length || !document.body) return;
    const run = () => { for (const mark of markers) mark(); };
    let queued = false;
    const observer = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; if (this.pageObserver === observer) run(); });
    });
    this.pageObserver = observer;
    observer.observe(document.body, { childList: true, subtree: true });
    run();
  },

  /**
   * Expand the followed list until every live channel shows. Live channels come first, so an offline one in the list
   * means the rest is offline too. Returns true when there is nothing (more) to expand.
   */
  followClicks: 0,
  expandFollows() {
    if (!TF.settings.expandFollows || this.followClicks >= 50) return true;
    const header = document.querySelector(TF.SEL.followedHeader);
    const section = header && header.closest('.side-nav-section');
    if (!section) return false; // sidebar not rendered yet, or collapsed
    const more = section.querySelector(TF.SEL.showMore);
    if (!more || section.querySelector(TF.SEL.offlineCard)) return true;
    this.followClicks += 1;
    more.click();
    return false;
  },

  /** Last channel page seen, to return to when a raid takes you away. */
  lastChannel: '',

  /** Twitch marks raid redirects with ?referrer=raid. Go back when one moved you off a channel. */
  blockRaid() {
    const from = this.lastChannel;
    const { name, channel } = TF.route;
    this.lastChannel = name === 'channel' ? channel : '';
    if (!TF.settings.blockRaids || !from || !channel || channel === from) return false;
    if (new URLSearchParams(location.search).get('referrer') !== 'raid') return false;
    history.back();
    return true;
  },

  /** Volume by mouse wheel over the player, through Twitch's own slider so the volume is remembered. */
  onWheel(e) {
    const mode = TF.settings.wheelVolume;
    if (mode === 'off' || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey !== (mode === 'shift')) return;
    const player = e.target instanceof Element && e.target.closest(TF.SEL.player);
    if (!player || e.target.closest(TF.SEL.playerMenus)) return;
    const slider = player.querySelector(TF.SEL.volume);
    const delta = e.deltaY || e.deltaX; // browsers turn Shift+wheel into horizontal scrolling
    if (!slider || !delta) return;
    e.preventDefault();
    e.stopPropagation();
    const value = Math.min(1, Math.max(0, Number(slider.value) - Math.sign(delta) * 0.05)).toFixed(2);
    // The prototype's setter, so React sees the change as typed by the user.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(slider, value);
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    this.showVolume(player, Math.round(value * 100));
  },

  volumeTimer: 0,
  showVolume(player, percent) {
    let note = document.getElementById('untwitch-volume');
    if (!note || !player.contains(note)) {
      if (note) note.remove();
      note = TF.el('div', {
        id: 'untwitch-volume',
        style: 'position:absolute;top:12%;left:50%;transform:translateX(-50%);z-index:10;pointer-events:none;padding:.4rem 1.2rem;'
          + 'border-radius:.6rem;background:rgba(0,0,0,.7);color:#fff;font-size:1.8rem;font-weight:600;',
      });
      player.append(note);
    }
    note.textContent = `${percent}%`;
    clearTimeout(this.volumeTimer);
    this.volumeTimer = setTimeout(() => note.remove(), 900);
  },

  /** A non-passive wheel listener slows scrolling down, so it exists only while the option is on. */
  wheelHandler: null,
  syncWheel() {
    const on = TF.settings.wheelVolume !== 'off';
    if (on === !!this.wheelHandler) return;
    if (on) {
      this.wheelHandler = (e) => this.onWheel(e);
      document.addEventListener('wheel', this.wheelHandler, { capture: true, passive: false });
    } else {
      document.removeEventListener('wheel', this.wheelHandler, { capture: true });
      this.wheelHandler = null;
    }
  },

  stopTimers: [],

  onRoute() {
    if (this.blockRaid() || this.redirect()) return;
    if (this.theatreFor && this.theatreKey() !== this.theatreFor) this.theatreFor = ''; // left it: the next visit counts again
    this.refresh();
  },

  /** Apply the current settings to the current page. */
  refresh() {
    for (const stop of this.stopTimers) stop();
    this.watchPage();
    this.markTopNav();
    this.syncWheel();
    this.stopHomeAutoplay();
    this.stopTimers = [
      this.until(() => this.applyTheatre()),
      this.until(() => this.syncHomeNote()),
      this.until(() => this.expandFollows()),
    ];
  },

  init() {
    if (this.redirect({ booting: true })) return;
    this.watchAutoplay();
    TF.onNavigate(() => this.onRoute());
    let theatreWas = TF.effective().autoTheatre;
    TF.onNavigate(() => { theatreWas = TF.effective().autoTheatre; });
    TF.onSettings(() => {
      const theatre = TF.effective().autoTheatre;
      if (theatre && !theatreWas) this.theatreFor = ''; // just switched on: apply to the current channel
      theatreWas = theatre;
      this.refresh(); // no redirects here: a new choice must not move the tabs you have open
    });
    setInterval(() => this.skipMatureGate(), 1000);
    setInterval(() => this.claimBonus(), 5000);
    setInterval(() => { this.markTopNav(); this.expandFollows(); }, 2000); // the top bar re-renders (login, theme, promos) without navigation
  },
};

/* presets.js: one-click declutter levels, and settings backups. */

/** Settings a preset never touches: behaviors, chat sizing, look and menu preferences are personal choices. */
TF.PRESET_KEEP = Object.freeze(['homeRedirect', 'directorySort', 'stopHomeAutoplay', 'autoTheatre', 'skipMatureGate', 'autoClaimBonus',
  'expandFollows', 'blockRaids', 'wheelVolume', 'blockedCategories', 'blockedChannels', 'blockedTags', 'channelOverrides',
  'hideSideNav', 'hideChatMessages', 'chatWidth', 'chatFontSize', 'minimalNav', 'siteFont', 'squareAvatars', 'reduceAnimations', 'customCss',
  'panelTheme', 'navButton', 'floatingButton', 'hotkey', 'language']);

TF.PRESETS = Object.freeze({
  twitch: {
    label: 'Twitch default',
    desc: 'Show everything Twitch shows.',
    settings: { hideRecommendedChannels: false, hideStories: false, hidePrimeLoot: false },
  },
  balanced: {
    label: 'Balanced',
    desc: 'No recommendations or upsells. Everything you follow stays.',
    settings: {
      hideRecommendedChannels: true, hideStories: true, hidePrimeLoot: true, hideBits: true, hideLeaderboard: true,
      hideGiftButtons: true, hideCelebrations: true, hidePinnedHypeChat: true,
      hideHomeCarousel: true, hideHomeLiveRecs: true, hideHomeCategoryRecs: true, hideHomeClips: true, hideTurboPromo: true,
      hideFollowingStories: true, hideFollowingRecs: true, hideSaleBanners: true,
    },
  },
  focus: {
    label: 'Focus',
    desc: 'Only what you came for: no front page, counts or overlays.',
    settings: {
      hideHomeFeed: true, hideBrowseLink: true, hideViewerCounts: true, hideRecommendedChannels: true, hideStories: true,
      hideOfflineFollows: true, hidePrimeLoot: true, hideBits: true, hideExtensions: true, hidePanels: true,
      hideLeaderboard: true, hideGiftButtons: true, hideCelebrations: true, hideCommunityHighlights: true,
      hidePinnedHypeChat: true, hideTurboPromo: true, hideNotifications: true, hideWhispers: true, hideSideNavHeader: true,
      hideFollowingStories: true, hideFollowingRecs: true, hideFollowingContinue: true, hideSaleBanners: true,
    },
  },
});

/** Settings as a JSON backup. */
TF.exportSettings = () => JSON.stringify({ app: 'untwitch', version: TF.VERSION, settings: TF.settings }, null, 2);

/** Settings from a backup, or null when the text isn't one. Unknown or invalid values fall back to defaults. Pure (unit-tested). */
TF.parseBackup = function parseBackup(text) {
  try {
    const data = JSON.parse(text);
    if (data.app !== 'untwitch' || !data.settings || typeof data.settings !== 'object') return null;
    return TF.normalizeSettings(data.settings);
  } catch (_) { return null; }
};

/** Name of the preset the settings currently match, or ''. Pure (unit-tested). */
TF.activePreset = function activePreset(current) {
  const same = (a, b) => Object.keys(TF.DEFAULTS).every((k) => TF.PRESET_KEEP.includes(k) || a[k] === b[k]);
  for (const name of Object.keys(TF.PRESETS)) {
    if (same(TF.presetSettings(name, current), current)) return name;
  }
  return '';
};

/** Settings after applying a preset: non-kept settings reset to defaults, then the preset on top. Pure (unit-tested). */
TF.presetSettings = function presetSettings(name, current) {
  const preset = TF.PRESETS[name];
  if (!preset) return TF.normalizeSettings(current);
  const out = { ...TF.DEFAULTS };
  for (const key of TF.PRESET_KEEP) out[key] = current[key];
  return TF.normalizeSettings({ ...out, ...preset.settings });
};

/* i18n.js: menu language. English strings are the keys; a missing translation falls back to English. */

/** Menu language in effect: 'auto' follows Twitch's interface language (<html lang>), then the browser's. */
TF.lang = function lang() {
  if (TF.settings.language !== 'auto') return TF.settings.language;
  return /^pt\b/i.test(document.documentElement?.lang || navigator.language) ? 'pt' : 'en';
};

TF.t = (text) => (TF.lang() === 'pt' && TF.PT[text]) || text;

TF.PT = Object.freeze({
  // Sections and groups
  'Hide': 'Ocultar', 'Behavior': 'Comportamento', 'Chat': 'Chat', 'Look': 'Aparência', 'Block': 'Bloquear', 'Channels': 'Canais',
  'Menu': 'Menu', 'Presets': 'Predefinições', 'Home and browse': 'Início e Procurar', 'Following page': 'Página Seguindo',
  'Sidebar and top bar': 'Barra lateral e superior', 'Channel and player': 'Canal e player',
  // Quick view
  'Hide in home and browse': 'Ocultar no Início e em Procurar', 'Hide in sidebar and top bar': 'Ocultar nas barras lateral e superior',
  'Hide in channel, player and chat': 'Ocultar no canal, player e chat', '1 hidden': '1 oculto', '{n} hidden': '{n} ocultos',
  // Home and browse
  'Whole front page': 'Página inicial inteira', 'Everything below the top bar on twitch.tv/': 'Tudo abaixo da barra superior em twitch.tv/',
  'Featured stream carousel': 'Carrossel de transmissões em destaque',
  'Recommended streams': 'Transmissões recomendadas', 'Live recs': 'Lives sugeridas', 'Recommended live channels': 'Canais ao vivo recomendados',
  '"Live channels we think you’ll like" and similar rows': '"Canais ao vivo que achamos que você vai gostar" e linhas parecidas',
  'Category recs': 'Categorias sugeridas', 'Recommended categories': 'Categorias recomendadas',
  '"Categories we think you’ll like"': '"Categorias que achamos que você vai gostar"',
  'Continue watching': 'Continuar vendo', 'Past broadcasts and highlights rows': 'Linhas de transmissões passadas e destaques',
  'Clips': 'Clipes', 'Clip rows': 'Linhas de clipes', 'Browse tab': 'Aba Procurar',
  'Viewer counts': 'Contagem de espectadores', 'Sidebar, stream cards and channel pages': 'Barra lateral, cartões e páginas de canal',
  // Following page
  'Following stories': 'Stories', 'Stories on the Following page': 'Stories na página Seguindo',
  'Following page recommendations': 'Recomendações na página Seguindo', 'Following recs': 'Recomendados', 'Recommended channels on the Following page': 'Canais recomendados na página Seguindo',
  'Following videos': 'Continuar vendo', 'Continue watching on the Following page': 'Continuar assistindo na página Seguindo',
  // Sidebar and top bar
  'Whole sidebar': 'Barra lateral inteira', 'Recommended channels': 'Canais recomendados',
  'Your followed channels stay': 'Os canais que você segue continuam', 'Stories': 'Stories',
  'Offline follows': 'Seguidos offline', 'Offline followed channels': 'Canais seguidos offline',
  '"For you" sidebar title': 'Título "Para você" da barra lateral',
  'The collapse arrow stays': 'A seta de recolher continua', 'Prime Gaming loot': 'Recompensas do Prime Gaming',
  'Get Bits buttons (diamond icon)': 'Botões de obter Bits (ícone de diamante)',
  'Top bar and the bits button in chat': 'Barra superior e o botão de bits no chat',
  'Whispers (private messages)': 'Sussurros (mensagens privadas)', 'Notifications inbox': 'Caixa de notificações',
  'Promotions': 'Promoções', 'Prime, Bits, Turbo': 'Prime, Bits, Turbo', 'Turbo offers': 'Ofertas do Turbo',
  'Discounts and the Turbo or "Get Ad-Free" button in the top bar': 'Descontos e o botão do Turbo ou "sem anúncios" na barra superior',
  // Channel and player
  'Extensions over the player': 'Extensões sobre o player', 'Extension overlays': 'Sobreposições de extensões',
  'Panels and overlays drawn over the player': 'Painéis e sobreposições desenhados sobre o player',
  'About and channel panels': 'Sobre e painéis do canal',
  'Everything under the stream info on a channel page': 'Tudo abaixo das informações da transmissão na página do canal',
  'Gift and cheer leaderboards': 'Rankings de presentes e cheers',
  'Gift sub buttons': 'Botões de presentear inscrição',
  'Celebration effects': 'Efeitos de celebração', 'Full-screen animations and seasonal banners': 'Animações em tela cheia e banners sazonais',
  'Sale banners': 'Banners de promoção',
  'Gift sub sales and leaderboards above chat and on channel pages': 'Promoções de inscrições e rankings acima do chat e nas páginas de canal',
  // Chat hides
  'Chat messages': 'Mensagens do chat',
  'The message box stays, so you can still talk': 'A caixa de mensagem continua, então você ainda pode conversar',
  'Hype train, poll and drop banners': 'Avisos de hype train, enquetes e drops', 'Highlight banners': 'Avisos de destaque',
  'Highlights stacked above chat, predictions included': 'Destaques empilhados acima do chat, incluindo palpites',
  'Pinned Hype Chats and recent events': 'Hype Chats fixados e eventos recentes',
  // Behavior
  'Opening twitch.tv goes to': 'Ao abrir twitch.tv, ir para', 'Front page': 'Página inicial', 'Following': 'Seguindo', 'Browse': 'Procurar',
  'Sort categories by': 'Ordenar categorias por',
  'Default order of live channels in a category; Twitch’s menu still changes it': 'Ordem padrão dos canais ao vivo em uma categoria; o menu da Twitch ainda pode mudá-la',
  'Twitch': 'Twitch', 'For you': 'Para você', 'Most viewers': 'Mais espectadores', 'Fewest': 'Menos', 'Newest': 'Recentes',
  'Stop autoplay': 'Sem autoplay', 'Stop front-page autoplay': 'Impedir reprodução automática na página inicial',
  'Featured streams play only when you press play': 'Transmissões em destaque só tocam quando você aperta o play',
  'Theatre mode by default': 'Modo teatro por padrão',
  'Channels and past broadcasts, once per visit; leaving it sticks': 'Canais e transmissões passadas, uma vez por visita; se você sair, ele não volta',
  'Volume with the mouse wheel': 'Volume com a roda do mouse', 'Scroll over the player': 'Role sobre o player',
  'Off': 'Desligado', 'On': 'Ligado', 'Wheel': 'Roda', 'Shift + wheel': 'Shift + roda',
  'Auto-expand followed channels': 'Expandir canais seguidos automaticamente', 'Expand follows': 'Expandir seguidos', 'Expand followed channels': 'Expandir canais seguidos',
  'Opens "Show More" until every live channel is listed': 'Abre "Mostrar mais" até listar todos os canais ao vivo',
  'Block raids': 'Bloquear raids', 'Don’t follow raids': 'Não seguir raids',
  'Returns to the channel you were watching when it raids another one': 'Volta ao canal que você assistia quando ele faz uma raid em outro',
  'Skip the mature content warning': 'Pular o aviso de conteúdo adulto',
  'Clicks "Start Watching" for you': 'Clica em "Começar a assistir" por você',
  'Claim bonus': 'Coletar bônus', 'Auto-claim channel points bonus': 'Coletar o bônus de pontos do canal automaticamente',
  // Chat and look
  'Chat width': 'Largura do chat', 'Chat text size': 'Tamanho do texto do chat', 'Default': 'Padrão', 'Small': 'Pequeno', 'Large': 'Grande', 'Huge': 'Enorme',
  'Minimal top bar': 'Barra superior mínima',
  'Slides away; hover the top edge to bring it back': 'Ela se esconde; passe o mouse no topo para trazê-la de volta',
  'Font': 'Fonte', 'System': 'Sistema', 'Arial': 'Arial', 'Square avatars': 'Avatares quadrados', 'Reduce animations': 'Reduzir animações',
  'Menus and pages switch instantly; the player is untouched': 'Menus e páginas trocam na hora; o player não muda',
  'Custom CSS': 'CSS personalizado',
  'Added after UnTwitch’s own styles. Only paste CSS you trust': 'Aplicado depois dos estilos do UnTwitch. Cole apenas CSS em que você confia',
  // Block
  'Blocked categories': 'Categorias bloqueadas', 'Hidden from Browse and the front page': 'Ocultas em Procurar e na página inicial',
  'Blocked channels': 'Canais bloqueados', 'Not blocked on Twitch itself, only hidden for you': 'Não são bloqueados na Twitch, apenas ocultos para você',
  'Blocked tags': 'Tags bloqueadas', 'As shown on stream cards': 'Como aparecem nos cartões das transmissões',
  'Add and press Enter, for example': 'Digite e aperte Enter, por exemplo', 'Remove': 'Remover',
  // Channels
  'Settings for one channel': 'Configurações de um canal',
  'Override the general settings where you want something different': 'Substituem as configurações gerais onde você quiser algo diferente',
  'General': 'Geral', 'No channel open': 'Nenhum canal aberto',
  'Open a channel to give it its own settings.': 'Abra um canal para dar a ele configurações próprias.',
  'Channels with their own settings': 'Canais com configurações próprias', 'settings removed.': 'configurações removidas.',
  // Menu
  'Menu theme': 'Tema do menu', 'Auto': 'Automático', 'Light': 'Claro', 'Dark': 'Escuro',
  'Menu button in the top bar': 'Botão do menu na barra superior',
  'Floating menu button': 'Botão flutuante do menu',
  'In the bottom left corner of every page, also in theatre mode': 'No canto inferior esquerdo de todas as páginas, também no modo teatro',
  'The keyboard shortcut and toolbar button always open this menu': 'O atalho de teclado e o botão da extensão sempre abrem este menu',
  'Keyboard shortcut': 'Atalho de teclado',
  'Click, then press Ctrl, Alt or Meta with a letter or number, or a function key': 'Clique e aperte Ctrl, Alt ou Meta com uma letra ou número, ou uma tecla de função',
  'Press keys…': 'Aperte as teclas…', 'Menu language': 'Idioma do menu', 'English': 'English', 'Português': 'Português',
  'Export settings': 'Exportar', 'Import settings': 'Importar', 'Settings imported.': 'Configurações importadas.',
  'That file is not an UnTwitch backup.': 'Este arquivo não é um backup do UnTwitch.',
  'Undo': 'Desfazer', 'Reset this section': 'Redefinir esta seção', 'Section reset.': 'Seção redefinida.',
  'Reset everything': 'Redefinir tudo', 'All settings reset.': 'Todas as configurações foram redefinidas.',
  'All settings': 'Todas as opções', 'Settings': 'Configurações', 'Search': 'Buscar', 'Search settings': 'Buscar opções',
  'Back (Esc)': 'Voltar (Esc)', 'Back': 'Voltar', 'Close': 'Fechar', 'Categories': 'Categorias', 'No settings match': 'Nenhuma opção corresponde a',
  // Presets
  'Twitch default': 'Padrão da Twitch', 'Show everything Twitch shows.': 'Mostra tudo o que a Twitch mostra.',
  'Balanced': 'Equilibrado', 'No recommendations or upsells. Everything you follow stays.': 'Sem recomendações nem ofertas. Tudo o que você segue continua.',
  'Focus': 'Foco', 'Only what you came for: no front page, counts or overlays.': 'Só o que você veio ver: sem página inicial, contagens ou sobreposições.',
  'Preset applied.': 'Predefinição aplicada.',
  'One click sets how much Twitch shows. Behavior, chat size, look and menu settings stay as they are.':
    'Um clique define quanto a Twitch mostra. Comportamento, tamanho do chat, aparência e menu continuam como estão.',
  'Front page hidden.': 'Página inicial oculta.',
});

/* settings-panel.js: the settings popover (UnTwitch icon in the top bar or the page's corner, the keyboard shortcut, the toolbar button, or the userscript menu).
 *
 * One compact popover with three levels: quick switches (TF.QUICK_GROUPS) -> "All settings"
 * category list -> one category's options, with a back button. Search covers every setting from any level.
 * Rendered inside a shadow root so Twitch's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

/** `alias`: earlier or related names, for search only. */
TF.SETTINGS_SCHEMA = [
  { section: 'Hide', icon: 'hide' },
  { heading: 'Home and browse' },
  { key: 'hideHomeFeed', label: 'Whole front page', desc: 'Everything below the top bar on twitch.tv/' },
  { key: 'hideHomeCarousel', label: 'Featured stream carousel' },
  { key: 'hideHomeLiveRecs', label: 'Recommended streams', desc: '"Live channels we think you\u2019ll like" and similar rows', alias: ['Live recs', 'Recommended live channels'] },
  { key: 'hideHomeCategoryRecs', label: 'Recommended categories', desc: '"Categories we think you\u2019ll like"', alias: ['Category recs'] },
  { key: 'hideHomeContinueWatching', label: 'Continue watching', desc: 'Past broadcasts and highlights rows' },
  { key: 'hideHomeClips', label: 'Clips', alias: ['Clip rows'] },
  { key: 'hideBrowseLink', label: 'Browse tab' },
  { key: 'hideViewerCounts', label: 'Viewer counts', desc: 'Sidebar, stream cards and channel pages' },
  { heading: 'Following page' },
  { key: 'hideFollowingStories', label: 'Stories on the Following page', alias: ['Following stories'] },
  { key: 'hideFollowingRecs', label: 'Following page recommendations', alias: ['Following recs', 'Recommended channels on the Following page'] },
  { key: 'hideFollowingContinue', label: 'Continue watching on the Following page', alias: ['Following videos'] },
  { heading: 'Sidebar and top bar' },
  { key: 'hideSideNav', label: 'Whole sidebar' },
  { key: 'hideRecommendedChannels', label: 'Recommended channels', desc: 'Your followed channels stay' },
  { key: 'hideStories', label: 'Stories' },
  { key: 'hideOfflineFollows', label: 'Offline followed channels', alias: ['Offline follows'] },
  { key: 'hideSideNavHeader', label: '"For you" sidebar title', desc: 'The collapse arrow stays' },
  { key: 'hidePrimeLoot', label: 'Prime Gaming loot', alias: ['Promotions'] },
  { key: 'hideBits', label: 'Get Bits buttons (diamond icon)', desc: 'Top bar and the bits button in chat', alias: ['Promotions'] },
  { key: 'hideWhispers', label: 'Whispers (private messages)' },
  { key: 'hideNotifications', label: 'Notifications inbox' },
  { key: 'hideTurboPromo', label: 'Turbo offers', desc: 'Discounts and the Turbo or "Get Ad-Free" button in the top bar', alias: ['Promotions'] },
  { heading: 'Channel and player' },
  { key: 'hideExtensions', label: 'Extensions over the player', desc: 'Panels and overlays drawn over the player', alias: ['Extension overlays'] },
  { key: 'hidePanels', label: 'About and channel panels', desc: 'Everything under the stream info on a channel page' },
  { key: 'hideLeaderboard', label: 'Gift and cheer leaderboards' },
  { key: 'hideGiftButtons', label: 'Gift sub buttons' },
  { key: 'hideCelebrations', label: 'Celebration effects', desc: 'Full-screen animations and seasonal banners' },
  { key: 'hideSaleBanners', label: 'Sale banners', desc: 'Gift sub sales and leaderboards above chat and on channel pages' },
  { heading: 'Chat' },
  { key: 'hideChatMessages', label: 'Chat messages', desc: 'The message box stays, so you can still talk' },
  { key: 'hideCommunityHighlights', label: 'Hype train, poll and drop banners', desc: 'Highlights stacked above chat, predictions included', alias: ['Highlight banners'] },
  { key: 'hidePinnedHypeChat', label: 'Pinned Hype Chats and recent events' },
  { section: 'Behavior', icon: 'player' },
  { key: 'homeRedirect', label: 'Opening twitch.tv goes to', type: 'select', options: [['off', 'Front page'], ['following', 'Following'], ['browse', 'Browse']] },
  { key: 'directorySort', label: 'Sort categories by', desc: 'Default order of live channels in a category; Twitch\u2019s menu still changes it',
    type: 'select', options: [['off', 'Twitch'], ['RELEVANCE', 'For you'], ['VIEWER_COUNT', 'Most viewers'], ['VIEWER_COUNT_ASC', 'Fewest'], ['RECENT', 'Newest']] },
  { key: 'stopHomeAutoplay', label: 'Stop front-page autoplay', desc: 'Featured streams play only when you press play', alias: ['Stop autoplay'] },
  { key: 'autoTheatre', label: 'Theatre mode by default', desc: 'Channels and past broadcasts, once per visit; leaving it sticks' },
  { key: 'wheelVolume', label: 'Volume with the mouse wheel', desc: 'Scroll over the player', type: 'select', options: [['off', 'Off'], ['wheel', 'Wheel'], ['shift', 'Shift + wheel']] },
  { key: 'expandFollows', label: 'Auto-expand followed channels', desc: 'Opens "Show More" until every live channel is listed', alias: ['Expand follows', 'Expand followed channels'] },
  { key: 'blockRaids', label: 'Don\u2019t follow raids', desc: 'Returns to the channel you were watching when it raids another one', alias: ['Block raids'] },
  { key: 'skipMatureGate', label: 'Skip the mature content warning', desc: 'Clicks "Start Watching" for you' },
  { key: 'autoClaimBonus', label: 'Auto-claim channel points bonus', alias: ['Claim bonus'] },
  { section: 'Chat', icon: 'chat' },
  { key: 'chatWidth', label: 'Chat width', type: 'range', step: 10 },
  { key: 'chatFontSize', label: 'Chat text size', type: 'select', options: [['default', 'Default'], ['small', 'Small'], ['large', 'Large'], ['huge', 'Huge']] },
  { section: 'Look', icon: 'look' },
  { key: 'minimalNav', label: 'Minimal top bar', desc: 'Slides away; hover the top edge to bring it back' },
  { key: 'siteFont', label: 'Font', type: 'select', options: [['default', 'Default'], ['system', 'System'], ['arial', 'Arial']] },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'reduceAnimations', label: 'Reduce animations', desc: 'Menus and pages switch instantly; the player is untouched' },
  { key: 'customCss', label: 'Custom CSS', desc: 'Added after UnTwitch\u2019s own styles. Only paste CSS you trust', type: 'text' },
  { section: 'Block', icon: 'block' },
  { key: 'blockedCategories', label: 'Blocked categories', desc: 'Hidden from Browse and the front page', type: 'list', placeholder: 'Just Chatting' },
  { key: 'blockedChannels', label: 'Blocked channels', desc: 'Not blocked on Twitch itself, only hidden for you', type: 'list', placeholder: 'channel_name' },
  { key: 'blockedTags', label: 'Blocked tags', desc: 'As shown on stream cards', type: 'list', placeholder: 'English' },
  { section: 'Channels', icon: 'channel' },
  { key: 'channelOverrides', label: 'Settings for one channel', desc: 'Override the general settings where you want something different', type: 'channels' },
  { section: 'Menu', icon: 'menu' },
  { key: 'panelTheme', label: 'Menu theme', type: 'select', options: [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] },
  { key: 'navButton', label: 'Menu button in the top bar', desc: 'The keyboard shortcut and toolbar button always open this menu' },
  { key: 'floatingButton', label: 'Floating menu button', desc: 'In the bottom left corner of every page, also in theatre mode' },
  { key: 'hotkey', label: 'Keyboard shortcut', desc: 'Click, then press Ctrl, Alt or Meta with a letter or number, or a function key', type: 'hotkey' },
  { key: 'language', label: 'Menu language', type: 'select', options: [['auto', 'Auto'], ['en', 'English'], ['pt', 'Portugu\u00EAs']] },
];

/**
 * Section icons: inline SVG drawn on a 24x24 grid with 2px round strokes (no asset files, no icon font).
 * Each entry is a list of [tag, attributes] children of the <svg>.
 */
TF.ICONS = {
  presets: [['path', { d: 'M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z' }],
    ['path', { d: 'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z' }]],
  hide: [['path', { d: 'M3 3l18 18' }],
    ['path', { d: 'M10.6 6.1A9.6 9.6 0 0 1 12 6c5 0 9 6 9 6a16.6 16.6 0 0 1-2.6 3.2' }],
    ['path', { d: 'M6.5 7.6C4.2 9.2 3 12 3 12s4 6 9 6a8.9 8.9 0 0 0 4.4-1.2' }],
    ['path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2' }]],
  player: [['rect', { x: '2', y: '5', width: '20', height: '14', rx: '3' }], ['path', { d: 'M10 9.2v5.6l4.6-2.8z' }]],
  chat: [['path', { d: 'M4 5h16v11H9l-5 4z' }], ['path', { d: 'M8 9.5h8M8 12.5h5' }]],
  look: [['path', { d: 'M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.8 17 3 12 3z' }],
    ['circle', { cx: '7.5', cy: '11', r: '1.2' }], ['circle', { cx: '10.5', cy: '7', r: '1.2' }], ['circle', { cx: '15.5', cy: '7.5', r: '1.2' }]],
  menu: [['path', { d: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1' }],
    ['circle', { cx: '15', cy: '6', r: '2' }], ['circle', { cx: '9', cy: '12', r: '2' }], ['circle', { cx: '17', cy: '18', r: '2' }]],
  block: [['circle', { cx: '12', cy: '12', r: '9' }], ['path', { d: 'M5.6 5.6l12.8 12.8' }]],
  channel: [['circle', { cx: '12', cy: '8', r: '4' }], ['path', { d: 'M4 21a8 8 0 0 1 16 0' }]],
  close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
  back: [['path', { d: 'M15 5l-7 7 7 7' }]],
  chevron: [['path', { d: 'M9 5l7 7-7 7' }]],
};

/** Build an inline SVG icon from TF.ICONS. */
TF.icon = function icon(name, size = 20) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const attrs = { viewBox: '0 0 24 24', width: String(size), height: String(size), fill: 'none', stroke: 'currentColor',
    'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
  for (const [k, v] of Object.entries(attrs)) svg.setAttribute(k, v);
  for (const [tag, a] of TF.ICONS[name] || []) {
    const child = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(a)) child.setAttribute(k, v);
    svg.append(child);
  }
  return svg;
};

/**
 * Schema grouped as [{ section, icon, fields: [...], groups: [{ heading, fields }] }].
 * `fields` is flat (search, reset); `groups` keeps optional sub-headings for display ('' = no heading).
 */
TF.schemaSections = function schemaSections() {
  const out = [];
  for (const f of TF.SETTINGS_SCHEMA) {
    if (f.section) { out.push({ section: f.section, icon: f.icon, fields: [], groups: [{ heading: '', fields: [] }] }); continue; }
    const cur = out[out.length - 1];
    if (f.heading) { cur.groups.push({ heading: f.heading, fields: [] }); continue; }
    cur.fields.push(f);
    cur.groups[cur.groups.length - 1].fields.push(f);
  }
  for (const s of out) s.groups = s.groups.filter((g) => g.fields.length);
  return out;
};

/** Resolve the menu theme: 'auto' follows Twitch's own dark mode (html.tw-root--theme-dark). */
TF.panelThemeFor = (setting, doc = document) =>
  setting === 'auto' ? (doc.documentElement.classList.contains('tw-root--theme-dark') ? 'dark' : 'light') : setting;

/** Color tokens for the popover; `data-theme="dark"` on the element switches them. */
TF.themeCss = (sel) => `
  ${sel} {
    --bg: #ffffff; --bg2: #f6f6f8; --bg3: #ececf0; --fg: #111114; --fg2: #5c5c66; --line: #e2e2e8;
    --accent: #9147ff; --fill: #9147ff; --focus: #3b82f6; --shadow: 0 24px 64px rgba(0, 0, 0, .28);
  }
  ${sel}[data-theme="dark"] {
    --bg: #18181b; --bg2: #202024; --bg3: #2b2b31; --fg: #f2f2f5; --fg2: #a1a1ab; --line: #34343b;
    --accent: #a970ff; --shadow: 0 24px 64px rgba(0, 0, 0, .6);
  }`;

/** Switch and segmented-select styles, for the popover (TF.panel.renderControl builds them). */
TF.CONTROLS_CSS = `
  .switch { appearance: none; -webkit-appearance: none; position: relative; flex: none; width: 40px; height: 22px; margin: 0;
    border-radius: 11px; background: var(--bg3); border: 1px solid var(--line); cursor: pointer; transition: background .15s; }
  .switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
    background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .35); transition: transform .15s; }
  .switch:checked { background: var(--fill); border-color: var(--fill); }
  .switch:checked::after { transform: translateX(18px); }
  .switch:indeterminate { background: color-mix(in srgb, var(--fill) 50%, var(--bg3)); border-color: var(--fill); }
  .switch:indeterminate::after { top: 8px; left: 12px; width: 14px; height: 4px; border-radius: 2px; }
  .seg { display: inline-flex; flex: none; background: var(--bg3); border-radius: 10px; padding: 3px; gap: 2px; }
  .seg button { border: 0; background: transparent; color: var(--fg2); font: inherit; font-size: 13px; padding: 5px 11px;
    border-radius: 8px; cursor: pointer; white-space: nowrap; }
  .seg button[aria-checked="true"] { background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: 0 1px 3px rgba(0, 0, 0, .15); }
`;


/** One quick switch for several settings. Each keeps its own switch in All settings. */
TF.QUICK_COMBINED = Object.freeze({
  promotions: { label: 'Promotions', hint: 'Prime, Bits, Turbo', keys: ['hidePrimeLoot', 'hideBits', 'hideTurboPromo'] },
});

/**
 * The quick view: everyday options only, by setting key or TF.QUICK_COMBINED name. In `hides` groups a switch that is
 * on means "hidden", and the title counts them.
 */
TF.QUICK_GROUPS = Object.freeze([
  { heading: 'Hide in home and browse', hides: true, items: ['hideHomeFeed', 'hideHomeLiveRecs', 'hideHomeCategoryRecs',
    'hideHomeContinueWatching', 'hideHomeClips', 'hideFollowingRecs', 'hideViewerCounts'] },
  { heading: 'Hide in sidebar and top bar', hides: true, items: ['hideRecommendedChannels', 'hideStories', 'hideOfflineFollows',
    'hideWhispers', 'promotions'] },
  { heading: 'Hide in channel, player and chat', hides: true, items: ['hideExtensions', 'hideLeaderboard', 'hideGiftButtons',
    'hideCelebrations', 'hideChatMessages'] },
  { heading: 'Behavior', hides: false, items: ['stopHomeAutoplay', 'autoTheatre', 'expandFollows'] },
]);

/** TF.QUICK_GROUPS with each item resolved to { key, label, desc, hint, keys }. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const resolve = (key) => {
    if (TF.QUICK_COMBINED[key]) return { key, ...TF.QUICK_COMBINED[key] };
    const { label, desc } = TF.SETTINGS_SCHEMA.find((f) => f.key === key);
    return { key, label, desc, keys: [key] };
  };
  return TF.QUICK_GROUPS.map((g) => ({ ...g, items: g.items.map(resolve) }));
};

/** State of a quick switch: 'on', 'off', or 'mixed' when its settings differ. Pure (unit-tested). */
TF.quickState = function quickState(item, s) {
  const on = item.keys.filter((k) => s[k]).length;
  return on === 0 ? 'off' : on === item.keys.length ? 'on' : 'mixed';
};

TF.PANEL_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  ${TF.themeCss('.panel')}
  .panel {
    position: fixed; top: 58px; right: 16px; z-index: 2147483000; width: min(600px, calc(100vw - 32px));
    max-height: calc(100vh - 72px); display: flex; flex-direction: column; overflow: hidden;
    background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow);
    font: 13px/1.4 Inter, Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: pop .1s ease-out;
  }
  .panel.corner { top: auto; right: auto; bottom: 124px; left: 16px; max-height: calc(100vh - 140px); }
  @keyframes pop { from { opacity: 0; transform: translateY(-4px); } }
  header { display: flex; align-items: center; gap: 8px; padding: 8px; border-bottom: 1px solid var(--line); }
  .logo { width: 22px; height: 22px; flex: none; margin-left: 6px; user-select: none; }
  h1 { font-size: 14px; font-weight: 600; margin: 0 4px 0 0; white-space: nowrap; }
  .search { flex: 1; min-width: 60px; height: 30px; padding: 0 12px; border-radius: 15px; border: 1px solid var(--line);
    background: var(--bg2); color: var(--fg); font: inherit; }
  .search::placeholder { color: var(--fg2); }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 5px 12px;
    border-radius: 15px; cursor: pointer; white-space: nowrap; }
  .btn:hover { background: var(--bg3); }
  .icon-btn { width: 30px; height: 30px; flex: none; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    cursor: pointer; display: grid; place-items: center; }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  svg { display: block; }
  main { overflow-y: auto; padding: 2px 14px 12px; }
  h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 12px 0 2px; }
  .group { margin-top: 14px; }
  .group h2 { margin: 0 0 4px; }
  .count { margin-left: 4px; color: var(--accent); text-transform: none; letter-spacing: 0; }
  .quick { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr)); column-gap: 28px; }
  .toggle { display: flex; align-items: center; gap: 12px; min-height: 30px; }
  .toggle label { flex: 1; min-width: 0; padding: 4px 0; font-weight: 500; cursor: pointer; }
  .toggle .hint { margin-left: 6px; color: var(--fg2); font-size: 12px; font-weight: 400; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 8px 0; border-bottom: 1px solid var(--line); }
  .list .row:last-child { border-bottom: 0; }
  .label { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
  .desc { color: var(--fg2); font-size: 12px; }
  .empty { color: var(--fg2); padding: 20px 0; text-align: center; }
  .cats { display: flex; flex-direction: column; gap: 2px; margin-top: 8px; }
  .cat { display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 10px; border: 0; border-radius: 10px;
    background: transparent; color: var(--fg); font: inherit; text-align: left; cursor: pointer; }
  .cat:hover { background: var(--bg2); }
  .cat .ico { width: 32px; height: 32px; flex: none; border-radius: 8px; display: grid; place-items: center; background: var(--bg2); color: var(--accent); }
  .cat .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .cat .txt span { color: var(--fg2); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cat .chev { color: var(--fg2); flex: none; }
  ${TF.CONTROLS_CSS}
  .seg button { font-size: 12px; padding: 4px 9px; }
  .presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; margin-top: 8px; }
  .preset { text-align: left; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); border-radius: 10px;
    padding: 10px 12px; font: inherit; cursor: pointer; }
  .preset:hover { border-color: var(--fg2); }
  .preset b { display: block; margin-bottom: 2px; }
  .preset span { color: var(--fg2); font-size: 12px; }
  .preset[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  footer { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 12px; }
  .row.stack { flex-direction: column; align-items: stretch; gap: 8px; }
  .range { display: flex; align-items: center; gap: 8px; flex: none; }
  .range input { width: 150px; accent-color: var(--fill); }
  .range output { min-width: 52px; text-align: right; color: var(--fg2); }
  .field { width: 100%; height: 30px; padding: 0 10px; border-radius: 8px; border: 1px solid var(--line); background: var(--bg2);
    color: var(--fg); font: inherit; }
  textarea.field { height: 110px; padding: 8px 10px; resize: vertical; font: 12px/1.5 ui-monospace, Consolas, monospace; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip { border: 1px solid var(--line); background: var(--bg3); color: var(--fg); font: inherit; font-size: 12.5px; padding: 3px 10px;
    border-radius: 999px; cursor: pointer; }
  .chip:hover { border-color: var(--fg2); }
  .notice { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 14px;
    border-top: 1px solid var(--line); background: var(--bg2); }
  .notice[hidden] { display: none; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 520px) { h1 { display: none; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

TF.panel = {
  host: null,
  /** 'quick' (toggles), 'all' (category list), 'Presets', or a schema section name. */
  view: 'quick',
  query: '',
  anchor: null,
  returnFocus: null,
  /** Message at the bottom of the menu: { text, undo } where undo is the settings to go back to, or null. */
  notice: null,
  bulkSave: false,

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the panel (a menu button); clicks on it toggle instead of counting as "outside". */
  open(anchor = null) {
    if (this.isOpen()) return;
    this.anchor = anchor;
    this.returnFocus = document.activeElement;
    this.view = 'quick';
    this.query = '';
    this.host = TF.el('div', { id: 'untw-settings-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.PANEL_CSS }));
    const panel = TF.el('div', {
      class: `panel${anchor && anchor.id === 'untw-float' ? ' corner' : ''}`, role: 'dialog', 'aria-labelledby': 'untw-title', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [TF.el('header'), TF.el('main'), TF.el('div', { class: 'notice', role: 'status' })]);
    // Keep Twitch's global hotkeys (alt+t, alt+x, space...) from firing while the panel has focus.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      panel.addEventListener(type, (e) => {
        if (type === 'keydown') this.onKey(e);
        e.stopPropagation();
      });
    }
    root.append(panel);
    (document.body || document.documentElement).append(this.host);
    this.render();
    document.addEventListener('pointerdown', this.onOutside, true);
    root.querySelector('.search').focus();
  },

  close() {
    if (!this.isOpen()) return;
    document.removeEventListener('pointerdown', this.onOutside, true);
    if (this.root.activeElement) this.root.activeElement.blur(); // commits text you were still typing
    this.host.remove();
    this.host = null;
    this.notice = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const p = TF.panel;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    // The menu buttons toggle it by themselves, also when the shortcut opened it.
    if (path.includes(p.host) || path.some((n) => n === p.anchor || n.id === 'untw-gear' || n.id === 'untw-float')) return;
    p.close();
  },

  /** One step up: search -> view, category -> All settings -> quick toggles. Returns false at the top. */
  back() {
    if (this.query) this.setQuery('');
    else if (this.view === 'quick') return false;
    else this.go(this.view === 'all' ? 'quick' : 'all');
    return true;
  },

  go(view) {
    this.view = view;
    this.query = '';
    this.render();
    const main = this.root.querySelector('main');
    main.scrollTop = 0;
    const first = main.querySelector('button, input');
    (first || this.root.querySelector('.search')).focus();
  },

  setQuery(q) {
    this.query = q.trim().toLowerCase();
    const search = this.root.querySelector('.search');
    if (search && !q) search.value = '';
    this.renderMain();
  },

  onKey(e) {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (!this.back()) this.close();
  },

  title() {
    if (this.view === 'quick') return TF.NAME;
    return TF.t(this.view === 'all' ? 'All settings' : this.view);
  },

  render() {
    this.lang = TF.lang();
    const header = this.root.querySelector('header');
    const top = this.view === 'quick';
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: TF.t('Search settings'), 'aria-label': TF.t('Search settings'), value: this.query,
      oninput: (e) => this.setQuery(e.target.value),
    });
    header.replaceChildren(...[
      top ? (TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '22', height: '22', draggable: 'false' }) : null)
        : TF.el('button', { class: 'icon-btn', title: TF.t('Back (Esc)'), 'aria-label': TF.t('Back'), 'data-action': 'back', onclick: () => this.back() }, [TF.icon('back', 18)]),
      TF.el('h1', { id: 'untw-title', text: this.title() }),
      search,
      top ? TF.el('button', { class: 'btn', text: TF.t('All settings'), 'data-action': 'all-settings', onclick: () => this.go('all') }) : null,
      TF.el('button', { class: 'icon-btn', title: TF.t('Close'), 'aria-label': TF.t('Close'), onclick: () => this.close() }, [TF.icon('close', 16)]),
    ].filter(Boolean));
    this.renderMain();
    this.renderNotice();
  },

  /** Search covers the section, group, labels, description and choices, in English and the menu language. */
  matches(f, section = '', heading = '') {
    const texts = [section, heading, f.label, f.desc, ...(f.alias || []), ...(f.options || []).map(([, text]) => text)].filter(Boolean);
    return !this.query || texts.some((text) => `${text}\n${TF.t(text)}`.toLowerCase().includes(this.query));
  },

  /** Save a change that replaces many settings at once, and offer to undo it. */
  saveWithUndo(patch, text) {
    this.notice = { text, undo: TF.settings };
    this.bulkSave = true;
    try { TF.saveSettings(patch); } finally { this.bulkSave = false; }
  },

  renderNotice() {
    const bar = this.root.querySelector('.notice');
    const n = this.notice;
    bar.hidden = !n;
    bar.replaceChildren(...(n ? [
      TF.el('span', { text: n.text }),
      n.undo && TF.el('button', { class: 'btn', text: TF.t('Undo'), 'data-action': 'undo', onclick: () => {
        this.notice = null;
        TF.saveSettings(n.undo);
        this.renderNotice();
      } }),
    ].filter(Boolean) : []));
  },

  renderMain() {
    const main = this.root.querySelector('main');
    main.replaceChildren();
    if (this.query) {
      let found = 0;
      for (const s of TF.schemaSections()) {
        const fields = s.groups.flatMap((g) => g.fields.filter((f) => this.matches(f, s.section, g.heading)));
        if (!fields.length) continue;
        found += fields.length;
        main.append(TF.el('h2', { text: TF.t(s.section) }), TF.el('div', { class: 'list' }, fields.map((f) => this.renderField(f))));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `${TF.t('No settings match')} \u201C${this.query}\u201D` }));
      return;
    }
    if (this.view === 'quick') main.append(...this.renderQuick());
    else if (this.view === 'all') main.append(this.renderCategories());
    else if (this.view === 'Presets') main.append(...this.renderPresets());
    else main.append(...this.renderSection(this.view));
  },

  /** Quick view: groups of labeled switches in two aligned columns, or one when the menu is narrow. */
  renderQuick() {
    return TF.quickGroups().map((g, i) => {
      const id = `untw-quick-${i}`;
      const hidden = g.hides ? g.items.filter((item) => TF.quickState(item, TF.settings) !== 'off').length : 0;
      const title = TF.el('h2', { id }, [TF.t(g.heading), hidden ? ' ' : null,
        hidden ? TF.el('span', { class: 'count', text: this.countText(hidden) }) : null]);
      return TF.el('div', { class: 'group', role: 'group', 'aria-labelledby': id }, [
        title, TF.el('div', { class: 'quick' }, g.items.map((item) => this.renderQuickSwitch(item))),
      ]);
    });
  },

  countText: (n) => (n === 1 ? TF.t('1 hidden') : TF.t('{n} hidden').replace('{n}', String(n))),

  renderQuickSwitch(item) {
    const id = `untw-${item.key}`;
    return TF.el('div', { class: 'toggle', 'data-key': item.key, title: item.desc ? TF.t(item.desc) : null }, [
      TF.el('label', { for: id }, [TF.t(item.label), item.hint ? ' ' : null, item.hint ? TF.el('span', { class: 'hint', text: TF.t(item.hint) }) : null]),
      this.switchControl(id, TF.quickState(item, TF.settings), (v) => TF.saveSettings(Object.fromEntries(item.keys.map((k) => [k, v]))),
        item.keys.length > 1),
    ]);
  },

  /** Category list: Presets first, then every schema section with a preview of what it holds. */
  renderCategories() {
    const cats = [{ name: 'Presets', icon: 'presets', hint: Object.values(TF.PRESETS).map((p) => TF.t(p.label)).join(', ') },
      ...TF.schemaSections().map((s) => ({ name: s.section, icon: s.icon, hint: s.fields.map((f) => TF.t(f.label)).join(', ') }))];
    return TF.el('nav', { class: 'cats', 'aria-label': TF.t('Categories') }, cats.map((c) => TF.el('button', {
      class: 'cat', 'data-cat': c.name, onclick: () => this.go(c.name),
    }, [
      TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(c.icon, 18)]),
      TF.el('span', { class: 'txt' }, [TF.el('b', { text: TF.t(c.name) }), TF.el('span', { text: c.hint })]),
      TF.el('span', { class: 'chev', 'aria-hidden': 'true' }, [TF.icon('chevron', 16)]),
    ])));
  },

  renderSection(name) {
    const s = TF.schemaSections().find((x) => x.section === name);
    if (!s) return [];
    const out = [];
    for (const g of s.groups) {
      if (g.heading) out.push(TF.el('h2', { text: TF.t(g.heading) }));
      out.push(TF.el('div', { class: 'list' }, g.fields.map((f) => this.renderField(f))));
    }
    if (name === 'Menu' && TF.VERSION) out.push(TF.el('p', { class: 'desc', 'data-version': '', text: `${TF.NAME} v${TF.VERSION} (${TF.PLATFORM})` }));
    out.push(TF.el('footer', {}, [
      ...(name === 'Menu' ? this.renderBackup() : []),
      TF.el('button', {
        class: 'btn', text: TF.t('Reset this section'), 'data-action': 'reset-section',
        onclick: () => this.saveWithUndo(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]])), TF.t('Section reset.')),
      }),
    ]));
    return out;
  },

  renderBackup() {
    const file = TF.el('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: () => this.importFile(file.files[0]) });
    return [
      TF.el('button', { class: 'btn', text: TF.t('Export settings'), 'data-action': 'export', onclick: () => this.exportFile() }),
      TF.el('button', { class: 'btn', text: TF.t('Import settings'), 'data-action': 'import', onclick: () => file.click() }),
      file,
    ];
  },

  exportFile() {
    const url = URL.createObjectURL(new Blob([TF.exportSettings()], { type: 'application/json' }));
    TF.el('a', { href: url, download: 'untwitch-settings.json' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  },

  async importFile(file) {
    if (!file) return;
    const settings = TF.parseBackup(await file.text());
    if (settings) this.saveWithUndo(settings, TF.t('Settings imported.'));
    else this.notice = { text: TF.t('That file is not an UnTwitch backup.'), undo: null };
    if (this.isOpen()) this.renderNotice();
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return [
      TF.el('p', { class: 'desc', text: TF.t('One click sets how much Twitch shows. Behavior, chat size, look and menu settings stay as they are.') }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => this.saveWithUndo(TF.presetSettings(name, TF.settings), TF.t('Preset applied.')),
      }, [TF.el('b', { text: TF.t(p.label) }), TF.el('span', { text: TF.t(p.desc) })]))),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: TF.t('Reset everything'), 'data-action': 'reset-all',
        onclick: () => this.saveWithUndo({ ...TF.DEFAULTS }, TF.t('All settings reset.')),
      })]),
    ];
  },

  renderField(f) {
    const id = `untw-${f.key}`;
    const label = TF.el('label', { class: 'label', for: id }, [TF.t(f.label), f.desc ? TF.el('span', { class: 'desc', text: TF.t(f.desc) }) : null]);
    const stack = ['text', 'list', 'channels'].includes(f.type);
    return TF.el('div', { class: `row${stack ? ' stack' : ''}`, 'data-key': f.key }, [label, this.renderControl(f, id)]);
  },

  /** Radio-style buttons. `options` is [[value, text]]; pick(value) runs on click. */
  segmented(options, current, label, id, pick) {
    return TF.el('div', { class: 'seg', role: 'radiogroup', 'aria-label': label, id }, options.map(([value, text]) => TF.el('button', {
      role: 'radio', 'aria-checked': String(current === value), 'data-value': String(value), text: TF.t(text), onclick: () => pick(value),
    })));
  },

  /** Slider with a button back to unset ("Default", or "General" for one channel). Dragging previews the width; releasing saves it. */
  rangeControl(f, id, value, save, unset = 'Default') {
    const [min, max] = TF.RANGES[f.key];
    const text = (v) => (v ? `${v} px` : TF.t(unset));
    const out = TF.el('output', { for: id, text: text(value) });
    return TF.el('div', { class: 'range' }, [
      TF.el('input', {
        type: 'range', id, min: String(min), max: String(max), step: String(f.step), value: String(value || 340),
        oninput: (e) => { out.textContent = text(Number(e.target.value)); TF.applyLayout({ [f.key]: Number(e.target.value) }); },
        onchange: (e) => save(Number(e.target.value)),
      }),
      out,
      value ? TF.el('button', { class: 'btn', text: TF.t(unset), 'data-action': `default-${f.key}`, onclick: () => save(0) }) : null,
    ]);
  },

  /** Chips that remove an entry on click, and a box that adds one or more (comma separated) on Enter. */
  listControl(f, id) {
    const names = TF.settings[f.key];
    const save = (list) => TF.saveSettings({ [f.key]: list });
    const add = (input) => {
      const added = input.value.split(',').filter((x) => x.trim());
      if (added.length) save([...names, ...added]);
    };
    return TF.el('div', { class: 'chips' }, [
      ...names.map((name) => TF.el('button', {
        class: 'chip', title: TF.t('Remove'), 'aria-label': `${TF.t('Remove')} ${name}`, text: `${name} \u00D7`,
        onclick: () => save(names.filter((n) => n !== name)),
      })),
      TF.el('input', {
        class: 'field', type: 'text', id, placeholder: `${TF.t('Add and press Enter, for example')} ${f.placeholder}`,
        onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); add(e.target); } },
        onchange: (e) => add(e.target),
      }),
    ]);
  },

  /** Records the next valid key combination. */
  hotkeyControl(f, id) {
    return TF.el('button', {
      class: 'btn', id, text: TF.settings.hotkey, 'data-action': 'hotkey',
      onclick: (e) => { e.currentTarget.dataset.recording = ''; e.currentTarget.textContent = TF.t('Press keys\u2026'); },
      onblur: (e) => { delete e.currentTarget.dataset.recording; e.currentTarget.textContent = TF.settings.hotkey; },
      onkeydown: (e) => {
        if (!('recording' in e.currentTarget.dataset) || e.key === 'Tab') return;
        e.preventDefault();
        e.stopPropagation();
        const combo = TF.hotkeyFrom(e);
        if (!combo && e.key !== 'Escape') return; // a modifier alone, or a plain letter
        delete e.currentTarget.dataset.recording;
        e.currentTarget.textContent = combo || TF.settings.hotkey;
        if (combo) TF.saveSettings({ hotkey: combo });
      },
    });
  },

  /** Overrides for the channel you are on, then the channels that have some. */
  channelsControl(id) {
    const all = TF.settings.channelOverrides;
    const { channel } = TF.route;
    const own = all[channel] || {};
    const rows = !channel ? [] : TF.SETTINGS_SCHEMA.filter((f) => TF.CHANNEL_KEYS.includes(f.key)).map((f) => {
      const has = Object.hasOwn(own, f.key);
      const save = (v) => TF.saveChannelSetting(channel, f.key, v);
      const name = f.label;
      const control = f.type === 'range'
        ? this.rangeControl(f, `${id}-${f.key}`, own[f.key] || 0, (v) => save(v || undefined), 'General')
        : this.segmented([['', 'General'], ...(f.options || [[true, 'On'], [false, 'Off']])], has ? own[f.key] : '', TF.t(name), `${id}-${f.key}`,
          (v) => save(v === '' ? undefined : v));
      return TF.el('div', { class: 'row', 'data-key': `channel-${f.key}` }, [TF.el('span', { class: 'label', text: this.channelLabel(f) }), control]);
    });
    const names = Object.keys(all).sort();
    return TF.el('div', { id }, [
      TF.el('h2', { text: channel || TF.t('No channel open') }),
      channel ? TF.el('div', { class: 'list' }, rows) : TF.el('p', { class: 'desc', text: TF.t('Open a channel to give it its own settings.') }),
      names.length ? TF.el('h2', { text: TF.t('Channels with their own settings') }) : null,
      TF.el('div', { class: 'chips' }, names.map((name) => TF.el('button', {
        class: 'chip', title: TF.t('Remove'), 'aria-label': `${TF.t('Remove')} ${name}`, text: `${name} \u00D7`,
        onclick: () => this.saveWithUndo({ channelOverrides: Object.fromEntries(Object.entries(all).filter(([c]) => c !== name)) },
          `${name}: ${TF.t('settings removed.')}`),
      }))),
    ]);
  },

  /** Hide options read as "Chat messages" in their own section; here they need the verb. */
  channelLabel: (f) => (f.key.startsWith('hide') ? `${TF.t('Hide')}: ${TF.t(f.label)}` : TF.t(f.label)),

  renderControl(f, id) {
    const s = TF.settings;
    const save = (v) => TF.saveSettings({ [f.key]: v });
    if (f.type === 'select') return this.segmented(f.options, s[f.key], TF.t(f.label), id, save);
    if (f.type === 'range') return this.rangeControl(f, id, s[f.key], save);
    if (f.type === 'list') return this.listControl(f, id);
    if (f.type === 'hotkey') return this.hotkeyControl(f, id);
    if (f.type === 'channels') return this.channelsControl(id);
    if (f.type === 'text') {
      const area = TF.el('textarea', { class: 'field', id, spellcheck: 'false', onchange: (e) => save(e.target.value) });
      area.value = s[f.key];
      return area;
    }
    return this.switchControl(id, s[f.key] ? 'on' : 'off', save);
  },

  /** On/off switch. From 'mixed', it turns everything on. The switch role has no mixed state, so `canMix` ones stay checkboxes. */
  switchControl(id, state, save, canMix = false) {
    return TF.el('input', {
      type: 'checkbox', class: 'switch', role: canMix ? null : 'switch', id, checked: state === 'on', indeterminate: state === 'mixed',
      onchange: (e) => save(e.target.checked),
      onkeydown: (e) => { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); e.currentTarget.click(); } },
    });
  },

  /** Re-render after a settings change (here, another tab or a preset), keeping the view, focus and scroll. */
  refreshValues() {
    const root = this.root;
    const main = root.querySelector('main');
    const scroll = main.scrollTop;
    const active = root.activeElement;
    const row = active && active.closest ? active.closest('[data-key]') : null;
    const ds = (active && active.dataset) || {};
    const inner = 'value' in ds ? `[data-value="${ds.value}"]` : ds.preset ? `[data-preset="${ds.preset}"]`
      : ds.action ? `[data-action="${ds.action}"]` : null;
    root.querySelector('.panel').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    if (this.lang !== TF.lang()) this.render(); // the menu language itself changed
    else this.renderMain();
    this.renderNotice();
    main.scrollTop = scroll;
    if (active && active.classList && active.classList.contains('search')) return; // header is not re-rendered
    let target = null;
    if (row) target = root.querySelector(`main [data-key="${row.dataset.key}"] ${inner || 'input, textarea'}`);
    else if (inner) target = root.querySelector(`main ${inner}`);
    if (target) target.focus();
  },

  syncButtons() {
    this.syncNavButton();
    this.syncFloatingButton();
  },

  /** A button that toggles the menu, with the UnTwitch icon (a drawn one when the build has no icon). */
  menuButton(id, size, style, restBackground) {
    let icon = TF.ICON_URL && TF.el('img', { src: TF.ICON_URL, alt: '', width: String(size), height: String(size), draggable: 'false', style: 'display:block' });
    if (!icon) icon = TF.icon('menu', size);
    return TF.el('button', {
      id, type: 'button', title: this.buttonTitle(), 'aria-label': `${TF.NAME} settings`, 'aria-haspopup': 'dialog',
      style: `border:0;flex:none;cursor:pointer;display:inline-grid;place-items:center;background:${restBackground};${style}`,
      onclick: (e) => this.toggle(e.currentTarget),
      onmouseenter: (e) => { e.currentTarget.style.background = 'var(--color-background-button-text-hover,rgba(83,83,95,.48))'; e.currentTarget.style.opacity = '1'; },
      onmouseleave: (e) => { e.currentTarget.style.background = restBackground; e.currentTarget.style.opacity = id === 'untw-float' ? '.65' : '1'; },
    }, [icon]);
  },

  buttonTitle: () => `${TF.NAME} (${TF.settings.hotkey})`,

  /** Remove a button that is switched off, or refresh the one there. Returns true when a new one is needed. */
  needsButton(id, wanted) {
    const existing = document.getElementById(id);
    if (!wanted) { if (existing) existing.remove(); return false; }
    if (existing && existing.title !== this.buttonTitle()) existing.title = this.buttonTitle();
    return !existing;
  },

  /** Menu button in Twitch's top bar, left of the notifications / user menu. */
  syncNavButton() {
    if (!this.needsButton('untw-gear', TF.settings.navButton)) return;
    const right = document.querySelector('.top-nav__menu > div:last-child');
    if (!right) return;
    right.prepend(this.menuButton('untw-gear', 22, 'width:30px;height:30px;margin:0 4px;border-radius:4px;color:var(--color-fill-button-icon,currentColor);', 'transparent'));
  },

  /**
   * Menu button in the bottom left corner: above the player's controls and clear of the chat box. Over the theatre-mode
   * player (z-index 3000), where the top bar is covered. Not in popped-out chats, which have no room for it.
   */
  syncFloatingButton() {
    const wanted = TF.settings.floatingButton && !/^\/(popout|embed)\//.test(location.pathname);
    if (!this.needsButton('untw-float', wanted) || !document.body) return;
    document.body.append(this.menuButton('untw-float', 24, 'position:fixed;left:12px;bottom:76px;z-index:4000;width:40px;height:40px;'
      + 'border-radius:50%;color:#fff;opacity:.65;box-shadow:0 2px 8px rgba(0,0,0,.4);transition:opacity .15s;', 'rgba(24,24,27,.85)'));
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(TF.t('Settings'), () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    try { // toolbar button of the Firefox add-on (background.js sends this message)
      if (TF.PLATFORM === 'extension' && typeof browser !== 'undefined' && browser.runtime && browser.runtime.onMessage) {
        browser.runtime.onMessage.addListener((msg) => { if (msg && msg.type === 'untwitch:toggle-panel') TF.panel.toggle(); });
      }
    } catch (_) { /* not an extension context */ }
    document.addEventListener('keydown', (e) => {
      const { root } = TF.panel;
      if (root && root.activeElement && 'recording' in root.activeElement.dataset) return; // choosing a new shortcut
      if (TF.hotkeyFrom(e) !== TF.settings.hotkey) return;
      e.preventDefault();
      if (!e.repeat) TF.panel.toggle(); // holding the keys must not flicker the menu
    }, true);
    TF.onSettings(() => {
      this.syncButtons();
      if (!this.bulkSave) this.notice = null; // undoing now would also drop this newer change
      if (this.isOpen()) this.refreshValues();
    });
    TF.onNavigate(() => { this.syncButtons(); if (this.isOpen() && this.view === 'Channels') this.refreshValues(); });
    // Twitch re-renders the top bar (login state, theme switch); re-check cheaply instead of observing the whole tree.
    setInterval(() => this.syncButtons(), 2000);
  },
};

/* main.js: entry point. */

TF.main = function main() {
  // Each step is isolated: one failing module must not leave the rest of the page unconfigured.
  const steps = [
    () => TF.applyLayout(), // document_start: apply CSS before first paint to avoid a flash of Twitch's default layout
    () => TF.onSettings(() => TF.applyLayout()),
    // Twitch can drop nodes in <head> while booting; re-apply (idempotent) after each navigation.
    () => TF.onNavigate(() => TF.applyLayout()),
    () => TF.watchStorage(),
    () => TF.features.init(),
    () => TF.panel.init(),
  ];
  for (const step of steps) {
    try { step(); } catch (e) { console.error(`[${TF.NAME}]`, e); }
  }
};

if (!TF.TEST) TF.main();

})();
