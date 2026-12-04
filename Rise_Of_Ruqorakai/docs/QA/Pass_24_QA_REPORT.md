# Rise of Ruqorakai — Pass 24 QA and implementation report

**Base:** user-supplied playable Pass 23 TAR.GZ, plus Classical Belavadós, transport/province, 20 matte 3D dice, the revised game instructions, the author's Hris’maa and Iron Dominion chronology, and the supplied standalone end-credit HTML. Date: 2026-11-23.

## Implemented (not mockups)

1. Seven more source-catalogue spell targets, including source-ranked actual Blood care, Nature control, Elemental machine contact, Spirit uncertain imprint, Dream route, Illusion cave contrast and Arcane mechanism modelling. See `docs/guides/combat/Pass_24_Civic_Research_and_Source_Spells.md` for exact limits.
2. Hostile **control** casts now face the actual source-indexed foe pressure (no unconditional pressure six). Casts use existing Aether costs and the persistent 12-token Current deck, not independent d20 rolls or extra party members.
3. Validated read-only import of `ruqorakai.dossier.study.v1` standalone province exports into the campaign's new optional `dossierArchives` ledger. Duplicate, malformed, unrelated, or altered entries are rejected. This never grants treasure, XP, alignment, quest progress or NPC knowledge.
4. New playable witness and two-location civic-response model in **all 28 individual province HTML dossiers** using each one's actual decoded indexed settlements, places and optional NPCs; each record uses bounded local Current and blocks repeats. Independent study only.
5. Kept the previously authored character sheet, original visual dice collection, source 12-token Current draw, prior 20–23 combat and etching functions, existing narrative chronology and gated in-game end credits.

## Tests

| Check | Outcome | Detail |
|---|---|---|
| Pass 24 Chromium regression | **PASS** | Vein Quiet cost and actual care; Echo Witness uncertain record; source blood/nature/elemental gates; Fungal Accord slow; Kiln Break machine impact; read-only province import; digest duplication/tamper validation; Moonspire equipped & Current unchanged; standalone source-decoded Aelvanyr response check at 390px; no uncaught page exceptions. |
| Pass 20 Chromium regression | **PASS** | Cover/Return Cut, grapple, Low Slip, False Opening, withdrawal and Current. |
| Pass 21 Chromium regression | **PASS** | Physical arrows/bolts, reload, Measured Shot, Controlled End, school study, 390px province. |
| Pass 22 Chromium regression | **PASS** | Opposed/saving/trained-school checks, Current, dice, credits gated and return, province study. |
| Pass 23 Chromium regression | **PASS** | Etching, Strain Cut, Short Circuit, Etched Return, finite Totoafi and Dothwebia coupling studies. |
| JavaScript syntax | **PASS** | All executable source scripts compile under `node --check`. |
| JSON syntax | **PASS** | 119 JSON source files parse. |
| Province source preservation | **PASS** | 28 original HTMLs preserved as byte-identical prefixes to their appended Pass 24 panel. |
| Dice asset preservation | **PASS** | 32/32 dice asset files SHA256-identical to the Pass 23 baseline. |
| Credits preservation | **PASS** | `assets/game/Belavados_End_Credits.html` identical to the user-supplied 4,537,511-byte HTML. |
| Real direct `file://` double-click launch | **UNVERIFIED** | Browser automation executes an in-memory offline harness because the sandbox forbids local file navigation. |
| Entire 28-dossier dynamic browser pass | **PARTIAL** | One source-decoded Aelvanyr HTML checked dynamically; all 28 statically verified. |
| Full RPG/66-spell/20-technique functionality | **INCOMPLETE** | Many source-defined systems still require implementation. |

## How to play / inspect

Extract the Pass 24 TAR.GZ preserving `Rise of Ruqorakai/` and open `Rise of Ruqorakai/index.html` in a modern browser (or use a local offline file server if your browser blocks local-file loading). The original character sheet supports equipping the source 3D matte sets and every committed Current check uses the saved deck. In **Classical streets**, open a province dossier and export field notes; then use **Import independent dossier notes** there to archive those notes in the main campaign (read-only, no rewards). In `assets/atlas/locations/<province>.html`, the new two-location response study appears beneath the existing fieldwork and engine panels. The ending remains loose in `assets/game/Belavados_End_Credits.html`, invoked by the existing in-game 276 CE finale control.

## Known limitations

No additional D&D-style dice RNG; the physical d4–d100 collections represent saved Current but cannot replace its source rules. No claim that every one of 66 spells is now executable. Independent province studies do not alter the campaign's route, NPC or quest ledger; only their preexisting v1 field notes can now be archived as unverified annotations. No speculative Hris'maa identity or preventable Belavadós destruction is introduced. No browser-on-user-device launch or sound playback claim was tested here.
