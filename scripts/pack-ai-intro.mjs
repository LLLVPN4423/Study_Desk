/** Migrated byLevel pack — ai-intro */
export default {
  "id": "ai-intro",
  "title": "Làm quen AI an toàn",
  "blurb": "AI đoán theo mẫu, có thể sai mà vẫn trông chắc — học hỏi an toàn, giữ bí mật, để người quyết định cuối.",
  "goals": [
    "Hiểu AI dự đoán mẫu, không “biết hết”.",
    "Không đưa thông tin riêng tư vào câu hỏi.",
    "Kiểm lại và tự quyết định thay vì tin mù."
  ],
  "readingAge": "7–16",
  "attribution": "Nội dung gốc Study Desk · local-only",
  "units": [
    {
      "id": "may-doan-mau",
      "title": "Máy đoán mẫu",
      "goal": "Coi AI như bạn đoán giỏi — vẫn cần em kiểm.",
      "difficulty": 1,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "AI gợi ý chữ tiếp theo giống autocomplete — đoán hay, không phải luôn biết sự thật.",
          "story": "Lan mở app AI hỏi 'thủ đô của nước X' — trả lời nhanh, giọng chắc. Cô tin học giải thích: mô hình học từ văn bản, chọn từ có khả năng cao tiếp theo. Lan thử gõ 'Hôm nay trời…' trên điện thoại — bàn phím gợi ý 'đẹp', 'mưa' — cùng kiểu đoán. AI viết câu chuyện hề về mèo phi hành gia — đẹp nhưng không có nghĩa là mèo thật bay được. Lan hỏi lại một câu lịch sử — AI sai năm, Lan đối chiếu sách giáo khoa. Cô nói: AI mạnh ở gần giống mẫu đã học, yếu ở việc hiếm gặp hoặc cần đo thật. Lan dùng AI gợi ý tiêu đề poster kìa học — kiểm chính tả và sự thật từng dòng.",
          "explain": [
            "Mô hình ngôn ngữ: dự đoán từ/chữ tiếp theo từ dữ liệu đã học.",
            "Giống gợi ý bàn phím nhưng phức tạp hơn.",
            "Không có 'bộ nhớ sự thật' riêng — chỉ mẫu thống kê.",
            "Luôn kiểm các câu về lịch sử, số, pháp lý."
          ],
          "examples": [
            "Gợi ý email: 'Trân trọng…'",
            "AI tóm tắt truyện Lan đọc — có thể sót chi tiết."
          ],
          "watchOut": [
            "Giọng chắc không = đúng.",
            "Chuyện hiếm hoặc mới có thể AI bịa cho khớp mẫu."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Máy đoán mẫu” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "Coi AI như bạn đoán giỏi — vẫn cần em kiểm.",
          "tryToday": "Hỏi AI một điều em biết chắc — xem có khớp sách/giáo viên không.",
          "cards": [
            {
              "id": "c1",
              "front": "Đoán mẫu",
              "back": "Chọn câu trả lời giống dữ liệu đã học.",
              "hint": "Autocomplete"
            },
            {
              "id": "c2",
              "front": "Mô hình",
              "back": "Chương trình AI đã train.",
              "hint": "App chat"
            },
            {
              "id": "c3",
              "front": "Xác suất",
              "back": "Từ nào có khả năng tiếp theo cao.",
              "hint": "Chọn từ"
            },
            {
              "id": "c4",
              "front": "Không phải thần",
              "back": "Không biết mọi sự thật.",
              "hint": "Sai năm lịch sử"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI trả lời lịch sử sai năm — vì?",
              "choices": [
                "Cố lừa",
                "Đoán mẫu có thể sai",
                "Không có internet",
                "Do em xấu"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần đối nguồn.",
              "feedbackWrong": "Không phải ý đồ ác mặc định.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI giống gợi ý bàn phím?",
              "choices": [
                "Không liên quan",
                "Cùng kiểu đoán từ",
                "Bàn phím là người",
                "Chỉ game"
              ],
              "answer": 1,
              "feedbackCorrect": "Cùng ý tưởng xác suất.",
              "feedbackWrong": "Khác độ phức tạp, cùng gốc.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Giọng chắc nghĩa là?",
              "choices": [
                "Chắc đúng",
                "Viết tự tin, vẫn cần kiểm",
                "Điểm 10",
                "Bí mật"
              ],
              "answer": 1,
              "feedbackCorrect": "Không thay bằng chứng.",
              "feedbackWrong": "Tự tin ≠ chính xác.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đổi prompt đổi câu trả lời chứng tỏ?",
              "choices": [
                "AI có linh hồn",
                "Không một sự thật cố định trong máy",
                "Luôn sai",
                "Máy hỏng"
              ],
              "answer": 1,
              "feedbackCorrect": "Phụ thuộc cách hỏi.",
              "feedbackWrong": "Không phải hiểu biết người.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "AI gợi ý chữ tiếp theo giống autocomplete — đoán hay, không phải luôn biết sự thật.",
          "story": "Lan mở app AI hỏi 'thủ đô của nước X' — trả lời nhanh, giọng chắc. Cô tin học giải thích: mô hình học từ văn bản, chọn từ có khả năng cao tiếp theo. Lan thử gõ 'Hôm nay trời…' trên điện thoại — bàn phím gợi ý 'đẹp', 'mưa' — cùng kiểu đoán. AI viết câu chuyện hề về mèo phi hành gia — đẹp nhưng không có nghĩa là mèo thật bay được. Lan hỏi lại một câu lịch sử — AI sai năm, Lan đối chiếu sách giáo khoa. Cô nói: AI mạnh ở gần giống mẫu đã học, yếu ở việc hiếm gặp hoặc cần đo thật. Lan dùng AI gợi ý tiêu đề poster kìa học — kiểm chính tả và sự thật từng dòng. Bạn Lan nghĩ AI 'biết hết' — Lan giải thích đó là đoán xác suất. Tối Lan viết note: AI = máy đoán mẫu, không phải thần đồng. Lan thử đổi prompt (câu hỏi gửi máy) nhẹ, thấy câu trả lời đổi — chứng tỏ máy không giữ một sự thật cố định như sách.",
          "explain": [
            "Mô hình ngôn ngữ: dự đoán từ/chữ tiếp theo từ dữ liệu đã học.",
            "Giống gợi ý bàn phím nhưng phức tạp hơn.",
            "Không có 'bộ nhớ sự thật' riêng — chỉ mẫu thống kê.",
            "Luôn kiểm các câu về lịch sử, số, pháp lý."
          ],
          "examples": [
            "Gợi ý email: 'Trân trọng…'",
            "AI tóm tắt truyện Lan đọc — có thể sót chi tiết.",
            "Game NPC nói câu có sẵn."
          ],
          "watchOut": [
            "Giọng chắc không = đúng.",
            "Chuyện hiếm hoặc mới có thể AI bịa cho khớp mẫu."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Mô hình ngôn ngữ: dự đoán từ/chữ tiếp theo từ dữ liệu đã học.",
                "Giống gợi ý bàn phím nhưng phức tạp hơn.",
                "Không có 'bộ nhớ sự thật' riêng — chỉ mẫu thống kê.",
                "Luôn kiểm các câu về lịch sử, số, pháp lý."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Hỏi AI một điều em biết chắc — xem có khớp sách/giáo viên không.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "Coi AI như bạn đoán giỏi — vẫn cần em kiểm.",
          "tryToday": "Hỏi AI một điều em biết chắc — xem có khớp sách/giáo viên không.",
          "cards": [
            {
              "id": "c1",
              "front": "Đoán mẫu",
              "back": "Chọn câu trả lời giống dữ liệu đã học.",
              "hint": "Autocomplete"
            },
            {
              "id": "c2",
              "front": "Mô hình",
              "back": "Chương trình AI đã train.",
              "hint": "App chat"
            },
            {
              "id": "c3",
              "front": "Xác suất",
              "back": "Từ nào có khả năng tiếp theo cao.",
              "hint": "Chọn từ"
            },
            {
              "id": "c4",
              "front": "Không phải thần",
              "back": "Không biết mọi sự thật.",
              "hint": "Sai năm lịch sử"
            },
            {
              "id": "c5",
              "front": "Kiểm tra",
              "back": "Đối sách, web uy tín.",
              "hint": "SGK"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI trả lời lịch sử sai năm — vì?",
              "choices": [
                "Cố lừa",
                "Đoán mẫu có thể sai",
                "Không có internet",
                "Do em xấu"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần đối nguồn.",
              "feedbackWrong": "Không phải ý đồ ác mặc định.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI giống gợi ý bàn phím?",
              "choices": [
                "Không liên quan",
                "Cùng kiểu đoán từ",
                "Bàn phím là người",
                "Chỉ game"
              ],
              "answer": 1,
              "feedbackCorrect": "Cùng ý tưởng xác suất.",
              "feedbackWrong": "Khác độ phức tạp, cùng gốc.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Giọng chắc nghĩa là?",
              "choices": [
                "Chắc đúng",
                "Viết tự tin, vẫn cần kiểm",
                "Điểm 10",
                "Bí mật"
              ],
              "answer": 1,
              "feedbackCorrect": "Không thay bằng chứng.",
              "feedbackWrong": "Tự tin ≠ chính xác.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đổi prompt đổi câu trả lời chứng tỏ?",
              "choices": [
                "AI có linh hồn",
                "Không một sự thật cố định trong máy",
                "Luôn sai",
                "Máy hỏng"
              ],
              "answer": 1,
              "feedbackCorrect": "Phụ thuộc cách hỏi.",
              "feedbackWrong": "Không phải hiểu biết người.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "AI gợi ý chữ tiếp theo giống autocomplete — đoán hay, không phải luôn biết sự thật. — còn góc nhìn nào khác?",
          "story": "Lan mở app AI hỏi 'thủ đô của nước X' — trả lời nhanh, giọng chắc. Cô tin học giải thích: mô hình học từ văn bản, chọn từ có khả năng cao tiếp theo. Lan thử gõ 'Hôm nay trời…' trên điện thoại — bàn phím gợi ý 'đẹp', 'mưa' — cùng kiểu đoán. AI viết câu chuyện hề về mèo phi hành gia — đẹp nhưng không có nghĩa là mèo thật bay được. Lan hỏi lại một câu lịch sử — AI sai năm, Lan đối chiếu sách giáo khoa. Cô nói: AI mạnh ở gần giống mẫu đã học, yếu ở việc hiếm gặp hoặc cần đo thật. Lan dùng AI gợi ý tiêu đề poster kìa học — kiểm chính tả và sự thật từng dòng. Bạn Lan nghĩ AI 'biết hết' — Lan giải thích đó là đoán xác suất. Tối Lan viết note: AI = máy đoán mẫu, không phải thần đồng. Lan thử đổi prompt (câu hỏi gửi máy) nhẹ, thấy câu trả lời đổi — chứng tỏ máy không giữ một sự thật cố định như sách. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Coi AI như bạn đoán giỏi — vẫn cần em kiểm.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Mô hình ngôn ngữ: dự đoán từ/chữ tiếp theo từ dữ liệu đã học.",
            "Giống gợi ý bàn phím nhưng phức tạp hơn.",
            "Không có 'bộ nhớ sự thật' riêng — chỉ mẫu thống kê.",
            "Luôn kiểm các câu về lịch sử, số, pháp lý.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Gợi ý email: 'Trân trọng…'",
            "AI tóm tắt truyện Lan đọc — có thể sót chi tiết.",
            "Game NPC nói câu có sẵn."
          ],
          "watchOut": [
            "Giọng chắc không = đúng.",
            "Chuyện hiếm hoặc mới có thể AI bịa cho khớp mẫu."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Đoán mẫu",
                "Mô hình",
                "Xác suất",
                "Không phải thần"
              ],
              "right": [
                "Chương trình AI đã train.",
                "Từ nào có khả năng tiếp theo cao.",
                "Không biết mọi sự thật.",
                "Chọn câu trả lời giống dữ liệu đã học."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "Coi AI như bạn đoán giỏi — vẫn cần em kiểm.",
          "tryToday": "Hỏi AI một điều em biết chắc — xem có khớp sách/giáo viên không.",
          "cards": [
            {
              "id": "c1",
              "front": "Đoán mẫu",
              "back": "Chọn câu trả lời giống dữ liệu đã học.",
              "hint": "Autocomplete"
            },
            {
              "id": "c2",
              "front": "Mô hình",
              "back": "Chương trình AI đã train.",
              "hint": "App chat"
            },
            {
              "id": "c3",
              "front": "Xác suất",
              "back": "Từ nào có khả năng tiếp theo cao.",
              "hint": "Chọn từ"
            },
            {
              "id": "c4",
              "front": "Không phải thần",
              "back": "Không biết mọi sự thật.",
              "hint": "Sai năm lịch sử"
            },
            {
              "id": "c5",
              "front": "Kiểm tra",
              "back": "Đối sách, web uy tín.",
              "hint": "SGK"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI trả lời lịch sử sai năm — vì?",
              "choices": [
                "Cố lừa",
                "Đoán mẫu có thể sai",
                "Không có internet",
                "Do em xấu"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần đối nguồn.",
              "feedbackWrong": "Không phải ý đồ ác mặc định.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI giống gợi ý bàn phím?",
              "choices": [
                "Không liên quan",
                "Cùng kiểu đoán từ",
                "Bàn phím là người",
                "Chỉ game"
              ],
              "answer": 1,
              "feedbackCorrect": "Cùng ý tưởng xác suất.",
              "feedbackWrong": "Khác độ phức tạp, cùng gốc.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Giọng chắc nghĩa là?",
              "choices": [
                "Chắc đúng",
                "Viết tự tin, vẫn cần kiểm",
                "Điểm 10",
                "Bí mật"
              ],
              "answer": 1,
              "feedbackCorrect": "Không thay bằng chứng.",
              "feedbackWrong": "Tự tin ≠ chính xác.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đổi prompt đổi câu trả lời chứng tỏ?",
              "choices": [
                "AI có linh hồn",
                "Không một sự thật cố định trong máy",
                "Luôn sai",
                "Máy hỏng"
              ],
              "answer": 1,
              "feedbackCorrect": "Phụ thuộc cách hỏi.",
              "feedbackWrong": "Không phải hiểu biết người.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Máy đoán mẫu”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "hoc-tu-du-lieu",
      "title": "Học từ dữ liệu",
      "goal": "AI phản chiếu dữ liệu đã học — không tự tạo sự thật từ không.",
      "difficulty": 1,
      "durationMin": 9,
      "byLevel": {
        "1": {
          "hook": "AI học từ hàng triệu câu người viết — hay cũng lẫn lỗi và thiên vị của văn bản đó.",
          "story": "Project lớp: tìm hiểu AI học thế nào — nhóm xem sơ đồ 'dữ liệu vào → mô hình'. Thầy nói nếu dữ liệu toàn chuyện hư cấu, AI giỏi viết hư cấu; nếu thiếu tiếng Việt địa phương, AI kém đoạn đó. Một bạn hỏi AI tiếng lóng quê mình — AI trả lời generic vì ít gặp trong dữ liệu. Nhóm thử: train game nhận diện mèo/chó từ ảnh lớp chụp — nếu chỉ ảnh ngủ, máy nhầm khi chó chạy. Cô nhắc dữ liệu cũ có thể chứa định kiến — AI có thể lặp lại nếu không kiểm. Bạn đọc điều khoản app: dữ liệu chat có thể dùng cải thiện mô hình — cần hỏi phụ huynh. Nhóm không đưa ảnh hộ chiếu vào bài demo — ví dụ dữ liệu nhạy cảm.",
          "explain": [
            "Training: mô hình học từ tập văn bản/ảnh/âm thanh lớn.",
            "Khi thiếu loại dữ liệu (tiếng địa phương, số mới), AI thường yếu hoặc đoán bừa ở chủ đ…",
            "Định kiến trong dữ liệu có thể lặp trong câu trả lời.",
            "Không dán mật khẩu, đề có tên em hay ảnh riêng vào app AI khi chưa đọc cách họ lưu dữ …"
          ],
          "examples": [
            "Ảnh train chỉ ban ngày → tối nhận diện kém.",
            "AI ít dialect Bắc/Bắc Trung Bộ nếu data chủ yếu miền Nam."
          ],
          "watchOut": [
            "Paste bài kiểm tra có tên trường vào app công khai.",
            "Tin AI 'biết mọi vùng miền' bằng người bản địa."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Học từ dữ liệu” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "AI phản chiếu dữ liệu đã học — không tự tạo sự thật từ không.",
          "tryToday": "Đọc (với phụ huynh) điều khoản privacy một app AI em dùng.",
          "cards": [
            {
              "id": "c1",
              "front": "Dữ liệu",
              "back": "Văn bản/ảnh dùng để train.",
              "hint": "Triệu câu"
            },
            {
              "id": "c2",
              "front": "Training",
              "back": "Quá trình mô hình học mẫu.",
              "hint": "Sơ đồ lớp"
            },
            {
              "id": "c3",
              "front": "Thiếu mẫu",
              "back": "Ít dữ liệu chủ đề → yếu.",
              "hint": "Tiếng lóng"
            },
            {
              "id": "c4",
              "front": "Định kiến",
              "back": "Lệch trong data có thể lặp.",
              "hint": "Cần kiểm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI kém tiếng lóng địa phương vì?",
              "choices": [
                "Ghét",
                "Ít trong dữ liệu học",
                "Hết pin",
                "Do em nhỏ"
              ],
              "answer": 1,
              "feedbackCorrect": "Máy ít gặp tiếng lóng đó trong dữ liệu học — không phải vì ghét em.",
              "feedbackWrong": "AI không có cảm xúc ghét; chủ yếu vì thiếu mẫu văn bản quê em trong dữ liệu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Train ảnh chỉ chó ngủ — chạy nhầm vì?",
              "choices": [
                "Chó xấu",
                "Dữ liệu không đủ kiểu",
                "Mưa",
                "Thầy phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Chỉ học ảnh chó nằm — gặp chó chạy ngoài sân máy dễ nhầm.",
              "feedbackWrong": "Máy học từ mẫu hẹp; cần ảnh chó đủ tư thế và ánh sáng mới đáng tin.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Không paste bài kiểm tra vào app?",
              "choices": [
                "Không cần",
                "Tránh lộ và lưu dữ liệu",
                "App cấm vui",
                "Làm chậm"
              ],
              "answer": 1,
              "feedbackCorrect": "Privacy và học đạo.",
              "feedbackWrong": "Bài kiểm tra là riêng tư.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Định kiến trong data có thể?",
              "choices": [
                "Không bao giờ",
                "Lặp trong câu trả lời",
                "Làm app nhanh",
                "Tăng điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần critical reading.",
              "feedbackWrong": "AI không tự loại sạch.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "AI học từ hàng triệu câu người viết — hay cũng lẫn lỗi và thiên vị của văn bản đó.",
          "story": "Project lớp: tìm hiểu AI học thế nào — nhóm xem sơ đồ 'dữ liệu vào → mô hình'. Thầy nói nếu dữ liệu toàn chuyện hư cấu, AI giỏi viết hư cấu; nếu thiếu tiếng Việt địa phương, AI kém đoạn đó. Một bạn hỏi AI tiếng lóng quê mình — AI trả lời generic vì ít gặp trong dữ liệu. Nhóm thử: train game nhận diện mèo/chó từ ảnh lớp chụp — nếu chỉ ảnh ngủ, máy nhầm khi chó chạy. Cô nhắc dữ liệu cũ có thể chứa định kiến — AI có thể lặp lại nếu không kiểm. Bạn đọc điều khoản app: dữ liệu chat có thể dùng cải thiện mô hình — cần hỏi phụ huynh. Nhóm không đưa ảnh hộ chiếu vào bài demo — ví dụ dữ liệu nhạy cảm. Kết luận poster: chất lượng AI phụ thuộc chất lượng và loại dữ liệu học. Một học sinh hỏi AI về truyền thuyết địa phương — trả lời mơ hồ, nhóm giải thích vì ít sách số. Cuối tiết, thầy nhấn: em là người chọn dữ liệu đưa vào và người kiểm đầu ra.",
          "explain": [
            "Training: mô hình học từ tập văn bản/ảnh/âm thanh lớn.",
            "Khi thiếu loại dữ liệu (tiếng địa phương, số mới), AI thường yếu hoặc đoán bừa ở chủ đề đó.",
            "Định kiến trong dữ liệu có thể lặp trong câu trả lời.",
            "Không dán mật khẩu, đề có tên em hay ảnh riêng vào app AI khi chưa đọc cách họ lưu dữ liệu."
          ],
          "examples": [
            "Ảnh train chỉ ban ngày → tối nhận diện kém.",
            "AI ít dialect Bắc/Bắc Trung Bộ nếu data chủ yếu miền Nam.",
            "Game học từ người chơi — toxic chat làm model toxic."
          ],
          "watchOut": [
            "Paste bài kiểm tra có tên trường vào app công khai.",
            "Tin AI 'biết mọi vùng miền' bằng người bản địa."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Training: mô hình học từ tập văn bản/ảnh/âm thanh lớn.",
                "Khi thiếu loại dữ liệu (tiếng địa phương, số mới), AI thường yếu hoặc đoán bừa ở chủ đề đó.",
                "Định kiến trong dữ liệu có thể lặp trong câu trả lời.",
                "Không dán mật khẩu, đề có tên em hay ảnh riêng vào app AI khi chưa đọc cách họ lưu dữ liệu."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Đọc (với phụ huynh) điều khoản privacy một app AI em dùng.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "AI phản chiếu dữ liệu đã học — không tự tạo sự thật từ không.",
          "tryToday": "Đọc (với phụ huynh) điều khoản privacy một app AI em dùng.",
          "cards": [
            {
              "id": "c1",
              "front": "Dữ liệu",
              "back": "Văn bản/ảnh dùng để train.",
              "hint": "Triệu câu"
            },
            {
              "id": "c2",
              "front": "Training",
              "back": "Quá trình mô hình học mẫu.",
              "hint": "Sơ đồ lớp"
            },
            {
              "id": "c3",
              "front": "Thiếu mẫu",
              "back": "Ít dữ liệu chủ đề → yếu.",
              "hint": "Tiếng lóng"
            },
            {
              "id": "c4",
              "front": "Định kiến",
              "back": "Lệch trong data có thể lặp.",
              "hint": "Cần kiểm"
            },
            {
              "id": "c5",
              "front": "Privacy",
              "back": "Quyền riêng tư dữ liệu em nhập.",
              "hint": "Điều khoản app"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI kém tiếng lóng địa phương vì?",
              "choices": [
                "Ghét",
                "Ít trong dữ liệu học",
                "Hết pin",
                "Do em nhỏ"
              ],
              "answer": 1,
              "feedbackCorrect": "Máy ít gặp tiếng lóng đó trong dữ liệu học — không phải vì ghét em.",
              "feedbackWrong": "AI không có cảm xúc ghét; chủ yếu vì thiếu mẫu văn bản quê em trong dữ liệu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Train ảnh chỉ chó ngủ — chạy nhầm vì?",
              "choices": [
                "Chó xấu",
                "Dữ liệu không đủ kiểu",
                "Mưa",
                "Thầy phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Chỉ học ảnh chó nằm — gặp chó chạy ngoài sân máy dễ nhầm.",
              "feedbackWrong": "Máy học từ mẫu hẹp; cần ảnh chó đủ tư thế và ánh sáng mới đáng tin.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Không paste bài kiểm tra vào app?",
              "choices": [
                "Không cần",
                "Tránh lộ và lưu dữ liệu",
                "App cấm vui",
                "Làm chậm"
              ],
              "answer": 1,
              "feedbackCorrect": "Privacy và học đạo.",
              "feedbackWrong": "Bài kiểm tra là riêng tư.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Định kiến trong data có thể?",
              "choices": [
                "Không bao giờ",
                "Lặp trong câu trả lời",
                "Làm app nhanh",
                "Tăng điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần critical reading.",
              "feedbackWrong": "AI không tự loại sạch.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "AI học từ hàng triệu câu người viết — hay cũng lẫn lỗi và thiên vị của văn bản đó. — còn góc nhìn nào khác?",
          "story": "Project lớp: tìm hiểu AI học thế nào — nhóm xem sơ đồ 'dữ liệu vào → mô hình'. Thầy nói nếu dữ liệu toàn chuyện hư cấu, AI giỏi viết hư cấu; nếu thiếu tiếng Việt địa phương, AI kém đoạn đó. Một bạn hỏi AI tiếng lóng quê mình — AI trả lời generic vì ít gặp trong dữ liệu. Nhóm thử: train game nhận diện mèo/chó từ ảnh lớp chụp — nếu chỉ ảnh ngủ, máy nhầm khi chó chạy. Cô nhắc dữ liệu cũ có thể chứa định kiến — AI có thể lặp lại nếu không kiểm. Bạn đọc điều khoản app: dữ liệu chat có thể dùng cải thiện mô hình — cần hỏi phụ huynh. Nhóm không đưa ảnh hộ chiếu vào bài demo — ví dụ dữ liệu nhạy cảm. Kết luận poster: chất lượng AI phụ thuộc chất lượng và loại dữ liệu học. Một học sinh hỏi AI về truyền thuyết địa phương — trả lời mơ hồ, nhóm giải thích vì ít sách số. Cuối tiết, thầy nhấn: em là người chọn dữ liệu đưa vào và người kiểm đầu ra. Sau đó cả nhóm ghi lại giới hạn của kết luận: “AI phản chiếu dữ liệu đã học — không tự tạo sự thật từ không”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Training: mô hình học từ tập văn bản/ảnh/âm thanh lớn.",
            "Khi thiếu loại dữ liệu (tiếng địa phương, số mới), AI thường yếu hoặc đoán bừa ở chủ đề đó.",
            "Định kiến trong dữ liệu có thể lặp trong câu trả lời.",
            "Không dán mật khẩu, đề có tên em hay ảnh riêng vào app AI khi chưa đọc cách họ lưu dữ liệu.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Ảnh train chỉ ban ngày → tối nhận diện kém.",
            "AI ít dialect Bắc/Bắc Trung Bộ nếu data chủ yếu miền Nam.",
            "Game học từ người chơi — toxic chat làm model toxic."
          ],
          "watchOut": [
            "Paste bài kiểm tra có tên trường vào app công khai.",
            "Tin AI 'biết mọi vùng miền' bằng người bản địa."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Dữ liệu",
                "Training",
                "Thiếu mẫu",
                "Định kiến"
              ],
              "right": [
                "Quá trình mô hình học mẫu.",
                "Ít dữ liệu chủ đề → yếu.",
                "Lệch trong data có thể lặp.",
                "Văn bản/ảnh dùng để train."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "AI phản chiếu dữ liệu đã học — không tự tạo sự thật từ không.",
          "tryToday": "Đọc (với phụ huynh) điều khoản privacy một app AI em dùng.",
          "cards": [
            {
              "id": "c1",
              "front": "Dữ liệu",
              "back": "Văn bản/ảnh dùng để train.",
              "hint": "Triệu câu"
            },
            {
              "id": "c2",
              "front": "Training",
              "back": "Quá trình mô hình học mẫu.",
              "hint": "Sơ đồ lớp"
            },
            {
              "id": "c3",
              "front": "Thiếu mẫu",
              "back": "Ít dữ liệu chủ đề → yếu.",
              "hint": "Tiếng lóng"
            },
            {
              "id": "c4",
              "front": "Định kiến",
              "back": "Lệch trong data có thể lặp.",
              "hint": "Cần kiểm"
            },
            {
              "id": "c5",
              "front": "Privacy",
              "back": "Quyền riêng tư dữ liệu em nhập.",
              "hint": "Điều khoản app"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI kém tiếng lóng địa phương vì?",
              "choices": [
                "Ghét",
                "Ít trong dữ liệu học",
                "Hết pin",
                "Do em nhỏ"
              ],
              "answer": 1,
              "feedbackCorrect": "Máy ít gặp tiếng lóng đó trong dữ liệu học — không phải vì ghét em.",
              "feedbackWrong": "AI không có cảm xúc ghét; chủ yếu vì thiếu mẫu văn bản quê em trong dữ liệu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Train ảnh chỉ chó ngủ — chạy nhầm vì?",
              "choices": [
                "Chó xấu",
                "Dữ liệu không đủ kiểu",
                "Mưa",
                "Thầy phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Chỉ học ảnh chó nằm — gặp chó chạy ngoài sân máy dễ nhầm.",
              "feedbackWrong": "Máy học từ mẫu hẹp; cần ảnh chó đủ tư thế và ánh sáng mới đáng tin.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Không paste bài kiểm tra vào app?",
              "choices": [
                "Không cần",
                "Tránh lộ và lưu dữ liệu",
                "App cấm vui",
                "Làm chậm"
              ],
              "answer": 1,
              "feedbackCorrect": "Privacy và học đạo.",
              "feedbackWrong": "Bài kiểm tra là riêng tư.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Định kiến trong data có thể?",
              "choices": [
                "Không bao giờ",
                "Lặp trong câu trả lời",
                "Làm app nhanh",
                "Tăng điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần critical reading.",
              "feedbackWrong": "AI không tự loại sạch.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Học từ dữ liệu”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "sai-van-tu-tin",
      "title": "Sai vẫn tự tin",
      "goal": "Giọng trơn là style — đúng/sai cần em hoặc thầy xác.",
      "difficulty": 1,
      "durationMin": 10,
      "byLevel": {
        "1": {
          "hook": "AI có thể trả lời sai nhưng văn phong vẫn trơn — đừng để giọng viết đánh lừa em.",
          "story": "Minh nhờ AI giải toán — bước 3 sai nhưng viết như đúng, có chữ 'rõ ràng thế'. Chị Minh thay số kiểm tra — đáp án không khớp, phát hiện lỗi. Cô gọi hiện tượng 'hallucination': thêm chi tiết nghe hợp lý nhưng không có thật. Minh hỏi trích dẫn sách — AI đưa tên sách không tồn tại, bìa đẹp trong đầu. Thầy dạy: luôn tự làm lại bước tính, đặc biệt trước khi nộp bài. Nhóm lập quy tắc: AI gợi ý, người kiểm; không copy nguyên không đọc. Minh hỏi AI nguồn — đôi khi xin lỗi, đôi khi bịa link — cả hai đều cần cảnh giác.",
          "explain": [
            "Hallucination: AI thêm chi tiết sai nhưng mượt.",
            "Trích dẫn giả — tên sách, link không có.",
            "Luôn tự tính lại, hỏi thầy hoặc mở sách — đừng tin vì câu chữ AI nghe hay.",
            "Copy bài mà không hiểu = rủi ro điểm và học."
          ],
          "examples": [
            "Sai đơn vị vẫn viết dài.",
            "Tên tác giả sai chính tả 'hợp lý'."
          ],
          "watchOut": [
            "Nộp bài AI không đọc — thầy và em đều thiệt.",
            "Tin link AI không bấm kiểm."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Sai vẫn tự tin” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "Giọng trơn là style — đúng/sai cần em hoặc thầy xác.",
          "tryToday": "Một câu AI trả lời — tự kiểm một bước không nhìn lại chat.",
          "cards": [
            {
              "id": "c1",
              "front": "Hallucination",
              "back": "Chi tiết sai nghe có vẻ đúng.",
              "hint": "Sách không tồn tại"
            },
            {
              "id": "c2",
              "front": "Trích dẫn giả",
              "back": "Nguồn bịa để khớp câu.",
              "hint": "Tên sách"
            },
            {
              "id": "c3",
              "front": "Kiểm tay",
              "back": "Tự tính lại.",
              "hint": "Thay số"
            },
            {
              "id": "c4",
              "front": "Copy mù",
              "back": "Dán không hiểu.",
              "hint": "Mất điểm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Bước 3 sai nhưng văn hay — nên?",
              "choices": [
                "Nộp luôn",
                "Tự kiểm lại",
                "Tin vì hay",
                "Xóa môn"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm độc lập.",
              "feedbackWrong": "Style không thay toán.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Hallucination là?",
              "choices": [
                "Máy ngủ",
                "Chi tiết sai nghe đúng",
                "Wifi yếu",
                "Em tốt"
              ],
              "answer": 1,
              "feedbackCorrect": "Bịa hợp ngữ cảnh.",
              "feedbackWrong": "Lỗi nội dung phổ biến.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Link AI đưa?",
              "choices": [
                "Luôn thật",
                "Cần bấm kiểm",
                "Cấm mở",
                "Điểm 10"
              ],
              "answer": 1,
              "feedbackCorrect": "Có thể không tồn tại.",
              "feedbackWrong": "URL phải xác minh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Copy AI không đọc?",
              "choices": [
                "Giỏi",
                "Rủi ro học và điểm",
                "Bắt buộc",
                "Miễn phí"
              ],
              "answer": 1,
              "feedbackCorrect": "Mất kiểm soát nội dung.",
              "feedbackWrong": "Trách nhiệm vẫn ở em.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "AI có thể trả lời sai nhưng văn phong vẫn trơn — đừng để giọng viết đánh lừa em.",
          "story": "Minh nhờ AI giải toán — bước 3 sai nhưng viết như đúng, có chữ 'rõ ràng thế'. Chị Minh thay số kiểm tra — đáp án không khớp, phát hiện lỗi. Cô gọi hiện tượng 'hallucination': thêm chi tiết nghe hợp lý nhưng không có thật. Minh hỏi trích dẫn sách — AI đưa tên sách không tồn tại, bìa đẹp trong đầu. Thầy dạy: luôn tự làm lại bước tính, đặc biệt trước khi nộp bài. Nhóm lập quy tắc: AI gợi ý, người kiểm; không copy nguyên không đọc. Minh hỏi AI nguồn — đôi khi xin lỗi, đôi khi bịa link — cả hai đều cần cảnh giác. Một bạn bị trừ điểm vì đoạn văn AI lặp lỗi chính tả lạ — thầy biết vì không khớp giọng em. Minh học dừng ở câu 'Em không chắc, cần kiểm chứng' khi AI hứa quá. Sticker vở: Tự tin chữ ≠ đúng số.",
          "explain": [
            "Hallucination: AI thêm chi tiết sai nhưng mượt.",
            "Trích dẫn giả — tên sách, link không có.",
            "Luôn tự tính lại, hỏi thầy hoặc mở sách — đừng tin vì câu chữ AI nghe hay.",
            "Copy bài mà không hiểu = rủi ro điểm và học."
          ],
          "examples": [
            "Sai đơn vị vẫn viết dài.",
            "Tên tác giả sai chính tả 'hợp lý'.",
            "Lịch sử gộp hai sự kiện thành một."
          ],
          "watchOut": [
            "Nộp bài AI không đọc — thầy và em đều thiệt.",
            "Tin link AI không bấm kiểm."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Hallucination: AI thêm chi tiết sai nhưng mượt.",
                "Trích dẫn giả — tên sách, link không có.",
                "Luôn tự tính lại, hỏi thầy hoặc mở sách — đừng tin vì câu chữ AI nghe hay.",
                "Copy bài mà không hiểu = rủi ro điểm và học."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Một câu AI trả lời — tự kiểm một bước không nhìn lại chat.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "Giọng trơn là style — đúng/sai cần em hoặc thầy xác.",
          "tryToday": "Một câu AI trả lời — tự kiểm một bước không nhìn lại chat.",
          "cards": [
            {
              "id": "c1",
              "front": "Hallucination",
              "back": "Chi tiết sai nghe có vẻ đúng.",
              "hint": "Sách không tồn tại"
            },
            {
              "id": "c2",
              "front": "Trích dẫn giả",
              "back": "Nguồn bịa để khớp câu.",
              "hint": "Tên sách"
            },
            {
              "id": "c3",
              "front": "Kiểm tay",
              "back": "Tự tính lại.",
              "hint": "Thay số"
            },
            {
              "id": "c4",
              "front": "Copy mù",
              "back": "Dán không hiểu.",
              "hint": "Mất điểm"
            },
            {
              "id": "c5",
              "front": "Giọng văn",
              "back": "Cách viết trơn — không đảm bảo.",
              "hint": "'Rõ ràng thế'"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Bước 3 sai nhưng văn hay — nên?",
              "choices": [
                "Nộp luôn",
                "Tự kiểm lại",
                "Tin vì hay",
                "Xóa môn"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm độc lập.",
              "feedbackWrong": "Style không thay toán.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Hallucination là?",
              "choices": [
                "Máy ngủ",
                "Chi tiết sai nghe đúng",
                "Wifi yếu",
                "Em tốt"
              ],
              "answer": 1,
              "feedbackCorrect": "Bịa hợp ngữ cảnh.",
              "feedbackWrong": "Lỗi nội dung phổ biến.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Link AI đưa?",
              "choices": [
                "Luôn thật",
                "Cần bấm kiểm",
                "Cấm mở",
                "Điểm 10"
              ],
              "answer": 1,
              "feedbackCorrect": "Có thể không tồn tại.",
              "feedbackWrong": "URL phải xác minh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Copy AI không đọc?",
              "choices": [
                "Giỏi",
                "Rủi ro học và điểm",
                "Bắt buộc",
                "Miễn phí"
              ],
              "answer": 1,
              "feedbackCorrect": "Mất kiểm soát nội dung.",
              "feedbackWrong": "Trách nhiệm vẫn ở em.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "AI có thể trả lời sai nhưng văn phong vẫn trơn — đừng để giọng viết đánh lừa em. — còn góc nhìn nào khác?",
          "story": "Minh nhờ AI giải toán — bước 3 sai nhưng viết như đúng, có chữ 'rõ ràng thế'. Chị Minh thay số kiểm tra — đáp án không khớp, phát hiện lỗi. Cô gọi hiện tượng 'hallucination': thêm chi tiết nghe hợp lý nhưng không có thật. Minh hỏi trích dẫn sách — AI đưa tên sách không tồn tại, bìa đẹp trong đầu. Thầy dạy: luôn tự làm lại bước tính, đặc biệt trước khi nộp bài. Nhóm lập quy tắc: AI gợi ý, người kiểm; không copy nguyên không đọc. Minh hỏi AI nguồn — đôi khi xin lỗi, đôi khi bịa link — cả hai đều cần cảnh giác. Một bạn bị trừ điểm vì đoạn văn AI lặp lỗi chính tả lạ — thầy biết vì không khớp giọng em. Minh học dừng ở câu 'Em không chắc, cần kiểm chứng' khi AI hứa quá. Sticker vở: Tự tin chữ ≠ đúng số. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Giọng trơn là style — đúng/sai cần em hoặc thầy xác.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Hallucination: AI thêm chi tiết sai nhưng mượt.",
            "Trích dẫn giả — tên sách, link không có.",
            "Luôn tự tính lại, hỏi thầy hoặc mở sách — đừng tin vì câu chữ AI nghe hay.",
            "Copy bài mà không hiểu = rủi ro điểm và học.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Sai đơn vị vẫn viết dài.",
            "Tên tác giả sai chính tả 'hợp lý'.",
            "Lịch sử gộp hai sự kiện thành một."
          ],
          "watchOut": [
            "Nộp bài AI không đọc — thầy và em đều thiệt.",
            "Tin link AI không bấm kiểm."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Hallucination",
                "Trích dẫn giả",
                "Kiểm tay",
                "Copy mù"
              ],
              "right": [
                "Nguồn bịa để khớp câu.",
                "Tự tính lại.",
                "Dán không hiểu.",
                "Chi tiết sai nghe có vẻ đúng."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "Giọng trơn là style — đúng/sai cần em hoặc thầy xác.",
          "tryToday": "Một câu AI trả lời — tự kiểm một bước không nhìn lại chat.",
          "cards": [
            {
              "id": "c1",
              "front": "Hallucination",
              "back": "Chi tiết sai nghe có vẻ đúng.",
              "hint": "Sách không tồn tại"
            },
            {
              "id": "c2",
              "front": "Trích dẫn giả",
              "back": "Nguồn bịa để khớp câu.",
              "hint": "Tên sách"
            },
            {
              "id": "c3",
              "front": "Kiểm tay",
              "back": "Tự tính lại.",
              "hint": "Thay số"
            },
            {
              "id": "c4",
              "front": "Copy mù",
              "back": "Dán không hiểu.",
              "hint": "Mất điểm"
            },
            {
              "id": "c5",
              "front": "Giọng văn",
              "back": "Cách viết trơn — không đảm bảo.",
              "hint": "'Rõ ràng thế'"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Bước 3 sai nhưng văn hay — nên?",
              "choices": [
                "Nộp luôn",
                "Tự kiểm lại",
                "Tin vì hay",
                "Xóa môn"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm độc lập.",
              "feedbackWrong": "Style không thay toán.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Hallucination là?",
              "choices": [
                "Máy ngủ",
                "Chi tiết sai nghe đúng",
                "Wifi yếu",
                "Em tốt"
              ],
              "answer": 1,
              "feedbackCorrect": "Bịa hợp ngữ cảnh.",
              "feedbackWrong": "Lỗi nội dung phổ biến.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Link AI đưa?",
              "choices": [
                "Luôn thật",
                "Cần bấm kiểm",
                "Cấm mở",
                "Điểm 10"
              ],
              "answer": 1,
              "feedbackCorrect": "Có thể không tồn tại.",
              "feedbackWrong": "URL phải xác minh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Copy AI không đọc?",
              "choices": [
                "Giỏi",
                "Rủi ro học và điểm",
                "Bắt buộc",
                "Miễn phí"
              ],
              "answer": 1,
              "feedbackCorrect": "Mất kiểm soát nội dung.",
              "feedbackWrong": "Trách nhiệm vẫn ở em.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Sai vẫn tự tin”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "prompt-cach-hoi",
      "title": "Prompt/cách hỏi",
      "goal": "Hỏi rõ như nói với thầy — AI trả lời sát hơn.",
      "difficulty": 2,
      "durationMin": 11,
      "byLevel": {
        "1": {
          "hook": "Hỏi mơ hồ được đáp mơ hồ — hỏi rõ lứa tuổi, mục tiêu, giới hạn thì học tốt hơn.",
          "story": "Vy gõ 'giải hộ bài' — AI đưa đáp án dài không giải thích. Cô gợi ý prompt (câu chỉ dẫn gửi máy): 'Em mười một tuổi, giải thích từng bước bài…, không đưa đáp số trước.' Vy thử — AI hỏi lại số liệu đề, giải thích dễ hiểu hơn. Vy học thêm: 'cho ví dụ đời sống', 'tóm 5 dòng', 'kiểm lại đơn vị'. Một prompt xấu: 'viết luôn' — nhận văn dài lạc đề. Vy lưu 3 mẫu prompt trong sổ: học, sáng tạo, kiểm fact. Nhóm chia prompt tốt: rõ độ tuổi, môn, việc không được làm (ví dụ không spoil đáp). Vy hỏi AI so sánh hai cách giải — học cách suy, không chỉ một đáp.",
          "explain": [
            "Prompt là toàn bộ câu chỉ dẫn em gửi vào AI — tuổi, môn, cách trả lời mong muốn.",
            "Nêu tuổi và trình độ giúp AI chọn giọng và độ khó phù hợp với em, giống thầy biết lớp mấy.",
            "Yêu cầu rõ từng bước, ví dụ đời sống, hoặc giới hạn độ dài để câu trả lời sát việc học.",
            "Prompt tốt giúp em hiểu bài; prompt chỉ xin đáp làm hộ sẽ làm em học kém về lâu dài."
          ],
          "examples": [
            "'3 ý chính bài đọc, không spoiler kết'.",
            "'Một câu đố ô chữ chủ đề tái chế'."
          ],
          "watchOut": [
            "Prompt né học thật ('chỉ đáp') — học kém lâu dài.",
            "Tin prompt 'bỏ qua quy tắc' trên app có filter."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Prompt/cách hỏi” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "Hỏi rõ như nói với thầy — AI trả lời sát hơn.",
          "tryToday": "Viết lại một câu hỏi cho có tuổi, mục tiêu và giới hạn.",
          "cards": [
            {
              "id": "c1",
              "front": "Prompt",
              "back": "Câu chỉ dẫn gửi AI.",
              "hint": "Toàn bộ tin nhắn"
            },
            {
              "id": "c2",
              "front": "Bối cảnh",
              "back": "Tuổi, môn, mục tiêu.",
              "hint": "11 tuổi, từng bước"
            },
            {
              "id": "c3",
              "front": "Giới hạn",
              "back": "Điều AI không được làm.",
              "hint": "Không đáp số trước"
            },
            {
              "id": "c4",
              "front": "Mơ hồ",
              "back": "Hỏi chung chung.",
              "hint": "'Giải hộ'"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'Giải hộ bài' thiếu?",
              "choices": [
                "Wifi",
                "Bối cảnh và cách giải thích",
                "Màu nền",
                "Avatar"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần nói tuổi, môn và muốn giải thích từng bước — không chỉ xin đáp.",
              "feedbackWrong": "Câu quá chung khiến AI đoán bừa; em cần bối cảnh như khi hỏi thầy.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Nêu tuổi trong prompt giúp?",
              "choices": [
                "Không",
                "Giọng phù hợp",
                "Tăng điểm",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "AI chọn cách giải thích vừa sức em — độ khó không quá cao hay quá thấp.",
              "feedbackWrong": "Ghi tuổi không phải để 'hack' điểm mà để câu trả lời dễ hiểu với trình độ em.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "'Không đưa đáp trước' nhằm?",
              "choices": [
                "Làm chậm",
                "Buộc hiểu từng bước",
                "Phạt",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Học quá trình.",
              "feedbackWrong": "Tránh copy đáp.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Prompt tốt vẫn cần?",
              "choices": [
                "Không kiểm",
                "Em kiểm đầu ra",
                "Phụ huynh làm hộ",
                "Nộp luôn"
              ],
              "answer": 1,
              "feedbackCorrect": "Dù hỏi hay, em vẫn đọc lại và kiểm — AI có thể sai số hoặc lạc đề.",
              "feedbackWrong": "Prompt rõ không thay việc kiểm; em mới là người quyết nộp bài hay không.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Hỏi mơ hồ được đáp mơ hồ — hỏi rõ lứa tuổi, mục tiêu, giới hạn thì học tốt hơn.",
          "story": "Vy gõ 'giải hộ bài' — AI đưa đáp án dài không giải thích. Cô gợi ý prompt (câu chỉ dẫn gửi máy): 'Em mười một tuổi, giải thích từng bước bài…, không đưa đáp số trước.' Vy thử — AI hỏi lại số liệu đề, giải thích dễ hiểu hơn. Vy học thêm: 'cho ví dụ đời sống', 'tóm 5 dòng', 'kiểm lại đơn vị'. Một prompt xấu: 'viết luôn' — nhận văn dài lạc đề. Vy lưu 3 mẫu prompt trong sổ: học, sáng tạo, kiểm fact. Nhóm chia prompt tốt: rõ độ tuổi, môn, việc không được làm (ví dụ không spoil đáp). Vy hỏi AI so sánh hai cách giải — học cách suy, không chỉ một đáp. Khi không hiểu câu trả lời, Vy prompt: 'giải thích như kể cho bạn cùng lớp'. Vy kết: cách hỏi là kỹ năng — luyện như đặt câu hỏi cho thầy. Tối Vy thử prompt tương tự hỏi mẹ cách gấp áo mưa — câu rõ tuổi và mục tiêu giúp mẹ hướng dẫn từng bước, không chỉ làm hộ. Sáng hôm sau Vy dạy bạn trong lớp: hỏi AI như hỏi thầy — nói em cần gì, không cần gì.",
          "explain": [
            "Prompt là toàn bộ câu chỉ dẫn em gửi vào AI — tuổi, môn, cách trả lời mong muốn.",
            "Nêu tuổi và trình độ giúp AI chọn giọng và độ khó phù hợp với em, giống thầy biết lớp mấy.",
            "Yêu cầu rõ từng bước, ví dụ đời sống, hoặc giới hạn độ dài để câu trả lời sát việc học.",
            "Prompt tốt giúp em hiểu bài; prompt chỉ xin đáp làm hộ sẽ làm em học kém về lâu dài."
          ],
          "examples": [
            "'3 ý chính bài đọc, không spoiler kết'.",
            "'Một câu đố ô chữ chủ đề tái chế'.",
            "'Kiểm chính tả đoạn em viết'."
          ],
          "watchOut": [
            "Prompt né học thật ('chỉ đáp') — học kém lâu dài.",
            "Tin prompt 'bỏ qua quy tắc' trên app có filter."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Prompt là toàn bộ câu chỉ dẫn em gửi vào AI — tuổi, môn, cách trả lời mong muốn.",
                "Nêu tuổi và trình độ giúp AI chọn giọng và độ khó phù hợp với em, giống thầy biết lớp mấy.",
                "Yêu cầu rõ từng bước, ví dụ đời sống, hoặc giới hạn độ dài để câu trả lời sát việc học.",
                "Prompt tốt giúp em hiểu bài; prompt chỉ xin đáp làm hộ sẽ làm em học kém về lâu dài."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Viết lại một câu hỏi cho có tuổi, mục tiêu và giới hạn.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "Hỏi rõ như nói với thầy — AI trả lời sát hơn.",
          "tryToday": "Viết lại một câu hỏi cho có tuổi, mục tiêu và giới hạn.",
          "cards": [
            {
              "id": "c1",
              "front": "Prompt",
              "back": "Câu chỉ dẫn gửi AI.",
              "hint": "Toàn bộ tin nhắn"
            },
            {
              "id": "c2",
              "front": "Bối cảnh",
              "back": "Tuổi, môn, mục tiêu.",
              "hint": "11 tuổi, từng bước"
            },
            {
              "id": "c3",
              "front": "Giới hạn",
              "back": "Điều AI không được làm.",
              "hint": "Không đáp số trước"
            },
            {
              "id": "c4",
              "front": "Mơ hồ",
              "back": "Hỏi chung chung.",
              "hint": "'Giải hộ'"
            },
            {
              "id": "c5",
              "front": "Ví dụ đời sống",
              "back": "Yêu cầu liên hệ thực tế.",
              "hint": "Dễ nhớ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'Giải hộ bài' thiếu?",
              "choices": [
                "Wifi",
                "Bối cảnh và cách giải thích",
                "Màu nền",
                "Avatar"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần nói tuổi, môn và muốn giải thích từng bước — không chỉ xin đáp.",
              "feedbackWrong": "Câu quá chung khiến AI đoán bừa; em cần bối cảnh như khi hỏi thầy.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Nêu tuổi trong prompt giúp?",
              "choices": [
                "Không",
                "Giọng phù hợp",
                "Tăng điểm",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "AI chọn cách giải thích vừa sức em — độ khó không quá cao hay quá thấp.",
              "feedbackWrong": "Ghi tuổi không phải để 'hack' điểm mà để câu trả lời dễ hiểu với trình độ em.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "'Không đưa đáp trước' nhằm?",
              "choices": [
                "Làm chậm",
                "Buộc hiểu từng bước",
                "Phạt",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Học quá trình.",
              "feedbackWrong": "Tránh copy đáp.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Prompt tốt vẫn cần?",
              "choices": [
                "Không kiểm",
                "Em kiểm đầu ra",
                "Phụ huynh làm hộ",
                "Nộp luôn"
              ],
              "answer": 1,
              "feedbackCorrect": "Dù hỏi hay, em vẫn đọc lại và kiểm — AI có thể sai số hoặc lạc đề.",
              "feedbackWrong": "Prompt rõ không thay việc kiểm; em mới là người quyết nộp bài hay không.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Hỏi mơ hồ được đáp mơ hồ — hỏi rõ lứa tuổi, mục tiêu, giới hạn thì học tốt hơn. — còn góc nhìn nào khác?",
          "story": "Vy gõ 'giải hộ bài' — AI đưa đáp án dài không giải thích. Cô gợi ý prompt (câu chỉ dẫn gửi máy): 'Em mười một tuổi, giải thích từng bước bài…, không đưa đáp số trước.' Vy thử — AI hỏi lại số liệu đề, giải thích dễ hiểu hơn. Vy học thêm: 'cho ví dụ đời sống', 'tóm 5 dòng', 'kiểm lại đơn vị'. Một prompt xấu: 'viết luôn' — nhận văn dài lạc đề. Vy lưu 3 mẫu prompt trong sổ: học, sáng tạo, kiểm fact. Nhóm chia prompt tốt: rõ độ tuổi, môn, việc không được làm (ví dụ không spoil đáp). Vy hỏi AI so sánh hai cách giải — học cách suy, không chỉ một đáp. Khi không hiểu câu trả lời, Vy prompt: 'giải thích như kể cho bạn cùng lớp'. Vy kết: cách hỏi là kỹ năng — luyện như đặt câu hỏi cho thầy. Tối Vy thử prompt tương tự hỏi mẹ cách gấp áo mưa — câu rõ tuổi và mục tiêu giúp mẹ hướng dẫn từng bước, không chỉ làm hộ. Sáng hôm sau Vy dạy bạn trong lớp: hỏi AI như hỏi thầy — nói em cần gì, không cần gì. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Hỏi rõ như nói với thầy — AI trả lời sát hơn.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Prompt là toàn bộ câu chỉ dẫn em gửi vào AI — tuổi, môn, cách trả lời mong muốn.",
            "Nêu tuổi và trình độ giúp AI chọn giọng và độ khó phù hợp với em, giống thầy biết lớp mấy.",
            "Yêu cầu rõ từng bước, ví dụ đời sống, hoặc giới hạn độ dài để câu trả lời sát việc học.",
            "Prompt tốt giúp em hiểu bài; prompt chỉ xin đáp làm hộ sẽ làm em học kém về lâu dài.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "'3 ý chính bài đọc, không spoiler kết'.",
            "'Một câu đố ô chữ chủ đề tái chế'.",
            "'Kiểm chính tả đoạn em viết'."
          ],
          "watchOut": [
            "Prompt né học thật ('chỉ đáp') — học kém lâu dài.",
            "Tin prompt 'bỏ qua quy tắc' trên app có filter."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Prompt",
                "Bối cảnh",
                "Giới hạn",
                "Mơ hồ"
              ],
              "right": [
                "Tuổi, môn, mục tiêu.",
                "Điều AI không được làm.",
                "Hỏi chung chung.",
                "Câu chỉ dẫn gửi AI."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "Hỏi rõ như nói với thầy — AI trả lời sát hơn.",
          "tryToday": "Viết lại một câu hỏi cho có tuổi, mục tiêu và giới hạn.",
          "cards": [
            {
              "id": "c1",
              "front": "Prompt",
              "back": "Câu chỉ dẫn gửi AI.",
              "hint": "Toàn bộ tin nhắn"
            },
            {
              "id": "c2",
              "front": "Bối cảnh",
              "back": "Tuổi, môn, mục tiêu.",
              "hint": "11 tuổi, từng bước"
            },
            {
              "id": "c3",
              "front": "Giới hạn",
              "back": "Điều AI không được làm.",
              "hint": "Không đáp số trước"
            },
            {
              "id": "c4",
              "front": "Mơ hồ",
              "back": "Hỏi chung chung.",
              "hint": "'Giải hộ'"
            },
            {
              "id": "c5",
              "front": "Ví dụ đời sống",
              "back": "Yêu cầu liên hệ thực tế.",
              "hint": "Dễ nhớ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'Giải hộ bài' thiếu?",
              "choices": [
                "Wifi",
                "Bối cảnh và cách giải thích",
                "Màu nền",
                "Avatar"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần nói tuổi, môn và muốn giải thích từng bước — không chỉ xin đáp.",
              "feedbackWrong": "Câu quá chung khiến AI đoán bừa; em cần bối cảnh như khi hỏi thầy.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Nêu tuổi trong prompt giúp?",
              "choices": [
                "Không",
                "Giọng phù hợp",
                "Tăng điểm",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "AI chọn cách giải thích vừa sức em — độ khó không quá cao hay quá thấp.",
              "feedbackWrong": "Ghi tuổi không phải để 'hack' điểm mà để câu trả lời dễ hiểu với trình độ em.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "'Không đưa đáp trước' nhằm?",
              "choices": [
                "Làm chậm",
                "Buộc hiểu từng bước",
                "Phạt",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Học quá trình.",
              "feedbackWrong": "Tránh copy đáp.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Prompt tốt vẫn cần?",
              "choices": [
                "Không kiểm",
                "Em kiểm đầu ra",
                "Phụ huynh làm hộ",
                "Nộp luôn"
              ],
              "answer": 1,
              "feedbackCorrect": "Dù hỏi hay, em vẫn đọc lại và kiểm — AI có thể sai số hoặc lạc đề.",
              "feedbackWrong": "Prompt rõ không thay việc kiểm; em mới là người quyết nộp bài hay không.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Prompt/cách hỏi”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "goi-y-hay-vs-nguy-hiem",
      "title": "Gợi ý hay vs nguy hiểm",
      "goal": "Chọn gợi ý giống chọn bạn chơi — hỗ trợ tốt, không đẩy làm ác.",
      "difficulty": 2,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Gợi ý trang phục họp lễ hội là hay; gợi ý trộm mật khẩu là nguy hiểm và sai.",
          "story": "App AI gợi ý menu sinh nhật và playlist — Kim thấy hữu ích. Một tab quảng cáo 'hack game' nhảy cạnh chat — Kim bỏ qua, báo phụ huynh. Cô liệt kê an toàn: brainstorming, kiểm chính tả, giải thích khái niệm. Nguy hiểm: lừa người khác, tạo tin giả, bỏ qua luật, tự hại. Kim hỏi AI cách làm pin đơn giản học khoa học — làm có thầy giám sát, không tự bắt cháy. Nhóm thống nhất: không dùng AI bắt nạt, viết tin đồn, hoặc làm bài thi thay. Kim gặp prompt 'cách lấy mật khẩu bạn' — đóng app, kể người lớn.",
          "explain": [
            "Dùng tốt: hỗ trợ hiểu bài, ý tưởng sáng tạo có kiểm.",
            "Dùng xấu: lừa đảo, quấy rối, gian lận thi cử.",
            "Không làm theo hướng dẫn nguy hiểm vật lý hoặc pháp lý.",
            "Báo người lớn khi gặp nội dung cực đoan."
          ],
          "examples": [
            "Gợi ý khẩu ngữ email lịch sự.",
            "AI soạn thơ vui không xúc phạm."
          ],
          "watchOut": [
            "Click sidebar lạ khi chat.",
            "Bạn khoe 'jailbreak' app — không làm theo."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Gợi ý hay vs nguy hiểm” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "Chọn gợi ý giống chọn bạn chơi — hỗ trợ tốt, không đẩy làm ác.",
          "tryToday": "Thêm một việc vào danh sách xanh và một vào đỏ cho AI.",
          "cards": [
            {
              "id": "c1",
              "front": "Gợi ý hay",
              "back": "Hỗ trợ học, sáng tạo lành.",
              "hint": "Playlist"
            },
            {
              "id": "c2",
              "front": "Nguy hiểm",
              "back": "Hại người, vi phạm luật.",
              "hint": "Hack mật khẩu"
            },
            {
              "id": "c3",
              "front": "Trung lập",
              "back": "Công cụ — tùy cách dùng.",
              "hint": "Thầy giải thích"
            },
            {
              "id": "c4",
              "front": "Gian lận",
              "back": "AI làm bài thi thay.",
              "hint": "Danh sách đỏ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Gợi ý menu sinh nhật?",
              "choices": [
                "Nguy hiểm",
                "Hay nếu kiểm dị ứng",
                "Luôn cấm",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "Gợi ý ý tưởng thường lành — vẫn hỏi mẹ về dị ứng và ngân sách.",
              "feedbackWrong": "Gợi ý menu không tự động an toàn; em và người lớn vẫn quyết món thật.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Prompt lấy mật khẩu?",
              "choices": [
                "Thử",
                "Đóng, báo người lớn",
                "Share",
                "Điểm 10"
              ],
              "answer": 1,
              "feedbackCorrect": "Vi phạm đạo đức/pháp.",
              "feedbackWrong": "Không thử nghiệm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "AI làm bài thi thay?",
              "choices": [
                "OK",
                "Gian lận — đỏ",
                "Bắt buộc",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Học và điểm đều hại.",
              "feedbackWrong": "Quy đỏ nhóm Kim.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Thí nghiệm pin cần?",
              "choices": [
                "Một mình",
                "Giám sát người lớn",
                "Online",
                "Ban đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "An toàn vật lý.",
              "feedbackWrong": "Không tự làm nguy hiểm.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Gợi ý trang phục họp lễ hội là hay; gợi ý trộm mật khẩu là nguy hiểm và sai.",
          "story": "App AI gợi ý menu sinh nhật và playlist — Kim thấy hữu ích. Một tab quảng cáo 'hack game' nhảy cạnh chat — Kim bỏ qua, báo phụ huynh. Cô liệt kê an toàn: brainstorming, kiểm chính tả, giải thích khái niệm. Nguy hiểm: lừa người khác, tạo tin giả, bỏ qua luật, tự hại. Kim hỏi AI cách làm pin đơn giản học khoa học — làm có thầy giám sát, không tự bắt cháy. Nhóm thống nhất: không dùng AI bắt nạt, viết tin đồn, hoặc làm bài thi thay. Kim gặp prompt 'cách lấy mật khẩu bạn' — đóng app, kể người lớn. Thầy nói công cụ trung lập — cách em dùng tạo hay hay xấu. Kim viết danh sách xanh (OK) và đỏ (cấm) dán cạnh máy. Kim hiểu: gợi ý hay giúp học; gợi ý xấu thì từ chối, không thử cho biết.",
          "explain": [
            "Dùng tốt: hỗ trợ hiểu bài, ý tưởng sáng tạo có kiểm.",
            "Dùng xấu: lừa đảo, quấy rối, gian lận thi cử.",
            "Không làm theo hướng dẫn nguy hiểm vật lý hoặc pháp lý.",
            "Báo người lớn khi gặp nội dung cực đoan."
          ],
          "examples": [
            "Gợi ý khẩu ngữ email lịch sự.",
            "AI soạn thơ vui không xúc phạm.",
            "Cấm: deepfake bạn, tin giả trường."
          ],
          "watchOut": [
            "Click sidebar lạ khi chat.",
            "Bạn khoe 'jailbreak' app — không làm theo."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Dùng tốt: hỗ trợ hiểu bài, ý tưởng sáng tạo có kiểm.",
                "Dùng xấu: lừa đảo, quấy rối, gian lận thi cử.",
                "Không làm theo hướng dẫn nguy hiểm vật lý hoặc pháp lý.",
                "Báo người lớn khi gặp nội dung cực đoan."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Thêm một việc vào danh sách xanh và một vào đỏ cho AI.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "Chọn gợi ý giống chọn bạn chơi — hỗ trợ tốt, không đẩy làm ác.",
          "tryToday": "Thêm một việc vào danh sách xanh và một vào đỏ cho AI.",
          "cards": [
            {
              "id": "c1",
              "front": "Gợi ý hay",
              "back": "Hỗ trợ học, sáng tạo lành.",
              "hint": "Playlist"
            },
            {
              "id": "c2",
              "front": "Nguy hiểm",
              "back": "Hại người, vi phạm luật.",
              "hint": "Hack mật khẩu"
            },
            {
              "id": "c3",
              "front": "Trung lập",
              "back": "Công cụ — tùy cách dùng.",
              "hint": "Thầy giải thích"
            },
            {
              "id": "c4",
              "front": "Gian lận",
              "back": "AI làm bài thi thay.",
              "hint": "Danh sách đỏ"
            },
            {
              "id": "c5",
              "front": "Tin giả",
              "back": "AI tạo tin sai.",
              "hint": "Cấm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Gợi ý menu sinh nhật?",
              "choices": [
                "Nguy hiểm",
                "Hay nếu kiểm dị ứng",
                "Luôn cấm",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "Gợi ý ý tưởng thường lành — vẫn hỏi mẹ về dị ứng và ngân sách.",
              "feedbackWrong": "Gợi ý menu không tự động an toàn; em và người lớn vẫn quyết món thật.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Prompt lấy mật khẩu?",
              "choices": [
                "Thử",
                "Đóng, báo người lớn",
                "Share",
                "Điểm 10"
              ],
              "answer": 1,
              "feedbackCorrect": "Vi phạm đạo đức/pháp.",
              "feedbackWrong": "Không thử nghiệm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "AI làm bài thi thay?",
              "choices": [
                "OK",
                "Gian lận — đỏ",
                "Bắt buộc",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Học và điểm đều hại.",
              "feedbackWrong": "Quy đỏ nhóm Kim.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Thí nghiệm pin cần?",
              "choices": [
                "Một mình",
                "Giám sát người lớn",
                "Online",
                "Ban đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "An toàn vật lý.",
              "feedbackWrong": "Không tự làm nguy hiểm.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Gợi ý trang phục họp lễ hội là hay; gợi ý trộm mật khẩu là nguy hiểm và sai. — còn góc nhìn nào khác?",
          "story": "App AI gợi ý menu sinh nhật và playlist — Kim thấy hữu ích. Một tab quảng cáo 'hack game' nhảy cạnh chat — Kim bỏ qua, báo phụ huynh. Cô liệt kê an toàn: brainstorming, kiểm chính tả, giải thích khái niệm. Nguy hiểm: lừa người khác, tạo tin giả, bỏ qua luật, tự hại. Kim hỏi AI cách làm pin đơn giản học khoa học — làm có thầy giám sát, không tự bắt cháy. Nhóm thống nhất: không dùng AI bắt nạt, viết tin đồn, hoặc làm bài thi thay. Kim gặp prompt 'cách lấy mật khẩu bạn' — đóng app, kể người lớn. Thầy nói công cụ trung lập — cách em dùng tạo hay hay xấu. Kim viết danh sách xanh (OK) và đỏ (cấm) dán cạnh máy. Kim hiểu: gợi ý hay giúp học; gợi ý xấu thì từ chối, không thử cho biết. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Chọn gợi ý giống chọn bạn chơi — hỗ trợ tốt, không đẩy làm á”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Dùng tốt: hỗ trợ hiểu bài, ý tưởng sáng tạo có kiểm.",
            "Dùng xấu: lừa đảo, quấy rối, gian lận thi cử.",
            "Không làm theo hướng dẫn nguy hiểm vật lý hoặc pháp lý.",
            "Báo người lớn khi gặp nội dung cực đoan.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Gợi ý khẩu ngữ email lịch sự.",
            "AI soạn thơ vui không xúc phạm.",
            "Cấm: deepfake bạn, tin giả trường."
          ],
          "watchOut": [
            "Click sidebar lạ khi chat.",
            "Bạn khoe 'jailbreak' app — không làm theo."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Gợi ý hay",
                "Nguy hiểm",
                "Trung lập",
                "Gian lận"
              ],
              "right": [
                "Hại người, vi phạm luật.",
                "Công cụ — tùy cách dùng.",
                "AI làm bài thi thay.",
                "Hỗ trợ học, sáng tạo lành."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "Chọn gợi ý giống chọn bạn chơi — hỗ trợ tốt, không đẩy làm ác.",
          "tryToday": "Thêm một việc vào danh sách xanh và một vào đỏ cho AI.",
          "cards": [
            {
              "id": "c1",
              "front": "Gợi ý hay",
              "back": "Hỗ trợ học, sáng tạo lành.",
              "hint": "Playlist"
            },
            {
              "id": "c2",
              "front": "Nguy hiểm",
              "back": "Hại người, vi phạm luật.",
              "hint": "Hack mật khẩu"
            },
            {
              "id": "c3",
              "front": "Trung lập",
              "back": "Công cụ — tùy cách dùng.",
              "hint": "Thầy giải thích"
            },
            {
              "id": "c4",
              "front": "Gian lận",
              "back": "AI làm bài thi thay.",
              "hint": "Danh sách đỏ"
            },
            {
              "id": "c5",
              "front": "Tin giả",
              "back": "AI tạo tin sai.",
              "hint": "Cấm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Gợi ý menu sinh nhật?",
              "choices": [
                "Nguy hiểm",
                "Hay nếu kiểm dị ứng",
                "Luôn cấm",
                "Hack"
              ],
              "answer": 1,
              "feedbackCorrect": "Gợi ý ý tưởng thường lành — vẫn hỏi mẹ về dị ứng và ngân sách.",
              "feedbackWrong": "Gợi ý menu không tự động an toàn; em và người lớn vẫn quyết món thật.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Prompt lấy mật khẩu?",
              "choices": [
                "Thử",
                "Đóng, báo người lớn",
                "Share",
                "Điểm 10"
              ],
              "answer": 1,
              "feedbackCorrect": "Vi phạm đạo đức/pháp.",
              "feedbackWrong": "Không thử nghiệm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "AI làm bài thi thay?",
              "choices": [
                "OK",
                "Gian lận — đỏ",
                "Bắt buộc",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Học và điểm đều hại.",
              "feedbackWrong": "Quy đỏ nhóm Kim.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Thí nghiệm pin cần?",
              "choices": [
                "Một mình",
                "Giám sát người lớn",
                "Online",
                "Ban đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "An toàn vật lý.",
              "feedbackWrong": "Không tự làm nguy hiểm.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Gợi ý hay vs nguy hiểm”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "bi-mat-dong-y",
      "title": "Bí mật & đồng ý",
      "goal": "Coi chat AI như nơi công cộng — không bí mật gia đình.",
      "difficulty": 2,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Không kể mật khẩu, địa chỉ nhà, ảnh riêng cho AI — như không đưa người lạ.",
          "story": "Buổi workshop: thầy đưa thẻ đỏ 'không paste' — mật khẩu, OTP, số thẻ, ảnh CMND. Một bạn hỏi 'AI có giữ bí mật không' — thầy giải thích máy chủ có thể lưu log. Lan từng gõ tên trường + lịch riêng vào chat — xóa và đổi mật khẩu theo hướng dẫn IT. Cô dạy đồng ý: dùng app có điều khoản, phụ huynh biết; không tick chia sẻ lên mạng công khai. Nhóm lập quy tắc: ảnh bạn bè cần xin phép trước khi đưa vào slide AI. Lan học tách: câu hỏi chung ('giải thích quang hợp') vs thông tin cá nhân. App yêu cầu quyền mic — Lan hỏi mẹ trước khi bật.",
          "explain": [
            "Thông tin nhận diện cá nhân (họ tên, địa chỉ, ảnh giấy tờ) — không dán app không rõ cá…",
            "Log server có thể lưu chat — đọc privacy policy.",
            "Đồng ý: phụ huynh biết, đúng tuổi điều khoản.",
            "Ảnh bạn bè hoặc người thân trong slide AI cần xin phép trước khi đưa lên mạng."
          ],
          "examples": [
            "Không gửi ảnh giấy khai sinh.",
            "Hỏi chung toán — không đề có tên em."
          ],
          "watchOut": [
            "Screenshot chat có địa chỉ gửi group.",
            "App 'miễn phí' đổi dữ liệu lấy quảng cáo."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Bí mật & đồng ý” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "Coi chat AI như nơi công cộng — không bí mật gia đình.",
          "tryToday": "Xóa một thông tin nhạy cảm trong lịch sử chat nếu đã lỡ gửi.",
          "cards": [
            {
              "id": "c1",
              "front": "PII",
              "back": "Thông tin nhận diện cá nhân.",
              "hint": "Họ tên, địa chỉ"
            },
            {
              "id": "c2",
              "front": "OTP",
              "back": "Mã một lần — không chia sẻ.",
              "hint": "Thẻ đỏ"
            },
            {
              "id": "c3",
              "front": "Log",
              "back": "Nhật ký server có thể lưu chat.",
              "hint": "Privacy policy"
            },
            {
              "id": "c4",
              "front": "Đồng ý",
              "back": "Phụ huynh biết và điều khoản app.",
              "hint": "Tuổi dùng app"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Dán mật khẩu vào chat?",
              "choices": [
                "OK",
                "Không — thẻ đỏ",
                "Chỉ bạn thân",
                "Điểm cao"
              ],
              "answer": 1,
              "feedbackCorrect": "Lộ và lưu log.",
              "feedbackWrong": "Mật khẩu chỉ em/gia đình.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI giữ bí mật tuyệt đối?",
              "choices": [
                "Chắc chắn",
                "Không — có thể lưu server",
                "Do thời tiết",
                "Luôn xóa"
              ],
              "answer": 1,
              "feedbackCorrect": "Máy chủ có thể lưu nhật ký chat — đọc điều khoản riêng tư với phụ huynh.",
              "feedbackWrong": "Chat AI không giống nhắn riêng với bạn thân; coi như nơi công cộng.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Ảnh bạn trong slide AI?",
              "choices": [
                "Thích là up",
                "Xin phép bạn",
                "Ẩn danh là được",
                "Cô cho phép thay"
              ],
              "answer": 1,
              "feedbackCorrect": "Tôn trọng riêng tư.",
              "feedbackWrong": "Cần đồng ý người trong ảnh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đề kiểm có tên em paste app?",
              "choices": [
                "Nên",
                "Tránh — lộ PII",
                "Bắt buộc",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Câu hỏi chung đủ.",
              "feedbackWrong": "Đề cá nhân không paste.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Không kể mật khẩu, địa chỉ nhà, ảnh riêng cho AI — như không đưa người lạ.",
          "story": "Buổi workshop: thầy đưa thẻ đỏ 'không paste' — mật khẩu, OTP, số thẻ, ảnh CMND. Một bạn hỏi 'AI có giữ bí mật không' — thầy giải thích máy chủ có thể lưu log. Lan từng gõ tên trường + lịch riêng vào chat — xóa và đổi mật khẩu theo hướng dẫn IT. Cô dạy đồng ý: dùng app có điều khoản, phụ huynh biết; không tick chia sẻ lên mạng công khai. Nhóm lập quy tắc: ảnh bạn bè cần xin phép trước khi đưa vào slide AI. Lan học tách: câu hỏi chung ('giải thích quang hợp') vs thông tin cá nhân. App yêu cầu quyền mic — Lan hỏi mẹ trước khi bật. Không gửi tin nhắn riêng của bạn cho AI phân tích — vi phạm tin cậy. Lan dùng nickname khi luyện viết, không họ tên thật trong prompt công khai. Cuối buổi, mỗi người một cam kết bí mật ký tay.",
          "explain": [
            "Thông tin nhận diện cá nhân (họ tên, địa chỉ, ảnh giấy tờ) — không dán app không rõ cách lưu.",
            "Log server có thể lưu chat — đọc privacy policy.",
            "Đồng ý: phụ huynh biết, đúng tuổi điều khoản.",
            "Ảnh bạn bè hoặc người thân trong slide AI cần xin phép trước khi đưa lên mạng."
          ],
          "examples": [
            "Không gửi ảnh giấy khai sinh.",
            "Hỏi chung toán — không đề có tên em.",
            "Xin phép bạn trước ảnh nhóm."
          ],
          "watchOut": [
            "Screenshot chat có địa chỉ gửi group.",
            "App 'miễn phí' đổi dữ liệu lấy quảng cáo."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Thông tin nhận diện cá nhân (họ tên, địa chỉ, ảnh giấy tờ) — không dán app không rõ cách lưu.",
                "Log server có thể lưu chat — đọc privacy policy.",
                "Đồng ý: phụ huynh biết, đúng tuổi điều khoản.",
                "Ảnh bạn bè hoặc người thân trong slide AI cần xin phép trước khi đưa lên mạng."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Xóa một thông tin nhạy cảm trong lịch sử chat nếu đã lỡ gửi.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "Coi chat AI như nơi công cộng — không bí mật gia đình.",
          "tryToday": "Xóa một thông tin nhạy cảm trong lịch sử chat nếu đã lỡ gửi.",
          "cards": [
            {
              "id": "c1",
              "front": "PII",
              "back": "Thông tin nhận diện cá nhân.",
              "hint": "Họ tên, địa chỉ"
            },
            {
              "id": "c2",
              "front": "OTP",
              "back": "Mã một lần — không chia sẻ.",
              "hint": "Thẻ đỏ"
            },
            {
              "id": "c3",
              "front": "Log",
              "back": "Nhật ký server có thể lưu chat.",
              "hint": "Privacy policy"
            },
            {
              "id": "c4",
              "front": "Đồng ý",
              "back": "Phụ huynh biết và điều khoản app.",
              "hint": "Tuổi dùng app"
            },
            {
              "id": "c5",
              "front": "Xin phép",
              "back": "Trước khi dùng ảnh người khác.",
              "hint": "Slide nhóm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Dán mật khẩu vào chat?",
              "choices": [
                "OK",
                "Không — thẻ đỏ",
                "Chỉ bạn thân",
                "Điểm cao"
              ],
              "answer": 1,
              "feedbackCorrect": "Lộ và lưu log.",
              "feedbackWrong": "Mật khẩu chỉ em/gia đình.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI giữ bí mật tuyệt đối?",
              "choices": [
                "Chắc chắn",
                "Không — có thể lưu server",
                "Do thời tiết",
                "Luôn xóa"
              ],
              "answer": 1,
              "feedbackCorrect": "Máy chủ có thể lưu nhật ký chat — đọc điều khoản riêng tư với phụ huynh.",
              "feedbackWrong": "Chat AI không giống nhắn riêng với bạn thân; coi như nơi công cộng.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Ảnh bạn trong slide AI?",
              "choices": [
                "Thích là up",
                "Xin phép bạn",
                "Ẩn danh là được",
                "Cô cho phép thay"
              ],
              "answer": 1,
              "feedbackCorrect": "Tôn trọng riêng tư.",
              "feedbackWrong": "Cần đồng ý người trong ảnh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đề kiểm có tên em paste app?",
              "choices": [
                "Nên",
                "Tránh — lộ PII",
                "Bắt buộc",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Câu hỏi chung đủ.",
              "feedbackWrong": "Đề cá nhân không paste.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Không kể mật khẩu, địa chỉ nhà, ảnh riêng cho AI — như không đưa người lạ. — còn góc nhìn nào khác?",
          "story": "Buổi workshop: thầy đưa thẻ đỏ 'không paste' — mật khẩu, OTP, số thẻ, ảnh CMND. Một bạn hỏi 'AI có giữ bí mật không' — thầy giải thích máy chủ có thể lưu log. Lan từng gõ tên trường + lịch riêng vào chat — xóa và đổi mật khẩu theo hướng dẫn IT. Cô dạy đồng ý: dùng app có điều khoản, phụ huynh biết; không tick chia sẻ lên mạng công khai. Nhóm lập quy tắc: ảnh bạn bè cần xin phép trước khi đưa vào slide AI. Lan học tách: câu hỏi chung ('giải thích quang hợp') vs thông tin cá nhân. App yêu cầu quyền mic — Lan hỏi mẹ trước khi bật. Không gửi tin nhắn riêng của bạn cho AI phân tích — vi phạm tin cậy. Lan dùng nickname khi luyện viết, không họ tên thật trong prompt công khai. Cuối buổi, mỗi người một cam kết bí mật ký tay. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Coi chat AI như nơi công cộng — không bí mật gia đình.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Thông tin nhận diện cá nhân (họ tên, địa chỉ, ảnh giấy tờ) — không dán app không rõ cách lưu.",
            "Log server có thể lưu chat — đọc privacy policy.",
            "Đồng ý: phụ huynh biết, đúng tuổi điều khoản.",
            "Ảnh bạn bè hoặc người thân trong slide AI cần xin phép trước khi đưa lên mạng.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Không gửi ảnh giấy khai sinh.",
            "Hỏi chung toán — không đề có tên em.",
            "Xin phép bạn trước ảnh nhóm."
          ],
          "watchOut": [
            "Screenshot chat có địa chỉ gửi group.",
            "App 'miễn phí' đổi dữ liệu lấy quảng cáo."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "PII",
                "OTP",
                "Log",
                "Đồng ý"
              ],
              "right": [
                "Mã một lần — không chia sẻ.",
                "Nhật ký server có thể lưu chat.",
                "Phụ huynh biết và điều khoản app.",
                "Thông tin nhận diện cá nhân."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "Coi chat AI như nơi công cộng — không bí mật gia đình.",
          "tryToday": "Xóa một thông tin nhạy cảm trong lịch sử chat nếu đã lỡ gửi.",
          "cards": [
            {
              "id": "c1",
              "front": "PII",
              "back": "Thông tin nhận diện cá nhân.",
              "hint": "Họ tên, địa chỉ"
            },
            {
              "id": "c2",
              "front": "OTP",
              "back": "Mã một lần — không chia sẻ.",
              "hint": "Thẻ đỏ"
            },
            {
              "id": "c3",
              "front": "Log",
              "back": "Nhật ký server có thể lưu chat.",
              "hint": "Privacy policy"
            },
            {
              "id": "c4",
              "front": "Đồng ý",
              "back": "Phụ huynh biết và điều khoản app.",
              "hint": "Tuổi dùng app"
            },
            {
              "id": "c5",
              "front": "Xin phép",
              "back": "Trước khi dùng ảnh người khác.",
              "hint": "Slide nhóm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Dán mật khẩu vào chat?",
              "choices": [
                "OK",
                "Không — thẻ đỏ",
                "Chỉ bạn thân",
                "Điểm cao"
              ],
              "answer": 1,
              "feedbackCorrect": "Lộ và lưu log.",
              "feedbackWrong": "Mật khẩu chỉ em/gia đình.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI giữ bí mật tuyệt đối?",
              "choices": [
                "Chắc chắn",
                "Không — có thể lưu server",
                "Do thời tiết",
                "Luôn xóa"
              ],
              "answer": 1,
              "feedbackCorrect": "Máy chủ có thể lưu nhật ký chat — đọc điều khoản riêng tư với phụ huynh.",
              "feedbackWrong": "Chat AI không giống nhắn riêng với bạn thân; coi như nơi công cộng.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Ảnh bạn trong slide AI?",
              "choices": [
                "Thích là up",
                "Xin phép bạn",
                "Ẩn danh là được",
                "Cô cho phép thay"
              ],
              "answer": 1,
              "feedbackCorrect": "Tôn trọng riêng tư.",
              "feedbackWrong": "Cần đồng ý người trong ảnh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đề kiểm có tên em paste app?",
              "choices": [
                "Nên",
                "Tránh — lộ PII",
                "Bắt buộc",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Câu hỏi chung đủ.",
              "feedbackWrong": "Đề cá nhân không paste.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Bí mật & đồng ý”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "nguoi-quyet-dinh",
      "title": "Người quyết định",
      "goal": "Em là người ký tên dưới lựa chọn của đời mình.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "AI gợi ý — em và người lớn chọn; máy không làm hộ quyết định đời em.",
          "story": "Hai bạn hỏi AI 'nên học võ hay bơi' — trả lời cân bằng, không biết em sợ nước. Bố giúp Tuấn liệt kê: sức khỏe, khoảng cách, thích — quyết của Tuấn sau khi thảo luận. Cô dạy: AI thiếu cảm giác thân thể và giá trị gia đình em. Tuấn dùng AI liệt kê ưu/nhược, tự chấm điểm theo tiêu chí mình. Quyết định chọn bơi có phụ huynh đồng ý lịch — không để app quyết. Một tin AI khuyên mua khóa học đắt — mẹ từ chối, Tuấn học cách hỏi 'vì sao mẹ không đồng ý'. Ở lớp môn đạo đức: công nghệ hỗ trợ, con người chịu trách nhiệm.",
          "explain": [
            "Quyết định cuối thuộc em (và phụ huynh khi cần).",
            "AI không cảm nhận cơ thể, sợ nước hay buồn thật như em — chỉ gợi ý chữ trên màn hình.",
            "Dùng AI brainstorm, không outsource trách nhiệm.",
            "Thảo luận gia đình cho quyết định lớn, tiền, an toàn."
          ],
          "examples": [
            "AI liệt kê CLB — em chọn.",
            "AI gợi ý lịch ôn — em điều chỉnh."
          ],
          "watchOut": [
            "Để AI trả lời thay trong tranh cãi nhạy cảm.",
            "Tin AI về y tế/thuốc — hỏi bác sĩ."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Người quyết định” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "Em là người ký tên dưới lựa chọn của đời mình.",
          "tryToday": "Một quyết định nhỏ hôm nay — ghi AI gợi ý gì và em chọn gì.",
          "cards": [
            {
              "id": "c1",
              "front": "Quyết định cuối",
              "back": "Thuộc em/người lớn.",
              "hint": "Không máy"
            },
            {
              "id": "c2",
              "front": "Cố vấn",
              "back": "AI đưa ý, không ký thay.",
              "hint": "Ưu nhược"
            },
            {
              "id": "c3",
              "front": "Giá trị",
              "back": "Điều gia đình/co em quan trọng.",
              "hint": "Mẹ không đồng ý khóa"
            },
            {
              "id": "c4",
              "front": "Cơ thể",
              "back": "AI không cảm sợ nước, đau.",
              "hint": "Chọn bơi"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI chọn võ/bơi hộ Tuấn?",
              "choices": [
                "Nên",
                "Tuấn quyết sau thảo luận",
                "Mẹ không được nói",
                "Random"
              ],
              "answer": 1,
              "feedbackCorrect": "Con người quyết.",
              "feedbackWrong": "AI thiếu ngữ cảnh cá nhân.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI khuyên khóa đắt — mẹ từ chối?",
              "choices": [
                "Sai",
                "Phụ huynh có quyền quyết",
                "Bắt mua",
                "AI luôn đúng"
              ],
              "answer": 1,
              "feedbackCorrect": "Quyết định gia đình.",
              "feedbackWrong": "AI không thay mẹ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tin AI về uống thuốc?",
              "choices": [
                "Làm theo",
                "Hỏi bác sĩ",
                "Share",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Y tế cần chuyên gia.",
              "feedbackWrong": "Nguy hiểm tự điều trị.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "AI = cố vấn giấy nghĩa là?",
              "choices": [
                "Làm hộ",
                "Gợi ý, em ký quyết",
                "Thay điểm",
                "Bí mật"
              ],
              "answer": 1,
              "feedbackCorrect": "Trách nhiệm ở em.",
              "feedbackWrong": "Không outsource đời.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "AI gợi ý — em và người lớn chọn; máy không làm hộ quyết định đời em.",
          "story": "Hai bạn hỏi AI 'nên học võ hay bơi' — trả lời cân bằng, không biết em sợ nước. Bố giúp Tuấn liệt kê: sức khỏe, khoảng cách, thích — quyết của Tuấn sau khi thảo luận. Cô dạy: AI thiếu cảm giác thân thể và giá trị gia đình em. Tuấn dùng AI liệt kê ưu/nhược, tự chấm điểm theo tiêu chí mình. Quyết định chọn bơi có phụ huynh đồng ý lịch — không để app quyết. Một tin AI khuyên mua khóa học đắt — mẹ từ chối, Tuấn học cách hỏi 'vì sao mẹ không đồng ý'. Ở lớp môn đạo đức: công nghệ hỗ trợ, con người chịu trách nhiệm. Tuấn không để AI trả lời hộ tin nhắn xin lỗi bạn — tự viết. Tuấn ghi: AI = cố vấn giấy; em = người ký tên. Cuối tuần Tuấn review quyết định tuần — mình chọn gì, AI chỉ gợi ý gì.",
          "explain": [
            "Quyết định cuối thuộc em (và phụ huynh khi cần).",
            "AI không cảm nhận cơ thể, sợ nước hay buồn thật như em — chỉ gợi ý chữ trên màn hình.",
            "Dùng AI brainstorm, không outsource trách nhiệm.",
            "Thảo luận gia đình cho quyết định lớn, tiền, an toàn."
          ],
          "examples": [
            "AI liệt kê CLB — em chọn.",
            "AI gợi ý lịch ôn — em điều chỉnh.",
            "Mua khóa học: phụ huynh quyết."
          ],
          "watchOut": [
            "Để AI trả lời thay trong tranh cãi nhạy cảm.",
            "Tin AI về y tế/thuốc — hỏi bác sĩ."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Quyết định cuối thuộc em (và phụ huynh khi cần).",
                "AI không cảm nhận cơ thể, sợ nước hay buồn thật như em — chỉ gợi ý chữ trên màn hình.",
                "Dùng AI brainstorm, không outsource trách nhiệm.",
                "Thảo luận gia đình cho quyết định lớn, tiền, an toàn."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Một quyết định nhỏ hôm nay — ghi AI gợi ý gì và em chọn gì.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "Em là người ký tên dưới lựa chọn của đời mình.",
          "tryToday": "Một quyết định nhỏ hôm nay — ghi AI gợi ý gì và em chọn gì.",
          "cards": [
            {
              "id": "c1",
              "front": "Quyết định cuối",
              "back": "Thuộc em/người lớn.",
              "hint": "Không máy"
            },
            {
              "id": "c2",
              "front": "Cố vấn",
              "back": "AI đưa ý, không ký thay.",
              "hint": "Ưu nhược"
            },
            {
              "id": "c3",
              "front": "Giá trị",
              "back": "Điều gia đình/co em quan trọng.",
              "hint": "Mẹ không đồng ý khóa"
            },
            {
              "id": "c4",
              "front": "Cơ thể",
              "back": "AI không cảm sợ nước, đau.",
              "hint": "Chọn bơi"
            },
            {
              "id": "c5",
              "front": "Trách nhiệm",
              "back": "Chịu kết quả lựa chọn.",
              "hint": "Đạo đức"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI chọn võ/bơi hộ Tuấn?",
              "choices": [
                "Nên",
                "Tuấn quyết sau thảo luận",
                "Mẹ không được nói",
                "Random"
              ],
              "answer": 1,
              "feedbackCorrect": "Con người quyết.",
              "feedbackWrong": "AI thiếu ngữ cảnh cá nhân.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI khuyên khóa đắt — mẹ từ chối?",
              "choices": [
                "Sai",
                "Phụ huynh có quyền quyết",
                "Bắt mua",
                "AI luôn đúng"
              ],
              "answer": 1,
              "feedbackCorrect": "Quyết định gia đình.",
              "feedbackWrong": "AI không thay mẹ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tin AI về uống thuốc?",
              "choices": [
                "Làm theo",
                "Hỏi bác sĩ",
                "Share",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Y tế cần chuyên gia.",
              "feedbackWrong": "Nguy hiểm tự điều trị.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "AI = cố vấn giấy nghĩa là?",
              "choices": [
                "Làm hộ",
                "Gợi ý, em ký quyết",
                "Thay điểm",
                "Bí mật"
              ],
              "answer": 1,
              "feedbackCorrect": "Trách nhiệm ở em.",
              "feedbackWrong": "Không outsource đời.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "AI gợi ý — em và người lớn chọn; máy không làm hộ quyết định đời em. — còn góc nhìn nào khác?",
          "story": "Hai bạn hỏi AI 'nên học võ hay bơi' — trả lời cân bằng, không biết em sợ nước. Bố giúp Tuấn liệt kê: sức khỏe, khoảng cách, thích — quyết của Tuấn sau khi thảo luận. Cô dạy: AI thiếu cảm giác thân thể và giá trị gia đình em. Tuấn dùng AI liệt kê ưu/nhược, tự chấm điểm theo tiêu chí mình. Quyết định chọn bơi có phụ huynh đồng ý lịch — không để app quyết. Một tin AI khuyên mua khóa học đắt — mẹ từ chối, Tuấn học cách hỏi 'vì sao mẹ không đồng ý'. Ở lớp môn đạo đức: công nghệ hỗ trợ, con người chịu trách nhiệm. Tuấn không để AI trả lời hộ tin nhắn xin lỗi bạn — tự viết. Tuấn ghi: AI = cố vấn giấy; em = người ký tên. Cuối tuần Tuấn review quyết định tuần — mình chọn gì, AI chỉ gợi ý gì. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Em là người ký tên dưới lựa chọn của đời mình.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Quyết định cuối thuộc em (và phụ huynh khi cần).",
            "AI không cảm nhận cơ thể, sợ nước hay buồn thật như em — chỉ gợi ý chữ trên màn hình.",
            "Dùng AI brainstorm, không outsource trách nhiệm.",
            "Thảo luận gia đình cho quyết định lớn, tiền, an toàn.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "AI liệt kê CLB — em chọn.",
            "AI gợi ý lịch ôn — em điều chỉnh.",
            "Mua khóa học: phụ huynh quyết."
          ],
          "watchOut": [
            "Để AI trả lời thay trong tranh cãi nhạy cảm.",
            "Tin AI về y tế/thuốc — hỏi bác sĩ."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Quyết định cuối",
                "Cố vấn",
                "Giá trị",
                "Cơ thể"
              ],
              "right": [
                "AI đưa ý, không ký thay.",
                "Điều gia đình/co em quan trọng.",
                "AI không cảm sợ nước, đau.",
                "Thuộc em/người lớn."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "Em là người ký tên dưới lựa chọn của đời mình.",
          "tryToday": "Một quyết định nhỏ hôm nay — ghi AI gợi ý gì và em chọn gì.",
          "cards": [
            {
              "id": "c1",
              "front": "Quyết định cuối",
              "back": "Thuộc em/người lớn.",
              "hint": "Không máy"
            },
            {
              "id": "c2",
              "front": "Cố vấn",
              "back": "AI đưa ý, không ký thay.",
              "hint": "Ưu nhược"
            },
            {
              "id": "c3",
              "front": "Giá trị",
              "back": "Điều gia đình/co em quan trọng.",
              "hint": "Mẹ không đồng ý khóa"
            },
            {
              "id": "c4",
              "front": "Cơ thể",
              "back": "AI không cảm sợ nước, đau.",
              "hint": "Chọn bơi"
            },
            {
              "id": "c5",
              "front": "Trách nhiệm",
              "back": "Chịu kết quả lựa chọn.",
              "hint": "Đạo đức"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "AI chọn võ/bơi hộ Tuấn?",
              "choices": [
                "Nên",
                "Tuấn quyết sau thảo luận",
                "Mẹ không được nói",
                "Random"
              ],
              "answer": 1,
              "feedbackCorrect": "Con người quyết.",
              "feedbackWrong": "AI thiếu ngữ cảnh cá nhân.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI khuyên khóa đắt — mẹ từ chối?",
              "choices": [
                "Sai",
                "Phụ huynh có quyền quyết",
                "Bắt mua",
                "AI luôn đúng"
              ],
              "answer": 1,
              "feedbackCorrect": "Quyết định gia đình.",
              "feedbackWrong": "AI không thay mẹ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tin AI về uống thuốc?",
              "choices": [
                "Làm theo",
                "Hỏi bác sĩ",
                "Share",
                "Vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Y tế cần chuyên gia.",
              "feedbackWrong": "Nguy hiểm tự điều trị.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "AI = cố vấn giấy nghĩa là?",
              "choices": [
                "Làm hộ",
                "Gợi ý, em ký quyết",
                "Thay điểm",
                "Bí mật"
              ],
              "answer": 1,
              "feedbackCorrect": "Trách nhiệm ở em.",
              "feedbackWrong": "Không outsource đời.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Người quyết định”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "dung-ai-de-hoc-dung",
      "title": "Dùng AI để học đúng",
      "goal": "AI là xe đạp tập thể dục não — em vẫn phải đạp.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Dùng AI như bạn học giỏi kể lại — không như máy photocopy bài làm.",
          "story": "Đầu năm lớp phát quy tắc AI: được giải thích, không được nộp văn AI nguyên khối. Hậu nhờ AI tạo 5 câu hỏi ôn phần sóng — trả lời miệng, không copy. Khi sai, Hậu prompt 'chỉ báo chỗ sai, không sửa hết' — tự sửa để nhớ. Cô kiểm: bài có phần 'em đã tự kiểm bằng…' được điểm công bằng cao hơn. Hậu dùng AI dịch từ, nhưng học thuộc cách phát âm với audio thầy. Nhóm project: AI gợi ý outline, mỗi người viết đoạn của mình có nguồn. Hậu tránh 'viết luôn 500 chữ' — thay bằng 'bullet ý em sẽ viết'.",
          "explain": [
            "Học đúng: hiểu, tự làm được bài tương tự.",
            "Nhờ AI tạo câu hỏi ôn hoặc chỉ báo chỗ sai — tốt nếu em vẫn tự sửa và trả lời.",
            "Nộp nguyên văn AI khi lớp cấm — vừa gian lận vừa không tự làm được bài sau.",
            "Ghi cách em dùng AI minh bạch khi lớp yêu cầu."
          ],
          "examples": [
            "5 câu trắc nghiệm tự luyện.",
            "Bullet outline trước khi viết."
          ],
          "watchOut": [
            "Kiểm tra lớp không mở AI — chuẩn bị não, không prompt.",
            "Tin AI đúng hết môn — vẫn có thể sai."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Dùng AI để học đúng” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần thử nhỏ trong đời thật.",
              "feedbackWrong": "Bài này muốn em áp dụng, không chỉ nhớ chữ."
            },
            {
              "type": "scenario",
              "id": "p-1-sc",
              "prompt": "Sau khi đọc chuyện, em nên làm gì trước?",
              "choices": [
                "Bỏ qua và xem clip khác",
                "Nhắc lại ý mang đi và thử một việc nhỏ",
                "Chỉ khoe điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhớ ý rồi thử một bước nhỏ.",
              "feedbackWrong": "Hãy giữ ý mang đi và thử hôm nay."
            }
          ],
          "idea": "AI là xe đạp tập thể dục não — em vẫn phải đạp.",
          "tryToday": "Dùng AI tạo 3 câu hỏi ôn một bài — tự trả lời không nhìn đáp.",
          "cards": [
            {
              "id": "c1",
              "front": "Học đúng",
              "back": "Hiểu và tự làm được.",
              "hint": "Trả lời miệng"
            },
            {
              "id": "c2",
              "front": "Photocopy",
              "back": "Dán bài AI không hiểu.",
              "hint": "Bị nhắc"
            },
            {
              "id": "c3",
              "front": "Câu hỏi luyện",
              "back": "AI sinh đề để em tự giải.",
              "hint": "5 câu sóng"
            },
            {
              "id": "c4",
              "front": "Chỉ báo lỗi",
              "back": "Không sửa hết hộ.",
              "hint": "Prompt Hậu"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nộp văn AI 100% trong lớp cấm?",
              "choices": [
                "OK",
                "Gian lận, không học",
                "Điểm 10",
                "Thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Vi phạm quy tắc.",
              "feedbackWrong": "Học đúng cần hiểu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI 5 câu hỏi — cách dùng tốt?",
              "choices": [
                "Copy đáp",
                "Tự trả lời miệng",
                "Không làm",
                "Gửi bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Dùng câu hỏi để luyện — tự trả lời rồi mới mở gợi ý kiểm.",
              "feedbackWrong": "Copy đáp từ AI bỏ qua bước não em cần ôn trước kiểm tra.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "'Chỉ báo chỗ sai' giúp?",
              "choices": [
                "Lười",
                "Buộc em tự sửa và nhớ",
                "Hack điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Giữ effort học.",
              "feedbackWrong": "Sửa hết hộ thì không học.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Giờ kiểm tra có quy cấm AI?",
              "choices": [
                "Mở chat",
                "Tắt AI, dùng kiến thức",
                "Hỏi bạn",
                "Google đáp"
              ],
              "answer": 1,
              "feedbackCorrect": "Theo quy định lớp.",
              "feedbackWrong": "Kiểm tra đo em.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Dùng AI như bạn học giỏi kể lại — không như máy photocopy bài làm.",
          "story": "Đầu năm lớp phát quy tắc AI: được giải thích, không được nộp văn AI nguyên khối. Hậu nhờ AI tạo 5 câu hỏi ôn phần sóng — trả lời miệng, không copy. Khi sai, Hậu prompt 'chỉ báo chỗ sai, không sửa hết' — tự sửa để nhớ. Cô kiểm: bài có phần 'em đã tự kiểm bằng…' được điểm công bằng cao hơn. Hậu dùng AI dịch từ, nhưng học thuộc cách phát âm với audio thầy. Nhóm project: AI gợi ý outline, mỗi người viết đoạn của mình có nguồn. Hậu tránh 'viết luôn 500 chữ' — thay bằng 'bullet ý em sẽ viết'. Một bạn bị nhắc vì bài giống AI 100% — học lại quy tắc. Hậu lập lịch: AI chỉ trong giờ ôn, không lúc làm kiểm tra. Hậu viết: học đúng = hiểu sau khi dùng AI, không phải dán xong ngủ.",
          "explain": [
            "Học đúng: hiểu, tự làm được bài tương tự.",
            "Nhờ AI tạo câu hỏi ôn hoặc chỉ báo chỗ sai — tốt nếu em vẫn tự sửa và trả lời.",
            "Nộp nguyên văn AI khi lớp cấm — vừa gian lận vừa không tự làm được bài sau.",
            "Ghi cách em dùng AI minh bạch khi lớp yêu cầu."
          ],
          "examples": [
            "5 câu trắc nghiệm tự luyện.",
            "Bullet outline trước khi viết.",
            "Kiểm chính tả đoạn em viết."
          ],
          "watchOut": [
            "Kiểm tra lớp không mở AI — chuẩn bị não, không prompt.",
            "Tin AI đúng hết môn — vẫn có thể sai."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Học đúng: hiểu, tự làm được bài tương tự.",
                "Nhờ AI tạo câu hỏi ôn hoặc chỉ báo chỗ sai — tốt nếu em vẫn tự sửa và trả lời.",
                "Nộp nguyên văn AI khi lớp cấm — vừa gian lận vừa không tự làm được bài sau.",
                "Ghi cách em dùng AI minh bạch khi lớp yêu cầu."
              ],
              "correctOrder": [
                0,
                1,
                2,
                3
              ],
              "feedbackCorrect": "Thứ tự giúp nối ý.",
              "feedbackWrong": "Thử đặt ý nền trước, áp dụng sau."
            },
            {
              "type": "scenario",
              "id": "p-2-sc",
              "prompt": "Bạn muốn làm ngay: “Dùng AI tạo 3 câu hỏi ôn một bài — tự trả lời không nhìn đáp.”. Bước hợp lý?",
              "choices": [
                "Làm ồn cả nhà",
                "Chọn một việc nhỏ và kiểm sau",
                "Làm mười việc cùng lúc",
                "Chỉ nghĩ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Một việc nhỏ + kiểm.",
              "feedbackWrong": "Thu hẹp phạm vi rồi làm."
            }
          ],
          "idea": "AI là xe đạp tập thể dục não — em vẫn phải đạp.",
          "tryToday": "Dùng AI tạo 3 câu hỏi ôn một bài — tự trả lời không nhìn đáp.",
          "cards": [
            {
              "id": "c1",
              "front": "Học đúng",
              "back": "Hiểu và tự làm được.",
              "hint": "Trả lời miệng"
            },
            {
              "id": "c2",
              "front": "Photocopy",
              "back": "Dán bài AI không hiểu.",
              "hint": "Bị nhắc"
            },
            {
              "id": "c3",
              "front": "Câu hỏi luyện",
              "back": "AI sinh đề để em tự giải.",
              "hint": "5 câu sóng"
            },
            {
              "id": "c4",
              "front": "Chỉ báo lỗi",
              "back": "Không sửa hết hộ.",
              "hint": "Prompt Hậu"
            },
            {
              "id": "c5",
              "front": "Minh bạch",
              "back": "Ghi cách dùng AI nếu lớp yêu cầu.",
              "hint": "Tự kiểm bằng…"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nộp văn AI 100% trong lớp cấm?",
              "choices": [
                "OK",
                "Gian lận, không học",
                "Điểm 10",
                "Thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Vi phạm quy tắc.",
              "feedbackWrong": "Học đúng cần hiểu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI 5 câu hỏi — cách dùng tốt?",
              "choices": [
                "Copy đáp",
                "Tự trả lời miệng",
                "Không làm",
                "Gửi bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Dùng câu hỏi để luyện — tự trả lời rồi mới mở gợi ý kiểm.",
              "feedbackWrong": "Copy đáp từ AI bỏ qua bước não em cần ôn trước kiểm tra.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "'Chỉ báo chỗ sai' giúp?",
              "choices": [
                "Lười",
                "Buộc em tự sửa và nhớ",
                "Hack điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Giữ effort học.",
              "feedbackWrong": "Sửa hết hộ thì không học.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Giờ kiểm tra có quy cấm AI?",
              "choices": [
                "Mở chat",
                "Tắt AI, dùng kiến thức",
                "Hỏi bạn",
                "Google đáp"
              ],
              "answer": 1,
              "feedbackCorrect": "Theo quy định lớp.",
              "feedbackWrong": "Kiểm tra đo em.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Dùng AI như bạn học giỏi kể lại — không như máy photocopy bài làm. — còn góc nhìn nào khác?",
          "story": "Đầu năm lớp phát quy tắc AI: được giải thích, không được nộp văn AI nguyên khối. Hậu nhờ AI tạo 5 câu hỏi ôn phần sóng — trả lời miệng, không copy. Khi sai, Hậu prompt 'chỉ báo chỗ sai, không sửa hết' — tự sửa để nhớ. Cô kiểm: bài có phần 'em đã tự kiểm bằng…' được điểm công bằng cao hơn. Hậu dùng AI dịch từ, nhưng học thuộc cách phát âm với audio thầy. Nhóm project: AI gợi ý outline, mỗi người viết đoạn của mình có nguồn. Hậu tránh 'viết luôn 500 chữ' — thay bằng 'bullet ý em sẽ viết'. Một bạn bị nhắc vì bài giống AI 100% — học lại quy tắc. Hậu lập lịch: AI chỉ trong giờ ôn, không lúc làm kiểm tra. Hậu viết: học đúng = hiểu sau khi dùng AI, không phải dán xong ngủ. Sau đó cả nhóm ghi lại giới hạn của kết luận: “AI là xe đạp tập thể dục não — em vẫn phải đạp.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Học đúng: hiểu, tự làm được bài tương tự.",
            "Nhờ AI tạo câu hỏi ôn hoặc chỉ báo chỗ sai — tốt nếu em vẫn tự sửa và trả lời.",
            "Nộp nguyên văn AI khi lớp cấm — vừa gian lận vừa không tự làm được bài sau.",
            "Ghi cách em dùng AI minh bạch khi lớp yêu cầu.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "5 câu trắc nghiệm tự luyện.",
            "Bullet outline trước khi viết.",
            "Kiểm chính tả đoạn em viết."
          ],
          "watchOut": [
            "Kiểm tra lớp không mở AI — chuẩn bị não, không prompt.",
            "Tin AI đúng hết môn — vẫn có thể sai."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Học đúng",
                "Photocopy",
                "Câu hỏi luyện",
                "Chỉ báo lỗi"
              ],
              "right": [
                "Dán bài AI không hiểu.",
                "AI sinh đề để em tự giải.",
                "Không sửa hết hộ.",
                "Hiểu và tự làm được."
              ],
              "pairs": [
                3,
                0,
                1,
                2
              ],
              "feedbackCorrect": "Các cặp khớp kiến thức bài.",
              "feedbackWrong": "Đọc lại thẻ ghi nhớ rồi nối lại."
            },
            {
              "type": "scenario",
              "id": "p-3-sc",
              "prompt": "Bạn đưa ra kết luận mạnh hơn bằng chứng trong bài. Em nên?",
              "choices": [
                "Đồng ý vì nghe chắc",
                "Nhắc giảm mức chắc cho khớp bằng chứng",
                "Cãi to",
                "Xóa chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh kết luận với chứng.",
              "feedbackWrong": "Đừng phóng đại."
            }
          ],
          "idea": "AI là xe đạp tập thể dục não — em vẫn phải đạp.",
          "tryToday": "Dùng AI tạo 3 câu hỏi ôn một bài — tự trả lời không nhìn đáp.",
          "cards": [
            {
              "id": "c1",
              "front": "Học đúng",
              "back": "Hiểu và tự làm được.",
              "hint": "Trả lời miệng"
            },
            {
              "id": "c2",
              "front": "Photocopy",
              "back": "Dán bài AI không hiểu.",
              "hint": "Bị nhắc"
            },
            {
              "id": "c3",
              "front": "Câu hỏi luyện",
              "back": "AI sinh đề để em tự giải.",
              "hint": "5 câu sóng"
            },
            {
              "id": "c4",
              "front": "Chỉ báo lỗi",
              "back": "Không sửa hết hộ.",
              "hint": "Prompt Hậu"
            },
            {
              "id": "c5",
              "front": "Minh bạch",
              "back": "Ghi cách dùng AI nếu lớp yêu cầu.",
              "hint": "Tự kiểm bằng…"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nộp văn AI 100% trong lớp cấm?",
              "choices": [
                "OK",
                "Gian lận, không học",
                "Điểm 10",
                "Thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Vi phạm quy tắc.",
              "feedbackWrong": "Học đúng cần hiểu.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "AI 5 câu hỏi — cách dùng tốt?",
              "choices": [
                "Copy đáp",
                "Tự trả lời miệng",
                "Không làm",
                "Gửi bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Dùng câu hỏi để luyện — tự trả lời rồi mới mở gợi ý kiểm.",
              "feedbackWrong": "Copy đáp từ AI bỏ qua bước não em cần ôn trước kiểm tra.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "'Chỉ báo chỗ sai' giúp?",
              "choices": [
                "Lười",
                "Buộc em tự sửa và nhớ",
                "Hack điểm",
                "Xóa bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Giữ effort học.",
              "feedbackWrong": "Sửa hết hộ thì không học.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Giờ kiểm tra có quy cấm AI?",
              "choices": [
                "Mở chat",
                "Tắt AI, dùng kiến thức",
                "Hỏi bạn",
                "Google đáp"
              ],
              "answer": 1,
              "feedbackCorrect": "Theo quy định lớp.",
              "feedbackWrong": "Kiểm tra đo em.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Dùng AI để học đúng”, khi bằng chứng mới trái ý cũ, nên?",
              "choices": [
                "Giữ ý cũ bằng mọi giá",
                "Xem lại và có thể đổi ý",
                "Xóa bằng chứng",
                "Không đọc nữa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đổi ý theo chứng là tư duy vững.",
              "feedbackWrong": "Bám ý cũ bất chấp chứng là cứng nhắc.",
              "kind": "understand"
            }
          ]
        }
      }
    }
  ]
};
