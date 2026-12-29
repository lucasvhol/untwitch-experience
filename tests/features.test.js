'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

test('redirectFor only redirects the bare front page', () => {
  const { TF } = loadTF();
  const following = TF.normalizeSettings({ homeRedirect: 'following' });
  assert.equal(TF.redirectFor('/', '', following), '/directory/following');
  assert.equal(TF.redirectFor('/', '', TF.normalizeSettings({ homeRedirect: 'browse' })), '/directory');
  assert.equal(TF.redirectFor('/', '?referrer=x', following), null);
  assert.equal(TF.redirectFor('/somestreamer', '', following), null);
  assert.equal(TF.redirectFor('/', '', TF.normalizeSettings({})), null);
});

const channelHtml = `<!doctype html><html><body>
  <div class="video-player"><button data-a-target="player-theatre-mode-button" aria-label="Theatre Mode (alt+t)"></button></div>
</body></html>`;

test('theatre mode applies once per channel and a manual exit sticks', () => {
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/somestreamer', html: channelHtml, stored: { autoTheatre: true } });
  const doc = window.document;
  const btn = doc.querySelector('[data-a-target="player-theatre-mode-button"]');
  let clicks = 0;
  btn.addEventListener('click', () => { clicks++; doc.querySelector('.video-player').classList.toggle('video-player--theatre'); });
  assert.equal(TF.features.applyTheatre(), true);
  assert.equal(clicks, 1);
  doc.querySelector('.video-player').classList.remove('video-player--theatre'); // user exits
  TF.features.applyTheatre();
  assert.equal(clicks, 1, 'does not fight the user on the same channel');
  window.history.pushState({}, '', '/otherstreamer');
  TF.checkNavigation();
  TF.features.applyTheatre();
  assert.equal(clicks, 2, 'applies again on the next channel');
  const visit = (path) => { window.history.pushState({}, '', path); TF.checkNavigation(); TF.features.onRoute(); TF.features.applyTheatre(); };
  doc.querySelector('.video-player').classList.remove('video-player--theatre');
  visit('/directory');
  visit('/otherstreamer');
  assert.equal(clicks, 3, 'and on a new visit to the same channel');
  doc.querySelector('.video-player').classList.remove('video-player--theatre');
  visit('/videos/123');
  assert.equal(clicks, 4, 'and on a past broadcast');
});

test('theatre waits for the player and skips when already active', () => {
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/somestreamer', stored: { autoTheatre: true } });
  assert.equal(TF.features.applyTheatre(), false, 'player not rendered yet');
  const doc = window.document;
  doc.body.append(TF.el('div', { class: 'persistent-player--theatre' }), TF.el('button', { 'aria-label': 'Sair do modo cinema (alt+t)' }));
  let clicks = 0;
  doc.querySelector('button').addEventListener('click', () => { clicks++; });
  assert.equal(TF.features.applyTheatre(), true);
  assert.equal(clicks, 0);
});

test('mature gate and bonus chest are clicked only when enabled', () => {
  const html = `<!doctype html><html><body>
    <button data-a-target="content-classification-gate-overlay-start-watching-button">Start Watching</button>
    <div class="community-points-summary"><button aria-label="Claim Bonus"><div class="claimable-bonus__icon"></div></button></div>
  </body></html>`;
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/somestreamer', html });
  const doc = window.document;
  const clicks = { gate: 0, bonus: 0 };
  doc.querySelector('[data-a-target^="content-classification"]').addEventListener('click', () => clicks.gate++);
  doc.querySelector('[aria-label="Claim Bonus"]').addEventListener('click', () => clicks.bonus++);
  TF.features.skipMatureGate();
  TF.features.claimBonus();
  assert.deepEqual({ ...clicks }, { gate: 0, bonus: 0 });
  TF.saveSettings({ skipMatureGate: true, autoClaimBonus: true });
  TF.features.skipMatureGate();
  TF.features.claimBonus();
  assert.deepEqual({ ...clicks }, { gate: 1, bonus: 1 });
});

test('front-page autoplay is paused, but the persistent mini player is left alone', () => {
  const html = `<!doctype html><html><body><div class="root-scrollable__wrapper">
    <div class="front-page-carousel"><video id="a"></video></div>
    <div class="persistent-player"><video id="b"></video></div></div></body></html>`;
  const { TF, window } = loadTF({ html });
  const paused = [];
  for (const v of window.document.querySelectorAll('video')) {
    Object.defineProperty(v, 'paused', { value: false, configurable: true });
    v.pause = () => paused.push(v.id);
  }
  TF.features.stopHomeAutoplay();
  assert.deepEqual(paused, ['a']);
  TF.features.watchAutoplay();
  const start = () => window.document.getElementById('a').dispatchEvent(new window.Event('play'));
  start(); // the carousel moved on by itself, any time later
  assert.deepEqual(paused, ['a', 'a']);
  TF.features.playerUsedAt = window.performance.now();
  start();
  assert.deepEqual(paused, ['a', 'a'], 'pressing play yourself works');
});

test('home note appears only with the front page hidden, on the front page', () => {
  const html = '<!doctype html><html><body><main class="twilight-main"><div class="root-scrollable__wrapper"><div>feed</div></div></main></body></html>';
  const { TF, window } = loadTF({ html });
  const doc = window.document;
  TF.features.syncHomeNote();
  assert.equal(doc.getElementById('untwitch-home-note'), null);
  TF.saveSettings({ hideHomeFeed: true });
  TF.features.syncHomeNote();
  const note = doc.getElementById('untwitch-home-note');
  assert.ok(note);
  assert.deepEqual([...note.querySelectorAll('a')].map((a) => a.getAttribute('href')), ['/directory/following', '/directory', '/search']);
  window.history.pushState({}, '', '/somestreamer');
  TF.checkNavigation();
  TF.features.syncHomeNote();
  assert.equal(doc.getElementById('untwitch-home-note'), null);
});

test('linkKind maps Twitch links to shelf kinds', () => {
  const { TF } = loadTF();
  assert.equal(TF.linkKind('/somestreamer'), 'live');
  assert.equal(TF.linkKind('/videos/123456'), 'videos');
  assert.equal(TF.linkKind('/somestreamer/clip/Abc-123'), 'clips');
  assert.equal(TF.linkKind('https://clips.twitch.tv/Abc'), 'clips');
  assert.equal(TF.linkKind('/directory/category/just-chatting'), 'categories');
  assert.equal(TF.linkKind('/directory/game/Fortnite'), 'categories');
  assert.equal(TF.linkKind('/settings/profile'), '');
});

// Front page structure captured from live twitch.tv (Dec 2026), with pt-BR titles: rows are children of one list,
// "Continue watching" uses <h3>, and category cards have <h2> titles of their own.
const homeHtml = `<!doctype html><html><body><main class="twilight-main"><div class="root-scrollable__wrapper">
  <div class="front-page-carousel"><video></video></div>
  <section data-a-target="front-page-main-content"><div class="common-centered-column"><div><div><div class="list">
    <div id="s-live"><div><div><div><h2><a href="/directory/all">Canais ao vivo</a> que achamos que você vai gostar</h2></div></div></div>
      <article><a href="/matty_ow"><img></a><a href="/matty_ow"><img class="avatar"></a><h3>stream</h3>
        <a href="/directory/category/overwatch">Overwatch</a></article><button>Mostrar mais</button></div>
    <div id="s-vods"><header><div><h3 data-a-target="followed-videos-continue-watching-header">Continuar assistindo</h3></div></header>
      <article><a href="/videos/111"><img></a><a href="/rileycs_"><img></a><h3>67</h3></article></div>
    <div id="s-cats"><div><h2><a href="/directory">Categorias</a> que achamos que vai gostar</h2></div>
      <div><div><a href="/directory/category/deadlock"><img></a><h2>Deadlock</h2></div>
        <div><a href="/directory/category/fortnite"><img></a><h2>Fortnite</h2></div></div></div>
    <div id="s-clips"><h2>Clipes</h2><a href="/kaicenat/clip/Abc"><img></a><a href="/kaicenat"><img></a></div>
    <div id="s-none"></div>
  </div></div></div></div></section>
</div></main></body></html>`;

test('findShelves tags each front-page row by its links, in any language', () => {
  const { TF, window } = loadTF({ html: homeHtml });
  const doc = window.document;
  const found = TF.findShelves(doc.querySelector('.root-scrollable__wrapper')).map(([el, kind]) => [el.id, kind]);
  assert.deepEqual(plain(found), [['s-live', 'live'], ['s-vods', 'videos'], ['s-cats', 'categories'], ['s-clips', 'clips']]);
  TF.features.markShelves();
  assert.equal(doc.getElementById('s-cats').dataset.untwitchShelf, 'categories');
  assert.equal(doc.getElementById('s-none').dataset.untwitchShelf, undefined);
});

test('per-shelf settings hide only their rows on the front page', () => {
  const { TF, window } = loadTF({ html: homeHtml, stored: { hideHomeLiveRecs: true, hideHomeCategoryRecs: true, hideHomeCarousel: true } });
  TF.onNavigate(() => {});
  TF.features.markShelves();
  TF.applyLayout();
  const doc = window.document;
  const shown = (id) => window.getComputedStyle(doc.getElementById(id)).display !== 'none';
  assert.equal(shown('s-live'), false);
  assert.equal(shown('s-cats'), false);
  assert.equal(shown('s-vods'), true, 'continue watching stays');
  assert.equal(shown('s-clips'), true);
  assert.equal(window.getComputedStyle(doc.querySelector('.front-page-carousel')).display, 'none');
});

test('markTopNav tags the Turbo promo by its brand name and leaves other buttons alone', () => {
  const html = `<!doctype html><html><body><nav><div class="top-nav__menu"><div></div><div class="right">
    <button id="inbox" aria-label="Abrir notificações"></button>
    <button id="promo"><span>Ganhe 40% de desconto para o Turbo · Termina em 2d 14h</span></button>
    <button id="adfree"><svg></svg>Sem anúncios</button><button id="named" data-a-target="login-button">Entrar</button>
    <div role="dialog"><button id="item">Sair</button></div><a id="link" href="/turbo"></a><button id="untw-gear">Turbo</button></div></div></nav></body></html>`;
  const { TF, window } = loadTF({ html, stored: { hideTurboPromo: true } });
  TF.features.markTopNav();
  const doc = window.document;
  assert.ok(doc.getElementById('promo').hasAttribute('data-untwitch-turbo'));
  assert.ok(doc.getElementById('link').hasAttribute('data-untwitch-turbo'));
  assert.ok(doc.getElementById('adfree').hasAttribute('data-untwitch-turbo'), 'also without the brand name');
  for (const id of ['named', 'item']) assert.ok(!doc.getElementById(id).hasAttribute('data-untwitch-turbo'), id);
  assert.ok(!doc.getElementById('inbox').hasAttribute('data-untwitch-turbo'));
  assert.ok(!doc.getElementById('untw-gear').hasAttribute('data-untwitch-turbo'));
  TF.applyLayout();
  assert.equal(window.getComputedStyle(doc.getElementById('promo')).display, 'none');
});

test('"For you" option hides only the sidebar title, never the followed list', () => {
  const html = `<!doctype html><html><body><div class="side-nav"><div class="side-bar-contents"><nav>
    <div class="side-nav__title"><h3>For You</h3></div>
    <div class="side-nav-section" id="followed"><div class="followed-side-nav-header"></div><a href="/a"><img></a></div>
    <div class="side-nav-section" id="recs"><div class="side-nav-header"><h3>Live Channels</h3></div></div>
  </nav></div></div></body></html>`;
  const { TF, window } = loadTF({ html, stored: { hideSideNavHeader: true, hideRecommendedChannels: false } });
  TF.applyLayout();
  const doc = window.document;
  const shown = (sel) => window.getComputedStyle(doc.querySelector(sel)).display !== 'none';
  assert.equal(shown('.side-nav__title'), false);
  assert.equal(shown('#followed'), true);
  assert.equal(shown('.side-bar-contents'), true);
  assert.equal(shown('#recs'), true);
  TF.saveSettings({ hideRecommendedChannels: true });
  TF.applyLayout();
  assert.equal(shown('#recs'), false, 'recommended sections hidden by structure, not translated labels');
  assert.equal(shown('#followed'), true);
});

test('directory sort is forced only on sortable pages without a sort already', () => {
  const { TF } = loadTF();
  const s = TF.normalizeSettings({ directorySort: 'VIEWER_COUNT_ASC' });
  assert.equal(TF.redirectFor('/directory/category/just-chatting', '', s), '/directory/category/just-chatting?sort=VIEWER_COUNT_ASC');
  assert.equal(TF.redirectFor('/directory/all', '?filter=x', s), '/directory/all?filter=x&sort=VIEWER_COUNT_ASC');
  assert.equal(TF.redirectFor('/directory/category/valorant', '?sort=RECENT', s), null, 'a chosen order wins');
  assert.equal(TF.redirectFor('/directory/following', '', s), null);
  assert.equal(TF.redirectFor('/directory', '', s), null);
  assert.equal(TF.redirectFor('/somestreamer', '', s), null);
  assert.equal(TF.redirectFor('/directory/category/valorant', '', TF.normalizeSettings({})), null);
});

test('Following page rows take the kind of the last header, without reading titles', () => {
  // Captured from live twitch.tv (Dec 2026): a header row can be followed by separate content rows.
  const html = `<!doctype html><html><body><main><div class="common-centered-column"><div>
    <div id="stories"><h2 class="sr-only"></h2><div class="scrollable-area"></div></div><div></div>
    <div class="skip-to-target"><div>
      <div id="live"><h3 class="tw-title" data-a-target="live-channels-header"></h3></div>
      <div id="rec"><h2 class="tw-title"></h2><article><h4></h4></article></div>
      <div id="cw"><h3 class="tw-title" data-a-target="followed-videos-continue-watching-header"></h3></div><div id="cw2"></div>
      <div id="vids"><h3 class="tw-title" data-a-target="followed-videos-header"></h3></div><div id="vids2"></div>
    </div></div></div></div></main></body></html>`;
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/directory/following', html, stored: { hideFollowingRecs: true, hideFollowingContinue: true } });
  const rows = Object.fromEntries(TF.findFollowingRows(window.document).map(([el, kind]) => [el.id, kind]));
  assert.deepEqual(rows, { live: 'other', rec: 'recommended', cw: 'continue', cw2: 'continue', vids: 'other', vids2: 'other' });
  TF.features.markFollowingRows();
  window.document.documentElement.dataset.untwitchRoute = 'following';
  TF.applyLayout();
  const shown = (id) => window.getComputedStyle(window.document.getElementById(id)).display !== 'none';
  assert.deepEqual(['live', 'rec', 'cw', 'cw2', 'vids', 'vids2'].map(shown), [true, false, false, false, true, true]);
});

test('blocked categories, channels and tags hide the whole grid cell, and unblocking restores it', () => {
  const card = (id, ch, tag) => `<div id="${id}"><div><article><a href="/${ch}"><img></a><a href="/${ch}/videos">x</a>
    <a href="/directory/category/just-chatting">Just Chatting</a><button class="tw-tag">${tag}</button></article></div></div>`;
  const html = `<!doctype html><html><body><main><div class="tw-tower">${card('a', 'one', 'English')}${card('b', 'two', 'Português')}
    <div id="g"><div class="game-card"><h2>Pokémon GO</h2></div></div></div></main></body></html>`;
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/directory', html });
  const hidden = (patch) => {
    TF.saveSettings({ blockedCategories: [], blockedChannels: [], blockedTags: [], ...patch });
    TF.features.markBlocked();
    return [...window.document.querySelectorAll('[data-untwitch-blocked]')].map((e) => e.id);
  };
  assert.deepEqual(hidden({ blockedChannels: ['One'] }), ['a']);
  assert.deepEqual(hidden({ blockedTags: ['portugues'] }), ['b']);
  assert.deepEqual(hidden({ blockedCategories: ['Just Chatting'] }), ['a', 'b']);
  assert.deepEqual(hidden({ blockedCategories: ['pokemon go'] }), ['g']);
  assert.deepEqual(hidden({}), []);
});

test('followed channels expand until an offline one shows', () => {
  const html = `<!doctype html><html><body><div class="side-nav-section"><div class="followed-side-nav-header"></div>
    <button data-a-target="side-nav-show-more-button"></button></div></body></html>`;
  const { TF, window } = loadTF({ html });
  const btn = window.document.querySelector('button');
  let clicks = 0;
  btn.addEventListener('click', () => { if (++clicks === 2) btn.before(TF.el('div', { class: 'side-nav-card__avatar--offline' })); });
  assert.equal(TF.features.expandFollows(), true, 'off');
  TF.saveSettings({ expandFollows: true });
  for (let i = 0; i < 5; i++) TF.features.expandFollows();
  assert.equal(clicks, 2);
});

test('raids go back to the channel; other visits do not', () => {
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/one', stored: { blockRaids: true } });
  let back = 0;
  window.history.back = () => { back++; };
  const visit = (url) => { window.history.pushState({}, '', url); TF.checkNavigation(); return TF.features.blockRaid(); };
  TF.features.blockRaid();
  assert.equal(visit('/two'), false);
  assert.equal(visit('/three?referrer=raid'), true);
  assert.equal(back, 1);
  visit('/directory');
  assert.equal(visit('/four?referrer=raid'), false, 'not coming from a channel');
});

test('the wheel moves the volume slider only over the player and in the chosen mode', () => {
  const html = `<!doctype html><html><body><div class="video-player"><video></video>
    <input type="range" min="0" max="1" step="0.01" value="0.5" data-a-target="player-volume-slider"></div><p></p></body></html>`;
  const { TF, window } = loadTF({ html, stored: { wheelVolume: 'wheel' } });
  const doc = window.document;
  const slider = doc.querySelector('input');
  slider.value = '0.5';
  let inputs = 0;
  slider.addEventListener('input', () => { inputs++; });
  TF.features.syncWheel();
  const wheel = (sel, init) => {
    const e = new window.WheelEvent('wheel', { bubbles: true, cancelable: true, ...init });
    doc.querySelector(sel).dispatchEvent(e);
    return e.defaultPrevented;
  };
  assert.equal(wheel('video', { deltaY: -100 }), true);
  assert.equal(slider.value, '0.55');
  assert.equal(wheel('p', { deltaY: -100 }), false);
  assert.equal(wheel('video', { deltaY: -100, ctrlKey: true }), false, 'browser zoom');
  TF.saveSettings({ wheelVolume: 'shift' });
  assert.equal(wheel('video', { deltaY: 100 }), false);
  assert.equal(wheel('video', { deltaX: 100, shiftKey: true }), true);
  assert.equal(Number(slider.value), 0.5);
  TF.saveSettings({ wheelVolume: 'off' });
  TF.features.syncWheel();
  assert.equal(TF.features.wheelHandler, null);
  assert.equal(inputs, 2);
});

test('once Twitch runs, redirects go through its router instead of reloading', () => {
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/one', stored: { homeRedirect: 'following' } });
  let pops = 0;
  window.addEventListener('popstate', () => { pops++; });
  window.history.pushState({}, '', '/');
  TF.checkNavigation();
  assert.equal(TF.features.redirect(), true);
  assert.equal(window.location.pathname, '/directory/following');
  assert.equal(pops, 1);
});
