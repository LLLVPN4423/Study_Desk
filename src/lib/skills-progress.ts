import { STORAGE_KEYS } from "./storage-keys";
import type { AgeLevel } from "./skills-types";
import { normalizeAgeLevel } from "./skills-resolve";

export type SkillsUnitProgress = {
  readAt?: string;
  checkScore?: number;
  checkTotal?: number;
  checkAt?: string;
  cardsAdded?: number;
  /** Highest lesson step completed: 0..6 */
  stepReached?: number;
  practiceDone?: boolean;
  completedAt?: string;
  ageLevelUsed?: AgeLevel;
};

export type SkillsProgressState = {
  preferredAgeLevel: AgeLevel;
  /** libraryId → unitId → progress */
  byLibrary: Record<string, Record<string, SkillsUnitProgress>>;
};

function empty(): SkillsProgressState {
  return { preferredAgeLevel: 2, byLibrary: {} };
}

export function loadSkillsProgress(): SkillsProgressState {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.skillsProgress);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<SkillsProgressState>;
    if (!parsed || typeof parsed !== "object") return empty();
    return {
      preferredAgeLevel: normalizeAgeLevel(parsed.preferredAgeLevel),
      byLibrary: parsed.byLibrary || {},
    };
  } catch {
    return empty();
  }
}

export function saveSkillsProgress(state: SkillsProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.skillsProgress, JSON.stringify(state));
}

export function setPreferredAgeLevel(level: AgeLevel) {
  const state = loadSkillsProgress();
  state.preferredAgeLevel = level;
  saveSkillsProgress(state);
  return state;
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

export function markUnitStep(
  libraryId: string,
  unitId: string,
  step: number,
) {
  const state = loadSkillsProgress();
  const lib = state.byLibrary[libraryId] || {};
  const prev = lib[unitId] || {};
  lib[unitId] = {
    ...prev,
    stepReached: Math.max(prev.stepReached || 0, step),
    readAt: prev.readAt || new Date().toISOString(),
  };
  state.byLibrary[libraryId] = lib;
  saveSkillsProgress(state);
  return state;
}

export function markPracticeDone(libraryId: string, unitId: string) {
  const state = loadSkillsProgress();
  const lib = state.byLibrary[libraryId] || {};
  const prev = lib[unitId] || {};
  lib[unitId] = { ...prev, practiceDone: true };
  state.byLibrary[libraryId] = lib;
  saveSkillsProgress(state);
  return state;
}

export function markUnitCheck(
  libraryId: string,
  unitId: string,
  score: number,
  total: number,
  ageLevelUsed?: AgeLevel,
) {
  const state = loadSkillsProgress();
  const lib = state.byLibrary[libraryId] || {};
  const prev = lib[unitId] || {};
  const done = score >= Math.ceil(total * 0.5);
  lib[unitId] = {
    ...prev,
    checkScore: score,
    checkTotal: total,
    checkAt: new Date().toISOString(),
    ageLevelUsed: ageLevelUsed || prev.ageLevelUsed || state.preferredAgeLevel,
    completedAt: done
      ? prev.completedAt || new Date().toISOString()
      : prev.completedAt,
    stepReached: Math.max(prev.stepReached || 0, 6),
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
    return Boolean(u?.completedAt || (u?.readAt && u.checkAt));
  }).length;
}

export function continueUnitId(
  state: SkillsProgressState,
  libraryId: string,
  unitIds: string[],
): string | undefined {
  const lib = state.byLibrary[libraryId] || {};
  const inProgress = unitIds.find((id) => {
    const u = lib[id];
    return u && !u.completedAt && (u.stepReached || 0) > 0;
  });
  if (inProgress) return inProgress;
  return unitIds.find((id) => !lib[id]?.completedAt && !lib[id]?.checkAt);
}
