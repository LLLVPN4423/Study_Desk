/** Skills library seed shapes — discovery learning for ages 7–16. */

export type AgeLevel = 1 | 2 | 3;

export type SkillsCheck = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  feedbackCorrect?: string;
  feedbackWrong?: string;
  /** recognition | understanding | application | scenario */
  kind?: "recognize" | "understand" | "apply" | "scenario";
};

export type SkillsCard = {
  id: string;
  front: string;
  back: string;
  hint?: string;
};

export type SkillsPractice =
  | {
      type: "truefalse";
      id: string;
      prompt: string;
      answer: boolean;
      feedbackCorrect?: string;
      feedbackWrong?: string;
    }
  | {
      type: "ordering";
      id: string;
      prompt: string;
      items: string[];
      /** 0-based correct order of items indices */
      correctOrder: number[];
      feedbackCorrect?: string;
      feedbackWrong?: string;
    }
  | {
      type: "scenario";
      id: string;
      prompt: string;
      choices: string[];
      answer: number;
      feedbackCorrect?: string;
      feedbackWrong?: string;
    }
  | {
      type: "matching";
      id: string;
      prompt: string;
      /** Left column labels */
      left: string[];
      /** Right column labels (same length as left) */
      right: string[];
      /** For each left index, the matching right index */
      pairs: number[];
      feedbackCorrect?: string;
      feedbackWrong?: string;
    }
  | {
      type: "pattern";
      id: string;
      prompt: string;
      /** Visible sequence items (e.g. shapes/numbers as text) */
      sequence: string[];
      /** Choices for the next item */
      choices: string[];
      answer: number;
      feedbackCorrect?: string;
      feedbackWrong?: string;
    };

/** Content for one age band inside a unit. */
export type SkillsLevelContent = {
  hook: string;
  story: string;
  explain: string[];
  examples?: string[];
  watchOut?: string[];
  practice?: SkillsPractice[];
  idea?: string;
  tryToday?: string;
  cards: SkillsCard[];
  checks: SkillsCheck[];
};

/**
 * Unit supports either:
 * - legacy flat fields (older packs), or
 * - byLevel[1|2|3] discovery structure (Logic pilot + future packs).
 */
export type SkillsUnit = {
  id: string;
  title: string;
  /** Learning objective in plain language */
  goal?: string;
  /** Sequence difficulty inside the pack (1 easy → 3 harder) */
  difficulty?: AgeLevel;
  durationMin?: number;
  /** Age-specific content; preferred path for new packs */
  byLevel?: Partial<Record<"1" | "2" | "3", SkillsLevelContent>>;
  /** Legacy flat fields (still accepted) */
  hook?: string;
  story?: string;
  explain?: string[];
  examples?: string[];
  watchOut?: string[];
  idea?: string;
  tryToday?: string;
  cards?: SkillsCard[];
  checks?: SkillsCheck[];
};

export type SkillsLibrary = {
  id: string;
  title: string;
  blurb: string;
  /** Short learning goals for the whole library */
  goals?: string[];
  readingAge: string;
  attribution: string;
  units: SkillsUnit[];
};

export type SkillsCatalogEntry = {
  id: string;
  title: string;
  blurb: string;
  readingAge: string;
  unitCount: number;
  goals?: string[];
};

/** Resolved view model for the lesson reader (always complete). */
export type ResolvedSkillsLesson = {
  id: string;
  title: string;
  goal: string;
  difficulty: AgeLevel;
  durationMin: number;
  ageLevel: AgeLevel;
  hook: string;
  story: string;
  explain: string[];
  examples: string[];
  watchOut: string[];
  practice: SkillsPractice[];
  idea: string;
  tryToday: string;
  cards: SkillsCard[];
  checks: SkillsCheck[];
};
