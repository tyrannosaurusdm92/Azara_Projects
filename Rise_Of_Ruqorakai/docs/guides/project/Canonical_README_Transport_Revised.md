> Pass 3 precedence: see `docs/guides/world/Pass3_Transit_Canon.md` for current rules and regenerated route counts. Historical figures below describe their source pass.

# Rise of Ruqorakai — Classical Belavadós Transport and Underwater Expansion

This is a **revised copy** of the supplied full-systems documentation package, with source-authoritative settlements and a proposed atlas-scaled transportation system. All pre-existing guides and game-data references are retained except for adding cross-references and regenerating a checksum manifest.

### Contents
- **28** provinces; **163** original surface settlements (unaltered IDs and provinces as assigned in the uploaded character sheet).
- **25** new saltwater submerged settlements across **25** presumed coastal provinces, plus **1** freshwater underwater settlement in Eldermere.
- **189** total mapped settlement nodes, **948** direct two-way route services, and **17766** settlement-to-settlement pairs.
- **378** intercapital pairs, with privileged portal links primarily capitals and specifically approved large cities (only capitals modeled in this dataset).
- Six transit modes: caravans and ferries (rural), train (surface rail), wheeled skyships (cities/capitals), wheeled submarines (underwater/shore), and restricted capitals-only portals.
- Timetables obey the 21-hour, 6-day Aza’ra civic calendar. Six-coin transport fares are applied and always normalized.

### Key paths
- `docs/guides/world/Scheduled_Transport_Routes_and_Six_Coin_Fares.md`
- `docs/guides/world/Underwater_Settlements_and_Submarine_Access.md`
- `docs/guides/world/28_Province_Capital_Distances.md`
- `docs/guides/world/prov_travel/` (28 provincial chapters)
- `json/atlas/transport__settlement_distances.csv`
- `json/atlas/transport__direct_timetables.json`
- `json/atlas/geography__settlements_authority.json`
- `assets/maps/province_map.png`

### Important provenance warning
None of the per-settlement coordinates, route lines, service timetables, new underwater names or fares were in the original character sheet or provincial atlas. These are **new proposals** calculated against the map; they must not silently be promoted to unchanged historical canon. Province memberships are sourced precisely from the uploaded sheet, including the five Valerune settlements.

### Calculation method
- Source map: 1202×1308 pixels; color-derived land estimate 651,098 pixels; modeled continent land area 11,708,007 km²; scale **4.2405 km per pixel**.
- Straight-line distance = Euclidean pixel distance × modeled km/pixel. Path route km adds mode and terrain factors; transport time accounts for speed and boarding, and public fastest path adds expected headway waiting.
- Mountain passes, island waterways, projected air lift, marine routes and internal province boundaries remain subject to final survey. Typical geographic uncertainty ±30–50%; the UI should not show these as real measurements.
