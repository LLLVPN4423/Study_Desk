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
  /** AI companion provider preference: auto | none | ollama (webllm retired) */
  aiProvider: "studydesk.aiProvider",
  /** Companion density: auto (device-aware) | full | lite */
  companionDensity: "studydesk.companionDensity",
  /** Soft Companion memory (last focus / acted ids) — local only */
  companionMemory: "studydesk.companionMemory",
  /** Chat mode: auto | offline | cloud (legacy private → offline) */
  companionChatMode: "studydesk.companionChatMode",
  /** BYOK keys JSON { gemini, groq, openrouter } — local only, never sync */
  companionAiKeys: "studydesk.companionAiKeys",
  /** Unified Office engines (BetterOffice): "1" on · "0"/missing off */
  officeEngines: "studydesk.officeEngines",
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
  paper: "#F5F2EA",
  moss: "#F0F4EE",
  night: "#121714",
}

export const WALLPAP_CUSTOM_KEY = "wallpaper:custom";
