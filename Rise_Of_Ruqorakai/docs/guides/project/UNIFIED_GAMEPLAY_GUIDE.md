# The Living Chronicle — playing the unified systems

## Create your adventurer

Start with the New Journey button. Select one of the indexed species and an optional mixed heritage; select **province first** to populate only its legitimate settlements. Choose a deity-linked starting class and one of its five paths, spend all facet points, and select one Rank-2 and four separate Rank-1 skills. You can take the optional 24-scenario Eight-Axis Covenant assessment. The character sheet is populated automatically.

## Explore / quests / field practice

The Explore tab retains the earlier branching ASCII expedition, reauthored for safe, fail-forward checks rather than mandatory battles. The Quest Ledger offers eight proposed investigation frameworks and meaningful choices. Use the World Atlas for travel among the 163 indexed settlements. The skills, armor, spells and classes codex follows the class-integrated documentation, not old game mechanics.

## Local walk (Project 2's strongest idea)

Open **Living World → Local Map**. The displayed 17×11 grid is a **schematic local neighborhood**; it intentionally does not invent canonical geography. Walk with arrows, WASD, the on-screen D-pad, or by clicking an adjacent traversable square. Landmark list buttons compute a route. Terrain obstacles cannot be passed through. Movement spends one Breath for every six accumulated map steps; returning to a site continues that site's most recent coordinates until a different settlement is visited.

Points of interest: the settlement square, trading post, civic assembly, forest path, survey ruins, freshwater spring, witness shelter and notice board. Reach a point and choose **Interact here**. Forest and ruins lead directly back to the shared Explore rules; the notice board opens the Quest Ledger. A freshwater spring allows one Fieldcraft foraging attempt per in-world day per settlement. A failed check costs one Breath and still records its result, not a reloadable treasure roll.

## Trading post (Project 3's strongest idea)

The catalog presents item prices, mass and descriptions. Purchases consume copper and add actual item instances to the shared backpack. One trade item can be sold for half its listed price if it is unequipped and neither a quest document nor an unpriced record. You cannot buy gear beyond the game's maximum allowed transport mass. You can use the listed Stillwater Draught, Breathstep Tonic and Aether Temper to restore documented resources. Breathstep/Aether Temper can be used once per local scene. Healing does not erase wounds. All sales and uses appear in the Chronicle.

## Civic assembly (Project 1's strongest idea)

Three voluntary options are available at each of the 163 settlements: help repair a foot crossing (12 cp, Reason + Engineering, Pressure 6), support a pantry (8 cp, Awareness + Fieldcraft, Pressure 5), or open a witness archive (10 cp, Reason + Inquiry, Pressure 6). The cost is shown before commitment; uncertain outcomes draw from the persistent current deck. A successful pantry provides two rations; records give an explicitly local clue. These are one-time authored *game scenes*, not repeating infinite-income tasks, and failures still produce a recorded civic need.

The separate **Province Board** shows the real names of all 28 provinces and their settlements, along with how many civic contributions you have completed. It is a *7×4 alphabetical index*, not geographic adjacency or a military territory map. Clicking a province only opens its documentary list; use World Atlas to actually travel.

## Conversations (Project 5's strongest idea)

Talk to a local records keeper, traveling supply steward or community path steward. Their stories are not guaranteed truthful. Listen to record testimony, corroborate with Reason + Inquiry, challenge respectfully using Presence + Negotiation, or offer material help for 2 cp. Corroboration distinguishes fact from rumor; failed checks preserve contradictions. Choices modify only local witness trust and memory, not the moral Covenant or divine standing.

## Combat stage (Project 4's strongest idea)

Within the old survey corridor, the Cinderfield Watcher still uses the documented simultaneous exchange system. The hero/enemy stage is a presentation layer; **Strike, Risk Strike, Brace, Shutdown, Spell and Retreat** remain defined by the existing rules. The combatant does not take a separate automatic turn simply because a hero animation finishes.

## Saves and offline play

Save Now stores a local browser snapshot where permitted. Export writes a portable version-2 JSON snapshot with the event ledger, deterministic deck and new Living World state. Import brings that record back. The game contains no network fetch and does not require jQuery, PIXI, React, Vite, Bootstrap or installed frameworks. Use JSON export for backups in private/incognito modes, or when the browser blocks local storage for `file://` pages.


## Pass 18 · Focus-technique fieldplay
See `docs/guides/psionics/Pass_18_Fieldplay_Integration.md` and `docs/QA/Pass_18_QA_REPORT.md`. The 79-record source catalogue is preserved; four novice source-targeted actions are executable, not 79. All 28 original provincial HTML files remain the on-demand map source.


## Pass 29 binding rules update

Read `guides/magic/Pass_29_Revised_Disciplines_and_Archetypes.md` and the exact author revision in `references/School-Based Magic Disciplines - Revised(1).txt`. Two simultaneously selected deity archetypes, up to ten roles; no school lock. Contextual Covenant learning difficulty is bounded +0/+1/+2 only, and remains separate from faith, XP and reputation. Prior unlimited simultaneous-class wording is superseded.
