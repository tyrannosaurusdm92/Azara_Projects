# Pass 12 — playable fictional-mixture handbook

Authority: `08_Items_and_Inventory/Alchemy_and_Potions.md`, `Supplemental_Consumables_and_Gear.md`, `Health_and_Survival.md`, `Inventory_and_Trade.md` and their original `ingredients.json` and `potions.json` records.

- **26 catalogue recipes** are displayed, using the **ten named invented reagents** without claiming real medicine or real chemical instructions.
- **20 mixtures** have an explicitly implemented effect type and a contextual `target` gate. The remaining **six reference recipes** remain visible, with preparation disabled rather than offering inert equipment. A prepared mixture can still require a particular field, condition or quest scene before its *Use* button becomes available.
- **Preparation:** safe market/sanctuary, not during combat, quest, encounter or class trial; one crafting fuel, two named ingredients, one documented activity scene, one effort/current check using Reason + **Mixtures**. First known attempt Pressure 8; practiced recipes Pressure 6; two hazardous recipes use Pressure 10 **and remain reference-only until their object-target effects are implemented**. Each recipe/location/day attempt has a unique ID. On failure, fuel is lost, ingredients retained and one Exposure is added (capped to the foundation's 0–6 rule). Success consumes ingredients and yields one dose; margin at least 6 can create one extra dose only if a second set of both reagents is present.
- **Craft knowledge and advancement** persist in `craftKnowledge`, `craftAttempts`, `activityScenes`, `inventory`, `skillMarks` and the original event journal. Two identical attempts at one settlement on the same day cannot produce repeat rewards or a second deck draw.
- **Use:** restorative recipes restore only their stated pool; kind-level one-use-per-scene prevents stacking. Treatment recipes require a real corresponding condition and remove at most one severity. Linehold Paste repairs at most two points to a damaged piece and cannot exceed its recorded durability max. Duskless Lenswash and Charter Dye reveal **existing** scene facts, not invented identities. Deepwater Buffer grants the documented single-crossing preparation. Ashguard and Floodskin apply situational one-use protections against authored rail-heat or wet-crossing hazards, with the actual field check consuming an applicable ward.
- **No unbounded effects:** no resurrection, no unconsented mental control, no curing disease without an authored route, no damage to unverified objects, no free magical school rank, and no automatic Covenant evidence from normal shopping or brewing.

## Reference-only recipes awaiting authored targets

- Nightway Ink — no moonlit path test authored yet.
- Ironbind Solvent — no verified rusted joint or equipment penalty is tracked in the current scene engine.
- Briar Smoke — obscured near-band conditions are not yet integrated into combat.
- Glasswake Vial — no authored unattended brittle-seal scene currently exists; object damage not enabled.
- Siltchill Flask — a two-beat wet-ground slowed condition is not yet integrated into encounter timing.
- Warded Ferry Oil — the engine lacks a qualifying spirit-hazard application at a known, pre-destruction site.

**Important limitations:** A remedy can be catalogued and mechanically implemented but cannot be activated without an existing supported target. The world currently lacks complete condition *application* and recovery cycles. This pass does not falsely generate poison, frozen wounds or sprains merely to make those controls clickable. Purchase prices are explicitly proposed gameplay values, not canonical economy facts.
