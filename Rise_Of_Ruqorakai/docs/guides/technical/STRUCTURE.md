MASTER ARCHITECTURE UPDATE — The following earlier documentation is retained for historical reference. Its former folder layout and Python commands are superseded by docs/guides/project/MASTER_ARCHITECTURE.md. Current regression tests use the categorized JS files; the shipped game has no Python runtime or scripts.

# Package layout

- `index.html`: only HTML entry point, native semantic shell and dialogs.
- `script/js/game/chronicle.js`: unified record state, views, local save, interaction and game bridge.
- `script/js/app/catalog.js`: generated local JSON data mirror for direct browser opening.
- `script/js/game/calendar.js`: WebAssembly loader with exact embedded module mirror.
- `script/wasm/chronicle.wasm`: compiled calendar, progress and deadline-class calculations.
- `style/game/chronicle.css`: responsive steampunk character-sheet inspired visual system.
- `style/app/wallpaper.css`: source character-sheet wallpaper reference and fallback.
- `json/*.json`: player-oriented reference projections; no writable player saves shipped.
- `docs/`: usage, integration, provenance, selected source guide documents.
- `assets/images/`: optional exact offline wallpaper location.

JavaScript handles DOM and browser persistence; WASM handles the calendar and small numerical operations. No Python is shipped. Changes to the JSON source require regenerating catalog.js to maintain offline parity.

## HUD-ready revision

See `HUD_INTEGRATION.md` for the current full path migration, geometry, routing API and validation. Avatar JavaScript is now under `script/js/`, all sprite images under `assets/images/`, avatar catalogs under `json/`, and all non-runtime notes under `docs/`. The historical Python authoring source is retained as plain text only.
