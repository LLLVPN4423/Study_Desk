import { STORAGE_KEYS } from "@/lib/storage-keys";
import type { CompanionChatMode } from "./types";

export type ByokProvider = "gemini" | "groq" | "openrouter";

export type CompanionAiKeys = {
  gemini: string;
  groq: string;
  openrouter: string;
};

const EMPTY_KEYS: CompanionAiKeys = { gemini: "", groq: "", openrouter: "" };

export function getCompanionChatMode(): CompanionChatMode {
  if (typeof window === "undefined") return "auto";
  const v = localStorage.getItem(STORAGE_KEYS.companionChatMode);
  if (v === "cloud" || v === "auto" || v === "offline") return v;
  // Legacy "private" (WebLLM) → offline grounded coach
  if (v === "private") return "offline";
  return "auto";
}

export function setCompanionChatMode(mode: CompanionChatMode) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.companionChatMode, mode);
}

export function loadCompanionAiKeys(): CompanionAiKeys {
  if (typeof window === "undefined") return { ...EMPTY_KEYS };
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.companionAiKeys);
    if (!raw) return { ...EMPTY_KEYS };
    const p = JSON.parse(raw) as Partial<CompanionAiKeys>;
    return {
      gemini: typeof p.gemini === "string" ? p.gemini.trim() : "",
      groq: typeof p.groq === "string" ? p.groq.trim() : "",
      openrouter: typeof p.openrouter === "string" ? p.openrouter.trim() : "",
    };
  } catch {
    return { ...EMPTY_KEYS };
  }
}

export function saveCompanionAiKeys(keys: Partial<CompanionAiKeys>) {
  if (typeof window === "undefined") return;
  const cur = loadCompanionAiKeys();
  const next: CompanionAiKeys = {
    gemini: keys.gemini !== undefined ? keys.gemini.trim() : cur.gemini,
    groq: keys.groq !== undefined ? keys.groq.trim() : cur.groq,
    openrouter: keys.openrouter !== undefined ? keys.openrouter.trim() : cur.openrouter,
  };
  localStorage.setItem(STORAGE_KEYS.companionAiKeys, JSON.stringify(next));
}

export function hasAnyByokKey(keys = loadCompanionAiKeys()): boolean {
  return Boolean(keys.gemini || keys.groq || keys.openrouter);
}
