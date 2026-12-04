# Aza’ran six-denomination currency and trade accounting
This is the author-specified currency replacement. No copper/silver/gold/platinum/electrum coin ladder is canonical for this game's money. Names and order here are exact and are unrelated to the Earth-metal colors of raw resources. The game internally stores a single **nonnegative integer number of Tzorbania** as a **decimal string**, because Mahovia is unlimited and JavaScript numbers have limited integer precision.

## Fixed denominations (lowest to highest)

| Symbol | Coin | Base Tzorbania value | Digits displayed | Conversion |
|---|---|---:|---|---|
| 🟠 | **Tzorbania** | 1 | 0–9 | 10 = 1 Eucolonia |
| 🟤 | **Eucolonia** | 10 | 0–9 | 10 = 1 Gargetia |
| ⚪ | **Gargetia** | 100 | 0–9 | 10 = 1 Veneirosa |
| 🟢 | **Veneirosa** | 1,000 | 0–9 | 10 = 1 Isilvora |
| 🟡 | **Isilvora** | 10,000 | 0–9 | 10 = 1 Mahovia |
| 🔷 | **Mahovia** | 100,000 | Unlimited | Top denomination |

## Integer accounting and wallets

For integer `V` in **Tzorbania**, denomination `i` from 0 to 4 has `floor(V / 10^i) % 10` coins; **Mahovia** gets `floor(V / 100000)`, with no limit. This is **display normalization**, not a penalty or exchange fee. The total value is preserved by carrying between digits. Example: **123,456 Tzorbania** displays as **1 🔷 Mahovia + 2 🟡 Isilvora + 3 🟢 Veneirosa + 4 ⚪ Gargetia + 5 🟤 Eucolonia + 6 🟠 Tzorbania**. **1,000,000** Tzorbania is **10 Mahovia**, not capped at 9.

Store only the integer minor units. A payment may transfer from one wallet to another with a stable event ID. On reload, the same transaction does not fire twice. Insufficient funds must offer clear fallback (barter, credit agreement, job, ask sponsor, delay, decline) rather than making the amount negative silently. Explicit debt exists as a separate signed liability object; it does not become a negative coin count.

**Transition compatibility:** Older prototype item fields named `valueCopper` and a starting package described as “20 copper” are transitional numeric amounts, not the new currency identity. The revised data adds `valueMinorUnits` and `currencyId`, retains old source values for review, and changes player-facing starter wording to **20 Tzorbania = 2 Eucolonia**. Exact regional prices and transport fares have **not** been declared canonical. Do not display the deprecated field in the live interface once migrated.

**World simulation:** Wages, shop stock, households, repair bills, rent, fees, taxes, restitution, alchemical ingredients, ferry fare and tolls must all specify a quantity in minor units plus provenance. A faction cannot simply create money whenever a dialogue reward is repeated. Trades alter physical stock and the witness ledger, so shortages and reputations arise from actual events.

**Data source:** `references/game_data/currency.json`. Use base-10 integer arithmetic; never float coin conversion.


## Passenger transport fares
Published proposed schedules and tariffs store exact passenger fares as base-10 **integer Tzorbania minor units**, normalized to Eucolonia, Gargetia, Veneirosa, Isilvora and unlimited Mahovia. `json/atlas/transport__transport_fares_six_coin.json` documents route fare coefficients. Official-only portal transfers post security/energy expenses to an authorized treasury ledger, **not public ticket sales**.
