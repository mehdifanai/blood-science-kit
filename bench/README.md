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
| Raw `.wasm` (all 6 packages) | `384,598` | `375.6` |
| Gzip (level 9) | `164,791` | `160.9` |
| Brotli | `133,502` | `130.4` |

`verify_wasm.mjs` passed **`49/49`** assertions across all 6 C-ABI exports (valid inputs, syntax/domain/bounds errors, unsupported element/dangling bond/charge overflow/non-ASCII molfile guards, carbocation/quaternary N+/P+ valence, V2000 `M  CHG` count validation, XPT length-4 numeric decode, SDTM hour-precision ISO-8601, UTF-8/BOM RIS, numeric int/float CSL-JSON volume, CJK disambiguation, APA empty-journal punctuation, MAVLink `CRC_EXTRA`/incompat/HEARTBEAT safety/short polygon/empty point/non-string `frame_hex` rejection, HGVS ref-allele/offset overflow/UTR/non-ASCII SPDI rejection, and forced 16-byte initial output buffer resize via negative `-required_len` return values).

## Blood WASM Steady-State (`bench/bench_suite.mjs`, 1,000 iterations)

Each WASM measurement includes **full JSON parsing + domain compute + JSON serialization** (plus `3,470 B` pure-SVG generation for `mol_analyze`, and MAVLink v2 frame encode + X.25 CRC-16 + decode + ray-cast geofence/RTL check for `mavlink_verify`).

| Export | Mean µs/op | ops/s | Output Bytes |
| --- | ---: | ---: | ---: |
| `mol_analyze` (aspirin + query + Tanimoto + SVG) | `50.83` | `19,675` | `3,470` |
| `hgvs_normalize` (homopolymer SPDI + CYP2C19) | `2.68` | `373,343` | `382` |
| `cdisc_inspect` (IBM-370 float `120.5` round-trip) | `0.73` | `1,369,863` | `89` |
| `csl_format` (APA 7 disambiguation + ORCID) | `17.01` | `58,776` | `413` |
| `mavlink_verify` (v2 codec + CRC + geofence/RTL) | `7.29` | `137,225` | `460` |
| `medunits_eval` (summary: 5 scores) | `2.73` | `366,488` | `299` |

## Native CLI Process Round-Trip (`bench/bench_suite.mjs`, 9 runs)

These latencies **include OS process spawn + stdin/stdout pipes** on `Windows x64`, not steady-state in-process calls:

| Subcommand | Median ms (spawn + stdio + compute) |
| --- | ---: |
| `mol` | `5.49` |
| `hgvs` | `5.46` |
| `cdisc` | `5.33` |
| `csl` | `4.87` |
| `mavlink` | `5.31` |
| `medunits` | `5.25` |

## Core-Math-Only Peer Sanity Check (No JSON Parse/Emit or SVG Render)

Note: These Node.js and Python timings deliberately measure **only the tiny core math function** without JSON parsing, allocation, serialization, or SVG rendering, so they are **not** apples-to-apples against the full end-to-end WASM export timings above.

| Workload | Node.js `v24.24.0` µs/op (`ops/s`) | Python `3.15.3` µs/op (`ops/s`) |
| --- | ---: | ---: |
| `hgvs_spdi_core_only` | `0.36` (`2,798,769`) | `0.26` (`3,871,467`) |
| `csl_orcid_core_only` | `0.78` (`1,283,532`) | `0.42` (`2,375,015`) |
| `mavlink_raycast_core_only` | `0.27` (`3,753,754`) | `0.27` (`3,681,885`) |
| `mavlink_crc16_core_only` | — | `3.01` (`332,480`) |
| `medunits_scores_core_only` | `0.61` (`1,650,710`) | `0.27` (`3,673,770`) |

## Reproducing

```sh
node bench/verify_wasm.mjs .blood-db/blood_science_kit.wasm
node bench/smoke_cli.mjs .blood-db/science_kit_cli.exe
node bench/bench_suite.mjs .blood-db/science_kit_cli.exe .blood-db/blood_science_kit.wasm
python3 bench/peer_py.py
```
