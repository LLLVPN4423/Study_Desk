"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import type { SkillsPractice } from "@/lib/skills-types";

export function SkillsPracticeBlock({
  practice,
  lang,
  onDone,
}: {
  practice: SkillsPractice[];
  lang: "vi" | "en";
  onDone?: () => void;
}) {
  if (!practice.length) return null;
  return (
    <div className="skills-practice-list">
      {practice.map((item) => (
        <PracticeItem key={item.id} item={item} lang={lang} onDone={onDone} />
      ))}
    </div>
  );
}

function PracticeItem({
  item,
  lang,
  onDone,
}: {
  item: SkillsPractice;
  lang: "vi" | "en";
  onDone?: () => void;
}) {
  if (item.type === "truefalse") {
    return <TrueFalse item={item} lang={lang} onDone={onDone} />;
  }
  if (item.type === "ordering") {
    return <Ordering item={item} lang={lang} onDone={onDone} />;
  }
  if (item.type === "matching") {
    return <Matching item={item} lang={lang} onDone={onDone} />;
  }
  if (item.type === "pattern") {
    return <Pattern item={item} lang={lang} onDone={onDone} />;
  }
  return <Scenario item={item} lang={lang} onDone={onDone} />;
}

function TrueFalse({
  item,
  lang,
  onDone,
}: {
  item: Extract<SkillsPractice, { type: "truefalse" }>;
  lang: "vi" | "en";
  onDone?: () => void;
}) {
  const [choice, setChoice] = useState<boolean | null>(null);
  const revealed = choice !== null;
  const ok = choice === item.answer;
  return (
    <div className="skills-practice-card">
      <p className="skills-practice-prompt">{item.prompt}</p>
      <div className="skills-practice-actions">
        <Button
          type="button"
          variant={choice === true ? "primary" : "secondary"}
          disabled={revealed}
          onClick={() => {
            setChoice(true);
            onDone?.();
          }}
        >
          {lang === "en" ? "True" : "Đúng"}
        </Button>
        <Button
          type="button"
          variant={choice === false ? "primary" : "secondary"}
          disabled={revealed}
          onClick={() => {
            setChoice(false);
            onDone?.();
          }}
        >
          {lang === "en" ? "False" : "Sai"}
        </Button>
      </div>
      {revealed ? (
        <p className="skills-practice-feedback">
          {ok
            ? item.feedbackCorrect ||
              (lang === "en" ? "Nice — that matches the idea." : "Ổn — đúng ý bài.")
            : item.feedbackWrong ||
              (lang === "en"
                ? "Not quite — try reading the story again."
                : "Chưa khớp — đọc lại chuyện một lần nhé.")}
        </p>
      ) : null}
    </div>
  );
}

function Scenario({
  item,
  lang,
  onDone,
}: {
  item: Extract<SkillsPractice, { type: "scenario" }>;
  lang: "vi" | "en";
  onDone?: () => void;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const revealed = choice !== null;
  const ok = choice === item.answer;
  return (
    <div className="skills-practice-card">
      <p className="skills-practice-prompt">{item.prompt}</p>
      <div className="skills-practice-choices">
        {item.choices.map((c, i) => (
          <button
            key={i}
            type="button"
            className={
              "skills-choice" +
              (choice === i ? " selected" : "") +
              (revealed && i === item.answer ? " correct" : "") +
              (revealed && choice === i && i !== item.answer ? " wrong" : "")
            }
            disabled={revealed}
            onClick={() => {
              setChoice(i);
              onDone?.();
            }}
          >
            {c}
          </button>
        ))}
      </div>
      {revealed ? (
        <p className="skills-practice-feedback">
          {ok
            ? item.feedbackCorrect ||
              (lang === "en" ? "Good reasoning." : "Lý do ổn.")
            : item.feedbackWrong ||
              (lang === "en"
                ? "Look for evidence, not just a guess."
                : "Hãy tìm bằng chứng, đừng chỉ đoán.")}
        </p>
      ) : null}
    </div>
  );
}

function Pattern({
  item,
  lang,
  onDone,
}: {
  item: Extract<SkillsPractice, { type: "pattern" }>;
  lang: "vi" | "en";
  onDone?: () => void;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const revealed = choice !== null;
  const ok = choice === item.answer;
  return (
    <div className="skills-practice-card">
      <p className="skills-practice-prompt">{item.prompt}</p>
      <div className="skills-pattern-seq" aria-label="sequence">
        {item.sequence.map((s, i) => (
          <span key={i} className="skills-pattern-cell">
            {s}
          </span>
        ))}
        <span className="skills-pattern-cell mystery">?</span>
      </div>
      <div className="skills-practice-choices">
        {item.choices.map((c, i) => (
          <button
            key={i}
            type="button"
            className={
              "skills-choice" +
              (choice === i ? " selected" : "") +
              (revealed && i === item.answer ? " correct" : "") +
              (revealed && choice === i && i !== item.answer ? " wrong" : "")
            }
            disabled={revealed}
            onClick={() => {
              setChoice(i);
              onDone?.();
            }}
          >
            {c}
          </button>
        ))}
      </div>
      {revealed ? (
        <p className="skills-practice-feedback">
          {ok
            ? item.feedbackCorrect ||
              (lang === "en" ? "You spotted the pattern." : "Bạn đã thấy quy luật.")
            : item.feedbackWrong ||
              (lang === "en"
                ? "Look again at what repeats or changes."
                : "Nhìn lại phần lặp hoặc phần đổi.")}
        </p>
      ) : null}
    </div>
  );
}

function Matching({
  item,
  lang,
  onDone,
}: {
  item: Extract<SkillsPractice, { type: "matching" }>;
  lang: "vi" | "en";
  onDone?: () => void;
}) {
  const n = item.left.length;
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [map, setMap] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState(false);

  const usedRight = useMemo(() => new Set(Object.values(map)), [map]);
  const allPaired = Object.keys(map).length === n;
  const ok =
    revealed &&
    item.pairs.every((rightIdx, leftIdx) => map[leftIdx] === rightIdx);

  function pickLeft(i: number) {
    if (revealed) return;
    setSelectedLeft(i);
  }

  function pickRight(j: number) {
    if (revealed || selectedLeft === null) return;
    if (usedRight.has(j) && map[selectedLeft] !== j) return;
    setMap((prev) => {
      const next = { ...prev };
      // clear previous use of this right
      for (const [l, r] of Object.entries(next)) {
        if (r === j) delete next[Number(l)];
      }
      next[selectedLeft] = j;
      return next;
    });
    setSelectedLeft(null);
  }

  function clearPair(leftIdx: number) {
    if (revealed) return;
    setMap((prev) => {
      const next = { ...prev };
      delete next[leftIdx];
      return next;
    });
  }

  return (
    <div className="skills-practice-card">
      <p className="skills-practice-prompt">{item.prompt}</p>
      <p className="skills-match-hint">
        {lang === "en"
          ? "Tap a left item, then a right item to pair them."
          : "Chạm mục bên trái, rồi chạm mục bên phải để nối."}
      </p>
      <div className="skills-match-grid">
        <ul className="skills-match-col">
          {item.left.map((label, i) => (
            <li key={`L${i}`}>
              <button
                type="button"
                className={
                  "skills-match-item" +
                  (selectedLeft === i ? " selected" : "") +
                  (map[i] != null ? " paired" : "") +
                  (revealed
                    ? map[i] === item.pairs[i]
                      ? " correct"
                      : " wrong"
                    : "")
                }
                disabled={revealed}
                onClick={() =>
                  map[i] != null && selectedLeft === null
                    ? clearPair(i)
                    : pickLeft(i)
                }
              >
                <span className="skills-match-idx">{i + 1}</span>
                {label}
                {map[i] != null ? (
                  <span className="skills-match-link">
                    → {item.right[map[i]]}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
        <ul className="skills-match-col">
          {item.right.map((label, j) => (
            <li key={`R${j}`}>
              <button
                type="button"
                className={
                  "skills-match-item right" +
                  (usedRight.has(j) ? " used" : "") +
                  (selectedLeft != null && !usedRight.has(j) ? " ready" : "")
                }
                disabled={revealed || usedRight.has(j)}
                onClick={() => pickRight(j)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
      {!revealed ? (
        <Button
          type="button"
          disabled={!allPaired}
          onClick={() => {
            setRevealed(true);
            onDone?.();
          }}
        >
          {lang === "en" ? "Check pairs" : "Kiểm tra cặp"}
        </Button>
      ) : (
        <p className="skills-practice-feedback">
          {ok
            ? item.feedbackCorrect ||
              (lang === "en" ? "Pairs look right." : "Các cặp khớp rồi.")
            : item.feedbackWrong ||
              (lang === "en"
                ? "Some pairs are off — try again next time."
                : "Một vài cặp chưa khớp — lần sau thử lại nhé.")}
        </p>
      )}
    </div>
  );
}

function Ordering({
  item,
  lang,
  onDone,
}: {
  item: Extract<SkillsPractice, { type: "ordering" }>;
  lang: "vi" | "en";
  onDone?: () => void;
}) {
  const initial = useMemo(() => item.items.map((_, i) => i), [item.items]);
  const [order, setOrder] = useState<number[]>(initial);
  const [revealed, setRevealed] = useState(false);
  const ok =
    revealed &&
    order.length === item.correctOrder.length &&
    order.every((v, i) => v === item.correctOrder[i]);

  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    const next = order.slice();
    const tmp = next[i];
    next[i] = next[j];
    next[j] = tmp;
    setOrder(next);
  }

  return (
    <div className="skills-practice-card">
      <p className="skills-practice-prompt">{item.prompt}</p>
      <ol className="skills-order-list">
        {order.map((idx, pos) => (
          <li key={`${idx}-${pos}`} className="skills-order-row">
            <span>{item.items[idx]}</span>
            <span className="skills-order-btns">
              <button
                type="button"
                disabled={revealed || pos === 0}
                onClick={() => move(pos, -1)}
              >
                ↑
              </button>
              <button
                type="button"
                disabled={revealed || pos === order.length - 1}
                onClick={() => move(pos, 1)}
              >
                ↓
              </button>
            </span>
          </li>
        ))}
      </ol>
      {!revealed ? (
        <Button
          type="button"
          onClick={() => {
            setRevealed(true);
            onDone?.();
          }}
        >
          {lang === "en" ? "Check order" : "Kiểm tra thứ tự"}
        </Button>
      ) : (
        <p className="skills-practice-feedback">
          {ok
            ? item.feedbackCorrect ||
              (lang === "en" ? "Order looks right." : "Thứ tự đúng rồi.")
            : item.feedbackWrong ||
              (lang === "en"
                ? "Almost — think about what must happen first."
                : "Gần đúng — nghĩ việc nào phải xảy ra trước.")}
        </p>
      )}
    </div>
  );
}
