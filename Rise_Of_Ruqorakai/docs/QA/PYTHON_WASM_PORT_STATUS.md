# Python-to-WASM replacement status

The original archive contained 35 Python files: historical Playwright suites, data validators, and two copies each of wrapper and directional-art tools. No original Python script was used by the shipped browser runtime. The existing 29 WebAssembly files are preserved. The new architecture_qa.wasm is compiled from the freestanding C source recorded in this folder; the Node host uses it for actual WebP header parsing, CRC32, byte equality, base64 encoding, numeric rank/cost and currency checks. The host reads JSON, decompresses gzip and accesses the filesystem because those operations require host interfaces. The optional wrapper command writes only into script/js/images and never rewrites original packed artwork. Historical browser test orchestration remains in JavaScript Playwright and is not a Python dependency. This is a partial port of legacy QA; it does not claim one-for-one parity with all 35 retired Python files, including historical source-layout tests or all canvas alpha/frame checks. The browser runtime and all original binary data are retained.

Run from project root: node script/js/game/qa__architecture_wasm.cjs

Optional single-file offline wrapper: node script/js/game/qa__architecture_wasm.cjs wrapper assets/avatar/<file>.webp

Rebuild with a clang toolchain supporting wasm32, using the source text as C:
clang --target=wasm32 -O2 -fno-builtin -nostdlib -x c docs/guides/technical/architecture_qa_source.txt -Wl,--no-entry -Wl,--export-all -Wl,--initial-memory=262144 -o script/wasm/architecture_qa.wasm

Original source fidelity exception: 1,103 logical directional sheet references map to 995 distinct physical files (108 shared paths inherited from the original archive). The zero-byte Kelpies directional WebP is restored from its original base64 wrapper, Git blob dba8014a65c7bf530258d791058dbcbe93cee940. No new artwork is synthesized.
