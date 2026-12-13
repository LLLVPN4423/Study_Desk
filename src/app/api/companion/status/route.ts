import { connection } from "next/server";
import { listConfiguredServerProviders } from "@/lib/ai/server-providers";
import { companionDailyLimit } from "@/lib/ai/server-rate-limit";

/** Public: which free server providers are wired via env (no secrets). */
export async function GET() {
  await connection(); // request-time — do not prerender empty env at build
  const providers = listConfiguredServerProviders();
  return Response.json({
    available: providers.length > 0,
    providers,
    dailyLimitPerIp: companionDailyLimit(),
    note:
      providers.length > 0
        ? "Server free AI sẵn sàng (key trong env, không lộ ra trình duyệt)."
        : "Chưa cấu hình GEMINI_API_KEY / GROQ_API_KEY / OPENROUTER_API_KEY — dùng offline hoặc BYOK.",
  });
}
