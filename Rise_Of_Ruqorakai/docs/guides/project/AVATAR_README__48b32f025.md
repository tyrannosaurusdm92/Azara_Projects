# Rise of Ruqorakai — directional avatar and bestiary art

Extract the ZIP with its folder paths intact and open `index.html`. In the Player Chronicle, open the Character Sheet and then the Avatar Studio. The single HTML entry loads local CSS, JavaScript, JSON-derived data, and image assets. It works offline.

## Playable sprites

The 54 playable lineage and bloodline entries, including all six requested mixed heritages, have feminine, masculine, and androgynous visual presentations. The appearance choice is independent of gender identity. Each presentation has four worn outfit silhouettes, for 672 land and aquatic WebP contact sheets in total. Kalus’aan has its six separate bloodline entries. Tamhiogal and Kalusogal switch between legs on land and brightly colored betta-like tails in water. Tamhiogal has anemone-like hair and face and arm scales. Gandirosha remains small and childlike.

Every sheet is a transparent 240×360 WebP atlas with a 4-column × 6-row grid of 60×60 cells:

| Cell indices | Pose |
| --- | --- |
| 0–3 | Front, four movement phases |
| 4–7 | Back, four movement phases |
| 8–11 | Left side, four movement phases |
| 12–15 | Right side, four movement phases |
| 16–19 | Flight, when the lineage can fly |
| 20–23 | Swimming, when the lineage can swim |

Front, back, and left side use separately illustrated source views; the right side reflects the left. Movement phases adjust body position and limb pixels from those source views. Flight and swim motion are similarly derived; they are not separately hand-drawn animation cels.

The 35 body armor and 57 weapon catalog entries are selectable. Armor chooses a worn outfit family, with material trim for the selected item. Every weapon, including nine Thundercoils, has a separate **bodyless** directional contact sheet in `assets/images/weapon_directional/`; both shields have their own sheets and attach to the offhand. The renderer places grips at the chosen lineage’s hand, draws back-facing weapons behind the body, and flattens the selected armor, weapon, shield, and other equipment into a single exportable 24-cell sheet. There is no pre-rendered file for every possible armor × weapon × shield × appearance combination. Use the **Download equipped contact sheet (WebP)** button in Avatar Studio for the current combination.

Five hair styles and five colors are available where the ancestry has hair; there are five eye colors and three skin tones. Facial hair has three styles plus “None” where applicable. These small pixel changes are applied to the selected sprite at render time. Spells, psionics, racial abilities, and relic effects remain separate overlays.

## Bestiary and forms

All 372 named bestiary records have individual transparent 240×360 WebP sheets in `assets/images/bestiary_directional/` with the same front/back/side and movement layout. Flight and swimming rows are populated where the bestiary entry’s description or anatomy calls for them. The bestiary source concepts favor earth colors with localized bioluminescence. Creature-form previews replace the ordinary body and gear, while ability effects can remain visible. Shapeshifting access still follows Deorbasun ancestry or learned class abilities.

## Runtime and integration

| Purpose | Path |
| --- | --- |
| Sprite paths and motion layout | `json/avatar/complete_sprite_index.json`, `script/js/avatar/complete_sprite_data.js` |
| Creature paths and capabilities | `json/avatar/complete_bestiary_index.json`, `script/js/avatar/complete_bestiary_data.js` |
| Weapon/shield paths and grips | `json/avatar/weapon_directional_index.json`, `script/js/avatar/weapon_directional_data.js` |
| Item catalog and lineages | `json/avatar/avatar_manifest.json`, `script/js/avatar/avatar_data.js` |
| Compositor and Studio | `script/js/avatar/avatar_fit.js`, `script/js/avatar/avatar_app.js` |

`RuqorakaiAvatar.setMotion(direction, phase, mode)` accepts `front`, `back`, `left`, or `right`; phase `0`–`3`; and `walk`, `flight`, or `swim`. `RuqorakaiAvatar.equippedContactSheet()` returns the selected 240×360 canvas once its assets load. `RuqorakaiAvatar.setInWater(true/false)` selects aquatic bodies where available. The existing save key and item IDs are preserved.

Raw `.webp` files are packaged for direct use and inspection. Each has a lazy `.webp.js` copy for opening `index.html` from `file://` without tainting the export canvas. When served over HTTP, the editor loads the raw WebP directly. The source regeneration grids are authoring material and are not required to run the package. `tools/validate_complete_art.py` audits the delivered sheets and mappings.
