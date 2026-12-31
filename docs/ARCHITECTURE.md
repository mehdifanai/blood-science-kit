# Architecture (`blood-science-kit` v0.1.0)

`blood-science-kit` organizes six pure scientific, clinical-informatics, scholarly-publishing, and aerospace-safety packages in one Blood `v0.0.28` workspace while isolating all host I/O and WebAssembly C-ABI exports at the edges.

## Workspace Capability Matrix

| Member | Manifest | `caps` | `ffi` | Role |
| --- | --- | --- | --- | --- |
| `blood_mol` | `pkg/mol/package.blood` | `[]` | none | OpenSMILES/Molfile V2000/V3000, SSSR, kekulization, mass/formula, Lipinski/TPSA, ECFP4/Tanimoto, substructure search, pure-SVG 2D renderer |
| `blood_hgvs` | `pkg/hgvs/package.blood` | `[]` | none | HGVS 20.05 parser, `RefSeqCap` left-aligned SPDI normalizer, educational CPIC star-allele lookup |
| `blood_cdisc` | `pkg/cdisc/package.blood` | `[]` | none | SAS XPT v5/v8 parser, bit-exact IBM-370 float codec preserving `.` / `.A`-`.Z` / `._`, SDTM & Define-XML 2.1 checks |
| `blood_csl` | `pkg/csl/package.blood` | `[]` | none | CSL 1.0.2 formatter (6 styles, disambiguation, sorting), RIS & JATS/PubMed XML parsers, ORCID/DOI/ISSN/ISBN checksums |
| `blood_mavlink` | `pkg/mavlink/package.blood` | `[]` | none | MAVLink v1/v2 packet codec, X.25 CRC-16 + `CRC_EXTRA`, `LinkCap`/`SignCap` effects, ray-cast geofence & RTL reserve verifier |
| `blood_medunits` | `pkg/medunits/package.blood` | `[]` | none | Dimensional clinical types and educational calculators (CKD-EPI 2021, MELD 3.0, CHA2DS2-VASc, QTc, LEDD) |
| `blood_science_kit_wasm` | `wasm/package.blood` | `[]` | 6 C-ABI exports | Zero-import freestanding `wasm32-unknown-unknown` cdylib |
| `science_kit_cli` | `examples/package.blood` | `[.Stdio, .Fs, .Env]` | none | Thin CLI reading stdin/file and dispatching to the 6 pure libraries (`.Env` required solely for `std.os.args()`) |

## Key Invariants

1. **Zero `std.os.Libc`:** None of the packages or examples call `std.os.Libc`, `std.os.print`, `std.os.eprint`, or `std.os.exit`.
2. **Zero host imports in WASM:** Every C-ABI export (`mol_analyze`, `hgvs_normalize`, `cdisc_inspect`, `csl_format`, `mavlink_verify`, `medunits_eval`) follows `(input: [u8], mut out: [u8]) -> i32`, writing UTF-8 JSON into `out` or returning `-required_len` so the host resizes and retries cleanly.
3. **Zero committed binaries:** CI builds fresh native and WASM artifacts from source; GitHub Pages copies `docs/` into `_site/`, compiles `_site/blood_science_kit.wasm`, verifies it with `bench/verify_wasm.mjs`, and deploys `_site/`.
4. **Pure algebraic effects:**
   - `blood_hgvs.RefSeqCap` decouples SPDI left-alignment from sequence storage.
   - `blood_mavlink.LinkCap` and `blood_mavlink.SignCap` decouple transport and signing from framing (`EducationalTagSignCap` is non-cryptographic and exists only to illustrate pluggable `SignCap` layers).
5. **Non-diagnostic & synthetic-only scope:** All fixtures are 100% synthetic/public textbook examples (including neutral `(0.0, 0.0)` synthetic coordinates for MAVLink); clinical formulas, CPIC lookups, SDTM checks, and geofence checks are educational reference implementations only.
6. **Known limitations:** `blood_hgvs` does not yet support 5'/3' UTR coding coordinates (`c.-`/`c.*`) or exon/intron mapping of intronic offsets into genomic SPDI. `blood_mavlink` requires either built-in or caller-supplied `CRC_EXTRA` and rejects frames with unknown v2 incompatibility flags. `blood_mol` rejects elements outside its built-in atomic table with `MolError.UnsupportedElement`.
7. **Latest verified build:** `46/46` Blood tests passing (`0` lint findings), `49/49` `verify_wasm.mjs` assertions passing, `0` host imports, `375.6 KiB` raw / `160.9 KiB` gzip-9 / `130.4 KiB` Brotli.
