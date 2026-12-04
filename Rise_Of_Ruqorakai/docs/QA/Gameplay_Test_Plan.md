# Gameplay checks

Create a character; follow a quest; fight or bypass the Watcher; collect a one-time cache; travel to an indexed destination; buy materials; craft and use one mixture; export, import, and continue.

Creation regression: skip the optional quiz and confirm eight 1500 scores plus a filled sheet; begin a second character, cancel a partial quiz and confirm no score applied, then answer all 24 and confirm all answers and scores save. Change identity, facet and skill choices during creation and watch the draft preview. After travel, equipment, spell practice, a quest, and a witnessed Covenant change, return to the sheet and verify that its values and original origin agree with the save. Run `node script/js/game/qa__Pass_5_Regression.cjs` from the extracted game directory for a deterministic stand-in check.
