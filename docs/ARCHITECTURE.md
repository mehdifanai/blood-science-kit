# Architecture (`blood-science-kit` v0.2.0)

`blood-science-kit` organizes twelve pure scientific, analytical-chemistry, crystallography, phylogenetics, astrodynamics, enzyme-kinetics, metrology, clinical-informatics, scholarly-publishing, and aerospace-safety packages in one Blood `v0.0.28` workspace while isolating all host I/O and WebAssembly C-ABI exports at the edges.

## Workspace Capability Matrix

| Member | Manifest | `caps` | `ffi` | Role |
| --- | --- | --- | --- | --- |
| `blood_mol` | `pkg/mol/package.blood` | `[]` | none | OpenSMILES/Molfile V2000/V3000 (`O(E)` duplicate-bond map), Horton SSSR, charge-aware kekulization, RDBE, mass/formula, `stoich` hydrate & Gaussian-elimination reaction balancer, Lipinski/TPSA, ECFP4/Tanimoto, substructure search, pure-SVG 2D renderer |
| `blood_hgvs` | `pkg/hgvs/package.blood` | `[]` | none | HGVS 20.05 parser, case-safe `RefSeqCap` left-aligned SPDI normalizer, educational CPIC star-allele lookup |
| `blood_cdisc` | `pkg/cdisc/package.blood` | `[]` | none | SAS XPT v5/v8 parser, bit-exact IBM-370 float codec preserving `.` / `.A`-`.Z` / `._`, SDTM & Define-XML 2.1 checks |
| `blood_csl` | `pkg/csl/package.blood` | `[]` | none | CSL 1.0.2 formatter (6 styles, disambiguation, sorting), BibTeX import/export with LaTeX diacritics, RIS & JATS/PubMed XML parsers, ORCID/DOI/ISSN/ISBN checksums |
| `blood_mavlink` | `pkg/mavlink/package.blood` | `[]` | none | MAVLink v1/v2 packet codec, X.25 CRC-16 + `CRC_EXTRA`, `LinkCap`/`SignCap` effects, ray-cast geofence & RTL reserve verifier |
| `blood_medunits` | `pkg/medunits/package.blood` | `[]` | none | Dimensional clinical types and educational calculators (CKD-EPI 2021, MELD 3.0, CHA2DS2-VASc, QTc, LEDD) |
| `blood_spectra` | `pkg/spectra/package.blood` | `[]` | none | Uncompressed JCAMP-DX (`XYDATA`/`PEAK TABLE`) & MGF parser, TIC/%BPI, 5-pt Savitzky-Golay smoothing & peak picking, `ppm_error`, neutral-loss screening, cosine similarity, pure-SVG spectrum plot |
| `blood_cif` | `pkg/cif/package.blood` | `[]` | none | IUCr CIF 1.1 parser with `(su)` tracking, metric-tensor PD guard, cell volume, reciprocal cell, 27-shift minimum-image distances, geometric Bragg `d_hkl` & powder XRD `2θ`, density, pure-SVG `(a, b)` projection |
| `blood_phylo` | `pkg/phylo/package.blood` | `[]` | none | Bounded-depth Newick parser, patristic distance matrix, ultrametricity, exact unrooted Robinson-Foulds distance, UPGMA tree builder, multi-FASTA affine-gap NW/SW (`BLOSUM62` & DNA/RNA), pure-SVG phylogram |
| `blood_orbit` | `pkg/orbit/package.blood` | `[]` | none | NORAD TLE parser & mod-10 checksum, analytical Kepler + secular J2 propagator (`kepler_j2_secular`), Halley-Newton solver, WGS-84 ground track, topocentric az/el/range pass check, pure-SVG map |
| `blood_kinetics` | `pkg/kinetics/package.blood` | `[]` | none | Hanes-Woolf + damped LM Michaelis-Menten & inhibition, 4PL Hill dose-response with Cheng-Prusoff `Ki`, Arrhenius/Eyring transition-state OLS, pure-SVG curves |
| `blood_metrology` | `pkg/metrology/package.blood` | `[]` | none | Exact 2019 SI & CODATA 2022 constants, JCGM 100 (GUM) correlated uncertainty with Cholesky PSD check & BIPM formatting, IAPWS-95 water saturation, Peng-Robinson EOS, psychrometrics |
| `blood_science_kit_wasm` | `wasm/package.blood` | `[]` | 12 C-ABI exports | Zero-import freestanding `wasm32-unknown-unknown` cdylib |
| `science_kit_cli` | `examples/package.blood` | `[.Stdio, .Fs, .Env]` | none | Thin CLI reading stdin/file and dispatching to the 12 pure libraries (`.Env` required solely for `std.os.args()`) |

## Key Invariants

1. **Zero `std.os.Libc`:** None of the packages or examples call `std.os.Libc`, `std.os.print`, `std.os.eprint`, or `std.os.exit`.
2. **Zero host imports in WASM:** Every C-ABI export (`mol_analyze`, `hgvs_normalize`, `cdisc_inspect`, `csl_format`, `mavlink_verify`, `medunits_eval`, `spectra_analyze`, `cif_analyze`, `phylo_analyze`, `orbit_propagate`, `kinetics_fit`, `metrology_eval`) follows `(input: [u8], mut out: [u8]) -> i32`, writing UTF-8 JSON into `out` or returning `-required_len` so the host resizes and retries cleanly.
3. **Zero committed binaries:** CI builds fresh native and WASM artifacts from source; GitHub Pages copies `docs/` into `_site/`, compiles `_site/blood_science_kit.wasm`, verifies it with `bench/verify_wasm.mjs`, and deploys `_site/`.
4. **Pure algebraic effects:**
   - `blood_hgvs.RefSeqCap` decouples SPDI left-alignment from sequence storage.
   - `blood_mavlink.LinkCap` and `blood_mavlink.SignCap` decouple transport and signing from framing (`EducationalTagSignCap` is non-cryptographic and exists only to illustrate pluggable `SignCap` layers).
5. **Non-diagnostic & synthetic-only scope:** All fixtures are 100% synthetic/public textbook examples (including neutral `(0.0, 0.0)` synthetic coordinates for MAVLink); clinical formulas, CPIC lookups, SDTM checks, orbital tracks, crystallographic listings, and geofence checks are educational reference implementations only.
6. **Known limitations:** `blood_hgvs` does not yet support 5'/3' UTR coding coordinates (`c.-`/`c.*`) or exon/intron mapping of intronic offsets into genomic SPDI. `blood_mavlink` requires either built-in or caller-supplied `CRC_EXTRA` and rejects frames with unknown v2 incompatibility flags. `blood_mol` rejects elements outside its built-in atomic table with `MolError.UnsupportedElement`. `blood_orbit` implements analytical Kepler + secular J2 propagation (`"model": "kepler_j2_secular"`) rather than full SDP4 deep-space resonance or atmospheric drag. `blood_cif` outputs geometric Bragg `d_hkl` reflections without space-group systematic-absence structure-factor filtering, and computes **listed-site density** from explicitly listed sites (it does not expand asymmetric-unit sites using space-group symmetry or `_cell_formula_units_Z`). `blood_spectra` supports uncompressed JCAMP-DX `##XYDATA=(X++(Y..Y))` / `##PEAK TABLE=(XY..XY)` and MGF (not `SQZ`/`DIF`/`DUP` compression or `XYW..XYW` triplets).
7. **Strict SVG sanitization:** `docs/app.js` parses pure-Blood SVG outputs via `DOMParser` (`image/svg+xml`) and rebuilds an allowlisted SVG DOM (`svg`, `g`, `line`, `circle`, `text`, `rect`, `polygon`, `polyline`, `path`, `title`) allowing `opacity`/`fill-opacity`/`stroke-opacity`/`transform`/`rx`/`ry` while rejecting `javascript:` and `url(` attribute values.
8. **Latest verified build:** `121/121` Blood tests passing (`0` lint findings), `79/79` `verify_wasm.mjs` assertions passing, `15/15` `smoke_cli.mjs` checks passing, `0` host imports, `778.5 KiB` raw / `316.6 KiB` gzip-9 / `242.1 KiB` Brotli.
