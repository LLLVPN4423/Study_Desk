/** Auto-built — edit via pack-plan-basics-build.mjs */
export default {
  "id": "plan-basics",
  "title": "Lên kế hoạch",
  "blurb": "Học mục tiêu một câu, ghi việc ra ngoài, xếp thứ tự, phân biệt gấp và quan trọng, khung ngày-tuần ngắn, chuẩn bị đồ tối và nhìn lại cuối ngày — không cần bảng phức tạp, từng bước cho khoảng 7–16 tuổi.",
  "goals": [
    "Có neo rõ mỗi ngày — mục tiêu một câu và list gọn.",
    "Xếp thứ tự và phân biệt quan trọng với gấp trước tiếng chuông.",
    "Khung ngày-tuần, chuẩn bị tối và xem lại cuối ngày để sửa dần."
  ],
  "readingAge": "7–16",
  "attribution": "Nội dung gốc Study Desk · local-only",
  "units": [
    {
      "id": "u1",
      "title": "Mục tiêu một câu",
      "goal": "Viết một câu mục tiêu chính cho ngày — rõ việc và mốc.",
      "difficulty": 1,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Hôm nay muốn làm mười việc — não loạn; một câu mục tiêu rõ giúp biết đi đâu trước.",
          "story": "Sáng thứ Hai, Linh mở sổ ghi: học, dọn phòng, gọi bà, vẽ, chạy, xem phim, sửa dép, ôn tiếng Anh. Đến trưa Linh chưa xong việc nào vì nhảy qua nhảy lại. Chị Minh gợi ý: chọn một mục tiêu chính cho ngày — viết một câu có thể đọc to. Linh thử: 'Hôm nay em hoàn thành bài tập Toán và nộp trước 21 giờ.' Câu đó giúp Linh từ chối game lúc 17 giờ vì biết 21 giờ còn phải kiểm tra bài. Việc phụ như dọn bàn chỉ làm khi mục tiêu chính đã tick. Buổi chiều Linh chia nhỏ: 16–17 giờ làm bài, 20 giờ rà lại. Tối Linh tick xong — cảm giác nhẹ hơn hôm trước ôm mười việc.",
          "explain": [
            "Mục tiêu một câu: đích chính của ngày, đọc là hiểu.",
            "Câu nên cụ thể: việc gì, hạn hoặc mốc.",
            "Giúp lọc việc phụ không tranh giờ vàng.",
            "Khác với danh sách dài — chỉ một neo ưu tiên."
          ],
          "examples": [
            "Hôm nay em luyện 20 câu ngữ pháp trước tối.",
            "Chiều nay em dọn ngăn sách để mai mang đúng sách."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng một câu phải ôm cả tuần — chỉ cần rõ hôm nay.",
            "Hay nghĩ sai rằng mục tiêu mơ hồ 'học cho giỏi' dễ theo dõi tiến độ."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Mục tiêu một câu phải liệt kê cả mười việc trong ngày.",
              "answer": false,
              "feedbackCorrect": "Đúng — chỉ một neo chính, việc khác là phụ.",
              "feedbackWrong": "Một câu rõ đủ làm la bàn."
            }
          ],
          "idea": "Một câu mục tiêu rõ là la bàn nhỏ cho cả ngày.",
          "tryToday": "Viết một câu mục tiêu chính hôm nay — đọc to trước khi học.",
          "cards": [
            {
              "id": "c1",
              "front": "Mục tiêu một câu",
              "back": "Đích chính ngày bằng một câu.",
              "hint": "Đọc to"
            },
            {
              "id": "c2",
              "front": "Neo ưu tiên",
              "back": "Việc quan trọng nhất trước.",
              "hint": "21h nộp"
            },
            {
              "id": "c3",
              "front": "Cụ thể",
              "back": "Việc + mốc hoặc hạn.",
              "hint": "Toán trước 21h"
            },
            {
              "id": "c4",
              "front": "Việc phụ",
              "back": "Làm sau khi neo xong.",
              "hint": "Dọn bàn"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Linh trưa chưa xong việc vì?",
              "choices": [
                "Không có sổ",
                "Nhiều việc không neo rõ",
                "Mưa",
                "Thầy cho nghỉ"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu một mục tiêu chính.",
              "feedbackWrong": "Nhảy việc tốn năng lượng.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Câu mục tiêu tốt thường?",
              "choices": [
                "Mơ hồ cả tuần",
                "Cụ thể việc và mốc",
                "Chỉ 'cố gắng'",
                "20 dòng"
              ],
              "answer": 1,
              "feedbackCorrect": "Đo được đã xong chưa.",
              "feedbackWrong": "Một câu đủ nếu rõ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Việc phụ nên làm khi nào?",
              "choices": [
                "Trước mục tiêu chính",
                "Sau khi neo chính tick",
                "Không bao giờ",
                "Lúc ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Ưu tiên trước.",
              "feedbackWrong": "Phụ không tranh giờ chính.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đọc to câu mục tiêu giúp?",
              "choices": [
                "Tốn giờ",
                "Nhớ đích trong ngày",
                "Tăng điểm tự động",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Gắn não vào neo.",
              "feedbackWrong": "Nhắc trước khi phân tâm.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Hôm nay muốn làm mười việc — não loạn; một câu mục tiêu rõ giúp biết đi đâu trước.",
          "story": "Sáng thứ Hai, Linh mở sổ ghi: học, dọn phòng, gọi bà, vẽ, chạy, xem phim, sửa dép, ôn tiếng Anh. Đến trưa Linh chưa xong việc nào vì nhảy qua nhảy lại. Chị Minh gợi ý: chọn một mục tiêu chính cho ngày — viết một câu có thể đọc to. Linh thử: 'Hôm nay em hoàn thành bài tập Toán và nộp trước 21 giờ.' Câu đó giúp Linh từ chối game lúc 17 giờ vì biết 21 giờ còn phải kiểm tra bài. Việc phụ như dọn bàn chỉ làm khi mục tiêu chính đã tick. Buổi chiều Linh chia nhỏ: 16–17 giờ làm bài, 20 giờ rà lại. Tối Linh tick xong — cảm giác nhẹ hơn hôm trước ôm mười việc. Chị nhắc: mục tiêu một câu không cấm làm việc khác, chỉ đặt neo ưu tiên. Linh dán câu mục tiêu lên bảng nhỏ trên bàn — sáng mai đọc lại trước khi mở máy. Bạn Trang hỏi sao không ghi cả tuần — Linh nói hôm nay rõ trước, tuần là bước sau. Cuối tuần Linh thấy ngày có câu mục tiêu ít căng và ít quên nộp bài hơn.",
          "explain": [
            "Mục tiêu một câu: đích chính của ngày, đọc là hiểu.",
            "Câu nên cụ thể: việc gì, hạn hoặc mốc.",
            "Giúp lọc việc phụ không tranh giờ vàng.",
            "Khác với danh sách dài — chỉ một neo ưu tiên."
          ],
          "examples": [
            "Hôm nay em luyện 20 câu ngữ pháp trước tối.",
            "Chiều nay em dọn ngăn sách để mai mang đúng sách.",
            "Sáng mai em nộp slide nhóm trước tiết 1."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng một câu phải ôm cả tuần — chỉ cần rõ hôm nay.",
            "Hay nghĩ sai rằng mục tiêu mơ hồ 'học cho giỏi' dễ theo dõi tiến độ."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Mục tiêu một câu phải liệt kê cả mười việc trong ngày.",
              "answer": false,
              "feedbackCorrect": "Đúng — chỉ một neo chính, việc khác là phụ.",
              "feedbackWrong": "Một câu rõ đủ làm la bàn."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Một câu mục tiêu rõ là la bàn nhỏ cho cả ngày.",
          "tryToday": "Viết một câu mục tiêu chính hôm nay — đọc to trước khi học.",
          "cards": [
            {
              "id": "c1",
              "front": "Mục tiêu một câu",
              "back": "Đích chính ngày bằng một câu.",
              "hint": "Đọc to"
            },
            {
              "id": "c2",
              "front": "Neo ưu tiên",
              "back": "Việc quan trọng nhất trước.",
              "hint": "21h nộp"
            },
            {
              "id": "c3",
              "front": "Cụ thể",
              "back": "Việc + mốc hoặc hạn.",
              "hint": "Toán trước 21h"
            },
            {
              "id": "c4",
              "front": "Việc phụ",
              "back": "Làm sau khi neo xong.",
              "hint": "Dọn bàn"
            },
            {
              "id": "c5",
              "front": "Danh sách dài",
              "back": "Nhiều việc không neo — dễ loạn.",
              "hint": "10 việc sáng"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Linh trưa chưa xong việc vì?",
              "choices": [
                "Không có sổ",
                "Nhiều việc không neo rõ",
                "Mưa",
                "Thầy cho nghỉ"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu một mục tiêu chính.",
              "feedbackWrong": "Nhảy việc tốn năng lượng.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Câu mục tiêu tốt thường?",
              "choices": [
                "Mơ hồ cả tuần",
                "Cụ thể việc và mốc",
                "Chỉ 'cố gắng'",
                "20 dòng"
              ],
              "answer": 1,
              "feedbackCorrect": "Đo được đã xong chưa.",
              "feedbackWrong": "Một câu đủ nếu rõ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Việc phụ nên làm khi nào?",
              "choices": [
                "Trước mục tiêu chính",
                "Sau khi neo chính tick",
                "Không bao giờ",
                "Lúc ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Ưu tiên trước.",
              "feedbackWrong": "Phụ không tranh giờ chính.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đọc to câu mục tiêu giúp?",
              "choices": [
                "Tốn giờ",
                "Nhớ đích trong ngày",
                "Tăng điểm tự động",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Gắn não vào neo.",
              "feedbackWrong": "Nhắc trước khi phân tâm.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Hôm nay muốn làm mười việc — não loạn; một câu mục tiêu rõ giúp biết đi đâu trước.",
          "story": "Sáng thứ Hai, Linh mở sổ ghi: học, dọn phòng, gọi bà, vẽ, chạy, xem phim, sửa dép, ôn tiếng Anh. Đến trưa Linh chưa xong việc nào vì nhảy qua nhảy lại. Chị Minh gợi ý: chọn một mục tiêu chính cho ngày — viết một câu có thể đọc to. Linh thử: 'Hôm nay em hoàn thành bài tập Toán và nộp trước 21 giờ.' Câu đó giúp Linh từ chối game lúc 17 giờ vì biết 21 giờ còn phải kiểm tra bài. Việc phụ như dọn bàn chỉ làm khi mục tiêu chính đã tick. Buổi chiều Linh chia nhỏ: 16–17 giờ làm bài, 20 giờ rà lại. Tối Linh tick xong — cảm giác nhẹ hơn hôm trước ôm mười việc. Chị nhắc: mục tiêu một câu không cấm làm việc khác, chỉ đặt neo ưu tiên. Linh dán câu mục tiêu lên bảng nhỏ trên bàn — sáng mai đọc lại trước khi mở máy. Bạn Trang hỏi sao không ghi cả tuần — Linh nói hôm nay rõ trước, tuần là bước sau. Cuối tuần Linh thấy ngày có câu mục tiêu ít căng và ít quên nộp bài hơn. Linh đọc lại câu mục tiêu trước giờ nghỉ trưa — thấy chiều ít nhảy việc hơn. Một ngày mơ hồ Linh sửa câu thành có mốc giờ — tối tick được việc chính.",
          "explain": [
            "Mục tiêu một câu: đích chính của ngày, đọc là hiểu.",
            "Câu nên cụ thể: việc gì, hạn hoặc mốc.",
            "Giúp lọc việc phụ không tranh giờ vàng.",
            "Khác với danh sách dài — chỉ một neo ưu tiên."
          ],
          "examples": [
            "Hôm nay em luyện 20 câu ngữ pháp trước tối.",
            "Chiều nay em dọn ngăn sách để mai mang đúng sách.",
            "Sáng mai em nộp slide nhóm trước tiết 1."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng một câu phải ôm cả tuần — chỉ cần rõ hôm nay.",
            "Hay nghĩ sai rằng mục tiêu mơ hồ 'học cho giỏi' dễ theo dõi tiến độ."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Mục tiêu một câu phải liệt kê cả mười việc trong ngày.",
              "answer": false,
              "feedbackCorrect": "Đúng — chỉ một neo chính, việc khác là phụ.",
              "feedbackWrong": "Một câu rõ đủ làm la bàn."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Một câu mục tiêu rõ là la bàn nhỏ cho cả ngày.",
          "tryToday": "Viết một câu mục tiêu chính hôm nay — đọc to trước khi học.",
          "cards": [
            {
              "id": "c4",
              "front": "Việc phụ",
              "back": "Làm sau khi neo xong.",
              "hint": "Dọn bàn"
            },
            {
              "id": "c5",
              "front": "Danh sách dài",
              "back": "Nhiều việc không neo — dễ loạn.",
              "hint": "10 việc sáng"
            },
            {
              "id": "c6",
              "front": "Mục tiêu một câu",
              "back": "Đích chính ngày bằng một câu.",
              "hint": "Đọc to"
            },
            {
              "id": "c7",
              "front": "Neo ưu tiên",
              "back": "Việc quan trọng nhất trước.",
              "hint": "21h nộp"
            },
            {
              "id": "c8",
              "front": "Cụ thể",
              "back": "Việc + mốc hoặc hạn.",
              "hint": "Toán trước 21h"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Linh trưa chưa xong việc vì?",
              "choices": [
                "Không có sổ",
                "Nhiều việc không neo rõ",
                "Mưa",
                "Thầy cho nghỉ"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu một mục tiêu chính.",
              "feedbackWrong": "Nhảy việc tốn năng lượng.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Câu mục tiêu tốt thường?",
              "choices": [
                "Mơ hồ cả tuần",
                "Cụ thể việc và mốc",
                "Chỉ 'cố gắng'",
                "20 dòng"
              ],
              "answer": 1,
              "feedbackCorrect": "Đo được đã xong chưa.",
              "feedbackWrong": "Một câu đủ nếu rõ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Việc phụ nên làm khi nào?",
              "choices": [
                "Trước mục tiêu chính",
                "Sau khi neo chính tick",
                "Không bao giờ",
                "Lúc ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Ưu tiên trước.",
              "feedbackWrong": "Phụ không tranh giờ chính.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đọc to câu mục tiêu giúp?",
              "choices": [
                "Tốn giờ",
                "Nhớ đích trong ngày",
                "Tăng điểm tự động",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Gắn não vào neo.",
              "feedbackWrong": "Nhắc trước khi phân tâm.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Đọc to câu mục tiêu giúp?",
              "choices": [
                "Tốn giờ",
                "Nhớ đích trong ngày",
                "Tăng điểm tự động",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Gắn não vào neo.",
              "feedbackWrong": "Nhắc trước khi phân tâm.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "u2",
      "title": "Liệt kê việc",
      "goal": "Đổ việc trong đầu ra ngoài — một dòng một việc.",
      "difficulty": 1,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Việc nằm trong đầu dễ quên — ghi ra giấy hoặc app là bước đầu để không bỏ sót.",
          "story": "Hùng nhớ 'mai có việc' nhưng đến lớp mới nhớ quên mang giấy khai báo y tế. Cô chủ nhiệm nhắc lớp: não không phải kho — việc nên xuống giấy. Hùng mở điện thoại, ghi nhanh: nộp bài, mang giấy, trả sách thư viện, gọi mẹ mua mực. Mỗi dòng một việc — không gộp 'học và dọn' thành một mớ. Hùng đặt ★ cho việc có hạn trong ngày. Bạn học nhóm thêm việc chung vào list — mọi người thấy ai làm gì. Tối Hùng tick việc xong, gạch xám việc hoãn sang mai có lý do.",
          "explain": [
            "Đổ việc ra ngoài: đổ hết việc trong đầu ra giấy hoặc app — não nhẹ hơn, ít quên hơn.",
            "Một dòng một việc, không gộp chung — tick từng việc dễ thấy mình đã làm gì.",
            "Đánh dấu sao hoặc ghi giờ cho việc hạn trong ngày để không bỏ sót nộp bài.",
            "Danh sách giúp bạn nhớ; xếp thứ tự và chọn mục tiêu chính là bước tiếp theo."
          ],
          "examples": [
            "Ghi ba việc sáng trên giấy nhỏ.",
            "Nhóm thêm 'ai làm slide' vào list chung."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng ghi xong là đã lên kế hoạch — còn phải chọn thứ tự.",
            "Hay nghĩ sai rằng list dài thì siêng — list dài dễ nản."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Ghi việc ra giấy giúp não nhẹ và ít quên hơn nhớ miệng.",
              "answer": true,
              "feedbackCorrect": "Đúng — đầu không phải kho chứa mọi thứ.",
              "feedbackWrong": "List là bước đầu của kế hoạch."
            }
          ],
          "idea": "Việc trên giấy không đổ mất khi não bận chuyện khác.",
          "tryToday": "Ghi trong 2 phút mọi việc nhớ hôm nay — một dòng một việc.",
          "cards": [
            {
              "id": "c1",
              "front": "Đổ việc ra ngoài",
              "back": "Đổ việc từ đầu ra ngoài.",
              "hint": "Xả não"
            },
            {
              "id": "c2",
              "front": "Một dòng một việc",
              "back": "Không gộp lộn.",
              "hint": "Dễ tick"
            },
            {
              "id": "c3",
              "front": "Hạn trong ngày",
              "back": "Đánh ★ hoặc giờ.",
              "hint": "Nộp bài"
            },
            {
              "id": "c4",
              "front": "List chung nhóm",
              "back": "Ai thấy việc ai.",
              "hint": "Slide"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hùng quên giấy vì?",
              "choices": [
                "Không có việc",
                "Việc chỉ trong đầu",
                "Hết giấy trường",
                "Thầy không nhắc"
              ],
              "answer": 1,
              "feedbackCorrect": "Não dễ trôi khi bận.",
              "feedbackWrong": "Ghi ra mới giữ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Một dòng nên có?",
              "choices": [
                "Mười việc gộp",
                "Một việc rõ",
                "Chỉ cảm xúc",
                "Chỉ màu sắc"
              ],
              "answer": 1,
              "feedbackCorrect": "Tick từng việc.",
              "feedbackWrong": "Gộp khó theo dõi.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "★ trên list thường là?",
              "choices": [
                "Việc vui",
                "Việc hạn trong ngày",
                "Việc năm sau",
                "Game"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhắc ưu tiên thời gian.",
              "feedbackWrong": "Hạn cần lộ diện.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sau khi liệt kê bước hợp lý tiếp?",
              "choices": [
                "Quên list",
                "Xếp thứ tự hoặc chọn mục tiêu",
                "Xóa hết",
                "Chỉ chơi"
              ],
              "answer": 1,
              "feedbackCorrect": "List là nền.",
              "feedbackWrong": "Ghi không sắp vẫn loạn.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Việc nằm trong đầu dễ quên — ghi ra giấy hoặc app là bước đầu để không bỏ sót.",
          "story": "Hùng nhớ 'mai có việc' nhưng đến lớp mới nhớ quên mang giấy khai báo y tế. Cô chủ nhiệm nhắc lớp: não không phải kho — việc nên xuống giấy. Hùng mở điện thoại, ghi nhanh: nộp bài, mang giấy, trả sách thư viện, gọi mẹ mua mực. Mỗi dòng một việc — không gộp 'học và dọn' thành một mớ. Hùng đặt ★ cho việc có hạn trong ngày. Bạn học nhóm thêm việc chung vào list — mọi người thấy ai làm gì. Tối Hùng tick việc xong, gạch xám việc hoãn sang mai có lý do. Một việc lặp 'ôn từ' gom thành một dòng mỗi ngày thay vì nhớ miệng. Hùng không ghi quá chi tiết 'mở trang 5' — chỉ mức làm được. Cuối tuần list ngắn hơn vì không nhồi việc ảo 'để nhớ sau'. Mẹ khen Hùng ít quên đồ vì có dòng 'chuẩn bị cặp' tối hôm trước.",
          "explain": [
            "Đổ việc ra ngoài: đổ hết việc trong đầu ra giấy hoặc app — não nhẹ hơn, ít quên hơn.",
            "Một dòng một việc, không gộp chung — tick từng việc dễ thấy mình đã làm gì.",
            "Đánh dấu sao hoặc ghi giờ cho việc hạn trong ngày để không bỏ sót nộp bài.",
            "Danh sách giúp bạn nhớ; xếp thứ tự và chọn mục tiêu chính là bước tiếp theo."
          ],
          "examples": [
            "Ghi ba việc sáng trên giấy nhỏ.",
            "Nhóm thêm 'ai làm slide' vào list chung.",
            "Tối gạch việc xong, ghi việc sang mai."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng ghi xong là đã lên kế hoạch — còn phải chọn thứ tự.",
            "Hay nghĩ sai rằng list dài thì siêng — list dài dễ nản."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Ghi việc ra giấy giúp não nhẹ và ít quên hơn nhớ miệng.",
              "answer": true,
              "feedbackCorrect": "Đúng — đầu không phải kho chứa mọi thứ.",
              "feedbackWrong": "List là bước đầu của kế hoạch."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Việc trên giấy không đổ mất khi não bận chuyện khác.",
          "tryToday": "Ghi trong 2 phút mọi việc nhớ hôm nay — một dòng một việc.",
          "cards": [
            {
              "id": "c1",
              "front": "Đổ việc ra ngoài",
              "back": "Đổ việc từ đầu ra ngoài.",
              "hint": "Xả não"
            },
            {
              "id": "c2",
              "front": "Một dòng một việc",
              "back": "Không gộp lộn.",
              "hint": "Dễ tick"
            },
            {
              "id": "c3",
              "front": "Hạn trong ngày",
              "back": "Đánh ★ hoặc giờ.",
              "hint": "Nộp bài"
            },
            {
              "id": "c4",
              "front": "List chung nhóm",
              "back": "Ai thấy việc ai.",
              "hint": "Slide"
            },
            {
              "id": "c5",
              "front": "Gạch xám",
              "back": "Hoãn có chủ đích.",
              "hint": "Sang mai"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hùng quên giấy vì?",
              "choices": [
                "Không có việc",
                "Việc chỉ trong đầu",
                "Hết giấy trường",
                "Thầy không nhắc"
              ],
              "answer": 1,
              "feedbackCorrect": "Não dễ trôi khi bận.",
              "feedbackWrong": "Ghi ra mới giữ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Một dòng nên có?",
              "choices": [
                "Mười việc gộp",
                "Một việc rõ",
                "Chỉ cảm xúc",
                "Chỉ màu sắc"
              ],
              "answer": 1,
              "feedbackCorrect": "Tick từng việc.",
              "feedbackWrong": "Gộp khó theo dõi.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "★ trên list thường là?",
              "choices": [
                "Việc vui",
                "Việc hạn trong ngày",
                "Việc năm sau",
                "Game"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhắc ưu tiên thời gian.",
              "feedbackWrong": "Hạn cần lộ diện.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sau khi liệt kê bước hợp lý tiếp?",
              "choices": [
                "Quên list",
                "Xếp thứ tự hoặc chọn mục tiêu",
                "Xóa hết",
                "Chỉ chơi"
              ],
              "answer": 1,
              "feedbackCorrect": "List là nền.",
              "feedbackWrong": "Ghi không sắp vẫn loạn.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Việc nằm trong đầu dễ quên — ghi ra giấy hoặc app là bước đầu để không bỏ sót.",
          "story": "Hùng nhớ 'mai có việc' nhưng đến lớp mới nhớ quên mang giấy khai báo y tế. Cô chủ nhiệm nhắc lớp: não không phải kho — việc nên xuống giấy. Hùng mở điện thoại, ghi nhanh: nộp bài, mang giấy, trả sách thư viện, gọi mẹ mua mực. Mỗi dòng một việc — không gộp 'học và dọn' thành một mớ. Hùng đặt ★ cho việc có hạn trong ngày. Bạn học nhóm thêm việc chung vào list — mọi người thấy ai làm gì. Tối Hùng tick việc xong, gạch xám việc hoãn sang mai có lý do. Một việc lặp 'ôn từ' gom thành một dòng mỗi ngày thay vì nhớ miệng. Hùng không ghi quá chi tiết 'mở trang 5' — chỉ mức làm được. Cuối tuần list ngắn hơn vì không nhồi việc ảo 'để nhớ sau'. Mẹ khen Hùng ít quên đồ vì có dòng 'chuẩn bị cặp' tối hôm trước. Hùng hiểu liệt kê là xả não — sau đó mới xếp thứ tự ở bước khác. Hùng dán list trên tủ lạnh — mẹ nhìn thấy và nhắc mang giấy sáng mai. Hùng xóa việc ảo 'để nhớ' khỏi list — còn việc thật cần tay.",
          "explain": [
            "Đổ việc ra ngoài: đổ hết việc trong đầu ra giấy hoặc app — não nhẹ hơn, ít quên hơn.",
            "Một dòng một việc, không gộp chung — tick từng việc dễ thấy mình đã làm gì.",
            "Đánh dấu sao hoặc ghi giờ cho việc hạn trong ngày để không bỏ sót nộp bài.",
            "Danh sách giúp bạn nhớ; xếp thứ tự và chọn mục tiêu chính là bước tiếp theo."
          ],
          "examples": [
            "Ghi ba việc sáng trên giấy nhỏ.",
            "Nhóm thêm 'ai làm slide' vào list chung.",
            "Tối gạch việc xong, ghi việc sang mai."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng ghi xong là đã lên kế hoạch — còn phải chọn thứ tự.",
            "Hay nghĩ sai rằng list dài thì siêng — list dài dễ nản."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Ghi việc ra giấy giúp não nhẹ và ít quên hơn nhớ miệng.",
              "answer": true,
              "feedbackCorrect": "Đúng — đầu không phải kho chứa mọi thứ.",
              "feedbackWrong": "List là bước đầu của kế hoạch."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Việc trên giấy không đổ mất khi não bận chuyện khác.",
          "tryToday": "Ghi trong 2 phút mọi việc nhớ hôm nay — một dòng một việc.",
          "cards": [
            {
              "id": "c4",
              "front": "List chung nhóm",
              "back": "Ai thấy việc ai.",
              "hint": "Slide"
            },
            {
              "id": "c5",
              "front": "Gạch xám",
              "back": "Hoãn có chủ đích.",
              "hint": "Sang mai"
            },
            {
              "id": "c6",
              "front": "Đổ việc ra ngoài",
              "back": "Đổ việc từ đầu ra ngoài.",
              "hint": "Xả não"
            },
            {
              "id": "c7",
              "front": "Một dòng một việc",
              "back": "Không gộp lộn.",
              "hint": "Dễ tick"
            },
            {
              "id": "c8",
              "front": "Hạn trong ngày",
              "back": "Đánh ★ hoặc giờ.",
              "hint": "Nộp bài"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hùng quên giấy vì?",
              "choices": [
                "Không có việc",
                "Việc chỉ trong đầu",
                "Hết giấy trường",
                "Thầy không nhắc"
              ],
              "answer": 1,
              "feedbackCorrect": "Não dễ trôi khi bận.",
              "feedbackWrong": "Ghi ra mới giữ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Một dòng nên có?",
              "choices": [
                "Mười việc gộp",
                "Một việc rõ",
                "Chỉ cảm xúc",
                "Chỉ màu sắc"
              ],
              "answer": 1,
              "feedbackCorrect": "Tick từng việc.",
              "feedbackWrong": "Gộp khó theo dõi.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "★ trên list thường là?",
              "choices": [
                "Việc vui",
                "Việc hạn trong ngày",
                "Việc năm sau",
                "Game"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhắc ưu tiên thời gian.",
              "feedbackWrong": "Hạn cần lộ diện.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sau khi liệt kê bước hợp lý tiếp?",
              "choices": [
                "Quên list",
                "Xếp thứ tự hoặc chọn mục tiêu",
                "Xóa hết",
                "Chỉ chơi"
              ],
              "answer": 1,
              "feedbackCorrect": "List là nền.",
              "feedbackWrong": "Ghi không sắp vẫn loạn.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Sau khi liệt kê bước hợp lý tiếp?",
              "choices": [
                "Quên list",
                "Xếp thứ tự hoặc chọn mục tiêu",
                "Xóa hết",
                "Chỉ chơi"
              ],
              "answer": 1,
              "feedbackCorrect": "List là nền.",
              "feedbackWrong": "Ghi không sắp vẫn loạn.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "u3",
      "title": "Xếp thứ tự",
      "goal": "Gắn số thứ tự ba việc và làm đến khi tick.",
      "difficulty": 2,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Mười việc trên giấy vẫn hoảng — chọn việc làm trước, sau, hoặc bỏ tạm.",
          "story": "Ngọc có list đẹp nhưng đứng trước bàn không biết bắt đầu. Bố Ngọc vẽ số 1–2–3: chỉ ba việc chiều nay theo thứ tự. Quy tắc: việc có hạn và việc nhỏ mở đường (thu sách, sạc máy) lên đầu. Ngọc đặt 'làm bài Văn' trước 'sắp xếp ảnh album' vì mai kiểm tra. Việc 'gọi bạn bàn đi chơi' xếp sau khi bài xong — tránh trôi cả tối. Một việc 'mua keo' gom vào lần đi siêu thị cuối tuần — không xen giữa học. Ngọc thử 20 phút chỉ làm việc số 1 — không mở việc số 2.",
          "explain": [
            "Thứ tự nghĩa là chọn việc làm trước, việc nào làm sau trong ngày hôm nay.",
            "Việc có hạn và việc mở đường nhỏ (sạc máy, thu sách) nên xếp lên đầu danh sách.",
            "Làm một việc đến khi tick xong, rồi mới chuyển sang việc tiếp theo trong list.",
            "Việc chưa đến lượt có thể chuyển sang ngày mai — không cần ép mình thức đêm."
          ],
          "examples": [
            "1: Bài Toán, 2: Rửa bát, 3: Chat bạn.",
            "Sạc máy trước khi học online."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng làm song song năm việc nhanh hơn — thường chậm hơn.",
            "Hay nghĩ sai rằng việc dễ xen giữa việc khó là nghỉ — dễ trôi cả ngày."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Thứ tự chiều hợp lý:",
              "items": [
                "Việc có hạn kiểm tra",
                "Việc nhỏ mở đường",
                "Việc vui đã hẹn",
                "Việc chuyển mai nếu trễ"
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Hạn và mở đường trước — vui có chỗ sau.",
              "feedbackWrong": "Xen vui giữa bài khó dễ trôi cả ngày."
            }
          ],
          "idea": "Số thứ tự biến list thành lộ trình cụ thể.",
          "tryToday": "Gắn số 1–2–3 cho ba việc chiều — chỉ mở việc 1 trước.",
          "cards": [
            {
              "id": "c1",
              "front": "Số thứ tự",
              "back": "1–2–3 việc theo lượt.",
              "hint": "Ba việc chiều"
            },
            {
              "id": "c2",
              "front": "Việc mở đường",
              "back": "Nhỏ, giúp việc sau.",
              "hint": "Sạc máy"
            },
            {
              "id": "c3",
              "front": "Một việc đến tick",
              "back": "Không nhảy giữa chừng.",
              "hint": "20 phút số 1"
            },
            {
              "id": "c4",
              "front": "Hạn lên đầu",
              "back": "Kiểm tra mai → hôm nay.",
              "hint": "Bài Văn"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Ngọc có list mà vẫn đứng im vì?",
              "choices": [
                "Thiếu màu",
                "Chưa xếp thứ tự",
                "Hết pin",
                "Không có bàn"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần biết bắt đầu đâu.",
              "feedbackWrong": "Liệt kê ≠ lộ trình.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Việc mở đường là?",
              "choices": [
                "Game cả ngày",
                "Việc nhỏ giúp việc sau",
                "Bỏ học",
                "Ngủ trưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Chuẩn bị nhanh.",
              "feedbackWrong": "Thu sách, sạc máy.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Xen việc dễ giữa việc khó hay gây?",
              "choices": [
                "Trôi cả ngày",
                "Học nhanh hơn",
                "Thưởng điểm",
                "Hết mưa"
              ],
              "answer": 0,
              "feedbackCorrect": "Mất nhịp số 1.",
              "feedbackWrong": "Một việc đến tick.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Việc số 4 không kịp — nên?",
              "choices": [
                "Thức đêm bắt buộc",
                "Chuyển list mai",
                "Xóa list",
                "Đổ lỗi bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Thực tế giờ có hạn.",
              "feedbackWrong": "Không ép kiệt.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Mười việc trên giấy vẫn hoảng — chọn việc làm trước, sau, hoặc bỏ tạm.",
          "story": "Ngọc có list đẹp nhưng đứng trước bàn không biết bắt đầu. Bố Ngọc vẽ số 1–2–3: chỉ ba việc chiều nay theo thứ tự. Quy tắc: việc có hạn và việc nhỏ mở đường (thu sách, sạc máy) lên đầu. Ngọc đặt 'làm bài Văn' trước 'sắp xếp ảnh album' vì mai kiểm tra. Việc 'gọi bạn bàn đi chơi' xếp sau khi bài xong — tránh trôi cả tối. Một việc 'mua keo' gom vào lần đi siêu thị cuối tuần — không xen giữa học. Ngọc thử 20 phút chỉ làm việc số 1 — không mở việc số 2. Xong số 1, cảm giác nhẹ — số 2 dễ hơn. Khi mệt, Ngọc đổi số 2 và 3 nhưng không đụng hạn số 1. Cuối ngày còn việc số 4 chưa làm — chuyển sang list mai, không tự trừng. Thứ tự không phải phạt — là đường đi ngắn nhất trong giờ có.",
          "explain": [
            "Thứ tự nghĩa là chọn việc làm trước, việc nào làm sau trong ngày hôm nay.",
            "Việc có hạn và việc mở đường nhỏ (sạc máy, thu sách) nên xếp lên đầu danh sách.",
            "Làm một việc đến khi tick xong, rồi mới chuyển sang việc tiếp theo trong list.",
            "Việc chưa đến lượt có thể chuyển sang ngày mai — không cần ép mình thức đêm."
          ],
          "examples": [
            "1: Bài Toán, 2: Rửa bát, 3: Chat bạn.",
            "Sạc máy trước khi học online.",
            "Mua keo gom cuối tuần."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng làm song song năm việc nhanh hơn — thường chậm hơn.",
            "Hay nghĩ sai rằng việc dễ xen giữa việc khó là nghỉ — dễ trôi cả ngày."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Thứ tự chiều hợp lý:",
              "items": [
                "Việc có hạn kiểm tra",
                "Việc nhỏ mở đường",
                "Việc vui đã hẹn",
                "Việc chuyển mai nếu trễ"
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Hạn và mở đường trước — vui có chỗ sau.",
              "feedbackWrong": "Xen vui giữa bài khó dễ trôi cả ngày."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Số thứ tự biến list thành lộ trình cụ thể.",
          "tryToday": "Gắn số 1–2–3 cho ba việc chiều — chỉ mở việc 1 trước.",
          "cards": [
            {
              "id": "c1",
              "front": "Số thứ tự",
              "back": "1–2–3 việc theo lượt.",
              "hint": "Ba việc chiều"
            },
            {
              "id": "c2",
              "front": "Việc mở đường",
              "back": "Nhỏ, giúp việc sau.",
              "hint": "Sạc máy"
            },
            {
              "id": "c3",
              "front": "Một việc đến tick",
              "back": "Không nhảy giữa chừng.",
              "hint": "20 phút số 1"
            },
            {
              "id": "c4",
              "front": "Hạn lên đầu",
              "back": "Kiểm tra mai → hôm nay.",
              "hint": "Bài Văn"
            },
            {
              "id": "c5",
              "front": "Gom việc lặt",
              "back": "Mua keo cuối tuần.",
              "hint": "Không xen học"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Ngọc có list mà vẫn đứng im vì?",
              "choices": [
                "Thiếu màu",
                "Chưa xếp thứ tự",
                "Hết pin",
                "Không có bàn"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần biết bắt đầu đâu.",
              "feedbackWrong": "Liệt kê ≠ lộ trình.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Việc mở đường là?",
              "choices": [
                "Game cả ngày",
                "Việc nhỏ giúp việc sau",
                "Bỏ học",
                "Ngủ trưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Chuẩn bị nhanh.",
              "feedbackWrong": "Thu sách, sạc máy.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Xen việc dễ giữa việc khó hay gây?",
              "choices": [
                "Trôi cả ngày",
                "Học nhanh hơn",
                "Thưởng điểm",
                "Hết mưa"
              ],
              "answer": 0,
              "feedbackCorrect": "Mất nhịp số 1.",
              "feedbackWrong": "Một việc đến tick.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Việc số 4 không kịp — nên?",
              "choices": [
                "Thức đêm bắt buộc",
                "Chuyển list mai",
                "Xóa list",
                "Đổ lỗi bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Thực tế giờ có hạn.",
              "feedbackWrong": "Không ép kiệt.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Mười việc trên giấy vẫn hoảng — chọn việc làm trước, sau, hoặc bỏ tạm.",
          "story": "Ngọc có list đẹp nhưng đứng trước bàn không biết bắt đầu. Bố Ngọc vẽ số 1–2–3: chỉ ba việc chiều nay theo thứ tự. Quy tắc: việc có hạn và việc nhỏ mở đường (thu sách, sạc máy) lên đầu. Ngọc đặt 'làm bài Văn' trước 'sắp xếp ảnh album' vì mai kiểm tra. Việc 'gọi bạn bàn đi chơi' xếp sau khi bài xong — tránh trôi cả tối. Một việc 'mua keo' gom vào lần đi siêu thị cuối tuần — không xen giữa học. Ngọc thử 20 phút chỉ làm việc số 1 — không mở việc số 2. Xong số 1, cảm giác nhẹ — số 2 dễ hơn. Khi mệt, Ngọc đổi số 2 và 3 nhưng không đụng hạn số 1. Cuối ngày còn việc số 4 chưa làm — chuyển sang list mai, không tự trừng. Thứ tự không phải phạt — là đường đi ngắn nhất trong giờ có. Ngọc dán sticky số 1 trên màn hình lúc học. Ngọc dán số 1 trên tay cầm bút khi cám dỗ mở video. Buổi học nhóm Ngọc chia sẻ: sticky số 1 giúp cả nhóm bớt lạc đề.",
          "explain": [
            "Thứ tự nghĩa là chọn việc làm trước, việc nào làm sau trong ngày hôm nay.",
            "Việc có hạn và việc mở đường nhỏ (sạc máy, thu sách) nên xếp lên đầu danh sách.",
            "Làm một việc đến khi tick xong, rồi mới chuyển sang việc tiếp theo trong list.",
            "Việc chưa đến lượt có thể chuyển sang ngày mai — không cần ép mình thức đêm."
          ],
          "examples": [
            "1: Bài Toán, 2: Rửa bát, 3: Chat bạn.",
            "Sạc máy trước khi học online.",
            "Mua keo gom cuối tuần."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng làm song song năm việc nhanh hơn — thường chậm hơn.",
            "Hay nghĩ sai rằng việc dễ xen giữa việc khó là nghỉ — dễ trôi cả ngày."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Thứ tự chiều hợp lý:",
              "items": [
                "Việc có hạn kiểm tra",
                "Việc nhỏ mở đường",
                "Việc vui đã hẹn",
                "Việc chuyển mai nếu trễ"
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Hạn và mở đường trước — vui có chỗ sau.",
              "feedbackWrong": "Xen vui giữa bài khó dễ trôi cả ngày."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Số thứ tự biến list thành lộ trình cụ thể.",
          "tryToday": "Gắn số 1–2–3 cho ba việc chiều — chỉ mở việc 1 trước.",
          "cards": [
            {
              "id": "c4",
              "front": "Hạn lên đầu",
              "back": "Kiểm tra mai → hôm nay.",
              "hint": "Bài Văn"
            },
            {
              "id": "c5",
              "front": "Gom việc lặt",
              "back": "Mua keo cuối tuần.",
              "hint": "Không xen học"
            },
            {
              "id": "c6",
              "front": "Số thứ tự",
              "back": "1–2–3 việc theo lượt.",
              "hint": "Ba việc chiều"
            },
            {
              "id": "c7",
              "front": "Việc mở đường",
              "back": "Nhỏ, giúp việc sau.",
              "hint": "Sạc máy"
            },
            {
              "id": "c8",
              "front": "Một việc đến tick",
              "back": "Không nhảy giữa chừng.",
              "hint": "20 phút số 1"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Ngọc có list mà vẫn đứng im vì?",
              "choices": [
                "Thiếu màu",
                "Chưa xếp thứ tự",
                "Hết pin",
                "Không có bàn"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần biết bắt đầu đâu.",
              "feedbackWrong": "Liệt kê ≠ lộ trình.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Việc mở đường là?",
              "choices": [
                "Game cả ngày",
                "Việc nhỏ giúp việc sau",
                "Bỏ học",
                "Ngủ trưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Chuẩn bị nhanh.",
              "feedbackWrong": "Thu sách, sạc máy.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Xen việc dễ giữa việc khó hay gây?",
              "choices": [
                "Trôi cả ngày",
                "Học nhanh hơn",
                "Thưởng điểm",
                "Hết mưa"
              ],
              "answer": 0,
              "feedbackCorrect": "Mất nhịp số 1.",
              "feedbackWrong": "Một việc đến tick.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Việc số 4 không kịp — nên?",
              "choices": [
                "Thức đêm bắt buộc",
                "Chuyển list mai",
                "Xóa list",
                "Đổ lỗi bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Thực tế giờ có hạn.",
              "feedbackWrong": "Không ép kiệt.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Việc số 4 không kịp — nên?",
              "choices": [
                "Thức đêm bắt buộc",
                "Chuyển list mai",
                "Xóa list",
                "Đổ lỗi bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Thực tế giờ có hạn.",
              "feedbackWrong": "Không ép kiệt.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "u4",
      "title": "Quan trọng vs gấp",
      "goal": "Phân biệt việc quan trọng và việc gấp — không chạy theo tiếng ping.",
      "difficulty": 2,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Tin nhắn 'trả lời ngay' không phải lúc nào quan trọng bằng bài mai kiểm tra.",
          "story": "Nam đang làm đề thì bạn gọi video — Nam bắt máy một giờ, đề dở. Sáng hôm sau kiểm tra, Nam hối vì đề chưa xong. Cô Hương vẽ ô vuông: gấp là hối thúc sắp đến hạn; quan trọng là ảnh hưởng lâu (điểm, sức khỏe, lời hứa). Tin nhắn thường gấp nhưng không luôn quan trọng. Bài kiểm tra tuần sau quan trọng hơn clip trending hôm nay. Việc 'mẹ nhờ lấy thuốc' vừa gấp vừa quan trọng — làm ngay. Dọn kho đồ chơi quan trọng ít gấp — xếp cuối tuần.",
          "explain": [
            "Gấp là cảm giác bị hối hoặc deadline sắp đến — tin 'trả lời ngay' thường thuộc loại này.",
            "Quan trọng nghĩa là bỏ việc đó thì hậu quả lớn: điểm số, lời hứa, sức khỏe người thân.",
            "Mỗi việc có thể chỉ Q, chỉ G, vừa Q vừa G, hoặc không cả hai — gắn nhãn cạnh dòng.",
            "Bài kiểm tra và ôn lâu thường quan trọng hơn clip vui hay chat meme lúc trưa."
          ],
          "examples": [
            "Kiểm tra tuần sau — Q; meme trưa — G nhẹ.",
            "Lấy thuốc mẹ — Q+G."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng việc ai hối to là quan trọng — cần hỏi hậu quả.",
            "Hay nghĩ sai rằng mọi thứ gấp đều phải làm trước bài dài hạn."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Video bạn rủ 'xem ngay' trong lúc ôn bài mai kiểm tra. Em?",
              "choices": [
                "Bỏ ôn xem luôn",
                "Tắt thông báo, ôn xong khối rồi xem ngắn",
                "Mở cả đêm",
                "Xóa bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Bài kiểm tra thuộc quan trọng hơn clip gấp giả.",
              "feedbackWrong": "Khối học cần được bảo vệ."
            }
          ],
          "idea": "Nhãn quan trọng và gấp giúp không nhảy theo tiếng chuông.",
          "tryToday": "Gắn Q hoặc G cho ba việc trên list — làm Q trước một khối học.",
          "cards": [
            {
              "id": "c1",
              "front": "Gấp",
              "back": "Hối thúc, hạn sắp tới.",
              "hint": "Tin 'ngay'"
            },
            {
              "id": "c2",
              "front": "Quan trọng",
              "back": "Ảnh hưởng lớn nếu bỏ.",
              "hint": "Kiểm tra"
            },
            {
              "id": "c3",
              "front": "Q+G",
              "back": "Vừa hạn vừa hậu quả.",
              "hint": "Thuốc mẹ"
            },
            {
              "id": "c4",
              "front": "G giả",
              "back": "Ồn nhưng ít hại.",
              "hint": "Meme trưa"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nam làm đề dở vì?",
              "choices": [
                "Hết đề",
                "Ưu tiên gấp giả (video)",
                "Mất bút",
                "Thầy hủy thi"
              ],
              "answer": 1,
              "feedbackCorrect": "G chen Q.",
              "feedbackWrong": "Bài kiểm tra thuộc Q.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Lấy thuốc mẹ nhờ thường là?",
              "choices": [
                "Chỉ vui",
                "Q+G",
                "Không quan trọng",
                "Chỉ tuần sau"
              ],
              "answer": 1,
              "feedbackCorrect": "Hạn và sức khỏe.",
              "feedbackWrong": "Làm ngay.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Kiểm tra tuần sau so meme trưa?",
              "choices": [
                "Meme quan trọng hơn",
                "Kiểm tra Q hơn",
                "Bằng nhau luôn",
                "Không học"
              ],
              "answer": 1,
              "feedbackCorrect": "Dài hạn điểm số.",
              "feedbackWrong": "Meme thường G giả.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Khối học tắt thông báo giúp?",
              "choices": [
                "Cô bắt chat",
                "Q ít bị G cắt",
                "Hết điện",
                "Không ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Bảo vệ tập trung.",
              "feedbackWrong": "G không phải lúc nào cũng trước.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Tin nhắn 'trả lời ngay' không phải lúc nào quan trọng bằng bài mai kiểm tra.",
          "story": "Nam đang làm đề thì bạn gọi video — Nam bắt máy một giờ, đề dở. Sáng hôm sau kiểm tra, Nam hối vì đề chưa xong. Cô Hương vẽ ô vuông: gấp là hối thúc sắp đến hạn; quan trọng là ảnh hưởng lâu (điểm, sức khỏe, lời hứa). Tin nhắn thường gấp nhưng không luôn quan trọng. Bài kiểm tra tuần sau quan trọng hơn clip trending hôm nay. Việc 'mẹ nhờ lấy thuốc' vừa gấp vừa quan trọng — làm ngay. Dọn kho đồ chơi quan trọng ít gấp — xếp cuối tuần. Nam lập quy tắc: khối học tắt thông báo, chỉ mẹ/ba gọi được qua. Một bài tập nhóm mai hạn — quan trọng; chat meme trưa — gấp giả. Nam viết nhãn Q (quan trọng) và G (gấp) cạnh việc trên list. Chiều Nam làm Q trước, trả lời G nhanh trong 5 phút nghỉ.",
          "explain": [
            "Gấp là cảm giác bị hối hoặc deadline sắp đến — tin 'trả lời ngay' thường thuộc loại này.",
            "Quan trọng nghĩa là bỏ việc đó thì hậu quả lớn: điểm số, lời hứa, sức khỏe người thân.",
            "Mỗi việc có thể chỉ Q, chỉ G, vừa Q vừa G, hoặc không cả hai — gắn nhãn cạnh dòng.",
            "Bài kiểm tra và ôn lâu thường quan trọng hơn clip vui hay chat meme lúc trưa."
          ],
          "examples": [
            "Kiểm tra tuần sau — Q; meme trưa — G nhẹ.",
            "Lấy thuốc mẹ — Q+G.",
            "Dọn tủ — Q, không G — cuối tuần."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng việc ai hối to là quan trọng — cần hỏi hậu quả.",
            "Hay nghĩ sai rằng mọi thứ gấp đều phải làm trước bài dài hạn."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Video bạn rủ 'xem ngay' trong lúc ôn bài mai kiểm tra. Em?",
              "choices": [
                "Bỏ ôn xem luôn",
                "Tắt thông báo, ôn xong khối rồi xem ngắn",
                "Mở cả đêm",
                "Xóa bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Bài kiểm tra thuộc quan trọng hơn clip gấp giả.",
              "feedbackWrong": "Khối học cần được bảo vệ."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Nhãn quan trọng và gấp giúp không nhảy theo tiếng chuông.",
          "tryToday": "Gắn Q hoặc G cho ba việc trên list — làm Q trước một khối học.",
          "cards": [
            {
              "id": "c1",
              "front": "Gấp",
              "back": "Hối thúc, hạn sắp tới.",
              "hint": "Tin 'ngay'"
            },
            {
              "id": "c2",
              "front": "Quan trọng",
              "back": "Ảnh hưởng lớn nếu bỏ.",
              "hint": "Kiểm tra"
            },
            {
              "id": "c3",
              "front": "Q+G",
              "back": "Vừa hạn vừa hậu quả.",
              "hint": "Thuốc mẹ"
            },
            {
              "id": "c4",
              "front": "G giả",
              "back": "Ồn nhưng ít hại.",
              "hint": "Meme trưa"
            },
            {
              "id": "c5",
              "front": "Q không G",
              "back": "Lên kế hoạch chỗ.",
              "hint": "Dọn tủ cuối tuần"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nam làm đề dở vì?",
              "choices": [
                "Hết đề",
                "Ưu tiên gấp giả (video)",
                "Mất bút",
                "Thầy hủy thi"
              ],
              "answer": 1,
              "feedbackCorrect": "G chen Q.",
              "feedbackWrong": "Bài kiểm tra thuộc Q.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Lấy thuốc mẹ nhờ thường là?",
              "choices": [
                "Chỉ vui",
                "Q+G",
                "Không quan trọng",
                "Chỉ tuần sau"
              ],
              "answer": 1,
              "feedbackCorrect": "Hạn và sức khỏe.",
              "feedbackWrong": "Làm ngay.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Kiểm tra tuần sau so meme trưa?",
              "choices": [
                "Meme quan trọng hơn",
                "Kiểm tra Q hơn",
                "Bằng nhau luôn",
                "Không học"
              ],
              "answer": 1,
              "feedbackCorrect": "Dài hạn điểm số.",
              "feedbackWrong": "Meme thường G giả.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Khối học tắt thông báo giúp?",
              "choices": [
                "Cô bắt chat",
                "Q ít bị G cắt",
                "Hết điện",
                "Không ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Bảo vệ tập trung.",
              "feedbackWrong": "G không phải lúc nào cũng trước.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Tin nhắn 'trả lời ngay' không phải lúc nào quan trọng bằng bài mai kiểm tra.",
          "story": "Nam đang làm đề thì bạn gọi video — Nam bắt máy một giờ, đề dở. Sáng hôm sau kiểm tra, Nam hối vì đề chưa xong. Cô Hương vẽ ô vuông: gấp là hối thúc sắp đến hạn; quan trọng là ảnh hưởng lâu (điểm, sức khỏe, lời hứa). Tin nhắn thường gấp nhưng không luôn quan trọng. Bài kiểm tra tuần sau quan trọng hơn clip trending hôm nay. Việc 'mẹ nhờ lấy thuốc' vừa gấp vừa quan trọng — làm ngay. Dọn kho đồ chơi quan trọng ít gấp — xếp cuối tuần. Nam lập quy tắc: khối học tắt thông báo, chỉ mẹ/ba gọi được qua. Một bài tập nhóm mai hạn — quan trọng; chat meme trưa — gấp giả. Nam viết nhãn Q (quan trọng) và G (gấp) cạnh việc trên list. Chiều Nam làm Q trước, trả lời G nhanh trong 5 phút nghỉ. Nam không còn cảm giác bị dắt mũi bởi mọi tiếng ping. Nam ghi Q+G cạnh việc mẹ nhờ — làm ngay giữa bài mà không quên. Tối Nam xem lại: nhiều G giả đã ăn mất một khối Q.",
          "explain": [
            "Gấp là cảm giác bị hối hoặc deadline sắp đến — tin 'trả lời ngay' thường thuộc loại này.",
            "Quan trọng nghĩa là bỏ việc đó thì hậu quả lớn: điểm số, lời hứa, sức khỏe người thân.",
            "Mỗi việc có thể chỉ Q, chỉ G, vừa Q vừa G, hoặc không cả hai — gắn nhãn cạnh dòng.",
            "Bài kiểm tra và ôn lâu thường quan trọng hơn clip vui hay chat meme lúc trưa."
          ],
          "examples": [
            "Kiểm tra tuần sau — Q; meme trưa — G nhẹ.",
            "Lấy thuốc mẹ — Q+G.",
            "Dọn tủ — Q, không G — cuối tuần."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng việc ai hối to là quan trọng — cần hỏi hậu quả.",
            "Hay nghĩ sai rằng mọi thứ gấp đều phải làm trước bài dài hạn."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Video bạn rủ 'xem ngay' trong lúc ôn bài mai kiểm tra. Em?",
              "choices": [
                "Bỏ ôn xem luôn",
                "Tắt thông báo, ôn xong khối rồi xem ngắn",
                "Mở cả đêm",
                "Xóa bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Bài kiểm tra thuộc quan trọng hơn clip gấp giả.",
              "feedbackWrong": "Khối học cần được bảo vệ."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Nhãn quan trọng và gấp giúp không nhảy theo tiếng chuông.",
          "tryToday": "Gắn Q hoặc G cho ba việc trên list — làm Q trước một khối học.",
          "cards": [
            {
              "id": "c4",
              "front": "G giả",
              "back": "Ồn nhưng ít hại.",
              "hint": "Meme trưa"
            },
            {
              "id": "c5",
              "front": "Q không G",
              "back": "Lên kế hoạch chỗ.",
              "hint": "Dọn tủ cuối tuần"
            },
            {
              "id": "c6",
              "front": "Gấp",
              "back": "Hối thúc, hạn sắp tới.",
              "hint": "Tin 'ngay'"
            },
            {
              "id": "c7",
              "front": "Quan trọng",
              "back": "Ảnh hưởng lớn nếu bỏ.",
              "hint": "Kiểm tra"
            },
            {
              "id": "c8",
              "front": "Q+G",
              "back": "Vừa hạn vừa hậu quả.",
              "hint": "Thuốc mẹ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nam làm đề dở vì?",
              "choices": [
                "Hết đề",
                "Ưu tiên gấp giả (video)",
                "Mất bút",
                "Thầy hủy thi"
              ],
              "answer": 1,
              "feedbackCorrect": "G chen Q.",
              "feedbackWrong": "Bài kiểm tra thuộc Q.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Lấy thuốc mẹ nhờ thường là?",
              "choices": [
                "Chỉ vui",
                "Q+G",
                "Không quan trọng",
                "Chỉ tuần sau"
              ],
              "answer": 1,
              "feedbackCorrect": "Hạn và sức khỏe.",
              "feedbackWrong": "Làm ngay.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Kiểm tra tuần sau so meme trưa?",
              "choices": [
                "Meme quan trọng hơn",
                "Kiểm tra Q hơn",
                "Bằng nhau luôn",
                "Không học"
              ],
              "answer": 1,
              "feedbackCorrect": "Dài hạn điểm số.",
              "feedbackWrong": "Meme thường G giả.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Khối học tắt thông báo giúp?",
              "choices": [
                "Cô bắt chat",
                "Q ít bị G cắt",
                "Hết điện",
                "Không ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Bảo vệ tập trung.",
              "feedbackWrong": "G không phải lúc nào cũng trước.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Khối học tắt thông báo giúp?",
              "choices": [
                "Cô bắt chat",
                "Q ít bị G cắt",
                "Hết điện",
                "Không ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Bảo vệ tập trung.",
              "feedbackWrong": "G không phải lúc nào cũng trước.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "u5",
      "title": "Kế hoạch ngày",
      "goal": "Khung ba khối trong ngày: học, nghỉ, tự do có giới hạn.",
      "difficulty": 2,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Sáng biết ba khối chính — chiều không trôi kiểu 'tới tối mới nhớ bài'.",
          "story": "Thứ Tư trước đây An về nhà không kế hoạch — game đến 21 giờ mới sợ bài. An thử kế hoạch ngày 5 phút sáng: học chính, nghỉ, tự do. An ghi khối 15h30–17h: Toán + Văn (mục tiêu một câu đã có). 17h–17h30: nghỉ snack, đi bộ quanh nhà. 17h30–19h: tự do có giới hạn (game một vòng, không cả tối). An để đồng hồ báo chuyển khối — não biết hết giờ tự do. Buổi sáng tranh thủ 20 phút việc nhẹ vì chiều đã cam kết bài.",
          "explain": [
            "Kế hoạch ngày là khung giờ gắn với việc chính — không cần lên lịch kín từng phút.",
            "Có slot nghỉ và tự do — tránh học hoặc chơi không lõi.",
            "Đặt báo hoặc nhắc khi hết khối giúp bạn giữ đúng lời hứa với chính mình.",
            "Khi lịch trường đổi, bạn có thể đổi một khối mà vẫn giữ khối học chính."
          ],
          "examples": [
            "Sáng 5': ba khối chiều trên giấy.",
            "Hẹn gọi bà lúc nghỉ 17h."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng kế hoạch ngày phải kín từng phút — khung mềm đủ.",
            "Hay nghĩ sai rằng không ghi tự do thì sẽ học nhiều hơn — thường trôi game."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Không ghi khối tự do trong ngày thường khiến game tràn sang giờ học.",
              "answer": true,
              "feedbackCorrect": "Đúng — tự do cần slot riêng.",
              "feedbackWrong": "Khung ngày giúp học và chơi có chỗ."
            }
          ],
          "idea": "Ngày có khung thì việc chính có chỗ đứng.",
          "tryToday": "Phác 3 khối hôm nay (học/nghỉ/tự do) — đặt một báo chuyển khối.",
          "cards": [
            {
              "id": "c1",
              "front": "Kế hoạch ngày",
              "back": "Khung giờ trong 24h.",
              "hint": "5' sáng"
            },
            {
              "id": "c2",
              "front": "Khối học chính",
              "back": "Mục tiêu một câu nằm đây.",
              "hint": "15h30–17h"
            },
            {
              "id": "c3",
              "front": "Slot nghỉ",
              "back": "Snack, đi bộ.",
              "hint": "30 phút"
            },
            {
              "id": "c4",
              "front": "Tự do có giới hạn",
              "back": "Game trong khối.",
              "hint": "Không cả tối"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "An trước hay game đến 21h vì?",
              "choices": [
                "Không có game",
                "Không kế hoạch ngày",
                "Hết bài",
                "Nghỉ hè"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu khung.",
              "feedbackWrong": "Tự do cần slot.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Slot tự do có giới hạn để?",
              "choices": [
                "Cấm vui",
                "Game không nuốt học",
                "Tăng điểm",
                "Không ăn"
              ],
              "answer": 1,
              "feedbackCorrect": "muốn làm trong khung.",
              "feedbackWrong": "Không tranh khối chính.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Học thêm buổi chiều — An nên?",
              "choices": [
                "Bỏ kế hoạch",
                "Rút tự do, giữ học chính",
                "Ngủ cả ngày",
                "Chỉ game"
              ],
              "answer": 1,
              "feedbackCorrect": "Linh hoạt một khối.",
              "feedbackWrong": "phải làm vẫn cần chỗ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Tick khối tối giúp?",
              "choices": [
                "Phạt",
                "Biết trượt để sửa",
                "Xóa lịch",
                "Thi thêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngày mai khung tốt hơn.",
              "feedbackWrong": "Học từ thực tế.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Sáng biết ba khối chính — chiều không trôi kiểu 'tới tối mới nhớ bài'.",
          "story": "Thứ Tư trước đây An về nhà không kế hoạch — game đến 21 giờ mới sợ bài. An thử kế hoạch ngày 5 phút sáng: học chính, nghỉ, tự do. An ghi khối 15h30–17h: Toán + Văn (mục tiêu một câu đã có). 17h–17h30: nghỉ snack, đi bộ quanh nhà. 17h30–19h: tự do có giới hạn (game một vòng, không cả tối). An để đồng hồ báo chuyển khối — não biết hết giờ tự do. Buổi sáng tranh thủ 20 phút việc nhẹ vì chiều đã cam kết bài. Một ngày có học thêm — An rút khối tự do, không bỏ hẳn kế hoạch. Tối An tick ba khối: làm được gì, trượt chỗ nào. Bà ngoại gọi giữa khối học — An hẹn gọi lại lúc nghỉ. An dán kế hoạch ngày lên tủ — cả nhà biết giờ im tiếng.",
          "explain": [
            "Kế hoạch ngày là khung giờ gắn với việc chính — không cần lên lịch kín từng phút.",
            "Có slot nghỉ và tự do — tránh học hoặc chơi không lõi.",
            "Đặt báo hoặc nhắc khi hết khối giúp bạn giữ đúng lời hứa với chính mình.",
            "Khi lịch trường đổi, bạn có thể đổi một khối mà vẫn giữ khối học chính."
          ],
          "examples": [
            "Sáng 5': ba khối chiều trên giấy.",
            "Hẹn gọi bà lúc nghỉ 17h.",
            "Học thêm: rút tự do, giữ học chính."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng kế hoạch ngày phải kín từng phút — khung mềm đủ.",
            "Hay nghĩ sai rằng không ghi tự do thì sẽ học nhiều hơn — thường trôi game."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Không ghi khối tự do trong ngày thường khiến game tràn sang giờ học.",
              "answer": true,
              "feedbackCorrect": "Đúng — tự do cần slot riêng.",
              "feedbackWrong": "Khung ngày giúp học và chơi có chỗ."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Ngày có khung thì việc chính có chỗ đứng.",
          "tryToday": "Phác 3 khối hôm nay (học/nghỉ/tự do) — đặt một báo chuyển khối.",
          "cards": [
            {
              "id": "c1",
              "front": "Kế hoạch ngày",
              "back": "Khung giờ trong 24h.",
              "hint": "5' sáng"
            },
            {
              "id": "c2",
              "front": "Khối học chính",
              "back": "Mục tiêu một câu nằm đây.",
              "hint": "15h30–17h"
            },
            {
              "id": "c3",
              "front": "Slot nghỉ",
              "back": "Snack, đi bộ.",
              "hint": "30 phút"
            },
            {
              "id": "c4",
              "front": "Tự do có giới hạn",
              "back": "Game trong khối.",
              "hint": "Không cả tối"
            },
            {
              "id": "c5",
              "front": "Báo chuyển khối",
              "back": "Hết giờ tự do.",
              "hint": "Đồng hồ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "An trước hay game đến 21h vì?",
              "choices": [
                "Không có game",
                "Không kế hoạch ngày",
                "Hết bài",
                "Nghỉ hè"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu khung.",
              "feedbackWrong": "Tự do cần slot.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Slot tự do có giới hạn để?",
              "choices": [
                "Cấm vui",
                "Game không nuốt học",
                "Tăng điểm",
                "Không ăn"
              ],
              "answer": 1,
              "feedbackCorrect": "muốn làm trong khung.",
              "feedbackWrong": "Không tranh khối chính.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Học thêm buổi chiều — An nên?",
              "choices": [
                "Bỏ kế hoạch",
                "Rút tự do, giữ học chính",
                "Ngủ cả ngày",
                "Chỉ game"
              ],
              "answer": 1,
              "feedbackCorrect": "Linh hoạt một khối.",
              "feedbackWrong": "phải làm vẫn cần chỗ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Tick khối tối giúp?",
              "choices": [
                "Phạt",
                "Biết trượt để sửa",
                "Xóa lịch",
                "Thi thêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngày mai khung tốt hơn.",
              "feedbackWrong": "Học từ thực tế.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Sáng biết ba khối chính — chiều không trôi kiểu 'tới tối mới nhớ bài'.",
          "story": "Thứ Tư trước đây An về nhà không kế hoạch — game đến 21 giờ mới sợ bài. An thử kế hoạch ngày 5 phút sáng: học chính, nghỉ, tự do. An ghi khối 15h30–17h: Toán + Văn (mục tiêu một câu đã có). 17h–17h30: nghỉ snack, đi bộ quanh nhà. 17h30–19h: tự do có giới hạn (game một vòng, không cả tối). An để đồng hồ báo chuyển khối — não biết hết giờ tự do. Buổi sáng tranh thủ 20 phút việc nhẹ vì chiều đã cam kết bài. Một ngày có học thêm — An rút khối tự do, không bỏ hẳn kế hoạch. Tối An tick ba khối: làm được gì, trượt chỗ nào. Bà ngoại gọi giữa khối học — An hẹn gọi lại lúc nghỉ. An dán kế hoạch ngày lên tủ — cả nhà biết giờ im tiếng. Sau một tuần An ngủ đúng giờ hơn vì game nằm trong khối, không tràn. An hẹn bạn chơi đúng khối tự do — bạn không gọi giữa giờ Toán nữa. Khi ốm An chỉ giữ một khối học ngắn — không vứt cả kế hoạch ngày.",
          "explain": [
            "Kế hoạch ngày là khung giờ gắn với việc chính — không cần lên lịch kín từng phút.",
            "Có slot nghỉ và tự do — tránh học hoặc chơi không lõi.",
            "Đặt báo hoặc nhắc khi hết khối giúp bạn giữ đúng lời hứa với chính mình.",
            "Khi lịch trường đổi, bạn có thể đổi một khối mà vẫn giữ khối học chính."
          ],
          "examples": [
            "Sáng 5': ba khối chiều trên giấy.",
            "Hẹn gọi bà lúc nghỉ 17h.",
            "Học thêm: rút tự do, giữ học chính."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng kế hoạch ngày phải kín từng phút — khung mềm đủ.",
            "Hay nghĩ sai rằng không ghi tự do thì sẽ học nhiều hơn — thường trôi game."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Không ghi khối tự do trong ngày thường khiến game tràn sang giờ học.",
              "answer": true,
              "feedbackCorrect": "Đúng — tự do cần slot riêng.",
              "feedbackWrong": "Khung ngày giúp học và chơi có chỗ."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Ngày có khung thì việc chính có chỗ đứng.",
          "tryToday": "Phác 3 khối hôm nay (học/nghỉ/tự do) — đặt một báo chuyển khối.",
          "cards": [
            {
              "id": "c4",
              "front": "Tự do có giới hạn",
              "back": "Game trong khối.",
              "hint": "Không cả tối"
            },
            {
              "id": "c5",
              "front": "Báo chuyển khối",
              "back": "Hết giờ tự do.",
              "hint": "Đồng hồ"
            },
            {
              "id": "c6",
              "front": "Kế hoạch ngày",
              "back": "Khung giờ trong 24h.",
              "hint": "5' sáng"
            },
            {
              "id": "c7",
              "front": "Khối học chính",
              "back": "Mục tiêu một câu nằm đây.",
              "hint": "15h30–17h"
            },
            {
              "id": "c8",
              "front": "Slot nghỉ",
              "back": "Snack, đi bộ.",
              "hint": "30 phút"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "An trước hay game đến 21h vì?",
              "choices": [
                "Không có game",
                "Không kế hoạch ngày",
                "Hết bài",
                "Nghỉ hè"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu khung.",
              "feedbackWrong": "Tự do cần slot.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Slot tự do có giới hạn để?",
              "choices": [
                "Cấm vui",
                "Game không nuốt học",
                "Tăng điểm",
                "Không ăn"
              ],
              "answer": 1,
              "feedbackCorrect": "muốn làm trong khung.",
              "feedbackWrong": "Không tranh khối chính.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Học thêm buổi chiều — An nên?",
              "choices": [
                "Bỏ kế hoạch",
                "Rút tự do, giữ học chính",
                "Ngủ cả ngày",
                "Chỉ game"
              ],
              "answer": 1,
              "feedbackCorrect": "Linh hoạt một khối.",
              "feedbackWrong": "phải làm vẫn cần chỗ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Tick khối tối giúp?",
              "choices": [
                "Phạt",
                "Biết trượt để sửa",
                "Xóa lịch",
                "Thi thêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngày mai khung tốt hơn.",
              "feedbackWrong": "Học từ thực tế.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Tick khối tối giúp?",
              "choices": [
                "Phạt",
                "Biết trượt để sửa",
                "Xóa lịch",
                "Thi thêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngày mai khung tốt hơn.",
              "feedbackWrong": "Học từ thực tế.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "u6",
      "title": "Kế hoạch tuần siêu ngắn",
      "goal": "Neo tuần ngắn và chuẩn bị đầu tuần.",
      "difficulty": 3,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Không cần bảng dài — năm dòng cho cả tuần đủ để không bất ngờ bài kiểm tra.",
          "story": "Chủ nhật tối, Vy nhìn lịch trống — sợ quên bài Tập đọc thứ Hai. Vy mở trang tuần, chỉ điền siêu ngắn: kiểm tra Toán thứ Năm, nộp nhóm thứ Tư, đi thư viện thứ Bảy. Thêm một cột 'chuẩn bị tối Chủ nhật': photo dự án, sạc pin loa. Vy không lên kế hoạch từng phút — chỉ neo và hạn. Thứ Hai Vy mở trang — đọc neo tuần rồi viết kế hoạch ngày. Giữa tuần có thi đột xuất — Vy thêm một dòng, bớt một việc vui cuối tuần. Vy chia nhỏ dự án: thứ Ba phần 1, thứ Năm phần 2, không ôm Chủ nhật.",
          "explain": [
            "Kế hoạch tuần ngắn: neo + hạn, không chi tiết phút.",
            "Tối Chủ nhật chuẩn bị đồ và ảnh dự án giúp thứ Hai không vội vàng lục đồ.",
            "Sáng đọc neo tuần rồi viết kế hoạch ngày — không phải lập lại cả tuần mỗi sáng.",
            "Thi đột xuất hay hẹn mới: thêm hoặc sửa một dòng giữa tuần là bình thường."
          ],
          "examples": [
            "5 dòng: thi, nộp, CLB, thư viện, nghỉ.",
            "Chuẩn bị tối CN: photo + sạc pin."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng tuần phải lập như thời khóa biểu trường — ngắn là đủ.",
            "Hay nghĩ sai rằng lập tuần xong không được sửa — sửa khi có thi đột xuất."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Chủ nhật tối nên:",
              "items": [
                "Đọc neo tuần",
                "Chuẩn bị đồ thứ Hai",
                "Gạch việc xong tuần",
                "Thở trước khi ghi nếu đang căng"
              ],
              "correctOrder": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Bình tĩnh rồi nhìn bản đồ tuần và đồ cần mang.",
              "feedbackWrong": "Nhảy vào ghi khi căng dễ bỏ hết."
            }
          ],
          "idea": "Tuần ngắn là bản đồ; ngày là bước chân cụ thể.",
          "tryToday": "Ghi 3 neo cho tuần này (hạn hoặc sự kiện) — tối đọc lại một lần.",
          "cards": [
            {
              "id": "c1",
              "front": "Neo tuần",
              "back": "Việc/hạn lớn trong 7 ngày.",
              "hint": "5 dòng"
            },
            {
              "id": "c2",
              "front": "Chuẩn bị CN",
              "back": "Đồ cho thứ Hai.",
              "hint": "Photo dự án"
            },
            {
              "id": "c3",
              "front": "Không từng phút",
              "back": "Tuần chỉ cần hạn lớn, không chia từng phút.",
              "hint": "Siêu ngắn"
            },
            {
              "id": "c4",
              "front": "Ngày từ tuần",
              "back": "Sáng đọc neo rồi kế hoạch ngày.",
              "hint": "Thứ Hai"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Vy sợ thứ Hai vì?",
              "choices": [
                "Không đi học",
                "Không neo tuần cho kiểm tra",
                "Hết sách",
                "Trường đóng"
              ],
              "answer": 1,
              "feedbackCorrect": "Tuần ngắn nhắc hạn.",
              "feedbackWrong": "Chủ nhật 5' đủ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Kế hoạch tuần siêu ngắn gồm?",
              "choices": [
                "Mỗi phút 7 ngày",
                "Neo và hạn chính",
                "Chỉ game",
                "Không sửa"
              ],
              "answer": 1,
              "feedbackCorrect": "Bản đồ nhẹ.",
              "feedbackWrong": "Chi tiết để cho ngày.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Thi đột xuất giữa tuần?",
              "choices": [
                "Xóa kế hoạch",
                "Thêm dòng, điều chỉnh",
                "Bỏ học",
                "Không ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Kế hoạch sống.",
              "feedbackWrong": "Sửa không thất bại.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Chuẩn bị tối Chủ nhật phục vụ?",
              "choices": [
                "Chỉ giặt quần",
                "Đầu tuần không hốt",
                "Thi lại",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Sáng Mai mượt.",
              "feedbackWrong": "Photo, pin, đồ.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Không cần bảng dài — năm dòng cho cả tuần đủ để không bất ngờ bài kiểm tra.",
          "story": "Chủ nhật tối, Vy nhìn lịch trống — sợ quên bài Tập đọc thứ Hai. Vy mở trang tuần, chỉ điền siêu ngắn: kiểm tra Toán thứ Năm, nộp nhóm thứ Tư, đi thư viện thứ Bảy. Thêm một cột 'chuẩn bị tối Chủ nhật': photo dự án, sạc pin loa. Vy không lên kế hoạch từng phút — chỉ neo và hạn. Thứ Hai Vy mở trang — đọc neo tuần rồi viết kế hoạch ngày. Giữa tuần có thi đột xuất — Vy thêm một dòng, bớt một việc vui cuối tuần. Vy chia nhỏ dự án: thứ Ba phần 1, thứ Năm phần 2, không ôm Chủ nhật. Bạn nhóm cùng xem một dòng 'nộp T4' — nhắc nhau sớm. Cuối tuần Vy gạch dòng xong, ghi một dòng học được cho tuần sau. Kế hoạch tuần ngắn nằm cạnh lịch gia đình — tránh hẹn trùng. Vy không viết tuần khi đang căng — thở 5 phút rồi mới ghi.",
          "explain": [
            "Kế hoạch tuần ngắn: neo + hạn, không chi tiết phút.",
            "Tối Chủ nhật chuẩn bị đồ và ảnh dự án giúp thứ Hai không vội vàng lục đồ.",
            "Sáng đọc neo tuần rồi viết kế hoạch ngày — không phải lập lại cả tuần mỗi sáng.",
            "Thi đột xuất hay hẹn mới: thêm hoặc sửa một dòng giữa tuần là bình thường."
          ],
          "examples": [
            "5 dòng: thi, nộp, CLB, thư viện, nghỉ.",
            "Chuẩn bị tối CN: photo + sạc pin.",
            "T3–T5 chia dự án hai phần."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng tuần phải lập như thời khóa biểu trường — ngắn là đủ.",
            "Hay nghĩ sai rằng lập tuần xong không được sửa — sửa khi có thi đột xuất."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Chủ nhật tối nên:",
              "items": [
                "Đọc neo tuần",
                "Chuẩn bị đồ thứ Hai",
                "Gạch việc xong tuần",
                "Thở trước khi ghi nếu đang căng"
              ],
              "correctOrder": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Bình tĩnh rồi nhìn bản đồ tuần và đồ cần mang.",
              "feedbackWrong": "Nhảy vào ghi khi căng dễ bỏ hết."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Tuần ngắn là bản đồ; ngày là bước chân cụ thể.",
          "tryToday": "Ghi 3 neo cho tuần này (hạn hoặc sự kiện) — tối đọc lại một lần.",
          "cards": [
            {
              "id": "c1",
              "front": "Neo tuần",
              "back": "Việc/hạn lớn trong 7 ngày.",
              "hint": "5 dòng"
            },
            {
              "id": "c2",
              "front": "Chuẩn bị CN",
              "back": "Đồ cho thứ Hai.",
              "hint": "Photo dự án"
            },
            {
              "id": "c3",
              "front": "Không từng phút",
              "back": "Tuần chỉ cần hạn lớn, không chia từng phút.",
              "hint": "Siêu ngắn"
            },
            {
              "id": "c4",
              "front": "Ngày từ tuần",
              "back": "Sáng đọc neo rồi kế hoạch ngày.",
              "hint": "Thứ Hai"
            },
            {
              "id": "c5",
              "front": "Cập nhật giữa tuần",
              "back": "Thi đột xuất → thêm dòng.",
              "hint": "Linh hoạt"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Vy sợ thứ Hai vì?",
              "choices": [
                "Không đi học",
                "Không neo tuần cho kiểm tra",
                "Hết sách",
                "Trường đóng"
              ],
              "answer": 1,
              "feedbackCorrect": "Tuần ngắn nhắc hạn.",
              "feedbackWrong": "Chủ nhật 5' đủ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Kế hoạch tuần siêu ngắn gồm?",
              "choices": [
                "Mỗi phút 7 ngày",
                "Neo và hạn chính",
                "Chỉ game",
                "Không sửa"
              ],
              "answer": 1,
              "feedbackCorrect": "Bản đồ nhẹ.",
              "feedbackWrong": "Chi tiết để cho ngày.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Thi đột xuất giữa tuần?",
              "choices": [
                "Xóa kế hoạch",
                "Thêm dòng, điều chỉnh",
                "Bỏ học",
                "Không ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Kế hoạch sống.",
              "feedbackWrong": "Sửa không thất bại.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Chuẩn bị tối Chủ nhật phục vụ?",
              "choices": [
                "Chỉ giặt quần",
                "Đầu tuần không hốt",
                "Thi lại",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Sáng Mai mượt.",
              "feedbackWrong": "Photo, pin, đồ.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Không cần bảng dài — năm dòng cho cả tuần đủ để không bất ngờ bài kiểm tra.",
          "story": "Chủ nhật tối, Vy nhìn lịch trống — sợ quên bài Tập đọc thứ Hai. Vy mở trang tuần, chỉ điền siêu ngắn: kiểm tra Toán thứ Năm, nộp nhóm thứ Tư, đi thư viện thứ Bảy. Thêm một cột 'chuẩn bị tối Chủ nhật': photo dự án, sạc pin loa. Vy không lên kế hoạch từng phút — chỉ neo và hạn. Thứ Hai Vy mở trang — đọc neo tuần rồi viết kế hoạch ngày. Giữa tuần có thi đột xuất — Vy thêm một dòng, bớt một việc vui cuối tuần. Vy chia nhỏ dự án: thứ Ba phần 1, thứ Năm phần 2, không ôm Chủ nhật. Bạn nhóm cùng xem một dòng 'nộp T4' — nhắc nhau sớm. Cuối tuần Vy gạch dòng xong, ghi một dòng học được cho tuần sau. Kế hoạch tuần ngắn nằm cạnh lịch gia đình — tránh hẹn trùng. Vy không viết tuần khi đang căng — thở 5 phút rồi mới ghi. Sau một tháng Vy ít 'ôi không nhớ có kiểm tra' hơn hẳn. Vy dán neo tuần cạnh lịch sinh hoạt gia đình — tránh hẹn trùng. Thi đột xuất thứ Tư Vy thêm dòng ôn — bớt một việc vui không hạn.",
          "explain": [
            "Kế hoạch tuần ngắn: neo + hạn, không chi tiết phút.",
            "Tối Chủ nhật chuẩn bị đồ và ảnh dự án giúp thứ Hai không vội vàng lục đồ.",
            "Sáng đọc neo tuần rồi viết kế hoạch ngày — không phải lập lại cả tuần mỗi sáng.",
            "Thi đột xuất hay hẹn mới: thêm hoặc sửa một dòng giữa tuần là bình thường."
          ],
          "examples": [
            "5 dòng: thi, nộp, CLB, thư viện, nghỉ.",
            "Chuẩn bị tối CN: photo + sạc pin.",
            "T3–T5 chia dự án hai phần."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng tuần phải lập như thời khóa biểu trường — ngắn là đủ.",
            "Hay nghĩ sai rằng lập tuần xong không được sửa — sửa khi có thi đột xuất."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Chủ nhật tối nên:",
              "items": [
                "Đọc neo tuần",
                "Chuẩn bị đồ thứ Hai",
                "Gạch việc xong tuần",
                "Thở trước khi ghi nếu đang căng"
              ],
              "correctOrder": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Bình tĩnh rồi nhìn bản đồ tuần và đồ cần mang.",
              "feedbackWrong": "Nhảy vào ghi khi căng dễ bỏ hết."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Tuần ngắn là bản đồ; ngày là bước chân cụ thể.",
          "tryToday": "Ghi 3 neo cho tuần này (hạn hoặc sự kiện) — tối đọc lại một lần.",
          "cards": [
            {
              "id": "c4",
              "front": "Ngày từ tuần",
              "back": "Sáng đọc neo rồi kế hoạch ngày.",
              "hint": "Thứ Hai"
            },
            {
              "id": "c5",
              "front": "Cập nhật giữa tuần",
              "back": "Thi đột xuất → thêm dòng.",
              "hint": "Linh hoạt"
            },
            {
              "id": "c6",
              "front": "Neo tuần",
              "back": "Việc/hạn lớn trong 7 ngày.",
              "hint": "5 dòng"
            },
            {
              "id": "c7",
              "front": "Chuẩn bị CN",
              "back": "Đồ cho thứ Hai.",
              "hint": "Photo dự án"
            },
            {
              "id": "c8",
              "front": "Không từng phút",
              "back": "Tuần chỉ cần hạn lớn, không chia từng phút.",
              "hint": "Siêu ngắn"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Vy sợ thứ Hai vì?",
              "choices": [
                "Không đi học",
                "Không neo tuần cho kiểm tra",
                "Hết sách",
                "Trường đóng"
              ],
              "answer": 1,
              "feedbackCorrect": "Tuần ngắn nhắc hạn.",
              "feedbackWrong": "Chủ nhật 5' đủ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Kế hoạch tuần siêu ngắn gồm?",
              "choices": [
                "Mỗi phút 7 ngày",
                "Neo và hạn chính",
                "Chỉ game",
                "Không sửa"
              ],
              "answer": 1,
              "feedbackCorrect": "Bản đồ nhẹ.",
              "feedbackWrong": "Chi tiết để cho ngày.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Thi đột xuất giữa tuần?",
              "choices": [
                "Xóa kế hoạch",
                "Thêm dòng, điều chỉnh",
                "Bỏ học",
                "Không ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Kế hoạch sống.",
              "feedbackWrong": "Sửa không thất bại.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Chuẩn bị tối Chủ nhật phục vụ?",
              "choices": [
                "Chỉ giặt quần",
                "Đầu tuần không hốt",
                "Thi lại",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Sáng Mai mượt.",
              "feedbackWrong": "Photo, pin, đồ.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Chuẩn bị tối Chủ nhật phục vụ?",
              "choices": [
                "Chỉ giặt quần",
                "Đầu tuần không hốt",
                "Thi lại",
                "Hết wifi"
              ],
              "answer": 1,
              "feedbackCorrect": "Sáng Mai mượt.",
              "feedbackWrong": "Photo, pin, đồ.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "u7",
      "title": "Chuẩn bị đồ trước",
      "goal": "Chuẩn bị đồ tối cho sáng mai không vội.",
      "difficulty": 3,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Sáng tìm sách trong ba mống — tối trước xếp sẵn tiết kiệm cả giọng và giờ.",
          "story": "Một buổi Quân muộn 15 phút vì lục cặp không thấy hộp màu thí nghiệm. Cô kể chuyện 'tối trước là giờ vàng chuẩn bị' — Quân thử. 21 giờ Quân mở thời khóa biểu ngày mai: sách, vở, đồ dự án vào một góc bàn. Áo PE và giày để cạnh cửa — không soạn lúc ăn sáng vội. Quân sạc máy tính và đặt cặp quanh cửa để không quên. Túi đựng thẻ ôn để trong ngăn cặp — chiều chỉ cầm túi. Nhà có quy tắc: ai dùng đồ dự án phải trả lại góc 'mai đi học'.",
          "explain": [
            "Chuẩn bị tối là xếp sách, đồ dự án và đồ cần mang cho sáng hôm sau.",
            "Góc cố định 'mai đi học' trên bàn — cả nhà biết không lấy nhầm đồ học.",
            "Tối thiểu khi mệt: sách + đồ không thay thế được.",
            "Checklist nhóm tối trước họp giúp mọi người thấy ai còn thiếu gì mang theo."
          ],
          "examples": [
            "Góc bàn: sách TKB mai + hộp màu.",
            "Áo PE cạnh cửa."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng chuẩn bị là việc sáng — sáng hay vội và quên.",
            "Hay nghĩ sai rằng chuẩn bị phải hoàn hảo mọi đồ — tối thiểu vẫn cứu."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Tối mệt, chưa chuẩn bị cặp — sáng mai có thí nghiệm. Em?",
              "choices": [
                "Bỏ hẳn",
                "Tối thiểu: sách và đồ thí nghiệm vào góc bàn",
                "Học đêm thay",
                "Đổ lỗi mẹ"
              ],
              "answer": 1,
              "feedbackCorrect": "Tối thiểu vẫn cứu sáng vội.",
              "feedbackWrong": "Hoàn hảo không bắt buộc mỗi tối."
            }
          ],
          "idea": "Tối xếp sẵn là quà tặng cho sáng mai bản thân.",
          "tryToday": "5 phút tối: đặt sách và một đồ cần mai vào góc 'đi học'.",
          "cards": [
            {
              "id": "c1",
              "front": "Giờ vàng tối",
              "back": "Não tỉnh chuẩn bị.",
              "hint": "21h"
            },
            {
              "id": "c2",
              "front": "Góc mai đi học",
              "back": "Sách + đồ đặt sẵn.",
              "hint": "Một chỗ bàn"
            },
            {
              "id": "c3",
              "front": "Áo giày cửa",
              "back": "Không soạn lúc ăn sáng.",
              "hint": "PE"
            },
            {
              "id": "c4",
              "front": "Sạc + cặp cửa",
              "back": "Nhìn là nhớ mang.",
              "hint": "Laptop"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Quân muộn vì?",
              "choices": [
                "Không có xe",
                "Tìm đồ sáng vội",
                "Thầy đến muộn",
                "Hết cơm"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu chuẩn bị tối.",
              "feedbackWrong": "Góc sẵn giảm lục.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Góc 'mai đi học' nên có?",
              "choices": [
                "Chỉ đồ chơi",
                "Sách và đồ cần theo TKB",
                "Rỗng",
                "Chỉ quần tối"
              ],
              "answer": 1,
              "feedbackCorrect": "Theo lịch ngày sau.",
              "feedbackWrong": "Nhìn một chỗ biết mang gì.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Mệt tối — chuẩn bị?",
              "choices": [
                "Bỏ hẳn",
                "Tối thiểu sách + đồ bắt buộc",
                "Soạn cả tủ",
                "Học đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Duy trì nhịp.",
              "feedbackWrong": "Hoàn hảo không bắt buộc.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sạc máy đặt cạnh cửa để?",
              "choices": [
                "Trang trí",
                "Không quên mang/cắm",
                "Chơi game",
                "Tắt điện"
              ],
              "answer": 1,
              "feedbackCorrect": "Cue trước khi ra.",
              "feedbackWrong": "Môi trường nhắc hành động.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Sáng tìm sách trong ba mống — tối trước xếp sẵn tiết kiệm cả giọng và giờ.",
          "story": "Một buổi Quân muộn 15 phút vì lục cặp không thấy hộp màu thí nghiệm. Cô kể chuyện 'tối trước là giờ vàng chuẩn bị' — Quân thử. 21 giờ Quân mở thời khóa biểu ngày mai: sách, vở, đồ dự án vào một góc bàn. Áo PE và giày để cạnh cửa — không soạn lúc ăn sáng vội. Quân sạc máy tính và đặt cặp quanh cửa để không quên. Túi đựng thẻ ôn để trong ngăn cặp — chiều chỉ cầm túi. Nhà có quy tắc: ai dùng đồ dự án phải trả lại góc 'mai đi học'. Em gái Quân lấy nhầm keo — Quân dán tên lên hộp, giảm cãi. Một đêm Quân mệt — chuẩn bị tối thiểu: sách + đồ dự án, bỏ quần áo mai soạn sáng. Sáng Quân đến sớm 10 phút, thở nhẹ trước tiết. Bạn nhóm gửi checklist chung tối trước họp — ai thiếu ai biết.",
          "explain": [
            "Chuẩn bị tối là xếp sách, đồ dự án và đồ cần mang cho sáng hôm sau.",
            "Góc cố định 'mai đi học' trên bàn — cả nhà biết không lấy nhầm đồ học.",
            "Tối thiểu khi mệt: sách + đồ không thay thế được.",
            "Checklist nhóm tối trước họp giúp mọi người thấy ai còn thiếu gì mang theo."
          ],
          "examples": [
            "Góc bàn: sách TKB mai + hộp màu.",
            "Áo PE cạnh cửa.",
            "Checklist nhóm trước họp online."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng chuẩn bị là việc sáng — sáng hay vội và quên.",
            "Hay nghĩ sai rằng chuẩn bị phải hoàn hảo mọi đồ — tối thiểu vẫn cứu."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Tối mệt, chưa chuẩn bị cặp — sáng mai có thí nghiệm. Em?",
              "choices": [
                "Bỏ hẳn",
                "Tối thiểu: sách và đồ thí nghiệm vào góc bàn",
                "Học đêm thay",
                "Đổ lỗi mẹ"
              ],
              "answer": 1,
              "feedbackCorrect": "Tối thiểu vẫn cứu sáng vội.",
              "feedbackWrong": "Hoàn hảo không bắt buộc mỗi tối."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Tối xếp sẵn là quà tặng cho sáng mai bản thân.",
          "tryToday": "5 phút tối: đặt sách và một đồ cần mai vào góc 'đi học'.",
          "cards": [
            {
              "id": "c1",
              "front": "Giờ vàng tối",
              "back": "Não tỉnh chuẩn bị.",
              "hint": "21h"
            },
            {
              "id": "c2",
              "front": "Góc mai đi học",
              "back": "Sách + đồ đặt sẵn.",
              "hint": "Một chỗ bàn"
            },
            {
              "id": "c3",
              "front": "Áo giày cửa",
              "back": "Không soạn lúc ăn sáng.",
              "hint": "PE"
            },
            {
              "id": "c4",
              "front": "Sạc + cặp cửa",
              "back": "Nhìn là nhớ mang.",
              "hint": "Laptop"
            },
            {
              "id": "c5",
              "front": "Túi thẻ ôn",
              "back": "Trong ngăn cặp.",
              "hint": "Chiều ôn"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Quân muộn vì?",
              "choices": [
                "Không có xe",
                "Tìm đồ sáng vội",
                "Thầy đến muộn",
                "Hết cơm"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu chuẩn bị tối.",
              "feedbackWrong": "Góc sẵn giảm lục.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Góc 'mai đi học' nên có?",
              "choices": [
                "Chỉ đồ chơi",
                "Sách và đồ cần theo TKB",
                "Rỗng",
                "Chỉ quần tối"
              ],
              "answer": 1,
              "feedbackCorrect": "Theo lịch ngày sau.",
              "feedbackWrong": "Nhìn một chỗ biết mang gì.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Mệt tối — chuẩn bị?",
              "choices": [
                "Bỏ hẳn",
                "Tối thiểu sách + đồ bắt buộc",
                "Soạn cả tủ",
                "Học đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Duy trì nhịp.",
              "feedbackWrong": "Hoàn hảo không bắt buộc.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sạc máy đặt cạnh cửa để?",
              "choices": [
                "Trang trí",
                "Không quên mang/cắm",
                "Chơi game",
                "Tắt điện"
              ],
              "answer": 1,
              "feedbackCorrect": "Cue trước khi ra.",
              "feedbackWrong": "Môi trường nhắc hành động.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Sáng tìm sách trong ba mống — tối trước xếp sẵn tiết kiệm cả giọng và giờ.",
          "story": "Một buổi Quân muộn 15 phút vì lục cặp không thấy hộp màu thí nghiệm. Cô kể chuyện 'tối trước là giờ vàng chuẩn bị' — Quân thử. 21 giờ Quân mở thời khóa biểu ngày mai: sách, vở, đồ dự án vào một góc bàn. Áo PE và giày để cạnh cửa — không soạn lúc ăn sáng vội. Quân sạc máy tính và đặt cặp quanh cửa để không quên. Túi đựng thẻ ôn để trong ngăn cặp — chiều chỉ cầm túi. Nhà có quy tắc: ai dùng đồ dự án phải trả lại góc 'mai đi học'. Em gái Quân lấy nhầm keo — Quân dán tên lên hộp, giảm cãi. Một đêm Quân mệt — chuẩn bị tối thiểu: sách + đồ dự án, bỏ quần áo mai soạn sáng. Sáng Quân đến sớm 10 phút, thở nhẹ trước tiết. Bạn nhóm gửi checklist chung tối trước họp — ai thiếu ai biết. Quân ghi: chuẩn bị không phải siêng thêm — làm khi não còn tỉnh tối. Quân checklist nhóm online — thấy mình thiếu pin loa trước khi ngủ. Sáng Quân đến sớm giúp bạn kê bàn — cảm giác nhẹ vì tối đã chuẩn bị.",
          "explain": [
            "Chuẩn bị tối là xếp sách, đồ dự án và đồ cần mang cho sáng hôm sau.",
            "Góc cố định 'mai đi học' trên bàn — cả nhà biết không lấy nhầm đồ học.",
            "Tối thiểu khi mệt: sách + đồ không thay thế được.",
            "Checklist nhóm tối trước họp giúp mọi người thấy ai còn thiếu gì mang theo."
          ],
          "examples": [
            "Góc bàn: sách TKB mai + hộp màu.",
            "Áo PE cạnh cửa.",
            "Checklist nhóm trước họp online."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng chuẩn bị là việc sáng — sáng hay vội và quên.",
            "Hay nghĩ sai rằng chuẩn bị phải hoàn hảo mọi đồ — tối thiểu vẫn cứu."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Tối mệt, chưa chuẩn bị cặp — sáng mai có thí nghiệm. Em?",
              "choices": [
                "Bỏ hẳn",
                "Tối thiểu: sách và đồ thí nghiệm vào góc bàn",
                "Học đêm thay",
                "Đổ lỗi mẹ"
              ],
              "answer": 1,
              "feedbackCorrect": "Tối thiểu vẫn cứu sáng vội.",
              "feedbackWrong": "Hoàn hảo không bắt buộc mỗi tối."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Tối xếp sẵn là quà tặng cho sáng mai bản thân.",
          "tryToday": "5 phút tối: đặt sách và một đồ cần mai vào góc 'đi học'.",
          "cards": [
            {
              "id": "c4",
              "front": "Sạc + cặp cửa",
              "back": "Nhìn là nhớ mang.",
              "hint": "Laptop"
            },
            {
              "id": "c5",
              "front": "Túi thẻ ôn",
              "back": "Trong ngăn cặp.",
              "hint": "Chiều ôn"
            },
            {
              "id": "c6",
              "front": "Giờ vàng tối",
              "back": "Não tỉnh chuẩn bị.",
              "hint": "21h"
            },
            {
              "id": "c7",
              "front": "Góc mai đi học",
              "back": "Sách + đồ đặt sẵn.",
              "hint": "Một chỗ bàn"
            },
            {
              "id": "c8",
              "front": "Áo giày cửa",
              "back": "Không soạn lúc ăn sáng.",
              "hint": "PE"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Quân muộn vì?",
              "choices": [
                "Không có xe",
                "Tìm đồ sáng vội",
                "Thầy đến muộn",
                "Hết cơm"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu chuẩn bị tối.",
              "feedbackWrong": "Góc sẵn giảm lục.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Góc 'mai đi học' nên có?",
              "choices": [
                "Chỉ đồ chơi",
                "Sách và đồ cần theo TKB",
                "Rỗng",
                "Chỉ quần tối"
              ],
              "answer": 1,
              "feedbackCorrect": "Theo lịch ngày sau.",
              "feedbackWrong": "Nhìn một chỗ biết mang gì.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Mệt tối — chuẩn bị?",
              "choices": [
                "Bỏ hẳn",
                "Tối thiểu sách + đồ bắt buộc",
                "Soạn cả tủ",
                "Học đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Duy trì nhịp.",
              "feedbackWrong": "Hoàn hảo không bắt buộc.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sạc máy đặt cạnh cửa để?",
              "choices": [
                "Trang trí",
                "Không quên mang/cắm",
                "Chơi game",
                "Tắt điện"
              ],
              "answer": 1,
              "feedbackCorrect": "Cue trước khi ra.",
              "feedbackWrong": "Môi trường nhắc hành động.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Sạc máy đặt cạnh cửa để?",
              "choices": [
                "Trang trí",
                "Không quên mang/cắm",
                "Chơi game",
                "Tắt điện"
              ],
              "answer": 1,
              "feedbackCorrect": "Cue trước khi ra.",
              "feedbackWrong": "Môi trường nhắc hành động.",
              "kind": "scenario"
            }
          ]
        }
      }
    },
    {
      "id": "u8",
      "title": "Xem lại cuối ngày",
      "goal": "Xem lại ba phút cuối ngày — tick, trượt, bước mai.",
      "difficulty": 3,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Ba phút tối nhìn lại: việc nào xong, trượt vì gì — ngày sau khôn hơn, không tự trách dai.",
          "story": "Hằng hay ngủ với cảm giác 'hôm nay lại không xong' mà không biết vì sao. Chị dạy xem lại cuối ngày: tick xanh, ghi một dòng trượt, một điều mai thử khác. Hằng ngồi 3 phút trước đánh răng: mục tiêu chính đã tick — vui. Việc số 2 trượt vì game kéo dài — Hằng ghi 'đặt báo hết khối tự do'. Không viết cả trang tự trách — chỉ một nhận xét có hành động. Hằng khen mình một việc nhỏ làm tốt (trả lời bà lúc nghỉ). Mai Hằng đọc dòng 'thử khác' trước khi mở máy.",
          "explain": [
            "Xem lại cuối ngày: tick việc xong, ghi một dòng trượt và bài học ngắn cho mai.",
            "Chỉ mất khoảng 3–5 phút — không viết trang dài tự trách trước khi đi ngủ.",
            "Ghi một hành động cụ thể cho ngày mai, ví dụ đặt báo khi hết giờ chơi game.",
            "Nối vài dòng trượt cuối tuần — thấy lặp lại thì sửa môi trường (tắt thông báo)."
          ],
          "examples": [
            "Tick mục tiêu; trượt số 2 — ghi 'báo hết game'.",
            "Khen một việc nhỏ tốt."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng xem lại là tự mắng đến khuya — một dòng đủ.",
            "Hay nghĩ sai rằng ngày trượt thì mai bỏ kế hoạch — mai chỉ một bước sửa."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Xem lại cuối ngày là viết trang tự trách dài.",
              "answer": false,
              "feedbackCorrect": "Đúng — tick, một dòng trượt, một bước mai là đủ.",
              "feedbackWrong": "Ba phút khép ngày nhẹ hơn."
            }
          ],
          "idea": "Cuối ngày khép sổ nhẹ — mai mở trang mới có chỉ dẫn.",
          "tryToday": "Trước khi ngủ: tick việc chính, ghi một dòng 'mai thử khác'.",
          "cards": [
            {
              "id": "c1",
              "front": "Xem lại 3'",
              "back": "Cuối ngày ngắn gọn.",
              "hint": "Trước đánh răng"
            },
            {
              "id": "c2",
              "front": "Tick xanh",
              "back": "Việc đã xong.",
              "hint": "Mục tiêu chính"
            },
            {
              "id": "c3",
              "front": "Một dòng trượt",
              "back": "Vì sao, không đổ cả tối.",
              "hint": "Game kéo dài"
            },
            {
              "id": "c4",
              "front": "Mai thử khác",
              "back": "Hành động cụ thể.",
              "hint": "Báo hết tự do"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hằng ngủ bực vì?",
              "choices": [
                "Không ngủ",
                "Không biết trượt đâu",
                "Mưa",
                "Hết giường"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu xem lại.",
              "feedbackWrong": "3' làm rõ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Xem lại tốt gồm?",
              "choices": [
                "Trang tự trách",
                "Tick + một dòng trượt + mai thử",
                "Chỉ game",
                "Xóa list"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngắn có hành động.",
              "feedbackWrong": "Không kéo dài phán xét.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Pattern 'notify game' dẫn tới?",
              "choices": [
                "Bỏ học",
                "Tắt thông báo khối học",
                "Thức đêm",
                "Mua máy"
              ],
              "answer": 1,
              "feedbackCorrect": "Sửa hệ thống.",
              "feedbackWrong": "Ý chí một mình mệt.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Ngày trượt — mai nên?",
              "choices": [
                "Bỏ kế hoạch",
                "Một bước sửa từ dòng 'thử khác'",
                "Than cả tuần",
                "Không ghi"
              ],
              "answer": 1,
              "feedbackCorrect": "Tiến từng bước.",
              "feedbackWrong": "Không all-or-nothing.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Ba phút tối nhìn lại: việc nào xong, trượt vì gì — ngày sau khôn hơn, không tự trách dai.",
          "story": "Hằng hay ngủ với cảm giác 'hôm nay lại không xong' mà không biết vì sao. Chị dạy xem lại cuối ngày: tick xanh, ghi một dòng trượt, một điều mai thử khác. Hằng ngồi 3 phút trước đánh răng: mục tiêu chính đã tick — vui. Việc số 2 trượt vì game kéo dài — Hằng ghi 'đặt báo hết khối tự do'. Không viết cả trang tự trách — chỉ một nhận xét có hành động. Hằng khen mình một việc nhỏ làm tốt (trả lời bà lúc nghỉ). Mai Hằng đọc dòng 'thử khác' trước khi mở máy. Cuối tuần Hằng nối ba dòng trượt — thấy pattern 'thông báo game'. Pattern đó dẫn tới quy tắc tắt notify khối học — không phải ý chí suốt. Hằng chia sẻ với mẹ một điều học được — không chỉ than. Một ngày xấu vẫn kết thúc bằng 'mai thử một bước' thay vì bỏ kế hoạch.",
          "explain": [
            "Xem lại cuối ngày: tick việc xong, ghi một dòng trượt và bài học ngắn cho mai.",
            "Chỉ mất khoảng 3–5 phút — không viết trang dài tự trách trước khi đi ngủ.",
            "Ghi một hành động cụ thể cho ngày mai, ví dụ đặt báo khi hết giờ chơi game.",
            "Nối vài dòng trượt cuối tuần — thấy lặp lại thì sửa môi trường (tắt thông báo)."
          ],
          "examples": [
            "Tick mục tiêu; trượt số 2 — ghi 'báo hết game'.",
            "Khen một việc nhỏ tốt.",
            "CN nối ba dòng — thấy notify game."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng xem lại là tự mắng đến khuya — một dòng đủ.",
            "Hay nghĩ sai rằng ngày trượt thì mai bỏ kế hoạch — mai chỉ một bước sửa."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Xem lại cuối ngày là viết trang tự trách dài.",
              "answer": false,
              "feedbackCorrect": "Đúng — tick, một dòng trượt, một bước mai là đủ.",
              "feedbackWrong": "Ba phút khép ngày nhẹ hơn."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ghi việc xong mà chưa xếp thứ tự vẫn dễ đứng im trước bàn.",
              "answer": true,
              "feedbackCorrect": "Đúng — list cần lộ trình.",
              "feedbackWrong": "Liệt kê và xếp thứ tự là hai bước."
            }
          ],
          "idea": "Cuối ngày khép sổ nhẹ — mai mở trang mới có chỉ dẫn.",
          "tryToday": "Trước khi ngủ: tick việc chính, ghi một dòng 'mai thử khác'.",
          "cards": [
            {
              "id": "c1",
              "front": "Xem lại 3'",
              "back": "Cuối ngày ngắn gọn.",
              "hint": "Trước đánh răng"
            },
            {
              "id": "c2",
              "front": "Tick xanh",
              "back": "Việc đã xong.",
              "hint": "Mục tiêu chính"
            },
            {
              "id": "c3",
              "front": "Một dòng trượt",
              "back": "Vì sao, không đổ cả tối.",
              "hint": "Game kéo dài"
            },
            {
              "id": "c4",
              "front": "Mai thử khác",
              "back": "Hành động cụ thể.",
              "hint": "Báo hết tự do"
            },
            {
              "id": "c5",
              "front": "Khen nhỏ",
              "back": "Một việc làm tốt.",
              "hint": "Gọi bà đúng giờ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hằng ngủ bực vì?",
              "choices": [
                "Không ngủ",
                "Không biết trượt đâu",
                "Mưa",
                "Hết giường"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu xem lại.",
              "feedbackWrong": "3' làm rõ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Xem lại tốt gồm?",
              "choices": [
                "Trang tự trách",
                "Tick + một dòng trượt + mai thử",
                "Chỉ game",
                "Xóa list"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngắn có hành động.",
              "feedbackWrong": "Không kéo dài phán xét.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Pattern 'notify game' dẫn tới?",
              "choices": [
                "Bỏ học",
                "Tắt thông báo khối học",
                "Thức đêm",
                "Mua máy"
              ],
              "answer": 1,
              "feedbackCorrect": "Sửa hệ thống.",
              "feedbackWrong": "Ý chí một mình mệt.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Ngày trượt — mai nên?",
              "choices": [
                "Bỏ kế hoạch",
                "Một bước sửa từ dòng 'thử khác'",
                "Than cả tuần",
                "Không ghi"
              ],
              "answer": 1,
              "feedbackCorrect": "Tiến từng bước.",
              "feedbackWrong": "Không all-or-nothing.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Ba phút tối nhìn lại: việc nào xong, trượt vì gì — ngày sau khôn hơn, không tự trách dai.",
          "story": "Hằng hay ngủ với cảm giác 'hôm nay lại không xong' mà không biết vì sao. Chị dạy xem lại cuối ngày: tick xanh, ghi một dòng trượt, một điều mai thử khác. Hằng ngồi 3 phút trước đánh răng: mục tiêu chính đã tick — vui. Việc số 2 trượt vì game kéo dài — Hằng ghi 'đặt báo hết khối tự do'. Không viết cả trang tự trách — chỉ một nhận xét có hành động. Hằng khen mình một việc nhỏ làm tốt (trả lời bà lúc nghỉ). Mai Hằng đọc dòng 'thử khác' trước khi mở máy. Cuối tuần Hằng nối ba dòng trượt — thấy pattern 'thông báo game'. Pattern đó dẫn tới quy tắc tắt notify khối học — không phải ý chí suốt. Hằng chia sẻ với mẹ một điều học được — không chỉ than. Một ngày xấu vẫn kết thúc bằng 'mai thử một bước' thay vì bỏ kế hoạch. Sau tháng Hằng ít đi ngủ căng hơn vì não có điểm dừng rõ. Hằng đọc dòng 'mai thử khác' ngay sau bữa sáng — không quên sửa. Sau ba tuần Hằng tắt thông báo game khối học — pattern rõ hơn ý chí.",
          "explain": [
            "Xem lại cuối ngày: tick việc xong, ghi một dòng trượt và bài học ngắn cho mai.",
            "Chỉ mất khoảng 3–5 phút — không viết trang dài tự trách trước khi đi ngủ.",
            "Ghi một hành động cụ thể cho ngày mai, ví dụ đặt báo khi hết giờ chơi game.",
            "Nối vài dòng trượt cuối tuần — thấy lặp lại thì sửa môi trường (tắt thông báo)."
          ],
          "examples": [
            "Tick mục tiêu; trượt số 2 — ghi 'báo hết game'.",
            "Khen một việc nhỏ tốt.",
            "CN nối ba dòng — thấy notify game."
          ],
          "watchOut": [
            "Hay nghĩ sai rằng xem lại là tự mắng đến khuya — một dòng đủ.",
            "Hay nghĩ sai rằng ngày trượt thì mai bỏ kế hoạch — mai chỉ một bước sửa."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Xem lại cuối ngày là viết trang tự trách dài.",
              "answer": false,
              "feedbackCorrect": "Đúng — tick, một dòng trượt, một bước mai là đủ.",
              "feedbackWrong": "Ba phút khép ngày nhẹ hơn."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "List dài quá khiến em nản — em làm gì?",
              "choices": [
                "Xóa hết không học",
                "Chọn một neo và ba việc có số thứ tự",
                "Thêm mười việc nữa",
                "Đổ lỗi thầy"
              ],
              "answer": 1,
              "feedbackCorrect": "Thu nhỏ phạm vi giữ động lực.",
              "feedbackWrong": "Kế hoạch phải vừa sức."
            }
          ],
          "idea": "Cuối ngày khép sổ nhẹ — mai mở trang mới có chỉ dẫn.",
          "tryToday": "Trước khi ngủ: tick việc chính, ghi một dòng 'mai thử khác'.",
          "cards": [
            {
              "id": "c4",
              "front": "Mai thử khác",
              "back": "Hành động cụ thể.",
              "hint": "Báo hết tự do"
            },
            {
              "id": "c5",
              "front": "Khen nhỏ",
              "back": "Một việc làm tốt.",
              "hint": "Gọi bà đúng giờ"
            },
            {
              "id": "c6",
              "front": "Xem lại 3'",
              "back": "Cuối ngày ngắn gọn.",
              "hint": "Trước đánh răng"
            },
            {
              "id": "c7",
              "front": "Tick xanh",
              "back": "Việc đã xong.",
              "hint": "Mục tiêu chính"
            },
            {
              "id": "c8",
              "front": "Một dòng trượt",
              "back": "Vì sao, không đổ cả tối.",
              "hint": "Game kéo dài"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hằng ngủ bực vì?",
              "choices": [
                "Không ngủ",
                "Không biết trượt đâu",
                "Mưa",
                "Hết giường"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu xem lại.",
              "feedbackWrong": "3' làm rõ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Xem lại tốt gồm?",
              "choices": [
                "Trang tự trách",
                "Tick + một dòng trượt + mai thử",
                "Chỉ game",
                "Xóa list"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngắn có hành động.",
              "feedbackWrong": "Không kéo dài phán xét.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Pattern 'notify game' dẫn tới?",
              "choices": [
                "Bỏ học",
                "Tắt thông báo khối học",
                "Thức đêm",
                "Mua máy"
              ],
              "answer": 1,
              "feedbackCorrect": "Sửa hệ thống.",
              "feedbackWrong": "Ý chí một mình mệt.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Ngày trượt — mai nên?",
              "choices": [
                "Bỏ kế hoạch",
                "Một bước sửa từ dòng 'thử khác'",
                "Than cả tuần",
                "Không ghi"
              ],
              "answer": 1,
              "feedbackCorrect": "Tiến từng bước.",
              "feedbackWrong": "Không all-or-nothing.",
              "kind": "scenario"
            },
            {
              "id": "q4",
              "prompt": "Ngày trượt — mai nên?",
              "choices": [
                "Bỏ kế hoạch",
                "Một bước sửa từ dòng 'thử khác'",
                "Than cả tuần",
                "Không ghi"
              ],
              "answer": 1,
              "feedbackCorrect": "Tiến từng bước.",
              "feedbackWrong": "Không all-or-nothing.",
              "kind": "scenario"
            }
          ]
        }
      }
    }
  ]
};
