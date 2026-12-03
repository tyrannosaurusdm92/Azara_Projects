# Pass 19 · Equipment durability and condition care · QA

**Baseline:** User-supplied Pass 18 game. Source authority: 20 Nov revised master instructions, integrated combat/weapon/armor guides and structured JSON, Classical and transport datasets. New code is deliberately bounded and save-compatible.

## Implemented

1. Documented separate body/shield/head/hands/legs/feet slots, with a ready weapon slot, source durability cap, one per-beat wear threshold, below-half protection penalty, and paid bounded settlement repair; no older equipment or quests were deleted. Source catalogue has 35 armor and 48 weapons.
2. Simultaneous combat logs now include the documented margin-dependent impact (up to +2) and body-plus-facing-shield mitigation. Two-sided Current draws remain the authoritative deterministic deck. Source-limited creature restraints, player release tactic and end-beat bleeding/burning apply to real campaign state.
3. Rest now observes the source poison penalty. Five relevant conditions are eligible for contextual care when present, with a unique one-per-condition/site/day Current attempt. Save validator rejects forged durability, conflicting slots and malformed records while preserving prior saves with omitted optional fields.
4. Learned Nature spells Thornward and Mendleaf work only with appropriate terrain and target context. Other unfinished spell/condition catalogue entries remain reference-only.
5. All 28 individual province HTML files have *additional executable* source-indexed care/repair exercises, in addition to previous maps, NPC schedules, psionics and 12-biome fieldplay. They save only standalone journal observations; campaign save and 3D equipped dice live in the main game.
6. Pass 18's complete dice files are unmodified. The game's character sheet retains all 20 matte collections plus mixed; no new dice arithmetic displaces the twelve-token Current deck.

## Test results

| Gate | Result | Evidence |
|---|---|---|
| Pass 19 direct Node rules regression | PASS | Slot separation, wear threshold, half durability penalty, repairs, same/other source stacking, end-beat effect, one-use Current care, tamper rejection, Nature target gates |
| Pass 19 main game Chromium | PASS | Character creation through state, equipped Moonspire visual Current, body/shield equipment, durable repair, one-use care, save validation, 390px mobile, no JS errors |
| Pass 19 simultaneous battle Chromium | PASS | Two distinct Current draws, source `restraining strands`, actual armor wear, blocked escape, continuing valid saved state |
| Pass 19 standalone province Chromium | PASS | Source-indexed service targets, four condition/gear methods, committed local journal, no JS errors, mobile |
| Previous Pass 5/6/12/13/14/16/17/18 Node suites | PASS | Checked compatible game features after this pass |
| Previous Pass 18 game and province browser regressions | PASS | In-memory desktop/mobile browser checks |
| All 28 provincial compressed record blocks versus Pass 18 | PASS | Data-payload bytes unchanged (hash audit) |
| Complete 3D dice files versus Pass 18 | PASS | Exact SHA-256 identity |
| All provincial script blocks, project JS and JSON syntax | PASS | Node check / JSON parser on all discovered scripts |
| Actual accelerated 3D tumbling and physical audio output | NOT VERIFIED | Sandbox GPU/audio environment limitation, as in prior passes |
| Native double-click `file://` flow | NOT VERIFIED | Browser test uses in-memory HTML harness |
| All spells, conditions, detailed combat techniques, province quests | NOT IMPLEMENTED | Source catalogues still contain many reference-only entries |

## Provenance and known limitations

The local artisan repair fee, service availability at generic markets, and source-indexed study exercises are new bounded game design; they are **not** attested historical service costs or individual historical persons. The `conditionCare` ledger does not grant alignment evidence. Old save files can omit all new optional fields; the first protective contact initializes actual item wear. Standalone provincial files preserve original world records and never write the campaign save.
