'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { after } = require('node:test');
const { JSDOM } = require('jsdom');

const open = [];
after(() => { for (const w of open) w.close(); });

const MODULES = ['core.js', 'layout.js', 'features.js', 'presets.js', 'i18n.js', 'settings-panel.js', 'main.js'];

/** Load all src modules into a fresh jsdom window with TF.TEST=true (main() not run). */
function loadTF({ url = 'https://www.twitch.tv/', html = '<!doctype html><html><head></head><body></body></html>', stored, platform = 'userscript', setup } = {}) {
  const dom = new JSDOM(html, { url, runScripts: 'outside-only' });
  if (stored !== undefined) dom.window.localStorage.setItem('untwitch.settings', JSON.stringify(stored));
  if (setup) setup(dom.window);
  const body = MODULES.map((m) => fs.readFileSync(path.join(__dirname, '..', 'src', m), 'utf8')).join('\n');
  dom.window.eval(`(function () { 'use strict'; const TF = { TEST: true, PLATFORM: ${JSON.stringify(platform)} };\n${body}\nwindow.__TF = TF; })();`);
  open.push(dom.window);
  return { dom, window: dom.window, TF: dom.window.__TF };
}

/** Copy a value from the jsdom realm into this one (deepStrictEqual compares prototypes). */
const plain = (v) => JSON.parse(JSON.stringify(v));

module.exports = { loadTF, plain };
