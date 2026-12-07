/**
 * Build Study Desk HSK VocabSeed JSON from free sources in tmp/hsk-src/.
 *
 * Inputs:
 *   tmp/hsk-src/hsk3_level_{1..6}.json  — itsyujay/hsk3-vocabulary (CC BY 4.0)
 *   tmp/hsk-src/entries.jsonl            — OpenCidian entries (CC BY-SA 4.0), optional VI
 *
 * Outputs:
 *   src/data/hsk{1..6}-seed.json
 *
 * Usage: node scripts/build-hsk-seeds.mjs
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const srcDir = path.join(root, "tmp", "hsk-src");
const outDir = path.join(root, "src", "data");

function seedId(word, level) {
  return crypto.createHash("sha1").update(`zh|${level}|${word}`).digest("hex").slice(0, 10);
}

function splitEn(en) {
  if (!en || typeof en !== "string") return [];
  return en
    .split(/[;；]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);
}

async function loadViIndex(entriesPath) {
  const bySimp = new Map();
  if (!fs.existsSync(entriesPath)) {
    console.warn("No OpenCidian entries.jsonl — VI glosses skipped.");
    return bySimp;
  }
  const rl = readline.createInterface({
    input: fs.createReadStream(entriesPath, { encoding: "utf8" }),
    crlfDelay: Infinity,
  });
  for await (const line of rl) {
    const t = line.trim();
    if (!t) continue;
    let row;
    try {
      row = JSON.parse(t);
    } catch {
      continue;
    }
    const simp = row.simp;
    if (!simp || typeof simp !== "string") continue;
    const viSenses = row.vi?.senses;
    if (!Array.isArray(viSenses) || !viSenses.length) continue;
    const cleaned = viSenses
      .map((s) => String(s).split(/[;；]/)[0].trim())
      .filter(Boolean)
      .slice(0, 3);
    if (!cleaned.length) continue;
    if (!bySimp.has(simp)) bySimp.set(simp, cleaned);
  }
  console.log(`OpenCidian VI index: ${bySimp.size} simp keys`);
  return bySimp;
}

function convertLevel(rows, levelLabel, viIndex) {
  const out = [];
  const seen = new Set();
  for (const row of rows) {
    const word = String(row.hanzi || row.hanzi_official || "").trim();
    if (!word || seen.has(word)) continue;
    seen.add(word);
    const en = splitEn(row.en);
    const vi = viIndex.get(word) || [];
    const meanings = [...new Set([...vi, ...en])].slice(0, 4);
    if (!meanings.length) meanings.push("(chưa có nghĩa)");
    const item = {
      id: seedId(word, levelLabel),
      word,
      reading: String(row.pinyin || "").trim() || undefined,
      romaji: String(row.pinyin_numbered || "").trim() || undefined,
      meanings,
      level: levelLabel,
      pos: Array.isArray(row.pos_en) ? row.pos_en.join(",") : row.pos || undefined,
    };
    if (row.example_zh) {
      item.examples = [
        {
          ja: String(row.example_zh),
          en: String(row.example_en || row.example_pinyin || ""),
        },
      ];
    }
    out.push(item);
  }
  return out;
}

const viIndex = await loadViIndex(path.join(srcDir, "entries.jsonl"));

for (const n of [1, 2, 3, 4, 5, 6]) {
  const input = path.join(srcDir, `hsk3_level_${n}.json`);
  if (!fs.existsSync(input)) {
    throw new Error(`Missing ${input}`);
  }
  const rows = JSON.parse(fs.readFileSync(input, "utf8"));
  const level = `HSK${n}`;
  const seeds = convertLevel(rows, level, viIndex);
  const dest = path.join(outDir, `hsk${n}-seed.json`);
  fs.writeFileSync(dest, `${JSON.stringify(seeds, null, 2)}\n`, "utf8");
  console.log(`Wrote ${dest} (${seeds.length})`);
}

console.log("Done. Attribution: itsyujay/hsk3-vocabulary (CC BY 4.0); OpenCidian (CC BY-SA 4.0) for VI.");
