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
