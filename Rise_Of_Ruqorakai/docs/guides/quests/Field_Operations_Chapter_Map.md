# Pass 7 Field Operations — player-facing design and developer notes

The Field Operations journal adds twelve local fictional cases to the eight existing main chapters. Each case asks a real question about powerful institutions, limited knowledge, consent, and who bears the cost of accelerated progress. Support, resistance and independent oversight are distinct from moral alignment; there is no universal good/evil class or ancestry mechanic.

## Public operations

| Mission | Indexed settlement | Main chapters required |
|---|---|---:|
| The Floodbank Watch | Drakesylva, Aelvanyr | 0 |
| The Salt Road Charter | Elarvess, Aelvanyr | 0 |
| Lantern Ward | Elarithen, Aelwynora | 1 |
| The Shoreline Lights | Lorangriel, El'dravire Riverrealm | 2 |

## Dominion service

| Mission | Indexed settlement | Main chapters required |
|---|---|---:|
| The Glass Coil | Drakesylva | 1 |
| The Trial Ledger | Vaelunthir | 2 |
| The Patent Harbor | Gildri | 4 |

## Opposition

| Mission | Indexed settlement | Main chapters required |
|---|---|---:|
| The Hidden Crossing | Rootmere | 1 |
| The Ash Printers | Loxvire | 2 |
| The Quiet Strike | Grimvald | 5 |

## Independent oversight

| Mission | Indexed settlement | Main chapters required |
|---|---|---:|
| Seven Seals | Elarithen | 1 |
| The Common Measure | Merrinthal | 4 |

## Procedure and consequences

1. Begin the journey or resume a save. The full character sheet reflects existing and later actions, no manual duplication required.
2. Select **Field Operations** in the journal. You can preview unavailable cases. The authored incident location is a source-indexed settlement; travel there through the existing Atlas before attempting a case, and finish or defer an active encounter elsewhere.
3. At the site, choose one method of investigation. The established Effort / Current pressure system resolves the attempt; partial evidence survives a failure. The result consumes one Breath. The diagnostic questions in four cases are optional, untimed, and allow asking a worker for help.
4. Make one public or witnessed consequential choice. The action may affect faction standing and qualified Covenant evidence once, with rationale and witness. A class, an inherited species or a repeated interaction does not change alignment.
5. Choose a final duty (care for people or preserve accountable records). Finish with a recorded milestone, separate from any claim about historical survival.
6. Return at any time to inspect resolved choices, witnesses, faction standing, and personal history in the character sheet or event ledger.

Every operation is source-status `NEW_GAME_FICTION_NOT_CANON` and appears as such in developer data, not as a historic fact to players. Data IDs and in-game settlement names are checked against `sheet_world_rebalanced.json`. Original quest IDs are preserved; mission IDs begin with `operation-` and do not collide. An optional `operations` map extends v2.0 saves without changing the schema version. Older saves load without this field; new saves validate mission IDs and phase order.

## Test contract

- Phase transitions must be 0 → 1 → 2 → 3 with one permanent history record per stage.
- A witnessed action has its own traceable reason and a stable Covenant ledger ID; no repeat award is possible.
- Evidence checks use the existing seeded 12-token deck, not D&D dice or a secretly fixed win/loss.
- A wrong puzzle selection costs Exposure only once; assistance is always available, and puzzles never block the main story.
- Mission access requires valid story stance/chapter, a matching indexed settlement, no active encounter and pre-276 time. A final 275 CE day cannot be advanced into an invalid 276 CE living settlement.
- Finishing a case is a new milestone; travel/quest save and import preserve all records without reroll.
- Completed game allows reviewing operations but does not allow further physical actions or additional rewards.
