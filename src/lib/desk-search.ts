/**
 * Pure Desk file text search (overview + Studio).
 * Matches name, tag, notes, and note/doc content — no network.
 */

export type DeskSearchableFile = {
  id: string;
  name: string;
  kind: string;
  tag?: string;
  notes?: string;
  content?: string;
};

export function normalizeDeskQuery(q: string): string {
  return (q || "").trim().toLowerCase();
}

/** True if file matches query (empty query → all match). */
export function deskFileMatchesQuery(file: DeskSearchableFile, query: string): boolean {
  const q = normalizeDeskQuery(query);
  if (!q) return true;
  const hay = [
    file.name,
    file.tag || "",
    file.kind || "",
    file.notes || "",
    file.kind === "note" || file.kind === "doc" ? file.content || "" : "",
  ]
    .join("\n")
    .toLowerCase();
  return hay.includes(q);
}

export function filterDeskFilesByQuery<T extends DeskSearchableFile>(
  files: T[],
  query: string,
): T[] {
  const q = normalizeDeskQuery(query);
  if (!q) return files;
  return files.filter((f) => deskFileMatchesQuery(f, q));
}

/** Short snippet for UI when match is in notes/content. */
export function deskSearchSnippet(file: DeskSearchableFile, query: string, max = 72): string | null {
  const q = normalizeDeskQuery(query);
  if (!q) return null;
  const nameHit = (file.name || "").toLowerCase().includes(q);
  if (nameHit) return null;
  const blobs = [file.notes || "", file.content || ""].filter(Boolean);
  for (const text of blobs) {
    const lower = text.toLowerCase();
    const i = lower.indexOf(q);
    if (i < 0) continue;
    const start = Math.max(0, i - 24);
    const end = Math.min(text.length, i + q.length + 40);
    let snip = text.slice(start, end).replace(/\s+/g, " ").trim();
    if (start > 0) snip = `…${snip}`;
    if (end < text.length) snip = `${snip}…`;
    return snip.length > max ? `${snip.slice(0, max)}…` : snip;
  }
  return null;
}
