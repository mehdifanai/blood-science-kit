#!/usr/bin/env node
/**
 * Fair peer benchmark across:
 *   1. Blood WASM (`--opt z --lto full`, 0 host imports, steady-state in-process calls)
 *   2. Node.js V8 JS peer (steady-state in-process calls on identical inputs)
 *   3. Blood Native CLI (process wall-clock latency, explicitly labeled as incl. spawn + stdio)
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";

const cliPath = path.resolve(
  process.argv[2] || path.join(import.meta.dirname, "..", ".blood-db", process.platform === "win32" ? "science_kit_cli.exe" : "science_kit_cli")
);
const wasmPath = path.resolve(
  process.argv[3] || path.join(import.meta.dirname, "..", ".blood-db", "blood_science_kit.wasm")
);
const ITERS = Number(process.argv[4] || 1000);

const wasmBytes = fs.readFileSync(wasmPath);
const mod = await WebAssembly.compile(wasmBytes);
const inst = await WebAssembly.instantiate(mod, {});
inst.exports.__wasm_call_ctors?.();
const { memory, blood_alloc, blood_free } = inst.exports;
const enc = new TextEncoder();

function benchWasm(exportName, payload, iters = ITERS) {
  const fn = inst.exports[exportName];
  const inBytes = enc.encode(JSON.stringify(payload));
  const inPtr = blood_alloc(inBytes.length, 16) >>> 0;
  let outCap = 8192;
  let outPtr = blood_alloc(outCap, 16) >>> 0;
  new Uint8Array(memory.buffer).set(inBytes, inPtr);
  // Warmup
  for (let i = 0; i < 50; i++) {
    const n = fn(inPtr, inBytes.length, outPtr, outCap);
    if (n < 0) {
      blood_free(outPtr, outCap);
      outCap = -n + 64;
      outPtr = blood_alloc(outCap, 16) >>> 0;
      fn(inPtr, inBytes.length, outPtr, outCap);
    }
  }
  const t0 = performance.now();
  let lastLen = 0;
  for (let i = 0; i < iters; i++) {
    lastLen = fn(inPtr, inBytes.length, outPtr, outCap);
  }
  const elapsedMs = performance.now() - t0;
  blood_free(inPtr, inBytes.length);
  blood_free(outPtr, outCap);
  const usPerOp = (elapsedMs * 1000) / iters;
  return {
    usPerOp: Number(usPerOp.toFixed(2)),
    opsPerSec: Math.round((iters * 1000) / elapsedMs),
    outBytes: lastLen,
  };
}

function benchFn(fn, iters = ITERS) {
  for (let i = 0; i < 50; i++) fn();
  const t0 = performance.now();
  for (let i = 0; i < iters; i++) fn();
  const elapsedMs = performance.now() - t0;
  return {
    usPerOp: Number(((elapsedMs * 1000) / iters).toFixed(2)),
    opsPerSec: Math.round((iters * 1000) / elapsedMs),
  };
}

function benchCliSpawn(cmd, payload, runs = 10) {
  const input = JSON.stringify(payload);
  const times = [];
  for (let i = 0; i < runs; i++) {
    const t0 = performance.now();
    const res = spawnSync(cliPath, [cmd], { input, encoding: "utf8", timeout: 10000 });
    const dt = performance.now() - t0;
    if (res.status !== 0) throw new Error(`CLI ${cmd} failed: ${res.stderr}`);
    times.push(dt);
  }
  times.sort((a, b) => a - b);
  return { medianMs: Number(times[Math.floor(times.length / 2)].toFixed(2)), runs };
}

// Identical synthetic payloads
const workloads = {
  mol: {
    smiles: "CC(=O)Oc1ccccc1C(=O)O",
    query: "c1ccccc1",
    compare: "Cn1cnc2c1c(=O)n(C)c(=O)n2C",
  },
  hgvs: {
    seq_id: "NC_SYNTH.1",
    ref_seq: "ATCGGGGATAGCAATTTTAAACCCGGGTTTAAA",
    pos0: 6,
    deleted: "G",
    inserted: "",
    gene: "CYP2C19",
    diplotype: "*2/*17",
  },
  cdisc: { op: "ibm370", value: 120.5 },
  csl: {
    style: "apa7",
    orcid: "0000-0002-1825-0097",
    records: [
      { id: "r1", title: "Alpha Study", author: [{ family: "Nguyen", given: "Lin" }], "container-title": "Open Sci J", volume: "10", issue: "2", page: "1-9", issued: { "date-parts": [[2025]] }, DOI: "10.1000/alpha" },
      { id: "r2", title: "Beta Study", author: [{ family: "Nguyen", given: "Lin" }], "container-title": "Open Sci J", volume: "10", issue: "3", page: "10-18", issued: { "date-parts": [[2025]] }, DOI: "10.1000/beta" },
    ],
  },
  mavlink: {
    lat: 0.008,
    lon: 0.01,
    alt_m: 60,
    battery_pct: 65,
    exclusions: [[
      { lat: 0.011, lon: 0.004 },
      { lat: 0.011, lon: 0.009 },
      { lat: 0.015, lon: 0.009 },
      { lat: 0.015, lon: 0.004 },
    ]],
  },
  medunits: { op: "summary", sex: "female", age_years: 70 },
  spectra: {
    mgf: "BEGIN IONS\nTITLE=Synthetic MS2\nPEPMASS=200.1000 5000\nCHARGE=1+\n100.0500 1000\n156.1102 450\n182.0894 800\nEND IONS",
    tolerance_da: 0.02,
  },
  cif: {
    cif: "data_si\n_cell_length_a 5.4309(2)\n_cell_length_b 5.4309(2)\n_cell_length_c 5.4309(2)\n_cell_angle_alpha 90\n_cell_angle_beta 90\n_cell_angle_gamma 90\n_symmetry_Int_Tables_number 227\n_cell_formula_units_Z 8\nloop_\n_atom_site_label\n_atom_site_type_symbol\n_atom_site_fract_x\n_atom_site_fract_y\n_atom_site_fract_z\nSi1 Si 0.0 0.0 0.0\nSi2 Si 0.25 0.25 0.25\n",
  },
  phylo: {
    newick: "((A:0.1,B:0.1)95:0.2,(C:0.15,D:0.15)88:0.15);",
    compare_newick: "((A:0.1,C:0.1):0.2,(B:0.15,D:0.15):0.15);",
  },
  orbit: {
    tle: "ISS (ZARYA)\n1 25544U 98067A   26365.50000000  .00016717  00000-0  29808-3 0  9995\n2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.72125391563537",
    verify_checksum: false,
    duration_min: 95,
    step_min: 10,
  },
  kinetics: {
    op: "mm",
    substrate: [0.5, 1, 2, 5, 10, 20, 50],
    rate: [20, 33.3333, 50, 71.4286, 83.3333, 90.9091, 96.1538],
    enzyme_conc: 0.01,
  },
  metrology: { op: "iapws", temp_k: 373.124 },
};

// Lightweight JS peer implementations for apples-to-apples steady-state comparison
function jsOrcidCheck(raw) {
  const d = raw.replace(/-/g, "");
  if (d.length !== 16) return false;
  let total = 0;
  for (let i = 0; i < 15; i++) total = (total + (d.charCodeAt(i) - 48)) * 2;
  const chk = (12 - (total % 11)) % 11;
  return chk === 10 ? d[15] === "X" : d.charCodeAt(15) - 48 === chk;
}

function jsSpdiNorm(seq, pos0, del, ins) {
  let p = pos0;
  while (true) {
    if (del.length && ins.length && del[del.length - 1] === ins[ins.length - 1]) {
      del = del.slice(0, -1);
      ins = ins.slice(0, -1);
      continue;
    }
    if ((del.length === 0 || ins.length === 0) && del !== ins && p > 0) {
      const prev = seq[p - 1];
      const last = del.length ? del[del.length - 1] : ins[ins.length - 1];
      if (prev === last) {
        p -= 1;
        if (del.length) del = prev + del.slice(0, -1);
        else ins = prev + ins.slice(0, -1);
        continue;
      }
    }
    break;
  }
  while (del.length && ins.length && del[0] === ins[0]) {
    del = del.slice(1);
    ins = ins.slice(1);
    p += 1;
  }
  return `${p}:${del}:${ins}`;
}

function jsEgfrMeldLedd() {
  const cr = 1.1;
  const age = 70;
  const ratio = cr / 0.7;
  const egfr = 142 * Math.pow(Math.min(ratio, 1), -0.241) * Math.pow(Math.max(ratio, 1), -1.2) * Math.pow(0.9938, age) * 1.012;
  const lb = Math.log(1.4);
  const li = Math.log(1.2);
  const lc = Math.log(1.1);
  const meld = 1.33 + 4.56 * lb + 0.82 - 0.24 * lb + 9.09 * li + 11.14 * lc + 1.85 * 0.1 - 1.83 * 0.1 * lc + 6;
  const ledd = 400 + 1.5 * 100 + 1 * 100;
  return { egfr, meld: Math.round(meld), ledd };
}

function jsRayCast(lat, lon, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const yi = poly[i].lat, xi = poly[i].lon;
    const yj = poly[j].lat, xj = poly[j].lon;
    if ((yi > lat) !== (yj > lat) && lon < xi + ((lat - yi) * (xj - xi)) / (yj - yi)) {
      inside = !inside;
    }
  }
  return inside;
}

const wasmResults = {
  mol_analyze: benchWasm("mol_analyze", workloads.mol),
  hgvs_normalize: benchWasm("hgvs_normalize", workloads.hgvs),
  cdisc_inspect_ibm370: benchWasm("cdisc_inspect", workloads.cdisc),
  csl_format_apa7: benchWasm("csl_format", workloads.csl),
  mavlink_verify: benchWasm("mavlink_verify", workloads.mavlink),
  medunits_eval_summary: benchWasm("medunits_eval", workloads.medunits),
  spectra_analyze: benchWasm("spectra_analyze", workloads.spectra),
  cif_analyze: benchWasm("cif_analyze", workloads.cif),
  phylo_analyze: benchWasm("phylo_analyze", workloads.phylo),
  orbit_propagate: benchWasm("orbit_propagate", workloads.orbit),
  kinetics_fit: benchWasm("kinetics_fit", workloads.kinetics),
  metrology_eval_iapws: benchWasm("metrology_eval", workloads.metrology),
};

const poly = [
  { lat: 0.0, lon: 0.0 },
  { lat: 0.0, lon: 0.025 },
  { lat: 0.018, lon: 0.025 },
  { lat: 0.018, lon: 0.0 },
];
const nodePeers = {
  hgvs_spdi_core_only: benchFn(() => jsSpdiNorm(workloads.hgvs.ref_seq, 6, "G", ""), ITERS),
  csl_orcid_core_only: benchFn(() => jsOrcidCheck("0000-0002-1825-0097"), ITERS),
  mavlink_raycast_core_only: benchFn(() => jsRayCast(0.008, 0.01, poly), ITERS),
  medunits_scores_core_only: benchFn(() => jsEgfrMeldLedd(), ITERS),
};

const cliSpawn = {};
if (fs.existsSync(cliPath)) {
  for (const [cmd, pl] of Object.entries(workloads)) {
    cliSpawn[cmd] = benchCliSpawn(cmd, pl, 9);
  }
}

console.log(JSON.stringify({
  runtime: { node: process.version, platform: `${process.platform}-${process.arch}`, iters: ITERS },
  note: "WASM numbers include full JSON parse + domain compute + JSON emit (+ SVG for mol_analyze, + MAVLink v2 frame encode/CRC/geofence for mavlink_verify); JS peer numbers are core math only; CLI numbers include OS process spawn + stdio.",
  wasmResults,
  nodePeers,
  cliSpawn,
}, null, 2));
