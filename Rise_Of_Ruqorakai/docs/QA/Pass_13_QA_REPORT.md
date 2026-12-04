# Pass 13 QA report — Ancestry, school-practice preference, and measured playtime

**Date:** 21 November 2026  
**Baseline:** User-supplied *Rise of Ruqorakai* Pass 12 TAR.GZ; preserves Classical Belavadós maps, assets, story, save model, original full character sheet, optional alignment quiz, and existing systems.  
**New authority:** User-supplied `Rise_of_Ruqorakai_Docs_Ancestry_Playtime_2026-11-21.zip`, especially `docs/guides/character/Racial_Starting_Profiles.md`, `Mixed_Heritage_Rules.md`, `docs/guides/magic/Magic_School_Affinity_by_Ancestry.md`, `docs/guides/technical/Character_Creation_Data_Contract.md` and `docs/guides/progression/Projected_Game_Length_and_Content_Budget.md`. Other attached sources were retained for compatibility and canon; the numeric racial starting profile bonuses are **proposed game mechanics, NOT established biological canon**.

## Implemented and playable

1. Loaded the exact new approved `racial_starting_profiles.json` (16 founded species + six documented mixed communities, 40 selected physical expressions) and projected-playtime JSON. Shipped the matching in-game JS data mirror, without network dependency.
2. During character creation, the actual full character sheet populates two ancestry-locked facet points and two locked Rank-1 universal skills. The creator allocates ten further facet points, two freely selected Rank-1 skills and one distinct Rank-2 skill; total remains 20 facets (creation cap 4), four Rank-1 and one Rank-2 skills. Changed species and mixed heritage rebalance rather than stack bonuses. Full-sheet status shows provenance, allocations and source-backed training preferences.
3. Restricts documented mixed families to valid parents; Kalusogal specifically requires explicit Tideborn Kaluseban ancestry confirmation. Appearance forms select documented school affinity replacements without extra ancestry bonuses.
4. New characters begin all eleven magic-school ranks at zero, whether or not their class or ancestry names a school. The primary schooling preference grants +1 **effort** only on a qualifying, committed, witnessed practice attempt; no bonus to combat, direct casting, automatic spell access, or school ranks. Secondary school is descriptive only.
5. New saves include stable ancestry ID, parent IDs, selected documented form, creation-time facets/skills, and affinity source. Validation rejects tampering; pre-Pass-13 saves without these fields remain accepted and do **not** receive retroactive grants.
6. Added local-only engaged-playtime telemetry, excluding hidden/idle time, plus committed gameplay counters. The Chronicle distinguishes measured current-session/campaign duration from projected 15–40 / 50–120 / 200–275 / 275–400+ hour content targets, which are **not achieved or verified lengths**. No network reporting.
7. Reused and incorporated new source documentation across `docs/`; original story continuity, official 81 named Covenant profiles, 14 deity classes, 70 paths, all eleven schools, 28 provinces and 163 settlements retained.

## Verification performed

| Test | Status | Evidence |
| --- | --- | --- |
| Node Pass 13 deterministic source and creation contract test | **PASS** | `node script/js/game/qa__Pass_13_Regression.cjs`: all 22 ancestry entries and all 40 forms; balanced grants; subtype overrides; valid parentage; Tideborn guard; legacy save compatibility |
| Chromium Pass 13 interactive browser regression | **PASS** | `python docs/QA/Pass_13_Browser_Regression.py`: original full sheet, actual changes and selectors, class/origin selection, creation, new save validation, tamper rejection, school practice +1 vs non-preferred +0, local telemetry, zero browser errors |
| 390px mobile Chromium flow | **PASS** | Creation sheet and ancestry grant; zero horizontal document overflow |
| Existing Node Pass 5, 6, 7, 8, 12 test suites | **PASS** | Existing test scripts unchanged |
| JSON parse checks | **PASS** | 119 package JSON files including all docs and 49 game runtime JSON files |
| Game `script/js/` syntax checks | **PASS** | 44 game JS files checked with Node |
| Source parity (key JSON databases) | **PASS** | Exact source bytes for alignment, class, paths, trials, schools, spells, conditions, ancestry and playtime targets |
| Historical Pass 10/11 **browser** fixtures | **SUPERSEDED** | These scripts assume five freely chosen starting skills; the new documented rules lock two Rank-1 grants, so the old fixture assumptions are obsolete. The new Pass 13 browser test covers the changed creation contract. This does not assert the old browser suites pass. |
| Direct disk `file://` launch | **NOT VERIFIED** | Browser smoke test used the existing in-memory HTML/CSS/JS harness because the sandbox prevents native local-page access. No online runtime dependency added. |
| Physical audio output | **NOT VERIFIED** | Existing bundled audio unchanged |
| Remote character-sheet wallpaper during offline use | **KNOWN LIMITATION** | Previous pass referenced remote GitHub wallpaper; CSS fallback remains, and true offline wallpaper bundling was not accomplished in this pass |
| Full playtime targets | **NOT IMPLEMENTED / NOT MEASURED** | Author projections require substantial further authored playable content and user playtests |

## Known gaps and next development priorities

* Source catalogues include more spells, class abilities and conditions than have functional gameplay effects. Highest-value next vertical slice: spells with costs/targets, conditions, resistance/countermeasures, and precise combat logs using the existing `Effort/Current` rules.
* Finish equipment wear, equipment slot restrictions, encounter aftermath, craft repairs, and linked NPC behavior while preserving save idempotence and accessible, untimed play.
* Improve native offline wallpaper installation and test true `file://` and audio on a normal local browser.
* Build substantially more authored story, faction branches, local activities, and replay-unique content. Treat projected game lengths as production goals; do not pad with grind.
* Expand measured private playtests before publishing measured duration claims; preserve 276 CE destruction, no post-destruction physical Belavadós travel, and Hris'maa's deliberately unresolved identity.

## How to run

Extract the supplied TAR.GZ with the root folder intact. Open `Rise of Ruqorakai/index.html` in a recent browser. Choose **Create** to use the full integrated sheet. Select a species (and valid heritage, if applicable), confirm the two locked ancestry skills and facets, distribute the remainder, optionally take the Covenant quiz or use sliders, and begin the game. The Paths area contains school practice, and Chronicle contains observed playtime.
