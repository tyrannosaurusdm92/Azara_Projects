# Gameplay continuation and landscape HUD — 2026-12-05

## Scope and evidence

This continuation follows the completed Mira Live QA run in `Full_Gameplay_Playthrough_2026-12-04.md`. The public GitHub Pages game was played in Chrome with a second, separate guest character. This run investigated fresh character setup, an optional field fight, inventory and a merchant round trip. The landscape layout changes were checked in source and by static integrity checks; a rotated physical or emulated touch viewport was unavailable, so the mobile and tablet visual result is **not yet confirmed**.

## Live playthrough observations

| System | Action and observed result | Status |
| --- | --- | --- |
| New journey | Cleared the creator sheet for a fresh character, then created Tarek Systems QA, an adult Kaluseban Storm Magistrate · Spellsword in Bronzewake, Virelport. Earlier completed guest saves remained separate. | Confirmed on the public build. The separate creator reset in PR #9 had not yet reached Pages at the start of this run. |
| Starting resources | Facet choices raised the Breath cap to 13, while the first public build entered play at 11/13. The creator had retained an older automatically filled current value. | Reproduced, corrected, and confirmed in the later public build; see creator correction retest below. |
| Field encounter | Opened Countercurrent practice yard, confronted a Ward Practice Simulacrum, made one unarmed strike, saw a Current and Effort result, took magical damage and a slowed condition, then retreated safely to the assignment. Vitality went from 28 to 24. | Confirmed on the public build. Optional 3D dice visualization could not create a WebGL context in this browser environment; the result text worked. |
| Inventory | Starter cord, blanket, food and Road Linen appeared; no weapon was equipped. Carried mass was 7/18. | Confirmed on the public build. |
| Trade | At the Living World Trading Post, bought one day of food for 4 Tzorbania (20 → 16; mass 7 → 8), then sold one for 2 (16 → 18; mass 8 → 7). | Confirmed on the public build. |
| Shell Trading panel | The separate shell form showed “No goods connected” and “No merchant connected” even while the native Trading Post worked. The form’s confirm action only routed to the native tab. | Reproduced; redundant form replaced with a direct entry to the working merchant UI. The shortcut was retested and fixed below. |
| Safe rest and condition | Reloaded Tarek's guest save, referred an unresolved practice yard after two failed checks, and took a safe full rest at the shelter. Vitality and Breath refilled on Day 4, and the bounded two-beat `slowed` effect cleared. | Corrected and confirmed in the deployed game; event log recorded the shelter recovery. |
| Fresh creator resource retest | After the landscape build reached Pages, a new journey opened with a blank name. The first fix raised the displayed maxima but left auto-filled current resources at old values. | Initial regression reproduced; the later cap-baseline correction was confirmed below. |
| Creator correction retest | On the later public build, Vigor 1→2 updated current Breath 8→10 and Vitality 23→26. A manually lowered Breath 6 stayed 6 when Finesse raised the cap to 11. Kaluseban ancestry grants brought auto-filled resources to the new maxima, and Nara Resource QA entered play with 31/31 Vitality and 14/14 Breath. | Corrected and confirmed in the public game. |
| Trading shortcut | The revised Trading panel showed the correct live-market explanation, but its “Open Trading Post” button selected Living World's Local Map mode because the target tab rendered after the click request. | Reproduced; shortcut now waits briefly for the native mode button before selecting Trading Post. Deployed retest pending. |

## Corrections in this checkpoint

- `script/js/avatar/character-sheet.js`: recompute auto-filled current resource values when a creator facet changes. A manually lowered current value remains manually set.
- Follow-up in `script/js/avatar/character-sheet.js`: remember each old cap before changing facets, initialize the cap tracker for a blank/imported sheet, and update auto-filled current resources after ancestry grants. Engine-supplied gameplay current values remain authoritative.
- `script/js/app/app.js`: when forging, treat a current value equal to the previously auto-filled cap as full at the newly calculated cap. Correct the field board count from four to five and label an unarmed strike honestly when no weapon is equipped.
- `index.html`: load `style/app/landscape-hud.css`; replace the inert merchant quantity form with a direct Trading Post action and truthful explanation of the native transaction controls.
- `style/app/landscape-hud.css`: compact two-bar landscape phone HUD, scrollable navigation groups, full-height docked panel, viewport and steering space, safe area padding, and a one-row subbar for large landscape tablets. The hide-subbar setting remains effective.
- `script/js/app/hud-shell.js`: skip dragging and resizing while a responsive dock is active so a touch gesture cannot overwrite saved desktop geometry.
- `script/js/game/gear_conditions.js` and `script/js/app/app.js`: allow a safe full rest to wait out a bounded `slowed` effect. Bleeding and poison still require their own care routes. Added coverage to `qa__Pass_19_Gear_Conditions_Regression.cjs`.
- `script/js/app/campaign-hud.js`: make the Trading shortcut select the live Trading Post mode; `index.html` gives truthful panel feedback before opening it.
- Follow-up in `script/js/app/campaign-hud.js`: defer the Trading Post selection until the newly requested panel content has rendered; the earlier immediate selection ran before that button existed.

## Verification and open work

JavaScript syntax and `git diff --check` passed for the published checkpoints. The playability smoke and release integrity scripts passed locally after those edits. The automated checks do not render a landscape viewport. The execution environment's Chromium wrapper has no browser binary and its download endpoint returned 403, while the cloud browser cannot access the local server or set a device viewport with its available controls. Fresh-character resource initialization and safe-rest condition recovery are confirmed in the deployed game; the landscape visual result and corrected direct merchant shortcut still require their own deployed retests.

The previous full run reached the intended ending and survived a reload, but this second character has not yet completed a second story path. Other settlements, NPCs, branches, transit modes and cloud account sync remain outside this continuation's live coverage. Keep those distinctions when assessing overall completion.
