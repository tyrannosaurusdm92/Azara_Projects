# Pass 17 — The Twelve Biomes of Classical Belavadós

**Implementation authority and boundaries**

This is a **gameplay map classification**, not a retroactive assertion about historic geography. The canonical province and settlement identities are preserved. The atlas `Belavados_28_Provinces_Annotated_Atlas.png` explicitly labels provincial placements conceptual, non-surveyed proposals. The transport source `settlement_transit_nodes.json` is used as the per-settlement authority for the existing biome, water access, and province; `new_underwater_settlements.json` provides marine region and estimated depths for the proposed submerged settlements. We also inspected the supplied Classical Belavadós `map_asset_biome_profiles.json` (17 visual profiles) and kept all its original content in `json/atlas/biome_original_visual_profiles.json`.

**Requested categories**: Valley, Grassland, Deep Ocean, Ocean Surface, Coastal, Mountainside, Cavern, Hills, Riverside, Wetland, Forest, Jungle.

The complete, machine-readable 189-row ledger is `json/atlas/settlement_biomes.json`; its `sourceBiome` remains identical to the transport archive. Each record has a `classificationStatus`, `evidence`, `atlasProvincePlacement`, and `sourceStatus`. Surface assets are unchanged, and all detailed settlement data blocks inside the 28 province HTML files remain byte-identical.

## Implementation and game rules

- All **163 original surface settlements** and **26 proposed underwater habitats** have one of the requested biome labels. The original labels (Forest, Grassland Plains, Surface Docks Coastal, Mountain, Hill Plateau, Swamp Marsh, Submerged Coastal Shelf, Freshwater Lakebed) remain in `sourceBiome`.
- **Deep Ocean** means a pressure-protected submerged environment for mechanics. *Sylvanreach Underlake in Eldermere is freshwater*; the 12-option taxonomy has no freshwater-underwater category. It is explicitly an aquatic proxy, **not a saltwater assertion**, and the original `marineRegion: lake` and original biome are retained.
- **Ocean Surface** is used for maritime surface-access sites in proposed island or archipelago regions. It **does not prove that their buildings float on the sea**. The 17-profile visual source separately includes a floating-ocean template, but that is a rendering option, not a historic fact.
- **Cavern, Jungle, Valley** are limited site-level *inferences* from the conceptual atlas/settlement wording, not verified subterranean, tropical, or topographic surveys. Their statuses are marked explicitly. These three classifications can be revised without renaming the source settlement ID.
- The game's `RR_BIOMES` registry supplies hazards and pressure for optional terrain surveys and saving checks. Pressure and skill use are **new game-design mechanics**, not source-reported geophysics. They do not establish races' abilities, grant spells, change the 11 schools, or award Covenant evidence.
- Surveying uses the actual saved **twelve-token Effort/Current deck**, one committed draw, and the character's equipped 3D d6 as its physical representation. A successful witnessed biome survey can give +1 *prepared effort* on the once-only terrain hazard saving check at that settlement. A high-Exposure disadvantage adds one pressure; it never rolls another die. An exact attempted action cannot be farmed or rerolled by clicking again.
- The 28 standalone province HTML files independently render biome labels and offer demonstrative field-study checks. They cannot update the full campaign or playtime because they are standalone files; their `localStorage` notes are clearly marked separate. The main game is the only authoritative save owner.
- Blue backgrounds now replace default green for Ocean Surface (`#12334a`) and Deep Ocean (`#061b2e`) in generated provincial map renderers. Underwater source illustrations keep their existing depth-sensitive blue treatment. No supplied atlas art or street geometry was deleted.

## The 12 labels mapped onto the original Classical map-builder art profiles

| New gameplay biome | Original visual profile | Settlement count |
| --- | --- | ---: |
| Valley | Valley | 3 |
| Grassland | Grassland | 65 |
| Deep Ocean | Underwater without reefs | 26 |
| Ocean Surface | Ocean Surface floating settlement | 11 |
| Coastal | Beach and grass with water | 20 |
| Mountainside | Mountain range | 20 |
| Cavern | Deep cavern | 1 |
| Hills | Mountain range | 12 |
| Riverside | Valley | 1 |
| Wetland | Marshes and swamps | 9 |
| Forest | Deep forest | 16 |
| Jungle | Deep forest | 5 |

The original profiles offer 17 categories, not an exact one-to-one 12-category match. This mapping is a design adaptation. There is no independent Tropical/Jungle or Hills renderer in the original profile collection: those labels retain the closest original reference rather than inventing a lost source.

## Provenance and preservation

The original detailed provincial map payloads remain embedded in `assets/atlas/locations/*.html`. Tests compare every compressed block byte-for-byte with Pass 16. No original NPC, family, schedule, quest, building, or route is changed by the biome overlays. The original 3D dice files also remain byte-identical to Pass 16, and 31 of 32 assets match the separate source dice ZIP exactly; the one previously adapted file is its JS application, which contains the required game communication bridge.

The full 12-biome rules are available in the game without an internet connection. Provenance: `Rise_of_Ruqorakai_Transport_Province_Settlement_Revision_2026-11-21(1).zip`, `Rise_of_Ruqorakai_Classical_Belavados_2026-11-21_0115_EST.zip`, and the player's revised game-creation instructions.
