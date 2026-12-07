/**
 * Build detailed geographic region SVG paths from dataofjapan/land japan.geojson (public data).
 * Usage: node scripts/rebuild-japan-region-paths.mjs
 */
import fs from "fs";
import path from "path";

const SRC = "tmp/map-src/japan.geojson";
const OUT = "src/data/japan-region-paths.json";
const W = 480;
const H = 640;
const PAD = 12;
/** Douglas–Peucker tolerance in degrees — lower = more coastal detail. */
const TOL = 0.012;

const REGION_PREFS = {
  hokkaido: ["北海道"],
  tohoku: ["青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県"],
  kanto: ["茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都", "神奈川県"],
  chubu: [
    "新潟県",
    "富山県",
    "石川県",
    "福井県",
    "山梨県",
    "長野県",
    "岐阜県",
    "静岡県",
    "愛知県",
  ],
  kinki: ["三重県", "滋賀県", "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県"],
  chugoku: ["鳥取県", "島根県", "岡山県", "広島県", "山口県"],
  shikoku: ["徳島県", "香川県", "愛媛県", "高知県"],
  kyushu: [
    "福岡県",
    "佐賀県",
    "長崎県",
    "熊本県",
    "大分県",
    "宮崎県",
    "鹿児島県",
    "沖縄県",
  ],
};

function ringsFromGeom(geom) {
  if (!geom) return [];
  if (geom.type === "Polygon") return geom.coordinates;
  if (geom.type === "MultiPolygon") return geom.coordinates.flatMap((p) => p);
  return [];
}

function dist2(a, b) {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  return dx * dx + dy * dy;
}

function perpDist(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  if (dx === 0 && dy === 0) return Math.sqrt(dist2(p, a));
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
  const x = a[0] + t * dx;
  const y = a[1] + t * dy;
  return Math.hypot(p[0] - x, p[1] - y);
}

function douglasPeucker(pts, tol) {
  if (pts.length < 3) return pts;
  let maxD = 0;
  let idx = 0;
  const end = pts.length - 1;
  for (let i = 1; i < end; i++) {
    const d = perpDist(pts[i], pts[0], pts[end]);
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD > tol) {
    const left = douglasPeucker(pts.slice(0, idx + 1), tol);
    const right = douglasPeucker(pts.slice(idx), tol);
    return left.slice(0, -1).concat(right);
  }
  return [pts[0], pts[end]];
}

function simplifyRing(ring) {
  if (ring.length < 4) return null;
  const closed =
    ring[0][0] === ring[ring.length - 1][0] &&
    ring[0][1] === ring[ring.length - 1][1]
      ? ring.slice(0, -1)
      : ring.slice();
  if (closed.length < 3) return null;
  let simp = douglasPeucker(closed, TOL);
  if (simp.length < 3) return null;
  const a = simp[0];
  const b = simp[simp.length - 1];
  if (a[0] !== b[0] || a[1] !== b[1]) simp = simp.concat([[a[0], a[1]]]);
  return simp.length >= 4 ? simp : null;
}

function isMain(lon, lat) {
  return lon >= 128 && lon <= 146.8 && lat >= 30 && lat <= 46.2;
}

function isOkinawa(lon, lat) {
  return lon >= 122.5 && lon <= 131.5 && lat >= 24 && lat <= 28.9;
}

function ringCentroid(ring) {
  let sx = 0;
  let sy = 0;
  const n = Math.max(1, ring.length - 1);
  for (let i = 0; i < n; i++) {
    sx += ring[i][0];
    sy += ring[i][1];
  }
  return [sx / n, sy / n];
}

function ringArea(ring) {
  let a = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  }
  return Math.abs(a) / 2;
}

const raw = JSON.parse(fs.readFileSync(SRC, "utf8"));
const byPref = new Map();
for (const f of raw.features) {
  const name = f.properties?.nam_ja;
  if (!name) continue;
  byPref.set(name, f);
}

const byRegion = {};
for (const [id, prefs] of Object.entries(REGION_PREFS)) {
  const main = [];
  const okinawa = [];
  for (const pref of prefs) {
    const f = byPref.get(pref);
    if (!f) {
      console.warn("missing pref", pref);
      continue;
    }
    for (const ring of ringsFromGeom(f.geometry)) {
      const simp = simplifyRing(ring);
      if (!simp) continue;
      const [cx, cy] = ringCentroid(simp);
      if (pref === "沖縄県" || isOkinawa(cx, cy)) {
        okinawa.push(simp);
      } else if (isMain(cx, cy)) {
        // Drop tiny remote islands south of main map
        if (cy < 30.2 && cx < 140) continue;
        main.push(simp);
      }
    }
  }
  // Keep largest rings first (outer coasts), drop tiny crumbs
  const keepLargest = (rings, minFrac = 0.002) => {
    if (!rings.length) return [];
    const areas = rings.map((r) => ringArea(r));
    const maxA = Math.max(...areas);
    return rings.filter((_, i) => areas[i] >= maxA * minFrac || areas[i] > 0.015);
  };
  byRegion[id] = {
    main: keepLargest(main, 0.0015),
    okinawa: keepLargest(okinawa, 0.01),
  };
}

let minLon = Infinity;
let maxLon = -Infinity;
let minLat = Infinity;
let maxLat = -Infinity;
for (const { main } of Object.values(byRegion)) {
  for (const ring of main) {
    for (const [lon, lat] of ring) {
      minLon = Math.min(minLon, lon);
      maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat);
      maxLat = Math.max(maxLat, lat);
    }
  }
}

const spanLon = maxLon - minLon || 1;
const spanLat = maxLat - minLat || 1;
const scale = Math.min((W - PAD * 2) / spanLon, (H - PAD * 2 - 88) / spanLat);
const ox = (W - spanLon * scale) / 2;
const oy = PAD;

function project(lon, lat) {
  return [ox + (lon - minLon) * scale, oy + (maxLat - lat) * scale];
}

const inset = { x: 18, y: H - 104, w: 128, h: 84 };

function makeOkinawaProj(rings) {
  let lo = Infinity;
  let hi = -Infinity;
  let la = Infinity;
  let lb = -Infinity;
  for (const ring of rings) {
    for (const [lon, lat] of ring) {
      lo = Math.min(lo, lon);
      hi = Math.max(hi, lon);
      la = Math.min(la, lat);
      lb = Math.max(lb, lat);
    }
  }
  const s = Math.min(inset.w / ((hi - lo) || 1), inset.h / ((lb - la) || 1)) * 0.86;
  const px = inset.x + (inset.w - (hi - lo) * s) / 2;
  const py = inset.y + (inset.h - (lb - la) * s) / 2;
  return (lon, lat) => [px + (lon - lo) * s, py + (lb - lat) * s];
}

function ringPath(ring, proj) {
  return (
    ring
      .map(([lon, lat], i) => {
        const [x, y] = proj(lon, lat);
        return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join(" ") + " Z"
  );
}

function centroid(rings, proj) {
  let best = rings[0];
  let bestA = 0;
  for (const r of rings) {
    const a = ringArea(r);
    if (a > bestA) {
      bestA = a;
      best = r;
    }
  }
  const [lon, lat] = ringCentroid(best);
  const [x, y] = proj(lon, lat);
  return { x, y };
}

function bboxOf(rings, proj) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const ring of rings) {
    for (const [lon, lat] of ring) {
      const [x, y] = proj(lon, lat);
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
  return [minX, minY, maxX, maxY].map((n) => Number(n.toFixed(2)));
}

const allOkinawa = Object.values(byRegion).flatMap((r) => r.okinawa);
const oProj = allOkinawa.length ? makeOkinawaProj(allOkinawa) : null;

const ids = Object.keys(REGION_PREFS);
const regions = ids.map((id) => {
  const { main, okinawa } = byRegion[id];
  const parts = main.map((r) => ringPath(r, project));
  if (okinawa.length && oProj) {
    parts.push(...okinawa.map((r) => ringPath(r, oProj)));
  }
  const labelRings = main.length ? main : okinawa;
  const labelProj = main.length ? project : oProj || project;
  const c = centroid(labelRings, labelProj);
  return {
    id,
    d: parts.join(" "),
    labelX: Number(c.x.toFixed(2)),
    labelY: Number(c.y.toFixed(2)),
    bbox: bboxOf(main.length ? main : okinawa, main.length ? project : oProj || project),
  };
});

const out = {
  viewBox: [0, 0, W, H],
  inset: allOkinawa.length ? inset : null,
  attribution:
    "Geographic outlines from dataofjapan/land (japan.geojson), dissolved to 8 regions; coastline simplified for Study Desk.",
  regions,
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out));
const bytes = fs.statSync(OUT).size;
console.log(
  "wrote",
  OUT,
  `${(bytes / 1024).toFixed(1)} KB`,
  "bounds",
  minLon.toFixed(2),
  maxLon.toFixed(2),
  minLat.toFixed(2),
  maxLat.toFixed(2),
);
console.log(
  regions.map((r) => `${r.id} pathChars=${r.d.length} bbox=${r.bbox.join(",")}`).join("\n"),
);
