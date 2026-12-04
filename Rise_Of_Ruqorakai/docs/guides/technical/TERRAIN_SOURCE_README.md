# Overhead terrain asset collection — 250 × 250

41 original source images resized using Lanczos, with one standalone WebAssembly module per image. The PNGs are included as optional fallbacks and visual references. The WASM modules contain the actual 250,000 bytes of raw RGBA8 pixels in linear memory, not paths or external image references. The modules have no imports and can be instantiated independently. Images are not guaranteed seamless; no additional seam processing was applied. No new images were invented: the supplied land collection lacks dedicated farmland and bare mountain textures.

## Layout
- `script/wasm/`: 41 binary modules.
- `script/js/terrain-assets.js`: browser ES module, catalog, texture and instance classes.
- `assets/images/`: 41 corresponding 250×250 PNGs.
- `json/atlas/terrain_manifest.json`: IDs, categories, paths, original source names, alpha information and hashes.
- `index.html`: optional browser preview, including direct WASM file selection when opened from disk.

## Integration
Serve the package over HTTP for automatic catalog loading (for example from this directory run `python -m http.server 8000` and visit `http://localhost:8000`). No external dependencies. To integrate in another project keep relative paths or pass your package root URL to `loadTerrainCatalog`. The loader does not need any PNGs for rendering.

```js
import {loadTerrainCatalog} from './script/js/terrain-assets.js';
const catalog = await loadTerrainCatalog();
const grass = await catalog.load('land_grassland_wildflowers');
const road = await catalog.load('road_dry_dirt_straight');
const ctx = document.querySelector('canvas').getContext('2d');
grass.drawTiled(ctx, 0, 0, 1000, 1000);
const object = road.createObject({x:400, y:300, rotation:Math.PI/4, scaleX:1, scaleY:2});
object.draw(ctx);
console.log(object.hitTest(400,300));
```
Object coordinates are the image center, in canvas/world units supplied by the caller. Rotation is radians. Negative scales mirror. Hit tests account for rotation and scale and sample the original alpha, not object opacity. Terrain images are fully opaque; alpha hit tests indicate image coverage, not gameplay walkability. Roads preserve source alpha and are intended as overlays. No navigation mesh, physics engine or biome generation rules are imposed.

## WASM ABI v1
All exports are functions taking/returning i32 except `memory` (linear memory). `width()`, `height()` return 250; `stride()` returns 1000; `byte_length()` returns 250000; `pixels_ptr()` returns the start of a row-major RGBA8 straight-alpha buffer. `abi_version()` returns 1. `sample_rgba(x,y)` returns packed 0xAABBGGRR (unsigned in JS via `>>>0`); out-of-range samples return 0. `sample_alpha(x,y)` returns 0–255. `hit_test(x,y,threshold)` returns 1 if coordinates are in range and alpha >= threshold (0–255), otherwise 0. Treat memory as read-only; caller writes are unsupported. WebAssembly has no native canvas API, so the supplied JS adapter handles drawing and per-instance transforms.

To use without the adapter:
```js
const {instance}=await WebAssembly.instantiate(bytes,{});
const e=instance.exports;
const rgba=new Uint8ClampedArray(e.memory.buffer,e.pixels_ptr(),e.byte_length()).slice();
ctx.putImageData(new ImageData(rgba,e.width(),e.height()),0,0);
```
