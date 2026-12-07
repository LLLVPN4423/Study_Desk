/** Dynamic loaders for grammar / kanji banks (by track or JLPT level). */

export type GrammarItem = {
  id: string;
  level: string;
  pattern: string;
  prompt: string;
  meaning: string;
  choices: string[];
  answer: number;
  note: string;
  tags?: string[];
};

export type KanjiItem = {
  character: string;
  level: string;
  meanings: string[];
  onyomi: string[];
  kunyomi: string[];
  strokes?: number;
  words?: string[];
};

export type KanjiLevel = "N5" | "N4" | "N3" | "N2" | "N1";
export type HanziLevel = "HSK1" | "HSK2" | "HSK3" | "HSK4" | "HSK5" | "HSK6";

const grammarCache = new Map<"jp" | "en" | "zh", GrammarItem[]>();
const grammarPending = new Map<"jp" | "en" | "zh", Promise<GrammarItem[]>>();

const kanjiCache = new Map<KanjiLevel, KanjiItem[]>();
const kanjiPending = new Map<KanjiLevel, Promise<KanjiItem[]>>();

const hanziCache = new Map<HanziLevel, KanjiItem[]>();
const hanziPending = new Map<HanziLevel, Promise<KanjiItem[]>>();

const kanjiLoaders: Record<KanjiLevel, () => Promise<{ default: KanjiItem[] }>> = {
  N5: () => import("@/data/openjlpt-kanji-n5.json"),
  N4: () => import("@/data/openjlpt-kanji-n4.json"),
  N3: () => import("@/data/openjlpt-kanji-n3.json"),
  N2: () => import("@/data/openjlpt-kanji-n2.json"),
  N1: () => import("@/data/openjlpt-kanji-n1.json"),
};

const hanziLoaders: Record<HanziLevel, () => Promise<{ default: KanjiItem[] }>> = {
  HSK1: () => import("@/data/hsk-hanzi-1.json"),
  HSK2: () => import("@/data/hsk-hanzi-2.json"),
  HSK3: () => import("@/data/hsk-hanzi-3.json"),
  HSK4: () => import("@/data/hsk-hanzi-4.json"),
  HSK5: () => import("@/data/hsk-hanzi-5.json"),
  HSK6: () => import("@/data/hsk-hanzi-6.json"),
};

export async function ensureGrammarTrack(track: "jp" | "en" | "zh"): Promise<GrammarItem[]> {
  const hit = grammarCache.get(track);
  if (hit) return hit;
  let p = grammarPending.get(track);
  if (!p) {
    p = (async () => {
      const mod =
        track === "jp"
          ? await import("@/data/grammar-jp.json")
          : track === "zh"
            ? await import("@/data/grammar-zh.json")
            : await import("@/data/grammar-en.json");
      const rows = mod.default as GrammarItem[];
      grammarCache.set(track, rows);
      grammarPending.delete(track);
      return rows;
    })();
    grammarPending.set(track, p);
  }
  return p;
}

export function getGrammarTrack(track: "jp" | "en" | "zh"): GrammarItem[] {
  return grammarCache.get(track) || [];
}

export async function ensureKanjiLevel(level: KanjiLevel): Promise<KanjiItem[]> {
  const hit = kanjiCache.get(level);
  if (hit) return hit;
  let p = kanjiPending.get(level);
  if (!p) {
    p = (async () => {
      const mod = await kanjiLoaders[level]();
      const rows = mod.default as KanjiItem[];
      kanjiCache.set(level, rows);
      kanjiPending.delete(level);
      return rows;
    })();
    kanjiPending.set(level, p);
  }
  return p;
}

export function getKanjiLevel(level: KanjiLevel): KanjiItem[] {
  return kanjiCache.get(level) || [];
}

export async function ensureKanjiCounts(): Promise<Record<KanjiLevel, number>> {
  const levels: KanjiLevel[] = ["N5", "N4", "N3", "N2", "N1"];
  await Promise.all(levels.map((lv) => ensureKanjiLevel(lv)));
  return Object.fromEntries(
    levels.map((lv) => [lv, getKanjiLevel(lv).length]),
  ) as Record<KanjiLevel, number>;
}

export function normalizeHanziLevel(level: string): HanziLevel {
  const u = level.toUpperCase().replace(/\s+/g, "");
  if ((["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"] as const).includes(u as HanziLevel)) {
    return u as HanziLevel;
  }
  const m = u.match(/^HSK([1-6])/);
  if (m) return `HSK${m[1]}` as HanziLevel;
  return "HSK1";
}

export async function ensureHanziLevel(level: HanziLevel | string): Promise<KanjiItem[]> {
  const key = normalizeHanziLevel(String(level));
  const hit = hanziCache.get(key);
  if (hit) return hit;
  let p = hanziPending.get(key);
  if (!p) {
    p = (async () => {
      const mod = await hanziLoaders[key]();
      const rows = mod.default as KanjiItem[];
      hanziCache.set(key, rows);
      hanziPending.delete(key);
      return rows;
    })();
    hanziPending.set(key, p);
  }
  return p;
}

export function getHanziLevel(level: HanziLevel | string): KanjiItem[] {
  return hanziCache.get(normalizeHanziLevel(String(level))) || [];
}

export async function ensureHanziCounts(): Promise<Record<HanziLevel, number>> {
  const levels: HanziLevel[] = ["HSK1", "HSK2", "HSK3", "HSK4", "HSK5", "HSK6"];
  await Promise.all(levels.map((lv) => ensureHanziLevel(lv)));
  return Object.fromEntries(
    levels.map((lv) => [lv, getHanziLevel(lv).length]),
  ) as Record<HanziLevel, number>;
}
