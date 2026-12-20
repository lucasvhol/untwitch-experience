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
});

test('theatre waits for the player and skips when already active', () => {
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/somestreamer', stored: { autoTheatre: true } });
  assert.equal(TF.features.applyTheatre(), false, 'player not rendered yet');
  const doc = window.document;
  doc.body.append(TF.el('button', { 'data-a-target': 'player-theatre-mode-button', 'aria-label': 'Exit Theatre Mode (alt+t)' }));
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
  assert.equal(window.document.getElementById('a').muted, true);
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

// Front page as it renders in pt-BR: titles are translated, so only links tell the rows apart.
const homeHtml = `<!doctype html><html><body><main class="twilight-main"><div class="root-scrollable__wrapper">
  <div class="front-page-carousel"><video></video></div>
  <div id="s-live"><div><h2><a href="/directory/all">Canais ao vivo</a> que achamos que você vai gostar</h2></div>
    <div><article><a href="/matty_ow"><img></a><a href="/matty_ow"><img class="avatar"></a><h3>stream</h3>
      <a href="/directory/category/overwatch">Overwatch</a></article></div>
    <button>Mostrar mais</button></div>
  <div id="s-vods"><h2>Continuar assistindo</h2>
    <article><a href="/videos/111"><img></a><a href="/rileycs_"><img></a><h3>67</h3></article></div>
  <div id="s-cats"><h2><a href="/directory">Categorias</a> que achamos que vai gostar</h2>
    <div><a href="/directory/category/deadlock"><img></a><a href="/directory/category/fortnite"><img></a></div></div>
  <div id="s-clips"><h2>Clipes</h2><a href="/kaicenat/clip/Abc"><img></a><a href="/kaicenat"><img></a></div>
  <div id="s-none"><h2>No cards yet</h2></div>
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
    <a id="link" href="/turbo"></a><button id="untw-gear">Turbo</button></div></div></nav></body></html>`;
  const { TF, window } = loadTF({ html, stored: { hideTurboPromo: true } });
  TF.features.markTopNav();
  const doc = window.document;
  assert.ok(doc.getElementById('promo').hasAttribute('data-untwitch-turbo'));
  assert.ok(doc.getElementById('link').hasAttribute('data-untwitch-turbo'));
  assert.ok(!doc.getElementById('inbox').hasAttribute('data-untwitch-turbo'));
  assert.ok(!doc.getElementById('untw-gear').hasAttribute('data-untwitch-turbo'));
  TF.applyLayout();
  assert.equal(window.getComputedStyle(doc.getElementById('promo')).display, 'none');
});

test('markSideNav hides the "For you" title by its position next to the collapse arrow, not its text or classes', () => {
  const html = `<!doctype html><html><body><nav id="side-nav"><div class="Layout-sc-x">
    <div class="row-x"><div class="title-x"><h2>Para você</h2></div><div><button aria-label="Recolher"><svg></svg></button></div></div>
    <div class="section"><h3>Canais seguidos</h3><a href="/somestreamer"><img></a></div>
  </div></nav></body></html>`;
  const { TF, window } = loadTF({ html, stored: { hideSideNavHeader: true } });
  TF.features.markSideNav();
  TF.applyLayout();
  const doc = window.document;
  const shown = (el) => window.getComputedStyle(el).display !== 'none';
  assert.equal(shown(doc.querySelector('.title-x')), false, 'title hidden');
  assert.equal(shown(doc.querySelector('button')), true, 'arrow stays');
  assert.equal(shown(doc.querySelector('.section')), true, 'channel list stays');
  assert.equal(doc.querySelectorAll('[data-untwitch-foryou]').length, 1);
});

test('markSideNav leaves a sidebar without a title row alone', () => {
  const html = `<!doctype html><html><body><nav id="side-nav"><div><button></button><a href="/x"><img></a><span>x</span></div></nav></body></html>`;
  const { TF, window } = loadTF({ html });
  TF.features.markSideNav();
  assert.equal(window.document.querySelectorAll('[data-untwitch-foryou]').length, 0);
});

test('markSideNav never hides channel lists, even when the first button sits above them', () => {
  // The first sidebar button is next to the followed list (no title row): tagging must bail out.
  const html = `<!doctype html><html><body><nav id="side-nav"><div class="wrap">
    <div><button><svg></svg></button></div>
    <div class="list"><h3>Followed Channels</h3><div role="group">
      <div><button>somestreamer</button><p>Just Chatting</p></div>
      <div><button>other</button><p>Valorant</p></div></div></div>
  </div></nav></body></html>`;
  const { TF, window } = loadTF({ html, stored: { hideSideNavHeader: true } });
  TF.features.markSideNav();
  assert.equal(window.document.querySelectorAll('[data-untwitch-foryou]').length, 0);
});

test('markSideNav tags only the title text in an English sidebar', () => {
  const html = `<!doctype html><html><body><div class="side-nav"><div class="side-nav-section">
    <div class="hdr"><h2 class="t"><span>For You</span></h2><div><button data-a-target="side-nav-arrow"><svg></svg></button></div></div>
    <div class="followed"><a href="/a"><img></a></div></div></div></body></html>`;
  const { TF, window } = loadTF({ html });
  TF.features.markSideNav();
  const tagged = [...window.document.querySelectorAll('[data-untwitch-foryou]')];
  assert.deepEqual(tagged.map((el) => el.className), ['t']);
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
