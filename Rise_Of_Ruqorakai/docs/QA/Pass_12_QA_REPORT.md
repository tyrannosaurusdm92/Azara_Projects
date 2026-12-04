# Rise of Ruqorakai — Pass 12 QA and implementation record

**Scope:** documentation-led class trial and practical alchemy vertical slice, built additively atop the supplied Pass 11 TAR.GZ and the November 20 integrated documentation. Existing HTML entry (`index.html`), offline game data, 28 provinces, rebalanced 163 settlements, Classical street maps, original character sheet, optional quiz, visual style, and v2 save schema remain.

## Source inventory and authority

Read, compared and reused:

- `00_Project_Overview/Source_Hierarchy.md`, `Master_Game_Specification.md`, `Game_Vision.md` — hierarchy and provenance.
- `03_Character_Creation/Class_Trials_and_Retirement.md`, `Deity_Class_Profiles.md`, `Health_and_Survival.md`; `13_JSON_Databases/class_trials.json`, `class_paths.json`, `deity_classes.json`, `class_abilities.json`, `class_rules.json`, `class_features.json` — rules and 14 × 5 class/path facts.
- `08_Items_and_Inventory/Alchemy_and_Potions.md`, `Supplemental_Consumables_and_Gear.md`, `Inventory_and_Trade.md`, `Enchantments_and_Relics.md`; 26 mixture records and 10 invented reagents — practical crafting and contextual effects.
- `06_Combat_System/Damage_and_Mitigation.md`, `05_Magic_System/Spellcasting_Rules.md`, `12_Technical_Implementation/Save_System.md` — no invented spell schools, combat or historical escape routes; preserve atomic consequences.
- `Rise_of_Ruqorakai_Classical_Belavados_2026-11-21_0115_EST.zip` — retained street maps, NPC/settlement illustration indexes, and pre-276 world context from earlier Pass 9/10/11 integrations. **This pass did not replace any Classical atlas or settlement source.**
- Supplied standalone `Rise_of_Ruqorakai_Character_Sheet_Rebalanced_Settlements(4).html` — checked against the existing full-frame sheet source; kept player-facing layout and Covenant values intact.

The 14 domain trial names and dilemmas are original referenced source strings; new mentor observations carry `NEW_GAME_DESIGN_NOT_HISTORICAL`. No copyrighted code or additional external libraries were introduced in this pass.

## Added/changed executable files

- `script/js/game/trial_journeys.js` — source-driven staged solo trials, evidence, seeded attempt and remediation.
- `script/js/game/scenes.js` — authentic Mixtures skill, 26-recipe listing, 20 bounded target types, discovery/training, fictional ingredient consumption, effects and stacking restrictions.
- `script/js/game/inventory.js` — material stack limits and unique instance IDs preserved (weapons/armor never stack).
- `script/js/app/app.js` — active trial connection, contextual one-use heat/wet protections, progress and history.
- `script/js/app/validation.js` — optional additive v2-save field checks; rejects forged trial IDs, histories, reagent familiarity and condition IDs.
- `index.html` — load new module, still the only gameplay HTML entry point.
- `json/app/game_config.json` and `json/app/game_manifest.json` — truthful Pass 12 counts and module metadata.

## Automated acceptance

| Test | Result | Detail |
|---|---|---|
| 14 documented trials, 70 authored role paths | **PASS** | Source IDs and five role links per trial verified |
| Observe → Sample → Decide → Remediation → Accept | **PASS** | Browser UI, shared current, one rank, no automatic school rank, faith or Covenant event |
| Deferral and resumption | **PASS** | Browser shows incomplete data survives and resumes at same settlement |
| NPC memory limited to witnessed assessment | **PASS** | Local, source-labeled memory; no global faction reputation from private choices |
| 26 recipes / 10 reagents | **PASS** | Original record counts, all ingredient IDs validated |
| Functional alchemy preparation | **PASS** | Buy reagents; recipe gate; Reason + Mixtures; once/day; consume; restore real Vitality; save validates |
| Wet hazard ward | **PASS** | Consumption creates a bounded guard; attempted stream respects stored preparation and does not reroll |
| New optional state validation | **PASS** | Valid extended and older v2 saves accepted; invalid references rejected in static validation |
| Existing Pass 5–8 Node regression suites | **PASS** | Preserved story, aligned character creation and 8-chapter ending, operations, branch archive, independent magic practica |
| Pass 10–11 browser flows | **PASS** | Full sheet creation/optional quiz, ancestry source menu and mobile layout |
| Mobile 390px UI | **PASS** | No horizontal page overflow, no page errors in tested flows |
| Direct `file://` opening and local audio output | **NOT VERIFIED** | Sandbox Chromium file navigation restricted; in-memory offline HTML/CSS/JS smoke only |
| All 350 class perk abilities have functional effects | **NOT IMPLEMENTED** | Catalogued entries still exceed working action implementations |
| All 66 spells have functional targets | **NOT IMPLEMENTED** | Only existing bounded field/combat spell subset is executable |
| All 26 potions usable in every imaginable situation | **NOT IMPLEMENTED** | 6 intentionally reference-only; many others need an authored target |
| Full 200+ hour game and canonical mentor distribution | **NOT IMPLEMENTED** | No measured completionist playtime; mentor availability is provisional game fiction |
| Completely offline photographic character-sheet wallpaper | **NOT VERIFIED** | Existing Pass 11 wallpaper references the supplied public GitHub image remotely; fallback styling remains |

## Save compatibility and gameplay boundaries

Retains `schemaVersion:"2.0"`, all existing stable IDs, 276 CE destruction cutoff, eight facets, eleven independent schools, the exact 81 alignments and the original quiz/manual-slider split. New optional fields (`trialPending`, `trialHistory`, `craftKnowledge`, `craftAttempts`, `usedMixtures`, `activityScenes`, `conditions`) are created on first use. No migrations of older saves are required. The engine keeps one atomic transaction and one current draw per committed investigation or crafting attempt; defeated or deferred stages cannot be replayed for fresh results. Condition treatment and hazard oil targets cannot be exploited when the source of the condition is absent.

## Highest-priority remaining work

1. Build documented **spell targeting, school pressure interactions, hybrid techniques, rituals and conditions** for the remainder of the 66-record spell catalogue.
2. Implement **equipment slots, durability wear and repair, selling/storage**, since documented gear is richer than the current single-body defense.
3. Expand domain-specific class **demonstrations and perk effects** beyond Rank-1 trials, with actually verified mentor availability from the Classical population index.
4. Build many more **branching authored quests and living-world NPC schedules**, tracking private/public knowledge separately and preserving the fixed catastrophe.
5. Verify end-to-end local-file asset resolution and offline photographic wallpaper on an actual player device.
