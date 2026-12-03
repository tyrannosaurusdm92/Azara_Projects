> Pass 3 precedence: see `docs/guides/world/Pass3_Transit_Canon.md` for current rules and regenerated route counts. Historical figures below describe their source pass.

# Transportation, load, lift, travel time and Totoafi fuel computation
**Energy invariant:** All powered engines, whether road, rail, ferry, skyship, lift, or engineered portal, draw their primary and actual work from **Totoafi**. If a direct liquid-lightning converter is installed it includes its own separated Dothwebia coupling stock; this is not additional fuel. Steam cylinders, winds, currents, passive sails and animal traction can alter *work demand* but do not replace a powered engine's fuel source.

**Mathematical frame:** Real dimensional scaffolding plus an explicit imaginary keel-lattice term. Engineering parameters are hypothetical *design-test values*, not verified properties of Aza’ra. Keep SI-like backend units (`kg`, `m`, `s`, `N`, `W-eq`, `J-eq`); show comprehensible trip estimates and visible uncertainty to player. Do not assume named routes, commercial schedules, fuel price, or historical coordinates unless cross-checked with existing geography data. In-world travel hours and real human playtime are separate.

## Calculation pipeline

**Stage A:** obtain approved start/end IDs, distance, journey season, vehicle, mass with cargo, declared accessibility, safety closure and origin local time. Reject a missing destination or offer travel that is narratively grounded.

**Stage B:** calculate signed ground-relative speed. For a ferry, `vGround = vThroughWater + signedCurrent`; if `abs(vGround)` approaches zero, do not divide by zero and do not quietly force positive progress. For a road vehicle, include rolling resistance, grade, acceleration, air drag, and auxiliaries. For a railway, permit recovered braking work only if actually produced and within efficiency cap; no perpetual regenerative motion. For a skyship, compute aerodynamic lift in actual airflow, buoyancy within displacement, **Totoafi-fed** keel lattice and vertical thrust, and compare against full weight.

**Stage C:** compute `P = force × speed / one appropriate stage efficiency`, plus separately required lattice and hotel loads. Integrate delivered engine work over travel seconds, add startups/stops and auxiliaries **once**, divide by physical Totoafi potential and its converter efficiencies **once**. Use `fuelReserveFraction` for extra travel fuel and keep **separate** `liftReserveFraction` for ascent margin.

**Stage D:** output time, cost in Tzorbania minor units if an actual fare exists, Totoafi consumption, reserve, heat/service warnings, payload, amenities, boarding route, viable alternatives, and explicit story consequences if late. No journey is an unexplainable instant teleport through a map button.

## Supported transport models
### Totoafi Road Hauler — road

**Engine energy:** Totoafi (physical fuel); **operation:** rolling resistance + gradient + aero drag. **Conversion/efficiency:** traction efficiency; brake heat. **Variables:** stops/starts, mud, cargo mass.

**Access and public service:** ramp and adjustable seat/strap capacity. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

### Totoafi Tram — rail

**Engine energy:** Totoafi (physical fuel); **operation:** rolling resistance + grades + aero drag. **Conversion/efficiency:** regen ≤ physically recovered kinetic work. **Variables:** rail closures, coupling wear.

**Access and public service:** platform boarding, accessible carriage. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

### Totoafi Piston Railway Engine — rail

**Engine energy:** Totoafi (physical fuel); **operation:** start/stop energy + grade + rail rolling force. **Conversion/efficiency:** pistons/steam are intermediate work, never fuel. **Variables:** station stop load and heating.

**Access and public service:** wheelchair-safe lift and platform boarding. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

### Totoafi River Ferry — water

**Engine energy:** Totoafi (physical fuel); **operation:** water-relative drag + signed river current. **Conversion/efficiency:** propeller efficiency; no free downstream engine burn. **Variables:** crosscurrent, cargo load, docking.

**Access and public service:** boarding ramp and crew assistance. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

### Totoafi Coastal Ship — water

**Engine energy:** Totoafi (physical fuel); **operation:** hydrodynamic resistance + wind/current. **Conversion/efficiency:** passive sails can reduce engine demand, not replace engine fuel. **Variables:** storms, hull fouling.

**Access and public service:** cabin, ladder alternatives and crew support. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

### Totoafi Keel-Lattice Skyship — sky

**Engine energy:** Totoafi (physical fuel); **operation:** weight balanced by aerodynamic + buoyant + psionic-lattice lift + powered vertical thrust. **Conversion/efficiency:** lattice power + propulsive work + hotel load. **Variables:** wind speed, mass, lift margin, emergency reserve.

**Access and public service:** boarding lift, cabin route, evac equipment. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

### Totoafi Powered Lift — fixed

**Engine energy:** Totoafi (physical fuel); **operation:** lift mass against gravity + friction + losses. **Conversion/efficiency:** motor efficiency and counterweight energy credit. **Variables:** service duty cycle and loading.

**Access and public service:** wide doors, wheelchair turn and controls. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

### Totoafi Portal Field Generator — fixed

**Engine energy:** Totoafi (physical fuel); **operation:** normalized transfer demand + interference demand. **Conversion/efficiency:** powered field generator, no free Aether power. **Variables:** alignment, reserve, destination proof.

**Access and public service:** safe surface/exit clearance and alternate route. Passenger decisions include reduce carried load, change route or delay for safety, repair degraded governor, pay fair fare when published, inspect hazard and accessibility before boarding; each affects in-world time or risk if actual grounds exist. Save fuel, Dothwebia coupling service, heat, durability, load, position and witnesses.

## Formula catalogue — units and dimensional caveats

**`roadForce_N`:** `m_kg*a_mps2 + Crr*m_kg*g_mps2*cos(gradeRad) + m_kg*g_mps2*sin(gradeRad) + 0.5*rhoAir_kgm3*vAir_mps^2*area_m2*Cd + otherN`.

**`roadWheelPower_W`:** `requiredDriveForce_N * speedGround_mps`.

**`roadInputPower_W`:** `wheelPower_W / etaTraction; do not double count etaTraction`.

**`riverGroundSpeed_mps`:** `speedThroughWater_mps + signedCurrent_mps`.

**`riverTime_s`:** `distance_m / abs(groundSpeed_mps), error when nearly zero`.

**`riverDeliveredPower_W`:** `waterResistance_N * speedThroughWater_mps / etaPropeller`.

**`skyWeight_N`:** `mass_kg * localGravity_mps2`.

**`skyLiftAero_N`:** `0.5 * rhoAir_kgm3 * vAir_mps^2 * sailArea_m2 * Cl`.

**`skyBuoyancy_N`:** `rhoAir_kgm3 * gravity_mps2 * displacedVolume_m3 * buoyFactor`.

**`skyLatticeLift_N`:** `fantasyCouplingLambda * powerLattice_W / effectiveFieldVelocity_mps`.

**`skyNetVerticalForce_N`:** `liftAero_N + buoyancy_N + latticeLift_N + verticalThrust_N - weight_N`.

**`skyVerticalAcceleration_mps2`:** `skyNetVerticalForce_N/mass_kg`.

**`skyLiftReserveFraction`:** `(allLift_N-weight_N)/weight_N`.

**`skyCruiseDeliveredPower_W`:** `(drag_N+mass_kg*horizontalAcceleration_mps2+otherN)*groundSpeed_mps/etaPropulsion + latticePower_W + hotelPower_W`.

**`routeEnergy_Jeq`:** `sum(deliveredEnginePower_W*legDuration_s)+auxiliary_Jeq+startStop_Jeq; energy budget must not double count components`.

**`fuelMass_kg`:** `routeEnergy_Jeq/(energyDensity_JeqPerKg*purity*coherence*etaRelease*etaGovernor) * (1+fuelReserveFraction)`.

**`routeTime_h`:** `sum(distance_m/signedGroundSpeed_mps)/3600+sum(loadingAndStops_hours)`.

**`brakeRecoveredEnergy_Jeq`:** `min(demand, etaRegen*max(0,0.5*m_kg*(speedBefore^2-speedAfter^2)))`.

## Three worked travel/hover examples (from the attached revised source)

**Road hauler:** 5,000 N at 10 m/s for 4 h generates 720 MJ-equivalent at the wheels. At traction efficiency 0.70 and hypothetical Totoafi 20 MJ-eq/kg × purity .90 × coherence .95 × release .75 × governor .85, the required fuel is approximately **94.35 kg**, or **117.94 kg with 25% reserve**. This is a fictional calibration example, not a canon mass for any real route.

**Hover:** a 100,000 kg skyship at 9.8 m/s² weighs 980,000 N. Suppose actual aerodynamic lift is 120,000 N, buoyancy 50,000 N, Totoafi-powered lattice lift 780,000 N and powered vertical thrust 60,000 N. Then net upward force = 30,000 N and acceleration = 0.30 m/s². The fictional lattice equation `lift = lambda × P_lattice / v_field` with lambda 2 and effective field speed 2 m/s requires **780,000 W** from Totoafi for this lattice contribution alone. Shut off Totoafi and this portion goes away.

**Four-hour skyship cruise:** one million watts over 14,400 seconds consumes 14,400 MJ-eq delivered work. If hypothetical stock is 100 MJ-eq/kg at .9 purity, .95 coherence, .75 release and .85 governor, **264.19 kg Totoafi** is required before reserve; about **330.24 kg** with 25% contingency. Count onboard services and other engines separately. Dothwebia converter service must be maintained but it is not fuel mass.

## Passenger agency and accessible routes

The engine must present choices including public ferry, road vehicle, rail, safe foot/assisted path or skyship only where a source-confirmed service exists. Inspect boarding elevation, ramps, door clearance, caregiver assistance, disability accommodations, cargo fit and weather. Unavailable boarding should yield an alternate route, a request for help or delayed travel rather than an inaccessible forced quest softlock. Legitimate work—delivering cargo, repairing a public lift, evacuating residents, inspecting pollution—should give consequences without requiring endless repetition.

## Route data contract and fault classes

Transport `routeId`, real service dates, canonical location IDs, cost in smallest six-coin unit, payload limit, energy consumption, status, alternate connection, passenger accessibility and source provenance are required. Faults include empty Totoafi, exhausted Dothwebia service, damaged governor, unsafe lift reserve, stalled current, broken rail, overloaded cargo, weather closure and emergency landing. Each fault has *at least two valid remedies where plausible*, and the player sees the failure cause instead of arbitrary delay.

**References:** `transport_power_and_routes.json`, `totoafi_power_system.json` and the preserved full math source. Do not mix fuel reserve and lift reserve variables; do not multiply any stage efficiency twice.


## Published proposed schedules, tariffs and route calculations (2026-11-21 update)
See [Scheduled_Transport_Routes_and_Six_Coin_Fares.md](Scheduled_Transport_Routes_and_Six_Coin_Fares.md) for concrete timetable and service rules; the new route ledger is in `json/transport`. For the first time the system has modeled scheduled tickets; these remain **proposals**, not coordinates or routes attested in the source canon. Skyships only connect cities/capitals; portals only capitals, and only for high-ranking officials. Wheeled skyships and submarines use Totoafi-powered terrestrial approaches. All money is denominated in Tzorbania and normalized through Mahovia.
