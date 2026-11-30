/**
 * Local "error notebook": cards last graded Again/Hard (below Good).
 * Pure helpers for Learn UI + smoke tests — no network.
 */

import type { SerializedCard, TrackId } from "./learn-store-core";

/** ts-fsrs: 1 Again, 2 Hard, 3 Good, 4 Easy */
export const WEAK_GRADE_MAX = 2;

export type WeakCardRow = {
  sourceId: string;
  track: TrackId;
  word: string;
  reading?: string;
  meanings: string[];
  lastGrade: number;
  origin?: string;
  sourceFileId?: string;
  cultureItemId?: number;
};

export function isWeakLastGrade(grade: number | undefined | null): boolean {
  if (grade == null || !Number.isFinite(grade)) return false;
  return grade >= 1 && grade <= WEAK_GRADE_MAX;
}

export function listWeakCards(
  cards: SerializedCard[],
  track: TrackId,
): WeakCardRow[] {
  const rows: WeakCardRow[] = [];
  for (const c of cards) {
    if (!isWeakLastGrade(c.lastGrade)) continue;
    rows.push({
      sourceId: c.sourceId,
      track,
      word: (c.word || "").trim() || c.sourceId,
      reading: c.reading,
      meanings: Array.isArray(c.meanings) ? c.meanings : [],
      lastGrade: Number(c.lastGrade),
      origin: c.origin,
      sourceFileId: c.sourceFileId,
      cultureItemId: c.cultureItemId,
    });
  }
  // Again (1) before Hard (2); stable by word
  rows.sort((a, b) => {
    if (a.lastGrade !== b.lastGrade) return a.lastGrade - b.lastGrade;
    return a.word.localeCompare(b.word, "ja");
  });
  return rows;
}

export function weakGradeLabel(grade: number, lang: "vi" | "en"): string {
  if (grade <= 1) return lang === "en" ? "Again" : "Lại";
  if (grade === 2) return lang === "en" ? "Hard" : "Khó";
  return String(grade);
}
