/** Shared builders for skills pack generation. */

export function buildUnit({
  id,
  title,
  hook,
  beats,
  explain,
  examples,
  watchOut,
  idea,
  tryToday,
  cards,
  quizzes,
}) {
  if (!Array.isArray(beats)) {
    throw new Error(`${id || "?"}: beats required`);
  }
  const story = beats.join(" ");
  const cardObjs = cards.map((c, i) => ({
    id: `c${i + 1}`,
    front: c.f,
    back: c.b,
    ...(c.h ? { hint: c.h } : {}),
  }));
  const checks = quizzes.map((qz, i) => ({
    id: `q${i + 1}`,
    prompt: qz.p,
    choices: qz.c,
    answer: qz.a,
    feedbackCorrect: qz.ok,
    feedbackWrong: qz.bad,
  }));
  if (cardObjs.length !== 8) throw new Error(`${id}: need 8 cards`);
  if (checks.length !== 4) throw new Error(`${id}: need 4 checks`);
  if (explain.length < 4) throw new Error(`${id}: explain`);
  if (examples.length < 3) throw new Error(`${id}: examples`);
  if (watchOut.length < 2) throw new Error(`${id}: watchOut`);
  const sentences = story
    .split(/(?<=[.!?…])\s+/)
    .filter((s) => s.trim().length > 5);
  if (sentences.length < 8) {
    throw new Error(`${id}: story has ${sentences.length} sentences`);
  }
  return {
    id,
    title,
    hook,
    story,
    explain,
    examples,
    watchOut,
    idea,
    tryToday,
    cards: cardObjs,
    checks,
  };
}

function isBuiltUnit(u) {
  return (
    u &&
    typeof u.story === "string" &&
    Array.isArray(u.cards) &&
    Array.isArray(u.checks) &&
    u.cards[0] &&
    typeof u.cards[0].front === "string"
  );
}

export function pack(meta, units) {
  return {
    ...meta,
    units: units.map((u) => {
      if (isBuiltUnit(u)) {
        if (u.cards.length !== 8) throw new Error(`${u.id}: need 8 cards`);
        if (u.checks.length !== 4) throw new Error(`${u.id}: need 4 checks`);
        return u;
      }
      return buildUnit(u);
    }),
  };
}
