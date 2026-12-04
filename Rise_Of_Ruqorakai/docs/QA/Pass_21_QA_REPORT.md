# Rise of Ruqorakai — Playable Pass 21 (2026-11-23)

## Sources, preservation, and authority

Built on the user-supplied working **Pass 20** browser game, revised creation instructions, revised transport/province/settlement package, 20-matte 3D dice collections, Classical Belavadós documentation, and authored ending cinematic. Existing gameplay still uses the **12-token seeded Current deck** in `script/js/game/rules.js`, not arbitrary d20 totals. 3D dice remain an equipable **visual representation** of committed Current draws (canonical d6 face = Current + 3); all physical dice sizes remain accessible for free throws, which do *not* alter gameplay. The equipped collection remains saved in `character.sheetExtras.diceCollection`; the character sheet's dice ledger continues to open the complete 3D Reliquary.

**Actual implemented changes in this pass**

1. **End credits:** `assets/game/Belavados_End_Credits.html` is the exact supplied standalone film with video embedded. The fixed Belavadós destruction in 276 CE reveals a working "Watch the ending cinematic and credits" link after the story is finished; no premature preview in ordinary branching play. Creator donation/follow link and centered credit text are preserved in the original file.
2. **Three newly playable source-named combat techniques** (catalog IDs unchanged): `tech-measured-shot` (bow/crossbow, observed distant/reach target, +1 effort, Breath 1, physically expended projectile); `tech-hidden-angle` (concealed light weapon, +2 effort and +1 impact, Breath 2, one consumed concealed opening); `tech-controlled-end` (any weapon, living physically containable target, Breath 1, nonlethal capture at one remaining target Vitality; ends the encounter without lethal finishing damage).
3. **Physical ammunition:** start with a proposed game supply of 8 arrows, 6 bolts and 10 sling stones; spending occurs when a shot is committed, **including misses**, once in the save transaction. Crossbows must be spanned in a separate one-beat exchange after each shot (1 Breath and a Current check, enemy responds). Unspanned and ammunition-free shots are blocked. At a market, a proposed six-Tzorbania bundle refills a bounded quantity of each; the purchasable supply is not mistaken for Totoafi, magic or invented canonical market prices. The inventory UI displays remaining ammo.
4. **All 28 standalone province HTMLs:** `assets/atlas/locations/*.html` now embed one additional offline-capable interactive panel with **all eleven independent school identities** and source-directed school matchups (`-1/0/+1` hostile pressure only), saved seeded Current practice in a **standalone local journal**, indexed study venues from original settlement records, duplicate-attempt prevention, exposed-pressure disadvantage, and a limited Totoafi Charge-Unit illustration (the actual engine/Thundercoil fuel; Dothwebia is the coupling medium, never the fuel). The original maps, 163+ existing settlements, prior martial, psionic, fieldwork and NPC content are untouched. **Dossier practice is independent of the campaign** and never grants real XP, school rank, loot or alignment changes.
5. **Backwards-compatible save field:** optional `projectiles: {arrows,bolts,stones}` with non-negative safe integer bounds and explicit validation; older saves without the field acquire a starting pouch on first eligible shot. No changed class, deity, alignment, place, NPC or transport IDs.
6. Relevant source manuals and JSON geography additions from the revised transport archive have been carried into the playable game's docs/data **only where absent**; newer Pass 20 source files were not overwritten.

## Source-specific combat semantics

- `docs/guides/combat/Combat_Rules.md`: Might/Finesse/etc. eight facets; one five-fictional-second coherent tactic per beat; separate Current draw for each combatant; successes and risks applied once through existing transaction/chronicle.
- `docs/guides/combat/Techniques_and_Conditions.md`: existing technique catalogue of **20 techniques** (including Plain Contact) remains. **14 are executable** in the game (13 selectable in combat plus the default Plain Contact strike); six remain catalog/reference-only: Second Line, Unseat, Untie Hand, Split Reach, Rider Line and Strain Cut.
- `docs/guides/magic/Spellcasting_Rules.md`, `Eleven_Schools.md`, `json/game/reliquary_current_rules.json`: the eleven schools remain distinct from classes and deities, with +/-1 directed hostile-effect pressure, not multiplicative damage. School-school practice in standalone dossiers is not a completed hostile counterspell engine.
- `docs/guides/technology/Totoafi_Thundercoil_Engineering.md`: all Thundercoils and engines consume energy derived from naturally occurring mineable Totoafi. Dothwebia is separate, not an alternative energy source. Personal Aether and Focus are distinct.

## Reproducible verification (run in project folder)

`python docs/QA/Pass_21_Browser_Regression.py` and `python docs/QA/Pass_20_Browser_Regression.py` use offline HTML injection with Chromium/Playwright, no network services.

| Test | Status | Evidence |
|---|---|---|
| Prior Pass 20 interactive combat and provincial flows | **PASS** | Cover→Return Cut, no grapple double damage, Low Slip, Dispel, 3D dice-equipped game state, mobile province |
| Crossbow shot/reload/save | **PASS** | Ammo decremented on committed shot, blocked second shot without spanning, reload separately used two seeded Current tokens, save valid |
| Measured Shot | **PASS** | Source weapon and distance gating, +1 effort, arrow decremented, Current history saved |
| Controlled End | **PASS** | Living target capture ends encounter without lethal finishing blow, retains one target Vitality in action ledger |
| Province school/engineering | **PASS** | 11 schools, indexed venue, one-attempt local journal, 390px mobile viewport, bounded Totoafi calculator and blocked invalid pulse |
| 28 original province map payloads | **PASS** | All 28 original markup/data bytes identical before appended panel |
| 20 complete 3D dice collections | **PASS** | 32 / 32 asset files byte-identical to user-supplied Pass 20 (includes textures/audio/geometry) |
| Source JS and JSON | **PASS** | 54 game JavaScript files parsed, all executable province script blocks pass syntax, 119 JSON documents parsed |
| End credits media | **PASS** | Complete attached authored self-contained HTML copied byte-for-byte; terminal-story link inserted |
| Physical WebGL/audio output | **NOT VERIFIED** | Asset and renderer integrity confirmed; actual GPU/audio output not independently certified |
| Direct `file://` multi-folder runtime | **NOT VERIFIED** | Interactive tests use Chromium with in-memory offline HTML harness |
| All source techniques/spells/hostile counterspell | **NOT IMPLEMENTED** | Six named techniques still reference-only, other spells still use existing bounded eligible-target rules |
| Full school and Totoafi simulation in *main* campaign | **NOT IMPLEMENTED** | All 28 dossiers have bounded separate practice; the main game retains original partial magic/technology mechanics |

## Handoff / limitations

Open `Rise of Ruqorakai/index.html` with its adjacent `assets`, `script`, `style`, `json`, and `docs` folders. The playable build is a **substantial but incomplete solo RPG**, not a certified complete simulation of the attached canon. Future work should complete six source techniques with multi-target/companion/mount systems, simultaneous hostile Counterspell/Reflect and full defensive school selection, game-state-integrated provincial choices with NPC knowledge, full thundercoil/transport fuel use, authored school spell targets, and reliable endgame branch playthrough automation. Avoid importing arbitrary commercial d20 rules or claiming the educational province panels grant campaign XP.
