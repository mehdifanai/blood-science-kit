# Changelog

## v0.1.0 (2026-12-31)

Initial release of `blood-science-kit`, a multi-package Blood `v0.0.28` workspace with six zero-capability (`caps: []`) libraries, a zero-import WebAssembly C-ABI bridge, a pure-Blood CLI, benchmarks, and a client-side 6-tab Browser WASM Studio:

- **`pkg/mol` (`blood_mol`)**: OpenSMILES and Molfile V2000/V3000 parser, implicit hydrogen calculation, SSSR ring perception, aromatic kekulization, exact monoisotopic mass and molecular formula, Lipinski Rule-of-5 / TPSA / HBD / HBA / rotatable bonds, radius-2 Morgan circular bit fingerprints, Tanimoto similarity, backtracking substructure matching, pure-SVG 2D renderer, and `pkg/verify` invariants.
- **`pkg/hgvs` (`blood_hgvs`)**: HGVS 20.05 variant nomenclature parser (`c.`, `g.`, `p.` substitutions, deletions, insertions, duplications, delins, intronic offsets), left-aligned parsimonious SPDI normalization over `RefSeqCap`, educational CPIC star-allele lookup (`CYP2D6`, `CYP2C19`, `SLCO1B1`, `DPYD`, `TPMT`), and idempotency property tests.
- **`pkg/cdisc` (`blood_cdisc`)**: SAS Transport XPT v5/v8 80-byte record parser, bit-exact IBM-370 base-16 hex floating-point to IEEE-754 converter preserving standard `.` and special `.A`-`.Z` / `._` missing values, CDISC Define-XML 2.1 / SDTM structural conformance checks, and round-trip property tests.
- **`pkg/csl` (`blood_csl`)**: CSL 1.0.2 citation formatter supporting CSL-JSON, RIS, and JATS/PubMed XML records in Vancouver, AMA, Nature, APA 7, IEEE, and Chicago styles with `et-al`, author-year disambiguation, sorting, plus ISO 7064 Mod 11-2 ORCID, DOI, ISSN, and ISBN-10/13 checksum validation.
- **`pkg/mavlink` (`blood_mavlink`)**: MAVLink v1 (`0xFE`) and v2 (`0xFD`) binary packet framer and codec with X.25 CRC-16 + `CRC_EXTRA`, v2 trailing-zero truncation/expansion, compatibility/incompatibility flags, typed `HEARTBEAT` / `GLOBAL_POSITION_INT` / `SYS_STATUS` / `MISSION_ITEM_INT`, `LinkCap`/`SignCap` effects, ray-casting inclusion/exclusion geofence, altitude ceiling, and RTL battery-reserve checks.
- **`pkg/medunits` (`blood_medunits`)**: Dimensional clinical types (`MgPerDl`, `MmolPerL`, `Kg`, `Cm`, `Ms`, `Bpm`) and educational calculators (CKD-EPI 2021 eGFR, MELD 3.0, CHA2DS2-VASc, QTc Bazett/Fridericia/Hodges, Parkinson's LEDD) with monotonicity and boundary property tests.
- **`wasm` (`blood_science_kit_wasm`)**: Zero-import freestanding `wasm32-unknown-unknown` cdylib exporting `mol_analyze`, `hgvs_normalize`, `cdisc_inspect`, `csl_format`, `mavlink_verify`, and `medunits_eval`.
- **`examples` (`science_kit_cli`)**: Pure-Blood CLI wrapper over all six libraries using `std.sys.Stdio` and `std.sys.Fs` (no `std.os.Libc`).
