<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/logo-light.svg" />
  <img src="docs/assets/logo-dark.svg" alt="blood-science-kit" width="440" />
</picture>

A multi-package pure-[Blood](https://blood-lang.org) (`v0.0.28`) workspace bundling **six zero-capability (`caps: []`) libraries** for cheminformatics, genomics, clinical trial data standards, scholarly citations, MAVLink safety verification, and unit-safe clinical calculations — plus a native CLI and a single **`0`-import WebAssembly module (`124.9 KiB` Brotli)**.

[Live WASM Studio](https://mehdifanai.github.io/blood-science-kit/) · [Packages](#packages) · [Benchmarks](#benchmarks) · [Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

<p>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/Release-v0.1.0-c81634" alt="Release v0.1.0" /></a>
  <a href="https://blood-lang.org"><img src="https://img.shields.io/badge/Blood-0.0.28-c81634" alt="Blood 0.0.28" /></a>
  <a href="https://github.com/mehdifanai/blood-science-kit/actions/workflows/ci.yml"><img src="https://github.com/mehdifanai/blood-science-kit/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI" /></a>
  <a href="https://github.com/mehdifanai/blood-science-kit/actions/workflows/blood-scan.yml"><img src="https://github.com/mehdifanai/blood-science-kit/actions/workflows/blood-scan.yml/badge.svg?branch=main" alt="Blood Scan" /></a>
  <a href="https://mehdifanai.github.io/blood-science-kit/"><img src="https://img.shields.io/badge/WASM-0_host_imports-141312?labelColor=c81634" alt="Zero-import WASM" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-141312" alt="MIT License" /></a>
</p>

</div>

> [!NOTE]
> Pre-alpha Blood `v0.0.28` workspace (`v0.1.0`). All fixtures, tests, benchmarks, and browser presets use **100% synthetic/public textbook data** (zero PHI/DUA data). All clinical scoring formulas, CPIC pharmacogenomics lookups, SDTM/Define-XML checks, and MAVLink geofence/battery checks are **educational and research reference implementations only** — non-diagnostic, not cleared for clinical care or prescribing, and not flight-certified avionics.

---

## Packages

Every package under `pkg/*` declares **`caps: []`**, **zero `ffi`**, **zero `allow_ffi`**, and `test_deps: [Dep { name: "verify", source: .Blood }]` for randomized property-based testing. None of the workspace members use `std.os.Libc`, `std.os.print`, `std.os.eprint`, or `std.os.exit`.

| Package | Path | Capabilities | Highlights | Install Command |
| --- | --- | --- | --- | --- |
| **`blood_mol`** | `pkg/mol` | `caps: []` | OpenSMILES & Molfile V2000/V3000 parser, implicit H, SSSR, kekulization, exact monoisotopic mass & Hill formula, Lipinski/TPSA/HBD/HBA/rotatable bonds, radius-2 Morgan ECFP4 & Tanimoto, backtracking substructure search, pure-SVG 2D renderer | `blood pkg add github:mehdifanai/blood-science-kit@v0.1.0 --path pkg/mol` |
| **`blood_hgvs`** | `pkg/hgvs` | `caps: []` | HGVS 20.05 parser (`c.`, `g.`, `p.` sub/del/ins/dup/delins, intronic offsets), left-aligned SPDI normalization over `RefSeqCap`, educational CPIC star-allele lookup (`CYP2D6`, `CYP2C19`, `SLCO1B1`, `DPYD`, `TPMT`) | `blood pkg add github:mehdifanai/blood-science-kit@v0.1.0 --path pkg/hgvs` |
| **`blood_cdisc`** | `pkg/cdisc` | `caps: []` | SAS Transport XPT v5/v8 80-byte record parser, bit-exact IBM-370 hex float <-> IEEE-754 codec preserving `.` and `.A`–`.Z`/`._` missing values, CDISC Define-XML 2.1 & SDTM structural checks | `blood pkg add github:mehdifanai/blood-science-kit@v0.1.0 --path pkg/cdisc` |
| **`blood_csl`** | `pkg/csl` | `caps: []` | CSL 1.0.2 formatter (Vancouver, AMA, Nature, APA 7, IEEE, Chicago) with `et-al`, sorting & author-year disambiguation (`2025a`/`2025b`), CSL-JSON/RIS/JATS-PubMed XML parsers, ISO 7064 Mod 11-2 ORCID, DOI, ISSN, ISBN-10/13 checksums | `blood pkg add github:mehdifanai/blood-science-kit@v0.1.0 --path pkg/csl` |
| **`blood_mavlink`** | `pkg/mavlink` | `caps: []` | MAVLink v1 (`0xFE`) & v2 (`0xFD`) framer/codec, X.25 CRC-16 + `CRC_EXTRA`, v2 trailing-zero truncation, `LinkCap`/`SignCap` effects, ray-cast inclusion/exclusion polygon geofence & RTL battery-reserve check | `blood pkg add github:mehdifanai/blood-science-kit@v0.1.0 --path pkg/mavlink` |
| **`blood_medunits`** | `pkg/medunits` | `caps: []` | Compile-time unit-safe dimensional types (`MgPerDl`, `MmolPerL`, `Kg`, `Cm`, `Ms`, `Bpm`) + educational calculators (CKD-EPI 2021 eGFR, MELD 3.0, CHA2DS2-VASc, QTc Bazett/Fridericia/Hodges, Parkinson's LEDD) | `blood pkg add github:mehdifanai/blood-science-kit@v0.1.0 --path pkg/medunits` |

Additional workspace members:
- **`wasm` (`blood_science_kit_wasm`)**: `caps: []` cdylib exporting `mol_analyze`, `hgvs_normalize`, `cdisc_inspect`, `csl_format`, `mavlink_verify`, and `medunits_eval` (`0` host imports).
- **`examples` (`science_kit_cli`)**: `caps: [.Stdio, .Fs, .Env]` CLI wrapper (`.Env` required by Blood `v0.0.28` solely for `std.os.args()`).

---

## Benchmarks

Measured on **`Windows x64`** with Blood `0.0.28` and Node.js `v24.24.0` (1,000 iterations). Zero `.wasm` binaries are committed to Git; GitHub Pages and CI build fresh modules from source. Full methodology and core-math-only Node.js/Python peer sanity numbers live in [bench/README.md](bench/README.md).

- **Combined 6-package 0-import WASM (`--opt z --lto full`):** `356.6 KiB` raw (`365,204 B`) · `153.1 KiB` gzip-9 (`156,786 B`) · **`124.9 KiB` Brotli (`127,944 B`)**

| Export | Synthetic Workload | Blood WASM µs/op | Blood WASM ops/s | Native CLI (spawn + stdio) |
| --- | --- | ---: | ---: | ---: |
| `mol_analyze` | Aspirin + benzene substructure + Tanimoto + `3.5 KiB` SVG | `49.86` | `20,057` | `4.99 ms` |
| `hgvs_normalize` | Homopolymer SPDI left-alignment + `CYP2C19` CPIC | `2.75` | `363,769` | `4.96 ms` |
| `cdisc_inspect` | IBM-370 float encode + round-trip (`120.5`) | `0.90` | `1,110,864` | `5.03 ms` |
| `csl_format` | APA 7 disambiguation + ORCID ISO 7064 Mod 11-2 | `16.16` | `61,898` | `5.24 ms` |
| `mavlink_verify` | v2 encode + CRC-16 + decode + geofence/RTL check | `6.80` | `147,072` | `5.22 ms` |
| `medunits_eval` | Summary (eGFR + MELD 3.0 + CHA2DS2-VASc + QTc + LEDD) | `2.41` | `415,524` | `5.35 ms` |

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
echo '{"smiles":"CC(=O)Oc1ccccc1C(=O)O","query":"c1ccccc1"}' | ./science_kit_cli mol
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
- **[blood-science-kit](https://github.com/mehdifanai/blood-science-kit)** — 6-package pure-Blood cheminformatics, HGVS/CPIC, CDISC, CSL, MAVLink & clinical-units suite ([Pages](https://mehdifanai.github.io/blood-science-kit/))

## License

MIT License &copy; 2026 Mehdi Fanai. See [LICENSE](LICENSE).
