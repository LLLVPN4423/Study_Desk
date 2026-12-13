import type { DeskFile } from "@/lib/desk-store";
import { isOfficeEnginesEnabled } from "./flag";

/** Whether Studio should mount a BetterOffice binary editor for this file. */
export function shouldUseOfficeBinary(file: DeskFile | null | undefined): boolean {
  if (!file || !isOfficeEnginesEnabled()) return false;
  if (file.kind === "sheet" || file.kind === "slides") {
    return Boolean(file.dataUrl?.startsWith("data:"));
  }
  if (file.kind === "doc") {
    const url = file.dataUrl || "";
    if (!url.startsWith("data:")) return false;
    if (url.includes("text/html") || url.includes("text/plain")) return false;
    return (
      url.includes("wordprocessingml") ||
      url.includes("application/octet-stream") ||
      /\.docx$/i.test(file.name)
    );
  }
  return false;
}
