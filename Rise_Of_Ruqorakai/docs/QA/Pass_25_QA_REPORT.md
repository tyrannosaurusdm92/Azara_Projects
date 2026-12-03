# Rise of Ruqorakai — Pass 25 QA and implementation report

Base: attached playable Pass 24 archive. Preserved the earlier transport source overlay and the author-supplied Classical Belavadós, dice collection, history, instructions and ending. New mechanics and their source authority are in `docs/guides/magic/Pass_25_Surveyed_Crossings.md`.

| Verification | Outcome |
|---|---|
| Pass 25 Chromium regression | PASS: real campaign survey -> Rootbridge -> hazard, cost, one Current per action, duplicate rejection, save validation and restoration, equipped Moonspire; Pressure-Sheath prevents one wetland failure Exposure; Stonewake cast and scene expiration; grotto Stonewake route preparation; actual decoded Aelvanyr mobile survey/hazard practice. |
| Pass 24 Chromium regression | PASS: prior source spells, dossier bridge, duplicate/tamper rejection, civic response study, dice. |
| Pass 23 Chromium regression | PASS: paid etching, Strain Cut, Etched Return, finite Totoafi study. |
| Pass 22 Chromium regression | PASS: skill, saving, opposed and trained-school checks, advantage/disadvantage, original ending lock and in-game dialogue/return. |
| Pass 21 Chromium regression | PASS: ammunition, reload, Measured Shot, Controlled End, local school study. |
| Pass 20 Chromium regression | PASS: Cover, Return Cut, grapple, Low Slip, False Opening, withdrawal, local technique study. |
| JavaScript / JSON syntax | PASS: 62 JS scripts (including vendor files), 100 JSON files. |
| Province HTML preservation | PASS: 28 byte-identical Pass 24 prefixes, one new executable panel each. Actual standalone Aelvanyr tested dynamically at 390px; the other 27 statically checked, not individually browser-tested. |
| Dice preservation | PASS: 32/32 files byte-identical to Pass 24. Of supplied original dice ZIP, 31/32 are exact; the only difference is the already-integrated game bridge `js/app.js` from earlier passes. No new dice asset edits. |
| Credits | PASS: byte-identical to the supplied HTML, loose under assets/code; previous in-game finale and return test passes. |
| Direct file:// launch | UNVERIFIED: offline in-memory Chromium harness; direct local-file launch not independently certified. |
| Full game acceptance criteria | INCOMPLETE: this is an incremental build, not a completed RPG. The whole spell catalogue, reactive counterspell and full multi-actor/mount systems remain incomplete. |

The full game can be extracted and launched at `Rise of Ruqorakai/index.html` in a modern browser. In Classical streets, select the character's settlement, survey, use the new crossing magic panel and resolve the local hazard. No network dependency added. All prior standalone dossier activities and the campaign ending remain. No post-276 travel or reveal of Hris'maa added. The new separate overlay is intended to update the persistent transport/province source packages, not to function as a standalone complete game.
