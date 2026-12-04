# Study Desk — Agent Context (living)

**Purpose:** Short project brain for Cursor agents. Read this **before** exploring the tree. Append every meaningful change to **Changelog** (newest first). Prefer this file + linked docs over re-scanning the whole repo.

**Last updated:** 2026-12-04
**HEAD at last note:** `b250c08`

---

## Agent protocol (mandatory)

1. **Start:** Read this file (and only then open other files as needed).
2. **Scope:** Do not expand into deferred features (tutor/DeepTutor merge, LiveKit realtime, full ESLint zero, Phase 7+) unless the user explicitly asks.
3. **Safety:** Never `git add .`. Preserve `.commit-wip/`, `public/tmp/`, `tmp/`, `src/data/gloss-vi-en.json.bak`, `src/data/gloss-vi-en.json.tmp`. Do not commit secrets.
4. **Next.js:** This app uses Next 16 with breaking APIs — check `node_modules/next/dist/docs/` and root `AGENTS.md` (Next-generated) before inventing APIs.
5. **Finish every task:** Append a Changelog entry (date, summary, files, gates if run, commit hash if any). Update **Last updated** / **HEAD** lines above when you commit.

---

## Product (one screen)

Personal study **web app**: Desk (files/PDF/notes/audio) + Learn (JP OpenJLPT / EN CEFR-J) with placement → lessons → FSRS review → mocks; Culture heritage → flashcards; Settings backup v2; Rooms = Meet/Zoom URL (LiveKit stub only).

- **Local-first:** `localStorage` + IndexedDB blobs; optional Vercel deploy.
- **Not:** official JLPT/IELTS; not full AI tutor; not multi-subject PKM yet.
- **Vision (aspirational, not shipped):** Personal Adaptive Learning Workspace — knowledge + adaptive path + AI tutor; Study Desk is the language+desk MVP slice.

**Live:** https://study-desk-livid.vercel.app · **Repo:** https://github.com/LLLVPN4423/Study_Desk

---

## Stack map

| Layer | Location |
|-------|----------|
| App Router pages | `src/app/**` |
| UI shell / studio | `src/components/**` (esp. `DeskStudio.tsx`) |
| Desk + blobs | `src/lib/desk-store.ts`, `desk-blobs.ts`, `desk-integrity.ts` |
| Backup / restore | `src/lib/backup.ts`, `backup-format.ts`, `restore-v2-core.ts` |
| Learn / FSRS / queue | `src/lib/learn-store*.ts`, `fsrs.ts`, `study-queue.ts`, `card-provenance.ts` |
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

**Deferred / backlog:** EN gloss/license matrix, Rooms LiveKit realtime, Neon/Better Auth, AI tutor bridge, full ESLint cleanup (~42 errors / many warnings baseline).

**Shipped local UX (no backend):** Desk search (name/notes/content), Learn “Today” panel, Error notebook (`/learn/errors`), Skills libraries (`/learn/library`, 6 packs).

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
