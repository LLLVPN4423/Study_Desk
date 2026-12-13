"use client";

import {
  useCallback,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CompanionChatPanel } from "@/components/CompanionChatPanel";
import { StudyAssistPanel } from "@/components/StudyAssistPanel";
import type { CompanionSurface } from "@/lib/ai";
import type { TrackId } from "@/lib/learn-store-core";

type TabId = "coach" | "chat";

type Props = {
  track: TrackId;
  surface?: CompanionSurface;
  selection?: string;
  openFileId?: string | null;
  openFileName?: string | null;
  onUseCard?: (word: string, meaningHint?: string) => void;
  /** Slim invite for Desk sidebar */
  compact?: boolean;
  /** Show invite card (default true) */
  showInvite?: boolean;
  /** Show floating Companion button (default true) */
  showFab?: boolean;
  className?: string;
};

function surfaceLabel(surface: CompanionSurface): string {
  if (surface === "desk") return "Desk";
  if (surface === "culture") return "Culture";
  if (surface === "learn") return "Learn";
  return "Study";
}

export function CompanionHost({
  track,
  surface = "generic",
  selection = "",
  openFileId = null,
  openFileName = null,
  onUseCard,
  compact = false,
  showInvite = true,
  showFab = true,
  className = "",
}: Props) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<TabId>("coach");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const openDrawer = useCallback((nextTab?: TabId) => {
    if (nextTab) setTab(nextTab);
    setOpen(true);
  }, []);

  const shared = {
    track,
    surface,
    selection,
    openFileId,
    openFileName,
    onUseCard,
  };

  let drawer: ReactNode = null;
  if (mounted && open) {
    drawer = createPortal(
      <div className="companion-drawer-root" role="presentation">
        <button
          type="button"
          className="companion-drawer-backdrop"
          aria-label="Đóng Companion"
          onClick={() => setOpen(false)}
        />
        <aside
          className="companion-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <header className="companion-drawer-head">
            <div className="companion-drawer-brand">
              <span className="companion-mark" aria-hidden>
                C
              </span>
              <div>
                <p className="eyebrow">Study Companion</p>
                <h2 id={titleId}>Bạn học cùng Companion</h2>
                <p className="companion-drawer-sub">
                  {surfaceLabel(surface)}
                  {openFileName ? ` · ${openFileName}` : ""}
                  {selection.trim() ? " · có đoạn chọn" : ""}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="text-button companion-drawer-close"
              onClick={() => setOpen(false)}
            >
              Đóng
            </button>
          </header>

          <div className="companion-drawer-tabs segmented" role="tablist" aria-label="Companion">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "coach"}
              className={tab === "coach" ? "active" : ""}
              onClick={() => setTab("coach")}
            >
              Gợi ý
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "chat"}
              className={tab === "chat" ? "active" : ""}
              onClick={() => setTab("chat")}
            >
              Chat
            </button>
          </div>

          <div className="companion-drawer-body">
            {tab === "coach" ? (
              <StudyAssistPanel {...shared} chrome="plain" className="companion-drawer-assist" />
            ) : (
              <CompanionChatPanel {...shared} embedded defaultOpen />
            )}
          </div>

          <p className="companion-drawer-foot">
            Offline luôn sẵn · Private WebLLM / Cloud BYOK tùy chọn ·{" "}
            <a href="/settings">Cài đặt</a>
          </p>
        </aside>
      </div>,
      document.body,
    );
  }

  return (
    <div className={`companion-host${compact ? " is-compact" : ""} ${className}`.trim()}>
      {showInvite ? (
        <aside className="companion-invite" aria-label="Study Companion">
          <div className="companion-invite-main">
            <span className="companion-mark" aria-hidden>
              C
            </span>
            <div className="companion-invite-copy">
              <p className="eyebrow">Study Companion</p>
              <h2>
                {surface === "desk"
                  ? "Companion trên bàn học"
                  : "Trợ lý học tách biệt"}
              </h2>
              <p>
                {surface === "desk"
                  ? compact
                    ? "Giải thích đoạn chọn, tách thẻ SRS, hỏi tài liệu đang mở."
                    : "Gợi ý học từ file/ghi chú trên Desk — mở cửa sổ Companion riêng."
                  : compact
                    ? "Gợi ý SRS & chat ngôn ngữ / đoạn chọn — mở cửa sổ Companion."
                    : "Không gắn lẫn trang học: mở cửa sổ riêng để nhận gợi ý ôn tập và hỏi tài liệu."}
              </p>
            </div>
          </div>
          <div className="companion-invite-actions">
            <button type="button" className="button primary" onClick={() => openDrawer("coach")}>
              Mở Companion
            </button>
            <button type="button" className="button secondary" onClick={() => openDrawer("chat")}>
              Chat ngay
            </button>
          </div>
        </aside>
      ) : null}

      {showFab ? (
        <button
          type="button"
          className={`companion-fab${open ? " is-hidden" : ""}`}
          onClick={() => openDrawer()}
          aria-label="Mở Study Companion"
        >
          <span className="companion-mark is-fab" aria-hidden>
            C
          </span>
          <span>Companion</span>
        </button>
      ) : null}

      {drawer}
    </div>
  );
}
