# Rules integration and canon guardrails

**Authoritative reference:** the user-supplied *Rise_of_Ruqorakai_Class_Integrated_Documentation_2026-11-20(2).zip*. Its text and catalogues are retained in `docs/reference/` and `json/`; the integrated data bundle in `script/js/game/data.js` is the offline in-browser runtime source.

1. Character creation: 14 deity-linked classes, each with five independently learnable paths, for 70 total; eight independent facets and class-independent character identity.
2. Alignment: 81 exact named profiles; eight axes, five exact phase bands, Pivot exactly 1500. No automatic alignment changes from class, ancestry, trade or settlement contribution.
3. Magic: 11 schools, rank 0–20; independently learned spells and no mandatory skill books. No old project's spells/MP costs are loaded into the modern engine.
4. Conflict: one coherent tactic per beat, a persisted current deck `[-2,-2,-1,-1,-1,0,0,0,1,1,1,2]`, simultaneous outcomes, bounded pressure/cost, mandatory option to retreat or defer where safe. The new stage graphic has no mechanics.
5. Evidence/quests: clue source matters. Living-world conversations mark testimony **unverified** until corroborated. These do **not** directly grant authored quest clues unless a later documented scene joins them.
6. Geography: 28 provinces and 163 rebalanced, named settlements from the accompanying character sheet; one designated capital in every province. The walkable local grids and province board are not historical geography.
7. History: the complete destruction of Belavadós in 276 CE cannot be cancelled or bypassed. No physical living provincial exploration from that year onward.
8. Player agency: local projects, dialogue, commerce and wilderness checks remain optional. Nothing auto-awards divine faith, a political affiliation or a different class.

## Technical invariants

A legacy-style action is a normal `transaction(eventId, reducer)` on the same root save. The reducer calls `RR_RULES.effort` for uncertain resolution, writes factual effects and logs a single named event with the origin `NEW_GAME_DESIGN`. The transaction clones the prior state, increments `revision`, updates the event hash, autosaves and renders. Schematic map decoration is deterministic per indexed settlement but never changes the current deck. Browser drawing and DOM layout do not decide a result.

`state.unified` holds `version`, `map`, `council`, `standing`, `contacts`, `foraged`, `trade` and `consumed`. Existing save fields and IDs remain intact; no new schema migration is needed to read a version-2 baseline save. Local aid `standing` is **not** `state.reputation` and cannot be confused with faction reputation.


## Pass 29 binding rules update

Read `guides/magic/Pass_29_Revised_Disciplines_and_Archetypes.md` and the exact author revision in `references/School-Based Magic Disciplines - Revised(1).txt`. Two simultaneously selected deity archetypes, up to ten roles; no school lock. Contextual Covenant learning difficulty is bounded +0/+1/+2 only, and remains separate from faith, XP and reputation. Prior unlimited simultaneous-class wording is superseded.
