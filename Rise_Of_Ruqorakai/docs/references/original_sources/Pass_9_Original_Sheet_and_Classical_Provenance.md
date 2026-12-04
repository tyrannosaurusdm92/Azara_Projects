# Pass 9 — Repairing the author's sheet and restoring the look of Classical Belavadós

**Priority of sources:** The original uploaded `Rise_of_Ruqorakai_Character_Sheet_Rebalanced_Settlements (1).html` controls the look, structure, fields and presentation of the character sheet. It is *not* merely an inspiration image. The supplied Classical V9 archive controls the added street maps, buildings, population records, industrial visual vocabulary and illustrations. Existing integrated class/Covenant/combat canon controls game rules. The earlier Pass 8's smaller custom character card is superseded for player-facing sheet display.

## Original character sheet

- `script/js/original_sheet_source.js`: exact source HTML, embedded as a string to preserve the one-HTML-entry-point project rule.
- `script/js/avatar/original_sheet_bridge.js`: uses the source's own exposed `applyGameplayUpdate` to synchronize the authored sheet at creation and during play. It does not attempt to rebuild the original sheet from hand-authored tables.
- The full sheet remains directly accessible during gameplay, can be expanded, and can export its unmodified standalone authored HTML. Manual sheet-history edits are recorded as explicit adjustments, not as in-world evidence.
- A local bundled transport illustration is used as the embedded background in place of relying on the original sheet's remote wallpaper URL. The original HTML export remains byte-for-byte unchanged, including the original reference to that remote background; opening that standalone sheet **without** internet may not show that wallpaper, but its other styling remains present.

## Classical Belavadós source integration

- `assets/classical/living_maps/`: all 162 source V9 on-demand compressed settlement scripts, unchanged, with procedural building geometry, source named personnel, interiors and schedule data.
- `assets/classical/maps/elarvess.png`, `assets/classical/elarvess_buildings.js`, `assets/classical/elarvess_population_data.js`: original separate Elarvess illustration, geometry and named records. No recreated Elarvess geometry or settlements.
- `assets/classical/transit/`: four original author-supplied industrial vehicle illustrations.
- `json/game/classical_living_index.json`: identifies the original 163 V9 settlements. `script/js/game/classical_index.js` is the offline embedded player index.
- `script/js/game/classical.js`: responsive browse-and-inspect street map with location selector, pan/zoom, clickable buildings, interiors, workers, searches and game-validated travel action. It remains a source-data viewer, not a promise that every building supports a custom dialogue or combat event.
- `style/game/classical.css`: darker iron, brass and teal framing; source-inspired industrial styling. Original Pass 8 atlases are kept alongside this deeper new view.

**Provenance rule:** User-uploaded V9 lists are game-simulation data. Their citizen biographies, six-day schedules, civic prices and generated local building details are **not** automatically historical facts. The canonical 276 CE destruction is unchanged. Source descriptions remain in `docs/references/classical_source`.

**Licensing:** This pass copies no additional third-party repository code, fonts or music. It keeps inherited library license notices. The original user-authored HTML contains a remote artist wallpaper URL, not a bundled re-licensed image; its active in-game iframe overrides that URL with a locally supplied image, leaving the source export untouched.
