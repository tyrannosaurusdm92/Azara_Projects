# Revision notice — 23 November 2026

The revised school disciplines source and [Pass 29 integration guide](../magic/Pass_29_Revised_Disciplines_and_Archetypes.md) supersede older contradictory class/maintenance rules.

# Eight facets, four energy domains and layered advancement

Keep the **eight existing facets** and their exact formulas from `attributes.json`. At creation, two of the original twelve bonus facets are allocated by ancestry; ten remain discretionary, giving exactly the same total twenty. An action may legitimately use a different facet if the declared method warrants it. Every uncertain attempt shows `facet + trained focus + tool edge + preparation + committed risk + current − pressure`; it never replaces the current deck with an unseen class skill check.

| Domain | Range | Advancement and status |
| --- | --- | --- |
| Universal activity skills | 0–5 | `2 + current rank` distinct marks plus demonstration; repeat grinding gives none. |
| Eleven independent magic schools | 0–20 each | Two distinct marks per rank and demonstrated thresholds at 4/8/12/16/20. A class offers thematic affinity, not a school unlock. |
| Fourteen × five class paths | 0–20 each | Two distinct meaningful practice marks per rank; explicit practice trial for rank 1, further demonstrations at 5/10/15/20. Every role has distinct named milestone actions and finite-perk purchases. |
| Character level | starts 1; no campaign-wide final level cap specified | Advancement of a class path or school awards XP `4 × new rank`; mundane skill advancement awards `3 × new rank`, once per verified event; next level from level L requires `20 × (L+3)` additional XP. |
| Perk currency | 3 points at character creation | +1 general perk per level after 1; every fifth character level adds +1 specialist perk. Tier perks at role ranks 5/10/15/20 cost 1/1/2/2 (total 6 per role). Bank unused points. |
| Eight facets | start 1–4; eventual cap 6 | +1 to one facet after three *distinct* journey milestones and reflection. Do NOT grant the school document's proposed six-stat, two-points-per-level scheme on top of this. |

XP cannot be farmed by firing at empty air, self-healing at full Vitality, mass-crafting identical objects, toggling passive effects, resetting a scene or training one action across four separate tracks. One committed event awards at most one primary path/school/skill and two genuine supporting marks; only actual rank increases grant the stated character XP. Storing an earned event ID makes duplicate awards impossible after save reload. Tier rank changes of schools adjust casting focus only once per four ranks as already defined by the foundation.

## Pools (foundation scale, not imported large-pool values)

**Vitality = 18 + 3×Vigor + 2×Resolve**. **Breath (Stamina) = 5 + 2×Vigor + Finesse**. **Aether (Ether) = 4 + 2×Attunement + Resolve**. **Focus (psionics) = 4 + 2×Resolve + Awareness**. Carrying comfort = 8 + 3×Might + 2×Vigor. New Focus is a separate nonmagical concentration resource. Basic rank-1 psionics cost 2 Focus; no magical school modifiers are attached to ordinary psionic inference. The role data use this compatible small-pool scale rather than the reference's unintegrated 80+ HP proposals.

## Purchased perks and access

Rank qualifies a purchase; it does not automatically purchase it. Path rank 1 is learned by a class trial without a point. Rank 5 and 15 abilities are the universal role modifiers as adapted into this foundation. Rank 10 and 20 abilities are deity-specific, and rank 20 capstones require 2 points plus any quest/context condition. A purchased perk must be on an active path to function; a retired path keeps earned rank but not its active perks. No passive stacking exceeds three simultaneously equipped aura effects. The new author revision caps selected deity archetypes at TWO, and permits all five roles in either (ten active paths); the separate three-aura, one-tactic and resource limits remain binding.


**Racial start:** 2 fixed starting facet points, 10 free, all caps unchanged. Racial school learning affinity is +1 on practice effort (never a casting/attack or automatic rank bonus). See `Racial_Starting_Profiles.md`.
