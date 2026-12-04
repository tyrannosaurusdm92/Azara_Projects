# Pass 37 follow-up migration audit

Audited main at 5ef6dffc7d160f92e7a31537cf94b01d6ba849f3. The original uploaded ZIP contains 3,354 files and its independently reconstructed Git tree SHA is 907aac7d6747c6a6a850616c083bc1dee50cfbe3. The pre-change GitHub project contains 3,335 files.

## Corrections
- Moved the PWA manifest to assets/app/manifest.webmanifest; updated both launchers, the service worker cache, icon paths and manifest-relative start URL, ID and scope. The resolved application scope and install identity remain the game root.
- Moved appearance_catalog.js and appearance_sheet.js from script/js/app to script/js/avatar; updated the main launcher and compatibility aliases.
- Added PWA and avatar placement assertions to the existing architecture path validator.
- Retained only the root index redirect, .nojekyll and root-scope service worker bootstrap as explicit GitHub Pages deployment exceptions. The service worker implementation stays under script/js/app. A nested service worker cannot control the project root on GitHub Pages without a Service-Worker-Allowed response header.
 
## Verification and limits
Before the changes, checked the complete live tree: 5,595 flat aliases, 76 resource aliases, 51 packed resources and 189 embedded SVG entries resolve; standalone resource manifest and generated JS map agree. Two virtual resources are registered. There are 189 settlement pages plus dice and credits in assets/game. No assets/code or .py files, nested category asset directories or non-md/txt documentation were found. Original SVG, MP3, gzip and CSV counts and aggregate Git blob sums match. WebP aggregate sum matches exactly after substitution of the restored Kelpies image for the original empty file. These aggregate comparisons are not individual-file proof. The original ZIP tree object was not accessible via the GitHub API, so full per-file correspondence is not certified. Existing Python-to-WASM port is partial historical QA parity, not a full conversion of all old Python test scripts. No full browser gameplay, live cloud save, or PWA install test has been run in this follow-up.

Run node script/js/game/qa__architecture_paths.cjs and node script/js/game/qa__architecture_wasm.cjs from a checkout. The launcher and cache changes should also be verified in a real browser.
