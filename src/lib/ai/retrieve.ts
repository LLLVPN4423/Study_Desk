import { deskSearchSnippet, filterDeskFilesByQuery } from "@/lib/desk-search";
import { getBridgePlainText, getBridgeStructuredHint } from "@/lib/desk-office/content-bridge";
import { loadDesk, type DeskFile } from "@/lib/desk-store";
import type { DeskCitation } from "./types";

export type RetrieveInput = {
  query: string;
  openFileId?: string | null;
  openFileName?: string | null;
  selection?: string;
  limit?: number;
};

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function fileBlob(file: DeskFile): string {
  const parts = [file.notes || "", file.content ? stripHtml(file.content) : ""];
  return parts.filter(Boolean).join("\n");
}

function scoreFile(file: DeskFile, q: string, openFileId?: string | null): number {
  let score = 0;
  const lower = q.toLowerCase();
  if (openFileId && file.id === openFileId) score += 40;
  if ((file.name || "").toLowerCase().includes(lower)) score += 20;
  const blob = fileBlob(file).toLowerCase();
  if (!lower) return score;
  let idx = 0;
  let hits = 0;
  while (hits < 8) {
    const at = blob.indexOf(lower, idx);
    if (at < 0) break;
    hits += 1;
    idx = at + lower.length;
  }
  score += hits * 8;
  if (
    file.kind === "note" ||
    file.kind === "doc" ||
    file.kind === "sheet" ||
    file.kind === "slides" ||
    file.kind === "pdf"
  ) {
    score += 4;
  }
  return score;
}

function snippetAround(text: string, q: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const lower = clean.toLowerCase();
  const needle = q.toLowerCase().trim();
  const i = needle ? lower.indexOf(needle) : 0;
  if (i < 0) {
    return clean.length > max ? `${clean.slice(0, max)}…` : clean;
  }
  const start = Math.max(0, i - 40);
  const end = Math.min(clean.length, i + needle.length + 80);
  let snip = clean.slice(start, end).trim();
  if (start > 0) snip = `…${snip}`;
  if (end < clean.length) snip = `${snip}…`;
  return snip.length > max ? `${snip.slice(0, max)}…` : snip;
}

/** Keyword retrieve over Desk notes/docs + optional selection as top evidence. */
export function retrieveDeskChunks(input: RetrieveInput): DeskCitation[] {
  const limit = Math.max(1, Math.min(6, input.limit ?? 4));
  const query = (input.query || input.selection || "").trim();
  const out: DeskCitation[] = [];

  const selection = (
    input.selection ||
    (typeof window !== "undefined" ? getBridgeStructuredHint() || getBridgePlainText() : "") ||
    ""
  ).trim();
  if (selection) {
    out.push({
      fileId: input.openFileId ?? null,
      fileName: input.openFileName || "Đoạn đang chọn",
      snippet: snippetAround(selection, query || selection.slice(0, 24), 220),
      score: 100,
    });
  }

  if (typeof window === "undefined") return out.slice(0, limit);

  try {
    const desk = loadDesk();
    const searchable = desk.files.map((f) => ({
      id: f.id,
      name: f.name,
      kind: f.kind,
      tag: f.tag,
      notes: f.notes,
      content: f.content ? stripHtml(f.content) : undefined,
    }));

    const tokens = query
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((t) => t.length >= 2)
      .slice(0, 6);

    let candidates = query
      ? filterDeskFilesByQuery(searchable, query)
      : searchable.filter((f) => f.id === input.openFileId);

    if (query && candidates.length < 2 && tokens.length) {
      const seen = new Set(candidates.map((c) => c.id));
      for (const t of tokens) {
        for (const f of filterDeskFilesByQuery(searchable, t)) {
          if (!seen.has(f.id)) {
            seen.add(f.id);
            candidates.push(f);
          }
        }
      }
    }

    if (!candidates.length && input.openFileId) {
      const open = searchable.find((f) => f.id === input.openFileId);
      if (open) candidates = [open];
    }

    const ranked: DeskCitation[] = [];
    for (const sf of candidates) {
      const full = desk.files.find((f) => f.id === sf.id);
      if (!full) continue;
      const score = scoreFile(full, query || tokens[0] || "", input.openFileId);
      const snip =
        deskSearchSnippet(sf, query || tokens[0] || "") ||
        snippetAround(fileBlob(full), query || tokens[0] || "", 160);
      if (!snip && full.id !== input.openFileId) continue;
      ranked.push({
        fileId: full.id,
        fileName: full.name,
        snippet: snip || snippetAround(fileBlob(full), "", 120) || full.name,
        score,
      });
    }
    ranked.sort((a, b) => b.score - a.score);

    for (const hit of ranked) {
      if (out.some((c) => c.fileId === hit.fileId && c.snippet === hit.snippet)) continue;
      out.push(hit);
      if (out.length >= limit) break;
    }
  } catch {
    /* keep selection-only */
  }

  return out.slice(0, limit);
}
