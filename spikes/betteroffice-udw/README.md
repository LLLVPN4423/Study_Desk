# BetterOffice UDW spike (isolated)

Proves Apache BetterOffice React editors can open/edit/save OOXML bytes in-browser (no Document Server).

## Run

```bash
cd spikes/betteroffice-udw
npm install
npm run dev
```

Open http://localhost:5179 — load a `.docx` / `.xlsx` / `.pptx`, edit, File→Save (or toolbar save). Log must show `saved … bytes OK`.

## Pass / fail

| Check | Result |
|-------|--------|
| `npm install` resolves `@betteroffice/*@0.6.1` | **PASS** (2026-12-13) |
| DocxEditor mounts + onSave bytes | Manual — run `npm run dev` |
| XlsxEditor mounts + onSave | Manual — run `npm run dev` |
| PptxEditor mounts + onSave | Manual — run `npm run dev` |
| Rough WASM/network transfer (DevTools) | Expect tens of MB first load |

Pinned: `0.6.1`. Main app pins the same versions under `src/lib/desk-office/*`.
