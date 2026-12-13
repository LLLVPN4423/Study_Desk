"use client";

import { useEffect, useMemo, useRef } from "react";
import { PptxEditor } from "@betteroffice/pptx-react";
import "@betteroffice/pptx-react/styles.css";
import { bufferToUint8Array, dataUrlToUint8Array, MIME, uint8ArrayToDataUrl } from "./bytes";
import { publishBridge, readDomSelection, setBridgeSelection } from "./content-bridge";

type Props = {
  fileName: string;
  dataUrl: string;
  onDirty: () => void;
  onSaveBytes: (dataUrl: string) => void | Promise<void>;
};

export function BetterOfficePptxPanel({ fileName, dataUrl, onDirty, onSaveBytes }: Props) {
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
        Không đọc được bytes PPTX — mở lại file hoặc tắt Office engines.
      </p>
    );
  }

  return (
    <div className="studio-office-host" data-engine="betteroffice-pptx">
      <PptxEditor
        file={bytes}
        fonts={[]}
        downloadOnSave={false}
        onChange={() => {
          if (!dirtyRef.current) {
            dirtyRef.current = true;
            onDirty();
          }
          const t = readDomSelection();
          if (t) publishBridge({ selection: t, plainText: t });
        }}
        onSave={async (saved) => {
          const u8 = bufferToUint8Array(saved);
          await onSaveBytes(uint8ArrayToDataUrl(u8, MIME.pptx));
          dirtyRef.current = false;
        }}
        style={{ height: "100%", minHeight: 420 }}
      />
    </div>
  );
}
