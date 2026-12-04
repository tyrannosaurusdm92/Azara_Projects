# Reused effects and license notices

This offline build bundles these upstream GitHub resources. They load from local `script/js/vendor/` paths; play does not contact GitHub or a CDN.

| Resource | Pinned source | License | Game use |
| --- | --- | --- | --- |
| canvas-confetti 1.9.4 | `catdad/canvas-confetti`, `src/confetti.js`, SHA `3eec864ebf6d07511b062d77cc3047c2108c6ee2` | ISC | Celebration particles after a Watcher victory, resolved quest, or successful field assignment, plus a small reduced-motion-aware Focus Turn cue. The unmodified upstream source is enclosed in a small global browser wrapper. |
| Howler.js core 2.2.4 | `goldfire/howler.js`, `dist/howler.core.min.js`, SHA `3901ac4fa38d37aedbf65b836dab7cdeb0bd6f31` | MIT | Local sound playback, caching and stop controls, including optional creature confrontation and named technique cues. |

Full required notices: `third_party/LICENSE.canvas-confetti.txt` and `third_party/LICENSE.howler.txt`. The corresponding upstream notice SHAs are `d703e2ecc9af0d5919992e4326d7f85ca8e7c95f` and `29686f511f6fbe01c49365d7cea7469180fe89b3`.

`events.js` calls the upstream particle engine with its `disableForReducedMotion` option. `app.js` uses Howler's playback API. These integrations add no online dependency or game state mutation. The existing audio recordings and world images were retained from the supplied earlier project; this pass makes no claim that those files came from either repository. The local Canvas world map and interface styles remain game UI, not third-party effect code.

## Pass 6: licensed procedure-puzzle shuffle

The game now bundles `script/js/game/vendor__maze_random.js`, a classic-script adaptation of the **seeded `buildRandom` and `shuffle` methods** from [codebox/maze.js `random.js`](https://github.com/codebox/maze.js/blob/main/random.js) (Rob Dawson, MIT 2022). Its [upstream MIT LICENSE](https://github.com/codebox/maze.js/blob/main/LICENSE) is reproduced in `third_party/LICENSE.maze-random.txt`. The story uses it only to vary the *presentation order* of the rail-conduit procedure puzzle using a stable save seed. The correct procedure and saved results never depend on this shuffle, and it does not replace the proprietary Rise current-deck rules. No other code, art, music, riddles or audio from that repository are bundled.

Other retained resources: canvas-confetti (ISC) and Howler core (MIT) with prior notices above. The inherited MP3 clips and settlement illustrations originate in the supplied Pass 5 project; this build does **not** invent a GitHub license for those assets.
