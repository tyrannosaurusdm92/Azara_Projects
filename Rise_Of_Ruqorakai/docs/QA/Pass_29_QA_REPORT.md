# Pass 29 QA — 23 November 2026 revised school disciplines

**Base:** supplied Pass 28 playable archive; exact revised author school text and canonical instructions. Runtime game remains offline, native Current engine, no PvP or skill books. The full text is copied byte-for-byte to `docs/references/School-Based Magic Disciplines - Revised(1).txt`. The revised integration guide distinguishes source rules, proposed exercise adaptations, tested executable scope and remaining work.

| Verification | Result |
|---|---|
| Pass 29 browser regression | PASS: real ten-path fixture, two slots, named Arcane Force Nodes demonstration, contextual +2 pressure, pivot and contested bands, ethical exemptions, no alignment changes, one committed Current and equipped Moonspire preserved. |
| Archetype replacement | PASS: observe, sample, decide, third-archetype acceptance without replacement rejected, cancel unchanged, confirmed outgoing five paths refund 20 points (five × rank 5/10/15 costs 1+1+2), preserve ranks and other character data; returning restores previous rank without new rank XP or duplicate refund. |
| Save migration and validation | PASS: legacy over-limit fallback retains two classes, stores dormant ranks, refunds once, invalid third class/active outside-pair path rejected; migration idempotent. Explicit migration notice. |
| Retirement and focused path | PASS: individual path retirement retains selected slot; separate confirmed Unbinding frees slot. |
| Province | PASS: decoded Aelvanyr at 390 px, school/profile selection, +2 contextual pressure, finite Aether, blocked duplicate, no horizontal overflow or page errors. All 28 dossiers preserve full prior byte prefix. |
| Previous targeted regressions | PASS: Passes 20–28 on initial Pass 29 integration. Final Pass 29 tests rerun after the additional pre-fall gating and resource-paid sample changes. |
| Asset preservation | PASS: 28/28 province HTML files, 32/32 integrated dice assets byte-exact to Pass 28; original end credits byte-exact to supplied HTML. |
| Syntax and data | PASS: 70 JS files under script/js and 120 JSON files across game tree parse. |
| Direct file launch | Not verified; offline browser harness loads local source and scripts inline. |

The new author source caps selected archetypes at two and keeps all schools independent. Named-object practice implements contextual Covenant friction (only largest modifier, cap +2) rather than blanket damage or school penalties. No new maintenance checks are inserted into existing instant spells. The exact source and the full conditional matrix include future scenarios. Reconsider Training facet/asset redistribution, separate specialist currency, broader sustained spell checks, full signature implementation and all future catalogue content remain incomplete. Historical manual sheet edits mean facet-budget provenance is not reliable for every old save; no automatic attribute reset was attempted. Legacy saves that already contain three or more active archetypes use a deterministic non-destructive fallback with explicit in-game notice, not an interactive initial chooser. Existing branches remain unchanged until restored and are migrated only upon activation. See the integration guide for details.
