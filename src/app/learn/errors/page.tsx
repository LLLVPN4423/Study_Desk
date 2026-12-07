"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { RequireAuth } from "@/components/RequireAuth";
import { listWeakCards, weakGradeLabel } from "@/lib/error-notebook";
import { loadLearn, setPreferredTrack, type LearnState, type TrackId } from "@/lib/learn-store";
import { useI18n } from "@/lib/i18n";

export default function ErrorsPage() {
  return (
    <RequireAuth>
      {(user) => (
        <AppShell userName={user.name}>
          <Suspense
            fallback={
              <div className="page">
                <h1>Loading…</h1>
              </div>
            }
          >
            <ErrorsContent />
          </Suspense>
        </AppShell>
      )}
    </RequireAuth>
  );
}

function ErrorsContent() {
  const { lang } = useI18n();
  const params = useSearchParams();
  const [state, setState] = useState<LearnState | null>(null);

  useEffect(() => {
    const q = params.get("track");
    if (q === "jp" || q === "en" || q === "zh") setPreferredTrack(q);
    function reload() {
      setState(loadLearn());
    }
    reload();
    window.addEventListener("focus", reload);
    return () => window.removeEventListener("focus", reload);
  }, [params]);

  const track: TrackId = state?.preferredTrack || "jp";
  const cards = state
    ? track === "zh"
      ? state.zh.cards
      : track === "en"
        ? state.en.cards
        : state.jp.cards
    : [];
  const weak = useMemo(() => listWeakCards(cards, track), [cards, track]);

  function switchTrack(next: TrackId) {
    setPreferredTrack(next);
    setState(loadLearn());
  }

  if (!state) {
    return (
      <div className="page">
        <h1>{lang === "en" ? "Loading…" : "Đang tải…"}</h1>
      </div>
    );
  }

  return (
    <div className="page narrow">
      <p className="eyebrow">
        <Link href="/learn" className="text-button">
          {lang === "en" ? "← Learn" : "← Học"}
        </Link>
      </p>
      <h1>{lang === "en" ? "Error notebook" : "Sổ lỗi"}</h1>
      <p style={{ color: "var(--muted)", margin: "8px 0 18px" }}>
        {lang === "en"
          ? "Cards you last marked Again or Hard. Local only — no cloud."
          : "Thẻ lần chấm gần nhất là Lại hoặc Khó. Chỉ trên máy — không cần mạng."}
      </p>

      <div className="segmented" style={{ marginBottom: 16 }}>
        <button
          type="button"
          className={track === "jp" ? "active" : ""}
          onClick={() => switchTrack("jp")}
        >
          JP
        </button>
        <button
          type="button"
          className={track === "en" ? "active" : ""}
          onClick={() => switchTrack("en")}
        >
          EN
        </button>
        <button
          type="button"
          className={track === "zh" ? "active" : ""}
          onClick={() => switchTrack("zh")}
        >
          ZH
        </button>
      </div>

      <div className="learn-today-actions" style={{ marginBottom: 8 }}>
        <Link href={`/learn/review?track=${track}`}>
          <Button>{lang === "en" ? "Open review" : "Mở ôn tập"}</Button>
        </Link>
      </div>

      {weak.length === 0 ? (
        <p className="empty-hint">
          {lang === "en"
            ? "No weak cards yet. Grade Again/Hard in review to collect them here."
            : "Chưa có thẻ yếu. Chấm Lại/Khó khi ôn để chúng xuất hiện ở đây."}
        </p>
      ) : (
        <div className="error-notebook-list">
          {weak.map((row) => (
            <article key={row.sourceId} className="error-notebook-row">
              <div>
                <strong lang={track === "jp" ? "ja" : undefined}>{row.word}</strong>
                {row.reading ? (
                  <small style={{ marginLeft: 8, color: "var(--muted)" }}>{row.reading}</small>
                ) : null}
                <p style={{ margin: "4px 0 0", fontSize: 13 }}>
                  {(row.meanings || []).slice(0, 2).join(" · ") || "—"}
                </p>
                <span className="error-grade">{weakGradeLabel(row.lastGrade, lang)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
