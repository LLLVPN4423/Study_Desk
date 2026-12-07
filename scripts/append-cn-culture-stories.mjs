/**
 * Append more Study Desk CN culture stories onto existing china seeds.
 * Usage: node scripts/append-cn-culture-stories.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const seedPath = path.join(root, "src", "data", "china-heritage-seed.json");
const layerPath = path.join(root, "src", "data", "culture-cn-desk-layer.json");

const MORE = [
  {
    id: 9031,
    name: "元宵节 · 灯会",
    subname: "Nguyên Tiêu — đèn lồng & bánh ngọt",
    areas: "Beijing",
    url: "https://zh.wikipedia.org/wiki/%E5%85%83%E5%AE%B5%E8%8A%82",
    titleVi: "Tết Nguyên Tiêu · hội đèn",
    descVi:
      "Rằm tháng Giêng: đèn lồng, câu đố, bánh ngọt nhân. Học: 元宵 Yuánxiāo, 灯笼 dēnglong, 汤圆 tāngyuán.",
    themes: ["Lễ hội", "Đèn"],
    tipVi: "Học 灯笼 + 汤圆 rồi thêm thẻ ZH.",
    angleVi: "Góc Desk: nối Nguyên Tiêu với nhịp Tết đã học (春节).",
  },
  {
    id: 9032,
    name: "清明 · 踏青",
    subname: "Thanh Minh — tảo mộ & dạo xuân",
    areas: "Jiangsu",
    url: "https://zh.wikipedia.org/wiki/%E6%B8%85%E6%98%8E%E8%8A%82",
    titleVi: "Tiết Thanh Minh",
    descVi:
      "Tảo mộ, ăn bánh xanh, đi dạo mùa xuân. Học: 清明 Qīngmíng, 扫墓 sǎomù, 踏青 tàqīng.",
    themes: ["Lễ hội", "Gia đình"],
    tipVi: "3 từ Thanh Minh → thẻ theo mùa.",
    angleVi: "Góc Desk: lịch nông nghiệp Trung Hoa trên thẻ Review.",
  },
  {
    id: 9033,
    name: "重阳 · 登高",
    subname: "Trùng Dương — leo cao",
    areas: "Shandong",
    url: "https://zh.wikipedia.org/wiki/%E9%87%8D%E9%98%B3%E8%8A%82",
    titleVi: "Tết Trùng Dương",
    descVi:
      "Leo núi, hoa cúc, kính già. Học: 重阳 Chóngyáng, 登高 dēnggāo, 菊花 júhuā.",
    themes: ["Lễ hội", "Núi"],
    tipVi: "Gắn 登高 với Thái Sơn / núi thiêng.",
    angleVi: "Góc Desk: lễ hội + địa danh núi trên bản đồ Hoa Bắc/Đông.",
  },
  {
    id: 9034,
    name: "相声与评书",
    subname: "Tương thanh & bình thư",
    areas: "Beijing",
    url: "https://zh.wikipedia.org/wiki/%E8%AF%84%E4%B9%A6",
    titleVi: "Tương thanh & kể chuyện",
    descVi:
      "Nghệ thuật miệng Bắc Kinh: nhịp, cười, nhân vật. Học: 评书 píngshū, 相声 xiàngsheng, 捧场 pěngchǎng.",
    themes: ["Nghệ thuật", "Khẩu ngữ"],
    tipVi: "Nghe 1 đoạn; ghi 3 từ hội thoại.",
    angleVi: "Góc Desk: luyện nghe khẩu ngữ sau Kinh kịch.",
  },
  {
    id: 9035,
    name: "围棋与象棋",
    subname: "Cờ vây & cờ tướng",
    areas: "Henan",
    url: "https://zh.wikipedia.org/wiki/%E5%9B%B4%E6%A3%8B",
    titleVi: "Cờ vây và cờ tướng",
    descVi:
      "Trò chơi chiến lược cổ: bàn cờ, quân, thế. Học: 围棋 wéiqí, 象棋 xiàngqí, 棋盘 qípán.",
    themes: ["Trò chơi", "Trí tuệ"],
    tipVi: "Học tên quân cờ tướng cơ bản.",
    angleVi: "Góc Desk: từ vựng “bàn cờ” gắn văn hóa học đường.",
  },
  {
    id: 9036,
    name: "中医入门",
    subname: "Đông y — khí huyết & thảo dược",
    areas: "Sichuan",
    url: "https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%8C%BB",
    titleVi: "Nhập môn Đông y",
    descVi:
      "Khái niệm khí, huyệt, thuốc Bắc phổ biến. Học: 中医 Zhōngyī, 气血 qìxuè, 草药 cǎoyào.",
    themes: ["Sức khỏe", "Tri thức"],
    tipVi: "3 từ cơ thể + 1 từ thuốc thảo.",
    angleVi: "Góc Desk: nối với Thái cực / dưỡng sinh đã có.",
  },
  {
    id: 9037,
    name: "京剧脸谱颜色",
    subname: "Màu mặt nạ Kinh kịch",
    areas: "Beijing",
    url: "https://zh.wikipedia.org/wiki/%E8%84%B8%E8%B0%B1",
    titleVi: "Màu sắc mặt nạ Kinh kịch",
    descVi:
      "Đỏ trung thành, trắng gian, đen ngay thẳng. Học: 红色 hóngsè, 白色 báisè, 黑色 hēisè, 忠奸 zhōngjiān.",
    themes: ["Nghệ thuật", "Màu sắc"],
    tipVi: "Học màu + tính cách nhân vật trên 1 thẻ.",
    angleVi: "Góc Desk: mở rộng thẻ 京剧 đã có.",
  },
  {
    id: 9038,
    name: "苏绣与顾绣",
    subname: "Thêu Tô · kim chỉ Giang Nam",
    areas: "Jiangsu",
    url: "https://zh.wikipedia.org/wiki/%E8%8B%8F%E7%BB%A3",
    titleVi: "Thêu Tô Châu",
    descVi:
      "Thêu hai mặt, họa tiết hoa chim. Học: 苏绣 Sūxiù, 刺绣 cìxiù, 丝线 sīxiàn.",
    themes: ["Thủ công", "Giang Nam"],
    tipVi: "Từ chỉ / thêu / họa tiết.",
    angleVi: "Góc Desk: thủ công Giang Tô cạnh vườn & vân cẩm.",
  },
  {
    id: 9039,
    name: "剪纸艺术",
    subname: "Cắt giấy — đỏ cửa sổ",
    areas: "Shaanxi",
    url: "https://zh.wikipedia.org/wiki/%E5%89%AA%E7%BA%B8",
    titleVi: "Nghệ thuật cắt giấy",
    descVi:
      "Họa tiết Tết trên cửa sổ giấy đỏ. Học: 剪纸 jiǎnzhǐ, 窗花 chuānghuā, 对称 duìchèn.",
    themes: ["Thủ công", "Lễ hội"],
    tipVi: "Học động từ 剪 + danh từ trang trí.",
    angleVi: "Góc Desk: gắn với Tết và phong tục dân gian.",
  },
  {
    id: 9040,
    name: "皮影戏",
    subname: "Múa rối bóng",
    areas: "Shaanxi",
    url: "https://zh.wikipedia.org/wiki/%E7%9A%AE%E5%BD%B1%E6%88%8F",
    titleVi: "Hí rối bóng",
    descVi:
      "Hình da thú, đèn dầu, kể chuyện. Học: 皮影 píyǐng, 戏台 xìtái, 灯影 dēngyǐng.",
    themes: ["Nghệ thuật", "Dân gian"],
    tipVi: "2 từ sân khấu dân gian → thẻ.",
    angleVi: "Góc Desk: nghệ thuật Thiểm Tây ngoài binh mã.",
  },
  {
    id: 9041,
    name: "潮汕工夫茶",
    subname: "Trà Triều Sán",
    areas: "Guangdong",
    url: "https://zh.wikipedia.org/wiki/%E6%BD%AE%E6%B1%95",
    titleVi: "Trà công phu Triều Sán",
    descVi:
      "Nghi thức trà đậm đà miền duyên hải. Học: 潮汕 Cháoshàn, 乌龙 wūlóng, 冲茶 chōngchá.",
    themes: ["Trà", "Hoa Nam"],
    tipVi: "So sánh với trà Phúc Kiến trên 1 thẻ.",
    angleVi: "Góc Desk: mở rộng lớp trà đã có ở Hoa Nam.",
  },
  {
    id: 9042,
    name: "东北二人转",
    subname: "Nghệ thuật kể hát Đông Bắc",
    areas: "Jilin",
    url: "https://zh.wikipedia.org/wiki/%E4%BA%8C%E4%BA%BA%E8%BD%AC",
    titleVi: "Errenzhuan · Đông Bắc",
    descVi:
      "Đôi nghệ sĩ hát–kể hài hước. Học: 二人转 èrrénzhuàn, 东北话 Dōngběihuà, 幽默 yōumò.",
    themes: ["Nghệ thuật", "Đông Bắc"],
    tipVi: "1 từ phương ngữ + 1 từ sân khấu.",
    angleVi: "Góc Desk: làm dày vùng Đông Bắc trên map.",
  },
  {
    id: 9043,
    name: "西湖龙井",
    subname: "Trà Long Tỉnh Tây Hồ",
    areas: "Zhejiang",
    url: "https://zh.wikipedia.org/wiki/%E9%BE%99%E4%BA%95%E8%8C%B6",
    titleVi: "Long Tỉnh · trà Tây Hồ",
    descVi:
      "Trà xanh danh tiếng quanh Hàng Châu. Học: 龙井 Lóngjǐng, 绿茶 lǜchá, 茶园 cháyuán.",
    themes: ["Trà", "Cảnh quan"],
    tipVi: "Nối 龙井 với di sản Tây Hồ.",
    angleVi: "Góc Desk: cảnh quan + ẩm thực Chiết Giang.",
  },
  {
    id: 9044,
    name: "敦煌飞天课",
    subname: "Học từ bích họa phi thiên",
    areas: "Gansu",
    url: "https://zh.wikipedia.org/wiki/%E9%A3%9E%E5%A4%A9",
    titleVi: "Bài học phi thiên Đôn Hoàng",
    descVi:
      "Tư thế bay, dải lụa, nhạc cụ trên tường hang. Học: 飞天 fēitiān, 飘带 piāodài, 乐伎 yuèjì.",
    themes: ["Nghệ thuật", "Tơ lụa"],
    tipVi: "Sau Mạc Cao: thêm 2 từ nghệ thuật.",
    angleVi: "Góc Desk: lớp sâu hơn cho mục nhạc múa Đôn Hoàng.",
  },
  {
    id: 9045,
    name: "客家围屋",
    subname: "Nhà vây Hakka",
    areas: "Guangdong",
    url: "https://zh.wikipedia.org/wiki/%E5%9B%B4%E5%B1%8B",
    titleVi: "Nhà vây khách gia",
    descVi:
      "Kiến trúc phòng thủ cộng đồng Hakka (ngoài thổ lâu). Học: 围屋 wéiwū, 客家 Kèjiā, 宗族 zōngzú.",
    themes: ["Kiến trúc", "Hakka"],
    tipVi: "So sánh 围屋 / 土楼 trên thẻ.",
    angleVi: "Góc Desk: mở rộng kiến trúc Hoa Nam.",
  },
  {
    id: 9046,
    name: "苗族银饰",
    subname: "Trang sức bạc dân tộc Miao",
    areas: "Guizhou",
    url: "https://zh.wikipedia.org/wiki/%E8%8B%97%E6%97%8F",
    titleVi: "Bạc trang sức Miao",
    descVi:
      "Mũ bạc, vòng, lễ hội dân tộc. Học: 苗族 Miáozú, 银饰 yínshì, 节日 jiérì.",
    themes: ["Dân tộc", "Thủ công"],
    tipVi: "3 từ trang phục dân tộc.",
    angleVi: "Góc Desk: làm giàu Quý Châu ngoài Đan Hà/Phạn Tịnh.",
  },
  {
    id: 9047,
    name: "维吾尔木卡姆",
    subname: "Muqam — nhạc Tân Cương",
    areas: "Xinjiang",
    url: "https://zh.wikipedia.org/wiki/%E7%BB%B4%E5%90%BE%E5%B0%94%E6%9C%A8%E5%8D%A1%E5%A7%86",
    titleVi: "Muqam Uyghur",
    descVi:
      "Bộ nhạc–múa cổ điển Tân Cương. Học: 木卡姆 mùkǎmǔ, 维吾尔 Wéiwú'ěr, 乐器 yuèqì.",
    themes: ["Âm nhạc", "Dân tộc"],
    tipVi: "1 nhạc cụ + 1 từ dân tộc.",
    angleVi: "Góc Desk: văn hóa sống trên hành lang Tơ lụa.",
  },
  {
    id: 9048,
    name: "南京盐水鸭",
    subname: "Vịt muối Nam Kinh",
    areas: "Jiangsu",
    url: "https://zh.wikipedia.org/wiki/%E7%9B%90%E6%B0%B4%E9%B8%AD",
    titleVi: "Vịt muối Nam Kinh",
    descVi:
      "Đặc sản ẩm thực Giang Tô. Học: 盐水鸭 yánshuǐyā, 南京 Nánjīng, 美食 měishí.",
    themes: ["Ẩm thực", "Thành phố"],
    tipVi: "Từ món ăn + địa danh.",
    angleVi: "Góc Desk: ẩm thực cạnh vân cẩm & thủy hương.",
  },
  {
    id: 9049,
    name: "青岛啤酒与海风",
    subname: "Thanh Đảo — bia & gió biển",
    areas: "Shandong",
    url: "https://zh.wikipedia.org/wiki/%E9%9D%92%E5%B2%9B%E5%B8%82",
    titleVi: "Thanh Đảo · biển và bia",
    descVi:
      "Thành phố cảng, kiến trúc thuộc địa, lễ hội bia. Học: 青岛 Qīngdǎo, 啤酒 píjiǔ, 海风 hǎifēng.",
    themes: ["Thành phố", "Biển"],
    tipVi: "Từ biển + thành phố Sơn Đông.",
    angleVi: "Góc Desk: cân bằng Nho giáo Sơn Đông với đô thị hiện đại.",
  },
  {
    id: 9050,
    name: "天津狗不理",
    subname: "Bánh bao Gǒubùlǐ",
    areas: "Tianjin",
    url: "https://zh.wikipedia.org/wiki/%E7%8B%97%E4%B8%8D%E7%90%86",
    titleVi: "Bánh bao Gǒubùlǐ Thiên Tân",
    descVi:
      "Thương hiệu dimsum Bắc phương nổi tiếng. Học: 包子 bāozi, 天津 Tiānjīn, 老字号 lǎozìhào.",
    themes: ["Ẩm thực", "Thương hiệu"],
    tipVi: "Học 包子 + cách gọi món.",
    angleVi: "Góc Desk: ẩm thực Hoa Bắc cạnh khúc nghệ.",
  },
  {
    id: 9051,
    name: "洛阳牡丹",
    subname: "Mẫu đơn Lạc Dương",
    areas: "Henan",
    url: "https://zh.wikipedia.org/wiki/%E7%89%A1%E4%B8%B9",
    titleVi: "Hoa mẫu đơn Lạc Dương",
    descVi:
      "Lễ hội hoa, biểu tượng phú quý. Học: 牡丹 mǔdan, 洛阳 Luòyáng, 花会 huāhuì.",
    themes: ["Lễ hội", "Hoa"],
    tipVi: "Nối với Long Môn / cố đô Hà Nam.",
    angleVi: "Góc Desk: văn hóa hoa cạnh thạch窟.",
  },
  {
    id: 9052,
    name: "武夷岩茶课",
    subname: "Học trà đá Vũ Di",
    areas: "Fujian",
    url: "https://zh.wikipedia.org/wiki/%E5%B2%A9%E8%8C%B6",
    titleVi: "Trà đá Vũ Di",
    descVi:
      "Hương khoáng của núi đá Phúc Kiến. Học: 岩茶 yánchá, 大红袍 Dàhóngpáo, 茶香 cháxiāng.",
    themes: ["Trà", "Núi"],
    tipVi: "Sau di sản Vũ Di: thêm thẻ trà.",
    angleVi: "Góc Desk: lớp trà sâu cho Hoa Đông.",
  },
  {
    id: 9053,
    name: "哈尔滨俄式风情",
    subname: "Cáp Nhĩ Tân — dấu ấn Nga",
    areas: "Heilongjiang",
    url: "https://zh.wikipedia.org/wiki/%E5%93%88%E5%B0%94%E6%BB%A8%E5%B8%82",
    titleVi: "Phong vị Nga ở Cáp Nhĩ Tân",
    descVi:
      "Nhà thờ, bánh mì, đại lộ trung ương. Học: 哈尔滨 Hā'ěrbīn, 面包 miànbāo, 建筑 jiànzhù.",
    themes: ["Thành phố", "Giao thoa"],
    tipVi: "2 từ kiến trúc + 1 món.",
    angleVi: "Góc Desk: Đông Bắc ngoài tuyết — giao thoa văn hóa.",
  },
  {
    id: 9054,
    name: "厦门南音",
    subname: "Nam âm Hạ Môn",
    areas: "Fujian",
    url: "https://zh.wikipedia.org/wiki/%E5%8D%97%E9%9F%B3",
    titleVi: "Nam âm · nhạc cổ Phúc Kiến",
    descVi:
      "Nhạc thính phòng Min Nam cổ. Học: 南音 Nányīn, 厦门 Xiàmén, 古乐 gǔyuè.",
    themes: ["Âm nhạc", "Biển"],
    tipVi: "Nối với Cổ Lãng Dữ / Tuyền Châu.",
    angleVi: "Góc Desk: âm nhạc duyên hải Hoa Đông.",
  },
  {
    id: 9055,
    name: "长沙湘菜夜市",
    subname: "Ẩm thực Hồ Nam về đêm",
    areas: "Hunan",
    url: "https://zh.wikipedia.org/wiki/%E6%B9%98%E8%8F%9C",
    titleVi: "Ẩm thực Tương · đêm Trường Sa",
    descVi:
      "Cay, lên men, nhịp chợ đêm. Học: 湘菜 Xiāngcài, 辣椒 làjiāo, 夜市 yèshì.",
    themes: ["Ẩm thực", "Đêm"],
    tipVi: "So sánh 川菜 / 湘菜 trên thẻ.",
    angleVi: "Góc Desk: làm đầy Hoa Trung bằng đời sống phố.",
  },
];

const seed = JSON.parse(fs.readFileSync(seedPath, "utf8"));
const layer = JSON.parse(fs.readFileSync(layerPath, "utf8"));
const byId = layer.byId || {};

const have = new Set(seed.map((x) => Number(x.id)));
let added = 0;
for (const e of MORE) {
  if (have.has(e.id)) continue;
  seed.push({
    id: e.id,
    name: e.name,
    subname: e.subname,
    areas: e.areas,
    url: e.url,
    titleVi: e.titleVi,
    descVi: e.descVi,
  });
  byId[String(e.id)] = {
    themes: e.themes,
    tipVi: e.tipVi,
    angleVi: e.angleVi,
  };
  added++;
}

fs.writeFileSync(seedPath, `${JSON.stringify(seed, null, 2)}\n`);
fs.writeFileSync(layerPath, `${JSON.stringify({ ...layer, byId }, null, 2)}\n`);
console.log("china seed", seed.length, "added", added, "layer", Object.keys(byId).length);
