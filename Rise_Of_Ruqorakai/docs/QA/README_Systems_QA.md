MASTER ARCHITECTURE UPDATE — The following earlier documentation is retained for historical reference. Its former folder layout and Python commands are superseded by docs/guides/project/MASTER_ARCHITECTURE.md. Current regression tests use the categorized JS files; the shipped game has no Python runtime or scripts.

# Current and historical QA scripts

Run `python QA/validate_2026_11_21_full.py` from inside the `docs` folder. `validate_expansion.py` is a compatibility shim to the same current suite.

**Historical records only:** `old_validator.py` expects 43/44/101 fixed counts from the prior expansion. `source_tests/validate_package.py` expects the original legacy `13_JSON_Databases/` layout, which was moved to `references/data/` in the attached pack; it is retained as historical source evidence, not a passing current checker. `old_manifest_systems.sha256` documents earlier file bytes before this integration, not the current archive.

A passing structural suite verifies links, catalogs, resource IDs, modes, exact coin conversions, source math, family consent constraints and book-keeping invariants. It does not prove a running game, balanced encounter difficulty, historical publication research, or measured playtime; those require separate implementation and testing.
