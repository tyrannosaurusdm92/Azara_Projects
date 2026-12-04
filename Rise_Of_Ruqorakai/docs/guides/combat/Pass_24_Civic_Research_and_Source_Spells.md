# Pass 24 — Source-backed spells and provincial research continuity

**Scope:** incremental, single-player offline-browser gameplay; NOT a new canonical Aza’ra historical source, not a complete implementation of all 66 spells, and not a D&D advantage/disadvantage or d20 replacement.

## Executable spell additions

`script/js/game/magic.js` extends the existing target-limited learned-spell system (the authoritative spell catalogue remains `json/game/spells.json`):

- **Vein Quiet** — Blood, source rank/cost enforced. Requires a genuinely injured or bleeding consenting caster; reduces up to 2 bleeding severity and recovers at most 3 Vitality. Does not remove wounds. Works in supported field scenes and battles.
- **Fungal Accord** — Nature, rank/cost enforced. Requires a physical living enemy and a forest scene, representing a contextual living-web medium. A successful hostile contact slows for two beats and deals no extra weapon impact; failure still spends the listed Aether. This is proposed scene logic, not an assertion that every historical wood contained a specific fungus.
- **Kiln Break** — Elemental, rank/cost enforced. Only a source-indexed animated remnant with an actual authored machine/heat joint, such as the rail Watcher, is an eligible target; successful contact applies the listed spell impact and a two-beat machine stall. It cannot damage arbitrary living targets through this route.
- **Echo Witness** — Spirit, rank/cost enforced. On the existing survey gate, records an expressly **uncertain**, unverified place imprint. No NPC is declared a witness; no quest clearance or Covenant evidence is awarded.
- **Night Map** — Dream, only at an already accessible forest/cave route, records a symbolic, uncertain route impression. It cannot invent an exit or destination.
- **Painted Door** — Illusion, only inside an existing cave passage, records a contrast-based *possible* bypass without generating a new doorway.
- **Counterweight Script** — Arcane, only on the existing survey gate mechanism, records an uncertain load-model observation, not a verified shutdown code.

The last four field spells each still require their source catalog rank, Aether and committed Current. The source says uncertainty must be recorded for imprints/dreams and physical gates cannot be invented. Caster consent is assumed only for the player treating themself; other NPC consent is NOT inferred.

**Hostile control correction:** in `script/js/app/app.js`, controls (e.g. Fungal Accord) now use source-indexed opponent pressure rather than a flat six; damage, spells and skills still use the same authoritative 12-token Current deck and one coherent tactic per beat. Directed school matchup bonuses for source-indexed enemy schools remain to be implemented only when a defender has an authored magical focus. No generic extra die roll replaces Current.

## Read-only dossier field-notes import

Every standalone province dossier already supports `Export dossier notes`. Pass 24 adds **Import independent dossier notes** to the main **Classical streets** screen. It accepts only `ruqorakai.dossier.study.v1` JSON notes; checks the province against the 28 canonical/proposed index entries and every observation and lead's settlement/province relationship; bounds data size, current values, cycle day and other fields; normalizes contents and calculates a SHA-256 content digest. It blocks repeated imports and refuses malformed or tampered campaign records on save load. `script/js/game/dossier_bridge_pass24.js` owns this logic and `script/js/app/validation.js` validates the optional new ledger.

The resulting `state.dossierArchives` items are specifically **external unverified research**. Import does **not** modify game Current, combat, class, spell ranks, XP, money, NPC knowledge, trust, faction relations, Eight-Axis Covenant, quest completion or canonical history. The exact visual dice collection equipped on the authored character sheet survives unchanged. Older saves can omit `dossierArchives`.

## 28 standalone province additions

Each `assets/atlas/locations/*.html` retains all older source payloads and original programs; `script/js/atlas/province_response_pass24.js` is appended **once** to each. The new panel reads that province's actual decoded `core.settlements`, `core.locations` and optional `core.npcs`. Players select two distinct source-indexed locations in one settlement, a relief / archive / consent-first response approach, and optionally a recorded potential witness. It commits one bounded 12-token Current result per settlement and strategy to the *local* browser journal. No duplicate rerolls, invented surveyed adjacency, implied NPC consent, goods, expenses, quest completions, Campaign Current, or XP. If there are fewer than two distinct indexed locations, the exercise is correctly disabled.

These two tools are not equivalent: the earlier field-note export can be imported as an *unverified archival annotation*; the Pass 24 response-study ledger remains independent and is not silently added to character statistics.

## Sources and preservation

- `docs/guides/magic/{Spell_Catalogue,Spellcasting_Rules,Advanced_Magic_and_Rituals}.md`, `json/game/spells.json` and `json/game/magic_schools.json`
- `docs/guides/combat/{Combat_Rules,Techniques_and_Conditions,Arcane_Reliquary_Current_Checks}.md`
- `docs/guides/world/{Belavados_Historical_Reference,Transportation_Mathematics_and_Public_Services}.md`; the user-supplied author introduction, source hierarchy and the 75 CE/276 CE dates.
- `docs/guides/quests/{Field_Operations_Chapter_Map,Quest_Framework_and_Examples}.md`; standalone province source data from the transport package.
- `assets/game/Belavados_End_Credits.html` remains byte-identical to the supplied HTML with its embedded video and retains the Pass 22 post-finale in-game dialog. Hris’maa remains an unexplained whisper.

**Still incomplete:** The remaining five universal combat techniques requiring mounts, held-object, paired-weapon or multi-actor systems; most of the full 66-spell collection and reactive spell-on-spell counters; material-grade crafting and deeper transport/fuel logistics; direct campaign quest consequences from province studies. None of these were advertised as finished.
