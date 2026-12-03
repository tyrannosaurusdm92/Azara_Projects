# Weapon techniques and condition reference

Twenty techniques are stored in `techniques.json`, each with prerequisite, Breath cost, effort change, effect and limit. All are declared as a coherent tactic before the current draw. A heavy strike improves impact but exposes a miss; a feint exchanges certainty for pressure on an observing foe; guard and riposte have explicit sequence; a grapple applies restraint instead of weapon impact. Concealed strikes work only when genuinely unseen and update witness knowledge after the beat. Mounted passes require a trained, willing mount and terrain; weapon ownership alone is insufficient. A finishing technique gives a choice of capture where the fiction allows it, never a free extra attack.

| Technique | Requirement | Breath | Effort change | Outcome |
| --- | --- | --- | --- | --- |
| Plain Contact | any weapon | 0 | 0 | Use normal effort and impact. |
| Committed Break | heavy or hafted weapon | 2 | -1 | Add 2 impact on a successful contact; Exposure +1 on a miss. |
| Second Line | paired light blades | 2 | 0 | After a decisive first contact, apply offbalance 1; damage is not duplicated. |
| Cover | shield or cover | 2 | 0 | Next one frontal contact gains 1 physical absorb. |
| Turn Aside | blade or buckler | 1 | 0 | Raise opponent pressure by 2 for this exchange. |
| Return Cut | blade and successful previous Cover | 2 | 0 | On success add 1 impact and clear offbalance on yourself. |
| False Opening | finesse weapon | 1 | 1 | Opponent preparation -1 on this exchange if target can read your movement. |
| Unseat | polearm against mounted target | 2 | -1 | On decisive contact move target down to near band. |
| Untie Hand | weapon near the held object | 2 | -1 | On decisive contact separate an unsecured held object, no extra damage. |
| Hold Fast | unarmed or short weapon | 2 | -1 | On success apply restrained 1, no weapon impact. |
| Low Slip | footwork | 2 | 1 | Incoming physical targeting pressure +2; relocate one band. |
| Grounded Brace | shield or stable surface | 1 | 0 | Ignore first forced displacement and absorb 1. |
| Split Reach | two light weapons | 2 | 0 | Engage two adjacent threats; divide one impact floor/ceiling on two successful contacts. |
| Measured Shot | bow or crossbow | 1 | 1 | Gain +1 effort against one observed distant target. |
| Hidden Angle | concealed light weapon | 2 | 1 | When truly unseen, gain +2 effort and +1 impact on first contact. |
| Controlled End | any weapon | 1 | 0 | On target incapacitation choose nonlethal capture with no finishing damage. |
| Rider Line | mounted weapon | 2 | -1 | Cross one band and gain +1 impact only on first committed pass. |
| Focus Turn | casting focus | 1 | 1 | Gain 1 preparation on the next cast, at cost of this exchange’s strike. |
| Strain Cut | enchanted weapon | 2 | -1 | Spend 1 Aether; on decisive contact apply the weapon’s etched condition. |
| Withdraw Under Cover | shield or line of sight break | 1 | 0 | Move one band and raise pursuer pressure by 1. |

Condition data lives in `conditions.json`. Same-source application refreshes duration; independent sources increase severity to maximum 3, not a second simultaneous copy. The condition’s originating record specifies one beat, scene or recovery interval. Body resistance uses Vigor, mental/spirit uses Resolve, magical constructs use ward; removal is always contextual and specified. Bleeding and burning resolve after the simultaneous contacts. Poison has no undiagnosed permanent numerical damage. `charmed` offers a biased suggestion but never takes player controls away; `possessed` opens a resistance/support scene, not a forced player action. Every condition has a visible application reason, remaining duration and removal route.

| Condition | Mechanical effect | Removal |
| --- | --- | --- |
| bleeding | vitality -severity at end of each beat | bandage or Vein Quiet; treatment reduces severity 1 |
| poisoned | breath recovery -severity per rest | identify toxin; antidote reduces severity 1 |
| burning | vitality -severity at end of beat | douse or smother; water removes at least 1 |
| frozen | footwork effort -severity | warm shelter, dry clothing |
| shocked | next declared technique costs severity extra Breath | grounding and shelter |
| stunned | cannot add preparation in next beat | one beat to orient; safe cover |
| silenced | spoken incantations gain +2 pressure; accessible gesture substitute remains possible | leave source radius or interrupt silencing |
| blinded | targeting unseen creature adds +2 pressure | restore light or use known sounds |
| weakened | force impact -severity (minimum 1) | rest or remove magical source |
| cursed | first meaningful check per scene gains +severity pressure | identify anchor and unbind |
| hexed | enemy preparation +severity against one designated objective | break designation or protect objective |
| charmed | one offered social option seems favorable; player always retains agency | counterevidence or leave source |
| frightened | approach toward source costs severity Breath | safety and grounding |
| confused | scene provides one incorrect lead explicitly marked uncertain | independent corroboration |
| paralyzed | cannot physically reposition; accessible speech and thought remain | medical care or remove binding source |
| petrified | movement blocked while protection remains fixed | identify cause, safe controlled reversal |
| exhausted | max Breath reduced by 2*severity | full rest with shelter and food |
| diseased | max Vitality reduced by severity | care across recovery scenes |
| corrupted | unstable casting adds severity Exposure | cleanse documented source; not a moral score |
| possessed | body is contested; owner may choose resistance/support path | Spirit unbinding; no automatic loss of character agency |
| bound | movement from near to reach adds 2 pressure | cut tether or contact anchor |
| restrained | cannot leave near band until released | break restraint with Might or careful Finesse |
| regenerating | restore severity Vitality at start of next beat once | ends after one pulse; cannot stack identical effects |
| protected | absorb severity impact from next one contact | break ward or use distinct damage type |
| blessed | one chosen care or shelter effort +severity | ends after one use |
| concealed | first hostile observer adds +2 pressure to target you | physical touch or independent second observer |
| vulnerable | next one contact ignores severity armor absorb | repair exposed seam or cover |
| resistant | one chosen hazard reduces severity exposure | different hazard or duration expires |
| slowed | reposition one band costs severity Breath | wait, remove terrain source |
| offbalance | next defensive preparation -severity | ground stance or ally brace |
| sundered | physical armor absorb -severity for next contact | field repair |
| unbound | one magical tether is removed | rebind only with fresh valid consent |
| revealed | one uncertain clue becomes verifiable or visibly marked as inference | new contrary evidence may supersede it |

At mobile size the combat log shows intent → draw → margin → defense → damage → condition with expandable details. Screen readers receive this same sequence as text, without color-only markers.

**Deity-class techniques** are an additional catalog of 350 milestones in `class_abilities.json`, not a replacement for universal weapon techniques or existing condition records. Rank 5/15 are general purchased role modifiers; rank 1/10/20 are deity-domain signature actions. Any condition from a class ability must use an existing condition with author-specified severity, counterplay and duration; do not infer indefinite control from a poetic ability name.
