/**
 * Server-side free LLM providers (env keys).
 * Never expose keys to the browser — call only from Route Handlers.
 */

export type ServerChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type ServerProviderId = "gemini" | "groq" | "openrouter";

export type ServerChatOk = {
  content: string;
  provider: ServerProviderId;
  model: string;
};

type Endpoint = {
  id: ServerProviderId;
  baseUrl: string;
  model: string;
  key: string;
  extraHeaders?: Record<string, string>;
};

export function listConfiguredServerProviders(): ServerProviderId[] {
  const out: ServerProviderId[] = [];
  if (process.env.GEMINI_API_KEY?.trim()) out.push("gemini");
  if (process.env.GROQ_API_KEY?.trim()) out.push("groq");
  if (process.env.OPENROUTER_API_KEY?.trim()) out.push("openrouter");
  return out;
}

function endpoints(): Endpoint[] {
  const list: Endpoint[] = [];
  const gemini = process.env.GEMINI_API_KEY?.trim();
  const groq = process.env.GROQ_API_KEY?.trim();
  const openrouter = process.env.OPENROUTER_API_KEY?.trim();

  if (gemini) {
    list.push({
      id: "gemini",
      baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
      // Flash-Lite: typically highest free RPD on AI Studio free tier
      model: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash-lite",
      key: gemini,
    });
  }
  if (groq) {
    list.push({
      id: "groq",
      baseUrl: "https://api.groq.com/openai/v1/chat/completions",
      model: process.env.GROQ_MODEL?.trim() || "openai/gpt-oss-20b",
      key: groq,
    });
  }
  if (openrouter) {
    list.push({
      id: "openrouter",
      baseUrl: "https://openrouter.ai/api/v1/chat/completions",
      model: process.env.OPENROUTER_MODEL?.trim() || "openrouter/free",
      key: openrouter,
      extraHeaders: {
        "HTTP-Referer": process.env.BETTER_AUTH_URL || "https://study-desk-livid.vercel.app",
        "X-Title": "Study Desk Companion",
      },
    });
  }
  return list;
}

async function callOne(ep: Endpoint, messages: ServerChatMessage[]): Promise<string> {
  const res = await fetch(ep.baseUrl, {
    method: "POST",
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
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const err = new Error(`HTTP_${res.status}`) as Error & {
      status: number;
      provider: ServerProviderId;
      detail: string;
    };
    err.status = res.status;
    err.provider = ep.id;
    err.detail = text.slice(0, 200);
    throw err;
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error("EMPTY");
  return content;
}

/** Try Gemini → Groq → OpenRouter from server env. */
export async function chatWithServerEnv(
  messages: ServerChatMessage[],
): Promise<ServerChatOk> {
  const eps = endpoints();
  if (!eps.length) {
    const err = new Error("NO_SERVER_KEYS");
    throw err;
  }
  let last: unknown;
  let hit429 = false;
  for (const ep of eps) {
    try {
      const content = await callOne(ep, messages);
      return { content, provider: ep.id, model: ep.model };
    } catch (e) {
      last = e;
      if ((e as { status?: number }).status === 429) hit429 = true;
    }
  }
  const err = new Error(hit429 ? "ALL_RATE_LIMITED" : "SERVER_CHAT_FAILED") as Error & {
    cause?: unknown;
  };
  err.cause = last;
  throw err;
}
