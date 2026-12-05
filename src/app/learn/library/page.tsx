"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { RequireAuth } from "@/components/RequireAuth";
import { listSkillsLibraries, getSkillsLibrary } from "@/lib/skills-library";
import {
  continueUnitId,
  libraryDoneCount,
  loadSkillsProgress,
  setPreferredAgeLevel,
  type SkillsProgressState,
} from "@/lib/skills-progress";
import { AGE_LEVEL_META } from "@/lib/skills-resolve";
import type { AgeLevel } from "@/lib/skills-types";
import { useI18n } from "@/lib/i18n";

/** Gentle first door — time is concrete & low-stakes. */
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

  const age = progress?.preferredAgeLevel || 2;

  function onAge(level: AgeLevel) {
    const next = setPreferredAgeLevel(level);
    setProgress(next);
  }

  return (
    <div className="page narrow">
      <p className="eyebrow">
        <Link href="/learn" className="text-button">
          {lang === "en" ? "← Learn" : "← Học"}
        </Link>
      </p>
      <h1 className="display-title">
        {lang === "en" ? "Skills libraries" : "Thư viện kỹ năng"}
      </h1>
      <p className="lede" style={{ color: "var(--muted)", margin: "8px 0 12px" }}>
        {lang === "en"
          ? "A calm shelf for discovery learning — stories, practice, cards, gentle checks. Ages 7–16. Local only."
          : "Kệ học êm dịu: khám phá qua chuyện, thực hành, thẻ và kiểm tra nhẹ. 7–16 tuổi. Chỉ trên máy."}
      </p>

      <div className="skills-age-picker" role="group" aria-label="Age level">
        {([1, 2, 3] as AgeLevel[]).map((lvl) => {
          const m = AGE_LEVEL_META[lvl];
          return (
            <button
              key={lvl}
              type="button"
              className={"skills-age-chip" + (age === lvl ? " active" : "")}
              onClick={() => onAge(lvl)}
            >
              {lang === "en" ? m.labelEn : m.labelVi}
              <span>{m.ages}</span>
            </button>
          );
        })}
      </div>

      <ol className="skills-howto panel" style={{ marginBottom: 20, lineHeight: 1.55 }}>
        <li>
          {lang === "en"
            ? "Pick a level that feels right — change later if needed."
            : "Chọn mức vừa sức — đổi lại bất cứ lúc nào."}
        </li>
        <li>
          {lang === "en"
            ? "Open a library: story → explain → practice → cards → check."
            : "Mở thư viện: chuyện → giải thích → thực hành → thẻ → kiểm tra."}
        </li>
        <li>
          {lang === "en"
            ? "Progress stays on this device. Wrong answers still teach."
            : "Tiến độ lưu trên máy. Sai cũng học được."}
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
            const cont =
              progress && unitIds.length
                ? continueUnitId(progress, entry.id, unitIds)
                : undefined;
            const isStarter = entry.id === starter?.id;
            const goals = pack?.goals || entry.goals || [];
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
                {goals.length ? (
                  <span className="skills-card-goals">
                    {goals.slice(0, 2).join(" · ")}
                  </span>
                ) : null}
                <span style={{ display: "block", marginTop: 10, fontSize: 13 }}>
                  {entry.unitCount} {lang === "en" ? "units" : "bài"}
                  {progress
                    ? ` · ${done}/${entry.unitCount} ${lang === "en" ? "done" : "xong"}`
                    : ""}
                  {" · "}
                  {entry.readingAge}
                  {cont
                    ? lang === "en"
                      ? " · continue"
                      : " · tiếp tục"
                    : ""}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
