# Pass 17 — Regression and continuity report

## Implemented

- 189 settlement biome rows, 12 requested biome labels represented, mapped to 28 provinces.
- 163 original surface + 26 proposed aquatic; all original terrain names and provinces retained.
- Metadata derives from transport nodes and the *conceptual* atlas with separate inference flags.
- The original 17 map-builder biome profiles have been preserved as JSON and mapped to the new 12 labels.
- All 28 province HTML viewers expose labels, source evidence, blue sea styling, an illustrative terrain-survey flow, an illustrative saving check, once-only study records and local JSON field-note export. Their original compressed data remains unchanged.
- Main atlas displays biome labels. Main Classical street map exposes biome-aware survey/saving buttons and blue marine backgrounds.
- `RR_FIELDPLAY` adds survey checks using authoritative committed Current, with tracked practice/evidence, optional +1 preparation for local saves, and pressure from the appropriate terrain; no invented alignment evidence.
- Save validation supports new optional biome metadata, rejects incorrect labels, and remains compatible with Pass 16 saves without biome fields.
- Dice collection/3D assets and changing the equipped choice from the original character sheet preserved.

## Test results

- `Pass_17_Biome_Regression.cjs`: PASS all 189 nodes, twelve categories, 28 provincial files, one-use survey, hazard prep, attempted forgery, older save, and 26 underwater entries.
- `Pass_17_Browser_Regression.py`: PASS real Chromium 1180px and 390px standalone province, selection, Ocean/depth source labels, study/check and no-repeat, zero uncaught script exceptions.
- `Pass_17_Game_Browser_Regression.py`: PASS in-memory complete game, atlas biome UI, valid character save, equipped Moonspire dice, real saved Current survey, no reroll, no arbitrary alignment evidence.
- Pass 16 fieldwork and Pass 14 transport tests: PASS with the new catalogue.
- Static audit: PASS all original province compressed payloads byte-exact vs Pass 16; full Pass 16 3D dice folder byte-exact. Source dice ZIP comparison: 31 files exact, one pre-existing modified integration script (`js/app.js`).
- Static audit: parsed 95 JSON files, Node `--check` passed for 50 JavaScript files in `script/js/`.

## Additional 3D browser limitation

- The inherited Pass 15 full 3D browser test still times out waiting for `StandaloneDice` to initialize in sandbox Chromium. This test is NOT marked passed. The byte-level preservation audit confirms the 3D application and its original renderer, physics and audio files were unchanged; main-game dice-collection persistence and Current log tests passed, but actual GPU tumbling and audio playback remain device checks.

## Limitations

- `file://` double-click navigation could not be verified in sandbox Chromium (local file navigation is administratively blocked). Browser checks use equivalent in-memory page HTML; user should test double-click and WebGL/audio on a GPU-enabled device.
- The conceptual atlas cannot verify a cave entrance or exact jungle/valley placement for every site. Those statuses are explicitly inferred game design; authoritative cartographic survey data is not present.
- The 12-category list omits a freshwater-underwater category, so the Eldermere underlake is labeled Deep Ocean only as a bounded submerged-depth mechanics proxy while retaining `marineRegion: lake`.
- No new unreviewed NPC dialogue, arbitrary quest completions, race bonuses or spells were fabricated. Advanced spell/condition systems remain larger work items.
