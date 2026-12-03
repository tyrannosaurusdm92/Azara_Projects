# Eight-axis covenant, exact bands and lookup

Each axis records evidence about a different behavioral question. **Altruism:** self-interested ↔ prioritizing others at cost. **Lawfulness:** defying imposed structures ↔ using formal procedures. **Cooperation:** direct opposition ↔ negotiated shared action. **Honor:** breaking obligations and trust ↔ keeping them with accountability. **Mercy:** accepting avoidable harshness ↔ limiting harm to vulnerable or defeated people. **Transformation:** preserving an institution or environment ↔ changing it. **Autonomy:** duty-bound ↔ self-directed. **Restraint:** impulsive misuse of power ↔ deliberate regulation. These are independent tendencies, not a judgment of goodness; mercy may coexist with confrontation, lawful conduct with selfish aims, and duty with generosity. The verbatim formal definitions and limitations are in the supplied covenant; game code must never overwrite their endpoints based on superficial character labels.

All eight scores are integers 0–3000. The active bands are 0–749 `DEFINING_LOW`, 750–1499 `CONTESTED_LOW`, exactly 1500 `PIVOT`, 1501–2249 `CONTESTED_HIGH`, 2250–3000 `DEFINING_HIGH`. A named profile uses only the first four axes. Low and contested low map to LOW; exact Pivot maps to NEUTRAL; contested high and defining high map to HIGH. The key digits use a **nonuniform order established by the supplied 81-type catalogue**:

| Axis | LOW | NEUTRAL | HIGH |
| --- | --- | --- | --- |
| Altruism | 0 | 1 | 2 |
| Lawfulness | 2 | 1 | 0 |
| Cooperation | 2 | 1 | 0 |
| Honor | 0 | 1 | 2 |

Join digits in the order Altruism, Lawfulness, Cooperation, Honor. Find the exact `catalog.key`, then use the original ID, name and description unchanged. A profile score of 1500 on every axis resolves to key `1111`, ID `AZA-ALN-041` and the canonical name from the catalogue. Do not derive a digit from alphabetic sorting of title words, and do not widen Pivot to a range. The remaining four axes continue to control separate dialogues and self-reflection, never the title key.

**Example:** scores Altruism 2500, Lawfulness 1000, Cooperation 1500, Honor 500 give slots HIGH/LOW/NEUTRAL/LOW and key `2210`. The catalogue entry with key 2210 determines its exact title; a mercy score of 3000 does not change that title, but can open a surrender dialogue. Every new score recomputes bands and name without hysteresis.
