# Pass 21 — Equipped physical dice, ammunition, named techniques, province exercises

This document supplements, but does not override, `Combat_Rules.md`, `Techniques_and_Conditions.md`, `Spellcasting_Rules.md`, `Eleven_Schools.md`, `Arcane_Reliquary_Current_Checks.md`, `Totoafi_Thundercoil_Engineering.md` and the binding class integration contract. Where any proposed gameplay value differs from those references, the original source remains authoritative.

## Canonical resolution and equipable dice

A player equips a cosmetic collection from the **complete 20-collection 3D Arcane Dice Reliquary** in the creator/character sheet. `character.sheetExtras.diceCollection` is part of the saved campaign. The main combat and skill engine draws one authoritative Current token from the persistent shuffled 12-token set `[-2,-2,-1,-1,-1,0,0,0,1,1,1,2]`; a second draw happens when the opponent attempts a simultaneous contested action. Both results persist and are displayed in the sheet history. The 3D d6 displays Current + 3; the mathematical source is the Current deck, **never** the physical physics result. Other dice types are available in the renderer and physical free play, without altering the game. Changing equipped dice does not reroll, reset a deck, or award advancement.

The existing territorial source rules define checks, saves, opposed checks, contextual advantage and disadvantage: one earned preparation edge can provide +1 (capped at 2), high Exposure may add 1 pressure, opposition resolves from a second saved Current token, and defense/conditions alter bounded pressure/effort. The new provincial school ward exercises reuse these ideas as **standalone** exercises and cannot replace the main game adjudicator.

## Implemented source-named tactics and physical projectiles

**Measured Shot** (`tech-measured-shot`): a physically loaded bow or spanned crossbow, observed enemy at `reach` distance; 1 Breath, +1 effort against that specific target, no added attack beat. Misses still cost the arrow/bolt. **Hidden Angle** (`tech-hidden-angle`): a concealed light bladed weapon, 2 Breath, +2 effort/+1 impact at first contact; concealment is consumed on attempt. **Controlled End** (`tech-controlled-end`): equipped weapon and a physically containable living enemy, 1 Breath; if a successful hit would finish the opponent, it resolves a nonlethal capture with one enemy Vitality remaining in the action record, followed by encounter completion. Other previous combat techniques are untouched.

Physical **arrows, bolts, stones** belong to a separate inventory resource from psionic Focus, spell Aether, physical Breath and mined Totoafi fuel. As an explicitly proposed starter game rule (not historical pricing), a new character starts with eight arrows, six bolts, ten stones, and a mixed market refill costs six Tzorbania. Each committed shot spends one projectile regardless of hit. An unspanned crossbow cannot shoot; `reload` attempts to span it using Finesse + Bowcraft at pressure 5, 1 Breath and one full simultaneous beat, never a free button. Old saves without the new projectile field receive the starter stock only on the first committed shot; new saves track zero values without spontaneous refill. The validation layer rejects forged negative, fractional, excessive, or unknown ammo fields.

## Provincial standalone extension

Every province atlas HTML now runs an indexed local study venue check using the same 11 canonical school names and recorded **directional** strong/weak matrix. Only hostile pressure changes by -1, 0 or +1; simulated Exposure adds +1 pressure. A deterministic per-province saved study Current sequence and once-per-site/school/exposure record prevent local reroll abuse. This is a **practice journal**, not the campaign's award/reward engine. It does not assert a historical academy where none is indexed. Each local panel also explains a bounded hypothetical Totoafi CU pulse gate: both mined Totoafi supply and installed Dothwebia coupling service must support a pulse. No energy comes from Dothwebia, magic Aether or personal Focus; the calculator does not constitute a complete playable Thundercoil weapon or engine system.

## Remaining reference-only techniques

Second Line, Unseat, Untie Hand, Split Reach, Rider Line, Strain Cut. They need authored mount, battlefield positioning, multi-target or target-specific equipment interactions. Do **not** expose them as fake active actions until those subsystems are integrated and tested.

## File ownership and migration

- Main game scripts: `script/js/game/combat.js`, `script/js/app/app.js`, `script/js/game/rules.js`, `script/js/app/validation.js`.
- Equipped dice renderer: `script/js/game/dice_reliquary.js`; `assets/dice/**` **unchanged**.
- Standalone provinces: `assets/atlas/locations/*.html` (28); reusable exact panel source: `script/js/atlas/province_study_pass21.js`.
- Authored finale: `assets/game/Belavados_End_Credits.html` (linked from `script/js/game/dominion.js` **after** destruction, 276 CE).

No stable source IDs changed. If updating an earlier Pass, copy changed scripts with their compatible entire game rather than blindly replacing unrelated older versions. The source transport archive contains these patches and original documentation, but does not by itself constitute the entire offline game; use the full Pass 21 TAR.GZ for the playable build.
