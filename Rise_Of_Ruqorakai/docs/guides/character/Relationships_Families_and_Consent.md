# Relationships, normalized polyamory, families and NPC children

## Core setting rule — normalized plurality, indispensable consent

**Polyamory is completely normalized throughout the playable setting.** People may form openly polyamorous, monogamous or nonromantic households without the game assigning any innate social shame, alignment penalties, corruption or class restrictions to relationship structure. A settlement, NPC or individual may have a personal preference or negotiated commitment, but a default world-level anti-poly stigma is not a gameplay obstacle. The Iron Dominion and other factions are not assigned uniform romance ethics as an excuse to punish players for polyamory.

**Consent is still required** from **each** participating adult for **each** romantic relationship and material change to an existing agreement. Consent must be voluntary, informed, specific, ongoing and revocable. Where a proposed relationship affects existing commitments, show the relevant partners an honest disclosure and individual opt-in or renegotiation; nobody is considered to have agreed because another partner did. Declining romance, sex, a poly arrangement, changing an agreement or leaving a relationship never triggers a blanket penalty, moral axis shift or quest softlock. No trust score, Persuasion effort, deity allegiance, psychic projection, magic, shapeshift or wealth can force a yes. Ordinary, consensual NPC jealousy or incompatibility is possible only as an individual authored preference, not anti-poly institutional law.

## Player and NPC family formation

Adult player characters **can have children with adult NPCs**, including through biologically compatible family planning or through adoption, guardianship and chosen-family arrangements. Relationships with multiple adult NPC partners can coexist when all relevant people consent, and family composition is not restricted to one spouse or two parents. NPCs are independent people with tastes, goals, jobs, existing relationships, boundaries, and the right to change their minds. A romantic partnership and a decision to parent are **separate** choices: agreeing to romance or cohabitation never assumes agreeing to conception, pregnancy, adoption, guardianship or a specific caregiver role.

### Family formation flow

1. Establish a relationship through ordinary interactions, shared history and voluntary conversation. Offer nonromantic friendship and declining as equally viable branches.
2. If the player proposes polyamory, ask each prospective partner and each existing partner affected by the current agreement about boundaries. Record explicit outcomes separately (`accepted`, `paused`, `withdrawn`); the proposal fails safely if required agreement is absent. Any participant can renegotiate or end participation later.
3. Discuss family wishes separately: desire for children, source-consistent reproductive compatibility, who would parent, what care and housing are feasible, whether adoption/guardianship is preferred, and whether to proceed now. No silent pregnancy, magical fertility assumption or forced outcome.
4. If a biologically planned child is chosen, check the existing canon ancestry registry. Only author-approved heritage combinations resolve as biological lineages; any unsupported pairing offers adoption, nonbiological co-parenting, or future lore approval **without inventing genetics**. For compatibility, the genetic parents must be adult individuals consenting to the plan, not merely their other partners.
5. When birth or adoption happens in-world, instantiate one child with stable ID, individually named identity (player-named where appropriate), approved biological or social kinship, birth/adoption date, guardians, care schedule, household, relevant ancestry data and a continuing story. Children may grow across the 21-hour Aza’ra day calendar and multi-year campaign but no instant coming-of-age due to a menu click.
6. Offer everyday parenthood scenes such as helping a child learn a trade, recording a family story, arranging trusted childcare or deciding together whether travel is safe. A child's wellbeing is a story responsibility and a safety context, not a punishable countdown or currency farm. Child NPCs do not join combat, cannot be sent into dangerous missions, cannot be romance targets, and are never saleable equipment, rewards or expendable resources.

## Consent interaction mechanics

The engine has **no romance success roll**. An NPC's willingness is an authored, revisable preference informed by their memories and present commitments. Conversation attempts can discover values, propose alternatives and build trust, but a `Resolve/Presence + Negotiation` roll cannot change `declined` into `accepted`. If an NPC says no, offer alternate friendships, other consensual partners or personal goals. Explicitly distinguish enthusiastic agreement, uncertain discussion and refusal; uncertain is **not** yes. Safeguard identity: psychics may send **only opt-in** mental messages; a mind-ward never makes a target more willing to date. Disguising oneself as another individual invalidates informed agreement; no shapeshift circumvents this rule.

## Households, gameplay and story consequences

A household can contain one or more partners, co-parents, friends, relatives, guardians and children. Track relationships individually rather than assigning one shared romance bar. Cohabitation and resources use existing inventory and settlement rules, with chosen contribution plans, living space and accessibility needs. Parenting does not forbid any class, magic school, faction route or adventuring path; childcare support and travel adaptations are valid solutions. NPC partners continue careers and independent quests. Negotiated family structures are treated equivalently in reputation and eight-axis alignment calculations: only actions such as kindness, honesty, exploitation, abandonment of stated commitments or harm count when witnessed, **not** the number or genders of partners.

## Timeline continuity and historical constraints

The campaign's Classical-era start and later loss of Belavadós remain authoritative. Children cannot be used to rewrite historical catastrophe or imply post-cataclysm settlements on destroyed land. Longer games can include aging, adulthood, multi-generational legacies, evacuation and inheritance with author-approved chronology, or a relocation epilogue on another surviving continent. Do not retroactively assign the same heritage combinations as available in all centuries without verifying canon migration.

## Technical contract

`references/game_data/relationships_and_families.json` defines relationship consent states, separate disclosures, households and children. The save ledger must retain NPC relationship IDs and decision history, `consentState` and boundary revision, `familyPlanId`, each child’s stable identifier and guardians, in-world time, care scenes, and each NPC's voluntary decision. Event reducers must enforce adulthood, adult consent and correct lineage; an unconfirmed poly proposal must not become an active relationship or automatically create a child. On load, missing legacy fields initialize to neutral/no-relationship, not `accepted`. A romantic breakup cannot delete a child, co-parenting identity, or agreed guardianship. UI offers clear decline/cancel and a way to revisit boundaries without real-time prompts.

## Player-facing examples

- Two consenting partners and the player agree to an open triad while keeping separate households; the game permits the agreement with no automatic social punishment.
- A third NPC is interested in the player but does not want a multi-partner relationship. They decline; the player can remain friends. A high charisma score does not override this.
- A player and an NPC want to parent, but their biological heritage pairing lacks canonical rules. The game offers adoption or chosen kinship rather than inventing species genetics.
- An existing partner withdraws consent to a negotiated arrangement. Their autonomy is respected; the player chooses renegotiation or a respectful separation without a scripted moral judgment.


> **2026-11-21 integrated successor:** For full expanded mechanical dossiers, see [NPC_Memory_Housing_and_Consent_Deep_System.md](NPC_Memory_Housing_and_Consent_Deep_System.md). The original material above is preserved for provenance.
