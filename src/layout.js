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
    '.side-nav [data-a-target="side-nav-header-expanded"] .side-nav-header-text',
    '.side-nav .side-nav-header-text',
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
