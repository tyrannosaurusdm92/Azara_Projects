# Game bridge (v1)

The API is `window.RuqorakaiChronicle`. It deliberately does not execute game mechanics. Connect after loading the page scripts. `dayIndex(year, month, day)` converts the Aza’ra calendar into a 0-based absolute day coordinate. The API accepts only the documented Classical living-world interval. A game using a relative `state.day` must convert from its own calendar origin; do not pass a relative day as an absolute day.

```js
const journal = window.RuqorakaiChronicle;
const day = journal.dayIndex(213, 1, 1);
journal.connect({
  saveId: "game-save-unique-id",
  characterName: "Character name",
  locationId: "aelvanyr-drakesylva",
  day, hour: 8,
  knownIds: ["aelvanyr-drakesylva"]
});
```

`sync(ctx)` updates identity, clock and known subjects for the same save. If knownIds is supplied it replaces the previous known list (plus the current recognized location). Omit it to retain known subjects. Game events should use unique IDs stable within the save, not random IDs regenerated on reload. Duplicate IDs are ignored.

```js
journal.ingest({
  saveId: "game-save-unique-id", eventId: "quest-accepted-0001",
  day, type: "quest",
  quest: {
    id: "engine-quest-id", title: "Find the crossing", status: "Active",
    description: "Locate a viable route.", locationId: "aelvanyr-drakesylva",
    due: day + 6, objectives: [{text: "Find a ferryman", done: false}],
    knownIds: ["aelvanyr-drakesylva"], outcome: ""
  }
});
```

Quest status values: `Accepted`, `Active`, `Completed`, `Abandoned`, `Failed`, `Deferred`. Map game-specific states explicitly (e.g. unseen should not be sent; offered may be an event rather than acceptance; complicated remains Active with a summary). Updating the same quest ID replaces its authoritative snapshot and preserves record identity and pinning; personal notes are separate. Other supported event types: `discovery`, `journal`, `clue`, `memory`, `event`. Supply title, summary and knownIds for these. Never send unrevealed canonical information. Unknown types and mismatched save IDs throw. `getState()` returns a copy, `getSaveId()` returns the current scope, `disconnect()` returns to standalone local context. Listen to `ror:chronicle-change` for the local save revision after successful in-memory mutations; persistence failure is displayed in the UI. Integrate this as a companion save store; do not overwrite the main game's character or quest fields using journal data. This is not a replacement for the engine’s transactional save, event ledger, final checkpoint or authoritative quest reducer.
