# Rise of Ruqorakai — Pass 20 QA Report

**Baseline:** User-attached complete Pass 19 TAR.GZ. Authoritative sources: revised master instructions; the original combat, damage, mitigation, technique/condition, spellcasting, advanced-ritual and eleven-school guides and their structured JSON. This remains an incomplete but playable offline RPG.

## Actual changes

- Six newly executable named techniques: **Cover**, **Return Cut**, **False Opening**, **Hold Fast**, **Low Slip**, **Withdraw Under Cover**. These join four previously executable named techniques; the standard Strike is the source **Plain Contact**, giving 11 functional technique identities out of 20. Nine entries remain reference-only, not fake active buttons.
- Actual equipment, target, distance, Footwork and Breath gates; preparation and buffer expiration; source-driven -1/+1/+2 changes to effort/pressure/impact. Grappling affects the opponent without duplicating weapon damage. Each tactic is one coherent simultaneous exchange with exactly the saved player/opponent Current draws.
- Applicable `shocked`, `stunned`, and `frozen` condition modifiers in tactics; save validation rejects forged cover buffers, positioning and opponent restraints.
- **Post-application Dispel** at a proposed faulty survey gate with any independently learned magical school rank ≥4; pressure = 4 + proposed source focus tier 1 + ward 1 = 6; **2 Aether is an explicitly proposed local game cost**. A successful Current check opens a nonviolent weak-point clue; a failure adds one Exposure. No repeat on the same pattern. This is not the unimplemented reactive hostile-spell Counterspell.
- All **28 province HTML files** now contain indexed martial-source training controls with independent local journals and one assessment per indexed venue/technique. They never mutate the main campaign, forge NPCs or award XP.
- Full 3D dice files and equipped collection controls retained without modification. Rolls for newly committed actions use the **same** authoritative Current deck, presented using the existing Arcane Dice Reliquary.

## Test results

| Gate | Result | Evidence |
|---|---|---|
| Pass 20 direct Node technique contract | PASS | Ten selectable named techniques, source equipment/range/skill/Breath requirements and Current-margin adjustment |
| Pass 20 main-game Chromium | PASS | Cover→Return Cut applies single mitigated hit, no duplicate damage for Hold Fast, Low Slip position shift, False Opening, protected withdrawal, Dispel training/cost/one attempt, equipped Moonspire preference, saved Current history |
| Pass 20 standalone province Chromium at 390px | PASS | Ten selectable study methods, indexed location, local one-attempt ledger, no JS exceptions and no horizontal overflow |
| Forged save fields | PASS | Illegal cover buffer and invented opponent restraint rejected |
| Pass 19 main game and provincial Chromium | PASS | Source armor slots, maintenance, care, live combat, dice selection and mobile layout |
| Pass 17 and 18 game Chromium | PASS | Biome, travel and saved Focus interplay retained |
| Pass 5, 6, 12, 13, 14, 16, 17, 18, 19 Node regressions | PASS | Compatible prior character, quest, alignment, transport, ancestry, fieldwork, psionics and gear features |
| Original compressed map blocks compared against Pass 19 | PASS | 28 / 28 exact byte matches, no map records removed |
| Dice package compared against Pass 19 | PASS | 32 / 32 byte-identical files, existing 3D integration left intact |
| Provincial executable JavaScript blocks | PASS | 224 / 224 syntax valid in Node |
| Game JS and JSON syntax | PASS | 50 JS files and 116 JSON files parsed |
| Actual accelerated WebGL dice physics and audible output | NOT VERIFIED | Sandbox lacks suitable GPU/audio verification; file identity is not a runtime proof |
| Direct browser double-click `file://` startup | NOT VERIFIED | Browser regressions run via in-memory offline HTML harness |
| All 20 techniques, hostile Counterspell, every magical condition and spell | NOT IMPLEMENTED | Catalogues retained, honest coverage index included |

## Provenance and caveats

The survey gate and the local Dispel's **Aether 2** cost, ward strength 1 and source tier 1 are explicit proposed game design, not attested history or universal spell values. NPC studies and isolated district encounters are simulated, not authoritative historical positions. No changes to the 11 schools, 81 Covenant types, 14 classes/70 paths, fixed 276 CE destruction, or Totoafi-as-primary-engine-energy rule. The complete 28-province HTML assets and dice audio/3D files were not removed or recompressed.

## Next implementation priorities

1. Nine remaining documented universal combat techniques, beginning with ranged ammunition/reloading, clear range and line-of-sight rules, capture versus lethality, and non-stacking defensive effects.
2. Authored hostile magic actions and declared simultaneous reactive Counterspell, Reflect and Dispel counterplay using the 11×11 directional school interactions.
3. Complete conditions, resistances and vulnerability targeting, magic-school spells with real scene targets, deeper psionic roles, and source-specific authored NPC/faction quest consequences.
