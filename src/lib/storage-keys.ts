export const STORAGE_KEYS = {
  session: "studydesk.session",
  desk: "studydesk.desk",
  learn: "studydesk.learn",
  theme: "studydesk.theme",
  wallpaper: "studydesk.wallpaper",
  tourDone: "studydesk.tourDone",
  /** Skills library unit/check progress (local-only). */
  skillsProgress: "studydesk.skillsProgress",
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

export const THEME_SOLID: Record<ThemeId, string> = {
  paper: "#f7f7f5",
  moss: "#eef5f0",
  night: "#eef1f6",
};

export const WALLPAP_CUSTOM_KEY = "wallpaper:custom";
