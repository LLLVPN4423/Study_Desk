# Study Desk AI — Zero-mandatory-cost architecture brief

**Status:** Hybrid chat **shipped** — deterministic coach + FTS chat always; optional **server free env** (`GEMINI_API_KEY` / `GROQ_API_KEY` / `OPENROUTER_API_KEY` via `/api/companion/*`, keys never in browser); Cloud BYOK; Private WebLLM (lazy). Zero keys still works offline.  
**Date:** 2026-12-13  
**Constraints (override):** 100% free mandatory path · reuse existing Study Desk · no paid APIs / trials-as-product · Win11 · 8GB RAM · NVIDIA GTX · Vercel public demo must remain usable without local AI.

---

## 1. Existing architecture audit

### What Study Desk actually is (today)

| Claim vs reality | Finding |
|------------------|---------|
| FastAPI + SQLite | **Not in this repo.** No Python/FastAPI app; no SQLite. |
| Next.js | **Yes** — Next.js 16 App Router, TypeScript. |
| Persistence | **localStorage** (`studydesk.*`) + **IndexedDB** blobs (`study-desk-blobs` / handles). |
| Deploy | **Vercel Hobby** — serverless Next; **no** persistent GPU / model process. |
| Live | https://study-desk-livid.vercel.app |

### Shipped modules (reuse first)

| Module | Location | AI today? |
|--------|----------|-----------|
| Desk Studio | `DeskStudio.tsx`, TipTap, PDF.js, Howler | Selection → manual flashcard (deterministic) |
| Desk search | Desk overview | Name / notes / content — **no embeddings** |
| Learn JP/EN/ZH | `learn-store*`, seeds, roadmap, placement | Deterministic curriculum + FSRS (`ts-fsrs`) |
| Review / queue | `study-queue.ts`, provenance | Deterministic SRS |
| Culture | `/culture`, JP+CN atlas | Deterministic cards → track jp/zh |
| Skills libraries | `/learn/library` | Deterministic byLevel packs |
| Backup v2 | `backup*.ts` | Blobs + metadata |
| Help / tour | `help-content.ts` | Docs only |
| Rooms | Meet/Zoom URL | LiveKit = stub only |
| AI tutor / DeepTutor | Deferred in `CONTEXT.md` | **Not shipped** — do not merge external tutor apps |

### Critical implication

Any “AI gateway” must be a **thin adapter layer inside Next / browser**, not a new mandatory backend. Vercel cannot host free always-on LLM inference for all users. Public deploy = **deterministic core + optional client-side / user-owned local AI**.

---

## 2. Ranked open-source shortlist (pass / watch / reject)

### Pass — recommended dependencies (zero mandatory cost)

| Rank | Project | Role | License | Offline | Notes for Study Desk |
|------|---------|------|---------|---------|----------------------|
| 1 | **Existing stack** (FSRS, TipTap, PDF.js, seeds, Culture) | Core “AI-native” UX without LLM | as shipped | Yes | Highest priority — extend algorithms first |
| 2 | **[@mlc-ai/web-llm](https://github.com/mlc-ai/web-llm)** | Browser WebGPU LLM adapter | Apache-2.0 | After model download | OpenAI-compatible API; small models ~0.5–1.5B q4; works on Vercel static/client |
| 3 | **[@huggingface/transformers](https://github.com/huggingface/transformers.js)** (Transformers.js / Xenova) | Optional local embeddings in browser | Apache-2.0 | After model download | e.g. `Xenova/all-MiniLM-L6-v2` ~25MB — optional upgrade over keyword search |
| 4 | **[Ollama](https://ollama.com)** (user-owned) | Optional local runtime adapter | Source available; user installs | Yes on localhost | **Never** required for Vercel users; localhost-only; do not expose publicly |
| 5 | Patterns from **FTS-first RAG** (ideas only — do not vendor whole apps) | Lexical retrieval | MIT examples | Yes | Prefer **IndexedDB + inverted index / simple FTS** in-browser before SQLite WASM |

### Watch — optional later, not core

| Project | Why watch | Risk |
|---------|-----------|------|
| Chrome **Prompt API / Gemini Nano** | Free when device qualifies | Needs **>4GB VRAM or 16GB RAM** + ~22GB free disk — **likely unavailable on 8GB / many GTX cards** |
| sqlite-vec / SQLite WASM FTS5 | Nice for hybrid RAG | Extra runtime weight; only if IndexedDB search proves insufficient |
| recallr / pageboy / sqlite-rag-mcp | Good **patterns** for hybrid FTS+embed | Separate tools / MCP for agents — not drop-in Study Desk UI |

### Reject — for mandatory product path

| Candidate | Why reject as mandatory |
|-----------|-------------------------|
| OpenAI / Anthropic / Gemini **paid** APIs | Cost / keys |
| “Free tier” cloud LLM quotas / trials | Not permanently free |
| Neon / paid vector DBs as hard dependency | Paid / quota infra |
| Hosting LLM on Vercel serverless as primary | Timeouts, cold start, no free persistent GPU |
| Large local models (7B+ unquantized) on 8GB | OOM / unusable |
| Paid MCP servers | Cost |

**Do not install every repo above.** Prefer: algorithms → WebLLM adapter → optional Transformers.js → optional Ollama adapter.

---

## 3. Skills & MCP (agent tooling — not user runtime)

| Item | Use | User-facing cost |
|------|-----|------------------|
| Cursor / local MCP for **dev** (OpenCidian already build-time only) | Authoring seeds offline | None at runtime |
| Optional future: local MCP wrapping Ollama for **developers** | Dev productivity | Not shipped to end users |
| Neon AI Gateway / paid MCP | **Out** for mandatory path | — |

Rule: **no MCP required** for learners using study-desk-livid.vercel.app.

---

## 4. Cost & license verification

| Component | Cost to user | License gate |
|-----------|--------------|--------------|
| Study Desk app on Vercel Hobby | $0 | App code as repo |
| WebLLM runtime | $0 | Apache-2.0 |
| WebLLM / HF model weights | $0 download; check each model card (Llama/Qwen/etc. community licenses) | Attribute in `ATTRIBUTION.md` before shipping a default model id |
| Transformers.js MiniLM / bge-small | $0 | Usually Apache-2.0 model cards |
| Ollama + small tags (e.g. `qwen2.5:0.5b`, `llama3.2:1b`) | $0 software; user disk/GPU | User-owned |
| Chrome Built-in AI | $0 if hardware allows | Google terms; **optional only** |
| OpenAI-compatible paid endpoints | Forbidden as default | — |

---

## 5. Hardware compatibility (this machine)

**Host:** Windows 11 · **8GB RAM** · **NVIDIA GTX-class** (assume ≤4GB VRAM unless measured higher).

**Runtime adaptivity (shipped):** `src/lib/device-tier.ts` + Companion density (`auto|lite|full`). Auto uses `navigator.deviceMemory`, `hardwareConcurrency`, `Save-Data`, and narrow/short viewports to collapse Companion, cap suggestions (3–4), truncate selection, debounce + `requestIdleCallback`, and switch to flat CSS (`data-companion-lite`).

| Path | Fit? |
|------|------|
| Deterministic Study Desk (current) | **Yes** — primary |
| WebLLM **0.5B–1.5B** q4 (e.g. Qwen2.5-0.5B / Llama-3.2-1B class) | **Possible** if WebGPU works; keep context short; expect slow / skippable |
| WebLLM 3B–7B | **Risky** on 8GB — do not default |
| Ollama 1B–3B quantized | **Optional** on desktop if user installs Ollama |
| Chrome Gemini Nano Prompt API | **Likely fail** (16GB RAM **or** >4GB VRAM bar) — optional detection only |
| Always-on multi-user model on Vercel | **No** |

**Product rule:** App remains fully usable when inference is unavailable (no WebGPU, low RAM, Safari, Vercel visitor).

---

## 6. Deployment architecture

```
┌─────────────────────────────────────────────────────────┐
│  Vercel (public) — Next.js static/serverless UI         │
│  Deterministic Desk / Learn / Culture / FSRS / Backup   │
│  Optional: client bundle loads WebLLM only on demand    │
└─────────────────────────────────────────────────────────┘
         │ optional (same origin, browser only)
         ▼
┌─────────────────────────────────────────────────────────┐
│  Browser AI adapters (per user device)                  │
│  • WebLLM (WebGPU)                                      │
│  • Transformers.js embeddings (optional)                │
│  • Chrome Built-in AI if availability() === available │
└─────────────────────────────────────────────────────────┘
         │ optional (localhost only — never public bind)
         ▼
┌─────────────────────────────────────────────────────────┐
│  User-owned Local AI runtime                            │
│  Ollama @ 127.0.0.1 — OpenAI-compatible /chat           │
│  Auth: none needed for loopback; DO NOT tunnel publicly │
└─────────────────────────────────────────────────────────┘
```

| Mode | Who gets it | Cost |
|------|-------------|------|
| Browser-side WebLLM | Users with WebGPU + enough RAM | $0 |
| User-owned Ollama | Power users who install locally | $0 |
| Self-hosted AI server | Advanced users — out of scope for MVP | $0 if self-host |
| Public multi-user hosted LLM | **Not offered** as free Study Desk feature | Would break constraint |

---

## 7. Feature → technology mapping

Legend: **D** = deterministic (no LLM) · **B** = browser WebLLM · **L** = local Ollama · **X** = external paid (forbidden as required)

| Feature | Zero-cost path | Mode |
|---------|----------------|------|
| Flashcards from selection / Culture / Skills | Existing `addManualCard` + provenance | **D** (shipped) |
| SRS / due queue / Today / promote | FSRS + evidence | **D** (shipped) |
| Quizzes / mocks / placement | Existing packs | **D** (shipped) |
| Language tutoring (path, grammar drills) | Curriculum seeds JP/EN/ZH | **D** (shipped) |
| Learning analytics | Counts, mastery, path advice heuristics | **D** (extend) |
| Study planning | Roadmap weeks / intensity | **D** (extend) |
| Desk document search | Improve keyword / token index on IDB text | **D** first |
| “Explain this paragraph” | Template + glossary lookup; optional summarize | **D** → **B/L** |
| Auto flashcard *suggestions* from doc chunk | Heuristics (term freq, JP/ZH char spans) | **D** first; **B** refine |
| Quiz generation from notes | Cloze from selected sentences | **D** first; **B** optional |
| Semantic RAG over desk files | FTS/keyword → optional MiniLM | **D** → optional **B** |
| Conversational tutor | Only behind “Local AI” settings | **B/L** optional |
| Cloud chat tutor | — | **X** reject as required |

**Honest labeling:** Never call optional WebLLM/Ollama features “fully free for everyone” without noting hardware/download requirements.

---

## 8. Prioritized implementation roadmap

### Phase A — Zero LLM (ship first, highest value / lowest risk)

1. **AI Gateway stub** in-repo: `src/lib/ai/gateway.ts` with providers `auto | none | webllm | ollama` — default `auto` → deterministic. ✅  
2. **Deterministic “Assist” panel** on Desk / Learn / Culture: cloze from selection, extract JP/ZH/EN candidate terms, next-actions, one-click cards. ✅  
3. **Better local document retrieval** over note/PDF text already in IDB (token index) — no embeddings yet. (partial: Desk search exists; deeper FTS still backlog)  
4. **Analytics / planner polish** using existing evidence (no model). (Companion surfaces due/weak/mastery/advice) ✅ partial  
5. Docs: Settings + Help — offline Companion vs optional Local AI. ✅

### Phase B — Browser inference (optional, progressive enhancement)

1. Lazy-load `@mlc-ai/web-llm` only after user opt-in. ✅ (`adapters/webllm.ts`, chat Private/Auto)  
2. Default model: **≤1.5B q4** (Qwen2.5-0.5B class); hard cap context. ✅  
3. Features: chat grounded on selection + Desk FTS + study context. ✅  
4. Graceful fallback UI when WebGPU missing / OOM. ✅  

### Phase B2 — Cloud BYOK (user-owned free keys)

1. Gemini OpenAI-compat → Groq → OpenRouter `:free` rotation. ✅  
2. Keys in `localStorage` only; Settings test buttons. ✅  
3. Never required for core Companion. ✅  

### Phase B3 — Site free AI (deployer env, optional)

1. Server Route Handlers `/api/companion/status` + `/api/companion/chat`. ✅  
2. Env: `GEMINI_API_KEY` / `GROQ_API_KEY` / `OPENROUTER_API_KEY` (never `NEXT_PUBLIC_*`). ✅  
3. Failover Gemini → Groq → OpenRouter; soft daily IP cap (`COMPANION_DAILY_LIMIT`). ✅  
4. Auto/Cloud prefer server before BYOK; Private stays on-device. ✅  
5. Still optional — zero env = offline + BYOK + WebLLM only.

### Phase C — User-owned Ollama adapter (optional)

1. Settings: base URL default `http://127.0.0.1:11434`, model tag user picks. (stub pref only)  
2. Health check; never call non-loopback without explicit advanced warning.  
3. Same gateway interface as WebLLM.

### Phase D — Optional embeddings (only if Phase A search is insufficient)

1. Transformers.js MiniLM for chunk similarity on-device.  
2. Keep keyword path as default when embed model not downloaded.

### Explicitly deferred / out of scope

- Merging DeepTutor or any paid tutor SaaS.  
- Neon/Better Auth as AI prerequisite.  
- Paid shared inference; free deployer-env proxy with IP cap is optional only.  
- Mandatory SQLite/FastAPI rewrite (contradicts current shipped architecture).

---

## Recommended default architecture (summary)

**Unified AI Gateway** (replaceable adapters) + **Shared context pack** + **Local FTS retrieval** + **existing FSRS** + **optional server free env** + **BYOK** + **WebLLM optional** + **Ollama optional**.

**Preserve:** Next.js, localStorage/IDB, TipTap, PDF.js, ts-fsrs, Culture, ZH/JP/EN curricula, Vercel static demo.

**Do not introduce** mandatory paid or trial-based services.

---

## Next step (needs your approval)

Implement **Phase A only** (gateway stub + deterministic Assist + retrieval polish), with Settings copy that states Local AI is optional and hardware-dependent.

No Phase B package install until Phase A is accepted.
