"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { RequireAuth } from "@/components/RequireAuth";
import { getSkillsUnit, libraryCardItemId } from "@/lib/skills-library";
import {
  getUnitProgress,
  loadSkillsProgress,
  markCardsAdded,
  markUnitCheck,
  markUnitRead,
  type SkillsProgressState,
} from "@/lib/skills-progress";
import { addManualCard, loadLearn, type TrackId } from "@/lib/learn-store";
import { useI18n } from "@/lib/i18n";

export default function SkillsUnitPage() {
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
            <UnitReader />
          </Suspense>
        </AppShell>
      )}
    </RequireAuth>
  );
}

function UnitReader() {
  const { lang } = useI18n();
  const params = useParams();
  const libraryId = String(params.libraryId || "");
  const unitId = String(params.unitId || "");
  const found = getSkillsUnit(libraryId, unitId);
  const [progress, setProgress] = useState<SkillsProgressState | null>(null);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [track, setTrack] = useState<TrackId>("jp");
  const [openMore, setOpenMore] = useState(false);

  useEffect(() => {
    setProgress(loadSkillsProgress());
    setTrack(loadLearn().preferredTrack || "jp");
    if (found) markUnitRead(libraryId, unitId);
  }, [libraryId, unitId, found]);

  const unitProg = useMemo(
    () =>
      progress ? getUnitProgress(progress, libraryId, unitId) : undefined,
    [progress, libraryId, unitId],
  );

  const siblings = found?.library.units || [];
  const idx = siblings.findIndex((u) => u.id === unitId);
  const nextUnit = idx >= 0 ? siblings[idx + 1] : undefined;

  if (!found) {
    return (
      <div className="page narrow">
        <p className="eyebrow">
          <Link href="/learn/library" className="text-button">
            {lang === "en" ? "← Libraries" : "← Thư viện"}
          </Link>
        </p>
        <h1>{lang === "en" ? "Unit not found" : "Không tìm thấy bài"}</h1>
      </div>
    );
  }

  const { library, unit } = found;
  const score = unit.checks.reduce((n, c) => {
    return n + (answers[c.id] === c.answer ? 1 : 0);
  }, 0);

  function addCard(cardId: string, front: string, back: string) {
    const itemId = libraryCardItemId(unit.id, cardId);
    const res = addManualCard({
      track,
      word: front,
      meanings: [back],
      origin: "library",
      libraryId: library.id,
      libraryItemId: itemId,
      sourceAnchor: { kind: "notes", quote: unit.title },
      rejectDuplicate: true,
    });
    if (!res.ok) {
      setMsg(res.reason);
      return;
    }
    const next = markCardsAdded(
      library.id,
      unit.id,
      (unitProg?.cardsAdded || 0) + 1,
    );
    setProgress(next);
    setMsg(lang === "en" ? "Added to review deck." : "Đã thêm vào bộ ôn.");
  }

  function addAllCards() {
    let added = 0;
    for (const card of unit.cards) {
      const itemId = libraryCardItemId(unit.id, card.id);
      const res = addManualCard({
        track,
        word: card.front,
        meanings: [card.back],
        origin: "library",
        libraryId: library.id,
        libraryItemId: itemId,
        sourceAnchor: { kind: "notes", quote: unit.title },
        rejectDuplicate: true,
      });
      if (res.ok) added += 1;
    }
    const next = markCardsAdded(
      library.id,
      unit.id,
      Math.max(unitProg?.cardsAdded || 0, added),
    );
    setProgress(next);
    setMsg(
      lang === "en" ? `Added ${added} card(s).` : `Đã thêm ${added} thẻ.`,
    );
  }

  function submitChecks() {
    const allAnswered = unit.checks.every((c) => answers[c.id] != null);
    if (!allAnswered) {
      setMsg(
        lang === "en" ? "Answer every question." : "Hãy trả lời đủ các câu.",
      );
      return;
    }
    const computed = unit.checks.reduce(
      (n, c) => n + (answers[c.id] === c.answer ? 1 : 0),
      0,
    );
    setSubmitted(true);
    const next = markUnitCheck(
      library.id,
      unit.id,
      computed,
      unit.checks.length,
    );
    setProgress(next);
  }

  return (
    <div className="page narrow skills-unit-reader">
      <p className="eyebrow">
        <Link href={`/learn/library/${library.id}`} className="text-button">
          ← {library.title}
        </Link>
      </p>
      <h1>{unit.title}</h1>
      <p className="skills-hook" style={{ fontSize: 17, margin: "10px 0 14px" }}>
        {unit.hook}
      </p>

      <p className="skills-path panel" style={{ marginBottom: 20, fontSize: 14 }}>
        {lang === "en"
          ? "Path: 1) Story → 2) Optional explain → 3) Cards → 4) Check"
          : "Lộ trình: 1) Chuyện → 2) Giải thích (nếu cần) → 3) Thẻ → 4) Kiểm tra"}
        {idx >= 0 ? (
          <span style={{ color: "var(--muted)" }}>
            {" "}
            · {lang === "en" ? "Unit" : "Bài"} {idx + 1}/{siblings.length}
          </span>
        ) : null}
      </p>

      <section className="skills-section">
        <h2>{lang === "en" ? "Story" : "Câu chuyện"}</h2>
        <p style={{ lineHeight: 1.7, whiteSpace: "pre-wrap" }}>{unit.story}</p>
      </section>

      <section className="skills-section">
        <h2>{lang === "en" ? "Takeaway" : "Ý mang đi"}</h2>
        <p style={{ lineHeight: 1.7 }}>{unit.idea}</p>
      </section>

      <section className="skills-section">
        <h2>{lang === "en" ? "Try today" : "Thử hôm nay"}</h2>
        <p style={{ lineHeight: 1.7 }}>{unit.tryToday}</p>
      </section>

      <div style={{ margin: "18px 0" }}>
        <Button type="button" variant="secondary" onClick={() => setOpenMore((v) => !v)}>
          {openMore
            ? lang === "en"
              ? "Hide explain & examples"
              : "Ẩn giải thích & ví dụ"
            : lang === "en"
              ? "Need help? Open explain & examples"
              : "Cần giúp? Mở giải thích & ví dụ"}
        </Button>
      </div>

      {openMore ? (
        <>
          <section className="skills-section">
            <h2>{lang === "en" ? "Explain" : "Giải thích"}</h2>
            <ol style={{ lineHeight: 1.65, paddingLeft: 20 }}>
              {unit.explain.map((line, i) => (
                <li key={i} style={{ marginBottom: 8 }}>
                  {line}
                </li>
              ))}
            </ol>
          </section>

          <section className="skills-section">
            <h2>{lang === "en" ? "Examples" : "Ví dụ"}</h2>
            <ul style={{ lineHeight: 1.65, paddingLeft: 20 }}>
              {unit.examples.map((line, i) => (
                <li key={i} style={{ marginBottom: 8 }}>
                  {line}
                </li>
              ))}
            </ul>
          </section>

          <section className="skills-section">
            <h2>{lang === "en" ? "Watch out" : "Hay hiểu lầm"}</h2>
            <ul style={{ lineHeight: 1.65, paddingLeft: 20 }}>
              {unit.watchOut.map((line, i) => (
                <li key={i} style={{ marginBottom: 8 }}>
                  {line}
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : null}

      <section className="skills-section">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <h2 style={{ margin: 0 }}>
            {lang === "en" ? "Flashcards" : "Thẻ ghi nhớ"}
          </h2>
          <Button type="button" onClick={addAllCards}>
            {lang === "en" ? "Add all to review" : "Thêm cả unit vào ôn"}
          </Button>
        </div>
        <p style={{ color: "var(--muted)", fontSize: 13, margin: "8px 0 12px" }}>
          {lang === "en"
            ? `Saved on track ${track.toUpperCase()} · review later in Learn`
            : `Lưu vào track ${track.toUpperCase()} · ôn lại ở mục Học`}
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {unit.cards.map((card) => (
            <li
              key={card.id}
              className="action-card"
              style={{ marginBottom: 10, display: "block" }}
            >
              <strong>{card.front}</strong>
              <span style={{ display: "block", marginTop: 6 }}>{card.back}</span>
              {card.hint ? (
                <span
                  style={{
                    display: "block",
                    marginTop: 4,
                    color: "var(--muted)",
                    fontSize: 13,
                  }}
                >
                  {lang === "en" ? "Hint" : "Gợi ý"}: {card.hint}
                </span>
              ) : null}
              <div style={{ marginTop: 10 }}>
                <Button
                  type="button"
                  onClick={() => addCard(card.id, card.front, card.back)}
                >
                  {lang === "en" ? "Add card" : "Thêm thẻ"}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="skills-section">
        <h2>{lang === "en" ? "Check" : "Kiểm tra nhanh"}</h2>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 12 }}>
          {lang === "en"
            ? "4 questions. Wrong answers still teach — read the short feedback."
            : "4 câu. Sai cũng học được — đọc phản hồi ngắn."}
        </p>
        {unit.checks.map((check) => (
          <div key={check.id} style={{ marginBottom: 18 }}>
            <p style={{ fontWeight: 600, marginBottom: 8 }}>{check.prompt}</p>
            <div style={{ display: "grid", gap: 8 }}>
              {check.choices.map((choice, choiceIdx) => {
                const selected = answers[check.id] === choiceIdx;
                const reveal = submitted;
                const correct = choiceIdx === check.answer;
                let border = "1px solid var(--border, #ccc)";
                if (reveal && correct) border = "2px solid #2f7d4a";
                else if (reveal && selected && !correct)
                  border = "2px solid #a33";
                else if (selected) border = "2px solid var(--fg)";
                return (
                  <button
                    key={choiceIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [check.id]: choiceIdx }))
                    }
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: 8,
                      border,
                      background: "transparent",
                      cursor: submitted ? "default" : "pointer",
                    }}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
            {submitted ? (
              <p style={{ marginTop: 8, fontSize: 14, color: "var(--muted)" }}>
                {answers[check.id] === check.answer
                  ? check.feedbackCorrect
                  : check.feedbackWrong}
              </p>
            ) : null}
          </div>
        ))}
        {!submitted ? (
          <Button type="button" onClick={submitChecks}>
            {lang === "en" ? "Submit answers" : "Nộp bài"}
          </Button>
        ) : (
          <p style={{ marginTop: 8 }}>
            {lang === "en"
              ? `Score: ${score}/${unit.checks.length}`
              : `Điểm: ${score}/${unit.checks.length}`}
          </p>
        )}
      </section>

      {msg ? (
        <p style={{ marginTop: 16, color: "var(--muted)" }}>{msg}</p>
      ) : null}

      <div
        style={{
          marginTop: 28,
          display: "flex",
          flexWrap: "wrap",
          gap: 16,
          alignItems: "center",
        }}
      >
        <Link href={`/learn/review?track=${track}`} className="text-button">
          {lang === "en" ? "Open review →" : "Mở ôn tập →"}
        </Link>
        {nextUnit ? (
          <Link
            href={`/learn/library/${library.id}/${nextUnit.id}`}
            className="text-button"
          >
            {lang === "en"
              ? `Next unit: ${nextUnit.title} →`
              : `Bài tiếp: ${nextUnit.title} →`}
          </Link>
        ) : (
          <Link href={`/learn/library/${library.id}`} className="text-button">
            {lang === "en" ? "Back to library →" : "Về thư viện →"}
          </Link>
        )}
      </div>
    </div>
  );
}
