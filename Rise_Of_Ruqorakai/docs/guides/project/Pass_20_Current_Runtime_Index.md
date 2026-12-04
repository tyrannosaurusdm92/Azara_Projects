# Pass 20 active runtime sources — Read this first

The **actual runnable game** is `Rise of Ruqorakai/index.html`, with active implementation files:

- `script/js/game/combat.js` — technique gating, ten named active selectable techniques
- `script/js/app/app.js` — simultaneous combat and proposed survey-gate Dispel encounter
- `script/js/game/magic.js` — school-gated post-application Dispel (distinct from Counterspell)
- `script/js/app/validation.js` — imported-save validation for new combat fields
- `json/game/combat_technique_runtime_coverage.json` — 20 technique identities, 11 actually implemented including Plain Contact
- `assets/atlas/locations/*.html` — 28 autonomous provincial viewers, each with an embedded martial studies panel; no external runtime required

All original integrated 3D dice files in `assets/dice/` are retained without alteration. The dice collection choice is stored in the character sheet's `sheetExtras.diceCollection` and persists across saved play; the physical animation is the presentation layer of the authoritative Current deck.

**Transport-revision Library ZIP supplement note:** The earlier 2026-11-21 and Pass 17–19 files in the transport archive remain historical snapshots. For **Pass 20 runtime code**, prefer the new archive's `script/js/pass20_*.js` files over the older unversioned `script/js/app/app.js`, `script/js/game/magic.js`, etc. Those pass20 files are source copies matching the active game. Do not concatenate two versions of the same game engine; use one complete Pass 20 game build. The archive serves as reusable world/rules documentation, not a runnable replacement for the complete game.

**Canon:** Source statuses remain distinct. The faulty survey-gate encounter and its local Aether cost are explicitly proposed game mechanics. No source rule makes physical dice independent combat RNG, assigns deity faith by class, invents an extra magic school, or allows travel in living Belavadós after 276 CE.
