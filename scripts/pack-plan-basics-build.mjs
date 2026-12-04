/**
 * Builder: plan-basics discovery pack (byLevel).
 * Run: node scripts/pack-plan-basics-build.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  TF,
  OR,
  SC,
  buildLevels,
  validatePack,
  writePackMjs,
  loadLegacyUnits,
  practiceForSlot,
} from "./skills-byLevel-build-lib.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const legacyPath = path.join(__dirname, "..", "src", "data", "skills", "plan-basics.json");
const legacyUnits = loadLegacyUnits(legacyPath);

const STORY_EXT = {
  u1: [
    "Linh đọc lại câu mục tiêu trước giờ nghỉ trưa — thấy chiều ít nhảy việc hơn.",
    "Một ngày mơ hồ Linh sửa câu thành có mốc giờ — tối tick được việc chính.",
  ],
  u2: [
    "Hùng dán list trên tủ lạnh — mẹ nhìn thấy và nhắc mang giấy sáng mai.",
    "Hùng xóa việc ảo 'để nhớ' khỏi list — còn việc thật cần tay.",
  ],
  u3: [
    "Ngọc dán số 1 trên tay cầm bút khi cám dỗ mở video.",
    "Buổi học nhóm Ngọc chia sẻ: sticky số 1 giúp cả nhóm bớt lạc đề.",
  ],
  u4: [
    "Nam ghi Q+G cạnh việc mẹ nhờ — làm ngay giữa bài mà không quên.",
    "Tối Nam xem lại: nhiều G giả đã ăn mất một khối Q.",
  ],
  u5: [
    "An hẹn bạn chơi đúng khối tự do — bạn không gọi giữa giờ Toán nữa.",
    "Khi ốm An chỉ giữ một khối học ngắn — không vứt cả kế hoạch ngày.",
  ],
  u6: [
    "Vy dán neo tuần cạnh lịch sinh hoạt gia đình — tránh hẹn trùng.",
    "Thi đột xuất thứ Tư Vy thêm dòng ôn — bớt một việc vui không hạn.",
  ],
  u7: [
    "Quân checklist nhóm online — thấy mình thiếu pin loa trước khi ngủ.",
    "Sáng Quân đến sớm giúp bạn kê bàn — cảm giác nhẹ vì tối đã chuẩn bị.",
  ],
  u8: [
    "Hằng đọc dòng 'mai thử khác' ngay sau bữa sáng — không quên sửa.",
    "Sau ba tuần Hằng tắt thông báo game khối học — pattern rõ hơn ý chí.",
  ],
};

const UNIT_META = [
  { goal: "Viết một câu mục tiêu chính cho ngày — rõ việc và mốc.", difficulty: 1 },
  { goal: "Đổ việc trong đầu ra ngoài — một dòng một việc.", difficulty: 1 },
  { goal: "Gắn số thứ tự ba việc và làm đến khi tick.", difficulty: 2 },
  { goal: "Phân biệt việc quan trọng và việc gấp — không chạy theo tiếng ping.", difficulty: 2 },
  { goal: "Khung ba khối trong ngày: học, nghỉ, tự do có giới hạn.", difficulty: 2 },
  { goal: "Neo tuần ngắn và chuẩn bị đầu tuần.", difficulty: 3 },
  { goal: "Chuẩn bị đồ tối cho sáng mai không vội.", difficulty: 3 },
  { goal: "Xem lại ba phút cuối ngày — tick, trượt, bước mai.", difficulty: 3 },
];

function planPractice(idx, lk, unit) {
  const custom = {
    u1: () => [
      TF(
        "p1",
        "Mục tiêu một câu phải liệt kê cả mười việc trong ngày.",
        false,
        "Đúng — chỉ một neo chính, việc khác là phụ.",
        "Một câu rõ đủ làm la bàn.",
      ),
    ],
    u2: () => [
      TF(
        "p1",
        "Ghi việc ra giấy giúp não nhẹ và ít quên hơn nhớ miệng.",
        true,
        "Đúng — đầu không phải kho chứa mọi thứ.",
        "List là bước đầu của kế hoạch.",
      ),
    ],
    u3: () => [
      OR(
        "p1",
        "Thứ tự chiều hợp lý:",
        ["Việc có hạn kiểm tra", "Việc nhỏ mở đường", "Việc vui đã hẹn", "Việc chuyển mai nếu trễ"],
        [0, 1, 2, 3],
        "Hạn và mở đường trước — vui có chỗ sau.",
        "Xen vui giữa bài khó dễ trôi cả ngày.",
      ),
    ],
    u4: () => [
      SC(
        "p1",
        "Video bạn rủ 'xem ngay' trong lúc ôn bài mai kiểm tra. Em?",
        ["Bỏ ôn xem luôn", "Tắt thông báo, ôn xong khối rồi xem ngắn", "Mở cả đêm", "Xóa bạn"],
        1,
        "Bài kiểm tra thuộc quan trọng hơn clip gấp giả.",
        "Khối học cần được bảo vệ.",
      ),
    ],
    u5: () => [
      TF(
        "p1",
        "Không ghi khối tự do trong ngày thường khiến game tràn sang giờ học.",
        true,
        "Đúng — tự do cần slot riêng.",
        "Khung ngày giúp học và chơi có chỗ.",
      ),
    ],
    u6: () => [
      OR(
        "p1",
        "Chủ nhật tối nên:",
        ["Đọc neo tuần", "Chuẩn bị đồ thứ Hai", "Gạch việc xong tuần", "Thở trước khi ghi nếu đang căng"],
        [3, 0, 1, 2],
        "Bình tĩnh rồi nhìn bản đồ tuần và đồ cần mang.",
        "Nhảy vào ghi khi căng dễ bỏ hết.",
      ),
    ],
    u7: () => [
      SC(
        "p1",
        "Tối mệt, chưa chuẩn bị cặp — sáng mai có thí nghiệm. Em?",
        ["Bỏ hẳn", "Tối thiểu: sách và đồ thí nghiệm vào góc bàn", "Học đêm thay", "Đổ lỗi mẹ"],
        1,
        "Tối thiểu vẫn cứu sáng vội.",
        "Hoàn hảo không bắt buộc mỗi tối.",
      ),
    ],
    u8: () => [
      TF(
        "p1",
        "Xem lại cuối ngày là viết trang tự trách dài.",
        false,
        "Đúng — tick, một dòng trượt, một bước mai là đủ.",
        "Ba phút khép ngày nhẹ hơn.",
      ),
    ],
  };
  const base = custom[unit.id] ? custom[unit.id]() : practiceForSlot(idx, lk);
  if (lk === "1") return base;
  const second =
    lk === "3"
      ? SC(
          "p2",
          "List dài quá khiến em nản — em làm gì?",
          ["Xóa hết không học", "Chọn một neo và ba việc có số thứ tự", "Thêm mười việc nữa", "Đổ lỗi thầy"],
          1,
          "Thu nhỏ phạm vi giữ động lực.",
          "Kế hoạch phải vừa sức.",
        )
      : TF(
          "p2",
          "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
          true,
          "Đúng — list cần lộ trình.",
          "Liệt kê và xếp thứ tự là hai bước.",
        );
  return [...base, second];
}

const pack = {
  id: "plan-basics",
  title: "Lên kế hoạch",
  blurb:
    "Học mục tiêu một câu, ghi việc ra ngoài, xếp thứ tự, phân biệt gấp và quan trọng, khung ngày-tuần ngắn, chuẩn bị đồ tối và nhìn lại cuối ngày — không cần bảng phức tạp, từng bước cho khoảng 7–16 tuổi.",
  goals: [
    "Có neo rõ mỗi ngày — mục tiêu một câu và list gọn.",
    "Xếp thứ tự và phân biệt quan trọng với gấp trước tiếng chuông.",
    "Khung ngày-tuần, chuẩn bị tối và xem lại cuối ngày để sửa dần.",
  ],
  readingAge: "7–16",
  attribution: "Nội dung gốc Study Desk · local-only",
  units: legacyUnits.map((u, i) => {
    const meta = UNIT_META[i];
    return {
      id: u.id,
      title: u.title,
      goal: meta.goal,
      difficulty: meta.difficulty,
      durationMin: 8,
      byLevel: buildLevels(u, i, STORY_EXT, planPractice),
    };
  }),
};

const outMjs = path.join(__dirname, "pack-plan-basics.mjs");
const { src } = writePackMjs(outMjs, pack, "pack-plan-basics-build.mjs");
fs.writeFileSync(outMjs, src, "utf8");
const ok = validatePack(pack);
console.log(pack.id, pack.units.length, ok);
if (!ok) process.exit(1);