# Aza’ra Interior Foundry — Pass 4

Open `Azara_Interior_Foundry.html` after extracting the full package. Read `docs/PASS_4.md` for the new Level C module editor, export behavior, host access API, and validation. The older instructions below are retained for context; Pass 4 supersedes them where they conflict.

# Aza’ra Interior Foundry — Pass 3

**Current instructions:** See [Pass 3](docs/PASS_3.md). Open `Azara_Interior_Foundry.html` from the extracted folder. The current build supports 129 specialized profiles, 41 shared foundations, seven dedicated transit stations, offline registry browsing, and embedded settlement export. All 1,477 outdoor sites are NPC-only. The remaining README content below is historical Pass 1/2 architecture reference; use Pass 3 rules where they differ.

# Pass 2 — current instructions

See [docs/PASS_2.md](docs/PASS_2.md) for the latest functionality, source layout, and verification limits. The original README below is historical pass-1 documentation.

# Aza’ra — Interior Foundry

A browser-native procedural vector interior generator for *Rise of Ruqorakai*, Belavadós, Classical Era. This is an independently implemented replacement for the supplied Donjon prototype, not a C++/WASM port. No source from the noncommercial Donjon project was copied into the replacement.

## Quick start

1. Extract the package. Open `Azara_Interior_Foundry.html` in a current desktop browser. This is the fully inlined build; no network, installation, image assets, or server is needed by design.
2. Select one of the 41 standard shared interior families or seven dedicated transport stations, select the biome, and enter a layout seed. Generate or choose a new seed. Using the same family and seed preserves geometry between biomes. Standard canvas is 1199 × 1312. Skyship uses the supplied 1983 × 793 reference canvas; other stations use 2398 × 1312.
3. Toggle collision boundaries and Test avatar navigation. Click open floor to move the test marker. Click the register itself to see its menu. Import one named location JSON object to display supported goods/services/offer/inventory/stock fields; absent data is explicitly indicated. For owned private housing enable the checkbox; it removes the register and interaction from the residential design.
4. Export Scene + collision JSON, editable SVG, self-contained playable HTML, or a compressed ZIP of the current generated scene. SVG is optional editable vector markup, not a required runtime image. The standalone HTML reconstructs the scene using JS and D3. To export HTML use the inlined generator, not the modular development entry point.

## Contents

- `Azara_Interior_Foundry.html` — portable complete generator.
- `index.html`, `style.css`, `app.js` — editable modular application.
- `catalog.js` — approved family IDs, canonical brief text, author-derived palette values, proposed furniture programs.
- `engine.js` — deterministic room planner, D3 vector renderer, collision and navigation calculations.
- `build.py` — rebuild the portable HTML after editing the modules (Python is only a build tool, not a runtime requirement).
- `vendor/` — redistributed D3 3.5.6 (BSD 3-Clause), JSZip 3.10.1 (MIT option) and bundled dependency license notices.
- `docs/validation.json` and `docs/TESTING.md` — verification and limitations.

## Runtime API

```js
const model = AzaraInterior.generate('administrative_office', 'Valley', 'Belavados', false);
const scene = AzaraInterior.render(document.getElementById('room'), model, {
  debug: false, onRegister: register => console.log(register.id)
});
const nav = AzaraInterior.navigation(model);
const path = nav.route(600, 1100, nav.start);
const allowed = AzaraInterior.walkable(model, 600, 1100);
```

Load vendor/d3.min.js, catalog.js and engine.js before calling the API. Geometry is expressed in artwork pixels; `rooms`, `walls`, `doors`, `objects`, `walk`, `registers`, `entrance` and `width`/`height` are serializable. `solid:false` marks purely decorative floor patterns or nonblocking floor features. Collision uses a floor-contact point plus radius. Navigation uses a sampled walkability grid, orthogonal graph traversal and seed-stable layouts. The scene model is independent of the SVG representation. No raster art, fonts, externally fetched imagery, or embedded image backgrounds are included. Only D3-generated SVG DOM elements, gradients and patterns create the room.

For a larger integration, include the engine once in the settlement runtime and embed named scene models with the existing canonical registry. Use its stable unique location IDs and actual goods, services, NPCs, schedules, routes, faction permissions and quest state. Do not fabricate records from this artwork catalog. The generator exports a single room, not a complete settlement compilation.

## Upstream projects

- D3.js: https://github.com/d3/d3/tree/v3.5.6 — used for the actual live vector DOM, selection/event handling, interpolation, color computation and rendering. Redistributed locally from the installed distribution, exact version 3.5.6. License at `vendor/D3-LICENSE.txt`.
- JSZip: https://github.com/Stuk/jszip — used for actual browser-side DEFLATE archive creation, distributed version 3.10.1. MIT option selected; license file included. Bundled pako and other dependency notices are included as available.
- Donjon input: README attributes https://donjon.bin.sh/code/dungeon/ and states CC BY-NC 3.0. The supplied ZIP was an incomplete Windows C++ project: room placement, corridor generation and other methods were stubs, and a duplicate function definition was present. The new planner is independent; no Donjon code or license is incorporated in the new implementation. If you want an actual derivative of that source instead, its noncommercial terms must be respected.

## Canonical and implementation limitations

This is a working first procedural build, not a claim of pixel-identical reproduction of the painterly reference art. Furniture consists of stylized multi-part vector objects with gradients, ornamentation and distinct silhouettes; detailed painted textures, complex ship architecture and full authored room variations still need refinement. Most families use a shared connected room-band algorithm with family-specific furnishings, not 41 individually hand-authored reference floorplans. The Valley administrative office uses a bespoke two-room composition. The seven transit assets have distinct mode-specific vector vehicles/portals and boarding areas, but are schematic, not full vehicle interiors. Water areas are blocked; actual boarding, portal credentials and ticket transactions require the main game. No invented travel data, services or prices are provided. Family-specific location types are read from the supplied unified brief; no actual settlement registry was supplied with this task. No existing game files were edited. No live npm/GitHub downloads were possible in the execution environment, so the redistributable libraries available locally were used and their upstream repositories verified. All rendered environments are nonsolar. Moons are rendered once each in the rear-window bank where applicable; only Arvalla has rings. Deep Ocean, Cavern and Hills follow the documented window exceptions. The approved material swatches are used, but not every individual historical furniture material is recreated exactly.
