# Pass 20 — Source-grounded combat techniques and ward countermeasure

**Authority and precedence:** `Combat_Rules.md`, `Techniques_and_Conditions.md`, `Damage_and_Mitigation.md`, `Spellcasting_Rules.md`, `Advanced_Magic_and_Rituals.md`, plus the canonical `json/game/techniques.json`, `json/game/conditions.json`, `json/game/magic_schools.json`. The implementation builds on Pass 19; it does not change the original technique names, eleven schools, 14 deity-domain classes/70 paths, or Eight-Axis Covenant.

## One coherent action per simultaneous exchange

All combat tactics still use the saved, deterministic twelve-token Current deck. The player and opponent each commit an action in one exchange; both Current draws are recorded in the event ledger and the equipped 3D Arcane Dice Reliquary displays those committed draws. The dice physics engine is never queried for additional outcomes. Preview shows technique requirements and Breath cost; unavailable methods are disabled. There is no extra action, free attack, real-time timer or automatic class rank.

Pass 19 already implemented **Committed Break**, **Turn Aside**, **Grounded Brace**, and **Focus Turn**, plus baseline **Plain Contact** as Strike. Pass 20 adds six documented techniques with their original names:

| Technique | Real gating | Effect after a committed Current draw |
|---|---|---|
| Cover | Shield or mapped actual cover; 2 Breath | On success reserve +1 absorption for the **next one** frontal contact and make Return Cut available for the following beat. It is not a free second turn. |
| Return Cut | Blade, successful Cover immediately in prior beat; 2 Breath | A successful strike adds **1 raw impact**, uses normal defender mitigation, and clears the player's offbalance condition. Readiness is consumed. |
| False Opening | Finesse weapon and an observable foe movement; 1 Breath | On success reduce the opponent's prepared effort by **1** in the same exchange; no implicit hit. |
| Hold Fast | Unarmed/short weapon, near band, physically graspable living foe; 2 Breath | On success impose a short-lived opponent restraint (one severity); **no weapon impact** is dealt. The opponent retains a declared simultaneous response, with a bounded subsequent effort penalty. |
| Low Slip | Trained Footwork and room to relocate; 2 Breath | On success add **2 pressure to the incoming physical attack** in that exchange and move to the reach band. Frozen imposes its documented Footwork penalty. |
| Withdraw Under Cover | Shield or actual line-of-sight break; 1 Breath | On success move one band to reach and add **1 pressure** to pursuit in the same exchange. Retreat remains a separate available objective. |

`Shocked` adds its severity to the cost of the next declared technique. `Stunned` removes current preparation and then ends; these conditions never disable the entire UI. Existing bleeds, burning, equipment wear, repairs, surrender, safe exits and target-specific restraint mechanics are retained. **The technique catalogue has 20 named entries; 11 effects are playable including Plain Contact.** The remaining nine techniques are reference-only until their specific mechanics and available fiction are implemented.

## A real post-application Dispel, separate from Counterspell

`Spellcasting_Rules.md` defines Dispel as a **post-application** check against `4 + source focus tier + ward`, once per sustained pattern per scene. Pass 20 gives the proposed faulty survey arch a bounded tier of **1** and ward of **1**, so **pressure = 6**. This is *proposed campaign content* and is not a historically attested Belavadós monument or spell.

A character at the survey gate who has independently learned **rank 4** in any one of the canonical eleven schools may attempt Dispel. The pass defines a **proposed local Aether cost of 2** (the source specifies Dispel pressure and one-attempt limit but not this specific Aether price). Before commitment the game shows the cost, pressure, training requirement, and risk. The game spends Aether, draws one authoritative Current, saves the result, and prevents unchanged rerolls **even on failure**. On success, the faulty arch ward is dispersed and the existing `watcher_isolator` clue becomes a valid nonviolent shutdown preparation. On failure, known instability adds one Exposure. Neither outcome grants alignment/faith/class rank or forces worship. School strength/weakness percentages do **not** affect this nonhostile environmental ritual.

This does not claim to implement **reactive Counterspell** against a named hostile spell, spell Reflection, or general Dispel for all 66+ spells; those still require authored enemy spells, reactive targets and a verified matchup/counterplay system.

## Provincial source-indexed martial practice

Every file under `assets/atlas/locations/` now embeds a self-contained martial assessment panel. It reads the *actual* local settlement's indexed locations and exposes only qualifying venues. It presents ten named techniques and the source Breath/weapon requirements, then allows a single local practice assessment per technique and venue using an illustrative twelve-token Current deck. The results are stored in a **standalone browser journal**, **not the main character save**. Such assessments never deal damage, award XP, invent witnesses, spend campaign currency or change faction/religious/Covenant state. The actual main-game combat engine, trained skills, equipment and equipped 3D dice remain authoritative.

## Continuing gaps

Nine universal combat techniques await appropriate target/equipment/position systems: Second Line, Unseat, Untie Hand, Split Reach, Measured Shot (including ammunition/reload), Hidden Angle, Controlled End, Rider Line, Strain Cut. More conditions need complete resistances, non-martial hostile-cast countermeasures and encounter consequences; most school spells and psionic techniques also remain catalogue-only. Full GPU 3D dice physics, sound playback, and direct double-click `file://` operation require verification on a normal device.
