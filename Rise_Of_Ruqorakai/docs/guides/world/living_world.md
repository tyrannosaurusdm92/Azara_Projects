> Pass 3 precedence: see `docs/guides/world/Pass3_Transit_Canon.md` for current rules and regenerated route counts. Historical figures below describe their source pass.

# Living-world simulation: systems, schedules, economy and social memory

**Scope:** This original second-pass game design uses canonical 28 province and 163 named settlement indices plus 2,909 source-authored NPC profiles and schedules. Simulation parameters and scenarios are proposals. Selected canonical reference records are included in `docs/references/canon/`; the >2.6 GB generated per-building settlement simulation archive is intentionally not duplicated.

## Hard continuity

The Iron Dominion is Ruqorakai in Aza’raan. The campaign can be played for or against its officials. Historical Belavadós ceases to exist physically in 276 CE irrespective of player agency; stories can change evacuations, consequences, relationships and legacies, not rewrite that event.

## Time

Use 21-hour days (00:00–20:59), six days per week, 30 days per month, eight months per year, 240 days per year. World timestamps use integer minute-of-day and absolute day count. Transport clocks may carry provisional local offsets; never silently import Earth 24-hour timestamps.

## System update order

First advance time; resolve actors physically present and travel; inspect hazards, fuel and service state; perform jobs and market stock changes; then apply witnessed events and social memory, faction decisions and quest consequences. Distant towns receive aggregate rollups, not per-frame simulation of thousands of NPCs. Every update is deterministic with a stable event ID for save-game replay.

## Clock and schedules

**Inputs:** The calendar uses 21-hour days, six-day weeks and 240-day years. NPC schedules are real input where provided, not artificial near-player teleportation.

**Tick and transition:** Every 5-second beat advances only actors in the current locality; hourly roll-up updates distant NPCs deterministically. Source appointments override generic job templates.

**Interruptions and player agency:** Travel, sleep, meals, illness and household care can interrupt a schedule. Update the next event and save exact timestamp.

**Hard boundary:** Never apply 24-hour Earth-day math or make a business open solely because the player needs a quest.

## Work and livelihoods

**Inputs:** Employer, job site, wages, posted hours, supply inputs, health and family commitments.

**Tick and transition:** Attendance plus required stock advances a job once per staffed shift; paid hours yield actual integer Tzorbania and documented service output.

**Interruptions and player agency:** Strike, tool damage, injury, weather and custody obligations change availability.

**Hard boundary:** A job does not earn money while unattended unless an authorized NPC actually works and stock exists.

## Markets and inventories

**Inputs:** Source catalog goods, stock on hand, supplier arrival, customer demand, local dangers and source settlement size.

**Tick and transition:** InventoryNext = max(0, stock + delivered - purchased - spoiled). Demand moves price modestly; compute base integer coins then display denominations.

**Interruptions and player agency:** Routes, weather, reputation and ownership can block incoming supply.

**Hard boundary:** Do not assign an entire 13,468-item global services catalog to every settlement.

## Households and care

**Inputs:** Legal guardians, dependent schedules, housing condition, member incomes, commitments and agreed boundaries.

**Tick and transition:** At each day close, post care actions and food/housing consumption from real inventory and ledgers; children have individualized wellbeing.

**Interruptions and player agency:** Illness, travel and disputes trigger care planning; no default bad parent from time away while arrangements exist.

**Hard boundary:** Romance never grants guardianship and child welfare never serves as an adult romance meter.

## Personal relationships

**Inputs:** NPC-specific memories, preferences, boundaries, motives, shared experiences and active agreements.

**Tick and transition:** Meaningful witnessed actions adjust a bounded subset of dimensions; relationship proposals require explicit adult opt-in.

**Interruptions and player agency:** Boundary withdrawal, repair action and third-party impact each create dated events.

**Hard boundary:** No gift spam, telepathic compulsion, affection threshold or automatic polyamorous agreement.

## Rumor and public information

**Inputs:** Witness records with source tags, confidence, channel, timestamp, contradictions and privacy status.

**Tick and transition:** Rumor spreads along actual work, family, transit and publication edges with bounded reach and decay.

**Interruptions and player agency:** Contradictory evidence creates an appended correction, not a rewrite.

**Hard boundary:** Never grant simultaneous knowledge to all 2,909 source NPCs or prove guilt by psychic inference.

## Law and civil procedure

**Inputs:** Local government record, complaint, known legal authority, evidence, privacy rights and witness attendance.

**Tick and transition:** Case passes allegation -> hearing -> corroboration -> ruling -> enforcement/appeal; lack of evidence may dismiss.

**Interruptions and player agency:** Jurisdiction and access change with faction and region.

**Hard boundary:** Intimidation is not valid consent; player skills cannot force a confession.

## Transportation and freight

**Inputs:** Published routes, local departure clocks, fare, fuel, cargo, lift, heat, access, legal credentials.

**Tick and transition:** Wait until a valid departure; deduct fare in integer Tzorbania; check fuel and capacity before actual trip.

**Interruptions and player agency:** Missed connection, quarantine, storms, fuel depletion and damaged route cause rebooking.

**Hard boundary:** Authority portal remains credential-gated even for wealthy civilians.

## Civic infrastructure

**Inputs:** Water, public shelter, road, rail, clinic, school, power grid, repairs and annual budget.

**Tick and transition:** Service reliability = bounded condition minus demand/storm/neglect with repairs from labor, stock and Totoafi power where relevant.

**Interruptions and player agency:** Bridge washout, public referendum, apprenticeship, sabotage and funding alter capacity.

**Hard boundary:** Any powered engine requires Totoafi, even if visually steampunk/steam driven.

## Ecology and resource extraction

**Inputs:** Biome, season, population pressure, creature habitat, harvest practices, Totoafi deposits and Dothwebia springs.

**Tick and transition:** Harvest subtracts finite stock; recovery depends on species and weather; resource extraction creates visible externalities.

**Interruptions and player agency:** Drought, migration, pollution and storm change routes and quest availability.

**Hard boundary:** Do not invent particular ore deposits or extinction as historical canon.

## Factions and governance

**Inputs:** Institution agenda, council rules, reputation per faction, public record, independent NPC views.

**Tick and transition:** A faction can offer work but individual members update support from evidence and priorities; vote/contract has signed consequences.

**Interruptions and player agency:** Dominion service access, labor action, provincial authority and dissent alter outcomes.

**Hard boundary:** Faction affiliation is not a personality, a deity domain is not an alignment score.

## Historical catastrophe and epilogue

**Inputs:** Fixed 276 CE destruction of Belavados, character deaths/survivors, evacuation, archives and diaspora relationships.

**Tick and transition:** Player choices determine who escapes, who remembers, what evidence survives and which bonds continue away from Belavados.

**Interruptions and player agency:** As the crisis approaches route availability and resources tighten by authored event chain.

**Hard boundary:** No player choice prevents continental destruction or permits physical return to a surviving Belavados in 289 CE.

## Cross-system case study: a provincial mine strike

Totoafi mine output falls because a maintenance workforce stops working after a serious safety complaint. The local freight timetable continues only if remaining stock and cells suffice. Higher transport fares appear in the integer Tzorbania ledger and make distant medical supply expensive. One town may support the workers, another may blame them. Only people who hear a report or witness the strike form relevant memory; religious opinions and class status alter reactions without becoming a universal morality meter. The player may broker safer conditions, side with the Dominion, organize alternative freight, or withdraw. The result changes which local NPCs and households have food, work, money, mobility and trust. It cannot create Totoafi from Focus or prevent the canonical 276 CE destruction.

## Cross-system case study: a private family rescue

A household with three freely consenting adult partners and one dependent child receives a flood warning. Distinct records track the adults’ agreements, who is authorized to collect the child, each traveler’s accessibility needs, ferry capacity, fare, and any Totoafi fuel constraints. A partner who remains behind does not instantly fall out of love because of distance; the household may document alternate care. NPC witnesses remember actual help or omission while absent relatives receive hearsay tagged to source and time. This affects later dialogue and possible emigration routes.

## Implementation invariants and integration

`world_rules.json` is the rule contract; `world_state.json` contains canonical-place-anchored proposed overlays; `npc_seeds.json` contains named NPC scheduling and initial empty memory. `social_scenes.json` defines 126 contextual encounters. Author-reviewed histories, named NPC identity and source schedule entries must not be overwritten by random generation.

