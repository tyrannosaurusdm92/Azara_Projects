# Arcane Dice Reliquary — Twenty Complete Fantasy Collections

Open **index.html** for a blank, transparent, interactive 3D dice stage with a compact collection selector. No rules, combat systems, statistics, campaign calculations, or extra game UI are bundled.

## Sizes and collections

Every fantasy collection includes **d4, d6, d8, d10, d12, d20, and d100**. Select **All 7** for all types in one matching finish; the percentile d100 uses the renderer’s matching tens-and-units pair (eight physical pieces total).

**Retained collections:** Wyrmfang, Ironkeep, Moonspire, Starveil, Kingshroud, Dragonheart, Fateweaver, Aetherglow, Relicforged, Beasthide.

**New collections:** Velistra’s Veil, Astraveil Testament, Clockspire Oath, Pyrefall Heart, Thalasyr’s Wake, Silvanth Hollow, Karagorn Oathstone, Faeribbon Reverie, Solstice Alchemy, Mangowisp Grove.

**20 collections × 7 die sizes = 140 individual combinations**, plus 20 complete sets and the mixed collection.

## Visuals

- Separate CSS file per **collection/design**, not per die size.
- New original layered textures include flowing ribbons, stellar dust, etched metalwork, magma seams, waves, woodland veins, stone striations, soft pastel clouds, resin swirls, and fruit marbling.
- **Solstice Alchemy** blends cadmium yellow **#FFD12E** and persimmon orange **#F47745**, with black numerals.
- **Fateweaver** stays black with cyan numerals and small accents.
- Reduced renderer spot brightness, neutralized colored specular reflection, reduced shininess, removed excessive white-painted texture highlights, and improved number contrast.

## Sound

Exactly **one audio recording** remains: `audio/dice-roll.mp3`. It is the original dice sound from the TableGate source. It plays whenever a user throws the dice; the initial silent preview still loads without sound. There is no user-facing sound-selection menu or sound-brand name.

## Controls

Choose a collection, then a die size or **All 7**. Click **Roll**, press Space/Enter while not focused on a control, or drag/swipe across the transparent stage. The background is deliberately empty.

## Files

- `index.html`: entrypoint
- `css/base.css`: compact controls and transparent stage
- `css/designs/`: 20 design-specific CSS files
- `js/app.js`: only the presentation/selection controls
- `js/vendor/`: one shared 3D renderer and its required geometry/physics dependencies
- `audio/dice-roll.mp3`: single roll sound
- `docs/`: provenance, attribution, and design reference links

The original uploaded package is not modified. This ZIP is a standalone revised copy.
