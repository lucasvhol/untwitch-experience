/* background.js: the toolbar button toggles the settings menu in the current Twitch tab, or opens Twitch. */
'use strict';

browser.action.onClicked.addListener(async (tab) => {
  try {
    await browser.tabs.sendMessage(tab.id, { type: 'untwitch:toggle-panel' });
  } catch (_) {
    // No content script in this tab (not twitch.tv, or a privileged page): open Twitch instead.
    await browser.tabs.create({ url: 'https://www.twitch.tv/' });
  }
});
