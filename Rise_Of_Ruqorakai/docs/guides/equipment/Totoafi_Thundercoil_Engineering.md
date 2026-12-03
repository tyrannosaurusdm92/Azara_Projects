# Totoafi, Dothwebia and Thundercoil weapon systems — playable engineering specification
**Source status:** The canon source is the attached `references/research/Thundercoil_Comprehensive_Math_Source_2026-11-21.txt`. The formulas and nine weapon identities are sourced from that revised compendium and integrated with the existing deterministic combat rules. The new code-ready JSON is a proposal until implemented and tested. This is fictional science, not practical construction guidance.

## Six canonical facts

1. **Totoafi is a real, naturally occurring, mineable element native to Aza’ra and supplies the actual energy for all Thundercoil weapons and all powered engines.** It is not the blood of gods. “Ichor” is its English interpretation only.
2. **Dothwebia** is the separate reflective, silvery liquid-metal element associated with hot springs and compared visually with mercury; it is **not itself the fuel**.
3. A direct Thundercoil-type sealed cell contains separate Totoafi and Dothwebia chambers. Its governed coupling, while active, produces **liquid lightning**; idle cells keep the contents apart.
4. **Breath = physical exertion; Aether = magic; Focus = trained psionics; Totoafi = actual finite industrial/weapon energy.** Born psionics do not recharge machinery.
5. All nine proposed devices use the game's existing simultaneous shared-current combat, tool/cover caps, durability and armor rules. A shot costs finite CU even on a miss; no gun creates an extra attack from its speed rating.
6. Scene choices matter: warn, jam, cool, repair, inspect, use an unpowered blade/bow, seek cover, retreat and conserve charge all remain viable.

## Charge, power, safety and time equations

Let `mT` be available Totoafi charge mass, `mD` serviceable Dothwebia stock and `rD` the converter-specific coupling service constraint. **Active Totoafi** is `min(mT, mD/rD)`. The raw fictional potential is `Eraw = activeTotoafiMass × uT × purity × coherence`. Useful delivered energy is `Euse = Eraw × ηrelease × ηgovernor × ηoutput`. Instantaneous demand is `Puse = Euse / dischargeSeconds`; **both total energy and rated continuous/peak power constrain operation**. A device cannot supply a pulse larger than `Eremaining`, even if another component could handle the peak power.

Dothwebia depletion can leave unspent Totoafi physically present but unavailable for safe coupling; replacing the silver medium never recreates fuel. All ratings use *hypothetical Aza’ran joule-equivalents*. In game UI, let **1 Charge Unit (CU)** be an abstract calibrated pulse budget; source compendium offers example equivalence **2,000 J-equivalent**, not a universal canon conversion. One attack spends its declared CU once by event ID. Physical arrows/bolts are separate ammunition. The game should warn before a possible unsafe pulse.

**Heat:** `heatDebtNext = max(0, heatDebt + releasedPotential − deliveredWork − coolingRate × seconds)`; for the simple playable model, a charged 1-CU shot generates one abstract heat point, higher-pulse shots two, threshold 6, and each dedicated idle cooldown beat removes one. These values are **proposed balance constants**, not physical Aza’ran metallurgy. Entering overheat initiates forced quench and an auditable maintenance opportunity, not a hidden lethal explosion. A sealed cell swap costs one coherent preparation exchange.

**Contact math:** Effort is the facet + existing trained skill + tool + preparation + risk; target pressure is `4 + stance facet + cover + footing`, in the ordinary cap 13. Margin ≥0 is contact; ≥6 gives a single specified decisive bonus. Damage is the original impact plus at most +2 margin bonus, then protective buffer and relevant physical absorb or magic ward. Hybrid blades choose **physical OR powered mode**, never two full damages. The Fancaster's cone uses one shared current for independently checked eligible occupants behind real cover. The Four-Spur Clingmine is **the sticky grenade replacement**: a small thrown pod with four outward anchoring arms that fictional-drill into a compatible surface, followed by one 4-CU field pulse; it is not a roaming explosive robot or a real hardware recipe.

## Nine Thundercoil weapon dossiers
### Cinderglass Pocket Pistol — `weapon-thundercoil-pocket-pistol`

**Core numbers:** impact 3; speed 3; range distant; mass 2; durability 8. Controlling facet **awareness** at minimum 2; skill **bowcraft**. Cell **6 CU** and a standard charge **1 CU**; a hit or miss spends the charge. Heat on use 1 CU (proposed).

**Physical geometry and modes:** point / one narrow liquid-lightning trace. warning and calibrated shock **Decisive margin ≥6:** One target mark visible for a beat OR offbalance 1, choose. **Role:** Single-handed low-pulse precision; no extra attack

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **no**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Quayline Service Handgun — `weapon-thundercoil-service-handgun`

**Core numbers:** impact 4; speed 2; range distant; mass 3; durability 12. Controlling facet **awareness** at minimum 2; skill **bowcraft**. Cell **10 CU** and a standard charge **1 CU**; a hit or miss spends the charge. Heat on use 1 CU (proposed).

**Physical geometry and modes:** point / focused arc. precision channel 2 CU bypasses 1 soft cover only **Decisive margin ≥6:** Settled hand offbalance 1 OR trace, choose. **Role:** Reliable medium-load sidearm

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **no**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Stormline Needle Rifle — `weapon-thundercoil-needle-rifle`

**Core numbers:** impact 6; speed 1; range distant; mass 5; durability 16. Controlling facet **awareness** at minimum 3; skill **bowcraft**. Cell **8 CU** and a standard charge **2 CU**; a hit or miss spends the charge. Heat on use 2 CU (proposed).

**Physical geometry and modes:** line / one sighted target. focused fitting interrupt 3 CU **Decisive margin ≥6:** One exposed machine fitting sundered 1 OR authored cover break. **Role:** Two-hand precision, preparation required for aim

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **no**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Breakwater Fancaster — `weapon-thundercoil-fancaster`

**Core numbers:** impact 5; speed 0; range reach; mass 6; durability 16. Controlling facet **awareness** at minimum 3; skill **bowcraft**. Cell **6 CU** and a standard charge **2 CU**; a hit or miss spends the charge. Heat on use 2 CU (proposed).

**Physical geometry and modes:** cone 60 degrees to reach band, max 3 actual occupants. Fan mode impact 4; push mode no damage; doorway ribbon 3 CU **Decisive margin ≥6:** Reveal one safe gap in the fan path. **Role:** One shared current, independent defenses; allies are eligible

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **no**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Four-Spur Clingmine — `weapon-thundercoil-four-spur-clingmine`

**Core numbers:** impact 4; speed 2; range distant; mass 1; durability 8. Controlling facet **reason** at minimum 2; skill **engineering**. Cell **4 CU** and a standard charge **4 CU**; a hit or miss spends the charge. Heat on use 2 CU (proposed).

**Physical geometry and modes:** sphere radius 2 m OR ring 0.5–2 m, requires anchoring. Four tiny deployable arms with fictional drilling anchor; machine interrupt or nonlethal control pulse **Decisive margin ≥6:** Stable deployment reveals one machinery fault. **Role:** Replaces grenade; one expendable charge, cannot pulse twice

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **no**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Vantage Coilblade — `weapon-thundercoil-coilblade`

**Core numbers:** impact 5; speed 1; range near; mass 4; durability 12. Controlling facet **finesse** at minimum 2; skill **edgecraft**. Cell **8 CU** and a standard charge **1 CU**; a hit or miss spends the charge. Heat on use 1 CU (proposed).

**Physical geometry and modes:** one melee-contact arc at near. unpowered blade OR single powered edge; Arc-Guard costs 2 CU **Decisive margin ≥6:** Reduce one conductor stability, if exposed. **Role:** Powered and physical impact are never added twice

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **yes**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Whisperpin Coildagger — `weapon-thundercoil-coildagger`

**Core numbers:** impact 3; speed 3; range near; mass 1; durability 8. Controlling facet **finesse** at minimum 2; skill **edgecraft**. Cell **4 CU** and a standard charge **1 CU**; a hit or miss spends the charge. Heat on use 1 CU (proposed).

**Physical geometry and modes:** point / one touched exposed conductor. unpowered knife OR powered interrupt **Decisive margin ≥6:** Mark one engineering trace rather than extra attack. **Role:** Quiet handling, not invisible, no guaranteed nonlethal lock

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **yes**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Skythread Charge Bow — `weapon-thundercoil-charge-bow`

**Core numbers:** impact 5; speed 1; range distant; mass 3; durability 12. Controlling facet **awareness** at minimum 2; skill **bowcraft**. Cell **8 CU** and a standard charge **1 CU**; a hit or miss spends the charge. Heat on use 1 CU (proposed).

**Physical geometry and modes:** line / physically fired arrow and optional charge. uncharged 0 CU, charged 1 CU, tracing arrow 2 CU **Decisive margin ≥6:** Trace a seen route rather than additional damage. **Role:** Arrow ammunition and Totoafi charge tracked separately

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **yes**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

### Harbour-Latch Coilbow — `weapon-thundercoil-latch-coilbow`

**Core numbers:** impact 6; speed 0; range distant; mass 6; durability 16. Controlling facet **awareness** at minimum 3; skill **bowcraft**. Cell **10 CU** and a standard charge **2 CU**; a hit or miss spends the charge. Heat on use 2 CU (proposed).

**Physical geometry and modes:** line / physically fired bolt and optional powered pulse. uncharged 0 CU; powered 2 CU **Decisive margin ≥6:** Expose a mechanically weak seam, no extra bolt. **Role:** One prep beat reload between bolts, one shot tactic

**Resource/repair discipline:** Totoafi → power; separate Dothwebia → controlled coupling. Certified sealed replacement during a preparation tactic. Tool inspections and housing durability count; a broken conductor should offer repair or disengagement, not free indefinitely sustained discharge. Unpowered function permitted: **yes**.

**Tactical opposition:** Real cover blocks arcs, named wards protect relevant energy effects, an exposed actuator can be stabilized by engineering, and an opponent can alter stance/position. Fictional containment failure requires explicitly warned scene stakes; no real-life assembly directions.

## Worked test — sidearm

Attacker Awareness 4 + Bowcraft 2 + maintained tool 1 + genuine aiming preparation 1 = effort 8. Defender Finesse 3 + basic pressure 4 + cover 1 = pressure 8. Shared current +2 gives margin 2: a normal pistol impact 3 has no +1 margin boost because `floor(2/3)=0`. A defender with active magic ward 1 takes 2 Vitality. One Totoafi CU is deducted, the machine gains heat, and the defender's simultaneous tactic remains valid.

## Worked test — quality loss

A 50 g hypothetical charge stock at 1 MJ-equivalent/kg with purity .9, coherence .95, efficiencies .75, .85 and .70 yields `0.05 × 1,000,000 × .9 × .95 × .75 × .85 × .70 = 19,077.1875 J-equivalent`. A 2,000 J-equivalent shot yields **nine complete shots**, not ten. (The source rounds the product as ~19.076 kJ; direct multiplication of its listed factors yields 19.0771875 kJ.) No free full pulse exists from the remaining 1,077.1875 J-equivalent.

## Trade, environmental history and ethical conflict

Mining and refineries require provenance, safe handling records, extraction sites and known pollution. Dominion experiments can create political consequences, but **Totoafi never becomes a divine bodily resource**. An NPC can *believe* it is godsblood; the objective world and mechanics do not. Dothwebia is not terrestrial mercury, and this text supplies no real-world chemical handling recipe. Merchants should quote six-coin currency values only after location-specific review. A failed cell should affect repair access, not simply an arbitrary attack nerf.

**Canonical index:** `totoafi_power_system.json`, `weapons.json`, `techniques.json`, `transport_power_and_routes.json`, `resources.json`. For full energy equations and device examples, see the preserved 1,500-line original compendium in `references/research/`.


## Per-device mode contracts (resolved separately, no damage stacking)

**Cinderglass Pocket Pistol**

- `point-arc` — 1 CU; impact 3; point one legal target; charged contact.
- `warning` — 1 CU; impact 0; point or empty visible surface; warn without damage.
- `shock` — 2 CU; impact 0; point one legal target; shocked 1 only after defender failure.

**Quayline Service Handgun**

- `standard` — 1 CU; impact 4; point one legal target; charged contact.
- `precision` — 2 CU; impact 4; point one target; reduce exactly 1 soft-cover pressure.
- `signal` — 1 CU; impact 0; line one visible site; trace signal.

**Stormline Needle Rifle**

- `standard` — 2 CU; impact 6; one distant sightline; precision target.
- `fitting` — 3 CU; impact 5; point exposed mechanical fitting; sundered 1 machine fitting on success.

**Breakwater Fancaster**

- `fan` — 2 CU; impact 4; 60 degree cone near/reach max 3 occupants; all actual occupants independently resist same current.
- `push` — 2 CU; impact 0; 60 degree cone near/reach max 3 occupants; offbalance 1, no Vitality damage.
- `ribbon` — 3 CU; impact 0; one anchored doorway line for one beat; warned temporary area-control line.

**Four-Spur Clingmine**

- `anchored-sphere` — 4 CU; impact 4; sphere radius 2 m, anchored center; one pulse then exhausted.
- `anchored-ring` — 4 CU; impact 4; ring 0.5 to 2 m from anchored center; one pulse then exhausted.
- `machine-interrupt` — 4 CU; impact 0; one anchored exposed fitting; interrupt service safely when valid.

**Vantage Coilblade**

- `physical` — 0 CU; impact 5; one melee target near; physical armor mitigation.
- `powered` — 1 CU; impact 5; one melee target near; arc ward mitigation, no double damage.
- `arc-guard` — 2 CU; impact 0; self against one observed arc; absorb two of one appropriate contact.

**Whisperpin Coildagger**

- `physical` — 0 CU; impact 3; one melee target near; physical contact.
- `powered` — 1 CU; impact 3; one melee target near; single powered contact.
- `conductive-trace` — 1 CU; impact 0; one touched exposed fitting; reveal one energy trace.

**Skythread Charge Bow**

- `normal-arrow` — 0 CU; impact 5; one ranged target; spend one arrow only.
- `charged-arrow` — 1 CU; impact 5; one ranged target; spend arrow AND Totoafi CU.
- `trace-arrow` — 2 CU; impact 0; one visible route line; spend arrow and 2 CU to create trace.

**Harbour-Latch Coilbow**

- `normal-bolt` — 0 CU; impact 6; one distant target; spend one bolt; reload separate beat.
- `charged-bolt` — 2 CU; impact 6; one distant target; spend bolt + 2 CU; reload separate beat.

