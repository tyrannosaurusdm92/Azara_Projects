# Pass 7 QA report — 21 November 2026

This report covers the new Field Operations slice added to the full user-provided Pass 6 game. It does not certify the hundreds of hours projected for the finished title.

| Area | Result | Verification |
|---|---|---|
| Existing Pass 5 regression | PASS | `node script/js/game/qa__Pass_5_Regression.cjs` |
| Existing Pass 6 regression | PASS | `node script/js/game/qa__Pass_6_Regression.cjs` |
| New faction operation regression | PASS | `node script/js/game/qa__Pass_7_Regression.cjs`: 12 operations, 36 phases, 84 options, geographic and branch gates, one-time choices, diagnostic help/mistakes, saved evidence, origin/check and continuity |
| GitHub code licenses | PASS | Existing MIT / ISC vendor notices present; no unlicensed GitHub code or media added; extra riddlebox repo separately verified MIT but no source copied |
| Data and scripts | PASS | All JSON parsed; `node --check` for all game scripts and tests |
| Source geography/canon | PASS | Every new case references an indexed site/province, source status marks fiction, no new schools or settlement IDs, 276 CE post-destruction travel remains barred |
| Creation quiz / sliders | PASS via regression | Optional quiz, manual eight-axis slider values, 81 canonical alignments and exact 1500 Pivot retained |
| Character sheet | PASS via regression and browser smoke | Creation previews, recorded operation history, witnesses, quest outcome, faction, resources, alignment and other continuity remain visible after gameplay |
| Save migration | PASS | v2.0 pre-Pass-7 state with no `operations` loads; corrupted/invented operation ID is refused; phase history consistency checked |
| Desktop / mobile browser smoke | PASS (in-memory HTML) | Chromium rendered the complete inline assembled JS/CSS on desktop and 390px mobile; operation listing opened; no page errors or horizontal overflow |
| Direct `index.html` file-scheme browser loading | NOT VERIFIED | Browser security in the sandbox denied `file://` navigation (`ERR_BLOCKED_BY_ADMINISTRATOR`). The project retains relative links for local, offline open-in-browser use; verify on user machine. |
| Audio playback on an actual device | NOT VERIFIED | Opt-in contextual Howler playback is wired, but speaker output and native file URLs could not be verified in sandbox. |
| Hundreds of hours of complete narrative and all systems | NOT IMPLEMENTED | Author's durations are explicitly design targets only; many class perks, NPC schedules, advanced crafting, and individual spell effects remain work for future passes. |

Tests preserve the original `index.html` entrypoint and do not require a network service. The separately installed Node runtime is only for automated development QA, not the player build.
