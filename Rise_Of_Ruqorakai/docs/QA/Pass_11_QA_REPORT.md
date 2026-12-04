# Rise of Ruqorakai — Pass 11 QA and implementation record

**Date:** 2026-11-21  · **Baseline:** user-provided playable Pass 10 ZIP · **Scope:** character creation ancestry, appearance, career restrictions and visual identity.

## Authoritative sources checked

- `Aza_ra_Approved_Races_And_Mixed_Heritages_2026_10_11.zip`: `species_physical_registry.json`, race character creator reference, descriptions and ancestry relationships.
- `Aza_ra_All_Peoples_Approved_Appearances.docx`: author-approved physical descriptions and ancestry distinctions, independently inspected.
- `Rise_of_Ruqorakai_Class_Integrated_Documentation_2026-11-20(7).zip`: independent character facet rules; no arbitrary ancestry-assigned morality or school ranks.
- `Rise_of_Ruqorakai_Game_Creation_Instructions_Revised.txt`: historical 213 CE start, one campaign, original sheet, game-state synchronization, provenance.
- `Rise_of_Ruqorakai_Character_Sheet_Rebalanced_Settlements(4).html`: historical sheet reference. The complete, later authored brass/teal structured sheet from Pass 10 remains the actual in-game UI; no replacement sheet was generated.
- `Rise_of_Ruqorakai_Classical_Belavados_2026-11-21_0115_EST.zip`: preserved without editing its established maps, populations, illustrations or stable IDs.
- User's GitHub repository `tyrannosaurusdm92/Azara_Projects`, path `Rise_Of_Ruqorakai/assets/images/app/` for the exact game logo and wallpaper names. GitHub blob SHA of existing bundled logo matches the GitHub source (`7a6228a906cc9a35f3729b25f20128b6350c59ab`).

## What changed

1. `script/js/app/appearance_catalog.js`, `json/avatar/approved_appearance_catalog.json`: 16 selectable founding species and six documented mixed ancestries with approved base descriptions, existing forms/bloodlines, parentage relationships, and source-derived appearance details. Mixed identities remain **heritages, not new species**. Do not promote unresolved race-approval statuses to new canon.
2. `script/js/app/appearance_sheet.js`: attaches appearance form, feature and additional-detail dropdowns to the full author-designed character sheet. Changes update its existing large description field and its retained game snapshot. The script filters available mixed heritage to those that include the selected founding species in the official parental ancestry list. Changing the founding species clears incompatible mixed heritage and outdated appearance text.
3. Race selection, when starting from an unallocated blank sheet, fills a rules-valid **20-point balanced eight-facet allocation** (3 on the first four facets and 2 on the remaining four). This is an **accessibility/default allocation, not racial aptitude or a species bonus**, and the player may redistribute it within the documented 1–4 creation caps. The neutral starting background `Independent investigator` and independent `Traveling or caravan household` upbringing are initial editable suggestions only, not ancestry-based occupational rules or historical population claims. The sheet's backstory/appearance fields update from selections.
4. Character creation locks the campaign to **Rise of Ruqorakai** and the period to **Classical Era · 213 CE**. During play, the era field reflects the live in-world date but cannot be freely overwritten.
5. Earned personal titles are not selectable during creation; no write-in path remains for high-status jobs/titles or campaign and era. The roleplay honorific/form-of-address menus filter royal, noble, academic/medical ranks and restricted offices. Starting background is limited to the eight pre-existing ordinary backgrounds. Validation also rejects forged/injected invalid mixed ancestry, campaign, era, or title data.
6. Reuse the verified, already-bundled GitHub **game logo once, on the title screen**, sized modestly. The embedded sheet explicitly uses the requested GitHub **steampunk wallpaper URL**, not the previous local train illustration. The CSS checks for a locally placed wallpaper of the same exact filename first, then the original GitHub URL if that file is absent. The wallpaper was not bundled as a local binary because the runtime could read its GitHub metadata/base64 but could not safely materialize that GitHub asset into the offline source folder. **Its photographic wallpaper will need connectivity**, while all essential game screens retain their bundled visuals and CSS background fallbacks. The artwork's independent redistribution rights were not verified.
7. Existing quest, world, faction, class, combat, save, quiz, timeline, and sheet systems were preserved; no new gameplay class or moral mechanism was invented.

## Automated checks

| Check | Result | Evidence |
|---|---|---|
| Locked campaign and 213 CE creation era; titles cannot be typed | PASS | `Pass_11_Browser_Regression.py` |
| Species selection reveals source-backed forms/features and auto-fills big appearance box | PASS | Chromium new-character workflow |
| Automatic background and balanced eight-facet defaults | PASS | Legal 20-point creation allocation and original sheet values |
| Mixed lineages filtered by canonical parentage | PASS | Tamhiogal/Kaluseban -> Kalusogal; Aza’raan/Kaluseban -> Kalus’aan; invalid Dril'thar pairing rejected |
| Changing race removes old mixed lineage and appearance description | PASS | Chromium tab change regression |
| Unauthorized title or ancestry injection blocked at forge | PASS | Explicit validation unit smoke in browser |
| Complete character created and save updated with appearance choices | PASS | Author's full sheet, deity class/path, origin, five skills; game state validation succeeds |
| In-game authored sheet shows saved form/traits, campaign/title restrictions | PASS | In-game Chromium full sheet |
| Mobile 390 px layout, no outer horizontal overflow | PASS | Chromium smoke |
| Old Pass 5–10 suites | PASS | Run as listed below |
| All JSON parse, JS syntax, source manifest | PASS | Batch validation at packaging |
| Exact GitHub logo binary integrity | PASS | Git blob SHA comparison |
| User-requested wallpaper local offline file | NOT IMPLEMENTED | GitHub linked stylesheet replacement works online; no image file included |
| Direct file:// navigation in Chromium sandbox | NOT VERIFIED | Sandbox blocks local-file navigation by policy |
| Audible music, long-form RPG projected time | NOT VERIFIED / INCOMPLETE | Outside scope of this targeted pass |

## Run tests

From `Rise of Ruqorakai/`, with Node and Python+Playwright installed **for development only**:

```
node script/js/game/qa__Pass_5_Regression.cjs
node script/js/game/qa__Pass_6_Regression.cjs
node script/js/game/qa__Pass_7_Regression.cjs
node script/js/game/qa__Pass_8_Regression.cjs
python docs/QA/Pass_9_Regression.py
python docs/QA/Pass_10_Browser_Regression.py
python docs/QA/Pass_11_Browser_Regression.py
```

The user/player does not need Node, Python, any package manager, or a network account. Extract all files together and open `Rise of Ruqorakai/index.html` in a modern browser with JavaScript enabled. The engine and core assets are locally bundled; only the requested remote wallpaper requires connectivity to display its photograph.
