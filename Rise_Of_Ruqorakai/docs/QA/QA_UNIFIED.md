# QA report — The Living Chronicle

## Automated and manual checks run in the development environment

| Check | Result | Qualification |
|---|---|---|
| Archive input inventory | PASS | Inspected all five legacy project folders, the prior Rise rewrite, and current rule documentation |
| JavaScript parse | PASS | `node --check` for `app.js`, `unified.js` and supporting JS |
| Character creator | PASS | Chromium: created an original character with valid facets and skills |
| Living World rendering | PASS | Browser: page, local Canvas, activity tabs and HUD rendered |
| Route planning | PASS | Browser: routed safely from the square to freshwater spring and updated Breath and location |
| Foraging and event provenance | PASS | Browser: a deterministic current check committed a result and event |
| Copper trade | PASS | Browser: bought one ration for 4 copper and updated carried mass and inventory |
| Civic contribution | PASS | Browser: attempted pantry project, consumed cost and recorded result |
| Witness dialogue | PASS | Browser: recorded one account, tested corroboration and displayed the resulting response |
| 28-province board | PASS | Browser: 28 province cells, source-assigned settlement records and capital designation displayed |
| Export full save | PASS | Browser: export action generated save, including the existing journal and added state |
| Runtime JS errors in tested path | PASS | No page JavaScript exceptions in the integration smoke path |

**Browser harness note:** Automated Chromium navigation to local `file://` and `localhost` URLs was blocked by the test environment's administrator policy; instead the test loaded the exact HTML/CSS/JS source with Playwright's `set_content` / `add_script_tag`. Because such an injected `about:blank` document blocks `localStorage`, this harness **cannot** certify direct-open file navigation or browser autosave there. Previous Rise rewrite retained its original storage/export/import implementation. A user should back up to JSON exports. External CSS/image loading is also not fully exercised in this harness; Canvas supports fallback drawing.

The archive was audited to contain exactly one `.html`, no `.py`, no batch/shell/PowerShell scripts, no `.app`/`.exe`, no second page, and only requested top-level folders. A ZIP integrity test and JSON parsing test are included in the release process.

## Additional regression pass

A second Playwright pass completed after the unified systems were connected. It checked D-pad-equivalent keyboard movement, route/interact at a landmark, buying and selling inventory, recorded testimony, one-shot corroboration, a civic contribution, the province index, cross-province travel from the authoritative atlas, location-map reset in the destination, full JSON download, browser Continue, JSON import, and mobile screen navigation. No page JavaScript exceptions were observed in those paths. The tested mobile viewport was **390px** wide with no document-level horizontal overflow. The headless harness used an in-memory localStorage stand-in because its `about:blank` context cannot access real browser storage; export/import itself was exercised with downloaded JSON bytes.

The character and rules catalogues were also audited: 28 indexed provinces, 163 rebalanced settlement records, exactly one designated capital per province, 14 linked classes, 70 paths, 11 magic schools, 81 alignment profiles. This test cannot establish that all authored class techniques, creatures or per-settlement scenes are individually implemented.
