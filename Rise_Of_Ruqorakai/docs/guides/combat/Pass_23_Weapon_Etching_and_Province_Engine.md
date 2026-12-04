# Pass 23 — source-backed weapon etching, Strain Cut, and province engine journals

This guide is for implemented mechanics only, not a claim to complete every `enchantments.json` entry.

**Equipment instance:** the owned weapon instance stores `etchingId` and `etchingStatus`; its catalogue ID, name, durability, slot and equipped state are unchanged. Two implemented etchings are `enchant-etched-return` and `enchant-short-circuit`. At an accessible market station, require a compatible working weapon (at least two durability), the respective independently trained school at rank 4, 12 copper (proposed game service), and the catalog's two Aether. A second etching on the same weapon is refused. Legacy saves with no etching load unchanged. A malformed or impossible etching fails validation.

**Strain Cut:** requires a Short Circuit-equipped weapon, an animated construct, near band, 2 Breath, 1 Aether. One current against the opponent's existing pressure; opponent simultaneously draws its one Current; on a decisive player contact apply `offbalance 1` to the opponent's next physical defense (not its incoming attack), then consume it. No automatic spread across targets, no extra strike, no change to 12-token Current composition. A verified Watcher isolator discovery gives one contextual preparation against that watcher only.

**Etched Return:** on a missed contact, restore one Breath (not beyond the character-derived maximum), maximum once per combat encounter. This does not generate Breath without an attempted contact or duplicate an action.

**Plain Contact:** is the selectable standard attack from `techniques.json`: no Breath fee, single target and one impact. A bow or crossbow requires an actual arrow/bolt and an already spanned crossbow; those resources are consumed even on a miss.

**Province engine study:** all 28 documents get an additional study panel with their *actual province settlement identifiers*. Proposed engine kind, demand in fictional Charge Units, Totoafi fuel budget and separate Dothwebia coupling limit are input explicitly. A commitment succeeds only when demand ≤ both budgets; thereafter the UI displays remaining fuel and records the unique local case. It cannot book travel, spend in-game currency, create a canonical industrial facility or reward a main character. It runs after the source's asynchronous province data decoding; earlier interactive map and scripts remain unchanged.

All game outcomes remain serialized into the existing main save, apart from the province stand-alone study journals which are explicitly separate. The exact uploaded end-credits video and HTML stay at `assets/game/Belavados_End_Credits.html` and the Post-276 safety boundary remains intact.
