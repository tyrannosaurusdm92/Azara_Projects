# Pass 16 — documentation-based field mechanics, twenty equipped dice collections and source-backed provincial tools

## Source hierarchy and preservation

Derived from the supplied Classical Belavadós archive, the 28-dossier consolidated game, the 2026-11-21 Transport Province Settlement Revision and the supplied Arcane Dice Reliquary 20 Matte Fantasy Collections. Explicit author corrections and `docs/guides/combat/Combat_Rules.md` outrank new examples. The author asked to add checks, advantage/disadvantage, saving throws and opposed trials where appropriate; those are recorded as **new game-design additions**, rather than silently replacing the original rules.

## Implemented gameplay

- Every one of the **28** `assets/atlas/locations/*.html` files now contains working offline embedded field-study code. It inspects each source-indexed six-day NPC timetable by hour on a 21-hour day, accepts local quest *leads* without falsely awarding loot, records repeat-safe bounded observations/checks, reports accessible source provenance and exports its independent notes. This is **not** the main campaign save.
- The actual Classical Street Maps in the main game now support source-context building investigations, bounded magical trace research, NPC interviews, witnessed contests, and a reaction to local hazards. These commit to the original `RR_BRIDGE.transact` snapshot and use the **same deterministic twelve-token Current deck**. Existing source NPC links and building records are preserved. A successful learned-school examination costs Aether. Repeated identical checks are disallowed and source-only fictional leads never become uncontested historical facts.
- Added a consistent advantage/disadvantage and contest contract: earned prior on-site evidence can grant **+1 preparation**, high Exposure adds **+1 pressure**, and an opposed check draws once per side in the same beat. No rerolls, free extra attacks, spells, or new moral alignment are granted. Saving resistance is bounded to Exposure reduction, not miraculous condition cures.
- All twenty user-supplied dice palettes plus mixed, all seven polyhedral die types and the original local 3D/audio rendering files are preserved. The complete original character sheet still equips the color scheme (change any time). All **Current-based** actions—attacks, skills, spells and these provincial interactions—show the committed Current with a physically animated d6 in the equipped set. Other die shapes remain available for free rolling but cannot replace existing game rules.
- Added optional import validation of per-settlement field results and witness-specific trust ledgers; old saves without these fields still pass. Added an entry point to existing faction Field Operations from Classical maps.

## Constraints and claims

- Main game does not implement all spells, local quests or social relationships from the extensive documentation; this pass provides a bounded tested vertical slice and all existing records remain preserved.
- The standalone dossier notebook is distinct from the campaign state and cannot earn campaign money or change faction allegiance. Main-game street actions are saved to campaign and show historic witness limits. Historical data (including proposed underwater settlements and synthetic NPC schedules) is not promoted into established canon.
- The original 12-token deck remains authoritative. d20/d100 tabletop free throws do not introduce Dungeons & Dragons saving throws or random actions in Rise.
- The province compressed payloads are byte-identical to their originals. Full GPU/WebGL tumbling and dice-roll MP3 playback require real device testing; sandbox access to file:// is blocked.
- Four ChatGPT Library ZIP entries with the exact original transport-revision names were overwritten in place after confirming their original SHA-256 checksums matched. The replacement ZIP adds `json/game/reliquary_current_rules.json` and rules / QA guides without deleting or changing any of the 242 original entries.
