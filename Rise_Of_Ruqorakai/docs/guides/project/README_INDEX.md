MASTER ARCHITECTURE UPDATE — The following earlier documentation is retained for historical reference. Its former folder layout and Python commands are superseded by docs/guides/project/MASTER_ARCHITECTURE.md. Current regression tests use the categorized JS files; the shipped game has no Python runtime or scripts.

> **Documentation Pass 3:** begin at the package root `README.md` and `docs/guides/project/PASS3_SOURCE_PRIORITY.md`. The current seven-mode transit policy is `docs/guides/world/Pass3_Transit_Canon.md`. Existing module and historical references below are retained for integration/provenance.

# Documentation index — ancestry and duration pass

See `../README.md` for new highlights.

# Rise of Ruqorakai — UPDATED documentation and content package

**Deity-class integration, 20 November 2026.** This is a self-contained solo RPG **documentation and JSON content package**, not an executable game. Former classless assumptions have been replaced with **14 named deity-linked classes, 70 subclass paths and 350 rank milestone abilities**. The eight original facets, eight-axis Covenant, eleven school magic system and Classical-era continuity remain authoritative. The supplied card-game compendium served only as a filtered item, creature and spell concept source. New class/game rules, validation and history gates are documented.

Start with [00_Project_Overview/CHANGELOG_Class_Integration_2026-11-20.md](00_Project_Overview/CHANGELOG_Class_Integration_2026-11-20.md), [03_Character_Creation/Character_Creation_Rules.md](03_Character_Creation/Character_Creation_Rules.md), [03_Character_Creation/Deity_Class_Profiles.md](03_Character_Creation/Deity_Class_Profiles.md), [05_Magic_System/Deity_Classes_and_School_Affinity.md](05_Magic_System/Deity_Classes_and_School_Affinity.md), and [01_Research_and_References/Card_Compendium_Filtering_and_Provenance.md](01_Research_and_References/Card_Compendium_Filtering_and_Provenance.md). Validate with `python tests/validate_package.py` (stdlib only); see `QA_REPORT.md`. Original references in `Sources_Read_Only` are for provenance; their contrary MMORPG/card details must not be interpreted as Rise rules.

## Contents

### 00 Project Overview

- [00_Project_Overview/CHANGELOG_Class_Integration_2026-11-20.md](00_Project_Overview/CHANGELOG_Class_Integration_2026-11-20.md): 2,956 bytes
- [00_Project_Overview/Game_Vision.md](00_Project_Overview/Game_Vision.md): 3,211 bytes
- [00_Project_Overview/Master_Game_Specification.md](00_Project_Overview/Master_Game_Specification.md): 3,248 bytes
- [00_Project_Overview/Source_Hierarchy.md](00_Project_Overview/Source_Hierarchy.md): 5,711 bytes
- [00_Project_Overview/Terminology_Glossary.md](00_Project_Overview/Terminology_Glossary.md): 2,605 bytes
- [00_Project_Overview/canon_manifest.json](00_Project_Overview/canon_manifest.json): 2,871 bytes

### 01 Research and References

- [01_Research_and_References/Card_Compendium_Filtering_and_Provenance.md](01_Research_and_References/Card_Compendium_Filtering_and_Provenance.md): 2,908 bytes
- [01_Research_and_References/Fantasy_Archetype_Research.md](01_Research_and_References/Fantasy_Archetype_Research.md): 5,726 bytes
- [01_Research_and_References/Folklore_and_Supernatural_Beings.md](01_Research_and_References/Folklore_and_Supernatural_Beings.md): 6,746 bytes
- [01_Research_and_References/Global_Mythology_Research.md](01_Research_and_References/Global_Mythology_Research.md): 2,989 bytes
- [01_Research_and_References/Historical_Weapons_and_Armor.md](01_Research_and_References/Historical_Weapons_and_Armor.md): 1,734 bytes
- [01_Research_and_References/Research_Sources_and_Originality.md](01_Research_and_References/Research_Sources_and_Originality.md): 2,028 bytes
- [01_Research_and_References/card_content_transfer_ledger.json](01_Research_and_References/card_content_transfer_ledger.json): 23,368 bytes
- [01_Research_and_References/folklore_comparative_index.json](01_Research_and_References/folklore_comparative_index.json): 14,294 bytes
- [01_Research_and_References/research_sources.json](01_Research_and_References/research_sources.json): 8,180 bytes

### 02 World and Lore

- [02_World_and_Lore/Azara_World_Overview.md](02_World_and_Lore/Azara_World_Overview.md): 2,182 bytes
- [02_World_and_Lore/Belavados_Historical_Reference.md](02_World_and_Lore/Belavados_Historical_Reference.md): 2,880 bytes
- [02_World_and_Lore/Deities_and_Religious_Traditions.md](02_World_and_Lore/Deities_and_Religious_Traditions.md): 5,059 bytes
- [02_World_and_Lore/Geography_Travel_and_Ecology.md](02_World_and_Lore/Geography_Travel_and_Ecology.md): 1,743 bytes
- [02_World_and_Lore/Historical_Timeline.md](02_World_and_Lore/Historical_Timeline.md): 1,565 bytes
- [02_World_and_Lore/Peoples_and_Heritages.md](02_World_and_Lore/Peoples_and_Heritages.md): 3,841 bytes

### 03 Character Creation

- [03_Character_Creation/Attributes_and_Progression.md](03_Character_Creation/Attributes_and_Progression.md): 3,551 bytes
- [03_Character_Creation/Character_Creation_Rules.md](03_Character_Creation/Character_Creation_Rules.md): 4,408 bytes
- [03_Character_Creation/Class_Trials_and_Retirement.md](03_Character_Creation/Class_Trials_and_Retirement.md): 15,158 bytes
- [03_Character_Creation/Deity_Class_Profiles.md](03_Character_Creation/Deity_Class_Profiles.md): 90,650 bytes
- [03_Character_Creation/Health_and_Survival.md](03_Character_Creation/Health_and_Survival.md): 3,192 bytes

### 04 Alignment System

- [04_Alignment_System/Canonical_81_Reference.md](04_Alignment_System/Canonical_81_Reference.md): 920 bytes
- [04_Alignment_System/Eight_Axis_Covenant_Rules.md](04_Alignment_System/Eight_Axis_Covenant_Rules.md): 2,419 bytes
- [04_Alignment_System/Events_and_Consequences.md](04_Alignment_System/Events_and_Consequences.md): 2,745 bytes
- [04_Alignment_System/Quiz_and_Scoring.md](04_Alignment_System/Quiz_and_Scoring.md): 2,328 bytes
- [04_Alignment_System/fixtures_81_paths.json](04_Alignment_System/fixtures_81_paths.json): 69,857 bytes

### 05 Magic System

- [05_Magic_System/Advanced_Magic_and_Rituals.md](05_Magic_System/Advanced_Magic_and_Rituals.md): 2,018 bytes
- [05_Magic_System/Deity_Classes_and_School_Affinity.md](05_Magic_System/Deity_Classes_and_School_Affinity.md): 5,302 bytes
- [05_Magic_System/Eleven_Schools.md](05_Magic_System/Eleven_Schools.md): 4,044 bytes
- [05_Magic_System/Individual_School_Profiles.md](05_Magic_System/Individual_School_Profiles.md): 20,858 bytes
- [05_Magic_System/Spell_Catalogue.md](05_Magic_System/Spell_Catalogue.md): 7,692 bytes
- [05_Magic_System/Spellcasting_Rules.md](05_Magic_System/Spellcasting_Rules.md): 4,316 bytes
- [05_Magic_System/Supplemental_School_Spells.md](05_Magic_System/Supplemental_School_Spells.md): 3,435 bytes

### 06 Combat System

- [06_Combat_System/Combat_Rules.md](06_Combat_System/Combat_Rules.md): 5,787 bytes
- [06_Combat_System/Damage_and_Mitigation.md](06_Combat_System/Damage_and_Mitigation.md): 3,228 bytes
- [06_Combat_System/Enemy_Behavior.md](06_Combat_System/Enemy_Behavior.md): 1,534 bytes
- [06_Combat_System/Techniques_and_Conditions.md](06_Combat_System/Techniques_and_Conditions.md): 7,771 bytes

### 07 Weapons and Armor

- [07_Weapons_and_Armor/Armor_Catalogue.md](07_Weapons_and_Armor/Armor_Catalogue.md): 2,980 bytes
- [07_Weapons_and_Armor/Supplemental_Weapons_and_Armor.md](07_Weapons_and_Armor/Supplemental_Weapons_and_Armor.md): 5,774 bytes
- [07_Weapons_and_Armor/Upgrades_and_Equipment.md](07_Weapons_and_Armor/Upgrades_and_Equipment.md): 1,354 bytes
- [07_Weapons_and_Armor/Weapon_Catalogue.md](07_Weapons_and_Armor/Weapon_Catalogue.md): 4,115 bytes

### 08 Items and Inventory

- [08_Items_and_Inventory/Alchemy_and_Potions.md](08_Items_and_Inventory/Alchemy_and_Potions.md): 4,184 bytes
- [08_Items_and_Inventory/Enchantments_and_Relics.md](08_Items_and_Inventory/Enchantments_and_Relics.md): 1,346 bytes
- [08_Items_and_Inventory/Inventory_and_Trade.md](08_Items_and_Inventory/Inventory_and_Trade.md): 2,617 bytes
- [08_Items_and_Inventory/Supplemental_Consumables_and_Gear.md](08_Items_and_Inventory/Supplemental_Consumables_and_Gear.md): 4,005 bytes
- [08_Items_and_Inventory/Treasure_and_Loot.md](08_Items_and_Inventory/Treasure_and_Loot.md): 1,290 bytes

### 09 Creatures and Bestiary

- [09_Creatures_and_Bestiary/Encounter_Templates.md](09_Creatures_and_Bestiary/Encounter_Templates.md): 1,937 bytes
- [09_Creatures_and_Bestiary/Mythology_Research_Connection.md](09_Creatures_and_Bestiary/Mythology_Research_Connection.md): 1,220 bytes
- [09_Creatures_and_Bestiary/Original_Creature_Catalogue.md](09_Creatures_and_Bestiary/Original_Creature_Catalogue.md): 3,798 bytes
- [09_Creatures_and_Bestiary/Supplemental_Creatures.md](09_Creatures_and_Bestiary/Supplemental_Creatures.md): 3,408 bytes

### 10 Quests and Storytelling

- [10_Quests_and_Storytelling/Main_Story_and_Continuity.md](10_Quests_and_Storytelling/Main_Story_and_Continuity.md): 2,361 bytes
- [10_Quests_and_Storytelling/NPCs_Factions_and_Reputation.md](10_Quests_and_Storytelling/NPCs_Factions_and_Reputation.md): 2,520 bytes
- [10_Quests_and_Storytelling/Quest_Framework_and_Examples.md](10_Quests_and_Storytelling/Quest_Framework_and_Examples.md): 3,503 bytes
- [10_Quests_and_Storytelling/Solo_Adventure_Engine.md](10_Quests_and_Storytelling/Solo_Adventure_Engine.md): 3,689 bytes

### 11 Progression and Balance

- [11_Progression_and_Balance/Advancement_and_Builds.md](11_Progression_and_Balance/Advancement_and_Builds.md): 2,566 bytes
- [11_Progression_and_Balance/Balance_Calculations.md](11_Progression_and_Balance/Balance_Calculations.md): 3,490 bytes
- [11_Progression_and_Balance/Class_Progression_Worked_Examples.md](11_Progression_and_Balance/Class_Progression_Worked_Examples.md): 3,109 bytes
- [11_Progression_and_Balance/Test_Encounters.md](11_Progression_and_Balance/Test_Encounters.md): 1,720 bytes

### 12 Technical Implementation

- [12_Technical_Implementation/Data_Dictionary.md](12_Technical_Implementation/Data_Dictionary.md): 3,005 bytes
- [12_Technical_Implementation/Desktop_Mobile_Accessibility.md](12_Technical_Implementation/Desktop_Mobile_Accessibility.md): 2,310 bytes
- [12_Technical_Implementation/Game_Architecture.md](12_Technical_Implementation/Game_Architecture.md): 3,046 bytes
- [12_Technical_Implementation/QA_Method.md](12_Technical_Implementation/QA_Method.md): 1,289 bytes
- [12_Technical_Implementation/Save_System.md](12_Technical_Implementation/Save_System.md): 2,193 bytes
- [12_Technical_Implementation/class_integration_contract.json](12_Technical_Implementation/class_integration_contract.json): 1,339 bytes
- [12_Technical_Implementation/example_save.json](12_Technical_Implementation/example_save.json): 2,599 bytes
- [12_Technical_Implementation/schemas.json](12_Technical_Implementation/schemas.json): 14,953 bytes

### 13 JSON Databases

- [13_JSON_Databases/alignment_81_types.json](13_JSON_Databases/alignment_81_types.json): 66,068 bytes
- [13_JSON_Databases/alignment_quiz.json](13_JSON_Databases/alignment_quiz.json): 22,431 bytes
- [13_JSON_Databases/alignment_scoring.json](13_JSON_Databases/alignment_scoring.json): 1,957 bytes
- [13_JSON_Databases/armor.json](13_JSON_Databases/armor.json): 28,852 bytes
- [13_JSON_Databases/attributes.json](13_JSON_Databases/attributes.json): 2,336 bytes
- [13_JSON_Databases/class_abilities.json](13_JSON_Databases/class_abilities.json): 285,514 bytes
- [13_JSON_Databases/class_features.json](13_JSON_Databases/class_features.json): 3,300 bytes
- [13_JSON_Databases/class_paths.json](13_JSON_Databases/class_paths.json): 326,461 bytes
- [13_JSON_Databases/class_rules.json](13_JSON_Databases/class_rules.json): 2,161 bytes
- [13_JSON_Databases/class_trials.json](13_JSON_Databases/class_trials.json): 29,036 bytes
- [13_JSON_Databases/combat_encounters.json](13_JSON_Databases/combat_encounters.json): 1,454 bytes
- [13_JSON_Databases/conditions.json](13_JSON_Databases/conditions.json): 35,964 bytes
- [13_JSON_Databases/creatures.json](13_JSON_Databases/creatures.json): 27,370 bytes
- [13_JSON_Databases/deity_classes.json](13_JSON_Databases/deity_classes.json): 21,278 bytes
- [13_JSON_Databases/enchantments.json](13_JSON_Databases/enchantments.json): 3,037 bytes
- [13_JSON_Databases/factions.json](13_JSON_Databases/factions.json): 3,545 bytes
- [13_JSON_Databases/ingredients.json](13_JSON_Databases/ingredients.json): 2,174 bytes
- [13_JSON_Databases/items.json](13_JSON_Databases/items.json): 8,648 bytes
- [13_JSON_Databases/loot_tables.json](13_JSON_Databases/loot_tables.json): 1,927 bytes
- [13_JSON_Databases/magic_interactions.json](13_JSON_Databases/magic_interactions.json): 3,792 bytes
- [13_JSON_Databases/magic_schools.json](13_JSON_Databases/magic_schools.json): 35,039 bytes
- [13_JSON_Databases/npcs.json](13_JSON_Databases/npcs.json): 6,676 bytes
- [13_JSON_Databases/potions.json](13_JSON_Databases/potions.json): 22,323 bytes
- [13_JSON_Databases/quests.json](13_JSON_Databases/quests.json): 13,405 bytes
- [13_JSON_Databases/skills.json](13_JSON_Databases/skills.json): 5,613 bytes
- [13_JSON_Databases/spells.json](13_JSON_Databases/spells.json): 108,652 bytes
- [13_JSON_Databases/techniques.json](13_JSON_Databases/techniques.json): 7,818 bytes
- [13_JSON_Databases/weapons.json](13_JSON_Databases/weapons.json): 60,019 bytes
- [13_JSON_Databases/world_reference_index.json](13_JSON_Databases/world_reference_index.json): 76,132 bytes

### QA REPORT.md

- [QA_REPORT.md](QA_REPORT.md): 2,333 bytes

### Sources Read Only

- [Sources_Read_Only/Source_Belavados_Compendium_2026-11-20.txt](Sources_Read_Only/Source_Belavados_Compendium_2026-11-20.txt): 1,869,426 bytes
- [Sources_Read_Only/Source_Covenant_2026-11-20.txt](Sources_Read_Only/Source_Covenant_2026-11-20.txt): 100,187 bytes
- [Sources_Read_Only/Source_Magic_Disciplines_2026-11-20.txt](Sources_Read_Only/Source_Magic_Disciplines_2026-11-20.txt): 122,166 bytes
- [Sources_Read_Only/Source_Skyrim_Research_Reference_Only.txt](Sources_Read_Only/Source_Skyrim_Research_Reference_Only.txt): 565,089 bytes

### tests

- [tests/validate_package.py](tests/validate_package.py): 13,269 bytes

**Canonical history:** Belavadós is completely destroyed in 276 CE; the Iron Dominion ends in 289 CE. Before-fall Anubriosh rules cannot unlock post-fall techniques without a verified historical event.


## Province dossiers and consolidated sources

- [Consolidated source and authority index](../CONSOLIDATED_SOURCE_INDEX.md)
- The 28 standalone HTML province dossiers are in `assets/atlas/locations/`, with a complete index at `json/atlas/province_dossier_manifest.json`.
- [Province dossier QA](../QA/Province_Dossier_Validation_Report.md)
