/**
 * One-shot builder for Logic pilot (byLevel discovery content).
 * Run: node scripts/pack-logic-build.mjs
 * Then: node scripts/generate-skills-packs.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const C = (id, front, back, hint) => ({ id, front, back, hint });
const Q = (id, prompt, choices, answer, ok, bad, kind = "understand") => ({
  id,
  prompt,
  choices,
  answer,
  feedbackCorrect: ok,
  feedbackWrong: bad,
  kind,
});
const TF = (id, prompt, answer, ok, bad) => ({
  type: "truefalse",
  id,
  prompt,
  answer,
  feedbackCorrect: ok,
  feedbackWrong: bad,
});
const SC = (id, prompt, choices, answer, ok, bad) => ({
  type: "scenario",
  id,
  prompt,
  choices,
  answer,
  feedbackCorrect: ok,
  feedbackWrong: bad,
});
const OR = (id, prompt, items, correctOrder, ok, bad) => ({
  type: "ordering",
  id,
  prompt,
  items,
  correctOrder,
  feedbackCorrect: ok,
  feedbackWrong: bad,
});

function L(hook, storyLines, explain, examples, watchOut, practice, idea, tryToday, cards, checks) {
  return {
    hook,
    story: storyLines.join(" "),
    explain,
    examples,
    watchOut,
    practice,
    idea,
    tryToday,
    cards,
    checks,
  };
}

const units = [
  {
    id: "u1",
    title: "Quan sát và tìm điểm khác biệt",
    goal: "Nhìn có lộ trình để tìm điểm khác thật, không đoán bừa.",
    difficulty: 1,
    durationMin: 8,
    byLevel: {
      "1": L(
        "Hai tranh gần giống — ai nhìn chậm sẽ thấy chỗ khác trước.",
        [
          "Sáng chủ nhật, bé An và chị Mai ngồi bàn ăn chơi trò tìm khác.",
          "Chị đặt hai tờ giấy vẽ nhà, cây và mèo — gần như y hệt.",
          "An muốn chọn nhanh; chị bảo quét từ góc trái sang phải, từng vùng một.",
          "An đếm cửa sổ: bên trái có rèm, bên phải không có rèm.",
          "Chị khen vì An chỉ nói khi đã thấy rõ, không đoán.",
          "Mẹ mang bánh qua — An vẫn giữ mắt trên tranh thêm một vòng.",
          "An dán nhãn nhỏ lên chỗ khác để nhớ cách nhìn lần sau.",
        ],
        [
          "Quan sát là nhìn có chủ đích, không vội kết luận.",
          "So từng vùng: góc, giữa, cạnh — hai bên cân nhau.",
          "Chỉ đúng chỗ khác để người khác kiểm lại được.",
          "Một chi tiết nhỏ vẫn là khác biệt thật.",
        ],
        [
          "So hai bức ảnh lớp: ai đội mũ đỏ.",
          "Tìm chữ sai trong hai dòng gần giống.",
          "Đếm hình tròn trên hai trang sách tranh.",
        ],
        [
          "Hay nói “khác” vì nhìn lướt — phải chỉ được chỗ.",
          "Hay bỏ sót góc nhỏ vì chỉ nhìn giữa tranh.",
        ],
        [
          TF(
            "p1",
            "Hai tranh trông giống thì không cần quan sát kỹ.",
            false,
            "Ổn — trò này thường có ít nhất một chỗ khác.",
            "Vẫn cần quét từng vùng để chắc.",
          ),
        ],
        "Nhìn theo lộ trình giúp não không bỏ sót chi tiết.",
        "Chọn hai đồ trong nhà (giày hoặc cốc) và tìm ba điểm giống–khác.",
        [
          C("c1", "Quan sát", "Nhìn có chủ đích, chậm một chút.", "Không lướt"),
          C("c2", "Quét tranh", "Đi mắt từ góc này sang góc kia.", "Trái → phải"),
          C("c3", "Chi tiết", "Một điểm nhỏ vẫn tính.", "Rèm cửa"),
          C("c4", "Chỉ rõ", "Nói đúng vị trí khác.", "Không đoán"),
        ],
        [
          Q("q1", "An nên làm gì trước khi chọn?", ["Đoán nhanh", "Quét kỹ tranh", "Nhắm mắt", "Vẽ lại"], 1, "Quét giúp không sót.", "Đoán dễ sai.", "recognize"),
          Q("q2", "Khác biệt trong chuyện ở đâu?", ["Bầu trời", "Cửa sổ có/không rèm", "Màu bánh", "Giày chị"], 1, "An chỉ đúng rèm.", "Đó là điểm An tìm được.", "understand"),
          Q("q3", "So hai ảnh lớp nên bắt đầu thế nào?", ["Ảnh đẹp hơn", "Một góc rồi lần lượt", "Chỉ nhìn giữa", "Hỏi bạn đoán"], 1, "Lộ trình giảm sót.", "Giữa dễ bỏ góc.", "apply"),
          Q("q4", "Bạn nói hai tranh khác mà không chỉ chỗ — em làm gì?", ["Tin ngay", "Nhờ chỉ hoặc tự quét lại", "La to", "Bỏ chơi"], 1, "Cần chứng bằng mắt.", "Không vị trí thì chưa chắc.", "scenario"),
        ],
      ),
      "2": L(
        "Bài tìm khác trên bảng: hai dãy số lệch một ô — làm sao không đoán?",
        [
          "Lớp 5A làm bài tìm khác trên máy chiếu — hai bảng số gần giống.",
          "Cô dạy so theo cột dọc thay vì chỉ nhìn dòng đầu.",
          "Lan thấy cột thứ tư: trái là 8, phải là 6 — các hàng khác khớp.",
          "Đức đoán khác ở hàng cuối nhưng không chỉ ô — Lan mời cùng đếm lại.",
          "Hai bạn ghi tọa độ hàng 2, cột 4 — cô chấm đúng.",
          "Cô nói: sao chép sai một ô vẫn làm cả bài lệch.",
          "Lan áp dụng cho đồ thị: trục giống, một cột cao hơn.",
          "Chiều Lan so hai đoạn văn — một từ đổi nghĩa cả câu.",
          "Lan hiểu quan sát kỹ là nền cho mọi suy luận sau.",
        ],
        [
          "So theo cấu trúc: hàng–cột, trái–phải, trên–dưới.",
          "Ghi vị trí khác bằng từ rõ: hàng mấy, cột mấy.",
          "Một ô sai có thể đổi cả quy luật nhìn thấy.",
          "Đối chiếu phần tương ứng, không chỉ tổng thể.",
        ],
        [
          "Hai bảng giờ học — khác tiết Thể dục.",
          "Hai hình đối xứng — một góc xoay khác.",
          "Hai mã in — một nét đứt.",
        ],
        [
          "Hay kết luận khác vì nhìn viền ngoài, bỏ ô bên trong.",
          "Hay tranh miệng thay vì cùng đếm lại.",
        ],
        [
          SC(
            "p1",
            "Đức nói khác ở hàng cuối nhưng không chỉ ô. Lan nên?",
            ["Tin vì bạn giỏi", "Cùng đếm theo cột và ghi ô", "Chọn ngẫu nhiên", "Bỏ không làm"],
            1,
            "Kiểm chung giảm sai.",
            "Cần vị trí cụ thể.",
          ),
          TF("p2", "So theo cột giúp tìm một ô lệch.", true, "Đúng — Lan tìm bằng cột 4.", "Cột là khung so tốt."),
        ],
        "Khác một chi tiết có vị trí — ghi vị trí thì tranh luận được.",
        "So bài làm với đáp án: tìm dòng hoặc bước đầu tiên khác.",
        [
          C("c1", "So cột", "Đọc dọc từng cột số hoặc hình.", "Cột 4"),
          C("c2", "Tọa độ", "Hàng + cột mô tả chỗ khác.", "H2C4"),
          C("c3", "Đối chiếu", "Phần tương ứng phải khớp.", "Trái–phải"),
          C("c4", "Một ô lệch", "Cả dãy có thể sai quy luật.", "8 và 6"),
          C("c5", "Kiểm chung", "Hai người đếm giảm bỏ sót.", "Lan và Đức"),
        ],
        [
          Q("q1", "Lan tìm khác bằng cách nào?", ["Ngửi", "So cột dọc", "Đoán hàng cuối", "Vẽ màu"], 1, "Cột giúp thấy 8 và 6.", "Không phải đoán.", "recognize"),
          Q("q2", "Ghi tọa độ giúp gì?", ["Tăng điểm tự động", "Mô tả chỗ khác cho người khác", "Hết wifi", "Đổi đề"], 1, "Người khác kiểm lại được.", "Tranh miệng mơ hồ.", "understand"),
          Q("q3", "Hai đồ thị giống trục, một cột cao hơn — khác ở?", ["Trục hoành", "Một cột dữ liệu", "Giấy in", "Tên lớp"], 1, "So từng cột.", "Trục giống không đủ.", "apply"),
          Q("q4", "Sao chép sai một ô nghĩa là?", ["Không quan trọng", "Một chi tiết có thể làm cả bài lệch", "Chỉ trang trí", "Do mưa"], 1, "Chi tiết nhỏ, hậu quả lớn.", "Đừng xem nhẹ một ô.", "scenario"),
        ],
      ),
      "3": L(
        "Tranh luận nhóm: “trông khác” chưa đủ — cần đo được cái gì khác.",
        [
          "Nhóm Khoa học xã hội so hai biểu đồ nhiệt độ của hai thành phố.",
          "Minh nói A nóng hơn vì cột đỏ trông dài — chưa đọc trục.",
          "Hương mở bảng số: trục trái 0–40, trục phải 0–25 — hình lừa mắt.",
          "Nhóm quy ước: luôn đọc trục trước khi so độ cao cột.",
          "Tháng 7: A 32°C, B 28°C — khác có số, không chỉ màu.",
          "Minh nhận đã nhìn tổng thể, bỏ qua thang đo khác nhau.",
          "Thầy khen vì sửa bằng dữ kiện, không sửa bằng to tiếng.",
          "Tối Minh áp dụng tin mạng: hai ảnh crop — so khung hình đầy đủ.",
          "Minh viết quy tắc: khác biệt phải kèm đo gì, ở đâu, đơn vị gì.",
          "Nhóm nộp báo cáo có chú thích trục — rõ hơn bản nháp cảm tính.",
        ],
        [
          "Biểu đồ có thể lừa mắt nếu trục hoặc tỉ lệ khác nhau.",
          "Quan sát kỹ gồm đọc chú thích, đơn vị, phần ảnh bị cắt.",
          "Mô tả khác: biến + giá trị + vị trí.",
          "Cảm giác “trông hơn” không thay cho đo khi đã có số.",
        ],
        [
          "So hai screenshot app — khác phiên bản ở dòng phụ.",
          "Ảnh cắt mép làm đám đông trông đông hơn.",
          "Hai bảng giá — khác phí ẩn ở chữ nhỏ.",
        ],
        [
          "Hay tranh vì màu sắc trong khi bỏ qua trục số.",
          "Hay crop ảnh để chứng minh ý — người khác không thấy đủ khung.",
        ],
        [
          SC(
            "p1",
            "Minh nói A nóng hơn chỉ vì cột đỏ dài. Bước đúng tiếp?",
            ["Share ngay", "Đọc trục và số từng tháng", "Đổi màu slide", "Bỏ biểu đồ"],
            1,
            "Trục quyết định ý nghĩa hình.",
            "Dài trên giấy chưa chắc lớn hơn.",
          ),
          OR(
            "p2",
            "Xếp bước so hai biểu đồ an toàn:",
            ["So màu cột", "Đọc trục và đơn vị", "Lấy số từng điểm tương ứng", "Kết luận ngay"],
            [1, 2, 0, 3],
            "Trục trước, số sau, màu cuối.",
            "Kết luận sớm dễ lừa.",
          ),
        ],
        "Khác biệt thật phải nói được đo gì, ở đâu — không chỉ “trông vậy”.",
        "Một đồ thị hoặc ảnh tin: ghi trục/đơn vị hoặc phần bị cắt trước khi tin.",
        [
          C("c1", "Trục số", "Giới hạn dưới–trên quyết định hình.", "0–25 vs 0–40"),
          C("c2", "Crop ảnh", "Cắt khung làm khác quy mô.", "Đám đông"),
          C("c3", "Mô tả khác", "Biến + giá trị + vị trí.", "Tháng 7"),
          C("c4", "Cảm tính", "“Trông hơn” cần kiểm số.", "Cột dài"),
          C("c5", "Chú thích", "Ghi trục trong báo cáo.", "Điểm nhóm"),
        ],
        [
          Q("q1", "Hai cột trông khác có thể cùng tỉ lệ thật vì?", ["Mưa", "Trục khác nhau", "Pixel", "Tên thành phố"], 1, "Thang đo lệch làm lừa.", "Đọc trục trước.", "recognize"),
          Q("q2", "Quy tắc của Minh gồm?", ["Chỉ màu", "Đo gì, ở đâu, đơn vị", "Số like", "Font chữ"], 1, "Ba phần mô tả khác.", "Like không chứng minh.", "understand"),
          Q("q3", "Nhóm sửa sai bằng?", ["Hét to", "Mở bảng số tháng 7", "Đổi đề", "Xóa slide"], 1, "Dữ kiện thay cảm giác.", "Số 32 và 28 rõ.", "apply"),
          Q("q4", "Bạn share ảnh crop làm đông người — em hỏi?", ["Màu áo", "Ảnh gốc đủ khung không", "Tên máy", "Giờ ăn"], 1, "Crop đổi cảm nhận quy mô.", "Khung đầy đủ là quan sát.", "scenario"),
          Q("q5", "Chắc khác mà chưa có số — nên?", ["Chốt luôn", "Ghi “chưa đủ” và đo thêm", "Tắt máy", "Vote"], 1, "Thận trọng là logic.", "Vote không thay đo.", "understand"),
        ],
      ),
    },
  },
  {
    id: "u2",
    title: "Tìm quy luật trong số và hình",
    goal: "Nhận ra quy luật lặp lại và dự đoán bước tiếp theo có kiểm chứng.",
    difficulty: 1,
    durationMin: 9,
    byLevel: {
      "1": L(
        "Dãy kẹo: đỏ–xanh–đỏ–xanh… viên tiếp theo màu gì?",
        [
          "Bé Nam xếp kẹo theo hàng trên bàn học.",
          "Mẹ hỏi: đỏ, xanh, đỏ, xanh — viên thứ năm là gì?",
          "Nam nói đỏ vì “thích đỏ” — mẹ bảo hãy nhìn lại cặp.",
          "Nam đếm: 1 đỏ, 2 xanh, 3 đỏ, 4 xanh — cặp lặp lại.",
          "Nam đoán viên 5 đỏ và kiểm bằng cách xếp thử.",
          "Mẹ đổi dãy: tròn–vuông–tròn–vuông — Nam cũng tìm cặp.",
          "Nam hiểu quy luật là “cái gì lặp lại đúng cách”.",
          "Tối Nam dạy em gái chơi đoán hình tiếp theo.",
        ],
        [
          "Quy luật là cách lặp lại có thể kiểm lại.",
          "Tìm cặp hoặc nhóm nhỏ rồi thử bước tiếp.",
          "Đoán theo thích không phải quy luật.",
          "Kiểm bằng cách xếp thêm một phần tử.",
        ],
        [
          "Chuông cửa: ding–dong–ding–dong.",
          "Bước chân: trái–phải–trái–phải.",
          "Lịch tuần: T2…CN rồi lại T2.",
        ],
        [
          "Hay chọn vì thích màu, không vì quy luật.",
          "Hay bỏ đếm thứ tự trong dãy.",
        ],
        [
          TF("p1", "Thích màu đỏ nghĩa là viên tiếp theo chắc đỏ.", false, "Ổn — thích ≠ quy luật.", "Phải nhìn cặp lặp."),
          SC("p2", "Dãy: tròn–vuông–tròn–vuông. Tiếp theo?", ["Tam giác", "Tròn", "Ngôi sao", "Bỏ"], 1, "Cặp lặp: tròn rồi vuông.", "Nhóm 2 phần tử."),
        ],
        "Quy luật là mẫu lặp lại — kiểm bằng phần tử tiếp theo.",
        "Xếp 6 viên kẹo hoặc hình giấy theo một quy luật và nhờ người nhà đoán.",
        [
          C("c1", "Quy luật", "Cách lặp lại có thể kiểm.", "Đỏ–xanh"),
          C("c2", "Cặp lặp", "Hai phần tử rồi lại hai phần tử.", "1–2–1–2"),
          C("c3", "Dự đoán", "Nói phần tử tiếp theo.", "Viên 5"),
          C("c4", "Kiểm thử", "Xếp thêm để xem đúng không.", "Xếp thử"),
        ],
        [
          Q("q1", "Nam sai vì?", ["Nhìn chậm", "Đoán theo thích", "Hết kẹo", "Mẹ sai"], 1, "Thích ≠ quy luật.", "Cần nhìn cặp.", "recognize"),
          Q("q2", "Đỏ–xanh–đỏ–xanh → viên 5?", ["Xanh", "Đỏ", "Vàng", "Không biết"], 1, "Cặp bắt đầu bằng đỏ.", "Vị trí lẻ là đỏ.", "understand"),
          Q("q3", "Làm sao biết đoán đúng?", ["Hét to", "Xếp thử phần tử tiếp", "Đóng mắt", "Bỏ cuộc"], 1, "Kiểm thử.", "Thử là kiểm chứng.", "apply"),
          Q("q4", "Bạn nói quy luật là “màu đẹp” — em?", ["Đồng ý", "Nhờ chỉ mẫu lặp cụ thể", "Cười", "Đổi trò"], 1, "Cần mô tả mẫu.", "Đẹp không phải quy luật.", "scenario"),
        ],
      ),
      "2": L(
        "Dãy số tăng đều và dãy hình xoay — tìm quy tắc rồi kiểm.",
        [
          "Trong giờ Toán, cô đưa dãy 2, 5, 8, 11, ?",
          "Hùng cộng thêm 3 mỗi bước: 11+3=14 — kiểm ngược 14−3=11.",
          "Bạn Mai đoán nhân đôi nhưng 5×2≠8 — quy luật sai.",
          "Cô chuyển sang hình: mũi tên lên, phải, xuống, trái, ?",
          "Nhóm nhận ra xoay theo chiều kim đồng hồ 90 độ — tiếp là lên.",
          "Hùng ghi: nói quy tắc bằng câu, rồi thử một bước.",
          "Bài tập về nhà: 1, 2, 4, 8 — Hùng nhận nhân 2, không cộng cố định.",
          "Hùng phân biệt quy luật cộng đều và nhân đều.",
          "Cuối giờ Hùng giúp Mai kiểm bằng chạy ngược một bước.",
        ],
        [
          "Thử một quy tắc rồi kiểm với mọi bước đã cho.",
          "Nếu một bước không khớp — bỏ quy tắc đó.",
          "Hình cũng có quy luật: xoay, lật, đổi màu theo chu kỳ.",
          "Kiểm ngược giúp phát hiện lỗi.",
        ],
        [
          "Giờ học: mỗi tiết 45 phút — cộng đều thời gian.",
          "Gấp giấy: mỗi lần gấp đôi số lớp.",
          "Đèn giao thông theo chu kỳ màu.",
        ],
        [
          "Hay chọn quy tắc từ hai số đầu rồi bỏ kiểm số sau.",
          "Hay nhầm cộng đều với nhân đều.",
        ],
        [
          SC(
            "p1",
            "Dãy 2,5,8,11,? Mai nói ×2. Em phản hồi?",
            ["Đúng", "Sai vì 5×2≠8; thử +3", "Bỏ", "Nhân 3"],
            1,
            "Phải khớp mọi bước.",
            "Một bước sai là đủ loại.",
          ),
          TF("p2", "Kiểm ngược một bước giúp bắt lỗi quy luật.", true, "Đúng — Hùng làm vậy.", "Ngược là kiểm tốt."),
        ],
        "Quy luật đúng phải khớp mọi phần tử đã cho, không chỉ hai số đầu.",
        "Tự tạo một dãy 5 số; nhờ bạn đoán quy tắc rồi kiểm.",
        [
          C("c1", "Cộng đều", "Mỗi bước cộng cùng một số.", "+3"),
          C("c2", "Nhân đều", "Mỗi bước nhân cùng một số.", "×2"),
          C("c3", "Kiểm ngược", "Lùi một bước xem khớp.", "14−3"),
          C("c4", "Xoay hình", "Đổi hướng theo góc cố định.", "90°"),
          C("c5", "Loại quy tắc", "Một bước lệch → bỏ.", "5×2≠8"),
        ],
        [
          Q("q1", "2,5,8,11 tiếp theo?", ["12", "14", "16", "22"], 1, "+3 mỗi bước.", "11+3=14.", "recognize"),
          Q("q2", "Vì sao ×2 sai?", ["Khó tính", "Không khớp bước 5→8", "Cô cấm", "Số chẵn"], 1, "Mọi bước phải khớp.", "Kiểm cả dãy.", "understand"),
          Q("q3", "Mũi tên lên→phải→xuống→trái → tiếp?", ["Phải", "Lên", "Chéo", "Xóa"], 1, "Chu kỳ xoay 90°.", "Sau trái là lên.", "apply"),
          Q("q4", "Bạn chỉ dùng 2 số đầu để chốt quy tắc — rủi ro?", ["Không có", "Số sau có thể phá quy tắc", "Luôn đúng", "Mất điểm tự động"], 1, "Phải khớp cả dãy.", "Hai số chưa đủ.", "scenario"),
        ],
      ),
      "3": L(
        "Quy luật giả và ngoại lệ: khi nào dừng tin một mẫu?",
        [
          "Câu lạc bộ lập trình nhận dãy log lỗi: 3,6,12,24 — tưởng ×2.",
          "Bước sau hiện 50 — không khớp ×2; nhóm dừng và tìm nguyên nhân.",
          "Hà nhận ra có hai quy trình xen kẽ, không một công thức duy nhất.",
          "Thầy nhắc: mẫu đẹp trên vài điểm chưa phải định luật.",
          "Nhóm vẽ biểu đồ và đánh dấu điểm lệch thay vì ép công thức.",
          "Tranh luận: giữ mô hình đơn giản hay tách thành hai đoạn.",
          "Họ chọn mô tả: “×2 đến bước 4, sau đó quy tắc khác”.",
          "Áp dụng tin khoa học phổ thông: đồ thị mượt có thể ẩn ngoại lệ.",
          "Hà viết checklist: khớp bao nhiêu điểm? có ngoại lệ? có giải thích khác?",
          "Báo cáo cuối ghi giới hạn của quy luật thay vì khẳng định tuyệt đối.",
        ],
        [
          "Quy luật tạm thời cần kiểm với điểm mới.",
          "Ngoại lệ là tín hiệu xem lại mô hình, không chỉ “nhiễu”.",
          "Đôi khi có nhiều quy tắc nối tiếp.",
          "Nói rõ giới hạn giúp tránh kết luận quá đà.",
        ],
        [
          "Giá app “tăng đều” rồi nhảy vì khuyến mãi.",
          "Chuỗi ngày mưa rồi đứt vì đổi mùa.",
          "Pattern code pass test nhỏ nhưng fail dữ liệu lớn.",
        ],
        [
          "Hay bảo vệ công thức đẹp dù một điểm phá.",
          "Hay gọi mọi lệch là lỗi đo thay vì xét mô hình.",
        ],
        [
          OR(
            "p1",
            "Xếp bước khi điểm mới phá quy luật:",
            ["Khẳng định vẫn ×2", "Đánh dấu điểm lệch", "Thử mô hình khác/tách đoạn", "Giấu số liệu"],
            [1, 2, 0, 3],
            "Đánh dấu → thử lại → không giấu.",
            "Che số liệu phá logic.",
          ),
          SC(
            "p2",
            "Dãy khớp ×2 bốn bước rồi ra 50. Việc đúng?",
            ["Bỏ qua 50", "Dừng tin ×2 tuyệt đối và tìm giải thích", "Sửa 50 thành 48", "Xóa dãy"],
            1,
            "Ngoại lệ bắt xem lại.",
            "Đừng sửa số cho đẹp.",
          ),
        ],
        "Mẫu đẹp chưa đủ — điểm mới và ngoại lệ quyết định có giữ quy luật không.",
        "Tìm một biểu đồ trên bài báo: ghi quy luật bạn thấy và một điểm có thể phá nó.",
        [
          C("c1", "Ngoại lệ", "Điểm không khớp mẫu đang dùng.", "50"),
          C("c2", "Mô hình tạm", "Quy tắc chờ kiểm thêm.", "×2 đến bước 4"),
          C("c3", "Tách đoạn", "Hai quy tắc nối tiếp.", "Hai quy trình"),
          C("c4", "Giới hạn", "Nói rõ mẫu đúng tới đâu.", "Checklist"),
          C("c5", "Ép công thức", "Giữ mẫu đẹp dù lệch — rủi ro.", "Che số"),
        ],
        [
          Q("q1", "Điểm 50 phá gì?", ["Màu biểu đồ", "Giả thuyết ×2 tuyệt đối", "Tên file", "Font"], 1, "Không còn khớp ×2.", "Ngoại lệ quan trọng.", "recognize"),
          Q("q2", "Checklist của Hà nhấn mạnh?", ["Like", "Khớp bao nhiêu điểm và ngoại lệ", "Tốc độ gõ", "Màu slide"], 1, "Kiểm phạm vi mẫu.", "Like không liên quan.", "understand"),
          Q("q3", "Khi nào nên tách đoạn quy luật?", ["Luôn", "Khi một công thức không khớp cả chuỗi", "Không bao giờ", "Khi hết giấy"], 1, "Hai quy trình xen kẽ.", "Một công thức không đủ.", "apply"),
          Q("q4", "Bạn sửa số lệch cho khớp công thức — sai vì?", ["Tốn thời gian", "Làm mất bằng chứng thật", "Mất wifi", "Cô thích"], 1, "Che dữ liệu phá trung thực.", "Logic cần số thật.", "scenario"),
          Q("q5", "“Mẫu đẹp trên 4 điểm” đủ thành định luật?", ["Đủ", "Chưa — cần kiểm điểm mới", "Chỉ cần đẹp", "Vote lớp"], 1, "Cần kiểm thêm.", "Đẹp ≠ đúng.", "understand"),
        ],
      ),
    },
  },
];

// Continue units 3-8 in same file via append below
const more = [
  {
    id: "u3",
    title: "Nguyên nhân và kết quả",
    goal: "Phân biệt chuyện xảy ra trước–sau với nguyên nhân thật sự.",
    difficulty: 2,
    durationMin: 10,
    byLevel: {
      "1": L(
        "Cây đổ — có phải vì em đứng gần?",
        [
          "Sau cơn gió lớn, cây trước sân trường nghiêng.",
          "Bé Bi đứng gần gốc và sợ bị trách.",
          "Cô bảo: gió mạnh làm nhiều cây nghiêng, không phải vì Bi đứng.",
          "Bi học: việc xảy ra sau không luôn do việc trước.",
          "Lớp xem ảnh: mưa → đường ướt là chuỗi dễ hiểu.",
          "Bạn bảo Bi làm cây đổ vì Bi đến trước — cô giải thích thiếu bằng chứng.",
          "Bi vẽ mũi tên: gió → cây nghiêng.",
          "Bi nhẹ nhõm và giúp nhặt lá thay vì tự trách.",
        ],
        [
          "Nguyên nhân là thứ làm ra kết quả.",
          "Hai việc kế tiếp nhau chưa chắc liên quan nhân–quả.",
          "Cần lý do nối được: vì sao A làm ra B.",
          "Hỏi: còn cách giải thích khác không?",
        ],
        [
          "Mưa → đường ướt.",
          "Bật đèn → sáng phòng.",
          "Đứng gần cây đổ ≠ làm cây đổ.",
        ],
        [
          "Hay tự nhận lỗi vì “đúng lúc đó đang ở đó”.",
          "Hay đổ lỗi người đến trước mà không có lý do.",
        ],
        [
          TF("p1", "Việc xảy ra trước luôn là nguyên nhân.", false, "Ổn — trước–sau ≠ nhân–quả.", "Cần lý do nối."),
          SC("p2", "Bi đứng gần khi cây nghiêng. Kết luận đúng?", ["Bi gây ra", "Cần xem gió và bằng chứng khác", "Cây tự thích", "Do bạn"], 1, "Thiếu bằng chứng buộc tội.", "Gió là ứng viên tốt hơn."),
        ],
        "Trước–sau chưa đủ; cần lý do nối việc này với việc kia.",
        "Kể một việc hôm nay và hỏi: nguyên nhân là gì, còn giải thích khác không?",
        [
          C("c1", "Nguyên nhân", "Thứ làm ra kết quả.", "Gió"),
          C("c2", "Kết quả", "Điều xảy ra vì nguyên nhân.", "Cây nghiêng"),
          C("c3", "Trước–sau", "Thứ tự thời gian, chưa chắc nhân–quả.", "Bi đứng gần"),
          C("c4", "Giải thích khác", "Còn cách hiểu khác không?", "Gió mạnh"),
        ],
        [
          Q("q1", "Ai/điều làm cây nghiêng trong chuyện?", ["Bi", "Gió lớn", "Bánh mì", "Bảng lớp"], 1, "Cô chỉ gió.", "Không phải Bi.", "recognize"),
          Q("q2", "Trước–sau khác nhân–quả vì?", ["Giống nhau", "Có thể chỉ trùng thời điểm", "Luôn sai", "Do màu"], 1, "Trùng lúc ≠ gây ra.", "Cần nối lý do.", "understand"),
          Q("q3", "Mưa rồi đường ướt — mũi tên đúng?", ["Đường ướt → mưa", "Mưa → đường ướt", "Không liên quan", "Do xe"], 1, "Mưa làm ướt.", "Thứ tự nhân quả.", "apply"),
          Q("q4", "Bạn đổ lỗi người đứng gần sự cố — em hỏi?", ["Ai xấu hơn", "Có bằng chứng nối không", "Ai đến trước", "Ai khóc"], 1, "Cần nối nhân quả.", "Đến trước chưa đủ.", "scenario"),
        ],
      ),
      "2": L(
        "Điểm thấp vì “không may” hay vì thiếu ngủ và ôn lệch?",
        [
          "Tuấn thi Toán thấp và bảo do ghế ngồi xấu.",
          "Chị xem sổ: tối trước chơi game tới khuya, sáng ngủ gật.",
          "Tuấn cũng ôn lệch chương — nhiều câu đúng phần đã học.",
          "Chị giúp tách: nguyên nhân chính (ngủ + ôn) và yếu tố phụ (ồn).",
          "Tuấn thử tuần sau: ngủ sớm hơn, ôn đúng mục — điểm khá hơn.",
          "Lớp học về “nhiều nguyên nhân”: một kết quả có thể có vài nguyên nhân.",
          "Tuấn không phủ nhận ghế ồn, nhưng không lấy đó làm lý do duy nhất.",
          "Thầy khen vì Tuấn kiểm bằng thay đổi hành vi rồi xem kết quả.",
          "Tuấn viết nhật ký nhân–quả cho việc nhà: quên hộp bút → thiếu đồ kiểm tra.",
        ],
        [
          "Một kết quả có thể có nhiều nguyên nhân.",
          "Tách nguyên nhân chính và yếu tố phụ.",
          "Kiểm bằng cách thay đổi một yếu tố rồi quan sát.",
          "Đổ lỗi một thứ tiện lợi thường bỏ sót nguyên nhân thật.",
        ],
        [
          "Ngủ muộn → mệt → dễ sai bài.",
          "Ôn lệch → đúng phần đã học, sai phần bỏ.",
          "Ồn phòng thi có thể ảnh hưởng nhẹ, hiếm khi là tất cả.",
        ],
        [
          "Hay chọn một lý do “đỡ xấu hổ” thay vì lý do chính.",
          "Hay nghĩ chỉ có một nguyên nhân duy nhất.",
        ],
        [
          SC(
            "p1",
            "Tuấn đổ lỗi ghế. Dữ kiện sổ tay cho thấy?",
            ["Ghế chắc chắn", "Ngủ muộn và ôn lệch quan trọng hơn", "Không liên quan", "Do chị"],
            1,
            "Nhìn nhiều nguyên nhân.",
            "Ghế là phụ.",
          ),
          TF("p2", "Thay đổi ngủ/ôn rồi điểm khá hơn giúp kiểm nhân quả.", true, "Đúng — kiểm bằng hành động.", "Đó là thử nghiệm nhỏ."),
        ],
        "Tìm vài nguyên nhân, xếp mức ảnh hưởng, rồi kiểm bằng thay đổi nhỏ.",
        "Chọn một kết quả tuần này; liệt kê 3 nguyên nhân có thể và cách kiểm một cái.",
        [
          C("c1", "Nhiều nguyên nhân", "Một kết quả ← vài yếu tố.", "Ngủ + ôn"),
          C("c2", "Chính / phụ", "Mức ảnh hưởng khác nhau.", "Ồn nhẹ"),
          C("c3", "Kiểm bằng đổi", "Đổi một yếu tố, xem kết quả.", "Ngủ sớm"),
          C("c4", "Lý do tiện", "Đổ lỗi dễ nói, có thể lệch.", "Ghế xấu"),
          C("c5", "Nhật ký", "Ghi chuỗi việc → hậu quả.", "Hộp bút"),
        ],
        [
          Q("q1", "Nguyên nhân chính Tuấn tìm ra?", ["Màu ghế", "Ngủ muộn và ôn lệch", "Bạn cùng bàn", "Bút hết mực"], 1, "Sổ tay chỉ ra.", "Ghế là phụ.", "recognize"),
          Q("q2", "Vì sao “nhiều nguyên nhân” hữu ích?", ["Cho phức tạp", "Tránh bỏ sót yếu tố thật", "Để đổ lỗi nhiều người", "Cho dài bài"], 1, "Thấy đủ yếu tố.", "Không phải để đổ lỗi.", "understand"),
          Q("q3", "Cách Tuấn kiểm giả thuyết?", ["Đổ lỗi thêm", "Đổi ngủ/ôn rồi xem điểm", "Nghỉ học", "Xóa sổ"], 1, "Thử nghiệm nhỏ.", "Đổi hành vi.", "apply"),
          Q("q4", "Bạn chỉ đổ lỗi wifi khi bài chậm — em đề nghị?", ["Đồng ý hết", "Liệt kê thêm nguyên nhân và kiểm từng cái", "Tắt máy", "Đổi môn"], 1, "Wifi có thể chỉ một phần.", "Kiểm từng yếu tố.", "scenario"),
        ],
      ),
      "3": L(
        "Tương quan không phải nhân quả — và bẫy “vì sau đó nên do đó”.",
        [
          "Nhóm tranh biện đọc bài: “Ăn kem tăng thì đuối nước tăng”.",
          "An chỉ ra cả hai tăng vào mùa hè — nắng nóng là yếu tố chung.",
          "Thầy giới thiệu: hai việc cùng tăng chưa chứng minh cái này gây cái kia.",
          "Nhóm tìm ví dụ: điểm cao và giày mới cùng lúc — không chứng minh giày gây điểm.",
          "Họ học lỗi “sau đó nên do đó”: việc B sau A không đủ kết luận A gây B.",
          "An đề xuất kiểm: tìm trường hợp kem tăng mà đuối nước không, hoặc ngược.",
          "Bài tập: phân tích tin “game gây điểm kém” — cần tách thời gian học, ngủ, chọn lọc.",
          "Nhóm viết tiêu chí: có cơ chế? có yếu tố thứ ba? có thử đối chứng không?",
          "An nhận ra ngôn ngữ tuyệt đối (“luôn”, “chắc chắn gây”) thường quá mạnh.",
          "Báo cáo nhóm kết luận thận trọng: cần thêm bằng chứng cơ chế, không chỉ biểu đồ.",
        ],
        [
          "Tương quan: hai việc cùng biến đổi.",
          "Nhân quả cần cơ chế hoặc bằng chứng mạnh hơn tương quan.",
          "Yếu tố thứ ba có thể gây cả hai.",
          "“Sau đó nên do đó” là lỗi logic phổ biến.",
        ],
        [
          "Kem và đuối nước cùng tăng mùa hè.",
          "Giày mới và điểm cao trùng thời điểm.",
          "Tin “game → điểm kém” cần tách biến khác.",
        ],
        [
          "Hay kết luận nhân quả chỉ vì biểu đồ cùng hướng.",
          "Hay dùng chữ “gây ra” khi mới thấy cùng lúc.",
        ],
        [
          SC(
            "p1",
            "Kem ↑ và đuối nước ↑. Kết luận đúng nhất?",
            ["Kem gây đuối nước", "Có thể có yếu tố chung (mùa hè)", "Đuối nước gây kem", "Cấm kem"],
            1,
            "Yếu tố thứ ba plausible.",
            "Tương quan ≠ nhân quả.",
          ),
          TF("p2", "Việc B xảy ra sau A đủ chứng minh A gây B.", false, "Ổn — đó là lỗi sau đó→do đó.", "Cần cơ chế/bằng chứng thêm."),
        ],
        "Thấy cùng tăng/cùng lúc mới là manh mối — chưa đủ kết luận “gây ra”.",
        "Đọc một headline có chữ “gây”; hỏi cơ chế và yếu tố thứ ba có thể là gì.",
        [
          C("c1", "Tương quan", "Cùng biến đổi, chưa chắc nhân quả.", "Kem & đuối nước"),
          C("c2", "Yếu tố thứ ba", "Gây cả hai phía.", "Mùa hè"),
          C("c3", "Sau đó→do đó", "Lỗi lấy thứ tự làm nhân quả.", "Post hoc"),
          C("c4", "Cơ chế", "Lời giải thích cách A làm ra B.", "Tiêu chí nhóm"),
          C("c5", "Ngôn ngữ mạnh", "“Luôn gây” cần bằng chứng mạnh.", "Headline"),
        ],
        [
          Q("q1", "Tương quan nghĩa là?", ["Chắc chắn gây ra", "Cùng biến đổi", "Luôn sai", "Chỉ mùa đông"], 1, "Cùng đổi ≠ gây.", "Định nghĩa cơ bản.", "recognize"),
          Q("q2", "Ví dụ yếu tố thứ ba trong chuyện kem?", ["Muỗng", "Mùa hè/nắng nóng", "Biển mặn", "Quảng cáo"], 1, "Nắng làm cả hai tăng.", "Yếu tố chung.", "understand"),
          Q("q3", "Cách An đề xuất kiểm?", ["Cấm mọi biểu đồ", "Tìm trường hợp tách hai biến", "Xóa số liệu", "Vote"], 1, "Tách biến để thử.", "Đối chứng tư duy.", "apply"),
          Q("q4", "Headline “game gây điểm kém” — câu hỏi tốt?", ["Game nào đẹp", "Còn ngủ/học/chọn mẫu không", "Giá máy", "Màu áo"], 1, "Tách biến nhiễu.", "Cần cơ chế và đối chứng.", "scenario"),
          Q("q5", "Lỗi “sau đó nên do đó” là?", ["Toán sai", "Lấy thứ tự thời gian làm nhân quả", "Vẽ xấu", "Ngữ pháp"], 1, "Thứ tự ≠ gây ra.", "Tên lỗi phổ biến.", "understand"),
        ],
      ),
    },
  },
  {
    id: "u4",
    title: "Sắp xếp sự việc theo trình tự",
    goal: "Xếp các bước đúng thứ tự để câu chuyện và kế hoạch có nghĩa.",
    difficulty: 2,
    durationMin: 10,
    byLevel: {
      "1": L(
        "Làm bánh: đổ bột trước hay bật lò trước?",
        [
          "Bé My giúp mẹ làm bánh quy.",
          "My muốn cho vào lò ngay khi chưa trộn bột.",
          "Mẹ cười: cần thứ tự — chuẩn bị, trộn, tạo hình, rồi mới nướng.",
          "My xếp thẻ việc theo hàng: rửa tay → lấy bột → trộn → nặn → nướng.",
          "Một lần My quên rửa tay — mẹ dừng và xếp lại thẻ.",
          "My thấy nếu đảo bước, bánh có thể sống hoặc cháy.",
          "Tối My kể lại các bước cho bố nghe đúng thứ tự.",
          "My hiểu trình tự giúp việc hoàn thành và an toàn hơn.",
        ],
        [
          "Trình tự là thứ tự các bước phải xảy ra.",
          "Một số bước phụ thuộc bước trước.",
          "Xếp thẻ hoặc đánh số giúp khỏi quên.",
          "Đảo bước có thể làm hỏng kết quả.",
        ],
        [
          "Rửa tay trước khi nặn bột.",
          "Mang giày rồi mới ra sân.",
          "Đọc đề trước khi làm bài.",
        ],
        [
          "Hay làm bước “vui” trước dù chưa sẵn sàng.",
          "Hay bỏ bước chuẩn bị vì muốn nhanh.",
        ],
        [
          OR(
            "p1",
            "Xếp đúng làm bánh quy:",
            ["Nướng", "Trộn bột", "Rửa tay", "Nặn hình"],
            [2, 1, 3, 0],
            "Rửa → trộn → nặn → nướng.",
            "Nướng cuối cùng.",
          ),
        ],
        "Việc có bước phụ thuộc nhau — xếp đúng thứ tự trước khi làm.",
        "Chọn một việc nhỏ (pha sữa, xếp cặp) và viết 4 bước có số.",
        [
          C("c1", "Trình tự", "Thứ tự các bước.", "1-2-3"),
          C("c2", "Phụ thuộc", "Bước sau cần bước trước.", "Trộn trước nướng"),
          C("c3", "Thẻ bước", "Công cụ xếp thứ tự.", "My xếp thẻ"),
          C("c4", "Đảo bước", "Có thể làm hỏng kết quả.", "Bột sống"),
        ],
        [
          Q("q1", "Bước nào trước khi nướng?", ["Ăn bánh", "Trộn và nặn", "Tắt đèn", "Ngủ"], 1, "Chuẩn bị bột trước.", "Nướng cuối.", "recognize"),
          Q("q2", "Vì sao rửa tay đứng đầu?", ["Cho vui", "An toàn/sạch trước khi đụng bột", "Mẹ thích", "Cho dài"], 1, "Chuẩn bị vệ sinh.", "Phụ thuộc trước.", "understand"),
          Q("q3", "Đọc đề trước khi làm bài giống?", ["Nướng trước trộn", "Chuẩn bị trước hành động chính", "Bỏ đề", "Đoán"], 1, "Thứ tự hợp lý.", "Hiểu trước khi làm.", "apply"),
          Q("q4", "Bạn muốn nướng ngay — em nói?", ["OK", "Còn thiếu bước trộn/nặn", "Tắt lò", "Giấu bột"], 1, "Nhắc phụ thuộc.", "Chưa sẵn sàng.", "scenario"),
        ],
      ),
      "2": L(
        "Kế hoạch thuyết trình: nghiên cứu → dàn ý → slide → luyện — không ngược.",
        [
          "Nhóm Địa lý phải thuyết trình tuần sau.",
          "Kiên mở PowerPoint trống và trang trí màu trước khi có nội dung.",
          "Trang nhắc: cần câu hỏi nghiên cứu và dàn ý trước khi thiết kế.",
          "Họ xếp lại: chọn chủ đề → tìm nguồn → dàn ý → slide → luyện nói.",
          "Khi đảo, nhóm mất giờ chỉnh màu rồi phải xóa vì dàn ý đổi.",
          "Đồng hồ đếm ngược buộc họ giữ trình tự chặt.",
          "Buổi diễn tập lộ chỗ thiếu dẫn chứng — họ chèn lại đúng bước nguồn.",
          "Thầy nhận xét trình tự rõ làm bài ổn định hơn lần trước.",
          "Kiên ghi checklist có số thứ tự dán trong sổ nhóm.",
        ],
        [
          "Kế hoạch học cũng có phụ thuộc bước.",
          "Làm bước bề mặt sớm dễ phải làm lại.",
          "Checklist có số giúp nhóm đồng bộ.",
          "Chèn kiểm tra giữa chừng (diễn tập) để bắt lỗi trình tự.",
        ],
        [
          "Đọc nguồn trước khi viết kết luận.",
          "Luyện nói sau khi có dàn ý ổn.",
          "Đặt lịch phòng sau khi biết ngày nộp.",
        ],
        [
          "Hay trang trí trước vì “thấy tiến độ”.",
          "Hay bỏ bước nguồn vì tưởng đã biết.",
        ],
        [
          OR(
            "p1",
            "Xếp quy trình thuyết trình nhóm:",
            ["Luyện nói", "Trang trí slide", "Dàn ý", "Tìm nguồn"],
            [3, 2, 1, 0],
            "Nguồn → dàn ý → slide → luyện.",
            "Trang trí không đứng đầu.",
          ),
          TF("p2", "Trang trí slide trước dàn ý thường gây làm lại.", true, "Đúng — nhóm Kiên trải qua.", "Nội dung quyết định hình thức."),
        ],
        "Trong làm việc nhóm, trình tự đúng tiết kiệm thời gian hơn làm “thấy có việc”.",
        "Viết checklist 5 bước cho một bài tập tuần này và đánh số phụ thuộc.",
        [
          C("c1", "Checklist", "Danh sách bước có thứ tự.", "Sổ nhóm"),
          C("c2", "Bề mặt sớm", "Làm hình thức trước nội dung — rủi ro.", "Màu slide"),
          C("c3", "Diễn tập", "Kiểm giữa chừng.", "Lộ thiếu chứng"),
          C("c4", "Phụ thuộc", "Dàn ý sau nguồn.", "Nguồn→ý"),
          C("c5", "Làm lại", "Hậu quả của đảo bước.", "Xóa slide"),
        ],
        [
          Q("q1", "Bước nào nên trước slide?", ["Luyện mic", "Dàn ý/nguồn", "In poster", "Chọn font"], 1, "Nội dung trước hình.", "Kiên học được.", "recognize"),
          Q("q2", "Vì sao trang trí sớm gây mất giờ?", ["Màu xấu", "Dàn ý đổi khiến phải sửa hình", "Máy chậm", "Hết mực"], 1, "Phụ thuộc nội dung.", "Làm lại.", "understand"),
          Q("q3", "Chèn diễn tập giúp gì?", ["Kéo dài", "Bắt chỗ thiếu trước ngày thật", "Đẹp hơn", "Bỏ nguồn"], 1, "Kiểm giữa.", "Sửa kịp.", "apply"),
          Q("q4", "Nhóm muốn “làm gì cũng được miễn bận” — em đề xuất?", ["OK", "Bám checklist có số", "Xóa việc", "Chỉ trang trí"], 1, "Trình tự rõ.", "Không phải bận suông.", "scenario"),
        ],
      ),
      "3": L(
        "Timeline sự kiện và lập luận: thứ tự sai làm méo nguyên nhân.",
        [
          "Trong môn Lịch sử, nhóm dựng timeline biểu tình và thay đổi luật.",
          "Một thành viên đặt “luật đổi” trước “biểu tình” vì nhớ nhầm năm.",
          "Khi sửa năm, mũi tên nhân quả phải đảo — bài luận đổi kết luận.",
          "Giáo viên nhấn: trình tự thời gian là xương sống của giải thích nhân quả lịch sử.",
          "Nhóm học cách đánh dấu nguồn cho mỗi mốc (sách nào, trang nào).",
          "Họ phát hiện tin mạng đảo thứ tự để buộc tội một phía.",
          "Tiêu chí mới: trước khi kết luận “A gây B”, xác minh A đứng trước B.",
          "Nếu đồng thời, nói “cùng giai đoạn”, không ép nhân quả.",
          "Bài nộp cuối có timeline có chú thích nguồn — được khen minh bạch.",
          "Nhóm áp dụng sang tranh luận đời thường: ai nhắn trước, ai phản hồi.",
        ],
        [
          "Thứ tự thời gian ràng buộc giả thuyết nhân quả.",
          "Nhầm mốc làm đảo lập luận.",
          "Nguồn cho từng mốc giúp kiểm lại.",
          "Đồng thời ≠ cái này gây cái kia.",
        ],
        [
          "Tin đảo thứ tự để đổ lỗi.",
          "Chat: ai gửi tin trước khi cãi.",
          "Thí nghiệm: thao tác trước đo kết quả.",
        ],
        [
          "Hay nhớ mốc theo cảm xúc thay vì nguồn.",
          "Hay kết luận nhân quả khi hai việc cùng lúc.",
        ],
        [
          SC(
            "p1",
            "Timeline đặt luật trước biểu tình (sai năm). Hệ quả?",
            ["Không sao", "Lập luận nhân quả có thể đảo sai", "Đẹp hơn", "Thêm màu"],
            1,
            "Thứ tự sai → kết luận méo.",
            "Năm quyết định mũi tên.",
          ),
          OR(
            "p2",
            "Xếp bước kiểm một claim nhân quả lịch sử:",
            ["Kết luận A gây B", "Xác minh A trước B", "Gắn nguồn từng mốc", "Share ngay"],
            [2, 1, 0, 3],
            "Nguồn → thứ tự → mới kết luận.",
            "Share sớm nguy hiểm.",
          ),
        ],
        "Trước khi nói A gây B, hãy chắc A đứng trước B — và có nguồn cho mốc.",
        "Chọn một tranh cãi nhỏ; dựng timeline 4 mốc và ghi nguồn từng mốc.",
        [
          C("c1", "Timeline", "Trục thời gian các mốc.", "Năm sự kiện"),
          C("c2", "Mốc có nguồn", "Mỗi điểm gắn tài liệu.", "Sách/trang"),
          C("c3", "Đảo thứ tự", "Làm méo nhân quả.", "Luật/biểu tình"),
          C("c4", "Đồng thời", "Cùng giai đoạn, chưa chắc gây.", "Cùng lúc"),
          C("c5", "Claim", "Khẳng định cần kiểm thứ tự.", "A gây B"),
        ],
        [
          Q("q1", "Vì sao năm sai nguy hiểm?", ["Xấu số", "Đảo mũi tên nhân quả", "Khó nhớ", "Mất điểm trang trí"], 1, "Thứ tự quyết định lập luận.", "Timeline là xương sống.", "recognize"),
          Q("q2", "Trước khi kết luận A gây B cần?", ["Màu timeline", "A đứng trước B (có kiểm)", "Nhiều like", "Font to"], 1, "Thứ tự tối thiểu.", "Điều kiện cần.", "understand"),
          Q("q3", "Phát hiện tin đảo thứ tự — việc nên làm?", ["Share tiếp", "Đối chiếu nguồn/mốc", "Cãi theo cảm xúc", "Xóa lịch sử"], 1, "Kiểm mốc.", "Minh bạch.", "apply"),
          Q("q4", "Hai việc cùng giai đoạn — nói sao cho thận trọng?", ["Chắc A gây B", "Cùng giai đoạn, cần thêm bằng chứng", "B gây A chắc", "Bỏ qua"], 1, "Không ép nhân quả.", "Ngôn ngữ vừa phải.", "scenario"),
          Q("q5", "Gắn nguồn từng mốc giúp?", ["Đẹp slide", "Người khác kiểm lại được", "Tăng volume", "Ẩn sai"], 1, "Minh bạch.", "Kiểm chứng.", "understand"),
        ],
      ),
    },
  },
];

units.push(...more);

const more2 = [
  {
    id: "u5",
    title: "Phân biệt sự thật và suy đoán",
    goal: "Tách điều quan sát được khỏi điều mình đoán thêm.",
    difficulty: 2,
    durationMin: 11,
    byLevel: {
      "1": L(
        "Bạn ngồi im — có phải đang giận mình?",
        [
          "Bé Hoa thấy bạn Linh ngồi im ở góc sân.",
          "Hoa đoán Linh giận vì sáng Hoa không chia kẹo.",
          "Cô hỏi Hoa: em thấy gì, và em đoán gì — tách hai cột.",
          "Thấy: Linh ngồi, không nói, mắt nhìn xuống.",
          "Đoán: giận vì kẹo — chưa hỏi thì chưa chắc.",
          "Hoa lại gần hỏi; Linh nói đang mệt vì sốt nhẹ.",
          "Hoa hiểu suy đoán có thể sai nếu chưa kiểm.",
          "Hoa tập nói: “Mình thấy… Mình đoán… Có đúng không?”",
        ],
        [
          "Sự thật ở đây là điều quan sát/kiểm được.",
          "Suy đoán là ý mình thêm vào.",
          "Hỏi kiểm giúp sửa suy đoán.",
          "Nhầm đoán thành thật dễ làm tổn thương bạn.",
        ],
        [
          "Thấy bạn im — chưa chắc đang giận.",
          "Nghe tiếng động — chưa chắc có trộm.",
          "Thấy điểm thấp — chưa chắc “lười cả năm”.",
        ],
        [
          "Hay kể suy đoán như đã xảy ra.",
          "Hay xấu hổ không chịu hỏi kiểm.",
        ],
        [
          TF("p1", "Bạn ngồi im chắc chắn đang giận mình.", false, "Ổn — đó mới là đoán.", "Cần hỏi hoặc thêm quan sát."),
          SC("p2", "Hoa nên nói thế nào?", ["Mày giận tao", "Mình thấy bạn im, đoán mệt/giận — có đúng không?", "Bỏ đi", "Kể cả lớp"], 1, "Tách thấy/đoán và hỏi.", "Buộc tội dễ sai."),
        ],
        "Tách “thấy” và “đoán”, rồi hỏi kiểm trước khi tin chắc.",
        "Hôm nay gặp một tình huống: viết 1 câu thấy, 1 câu đoán.",
        [
          C("c1", "Quan sát", "Điều thấy/nghe được.", "Ngồi im"),
          C("c2", "Suy đoán", "Ý mình thêm vào.", "Đang giận"),
          C("c3", "Hỏi kiểm", "Xác nhận với người/sự việc.", "Có đúng không"),
          C("c4", "Nhầm lẫn", "Kể đoán như thật.", "Vì kẹo"),
        ],
        [
          Q("q1", "Đâu là quan sát?", ["Linh giận", "Linh ngồi im nhìn xuống", "Linh thù Hoa", "Linh bỏ học"], 1, "Chỉ mô tả thấy.", "Giận là đoán.", "recognize"),
          Q("q2", "Vì sao đoán “giận vì kẹo” sai?", ["Vì kẹo ngon", "Linh mệt sốt — nguyên nhân khác", "Cô bắt", "Do mưa"], 1, "Kiểm ra lý do khác.", "Đoán lệch.", "understand"),
          Q("q3", "Câu nói an toàn hơn?", ["Mày sai", "Mình thấy… mình đoán… đúng không?", "Im đi", "Kể thầy phạt"], 1, "Tách và hỏi.", "Giọng thân thiện.", "apply"),
          Q("q4", "Bạn kể “nó ghét mình” chỉ vì không trả lời tin — em?", ["Tin 100%", "Nhắc đó là đoán, cần hỏi", "Block", "Đăng story"], 1, "Chưa đủ sự thật.", "Hỏi kiểm.", "scenario"),
        ],
      ),
      "2": L(
        "Tin nhóm chat: đâu là tin đã kiểm, đâu là suy diễn?",
        [
          "Nhóm lớp lan tin “cô phạt cả lớp vì một bạn”.",
          "Phúc tách tin nhắn: phần nào ai thấy, phần nào ai đoán.",
          "Chỉ có hai bạn ở lại muộn — chưa đủ kết luận cả lớp bị phạt.",
          "Phúc hỏi lớp trưởng; được biết chỉ nhắc việc nộp bài.",
          "Nhóm học gắn nhãn: Quan sát / Suy diễn / Tin đồn.",
          "Phúc không forward tin chưa gắn nguồn quan sát.",
          "Buổi sinh hoạt, cô khen cách hỏi lại thay vì share nóng.",
          "Phúc áp dụng vào bài văn: không viết đoán như chứng cứ.",
          "Checklist: ai nói? thấy gì? suy gì? đã hỏi chưa?",
        ],
        [
          "Tin nhóm dễ trộn quan sát và suy diễn.",
          "Mẫu nhỏ không đủ kết luận lớn.",
          "Gắn nhãn giúp chậm lại trước khi share.",
          "Hỏi nguồn gần sự việc nhất.",
        ],
        [
          "Hai bạn ở lại ≠ cả lớp bị phạt.",
          "“Nghe nói” cần tìm người chứng kiến.",
          "Bài văn: tách chứng cứ và ý kiến.",
        ],
        [
          "Hay forward vì “có vẻ đúng”.",
          "Hay dùng mẫu nhỏ để kết luận lớn.",
        ],
        [
          SC(
            "p1",
            "Tin chat: cả lớp bị phạt. Việc tốt nhất?",
            ["Share tiếp", "Hỏi người gần sự việc / lớp trưởng", "Thêm đoán", "Cãi nhau"],
            1,
            "Kiểm gần nguồn.",
            "Đừng khuếch đại.",
          ),
          TF("p2", "Hai bạn ở lại muộn đủ chứng minh cả lớp bị phạt.", false, "Ổn — mẫu nhỏ.", "Kết luận lớn cần thêm."),
        ],
        "Trước khi share: gắn nhãn quan sát / suy diễn / tin đồn và hỏi nguồn.",
        "Lấy một tin nhắn nhóm (không nhạy cảm); gắn 3 nhãn cho từng câu.",
        [
          C("c1", "Suy diễn", "Kéo dài từ ít dữ kiện.", "Cả lớp phạt"),
          C("c2", "Tin đồn", "Nghe lại, chưa rõ nguồn.", "Nghe nói"),
          C("c3", "Mẫu nhỏ", "Ít trường hợp, kết luận lớn — rủi ro.", "Hai bạn"),
          C("c4", "Nguồn gần", "Người chứng kiến/sự việc.", "Lớp trưởng"),
          C("c5", "Forward", "Chia sẻ tiếp — cần kiểm trước.", "Không vội"),
        ],
        [
          Q("q1", "Nhãn nào cho “nghe nói cô phạt”?", ["Quan sát chắc", "Tin đồn/suy diễn cần kiểm", "Định luật", "Điểm 10"], 1, "Chưa nguồn rõ.", "Cần hỏi.", "recognize"),
          Q("q2", "Vì sao mẫu hai bạn yếu?", ["Bạn xấu", "Không đại diện cả lớp", "Cô thích", "Chat chậm"], 1, "Mẫu nhỏ.", "Kết luận lớn rủi ro.", "understand"),
          Q("q3", "Checklist Phúc gồm?", ["Chỉ like", "Ai nói, thấy gì, suy gì, hỏi chưa", "Đổi avatar", "Xóa nhóm"], 1, "Bốn câu hỏi.", "Chậm lại.", "apply"),
          Q("q4", "Bạn muốn forward tin nóng — em nhắc?", ["Nhanh lên", "Gắn nhãn và kiểm nguồn đã chưa", "Thêm emoji", "Tag cả trường"], 1, "Kiểm trước share.", "Trách nhiệm.", "scenario"),
        ],
      ),
      "3": L(
        "Báo cáo và ý kiến: dấu hiệu ngôn ngữ và tiêu chuẩn chứng cứ.",
        [
          "Câu lạc bộ báo chí trường phân tích hai đoạn văn về sân vận động mới.",
          "Đoạn A: số liệu ngân sách, ngày khởi công, trích dẫn biên bản.",
          "Đoạn B: “chắc chắn lãng phí”, “ai cũng biết”, không dẫn nguồn.",
          "Họ lập bảng: khẳng định nào kiểm được, khẳng định nào là đánh giá.",
          "Từ tuyệt đối và không nguồn là tín hiệu suy đoán/ý kiến mạnh.",
          "Nhóm tập viết lại đoạn B thành ý kiến có điều kiện: “theo mình… vì…”.",
          "Giáo viên nhấn: ý kiến hợp lệ khi gắn lý do và phạm vi, không giả làm sự thật.",
          "Áp dụng phản biện: yêu cầu operationalize — đo bằng gì?",
          "Một bạn thừa nhận đã share đoạn B vì đồng cảm, không vì chứng cứ.",
          "Chuẩn nhóm: tách fact-checkable claims trước khi tranh luận giá trị.",
        ],
        [
          "Sự thật kiểm được bằng quan sát/ghi chép/nguồn.",
          "Ý kiến/đánh giá cần lý do và phạm vi.",
          "Ngôn ngữ tuyệt đối thiếu nguồn là tín hiệu cảnh báo.",
          "Đồng cảm không thay chứng cứ khi khẳng định sự thật.",
        ],
        [
          "Ngân sách có số vs “chắc lãng phí”.",
          "“Ai cũng biết” thường trống nguồn.",
          "Viết lại ý kiến có “theo mình… vì…”.",
        ],
        [
          "Hay biến đánh giá thành “sự thật” để thắng tranh luận.",
          "Hay share vì đồng cảm rồi gọi là đã kiểm.",
        ],
        [
          SC(
            "p1",
            "Đoạn “chắc chắn lãng phí, ai cũng biết” thiếu gì?",
            ["Emoji", "Nguồn/số liệu kiểm được", "Chữ in đậm", "Ảnh đẹp"],
            1,
            "Cần claim kiểm được.",
            "Tuyệt đối + không nguồn.",
          ),
          TF("p2", "Ý kiến hợp lệ nếu gắn lý do và phạm vi, không giả làm sự thật.", true, "Đúng — chuẩn nhóm.", "Ý kiến ≠ cấm, nhưng phải rõ."),
        ],
        "Tách claim kiểm được và đánh giá; đừng giả đánh giá là sự thật đã kiểm.",
        "Chọn một post ngắn: gạch chân câu kiểm được và câu ý kiến.",
        [
          C("c1", "Claim kiểm được", "Có thể xác minh bằng nguồn/đo.", "Ngày khởi công"),
          C("c2", "Đánh giá", "Phán xét giá trị/ý kiến.", "Lãng phí"),
          C("c3", "Tuyệt đối", "“Chắc chắn/ai cũng” — cảnh báo.", "Ai cũng biết"),
          C("c4", "Phạm vi", "Nói rõ theo góc nhìn nào.", "Theo mình"),
          C("c5", "Operationalize", "Đo bằng chỉ số gì?", "Tiêu chí"),
        ],
        [
          Q("q1", "Đâu gần sự thật kiểm được hơn?", ["Ai cũng biết xấu", "Ngày khởi công theo biên bản", "Chắc lãng phí", "Mình ghét"], 1, "Có nguồn ngày.", "Kiểm được.", "recognize"),
          Q("q2", "“Ai cũng biết” thường là?", ["Chứng cứ mạnh", "Tín hiệu thiếu nguồn", "Số liệu", "Biên bản"], 1, "Trống nguồn.", "Cảnh báo.", "understand"),
          Q("q3", "Viết lại ý kiến tốt hơn bằng?", ["Thêm chửi", "Theo mình… vì… + phạm vi", "Xóa hết", "Viết HOA"], 1, "Rõ lý do.", "Không giả sự thật.", "apply"),
          Q("q4", "Bạn share vì đồng cảm rồi gọi là đã fact-check — sai vì?", ["Đồng cảm xấu", "Đồng cảm ≠ đã kiểm chứng cứ", "Share nhanh tốt", "Cần thêm hashtag"], 1, "Tách cảm xúc và kiểm.", "Trách nhiệm.", "scenario"),
          Q("q5", "Operationalize nghĩa gần?", ["Đo claim bằng chỉ số/tiêu chí rõ", "Nói to", "Đổi font", "Tắt comment"], 1, "Làm đo được.", "Tiêu chuẩn chứng cứ.", "understand"),
        ],
      ),
    },
  },
  {
    id: "u6",
    title: "Đưa ra kết luận từ bằng chứng",
    goal: "Chỉ kết luận trong phạm vi bằng chứng đang có; nói rõ mức chắc.",
    difficulty: 3,
    durationMin: 12,
    byLevel: {
      "1": L(
        "Ba dấu chân ướt — kết luận thế nào cho vừa phải?",
        [
          "Sáng mưa, mẹ thấy dấu chân ướt từ cửa vào bếp.",
          "Bé Tí đoán “có trộm” và sợ.",
          "Bố chỉ bằng chứng: dấu chân nhỏ, có dù đứng ở cửa, áo mưa của Tí ướt.",
          "Kết luận vừa: Tí đi vào khi mưa — khớp bằng chứng hơn là trộm.",
          "Tí học nói mức chắc: “có lẽ”, “chắc chắn”, “chưa đủ”.",
          "Họ kiểm thêm: hỏi Tí — đúng là Tí quên lau chân.",
          "Tí thấy kết luận lớn cần bằng chứng lớn.",
          "Tí vẽ thang: manh mối → kết luận nhỏ → kiểm thêm.",
        ],
        [
          "Kết luận nên khớp với những bằng chứng đang có trước mặt.",
          "Dùng từ mức chắc: có lẽ, khá chắc, hoặc chưa đủ để tin.",
          "Kết luận lớn như “có trộm” cần bằng chứng mạnh hơn vài dấu chân.",
          "Hỏi thêm người liên quan là một cách kiểm kết luận nhanh.",
        ],
        [
          "Áo mưa ướt + dấu chân nhỏ → trẻ vào nhà trời mưa.",
          "Một tiếng động ≠ chắc có ma.",
          "Một điểm thấp ≠ “học kém cả năm”.",
        ],
        [
          "Hay nhảy tới kết luận đáng sợ nhất.",
          "Hay quên dùng từ “có lẽ”.",
        ],
        [
          SC(
            "p1",
            "Bằng chứng: dấu chân nhỏ, áo mưa Tí ướt. Kết luận tốt?",
            ["Chắc có trộm", "Có lẽ Tí vào khi mưa — cần hỏi thêm", "Ma", "Hàng xóm chắc chắn"],
            1,
            "Khớp bằng chứng + mức vừa.",
            "Trộm quá lớn so với chứng.",
          ),
        ],
        "Kết luận vừa với bằng chứng; dùng từ mức chắc và kiểm thêm.",
        "Tìm 2 manh mối ở nhà và nói một kết luận “có lẽ…”.",
        [
          C("c1", "Bằng chứng", "Dấu hiệu quan sát được.", "Dấu chân"),
          C("c2", "Kết luận vừa", "Không lớn hơn chứng.", "Tí vào nhà"),
          C("c3", "Mức chắc", "Có lẽ / khá chắc / chưa đủ.", "Có lẽ"),
          C("c4", "Kiểm thêm", "Hỏi hoặc tìm manh mối mới.", "Hỏi Tí"),
        ],
        [
          Q("q1", "Bằng chứng nào trong chuyện?", ["Ma", "Dấu chân ướt và áo mưa", "Tin đồn", "Phim"], 1, "Quan sát được.", "Không phải ma.", "recognize"),
          Q("q2", "Vì sao “trộm” yếu?", ["Đáng sợ", "Lớn hơn những gì chứng hỗ trợ", "Bố thích", "Do mưa"], 1, "Kết luận quá đà.", "Cần chứng mạnh hơn.", "understand"),
          Q("q3", "Từ nào thể hiện thận trọng?", ["Chắc chắn tuyệt đối", "Có lẽ", "Luôn luôn", "Không bao giờ sai"], 1, "Mức chắc vừa.", "Có lẽ.", "apply"),
          Q("q4", "Bạn kết luận “hỏng hết” từ một lỗi nhỏ — em?", ["Đồng ý", "Nhắc kết luận đang lớn hơn chứng", "Cười", "Giấu lỗi"], 1, "Phạm vi chứng.", "Vừa phải.", "scenario"),
        ],
      ),
      "2": L(
        "Bài khoa học: từ số liệu đến câu kết — không phóng đại.",
        [
          "Nhóm đo độ nảy của bóng trên 3 mặt sàn, mỗi sàn 5 lần.",
          "Số liệu: gỗ cao hơn gạch một chút; thảm thấp rõ.",
          "Minh muốn viết “gỗ luôn tốt nhất mọi nơi”.",
          "Lan nhắc: mới 3 sàn trong lớp, chưa thử ngoài trời hay bóng khác.",
          "Họ viết: “Trong thí nghiệm này, trên 3 sàn đã thử, bóng nảy cao hơn trên gỗ so với thảm.”",
          "Thầy chấm cao phần giới hạn: nói rõ chưa khái quát mọi sàn thế giới.",
          "Nhóm thêm biểu đồ và ghi số lần thử.",
          "Minh học: kết luận khoa học mang điều kiện của bằng chứng.",
          "Khi trình bày, họ trả lời “chưa biết” với câu hỏi ngoài phạm vi đo.",
        ],
        [
          "Kết luận khoa học gắn điều kiện thí nghiệm.",
          "Không khái quát vượt mẫu đã đo.",
          "Ghi số lần thử và giới hạn.",
          "“Chưa biết” là câu trả lời hợp lệ ngoài phạm vi.",
        ],
        [
          "3 sàn lớp ≠ mọi sàn thế giới.",
          "5 lần thử mỗi sàn — nêu rõ.",
          "Viết câu kết có cụm “trong thí nghiệm này”.",
        ],
        [
          "Hay viết “luôn/mọi nơi” cho câu nghe mạnh.",
          "Hay xấu hổ nói “chưa biết”.",
        ],
        [
          TF("p1", "Đo 3 sàn đủ kết luận gỗ tốt nhất mọi nơi.", false, "Ổn — vượt mẫu.", "Phạm vi hẹp."),
          SC(
            "p2",
            "Câu kết tốt nhất?",
            ["Gỗ luôn最好", "Trong thí nghiệm này, trên 3 sàn thử, gỗ nảy cao hơn thảm", "Thảm vô dụng", "Không cần số"],
            1,
            "Có điều kiện và so sánh đúng.",
            "Tránh tuyệt đối.",
          ),
        ],
        "Viết kết luận có điều kiện của bằng chứng; đừng phóng đại mẫu.",
        "Viết lại một câu tuyệt đối trong vở thành câu có phạm vi.",
        [
          C("c1", "Phạm vi", "Giới hạn của dữ liệu.", "3 sàn lớp"),
          C("c2", "Mẫu", "Những gì đã đo/thử.", "5 lần/sàn"),
          C("c3", "Khái quát", "Kéo ra ngoài mẫu — rủi ro.", "Mọi nơi"),
          C("c4", "Giới hạn", "Nói rõ chưa làm gì.", "Ngoài trời chưa thử"),
          C("c5", "Chưa biết", "Ngoài phạm vi đo.", "Hợp lệ"),
        ],
        [
          Q("q1", "Lỗi Minh muốn viết là?", ["Thiếu màu", "Khái quát vượt mẫu", "Thiếu tên", "Font"], 1, "“Mọi nơi” quá đà.", "Phạm vi.", "recognize"),
          Q("q2", "Cụm nào làm câu kết tốt hơn?", ["Luôn luôn", "Trong thí nghiệm này", "Chắc chắn tuyệt đối", "Ai cũng thấy"], 1, "Gắn điều kiện.", "Khoa học.", "understand"),
          Q("q3", "Hỏi ngoài 3 sàn đã đo — trả lời?", ["Bịa số", "Chưa biết / chưa đo", "Cãi", "Đổi đề"], 1, "Trung thực phạm vi.", "Chưa biết OK.", "apply"),
          Q("q4", "Bạn sửa báo cáo thành “chứng minh mọi sàn” — em?", ["Hay", "Nhắc giảm khái quát đúng mẫu", "Xóa số liệu", "Thêm emoji"], 1, "Giữ trung thực.", "Đừng phóng đại.", "scenario"),
        ],
      ),
      "3": L(
        "Suy luận mạnh/yếu: sufficiency, alternative explanations, confidence.",
        [
          "Đội tranh biện nhận case: “Trường nên cấm điện thoại vì điểm trung bình giảm sau khi mang máy vào lớp”.",
          "Hải chỉ ra bằng chứng mới là tương quan theo thời gian — thiếu đối chứng.",
          "Có giải thích khác: chương trình khó hơn, ít ngủ, đổi cách chấm.",
          "Đội phân loại lập luận: bằng chứng đủ / gợi ý / không đủ.",
          "Họ tập nói confidence: “manh mối yếu”, “hỗ trợ một phần”, “chưa đủ chính sách”.",
          "Phía đối yêu cầu RCT hoặc ít nhất nhóm so sánh — đội thừa nhận chưa có.",
          "Hải đề xuất chính sách thử nghiệm hẹp thay vì cấm toàn trường ngay.",
          "Ban giám khảo khen vì tách claim chính sách khỏi độ mạnh dữ liệu.",
          "Sau trận, đội viết memo: cần dữ liệu nào để nâng mức chắc.",
          "Hải nhận ra kết luận trách nhiệm công gắn mức bằng chứng, không gắn cảm xúc bàn luận.",
        ],
        [
          "Bằng chứng có mức đủ khác nhau cho claim khác nhau.",
          "Luôn hỏi giải thích thay thế.",
          "Chính sách mạnh cần bằng chứng mạnh hơn manh mối.",
          "Nói rõ confidence và dữ liệu còn thiếu.",
        ],
        [
          "Điểm giảm sau mang máy — tương quan thời gian.",
          "Giải thích khác: đề khó, ngủ ít.",
          "Thử nghiệm hẹp trước cấm rộng.",
        ],
        [
          "Hay nhảy từ manh mối sang chính sách lớn.",
          "Hay bỏ qua alternative explanations.",
        ],
        [
          SC(
            "p1",
            "Chỉ có “điểm giảm sau mang máy”. Claim phù hợp?",
            ["Cấm ngay toàn quốc", "Manh mối — chưa đủ để cấm toàn trường", "Chứng minh máy vô hại", "Xóa điểm"],
            1,
            "Độ mạnh chứng ↔ độ mạnh claim.",
            "Chính sách lớn cần chứng mạnh.",
          ),
          OR(
            "p2",
            "Xếp bước đánh giá claim:",
            ["Ra chính sách lớn", "Liệt kê giải thích khác", "Đánh giá đủ/thiếu chứng", "Thu thập thêm dữ liệu"],
            [1, 2, 3, 0],
            "Giải thích khác → đánh giá → dữ liệu → mới chính sách.",
            "Chính sách không đứng đầu.",
          ),
        ],
        "Khớp độ mạnh kết luận với độ mạnh bằng chứng; nêu giải thích khác và dữ liệu thiếu.",
        "Chọn một đề xuất trường/lớp; viết claim, chứng hiện có, chứng còn thiếu.",
        [
          C("c1", "Đủ / gợi ý / thiếu", "Mức bằng chứng cho claim.", "Phân loại"),
          C("c2", "Giải thích khác", "Cách hiểu khác cùng dữ liệu.", "Đề khó"),
          C("c3", "Đối chứng", "So sánh có/không yếu tố.", "Nhóm so"),
          C("c4", "Confidence", "Mức chắc tuyên bố.", "Manh mối yếu"),
          C("c5", "Chính sách hẹp", "Thử nhỏ trước quyết định lớn.", "Thử nghiệm"),
        ],
        [
          Q("q1", "Điểm giảm sau mang máy chủ yếu là?", ["Nhân quả chắc", "Tương quan thời gian", "Định luật", "Bịa"], 1, "Chưa đối chứng.", "Tương quan.", "recognize"),
          Q("q2", "Vì sao cần giải thích khác?", ["Cho dài", "Tránh kết luận sớm sai", "Để thua", "Cho vui"], 1, "Kiểm độ vững.", "Alternative explanations.", "understand"),
          Q("q3", "Claim chính sách toàn trường đòi hỏi?", ["Nhiều emoji", "Bằng chứng mạnh hơn manh mối", "Chỉ cảm xúc", "Vote ẩn danh thôi"], 1, "Khớp độ mạnh.", "Policy ↔ evidence.", "apply"),
          Q("q4", "Đối phương yêu cầu nhóm so sánh — ý?", ["Làm khó", "Muốn đối chứng tốt hơn", "Ghét máy", "Muốn trì hoãn vô lý"], 1, "Tiêu chuẩn chứng cứ.", "Hợp lý.", "scenario"),
          Q("q5", "Memo “dữ liệu nào để nâng mức chắc” giúp?", ["Che yếu", "Hướng thu thập tiếp theo", "Xóa case", "Đổi chủ đề"], 1, "Lộ trình bằng chứng.", "Trách nhiệm.", "understand"),
        ],
      ),
    },
  },
];

units.push(...more2);

const more3 = [
  {
    id: "u7",
    title: "Giải quyết vấn đề bằng nhiều cách",
    goal: "Tạo nhiều phương án, so tiêu chí, rồi chọn và thử.",
    difficulty: 3,
    durationMin: 12,
    byLevel: {
      "1": L(
        "Quên hộp bút — chỉ có một cách duy nhất?",
        [
          "Bé Long quên hộp bút ngày kiểm tra.",
          "Long muốn về nhà lấy — hết giờ.",
          "Cô gợi ý liệt kê cách: mượn bạn, dùng bút dự phòng lớp, viết chì rồi tô sau.",
          "Long chọn mượn bạn và cảm ơn; giờ kiểm tra kịp.",
          "Sau giờ, Long để bút dự phòng trong cặp.",
          "Long thấy nhiều cách giúp đỡ hoảng hơn một cách duy nhất.",
          "Ở nhà Long chơi “ba cách” với việc quên áo mưa.",
          "Mẹ khen vì Long không dừng ở “không làm được”.",
        ],
        [
          "Một vấn đề thường có nhiều cách xử lý, không chỉ một lối.",
          "Hãy liệt kê vài cách ra giấy trước khi chọn cách làm.",
          "Chọn cách vừa kịp thời gian vừa ổn với hoàn cảnh lúc đó.",
          "Sau khi xử lý xong, thêm bước phòng ngừa để lần sau đỡ kẹt.",
        ],
        [
          "Mượn bạn / bút lớp / viết chì.",
          "Quên áo mưa: ở hiên, mượn, gọi mẹ.",
          "Hết pin máy tính bảng: sạc, giấy, hỏi thầy.",
        ],
        [
          "Hay nghĩ chỉ có một cách rồi bỏ cuộc.",
          "Hay chọn cách chậm khi sắp hết giờ.",
        ],
        [
          SC(
            "p1",
            "Quên bút, còn 2 phút vào phòng thi. Cách hợp lý?",
            ["Về nhà lấy", "Mượn bạn hoặc bút dự phòng lớp", "Bỏ thi", "Khóc đến hết giờ"],
            1,
            "Nhanh và khả thi.",
            "Về nhà không kịp.",
          ),
          TF("p2", "Liệt kê vài cách trước khi chọn giúp đỡ hoảng.", true, "Đúng — Long làm vậy.", "Nhiều án → bớt kẹt."),
        ],
        "Kẹt thì liệt kê vài cách, chọn cái kịp và ổn, rồi phòng ngừa lần sau.",
        "Chọn một việc quên thường gặp; viết 3 cách xử lý.",
        [
          C("c1", "Nhiều cách", "Không chỉ một lối.", "3 ý"),
          C("c2", "Liệt kê", "Viết ra trước khi chọn.", "Cô gợi ý"),
          C("c3", "Chọn kịp", "Phù hợp thời gian.", "Mượn bạn"),
          C("c4", "Phòng ngừa", "Giảm lần sau.", "Bút dự phòng"),
        ],
        [
          Q("q1", "Long chọn cách nào?", ["Về nhà", "Mượn bạn", "Bỏ cuộc", "Đợi mẹ"], 1, "Kịp giờ.", "Mượn bạn.", "recognize"),
          Q("q2", "Vì sao về nhà kém?", ["Xa và hết giờ", "Nhà đẹp", "Mẹ cấm", "Trời nắng"], 1, "Không kịp.", "Tiêu chí thời gian.", "understand"),
          Q("q3", "Sau xử lý, Long làm gì?", ["Quên tiếp", "Để bút dự phòng", "Giấu cặp", "Đổ lỗi"], 1, "Phòng ngừa.", "Học từ sự cố.", "apply"),
          Q("q4", "Bạn nói “chỉ có cách về nhà” — em?", ["Đồng ý", "Gợi ý liệt kê thêm cách nhanh", "Cười", "Bỏ"], 1, "Mở phương án.", "Nhiều cách.", "scenario"),
        ],
      ),
      "2": L(
        "Dự án nhóm trễ tiến độ — brainstorm rồi chấm điểm tiêu chí.",
        [
          "Nhóm làm poster môi trường còn 3 ngày, nội dung chưa xong.",
          "Mọi người muốn “làm xuyên đêm” là cách duy nhất.",
          "Điều phối viên mở bảng: giảm phạm vi, chia việc, xin gia hạn nửa ngày, dùng mẫu có sẵn.",
          "Họ chấm mỗi cách theo tiêu chí: kịp hạn, chất lượng tối thiểu, sức khỏe.",
          "Chọn: cắt bớt hiệu ứng, chia việc rõ, ngủ đủ — không xuyên đêm.",
          "Poster nộp đúng hạn, nội dung đủ ý chính.",
          "Nhóm họp ngắn: cách nào đã thử, cách nào giữ cho lần sau.",
          "Giáo viên khen vì có tiêu chí thay vì chỉ cố “gắng hơn”.",
          "Họ lưu template checklist cho dự án sau.",
        ],
        [
          "Brainstorm tách khỏi bước chọn.",
          "Tiêu chí giúp so phương án công bằng.",
          "Giảm phạm vi đôi khi tốt hơn tăng giờ mệt.",
          "Đánh giá lại sau khi làm.",
        ],
        [
          "Cắt hiệu ứng thay vì thức đêm.",
          "Chia việc rõ theo thế mạnh.",
          "Xin gia hạn khi tiêu chí cho phép.",
        ],
        [
          "Hay gắn với một cách “anh hùng” (thức đêm).",
          "Hay brainstorm rồi không chấm tiêu chí.",
        ],
        [
          OR(
            "p1",
            "Xếp quy trình giải quyết:",
            ["Chọn cách", "Brainstorm nhiều cách", "Chấm theo tiêu chí", "Làm xuyên đêm ngay"],
            [1, 2, 0, 3],
            "Brainstorm → tiêu chí → chọn; không nhảy thức đêm.",
            "Thức đêm không phải bước đầu.",
          ),
          SC(
            "p2",
            "Tiêu chí nào hợp nhóm sắp hết hạn?",
            ["Chỉ đẹp tuyệt đối", "Kịp hạn + đủ ý + sức khỏe", "Chỉ vui", "Chỉ một người làm"],
            1,
            "Ba tiêu chí cân bằng.",
            "Đẹp tuyệt đối có thể làm trễ.",
          ),
        ],
        "Tách tạo ý và chọn ý; dùng tiêu chí kịp–đủ–khỏe thay vì chỉ “gắng hơn”.",
        "Với việc đang kẹt, viết 4 cách và chấm 1–5 theo 2 tiêu chí.",
        [
          C("c1", "Brainstorm", "Tạo nhiều ý chưa phán xét.", "Bảng cách"),
          C("c2", "Tiêu chí", "Thước đo để chọn.", "Kịp/đủ/khỏe"),
          C("c3", "Giảm phạm vi", "Bớt phần phụ để kịp.", "Cắt hiệu ứng"),
          C("c4", "Đánh giá lại", "Họp ngắn sau khi xong.", "Lần sau"),
          C("c5", "Cách anh hùng", "Thức đêm — thường kém bền.", "Xuyên đêm"),
        ],
        [
          Q("q1", "Bước nào trước khi chọn?", ["Ngủ", "Brainstorm nhiều cách", "Nộp trống", "Đổ lỗi"], 1, "Tạo án trước.", "Brainstorm.", "recognize"),
          Q("q2", "Vì sao thức đêm kém tiêu chí sức khỏe?", ["Vui", "Mệt làm giảm chất lượng bền", "Thầy thích", "Mất màu"], 1, "Cân bằng tiêu chí.", "Không bền.", "understand"),
          Q("q3", "Giảm phạm vi nghĩa là?", ["Bỏ hết", "Bớt phần phụ, giữ ý chính", "Thêm trang trí", "Đổi nhóm"], 1, "Cắt phụ.", "Đủ ý chính.", "apply"),
          Q("q4", "Nhóm chỉ hô “cố lên” — em đề xuất?", ["OK", "Mở bảng cách + chấm tiêu chí", "Tan", "Chỉ một người"], 1, "Công cụ rõ.", "Không chỉ khẩu hiệu.", "scenario"),
        ],
      ),
      "3": L(
        "Thiết kế giải pháp: constraints, trade-offs, thử nhỏ.",
        [
          "Câu lạc bộ kỹ thuật nhận bài: giảm rác căn tin trong ngân sách nhỏ.",
          "Họ liệt kê ràng buộc: tiền, thời gian tình nguyện, quy định nhà trường.",
          "Phương án: thêm thùng phân loại, chiến dịch truyền thông, đổi khay, phạt tiền.",
          "Ma trận trade-off: hiệu quả dự kiến × chi phí × rủi ro phản ứng.",
          "Phạt tiền điểm cao hiệu quả giấy nhưng rủi ro công bằng và phê duyệt thấp.",
          "Họ chọn thử nhỏ: 2 thùng + biển hướng dẫn 2 tuần, đo khối lượng.",
          "Sau thử, điều chỉnh vị trí thùng — rác lẫn giảm rõ ở khung giờ trưa.",
          "Báo cáo nhấn trade-off đã chấp nhận: chưa phủ toàn trường ngay.",
          "Ban nhà trường đồng ý mở rộng vì có số liệu thử.",
          "Nhóm rút ra: thử nhỏ biến tranh luận thành bằng chứng.",
        ],
        [
          "Ràng buộc làm rõ không gian giải pháp.",
          "Trade-off: được cái này mất/giảm cái khác.",
          "Thử nhỏ giảm rủi ro trước khi scale.",
          "Đo kết quả để quyết định mở rộng.",
        ],
        [
          "Phạt tiền vs truyền thông — trade-off khác nhau.",
          "2 thùng thử trước toàn trường.",
          "Đo khối lượng rác lẫn.",
        ],
        [
          "Hay chọn giải pháp “mạnh” bỏ qua ràng buộc phê duyệt.",
          "Hay tranh luận mãi không thử.",
        ],
        [
          SC(
            "p1",
            "Ngân sách nhỏ, chưa chắc phê duyệt phạt. Hướng tốt?",
            ["Phạt ngay toàn trường", "Thử nhỏ thùng+biển và đo 2 tuần", "Bỏ cuộc", "Chỉ đăng status"],
            1,
            "Thử nhỏ khớp ràng buộc.",
            "Phạt rủi ro cao.",
          ),
          TF("p2", "Trade-off nghĩa là mọi cách đều hoàn hảo không mất gì.", false, "Ổn — luôn có đánh đổi.", "Cần nói rõ mất/giảm gì."),
        ],
        "Đặt ràng buộc, so trade-off, thử nhỏ có đo — rồi mới mở rộng.",
        "Chọn một vấn đề lớp; viết 3 ràng buộc, 3 cách, và một thử nhỏ.",
        [
          C("c1", "Ràng buộc", "Giới hạn tiền/thời gian/luật.", "Ngân sách"),
          C("c2", "Trade-off", "Được–mất khi chọn.", "Ma trận"),
          C("c3", "Thử nhỏ", "Pilot có đo.", "2 thùng/2 tuần"),
          C("c4", "Scale", "Mở rộng sau bằng chứng.", "Toàn trường"),
          C("c5", "Rủi ro", "Phản ứng/phê duyệt thất bại.", "Phạt tiền"),
        ],
        [
          Q("q1", "Ví dụ ràng buộc trong chuyện?", ["Màu thùng", "Tiền và quy định trường", "Tên CLB", "Font biển"], 1, "Giới hạn thật.", "Constraints.", "recognize"),
          Q("q2", "Vì sao phạt điểm cao rủi ro?", ["Rẻ", "Phê duyệt/công bằng khó", "Vui", "Dễ đo"], 1, "Trade-off rủi ro.", "Không chỉ hiệu quả giấy.", "understand"),
          Q("q3", "Thử nhỏ giúp gì?", ["Kéo dài mãi", "Có số liệu trước khi mở rộng", "Che lỗi", "Tránh đo"], 1, "Bằng chứng.", "Pilot.", "apply"),
          Q("q4", "Ban muốn làm lớn ngay không đo — em?", ["OK", "Đề xuất pilot có chỉ số", "Bỏ", "Phạt ngay"], 1, "Giảm rủi ro.", "Trade-off rõ.", "scenario"),
          Q("q5", "Ma trận trade-off so những gì?", ["Chỉ màu", "Hiệu quả × chi phí × rủi ro", "Chỉ like", "Chỉ tốc độ gõ"], 1, "Nhiều tiêu chí.", "So phương án.", "understand"),
        ],
      ),
    },
  },
  {
    id: "u8",
    title: "Nhận biết lỗi trong lập luận",
    goal: "Nhận vài lỗi suy luận phổ biến và hỏi lại một cách tôn trọng.",
    difficulty: 3,
    durationMin: 12,
    byLevel: {
      "1": L(
        "“Bạn ấy xấu tính vì quên trả bút một lần” — có ổn?",
        [
          "Bé Na nghe bạn bảo Minh xấu tính vì quên trả bút.",
          "Na nhớ Minh từng giúp Na mang cặp.",
          "Cô dạy: một việc chưa đủ kết luận cả người.",
          "Đó là lỗi lấy ít việc nói cả tính cách.",
          "Na tập hỏi: “Còn chuyện khác về Minh không?”",
          "Nhóm kể thêm Minh hay chia đồ — bức tranh đủ hơn.",
          "Na không gọi bạn nói xấu; Na nhắc cần thêm ví dụ.",
          "Cô khen Na giữ lịch sự khi sửa lập luận.",
        ],
        [
          "Một ví dụ chưa đủ kết luận cả người.",
          "Hỏi thêm ví dụ làm bức tranh đủ hơn.",
          "Sửa ý, không tấn công người.",
          "Lỗi phổ biến: lấy ít nói nhiều.",
        ],
        [
          "Quên bút một lần ≠ xấu tính.",
          "Điểm thấp một bài ≠ “không biết gì”.",
          "Hỏi thêm ví dụ trước khi chốt tính cách.",
        ],
        [
          "Hay gắn nhãn người từ một việc.",
          "Hay sửa bằng cách chế giễu bạn.",
        ],
        [
          TF("p1", "Một lần quên trả bút đủ kết luận xấu tính.", false, "Ổn — quá nhanh.", "Cần thêm ví dụ."),
          SC("p2", "Na nên nói gì?", ["Minh tệ", "Một việc chưa đủ — còn ví dụ khác không?", "Im và đồng ý", "Kể cô phạt"], 1, "Hỏi thêm, lịch sự.", "Không gắn nhãn vội."),
        ],
        "Ít ví dụ không đủ kết luận lớn về người; hỏi thêm và giữ lịch sự.",
        "Khi nghe gắn nhãn ai đó, hỏi thêm một ví dụ khác.",
        [
          C("c1", "Ít → nhiều", "Lỗi lấy ít việc nói cả người.", "Quên bút"),
          C("c2", "Hỏi thêm", "Xin ví dụ khác.", "Còn gì nữa"),
          C("c3", "Nhãn người", "Gắn tính cách sớm — rủi ro.", "Xấu tính"),
          C("c4", "Lịch sự", "Sửa ý, không công kích.", "Na hỏi"),
        ],
        [
          Q("q1", "Lỗi trong câu “xấu tính vì quên bút”?", ["Ngữ pháp", "Lấy một việc kết luận cả người", "Chữ xấu", "Do mưa"], 1, "Ít → nhiều.", "Overgeneralize.", "recognize"),
          Q("q2", "Na làm gì đúng?", ["Chửi", "Hỏi thêm ví dụ", "Bỏ nhóm", "Giấu bút"], 1, "Mở bức tranh.", "Hỏi thêm.", "understand"),
          Q("q3", "Cách sửa lịch sự?", ["Mày ngu", "Một việc chưa đủ, kể thêm được không?", "Câm", "Đánh"], 1, "Tôn trọng.", "Sửa ý.", "apply"),
          Q("q4", "Bạn bảo ai đó “luôn ích kỷ” sau một lần — em?", ["Đúng", "Nhắc cần thêm ví dụ theo thời gian", "Share", "Tag"], 1, "Tránh nhãn vội.", "Ít chứng.", "scenario"),
        ],
      ),
      "2": L(
        "Tấn công người, lệch chủ đề, và “mọi người đều nói”.",
        [
          "Buổi tranh luận lớp về giờ chơi điện thoại.",
          "Một bạn nói: “Cậu phản đối vì cậu không có bạn” — lệch sang tấn công người.",
          "Bạn khác: “Chuyện này sang món ăn căng tin đã…” — lệch chủ đề.",
          "Một nhóm: “Mọi người đều biết thức khuya hại” — thiếu dẫn chứng cụ thể.",
          "Lớp học tên lỗi đơn giản: tấn công người, lệch đề, hô “mọi người”.",
          "Họ tập câu hỏi: “Bằng chứng cho ý này là gì?” và “Ta đang bàn điều gì?”",
          "Người bị tấn công được hỗ trợ quay lại lập luận giờ giấc–học tập.",
          "Giáo viên chấm điểm lập luận, không chấm “thắng miệng”.",
          "Học sinh ghi sổ ba lỗi và một câu hỏi sửa cho mỗi lỗi.",
        ],
        [
          "Tấn công người không trả lời nội dung.",
          "Lệch đề tránh câu hỏi đang bàn.",
          "“Mọi người” cần số liệu hoặc nguồn.",
          "Câu hỏi sửa giúp kéo về lập luận.",
        ],
        [
          "“Cậu không có bạn” ≠ trả lời giờ chơi.",
          "Sang món ăn = lệch đề.",
          "Hỏi bằng chứng thay vì hô đa số.",
        ],
        [
          "Hay cười theo tấn công người.",
          "Hay dùng “mọi người” để khỏi đưa chứng.",
        ],
        [
          SC(
            "p1",
            "Bạn bị nói “không có bạn” khi đang bàn giờ máy. Việc tốt?",
            ["Cãi tư cách", "Nhắc đang bàn giờ máy + xin lập luận", "Im mãi", "Đổi chủ đề ăn"],
            1,
            "Kéo về đề.",
            "Đừng theo tấn công.",
          ),
          TF("p2", "“Mọi người đều biết” luôn là bằng chứng đủ.", false, "Ổn — cần chứng cụ thể.", "Đa số miệng ≠ chứng."),
        ],
        "Nhận tấn công người, lệch đề, hô đám đông — và kéo về bằng chứng + chủ đề.",
        "Xem một đoạn tranh luận (clip/lớp); gắn nhãn 1 lỗi và viết câu hỏi sửa.",
        [
          C("c1", "Tấn công người", "Đánh tư cách thay vì ý.", "Không có bạn"),
          C("c2", "Lệch đề", "Sang chuyện khác.", "Món ăn"),
          C("c3", "Hô mọi người", "Thiếu nguồn/số.", "Ai cũng biết"),
          C("c4", "Câu hỏi sửa", "Bằng chứng? Đang bàn gì?", "Hai câu"),
          C("c5", "Thắng miệng", "Không phải tiêu chí logic.", "Chấm lập luận"),
        ],
        [
          Q("q1", "“Cậu không có bạn” là lỗi?", ["Số học", "Tấn công người", "Toán", "Chính tả"], 1, "Ad hominem kiểu đơn giản.", "Không trả lời đề.", "recognize"),
          Q("q2", "Lệch đề nhằm?", ["Làm rõ", "Tránh câu đang bàn", "Tăng chứng", "Giúp nghe"], 1, "Tránh né.", "Kéo về đề.", "understand"),
          Q("q3", "Câu hỏi tốt khi nghe “mọi người”?", ["Ai đẹp", "Bằng chứng/nguồn cụ thể?", "Ăn gì", "Máy gì"], 1, "Xin chứng.", "Sửa lỗi.", "apply"),
          Q("q4", "Lớp cười theo tấn công — em?", ["Cười theo", "Nhắc quay lại lập luận giờ máy", "Quay clip chế", "Bỏ phiếu im"], 1, "Văn hóa tranh luận.", "Tôn trọng.", "scenario"),
        ],
      ),
      "3": L(
        "Ngụy biện chọn lọc, giả lưỡng phân, và gánh nặng chứng minh.",
        [
          "Câu lạc bộ triết học tuổi teen phân tích bài opinion về đồng phục.",
          "Tác giả chỉ dẫn trường A thành công, bỏ trường B thất bại — chọn lọc bằng chứng.",
          "Câu “hoặc cấm tuyệt đối hoặc loạn” là giả lưỡng phân — còn tùy chọn giữa.",
          "Tác giả đòi người phản biện “chứng minh không có hại tuyệt đối” — đẩy gánh nặng chứng minh lệch.",
          "Nhóm lập bảng: lỗi / ví dụ / câu hỏi phản biện tôn trọng.",
          "Họ tập: yêu cầu mẫu đại diện hơn; nêu phương án thứ ba; hỏi ai phải chứng minh claim tích cực.",
          "Thầy nhấn: mục tiêu là làm rõ suy luận, không “bắt lỗi để thắng”.",
          "Một thành viên thừa nhận từng dùng giả lưỡng phân trong tranh luận gia đình.",
          "Bài viết lại của nhóm cân bằng hơn: nêu giới hạn dữ liệu và lựa chọn trung gian.",
          "Họ xuất bản guide một trang cho ban biên tập báo tường.",
        ],
        [
          "Chọn lọc bằng chứng làm lệch kết luận.",
          "Giả lưỡng phân bỏ phương án giữa.",
          "Ai đưa claim mạnh thường mang gánh nặng chứng minh.",
          "Phản biện nhằm làm rõ, không nhằm hạ nhục.",
        ],
        [
          "Chỉ nêu trường thành công, giấu thất bại.",
          "“Cấm hết hoặc loạn” bỏ tùy chọn giữa.",
          "Đòi chứng minh “không có hại tuyệt đối” rất khó — lệch gánh.",
        ],
        [
          "Hay “bắt lỗi” để thủ thắng thay vì tìm sự thật.",
          "Hay chấp nhận lưỡng phân vì nghe mạnh.",
        ],
        [
          SC(
            "p1",
            "Bài chỉ dẫn trường thành công, giấu thất bại. Lỗi?",
            ["Chính tả", "Chọn lọc bằng chứng", "Font", "Thiếu emoji"],
            1,
            "Cherry-picking.",
            "Mẫu lệch.",
          ),
          OR(
            "p2",
            "Xếp phản biện tôn trọng:",
            ["Tấn công tác giả", "Chỉ ra bằng chứng thiếu", "Nêu phương án thứ ba", "Hạ nhục trên mạng"],
            [1, 2, 0, 3],
            "Thiếu chứng → phương án ba; không tấn công/hạ nhục.",
            "Tấn công không giúp sự thật.",
          ),
        ],
        "Nhận chọn lọc chứng, giả hai lựa chọn, và gánh chứng minh lệch — phản biện để làm rõ.",
        "Phân tích một opinion ngắn: gắn ít nhất một lỗi và viết câu hỏi phản biện.",
        [
          C("c1", "Chọn lọc chứng", "Chỉ lấy phần có lợi.", "Trường A"),
          C("c2", "Giả lưỡng phân", "Ép hai cực, bỏ giữa.", "Cấm hoặc loạn"),
          C("c3", "Gánh chứng minh", "Ai claim mạnh phải chứng.", "Không hại tuyệt đối"),
          C("c4", "Phương án ba", "Lựa chọn trung gian.", "Tùy chọn giữa"),
          C("c5", "Phản biện rõ", "Làm rõ suy luận, không hạ nhục.", "Guide"),
        ],
        [
          Q("q1", "Chỉ nêu case thành công là?", ["Đủ mẫu", "Chọn lọc bằng chứng", "Định luật", "Trung lập"], 1, "Cherry-pick.", "Thiếu phía thất bại.", "recognize"),
          Q("q2", "Giả lưỡng phân bỏ gì?", ["Chữ đẹp", "Phương án ở giữa", "Dấu chấm", "Tên bài"], 1, "Còn lựa chọn khác.", "Hai cực giả.", "understand"),
          Q("q3", "Claim “không có hại tuyệt đối” khó chứng — ý?", ["Dễ", "Gánh chứng minh bị đẩy lệch", "Vô nghĩa luôn", "Chỉ ngữ pháp"], 1, "Burden of proof.", "Ai claim phải chứng.", "apply"),
          Q("q4", "Mục tiêu bắt lỗi tốt nhất là?", ["Thắng miệng", "Làm rõ suy luận/sự thật", "Hạ nhục", "Đuổi người"], 1, "Epistemic goal.", "Tôn trọng.", "scenario"),
          Q("q5", "Câu phản biện cho chọn lọc chứng?", ["Mày xấu", "Còn case thất bại/ngược không?", "Câm", "Like"], 1, "Xin mẫu đủ hơn.", "Tôn trọng.", "understand"),
        ],
      ),
    },
  },
];

units.push(...more3);

// Fix accidental non-Vietnamese in u6 level2 choice
units[5].byLevel["2"].practice[1].choices[0] = "Gỗ luôn tốt nhất";

const pack = {
  id: "logic",
  title: "Tư duy logic",
  blurb:
    "Học quan sát, tìm quy luật, nhân–quả, trình tự, tách sự thật–suy đoán, kết luận từ bằng chứng, nhiều cách giải, và nhận lỗi lập luận — qua chuyện và thực hành.",
  goals: [
    "Quan sát và suy theo bước thay vì đoán bừa.",
    "Tách sự thật, suy đoán và mức chắc của kết luận.",
    "Nhận vài lỗi lập luận phổ biến và hỏi lại lịch sự.",
  ],
  readingAge: "7–16",
  attribution: "Nội dung gốc Study Desk · local-only",
  units,
};

function validate(p) {
  const lv = ["1", "2", "3"];
  let ok = p.units.length === 8;
  for (const u of p.units) {
    for (const k of lv) {
      const c = u.byLevel[k];
      if (
        !c ||
        c.cards.length < 3 ||
        c.cards.length > 5 ||
        c.checks.length < 4 ||
        c.checks.length > 5 ||
        !c.story ||
        !c.practice?.length
      ) {
        ok = false;
        console.error("bad", u.id, k, {
          cards: c?.cards?.length,
          checks: c?.checks?.length,
          practice: c?.practice?.length,
          story: !!c?.story,
        });
      }
    }
  }
  return ok;
}

const outMjs = path.join(__dirname, "pack-logic.mjs");
const src =
  "/** Auto-built Logic pilot — edit via pack-logic-build.mjs */\n" +
  "export default " +
  JSON.stringify(pack, null, 2) +
  ";\n";
fs.writeFileSync(outMjs, src, "utf8");
const ok = validate(pack);
console.log(pack.id, pack.units.length, ok);
if (!ok) process.exit(1);
