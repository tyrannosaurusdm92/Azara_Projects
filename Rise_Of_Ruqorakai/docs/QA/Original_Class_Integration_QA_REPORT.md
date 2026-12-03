# QA report — deity-class integration (20 November 2026)

**Structural validation:** PASS (standard-library `python tests/validate_package.py`).

- **deity_classes**: 14 records
- **class_paths**: 70 records
- **class_abilities**: 350 records
- **class_trials**: 14 records
- **spells**: 66 records
- **weapons**: 48 records
- **armor**: 35 records
- **creatures**: 30 records
- **potions**: 26 records
- **items**: 24 records

## Preserved invariants

- Exact 81 canonical alignment names and byte-preserved JSON; all 81 fixtures and 24 questions still pass.
- Eleven independently practiced schools and full directional matchup matrix, no additional magic school or mandatory books.
- Thirty-two deity identities; fourteen authored eligible classes; every class links to a real indexed deity.
- Eight facets with original Vitality/Breath/Aether formulas and new Focus; example saves include class state.
- All 28 provinces, 163 settlements, 16 species + 6 mixed-heritage entries and the 276 CE travel cutoff.
- Exactly 350 class ability milestones, fourteen trials, conditionally locked post-fall Anubriosh features with fixed 15s/30s/60s durations converted into fictional turns.
- Card game contributes only sixty-eight cited gear/creature/spell/concept records; no Confluence combat, Cinder economy, ring range, alignment or class decks.

## Author review / limitations

This is a content and documentation integration **not an executable game**. Class actions are defined as authored prototypes and may need additional QA for every battle/NPC state; no gameplay telemetry or accessibility user testing has been run. The eight-facet conversion explicitly differs from the source document's six-stat proposal, to avoid breaking established saves and current-deck math. The Anubriosh fall has **no confirmed exact year** in supplied sources: original post-fall effects remain gated, and five safe pre-fall training alternatives are provisional. The previous historical-compendium flags distinguish named attested locations from reconstructed lore. Card-source additions are new proposals needing art, ecology, weapon-period, consent and balance review before canon approval. The existing live-roster Classical Exiled/Diminished discrepancy remains unresolved in the original reference source, and was not silently changed here.
