/* settings-panel.js: settings dialog (Alt+U, the toolbar button, the userscript menu, or the gear in Twitch's top bar).
 *
 * Rendered inside a shadow root so Twitch's CSS can't restyle it and ours can't leak out.
 * Changes apply instantly; there is no Save button.
 */

TF.SETTINGS_SCHEMA = [
  { section: 'Home & browse', icon: 'home' },
  { key: 'hideHomeFeed', label: 'Hide the front page', desc: 'Carousel, recommended streams and category rows' },
  { key: 'homeRedirect', label: 'Opening twitch.tv goes to', type: 'select', options: [['off', 'Front page'], ['following', 'Following'], ['browse', 'Browse']] },
  { key: 'stopHomeAutoplay', label: 'Stop front-page autoplay', desc: 'Pauses the featured stream carousel' },
  { key: 'hideBrowseLink', label: 'Hide the Browse tab' },
  { key: 'hideViewerCounts', label: 'Hide viewer counts', desc: 'Sidebar, stream cards and channel pages' },
  { section: 'Sidebar', icon: 'sidebar' },
  { key: 'hideSideNav', label: 'Hide the whole sidebar' },
  { key: 'hideRecommendedChannels', label: 'Hide recommended channels', desc: 'Your followed channels stay' },
  { key: 'hideStories', label: 'Hide Stories' },
  { key: 'hideOfflineFollows', label: 'Hide offline followed channels' },
  { section: 'Top bar', icon: 'topbar' },
  { key: 'minimalNav', label: 'Minimal top bar', desc: 'Slides away; hover the top edge to bring it back' },
  { key: 'hidePrimeLoot', label: 'Hide Prime Gaming loot' },
  { key: 'hideBits', label: 'Hide Get Bits buttons', desc: 'Top bar and the bits button in chat' },
  { key: 'hideWhispers', label: 'Hide whispers' },
  { section: 'Channel & player', icon: 'player' },
  { key: 'autoTheatre', label: 'Theatre mode by default', desc: 'Once per channel visit; leaving it sticks' },
  { key: 'skipMatureGate', label: 'Skip the mature content warning', desc: 'Clicks "Start Watching" for you' },
  { key: 'hideExtensions', label: 'Hide extension overlays on the player' },
  { key: 'hidePanels', label: 'Hide channel panels', desc: 'The About section under the player' },
  { key: 'hideLeaderboard', label: 'Hide gift and cheer leaderboards' },
  { key: 'hideGiftButtons', label: 'Hide gift sub buttons' },
  { key: 'hideCelebrations', label: 'Hide celebration effects' },
  { section: 'Chat', icon: 'chat' },
  { key: 'hideChatMessages', label: 'Hide chat messages', desc: 'The message box stays, so you can still talk' },
  { key: 'hideCommunityHighlights', label: 'Hide highlight banners', desc: 'Hype trains, polls, predictions and drops above chat' },
  { key: 'hidePinnedHypeChat', label: 'Hide pinned Hype Chats and recent events' },
  { key: 'autoClaimBonus', label: 'Auto-claim channel points bonus' },
  { key: 'chatWidth', label: 'Chat width', type: 'select', options: [['default', 'Default'], ['narrow', 'Narrow'], ['wide', 'Wide'], ['wider', 'Wider']] },
  { key: 'chatFontSize', label: 'Chat text size', type: 'select', options: [['default', 'Default'], ['small', 'Small'], ['large', 'Large'], ['huge', 'Huge']] },
  { section: 'Look', icon: 'look' },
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
  home: [['path', { d: 'M3 11l9-7 9 7' }], ['path', { d: 'M5 10v10h14V10' }], ['path', { d: 'M10 20v-6h4v6' }]],
  sidebar: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }], ['path', { d: 'M9 4v16' }]],
  topbar: [['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }], ['path', { d: 'M3 9h18' }]],
  player: [['rect', { x: '2', y: '5', width: '20', height: '14', rx: '3' }], ['path', { d: 'M10 9.2v5.6l4.6-2.8z' }]],
  chat: [['path', { d: 'M4 5h16v11H9l-5 4z' }], ['path', { d: 'M8 9.5h8M8 12.5h5' }]],
  look: [['path', { d: 'M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.9-.7-1.3-.7-2.2 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.8 17 3 12 3z' }],
    ['circle', { cx: '7.5', cy: '11', r: '1.2' }], ['circle', { cx: '10.5', cy: '7', r: '1.2' }], ['circle', { cx: '15.5', cy: '7.5', r: '1.2' }]],
  menu: [['path', { d: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1' }],
    ['circle', { cx: '15', cy: '6', r: '2' }], ['circle', { cx: '9', cy: '12', r: '2' }], ['circle', { cx: '17', cy: '18', r: '2' }]],
  close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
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

/** Schema grouped as [{ section, icon, fields: [...] }]. */
TF.schemaSections = function schemaSections() {
  const out = [];
  for (const f of TF.SETTINGS_SCHEMA) {
    if (f.section) out.push({ section: f.section, icon: f.icon, fields: [] });
    else out[out.length - 1].fields.push(f);
  }
  return out;
};

/** Resolve the menu theme: 'auto' follows Twitch's own dark mode (html.tw-root--theme-dark). */
TF.panelThemeFor = (setting, doc = document) =>
  setting === 'auto' ? (doc.documentElement.classList.contains('tw-root--theme-dark') ? 'dark' : 'light') : setting;

TF.PANEL_CSS = `
  :host { all: initial; }
  * { box-sizing: border-box; }
  .backdrop {
    position: fixed; inset: 0; z-index: 2147483000; display: flex; align-items: center; justify-content: center;
    background: rgba(0, 0, 0, .45); backdrop-filter: blur(2px);
    font: 14px/1.45 Inter, Roboto, "Segoe UI", system-ui, -apple-system, Arial, sans-serif;
    animation: fade .12s ease-out;
  }
  @keyframes fade { from { opacity: 0; } }
  .panel {
    --bg: #ffffff; --bg2: #f6f6f8; --bg3: #ececf0; --fg: #111114; --fg2: #5c5c66; --line: #e2e2e8;
    --accent: #9147ff; --focus: #3b82f6; --shadow: 0 24px 64px rgba(0, 0, 0, .28);
    width: min(780px, 96vw); height: min(620px, 92vh); display: grid; grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr; background: var(--bg); color: var(--fg); border-radius: 16px;
    box-shadow: var(--shadow); overflow: hidden; border: 1px solid var(--line);
  }
  .panel[data-theme="dark"] {
    --bg: #18181b; --bg2: #202024; --bg3: #2b2b31; --fg: #f2f2f5; --fg2: #a1a1ab; --line: #34343b;
    --accent: #a970ff; --shadow: 0 24px 64px rgba(0, 0, 0, .6);
  }
  header {
    grid-column: 1 / -1; display: flex; align-items: center; gap: 12px; padding: 14px 16px 14px 20px;
    border-bottom: 1px solid var(--line);
  }
  .logo { width: 28px; height: 28px; flex: none; margin-right: -4px; user-select: none; }
  h1 { font-size: 17px; font-weight: 600; margin: 0; white-space: nowrap; }
  h1 small { font-weight: 400; color: var(--fg2); font-size: 12px; margin-left: 6px; }
  .search {
    flex: 1; min-width: 0; height: 34px; padding: 0 12px; border-radius: 17px; border: 1px solid var(--line);
    background: var(--bg2); color: var(--fg); font: inherit;
  }
  .search::placeholder { color: var(--fg2); }
  .icon-btn {
    width: 34px; height: 34px; border-radius: 50%; border: 0; background: transparent; color: var(--fg2);
    font-size: 18px; cursor: pointer; display: grid; place-items: center;
  }
  .icon-btn:hover { background: var(--bg3); color: var(--fg); }
  nav { background: var(--bg2); border-right: 1px solid var(--line); padding: 10px 8px; overflow-y: auto; }
  nav button {
    width: 100%; display: flex; align-items: center; gap: 10px; padding: 8px 12px; margin-bottom: 2px;
    border: 0; border-radius: 10px; background: transparent; color: var(--fg); font: inherit; text-align: left; cursor: pointer;
  }
  nav button:hover { background: var(--bg3); }
  nav button[aria-selected="true"] { background: var(--bg3); font-weight: 600; box-shadow: inset 3px 0 0 var(--accent); }
  nav .ico { width: 20px; height: 20px; display: grid; place-items: center; color: var(--fg2); flex: none; }
  nav button[aria-selected="true"] .ico { color: var(--accent); }
  svg { display: block; }
  main { overflow-y: auto; padding: 8px 24px 24px; }
  h2 { font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: var(--fg2); margin: 18px 0 6px; }
  .row {
    display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 11px 0;
    border-bottom: 1px solid var(--line);
  }
  .row:last-of-type { border-bottom: 0; }
  .label { display: flex; flex-direction: column; min-width: 0; cursor: pointer; }
  .desc { color: var(--fg2); font-size: 12.5px; }
  .empty { color: var(--fg2); padding: 24px 0; text-align: center; }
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
  .presets { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; margin-top: 10px; }
  .preset { text-align: left; border: 1px solid var(--line); background: var(--bg2); color: var(--fg); border-radius: 12px;
    padding: 12px 14px; font: inherit; cursor: pointer; }
  .preset:hover { border-color: var(--fg2); }
  .preset b { display: block; margin-bottom: 2px; }
  .preset span { color: var(--fg2); font-size: 12.5px; }
  .preset[aria-pressed="true"] { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
  footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }
  .btn { border: 1px solid var(--line); background: var(--bg2); color: var(--fg); font: inherit; padding: 7px 14px;
    border-radius: 18px; cursor: pointer; }
  .btn:hover { background: var(--bg3); }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  @media (max-width: 600px) {
    .panel { grid-template-columns: 1fr; grid-template-rows: auto auto 1fr; }
    nav { display: flex; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); padding: 6px; }
    nav button { width: auto; white-space: nowrap; margin: 0 2px 0 0; }
  }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
`;

TF.panel = {
  host: null,
  tab: 'Presets',
  query: '',
  returnFocus: null,

  isOpen() { return !!(this.host && this.host.isConnected); },

  /** Shadow root of the open panel (tests use this too). */
  get root() { return this.host ? this.host.shadowRoot : null; },

  open() {
    if (this.isOpen()) return;
    this.returnFocus = document.activeElement;
    this.host = TF.el('div', { id: 'untw-settings-host' });
    const root = this.host.attachShadow({ mode: 'open' });
    root.append(TF.el('style', { text: TF.PANEL_CSS }));
    this.query = '';
    this.renderShell(root);
    (document.body || document.documentElement).append(this.host);
    this.renderNav();
    this.renderMain();
    root.querySelector('.search').focus();
  },

  close() {
    if (!this.isOpen()) return;
    this.host.remove();
    this.host = null;
    if (this.returnFocus && typeof this.returnFocus.focus === 'function') this.returnFocus.focus();
  },

  toggle() { if (this.isOpen()) this.close(); else this.open(); },

  renderShell(root) {
    const search = TF.el('input', {
      class: 'search', type: 'search', placeholder: 'Search settings', 'aria-label': 'Search settings',
      oninput: (e) => { this.query = e.target.value.trim().toLowerCase(); this.renderNav(); this.renderMain(); },
    });
    const panel = TF.el('div', {
      class: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'untw-title',
      'data-theme': TF.panelThemeFor(TF.settings.panelTheme),
    }, [
      TF.el('header', {}, [
        TF.ICON_URL ? TF.el('img', { class: 'logo', src: TF.ICON_URL, alt: '', width: '28', height: '28', draggable: 'false' }) : null,
        TF.el('h1', { id: 'untw-title' }, [TF.NAME, TF.el('small', { text: 'settings' })]),
        search,
        TF.el('button', { class: 'icon-btn', title: 'Close (Esc)', 'aria-label': 'Close', onclick: () => this.close() }, [TF.icon('close', 18)]),
      ]),
      TF.el('nav', { role: 'tablist', 'aria-label': 'Sections', 'aria-orientation': 'vertical', onkeydown: (e) => this.onNavKey(e) }),
      TF.el('main', { role: 'tabpanel', tabindex: '-1' }),
    ]);
    const backdrop = TF.el('div', {
      class: 'backdrop',
      onclick: (e) => { if (e.target === backdrop) this.close(); },
    }, [panel]);
    // Keep Twitch's global hotkeys (alt+t, alt+x, space...) from firing while the menu is in use.
    for (const type of ['keydown', 'keypress', 'keyup']) {
      backdrop.addEventListener(type, (e) => {
        if (type === 'keydown') this.onKey(e);
        e.stopPropagation();
      });
    }
    root.append(backdrop);
  },

  tabs() { return ['Presets', ...TF.schemaSections().map((s) => s.section)]; },

  iconFor(tab) {
    if (tab === 'Presets') return 'presets';
    const s = TF.schemaSections().find((x) => x.section === tab);
    return s ? s.icon : '';
  },

  renderNav() {
    const nav = this.root.querySelector('nav');
    nav.replaceChildren();
    const searching = !!this.query;
    for (const tab of this.tabs()) {
      const selected = !searching && tab === this.tab;
      nav.append(TF.el('button', {
        role: 'tab', 'aria-selected': String(selected), 'data-tab': tab,
        tabindex: selected || (searching && tab === 'Presets') ? '0' : '-1',
        onclick: () => { this.tab = tab; this.clearSearch(); this.renderNav(); this.renderMain(); },
      }, [TF.el('span', { class: 'ico', 'aria-hidden': 'true' }, [TF.icon(this.iconFor(tab))]), tab]));
    }
  },

  clearSearch() {
    this.query = '';
    const search = this.root.querySelector('.search');
    if (search) search.value = '';
  },

  /** Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern). */
  onNavKey(e) {
    const tabs = [...this.root.querySelectorAll('nav [role="tab"]')];
    const i = tabs.indexOf(this.root.activeElement);
    if (i < 0) return;
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const name = tabs[(next + tabs.length) % tabs.length].dataset.tab;
    this.tab = name;
    this.clearSearch();
    this.renderNav();
    this.renderMain();
    this.root.querySelector(`nav [data-tab="${name}"]`).focus();
  },

  onKey(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (this.query) { this.clearSearch(); this.renderNav(); this.renderMain(); } else this.close();
      return;
    }
    if (e.key === 'Tab') { // keep focus inside the dialog
      const focusables = [...this.root.querySelectorAll('button:not([tabindex="-1"]), input:not(:disabled)')];
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = this.root.activeElement;
      if (e.shiftKey && active === first) { last.focus(); e.preventDefault(); } else if (!e.shiftKey && active === last) { first.focus(); e.preventDefault(); }
    }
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
        main.append(TF.el('h2', { text: s.section }), ...fields.map((f) => this.renderField(f)));
      }
      if (!found) main.append(TF.el('p', { class: 'empty', text: `No settings match \u201C${this.query}\u201D` }));
      return;
    }
    if (this.tab === 'Presets') {
      main.append(this.renderPresets());
      return;
    }
    const s = TF.schemaSections().find((x) => x.section === this.tab);
    if (!s) return;
    main.append(TF.el('h2', { text: s.section }), ...s.fields.map((f) => this.renderField(f)));
    main.append(TF.el('footer', {}, [TF.el('button', {
      class: 'btn', text: `Reset ${s.section.toLowerCase()}`, 'data-action': 'reset-section',
      onclick: () => TF.saveSettings(Object.fromEntries(s.fields.map((f) => [f.key, TF.DEFAULTS[f.key]]))),
    })]));
  },

  renderPresets() {
    const active = TF.activePreset(TF.settings);
    return TF.el('div', {}, [
      TF.el('h2', { text: 'Presets' }),
      TF.el('p', { class: 'desc', text: 'One click sets how much Twitch shows. Your behaviors (redirects, theatre, auto-claim), chat size, look and menu settings stay as they are.' }),
      TF.el('div', { class: 'presets' }, Object.entries(TF.PRESETS).map(([name, p]) => TF.el('button', {
        class: 'preset', 'aria-pressed': String(name === active), 'data-preset': name,
        onclick: () => TF.saveSettings(TF.presetSettings(name, TF.settings)),
      }, [TF.el('b', { text: p.label }), TF.el('span', { text: p.desc || '' })]))),
      TF.el('footer', {}, [TF.el('button', {
        class: 'btn', text: 'Reset everything', 'data-action': 'reset-all',
        onclick: () => TF.saveSettings({ ...TF.DEFAULTS }),
      })]),
    ]);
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

  /** Re-render after a settings change, keeping focus and scroll position. */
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
    let target = null;
    if (row) target = root.querySelector(`[data-key="${row.dataset.key}"] ${inner || 'input'}`);
    else if (inner) target = root.querySelector(inner);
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
      onclick: () => this.open(),
      onmouseenter: (e) => { e.currentTarget.style.background = 'var(--color-background-button-text-hover,rgba(83,83,95,.48))'; },
      onmouseleave: (e) => { e.currentTarget.style.background = 'transparent'; },
    }, [svg]);
    right.prepend(btn);
  },

  init() {
    try {
      if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(`${TF.NAME} settings`, () => TF.panel.open());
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
