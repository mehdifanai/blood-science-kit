const TABS = [
  {
    id: "mol",
    label: "mol",
    exportName: "mol_analyze",
    title: "Cheminformatics Kernel (OpenSMILES / Molfile V2000 & V3000)",
    presets: [
      {
        name: "Aspirin",
        payload: {
          smiles: "CC(=O)Oc1ccccc1C(=O)O",
          query: "c1ccccc1",
          compare: "Cc1ccccc1O",
        },
      },
      {
        name: "Caffeine",
        payload: {
          smiles: "Cn1cnc2c1c(=O)n(C)c(=O)n2C",
          query: "C(=O)",
          compare: "Cn1cnc2c1c(=O)n(C)c(=O)n2C",
        },
      },
      {
        name: "Molfile V2000 Ethanol",
        payload: {
          molfile: "Ethanol\n  blood_mol\n\n  3  2  0  0  0  0  0  0  0  0999 V2000\n    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0\n    1.2990    0.7500    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0\n    2.5981    0.0000    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0\n  1  2  1  0\n  2  3  1  0\nM  END",
        },
      },
      {
        name: "Balance FeS2 + O2",
        payload: {
          reaction: "FeS2 + O2 -> Fe2O3 + SO2",
          reactant_grams: [100, 100],
        },
      },
      {
        name: "Hydrate CuSO4*5H2O",
        payload: { formula: "CuSO4*5H2O" },
      },
      {
        name: "Invalid Ring",
        payload: { smiles: "C1CCC" },
      },
    ],
  },
  {
    id: "hgvs",
    label: "hgvs",
    exportName: "hgvs_normalize",
    title: "HGVS 20.05 Parser, SPDI Normalization & Educational CPIC PGx",
    presets: [
      {
        name: "SPDI Homopolymer + CYP2C19",
        payload: {
          seq_id: "NC_SYNTH.1",
          ref_seq: "ATCGGGGATAGCAATTTTAAACCCGGGTTTAAA",
          pos0: 6,
          deleted: "G",
          inserted: "",
          gene: "CYP2C19",
          diplotype: "*2/*17",
        },
      },
      {
        name: "Intronic c.100+1G>T + CYP2D6",
        payload: {
          hgvs: "NM_000001.1:c.100+1G>T",
          gene: "CYP2D6",
          diplotype: "*4/*4",
        },
      },
      {
        name: "Protein p.Gly12Asp + DPYD",
        payload: {
          hgvs: "NP_000001.1:p.Gly12Asp",
          gene: "DPYD",
          diplotype: "*1/*2A",
        },
      },
      {
        name: "SLCO1B1 + TPMT Example",
        payload: {
          hgvs: "g.4_6dup",
          ref_seq: "ATCGGGGAT",
          gene: "SLCO1B1",
          diplotype: "*1/*15",
        },
      },
    ],
  },
  {
    id: "cdisc",
    label: "cdisc",
    exportName: "cdisc_inspect",
    title: "SAS Transport XPT v5/v8, IBM-370 Float & Define-XML 2.1",
    presets: [
      {
        name: "Synthetic XPT v5 + Define-XML 2.1",
        payload: { op: "demo" },
      },
      {
        name: "IBM-370 Encode 120.5",
        payload: { op: "ibm370", value: 120.5 },
      },
      {
        name: "IBM-370 Special Missing .A",
        payload: { op: "ibm370", hex: "4100000000000000" },
      },
      {
        name: "SDTM Domain Violations",
        payload: {
          op: "sdtm",
          domain: "VS",
          variables: [
            {
              name: "TOOLONGNAME",
              label: "A label exceeding the forty character SAS Transport v5 ceiling",
              sample_date: "2025-02-29",
            },
          ],
        },
      },
    ],
  },
  {
    id: "csl",
    label: "csl",
    exportName: "csl_format",
    title: "CSL 1.0.2 Citation Processor & Identifier Checksums",
    presets: [
      {
        name: "APA 7 Disambiguation + IDs",
        payload: {
          style: "apa7",
          format: "csl_json",
          records: [
            {
              id: "r1",
              title: "Synthetic Benchmark Methods",
              author: [{ family: "Nguyen", given: "Lin" }],
              "container-title": "Open Science Journal",
              volume: "12",
              issue: "3",
              page: "101-112",
              issued: { "date-parts": [[2025]] },
              DOI: "10.1000/alpha",
            },
            {
              id: "r2",
              title: "Reproducible Workflows in Practice",
              author: [{ family: "Nguyen", given: "Lin" }],
              "container-title": "Open Science Journal",
              volume: "12",
              issue: "4",
              page: "201-215",
              issued: { "date-parts": [[2025]] },
              DOI: "10.1000/beta",
            },
          ],
          orcid: "0000-0002-1825-0097",
          doi: "10.1038/nature12373",
          issn: "0378-5955",
          isbn: "978-0-306-40615-7",
        },
      },
      {
        name: "RIS -> Vancouver",
        payload: {
          style: "vancouver",
          format: "ris",
          input: "TY  - JOUR\nTI  - Pure-Blood Scientific Tooling\nAU  - Patel, Maya\nAU  - Chen, Eli\nJO  - J Open Syst\nVL  - 4\nIS  - 1\nSP  - 10\nEP  - 22\nPY  - 2026\nDO  - 10.1000/synth\nER  -",
        },
      },
      {
        name: "PubMed XML -> IEEE",
        payload: {
          style: "ieee",
          format: "xml",
          input: "<PubmedArticle><ArticleTitle>Deterministic Citation Verification</ArticleTitle><ISOAbbreviation>Open Inf</ISOAbbreviation><Volume>8</Volume><Issue>2</Issue><MedlinePgn>14-29</MedlinePgn><Year>2026</Year><Author><LastName>Kim</LastName><ForeName>Alex</ForeName></Author><ArticleId IdType=\"doi\">10.1000/demo</ArticleId></PubmedArticle>",
        },
      },
      {
        name: "BibTeX Import & Export",
        payload: {
          style: "apa7",
          format: "bibtex",
          emit_bibtex: true,
          input: "@article{smith2026,\n  author = {Smith, Jane and M{\\\"u}ller, Karl},\n  title = {Deterministic Science Tools},\n  journal = {Open Lab J},\n  year = {2026},\n  volume = {12},\n  number = {3},\n  pages = {10--22},\n  doi = {10.1000/test}\n}",
        },
      },
    ],
  },
  {
    id: "mavlink",
    label: "mavlink",
    exportName: "mavlink_verify",
    title: "MAVLink v1/v2 Packet Codec, Geofence & RTL Battery Verifier",
    presets: [
      {
        name: "Safe Mission Envelope",
        payload: {
          lat: 0.008,
          lon: 0.01,
          alt_m: 60,
          battery_pct: 65,
          home: { lat: 0.0065, lon: 0.0155 },
          inclusion: [
            { lat: 0.0, lon: 0.0 },
            { lat: 0.0, lon: 0.025 },
            { lat: 0.018, lon: 0.025 },
            { lat: 0.018, lon: 0.0 },
          ],
          exclusions: [[
            { lat: 0.011, lon: 0.004 },
            { lat: 0.011, lon: 0.009 },
            { lat: 0.015, lon: 0.009 },
            { lat: 0.015, lon: 0.004 },
          ]],
        },
      },
      {
        name: "Exclusion Zone Breach",
        payload: {
          lat: 0.013,
          lon: 0.007,
          alt_m: 60,
          battery_pct: 80,
          home: { lat: 0.0065, lon: 0.0155 },
          inclusion: [
            { lat: 0.0, lon: 0.0 },
            { lat: 0.0, lon: 0.025 },
            { lat: 0.018, lon: 0.025 },
            { lat: 0.018, lon: 0.0 },
          ],
          exclusions: [[
            { lat: 0.011, lon: 0.004 },
            { lat: 0.011, lon: 0.009 },
            { lat: 0.015, lon: 0.009 },
            { lat: 0.015, lon: 0.004 },
          ]],
        },
      },
      {
        name: "Low RTL Battery Reserve",
        payload: {
          lat: 0.008,
          lon: 0.002,
          alt_m: 110,
          battery_pct: 15,
          reserve_pct: 25,
          max_range_m: 3000,
        },
      },
    ],
  },
  {
    id: "medunits",
    label: "medunits",
    exportName: "medunits_eval",
    title: "Unit-Safe Clinical Types & Educational Reference Calculators",
    presets: [
      {
        name: "Clinical Summary",
        payload: { op: "summary", sex: "female", age_years: 70, creatinine_mg_dl: 1.1, qt_ms: 420, hr_bpm: 72 },
      },
      {
        name: "CKD-EPI 2021 eGFR",
        payload: { op: "egfr", sex: "male", age_years: 52, creatinine_mg_dl: 1.05 },
      },
      {
        name: "MELD 3.0",
        payload: { op: "meld3", sex: "female", bilirubin_mg_dl: 3.0, inr: 1.8, creatinine_mg_dl: 1.6, sodium_meq_l: 131, albumin_g_dl: 2.9 },
      },
      {
        name: "Parkinson's LEDD",
        payload: {
          op: "ledd",
          items: [
            { drug: "levodopa_ir", mg_per_day: 400 },
            { drug: "levodopa_cr", mg_per_day: 200 },
            { drug: "pramipexole", mg_per_day: 1.5 },
            { drug: "rasagiline", mg_per_day: 1.0 },
          ],
        },
      },
    ],
  },
  {
    id: "spectra",
    label: "spectra",
    exportName: "spectra_analyze",
    title: "Spectroscopy & Tandem MS Kernel (JCAMP-DX / MGF / Cosine Similarity)",
    presets: [
      {
        name: "MS2 MGF + Neutral Losses",
        payload: {
          mgf: "BEGIN IONS\nTITLE=Synthetic Peptide MS2\nPEPMASS=200.1000 5000\nCHARGE=1+\nRTINSECONDS=412.5\n100.0500 1000\n120.0600 620\n156.1102 450\n172.1051 540\n182.0894 800\nEND IONS",
          tolerance_da: 0.02,
          theoretical_mz: 200.1005,
        },
      },
      {
        name: "JCAMP-DX IR Profile",
        payload: {
          jcamp: "##TITLE=Synthetic IR Band\n##DATA TYPE=INFRARED SPECTRUM\n##XUNITS=1/CM\n##YUNITS=ABSORBANCE\n##FIRSTX=1600\n##LASTX=1800\n##DELTAX=20\n##XYDATA=(X++(Y..Y))\n1600 0.05 0.12 0.35 0.82 0.44 0.18\n1720 0.10 0.65 0.96 0.52 0.08\n##END=",
        },
      },
      {
        name: "Cosine Library Match",
        payload: {
          peaks: [
            { mz: 100.05, intensity: 1000 },
            { mz: 150.08, intensity: 600 },
            { mz: 181.99, intensity: 400 },
          ],
          reference_peaks: [
            { mz: 100.051, intensity: 980 },
            { mz: 150.079, intensity: 590 },
            { mz: 181.989, intensity: 420 },
          ],
          tolerance_da: 0.02,
        },
      },
    ],
  },
  {
    id: "cif",
    label: "cif",
    exportName: "cif_analyze",
    title: "IUCr CIF 1.1 Crystallography, Reciprocal Cell & Powder XRD",
    presets: [
      {
        name: "Cubic Silicon (Fd-3m)",
        payload: {
          cif: "data_silicon\n_cell_length_a 5.4309(2)\n_cell_length_b 5.4309(2)\n_cell_length_c 5.4309(2)\n_cell_angle_alpha 90\n_cell_angle_beta 90\n_cell_angle_gamma 90\n_symmetry_space_group_name_H-M 'F d -3 m'\n_symmetry_Int_Tables_number 227\n_cell_formula_units_Z 8\nloop_\n_atom_site_label\n_atom_site_type_symbol\n_atom_site_fract_x\n_atom_site_fract_y\n_atom_site_fract_z\n_atom_site_occupancy\nSi1 Si 0.0 0.0 0.0 1.0\nSi2 Si 0.0 0.5 0.5 1.0\nSi3 Si 0.5 0.0 0.5 1.0\nSi4 Si 0.5 0.5 0.0 1.0\nSi5 Si 0.25 0.25 0.25 1.0\nSi6 Si 0.25 0.75 0.75 1.0\nSi7 Si 0.75 0.25 0.75 1.0\nSi8 Si 0.75 0.75 0.25 1.0\n",
          cutoff_angstrom: 2.6,
        },
      },
      {
        name: "Hexagonal Graphite",
        payload: {
          cif: "data_graphite\n_cell_length_a 2.4612\n_cell_length_b 2.4612\n_cell_length_c 6.7079\n_cell_angle_alpha 90\n_cell_angle_beta 90\n_cell_angle_gamma 120\n_symmetry_Int_Tables_number 194\n_cell_formula_units_Z 4\nloop_\n_atom_site_label\n_atom_site_type_symbol\n_atom_site_fract_x\n_atom_site_fract_y\n_atom_site_fract_z\nC1 C 0.0 0.0 0.25\nC2 C 0.3333 0.6667 0.25\n",
          cutoff_angstrom: 2.0,
        },
      },
      {
        name: "Cubic Perovskite (SrTiO3)",
        payload: {
          cif: "data_srtio3\n_cell_length_a 3.905\n_cell_length_b 3.905\n_cell_length_c 3.905\n_cell_angle_alpha 90\n_cell_angle_beta 90\n_cell_angle_gamma 90\n_symmetry_Int_Tables_number 221\n_cell_formula_units_Z 1\nloop_\n_atom_site_label\n_atom_site_type_symbol\n_atom_site_fract_x\n_atom_site_fract_y\n_atom_site_fract_z\nSr1 Sr 0.0 0.0 0.0\nTi1 Ti 0.5 0.5 0.5\nO1 O 0.5 0.5 0.0\nO2 O 0.5 0.0 0.5\nO3 O 0.0 0.5 0.5\n",
          cutoff_angstrom: 2.8,
        },
      },
    ],
  },
  {
    id: "phylo",
    label: "phylo",
    exportName: "phylo_analyze",
    title: "Newick Phylogenetics, Robinson-Foulds, UPGMA & FASTA Alignment",
    presets: [
      {
        name: "Newick + RF Quartet",
        payload: {
          newick: "((Human:0.06,Chimp:0.06)99:0.08,(Gorilla:0.10,Orang:0.14)92:0.04)Primate;",
          compare_newick: "((Human:0.06,Gorilla:0.10):0.08,(Chimp:0.06,Orang:0.14):0.04);",
        },
      },
      {
        name: "BLOSUM62 Local Align",
        payload: {
          op: "align",
          mode: "local",
          seq_a: "MKTLLLTLVVVTIVCLDLGYT",
          seq_b: "LLLTIVCLDLG",
        },
      },
      {
        name: "UPGMA from FASTA",
        payload: {
          op: "upgma",
          fasta: ">TaxA\nACGTACGTACGTACGT\n>TaxB\nACGTACGTACGTTCGT\n>TaxC\nACGTACGGACGTTCGA\n>TaxD\nTCGTACGGTCGTTCCA\n",
        },
      },
    ],
  },
  {
    id: "orbit",
    label: "orbit",
    exportName: "orbit_propagate",
    title: "NORAD TLE Verifier & Analytical Kepler + J2 Ground Track",
    presets: [
      {
        name: "ISS-Like LEO Track",
        payload: {
          tle: "ISS (SYNTHETIC)\n1 25544U 98067A   26365.50000000  .00016717  00000-0  29808-3 0  9995\n2 25544  51.6416 247.4627 0006703 130.5360 325.0288 15.72125391563537",
          verify_checksum: false,
          duration_min: 95,
          step_min: 5,
          obs_lat_deg: 41.2565,
          obs_lon_deg: -95.9345,
          obs_alt_m: 330,
          mask_deg: 10,
        },
      },
      {
        name: "Sun-Synchronous Orbit",
        payload: {
          tle: "SSO DEMO\n1 90001U 26001A   26365.00000000  .00000000  00000-0  00000-0 0  9991\n2 90001  98.1818 120.0000 0001500  90.0000  45.0000 14.58000000000012",
          verify_checksum: false,
          duration_min: 100,
          step_min: 5,
        },
      },
    ],
  },
  {
    id: "kinetics",
    label: "kinetics",
    exportName: "kinetics_fit",
    title: "Nonlinear Enzyme Kinetics, 4PL Hill Dose-Response & Arrhenius",
    presets: [
      {
        name: "Michaelis-Menten + Inhibitor",
        payload: {
          op: "mm",
          substrate: [0.5, 1, 2, 5, 10, 20, 50],
          rate: [20, 33.3333, 50, 71.4286, 83.3333, 90.9091, 96.1538],
          enzyme_conc: 0.01,
          inhibitor_mode: "competitive",
          inhibitor_conc: 4.0,
          ki: 2.0,
        },
      },
      {
        name: "4PL Hill + Cheng-Prusoff",
        payload: {
          op: "hill",
          dose: [0.01, 0.05, 0.2, 1, 5, 25, 100],
          response: [5.2, 6.8, 13.5, 42.0, 81.2, 93.8, 95.5],
          substrate_conc: 2.0,
          km: 2.0,
        },
      },
      {
        name: "Arrhenius / Eyring",
        payload: {
          op: "arrhenius",
          temp_k: [280, 290, 300, 310, 320, 330],
          rate_k: [0.012, 0.025, 0.051, 0.098, 0.183, 0.329],
        },
      },
    ],
  },
  {
    id: "metrology",
    label: "metrology",
    exportName: "metrology_eval",
    title: "CODATA 2022 SI, JCGM 100 (GUM) Uncertainty & Thermodynamics",
    presets: [
      {
        name: "GUM Correlated + BIPM",
        payload: {
          op: "gum",
          value: 10.024,
          k: 2,
          inputs: [
            { name: "length", c: 1.0, u: 0.008, dof: 10 },
            { name: "temp_drift", c: 1.0, u: 0.004, dof: 8 },
          ],
          corr: [[1, 0.25], [0.25, 1]],
        },
      },
      {
        name: "CODATA 2022 Table",
        payload: { op: "codata" },
      },
      {
        name: "IAPWS-95 Boiling Point",
        payload: { op: "iapws", temp_k: 373.124 },
      },
      {
        name: "Peng-Robinson CO2",
        payload: { op: "peng_robinson", temp_k: 300, press_mpa: 4.0, tc_k: 304.13, pc_mpa: 7.377, omega: 0.2239 },
      },
      {
        name: "Psychrometrics 25C / 50%",
        payload: { op: "psychrometrics", t_db_c: 25, rh_pct: 50, press_kpa: 101.325 },
      },
    ],
  },
];

const SVG_ALLOWED_TAGS = new Set(["svg", "g", "line", "circle", "text", "rect", "polygon", "polyline", "path", "title"]);
const SVG_ALLOWED_ATTRS = new Set([
  "xmlns", "viewBox", "role", "aria-label", "stroke-linecap", "stroke-linejoin",
  "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height",
  "stroke", "stroke-width", "stroke-dasharray", "stroke-opacity", "fill", "fill-opacity",
  "opacity", "transform", "font-family",
  "font-size", "font-weight", "text-anchor", "dominant-baseline", "points", "d",
]);

let wasmInst = null;
let activeTab = TABS[0];
const enc = new TextEncoder();
const dec = new TextDecoder();

const elStatus = document.getElementById("wasm-status");
const elTabList = document.getElementById("pkg-tablist");
const elPanelTitle = document.getElementById("panel-title");
const elPresets = document.getElementById("preset-row");
const elInput = document.getElementById("json-input");
const elOutput = document.getElementById("json-output");
const elRun = document.getElementById("btn-run");
const elCopy = document.getElementById("btn-copy");
const elLatency = document.getElementById("latency-readout");
const elResultPill = document.getElementById("result-pill");
const elSummary = document.getElementById("summary-line");
const elPreviewWrap = document.getElementById("preview-wrap");
const elPreviewTitle = document.getElementById("preview-title");
const elPreview = document.getElementById("preview-canvas");
const elTheme = document.getElementById("theme-toggle");

function sanitizeSvgNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    return document.createTextNode(node.textContent || "");
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return null;
  const tag = node.tagName.toLowerCase();
  if (!SVG_ALLOWED_TAGS.has(tag)) return null;
  const clean = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const attr of node.attributes) {
    if (SVG_ALLOWED_ATTRS.has(attr.name)) {
      const val = attr.value;
      if (!/javascript:|url\(/i.test(val)) {
        clean.setAttribute(attr.name, val);
      }
    }
  }
  for (const child of node.childNodes) {
    const safeChild = sanitizeSvgNode(child);
    if (safeChild) clean.appendChild(safeChild);
  }
  return clean;
}

function renderSafeMolSvg(svgText, headingText = "2D Molecular Structure Preview (pure-Blood SVG)") {
  elPreview.textContent = "";
  const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const root = doc.documentElement;
  if (!root || root.tagName.toLowerCase() !== "svg") return;
  const safeRoot = sanitizeSvgNode(root);
  if (safeRoot) {
    elPreview.appendChild(safeRoot);
    elPreviewTitle.textContent = headingText;
    elPreviewWrap.classList.remove("hidden");
  }
}

function renderGeofenceSvg(inputObj, resultObj) {
  const ns = "http://www.w3.org/2000/svg";
  const inc = Array.isArray(inputObj.inclusion) && inputObj.inclusion.length >= 3
    ? inputObj.inclusion
    : [
        { lat: 0.0, lon: 0.0 },
        { lat: 0.0, lon: 0.025 },
        { lat: 0.018, lon: 0.025 },
        { lat: 0.018, lon: 0.0 },
      ];
  const excs = Array.isArray(inputObj.exclusions) ? inputObj.exclusions : [];
  const pos = resultObj.position || { lat: inputObj.lat ?? 0.008, lon: inputObj.lon ?? 0.01 };
  const home = inputObj.home || { lat: 0.0065, lon: 0.0155 };

  const allPts = [...inc, pos, home, ...excs.flat()];
  let minLat = Math.min(...allPts.map((p) => p.lat));
  let maxLat = Math.max(...allPts.map((p) => p.lat));
  let minLon = Math.min(...allPts.map((p) => p.lon));
  let maxLon = Math.max(...allPts.map((p) => p.lon));
  const padLat = Math.max((maxLat - minLat) * 0.14, 0.002);
  const padLon = Math.max((maxLon - minLon) * 0.14, 0.002);
  minLat -= padLat;
  maxLat += padLat;
  minLon -= padLon;
  maxLon += padLon;

  const W = 500;
  const H = 260;
  const mapX = (lon) => 20 + ((lon - minLon) / (maxLon - minLon)) * (W - 40);
  const mapY = (lat) => H - 20 - ((lat - minLat) / (maxLat - minLat)) * (H - 40);

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "2D geofence inclusion/exclusion diagram");

  const bg = document.createElementNS(ns, "rect");
  bg.setAttribute("x", "0");
  bg.setAttribute("y", "0");
  bg.setAttribute("width", String(W));
  bg.setAttribute("height", String(H));
  bg.setAttribute("fill", "var(--geo-bg)");
  svg.appendChild(bg);

  const incPoly = document.createElementNS(ns, "polygon");
  incPoly.setAttribute("points", inc.map((p) => `${mapX(p.lon).toFixed(1)},${mapY(p.lat).toFixed(1)}`).join(" "));
  incPoly.setAttribute("fill", "var(--geo-inc)");
  incPoly.setAttribute("stroke", "var(--geo-inc-stroke)");
  incPoly.setAttribute("stroke-width", "2");
  svg.appendChild(incPoly);

  for (const poly of excs) {
    if (!Array.isArray(poly) || poly.length < 3) continue;
    const ep = document.createElementNS(ns, "polygon");
    ep.setAttribute("points", poly.map((p) => `${mapX(p.lon).toFixed(1)},${mapY(p.lat).toFixed(1)}`).join(" "));
    ep.setAttribute("fill", "var(--geo-exc)");
    ep.setAttribute("stroke", "var(--geo-exc-stroke)");
    ep.setAttribute("stroke-width", "1.8");
    ep.setAttribute("stroke-dasharray", "5 4");
    svg.appendChild(ep);
  }

  const rtlLine = document.createElementNS(ns, "line");
  rtlLine.setAttribute("x1", mapX(pos.lon).toFixed(1));
  rtlLine.setAttribute("y1", mapY(pos.lat).toFixed(1));
  rtlLine.setAttribute("x2", mapX(home.lon).toFixed(1));
  rtlLine.setAttribute("y2", mapY(home.lat).toFixed(1));
  rtlLine.setAttribute("stroke", "var(--text-muted)");
  rtlLine.setAttribute("stroke-width", "1.4");
  rtlLine.setAttribute("stroke-dasharray", "4 4");
  svg.appendChild(rtlLine);

  const homeDot = document.createElementNS(ns, "circle");
  homeDot.setAttribute("cx", mapX(home.lon).toFixed(1));
  homeDot.setAttribute("cy", mapY(home.lat).toFixed(1));
  homeDot.setAttribute("r", "6");
  homeDot.setAttribute("fill", "#3b82f6");
  svg.appendChild(homeDot);

  const homeLbl = document.createElementNS(ns, "text");
  homeLbl.setAttribute("x", (mapX(home.lon) + 10).toFixed(1));
  homeLbl.setAttribute("y", (mapY(home.lat) + 4).toFixed(1));
  homeLbl.setAttribute("fill", "var(--text)");
  homeLbl.setAttribute("font-size", "12");
  homeLbl.setAttribute("font-family", "ui-monospace, monospace");
  homeLbl.textContent = "HOME";
  svg.appendChild(homeLbl);

  const safe = Boolean(resultObj.geofence?.safe);
  const posDot = document.createElementNS(ns, "circle");
  posDot.setAttribute("cx", mapX(pos.lon).toFixed(1));
  posDot.setAttribute("cy", mapY(pos.lat).toFixed(1));
  posDot.setAttribute("r", "7");
  posDot.setAttribute("fill", safe ? "var(--ok)" : "var(--bad)");
  posDot.setAttribute("stroke", "var(--surface)");
  posDot.setAttribute("stroke-width", "2");
  svg.appendChild(posDot);

  const posLbl = document.createElementNS(ns, "text");
  posLbl.setAttribute("x", (mapX(pos.lon) + 11).toFixed(1));
  posLbl.setAttribute("y", (mapY(pos.lat) + 4).toFixed(1));
  posLbl.setAttribute("fill", "var(--text)");
  posLbl.setAttribute("font-size", "12");
  posLbl.setAttribute("font-family", "ui-monospace, monospace");
  posLbl.textContent = safe ? "UAV (SAFE)" : "UAV (BLOCKED)";
  svg.appendChild(posLbl);

  elPreview.textContent = "";
  elPreview.appendChild(svg);
  elPreviewTitle.textContent = "2D Geofence & Return-to-Launch Preview";
  elPreviewWrap.classList.remove("hidden");
}

function addSummaryPill(text, cls = "") {
  const sp = document.createElement("span");
  sp.className = `pill ${cls}`.trim();
  sp.textContent = text;
  elSummary.appendChild(sp);
}

function callWasm(exportName, rawText) {
  const { memory, blood_alloc, blood_free } = wasmInst.exports;
  const fn = wasmInst.exports[exportName];
  const inBytes = enc.encode(rawText);
  const inPtr = blood_alloc(inBytes.length || 1, 16) >>> 0;
  let outCap = 8192;
  let outPtr = blood_alloc(outCap, 16) >>> 0;
  new Uint8Array(memory.buffer).set(inBytes, inPtr);
  const t0 = performance.now();
  let n = fn(inPtr, inBytes.length, outPtr, outCap);
  if (n < 0) {
    blood_free(outPtr, outCap);
    outCap = -n + 64;
    outPtr = blood_alloc(outCap, 16) >>> 0;
    n = fn(inPtr, inBytes.length, outPtr, outCap);
  }
  const ms = performance.now() - t0;
  const outText = n > 0 ? dec.decode(new Uint8Array(memory.buffer, outPtr, n)) : "";
  blood_free(inPtr, inBytes.length || 1);
  blood_free(outPtr, outCap);
  return { outText, ms };
}

function runActive() {
  if (!wasmInst) {
    elOutput.textContent = "WASM module not loaded yet.";
    return;
  }
  const raw = elInput.value;
  let inputObj = {};
  try {
    inputObj = JSON.parse(raw);
  } catch {
    inputObj = {};
  }
  const { outText, ms } = callWasm(activeTab.exportName, raw);
  elLatency.textContent = `${(ms * 1000).toFixed(0)} µs (${activeTab.exportName})`;
  elSummary.textContent = "";
  elPreviewWrap.classList.add("hidden");
  elPreview.textContent = "";

  try {
    const parsed = JSON.parse(outText);
    elOutput.textContent = JSON.stringify(parsed, null, 2);
    if (parsed.ok) {
      elResultPill.textContent = "ok";
      elResultPill.className = "pill pill-ok";
    } else {
      elResultPill.textContent = "error";
      elResultPill.className = "pill pill-bad";
    }

    if (activeTab.id === "mol" && parsed.ok) {
      if (parsed.mode === "reaction") {
        addSummaryPill(`Balanced: ${parsed.balanced}`, "pill-ok");
        addSummaryPill(`Atom economy ${parsed.atom_economy_pct}%`);
        if (parsed.limiting_reagent) addSummaryPill(`Limiting: ${parsed.limiting_reagent}`);
      } else if (parsed.mode === "formula") {
        addSummaryPill(`Formula ${parsed.formula}`);
        addSummaryPill(`MW ${parsed.mol_weight} g/mol`);
        addSummaryPill(`Exact ${parsed.exact_mass} Da`);
        addSummaryPill(`RDBE ${parsed.rdbe}`);
      } else {
        addSummaryPill(`Formula ${parsed.formula}`);
        addSummaryPill(`Exact mass ${parsed.exact_mass} Da`);
        if (parsed.rdbe !== undefined) addSummaryPill(`RDBE ${parsed.rdbe}`);
        addSummaryPill(`TPSA ${parsed.tpsa} Å²`);
        addSummaryPill(`Rings ${parsed.rings}`);
        addSummaryPill(`Ro5 viol ${parsed.lipinski_violations}`, parsed.lipinski_violations === 0 ? "pill-ok" : "pill-bad");
        if (parsed.svg) renderSafeMolSvg(parsed.svg);
      }
    } else if (activeTab.id === "mavlink" && parsed.ok) {
      addSummaryPill(`${parsed.version.toUpperCase()} msg ${parsed.msg_id}`);
      if (parsed.geofence.position_available === false || !parsed.position) {
        addSummaryPill(parsed.geofence.reason || "no position (indeterminate)", "pill-bad");
      } else {
        addSummaryPill(`Dist ${parsed.geofence.distance_to_home_m} m`);
        addSummaryPill(`Req RTL ${parsed.geofence.required_rtl_pct}%`);
        addSummaryPill(parsed.geofence.safe ? "SAFE" : parsed.geofence.reason, parsed.geofence.safe ? "pill-ok" : "pill-bad");
        renderGeofenceSvg(inputObj, parsed);
      }
    } else if (activeTab.id === "hgvs" && parsed.ok) {
      if (parsed.spdi) addSummaryPill(`SPDI ${parsed.spdi}`, "pill-ok");
      if (parsed.cpic) addSummaryPill(`${parsed.cpic.gene} ${parsed.cpic.diplotype}: ${parsed.cpic.phenotype}`);
    } else if (activeTab.id === "cdisc" && parsed.ok) {
      if (parsed.dataset) {
        addSummaryPill(`XPT ${parsed.dataset.version}`);
        addSummaryPill(`${parsed.dataset.variables.length} vars / ${parsed.dataset.rows.length} rows`);
      }
      if (parsed.missing) addSummaryPill(`SAS missing ${parsed.missing}`);
      if (parsed.ibm370_hex) addSummaryPill(`IBM-370 0x${parsed.ibm370_hex}`);
    } else if (activeTab.id === "csl" && parsed.ok) {
      addSummaryPill(`${parsed.count} formatted (${parsed.style})`);
      if (parsed.bibtex) addSummaryPill("BibTeX emitted", "pill-ok");
      for (const [k, v] of Object.entries(parsed.checksums || {})) {
        addSummaryPill(`${k.toUpperCase()}: ${v ? "valid" : "invalid"}`, v ? "pill-ok" : "pill-bad");
      }
    } else if (activeTab.id === "medunits" && parsed.ok) {
      if (parsed.egfr?.value !== undefined) addSummaryPill(`eGFR ${parsed.egfr.value} (${parsed.egfr.stage})`);
      if (parsed.egfr !== undefined && typeof parsed.egfr === "number") addSummaryPill(`eGFR ${parsed.egfr} (${parsed.stage})`);
      if (parsed.meld3?.score !== undefined) addSummaryPill(`MELD 3.0: ${parsed.meld3.score}`);
      if (parsed.ledd_mg !== undefined) addSummaryPill(`LEDD ${parsed.ledd_mg} mg`);
      if (parsed.total_ledd_mg !== undefined) addSummaryPill(`LEDD ${parsed.total_ledd_mg} mg`);
    } else if (activeTab.id === "spectra" && parsed.ok) {
      addSummaryPill(`${parsed.peak_count} peaks`);
      if (parsed.base_peak) addSummaryPill(`Base m/z ${parsed.base_peak.mz}`);
      if (parsed.neutral_losses?.length) addSummaryPill(`${parsed.neutral_losses.length} neutral losses`, "pill-ok");
      if (parsed.cosine_similarity !== undefined) addSummaryPill(`Cosine ${parsed.cosine_similarity}`, "pill-ok");
      if (parsed.ppm_error !== undefined) addSummaryPill(`Δ ${parsed.ppm_error} ppm`);
      if (parsed.svg) renderSafeMolSvg(parsed.svg, "Spectrum Plot (pure-Blood SVG)");
    } else if (activeTab.id === "cif" && parsed.ok) {
      addSummaryPill(`${parsed.crystal_system}`, "pill-ok");
      addSummaryPill(`V = ${parsed.volume_ang3} Å³`);
      if (parsed.density_g_cm3 !== undefined) addSummaryPill(`ρ = ${parsed.density_g_cm3} g/cm³`);
      if (parsed.xrd_peaks?.length) addSummaryPill(`${parsed.xrd_peaks.length} XRD reflections`);
      if (parsed.svg) renderSafeMolSvg(parsed.svg, "Unit-Cell (a, b) Projection (pure-Blood SVG)");
    } else if (activeTab.id === "phylo" && parsed.ok) {
      if (parsed.leaf_count !== undefined) addSummaryPill(`${parsed.leaf_count} taxa`);
      if (parsed.rf_distance !== undefined) addSummaryPill(`RF = ${parsed.rf_distance} / ${parsed.rf_max}`, "pill-ok");
      if (parsed.cigar) addSummaryPill(`CIGAR ${parsed.cigar}`, "pill-ok");
      if (parsed.identity_pct !== undefined) addSummaryPill(`${parsed.identity_pct}% identity`);
      if (parsed.is_ultrametric !== undefined) addSummaryPill(parsed.is_ultrametric ? "ultrametric" : "non-ultrametric");
      if (parsed.svg) renderSafeMolSvg(parsed.svg, "Phylogram Preview (pure-Blood SVG)");
    } else if (activeTab.id === "orbit" && parsed.ok) {
      addSummaryPill(parsed.model || "kepler_j2_secular");
      addSummaryPill(`a = ${parsed.a_km} km`);
      addSummaryPill(`T = ${parsed.period_min} min`);
      addSummaryPill(`Track ${parsed.ground_track?.length || 0} pts`);
      if (parsed.visible_above_mask !== undefined) addSummaryPill(parsed.visible_above_mask ? "VISIBLE" : "BELOW MASK", parsed.visible_above_mask ? "pill-ok" : "");
      if (parsed.svg) renderSafeMolSvg(parsed.svg, "Equirectangular Ground-Track Map (pure-Blood SVG)");
    } else if (activeTab.id === "kinetics" && parsed.ok) {
      if (parsed.vmax !== undefined) addSummaryPill(`Vmax ${parsed.vmax}`);
      if (parsed.km !== undefined) addSummaryPill(`Km ${parsed.km}`);
      if (parsed.ec50 !== undefined) addSummaryPill(`EC50 ${parsed.ec50}`);
      if (parsed.ki !== undefined) addSummaryPill(`Ki ${parsed.ki}`);
      if (parsed.ea_kj_mol !== undefined) addSummaryPill(`Ea ${parsed.ea_kj_mol} kJ/mol`);
      if (parsed.r_squared !== undefined) addSummaryPill(`R² ${parsed.r_squared}`, parsed.r_squared >= 0.99 ? "pill-ok" : "");
      if (parsed.svg) renderSafeMolSvg(parsed.svg, "Kinetic Curve Fit (pure-Blood SVG)");
    } else if (activeTab.id === "metrology" && parsed.ok) {
      if (parsed.formatted) addSummaryPill(`GUM ${parsed.formatted}`, "pill-ok");
      if (parsed.p_sat_kpa !== undefined) addSummaryPill(`Psat ${parsed.p_sat_kpa} kPa`);
      if (parsed.z_vapor !== undefined) addSummaryPill(`Zv ${parsed.z_vapor}`);
      if (parsed.t_wb_c !== undefined) addSummaryPill(`Twb ${parsed.t_wb_c} °C`);
      if (parsed.constants?.length) addSummaryPill(`${parsed.constants.length} CODATA constants`, "pill-ok");
    }
  } catch {
    elOutput.textContent = outText;
    elResultPill.textContent = "raw";
    elResultPill.className = "pill";
  }
}

function selectTab(tab) {
  activeTab = tab;
  elPanelTitle.textContent = tab.title;
  for (const btn of elTabList.querySelectorAll(".tab-btn")) {
    btn.setAttribute("aria-selected", String(btn.dataset.tab === tab.id));
  }
  elPresets.textContent = "";
  tab.presets.forEach((p, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `btn btn-sm btn-preset${idx === 0 ? " is-active" : ""}`;
    b.textContent = p.name;
    b.addEventListener("click", () => {
      for (const sib of elPresets.querySelectorAll(".btn-preset")) sib.classList.remove("is-active");
      b.classList.add("is-active");
      elInput.value = JSON.stringify(p.payload, null, 2);
      if (wasmInst) runActive();
    });
    elPresets.appendChild(b);
  });
  elInput.value = JSON.stringify(tab.presets[0].payload, null, 2);
  if (wasmInst) runActive();
}

function buildTabs() {
  TABS.forEach((tab, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab-btn";
    b.role = "tab";
    b.dataset.tab = tab.id;
    b.setAttribute("aria-selected", String(idx === 0));
    b.textContent = tab.label;
    b.addEventListener("click", () => selectTab(tab));
    b.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
        selectTab(TABS[nextIdx]);
        elTabList.querySelectorAll(".tab-btn")[nextIdx].focus();
      }
    });
    elTabList.appendChild(b);
  });
  selectTab(TABS[0]);
}

elRun.addEventListener("click", runActive);
elCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(elOutput.textContent || "");
    elCopy.textContent = "Copied";
    setTimeout(() => { elCopy.textContent = "Copy JSON"; }, 1200);
  } catch {
    elCopy.textContent = "Select text";
  }
});

elTheme.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
  html.setAttribute("data-theme", next);
  elTheme.textContent = next === "light" ? "Dark mode" : "Light mode";
  elTheme.setAttribute("aria-label", next === "light" ? "Dark mode (toggle color theme)" : "Light mode (toggle color theme)");
});

buildTabs();

(async () => {
  try {
    const resp = await fetch("./blood_science_kit.wasm");
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const bytes = await resp.arrayBuffer();
    const mod = await WebAssembly.compile(bytes);
    const imports = WebAssembly.Module.imports(mod);
    if (imports.length !== 0) {
      throw new Error(`Expected 0 imports, got ${imports.length}`);
    }
    const inst = await WebAssembly.instantiate(mod, {});
    inst.exports.__wasm_call_ctors?.();
    wasmInst = inst;
    elStatus.textContent = `ready · 0 imports · ${(bytes.byteLength / 1024).toFixed(1)} KiB raw`;
    elStatus.className = "pill pill-ok";
    runActive();
  } catch (err) {
    elStatus.textContent = `wasm load error: ${err.message}`;
    elStatus.className = "pill pill-bad";
    elOutput.textContent = "Run via GitHub Pages or a local static server serving docs/ alongside blood_science_kit.wasm.";
  }
})();
