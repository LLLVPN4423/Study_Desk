"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  applyCompanionDeviceHooks,
  describeAiRuntime,
  rememberCompanionFocus,
  runStudyAssist,
  type AssistResult,
  type AssistSuggestion,
  type CompanionSurface,
} from "@/lib/ai";
import { scheduleAssistWork, type DeviceProfile } from "@/lib/device-tier";
import type { TrackId } from "@/lib/learn-store-core";

type Props = {
  track: TrackId;
  selection?: string;
  openFileId?: string | null;
  openFileName?: string | null;
  surface?: CompanionSurface;
  /** When user taps a card suggestion */
  onUseCard?: (word: string, meaningHint?: string) => void;
  compact?: boolean;
  className?: string;
  /** plain = drawer body (no nested collapse chrome) */
  chrome?: "full" | "plain";
};

export function StudyAssistPanel({
  track,
  selection = "",
  openFileId = null,
  openFileName = null,
  surface = "generic",
  onUseCard,
  compact = false,
  className = "",
  chrome = "full",
}: Props) {
  const [result, setResult] = useState<AssistResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [profile, setProfile] = useState<DeviceProfile | null>(null);
  const [open, setOpen] = useState(true);
  const plain = chrome === "plain";

  const selectionKey = useMemo(() => selection.trim(), [selection]);

  useEffect(() => {
    const p = applyCompanionDeviceHooks();
    setProfile(p);
    if (!plain) setOpen(!p.collapseByDefault);
  }, [plain]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const refreshProfile = () => {
      const p = applyCompanionDeviceHooks();
      setProfile(p);
    };
    window.addEventListener("resize", refreshProfile);
    window.addEventListener("orientationchange", refreshProfile);
    return () => {
      window.removeEventListener("resize", refreshProfile);
      window.removeEventListener("orientationchange", refreshProfile);
    };
  }, []);

  const assistInput = useMemo(
    () => ({
      track,
      selection: selectionKey,
      openFileId,
      openFileName,
      surface,
    }),
    [track, selectionKey, openFileId, openFileName, surface],
  );

  const runAssist = useCallback(async () => {
    setBusy(true);
    try {
      const next = await runStudyAssist(assistInput);
      setResult(next);
    } finally {
      setBusy(false);
    }
  }, [assistInput]);

  useEffect(() => {
    let cancelled = false;
    let cancelIdle: (() => void) | undefined;
    const debounceMs = profile?.debounceMs ?? 280;

    const timer = window.setTimeout(() => {
      cancelIdle = scheduleAssistWork(() => {
        if (cancelled) return;
        setBusy(true);
        runStudyAssist(assistInput).then((next) => {
          if (!cancelled) {
            setResult(next);
            setBusy(false);
          }
        });
      }, Math.max(220, debounceMs));
    }, debounceMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cancelIdle?.();
    };
  }, [assistInput, profile?.debounceMs]);

  function actOnSuggestion(s: AssistSuggestion) {
    rememberCompanionFocus(s.id, track);
  }

  function renderSuggestion(s: AssistSuggestion, isFocus = false) {
    const cls = `study-assist-item${isFocus ? " is-focus" : ""} is-${s.kind}`;
    const body = (
      <>
        <strong>{s.title}</strong>
        {s.kind === "cloze" && s.clozePrompt ? (
          <span className="study-assist-cloze" lang="und">
            {s.clozePrompt}
          </span>
        ) : null}
        <span>{s.detail}</span>
        {s.reason && !isFocus ? (
          <span className="study-assist-why">{s.reason}</span>
        ) : null}
      </>
    );

    if ((s.kind === "card" || s.kind === "cloze") && s.word && onUseCard) {
      return (
        <button
          key={s.id}
          type="button"
          className={cls}
          onClick={() => {
            actOnSuggestion(s);
            onUseCard(s.word!, s.clozePrompt || s.meaningHint);
          }}
        >
          {body}
        </button>
      );
    }
    if (s.href) {
      return (
        <Link
          key={s.id}
          href={s.href}
          className={cls}
          onClick={() => actOnSuggestion(s)}
        >
          {body}
        </Link>
      );
    }
    return (
      <div key={s.id} className={`${cls} is-static`}>
        {body}
      </div>
    );
  }

  const items = result?.suggestions || [];
  const limit = compact
    ? Math.min(4, profile?.maxSuggestions ?? 4)
    : (profile?.maxSuggestions ?? 8);
  const visible = items.slice(0, limit);
  const focus =
    visible.find((s) => s.id === result?.focusId) || visible[0] || null;
  const rest = focus ? visible.filter((s) => s.id !== focus.id) : visible;
  const lite = profile?.liteUi ?? false;
  const hideRuntime = profile?.hideRuntimeBlurb ?? false;
  const showBody = plain || open;

  return (
    <section
      className={`study-assist-panel${compact ? " is-compact" : ""}${lite ? " is-lite" : ""}${plain ? " is-plain" : ""}${open ? " is-open" : " is-collapsed"} ${className}`.trim()}
      aria-label="Companion gợi ý"
      data-tier={profile?.tier || "mid"}
      data-surface={surface}
    >
      {!plain ? (
        <header className="study-assist-head">
          <button
            type="button"
            className="study-assist-toggle"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <div>
              <p className="eyebrow">
                Companion{lite ? " · lite" : ""}
                {surface !== "generic" ? ` · ${surface}` : ""}
              </p>
              <h3>{result?.greeting || "Bạn học cùng Companion"}</h3>
            </div>
            <span className="study-assist-chevron" aria-hidden>
              {open ? "–" : "+"}
            </span>
          </button>
          {open ? (
            <button
              type="button"
              className="text-button study-assist-refresh"
              disabled={busy}
              onClick={() => void runAssist()}
            >
              {busy ? "…" : "Làm mới"}
            </button>
          ) : null}
        </header>
      ) : (
        <header className="study-assist-plain-head">
          <div>
            <p className="eyebrow">{result?.greeting || "Gợi ý thông minh"}</p>
            <p className="study-assist-summary">
              {result?.summary || (busy ? "Đang lắng nghe ngữ cảnh học…" : "Chưa có gợi ý.")}
            </p>
          </div>
          <button
            type="button"
            className="text-button study-assist-refresh"
            disabled={busy}
            onClick={() => void runAssist()}
          >
            {busy ? "…" : "Làm mới"}
          </button>
        </header>
      )}

      {showBody ? (
        <div className="study-assist-body">
          {!plain ? (
            <p className="study-assist-summary">
              {result?.summary || (busy ? "Đang lắng nghe ngữ cảnh học…" : "Chưa có gợi ý.")}
            </p>
          ) : null}
          {result?.sessionPlan ? (
            <p className="study-assist-plan">
              <span className="study-assist-plan-label">Kế hoạch</span>
              {result.sessionPlan}
            </p>
          ) : null}
          {focus ? (
            <div className="study-assist-focus-wrap">
              <p className="study-assist-focus-label">Việc nên làm ngay</p>
              {renderSuggestion(focus, true)}
              {focus.reason ? (
                <p className="study-assist-focus-reason">{focus.reason}</p>
              ) : null}
            </div>
          ) : null}
          {rest.length > 0 ? (
            <>
              <p className="study-assist-more-label">Thêm lựa chọn</p>
              <div className="study-assist-list">{rest.map((s) => renderSuggestion(s))}</div>
            </>
          ) : null}
          {!hideRuntime ? (
            <p className="study-assist-runtime">{describeAiRuntime()}</p>
          ) : null}
        </div>
      ) : (
        <p className="study-assist-collapsed-hint">
          {focus
            ? `${focus.title} — mở Companion`
            : busy
              ? "Đang chuẩn bị…"
              : "Chạm để mở Companion"}
        </p>
      )}
    </section>
  );
}
