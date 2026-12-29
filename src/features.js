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
