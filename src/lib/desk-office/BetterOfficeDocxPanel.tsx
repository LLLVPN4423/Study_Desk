"use client";

import { useEffect, useMemo, useRef } from "react";
import { DocxEditor } from "@betteroffice/docx-react";
import "@betteroffice/docx-react/styles.css";
import { bufferToUint8Array, dataUrlToUint8Array, MIME, uint8ArrayToDataUrl } from "./bytes";
import { publishBridge, readDomSelection, setBridgeSelection } from "./content-bridge";

type Props = {
  fileName: string;
  dataUrl: string;
  onDirty: () => void;
  onSaveBytes: (dataUrl: string) => void | Promise<void>;
};

export function BetterOfficeDocxPanel({ fileName, dataUrl, onDirty, onSaveBytes }: Props) {
  const bytes = useMemo(() => dataUrlToUint8Array(dataUrl), [dataUrl]);
  const dirtyRef = useRef(false);

  useEffect(() => {
    publishBridge({ plainText: "", selection: "", structuredHint: null });
    const onSel = () => setBridgeSelection(readDomSelection());
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, [dataUrl]);

  if (!bytes) {
    return (
      <p className="studio-office-fallback">
        Không đọc được bytes DOCX — mở lại file .docx hoặc tắt Office engines.
      </p>
    );
  }

  return (
    <div className="studio-office-host" data-engine="betteroffice-docx">
      <DocxEditor
        documentBuffer={bytes}
        documentName={fileName}
        downloadOnSave={false}
        experimentalWorkerOpen={false}
        onChange={() => {
          if (!dirtyRef.current) {
            dirtyRef.current = true;
            onDirty();
          }
          setBridgeSelection(readDomSelection());
        }}
        onSave={async (saved) => {
          const u8 = bufferToUint8Array(saved);
          await onSaveBytes(uint8ArrayToDataUrl(u8, MIME.docx));
          dirtyRef.current = false;
        }}
        style={{ height: "100%", minHeight: 420 }}
      />
    </div>
  );
}
