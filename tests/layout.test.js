'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF } = require('./helpers');

test('defaults only emit the rules that are on by default', () => {
  const { TF } = loadTF();
  const css = TF.buildLayoutCss(TF.DEFAULTS);
  const on = Object.keys(TF.LAYOUT_RULES).filter((k) => TF.DEFAULTS[k]);
  for (const k of Object.keys(TF.LAYOUT_RULES)) assert.equal(css.includes(`/* ${k} */`), on.includes(k), k);
  for (const k of Object.keys(TF.LAYOUT_VALUE_RULES)) assert.equal(TF.LAYOUT_VALUE_RULES[k](TF.DEFAULTS[k]), '', k);
});

test('every boolean setting with CSS is a known setting', () => {
  const { TF } = loadTF();
  for (const k of [...Object.keys(TF.LAYOUT_RULES), ...Object.keys(TF.LAYOUT_VALUE_RULES)]) assert.ok(k in TF.DEFAULTS, k);
});

test('every generated stylesheet parses, and every rule hides or styles something', () => {
  const { TF, window } = loadTF();
  const all = Object.fromEntries(Object.keys(TF.DEFAULTS).map((k) => [k, typeof TF.DEFAULTS[k] === 'boolean' ? true : TF.DEFAULTS[k]]));
  for (const [k, values] of Object.entries(TF.ENUMS)) {
    for (const v of values) {
      const css = TF.buildLayoutCss({ ...all, [k]: v });
      const style = window.document.createElement('style');
      style.textContent = css;
      window.document.head.append(style);
      assert.ok(style.sheet.cssRules.length > 10, `${k}=${v} produced rules`);
      style.remove();
    }
  }
});

test('home feed rules are scoped to the home route', () => {
  const { TF } = loadTF();
  for (const line of TF.LAYOUT_RULES.hideHomeFeed.split(',')) {
    if (line.includes('{')) continue;
    assert.match(line, /html\[data-untwitch-route="home"\]/);
  }
});

test('value rules map choices to CSS', () => {
  const { TF } = loadTF();
  assert.match(TF.LAYOUT_VALUE_RULES.chatWidth(420), /--untwitch-chat-width: 42rem/);
  assert.match(TF.LAYOUT_VALUE_RULES.chatFontSize('large'), /font-size: 1\.6rem/);
  assert.match(TF.LAYOUT_VALUE_RULES.siteFont('arial'), /Arial/);
});

test('applyLayout injects and updates a single style element', () => {
  const { TF, window } = loadTF();
  TF.applyLayout();
  TF.saveSettings({ hideBits: true });
  TF.applyLayout();
  const styles = window.document.querySelectorAll('#untwitch-layout');
  assert.equal(styles.length, 1);
  assert.match(styles[0].textContent, /get-bits-button/);
});

test('unchanged CSS is not rewritten; custom CSS has its own element', async () => {
  const { TF, window } = loadTF({ stored: { customCss: 'a{color:red}' } });
  TF.applyLayout();
  const doc = window.document;
  let writes = 0;
  const obs = new window.MutationObserver((r) => { writes += r.length; });
  obs.observe(doc.getElementById('untwitch-layout'), { childList: true });
  TF.applyLayout();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(writes, 0);
  assert.equal(doc.getElementById('untwitch-custom').textContent, 'a{color:red}');
  TF.saveSettings({ customCss: '' });
  TF.applyLayout();
  assert.equal(doc.getElementById('untwitch-custom').textContent, '');
});

test('hiding viewer counts keeps the length and date of past broadcasts', () => {
  const html = `<!doctype html><html><body><a href="/one"><i class="tw-media-card-stat" id="live"></i></a>
    <a href="/videos/1"><i class="tw-media-card-stat" id="vod"></i></a><div class="game-card"><p class="game-card__ellipsis" id="game"></p></div></body></html>`;
  const { TF, window } = loadTF({ html, stored: { hideViewerCounts: true } });
  TF.applyLayout();
  const shown = (id) => window.getComputedStyle(window.document.getElementById(id)).display !== 'none';
  assert.deepEqual(['live', 'vod', 'game'].map(shown), [false, true, false]);
});
