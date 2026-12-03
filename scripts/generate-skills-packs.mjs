/**
 * Generates Vietnamese skills library JSON packs (6 × 8 units).
 * Run: node scripts/generate-skills-packs.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import econBasics from "./pack-econ-basics.mjs";
import logicPack from "./pack-logic.mjs";
import criticalPack from "./pack-critical.mjs";
import aiIntro from "./pack-ai-intro.mjs";
import timeBasics from "./pack-time-basics.mjs";
import planBasics from "./pack-plan-basics.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "src", "data", "skills");

const packs = [
  econBasics,
  logicPack,
  criticalPack,
  aiIntro,
  timeBasics,
  planBasics,
];

function verifyPack(p) {
  if (!p.units || p.units.length !== 8) {
    throw new Error(`${p.id}: expected 8 units, got ${p.units?.length}`);
  }
  for (const u of p.units) {
    if (u.cards.length !== 8) {
      throw new Error(`${p.id}/${u.id}: expected 8 cards`);
    }
    if (u.checks.length !== 4) {
      throw new Error(`${p.id}/${u.id}: expected 4 checks`);
    }
  }
}

const catalog = packs.map((p) => ({
  id: p.id,
  title: p.title,
  blurb: p.blurb,
  readingAge: p.readingAge,
  unitCount: p.units.length,
}));

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "catalog.json"),
  JSON.stringify(catalog, null, 2) + "\n",
  "utf8",
);

const counts = { packs: 0, units: 0, cards: 0, checks: 0 };

for (const p of packs) {
  verifyPack(p);
  const file = path.join(outDir, `${p.id}.json`);
  fs.writeFileSync(file, JSON.stringify(p, null, 2) + "\n", "utf8");
  counts.packs += 1;
  counts.units += p.units.length;
  for (const u of p.units) {
    counts.cards += u.cards.length;
    counts.checks += u.checks.length;
  }
  console.log(`Wrote ${p.id}.json (${p.units.length} units)`);
}

console.log(
  JSON.stringify({
    ok: true,
    ...counts,
    catalogEntries: catalog.length,
  }),
);