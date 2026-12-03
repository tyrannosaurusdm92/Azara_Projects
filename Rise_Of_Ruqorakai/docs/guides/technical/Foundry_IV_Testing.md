# Verification for this build

Actual Chromium testing through Playwright, with the self-contained HTML loaded as document content. Direct file:// navigation was blocked by the execution environment's Chromium administrator policy; the single-file output contains no external resource references and is designed for direct file opening, but that exact navigation mode could not be verified here.

- 499 planned combinations (41 × 12 standard interiors + 7 Valley dedicated stations), default seed: generated geometry; each reported all declared rooms reachable from the entrance, a starting cell, and at least one register for non-owned use. This is not exhaustive testing of every coordinate, every possible seed, or every NPC path.
- 59 actual vector render checks: all 48 scene types in Valley plus 11 additional administrative-office biomes. No rendering errors or embedded SVG image nodes; register element count matched model.
- Tested deterministic fixture layout across two biomes with a fixed family and seed.
- Owned residence model omitted the register.
- Imported a sample JSON record and verified the register showed the supplied service. Sample is not canon and not distributed as game data.
- Standalone HTML export was downloaded and loaded into Chromium; SVG reconstructed without browser errors.
- Browser-side ZIP export downloaded, opened, and passed ZIP integrity check.
- Visual inspection of representative Valley administrative office and skyship station. Vector appearance remains stylized and less detailed than the painterly source references.
- No live game integration, actual settlement registry reconciliation, dynamic access permission testing, or vehicle travel transaction testing was possible because these sources/systems were not provided.

See validation.json for machine-readable results. All assertions reflect the specific tested configuration; new seeds or code changes require revalidation.
