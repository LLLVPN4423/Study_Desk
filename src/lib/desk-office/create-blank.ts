import { defaultTagForKind, type DeskFile, type DeskFileKind } from "@/lib/desk-store";
import { MIME, uint8ArrayToDataUrl } from "./bytes";

const TEMPLATE: Record<"doc" | "sheet" | "slides", { path: string; mime: string; ext: string }> = {
  doc: {
    path: "/office-templates/blank.docx",
    mime: MIME.docx,
    ext: ".docx",
  },
  sheet: {
    path: "/office-templates/blank.xlsx",
    mime: MIME.xlsx,
    ext: ".xlsx",
  },
  slides: {
    path: "/office-templates/blank.pptx",
    mime: MIME.pptx,
    ext: ".pptx",
  },
};

function withExt(name: string, ext: string) {
  const base = name.replace(/\.[^.]+$/, "").trim() || "Untitled";
  return `${base}${ext}`;
}

/** Fetch public blank OOXML and wrap as a DeskFile (client-only). */
export async function createOfficeBlankFile(input: {
  kind: "doc" | "sheet" | "slides";
  name?: string;
  folderId?: string | null;
}): Promise<DeskFile> {
  const meta = TEMPLATE[input.kind];
  const res = await fetch(meta.path);
  if (!res.ok) throw new Error(`Missing template ${meta.path}`);
  const buf = new Uint8Array(await res.arrayBuffer());
  const dataUrl = uint8ArrayToDataUrl(buf, meta.mime);
  const labels: Record<typeof input.kind, string> = {
    doc: "Document.docx",
    sheet: "Sheet.xlsx",
    slides: "Slides.pptx",
  };
  const name = withExt(input.name?.trim() || labels[input.kind], meta.ext);
  const kind: DeskFileKind = input.kind;
  return {
    id: crypto.randomUUID(),
    name,
    kind,
    size: buf.byteLength,
    tag: defaultTagForKind(kind),
    folderId: input.folderId ?? null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    dataUrl,
    sourceDataUrl: dataUrl,
    notes: "",
  };
}
