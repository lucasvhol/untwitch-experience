'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

function openPanel(opts) {
  const ctx = loadTF(opts);
  ctx.TF.panel.open();
  const $ = (sel) => ctx.TF.panel.root.querySelector(sel);
  const $$ = (sel) => [...ctx.TF.panel.root.querySelectorAll(sel)];
  const tab = (name) => $(`nav [data-tab="${name}"]`).click();
  ctx.TF.onSettings(() => { if (ctx.TF.panel.isOpen()) ctx.TF.panel.refreshValues(); });
  return { ...ctx, $, $$, tab };
}

test('schema covers every setting exactly once, and select options match enums', () => {
  const { TF } = loadTF();
  const keys = TF.SETTINGS_SCHEMA.filter((f) => !f.section).map((f) => f.key);
  assert.equal(new Set(keys).size, keys.length, 'no duplicates');
  assert.deepEqual([...keys].sort(), [...Object.keys(TF.DEFAULTS)].sort());
  for (const f of TF.SETTINGS_SCHEMA.filter((x) => x.type === 'select')) {
    assert.deepEqual([...f.options.map(([v]) => v)].sort(), [...TF.ENUMS[f.key]].sort(), f.key);
  }
  for (const s of TF.schemaSections()) assert.ok(TF.ICONS[s.icon], `icon for ${s.section}`);
});

test('opens in a shadow root with presets first and search focused', () => {
  const { TF, $, $$, window } = openPanel();
  assert.ok(window.document.getElementById('untw-settings-host').shadowRoot);
  assert.equal($('[role="dialog"]').getAttribute('aria-modal'), 'true');
  assert.deepEqual($$('nav [role="tab"]').map((t) => t.dataset.tab), ['Presets', ...TF.schemaSections().map((s) => s.section)]);
  assert.equal($$('.preset').length, Object.keys(TF.PRESETS).length);
  assert.equal(TF.panel.root.activeElement, $('.search'));
});

test('switches and segmented selects apply instantly and persist', () => {
  const { TF, $, tab, window } = openPanel();
  tab('Chat');
  $('[data-key="hideChatMessages"] input').click();
  assert.equal(TF.settings.hideChatMessages, true);
  $('[data-key="chatWidth"] [data-value="wide"]').click();
  assert.equal(TF.settings.chatWidth, 'wide');
  assert.equal($('[data-key="chatWidth"] [data-value="wide"]').getAttribute('aria-checked'), 'true');
  assert.equal(JSON.parse(window.localStorage.getItem('untwitch.settings')).chatWidth, 'wide');
});

test('search filters across sections and option names', () => {
  const { TF, $, $$, window } = openPanel();
  const search = $('.search');
  search.value = 'theatre';
  search.dispatchEvent(new window.Event('input'));
  assert.deepEqual($$('[data-key]').map((r) => r.dataset.key), ['autoTheatre']);
  search.value = 'wider';
  search.dispatchEvent(new window.Event('input'));
  assert.deepEqual($$('[data-key]').map((r) => r.dataset.key), ['chatWidth']);
  search.value = 'zzzz';
  search.dispatchEvent(new window.Event('input'));
  assert.ok($('.empty'));
  assert.ok(TF.panel.isOpen());
});

test('presets apply and show as active', () => {
  const { TF, $ } = openPanel();
  $('[data-preset="focus"]').click();
  assert.equal(TF.settings.hideHomeFeed, true);
  assert.equal($('[data-preset="focus"]').getAttribute('aria-pressed'), 'true');
  $('[data-action="reset-all"]').click();
  assert.equal(TF.settings.hideHomeFeed, false);
});

test('Escape clears search first, then closes', () => {
  const { TF, $, window } = openPanel();
  const search = $('.search');
  search.value = 'chat';
  search.dispatchEvent(new window.Event('input'));
  const esc = () => search.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
  esc();
  assert.equal(TF.panel.query, '');
  assert.ok(TF.panel.isOpen());
  esc();
  assert.equal(TF.panel.isOpen(), false);
});

test('menu theme follows Twitch dark mode in auto', () => {
  const { TF, window } = loadTF();
  assert.equal(TF.panelThemeFor('auto'), 'light');
  window.document.documentElement.classList.add('tw-root--theme-dark');
  assert.equal(TF.panelThemeFor('auto'), 'dark');
  assert.equal(TF.panelThemeFor('light'), 'light');
});

test('gear button mounts in the top bar and respects its setting', () => {
  const html = '<!doctype html><html><body><nav><div class="top-nav__menu"><div></div><div></div><div class="right"></div></div></nav></body></html>';
  const { TF, window } = loadTF({ html });
  TF.panel.syncNavButton();
  const gear = window.document.getElementById('untw-gear');
  assert.equal(gear.parentElement.className, 'right');
  gear.click();
  assert.ok(TF.panel.isOpen());
  TF.saveSettings({ navButton: false });
  TF.panel.syncNavButton();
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
