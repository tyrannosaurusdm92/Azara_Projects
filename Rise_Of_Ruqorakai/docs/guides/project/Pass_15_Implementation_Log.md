# Pass 15 — Arcane Dice Reliquary integration

## Inputs used
- Author-supplied **Arcane Dice Reliquary — Twenty Complete Fantasy Collections** ZIP (actual JS/CSS/Three/Cannon/audio/docs inspected).
- User-supplied **Pass 14** source application and state, the game master instructions, Classical Belavadós and transport revisions inherited from Pass 14. The integrated rules and canon already carried inside Pass 14 source continue to govern all checks.

## Functional changes
1. Install the full supplied 3D dice package at `assets/dice/` (20 distinct palettes, 7 polyhedral sizes, percentile pair, click/swipe, roll audio). No new network dependency or build tool.
2. Open the user-supplied 3D renderer as a responsive, accessible dice dialog from the creator and gameplay header. The player can roll any supplied die or the full set for **cosmetic** rolls.
3. Add one `Equipped Dice Collection` selector to the **complete original character-sheet** identity area during creation and in gameplay without redesigning or removing any original fields. Either the sheet or the Dice Reliquary collection control updates the chosen finish. Save/export/import uses `character.sheetExtras.diceCollection`; old saves default to Wyrmfang without migration.
4. On a committed successful transaction, compare the before/after seeded Current deck positions. Record **every** Current drawn in that transaction (including two simultaneous combat draws) once in the campaign's optional `diceHistory` ledger (60-entry visible tail), not by throwing an additional random die. A committed transaction can show physically thrown d6s in the equipped palette, with face mapped to Current+3. This is **visual encoding only**. Existing `RR_RULES.draw()` and `RR_RULES.effort()` remain unchanged.
5. Show Recent Current draws in the Chronicle; validate collection IDs and ledger entries on save import. Do not grant XP, loot, school ranks, alignment evidence, or extra attempts from free dice rolling.
6. Both prior gameplay and character sheet systems remain otherwise unchanged.

## Source status / design boundaries
- The 3D physics and colors are **user-provided assets**, not newly authenticated world canon.
- The deterministic twelve-token Current deck is a documented actual rule; d4–d100 free throws in the Reliquary have **no canonical numerical effect** on the game.
- The renderer is dependent on WebGL. Without WebGL, the supplied standalone renderer shows its explanatory fallback. Full physics and audio **NOT VERIFIED** in this sandbox because Chromium returned a null WebGL context.
- The user-supplied license file records MIT-licensed 3D code and dependencies. Independent redistribution rights to the user-supplied dice-roll MP3 remain unverified; private integration in this project is not a third-party distribution-license finding.

## Priority remaining work
- Apply source spell interactions and all eligible nonviolent and hostile effects to real encounters; do not add a twelfth school or auto-grant class spells.
- Complete equipment wear and repair with instance-specific condition, validated save continuity and no repeat farming.
- Expand authored, choice-dependent story branches and NPC memory, with explicit source/canon distinctions.
- Validate WebGL, dice-roll audio and file:// loading on a normal GPU-enabled player browser.
