# Arcane Dice Reliquary — Current Checks and Provincial Fieldwork (Pass 16)

## Authority and scope

This is a **new playable game-design extension** for *Rise of Ruqorakai*, not a rewrite of established Aza’raan historical canon. The rule source is `Combat_Rules.md`: one five-second fictional combat beat, effort = facet + trained focus + equipment edge + evidenced preparation + committed risk, and one token from the exact 12-token Current multiset `[-2,-2,-1,-1,-1,0,0,0,1,1,1,2]`. Margin = effort + Current - pressure. A failure cannot be repeated unchanged. The physical dice are an accessible 3D representation of an already committed Current, not an independent second randomizer.

## Dice equipment

All twenty user-supplied matte sets and the mixed set remain present at `assets/dice`, including d4, d6, d8, d10, d12, d20 and the d100 pair. The color scheme is equipped in the **complete original character sheet** as `character.sheetExtras.diceCollection`, can be changed during gameplay, and survives export/import. For all standard uncertain combat, hostile magic, school training, investigative, negotiation, defensive or skill actions that draw Current, the UI throws a 3D **d6 showing Current + 3**. The uncommon sixth face has no token equivalent, so it is never an eligible authoritative result. All seven die types remain rollable in the free tabletop toy without creating progress, loot, XP or a hidden additional check. Never force a physical roll as a timed action: the committed result is saved first.

## Field checks implemented in the game

| Approach | Facet and focus | Pressure | Costs and consequences |
|---|---|---|---|
| Investigate a mapped building | Reason + Inquiry | 6 | One source-indexed evidence lead on success; +1 Exposure on failure |
| Interview a recorded resident | Presence + Negotiation | 6 | Witness-specific trust +1 on success; never transfers private knowledge globally |
| Contest a person's claim | Resolve + Negotiation | 6 baseline | Both participants draw one Current in the same committed exchange; win if player effort + Current reaches max(6, 3 + foe Current + 3). Claim and response remain local |
| Resist an observed hazard (reactive saving check) | Resolve + Warding | 6 baseline | One-point Exposure reduction on success (if exposed), +1 Exposure on failure; does not magically cure unrelated conditions |
| Examine a magical trace | Attunement + one *actually trained* school | 7 | Costs 1 Aether; records a bounded observation on success, +1 Exposure on miss. A deity class does not confer a school rank |

The above pressures are initial proposed gameplay balancing values, not historically surveyed or canonically measured hazards. Effort and Current remain authoritative, and the game does not adopt a generic d20 saving-throw or Dungeons & Dragons advantage system.

### Advantage and disadvantage

- An evidenced **advantage** in a provincial conversation or contest grants **+1 preparation edge** when a prior resolved investigation concerns that NPC's actual home or workplace. It counts toward the existing `prep ≤ 2` cap. No extra token is drawn and no free advantage is awarded for clicking twice.
- An exposed character with `Exposure ≥ 3` has **disadvantage**, here **+1 pressure** for the provincial check. This does not change the seeded deck, school rank, alignment or opponent's awareness.
- If both apply, both changes are displayed and resolved, not silently cancelled or doubled.
- An **opposed/contested** check draws once for each side from the same deterministic deck. Both face values are recorded and replay from the saved state; neither participant receives an extra turn.
- A **saving check** is a bounded immediate resistance, not a cure-all. Existing condition treatments from `conditions.json` still apply; do not invent restorative powers from unrelated rolls.

## Provincial location and NPC connections

The 28 HTML dossiers retain their exact original compressed map payloads and IDs; each has a standalone **study journal** with six-day indexed schedules, observations, one-off field checks, and local quest *leads*. Dossier notes are explicitly independent of the main game save. No free money or quest completion can be claimed by clicking a dossier. Main-game Classical street interactions use `RR_FIELDPLAY.perform()` through the existing atomic `RR_BRIDGE.transact()` and record their successes or complications as `provincialFieldwork` and `provincialTrust`. Only the contacted NPC receives a witnessed memory; the Eight-Axis Covenant, faction standing and deity standing are not silently modified. Successful practice uses its stable event ID once.

The dossier's independent field checks show an illustrative untrained baseline (facet 3, skill 0) and are not substituted for the player's actual campaign facets. The main game uses the actual saved character facets, learned skills, Aether, resources, conditions and sealed Current deck.

## Test boundaries

Verify the old-save default dice set, all 21 finishes, all seven physical types, seeded Current preservation, the two-draw contested record, save/import rejection of malformed fields, the one-attempt restriction, the learned-school gate, Aether consumption, the 21-hour calendar rollover and no time travel beyond 276 CE. GPU WebGL tumbling and sound playback must be tested on a device where WebGL and autoplay permissions work; file:// navigation may be blocked in some automated sandboxes. Treat dynamic NPC schedules as game simulations rather than canon.
