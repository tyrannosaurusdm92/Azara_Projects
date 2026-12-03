# Source precedence and use

1. Latest explicit author directions (including the seven transport scopes) supersede all earlier sources.
2. Current attached geography, biome, race/heritage, class, alignment and runtime JSON are implementation references; current transport outputs were regenerated here. The 189-record geography roster supersedes the 163-record settlement list for current geography. IDs are stable; never infer province from ID prefix.
3. Pass 2 documentation and its authored social, ancestry, psionic, transformation and world-simulation extensions remain design proposals where marked, not automatically implemented. Their historical data tables under `docs/references/data` are not a replacement for newer runtime data under `json`.
4. `docs/references`, `docs/QA`, source manifests, historical pass guides and classical prototype data preserve lineage; they may contain old counts, old paths or outdated assertions. Do not use old validation reports as Pass 3 test results.
5. No new race, class, deity, settlement, approved city portal, map coordinate or historical event has been canonized by this pass. Route geometry, tariffs and timings remain estimates.

The supplied `docs/` contains module-specific documentation (Chronicle, character sheet, runtime, asset provenance). References to game code/assets outside this documentation pack are integration targets, not shipped playable files. The supplied ZIPs contained many similarly named documents; exact-path updates prefer the new attachments, while differently named versions are preserved to avoid losing unique content.
