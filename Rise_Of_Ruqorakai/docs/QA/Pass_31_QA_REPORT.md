# Pass 31 verification

Baseline: supplied Pass 30 complete build. Source inputs inspected: author's revised school disciplines (exact match to retained reference), spell catalogue and casting/ritual guides; supplied lore and instructions retained; supplied Classical, transport and dice archive inventories checked. No historical records rewritten. New modules are `arcane_maintenance_pass31.js` and `province_maintenance_pass31.js`.

## Verified in Chromium

`python docs/QA/Pass_31_Browser_Regression.py` (offline in-memory application harness, 1280px desktop and 390px Aelvanyr standalone dossier, localStorage stub):

- Actual Watcher study, Mark of Closure UI, paid first placement, low-Restraint +2 on optional renewal only after failed stealth, successful and failed renewal, exact deck and resource changes, independent shutdown preparation 2 versus 1, duplicate denial, tampered modifier rejection, restored saved result and scene expiry.
- Actual Countercurrent encounter, paid Glass Equation interrupts one paid Silt Lance without damage, two draws, enemy Aether persists after retreat/reentry, equipped moonspire collection survives. Failure consumes the same resources and allows ordinary incoming contact. Exact low-Restraint band boundaries checked.
- Decoded Aelvanyr workshop, finite costs and one-time actions, responsive width, no page errors. Other province files checked for byte-exact previous prefix and identical new module; not individually browser-played.
- Targeted `Pass_20_Browser_Regression.py` through `Pass_30_Browser_Regression.py`: 11/11 exit zero. This includes prior ending/restart/restore, equipped dice, archetypes and reallocation, field checks and magic, psionics and workshops. No claim that every game feature has been tested.

## Asset and syntax checks

28/28 province HTMLs preserve prior bytes; 32/32 integrated dice files unchanged from Pass 30; supplied cinematic matches exact bytes at `assets/game/Belavados_End_Credits.html`. Node syntax: 79 JavaScript files. JSON parse: 120 files. No changes to the source spell catalogue or 11-school matchup chart. All original cumulative overlay entries preserved unless explicitly replaced by an updated runtime/guide file. Archive integrity checked by packaging script.

## Limitations

The browser tests used an inline offline harness, not direct `file://` navigation or full native audiovisual rendering. New combat gate is limited to the existing practice shell with a live Silt Lance pattern; no general enemy caster AI, creature-form shapeshifting or universal maintenance timer. The seal is one proposed application to the existing one-time survey expedition. Province exercises are independent practice, not synced progression. See the Pass 31 mechanics guide and implementation status for remaining work.
