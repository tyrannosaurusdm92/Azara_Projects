# Visual asset provenance

Active playable sprites combine separately generated front and turnaround source grids with four worn armor silhouettes. The six mixed heritages have individual lineage mappings. Aburata, Azrahai, Deorbasun, Iamhazira and Gandirosha front views were verified against their existing race concepts; Aburata received a newly regenerated frontal centaur grid. Tamhiogal and Kalusogal have extra aquatic forms. Right-facing views and four movement phases are derived from the illustrated views at the 60-pixel game scale.

All 57 weapons and two shields have bodyless directional WebP sheets. Thundercoils use distinct generated designs; some ordinary weapon cutouts adapt catalog icon art. The runtime attaches the chosen grip to the selected hand and flattens the body, armor, weapon and offhand shield into the preview or downloadable contact sheet. Body armor selects one of four illustrated outfit silhouettes; item-specific trim is applied during composition.

The 372 creature sheets use the 31 generated description-led bestiary turnaround source grids. A named creature has its own front/side/back source cells; flight and swim rows are populated by capability. Sparse descriptions required visual interpretation rather than new canon. `json/avatar/bestiary_gallery.json` maps every record to its current sheet. Source grids are authoring material; the distributed game needs only the compact runtime WebPs and their offline JS payloads.

Spell, psionic and other ability effects use the existing `assets/images/avatar_fitted/` and `assets/images/effect_overlays/` art. The package's source notes recorded the following effects material:

| Material | Recorded terms | Use |
| --- | --- | --- |
| Pixelart Spells by DevWizard | CC0 | Some spell and psionic effect frames |
| Free Pixel Effects by CodeManu | CC0 | Some ability effect frames |
| Roguelike Characters by Kenney | CC0 | Adapted ordinary weapon source icons |
| User-provided `images_sfx.zip` selection | No license metadata supplied | Selected effect references in `assets/images/user_provided_sfx/` |

The source package did not establish reuse terms for the user-provided effects. The new character and creature source art was generated for this package; no Gaia Online sprites or proprietary layer data are included.
