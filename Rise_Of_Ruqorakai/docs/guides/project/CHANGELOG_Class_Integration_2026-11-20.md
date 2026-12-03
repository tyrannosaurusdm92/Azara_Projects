# Rise of Ruqorakai — foundation class integration release

## Author-directed changes

- **No longer classless:** added the explicitly specified **14 deity-domain class archetypes** and **70 independent rank 0–20 subclass paths**, with all five roles (Steelborn, Wildshot, Spellsword, Psionist, Etherist) for every class and **350 skill milestones** including rank 1/5/10/15/20 progression.
- Created **14 solo narrative class trials**, try-before-keep, noncombat options, unlimited multitradition training, optional dormancy/retirement quest with complete purchased perk refund and preserved rank progress.
- Integrated a character level, event-provenance XP and finite shared perk currency into the existing **eight-facet** foundation rather than silently importing the school's separately proposed six-stat, high-HP MMO scale. Added **Focus** as a separate Psionist pool; retained Vitality/Breath/Aether and all existing current-deck action resolution.
- Preserved the existing **eleven schools** and directional hostile-pressure +/-1 interactions; all school ranks remain independent. No class locking; no mandatory worship; no books, book quests or PvP.
- Added **68** filtered concept conversions from the separate card game: 16 weapons, 15 armors, 12 original creatures, 11 spells (one per school), 6 fictional consumables and 8 pieces of practical gear. Every converted record uses Rise-native JSON types, resources, currency and consent rules, not the card-game's Confluence Engine, classes, Cinder or three-axis alignment.
- Expanded JSON classes, abilities, trials, classwide features, integration contracts, source ledger, documentation, validation and migration example.
- Preserved 81 exact alignment profiles, eight-axis scoring fixtures, all 28 provinces, 163 settlements, 32 indexed deity identities, and the **276 CE** total loss of Belavadós.

## Explicitly unchanged / not imported

The existing 81 alignment labels and source catalogue bytes remain intact; ranks and schools already earned on an old save are not reinterpreted. Historical truth cannot be created from card folklore prompts. Card equipment entries use their source IDs solely for provenance, not as lore names or restrictions. Any real-world armor/weapon family beyond local historical attestation is a **proposed Aza'ra craft variant**, not a new fact of 213 CE.

## Review queue

- Confirm live pantheon conflicts labelled by the base source and date/timing of Anubriosh's fall; no guessed event date unlocks post-fall techniques.
- Validate resource scale (Focus + perk/XP), class capstones and once-per-scene passives against early and mature builds.
- Review new card-inspired creatures and fictional armory entries for ecological, cultural and era consistency before promotion to canon.
- Create actual UI and runtime behaviors from the supplied documentation/JSON; this deliverable is a **documentation and content package**, not a compiled playable game.
