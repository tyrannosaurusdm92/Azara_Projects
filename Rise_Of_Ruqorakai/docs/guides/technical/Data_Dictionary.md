# JSON relations and validation boundaries

Every JSON uses UTF-8 and a declared schema version. Catalogue records use stable lowercase slug IDs; names can change only with deliberate migration. Canonical alignment is the exact supplied object, not wrapped or renamed. Other databases use `records` or domain-specific `schools`, `tables` and `entries` arrays, with self-contained descriptions and explicit provenance fields. Required cross-file relationships:

| Database | References | Validation |
| --- | --- | --- |
| alignment_quiz.json | alignment_scoring.json; alignment_81_types.json | choice ID → axis units → exact score → band → four-digit key → catalog.key |
| spells.json | magic_schools.json; conditions.json | schoolId exists; conditionId exists or is null; rank/cost within caps |
| magic_interactions.json | magic_schools.json | 11×11 attacker/defender IDs; sourced directional list agrees |
| weapons.json | techniques.json; enchantments.json | technique slug may identify a catalogue-specific technique or documented generic pattern |
| armor.json | items.json; enchantments.json | body slot and shield cap; item instances keep durability |
| potions.json | ingredients.json | ingredient IDs exist; explicit effect, application and duration |
| creatures.json | combat_encounters.json | creature IDs exist; pressure and retreat thresholds valid |
| quests.json | factions.json; world_reference_index.json | faction IDs exist; proposed scene location names never pretend to be attested sites |
| npcs.json | factions.json; skills.json | faction and expertise IDs exist; knowledge initially separate from rumor |
| loot_tables.json | items.json; ingredients.json | weighted type categories map to available item groups; unique facts authored outside tables |
| fixtures_81_paths.json | alignment_quiz.json; alignment_81_types.json | all 81 exact paths score to expected ID, key, name |

`sourceStatus` distinguishes CANON, ATTESTED_INDEX, RECONSTRUCTION, HISTORICAL_LIMIT, NEW_GAME_DESIGN, NEW_FICTION_NOT_CANON and PROPOSED_SCENARIO_*; original historical JSON retains its own format. A JSON schema validates shape and range; Python cross-file checks validate references and algorithms; a future content authoring tool should run both on every change. Attribute and condition formulas written as strings are documented expressions, **not executable code from an untrusted content file**. The implementation uses reviewed functions for them.

**New foreign keys:** `deity_classes[].deityId`→`world_reference_index.deities[].id`; each class has five `classPathIds`→`class_paths[].id`; all 350 `class_abilities[].pathId`→class path; all 14 `class_trials[].classId`→class. Every listed `domainSchoolAffinities[]`→an eleven-school ID. `class_features` are optional era-flagged mechanics. `card_content_transfer_ledger.json` contains newly proposed per-record provenance, not imported card rule authority. Every save includes classState and Focus; see migration document.
