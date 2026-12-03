# Long-form narrative production plan and branch ledger

This file is a build specification, **not a claim that the planned content is already authored or playable**. The projection targets are 15–40 hours main, 50–120 hours with significant optional factions, 200–275 hours single-run completionist, and 275–400+ hours for multiple outcomes.

## Macro arc

- Establish a person in a specific approved Belavadós origin with lawful social and occupational status; no elite title as a free background.
- Portray an Iron Dominion at full scientific/industrial ambition. The central creed is that knowledge is worth any cost and the ends can justify the means. Avoid treating its views as a universal moral truth.
- Reveal firsthand benefits, dangers, industrial pressures, labor coercion and scientific ethics; offer meaningful loyalist, dissident, mediator and nonpolitical routes.
- Allow regional choices to change transport, clinic access, alliances, survival and witnesses rather than simply raise faction points.
- Gradually signal instability and the 276 CE catastrophe without allowing a player to erase established history; agency lies in who escapes, what survives, whom to trust and what the player believes.
- Foreshadow Hris'maa through his name and ambiguous whispers only; do not reveal identity, family, later role, history-breaking dialogue or novel-series spoilers.

## Each quest entry must specify

`quest_id`, `current_year`, `origin_province`, `settlement_id`, `act_id`, `canonical_event_dependencies`, `prerequisite_flags`, `faction_view`, `legal_status_gate`, `choice_ids`, `nonviolent_route`, `fail_forward_route`, `branch_exclusion_group`, `npc_memory_events`, `resource_consequences`, `time_delta`, `critical_path`, `estimated_first_run_minutes`, `playtested_median_minutes`, `replay_new_content_minutes`, `reveal_limits`, `QA_status`. These are schema recommendations and should not be confused with authored existing records.

A player's in-world date cannot be freely chosen outside the campaign's author-approved era; eventual later years must be earned by the story calendar. A privileged role or forbidden title may become available after verified story events, never as a written starting identity. The app should only expose approved races and documented heritage combinations.

**Capacity validation:** require substantial branch-exclusive authored decisions in replay totals; keep single-run completionist accounting to simultaneously reachable content; verify disability-accessible alternatives and distinct positive/negative consequences for every major arc. No generic PvP, no second campaign and no in-world books.
