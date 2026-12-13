import type { TrackId } from "@/lib/learn-store-core";

/** Assist / engine preference. Default `auto` = deterministic + optional local later. */
export type AiProviderId = "auto" | "none" | "webllm" | "ollama" | "gemini" | "groq" | "openrouter";

/** Chat routing: Auto = server→BYOK→offline · Offline = grounded only · Cloud = server/BYOK. */
export type CompanionChatMode = "auto" | "offline" | "cloud";

/** Where Companion is mounted — shapes coaching priority. */
export type CompanionSurface = "learn" | "desk" | "culture" | "generic";

export type StudyContextPack = {
  track: TrackId;
  band: string | null;
  pathActive: boolean;
  placementDone: boolean;
  dueCount: number;
  weakCount: number;
  masteryPct: number | null;
  stablePct: number | null;
  adviceLine: string | null;
  openFileId: string | null;
  openFileName: string | null;
  selection: string;
  surface: CompanionSurface;
  /** Short status for UI eyebrow */
  modeLabel: string;
  streak: number;
  minutesToday: number;
  reviewsToday: number;
  newLeftToday: number;
  nextNewWord: string | null;
  weakSamples: string[];
  hour: number;
  intensity: string | null;
};

export type AssistSuggestion = {
  id: string;
  kind: "card" | "cloze" | "action" | "insight";
  title: string;
  detail: string;
  /** Why Companion picks this now */
  reason?: string;
  /** Higher = more urgent (sorted desc) */
  priority?: number;
  href?: string;
  /** Prefill SRS word */
  word?: string;
  meaningHint?: string;
  clozePrompt?: string;
  clozeAnswer?: string;
};

export type AssistResult = {
  provider: AiProviderId;
  /** True when a real LLM adapter produced text. */
  usedModel: boolean;
  /** Time/streak-aware greeting */
  greeting: string;
  /** Short coach voice — the “companion talking” line */
  summary: string;
  /** Concrete mini session plan */
  sessionPlan: string;
  /** Id of the top focus suggestion */
  focusId: string | null;
  suggestions: AssistSuggestion[];
};

export type CompanionChatRole = "user" | "assistant" | "system";

export type CompanionChatMessage = {
  id: string;
  role: CompanionChatRole;
  content: string;
  at: number;
};

export type DeskCitation = {
  fileId: string | null;
  fileName: string;
  snippet: string;
  score: number;
};

export type ChatFollowAction = {
  id: string;
  label: string;
  kind: "card" | "cloze" | "link";
  href?: string;
  word?: string;
  meaningHint?: string;
  clozePrompt?: string;
};

export type CompanionChatResult = {
  answer: string;
  citations: DeskCitation[];
  provider: AiProviderId;
  usedModel: boolean;
  /** Human-readable engine note */
  engineNote: string;
  followActions: ChatFollowAction[];
  /** Soft warning (quota, privacy, fallback) */
  warning?: string;
};
