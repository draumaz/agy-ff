# Google Antigravity Sidebar for Firefox

A minimal Firefox extension that opens [Google Antigravity](https://antigravity.google.com) in Firefox's native sidebar (just like Firefox's built-in AI chatbots) with the title **Google Antigravity** and a toolbar toggle button.

## Installation

Download `google-antigravity-sidebar.xpi` from the [latest release](https://github.com/draumaz/agy-ff/releases/latest).

### 1. Temporary Install (any Firefox edition)
Persists until Firefox is restarted:
1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**.
3. Select `google-antigravity-sidebar.xpi` (or `manifest.json` from a local clone).

### 2. Permanent Install on Standard Release Firefox
Standard Release Firefox requires `.xpi` packages to be signed by Mozilla:
1. Sign in to [addons.mozilla.org/developers](https://addons.mozilla.org/developers/).
2. Submit `google-antigravity-sidebar.xpi` as an **Unlisted ("On your own")** add-on.
3. Download the signed `.xpi` once Mozilla finishes automated signing.
4. Open `about:addons` → click the gear icon → **Install Add-on From File…** → select the signed `.xpi`.

### 3. Permanent Install on Firefox Forks / Developer Edition / Nightly / ESR
Works on Firefox Developer Edition, Nightly, ESR, LibreWolf, Waterfox, Zen Browser, Floorp, etc.:
1. Open `about:config` and set `xpinstall.signatures.required` to `false`.
2. Open `about:addons` → click the gear icon → **Install Add-on From File…**.
3. Select `google-antigravity-sidebar.xpi`.

## Building from Source

```bash
zip -r google-antigravity-sidebar.xpi manifest.json background.js sidebar.html sidebar.js icons/
```
