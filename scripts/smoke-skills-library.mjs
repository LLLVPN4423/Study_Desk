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
    assert(typeof unit.hook === "string" && unit.hook.trim(), `${pack.id}/${unit.id} hook`);
    assert(typeof unit.story === "string" && unit.story.length > 80, `${pack.id}/${unit.id} story length`);
    const sentences = unit.story
      .split(/(?<=[.!?…])\s+/)
      .filter((s) => s.trim().length > 5);
    assert(sentences.length >= 8, `${pack.id}/${unit.id} story >=8 sentences (${sentences.length})`);
    assert(Array.isArray(unit.explain) && unit.explain.length >= 4, `${pack.id}/${unit.id} explain`);
    assert(Array.isArray(unit.examples) && unit.examples.length >= 3, `${pack.id}/${unit.id} examples`);
    assert(Array.isArray(unit.watchOut) && unit.watchOut.length >= 2, `${pack.id}/${unit.id} watchOut`);
    assert(typeof unit.idea === "string" && unit.idea.trim(), `${pack.id}/${unit.id} idea`);
    assert(typeof unit.tryToday === "string" && unit.tryToday.trim(), `${pack.id}/${unit.id} tryToday`);
    assert(Array.isArray(unit.cards) && unit.cards.length === 8, `${pack.id}/${unit.id} 8 cards`);
    assert(Array.isArray(unit.checks) && unit.checks.length === 4, `${pack.id}/${unit.id} 4 checks`);

    for (const card of unit.cards) {
      totalCards += 1;
      assert(card.id && card.front && card.back, `${pack.id}/${unit.id}/${card.id} card fields`);
    }
    for (const check of unit.checks) {
      totalChecks += 1;
      assert(
        check.id &&
          check.prompt &&
          Array.isArray(check.choices) &&
          check.choices.length >= 3 &&
          typeof check.answer === "number" &&
          check.answer >= 0 &&
          check.answer < check.choices.length,
        `${pack.id}/${unit.id}/${check.id} check shape`,
      );
    }
  }
}

assert(totalUnits === 48, `48 units total (got ${totalUnits})`);
assert(totalCards === 384, `384 cards total (got ${totalCards})`);
assert(totalChecks === 192, `192 checks total (got ${totalChecks})`);

// Provenance helpers for library origin
assert(normalizeLibraryId("Econ-Basics") === "econ-basics", "normalize library id");
assert(normalizeLibraryItemId("u1:c1") === "u1:c1", "normalize library item id");
const prov = pickProvenanceFields({
  origin: "library",
  libraryId: "logic",
  libraryItemId: "u2:c3",
  sourceFileId: "should-drop",
  sourceAnchor: { kind: "notes", quote: "Nếu… thì…" },
});
assert(prov.origin === "library" && prov.libraryId === "logic", "library provenance pick");
assert(prov.sourceFileId === undefined, "library must not keep sourceFileId");
const link = resolveCardSourceLink(prov, []);
assert(
  link.ok &&
    link.kind === "library" &&
    link.href.includes("/learn/library/logic/"),
  "library source href",
);
assert(
  isDuplicateLibraryCard(
    [
      {
        sourceId: "manual-1",
        word: "Mẫu",
        origin: "library",
        libraryId: "ai-intro",
        libraryItemId: "u1:c1",
      },
    ],
    "mẫu",
    "ai-intro",
    "u1:c1",
  ),
  "library duplicate detected",
);
assert(
  !isDuplicateLibraryCard(
    [
      {
        sourceId: "manual-1",
        word: "Mẫu",
        origin: "library",
        libraryId: "ai-intro",
        libraryItemId: "u1:c1",
      },
    ],
    "mẫu",
    "ai-intro",
    "u1:c2",
  ),
  "different library item not duplicate",
);

if (failed) {
  console.error(`\n${failed} failed`);
  process.exit(1);
}
console.log("\nsmoke-skills-library: all assertions passed");
