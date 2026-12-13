import {
  describeDeviceProfile,
  getDeviceProfile,
  type CompanionDensity,
} from "@/lib/device-tier";
import { STORAGE_KEYS } from "@/lib/storage-keys";
import { chatWithByokKeys } from "./adapters/openai-compatible";
import { chatWithServerRoute, fetchServerAiStatus } from "./adapters/server";
import { chatWithWebLlm, detectWebGpu, getWebLlmStatus } from "./adapters/webllm";
import {
  buildChatSystemPrompt,
  buildDeterministicChat,
} from "./chat-deterministic";
import { buildStudyContext, type BuildContextInput } from "./context";
import { buildDeterministicAssist } from "./deterministic";
import {
  getCompanionChatMode,
  hasAnyByokKey,
  loadCompanionAiKeys,
} from "./keys";
import { touchCompanionCoach } from "./memory";
import { retrieveDeskChunks } from "./retrieve";
import type {
  AiProviderId,
  AssistResult,
  CompanionChatMessage,
  CompanionChatMode,
  CompanionChatResult,
  CompanionSurface,
} from "./types";
import type { TrackId } from "@/lib/learn-store-core";

export function getAiProviderPref(): AiProviderId {
  if (typeof window === "undefined") return "auto";
  const v = localStorage.getItem(STORAGE_KEYS.aiProvider);
  if (
    v === "none" ||
    v === "webllm" ||
    v === "ollama" ||
    v === "auto" ||
    v === "gemini" ||
    v === "groq" ||
    v === "openrouter"
  ) {
    return v;
  }
  return "auto";
}

export function setAiProviderPref(id: AiProviderId) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.aiProvider, id);
}

export function getCompanionDensity(): CompanionDensity {
  if (typeof window === "undefined") return "auto";
  const v = localStorage.getItem(STORAGE_KEYS.companionDensity);
  if (v === "full" || v === "lite" || v === "auto") return v;
  return "auto";
}

export function setCompanionDensity(id: CompanionDensity) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.companionDensity, id);
  try {
    const p = getDeviceProfile(id);
    document.documentElement.dataset.companionLite = p.liteUi ? "1" : "0";
    document.documentElement.dataset.deviceTier = p.tier;
  } catch {
    /* ignore */
  }
}

/** Apply html data hooks once (layout / CSS paint savings). */
export function applyCompanionDeviceHooks() {
  if (typeof document === "undefined") return getDeviceProfile("auto");
  const density = getCompanionDensity();
  const p = getDeviceProfile(density);
  document.documentElement.dataset.companionLite = p.liteUi ? "1" : "0";
  document.documentElement.dataset.deviceTier = p.tier;
  return p;
}

/**
 * Unified Assist entry — deterministic offline coach.
 * Caps selection + suggestion count on weak / narrow devices.
 */
export async function runStudyAssist(input: BuildContextInput = {}): Promise<AssistResult> {
  const density = getCompanionDensity();
  const profile = getDeviceProfile(density);
  const rawSel = (input.selection || "").trim();
  const selection =
    rawSel.length > profile.maxSelectionChars
      ? rawSel.slice(0, profile.maxSelectionChars)
      : rawSel;
  const ctx = buildStudyContext({ ...input, selection });
  const result = buildDeterministicAssist(ctx);
  touchCompanionCoach();
  const capped = result.suggestions.slice(0, profile.maxSuggestions);
  const focusStillVisible = capped.some((s) => s.id === result.focusId);
  return {
    ...result,
    focusId: focusStillVisible ? result.focusId : capped[0]?.id || null,
    suggestions: capped,
  };
}

export type CompanionChatInput = {
  messages: CompanionChatMessage[];
  track?: TrackId;
  selection?: string;
  openFileId?: string | null;
  openFileName?: string | null;
  surface?: CompanionSurface;
  /** Override stored mode for this turn */
  mode?: CompanionChatMode;
  signal?: AbortSignal;
  onWebLlmProgress?: (p: { progress: number; text: string }) => void;
};

function lastUserText(messages: CompanionChatMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "user" && messages[i].content.trim()) {
      return messages[i].content.trim();
    }
  }
  return "";
}

function toApiMessages(
  system: string,
  messages: CompanionChatMessage[],
): { role: "system" | "user" | "assistant"; content: string }[] {
  const hist = messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .slice(-8)
    .map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content.slice(0, 2000),
    }));
  return [{ role: "system", content: system }, ...hist];
}

/**
 * Hybrid chat: server free env → BYOK → WebLLM (auto) · Private = WebLLM only ·
 * Cloud = server + BYOK. Always ends with deterministic grounded fallback.
 */
export async function runCompanionChat(input: CompanionChatInput): Promise<CompanionChatResult> {
  const density = getCompanionDensity();
  const profile = getDeviceProfile(density);
  const rawSel = (input.selection || "").trim();
  const selection =
    rawSel.length > profile.maxSelectionChars
      ? rawSel.slice(0, profile.maxSelectionChars)
      : rawSel;

  const ctx = buildStudyContext({
    track: input.track,
    selection,
    openFileId: input.openFileId,
    openFileName: input.openFileName,
    surface: input.surface,
  });

  const userMessage = lastUserText(input.messages) || "Ôn gì hôm nay?";
  const citations = retrieveDeskChunks({
    query: userMessage,
    openFileId: input.openFileId,
    openFileName: input.openFileName,
    selection,
    limit: profile.liteUi ? 2 : 4,
  });

  const fallback = (): CompanionChatResult =>
    buildDeterministicChat({ userMessage, ctx, citations });

  const mode = input.mode || getCompanionChatMode();
  const keys = loadCompanionAiKeys();
  const system = buildChatSystemPrompt(ctx, citations);
  const apiMessages = toApiMessages(system, input.messages.length ? input.messages : [
    {
      id: "u0",
      role: "user",
      content: userMessage,
      at: Date.now(),
    },
  ]);

  const tryServer = mode === "cloud" || mode === "auto";
  const tryByok = mode === "cloud" || mode === "auto";
  const tryPrivate = mode === "private" || mode === "auto";

  if (tryServer) {
    try {
      const status = await fetchServerAiStatus();
      if (status.available) {
        const result = await chatWithServerRoute(apiMessages, { signal: input.signal });
        const base = fallback();
        return {
          ...base,
          answer: result.content,
          provider: result.provider,
          usedModel: true,
          engineNote: `Server free · ${result.provider}`,
          warning:
            result.warning ||
            (result.provider === "gemini"
              ? "Server Gemini free — cân nhắc Private cho tài liệu rất riêng."
              : undefined),
        };
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (mode === "cloud" && !hasAnyByokKey(keys)) {
        const base = fallback();
        return {
          ...base,
          warning:
            msg === "RATE_LIMIT" || msg === "ALL_RATE_LIMITED"
              ? "Hết hạn mức server AI hôm nay — thêm BYOK ở Cài đặt hoặc thử ngày mai."
              : `Server AI lỗi — offline. (${msg.slice(0, 80)})`,
        };
      }
      /* auto / cloud with BYOK: fall through */
    }
  }

  if (tryByok && hasAnyByokKey(keys)) {
    try {
      const result = await chatWithByokKeys(keys, apiMessages, { signal: input.signal });
      const base = fallback();
      return {
        ...base,
        answer: result.content,
        provider: result.provider,
        usedModel: true,
        engineNote: `Cloud BYOK · ${result.provider}`,
        warning:
          result.warning ||
          (result.provider === "gemini"
            ? "Gemini free có thể dùng nội dung để cải thiện dịch vụ — cân nhắc Private cho tài liệu riêng."
            : undefined),
      };
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (mode === "cloud") {
        const base = fallback();
        return {
          ...base,
          warning:
            msg === "ALL_RATE_LIMITED"
              ? "Hết quota cloud (429) trên mọi key — trả lời offline."
              : msg === "NO_KEYS"
                ? "Chưa có API key — trả lời offline. Thêm key ở Cài đặt."
                : `Cloud lỗi — offline. (${msg.slice(0, 80)})`,
        };
      }
      /* auto: fall through to WebLLM / deterministic */
    }
  }

  if (mode === "cloud" && !hasAnyByokKey(keys)) {
    const base = fallback();
    return {
      ...base,
      warning:
        "Chế độ Cloud cần server env (GEMINI/GROQ/OPENROUTER) hoặc API key BYOK ở Cài đặt.",
    };
  }

  if (tryPrivate) {
    const gpu = detectWebGpu();
    if (gpu.ok) {
      try {
        const { content } = await chatWithWebLlm(apiMessages, {
          onProgress: input.onWebLlmProgress,
        });
        const base = fallback();
        return {
          ...base,
          answer: content,
          provider: "webllm",
          usedModel: true,
          engineNote: "Private · WebLLM (trên máy)",
          warning: undefined,
        };
      } catch {
        if (mode === "private") {
          const base = fallback();
          const st = getWebLlmStatus();
          return {
            ...base,
            engineNote: base.engineNote,
            warning:
              st.state === "unsupported"
                ? `WebGPU không khả dụng — dùng offline. ${st.reason}`
                : "WebLLM chưa sẵn sàng — trả lời offline.",
          };
        }
      }
    } else if (mode === "private") {
      const base = fallback();
      return {
        ...base,
        warning: `Chế độ Private cần WebGPU. ${gpu.reason || ""} Đang dùng offline.`,
      };
    }
  }

  return fallback();
}

export function describeAiRuntime(): string {
  const chatMode = getCompanionChatMode();
  const density = getCompanionDensity();
  const profile = getDeviceProfile(density);
  const device = describeDeviceProfile(profile);
  const gpu = detectWebGpu();
  const keys = hasAnyByokKey();
  const parts = [
    chatMode === "cloud"
      ? "Chat: Cloud (server/BYOK)"
      : chatMode === "private"
        ? "Chat: Private"
        : "Chat: Auto (server→BYOK→WebLLM)",
    gpu.ok ? "WebGPU ok" : "no WebGPU",
    keys ? "có BYOK" : "không BYOK",
    device,
  ];
  return parts.join(" · ");
}

export { getCompanionChatMode, setCompanionChatMode } from "./keys";
