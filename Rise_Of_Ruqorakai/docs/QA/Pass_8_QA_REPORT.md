# Pass 8 QA report — 21 November 2026

This report documents the **actual** implemented slice. It is not a certification of the full projected 200–400 hour RPG. All preserved Pass 7 source and game assets remain present.

| Acceptance area | Result | Evidence and limitation |
| --- | --- | --- |
| Earlier playable systems | PASS | Pass 5, 6, 7 Node regression suites all passed without rewriting their test assertions |
| New user-managed branch archive | PASS | Named checkpoint, immutable snapshot after later actions, SHA-256 checksum verification, rename/delete, explicit restore/no merge |
| Saved current-deck and event continuity | PASS | Restored earlier revision, deck, and character state; later school activity absent after restore |
| School study at all 11 school catalogue entries | PASS | School catalogues preserved, 3 declared approaches; state, resource costs, and one-time site gate connected to existing rules |
| School rank and XP | PASS | Two distinct sites produced school rank 1 and `4 × new rank` XP without awarding spells or alignment |
| Choice/moral boundaries | PASS | School study did not change Eight-Axis Covenant or faction reputation; the quiz/manual option remains in prior regressed creation flow |
| Legacy saves | PASS | Old v2.0 state without `schoolPractica` passes validation; invalid new records refused |
| Historical and combat safety | PASS | Study disabled in combat and after the 276 CE cutoff |
| JavaScript syntax and JSON | PASS | `node --check` for game scripts and regression suites; JSON files parse; all expected relative script/style paths exist |
| Desktop and narrow browser smoke | PASS (inline assembled HTML) | Chromium rendered both new panels at desktop and 390px mobile; branch save/study/restore scenario completed with no `pageerror` or horizontal overflow |
| Native file-scheme browser entry | NOT VERIFIED | Sandbox Chromium disallows navigating to `file://` and custom local domains, so tests use inline assembled JS/CSS with a localStorage shim. User-device `file://` remains a release verification step |
| Browser persistent localStorage across sessions | NOT VERIFIED | Browser smoke uses an in-memory shim to test the storage contract; separate Node tests use an in-process map. Real browser persistence after restart must be checked on device |
| Inherited MP3s and artwork reuse rights | NOT VERIFIED | Retained unchanged; rights to inherited media not established by this development pass. See third-party attribution register |
| Full lengthy content, all spell, crafting, combat and NPC systems | NOT IMPLEMENTED | More content and rule integrations needed; projected playtimes are development targets only |

## Test commands

From the game root, run `node script/js/game/qa__Pass_5_Regression.cjs`, then `Pass_6_Regression.cjs`, `Pass_7_Regression.cjs`, and `Pass_8_Regression.cjs` with the same command prefix. Node is only a development test prerequisite, not necessary to play.

## Third-party resources

No new third-party library or media was added in Pass 8. The existing local Howler.js (MIT), canvas-confetti (ISC), and adapted maze.js seeded shuffle (MIT) remain present with their original source notices and license texts. The new branch/practicum integration files are project-specific code. Do not assume author-supplied inherited MP3 licensing permits independent redistribution.
