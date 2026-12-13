import type { ChatCompletionMessage } from "./openai-compatible";
import type { AiProviderId } from "../types";

export type ServerAiStatus = {
  available: boolean;
  providers: string[];
  dailyLimitPerIp: number;
  note: string;
};

let cachedStatus: { at: number; value: ServerAiStatus } | null = null;

export async function fetchServerAiStatus(): Promise<ServerAiStatus> {
  const now = Date.now();
  if (cachedStatus && now - cachedStatus.at < 60_000) return cachedStatus.value;
  try {
    const res = await fetch("/api/companion/status", { method: "GET" });
    if (!res.ok) throw new Error("status_fail");
    const data = (await res.json()) as ServerAiStatus;
    const value: ServerAiStatus = {
      available: Boolean(data.available),
      providers: Array.isArray(data.providers) ? data.providers : [],
      dailyLimitPerIp: Number(data.dailyLimitPerIp) || 80,
      note: data.note || "",
    };
    cachedStatus = { at: now, value };
    return value;
  } catch {
    const value: ServerAiStatus = {
      available: false,
      providers: [],
      dailyLimitPerIp: 80,
      note: "Không gọi được /api/companion/status.",
    };
    cachedStatus = { at: now, value };
    return value;
  }
}

export async function chatWithServerRoute(
  messages: ChatCompletionMessage[],
  opts?: { signal?: AbortSignal },
): Promise<{ content: string; provider: AiProviderId; model: string; warning?: string }> {
  const res = await fetch("/api/companion/chat", {
    method: "POST",
    signal: opts?.signal,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    content?: string;
    provider?: string;
    model?: string;
    error?: string;
    message?: string;
    remaining?: number;
  };
  if (!res.ok) {
    const err = new Error(data.error || data.message || `HTTP_${res.status}`) as Error & {
      status: number;
    };
    err.status = res.status;
    throw err;
  }
  if (!data.content?.trim()) throw new Error("EMPTY");
  const provider = (
    data.provider === "gemini" || data.provider === "groq" || data.provider === "openrouter"
      ? data.provider
      : "gemini"
  ) as AiProviderId;
  return {
    content: data.content.trim(),
    provider,
    model: data.model || "",
    warning:
      typeof data.remaining === "number" && data.remaining <= 5
        ? `Còn ~${data.remaining} lượt server AI hôm nay (theo IP).`
        : undefined,
  };
}
