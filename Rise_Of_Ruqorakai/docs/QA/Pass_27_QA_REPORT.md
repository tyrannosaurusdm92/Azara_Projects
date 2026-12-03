# Pass 27 QA — Countercurrent wardcraft

Base: actual attached Pass 26 playable game. The source rules were inspected directly from the full game documentation and the original Classical, transport, dice and ending inputs. The transport reference contains 123 spell records, while the retained primary runtime catalogue has 66 records; the Silt Lance fields used here match the expanded source, which has additional metadata. The original 123-record source is not replaced by the 66-record runtime catalogue in the Library overlay.

| Check | Outcome |
|---|---|
| Pass 27 Chromium regression | PASS: real inventory purchase and etching prerequisites; one rare reagent consumed, one shared Current; failure loses two durability and saves a repair clue; save validation; Moonspire equipped. |
| Live combat | PASS: optional Countercurrent practice yard, two separate Current draws, enemy finite paid casts, player counter Aether, normal contact reduction, decisive dispersion, armor first-impact expenditure, save/restore and no new charge on retreat/re-entry. Holy (neutral) tested in the main end-to-end battle; matrix source used for other schools. |
| Opposed checks | PASS: Exposure >=3 increases the opposed total by one in new records; legacy record format is retained. |
| Provincial practice | PASS: decoded Aelvanyr at 390px, real indexed settlement, one committed craft attempt, three finite hostile exchanges, shared distribution, no uncaught page errors or horizontal overflow. All other 27 updated and statically checked, not individually browser-played. |
| Previous targeted suites | PASS: Pass 20, 21, 22, 23, 24, 25 and 26 Chromium regression programs (including ammunition, equipped dice, original ending dialog, etching, dossier import, crossings and psionics). |
| Original content | PASS: 28 original province files are exact prefixes of the new files. All 32 existing game dice files byte-identical to Pass 26. Original supplied credits file byte-identical and in the requested loose path. Original 30 runtime creature records and four encounter templates preserved; one clearly proposed fixture/template added to each runtime list. |
| Syntax | PASS: 65 game JavaScript scripts passed Node syntax check; all 119 project JSON files parsed; new inline module identical in each province. |
| Direct file:// launch | Not independently verified; browser harness inlines the existing offline entrypoint's scripts and styles. Actual end-credit media playback and all branches of all spells not fully tested. |

No broad game-completion claim. Counterspell is live in the proposed Silt Lance encounter; general reactive casting AI, reflection, advanced control counters, remaining spell effects and creature forms are pending. The original weapon prototype etching path remains for compatibility, distinct from the new source-gated armor recipe. All effects are optional; no changes to the fixed 276 CE conclusion. Launch the extracted complete game with `index.html`; the separate Library ZIP is a cumulative source overlay, not a standalone game. The report and test script are included in the build.
