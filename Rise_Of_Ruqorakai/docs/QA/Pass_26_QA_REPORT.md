# Rise of Ruqorakai — Pass 26 QA and implementation report

Base: attached playable Pass 25 archive. Source authority: 21 November transport revision's original 79-record psionic catalogue and the two detailed psionic guides, plus the biome ledger and original creation/lore instructions. See `docs/guides/psionics/Pass_26_Applied_Disciplines.md` for the source-to-runtime mapping and explicit proposed adaptations.

| Verification | Outcome |
|---|---|
| Pass 26 browser regression | PASS: native Current, paid Focus, Aether unchanged, four new techniques, consumed and expiring preparation, no repeat rolls, four-site witnessed applied milestone, malformed record rejection, preserved Moonspire dice, save restoration. Tests use fixture-set travel locations and a simulated selected engineering/mentor building; the actual route and actual map-building selection are not independently retested. |
| Pass 18 psionic unit regression | PASS: earlier novice techniques, innate/trained eligibility, Focus spending, once-only preparation, no involuntary link, validation and alignment. |
| Passes 20–25 targeted browser regressions | PASS: six suites including combat, ammunition, equipped dice, checks, etching, provincial imports, source spells, surveyed crossing magic, and finale lock/dialog/return. |
| Standalone province | PASS: actual decoded Aelvanyr at 390px; source settlement selection, finite Focus, one committed check per step. Other 27 updated and statically inspected; not individually browser-played. |
| Province preservation | PASS: all 28 Pass 25 files remain exact prefixes, with new embedded executable module. |
| Dice assets | PASS: all 32 byte-identical to Pass 25; prior game-integration bridge in original dice app retained. |
| Original ending | PASS: supplied HTML byte-identical and located loose at `assets/code/Belavados_End_Credits.html`; existing ending regression passes. |
| Syntax | PASS: 63 game JavaScript scripts and 119 JSON files parsed; embedded Pass 26 script identical in all 28 dossiers. |
| Source catalogue | PASS: 79 source technique records byte-identical to attached transport revision. |
| Direct file:// launch | Not independently tested; Chromium in-memory offline harness. |
| Full game acceptance | INCOMPLETE: advanced ranks beyond 4, most of the 79 psionic techniques, full combat AoE and consent networks, full spell catalogue, creature forms, reactive counterspell, and deeper provincial campaigns remain open. |

Use `Rise of Ruqorakai/index.html` after extracting the full TAR.GZ, and select Classical Street Maps. New psionic controls are in the existing psionic field-practice panel. To advance, complete meaningful discipline practice at four distinct settlements and select a mapped academy, guild, library or arcane venue. The ZIP overlay for persistent Library archives is cumulative source material, not a standalone game. No external dependencies added.
