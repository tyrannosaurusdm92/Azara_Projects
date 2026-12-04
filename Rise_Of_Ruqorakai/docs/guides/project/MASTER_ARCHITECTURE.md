# Rise of Ruqorakai — master architecture

This is the current mandatory layout for all development. Historical guides and source references may contain older paths; their commands are archival and must not supersede this file.

```
Rise_Of_Ruqorakai/
  script/
    js/
      images/
      atlas/
      app/
      avatar/
      game/
    wasm/
  style/
    atlas/
    app/
    avatar/
    game/
  assets/
    app/
    avatar/
    game/
    atlas/
    images/
    audio/
    ttf/
  json/
    atlas/
    app/
    avatar/
    game/
  docs/
    guides/
      project/
      world/
      character/
      alignment/
      magic/
      combat/
      equipment/
      items/
      bestiary/
      quests/
      progression/
      technical/
    QA/
    references/
      research/
      original_sources/
```

Root exceptions necessary for static GitHub Pages hosting: index.html (redirect to assets/app/index.html), .nojekyll, manifest.webmanifest, ruqorakai-sw.js (root-scope bootstrap; worker implementation is script/js/app/ruqorakai-sw.js). All other executable JavaScript belongs in the five JS categories; styles, JSON and interface assets are categorized. No assets/code directory, no nested directories in assets/app, assets/avatar, assets/game or assets/atlas, and no Python scripts or Python runtime. Fonts belong in assets/ttf; the original package contained none. Keep runtime data compressed where the existing resource loader expects it; immutable embedded archive member names may remain logical identifiers and are resolved to their categorized physical URLs by script/js/app/flat-paths.js and resource-map.js. Do not recreate old physical paths.

## Current testing

Serve the project over HTTP(S), not file://, to allow data fetching and PWA registration. The game uses browser JavaScript, WebAssembly and compressed resources. From the project root, the current regression suites are:

```sh
node script/js/game/qa__PASS37_runtime_test.cjs
node script/js/game/qa__PASS37_quest_gate_test.cjs
node script/js/game/qa__PASS37_inscription_test.cjs
```

Node is only a developer/test tool; not a game runtime. Earlier Python authoring and QA scripts have been retired from the game tree, not silently represented as new compiled WASM equivalents. Existing 29 WASM binaries remain unchanged. Historical DOCX originals remain in Git history; their body text is preserved as .txt. The migration validation report records original paths and transformations.

Retired files:
- assets/audio/ambiance/hello
- assets/audio/music/hello
- docs/QA/Pass_10_Browser_Regression.py
- docs/QA/Pass_11_Browser_Regression.py
- docs/QA/Pass_12_Browser_Regression.py
- docs/QA/Pass_13_Browser_Regression.py
- docs/QA/Pass_14_Browser_Regression.py
- docs/QA/Pass_15_Browser_Regression.py
- docs/QA/Pass_15_Integration_Regression.py
- docs/QA/Pass_16_Dossier_Browser_Regression.py
- docs/QA/Pass_17_Browser_Regression.py
- docs/QA/Pass_17_Game_Browser_Regression.py
- docs/QA/Pass_18_Game_Browser_Regression.py
- docs/QA/Pass_18_Province_Browser_Regression.py
- docs/QA/Pass_19_Browser_Regression.py
- docs/QA/Pass_20_Browser_Regression.py
- docs/QA/Pass_21_Browser_Regression.py
- docs/QA/Pass_22_Browser_Regression.py
- docs/QA/Pass_23_Browser_Regression.py
- docs/QA/Pass_24_Browser_Regression.py
- docs/QA/Pass_25_Browser_Regression.py
- docs/QA/Pass_26_Browser_Regression.py
- docs/QA/Pass_27_Browser_Regression.py
- docs/QA/Pass_28_Browser_Regression.py
- docs/QA/Pass_29_Browser_Regression.py
- docs/QA/Pass_30_Browser_Regression.py
- docs/QA/Pass_31_Browser_Regression.py
- docs/QA/Pass_32_Browser_Regression.py
- docs/QA/Pass_9_Regression.py
- docs/QA/old_validator.py
- docs/QA/source_tests__validate_package.py
- docs/QA/validate_2026_11_21_full.py
- docs/QA/validate_expansion.py
- docs/guides/project/tools__build_offline_wrappers.py
- docs/guides/project/tools__validate_complete_art.py
- docs/references/research/hello
- script/js/project_tool__build_offline_wrappers.py
- script/js/project_tool__validate_complete_art.py

## Audit correction

Interactive settlement HTML belongs in assets/game/. Continental atlas navigation and map artwork remain in assets/atlas/. Both runtime and standalone resource manifests use the same physical paths. Historical archive member IDs remain unchanged. See the audit report for outstanding historical Python test parity.
