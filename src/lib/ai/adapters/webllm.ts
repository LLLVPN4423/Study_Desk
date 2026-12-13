import type { ChatCompletionMessage } from "./openai-compatible";

export type WebLlmStatus =
  | { state: "unknown" }
  | { state: "unsupported"; reason: string }
  | { state: "idle" }
  | { state: "loading"; progress: number; text: string }
  | { state: "ready"; modelId: string }
  | { state: "error"; message: string };

const SMALL_MODEL = "Qwen2.5-0.5B-Instruct-q4f16_1-MLC";

type Engine = {
  chat: {
    completions: {
      create: (req: {
        messages: ChatCompletionMessage[];
        temperature?: number;
        max_tokens?: number;
        stream?: boolean;
      }) => Promise<{ choices?: { message?: { content?: string } }[] }>;
    };
  };
  unload?: () => Promise<void>;
};

let engine: Engine | null = null;
let status: WebLlmStatus = { state: "unknown" };
let initPromise: Promise<Engine | null> | null = null;

export function getWebLlmStatus(): WebLlmStatus {
  return status;
}

export function detectWebGpu(): { ok: boolean; reason?: string } {
  if (typeof navigator === "undefined") return { ok: false, reason: "SSR" };
  if (!("gpu" in navigator)) {
    return { ok: false, reason: "Trình duyệt không có WebGPU." };
  }
  return { ok: true };
}

export async function ensureWebLlm(
  onProgress?: (p: { progress: number; text: string }) => void,
): Promise<Engine | null> {
  const gpu = detectWebGpu();
  if (!gpu.ok) {
    status = { state: "unsupported", reason: gpu.reason || "No WebGPU" };
    return null;
  }
  if (engine) {
    status = { state: "ready", modelId: SMALL_MODEL };
    return engine;
  }
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      status = { state: "loading", progress: 0, text: "Đang tải WebLLM…" };
      const webllm = await import("@mlc-ai/web-llm");
      const created = await webllm.CreateMLCEngine(SMALL_MODEL, {
        initProgressCallback: (report: { progress: number; text: string }) => {
          status = {
            state: "loading",
            progress: report.progress,
            text: report.text || "Loading…",
          };
          onProgress?.(report);
        },
      });
      engine = created as unknown as Engine;
      status = { state: "ready", modelId: SMALL_MODEL };
      return engine;
    } catch (e) {
      const message = e instanceof Error ? e.message : "WebLLM init failed";
      status = { state: "error", message };
      engine = null;
      return null;
    } finally {
      initPromise = null;
    }
  })();

  return initPromise;
}

export async function chatWithWebLlm(
  messages: ChatCompletionMessage[],
  opts?: { onProgress?: (p: { progress: number; text: string }) => void },
): Promise<{ content: string; modelId: string }> {
  const eng = await ensureWebLlm(opts?.onProgress);
  if (!eng) {
    throw new Error(status.state === "unsupported" ? "WEBGPU_UNSUPPORTED" : "WEBLLM_UNAVAILABLE");
  }
  const capped = messages.map((m) => ({
    ...m,
    content: m.content.slice(0, m.role === "system" ? 2800 : 2000),
  }));
  const result = await eng.chat.completions.create({
    messages: capped,
    temperature: 0.4,
    max_tokens: 500,
    stream: false,
  });
  const content = result.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error("EMPTY_WEBLLM");
  return { content, modelId: SMALL_MODEL };
}
