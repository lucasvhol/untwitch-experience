'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadTF, plain } = require('./helpers');

test('every preset only uses known, valid, non-kept settings', () => {
  const { TF } = loadTF();
  for (const key of TF.PRESET_KEEP) assert.ok(key in TF.DEFAULTS, key);
  for (const [name, p] of Object.entries(TF.PRESETS)) {
    for (const [key, val] of Object.entries(p.settings)) {
      assert.ok(key in TF.DEFAULTS, `${name}.${key} unknown`);
      assert.ok(!TF.PRESET_KEEP.includes(key), `${name}.${key} is a kept setting`);
      assert.equal(TF.normalizeSettings({ [key]: val })[key], val, `${name}.${key} invalid`);
    }
  }
});

test('applying a preset resets hides but keeps personal settings', () => {
  const { TF } = loadTF();
  const current = TF.normalizeSettings({ autoTheatre: true, chatWidth: 420, minimalNav: true, hidePanels: true, homeRedirect: 'following' });
  const s = TF.presetSettings('balanced', current);
  assert.equal(s.autoTheatre, true);
  assert.equal(s.chatWidth, 420);
  assert.equal(s.minimalNav, true, 'look settings stay');
  assert.equal(s.homeRedirect, 'following');
  assert.equal(s.hidePanels, false, 'hide reset to default');
  assert.equal(s.hideBits, true);
  const twitch = TF.presetSettings('twitch', current);
  for (const k of Object.keys(TF.LAYOUT_RULES)) {
    if (!TF.PRESET_KEEP.includes(k)) assert.equal(twitch[k], false, `twitch preset shows ${k}`);
  }
  assert.deepEqual(plain(TF.presetSettings('missing', current)), plain(current));
});

test('activePreset detects the applied preset', () => {
  const { TF } = loadTF();
  const base = TF.normalizeSettings({ autoClaimBonus: true, hideWhispers: true });
  assert.equal(TF.activePreset(base), '');
  for (const name of Object.keys(TF.PRESETS)) assert.equal(TF.activePreset(TF.presetSettings(name, base)), name);
});
