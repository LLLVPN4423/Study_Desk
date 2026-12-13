import { StrictMode, useCallback, useState } from "react";
import { createRoot } from "react-dom/client";
import { DocxEditor } from "@betteroffice/docx-react";
import { XlsxEditor } from "@betteroffice/xlsx-react";
import { PptxEditor } from "@betteroffice/pptx-react";
import "@betteroffice/docx-react/styles.css";
import "@betteroffice/xlsx-react/styles.css";
import "@betteroffice/pptx-react/styles.css";

type Tab = "docx" | "xlsx" | "pptx";

function App() {
  const [tab, setTab] = useState<Tab>("docx");
  const [docx, setDocx] = useState<Uint8Array | null>(null);
  const [xlsx, setXlsx] = useState<Uint8Array | null>(null);
  const [pptx, setPptx] = useState<Uint8Array | null>(null);
  const [log, setLog] = useState<string[]>([]);

  const push = useCallback((m: string) => {
    setLog((prev) => [`${new Date().toISOString().slice(11, 19)} ${m}`, ...prev].slice(0, 12));
  }, []);

  async function onFile(kind: Tab, file: File | null) {
    if (!file) return;
    const buf = new Uint8Array(await file.arrayBuffer());
    push(`loaded ${kind} ${file.name} (${buf.byteLength} bytes)`);
    if (kind === "docx") setDocx(buf);
    if (kind === "xlsx") setXlsx(buf);
    if (kind === "pptx") setPptx(buf);
    setTab(kind);
  }

  function onSaved(kind: Tab, saved: ArrayBuffer | Uint8Array) {
    const n = saved instanceof ArrayBuffer ? saved.byteLength : saved.byteLength;
    push(`saved ${kind} → ${n} bytes OK`);
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 12, height: "100vh", display: "flex", flexDirection: "column", gap: 8 }}>
      <h1 style={{ margin: 0, fontSize: 18 }}>BetterOffice UDW spike</h1>
      <p style={{ margin: 0, fontSize: 13, opacity: 0.75 }}>
        Open OOXML → edit → Save (onSave). Pass = bytes round-trip without Document Server.
      </p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {(["docx", "xlsx", "pptx"] as Tab[]).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} style={{ fontWeight: tab === t ? 700 : 400 }}>
            {t.toUpperCase()}
          </button>
        ))}
        <label style={{ marginLeft: 8 }}>
          Load file{" "}
          <input
            type="file"
            accept={
              tab === "docx"
                ? ".docx"
                : tab === "xlsx"
                  ? ".xlsx,.csv"
                  : ".pptx"
            }
            onChange={(e) => void onFile(tab, e.target.files?.[0] || null)}
          />
        </label>
      </div>
      <div style={{ flex: 1, minHeight: 0, border: "1px solid #ccc" }}>
        {tab === "docx" && docx ? (
          <DocxEditor
            documentBuffer={docx}
            documentName="spike.docx"
            onSave={(saved) => onSaved("docx", saved)}
            style={{ height: "100%" }}
          />
        ) : null}
        {tab === "xlsx" && xlsx ? (
          <XlsxEditor
            file={xlsx}
            fileName="spike.xlsx"
            onSave={(saved) => onSaved("xlsx", saved)}
            style={{ height: "100%" }}
          />
        ) : null}
        {tab === "pptx" && pptx ? (
          <PptxEditor
            file={pptx}
            fonts={[]}
            onSave={(saved) => onSaved("pptx", saved)}
            style={{ height: "100%" }}
          />
        ) : null}
        {!((tab === "docx" && docx) || (tab === "xlsx" && xlsx) || (tab === "pptx" && pptx)) ? (
          <p style={{ padding: 16 }}>Load a {tab.toUpperCase()} file to mount the editor.</p>
        ) : null}
      </div>
      <pre style={{ margin: 0, fontSize: 11, maxHeight: 100, overflow: "auto", background: "#f6f6f6", padding: 8 }}>
        {log.join("\n") || "log empty"}
      </pre>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
