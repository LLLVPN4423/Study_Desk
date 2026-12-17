import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = process.env.SKILLS_DATA_DIR
  ? path.resolve(process.env.SKILLS_DATA_DIR)
  : path.join(__dirname, "..", "src", "data", "skills");
const catalog = JSON.parse(fs.readFileSync(path.join(dir, "catalog.json"), "utf8"));
const onlyPack = process.argv[2];
const jargon = /timebox|dead time|Must\/Want|rage-bait/i;
const vagueTry =
  /^(hãy |nên |cố gắng |quản lý thời gian tốt|học tốt hơn|suy nghĩ về)/i;
const bannedPhrases = [
  /Trong chuyện của/i,
  /Em thử nhớ:/i,
  /Em có thể thử lại bằng ví dụ/i,
];
const symbols = /≠|→|=>|\s>\s|\s<\s/;
const englishL1 =
  /(^|[^\p{L}])(output|input|data|prompt|share|react|panic|hallucination|privacy|marketing|deadline|online|post|clip|app|chat)(?=[^\p{L}]|$)/iu;
const nameStop = new Set([
  "Bảy", "Hai", "Ba", "Tư", "Năm", "Sáu", "Nhật", "Chủ", "Thứ", "Tết",
  "Việt", "Nam", "Hà", "Nội", "Trung", "Thu", "Google", "Zalo",
]);
const nameRe = /(?<=\p{Ll}[,]?\s)(\p{Lu}\p{Ll}{1,5})(?=[\s,.!?:;)"”])/gu;
let issues = 0;

function report(...parts) {
  console.log(...parts);
  issues += 1;
}

function blocksOf(unit) {
  if (unit.byLevel) {
    return ["1", "2", "3"].map((k) => ({
      label: `L${k}`,
      block: unit.byLevel[k],
    }));
  }
  return [{ label: "flat", block: unit }];
}

function sentencesOf(text) {
  return String(text)
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function proseOf(block) {
  const out = [block.hook, block.story, block.idea, block.tryToday];
  out.push(...(block.explain ?? []), ...(block.examples ?? []), ...(block.watchOut ?? []));
  for (const c of block.cards ?? []) out.push(c.back);
  for (const q of block.checks ?? []) {
    out.push(q.prompt, q.feedbackCorrect, q.feedbackWrong);
  }
  for (const p of block.practice ?? []) {
    out.push(p.prompt, p.feedbackCorrect, p.feedbackWrong);
  }
  return out.filter((x) => typeof x === "string");
}

function hasWord(text, word) {
  return new RegExp(`(^|[^\\p{L}])${word}(?=[^\\p{L}]|$)`, "u").test(text);
}

for (const e of catalog) {
  if (onlyPack && e.id !== onlyPack) continue;
  const p = JSON.parse(fs.readFileSync(path.join(dir, `${e.id}.json`), "utf8"));
  const stories = [];
  let thin = 0;
  const names = new Set();
  for (const u of p.units) {
    for (const { block } of blocksOf(u)) {
      for (const m of String(block?.story ?? "").matchAll(nameRe)) {
        if (!nameStop.has(m[1])) names.add(m[1]);
      }
    }
  }
  const sentenceLessons = new Map();

  for (const u of p.units) {
    for (const { label, block } of blocksOf(u)) {
      const where = `${e.id} ${u.id} ${label}`;
      if (!block?.story) {
        report("missing story", where);
        continue;
      }
      stories.push(block.story.length);
      const minLen = label === "L1" ? 280 : 450;
      if (block.story.length < minLen) {
        thin += 1;
        report("thin story", where, block.story.length);
      }
      if (jargon.test(JSON.stringify(block))) report("jargon", where);
      if (!Array.isArray(block.explain) || block.explain.some((x) => x.length < 25)) {
        report("thin explain", where);
      }
      const tryToday = typeof block.tryToday === "string" ? block.tryToday.trim() : "";
      if (!tryToday || tryToday.length < 28) {
        report("thin tryToday", where, tryToday.length);
      } else if (vagueTry.test(tryToday)) {
        report("vague tryToday", where);
      }
      const hasApply = Array.isArray(block.checks)
        ? block.checks.some((c) => c?.kind === "apply" || c?.kind === "scenario")
        : false;
      if (label === "L1" && Array.isArray(block.checks) && block.checks.length && !hasApply) {
        report("L1 missing apply/scenario check", where);
      }

      const prose = proseOf(block);
      const joined = prose.join("\n");
      for (const re of bannedPhrases) {
        if (re.test(joined)) report("banned phrase", where, re.source);
      }
      if (symbols.test(joined)) report("symbol in prose", where);
      if (label === "L1") {
        const m = joined.match(englishL1);
        if (m) report("english word in L1", where, m[2]);
        const sents = sentencesOf([block.story, ...(block.explain ?? [])].join("\n"));
        const words = sents.map((s) => s.split(/\s+/).length);
        const avg = words.reduce((n, x) => n + x, 0) / Math.max(1, words.length);
        if (avg > 22) report("L1 sentences too long", where, avg.toFixed(1));
      }

      const reasoning = [...(block.explain ?? []), ...(block.watchOut ?? []), block.idea ?? ""].join("\n");
      for (const n of names) {
        if (hasWord(reasoning, n) && !hasWord(block.story, n)) {
          report("name not in story", where, n);
        }
      }

      for (const item of [...(block.checks ?? []), ...(block.practice ?? [])]) {
        for (const key of ["feedbackCorrect", "feedbackWrong"]) {
          const fb = item?.[key];
          if (typeof fb === "string" && fb.trim().length < 20) {
            report("short feedback", where, item.id, key);
          }
        }
      }

      for (const s of sentencesOf([...(block.explain ?? []), ...(block.watchOut ?? []), ...(block.examples ?? [])].join("\n"))) {
        if (s.length < 20) continue;
        const set = sentenceLessons.get(s) ?? new Set();
        set.add(`${u.id} ${label}`);
        sentenceLessons.set(s, set);
      }
    }
  }
  for (const [s, set] of sentenceLessons) {
    if (set.size >= 3) report("repeated sentence", e.id, `${set.size}x`, JSON.stringify(s.slice(0, 70)));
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
