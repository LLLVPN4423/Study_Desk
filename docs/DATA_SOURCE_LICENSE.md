# Data source licenses (Study Desk)

Local-first seeds shipped in `src/data/`. Not official HSK / JLPT / IELTS exams.

## Japanese (existing)

| Asset | Source | License notes |
|-------|--------|----------------|
| `openjlpt-*-seed.json` | OpenJLPT-derived vocab | Project attribution; not official JLPT |
| Grammar / kanji banks | In-repo OpenJLPT-related JSON | Same |

## English (existing)

| Asset | Source | License notes |
|-------|--------|----------------|
| `cefrj-vocab-seed.json` | CEFR-J style vocab | Not official IELTS |

## Chinese (HSK 3.0)

| Asset | Source | License |
|-------|--------|---------|
| Word / level / pinyin / EN gloss / examples | [itsyujay/hsk3-vocabulary](https://github.com/itsyujay/hsk3-vocabulary) `dist/levels` | **CC BY 4.0** — credit HanziDrill / itsyujay |
| Vietnamese senses (when present) | [OpenCidian](https://opencidian-mcp.perxel.com) / [opencidian-data](https://github.com/OpenCidian/opencidian-data) (CVDICT + CC-CEDICT join) | **CC BY-SA 4.0** — credit OpenCidian by Perxel and upstream |

Rebuild vocab: `node scripts/build-hsk-seeds.mjs` (expects `tmp/hsk-src/hsk3_level_{1..6}.json` and optional `tmp/hsk-src/entries.jsonl`).

| Asset | Source | License |
|-------|--------|---------|
| `hsk{1..6}-seed.json` | itsyujay levels 1–6 + OpenCidian VI | CC BY 4.0 / CC BY-SA 4.0 |
| `hsk-hanzi-{1..6}.json` | Characters extracted from HSK seeds + OpenCidian single-char gloss | Same upstream + Study Desk banding |
| `grammar-zh.json` | Study Desk original HSK-style drills | Study Desk (not official HSK) |

Rebuild hanzi: `node scripts/build-hsk-hanzi.mjs` · grammar: `node scripts/build-grammar-zh.mjs`.

## Culture — Japan (existing)

| Asset | Source | License notes |
|-------|--------|----------------|
| `japan-heritage-seed.json` | Heritage seed | External list + Study Desk editorial |
| `culture-desk-layer.json` | Study Desk | Local editorial (tipVi / angleVi) |

## Culture — China

| Asset | Source | License |
|-------|--------|---------|
| `china-heritage-seed.json` | UNESCO WH / Atlas of China open dumps (curated subset) | UNESCO **CC BY-SA 4.0** / Atlas **CC BY 4.0** — see file header / CONTEXT |
| `culture-cn-desk-layer.json` | Study Desk | Local editorial |
| `china-region-paths.json` | Province outlines via [Aliyun Datav areas_v3](https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json), dissolved to 7 macro-regions | Rebuild: `node scripts/rebuild-china-region-paths.mjs` (source in `tmp/map-src/`) |

## Agent tooling (build-time only, free)

- OpenCidian MCP: `https://opencidian-mcp.perxel.com/mcp` — **not** required at user runtime.
- Do not ship paid dictionary APIs or paid skills into the app.
