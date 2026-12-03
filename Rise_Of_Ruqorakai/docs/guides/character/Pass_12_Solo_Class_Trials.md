# Pass 12 — documented solo class trials

This implementation uses `03_Character_Creation/Class_Trials_and_Retirement.md`, `Deity_Class_Profiles.md`, `class_trials.json`, `class_paths.json`, `class_abilities.json`, `class_rules.json`, and `class_integration_contract.json` from the 20 November integrated documentation. The player-facing scenes use the **14 authored trial names and domain dilemmas**, not generic replacement class titles. The named five paths for each class come from the 70-record class-path catalogue.

## Working controls

1. **Observe:** at a safe market or sanctuary, ask about material costs, affected people's consent, or the limits of the evidence. Two distinct observations are required to proceed. No reading, payment, devotion, or party is required.
2. **Sample:** preview two or more of the five canonical roles. Samples are descriptive and grant no permanent rank, spell, Focus, school training, perk, deity standing, or automatic Eight-Axis evidence.
3. **Decide:** choose a practical role demonstration or an ordinary investigative method. The recorded effort/current comparison uses the original deck, facets, and one available resource. Failure leaves a witnessed limitation and unlocks one noncompetitive remedial scene. Acceptance offers **one chosen path at rank 1** after a sufficient or remedied demonstration. Declining makes no change to the player's prior progress.

The decision records a **source-labeled, local practitioner observation** in `npcMemory`, not a continent-wide rumor. The practitioner is anonymous proposed gameplay content, **not an attested named historical NPC**. Trials remain replay-safe by preserving `scene.result`, `trialPending`, `trialHistory` and the existing event journal. Deferral saves the unfinished stage; resume at the same settlement. Completed/declaratively declined trials cannot be farmed at the same settlement.

Accepting an additional path does not erase old paths. The selected active class and path update so the character sheet shows the newly practiced discipline. Previously learned schools remain independent; faith and the Aza'ra Eight-Axis Covenant are not modified by the trial. The game does not require a human GM or reflex input.

### Canon limitation

The supplied class trials specify a qualifying instructor at an historically plausible settlement, but do not provide a verified **per-settlement, per-year mentor placement list for all 70 roles**. This implementation uses provisional local instruction at otherwise valid settlements without asserting canonical historic mentor placements. A later pass should link verifiable mentor availability from the living-world indexes and add domain-specific dilemma scenes rather than declaring mentors historically present everywhere.
