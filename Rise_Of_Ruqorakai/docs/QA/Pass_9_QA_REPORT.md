# Rise of Ruqorakai — Pass 9 QA: Original sheet restoration and Classical Belavadós

**Date:** 21 November 2026. **Baseline:** User-attached Pass 8 TAR.GZ. **Sources:** User-attached Classical Belavadós V9 ZIP and original authored rebalanced character sheet HTML.

## Source-fidelity results

| Area | Result | Evidence and limits |
|---|---|---|
| Author's original character sheet | PASS | The exact original uploaded HTML (SHA256 `ce665e00f513cbfca3c1a8eb7f8cde5f081a6f52e9c384347d1ee7624f1290b1`) is stored as a literal offline string in `script/js/original_sheet_source.js`. Its original section structure, styling, floating navigation, 8 Covenant axes and character tabs are not replaced by the Pass 8 simplified card. |
| Gameplay sheet synchronization | PASS — Chromium smoke | Creation and in-game sheet populate from gameplay state. Name editing in the original iframe is reflected in the parent game. Current resources, facets, class/path and alignment have direct state adapters. Other sheet fields not covered by the smoke remain possible edge cases. |
| Expanded mode | PASS — JS and layout | Expanded sheet and always-visible close button wired; Escape exits the expanded sheet. |
| Classical V9 map files | PASS | 162 original source V9 living-map scripts retained *byte-for-byte* with on-demand decompression. Elarvess is handled separately and retains its original map art, 1,312 building outlines, 2,016 NPCs and original local source JS. |
| V9 linked street exploration | PASS — Chromium smoke | Drakesylva loads 1,800 selectable buildings and 2,650 source simulation people. A source building reveals its address, interior-room records and named workers, and building-name search gives hits. |
| Classical style | PASS — visual check | Steampunk brass, teal, copper, iron and the user's supplied four transport illustrations render in the game. Previous global atlas and media preserved. |
| 163 settlement index | PASS | All source settlement IDs indexed; 162 new V9 street-map data files plus Elarvess. Existing province/settlement origin and world IDs unchanged. |
| Source file integrity | PASS | Optional `python docs/QA/Pass_9_Regression.py` verifies the embedded original's SHA256 and all 169 user-supplied Classical local assets against `docs/references/Classical_Source_Fidelity_Manifest.json`. |
| Older game regression | PASS | Pass 5, Pass 6, Pass 7 and Pass 8 Node regression suites all passed after integration. |
| JavaScript syntax and JSON | PASS | All loose JavaScript passed `node --check`; all 72 JSON reference files parsed. |
| Mobile responsive layout | PASS — Chromium smoke | 390-pixel viewport with full original 10-module sheet iframe: no outer page horizontal overflow and no reported JS page errors. The sheet itself retains its own original internal responsive breakpoints. |
| Elarvess large-file browser load | NOT VERIFIED | Exact map and 21-MB population script structurally verified, but injection in the test browser stalled. Real local-browser loading should be checked on target devices. |
| Direct file:// and music playback | NOT VERIFIED | Local navigation is blocked by sandbox security (`ERR_BLOCKED_BY_ADMINISTRATOR`). The browser smoke test injected local scripts into an in-memory document; audio was not played. |
| Complete full-length RPG | NOT IMPLEMENTED | Many advanced spells, class powers, narrative branches and unique interior encounters remain future gameplay work. Detailed town simulation records are not each a bespoke quest or interactive scene. |

## Run tests

From the extracted `Rise of Ruqorakai/` directory, where Node/Python are installed for development only:

```text
node script/js/game/qa__Pass_5_Regression.cjs
node script/js/game/qa__Pass_6_Regression.cjs
node script/js/game/qa__Pass_7_Regression.cjs
node script/js/game/qa__Pass_8_Regression.cjs
python docs/QA/Pass_9_Regression.py
```

**Gameplay itself needs no Python or Node**. Launch `index.html` offline. `DecompressionStream` is required to view the 162 gzip-encoded detailed V9 local-map scripts in a modern browser. The original sheet and the older game functions do not require decompression.

## Character-sheet scope

The game now shows the **full original authored sheet** rather than a replacement, embedded directly in the same game page. It can also export the exact standalone original HTML. It synchronizes with game state through the original sheet's existing `RuqorakaiCharacterSheet.applyGameplayUpdate` API. Original sheet controls are source-authored; they can edit explicitly permitted character-history values, but these edits do not magically award quest XP, faction reputation, or qualified Covenant evidence. During character creation, the sheet is a live preview and the main creation controls are authoritative. The embedded source can still show its original independent local-storage controls, but the campaign remains owned by the game save.

## Historical provenance

The 163 settlements, the source V9 street plans, and attached transport imagery are **user-supplied Classical gameplay content**, not a claim that all named simulation residents and generated schedules are immutable book canon. Elarvess retains its special source provenance. No traversal of a surviving Belavadós after 276 CE is added. No new commercial fonts, external images or unverified third-party assets were obtained.
