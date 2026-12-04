# Rise of Ruqorakai — Pass 10 QA

**Date:** 21 November 2026. **Baseline:** User-supplied Pass 9 TAR.GZ. **Source references:** User-supplied Classical Belavadós archive, class-integrated documentation (20 November 2026), the revised creation instructions, and two original character-sheet HTML copies (including the fully themed structured sheet previously embedded in Pass 9).

## Changes made

- The visible **“Give a life to the unwritten”** character-creation page is now composed of the **entire embedded author-designed character sheet**. The former simplified form is hidden as a backward-compatibility adapter for existing JS and test fixtures; it is not displayed to players or treated as the creation UI.
- `Take optional alignment quiz` opens the existing *24-question* Eight-Axis Covenant assessment as a native top-level modal over the full sheet. Cancel and Skip never require answers and do not confer Covenant evidence. The result writes directly to all eight sheet axes (same scores, bands, profile title/ID); the sheet sliders also work independently, including after a quiz.
- `Reset eight axes to Pivot` sets **all eight scores to exactly 1500**, never a rounded approximate middle. Manual axis changes clear quiz-derived mode without changing faction reputation or creating gameplay events.
- A fresh creation is a blank author-designed sheet, with no default name, class or region quietly injected by the legacy mini-form. The authored origin and class/path choices, eight facets, five starting skills, identity and Covenant axes become the game character and are validated at forge time.
- The original sheet's additional descriptive fields and tables are preserved as `state.character.sheetExtras`, independently of the core game statistics. This does **not** automatically turn a freely entered equipment row into an authoritative gameplay inventory instance or confer XP.
- Improved the original sheet bridge using **same-origin iframe event handlers** to keep manual edits and campaign state synchronized even where opaque `file://`/`about:srcdoc` document origins make `postMessage` unreliable. This also fixes the missed first-time auto-fill of the in-game full sheet in the tested Chromium flow.
- No world-map assets, Classical source records, quest IDs, alignment catalogues or deity/magic-source records were discarded or rewritten.

## Results

| Test | Result | Evidence / limits |
|---|---|---|
| Full original character sheet occupies the creation page | **PASS** | Chromium confirms at least 9 major authored sections visible inside the main full-width sheet; legacy form hidden |
| Optional alignment quiz opens over sheet | **PASS** | Native `dialog.showModal()` and quiz visible above the sheet |
| All 24 quiz questions apply to sheet | **PASS** | High-direction answers produce non-neutral scores; all eight displayed scores match core creation data |
| Manual sliders and exact neutral reset | **PASS** | Direct slider change saved to creation data; reset returns every axis to 1500 |
| Skip quiz is valid | **PASS** | Manual path forges a character without 24 answers or Covenant evidence |
| Full sheet → valid playable character | **PASS** | Browser flow selects species, province, settlement, deity, role path, 8 facet values, 5 skills, name; `RR_VALIDATION.check` returns no issue |
| Auto-fill in normal gameplay sheet | **PASS** | In-game sheet shows name, class path, Mercy from actual saved state |
| Gameplay sheet → campaign sync | **PASS** | Editing game-sheet name updates actual state |
| Existing Pass 5/6/7/8 regressions | **PASS** | Each Node suite completed successfully in this pass |
| Existing Pass 9 source-fidelity regression | **PASS** | Unchanged Classical sources and exact authored embedded sheet |
| Mobile width 390px | **PASS** | No outer horizontal scrolling or uncaught browser errors |
| JavaScript syntax and JSON parse | **PASS** | All local JS syntax and local JSON verified |
| Direct file:// and audible music | **NOT VERIFIED** | Sandbox restricts direct local-file navigation; Chromium smoke uses in-memory offline script/style loading; playback not tested |
| Entire 200–400-hour RPG | **NOT IMPLEMENTED** | Long-term projected playtime still needs substantial quest/ability/content expansion |

## How to test

Run these from the extracted `Rise of Ruqorakai` directory (Node and Python are **test-only** requirements, not needed to play):

```text
node script/js/game/qa__Pass_5_Regression.cjs
node script/js/game/qa__Pass_6_Regression.cjs
node script/js/game/qa__Pass_7_Regression.cjs
node script/js/game/qa__Pass_8_Regression.cjs
python docs/QA/Pass_9_Regression.py
python docs/QA/Pass_10_Browser_Regression.py
```

The Pass 10 Chromium test requires the Python `playwright` package and Chromium. Game execution itself remains a standalone offline browser page at `index.html` with the included relative files. The Pass 10 tester inlines all JS and CSS **only during testing** to work around sandbox `ERR_BLOCKED_BY_ADMINISTRATOR` restrictions. The distributed game source remains multi-file, offline, with its original separate JS/CSS modules and assets.

## Known scope and next work

- In full-sheet character creation, identity/origin, deity class/path, alignment, facets, and skills govern the real starting character. Some authored sheet-only narrative fields/optional table rows are kept in `sheetExtras` rather than converted into independent gameplay rules; additional systems can integrate these incrementally.
- The original authored design has its own scrollable iframe because that is how Pass 9 preserved its self-contained CSS and script and floating search/navigation widget without overriding the game. The iframe now fills the **primary character-creation page** rather than appearing as a mini preview beneath a simplified form.
- Strict creation validation enforces 20 facet points with creation cap 4, exactly four Rank-1 and one Rank-2 starting skills, valid province-settlement, valid species and 70-path/source class mapping.
- Elarvess's large source population file still needs an actual target-machine browser-load QA pass. It was not altered.
