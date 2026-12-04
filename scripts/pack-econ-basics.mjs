/** Econ byLevel */
export default {
  "id": "econ-basics",
  "title": "Kinh tế quanh em",
  "blurb": "Khám phá chọn lựa, tiền tiêu vặt, trao đổi và chia sẻ — qua chuyện chợ, nhà và lớp học, từng bước một.",
  "goals": [
    "Thấy nguồn lực có hạn và luyện chọn có chủ đích.",
    "Hiểu giá–trao đổi–tiết kiệm bằng ví dụ đời thường.",
    "Chia sẻ và chi tiêu khôn hơn một chút mỗi tuần."
  ],
  "readingAge": "7–16",
  "attribution": "Nội dung gốc Study Desk · local-only",
  "units": [
    {
      "id": "muon-nhieu-co-it",
      "title": "Muốn nhiều có ít",
      "goal": "Hiểu nguồn lực có hạn và vì sao phải chọn.",
      "difficulty": 1,
      "durationMin": 9,
      "byLevel": {
        "1": {
          "hook": "Một túi kẹo không nuôi no cả lớp — phải chia.",
          "story": "Chiều cuối tuần, bé Ly mở tủ thấy hai gói snack và cả nhà đều đói. Mẹ nói: đồ dùng được có giới hạn, không phải lúc nào cũng vô tận. Ly muốn mời bạn chơi game, nhưng wifi nhà chỉ mượt cho hai máy một lúc. Em trai xem hoạt hình trong khi Ly học — cùng một đường mạng. Cô giáo kể lớp chỉ có mười kính hiển vi, nên phải xếp lịch từng nhóm. Ly học câu: muốn nhiều thứ cùng lúc không có nghĩa đủ cho hết. Tối cả nhà chia snack theo lịch nhỏ, không giành một lần. Ly thấy chọn khôn bớt cãi vặt hơn là tức vì thiếu.",
          "explain": [
            "Nguồn lực: thời gian, tiền, đồ ăn, chỗ ngồi… thứ ta dùng được.",
            "Muốn nhiều có ít: mong muốn thường nhiều hơn số có sẵn.",
            "Khi thiếu, phải ưu tiên việc quan trọng trước.",
            "Hiểu giới hạn giúp chia hợp lý, bớt tranh nhau."
          ],
          "examples": [
            "Một sân cho ba lớp — xếp ca.",
            "Pin 10% — gọi mẹ hay chơi?",
            "Mười máy, mười lớp — lịch dùng."
          ],
          "watchOut": [
            "Hay tưởng hiếm là bất công tự thân.",
            "Hay giấu hết đồ hiếm một mình."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-mn-l1-tf1",
              "prompt": "Có hạn nghĩa là luôn thiếu và đáng sợ.",
              "answer": false,
              "feedbackCorrect": "Ổn — hạn là lý do chọn.",
              "feedbackWrong": "Hạn bình thường, cần chia."
            },
            {
              "type": "scenario",
              "id": "econ-mn-l1-sc1",
              "prompt": "Pin ít, em cần gọi mẹ về muộn — nên?",
              "choices": [
                "Chơi thêm",
                "Gọi mẹ trước",
                "Tắt máy im",
                "Xem clip"
              ],
              "answer": 1,
              "feedbackCorrect": "Ưu tiên việc cần.",
              "feedbackWrong": "Game có thể chờ sau."
            }
          ],
          "idea": "Thứ ta muốn thường nhiều hơn thứ ta có.",
          "tryToday": "Kể ba việc em muốn tối nay và một việc phải bỏ vì không đủ thời gian.",
          "cards": [
            {
              "id": "c1",
              "front": "Nguồn lực",
              "back": "Thứ dùng làm việc hoặc đáp ứng nhu cầu.",
              "hint": "Snack, wifi"
            },
            {
              "id": "c2",
              "front": "Muốn nhiều có ít",
              "back": "Mong muốn > sẵn có.",
              "hint": "Cả nhà đói"
            },
            {
              "id": "c3",
              "front": "Ưu tiên",
              "back": "Làm việc quan trọng trước.",
              "hint": "Gọi mẹ"
            },
            {
              "id": "c4",
              "front": "Giới hạn",
              "back": "Mức không vượt qua được.",
              "hint": "Hai máy mạng"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Vì sao không cùng dùng hết kính hiển vi?",
              "choices": [
                "Thầy cấm",
                "Nguồn lực có hạn",
                "Học sinh lười",
                "Không ai thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Máy có hạn.",
              "feedbackWrong": "Do số lượng.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Muốn nhiều có ít nghĩa?",
              "choices": [
                "Luôn nghèo",
                "Mong muốn > sẵn có",
                "Không mua gì",
                "Chỉ người giàu"
              ],
              "answer": 1,
              "feedbackCorrect": "Chọn lựa bình thường.",
              "feedbackWrong": "Không phải cấm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Snack ít — cách hợp lý?",
              "choices": [
                "Giấu hết",
                "Chia theo lịch",
                "Cho người lớn",
                "Vứt"
              ],
              "answer": 1,
              "feedbackCorrect": "Thỏa thuận.",
              "feedbackWrong": "Giấu không giải quyết.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn giận vì không đủ snack — em nói?",
              "choices": [
                "Của tớ",
                "Chia theo nhu cầu đã bàn",
                "Đánh nhau",
                "Im"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhắc quy tắc chia.",
              "feedbackWrong": "Tranh không thêm snack.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Ly học tính ngân sách thời gian — một buổi chỉ làm được số việc nhất định.",
          "story": "Thứ Hai, Ly lập bảng: bài Toán, piano, chơi bạn — chỉ còn ba giờ rảnh. Mẹ hỏi nếu thêm phim hai giờ thì bỏ việc nào; Ly gạch chơi bạn chiều mai. Ở trường, giám thị phân ba lớp dùng một phòng tin học theo tiết. Bạn Nam than không đủ máy — Ly giải thích lịch giúp ai cũng có lượt. Cô dạy: kinh tế học bắt đầu từ câu hỏi ai dùng gì khi không đủ cho mọi người. Ly so sánh nhu cầu (ăn sáng) và mong muốn (thêm game) trên bảng. Buổi tối Ly chọn học trước vì kiểm tra sáng mai. Ly hiểu ưu tiên là quyết định kinh tế nhỏ mỗi ngày. Chị nhắc: giới hạn không xấu, chỉ nhắc ta chọn có chủ đích.",
          "explain": [
            "Ngân sách thời gian cũng là nguồn lực — dùng chỗ này thì bỏ chỗ kia.",
            "Nhu cầu khác mong muốn; ưu tiên nhu cầu trước khi thiếu.",
            "Lịch chung giúp chia tài nguyên công cộng (máy, sân).",
            "Ghi ra giúp thấy phần bỏ khi thêm việc mới."
          ],
          "examples": [
            "Thêm CLB = bỏ một buổi rảnh.",
            "Quỹ 50k không đủ sách + toy.",
            "Một mic, hai người hát — xếp lượt."
          ],
          "watchOut": [
            "Hay thêm việc mà không gạch việc bỏ.",
            "Hay nhầm mong muốn là nhu cầu cấp."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-mn-l2-or1",
              "prompt": "Sắp bước khi pin điện thoại ít (hợp lý nhất):",
              "items": [
                "Chơi game",
                "Gọi người thân cần",
                "Xem thêm clip",
                "Để hết pin"
              ],
              "correctOrder": [
                1,
                0,
                2,
                3
              ],
              "feedbackCorrect": "Việc liên lạc trước.",
              "feedbackWrong": "Giải trí có thể sau."
            },
            {
              "type": "truefalse",
              "id": "econ-mn-l2-tf1",
              "prompt": "Mọi mong muốn đều bằng nhau khi chia nguồn lực.",
              "answer": false,
              "feedbackCorrect": "Đúng — cần ưu tiên.",
              "feedbackWrong": "Nhu cầu và mục tiêu khác nhau."
            }
          ],
          "idea": "Khi thiếu, chọn có chủ đích hơn là tranh bốc đồng.",
          "tryToday": "Lập bảng ba việc tối nay + một việc hoãn vì không đủ giờ.",
          "cards": [
            {
              "id": "c1",
              "front": "Ngân sách giờ",
              "back": "Thời gian chia cho việc.",
              "hint": "3 giờ rảnh"
            },
            {
              "id": "c2",
              "front": "Nhu cầu",
              "back": "Cần để học/sống.",
              "hint": "Bài kiểm"
            },
            {
              "id": "c3",
              "front": "Mong muốn",
              "back": "Thích nhưng có thể chờ.",
              "hint": "Phim"
            },
            {
              "id": "c4",
              "front": "Lịch chung",
              "back": "Luật chia máy/sân.",
              "hint": "Phòng tin"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Thêm phim 2h — Ly phải?",
              "choices": [
                "Ngủ ít",
                "Bỏ việc khác",
                "Lấy thêm giờ",
                "Không học"
              ],
              "answer": 1,
              "feedbackCorrect": "Thời gian có hạn.",
              "feedbackWrong": "Không tự sinh giờ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Giới hạn máy tin — giải pháp?",
              "choices": [
                "Chen lấn",
                "Xếp lịch",
                "Bỏ học",
                "Phá máy"
              ],
              "answer": 1,
              "feedbackCorrect": "Chia lượt.",
              "feedbackWrong": "Lịch công bằng hơn.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Ưu tiên kiểm tra sáng mai — thể hiện?",
              "choices": [
                "Chơi trước",
                "Học trước",
                "Bỏ ngủ",
                "Mua đồ"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhu cầu học.",
              "feedbackWrong": "Mong muốn sau.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhóm tranh một laptop — em đề xuất?",
              "choices": [
                "Ai mạnh",
                "Lịp xoay có thời gian",
                "Không ai",
                "Cô phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Quy tắc rõ.",
              "feedbackWrong": "Tránh cãi vô hạn.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Muốn nhiều có ít dạy em?",
              "choices": [
                "Sợ hãi",
                "Cách chia khôn",
                "Bỏ mua",
                "Chỉ người lớn"
              ],
              "answer": 1,
              "feedbackCorrect": "Chọn lựa.",
              "feedbackWrong": "Không phải nghèo mãi.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Thảo luận lớp: nếu tài nguyên tăng gấp đôi, thói quen chọn có đổi không?",
          "story": "Lớp 8 mô phỏng thành phố mini: mỗi tổ có điểm năng lượng và dự án. Nếu gấp đôi năng lượng, một tổ muốn mở thêm khu vui — tổ khác muốn thư viện. Giáo viên hỏi: nhu cầu mới hay chỉ mong muốn cũ được thỏa mãn nhiều hơn? Học sinh đọc sách mở rộng: dù tài nguyên tăng, con người vẫn đặt mục tiêu mới. Nhóm tranh miệng rồi chuyển sang biểu đồ ưu tiên có điểm số. Kết luận: hiếm buộc chọn; dư vẫn cần quy tắc vì mong muốn mở rộng. Một bạn nhắc kinh nghiệm gia đình: lương tăng vẫn phải lập ngân sách. Lớp viết: kinh tế học là khoa học về chọn lựa trong giới hạn, dù giới hạn lớn hay nhỏ. Sau giờ học, vài em áp dụng cho quỹ tiền Tết — không tiêu hết vì “giờ nhiều hơn”.",
          "explain": [
            "Tài nguyên tăng không xóa vấn đề chọn — nhu cầu và mong muốn có thể mở rộng theo.",
            "Công cụ ưu tiên (điểm, bảng) giảm tranh cảm tính.",
            "So sánh kịch bản: hiếm vs dư — luật chia vẫn cần.",
            "Liên hệ đời sống: thời gian rảnh hè cũng cần kế hoạch."
          ],
          "examples": [
            "Petrol dư vẫn xếp chuyến đi.",
            "Tăng lương vẫn có hóa đơn.",
            "Nhiều giờ rảnh vẫn không học hết môn."
          ],
          "watchOut": [
            "Hay nghĩ thừa thì không cần ngân sách.",
            "Hay dùng tranh thay bảng ưu tiên."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-mn-l3-sc1",
              "prompt": "Tổ có gấp đôi điểm, đa số muốn game thay thư viện — bước hợp lý?",
              "choices": [
                "Bỏ học",
                "Bỏ phiếu + tiêu chí dự án",
                "Ai la to",
                "Tự ý"
              ],
              "answer": 1,
              "feedbackCorrect": "Quyết định có luật.",
              "feedbackWrong": "La không phải kinh tế."
            },
            {
              "type": "truefalse",
              "id": "econ-mn-l3-tf1",
              "prompt": "Khi nguồn lực nhiều hơn, con người thường không cần chọn nữa.",
              "answer": false,
              "feedbackCorrect": "Vẫn chọn — mục tiêu mới.",
              "feedbackWrong": "Muốn vẫn có thể > có."
            }
          ],
          "idea": "Kinh tế là học chọn lựa — không chỉ chuyện thiếu.",
          "tryToday": "Viết hai mục tiêu nếu em có gấp đôi thời gian rảnh tuần này — chọn một làm thật.",
          "cards": [
            {
              "id": "c1",
              "front": "Kịch bản",
              "back": "Giả định hiếm hoặc dư.",
              "hint": "Mô phỏng"
            },
            {
              "id": "c2",
              "front": "Ưu tiên có điểm",
              "back": "So sánh dự án bằng tiêu chí.",
              "hint": "Bảng"
            },
            {
              "id": "c3",
              "front": "Nhu cầu mở rộng",
              "back": "Tài nguyên tăng, mục tiêu mới.",
              "hint": "Game vs thư viện"
            },
            {
              "id": "c4",
              "front": "Ngân sách",
              "back": "Kế hoạch dùng nguồn lực.",
              "hint": "Tết"
            },
            {
              "id": "c5",
              "front": "Cơ hội",
              "back": "Việc làm khi có thêm lựa chọn.",
              "hint": "CLB mới"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tài nguyên gấp đôi — tranh vì?",
              "choices": [
                "Không tranh",
                "Mục tiêu khác nhau",
                "Hết tài nguyên",
                "Thầy cấm"
              ],
              "answer": 1,
              "feedbackCorrect": "Vẫn chọn.",
              "feedbackWrong": "Dư không đồng nghĩa đủ mọi thứ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Mô phỏng lớp dạy?",
              "choices": [
                "In tiền",
                "Chọn trong giới hạn",
                "Không học",
                "Chỉ chia đều"
              ],
              "answer": 1,
              "feedbackCorrect": "Kinh tế chọn lựa.",
              "feedbackWrong": "Chia đều chỉ một cách.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Lương tăng vẫn ngân sách — vì?",
              "choices": [
                "Keo kiệt",
                "Mong muốn mở rộng",
                "Luật",
                "Không vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Mục tiêu mới.",
              "feedbackWrong": "Vẫn cần quy tắc.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhóm bỏ bảng ưu tiên, cãi tay — hệ quả?",
              "choices": [
                "Nhanh",
                "Thiếu căn cứ, dễ bất công",
                "Điểm cao",
                "Thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Quy trình giúp công bằng.",
              "feedbackWrong": "Cảm tính thiên lệch.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "chon-mot-bo-mot",
      "title": "Chọn một = bỏ một",
      "goal": "Biết mỗi lựa chọn có cái giá (việc hoặc thứ bỏ).",
      "difficulty": 1,
      "durationMin": 10,
      "byLevel": {
        "1": {
          "hook": "80 nghìn không đủ mua cả sách lẫn đồ chơi — Lan phải chọn.",
          "story": "Lan đứng giữa quầy sách và đồ chơi với tiền tiêu vặt tuần. Hai món đều đủ giá, nhưng mua cả hai thì thiếu. Mẹ nói chọn một là không lấy cái kia ngay — đó là cái giá. Lan chọn sách và biết tuần sau mới mua đồ lắp. Ở sân, Khoa tập bóng nên không vào CLB vẽ chiều đó. Lan ghi vào sổ: mỗi lần chọn, ghi mình bỏ gì. Tối Lan đọc sách xong bài, thấy đáng với việc chờ toy. Bạn hỏi sao không mua cả hai — Lan giải thích tiền một tuần chỉ đủ một quyết định lớn.",
          "explain": [
            "Chọn A thường nghĩa là không chọn B (ít nhất lúc này).",
            "Có phần được và phần mất — nên so trước.",
            "Thời gian cũng như tiền: dùng vào việc này thì bỏ việc kia.",
            "Không có lựa chọn hoàn toàn miễn phí."
          ],
          "examples": [
            "Xem phim 1h = 1h không ôn.",
            "Mua trà sữa = bỏ tiền tiết kiệm.",
            "Ngủ muộn chơi game = sáng mệt."
          ],
          "watchOut": [
            "Hay chỉ nhìn phần được.",
            "Hay tưởng sau làm hết được mà quên đang bỏ việc hiện tại."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-cb-l1-tf1",
              "prompt": "Chọn sách nghĩa là Lan mất hết tiền tuần.",
              "answer": false,
              "feedbackCorrect": "Còn tiền — chỉ không mua toy ngay.",
              "feedbackWrong": "Cái giá là hoãn/bỏ món kia."
            },
            {
              "type": "scenario",
              "id": "econ-cb-l1-sc1",
              "prompt": "Khoa tập bóng thay vì vẽ — đánh đổi gì?",
              "choices": [
                "Tiền",
                "Thời gian CLB vẽ",
                "Điểm",
                "Bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Cùng buổi chiều.",
              "feedbackWrong": "Không liên quan tiền trong ví dụ."
            }
          ],
          "idea": "Chọn một = bỏ một (hoặc chờ một).",
          "tryToday": "Khi chọn một việc chiều nay, viết một dòng em đang bỏ việc gì.",
          "cards": [
            {
              "id": "c1",
              "front": "Lựa chọn",
              "back": "Quyết lấy một phương án.",
              "hint": "Sách hoặc toy"
            },
            {
              "id": "c2",
              "front": "Cái giá",
              "back": "Thứ trả hoặc từ bỏ.",
              "hint": "Chờ toy"
            },
            {
              "id": "c3",
              "front": "Đánh đổi",
              "back": "Đổi thứ này lấy thứ kia.",
              "hint": "Bóng vs vẽ"
            },
            {
              "id": "c4",
              "front": "Ghi chú",
              "back": "Viết phần bỏ để đỡ hối.",
              "hint": "Sổ Lan"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Lan mua sách — 'cái giá'?",
              "choices": [
                "Mất hết tiền",
                "Không được toy ngay",
                "Bị phạt",
                "Sách hỏng"
              ],
              "answer": 1,
              "feedbackCorrect": "Hoãn toy.",
              "feedbackWrong": "Tiền đổi sang sách.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Cách giảm hối hận?",
              "choices": [
                "Không chọn",
                "So sánh + ghi phần bỏ",
                "Mua cả hai",
                "Nhờ bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Biết trước phần mất.",
              "feedbackWrong": "Vượt ngân sách không học.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Thời gian chiều dùng tập bóng — ý?",
              "choices": [
                "Miễn phí",
                "Bỏ hoạt động khác",
                "Thừa",
                "Vô hạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Đánh đổi thời gian.",
              "feedbackWrong": "Cùng khung giờ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn mua cả hai bằng vay snack — em?",
              "choices": [
                "Làm theo",
                "Nhắc ngân sách/cái giá",
                "Im",
                "Vay thêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Vay có giá sau.",
              "feedbackWrong": "Tránh nợ nhỏ lặp.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Cô dạy cơ hội bị bỏ qua — giá trị phương án tốt nhất ta không chọn.",
          "story": "Lan liệt kê ba cách dùng 80k: sách, toy, gửi tiết kiệm. Cô hỏi nếu chọn sách, phương án nào mất ngay nhất trong hai kia. Nhóm thảo luận: cơ hội bị bỏ qua không phải lúc nào là món rẻ nhất. Minh chọn đi picnic thay ôn — cơ hội bị bỏ qua có thể là điểm cao hơn. Lan so sánh lợi ích dài: sách đọc cả tháng, toy vui vài tuần. Cô nhắc: 'không làm gì' cũng tốn thời gian — vẫn là chọn. Lan áp dụng cho mạng: học online hay game — ghi phần bỏ. Bài tập: vẽ cây chọn với nhánh bỏ qua. Lan hiểu hối hận giảm khi biết rõ phần đánh đổi.",
          "explain": [
            "Cơ hội bị bỏ qua: giá trị phương án tốt nhất bị bỏ khi chọn điều khác.",
            "Không phải lúc nào là tiền mà có thể là thời gian, điểm.",
            "So sánh nhiều phương án trước khi chốt.",
            "Hoãn khác bỏ hẳn — vẫn có giá thời gian chờ."
          ],
          "examples": [
            "Chọn ngủ muộn = bỏ sức sáng mai.",
            "Chọn CLB A = bỏ kỹ năng CLB B.",
            "Gửi tiết kiệm = bỏ vui ngay."
          ],
          "watchOut": [
            "Hay tưởng cơ hội bị bỏ qua chỉ là tiền.",
            "Hay không liệt kê phương án thứ ba."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-cb-l2-or1",
              "prompt": "Sắp bước so sánh hợp lý trước mua:",
              "items": [
                "Ghi phần bỏ",
                "Đóng mắt mua",
                "Hỏi bạn chọn hộ",
                "Vượt ngân sách"
              ],
              "correctOrder": [
                0,
                2,
                1,
                3
              ],
              "feedbackCorrect": "So trước, tự quyết.",
              "feedbackWrong": "Mua mù vượt kế hoạch."
            },
            {
              "type": "truefalse",
              "id": "econ-cb-l2-tf1",
              "prompt": "'Không làm gì' cuối tuần không tốn cơ hội thời gian.",
              "answer": false,
              "feedbackCorrect": "Vẫn bỏ hoạt động khác.",
              "feedbackWrong": "Im lặng cũng là lựa chọn."
            }
          ],
          "idea": "Mọi chọn đều có phần mất hoặc hoãn.",
          "tryToday": "Liệt kê ba phương án cho một quyết định tuần này và gạch phương án không chọn.",
          "cards": [
            {
              "id": "c1",
              "front": "Cơ hội bị bỏ qua",
              "back": "Phương án tốt nhất bị bỏ.",
              "hint": "Toy khi chọn sách"
            },
            {
              "id": "c2",
              "front": "So sánh",
              "back": "Đặt phương án cạnh nhau.",
              "hint": "Sách vs toy vs gửi"
            },
            {
              "id": "c3",
              "front": "Lợi dài",
              "back": "Lợi ích kéo dài.",
              "hint": "Sách cả tháng"
            },
            {
              "id": "c4",
              "front": "Hoãn",
              "back": "Làm sau thay bỏ hẳn.",
              "hint": "Toy tuần sau"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Chọn picnic thay ôn — cơ hội bị bỏ qua có thể?",
              "choices": [
                "Không có",
                "Điểm/kiến thức ôn",
                "Mưa",
                "Áo"
              ],
              "answer": 1,
              "feedbackCorrect": "Tùy giá trị ôn.",
              "feedbackWrong": "Không chỉ tiền.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Liệt kê 3 phương án giúp?",
              "choices": [
                "Tăng tiền",
                "Thấy phần bỏ rõ",
                "Giảm giá",
                "Không cần chọn"
              ],
              "answer": 1,
              "feedbackCorrect": "So đủ nhánh.",
              "feedbackWrong": "Ẩn phương án 3.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Câu đúng?",
              "choices": [
                "Chọn miễn phí",
                "Luôn có thứ bỏ/hoãn",
                "Chỉ người lớn bỏ",
                "Bỏ là thua"
              ],
              "answer": 1,
              "feedbackCorrect": "Cái giá bình thường.",
              "feedbackWrong": "Không free tuyệt đối.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn chỉ khoe phần được — em?",
              "choices": [
                "Theo luôn",
                "Hỏi phần bỏ/hoãn",
                "Chế nhạo",
                "Mua hộ"
              ],
              "answer": 1,
              "feedbackCorrect": "Cân hai mặt.",
              "feedbackWrong": "Tránh quyết định lệch.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Gửi tiết kiệm thay mua ngay — cơ hội bị bỏ qua?",
              "choices": [
                "Vui tức thì",
                "Có thể bỏ vui ngay",
                "Không có",
                "Bị phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi vui ngày lấy mục tiêu.",
              "feedbackWrong": "Vẫn là chọn.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Tranh luận nhóm: đánh giá chính sách tiết kiệm nước — ai chịu cơ hội bị bỏ qua?",
          "story": "Lớp phân tích quy tắc: gia đình tắm ngắn để tiết điện/nước. Một nhóm nói nhàm; nhóm kia nói tiết kiệm cho chuyến đi chung. Cô đưa khái niệm: cơ hội bị bỏ qua của chính sách nhỏ cộng lại thành lợi chung. Học sinh đọc bài ngắn về lạm phát đồ chơi — đợi sale có giá từ bỏ vui ngay. Chuyển từ tiền sang môi trường: bỏ túi nilon một lần đổi lấy ít rác. Nhóm viết email thuyết phục phụ huynh — nêu rõ được gì / mất gì. Kết luận: chính sách tốt nói thật phần khó chịu, không chỉ hứa ngọt. Lan áp dụng cho quỹ lớp: góp tiền quà cô vs mua snack — minh bạch cơ hội bị bỏ qua. Buổi học kết thúc: chọn khôn là nhìn cả nhóm, không chỉ mình.",
          "explain": [
            "Cơ hội bị bỏ qua phân tán: nhiều người bỏ chút vui để có lợi chung.",
            "Chính sách cần nói rõ ai chịu phần khó.",
            "Đợi sale: cơ hội bị bỏ qua là vui ngay.",
            "Tư duy đa mục tiêu: tiền, môi trường, thời gian."
          ],
          "examples": [
            "Thuế quỹ lớp — bỏ snack cá nhân.",
            "Đi bộ ngắn — bỏ xe máy tiện.",
            "Học thêm — bỏ giờ chơi."
          ],
          "watchOut": [
            "Hay tô hồng chính sách, giấu phần bỏ.",
            "Hay đổ lỗi một người thay cơ chế."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-cb-l3-sc1",
              "prompt": "Lớp góp tiền quà cô thay picnic riêng — thuyết phục hợp lý?",
              "choices": [
                "Ẩn giá",
                "Nói lợi chung + ai bỏ gì",
                "Bắt buộc",
                "Không giải thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Minh bạch đánh đổi.",
              "feedbackWrong": "Ẩn làm bạn giận."
            },
            {
              "type": "truefalse",
              "id": "econ-cb-l3-tf1",
              "prompt": "Cơ hội bị bỏ qua chỉ tính được bằng tiền mặt.",
              "answer": false,
              "feedbackCorrect": "Còn thời gian, cảm xúc, môi trường.",
              "feedbackWrong": "Đa dạng giá trị."
            }
          ],
          "idea": "Chọn có trách nhiệm = thừa nhận phần bỏ, kể cả khi chọn cho cả nhóm.",
          "tryToday": "Viết đoạn ngắn thuyết phục gia đình một quy tắc tiết kiệm — nêu phần bỏ thật.",
          "cards": [
            {
              "id": "c1",
              "front": "Lợi chung",
              "back": "Lợi cho nhiều người.",
              "hint": "Chuyến đi"
            },
            {
              "id": "c2",
              "front": "Minh bạch",
              "back": "Nói rõ đánh đổi.",
              "hint": "Email phụ huynh"
            },
            {
              "id": "c3",
              "front": "Chính sách",
              "back": "Quy tắc nhóm/gia đình.",
              "hint": "Tắm ngắn"
            },
            {
              "id": "c4",
              "front": "Đa mục tiêu",
              "back": "Tiền + môi trường + time.",
              "hint": "Bỏ túi nilon"
            },
            {
              "id": "c5",
              "front": "Thuyết phục",
              "back": "Lập luận có phần bỏ.",
              "hint": "Quỹ lớp"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tiết kiệm nước tập thể — cơ hội bị bỏ qua?",
              "choices": [
                "Không ai",
                "Vài phút tiện cá nhân",
                "Trời mưa",
                "Điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhiều người hy sinh nhỏ.",
              "feedbackWrong": "Cộng dồn lợi chung.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Email thuyết phục tốt cần?",
              "choices": [
                "Chỉ lợi",
                "Lợi + phần khó",
                "La",
                "Meme"
              ],
              "answer": 1,
              "feedbackCorrect": "Trung thực.",
              "feedbackWrong": "Một phía dễ mất tin.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Đợi sale toy — bỏ gì?",
              "choices": [
                "Không bỏ",
                "Vui ngay",
                "Bị phạt",
                "Học"
              ],
              "answer": 1,
              "feedbackCorrect": "Chờ lấy giá tốt.",
              "feedbackWrong": "Hoãn vui.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Ẩn phần bỏ trong quỹ lớp — hệ quả?",
              "choices": [
                "Tin tăng",
                "Mất tin, tranh",
                "Miễn phí",
                "Thầy khen"
              ],
              "answer": 1,
              "feedbackCorrect": "Minh bạch giữ đoàn kết.",
              "feedbackWrong": "Giấu gây bất công cảm giác.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "trao-doi-va-gia",
      "title": "Trao đổi và giá",
      "goal": "Hiểu trao đổi, vai trò tiền và vì sao giá thay đổi.",
      "difficulty": 2,
      "durationMin": 10,
      "byLevel": {
        "1": {
          "hook": "Minh đổi tem lấy vở — không cần tiền vẫn trao đổi.",
          "story": "Chủ nhật Minh đi chợ với bố mẹ. Minh đổi tem thưởng lấy quyển vở ở quầy trường, không dùng tiền mặt. Cô bán rau nhận tiền, bác thịt cũng vậy — mỗi người trao đổi theo cách riêng. Hai bạn đổi thẻ bóng vì mỗi bên thiếu một cầu thủ. Minh hỏi vì sao hộp sữa A 22k, B 25k dù giống nhau. Bố nói giá phản ánh lợi ích khách chịu trả. Quán nước ven hồ đắt hơn chợ vì chỗ ngồi và gió mát. Minh hiểu trao đổi là đổi thứ mình có lấy thứ cần. Tối Minh kể: tiền giúp trao đổi dễ vì ai cũng chấp nhận.",
          "explain": [
            "Trao đổi: hai bên đổi hàng, dịch vụ hoặc quyền lợi.",
            "Tiền là cách trao đổi phổ biến — không cần khớp đúng đồ.",
            "Giá là mức người mua trả để có hàng/dịch vụ.",
            "Giá đổi theo nơi, chất lượng, lúc nhiều người mua."
          ],
          "examples": [
            "Đổi tem lấy vở.",
            "Ly nước gần trường 15k vì tiện.",
            "Cuối ngày chợ giảm rau."
          ],
          "watchOut": [
            "Rẻ nhất chưa chắc đáng — xem chất lượng.",
            "Đừng đổi đồ quý khi không biết giá hai bên."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-td-l1-tf1",
              "prompt": "Đổi thẻ bóng là trao đổi dù không có tiền.",
              "answer": true,
              "feedbackCorrect": "Hai bên đổi thứ cho nhau.",
              "feedbackWrong": "Không phải cho tặng."
            },
            {
              "type": "scenario",
              "id": "econ-td-l1-sc1",
              "prompt": "Quán ven hồ đắt hơn chợ chủ yếu vì?",
              "choices": [
                "Lừa",
                "Thêm trải nghiệm/dịch vụ",
                "Ít người",
                "Không tiền"
              ],
              "answer": 1,
              "feedbackCorrect": "Giá phản ánh giá trị cảm nhận.",
              "feedbackWrong": "Đắt không mặc định lừa."
            }
          ],
          "idea": "Trao đổi là đổi thứ có lấy thứ cần; giá là dấu hiệu thỏa thuận.",
          "tryToday": "Trước khi mua nhỏ, hỏi: em trao đổi gì (tiền, thời gian đi) lấy gì?",
          "cards": [
            {
              "id": "c1",
              "front": "Trao đổi",
              "back": "Đổi thứ này lấy thứ kia.",
              "hint": "Tem lấy vở"
            },
            {
              "id": "c2",
              "front": "Giá",
              "back": "Mức trả để có hàng.",
              "hint": "22k sữa"
            },
            {
              "id": "c3",
              "front": "Cung",
              "back": "Hàng có để bán.",
              "hint": "Ít hàng"
            },
            {
              "id": "c4",
              "front": "Cầu",
              "back": "Người muốn mua.",
              "hint": "Xếp hàng"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tiền giúp trao đổi vì?",
              "choices": [
                "In vô hạn",
                "Ai cũng chấp nhận trung gian",
                "Miễn phí hàng",
                "Thay mọi đồ"
              ],
              "answer": 1,
              "feedbackCorrect": "Không cần khớp đồ.",
              "feedbackWrong": "Trung gian thanh toán.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Nhiều người muốn mua ít hàng — giá?",
              "choices": [
                "Luôn 0",
                "Có thể tăng",
                "Giảm mạnh",
                "Không đổi"
              ],
              "answer": 1,
              "feedbackCorrect": "Cầu cao cung thấp.",
              "feedbackWrong": "Ngược lại có thể giảm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "So giá ba cửa pin — lợi?",
              "choices": [
                "Tốn thời gian vô ích",
                "Có thể tiết kiệm",
                "Tăng giá",
                "Cấm mua"
              ],
              "answer": 1,
              "feedbackCorrect": "Thông tin giúp chọn.",
              "feedbackWrong": "Đổi thêm thời gian.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn đổi đồ quý không rõ giá — em?",
              "choices": [
                "Khen",
                "Nhắc biết giá trị hai bên",
                "La",
                "Đổi luôn"
              ],
              "answer": 1,
              "feedbackCorrect": "Tránh thiệt.",
              "feedbackWrong": "Trao đổi công bằng cần hiểu.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Minh vẽ sơ đồ cung–cầu đơn giản cho phiên chợ trường.",
          "story": "Hội chợ trường: quầy handmade chỉ mang hai món hot. Đến giữa buổi, nhiều bạn xếp hàng — giá tình nguyện tăng chút để quyên lớp. Minh ghi: cầu tăng khi ít hàng còn. Quầy rau simulation: cuối ngày giảm vì muốn bán nhanh — cung muốn về. Cô giải thích giá là tín hiệu: cao báo hiếm hoặc được ưa thích. Minh so hai cửa pin online vs offline — cộng phí ship. Nhóm thảo luận: giá không số ma thuật, là thỏa thuận + hoàn cảnh. Minh nhớ flash sale là cách người bán đổi cầu. Buổi chiều Minh dạy em so giá trước khi xin mua. Em hiểu có khi đắt hơn vì tiện, không phải lừa.",
          "explain": [
            "Cung: lượng bán; cầu: người muốn mua — ảnh hưởng giá.",
            "Giá tín hiệu thông tin, không tự đúng mọi nơi.",
            "So giá gồm phí ship, thời gian đi.",
            "Sale có thể đổi cầu, không đổi nhu cầu thật."
          ],
          "examples": [
            "Vé concert hiếm — giá cao.",
            "Rau tươi cuối chợ — giảm.",
            "App giao đồ ăn — thêm phí."
          ],
          "watchOut": [
            "Hay so giá thiếu phí phụ.",
            "Hay tưởng sale = luôn cần mua."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-td-l2-or1",
              "prompt": "Sắp bước so giá pin hợp lý:",
              "items": [
                "Chỉ giá tờ",
                "Giá + ship + thời gian",
                "Mua ngay",
                "Bỏ so"
              ],
              "correctOrder": [
                1,
                0,
                2,
                3
              ],
              "feedbackCorrect": "Đủ chi phí thật.",
              "feedbackWrong": "Tờ rẻ nhưng ship đắt."
            },
            {
              "type": "truefalse",
              "id": "econ-td-l2-tf1",
              "prompt": "Giá cao luôn chứng tỏ người bán lừa.",
              "answer": false,
              "feedbackCorrect": "Có thể thêm dịch vụ/hiếm.",
              "feedbackWrong": "Cần so ngữ cảnh."
            }
          ],
          "idea": "Giá kể câu về cung, cầu và trải nghiệm.",
          "tryToday": "So hai nơi bán một món em cần — ghi cả tiền và thời gian.",
          "cards": [
            {
              "id": "c1",
              "front": "Tín hiệu giá",
              "back": "Báo hiếm hoặc ưa thích.",
              "hint": "Hàng hot"
            },
            {
              "id": "c2",
              "front": "Phí ship",
              "back": "Phần thêm khi mua online.",
              "hint": "So pin"
            },
            {
              "id": "c3",
              "front": "Flash sale",
              "back": "Giảm giới hạn giờ.",
              "hint": "Đổi cầu"
            },
            {
              "id": "c4",
              "front": "Thỏa thuận",
              "back": "Mua–bán chấp nhận mức giá.",
              "hint": "Chợ trường"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hàng hot ít — quầy có thể?",
              "choices": [
                "Giảm giá",
                "Tăng quyên/giá",
                "Đóng",
                "Tặng"
              ],
              "answer": 1,
              "feedbackCorrect": "Cầu > cung.",
              "feedbackWrong": "Chợ tình nguyện vẫn theo cầu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Cuối ngày giảm rau vì?",
              "choices": [
                "Rau hỏng",
                "Muốn bán nhanh/giảm tồn",
                "Mưa",
                "Không ai thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Người bán điều chỉnh.",
              "feedbackWrong": "Cung muốn về.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "So giá đủ gồm?",
              "choices": [
                "Màu bao bì",
                "Tiền + ship + thời gian",
                "Logo",
                "Like"
              ],
              "answer": 1,
              "feedbackCorrect": "Chi phí thật.",
              "feedbackWrong": "Ẩn phí ship.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn mua flash sale không cần — em?",
              "choices": [
                "Theo",
                "Hỏi nhu cầu thật",
                "Chụp ảnh",
                "Vay"
              ],
              "answer": 1,
              "feedbackCorrect": "Sale không tạo nhu cầu.",
              "feedbackWrong": "Tránh mua thừa.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Giá khác hai cửa sữa — có thể?",
              "choices": [
                "Không bao giờ",
                "Vị trí/dịch vụ khác",
                "Phạt pháp",
                "Random"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngữ cảnh khác.",
              "feedbackWrong": "Giống nhìn chưa chắc giống hết.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Thảo luận: giá công bằng trên mạng xã hội vs chợ thật.",
          "story": "Lớp đọc comment tranh giá ship shopee tăng ngày lễ. Nhóm A: cầu tăng nên giá logistics hợp lý; nhóm B: cần minh bạch phụ phí. Minh tra giá lịch sử đơn giản (minh họa) — không tin một screenshot. Cô đưa khái niệm giá chỉ dẫn và giá thỏa thuận từng giao dịch. Học sinh so trách nhiệm người mua: đọc phí, đọc đánh giá dài. Tranh luận influencer 'giá tốt' — có thể nhận quảng cáo. Kết luận: hiểu cung–cầu không có nghĩa bao nhiêu cũng chấp nhận. Minh viết checklist mua online: giá, phí, đánh giá, nhu cầu. Áp dụng cho vé concert: vé phụ có rủi ro lừa — giá không chỉ số. Buổi học nhấn: trao đổi tự nguyện + minh bạch mới khỏe.",
          "explain": [
            "Giá thị trường chịu cung–cầu; phí phải hiện rõ.",
            "Ảnh một giá không đủ — cần ngữ cảnh thời điểm.",
            "Người quảng bá có thể thiên vị.",
            "Người mua có quyền bỏ qua giao dịch."
          ],
          "examples": [
            "Phí ship lễ.",
            "Vé phụ concert.",
            "Thuê đồ chơi theo giờ."
          ],
          "watchOut": [
            "Hay tranh ảo mà không đọc phí.",
            "Hay tin influencer không hỏi quảng cáo."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-td-l3-sc1",
              "prompt": "Screenshot giá 1k, vào thanh toán 50k phí — nên?",
              "choices": [
                "Mua luôn",
                "Dừng, đọc phí, so chỗ khác",
                "Đánh giá 1 sao giận",
                "Share tin đồn"
              ],
              "answer": 1,
              "feedbackCorrect": "Minh bạch trước cam kết.",
              "feedbackWrong": "Giận không thay quyết định khôn."
            },
            {
              "type": "truefalse",
              "id": "econ-td-l3-tf1",
              "prompt": "Hiểu cung–cầu có nghĩa mọi giá đều phải mua.",
              "answer": false,
              "feedbackCorrect": "Vẫn được không giao dịch.",
              "feedbackWrong": "Tự nguyên là lõi trao đổi."
            }
          ],
          "idea": "Giá là thông tin để quyết — không phải lệnh phải trả.",
          "tryToday": "Viết checklist 4 dòng trước khi mua online lần tới.",
          "cards": [
            {
              "id": "c1",
              "front": "Minh bạch",
              "back": "Phí hiện trước thanh toán.",
              "hint": "Ship lễ"
            },
            {
              "id": "c2",
              "front": "Giá chỉ dẫn",
              "back": "Mức tham khảo, không bắt buộc.",
              "hint": "Niêm yết"
            },
            {
              "id": "c3",
              "front": "Tự nguyện",
              "back": "Có thể bỏ giao dịch.",
              "hint": "Không mua"
            },
            {
              "id": "c4",
              "front": "Thiên vị quảng cáo",
              "back": "Người khen có thể được trả.",
              "hint": "Influencer"
            },
            {
              "id": "c5",
              "front": "Vé phụ",
              "back": "Rủi ro giả/lừa.",
              "hint": "Concert"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Phí ship tăng ngày lễ — giải thích hợp lý?",
              "choices": [
                "Random",
                "Cầu logistics cao",
                "Phạt em",
                "Không ship"
              ],
              "answer": 1,
              "feedbackCorrect": "Hình cung–cầu.",
              "feedbackWrong": "Cần minh bạch phụ phí.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Influencer khen giá tốt — hỏi?",
              "choices": [
                "Màu áo",
                "Có quảng cáo không",
                "Like",
                "Meme"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiên vị có thể.",
              "feedbackWrong": "Mẹo critical reading.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Checklist mua online gồm?",
              "choices": [
                "Chỉ ảnh",
                "Giá, phí, đánh giá, nhu cầu",
                "Bạn chọn",
                "Đếm like"
              ],
              "answer": 1,
              "feedbackCorrect": "Giảm bất ngờ.",
              "feedbackWrong": "Thiếu phí gây giận.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Vé phụ siêu rẻ — rủi ro?",
              "choices": [
                "Không có",
                "Giả/lừa",
                "Tặng quà",
                "Điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Giá quá ngọt đỏ.",
              "feedbackWrong": "Cần kênh chính thống.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "de-danh-va-cho",
      "title": "Để dành và chờ",
      "goal": "Biết tiết kiệm, kiên nhẫn và mục tiêu dài hạn.",
      "difficulty": 2,
      "durationMin": 11,
      "byLevel": {
        "1": {
          "hook": "Heo đất mập dần — Hương chờ xe đạp từng tuần một.",
          "story": "Hương muốn xe đạp mới nhưng chỉ có 30 nghìn tiêu vặt mỗi tuần. Bố gợi ý: gửi 20k, tiêu 10k — vài tháng sẽ đủ. Hương dán bảng tiến độ, mỗi Chủ nhật bỏ tiền và ghi số dư. Tuần lễ, bạn rủ ăn quà — Hương vẫn giữ phần gửi. Sticker hot làm Hương nhắc: xe dùng cả năm, sticker vui một tuần. Ngân hàng trường mô phỏng lãi nhỏ — chờ có thêm chút. Hai tháng sau đủ tiền, cả nhà chọn xe. Hương viết: để dành là trao quyền cho tương lai mình.",
          "explain": [
            "Tiết kiệm: giữ lại, không tiêu hết ngay.",
            "Mục tiêu rõ giúp chịu cám dỡ.",
            "Lãi nhỏ là thưởng kiên nhẫn (nếu có).",
            "Vay snack lặp dễ thiếu tuần sau."
          ],
          "examples": [
            "5k/ngày vào ống mua sách.",
            "Tiền Tết giữ mua áo khoác.",
            "Học trước, chơi sau."
          ],
          "watchOut": [
            "Đừng hứa gửi rồi lấy trộm giữa chừng.",
            "Chờ không có nghĩa mua kém — vẫn so giá."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-dd-l1-tf1",
              "prompt": "Để dành nghĩa là không bao giờ tiêu tiền.",
              "answer": false,
              "feedbackCorrect": "Vẫn tiêu phần kế hoạch.",
              "feedbackWrong": "Chia gửi và tiêu."
            },
            {
              "type": "scenario",
              "id": "econ-dd-l1-sc1",
              "prompt": "Sticker vs xe — nên?",
              "choices": [
                "Sticker ngay",
                "Ưu tiên xe dài hạn",
                "Bỏ cả hai",
                "Vay mua"
              ],
              "answer": 1,
              "feedbackCorrect": "Mục tiêu lớn.",
              "feedbackWrong": "Vui ngắn có thể sau."
            }
          ],
          "idea": "Để dành hôm nay để làm điều lớn hơn mai.",
          "tryToday": "Ghi mục tiêu nhỏ và số tiền gửi mỗi tuần.",
          "cards": [
            {
              "id": "c1",
              "front": "Tiết kiệm",
              "back": "Giữ không tiêu ngay.",
              "hint": "20/30k"
            },
            {
              "id": "c2",
              "front": "Mục tiêu",
              "back": "Thứ muốn đạt.",
              "hint": "Xe"
            },
            {
              "id": "c3",
              "front": "Kiên nhẫn",
              "back": "Chịu chờ không đổi ý liên tục.",
              "hint": "Hai tháng"
            },
            {
              "id": "c4",
              "front": "Cám dỗ",
              "back": "Thứ hấp dẫn ngắn hạn.",
              "hint": "Sticker"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hương giữ 20k mỗi tuần để?",
              "choices": [
                "Không thích tiền",
                "Mua xe",
                "Phạt",
                "Kẹo"
              ],
              "answer": 1,
              "feedbackCorrect": "Mục tiêu xe.",
              "feedbackWrong": "Chia rõ phần gửi.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vay snack hàng ngày — rủi ro?",
              "choices": [
                "Không",
                "Tuần sau thiếu",
                "Thưởng",
                "Xe free"
              ],
              "answer": 1,
              "feedbackCorrect": "Nợ nhỏ lặp.",
              "feedbackWrong": "Mất ngân sách sau.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Bảng tiến độ giúp?",
              "choices": [
                "In tiền",
                "Theo dõi cam kết",
                "Giảm giá xe",
                "Không chờ"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhìn tiến độ.",
              "feedbackWrong": "Không thay thời gian.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sale giữa chừng heo — em?",
              "choices": [
                "Vặn heo",
                "Nhắc mục tiêu",
                "Bỏ xe",
                "Giấu"
              ],
              "answer": 1,
              "feedbackCorrect": "Giữ kế hoạch.",
              "feedbackWrong": "Sale không phá mục tiêu.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Hương so sánh lãi suất trường và quà tức thì — học trade-off thời gian.",
          "story": "Thầy mô phỏng: gửi 100k ảo, lãi 1%/tháng vs mua quà ngay. Nhóm tính sau 6 tháng — lãi nhỏ nhưng thêm được phụ kiện xe. Hương thấy bạn vay liên tục không đủ quà sinh nhật. Cô dạy: mục tiêu SMART — đo được, có hạn. Hương đặt mốc 25% heo mỗi tháng trên bảng. Gia đình khuyên dự phòng 10k khẩn cấp trong heo. Hương học delayed gratification: chờ để đủ chất lượng. So giá xe khi đủ tiền — không mua vội hàng kém. Buổi học kết: chờ khó nhưng an toàn hơn vay. Hương dạy em gái bỏ xu mỗi ngày.",
          "explain": [
            "Lãi (dù nhỏ) thưởng kiên nhẫn — minh họa tăng trưởng.",
            "Mục tiêu đo được giữ cam kết.",
            "Quỹ khẩn cấp nhỏ tránh vay gấp.",
            "Đủ tiền vẫn so chất lượng."
          ],
          "examples": [
            "Heo đạt 50% — ăn mừng không tiêu hết.",
            "Chờ sale áo khoác mùa.",
            "Gửi tiền lì xì Tết."
          ],
          "watchOut": [
            "Hay đổi mục tiêu mỗi khi sale.",
            "Hay không dự phòng khẩn cấp."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-dd-l2-or1",
              "prompt": "Khi đủ 80% mục tiêu xe, nên:",
              "items": [
                "Mua xe kém",
                "Chờ thêm + so giá",
                "Vay nóng",
                "Bỏ mục tiêu"
              ],
              "correctOrder": [
                1,
                0,
                2,
                3
              ],
              "feedbackCorrect": "Hoàn tất đúng kế hoạch.",
              "feedbackWrong": "Vay phá tiết kiệm."
            },
            {
              "type": "truefalse",
              "id": "econ-dd-l2-tf1",
              "prompt": "Lãi suất mô phỏng lớp chứng minh in tiền vô hạn.",
              "answer": false,
              "feedbackCorrect": "Chỉ minh họa %.",
              "feedbackWrong": "Không phải ngân hàng thật."
            }
          ],
          "idea": "Chờ đủ và đúng chất thường đáng hơn vui tức thì.",
          "tryToday": "Vẽ bảng % hoàn thành mục tiêu tiết kiệm tháng này.",
          "cards": [
            {
              "id": "c1",
              "front": "Lãi",
              "back": "Phần thêm khi gửi lâu.",
              "hint": "1%/tháng mô phỏng"
            },
            {
              "id": "c2",
              "front": "Mục tiêu đo được",
              "back": "Có số và hạn.",
              "hint": "SMART"
            },
            {
              "id": "c3",
              "front": "Khẩn cấp",
              "back": "Quỹ nhỏ không đụng heo chính.",
              "hint": "10k"
            },
            {
              "id": "c4",
              "front": "Delayed gratification",
              "back": "Chờ để đủ hơn.",
              "hint": "Xe chất"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Lãi mô phỏng dạy?",
              "choices": [
                "Lười",
                "Kiên nhẫn có thêm chút",
                "Nợ",
                "Mua ngay"
              ],
              "answer": 1,
              "feedbackCorrect": "Tăng trưởng nhỏ.",
              "feedbackWrong": "Không magic.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vay liên tục sinh nhật — hệ quả?",
              "choices": [
                "Giàu",
                "Thiếu các tuần sau",
                "Xe",
                "Thưởng"
              ],
              "answer": 1,
              "feedbackCorrect": "Nợ nhỏ chồng.",
              "feedbackWrong": "Mất ổn định.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Đủ tiền xe nên?",
              "choices": [
                "Mua bất kỳ",
                "So chất lượng/giá",
                "Bỏ tiết kiệm",
                "Tặng hết"
              ],
              "answer": 1,
              "feedbackCorrect": "Chờ có ích.",
              "feedbackWrong": "Vội dễ hối.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn vặn heo sale — em?",
              "choices": [
                "Làm theo",
                "Nhắc mục tiêu dài",
                "Chê",
                "Mượn"
              ],
              "answer": 1,
              "feedbackCorrect": "Giữ cam kết.",
              "feedbackWrong": "Sale ngắn vs xe dài.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Quỹ khẩn cấp trong heo để?",
              "choices": [
                "Mua toy",
                "Tránh vay gấp",
                "Tăng lãi",
                "Khoe"
              ],
              "answer": 1,
              "feedbackCorrect": "An toàn ngân sách.",
              "feedbackWrong": "Tách ý chi khẩn.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Thuyết trình: tiết kiệm vs đầu tư rủi ro — phù hợp tuổi học sinh.",
          "story": "Lớp nghe podcast ngắn về lạm phát giá trị đồng tiền. Hương nhóm: gửi an toàn vs mua cổ phiếu game — rủi ro cao. Cô nhấn: với tuổi em, ưu tiên học kỹ năng + tiết kiệm mục tiêu. Thảo luận scam 'đầu tư chắc lãi' — đỏ với tiết kiệm chậm. Hương liên hệ heo đất vs app lừa 'nhân đôi tiền'. Kế hoạch: 70% mục tiêu xe, 20% học, 10% vui có kiểm soát. Phụ huynh ký cam kết giám sát tài khoản nếu có. Kết: chờ và học trước khi đụng đầu tư phức tạp. Hương viết blog nhỏ cho lớp về heo an toàn. Cả lớp hiểu tiết kiệm là nền trước mọi chuyện khôn hơn.",
          "explain": [
            "Lạm phát: tiền giữ lâu mua được ít hơn — vẫn cần kế hoạch.",
            "Rủi ro cao không cho ngân sách nhỏ tuổi.",
            "Scam hứa nhân đôi — đỏ tuyệt đối.",
            "Phân bổ % giúp cân mục tiêu."
          ],
          "examples": [
            "Giá kẹo tăng dần.",
            "App lừa lãi cao.",
            "Học kỹ năng thay cược app."
          ],
          "watchOut": [
            "Hay tin lãi 'chắc chắn' trên mạng.",
            "Hay bỏ heo vào rủi ro không hiểu."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-dd-l3-sc1",
              "prompt": "Bạn mời app 'nhân đôi tiền heo' — em?",
              "choices": [
                "Thử 10k",
                "Báo phụ huynh, không tham gia",
                "Rủ cả lớp",
                "Bỏ heo"
              ],
              "answer": 1,
              "feedbackCorrect": "Scam phổ biến.",
              "feedbackWrong": "Bảo vệ tiết kiệm."
            },
            {
              "type": "truefalse",
              "id": "econ-dd-l3-tf1",
              "prompt": "Ở tuổi em, học kỹ năng tiết kiệm quan trọng hơn đầu tư mạo hiểm.",
              "answer": true,
              "feedbackCorrect": "Nền tảng trước.",
              "feedbackWrong": "Rủi ro lớn sau này."
            }
          ],
          "idea": "Tiết kiệm an toàn + kỹ năng là đầu tư vào bản thân đầu tiên.",
          "tryToday": "Viết % phân bổ tiền lì xì (hoặc tiêu vặt) cho mục tiêu/học/vui.",
          "cards": [
            {
              "id": "c1",
              "front": "Lạm phát",
              "back": "Giá tăng, tiền mua ít hơn.",
              "hint": "Kẹo đắt dần"
            },
            {
              "id": "c2",
              "front": "Rủi ro",
              "back": "Có thể mất phần gốc.",
              "hint": "Cổ phiếu game"
            },
            {
              "id": "c3",
              "front": "Scam",
              "back": "Hứa lãi phi thực.",
              "hint": "Nhân đôi"
            },
            {
              "id": "c4",
              "front": "Phân bổ %",
              "back": "Chia mục tiêu rõ.",
              "hint": "70-20-10"
            },
            {
              "id": "c5",
              "front": "Nền tảng",
              "back": "Kỹ năng trước sản phẩm phức tạp.",
              "hint": "Heo an toàn"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "App nhân đôi tiền — xử lý?",
              "choices": [
                "Tham gia",
                "Báo người lớn",
                "Share",
                "Nộp bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Lừa đảo.",
              "feedbackWrong": "Bảo vệ tiết kiệm.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Lạm phát nghĩa là?",
              "choices": [
                "Tiền vô hạn",
                "Cùng tiền mua ít hơn",
                "Hết tiền",
                "Lãi"
              ],
              "answer": 1,
              "feedbackCorrect": "Giá tăng.",
              "feedbackWrong": "Cần mục tiêu.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tuổi em nên ưu tiên?",
              "choices": [
                "Đòn bẩy lớn",
                "Tiết kiệm + học kỹ năng",
                "Vay đầu tư",
                "Bỏ heo"
              ],
              "answer": 1,
              "feedbackCorrect": "Nền trước.",
              "feedbackWrong": "Rủi ro sau.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "70% heo cho xe — mục đích?",
              "choices": [
                "Ngẫu nhiên",
                "Phân bổ có chủ đích",
                "Phạt",
                "Không tiêu"
              ],
              "answer": 1,
              "feedbackCorrect": "Kế hoạch rõ.",
              "feedbackWrong": "Tránh loạn.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "ai-lam-viec-nao",
      "title": "Ai làm việc nào",
      "goal": "Hiểu phân công và lợi ích chuyên môn hóa.",
      "difficulty": 2,
      "durationMin": 9,
      "byLevel": {
        "1": {
          "hook": "Hội chợ lớp: chia quầy theo điểm mạnh — nhanh hơn ôm hết.",
          "story": "Lớp Nam có quầy bánh, game, trang trí. Đầu mỗi bạn làm hết một quầy — chậm và vất vả. Cô chia: nhóm vẽ trang trí, khéo tay làm bánh, nhanh tay game. Một tiếng sau mọi quầy gọn. Nam nhớ picnic: bố lái, mẹ nấu, Nam xếp ghế. Cô kể nông dân, thợ may, tài xế đổi sản phẩm với nhau. Nếu ai cũng làm y hệt — ít hàng hơn. Hội chợ thành công nhờ biết ai giỏi việc gì.",
          "explain": [
            "Phân công: mỗi người phần hợp kỹ năng.",
            "Chuyên môn hóa: làm nhanh, ít lỗi hơn solo.",
            "Sau khi phân công, trao đổi lại nếu ai đó thấy việc quá nặng.",
            "Chia trách nhiệm tránh trùng/bỏ sót."
          ],
          "examples": [
            "Nhóm học: tóm tắt, hỏi, kiểm tra.",
            "Anh rửa bát, em lau nhà.",
            "Xưởng và nông trại qua chợ."
          ],
          "watchOut": [
            "Chia không có nghĩa một người không làm.",
            "Đừng chỉ làm phần thích."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-al-l1-tf1",
              "prompt": "Chia việc là lười.",
              "answer": false,
              "feedbackCorrect": "Là hợp tác hiệu quả.",
              "feedbackWrong": "Làm nhiều hơn cùng nhau."
            },
            {
              "type": "scenario",
              "id": "econ-al-l1-sc1",
              "prompt": "Bạn ôm hết việc nổi — nên?",
              "choices": [
                "Khen",
                "Chia lại công bằng",
                "Bỏ hội",
                "Phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Tránh kiệt sức.",
              "feedbackWrong": "Cân tải."
            }
          ],
          "idea": "Chia theo điểm mạnh giúp nhóm có nhiều hơn solo.",
          "tryToday": "Ghi ai làm phần nào trong một việc nhóm hôm nay.",
          "cards": [
            {
              "id": "c1",
              "front": "Phân công",
              "back": "Chia việc từng người.",
              "hint": "Ba quầy"
            },
            {
              "id": "c2",
              "front": "Chuyên môn",
              "back": "Tập trung việc giỏi.",
              "hint": "Nhóm vẽ"
            },
            {
              "id": "c3",
              "front": "Hiệu quả",
              "back": "Nhiều hơn cùng thời gian.",
              "hint": "1 giờ gọn"
            },
            {
              "id": "c4",
              "front": "Hợp tác",
              "back": "Cùng mục tiêu.",
              "hint": "Picnic"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Sau chia nhóm hội chợ nhanh vì?",
              "choices": [
                "Ít người",
                "Đúng kỹ năng",
                "Không bán",
                "Cô làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Chuyên môn.",
              "feedbackWrong": "Cùng số người.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ai cũng tự may + trồng lúa?",
              "choices": [
                "Nhiều hàng",
                "Ít hàng, tốn thời gian",
                "Miễn phí",
                "Không trao đổi"
              ],
              "answer": 1,
              "feedbackCorrect": "Kém hiệu quả.",
              "feedbackWrong": "Cần chia việc.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Picnic chia lái/nấu — ví dụ?",
              "choices": [
                "Cạnh tranh",
                "Phân công nhóm",
                "Quảng cáo",
                "Tiết kiệm"
              ],
              "answer": 1,
              "feedbackCorrect": "Vai trong mục tiêu chung.",
              "feedbackWrong": "Không phải bán.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Một người không làm gì trong nhóm?",
              "choices": [
                "OK",
                "Nhắc trách nhiệm",
                "Khen",
                "Bỏ"
              ],
              "answer": 1,
              "feedbackCorrect": "Chia công bằng.",
              "feedbackWrong": "Mọi người có phần.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Dự án Khoa học xã hội: so sánh phân công trong gia đình và xưởng mini.",
          "story": "Nhóm nghiên cứu xưởng bánh nhỏ: người nhào, người nướng, người đóng gói. Mỗi bước chuyên sâu giảm lỗi hơn một người làm cả ba. So với gia đình: ai giỏi Excel chi tiêu, ai sửa đồ điện. Cô giới thiệu lợi thế so sánh — không phải ai cũng giỏi mọi việc. Thảo luận công bằng: chia theo sức, không phân biệt định kiến. Nhóm lập biểu công việc tuần lớp: trực nhật, báo cáo, IT. Một bạn muốn đổi vai để học kỹ năng mới — luân phiên hợp lý. Kết: phân công + luân phiên giữ nhóm khỏe. Nam trình bày poster 'ai làm việc nào trong thành phố'. Lớp hiểu xã hội hiện đại dựa trên chia việc và trao đổi.",
          "explain": [
            "Lợi thế so sánh: làm việc mình hiệu quả hơn.",
            "Chuỗi sản xuất nhiều bước.",
            "Công bằng: theo sức/kỹ năng, không phân biệt.",
            "Luân phiên học kỹ năng mới."
          ],
          "examples": [
            "Nhà máy ráp xe.",
            "Nhóm học chia slide.",
            "Cửa hàng gia đình chia ca."
          ],
          "watchOut": [
            "Hay gán việc theo giới cứng nhắc.",
            "Hay ôm việc vì thích nổi bật."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-al-l2-or1",
              "prompt": "Sắp bước chia nhóm báo cáo:",
              "items": [
                "Một người làm",
                "Theo kỹ năng + luân phiên",
                "Bốc thăm vô hạn",
                "Bỏ báo cáo"
              ],
              "correctOrder": [
                1,
                0,
                2,
                3
              ],
              "feedbackCorrect": "Công bằng có kỹ năng.",
              "feedbackWrong": "Một người kiệt sức."
            },
            {
              "type": "truefalse",
              "id": "econ-al-l2-tf1",
              "prompt": "Phân công có nghĩa không bao giờ học việc mới.",
              "answer": false,
              "feedbackCorrect": "Có thể luân phiên.",
              "feedbackWrong": "Đổi vai có chủ đích."
            }
          ],
          "idea": "Xã hội khỏe khi chia việc rõ và trao đổi công bằng.",
          "tryToday": "Vẽ sơ đồ ba vai trong một dự án nhóm tuần này.",
          "cards": [
            {
              "id": "c1",
              "front": "Lợi thế so sánh",
              "back": "Làm việc mình hiệu quả hơn.",
              "hint": "Nhào bột"
            },
            {
              "id": "c2",
              "front": "Chuỗi sản xuất",
              "back": "Nhiều bước liên tiếp.",
              "hint": "Bánh"
            },
            {
              "id": "c3",
              "front": "Luân phiên",
              "back": "Đổi vai học thêm.",
              "hint": "Trực nhật"
            },
            {
              "id": "c4",
              "front": "Công bằng lao động",
              "back": "Chia theo sức/kỹ năng.",
              "hint": "Không định kiến"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Xưởng chia nhào/nướng/đóng vì?",
              "choices": [
                "Trang trí",
                "Mỗi bước chuyên sâu",
                "Ít người",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Giảm lỗi.",
              "feedbackWrong": "Hiệu quả.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Lợi thế so sánh là?",
              "choices": [
                "Làm mọi việc",
                "Làm việc mình hơn người khác",
                "Không học",
                "Chỉ tiền"
              ],
              "answer": 1,
              "feedbackCorrect": "Không đa năng tuyệt đối.",
              "feedbackWrong": "Chuyên hóa.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Muốn học IT trong nhóm —?",
              "choices": [
                "Ôm hết",
                "Luân phiên có hướng dẫn",
                "Bỏ",
                "Phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi vai có kế hoạch.",
              "feedbackWrong": "Học thêm.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Gán việc theo định kiến giới —?",
              "choices": [
                "Tốt",
                "Thiếu công bằng",
                "Bắt buộc",
                "Nhanh"
              ],
              "answer": 1,
              "feedbackCorrect": "Theo năng lực.",
              "feedbackWrong": "Tránh stereotype.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Thành phố hiện đại dựa trên?",
              "choices": [
                "Chỉ nông nghiệp",
                "Chia việc + trao đổi",
                "Không ai làm",
                "Game"
              ],
              "answer": 1,
              "feedbackCorrect": "Phân công xã hội.",
              "feedbackWrong": "Liên kết bài.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Phản biện: phân công toàn cầu — ai làm gì trong chuỗi cung ứng điện thoại?",
          "story": "Lớp xem video ngắn chuỗi cung chip đến máy. Nhiều nước làm khâu khác — thiết kế, sản xuất, vận chuyển. Thảo luận đạo đức: lao động trẻ em, môi trường — không chỉ hiệu quả. Nam nhóm: phân công tốt nhưng cần quy tắc công bằng. Liên hệ mua đồ: giá rẻ có thể ẩn chi phí xã hội. Không giải pháp đơn giản — nhận thức đa góc. Em có thể: biết nguồn gốc, chọn nơi uy tín khi có thể. Dự án kết thúc: poster 'việc của em' trong chuỗi học tập. Cô nhấn: kinh tế gắn đạo đức và môi trường. Nam cam kết chia việc nhóm công bằng sau giờ học.",
          "explain": [
            "Chuỗi cung ứng: nhiều quốc gia/khâu.",
            "Hiệu quả không đủ — cần công bằng.",
            "Người mua có thể hỏi nguồn gốc.",
            "Phân công trong học tập cũng là kỹ năng đời."
          ],
          "examples": [
            "Quần áo may xong kiểm.",
            "Nông sản vận chuyển lạnh.",
            "App chia sẻ việc nhà."
          ],
          "watchOut": [
            "Hay nghĩ rẻ = chỉ tốt cho mình.",
            "Hay ôm việc nhóm vì thích chỉ huy."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-al-l3-sc1",
              "prompt": "Giá rẻ nhưng tin đồn bóc lột — em?",
              "choices": [
                "Mua nhiều",
                "Hỏi nguồn, cân đạo đức",
                "Im",
                "Share"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhận thức đa yếu tố.",
              "feedbackWrong": "Không chỉ giá."
            },
            {
              "type": "truefalse",
              "id": "econ-al-l3-tf1",
              "prompt": "Phân công quốc tế không liên quan học sinh.",
              "answer": false,
              "feedbackCorrect": "Là người tiêu mai sau.",
              "feedbackWrong": "Có liên hệ mua bán."
            }
          ],
          "idea": "Phân công lớn đặt câu hỏi công bằng — không chỉ nhanh.",
          "tryToday": "Liệt kê hai khâu trong chuỗi một món đồ em đang dùng.",
          "cards": [
            {
              "id": "c1",
              "front": "Chuỗi cung ứng",
              "back": "Nhiều bước/nơi.",
              "hint": "Điện thoại"
            },
            {
              "id": "c2",
              "front": "Chi phí ẩn",
              "back": "Lao động/môi trường.",
              "hint": "Giá rẻ"
            },
            {
              "id": "c3",
              "front": "Nguồn gốc",
              "back": "Biết hàng từ đâu.",
              "hint": "Nhãn"
            },
            {
              "id": "c4",
              "front": "Đạo đức kinh tế",
              "back": "Hiệu quả + công bằng.",
              "hint": "Poster"
            },
            {
              "id": "c5",
              "front": "Người tiêu",
              "back": "Quyết có thông tin.",
              "hint": "Em"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nhiều nước làm khâu khác — vì?",
              "choices": [
                "Ngẫu nhiên",
                "Phân công hiệu quả",
                "Không ship",
                "Chỉ game"
              ],
              "answer": 1,
              "feedbackCorrect": "Lợi thế so sánh.",
              "feedbackWrong": "Chuỗi toàn cầu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Giá rẻ có thể ẩn?",
              "choices": [
                "Không gì",
                "Chi phí xã hội/môi trường",
                "Điểm",
                "Màu"
              ],
              "answer": 1,
              "feedbackCorrect": "Đa yếu tố.",
              "feedbackWrong": "Cần hỏi.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Em có thể làm?",
              "choices": [
                "Sản xuất chip",
                "Hỏi nguồn khi mua",
                "Lái tàu",
                "In tiền"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhận thức tiêu dùng.",
              "feedbackWrong": "Việc nhỏ có ích.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhóm chỉ hiệu quả, bỏ công bằng —?",
              "choices": [
                "Bền vững",
                "Dễ mệt/tranh",
                "Thầy thích",
                "Miễn phí"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu cân bằng.",
              "feedbackWrong": "Đạo đức quan trọng.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "tien-tieu-vat-thong-minh",
      "title": "Tiền tiêu vặt thông minh",
      "goal": "Lập ngân sách tuần và ghi chép chi tiêu.",
      "difficulty": 3,
      "durationMin": 10,
      "byLevel": {
        "1": {
          "hook": "Phúc tiêu dồn đầu tuần — giữa tuần hết tiền trà sữa.",
          "story": "Phúc nhận 50k tiêu vặt, mua snack 25k + toy 20k còn 5k. Thứ Tư bạn rủ trà sữa — Phúc không đủ, ngượng. Mẹ ngồi chia 5 phần 10k mỗi ngày học. Phúc để 10k túi sáng, phần còn lại hộp không đụng. Cuối tuần còn 15k mua sách sale. Cô dạy ghi 3 dòng: ngày, việc, tiền. Phúc hỏi 'cần hay thích' trước khi mua. Tuần sau có kẹo nhưng không cạn ví giữa tuần.",
          "explain": [
            "Ngân sách: chia tổng theo ngày/mục.",
            "Chi dồn đầu tuần → thiếu sau.",
            "Ghi chép chi tiêu giúp nhìn ra thói quen đang tốn tiền.",
            "Cần vs thích trước khi trả."
          ],
          "examples": [
            "10k/ngày snack.",
            "Ghi photocopy 3k.",
            "Quỹ khẩn 10k cuối tuần."
          ],
          "watchOut": [
            "Đừng vay quên trả.",
            "Sale không trong kế hoạch vẫn rủi ro."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-tt-l1-tf1",
              "prompt": "Chia nhỏ tiền tuần giúp kiểm soát từng ngày.",
              "answer": true,
              "feedbackCorrect": "Giới hạn rõ.",
              "feedbackWrong": "Phúc làm vậy."
            },
            {
              "type": "scenario",
              "id": "econ-tt-l1-sc1",
              "prompt": "Trước mua đồ chơi quảng cáo nên hỏi?",
              "choices": [
                "Ai hot",
                "Cần hay chỉ thích",
                "Màu",
                "Ship"
              ],
              "answer": 1,
              "feedbackCorrect": "Lọc chi.",
              "feedbackWrong": "Tránh bốc đồng."
            }
          ],
          "idea": "Tiền có kế hoạch thì vừa vui vừa không khóc ví giữa tuần.",
          "tryToday": "Chia tiền/tiền giải trí còn tuần này thành phần nhỏ.",
          "cards": [
            {
              "id": "c1",
              "front": "Ngân sách",
              "back": "Kế hoạch trong giới hạn.",
              "hint": "50k/tuần"
            },
            {
              "id": "c2",
              "front": "Chia nhỏ",
              "back": "5×10k",
              "hint": "Mỗi ngày"
            },
            {
              "id": "c3",
              "front": "Ghi chép",
              "back": "Ngày–việc–tiền",
              "hint": "3 dòng"
            },
            {
              "id": "c4",
              "front": "Cần vs thích",
              "back": "Lọc trước mua.",
              "hint": "Hỏi Phúc"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hết tiền giữa tuần vì?",
              "choices": [
                "Mẹ cấm",
                "Tiêu dồn đầu",
                "Mất ví",
                "Nghỉ học"
              ],
              "answer": 1,
              "feedbackCorrect": "Chi không đều.",
              "feedbackWrong": "Cách chi.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ghi chép giúp?",
              "choices": [
                "In tiền",
                "Thấy tiền đi đâu",
                "Giảm giá",
                "Không chia"
              ],
              "answer": 1,
              "feedbackCorrect": "Thói quen.",
              "feedbackWrong": "Nhìn lại.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Quỹ cuối tuần còn 15k — dùng?",
              "choices": [
                "Hết sớm",
                "Mua sách đã lên kế hoạch",
                "Vay",
                "Mất"
              ],
              "answer": 1,
              "feedbackCorrect": "Mục tiêu có chủ đích.",
              "feedbackWrong": "Sale có kế hoạch.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn rủ vượt 10k/ngày — em?",
              "choices": [
                "Theo",
                "Giữ giới hạn đã chia",
                "Giấu",
                "Mượn"
              ],
              "answer": 1,
              "feedbackCorrect": "Tự quản.",
              "feedbackWrong": "Ngân sách là luật mình đặt.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Phúc lập bảng thu–chi và quỹ khẩn cấp mini.",
          "story": "Giờ Đạo đức kinh tế: mỗi em vẽ bảng thu–chi tuần. Thu: tiêu vặt + quà lẻ; chi: ăn, học, tiết kiệm, vui. Phúc đặt trần 30% cho vui, không dưới 20% tiết kiệm. Mô phỏng 'mưa' — chi phí photocopy bất ngờ 5k từ quỹ khẩn. Cô so sánh hai bạn: ghi chép vs không ghi — ai bớt hối. Phúc thử envelope method: mỗi phong nhãn một mục. Thảo luận: uy tín với bạn khi vay — phải trả đúng hẹn. Ứng dụng: không mua vì FOMO nhóm chat. Phúc review cuối tuần trên bảng. Mẹ khen vì Phúc tự đề xuất giảm snack nếu muốn sách.",
          "explain": [
            "Bảng thu–chi nhìn toàn cảnh.",
            "Để một quỹ khẩn cấp nhỏ giúp tránh phải vay khi gấp.",
            "Đặt trần phần trăm cho từng mục để khỏi vượt ngân sách.",
            "Uy tín vay bạn quan trọng."
          ],
          "examples": [
            "Envelope 4 phong.",
            "Khẩn cấp 10k.",
            "FOMO mua theo group."
          ],
          "watchOut": [
            "Hay bỏ quỹ khẩn.",
            "Hay vay không hẹn trả."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-tt-l2-or1",
              "prompt": "Khi photocopy bất ngờ 5k:",
              "items": [
                "Vượt ngân sách vui",
                "Lấy quỹ khẩn",
                "Vay không trả",
                "Bỏ học"
              ],
              "correctOrder": [
                1,
                0,
                2,
                3
              ],
              "feedbackCorrect": "Khẩn đúng mục đích.",
              "feedbackWrong": "Vay mất uy tín."
            },
            {
              "type": "truefalse",
              "id": "econ-tt-l2-tf1",
              "prompt": "FOMO là lý do kinh tế hợp lệ vượt ngân sách.",
              "answer": false,
              "feedbackCorrect": "Cảm xúc không thay kế hoạch.",
              "feedbackWrong": "Hỏi cần/thích."
            }
          ],
          "idea": "Ngân sách sống được khi có quỹ khẩn và trần rõ.",
          "tryToday": "Vẽ bảng thu–chi tuần và đánh dấu quỹ khẩn.",
          "cards": [
            {
              "id": "c1",
              "front": "Thu–chi",
              "back": "Dòng tiền vào/ra.",
              "hint": "Bảng"
            },
            {
              "id": "c2",
              "front": "Trần %",
              "back": "Giới hạn từng mục.",
              "hint": "30% vui"
            },
            {
              "id": "c3",
              "front": "Quỹ khẩn",
              "back": "Chi bất ngờ có chỗ.",
              "hint": "Photocopy"
            },
            {
              "id": "c4",
              "front": "FOMO",
              "back": "Sợ bỏ lỡ — dễ chi quá.",
              "hint": "Group chat"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Quỹ khẩn dùng khi?",
              "choices": [
                "Mua toy",
                "Chi bất ngờ cần",
                "Tặng hết",
                "Show off"
              ],
              "answer": 1,
              "feedbackCorrect": "Photocopy đột xuất.",
              "feedbackWrong": "Không tiêu vui.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vay bạn không trả — mất?",
              "choices": [
                "Tiền",
                "Uy tín",
                "Điểm",
                "Màu ví"
              ],
              "answer": 1,
              "feedbackCorrect": "Quan hệ.",
              "feedbackWrong": "Uy tín > một snack.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Trần 30% vui giúp?",
              "choices": [
                "Tăng tiền",
                "Không tràn sang tiết kiệm",
                "Cấm vui",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "Cân bảng.",
              "feedbackWrong": "Bảo vệ mục tiêu.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Group khen mua đồ hot — em?",
              "choices": [
                "Theo ngay",
                "Đối chiếu ngân sách",
                "Vay",
                "Khoe"
              ],
              "answer": 1,
              "feedbackCorrect": "FOMO check.",
              "feedbackWrong": "Kế hoạch trước.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Ghi chép vs không ghi?",
              "choices": [
                "Giống nhau",
                "Ghi dễ sửa thói quen",
                "Ghi in tiền",
                "Không cần"
              ],
              "answer": 1,
              "feedbackCorrect": "Phúc thấy rõ.",
              "feedbackWrong": "Dữ liệu chi.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Hội thảo mini: tiêu vặt vs tiết kiệm môi trường — ngân sách xanh.",
          "story": "Lớp tính chi phí túi nilon vs túi vải dài hạn. Phúc nhóm: mua chai nước liên tục vs bình tái sử dụng. Kết luận: đầu tư bình đắt hơn một lần nhưng rẻ hơn sau vài tuần. Liên hệ ngân sách: chi trước cho chất lượng giảm chi lặp. Thảo luận marketing 'xanh giả' — so nhãn thật. Phúc đặt mục tiêu 10% ngân sách 'xanh' có kế hoạch. Không moralize nghèo — chọn trong khả năng. Cô nhấn: tiền thông minh gắn hành vi bền vững khi phù hợp. Presentation Phúc: bảng hoàn vốn bình nước. Lớp cam kết một thay đổi chi nhỏ tháng này.",
          "explain": [
            "Chi phí dài hạn vs ngắn hạn.",
            "Hoàn vốn: sau X tuần tiết kiệm dần.",
            "Nhãn xanh giả có thể đánh lừa — hãy đọc kỹ thông tin sản phẩm.",
            "Ngân sách phản ánh giá trị cá nhân."
          ],
          "examples": [
            "Bình nước vs chai.",
            "Túi vải.",
            "Xe bus thay grab từng ngày."
          ],
          "watchOut": [
            "Hay mua xanh để khoe không dùng.",
            "Hay phán xét bạn nghèo hơn."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-tt-l3-sc1",
              "prompt": "Bình 80k, chai 5k/ngày — sau 20 ngày?",
              "choices": [
                "Lỗ",
                "Bình rẻ hơn nếu dùng đủ",
                "Bằng nhau luôn",
                "Không tính"
              ],
              "answer": 1,
              "feedbackCorrect": "Hoàn vốn.",
              "feedbackWrong": "Toán ngân sách dài."
            },
            {
              "type": "truefalse",
              "id": "econ-tt-l3-tf1",
              "prompt": "Ngân sách xanh bắt buộc mọi người mua đồ đắt.",
              "answer": false,
              "feedbackCorrect": "Chọn trong khả năng.",
              "feedbackWrong": "Không moralize."
            }
          ],
          "idea": "Tiền thông minh nhìn cả tháng, không chỉ một ly trà sữa.",
          "tryToday": "Tính hoàn vốn một món 'đắt hơn lần đầu' em đang cân nhắc.",
          "cards": [
            {
              "id": "c1",
              "front": "Hoàn vốn",
              "back": "Thời điểm lợi vốn.",
              "hint": "20 ngày bình"
            },
            {
              "id": "c2",
              "front": "Chi lặp",
              "back": "Mua nhỏ nhiều lần.",
              "hint": "Chai 5k"
            },
            {
              "id": "c3",
              "front": "Xanh giả",
              "back": "Quảng cáo không đúng.",
              "hint": "Đọc nhãn"
            },
            {
              "id": "c4",
              "front": "Giá trị",
              "back": "Điều em ưu tiên trong ngân sách.",
              "hint": "10% xanh"
            },
            {
              "id": "c5",
              "front": "Dài hạn",
              "back": "Kế hoạch nhiều tuần.",
              "hint": "Túi vải"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Chai 5k × 20 ngày so bình 80k?",
              "choices": [
                "Chai rẻ hơn",
                "Bình rẻ hơn nếu dùng đủ",
                "Không so",
                "Miễn phí"
              ],
              "answer": 1,
              "feedbackCorrect": "100k vs 80k.",
              "feedbackWrong": "Hoàn vốn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ngân sách xanh trong khả năng nghĩa?",
              "choices": [
                "Mua đắt bắt buộc",
                "Chọn phù hợp túi",
                "Bỏ tiêu",
                "Vay"
              ],
              "answer": 1,
              "feedbackCorrect": "Không phán xét.",
              "feedbackWrong": "Cá nhân hóa.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Marketing xanh giả — làm?",
              "choices": [
                "Tin logo lá",
                "Đọc nhãn/so sánh",
                "Share",
                "Mua ngay"
              ],
              "answer": 1,
              "feedbackCorrect": "Critical.",
              "feedbackWrong": "Nhãn thật.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn không đủ tiền bình — em?",
              "choices": [
                "Chế",
                "Chia sẻ cách tính, không khoe",
                "Bắt mua",
                "Im"
              ],
              "answer": 1,
              "feedbackCorrect": "Tôn trọng.",
              "feedbackWrong": "Không moralize.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "quang-cao-vs-nhu-cau",
      "title": "Quảng cáo vs nhu cầu",
      "goal": "Phân biệt marketing và nhu cầu thật.",
      "difficulty": 3,
      "durationMin": 11,
      "byLevel": {
        "1": {
          "hook": "Poster robot 'giảm 30%' — Trang nhận ra robot nhà vẫn chạy tốt.",
          "story": "Trang thấy poster đồ chơi 'chỉ hôm nay'. Muốn mua vì sợ hết dù robot cũ vẫn ổn. Mẹ hỏi: cần robot mới để làm gì cụ thể? Trang im — chỉ thấy poster đẹp. Cô dạy quảng cáo trả tiền để em chú ý, không vì em thiếu. Nhu cầu thật: giày thể dục chật. Trang lên kế hoạch giày, bỏ flash robot. Video influencer 'link mô tả' — nhớ là quảng cáo. Cuối tuần mua giày đúng size, không hối robot.",
          "explain": [
            "Quảng cáo bán, không liệt kê nhu cầu em.",
            "Giảm giá có hạn thường tạo cảm giác phải mua vội.",
            "Phân biệt thứ thật sự cần với thứ chỉ muốn thêm.",
            "Hỏi 'không mua thì tuần này khó gì?'"
          ],
          "examples": [
            "Poster kẹo cổng trường.",
            "App sale đêm.",
            "Giày chật vs robot 2."
          ],
          "watchOut": [
            "Đừng tin 'miễn phí' không đọc phí ship.",
            "Influencer thích ≠ hợp em."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-qc-l1-tf1",
              "prompt": "Poster 'mua ngay' chủ yếu để thu hút mua.",
              "answer": true,
              "feedbackCorrect": "Mục tiêu bán.",
              "feedbackWrong": "Không báo khách quan."
            },
            {
              "type": "scenario",
              "id": "econ-qc-l1-sc1",
              "prompt": "Trang ưu tiên giày vì?",
              "choices": [
                "Sale ít",
                "Nhu cầu chật chân",
                "Robot hỏng",
                "Bạn ghét"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần thật.",
              "feedbackWrong": "Robot còn chạy."
            }
          ],
          "idea": "Quảng cáo nói mua; nhu cầu hỏi em có thiếu không.",
          "tryToday": "Gặp một quảng cáo hôm nay — viết nhu cầu thật có khớp không.",
          "cards": [
            {
              "id": "c1",
              "front": "Quảng cáo",
              "back": "Thu hút mua.",
              "hint": "Giảm 30%"
            },
            {
              "id": "c2",
              "front": "Nhu cầu",
              "back": "Vấn đề cần giải.",
              "hint": "Giày chật"
            },
            {
              "id": "c3",
              "front": "Khẩn cấp giả",
              "back": "Đồng hồ đếm vội.",
              "hint": "Flash"
            },
            {
              "id": "c4",
              "front": "Influencer",
              "back": "Quảng bá có trả phí.",
              "hint": "Link mô tả"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Flash sale gây?",
              "choices": [
                "Giảm nhu cầu",
                "Cảm giác gấp",
                "Điểm",
                "Miễn học"
              ],
              "answer": 1,
              "feedbackCorrect": "Áp lực thời gian.",
              "feedbackWrong": "Chiến thuật.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Câu lọc hay?",
              "choices": [
                "Ai mua nhiều",
                "Không mua thì khó gì",
                "Màu đẹp",
                "Có ship"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm nhu cầu.",
              "feedbackWrong": "Mẹ hỏi Trang.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Robot cũ chạy tốt — poster mới?",
              "choices": [
                "Bắt buộc mua",
                "Muốn thêm, chưa cần",
                "Hỏng",
                "Miễn phí"
              ],
              "answer": 1,
              "feedbackCorrect": "Muốn ≠ cần.",
              "feedbackWrong": "Quảng cáo kích thích.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn rủ flash sale đêm — em?",
              "choices": [
                "Mua ngay",
                "So với kế hoạch đã có",
                "Vay",
                "Share"
              ],
              "answer": 1,
              "feedbackCorrect": "Kế hoạch trước sale.",
              "feedbackWrong": "Ngủ thiếu + chi.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Trang lập thẻ 'quảng cáo → nhu cầu → kế hoạch' cho một tuần.",
          "story": "Mỗi em cắt 3 quảng cáo tuần: app, ngoài đường, livestream. Ghi: họ nói gì, em cần gì thật, có khớp không. Một livestream 'miễn phí' có phí ship 40k — phát hiện chữ nhỏ. Thảo luận dark pattern: nút to 'mua', nhỏ 'bỏ qua'. Trang đặt quy tắc 24h: thấy thích chờ một ngày rồi mới quyết. So kế hoạch giày với robot sale — chọn giày. Cô liên hệ kinh tế hành vi: mặc định dễ bốc đồng. Trang dạy em: đọc to khẩu 'cần hay muốn'. Cuối tuần ít hối hơn nhờ thẻ. Nhóm trình bày một dark pattern tìm được.",
          "explain": [
            "Dark pattern: thiết kế ép click.",
            "Quy tắc 24h giảm bốc đồng.",
            "Chữ nhỏ phí ship quan trọng.",
            "Thẻ 3 cột liên kết marketing–ngân sách."
          ],
          "examples": [
            "Nút đăng ký to.",
            "Trial tự trừ tiền.",
            "Bundle không cần."
          ],
          "watchOut": [
            "Hay bỏ qua chữ nhỏ.",
            "Hay mua vì stream vui."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-qc-l2-or1",
              "prompt": "Thấy sale thích, nên:",
              "items": [
                "Mua ngay",
                "Chờ 24h + đối kế hoạch",
                "Vay",
                "Share 10 người"
              ],
              "correctOrder": [
                1,
                0,
                2,
                3
              ],
              "feedbackCorrect": "Giảm bốc đồng.",
              "feedbackWrong": "24h rule."
            },
            {
              "type": "truefalse",
              "id": "econ-qc-l2-tf1",
              "prompt": "'Miễn phí' luôn nghĩa là không trả gì.",
              "answer": false,
              "feedbackCorrect": "Có thể phí ship/đăng ký.",
              "feedbackWrong": "Đọc điều khoản."
            }
          ],
          "idea": "Chậm một ngày thường rẻ hơn vội một phút.",
          "tryToday": "Làm thẻ 3 cột cho một quảng cáo em thấy tuần này.",
          "cards": [
            {
              "id": "c1",
              "front": "Dark pattern",
              "back": "UI ép mua.",
              "hint": "Nút to"
            },
            {
              "id": "c2",
              "front": "24h rule",
              "back": "Chờ trước quyết.",
              "hint": "Trang"
            },
            {
              "id": "c3",
              "front": "Chữ nhỏ",
              "back": "Phí ẩn.",
              "hint": "Ship 40k"
            },
            {
              "id": "c4",
              "front": "Khớp nhu cầu",
              "back": "QC vs việc thật.",
              "hint": "Thẻ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Live 'miễn phí' + ship 40k — bài học?",
              "choices": [
                "Luôn rẻ",
                "Đọc phụ phí",
                "Bỏ mạng",
                "Like"
              ],
              "answer": 1,
              "feedbackCorrect": "Tổng chi.",
              "feedbackWrong": "Không chỉ headline.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "24h rule giúp?",
              "choices": [
                "Tăng giá",
                "Giảm mua bốc đồng",
                "Cấm mua",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "Hành vi.",
              "feedbackWrong": "Thời gian suy.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Nút 'mua' to, 'bỏ' nhỏ —?",
              "choices": [
                "Ngẫu nhiên",
                "Dark pattern",
                "Lỗi",
                "Thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiết kế ép.",
              "feedbackWrong": "Nhận diện.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn chê em 'nhạt' vì không flash mua — em?",
              "choices": [
                "Mua chứng minh",
                "Giữ kế hoạch, giải thích",
                "Chế",
                "Vay"
              ],
              "answer": 1,
              "feedbackCorrect": "Tự chủ.",
              "feedbackWrong": "Ngân sách > face.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Thẻ QC–nhu cầu–kế hoạch liên?",
              "choices": [
                "Không",
                "Marketing + kinh tế cá nhân",
                "Chỉ vẽ",
                "Toán"
              ],
              "answer": 1,
              "feedbackCorrect": "Tích hợp.",
              "feedbackWrong": "Trang học.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Seminar: quảng cáo ảnh hưởng tiêu dùng xanh và tiêu dùng lối xác?",
          "story": "Lớp đọc case study ngắn tiêu dùng quá mức fast fashion. Quảng cáo tạo nhu cầu mới cho áo 'hot tuần'. Trang nhóm: tiêu dùng bền vững vs FOMO — không đạo đức giả. Phân tích ad targeting: app biết em thích gì — càng phải có kế hoạch. Đề xuất chính sách gia đình: list mua trước Tết. Liên hệ macro: cầu nhân tạo từ QC. Trang thuyết trình slide '3 câu hỏi trước checkout'. Kết: em không cấm QC nhưng có khiên critical + ngân sách. Phụ huynh tham gia Q&A 10 phút. Lớp cam kết một quy tắc checkout chung.",
          "explain": [
            "QC có thể tạo cầu mới không có trước.",
            "Targeting mạnh hơn — cần list mua.",
            "Fast fashion ↔ môi trường.",
            "Tiêu dùng có ý thức ≠ kiêu ngạo."
          ],
          "examples": [
            "Săn sale áo không mặc.",
            "Thuê quần áo dạ hội.",
            "Sửa đồ thay mua."
          ],
          "watchOut": [
            "Hay shame bạn nghèo.",
            "Hay mua xanh để story."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-qc-l3-sc1",
              "prompt": "App gợi ý 20 áo vì em xem nhiều — checkout?",
              "choices": [
                "Hết thả",
                "Đối list mua trước",
                "Vay",
                "Share"
              ],
              "answer": 1,
              "feedbackCorrect": "Targeting + kế hoạch.",
              "feedbackWrong": "List là khiên."
            },
            {
              "type": "truefalse",
              "id": "econ-qc-l3-tf1",
              "prompt": "Quảng cáo chỉ thông báo, không tạo mong muốn mới.",
              "answer": false,
              "feedbackCorrect": "Có thể tạo cầu.",
              "feedbackWrong": "Kinh tế marketing."
            }
          ],
          "idea": "Biết QC tạo cầu giúp em giữ ngân sách và giá trị.",
          "tryToday": "Soạn list mua tháng tới — chỉ checkout nếu khớp list.",
          "cards": [
            {
              "id": "c1",
              "front": "Cầu nhân tạo",
              "back": "QC gợi mong muốn mới.",
              "hint": "Hot tuần"
            },
            {
              "id": "c2",
              "front": "Targeting",
              "back": "QC theo sở thích.",
              "hint": "App gợi ý"
            },
            {
              "id": "c3",
              "front": "List mua",
              "back": "Kế hoạch trước checkout.",
              "hint": "Tết"
            },
            {
              "id": "c4",
              "front": "Fast fashion",
              "back": "Mua nhiều, bỏ nhanh.",
              "hint": "Môi trường"
            },
            {
              "id": "c5",
              "front": "Checkout shield",
              "back": "3 câu hỏi trước trả.",
              "hint": "Seminar"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "QC fast fashion có thể?",
              "choices": [
                "Giảm mua",
                "Tạo FOMO áo mới",
                "Tặng tiền",
                "Học bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Cầu nhân tạo.",
              "feedbackWrong": "Hot tuần.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Targeting mạnh — phòng?",
              "choices": [
                "Tắt mắt",
                "List mua + ngân sách",
                "Mua hết",
                "Share OTP"
              ],
              "answer": 1,
              "feedbackCorrect": "Khiên.",
              "feedbackWrong": "Kế hoạch.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tiêu dùng có ý thức là?",
              "choices": [
                "Không mua gì",
                "Mua theo nhu cầu/giá trị",
                "Chê bạn",
                "Vay"
              ],
              "answer": 1,
              "feedbackCorrect": "Chủ đích.",
              "feedbackWrong": "Không shame.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Checkout 20 áo gợi ý — bước đầu?",
              "choices": [
                "Trả hết",
                "Mở list mua",
                "Đổi app",
                "Livestream"
              ],
              "answer": 1,
              "feedbackCorrect": "So list.",
              "feedbackWrong": "Targeting đánh vào thích.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "chia-se-cong-bang",
      "title": "Chia sẻ/công bằng",
      "goal": "Phân biệt chia đều và chia công bằng theo nhu cầu.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Học nhóm: Hà ốm cần thêm sữa — chia đều chưa đủ công bằng.",
          "story": "Bốn bạn có một hộp bánh và hai ly sữa. Ban đầu chia mỗi người nửa ly cho đều. Linh nhắc Hà ốm cần bù sữa; bánh vẫn chia bốn. Hà uống một ly, ly còn lại chia nhóm. Hà hứa mang quà nhỏ tuần sau. Giám thị xếp lịch sân thay tranh chen. Cô nói chia sẻ cần luật chung + nghe nhu cầu. Nhóm không cãi vì hiểu lý do.",
          "explain": [
            "Chia đều: phần bằng nhau.",
            "Công bằng: nhu cầu + luật chung.",
            "Nói rõ cách chia trước khi bắt đầu dùng chung.",
            "Nhường có chừng, không ai hy sinh mãi."
          ],
          "examples": [
            "Lịch sân bóng.",
            "Anh nhường kem em ốm.",
            "Máy in theo thứ tự nộp."
          ],
          "watchOut": [
            "Đừng nhầm ai gầm to được hơn.",
            "Đừng nhường hết rồi im."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "econ-cs-l1-tf1",
              "prompt": "Chia đều luôn là công bằng nhất.",
              "answer": false,
              "feedbackCorrect": "Đôi khi cần xét nhu cầu.",
              "feedbackWrong": "Hà cần sữa hơn."
            },
            {
              "type": "scenario",
              "id": "econ-cs-l1-sc1",
              "prompt": "Hà được thêm sữa vì?",
              "choices": [
                "Thích uống",
                "Nhu cầu sức khỏe",
                "Thắng cãi",
                "Không thích bánh"
              ],
              "answer": 1,
              "feedbackCorrect": "Công bằng theo nhu cầu.",
              "feedbackWrong": "Không sở thích."
            }
          ],
          "idea": "Công bằng = quy tắc rõ + quan tâm nhu cầu, không chỉ cắt đôi.",
          "tryToday": "Khi chia đồ chung, hỏi: chia đều hay theo nhu cầu?",
          "cards": [
            {
              "id": "c1",
              "front": "Chia đều",
              "back": "Mỗi người bằng nhau.",
              "hint": "Bánh 4 phần"
            },
            {
              "id": "c2",
              "front": "Công bằng",
              "back": "Xét nhu cầu + luật.",
              "hint": "Hà sữa"
            },
            {
              "id": "c3",
              "front": "Thỏa thuận",
              "back": "Quy tắc trước.",
              "hint": "Lịch sân"
            },
            {
              "id": "c4",
              "front": "Đền bù",
              "back": "Trả sau khi được giúp.",
              "hint": "Quà tuần sau"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Chia đều vs công bằng?",
              "choices": [
                "Giống hệt",
                "Công bằng xét hoàn cảnh",
                "Chia đều luôn tốt",
                "Không liên quan"
              ],
              "answer": 1,
              "feedbackCorrect": "Linh nhắc Hà.",
              "feedbackWrong": "Khác nhau.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Xếp lịch sân là?",
              "choices": [
                "Thiên vị",
                "Luật chung",
                "Bỏ đá",
                "Chỉ người lớn"
              ],
              "answer": 1,
              "feedbackCorrect": "Quy tắc mọi người.",
              "feedbackWrong": "Giám thị.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Thấy chia bất công nên?",
              "choices": [
                "Im mãi",
                "Nói + đề xuất",
                "Lấy hết",
                "Bỏ nhóm"
              ],
              "answer": 1,
              "feedbackCorrect": "Phản hồi.",
              "feedbackWrong": "Xây luật.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn giận ít sữa được giải thích —?",
              "choices": [
                "La thêm",
                "Nghe lý do, chọn bánh bù",
                "Bỏ",
                "Đánh"
              ],
              "answer": 1,
              "feedbackCorrect": "Cân cảm giác.",
              "feedbackWrong": "Nhóm 8.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Linh thiết kế 'hợp đồng chia' cho quỹ lớp và đồ dùng chung.",
          "story": "Lớp góp quỹ mua dụng cụ — tranh ai được mượn trước. Linh đề xuất hợp đồng: mượn–trả, phạt nhẹ trễ, ưu tiên dự án chung. So sánh chia đều tiền góp vs góp theo khả năng (tự nguyện). Cô giới thiệu progressive: người có thể góp nhiều hơn không bắt buộc. Thử nghiệm một tuần — ít tranh hơn. Liên hệ thuế đơn giản: ai dùng dịch vụ chung đóng góp. Linh ghi nguyên tắc: minh bạch sổ quỹ. Một bạn trễ trả máy — áp dụng phạt đã thoả thuận, không cãi. Quỹ mua thêm pin dự phòng cho cả lớp. Buổi học: chia công bằng cần luật + tin tưởng.",
          "explain": [
            "Hợp đồng nhóm giảm hiểu nhầm.",
            "Sổ quỹ minh bạch giúp cả nhóm tin cách chia tiền.",
            "Góp theo khả năng (tự nguyện).",
            "Phạt nhẹ đã thoả thuận ≠ trừng phạt oan."
          ],
          "examples": [
            "Mượn sách thư viện lớp.",
            "Quỹ tiệc sinh nhật chung.",
            "Xe đạp share trong khu."
          ],
          "watchOut": [
            "Hay giấu biên lai quỹ.",
            "Hay phạt nặng không báo trước."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "econ-cs-l2-or1",
              "prompt": "Thiết kế quỹ lớp nên có:",
              "items": [
                "Giấu sổ",
                "Hợp đồng + sổ công khai",
                "Ai la to giữ",
                "Không quỹ"
              ],
              "correctOrder": [
                1,
                0,
                2,
                3
              ],
              "feedbackCorrect": "Minh bạch.",
              "feedbackWrong": "Tin tưởng."
            },
            {
              "type": "truefalse",
              "id": "econ-cs-l2-tf1",
              "prompt": "Công bằng nghĩa là mọi người góp đúng một số tiền.",
              "answer": false,
              "feedbackCorrect": "Có thể góp theo khả năng.",
              "feedbackWrong": "Tự nguyện + minh bạch."
            }
          ],
          "idea": "Luật rõ + sổ mở là nền chia công bằng trong nhóm.",
          "tryToday": "Viết 3 dòng hợp đồng chia đồ/tiền cho nhóm em.",
          "cards": [
            {
              "id": "c1",
              "front": "Hợp đồng nhóm",
              "back": "Quy tắc mượn–trả.",
              "hint": "Linh"
            },
            {
              "id": "c2",
              "front": "Minh bạch quỹ",
              "back": "Sổ công khai.",
              "hint": "Biên lai"
            },
            {
              "id": "c3",
              "front": "Góp theo khả năng",
              "back": "Không ép bằng nhau.",
              "hint": "Tự nguyện"
            },
            {
              "id": "c4",
              "front": "Phạt thoả thuận",
              "back": "Trễ trả có quy tắc.",
              "hint": "Máy mượn"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Sổ quỹ công khai giúp?",
              "choices": [
                "Chôm",
                "Tin và giảm tranh",
                "Tăng giá",
                "Phạt oan"
              ],
              "answer": 1,
              "feedbackCorrect": "Accountability.",
              "feedbackWrong": "Minh bạch.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Phạt trễ đã bàn — mục đích?",
              "choices": [
                "Trừng phạt oan",
                "Nhắc trách nhiệm",
                "Thu tiền thầy",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Cam kết.",
              "feedbackWrong": "Đã thoả thuận.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Góp theo khả năng cần?",
              "choices": [
                "Ép bằng nhau",
                "Tự nguyện + minh bạch",
                "Giấu",
                "La"
              ],
              "answer": 1,
              "feedbackCorrect": "Không shame.",
              "feedbackWrong": "Progressive.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn không ký hợp đồng vẫn mượn — em?",
              "choices": [
                "Cho luôn",
                "Nhắc quy tắc chung",
                "Đánh",
                "Mất máy"
              ],
              "answer": 1,
              "feedbackCorrect": "Luật bảo vệ cả nhóm.",
              "feedbackWrong": "Công bằng.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Thuế đơn giản trong bài gợi ý?",
              "choices": [
                "Trộm",
                "Đóng góp dịch vụ chung",
                "Chỉ người giàu",
                "Game"
              ],
              "answer": 1,
              "feedbackCorrect": "Liên hệ macro nhẹ.",
              "feedbackWrong": "Chia chi phí chung.",
              "kind": "understand"
            }
          ]
        },
        "3": {
          "hook": "Hội thảo: công bằng phân phối trong game thiết kế và đời thật.",
          "story": "Lớp chơi game tài nguyên giả lập — ban đầu chia đều, sau có sự kiện bão. Một tổ mất kho — thảo luận chia lại có hỗ trợ. Không có đáp án một — cần nguyên tắc: tối thiểu sống còn, đóng góp lại sau. Liên hệ thực tế: cứu trợ, học bổng, thuế progressive. Linh nhóm phản biện chia đều khi khởi điểm khác nhau. Đạo đức: công bằng không đồng nghĩa giống hệt. Kết thúc: mỗi em một nguyên tắc chia em tin. Áp dụng gia đình: chia việc nhà theo sức tuổi. Cô nhắc lắng nghe người yếu thế hơn trong nhóm nhỏ. Lớp viết manifesto chia sẻ 5 dòng.",
          "explain": [
            "Khởi điểm khác — chia đều có thể thiếu công bằng.",
            "Cứu trợ: nguyên tắc tối thiểu.",
            "Trò chơi mô phỏng giúp luyện kỹ năng đàm phán công bằng.",
            "Gia đình: sức tuổi khác việc khác."
          ],
          "examples": [
            "Học bổng theo hoàn cảnh.",
            "Chia việc nhà.",
            "Quỹ lớp hỗ trợ bạn ốm."
          ],
          "watchOut": [
            "Hay coi công bằng là chia y hệt.",
            "Hay bỏ qua người cần hỗ trợ tạm thời."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "econ-cs-l3-sc1",
              "prompt": "Game: tổ mất kho sau bão — nguyên tắc tốt?",
              "choices": [
                "Lấy hết tổ khác",
                "Hỗ trợ tối thiểu + kế hoạch trả",
                "Bỏ game",
                "La"
              ],
              "answer": 1,
              "feedbackCorrect": "Công bằng động.",
              "feedbackWrong": "Có đền bù."
            },
            {
              "type": "truefalse",
              "id": "econ-cs-l3-tf1",
              "prompt": "Công bằng và bình đẳng tuyệt đối luôn giống nhau.",
              "answer": false,
              "feedbackCorrect": "Khác khái niệm.",
              "feedbackWrong": "Lớp thảo luận."
            }
          ],
          "idea": "Chia khôn: nguyên tắc rõ, lắng nghe, điều chỉnh khi hoàn cảnh đổi.",
          "tryToday": "Viết manifesto 5 dòng về chia công bằng cho nhóm/lớp em.",
          "cards": [
            {
              "id": "c1",
              "front": "Khởi điểm khác",
              "back": "Không chia đều mù quáng.",
              "hint": "Game bão"
            },
            {
              "id": "c2",
              "front": "Tối thiểu",
              "back": "Đảm bảo cơ bản.",
              "hint": "Cứu trợ"
            },
            {
              "id": "c3",
              "front": "Progressive",
              "back": "Góp theo khả năng.",
              "hint": "Thuế đơn giản"
            },
            {
              "id": "c4",
              "front": "Manifesto",
              "back": "Nguyên tắc nhóm.",
              "hint": "5 dòng"
            },
            {
              "id": "c5",
              "front": "Đối thoại",
              "back": "Nghe người yếu thế hơn.",
              "hint": "Hội thảo"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Khởi điểm khác — chia đều tài nguyên game?",
              "choices": [
                "Luôn công bằng",
                "Có thể thiếu công bằng",
                "Không chơi",
                "Random"
              ],
              "answer": 1,
              "feedbackCorrect": "Linh phản biện.",
              "feedbackWrong": "Cần nguyên tắc.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Hỗ trợ tổ mất kho kèm kế hoạch trả — vì?",
              "choices": [
                "Cho free mãi",
                "Công bằng động + trách nhiệm",
                "Thua",
                "Phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Tạm hỗ trợ.",
              "feedbackWrong": "Đền bù sau.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Chia việc nhà theo tuổi —?",
              "choices": [
                "Không công bằng",
                "Theo sức hợp lý",
                "Bé làm hết",
                "Người lớn không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhu cầu/sức.",
              "feedbackWrong": "Gia đình.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Manifesto nhóm dùng để?",
              "choices": [
                "Trang trí",
                "Nhắc luật chia",
                "Phạt oan",
                "Sell"
              ],
              "answer": 1,
              "feedbackCorrect": "Chuẩn chung.",
              "feedbackWrong": "Giảm tranh.",
              "kind": "scenario"
            }
          ]
        }
      }
    }
  ]
};
