/**
 * Build Study Desk ZH grammar drill bank (HSK-banded, original prompts).
 * Not official HSK. License: Study Desk original content.
 *
 * Output: src/data/grammar-zh.json
 * Usage: node scripts/build-grammar-zh.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(__dirname, "..", "src", "data", "grammar-zh.json");

/** @typedef {{ level: string, pattern: string, meaning: string, prompt: string, choices: string[], answer: number, note: string, tags?: string[] }} Spec */

/** @type {Spec[]} */
const specs = [
  // —— HSK1 ——
  { level: "HSK1", pattern: "是", meaning: "là / equative", prompt: "我____学生。", choices: ["是", "在", "有", "很"], answer: 0, note: "N + 是 + N · Tôi là học sinh.", tags: ["copula"] },
  { level: "HSK1", pattern: "很", meaning: "rất (trạng thái tính từ)", prompt: "她____高兴。", choices: ["是", "很", "的", "了"], answer: 1, note: "Adj thường cần 很 khi vị ngữ.", tags: ["degree"] },
  { level: "HSK1", pattern: "不", meaning: "phủ định", prompt: "我____喜欢咖啡。", choices: ["没", "不", "别", "无"], answer: 1, note: "不 phủ định thói quen / ý muốn.", tags: ["negation"] },
  { level: "HSK1", pattern: "没", meaning: "phủ định có / hoàn thành", prompt: "我____有书。", choices: ["不", "没", "别", "未"], answer: 1, note: "没(有) phủ định sở hữu / quá khứ.", tags: ["negation"] },
  { level: "HSK1", pattern: "在 + địa điểm", meaning: "ở tại", prompt: "书____桌子上。", choices: ["是", "有", "在", "给"], answer: 2, note: "Chủ ngữ + 在 + nơi.", tags: ["location"] },
  { level: "HSK1", pattern: "有", meaning: "có", prompt: "我____两个朋友。", choices: ["是", "在", "有", "做"], answer: 2, note: "有 = tồn tại / sở hữu.", tags: ["existence"] },
  { level: "HSK1", pattern: "的 (sở hữu)", meaning: "của", prompt: "这是我____书。", choices: ["地", "得", "的", "了"], answer: 2, note: "N1 + 的 + N2.", tags: ["particle"] },
  { level: "HSK1", pattern: "吗", meaning: "câu hỏi yes/no", prompt: "你是老师____？", choices: ["呢", "吧", "吗", "啊"], answer: 2, note: "Cuối câu + 吗.", tags: ["question"] },
  { level: "HSK1", pattern: "呢", meaning: "còn… thì sao?", prompt: "我很好，你____？", choices: ["吗", "呢", "吧", "了"], answer: 1, note: "Hỏi lại đối phương.", tags: ["question"] },
  { level: "HSK1", pattern: "了 (hoàn thành)", meaning: "đã…", prompt: "我吃____。", choices: ["的", "了", "过", "着"], answer: 1, note: "Động từ + 了: hoàn tất / đổi trạng thái.", tags: ["aspect"] },
  { level: "HSK1", pattern: "也", meaning: "cũng", prompt: "我也____学生。", choices: ["是", "很", "在", "有"], answer: 0, note: "也 đứng trước vị ngữ.", tags: ["addition"] },
  { level: "HSK1", pattern: "都", meaning: "đều", prompt: "我们____喜欢茶。", choices: ["也", "都", "很", "才"], answer: 1, note: "都 = tất cả đều.", tags: ["quantity"] },
  { level: "HSK1", pattern: "量词 个", meaning: "lượng từ", prompt: "一____人", choices: ["本", "个", "只", "条"], answer: 1, note: "个 dùng rộng với người/đồ.", tags: ["measure"] },
  { level: "HSK1", pattern: "量词 本", meaning: "lượng từ sách", prompt: "两____书", choices: ["个", "本", "张", "支"], answer: 1, note: "本 cho sách.", tags: ["measure"] },
  { level: "HSK1", pattern: "想 + V", meaning: "muốn làm", prompt: "我想____水。", choices: ["喝", "吃了", "是", "在"], answer: 0, note: "想 + động từ.", tags: ["modal"] },
  { level: "HSK1", pattern: "会", meaning: "biết làm / sẽ", prompt: "我会____汉语。", choices: ["说", "是", "在", "有"], answer: 0, note: "会 = kỹ năng hoặc tương lai gần.", tags: ["modal"] },
  { level: "HSK1", pattern: "能", meaning: "có thể", prompt: "你____帮我吗？", choices: ["会", "能", "想", "要"], answer: 1, note: "能 = khả năng / điều kiện cho phép.", tags: ["modal"] },
  { level: "HSK1", pattern: "和", meaning: "và", prompt: "我____他是朋友。", choices: ["跟", "和", "给", "对"], answer: 1, note: "N + 和 + N.", tags: ["conjunction"] },
  { level: "HSK1", pattern: "几 / 多少", meaning: "bao nhiêu", prompt: "你有____本书？", choices: ["什么", "几", "哪", "谁"], answer: 1, note: "几 + lượng từ cho số nhỏ.", tags: ["question"] },
  { level: "HSK1", pattern: "什么", meaning: "cái gì", prompt: "这是____？", choices: ["谁", "哪儿", "什么", "怎么"], answer: 2, note: "什么 hỏi sự vật.", tags: ["question"] },

  // —— HSK2 ——
  { level: "HSK2", pattern: "正在…", meaning: "đang…", prompt: "他____看书。", choices: ["已经", "正在", "刚刚", "还"], answer: 1, note: "正在 + V = đang diễn ra.", tags: ["aspect"] },
  { level: "HSK2", pattern: "着", meaning: "trạng thái tiếp diễn", prompt: "门开____。", choices: ["了", "过", "着", "的"], answer: 2, note: "V + 着: duy trì trạng thái.", tags: ["aspect"] },
  { level: "HSK2", pattern: "过", meaning: "đã từng", prompt: "我去____北京。", choices: ["了", "过", "着", "的"], answer: 1, note: "V + 过: kinh nghiệm.", tags: ["aspect"] },
  { level: "HSK2", pattern: "比", meaning: "so sánh hơn", prompt: "今天____昨天冷。", choices: ["跟", "比", "和", "对"], answer: 1, note: "A 比 B + adj.", tags: ["comparison"] },
  { level: "HSK2", pattern: "从…到…", meaning: "từ… đến…", prompt: "____家____学校很近。", choices: ["从…到", "对…说", "把…给", "让…去"], answer: 0, note: "从 A 到 B.", tags: ["structure"] },
  { level: "HSK2", pattern: "因为…所以…", meaning: "vì… nên…", prompt: "____下雨，____我没去。", choices: ["虽然…但是", "因为…所以", "不但…而且", "又…又"], answer: 1, note: "Nguyên nhân → kết quả.", tags: ["reason"] },
  { level: "HSK2", pattern: "虽然…但是…", meaning: "mặc dù… nhưng…", prompt: "____难，____我喜欢。", choices: ["因为…所以", "虽然…但是", "如果…就", "又…又"], answer: 1, note: "Nhượng bộ.", tags: ["concession"] },
  { level: "HSK2", pattern: "要…了", meaning: "sắp…", prompt: "火车要开____。", choices: ["着", "过", "了", "的"], answer: 2, note: "要 + V + 了: sắp xảy ra.", tags: ["aspect"] },
  { level: "HSK2", pattern: "就", meaning: "thì / ngay", prompt: "下了课我____回家。", choices: ["才", "就", "都", "还"], answer: 1, note: "就: sớm / liền.", tags: ["adverb"] },
  { level: "HSK2", pattern: "才", meaning: "mới (muộn)", prompt: "九点他____来。", choices: ["就", "才", "都", "也"], answer: 1, note: "才: muộn hơn mong đợi.", tags: ["adverb"] },
  { level: "HSK2", pattern: "每", meaning: "mỗi", prompt: "____天我喝咖啡。", choices: ["这", "那", "每", "某"], answer: 2, note: "每 + lượng từ / 天.", tags: ["quantity"] },
  { level: "HSK2", pattern: "真", meaning: "thật sự", prompt: "天气____好！", choices: ["很", "真", "太不", "更"], answer: 1, note: "真 + adj (cảm thán).", tags: ["degree"] },
  { level: "HSK2", pattern: "太…了", meaning: "quá…", prompt: "这件衣服太贵____。", choices: ["的", "了", "着", "过"], answer: 1, note: "太 + adj + 了.", tags: ["degree"] },
  { level: "HSK2", pattern: "怎么", meaning: "như thế nào", prompt: "这个字____写？", choices: ["什么", "怎么", "哪", "谁"], answer: 1, note: "怎么 hỏi cách.", tags: ["question"] },
  { level: "HSK2", pattern: "为什么", meaning: "tại sao", prompt: "你____不来？", choices: ["怎么", "为什么", "什么", "哪"], answer: 1, note: "为什么 hỏi lý do.", tags: ["question"] },
  { level: "HSK2", pattern: "给", meaning: "cho / giúp", prompt: "请____我一杯水。", choices: ["对", "给", "跟", "把"], answer: 1, note: "给 + người nhận.", tags: ["coverb"] },
  { level: "HSK2", pattern: "让", meaning: "để / bảo", prompt: "老师____我们写字。", choices: ["给", "让", "被", "把"], answer: 1, note: "让 + người + V.", tags: ["causative"] },
  { level: "HSK2", pattern: "得 (bổ ngữ)", meaning: "…đến mức", prompt: "他说____很好。", choices: ["的", "地", "得", "了"], answer: 2, note: "V + 得 + bổ ngữ mức độ.", tags: ["particle"] },
  { level: "HSK2", pattern: "地 (trạng ngữ)", meaning: "một cách…", prompt: "他高兴____说。", choices: ["的", "地", "得", "了"], answer: 1, note: "Adj + 地 + V.", tags: ["particle"] },
  { level: "HSK2", pattern: "别", meaning: "đừng", prompt: "____着急！", choices: ["不", "没", "别", "未"], answer: 2, note: "别 + V: mệnh lệnh phủ định.", tags: ["negation"] },

  // —— HSK3 ——
  { level: "HSK3", pattern: "把", meaning: "đem / đưa đối tượng", prompt: "请____书放在桌子上。", choices: ["被", "把", "让", "给"], answer: 1, note: "把 + O + V + kết quả.", tags: ["coverb"] },
  { level: "HSK3", pattern: "被", meaning: "bị động", prompt: "杯子____打碎了。", choices: ["把", "被", "让", "给"], answer: 1, note: "N + 被 + (agent) + V.", tags: ["passive"] },
  { level: "HSK3", pattern: "如果…就…", meaning: "nếu… thì…", prompt: "____下雨，我____不出去。", choices: ["虽然…但是", "如果…就", "因为…所以", "不但…而且"], answer: 1, note: "Điều kiện.", tags: ["condition"] },
  { level: "HSK3", pattern: "不但…而且…", meaning: "không chỉ… mà còn…", prompt: "他____会汉语，____会英语。", choices: ["因为…所以", "不但…而且", "虽然…但是", "又…又"], answer: 1, note: "Bổ sung tích cực.", tags: ["addition"] },
  { level: "HSK3", pattern: "又…又…", meaning: "vừa… vừa…", prompt: "天气____冷____下雨。", choices: ["又…又", "既…也", "越…越", "一边…一边"], answer: 0, note: "Hai tính chất cùng lúc.", tags: ["addition"] },
  { level: "HSK3", pattern: "一边…一边…", meaning: "vừa… vừa… (hành động)", prompt: "他____听歌____写作业。", choices: ["又…又", "一边…一边", "越…越", "先…再"], answer: 1, note: "Hai hành động song song.", tags: ["sequence"] },
  { level: "HSK3", pattern: "先…再…", meaning: "trước… rồi…", prompt: "____洗手，____吃饭。", choices: ["一边…一边", "先…再", "又…又", "越…越"], answer: 1, note: "Thứ tự hành động.", tags: ["sequence"] },
  { level: "HSK3", pattern: "越…越…", meaning: "càng… càng…", prompt: "汉语____学____有意思。", choices: ["又…又", "越…越", "一边…一边", "先…再"], answer: 1, note: "Xu hướng tăng.", tags: ["degree"] },
  { level: "HSK3", pattern: "对…来说", meaning: "đối với…", prompt: "____我____，汉语不难。", choices: ["对…来说", "从…到", "把…给", "让…去"], answer: 0, note: "Góc nhìn người nói.", tags: ["structure"] },
  { level: "HSK3", pattern: "跟…一样", meaning: "giống như…", prompt: "他跟哥哥____高。", choices: ["比", "一样", "更", "最"], answer: 1, note: "跟 A 一样 + adj.", tags: ["comparison"] },
  { level: "HSK3", pattern: "还是", meaning: "hay là (hỏi)", prompt: "你喝茶____喝咖啡？", choices: ["或者", "还是", "而且", "但是"], answer: 1, note: "还是 trong câu hỏi lựa chọn.", tags: ["choice"] },
  { level: "HSK3", pattern: "或者", meaning: "hoặc (khẳng định)", prompt: "周末我看书____看电影。", choices: ["还是", "或者", "而且", "但是"], answer: 1, note: "或者 trong câu khẳng định.", tags: ["choice"] },
  { level: "HSK3", pattern: "已经", meaning: "đã rồi", prompt: "我____吃饭了。", choices: ["正在", "已经", "刚刚", "还"], answer: 1, note: "已经 + V + 了.", tags: ["aspect"] },
  { level: "HSK3", pattern: "刚 / 刚刚", meaning: "vừa mới", prompt: "他____到家。", choices: ["已经", "刚刚", "正在", "还"], answer: 1, note: "刚刚: vừa xảy ra.", tags: ["time"] },
  { level: "HSK3", pattern: "还", meaning: "còn / vẫn", prompt: "我____没做完。", choices: ["就", "才", "还", "都"], answer: 2, note: "还: vẫn chưa / thêm.", tags: ["adverb"] },
  { level: "HSK3", pattern: "更", meaning: "hơn nữa", prompt: "今天____冷。", choices: ["最", "更", "太", "真"], answer: 1, note: "更 + adj: so với trước.", tags: ["comparison"] },
  { level: "HSK3", pattern: "最", meaning: "nhất", prompt: "这是____好的。", choices: ["更", "最", "太", "真"], answer: 1, note: "最 + adj.", tags: ["comparison"] },
  { level: "HSK3", pattern: "为了", meaning: "để / vì mục đích", prompt: "____学汉语，他每天练习。", choices: ["因为", "为了", "所以", "虽然"], answer: 1, note: "为了 + mục đích.", tags: ["reason"] },
  { level: "HSK3", pattern: "应该", meaning: "nên", prompt: "你____多休息。", choices: ["会", "能", "应该", "想"], answer: 2, note: "应该 + V.", tags: ["modal"] },
  { level: "HSK3", pattern: "可能", meaning: "có lẽ", prompt: "他____不来了。", choices: ["一定", "可能", "必须", "应该"], answer: 1, note: "可能: khả năng.", tags: ["modal"] },

  // —— HSK4 ——
  { level: "HSK4", pattern: "不但不…反而…", meaning: "không những không… mà còn ngược lại", prompt: "他____生气，____笑了。", choices: ["不但不…反而", "因为…所以", "虽然…但是", "如果…就"], answer: 0, note: "Kết quả trái mong đợi.", tags: ["concession"] },
  { level: "HSK4", pattern: "无论…都…", meaning: "dù… cũng…", prompt: "____多难，我____要学。", choices: ["如果…就", "无论…都", "因为…所以", "不但…而且"], answer: 1, note: "无论 / 不管 + đều.", tags: ["concession"] },
  { level: "HSK4", pattern: "既然…就…", meaning: "đã… thì…", prompt: "____决定了，____开始吧。", choices: ["如果…就", "既然…就", "虽然…但是", "因为…所以"], answer: 1, note: "Thừa nhận tiền đề → hành động.", tags: ["reason"] },
  { level: "HSK4", pattern: "即使…也…", meaning: "ngay cả nếu… cũng…", prompt: "____下雨，我____去。", choices: ["因为…所以", "即使…也", "不但…而且", "又…又"], answer: 1, note: "Giả định cực đoan.", tags: ["concession"] },
  { level: "HSK4", pattern: "只要…就…", meaning: "chỉ cần… là…", prompt: "____努力，____能进步。", choices: ["只有…才", "只要…就", "无论…都", "既然…就"], answer: 1, note: "Điều kiện đủ.", tags: ["condition"] },
  { level: "HSK4", pattern: "只有…才…", meaning: "chỉ khi… mới…", prompt: "____认真，____能学会。", choices: ["只要…就", "只有…才", "无论…都", "如果…就"], answer: 1, note: "Điều kiện cần.", tags: ["condition"] },
  { level: "HSK4", pattern: "连…都/也…", meaning: "ngay cả… cũng…", prompt: "____孩子____懂。", choices: ["比…更", "连…都", "跟…一样", "越…越"], answer: 1, note: "Nhấn mạnh cực đoan.", tags: ["emphasis"] },
  { level: "HSK4", pattern: "靠", meaning: "dựa vào", prompt: "成功要____努力。", choices: ["给", "靠", "把", "被"], answer: 1, note: "靠 + phương tiện / người.", tags: ["coverb"] },
  { level: "HSK4", pattern: "通过", meaning: "thông qua", prompt: "____练习，他进步了。", choices: ["为了", "通过", "因为", "按照"], answer: 1, note: "通过 + cách thức.", tags: ["coverb"] },
  { level: "HSK4", pattern: "按照", meaning: "theo / dựa theo", prompt: "请____计划做。", choices: ["为了", "按照", "通过", "关于"], answer: 1, note: "按照 + chuẩn mực.", tags: ["coverb"] },
  { level: "HSK4", pattern: "关于", meaning: "về (chủ đề)", prompt: "这是一本____中国的书。", choices: ["对于", "关于", "为了", "按照"], answer: 1, note: "关于 + đề tài.", tags: ["relation"] },
  { level: "HSK4", pattern: "对于", meaning: "đối với (thái độ)", prompt: "____这个问题，我有看法。", choices: ["关于", "对于", "通过", "按照"], answer: 1, note: "对于 + đối tượng đánh giá.", tags: ["relation"] },
  { level: "HSK4", pattern: "起来", meaning: "bắt đầu / nhìn chung", prompt: "天气暖____了。", choices: ["下去", "起来", "出来", "过来"], answer: 1, note: "V + 起来.", tags: ["result"] },
  { level: "HSK4", pattern: "下去", meaning: "tiếp tục xuống / duy trì", prompt: "请说____。", choices: ["起来", "下去", "出来", "过来"], answer: 1, note: "V + 下去: tiếp tục.", tags: ["result"] },
  { level: "HSK4", pattern: "出来", meaning: "ra (kết quả)", prompt: "我想____一个办法。", choices: ["起来", "下去", "出来", "过来"], answer: 2, note: "V + 出来: xuất hiện kết quả.", tags: ["result"] },
  { level: "HSK4", pattern: "着 (đang đeo/giữ)", meaning: "đang mang", prompt: "他穿____一件红衣服。", choices: ["了", "过", "着", "的"], answer: 2, note: "Trạng thái mặc/đeo.", tags: ["aspect"] },
  { level: "HSK4", pattern: "到底", meaning: "rốt cuộc", prompt: "你____去不去？", choices: ["终于", "到底", "竟然", "简直"], answer: 1, note: "Câu hỏi thúc giục.", tags: ["emphasis"] },
  { level: "HSK4", pattern: "竟然", meaning: "không ngờ", prompt: "他____忘了。", choices: ["终于", "竟然", "到底", "几乎"], answer: 1, note: "Bất ngờ.", tags: ["emotion"] },
  { level: "HSK4", pattern: "几乎", meaning: "hầu như", prompt: "我____忘了。", choices: ["终于", "几乎", "竟然", "到底"], answer: 1, note: "几乎 + V.", tags: ["degree"] },
  { level: "HSK4", pattern: "值得", meaning: "đáng", prompt: "这本书很____看。", choices: ["应该", "值得", "可能", "必须"], answer: 1, note: "值得 + V.", tags: ["modal"] },

  // —— HSK5 ——
  { level: "HSK5", pattern: "反而", meaning: "ngược lại", prompt: "休息不够，____更累。", choices: ["所以", "反而", "而且", "于是"], answer: 1, note: "Kết quả trái kỳ vọng.", tags: ["result"] },
  { level: "HSK5", pattern: "从而", meaning: "do đó / nhờ vậy", prompt: "他努力学习，____进步很快。", choices: ["反而", "从而", "然而", "况且"], answer: 1, note: "Kết quả logic.", tags: ["result"] },
  { level: "HSK5", pattern: "然而", meaning: "tuy nhiên (văn)", prompt: "计划很好，____难以实现。", choices: ["从而", "然而", "于是", "况且"], answer: 1, note: "Chuyển ý formal.", tags: ["concession"] },
  { level: "HSK5", pattern: "况且", meaning: "huống chi", prompt: "太晚了，____还下雨。", choices: ["然而", "况且", "从而", "反而"], answer: 1, note: "Thêm lý do.", tags: ["addition"] },
  { level: "HSK5", pattern: "以免", meaning: "để tránh", prompt: "早出门，____迟到。", choices: ["以免", "以便", "以致", "以至于"], answer: 0, note: "Mục đích tránh xấu.", tags: ["purpose"] },
  { level: "HSK5", pattern: "以便", meaning: "để tiện", prompt: "写清楚，____大家明白。", choices: ["以免", "以便", "以致", "然而"], answer: 1, note: "Mục đích tích cực.", tags: ["purpose"] },
  { level: "HSK5", pattern: "以至于", meaning: "đến nỗi", prompt: "他太累了，____生病。", choices: ["以免", "以便", "以至于", "况且"], answer: 2, note: "Hệ quả mạnh.", tags: ["result"] },
  { level: "HSK5", pattern: "与其…不如…", meaning: "thà… còn hơn…", prompt: "____抱怨，____行动。", choices: ["不但…而且", "与其…不如", "即使…也", "无论…都"], answer: 1, note: "So sánh lựa chọn.", tags: ["choice"] },
  { level: "HSK5", pattern: "宁可…也不…", meaning: "thà… chứ không…", prompt: "我____走，____坐那辆车。", choices: ["与其…不如", "宁可…也不", "不但…而且", "虽然…但是"], answer: 1, note: "Ưu tiên cứng.", tags: ["choice"] },
  { level: "HSK5", pattern: "尽管…还是…", meaning: "dù… vẫn…", prompt: "____很难，他____坚持。", choices: ["如果…就", "尽管…还是", "因为…所以", "不但…而且"], answer: 1, note: "Nhượng bộ + vẫn.", tags: ["concession"] },
  { level: "HSK5", pattern: "除非…否则…", meaning: "trừ khi… nếu không…", prompt: "____下雨，____比赛照常。", choices: ["如果…就", "除非…否则", "既然…就", "只要…就"], answer: 1, note: "Ngoại lệ duy nhất.", tags: ["condition"] },
  { level: "HSK5", pattern: "鉴于", meaning: "xét thấy", prompt: "____情况变化，计划调整。", choices: ["为了", "鉴于", "通过", "按照"], answer: 1, note: "Văn viết / formal.", tags: ["reason"] },
  { level: "HSK5", pattern: "不妨", meaning: "không ngại / thử", prompt: "你____再想想。", choices: ["必须", "不妨", "应该", "可能"], answer: 1, note: "Gợi ý nhẹ.", tags: ["modal"] },
  { level: "HSK5", pattern: "未必", meaning: "chưa chắc", prompt: "他____同意。", choices: ["一定", "未必", "必须", "应该"], answer: 1, note: "Phủ định chắc chắn.", tags: ["modal"] },
  { level: "HSK5", pattern: "一向", meaning: "vốn dĩ / vẫn luôn", prompt: "他____很认真。", choices: ["正在", "一向", "刚刚", "已经"], answer: 1, note: "Thói quen lâu dài.", tags: ["time"] },
  { level: "HSK5", pattern: "逐渐", meaning: "dần dần", prompt: "天气____变暖。", choices: ["突然", "逐渐", "立刻", "终于"], answer: 1, note: "Quá trình chậm.", tags: ["manner"] },
  { level: "HSK5", pattern: "往往", meaning: "thường (quy luật)", prompt: "晚上他____读书。", choices: ["正在", "往往", "已经", "刚刚"], answer: 1, note: "Khác hơi với 常常.", tags: ["time"] },
  { level: "HSK5", pattern: "至于", meaning: "còn về…", prompt: "计划已定，____细节以后再说。", choices: ["关于", "至于", "对于", "通过"], answer: 1, note: "Chuyển chủ đề phụ.", tags: ["relation"] },
  { level: "HSK5", pattern: "比如", meaning: "ví dụ như", prompt: "运动有很多，____跑步。", choices: ["比如", "关于", "至于", "对于"], answer: 0, note: "Đưa ví dụ.", tags: ["addition"] },
  { level: "HSK5", pattern: "否则", meaning: "nếu không thì", prompt: "快点，____会迟到。", choices: ["然而", "否则", "从而", "况且"], answer: 1, note: "Hệ quả nếu không làm.", tags: ["condition"] },

  // —— HSK6 ——
  { level: "HSK6", pattern: "未免", meaning: "e rằng hơi…", prompt: "这样说____太过分。", choices: ["未必", "未免", "不妨", "一向"], answer: 1, note: "Phê bình nhẹ.", tags: ["criticism"] },
  { level: "HSK6", pattern: "岂不", meaning: "há chẳng…", prompt: "这样____更好？", choices: ["未必", "岂不", "未免", "不妨"], answer: 1, note: "Câu hỏi tu từ.", tags: ["emphasis"] },
  { level: "HSK6", pattern: "不妨说", meaning: "có thể nói là", prompt: "____，这是一次考验。", choices: ["未免", "不妨说", "岂不", "未必"], answer: 1, note: "Diễn đạt quan điểm.", tags: ["modal"] },
  { level: "HSK6", pattern: "与其说…不如说…", meaning: "nói… chẳng bằng nói…", prompt: "____失败，____经验。", choices: ["宁可…也不", "与其说…不如说", "不但…而且", "虽然…但是"], answer: 1, note: "Định nghĩa lại.", tags: ["choice"] },
  { level: "HSK6", pattern: "之所以…是因为…", meaning: "sở dĩ… là vì…", prompt: "他____成功，____坚持。", choices: ["如果…就", "之所以…是因为", "虽然…但是", "不但…而且"], answer: 1, note: "Nhấn mạnh nguyên nhân.", tags: ["reason"] },
  { level: "HSK6", pattern: "就…而言", meaning: "xét về…", prompt: "____能力____，他很强。", choices: ["对…来说", "就…而言", "从…到", "把…给"], answer: 1, note: "Khung đánh giá formal.", tags: ["structure"] },
  { level: "HSK6", pattern: "鉴于…起见", meaning: "vì lẽ…", prompt: "____安全____，请勿入内。", choices: ["为了…而", "鉴于…起见", "通过…来", "按照…办"], answer: 1, note: "Văn hành chính.", tags: ["reason"] },
  { level: "HSK6", pattern: "无非", meaning: "chẳng qua chỉ", prompt: "他____想帮忙。", choices: ["未必", "无非", "未免", "岂不"], answer: 1, note: "Giảm nhẹ / giải thích.", tags: ["emphasis"] },
  { level: "HSK6", pattern: "何况", meaning: "huống hồ", prompt: "大人都累，____孩子。", choices: ["况且", "何况", "然而", "从而"], answer: 1, note: "Đẩy mạnh lập luận.", tags: ["addition"] },
  { level: "HSK6", pattern: "索性", meaning: "đành / luôn thể", prompt: "太晚了，____明天再做。", choices: ["逐渐", "索性", "往往", "一向"], answer: 1, note: "Quyết định dứt khoát.", tags: ["manner"] },
  { level: "HSK6", pattern: "不免", meaning: "khó tránh", prompt: "分别时____难过。", choices: ["未必", "不免", "不妨", "未免"], answer: 1, note: "Cảm xúc tự nhiên.", tags: ["emotion"] },
  { level: "HSK6", pattern: "进而", meaning: "tiếp đó / hơn nữa", prompt: "先理解概念，____应用。", choices: ["从而", "进而", "然而", "否则"], answer: 1, note: "Bước tiếp theo.", tags: ["sequence"] },
  { level: "HSK6", pattern: "加以", meaning: "cộng thêm", prompt: "问题复杂，____时间紧。", choices: ["况且", "加以", "从而", "然而"], answer: 1, note: "Thêm yếu tố.", tags: ["addition"] },
  { level: "HSK6", pattern: "藉由 / 借由", meaning: "nhờ vào (văn)", prompt: "____这次机会，他成长了。", choices: ["为了", "借由", "关于", "至于"], answer: 1, note: "Phương tiện formal (cũng viết 借由).", tags: ["coverb"] },
  { level: "HSK6", pattern: "不妨一提", meaning: "nên nhắc", prompt: "____，截止日期已近。", choices: ["未免", "不妨一提", "岂不", "无非"], answer: 1, note: "Chèn lưu ý.", tags: ["emphasis"] },
  { level: "HSK6", pattern: "从…来看", meaning: "nhìn từ…", prompt: "____结果____，计划成功了。", choices: ["对…来说", "从…来看", "就…而言", "把…给"], answer: 1, note: "Góc nhìn phân tích.", tags: ["structure"] },
  { level: "HSK6", pattern: "在…基础上", meaning: "trên cơ sở…", prompt: "____现有研究____继续。", choices: ["在…基础上", "对…来说", "从…到", "把…给"], answer: 0, note: "Nối tiếp nghiên cứu / kế hoạch.", tags: ["structure"] },
  { level: "HSK6", pattern: "无不", meaning: "không ai/không gì không", prompt: "听完后大家____感动。", choices: ["未必", "无不", "未免", "无非"], answer: 1, note: "Khẳng định toàn thể (văn).", tags: ["emphasis"] },
  { level: "HSK6", pattern: "尚且…何况…", meaning: "… còn… huống chi…", prompt: "大人____困难，____孩子。", choices: ["不但…而且", "尚且…何况", "虽然…但是", "如果…就"], answer: 1, note: "Suy luận tăng cấp.", tags: ["addition"] },
  { level: "HSK6", pattern: "非…不可", meaning: "nhất định phải…", prompt: "这件事____你做____。", choices: ["不…不", "非…不可", "又…又", "越…越"], answer: 1, note: "Bắt buộc mạnh.", tags: ["modal"] },
];

const outRows = specs.map((s, i) => ({
  id: `g-zh-${String(i + 1).padStart(3, "0")}`,
  level: s.level,
  pattern: s.pattern,
  prompt: s.prompt,
  meaning: s.meaning,
  choices: s.choices,
  answer: s.answer,
  note: `Study Desk · HSK-style · ${s.note}`,
  tags: s.tags || [],
}));

fs.writeFileSync(out, `${JSON.stringify(outRows, null, 2)}\n`, "utf8");
const byLevel = {};
for (const r of outRows) byLevel[r.level] = (byLevel[r.level] || 0) + 1;
console.log(`Wrote ${out} (${outRows.length})`, byLevel);
