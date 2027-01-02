#!/usr/bin/env node
/**
 * Verifies the freestanding zero-import WASM module (`blood_science_kit.wasm`):
 *   - Asserts `WebAssembly.Module.imports(mod).length === 0`
 *   - Verifies all 12 C-ABI exports exist
 *   - Tests valid, error, UTF-8, and forced small-buffer resize (-required_len) paths
 *   - Prints raw, gzip (level 9), and brotli sizes
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const wasmPath = path.resolve(
  process.argv[2] || path.join(import.meta.dirname, "..", ".blood-db", "blood_science_kit.wasm")
);
const bytes = fs.readFileSync(wasmPath);
const mod = await WebAssembly.compile(bytes);
const imports = WebAssembly.Module.imports(mod);
if (imports.length !== 0) {
  throw new Error(`Expected 0 WASM host imports, got ${imports.length}: ${JSON.stringify(imports)}`);
}

const inst = await WebAssembly.instantiate(mod, {});
inst.exports.__wasm_call_ctors?.();
const { memory, blood_alloc, blood_free } = inst.exports;
const requiredExports = [
  "mol_analyze",
  "hgvs_normalize",
  "cdisc_inspect",
  "csl_format",
  "mavlink_verify",
  "medunits_eval",
  "spectra_analyze",
  "cif_analyze",
  "phylo_analyze",
  "orbit_propagate",
  "kinetics_fit",
  "metrology_eval",
];
for (const name of requiredExports) {
  if (typeof inst.exports[name] !== "function") {
    throw new Error(`Missing required WASM export: ${name}`);
  }
}

const enc = new TextEncoder();
const dec = new TextDecoder();

function callExport(name, payload, initialOutCap = 4096) {
  const fn = inst.exports[name];
  const raw = typeof payload === "string" ? payload : JSON.stringify(payload);
  const inBytes = enc.encode(raw);
  const inPtr = blood_alloc(inBytes.length || 1, 16) >>> 0;
  let outCap = initialOutCap;
  let outPtr = blood_alloc(outCap, 16) >>> 0;
  new Uint8Array(memory.buffer).set(inBytes, inPtr);
  let n = fn(inPtr, inBytes.length, outPtr, outCap);
  let resized = false;
  if (n < 0) {
    resized = true;
    blood_free(outPtr, outCap);
    outCap = -n + 64;
    outPtr = blood_alloc(outCap, 16) >>> 0;
    n = fn(inPtr, inBytes.length, outPtr, outCap);
  }
  const text = n > 0 ? dec.decode(new Uint8Array(memory.buffer, outPtr, n)) : "";
  blood_free(inPtr, inBytes.length || 1);
  blood_free(outPtr, outCap);
  return { data: JSON.parse(text), bytesWritten: n, resized };
}

// 1. mol_analyze: valid aspirin + substructure + Tanimoto + forced tiny-buffer resize
const molAsp = callExport(
  "mol_analyze",
  { smiles: "CC(=O)Oc1ccccc1C(=O)O", query: "c1ccccc1", compare: "CC(=O)Oc1ccccc1C(=O)O" },
  16
);
const molBad = callExport("mol_analyze", { smiles: "C1CCC" });
const molUtf8 = callExport("mol_analyze", { smiles: "CCO€" });

// 2. hgvs_normalize: intronic HGVS, repeat homopolymer SPDI, CPIC lookup, error
const hgvsIntronic = callExport("hgvs_normalize", { hgvs: "NM_000001.1:c.100+1G>T" });
const hgvsSpdi = callExport("hgvs_normalize", {
  seq_id: "NC_SYNTH.1",
  ref_seq: "ATCGGGGAT",
  pos0: 6,
  deleted: "G",
  inserted: "",
  gene: "CYP2C19",
  diplotype: "*2/*17",
});
const hgvsBad = callExport("hgvs_normalize", { hgvs: "x.bad" });

// 3. cdisc_inspect: synthetic XPT v5 + Define-XML 2.1 demo, IBM-370 .A missing, roundtrip, error
const cdiscDemo = callExport("cdisc_inspect", { op: "demo" }, 16);
const cdiscMiss = callExport("cdisc_inspect", { op: "ibm370", hex: "4100000000000000" });
const cdiscNum = callExport("cdisc_inspect", { op: "ibm370", value: 120.5 });
const cdiscBad = callExport("cdisc_inspect", { op: "xpt_hex", xpt_hex: "ZZZZ" });

// 4. csl_format: APA 7 disambiguation + checksums + RIS + UTF-8 title
const cslApa = callExport(
  "csl_format",
  {
    style: "apa7",
    format: "csl_json",
    records: [
      {
        id: "a",
        title: "Étude Alpha",
        author: [{ family: "Nguyen", given: "Lin" }],
        "container-title": "Open Sci J",
        volume: "10",
        issue: "2",
        page: "1-9",
        issued: { "date-parts": [[2025]] },
        DOI: "10.1000/alpha",
      },
      {
        id: "b",
        title: "Zeta Analysis",
        author: [{ family: "Nguyen", given: "Lin" }],
        "container-title": "Open Sci J",
        volume: "10",
        issue: "3",
        page: "10-18",
        issued: { "date-parts": [[2025]] },
        DOI: "10.1000/beta",
      },
    ],
    orcid: "0000-0002-1825-0097",
    doi: "10.1038/nature12373",
    issn: "0378-5955",
    isbn: "978-0-306-40615-7",
  },
  16
);
const cslBad = callExport("csl_format", "{bad-json");

// 5. mavlink_verify: safe + exclusion violation + invalid frame hex
const mavSafe = callExport("mavlink_verify", {
  lat: 0.008,
  lon: 0.01,
  alt_m: 50,
  battery_pct: 60,
  exclusions: [[
    { lat: 0.011, lon: 0.004 },
    { lat: 0.011, lon: 0.009 },
    { lat: 0.015, lon: 0.009 },
    { lat: 0.015, lon: 0.004 },
  ]],
});
const mavExc = callExport("mavlink_verify", {
  lat: 0.013,
  lon: 0.007,
  alt_m: 50,
  battery_pct: 80,
  exclusions: [[
    { lat: 0.011, lon: 0.004 },
    { lat: 0.011, lon: 0.009 },
    { lat: 0.015, lon: 0.009 },
    { lat: 0.015, lon: 0.004 },
  ]],
});
const mavBad = callExport("mavlink_verify", { frame_hex: "not-hex" });

// 6. medunits_eval: summary + out-of-range error + negative glucose + bad sex
const medSum = callExport("medunits_eval", { op: "summary", sex: "female", age_years: 70 });
const medBad = callExport("medunits_eval", { op: "egfr", creatinine_mg_dl: -2 });
const medNegGluc = callExport("medunits_eval", { op: "convert", glucose_mmol_l: -5 });
const medBadSex = callExport("medunits_eval", { op: "egfr", sex: "unknown", age_years: 50, creatinine_mg_dl: 1.0 });

// Regression checks across packages
const molSelfLoop = callExport("mol_analyze", { smiles: "C11" });
const molCaff = callExport("mol_analyze", { smiles: "Cn1cnc2c1c(=O)n(C)c(=O)n2C" });
const molPt = callExport("mol_analyze", { smiles: "N[Pt](N)(Cl)Cl" });
const molCxc = callExport("mol_analyze", { smiles: "CXC" });
const molDangling = callExport("mol_analyze", { smiles: "CC=" });
const molChgOverflow = callExport("mol_analyze", { smiles: "[C" + "+9".repeat(15) + "]" });
const molBadCounts = callExport("mol_analyze", { molfile: "Bad\n  t\n\n  ééééé V2000\nM  END" });
const molCarbocation = callExport("mol_analyze", {
  molfile: "Cation\n  t\n\n  0  0  0     0  0            999 V3000\nM  V30 BEGIN CTAB\nM  V30 COUNTS 1 0 0 0 0\nM  V30 BEGIN ATOM\nM  V30 1 C 0.0 0.0 0.0 CHG=1\nM  V30 END ATOM\nM  V30 END CTAB\nM  END",
});
const hgvsOob = callExport("hgvs_normalize", { hgvs: "c.999A>G", ref_seq: "ACGT" });
const hgvsBadRef = callExport("hgvs_normalize", { hgvs: "g.1T>G", ref_seq: "ACGT" });
const hgvsBadDel = callExport("hgvs_normalize", { hgvs: "g.1_3delT", ref_seq: "ACGT" });
const hgvsOffOvf = callExport("hgvs_normalize", { hgvs: "c.10+9999999999999999999A>G" });
const hgvsUtr = callExport("hgvs_normalize", { hgvs: "c.-10A>G" });
const hgvsUtf8Spdi = callExport("hgvs_normalize", { ref_seq: "ATCG", pos0: 0, deleted: "é", inserted: "é" });
const molQuatN = callExport("mol_analyze", {
  molfile: "QuatN\n  t\n\n  5  4  0  0  0  0  0  0  0  0999 V2000\n    0.0 0.0 0.0 N\n    1.0 0.0 0.0 C\n   -1.0 0.0 0.0 C\n    0.0 1.0 0.0 C\n    0.0 -1.0 0.0 C\n  1  2  1\n  1  3  1\n  1  4  1\n  1  5  1\nM  CHG  1   1   1\nM  END",
});
const molQuatP = callExport("mol_analyze", {
  molfile: "QuatP\n  t\n\n  5  4  0  0  0  0  0  0  0  0999 V2000\n    0.0 0.0 0.0 P\n    1.0 0.0 0.0 C\n   -1.0 0.0 0.0 C\n    0.0 1.0 0.0 C\n    0.0 -1.0 0.0 C\n  1  2  1\n  1  3  1\n  1  4  1\n  1  5  1\nM  CHG  1   1   1\nM  END",
});
const molBadMchgCnt = callExport("mol_analyze", {
  molfile: "BadCnt\n  t\n\n  1  0  0  0  0  0  0  0  0  0999 V2000\n    0.0 0.0 0.0 C\nM  CHG  999999999999 1 1\nM  END",
});
const mavEmptyPts = callExport("mavlink_verify", { inclusion: [{}, {}, {}] });
const mavBadFrameHexType = callExport("mavlink_verify", { frame_hex: 123 });
const mavEmptyHome = callExport("mavlink_verify", { home: {} });
const cslMultiRis = callExport("csl_format", {
  style: "apa7",
  format: "ris",
  input: "TY  - JOUR\nTI  - First Paper\nAU  - Alice, Ann\nJO  - J1\nPY  - 2024\nSP  - 1\nER  - \nTY  - JOUR\nTI  - Second Paper\nAU  - Bob, Ben\nJO  - J2\nPY  - 2025\nSP  - 5\nER  -",
});
const cslBomUtf8Ris = callExport("csl_format", {
  style: "apa7",
  format: "ris",
  input: "\uFEFFTY  - JOUR\nTI  - BOM Test\naétude longue\nAU  - Dupont, Émile\nPY  - 202é\nER  -",
});
const cslNumVolCjk = callExport("csl_format", {
  style: "apa7",
  format: "csl_json",
  records: [
    { id: "j1", title: "One", author: [{ family: "田中", given: "Émile" }], volume: 12, issued: { "date-parts": [[2025]] } },
    { id: "j2", title: "Two", author: [{ family: "佐藤", given: "Aki" }], volume: 12.5, issued: { "date-parts": [[2025]] } },
  ],
});
const mavBadLat = callExport("mavlink_verify", { lat: 999999, lon: 0, alt_m: 10, battery_pct: 80 });
const mavSmallInc = callExport("mavlink_verify", { inclusion: [{ lat: 0, lon: 0 }, { lat: 0, lon: 0.01 }] });
const mavSmallExc = callExport("mavlink_verify", { exclusions: [[{ lat: 0, lon: 0 }, { lat: 0, lon: 0.01 }]] });

// Helper for MAVLink X.25 CRC-16 in JS to construct regression frames
function jsCrc16(arr, extra = null) {
  let crc = 0xFFFF;
  const step = (b) => {
    let t = (b ^ (crc & 0xFF)) & 0xFF;
    t = (t ^ (t << 4)) & 0xFF;
    crc = ((crc >> 8) ^ (t << 8) ^ (t << 3) ^ (t >> 4)) & 0xFFFF;
  };
  for (const b of arr) step(b);
  if (extra !== null) step(extra);
  return crc;
}
function hexOf(bytes) {
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
}
// v1 HEARTBEAT frame (msg_id=0, CRC_EXTRA=50)
const hbBody = [9, 7, 1, 1, 0, 4, 0, 0, 0, 2, 3, 0x81, 4, 3];
const hbCrc = jsCrc16(hbBody, 50);
const mavHeartbeat = callExport("mavlink_verify", { frame_hex: hexOf([0xFE, ...hbBody, hbCrc & 0xFF, hbCrc >> 8]) });
// v2 frame with unknown incompat flag 0x02
const incBody = [1, 0x02, 0, 0, 1, 1, 0, 0, 0, 0];
const incCrc = jsCrc16(incBody, 50);
const mavBadIncompat = callExport("mavlink_verify", { frame_hex: hexOf([0xFD, ...incBody, incCrc & 0xFF, incCrc >> 8]) });
// v1 unknown msg_id=200 (without and with caller-supplied crc_extra=77)
const unkBody = [1, 0, 1, 1, 200, 0x42];
const unkCrc = jsCrc16(unkBody, 77);
const unkHex = hexOf([0xFE, ...unkBody, unkCrc & 0xFF, unkCrc >> 8]);
const mavUnknownNoCe = callExport("mavlink_verify", { frame_hex: unkHex });
const mavUnknownWithCe = callExport("mavlink_verify", { frame_hex: unkHex, crc_extra: 77 });

// Build synthetic XPT v5 with a length-4 numeric variable AGE = 65 (0x42410000)
function buildLen4AgeXptHex() {
  const pushAscii = (buf, s, w) => {
    for (let i = 0; i < w; i++) buf.push(i < s.length ? s.charCodeAt(i) : 32);
  };
  const buf = [];
  pushAscii(buf, "HEADER RECORD*******LIBRARY HEADER RECORD!!!!!!!000000000000000000000000000000", 80);
  pushAscii(buf, "HEADER RECORD*******NAMESTR HEADER RECORD!!!!!!!000000000100000000000000000000", 80);
  // 140-byte NAMESTR for numeric AGE, len=4
  buf.push(0, 1, 0, 0, 0, 4, 0, 1);
  pushAscii(buf, "AGE", 8);
  pushAscii(buf, "Age", 40);
  for (let i = 0; i < 84; i++) buf.push(0);
  while (buf.length % 80 !== 0) buf.push(32);
  pushAscii(buf, "HEADER RECORD*******OBS     HEADER RECORD!!!!!!!000000000000000000000000000000", 80);
  buf.push(0x42, 0x41, 0x00, 0x00);
  while (buf.length % 80 !== 0) buf.push(32);
  return hexOf(buf);
}
const cdiscAge65 = callExport("cdisc_inspect", { op: "xpt_hex", xpt_hex: buildLen4AgeXptHex() });
const cdiscHourIso = callExport("cdisc_inspect", {
  op: "sdtm",
  domain: "VS",
  variables: [
    { name: "STUDYID", label: "Study", sample_date: "2026-04-12T10" },
    { name: "DOMAIN", label: "Domain", sample_date: "" },
    { name: "USUBJID", label: "Subj", sample_date: "" },
    { name: "VSSEQ", label: "Seq", sample_date: "" },
    { name: "VSTESTCD", label: "Code", sample_date: "" },
    { name: "VSTEST", label: "Name", sample_date: "" },
  ],
});

// 7-12: v0.2.0 expansion + mol/csl upgrades
const molPyridiniumPos = callExport("mol_analyze", { smiles: "[n+]1ccccc1" });
const molPhospholide = callExport("mol_analyze", { smiles: "[p-]1cccc1" });
const molRxn = callExport("mol_analyze", { reaction: "FeS2 + O2 -> Fe2O3 + SO2", reactant_grams: [100, 100] });
const molFormula = callExport("mol_analyze", { formula: "CuSO4*5H2O" });
const cslBibtex = callExport("csl_format", {
  style: "apa7",
  format: "bibtex",
  emit_bibtex: true,
  input: "@article{smith2026,\n  author = {Smith, Jane and M{\\\"u}ller, Karl},\n  title = {Deterministic Science Tools},\n  journal = {Open Lab J},\n  year = {2026},\n  volume = {12},\n  number = {3},\n  pages = {10--22},\n  doi = {10.1000/test}\n}",
});
const specMgf = callExport("spectra_analyze", {
  mgf: "BEGIN IONS\nTITLE=Synthetic MS2\nPEPMASS=200.1000 5000\nCHARGE=1+\n100.0500 1000\n156.1102 450\n182.0894 800\nEND IONS",
  tolerance_da: 0.02,
}, 16);
const specBad = callExport("spectra_analyze", { mgf: "not-mgf" });
const cifSi = callExport("cif_analyze", {
  cif: "data_si\n_cell_length_a 5.4309(2)\n_cell_length_b 5.4309(2)\n_cell_length_c 5.4309(2)\n_cell_angle_alpha 90\n_cell_angle_beta 90\n_cell_angle_gamma 90\n_symmetry_Int_Tables_number 227\n_cell_formula_units_Z 8\nloop_\n_atom_site_label\n_atom_site_type_symbol\n_atom_site_fract_x\n_atom_site_fract_y\n_atom_site_fract_z\nSi1 Si 0.0 0.0 0.0\nSi2 Si 0.25 0.25 0.25\n",
}, 16);
const cifBad = callExport("cif_analyze", { cif: "data_bad\n_cell_length_a -1\n_cell_length_b 5\n_cell_length_c 5\n_cell_angle_alpha 90\n_cell_angle_beta 90\n_cell_angle_gamma 90\n" });
const phyloRf = callExport("phylo_analyze", {
  newick: "((A:0.1,B:0.1)95:0.2,(C:0.15,D:0.15)88:0.15);",
  compare_newick: "((A:0.1,C:0.1):0.2,(B:0.15,D:0.15):0.15);",
}, 16);
const phyloAlign = callExport("phylo_analyze", {
  op: "align",
  mode: "global",
  seq_a: "ACGTACGT",
  seq_b: "ACGTTCGT",
});
const phyloBad = callExport("phylo_analyze", { newick: "(A:-1,B:1);" });
const orbitIss = callExport("orbit_propagate", {
  tle: "ISS (ZARYA)\n1 25544U 98067A   26365.50000000  .00016717  00000-0  29808-3 0  9995\n2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.72125391563537",
  verify_checksum: false,
  duration_min: 95,
  step_min: 10,
  obs_lat_deg: 41.25,
  obs_lon_deg: -95.93,
}, 16);
const orbitBadCsum = callExport("orbit_propagate", {
  tle: "BAD\n1 25544U 98067A   26365.50000000  .00016717  00000-0  29808-3 0  9990\n2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.72125391563537",
});
const kinMm = callExport("kinetics_fit", {
  op: "mm",
  substrate: [0.5, 1, 2, 5, 10, 20, 50],
  rate: [20, 33.3333, 50, 71.4286, 83.3333, 90.9091, 96.1538],
  enzyme_conc: 0.01,
}, 16);
const kinBad = callExport("kinetics_fit", { op: "mm", substrate: [1, 2], rate: [1, 2] });
const metCodata = callExport("metrology_eval", { op: "codata", symbol: "c" });
const metIapws = callExport("metrology_eval", { op: "iapws", temp_k: 373.124 });
const metGum = callExport("metrology_eval", {
  op: "gum",
  value: 10.024,
  k: 2,
  inputs: [
    { name: "length", c: 1.0, u: 0.008, dof: 10 },
    { name: "temp", c: 1.0, u: 0.004, dof: 8 },
  ],
  corr: [[1, 0], [0, 1]],
});
const metNonPsd = callExport("metrology_eval", {
  op: "gum",
  value: 1.0,
  inputs: [
    { name: "a", c: 1, u: 0.1 },
    { name: "b", c: 1, u: 0.1 },
    { name: "c", c: 1, u: 0.1 },
  ],
  corr: [[1, 0.9, 0.9], [0.9, 1, -0.9], [0.9, -0.9, 1]],
});

const checks = [
  ["mol_valid_aspirin_resize", molAsp.resized && molAsp.data.ok === true && molAsp.data.formula === "C9H8O4" && molAsp.data.substructure_match === true && Math.abs(molAsp.data.tanimoto - 1.0) < 1e-6 && molAsp.data.svg.includes("<svg ")],
  ["mol_unclosed_ring_err", molBad.data.ok === false],
  ["mol_self_loop_rejected", molSelfLoop.data.ok === false],
  ["mol_caffeine_tpsa_61_82", molCaff.data.ok === true && Math.abs(molCaff.data.tpsa - 61.82) < 1e-2],
  ["mol_utf8_err_no_trap", molUtf8.data.ok === false],
  ["mol_pt_unsupported_err", molPt.data.ok === false],
  ["mol_cxc_rejected", molCxc.data.ok === false],
  ["mol_dangling_bond_rejected", molDangling.data.ok === false],
  ["mol_charge_overflow_err_no_trap", molChgOverflow.data.ok === false],
  ["mol_v2000_nonascii_counts_no_trap", molBadCounts.data.ok === false],
  ["mol_carbocation_ch3_plus", molCarbocation.data.ok === true && molCarbocation.data.formula === "CH3"],
  ["mol_quat_n_p_no_over_h", molQuatN.data.ok === true && molQuatN.data.formula === "C4H12N" && molQuatP.data.ok === true && molQuatP.data.formula === "C4H12P"],
  ["mol_bad_mchg_count_err", molBadMchgCnt.data.ok === false],
  ["hgvs_intronic_parsed", hgvsIntronic.data.ok === true && hgvsIntronic.data.parsed.offset_start === 1],
  ["hgvs_spdi_left_aligned_and_cpic", hgvsSpdi.data.ok === true && hgvsSpdi.data.spdi === "NC_SYNTH.1:3:G:" && hgvsSpdi.data.cpic.phenotype === "Intermediate Metabolizer"],
  ["hgvs_bad_syntax_err", hgvsBad.data.ok === false],
  ["hgvs_oob_err_not_swallowed", hgvsOob.data.ok === false],
  ["hgvs_bad_ref_allele_err", hgvsBadRef.data.ok === false],
  ["hgvs_bad_del_allele_err", hgvsBadDel.data.ok === false],
  ["hgvs_intronic_offset_overflow_err", hgvsOffOvf.data.ok === false],
  ["hgvs_utr_rejected_clearly", hgvsUtr.data.ok === false && hgvsUtr.data.error.includes("UTR")],
  ["hgvs_utf8_spdi_no_trap", hgvsUtf8Spdi.data.ok === false],
  ["cdisc_demo_resize_valid", cdiscDemo.resized && cdiscDemo.data.ok === true && cdiscDemo.data.dataset.rows.length === 2 && cdiscDemo.data.define_xml_report.valid === true],
  ["cdisc_ibm370_missing_dot_A", cdiscMiss.data.ok === true && cdiscMiss.data.missing === ".A"],
  ["cdisc_ibm370_roundtrip_120_5", cdiscNum.data.ok === true && Math.abs(cdiscNum.data.roundtrip - 120.5) < 1e-9],
  ["cdisc_xpt_len4_age_65", cdiscAge65.data.ok === true && cdiscAge65.data.dataset.rows[0][0] === 65],
  ["cdisc_sdtm_hour_iso8601_valid", cdiscHourIso.data.ok === true && cdiscHourIso.data.report.valid === true],
  ["cdisc_bad_hex_err", cdiscBad.data.ok === false],
  ["csl_apa7_disambig_utf8_checksums_resize", cslApa.resized && cslApa.data.ok === true && cslApa.data.entries[0].year_label === "2025a" && cslApa.data.entries[1].year_label === "2025b" && cslApa.data.entries[0].bibliography.includes("Étude Alpha") && cslApa.data.entries[1].bibliography.includes("Zeta Analysis") && cslApa.data.checksums.orcid === true && cslApa.data.checksums.doi === true && cslApa.data.checksums.issn === true && cslApa.data.checksums.isbn === true],
  ["csl_multi_record_ris", cslMultiRis.data.ok === true && cslMultiRis.data.count === 2],
  ["csl_bom_nonascii_ris_no_trap", cslBomUtf8Ris.data.ok === true && cslBomUtf8Ris.data.count === 1 && cslBomUtf8Ris.data.entries[0].bibliography.includes("É.") && !cslBomUtf8Ris.data.entries[0].bibliography.includes("..")],
  ["csl_numeric_vol_cjk_no_false_suffix", cslNumVolCjk.data.ok === true && cslNumVolCjk.data.entries.every((e) => e.year_label === "2025") && cslNumVolCjk.data.entries.some((e) => e.bibliography.includes("*12*")) && cslNumVolCjk.data.entries.some((e) => e.bibliography.includes("*12.5*"))],
  ["csl_bad_json_err", cslBad.data.ok === false],
  ["mavlink_safe_v2", mavSafe.data.ok === true && mavSafe.data.version === "v2" && mavSafe.data.geofence.safe === true && mavSafe.data.geofence.position_available === true],
  ["mavlink_exclusion_caught", mavExc.data.ok === true && mavExc.data.geofence.safe === false && mavExc.data.geofence.inside_exclusion === true],
  ["mavlink_heartbeat_no_position_not_safe", mavHeartbeat.data.ok === true && mavHeartbeat.data.position === null && mavHeartbeat.data.geofence.position_available === false && mavHeartbeat.data.geofence.safe === false],
  ["mavlink_bad_incompat_rejected", mavBadIncompat.data.ok === false],
  ["mavlink_unknown_msg_rejected", mavUnknownNoCe.data.ok === false],
  ["mavlink_unknown_msg_with_crc_extra", mavUnknownWithCe.data.ok === true && mavUnknownWithCe.data.msg_id === 200 && mavUnknownWithCe.data.geofence.position_available === false],
  ["mavlink_short_inclusion_rejected", mavSmallInc.data.ok === false],
  ["mavlink_short_exclusion_rejected", mavSmallExc.data.ok === false],
  ["mavlink_empty_point_objs_rejected", mavEmptyPts.data.ok === false && mavEmptyHome.data.ok === false],
  ["mavlink_nonstring_frame_hex_rejected", mavBadFrameHexType.data.ok === false],
  ["mavlink_bad_lat_rejected", mavBadLat.data.ok === false],
  ["mavlink_bad_hex_err", mavBad.data.ok === false],
  ["medunits_summary_ledd_disclaimer", medSum.data.ok === true && medSum.data.ledd_mg === 650 && medSum.data.disclaimer.includes("non-diagnostic")],
  ["medunits_neg_creatinine_err", medBad.data.ok === false],
  ["medunits_neg_glucose_err", medNegGluc.data.ok === false],
  ["medunits_bad_sex_err", medBadSex.data.ok === false],
  ["mol_pyridinium_nplus_deg2_kekulize", molPyridiniumPos.data.ok === true && molPyridiniumPos.data.formula === "C5H5N"],
  ["mol_phospholide_anion_ok", molPhospholide.data.ok === true && molPhospholide.data.formula === "C4H4P"],
  ["mol_reaction_balance_fes2", molRxn.data.ok === true && molRxn.data.coefficients?.join(",") === "4,11,2,8" && Boolean(molRxn.data.limiting_reagent)],
  ["mol_formula_cuso4_hydrate", molFormula.data.ok === true && Math.abs(molFormula.data.mol_weight - 249.68) < 0.2],
  ["csl_bibtex_import_export", cslBibtex.data.ok === true && cslBibtex.data.count === 1 && cslBibtex.data.entries[0].bibliography.includes("Müller") && typeof cslBibtex.data.bibtex === "string" && cslBibtex.data.bibtex.includes("@article")],
  ["spectra_mgf_neutral_loss_svg_resize", specMgf.resized && specMgf.data.ok === true && specMgf.data.peak_count === 3 && specMgf.data.neutral_losses.length >= 1 && specMgf.data.svg.includes("<svg ") && !specMgf.data.svg.includes("style=")],
  ["spectra_bad_mgf_err", specBad.data.ok === false],
  ["cif_silicon_volume_svg_resize", cifSi.resized && cifSi.data.ok === true && cifSi.data.crystal_system === "cubic" && Math.abs(cifSi.data.volume_ang3 - 160.18) < 0.5 && cifSi.data.svg.includes("<svg ") && !cifSi.data.svg.includes("style=")],
  ["cif_negative_cell_err", cifBad.data.ok === false],
  ["phylo_newick_rf_svg_resize", phyloRf.resized && phyloRf.data.ok === true && phyloRf.data.leaf_count === 4 && phyloRf.data.rf_distance === 2 && phyloRf.data.svg.includes("<svg ") && !phyloRf.data.svg.includes("style=")],
  ["phylo_nw_alignment_cigar", phyloAlign.data.ok === true && phyloAlign.data.cigar === "8M"],
  ["phylo_neg_branch_err", phyloBad.data.ok === false],
  ["orbit_iss_kepler_j2_svg_resize", orbitIss.resized && orbitIss.data.ok === true && orbitIss.data.model === "kepler_j2_secular" && orbitIss.data.ground_track.length >= 10 && orbitIss.data.svg.includes("<svg ") && !orbitIss.data.svg.includes("style=")],
  ["orbit_bad_checksum_err", orbitBadCsum.data.ok === false],
  ["kinetics_mm_fit_svg_resize", kinMm.resized && kinMm.data.ok === true && Math.abs(kinMm.data.vmax - 100) < 0.5 && Math.abs(kinMm.data.km - 2) < 0.05 && kinMm.data.svg.includes("<svg ") && !kinMm.data.svg.includes("style=")],
  ["kinetics_short_input_err", kinBad.data.ok === false],
  ["metrology_codata_c_exact", metCodata.data.ok === true && metCodata.data.constant.value === 299792458 && metCodata.data.constant.exact === true],
  ["metrology_iapws_boiling_point", metIapws.data.ok === true && Math.abs(metIapws.data.p_sat_kpa - 101.325) < 0.1],
  ["metrology_gum_formatted", metGum.data.ok === true && metGum.data.expanded_u > 0 && typeof metGum.data.formatted === "string"],
  ["metrology_gum_non_psd_rejected", metNonPsd.data.ok === false],
  ["orbit_tiny_step_no_trap", callExport("orbit_propagate", { tle: "ISS (SYNTHETIC)\n1 25544U 98067A   26365.50000000  .00016717  00000-0  29808-3 0  9995\n2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.72125391563537", verify_checksum: false, duration_min: 100, step_min: 1e-30 }).data.ok === true],
  ["phylo_huge_gap_penalty_rejected", callExport("phylo_analyze", { op: "align", seq_a: "ACGT", seq_b: "ACGT", gap_open: -1e30, gap_extend: -1 }).data.ok === false],
  ["mol_huge_product_idx_rejected", callExport("mol_analyze", { reaction: "FeS2 + O2 -> Fe2O3 + SO2", desired_product_index: 1e30 }).data.ok === false],
  ["cif_huge_occupancy_rejected", callExport("cif_analyze", { cif: "data_x\n_cell_length_a 5\n_cell_length_b 5\n_cell_length_c 5\nloop_\n_atom_site_label\n_atom_site_type_symbol\n_atom_site_fract_x\n_atom_site_fract_y\n_atom_site_fract_z\n_atom_site_occupancy\nSi1 Si 0 0 0 1e30\n" }).data.ok === false],
  ["orbit_huge_t0_rejected", callExport("orbit_propagate", { n_rev_day: 15.5, t0_min: 1e20 }).data.ok === false && callExport("orbit_propagate", { n_rev_day: 15.5, mean_anom_deg: 1e60 }).data.ok === false],
  ["mol_neg9_charge_no_trap", callExport("mol_analyze", { smiles: "[C-9]" }).data.ok === true],
  ["spectra_one_point_zero_no_panic", callExport("spectra_analyze", { jcamp: "##TITLE=OnePt\n##XYDATA=(X++(Y..Y))\n100 0\n##END=" }).data.ok === false || callExport("spectra_analyze", { jcamp: "##TITLE=OnePt\n##XYDATA=(X++(Y..Y))\n100 0\n##END=" }).data.svg.includes("<svg ")],
  ["spectra_xyw_peak_table_rejected", callExport("spectra_analyze", { jcamp: "##TITLE=XYW\n##PEAK TABLE=(XYW..XYW)\n100 10 1\n##END=" }).data.ok === false],
  ["cif_hm_p43212_tetragonal", callExport("cif_analyze", { cif: "data_t\n_symmetry_space_group_name_H-M 'P 43 21 2'\n_cell_length_a 5\n_cell_length_b 5\n_cell_length_c 8\n" }).data.crystal_system === "tetragonal"],
  ["cif_hm_p121c1_monoclinic", callExport("cif_analyze", { cif: "data_m\n_symmetry_space_group_name_H-M 'P 1 21/c 1'\n_cell_length_a 5\n_cell_length_b 6\n_cell_length_c 7\n_cell_angle_beta 100\n" }).data.crystal_system === "monoclinic"],
  ["cif_hm_compact_pna21_orthorhombic", callExport("cif_analyze", { cif: "data_o\n_symmetry_space_group_name_H-M Pna21\n_cell_length_a 5\n_cell_length_b 6\n_cell_length_c 7\n" }).data.crystal_system === "orthorhombic" && callExport("cif_analyze", { cif: "data_o2\n_symmetry_space_group_name_H-M Cmce\n_cell_length_a 5\n_cell_length_b 6\n_cell_length_c 7\n" }).data.crystal_system === "orthorhombic" && callExport("cif_analyze", { cif: "data_m2\n_symmetry_space_group_name_H-M P121/c1\n_cell_length_a 5\n_cell_length_b 6\n_cell_length_c 7\n_cell_angle_beta 100\n" }).data.crystal_system === "monoclinic"],
  ["cif_hm_compact_p_43m_cubic", callExport("cif_analyze", { cif: "data_c1\n_symmetry_space_group_name_H-M P-43m\n_cell_length_a 5\n_cell_length_b 5\n_cell_length_c 5\n" }).data.crystal_system === "cubic" && callExport("cif_analyze", { cif: "data_c2\n_symmetry_space_group_name_H-M I-43d\n_cell_length_a 5\n_cell_length_b 5\n_cell_length_c 5\n" }).data.crystal_system === "cubic" && callExport("cif_analyze", { cif: "data_t2\n_symmetry_space_group_name_H-M P43212\n_cell_length_a 5\n_cell_length_b 5\n_cell_length_c 8\n" }).data.crystal_system === "tetragonal"],
  ["cif_hm_compact_p213_cubic", callExport("cif_analyze", { cif: "data_c3\n_symmetry_space_group_name_H-M P213\n_cell_length_a 5\n_cell_length_b 5\n_cell_length_c 5\n" }).data.crystal_system === "cubic"],
];

const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
if (failed.length > 0) {
  console.error(`[FAIL] WASM checks failed: ${failed.join(", ")}`);
  console.error({ molAsp, molBad, molUtf8, hgvsIntronic, hgvsSpdi, cdiscDemo, cdiscMiss, cdiscNum, cslApa, mavSafe, mavExc, medSum });
  process.exit(1);
}

const gz = zlib.gzipSync(bytes, { level: 9 }).length;
const br = zlib.brotliCompressSync(bytes).length;
console.log(JSON.stringify({
  ok: true,
  wasm: path.basename(wasmPath),
  imports: imports.length,
  exports: requiredExports,
  checksPassed: checks.length,
  sizeBytes: {
    raw: bytes.length,
    gzip: gz,
    brotli: br,
    rawKiB: Number((bytes.length / 1024).toFixed(1)),
    gzipKiB: Number((gz / 1024).toFixed(1)),
    brotliKiB: Number((br / 1024).toFixed(1)),
  },
}, null, 2));
