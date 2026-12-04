# Pass 8 — Branch Archive & Independent School Practica

**Date:** 21 November 2026  
**Implementation status:** playable incremental systems in the retained Pass 7 offline browser game.  
**Canonical authority:** `Source_Hierarchy.md`, `Attributes_and_Progression.md`, `Advancement_and_Builds.md`, `Spellcasting_Rules.md`, and `Save_System.md`.

## Branch Archive

The Chronicle contains four independent named checkpoints. The landing page also exposes **Branch Archive**, so an archived save can be restored without first continuing the current autosave. Checkpoints have explicit Save/Update, Restore, Rename and Delete actions; none silently follows later autosave changes.

Each slot is written to the player's **local browser storage**, with the full JSON campaign state and a SHA-256 digest. Creating a checkpoint preserves the full current deck, event ledger, NPC memory, Dominion allegiance, operations, Covenant evidence, school practica, character sheet data, inventory, and resources. Restoring a branch replaces the active autosave after confirmation and restores the exact recorded revision; it never merges two parallel timelines. Other slots remain unchanged. Renaming only changes metadata. Deleting a slot leaves the autosave untouched. A checksum mismatch or incompatible campaign is refused.

These are convenience checkpoints, not a substitute for portable JSON exports. Browser storage quotas and private browsing restrictions can prevent saving. The full portable Save export/import remains supported as before.

## Eleven independent school practica

The existing Classes & Magic screen now includes an **Independent School Practica** panel for all eleven documented magical schools. In a safe settlement market or sanctuary, outside combat and quests/trials, a player may complete one practice exercise per school **per indexed settlement, for the entire campaign**. All modes cost one Breath; **Observe** (Awareness + Inquiry) costs 1 Aether, **Stabilize** (Attunement + that independent school) costs 2 Aether, and **Discuss consent** (Presence + Negotiation) costs 1 Aether. All use the existing current deck versus Pressure 5. The result is committed once, cannot be rerolled at that site, and is logged. Failure adds one Exposure and records a useful limitation. A distinct scene grants one school practice mark, whether a bounded observation is verified or an honestly recorded limitation is learned.

Two distinct school marks advance a non-gated school rank through the **existing** `RR_RULES.awardPractice` / `improveRank` implementation. Existing threshold demonstration requirements at ranks 4, 8, 12, 16, and 20 are unchanged. No new magical school, spell, school access based on class/deity, 25% matchup bonus, book-gated advancement, or arbitrary Covenant event is created.

**Fictional status:** these exercises are proposed gameplay interactions; they are not claims of established mentors, sites, events, or Aza’ra historical rituals. They do not introduce new settlement names or force faith or alignment.

## Source changes

- `index.html`: adds the Branch Archive entry and dialog; loads two small new JavaScript modules and one stylesheet.
- `script/js/game/branches.js` (new): four local slots, checksums, validation, restores and controls.
- `script/js/game/practica.js` (new): school-specific study, once-only commitment, existing school rank advancement.
- `script/js/app/app.js`: preserves the existing render/snapshot ownership and adds a validated bridge for user-initiated restore and two panel render hooks.
- `script/js/app/validation.js`: checks optional school practicum state; Pass 5–7 saves without this field remain valid.
- `style/game/pass8.css` (new): desktop/mobile controls, reduced-motion-compatible layout.
- `script/js/game/qa__Pass_8_Regression.cjs` (new): actual game-state regression suite.

## Continuing work (not implemented here)

Not every named spell, perk, enchantment, NPC schedule, encounter, recipe or narrative arc has a complete executable effect. These new study scenes provide school advancement and player-directed practice, **not** an assertion that all 66 spells have been implemented. Player-facing projected playtime remains an estimate rather than tested content length.
