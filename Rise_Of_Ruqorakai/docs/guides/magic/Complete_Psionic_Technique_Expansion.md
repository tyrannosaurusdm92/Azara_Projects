# Complete psionic discipline expansion — telekinesis, telepathy, pattern psionics
**Edition:** 21 November 2026 · **Documentation and implementation data, not a playable feature.** This guide extends the source pack's 43 techniques with 36 newly designed techniques, for **79** total. Source-derived prior effects remain; new ones are marked by `sourceStatus` in JSON. These are original Aza’ran systems rather than copied TES spells.

## Governing resolution

The shared 12-current multiset is `[-2,-2,-1,-1,-1,0,0,0,1,1,1,2]`. One simultaneous coherent tactic per five-second combat beat; an identical failure cannot be rerolled. Effort = chosen facet + `floor(disciplineRank/4)` + tool edge (0–2) + preparation (0–2) + paid risk (0–2), then `margin = effort + current − pressure`. Telekinesis uses **Reason**, telepathy **Resolve**, and pattern psionics **Awareness** unless a record overrides. Paid risk consumes Breath; the technique itself spends Focus even on a miss. Focus max is `4 + 2×Resolve + Awareness`. The normal success margin is ≥0 and decisive is ≥6.

**Geometry:** point, line, cone, ring, sphere, path, aura and network/link have their ordinary bounded geometric meanings. A radius is not omniscient line of sight. Walls block unless a record names an exception. Targets on the boundary count; one current token applies to all occupants for an area use, but *each unwilling defender still checks independently*. The technique's own smaller target cap overrides any default. Friendly characters do not automatically gain immunity to hostile effects.

**Innate heritage vs learned rank:** Every Aza’raan has Uxrowoiye-descended subtle telekinetic/psionic capacity by birth. This never grants fuel to Thundercoils, intrusion into minds, advanced trained tier, full flight, or a free class. Documented descendants follow their approved inheritance record. Other species may learn listed rank-0 work through introductory practice. Focus, Aether, Breath and physical Totoafi fuel remain distinct.

**Consent:** No target's missing ward is consent. Willing network endpoints may leave at any time. Psychic ability cannot coerce relationships, contraception/reproduction, romance, testimony, identity or specific thought disclosure. Any named relation in an effect can only be chosen by the actual consenting mind.

**Cross-system tacticals:** Telekinetic hold can stabilize a real engineering task, never permanently replace bolts; a mental witness relay can convey volunteered observations, never prove them true; a psionic test can inspect the sign of Totoafi activity, never replenish the cell. A helpful technique can replace one preparation/tool bonus when grounded, but cannot inflate capped terms through arbitrary stacking.

## Training pathway

Rank 0 is discovery; 4 is applied geometry; 8 is layered obstacles; 12 is regional teamwork; 16 is master-level control. Rank 20 is refined reliability, not unlimited magnitude. A rank increase requires consequential practice and a witnessed scene challenge; neither a lore book nor self-targeting an empty room repeatedly raises rank. Masters who advance can pick one **specific** improvement (duration, target cap or extra clue) only where documented. No growth choice automatically increases all area, power and duration simultaneously.

## Telekinetic — movement, physical arrangement and rescue

### Chalk-Carousel — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** ring 1–2 m radius, unattended chalk pebbles only. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Rotate up to three harmless mineral markers to indicate an observed route; +1 Navigation to reconstruct it. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Object anchoring pressure 5–7.

**Use and consequence.** In combat: Rotate up to three harmless mineral markers to indicate an observed route; +1 Navigation to reconstruct it. During exploration, testimony or a civic task: Recreate an engineer's survey diagram on a floor. On a decisive margin ≥6: Preserve a second route as a contrasting pattern.

**Counterplay and hard boundary.** Swept or weighted markers. Not hostile projectile damage. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Dewstep — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** self + 1 m footprint. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Reduce fall or landing impact by 2, or cross a one-meter discontinuity with solid takeoff. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** No target resistance; environmental pressure only for dangerous drops.

**Use and consequence.** In combat: Reduce fall or landing impact by 2, or cross a one-meter discontinuity with solid takeoff. During exploration, testimony or a civic task: Reach a low ledge without climbing gear. On a decisive margin ≥6: Carry one small willing companion.

**Counterplay and hard boundary.** Harsh crosswind or an unstable launch surface. Does not confer free flight or ignore a lethal fall. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Lantern-Cradle — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** point, one lit lantern within 3 m. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Stabilize a swinging light without moving its fuel; illuminate a mapped clue without risking a flame spill. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Contest the keeper's Might if held.

**Use and consequence.** In combat: Stabilize a swinging light without moving its fuel; illuminate a mapped clue without risking a flame spill. During exploration, testimony or a civic task: Read writing on a moving ferry while holding its lamp steady. On a decisive margin ≥6: Stabilize two nearby lanterns within one arm-span.

**Counterplay and hard boundary.** Opaque barriers or a secured mount. Cannot extinguish or ignite flames; does not provide a second action. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Palm of Stillwater — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** point / one unattended item ≤1 kg. **Duration:** instant. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Float, turn or catch an unattended item without impact damage. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Object held by another: opposed Might or ward pressure.

**Use and consequence.** In combat: Float, turn or catch an unattended item without impact damage. During exploration, testimony or a civic task: Retrieve a dropped key or move a paper beneath a closed grate. On a decisive margin ≥6: Guide a second item that fits in one palm.

**Counterplay and hard boundary.** Break line of perception; secure object. Never disarms a creature without opposed contact. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Reed-Suture — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** line 3 m long and 0.5 m wide along loose reeds. **Duration:** 1 beat. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Bend detached reeds into a temporary visual screen; one ally receives +1 Stealth against a single watcher. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** A watcher can contest with Awareness.

**Use and consequence.** In combat: Bend detached reeds into a temporary visual screen; one ally receives +1 Stealth against a single watcher. During exploration, testimony or a civic task: Mask a temporary repair camp beside a waterway. On a decisive margin ≥6: Screen persists one more beat.

**Counterplay and hard boundary.** Clear wind or absence of detached reeds. No cover against heavy projectiles and no living plant control. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Seam-Gather — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** touch. **Exact area:** contiguous seam ≤1 m. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Draw separated edges together without welding; temporary alignment gives +1 tool edge to a repair. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Physical obstruction uses crafted-object pressure 5–9.

**Use and consequence.** In combat: Draw separated edges together without welding; temporary alignment gives +1 tool edge to a repair. During exploration, testimony or a civic task: Set a broken gear tooth in place while a smith fits a pin. On a decisive margin ≥6: Hold alignment through the scene at +1 Focus.

**Counterplay and hard boundary.** Brace or interrupt the alignment. Cannot replace crafting, fasteners or load-bearing repair. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Cairn Unthread — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** line / 6 m × 1 m. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Pull loose stones from one blocked line, reducing blockage pressure by 2; loose targets in line face 2 impact. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Finesse stance + cover; sturdy masonry immune.

**Use and consequence.** In combat: Pull loose stones from one blocked line, reducing blockage pressure by 2; loose targets in line face 2 impact. During exploration, testimony or a civic task: Clear rubble after a road collapse. On a decisive margin ≥6: Also reveal one trapped seam.

**Counterplay and hard boundary.** Anchor debris or step out of the line. Cannot topple foundations or affect fused stone. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Cistern-Eddy — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** cylinder 2 m radius by 1 m high, open liquid surface. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Spiral existing water to expose one hidden submerged obstruction; reduce local crossing pressure by 1. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Heavy anchored obstacle uses pressure 8.

**Use and consequence.** In combat: Spiral existing water to expose one hidden submerged obstruction; reduce local crossing pressure by 1. During exploration, testimony or a civic task: Diagnose a blocked public pump without draining it. On a decisive margin ≥6: Identify an additional submerged inlet.

**Counterplay and hard boundary.** Dry vessel or covered liquid. Cannot raise a flood, remove contamination or create water. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Counterweight Vow — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** two visible objects within 4 m, combined mass ≤25 kg. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Trade one object's downward motion for the other's small upward shift; +1 Engineering on a real hoist repair. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Object constraints and active handhold may oppose.

**Use and consequence.** In combat: Trade one object's downward motion for the other's small upward shift; +1 Engineering on a real hoist repair. During exploration, testimony or a civic task: Free a jammed floodgate with a verified counterweight. On a decisive margin ≥6: Extend to three beats with sustained concentration.

**Counterplay and hard boundary.** Remove one fulcrum or lock both objects. Movement conserves a bounded load; no net energy creation. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Hearth-Sheath — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** aura / 1 m radius. **Duration:** two beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Deflect harmless splinters and reduce one incoming physical impact by 2 for each protected consenting ally (max 3). Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** No hostile contact; effects do not stack with another Hearth-Sheath.

**Use and consequence.** In combat: Deflect harmless splinters and reduce one incoming physical impact by 2 for each protected consenting ally (max 3). During exploration, testimony or a civic task: Escort evacuees through windblown glass. On a decisive margin ≥6: Protect 4 allies instead of 3.

**Counterplay and hard boundary.** Sustained pressure costs the caster another 1 Focus next beat. Cannot block vacuum, gas or an unseen siege strike. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Knotfall — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** sphere / 2 m radius. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Compress loose material into a soft binding ring; up to two targets are hindered (-1 movement effort) for 1 beat. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Defenders use Finesse; one contact check per target from same shared current.

**Use and consequence.** In combat: Compress loose material into a soft binding ring; up to two targets are hindered (-1 movement effort) for 1 beat. During exploration, testimony or a civic task: Hold sacks closed while a storm passes. On a decisive margin ≥6: Extend to 3 targets, same maximum radius.

**Counterplay and hard boundary.** Move onto dry bare ground or slice the loose loop. Not suffocation; no immobilization without authored material. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Ribbon Traverse — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** path / 8 m × 1 m. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Unroll a floating handrail from anchored objects; willing travelers have +1 navigation/footwork effort. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Hazard pressure 6–10; no hostile check.

**Use and consequence.** In combat: Unroll a floating handrail from anchored objects; willing travelers have +1 navigation/footwork effort. During exploration, testimony or a civic task: Create an accessible route over a shallow gully. On a decisive margin ≥6: Support two paths for 4 m each.

**Counterplay and hard boundary.** Sever first and last anchor. Not a self-powered bridge; total mass cap 150 kg. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Thread-Loom Brake — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** line 6 m by 1 m between two visible anchor points. **Duration:** 1 beat. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Redirect a falling loose panel away from one occupied square; reduce impact to that occupant by 3. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Opposed load pressure 6–11.

**Use and consequence.** In combat: Redirect a falling loose panel away from one occupied square; reduce impact to that occupant by 3. During exploration, testimony or a civic task: Shield a work crew during a warehouse collapse. On a decisive margin ≥6: Protect a second occupant in the same line.

**Counterplay and hard boundary.** Anchors cut; mass beyond 40 kg. No arrest of an entire building or free levitation. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Glass-Needle Reprise — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** point, one cracked pane ≤2 m² within 5 m. **Duration:** 3 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Temporarily align glass shards for safe measurement; +2 Inquiry to trace direction of a break. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Opposed by active vibration at pressure 8.

**Use and consequence.** In combat: Temporarily align glass shards for safe measurement; +2 Inquiry to trace direction of a break. During exploration, testimony or a civic task: Reconstruct a crime scene without manufacturing false evidence. On a decisive margin ≥6: Preserve a transferable traced outline.

**Counterplay and hard boundary.** Repeated impacts or moved frame. Does not restore material strength or reverse history. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Hammerless Refrain — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** cone / 5 m length, 60°. **Duration:** instant. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Tap up to four hard objects in a wave; targets take 3 impact or doors/catches gain a breaching clue. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Defenders choose Finesse; warded mechanisms defend with ward pressure.

**Use and consequence.** In combat: Tap up to four hard objects in a wave; targets take 3 impact or doors/catches gain a breaching clue. During exploration, testimony or a civic task: Dislodge four bells during an alarm test. On a decisive margin ≥6: Reduce one object’s pressure by 2 instead of extra damage.

**Counterplay and hard boundary.** Soft padding, distance, or resilient joint. Cannot target organs or bypass armor/ward. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Hollow Vault — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** sphere / 3 m radius. **Duration:** three beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Raise floating protective gaps around up to four willing creatures; first physical contact against each loses 3 impact. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Contact uses ordinary physical check; no free counterattack.

**Use and consequence.** In combat: Raise floating protective gaps around up to four willing creatures; first physical contact against each loses 3 impact. During exploration, testimony or a civic task: Keep books above floodwater for three beats. On a decisive margin ≥6: Increase duration by one beat, not size.

**Counterplay and hard boundary.** Wide-area heat or pressure from outside the shell. Not airtight; people can leave at any time. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Mooring-Loop — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** path 10 m, 1 m wide, along existing rope. **Duration:** one scene. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Transfer low-amplitude tension along a line; secure a raft's orientation; one navigation obstacle pressure -2. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Rope integrity pressure 8–11.

**Use and consequence.** In combat: Transfer low-amplitude tension along a line; secure a raft's orientation; one navigation obstacle pressure -2. During exploration, testimony or a civic task: Steady a public rescue ferry at a crowded landing. On a decisive margin ≥6: Two rafts can share the same anchor within capacity.

**Counterplay and hard boundary.** Cut rope or sever anchor. Cannot tow a ship or hold against an impossible current. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Weight-Relay — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** line / 10 m × 1 m. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Shift at most 250 kg of unsecured load along the line by 2 m with visible momentum; unwilling occupant may brace. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Might or footing plus cover; pressure of load 8.

**Use and consequence.** In combat: Shift at most 250 kg of unsecured load along the line by 2 m with visible momentum; unwilling occupant may brace. During exploration, testimony or a civic task: Move a flooded wagon axle from a rut. On a decisive margin ≥6: Redirect the load sideways at line’s end by 1 m.

**Counterplay and hard boundary.** Anchor, brake or split the load. No crushing an unsuspecting restrained target; caps speed to walking pace. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Window of Cradled Dust — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** cone 60 degrees, 6 m length, suspended dust. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Part drifting particulate so a visible route can be judged; two allies gain +1 Awareness for one hazard. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Unwilling occupant not moved; environment pressure 7.

**Use and consequence.** In combat: Part drifting particulate so a visible route can be judged; two allies gain +1 Awareness for one hazard. During exploration, testimony or a civic task: Locate a child in dusty rubble without displacing debris. On a decisive margin ≥6: Show one hidden air leak.

**Counterplay and hard boundary.** Hard crosswind or dense solid smoke. Not breathable air generation or smothering enemies. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Ballast-Answer — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** one load ≤100 kg within 6 m plus visible firm anchor. **Duration:** 1 beat. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Redirect load vector to a preexisting bearing; prevent one immediate machinery buckle and expose its faulty support. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Engineering/Reason vs pressure 10–13.

**Use and consequence.** In combat: Redirect load vector to a preexisting bearing; prevent one immediate machinery buckle and expose its faulty support. During exploration, testimony or a civic task: Avert crane failure during an evacuation. On a decisive margin ≥6: Preserve the load through a second beat at +1 Focus.

**Counterplay and hard boundary.** Weak anchor or obscured support. No permanent repair or weight cancellation. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Falling-Name Net — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** sphere / 5 m radius. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Catch up to six falling people or unsecured objects; reduce each fall impact by 5 if caster perceives descent. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** No hostile contact; environmental pressure 10 for complex multi-catch.

**Use and consequence.** In combat: Catch up to six falling people or unsecured objects; reduce each fall impact by 5 if caster perceives descent. During exploration, testimony or a civic task: Catch workers during scaffolding collapse. On a decisive margin ≥6: Carry 2 extra unsecured items under 15 kg.

**Counterplay and hard boundary.** Obstruct awareness, separate fall zones. Fails on a collapse too massive to physically route around. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Harbor-Quilt — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** sphere radius 3 m, loose floating debris only. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Arrange loose nonliving debris into a visible temporary perimeter; reduce one incoming scattered physical impact by 2 for up to 3 occupants. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Debris weight pressure 10; hostile occupants resist individual reach.

**Use and consequence.** In combat: Arrange loose nonliving debris into a visible temporary perimeter; reduce one incoming scattered physical impact by 2 for up to 3 occupants. During exploration, testimony or a civic task: Keep rescue swimmers visible on an unsafe pier. On a decisive margin ≥6: Perimeter spans radius 4 m, no extra victims.

**Counterplay and hard boundary.** Remove flotation, target with heavy strike. Not a complete ward; debris remains hazardous. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Spindle Reversal — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** cone / 8 m length, 90°. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Reverse momentum of incoming loose missiles, lowering each of up to four missile contacts by 4; no automatic retaliation. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Attackers still resolve own contacts; ability applies after contact.

**Use and consequence.** In combat: Reverse momentum of incoming loose missiles, lowering each of up to four missile contacts by 4; no automatic retaliation. During exploration, testimony or a civic task: Protect a caravan from wind-blown stones. On a decisive margin ≥6: Send one nonliving missile harmlessly to an empty square.

**Counterplay and hard boundary.** Slow, fixed hazard or continuous stream. Cannot reverse living beings or negate summoned area heat. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Archive of Returning Stones — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** path 15 m, 2 m wide, ≤10 unfastened stones. **Duration:** 3 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Guide stones back to individually recorded positions; restore a temporary footpath and reveal which stones do not fit. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Pressure 11–13 for large terrain; hostile targets checked separately.

**Use and consequence.** In combat: Guide stones back to individually recorded positions; restore a temporary footpath and reveal which stones do not fit. During exploration, testimony or a civic task: Rebuild a historical mosaic for a puzzle without inventing records. On a decisive margin ≥6: Two branches of 7 m each.

**Counterplay and hard boundary.** Missing fragments, artificial cement or moving floor. No mass landforming, crushing or permanent restoration. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Axis of Patience — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** ring / radius 6 m, width 1 m. **Duration:** three beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Hold a movable barricade ring of loose mass; entering hostile units incur +2 movement pressure and up to 3 impact if forcing through. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Finesse stance or Vigor bracing.

**Use and consequence.** In combat: Hold a movable barricade ring of loose mass; entering hostile units incur +2 movement pressure and up to 3 impact if forcing through. During exploration, testimony or a civic task: Ring protects a temporary evacuation refuge. On a decisive margin ≥6: Shift ring center up to 3 m once.

**Counterplay and hard boundary.** Leave ring, dispel anchors or disrupt concentration. Always leaves visible exits; cannot create a prison of unwilling noncombatants. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Unwritten Scaffold — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** path / 15 m × 2 m. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Suspend anchored, visible platforms supporting 5 willing people at walking pace; each anchor must exist before activation. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Architectural pressure 12 if anchors compromised.

**Use and consequence.** In combat: Suspend anchored, visible platforms supporting 5 willing people at walking pace; each anchor must exist before activation. During exploration, testimony or a civic task: Bridge a crumbling canal during evacuation. On a decisive margin ≥6: Support a wheelchair-compatible ramp with 1:12 slope if geometry permits.

**Counterplay and hard boundary.** Cut a support anchor or overload. Never creates material or ignores maximum slope or load. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.


## Telepathic — voluntary communication and attributed witnesses

### Courtesy-Bell — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** network, two explicitly consenting minds within near. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Exchange an agreed nonverbal attention signal, no words or private thoughts. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Target may refuse before or during link.

**Use and consequence.** In combat: Exchange an agreed nonverbal attention signal, no words or private thoughts. During exploration, testimony or a civic task: Coordinate a repair while ordinary sound is dangerous. On a decisive margin ≥6: Include one additional consenting mind for the signal.

**Counterplay and hard boundary.** Withdraw consent, mental ward. No hidden emotional reading or automatic truth. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Feeling-Weather — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** point / one mind. **Duration:** instant. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Detect broad emotional tone (unease, calm, urgency) when target consents, without identifying a cause. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Unwilling targets yield only observable surface clues, not reading.

**Use and consequence.** In combat: Detect broad emotional tone (unease, calm, urgency) when target consents, without identifying a cause. During exploration, testimony or a civic task: Check a distressed ally’s immediate comfort needs. On a decisive margin ≥6: Differentiate two broad simultaneous feelings.

**Counterplay and hard boundary.** Emotion-sheathing ward or withdrawn consent. Never produces a truth detector, diagnosis or motive. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Kindred Beacon — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** path, 8 m of mutually known route. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** A consenting partner receives the sender's declared 'safe / blocked / return' symbol. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Recipient must be reachable by existing link.

**Use and consequence.** In combat: A consenting partner receives the sender's declared 'safe / blocked / return' symbol. During exploration, testimony or a civic task: Guide a lost companion through a crowded station. On a decisive margin ≥6: Leave a fourth pre-agreed waypoint symbol.

**Counterplay and hard boundary.** Solid ward boundary, deliberate disconnect. No location tracking without an explicit active exchange. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Memory Landmark — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** self / one recalled event. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Stabilize one personally experienced sensory detail for accurate recounting. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Self only; reality check may still show memory error.

**Use and consequence.** In combat: Stabilize one personally experienced sensory detail for accurate recounting. During exploration, testimony or a civic task: Remember the sound of a mechanical fault. On a decisive margin ≥6: Store a second sensory detail.

**Counterplay and hard boundary.** Conflicting evidence prompts revision. No creation of new historical facts. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Open-Thought Tap — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** link / one consenting mind. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Exchange a short intentional word, image or yes/no signal with a willing participant. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Willing opt-in; no resisted intrusion.

**Use and consequence.** In combat: Exchange a short intentional word, image or yes/no signal with a willing participant. During exploration, testimony or a civic task: Coordinate in silent fog. On a decisive margin ≥6: Include one second consenting receiver at +1 Focus.

**Counterplay and hard boundary.** Receiver closes link instantly; distance or ward blocks it. Cannot scan private thoughts, memories or intentions. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Unspoken Pause — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** point, one consenting mind within reach. **Duration:** 1 beat. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Share a chosen request to stop speaking without revealing a reason; +1 Negotiation for agreeing on a safe break. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** No roll against the addressee.

**Use and consequence.** In combat: Share a chosen request to stop speaking without revealing a reason; +1 Negotiation for agreeing on a safe break. During exploration, testimony or a civic task: De-escalate a noisy council hearing. On a decisive margin ≥6: Send the same pause symbol back to sender.

**Counterplay and hard boundary.** Reject message or break linked attention. Cannot impose silence or inhibit speech. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Harbor of Names — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** two linked consenting minds within scene. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Send an intentional name-pronunciation pattern to help distinguish similarly named people. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** No contact without active consent.

**Use and consequence.** In combat: Send an intentional name-pronunciation pattern to help distinguish similarly named people. During exploration, testimony or a civic task: Avoid mistaken identity in a border register. On a decisive margin ≥6: Include one place-name along with the person-name.

**Counterplay and hard boundary.** Sever mental channel, unfamiliar sound. Not a memory rewrite or impersonation technique. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Hesitation Lantern — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** cone / 6 m length, 60°. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Project a conspicuous nonverbal pause cue; hostile sentient targets choose whether to hesitate, resisting automatic hindrance. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Resolve + mental ward for up to 3 targets.

**Use and consequence.** In combat: Project a conspicuous nonverbal pause cue; hostile sentient targets choose whether to hesitate, resisting automatic hindrance. During exploration, testimony or a civic task: Buy a conversational beat to offer a ceasefire. On a decisive margin ≥6: Affected target hears a clear word equivalent instead of vague cue.

**Counterplay and hard boundary.** Declare intent, leave cone or oppose with grounding. Cannot force agreement or replace consent. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Resonant Tact — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** aura radius 3 m around consenting conversation. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Signal speaking order and interruption cues; reduce one cross-talk social pressure by 1. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Social opposition is ordinary conversation, not mind override.

**Use and consequence.** In combat: Signal speaking order and interruption cues; reduce one cross-talk social pressure by 1. During exploration, testimony or a civic task: Help multilingual households plan repairs. On a decisive margin ≥6: Extend cue to 5 m with clear sightlines.

**Counterplay and hard boundary.** Noise, refusal, independent agenda. Cannot cause agreement or affection. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Shared Horizon — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** link / two consenting minds. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Synchronize deliberate route landmarks; each gains +1 navigation on same journey segment. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Opt-in; adverse environmental pressure applies normally.

**Use and consequence.** In combat: Synchronize deliberate route landmarks; each gains +1 navigation on same journey segment. During exploration, testimony or a civic task: Guide a low-vision traveler by agreed terrain features. On a decisive margin ≥6: Share a third landmark.

**Counterplay and hard boundary.** Disagreement terminates bonus until map clarified. Not full remote sight or mind control. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Thread Between Doors — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** link / up to three consenting minds. **Duration:** three beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Create a two-way relay of short deliberate messages across line-blocked rooms. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Each endpoint must consent and be within 20 m.

**Use and consequence.** In combat: Create a two-way relay of short deliberate messages across line-blocked rooms. During exploration, testimony or a civic task: Coordinate three separated rescue teams. On a decisive margin ≥6: Increase to four consenting minds.

**Counterplay and hard boundary.** Receiver can leave; anti-link seals interrupt. Not encrypted against an explicitly attuned counter-listener. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Willing Witness — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** sphere / 3 m radius. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Two to four consenting participants can share a chosen sensory memory fragment for comparison. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Opt-in separately for each fragment; no involuntary contact.

**Use and consequence.** In combat: Two to four consenting participants can share a chosen sensory memory fragment for comparison. During exploration, testimony or a civic task: Reconstruct sequence of a storm signal. On a decisive margin ≥6: Include one more willing participant.

**Counterplay and hard boundary.** Any participant revokes immediately. No alteration, extraction or storage of private memory. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Witness-Thread — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** network, 3 consenting endpoints within 6 m. **Duration:** one scene. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Share a jointly drafted brief observation label that each person can attribute to a named witness. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Nobody's memories are read; only chosen testimony transmitted.

**Use and consequence.** In combat: Share a jointly drafted brief observation label that each person can attribute to a named witness. During exploration, testimony or a civic task: Preserve witnesses' accounts while an investigator writes notes. On a decisive margin ≥6: Add a fourth participant at +1 Focus.

**Counterplay and hard boundary.** Any participant withdraws or closes link. Does not establish factual truth or compel testimony. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Compassion Relay — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** 3 consenting minds within 10 m. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Let one person intentionally describe a need and two helpers hear the same bounded message; +1 Care on a cooperative follow-up. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Participants can edit/decline participation.

**Use and consequence.** In combat: Let one person intentionally describe a need and two helpers hear the same bounded message; +1 Care on a cooperative follow-up. During exploration, testimony or a civic task: Coordinate volunteer aid across a flood shelter. On a decisive margin ≥6: Sustain 3 beats with +1 Focus.

**Counterplay and hard boundary.** Remove mental link or refuse message. Cannot transmit unspoken trauma or pain without opt-in. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Dialect Bridge — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** link / two consenting minds. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Map up to 20 actively offered concepts between differing spoken languages; imperfect symbols remain marked. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Both participants willing; pressure 8 for alien metaphors.

**Use and consequence.** In combat: Map up to 20 actively offered concepts between differing spoken languages; imperfect symbols remain marked. During exploration, testimony or a civic task: Translate a local warning without a dictionary. On a decisive margin ≥6: Map ten additional concrete concepts.

**Counterplay and hard boundary.** Withhold a concept or end link. Does not auto-decode ancient Aza’raan or private secrets. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### False-Note Bell — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** cone / 8 m length, 60°. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Detect a deliberate intrusive psychic signal in the cone and give up to four allies +2 defense pressure against it. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Signal opposes Awareness + Resolve; privacy still respected.

**Use and consequence.** In combat: Detect a deliberate intrusive psychic signal in the cone and give up to four allies +2 defense pressure against it. During exploration, testimony or a civic task: Find a jammed psionic signal source. On a decisive margin ≥6: Mark likely direction of its origin.

**Counterplay and hard boundary.** A quiet unbroadcast thought cannot be detected. Never labels a person a liar. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Memory-Cord Exchange — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** point, one consenting sender and receiver within 5 m. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Share the sender's authored recollection summary as a tagged, fallible statement. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Receiver may decline; false memory still possible as testimony.

**Use and consequence.** In combat: Share the sender's authored recollection summary as a tagged, fallible statement. During exploration, testimony or a civic task: Retrieve the wording of a voluntarily witnessed vow. On a decisive margin ≥6: Include one related sensory detail.

**Counterplay and hard boundary.** Withdraw consent or challenge evidence. No raw episodic extraction, theft or certainty. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Safehouse Choir — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** network, 5 consenting minds in one building. **Duration:** one scene. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Exchange three agreed hazard words and location labels; allies gain +1 Awareness on a coordinated evacuation choice. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** All five maintain direct permission.

**Use and consequence.** In combat: Exchange three agreed hazard words and location labels; allies gain +1 Awareness on a coordinated evacuation choice. During exploration, testimony or a civic task: Evacuate an accessible transit terminal. On a decisive margin ≥6: Gain one extra label, not a new destination.

**Counterplay and hard boundary.** Separation through warded wall; one leaves network. No fear suppression, rumor spreading or guaranteed safety. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Unravel Panic Echo — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** sphere / 4 m radius. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Offer a grounding pattern to up to four willing people; each may reduce one fear-related severity by 1. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Explicit consent and safe grounding; unwilling unaffected.

**Use and consequence.** In combat: Offer a grounding pattern to up to four willing people; each may reduce one fear-related severity by 1. During exploration, testimony or a civic task: Support people leaving a dangerous tunnel. On a decisive margin ≥6: Include a fifth willing recipient.

**Counterplay and hard boundary.** Ongoing source of terror may immediately reapply on later beat. Does not erase trauma, treat disease or impose calm. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Council of Quiet Edges — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** ring radius 2–6 m, max 6 consenting people. **Duration:** 3 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Keep separate speakers' requests attached to their chosen authors in a difficult deliberation; +1 Inquiry for sorting claims, not deciding. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Each respondent remains autonomous.

**Use and consequence.** In combat: Keep separate speakers' requests attached to their chosen authors in a difficult deliberation; +1 Inquiry for sorting claims, not deciding. During exploration, testimony or a civic task: Negotiate shared civic resources without psychic coercion. On a decisive margin ≥6: Add two requested follow-ups.

**Counterplay and hard boundary.** Remove a participant; disrupt shared meeting space. Never forces consensus or changes voting rights. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Last-Lantern Accord — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** two consenting minds across a single known scene boundary. **Duration:** 1 scene. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Preserve an emergency plan of three agreed signals while ordinary conversation becomes impossible. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Consent must remain current; link may fail at distance.

**Use and consequence.** In combat: Preserve an emergency plan of three agreed signals while ordinary conversation becomes impossible. During exploration, testimony or a civic task: Coordinate final passenger count during skyship departure. On a decisive margin ≥6: Add a fourth emergency signal.

**Counterplay and hard boundary.** Ward barrier, stunned attention. Does not persist after scene or function as omnipresent surveillance. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Long-Ribbon Chorus — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** network / up to six consenting minds within 50 m. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Relay structured safety messages among consenting endpoints; one authorized speaker at a time. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Each endpoint may reject or mute any sender.

**Use and consequence.** In combat: Relay structured safety messages among consenting endpoints; one authorized speaker at a time. During exploration, testimony or a civic task: Coordinate a floodgate evacuation. On a decisive margin ≥6: Permit two simultaneous speakers without extra contact attempts.

**Counterplay and hard boundary.** Terrain shield or voluntary disconnect. No hive mind or forced sharing. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Reconciliation Window — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** point / two consenting minds. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Reveal a mutually chosen conflicting memory sequence side by side with uncertainty tags. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Both expressly opt in per memory; no automatic truth check.

**Use and consequence.** In combat: Reveal a mutually chosen conflicting memory sequence side by side with uncertainty tags. During exploration, testimony or a civic task: Help witnesses reconcile a lost map. On a decisive margin ≥6: Include a third opt-in witness for corroboration.

**Counterplay and hard boundary.** Either closes link; material evidence can overturn both memories. No mind editing, forced forgiveness or relationship coercion. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Veil of Unsaid Things — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** aura / consenting allies within 3 m. **Duration:** three beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Mask outgoing thought-beacons from one aware psychic scanner; grants +2 defense pressure to up to five willing allies. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Scanner may contest with own pressure; no absolute immunity.

**Use and consequence.** In combat: Mask outgoing thought-beacons from one aware psychic scanner; grants +2 defense pressure to up to five willing allies. During exploration, testimony or a civic task: Prevent unwanted psychic location broadcast. On a decisive margin ≥6: Conceal one additional willing ally.

**Counterplay and hard boundary.** Physical tracking or unrelated magic still works. Cannot conceal speech, footprints or actual crimes. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Lanterns at Distance — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** network / eight consenting minds within 100 m. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Sustain a resilient emergency beacon network through one environmental obstruction; conveys only agreed emergency codes. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Each receiver consent and sender verification.

**Use and consequence.** In combat: Sustain a resilient emergency beacon network through one environmental obstruction; conveys only agreed emergency codes. During exploration, testimony or a civic task: Warn a separated settlement of levee failure. On a decisive margin ≥6: One extra message category for the network.

**Counterplay and hard boundary.** Break anchor beacon; receivers can disconnect. Cannot reach across continents or become unavoidable surveillance. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Reciprocal Chronicle — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** network, four consenting participants at one place. **Duration:** one scene. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Record a shared narrative timeline with every item marked by named contributor and disputed items left unresolved. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Disagreement is not overridden.

**Use and consequence.** In combat: Record a shared narrative timeline with every item marked by named contributor and disputed items left unresolved. During exploration, testimony or a civic task: Build a trustworthy community archive after a catastrophe. On a decisive margin ≥6: Index one extra independent chronology.

**Counterplay and hard boundary.** A participant disconnects or retracts contribution. Cannot overwrite, authenticate or erase private memories. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.


## Psionic — patterns, resonance and bounded inference

### Copper-Hush Test — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** point, one inert machine within 2 m. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Sense whether a Totoafi converter is active or safely idle via bounded ambient psionic resonance. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Shielded machinery raises inquiry pressure.

**Use and consequence.** In combat: Sense whether a Totoafi converter is active or safely idle via bounded ambient psionic resonance. During exploration, testimony or a civic task: Check whether a public lift is energized before inspection. On a decisive margin ≥6: Distinguish idle from depleted with one extra clue.

**Counterplay and hard boundary.** Insulating shroud or another active device. No fuel generation, tampering or secret device schematics. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Grain-Choice — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** cone 45 degrees, 4 m of visible uneven ground. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Notice one unusual path compression; +1 Fieldcraft to select a safe step. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Pressure 5–8 for ambiguous surfaces.

**Use and consequence.** In combat: Notice one unusual path compression; +1 Fieldcraft to select a safe step. During exploration, testimony or a civic task: Walk through a ruined stair without blindly testing load. On a decisive margin ≥6: Mark a second candidate route.

**Counterplay and hard boundary.** Recently swept tracks. Cannot predict an unobserved future. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Moon-Interval — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** aura radius 1 m, self. **Duration:** 1 scene. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Measure an observed repeating environmental interval; +1 Inquiry on calendar or clock comparison. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Environmental distortion pressure 6–9.

**Use and consequence.** In combat: Measure an observed repeating environmental interval; +1 Inquiry on calendar or clock comparison. During exploration, testimony or a civic task: Compare public ferry bells with moon-cycle records. On a decisive margin ≥6: Learn whether interval accelerates or slows.

**Counterplay and hard boundary.** No repeating pattern. Doesn't grant supernatural prophecy. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Quiet Ledger — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** self / one sensory sequence. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Hold a recent five-step sequence in working memory; +1 effort to compare the steps. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Self; cannot oppose other minds.

**Use and consequence.** In combat: Hold a recent five-step sequence in working memory; +1 effort to compare the steps. During exploration, testimony or a civic task: Recount a five-knock signal accurately. On a decisive margin ≥6: Increase to seven steps.

**Counterplay and hard boundary.** Overwhelming simultaneous stimuli add pressure 1. Does not grant perfect recall. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Stillpoint Breath — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** self. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Reduce distraction pressure by 1 and stay present while performing one coherent tactic. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Self only.

**Use and consequence.** In combat: Reduce distraction pressure by 1 and stay present while performing one coherent tactic. During exploration, testimony or a civic task: Focus while patching a valve amid noise. On a decisive margin ≥6: Lower pressure by 2 if stationary and braced.

**Counterplay and hard boundary.** New injury or severe interruption ends stillpoint. Cannot negate pain or chronic conditions. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Telltale Grain — discipline rank 0

**Cost and time.** 1 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** point / one surface. **Duration:** instant. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Notice a single pattern interruption in vibrations, footprints, or machine rhythm; gives one factual clue. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Environmental observation pressure 4–8.

**Use and consequence.** In combat: Notice a single pattern interruption in vibrations, footprints, or machine rhythm; gives one factual clue. During exploration, testimony or a civic task: Locate a fault under a floor. On a decisive margin ≥6: Learn approximate direction of disturbance.

**Counterplay and hard boundary.** Mask vibration, change material, or add noise. Not a universal trap detector or prophecy. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Afterimage Census — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** sphere / 4 m radius. **Duration:** instant. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Sense number and broad motion of moving bodies present within the zone, not their identities. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Stealth movement opposes Awareness; solid wards conceal.

**Use and consequence.** In combat: Sense number and broad motion of moving bodies present within the zone, not their identities. During exploration, testimony or a civic task: Count workers behind smoke. On a decisive margin ≥6: Differentiate one motion pattern.

**Counterplay and hard boundary.** Remain still or use isolation barrier. Not life detection through thick stone. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Fracture Premonition — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** line / 8 m × 1 m. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Model one likely near-term failure along a visible structure; +1 engineering or navigation on next relevant action. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Environmental pressure 6–10 based on complexity.

**Use and consequence.** In combat: Model one likely near-term failure along a visible structure; +1 engineering or navigation on next relevant action. During exploration, testimony or a civic task: Spot a soon-to-snap cord. On a decisive margin ≥6: Identify one alternative route.

**Counterplay and hard boundary.** Change loads or hide stress; prediction expires. Probability inference, never fixed destiny or clairvoyance. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Gentle-Disarray — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** sphere radius 2 m, passive floating psionic residue. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Separate two overlapping environmental psionic signatures; +1 Inquiry to identify the source of one residue. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Pressure 7–11 if active field nearby.

**Use and consequence.** In combat: Separate two overlapping environmental psionic signatures; +1 Inquiry to identify the source of one residue. During exploration, testimony or a civic task: Investigate a laboratory breach without claiming who caused it. On a decisive margin ≥6: Recover a third residue with suitable sample.

**Counterplay and hard boundary.** Fresh contamination overwhelms. Does not dispel active enemy magic. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Harmonic Unscent — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** ring / 3 m radius, 0.5 m width. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Dampen repetitive sound and vibrations along ring edge, lowering one tracking pressure by 1. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** A determined tracker may contest with Awareness.

**Use and consequence.** In combat: Dampen repetitive sound and vibrations along ring edge, lowering one tracking pressure by 1. During exploration, testimony or a civic task: Avoid startling nesting animals. On a decisive margin ≥6: Dampen one additional audible frequency family.

**Counterplay and hard boundary.** Cross discontinuous ground or produce unpredictable knocks. Does not silence speech or all sensors. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Ore-Reverberation — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** point, exposed sample within 1 m. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Detect psionic responsiveness of a Totoafi-bearing sample, not its chemical purity; +1 Engineering to choose safe testing. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Laboratory pressure 7–10.

**Use and consequence.** In combat: Detect psionic responsiveness of a Totoafi-bearing sample, not its chemical purity; +1 Engineering to choose safe testing. During exploration, testimony or a civic task: Compare samples without consuming precious ore. On a decisive margin ≥6: Identify a second interference signature.

**Counterplay and hard boundary.** Shielded/contaminated sample. Not a mine scanner or energy charger. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Pulse Weave — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** aura / 2 m radius. **Duration:** two beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Broadcast a rhythm for up to three willing allies; each gets +1 preparation toward one coordinated nonviolent action. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Allies consent; no mind access.

**Use and consequence.** In combat: Broadcast a rhythm for up to three willing allies; each gets +1 preparation toward one coordinated nonviolent action. During exploration, testimony or a civic task: Synchronize hoisting a gate. On a decisive margin ≥6: Extend to four allies.

**Counterplay and hard boundary.** Break rhythm with noise or disperse. Not an extra action and cannot be stacked with identical pulse. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Shadow-of-Decision — discipline rank 4

**Cost and time.** 2 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** two observed exits in scene. **Duration:** 1 beat. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Evaluate short-term physical risk under known conditions; disclose the cost of each exit. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Pressure set by available evidence, 6–10.

**Use and consequence.** In combat: Evaluate short-term physical risk under known conditions; disclose the cost of each exit. During exploration, testimony or a civic task: Choose between a safe staircase and a damaged freight ramp. On a decisive margin ≥6: Reveal one prerequisite for a third exit.

**Counterplay and hard boundary.** Missing observations or purposeful misdirection. Not mind-reading or fate control. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Contrary-Measure — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** point, visible psionic construct within 6 m. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Identify its weakest observable rhythm; grant one ally +1 Warding on the next attempted defense. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Opposed Reason/Resolve pressure 9–12.

**Use and consequence.** In combat: Identify its weakest observable rhythm; grant one ally +1 Warding on the next attempted defense. During exploration, testimony or a civic task: Understand safety cycles on a warded industrial door. On a decisive margin ≥6: Share the cue with a second ally.

**Counterplay and hard boundary.** Change rhythm, block view. No free dispel or enemy identity reveal. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Disquiet Sieve — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** sphere / 5 m radius. **Duration:** two beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Separate overlapping environmental signals into two named channels, giving +1 Inquiry to allies inspecting them. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Pressure 9 for complex overlap.

**Use and consequence.** In combat: Separate overlapping environmental signals into two named channels, giving +1 Inquiry to allies inspecting them. During exploration, testimony or a civic task: Isolate machine scrape from rainfall. On a decisive margin ≥6: Add a third channel.

**Counterplay and hard boundary.** Fresh chaos or wide-area static adds pressure. Does not expose unexpressed thoughts. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Distant-Motif — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** path 12 m, traced surface connection. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Follow one known resonance along a continuous material channel; identify the next break point. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Structure pressure 8–12.

**Use and consequence.** In combat: Follow one known resonance along a continuous material channel; identify the next break point. During exploration, testimony or a civic task: Locate a fault in an accessible long corridor's power line. On a decisive margin ≥6: Follow one fork by spending +1 Focus.

**Counterplay and hard boundary.** Unconnected wall or severed material. Not remote vision through arbitrary walls. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Liminal Compass — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** cone / 12 m length, 90°. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Perceive one anomaly where material patterns do not agree; identify likely edge of concealed aperture. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Opposed illusion effort or physical concealment pressure.

**Use and consequence.** In combat: Perceive one anomaly where material patterns do not agree; identify likely edge of concealed aperture. During exploration, testimony or a civic task: Reveal a disguised passage without entering it. On a decisive margin ≥6: Mark a second edge in same cone.

**Counterplay and hard boundary.** Move concealment or use layered decoys. Does not see through all illusion or guarantee safety. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Pressure-Print — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** path / 10 m × 2 m. **Duration:** instant. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Map a recent heavy passage from disturbed material along the path; returns direction and relative mass band. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Tracking pressure 8; smoothing or rain erases evidence.

**Use and consequence.** In combat: Map a recent heavy passage from disturbed material along the path; returns direction and relative mass band. During exploration, testimony or a civic task: Follow an overturned cart route. On a decisive margin ≥6: Estimate time band (recent/old).

**Counterplay and hard boundary.** Reworked soil or vibration interference. Cannot name or uniquely identify a person. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Refuge-Gradient — discipline rank 8

**Cost and time.** 3 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** ring radius 2–5 m around self. **Duration:** one scene. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Mark a zone where exposure to harmless pattern noise is reduced; protect two allies' Inquiry from -1 confusion. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** No hostile target; environmental challenge remains.

**Use and consequence.** In combat: Mark a zone where exposure to harmless pattern noise is reduced; protect two allies' Inquiry from -1 confusion. During exploration, testimony or a civic task: Study maps under rhythmic Thundercoil vibration. On a decisive margin ≥6: Protect three allies; no stacking.

**Counterplay and hard boundary.** High interference or moving out of ring. Not universal resistance to psionics. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Afterstorm Lattice — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** cone 60 degrees, 8 m of recently disturbed air. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Locate the origin direction of one recent psionic pressure surge; +1 Navigation for a safe retreat. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Pressure 10–13 under overlapping effects.

**Use and consequence.** In combat: Locate the origin direction of one recent psionic pressure surge; +1 Navigation for a safe retreat. During exploration, testimony or a civic task: Find the damaged wing of a skyship after a discharge. On a decisive margin ≥6: Trace one additional direction of travel.

**Counterplay and hard boundary.** New pulses erase the trail. Not a forecast, weather change, or combat radar. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Countercurrent Fold — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** cone / 10 m length, 90°. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Scramble one active external psionic projection in cone, reducing its duration by one beat or its effect by 2. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Oppose source Resolve + trained focus; full negation only at decisive margin.

**Use and consequence.** In combat: Scramble one active external psionic projection in cone, reducing its duration by one beat or its effect by 2. During exploration, testimony or a civic task: Break an unwanted psychic alarm. On a decisive margin ≥6: Dampen one additional projection at half effect.

**Counterplay and hard boundary.** Move outside cone or change carrier signal. No automatic shutdown of magic spells. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Many-Paths Estimate — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** self + shared visual map. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Generate three plausible physical routes with known risks; player sees uncertainty and chooses, gaining +1 on first checked route. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Pressure 10 if insufficient evidence.

**Use and consequence.** In combat: Generate three plausible physical routes with known risks; player sees uncertainty and chooses, gaining +1 on first checked route. During exploration, testimony or a civic task: Plan nonviolent escape from a fortified compound. On a decisive margin ≥6: Record one contingency for a companion.

**Counterplay and hard boundary.** New hidden hazard invalidates projection. Not fate reading; no future canon events revealed. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Moment-Lattice — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self. **Exact area:** aura / 4 m radius. **Duration:** one beat. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Reveal the sequence of imminent visible actions; up to four willing allies each gain +1 defense effort on next simultaneous exchange. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Aware hostiles defend normally; this is inference.

**Use and consequence.** In combat: Reveal the sequence of imminent visible actions; up to four willing allies each gain +1 defense effort on next simultaneous exchange. During exploration, testimony or a civic task: Coordinate defenses during falling debris. On a decisive margin ≥6: Give one ally +2 instead of four +1.

**Counterplay and hard boundary.** Unexpected concealed actors change prediction. No extra turn, pre-knowledge, or reroll. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Vessel-Borne Silence — discipline rank 12

**Cost and time.** 4 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** aura radius 3 m centered on a stationary engine casing. **Duration:** 2 beats. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Buffer nearby minds against nonverbal hum from a working Totoafi converter; prevent one Focus-disrupting environmental penalty. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Environmental pressure 10–13; not unwilling minds.

**Use and consequence.** In combat: Buffer nearby minds against nonverbal hum from a working Totoafi converter; prevent one Focus-disrupting environmental penalty. During exploration, testimony or a civic task: Protect technicians working near an active public generator. On a decisive margin ≥6: Radius 4 m at +1 Focus.

**Counterplay and hard boundary.** Move the engine; lose visual anchor. Does not provide converter energy or alter Dothwebia coupling. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Archive of Possible Rain — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** far. **Exact area:** path / 15 m × 2 m. **Duration:** one scene. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Predict likely safe travel windows from observed wind, temperature and moisture; +2 navigation to one chosen route segment. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Environmental pressure 11, higher if data missing.

**Use and consequence.** In combat: Predict likely safe travel windows from observed wind, temperature and moisture; +2 navigation to one chosen route segment. During exploration, testimony or a civic task: Choose a storm crossing for a caravan. On a decisive margin ≥6: Offer an alternate route with +1 instead.

**Counterplay and hard boundary.** Forecast fails when unobserved weather front arrives. Not weather control or supernatural time travel. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.

### Lattice of Doubt — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** self / near / scene, bounded by stated geometry. **Exact area:** sphere radius 4 m, visible residue only. **Duration:** instant. **Concentration:** One maintained psionic effect at a time, unless an explicit exception is paid for.

**Execution.** Mark two competing explanations for an impossible-looking psionic trace and reveal a test that would distinguish them. Targets: Visible, sensed, or explicitly consenting linked endpoints only; every unwilling target resists independently with same current token **Opposition:** Investigation pressure 11–13.

**Use and consequence.** In combat: Mark two competing explanations for an impossible-looking psionic trace and reveal a test that would distinguish them. During exploration, testimony or a civic task: Unmask a falsified Dominion experiment report via independent testing. On a decisive margin ≥6: Add one contradictory clue to ledger.

**Counterplay and hard boundary.** Destroy evidence, incompatible time records. Never guarantees truth, compels confession or invents past facts. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** PROPOSED_ORIGINAL_RISE_2026_11_21_NOT_PREEXISTING_CANON.

### Resonance Shelter — discipline rank 16

**Cost and time.** 5 Focus; 0 Aether and 0 Breath before any extra risk. One coherent tactic. **Range:** near. **Exact area:** sphere / 6 m radius. **Duration:** three beats. **Concentration:** One active maintained psionic field/network per actor; beginning a second ends the first unless explicitly stated.

**Execution.** Stabilize sensory overload within visible zone; willing allies gain +2 pressure defending against hostile psionics. Targets: visible/perceived target or expressly consenting linked minds within the listed area **Opposition:** Unwilling allies do not become targets.

**Use and consequence.** In combat: Stabilize sensory overload within visible zone; willing allies gain +2 pressure defending against hostile psionics. During exploration, testimony or a civic task: Create a safe thinking space for negotiations amid telepathic noise. On a decisive margin ≥6: Extend by one beat.

**Counterplay and hard boundary.** Abrupt environmental catastrophe or severed concentration. Does not override consent or silence minds. A failed invocation still pays Focus and follows the normal exposed-failure response. The effect does not imply a second attack, a permanent target condition, or a free object creation.

**Progression/test scene.** Demonstrate the listed use in a scene with a source, a hazard and a meaningful cost; let a mentor verify control. Record learned rank, chosen area/mode and the specific participant or obstacle. Recheck the actual environmental counter when returning at higher rank. **Status:** ORIGINAL_RISE_OF_RUQORAKAI_DESIGN_2026_11_21.
