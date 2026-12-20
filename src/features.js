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
