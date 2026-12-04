import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, "..", "src", "data", "skills");
const catalog = JSON.parse(fs.readFileSync(path.join(dir, "catalog.json"), "utf8"));
const jargon = /timebox|dead time|Must\/Want|rage-bait/i;
let issues = 0;

for (const e of catalog) {
  const p = JSON.parse(fs.readFileSync(path.join(dir, `${e.id}.json`), "utf8"));
  const avg = Math.round(
    p.units.reduce((n, u) => n + u.story.length, 0) / p.units.length,
  );
  let thin = 0;
  for (const u of p.units) {
    if (u.story.length < 650) {
      thin += 1;
      console.log("thin story", e.id, u.id, u.story.length);
      issues += 1;
    }
    if (jargon.test(JSON.stringify(u))) {
      console.log("jargon", e.id, u.id);
      issues += 1;
    }
    if (u.explain.some((x) => x.length < 35)) {
      console.log("thin explain", e.id, u.id);
      issues += 1;
    }
  }
  console.log(e.id, "avgStory", avg, "thinStories", thin, "·", p.title);
}

if (issues) {
  console.error(`audit failed: ${issues} issues`);
  process.exit(1);
}
console.log("audit-skills-quality: ok");
