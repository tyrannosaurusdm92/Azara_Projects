# Pass 37 architecture release check

The root entry document is the actual game. Root deployment exceptions are index.html, manifest.webmanifest, ruqorakai-sw.js (scope bootstrap) and .nojekyll. No nested index.html or assets/code directory is allowed.

## Verification against the original uploaded ZIP

At commit 6a2369618f9dec5ead3a95020c867e38783edfa6, the complete recursive Git tree contained 3,335 files. The original and repository binary groups were compared with file counts and two independent aggregates (XOR and modular sum) of Git blob SHA-1 hashes. All 317 SVGs, 15 MP3s, 51 gzip payloads and six CSVs matched the original groups. The original 29 WASM modules were retained and one QA module added. All original PNGs and JPEGs were accounted for with one additional PNG logo and one additional JPEG wallpaper copy. All 1,758 WebPs were accounted for, with the original empty Kelpies sheet replaced by its existing valid embedded WebP. This is a group-level integrity comparison, not a full per-file identity proof for the entire repository. Source and HTML files have changed during migration.

The current GitHub tree had 5,597 compatibility mappings and 76 resource aliases with no unresolved terminal targets, identical resource manifest/JS maps, and 189 distinct atlas settlement destinations across 28 provinces. Five active atlas/settlement manifests were checked; historical audits may contain retired province paths and should not be treated as live registries.

## Run release checks

From the game directory, with Node 22 or another modern Node release:

- node script/js/game/qa__architecture_paths.cjs
- node script/js/game/qa__architecture_wasm.cjs
- node script/js/game/qa__release_integrity.cjs

The new release validator checks current HTML/CSS references, the root PWA manifest, canonical settlement destinations, compressed resource hashes, WebAssembly validity and every compressed artwork ZIP member via the WASM CRC32 routine. It was exercised on the migrated local package; the complete repository has not been checked out or executed in this environment.

No Python runtime is needed. Historical Python QA is not fully ported; see PYTHON_WASM_PORT_STATUS.md. Live gameplay, PWA installation, and email-code cloud authentication remain separate acceptance tests. Do not overwrite current game data to make obsolete historical test counts pass.
