# Latest pass: 9 (21 November 2026)

See [Pass_9_QA_REPORT.md](Pass_9_QA_REPORT.md) for restored author-authored sheet and Classical Belavadós test evidence. Pass 5–8 regression suites also pass. Historical material follows.

---

# Latest pass: 7 (21 November 2026)

See [Pass_7_QA_REPORT.md](Pass_7_QA_REPORT.md) for current results and known limitations. Historical Pass 6 results follow unchanged below.

---

# Pass 6 QA report — 21 November 2026

**Target:** Rise of Ruqorakai runnable offline browser game, advancing from the user-supplied Pass 5 ZIP.

| Check | Result | Evidence and scope |
|---|---|---|
| JS syntax | PASS | `node --check` on all local `script/js/**/*.js` plus `docs/QA/*.cjs`. |
| JSON syntax | PASS | All JSON files parse, including new `dominion_chronicle.json`. |
| Local resource links | PASS | All `script` and `stylesheet` references in `index.html` resolve inside the extracted archive. |
| Atlas and media preserved | PASS | 163 atlas illustrations, original audio and existing legacy images retained. |
| Canon catalogue integrity | PASS | 14 deity-domain classes, 70 paths, 11 schools and 81 exact canonical alignments; current 28 province / 163 rebalanced settlement records. |
| Original quiz | PASS | The Pass 5 regression verifies 24 completed responses, all 81 fixtures, cancelled draft, Pivot and original quiz score rules. |
| Quiz opt-out with sliders | PASS with DOM stand-in | Interactive manual control tests apply Mercy 2250 and Autonomy 750 at creation; 6 remaining axes preserve exact 1500; no fake evidence; quiz answers absent. |
| Creating character and live preview | PASS with DOM stand-in | Name, background, class/path, province/settlement, facets, equipment and chosen Covenant scores reflected in preview/saved state. |
| In-game automatic sheet | PASS with DOM stand-in | Existing Pass 5 tests modify location, date, resources, equipment, path/school ranks, spell, quests, faction, Covenant and journal and verify rendering. Pass 6 adds Dominion stance, chapter and ending. |
| Story choices and faction memory | PASS with DOM stand-in | 8 chapter reducer actions; join, oppose and independent tested; witness and each choice stored once; state revisions increment. |
| Wrong procedure fail-forward | PASS | Conduit wrong option adds Exposure once, cannot be repeated for additional costs or rolls, allows safe alternatives. Puzzle options are seeded per save. |
| Hris'maa uncertainty | PASS (data review) | Player text contains only a name, whispers and unanswered questions; no reveal, biography or identity resolution. |
| Final destruction | PASS with DOM stand-in | Confirming final choice triggers game-over and descriptive 276 CE epilogue; no post-276 physical travel; save year stays within allowed period. |
| Save/export/migration | PASS | Save schema 2.0 validation, JSON round trip, a pre-Pass-6 save without `dominion` field, and fresh ending state tested. |
| Old game checks | PASS | Existing `Pass_5_Regression.cjs` remains green. Existing mechanics outside that regression rely on earlier Pass 5 tests. |
| License notices | PASS | Required ISC and MIT notices exist for bundled canvas-confetti, Howler and codebox/maze.js seeded shuffle. No asset licenses are invented. |
| Real browser desktop/mobile and audio playback | NOT VERIFIED | Browser navigation to local file and localhost in the sandbox was denied with `ERR_BLOCKED_BY_ADMINISTRATOR`, so actual visuals, responsive layout and sound should be checked on user's devices. |
| Complete systemic RPG | NOT IMPLEMENTED | Numerous spell effects, ability milestones, NPC schedules, unique local scene scripts and advanced crafting are still incomplete; this is a substantial playable vertical-slice pass, not final full completion. |

Run the retained regressions from the **extracted game root**:

```sh
node script/js/game/qa__Pass_5_Regression.cjs
node script/js/game/qa__Pass_6_Regression.cjs
```

The game itself does not require Node, any server, or internet: open `index.html` in a modern browser with JavaScript enabled. Its local assets, source, JSON and licenses must remain in the extracted folders. An empty `script/wasm` directory is deliberate.
