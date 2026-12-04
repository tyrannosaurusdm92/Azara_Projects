# Pass 3 — Authoritative transit scope

The latest author correction supersedes every incompatible older statement. Aza’ra is connected by a world-spanning network, but only Belavadós is playable. No universal direct rail access.

| Mode | Role | Endpoints and access |
|---|---|---|
| Train | Long-distance land | Land railway corridors only, including intermediate land stations; no floating or deep-sea rail. |
| Caravan | Short-distance land | Braskarnaah-drawn wagons; continuous land only. |
| Steamship | Long-distance coast, floating settlements, islands | Surface marine ports; docks, never drives onto land. |
| Ferry | Short-distance coast and river | Small Totoafi-powered steam vessel; local crossing, not an ocean liner. |
| Submarine | Coast, floating settlements, deep sea | Marine links and wheeled shore boarding where suitable; pressure-safe arrival. |
| Skyship | Cities and capital cities | Both endpoints must qualify; wheeled terminal access. |
| Portal | Mostly capitals, some selected large cities | Valid Arcane Transit Authority pass AND qualifying official authority or royalty AND approved origin/destination clearance; no ordinary retail access. |

The supplied graph has capital portals only; no additional large-city designation has been supplied. Do not invent one. The 200 km screening value used to revise inherited caravan and ferry proposals is an editorial modeling assumption, not a canonical numerical boundary. Short rail legs may be stops on long-distance land services. All proposed routes require geography/corridor confirmation, especially islands and water crossings.

Use `json/atlas/transport__pass3_transit_rules.json`, `json/atlas/routes.json.gz`, `json/atlas/transport__settlement_transit_nodes.json`, and the recalculated itinerary tables as current transport references. Older source extracts and historical QA may contain superseded assumptions.

The station clock is 21 hours per day, six days per week. Public path estimates use half the mean headway per leg. Preserve six-coin 10:1 conversion (Tzorbania through Mahovia), inventory, party, relationships and quest state. All powered engines use Totoafi. Cash-register backs face away from the player; ticketing cannot grant portal eligibility. The three moons supply natural light; there is no sun. Gods actively walk the world. No post-radiation infrastructure in the playable era.

### Travel time and calendar

- **21 hours/day**: 00:00–20:59. **Six-day week**: days 1–6. Each day has 1,260 minutes; each month 30 days; each year 240 days. No implicit Earth weekday/24-hour conversions.
- Every bidirectional direct service stores departures at *both* end stations; local time is a provisional common civic clock to prevent unresolved timezone offsets from producing fake precision.
- Each trip includes boarding time. The public all-pairs pathfinder uses scheduled vehicle time plus **half an average headway** for expected waiting at each boarded service, so it is an average planning estimate, not a guarantee of a particular connection. For actual booking, step through station clocks and pick the next operating departure for each leg.
- Arrival on a later day uses `arrivalDayOffset = floor((departureMinutes+travelMinutes)/1260)`. Weather closure, ranks, seasonal roads, queues and fuel availability may override schedules.
- Public passenger travel forbids official portal links even when they are physically faster; rank checks cannot be bypassed by buying tickets or moving wealth.

### Six-coin fare rule

- Base storage is an integer number of **Tzorbania**. 10 of one tier always convert to the next: Tzorbania → Eucolonia → Gargetia → Veneirosa → Isilvora → Mahovia. Only Mahovia has no upper cap.
- `fareMinorUnits = ceil(base + straightLineKm × distanceTariff)` with documented mountain modifiers for road/rail; portal adds 15% field-security overhead. The ledger stores the actual integer minor units, and the decomposed coins are for display.
- Portal route costs are **government ledger debits**, never ordinary public ticket prices. No rank means no legal boarding even with sufficient Mahovia.

| Mode | Base Tzorbania | Per straight-line km Tzorbania |
|---|---:|---:|
| Caravan | 40 | 6 |
| Ferry | 70 | 5 |
| Totoafi Train | 140 | 4 |
| Wheeled Skyship | 900 | 14 |
| Wheeled Submarine | 450 | 12 |
| Restricted Authority Portal | 12000 | 22 |
| Steamship | 100 | 5 |

