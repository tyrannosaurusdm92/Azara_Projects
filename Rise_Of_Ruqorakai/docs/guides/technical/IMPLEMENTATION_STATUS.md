# Implementation status — pass 5, 20 November 2026

## Working gameplay

The Living Chronicle runtime supports character creation, the 24-scenario Covenant quiz, a persistent character sheet, eight authored scenario quest frameworks, seven linked expedition zones, simultaneous Watcher combat with a nonviolent shutdown, one-time loot, trials for the 70 indexed role paths, school practice and spell learning, intra-/interprovince travel, a local walk map, witness conversations, civic projects, copper trade, save/export/import, and a new Workshop. The Workshop purchases fictional materials, prepares eight working mixtures using the saved current deck, spends ingredients/fuel, prevents identical retries in the same place and day, and applies Vitality, Breath, or Aether restoration plus three contextual site utilities; Kindle Reserve also adds Exposure. The world atlas shows the 163 original settlement illustrations. The build bundles the ISC canvas-confetti particle effect and MIT Howler audio engine from pinned GitHub sources for offline play; their notices and source revisions are recorded in `references/Third_Party_Effects.md`. A bounded subset of eleven documented spells now has actionable field or combat outcomes, including refuge, healing, displacement, slow, and crossing preparation. Watcher encounters have distinct IDs so repeated fights retain their own events. The four documented encounter templates are now field assignments with visible signs, observation, separate checks, a failure lead, referral, and recorded outcomes. Dam and storm assignments include optional colony or serpent combat with retreat and withdrawal; defeating a creature does not automatically repair a route. Assignments remain pinned to their first settlement. Old v2 saves without encounter memory remain valid. Protected short rest now restores the documented 3 Focus.

The live 28/163 province assignments match the attached rebalanced character sheet; `json/atlas/world_reference_index.json` is an older source index and must not control current membership. Class, path, magic and alignment catalogues are retained unchanged. Historical Belavadós ends in 276 CE.

Pass 5 makes the Covenant assessment explicitly optional: skip starts exact Pivot on all eight axes, while applying a quiz requires 24 valid answers. Cancelling a partial attempt does not commit it; the player can retake or reset to Pivot during creation. A draft sheet now fills while identity, origin, class, path, facets, skills, gear and quiz choices are selected. The full sheet is rendered from campaign state after creation and after each visible game transaction, including current location/date, pools, inventory and equipped gear, ranks, spells, quest progress, faction standing, alignment evidence and recent events. The original settlement is stored separately from the current location in new saves. Old v2 saves lacking the new optional origin fields still load; the sheet labels their original settlement as unknown rather than treating their current location as historical fact.

## Honest limits and next implementation priorities

- Eight listed mixtures have runtime crafting/effects: five restoration/strain doses and three contextual utilities for a flooded crossing, an isolator etching, and an erased charter seal. Other potion, enchantment and condition records remain content data; their bespoke effects still need implementation. Unsupported mixture entries no longer show a use button.
- The documented 350 ability milestones and 66 spell descriptions are catalogued, but many unique actions still need implementation. Four of 20 named combat techniques are now executable in simultaneous combat: Committed Break, Turn Aside, Grounded Brace and Focus Turn. Plain Contact now works at zero Breath with its documented effort penalty. Only seven field and eight combat spells have specifically wired outcomes; unavailable spell actions are withheld when no matching target exists.
- Combat covers the Watcher, Latchroot Colony, and Stormwreath Serpent with distinct records and safe exits. The rail-yard and dock scenes resolve through evidence, skill or trained school methods. The full enemy morale/knowledge state machine and additional creature tactics remain future work.
- Most of the 163 illustrated settlements share a procedural local map and a proposed civic dialogue loop. The Classical NPC/locations/routes JSON remain available as prototypes; they are not all connected to unique scenes.
- The default starter role is granted as Rank 1 in the integrated start rules. Later paths use the guided trial. The trial presently has three narrative steps rather than a full branch-by-branch domain dilemma.
- Older standalone Classical sheet exports cannot be imported as complete campaign saves. Prior v2 Living Chronicle campaign saves remain supported.
- Browser smoke checks for this new revision were blocked by the local test environment's browser URL policy. The current pass uses JavaScript syntax, JSON validation and deterministic Node runtime/transaction checks. Visual desktop/mobile verification is still open.

See `QA/QA_REPORT.md` for exact checks.

---

## Pass 6 update — 21 November 2026

- Retains the Pass 5 game, maps, offline source/catalogues, classes, magic, quests, techniques, workshop and current-deck rules rather than rewriting them.
- Character creation now provides **eight independently editable 0–3000 Covenant sliders** and exact numeric inputs on opting out of the existing 24-scenario quiz. All five bands remain exact, including neutral **only at 1500**. The preview and saved sheet use the chosen initial scores. Manual setup never manufactures gameplay Covenant evidence, and quiz choices remain optional.
- Adds an eight-chapter **Iron Dominion branching story** with join/oppose/independent allegiance, witness provenance, faction standing, skill practice, one-time Covenant evidence, clue memory, an untimed engineering puzzle, and a final **non-traversable 276 CE destruction ending**. Final choices require confirmation. Earlier saves lacking the new narrative state stay valid. Hris'maa appears by name only, without any reveal.
- The historical player calendar remains 213–275 CE; the final 276 CE scene is archival narration. Physical travel after 276 is not invented. Old sandbox side quests remain available until the player ends the main chronicle.
- Reuses local ISC canvas-confetti, MIT Howler, and new MIT codebox/maze.js seeded puzzle-choice shuffling, all with bundled license notices. Original audio and imagery remain user-supplied assets with no invented third-party licensing claim.
- New QA script `script/js/game/qa__Pass_6_Regression.cjs` passes, plus the retained Pass 5 regression. Real browser navigation/screenshot validation remains blocked by the sandbox browser URL policy; runtime tests used a deterministic DOM stand-in. A number of unique spells, abilities, encounters and provincial quest scripts still require further implementation. Read `docs/QA/QA_REPORT.md` for scope.

---

## Pass 9 — original sheet and Classical setting restoration, 21 November 2026

- **Corrected the prior interface regression:** the game now uses the complete, source-authored original sheet design embedded verbatim, instead of the smaller Pass 8 replacement view. `original_sheet_source.js` is exact source data; `original_sheet_bridge.js` performs auto-fill and live tracking. Expanded sheet, original navigation, complete source sections and export are available.
- Created a separate **Classical Street Maps** screen drawing the original user-supplied 162 V9 compressed settlement map scripts with source-associated names, floor plans and maps; Elarvess is preserved separately with its original 1,312 building footprints, 2,016 named population records and original PNG artwork. The existing 163 illustrated atlases are retained.
- Used bundled, source-supplied train, steamship, skyship and submarine illustrations and source-derived brass/iron/teal styling; no new remote assets or unlicensed fonts.
- Maintains original IDs, source/canon distinctions, old saves, the optional quiz/manual Covenant and historical end-of-Belavadós chronology.
- Existing Pass 5, 6, 7 and 8 Node regressions pass, the new Pass 9 source-fidelity suite passes, all JavaScript syntax checks pass, and all 72 JSON files parse. Desktop and 390px mobile in-memory Chromium smoke tests passed for the restored sheet and Drakesylva source geometry. Elarvess's 21-MB browser load and actual file:// audio are still unverified on the target machine.
- **Next priorities:** improve deeper travel/street-scene interactions rather than making source NPCs into automatic canon; expand individual shop/academy/rail-yard choices; finish advanced spell/class effects and verify very large maps on low-memory mobile devices.

## Pass 10 — full authored sheet becomes the character-creation page, 21 November 2026

- Replaced the visible abbreviated **Give a life to the unwritten** form with the complete source-authored dark brass-and-teal sheet. The earlier form is kept hidden solely for old tests and API compatibility.
- Added a persistent, top-level optional alignment-quiz button. Its 24 questions open in a modal above the sheet; completing the quiz writes to all eight live sheet sliders, profile title and ID. Manual alignment skips remain equally valid, with exact 1500 Pivot reset.
- Added creation-time two-way integration: the sheet now owns choices for name, identity, source species/heritage, dependent province and settlement, deity class/path, starting facets, five skill ranks and the Covenant. The game validates before committing and preserves ancillary authored details in `character.sheetExtras`.
- Repaired first-render/opaque-origin event sync of the in-game full sheet without changing the user's original embedded sheet bytes; both character creation and in-game sheet now respond to actual browser input.
- All Pass 5–8 Node suites, Pass 9 source-fidelity test and new Pass 10 Chromium browser regression pass. Native file:// and audio are still unverified in this sandbox.


## Pass 17 · Twelve-biome classification and contextual fieldplay

189 source-indexed settlement nodes have one of twelve requested terrain labels, mapped to the original Classical biome templates and explicitly tagged as source or inferred. All 28 province HTML files now offer biome labels, blue marine map styling and one-attempt terrain study; the main saved game adds biome-pressure Effort/Current surveys, preparation and validated continuity. See `docs/guides/world/12_Biome_Classification_And_Fieldplay_2026-11-23.md` and `docs/QA/Pass_17_QA_REPORT.md`.


## Pass 25 — Surveyed crossing magic

Three source spells now participate in local campaign fieldwork: Rootbridge, Stonewake Route and Pressure-Sheath, with trained rank, Aether, evidence, terrain and Current checks. All 28 dossiers add standalone terrain/crossing practice. See `guides/magic/Pass_25_Surveyed_Crossings.md` and `QA/Pass_25_QA_REPORT.md`.

## Pass 26 — Applied psionic disciplines

Four additional source-backed field techniques are implemented, taking explicitly targeted campaign techniques from four to eight. First applied rank 4 advancement requires four distinct meaningful practice locations and a guided local venue check; ranks 8–20 remain unimplemented. The 28 independent province dossiers now include Focus-based route exercises. See `guides/psionics/Pass_26_Applied_Disciplines.md` and `QA/Pass_26_QA_REPORT.md` for scope, provenance and verification.


## Pass 29 binding rules update

Read `guides/magic/Pass_29_Revised_Disciplines_and_Archetypes.md` and the exact author revision in `references/School-Based Magic Disciplines - Revised(1).txt`. Two simultaneously selected deity archetypes, up to ten roles; no school lock. Contextual Covenant learning difficulty is bounded +0/+1/+2 only, and remains separate from faith, XP and reputation. Prior unlimited simultaneous-class wording is superseded.

## Pass 30 — Reconsider Training and corroborated magic

Added the author-defined elective allocation stage to actual archetype replacement for verified ancestry and earned reflection budgets. Four existing informational spells now supply a one-use contextual preparation to an independent field check rather than merely a journal entry. All 28 province dossiers append independent corroboration practice. Corrected physical-contact-only weapon etching triggers. See `guides/magic/Pass_30_Reconsider_and_Corroboration.md` and `QA/Pass_30_QA_REPORT.md`.

## Pass 31 — Arcane maintenance and active spell interruption

Mark of Closure now assists the actual Watcher manual isolation; its one optional renewal is gated by a failed stealth attempt disturbing the seal and contextual low-Restraint friction. Glass Equation interrupts the paid telegraphed practice-yard spell in one combat beat, with normal simultaneous draws and no damage on success. Added independent local seal/interruption workshops to all 28 province dossiers. Preserved class restrictions, all dice, and campaign ending/recovery. See `docs/guides/magic/Pass_31_Arcane_Maintenance.md` and `docs/QA/Pass_31_QA_REPORT.md`. Further maintenance, creature forms, specialist currency, asset exchange and other spell/class effects remain pending.

## Pass 32 — Four-era inscription archives

Implemented a linked local archive quest chain in all 163 indexed surface settlements: Proto gate riddle, Ancient coded letter, Archaic trapped reliquary with one native Current check or safe release, and Classical moon-codex vault lock. Four era-specific sign guides, Latin accessibility readings, and recovered documents appear in the repaired Field Codex. All 28 standalone provinces append the same locally persistent practice functionality with separate resources. Preserves old language indexes, original dice assets and cinematic, revised school/archetype rules, and ending/recovery. See `guides/quests/Pass_32_Azaraan_Inscription_Archives.md` and `QA/Pass_32_QA_REPORT.md` for scope and tests.
