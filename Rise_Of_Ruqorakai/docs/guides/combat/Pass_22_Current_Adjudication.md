# Pass 22 — Committed Current checks, not a d20 replacement

The browser game retains the **exact twelve seeded Current tokens:** `[-2,-2,-1,-1,-1,0,0,0,1,1,1,2]`. A standard check is `facet + trained focus + bounded tool / prep / risk + Current − pressure`. The equipped visual d6 shows `Current+3`, once committed. All 20 matte collections and d4/d6/d8/d10/d12/d20/d100 models remain accessible; **only Current is authoritative** for campaign outcomes. Dice are equipped on the character sheet and retained across JSON export/import.

## New optional campaign adjudicator

- **Skill:** use the selected skill's documented default facet and actual saved rank; one Current. Player declares a unique stake/site/day and pressure 4–13. Base Breath cost: 1. No auto-quest or XP.
- **Saving:** Body uses Vigor+Care, Mind Resolve+Warding, Ward Attunement+Warding; one Current. This saves a player-led bounded resistance result, **not** an automatic cure, immunity or wound cancellation. No cost unless a separate authored scene adds one.
- **Opposed:** selected skill + facet against an explicitly recorded defender effort 2–12; one player and one defender Current drawn sequentially; higher total wins, ties defend. Cost 1 Breath. Simultaneous attempt: no free second tactic.
- **School focus:** trained school rank at least 1, independent of class or deity; 1 Aether and one Current; this is a focused exercise, not an arbitrary spell effect or rank unlock.
- **Advantage:** when the player explicitly cites an already recorded clue relevant to their *current local area*, 1 extra preparation (bounded by normal caps); no double draw.
- **Disadvantage:** at Exposure ≥3, pressure +1. If both apply, both are visible and independently recorded; don't silently cancel, stack multiple fictional sources or grant free deity/ancestry virtue.

Each action is atomic via the game's existing transaction ledger. Identical stake/type/site/day is a once-only resolution. No freeform check can counterfeit canonical witness knowledge, campaign quest results, historical records or the Covenant ledger. Invalid imported ledgers are rejected. The same Current stream is used by class trials, magic, attacks, psionics, alchemy and navigation where those existing runtime systems already call `RR_RULES.effort`; do not substitute arbitrary physical d20 rolls.
