/** Shared helpers for time/plan discovery pack builders (byLevel). */
import fs from "node:fs";

export const C = (id, front, back, hint) => ({ id, front, back, hint });
export const Q = (id, prompt, choices, answer, ok, bad, kind = "understand") => ({
  id,
  prompt,
  choices,
  answer,
  feedbackCorrect: ok,
  feedbackWrong: bad,
  kind,
});
export const TF = (id, prompt, answer, ok, bad) => ({
  type: "truefalse",
  id,
  prompt,
  answer,
  feedbackCorrect: ok,
  feedbackWrong: bad,
});
export const SC = (id, prompt, choices, answer, ok, bad) => ({
  type: "scenario",
  id,
  prompt,
  choices,
  answer,
  feedbackCorrect: ok,
  feedbackWrong: bad,
});
export const OR = (id, prompt, items, correctOrder, ok, bad) => ({
  type: "ordering",
  id,
  prompt,
  items,
  correctOrder,
  feedbackCorrect: ok,
  feedbackWrong: bad,
});

const LOGIC_STORY = /cả nhóm ghi lại|Họ so hai cách|lung lay kết luận|còn góc nhìn nào khác|bằng chứng trong bài/i;
const LOGIC_EXPLAIN =
  /Phân biệt sự thật|mức chắc của kết luận|bằng chứng|lập luận|suy đoán|độ mạnh kết luận/i;

export function splitSentences(text) {
  if (!text || typeof text !== "string") return [];
  return text
    .split(/(?<=[.!?…])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 5);
}

/** Flatten migrated byLevel JSON back to legacy fields for rebuilding. */
export function extractFlatLegacyUnit(u) {
  if (u.story && Array.isArray(u.cards) && u.cards.length >= 8) {
    return u;
  }
  const b1 = u.byLevel?.["1"];
  const b2 = u.byLevel?.["2"];
  const b3 = u.byLevel?.["3"];
  if (!b2) {
    throw new Error(`${u.id}: missing byLevel.2 for legacy extract`);
  }
  const hook = scrubJargon((b1?.hook || b2.hook || "").replace(/ — còn góc nhìn.*$/, ""));
  const story = splitSentences(b2.story)
    .filter((s) => !LOGIC_STORY.test(s))
    .join(" ");
  let explain = (b2.explain || []).map((e) => scrubJargon(e)).filter((e) => !LOGIC_EXPLAIN.test(e));
  if (explain.length < 4 && b3?.explain) {
    explain = [
      ...explain,
      ...b3.explain.map((e) => scrubJargon(e)).filter((e) => !LOGIC_EXPLAIN.test(e)),
    ];
  }
  explain = [...new Set(explain)].slice(0, 6);
  const cardMap = new Map();
  for (const key of ["3", "2", "1"]) {
    for (const c of u.byLevel?.[key]?.cards || []) {
      if (!cardMap.has(c.id)) cardMap.set(c.id, c);
    }
  }
  const cards = [...cardMap.values()];
  if (cards.length < 4) {
    throw new Error(`${u.id}: need at least 4 cards for legacy, got ${cards.length}`);
  }
  const checks = (b2.checks?.length >= 4 ? b2.checks : b3?.checks || []).slice(0, 4);
  if (checks.length < 4) {
    throw new Error(`${u.id}: need 4 checks for legacy`);
  }
  return {
    id: u.id,
    title: u.title,
    hook,
    story,
    explain,
    examples: (b2.examples || b3?.examples || []).map((e) => scrubJargon(e)),
    watchOut: (b2.watchOut || b3?.watchOut || []).map((e) => scrubJargon(e)),
    idea: scrubJargon(b2.idea || b3?.idea || ""),
    tryToday: scrubJargon(b2.tryToday || b3?.tryToday || ""),
    cards,
    checks,
  };
}

export function loadLegacyUnits(jsonPath) {
  const raw = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  return raw.units.map(extractFlatLegacyUnit);
}

export function L(
  hook,
  storyLines,
  explain,
  examples,
  watchOut,
  practice,
  idea,
  tryToday,
  cards,
  checks,
) {
  return {
    hook,
    story: Array.isArray(storyLines) ? storyLines.join(" ") : storyLines,
    explain,
    examples,
    watchOut,
    practice,
    idea,
    tryToday,
    cards,
    checks,
  };
}

const KINDS = ["recognize", "understand", "apply", "scenario", "understand"];

export function scrubJargon(s) {
  return s
    .replace(/\bBrain dump\b/gi, "Đổ việc ra ngoài")
    .replace(/\bWant\b/g, "muốn làm")
    .replace(/\bMust\b/g, "phải làm")
    .replace(/timebox/gi, "khối giờ cố định")
    .replace(/dead time/gi, "thời gian chờ")
    .replace(/Must\/Want/gi, "phải làm / muốn làm");
}

function padCardPool(cards, size = 8) {
  const out = [];
  for (let i = 0; i < size; i += 1) {
    const src = cards[i % cards.length];
    out.push({ ...src, id: `c${i + 1}` });
  }
  return out;
}

export function mapCards(cardSlice, prefix = "c") {
  return cardSlice.map((card, i) =>
    C(
      card.id || `${prefix}${i + 1}`,
      scrubJargon(card.front),
      scrubJargon(card.back),
      card.hint ? scrubJargon(card.hint) : undefined,
    ),
  );
}

export function mapChecks(checkSlice) {
  return checkSlice.map((ch, i) =>
    Q(
      ch.id || `q${i + 1}`,
      scrubJargon(ch.prompt),
      ch.choices.map((c) => scrubJargon(c)),
      ch.answer,
      scrubJargon(ch.feedbackCorrect),
      scrubJargon(ch.feedbackWrong),
      ch.kind || KINDS[i % KINDS.length],
    ),
  );
}

export function practiceForSlot(unitIndex, levelKey) {
  const n = unitIndex * 3 + Number(levelKey);
  const primary = n % 3;
  if (primary === 0) {
    return [
      TF(
        "p1",
        "Chỉ cần nhớ trong đầu là đủ, không cần ghi ra ngoài.",
        false,
        "Đúng — não dễ quên khi bận.",
        "Ghi ra giúp não nhẹ và ít sót việc.",
      ),
    ];
  }
  if (primary === 1) {
    return [
      OR(
        "p1",
        "Sắp thứ tự hợp lý trước khi làm:",
        ["Chọn việc chính", "Làm việc chính", "Nghỉ ngắn", "Việc vui có chừng"],
        [0, 1, 2, 3],
        "Thứ tự này giữ nhịp và giảm trôi việc.",
        "Làm vui trước thường khiến việc chính trễ.",
      ),
    ];
  }
  return [
    SC(
      "p1",
      "Bạn rủ chơi ngay khi em đang giữa việc có hạn. Em nên?",
      ["Bỏ việc luôn", "Nói xong phần đang làm rồi hẹn giờ chơi", "Im lặng biến mất", "La to"],
      1,
      "Giữ cam kết và vẫn giữ bạn.",
      "Việc có hạn nên có lộ trình rõ.",
    ),
  ];
}

export function practicePair(unitIndex, levelKey) {
  const first = practiceForSlot(unitIndex, levelKey);
  if (levelKey === "1") return first;
  const second = TF(
    "p2",
    "Khi mệt thì bỏ hết việc phải làm là cách nghỉ tốt nhất.",
    false,
    "Đúng — nên rút gọn tối thiểu thay vì bỏ sạch.",
    "Giữ nhịp nhỏ giúp mai không vất hơn.",
  );
  if (levelKey === "3") {
    return [
      ...first,
      SC(
        "p2",
        "Mọi thứ cùng báo 'gấp' — em làm trước?",
        ["Tin hết vì sợ", "Hỏi việc nào ảnh hưởng lớn nhất hôm nay", "Tắt điện thoại cả tuần", "Bỏ học"],
        1,
        "Chọn theo hậu quả, không theo tiếng ồn.",
        "Gấp giả dễ lấn việc quan trọng.",
      ),
    ];
  }
  return [...first, second];
}

export function buildLevels(legacyUnit, unitIndex, extras, getPractice) {
  const practiceFn = getPractice || ((idx, lk) => (lk === "1" ? practiceForSlot(idx, lk) : practicePair(idx, lk)));
  const sents = splitSentences(legacyUnit.story);
  const ext = extras[legacyUnit.id] || [];
  const l1Story = sents.slice(0, 7);
  const l2Story = sents.length >= 8 ? sents.slice(0, Math.min(sents.length, 11)) : [...sents, ...ext].slice(0, 8);
  const l3Story = [...sents, ...ext];

  const explain = legacyUnit.explain.map((e) => scrubJargon(e));
  const examples = legacyUnit.examples.map((e) => scrubJargon(e));
  const watchOut = legacyUnit.watchOut.map((e) => scrubJargon(e));

  const cards = padCardPool(legacyUnit.cards, 8);
  const checks = legacyUnit.checks;

  const hook = scrubJargon(legacyUnit.hook);
  const idea = scrubJargon(legacyUnit.idea);
  const tryToday = scrubJargon(legacyUnit.tryToday);

  return {
    "1": L(
      hook,
      l1Story,
      explain.slice(0, 4),
      examples.slice(0, 2),
      watchOut.slice(0, 2),
      practiceFn(unitIndex, "1", legacyUnit),
      idea,
      tryToday,
      mapCards(cards.slice(0, 4)),
      mapChecks(checks.slice(0, 4)),
    ),
    "2": L(
      hook,
      l2Story,
      explain.slice(0, Math.min(6, explain.length)),
      examples.slice(0, 3),
      watchOut,
      practiceFn(unitIndex, "2", legacyUnit),
      idea,
      tryToday,
      mapCards(cards.slice(0, 5)),
      mapChecks(checks.slice(0, 4)),
    ),
    "3": L(
      hook,
      l3Story.length >= 8 ? l3Story : [...l3Story, ...ext],
      explain.slice(0, Math.min(7, explain.length)),
      examples,
      watchOut,
      practiceFn(unitIndex, "3", legacyUnit),
      idea,
      tryToday,
      mapCards(cards.slice(-5)),
      mapChecks(checks.length >= 5 ? checks.slice(0, 5) : [...checks, checks[checks.length - 1]].slice(0, 5)),
    ),
  };
}

export function validatePack(p) {
  const lv = ["1", "2", "3"];
  let ok = p.units.length === 8;
  for (const u of p.units) {
    for (const k of lv) {
      const c = u.byLevel[k];
      if (
        !c ||
        c.cards.length < 3 ||
        c.cards.length > 5 ||
        c.checks.length < 4 ||
        c.checks.length > 5 ||
        !c.story ||
        !c.practice?.length
      ) {
        ok = false;
        console.error("bad", u.id, k, {
          cards: c?.cards?.length,
          checks: c?.checks?.length,
          practice: c?.practice?.length,
          story: !!c?.story,
        });
      }
    }
  }
  return ok;
}

export function writePackMjs(outPath, pack, editVia) {
  const src =
    `/** Auto-built — edit via ${editVia} */\n` +
    "export default " +
    JSON.stringify(pack, null, 2) +
    ";\n";
  return { src, outPath };
}