## Summary
Briefly describe the package, WASM export, CLI, benchmark, or docs change.

## Package Checklist
- [ ] `pkg/*` members retain `caps: []`, zero `ffi`, and zero `allow_ffi`
- [ ] No `std.os.Libc`, `std.os.print`, `std.os.eprint`, or `std.os.exit`
- [ ] Zero committed `.wasm`, `.blood-db/`, executables, or `_site/`
- [ ] 100% synthetic/public test data (no PHI/DUA data)

## Verification
- [ ] `blood check --all-errors`
- [ ] `blood lint`
- [ ] `blood test --release`
- [ ] `node bench/verify_wasm.mjs` on a freshly built `.wasm` (if exports/packages changed)
- [ ] `node bench/smoke_cli.mjs` (if CLI changed)
