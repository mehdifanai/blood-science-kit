# Security Policy

## Scope & Educational / Non-Diagnostic Disclaimer

`blood-science-kit` is a workspace of twelve pure-Blood (`v0.0.28`) scientific, analytical-chemistry, crystallography, phylogenetics, astrodynamics, kinetics, metrology, clinical-informatics, scholarly-publishing, and aerospace-safety libraries:

- **`blood_mol`** (`pkg/mol`): cheminformatics parser, graph invariants, RDBE, stoichiometry/reaction balancing, descriptors, fingerprints, substructure search, and 2D SVG rendering
- **`blood_hgvs`** (`pkg/hgvs`): HGVS 20.05 parsing, case-safe SPDI normalization over `RefSeqCap`, and educational CPIC star-allele reference lookup
- **`blood_cdisc`** (`pkg/cdisc`): SAS Transport XPT v5/v8 parsing, IBM-370 float conversion, and Define-XML 2.1 / SDTM structural checks
- **`blood_csl`** (`pkg/csl`): CSL 1.0.2 citation formatting, BibTeX import/export, and ORCID/DOI/ISSN/ISBN checksum validation
- **`blood_mavlink`** (`pkg/mavlink`): MAVLink v1/v2 framing, X.25 CRC-16, geofence ray-casting, and battery-reserve checks
- **`blood_medunits`** (`pkg/medunits`): dimensional clinical units and educational scoring calculators (CKD-EPI 2021, MELD 3.0, CHA2DS2-VASc, QTc, LEDD)
- **`blood_spectra`** (`pkg/spectra`): uncompressed JCAMP-DX/MGF parsing, Savitzky-Golay smoothing, neutral-loss screening, cosine similarity, and SVG spectrum plots
- **`blood_cif`** (`pkg/cif`): IUCr CIF 1.1 parsing, metric-tensor PD validation, reciprocal cell, minimum-image distances, geometric Bragg XRD peaks, density, and SVG unit-cell projections
- **`blood_phylo`** (`pkg/phylo`): Newick parsing, patristic matrices, Robinson-Foulds distance, UPGMA, multi-FASTA affine-gap alignment (`BLOSUM62` & DNA/RNA), and SVG phylograms
- **`blood_orbit`** (`pkg/orbit`): NORAD TLE parsing/checksum, analytical Kepler + secular J2 propagation (`kepler_j2_secular`), WGS-84 ground track, topocentric pass checks, and SVG ground-track maps
- **`blood_kinetics`** (`pkg/kinetics`): damped Levenberg-Marquardt Michaelis-Menten/inhibition, 4PL Hill dose-response, Arrhenius/Eyring OLS, and SVG curve plots
- **`blood_metrology`** (`pkg/metrology`): exact 2019 SI / CODATA 2022 constants, JCGM 100 (GUM) correlated uncertainty propagation, IAPWS-95 water saturation, Peng-Robinson EOS, and moist-air psychrometrics

All twelve core libraries declare **`caps: []`** with **zero `ffi`** and **zero `allow_ffi`**. The freestanding WebAssembly module (`blood_science_kit_wasm`) exports twelve C-ABI functions with **zero host imports** and **zero native C FFI**. None of the packages invoke `std.os.Libc`, `std.os.print`, `std.os.eprint`, or `std.os.exit`.

**Pre-Alpha & Non-Diagnostic Notice:** This repository targets pre-alpha Blood `v0.0.28` (`v0.2.0` suite release). All clinical scoring formulas, CPIC pharmacogenomics lookups, SDTM conformance checks, orbital predictions, crystallographic listings, and MAVLink geofence verifiers are **educational and research reference implementations only** — they are **not** cleared medical devices, diagnostic tools, clinical prescribing decision engines, or flight-certified avionics software. Do not use with real patient data (PHI) or real flight-critical missions.

## Supported Versions

| Version | Supported |
| --- | --- |
| `0.2.x` | Yes |
| `0.1.x` | Security fixes only |

## Reporting a Vulnerability

Please do **not** open a public GitHub issue for security vulnerabilities, parser panics, buffer-accounting flaws, or SVG/JSON escaping issues. Report privately via **GitHub Security Advisories** (`https://github.com/mehdifanai/blood-science-kit/security/advisories/new`) using **100% synthetic reproduction inputs** (never real patient data or private telemetry).
