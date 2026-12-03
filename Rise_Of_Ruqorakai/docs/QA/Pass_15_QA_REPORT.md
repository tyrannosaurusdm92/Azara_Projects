# Rise of Ruqorakai — Pass 15 QA

**Baseline:** Uploaded Pass 14 TAR.GZ; complete user-supplied Arcane Dice Reliquary ZIP; existing integrated rules plus revised master instructions.

## Tests and results

| Category | Result | Evidence |
| --- | --- | --- |
| Dice package | PASS | Twenty individual matte palette CSS files, Seven types d4/d6/d8/d10/d12/d20/d100 plus mixed, 3D renderer, Three.js, Cannon.js, shared audio. All local relative paths. |
| Dice source and licensing | PASS with caveat | User-supplied README, LICENSES and SOURCES inspected; independent source sound-file license not verified. |
| Character creation | PASS | Browser created a full-sheet Jaspey character with equipped Solstice Alchemy dice and verified saved selection. |
| Live equipped dice | PASS | Browser changed game-sheet selector to Fateweaver and verified campaign save and import validation. |
| Source-deck preservation | PASS | Browser drew a token via `RR_RULES.effort`; saved event/Current stayed within −2…+2; modal appeared and logged the result without a second game draw. |
| Two dice in combat-style exchange | PASS | Two actual seeded draws in a single transaction recorded individually and appeared in the Current-history ledger. Renderer accepts 1–4 forced *visual* d6 faces Current+3. |
| Malicious import | PASS | Impossible Current and unknown equipped collection rejected. Earlier saves with missing optional fields remain valid. |
| Syntax/data | PASS | All 133 JSON files parsed; all 216 JS files passed `node --check`, including installed dice vendor sources. |
| Pass 5/6 gameplay regressions | PASS | Both automated suites passed. |
| Pass 12/13 documented mechanics | PASS | Both source/rules suites passed. |
| Pass 14 transportation engine | PASS | 189 nodes, 948 services, 21h/240d timeline, restricted portals, underwater and currency checks. |
| Pass 14 Chromium gameplay | PASS | Browser test of Jaspey, schedules, payment, spore ability, migration, 390px layout and no page errors. |
| Pass 15 Chromium gameplay | PASS | Original creator/in-game sheet, dice equip persistence, two-draw transaction and forged-save rejection. |
| Original 3D physical renderer | NOT VERIFIED | This sandbox's Chromium cannot create a WebGL context (`getExtension` on null); supplied physics source retained byte-equivalent except new message controls and forced visual results. Actual tumbling and face orientation need GPU-enabled verification. |
| Dice audio heard | NOT VERIFIED | Bundled unchanged 29,927-byte roll MP3. No real audio-output verification in sandbox; browser gesture/sound behavior needs device test. |
| Direct `file://` opening | NOT VERIFIED | Current sandbox blocks direct file browser navigation; inline app browser tests and local path/source inspection performed. |
| Legacy Pass 7/8 travel fixture | HISTORICAL CONFLICT | Old tests assume free one-/three-day travel. Pass 14's timetable/fare model deliberately supersedes those expectations. |
| Complete advanced spell/class and story systems | NOT IMPLEMENTED | Still large development gaps; no claim of 200+ hours measured game. |

## Manual acceptance checklist on a player device
1. Extract project, open `Rise of Ruqorakai/index.html` without a server.
2. Create character using the original sheet; choose Solstice Alchemy as equipped collection.
3. Open 3D Dice and verify the selected palette, the twenty sets, All 7 and each d4–d100, real tumbling, swipe, roll sound.
4. During game, change collection in full character sheet and reopen Reliquary; selection should match.
5. Resolve one quest effort/current check or combat exchange, inspect the supplied animated d6(s) and the textual Current, and verify Chronicle history.
6. Export and import a campaign and verify equipped color and deck progression remain unchanged.

## Source and protection notes
- Neither the eight-axis Covenant nor class, spell, weapon, transport or story rules were replaced with generic dice formulas. All random resolution remains from the actual seeded Current deck.
- `assets/dice/docs/` contains the original user-supplied credits and licensing caveat. Publication rights for that source sound should be independently established before distributing the project to third parties.
