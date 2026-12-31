# Benchmarks (`blood-science-kit` v0.1.0)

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
| Raw `.wasm` (all 6 packages) | `365,204` | `356.6` |
| Gzip (level 9) | `156,786` | `153.1` |
| Brotli | `127,944` | `124.9` |

`verify_wasm.mjs` passed **`24/24`** assertions across all 6 C-ABI exports (valid inputs, syntax/domain/bounds errors, UTF-8 handling, multi-record RIS, caffeine TPSA, HGVS OOB propagation, and forced 16-byte initial output buffer resize via negative `-required_len` return values).

## Blood WASM Steady-State (`bench/bench_suite.mjs`, 1,000 iterations)

Each WASM measurement includes **full JSON parsing + domain compute + JSON serialization** (plus `3,470 B` pure-SVG generation for `mol_analyze`, and MAVLink v2 frame encode + X.25 CRC-16 + decode + ray-cast geofence/RTL check for `mavlink_verify`).

| Export | Mean µs/op | ops/s | Output Bytes |
| --- | ---: | ---: | ---: |
| `mol_analyze` (aspirin + query + Tanimoto + SVG) | `49.86` | `20,057` | `3,470` |
| `hgvs_normalize` (homopolymer SPDI + CYP2C19) | `2.75` | `363,769` | `382` |
| `cdisc_inspect` (IBM-370 float `120.5` round-trip) | `0.90` | `1,110,864` | `89` |
| `csl_format` (APA 7 disambiguation + ORCID) | `16.16` | `61,898` | `413` |
| `mavlink_verify` (v2 codec + CRC + geofence/RTL) | `6.80` | `147,072` | `437` |
| `medunits_eval` (summary: 5 scores) | `2.41` | `415,524` | `299` |

## Native CLI Process Round-Trip (`bench/bench_suite.mjs`, 9 runs)

These latencies **include OS process spawn + stdin/stdout pipes** on `Windows x64`, not steady-state in-process calls:

| Subcommand | Median ms (spawn + stdio + compute) |
| --- | ---: |
| `mol` | `4.99` |
| `hgvs` | `4.96` |
| `cdisc` | `5.03` |
| `csl` | `5.24` |
| `mavlink` | `5.22` |
| `medunits` | `5.35` |

## Core-Math-Only Peer Sanity Check (No JSON Parse/Emit or SVG Render)

Note: These Node.js and Python timings deliberately measure **only the tiny core math function** without JSON parsing, allocation, serialization, or SVG rendering, so they are **not** apples-to-apples against the full end-to-end WASM export timings above.

| Workload | Node.js `v24.24.0` µs/op (`ops/s`) | Python `3.15.3` µs/op (`ops/s`) |
| --- | ---: | ---: |
| `hgvs_spdi_core_only` | `0.37` (`2,693,240`) | `0.24` (`4,151,101`) |
| `csl_orcid_core_only` | `0.86` (`1,162,520`) | `0.43` (`2,311,604`) |
| `mavlink_raycast_core_only` | `0.26` (`3,846,154`) | `0.26` (`3,851,338`) |
| `mavlink_crc16_core_only` | — | `2.93` (`341,274`) |
| `medunits_scores_core_only` | `0.22` (`4,566,210`) | `0.27` (`3,667,706`) |

## Reproducing

```sh
node bench/verify_wasm.mjs .blood-db/blood_science_kit.wasm
node bench/smoke_cli.mjs .blood-db/science_kit_cli.exe
node bench/bench_suite.mjs .blood-db/science_kit_cli.exe .blood-db/blood_science_kit.wasm
python3 bench/peer_py.py
```
