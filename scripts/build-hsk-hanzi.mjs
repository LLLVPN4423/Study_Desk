/**
 * Build HSK-banded hanzi banks from vocab seeds + OpenCidian.
 *
 * Inputs: src/data/hsk{1..6}-seed.json, optional tmp/hsk-src/entries.jsonl
 * Outputs: src/data/hsk-hanzi-{1..6}.json (KanjiItem-shaped: onyomi=pinyin)
 *
 * Usage: node scripts/build-hsk-hanzi.mjs
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dataDir = path.join(root, "src", "data");
const entriesPath = path.join(root, "tmp", "hsk-src", "entries.jsonl");

const HANZI_RE = /[\u4e00-\u9fff]/gu;

async function loadCharIndex(entriesPath) {
  const byChar = new Map();
  if (!fs.existsSync(entriesPath)) {
    console.warn("No OpenCidian entries — hanzi gloss from vocab only.");
    return byChar;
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
    if (!simp || typeof simp !== "string" || [...simp].length !== 1) continue;
    if (!HANZI_RE.test(simp)) continue;
    HANZI_RE.lastIndex = 0;
    const py = row.pinyin || row.py || row.reading;
    const vi = Array.isArray(row.vi?.senses)
      ? row.vi.senses.map((s) => String(s).split(/[;；]/)[0].trim()).filter(Boolean).slice(0, 3)
      : [];
    const en = Array.isArray(row.en?.senses)
      ? row.en.senses.map((s) => String(s).split(/[;；]/)[0].trim()).filter(Boolean).slice(0, 3)
      : Array.isArray(row.definitions)
        ? row.definitions.map((s) => String(s).split(/[;；]/)[0].trim()).filter(Boolean).slice(0, 3)
        : [];
    const meanings = [...new Set([...vi, ...en])].slice(0, 4);
    const pinyins = typeof py === "string" && py.trim() ? [py.trim()] : [];
    if (!byChar.has(simp)) {
      byChar.set(simp, { meanings, pinyins });
    } else {
      const cur = byChar.get(simp);
      cur.meanings = [...new Set([...cur.meanings, ...meanings])].slice(0, 4);
      cur.pinyins = [...new Set([...cur.pinyins, ...pinyins])].slice(0, 3);
    }
  }
  console.log(`OpenCidian single-char index: ${byChar.size}`);
  return byChar;
}

const charIndex = await loadCharIndex(entriesPath);

/** First HSK band that introduces each character. */
const firstBand = new Map();
const wordsByChar = new Map();
const pinyinFromWord = new Map();

for (const n of [1, 2, 3, 4, 5, 6]) {
  const seeds = JSON.parse(fs.readFileSync(path.join(dataDir, `hsk${n}-seed.json`), "utf8"));
  const level = `HSK${n}`;
  for (const seed of seeds) {
    const word = String(seed.word || "");
    const reading = String(seed.reading || "").trim();
    const chars = word.match(HANZI_RE) || [];
    for (const ch of chars) {
      if (!firstBand.has(ch)) firstBand.set(ch, level);
      if (!wordsByChar.has(ch)) wordsByChar.set(ch, []);
      const list = wordsByChar.get(ch);
      if (list.length < 6 && !list.includes(word)) list.push(word);
      if (reading && word.length === 1 && !pinyinFromWord.has(ch)) {
        pinyinFromWord.set(ch, reading);
      }
    }
  }
}

for (const n of [1, 2, 3, 4, 5, 6]) {
  const level = `HSK${n}`;
  const rows = [];
  for (const [ch, band] of firstBand) {
    if (band !== level) continue;
    const oc = charIndex.get(ch) || { meanings: [], pinyins: [] };
    const meanings =
      oc.meanings.length > 0
        ? oc.meanings
        : ["(chưa có nghĩa)"];
    const onyomi = [
      ...new Set(
        [
          ...(oc.pinyins || []),
          pinyinFromWord.get(ch),
        ].filter(Boolean),
      ),
    ].slice(0, 3);
    rows.push({
      character: ch,
      level,
      meanings,
      onyomi: onyomi.length ? onyomi : ["—"],
      kunyomi: [],
      words: wordsByChar.get(ch) || [],
    });
  }
  rows.sort((a, b) => a.character.localeCompare(b.character, "zh-Hans"));
  const dest = path.join(dataDir, `hsk-hanzi-${n}.json`);
  fs.writeFileSync(dest, `${JSON.stringify(rows, null, 2)}\n`, "utf8");
  console.log(`Wrote ${dest} (${rows.length})`);
}

console.log(`Total unique hanzi: ${firstBand.size}`);
