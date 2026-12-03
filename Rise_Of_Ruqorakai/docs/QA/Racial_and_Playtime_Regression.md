# QA checklist — ancestry and projected duration

**Automated checks in this documentation build:** 22 distinct people/heritage records (16 species + 6 documented mixes), all 40 documented subtype labels, canonical names/parentage and appearance, eight matching attributes, valid existing skill IDs, exactly two fixed facet ranks and two fixed skill ranks each, unstacked subtype school choices, 11-school vocabulary, projection structure, correct total 20 starting facets, and intact original source files. See machine-readable audit.

**Game integration tests (not yet executed):**

- [ ] All 16 base people selectable; six mixed entries hidden until one correct parent is chosen; valid second parent required.
- [ ] Selecting incompatible second parent removes mixed choice; race changes clear stale heritage and appearance.
- [ ] Each people starts with exactly 2 assigned stat points and 2 existing universal skills at rank 1.
- [ ] Player allocates 10 discretionary facet points; total facets=20 and no facet above 4.
- [ ] Two discretionary rank-1 skills and one distinct rank-2 skill yield exactly five universal skills.
- [ ] Bloodlines/forms alter only the proposed primary school *training preference*, never stack stat bonuses.
- [ ] All eleven magic schools begin rank 0 and remain learnable; primary training gives +1 in practice only.
- [ ] No appearance option invents an unapproved subtype, compulsory soul-animal, or early Volsarii wings.
- [ ] A Kalusogal selection records Tamhiogal + qualifying Kaluseban lineage; flag uncertain Tideborn/Oceanic equivalence.
- [ ] Character sheet autofills selected options, racial stats, racial skills, generated appearance and legitimate backgrounds.
- [ ] No other campaign, no alternate era, no unearned noble/royal/professor/doctor titles.
- [ ] No fabricated game runtime hours; 15–40, 50–120, 200–275 and 275–400+ are labelled projections.
- [ ] Route-exclusive content not treated as simultaneously available in 100%-single-run projection.
- [ ] Player outcomes may alter lives and local history but not the fixed 276 CE destruction of Belavadós.
- [ ] Rushed main, normal main, optional breadth and major replays individually playtested with elapsed time excluding pause.
- [ ] Original 108-file class-integrated archive contents are retained as guides/data/references; doc pass has no auto runtime patch.
