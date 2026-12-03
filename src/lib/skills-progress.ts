import { STORAGE_KEYS } from "./storage-keys";

export type SkillsUnitProgress = {
  readAt?: string;
  checkScore?: number;
  checkTotal?: number;
  checkAt?: string;
  cardsAdded?: number;
};

export type SkillsProgressState = {
  /** libraryId → unitId → progress */
  byLibrary: Record<string, Record<string, SkillsUnitProgress>>;
};

function empty(): SkillsProgressState {
  return { byLibrary: {} };
}

export function loadSkillsProgress(): SkillsProgressState {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.skillsProgress);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as SkillsProgressState;
    if (!parsed || typeof parsed !== "object" || !parsed.byLibrary) {
      return empty();
    }
    return { byLibrary: parsed.byLibrary || {} };
  } catch {
    return empty();
  }
}

export function saveSkillsProgress(state: SkillsProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.skillsProgress, JSON.stringify(state));
}

export function markUnitRead(libraryId: string, unitId: string) {
  const state = loadSkillsProgress();
  const lib = state.byLibrary[libraryId] || {};
  const prev = lib[unitId] || {};
  lib[unitId] = { ...prev, readAt: new Date().toISOString() };
  state.byLibrary[libraryId] = lib;
  saveSkillsProgress(state);
  return state;
}

export function markUnitCheck(
  libraryId: string,
  unitId: string,
  score: number,
  total: number,
) {
  const state = loadSkillsProgress();
  const lib = state.byLibrary[libraryId] || {};
  const prev = lib[unitId] || {};
  lib[unitId] = {
    ...prev,
    checkScore: score,
    checkTotal: total,
    checkAt: new Date().toISOString(),
  };
  state.byLibrary[libraryId] = lib;
  saveSkillsProgress(state);
  return state;
}

export function markCardsAdded(
  libraryId: string,
  unitId: string,
  count: number,
) {
  const state = loadSkillsProgress();
  const lib = state.byLibrary[libraryId] || {};
  const prev = lib[unitId] || {};
  lib[unitId] = {
    ...prev,
    cardsAdded: Math.max(prev.cardsAdded || 0, count),
  };
  state.byLibrary[libraryId] = lib;
  saveSkillsProgress(state);
  return state;
}

export function getUnitProgress(
  state: SkillsProgressState,
  libraryId: string,
  unitId: string,
): SkillsUnitProgress | undefined {
  return state.byLibrary[libraryId]?.[unitId];
}

export function libraryDoneCount(
  state: SkillsProgressState,
  libraryId: string,
  unitIds: string[],
): number {
  const lib = state.byLibrary[libraryId] || {};
  return unitIds.filter((id) => {
    const u = lib[id];
    return Boolean(u?.readAt && u.checkAt);
  }).length;
}
