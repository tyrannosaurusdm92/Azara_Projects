# Pass 8 resource register and retained dependencies

No new external code, image, audio, font, game data, or narrative content was copied in Pass 8. The existing local dependencies remain unchanged and were previously checked against their upstream licenses:

| Asset / code | Source | License | Provenance |
|---|---|---|---|
| `script/js/app/vendor__howler.core.min.js` | [goldfire/howler.js](https://github.com/goldfire/howler.js), upstream version 2.2.4, SHA `3901ac4fa38d37aedbf65b836dab7cdeb0bd6f31` | MIT | Full notice in `LICENSE.howler.txt`; local opt-in audio |
| `script/js/game/vendor__canvas-confetti.js` | [catdad/canvas-confetti](https://github.com/catdad/canvas-confetti), upstream version 1.9.4, SHA `3eec864ebf6d07511b062d77cc3047c2108c6ee2` | ISC | Full notice in `LICENSE.canvas-confetti.txt`; subtle reduced-motion-aware effects |
| `script/js/game/vendor__maze_random.js` | [codebox/maze.js `random.js`](https://github.com/codebox/maze.js/blob/main/random.js), adapted seeded shuffle, commit source documented in `Third_Party_Effects.md` | MIT | Full notice in `LICENSE.maze-random.txt`; existing puzzle presentation shuffle |

All three run fully offline. The Pass 8 new modules have no third-party dependency. Authored quest fiction and class/world rules continue to use the source hierarchy. **Inherited audio and map illustrations** remain from the supplied user game package, and their third-party redistribution rights have *not* been independently established here.
