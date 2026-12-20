/* presets.js: one-click declutter levels. */

/** Settings a preset never touches: behaviors, chat sizing, look and menu preferences are personal choices. */
TF.PRESET_KEEP = Object.freeze(['homeRedirect', 'directorySort', 'stopHomeAutoplay', 'autoTheatre', 'skipMatureGate', 'autoClaimBonus',
  'hideSideNav', 'hideChatMessages', 'chatWidth', 'chatFontSize', 'siteFont', 'squareAvatars', 'reduceAnimations',
  'panelTheme', 'navButton']);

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
    },
  },
});

/** Name of the preset the settings currently match, or ''. Pure (unit-tested). */
TF.activePreset = function activePreset(current) {
  const same = (a, b) => Object.keys(TF.DEFAULTS).every((k) => a[k] === b[k]);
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
