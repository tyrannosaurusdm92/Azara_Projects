# Rise of Ruqorakai — Pass 16 QA

**Implemented:** 28 self-contained province HTML programs with six-day NPC schedule observation, independent quest lead notebook, one-use local checks, and export; atomic main-game provincial fieldwork with evidence, local witness trust, trained school gating, Aether cost, current dice, opposed contests, reactive hazard checks and preservation of 276 CE cutoff. Explicitly separate new mechanics from historical canon.

| Test | Result | Evidence |
|---|---|---|
| 28 province HTML files present and original encoded `p_core`/`p_living_all` payloads unchanged | PASS | `verify_provincial.py` compares raw payload bytes with consolidated ZIP |
| All supplied original dice 3D vendor libraries, sound, and 20 collection design CSS assets present | PASS | All 32 source ZIP files found; 31 byte-identical, `js/app.js` retains Pass 15 parent-game integration modifications |
| Dice set equip/change and committed Current throws in full character sheet/game | PASS | Existing `Pass_15_Integration_Regression.py` browser regression |
| Single-commit in-game investigations, interviews, contested checks, resistance, learned-school requirements and Aether costs | PASS | `Pass_16_Fieldplay_Regression.cjs` |
| Two-sided opposed Current draws, seeded deck, one attempt per target/approach, no arbitrary Covenant adjustment | PASS | `Pass_16_Fieldplay_Regression.cjs` |
| Forged provincial fieldwork save rejection, older save compatibility | PASS | `Pass_16_Fieldplay_Regression.cjs` and validator; optional fields |
| Standalone province UI: source NPC shift observation, local attempt, repeat blocking, source quest lead | PASS | `Pass_16_Dossier_Browser_Regression.py` on representative small-source fixture |
| Prior Pass 5, 6, 12, 13, 14 automated regressions | PASS | Node suites, 189-node public transport test |
| All packaged JavaScript syntax and JSON parse | PASS | 53 existing runtime scripts + new source file; 92 JSON objects |
| Province standalone `file://` double-click and complete main game navigation in this sandbox | NOT VERIFIED | Automated Chromium blocks `file://` with ERR_BLOCKED_BY_ADMINISTRATOR; lightweight browser fixture tested instead |
| GPU physical tumbling and MP3 audible playback | NOT VERIFIED | GPU/WebGL/audio unavailable in the testing environment; source assets retained |
| Exhaustive implementation of all 353 local procedural quests as playable stories | NOT IMPLEMENTED | Dossiers record leads, existing eight operations remain playable; procedural completion requires authored triggers and verified economic targets |

**Library:** Four root-level ChatGPT Library copies of `Rise_of_Ruqorakai_Transport_Province_Settlement_Revision_2026-11-21[optional (1)–(3)].zip` were overwritten in place without renaming. All four original versions were SHA-256-identical before replacement. New ZIP adds 3 source/QA files; 242 original records are preserved byte-for-byte. Successful Library overwrite returned the same stable `library_file_id` for all four copies.

**Safety/canon:** No new school; class ranks and school ranks separate; no automatic knowledge of private NPC events; only witnessed individual contact adds trust; alignment and deity/reputation unaffected by routine actions. Proposed underwater settlements remain proposed, not historical fact. The original Current deck has 12 tokens and is not replaced by d20. The standalone dossier field journal is *not* the main campaign save, and cannot claim rewards.

**Next development priorities:** source-authored local quest completion triggers with verified payments, real condition countermeasures in combat, more advanced spell effects and psionic combat, scripted NPC relationship consequences, and user-device offline / WebGL audio verification.
