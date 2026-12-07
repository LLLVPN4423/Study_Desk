/**
 * Build China macro-region SVG paths from Aliyun Datav province GeoJSON.
 * Source: https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json
 * Usage: node scripts/rebuild-china-region-paths.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const SRC = path.join(root, "tmp", "map-src", "china-provinces.geojson");
const OUT = path.join(root, "src", "data", "china-region-paths.json");
const W = 520;
const H = 560;
const PAD = 14;
const TOL = 0.04;

const REGION_PROVS = {
  north: ["北京市", "天津市", "河北省", "山西省", "内蒙古自治区"],
  northeast: ["辽宁省", "吉林省", "黑龙江省"],
  east: ["上海市", "江苏省", "浙江省", "安徽省", "福建省", "江西省", "山东省"],
  central: ["河南省", "湖北省", "湖南省"],
  south: ["广东省", "广西壮族自治区", "海南省", "澳门特别行政区", "香港特别行政区"],
  southwest: ["四川省", "重庆市", "贵州省", "云南省", "西藏自治区"],
  northwest: ["陕西省", "甘肃省", "青海省", "宁夏回族自治区", "新疆维吾尔自治区"],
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
    ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]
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
const byName = new Map();
for (const f of raw.features) {
  const name = f.properties?.name;
  if (!name) continue;
  byName.set(name, f);
}

const byRegion = {};
for (const [id, names] of Object.entries(REGION_PROVS)) {
  const main = [];
  for (const name of names) {
    const f = byName.get(name);
    if (!f) {
      console.warn("missing province", name);
      continue;
    }
    for (const ring of ringsFromGeom(f.geometry)) {
      const simp = simplifyRing(ring);
      if (!simp) continue;
      const [lon] = ringCentroid(simp);
      // Drop far South China Sea island specs that warp the mainland frame
      if (lon > 120 && ringCentroid(simp)[1] < 18) continue;
      if (lon < 73 || lon > 135) continue;
      main.push(simp);
    }
  }
  const areas = main.map((r) => ringArea(r));
  const maxA = Math.max(0, ...areas);
  byRegion[id] = main.filter((_, i) => areas[i] >= maxA * 0.001 || areas[i] > 0.02);
}

let minLon = Infinity;
let maxLon = -Infinity;
let minLat = Infinity;
let maxLat = -Infinity;
for (const rings of Object.values(byRegion)) {
  for (const ring of rings) {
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
const scale = Math.min((W - PAD * 2) / spanLon, (H - PAD * 2) / spanLat);
const ox = (W - spanLon * scale) / 2;
const oy = PAD;

function project(lon, lat) {
  return [ox + (lon - minLon) * scale, oy + (maxLat - lat) * scale];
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

const ids = Object.keys(REGION_PROVS);
const regions = ids.map((id) => {
  const main = byRegion[id] || [];
  if (!main.length) console.warn("empty region", id);
  const parts = main.map((r) => ringPath(r, project));
  const c = main.length ? centroid(main, project) : { x: W / 2, y: H / 2 };
  return {
    id,
    d: parts.join(" "),
    labelX: Number(c.x.toFixed(2)),
    labelY: Number(c.y.toFixed(2)),
    bbox: main.length ? bboxOf(main, project) : [0, 0, W, H],
  };
});

const out = {
  viewBox: [0, 0, W, H],
  inset: null,
  attribution:
    "Province outlines via Aliyun Datav areas_v3 (100000_full), dissolved to 7 Study Desk macro-regions; coastline simplified.",
  regions,
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out));
console.log(
  "wrote",
  OUT,
  `${(fs.statSync(OUT).size / 1024).toFixed(1)} KB`,
  "bounds",
  minLon.toFixed(2),
  maxLon.toFixed(2),
  minLat.toFixed(2),
  maxLat.toFixed(2),
);
console.log(regions.map((r) => `${r.id} pathChars=${r.d.length}`).join("\n"));
