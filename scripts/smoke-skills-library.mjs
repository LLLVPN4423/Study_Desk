/**
 * Skills library seed + schema smoke.
 * Run: npm run smoke:skills-library
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  isDuplicateLibraryCard,
  normalizeLibraryId,
  normalizeLibraryItemId,
  pickProvenanceFields,
  resolveCardSourceLink,
} from "../src/lib/card-provenance.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "src", "data", "skills");

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    failed += 1;
    console.error("FAIL:", msg);
  } else console.log("ok:", msg);
}

function countSentences(story) {
  return story
    .split(/(?<=[.!?…])\s+/)
    .filter((s) => s.trim().length > 5).length;
}

function assertContentBlock(packId, unitId, label, block, opts = {}) {
  const minCards = opts.minCards ?? 3;
  const maxCards = opts.maxCards ?? 8;
  const minChecks = opts.minChecks ?? 4;
  const maxChecks = opts.maxChecks ?? 5;
  const minStorySent = opts.minStorySent ?? 6;
  const minExamples = opts.minExamples ?? 2;

  assert(typeof block.hook === "string" && block.hook.trim(), `${packId}/${unitId} ${label} hook`);
  assert(typeof block.story === "string" && block.story.length > 80, `${packId}/${unitId} ${label} story length`);
  const sentences = countSentences(block.story);
  assert(
    sentences >= minStorySent,
    `${packId}/${unitId} ${label} story >=${minStorySent} sentences (${sentences})`,
  );
  assert(Array.isArray(block.explain) && block.explain.length >= 4, `${packId}/${unitId} ${label} explain`);
  assert(
    Array.isArray(block.examples) && block.examples.length >= minExamples,
    `${packId}/${unitId} ${label} examples`,
  );
  assert(Array.isArray(block.watchOut) && block.watchOut.length >= 2, `${packId}/${unitId} ${label} watchOut`);
  assert(typeof block.idea === "string" && block.idea.trim(), `${packId}/${unitId} ${label} idea`);
  assert(typeof block.tryToday === "string" && block.tryToday.trim(), `${packId}/${unitId} ${label} tryToday`);
  assert(
    Array.isArray(block.cards) &&
      block.cards.length >= minCards &&
      block.cards.length <= maxCards,
    `${packId}/${unitId} ${label} cards ${minCards}-${maxCards}`,
  );
  assert(
    Array.isArray(block.checks) &&
      block.checks.length >= minChecks &&
      block.checks.length <= maxChecks,
    `${packId}/${unitId} ${label} checks ${minChecks}-${maxChecks}`,
  );
  for (const card of block.cards) {
    assert(card.id && card.front && card.back, `${packId}/${unitId}/${card.id} card fields`);
  }
  for (const check of block.checks) {
    assert(
      check.id &&
        check.prompt &&
        Array.isArray(check.choices) &&
        check.choices.length >= 3 &&
        typeof check.answer === "number" &&
        check.answer >= 0 &&
        check.answer < check.choices.length,
      `${packId}/${unitId}/${check.id} check shape`,
    );
  }
  if (opts.requirePractice) {
    assert(Array.isArray(block.practice) && block.practice.length >= 1, `${packId}/${unitId} ${label} practice`);
  }
  return { cards: block.cards.length, checks: block.checks.length };
}

const catalog = JSON.parse(
  fs.readFileSync(path.join(dataDir, "catalog.json"), "utf8"),
);
assert(Array.isArray(catalog) && catalog.length === 6, "catalog has 6 entries");

const expectedIds = [
  "econ-basics",
  "logic",
  "critical",
  "ai-intro",
  "time-basics",
  "plan-basics",
];
assert(
  expectedIds.every((id) => catalog.some((c) => c.id === id)),
  "catalog ids match expected packs",
);

let totalUnits = 0;
let totalCards = 0;
let totalChecks = 0;
let byLevelUnits = 0;

for (const entry of catalog) {
  const packPath = path.join(dataDir, `${entry.id}.json`);
  assert(fs.existsSync(packPath), `pack file ${entry.id}.json`);
  const pack = JSON.parse(fs.readFileSync(packPath, "utf8"));
  assert(pack.id === entry.id, `${entry.id} id field`);
  assert(Array.isArray(pack.units) && pack.units.length === 8, `${entry.id} 8 units`);
  assert(entry.unitCount === 8, `${entry.id} catalog unitCount`);

  for (const unit of pack.units) {
    totalUnits += 1;
    assert(typeof unit.title === "string" && unit.title.trim(), `${pack.id}/${unit.id} title`);

    if (unit.byLevel) {
      byLevelUnits += 1;
      assert(unit.goal, `${pack.id}/${unit.id} goal`);
      for (const key of ["1", "2", "3"]) {
        const block = unit.byLevel[key];
        assert(block, `${pack.id}/${unit.id} byLevel.${key}`);
        const counts = assertContentBlock(pack.id, unit.id, `L${key}`, block, {
          minCards: 3,
          maxCards: 5,
          minChecks: 4,
          maxChecks: 5,
          minStorySent: key === "1" ? 6 : 8,
          minExamples: 2,
          requirePractice: true,
        });
        totalCards += counts.cards;
        totalChecks += counts.checks;
      }
      continue;
    }

    const counts = assertContentBlock(pack.id, unit.id, "flat", unit, {
      minCards: 8,
      maxCards: 8,
      minChecks: 4,
      maxChecks: 4,
      minStorySent: 8,
      minExamples: 3,
    });
    totalCards += counts.cards;
    totalChecks += counts.checks;
  }
}

assert(totalUnits === 48, `48 units total (got ${totalUnits})`);
assert(byLevelUnits === 48, `all 48 units byLevel (got ${byLevelUnits})`);
assert(totalCards >= 48 * 3 * 3, `cards total reasonable (got ${totalCards})`);
assert(totalChecks >= 48 * 3 * 4, `checks total reasonable (got ${totalChecks})`);

assert(normalizeLibraryId("Econ-Basics") === "econ-basics", "normalize library id");
assert(normalizeLibraryItemId("u1:c1") === "u1:c1", "normalize library item id");
const prov = pickProvenanceFields({
  origin: "library",
  libraryId: "logic",
  libraryItemId: "u2:c3",
});
assert(prov.origin === "library" && prov.libraryId === "logic", "pick provenance");
assert(
  isDuplicateLibraryCard(
    [
      {
        sourceId: "manual-1",
        word: "Quan sát",
        origin: "library",
        libraryId: "logic",
        libraryItemId: "u1:c1",
      },
    ],
    "Quan sát",
    "logic",
    "u1:c1",
  ),
  "duplicate library card detect",
);
assert(
  !isDuplicateLibraryCard([], "Quan sát", "logic", "u1:c1"),
  "non-duplicate library card",
);
const link = resolveCardSourceLink(
  {
    origin: "library",
    libraryId: "logic",
    libraryItemId: "u1:c1",
  },
  [],
);
assert(link.ok === true && link.href.includes("logic"), "resolve library source link");

if (failed) {
  console.error(`smoke-skills-library: ${failed} failure(s)`);
  process.exit(1);
}
console.log(
  JSON.stringify({
    ok: true,
    totalUnits,
    totalCards,
    totalChecks,
    byLevelUnits,
  }),
);
