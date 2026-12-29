/* presets.js: one-click declutter levels, and settings backups. */

/** Settings a preset never touches: behaviors, chat sizing, look and menu preferences are personal choices. */
TF.PRESET_KEEP = Object.freeze(['homeRedirect', 'directorySort', 'stopHomeAutoplay', 'autoTheatre', 'skipMatureGate', 'autoClaimBonus',
  'expandFollows', 'blockRaids', 'wheelVolume', 'blockedCategories', 'blockedChannels', 'blockedTags', 'channelOverrides',
  'hideSideNav', 'hideChatMessages', 'chatWidth', 'chatFontSize', 'minimalNav', 'siteFont', 'squareAvatars', 'reduceAnimations', 'customCss',
  'panelTheme', 'navButton', 'floatingButton', 'hotkey', 'language']);

TF.PRESETS = Object.freeze({
  twitch: {
    label: 'Twitch default',
    desc: 'Show everything Twitch shows.',
    settings: { hideRecommendedChannels: false, hideStories: false, hidePrimeLoot: false },
  },
  balanced: {
    label: 'Balanced',
    desc: 'No recommendations or upsells. Everything you follow stays.',
    settings: {
      hideRecommendedChannels: true, hideStories: true, hidePrimeLoot: true, hideBits: true, hideLeaderboard: true,
      hideGiftButtons: true, hideCelebrations: true, hidePinnedHypeChat: true,
      hideHomeCarousel: true, hideHomeLiveRecs: true, hideHomeCategoryRecs: true, hideHomeClips: true, hideTurboPromo: true,
      hideFollowingStories: true, hideFollowingRecs: true, hideSaleBanners: true,
    },
  },
  focus: {
    label: 'Focus',
    desc: 'Only what you came for: no front page, counts or overlays.',
    settings: {
      hideHomeFeed: true, hideBrowseLink: true, hideViewerCounts: true, hideRecommendedChannels: true, hideStories: true,
      hideOfflineFollows: true, hidePrimeLoot: true, hideBits: true, hideExtensions: true, hidePanels: true,
      hideLeaderboard: true, hideGiftButtons: true, hideCelebrations: true, hideCommunityHighlights: true,
      hidePinnedHypeChat: true, hideTurboPromo: true, hideNotifications: true, hideWhispers: true, hideSideNavHeader: true,
      hideFollowingStories: true, hideFollowingRecs: true, hideFollowingContinue: true, hideSaleBanners: true,
    },
  },
});

/** Settings as a JSON backup. */
TF.exportSettings = () => JSON.stringify({ app: 'untwitch', version: TF.VERSION, settings: TF.settings }, null, 2);

/** Settings from a backup, or null when the text isn't one. Unknown or invalid values fall back to defaults. Pure (unit-tested). */
TF.parseBackup = function parseBackup(text) {
  try {
    const data = JSON.parse(text);
    if (data.app !== 'untwitch' || !data.settings || typeof data.settings !== 'object') return null;
    return TF.normalizeSettings(data.settings);
  } catch (_) { return null; }
};

/** Name of the preset the settings currently match, or ''. Pure (unit-tested). */
TF.activePreset = function activePreset(current) {
  const same = (a, b) => Object.keys(TF.DEFAULTS).every((k) => TF.PRESET_KEEP.includes(k) || a[k] === b[k]);
  for (const name of Object.keys(TF.PRESETS)) {
    if (same(TF.presetSettings(name, current), current)) return name;
  }
  return '';
};

/** Settings after applying a preset: non-kept settings reset to defaults, then the preset on top. Pure (unit-tested). */
TF.presetSettings = function presetSettings(name, current) {
  const preset = TF.PRESETS[name];
  if (!preset) return TF.normalizeSettings(current);
  const out = { ...TF.DEFAULTS };
  for (const key of TF.PRESET_KEEP) out[key] = current[key];
  return TF.normalizeSettings({ ...out, ...preset.settings });
};
