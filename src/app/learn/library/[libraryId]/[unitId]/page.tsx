"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/Button";
import { RequireAuth } from "@/components/RequireAuth";
import { SkillsPracticeBlock } from "@/components/SkillsPractice";
import { SkillsProse } from "@/components/SkillsProse";
import { getSkillsUnit, libraryCardItemId } from "@/lib/skills-library";
import {
  getUnitProgress,
  loadSkillsProgress,
  markCardsAdded,
  markPracticeDone,
  markUnitCheck,
  markUnitRead,
  markUnitStep,
  setPreferredAgeLevel,
  type SkillsProgressState,
} from "@/lib/skills-progress";
import { AGE_LEVEL_META, resolveSkillsLesson } from "@/lib/skills-resolve";
import type { AgeLevel } from "@/lib/skills-types";
import { addManualCard, loadLearn, type TrackId } from "@/lib/learn-store";
import { useI18n } from "@/lib/i18n";

const STEPS = [
  { id: 1, vi: "Khởi động", en: "Hook", subVi: "Câu hỏi mở", subEn: "Open question" },
  { id: 2, vi: "Câu chuyện", en: "Story", subVi: "Nghe kể", subEn: "Listen along" },
  {
    id: 3,
    vi: "Giải thích",
    en: "Explain",
    subVi: "Hiểu chuyện hơn",
    subEn: "Make sense of it",
  },
  {
    id: 4,
    vi: "Thực hành",
    en: "Practice",
    subVi: "Làm thử",
    subEn: "Try it",
  },
  { id: 5, vi: "Thẻ ghi nhớ", en: "Cards", subVi: "Nhớ ý chính", subEn: "Remember" },
  {
    id: 6,
    vi: "Kiểm tra",
    en: "Check",
    subVi: "Áp dụng",
    subEn: "Apply",
  },
] as const;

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
  const [ageLevel, setAgeLevel] = useState<AgeLevel>(2);
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [submitted, setSubmitted] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [track, setTrack] = useState<TrackId>("jp");

  useEffect(() => {
    const p = loadSkillsProgress();
    setProgress(p);
    setAgeLevel(p.preferredAgeLevel);
    setTrack(loadLearn().preferredTrack || "jp");
    setAnswers({});
    setSubmitted(false);
    setMsg(null);
    if (!getSkillsUnit(libraryId, unitId)) return;
    markUnitRead(libraryId, unitId);
    const up = getUnitProgress(p, libraryId, unitId);
    if (up?.stepReached && up.stepReached >= 1 && up.stepReached < 6) {
      setStep(Math.min(6, up.stepReached + 1));
    } else {
      setStep(1);
    }
  }, [libraryId, unitId]);

  const lesson = useMemo(
    () => (found ? resolveSkillsLesson(found.unit, ageLevel) : null),
    [found, ageLevel],
  );

  const unitProg = useMemo(
    () =>
      progress ? getUnitProgress(progress, libraryId, unitId) : undefined,
    [progress, libraryId, unitId],
  );

  const siblings = found?.library.units || [];
  const idx = siblings.findIndex((u) => u.id === unitId);
  const nextUnit = idx >= 0 ? siblings[idx + 1] : undefined;

  function goStep(next: number) {
    const clamped = Math.max(1, Math.min(6, next));
    setStep(clamped);
    setMsg(null);
    const p = markUnitStep(libraryId, unitId, clamped);
    setProgress(p);
  }

  function onAgeChange(level: AgeLevel) {
    setAgeLevel(level);
    setPreferredAgeLevel(level);
    setAnswers({});
    setSubmitted(false);
    setStep(1);
    setProgress(loadSkillsProgress());
  }

  if (!found || !lesson) {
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

  const { library } = found;
  const score = lesson.checks.reduce((n, c) => {
    return n + (answers[c.id] === c.answer ? 1 : 0);
  }, 0);
  const meta = AGE_LEVEL_META[ageLevel];
  const hasPractice = lesson.practice.length > 0;

  function addCard(cardId: string, front: string, back: string) {
    const itemId = libraryCardItemId(lesson!.id, cardId);
    const res = addManualCard({
      track,
      word: front,
      meanings: [back],
      origin: "library",
      libraryId: library.id,
      libraryItemId: itemId,
      sourceAnchor: { kind: "notes", quote: lesson!.title },
      rejectDuplicate: true,
    });
    if (!res.ok) {
      setMsg(res.reason);
      return;
    }
    const next = markCardsAdded(
      library.id,
      lesson!.id,
      (unitProg?.cardsAdded || 0) + 1,
    );
    setProgress(next);
    setMsg(lang === "en" ? "Added to review deck." : "Đã thêm vào bộ ôn.");
  }

  function addAllCards() {
    let added = 0;
    for (const card of lesson!.cards) {
      const itemId = libraryCardItemId(lesson!.id, card.id);
      const res = addManualCard({
        track,
        word: card.front,
        meanings: [card.back],
        origin: "library",
        libraryId: library.id,
        libraryItemId: itemId,
        sourceAnchor: { kind: "notes", quote: lesson!.title },
        rejectDuplicate: true,
      });
      if (res.ok) added += 1;
    }
    const next = markCardsAdded(
      library.id,
      lesson!.id,
      Math.max(unitProg?.cardsAdded || 0, added),
    );
    setProgress(next);
    setMsg(
      lang === "en" ? `Added ${added} card(s).` : `Đã thêm ${added} thẻ.`,
    );
  }

  function submitChecks() {
    const allAnswered = lesson!.checks.every((c) => answers[c.id] != null);
    if (!allAnswered) {
      setMsg(
        lang === "en" ? "Answer every question." : "Hãy trả lời đủ các câu.",
      );
      return;
    }
    const computed = lesson!.checks.reduce(
      (n, c) => n + (answers[c.id] === c.answer ? 1 : 0),
      0,
    );
    setSubmitted(true);
    const next = markUnitCheck(
      library.id,
      lesson!.id,
      computed,
      lesson!.checks.length,
      ageLevel,
    );
    setProgress(next);
  }

  function retryChecks() {
    setAnswers({});
    setSubmitted(false);
    setMsg(null);
  }

  return (
    <div className="page narrow skills-unit-reader">
      <p className="eyebrow">
        <Link href={`/learn/library/${library.id}`} className="text-button">
          ← {library.title}
        </Link>
      </p>
      <h1>{lesson.title}</h1>
      <p className="skills-goal">
        {lang === "en" ? "Goal: " : "Mục tiêu: "}
        {lesson.goal}
      </p>
      <p className="skills-meta-row">
        <span>
          ~{lesson.durationMin} {lang === "en" ? "min" : "phút"}
        </span>
        <span>·</span>
        <span>
          {lang === "en" ? "Difficulty" : "Độ khó"} {lesson.difficulty}/3
        </span>
        {idx >= 0 ? (
          <>
            <span>·</span>
            <span>
              {lang === "en" ? "Unit" : "Bài"} {idx + 1}/{siblings.length}
            </span>
          </>
        ) : null}
      </p>

      <div className="skills-age-picker" role="group" aria-label="Age level">
        {([1, 2, 3] as AgeLevel[]).map((lvl) => {
          const m = AGE_LEVEL_META[lvl];
          return (
            <button
              key={lvl}
              type="button"
              className={
                "skills-age-chip" + (ageLevel === lvl ? " active" : "")
              }
              onClick={() => onAgeChange(lvl)}
            >
              {lang === "en" ? m.labelEn : m.labelVi}
              <span>{m.ages}</span>
            </button>
          );
        })}
      </div>
      <p className="skills-age-hint">
        {lang === "en"
          ? `Reading as ${meta.labelEn} (${meta.ages}). You can change anytime.`
          : `Đang đọc mức ${meta.labelVi} (${meta.ages}). Đổi được bất cứ lúc nào.`}
      </p>

      <nav className="skills-step-nav" aria-label="Lesson steps">
        {STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={
              "skills-step-dot" +
              (step === s.id ? " active" : "") +
              ((unitProg?.stepReached || 0) >= s.id ? " done" : "")
            }
            onClick={() => goStep(s.id)}
            title={lang === "en" ? s.en : s.vi}
          >
            <span className="num">{s.id}</span>
            <span className="label">{lang === "en" ? s.en : s.vi}</span>
            <span className="sub">{lang === "en" ? s.subEn : s.subVi}</span>
          </button>
        ))}
      </nav>

      {step === 1 ? (
        <section className="skills-section skills-step-panel">
          <h2>{lang === "en" ? "1. Hook" : "1. Khởi động"}</h2>
          <p className="skills-step-lead">
            {lang === "en"
              ? "Think about this for a moment — then open the story."
              : "Nghĩ một chút câu hỏi này — rồi mình cùng nghe chuyện."}
          </p>
          <p className="skills-hook">{lesson.hook}</p>
          <div className="skills-step-actions">
            <Button type="button" onClick={() => goStep(2)}>
              {lang === "en" ? "Continue →" : "Tiếp tục →"}
            </Button>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="skills-section skills-step-panel">
          <h2>{lang === "en" ? "2. Story" : "2. Câu chuyện"}</h2>
          <p className="skills-step-lead">
            {lang === "en"
              ? "Read slowly. Notice what the character chooses."
              : "Đọc chậm thôi. Chú ý nhân vật chọn thế nào."}
          </p>
          <SkillsProse text={lesson.story} />
          <div className="skills-step-actions">
            <Button type="button" variant="secondary" onClick={() => goStep(1)}>
              {lang === "en" ? "← Back" : "← Quay lại"}
            </Button>
            <Button type="button" onClick={() => goStep(3)}>
              {lang === "en" ? "Continue →" : "Tiếp tục →"}
            </Button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="skills-section skills-step-panel">
          <h2>{lang === "en" ? "3. Explain" : "3. Giải thích"}</h2>
          <p className="skills-step-lead">
            {lang === "en"
              ? "Let’s look back at the story together — one idea at a time."
              : "Cùng xem lại chuyện vừa rồi — từng ý một, dễ nắm."}
          </p>
          <div className="skills-explain-flow">
            {lesson.explain.map((line, i) => (
              <div key={i} className="skills-explain-card">
                <span className="skills-explain-tag">
                  {lang === "en" ? `Idea ${i + 1}` : `Ý ${i + 1}`}
                </span>
                <p>{line}</p>
              </div>
            ))}
          </div>
          {lesson.examples.length ? (
            <>
              <h3>{lang === "en" ? "Examples from real life" : "Ví dụ gần đời em"}</h3>
              <ul className="skills-bullet-list">
                {lesson.examples.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </>
          ) : null}
          {lesson.watchOut.length ? (
            <>
              <h3>{lang === "en" ? "Easy to mix up" : "Hay hiểu lầm"}</h3>
              <ul className="skills-bullet-list">
                {lesson.watchOut.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </>
          ) : null}
          {lesson.idea ? (
            <p className="skills-takeaway">
              <strong>{lang === "en" ? "Say it in one line: " : "Nói lại một câu: "}</strong>
              {lesson.idea}
            </p>
          ) : null}
          {lesson.tryToday ? (
            <div className="skills-apply-box">
              <h3>{lang === "en" ? "What you can do today" : "Việc em làm được hôm nay"}</h3>
              <p>{lesson.tryToday}</p>
            </div>
          ) : null}
          <div className="skills-step-actions">
            <Button type="button" variant="secondary" onClick={() => goStep(2)}>
              {lang === "en" ? "← Back" : "← Quay lại"}
            </Button>
            <Button
              type="button"
              onClick={() => goStep(hasPractice ? 4 : 5)}
            >
              {lang === "en" ? "Continue →" : "Tiếp tục →"}
            </Button>
          </div>
        </section>
      ) : null}

      {step === 4 ? (
        <section className="skills-section skills-step-panel">
          <h2>{lang === "en" ? "4. Practice" : "4. Thực hành"}</h2>
          {lesson.tryToday ? (
            <div className="skills-apply-box skills-apply-box-soft">
              <h3>{lang === "en" ? "Remember today’s action" : "Nhắc lại việc hôm nay"}</h3>
              <p>{lesson.tryToday}</p>
            </div>
          ) : null}
          <p className="skills-step-lead">
            {lang === "en"
              ? "Try a short exercise — then you’re ready for the cards."
              : "Làm thử bài ngắn — rồi sang phần thẻ nhớ."}
          </p>
          {hasPractice ? (
            <SkillsPracticeBlock
              practice={lesson.practice}
              lang={lang === "en" ? "en" : "vi"}
              onDone={() => {
                const next = markPracticeDone(library.id, lesson.id);
                setProgress(next);
              }}
            />
          ) : (
            <p className="skills-prose-para">
              {lang === "en"
                ? "No practice block for this level — continue to cards."
                : "Bài này không có khối thực hành riêng — sang phần thẻ nhé."}
            </p>
          )}
          <div className="skills-step-actions">
            <Button type="button" variant="secondary" onClick={() => goStep(3)}>
              {lang === "en" ? "← Back" : "← Quay lại"}
            </Button>
            <Button type="button" onClick={() => goStep(5)}>
              {lang === "en" ? "Continue →" : "Tiếp tục →"}
            </Button>
          </div>
        </section>
      ) : null}

      {step === 5 ? (
        <section className="skills-section skills-step-panel">
          <div className="skills-section-head">
            <h2 style={{ margin: 0 }}>
              {lang === "en" ? "5. Flashcards" : "5. Thẻ ghi nhớ"}
            </h2>
            <Button type="button" onClick={addAllCards}>
              {lang === "en" ? "Add all" : "Thêm cả bộ"}
            </Button>
          </div>
          <p className="skills-age-hint">
            {lang === "en"
              ? `Saved on track ${track.toUpperCase()} · review later in Learn`
              : `Lưu vào track ${track.toUpperCase()} · ôn lại ở mục Học`}
          </p>
          <ul className="skills-card-list">
            {lesson.cards.map((card) => (
              <li key={card.id} className="skills-flash-card">
                <strong>{card.front}</strong>
                <span>{card.back}</span>
                {card.hint ? (
                  <em>
                    {lang === "en" ? "Hint" : "Gợi ý"}: {card.hint}
                  </em>
                ) : null}
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => addCard(card.id, card.front, card.back)}
                >
                  {lang === "en" ? "Add card" : "Thêm thẻ"}
                </Button>
              </li>
            ))}
          </ul>
          <div className="skills-step-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => goStep(hasPractice ? 4 : 3)}
            >
              {lang === "en" ? "← Back" : "← Quay lại"}
            </Button>
            <Button type="button" onClick={() => goStep(6)}>
              {lang === "en" ? "Continue →" : "Tiếp tục →"}
            </Button>
          </div>
        </section>
      ) : null}

      {step === 6 ? (
        <section className="skills-section skills-step-panel">
          <h2>{lang === "en" ? "6. Check" : "6. Kiểm tra"}</h2>
          <p className="skills-age-hint">
            {lang === "en"
              ? "Friendly check — wrong answers still teach. You can retry."
              : "Kiểm tra thân thiện — sai cũng học được. Có thể thử lại."}
          </p>
          {lesson.checks.map((check) => (
            <div key={check.id} className="skills-check-block">
              <p className="skills-check-prompt">
                {check.prompt}
                {check.kind ? (
                  <span className="skills-check-kind">{check.kind}</span>
                ) : null}
              </p>
              <div className="skills-practice-choices">
                {check.choices.map((choice, choiceIdx) => {
                  const selected = answers[check.id] === choiceIdx;
                  const reveal = submitted;
                  const correct = choiceIdx === check.answer;
                  return (
                    <button
                      key={choiceIdx}
                      type="button"
                      className={
                        "skills-choice" +
                        (selected ? " selected" : "") +
                        (reveal && correct ? " correct" : "") +
                        (reveal && selected && !correct ? " wrong" : "")
                      }
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [check.id]: choiceIdx,
                        }))
                      }
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
              {submitted ? (
                <p className="skills-practice-feedback">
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
            <div className="skills-step-actions">
              <p>
                {lang === "en"
                  ? `Score: ${score}/${lesson.checks.length}`
                  : `Điểm: ${score}/${lesson.checks.length}`}
              </p>
              <Button type="button" variant="secondary" onClick={retryChecks}>
                {lang === "en" ? "Try again" : "Thử lại"}
              </Button>
            </div>
          )}
          <div className="skills-step-actions" style={{ marginTop: 16 }}>
            <Button type="button" variant="secondary" onClick={() => goStep(5)}>
              {lang === "en" ? "← Back" : "← Quay lại"}
            </Button>
          </div>
        </section>
      ) : null}

      {msg ? <p className="skills-toast">{msg}</p> : null}

      <div className="skills-footer-nav">
        <Link href={`/learn/review?track=${track}`} className="text-button">
          {lang === "en" ? "Open review →" : "Mở ôn tập →"}
        </Link>
        {nextUnit ? (
          <Link
            href={`/learn/library/${library.id}/${nextUnit.id}`}
            className="text-button"
          >
            {lang === "en"
              ? `Next: ${nextUnit.title} →`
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
