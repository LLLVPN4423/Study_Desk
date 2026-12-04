/**
 * Builder: econ-basics discovery pack (byLevel).
 * Run: node scripts/pack-econ-basics-build.mjs
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  C,
  Q,
  TF,
  SC,
  OR,
  L,
  writePack,
} from "./skills-by-level-helpers.mjs";
import moreUnits23 from "./pack-econ-units-2-8.mjs";
import moreUnits48 from "./pack-econ-units-4-8.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function U(id, title, goal, difficulty, durationMin, byLevel) {
  return { id, title, goal, difficulty, durationMin, byLevel };
}

const units = [
  U("muon-nhieu-co-it", "Muốn nhiều có ít", "Hiểu nguồn lực có hạn và vì sao phải chọn.", 1, 9, {
    "1": L(
      "Một túi kẹo không nuôi no cả lớp — phải chia.",
      [
        "Chiều cuối tuần, bé Ly mở tủ thấy hai gói snack và cả nhà đều đói.",
        "Mẹ nói: đồ dùng được có giới hạn, không phải lúc nào cũng vô tận.",
        "Ly muốn mời bạn chơi game, nhưng wifi nhà chỉ mượt cho hai máy một lúc.",
        "Em trai xem hoạt hình trong khi Ly học — cùng một đường mạng.",
        "Cô giáo kể lớp chỉ có mười kính hiển vi, nên phải xếp lịch từng nhóm.",
        "Ly học câu: muốn nhiều thứ cùng lúc không có nghĩa đủ cho hết.",
        "Tối cả nhà chia snack theo lịch nhỏ, không giành một lần.",
        "Ly thấy chọn khôn bớt cãi vặt hơn là tức vì thiếu.",
      ],
      [
        "Nguồn lực: thời gian, tiền, đồ ăn, chỗ ngồi… thứ ta dùng được.",
        "Muốn nhiều có ít: mong muốn thường nhiều hơn số có sẵn.",
        "Khi thiếu, phải ưu tiên việc quan trọng trước.",
        "Hiểu giới hạn giúp chia hợp lý, bớt tranh nhau.",
      ],
      ["Một sân cho ba lớp — xếp ca.", "Pin 10% — gọi mẹ hay chơi?", "Mười máy, mười lớp — lịch dùng."],
      ["Hay tưởng hiếm là bất công tự thân.", "Hay giấu hết đồ hiếm một mình."],
      [
        TF("econ-mn-l1-tf1", "Có hạn nghĩa là luôn thiếu và đáng sợ.", false, "Ổn — hạn là lý do chọn.", "Hạn bình thường, cần chia."),
        SC("econ-mn-l1-sc1", "Pin ít, em cần gọi mẹ về muộn — nên?", ["Chơi thêm", "Gọi mẹ trước", "Tắt máy im", "Xem clip"], 1, "Ưu tiên việc cần.", "Game có thể chờ sau."),
      ],
      "Thứ ta muốn thường nhiều hơn thứ ta có.",
      "Kể ba việc em muốn tối nay và một việc phải bỏ vì không đủ thời gian.",
      [C("c1", "Nguồn lực", "Thứ dùng làm việc hoặc đáp ứng nhu cầu.", "Snack, wifi"), C("c2", "Muốn nhiều có ít", "Mong muốn > sẵn có.", "Cả nhà đói"), C("c3", "Ưu tiên", "Làm việc quan trọng trước.", "Gọi mẹ"), C("c4", "Giới hạn", "Mức không vượt qua được.", "Hai máy mạng")],
      [
        Q("q1", "Vì sao không cùng dùng hết kính hiển vi?", ["Thầy cấm", "Nguồn lực có hạn", "Học sinh lười", "Không ai thích"], 1, "Máy có hạn.", "Do số lượng.", "recognize"),
        Q("q2", "Muốn nhiều có ít nghĩa?", ["Luôn nghèo", "Mong muốn > sẵn có", "Không mua gì", "Chỉ người giàu"], 1, "Chọn lựa bình thường.", "Không phải cấm.", "understand"),
        Q("q3", "Snack ít — cách hợp lý?", ["Giấu hết", "Chia theo lịch", "Cho người lớn", "Vứt"], 1, "Thỏa thuận.", "Giấu không giải quyết.", "apply"),
        Q("q4", "Bạn giận vì không đủ snack — em nói?", ["Của tớ", "Chia theo nhu cầu đã bàn", "Đánh nhau", "Im"], 1, "Nhắc quy tắc chia.", "Tranh không thêm snack.", "scenario"),
      ],
    ),
    "2": L(
      "Ly học tính ngân sách thời gian — một buổi chỉ làm được số việc nhất định.",
      [
        "Thứ Hai, Ly lập bảng: bài Toán, piano, chơi bạn — chỉ còn ba giờ rảnh.",
        "Mẹ hỏi nếu thêm phim hai giờ thì bỏ việc nào; Ly gạch chơi bạn chiều mai.",
        "Ở trường, giám thị phân ba lớp dùng một phòng tin học theo tiết.",
        "Bạn Nam than không đủ máy — Ly giải thích lịch giúp ai cũng có lượt.",
        "Cô dạy: kinh tế học bắt đầu từ câu hỏi ai dùng gì khi không đủ cho mọi người.",
        "Ly so sánh nhu cầu (ăn sáng) và mong muốn (thêm game) trên bảng.",
        "Buổi tối Ly chọn học trước vì kiểm tra sáng mai.",
        "Ly hiểu ưu tiên là quyết định kinh tế nhỏ mỗi ngày.",
        "Chị nhắc: giới hạn không xấu, chỉ nhắc ta chọn có chủ đích.",
      ],
      [
        "Ngân sách thời gian cũng là nguồn lực — dùng chỗ này thì bỏ chỗ kia.",
        "Nhu cầu khác mong muốn; ưu tiên nhu cầu trước khi thiếu.",
        "Lịch chung giúp chia tài nguyên công cộng (máy, sân).",
        "Ghi ra giúp thấy phần bỏ khi thêm việc mới.",
      ],
      ["Thêm CLB = bỏ một buổi rảnh.", "Quỹ 50k không đủ sách + toy.", "Một mic, hai người hát — xếp lượt."],
      ["Hay thêm việc mà không gạch việc bỏ.", "Hay nhầm mong muốn là nhu cầu cấp."],
      [
        OR("econ-mn-l2-or1", "Sắp bước khi pin điện thoại ít (hợp lý nhất):", ["Chơi game", "Gọi người thân cần", "Xem thêm clip", "Để hết pin"], [1, 0, 2, 3], "Việc liên lạc trước.", "Giải trí có thể sau."),
        TF("econ-mn-l2-tf1", "Mọi mong muốn đều bằng nhau khi chia nguồn lực.", false, "Đúng — cần ưu tiên.", "Nhu cầu và mục tiêu khác nhau."),
      ],
      "Khi thiếu, chọn có chủ đích hơn là tranh bốc đồng.",
      "Lập bảng ba việc tối nay + một việc hoãn vì không đủ giờ.",
      [C("c1", "Ngân sách giờ", "Thời gian chia cho việc.", "3 giờ rảnh"), C("c2", "Nhu cầu", "Cần để học/sống.", "Bài kiểm"), C("c3", "Mong muốn", "Thích nhưng có thể chờ.", "Phim"), C("c4", "Lịch chung", "Luật chia máy/sân.", "Phòng tin")],
      [
        Q("q1", "Thêm phim 2h — Ly phải?", ["Ngủ ít", "Bỏ việc khác", "Lấy thêm giờ", "Không học"], 1, "Thời gian có hạn.", "Không tự sinh giờ.", "recognize"),
        Q("q2", "Giới hạn máy tin — giải pháp?", ["Chen lấn", "Xếp lịch", "Bỏ học", "Phá máy"], 1, "Chia lượt.", "Lịch công bằng hơn.", "understand"),
        Q("q3", "Ưu tiên kiểm tra sáng mai — thể hiện?", ["Chơi trước", "Học trước", "Bỏ ngủ", "Mua đồ"], 1, "Nhu cầu học.", "Mong muốn sau.", "apply"),
        Q("q4", "Nhóm tranh một laptop — em đề xuất?", ["Ai mạnh", "Lịp xoay có thời gian", "Không ai", "Cô phạt"], 1, "Quy tắc rõ.", "Tránh cãi vô hạn.", "scenario"),
        Q("q5", "Muốn nhiều có ít dạy em?", ["Sợ hãi", "Cách chia khôn", "Bỏ mua", "Chỉ người lớn"], 1, "Chọn lựa.", "Không phải nghèo mãi.", "understand"),
      ],
    ),
    "3": L(
      "Thảo luận lớp: nếu tài nguyên tăng gấp đôi, thói quen chọn có đổi không?",
      [
        "Lớp 8 mô phỏng thành phố mini: mỗi tổ có điểm năng lượng và dự án.",
        "Nếu gấp đôi năng lượng, một tổ muốn mở thêm khu vui — tổ khác muốn thư viện.",
        "Giáo viên hỏi: nhu cầu mới hay chỉ mong muốn cũ được thỏa mãn nhiều hơn?",
        "Học sinh đọc sách mở rộng: dù tài nguyên tăng, con người vẫn đặt mục tiêu mới.",
        "Nhóm tranh miệng rồi chuyển sang biểu đồ ưu tiên có điểm số.",
        "Kết luận: hiếm buộc chọn; dư vẫn cần quy tắc vì mong muốn mở rộng.",
        "Một bạn nhắc kinh nghiệm gia đình: lương tăng vẫn phải lập ngân sách.",
        "Lớp viết: kinh tế học là khoa học về chọn lựa trong giới hạn, dù giới hạn lớn hay nhỏ.",
        "Sau giờ học, vài em áp dụng cho quỹ tiền Tết — không tiêu hết vì “giờ nhiều hơn”.",
      ],
      [
        "Tài nguyên tăng không xóa vấn đề chọn — nhu cầu và mong muốn có thể mở rộng theo.",
        "Công cụ ưu tiên (điểm, bảng) giảm tranh cảm tính.",
        "So sánh kịch bản: hiếm vs dư — luật chia vẫn cần.",
        "Liên hệ đời sống: thời gian rảnh hè cũng cần kế hoạch.",
      ],
      ["Petrol dư vẫn xếp chuyến đi.", "Tăng lương vẫn có hóa đơn.", "Nhiều giờ rảnh vẫn không học hết môn."],
      ["Hay nghĩ thừa thì không cần ngân sách.", "Hay dùng tranh thay bảng ưu tiên."],
      [
        SC("econ-mn-l3-sc1", "Tổ có gấp đôi điểm, đa số muốn game thay thư viện — bước hợp lý?", ["Bỏ học", "Bỏ phiếu + tiêu chí dự án", "Ai la to", "Tự ý"], 1, "Quyết định có luật.", "La không phải kinh tế."),
        TF("econ-mn-l3-tf1", "Khi nguồn lực nhiều hơn, con người thường không cần chọn nữa.", false, "Vẫn chọn — mục tiêu mới.", "Muốn vẫn có thể > có."),
      ],
      "Kinh tế là học chọn lựa — không chỉ chuyện thiếu.",
      "Viết hai mục tiêu nếu em có gấp đôi thời gian rảnh tuần này — chọn một làm thật.",
      [C("c1", "Kịch bản", "Giả định hiếm hoặc dư.", "Mô phỏng"), C("c2", "Ưu tiên có điểm", "So sánh dự án bằng tiêu chí.", "Bảng"), C("c3", "Nhu cầu mở rộng", "Tài nguyên tăng, mục tiêu mới.", "Game vs thư viện"), C("c4", "Ngân sách", "Kế hoạch dùng nguồn lực.", "Tết"), C("c5", "Cơ hội", "Việc làm khi có thêm lựa chọn.", "CLB mới")],
      [
        Q("q1", "Tài nguyên gấp đôi — tranh vì?", ["Không tranh", "Mục tiêu khác nhau", "Hết tài nguyên", "Thầy cấm"], 1, "Vẫn chọn.", "Dư không đồng nghĩa đủ mọi thứ.", "recognize"),
        Q("q2", "Mô phỏng lớp dạy?", ["In tiền", "Chọn trong giới hạn", "Không học", "Chỉ chia đều"], 1, "Kinh tế chọn lựa.", "Chia đều chỉ một cách.", "understand"),
        Q("q3", "Lương tăng vẫn ngân sách — vì?", ["Keo kiệt", "Mong muốn mở rộng", "Luật", "Không vui"], 1, "Mục tiêu mới.", "Vẫn cần quy tắc.", "apply"),
        Q("q4", "Nhóm bỏ bảng ưu tiên, cãi tay — hệ quả?", ["Nhanh", "Thiếu căn cứ, dễ bất công", "Điểm cao", "Thầy thích"], 1, "Quy trình giúp công bằng.", "Cảm tính thiên lệch.", "scenario"),
      ],
    ),
  }),
  ...moreUnits23,
  ...moreUnits48,
];

const pack = {
  id: "econ-basics",
  title: "Kinh tế quanh em",
  blurb:
    "Khám phá chọn lựa, tiền tiêu vặt, trao đổi và chia sẻ — qua chuyện chợ, nhà và lớp học, từng bước một.",
  goals: [
    "Thấy nguồn lực có hạn và luyện chọn có chủ đích.",
    "Hiểu giá–trao đổi–tiết kiệm bằng ví dụ đời thường.",
    "Chia sẻ và chi tiêu khôn hơn một chút mỗi tuần.",
  ],
  readingAge: "7–16",
  attribution: "Nội dung gốc Study Desk · local-only",
  units,
};

writePack(__dirname, "pack-econ-basics", pack, "pack-econ-basics-build.mjs");