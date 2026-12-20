'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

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
