# Source provenance

- https://github.com/tyrannosaurusdm92/TableGate
  - `js/sessions/dice-roller/dice.js`: original 3D geometry/physics renderer, adapted for matte visuals and CSS-defined collection patterns
  - `js/sessions/dice-roller/vendor/{three-min.js,cannon-min.js,teal.js}`: shared dependencies
  - `assets/audio/sessions/dice-roller/nc93322.mp3`: **only** sound retained (renamed inside this package to `audio/dice-roll.mp3`)
  - `docs/github/licenses/source-code-session-dice-prior-reference-docs-licenses.md`: original provenance
- https://github.com/tyrannosaurusdm92/KillerInTheKeep
  - `json/runtime/dice-assignments.json`: source values for nine original color families, now displayed only under fantasy collection names
  - `docs/licenses/DICE_RENDERER_AND_SRD_LICENSES.md`: renderer licensing record

The redundant 3D dice renderer and all character/monster-specific dice sounds were omitted. The ten new fantasy collections are original canvas-texture adaptations informed by `docs/DESIGN_REFERENCES.md`, with one CSS file per collection. No gameplay or rule-resolving code is included beyond the source physics and die-shape geometry necessary for interaction.
