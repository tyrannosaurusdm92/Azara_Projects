# GAME BASELINE AND HISTORICAL SOURCE PROVENANCE

## Requested cutoff

**2026-11-21 01:15 EST**, equivalent to **2026-11-21 06:15 UTC**. The TTRPG and AWS branch metadata was inspected at this cutoff. Observed `main` commit: `61446428110100ccc419f342c9005c5984ac28d6`.

## What is preserved exactly

Bulk runtime records in this package were reconstructed from the locally supplied archive `Belavados_V9_TownGeneratorOS_Deep_Living_World(2).zip`: the **162 individual non-Elarvess V9 living map scripts**, 162 detailed source map JSON records, Elarvess's dedicated source maps/population, and associated services, schedules, buildings and NPC identities. The map data files were not regenerated, altered or deleted. Elarvess was left as a separate authored map with its own image and sources. Original source materials remain in `docs/` and `assets/`.

## What is updated against GitHub

The settlement index and main navigation/province allocations were reconciled to the inspected 1:15 a.m. GitHub classification of **28 provinces and 163 settlements**, with 28 capitals, 31 villages, 16 towns, 44 townships, and 44 cities. These are changes to administrative **metadata**, not replacement of individual map buildings or NPC schedules.

The current eight-axis catalog and user-supplied specification, the Classical divine exile rule, and the explicit author's **276 CE Belavadós detonation** correction are added. Proto-to-Classical grammar and Khmer codepoint mappings are adapted from the current AWS documentation checked at the same revision; the 27 reconstructed lexicon lineages retain their *proposed* classification.

**Limit:** This is a newly assembled foundation using the supplied complete V9 bulk-data archive plus verified cutoff metadata and supplemental rules. It is **not** a byte-for-byte `git clone` of every file at the cutoff. Newer individual GitHub JS fixes not present in the local V9 archive may differ. Do not treat the assembled player's game UI as a claim that every quest/combat pipeline is complete.

## Player versus engineering material

Only `ttrpg.html` and `assets/atlas/index.html` are HTML entry points. The player-facing interface hides old administrative generator and import screens. Developer source references, backup templates and canonical data remain on disk for subsequent engineering without exposing secret production instructions in the player codex.

## Licensing / packaging

The included `TownGeneratorOS-master-reference.zip` is the user's previously supplied third-party reference; respect its original GPL-3.0 license when distributing or incorporating code. No third-party typefaces have been included in this distribution. The original wallpaper in legacy CSS may refer to a remote artist image; the new player interface uses self-contained CSS industrial textures and retains the bundled transport illustrations.
