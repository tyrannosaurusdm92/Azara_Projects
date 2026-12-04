# Pass 37 — migration completion / reference integrity audit

Source: user-supplied original ZIP (3,354 files); repository tree before this correction: 33c889a7bed2b507b469377029d0c1b2d49091d5 (3,333 project files). All changes scoped to Rise_Of_Ruqorakai.

## Corrected resource aliases

- `json/province-atlas-geography.json`: `json/Belavados_28_Provinces_Placement_Proposal.json` → `json/atlas/Belavados_28_Provinces_Placement_Proposal.json`
- `json/chronicle-calendar.json`: `json/calendar.json` → `json/game/calendar.json`
- `json/chronicle-questFramework.json`: `json/questFramework.json` → `json/game/questFramework.json`
- `json/geography/biome_original_visual_profiles.json`: `json/biome_original_visual_profiles.json` → `json/atlas/biome_original_visual_profiles.json`
- `json/geography/settlement_biomes.json`: `json/settlement_biomes.json` → `json/atlas/settlement_biomes.json`
- `json/atlas/province-atlas-geography.json`: `json/province-atlas-geography.json` → `json/atlas/Belavados_28_Provinces_Placement_Proposal.json`
- `json/game/chronicle-calendar.json`: `json/chronicle-calendar.json` → `json/game/calendar.json`
- `json/game/chronicle-questFramework.json`: `json/chronicle-questFramework.json` → `json/game/questFramework.json`
- `json/atlas/biome_original_visual_profiles.json`: `json/geography/biome_original_visual_profiles.json` → `(direct physical file)`
- `json/atlas/settlement_biomes.json`: `json/geography/settlement_biomes.json` → `(direct physical file)`

Five relocated canonical JSON destinations were checked against the repository tree. Two redundant aliases on canonical physical files were removed so the resource loader no longer redirects these files back to obsolete logical locations. The generated JS resource map and standalone JSON manifest are kept identical in data.

## Static verification before commit

- 5,595 flattened aliases: each resolves to a physical file or registered virtual/packed/embedded resource.
- 76 compressed-resource aliases: terminal destinations checked, no cycles or unresolved terminal destinations.
- 51 compressed physical resources and 189 embedded SVG archive locations: all backing files present.
- 189 settlement HTML files under assets/game; no assets/code directory.
- Original binary aggregate Git blob checks: all 317 SVG, 15 audio MP3 and 51 gzip resources match source aggregate; 154 original PNG, 5 JPG and 29 WASM entries match after excluding the one added entry in each category. The 1,758 WebP count matches; the aggregate differs, consistent with the documented repair of the zero-byte Kelpies image. This aggregate comparison is not an individual-file proof.
- Root index, manifest, .nojekyll and root-scope service worker bootstrap remain as deployment exceptions. The full service worker implementation remains in script/js/app. No Python runtime is shipped. Legacy Python QA parity remains partial.
- No full browser gameplay, live email-code authentication, cloud save or PWA installation test was performed in this audit.

## Repeatable validation

From the game root run:

```sh
node script/js/game/qa__architecture_paths.cjs
node script/js/game/qa__architecture_wasm.cjs
node script/js/game/qa__PASS37_runtime_test.cjs
node script/js/game/qa__PASS37_quest_gate_test.cjs
node script/js/game/qa__PASS37_inscription_test.cjs
```

The added path validator checks the categorized tree, both manifests, alias cycles and terminal destinations, packed resources, embedded archive references and Python exclusion. It does not replace an end-to-end browser run.
