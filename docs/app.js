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
];

const SVG_ALLOWED_TAGS = new Set(["svg", "g", "line", "circle", "text", "rect", "polygon", "polyline", "path"]);
const SVG_ALLOWED_ATTRS = new Set([
  "xmlns", "viewBox", "role", "aria-label", "stroke-linecap", "stroke-linejoin",
  "x1", "y1", "x2", "y2", "cx", "cy", "r", "x", "y", "width", "height",
  "stroke", "stroke-width", "stroke-dasharray", "fill", "font-family",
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

function renderSafeMolSvg(svgText) {
  elPreview.textContent = "";
  const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
  const root = doc.documentElement;
  if (!root || root.tagName.toLowerCase() !== "svg") return;
  const safeRoot = sanitizeSvgNode(root);
  if (safeRoot) {
    elPreview.appendChild(safeRoot);
    elPreviewTitle.textContent = "2D Molecular Structure Preview (pure-Blood SVG)";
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
      addSummaryPill(`Formula ${parsed.formula}`);
      addSummaryPill(`Exact mass ${parsed.exact_mass} Da`);
      addSummaryPill(`TPSA ${parsed.tpsa} Å²`);
      addSummaryPill(`Rings ${parsed.rings}`);
      addSummaryPill(`Ro5 viol ${parsed.lipinski_violations}`, parsed.lipinski_violations === 0 ? "pill-ok" : "pill-bad");
      if (parsed.svg) renderSafeMolSvg(parsed.svg);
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
      for (const [k, v] of Object.entries(parsed.checksums || {})) {
        addSummaryPill(`${k.toUpperCase()}: ${v ? "valid" : "invalid"}`, v ? "pill-ok" : "pill-bad");
      }
    } else if (activeTab.id === "medunits" && parsed.ok) {
      if (parsed.egfr?.value !== undefined) addSummaryPill(`eGFR ${parsed.egfr.value} (${parsed.egfr.stage})`);
      if (parsed.egfr !== undefined && typeof parsed.egfr === "number") addSummaryPill(`eGFR ${parsed.egfr} (${parsed.stage})`);
      if (parsed.meld3?.score !== undefined) addSummaryPill(`MELD 3.0: ${parsed.meld3.score}`);
      if (parsed.ledd_mg !== undefined) addSummaryPill(`LEDD ${parsed.ledd_mg} mg`);
      if (parsed.total_ledd_mg !== undefined) addSummaryPill(`LEDD ${parsed.total_ledd_mg} mg`);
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
