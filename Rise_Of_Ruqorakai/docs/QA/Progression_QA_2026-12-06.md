# Class and progression QA — 2026-12-06

## Coverage and method

This pass targeted class trials, class-path training, experience, character levels, perk gates, multiclassing and replacement. The live run used a new guest journey named **Progression QA** on the deployed game. The separate `qa__Progression_Regression.cjs` harness exercises rank and level ceilings in an isolated rules state; its simulated state is not presented as ordinary gameplay.

## Live gameplay results

| System | Observed result | Status |
| --- | --- | --- |
| Character creation | Created a new Aza’raan Forge Architect / Psionist character at Merrinthal, level 1, with 20 allocated facet points, ancestry starting grants and populated starting gear. | Confirmed in the live game. |
| Second role in one archetype | Completed the mentor trial for Flameforged Spellsword. The trial required two distinct observations and two role samples. The first demonstration was a recorded miss; a separate supervised remediation enabled acceptance at rank 1. The existing Designseer rank remained. Both roles were active under Forge Architect, using one of two deity slots. | Confirmed in the live game. |
| Class practice and XP | Focused Flameforged Spellsword, then made distinct field attempts at the survey gate and underground stream. The path advanced from rank 1 to 2 and Character Status showed **8 XP**, matching `4 × new class rank`; the character remained level 1 with 3 unspent perks. The attempts were recorded misses with clues, not rerolls. | Confirmed in the live game. |
| Independent schools | Accepted class paths that included Etherist traditions. All eleven school ranks remained 0 and no spell was learned automatically. | Confirmed in the live game. |
| Second deity archetype | Completed the Rootkeeper / Etherist trial and accepted Season Weaver at rank 1. The display changed to 2/2 selected archetypes and showed both active class traditions. | Confirmed in the live game. |
| Third archetype replacement | Completed the Tidewarden / Etherist trial. Acceptance required selecting an outgoing archetype and a separate confirmation. Replacing Forge Architect with Tidewarden left Rootkeeper and Tidewarden selected; Season Weaver and Stormtide Etherist were active. Designseer rank 1 and Flameforged Spellsword rank 2 became dormant with ranks preserved. No school, spell, alignment or perk change was granted because the outgoing paths had no purchased perks. | Confirmed in the live game. |
| Reactivating a dormant path | Used `REACTIVATE FROM PRACTICE` on the rank-2 Flameforged Spellsword outside the selected pair. The return trial used the same observe/sample/decide stages; after a recorded miss, supervised remediation allowed the player to choose Tidewarden as the outgoing archetype. Flameforged returned at rank 2, Designseer stayed dormant at rank 1, and XP stayed at 8. | Confirmed in the live game. |
| Save persistence | Reloaded the page after the replacement and again after reactivation. The restored state retained the 2/2 selected pair, active Flameforged rank 2 and Season Weaver rank 1, dormant Designseer rank 1 and Stormtide Etherist rank 1, and **8 XP**. | Confirmed through browser autosave and reload. |

## Engine regression results

The focused harness verifies the current data and rules for all **14 archetypes and 70 paths**, with five roles per archetype. It advances a test path through rank 20, verifies explicit demonstrations at 5/10/15/20, checks XP carry, level-five specialist perk awards, independent school and skill XP, the 1/1/2/2 perk costs, ability availability after a simulated milestone allocation, the two-archetype limit, replacement, rank retention and a full six-point perk refund.

The isolated rank-20 path awards 836 XP from ranks 2–20, reaching level 7 with 56 XP carried and 10 perk points. It then advances one school from rank 0 to 4 (including the separate rank-4 demonstration) and one rank-1 skill to rank 2, for a verified total of 102 XP remaining at that level. These are rules-engine results, not live character outcomes.

## Correction made

The first ceiling test exposed a `awardPractice` defect: it reserved a practice event before verifying that its track was eligible and below its rank cap. A rank-20 path, rank-20 school or rank-5 skill could therefore accumulate marks beyond its maximum; an inactive path could also consume an event ID despite receiving no mark.

`script/js/game/rules.js` now validates the practice kind and track, active-path eligibility and maximum rank before reserving the event ID or changing marks. Capped and ineligible tracks now return without changing marks, XP or the event ledger. The regression harness checks all three rank caps and an inactive path.

## Checks run

- `node script/js/game/qa__Progression_Regression.cjs` — passed.
- `node script/js/game/qa__playability_smoke.cjs` — passed.
- `node script/js/game/qa__PASS37_runtime_test.cjs` — passed.
- `node script/js/game/qa__release_integrity.cjs` — passed; 3,347 files and 5,238 static references validated.
- `node --check script/js/game/rules.js` and `node --check script/js/game/qa__Progression_Regression.cjs` — passed.
- `git diff --check` — passed.

## Remaining limits

- The live campaign was advanced to class-path rank 2 and 8 XP only. Level 2, high-rank class demonstrations, milestone perk purchases and refund were tested by the isolated rules harness, not by playing a character to those levels in the browser.
- The deployed browser build predates the local rank-cap correction. The correction has engine-level regression coverage; live confirmation requires deploying the branch and repeating a capped-track test.
- The cloud browser could not create a WebGL context for the embedded 3D dice view. Its visible fallback said WebGL is required; the game's authoritative Current value was still displayed and resolved the trial. The 3D dice rendering itself remains unverified here.
- The authenticated cloud-save flow, rotated phone/tablet viewport, and the unrelated unfinished systems listed in the prior continuation report were not retested in this progression pass.

## Files changed

- `script/js/game/rules.js` — reject invalid, inactive and capped practice before marking an event used.
- `script/js/game/qa__Progression_Regression.cjs` — progression and multiclass regression coverage.
- `docs/QA/Progression_QA_2026-12-06.md` — this test record.

## Rules references reviewed

- `docs/guides/character/Attributes_and_Progression.md`
- `docs/guides/progression/Advancement_and_Builds.md`
- `docs/guides/magic/Pass_29_Revised_Disciplines_and_Archetypes.md`
- The supplied `Rise_of_Ruqorakai_School_Disciplines_and_Progression_Expanded(1).txt` reference.
