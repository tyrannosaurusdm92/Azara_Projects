# HUD shell integration (Chronicle only)

Open `index.html` (sole physical HTML file). Existing Player Chronicle, Character Sheet, and Avatar Studio are loaded once in a persistent `srcdoc` frame. Both outer shortcuts route into this shared instance and maintain separate window geometry records. They are mutually exclusive views, not separate simultaneously open documents. The HUD owns drag, pin, close, layout lock, and eight resize handles. Inner module zoom receives the outer scale exactly once. Chronicle data and sheet/avatar storage remain independent of future campaign state. Existing avatar development controls and assets are unchanged.

New shell files: `style/app/hud-shell.css`, `script/js/app/hud-shell.js`, `script/js/app/hud-chronicle-host.js`, `json/app/hud-shell.json`, `assets/app/steampunk_wallpaper.jpg`. The wallpaper is extracted byte-for-byte from the supplied standalone shell, and both Chronicle and character sheet reference it locally. `json/app/hud-shell.json` describes routes and defaults; matching bootstrap defaults allow opening from file:// without fetching JSON. All other existing paths remain.

`window.RRQ_HUD.openPanel('player-chronicle')`, `openPanel('character')`, `request('chronicle:quests')`, `getChronicle()`, `getCharacterSheet()`, and `getAvatar()` route to existing implementations. `connect(adapter)` remains reserved for later game integration. All other game windows are unchanged shell placeholders; no Pass 32 runtime is included, and the world viewport is blank white.

Original `docs/guides/technical/HUD_INTEGRATION.md` describes the pre-integration Chronicle entry; this document supersedes its standalone entry/mount instructions. For stable browser storage and reliable local-file access, use a local static HTTP server if direct file opening is restricted by your browser.

## Validation
JavaScript syntax, JSON parsing, original file retention, and local entry/style/script path checks passed. Live browser testing could not be completed because the execution environment blocked navigation to both file and localhost URLs. Avatar Studio functionality and final runtime integration have not been live-verified.
