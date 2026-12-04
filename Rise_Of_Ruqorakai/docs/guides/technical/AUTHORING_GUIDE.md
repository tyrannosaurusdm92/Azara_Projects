# Developer notes — editing the unified game

The sole entry is `index.html`. HTML menus reference scripts under `script/js/` and loose styles under `style/`. No build chain is necessary. Open locally after editing.

### Content sources

- `script/js/game/data.js` is the currently bundled runtime catalogue; `json/*.json` is the readable reference. If authoring a new release, update both sources together or prepare an audited compiler from trusted JSON. Do not rely on runtime `fetch()` for local file access.
- `script/js/game/rules.js` controls deterministic current/deck, facets, fixed alignment/profile checks, practice, wounds and resources.
- `script/js/app/app.js` controls creation, travel, the original expedition, quest scenes, trials, game UI, save/export/import.
- `script/js/avatar/sheet.js` renders the complete in-game character sheet. It remains an automatic view of the shared state.
- `script/js/game/unified.js` is one plain JavaScript module extending the existing screen and transaction interface, not an embedded second application. It uses `window.RR_BRIDGE`, exposed at the end of `app.js`.

### Save extension

New state fields are under `unified` and initialized lazily by `ensure(state)` inside a transaction. Do **not** mutate `window.RR_BRIDGE.state` directly from event handlers: use `B.transact(eventId, reducer)` and call `B.event` with an accurate provenance tag. New or uncertain outcomes must use `B.R.effort`, which persists a current draw, not `Math.random()`.

### Safe authoring workflow

1. Validate new place names against `json/sheet.json` and its province/settlement assignments.
2. Give every quest/scene stable IDs and a declared `NEW_GAME_DESIGN` or source tag; do not promote proposed events to history.
3. Preserve the five-band 81-name Covenant and 276 CE hard boundary.
4. Run JS parse, JSON parse, offline DOM smoke, source cross-reference and ZIP audits.
5. Export a save before changing a schema. Never silently alter an existing character's alignment, religion, class, origin or quest outcome.

### Removed runtimes

No React/Vite, PIXI/jQuery, Bootstrap/Google Fonts, Python, Windows batch files, standalone app bundles or OS-specific launchers are shipped. `script/wasm/` and `assets/ttf/` are reserved empty folders for future independently justified runtime assets.
