# Pass 32 — Four-era Aza’raan inscription archives

## Authority and scope

The author’s Pass 32 instruction explicitly asks for Proto, Ancient, Archaic and Classical writing on puzzles, riddles, codexes, coded letters, difficult-area locks and trapped chests, with English-like readings for accessibility. This is a gameplay reading convention only; it does not change the established linguistic history, phonemes, grammar, authentic orthography, or original dictionary. Existing historical manuscript indexes, proposed particles, chronology, and old read-only puzzle records are retained. No skill books, deity selection requirements, school locks or new magic schools are introduced. The November 23 revised disciplines and the two-archetype limit remain in force.

Authority: author’s introduction (1351 BCE Cataclysm, the three moons, fixed destruction in 276 CE); the Solo Adventure Engine and Quest Framework guides (deterministic known answers, Current for uncertain actions, fail-forward consequences and persistent local memory); the existing historical-language era metadata; the source author's GitHub repository `tyrannosaurusdm92/Azara_Projects`:

- `AWS/json/keyboard/evolution-chart.json`, blob `0af5ef2c3dcbfa0b82fce292e7a2864562d51de6`.
- `AWS/json/keyboard/source-era-font-map.json`, blob `49e17c2a30361a778958ef88e3ab3417efaa6c2b`.
- `AWS/json/azaraan-rules/alphabet-and-sounds.json`, blob `cd2adb08911d47a4693d100efa1e584ea6ea2e17`.
- `AWS/assets/keyboard/svg/evolution/{ancient,archaic,classical}/<era>_<slot>.svg`. Each fetched blob SHA and source path is stored in `json/game/classical__language__inscriptions_pass32.json`. Actual vector paths were rasterized to 48×48 cream-on-transparent PNG glyph images for portable offline display. The Proto glyphs are the chart's ancestral hieroglyph codepoints rendered as images, not a reconstructed new alphabet. No font files were added.

The 21 keys A B D E G H I J K L M N O P R S T U W Y Z are a verified **subset** of the historical lineages, mapped by the source keyboard family's convenience labels (including independent historical U). This is not the entire ancestral inventory of 52 described by the introduction; the retrieved chart has 51 indexed roots with slot 32 omitted. Neither the source chart nor lore was silently edited to reconcile that difference. Historical phoneme labels and actual convenience keys are recorded separately. Inscriptions deliberately use only words that can be displayed using these 21 keys; they do not imply that the actual Aza’raan word for tree is an English word. Letters in this simplified cipher are shown individually, without stacking or diacritics. Earlier manuscript codepoint metadata remains available as archival reference.

## Campaign integration

Open **Exploration**, return to the settlement square, and find **The inscription archive**. Each of the 163 indexed surface settlements has a persistent set of four linked puzzle instances, chosen from 17 authored templates by hashing settlement and puzzle kind. These are optional proposed playable locations, not claims that every historic settlement had these buildings. The gate, chest and codex do not change the fixed end of Belavadós.

| Script | Puzzle | Effect |
|---|---|---|
| Proto | Root gate — riddle | Correct answer unlocks the actual `archive-annex` zone. |
| Ancient | Custodian letter — coded sequence | Records decoded text as local evidence; supplies +1 preparation and unlocks the safe chest procedure. |
| Archaic | Reliquary — catch riddle | Identifies the catch; permits actual trap disarming or safe release when requirements are met. |
| Classical | Three-moon codex — sequencing | Maps decoded BEGIN, ORDER and THINK to Duvaen, W’iosamn and Arvalla respectively; unlocks `archive-vault`. |

Each puzzle has an expandable historical sign-to-English key, accessible Latin reading and text answer buttons; wrong readings have no resource or random cost. The player can solve the riddle by matching glyphs or use the optional Latin transcription and solve the meaning directly. There is no timed input. Field Codex includes a four-era TREE comparison, dates, writing notes, keys and recovered inscriptions. The formerly undefined `libraryRecords()` catalogue provider is restored from the active runtime data, with search and filters still functional. The separate full reference catalogues are not replaced by the runtime subset.

## Trap mechanics and state

The mechanical catch attempt costs 1 Breath. Effort = Finesse + Engineering (+1 preparation if the Ancient letter was decoded), plus normal engine modifiers. Base pressure 7; normal encumbrance raises pressure by 1. One native Current draw using the existing equipped dice and the saved twelve-token deck. Margin ≥ 0 succeeds; below 0 costs the Breath and adds 1 Exposure (bounded at 99 without lowering pre-existing Exposure) but the chest survives. The attempted check cannot be rerolled. A player with the decoded letter can instead spend 2 Breath to perform the deterministic safe release, including after a failed mechanical attempt. Either release gives 6 Tzorbania once; no class, skill, school or alignment progress is awarded simply for decoding. Currency and check cost are new game design, not canon. Leaving and returning preserves all progress; there is no time reset or random reroll.

Save schema 2.0 adds the optional `inscriptionArchives` keyed by settlement ID. Each decoded puzzle ID corresponds to a fixed event and clue; the trap record stores effort, Current, pressure, preparation, margin, outcome and cost. Reward, release method, gate and vault requirements are checked on import, and orphaned inscription events are rejected. Old saves without an archive ledger remain valid unless they assert a new locked zone. These checks protect ordinary continuity, not adversarial save-file cryptography. No actual actions permitted after game over. The original credits and start-over/restore flow remain untouched.

## Provincial dossiers

All 28 existing standalone province HTMLs preserve their previous byte prefixes and append the same self-contained historical artwork, puzzle library and provincial interaction. Each uses its actual decoded settlement roster. Provincial archives have independent sample Finesse 3/Engineering 2, deterministic sample Current, finite Breath, Exposure, simulated treasure and a locally replayed action ledger. Each settlement has independent puzzle state. No practice result or reward transfers to the actual campaign. The main campaign's checks use the character sheet and existing equip system rather than sample values.

## Remaining work

This pass adds 17 reusable authored templates, not 652 unique authored riddles, not a complete canonical grammar or dictionary, and not room-by-room custom historic building designs. Future expansion can introduce more varied inscription puzzles, genuine grammatical and accent distinctions, distinct authored quest-specific relics and map-linked rooms, and translations for additional historical signs as approved source artwork is available. Creature forms, specialist currencies, additional psionic advancement and broader spell implementation remain pending.
