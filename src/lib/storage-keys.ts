export const STORAGE_KEYS = {
  session: "studydesk.session",
  desk: "studydesk.desk",
  learn: "studydesk.learn",
  theme: "studydesk.theme",
  wallpaper: "studydesk.wallpaper",
  tourDone: "studydesk.tourDone",
  /** Skills library unit/check progress (local-only). */
  skillsProgress: "studydesk.skillsProgress",
  /** Last Learn hub intent (review/path/browse) — soft remember only. */
  learnFocus: "studydesk.learnFocus",
} as const;

/** Legacy theme ids — still accepted on load and mapped to bgSolid. */
export type ThemeId = "paper" | "moss" | "night";

export type WallpaperId = "none" | "mist" | "grove" | "dusk" | "ocean" | "custom";

export type BgMode = "solid" | "gradient";

export type BgGradient = {
  a: string;
  b: string;
  /** Degrees, CSS linear-gradient angle */
  angle: number;
};

/** Solid desk backgrounds — night is a true dark cozy workspace. */
export const THEME_SOLID: Record<ThemeId, string> = {
  paper: "#F8F7F3",
  moss: "#DDE8DC",
  night: "#202923",
};

export const WALLPAP_CUSTOM_KEY = "wallpaper:custom";
