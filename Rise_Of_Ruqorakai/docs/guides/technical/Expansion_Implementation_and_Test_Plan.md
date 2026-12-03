# Production integration, schema crosswalk and deterministic regression checklist

**Edition:** 2026-11-21. All material in this revision is a development document and source/JSON pack. It is not an executable game and does not claim that 400 gameplay hours, NPC event reactors or a transport physics engine are presently implemented.

## Canon source precedence

1. Author statements and the current uploaded revised Thundercoil math compendium: Totoafi is actual universal engine/Thundercoil fuel; natural psionic element, no deity blood; Dothwebia is a separate coupling element; exact six coin names and value ladder, and projected playtimes.
2. Original source archive for historical timeline, world/race/creature identity, 14 deity classes, 70 paths, 11 schools, combat, eight facets, 16 ordinary skills, 21-hour calendar, consent, official locations and naming.
3. Newly authored data labeled `PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON`: technique names, equipment numerical values, engine example coefficients, NPC simulation and quest seeds. These are candidates for balancing and author review, not unmarked established lore.
4. Skyrim and Fable II texts are **analytical comparisons only**. Their proprietary mechanics or lore are not canonical for Aza’ra; false pre-release claims should not be treated as demonstrated games features.

## Game-facing JSON changes

- `psionic_abilities.json`: 43 original + 36 new = 79; each includes usable area/resistance, learn tier and state/counter information.
- `spells.json`: 101 original + 22 new = 123. The preexisting 35 Mantles keep canonical creature IDs and bounded capabilities.
- `shapeshift_forms.json`: 35 mappings to `creature_registry.json` (372) plus exploration/combat contract.
- `racial_abilities.json`: 44 original + 22 heritage signatures + 40 practiced subtype acts = 106, plus existing 40 baseline subtypeExpressions.
- `racial_starting_profiles.json`: 22 race/mixed-heritage profiles; 40 subtypes gain `practicedAbilityId`. Character creation should show only traits for the selected exact canonical lineage.
- `weapons.json`: 48 original + 9 Thundercoil = 57; weapon `powered` field stores Totoafi CU and independent Dothwebia service identity.
- `techniques.json`: 20 old + 20 new = 40; use the same simultaneous exchange and one coherent tactic.
- `potions.json`: 26 original + 12 new = 38; use ten preexisting fictional ingredients only.
- `resources.json`: 252 preserved + one author-approved Totoafi resource = 253; Dothwebia original remains intact.
- NEW `currency.json`, `totoafi_power_system.json`, `transport_power_and_routes.json`, `alchemy_mastery.json`, `npc_memory_and_society.json`, `housing_and_households.json`, `archery_ammunition.json`, `skill_mastery_paths.json`, `campaign_content_depth_blueprints.json`.
- `relationships_and_families.json` now references memory and households but preserves noncoercive consent and canonical genetic safeguards.

## Reducer/state implementation rules

**Current deck:** carry deck seed, full deck order, cursor and last event as one atomic save. Every simultaneous NPC/PC intended tactic uses the same published 12-token mechanic; a valid single AoE technique uses one drawn current but independent defenses. On reload do not reroll. Failure cannot be rerolled unchanged, and one action cannot trigger twice via page reload.

**Costs:** Aether for spells, Focus for psionics, Breath for physical effort and risks, Totoafi for every powered engine and charged Thundercoil. The Dothwebia chamber enables coupling but stores no independent source energy. Both source and service constraints must pass before commit. Debit CU and ammunition exactly once per event, even on miss. After applying costs, update heat, durability, conditions and world time once.

**Money:** store wallet in `minorUnits` as decimal string with unbounded Mahovia via bigint arithmetic; use purchase event IDs to prevent replayed debits. Legacy `valueCopper` is deprecated transitional numeric data, never a player-facing display unit. Children, property titles, household budgets and wages are distinct objects; declining a social request has no hidden monetary penalty.

**NPC memory:** event visibility and witnesses computed from actual environment and sources. Claim truth-status must remain distinct from memory; rumors need traceable spread. Use separate consent for romance, poly arrangement, family planning, parenthood, housing, finance and disclosure. Never default missing consent to accepted.

**Vehicles:** fuel and converter status persist across loads, and route math accounts for gravitational lift, drag, currents, stage efficiencies once, actual schedule/boarding access and reserve fractions separately. No source-invalid named route or teleportation is created.

## Save migration

Legacy saves: fill new skill paths with zero unlocked, new ancestry active IDs only according to selected valid race, unowned housing as none, NPC opinions neutral without auto-romance, child state as empty, Totoafi fuel only if a real powered instance already exists, and six-coin wallet from explicitly mapped legacy numeric value. Never assign a free precharged gun, a ready Thundercoil engine, a child, or a partner from an absent key. Save an explicit migration version and preserve original old values in a provenance note.

## Required test suites

1. **Links:** all 22 profiles' innate ability IDs exist; all 40 subtypes reference both correct passive expression and practiced ability, whose race/subtype match exactly.
2. **Psionics:** all 79 valid Focus costs/ranks, normalized geometry, one-current AoE, independent unwilling resistance and no forced thought/relationship consent.
3. **Creature shape:** all 35 canonical creatures still exist and all 35 associated spells remain school `nature` with current-era gate and bounded player signature.
4. **Gear:** all nine Thundercoils use Totoafi plus separated Dothwebia; zero Totoafi = no charged output; 10 CU gun cannot fire an eleventh 1-CU shot; misses still consume.
5. **Time and fuel:** road/skyship examples reproduce stated rounded values; zero water-relative ground speed is handled; negative lift reserve warns; efficiencies are not applied twice.
6. **Currency:** 9→9 Tzorbania, 10→1 Eucolonia, 100000→1 Mahovia, 123456→six digits, arbitrarily large Mahovia retained exactly, all lower denominations capped at 9.
7. **Economy/social:** transaction replay has no double pay; consent remains unset or withdrawn on load; no child combat involvement; rumor doesn't become universal knowledge; family history persists through relationship changes.
8. **Content budget:** all hour figures are labeled projections, blueprint scenes not presented as playable, all 24 candidate quests have distinct approaches and nonsoftlock recovery.

See `QA/validate_2026_11_21_full.py` for executable structural checks. A separate playable engine and UI still need to implement and empirically verify the behavior described here.
