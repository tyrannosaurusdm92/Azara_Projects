# Rise of Ruqorakai — Chronicle HUD integration

## Package entry and geometry

`index.html` is the sole HTML file and sole loose root file. Open directly for standalone use, or serve the package from a stable local/game origin for browser persistence. The Chronicle retains one persistent `srcdoc` character-sheet iframe; the avatar is a native modal inside it. The original scripts, canon data, images, storage keys, calendar WASM, and game bridge are retained. CSS is externalized into loose files under `style/` in original cascade order, with the HUD overrides last.

| Route group | Default width | Default height |
| --- | --- | --- |
| Field desk, Quests & tasks, Journal & notes, Clues & memories, Calendar, Checklists, Known world, Chronicle, Pinned, Archive, Settings | min(570px, 100vw - 20px) | auto, content-dependent |
| Character Sheet (all nine internal sections) and Pixel Avatar Studio (all 13 categories) | min(600px, 100vw - 20px) | min(76dvh, 710px) |

Both share min width 270px, min height 150px (reduced on smaller viewports), max height min(720px, 100dvh - HUD header height - 18px), 3px double border, 7px radius, default 10px left/top margin, 42px scaled header, 12px body padding (8px at <=570px), scrollable body and fixed header. Width has no fixed upper limit other than viewport bounds. The actual default height of Chronicle is limited by the content and available viewport; e.g. 720px at 1280x900 with no game HUD header.

Eight pointer handles: N/S 8px, E/W 8px, NE/NW/SW 16x16px, SE 22x22px. North/west retain opposing edges; corners combine horizontal and vertical movements. Header drag moves without scaling. Drag bounds retain 6px clearance, with the upper bound at HUD header height + 4px. CSS height cap is enforced by JS before computing scale, avoiding the reference's potential requested-height/rendered-height mismatch. Scale compounds per resize: horizontal = w/w0, vertical = h/h0, corner = sqrt((w/w0)*(h/h0)); result clamped to 0.58–2.2. Header dimensions scale with calc; all page body content uses CSS zoom, including the sheet iframe, without multiplying its internal zoom. Handles and outer border remain unscaled. Native textarea vertical resizing is separate. Mouse, touch and pen use pointer capture. Layout lock hides handles and disables drag; viewport fitting remains active. Restore defaults resets both route group geometries and lock. The two route groups retain separate {left, top, width, height, scale} records under `ror.chronicle.hud-layout.v1`; game and journal data keys remain unchanged. Pinning, close, and multi-window stacking are responsibilities of the external HUD when integrated; standalone uses one shared window, not two independent instances.

## Host bridge

For same-origin integration, mount `index.html?hud=1` in a persistent iframe filling the HUD panel body. The package also automatically enters embedded mode when framed. Do not load two unsynchronized copies simultaneously. Route the existing same instance when the outer HUD changes between the two window groups. In embedded mode the host owns the window border, header, dragging, resize handles, height, width, pinning, close, and saved layout; the nested wrapper fills the allocated area and does not duplicate controls. If the host already applies CSS zoom to the iframe, leave its internal scale at 1 to avoid double scaling. If the host only resizes the iframe, call `setScale` with the host's 0.58–2.2 scale. The original HUD adapter has not been modified or connected by this package.

```js
const api = chronicleFrame.contentWindow.RuqorakaiChronicleHUD;
api.setEmbedded(true); // optional when already framed
api.navigate('chronicle:today');
api.navigate('chronicle:character'); // select the character tab
api.navigate('chronicle:calendar');
api.setScale(1.25); // only if the host does NOT already zoom the iframe
api.getGeometry();
api.getDefaults();
```

`RuqorakaiChronicle.navigate(viewKey)` and `getView()` are additive extensions to the original chronicle API. Existing game connection methods and `ror:character-sheet-ready` are preserved. `setHeaderHeight(px)` reserves the actual game HUD header in standalone-style mode (0 by default where there is no host header). `setEmbedded(false)` restores standalone geometry. `setLocked`, `setRememberLayout`, `restoreDefaults`, `getGeometry`, and `getDefaults` are provided. The exact game HUD breakpoint-dependent header height is to be measured by the parent HUD, not recreated as a second toolbar.

Route keys: today, character, quests, journal, evidence, calendar, lists, world, timeline, pinned, archive, settings. Character section IDs: identity, addressing, covenant, facets, skills, health, magic, inventory, story. Avatar category keys: appearance, armor, weapons, items, relics, spells, psionics, racial, class, forms, potions, archery, techniques.

Compact design pass: Chronicle tabs use the original wrapping navigation strip, with the original left-side Adventurer sidebar and main content area on sufficiently wide panels. Inside the character window, the Chronicle tabs remain available through **Show Chronicle tabs**. The original sheet's left-side Avatar Preview and Character at a Glance, right-side nine-section form, steampunk gradients, brass framing, table structure and floating navigation are preserved. Both layouts reflow at narrow panel widths (490px and 350px compact thresholds). Avatar Studio retains the original split-pane catalog and wrapping category tabs. Character and avatar contents scroll inside available geometry. The original 64x80 canvas backing stores and 60x60 race picker are unchanged; nominal displayed sheet preview is 112x140px, Studio preview 144x180px (constrained by its column, with 80x100px at narrow widths). The original dialogs retain functionality and inherit parent scaling rather than independent resize handles. These compact inner dimensions intentionally differ from the standalone HUD's empty preview placeholder; outer window dimensions and resize algorithm are unchanged. Original CSS remains as the base; the two HUD override stylesheets provide density and panel-local responsive rules. No game data, scripts or assets were replaced during the compactness pass.

## Path migration

- root `avatar_app.js` and `avatar_data.js` -> `script/js/`
- original `data/*.json` -> `json/`; `data/lineage_index.tsv` -> `docs/guides/project/lineage_index__151258d10.tsv.txt`
- all original images -> `assets/images/`, preserving subdirectory structure to avoid collisions
- asset licenses and text metadata -> `docs/asset-provenance/`, preserving subdirectory structure
- root README -> `docs/guides/project/AVATAR_README__48b32f025.md`
- authoring-only Python contact-sheet generator -> `docs/render_contact_sheets_source.txt` (historical non-executable source, not a runtime dependency; no Python runtime or additional executable shipped)
- `style/avatar/character-sheet-01.css` through `06.css`: original embedded sheet CSS, extracted in order
- `style/avatar/character-sheet-hud.css` and `style/app/hud-integration.css`: resizing overrides
- `script/js/app/hud-layout.js`: sizing, drag, resize, bridge, and persistence

The original remote wallpaper URL and gradient fallback are unchanged. No additional game mechanics or data have been invented. The standalone geometry is not the final game HUD itself.

## Verification

All JavaScript files passed Node syntax checks, JSON files parsed, all 229 distinct referenced image paths exist, and all 288 original PNGs were retained. A Chromium in-memory fixture of the actual markup/scripts/styles exercised all 12 routes, east-edge resize and scale, independent route-group geometry, character sheet and 13 avatar categories, record editor, and narrow mobile geometry. Direct file and local HTTP browser navigation were blocked by the execution environment, so the test used inlined local resources; actual deployed URL loading and host adapter interaction must be verified in the final game. This does not claim end-to-end testing of every game action or every input device.
