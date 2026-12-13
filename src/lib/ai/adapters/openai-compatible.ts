import type { ByokProvider, CompanionAiKeys } from "../keys";
import type { AiProviderId } from "../types";

export type ChatCompletionMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type Endpoint = {
  id: ByokProvider;
  provider: AiProviderId;
  baseUrl: string;
  model: string;
  key: string;
  extraHeaders?: Record<string, string>;
};

function endpointsFromKeys(keys: CompanionAiKeys): Endpoint[] {
  const list: Endpoint[] = [];
  if (keys.gemini) {
    list.push({
      id: "gemini",
      provider: "gemini",
      baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      model: "gemini-2.5-flash-lite",
      key: keys.gemini,
    });
  }
  if (keys.groq) {
    list.push({
      id: "groq",
      provider: "groq",
      baseUrl: "https://api.groq.com/openai/v1/chat/completions",
      model: "openai/gpt-oss-20b",
      key: keys.groq,
    });
  }
  if (keys.openrouter) {
    list.push({
      id: "openrouter",
      provider: "openrouter",
      baseUrl: "https://openrouter.ai/api/v1/chat/completions",
      model: "openrouter/free",
      key: keys.openrouter,
      extraHeaders: {
        "HTTP-Referer": typeof window !== "undefined" ? window.location.origin : "https://study-desk.local",
        "X-Title": "Study Desk Companion",
      },
    });
  }
  return list;
}

async function callOne(
  ep: Endpoint,
  messages: ChatCompletionMessage[],
  signal?: AbortSignal,
): Promise<string> {
  const res = await fetch(ep.baseUrl, {
    method: "POST",
    signal,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ep.key}`,
      ...(ep.extraHeaders || {}),
    },
    body: JSON.stringify({
      model: ep.model,
      messages,
      temperature: 0.4,
      max_tokens: 700,
    }),
  });
  if (res.status === 429) {
    const err = new Error("RATE_LIMIT") as Error & { status: number; provider: string };
    err.status = 429;
    err.provider = ep.id;
    throw err;
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const err = new Error(`HTTP_${res.status}:${text.slice(0, 120)}`) as Error & {
      status: number;
      provider: string;
    };
    err.status = res.status;
    err.provider = ep.id;
    throw err;
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error("EMPTY_RESPONSE");
  return content;
}

export type ByokChatSuccess = {
  content: string;
  provider: AiProviderId;
  tried: ByokProvider[];
  warning?: string;
};

/** Try Gemini → Groq → OpenRouter; rotate on 429/fail. */
export async function chatWithByokKeys(
  keys: CompanionAiKeys,
  messages: ChatCompletionMessage[],
  opts?: { signal?: AbortSignal },
): Promise<ByokChatSuccess> {
  const endpoints = endpointsFromKeys(keys);
  if (!endpoints.length) {
    throw new Error("NO_KEYS");
  }
  const tried: ByokProvider[] = [];
  let lastErr: unknown;
  let hit429 = false;

  for (const ep of endpoints) {
    tried.push(ep.id);
    try {
      const content = await callOne(ep, messages, opts?.signal);
      return {
        content,
        provider: ep.provider,
        tried,
        warning: hit429 ? "Đã chuyển provider vì hết quota (429)." : undefined,
      };
    } catch (e) {
      lastErr = e;
      const status = (e as { status?: number })?.status;
      if (status === 429) hit429 = true;
      continue;
    }
  }

  const err = new Error(
    hit429 ? "ALL_RATE_LIMITED" : lastErr instanceof Error ? lastErr.message : "BYOK_FAILED",
  ) as Error & { tried: ByokProvider[] };
  err.tried = tried;
  throw err;
}

export async function testByokKey(
  provider: ByokProvider,
  key: string,
): Promise<{ ok: boolean; message: string }> {
  if (!key.trim()) return { ok: false, message: "Thiếu API key." };
  const keys: CompanionAiKeys = {
    gemini: provider === "gemini" ? key : "",
    groq: provider === "groq" ? key : "",
    openrouter: provider === "openrouter" ? key : "",
  };
  try {
    await chatWithByokKeys(keys, [
      { role: "user", content: "Reply with exactly: ok" },
    ]);
    return { ok: true, message: "Key hoạt động." };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Lỗi";
    return { ok: false, message: msg.slice(0, 160) };
  }
}
