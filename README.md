<div align="center">
  <img src="./assets/icon.png" alt="UnTwitch Experience" width="112" />
  <h1>UnTwitch Experience</h1>
  <p><strong>A calmer Twitch: hide recommendations, upsells and clutter, plus a few practical player and chat tweaks.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/version-0.5.0-9147ff?style=flat-square" alt="Version 0.5.0" />
    <img src="https://img.shields.io/badge/license-MIT-3b82f6?style=flat-square" alt="MIT License" />
    <img src="https://img.shields.io/badge/40_options_%2B_3_presets-2ea44f?style=flat-square" alt="40 options and 3 presets" />
    <img src="https://img.shields.io/badge/Firefox_add--on_%7C_userscript-ready-ff7139?style=flat-square" alt="Firefox add-on and userscript" />
  </p>

  <p>
    <a href="#install"><strong>Install</strong></a> ·
    <a href="#presets">Presets</a> ·
    <a href="#all-options">All Options</a> ·
    <a href="#development">Development</a>
  </p>
</div>

---

UnTwitch is the Twitch sibling of [UnYouTube Experience](https://github.com/lucasvhol/unyoutube-experience). It starts where
[Remove Twitch Recommendations](https://addons.mozilla.org/en-US/firefox/addon/remove-twitch-recommendations/) stops (hide the
front page, recommended channels and upsells) and adds a short, curated set of the tweaks people install
[FrankerFaceZ](https://github.com/FrankerFaceZ/FrankerFaceZ) for: theatre mode by default, chat width and text size, auto-claiming
the channel points bonus, a minimal top bar. No emote system, no chat rewrite, no account, no tracking.

- **Compact, quick menu.** A small popover opens on every Hide option and the main behaviors as one-click pills (highlighted = on; hover for details). **All settings** lists the categories; Esc steps back. Every switch applies instantly, no Save button.
- **No flash.** CSS is injected at `document_start`, before Twitch paints.
- **Native player and chat.** Nothing is replaced, only hidden, resized or clicked for you.
- **One source, two builds.** The same code ships as a Firefox add-on and as a userscript.

## Install

### Firefox add-on

Until it is on addons.mozilla.org:

1. Download or clone this repository.
2. Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → pick `extension/manifest.json`.
3. Open Twitch. Click the **UnTwitch** toolbar button, the **gear** in Twitch's top bar, or press <kbd>Alt</kbd>+<kbd>U</kbd>.

To get a signed `.xpi` for permanent install, run `npm run package:ext` and submit the zip to AMO
(listed, or "on your own" for self-distribution). The add-on asks for `storage` and access to `www.twitch.tv` only,
and declares no data collection.

### Userscript

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open [`untwitch.user.js`](https://raw.githubusercontent.com/lucasvhol/untwitch-experience/main/untwitch.user.js) and click **Install**.
3. Open settings with <kbd>Alt</kbd>+<kbd>U</kbd>, the top-bar gear, or your manager's menu → **Settings**.

## Presets

| | Twitch default | Balanced | Focus |
| :--- | :---: | :---: | :---: |
| Recommended channels, Stories, Prime loot | Shown | Hidden | Hidden |
| Bits buttons, leaderboards, gift buttons, celebrations, pinned Hype Chat | Shown | Hidden | Hidden |
| Front page, Browse tab, viewer counts, offline follows | Shown | Shown | Hidden |
| Extension overlays, channel panels, highlight banners | Shown | Shown | Hidden |

Presets never change your **behaviors** (redirect, autoplay, theatre, mature-gate skip, auto-claim), **chat sizing**,
**look** (font, square avatars, animations), whole-sidebar / chat-message hiding, or menu settings.

## All Options

Options marked `JS` use a small runtime behavior; the rest are pure CSS.

### Home & browse
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide the whole front page** | Off | Hides everything on `twitch.tv/`, leaving links to Following, Browse and Search |
| **Featured stream carousel** | Off | The autoplaying carousel at the top of the front page |
| **Recommended live channels** | Off | "Live channels we think you'll like" and similar rows |
| **Recommended categories** | Off | "Categories we think you'll like" |
| **Continue watching** | Off | Past broadcast and highlight rows |
| **Clip rows** | Off | Clip shelves on the front page |
| **Opening twitch.tv goes to** `JS` | Front page | Redirects the bare front page to **Following** or **Browse** |
| **Sort categories by** `JS` | Twitch | Opens categories and Browse › Live channels sorted by **For you**, **Most viewers**, **Fewest viewers** or **Newest** (like FrankerFaceZ's Force Default Sorting). Picking another order in Twitch's menu still works |
| **Stop front-page autoplay** `JS` | **On** | Pauses and mutes the featured stream (the mini player you kept is untouched) |
| **Hide the Browse tab** | Off | Removes Browse from the top bar |
| **Hide viewer counts** | Off | Sidebar, stream cards and channel pages |

### Sidebar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide the whole sidebar** | Off | Removes the left navigation and reclaims its width |
| **Hide recommended channels** | **On** | Recommended / live channel lists; your followed channels stay |
| **Hide Stories** | **On** | The Stories row in the sidebar |
| **Hide offline followed channels** | Off | Only live follows are listed |
| **Hide the "For you" title** | Off | The sidebar heading; the collapse arrow stays |

### Top bar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Minimal top bar** | Off | The bar slides away and comes back when you hover the top edge |
| **Hide Prime Gaming loot** | **On** | The crown / loot button (and the Luna link) |
| **Hide Get Bits buttons** | Off | Top bar and the bits button in the chat box |
| **Hide whispers** | Off | Whisper threads and the whisper button |
| **Hide notifications inbox** | Off | The inbox / notifications button |
| **Hide Turbo offers** | Off | Turbo discount banners and the Turbo button |

### Channel & player
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Theatre mode by default** `JS` | Off | Once per channel visit; if you leave theatre mode it stays off on that channel |
| **Skip the mature content warning** `JS` | Off | Clicks "Start Watching" on the content classification gate |
| **Hide extension overlays** | Off | Extension panels and overlays drawn over the player |
| **Hide About and channel panels** | Off | Everything under the stream info on a channel page |
| **Hide gift and cheer leaderboards** | Off | Leaderboards and pinned cheers above chat |
| **Hide gift sub buttons** | Off | Gift buttons in the channel header |
| **Hide celebration effects** | Off | Full-screen celebration overlays and seasonal banners |

### Chat
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide chat messages** | Off | Messages are hidden, the input stays so you can still talk |
| **Hide highlight banners** | Off | Hype trains, polls, predictions and drops stacked above chat |
| **Hide pinned Hype Chats and recent events** | Off | Paid pinned messages and the "last events" strip |
| **Auto-claim channel points bonus** `JS` | Off | Clicks the bonus chest when it appears (checked every 5 s) |
| **Chat width** | Default | Narrow (`280px`), Wide (`420px`) or Wider (`520px`), including theatre mode |
| **Chat text size** | Default | Small, Large or Huge |

### Look & menu
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Font** | Default | Twitch's font, your **System** UI font, or **Arial** |
| **Square avatars** | Off | Square channel and user avatars |
| **Reduce animations** | Off | Instant menus and page transitions (player untouched) |
| **Menu theme** | Auto | Auto follows Twitch's dark mode, or force Light / Dark |
| **Gear button in the top bar** | **On** | <kbd>Alt</kbd>+<kbd>U</kbd> and the toolbar button always work |

## FAQ

<details>
<summary><strong>How are front-page rows hidden in every language?</strong></summary>

Row titles are translated ("Canais ao vivo que achamos que você vai gostar"), so UnTwitch never reads them. Each row is
classified by what its thumbnails link to: channels (recommended live), `/videos/` (continue watching), categories, or clips.
</details>

<details>
<summary><strong>An option stopped working after a Twitch update.</strong></summary>

Twitch renames classes now and then. Selectors live in `src/layout.js` (hiding) and `TF.SEL` in `src/features.js` (clicks),
so most fixes are one line. Open an issue with the option name and what you see.
</details>

<details>
<summary><strong>Does it collide with FrankerFaceZ or BetterTTV?</strong></summary>

They can run side by side. If both hide or resize the same thing (for example chat width), pick one place to set it.
</details>

## Development

`src/` is concatenated by `build.py` into `untwitch.user.js` and the `extension/` folder. Built files are committed so both can be
installed straight from GitHub; CI fails if they are stale.

| File | Responsibility |
| :--- | :--- |
| `src/core.js` | Defaults, enums, normalization, storage (GM / `browser.storage.local` with a sync `localStorage` cache), DOM builder, route detection |
| `src/layout.js` | Pure CSS rule builders injected at `document_start` |
| `src/features.js` | Redirects, front-page placeholder and autoplay stop, theatre mode, mature gate, bonus claim |
| `src/presets.js` | Declutter presets and kept-setting merge logic |
| `src/settings-panel.js` | Shadow DOM settings popover (quick toggles → All settings → category), search, top-bar gear, toolbar message |
| `src/main.js` | Entry point |
| `src/extension/background.js` | Toolbar button: toggles the menu in the Twitch tab, or opens Twitch |

```bash
npm install
python build.py          # rebuild untwitch.user.js and extension/
python build.py --check  # verify built files are current (CI)
npm test                 # node:test + jsdom
npm run lint:ext         # Mozilla's add-on linter (web-ext lint)
npm run package:ext      # zip for AMO in web-ext-artifacts/
```

### Adding an option

1. Add its default to `TF.DEFAULTS` in `src/core.js` (and `TF.ENUMS` for a choice).
2. Add CSS to `TF.LAYOUT_RULES` / `TF.LAYOUT_VALUE_RULES` in `src/layout.js`, or behavior to `src/features.js`.
3. Add it to `TF.SETTINGS_SCHEMA` in `src/settings-panel.js` (a Hide option shows in the quick view automatically; mark others `quick: true` to add them there).
4. `python build.py && npm test`; the tests check that defaults, schema, enums and presets stay in sync.

## Credits

Feature set inspired by **Remove Twitch Recommendations** (Unhook) and **FrankerFaceZ**. Several CSS selectors follow the ones
FrankerFaceZ maintains in its `css_tweaks` module ([Apache-2.0](https://github.com/FrankerFaceZ/FrankerFaceZ/blob/master/LICENSE));
no FrankerFaceZ code is bundled. Architecture shared with [UnYouTube Experience](https://github.com/lucasvhol/unyoutube-experience).

## License

[MIT](LICENSE) © lucasvhol
