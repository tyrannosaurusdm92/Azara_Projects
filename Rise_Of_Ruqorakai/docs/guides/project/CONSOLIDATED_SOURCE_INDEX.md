# Consolidated Source Index — Rise of Ruqorakai

## Authoritative, active data

- `json/atlas/geography__provinces_character_sheet_authoritative.json`: 28 provinces.
- `json/atlas/geography__settlements_character_sheet_authoritative.json`: the original 163 mapped surface settlements.
- `json/atlas/transport__new_underwater_settlements.json`: 26 proposed underwater settlements, distinguished from the 163 original surface sites.
- `json/atlas/transport__settlement_transit_nodes.json`: 189 nodes; `direct_services_with_timetables.json`: 948 scheduled services; `all_settlement_pairs_public_itineraries.json`: 17,766 public itinerary rows.
- `json/classical/places/locations.json`: 2,908 indexed locations.
- `json/classical/people/npcs.json`: 5,511 indexed persons.
- `json/game/classical__quests__available.json`: 353 local proposed quests.
- `json/game/alignment_81_types.json`: the canonical 81 alignment names and profiles.
- `json/atlas/province_dossier_manifest.json`: 28 province HTML filenames, source block SHA-256, and coverage counts.
- `json/app/visual_asset_format_migration.json`: one-to-one map artwork conversion, original/new SHA-256 and dimensions.

## Consolidated map ownership

- **Editable/game-release canonical source of living geography:** `assets/atlas/locations/<province>.html` (28 files). Each is independently browsable and embeds the *entire* provincial set of detailed maps, NPC population, buildings, interiors, relationships, six-day schedules and quests. Raw maps were reconstructed from supplied V9 source values and compacted losslessly with LZMA; the new game runtime loads them through a local postMessage bridge.
- **Illustration assets:** `assets/images/atlas/classical/*.webp` (163, one per source atlas illustration); `assets/classical/maps/elarvess.webp` and `assets/classical/transit/*.webp`. WebP is a lossy format conversion (same dimensions and subject), and the untouched PNG versions can be recovered from the original uploaded Pass 15 TAR.GZ. The visuals were *not omitted*, but duplicate PNG file copies do not appear again in this optimized release.
- **Original old map wrappers consolidated:** `assets/classical/living_maps/*.js` (162) and separate Elarvess buildings/population JS are superseded *distribution representations*, not deleted story records. Their decoded full values are contained in the province HTML. Their original source bytes remain in the user's uploaded Pass 15 archive, and value-for-value comparisons are recorded in the validation report.
- `assets/app/app__Rise of Ruqorakai_ Game-Logo.webp`: optimized representation of the existing logo, whose PNG remains in the original source archive.

## Documentation/JSON cleanup

`json/app/consolidation_audit.json` records the already completed removal of 35 **exact byte-hash duplicates** and relocation of five differing historical JSON snapshots to `docs/archive/legacy_game_data/`. No unique historical documentation was silently discarded. A file is not considered outdated merely because its title or content resembles another file; retain separate versions with differing substantive content as archival sources. Runtime authoritative JSON under `json/` is preserved, including IDs and relationships.

## Provenance

Indexed NPCs, living-map NPC schedules, generated interiors, synthetic goods and proposed quest records belong to simulation/game design; they are not attested historical Aza'ra canon. The blue underwater maps are schematic illustrations of proposed locations rather than surveyed bathymetry. Floating settlement categorization was not identified as a distinct source flag; blue styling was applied to identified underwater nodes and waterfront features, not indiscriminately to terrestrial green terrain.

See `docs/QA/Province_Dossier_Validation_Report.md` and `docs/references/third_party/LZMA_JS_LICENSE.txt`.
