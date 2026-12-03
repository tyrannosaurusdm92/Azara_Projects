# Solo scene engine with no human referee

## Scene contract

An authored scene includes `id, eraWindow, locationId, preconditions, sensoryDescription, stakes, pressure, offers, clues, fallback, consequences, exitOptions, sourceStatus`. The reducer obtains character/location/calendar state and past flags, determines available offers, and prints the known stakes, costs and likely failure classes. An offer references a stable `choiceId` and method alternatives. If the player lacks a required clue, the scene states what is missing rather than hiding an essential outcome behind a blind roll. Procedural scenes use compatible templates but cannot introduce fixed historical events or unique named canon figures on their own. There is no LLM requirement: authored text fragments, rule predicates and seeded uncertain results supply all narration and resolution offline. Optional generation may produce a draft line, but a validator restricts it to recorded facts and authored outcome classes before display; the structured state remains authoritative.

## Resolution algorithm

1. Freeze a state revision and present 2–6 meaningful offers plus a safe defer/exit when possible.
2. Player selects an approach. Engine checks known facts, physical route, consent, item ownership and time; it calculates effort and pressure openly.
3. An automatic outcome happens without a random draw; an uncertain one consumes the next current token only **after** commitment. This avoids fishing for a favorable result by opening menus.
4. Resolve a bounded success/partial/failure/decisive result. Any failure exposes a clue, cost or new path instead of erasing a mandatory quest clue.
5. Stage a transaction with resource cost, time, world flags, NPC witness and memory, quest transition, inventory and qualified alignment event. Commit together under one revision or roll back all.
6. Render a plain-language “because of” summary and the next independent leads. Preserve unresolved threads for later scenes. NPCs can disagree because their knowledge differs, not because the engine forgot previous choices.

## Uncertainty and oracle questions

When an authored scene genuinely leaves a yes/no question open (for instance whether a missing witness is in town), define a question ID and three plausible classes: yes, yes-with-complication, no-but-new-lead. Draw from the current deck: current +1/+2 → yes, 0 → yes-with-complication, -1/-2 → no-but-new-lead. This is used only if all three outcomes are consistent with established canon and active quest flags. Save the result by question ID. A player may inspect the possible outcomes before asking. A player cannot use this oracle to decide whether 276 CE occurred, invent the true identity of a protected witness or replay a fixed historical event.

**Continuity example:** a player exposes the dam charter in a public hearing; Nera and Olen witness it and remember different parts. A later merchant NPC has only heard a rumor, so they respond with an uncertainty tag. A physical repair changes the travel route; the ordinary ferry continues elsewhere. Changing a hidden alignment axis does not broadcast that act to the world.

**Class trials and role techniques** are deterministic authored scene variants: class catalog shows eligible era, mentor, domain stakes, sampled role alternatives, costs, and retire/reactivate preview. A missing qualification explains an alternative and does not silently insert a newly born deity. Choice reductions can update class path/trial status, character level/perks, independent schools, Focus, alignment evidence and NPC memory atomically; they do not convert choosing a class into morality evidence.
