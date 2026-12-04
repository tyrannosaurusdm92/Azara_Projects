# Rise of Ruqorakai · Pass 18 QA and implementation log

**Baseline:** User-provided Pass 17 complete TAR.GZ. **Authority:** supplied revised game instructions; November 21 Transport Revision’s `docs/guides/psionics/` and `docs/references/game_data/psionic_abilities.json`; Classical 213 CE maps and existing game runtime. No changes to the Eight-Axis Covenant, source transportation IDs, Totoafi fuel rules, Jaspey non-humanoid anatomy, or 276 CE catastrophe.

## Delivered implementation

- 79 original Focus techniques preserved in `json/psionic_abilities.json` and in the browser-accessible `script/js/game/psionic_catalog.js` with their exact original names, descriptions, areas, requirements, and source statuses. All eleven spell schools and preexisting magic/weapon/class catalogues stay intact. Do not interpret the complete catalogue as 79 executed effects.
- Four **bounded novice effects actually implemented** in the main game: Stillpoint Breath (one local pressure reduction), Telltale Grain (source site mechanical observation), Quiet Ledger (once-only preparation for a later witnessed claim), and Grain-Choice (source terrain preparation for Fieldcraft). Techniques are targeted, cost Focus even on failure, use one native Current draw, and cannot reroll identical targets. Both successful and failed committed attempts persist in saves. Other 75 abilities remain catalogued/reference-only.
- An **optional** introduction at mapped guild/educational/library/arcane venues for non-Aza’raans. Aza’raan Uxrowo DNA provides innate novice eligibility; trained Psionist paths also qualify, never by providing spell school rank. No unsolicited telepathic access and no automatic deity/alignment evidence. Training/ability successes are game mechanics using original source identity, not canonical historical claims.
- `script/js/game/classical.js` mounts the accessible on-map Focus panel and selects the source target when a player inspects a building or person. `script/js/game/provincial_fieldplay.js` consumes relevant recorded one-use mental preparation in its ordinary checks. `script/js/app/validation.js` rejects invalid Focus records and retains full legacy-save compatibility when new optional fields are missing.
- All **28 standalone province HTML files** in `assets/atlas/locations` contain new offline Focus study controls. They explicitly keep independent, local-only study journals; actual campaign state and equipped 3D dice live in `index.html`. All 28 preserve original compressed map blocks. The original 189 settlement biome ledger and original atlas images are unchanged.
- Full 3D dice studio and 21 existing equipped finishes (20 matte plus mixed) unchanged **byte for byte versus Pass 17** across all 32 files. The integrated `js/app.js` intentionally differs from the original unattached dice source to permit previous game/dice messaging; this pass makes no dice alterations. Native deck retains exactly twelve signed Current tokens, not d20 DC mathematics. Every new campaign draw passes through the existing game transaction and its equipped dice presentation.

## Test matrix

| Check | Result | Notes |
| --- | --- | --- |
| Pass 18 Focus rules in Node | PASS | 79 records, gates, Focus costs, one-use Current, witnessed evidence, prep, save tamper rejection, alignment isolation |
| Pass 18 standalone province Chromium | PASS | 1200px and 390px; local Focus, one-commit records, no JS exceptions or overflow |
| Pass 18 main game Chromium | PASS | in-memory application; equipped Moonspire Current, transaction, save, no reroll, no uncaught JS |
| Pass 5/6/12/13/14/16/17 Node regressions | PASS | Older gameplay, transport, races, fieldwork, biome rules preserved |
| 28 province JS syntax blocks | PASS | new scripts parsed with Node, including existing app scripts |
| 32 integrated dice file integrity versus Pass 17 | PASS | all SHA-256 identical |
| Original compressed provincial map blocks | PASS | byte-for-byte unchanged across 28 province HTML files |
| 3D WebGL tumbling, actual audible dice roll | NOT VERIFIED | GPU/audio restrictions in sandbox; no invented success claim |
| Direct file:// double-click navigation | NOT VERIFIED | Chromium in-memory smoke only; needs end-user browser |
| Remaining advanced psionics, mass targeting, counters, full spell roster | NOT IMPLEMENTED | Source records preserved, not represented as playable powers |
| Manual 200–400 hour full-playthrough content testing | NOT VERIFIED | Lengths are design projections only |

## Limitations and later work

Novel training venue procedure and source-based local pressure (5–7) are **new game-design interpretation**, not author-attested historical practices. Simulated NPC schedules are not historical evidence; Quiet Ledger requires an ordinary recorded interview and cannot extract private memories. Additional psionic ranks can be validated and imported, but **advanced rank promotion/training is not yet a functioning UI**. A stable series of specific province encounters, consent-gated telepathic exchange, psionic area geometry, spells, countermeasures, equipment durability, and fully authored quests are still substantial missing systems.

The game remains a multi-file offline browser RPG; extract the full handoff and open `Rise of Ruqorakai/index.html`. Do not attempt to run individual source JS files as stand-alone games.
