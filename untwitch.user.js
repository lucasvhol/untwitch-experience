// ==UserScript==
// @name         UnTwitch Experience
// @namespace    https://github.com/lucasvhol/untwitch-experience
// @version      0.4.0
// @description  A calmer Twitch: hide recommendations, upsells and clutter, plus a few practical player and chat tweaks.
// @author       lucasvhol
// @license      MIT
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
const TF = {"ICON_URL": "data:image/png;base64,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", "PLATFORM": "userscript", "VERSION": "0.4.0"};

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
    'p[data-a-target="animated-channel-viewers-count"]',
    '[data-a-target="channel-viewers-count"]',
    '.tw-media-card-stat',
  ),
  // Sidebar
  hideSideNav: `${TF.hide('.side-nav', '#sideNav', '#side-nav')}
    .side-nav--hover-exp ~ .twilight-main { margin-left: 0 !important; }`,
  hideRecommendedChannels: TF.hide(
    '.side-nav .recommended-channels',
    '.side-nav .side-nav-section + .side-nav-section:not(.online-friends):not(.bd--shelf)',
    '.side-nav-section[aria-label*="ecommended"]',
    '.side-nav-section[aria-label*="Live Channels"]',
  ),
  hideStories: TF.hide(
    '#side-nav [class*="storiesLeftNavSection"]',
    '#side-nav [style*="margin-top"]:has(button [class*="storiesLeftNavSectionCollapsedButton"])',
  ),
  hideOfflineFollows: TF.hide(
    '.side-nav-section .tw-transition:has(.side-nav-card__avatar--offline)',
    '.side-nav-section [role="group"] > div:has(.side-nav-card__avatar--offline)',
  ),
  // TF.features.markSideNav tags the title next to the collapse arrow, whatever its markup or language.
  hideSideNavHeader: TF.hide(
    '[data-untwitch-foryou]',
    '.side-nav [data-a-target="side-nav-header-expanded"] h2',
  ),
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
  hidePanels: TF.hide('.channel-panels', '.channel-panels-container', '[data-test-selector="channel-panels"]'),
  hideLeaderboard: TF.hide(
    '.pinned-cheer', '.pinned-cheer-v2', '.channel-leaderboard', '.channel-leaderboard-marquee',
    'div[data-test-selector="channel-leaderboard-container"]',
  ),
  hideGiftButtons: TF.hide('.channel-info-content button[data-a-target="gift-button"]', 'button[data-a-target="gift-button"]'),
  hideCelebrations: TF.hide('body .celebration__overlay', '.subtember-gradient'),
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

TF.CHAT_WIDTHS = Object.freeze({ narrow: '28rem', wide: '42rem', wider: '52rem' });
TF.CHAT_FONT_SIZES = Object.freeze({ small: '1.2rem', large: '1.6rem', huge: '2rem' });

/** String settings -> CSS. Each returns '' at its default. */
TF.LAYOUT_VALUE_RULES = {
  chatWidth: (v) => {
    const w = TF.CHAT_WIDTHS[v];
    if (!w) return '';
    return `
    body { --untwitch-chat-width: ${w}; }
    .chat-shell__expanded { min-width: unset !important; }
    .channel-root { width: unset !important; }
    body .right-column:not(.right-column--collapsed):not(.right-column--below),
    body .channel-page__right-column, body .video-watch-page__right-column, body .clips-watch-page__right-column,
    body .right-column:not(.right-column--collapsed):not(.right-column--below) .channel-root__right-column {
      width: var(--untwitch-chat-width) !important;
    }
    body .persistent-player--theatre:not([style*="width: 100%"]):not([style*="width: 100vw"]),
    body .channel-page__video-player--theatre-mode { width: calc(100% - var(--untwitch-chat-width)) !important; }
    body .video-chat { flex-basis: var(--untwitch-chat-width); }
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
  return parts.join('\n');
};

TF.applyLayout = () => TF.injectStyle('untwitch-layout', TF.buildLayoutCss(TF.settings));

/* features.js: small JS behaviors that CSS can't do (redirects, one-time clicks, autoplay). */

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
  theatreButton: 'button[data-a-target="player-theatre-mode-button"]',
  theatreActive: '.persistent-player--theatre, .channel-page__video-player--theatre-mode, .video-player--theatre',
  matureGate: [
    'button[data-a-target="content-classification-gate-overlay-start-watching-button"]',
    'button[data-a-target="player-overlay-mature-accept"]',
  ].join(','),
  claimBonus: '.community-points-summary .claimable-bonus__icon, .community-points-summary button[aria-label="Claim Bonus"]',
  homeVideos: '.front-page-carousel video, [data-a-target="front-page-carousel"] video, .root-scrollable__wrapper video',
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
 * Front-page shelves: each row has exactly one <h2> title. The shelf is the largest ancestor of that title that holds
 * no other <h2>. Returns [element, kind] pairs. Pure DOM read (unit-tested).
 */
TF.findShelves = function findShelves(root) {
  const out = [];
  for (const h2 of root.querySelectorAll('h2')) {
    let node = h2;
    while (node.parentElement && node.parentElement !== root && node.parentElement.querySelectorAll('h2').length === 1) {
      node = node.parentElement;
    }
    const kind = TF.shelfKind(node);
    if (kind) out.push([node, kind]);
  }
  return out;
};

/** Longest text a sidebar title row may hold; any language's "For you" fits. */
TF.MAX_TITLE = 40;

TF.features = {
  /** Channel we already applied theatre mode to, so a manual exit sticks while you stay on it. */
  theatreFor: '',

  redirect() {
    const target = TF.redirectFor(location.pathname, location.search, TF.settings);
    if (target) location.replace(target);
    return !!target;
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

  /** Theatre mode once per channel visit. Returns true once handled (or not applicable). */
  applyTheatre() {
    const route = TF.route;
    if (!TF.settings.autoTheatre || route.name !== 'channel') return true;
    if (this.theatreFor === route.channel) return true;
    const btn = document.querySelector(TF.SEL.theatreButton);
    if (!btn) return false; // player not rendered yet
    const label = (btn.getAttribute('aria-label') || '').toLowerCase();
    const active = !!document.querySelector(TF.SEL.theatreActive) || label.startsWith('exit');
    if (!active) btn.click();
    this.theatreFor = route.channel;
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
    if (!TF.settings.autoClaimBonus) return;
    const icon = document.querySelector(TF.SEL.claimBonus);
    const btn = icon && (icon.closest('button') || icon);
    if (btn) btn.click();
  },

  /** Pause the front-page carousel. Twitch restarts it while booting, so this runs repeatedly for a few seconds. */
  stopHomeAutoplay() {
    if (TF.route.name !== 'home' || !(TF.settings.stopHomeAutoplay || TF.settings.hideHomeFeed)) return true;
    for (const v of document.querySelectorAll(TF.SEL.homeVideos)) {
      if (v.closest('.persistent-player')) continue; // the mini player you chose to keep
      v.muted = true;
      if (!v.paused) v.pause();
    }
    return false; // keep going until the timeout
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
      TF.el('div', { text: 'Front page hidden.', style: 'font-size:2rem;font-weight:600;color:var(--color-text-base,inherit);' }),
      TF.el('div', {}, [link('/directory/following', 'Following'), link('/directory', 'Browse'), link('/search', 'Search')]),
    ]));
    return true;
  },

  /**
   * Tag the sidebar title ("For you" / "Para você") for hideSideNavHeader. The title shares a row with the collapse
   * arrow: climb from the arrow to the first ancestor holding other text. That row must be header-sized (short text,
   * no links, images or list items), otherwise it is not a title row and nothing is tagged. Inside it, only short
   * text-only elements are tagged, so this option can never hide a channel list.
   */
  markSideNav() {
    const side = document.querySelector('#side-nav, .side-nav, #sideNav');
    if (!side || side.querySelector('[data-untwitch-foryou]')) return;
    const arrow = side.querySelector('[data-a-target="side-nav-arrow"]') || side.querySelector('button');
    if (!arrow) return;
    let row = arrow;
    while (row.parentElement && row.parentElement !== side && row.textContent.trim() === arrow.textContent.trim()) {
      row = row.parentElement;
    }
    const title = row.textContent.replace(arrow.textContent, '').trim();
    if (row === arrow || !title || title.length > TF.MAX_TITLE) return;
    if (row.querySelector('a, img, li, [role="group"]') || row.querySelectorAll('button').length > 1) return;
    const isText = (el) => !el.contains(arrow) && !el.matches('a, button, img, svg')
      && !el.querySelector('a, button, img, svg') && el.textContent.trim().length > 0;
    for (const el of row.querySelectorAll('*')) {
      const parent = el.parentElement;
      if (isText(el) && !(parent && parent !== row && isText(parent))) el.setAttribute('data-untwitch-foryou', '');
    }
  },

  /** Tag the Turbo upsell in the top bar (a button or link whose text says "Turbo") for the hideTurboPromo rule. */
  markTopNav() {
    const menu = document.querySelector('.top-nav__menu');
    if (!menu) return;
    for (const el of menu.querySelectorAll('a, button')) {
      if (el.id === 'untw-gear' || el.hasAttribute('data-untwitch-turbo')) continue;
      if (/\bturbo\b/i.test(el.textContent) || /\/turbo\b/.test(el.getAttribute('href') || '')) el.setAttribute('data-untwitch-turbo', '');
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

  /** Shelves load lazily as you scroll; re-tag (batched per frame) while on the front page. */
  shelfObserver: null,
  watchShelves() {
    if (this.shelfObserver) { this.shelfObserver.disconnect(); this.shelfObserver = null; }
    if (TF.route.name !== 'home' || !document.body) return;
    let queued = false;
    this.shelfObserver = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; this.markShelves(); });
    });
    this.shelfObserver.observe(document.body, { childList: true, subtree: true });
    this.markShelves();
  },

  stopTimers: [],

  onRoute() {
    if (this.redirect()) return;
    for (const stop of this.stopTimers) stop();
    this.watchShelves();
    this.markTopNav();
    this.markSideNav();
    this.stopTimers = [
      this.until(() => this.applyTheatre()),
      this.until(() => this.syncHomeNote()),
      this.until(() => this.stopHomeAutoplay(), { every: 500, timeout: 10000 }),
    ];
  },

  init() {
    if (this.redirect()) return;
    TF.onNavigate(() => this.onRoute());
    let theatreWas = TF.settings.autoTheatre;
    TF.onSettings((s) => {
      if (s.autoTheatre && !theatreWas) this.theatreFor = ''; // just switched on: apply to the current channel
      theatreWas = s.autoTheatre;
      this.onRoute();
    });
    setInterval(() => this.skipMatureGate(), 1000);
    setInterval(() => this.claimBonus(), 5000);
    setInterval(() => { this.markTopNav(); this.markSideNav(); }, 2000); // the top bar re-renders (login, theme, promos) without navigation
  },
};

/* presets.js: one-click declutter levels. */

/** Settings a preset never touches: behaviors, chat sizing, look and menu preferences are personal choices. */
TF.PRESET_KEEP = Object.freeze(['homeRedirect', 'directorySort', 'stopHomeAutoplay', 'autoTheatre', 'skipMatureGate', 'autoClaimBonus',
  'hideSideNav', 'hideChatMessages', 'chatWidth', 'chatFontSize', 'siteFont', 'squareAvatars', 'reduceAnimations',
  'panelTheme', 'navButton']);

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
    },
  },
});

/** Name of the preset the settings currently match, or ''. Pure (unit-tested). */
TF.activePreset = function activePreset(current) {
  const same = (a, b) => Object.keys(TF.DEFAULTS).every((k) => a[k] === b[k]);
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

/* settings-panel.js: the settings popover (gear in Twitch's top bar, Alt+U, the toolbar button, or the userscript menu).
 *
 * One compact popover with three levels: quick toggles (Hide options + `quick: true` fields) -> "All settings"
 * category list -> one category's options, with a back button. Search covers every setting from any level.
 * Rendered inside a shadow root so Twitch's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

TF.SETTINGS_SCHEMA = [
  { section: 'Hide', icon: 'hide' },
  { heading: 'Home and browse' },
  { key: 'hideHomeFeed', label: 'Whole front page', desc: 'Everything below the top bar on twitch.tv/' },
  { key: 'hideHomeCarousel', label: 'Featured stream carousel' },
  { key: 'hideHomeLiveRecs', label: 'Recommended live channels', desc: '"Live channels we think you\u2019ll like" and similar rows' },
  { key: 'hideHomeCategoryRecs', label: 'Recommended categories', desc: '"Categories we think you\u2019ll like"' },
  { key: 'hideHomeContinueWatching', label: 'Continue watching', desc: 'Past broadcasts and highlights rows' },
  { key: 'hideHomeClips', label: 'Clip rows' },
  { key: 'hideBrowseLink', label: 'Browse tab' },
  { key: 'hideViewerCounts', label: 'Viewer counts', desc: 'Sidebar, stream cards and channel pages' },
  { heading: 'Sidebar and top bar' },
  { key: 'hideSideNav', label: 'Whole sidebar' },
  { key: 'hideRecommendedChannels', label: 'Recommended channels', desc: 'Your followed channels stay' },
  { key: 'hideStories', label: 'Stories' },
  { key: 'hideOfflineFollows', label: 'Offline followed channels' },
  { key: 'hideSideNavHeader', label: '"For you" sidebar title', desc: 'The collapse arrow stays' },
  { key: 'hidePrimeLoot', label: 'Prime Gaming loot' },
  { key: 'hideBits', label: 'Get Bits buttons (diamond icon)', desc: 'Top bar and the bits button in chat' },
  { key: 'hideWhispers', label: 'Whispers' },
  { key: 'hideNotifications', label: 'Notifications inbox' },
  { key: 'hideTurboPromo', label: 'Turbo offers', desc: 'Discount banners and the Turbo button in the top bar' },
  { heading: 'Channel and player' },
  { key: 'hideExtensions', label: 'Extension overlays', desc: 'Panels and overlays drawn over the player' },
  { key: 'hidePanels', label: 'Channel panels', desc: 'The About section under the player' },
  { key: 'hideLeaderboard', label: 'Gift and cheer leaderboards' },
  { key: 'hideGiftButtons', label: 'Gift sub buttons' },
  { key: 'hideCelebrations', label: 'Celebration effects' },
  { heading: 'Chat' },
  { key: 'hideChatMessages', label: 'Chat messages', desc: 'The message box stays, so you can still talk' },
  { key: 'hideCommunityHighlights', label: 'Highlight banners', desc: 'Hype trains, polls, predictions and drops above chat' },
  { key: 'hidePinnedHypeChat', label: 'Pinned Hype Chats and recent events' },
  { section: 'Behavior', icon: 'player' },
  { key: 'homeRedirect', label: 'Opening twitch.tv goes to', type: 'select', options: [['off', 'Front page'], ['following', 'Following'], ['browse', 'Browse']], quick: true },
  { key: 'directorySort', label: 'Sort categories by', desc: 'Default order of live channels in a category; Twitch\u2019s menu still changes it',
    type: 'select', options: [['off', 'Twitch'], ['RELEVANCE', 'For you'], ['VIEWER_COUNT', 'Most viewers'], ['VIEWER_COUNT_ASC', 'Fewest'], ['RECENT', 'Newest']] },
  { key: 'stopHomeAutoplay', label: 'Stop front-page autoplay', desc: 'Pauses the featured stream carousel', quick: true },
  { key: 'autoTheatre', label: 'Theatre mode by default', desc: 'Once per channel visit; leaving it sticks', quick: true },
  { key: 'skipMatureGate', label: 'Skip the mature content warning', desc: 'Clicks "Start Watching" for you' },
  { key: 'autoClaimBonus', label: 'Auto-claim channel points bonus', quick: true },
  { section: 'Chat', icon: 'chat' },
  { key: 'chatWidth', label: 'Chat width', type: 'select', options: [['default', 'Default'], ['narrow', 'Narrow'], ['wide', 'Wide'], ['wider', 'Wider']] },
  { key: 'chatFontSize', label: 'Chat text size', type: 'select', options: [['default', 'Default'], ['small', 'Small'], ['large', 'Large'], ['huge', 'Huge']] },
  { section: 'Look', icon: 'look' },
  { key: 'minimalNav', label: 'Minimal top bar', desc: 'Slides away; hover the top edge to bring it back' },
  { key: 'siteFont', label: 'Font', type: 'select', options: [['default', 'Default'], ['system', 'System'], ['arial', 'Arial']] },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'reduceAnimations', label: 'Reduce animations', desc: 'Menus and pages switch instantly; the player is untouched' },
  { section: 'Menu', icon: 'menu' },
  { key: 'panelTheme', label: 'Menu theme', type: 'select', options: [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] },
  { key: 'navButton', label: 'Gear button in the top bar', desc: 'Alt+U and the toolbar button always open this menu' },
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
    --accent: #9147ff; --focus: #3b82f6; --shadow: 0 24px 64px rgba(0, 0, 0, .28);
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
  .switch:checked { background: var(--accent); border-color: var(--accent); }
  .switch:checked::after { transform: translateX(18px); }
  .seg { display: inline-flex; flex: none; background: var(--bg3); border-radius: 10px; padding: 3px; gap: 2px; }
  .seg button { border: 0; background: transparent; color: var(--fg2); font: inherit; font-size: 13px; padding: 5px 11px;
    border-radius: 8px; cursor: pointer; white-space: nowrap; }
  .seg button[aria-checked="true"] { background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: 0 1px 3px rgba(0, 0, 0, .15); }
`;


/** Quick view groups: [{ heading, fields }]: the Hide tab, then fields marked `quick: true`. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const groups = [];
  for (const s of TF.schemaSections()) {
    if (s.section === 'Hide') groups.push(...s.groups.map((g) => ({ heading: g.heading || 'Hide', fields: g.fields })));
  }
  const extra = TF.SETTINGS_SCHEMA.filter((f) => f.quick);
  if (extra.length) groups.push({ heading: 'Behavior', fields: extra });
  return groups;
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
  .grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 18px; }
  .grid .row { padding: 4px 0; min-height: 30px; border: 0; }
  .grid .row.wide { grid-column: 1 / -1; }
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
  .grid .switch { width: 32px; height: 18px; border-radius: 9px; }
  .grid .switch::after { width: 12px; height: 12px; }
  .grid .switch:checked::after { transform: translateX(14px); }
  .seg button { font-size: 12px; padding: 4px 9px; }
  .presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; margin-top: 8px; }
  .preset { text-align: left; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); border-radius: 10px;
    padding: 10px 12px; font: inherit; cursor: pointer; }
  .preset:hover { border-color: var(--fg2); }
  .preset b { display: block; margin-bottom: 2px; }
  .preset span { color: var(--fg2); font-size: 12px; }
  .preset[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 520px) { .grid { grid-template-columns: 1fr; } h1 { display: none; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

TF.panel = {
  host: null,
  /** 'quick' (toggles), 'all' (category list), 'Presets', or a schema section name. */
  view: 'quick',
  query: '',
  anchor: null,
  returnFocus: null,

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the panel (gear); clicks on it toggle instead of counting as "outside". */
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
      class: 'panel', role: 'dialog', 'aria-labelledby': 'untw-title', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [TF.el('header'), TF.el('main')]);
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
    this.host.remove();
    this.host = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const p = TF.panel;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    if (path.includes(p.host) || (p.anchor && path.includes(p.anchor))) return;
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
    return this.view === 'all' ? 'All settings' : this.view;
  },

  render() {
    const header = this.root.querySelector('header');
    const top = this.view === 'quick';
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: 'Search settings', 'aria-label': 'Search settings', value: this.query,
      oninput: (e) => this.setQuery(e.target.value),
    });
    header.replaceChildren(...[
      top ? (TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '22', height: '22', draggable: 'false' }) : null)
        : TF.el('button', { class: 'icon-btn', title: 'Back (Esc)', 'aria-label': 'Back', 'data-action': 'back', onclick: () => this.back() }, [TF.icon('back', 18)]),
      TF.el('h1', { id: 'untw-title', text: this.title() }),
      search,
      top ? TF.el('button', { class: 'btn', text: 'All settings', 'data-action': 'all-settings', onclick: () => this.go('all') }) : null,
      TF.el('button', { class: 'icon-btn', title: 'Close', 'aria-label': 'Close', onclick: () => this.close() }, [TF.icon('close', 16)]),
    ].filter(Boolean));
    this.renderMain();
  },

  matches(f, section = '') {
    const q = this.query;
    const options = (f.options || []).map(([, text]) => text).join(' ');
    return !q || `${section} ${f.label} ${f.desc || ''} ${options}`.toLowerCase().includes(q);
  },

  renderMain() {
    const main = this.root.querySelector('main');
    main.replaceChildren();
    if (this.query) {
      let found = 0;
      for (const s of TF.schemaSections()) {
        const fields = s.fields.filter((f) => this.matches(f, s.section));
        if (!fields.length) continue;
        found += fields.length;
        main.append(TF.el('h2', { text: s.section }), TF.el('div', { class: 'list' }, fields.map((f) => this.renderField(f))));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `No settings match \u201C${this.query}\u201D` }));
      return;
    }
    if (this.view === 'quick') main.append(...this.renderQuick());
    else if (this.view === 'all') main.append(this.renderCategories());
    else if (this.view === 'Presets') main.append(...this.renderPresets());
    else main.append(...this.renderSection(this.view));
  },

  renderQuick() {
    return TF.quickGroups().flatMap((g) => [TF.el('h2', { text: g.heading }), TF.el('div', { class: 'grid' }, g.fields.map((f) => {
      const id = `untw-${f.key}`;
      return TF.el('div', { class: f.type === 'select' ? 'row wide' : 'row', 'data-key': f.key, title: f.desc || null }, [
        TF.el('label', { class: 'label', for: id, text: f.label }),
        this.renderControl(f, id),
      ]);
    }))]);
  },

  /** Category list: Presets first, then every schema section with a preview of what it holds. */
  renderCategories() {
    const cats = [{ name: 'Presets', icon: 'presets', hint: Object.values(TF.PRESETS).map((p) => p.label).join(', ') },
      ...TF.schemaSections().map((s) => ({ name: s.section, icon: s.icon, hint: s.fields.map((f) => f.label).join(', ') }))];
    return TF.el('nav', { class: 'cats', 'aria-label': 'Categories' }, cats.map((c) => TF.el('button', {
      class: 'cat', 'data-cat': c.name, onclick: () => this.go(c.name),
    }, [
      TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(c.icon, 18)]),
      TF.el('span', { class: 'txt' }, [TF.el('b', { text: c.name }), TF.el('span', { text: c.hint })]),
      TF.el('span', { class: 'chev', 'aria-hidden': 'true' }, [TF.icon('chevron', 16)]),
    ])));
  },

  renderSection(name) {
    const s = TF.schemaSections().find((x) => x.section === name);
    if (!s) return [];
    const out = [];
    for (const g of s.groups) {
      if (g.heading) out.push(TF.el('h2', { text: g.heading }));
      out.push(TF.el('div', { class: 'list' }, g.fields.map((f) => this.renderField(f))));
    }
    if (name === 'Menu' && TF.VERSION) out.push(TF.el('p', { class: 'desc', 'data-version': '', text: `${TF.NAME} v${TF.VERSION} (${TF.PLATFORM})` }));
    out.push(TF.el('footer', {}, [TF.el('button', {
      class: 'btn', text: `Reset ${s.section.toLowerCase()}`, 'data-action': 'reset-section',
      onclick: () => TF.saveSettings(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]]))),
    })]));
    return out;
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return [
      TF.el('p', { class: 'desc', text: 'One click sets how much Twitch shows. Behavior, chat size, look and menu settings stay as they are.' }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => TF.saveSettings(TF.presetSettings(name, TF.settings)),
      }, [TF.el('b', { text: p.label }), TF.el('span', { text: p.desc || '' })]))),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: 'Reset everything', 'data-action': 'reset-all',
        onclick: () => TF.saveSettings({ ...TF.DEFAULTS }),
      })]),
    ];
  },

  renderField(f) {
    const id = `untw-${f.key}`;
    const label = TF.el('label', { class: 'label', for: id }, [f.label, f.desc ? TF.el('span', { class: 'desc', text: f.desc }) : null]);
    return TF.el('div', { class: 'row', 'data-key': f.key }, [label, this.renderControl(f, id)]);
  },

  renderControl(f, id) {
    const s = TF.settings;
    const save = (v) => TF.saveSettings({ [f.key]: v });
    if (f.type === 'select') {
      return TF.el('div', { class: 'seg', role: 'radiogroup', 'aria-label': f.label, id },
        f.options.map(([value, text]) => TF.el('button', {
          role: 'radio', 'aria-checked': String(s[f.key] === value), 'data-value': value, text,
          onclick: () => save(value),
        })));
    }
    return TF.el('input', {
      type: 'checkbox', class: 'switch', role: 'switch', id, checked: !!s[f.key],
      onchange: (e) => save(e.target.checked),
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
    const inner = ds.value ? `[data-value="${ds.value}"]` : ds.preset ? `[data-preset="${ds.preset}"]`
      : ds.action ? `[data-action="${ds.action}"]` : null;
    root.querySelector('.panel').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    this.renderMain();
    main.scrollTop = scroll;
    if (active && active.classList && active.classList.contains('search')) return; // header is not re-rendered
    let target = null;
    if (row) target = root.querySelector(`main [data-key="${row.dataset.key}"] ${inner || 'input'}`);
    else if (inner) target = root.querySelector(`main ${inner}`);
    if (target) target.focus();
  },

  /** Gear button in Twitch's top bar, left of the notifications / user menu. */
  syncNavButton() {
    const existing = document.getElementById('untw-gear');
    if (!TF.settings.navButton) { if (existing) existing.remove(); return; }
    if (existing && existing.isConnected) return;
    const right = document.querySelector('.top-nav__menu > div:last-child');
    if (!right) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    for (const [k, v] of [['viewBox', '0 0 24 24'], ['width', '20'], ['height', '20'], ['aria-hidden', 'true']]) svg.setAttribute(k, v);
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', 'M19.4 13a7.7 7.7 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.3 7.3 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.3 7.3 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.7 7.7 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.3 7.3 0 0 0 1.7 1L11 21h4l.4-2.9a7.3 7.3 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z');
    svg.append(path);
    const btn = TF.el('button', {
      id: 'untw-gear', type: 'button', title: `${TF.NAME} settings (Alt+U)`, 'aria-label': `${TF.NAME} settings`,
      style: 'width:30px;height:30px;margin:0 4px;border:0;border-radius:4px;background:transparent;flex:none;'
        + 'color:var(--color-fill-button-icon,currentColor);cursor:pointer;display:inline-grid;place-items:center;',
      'aria-haspopup': 'dialog',
      onclick: (e) => this.toggle(e.currentTarget),
      onmouseenter: (e) => { e.currentTarget.style.background = 'var(--color-background-button-text-hover,rgba(83,83,95,.48))'; },
      onmouseleave: (e) => { e.currentTarget.style.background = 'transparent'; },
    }, [svg]);
    right.prepend(btn);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('Settings', () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    try { // toolbar button of the Firefox add-on (background.js sends this message)
      if (TF.PLATFORM === 'extension' && typeof browser !== 'undefined' && browser.runtime && browser.runtime.onMessage) {
        browser.runtime.onMessage.addListener((msg) => { if (msg && msg.type === 'untwitch:toggle-panel') TF.panel.toggle(); });
      }
    } catch (_) { /* not an extension context */ }
    document.addEventListener('keydown', (e) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'u' || e.key === 'U' || e.code === 'KeyU')) {
        e.preventDefault();
        TF.panel.toggle();
      }
    }, true);
    TF.onSettings(() => { this.syncNavButton(); if (this.isOpen()) this.refreshValues(); });
    TF.onNavigate(() => this.syncNavButton());
    // Twitch re-renders the top bar (login state, theme switch); re-check cheaply instead of observing the whole tree.
    setInterval(() => this.syncNavButton(), 2000);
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
