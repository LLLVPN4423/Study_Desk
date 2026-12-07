/**
 * Append Study Desk original JP culture-learning stories onto japan-heritage-seed
 * (keeps Japan Heritage ids 1–60). Then rebuild culture-desk-layer.
 *
 * Usage: node scripts/enrich-japan-culture-stories.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const seedPath = path.join(root, "src", "data", "japan-heritage-seed.json");

/** Study Desk original — ids 9001+ */
const EXTRA = [
  {
    id: 9001,
    name: "お正月",
    subname: "Tết Nhật — thăm đền đầu năm",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E3%81%8A%E6%AD%A3%E6%9C%88",
    titleVi: "Oshōgatsu · năm mới Nhật",
    descVi:
      "Hatsumōde, osechi, nengajō — nhịp mở đầu năm. Học JP: お正月、初詣、おせち、年賀状.",
  },
  {
    id: 9002,
    name: "桜と花見",
    subname: "Hoa anh đào & hanami",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E8%8A%B1%E8%A6%8B",
    titleVi: "Sakura và hanami",
    descVi:
      "Ngắm hoa dưới cây anh đào: chiếu, bento, mùa xuân đô thị. Học: 桜、花見、満開、春.",
  },
  {
    id: 9003,
    name: "盆踊り",
    subname: "Múa Bon mùa hè",
    areas: "徳島県",
    url: "https://ja.wikipedia.org/wiki/%E7%9B%86%E8%B8%8A%E3%82%8A",
    titleVi: "Bon Odori · múa lễ Bon",
    descVi:
      "Lễ tưởng nhớ tổ tiên và vòng múa cộng đồng (Awa Odori nổi tiếng). Học: 盆、盆踊り、提灯、先祖.",
  },
  {
    id: 9004,
    name: "茶の湯",
    subname: "Trà đạo — hòa kính thanh tịch",
    areas: "京都府",
    url: "https://ja.wikipedia.org/wiki/%E8%8C%B6%E3%81%AE%E6%B9%AF",
    titleVi: "Trà đạo (Chanoyu)",
    descVi:
      "Nghi thức pha matcha trong phòng trà: chủ–khách, dụng cụ, tinh thần wabi. Học: 茶道、抹茶、茶碗、侘び.",
  },
  {
    id: 9005,
    name: "寿司文化",
    subname: "Sushi — từ Edo đến quán hiện đại",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E5%AF%BF%E5%8F%B8",
    titleVi: "Văn hóa sushi",
    descVi:
      "Nigiri Edo-mae, conveyor belt, phép tắc tại quầy. Học: 寿司、握り、新鮮、わさび.",
  },
  {
    id: 9006,
    name: "ラーメンご当地",
    subname: "Ramen địa phương",
    areas: "北海道",
    url: "https://ja.wikipedia.org/wiki/%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3",
    titleVi: "Ramen vùng miền",
    descVi:
      "Misо Sapporo, shio, tonkotsu… mỗi vùng một nước dùng. Học: ラーメン、麺、スープ、ご当地.",
  },
  {
    id: 9007,
    name: "温泉と銭湯",
    subname: "Suối nóng & nhà tắm công cộng",
    areas: "大分県",
    url: "https://ja.wikipedia.org/wiki/%E6%B8%A9%E6%B3%89",
    titleVi: "Onsen và sentō",
    descVi:
      "Ngâm nước nóng, phép tắc cởi giày/khăn, văn hóa thư giãn. Học: 温泉、銭湯、入浴、湯.",
  },
  {
    id: 9008,
    name: "神社参拝",
    subname: "Lễ ở đền — cúi chào & vỗ tay",
    areas: "三重県",
    url: "https://ja.wikipedia.org/wiki/%E5%8F%82%E6%8B%9D",
    titleVi: "Tham bái đền Shinto",
    descVi:
      "Temizu, hai cúi hai vỗ một cúi. Học: 神社、参拝、おみくじ、鳥居.",
  },
  {
    id: 9009,
    name: "寺と禅",
    subname: "Chùa & thiền",
    areas: "京都府",
    url: "https://ja.wikipedia.org/wiki/%E7%A6%85",
    titleVi: "Chùa và thiền",
    descVi:
      "Vườn đá, ngồi thiền, chuông chùa. Học: 寺、禅、座禅、庭.",
  },
  {
    id: 9010,
    name: "浮世絵",
    subname: "Ukiyo-e — tranh thế tục",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E6%B5%AE%E4%B8%96%E7%B5%B5",
    titleVi: "Ukiyo-e",
    descVi:
      "Hokusai, Hiroshige — sóng, núi Phú Sĩ, phố Edo. Học: 浮世絵、版画、富士山、絵師.",
  },
  {
    id: 9011,
    name: "俳句",
    subname: "Haiku — 5-7-5 và mùa",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E4%BF%B3%E5%8F%A5",
    titleVi: "Haiku",
    descVi:
      "Thơ ngắn với kigo (từ mùa). Học: 俳句、季語、五七五、芭蕉.",
  },
  {
    id: 9012,
    name: "書道",
    subname: "Thư pháp Nhật",
    areas: "奈良県",
    url: "https://ja.wikipedia.org/wiki/%E6%9B%B8%E9%81%93",
    titleVi: "Shodō · thư đạo",
    descVi:
      "Bút lông, mực, tư thế — luyện kanji bằng nét. Học: 書道、筆、墨、半紙.",
  },
  {
    id: 9013,
    name: "着物と浴衣",
    subname: "Kimono & yukata",
    areas: "京都府",
    url: "https://ja.wikipedia.org/wiki/%E7%9D%80%E7%89%A9",
    titleVi: "Kimono và yukata",
    descVi:
      "Trang phục truyền thống theo mùa và nghi lễ. Học: 着物、浴衣、帯、和服.",
  },
  {
    id: 9014,
    name: "祭り神輿",
    subname: "Lễ hội & kiệu thần",
    areas: "大阪府",
    url: "https://ja.wikipedia.org/wiki/%E7%A5%9E%E8%BC%BF",
    titleVi: "Matsuri và mikoshi",
    descVi:
      "Khiêng kiệu, trống taiko, phố đầy màu. Học: 祭り、神輿、太鼓、屋台.",
  },
  {
    id: 9015,
    name: "歌舞伎",
    subname: "Kabuki — sân khấu kinh điển",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E6%AD%8C%E8%88%9E%E4%BC%8E",
    titleVi: "Kabuki",
    descVi:
      "Trang điểm kumadori, mie, nhạc hayashi. Học: 歌舞伎、役者、舞台、化粧.",
  },
  {
    id: 9016,
    name: "能と狂言",
    subname: "Noh & Kyōgen",
    areas: "京都府",
    url: "https://ja.wikipedia.org/wiki/%E8%83%BD",
    titleVi: "Noh và Kyōgen",
    descVi:
      "Mặt nạ, bước chậm, hài thoại đối trọng. Học: 能、狂言、面、舞台.",
  },
  {
    id: 9017,
    name: "和食の基本",
    subname: "Washoku — cơm, canh, món kèm",
    areas: "石川県",
    url: "https://ja.wikipedia.org/wiki/%E5%92%8C%E9%A3%9F",
    titleVi: "Nền tảng washoku",
    descVi:
      "Ichijū sansai, dashi, theo mùa. Học: 和食、出汁、一汁三菜、旬.",
  },
  {
    id: 9018,
    name: "弁当文化",
    subname: "Bento — cơm hộp",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E5%BC%81%E5%BD%93",
    titleVi: "Văn hóa bento",
    descVi:
      "Ekiben, kyaraben, thẩm mỹ sắp xếp. Học: 弁当、駅弁、おかず、箸.",
  },
  {
    id: 9019,
    name: "富士山信仰",
    subname: "Núi Phú Sĩ — leo & thờ",
    areas: "静岡県",
    url: "https://ja.wikipedia.org/wiki/%E5%AF%8C%E5%A3%AB%E5%B1%B1",
    titleVi: "Tín ngưỡng núi Phú Sĩ",
    descVi:
      "Núi thiêng, đường leo Yoshida, cảnh ukiyo-e. Học: 富士山、登山、ご来光、信仰.",
  },
  {
    id: 9020,
    name: "北海道アイヌ",
    subname: "Văn hóa Ainu",
    areas: "北海道",
    url: "https://ja.wikipedia.org/wiki/%E3%82%A2%E3%82%A4%E3%83%8C",
    titleVi: "Văn hóa Ainu Hokkaido",
    descVi:
      "Ngôn ngữ, nghi lễ gấu, họa tiết. Học: アイヌ、文化、言葉、儀式.",
  },
  {
    id: 9021,
    name: "沖縄の琉球",
    subname: "Văn hóa Ryukyu",
    areas: "沖縄県",
    url: "https://ja.wikipedia.org/wiki/%E7%90%89%E7%90%83",
    titleVi: "Văn hóa Ryukyu · Okinawa",
    descVi:
      "Sanshin, eisa, kiến trúc shuri, ẩm thực đảo. Học: 沖縄、琉球、三線、エイサー.",
  },
  {
    id: 9022,
    name: "東北の雪と祭り",
    subname: "Tuyết & lễ hội Tohoku",
    areas: "青森県",
    url: "https://ja.wikipedia.org/wiki/%E3%81%AD%E3%81%B6%E3%81%9F",
    titleVi: "Nebuta và mùa đông Tohoku",
    descVi:
      "Đèn khổng lồ Nebuta, tuyết sâu, nhịp trống. Học: ねぶた、雪、祭り、東北.",
  },
  {
    id: 9023,
    name: "金沢工芸",
    subname: "Thủ công Kanazawa",
    areas: "石川県",
    url: "https://ja.wikipedia.org/wiki/%E9%87%91%E6%B2%A2%E5%B8%82",
    titleVi: "Nghề thủ công Kanazawa",
    descVi:
      "Vàng lá, Kutani, nhuộm Kaga. Học: 金沢、工芸、金箔、九谷焼.",
  },
  {
    id: 9024,
    name: "瀬戸内の島旅",
    subname: "Hành trình đảo Seto",
    areas: "香川県",
    url: "https://ja.wikipedia.org/wiki/%E7%80%AC%E6%88%B8%E5%86%85%E6%B5%B7",
    titleVi: "Du hành đảo Seto Inland Sea",
    descVi:
      "Nghệ thuật đảo, phà, cảnh biển nội địa. Học: 瀬戸内、島、フェリー、芸術.",
  },
  {
    id: 9025,
    name: "広島の平和",
    subname: "Hiroshima — hòa bình",
    areas: "広島県",
    url: "https://ja.wikipedia.org/wiki/%E5%BA%83%E5%B3%B6%E5%B8%82",
    titleVi: "Hiroshima và văn hóa hòa bình",
    descVi:
      "Công viên Hòa bình, đèn lồng sông, ký ức chiến tranh. Học: 平和、原爆ドーム、祈り、広島.",
  },
  {
    id: 9026,
    name: "名古屋めし",
    subname: "Ẩm thực Nagoya",
    areas: "愛知県",
    url: "https://ja.wikipedia.org/wiki/%E5%90%8D%E5%8F%A4%E5%B1%8B%E3%82%81%E3%81%97",
    titleVi: "Nagoya-meshi",
    descVi:
      "Hitsumabushi, miso katsu, tebasaki. Học: 名古屋、味噌、ひつまぶし、ご当地グルメ.",
  },
  {
    id: 9027,
    name: "大阪の笑い",
    subname: "Hài kịch & khẩu ngữ Osaka",
    areas: "大阪府",
    url: "https://ja.wikipedia.org/wiki/%E6%BC%AB%E6%89%8D",
    titleVi: "Tiếng cười Osaka · manzai",
    descVi:
      "Manzai, cửa hàng đường phố, nhịp nói nhanh. Học: 漫才、大阪弁、たこ焼き、商売.",
  },
  {
    id: 9028,
    name: "鎌倉武士と寺",
    subname: "Kamakura — samurai & chùa",
    areas: "神奈川県",
    url: "https://ja.wikipedia.org/wiki/%E9%8E%8C%E5%80%89%E5%B8%82",
    titleVi: "Kamakura · võ sĩ và chùa",
    descVi:
      "Đại Phật, đường Tsurugaoka, khí hậu ven biển. Học: 鎌倉、大仏、寺社、侍.",
  },
  {
    id: 9029,
    name: "日光の社寺",
    subname: "Nikkō — đền chùa lộng lẫy",
    areas: "栃木県",
    url: "https://ja.wikipedia.org/wiki/%E6%97%A5%E5%85%89%E5%B8%82",
    titleVi: "Nikkō Tōshōgū",
    descVi:
      "Chạm khắc, đường Cedar, lăng Tokugawa. Học: 日光、東照宮、彫刻、世界遺産.",
  },
  {
    id: 9030,
    name: "白川郷合掌",
    subname: "Nhà gasshō Shirakawa-go",
    areas: "岐阜県",
    url: "https://ja.wikipedia.org/wiki/%E7%99%BD%E5%B7%9D%E9%83%B7",
    titleVi: "Shirakawa-go · nhà mái tranh",
    descVi:
      "Kiến trúc chống tuyết, làng núi Hida. Học: 合掌造り、白川郷、雪、集落.",
  },
  {
    id: 9031,
    name: "金閣銀閣",
    subname: "Chùa Vàng & Chùa Bạc",
    areas: "京都府",
    url: "https://ja.wikipedia.org/wiki/%E9%87%91%E9%96%A3%E5%AF%BA",
    titleVi: "Kinkaku & Ginkaku",
    descVi:
      "Hai thẩm mỹ đối lập của Kyoto Muromachi. Học: 金閣寺、銀閣寺、庭園、京都.",
  },
  {
    id: 9032,
    name: "奈良の鹿",
    subname: "Nara — hươu & cổ đô",
    areas: "奈良県",
    url: "https://ja.wikipedia.org/wiki/%E5%A5%88%E8%89%AF%E5%85%AC%E5%9C%92",
    titleVi: "Nara · hươu và cố đô",
    descVi:
      "Công viên Nara, Todai-ji, bánh senbei cho hươu. Học: 奈良、鹿、大仏、公園.",
  },
  {
    id: 9033,
    name: "新幹線と旅",
    subname: "Shinkansen — nhịp hiện đại",
    areas: "静岡県",
    url: "https://ja.wikipedia.org/wiki/%E6%96%B0%E5%B9%B9%E7%B7%9A",
    titleVi: "Shinkansen và văn hóa đi tàu",
    descVi:
      "Đúng giờ, ekiben, cảnh núi Phú Sĩ từ cửa sổ. Học: 新幹線、駅、切符、時間厳守.",
  },
  {
    id: 9034,
    name: "コンビニ文化",
    subname: "Convenience store đời sống",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E3%82%B3%E3%83%B3%E3%83%93%E3%83%8B%E3%82%A8%E3%83%B3%E3%82%B9%E3%82%B9%E3%83%88%E3%82%A2",
    titleVi: "Văn hóa konbini",
    descVi:
      "Onigiri, thanh toán, dịch vụ 24h — cửa sổ đời sống hiện đại. Học: コンビニ、おにぎり、レジ、店員.",
  },
  {
    id: 9035,
    name: "学校給食",
    subname: "Bữa ăn trường học",
    areas: "長野県",
    url: "https://ja.wikipedia.org/wiki/%E5%AD%A6%E6%A0%A1%E7%B5%A6%E9%A3%9F",
    titleVi: "Kyūshoku · cơm trường",
    descVi:
      "Khẩu phần dinh dưỡng, luân phiên trực nhật. Học: 給食、当番、牛乳、教室.",
  },
  {
    id: 9036,
    name: "花火大会",
    subname: "Đêm pháo hoa mùa hè",
    areas: "新潟県",
    url: "https://ja.wikipedia.org/wiki/%E8%8A%B1%E7%81%AB",
    titleVi: "Hanabi · lễ hội pháo hoa",
    descVi:
      "Yukata, chiếu cỏ, tiếng nổ trên sông. Học: 花火、大会、浴衣、夏.",
  },
  {
    id: 9037,
    name: "城下町散策",
    subname: "Dạo phố thành cổ",
    areas: "長野県",
    url: "https://ja.wikipedia.org/wiki/%E5%9F%8E%E4%B8%8B%E7%94%BA",
    titleVi: "Phố thành (jōkamachi)",
    descVi:
      "Hàng thủ công quanh thành, kênh, nhà gỗ. Học: 城下町、城、小路、商人.",
  },
  {
    id: 9038,
    name: "味噌と醤油",
    subname: "Miso & shoyu — nền vị Nhật",
    areas: "千葉県",
    url: "https://ja.wikipedia.org/wiki/%E5%91%B3%E5%99%8C",
    titleVi: "Miso và nước tương",
    descVi:
      "Lên men đậu nành — linh hồn canh và chấm. Học: 味噌、醤油、発酵、大豆.",
  },
  {
    id: 9039,
    name: "陶芸の里",
    subname: "Làng gốm",
    areas: "佐賀県",
    url: "https://ja.wikipedia.org/wiki/%E6%9C%89%E7%94%B0%E7%84%BC",
    titleVi: "Làng gốm Arita / Imari",
    descVi:
      "Sứ trắng xanh xuất khẩu, lò nung. Học: 陶芸、有田焼、窯、茶碗.",
  },
  {
    id: 9040,
    name: "剣道と武道",
    subname: "Kiếm đạo & võ đạo",
    areas: "茨城県",
    url: "https://ja.wikipedia.org/wiki/%E5%89%A3%E9%81%93",
    titleVi: "Kendō và budō",
    descVi:
      "Lễ, tư thế, tinh thần dōjō. Học: 剣道、道場、礼、防具.",
  },
  {
    id: 9041,
    name: "漫画とアニメ",
    subname: "Manga / anime — văn hóa đại chúng",
    areas: "東京都",
    url: "https://ja.wikipedia.org/wiki/%E6%BC%AB%E7%94%BB",
    titleVi: "Manga và anime",
    descVi:
      "Từ tạp chí đến street culture Akihabara. Học: 漫画、アニメ、キャラ、同人.",
  },
  {
    id: 9042,
    name: "庭園の美",
    subname: "Vườn Nhật — đá, rêu, nước",
    areas: "石川県",
    url: "https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E5%BA%AD%E5%9C%92",
    titleVi: "Thẩm mỹ vườn Nhật",
    descVi:
      "Karesansui, kaiyū-shiki, cầu đá. Học: 庭園、枯山水、石、苔.",
  },
  {
    id: 9043,
    name: "秋の紅葉",
    subname: "Mùa lá đỏ",
    areas: "京都府",
    url: "https://ja.wikipedia.org/wiki/%E7%B4%85%E8%91%89",
    titleVi: "Momiji · lá đỏ mùa thu",
    descVi:
      "Ngắm lá ở đền chùa Kyoto–Nikko. Học: 紅葉、秋、名所、参道.",
  },
  {
    id: 9044,
    name: "雪国の暮らし",
    subname: "Đời sống xứ tuyết",
    areas: "新潟県",
    url: "https://ja.wikipedia.org/wiki/%E9%9B%AA%E5%9B%BD",
    titleVi: "Cuộc sống yukiguni",
    descVi:
      "Mái nhà chống tuyết, đường hầm, món ấm. Học: 雪国、除雪、こたつ、冬.",
  },
  {
    id: 9045,
    name: "港町横浜",
    subname: "Yokohama — cảng mở cửa",
    areas: "神奈川県",
    url: "https://ja.wikipedia.org/wiki/%E6%A8%AA%E6%B5%9C%E5%B8%82",
    titleVi: "Yokohama · phố cảng",
    descVi:
      "Khu người Hoa, cầu Bay, lịch sử mở cửa Meiji. Học: 横浜、港、中華街、開港.",
  },
  {
    id: 9046,
    name: "出雲大社",
    subname: "Izumo — thần kết duyên",
    areas: "島根県",
    url: "https://ja.wikipedia.org/wiki/%E5%87%BA%E9%9B%B2%E5%A4%A7%E7%A4%BE",
    titleVi: "Izumo Taisha",
    descVi:
      "Đền lớn xứ Izumo, thần thoại kết nối. Học: 出雲、大社、縁結び、神話.",
  },
  {
    id: 9047,
    name: "金比羅さん",
    subname: "Konpira — hành hương Shikoku",
    areas: "香川県",
    url: "https://ja.wikipedia.org/wiki/%E9%87%91%E5%88%80%E6%AF%94%E7%BE%85%E5%AE%AE",
    titleVi: "Konpira-san · cầu thang hành hương",
    descVi:
      "Hàng nghìn bậc đá lên đền biển. Học: 金刀比羅、参道、階段、香川.",
  },
  {
    id: 9048,
    name: "長崎と南蛮",
    subname: "Nagasaki — giao thoa Nam Man",
    areas: "長崎県",
    url: "https://ja.wikipedia.org/wiki/%E9%95%B7%E5%B4%8E%E5%B8%82",
    titleVi: "Nagasaki · cửa ngõ quốc tế",
    descVi:
      "Dejima, nhà thờ, bánh castella, lịch sử giao thương. Học: 長崎、出島、南蛮、教会.",
  },
  {
    id: 9049,
    name: "東北復興と絆",
    subname: "Ký ức 3.11 & gắn kết",
    areas: "宮城県",
    url: "https://ja.wikipedia.org/wiki/%E6%9D%B1%E6%97%A5%E6%9C%AC%E5%A4%A7%E9%9C%87%E7%81%BD",
    titleVi: "Tohoku · phục hồi và gắn kết",
    descVi:
      "Tưởng niệm thiên tai, cộng đồng tái thiết. Học: 復興、絆、津波、応援.",
  },
  {
    id: 9050,
    name: "和紙と職人",
    subname: "Giấy Nhật & tinh thần shokunin",
    areas: "福井県",
    url: "https://ja.wikipedia.org/wiki/%E5%92%8C%E7%B4%99",
    titleVi: "Washi và người thợ",
    descVi:
      "Giấy thủ công Echizen, kiên nhẫn nghề. Học: 和紙、職人、手仕事、伝統.",
  },
  {
    id: 9051,
    name: "札幌の雪まつり",
    subname: "Lễ hội tuyết Sapporo",
    areas: "北海道",
    url: "https://ja.wikipedia.org/wiki/%E3%81%95%E3%81%A3%E3%81%BD%E3%82%8D%E9%9B%AA%E3%81%BE%E3%81%A4%E3%82%8A",
    titleVi: "Sapporo Snow Festival",
    descVi:
      "Tượng băng khổng lồ, ánh đèn mùa đông. Học: 雪まつり、氷、彫刻、札幌.",
  },
  {
    id: 9052,
    name: "神戸異人館",
    subname: "Kobe — phố Tây & cảng",
    areas: "兵庫県",
    url: "https://ja.wikipedia.org/wiki/%E7%A5%9E%E6%88%B8%E5%B8%82",
    titleVi: "Kobe · ijinkan và cảng",
    descVi:
      "Nhà Tây, bánh ngọt, tầm nhìn vịnh. Học: 神戸、異人館、港、洋館.",
  },
  {
    id: 9053,
    name: "高野山修行",
    subname: "Kōyasan — núi mật giáo",
    areas: "和歌山県",
    url: "https://ja.wikipedia.org/wiki/%E9%AB%98%E9%87%8E%E5%B1%B1",
    titleVi: "Kōyasan · tu học trên núi",
    descVi:
      "Chùa shukubō, nghĩa trang Okunoin, không khí tĩnh. Học: 高野山、宿坊、僧、修行.",
  },
  {
    id: 9054,
    name: "秋田のなまはげ",
    subname: "Namahage — lễ quỷ vùng tuyết",
    areas: "秋田県",
    url: "https://ja.wikipedia.org/wiki/%E3%81%AA%E3%81%BE%E3%81%AF%E3%81%92",
    titleVi: "Namahage · Akita",
    descVi:
      "Mặt nạ quỷ năm mới, nhắc nhở trẻ ngoan. Học: なまはげ、仮面、正月、秋田.",
  },
  {
    id: 9055,
    name: "宇都宮餃子",
    subname: "Gyoza phố Utsunomiya",
    areas: "栃木県",
    url: "https://ja.wikipedia.org/wiki/%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A4%83%E5%AD%90",
    titleVi: "Gyoza Utsunomiya",
    descVi:
      "Thành phố há cảo nổi tiếng Kanto. Học: 餃子、焼き、街、ご当地.",
  },
];

const seed = JSON.parse(fs.readFileSync(seedPath, "utf8"));
const kept = seed.filter((x) => Number(x.id) < 9000);
const merged = [...kept, ...EXTRA];
fs.writeFileSync(seedPath, `${JSON.stringify(merged, null, 2)}\n`);
console.log("japan seed", merged.length, "(heritage", kept.length, "+ extra", EXTRA.length, ")");

const layer = spawnSync(process.execPath, [path.join(__dirname, "build-culture-desk-layer.mjs")], {
  cwd: root,
  stdio: "inherit",
});
if (layer.status !== 0) process.exit(layer.status || 1);
