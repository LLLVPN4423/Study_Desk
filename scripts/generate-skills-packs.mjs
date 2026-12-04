/**
 * Generates Vietnamese skills library JSON packs (6 × 8 units).
 * Run: node scripts/generate-skills-packs.mjs
 *
 * Supports:
 * - legacy flat units (cards/checks on unit)
 * - discovery units with byLevel['1'|'2'|'3']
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

function verifyLevelBlock(packId, unitId, key, c) {
  if (!c?.story) throw new Error(`${packId}/${unitId} level ${key}: missing story`);
  if (!c.cards || c.cards.length < 3 || c.cards.length > 5) {
    throw new Error(
      `${packId}/${unitId} level ${key}: cards must be 3–5, got ${c.cards?.length}`,
    );
  }
  if (!c.checks || c.checks.length < 4 || c.checks.length > 5) {
    throw new Error(
      `${packId}/${unitId} level ${key}: checks must be 4–5, got ${c.checks?.length}`,
    );
  }
  if (!c.practice?.length) {
    throw new Error(`${packId}/${unitId} level ${key}: need practice`);
  }
}

function verifyPack(p) {
  if (!p.units || p.units.length !== 8) {
    throw new Error(`${p.id}: expected 8 units, got ${p.units?.length}`);
  }
  for (const u of p.units) {
    if (u.byLevel) {
      for (const key of ["1", "2", "3"]) {
        verifyLevelBlock(p.id, u.id, key, u.byLevel[key]);
      }
      continue;
    }
    if (!u.cards || u.cards.length < 3) {
      throw new Error(`${p.id}/${u.id}: expected cards`);
    }
    if (!u.checks || u.checks.length < 4) {
      throw new Error(`${p.id}/${u.id}: expected checks`);
    }
  }
}

const catalog = packs.map((p) => ({
  id: p.id,
  title: p.title,
  blurb: p.blurb,
  readingAge: p.readingAge,
  unitCount: p.units.length,
  goals: p.goals || undefined,
}));

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "catalog.json"),
  JSON.stringify(catalog, null, 2) + "\n",
  "utf8",
);

const counts = { packs: 0, units: 0, cards: 0, checks: 0, byLevelUnits: 0 };

for (const p of packs) {
  verifyPack(p);
  const file = path.join(outDir, `${p.id}.json`);
  fs.writeFileSync(file, JSON.stringify(p, null, 2) + "\n", "utf8");
  counts.packs += 1;
  counts.units += p.units.length;
  for (const u of p.units) {
    if (u.byLevel) {
      counts.byLevelUnits += 1;
      for (const key of ["1", "2", "3"]) {
        const c = u.byLevel[key];
        counts.cards += c.cards.length;
        counts.checks += c.checks.length;
      }
    } else {
      counts.cards += u.cards.length;
      counts.checks += u.checks.length;
    }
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
