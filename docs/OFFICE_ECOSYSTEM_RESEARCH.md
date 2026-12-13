# Study Desk — Free & Unified Office Ecosystem Research

**Type:** Research / audit / select only (no editor swap, no schema change, no commit/deploy).  
**Date:** 2026-12-13  
**Live constraints (verified from repo):** Next.js 16 App Router · local-first `localStorage` + IndexedDB · optional Vercel Hobby · TipTap notes · PDF.js · Companion (Offline/Auto/Cloud; WebLLM removed) · no Neon/Better Auth yet · session = local JSON (no real multi-tenant server).

**Evidence legend used below**

| Tag | Meaning |
|-----|---------|
| **Verified** | Confirmed in Study Desk source and/or official license/docs cited here |
| **Documented** | Stated in upstream docs/README; not integration-tested in this repo |
| **Unverified** | Claim exists; not confirmed against source/license in this pass |
| **Does not meet** | Fails a mandatory Free Forever / Vercel / local-first / AGPL-risk criterion for *core* product path |

---

## A. Current System Audit

### A.1 Architecture (Verified)

| Layer | Reality |
|-------|---------|
| Frontend | Next.js 16 + React client components; Desk UI in `DeskStudio.tsx`, overview `desk/page.tsx` |
| Backend | Almost none for documents. Optional Route Handlers only for Companion AI (`/api/companion/*`). No document WOPI/server |
| Auth | `src/lib/session.ts` — localStorage session `{id,name,email,plan}`; **no** server user isolation, no per-account cloud files |
| Storage | Metadata: `studydesk.desk` in localStorage. Blobs: IndexedDB `study-desk-blobs`. Optional FS Access handles in `study-desk-handles` (Ctrl+S overwrite). Backup v2 packs LS + IDB blobs |
| Deployment | Static/serverless Next on Vercel Hobby — **no** always-on Document Server, no GPU, no Docker sidecar by default |

### A.2 File model & formats (Verified)

`DeskFileKind` = `pdf | note | audio | image | doc` (`desk-store.ts`).

Accept list (`desk-formats.ts`): PDF, TXT/MD/CSV/JSON/HTML/RTF, DOC/DOCX, images; audio via separate music accept. **No** XLSX/PPTX/ODS/ODP as first-class kinds.

| Kind | Editor today | Persistence |
|------|--------------|-------------|
| `note` | TipTap rich text / MD / plain | `content` → IDB content blob |
| `doc` | TipTap (HTML approximation of Word) + docx write-back helpers | IDB + optional disk handle |
| `pdf` | `StudioPdfViewer` (PDF.js) + annotations blob | `dataUrl` + `pdfAnnotations` |
| `image` | View | blob |
| `audio` | Howler dock | blob |

**Gaps (Verified):** No spreadsheet editor; no presentation editor; DOC/DOCX fidelity limited (TipTap ≠ Word layout); CSV treated as plain text; ODF unsupported; no unified “Office” chrome (each kind branches UI in Studio).

### A.3 Autosave / versioning (Verified)

- Studio: explicit save / Ctrl+S / leave-page prompt for note/doc/pdf.  
- No document CRDT version history product feature.  
- Backup/restore v2 is the durability story across devices (manual export).

### A.4 Study Companion ↔ documents (Verified)

- Context: open file id/name, selection string, Learn track stats (`buildStudyContext`).  
- Retrieve: keyword over note/doc HTML text + selection (`retrieve.ts`) — **not** PDF text layer, **not** spreadsheet cells, **not** slide shapes.  
- Chat: Offline deterministic + optional server/BYOK; grounded on selection + snippets.

**Implication:** Any Office upgrade must expose a **stable content bridge** (selection text, plain extract, optional structured export) into Companion — engines alone are not enough.

### A.5 Reusable assets (do not throw away)

- Desk folder/file/task/focus shell + Premium Library UI.  
- TipTap stack for lightweight notes / MD.  
- PDF.js pipeline + annotation storage pattern.  
- IDB blob keys + backup integrity gates.  
- CompanionHost drawer + selection → card/cloze.  
- `desk-search` / integrity / provenance patterns.

### A.6 Root UX problem (product)

Different formats ⇒ different tools/UI ⇒ fragmented mental model. Fix must be **architectural**: one Document Workspace shell + pluggable engines, not three separate apps.

---

## B. Open-source Ecosystem Research

Candidates researched beyond the starter list. Focus: license reality, free core vs premium lock, embed vs server.

### B.1 Embeddable / browser-local (preferred class for Study Desk)

| Project | GitHub / site | License | Free core reality | Maturity | Notes |
|---------|---------------|---------|-------------------|----------|-------|
| **BetterOffice** | [openooxml/betteroffice](https://github.com/openooxml/betteroffice) · betteroffice.dev | Apache-2.0 **Verified** | DOCX+XLSX+PPTX React/WASM editors on npm; no Document Server **Documented** | ~0.6.x, ~400★ — young **Documented** | Strongest *Apache* fit for “one suite, three formats” in-tab |
| **Univer** | [dream-num/univer](https://github.com/dream-num/univer) | Apache-2.0 core **Verified**; commercial SDK separate **Verified** | Sheets+Docs basics free; **charts, XLSX/DOCX/PPTX conversion, collab, full Slides = paid** ($99+/mo) **Verified** (univer.ai/about, pricing) | Very active (~32k★) | Excellent sheet *editing* OSS; **fails Free Forever for full Office I/O + slides** |
| **FortuneSheet** | [ruilisi/fortune-sheet](https://github.com/ruilisi/fortune-sheet) | MIT **Documented** | Spreadsheet UI only | Moderate; slower than Univer | Sheets-only; no suite |
| **Casual OpenDoc / OpenCalc** | [CasualOffice/opendoc](https://github.com/CasualOffice/opendoc) | Apache-2.0 **Documented** | DOCX/ODT WASM editor claimed; npm `next` pre-release only **Documented** | Pre-release | Watchlist; not stable enough as primary |
| **Casual Docs/Sheets** | casualoffice.org | Apache-2.0 + MIT pieces **Documented** | Self-host Docker collab for docs/sheets | Separate apps | Good sister projects; still not one embed SDK for Desk |
| **Pli** | [MaisonDeCode/pli.dev](https://github.com/MaisonDeCode/pli.dev) | Apache-2.0 **Documented** | Docs/Sheets/Decks/PDF SDK marketing | Repo extremely new (~1★) | **High risk** — do not bet product on it yet |
| **TipTap** (current) | tiptap.dev | MIT (core) **Verified** in use | Notes/MD/HTML | Shipped | Keep for lightweight notes |
| **PDF.js** (current) | mozilla/pdf.js | Apache-2.0 **Verified** | View/text/search; forms/annotations with work | Shipped | Keep & deepen for PDF |
| **ZetaOffice / zetajs** | [allotropia/zetajs](https://github.com/allotropia/zetajs) · zetaoffice.net | MIT wrapper; LO payload MPL/LGPL **Documented** | Full LO in browser via WASM | Heavy ~tens of MB | Local fidelity high; UX “desktop LO in canvas”; CDN/self-host WASM |
| **eze-paz/libreoffice-wasm** | GitHub | MIT glue + LO MPL **Documented** | Convert + experimental live editor | Experimental | Conversion sidecar candidate |
| **BlockSuite / AFFiNE** | toeverything | MIT CE **Documented** | Docs+canvas+DB blocks | Large | Knowledge workspace, **not** OOXML Office |

### B.2 Server / WOPI suites (fidelity high, infra heavy)

| Project | License | Free reality | Infra | Fit |
|---------|---------|--------------|-------|-----|
| **ONLYOFFICE Docs Community** | AGPLv3 **Verified** | Editors free to self-host; integrating as SaaS may force source disclosure / commercial license **Verified** (helpcenter Community FAQ); branding retained; no white-label | Docker Document Server ~2–4GB RAM **Documented** | **Does not meet** Vercel Hobby as *core*; AGPL risk for proprietary Next SaaS |
| **ranuts/document** | AGPL-3.0 **Verified** | Local-first OnlyOffice-derived WASM workspace (docx/xlsx/pptx/pdf) **Documented** | Browser/static/Docker; based on sdkjs | Feature-rich **Documented**; **AGPL** same class of legal friction for closed-source embed |
| **Collabora Online / CODE** | Source mostly MPL-2.0 **Documented**; CODE binaries/trademark nuanced **Documented** | CODE free but “not recommended for production”; Home Mode can cap 20 conn / 10 docs **Documented** | Linux/Docker WOPI server | **Does not meet** Vercel-only; optional external host later |
| **CryptPad** | AGPL **Documented** | E2EE collab suite | Own server | Privacy-first; weaker Office fidelity; wrong product shape |
| **Diwan** | MIT/Apache **Documented** | Docs/sheets/slides + Go binary | Self-host binary | Not a React embed SDK |

### B.3 Explicit rejects for *mandatory* Free Forever core

| Candidate | Why |
|-----------|-----|
| Univer as full Office | Core free ≠ XLSX round-trip + charts + slides production (**Verified** commercial boundary) |
| OnlyOffice / Collabora as default path | Requires always-on server; not Vercel Hobby; AGPL/CODE production caveats |
| Any SaaS Office API | Paid / keys / vendor lock — against mandate |
| Luckysheet | Archived; upstream points to Univer |

---

## C. Technical Compatibility with Study Desk

### C.1 Integration checklist

| Question | BetterOffice | Univer OSS | OnlyOffice CE / ranuts | Collabora CODE | LO WASM (zetajs) | TipTap+PDF.js (now) |
|----------|--------------|------------|------------------------|----------------|------------------|---------------------|
| Embed in Next/React without iframe? | **Documented** yes (React pkgs) | **Documented** yes | OO: iframe+WOPI; ranuts: iframe API **Documented** | iframe+WOPI | canvas/embed **Documented** | **Verified** yes |
| Needs always-on document server? | No **Documented** | No for OSS editor | Yes (OO server) / No (ranuts WASM) | Yes | No | No |
| Works on Vercel Hobby? | **Documented** client WASM | Client yes | Server **Does not meet**; ranuts static maybe | **Does not meet** | Client heavy yes | **Verified** yes |
| Save into IDB / Desk blobs? | App owns bytes (`onSave` buffer) **Documented** | App owns snapshot JSON; XLSX I/O paid | Via WOPI or host storage | WOPI | Save bytes **Documented** | **Verified** |
| Multi-account / ACL? | App responsibility | App | Server auth | Server auth | App | Local session only **Verified** |
| Companion bridge? | Headless/agent APIs + text extract **Documented**; need adapter | Facade API **Documented** | Possible via export/selection; AGPL | WOPI getFile | UNO read **Documented** | Selection + keyword **Verified** |
| Desktop + mobile web? | Browser WASM — mobile **Unverified** perf | Mobile fragile **Documented** history | Mobile web limited on Community **Documented** | Server-rendered | Heavy on mobile | OK for notes/PDF |
| Offline? | After WASM cached **Documented** | After bundle load | ranuts PWA **Documented**; OO needs server | Needs server | After WASM cache | **Verified** |
| Bundle / RAM cost | WASM per editor — size **Unverified** exact | Large plugin graph | Large | Server RAM | **~50–80MB** WASM **Documented** | Modest |

### C.2 Auth & multi-user truth

Study Desk today is **single-browser local-first**. Multi-account isolation is **not** a current storage property. Choosing OnlyOffice/Collabora “for multi-user” does not magically add Auth — you’d need Neon/Better Auth + object storage first (deferred). Prefer engines that treat the app as storage owner.

### C.3 Companion integration model (architecture, not vendor AI)

Required host contract (proposed):

```text
DeskWorkspace
  ├─ getPlainText() / getSelection()
  ├─ getStructuredHint()  // sheet range CSV, slide titles, …
  ├─ onSelectionChange → Companion
  └─ applyStudyAction(card|cloze)
```

Engines that only paint pixels without text export force OCR hacks — avoid as primary.

---

## D. Comparative Evaluation

Scores are relative to Study Desk mandates (Free Forever software · local-first · Vercel · unified UX · Companion). Scale: ● strong · ◐ partial · ○ weak/fail.

| Criterion | BetterOffice | Univer OSS | ranuts/OO WASM | OnlyOffice CE | Collabora CODE | LO WASM | TipTap+PDF only |
|-----------|--------------|------------|----------------|---------------|----------------|---------|-----------------|
| 1 Free forever (software) | ● | ◐ (suite features paid) | ● software / ◐ AGPL duty | ◐ AGPL SaaS | ◐ CODE caveats | ● (MPL redistribute) | ● |
| 2 License fit for closed Next app | ● Apache | ● Apache core | ○ AGPL risk | ○ AGPL risk | ◐ MPL source | ◐ MPL+attribution | ● |
| 3 Editor completeness (D/S/P) | ● claimed trio | ◐ D+S; P paid | ● Documented | ● | ● | ● | ○ |
| 4 OOXML fidelity | ● native OOXML **Documented** | ◐ no free conversion | ● OO lineage | ● | ● LO | ● | ○ docx approx |
| 5 Embed Next/React | ● | ● | ◐ iframe | ○ server | ○ server | ◐ heavy | ● |
| 6 Self-host / local-first | ● browser | ● browser | ● | server | server | ● browser | ● |
| 7 Offline | ● after cache | ● | ● | ○ | ○ | ● after cache | ● |
| 8 File mgmt into Desk IDB | ● host-owned | ● host-owned | ◐ | via WOPI | via WOPI | ● | ● |
| 9 Companion hook | ● + agent tools **Documented** | ● Facade | ◐ | ◐ | ◐ | ● UNO | ● selection today |
| 10 Perf / resources | ◐ WASM | ◐ | ◐ | ○ server | ○ server | ○ huge WASM | ● |
| 11 Extensibility | ● | ● plugins | ◐ | plugins | LO | UNO | TipTap ext |
| 12 Community / maturity | ○ young 0.6 | ● | ◐ | ● | ● | ◐ | ● shipped |
| 13 Zero-cost deploy (Vercel) | ● | ● OSS subset | ● static? | ○ | ○ | ● heavy | ● |
| **Unified UX potential** | ● same family UI | ◐ mixed paid | ● one workspace | ● | ● | ◐ LO chrome | ○ fragmented |

---

## E. Final Recommendation

### E.1 Best solution (chosen)

**Hybrid Unified Document Workspace (UDW) on DeskStudio + Apache local engines**

1. **Shell (must-build, Study Desk owned):** One Document Workspace chrome — open/save/export, dirty state, folder tree, Companion rail — shared for all kinds.  
2. **Engines (pluggable):**  
   - **BetterOffice** (`@betteroffice/docx|xlsx|pptx-react`) for OOXML Office trio — **primary bet** for Free Forever + embed + no server.  
   - **TipTap** retained for `note` / Markdown / quick scratch.  
   - **PDF.js** retained & deepened for PDF (search/select/annotate/forms).  
3. **Optional later sidecars (not required for MVP):** LibreOffice WASM convert for legacy DOC/XLS/PPT/ODF → OOXML/PDF; external OnlyOffice/Collabora URL as power-user “Open in…” — never the default path.

**Why this wins Free Forever:** Apache-2.0 suite editors + already-shipped TipTap/PDF.js; no $99/mo Univer conversion lock; no AGPL Document Server forcing SaaS source disclosure; fits Vercel + IDB.

**Why not a single mega-repo:** ranuts/OnlyOffice WASM is tempting as “one app” but AGPL + OnlyOffice lineage is a **legal/product risk** for a proprietary Study Desk distribution. BetterOffice is younger but license-clean.

### E.2 Backup solution

| Priority | Backup | When to switch |
|----------|--------|----------------|
| B1 | **Univer OSS Sheets** (+ TipTap docs + PDF.js) if BetterOffice XLSX proves unstable | Need rock-solid sheet formulas soon; accept no free XLSX I/O / slides |
| B2 | **ranuts/document** behind iframe + legal review | Need full OO suite UX fast and accept AGPL obligations / isolation |
| B3 | Self-hosted **OnlyOffice CE** or **Collabora** on free-tier VPS | User opts into “server Office”; Desk becomes WOPI client — **not** default |

### E.3 Trade-offs & remaining limits (honest)

| Limit | Status |
|-------|--------|
| BetterOffice maturity (0.6.x API churn) | **Documented** — mitigate with adapter layer + pinned versions |
| Mobile WASM perf | **Unverified** — Lite mode / open-as-view |
| ODT/ODS/ODP native edit | Deferred; convert sidecar |
| True Word page fidelity vs TipTap notes | Split: TipTap = notes; BetterOffice = real DOCX |
| Multi-user realtime | Out of scope until Auth + storage backend |
| “LibreOffice complete desktop clone” | Not the goal; UDW + engines is |

### E.4 Combination vs frankenstein

Engines differ; **UX must not**. Rule: one shell, one file record, one save pipeline, one Companion bridge. Users never “launch Excel app” — they open a Desk file whose `kind` selects an engine panel inside the same Studio.

---

## F. Proposed Architecture — Unified Office Workspace

```text
┌─────────────────────────────────────────────────────────────┐
│ Desk (folders / search / tasks)                             │
│  └─ DeskStudio = Unified Document Workspace                 │
│       ├─ Chrome: Open · Save · Export · Dirty · Companion   │
│       ├─ EngineHost (by DeskFile.kind / mime)               │
│       │    ├─ note  → TipTapPanel                           │
│       │    ├─ docx  → BetterOffice DocxPanel                │
│       │    ├─ xlsx  → BetterOffice XlsxPanel                │
│       │    ├─ pptx  → BetterOffice PptxPanel                │
│       │    ├─ pdf   → PdfJsPanel                            │
│       │    └─ image/audio → existing viewers                │
│       └─ ContentBridge → Companion (selection, plain, CSV)  │
└─────────────────────────────────────────────────────────────┘
         │ save bytes / JSON
         ▼
   IndexedDB blobs + localStorage metadata (+ optional FS handle)
         │ backup v2
         ▼
   User download / restore
```

**Auth:** unchanged local session until Neon/Better Auth. Files remain device-local.  
**Companion:** Offline/Auto/Cloud unchanged; richer `retrieve` once bridge extracts PDF text / sheet ranges.  
**Deployment:** still Next on Vercel; WASM assets via npm/`public` cache.

**Data flow open file:** detect kind → load IDB bytes → mount engine → onSave → `putDeskBlob` → metadata.  
**Data flow Companion:** selection event → bridge → `runCompanionChat` / Assist.

---

## G. Zero-cost Deployment Plan

| Piece | Where it runs | Software $ | Infra $ |
|-------|---------------|------------|---------|
| Next app + TipTap + PDF.js + Companion Offline | Browser + Vercel Hobby | $0 | $0 Hobby |
| BetterOffice WASM editors | Browser (download once, cache) | $0 Apache | bandwidth only |
| Companion Auto/Cloud | Optional free Gemini/Groq/OpenRouter keys (env/BYOK) | $0 software; quota limits | Vercel function invocations |
| OnlyOffice/Collabora | **Not** on Vercel Hobby | $0 CE/CODE software | **Paid or self-owned VPS** RAM |
| LO WASM convert | Browser optional | $0 | large asset host (same origin) |

**Cost clarity:** “Free Forever” here means **no vendor Office license**. Hosting, domain, and free-API quotas are separate (already true for Companion).

**Limits of zero-cost path:** browser storage quotas; WASM download size; free LLM rate limits; no SLA on young BetterOffice; no enterprise multi-tenant ACL until you add backend.

---

## H. Implementation Roadmap (future work — not started)

Research-only now; suggested phases when product owner green-lights:

### Phase 0 — Contract (1–2 days)

- Spec `DeskFileKind` extensions: `sheet`, `slides` (or mime-driven).  
- Spec `ContentBridge` API + Companion retrieve upgrades.  
- Pin BetterOffice versions; spike **isolated** sandbox app (outside main tree) — open/save DOCX+XLSX+PPTX bytes.

### Phase 1 — Unified chrome (low risk)

- Extract Studio chrome (save/dirty/Companion) from kind-specific panes.  
- Keep TipTap/PDF behavior bit-identical. **No data migration.**

### Phase 2 — DOCX via BetterOffice

- New/open `.docx` → BetterOffice; migrate `doc` path carefully ( TipTap HTML docs remain).  
- Wire Companion selection from engine.

### Phase 3 — XLSX + CSV

- Sheet kind; CSV import to sheet or simple grid.  
- Companion: selected range → CSV snippet for explain/flashcards.

### Phase 4 — PPTX

- Slides kind; present mode; Companion: slide title/body extract.

### Phase 5 — PDF deepen

- Text layer search/select → Companion; annotation UX polish; optional form fill.

### Phase 6 — Conversion sidecar (optional)

- LO WASM or serverless convert for legacy DOC/XLS/PPT/ODF → OOXML/PDF.  
- Or “Open in external OnlyOffice” link for power users.

### Risk controls

- Feature-flag engines; never delete TipTap/PDF paths in first releases.  
- Pin npm versions; adapter isolates API churn.  
- Legal review before any AGPL iframe (ranuts/OnlyOffice).  
- Measure WASM size on weak devices; Lite = view-only.

---

## Decision summary (one screen)

| Ask | Answer |
|-----|--------|
| Best Free Forever path on **this** codebase? | **UDW shell + BetterOffice (DOCX/XLSX/PPTX) + TipTap notes + PDF.js** |
| Best backup? | Univer Sheets OSS subset · or AGPL WASM suite after legal review · or self-hosted OO/Collabora later |
| Single engine for everything? | Not required — **unified shell** is mandatory; engines may differ |
| Fit Vercel + local-first? | Yes for primary path; No for OnlyOffice/Collabora as default |
| Companion? | Host ContentBridge; do not wait for vendor “AI Office” |
| Do now? | Research complete — **no code/schema/deploy changes** per brief |

---

## Sources (primary)

- Study Desk: `CONTEXT.md`, `desk-store.ts`, `desk-formats.ts`, `DeskStudio.tsx`, `session.ts`, `ai/retrieve.ts`, `docs/DATA_MODEL_MAP.md`  
- [Univer about / pricing](https://univer.ai/about/) — OSS vs commercial boundaries  
- [ONLYOFFICE Community licensing FAQ](https://helpcenter.onlyoffice.com/docs/installation/community/faq) — AGPL SaaS implications  
- [openooxml/betteroffice](https://github.com/openooxml/betteroffice) LICENSE Apache-2.0 · docs.betteroffice.dev  
- [ranuts/document](https://github.com/ranuts/document) AGPL-3.0 · OnlyOffice-derived  
- Collabora CODE forum/FAQ — production vs CODE; Home Mode limits  
- [allotropia/zetajs](https://github.com/allotropia/zetajs) · CasualOffice/opendoc READMEs  

*End of research report. Implementation requires an explicit product go-ahead.*
