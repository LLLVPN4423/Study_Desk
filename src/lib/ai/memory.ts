import { STORAGE_KEYS } from "@/lib/storage-keys";
import type { TrackId } from "@/lib/learn-store-core";

export type CompanionMemory = {
  lastFocusId: string | null;
  lastFocusAt: number | null;
  lastTrack: TrackId | null;
  /** Recently acted suggestion ids (newest first, capped) */
  actedIds: string[];
  lastCoachAt: number | null;
};

const EMPTY: CompanionMemory = {
  lastFocusId: null,
  lastFocusAt: null,
  lastTrack: null,
  actedIds: [],
  lastCoachAt: null,
};

export function loadCompanionMemory(): CompanionMemory {
  if (typeof window === "undefined") return { ...EMPTY };
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.companionMemory);
    if (!raw) return { ...EMPTY };
    const p = JSON.parse(raw) as Partial<CompanionMemory>;
    return {
      lastFocusId: typeof p.lastFocusId === "string" ? p.lastFocusId : null,
      lastFocusAt: typeof p.lastFocusAt === "number" ? p.lastFocusAt : null,
      lastTrack:
        p.lastTrack === "jp" || p.lastTrack === "en" || p.lastTrack === "zh"
          ? p.lastTrack
          : null,
      actedIds: Array.isArray(p.actedIds)
        ? p.actedIds.filter((x): x is string => typeof x === "string").slice(0, 12)
        : [],
      lastCoachAt: typeof p.lastCoachAt === "number" ? p.lastCoachAt : null,
    };
  } catch {
    return { ...EMPTY };
  }
}

function save(mem: CompanionMemory) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.companionMemory, JSON.stringify(mem));
}

export function rememberCompanionFocus(id: string, track: TrackId) {
  const mem = loadCompanionMemory();
  mem.lastFocusId = id;
  mem.lastFocusAt = Date.now();
  mem.lastTrack = track;
  mem.lastCoachAt = Date.now();
  if (!mem.actedIds.includes(id)) mem.actedIds = [id, ...mem.actedIds].slice(0, 12);
  save(mem);
}

export function touchCompanionCoach() {
  const mem = loadCompanionMemory();
  mem.lastCoachAt = Date.now();
  save(mem);
}
