"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { RequireAuth } from "@/components/RequireAuth";
import { getSkillsLibrary } from "@/lib/skills-library";
import {
  continueUnitId,
  getUnitProgress,
  loadSkillsProgress,
  libraryDoneCount,
  type SkillsProgressState,
} from "@/lib/skills-progress";
import { resolveSkillsLesson } from "@/lib/skills-resolve";
import { useI18n } from "@/lib/i18n";

export default function SkillsLibraryPackPage() {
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
            <PackContent />
          </Suspense>
        </AppShell>
      )}
    </RequireAuth>
  );
}

function PackContent() {
  const { lang } = useI18n();
  const params = useParams();
  const libraryId = String(params.libraryId || "");
  const library = getSkillsLibrary(libraryId);
  const [progress, setProgress] = useState<SkillsProgressState | null>(null);

  useEffect(() => {
    setProgress(loadSkillsProgress());
  }, [libraryId]);

  const age = progress?.preferredAgeLevel || 2;
  const continueId = useMemo(() => {
    if (!library || !progress) return undefined;
    return continueUnitId(
      progress,
      library.id,
      library.units.map((u) => u.id),
    );
  }, [library, progress]);

  if (!library) {
    return (
      <div className="page narrow">
        <p className="eyebrow">
          <Link href="/learn/library" className="text-button">
            {lang === "en" ? "← Libraries" : "← Thư viện"}
          </Link>
        </p>
        <h1>{lang === "en" ? "Not found" : "Không tìm thấy"}</h1>
      </div>
    );
  }

  const done = progress
    ? libraryDoneCount(
        progress,
        library.id,
        library.units.map((u) => u.id),
      )
    : 0;

  return (
    <div className="page narrow">
      <p className="eyebrow">
        <Link href="/learn/library" className="text-button">
          {lang === "en" ? "← Libraries" : "← Thư viện"}
        </Link>
      </p>
      <h1>{library.title}</h1>
      <p style={{ color: "var(--muted)", margin: "8px 0 6px" }}>{library.blurb}</p>
      <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 12 }}>
        {library.readingAge} · {library.attribution}
        {progress
          ? ` · ${done}/${library.units.length} ${lang === "en" ? "done" : "xong"}`
          : ""}
      </p>

      {library.goals?.length ? (
        <ul className="skills-library-goals panel">
          {library.goals.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      ) : null}

      {continueId ? (
        <p className="panel skills-continue-banner">
          <strong>{lang === "en" ? "Continue: " : "Tiếp tục: "}</strong>
          <Link
            href={`/learn/library/${library.id}/${continueId}`}
            className="text-button"
          >
            {library.units.find((u) => u.id === continueId)?.title || continueId}
          </Link>
        </p>
      ) : null}

      <ol className="skills-unit-list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {library.units.map((unit, idx) => {
          const resolved = resolveSkillsLesson(unit, age);
          const prog = progress
            ? getUnitProgress(progress, library.id, unit.id)
            : undefined;
          const bits: string[] = [];
          bits.push(`~${resolved.durationMin} ${lang === "en" ? "min" : "phút"}`);
          bits.push(
            `${lang === "en" ? "Level" : "Độ khó"} ${resolved.difficulty}/3`,
          );
          if (prog?.completedAt || prog?.checkAt) {
            bits.push(lang === "en" ? "done" : "xong");
          } else if ((prog?.stepReached || 0) > 0) {
            bits.push(
              lang === "en"
                ? `step ${prog?.stepReached}/6`
                : `bước ${prog?.stepReached}/6`,
            );
          } else {
            bits.push(lang === "en" ? "not started" : "chưa học");
          }
          if (prog?.checkAt) {
            bits.push(`quiz ${prog.checkScore}/${prog.checkTotal}`);
          }
          if (prog?.cardsAdded) {
            bits.push(
              lang === "en"
                ? `${prog.cardsAdded} cards`
                : `${prog.cardsAdded} thẻ`,
            );
          }
          return (
            <li key={unit.id} style={{ marginBottom: 12 }}>
              <Link
                href={`/learn/library/${library.id}/${unit.id}`}
                className="action-card"
                style={{ display: "block" }}
              >
                <strong>
                  {idx + 1}. {unit.title}
                </strong>
                <span
                  style={{
                    color: "var(--muted)",
                    display: "block",
                    marginTop: 6,
                  }}
                >
                  {unit.goal || resolved.goal || resolved.hook}
                </span>
                <span style={{ display: "block", marginTop: 8, fontSize: 13 }}>
                  {bits.join(" · ")}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
