/**
 * Slice 2B–2D + Phase 5 + Skills library helpers: optional flashcard provenance
 * (pure; Node-smoke friendly).
 *
 * Anchors are quote-based (and optional PDF page). Exact TipTap/PDF character
 * offsets are intentionally not required — editors reflow and PDF text layers vary.
 * Culture cards use origin + cultureItemId — never a fake Desk sourceFileId.
 * Library cards use origin + libraryId + libraryItemId — never a fake Desk id.
 */

export type SourceAnchorKind = "selection" | "notes" | "pdf-quote" | "pdf-page";

export type SourceAnchor = {
  kind: SourceAnchorKind;
  /** Short excerpt used for display and best-effort re-find in the source. */
  quote?: string;
  /** 1-based PDF page when known; omitted when unknown. */
  page?: number;
};

export type CardProvenance = {
  origin?: "curriculum" | "manual" | "desk" | "culture" | "library";
  sourceFileId?: string;
  sourceAnchor?: SourceAnchor;
  /** Japan heritage seed id when origin is culture. */
  cultureItemId?: number;
  /** Skills library pack id when origin is library. */
  libraryId?: string;
  /** Stable unit or card id within the library pack. */
  libraryItemId?: string;
};

const QUOTE_MAX = 280;
const LIBRARY_ID_MAX = 64;
const LIBRARY_ITEM_ID_MAX = 96;

export function normalizeQuote(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const t = raw.replace(/\s+/g, " ").trim();
  if (!t) return undefined;
  return t.length > QUOTE_MAX ? `${t.slice(0, QUOTE_MAX)}…` : t;
}

export function normalizeCultureItemId(raw: unknown): number | undefined {
  if (typeof raw === "number" && Number.isFinite(raw) && raw >= 1) {
    return Math.floor(raw);
  }
  if (typeof raw === "string" && /^\d+$/.test(raw.trim())) {
    const n = Number(raw.trim());
    if (n >= 1) return n;
  }
  return undefined;
}

export function normalizeLibraryId(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const t = raw.trim().toLowerCase();
  if (!t || t.length > LIBRARY_ID_MAX) return undefined;
  if (!/^[a-z][a-z0-9-]*$/.test(t)) return undefined;
  return t;
}

export function normalizeLibraryItemId(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const t = raw.trim();
  if (!t || t.length > LIBRARY_ITEM_ID_MAX) return undefined;
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._:-]*$/.test(t)) return undefined;
  return t;
}

export function normalizeSourceAnchor(raw: unknown): SourceAnchor | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const o = raw as Record<string, unknown>;
  const kind = o.kind;
  if (
    kind !== "selection" &&
    kind !== "notes" &&
    kind !== "pdf-quote" &&
    kind !== "pdf-page"
  ) {
    return undefined;
  }
  const quote = normalizeQuote(o.quote);
  const page =
    typeof o.page === "number" && Number.isFinite(o.page) && o.page >= 1
      ? Math.floor(o.page)
      : undefined;
  if (!quote && page === undefined) return undefined;
  return { kind, quote, page };
}

export function pickProvenanceFields(
  card: CardProvenance,
): CardProvenance {
  const out: CardProvenance = {};
  if (
    card.origin === "curriculum" ||
    card.origin === "manual" ||
    card.origin === "desk" ||
    card.origin === "culture" ||
    card.origin === "library"
  ) {
    out.origin = card.origin;
  }
  const cultureItemId = normalizeCultureItemId(card.cultureItemId);
  if (cultureItemId !== undefined) {
    out.cultureItemId = cultureItemId;
    if (!out.origin) out.origin = "culture";
  }
  const libraryId = normalizeLibraryId(card.libraryId);
  const libraryItemId = normalizeLibraryItemId(card.libraryItemId);
  if (libraryId !== undefined && libraryItemId !== undefined) {
    out.libraryId = libraryId;
    out.libraryItemId = libraryItemId;
    if (!out.origin) out.origin = "library";
  }

  const sealed =
    out.origin === "culture" || out.origin === "library";
  // Culture / library cards must not invent a Desk file id.
  if (!sealed) {
    if (typeof card.sourceFileId === "string" && card.sourceFileId.trim()) {
      out.sourceFileId = card.sourceFileId.trim();
    }
    const anchor = normalizeSourceAnchor(card.sourceAnchor);
    if (anchor) out.sourceAnchor = anchor;
  } else {
    const quote = normalizeQuote(card.sourceAnchor?.quote);
    if (quote) {
      out.sourceAnchor = { kind: "notes", quote };
    }
  }
  return out;
}

/** Same track + normalized word + same sourceFileId (both missing counts as same). */
export function isDuplicateDeskCard(
  existing: Array<{ sourceId?: string; word?: string; sourceFileId?: string }>,
  word: string,
  sourceFileId?: string,
): boolean {
  const w = word.trim().toLowerCase();
  if (!w) return false;
  const fid = sourceFileId?.trim() || undefined;
  return existing.some((c) => {
    if (!c.sourceId || !String(c.sourceId).startsWith("manual-")) return false;
    if ((c.word || "").trim().toLowerCase() !== w) return false;
    const other = c.sourceFileId?.trim() || undefined;
    return other === fid;
  });
}

/** Duplicate culture card: same word + same cultureItemId. */
export function isDuplicateCultureCard(
  existing: Array<{
    sourceId?: string;
    word?: string;
    origin?: string;
    cultureItemId?: number;
  }>,
  word: string,
  cultureItemId: number,
): boolean {
  const w = word.trim().toLowerCase();
  if (!w) return false;
  const cid = normalizeCultureItemId(cultureItemId);
  if (cid === undefined) return false;
  return existing.some((c) => {
    if (!c.sourceId || !String(c.sourceId).startsWith("manual-")) return false;
    if (c.origin !== "culture" && normalizeCultureItemId(c.cultureItemId) === undefined) {
      return false;
    }
    if ((c.word || "").trim().toLowerCase() !== w) return false;
    return normalizeCultureItemId(c.cultureItemId) === cid;
  });
}

/** Duplicate library card: same word + same libraryId + libraryItemId. */
export function isDuplicateLibraryCard(
  existing: Array<{
    sourceId?: string;
    word?: string;
    origin?: string;
    libraryId?: string;
    libraryItemId?: string;
  }>,
  word: string,
  libraryId: string,
  libraryItemId: string,
): boolean {
  const w = word.trim().toLowerCase();
  if (!w) return false;
  const lid = normalizeLibraryId(libraryId);
  const item = normalizeLibraryItemId(libraryItemId);
  if (lid === undefined || item === undefined) return false;
  return existing.some((c) => {
    if (!c.sourceId || !String(c.sourceId).startsWith("manual-")) return false;
    if (c.origin !== "library") return false;
    if ((c.word || "").trim().toLowerCase() !== w) return false;
    return (
      normalizeLibraryId(c.libraryId) === lid &&
      normalizeLibraryItemId(c.libraryItemId) === item
    );
  });
}

export type DeskFileRef = { id: string; name?: string };

export type ResolveSourceResult =
  | {
      ok: true;
      href: string;
      fileId: string;
      fileName: string;
      quote?: string;
      page?: number;
      kind?: "desk" | "culture" | "library";
      cultureItemId?: number;
      libraryId?: string;
      libraryItemId?: string;
    }
  | {
      ok: false;
      reason: "missing_provenance" | "file_missing";
      message: string;
      quote?: string;
    };

/** Build /desk?open=…, /culture?item=…, or /learn/library/… when resolvable. */
export function resolveCardSourceLink(
  card: CardProvenance & { word?: string },
  files: DeskFileRef[],
  opts?: { cultureTitle?: string; libraryTitle?: string },
): ResolveSourceResult {
  const libraryId = normalizeLibraryId(card.libraryId);
  const libraryItemId = normalizeLibraryItemId(card.libraryItemId);
  if (card.origin === "library" || (libraryId && libraryItemId)) {
    if (libraryId === undefined || libraryItemId === undefined) {
      return {
        ok: false,
        reason: "missing_provenance",
        message: "Thẻ thư viện thiếu mã bài nguồn.",
      };
    }
    const title =
      opts?.libraryTitle?.trim() ||
      card.sourceAnchor?.quote ||
      card.word ||
      libraryItemId;
    const unitId = libraryItemId.includes(":")
      ? libraryItemId.split(":")[0]
      : libraryItemId;
    return {
      ok: true,
      kind: "library",
      href: `/learn/library/${libraryId}/${unitId}`,
      fileId: `library:${libraryId}:${libraryItemId}`,
      fileName: title,
      libraryId,
      libraryItemId,
      quote: card.sourceAnchor?.quote,
    };
  }

  const cultureItemId = normalizeCultureItemId(card.cultureItemId);
  if (card.origin === "culture" || cultureItemId !== undefined) {
    if (cultureItemId === undefined) {
      return {
        ok: false,
        reason: "missing_provenance",
        message: "Thẻ văn hóa thiếu mã di sản nguồn.",
      };
    }
    const title =
      opts?.cultureTitle?.trim() ||
      card.sourceAnchor?.quote ||
      card.word ||
      `Di sản #${cultureItemId}`;
    return {
      ok: true,
      kind: "culture",
      href: `/culture?item=${cultureItemId}`,
      fileId: `culture:${cultureItemId}`,
      fileName: title,
      cultureItemId,
      quote: card.sourceAnchor?.quote,
    };
  }

  const fileId = card.sourceFileId?.trim();
  const anchor = normalizeSourceAnchor(card.sourceAnchor);
  const quote = anchor?.quote;
  if (!fileId) {
    return {
      ok: false,
      reason: "missing_provenance",
      message: "Thẻ này không gắn tài liệu nguồn.",
      quote,
    };
  }
  const file = files.find((f) => f.id === fileId);
  if (!file) {
    return {
      ok: false,
      reason: "file_missing",
      message: quote
        ? `Tài liệu nguồn đã xóa hoặc không còn trên bàn. Trích dẫn: “${quote}”`
        : "Tài liệu nguồn đã xóa hoặc không còn trên bàn.",
      quote,
    };
  }
  const params = new URLSearchParams();
  params.set("open", fileId);
  if (quote) params.set("highlight", quote.slice(0, 120));
  if (anchor?.page) params.set("page", String(anchor.page));
  return {
    ok: true,
    kind: "desk",
    href: `/desk?${params.toString()}`,
    fileId,
    fileName: file.name || fileId,
    quote,
    page: anchor?.page,
  };
}
