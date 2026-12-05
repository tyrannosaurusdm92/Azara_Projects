# Full gameplay playthrough — 2026-12-04

## Environment and scope

Tested the public GitHub Pages build in a Chrome browser as a guest, using the actual visible game controls. Character and campaign data were saved in browser storage. The run exercised one character, two settlements, one scheduled train route, local quests, an NPC mission, a relationship and adoption, all eight Dominion chapters, and the historical ending. This is an end-to-end playthrough, not an exhaustive visit to all 189 settlement files or every generated resident and route. Email-code login, cloud sync, and browsers other than this Chrome session were not exercised.

## Completed run

| Area | Action and observed result |
| --- | --- |
| Character creation | Created Mira Live QA, an adult Kaluseban Storm Magistrate · Steelborn in Elarvess, Aelvanyr. The live creator offered the 14 deity-linked classes and 70 actual paths. Initial six-coin HUD reflected the starting purse. |
| Settlement and NPC | Entered the Elarvess Public Market interior. Tracked Syla Moonward; her marker and portrait appeared on the street map. Spoke to her through multiple dialogue options and returned on later days. |
| Local quests | Completed *A Place at the Table* through supply audit, negotiation, and a consent-based rationing outcome. A separate *Measured River* run reached its fail-forward evidence outcome after failed checks. |
| NPC assignment | Accepted Syla's personal errand, visited the required market on the following day, and reported back. The mission resolved and its reward was recorded. |
| Relationship and family | Increased familiarity, established friendship, offered mutual interest, waited for separate consent on later days, entered courtship and partnership, agreed to a family plan, waited six in-world days, and confirmed adoption. The Living Society record showed accepted consent, a completed plan, a child, and shared care. |
| Alignment | Social and quest choices changed individual Covenant facets and the displayed profile from Neutral Ethicist to Neutral Harmonizer. |
| Public transport | Earned a train fare through station courier shifts, confirmed the Elarvess → Drakesylva itinerary, departed at 01:00 and arrived at 03:15 on 215 CE Day 12. Location, Breath, fare, six-coin purse, and travel history updated. |
| Story and ending | Played all eight Dominion chapters with independent, consent and evidence-focused choices; confirmed the final shelter-route decision. The chronicle ended with Belavadós's destruction in 276 CE and displayed the end credits. The 30-second MP4 reached its end without a media error. |
| Persistence | Reloaded during the campaign and resumed the guest autosave. Reloaded after the finale, selected Continue Journey, and recovered the completed historical end, character, retained decisions, location, and HUD state. |

## Corrections published during testing

- [PR #3](https://github.com/tyrannosaurusdm92/Azara_Projects/pull/3): normalized faction standings in both sheets, enforced the adult relationship gate, corrected the tracked NPC interior marker contract, and added a gameplay smoke test.
- [PR #4](https://github.com/tyrannosaurusdm92/Azara_Projects/pull/4): connected the live HUD creator to the actual deity class and path registry.
- [PR #5](https://github.com/tyrannosaurusdm92/Azara_Projects/pull/5): kept tracked NPC markers visible when lineage art is unavailable and displayed the actual six-coin purse.
- [PR #6](https://github.com/tyrannosaurusdm92/Azara_Projects/pull/6): passed the document to the street-map NPC marker renderer; before this fix, opening a province map threw and left it blank.
- [PR #7](https://github.com/tyrannosaurusdm92/Azara_Projects/pull/7): prevented repeat conversations from nesting remembered dialogue indefinitely; older saved topics are normalized on read.

## Automated checks

Run from the `Rise_Of_Ruqorakai` directory:

```sh
node script/js/game/qa__playability_smoke.cjs
node script/js/game/qa__PASS36_runtime_test.cjs
node script/js/game/qa__PASS37_runtime_test.cjs
node script/js/game/qa__release_integrity.cjs
```

The checks passed in the corrected checkout. The release integrity check covered 3,338 files, 5,237 references, 189 settlements, 51 packed resources, and 1,212 WASM CRC entries. The Pass 36 runtime check loaded the 41,780-person registry and exercised dialogue memory, adult gating, courtship, family planning, delayed adoption, breakup continuity, and an NPC mission.

## Remaining coverage

The browser session did not cover every settlement, NPC schedule, transit mode, combat build, dice renderer, mobile layout, accessibility assistive technology, or the optional server login and cloud save. The cloud browser reported no WebGL for the optional 3D dice view; ordinary checks still returned results. Those areas need separate environment and route coverage before claiming universal compatibility.
