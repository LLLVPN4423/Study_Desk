/**
 * Desk-safe learn persistence — no vocab seeds, roadmap, gloss, or lessons.
 * Full Learn flows use learn-store.ts (which builds on this).
 */
"use client";

import {
  coerceSnapshot,
  newCard,
  serializeCard,
  type CardSnapshot,
} from "./fsrs";
import {
  emptyEvidence,
  normalizeEvidence,
  type PathEvidence,
} from "./path-evidence";
import {
  normalizePathGoals,
  type PathGoals,
} from "./path-goals";
import { STORAGE_KEYS } from "./storage-keys";
import type { RoadmapPlan } from "./roadmap";
import {
  isDuplicateCultureCard,
  isDuplicateDeskCard,
  isDuplicateLibraryCard,
  pickProvenanceFields,
  type SourceAnchor,
} from "./card-provenance";

export type TrackId = "jp" | "en" | "zh";
export const TRACK_IDS: readonly TrackId[] = ["jp", "en", "zh"] as const;
export type { RoadmapPlan };
export type { SourceAnchor } from "./card-provenance";

export function isTrackId(v: unknown): v is TrackId {
  return v === "jp" || v === "en" || v === "zh";
}

export function parseTrackParam(
  v: string | null | undefined,
  fallback: TrackId = "jp",
): TrackId {
  return isTrackId(v) ? v : fallback;
}

export type SerializedCard = {
  sourceId: string;
  track: TrackId;
  word?: string;
  reading?: string;
  meanings?: string[];
  exampleJa?: string;
  exampleEn?: string;
  card: CardSnapshot;
  lastGrade?: number;
  /** Slice 2B / Phase 5 / skills — optional provenance (additive; legacy cards omit). */
  origin?: "curriculum" | "manual" | "desk" | "culture" | "library";
  sourceFileId?: string;
  sourceAnchor?: SourceAnchor;
  cultureItemId?: number;
  libraryId?: string;
  libraryItemId?: string;
};

export type ActionProgressEntry = {
  doneAt: string;
  score?: number;
};

export type DayActivity = {
  day: string;
  minutes: number;
  reviews: number;
  actions: number;
};

export type TrackState = {
  band: string | null;
  placementDone: boolean;
  pathActive: boolean;
  cards: SerializedCard[];
  roadmap: RoadmapPlan | null;
  actionProgress: Record<string, ActionProgressEntry>;
  pathGoals: PathGoals | null;
  evidence: PathEvidence;
  pathStartedAt?: string | null;
  lessonProgress?: Record<string, { doneAt: string }>;
};

export const LEARN_PATHS_EPOCH = 8;

export type LearnState = {
  preferredTrack: TrackId;
  jp: TrackState;
  en: TrackState;
  zh: TrackState;
  reviewsToday: number;
  newCardsToday: number;
  lookupsToday: number;
  dayKey: string;
  mocksThisMonth: number;
  mockMonthKey: string;
  activityLog: DayActivity[];
  pathsEpoch?: number;
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function monthKey() {
  return new Date().toISOString().slice(0, 7);
}

export function emptyTrack(): TrackState {
  return {
    band: null,
    placementDone: false,
    pathActive: false,
    cards: [],
    roadmap: null,
    actionProgress: {},
    pathGoals: null,
    evidence: emptyEvidence(),
    pathStartedAt: null,
    lessonProgress: {},
  };
}

export function defaultLearn(): LearnState {
  return {
    preferredTrack: "jp",
    jp: emptyTrack(),
    en: emptyTrack(),
    zh: emptyTrack(),
    reviewsToday: 0,
    newCardsToday: 0,
    lookupsToday: 0,
    dayKey: todayKey(),
    mocksThisMonth: 0,
    mockMonthKey: monthKey(),
    activityLog: [],
    pathsEpoch: LEARN_PATHS_EPOCH,
  };
}

function ensureTrackFields(t: TrackState): TrackState {
  return {
    ...t,
    actionProgress: t.actionProgress && typeof t.actionProgress === "object" ? t.actionProgress : {},
    pathGoals: t.pathGoals ? normalizePathGoals(t.pathGoals) : null,
    evidence: normalizeEvidence(t.evidence),
    pathStartedAt: t.pathStartedAt || t.roadmap?.startedAt || null,
    lessonProgress:
      t.lessonProgress && typeof t.lessonProgress === "object" ? t.lessonProgress : {},
  };
}

export function normalize(state: LearnState): LearnState {
  let next = { ...state };
  if (!next.jp) next.jp = emptyTrack();
  if (!next.en) next.en = emptyTrack();
  if (!next.zh) next.zh = emptyTrack();
  if (!isTrackId(next.preferredTrack)) next.preferredTrack = "jp";
  next.jp = ensureTrackFields({
    ...next.jp,
    roadmap: next.jp.roadmap === undefined ? null : next.jp.roadmap,
  });
  next.en = ensureTrackFields({
    ...next.en,
    roadmap: next.en.roadmap === undefined ? null : next.en.roadmap,
  });
  next.zh = ensureTrackFields({
    ...next.zh,
    roadmap: next.zh.roadmap === undefined ? null : next.zh.roadmap,
  });
  if (!Array.isArray(next.activityLog)) next.activityLog = [];
  if (typeof next.newCardsToday !== "number") next.newCardsToday = 0;
  if (next.dayKey !== todayKey()) {
    next = {
      ...next,
      dayKey: todayKey(),
      reviewsToday: 0,
      newCardsToday: 0,
      lookupsToday: 0,
    };
  }
  if (next.pathsEpoch !== LEARN_PATHS_EPOCH) {
    // Wipe curriculum tracks on epoch bump; keep additive zh slot empty if missing.
    next = {
      ...next,
      jp: emptyTrack(),
      en: emptyTrack(),
      zh: emptyTrack(),
      reviewsToday: 0,
      newCardsToday: 0,
      lookupsToday: 0,
      activityLog: [],
      pathsEpoch: LEARN_PATHS_EPOCH,
    };
  }
  if (next.mockMonthKey !== monthKey()) {
    next = { ...next, mockMonthKey: monthKey(), mocksThisMonth: 0 };
  }
  return next;
}

function migrate(raw: Record<string, unknown>): LearnState {
  const base = defaultLearn();
  if (raw.jp || raw.en || raw.zh) {
    const state = normalize({ ...base, ...(raw as unknown as LearnState) });
    state.jp.cards = state.jp.cards.map((c) => ({
      ...c,
      card: coerceSnapshot(c.card as CardSnapshot),
    }));
    state.en.cards = state.en.cards.map((c) => ({
      ...c,
      card: coerceSnapshot(c.card as CardSnapshot),
    }));
    state.zh.cards = (state.zh.cards || []).map((c) => ({
      ...c,
      track: "zh" as const,
      card: coerceSnapshot(c.card as CardSnapshot),
    }));
    return state;
  }
  const cards = Array.isArray(raw.cards) ? (raw.cards as SerializedCard[]) : [];
  return normalize({
    ...base,
    preferredTrack: "jp",
    jp: {
      band: (raw.placementBand as string) || null,
      placementDone: Boolean(raw.placementDone),
      pathActive: Boolean(raw.pathActive),
      cards: cards.map((c) => ({
        ...c,
        track: "jp" as const,
        card: coerceSnapshot(c.card as CardSnapshot),
      })),
      roadmap: null,
      actionProgress: {},
      pathGoals: null,
      evidence: emptyEvidence(),
    },
    activityLog: [],
    reviewsToday: Number(raw.reviewsToday) || 0,
    lookupsToday: Number(raw.lookupsToday) || 0,
    dayKey: String(raw.dayKey || todayKey()),
  });
}

/**
 * Read learn state from localStorage without seeding beginner paths.
 * Safe for Desk — does not pull curriculum JSON.
 */
export function readLearn(): LearnState {
  if (typeof window === "undefined") return defaultLearn();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.learn);
    if (!raw) return defaultLearn();
    return migrate(JSON.parse(raw) as LearnState & Record<string, unknown>);
  } catch {
    return defaultLearn();
  }
}

export function saveLearn(state: LearnState) {
  localStorage.setItem(STORAGE_KEYS.learn, JSON.stringify(state));
}

export function getTrack(state: LearnState, track: TrackId): TrackState {
  if (track === "zh") return state.zh;
  if (track === "en") return state.en;
  return state.jp;
}

/** Deactivate pathActive on every track except `track`. */
export function deactivateOtherPaths(state: LearnState, track: TrackId) {
  for (const id of TRACK_IDS) {
    if (id !== track) getTrack(state, id).pathActive = false;
  }
}

export function addManualCard(input: {
  track: TrackId;
  word: string;
  meanings: string[];
  reading?: string;
  /** Slice 2B — optional Desk file id + quote/page anchor. */
  sourceFileId?: string;
  sourceAnchor?: SourceAnchor;
  origin?: "manual" | "desk" | "culture" | "library";
  /** Phase 5 — Japan heritage seed id (culture cards only). */
  cultureItemId?: number;
  /** Skills library pack + item ids. */
  libraryId?: string;
  libraryItemId?: string;
  /** When true, reject same word+source already on this track. */
  rejectDuplicate?: boolean;
}) {
  const state = readLearn();
  const t = getTrack(state, input.track);
  const word = (input.word || "").trim();
  if (!word) {
    return { ok: false as const, reason: "Nhập cụm từ trước.", state };
  }
  const meanings = (input.meanings || [])
    .map((m) => (typeof m === "string" ? m.trim() : ""))
    .filter(Boolean);
  if (!meanings.length) {
    return { ok: false as const, reason: "Nhập nghĩa hoặc ghi chú cho thẻ.", state };
  }
  const provenance = pickProvenanceFields({
    origin:
      input.origin ||
      (input.libraryId && input.libraryItemId
        ? "library"
        : input.cultureItemId != null
          ? "culture"
          : input.sourceFileId
            ? "desk"
            : "manual"),
    sourceFileId:
      input.origin === "culture" || input.origin === "library"
        ? undefined
        : input.sourceFileId,
    sourceAnchor: input.sourceAnchor,
    cultureItemId: input.cultureItemId,
    libraryId: input.libraryId,
    libraryItemId: input.libraryItemId,
  });
  if (provenance.origin === "culture" && provenance.cultureItemId == null) {
    return {
      ok: false as const,
      reason: "Thẻ văn hóa cần mã di sản (cultureItemId).",
      state,
    };
  }
  if (
    provenance.origin === "library" &&
    (!provenance.libraryId || !provenance.libraryItemId)
  ) {
    return {
      ok: false as const,
      reason: "Thẻ thư viện cần libraryId và libraryItemId.",
      state,
    };
  }
  if (input.rejectDuplicate !== false) {
    if (
      provenance.origin === "culture" &&
      provenance.cultureItemId != null &&
      isDuplicateCultureCard(t.cards, word, provenance.cultureItemId)
    ) {
      return {
        ok: false as const,
        reason: "Thẻ trùng (cùng từ + cùng di sản) đã có trên track này.",
        state,
      };
    }
    if (
      provenance.origin === "library" &&
      provenance.libraryId &&
      provenance.libraryItemId &&
      isDuplicateLibraryCard(
        t.cards,
        word,
        provenance.libraryId,
        provenance.libraryItemId,
      )
    ) {
      return {
        ok: false as const,
        reason: "Thẻ trùng (cùng từ + cùng bài thư viện) đã có trên track này.",
        state,
      };
    }
    if (
      provenance.origin !== "culture" &&
      provenance.origin !== "library" &&
      isDuplicateDeskCard(t.cards, word, provenance.sourceFileId)
    ) {
      return {
        ok: false as const,
        reason: "Thẻ trùng (cùng từ + cùng tài liệu) đã có trên track này.",
        state,
      };
    }
  }
  // Desk/manual/culture/library cards do not require an active curriculum path.
  // Do not create or activate a path as a side effect.
  const card: SerializedCard = {
    sourceId: `manual-${crypto.randomUUID()}`,
    track: input.track,
    word,
    reading: input.reading?.trim() || undefined,
    meanings,
    card: serializeCard(newCard(new Date())),
    ...provenance,
  };
  t.cards.unshift(card);
  saveLearn(state);
  return { ok: true as const, state, sourceId: card.sourceId };
}
