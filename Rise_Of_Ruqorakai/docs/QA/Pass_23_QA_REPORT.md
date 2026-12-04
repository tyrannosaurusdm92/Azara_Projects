# Rise of Ruqorakai — Pass 23 Implementation and QA

**Date:** 2026-11-23. **Base:** user-uploaded full playable Pass 22 game; revised instructions; Classical Belavadós archive; original province/transport archive; all 20 Arcane Dice Reliquary matte collections; author-supplied historical narrative; supplied end-credits HTML with embedded video. This is an *incremental implementation*, not a complete RPG.

## Playable changes

1. **Catalogue-backed weapon etching:** `script/js/game/weapon_etching.js` connects two existing `enchantments.json` entries to owned weapons. `Etched Return` (`enchant-etched-return`) requires independent Arcane rank 4; `Short Circuit` (`enchant-short-circuit`) requires independent Elemental rank 4. Both require a safe market workstation, a compatible weapon with at least 2 durability, 12 proposed copper and their *source-defined* activation Aether of 2. Each weapon supports exactly one permanent etching. The simplified 12-copper workstation rate is **NEW_GAME_DESIGN**, not attested historical pricing, and full four-stage material crafting is **not implemented**. The existing full source catalog of six enchantments remains unchanged; the other four are not incorrectly advertised as implemented.
2. **Two new selectable universal techniques:** `tech-plain-contact` is an explicit source-indexed, cost-0 single weapon contact, with ammunition spent for bows/crossbows; `tech-strain-cut` requires a Short Circuit-etched ready weapon, near contact, an actual animated construct, 2 Breath **and** 1 Aether. Only **decisive** contact (margin ≥ 6) applies the catalogue's `offbalance 1` to the construct's *next* defense. A verified Watcher isolator clue provides only 1 preparation at the Watcher encounter, enabling a sufficiently trained build to achieve a decisive result; this clue is never free. The next strike lowers the construct's defense pressure by 1 for one contact, not an extra turn. The technique's full source prerequisites remain visible and are checked before action.
3. **Etched Return actual effect:** when an equipped Etched Return weapon misses a contact, once per encounter one Breath is restored, capped by derived maximum. A second miss does not restore another point. Both etching types remain part of the same equipment inventory instance, character sheet, committed Current/dice results, export/import and validation, not independent visual decoration.
4. **All 28 province HTML dossiers** are preserved as complete **byte-identical prefixes**, with one additional appended working offline panel each. The Pass 23 panel reads the province's real indexed `core.settlements` *after asynchronous decompression*, offers theoretical rail/skyship/vessel/Thundercoil dispatch studies, enforces whole-number finite Totoafi CU supply and Dothwebia coupling throughput, commits one journal result per settlement/engine choice, and blocks repeated or unaffordable pulses. This is explicitly a **standalone source-backed engine study, not actual campaign travel**, a historical engine placement, or a character reward. It leaves all previously implemented provincial history, study, travel data and Pass 16–22 panels intact.
5. **Dice, saves, and ending:** all 32 original dice files are unchanged at the byte level. The equipped collection is retained in the existing character sheet and used for physical/visual depiction of the signed Current draw on all committed checks/attacks; the independent 12-token deck remains authoritative. New `etchingId` and `etchingStatus` fields on inventory instances are optional, and invalid etching, illegal foe status, and duplicate slots are rejected on import. All pre-existing save fields are preserved. `Belavados_End_Credits.html` remains byte-identical, embedded MP4 included, loose at `assets/atlas/`; the main campaign continues to open it in the Pass 22 in-game dialog only after the fixed 276 CE endgame.

## Documentation and authority

- `docs/guides/combat/Combat_Rules.md` and `Techniques_and_Conditions.md`: one coherent action per beat; source 12-token Current deck; 20 indexed universal techniques; `Strain Cut` conditions, breath/effort and 1 Aether.
- `docs/guides/equipment/Upgrades_and_Equipment.md`, `docs/guides/magic/Advanced_Magic_and_Rituals.md`, `json/game/enchantments.json`, `json/game/weapons.json`: one permanent etched enhancement per weapon and source-specific Short Circuit/Etched Return effects. Simplified workshop transaction is new mechanics, not completion of the full materials system.
- `docs/guides/technology/Totoafi_Thundercoil_Engineering.md`, supplied revised Totoafi compendia and the author correction: **Totoafi is the actual energy source for all engines and Thundercoils. Dothwebia couples energy; it is not a fuel replacement.** Charge units in the province panel are fictional gameplay models, not real energetics.
- Author narrative: Ruqorakai arose in 75 CE; the three moons rather than sunlight light Aza’ra; the story's destruction of Belavadós in 276 CE is inescapable. Hris'maa's deeper identity is *never* exposed or resolved.

## Verification performed

| Test | Result | Notes |
|---|---|---|
| Pass 23 Chromium | **PASS** | Crafting, Arcane/Elemental gates, cost, one-etch limit, malformed save rejection; decisive Short Circuit; one-contact foe offbalance; Etched Return one Breath once; 12-token two-sided combat draws; equipped Moonspire retained; province CU/throughput, anti-repeat and 390px viewport |
| Pass 22 Chromium regression | **PASS** | Saved skills, saving checks, contests, school checks, clue preparation, Exposure pressure, canonical ending gating and in-game return, province study |
| Pass 21 Chromium regression | **PASS** | Ammunition, crossbow reload, Measured Shot, Controlled End; eleven-school province study |
| Pass 20 Chromium regression | **PASS** | Cover/Return Cut, grappling, Low Slip, False Opening, Withdraw Under Cover; source deck consistency |
| All province original content | **PASS** | 28/28 Pass 22 HTML files are byte-identical prefixes of new files; Pass 23 script appended exactly once |
| Original dice files | **PASS** | SHA256 identical for 32/32 files |
| End credits file | **PASS** | 4,537,511 bytes identical to user-uploaded `Belavados_End_Credits.html` |
| JavaScript and JSON integrity | **PASS** | 58 JS modules parse with Node; 100 JSON files decode; standalone Pass 23 province script parses and is exactly included in all 28 |
| Real local `file://` double-click run | **UNVERIFIED** | Sandbox Chromium disallows local navigation; functional tests used the memory-loaded offline browser harness |
| Full campaign and all world content | **INCOMPLETE** | Existing system is substantial but not complete; 5 universal techniques and multiple advanced magic, multi-actor, materials and NPC systems remain incomplete |

## How to run

Extract the full Pass 23 `.tar.gz`, keeping `Rise of Ruqorakai/index.html` next to its `assets`, `script`, `style`, `json` and `docs` directories. Open `index.html` in a compatible browser, or serve it from a local offline file server if the browser restricts local-file loading. Open Gear at a market to find the source-specific etching choices on a compatible weapon. The exact equipped 3D dice collection can still be selected on the character sheet. Open `assets/atlas/locations/<province>.html` for stand-alone province journals and the engine study. The final movie is `assets/game/Belavados_End_Credits.html`, invoked by the in-game credits dialog only at the final ending.

## Remaining implementation priorities

Complete Second Line (paired weapons), Unseat/Rider Line (authored mounts), Untie Hand (tracked held objects), and Split Reach (multi-actor simultaneous contacts) once necessary engine entities are modelled; build full four-phase craft material/quality systems and more of the existing enchantments; implement reactive counterspells only against actual authored caster opponents; connect stand-alone province journals through a validated campaign bridge; add complete player-character spell/psionic effects and era-specific transport fuel accounting. Do not substitute D&D dice or invent canonical claims to achieve coverage.
