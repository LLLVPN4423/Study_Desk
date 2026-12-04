/**
 * Builder: critical discovery pack (byLevel).
 * Run: node scripts/pack-critical-build.mjs
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writePack } from "./skills-by-level-helpers.mjs";
import criticalUnits from "./pack-critical-units.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pack = {
  id: "critical",
  title: "Đọc thế giới khôn ngoan",
  blurb:
    "Khám phá cách hỏi ai nói, cần bằng chứng gì, bình tĩnh trước tin đồn — đọc tin và quảng cáo như một thám tử nhỏ.",
  goals: [
    "Hỏi nguồn và động cơ trước khi tin.",
    "Tách cảm xúc, một phía, và chứng cứ yếu.",
    "Đổi ý khi có chứng mới — không xấu hổ.",
  ],
  readingAge: "7–16",
  attribution: "Nội dung gốc Study Desk · local-only",
  units: criticalUnits,
};

writePack(__dirname, "pack-critical", pack, "pack-critical-build.mjs");