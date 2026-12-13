import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, "..", "src", "data", "skills");
const catalog = JSON.parse(fs.readFileSync(path.join(dir, "catalog.json"), "utf8"));
const jargon = /timebox|dead time|Must\/Want|rage-bait/i;
const vagueTry =
  /^(hãy |nên |cố gắng |quản lý thời gian tốt|học tốt hơn|suy nghĩ về)/i;
let issues = 0;

function blocksOf(unit) {
  if (unit.byLevel) {
    return ["1", "2", "3"].map((k) => ({
      label: `L${k}`,
      block: unit.byLevel[k],
    }));
  }
  return [{ label: "flat", block: unit }];
}

for (const e of catalog) {
  const p = JSON.parse(fs.readFileSync(path.join(dir, `${e.id}.json`), "utf8"));
  const stories = [];
  let thin = 0;
  for (const u of p.units) {
    for (const { label, block } of blocksOf(u)) {
      if (!block?.story) {
        console.log("missing story", e.id, u.id, label);
        issues += 1;
        continue;
      }
      stories.push(block.story.length);
      const minLen = label === "L1" ? 280 : 450;
      if (block.story.length < minLen) {
        thin += 1;
        console.log("thin story", e.id, u.id, label, block.story.length);
        issues += 1;
      }
      if (jargon.test(JSON.stringify(block))) {
        console.log("jargon", e.id, u.id, label);
        issues += 1;
      }
      if (!Array.isArray(block.explain) || block.explain.some((x) => x.length < 25)) {
        console.log("thin explain", e.id, u.id, label);
        issues += 1;
      }
      const tryToday = typeof block.tryToday === "string" ? block.tryToday.trim() : "";
      if (!tryToday || tryToday.length < 28) {
        console.log("thin tryToday", e.id, u.id, label, tryToday.length);
        issues += 1;
      } else if (vagueTry.test(tryToday)) {
        console.log("vague tryToday", e.id, u.id, label);
        issues += 1;
      }
      const hasApply = Array.isArray(block.checks)
        ? block.checks.some((c) => c?.kind === "apply" || c?.kind === "scenario")
        : false;
      if (label === "L1" && Array.isArray(block.checks) && block.checks.length && !hasApply) {
        console.log("L1 missing apply/scenario check", e.id, u.id);
        issues += 1;
      }
    }
  }
  const avg = stories.length
    ? Math.round(stories.reduce((n, x) => n + x, 0) / stories.length)
    : 0;
  console.log(e.id, "avgStory", avg, "thinStories", thin, "·", p.title);
}

if (issues) {
  console.error(`audit failed: ${issues} issues`);
  process.exit(1);
}
console.log("audit-skills-quality: ok");
