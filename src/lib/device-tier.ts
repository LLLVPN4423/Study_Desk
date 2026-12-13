/**
 * Free, client-only device / viewport hints so Companion stays usable on weak PCs
 * and odd aspect ratios. Never blocks core study — only trims work & chrome.
 */

export type DeviceTier = "low" | "mid" | "high";

export type CompanionDensity = "auto" | "full" | "lite";

export type DeviceProfile = {
  tier: DeviceTier;
  /** Prefer fewer DOM nodes / flat paint */
  liteUi: boolean;
  /** Cap Assist suggestions */
  maxSuggestions: number;
  /** Truncate selection fed into Assist */
  maxSelectionChars: number;
  /** Debounce ms for selection-driven refresh */
  debounceMs: number;
  /** Start Companion collapsed (user expands) */
  collapseByDefault: boolean;
  /** Hide long runtime blurb */
  hideRuntimeBlurb: boolean;
  narrow: boolean;
  saveData: boolean;
  reducedMotion: boolean;
  cores: number | null;
  deviceMemoryGb: number | null;
};

type NavWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function readCores(): number | null {
  if (typeof navigator === "undefined") return null;
  const n = navigator.hardwareConcurrency;
  return typeof n === "number" && n > 0 ? n : null;
}

function readMemoryGb(): number | null {
  if (typeof navigator === "undefined") return null;
  const m = (navigator as NavWithHints).deviceMemory;
  return typeof m === "number" && m > 0 ? m : null;
}

function readSaveData(): boolean {
  if (typeof navigator === "undefined") return false;
  return Boolean((navigator as NavWithHints).connection?.saveData);
}

function readReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function readNarrow(): boolean {
  if (typeof window === "undefined") return false;
  try {
    // Phones + short landscape / split panes
    const narrowW = window.matchMedia("(max-width: 720px)").matches;
    const shortH = window.matchMedia("(max-height: 520px)").matches;
    return narrowW || shortH;
  } catch {
    return false;
  }
}

function inferTier(cores: number | null, mem: number | null, saveData: boolean): DeviceTier {
  if (saveData) return "low";
  // Chrome exposes deviceMemory in GB (0.25 / 0.5 / 1 / 2 / 4 / 8…)
  if (mem != null && mem <= 2) return "low";
  if (cores != null && cores <= 2) return "low";
  if (mem != null && mem <= 4) return "mid";
  if (cores != null && cores <= 4) return "mid";
  if (mem == null && cores == null) return "mid"; // unknown → conservative mid
  return "high";
}

/** Resolve effective density from user pref + live profile signals. */
export function resolveLiteUi(
  density: CompanionDensity,
  profile: Pick<DeviceProfile, "tier" | "narrow" | "saveData" | "reducedMotion">,
): boolean {
  if (density === "lite") return true;
  if (density === "full") return false;
  return (
    profile.tier === "low" ||
    profile.saveData ||
    profile.narrow ||
    profile.reducedMotion
  );
}

export function getDeviceProfile(density: CompanionDensity = "auto"): DeviceProfile {
  const cores = readCores();
  const deviceMemoryGb = readMemoryGb();
  const saveData = readSaveData();
  const reducedMotion = readReducedMotion();
  const narrow = readNarrow();
  const tier = inferTier(cores, deviceMemoryGb, saveData);
  const liteUi = resolveLiteUi(density, { tier, narrow, saveData, reducedMotion });

  const maxSuggestions = liteUi ? (narrow ? 3 : 4) : tier === "high" ? 10 : 7;
  const maxSelectionChars = liteUi ? 400 : tier === "high" ? 2400 : 1200;
  const debounceMs = liteUi ? 450 : tier === "high" ? 180 : 280;

  return {
    tier,
    liteUi,
    maxSuggestions,
    maxSelectionChars,
    debounceMs,
    collapseByDefault: liteUi || narrow,
    hideRuntimeBlurb: liteUi,
    narrow,
    saveData,
    reducedMotion,
    cores,
    deviceMemoryGb,
  };
}

/** Short Vietnamese/EN-neutral status for Settings. */
export function describeDeviceProfile(p: DeviceProfile): string {
  const bits: string[] = [];
  bits.push(p.tier === "low" ? "máy yếu" : p.tier === "mid" ? "máy vừa" : "máy mạnh");
  if (p.deviceMemoryGb != null) bits.push(`~${p.deviceMemoryGb}GB RAM (hint)`);
  if (p.cores != null) bits.push(`${p.cores} lõi`);
  if (p.narrow) bits.push("màn hẹp/thấp");
  if (p.saveData) bits.push("Save-Data");
  if (p.liteUi) bits.push("Companion lite");
  return bits.join(" · ");
}

/** Schedule Assist work when the browser is idle (falls back to timeout). */
export function scheduleAssistWork(fn: () => void, timeoutMs = 400): () => void {
  if (typeof window === "undefined") {
    fn();
    return () => undefined;
  }
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (typeof w.requestIdleCallback === "function") {
    const id = w.requestIdleCallback(fn, { timeout: timeoutMs });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = window.setTimeout(fn, Math.min(80, timeoutMs));
  return () => window.clearTimeout(id);
}
