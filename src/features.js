/* features.js: small JS behaviors that CSS can't do (redirects, one-time clicks, autoplay). */

TF.HOME_TARGETS = Object.freeze({ following: '/directory/following', browse: '/directory' });

/** Where should a page be redirected? Returns a path or null. Pure (unit-tested). */
TF.redirectFor = function redirectFor(pathname, search, s) {
  const target = TF.HOME_TARGETS[s.homeRedirect];
  if (target && TF.routeFor(pathname).name === 'home' && !search) return target;
  return null;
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

  stopTimers: [],

  onRoute() {
    if (this.redirect()) return;
    for (const stop of this.stopTimers) stop();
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
  },
};
