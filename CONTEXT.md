# Study Desk — Agent Context (living)

**Purpose:** Short project brain for Cursor agents. Read this **before** exploring the tree. Append every meaningful change to **Changelog** (newest first). Prefer this file + linked docs over re-scanning the whole repo.

**Last updated:** 2026-12-17 (Skills content rebuild, viết tay + lint)
**HEAD at last note:** `2b16398`

---

## Agent protocol (mandatory)

1. **Start:** Read this file (and only then open other files as needed).
2. **Scope:** Do not expand into deferred features (tutor/DeepTutor merge, LiveKit realtime, full ESLint zero, Phase 7+) unless the user explicitly asks.
3. **Safety:** Never `git add .`. Preserve `.commit-wip/`, `public/tmp/`, `tmp/`, `src/data/gloss-vi-en.json.bak`, `src/data/gloss-vi-en.json.tmp`. Do not commit secrets.
4. **Next.js:** This app uses Next 16 with breaking APIs — check `node_modules/next/dist/docs/` and root `AGENTS.md` (Next-generated) before inventing APIs.
5. **Finish every task:** Append a Changelog entry (date, summary, files, gates if run, commit hash if any). Update **Last updated** / **HEAD** lines above when you commit.

---

## Product (one screen)

Personal study **web app** (Premium Digital Library UI — Ivory Library / Midnight Archive): Desk (files/PDF/notes/audio) + Learn (JP OpenJLPT / EN CEFR-J / **ZH HSK 3.0**) with placement → lessons → FSRS review → mocks; Culture Japan + **China** heritage → flashcards; Settings backup v2; Rooms = Meet/Zoom URL (LiveKit stub only).

- **Local-first:** `localStorage` + IndexedDB blobs; optional Vercel deploy.
- **Not:** official JLPT/IELTS; not paid cloud AI tutor; not multi-subject PKM yet.
- **AI (Companion hybrid chat):** Offline coach + chat (track-aware FSRS/Desk); optional server free env (`/api/companion/*`); BYOK; **WebLLM/WebGPU removed**; modes Auto/Offline/Cloud; Lite density.
- **Vision (aspirational):** Personal Adaptive Learning Workspace — knowledge + adaptive path + local AI companions; Study Desk is the language+desk MVP slice.

**Live:** https://study-desk-livid.vercel.app · **Repo:** https://github.com/LLLVPN4423/Study_Desk

---

## Stack map

| Layer | Location |
|-------|----------|
| App Router pages | `src/app/**` |
| UI shell / studio | `src/components/**` (esp. `DeskStudio.tsx`) |
| Desk + blobs | `src/lib/desk-store.ts`, `desk-blobs.ts`, `desk-integrity.ts` |
| Office UDW (flag) | `src/lib/desk-office/*`, `docs/OFFICE_UDW_CONTRACT.md` — BetterOffice DOCX/XLSX/PPTX |
| Backup / restore | `src/lib/backup.ts`, `backup-format.ts`, `restore-v2-core.ts` |
| Learn / FSRS / queue | `src/lib/learn-store*.ts`, `fsrs.ts`, `study-queue.ts`, `card-provenance.ts` |
| Study Companion (AI) | `src/lib/ai/*`, `StudyAssistPanel.tsx`, `CompanionChatPanel.tsx` — coach + hybrid chat |
| Seeds | `src/data/*` (lazy via `vocab-seeds.ts`) |
| i18n | `src/lib/i18n.tsx` |
| E2E | `e2e/*`, `playwright.config.ts` |
| Deep docs | `docs/DATA_MODEL_MAP.md`, `BACKUP_FORMAT.md`, `IMPLEMENTATION_ROADMAP.md`, `TESTING_CHECKLIST.md` |

**Storage keys:** `studydesk.session|desk|learn|theme|wallpaper|tourDone` · IDB `study-desk-blobs` / `study-desk-handles`.

---

## Phase status (pack 0–6)

| Phase | Theme | Status |
|-------|--------|--------|
| 0 | Audit / roadmap | Done (docs) |
| 1 | Desk recovery, backup blobs, open fallback | Shipped |
| 2 | Document → flashcard + provenance + Review source | Shipped |
| 3 | Epoch restore, week quality, Inkbar Map polyfill | Shipped |
| 4 | Integrity, orphan GC, restore rollback, export gate, async delete | Shipped (`9726d92` w/ 5) |
| 5 | Culture → card `origin: culture` + `cultureItemId` | Shipped |
| 6 | Playwright smoke + axe serious/critical; Rooms LiveKit dead control; clock contrast | Shipped (`ce89a18`) |

**Deferred / backlog:** EN gloss/license matrix, Rooms LiveKit realtime, Neon/Better Auth, Ollama optional, full ESLint cleanup (~42 errors / many warnings baseline).

**Shipped local UX (no backend):** Desk search (name/notes/content), Learn “Today” panel, Error notebook (`/learn/errors`), Skills libraries (`/learn/library`, 6 packs), Study Companion (deterministic Assist).

---

## Commands (gates)

```bash
npm run dev
npm run build
npx tsc --noEmit
npm run smoke:precommit   # + smoke:backup|integrity|restore-rollback|provenance|phase3|study-queue
npm run test:e2e          # build + Playwright (needs: npx playwright install chromium)
```

`npm run lint` — **known FAIL** (baseline debt); do not treat as Phase gate unless asked.

---

## Conventions & pitfalls

- Desk metadata sync saves → `saveDeskMetadata`; blob-heavy → `saveDeskAsync`. Deletes → `deleteFileAsync`.
- Export must **not** succeed if required primary blobs missing (`findMissingRequiredBlobs` / Settings fail prefix).
- Culture cards: never fake Desk `sourceFileId`; use `cultureItemId` + Review “Mở di sản”.
- Manual/desk/culture cards must stay in `studyQueue` when due/new.
- Backup v2 includes IDB blobs; FS handles are **not** in backup.
- Prefer extending TipTap / PDF.js / Inkbar / `ts-fsrs` — do not replace casually.
- Do not merge external tutor apps (e.g. DeepTutor) into this Next repo without an explicit thin-bridge design.

---

## Changelog

### 2026-12-17 — Skills content rebuild (viết tay, khung sư phạm, lint chống văn mẫu)
- **Why:** Bản polish 12-13 dùng script chèn câu mẫu → câu lặp, sai tên nhân vật giữa story/explain, câu cụt, jargon tiếng Anh; người học khó tiếp thu.
- **Change:** `SKILLS_VOICE_GUIDE.md` thành guide soạn bài (truyện một nhân vật → làm mẫu → cùng làm → tự làm, 3 mức tuổi, bài mẫu chuẩn, nguồn ý tưởng). Viết tay lại 48 unit × L1–L3 (giữ unit/card id; L3 check `q4` trùng → `q5`; vài L1 thêm practice `p2`). Pack blurb/goals/attribution mới (ghi nguồn ý tưởng: CFPB, FDIC, Fed, Harvard EF, CASEL, CS Unplugged, Civic Online Reasoning, Be Internet Awesome, AI4K12, UNICEF — chỉ lấy ý tưởng, không chép). Audit thêm: cụm văn mẫu cấm, ký hiệu trong văn, tiếng Anh ở L1, câu L1 quá dài, tên nhân vật không có trong story, câu lặp ≥3 bài, feedback < 20 ký tự; hỗ trợ `SKILLS_DATA_DIR` + lọc pack.
- **Note:** `src/data/skills/*.json` là nguồn thật; `npm run build:skills-packs` (từ `scripts/pack-*.mjs`) đã cũ — **không chạy**, sẽ ghi đè nội dung mới.
- **Files:** `docs/SKILLS_VOICE_GUIDE.md`, `scripts/audit-skills-quality.mjs`, `src/data/skills/*.json`, `CONTEXT.md`
- **Gates:** `audit:skills` ✅ (0 issue, trước đó >1.100) · `smoke:skills-library` ✅ · `tsc --noEmit` ✅
- **Commit:** `2b16398`

### 2026-12-13 — Skills voice polish (tiểu học hiểu + áp dụng)
- **Why:** Nội dung chủ đề ổn nhưng kể/giải thích máy móc; cần học sinh tiểu học hiểu và làm được ngay.
- **Change:** Voice guide; UI reader (đoạn văn, explain có dẫn, khối “Việc em làm được hôm nay”); rewrite 6 pack × 8 unit × L1–L3 (giữ id); audit tryToday + L1 apply/scenario; help cập nhật.
- **Files:** `docs/SKILLS_VOICE_GUIDE.md`, `src/data/skills/*.json`, `SkillsProse.tsx`, `library/.../page.tsx`, `globals.css`, `audit-skills-quality.mjs`, `help-content.ts`, `CONTEXT.md`
- **Gates:** `node scripts/audit-skills-quality.mjs` ✅

### 2026-12-13 — Fix Vercel build (Office CSS + exclude spikes)
- **Why:** Deploy #1 failed on missing xlsx/pptx `styles.css`; #2 failed typechecking `spikes/**` (no vite on Vercel).
- **Change:** Drop those CSS imports; `tsconfig.json` excludes `spikes`.
- **Files:** `BetterOfficeXlsxPanel.tsx`, `BetterOfficePptxPanel.tsx`, spike `main.tsx`, `tsconfig.json`, `CONTEXT.md`

### 2026-12-13 — Office engines default on
- **Why:** User wants one complete Desk without toggling Office on first.
- **Change:** `isOfficeEnginesEnabled()` true unless localStorage is `"0"`; Settings/help/contract copy updated.
- **Files:** `desk-office/flag.ts`, `settings/page.tsx`, `help-content.ts`, `OFFICE_UDW_CONTRACT.md`, `CONTEXT.md`

### 2026-12-13 — Unified Office Workspace (BetterOffice path)
- **Why:** Free forever UDW — one Desk Studio shell for notes/PDF/DOCX/XLSX/PPTX; Companion via ContentBridge; no OnlyOffice server.
- **Change:** `DeskFileKind` += `sheet`/`slides`; flag `studydesk.officeEngines` (default **on**); adapters under `src/lib/desk-office/*`; Desk create Word/Excel/PPT + CSV→XLSX; Settings escape-hatch; PDF/TipTap selection → bridge; spike `spikes/betteroffice-udw`; contract + help.
- **Files:** `desk-store.ts`, `desk-formats.ts`, `desk-office/**`, `DeskStudio.tsx`, `StudioRichEditor.tsx`, `StudioPdfViewer.tsx`, `desk/page.tsx`, `settings/page.tsx`, `desk-integrity.ts`, `backup-format.ts`, `file-handles.ts`, `retrieve.ts`, `help-content.ts`, `globals.css`, `docs/OFFICE_UDW_CONTRACT.md`, `public/office-templates/*`, `spikes/betteroffice-udw/**`, `CONTEXT.md`
- **Gates:** `npx tsc --noEmit` ✅ · `npm run smoke:precommit` ✅ · `smoke:integrity` ✅ · `smoke:backup` ✅

### 2026-12-13 — Refresh in-app usage guide (Companion latest)
- **Why:** User asked for latest how-to after WebLLM removal and Companion UX changes.
- **Change:** `/help` + tour + README — Desk Companion placement, modes Offline/Auto/Cloud, chat examples, Settings/BYOK; no Private/WebGPU.
- **Files:** `help-content.ts`, `help/page.tsx`, `README.md`, `CONTEXT.md`
- **Gates:** (docs)

### 2026-12-13 — Drop WebLLM/WebGPU; harden Companion chat
- **Why:** On-device WebLLM trả lời lệch (vd. «học tiếng Nhật» → lan man tiếng Việt); user muốn Companion hiệu quả, khớp web hiện tại.
- **Change:** Gỡ `@mlc-ai/web-llm` + adapter; mode `Private` → `Offline`; Auto = server→BYOK→offline; deterministic + system prompt đúng track JP/ZH/EN; Settings/Help cập nhật.
- **Files:** `gateway.ts`, `chat-deterministic.ts`, `keys.ts`, `types.ts`, `CompanionChatPanel.tsx`, `settings/page.tsx`, `CompanionHost.tsx`, `help-content.ts`, `package.json`, `CONTEXT.md`
- **Gates:** `npx tsc --noEmit` ✅
- **Office note:** UDW BetterOffice shipped same day (flag off by default).

### 2026-12-13 — Attach free server AI (Gemini / Groq / OpenRouter)
- **Why:** User muốn gắn AI free dùng được trên web deploy — key không lộ trình duyệt.
- **Change:** Env-backed proxy `/api/companion/status|chat`; failover Gemini→Groq→OpenRouter; IP daily cap; Auto/Cloud ưu tiên server → BYOK → WebLLM → offline; Settings hiện trạng server; `.env.example`. Fixed Next 16 `cacheComponents` (no `runtime` export; `connection()` on status).
- **Files:** `server-providers.ts`, `server-rate-limit.ts`, `adapters/server.ts`, `api/companion/**`, `gateway.ts`, `settings/page.tsx`, `CompanionChatPanel.tsx`, `.env.example`, `help-content.ts`, `AI_ZERO_COST_ARCHITECTURE.md`, `README.md`, `CONTEXT.md` (+ full Companion hybrid surface set)
- **Gates:** `npx tsc --noEmit` ✅ · `npm run smoke:precommit` ✅ · `smoke:study-queue` ✅ · `smoke:local-ux` ✅ · `npm run build` ✅ (ƒ `/api/companion/*`)
- **Integration note:** Coach (`runStudyAssist`) vẫn offline-only; chat giữ citations/follow-actions từ deterministic khi model trả lời; Learn/Desk/Culture queue & backup không đụng AI.

### 2026-12-13 — Companion on Desk overview + Studio always
- **Why:** User chỉ thấy Companion ở Learn — Desk bị giấu trong tab Học của Studio.
- **Change:** Invite + FAB trên tổng quan Desk; trong Studio đưa Companion lên trên side tabs (mọi tab Out/Focus/Học đều thấy).
- **Files:** `desk/page.tsx`, `DeskStudio.tsx`, `CompanionHost.tsx`, `globals.css`, `CONTEXT.md`
- **Gates:** `npx tsc --noEmit` ✅

### 2026-12-13 — Companion as distinct drawer surface
- **Why:** User felt Companion was too merged into page UI — want a clear separate feature.
- **Change:** `CompanionHost` invite card + FAB + slide-over drawer (tabs Gợi ý / Chat); Learn/Culture/Desk use host instead of inline assist dump.
- **Files:** `CompanionHost.tsx`, `StudyAssistPanel.tsx`, `CompanionChatPanel.tsx`, `learn/page.tsx`, `culture/page.tsx`, `DeskStudio.tsx`, `globals.css`, `CONTEXT.md`
- **Gates:** `npx tsc --noEmit` ✅

### 2026-12-13 — Companion hybrid chat (offline + WebLLM + BYOK)
- **Why:** User wants built-in chat for language + desk docs, plus BYOK when needed; must stay free and usable without keys.
- **Change:** `runCompanionChat` routing (WebLLM → BYOK → deterministic); Desk retrieve; `CompanionChatPanel` UI; Settings chat mode + keys; lazy `@mlc-ai/web-llm`.
- **Files:** `src/lib/ai/**`, `CompanionChatPanel.tsx`, `StudyAssistPanel.tsx`, `settings/page.tsx`, `globals.css`, `help-content.ts`, `storage-keys.ts`, `package.json`, `docs/AI_ZERO_COST_ARCHITECTURE.md`, `CONTEXT.md`
- **Gates:** `npx tsc --noEmit` ✅

### 2026-12-13 — Companion coach v2 (real partner UX)
- **Why:** User muốn Companion hiệu quả như người bạn học thật — không chỉ list gợi ý phẳng.
- **Change:** Context giàu hơn (streak, daily, weak samples, surface); brain xếp ưu tiên + greeting/coach note/session plan; memory local khi bấm focus; UI “việc nên làm ngay” + lý do; wire Desk/Learn/Culture `surface`.
- **Files:** `src/lib/ai/{types,context,deterministic,memory,gateway,index}.ts`, `StudyAssistPanel.tsx`, `DeskStudio.tsx`, `learn/page.tsx`, `culture/page.tsx`, `globals.css`, `help-content.ts`, `storage-keys.ts`, `CONTEXT.md`
- **Gates:** `npx tsc --noEmit` ✅

### 2026-12-13 — Companion lite / multi-device display
- **Why:** Không phải máy nào cũng mạnh; màn hẹp/thấp và Save-Data cần Companion nhẹ hơn.
- **Change:** `device-tier` (RAM/cores/Save-Data/viewport) → density `auto|lite|full`; debounce + idle Assist; cap gợi ý & cắt selection; panel thu gọn mặc định khi lite/hẹp; CSS flat + breakpoints; Settings “Hiển thị & tải máy”; boot `data-companion-lite`.
- **Files:** `src/lib/device-tier.ts`, `src/lib/ai/gateway.ts`, `StudyAssistPanel.tsx`, `settings/page.tsx`, `layout.tsx`, `globals.css`, `help-content.ts`, `storage-keys.ts`, `docs/AI_ZERO_COST_ARCHITECTURE.md`, `CONTEXT.md`
- **Gates:** `npx tsc --noEmit` ✅

### 2026-12-13 — Phase A Study Companion (deterministic AI layer)
- **Why:** Evolve Study Desk into an AI-native learning ecosystem without paid APIs — Companion must work offline on Vercel and low-RAM PCs.
- **Change:** Gateway + context pack + deterministic Assist (terms/cloze/next-actions); UI on Desk Studio Learn tab, Learn hub, Culture; Settings provider pref (`auto|none|webllm|ollama`); help + architecture docs updated. WebLLM/Ollama adapters not installed yet (prefs fall back offline).
- **Files:** `src/lib/ai/*`, `StudyAssistPanel.tsx`, `DeskStudio.tsx`, `learn/page.tsx`, `culture/page.tsx`, `settings/page.tsx`, `globals.css`, `help-content.ts`, `docs/AI_ZERO_COST_ARCHITECTURE.md`, `CONTEXT.md`, `README.md`, `storage-keys.ts`
- **Gates:** `npx tsc --noEmit` ✅

### 2026-12-13 — AI zero-cost architecture brief (research only)
- **Why:** Strict FREE-FIRST / no mandatory AI cost; map Study Desk reality before any tutor rewrite.
- **Change:** Audit confirms Next.js + localStorage/IDB (not FastAPI/SQLite). Shortlist WebLLM + optional Transformers.js/Ollama; reject paid APIs & Vercel-hosted LLM as required. Hardware gate for 8GB/GTX. Roadmap Phase A deterministic → B browser → C Ollama.
- **Files:** `docs/AI_ZERO_COST_ARCHITECTURE.md`, `CONTEXT.md`
- **Gates:** research only — superseded by Phase A ship entry above

### 2026-12-08 — GitHub README + attribution up to date
- **Why:** Trang GitHub còn README cũ (chỉ JP/EN, chưa ZH/Culture atlas/UI mới).
- **Change:** Rewrite `README.md`; extend `ATTRIBUTION.md` (HSK, Culture CN); set repo description via `gh`.
- **Files:** `README.md`, `ATTRIBUTION.md`, `CONTEXT.md`
- **Gates:** push `master`
- **Commit:** `5183130`

### 2026-12-08 — Help / i18n Culture atlas guide
- **Why:** Hướng dẫn vẫn mô tả Culture chỉ Nhật + chip lọc cũ; cần khớp atlas JP/CN và UI search+Lọc.
- **Change:** `help-content` (overview/learn/culture + tour); i18n `cultureTitle/Sub/Eyebrow` + `cultureIntroJp|Cn`; Culture page dùng intro theo locale.
- **Files:** `help-content.ts`, `i18n.tsx`, `culture/page.tsx`, `CONTEXT.md`
- **Gates:** `tsc`
- **Commit:** `30e1caa`

### 2026-12-08 — Culture split pane + compact filter
- **Why:** Muốn giữ map trái / thẻ phải khi chọn vùng; tags không được phình che list — gom vào nút Lọc + search gọn ngang.
- **Change:** Focused grid trái–phải lại; hero slim; toolbar `search + filter icon` (panel chủ đề); theme theo vùng; responsive stack ≤900px; ẩn intro khi focused.
- **Files:** `culture/page.tsx`, `globals.css`, `CONTEXT.md`
- **Gates:** `tsc`

### 2026-12-08 — Culture focused region list (map select)
- **Why:** Chọn vùng trên map: JP nhốt thẻ trong cột hẹp; CN tags chủ đề phình to che hết danh sách.
- **Change:** (superseded) full-width list + select — thay bằng split pane + filter menu.
- **Commit:** `f766ec9`

### 2026-12-08 — Culture cards responsive redesign
- **Why:** Thẻ Culture CN lỗi/tràn chữ; thẻ JP tù túng khi đã ~115 mục — cần hierarchy gọn và co giãn theo viewport.
- **Change:** Card mới (badge ngắn UNESCO/Di sản/Câu chuyện, place short, clamp title/native/desc, tip/angle trong `<details>`); `prefsShort` / `chinaAreasShort`; CSS container queries (`culture-list` / `culture-card`) + side-pane minmax rộng hơn; flex card + actions `margin-top: auto`.
- **Files:** `culture/page.tsx`, `globals.css`, `japan-regions.ts`, `china-regions.ts`, `culture-desk.ts`, `culture-cn-desk.ts`, `CONTEXT.md`
- **Gates:** `tsc`

### 2026-12-08 — Culture JP + CN enrich (both atlases)
- **Why:** Cả Nhật và Trung đều cảm giác quá ít dữ liệu Culture — cần làm giàu cả hai, không chỉ cân bằng CN→JP.
- **JP:** Giữ 60 Japan Heritage + **55** câu chuyện Study Desk (Tết, trà đạo, ẩm thực, lễ hội, đảo, thủ công…) → **~115**; rebuild `culture-desk-layer`.
- **CN:** Full UNESCO Atlas **61** (bỏ slice 48) + mô tả/tip riêng + **~55** câu chuyện Study Desk → **~116**; phủ 7 macro-region.
- **Files:** `enrich-japan-culture-stories.mjs`, `build-china-culture.mjs`, `append-cn-culture-stories.mjs`, `japan-heritage-seed.json`, `culture-desk-layer.json`, `china-heritage-seed.json`, `culture-cn-desk-layer.json`, `culture/page.tsx`, `DATA_SOURCE_LICENSE.md`, `CONTEXT.md`
- **Gates:** region counts; `tsc`
- **Commit:** `d98fdd4`

### 2026-12-08 — Premium Digital Library redesign
- **Why:** Elevate visual identity to Ivory Library / Midnight Archive editorial product.
- **Change:** New semantic tokens (`--folio`, `--gilt`, deeper forest accent); Fraunces for display titles only; shell rail + chips/buttons/panels; Landing/Auth folio; Learn intent magazine cards; Culture atlas heroes on tokens; less identical-card chrome.
- **Files:** `globals.css`, `design-system.mdc`, `storage-keys.ts`, `BgColorPicker.tsx`, `page.tsx` (landing), `auth/page.tsx`, `CONTEXT.md`
- **Gates:** `tsc`; browser light/dark smoke
- **Commit:** `5e1ac1f` (bundled)

### 2026-12-08 — Culture focused layout overflow fix
- **Why:** CN focused view crushed search/theme chips into a 1-letter column over the map at mid widths.
- **Change:** Side tools stack vertically (no `1fr auto` beside huge chip row); safer focused grid + stack ≤1180px; page/workspace `overflow-x: clip` / `min-width: 0`.
- **Files:** `globals.css`, `CONTEXT.md`
- **Gates:** visual Culture CN focused region
- **Commit:** `5e1ac1f` (bundled)

### 2026-12-08 — ZH full curriculum + China map
- **Why:** Complete Mandarin learning data (vocab/grammar/hanzi/HSK1–6) + Culture CN map like Japan.
- **Learn:** HSK1–6 vocab (~5.4k); `grammar-zh` 120 drills; `hsk-hanzi-*` ~1940 chars; `/learn/hanzi`; placement HSK1–6; roadmap/lessons wire grammar+hanzi.
- **Culture:** 7-region China map (`ChinaRegionMap` + `china-region-paths.json`); region filter on heritage list.
- **Scripts:** `build-hsk-seeds.mjs` (1–6), `build-hsk-hanzi.mjs`, `build-grammar-zh.mjs`, `rebuild-china-region-paths.mjs`.
- **Files:** seeds JSON, `curriculum-lazy.ts`, `lessons.ts`, `roadmap.ts`, Learn/Culture/Hanzi pages, `china-regions.ts`, `DATA_SOURCE_LICENSE.md`, `CONTEXT.md`
- **Gates:** `tsc`; browser smoke Learn ZH + Culture CN map
- **Commit:** `5e1ac1f` (bundled)

### 2026-12-08 — Learn ZH (HSK) + Culture Trung
- **Why:** Add Mandarin track + China culture beside JP/EN; free data only.
- **Learn:** `TrackId` + `learn.zh`; HSK1–3 seeds (itsyujay CC BY + OpenCidian VI); placement/roadmap/review/mocks/UI JP|EN|ZH; Desk SRS/TTS `zh-CN`.
- **Culture:** Nhật|Trung toggle; `china-heritage-seed` (Atlas UNESCO CC BY) + desk layer; cards → track `zh`.
- **Docs:** `docs/DATA_SOURCE_LICENSE.md`; build scripts `build-hsk-seeds.mjs`, `build-china-culture.mjs`.
- **Files:** `learn-store-core.ts`, `vocab-seeds.ts`, `learn-store.ts`, `roadmap.ts`, Learn/Culture pages, `DeskStudio.tsx`, seeds JSON, `CONTEXT.md`
- **Gates:** `tsc`; browser Culture CN (Trung → Add study card → review status); Learn `?track=zh`
- **Commit:** `5e1ac1f` (bundled)

### 2026-12-08 — Studio source switch + list polish
- **Why:** Switching files felt broken (leave/disk dialog blocked every click); source rows looked crude (active green blob).
- **Change:** Selecting another source auto-flushes to desk then switches; disk save prompt only on leave Studio / new note; compact flex source rows + `.studio-source-main` styles.
- **Files:** `DeskStudio.tsx`, `globals.css`, `CONTEXT.md`
- **Gates:** `tsc`

### 2026-12-08 — Desk Studio calm editor chrome
- **Why:** File editors (TipTap / Word / PDF / image) + action dump felt inconsistent and crowded.
- **Change:** Unified file chrome (kind + name + Save + ⋯ menu); secondary actions (rename/download/replace/delete/write-disk) in overflow; SRS collapsed under disclosure; quieter rich toolbar (no duplicate Save / no hint banner); theme-token work surfaces.
- **Files:** `DeskStudio.tsx`, `StudioRichEditor.tsx`, `desk-formats.ts`, `globals.css`, `CONTEXT.md`
- **Gates:** `tsc`

### 2026-12-08 — Learn intent-first hub
- **Why:** Full Learn dashboard felt overwhelming on entry.
- **Change:** `/learn` opens “Bạn muốn học gì?” chooser; load review/path/browse (or full desk) only after pick; `?focus=` deep links.
- **Files:** `learn/page.tsx`, `storage-keys.ts`, `globals.css`, `CONTEXT.md`

### 2026-12-07 — Culture Study Desk editorial layer + UI
- **Why:** Don’t only mirror foreign heritage links — reframe into Study Desk learning assets.
- **Layer:** `culture-desk-layer.json` (themes, tipVi, angleVi) + `culture-desk.ts`; featured story; theme filter; richer cards; region desk hooks.
- **Also:** Geographic map paths + library card grid fix (prior).
- **Files:** `culture/page.tsx`, `culture-desk.ts`, `culture-desk-layer.json`, `build-culture-desk-layer.mjs`, `JapanRegionMap.tsx`, `japan-region-paths.json`, `rebuild-japan-region-paths.mjs`, `globals.css`, `i18n.tsx`, `learn/library/page.tsx`, `CONTEXT.md`
- **Gates:** `tsc`

### 2026-12-07 — Geographic Japan map paths (not blocky)
- **Why:** User wants real map silhouette, not hard rectangle regions.
- **Changes:** Rebuild paths from `dataofjapan/land` prefecture GeoJSON → 8 regions; coastline detail; atlas sea styling.
- **Files:** `scripts/rebuild-japan-region-paths.mjs`, `japan-region-paths.json`, `JapanRegionMap.tsx`, `globals.css`, `CONTEXT.md`
- **Source:** keep `tmp/map-src/japan.geojson` local (not committed); regenerate with rebuild script.

### 2026-12-07 — Culture interactive region map
- **Why:** Want choropleth “thao tác vùng” — clear tap targets, hover, count badges — not satellite pins.
- **Changes:** Hover/selected region fills; circle count badges; keyboard focus; live focus banner; chip↔map hover sync.
- **Files:** `JapanRegionMap.tsx`, `globals.css`, `CONTEXT.md`

### 2026-12-07 — Culture Japan map visual polish
- **Why:** Map looked harsh (neon select, muddy stroked labels, cold satellite chrome).
- **Changes:** Cozy sea/sage select glow; label plates; warm pins; chip counts; focus banner; softer dim; terrain tints.
- **Files:** `JapanRegionMap.tsx`, `globals.css`, `japan-regions.ts`, `CONTEXT.md`

### 2026-12-07 — Fix skills library card layout
- **Why:** Hub cards used Learn `.action-grid` flex-row, so title/blurb/meta became tiny columns.
- **Fix:** `skills-library-grid` + stacked `.skills-library-card`; defensive column flex for `.action-card` inside action-grid.
- **Files:** `learn/library/page.tsx`, `globals.css`, `CONTEXT.md`

### 2026-12-05 — Cozy Modern UI + Desk/Learn polish (ship)
- **Why:** Calm personal learning space: true light/dark, responsive shell, Focus/Tasks polish; deploy with security upgrade.
- **Theme:** Light `#F8F7F3` / sage; `night` `#202923`; FOUC boot + system preference; AppShell Dark/Light; tablet/mobile bottom nav ≤900px primary-4.
- **Polish:** Desk Focus/Tasks chip rows; Learn display titles / today panel; design-system Cursor rule.
- **Files:** `globals.css`, `storage-keys.ts`, `desk-store.ts`, `AppShell.tsx`, `layout.tsx`, `BgColorPicker.tsx`, `desk/page.tsx`, `learn/page.tsx`, `learn/library/page.tsx`, `.cursor/rules/design-system.mdc`, `CONTEXT.md`
- **Gates:** `tsc`; browser 390/768/1280 night mode OK.
- **Related:** Next **16.5.0** via PR #1 (`ea2f7cf`) merged to `master` (`00cba96`).

### 2026-12-04 — econ-basics, critical, ai-intro byLevel builders
- **Why:** Discovery packs with age-band pedagogy (L1–L3), practice + checks; preserve original unit ids from flat JSON.
- **Builders:** `pack-econ-basics-build.mjs`, `pack-critical-build.mjs`, `pack-ai-intro-build.mjs` → overwrite `pack-*.mjs`; shared `skills-by-level-helpers.mjs` + unit fragment modules.
- **Meta:** `readingAge` 7–16, three `goals`, attribution `Nội dung gốc Study Desk · local-only`; per-unit `goal` / `difficulty` / `durationMin`.
- **Gates:** `econ-basics 8 true` · `critical 8 true` · `ai-intro 8 true` (build scripts validate byLevel).
- **Files:** `scripts/pack-econ-*`, `pack-critical-*`, `pack-ai-*`, `skills-by-level-helpers.mjs`, `CONTEXT.md`
- **Scope:** Logic / time-basics / plan-basics untouched; no commit.

### 2026-12-04 — time-basics & plan-basics discovery builders (byLevel)
- **Why:** Dedicated kid-Vietnamese time/plan pedagogy (not Logic-migration clones); unit ids u1–u8 unchanged; ages 7–16 stepped lessons.
- **Builders:** `pack-time-basics-build.mjs` → `pack-time-basics.mjs`; `pack-plan-basics-build.mjs` → `pack-plan-basics.mjs`; `skills-byLevel-build-lib.mjs` (legacy extract, L1–L3, TF/ordering/scenario, validate).
- **Meta:** `readingAge` 7–16, three `goals`, attribution `Nội dung gốc Study Desk · local-only`; per-unit `goal` / `difficulty` / `durationMin`.
- **Gates:** `time-basics 8 true` · `plan-basics 8 true` · `generate-skills-packs` PASS · time/plan `audit:skills` clean (econ thin-explain debt unchanged).
- **Files:** `scripts/pack-time-basics-build.mjs`, `pack-plan-basics-build.mjs`, `skills-byLevel-build-lib.mjs`, `pack-time-basics.mjs`, `pack-plan-basics.mjs`, `src/data/skills/time-basics.json`, `plan-basics.json`, `catalog.json`, `CONTEXT.md`
- **Scope:** Did not edit econ/critical/ai/logic packs; no commit.

### 2026-12-04 — All 6 skills packs byLevel + matching/pattern UI
- **Why:** Finish discovery upgrade across libraries; add reusable matching & pattern practice.
- **Content:** Migrated econ/critical/ai/time/plan to byLevel (keep unit ids); Logic keeps handcrafted pilot + sample pattern/matching items.
- **UI:** `SkillsPractice` types `matching` + `pattern` with soft CSS.
- **Files:** `scripts/migrate-flat-to-bylevel.mjs`, `pack-*-basics.mjs` / `pack-critical.mjs` / `pack-ai-intro.mjs`, `patch-logic-practice.mjs`, `src/data/skills/*`, `skills-types.ts`, `SkillsPractice.tsx`, `globals.css`, smoke/audit/generate, `CONTEXT.md`
- **Gates:** `migrate-flat-to-bylevel` · `generate-skills-packs` → byLevelUnits 48 · `smoke:skills-library` · `audit:skills` · `tsc` PASS
- **Commit:** `f3ea633` — `feat: discovery learning library with age levels and practice UI`

### 2026-12-04 — Learning Library discovery upgrade (Logic pilot)
- **Why:** Ages 7–16 discovery learning: age bands, 6-part stepped lessons, practice interactions; Logic as full pilot; other packs keep legacy flat content via resolver.
- **Architecture:** `SkillsUnit.byLevel` + `resolveSkillsLesson`; progress `preferredAgeLevel` / `stepReached`; practice TF/ordering/scenario.
- **Pilot content:** Logic 8 linked units × levels 1–3 (hook→story→explain→practice→cards→check).
- **UI:** Library hub age picker + goals/continue; stepped unit reader; `SkillsPractice` component; soft step CSS.
- **Files:** `src/lib/skills-types.ts`, `skills-resolve.ts`, `skills-progress.ts`, `src/components/SkillsPractice.tsx`, `src/app/learn/library/**`, `src/app/globals.css`, `scripts/pack-logic-build.mjs`, `pack-logic.mjs`, `generate-skills-packs.mjs`, `smoke-skills-library.mjs`, `audit-skills-quality.mjs`, `src/data/skills/logic.json`, `catalog.json`, `CONTEXT.md`
- **Gates:** `node scripts/pack-logic-build.mjs` → `logic 8 true` · `generate-skills-packs` · `smoke:skills-library` · `audit:skills` · `tsc --noEmit` PASS

### 2026-12-04 — Soft friendly UI refinement
- **Why:** Make Study Desk feel modern, soft, and everyday-comfortable without rebuilding features.
- **Changes:** Warm paper tokens (#F7F7F5), soft blue/green surfaces, lighter borders, friendlier shell/panels/flashcards/action grid micro-interactions; themes remapped.
- **Files:** `src/app/globals.css`, `src/lib/storage-keys.ts`, `CONTEXT.md`
- **Gates:** browser visual check (local).

### 2026-12-04 — plan-basics explain lines + blurb
- **Why:** Units u2–u8 had thin `explain` bullets; meta blurb was shorter than sibling packs.
- **Files:** `scripts/pack-plan-basics.mjs`, `src/data/skills/plan-basics.json`, `src/data/skills/catalog.json`, `CONTEXT.md`
- **Gates:** `node scripts/generate-skills-packs.mjs` · `node scripts/audit-skills-quality.mjs` → ok, 0 issues

### 2026-12-04 — Skills packs: critical + ai-intro kid Vietnamese
- **Why:** Expand thin explain/story lines, gloss Prompt/AI terms, replace casual English jargon, richer quiz feedback; still 8 units × 8 cards × 4 checks.
- **Files:** `scripts/pack-critical.mjs`, `scripts/pack-ai-intro.mjs`, `CONTEXT.md`
- **Gates:** `node --input-type=module -e "import c from './scripts/pack-critical.mjs'; import a from './scripts/pack-ai-intro.mjs'; …"` → `critical true`, `ai-intro true` (avg story ~721 / ~753 chars)

### 2026-12-04 — Skills pack: time-basics rewrite (kid Vietnamese)
- **Why:** Richer ~10+ pedagogy: 8 units, warmer stories, no English jargon in learner-facing text.
- **Files:** `scripts/pack-time-basics.mjs`, `CONTEXT.md`
- **Gates:** `node --input-type=module -e "import p from './scripts/pack-time-basics.mjs'; …"` → `time-basics 8 true` · avg story ~1051 chars

### 2026-12-04 — Pedagogy pass on Skills libraries
- **Why:** Make beginner/kid entry clearer (scaffolding + progressive disclosure) before ship.
- **UX:** Library index how-to + “start with Time”; unit reader story→idea→try first, explain/examples optional; next-unit CTA; Help section for skills; Learn tile copy.
- **Gates:** `smoke:skills-library` + `tsc` PASS.

### 2026-12-04 — Kids Skills Libraries (local-only)
- **Why:** Finish planned 6 kid-friendly Vietnamese skill packs with rich units, FSRS provenance, Learn UI — no backend.
- **Content:** 6 packs × 8 units = 48 units · 384 cards · 192 MCQ (`src/data/skills/*`, generators under `scripts/pack-*.mjs`).
- **Code:** `origin:"library"` provenance; `skills-progress` LS; `/learn/library` index/pack/unit reader; Review “Mở thư viện”; `npm run smoke:skills-library` + `build:skills-packs`.
- **Gates:** `smoke:skills-library` PASS · `smoke:provenance` PASS · `tsc --noEmit` PASS.

### 2026-12-04 — Skills pack: plan-basics (Lên kế hoạch)
- **Why:** Seed kids skills library pack with 8 detailed Vietnamese units (goals, ordering, day/week plan).
- **Files:** `scripts/pack-plan-basics.mjs`, `CONTEXT.md`
- **Gates:** `node --input-type=module -e "import p from './scripts/pack-plan-basics.mjs'; …"` → `plan-basics 8 true`

### 2026-12-04 — UI polish: mist full-bleed landing + shell/auth
- **Why:** Elevate Study Desk visual identity (calm mist/teal desk) without changing product logic.
- **Changes:** Landing becomes full-bleed photo stage (no floating hero card); brand + headline + CTA in first viewport; gated entrance motion; sidebar active rail + hover; auth atmosphere + panel; action-card utility; skills-library import-safe empty catalog until seed packs land.
- **Files:** `src/app/page.tsx`, `src/app/globals.css`, `src/app/learn/library/page.tsx`, `src/lib/skills-library.ts` (+ prior provenance/progress helpers if present).
- **Gates:** Local `next dev` landing/auth render checked in browser.

### 2026-11-30 — Local UX: Desk search + Today + Error notebook
- **Why:** Improve convenience without backend/AI — find files faster, clearer daily review, revisit Again/Hard cards.
- **Files:** `src/lib/desk-search.ts`, `src/lib/error-notebook.ts`, `src/app/desk/page.tsx`, `src/components/DeskStudio.tsx`, `src/app/learn/page.tsx`, `src/app/learn/errors/page.tsx`, `src/app/globals.css`, `scripts/smoke-local-ux.mjs`, `package.json`, `CONTEXT.md`
- **Gates:** `smoke:local-ux` (+ tsc/smoke as run)
- **Commit:** `1b1aa08`

### 2026-11-05 — Agent context file + always-on Cursor rule
- **Why:** Reduce token spend; agents read a short living brief instead of re-exploring the whole tree; require change notes after work.
- **Files:** `CONTEXT.md` (this file), `.cursor/rules/agent-context.mdc`
- **Gates:** n/a (docs/rules only)
- **Commit:** `1f21be5` — `docs: add living CONTEXT.md and always-on agent rule`

### 2026-10-30 — Phase 6 release
- Playwright + `@axe-core/playwright`; `e2e/smoke.spec.ts`, `e2e/a11y.spec.ts`; Rooms hide LiveKit room-name when env unset; desk clock contrast AA.
- **Commit:** `ce89a18` — `test: add Playwright E2E and accessibility coverage (Phase 6)`

### 2026-10-29 — Phase 4 + 5 release
- Integrity/GC/restore rollback/export reject/async delete/`saveDeskMetadata`; Culture flashcards.
- **Commit:** `9726d92` — `Release Phase 4 + 5: desk integrity, export gates, and Culture flashcards.`
