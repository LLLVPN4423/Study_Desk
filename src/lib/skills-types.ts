/** Skills library seed shapes (kids-friendly topic packs). */

export type SkillsCheck = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  feedbackCorrect?: string;
  feedbackWrong?: string;
};

export type SkillsCard = {
  id: string;
  front: string;
  back: string;
  hint?: string;
};

export type SkillsUnit = {
  id: string;
  title: string;
  hook: string;
  story: string;
  explain: string[];
  examples: string[];
  watchOut: string[];
  idea: string;
  tryToday: string;
  cards: SkillsCard[];
  checks: SkillsCheck[];
};

export type SkillsLibrary = {
  id: string;
  title: string;
  blurb: string;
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
};
