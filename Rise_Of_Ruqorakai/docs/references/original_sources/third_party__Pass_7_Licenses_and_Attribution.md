# Pass 7 GitHub reuse and source provenance

The runnable package preserves the following existing **vendored and offline** third-party libraries from Pass 6. All of them have license texts in this folder. None of their downloaded code requires network access at playtime.

| Bundled code | Original repository | License | In-game use |
|---|---|---|---|
| `script/js/app/vendor__howler.core.min.js` | https://github.com/goldfire/howler.js | MIT | Local, opt-in audio playback; Pass 7 adds quieter context-aware looping ambience from sound files already provided in the base package. |
| `script/js/game/vendor__canvas-confetti.js` | https://github.com/catdad/canvas-confetti | ISC | Reduced-motion-respecting modest celebration on operation resolution or diagnostic insight. |
| `script/js/game/vendor__maze_random.js` | https://github.com/codebox/maze.js | MIT | Reproducible, presentation-only shuffle of puzzle answer positions; the answer is stable and not rerolled by reload. |

**Additional reference reviewed, not bundled:** https://github.com/skyflyt/riddlebox — MIT license, copyright © 2026 Skylar Pearce. Its accessible browser logic-puzzle approach was considered in designing untimed, optional inference prompts. No file or implementation from that project was copied into this package. The four new diagnostics, story situations and text are separately authored game fiction fitted to the existing Dominion rules.

The game uses the **author-provided** images and audio from its attached Pass 6 archive. Their precise third-party origins and reuse rights, if any, are not established here; they are not represented as newly retrieved GitHub assets with verified licenses. Before redistributing or monetizing the game, independently audit those inherited media rights. No copyrighted commercial RPG narrative, spells, music or mechanical formula was copied into Pass 7.

Pass 7 sources are separate from established canon. The original world compendium and controlled source hierarchy remain unchanged; newly proposed stories are recorded under `NEW_GAME_FICTION_NOT_CANON` in data and testing metadata, not promoted to attested local history.
