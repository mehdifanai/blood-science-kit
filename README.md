<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/logo-light.svg" />
  <img src="docs/assets/logo-dark.svg" alt="blood-science-kit" width="440" />
</picture>

A multi-package pure-[Blood](https://blood-lang.org) (`v0.0.28`) workspace bundling **twelve zero-capability (`caps: []`) libraries** for cheminformatics & stoichiometry, genomics, clinical trial data standards, scholarly citations & BibTeX, MAVLink safety verification, unit-safe clinical calculations, spectroscopy, crystallography, phylogenetics, astrodynamics, enzyme/dose-response kinetics, and metrology/thermodynamics — plus a native CLI and a single **`0`-import WebAssembly module (`242.1 KiB` Brotli)**.

[Live WASM Studio](https://mehdifanai.github.io/blood-science-kit/) · [Packages](#packages) · [Benchmarks](#benchmarks) · [Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

<p>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/Release-v0.2.0-c81634" alt="Release v0.2.0" /></a>
  <a href="https://blood-lang.org"><img src="https://img.shields.io/badge/Blood-0.0.28-c81634" alt="Blood 0.0.28" /></a>
  <a href="https://github.com/mehdifanai/blood-science-kit/actions/workflows/ci.yml"><img src="https://github.com/mehdifanai/blood-science-kit/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI" /></a>
  <a href="https://github.com/mehdifanai/blood-science-kit/actions/workflows/blood-scan.yml"><img src="https://github.com/mehdifanai/blood-science-kit/actions/workflows/blood-scan.yml/badge.svg?branch=main" alt="Blood Scan" /></a>
  <a href="https://mehdifanai.github.io/blood-science-kit/"><img src="https://img.shields.io/badge/WASM-0_host_imports-141312?labelColor=c81634" alt="Zero-import WASM" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-141312" alt="MIT License" /></a>
</p>

</div>

> [!NOTE]
> Pre-alpha Blood `v0.0.28` workspace (`v0.2.0`). All fixtures, tests, benchmarks, and browser presets use **100% synthetic/public textbook data** (zero PHI/DUA data). All clinical scoring formulas, CPIC pharmacogenomics lookups, SDTM/Define-XML checks, orbital propagation (`kepler_j2_secular`, not SDP4), crystallographic Bragg peak listings (geometric `d_hkl`, no systematic-absence filtering; listed-site density sums only explicitly listed sites without expanding space-group symmetry from `_cell_formula_units_Z`), and MAVLink geofence/battery checks are **educational and research reference implementations only** — non-diagnostic, not cleared for clinical care or prescribing, and not flight-certified avionics.

---

## Packages

Every package under `pkg/*` declares **`caps: []`**, **zero `ffi`**, **zero `allow_ffi`**, and `test_deps: [Dep { name: "verify", source: .Blood }]` for randomized property-based testing. None of the workspace members use `std.os.Libc`, `std.os.print`, `std.os.eprint`, or `std.os.exit`.

| Package | Path | Capabilities | Highlights | Install Command |
| --- | --- | --- | --- | --- |
| **`blood_mol`** | `pkg/mol` | `caps: []` | OpenSMILES & Molfile V2000/V3000 parser (`O(E)` duplicate-bond check), Horton SSSR, charge-aware kekulization (incl. degree-2 `N+`/`P+` and anionic `N-`/`P-`), RDBE, exact mass & Hill formula, `stoich` hydrate parser, exact integer Gaussian-elimination reaction balancer & limiting reagent, Lipinski/TPSA, ECFP4/Tanimoto, substructure search, pure-SVG 2D renderer | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/mol` |
| **`blood_hgvs`** | `pkg/hgvs` | `caps: []` | HGVS 20.05 parser (`c.`, `g.`, `p.` sub/del/ins/dup/delins, intronic offsets), case-safe left-aligned SPDI normalization over `RefSeqCap`, educational CPIC star-allele lookup (`CYP2D6`, `CYP2C19`, `SLCO1B1`, `DPYD`, `TPMT`) | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/hgvs` |
| **`blood_cdisc`** | `pkg/cdisc` | `caps: []` | SAS Transport XPT v5/v8 80-byte record parser, bit-exact IBM-370 hex float <-> IEEE-754 codec preserving `.` and `.A`–`.Z`/`._` missing values, CDISC Define-XML 2.1 & SDTM structural checks | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/cdisc` |
| **`blood_csl`** | `pkg/csl` | `caps: []` | CSL 1.0.2 formatter (Vancouver, AMA, Nature, APA 7, IEEE, Chicago) with `et-al`, sorting & author-year disambiguation, BibTeX import/export with LaTeX diacritics, CSL-JSON/RIS/JATS-PubMed XML parsers, ISO 7064 Mod 11-2 ORCID, DOI, ISSN, ISBN-10/13 checksums | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/csl` |
| **`blood_mavlink`** | `pkg/mavlink` | `caps: []` | MAVLink v1 (`0xFE`) & v2 (`0xFD`) framer/codec, X.25 CRC-16 + `CRC_EXTRA`, v2 trailing-zero truncation, `LinkCap`/`SignCap` effects, ray-cast inclusion/exclusion polygon geofence & RTL battery-reserve check | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/mavlink` |
| **`blood_medunits`** | `pkg/medunits` | `caps: []` | Compile-time unit-safe dimensional types (`MgPerDl`, `MmolPerL`, `Kg`, `Cm`, `Ms`, `Bpm`) + educational calculators (CKD-EPI 2021 eGFR, MELD 3.0, CHA2DS2-VASc, QTc Bazett/Fridericia/Hodges, Parkinson's LEDD) | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/medunits` |
| **`blood_spectra`** | `pkg/spectra` | `caps: []` | Uncompressed IUPAC JCAMP-DX (`##XYDATA=(X++(Y..Y))`, `##PEAK TABLE`) & MGF parser, TIC/base-peak/%BPI, 5-pt Savitzky-Golay smoothing & peak picking, `ppm_error`, neutral-loss screening (`H2O`, `NH3`, `CO`, `CO2`, `C2H2O`, `HPO3`), greedy cosine similarity, pure-SVG spectrum plot | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/spectra` |
| **`blood_cif`** | `pkg/cif` | `caps: []` | IUCr CIF 1.1 parser with `(su)` tracking, H-M & IT `1..=230` crystal system classifier, metric-tensor PD validation, cell volume, reciprocal cell, 27-shift minimum-image distances, geometric Bragg `d_hkl` & powder XRD `2θ` peaks, density, pure-SVG `(a, b)` unit-cell projection | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/cif` |
| **`blood_phylo`** | `pkg/phylo` | `caps: []` | Bounded-depth Newick parser, patristic distance matrix, ultrametricity check, exact unrooted Robinson-Foulds distance, UPGMA tree builder, multi-FASTA affine-gap Needleman-Wunsch/Smith-Waterman (DNA/RNA & `BLOSUM62` with CIGAR), pure-SVG phylogram | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/phylo` |
| **`blood_orbit`** | `pkg/orbit` | `caps: []` | 69-column 2/3-line NORAD TLE parser & mod-10 checksum verifier, analytical Kepler + secular J2 propagator (`kepler_j2_secular`), Halley-Newton Kepler solver, GMST/ECEF/WGS-84 ground track, topocentric az/el/range pass check, dateline-safe pure-SVG map | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/orbit` |
| **`blood_kinetics`** | `pkg/kinetics` | `caps: []` | Hanes-Woolf + damped Levenberg-Marquardt Michaelis-Menten & competitive/uncompetitive/mixed inhibition, 4PL Hill dose-response (`ln(ec50)` LM + Cheng-Prusoff `Ki`), Arrhenius & Eyring transition-state OLS, pure-SVG curve-fit plots | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/kinetics` |
| **`blood_metrology`** | `pkg/metrology` | `caps: []` | Exact 2019 SI & CODATA 2022 constants, JCGM 100:2008 (GUM) correlated uncertainty propagation with pivoted-Cholesky PSD check, Welch-Satterthwaite `ν_eff` & BIPM parenthesized formatting, Wagner-Pruss IAPWS-95 water saturation, Peng-Robinson cubic EOS, moist-air psychrometrics | `blood pkg add github:mehdifanai/blood-science-kit@v0.2.0 --path pkg/metrology` |

Additional workspace members:
- **`wasm` (`blood_science_kit_wasm`)**: `caps: []` cdylib exporting all twelve C-ABI functions (`mol_analyze`, `hgvs_normalize`, `cdisc_inspect`, `csl_format`, `mavlink_verify`, `medunits_eval`, `spectra_analyze`, `cif_analyze`, `phylo_analyze`, `orbit_propagate`, `kinetics_fit`, `metrology_eval`; `0` host imports).
- **`examples` (`science_kit_cli`)**: `caps: [.Stdio, .Fs, .Env]` CLI wrapper (`.Env` required by Blood `v0.0.28` solely for `std.os.args()`).

---

## Benchmarks

Measured on **`Windows x64`** with Blood `0.0.28` and Node.js `v24.24.0` (1,000 iterations). Zero `.wasm` binaries are committed to Git; GitHub Pages and CI build fresh modules from source. Full methodology and core-math-only Node.js/Python peer sanity numbers live in [bench/README.md](bench/README.md).

- **Combined 12-package 0-import WASM (`--opt z --lto full`):** `778.5 KiB` raw (`797,220 B`) · `316.6 KiB` gzip-9 (`324,214 B`) · **`242.1 KiB` Brotli (`247,959 B`)**

| Export | Synthetic Workload | Blood WASM µs/op | Blood WASM ops/s | Native CLI (spawn + stdio) |
| --- | --- | ---: | ---: | ---: |
| `mol_analyze` | Aspirin + benzene substructure + Tanimoto + SVG | `133.55` | `7,488` | `10.90 ms` |
| `hgvs_normalize` | Homopolymer SPDI left-alignment + `CYP2C19` CPIC | `5.06` | `197,531` | `10.11 ms` |
| `cdisc_inspect` | IBM-370 float encode + round-trip (`120.5`) | `1.11` | `901,469` | `11.66 ms` |
| `csl_format` | APA 7 disambiguation + ORCID ISO 7064 Mod 11-2 | `32.60` | `30,670` | `13.76 ms` |
| `mavlink_verify` | v2 encode + CRC-16 + decode + geofence/RTL check | `13.68` | `73,086` | `10.95 ms` |
| `medunits_eval` | Summary (eGFR + MELD 3.0 + CHA2DS2-VASc + QTc + LEDD) | `6.97` | `143,456` | `26.49 ms` |
| `spectra_analyze` | Synthetic MGF neutral-loss screen + SVG plot | `30.89` | `32,369` | `17.54 ms` |
| `cif_analyze` | Synthetic CIF 1.1 cell + XRD Bragg peaks + SVG | `91.89` | `10,883` | `19.06 ms` |
| `phylo_analyze` | Newick parse + patristic matrix + SVG phylogram | `34.74` | `28,788` | `15.43 ms` |
| `orbit_propagate` | TLE Kepler + secular J2 ground track + SVG map | `38.86` | `25,733` | `14.01 ms` |
| `kinetics_fit` | Michaelis-Menten damped LM fit + SVG curve | `44.13` | `22,659` | `15.79 ms` |
| `metrology_eval` | IAPWS-95 Wagner-Pruss water saturation pressure | `1.80` | `554,508` | `19.50 ms` |

---

## Quick Start

```sh
blood check --all-errors
blood lint
blood test --release
blood build blood_science_kit_wasm --opt z --lto full --target wasm32-unknown-unknown --emit cdylib -o .blood-db/blood_science_kit.wasm
node bench/verify_wasm.mjs .blood-db/blood_science_kit.wasm
blood build science_kit_cli.main --release --opt 3 --lto full -o .blood-db/science_kit_cli
node bench/smoke_cli.mjs .blood-db/science_kit_cli
```

Example CLI invocation:

```sh
echo '{"reaction":"FeS2 + O2 -> Fe2O3 + SO2","reactant_grams":[100,100]}' | ./science_kit_cli mol
```

---

## Ecosystem Cross-Links

- [blood-acp](https://github.com/mehdifanai/blood-acp) — Agent Client Protocol (ACP v1) SDK & PathJail sandbox ([Pages](https://mehdifanai.github.io/blood-acp/))
- [blood-a2a](https://github.com/mehdifanai/blood-a2a) — Agent-to-Agent (A2A) protocol library
- [blood-lsp](https://github.com/mehdifanai/blood-lsp) — Language Server Protocol framing & tooling
- [blood-policy](https://github.com/mehdifanai/blood-policy) — Pure-Blood policy evaluation engine
- [blood-fhir](https://github.com/mehdifanai/blood-fhir) — HL7 FHIR R4 validator & HIPAA Safe Harbor de-identifier ([Pages](https://mehdifanai.github.io/blood-fhir/))
- [blood-edf](https://github.com/mehdifanai/blood-edf) — Pure-Blood EDF/EDF+/BDF biosignal parser & Welch PSD engine
- [blood-agent-suite](https://github.com/mehdifanai/blood-agent-suite) — 6-package pure-Blood DAP, AG-UI, UCAN, statechart, in-toto & agent-mesh suite ([Pages](https://mehdifanai.github.io/blood-agent-suite/))
- [blood-dev-engines](https://github.com/mehdifanai/blood-dev-engines) — 6-package pure-Blood Dagre, GHA SARIF, ReDoS, PubGrub, WASM audit & doctor suite ([Pages](https://mehdifanai.github.io/blood-dev-engines/))
- [blood-biosignals](https://github.com/mehdifanai/blood-biosignals) — 6-package pure-Blood SDC, biostatistics, BIDS, WFDB, XDF & C3D suite ([Pages](https://mehdifanai.github.io/blood-biosignals/))
- [blood-clinical-neuro](https://github.com/mehdifanai/blood-clinical-neuro) — 6-package pure-Blood clinical neurology, DICOM/NIfTI, HL7v2, VCF, tremor & PK/PD suite ([Pages](https://mehdifanai.github.io/blood-clinical-neuro/))
- [blood-formal-specs](https://github.com/mehdifanai/blood-formal-specs) — 6-package pure-Blood Datalog, Petri net, JMESPath, OpenFeature, OSCAL & verification suite ([Pages](https://mehdifanai.github.io/blood-formal-specs/))
- **[blood-science-kit](https://github.com/mehdifanai/blood-science-kit)** — 12-package pure-Blood cheminformatics, stoichiometry, HGVS/CPIC, CDISC, CSL/BibTeX, MAVLink, clinical-units, spectra, CIF, phylo, orbit, kinetics & metrology suite ([Pages](https://mehdifanai.github.io/blood-science-kit/))

## License

MIT License &copy; 2026 Mehdi Fanai. See [LICENSE](LICENSE).
