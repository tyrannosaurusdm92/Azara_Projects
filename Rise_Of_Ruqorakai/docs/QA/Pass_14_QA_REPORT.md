# Rise of Ruqorakai — Pass 14 QA and implementation report

**Build:** Pass 14 (November 2026)  
**Baseline:** user-supplied Pass 13 TAR.GZ  
**Inputs:** Classical Belavadós archive; full authored character sheet; revised master game instructions; author-updated `races_and_heritages_player(8).json`; new Transport Province Settlement Revision package (21 Nov 2026).

## Implemented in the playable game

1. **Travel is booked, not teleported.** Replaced the flat one-/three-day no-fare travel action with timetable-aware public routing through all 948 proposed direct bidirectional services across 189 named nodes. Player may choose earliest arrival or least published fare; itineraries show leg modes, departure and arrival times, transfers, and normalized fare.
2. **The 163 original surface settlements and province assignments remain intact.** Added 25 proposed coastal submerged locations plus the proposed freshwater Eldermere Underlake as distinct data IDs. Public routes connect all 189 nodes. Underwater atlas cards clearly lack invented street-view paintings.
3. **Six-coin ticket ledger.** Fares are stored as whole minor units (Tzorbania), carried by the backward-compatible `state.copper` integer field. Display rolls base 10 through Eucolonia, Gargetia, Veneirosa, Isilvora and Mahovia, with only Mahovia unlimited. Paid travel deducts the exact sum of the registered leg fares once, and writes a detailed event and travel history entry. Local proposed courier shifts award 250 Tzorbania per seven civic hours, without XP or alignment evidence. This wage is new gameplay fiction, not an attested historical rate.
4. **Chronology and access.** The updated 21-hour civic day, six-day week, 240-day year are now the game clock for new saves. The fixed physical 276 CE cutoff remains binding. Public route selection does not include privileged capital portals. Skyships are city/capital-only, trains operate on registered rail, and submarines use approved terminals. Toteafi is the PRIMARY ENGINE FUEL for all powered modes; animal-drawn caravans have no powered engine.
5. **Older saves migrated explicitly.** Saves without `calendarVersion` are read under the previous 365-day prototype constraint, then converted by preserving the CE year and the **fractional position in the old year** (mapped to 1–240), recording the original value and migration method in `calendarMigration`. Historical event dates are not silently rewritten. Existing branch archive restoration and JSON imports use this path. Older saves should still be exported before conversion.
6. **Jaspey canonical anatomy updated.** The 22 Nov author correction replaces the old unestablished-body-plan phrasing: Jaspeys are **very tiny, non-humanoid quadrupedal raccoon–fungus hybrid people**, with masked muzzles, rounded ears, grasping paws, ringed tails and living symbiotic fungi. Mosscap, Gloomtail and Rotcap all preserve this same body plan. Updated approved appearance catalogue, author-corrected race data, source-backed original-sheet text, runtime ancestry records and character-creation autofill. No humanoid depiction or generic mushroom-hatted human anatomy is permitted.
7. **Bounded Jaspey innate spore actions (new mechanics).** Restorative spores spend two Breath and recover up to four Vitality; concealing spores spend two Breath, reduce Exposure by one and grant **+1 on one subsequent Stealth effort**. One use of each per civic day; no automatically granted spell/school rank, no XP, no alignment change, no forced behavior. The numerical effects are new game-balance proposals, not the text of the source race description.
8. **Offline data.** `script/js/atlas/transport_data.js` is a local JavaScript mirror of the direct-service catalogue; no server/API call or runtime fetch is needed to plan a route. The complete source transport JSON/CSV and 28 provincial world-travel guides are retained alongside the editable application.

## Provenance / conflicts

- Current author corrections override older Jaspey descriptions. The older 11 Oct appearance guide explicitly lacked the species' body plan. It is **not** evidence that Jaspeys were ever humanoid.
- The new transport archive labels all newly modeled route lengths, schedules, fares, positions and undersea names as **proposals**, not surveyed or historical geography. The on-screen Atlas says so. 28 provinces and 163 surface settlements remain the source-authored roster. Estimated route geography has uncertainty approximately ±30–50% per the supplied transport README.
- The supplied current transport chronology uses **240 days/year**; the older game used a prototype **365 days/year**. Existing event journal stamps are retained; active save date is proportionally migrated and the original stamp is preserved in `calendarMigration`.
- `state.copper` is an internal backward-compatible save property, now interpreted as **Tzorbania minor units**. Some inherited economy guides and data IDs still say copper, and need a comprehensive six-coin naming conversion in a separate pass. Retail prices are not historical canon.
- The original character sheet is still the complete playable creation/inspection interface; only its obsolete Jaspey text and old lowest-denomination label were updated in the embedded source copy. Existing full layout, origin selectors, optional alignment quiz and progression controls are preserved.

## Verified tests

| Feature | Status | Evidence |
|---|---|---|
| Core data integrity | PASS | 133 JSON files parsed, 210 JS files passed `node --check` |
| 189-node connectivity | PASS | `node script/js/game/qa__Pass_14_Transport_Regression.cjs`; all modeled stops have an eligible scheduled public route from reference origin |
| Exact source services | PASS | 948 source services, 189 nodes, 26 added underwater destinations and 163 original surface IDs; matching route IDs |
| Scheduled arrival and transfer | PASS | Rail and rail→submarine itineraries calculate at 21h/day, include transfer waiting and fares |
| Portal credentials | PASS | All ordinary public routes exclude the 378 high-ranking-only capital portal services |
| Six-coin fare and actual deduction | PASS | Price equal to summed legs, wallet change and one journal entry; travel transaction verified in browser |
| Currency-earning workaround | PASS | Three 7h station shifts earned 750 Tzorbania, enough to purchase an ordinary registered rail ticket |
| Historical cutoff | PASS | Travel arriving in or after 276 CE disallowed |
| Imported route history | PASS | Validator rejects unknown, restricted, disconnected or incorrectly priced/timed service legs |
| Legacy 365-day save | PASS | Explicit fractional-day mapping to 240-day clock; original year/day retained in migration metadata |
| Jaspey author appearance | PASS | Browser selectable Mosscap displays tiny quadrupedal raccoon-fungus form, not humanoid |
| Jaspey spore effects | PASS | Restorative Vitality change, daily reuse block, concealment +1 for exactly one Stealth effort check, no spell rank |
| Original character creator | PASS | Full sheet completed; character was forged with Jaspey ancestry and confirmed game-state transfer |
| Chromium desktop/mobile | PASS | No uncaught page errors, 390px viewport without horizontal overflow |
| Pass 5/6/12/13 regression suites | PASS | Previous unaffected foundation/quests and modern class/ancestry suites |
| Pass 7/8 historical regression scripts | SUPERSEDED | Those fixtures demand legacy *free* one-/three-day travel; they cannot correctly assert new scheduled, paid transport without fixture updates |
| Direct `file://` Chromium navigation | NOT VERIFIED | Sandboxed Chromium returns `ERR_BLOCKED_BY_ADMINISTRATOR`; inline offline HTML/JS/CSS tested successfully |
| Physical audio output | NOT VERIFIED | No speaker/device verification in sandbox |
| Complete advanced spell effects, durability, all social/professional systems | NOT IMPLEMENTED | Rules documents remain extensive; do not present JSON catalogue count as completed gameplay |
| 15–400+ hour story durations | NOT ACHIEVED/NOT VERIFIED | Design projections only; local tracking remains available |

## How to run and test

Open `Rise of Ruqorakai/index.html` from its extracted folder in a modern browser. All game scripts are embedded as local references and the transport data does not need online fetch. In a development shell at the game root:

```
node script/js/game/qa__Pass_14_Transport_Regression.cjs
python docs/QA/Pass_14_Browser_Regression.py
```

The Python browser regression is a development-only smoke test requiring Playwright and Chromium; the player does not need Python or a server. Keep the asset and source directories beside `index.html`.

## Next implementation priorities

1. Finish full multi-coin economy/market/local jobs consistency; add a formal in-game official rank/credential process **before** privileged portals can ever become available.
2. Use the supplied source-derived, location-specific encounters/NPCs and time schedules rather than repeating generic market scenes.
3. Implement the complete documented psionics, spell-school pressure, combat conditions, effects and equipment wear with atomic save tests.
4. Expand underwater setting gameplay beyond pressure-safe settlement entry and subway routes: wet/dry housing, special encounter conditions and aquatic-specific quest lines.
5. Update historical Pass 7/8 travel fixtures to the new funded route API, and verify real on-device `file://` and audio.
