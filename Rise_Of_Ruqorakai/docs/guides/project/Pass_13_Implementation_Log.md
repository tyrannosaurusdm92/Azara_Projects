# Pass 13 implementation log

This is an actual, incremental update to the playable application, not a new game concept. It integrates the source docs' 22 ancestry starting profiles and 40 documented forms, and adds measured local playtime; refer to `../../QA/Pass_13_QA_REPORT.md` for full test status.

## Added
- `json/avatar/racial_starting_profiles.json` and `json/app/projected_playtime_targets.json`, copied without edits from the new integrated docs archive.
- `script/js/avatar/ancestry_source.js`: offline mirror of source data.
- `script/js/avatar/ancestry_rules.js`: race/mixed parent validation, normalized creation grants, selected form and school affinity, save compatibility.
- `script/js/game/playtime.js`: client-only engaged/idle accounting and event counters, plus Chronicle reporting.
- `script/js/game/qa__Pass_13_Regression.cjs`, `Pass_13_Browser_Regression.py`, `Pass_13_QA_REPORT.md`.

## Updated
- Original sheet game bridge, character creation confirmation, magic practice, save validation, and the main HTML script order.
- Full supplied ancestry and playtime documentation in the original `docs/` hierarchy.

**Authority distinction:** Approved visual anatomy stays canon. Granting a facet point, initial skills, and a single +1 school-practice effort bonus is a new Rise-specific proposal recorded in the user's new source docs, not an inherent moral aptitude or a historical world fact.

**Historical testing distinction:** Pass 10/11 browser tests have hardcoded assumptions about free skill selection and are superseded by Pass 13's browser test. Core older node regressions pass.
