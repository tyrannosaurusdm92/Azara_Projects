# Province Dossier Release — Source and Browser QA (2026-11-23)

## PASS — Exact record preservation

- **163/163 complete source map datasets compared value-for-value:** True. Original V9 JS payloads and Elarvess JSON records were decoded, rehydrated from new province LZMA blocks, then compared recursively; no mismatches.
- **188,532 buildings** and **269,496 simulated living-map people** present after reconstruction; original interiors, possessions, relationships and six-day schedules retained inside records.
- 28 HTML dossiers, 163 original surface sites, 26 proposed underwater sites, 162 source V9 living maps and separate Elarvess representation.
- Indexed source content: 2,908 locations, 5,511 NPCs and 353 local quests, with provenance unchanged.
- Transport revision: 189 public-network nodes, 948 direct services and 17,766 public itinerary records, split by originating province in dossier cores; original transport JSON retained in the game unchanged.
- Atlas: 169 one-to-one visual conversions, original and new SHA-256 and image dimensions recorded. Image re-encoding uses **lossy** WebP, not a pixel-identical reconstruction; every original illustration has a replacement.
- Each standalone province HTML has exactly one embedded lossless LZMA living-data payload and one gzip province core. All source site IDs and stable associations are preserved.

## PASS — Browser exercise (Chromium with inline source)

- Standalone Aelvanyr HTML loaded its index, opened the interactive street map, showed 1,800 click-selectable buildings in Drakesylva and displayed building details and transport data.
- Province page handled an actual map-record message request: returned source settlement ID aelvanyr-drakesylva, 1,800 buildings and 2,650 people.
- Browser 390px mobile layout had no document-wide horizontal overflow.
- Proposed shallow-water atlas uses blue gradient. Deep-water Aelwynora 169-m proposal used **#061d42** dark navy; test passed with no page exceptions.
- Main game's `RR_CLASSICAL.getData()` postMessage bridge was tested with a real in-memory `srcdoc` iframe using the full generated HTML; it returned 1,800 buildings and 2,650 people. No page errors.
- Embedded LZMA-JS decoder's original source is MIT-licensed. Its exact license and source revision are retained in `docs/references/third_party/LZMA_JS_LICENSE.txt`.

## Packaging and documentation status

- The previous consolidation audit records **35 exact-hash duplicate copies removed** and **5 differing historical JSON snapshots moved to an archive** rather than deleted.
- This pass consolidates 162 obsolete map JS wrappers, two separate Elarvess JS data representations, and redundant PNG originals in favor of compressed HTML map records and matching optimized WebP artwork in the **distribution ZIP**. The original uploaded Pass 15 TAR.GZ remains the baseline for recovering raw source representations. No unique data records or media subjects were intentionally dropped.
- New one-to-one asset migration manifest: `json/app/visual_asset_format_migration.json`.
- The game launcher remains `index.html`, with separate independently readable province HTMLs in `assets/atlas/locations/`. These are exploration/data viewers, not 28 separate campaign save engines.

## Limitations / Not verified

- The headless browser sandbox blocks `file://` and loopback HTTP navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`. In-memory Chromium passed, but actual double-click local-file navigation should be validated on an ordinary end-user desktop browser.
- Browser DecompressionStream and Blob Workers are used if supported; the synchronous local decoder is fallback. Heavy map reconstruction still requires CPU and memory and may be slow on older mobile hardware.
- Underwater nodes were source-marked, but no distinct `floating` flag was present in the supplied indexed 163 surface sites; only clearly water-associated scenes were recolored. No green non-water terrain was indiscriminately changed.
- Source NPC schedules and local quests include generated game-world simulation and must not be represented as confirmed historical canon.
- Audio playback, gameplay loop completeness, and GPU WebGL dice physics were not reverified by this packaging-only pass.
