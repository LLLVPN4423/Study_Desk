import type {
  AgeLevel,
  ResolvedSkillsLesson,
  SkillsLevelContent,
  SkillsUnit,
} from "./skills-types";

export const AGE_LEVEL_META: Record<
  AgeLevel,
  { labelVi: string; labelEn: string; ages: string }
> = {
  1: {
    labelVi: "Khám phá",
    labelEn: "Explore",
    ages: "7–9",
  },
  2: {
    labelVi: "Tìm hiểu",
    labelEn: "Understand",
    ages: "10–12",
  },
  3: {
    labelVi: "Vận dụng",
    labelEn: "Apply",
    ages: "13–16",
  },
};

function asLevelKey(level: AgeLevel): "1" | "2" | "3" {
  return String(level) as "1" | "2" | "3";
}

function pickLevelContent(
  unit: SkillsUnit,
  preferred: AgeLevel,
): { content: SkillsLevelContent | null; used: AgeLevel } {
  const by = unit.byLevel;
  if (by) {
    const order: AgeLevel[] =
      preferred === 1
        ? [1, 2, 3]
        : preferred === 3
          ? [3, 2, 1]
          : [2, 1, 3];
    for (const lvl of order) {
      const block = by[asLevelKey(lvl)];
      if (block?.story && block.cards?.length && block.checks?.length) {
        return { content: block, used: lvl };
      }
    }
  }
  return { content: null, used: preferred };
}

/** Normalize any unit (legacy or byLevel) into a reader-ready lesson. */
export function resolveSkillsLesson(
  unit: SkillsUnit,
  preferredAge: AgeLevel = 2,
): ResolvedSkillsLesson {
  const picked = pickLevelContent(unit, preferredAge);
  if (picked.content) {
    const c = picked.content;
    return {
      id: unit.id,
      title: unit.title,
      goal: unit.goal || c.idea || unit.title,
      difficulty: unit.difficulty || picked.used,
      durationMin: unit.durationMin || estimateDuration(c),
      ageLevel: picked.used,
      hook: c.hook,
      story: c.story,
      explain: c.explain || [],
      examples: c.examples || [],
      watchOut: c.watchOut || [],
      practice: c.practice || [],
      idea: c.idea || unit.goal || "",
      tryToday: c.tryToday || "",
      cards: c.cards,
      checks: c.checks,
    };
  }

  // Legacy flat unit
  const cards = unit.cards || [];
  const checks = unit.checks || [];
  return {
    id: unit.id,
    title: unit.title,
    goal: unit.goal || unit.idea || unit.title,
    difficulty: unit.difficulty || 2,
    durationMin: unit.durationMin || 8,
    ageLevel: preferredAge,
    hook: unit.hook || "",
    story: unit.story || "",
    explain: unit.explain || [],
    examples: unit.examples || [],
    watchOut: unit.watchOut || [],
    practice: [],
    idea: unit.idea || "",
    tryToday: unit.tryToday || "",
    cards,
    checks,
  };
}

function estimateDuration(c: SkillsLevelContent): number {
  const storyMin = Math.max(2, Math.round(c.story.length / 350));
  const practiceMin = (c.practice?.length || 0) > 0 ? 2 : 0;
  const checkMin = 2;
  return Math.min(18, storyMin + practiceMin + checkMin + 3);
}

export function normalizeAgeLevel(raw: unknown): AgeLevel {
  const n = typeof raw === "string" ? Number(raw) : raw;
  if (n === 1 || n === 2 || n === 3) return n;
  return 2;
}
