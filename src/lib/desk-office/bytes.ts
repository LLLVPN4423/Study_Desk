/** data URL / ArrayBuffer helpers for OOXML blobs in IDB. */

export function dataUrlToUint8Array(dataUrl: string): Uint8Array | null {
  try {
    const m = /^data:([^;]+);base64,([\s\S]+)$/.exec(dataUrl);
    if (!m) return null;
    const bin = atob(m[2]);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

export function uint8ArrayToDataUrl(bytes: Uint8Array, mime: string): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return `data:${mime};base64,${btoa(binary)}`;
}

export function bufferToUint8Array(saved: ArrayBuffer | Uint8Array): Uint8Array {
  return saved instanceof Uint8Array ? saved : new Uint8Array(saved);
}

export const MIME = {
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
} as const;
