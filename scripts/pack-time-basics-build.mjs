/**
 * Builder: time-basics discovery pack (byLevel).
 * Run: node scripts/pack-time-basics-build.mjs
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
} from "./skills-byLevel-build-lib.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const legacyPath = path.join(__dirname, "..", "src", "data", "skills", "time-basics.json");
const legacyUnits = loadLegacyUnits(legacyPath);

const STORY_EXT = {
  u1: [
    "Vy còn tô thêm một dải màu tím cho việc giúp việc nhà — thấy giờ vàng vừa đủ nếu không ôm hết.",
    "Cuối tuần sau Vy mời bạn cùng vẽ vòng tròn; hai bạn thừa ra khoảng thời gian khác nhau và học cách không so bì.",
  ],
  u2: [
    "Đức thử viết mức tối thiểu khi mệt: một bài toán và tắm — vẫn tick phần phải làm.",
    "Cuối tuần Đức kể cho lớp: chơi sau bài giúp ngủ ngon hơn là học gấp lúc chín giờ.",
  ],
  u3: [
    "Lan dán băng dính nhắc 'toán + mười phút' lên đồng hồ để mắt nhìn thấy.",
    "Một lần Lan đến đúng giờ nhờ đệm — bạn khen vì không phải chờ trong nắng nóng.",
  ],
  u4: [
    "Minh dán sticker con voi lên từng mảnh việc nhỏ trên tường phòng học.",
    "Nhóm rủ Minh chơi giữa chừng — Minh nói đang ở bước thí nghiệm, hẹn sau khi tick xong.",
  ],
  u5: [
    "Tú ghi chú nhỏ khi khối trượt: 'mưa nên bài chuyển sáng' — không coi là thất bại.",
    "Cả nhà thống nhất mười phút im tiếng khi Tú học — Tú đổi lại dọn bàn sau bữa.",
  ],
  u6: [
    "Hà dán miếng giấy 'nghỉ = học tiếp' bên đồng hồ để nhắc não.",
    "Sau kỳ thi Hà thấy điểm ổn hơn vì không ôm sách quá khuya cả tuần.",
  ],
  u7: [
    "Nam mời nhóm giao ca setup — ai đến sớm thì mở cửa, ai trễ thì nhắn trước.",
    "Một lần tắc vì mưa Nam vẫn đúng giờ vì đã để thời gian đệm lớn hơn.",
  ],
  u8: [
    "Trang dán lịch sticker cạnh gương — mỗi sáng thấy chuỗi ngày là động lực nhẹ.",
    "Tháng thứ hai Trang tăng lên mười phút đọc vì năm phút đã thành tự nhiên.",
  ],
};

const UNIT_META = [
  { goal: "Nhìn rõ một ngày có bao nhiêu giờ tự chọn và chọn việc vừa sức.", difficulty: 1 },
  { goal: "Làm việc phải trước, thưởng việc muốn sau mà vẫn vui.", difficulty: 1 },
  { goal: "Ước thời gian và học từ chênh lệch giữa dự kiến và thực tế.", difficulty: 2 },
  { goal: "Chia việc lớn thành bước nhỏ làm được mỗi ngày.", difficulty: 2 },
  { goal: "Khung giờ chiều giúp học và chơi không đá nhau.", difficulty: 2 },
  { goal: "Coi nghỉ ngắn là phần của kế hoạch, không phải lười.", difficulty: 3 },
  { goal: "Khi trễ: báo sớm, bù việc và sửa thói quen.", difficulty: 3 },
  { goal: "Gắn thói quen nhỏ vào việc sẵn có mỗi ngày.", difficulty: 3 },
];

function timePractice(idx, lk, unit) {
  const custom = {
    u1: () => [
      TF(
        "p1",
        "Thức khuya thêm giờ vào cuối tuần không ảnh hưởng thứ Hai.",
        false,
        "Đúng — mượn giờ ngủ làm mệt ngày sau.",
        "Một ngày vẫn chỉ hai mươi tư giờ.",
      ),
    ],
    u2: () => [
      OR(
        "p1",
        "Sắp thứ tự chiều hợp lý:",
        ["Làm bài có hạn", "Nghỉ ngắn", "Chơi game đã hẹn", "Tắt máy lúc ngủ"],
        [0, 1, 2, 3],
        "Phải làm xong trước phần thưởng.",
        "Chơi trước bài dễ căng và làm vội.",
      ),
    ],
    u3: () => [
      SC(
        "p1",
        "Bạn hỏi 'mười phút là xong mà' — em vừa thấy bài khó hơn. Em?",
        ["Hứa lại mười phút cho chắc", "Nói cần thêm thời gian và ghi lại thực tế", "Bỏ không làm", "Giận bạn"],
        1,
        "Thành thật về ước lượng giúp hẹn đúng.",
        "Ước ảo làm hỏng lịch chung.",
      ),
    ],
    u4: () => [
      TF(
        "p1",
        "Chỉ vẽ kế hoạch đẹp mà không làm bước nhỏ hôm nay vẫn tiến.",
        false,
        "Đúng — cắt nhỏ để hành động từng ngày.",
        "Bước nhỏ hôm nay mới kéo dự án.",
      ),
    ],
    u5: () => [
      OR(
        "p1",
        "Khối chiều hợp lý:",
        ["Nghỉ nhẹ sau về", "Học chính", "Tự do có giới hạn", "Ăn tối neo ngày"],
        [0, 1, 2, 3],
        "Khung mềm giúp não biết lúc nào làm gì.",
        "Chơi trước học dễ trôi đến tối.",
      ),
    ],
    u6: () => [
      TF(
        "p1",
        "Nghỉ ngắn giữa các khối học thường giúp nhớ tốt hơn ôm sách liền ba tiếng.",
        true,
        "Đúng — não cần hồi phục nhẹ.",
        "Kiệt sức làm giờ học kém chất.",
      ),
    ],
    u7: () => [
      SC(
        "p1",
        "Em trễ họp nhóm — đang trên đường. Em làm gì trước?",
        ["Im đến nơi rồi xin lỗi", "Nhắn nhóm khoảng mấy giờ tới", "Đổ hết cho tắc đường", "Bỏ họp"],
        1,
        "Báo sớm giảm căng cho cả nhóm.",
        "Im lặng khiến bạn lo không biết.",
      ),
    ],
    u8: () => [
      TF(
        "p1",
        "Bỏ thói quen một ngày thì nên chờ đầu tháng mới bắt lại.",
        false,
        "Đúng — quay lại ngày kế, không chờ mốc xa.",
        "Một ngày lệch không hủy cả chuỗi dài.",
      ),
    ],
  };
  const base = custom[unit.id] ? custom[unit.id]() : practiceForSlot(idx, lk);
  if (lk === "1") return base;
  const second =
    lk === "3"
      ? SC(
          "p2",
          "Mọi việc cùng gọi là gấp — em chọn thế nào?",
          ["Làm việc ai hối to nhất", "Hỏi việc nào có hạn và hậu quả lớn nhất", "Lướt máy cho hết", "Ngủ luôn"],
          1,
          "Hạn và hậu quả quan trọng hơn tiếng ồn.",
          "Gấp giả dễ lấn việc chính.",
        )
      : TF(
          "p2",
          "Giữ giờ ngủ giống giữ giờ vào lớp là một cách bảo vệ kế hoạch.",
          true,
          "Đúng — ngủ đủ giúp ngày sau giữ khung.",
          "Mệt kéo dài làm mọi lịch trượt.",
        );
  return [...base, second];
}

const pack = {
  id: "time-basics",
  title: "Biết bơi trong biển thời gian",
  blurb:
    "Một ngày không thêm giờ — học chọn việc, ước lượng, chia nhỏ, lên lịch chiều, nghỉ đúng lúc và giữ thói quen nhỏ mỗi ngày. Phù hợp từ khoảng 7 đến 16 tuổi, từng bước nhẹ.",
  goals: [
    "Biết mình còn bao nhiêu giờ tự chọn và dùng vàng cho việc quan trọng.",
    "Ước lượng, chia nhỏ việc và khung chiều — không ôm quá sức.",
    "Nghỉ có chủ đích, sửa khi trễ và giữ thói quen nhỏ bền vững.",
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
      byLevel: buildLevels(u, i, STORY_EXT, timePractice),
    };
  }),
};

const outMjs = path.join(__dirname, "pack-time-basics.mjs");
const { src } = writePackMjs(outMjs, pack, "pack-time-basics-build.mjs");
fs.writeFileSync(outMjs, src, "utf8");
const ok = validatePack(pack);
console.log(pack.id, pack.units.length, ok);
if (!ok) process.exit(1);