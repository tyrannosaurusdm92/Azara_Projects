# Save compatibility

Version 2 Living Chronicle saves without the added workshop fields load additively. Test invalid checksum, wrong province/settlement, invalid deck, corrupt currency, future year and bad JSON. Earlier Classical standalone sheet exports require manual character recreation and are not treated as a complete campaign.

Pass 5 adds optional `character.originProvinceId` and `character.originSettlementId` to new v2 saves. They are validated together against the indexed settlements, survive travel and round trips, and are shown on the auto-tracked sheet. Earlier v2 saves without them still load, with their original settlement displayed as unknown. Previously stored partial quiz answer maps remain importable; current axis scores remain authoritative.
