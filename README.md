# Study Desk

Calm personal study workspace — **Desk** (files / PDF / notes / audio) + **Learn** (JP · EN · ZH) + **Culture** atlas (Japan & China) → flashcards. Local-first; optional Vercel deploy.

**Live:** https://study-desk-livid.vercel.app · **Repo:** https://github.com/LLLVPN4423/Study_Desk

**Unofficial practice — not affiliated with JLPT / IELTS / HSK.**

- **Agent brief:** [`CONTEXT.md`](CONTEXT.md) (read first for Cursor agents)
- **Zero-cost AI plan:** [`docs/AI_ZERO_COST_ARCHITECTURE.md`](docs/AI_ZERO_COST_ARCHITECTURE.md)
- **Licenses / sources:** [`ATTRIBUTION.md`](ATTRIBUTION.md) · [`docs/DATA_SOURCE_LICENSE.md`](docs/DATA_SOURCE_LICENSE.md)
- **In-app guide:** `/help` (VI/EN)

## What’s in the app

| Area | Shipped |
|------|---------|
| **Desk** | Studio editor, PDF/audio, tasks, focus timer, themes (Ivory Library / Midnight Archive) |
| **Learn JP** | OpenJLPT N5–N1 vocab / grammar / kanji · placement · FSRS · mocks |
| **Learn EN** | CEFR-J-style A1–C2 · placement · FSRS · mocks |
| **Learn ZH** | HSK 3.0 bands 1–6 (~5.4k words) · grammar · hanzi · placement · FSRS · mocks |
| **Culture** | Nhật / Trung toggle · region map (left) + stories (right) · search + **Filter** menu · add study cards |
| **Culture JP** | ~115 stories (Japan Heritage + Study Desk notes) · 8 regions |
| **Culture CN** | ~116 stories (UNESCO Atlas + Study Desk notes) · 7 regions |
| **Skills** | Vietnamese beginner libraries (`/learn/library`) |
| **Companion** | Offline coach + chat (Desk FTS); optional site free AI (server env Gemini·Groq·OpenRouter), BYOK, or Private WebLLM — no paid APIs required |
| **Settings** | Companion preference · backup / restore v2 (localStorage + IndexedDB blobs) |
| **Rooms** | Meet/Zoom URL (LiveKit stub only) |

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

1. **Start free** → local session (browser)  
2. **Desk** → open files, Studio, tasks, focus  
3. **Learn** → pick JP / EN / ZH → placement → path → review  
4. **Culture** → Nhật or Trung → tap a region → browse cards → **Thêm thẻ học**  
5. **Guide** (`/help`) → full walkthrough + short tour  

## Stack

| Layer | Choice |
|-------|--------|
| App | Next.js 16 + TypeScript |
| State | `localStorage` + IndexedDB (local-first) |
| SRS | `ts-fsrs` |
| Host (optional) | Vercel Hobby — live URL above |

Phase 1 runs without paid APIs. Optional later: Neon + Better Auth (see `.env.example`).

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npx tsc --noEmit` | Typecheck gate |
| `npm run smoke:precommit` | Local smoke pack |

Do not commit `.env`, `uploads/`, `.commit-wip/`, `tmp/`, or large user files.

## Data attribution (short)

- **JP:** OpenJLPT (CC BY-SA 4.0) · Japan Heritage seed (MIT / code4fukui)  
- **EN:** CEFR-J / Open Language Profiles (+ Octanove C1/C2)  
- **ZH:** itsyujay HSK3 vocabulary (CC BY 4.0) · OpenCidian VI (CC BY-SA 4.0)  
- **Culture CN:** Atlas of China UNESCO open data (CC BY 4.0) + Study Desk editorial stories  

Full notes: [`ATTRIBUTION.md`](ATTRIBUTION.md).
