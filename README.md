<div align="center">

<img src="assets/icon-256.png" alt="UnTwitch Experience icon" width="112" height="112">

# UnTwitch Experience

**A calmer Twitch: hide recommendations, upsells and clutter, plus a few practical player and chat tweaks.**

[![CI](https://github.com/lucasvhol/untwitch-experience/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lucasvhol/untwitch-experience/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/package-json/v/lucasvhol/untwitch-experience?label=version&color=9147ff)](package.json)
[![License](https://img.shields.io/github/license/lucasvhol/untwitch-experience?color=9147ff)](LICENSE)
[![Userscript](https://img.shields.io/badge/userscript-install-9147ff)](https://raw.githubusercontent.com/lucasvhol/untwitch-experience/main/dist/untwitch.user.js)

[Install](#install) · [Features](#features) · [Settings](#settings) · [Keyboard shortcuts](#keyboard-shortcuts) · [Compatibility](#compatibility) · [Known limitations](#known-limitations) · [FAQ](#faq) · [Development](#development)

</div>

---

UnTwitch is the Twitch sibling of [UnYouTube Experience](https://github.com/lucasvhol/unyoutube-experience). It starts where
[Remove Twitch Recommendations](https://addons.mozilla.org/en-US/firefox/addon/remove-twitch-recommendations/) stops (hide the
front page, recommended channels and upsells) and adds a short, curated set of the tweaks people install
[FrankerFaceZ](https://github.com/FrankerFaceZ/FrankerFaceZ) for: theatre mode by default, chat width and text size, auto-claiming
the channel points bonus, volume by mouse wheel, a minimal top bar. No emote system, no chat rewrite, no account, no tracking.

## Install

### Userscript

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. On Chrome or Edge, turn on **Allow user scripts** for the manager in `chrome://extensions` → **Details**.
3. Open this link and confirm:

   **[Install UnTwitch Experience](https://raw.githubusercontent.com/lucasvhol/untwitch-experience/main/dist/untwitch.user.js)**

4. Open [Twitch](https://www.twitch.tv/) and press <kbd>Alt</kbd>+<kbd>U</kbd>, or click the UnTwitch icon in the top bar or the bottom left corner.

Your manager checks this repository for updates on its own.

### Firefox add-on

Until it is on addons.mozilla.org:

1. Download or clone this repository.
2. Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → pick `dist/extension/manifest.json`.
3. Open Twitch. Click the **UnTwitch** toolbar button, the **UnTwitch icon** in Twitch's top bar or the bottom left corner, or press <kbd>Alt</kbd>+<kbd>U</kbd>.

To get a signed `.xpi` for permanent install, run `npm run package:ext` and submit the zip to AMO
(listed, or "on your own" for self-distribution). The add-on asks for `storage` and access to `www.twitch.tv` only,
and declares no data collection.

## Features

- **Compact, quick menu.** A small popover opens on the 20 everyday options as labeled switches: on means hidden in the **Hide** groups, whose titles count what is hidden. **Promotions** sets Prime, Bits and Turbo together. **All settings** has every option; Esc steps back. Every switch applies instantly, no Save button.
- **No flash.** CSS is injected at `document_start`, before Twitch paints.
- **Native player and chat.** Nothing is replaced, only hidden, resized or clicked for you.
- **Yours per channel.** Give a channel its own chat width, theatre mode or hidden parts, and block categories, channels or tags.
- **English and Portuguese menu**, following Twitch's own language by default.
- **One source, two builds.** The same code ships as a Firefox add-on and as a userscript.

## Settings

Press <kbd>Alt</kbd>+<kbd>U</kbd> or click the UnTwitch icon. Every change applies at once.

### Presets

| | Twitch default | Balanced | Focus |
| :--- | :---: | :---: | :---: |
| Recommended channels, Stories, Prime loot | Shown | Hidden | Hidden |
| Bits buttons, leaderboards, gift buttons, celebrations, pinned Hype Chat, Turbo offers, sale banners | Shown | Hidden | Hidden |
| Front-page carousel, recommendations and clips; Following page Stories and recommendations | Shown | Hidden | Hidden |
| Rest of the front page, Browse tab, viewer counts, offline follows | Shown | Shown | Hidden |
| Extension overlays, channel panels, highlight banners | Shown | Shown | Hidden |

Presets never change your **behaviors** (redirect, autoplay, theatre, mature-gate skip, auto-claim, raids, wheel volume), **blocks**,
**channel settings**, **chat sizing**, **look** (minimal top bar, font, avatars, animations, custom CSS), whole-sidebar / chat-message
hiding, or menu settings. Applying a preset, resetting or importing can be undone from the bar at the bottom of the menu.

### All options

Options marked `JS` use a small runtime behavior; the rest are pure CSS.

#### Home & browse
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide the whole front page** | Off | Hides everything on `twitch.tv/`, leaving links to Following, Browse and Search |
| **Featured stream carousel** | Off | The autoplaying carousel at the top of the front page |
| **Recommended streams** | Off | "Live channels we think you'll like" and similar rows |
| **Recommended categories** | Off | "Categories we think you'll like" |
| **Continue watching** | Off | Past broadcast and highlight rows |
| **Clips** | Off | Clip shelves on the front page |
| **Opening twitch.tv goes to** `JS` | Front page | Redirects the bare front page to **Following** or **Browse** |
| **Sort categories by** `JS` | Twitch | Opens categories and Browse › Live channels sorted by **For you**, **Most viewers**, **Fewest viewers** or **Newest** (like FrankerFaceZ's Force Default Sorting). Picking another order in Twitch's menu still works |
| **Stop front-page autoplay** `JS` | **On** | Featured streams play only when you press play (the mini player you kept is untouched) |
| **Hide the Browse tab** | Off | Removes Browse from the top bar |
| **Hide viewer counts** | Off | Sidebar, stream and category cards, and channel pages; past videos keep their length and date |

#### Following page
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Stories** | Off | The Stories row at the top |
| **Following page recommendations** | Off | The recommended row between your channels |
| **Continue watching** | Off | Past broadcasts you started |

#### Block
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Categories, channels, tags** `JS` | Empty | Hides matching cards in Browse, categories and the front page. Case, accents and dashes don't matter. Use the names as Twitch shows them |

#### Sidebar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide the whole sidebar** | Off | Removes the left navigation and reclaims its width |
| **Hide recommended channels** | **On** | Recommended / live channel lists; your followed channels stay |
| **Hide Stories** | **On** | The Stories row in the sidebar |
| **Hide offline followed channels** | Off | Only live follows are listed |
| **Hide the "For you" title** | Off | The sidebar heading; the collapse arrow stays |
| **Auto-expand followed channels** `JS` | Off | Opens "Show More" until every live channel is listed |

#### Top bar
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Minimal top bar** | Off | The bar slides away and comes back when you hover the top edge |
| **Hide Prime Gaming loot** | **On** | The crown / loot button (and the Luna link) |
| **Hide Get Bits buttons** | Off | Top bar and the bits button in the chat box |
| **Hide whispers (private messages)** | Off | Whisper threads and the whisper button |
| **Hide notifications inbox** | Off | The inbox / notifications button |
| **Hide Turbo offers** | Off | Turbo discounts and the Turbo or "Get Ad-Free" button |

#### Channel & player
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Theatre mode by default** `JS` | Off | Once per visit to a channel or past broadcast; if you leave theatre mode it stays off until you come back |
| **Volume with the mouse wheel** `JS` | Off | Wheel, or Shift + wheel, over the player |
| **Don't follow raids** `JS` | Off | Returns to the channel you were watching when it raids another one |
| **Skip the mature content warning** `JS` | Off | Clicks "Start Watching" on the content classification gate |
| **Hide extensions over the player** | Off | Extension panels and overlays drawn over the player |
| **Hide About and channel panels** | Off | Everything under the stream info on a channel page |
| **Hide gift and cheer leaderboards** | Off | Leaderboards and pinned cheers above chat |
| **Hide gift sub buttons** | Off | Gift buttons in the channel header |
| **Hide sale banners** | Off | Gift sub sales and leaderboards above chat and on channel pages |
| **Hide celebration effects** | Off | Full-screen celebration overlays and seasonal banners |

#### Chat
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Hide chat messages** | Off | Messages are hidden, the input stays so you can still talk |
| **Hide hype train, poll and drop banners** | Off | Hype trains, polls, predictions and drops stacked above chat |
| **Hide pinned Hype Chats and recent events** | Off | Paid pinned messages and the "last events" strip |
| **Auto-claim channel points bonus** `JS` | Off | Clicks the bonus chest when it appears (checked every 5 s) |
| **Chat width** | Default | Slider from `240px` to `800px`, including theatre mode |
| **Chat text size** | Default | Small, Large or Huge |

#### One channel
On a channel page, **All settings → Channels** gives that channel its own theatre mode, bonus claim, chat width, chat text size, and
hidden chat messages, highlight banners, extensions or panels.

#### Look & menu
| Option | Default | What it does |
| :--- | :---: | :--- |
| **Font** | Default | Twitch's font, your **System** UI font, or **Arial** |
| **Square avatars** | Off | Square channel and user avatars |
| **Reduce animations** | Off | Instant menus and page transitions (player untouched) |
| **Custom CSS** | Empty | Your own styles, added after UnTwitch's. Only paste CSS you trust |
| **Menu theme** | Auto | Auto follows Twitch's dark mode, or force Light / Dark |
| **Menu button in the top bar** | **On** | The UnTwitch icon next to your notifications. The shortcut and the toolbar button always work |
| **Floating menu button** | **On** | The UnTwitch icon in the bottom left corner of every page, also in theatre mode |
| **Keyboard shortcut** | <kbd>Alt</kbd>+<kbd>U</kbd> | Any Ctrl, Alt or Meta combination, or a function key |
| **Menu language** | Auto | English or Português |
| **Export / Import settings** | | JSON backup; importing can be undone |

## Keyboard shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Alt</kbd>+<kbd>U</kbd> | Open or close the menu. Can be changed in **Look & menu** |
| <kbd>Esc</kbd> | Go back one level in the menu |

## Compatibility

| Platform | Support |
| :--- | :--- |
| Chrome with a userscript manager | Tested |
| Edge, Brave and other Chromium browsers | Not tested, should work like Chrome |
| Firefox 140 or later, add-on or userscript | Not fully tested |
| Firefox for Android 142 or later, add-on | Not tested |
| Mobile site (`m.twitch.tv`) | Not supported |

## Known limitations

- **Twitch changes often.** When it renames part of the page, the option that uses it stops working until its selector is updated.
- **Not confirmed on live Twitch yet:** skipping the mature content warning and not following raids.
- **Blocks match names as Twitch shows them**, so use the category or tag name in the language of your Twitch.

## FAQ

<details>
<summary><b>How are front-page rows hidden in every language?</b></summary>

Row titles are translated ("Canais ao vivo que achamos que você vai gostar"), so UnTwitch never reads them. Each row is
classified by what its thumbnails link to: channels (recommended live), `/videos/` (continue watching), categories, or clips.

</details>

<details>
<summary><b>An option stopped working after a Twitch update.</b></summary>

Twitch renames classes now and then. Selectors live in `src/layout.js` (hiding) and `TF.SEL` in `src/features.js` (clicks),
so most fixes are one line. Open an issue with the option name and what you see.

</details>

<details>
<summary><b>Does it collide with FrankerFaceZ or BetterTTV?</b></summary>

They can run side by side. If both hide or resize the same thing (for example chat width), pick one place to set it.

</details>

## Development

`scripts/build.py` joins the files in `src/` into `dist/`. Edit `src/`, never `dist/`: the build overwrites it. The built files are committed so they can be installed straight from GitHub, and CI fails when they are out of date.

```bash
npm install
python scripts/build.py          # rebuild dist/
python scripts/build.py --check  # verify built files are current (CI)
npm test                 # node:test + jsdom
npm run lint:ext         # Mozilla's add-on linter (web-ext lint)
npm run package:ext      # zip for AMO in web-ext-artifacts/
```

### Project structure

| Path | Purpose |
| :--- | :--- |
| `src/modules.json` | Module list and order, shared by the build and the tests; add new files here |
| `src/header.js` | Userscript metadata block |
| `src/core.js` | Defaults, enums, normalization, storage (GM / `browser.storage.local` with a sync `localStorage` cache), DOM builder, route detection |
| `src/layout.js` | Pure CSS rule builders injected at `document_start` |
| `src/features.js` | Redirects, autoplay stop, theatre mode, raids, wheel volume, clicks, and tagging of rows and blocked cards |
| `src/presets.js` | Declutter presets, kept-setting merge logic, settings backups |
| `src/i18n.js` | Menu language and Portuguese texts |
| `src/settings-panel.js` | Shadow DOM settings popover (quick switches → All settings → category), search, on-page menu buttons, toolbar message |
| `src/main.js` | Entry point |
| `src/extension/background.js` | Toolbar button: toggles the menu in the Twitch tab, or opens Twitch |

### Adding an option

1. Add its default to `TF.DEFAULTS` in `src/core.js` (and `TF.ENUMS` for a choice).
2. Add CSS to `TF.LAYOUT_RULES` / `TF.LAYOUT_VALUE_RULES` in `src/layout.js`, or behavior to `src/features.js`.
3. Add it to `TF.SETTINGS_SCHEMA` in `src/settings-panel.js` (for an everyday option, also add its key to `TF.QUICK_GROUPS` there, keeping the quick view at about 20), and its Portuguese text to `src/i18n.js`.
   If presets should leave it alone, list it in `TF.PRESET_KEEP`.
4. `python scripts/build.py && npm test`; the tests check that defaults, schema, enums and presets stay in sync.

## Credits

Feature set inspired by **Remove Twitch Recommendations** (Unhook) and **FrankerFaceZ**. Several CSS selectors follow the ones
FrankerFaceZ maintains in its `css_tweaks` module ([Apache-2.0](https://github.com/FrankerFaceZ/FrankerFaceZ/blob/master/LICENSE));
no FrankerFaceZ code is bundled. Architecture shared with [UnYouTube Experience](https://github.com/lucasvhol/unyoutube-experience).

## License

[MIT](LICENSE) © 2026 lucasvhol
