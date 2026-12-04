/** Shared helpers for byLevel discovery pack builders. */
import fs from "node:fs";
import path from "node:path";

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
    story: storyLines.join(" "),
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

export function writePack(buildDir, packBasename, pack, editViaBasename) {
  const outMjs = path.join(buildDir, `${packBasename}.mjs`);
  const src =
    `/** Auto-built — edit via ${editViaBasename} */\n` +
    `export default ${JSON.stringify(pack, null, 2)};\n`;
  fs.writeFileSync(outMjs, src, "utf8");
  const ok = validatePack(pack);
  console.log(pack.id, pack.units.length, ok);
  if (!ok) process.exit(1);
}