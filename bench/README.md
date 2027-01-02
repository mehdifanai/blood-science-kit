# Benchmarks (`blood-science-kit` v0.2.0)

All measurements below were collected on **`Windows x64`** with Blood `0.0.28`, Node.js `v24.24.0`, and Python `3.15.3`. No personal hardware identifiers are published.

## Combined Zero-Import WASM Footprint

Built via:

```sh
blood --db .blood-db build blood_science_kit_wasm --opt z --lto full --target wasm32-unknown-unknown --emit cdylib -o .blood-db/blood_science_kit.wasm
node bench/verify_wasm.mjs .blood-db/blood_science_kit.wasm
```

| Metric | Bytes | KiB |
| --- | ---: | ---: |
| Host imports | `0` | — |
| Raw `.wasm` (all 12 packages) | `797,221` | `778.5` |
| Gzip (level 9) | `324,263` | `316.7` |
| Brotli | `247,782` | `242.0` |

`verify_wasm.mjs` passed **`82/82`** assertions across all 12 C-ABI exports (including all `v0.1.0` hardening checks plus degree-2 `[n+]1ccccc1` and anionic `[p-]1cccc1` kekulization, `[C-9]` negative-charge fingerprint, `FeS2 + O2` reaction balancing & limiting reagent, `CuSO4*5H2O` hydrate parsing, BibTeX import/export with LaTeX diacritics, JCAMP-DX/MGF neutral-loss/cosine/SVG/1-pt zero/XYW rejection, CIF 1.1 metric-tensor/XRD/listed-site density/SVG/spaced & compact H-M classification (`P 43 21 2`, `P 1 21/c 1`, `Pna21`, `Cmce`, `P121/c1`, `P-43m`, `I-43d`, `P43212`, `P213`), Newick/RF/FASTA BLOSUM62/SVG, TLE Kepler+J2 ground track/pass/SVG/huge `t0_min` & `mean_anom_deg` rejection, Michaelis-Menten/4PL Hill/Arrhenius LM fits/SVG, CODATA 2022/GUM Cholesky/IAPWS-95/Peng-Robinson/psychrometrics, 4 untrusted-JSON `f64 -> int` overflow guards, and forced 16-byte buffer resize via negative `-required_len` returns).

## Blood WASM Steady-State (`bench/bench_suite.mjs`, 1,000 iterations)

Each WASM measurement includes **full JSON parsing + domain compute + JSON serialization** (plus pure-Blood SVG generation for `mol_analyze`, `spectra_analyze`, `cif_analyze`, `phylo_analyze`, `orbit_propagate`, and `kinetics_fit`, and MAVLink v2 frame encode + X.25 CRC-16 + decode + ray-cast geofence/RTL check for `mavlink_verify`).

| Export | Mean µs/op | ops/s | Output Bytes |
| --- | ---: | ---: | ---: |
| `mol_analyze` (aspirin + query + Tanimoto + SVG) | `133.55` | `7,488` | `3,522` |
| `hgvs_normalize` (homopolymer SPDI + CYP2C19) | `5.06` | `197,531` | `382` |
| `cdisc_inspect` (IBM-370 float `120.5` round-trip) | `1.11` | `901,469` | `89` |
| `csl_format` (APA 7 disambiguation + ORCID) | `32.60` | `30,670` | `413` |
| `mavlink_verify` (v2 codec + CRC + geofence/RTL) | `13.68` | `73,086` | `460` |
| `medunits_eval` (summary: 5 scores) | `6.97` | `143,456` | `299` |
| `spectra_analyze` (MGF neutral-loss + SVG) | `30.89` | `32,369` | `3,525` |
| `cif_analyze` (CIF 1.1 cell + XRD + SVG) | `91.89` | `10,883` | `3,571` |
| `phylo_analyze` (Newick + patristic + SVG) | `34.74` | `28,788` | `3,177` |
| `orbit_propagate` (TLE Kepler + J2 + SVG) | `38.86` | `25,733` | `3,882` |
| `kinetics_fit` (Michaelis-Menten LM + SVG) | `44.13` | `22,659` | `3,889` |
| `metrology_eval` (IAPWS-95 Wagner-Pruss) | `1.80` | `554,508` | `152` |

## Native CLI Process Round-Trip (`bench/bench_suite.mjs`, 9 runs)

These latencies **include OS process spawn + stdin/stdout pipes** on `Windows x64`, not steady-state in-process calls:

| Subcommand | Median ms (spawn + stdio + compute) |
| --- | ---: |
| `mol` | `10.90` |
| `hgvs` | `10.11` |
| `cdisc` | `11.66` |
| `csl` | `13.76` |
| `mavlink` | `10.95` |
| `medunits` | `26.49` |
| `spectra` | `17.54` |
| `cif` | `19.06` |
| `phylo` | `15.43` |
| `orbit` | `14.01` |
| `kinetics` | `15.79` |
| `metrology` | `19.50` |

## Core-Math-Only Peer Sanity Check (No JSON Parse/Emit or SVG Render)

Note: These Node.js and Python timings deliberately measure **only the tiny core math function** without JSON parsing, allocation, serialization, or SVG rendering, so they are **not** apples-to-apples against the full end-to-end WASM export timings above.

| Workload | Node.js `v24.24.0` µs/op (`ops/s`) | Python `3.15.3` µs/op (`ops/s`) |
| --- | ---: | ---: |
| `hgvs_spdi_core_only` | `0.52` (`1,911,680`) | `0.45` (`2,203,371`) |
| `csl_orcid_core_only` | `1.42` (`705,169`) | `0.82` (`1,213,887`) |
| `mavlink_raycast_core_only` | `0.28` (`3,526,093`) | `0.49` (`2,021,223`) |
| `mavlink_crc16_core_only` | — | `7.45` (`134,219`) |
| `medunits_scores_core_only` | `1.02` (`985,028`) | `0.51` (`1,969,473`) |
| `cif_bragg_core_only` | — | `28.12` (`35,568`) |
| `orbit_kepler_core_only` | — | `2.02` (`495,099`) |
| `metrology_wagner_pruss_core_only` | — | `0.70` (`1,430,308`) |

## Reproducing

```sh
node bench/verify_wasm.mjs .blood-db/blood_science_kit.wasm
node bench/smoke_cli.mjs .blood-db/science_kit_cli.exe
node bench/bench_suite.mjs .blood-db/science_kit_cli.exe .blood-db/blood_science_kit.wasm
python3 bench/peer_py.py
```
