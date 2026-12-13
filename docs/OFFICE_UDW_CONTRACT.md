# Unified Document Workspace — Contract

**Status:** Shipped (BetterOffice path; flag default **on**)  
**Research:** [OFFICE_ECOSYSTEM_RESEARCH.md](./OFFICE_ECOSYSTEM_RESEARCH.md)

## Feature flag

| Key | Storage | Default |
|-----|---------|---------|
| `studydesk.officeEngines` | `localStorage` (`STORAGE_KEYS.officeEngines`) | on (missing / `"1"`); only `"0"` disables |

When **on** (default): new/open OOXML uses BetterOffice for `doc` (docx bytes), `sheet`, `slides`; TipTap notes + PDF.js unchanged.  
When **off**: TipTap for `note`/`doc`, PDF.js for `pdf` — escape hatch for weak devices.

## DeskFileKind

```ts
type DeskFileKind = "pdf" | "note" | "audio" | "image" | "doc" | "sheet" | "slides";
```

| Kind | Engine (flag on) | Blob |
|------|------------------|------|
| `note` | TipTap | HTML/MD/plain `content` |
| `doc` | BetterOffice DOCX (new uploads) · TipTap legacy HTML docs | `dataUrl` bytes preferred |
| `sheet` | BetterOffice XLSX | `dataUrl` xlsx bytes |
| `slides` | BetterOffice PPTX | `dataUrl` pptx bytes |
| `pdf` | PDF.js | `dataUrl` + `pdfAnnotations` |
| `image` / `audio` | existing | `dataUrl` |

## ContentBridge

```ts
type DeskContentBridge = {
  getSelection(): string;
  getPlainText(): string;
  /** Optional sheet range as TSV/CSV */
  getStructuredHint(): string | null;
  setSelection(text: string): void;
  subscribe(listener: () => void): () => void;
};
```

Companion reads selection + plain/structured via bridge; retrieve may include open file extracts.

## Adapters

All BetterOffice usage lives under `src/lib/desk-office/*` with pinned npm versions. Dynamic `import()` client-only.
