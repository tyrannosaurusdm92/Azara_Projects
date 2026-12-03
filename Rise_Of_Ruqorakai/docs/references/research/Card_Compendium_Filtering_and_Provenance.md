# Card-compendium usage boundary and transformation audit

**Input:** `Azara_Belavados_Original_Card_Game_Folklore_Compendium(4).txt` (SHA-256 `76368c1505d86bcd2483ee13a00c9fe4fae5241cc6cd962ef78bd3cc5c226063`). Its systems describe a *different physical card game*, not Rise of Ruqorakai. It is an idea source only where the existing base lacked useful gear, creature, armor, consumable or spell concepts. The full card source is **not** copied into the shipped documentation: it must never be interpreted as a rules authority by a game loader.

This release contains **68 individual curated record conversions** in the JSON databases and `card_content_transfer_ledger.json`, with their source catalogue codes and source-use restrictions. Counts by category: armor=15, consumable=6, creature=12, gear=8, spell=11.

## May transfer as concepts

- Generic historical weapon geometries (card Armory W codes), coverage and materials (Armor A codes), fictional tools and restorative ideas (P/G codes), original creature ecology prompts (E codes), and general magic-effect themes from spell technique entries.
- Only after a Rise implementation record explicitly defines effort/current outcome, pressure, Breath/Aether/Focus/Vitality, mitigation, scene/beat duration, school rank, consent, witness consequences, copper value and appropriate technological context.
- Status remains **ADAPTED_CARD_SOURCE_NEW_GAME_DESIGN** or **NEW_FICTION_NOT_CANON**, not CANON or ATTESTED_INDEX. These are playable proposals, not established historical Belavadós facts.

## Must **not** transfer

- The card game's Confluence Engine, ring movement, three-axis H/C/A alignment, Cinder currency, hand/deck techniques, card rarity math, threat budgets, HP/Guard stats, deterministic damage/no-contact roll, party/turn assumptions, source's 31 classes/744 builds, or any card-specific race/faith/alignment mechanics.
- The source's arbitrary multi-era weapon unlock list as a claim of Classical availability. An Aza’ra variant with a historically unestablished real-world silhouette is a **fictional proposed artisan form**, requiring a world-lore review before canon promotion.
- Media-derived named characters or living Indigenous spiritual figures as generic collectable creatures, combat loot or automatic quest bosses.

## Example conversion

**Card Stonefin Lantern Toad (E009)** becomes a creature with **pressure 5, Vitality 19, absorb 1**, an exit based on fieldcraft and a safe environmental choice; it does not retain card Ring, HP, Guard, Cinder reward or tier. **Card Field Khopesh family (W001)** inspires a fictional Sicklehook Guardblade using the foundation's damage/handling/technique/durability model and copper, not the card's wound/contact triggers. **Card support potion P01.1** inspires an external salve applied through a care scene, using existing fictional ingredients, not a real medicinal instruction.
