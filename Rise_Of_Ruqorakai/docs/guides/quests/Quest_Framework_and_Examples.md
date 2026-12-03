# Quest states, clue graph and authored branches

Eight initial proposed quests span investigation, character, political, social and historical play. `quests.json` records each hook, approaches, endings, required clue IDs, faction, world flags and a fail-forward rule. The state sequence is `unseen → offered → active → complicated/resolved/deferred`; revisiting a deferred quest checks the world calendar and access again. A quest can end without a victory: a disputed result may leave a truthful open thread and an NPC who will pursue their own goal. Main quests are not mandatory for exploratory play and none rewrites fixed history.

| Quest | Type | Setting | Approaches | Endings | Clue IDs |
| --- | --- | --- | --- | --- | --- |
| Measured River | investigation | 213 CE floodbank | 3 | 3 | dam_report, worker_testimony |
| Passage Without Names | character | river crossing | 3 | 3 | traveler_consent, registry_rule |
| The Three Seals | political | market registry | 3 | 3 | seal_provenance, owner_consent |
| Sparks Beneath the Rail | engineering | rail undercroft | 3 | 3 | fault_pattern, nest_location |
| Name on the Wind | historical | archive depot | 3 | 3 | copy_status, witness_permission |
| A Place at the Table | social | sanctuary house | 3 | 3 | store_count, household_needs |
| The Warrant of Smoke | main | border office | 4 | 3 | charter_clause, relief_need |
| What the Map Omits | main | multi-province | 3 | 3 | zephonarai_record, route_uncertainty |

**Worked branch: Measured River.** Entry requires reaching a pre-276 living crossing. Nera asks for a repair decision. Evidence nodes are damaged brace, worker testimony and Dominion instrument reading; at least one can be obtained even after a failed check. The player may publish independent measurements, accept a repair under public oversight or defer the construction and seek another engineer. Publishing a false number risks future collapse and trust; sharing an accurate number can protect people even if it embarrasses an ally. A failed inquiry adds one credible concern and a new way to corroborate it. Local crossing access updates, NPC memories update only for witnesses, and any Eight-Axis event needs a particular voluntary act with an explanation. No branch protects the entire continent from the known 276 event.

**Worked branch: Passage Without Names.** The ferryperson knows a permit rule; the traveler’s private identity is held in a separate knowledge field and never leaks from a quest completion flag. A lawful appeal, consenting unregistered route or negotiated anonymity each has distinct time and witness consequences. If the player betrays a promise, Honor may change when the betrayal is contextualized; the public registry gains the name only if the player actually reports it. A quest ending may be a safely deferred crossing, not a forced binary rescue/failure.

Quest types supported by the engine include main, side, character, faction, exploration, supernatural, investigation, hidden, treasure, political, repeatable and consequence-driven. Repeatables are limited to supplies and practice; they do not farm alignment, unique clue IDs or rare relics.

**Class trial quests** (`class_trials.json`) are a separate layer of 14 tutorials/mentored decisions and retirement paths; they never require an item book, mandatory worship or a fixed alignment, and their setting must pass year/province/settlement gates. Main quest clues must remain discoverable without any one deity class.
