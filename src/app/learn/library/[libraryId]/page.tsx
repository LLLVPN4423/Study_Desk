"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { RequireAuth } from "@/components/RequireAuth";
import { getSkillsLibrary } from "@/lib/skills-library";
import {
  getUnitProgress,
  loadSkillsProgress,
  type SkillsProgressState,
} from "@/lib/skills-progress";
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

  return (
    <div className="page narrow">
      <p className="eyebrow">
        <Link href="/learn/library" className="text-button">
          {lang === "en" ? "← Libraries" : "← Thư viện"}
        </Link>
      </p>
      <h1>{library.title}</h1>
      <p style={{ color: "var(--muted)", margin: "8px 0 6px" }}>{library.blurb}</p>
      <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 20 }}>
        {library.readingAge} · {library.attribution}
      </p>

      <ol className="skills-unit-list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {library.units.map((unit, idx) => {
          const prog = progress
            ? getUnitProgress(progress, library.id, unit.id)
            : undefined;
          const bits: string[] = [];
          if (prog?.readAt) bits.push(lang === "en" ? "read" : "đã đọc");
          if (prog?.checkAt) {
            bits.push(
              lang === "en"
                ? `quiz ${prog.checkScore}/${prog.checkTotal}`
                : `quiz ${prog.checkScore}/${prog.checkTotal}`,
            );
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
                  {unit.hook}
                </span>
                {bits.length ? (
                  <span style={{ display: "block", marginTop: 8, fontSize: 13 }}>
                    {bits.join(" · ")}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
