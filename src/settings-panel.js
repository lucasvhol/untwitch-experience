/* settings-panel.js: the settings popover (gear in Twitch's top bar, Alt+U, the toolbar button, or the userscript menu).
 *
 * One compact popover with three levels: quick toggles (Hide options + `quick: true` fields) -> "All settings"
 * category list -> one category's options, with a back button. Search covers every setting from any level.
 * Rendered inside a shadow root so Twitch's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

TF.SETTINGS_SCHEMA = [
  { section: 'Hide', icon: 'hide' },
  { heading: 'Home and browse' },
  { key: 'hideHomeFeed', short: 'Whole front page', label: 'Whole front page', desc: 'Everything below the top bar on twitch.tv/' },
  { key: 'hideHomeCarousel', short: 'Carousel', label: 'Featured stream carousel' },
  { key: 'hideHomeLiveRecs', short: 'Live recs', label: 'Recommended live channels', desc: '"Live channels we think you\u2019ll like" and similar rows' },
  { key: 'hideHomeCategoryRecs', short: 'Category recs', label: 'Recommended categories', desc: '"Categories we think you\u2019ll like"' },
  { key: 'hideHomeContinueWatching', short: 'Continue watching', label: 'Continue watching', desc: 'Past broadcasts and highlights rows' },
  { key: 'hideHomeClips', short: 'Clips', label: 'Clip rows' },
  { key: 'hideBrowseLink', short: 'Browse tab', label: 'Browse tab' },
  { key: 'hideViewerCounts', short: 'Viewer counts', label: 'Viewer counts', desc: 'Sidebar, stream cards and channel pages' },
  { heading: 'Sidebar and top bar' },
  { key: 'hideSideNav', short: 'Whole sidebar', label: 'Whole sidebar' },
  { key: 'hideRecommendedChannels', short: 'Recommended', label: 'Recommended channels', desc: 'Your followed channels stay' },
  { key: 'hideStories', short: 'Stories', label: 'Stories' },
  { key: 'hideOfflineFollows', short: 'Offline follows', label: 'Offline followed channels' },
  { key: 'hideSideNavHeader', short: '"For you" title', label: '"For you" sidebar title', desc: 'The collapse arrow stays' },
  { key: 'hidePrimeLoot', short: 'Prime', label: 'Prime Gaming loot' },
  { key: 'hideBits', short: 'Bits', label: 'Get Bits buttons (diamond icon)', desc: 'Top bar and the bits button in chat' },
  { key: 'hideWhispers', short: 'Whispers', label: 'Whispers' },
  { key: 'hideNotifications', short: 'Inbox', label: 'Notifications inbox' },
  { key: 'hideTurboPromo', short: 'Turbo', label: 'Turbo offers', desc: 'Discount banners and the Turbo button in the top bar' },
  { heading: 'Channel and player' },
  { key: 'hideExtensions', short: 'Extensions', label: 'Extension overlays', desc: 'Panels and overlays drawn over the player' },
  { key: 'hidePanels', short: 'About panels', label: 'About and channel panels', desc: 'Everything under the stream info on a channel page' },
  { key: 'hideLeaderboard', short: 'Leaderboards', label: 'Gift and cheer leaderboards' },
  { key: 'hideGiftButtons', short: 'Gift subs', label: 'Gift sub buttons' },
  { key: 'hideCelebrations', short: 'Celebrations', label: 'Celebration effects' },
  { heading: 'Chat' },
  { key: 'hideChatMessages', short: 'Messages', label: 'Chat messages', desc: 'The message box stays, so you can still talk' },
  { key: 'hideCommunityHighlights', short: 'Highlights', label: 'Highlight banners', desc: 'Hype trains, polls, predictions and drops above chat' },
  { key: 'hidePinnedHypeChat', short: 'Hype Chat', label: 'Pinned Hype Chats and recent events' },
  { section: 'Behavior', icon: 'player' },
  { key: 'homeRedirect', label: 'Opening twitch.tv goes to', type: 'select', options: [['off', 'Front page'], ['following', 'Following'], ['browse', 'Browse']] },
  { key: 'directorySort', label: 'Sort categories by', desc: 'Default order of live channels in a category; Twitch\u2019s menu still changes it',
    type: 'select', options: [['off', 'Twitch'], ['RELEVANCE', 'For you'], ['VIEWER_COUNT', 'Most viewers'], ['VIEWER_COUNT_ASC', 'Fewest'], ['RECENT', 'Newest']] },
  { key: 'stopHomeAutoplay', short: 'Stop autoplay', label: 'Stop front-page autoplay', desc: 'Pauses the featured stream carousel', quick: true },
  { key: 'autoTheatre', short: 'Theatre mode', label: 'Theatre mode by default', desc: 'Once per channel visit; leaving it sticks', quick: true },
  { key: 'skipMatureGate', label: 'Skip the mature content warning', desc: 'Clicks "Start Watching" for you' },
  { key: 'autoClaimBonus', short: 'Claim bonus', label: 'Auto-claim channel points bonus', quick: true },
  { section: 'Chat', icon: 'chat' },
  { key: 'chatWidth', label: 'Chat width', type: 'select', options: [['default', 'Default'], ['narrow', 'Narrow'], ['wide', 'Wide'], ['wider', 'Wider']] },
  { key: 'chatFontSize', label: 'Chat text size', type: 'select', options: [['default', 'Default'], ['small', 'Small'], ['large', 'Large'], ['huge', 'Huge']] },
  { section: 'Look', icon: 'look' },
  { key: 'minimalNav', label: 'Minimal top bar', desc: 'Slides away; hover the top edge to bring it back' },
  { key: 'siteFont', label: 'Font', type: 'select', options: [['default', 'Default'], ['system', 'System'], ['arial', 'Arial']] },
  { key: 'squareAvatars', label: 'Square avatars' },
  { key: 'reduceAnimations', label: 'Reduce animations', desc: 'Menus and pages switch instantly; the player is untouched' },
  { section: 'Menu', icon: 'menu' },
  { key: 'panelTheme', label: 'Menu theme', type: 'select', options: [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']] },
  { key: 'navButton', label: 'Gear button in the top bar', desc: 'Alt+U and the toolbar button always open this menu' },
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
    --accent: #9147ff; --focus: #3b82f6; --shadow: 0 24px 64px rgba(0, 0, 0, .28);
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
  .switch:checked { background: var(--accent); border-color: var(--accent); }
  .switch:checked::after { transform: translateX(18px); }
  .seg { display: inline-flex; flex: none; background: var(--bg3); border-radius: 10px; padding: 3px; gap: 2px; }
  .seg button { border: 0; background: transparent; color: var(--fg2); font: inherit; font-size: 13px; padding: 5px 11px;
    border-radius: 8px; cursor: pointer; white-space: nowrap; }
  .seg button[aria-checked="true"] { background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: 0 1px 3px rgba(0, 0, 0, .15); }
`;


/** Quick view groups: [{ heading, fields }]: the Hide tab, then fields marked `quick: true`. Pure (unit-tested). */
TF.quickGroups = function quickGroups() {
  const groups = [];
  for (const s of TF.schemaSections()) {
    if (s.section === 'Hide') groups.push(...s.groups.map((g) => ({ heading: g.heading || 'Hide', fields: g.fields })));
  }
  const extra = TF.SETTINGS_SCHEMA.filter((f) => f.quick && f.type !== 'select');
  if (extra.length) groups.push({ heading: 'Behavior', fields: extra });
  return groups;
};

TF.PANEL_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  ${TF.themeCss('.panel')}
  .panel {
    position: fixed; top: 58px; right: 16px; z-index: 2147483000; width: min(520px, calc(100vw - 32px));
    max-height: calc(100vh - 72px); display: flex; flex-direction: column; overflow: hidden;
    background: var(--bg); color: var(--fg); border: 1px solid var(--line); border-radius: 14px; box-shadow: var(--shadow);
    font: 13px/1.4 Inter, Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif; animation: pop .1s ease-out;
  }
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
  .hint { color: var(--fg2); font-size: 12px; margin: 8px 0 0; }
  .group { margin-top: 10px; }
  .group h2 { margin: 0 0 6px; }
  .pills { display: flex; flex-wrap: wrap; gap: 6px; }
  .pill { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; font-size: 12.5px;
    padding: 4px 11px; border-radius: 999px; cursor: pointer; white-space: nowrap; transition: background .1s, border-color .1s; }
  .pill:hover { border-color: var(--fg2); }
  .pill[aria-checked="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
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
  footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; }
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

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  /** anchor: the element that opened the panel (gear); clicks on it toggle instead of counting as "outside". */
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
      class: 'panel', role: 'dialog', 'aria-labelledby': 'untw-title', 'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [TF.el('header'), TF.el('main')]);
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
    this.host.remove();
    this.host = null;
    if (this.returnFocus && this.returnFocus.isConnected && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle(anchor = null) { if (this.isOpen()) this.close(); else this.open(anchor); },

  /** Arrow function so it can be added and removed as a listener. */
  onOutside: (e) => {
    const p = TF.panel;
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [e.target];
    if (path.includes(p.host) || (p.anchor && path.includes(p.anchor))) return;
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
    return this.view === 'all' ? 'All settings' : this.view;
  },

  render() {
    const header = this.root.querySelector('header');
    const top = this.view === 'quick';
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: 'Search settings', 'aria-label': 'Search settings', value: this.query,
      oninput: (e) => this.setQuery(e.target.value),
    });
    header.replaceChildren(...[
      top ? (TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '22', height: '22', draggable: 'false' }) : null)
        : TF.el('button', { class: 'icon-btn', title: 'Back (Esc)', 'aria-label': 'Back', 'data-action': 'back', onclick: () => this.back() }, [TF.icon('back', 18)]),
      TF.el('h1', { id: 'untw-title', text: this.title() }),
      search,
      top ? TF.el('button', { class: 'btn', text: 'All settings', 'data-action': 'all-settings', onclick: () => this.go('all') }) : null,
      TF.el('button', { class: 'icon-btn', title: 'Close', 'aria-label': 'Close', onclick: () => this.close() }, [TF.icon('close', 16)]),
    ].filter(Boolean));
    this.renderMain();
  },

  matches(f, section = '') {
    const q = this.query;
    const options = (f.options || []).map(([, text]) => text).join(' ');
    return !q || `${section} ${f.label} ${f.desc || ''} ${options}`.toLowerCase().includes(q);
  },

  renderMain() {
    const main = this.root.querySelector('main');
    main.replaceChildren();
    if (this.query) {
      let found = 0;
      for (const s of TF.schemaSections()) {
        const fields = s.fields.filter((f) => this.matches(f, s.section));
        if (!fields.length) continue;
        found += fields.length;
        main.append(TF.el('h2', { text: s.section }), TF.el('div', { class: 'list' }, fields.map((f) => this.renderField(f))));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `No settings match \u201C${this.query}\u201D` }));
      return;
    }
    if (this.view === 'quick') main.append(...this.renderQuick());
    else if (this.view === 'all') main.append(this.renderCategories());
    else if (this.view === 'Presets') main.append(...this.renderPresets());
    else main.append(...this.renderSection(this.view));
  },

  /**
   * Quick view: each group is a wrap of pill toggles with short labels (full label and description in the tooltip),
   * so ~30 options fit in a glance. A highlighted pill means "on" (hidden, for Hide options).
   */
  renderQuick() {
    const pill = (f) => TF.el('button', {
      class: 'pill', type: 'button', role: 'switch', 'aria-checked': String(!!TF.settings[f.key]), 'data-key': f.key,
      title: f.desc ? `${f.label}: ${f.desc}` : f.label, text: f.short || f.label,
      onclick: () => TF.saveSettings({ [f.key]: !TF.settings[f.key] }),
    });
    return [
      TF.el('p', { class: 'hint', text: 'Highlighted items are hidden. Hover for details; All settings has everything.' }),
      ...TF.quickGroups().map((g) => TF.el('div', { class: 'group' }, [
        TF.el('h2', { text: g.heading }),
        TF.el('div', { class: 'pills' }, g.fields.map(pill)),
      ])),
    ];
  },

  /** Category list: Presets first, then every schema section with a preview of what it holds. */
  renderCategories() {
    const cats = [{ name: 'Presets', icon: 'presets', hint: Object.values(TF.PRESETS).map((p) => p.label).join(', ') },
      ...TF.schemaSections().map((s) => ({ name: s.section, icon: s.icon, hint: s.fields.map((f) => f.label).join(', ') }))];
    return TF.el('nav', { class: 'cats', 'aria-label': 'Categories' }, cats.map((c) => TF.el('button', {
      class: 'cat', 'data-cat': c.name, onclick: () => this.go(c.name),
    }, [
      TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(c.icon, 18)]),
      TF.el('span', { class: 'txt' }, [TF.el('b', { text: c.name }), TF.el('span', { text: c.hint })]),
      TF.el('span', { class: 'chev', 'aria-hidden': 'true' }, [TF.icon('chevron', 16)]),
    ])));
  },

  renderSection(name) {
    const s = TF.schemaSections().find((x) => x.section === name);
    if (!s) return [];
    const out = [];
    for (const g of s.groups) {
      if (g.heading) out.push(TF.el('h2', { text: g.heading }));
      out.push(TF.el('div', { class: 'list' }, g.fields.map((f) => this.renderField(f))));
    }
    if (name === 'Menu' && TF.VERSION) out.push(TF.el('p', { class: 'desc', 'data-version': '', text: `${TF.NAME} v${TF.VERSION} (${TF.PLATFORM})` }));
    out.push(TF.el('footer', {}, [TF.el('button', {
      class: 'btn', text: `Reset ${s.section.toLowerCase()}`, 'data-action': 'reset-section',
      onclick: () => TF.saveSettings(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]]))),
    })]));
    return out;
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return [
      TF.el('p', { class: 'desc', text: 'One click sets how much Twitch shows. Behavior, chat size, look and menu settings stay as they are.' }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => TF.saveSettings(TF.presetSettings(name, TF.settings)),
      }, [TF.el('b', { text: p.label }), TF.el('span', { text: p.desc || '' })]))),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: 'Reset everything', 'data-action': 'reset-all',
        onclick: () => TF.saveSettings({ ...TF.DEFAULTS }),
      })]),
    ];
  },

  renderField(f) {
    const id = `untw-${f.key}`;
    const label = TF.el('label', { class: 'label', for: id }, [f.label, f.desc ? TF.el('span', { class: 'desc', text: f.desc }) : null]);
    return TF.el('div', { class: 'row', 'data-key': f.key }, [label, this.renderControl(f, id)]);
  },

  renderControl(f, id) {
    const s = TF.settings;
    const save = (v) => TF.saveSettings({ [f.key]: v });
    if (f.type === 'select') {
      return TF.el('div', { class: 'seg', role: 'radiogroup', 'aria-label': f.label, id },
        f.options.map(([value, text]) => TF.el('button', {
          role: 'radio', 'aria-checked': String(s[f.key] === value), 'data-value': value, text,
          onclick: () => save(value),
        })));
    }
    return TF.el('input', {
      type: 'checkbox', class: 'switch', role: 'switch', id, checked: !!s[f.key],
      onchange: (e) => save(e.target.checked),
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
    const inner = ds.value ? `[data-value="${ds.value}"]` : ds.preset ? `[data-preset="${ds.preset}"]`
      : ds.action ? `[data-action="${ds.action}"]` : null;
    root.querySelector('.panel').dataset.theme = TF.panelThemeFor(TF.settings.panelTheme);
    this.renderMain();
    main.scrollTop = scroll;
    if (active && active.classList && active.classList.contains('search')) return; // header is not re-rendered
    let target = null;
    if (row && row.classList.contains('pill')) target = root.querySelector(`main .pill[data-key="${row.dataset.key}"]`);
    else if (row) target = root.querySelector(`main [data-key="${row.dataset.key}"] ${inner || 'input'}`);
    else if (inner) target = root.querySelector(`main ${inner}`);
    if (target) target.focus();
  },

  /** Gear button in Twitch's top bar, left of the notifications / user menu. */
  syncNavButton() {
    const existing = document.getElementById('untw-gear');
    if (!TF.settings.navButton) { if (existing) existing.remove(); return; }
    if (existing && existing.isConnected) return;
    const right = document.querySelector('.top-nav__menu > div:last-child');
    if (!right) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    for (const [k, v] of [['viewBox', '0 0 24 24'], ['width', '20'], ['height', '20'], ['aria-hidden', 'true']]) svg.setAttribute(k, v);
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('fill', 'currentColor');
    path.setAttribute('d', 'M19.4 13a7.7 7.7 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.3 7.3 0 0 0-1.7-1L15 3h-4l-.4 2.9a7.3 7.3 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.7 7.7 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.3 7.3 0 0 0 1.7 1L11 21h4l.4-2.9a7.3 7.3 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z');
    svg.append(path);
    const btn = TF.el('button', {
      id: 'untw-gear', type: 'button', title: `${TF.NAME} settings (Alt+U)`, 'aria-label': `${TF.NAME} settings`,
      style: 'width:30px;height:30px;margin:0 4px;border:0;border-radius:4px;background:transparent;flex:none;'
        + 'color:var(--color-fill-button-icon,currentColor);cursor:pointer;display:inline-grid;place-items:center;',
      'aria-haspopup': 'dialog',
      onclick: (e) => this.toggle(e.currentTarget),
      onmouseenter: (e) => { e.currentTarget.style.background = 'var(--color-background-button-text-hover,rgba(83,83,95,.48))'; },
      onmouseleave: (e) => { e.currentTarget.style.background = 'transparent'; },
    }, [svg]);
    right.prepend(btn);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand('Settings', () => TF.panel.open());
    } catch (_) { /* manager without menu support */ }
    try { // toolbar button of the Firefox add-on (background.js sends this message)
      if (TF.PLATFORM === 'extension' && typeof browser !== 'undefined' && browser.runtime && browser.runtime.onMessage) {
        browser.runtime.onMessage.addListener((msg) => { if (msg && msg.type === 'untwitch:toggle-panel') TF.panel.toggle(); });
      }
    } catch (_) { /* not an extension context */ }
    document.addEventListener('keydown', (e) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'u' || e.key === 'U' || e.code === 'KeyU')) {
        e.preventDefault();
        TF.panel.toggle();
      }
    }, true);
    TF.onSettings(() => { this.syncNavButton(); if (this.isOpen()) this.refreshValues(); });
    TF.onNavigate(() => this.syncNavButton());
    // Twitch re-renders the top bar (login state, theme switch); re-check cheaply instead of observing the whole tree.
    setInterval(() => this.syncNavButton(), 2000);
  },
};
