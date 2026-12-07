/**
 * Build Study Desk editorial layer on top of japan-heritage-seed.
 * Themes + learner tips stay local — we reframe external stories for this app.
 */
import fs from "fs";

const seed = JSON.parse(fs.readFileSync("src/data/japan-heritage-seed.json", "utf8"));

const THEME_RULES = [
  { id: "tea", label: "Trà", re: /trà|茶|tea|抹茶|煎茶/i },
  { id: "sea", label: "Biển", re: /biển|hải|vịnh|cảng|eo|船|海|島|cá voi|cá thu|kitamae|sóng/i },
  { id: "craft", label: "Thủ công", re: /thủ công|nghề|gốm|sứ|tơ|lụa|dệt|lò|kiriko|chirimen|tatara|shoyu|nước tương|mộc|thợ/i },
  { id: "faith", label: "Tâm linh", re: /đền|chùa|hành hương|thần|tư tế|thiền|lễ|cầu nguyện|祈|寺|神社|88/i },
  { id: "castle", label: "Thành phố", re: /thành|phố|edo|samurai|nobunaga|kinh đô|城|町|kamakura|meiji|hải quân/i },
  { id: "road", label: "Đường xưa", re: /đường|phố cổ|nakasendo|quốc lộ|hành trình|往来|街道|通/i },
  { id: "farm", label: "Đất & lúa", re: /lúa|nông|rừng|đất|cánh đồng|米|森|asak/i },
  { id: "learn", label: "Học đường", re: /học|giáo dục|lễ nghĩa|trường|学ぶ|教育/i },
  { id: "women", label: "Phụ nữ", re: /phụ nữ|nữ|kakaa|saiō|saiku|婦|女/i },
  { id: "island", label: "Đảo", re: /đảo|okinawa|awaji|iki|tsushima|goto|島/i },
];

const TIP_BY_THEME = {
  tea: "Học JP: đọc tên lò/trà to → thêm thẻ Desk (địa danh + 1 động từ lịch sự).",
  sea: "Học JP: lấy 2 từ biển/cảng trong câu chuyện → gắn nghĩa VI ngắn trên thẻ.",
  craft: "Học JP: ghi tên nghề + một vật liệu → ôn như từ vựng đời sống.",
  faith: "Học JP: chép 1 cụm lễ/đền (JP) → nghĩa VI theo góc văn hóa, không dịch máy.",
  castle: "Học JP: nối tên thành/phố với kanji đã học → thêm thẻ gốc culture.",
  road: "Học JP: nhớ 1 địa danh trên đường xưa → dùng làm flashcard lộ trình.",
  farm: "Học JP: từ nông nghiệp/đất thường gặp N5–N4 — thêm 2 thẻ từ câu chuyện.",
  learn: "Học JP: đây là “meta” học đường Nhật — ghi 1 thành ngữ/ý niệm lễ nghĩa.",
  women: "Học JP: chú ý cách xưng hô/vai trò trong câu chuyện → 1 thẻ ngữ cảnh.",
  island: "Học JP: tên đảo + phương hướng → luyện đọc địa danh tiếng Nhật.",
};

const FALLBACK_TIP =
  "Học JP trên Study Desk: đọc tên JP → thêm thẻ từ di sản → ôn lại trong Review.";

function themesFor(item) {
  const hay = [item.titleVi, item.descVi, item.name, item.subname, item.areas]
    .filter(Boolean)
    .join(" ");
  const found = [];
  for (const t of THEME_RULES) {
    if (t.re.test(hay)) found.push({ id: t.id, label: t.label });
  }
  if (!found.length) found.push({ id: "castle", label: "Di sản" });
  return found.slice(0, 3);
}

function angleFor(item, themes) {
  const place = (item.areas || "").split(",")[0] || "Nhật Bản";
  const theme = themes[0]?.label || "di sản";
  const title = item.titleVi || item.name;
  return `Góc Study Desk: đọc chậm “${title}” — gắn ${theme.toLowerCase()} với địa danh quanh ${place.replace(/県|府|都|道/g, "")}, rồi lưu thẻ để ôn cùng lộ trình JP.`;
}

const byId = {};
for (const item of seed) {
  const themes = themesFor(item);
  const tip =
    TIP_BY_THEME[themes[0]?.id] || FALLBACK_TIP;
  byId[String(item.id)] = {
    themes: themes.map((t) => t.label),
    tipVi: tip,
    angleVi: angleFor(item, themes),
  };
}

const out = {
  version: 1,
  attribution:
    "Study Desk editorial layer (themes, learner tips). Story titles/descriptions adapted in Vietnamese from Japan Heritage seed (MIT / code4fukui).",
  byId,
};

fs.writeFileSync("src/data/culture-desk-layer.json", JSON.stringify(out, null, 2));
console.log("wrote culture-desk-layer.json", Object.keys(byId).length, "items");
