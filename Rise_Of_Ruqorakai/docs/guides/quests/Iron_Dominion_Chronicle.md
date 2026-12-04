# Rise of Ruqorakai — Dominion Chronicle (Pass 6)

**Status:** NEW_FICTION_NOT_CANON. This is the playable main-story vertical slice introduced on 21 November 2026. It does not claim that the invented hearings, characters, annex, or provincial contracts are established Belavadós history.

## Historical anchors

The Iron Council's industrial rise begins in Dakaroth in 65 CE. The Dominion (Ruqorakai in Aza'raan) believes that progress in science, transport and centralized rule can justify great costs. The fixed canonical destruction of all Belavadós by a Dominion weapon occurs in **276 CE**. The weapon's mechanism, exact casualties, list of builders, and the fates of named individuals are not established; do not invent answers. The main playable scenes are fictional events placed in the 213–215 CE pressure era, and the historical epilogue is a non-traversable 276 CE retrospective. The player does not physically travel to Belavadós after destruction.

## Player-facing experience

The new **Dominion Chronicle** tab appears beside Quest Ledger and in mobile navigation. The settlement square also offers a direct lead. Eight chapters follow a planned branch structure: `mandate`, `crossing`, `ward`, `whisper`, `conduit`, `dispatch`, `reckoning`, `legacy`. Each chapter has 3–4 meaningful responses with distinct recorded outcomes and contextual Covenant changes. One technically incorrect conduit procedure can be tried only once, creates one lasting consequence, and leaves a safe corrective path. The response order in that puzzle is shuffled by the MIT licensed `codebox/maze.js` seeded generator; the correct answer never changes. There is no timer, dexterity requirement, or arbitrary reroll.

**Allegiance** can be `join`, `oppose`, or `independent`. Earlier choices influence relationships and testimony, and the seventh chapter lets the player revise their public position. Joining is not forced worship; opposing the Dominion does not automatically confer virtue. The final duty can be `people`, `record`, or `machine`. Both dimensions inform the ending; historical destruction is immutable.

**Hris'maa:** a name heard only in whisper in the instruction-hall sequence; on other occasions there are suggestions of unanswered questions. No origin, appearance, biography, teacher, true allegiance, fate or identity is disclosed. The final scene repeats only the name and its uncertainty. The easter egg is deliberately unresolved.

## Data & state contract

`json/game/dominion_chronicle.json` is the authored narrative catalogue. It is mirrored into `script/js/game/data.js` so the browser build continues to work by opening the single `index.html` directly without `fetch()` or a local web server. `script/js/game/dominion.js` is the rules/UI adapter and only uses `RR_BRIDGE.transact` for changes. Domain state appears at `save.dominion` when the first chapter is committed. Its absent field is supported for earlier v2 saves. The story retains stable IDs, one-time `decisions`, `responses`, mistakes, witnesses, evidence, stance and legacy. Faction standing remains separate from ethical profiles. Only a witnessed, consequential decision can create alignment evidence. Decisions are not repeated across scene visits or reloads.

The final transaction marks `save.gameOver=true`, `save.dominion.ending='belavados-276-destruction'`, and `endingYear=276`. The physical `save.year` remains the last playable year (normally 215). The epilogue is **narrative**, not a fictitious traversable 276 CE settlement. This preserves the existing 2.0 save validator, all previously learned character paths and gameplay logs. All action buttons become read-only after the conclusion, while the sheet, log, ending and save export remain available.

## Scope and next passes

The eight chapters are a functioning branching main-story spine; they are **not** hundreds of unique local narratives, and not all prior 163 settlements yet have bespoke Dominion scenes. Future passes could connect the existing eight side quests, 4 field assignments and trade/transport mechanics more deeply to the main political consequences, add new local quest variants under provenance metadata, and extend all player abilities to documented functional effects. The source material already supplies the eleven schools and role paths; do not manufacture an extra school or rewrite canonical class data.

## Pass 28 — after the credits

The pre-finale save is captured automatically before the final choice. The player can select Start over, Load a previous save (automatic checkpoint, manual branch, or portable JSON), or return to the completed Chronicle. The destruction remains fixed, and loading a pre-276 checkpoint begins an alternate playthrough, not in-world travel after the catastrophe. The original credits video is retained unchanged; recovery controls are in the surrounding game UI.
