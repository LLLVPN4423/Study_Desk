/**
 * Build China culture seeds from Atlas of China UNESCO open data (CC BY 4.0).
 * Usage: node scripts/build-china-culture.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const url = "https://www.atlasofchina.com/data/unesco-world-heritage-sites.json";

const VI = {
  "The Great Wall": "Vạn Lý Trường Thành",
  "Imperial Palaces of the Ming and Qing Dynasties in Beijing and Shenyang":
    "Cố Cung Bắc Kinh & Thẩm Dương",
  "Mausoleum of the First Qin Emperor": "Lăng Tần Thủy Hoàng",
  "Mogao Caves": "Hang Mạc Cao",
  "Mount Tai": "Thái Sơn",
  "Peking Man Site at Zhoukoudian": "Di chỉ người Bắc Kinh Chu Khẩu Điếm",
  Huangshan: "Hoàng Sơn",
  "Jiuzhaigou Valley Scenic and Historic Interest Area": "Cửu Trại Câu",
  "Huanglong Scenic and Historic Interest Area": "Hoàng Long",
  "Wulingyuan Scenic and Historic Interest Area": "Vũ Lăng Nguyên",
  "Historic Ensemble of the Potala Palace, Lhasa": "Cung Potala (Lhasa)",
  "Temple and Cemetery of Confucius and the Kong Family Mansion in Qufu":
    "Khổng Miếu · Khổng Lâm · Khổng Phủ",
  "Classical Gardens of Suzhou": "Vườn cổ Tô Châu",
  "Old Town of Lijiang": "Cổ trấn Lệ Giang",
  "Summer Palace": "Di Hòa Viên",
  "Temple of Heaven": "Thiên Đàn",
  "West Lake Cultural Landscape of Hangzhou": "Tây Hồ Hàng Châu",
  "Fujian Tulou sites": "Thổ lâu Phúc Kiến",
  "Mount Wutai": "Ngũ Đài Sơn",
  "Longmen Grottoes": "Long Môn thạch窟",
  "Yungang Grottoes": "Vân Cương thạch窟",
  "The Grand Canal": "Đại Vận Hà",
  "Silk Roads: the Routes Network of Chang'an-Tianshan Corridor":
    "Con đường Tơ lụa Trường An–Thiên Sơn",
  "Central Axis of Beijing": "Trục trung tâm Bắc Kinh",
  "Mount Emei Scenic Area, including Leshan Giant Buddha Scenic Area":
    "Nga My Sơn · Phật Lạc Sơn",
  "Ancient City of Ping Yao": "Cổ thành Bình Dao",
  "Dazu Rock Carvings": "Đại Túc thạch khắc",
  "Honghe Hani Rice Terraces": "Ruộng bậc thang Hà Ni",
  "Kulangsu, a Historic International Settlement": "Cổ Lãng Dữ",
  "Quanzhou: Emporium of the World in Song-Yuan China":
    "Tuyền Châu — thương cảng Tống–Nguyên",
};

const themesByRegion = {
  Beijing: ["Kinh thành", "Hoàng gia"],
  Sichuan: ["Thiên nhiên", "Phật giáo"],
  Yunnan: ["Thiên nhiên", "Dân tộc"],
  Fujian: ["Kiến trúc", "Biển"],
  Zhejiang: ["Cảnh quan", "Di sản"],
  Jiangsu: ["Vườn", "Kênh"],
  Shandong: ["Nho giáo", "Núi thiêng"],
  Shaanxi: ["Cổ đại", "Tơ lụa"],
  Henan: ["Khảo cổ"],
  Shanxi: ["Đền", "Thạch窟"],
  Tibet: ["Phật giáo"],
  Anhui: ["Thôn cổ", "Núi"],
  Hubei: ["Đạo giáo", "Thiên nhiên"],
  Hunan: ["Thiên nhiên"],
  Guangdong: ["Thương mại"],
  Guangxi: ["Karst"],
  Guizhou: ["Thiên nhiên"],
  Jiangxi: ["Núi", "Nghề"],
  Gansu: ["Tơ lụa"],
  Chongqing: ["Thạch khắc"],
  "Inner Mongolia": ["Thiên nhiên"],
  Qinghai: ["Thiên nhiên"],
  Xinjiang: ["Tơ lụa"],
  Ningxia: ["Lăng mộ"],
  Jilin: ["Khảo cổ"],
  Hebei: ["Hoàng gia"],
};

const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const j = await res.json();
const rows = (j.rows || []).slice(0, 48);

const seed = rows.map((r, i) => ({
  id: Number(r.whs_id) || 1000 + i,
  name: r.name_zh || r.name,
  subname: r.name,
  areas: r.region || "",
  url: r.wikipedia
    ? `https://en.wikipedia.org/wiki/${encodeURIComponent(r.wikipedia)}`
    : `https://whc.unesco.org/en/list/${r.whs_id}`,
  titleVi: VI[r.name] || r.name,
  descVi: `Di sản UNESCO tại ${r.region || "Trung Quốc"} (năm ${r.year}). Học ZH: đọc tên chữ Hán → pinyin → thêm thẻ SRS.`,
}));

const byId = {};
for (const r of rows) {
  const id = String(Number(r.whs_id) || 0);
  byId[id] = {
    themes: themesByRegion[r.region] || ["Di sản"],
    tipVi:
      "Đọc tên ZH to + thêm thẻ, rồi ôn trong Review track ZH (HSK / desk).",
    angleVi:
      "Góc Study Desk: biến di sản Trung thành thẻ học tiếng Trung của bạn.",
  };
}

fs.writeFileSync(
  path.join(root, "src/data/china-heritage-seed.json"),
  `${JSON.stringify(seed, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(root, "src/data/culture-cn-desk-layer.json"),
  `${JSON.stringify({ byId }, null, 2)}\n`,
);
console.log("china seed", seed.length, "layer", Object.keys(byId).length);
