# NPC memories, reputation, property, families and player agency
## The original goal

The Fable II research file shows how a stateful world can make NPC reactions, homes, marriages, work, children and public decisions feel connected. This revision does **not** duplicate its published romance meters, expression wheel, obedience or alignment rules; and the research explicitly notes that Fable II has not been shown to contain unrestricted autobiographical AI memory. Rise of Ruqorakai instead models **who knows an event, how they learned it, the weight of its evidence, personal interpretation, independent commitments and explicit consent**.

This is a **design and JSON contract**, not a claim that 372 bestiary creatures or all future NPCs already have running personalities. The eight currently authored NPC entries can adopt the memory ledger once the runtime is written; no production implementation exists in this documentation ZIP.

## Separate NPC perceptions

Each important NPC receives its own motives, vocation, boundaries, goals, values and memory. The proposed bounded values are: reliability -3..3, mutual care -3..3, respect for autonomy -3..3, shared purpose -3..3, personal familiarity 0..5 and public reputation -3..3. They do not reduce to a universal love number, and romance is *never* a high-score check. An NPC may disagree politically but still trust the player's ability to repair a ferry; another may admire public bravery but prefer not to live together.

**Persistent witnessed memory:** `{eventId, worldDay, worldHour, regionId, actors, directWitnessIds, evidenceIds, truthStatus, sourceConfidence, privacy, meaning, severity, repeatFingerprint}`. A firsthand event differs from hearsay; one NPC can't cite an unpublished document unless shown it, a public record only spreads through real access routes, and consensual psychic signaling may carry *chosen testimony*, never extract secrets. A false claim can remain remembered while a later investigation disproves it. Emotional salience may fade, but pivotal facts, guardianship and quest history persist.

**Progression without manipulation:** Repeated compliments, gifts, insults, intimidation or paid gestures cannot simply grind infinite trust. Meaningful favors generate concrete observable results and unique event IDs. An NPC may independently decline friendship, romance, housing, alliance, work or polyamory without a penalty to the player's broad moral status. The player can try to understand incompatible priorities, not magically reverse a specific 'no'.

## Situational social events
**truth_disclosed** — A surveyor delivers bad news about a damaged dam despite faction pressure. One possible NPC-specific interpretation is {'reliability': 1, 'sharedPurpose': 1}. **Durable consequence:** Independent workers may provide a witness without supporting the surveyor’s employer. This remains contingent on actual witness knowledge and the NPC's values.

**promise_broken** — A player fails a promised work shift without arranging a substitute. One possible NPC-specific interpretation is {'reliability': -1}. **Durable consequence:** The NPC offers a repair conversation; repeated apologies without action do not farm trust. This remains contingent on actual witness knowledge and the NPC's values.

**boundary_respected** — A partner declines a multi-partner proposal and the player respectfully accepts. One possible NPC-specific interpretation is {'respectForAutonomy': 1}. **Durable consequence:** The relationship proposal stays declined and friendship may continue; no romance becomes unlocked. This remains contingent on actual witness knowledge and the NPC's values.

**evidence_seized** — Dominion agents confiscate public repair records. One possible NPC-specific interpretation is {'sharedPurpose': -1}. **Durable consequence:** Only witnesses or people who later receive evidence learn it. This remains contingent on actual witness knowledge and the NPC's values.

**access_route_repaired** — Workers install an accessible ferry ramp. One possible NPC-specific interpretation is {'mutualCare': 1, 'reliability': 1}. **Durable consequence:** Public use and reputation change only after a certified repair. This remains contingent on actual witness knowledge and the NPC's values.

**child_care_arranged** — Player organizes safe childcare before a risky expedition. One possible NPC-specific interpretation is {'mutualCare': 1}. **Durable consequence:** Child is never placed in the encounter; scheduling and trusted caregivers persist. This remains contingent on actual witness knowledge and the NPC's values.

**trade_fair** — A trader pays the publicly agreed price and describes item provenance honestly. One possible NPC-specific interpretation is {'reliability': 1}. **Durable consequence:** Another trader does not know unless informed. This remains contingent on actual witness knowledge and the NPC's values.

**rumor_spread** — A villager repeats a claim about a missing engineer. One possible NPC-specific interpretation is {'publicReputation': -1}. **Durable consequence:** Heard claim is unverified and may be disproven by physical records. This remains contingent on actual witness knowledge and the NPC's values.

## Household, property, money and care cycles
Household membership, co-parenting, romance, shared budget and legal title are **distinct** relationships. A chosen-family home may have partners, relatives, friends, tenants, caregivers, nonromantic residents and children; a multi-partner relationship is ordinary in society *only if every affected person agrees to the relevant boundaries*. Romance consent does not equal cohabitation consent, conception consent, parenting consent, disclosure consent or shared bank access. An arrangement may be renewed, revised, paused or left; children and guardianship remain tracked in any breakup.

**Children with NPCs:** Adult player characters can form a family with consenting adult NPCs, but a biological lineage is valid only when a supplied approved heritage combination actually supports it. Adoption, guardianship and chosen kinship are alternatives—not consolation penalties. Child identifiers, named caregivers, home, stage and chronology persist; they are never goods, work units, romance characters, combat allies or leverage to pressure other people.

A property holds actual deed/lease rights, physical state, structural hazards, repair invoices, access routes, and lawful residents. Jobs consume in-world time and pay precisely accounted Tzorbania; rent/household contributions transfer actual wallet resources once. A workshop can lose business after a false report or gain customers after witnessed effective repairs, but economic swings need visible causes and witnesses. A slow romance conversation or family visit cannot replace supply and transport realism.

**Time:** Aza’ra's documented day is 21 hours. Timed scenes use the in-world calendar, with flexible accessibility and player choice; no punishing real-time maintenance prompts or stealth divorce timer. During the fixed historical catastrophe, the player's housing, care, relocation and rescue decisions can affect personal legacies and individual fates, not reverse the destruction of Belavadós in 276 CE.

## Authorable NPC update protocol

1. Validate current time, place, participant adulthood (if relevant), player decision and explicit consent revision.
2. Determine *actual* visibility/witnesses, source of information and evidence; store disputed claims without declaring truth.
3. Apply resources/quests/household changes **once** by event ID, then append appropriate memory to each informed NPC.
4. Apply only bounded, personality-specific opinion deltas and unlock authored choices; never make a romance refusal secretly become yes.
5. Persist independent NPC agenda, needs, work shift and goals. Offer civil disagreement, nonromantic aid, repairs, evidence review, friendship or separation.
6. On load, re-evaluate missing old fields as neutral/`not_asked`. Never default a missing consent field to agreement, or accidentally duplicate a child or home.

## Practical scenarios

**Survivor testimony:** a family remembers a ferryperson's risky rescue, but a distant officer only hears an uncertain rumor. Later a signed ledger shifts the officer's view; the family retains the emotional memory of fear and gratitude.

**Two partners and one new invitation:** when all affected adults knowingly accept a negotiated poly arrangement, the game records each agreement with independent boundaries. When someone declines, they remain a self-directed NPC and a nonromantic friendship path is still viable. A mind-reading skill or high Presence cannot replace their choice.

**Household evacuation:** a player can use a wheelchair-accessible port route, arrange trusted childcare, pay freight charges and transport important family records. A later chapter recognizes the guardian's care and the loss of property without rewarding deliberate child endangerment.

## Save/state contract

`npc_memory_and_society.json`, `relationships_and_families.json`, `housing_and_households.json`, `currency.json` and `campaign_content_depth_blueprints.json` define intended schemas. Runtime integration must add reducers and UI; this package contains specifications and data only.
