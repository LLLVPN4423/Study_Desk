"use client";

import { useEffect, useMemo, useRef } from "react";
import { XlsxEditor } from "@betteroffice/xlsx-react";
import "@betteroffice/xlsx-react/styles.css";
import { bufferToUint8Array, dataUrlToUint8Array, MIME, uint8ArrayToDataUrl } from "./bytes";
import { publishBridge, readDomSelection, setBridgeSelection } from "./content-bridge";

type Props = {
  fileName: string;
  dataUrl: string;
  onDirty: () => void;
  onSaveBytes: (dataUrl: string) => void | Promise<void>;
};

export function BetterOfficeXlsxPanel({ fileName, dataUrl, onDirty, onSaveBytes }: Props) {
  const bytes = useMemo(() => dataUrlToUint8Array(dataUrl), [dataUrl]);
  const dirtyRef = useRef(false);

  useEffect(() => {
    publishBridge({ plainText: "", selection: "", structuredHint: null });
    const onSel = () => {
      const t = readDomSelection();
      setBridgeSelection(t);
      if (t.includes("\t") || t.includes(",")) {
        publishBridge({ selection: t, structuredHint: t });
      }
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, [dataUrl]);

  if (!bytes) {
    return (
      <p className="studio-office-fallback">
        Không đọc được bytes XLSX — mở lại file hoặc tắt Office engines.
      </p>
    );
  }

  return (
    <div className="studio-office-host" data-engine="betteroffice-xlsx">
      <XlsxEditor
        file={bytes}
        fileName={fileName}
        downloadOnSave={false}
        onChange={() => {
          if (!dirtyRef.current) {
            dirtyRef.current = true;
            onDirty();
          }
        }}
        onSave={async (saved) => {
          const u8 = bufferToUint8Array(saved);
          await onSaveBytes(uint8ArrayToDataUrl(u8, MIME.xlsx));
          dirtyRef.current = false;
        }}
        style={{ height: "100%", minHeight: 420 }}
      />
    </div>
  );
}
