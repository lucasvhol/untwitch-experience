/* settings-panel.js: the settings popover (UnTwitch icon in the top bar or the page's corner, the keyboard shortcut, the toolbar button, or the userscript menu).
 *
 * One compact popover with three levels: quick switches (TF.QUICK_GROUPS) -> "All settings"
 * category list -> one category's options, with a back button. Search covers every setting from any level.
 * Rendered inside a shadow root so Twitch's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

/** `alias`: earlier or related names, for search only. */
TF.SETTINGS_SCHEMA = [
  { section: 'Hide', icon: 'hide' },
  { heading: 'Home and browse' },
  { key: 'hideHomeFeed', label: 'Whole front page', desc: 'Everything below the top bar on twitch.tv/' },
  { key: 'hideHomeCarousel', label: 'Featured stream carousel' },
  { key: 'hideHomeLiveRecs', label: 'Recommended streams', desc: '"Live channels we think you\u2019ll like" and similar rows', alias: ['Live recs', 'Recommended live channels'] },
  { key: 'hideHomeCategoryRecs', label: 'Recommended categories', desc: '"Categories we think you\u2019ll like"', alias: ['Category recs'] },
  { key: 'hideHomeContinueWatching', label: 'Continue watching', desc: 'Past broadcasts and highlights rows' },
  { key: 'hideHomeClips', label: 'Clips', alias: ['Clip rows'] },
  { key: 'hideBrowseLink', label: 'Browse tab' },
  { key: 'hideViewerCounts', label: 'Viewer counts', desc: 'Sidebar, stream cards and channel pages' },
  { heading: 'Following page' },
  { key: 'hideFollowingStories', label: 'Stories on the Following page', alias: ['Following stories'] },
  { key: 'hideFollowingRecs', label: 'Following page recommendations', alias: ['Following recs', 'Recommended channels on the Following page'] },
  { key: 'hideFollowingContinue', label: 'Continue watching on the Following page', alias: ['Following videos'] },
  { heading: 'Sidebar and top bar' },
  { key: 'hideSideNav', label: 'Whole sidebar' },
  { key: 'hideRecommendedChannels', label: 'Recommended channels', desc: 'Your followed channels stay' },
  { key: 'hideStories', label: 'Stories' },
  { key: 'hideOfflineFollows', label: 'Offline followed channels', alias: ['Offline follows'] },
  { key: 'hideSideNavHeader', label: '"For you" sidebar title', desc: 'The collapse arrow stays' },
  { key: 'hidePrimeLoot', label: 'Prime Gaming loot', alias: ['Promotions'] },
  { key: 'hideBits', label: 'Get Bits buttons (diamond icon)', desc: 'Top bar and the bits button in chat', alias: ['Promotions'] },
  { key: 'hideWhispers', label: 'Whispers (private messages)' },
  { key: 'hideNotifications', label: 'Notifications inbox' },
  { key: 'hideTurboPromo', label: 'Turbo offers', desc: 'Discounts and the Turbo or "Get Ad-Free" button in the top bar', alias: ['Promotions'] },
  { heading: 'Channel and player' },
  { key: 'hideExtensions', label: 'Extensions over the player', desc: 'Panels and overlays drawn over the player', alias: ['Extension overlays'] },
  { key: 'hidePanels', label: 'About and channel panels', desc: 'Everything under the stream info on a channel page' },
  { key: 'hideLeaderboard', label: 'Gift and cheer leaderboards' },
  { key: 'hideGiftButtons', label: 'Gift sub buttons' },
  { key: 'hideCelebrations', label: 'Celebration effects', desc: 'Full-screen animations and seasonal banners' },
  { key: 'hideSaleBanners', label: 'Sale banners', desc: 'Gift sub sales and leaderboards above chat and on channel pages' },
  { heading: 'Chat' },
  { key: 'hideChatMessages', label: 'Chat messages', desc: 'The message box stays, so you can still talk' },
  { key: 'hideCommunityHighlights', label: 'Hype train, poll and drop banners', desc: 'Highlights stacked above chat, predictions included', alias: ['Highlight banners'] },
  { key: 'hidePinnedHypeChat', label: 'Pinned Hype Chats and recent events' },
  { section: 'Behavior', icon: 'player' },
  { key: 'homeRedirect', label: 'Opening twitch.tv goes to', type: 'select', options: [['off', 'Front page'], ['following', 'Following'], ['browse', 'Browse']] },
  { key: 'directorySort', label: 'Sort categories by', desc: 'Default order of live channels in a category; Twitch\u2019s menu still changes it',
    type: 'select', options: [['off', 'Twitch'], ['RELEVANCE', 'For you'], ['VIEWER_COUNT', 'Most viewers'], ['VIEWER_COUNT_ASC', 'Fewest'], ['RECENT', 'Newest']] },
  { key: 'stopHomeAutoplay', label: 'Stop front-page autoplay', desc: 'Featured streams play only when you press play', alias: ['Stop autoplay'] },
  { key: 'autoTheatre', label: 'Theatre mode by default', desc: 'Channels and past broadcasts, once per visit; leaving it sticks' },
  { key: 'wheelVolume', label: 'Volume with the mouse wheel', desc: 'Scroll over the player', type: 'select', options: [['off', 'Off'], ['wheel', 'Wheel'], ['shift', 'Shift + wheel']] },
  { key: 'expandFollows', label: 'Auto-expand followed channels', desc: 'Opens "Show More" until every live channel is listed', alias: ['Expand follows', 'Expand followed channels'] },
  { key: 'blockRaids', label: 'Don\u2019t follow raids', desc: 'Returns to the channel you were watching when it raids another one', alias: ['Block raids'] },
  { key: 'skipMatureGate', label: 'Skip the mature content warning', desc: 'Clicks "Start Watching" for you' },
  { key: 'autoClaimBonus', label: 'Auto-claim channel points bonus', alias: ['Claim bonus'] },
  { section: 'Chat', icon: 'chat' },
  { key: 'chatWidth', label: 'Chat width', type: 'range', step: 10 },
  { key: 'chatFontSize', label: 'Chat text size', type: 'select', options: [['default', 'Default'], ['small', 'Small'], ['large', 'Large'], ['huge', 'Huge']] },
  { section: 'Look', icon: 'look' },
  { key: 'minimalNav', label: 'Minimal top bar', desc: 'Slides away; hover the top edge to bring it back' },
  { key: 'siteFont', label: 'Font', type: 'select', options: [['default', 'Default'], ['system', 'System'], ['arial', 'Arial']] },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'reduceAnimations', label: 'Reduce animations', desc: 'Menus and pages switch instantly; the player is untouched' },
  { key: 'customCss', label: 'Custom CSS', desc: 'Added after UnTwitch\u2019s own styles. Only paste CSS you trust', type: 'text' },
  { section: 'Block', icon: 'block' },
  { key: 'blockedCategories', label: 'Blocked categories', desc: 'Hidden from Browse and the front page', type: 'list', placeholder: 'Just Chatting' },
  { key: 'blockedChannels', label: 'Blocked channels', desc: 'Not blocked on Twitch itself, only hidden for you', type: 'list', placeholder: 'channel_name' },
  { key: 'blockedTags', label: 'Blocked tags', desc: 'As shown on stream cards', type: 'list', placeholder: 'English' },
  { section: 'Channels', icon: 'channel' },
  { key: 'channelOverrides', label: 'Settings for one channel', desc: 'Override the general settings where you want something different', type: 'channels' },
  { section: 'Menu', icon: 'menu' },
  { key: 'panelTheme', label: 'Menu theme', type: 'select', options: [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] },
  { key: 'navButton', label: 'Menu button in the top bar', desc: 'The keyboard shortcut and toolbar button always open this menu' },
  { key: 'floatingButton', label: 'Floating menu button', desc: 'In the bottom left corner of every page, also in theatre mode' },
  { key: 'hotkey', label: 'Keyboard shortcut', desc: 'Click, then press Ctrl, Alt or Meta with a letter or number, or a function key', type: 'hotkey' },
  { key: 'language', label: 'Menu language', type: 'select', options: [['auto', 'Auto'], ['en', 'English'], ['pt', 'Portugu\u00EAs']] },
];

/**
 * Section icons: inline SVG drawn on a 24x24 grid with 2px round strokes (no asset files, no icon font).
 * Each entry is a list of [tag, attributes] children of the <svg>.
 */
TF.ICONS = {
  presets: [['path', { d: 'M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z' }],
    ['path', { d: 'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z' }]],
  hide: [['path', { d: 'M3 3l18 18' }],
    ['path', { d: 'M10.6 6.1A9.6 9.6 0 0 1 12 6c5 0 9 6 9 6a16.6 16.6 0 0 1-2.6 3.2' }],
    ['path', { d: 'M6.5 7.6C4.2 9.2 3 12 3 12s4 6 9 6a8.9 8.9 0 0 0 4.4-1.2' }],
    ['path', { d: 'M9.9 9.9a3 3 0 0 0 4.2 4.2' }]],
  player: [['rect', { x: '2', y: '5', width: '20', height: '14', rx: '3' }], ['path', { d: 'M10 9.2v5.6l4.6-2.8z' }]],
  chat: [['path', { d: 'M4 5h16v11H9l-5 4z' }], ['path', { d: 'M8 9.5h8M8 12.5h5' }]],
  look: [['path', { d: 'M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.8 17 3 12 3z' }],
    ['circle', { cx: '7.5', cy: '11', r: '1.2' }], ['circle', { cx: '10.5', cy: '7', r: '1.2' }], ['circle', { cx: '15.5', cy: '7.5', r: '1.2' }]],
  menu: [['path', { d: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1' }],
    ['circle', { cx: '15', cy: '6', r: '2' }], ['circle', { cx: '9', cy: '12', r: '2' }], ['circle', { cx: '17', cy: '18', r: '2' }]],
  block: [['circle', { cx: '12', cy: '12', r: '9' }], ['path', { d: 'M5.6 5.6l12.8 12.8' }]],
  channel: [['circle', { cx: '12', cy: '8', r: '4' }], ['path', { d: 'M4 21a8 8 0 0 1 16 0' }]],
  close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
  back: [['path', { d: 'M15 5l-7 7 7 7' }]],
  chevron: [['path', { d: 'M9 5l7 7-7 7' }]],
};

/** Build an inline SVG icon from TF.ICONS. */
TF.icon = function icon(name, size = 20) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const attrs = { viewBox: '0 0 24 24', width: String(size), height: String(size), fill: 'none', stroke: 'currentColor',
    'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
  for (const [k, v] of Object.entries(attrs)) svg.setAttribute(k, v);
  for (const [tag, a] of TF.ICONS[name] || []) {
    const child = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(a)) child.setAttribute(k, v);
    svg.append(child);
  }
  return svg;
};

/**
 * Schema grouped as [{ section, icon, fields: [...], groups: [{ heading, fields }] }].
 * `fields` is flat (search, reset); `groups` keeps optional sub-headings for display ('' = no heading).
 */
TF.schemaSections = function schemaSections() {
  const out = [];
  for (const f of TF.SETTINGS_SCHEMA) {
    if (f.section) { out.push({ section: f.section, icon: f.icon, fields: [], groups: [{ heading: '', fields: [] }] }); continue; }
    const cur = out[out.length - 1];
    if (f.heading) { cur.groups.push({ heading: f.heading, fields: [] }); continue; }
    cur.fields.push(f);
    cur.groups[cur.groups.length - 1].fields.push(f);
  }
  for (const s of out) s.groups = s.groups.filter((g) => g.fields.length);
  return out;
};

/** Resolve the menu theme: 'auto' follows Twitch's own dark mode (html.tw-root--theme-dark). */
TF.panelThemeFor = (setting, doc = document) =>
  setting === 'auto' ? (doc.documentElement.classList.contains('tw-root--theme-dark') ? 'dark' : 'light') : setting;

/** Color tokens for the popover; `data-theme="dark"` on the element switches them. */
TF.themeCss = (sel) => `
  ${sel} {
    --bg: #ffffff; --bg2: #f6f6f8; --bg3: #ececf0; --fg: #111114; --fg2: #5c5c66; --line: #e2e2e8;
    --accent: #9147ff; --fill: #9147ff; --focus: #3b82f6; --shadow: 0 24px 64px rgba(0, 0, 0, .28);
  }
  ${sel}[data-theme="dark"] {
    --bg: #18181b; --bg2: #202024; --bg3: #2b2b31; --fg: #f2f2f5; --fg2: #a1a1ab; --line: #34343b;
    --accent: #a970ff; --shadow: 0 24px 64px rgba(0, 0, 0, .6);
  }`;

/** Switch and segmented-select styles, for the popover (TF.panel.renderControl builds them). */
TF.CONTROLS_CSS = `
  .switch { appearance: none; -webkit-appearance: none; position: relative; flex: none; width: 40px; height: 22px; margin: 0;
    border-radius: 11px; background: var(--bg3); border: 1px solid var(--line); cursor: pointer; transition: background .15s; }
  .switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
    background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .35); transition: transform .15s; }
  .switch:checked { background: var(--fill); border-color: var(--fill); }
  .switch:checked::after { transform: translateX(18px); }
  .switch:indeterminate { background: color-mix(in srgb, var(--fill) 50%, var(--bg3)); border-color: var(--fill); }
  .switch:indeterminate::after { top: 8px; left: 12px; width: 14px; height: 4px; border-radius: 2px; }
  .seg { display: inline-flex; flex: none; background: var(--bg3); border-radius: 10px; padding: 3px; gap: 2px; }
  .seg button { border: 0; background: transparent; color: var(--fg2); font: inherit; font-size: 13px; padding: 5px 11px;
    border-radius: 8px; cursor: pointer; white-space: nowrap; }
  .seg button[aria-checked="true"] { background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: 0 1px 3px rgba(0, 0, 0, .15); }
`;


/** One quick switch for several settings. Each keeps its own switch in All settings. */
TF.QUICK_COMBINED = Object.freeze({
  promotions: { label: 'Promotions', hint: 'Prime, Bits, Turbo', keys: ['hidePrimeLoot', 'hideBits', 'hideTurboPromo'] },
});

/**
 * The quick view: everyday options only, by setting key or TF.QUICK_COMBINED name. In `hides` groups a switch that is
 * on means "hidden", and the title counts them.
 */
TF.QUICK_GROUPS = Object.freeze([
  { heading: 'Hide in home and browse', hides: true, items: ['hideHomeFeed', 'hideHomeLiveRecs', 'hideHomeCategoryRecs',
    'hideHomeContinueWatching', 'hideHomeClips', 'hideFollowingRecs', 'hideViewerCounts'] },
  { heading: 'Hide in sidebar and top bar', hides: true, items: ['hideRecommendedChannels', 'hideStories', 'hideOfflineFollows',
    'hideWhispers', 'promotions'] },
  { heading: 'Hide in channel, player and chat', hides: true, items: ['hideExtensions', 'hideLeaderboard', 'hideGiftButtons',
    'hideCelebrations', 'hideChatMessages'] },
  { heading: 'Behavior', hides: false, items: ['stopHomeAutoplay', 'autoTheatre', 'expandFollows'] },
]);

/** TF.QUICK_GROUPS with each item resolved to { key, label, desc, hint, keys }. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const resolve = (key) => {
    if (TF.QUICK_COMBINED[key]) return { key, ...TF.QUICK_COMBINED[key] };
    const { label, desc } = TF.SETTINGS_SCHEMA.find((f) => f.key === key);
    return { key, label, desc, keys: [key] };
  };
  return TF.QUICK_GROUPS.map((g) => ({ ...g, items: g.items.map(resolve) }));
};

/** State of a quick switch: 'on', 'off', or 'mixed' when its settings differ. Pure (unit-tested). */
TF.quickState = function quickState(item, s) {
  const on = item.keys.filter((k) => s[k]).length;
  return on === 0 ? 'off' : on === item.keys.length ? 'on' : 'mixed';
};

TF.PANEL_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  ${TF.themeCss('.panel')}
  .panel {
    position: fixed; top: 58px; right: 16px; z-index: 2147483000; width: min(600px, calc(100vw - 32px));
    max-height: calc(100vh - 72px); display: flex; flex-direction: column; overflow: hidden;
    background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow);
    font: 13px/1.4 Inter, Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: pop .1s ease-out;
  }
  .panel.corner { top: auto; right: auto; bottom: 124px; left: 16px; max-height: calc(100vh - 140px); }
  @keyframes pop { from { opacity: 0; transform: translateY(-4px); } }
  header { display: flex; align-items: center; gap: 8px; padding: 8px; border-bottom: 1px solid var(--line); }
  .logo { width: 22px; height: 22px; flex: none; margin-left: 6px; user-select: none; }
  h1 { font-size: 14px; font-weight: 600; margin: 0 4px 0 0; white-space: nowrap; }
  .search { flex: 1; min-width: 60px; height: 30px; padding: 0 12px; border-radius: 15px; border: 1px solid var(--line);
    background: var(--bg2); color: var(--fg); font: inherit; }
  .search::placeholder { color: var(--fg2); }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 5px 12px;
    border-radius: 15px; cursor: pointer; white-space: nowrap; }
  .btn:hover { background: var(--bg3); }
  .icon-btn { width: 30px; height: 30px; flex: none; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    cursor: pointer; display: grid; place-items: center; }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  svg { display: block; }
  main { overflow-y: auto; padding: 2px 14px 12px; }
  h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 12px 0 2px; }
  .group { margin-top: 14px; }
  .group h2 { margin: 0 0 4px; }
  .count { margin-left: 4px; color: var(--accent); text-transform: none; letter-spacing: 0; }
  .quick { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr)); column-gap: 28px; }
  .toggle { display: flex; align-items: center; gap: 12px; min-height: 30px; }
  .toggle label { flex: 1; min-width: 0; padding: 4px 0; font-weight: 500; cursor: pointer; }
  .toggle .hint { margin-left: 6px; color: var(--fg2); font-size: 12px; font-weight: 400; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 8px 0; border-bottom: 1px solid var(--line); }
  .list .row:last-child { border-bottom: 0; }
  .label { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
  .desc { color: var(--fg2); font-size: 12px; }
  .empty { color: var(--fg2); padding: 20px 0; text-align: center; }
  .cats { display: flex; flex-direction: column; gap: 2px; margin-top: 8px; }
  .cat { display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 10px; border: 0; border-radius: 10px;
    background: transparent; color: var(--fg); font: inherit; text-align: left; cursor: pointer; }
  .cat:hover { background: var(--bg2); }
  .cat .ico { width: 32px; height: 32px; flex: none; border-radius: 8px; display: grid; place-items: center; background: var(--bg2); color: var(--accent); }
  .cat .txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .cat .txt span { color: var(--fg2); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cat .chev { color: var(--fg2); flex: none; }
  ${TF.CONTROLS_CSS}
  .seg button { font-size: 12px; padding: 4px 9px; }
  .presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; margin-top: 8px; }
  .preset { text-align: left; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); border-radius: 10px;
    padding: 10px 12px; font: inherit; cursor: pointer; }
  .preset:hover { border-color: var(--fg2); }
  .preset b { display: block; margin-bottom: 2px; }
  .preset span { color: var(--fg2); font-size: 12px; }
  .preset[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  footer { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 12px; }
  .row.stack { flex-direction: column; align-items: stretch; gap: 8px; }
  .range { display: flex; align-items: center; gap: 8px; flex: none; }
  .range input { width: 150px; accent-color: var(--fill); }
  .range output { min-width: 52px; text-align: right; color: var(--fg2); }
  .field { width: 100%; height: 30px; padding: 0 10px; border-radius: 8px; border: 1px solid var(--line); background: var(--bg2);
    color: var(--fg); font: inherit; }
  textarea.field { height: 110px; padding: 8px 10px; resize: vertical; font: 12px/1.5 ui-monospace, Consolas, monospace; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip { border: 1px solid var(--line); background: var(--bg3); color: var(--fg); font: inherit; font-size: 12.5px; padding: 3px 10px;
    border-radius: 999px; cursor: pointer; }
  .chip:hover { border-color: var(--fg2); }
  .notice { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 14px;
    border-top: 1px solid var(--line); background: var(--bg2); }
  .notice[hidden] { display: none; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 520px) { h1 { display: none; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

TF.panel = {
  host: null,
  /** 'quick' (toggles), 'all' (category list), 'Presets', or a schema section name. */
  view: 'quick',
  query: '',
  anchor: null,
  returnFocus: null,
  /** Message at the bottom of the menu: { text, undo } where undo is the settings to go back to, or null. */
  notice: null,
  bulkSave: false,

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the panel (a menu button); clicks on it toggle instead of counting as "outside". */
  open(anchor = null) {
    if (this.isOpen()) return;
    this.anchor = anchor;
    this.returnFocus = document.activeElement;
    this.view = 'quick';
    this.query = '';
    this.host = TF.el('div', { id: 'untw-settings-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.PANEL_CSS }));
    const panel = TF.el('div', {
      class: `panel${anchor && anchor.id === 'untw-float' ? ' corner' : ''}`, role: 'dialog', 'aria-labelledby': 'untw-title', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [TF.el('header'), TF.el('main'), TF.el('div', { class: 'notice', role: 'status' })]);
    // Keep Twitch's global hotkeys (alt+t, alt+x, space...) from firing while the panel has focus.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      panel.addEventListener(type, (e) => {
        if (type === 'keydown') this.onKey(e);
        e.stopPropagation();
      });
    }
    root.append(panel);
    (document.body || document.documentElement).append(this.host);
    this.render();
    document.addEventListener('pointerdown', this.onOutside, true);
    root.querySelector('.search').focus();
  },

  close() {
    if (!this.isOpen()) return;
    document.removeEventListener('pointerdown', this.onOutside, true);
    if (this.root.activeElement) this.root.activeElement.blur(); // commits text you were still typing
    this.host.remove();
    this.host = null;
    this.notice = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const p = TF.panel;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    // The menu buttons toggle it by themselves, also when the shortcut opened it.
    if (path.includes(p.host) || path.some((n) => n === p.anchor || n.id === 'untw-gear' || n.id === 'untw-float')) return;
    p.close();
  },

  /** One step up: search -> view, category -> All settings -> quick toggles. Returns false at the top. */
  back() {
    if (this.query) this.setQuery('');
    else if (this.view === 'quick') return false;
    else this.go(this.view === 'all' ? 'quick' : 'all');
    return true;
  },

  go(view) {
    this.view = view;
    this.query = '';
    this.render();
    const main = this.root.querySelector('main');
    main.scrollTop = 0;
    const first = main.querySelector('button, input');
    (first || this.root.querySelector('.search')).focus();
  },

  setQuery(q) {
    this.query = q.trim().toLowerCase();
    const search = this.root.querySelector('.search');
    if (search && !q) search.value = '';
    this.renderMain();
  },

  onKey(e) {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    if (!this.back()) this.close();
  },

  title() {
    if (this.view === 'quick') return TF.NAME;
    return TF.t(this.view === 'all' ? 'All settings' : this.view);
  },

  render() {
    this.lang = TF.lang();
    const header = this.root.querySelector('header');
    const top = this.view === 'quick';
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: TF.t('Search settings'), 'aria-label': TF.t('Search settings'), value: this.query,
      oninput: (e) => this.setQuery(e.target.value),
    });
    header.replaceChildren(...[
      top ? (TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '22', height: '22', draggable: 'false' }) : null)
        : TF.el('button', { class: 'icon-btn', title: TF.t('Back (Esc)'), 'aria-label': TF.t('Back'), 'data-action': 'back', onclick: () => this.back() }, [TF.icon('back', 18)]),
      TF.el('h1', { id: 'untw-title', text: this.title() }),
      search,
      top ? TF.el('button', { class: 'btn', text: TF.t('All settings'), 'data-action': 'all-settings', onclick: () => this.go('all') }) : null,
      TF.el('button', { class: 'icon-btn', title: TF.t('Close'), 'aria-label': TF.t('Close'), onclick: () => this.close() }, [TF.icon('close', 16)]),
    ].filter(Boolean));
    this.renderMain();
    this.renderNotice();
  },

  /** Search covers the section, group, labels, description and choices, in English and the menu language. */
  matches(f, section = '', heading = '') {
    const texts = [section, heading, f.label, f.desc, ...(f.alias || []), ...(f.options || []).map(([, text]) => text)].filter(Boolean);
    return !this.query || texts.some((text) => `${text}\n${TF.t(text)}`.toLowerCase().includes(this.query));
  },

  /** Save a change that replaces many settings at once, and offer to undo it. */
  saveWithUndo(patch, text) {
    this.notice = { text, undo: TF.settings };
    this.bulkSave = true;
    try { TF.saveSettings(patch); } finally { this.bulkSave = false; }
  },

  renderNotice() {
    const bar = this.root.querySelector('.notice');
    const n = this.notice;
    bar.hidden = !n;
    bar.replaceChildren(...(n ? [
      TF.el('span', { text: n.text }),
      n.undo && TF.el('button', { class: 'btn', text: TF.t('Undo'), 'data-action': 'undo', onclick: () => {
        this.notice = null;
        TF.saveSettings(n.undo);
        this.renderNotice();
      } }),
    ].filter(Boolean) : []));
  },

  renderMain() {
    const main = this.root.querySelector('main');
    main.replaceChildren();
    if (this.query) {
      let found = 0;
      for (const s of TF.schemaSections()) {
        const fields = s.groups.flatMap((g) => g.fields.filter((f) => this.matches(f, s.section, g.heading)));
        if (!fields.length) continue;
        found += fields.length;
        main.append(TF.el('h2', { text: TF.t(s.section) }), TF.el('div', { class: 'list' }, fields.map((f) => this.renderField(f))));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `${TF.t('No settings match')} \u201C${this.query}\u201D` }));
      return;
    }
    if (this.view === 'quick') main.append(...this.renderQuick());
    else if (this.view === 'all') main.append(this.renderCategories());
    else if (this.view === 'Presets') main.append(...this.renderPresets());
    else main.append(...this.renderSection(this.view));
  },

  /** Quick view: groups of labeled switches in two aligned columns, or one when the menu is narrow. */
  renderQuick() {
    return TF.quickGroups().map((g, i) => {
      const id = `untw-quick-${i}`;
      const hidden = g.hides ? g.items.filter((item) => TF.quickState(item, TF.settings) !== 'off').length : 0;
      const title = TF.el('h2', { id }, [TF.t(g.heading), hidden ? ' ' : null,
        hidden ? TF.el('span', { class: 'count', text: this.countText(hidden) }) : null]);
      return TF.el('div', { class: 'group', role: 'group', 'aria-labelledby': id }, [
        title, TF.el('div', { class: 'quick' }, g.items.map((item) => this.renderQuickSwitch(item))),
      ]);
    });
  },

  countText: (n) => (n === 1 ? TF.t('1 hidden') : TF.t('{n} hidden').replace('{n}', String(n))),

  renderQuickSwitch(item) {
    const id = `untw-${item.key}`;
    return TF.el('div', { class: 'toggle', 'data-key': item.key, title: item.desc ? TF.t(item.desc) : null }, [
      TF.el('label', { for: id }, [TF.t(item.label), item.hint ? ' ' : null, item.hint ? TF.el('span', { class: 'hint', text: TF.t(item.hint) }) : null]),
      this.switchControl(id, TF.quickState(item, TF.settings), (v) => TF.saveSettings(Object.fromEntries(item.keys.map((k) => [k, v]))),
        item.keys.length > 1),
    ]);
  },

  /** Category list: Presets first, then every schema section with a preview of what it holds. */
  renderCategories() {
    const cats = [{ name: 'Presets', icon: 'presets', hint: Object.values(TF.PRESETS).map((p) => TF.t(p.label)).join(', ') },
      ...TF.schemaSections().map((s) => ({ name: s.section, icon: s.icon, hint: s.fields.map((f) => TF.t(f.label)).join(', ') }))];
    return TF.el('nav', { class: 'cats', 'aria-label': TF.t('Categories') }, cats.map((c) => TF.el('button', {
      class: 'cat', 'data-cat': c.name, onclick: () => this.go(c.name),
    }, [
      TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(c.icon, 18)]),
      TF.el('span', { class: 'txt' }, [TF.el('b', { text: TF.t(c.name) }), TF.el('span', { text: c.hint })]),
      TF.el('span', { class: 'chev', 'aria-hidden': 'true' }, [TF.icon('chevron', 16)]),
    ])));
  },

  renderSection(name) {
    const s = TF.schemaSections().find((x) => x.section === name);
    if (!s) return [];
    const out = [];
    for (const g of s.groups) {
      if (g.heading) out.push(TF.el('h2', { text: TF.t(g.heading) }));
      out.push(TF.el('div', { class: 'list' }, g.fields.map((f) => this.renderField(f))));
    }
    if (name === 'Menu' && TF.VERSION) out.push(TF.el('p', { class: 'desc', 'data-version': '', text: `${TF.NAME} v${TF.VERSION} (${TF.PLATFORM})` }));
    out.push(TF.el('footer', {}, [
      ...(name === 'Menu' ? this.renderBackup() : []),
      TF.el('button', {
        class: 'btn', text: TF.t('Reset this section'), 'data-action': 'reset-section',
        onclick: () => this.saveWithUndo(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]])), TF.t('Section reset.')),
      }),
    ]));
    return out;
  },

  renderBackup() {
    const file = TF.el('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: () => this.importFile(file.files[0]) });
    return [
      TF.el('button', { class: 'btn', text: TF.t('Export settings'), 'data-action': 'export', onclick: () => this.exportFile() }),
      TF.el('button', { class: 'btn', text: TF.t('Import settings'), 'data-action': 'import', onclick: () => file.click() }),
      file,
    ];
  },

  exportFile() {
    const url = URL.createObjectURL(new Blob([TF.exportSettings()], { type: 'application/json' }));
    TF.el('a', { href: url, download: 'untwitch-settings.json' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  },

  async importFile(file) {
    if (!file) return;
    const settings = TF.parseBackup(await file.text());
    if (settings) this.saveWithUndo(settings, TF.t('Settings imported.'));
    else this.notice = { text: TF.t('That file is not an UnTwitch backup.'), undo: null };
    if (this.isOpen()) this.renderNotice();
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return [
      TF.el('p', { class: 'desc', text: TF.t('One click sets how much Twitch shows. Behavior, chat size, look and menu settings stay as they are.') }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => this.saveWithUndo(TF.presetSettings(name, TF.settings), TF.t('Preset applied.')),
      }, [TF.el('b', { text: TF.t(p.label) }), TF.el('span', { text: TF.t(p.desc) })]))),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: TF.t('Reset everything'), 'data-action': 'reset-all',
        onclick: () => this.saveWithUndo({ ...TF.DEFAULTS }, TF.t('All settings reset.')),
      })]),
    ];
  },

  renderField(f) {
    const id = `untw-${f.key}`;
    const label = TF.el('label', { class: 'label', for: id }, [TF.t(f.label), f.desc ? TF.el('span', { class: 'desc', text: TF.t(f.desc) }) : null]);
    const stack = ['text', 'list', 'channels'].includes(f.type);
    return TF.el('div', { class: `row${stack ? ' stack' : ''}`, 'data-key': f.key }, [label, this.renderControl(f, id)]);
  },

  /** Radio-style buttons. `options` is [[value, text]]; pick(value) runs on click. */
  segmented(options, current, label, id, pick) {
    return TF.el('div', { class: 'seg', role: 'radiogroup', 'aria-label': label, id }, options.map(([value, text]) => TF.el('button', {
      role: 'radio', 'aria-checked': String(current === value), 'data-value': String(value), text: TF.t(text), onclick: () => pick(value),
    })));
  },

  /** Slider with a button back to unset ("Default", or "General" for one channel). Dragging previews the width; releasing saves it. */
  rangeControl(f, id, value, save, unset = 'Default') {
    const [min, max] = TF.RANGES[f.key];
    const text = (v) => (v ? `${v} px` : TF.t(unset));
    const out = TF.el('output', { for: id, text: text(value) });
    return TF.el('div', { class: 'range' }, [
      TF.el('input', {
        type: 'range', id, min: String(min), max: String(max), step: String(f.step), value: String(value || 340),
        oninput: (e) => { out.textContent = text(Number(e.target.value)); TF.applyLayout({ [f.key]: Number(e.target.value) }); },
        onchange: (e) => save(Number(e.target.value)),
      }),
      out,
      value ? TF.el('button', { class: 'btn', text: TF.t(unset), 'data-action': `default-${f.key}`, onclick: () => save(0) }) : null,
    ]);
  },

  /** Chips that remove an entry on click, and a box that adds one or more (comma separated) on Enter. */
  listControl(f, id) {
    const names = TF.settings[f.key];
    const save = (list) => TF.saveSettings({ [f.key]: list });
    const add = (input) => {
      const added = input.value.split(',').filter((x) => x.trim());
      if (added.length) save([...names, ...added]);
    };
    return TF.el('div', { class: 'chips' }, [
      ...names.map((name) => TF.el('button', {
        class: 'chip', title: TF.t('Remove'), 'aria-label': `${TF.t('Remove')} ${name}`, text: `${name} \u00D7`,
        onclick: () => save(names.filter((n) => n !== name)),
      })),
      TF.el('input', {
        class: 'field', type: 'text', id, placeholder: `${TF.t('Add and press Enter, for example')} ${f.placeholder}`,
        onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); add(e.target); } },
        onchange: (e) => add(e.target),
      }),
    ]);
  },

  /** Records the next valid key combination. */
  hotkeyControl(f, id) {
    return TF.el('button', {
      class: 'btn', id, text: TF.settings.hotkey, 'data-action': 'hotkey',
      onclick: (e) => { e.currentTarget.dataset.recording = ''; e.currentTarget.textContent = TF.t('Press keys\u2026'); },
      onblur: (e) => { delete e.currentTarget.dataset.recording; e.currentTarget.textContent = TF.settings.hotkey; },
      onkeydown: (e) => {
        if (!('recording' in e.currentTarget.dataset) || e.key === 'Tab') return;
        e.preventDefault();
        e.stopPropagation();
        const combo = TF.hotkeyFrom(e);
        if (!combo && e.key !== 'Escape') return; // a modifier alone, or a plain letter
        delete e.currentTarget.dataset.recording;
        e.currentTarget.textContent = combo || TF.settings.hotkey;
        if (combo) TF.saveSettings({ hotkey: combo });
      },
    });
  },

  /** Overrides for the channel you are on, then the channels that have some. */
  channelsControl(id) {
    const all = TF.settings.channelOverrides;
    const { channel } = TF.route;
    const own = all[channel] || {};
    const rows = !channel ? [] : TF.SETTINGS_SCHEMA.filter((f) => TF.CHANNEL_KEYS.includes(f.key)).map((f) => {
      const has = Object.hasOwn(own, f.key);
      const save = (v) => TF.saveChannelSetting(channel, f.key, v);
      const name = f.label;
      const control = f.type === 'range'
        ? this.rangeControl(f, `${id}-${f.key}`, own[f.key] || 0, (v) => save(v || undefined), 'General')
        : this.segmented([['', 'General'], ...(f.options || [[true, 'On'], [false, 'Off']])], has ? own[f.key] : '', TF.t(name), `${id}-${f.key}`,
          (v) => save(v === '' ? undefined : v));
      return TF.el('div', { class: 'row', 'data-key': `channel-${f.key}` }, [TF.el('span', { class: 'label', text: this.channelLabel(f) }), control]);
    });
    const names = Object.keys(all).sort();
    return TF.el('div', { id }, [
      TF.el('h2', { text: channel || TF.t('No channel open') }),
      channel ? TF.el('div', { class: 'list' }, rows) : TF.el('p', { class: 'desc', text: TF.t('Open a channel to give it its own settings.') }),
      names.length ? TF.el('h2', { text: TF.t('Channels with their own settings') }) : null,
      TF.el('div', { class: 'chips' }, names.map((name) => TF.el('button', {
        class: 'chip', title: TF.t('Remove'), 'aria-label': `${TF.t('Remove')} ${name}`, text: `${name} \u00D7`,
        onclick: () => this.saveWithUndo({ channelOverrides: Object.fromEntries(Object.entries(all).filter(([c]) => c !== name)) },
          `${name}: ${TF.t('settings removed.')}`),
      }))),
    ]);
  },

  /** Hide options read as "Chat messages" in their own section; here they need the verb. */
  channelLabel: (f) => (f.key.startsWith('hide') ? `${TF.t('Hide')}: ${TF.t(f.label)}` : TF.t(f.label)),

  renderControl(f, id) {
    const s = TF.settings;
    const save = (v) => TF.saveSettings({ [f.key]: v });
    if (f.type === 'select') return this.segmented(f.options, s[f.key], TF.t(f.label), id, save);
    if (f.type === 'range') return this.rangeControl(f, id, s[f.key], save);
    if (f.type === 'list') return this.listControl(f, id);
    if (f.type === 'hotkey') return this.hotkeyControl(f, id);
    if (f.type === 'channels') return this.channelsControl(id);
    if (f.type === 'text') {
      const area = TF.el('textarea', { class: 'field', id, spellcheck: 'false', onchange: (e) => save(e.target.value) });
      area.value = s[f.key];
      return area;
    }
    return this.switchControl(id, s[f.key] ? 'on' : 'off', save);
  },

  /** On/off switch. From 'mixed', it turns everything on. The switch role has no mixed state, so `canMix` ones stay checkboxes. */
  switchControl(id, state, save, canMix = false) {
    return TF.el('input', {
      type: 'checkbox', class: 'switch', role: canMix ? null : 'switch', id, checked: state === 'on', indeterminate: state === 'mixed',
      onchange: (e) => save(e.target.checked),
      onkeydown: (e) => { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); e.currentTarget.click(); } },
    });
  },

  /** Re-render after a settings change (here, another tab or a preset), keeping the view, focus and scroll. */
  refreshValues() {
    const root = this.root;
    const main = root.querySelector('main');
    const scroll = main.scrollTop;
    const active = root.activeElement;
    const row = active && active.closest ? active.closest('[data-key]') : null;
    const ds = (active && active.dataset) || {};
    const inner = 'value' in ds ? `[data-value="${ds.value}"]` : ds.preset ? `[data-preset="${ds.preset}"]`
      : ds.action ? `[data-action="${ds.action}"]` : null;
    root.querySelector('.panel').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    if (this.lang !== TF.lang()) this.render(); // the menu language itself changed
    else this.renderMain();
    this.renderNotice();
    main.scrollTop = scroll;
    if (active && active.classList && active.classList.contains('search')) return; // header is not re-rendered
    let target = null;
    if (row) target = root.querySelector(`main [data-key="${row.dataset.key}"] ${inner || 'input, textarea'}`);
    else if (inner) target = root.querySelector(`main ${inner}`);
    if (target) target.focus();
  },

  syncButtons() {
    this.syncNavButton();
    this.syncFloatingButton();
  },

  /** A button that toggles the menu, with the UnTwitch icon (a drawn one when the build has no icon). */
  menuButton(id, size, style, restBackground) {
    let icon = TF.ICON_URL && TF.el('img', { src: TF.ICON_URL, alt: '', width: String(size), height: String(size), draggable: 'false', style: 'display:block' });
    if (!icon) icon = TF.icon('menu', size);
    return TF.el('button', {
      id, type: 'button', title: this.buttonTitle(), 'aria-label': `${TF.NAME} settings`, 'aria-haspopup': 'dialog',
      style: `border:0;flex:none;cursor:pointer;display:inline-grid;place-items:center;background:${restBackground};${style}`,
      onclick: (e) => this.toggle(e.currentTarget),
      onmouseenter: (e) => { e.currentTarget.style.background = 'var(--color-background-button-text-hover,rgba(83,83,95,.48))'; e.currentTarget.style.opacity = '1'; },
      onmouseleave: (e) => { e.currentTarget.style.background = restBackground; e.currentTarget.style.opacity = id === 'untw-float' ? '.65' : '1'; },
    }, [icon]);
  },

  buttonTitle: () => `${TF.NAME} (${TF.settings.hotkey})`,

  /** Remove a button that is switched off, or refresh the one there. Returns true when a new one is needed. */
  needsButton(id, wanted) {
    const existing = document.getElementById(id);
    if (!wanted) { if (existing) existing.remove(); return false; }
    if (existing && existing.title !== this.buttonTitle()) existing.title = this.buttonTitle();
    return !existing;
  },

  /** Menu button in Twitch's top bar, left of the notifications / user menu. */
  syncNavButton() {
    if (!this.needsButton('untw-gear', TF.settings.navButton)) return;
    const right = document.querySelector('.top-nav__menu > div:last-child');
    if (!right) return;
    right.prepend(this.menuButton('untw-gear', 22, 'width:30px;height:30px;margin:0 4px;border-radius:4px;color:var(--color-fill-button-icon,currentColor);', 'transparent'));
  },

  /**
   * Menu button in the bottom left corner: above the player's controls and clear of the chat box. Over the theatre-mode
   * player (z-index 3000), where the top bar is covered. Not in popped-out chats, which have no room for it.
   */
  syncFloatingButton() {
    const wanted = TF.settings.floatingButton && !/^\/(popout|embed)\//.test(location.pathname);
    if (!this.needsButton('untw-float', wanted) || !document.body) return;
    document.body.append(this.menuButton('untw-float', 24, 'position:fixed;left:12px;bottom:76px;z-index:4000;width:40px;height:40px;'
      + 'border-radius:50%;color:#fff;opacity:.65;box-shadow:0 2px 8px rgba(0,0,0,.4);transition:opacity .15s;', 'rgba(24,24,27,.85)'));
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(TF.t('Settings'), () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    try { // toolbar button of the Firefox add-on (background.js sends this message)
      if (TF.PLATFORM === 'extension' && typeof browser !== 'undefined' && browser.runtime && browser.runtime.onMessage) {
        browser.runtime.onMessage.addListener((msg) => { if (msg && msg.type === 'untwitch:toggle-panel') TF.panel.toggle(); });
      }
    } catch (_) { /* not an extension context */ }
    document.addEventListener('keydown', (e) => {
      const { root } = TF.panel;
      if (root && root.activeElement && 'recording' in root.activeElement.dataset) return; // choosing a new shortcut
      if (TF.hotkeyFrom(e) !== TF.settings.hotkey) return;
      e.preventDefault();
      if (!e.repeat) TF.panel.toggle(); // holding the keys must not flicker the menu
    }, true);
    TF.onSettings(() => {
      this.syncButtons();
      if (!this.bulkSave) this.notice = null; // undoing now would also drop this newer change
      if (this.isOpen()) this.refreshValues();
    });
    TF.onNavigate(() => { this.syncButtons(); if (this.isOpen() && this.view === 'Channels') this.refreshValues(); });
    // Twitch re-renders the top bar (login state, theme switch); re-check cheaply instead of observing the whole tree.
    setInterval(() => this.syncButtons(), 2000);
  },
};
