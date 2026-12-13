import { STORAGE_KEYS } from "@/lib/storage-keys";

/**
 * Unified Office engines (BetterOffice).
 * Default **on** — Desk is one workspace for notes/PDF/OOXML.
 * Only `"0"` in localStorage turns engines off (weak devices / debug).
 */
export function isOfficeEnginesEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return localStorage.getItem(STORAGE_KEYS.officeEngines) !== "0";
  } catch {
    return true;
  }
}

export function setOfficeEnginesEnabled(on: boolean) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.officeEngines, on ? "1" : "0");
}
