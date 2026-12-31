# Contributing to `blood-science-kit`

Thank you for helping improve `blood-science-kit`.

## Ground Rules

1. **Pure `caps: []` libraries:** Every member under `pkg/*` must keep `caps: []`, zero `ffi`, and zero `allow_ffi`. Any host I/O belongs strictly inside `examples/`.
2. **No `std.os.Libc`:** Never use `std.os.Libc`, `std.os.print`, `std.os.eprint`, or `std.os.exit`. Use `std.sys.Stdio`, `std.sys.Fs`, and `pub fn main() -> u8`.
3. **100% synthetic fixtures:** All tests, benchmarks, issues, and PR examples must use synthetic or public textbook data only — never PHI, DUA-restricted datasets, or private telemetry.
4. **No committed build artifacts:** Never commit `.wasm`, `.blood-db/`, executables, or `_site/`. CI and GitHub Pages build fresh artifacts directly from source.
5. **Property tests required:** Pair behavioral fixes with regression tests and, where invariants apply, `pkg/verify` randomized property checks.

## Local Verification

```sh
blood check --all-errors
blood lint
blood test --release
blood build blood_science_kit_wasm --opt z --lto full --target wasm32-unknown-unknown --emit cdylib -o .blood-db/blood_science_kit.wasm
node bench/verify_wasm.mjs .blood-db/blood_science_kit.wasm
blood build science_kit_cli.main --release --opt 3 --lto full -o .blood-db/science_kit_cli
node bench/smoke_cli.mjs .blood-db/science_kit_cli
```

## Pull Request Flow

Open focused pull requests against `main` describing the package affected, the bug or specification gap, and the exact verification commands executed. Keep prose technical and concise.
