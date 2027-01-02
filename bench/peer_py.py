#!/usr/bin/env python3
"""Pure-Python stdlib peer benchmark (core math only, matching identical synthetic inputs)."""
import json
import math
import platform
import time

ITERS = 2000


def bench(fn, iters=ITERS):
    for _ in range(50):
        fn()
    t0 = time.perf_counter()
    for _ in range(iters):
        fn()
    dt = time.perf_counter() - t0
    return {"usPerOp": round((dt * 1e6) / iters, 2), "opsPerSec": round(iters / dt)}


def orcid_check(raw):
    d = raw.replace("-", "")
    if len(d) != 16:
        return False
    total = 0
    for ch in d[:15]:
        total = (total + (ord(ch) - 48)) * 2
    chk = (12 - (total % 11)) % 11
    return d[15] == "X" if chk == 10 else ord(d[15]) - 48 == chk


def spdi_norm(seq, pos0, deleted, inserted):
    p = pos0
    while True:
        if deleted and inserted and deleted[-1] == inserted[-1]:
            deleted, inserted = deleted[:-1], inserted[:-1]
            continue
        if (not deleted or not inserted) and deleted != inserted and p > 0:
            prev = seq[p - 1]
            last = deleted[-1] if deleted else inserted[-1]
            if prev == last:
                p -= 1
                if deleted:
                    deleted = prev + deleted[:-1]
                else:
                    inserted = prev + inserted[:-1]
                continue
        break
    while deleted and inserted and deleted[0] == inserted[0]:
        deleted, inserted, p = deleted[1:], inserted[1:], p + 1
    return (p, deleted, inserted)


def medunits_scores():
    ratio = 1.1 / 0.7
    egfr = 142.0 * (min(ratio, 1.0) ** -0.241) * (max(ratio, 1.0) ** -1.2) * (0.9938 ** 70) * 1.012
    lb, li, lc = math.log(1.4), math.log(1.2), math.log(1.1)
    meld = 1.33 + 4.56 * lb + 0.82 - 0.24 * lb + 9.09 * li + 11.14 * lc + 1.85 * 0.1 - 1.83 * 0.1 * lc + 6.0
    ledd = 400.0 + 1.5 * 100.0 + 1.0 * 100.0
    return (egfr, round(meld), ledd)


POLY = [(0.0, 0.0), (0.0, 0.025), (0.018, 0.025), (0.018, 0.0)]


def raycast(lat, lon):
    inside = False
    j = len(POLY) - 1
    for i, (yi, xi) in enumerate(POLY):
        yj, xj = POLY[j]
        if (yi > lat) != (yj > lat) and lon < xi + (lat - yi) * (xj - xi) / (yj - yi):
            inside = not inside
        j = i
    return inside


def crc16_x25(data, extra=104):
    crc = 0xFFFF
    for b in data:
        tmp = (b ^ (crc & 0xFF)) & 0xFF
        tmp = (tmp ^ (tmp << 4)) & 0xFF
        crc = ((crc >> 8) ^ (tmp << 8) ^ (tmp << 3) ^ (tmp >> 4)) & 0xFFFF
    tmp = (extra ^ (crc & 0xFF)) & 0xFF
    tmp = (tmp ^ (tmp << 4)) & 0xFF
    return ((crc >> 8) ^ (tmp << 8) ^ (tmp << 3) ^ (tmp >> 4)) & 0xFFFF


FRAME_BODY = bytes([18, 0, 0, 1, 1, 1, 33, 0, 0, 212, 48, 0, 0, 208, 129, 151, 24, 0, 198, 208, 198, 232, 253, 0, 0, 232, 253])


def cif_bragg_cubic(a=5.431, wl=1.5406, max_h=3):
    peaks = []
    for h in range(0, max_h + 1):
        for k in range(0, max_h + 1):
            for l in range(0, max_h + 1):
                if h == 0 and k == 0 and l == 0:
                    continue
                q = (h * h + k * k + l * l) / (a * a)
                d = 1.0 / math.sqrt(q)
                s = wl / (2.0 * d)
                if s <= 1.0:
                    peaks.append((h, k, l, d, 2.0 * math.degrees(math.asin(s))))
    return len(peaks)


def orbit_kepler_solve(m_rad=1.2, e=0.05):
    ea = m_rad + e * math.sin(m_rad)
    for _ in range(12):
        f = ea - e * math.sin(ea) - m_rad
        fp = 1.0 - e * math.cos(ea)
        fpp = e * math.sin(ea)
        step = f / (fp - 0.5 * f * fpp / fp)
        ea -= step
        if abs(step) < 1e-13:
            break
    return ea


def wagner_pruss_psat_kpa(t_c=100.0):
    tc, pc = 647.096, 22064.0
    tk = t_c + 273.15
    tau = 1.0 - tk / tc
    ln_p = (tc / tk) * (
        -7.85951783 * tau
        + 1.84408259 * (tau ** 1.5)
        - 11.7866497 * (tau ** 3.0)
        + 22.6807411 * (tau ** 3.5)
        - 15.9618719 * (tau ** 4.0)
        + 1.80122502 * (tau ** 7.5)
    )
    return pc * math.exp(ln_p)


print(json.dumps({
    "runtime": {"python": platform.python_version(), "iters": ITERS},
    "note": "Pure Python stdlib core math only (no JSON parse/emit or SVG render).",
    "results": {
        "hgvs_spdi_core_only": bench(lambda: spdi_norm("ATCGGGGATAGCAATTTTAAACCCGGGTTTAAA", 6, "G", "")),
        "csl_orcid_core_only": bench(lambda: orcid_check("0000-0002-1825-0097")),
        "mavlink_raycast_core_only": bench(lambda: raycast(0.008, 0.01)),
        "mavlink_crc16_core_only": bench(lambda: crc16_x25(FRAME_BODY, 104)),
        "medunits_scores_core_only": bench(medunits_scores),
        "cif_bragg_core_only": bench(cif_bragg_cubic),
        "orbit_kepler_core_only": bench(orbit_kepler_solve),
        "metrology_wagner_pruss_core_only": bench(wagner_pruss_psat_kpa),
    },
}, indent=2))
