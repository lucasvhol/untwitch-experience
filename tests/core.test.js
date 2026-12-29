'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

test('normalizeSettings fills defaults, drops unknown keys and rejects bad values', () => {
  const { TF } = loadTF();
  const s = TF.normalizeSettings({ bogus: 1, hideHomeFeed: 'yes', homeRedirect: 'following', chatWidth: 'giant', chatFontSize: 'giant' });
  assert.equal(s.bogus, undefined);
  assert.equal(s.hideHomeFeed, false);
  assert.equal(s.homeRedirect, 'following');
  assert.equal(s.chatWidth, 0);
  assert.equal(s.chatFontSize, 'default');
  assert.deepEqual([...Object.keys(s)].sort(), [...Object.keys(TF.DEFAULTS)].sort());
  assert.deepEqual(plain(TF.normalizeSettings(null)), plain(TF.normalizeSettings({})));
});

test('every enum default is one of its allowed values', () => {
  const { TF } = loadTF();
  for (const [key, values] of Object.entries(TF.ENUMS)) assert.ok(values.includes(TF.DEFAULTS[key]), key);
});

test('settings persist to localStorage and notify listeners', () => {
  const { TF, window } = loadTF();
  let seen = null;
  TF.onSettings((s) => { seen = s; });
  TF.saveSettings({ hideBits: true });
  assert.equal(seen.hideBits, true);
  assert.equal(JSON.parse(window.localStorage.getItem('untwitch.settings')).hideBits, true);
});

test('stored settings are loaded on startup', () => {
  const { TF } = loadTF({ stored: { hideSideNav: true, chatWidth: 420 } });
  assert.equal(TF.settings.hideSideNav, true);
  assert.equal(TF.settings.chatWidth, 420);
});

test('extension platform writes browser.storage.local and adopts its value on startup', async () => {
  const writes = [];
  let stored = { hideStories: false, hidePanels: true };
  let onChanged = null;
  const tick = () => new Promise((r) => setTimeout(r, 0));
  const setup = (w) => {
    w.browser = { storage: {
      local: {
        get: async () => ({ 'untwitch.settings': stored }),
        set: async (v) => { writes.push(v); stored = v['untwitch.settings']; },
      },
      onChanged: { addListener: (fn) => { onChanged = fn; } },
    } };
  };
  const { TF, window } = loadTF({ platform: 'extension', setup, stored: { hidePanels: false } });
  assert.equal(TF.settings.hidePanels, false, 'sync cache first');
  TF.watchStorage();
  await tick();
  assert.equal(TF.settings.hidePanels, true, 'storage.local wins');
  assert.equal(JSON.parse(window.localStorage.getItem('untwitch.settings')).hidePanels, true, 'cache refreshed');
  stored = { hidePanels: false }; // changed in another tab
  onChanged({ 'untwitch.settings': { newValue: stored } }, 'local');
  await tick();
  assert.equal(TF.settings.hidePanels, false);
  TF.saveSettings({ hideBits: true });
  assert.equal(writes.at(-1)['untwitch.settings'].hideBits, true);
  // Two quick toggles: the late echo of the first one must not undo the second.
  const first = writes.at(-1)['untwitch.settings'];
  TF.saveSettings({ hideWhispers: true });
  onChanged({ 'untwitch.settings': { newValue: first } }, 'local');
  assert.equal(TF.settings.hideWhispers, true);
  await tick();
  assert.equal(TF.settings.hideWhispers, true);
});

test('reloadSettings picks up other tabs and is a no-op when unchanged', () => {
  const { TF, window } = loadTF({ stored: { hideBits: false } });
  let calls = 0;
  TF.onSettings(() => { calls += 1; });
  window.localStorage.setItem('untwitch.settings', JSON.stringify({ hideBits: true }));
  assert.equal(TF.reloadSettings(), true);
  assert.equal(TF.reloadSettings(), false);
  assert.equal(calls, 1);
});

test('el() builds nodes without innerHTML', () => {
  const { TF } = loadTF();
  const p = TF.el('p', { text: '<b>hi</b>' }, [TF.el('span', { text: 'c' }), null, 'd']);
  assert.equal(p.textContent, '<b>hi</b>cd');
  assert.equal(p.querySelector('b'), null);
});

test('routeFor classifies Twitch paths', () => {
  const { TF } = loadTF();
  const r = (p) => plain(TF.routeFor(p));
  assert.deepEqual(r('/'), { name: 'home', channel: '' });
  assert.deepEqual(r('/directory/following'), { name: 'following', channel: '' });
  assert.deepEqual(r('/directory/category/just-chatting'), { name: 'directory', channel: '' });
  assert.deepEqual(r('/search'), { name: 'search', channel: '' });
  assert.deepEqual(r('/videos/123'), { name: 'video', channel: '' });
  assert.deepEqual(r('/SomeStreamer'), { name: 'channel', channel: 'somestreamer' });
  assert.deepEqual(r('/somestreamer/videos'), { name: 'channel', channel: 'somestreamer' });
  assert.deepEqual(r('/somestreamer/clip/Abc-123'), { name: 'clip', channel: 'somestreamer' });
  assert.deepEqual(r('/settings/profile'), { name: 'other', channel: '' });
  assert.deepEqual(r('/popout/x/chat'), { name: 'other', channel: '' });
});

test('checkNavigation tags <html> with the route and notifies listeners once per URL', async () => {
  const { TF, window } = loadTF({ url: 'https://www.twitch.tv/' });
  const seen = [];
  TF.onNavigate((r) => seen.push(r.name));
  await new Promise((r) => setTimeout(r, 0)); // initial run waits for DOMContentLoaded
  assert.equal(window.document.documentElement.dataset.untwitchRoute, 'home');
  window.history.pushState({}, '', '/somestreamer');
  assert.equal(TF.checkNavigation(), true);
  assert.equal(TF.checkNavigation(), false);
  assert.equal(window.document.documentElement.dataset.untwitchRoute, 'channel');
  assert.deepEqual(seen, ['home', 'channel']);
});

test('injectStyle waits for <html> when run before it exists, then attaches once', async () => {
  const { TF, window } = loadTF();
  const { document } = window;
  document.documentElement.remove();
  TF.injectStyle('untw-x', 'a{}');
  TF.injectStyle('untw-x', 'b{}');
  document.append(document.createElement('html'));
  await new Promise((r) => setTimeout(r, 0));
  const styles = document.querySelectorAll('#untw-x');
  assert.equal(styles.length, 1);
  assert.equal(styles[0].textContent, 'b{}');
});

test('main() keeps initialising later modules when one throws', () => {
  const { TF } = loadTF();
  let panel = false;
  TF.features.init = () => { throw new Error('boom'); };
  TF.panel.init = () => { panel = true; };
  const err = console.error;
  console.error = () => {};
  try { TF.main(); } finally { console.error = err; }
  assert.equal(panel, true);
});

test('chat width migrates named sizes and clamps; lists and overrides are cleaned', () => {
  const { TF } = loadTF();
  const n = (raw) => plain(TF.normalizeSettings(raw));
  assert.equal(n({ chatWidth: 'wide' }).chatWidth, 420);
  assert.equal(n({ chatWidth: 'default' }).chatWidth, 0);
  assert.equal(n({ chatWidth: 5000 }).chatWidth, 800);
  assert.deepEqual(n({ blockedTags: [' English ', 'english', '', 4] }).blockedTags, ['English']);
  assert.deepEqual(n({ channelOverrides: { ok: { chatWidth: 'wide', hideBits: true }, 'Bad Name': { chatWidth: 300 }, none: {} } }).channelOverrides,
    { ok: { chatWidth: 420 } });
});

test('hotkeyFrom needs a modifier or a function key', () => {
  const { TF } = loadTF();
  const k = (e) => TF.hotkeyFrom({ ctrlKey: false, altKey: false, shiftKey: false, metaKey: false, ...e });
  assert.equal(k({ altKey: true, key: 'u', code: 'KeyU' }), 'Alt+U');
  assert.equal(k({ altKey: true, key: '\u00a8', code: 'KeyU' }), 'Alt+U', 'macOS dead key');
  assert.equal(k({ ctrlKey: true, shiftKey: true, key: '!', code: 'Digit1' }), 'Ctrl+Shift+1');
  assert.equal(k({ key: 'F2', code: 'F2' }), 'F2');
  assert.equal(k({ key: 'u', code: 'KeyU' }), '');
  assert.equal(k({ shiftKey: true, key: 'U', code: 'KeyU' }), '');
  assert.equal(k({ altKey: true, key: 'Alt', code: 'AltLeft' }), '');
  assert.equal(TF.normalizeSettings({ hotkey: 'U' }).hotkey, 'Alt+U');
});

test('channel settings override the general ones only on that channel', () => {
  const { TF } = loadTF({ url: 'https://www.twitch.tv/one', stored: { chatWidth: 300 } });
  TF.saveChannelSetting('one', 'chatWidth', 500);
  assert.equal(TF.effective().chatWidth, 500);
  assert.equal(TF.settingsFor('two').chatWidth, 300);
  assert.equal(TF.settingsFor('constructor').chatWidth, 300);
  TF.saveChannelSetting('one', 'chatWidth', undefined);
  assert.deepEqual(plain(TF.settings.channelOverrides), {});
});

test('backups round-trip; anything else is refused', () => {
  const { TF } = loadTF({ stored: { hideBits: true, blockedTags: ['English'] } });
  assert.deepEqual(plain(TF.parseBackup(TF.exportSettings())), plain(TF.settings));
  for (const bad of ['', 'null', '{}', '{"app":"other","settings":{}}']) assert.equal(TF.parseBackup(bad), null);
});
