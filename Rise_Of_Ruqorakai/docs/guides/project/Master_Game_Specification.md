# Revision notice — 23 November 2026

The revised school disciplines source and [Pass 29 integration guide](../magic/Pass_29_Revised_Disciplines_and_Archetypes.md) supersede older contradictory class/maintenance rules.

# Master specification and system graph

The main loop is **choose destination → gather sensory and social facts → select an approach → preview costs, pressure and plausible outcomes → commit → draw current when uncertain → apply consequences atomically → expose follow-up leads**. Leaving and returning preserves scene memory; the engine never rerolls a committed event by reloading. The player’s timeline, travel capability, location and resolved facts control available scenes. A character can refuse the political story, spend time in crafts and return to the main inquiry later; time-dependent local events continue.

### World state domains

| Domain | Writer | Required consequence |
| --- | --- | --- |
| Character | creation/progression | Facets, class and active/dormant path ranks, class trials/perks, character level/XP, school ranks, Focus, wounds, equipment, supplies. |
| Scene | solo engine | Seed, revealed facts, unresolved questions, exposure, stable choice IDs. |
| Narrative | authored quest reducer | Quest state, flags, provenance of clues, blocked routes, consequences. |
| NPC | NPC memory reducer | Known facts, suspicion, trust, goals, most recent witnessed act. |
| Alignment | qualified behavioral event reducer | Eight scores, exact bands, catalog ID and visible event ledger. |
| Reputation | witnessed social event reducer | Faction/NPC view; never computed by copying alignment. |
| Faith | voluntary character/worship event | Relationship to a named deity or temple; no default morality. |
| World chronology | calendar | Belavadós travel allowed only through 275 CE. |

### Component boundaries

The UI submits a choice ID and state revision to the deterministic rules engine. A quest reducer checks narrative gates; combat, dialogue and travel call the same effort/current primitive. A single transaction writes all affected domain events, then the UI renders an explanation and next choices. NPCs cannot learn private actions without a witness or leak event. Procedural encounters can decorate an authored situation but never fabricate a canonical history. Uncertain generator output is a proposed scene, never an unreviewed rule or historical fact.

### Design invariants

14 deity-domain classes, 70 catalogued role paths, maximum two concurrently selected archetypes and ten active paths, independent eleven-school training; no party or GM dependency; no mandatory in-world book to unlock any technique; no species-to-morality mapping; no forced faith association; no named post-276 Belavadós locale reachable in physical travel; no alignment-to-reputation conversion. Random event and loot generation cannot supply an otherwise gated clue required for a main quest. The 81 alignment lookup is exact; the other four axes affect invitations, presentation and consequences separately, not the name lookup.

## Class-state contract

Each state stores `selectedDeityArchetypeIds` (zero to two distinct class IDs) and `paths` containing learned or dormant classes, 70 independent available ranks, active/dormant path flags, purchased perk IDs, unspent perks, trials, retirements, XP and character level. Identity, alignment, faith and reputation are separately reduced. The current deck, not a new random class roll, resolves class actions. One coherent tactic per simultaneous beat; no double-casting from role titles.


## 2026-11-21 ancestry and playtime integration

One race/heritage choice grants two creation facet points and two rank-1 universal skill ranks; discretionary points become ten facets, two rank-1 universal skills and one distinct rank-2 skill. See `../character/Racial_Starting_Profiles.md`. Easiest school has +1 effort on learning checks only, no automatic casting. Target playtime is a projection rather than existing wired content: main 15–40h; with factions 50–120h; one-run available completion 200–275h; major replay outcomes 275–400+h. See `../progression/Projected_Game_Length_and_Content_Budget.md`.
