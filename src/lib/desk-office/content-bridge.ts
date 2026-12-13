/** Host contract: selection / plain text / structured hint for Companion. */

export type DeskContentBridgeSnapshot = {
  selection: string;
  plainText: string;
  structuredHint: string | null;
};

type Listener = () => void;

let selection = "";
let plainText = "";
let structuredHint: string | null = null;
const listeners = new Set<Listener>();

function emit() {
  for (const l of listeners) {
    try {
      l();
    } catch {
      /* ignore */
    }
  }
}

export function getBridgeSelection(): string {
  return selection;
}

export function getBridgePlainText(): string {
  return plainText;
}

export function getBridgeStructuredHint(): string | null {
  return structuredHint;
}

export function getBridgeSnapshot(): DeskContentBridgeSnapshot {
  return { selection, plainText, structuredHint };
}

export function setBridgeSelection(text: string) {
  const next = (text || "").trim();
  if (next === selection) return;
  selection = next;
  emit();
}

export function setBridgePlainText(text: string) {
  const next = (text || "").slice(0, 50_000);
  if (next === plainText) return;
  plainText = next;
  emit();
}

export function setBridgeStructuredHint(hint: string | null) {
  const next = hint?.trim() ? hint.trim().slice(0, 8_000) : null;
  if (next === structuredHint) return;
  structuredHint = next;
  emit();
}

/** Replace all bridge fields from an engine panel. */
export function publishBridge( partial: Partial<DeskContentBridgeSnapshot>) {
  if (partial.selection !== undefined) selection = (partial.selection || "").trim();
  if (partial.plainText !== undefined) plainText = (partial.plainText || "").slice(0, 50_000);
  if (partial.structuredHint !== undefined) {
    structuredHint = partial.structuredHint?.trim()
      ? partial.structuredHint.trim().slice(0, 8_000)
      : null;
  }
  emit();
}

export function clearBridge() {
  selection = "";
  plainText = "";
  structuredHint = null;
  emit();
}

export function subscribeBridge(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Prefer window selection when engine has not published. */
export function readDomSelection(): string {
  if (typeof window === "undefined") return "";
  try {
    return (window.getSelection()?.toString() || "").trim();
  } catch {
    return "";
  }
}

export function effectiveSelection(fallback = ""): string {
  return selection || readDomSelection() || fallback.trim();
}
