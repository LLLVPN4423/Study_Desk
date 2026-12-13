export { buildStudyContext, type BuildContextInput } from "./context";
export { buildDeterministicAssist, extractStudyTerms, makeClozeFromSentence } from "./deterministic";
export {
  applyCompanionDeviceHooks,
  describeAiRuntime,
  getAiProviderPref,
  getCompanionChatMode,
  getCompanionDensity,
  runCompanionChat,
  runStudyAssist,
  setAiProviderPref,
  setCompanionChatMode,
  setCompanionDensity,
  type CompanionChatInput,
} from "./gateway";
export {
  hasAnyByokKey,
  loadCompanionAiKeys,
  saveCompanionAiKeys,
  type ByokProvider,
  type CompanionAiKeys,
} from "./keys";
export { loadCompanionMemory, rememberCompanionFocus } from "./memory";
export { retrieveDeskChunks } from "./retrieve";
export { detectWebGpu, ensureWebLlm, getWebLlmStatus } from "./adapters/webllm";
export { testByokKey } from "./adapters/openai-compatible";
export { fetchServerAiStatus, type ServerAiStatus } from "./adapters/server";
export type {
  AiProviderId,
  AssistResult,
  AssistSuggestion,
  ChatFollowAction,
  CompanionChatMessage,
  CompanionChatMode,
  CompanionChatResult,
  CompanionSurface,
  DeskCitation,
  StudyContextPack,
} from "./types";
