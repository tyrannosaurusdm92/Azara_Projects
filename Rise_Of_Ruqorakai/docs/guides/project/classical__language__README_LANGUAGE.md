# Readable Aza’raan, Proto through Classical

The following historical periods are drawn from `AWS/json/azaraan-rules/grammar-eras.json`:

| Stage | Years | Frequent clause order | Writing situation |
|---|---|---|---|
| Proto | 1351–1040 BCE | SOV | Historic separate glyphs, little stacking |
| Ancient | 1039–286 BCE | SOV, sometimes SVO | Independent phoneme signs |
| Archaic | 285–6 BCE | Transitional SOV/SVO | Early subscripts, changing letter families |
| Classical | 5 BCE–827 CE | SVO, ceremonial VSO | Up to two subscripts; one accent per atomic letter |

The 27 reconstructed particle families in the repository are retained across all four forms, but their source marks them as **proposed**, not approved canon. The Khmer Unicode letter mapping is taken from the AWS Classical font mapping and used for in-game manuscript transcriptions. This is a codepoint representation, not evidence that the same characters would look identical without the author's Aza’raan Classical font. Some historical sounds, diacritics, and glottal/click marks require the exact source glyph assets. Players only read inscriptions and select answers; no typing or Aza’raan keyboard is provided.

**Source files** are listed in `sources/official_source_manifest.json`. They can be downloaded unchanged to `canon_originals/` with the supplied Python tool. Use the complete font/source assets when implementing production typographic puzzles rather than inferring unassigned accents or glyph semantics.

## Pass 32 executable inscription archive

The older Khmer codepoint transcription records above remain archival. The new `inscriptions_pass32.json` provides 84 self-contained image glyphs (21 convenience keys in each of four historical eras), actual source blob provenance, historical readings separately from English puzzle keys, and 17 deterministic puzzle templates. The campaign and all provincial dossiers use these bundled historical artwork derivatives rather than displaying Khmer placeholder text. See `docs/guides/quests/Pass_32_Azaraan_Inscription_Archives.md` for the author's accessibility convention and its limits. No canonical language rules were overwritten.
