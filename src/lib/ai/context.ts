import { listWeakCards } from "@/lib/error-notebook";
import {
  getDailyStudyProgress,
  getLevelMastery,
  getPathAdvice,
  loadLearn,
  minutesToday,
  studyQueue,
  studyStreak,
  type TrackId,
} from "@/lib/learn-store";
import { getTrack } from "@/lib/learn-store-core";
import type { CompanionSurface, StudyContextPack } from "./types";

export type BuildContextInput = {
  track?: TrackId;
  selection?: string;
  openFileId?: string | null;
  openFileName?: string | null;
  surface?: CompanionSurface;
};

/** Snapshot of Learn + optional Desk selection for Assist / future adapters. */
export function buildStudyContext(input: BuildContextInput = {}): StudyContextPack {
  const state = loadLearn();
  const track: TrackId =
    input.track ||
    (state.preferredTrack === "en" || state.preferredTrack === "zh"
      ? state.preferredTrack
      : "jp");
  const t = getTrack(state, track);
  const dueCount = studyQueue(track, state).length;
  const weakRows = listWeakCards(t.cards || [], track);
  const mastery = getLevelMastery(track, state);
  const advice = getPathAdvice(track, state);
  const daily = getDailyStudyProgress(track, state);
  const selection = (input.selection || "").trim();
  const surface = input.surface || "generic";
  const hour = typeof Date !== "undefined" ? new Date().getHours() : 12;

  return {
    track,
    band: t.band || null,
    pathActive: Boolean(t.pathActive && t.roadmap),
    placementDone: Boolean(t.placementDone),
    dueCount,
    weakCount: weakRows.length,
    masteryPct: mastery?.masteryPct ?? null,
    stablePct: mastery?.stablePct ?? null,
    adviceLine: advice ? `${advice.title} — ${advice.detail}` : null,
    openFileId: input.openFileId ?? null,
    openFileName: input.openFileName ?? null,
    selection,
    surface,
    modeLabel: "Companion · miễn phí · offline",
    streak: studyStreak(state),
    minutesToday: minutesToday(state),
    reviewsToday: state.reviewsToday || 0,
    newLeftToday: daily.newLeftToday,
    nextNewWord: daily.nextNewWord || null,
    weakSamples: weakRows.slice(0, 3).map((w) => w.word).filter(Boolean),
    hour,
    intensity: t.pathGoals?.intensity || null,
  };
}
