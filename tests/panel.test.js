'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

const TOPNAV = '<!doctype html><html><body><nav><div class="top-nav__menu"><div></div><div></div><div class="right"></div></div></nav><p id="page">page</p></body></html>';

function openPanel(opts = {}) {
  const ctx = loadTF({ html: TOPNAV, ...opts });
  ctx.TF.panel.init();
  ctx.TF.panel.open();
  const $ = (sel) => ctx.TF.panel.root.querySelector(sel);
  const $$ = (sel) => [...ctx.TF.panel.root.querySelectorAll(sel)];
  const key = (target, k, extra = {}) =>
    target.dispatchEvent(new ctx.window.KeyboardEvent('keydown', { key: k, bubbles: true, composed: true, ...extra }));
  const search = (q) => { const s = $('.search'); s.value = q; s.dispatchEvent(new ctx.window.Event('input', { bubbles: true })); };
  const go = (cat) => { $('[data-action="all-settings"]').click(); $(`[data-cat="${cat}"]`).click(); };
  return { ...ctx, $, $$, key, search, go };
}

test('schema covers every setting exactly once, and select options match enums', () => {
  const { TF } = loadTF();
  const keys = TF.SETTINGS_SCHEMA.filter((f) => f.key).map((f) => f.key);
  assert.equal(new Set(keys).size, keys.length, 'no duplicates');
  assert.deepEqual([...keys].sort(), [...Object.keys(TF.DEFAULTS)].sort());
  for (const f of TF.SETTINGS_SCHEMA.filter((x) => x.type === 'select')) {
    assert.deepEqual([...f.options.map(([v]) => v)].sort(), [...TF.ENUMS[f.key]].sort(), f.key);
  }
  for (const s of TF.schemaSections()) assert.ok(TF.ICONS[s.icon], `icon for ${s.section}`);
});

test('quick view: Hide groups first, Behavior last, 16 to 20 known options without duplicates', () => {
  const { TF } = loadTF();
  const groups = TF.quickGroups();
  assert.deepEqual(plain(groups.map((g) => g.heading)),
    ['Hide in home and browse', 'Hide in sidebar and top bar', 'Hide in channel, player and chat', 'Behavior']);
  for (const g of groups) {
    assert.equal(g.hides, g.heading.startsWith('Hide'));
    for (const k of g.items.flatMap((i) => i.keys)) {
      assert.equal(typeof TF.DEFAULTS[k], 'boolean', k);
      assert.equal(k.startsWith('hide'), g.hides, `${k} is in the right kind of group`);
    }
  }
  const items = groups.flatMap((g) => g.items);
  assert.ok(items.length >= 16 && items.length <= 20, `${items.length} options`);
  const keys = items.flatMap((i) => i.keys);
  assert.equal(new Set(keys).size, keys.length, 'no duplicates');
});

test('opens on the quick toggles in a shadow root, search focused', () => {
  const { TF, $, $$, window } = openPanel();
  assert.ok(window.document.getElementById('untw-settings-host').shadowRoot);
  assert.equal($('[role="dialog"]').getAttribute('aria-labelledby'), 'untw-title');
  assert.equal(TF.panel.view, 'quick');
  assert.equal($('#untw-title').textContent, 'UnTwitch');
  assert.equal($$('main .switch').length, TF.quickGroups().reduce((n, g) => n + g.items.length, 0));
  assert.equal($('[data-action="back"]'), null, 'no back button on the first level');
  assert.ok(!$('header').textContent.includes('null'));
  assert.equal(TF.panel.root.activeElement, $('.search'));
});

test('quick switches toggle instantly, persist and keep focus', () => {
  const { TF, $, key, window } = openPanel();
  const input = () => $('.toggle[data-key="hideChatMessages"] input');
  assert.equal(input().getAttribute('role'), 'switch');
  assert.equal($('label[for="untw-hideChatMessages"]').textContent, 'Chat messages');
  input().focus();
  input().click();
  assert.equal(TF.settings.hideChatMessages, true);
  assert.equal(JSON.parse(window.localStorage.getItem('untwitch.settings')).hideChatMessages, true);
  assert.equal(input().checked, true, 're-rendered with new value');
  assert.equal(TF.panel.root.activeElement, input(), 'focus kept after re-render');
  key(input(), 'Enter');
  assert.equal(TF.settings.hideChatMessages, false, 'Enter works too');
  assert.equal(TF.panel.root.activeElement, input());
});

test('Promotions sets Prime, Bits and Turbo together and is mixed when they differ', () => {
  const { TF, $, go } = openPanel();
  const input = () => $('.toggle[data-key="promotions"] input');
  const values = () => ['hidePrimeLoot', 'hideBits', 'hideTurboPromo'].map((k) => TF.settings[k]);
  assert.deepEqual(values(), [true, false, false], 'defaults are unchanged');
  assert.equal(input().indeterminate, true);
  assert.equal(input().getAttribute('role'), null, 'the switch role has no mixed state');
  input().focus();
  input().click();
  assert.deepEqual(values(), [true, true, true]);
  assert.deepEqual([input().checked, input().indeterminate], [true, false]);
  assert.equal(TF.panel.root.activeElement, input());
  input().click();
  assert.deepEqual(values(), [false, false, false]);
  assert.deepEqual([input().checked, input().indeterminate], [false, false]);
  assert.ok(!Object.hasOwn(TF.settings, 'promotions'), 'not a setting of its own');
  go('Hide');
  $('[data-key="hideBits"] input').click();
  assert.deepEqual(values(), [false, true, false], 'individual switches still work');
});

test('Hide group titles count what is hidden, live, and show nothing at zero', () => {
  const { TF, $, $$ } = openPanel({ stored: { hideRecommendedChannels: false, hideStories: false, hidePrimeLoot: false } });
  const counts = () => $$('.group h2').map((h) => (h.querySelector('.count') || { textContent: '' }).textContent);
  assert.equal(TF.settings.stopHomeAutoplay, true);
  assert.deepEqual(counts(), ['', '', '', ''], 'Behavior never counts');
  $('[data-key="hideStories"] input').click();
  assert.deepEqual(counts(), ['', '1 hidden', '', '']);
  TF.saveSettings({ hideBits: true, hideHomeClips: true, hideViewerCounts: true });
  assert.deepEqual(counts(), ['2 hidden', '2 hidden', '', ''], 'a mixed Promotions counts as one');
  assert.equal($$('.group h2')[0].textContent, 'Hide in home and browse 2 hidden');
  TF.saveSettings({ language: 'pt', hideHomeClips: false });
  assert.deepEqual(counts(), ['1 oculto', '2 ocultos', '', '']);
});

test('All settings shows categories; a category opens its options; back returns', () => {
  const { TF, $, $$ } = openPanel();
  $('[data-action="all-settings"]').click();
  assert.equal(TF.panel.view, 'all');
  assert.equal($('header').textContent, 'All settings', 'no stray text in the header');
  assert.deepEqual($$('[data-cat]').map((b) => b.dataset.cat), ['Presets', ...TF.schemaSections().map((s) => s.section)]);
  for (const b of $$('[data-cat]')) assert.ok(b.querySelector('.ico svg').children.length > 0, `${b.dataset.cat} icon`);
  $('[data-cat="Chat"]').click();
  assert.equal($('#untw-title').textContent, 'Chat');
  $('[data-key="chatFontSize"] [data-value="large"]').click();
  assert.equal(TF.settings.chatFontSize, 'large');
  assert.equal($('[data-key="chatFontSize"] [data-value="large"]').getAttribute('aria-checked'), 'true');
  $('[data-action="back"]').click();
  assert.equal(TF.panel.view, 'all');
  $('[data-action="back"]').click();
  assert.equal(TF.panel.view, 'quick');
});

test('Hide category shows sub-headings and descriptions', () => {
  const { TF, $$, go } = openPanel();
  go('Hide');
  assert.deepEqual($$('main h2').map((h) => h.textContent), ['Home and browse', 'Following page', 'Sidebar and top bar', 'Channel and player', 'Chat']);
  assert.equal($$('main .row').length, TF.schemaSections().find((s) => s.section === 'Hide').fields.length);
  assert.ok($$('main .row .desc').length > 0);
});

test('search finds settings from any level; Escape clears, then goes back, then closes', () => {
  const { TF, $, $$, key, search, go } = openPanel();
  go('Menu');
  search('theatre mode by default');
  assert.deepEqual($$('main [data-key]').map((r) => r.dataset.key), ['autoTheatre']);
  search('chat width');
  assert.deepEqual($$('main [data-key]').map((r) => r.dataset.key), ['chatWidth']);
  search('zzz');
  assert.match($('.empty').textContent, /No settings match/);
  key($('.search'), 'Escape');
  assert.equal($('.search').value, '', 'first Escape clears search');
  assert.ok($('[data-key="panelTheme"]'), 'back on the category it was on');
  key($('.search'), 'Escape');
  assert.equal(TF.panel.view, 'all');
  key($('.search'), 'Escape');
  assert.equal(TF.panel.view, 'quick');
  key($('.search'), 'Escape');
  assert.ok(!TF.panel.isOpen());
});

test('search finds every option by label, and by its earlier names', () => {
  const { TF, $$, search } = openPanel();
  const found = (q) => { search(q); return $$('main .row').map((r) => r.dataset.key); };
  for (const f of TF.SETTINGS_SCHEMA.filter((x) => x.key)) {
    for (const name of [f.label, ...(f.alias || [])]) assert.ok(found(name).includes(f.key), `${f.key}: ${name}`);
  }
  assert.deepEqual(found('live recs'), ['hideHomeLiveRecs']);
  assert.deepEqual(found('promotions'), ['hidePrimeLoot', 'hideBits', 'hideTurboPromo']);
  assert.ok(found('following page').length >= 3);
});

test('keys inside the panel do not reach Twitch hotkeys', () => {
  const { $, key, window } = openPanel();
  let leaked = 0;
  window.document.addEventListener('keydown', () => { leaked++; });
  key($('.search'), 't', { altKey: true });
  assert.equal(leaked, 0);
});

test('outside clicks close; clicks inside do not', () => {
  const { TF, $, window } = openPanel();
  $('main .switch').dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, composed: true }));
  assert.ok(TF.panel.isOpen());
  window.document.getElementById('page').dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true }));
  assert.ok(!TF.panel.isOpen());
});

test('presets mark the active one; reset everything restores defaults', () => {
  const { TF, $, $$, go } = openPanel();
  go('Presets');
  $('[data-preset="focus"]').click();
  assert.equal(TF.settings.hideHomeFeed, true);
  assert.deepEqual($$('.preset[aria-pressed="true"]').map((b) => b.dataset.preset), ['focus']);
  $('[data-action="reset-all"]').click();
  assert.equal(TF.settings.hideHomeFeed, false);
});

test('reset section only touches that section', () => {
  const { TF, $, go } = openPanel({ stored: { hideBits: true, squareAvatars: true } });
  go('Look');
  $('[data-action="reset-section"]').click();
  assert.equal(TF.settings.squareAvatars, false);
  assert.equal(TF.settings.hideBits, true);
});

test('theme: auto follows Twitch dark mode, explicit choice wins; changes elsewhere refresh', () => {
  const { TF, $, window, go } = openPanel();
  assert.equal($('.panel').dataset.theme, 'light');
  TF.panel.close();
  window.document.documentElement.classList.add('tw-root--theme-dark');
  TF.panel.open();
  assert.equal($('.panel').dataset.theme, 'dark');
  go('Menu');
  $('[data-key="panelTheme"] [data-value="light"]').click();
  assert.equal($('.panel').dataset.theme, 'light');
  TF.saveSettings({ panelTheme: 'dark' }); // e.g. another tab
  assert.equal($('.panel').dataset.theme, 'dark');
});

test('gear and Alt+U toggle the panel; gear follows its setting', () => {
  const { TF, window } = loadTF({ html: TOPNAV });
  TF.panel.init();
  TF.panel.syncNavButton();
  const gear = window.document.getElementById('untw-gear');
  assert.equal(gear.parentElement.className, 'right');
  gear.click();
  assert.ok(TF.panel.isOpen());
  gear.dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true }));
  gear.click();
  assert.ok(!TF.panel.isOpen(), 'gear click closes instead of close-then-reopen');
  const altU = () => window.document.body.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'u', altKey: true, bubbles: true }));
  altU();
  assert.ok(TF.panel.isOpen());
  altU();
  assert.ok(!TF.panel.isOpen());
  TF.saveSettings({ navButton: false });
  assert.equal(window.document.getElementById('untw-gear'), null);
});

test('the add-on toolbar message toggles the menu', () => {
  let listener = null;
  const setup = (w) => { w.browser = { runtime: { onMessage: { addListener: (fn) => { listener = fn; } } } }; };
  const { TF } = loadTF({ platform: 'extension', setup });
  TF.panel.init();
  listener({ type: 'untwitch:toggle-panel' });
  assert.ok(TF.panel.isOpen());
  listener({ type: 'other' });
  assert.ok(TF.panel.isOpen());
  listener({ type: 'untwitch:toggle-panel' });
  assert.equal(TF.panel.isOpen(), false);
});

test('header shows the icon when the build embeds one', () => {
  const ctx = loadTF();
  ctx.TF.panel.open();
  assert.equal(ctx.TF.panel.root.querySelector('header img.logo'), null);
  ctx.TF.panel.close();
  ctx.TF.ICON_URL = 'data:image/png;base64,AAAA';
  ctx.TF.panel.open();
  assert.equal(ctx.TF.panel.root.querySelector('header img.logo').getAttribute('src'), 'data:image/png;base64,AAAA');
});

test('the gear closes a menu opened with the shortcut; holding the shortcut does not flicker', () => {
  const { TF, window } = loadTF({ html: TOPNAV });
  TF.panel.init();
  TF.panel.syncNavButton();
  const gear = window.document.getElementById('untw-gear');
  const press = (repeat) => window.document.body.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'u', altKey: true, bubbles: true, repeat }));
  press(false);
  press(true);
  assert.ok(TF.panel.isOpen());
  gear.dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, composed: true }));
  gear.click();
  assert.ok(!TF.panel.isOpen());
});

test('every menu text has a Portuguese translation, and the menu switches language live', () => {
  const { TF, $, go } = openPanel();
  const texts = TF.SETTINGS_SCHEMA.flatMap((f) => [f.section, f.heading, f.label, f.desc, ...(f.alias || []), ...(f.options || []).map(([, t]) => t)]);
  for (const p of Object.values(TF.PRESETS)) texts.push(p.label, p.desc);
  for (const g of TF.quickGroups()) texts.push(g.heading, ...g.items.flatMap((i) => [i.label, i.hint]));
  const src = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'src', 'settings-panel.js'), 'utf8');
  for (const [, t] of src.matchAll(/TF\.t\('([^']+)'\)/g)) texts.push(t.replace('\\u2026', '\u2026'));
  assert.deepEqual([...new Set(texts.filter((t) => t && !Object.hasOwn(TF.PT, t)))], []);
  go('Menu');
  $('[data-key="language"] [data-value="pt"]').click();
  assert.equal($('.search').getAttribute('placeholder'), 'Buscar opções');
  assert.equal($('[data-key="language"] .label').textContent, 'Idioma do menu');
});

test('reset can be undone until something else changes', () => {
  const { TF, $, go } = openPanel({ stored: { hideBits: true } });
  go('Presets');
  $('[data-action="reset-all"]').click();
  assert.equal(TF.settings.hideBits, false);
  $('[data-action="undo"]').click();
  assert.equal(TF.settings.hideBits, true);
  assert.equal($('.notice').hidden, true);
  $('[data-action="reset-all"]').click();
  TF.saveSettings({ hidePanels: true });
  assert.equal($('[data-action="undo"]'), null);
});

test('block lists add on Enter and remove on click', () => {
  const { TF, $, key, go } = openPanel();
  go('Block');
  const input = () => $('[data-key="blockedTags"] input');
  input().value = 'English, Vtuber';
  key(input(), 'Enter');
  assert.deepEqual(plain(TF.settings.blockedTags), ['English', 'Vtuber']);
  $('[data-key="blockedTags"] .chip').click();
  assert.deepEqual(plain(TF.settings.blockedTags), ['Vtuber']);
});

test('the Channels section edits the open channel only', () => {
  const { TF, $, go } = openPanel({ url: 'https://www.twitch.tv/one' });
  go('Channels');
  $('[data-key="channel-autoTheatre"] [data-value="true"]').click();
  assert.deepEqual(plain(TF.settings.channelOverrides), { one: { autoTheatre: true } });
  assert.equal(TF.settings.autoTheatre, false);
  $('[data-key="channel-autoTheatre"] [data-value=""]').click();
  assert.deepEqual(plain(TF.settings.channelOverrides), {});
});

test('chat width slider previews while dragging and saves on release', () => {
  const { TF, $, window, go } = openPanel();
  go('Chat');
  const slider = $('[data-key="chatWidth"] input');
  slider.value = '500';
  slider.dispatchEvent(new window.Event('input'));
  assert.equal(TF.settings.chatWidth, 0);
  assert.match(window.document.getElementById('untwitch-layout').textContent, /50rem/);
  slider.dispatchEvent(new window.Event('change'));
  assert.equal(TF.settings.chatWidth, 500);
  $('[data-action="default-chatWidth"]').click();
  assert.equal(TF.settings.chatWidth, 0);
});

test('recording a shortcut replaces the old one without toggling the menu', () => {
  const { TF, $, key, go } = openPanel();
  go('Menu');
  const btn = $('[data-action="hotkey"]');
  btn.focus();
  btn.click();
  key(btn, 'u', { altKey: true, shiftKey: true });
  assert.equal(TF.settings.hotkey, 'Alt+Shift+U');
  assert.ok(TF.panel.isOpen());
});

test('the floating button opens the menu beside it, can be switched off, and stays out of popped-out chats', () => {
  const { TF, window } = loadTF({ html: TOPNAV });
  TF.panel.init();
  TF.panel.syncButtons();
  const button = () => window.document.getElementById('untw-float');
  const click = () => { button().dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, composed: true })); button().click(); };
  click();
  assert.ok(TF.panel.root.querySelector('.panel.corner'));
  click();
  assert.ok(!TF.panel.isOpen());
  TF.panel.syncButtons();
  assert.equal(window.document.querySelectorAll('#untw-float').length, 1);
  TF.saveSettings({ floatingButton: false });
  assert.equal(button(), null);
  assert.ok(window.document.getElementById('untw-gear'), 'the top bar button is separate');
  const popout = loadTF({ html: TOPNAV, url: 'https://www.twitch.tv/popout/one/chat' });
  popout.TF.panel.syncButtons();
  assert.equal(popout.window.document.getElementById('untw-float'), null);
});
