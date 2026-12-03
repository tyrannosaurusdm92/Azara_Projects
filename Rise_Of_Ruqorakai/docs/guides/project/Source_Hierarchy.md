# Revision notice — 23 November 2026

The revised school disciplines source and [Pass 29 integration guide](../magic/Pass_29_Revised_Disciplines_and_Archetypes.md) supersede older contradictory class/maintenance rules.

# Source hierarchy and editorial decisions

## Binding order

1. The explicit instructions for this commission and the most recent author correction: 276 CE complete destruction of Belavadós; all 81 exact names and descriptions; eight axes and five exact bands; no book-gated advancement.
2. The attached current alignment JSON, byte-preserved in `13_JSON_Databases/alignment_81_types.json`, and the attached current Eight-Axis Covenant specification. The JSON controls keys and title text; the covenant controls scoring, event provenance and independence from reputation.
3. The attached **School-Based Magic Disciplines - Revised(1).txt** (23 November 2026) is authoritative over earlier class and school references: two selected deity archetypes, unrestricted roles within them, Unbinding of Practice and contextual Covenant friction. The older School-Based Magic Disciplines document is superseded where inconsistent. Its school identities, broad themes, deity links, directional strong/weak chart, and explicit 14-class/70-path specification are retained. Its MMORPG skill books and MMO-only systems are excluded; its older numerical +25% matchup values are replaced by this game’s own pressure calculation.
4. The Belavadós historical compendium. It explicitly marks [CANON], [ATTESTED INDEX], [RECONSTRUCTION] and [HISTORICAL LIMIT]. Copy that distinction forward instead of promoting a descriptive possibility to an event in the timeline.
5. The supplied Classical game-base ZIP. It contributes 28 indexed provinces, 163 named settlements, 16 approved species plus 6 documented mixed-heritage descriptions, 32 indexed deity identities, a prototype 115 CE start and a large simulated NPC/route catalogue. Generated NPC schedules, commercial prices, synthetic locations and 353 sample errands are prototype content, **not attested historical facts**.
6. The supplied Skyrim research document informs only broad design questions about exploration and build flexibility. No Bethesda names, formulas, costs, progression, spell nomenclature or lore are imported.
7. The supplied **Friends Or Foes-style card compendium** contributes only curated equipment form ideas, original fantasy creature motifs, potion/treasure utilities and generic spell themes. Its 31 classes, three-axis alignment, Confluence combat/deck/ring engine, Cinder, status timing, NPC stats, location scenes and multiplayer assumptions are NEVER authoritative for Rise. All new content is recosted and rechecked under the existing eight-facet, eleven-school, solo engine.
8. Research sources describe real historical material and living beliefs; they cannot authenticate invented Aza’ra history. New systems and quests carry `NEW_GAME_DESIGN`, `NEW_FICTION_NOT_CANON` or `PROPOSED_...` statuses.

The `Sources_Read_Only/` appendix contains byte-for-byte copies of the four supplied text references. They are preserved as evidence, not newly authored game rules. The supplied 69 MB prototype game ZIP is identified by hash in `canon_manifest.json`; its 28/163/16+6/32 compact reference indexes are exported in this package, while its large image/runtime assets are not duplicated.

## Concrete conflicts and their resolution

| Issue | Controlling decision |
| --- | --- |
| Five active phases versus older twelve-step display | Only 0–749, 750–1499, exactly 1500, 1501–2249, 2250–3000. |
| Honest low Honor versus legacy “Pragmatic” title labels | Preserve each canonical name and `honor_legacy_label` unchanged; mechanical axis low endpoint is Dishonorable. Do not infer every practical choice lowers Honor. |
| School chart’s ±25% and source’s 0–20 training versus our mechanics | Retain directional relationships and school ranks 0–20; apply ±1 pressure to hostile effects rather than copy a percentage. |
| ZIP’s calendar starts 115 CE, magic reference describes 65–213 CE rise | 115 CE offered as optional historical sandbox, proposed main adventure begins 213 CE. Neither shifts fixed historical dates. |
| Long compendium’s richly narrated settlements versus documented data | Keep names and explicit indexes; scenes and local NPCs newly proposed, not canon. |
| Post-276 exploration | No physical travel on Belavadós after complete destruction. Memory, witness accounts and relics located elsewhere remain valid. |
| Divine standing versus invented moral alignment | Standing is independent of ethics; Exiled never means Diminished in the Classical period. |
| Live pantheon roster has five Classical “Diminished” entries | Direct 20 November author correction and supplied corrected Classical ZIP say **Exiled** before Traditional; follow the correction and flag the live roster for reconciliation. |

The exact online Google Doc supplied by the author was readable and is titled “🔁 School-Based Magic Disciplines.” Its first paragraph and school roster agree with the attached text; neither version authorizes MMORPG books for this project.

## Class/engine reconciliation decision (this revision)

The newer school document explicitly calls for 14 named deity-based classes, five paths each, independently ranked, multiclass trials, optional retirements, character level and perks. Those now supersede the foundation's earlier “no permanent class/level” assertions. **Only the incompatible alternative six-attribute/large-pool formula is not adopted**: the base remains eight facets with Vitality/Breath/Aether, plus Focus for Psionist. XP and perks are layered onto unchanged effort/current checks. The card compendium remains subordinate to both source and engine.

Anubriosh's fixed 10% class aura, 15-second channel, 30-second aftereffect and 60-second eligible-NPC coercion are documented but conditionally unavailable before the established fall flag; no birth/fall date is invented. In-world one beat is five fictional seconds when resolving that ability; this is accessibility-safe and does not require timed tapping.
