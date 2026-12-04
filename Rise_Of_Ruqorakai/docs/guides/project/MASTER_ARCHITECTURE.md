# Master architecture migration

The application uses the categorized file tree. Root index.html and ruqorakai-sw.js are minimal GitHub Pages/PWA scope bootstraps; the manifest and .nojekyll remain at the root. Runtime JS, CSS, JSON, and WASM are categorized. Immutable ZIP/gzip payloads retain logical archive IDs; flat-paths resolves legacy identifiers to canonical physical locations. Original DOCX body text was extracted; original rich formatting and binary files remain available in Git history. Retired Python build/QA scripts were not gameplay dependencies; WebAssembly runtime modules are retained unchanged. Historical reports and hashes are not a certification of this migration. No full browser gameplay or cloud authentication is implied by static validation.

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
