/**
 * Build China culture seeds from Atlas of China UNESCO open data (CC BY 4.0)
 * + Study Desk editorial culture stories (original, free).
 *
 * Usage: node scripts/build-china-culture.mjs
 *
 * Prefers tmp/culture-src/unesco-china.json; falls back to network fetch.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const localAtlas = path.join(root, "tmp", "culture-src", "unesco-china.json");
const atlasUrl = "https://www.atlasofchina.com/data/unesco-world-heritage-sites.json";

/** Vietnamese titles for UNESCO English names (Atlas `name`). */
const VI_TITLE = {
  "Imperial Palaces of the Ming and Qing Dynasties in Beijing and Shenyang":
    "Cố Cung Bắc Kinh & Thẩm Dương",
  "Mausoleum of the First Qin Emperor": "Lăng Tần Thủy Hoàng",
  "Mogao Caves": "Hang Mạc Cao",
  "Mount Tai": "Thái Sơn",
  "Peking Man Site at Zhoukoudian": "Di chỉ người Bắc Kinh · Chu Khẩu Điếm",
  "The Great Wall": "Vạn Lý Trường Thành",
  Huangshan: "Hoàng Sơn",
  "Huanglong Scenic and Historic Interest Area": "Hoàng Long",
  "Jiuzhaigou Valley Scenic and Historic Interest Area": "Cửu Trại Câu",
  "Wulingyuan Scenic and Historic Interest Area": "Vũ Lăng Nguyên",
  "Ancient Building Complex in the Wudang Mountains": "Vũ Đang Sơn · kiến trúc cổ",
  "Chengde Mountain Resort and its outlying temples": "Tị Thử Sơn Trang Thừa Đức",
  "Historic Ensemble of the Potala Palace, Lhasa": "Cung Potala · Lhasa",
  "Temple and Cemetery of Confucius and the Kong Family Mansion in Qufu":
    "Khổng Miếu · Khổng Lâm · Khổng Phủ (Khúc Phụ)",
  "Lushan National Park": "Lư Sơn",
  "Mount Emei Scenic Area, including Leshan Giant Buddha Scenic Area":
    "Nga My Sơn · Phật lớn Lạc Sơn",
  "Ancient City of Ping Yao": "Cổ thành Bình Dao",
  "Classical Gardens of Suzhou": "Vườn cổ Tô Châu",
  "Old Town of Lijiang": "Cổ trấn Lệ Giang",
  "Summer Palace": "Di Hòa Viên",
  "Temple of Heaven": "Thiên Đàn",
  "Dazu Rock Carvings": "Đại Túc thạch khắc",
  "Wuyi Mountains": "Vũ Di Sơn",
  "Ancient Villages in Southern Anhui - Xidi and Hongcun":
    "Làng cổ An Huy · Tây Đệ & Hồng Thôn",
  "Imperial Tombs of the Ming and Qing Dynasties": "Lăng mộ hoàng gia Minh–Thanh",
  "Longmen Grottoes": "Long Môn thạch窟",
  "Mount Qingcheng and the Dujiangyan Irrigation System":
    "Thanh Thành Sơn · Đô Giang Yển",
  "Yungang Grottoes": "Vân Cương thạch窟",
  "Three Parallel Rivers of Yunnan Protected Areas": "Tam Giang Tịnh Lưu (Vân Nam)",
  "Capital Cities and Tombs of the Ancient Koguryo Kingdom":
    "Cố đô & lăng Koguryo",
  "Historic Centre of Macao": "Trung tâm lịch sử Ma Cao",
  "Sichuan Giant Panda Sanctuaries": "Khu bảo tồn gấu trúc Tứ Xuyên",
  "Yin Xu": "Ân Khư",
  "Kaiping Diaolou and Villages": "Điếu lâu Khai Bình",
  "South China Karst": "Karst Nam Trung Quốc",
  "Fujian Tulou sites": "Thổ lâu Phúc Kiến",
  "Mount Sanqingshan National Park": "Tam Thanh Sơn",
  "Mount Wutai": "Ngũ Đài Sơn",
  "China Danxia": "Đan Hà Trung Quốc",
  'Historic Monuments of Dengfeng in “The Centre of Heaven and Earth”':
    "Đăng Phong · “Thiên địa chi trung”",
  "Historic Monuments of Dengfeng in \"The Centre of Heaven and Earth\"":
    "Đăng Phong · “Thiên địa chi trung”",
  "West Lake Cultural Landscape of Hangzhou": "Tây Hồ Hàng Châu",
  "Chengjiang Fossil Site": "Di chỉ hóa thạch Trừng Giang",
  "Site of Xanadu": "Thượng Đô (Nguyên)",
  "Honghe Hani Rice Terraces": "Ruộng bậc thang Hà Ni · Hồng Hà",
  "Xinjiang Tianshan": "Thiên Sơn Tân Cương",
  "Silk Roads: the Routes Network of Chang'an-Tianshan Corridor":
    "Con đường Tơ lụa · Trường An–Thiên Sơn",
  "The Grand Canal": "Đại Vận Hà",
  "Tusi Sites": "Di chỉ Thổ ty",
  "Hubei Shennongjia": "Thần Nông Giá (Hồ Bắc)",
  "Zuojiang Huashan Rock Art Cultural Landscape": "Hoa Sơn nham họa · Tả Giang",
  "Kulangsu, a Historic International Settlement": "Cổ Lãng Dữ",
  "Qinghai Hoh Xil": "Koha Xil · Thanh Hải",
  Fanjingshan: "Phạn Tịnh Sơn",
  "Archaeological Ruins of Liangzhu City": "Di chỉ thành Lương Chử",
  "Migratory Bird Sanctuaries along the Coast of Yellow Sea-Bohai Gulf of China (Phase I)":
    "Khu chim di trú Hoàng Hải–Bột Hải",
  "Quanzhou: Emporium of the World in Song-Yuan China":
    "Tuyền Châu · thương cảng Tống–Nguyên",
  "Cultural Landscape of Old Tea Forests of the Jingmai Mountain in Pu’er":
    "Rừng trà cổ Cảnh Mại · Phổ Nhĩ",
  "Cultural Landscape of Old Tea Forests of the Jingmai Mountain in Pu'er":
    "Rừng trà cổ Cảnh Mại · Phổ Nhĩ",
  "Badain Jaran Desert": "Sa mạc Badain Jaran",
  "Central Axis of Beijing": "Trục trung tâm Bắc Kinh",
  "Xixia Imperial Tombs": "Lăng Tây Hạ",
  "Jingdezhen Handicraft Porcelain Industry Sites":
    "Di chỉ nghề sứ Cảnh Đức Trấn",
};

const REGION_VI = {
  Anhui: "An Huy",
  Beijing: "Bắc Kinh",
  Chongqing: "Trùng Khánh",
  Fujian: "Phúc Kiến",
  Gansu: "Cam Túc",
  Guangdong: "Quảng Đông",
  Guangxi: "Quảng Tây",
  Guizhou: "Quý Châu",
  Hebei: "Hà Bắc",
  Henan: "Hà Nam",
  Hubei: "Hồ Bắc",
  Hunan: "Hồ Nam",
  "Inner Mongolia": "Nội Mông",
  Jiangsu: "Giang Tô",
  Jiangxi: "Giang Tây",
  Jilin: "Cát Lâm",
  Ningxia: "Ninh Hạ",
  Qinghai: "Thanh Hải",
  Shaanxi: "Thiểm Tây",
  Shandong: "Sơn Đông",
  Shanxi: "Sơn Tây",
  Sichuan: "Tứ Xuyên",
  Tibet: "Tây Tạng",
  Xinjiang: "Tân Cương",
  Yunnan: "Vân Nam",
  Zhejiang: "Chiết Giang",
  Shanghai: "Thượng Hải",
  Tianjin: "Thiên Tân",
  Liaoning: "Liêu Ninh",
  Heilongjiang: "Hắc Long Giang",
  Hainan: "Hải Nam",
  Macao: "Ma Cao",
  "Hong Kong": "Hồng Kông",
};

const THEMES_BY_REGION = {
  Beijing: ["Kinh thành", "Hoàng gia"],
  Sichuan: ["Thiên nhiên", "Phật giáo"],
  Yunnan: ["Thiên nhiên", "Dân tộc"],
  Fujian: ["Kiến trúc", "Biển"],
  Zhejiang: ["Cảnh quan", "Di sản"],
  Jiangsu: ["Vườn", "Kênh"],
  Shandong: ["Nho giáo", "Núi thiêng"],
  Shaanxi: ["Cổ đại", "Tơ lụa"],
  Henan: ["Khảo cổ", "Kinh đô"],
  Shanxi: ["Đền", "Thạch窟"],
  Tibet: ["Phật giáo", "Cao nguyên"],
  Anhui: ["Thôn cổ", "Núi"],
  Hubei: ["Đạo giáo", "Thiên nhiên"],
  Hunan: ["Thiên nhiên", "Thổ ty"],
  Guangdong: ["Thương mại", "Hải ngoại"],
  Guangxi: ["Karst", "Nham họa"],
  Guizhou: ["Thiên nhiên", "Đan Hà"],
  Jiangxi: ["Núi", "Nghề sứ"],
  Gansu: ["Tơ lụa", "Hang động"],
  Chongqing: ["Thạch khắc"],
  "Inner Mongolia": ["Thảo nguyên", "Sa mạc"],
  Qinghai: ["Cao nguyên", "Động vật"],
  Xinjiang: ["Tơ lụa", "Núi"],
  Ningxia: ["Lăng mộ", "Tây Hạ"],
  Jilin: ["Khảo cổ", "Đông Bắc"],
  Hebei: ["Hoàng gia", "Nghỉ dưỡng"],
};

/** Richer blurbs keyed by English UNESCO name. */
const DESC_VI = {
  "Imperial Palaces of the Ming and Qing Dynasties in Beijing and Shenyang":
    "Tử Cấm Thành Bắc Kinh và cung Thẩm Dương — biểu tượng quyền lực Minh–Thanh. Học ZH: 故宫 gùgōng, 宫殿 gōngdiàn; gắn với từ cung đình / lịch sử.",
  "Mausoleum of the First Qin Emperor":
    "Lăng Tần Thủy Hoàng và đội quân đất nung — bước ngoặt thống nhất Trung Hoa. Học: 兵马俑 bīngmǎyǒng, 皇帝 huángdì.",
  "Mogao Caves":
    "Hang Mạc Cao (Đôn Hoàng) — nghệ thuật Phật giáo trên Con đường Tơ lụa. Học: 敦煌 Dūnhuáng, 石窟 shíkū.",
  "Mount Tai":
    "Thái Sơn — núi thiêng ngũ nhạc, nơi đế vương tế trời. Học: 泰山 Tàishān, 朝圣 cháoshèng.",
  "Peking Man Site at Zhoukoudian":
    "Chu Khẩu Điếm — di chỉ khảo cổ người Bắc Kinh. Học: 遗址 yízhǐ, 化石 huàshí.",
  "The Great Wall":
    "Vạn Lý Trường Thành — phòng thủ biên ải và biểu tượng văn hóa. Học: 长城 Chángchéng, 关口 guānkǒu.",
  Huangshan:
    "Hoàng Sơn — biển mây, tùng kỳ, đá lạ của An Huy. Học: 黄山 Huángshān, 云海 yúnhǎi.",
  "Huanglong Scenic and Historic Interest Area":
    "Hoàng Long — bậc thang travertine màu ngọc giữa Tứ Xuyên. Học: 彩池 cǎichí, 钙华 gàihuá.",
  "Jiuzhaigou Valley Scenic and Historic Interest Area":
    "Cửu Trại Câu — hồ xanh, thác và văn hóa Tạng–Khương. Học: 九寨沟 Jiǔzhàigōu, 瀑布 pùbù.",
  "Wulingyuan Scenic and Historic Interest Area":
    "Vũ Lăng Nguyên (Trương Gia Giới) — cột đá sa thạch nổi tiếng. Học: 张家界 Zhāngjiājiè, 砂岩 shāyán.",
  "Ancient Building Complex in the Wudang Mountains":
    "Vũ Đang — núi đạo giáo và võ thuật. Học: 武当 Wǔdāng, 道教 Dàojiào, 太极 tàijí.",
  "Chengde Mountain Resort and its outlying temples":
    "Tị Thử Sơn Trang — nơi nghỉ hè Thanh triều, giao thoa dân tộc. Học: 避暑山庄 bìshǔ shānzhuāng.",
  "Historic Ensemble of the Potala Palace, Lhasa":
    "Potala và quần thể Lhasa — trung tâm Phật giáo Tạng. Học: 布达拉宫 Bùdálāgōng, 西藏 Xīzàng.",
  "Temple and Cemetery of Confucius and the Kong Family Mansion in Qufu":
    "Khúc Phụ — gốc Nho giáo: miếu, rừng và phủ họ Khổng. Học: 孔子 Kǒngzǐ, 儒家 Rújiā.",
  "Lushan National Park":
    "Lư Sơn — núi văn nhân, thơ và sương. Học: 庐山 Lúshān, 诗词 shīcí.",
  "Mount Emei Scenic Area, including Leshan Giant Buddha Scenic Area":
    "Nga My và Phật Lạc Sơn — núi Phật giáo lớn. Học: 峨眉山 Éméishān, 大佛 dàfó.",
  "Ancient City of Ping Yao":
    "Bình Dao — cổ thành ngân hàng & tường đất Sơn Tây. Học: 古城 gǔchéng, 票号 piàohào.",
  "Classical Gardens of Suzhou":
    "Vườn Tô Châu — thẩm mỹ 文人 và cảnh “núi–nước trong nhà”. Học: 园林 yuánlín, 苏州 Sūzhōu.",
  "Old Town of Lijiang":
    "Lệ Giang — phố cổ Nạp Tây, kênh và nhạc Dongba. Học: 丽江 Lìjiāng, 纳西 Nàxī.",
  "Summer Palace":
    "Di Hòa Viên — cung nghỉ hè với hồ Côn Minh. Học: 颐和园 Yíhéyuán, 长廊 chángláng.",
  "Temple of Heaven":
    "Thiên Đàn — nơi đế vương tế trời theo lịch nông nghiệp. Học: 天坛 Tiāntán, 祭天 jìtiān.",
  "Dazu Rock Carvings":
    "Đại Túc — điêu khắc đá Phật–Đạo–Nho. Học: 石刻 shíkè, 大足 Dàzú.",
  "Wuyi Mountains":
    "Vũ Di — trà đá và cảnh sông chín khúc. Học: 武夷山 Wǔyíshān, 岩茶 yánchá.",
  "Ancient Villages in Southern Anhui - Xidi and Hongcun":
    "Tây Đệ & Hồng Thôn — làng Huy Châu với tường trắng mái đen. Học: 徽派 Huīpài, 村落 cūnlùo.",
  "Imperial Tombs of the Ming and Qing Dynasties":
    "Lăng Minh–Thanh — nghi thức tang lễ đế vương. Học: 陵寝 língqǐn, 风水 fēngshuǐ.",
  "Longmen Grottoes":
    "Long Môn — hang đá Lạc Dương thời Ngụy–Đường. Học: 龙门 Lóngmén, 造像 zàoxiàng.",
  "Mount Qingcheng and the Dujiangyan Irrigation System":
    "Thanh Thành & Đô Giang Yển — đạo giáo và công trình thủy lợi cổ. Học: 都江堰 Dūjiāngyàn, 水利 shuǐlì.",
  "Yungang Grottoes":
    "Vân Cương (Đại Đồng) — nghệ thuật Phật giáo Bắc Ngụy. Học: 云冈 Yúngāng, 北魏 Běi Wèi.",
  "Three Parallel Rivers of Yunnan Protected Areas":
    "Tam Giang Tịnh Lưu — đa dạng sinh học cao nguyên Vân Nam. Học: 三江并流 Sānjiāng bìngliú.",
  "Capital Cities and Tombs of the Ancient Koguryo Kingdom":
    "Di chỉ Koguryo Đông Bắc — thành và lăng cổ. Học: 高句丽 Gāogōulì, 王城 wángchéng.",
  "Historic Centre of Macao":
    "Phố cổ Ma Cao — giao thoa Bồ–Hoa, nhà thờ và đền. Học: 澳门 Àomén, 历史城区 lìshǐ chéngqū.",
  "Sichuan Giant Panda Sanctuaries":
    "Khu gấu trúc Tứ Xuyên — bảo tồn và biểu tượng quốc gia. Học: 大熊猫 dàxióngmāo, 栖息地 qīxīdì.",
  "Yin Xu":
    "Ân Khư — kinh đô Thương, giáp cốt văn. Học: 殷墟 Yīnxū, 甲骨文 jiǎgǔwén.",
  "Kaiping Diaolou and Villages":
    "Điếu lâu Khai Bình — tháp phòng thủ kiểu Hoa–Âu. Học: 碉楼 diāolóu, 侨乡 qiáoxiāng.",
  "South China Karst":
    "Karst Nam Trung — tháp đá, hang và ruộng bậc. Học: 喀斯特 kānsītè, 峰林 fēnglín.",
  "Fujian Tulou sites":
    "Thổ lâu Phúc Kiến — nhà tròn/cộng đồng Hakka. Học: 土楼 tǔlóu, 客家 Kèjiā.",
  "Mount Sanqingshan National Park":
    "Tam Thanh Sơn — đỉnh đáGranite và đạo giáo. Học: 三清山 Sānqīngshān.",
  "Mount Wutai":
    "Ngũ Đài — một trong Tứ đại danh sơn Phật giáo. Học: 五台山 Wǔtáishān, 菩萨 púsà.",
  "China Danxia":
    "Địa mạo Đan Hà — núi đỏ và vách đứng. Học: 丹霞 Dānxiá, 地貌 dìmào.",
  'Historic Monuments of Dengfeng in “The Centre of Heaven and Earth”':
    "Đăng Phong — “trung tâm trời đất”, chùa Thiếu Lâm và đài quan. Học: 登封 Dēngfēng, 少林 Shàolín.",
  "Historic Monuments of Dengfeng in \"The Centre of Heaven and Earth\"":
    "Đăng Phong — “trung tâm trời đất”, chùa Thiếu Lâm và đài quan. Học: 登封 Dēngfēng, 少林 Shàolín.",
  "West Lake Cultural Landscape of Hangzhou":
    "Tây Hồ — cảnh quan thơ, đê và chùa Hàng Châu. Học: 西湖 Xīhú, 杭州 Hángzhōu.",
  "Chengjiang Fossil Site":
    "Trừng Giang — hóa thạch kỷ Cambri. Học: 澄江 Chéngjiāng, 寒武纪 Hánwǔjì.",
  "Site of Xanadu":
    "Thượng Đô — kinh mùa hè nhà Nguyên trên thảo nguyên. Học: 元上都 Yuán Shàngdū.",
  "Honghe Hani Rice Terraces":
    "Ruộng bậc thang Hà Ni — hệ sinh thái–văn hóa. Học: 梯田 tītián, 哈尼 Hāní.",
  "Xinjiang Tianshan":
    "Thiên Sơn Tân Cương — núi, đồng cỏ và hồ. Học: 天山 Tiānshān, 新疆 Xīnjiāng.",
  "Silk Roads: the Routes Network of Chang'an-Tianshan Corridor":
    "Hành lang Trường An–Thiên Sơn — mạng lưới Tơ lụa. Học: 丝绸之路 Sīchóu zhī lù.",
  "The Grand Canal":
    "Đại Vận Hà — kênh nối Bắc–Nam hàng nghìn năm. Học: 大运河 Dà Yùnhé, 漕运 cáoyùn.",
  "Tusi Sites":
    "Di chỉ Thổ ty — quản trị biên miền tây nam. Học: 土司 tǔsī, 土司城 tǔsīchéng.",
  "Hubei Shennongjia":
    "Thần Nông Giá — rừng nguyên sinh và truyền thuyết Thần Nông. Học: 神农架 Shénnóngjià.",
  "Zuojiang Huashan Rock Art Cultural Landscape":
    "Hoa Sơn — nham họa dân tộc Lạc Việt ven sông. Học: 花山 Huāshān, 岩画 yánhuà.",
  "Kulangsu, a Historic International Settlement":
    "Cổ Lãng Dữ — đảo quốc tế hóa gần Hạ Môn. Học: 鼓浪屿 Gǔlàngyǔ, 租界 zūjiè.",
  "Qinghai Hoh Xil":
    "Koha Xil — cao nguyên và linh dương Tây Tạng. Học: 可可西里 Kěkěxīlǐ, 藏羚羊 zànglíngyáng.",
  Fanjingshan:
    "Phạn Tịnh Sơn — núi Phật giáo và đa dạng sinh học Quý Châu. Học: 梵净山 Fànjìngshān.",
  "Archaeological Ruins of Liangzhu City":
    "Lương Chử — văn minh Ngọc & thành cổ gần Hàng Châu. Học: 良渚 Liángzhǔ, 玉器 yùqì.",
  "Migratory Bird Sanctuaries along the Coast of Yellow Sea-Bohai Gulf of China (Phase I)":
    "Bãi triều Hoàng Hải–Bột Hải — điểm dừng chim di trú. Học: 候鸟 hòuniǎo, 湿地 shīdì.",
  "Quanzhou: Emporium of the World in Song-Yuan China":
    "Tuyền Châu — cảng biển toàn cầu thời Tống–Nguyên. Học: 泉州 Quánzhōu, 海丝 hǎisī.",
  "Cultural Landscape of Old Tea Forests of the Jingmai Mountain in Pu’er":
    "Cảnh Mại — rừng trà cổ và văn hóa dân tộc Phổ Nhĩ. Học: 普洱 Pǔ'ěr, 古茶林 gǔchálín.",
  "Cultural Landscape of Old Tea Forests of the Jingmai Mountain in Pu'er":
    "Cảnh Mại — rừng trà cổ và văn hóa dân tộc Phổ Nhĩ. Học: 普洱 Pǔ'ěr, 古茶林 gǔchálín.",
  "Badain Jaran Desert":
    "Badain Jaran — đụn cát cao và hồ sa mạc Nội Mông. Học: 沙漠 shāmò, 沙丘 shāqiū.",
  "Central Axis of Beijing":
    "Trục trung tâm Bắc Kinh — quy hoạch đô thị đế chế. Học: 中轴线 zhōngzhóuxiàn, 城市规划 chéngshì guīhuà.",
  "Xixia Imperial Tombs":
    "Lăng Tây Hạ (Ninh Hạ) — vương triều Đảng Hạng. Học: 西夏 Xīxià, 王陵 wánglíng.",
  "Jingdezhen Handicraft Porcelain Industry Sites":
    "Cảnh Đức Trấn — kinh đô sứ thủ công. Học: 景德镇 Jǐngdézhèn, 瓷器 cíqì, 窑 yáo.",
};

const THEMES_BY_SITE = {
  "The Great Wall": ["Phòng thủ", "Biểu tượng"],
  "Mogao Caves": ["Phật giáo", "Tơ lụa"],
  "Mount Tai": ["Núi thiêng", "Lễ tế"],
  "Classical Gardens of Suzhou": ["Vườn", "Văn nhân"],
  "West Lake Cultural Landscape of Hangzhou": ["Cảnh quan", "Thơ"],
  "Fujian Tulou sites": ["Kiến trúc", "Hakka"],
  "Yin Xu": ["Khảo cổ", "Giáp cốt"],
  "Silk Roads: the Routes Network of Chang'an-Tianshan Corridor": ["Tơ lụa", "Giao thương"],
  "The Grand Canal": ["Kênh", "Giao thương"],
  "Central Axis of Beijing": ["Đô thị", "Hoàng gia"],
  "Jingdezhen Handicraft Porcelain Industry Sites": ["Nghề sứ", "Thủ công"],
  "Quanzhou: Emporium of the World in Song-Yuan China": ["Cảng biển", "Tống–Nguyên"],
  "Historic Centre of Macao": ["Giao thoa", "Hải ngoại"],
  "Honghe Hani Rice Terraces": ["Ruộng bậc", "Dân tộc"],
  "Temple and Cemetery of Confucius and the Kong Family Mansion in Qufu": [
    "Nho giáo",
    "Lễ",
  ],
};

/**
 * Study Desk original culture-learning spots (not UNESCO).
 * ids 9001+ to avoid collision with whs_id.
 */
const EXTRA_STORIES = [
  {
    id: 9001,
    name: "春节 · 年味",
    subname: "Tết Nguyên Đán — đỏ, câu đối, đoàn tụ",
    areas: "Beijing",
    url: "https://zh.wikipedia.org/wiki/%E6%98%A5%E8%8A%82",
    titleVi: "Tết Nguyên Đán (Xuân Tiết)",
    descVi:
      "Lễ lớn nhất trong năm: đỏ may mắn, câu đối, bánh chưng/bánh tét Trung Hoa, đoàn tụ gia đình. Học: 春节 Chūnjié, 红包 hóngbāo, 团圆 tuányuán.",
    themes: ["Lễ hội", "Gia đình"],
    tipVi: "Học 5 từ Tết → thêm thẻ ZH → ôn trước mùa lễ.",
    angleVi: "Góc Desk: gắn 春节 với thói quen chào hỏi và màu đỏ trên thẻ SRS.",
  },
  {
    id: 9002,
    name: "中秋 · 月饼",
    subname: "Trung Thu — trăng tròn và bánh nướng",
    areas: "Guangdong",
    url: "https://zh.wikipedia.org/wiki/%E4%B8%AD%E7%A7%8B%E8%8A%82",
    titleVi: "Tết Trung Thu & bánh trung thu",
    descVi:
      "Đêm trăng tròn, sum họp, bánh trung thu và câu chuyện Hằng Nga. Học: 中秋 Zhōngqiū, 月饼 yuèbǐng, 团圆 tuányuán.",
    themes: ["Lễ hội", "Ẩm thực"],
    tipVi: "Đọc to 月饼 + nghĩa VI; thêm 1 thẻ hình ảnh trong đầu.",
    angleVi: "Góc Desk: so sánh Trung Thu ZH với Tết Trung thu VN trên cùng 1 thẻ.",
  },
  {
    id: 9003,
    name: "端午节 · 龙舟",
    subname: "Đoan Ngọ — thuyền rồng & bánh lá",
    areas: "Hubei",
    url: "https://zh.wikipedia.org/wiki/%E7%AB%AF%E5%8D%88%E8%8A%82",
    titleVi: "Tết Đoan Ngọ · thuyền rồng",
    descVi:
      "Tưởng nhớ Khuất Nguyên: đua thuyền rồng, bánh ú lá tre. Học: 端午 Duānwǔ, 龙舟 lóngzhōu, 粽子 zòngzi.",
    themes: ["Lễ hội", "Truyền thuyết"],
    tipVi: "Ba từ: 龙舟 / 粽子 / 屈原 — thêm thẻ rồi ôn track ZH.",
    angleVi: "Góc Desk: nối lễ hội với địa danh Sở (Hồ Bắc / Hồ Nam).",
  },
  {
    id: 9004,
    name: "京剧",
    subname: "Kinh kịch — mặt nạ, thanh sắc, võ",
    areas: "Beijing",
    url: "https://zh.wikipedia.org/wiki/%E4%BA%AC%E5%89%A7",
    titleVi: "Kinh kịch (Jingju)",
    descVi:
      "Nghệ thuật sân khấu kinh điển Bắc Kinh: vai sinh–đán–tịnh–sửu, mặt nạ và nhịp trống. Học: 京剧 Jīngjù, 脸谱 liǎnpǔ.",
    themes: ["Nghệ thuật", "Sân khấu"],
    tipVi: "Học tên 4 loại vai; nghe 1 đoạn ngắn rồi ghi thẻ.",
    angleVi: "Góc Desk: dùng 脸谱 làm neo từ vựng màu sắc + nhân vật.",
  },
  {
    id: 9005,
    name: "书法 · 文房四宝",
    subname: "Thư pháp — bút mực giấy nghiên",
    areas: "Zhejiang",
    url: "https://zh.wikipedia.org/wiki/%E4%B9%A6%E6%B3%95",
    titleVi: "Thư pháp & văn phòng tứ bảo",
    descVi:
      "Nét chữ là văn hóa học đường: bút, mực, giấy, nghiên. Học: 书法 shūfǎ, 毛笔 máobǐ, 墨 mò.",
    themes: ["Thư pháp", "Học đường"],
    tipVi: "Chép 3 chữ giản thể chậm → thêm thẻ “nét + nghĩa”.",
    angleVi: "Góc Desk: gắn thư pháp với luyện hanzi trên /learn/hanzi.",
  },
  {
    id: 9006,
    name: "茶道 · 功夫茶",
    subname: "Trà công phu — Phúc Kiến & Quảng Đông",
    areas: "Fujian",
    url: "https://zh.wikipedia.org/wiki/%E5%8A%9F%E5%A4%AB%E8%8C%B6",
    titleVi: "Trà công phu (Gongfu tea)",
    descVi:
      "Pha trà chậm bằng ấm nhỏ: hương, nước, nghi thức. Học: 功夫茶 gōngfūchá, 茶杯 chábēi, 茶叶 cháyè.",
    themes: ["Trà", "Nghi thức"],
    tipVi: "Học bộ từ trà: 茶 / 壶 / 泡 — rồi thêm thẻ.",
    angleVi: "Góc Desk: nối với Vũ Di Sơn / Phổ Nhĩ khi xem di sản trà.",
  },
  {
    id: 9007,
    name: "川菜 · 麻辣",
    subname: "Món Tứ Xuyên — tê cay",
    areas: "Sichuan",
    url: "https://zh.wikipedia.org/wiki/%E5%B7%9D%E8%8F%9C",
    titleVi: "Ẩm thực Xuyên · cay tê",
    descVi:
      "Hoa tiêu và ớt tạo vị 麻辣. Học: 川菜 Chuāncài, 麻辣 málà, 火锅 huǒguō.",
    themes: ["Ẩm thực", "Vùng miền"],
    tipVi: "3 món + 3 từ vị giác → flashcard ẩm thực.",
    angleVi: "Góc Desk: dùng thực đơn ảo để luyện từ nhà hàng ZH.",
  },
  {
    id: 9008,
    name: "粤菜 · 早茶",
    subname: "Điểm tâm Quảng Đông — yum cha",
    areas: "Guangdong",
    url: "https://zh.wikipedia.org/wiki/%E7%B2%A5",
    titleVi: "Điểm tâm Quảng · trà sáng",
    descVi:
      "Dimsum và trà sáng: há cảo, bánh bao, trà ô long. Học: 早茶 zǎochá, 点心 diǎnxīn, 虾饺 xiājiǎo.",
    themes: ["Ẩm thực", "Hoa Nam"],
    tipVi: "Đặt tên 4 món dimsum bằng ZH trên thẻ.",
    angleVi: "Góc Desk: luyện hội thoại quán trà ngắn (点菜).",
  },
  {
    id: 9009,
    name: "丝绸之路 · 市集",
    subname: "Chợ Tơ lụa — hương liệu & vải",
    areas: "Xinjiang",
    url: "https://zh.wikipedia.org/wiki/%E4%B8%9D%E7%BB%B8%E4%B9%8B%E8%B7%AF",
    titleVi: "Chợ trên Con đường Tơ lụa",
    descVi:
      "Giao thương xuyên lục địa: lụa, gia vị, nhạc cụ. Học: 集市 jíshì, 丝绸 sīchóu, 香料 xiāngliào.",
    themes: ["Tơ lụa", "Giao thương"],
    tipVi: "Học từ chợ: hỏi giá + tên hàng.",
    angleVi: "Góc Desk: đọc lại di sản Silk Roads rồi thêm 2 thẻ hàng hóa.",
  },
  {
    id: 9010,
    name: "江南水乡",
    subname: "Thủy hương Giang Nam — kênh & cầu đá",
    areas: "Jiangsu",
    url: "https://zh.wikipedia.org/wiki/%E6%B1%9F%E5%8D%97",
    titleVi: "Thủy hương Giang Nam",
    descVi:
      "Phố cổ ven kênh: Châu Trang, Đồng Lý, Wuzhen. Học: 水乡 shuǐxiāng, 小桥 xiǎoqiáo, 乌篷船 wūpéngchuán.",
    themes: ["Cảnh quan", "Thị trấn cổ"],
    tipVi: "3 địa danh Giang Nam + 1 câu mô tả cảnh.",
    angleVi: "Góc Desk: gắn với vườn Tô Châu / Đại Vận Hà trên bản đồ Hoa Đông.",
  },
  {
    id: 9011,
    name: "兵马俑 · 秦风",
    subname: "Phong vị Tần — thống nhất & chữ viết",
    areas: "Shaanxi",
    url: "https://zh.wikipedia.org/wiki/%E7%A7%A6",
    titleVi: "Phong vị Tần & chữ viết thống nhất",
    descVi:
      "Ngoài binh mã: thống nhất đo lường và chữ viết. Học: 统一 tǒngyī, 文字 wénzì, 秦朝 Qíncháo.",
    themes: ["Cổ đại", "Chữ viết"],
    tipVi: "Đọc 秦 + 汉 cạnh nhau; ghi thẻ triều đại ngắn.",
    angleVi: "Góc Desk: sau lăng Tần, thêm thẻ “thống nhất chữ”.",
  },
  {
    id: 9012,
    name: "太极 · 养生",
    subname: "Thái cực quyền — hơi thở & cân bằng",
    areas: "Henan",
    url: "https://zh.wikipedia.org/wiki/%E5%A4%AA%E6%9E%81%E6%8B%B3",
    titleVi: "Thái cực quyền",
    descVi:
      "Từ Trần Gia Câu đến công viên sáng: chậm, liền mạch. Học: 太极 tàijí, 气 qì, 养生 yǎngshēng.",
    themes: ["Võ thuật", "Sức khỏe"],
    tipVi: "Học động từ chuyển động: 转 / 推 / 收.",
    angleVi: "Góc Desk: nối với Đăng Phong / Vũ Đang trên bản đồ.",
  },
  {
    id: 9013,
    name: "园林美学",
    subname: "Thẩm mỹ vườn — giả sơn & mặt nước",
    areas: "Jiangsu",
    url: "https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%AD%E6%9E%97",
    titleVi: "Thẩm mỹ vườn Trung Hoa",
    descVi:
      "Tạo cảnh nhỏ thấy lớn: đá, nước, hành lang, khung cửa. Học: 借景 jièjǐng, 亭 tíng, 廊 láng.",
    themes: ["Vườn", "Thẩm mỹ"],
    tipVi: "3 từ kiến trúc vườn → thẻ kèm ảnh trí nhớ.",
    angleVi: "Góc Desk: đọc Classical Gardens of Suzhou rồi luyện từ vườn.",
  },
  {
    id: 9014,
    name: "青花瓷",
    subname: "Thanh hoa — xanh coban trên sứ trắng",
    areas: "Jiangxi",
    url: "https://zh.wikipedia.org/wiki/%E9%9D%92%E8%8A%B1%E7%93%B7",
    titleVi: "Sứ thanh hoa",
    descVi:
      "Hoa văn xanh trên nền trắng — biểu tượng xuất khẩu. Học: 青花 qīnghuā, 瓷器 cíqì, 纹样 wényàng.",
    themes: ["Nghề sứ", "Mỹ thuật"],
    tipVi: "Học từ màu + họa tiết trên một chiếc đĩa ảo.",
    angleVi: "Góc Desk: gắn với di sản Cảnh Đức Trấn vừa thêm.",
  },
  {
    id: 9015,
    name: "唐人街记忆",
    subname: "Hoa kiều — ngôn ngữ & quán ăn",
    areas: "Guangdong",
    url: "https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%BA%E8%A1%97",
    titleVi: "Ký ức phố người Hoa",
    descVi:
      "Mạng lưới Hoa kiều từ Quảng Đông–Phúc Kiến ra thế giới. Học: 华侨 huáqiáo, 唐人街 Tángrénjiē.",
    themes: ["Hải ngoại", "Di cư"],
    tipVi: "So sánh 广东话 / 普通话 trên 1 thẻ ghi chú.",
    angleVi: "Góc Desk: nối Khai Bình Diaolou với câu chuyện hải ngoại.",
  },
  {
    id: 9016,
    name: "蒙古包 · 草原",
    subname: "Lều Ger & đời sống thảo nguyên",
    areas: "Inner Mongolia",
    url: "https://zh.wikipedia.org/wiki/%E8%92%99%E5%8F%A4%E5%8C%85",
    titleVi: "Lều Mông Cổ & thảo nguyên",
    descVi:
      "Nhà di động, sữa chua, cưỡi ngựa. Học: 草原 cǎoyuán, 蒙古包 Měnggǔbāo, 骑马 qímǎ.",
    themes: ["Dân tộc", "Thảo nguyên"],
    tipVi: "3 từ đời sống du mục → thẻ kèm vùng Nội Mông.",
    angleVi: "Góc Desk: xem Thượng Đô / Badain Jaran rồi luyện từ thảo nguyên.",
  },
  {
    id: 9017,
    name: "藏传佛教艺术",
    subname: "Nghệ thuật Phật giáo Tạng — thangka & chùa",
    areas: "Tibet",
    url: "https://zh.wikipedia.org/wiki/%E8%97%8F%E4%BC%A0%E4%BD%9B%E6%95%99",
    titleVi: "Nghệ thuật Phật giáo Tạng",
    descVi:
      "Thangka, pháp khí, kiến trúc chùa vàng. Học: 唐卡 tángkǎ, 寺庙 sìmiào, 喇嘛 lǎma.",
    themes: ["Phật giáo", "Nghệ thuật"],
    tipVi: "Đọc tên Potala bằng ZH + pinyin trước khi thêm thẻ.",
    angleVi: "Góc Desk: sau Potala, thêm 2 từ nghệ thuật Tạng.",
  },
  {
    id: 9018,
    name: "上海海派",
    subname: "Hải phái — hiện đại & tạp văn hóa",
    areas: "Shanghai",
    url: "https://zh.wikipedia.org/wiki/%E6%B5%B7%E6%B4%BE%E6%96%87%E5%8C%96",
    titleVi: "Văn hóa Hải phái Thượng Hải",
    descVi:
      "Giao thoa Đông–Tây: Bund, shikumen, điện ảnh. Học: 海派 hǎipài, 石库门 shíkùmén, 外滩 Wàitān.",
    themes: ["Thành phố", "Hiện đại"],
    tipVi: "Học địa danh Bund / 外滩 + 1 tính từ thành phố.",
    angleVi: "Góc Desk: Hoa Đông không chỉ di sản cổ — thêm góc đô thị.",
  },
  {
    id: 9019,
    name: "东北年俗",
    subname: "Phong tục năm mới Đông Bắc",
    areas: "Liaoning",
    url: "https://zh.wikipedia.org/wiki/%E4%B8%9C%E5%8C%97",
    titleVi: "Phong tục năm mới Đông Bắc",
    descVi:
      "Lễ hội băng tuyết, múa sư tử, ẩm thực nặng. Học: 东北 Dōngběi, 冰灯 bīngdēng, 二人转 èrrénzhuàn.",
    themes: ["Lễ hội", "Đông Bắc"],
    tipVi: "2 từ tuyết/băng + 1 nghệ thuật dân gian.",
    angleVi: "Góc Desk: làm đầy vùng Đông Bắc trên bản đồ Culture CN.",
  },
  {
    id: 9020,
    name: "海南椰风",
    subname: "Hải Nam — biển, dừa, dân tộc Li",
    areas: "Hainan",
    url: "https://zh.wikipedia.org/wiki/%E6%B5%B7%E5%8D%97%E7%9C%81",
    titleVi: "Hải Nam · gió dừa",
    descVi:
      "Đảo nhiệt đới: dừa, hải sản, văn hóa Li–Miao. Học: 海南 Hǎinán, 椰子 yēzi, 黎族 Lízú.",
    themes: ["Biển", "Dân tộc"],
    tipVi: "Học từ biển & trái cây nhiệt đới.",
    angleVi: "Góc Desk: bổ sung Hoa Nam khi UNESCO ít điểm trên đảo.",
  },
  {
    id: 9021,
    name: "天津曲艺",
    subname: "Khúc nghệ Thiên Tân — xiangsheng",
    areas: "Tianjin",
    url: "https://zh.wikipedia.org/wiki/%E7%9B%B8%E5%A3%B0",
    titleVi: "Tương thanh & khúc nghệ Thiên Tân",
    descVi:
      "Xiangsheng (tương thanh) — hài thoại nhịp nhanh. Học: 相声 xiàngsheng, 捧哏 pěnggén, 逗哏 dòugén.",
    themes: ["Nghệ thuật", "Hài thoại"],
    tipVi: "Nghe 1 đoạn ngắn; ghi 3 từ cười/nhịp.",
    angleVi: "Góc Desk: luyện nghe khẩu ngữ Bắc phương qua khúc nghệ.",
  },
  {
    id: 9022,
    name: "徽商 · 商路",
    subname: "Thương nhân An Huy — đạo kinh doanh",
    areas: "Anhui",
    url: "https://zh.wikipedia.org/wiki/%E5%BE%BD%E5%95%86",
    titleVi: "Huy thương · đạo làm ăn",
    descVi:
      "Thương nhân Huy Châu: chữ tín, hội quán, mạng lưới. Học: 徽商 Huīshāng, 诚信 chéngxìn, 会馆 huìguǎn.",
    themes: ["Thương mại", "Thôn cổ"],
    tipVi: "2 từ đạo đức kinh doanh + 1 địa danh làng cổ.",
    angleVi: "Góc Desk: đọc Tây Đệ/Hồng Thôn rồi thêm góc thương nhân.",
  },
  {
    id: 9023,
    name: "南京云锦",
    subname: "Vân cẩm Nam Kinh — gấm cung đình",
    areas: "Jiangsu",
    url: "https://zh.wikipedia.org/wiki/%E4%BA%91%E9%94%A6",
    titleVi: "Vân cẩm Nam Kinh",
    descVi:
      "Kỹ thuật dệt gấm phức tạp từng dành cho cung đình. Học: 云锦 yúnjǐn, 织造 zhīzào, 丝绸 sīchóu.",
    themes: ["Thủ công", "Tơ lụa"],
    tipVi: "Học từ dệt: 丝 / 织 / 锦.",
    angleVi: "Góc Desk: gắn thủ công Giang Tô với vườn & kênh Hoa Đông.",
  },
  {
    id: 9024,
    name: "敦煌乐舞",
    subname: "Nhạc múa Đôn Hoàng — bay thiên",
    areas: "Gansu",
    url: "https://zh.wikipedia.org/wiki/%E9%A3%9E%E5%A4%A9",
    titleVi: "Nhạc múa Đôn Hoàng",
    descVi:
      "Hình tượng phi thiên từ bích họa hang động. Học: 飞天 fēitiān, 壁画 bìhuà, 乐舞 yuèwǔ.",
    themes: ["Nghệ thuật", "Tơ lụa"],
    tipVi: "Sau hang Mạc Cao: thêm thẻ 飞天 + mô tả ngắn.",
    angleVi: "Góc Desk: biến di sản hang động thành từ nghệ thuật sống.",
  },
  {
    id: 9025,
    name: "香港茶餐厅",
    subname: "Trà餐厅 — văn hóa ẩm thực đô thị",
    areas: "Hong Kong",
    url: "https://zh.wikipedia.org/wiki/%E8%8C%B6%E9%A4%90%E5%BB%B3",
    titleVi: "Trà餐厅 Hồng Kông",
    descVi:
      "Quán trà–cơm đô thị: sữa trà, mì, không khí nhanh. Học: 茶餐厅 chacáantīng, 奶茶 nǎichá.",
    themes: ["Ẩm thực", "Đô thị"],
    tipVi: "Học cách gọi món nhanh: 请给我…",
    angleVi: "Góc Desk: làm giàu Hoa Nam với góc Hồng Kông hiện đại.",
  },
  {
    id: 9026,
    name: "西安回民街",
    subname: "Phố Hồi · bánh và hương liệu",
    areas: "Shaanxi",
    url: "https://zh.wikipedia.org/wiki/%E5%9B%9E%E6%B0%91%E8%A1%97",
    titleVi: "Phố Hồi dân Tây An",
    descVi:
      "Ẩm thực đường phố và cộng đồng Hồi quanh cổ thành. Học: 回民街 Huímínjiē, 羊肉泡馍 yángròu pàomó.",
    themes: ["Ẩm thực", "Cộng đồng"],
    tipVi: "2 món Tây An + pinyin rõ ràng.",
    angleVi: "Góc Desk: sau Tần / Tơ lụa, thêm góc đời sống phố.",
  },
  {
    id: 9027,
    name: "苏州评弹",
    subname: "Bình đàn — kể chuyện bằng đàn",
    areas: "Jiangsu",
    url: "https://zh.wikipedia.org/wiki/%E8%AF%84%E5%BC%B9",
    titleVi: "Bình đàn Tô Châu",
    descVi:
      "Nghệ thuật kể chuyện Giang Nam với đàn tỳ bà / tam huyền. Học: 评弹 píngtán, 故事 gùshi.",
    themes: ["Nghệ thuật", "Giang Nam"],
    tipVi: "Nghe 1 phút; ghi 2 từ tường thuật.",
    angleVi: "Góc Desk: nối nghệ thuật kể chuyện với vườn & thủy hương.",
  },
  {
    id: 9028,
    name: "哈尔滨冰雪",
    subname: "Lễ hội băng tuyết Cáp Nhĩ Tân",
    areas: "Heilongjiang",
    url: "https://zh.wikipedia.org/wiki/%E5%93%88%E5%B0%94%E6%BB%A8%E5%9B%BD%E9%99%85%E5%86%B0%E9%9B%AA%E8%8A%82",
    titleVi: "Lễ hội băng tuyết Cáp Nhĩ Tân",
    descVi:
      "Điêu khắc băng và ánh đèn mùa đông Đông Bắc. Học: 冰雪节 Bīngxuě jié, 冰雕 bīngdiāo.",
    themes: ["Lễ hội", "Đông Bắc"],
    tipVi: "Từ mùa đông: 冷 / 雪 / 灯.",
    angleVi: "Góc Desk: phủ thêm điểm văn hóa cho Hắc Long Giang trên map.",
  },
  {
    id: 9029,
    name: "桂林山水",
    subname: "Sơn thủy Quế Lâm — thơ điêu khắc đá",
    areas: "Guangxi",
    url: "https://zh.wikipedia.org/wiki/%E6%A1%82%E6%9E%97%E5%B1%B1%E6%B0%B4",
    titleVi: "Sơn thủy Quế Lâm",
    descVi:
      "Hình tượng “núi nhọn, sông lục” trong thơ họa. Học: 桂林 Guìlín, 山水 shānshuǐ, 漓江 Líjiāng.",
    themes: ["Cảnh quan", "Thơ"],
    tipVi: "Học cặp 山 / 水 và 1 câu tả cảnh ngắn.",
    angleVi: "Góc Desk: bổ sung cảm nhận văn hóa bên cạnh di sản karst.",
  },
  {
    id: 9030,
    name: "成都慢生活",
    subname: "Trà quán & tốc độ sống Thành Đô",
    areas: "Sichuan",
    url: "https://zh.wikipedia.org/wiki/%E6%88%90%E9%83%BD",
    titleVi: "Nhịp sống chậm Thành Đô",
    descVi:
      "Trà quán vỉa hè, mạt chược, đồ cay — nhịp đô thị khác Bắc Kinh. Học: 茶馆 cháguǎn, 悠闲 yōuxián, 摆龙门阵 bǎi lóngménzhèn.",
    themes: ["Đời sống", "Thành phố"],
    tipVi: "3 từ nhịp sống chậm → thẻ hội thoại quán trà.",
    angleVi: "Góc Desk: cân bằng thiên nhiên Tứ Xuyên với văn hóa phố.",
  },
];

function titleViFor(en, zh) {
  return VI_TITLE[en] || zh || en;
}

function descViFor(row) {
  const regionVi = REGION_VI[row.region] || row.region || "Trung Quốc";
  const custom = DESC_VI[row.name];
  if (custom) return custom;
  const title = titleViFor(row.name, row.name_zh);
  return `${title} — di sản UNESCO tại ${regionVi} (năm ${row.year}). Học ZH: đọc tên chữ Hán → pinyin → thêm thẻ SRS trên Study Desk.`;
}

function themesFor(row) {
  return THEMES_BY_SITE[row.name] || THEMES_BY_REGION[row.region] || ["Di sản", "UNESCO"];
}

function tipViFor(row) {
  const title = titleViFor(row.name, row.name_zh);
  return `Đọc to tên ZH của “${title}”, ghi pinyin, rồi thêm 1 thẻ track ZH.`;
}

function angleViFor(row) {
  const regionVi = REGION_VI[row.region] || row.region || "Trung Quốc";
  const title = titleViFor(row.name, row.name_zh);
  return `Góc Study Desk: gắn “${title}” với vùng ${regionVi} trên bản đồ Culture CN — 1 địa danh + 1 từ khóa văn hóa.`;
}

async function loadAtlas() {
  if (fs.existsSync(localAtlas)) {
    return JSON.parse(fs.readFileSync(localAtlas, "utf8"));
  }
  const res = await fetch(atlasUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  fs.mkdirSync(path.dirname(localAtlas), { recursive: true });
  fs.writeFileSync(localAtlas, `${JSON.stringify(j, null, 2)}\n`);
  return j;
}

const atlas = await loadAtlas();
const rows = atlas.rows || [];

const seed = rows.map((r, i) => ({
  id: Number(r.whs_id) || 1000 + i,
  name: r.name_zh || r.name,
  subname: r.name,
  areas: r.region || "",
  url: r.wikipedia
    ? `https://en.wikipedia.org/wiki/${encodeURIComponent(r.wikipedia)}`
    : `https://whc.unesco.org/en/list/${r.whs_id}`,
  titleVi: titleViFor(r.name, r.name_zh),
  descVi: descViFor(r),
}));

for (const extra of EXTRA_STORIES) {
  seed.push({
    id: extra.id,
    name: extra.name,
    subname: extra.subname,
    areas: extra.areas,
    url: extra.url,
    titleVi: extra.titleVi,
    descVi: extra.descVi,
  });
}

const byId = {};
for (const r of rows) {
  const id = String(Number(r.whs_id) || 0);
  byId[id] = {
    themes: themesFor(r),
    tipVi: tipViFor(r),
    angleVi: angleViFor(r),
  };
}
for (const extra of EXTRA_STORIES) {
  byId[String(extra.id)] = {
    themes: extra.themes,
    tipVi: extra.tipVi,
    angleVi: extra.angleVi,
  };
}

fs.writeFileSync(
  path.join(root, "src", "data", "china-heritage-seed.json"),
  `${JSON.stringify(seed, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(root, "src", "data", "culture-cn-desk-layer.json"),
  `${JSON.stringify({ byId }, null, 2)}\n`,
);

const byRegion = {};
for (const s of seed) {
  byRegion[s.areas] = (byRegion[s.areas] || 0) + 1;
}
console.log("china seed", seed.length, "unesco", rows.length, "extra", EXTRA_STORIES.length);
console.log("layer", Object.keys(byId).length);
console.log("by area", byRegion);

// More Study Desk stories (9031+) — idempotent append
const { spawnSync } = await import("node:child_process");
const more = spawnSync(process.execPath, [path.join(__dirname, "append-cn-culture-stories.mjs")], {
  cwd: root,
  stdio: "inherit",
});
if (more.status !== 0) process.exit(more.status || 1);
