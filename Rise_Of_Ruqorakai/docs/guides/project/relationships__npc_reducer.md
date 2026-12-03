# Deterministic world and NPC state reducer (PROPOSED)

Input: immutable event `E`, current save `S`, scope `settlementId`. Output: new save and event ledger.

```
assert E.eventId not in S.appliedEventIds
assert 0 <= E.minuteOfDay < 1260
assert E.locationId belongs to a known settlement or an explicitly proposed underwater stop
if E.kind == 'mind_link':
    assert every endpoint has a current explicit opt-in
    assert private recollections are not published by default
if E.kind == 'engine_use':
    assert E.energySource == 'Totoafi' and E.fuelAvailable >= E.fuelSpent
    assert E.dothwebiaCouplerOK and E.heatWithinRating
    subtract finite Totoafi fuel even on a failed Thundercoil shot
if E.kind == 'romance_or_poly_proposal':
    assert every affected adult can freely say no
    only active affirmative agreements update relationship permissions
for affected in E.actors + E.directWitnesses:
    evaluate actual access, attendance, needs, goals and independent interpretation
    append memory with testimony source and confidence, never omniscience
propagate public announcements through publications, routes and real meetings
update item stocks, wages, household and property legal state in integer Tzorbania
run contextual consequences without changing 276 CE fixed chronology
append E and increment revision, then autosave exactly once
```

A nonwitness can learn a statement later, but their memory must say *who told them* and how reliable it seemed. A correction is a new dated event. Do not delete a once-public false allegation from the historical record; mark it as refuted and distribute the correction.

## Two worked branches

**Route safety.** A skyship mechanic warns about excess lift load. If the player checks manifest, the crew may delay, spending wages and preserving safety. If they conceal it, later inspectors can find mismatch, but only when an actual inspection or accident generates evidence. In either case the ship consumes Totoafi during powered flight. This preserves material consequences rather than a simple good/evil score.

**Household and relation.** Three consenting adult partners discuss a shared home. One requests a separate room and weekly private time. The relationship can proceed if all involved freely agree to workable housing and budget arrangements. A refusal leaves the relationship proposal closed without globally lowering affection. A child already in the household has separate care, privacy and schooling records, never an automatically 'acquired' dependent from romance.
