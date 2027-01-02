#!/usr/bin/env node
/**
 * Smoke-tests all 12 subcommands of the native `science_kit_cli` binary via stdin and file input.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const cliPath = path.resolve(
  process.argv[2] || path.join(import.meta.dirname, "..", ".blood-db", process.platform === "win32" ? "science_kit_cli.exe" : "science_kit_cli")
);
if (!fs.existsSync(cliPath)) {
  throw new Error(`CLI binary not found: ${cliPath}`);
}

const cases = [
  ["mol", { smiles: "CC(=O)Oc1ccccc1C(=O)O", query: "c1ccccc1" }, (d) => d.ok === true && d.formula === "C9H8O4" && d.substructure_match === true],
  ["mol", { reaction: "FeS2 + O2 -> Fe2O3 + SO2" }, (d) => d.ok === true && d.coefficients?.join(",") === "4,11,2,8"],
  ["hgvs", { hgvs: "c.100+1G>T", gene: "CYP2D6", diplotype: "*4/*4" }, (d) => d.ok === true && d.cpic.phenotype === "Poor Metabolizer"],
  ["cdisc", { op: "demo" }, (d) => d.ok === true && d.dataset.rows.length === 2],
  ["csl", { style: "vancouver", orcid: "0000-0002-1825-0097", records: [{ id: "1", title: "Demo", author: [{ family: "Lee", given: "Ada" }], "container-title": "Sci J", issued: { "date-parts": [[2026]] } }] }, (d) => d.ok === true && d.checksums.orcid === true],
  ["mavlink", { lat: 0.008, lon: 0.01, alt_m: 60, battery_pct: 70 }, (d) => d.ok === true && d.geofence.safe === true],
  ["medunits", { op: "summary", sex: "male", age_years: 65 }, (d) => d.ok === true && d.ledd_mg === 650],
  ["spectra", { peaks: [{ mz: 100.0, intensity: 1000 }, { mz: 181.9894, intensity: 400 }], precursor_mz: 200.0 }, (d) => d.ok === true && d.peak_count === 2],
  ["cif", { cif: "data_si\n_cell_length_a 5.4309\n_cell_length_b 5.4309\n_cell_length_c 5.4309\n_cell_angle_alpha 90\n_cell_angle_beta 90\n_cell_angle_gamma 90\n_symmetry_Int_Tables_number 227\n" }, (d) => d.ok === true && d.crystal_system === "cubic"],
  ["phylo", { newick: "((A:0.1,B:0.1):0.2,(C:0.1,D:0.1):0.2);" }, (d) => d.ok === true && d.leaf_count === 4],
  ["orbit", { tle: "ISS (ZARYA)\n1 25544U 98067A   26365.50000000  .00016717  00000-0  29808-3 0  9995\n2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.72125391563537", verify_checksum: false, duration_min: 30, step_min: 10 }, (d) => d.ok === true && d.model === "kepler_j2_secular"],
  ["kinetics", { op: "mm", substrate: [0.5, 1, 2, 5, 10], rate: [20, 33.3333, 50, 71.4286, 83.3333] }, (d) => d.ok === true && Math.abs(d.vmax - 100) < 1],
  ["metrology", { op: "iapws", temp_k: 373.124 }, (d) => d.ok === true && Math.abs(d.p_sat_kpa - 101.325) < 0.2],
];

const results = [];
for (const [cmd, payload, check] of cases) {
  const res = spawnSync(cliPath, [cmd], {
    input: JSON.stringify(payload),
    encoding: "utf8",
    timeout: 10000,
  });
  if (res.status !== 0) {
    throw new Error(`CLI ${cmd} (stdin) failed status=${res.status}: ${res.stderr}`);
  }
  const data = JSON.parse(res.stdout);
  if (!check(data)) {
    throw new Error(`CLI ${cmd} (stdin) assertion failed: ${res.stdout}`);
  }
  results.push({ cmd, mode: "stdin", ok: true });
}

// File-argument path check
const tmpFile = path.join(os.tmpdir(), `bsk-smoke-${process.pid}.json`);
try {
  fs.writeFileSync(tmpFile, JSON.stringify({ smiles: "Cn1cnc2c1c(=O)n(C)c(=O)n2C" }), "utf8");
  const fileRes = spawnSync(cliPath, ["mol", tmpFile], { encoding: "utf8", timeout: 10000 });
  if (fileRes.status !== 0) {
    throw new Error(`CLI mol (file) failed status=${fileRes.status}: ${fileRes.stderr}`);
  }
  const data = JSON.parse(fileRes.stdout);
  if (!(data.ok === true && data.formula === "C8H10N4O2")) {
    throw new Error(`CLI mol (file) assertion failed: ${fileRes.stdout}`);
  }
  results.push({ cmd: "mol", mode: "file", ok: true });
} finally {
  fs.rmSync(tmpFile, { force: true });
}

// Unknown command exits non-zero (2)
const badRes = spawnSync(cliPath, ["nonexistent"], { input: "{}", encoding: "utf8", timeout: 10000 });
if (badRes.status !== 2) {
  throw new Error(`Expected exit code 2 for unknown subcommand, got ${badRes.status}`);
}
results.push({ cmd: "nonexistent", mode: "exit2", ok: true });

console.log(JSON.stringify({ ok: true, passed: results.length, results }, null, 2));
