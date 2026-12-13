import {
  chatWithServerEnv,
  listConfiguredServerProviders,
  type ServerChatMessage,
} from "@/lib/ai/server-providers";
import {
  bumpCompanionRateLimit,
  checkCompanionRateLimit,
} from "@/lib/ai/server-rate-limit";

function clientIp(req: Request): string {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  const providers = listConfiguredServerProviders();
  if (!providers.length) {
    return Response.json(
      { error: "NO_SERVER_KEYS", message: "Server AI chưa cấu hình." },
      { status: 503 },
    );
  }

  const ip = clientIp(req);
  const rl = checkCompanionRateLimit(ip);
  if (!rl.ok) {
    return Response.json(
      {
        error: "RATE_LIMIT",
        message: `Hết hạn mức miễn phí hôm nay (${rl.limit}/IP). Thử Private/BYOK hoặc ngày mai.`,
        remaining: 0,
        limit: rl.limit,
      },
      { status: 429 },
    );
  }

  let body: { messages?: ServerChatMessage[] };
  try {
    body = (await req.json()) as { messages?: ServerChatMessage[] };
  } catch {
    return Response.json({ error: "BAD_JSON" }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (!messages.length || messages.length > 24) {
    return Response.json({ error: "BAD_MESSAGES" }, { status: 400 });
  }
  const safe = messages.slice(-12).map((m) => ({
    role: m.role === "assistant" || m.role === "system" ? m.role : ("user" as const),
    content: String(m.content || "").slice(0, 4000),
  }));

  try {
    const result = await chatWithServerEnv(safe);
    bumpCompanionRateLimit(ip);
    return Response.json({
      content: result.content,
      provider: result.provider,
      model: result.model,
      remaining: rl.remaining - 1,
      limit: rl.limit,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "FAILED";
    const status = msg === "ALL_RATE_LIMITED" ? 429 : 502;
    return Response.json(
      { error: msg, message: "Server AI lỗi hoặc hết quota provider." },
      { status },
    );
  }
}
