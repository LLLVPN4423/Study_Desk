"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { RequireAuth } from "@/components/RequireAuth";
import { listSkillsLibraries, getSkillsLibrary } from "@/lib/skills-library";
import {
  libraryDoneCount,
  loadSkillsProgress,
  type SkillsProgressState,
} from "@/lib/skills-progress";
import { useI18n } from "@/lib/i18n";

/** Gentle first door for kids / absolute beginners — time is concrete & low-stakes. */
const STARTER_ID = "time-basics";

export default function SkillsLibraryIndexPage() {
  return (
    <RequireAuth>
      {(user) => (
        <AppShell userName={user.name}>
          <Suspense
            fallback={
              <div className="page">
                <h1>Đang tải…</h1>
              </div>
            }
          >
            <LibraryIndex />
          </Suspense>
        </AppShell>
      )}
    </RequireAuth>
  );
}

function LibraryIndex() {
  const { lang } = useI18n();
  const [progress, setProgress] = useState<SkillsProgressState | null>(null);
  const entries = listSkillsLibraries();

  useEffect(() => {
    setProgress(loadSkillsProgress());
  }, []);

  const starter = useMemo(
    () => entries.find((e) => e.id === STARTER_ID) || entries[0],
    [entries],
  );

  return (
    <div className="page narrow">
      <p className="eyebrow">
        <Link href="/learn" className="text-button">
          {lang === "en" ? "← Learn" : "← Học"}
        </Link>
      </p>
      <h1>{lang === "en" ? "Skills libraries" : "Thư viện kỹ năng"}</h1>
      <p style={{ color: "var(--muted)", margin: "8px 0 12px" }}>
        {lang === "en"
          ? "Short Vietnamese lessons for age 10+. Read a story → remember cards → check yourself. Local only."
          : "Bài tiếng Việt ngắn, dễ hiểu (~10 tuổi+). Đọc chuyện → nhớ thẻ → tự kiểm tra. Chỉ trên máy."}
      </p>

      <ol className="skills-howto panel" style={{ marginBottom: 20, lineHeight: 1.55 }}>
        <li>
          {lang === "en"
            ? "Pick one library (or start with the suggested one)."
            : "Chọn một thư viện (hoặc bắt đầu từ gợi ý)."}
        </li>
        <li>
          {lang === "en"
            ? "Open one unit: read the story first, then open “Explain” if you need help."
            : "Mở một bài: đọc chuyện trước, mở “Giải thích” khi cần."}
        </li>
        <li>
          {lang === "en"
            ? "Add cards to review, then answer the 4 quick checks."
            : "Thêm thẻ vào ôn tập, rồi làm 4 câu kiểm tra nhanh."}
        </li>
      </ol>

      {starter ? (
        <p className="panel" style={{ marginBottom: 20 }}>
          <strong>
            {lang === "en" ? "Good first step: " : "Nên bắt đầu bằng: "}
          </strong>
          <Link href={`/learn/library/${starter.id}`} className="text-button">
            {starter.title}
          </Link>
          <span style={{ color: "var(--muted)", display: "block", marginTop: 6 }}>
            {lang === "en"
              ? "Time feels familiar — practice choosing what matters today."
              : "Thời gian dễ cảm nhận — luyện chọn việc quan trọng hôm nay."}
          </span>
        </p>
      ) : null}

      {entries.length === 0 ? (
        <p className="panel" style={{ color: "var(--muted)" }}>
          {lang === "en"
            ? "Skills libraries are being prepared."
            : "Thư viện kỹ năng đang được chuẩn bị."}
        </p>
      ) : (
        <div className="action-grid">
          {entries.map((entry) => {
            const pack = getSkillsLibrary(entry.id);
            const unitIds = pack?.units.map((u) => u.id) || [];
            const done =
              progress && unitIds.length
                ? libraryDoneCount(progress, entry.id, unitIds)
                : 0;
            const isStarter = entry.id === starter?.id;
            return (
              <Link
                key={entry.id}
                href={`/learn/library/${entry.id}`}
                className="action-card"
              >
                <strong>
                  {entry.title}
                  {isStarter
                    ? lang === "en"
                      ? " · start here"
                      : " · bắt đầu đây"
                    : ""}
                </strong>
                <span
                  style={{
                    color: "var(--muted)",
                    display: "block",
                    marginTop: 6,
                  }}
                >
                  {entry.blurb}
                </span>
                <span style={{ display: "block", marginTop: 10, fontSize: 13 }}>
                  {entry.unitCount} {lang === "en" ? "units" : "bài"}
                  {progress
                    ? ` · ${done}/${entry.unitCount} ${lang === "en" ? "done" : "xong"}`
                    : ""}
                  {" · "}
                  {entry.readingAge}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
