import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(__dirname, "pack-logic.mjs");
const raw = fs.readFileSync(file, "utf8");
const json = raw.replace(/^[\s\S]*?export default\s+/, "").replace(/;\s*$/, "");
const p = JSON.parse(json);

const u2 = p.units.find((u) => u.id === "u2");
const u1 = p.units.find((u) => u.id === "u1");

if (u2?.byLevel?.["1"] && !(u2.byLevel["1"].practice || []).some((x) => x.type === "pattern")) {
  u2.byLevel["1"].practice = [
    {
      type: "pattern",
      id: "p-pat",
      prompt: "Dãy đỏ–xanh–đỏ–xanh. Viên tiếp theo?",
      sequence: ["đỏ", "xanh", "đỏ", "xanh"],
      choices: ["vàng", "đỏ", "xanh", "tím"],
      answer: 1,
      feedbackCorrect: "Cặp lặp: đỏ rồi xanh.",
      feedbackWrong: "Nhìn cặp 1–2.",
    },
    ...(u2.byLevel["1"].practice || []).slice(0, 1),
  ];
}

if (u1?.byLevel?.["3"] && !(u1.byLevel["3"].practice || []).some((x) => x.type === "matching")) {
  u1.byLevel["3"].practice = [
    {
      type: "matching",
      id: "p-match",
      prompt: "Nối khái niệm quan sát:",
      left: ["Trục số", "Crop ảnh", "Cảm tính"],
      right: ["Cắt khung đổi quy mô", "“Trông hơn” cần kiểm số", "Giới hạn dưới–trên của hình"],
      pairs: [2, 0, 1],
      feedbackCorrect: "Khớp rồi.",
      feedbackWrong: "Đọc lại giải thích trục/crop.",
    },
    ...(u1.byLevel["3"].practice || []).filter((x) => x.type !== "matching").slice(0, 1),
  ];
}

fs.writeFileSync(
  file,
  "/** Logic pilot */\nexport default " + JSON.stringify(p, null, 2) + ";\n",
  "utf8",
);
console.log(
  "patched",
  u2.byLevel["1"].practice.map((x) => x.type).join(","),
  u1.byLevel["3"].practice.map((x) => x.type).join(","),
);
