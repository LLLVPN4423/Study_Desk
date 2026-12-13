"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  detectWebGpu,
  fetchServerAiStatus,
  getCompanionChatMode,
  hasAnyByokKey,
  runCompanionChat,
  setCompanionChatMode,
  type ChatFollowAction,
  type CompanionChatMessage,
  type CompanionChatMode,
  type CompanionChatResult,
  type CompanionSurface,
  type DeskCitation,
} from "@/lib/ai";
import { getDeviceProfile, type DeviceProfile } from "@/lib/device-tier";
import type { TrackId } from "@/lib/learn-store-core";

type Props = {
  track: TrackId;
  surface?: CompanionSurface;
  selection?: string;
  openFileId?: string | null;
  openFileName?: string | null;
  onUseCard?: (word: string, meaningHint?: string) => void;
  compact?: boolean;
  defaultOpen?: boolean;
  /** Inside Companion drawer — always show body, no nested toggle */
  embedded?: boolean;
};

function uid() {
  return `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function quickPrompts(surface: CompanionSurface): string[] {
  if (surface === "desk") {
    return ["Giải thích đoạn chọn", "Tóm tắt đoạn này", "Tách từ khó thành thẻ"];
  }
  if (surface === "culture") {
    return ["Góc học từ chuyện này", "Gợi ý thẻ SRS", "Ôn gì sau Culture?"];
  }
  return ["Ôn gì hôm nay?", "Mục yếu nào cần chữa?", "Kế hoạch 10 phút"];
}

export function CompanionChatPanel({
  track,
  surface = "generic",
  selection = "",
  openFileId = null,
  openFileName = null,
  onUseCard,
  compact = false,
  defaultOpen,
  embedded = false,
}: Props) {
  const listId = useId();
  const [open, setOpen] = useState(Boolean(defaultOpen) || embedded);
  const [mode, setMode] = useState<CompanionChatMode>("auto");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [messages, setMessages] = useState<CompanionChatMessage[]>([]);
  const [last, setLast] = useState<CompanionChatResult | null>(null);
  const [profile, setProfile] = useState<DeviceProfile | null>(null);
  const [serverOn, setServerOn] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const prompts = useMemo(() => quickPrompts(surface), [surface]);
  const maxTurns = profile?.liteUi ? 6 : 8;

  useEffect(() => {
    setMode(getCompanionChatMode());
    const p = getDeviceProfile();
    setProfile(p);
    void fetchServerAiStatus().then((s) => setServerOn(s.available));
    if (embedded) {
      setOpen(true);
      return;
    }
    if (defaultOpen === undefined) {
      setOpen(!(p.collapseByDefault || p.liteUi || p.narrow));
    }
  }, [defaultOpen, embedded]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [messages, last, busy]);

  function changeMode(next: CompanionChatMode) {
    setCompanionChatMode(next);
    setMode(next);
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    setDraft("");
    const userMsg: CompanionChatMessage = {
      id: uid(),
      role: "user",
      content,
      at: Date.now(),
    };
    const nextMsgs = [...messages, userMsg].slice(-(maxTurns * 2));
    setMessages(nextMsgs);
    setBusy(true);
    setProgress(null);
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    try {
      const result = await runCompanionChat({
        messages: nextMsgs,
        track,
        selection,
        openFileId,
        openFileName,
        surface,
        mode,
        signal: ac.signal,
        onWebLlmProgress: (p) =>
          setProgress(`${Math.round((p.progress || 0) * 100)}% ${p.text || ""}`.trim()),
      });
      setLast(result);
      setMessages((prev) =>
        [
          ...prev,
          {
            id: uid(),
            role: "assistant" as const,
            content: result.answer,
            at: Date.now(),
          },
        ].slice(-(maxTurns * 2)),
      );
    } catch {
      setLast({
        answer: "Không gửi được — thử lại hoặc chuyển Auto/Offline.",
        citations: [],
        provider: "none",
        usedModel: false,
        engineNote: "error",
        followActions: [],
        warning: "Request interrupted or failed.",
      });
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  function onFollow(a: ChatFollowAction) {
    if ((a.kind === "card" || a.kind === "cloze") && a.word && onUseCard) {
      onUseCard(a.word, a.clozePrompt || a.meaningHint);
    }
  }

  const gpu = typeof window !== "undefined" ? detectWebGpu() : { ok: false };
  const hasKeys = typeof window !== "undefined" ? hasAnyByokKey() : false;

  const showBody = embedded || open;

  return (
    <div
      className={`companion-chat${compact ? " is-compact" : ""}${embedded ? " is-embedded" : ""}${open ? " is-open" : " is-collapsed"}${profile?.liteUi ? " is-lite" : ""}`}
      data-surface={surface}
    >
      {!embedded ? (
        <button
          type="button"
          className="companion-chat-toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span>
            <span className="eyebrow">Hỏi Companion</span>
            <strong>Ngôn ngữ & tài liệu</strong>
          </span>
          <span aria-hidden>{open ? "–" : "+"}</span>
        </button>
      ) : null}

      {showBody ? (
        <div className="companion-chat-body">
          <div className="companion-chat-modes segmented" role="group" aria-label="Chat mode">
            {(
              [
                ["auto", "Auto"],
                ["private", "Private"],
                ["cloud", "Cloud"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={mode === id ? "active" : ""}
                onClick={() => changeMode(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="companion-chat-mode-hint">
            {mode === "private"
              ? gpu.ok
                ? "Private: WebLLM trên máy (tải model lần đầu)."
                : "Private: máy này không WebGPU — sẽ trả lời offline."
              : mode === "cloud"
                ? serverOn
                  ? hasKeys
                    ? "Cloud: AI free site → BYOK (Gemini/Groq/OpenRouter)."
                    : "Cloud: AI free của site (server). BYOK tùy chọn ở Cài đặt."
                  : hasKeys
                    ? "Cloud: BYOK Gemini → Groq → OpenRouter (key local)."
                    : "Cloud: cần server env hoặc API key ở Cài đặt."
                : serverOn
                  ? "Auto: server free → BYOK → WebLLM → offline."
                  : "Auto: BYOK → WebLLM → offline (chưa gắn AI server)."}
          </p>

          <div className="companion-chat-prompts">
            {prompts.map((p) => (
              <button key={p} type="button" className="companion-chat-prompt" onClick={() => void send(p)} disabled={busy}>
                {p}
              </button>
            ))}
          </div>

          <div className="companion-chat-thread" id={listId} aria-live="polite">
            {messages.length === 0 && !busy ? (
              <p className="companion-chat-empty">
                Hỏi về đoạn chọn, tài liệu Desk, hoặc kế hoạch ôn hôm nay.
                {selection ? " Đã có đoạn chọn — thử «Giải thích đoạn chọn»." : ""}
              </p>
            ) : null}
            {messages.map((m) => (
              <div
                key={m.id}
                className={`companion-chat-bubble is-${m.role}`}
              >
                {m.content}
              </div>
            ))}
            {busy ? (
              <p className="companion-chat-loading">{progress || "Đang nghĩ…"}</p>
            ) : null}
            <div ref={bottomRef} />
          </div>

          {last?.warning ? <p className="companion-chat-warn">{last.warning}</p> : null}

          {last?.citations?.length ? (
            <div className="companion-chat-cites">
              {last.citations.map((c: DeskCitation, i: number) => (
                <span key={`${c.fileId}-${i}`} className="companion-chat-cite" title={c.snippet}>
                  [{i + 1}] {c.fileName}
                </span>
              ))}
            </div>
          ) : null}

          {last?.followActions?.length ? (
            <div className="companion-chat-actions">
              {last.followActions.map((a) =>
                a.kind === "link" && a.href ? (
                  <Link key={a.id} href={a.href} className="companion-chat-action">
                    {a.label}
                  </Link>
                ) : (
                  <button
                    key={a.id}
                    type="button"
                    className="companion-chat-action"
                    onClick={() => onFollow(a)}
                  >
                    {a.label}
                  </button>
                ),
              )}
            </div>
          ) : null}

          {last ? (
            <p className="companion-chat-engine">{last.engineNote}</p>
          ) : null}

          <form
            className="companion-chat-composer"
            onSubmit={(e) => {
              e.preventDefault();
              void send(draft);
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Hỏi Companion…"
              aria-controls={listId}
              disabled={busy}
            />
            <button type="submit" className="button primary" disabled={busy || !draft.trim()}>
              Gửi
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
