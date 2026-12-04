/** Migrated byLevel pack — critical */
export default {
  "id": "critical",
  "title": "Đọc thế giới khôn ngoan",
  "blurb": "Hỏi ai nói, cần bằng chứng gì, phân biệt cảm xúc–tin đồn — bình tĩnh, không tin mù.",
  "goals": [
    "Tìm nguồn và hỏi bằng chứng trước khi tin.",
    "Tách cảm xúc, quảng cáo và sự thật kiểm được.",
    "Đổi ý khi có chứng mới — không xấu hổ."
  ],
  "readingAge": "7–16",
  "attribution": "Nội dung gốc Study Desk · local-only",
  "units": [
    {
      "id": "ai-noi",
      "title": "Ai nói",
      "goal": "Biết ai nói giúp em đặt mức tin phù hợp.",
      "difficulty": 1,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Cùng một chuyện, người bán và người mua kể khác nhau — hỏi ai đang nói.",
          "story": "Trên mạng có clip: 'Ăn kẹo này thông minh hơn'. Mai đọc mô tả: do shop kẹo đăng, có link mua. Mẹ hỏi: người nói có lợi gì nếu em tin — Mai nghĩ về quảng cáo. Bài báo trường: phụ huynh kể, thầy cô bổ sung số liệu — Mai so hai giọng. Cô dạy: nguồn là ai, họ là chuyên gia, người liên quan, hay troll? Mai lập thẻ: Tên | Vai trò | Có thể thiên vị không. Bạn chuyện phiếm: 'Nghe nói thầy sẽ đổi giờ học' — Mai hỏi bạn nghe từ ai.",
          "explain": [
            "Nguồn là người hoặc tổ chức tạo và đăng thông tin lên mạng, báo hoặc truyền miệng.",
            "Lợi ích: hỏi người nói được gì khi em tin và làm theo — mua hàng, share, hoặc sợ hãi.",
            "Vai trò: chuyên gia, người trong cuộc, khán giả, người bán — mỗi vai kể khác nhau.",
            "Lời đồn và clip ẩn danh thường thiếu tên người chịu trách nhiệm khi sai."
          ],
          "examples": [
            "Shop đánh giá 5 sao sản phẩm của chính mình.",
            "Bạn kể chuyện trường không nhớ ai là nguồn."
          ],
          "watchOut": [
            "Ẩn danh mạng không có nghĩa đáng tin hơn.",
            "Nhiều người chia sẻ không chứng minh đúng."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Ai nói” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Biết ai nói giúp em đặt mức tin phù hợp.",
          "tryToday": "Một clip hoặc tin em thấy: ghi ai đăng và họ có thể thiên vị không.",
          "cards": [
            {
              "id": "c1",
              "front": "Nguồn",
              "back": "Ai tạo hoặc đăng thông tin.",
              "hint": "Shop kẹo"
            },
            {
              "id": "c2",
              "front": "Thiên vị",
              "back": "Lợi ích làm lệch cách kể.",
              "hint": "Muốn em mua"
            },
            {
              "id": "c3",
              "front": "Vai trò",
              "back": "Quan hệ với chủ đề.",
              "hint": "Thầy, shop, bạn"
            },
            {
              "id": "c4",
              "front": "Ẩn danh",
              "back": "Không rõ ai chịu trách nhiệm.",
              "hint": "Group chat"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Clip kẹo thông minh do shop đăng — thiên vị?",
              "choices": [
                "Không",
                "Có — muốn bán",
                "Do mưa",
                "Bằng chứng khoa học"
              ],
              "answer": 1,
              "feedbackCorrect": "Lợi ích thương mại.",
              "feedbackWrong": "Nguồn bán hàng thường thiên vị.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "'Nghe nói' thiếu gì?",
              "choices": [
                "Màu sắc",
                "Tên nguồn rõ",
                "Âm thanh",
                "Hình ảnh"
              ],
              "answer": 1,
              "feedbackCorrect": "Không biết ai nói.",
              "feedbackWrong": "Cần người chịu trách nhiệm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Hai câu hỏi đầu khi đọc tin?",
              "choices": [
                "Giá bao nhiêu",
                "Ai nói và vì sao",
                "Có like không",
                "Màu logo"
              ],
              "answer": 1,
              "feedbackCorrect": "Nguồn và động cơ.",
              "feedbackWrong": "Giá/like không xác minh nội dung.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhiều người share chứng minh?",
              "choices": [
                "Luôn đúng",
                "Chưa — cần kiểm nguồn",
                "Luôn sai",
                "Chỉ ban đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Số lượt không thay bằng chứng.",
              "feedbackWrong": "Lan truyền ≠ xác thực.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Cùng một chuyện, người bán và người mua kể khác nhau — hỏi ai đang nói.",
          "story": "Trên mạng có clip: 'Ăn kẹo này thông minh hơn'. Mai đọc mô tả: do shop kẹo đăng, có link mua. Mẹ hỏi: người nói có lợi gì nếu em tin — Mai nghĩ về quảng cáo. Bài báo trường: phụ huynh kể, thầy cô bổ sung số liệu — Mai so hai giọng. Cô dạy: nguồn là ai, họ là chuyên gia, người liên quan, hay troll? Mai lập thẻ: Tên | Vai trò | Có thể thiên vị không. Bạn chuyện phiếm: 'Nghe nói thầy sẽ đổi giờ học' — Mai hỏi bạn nghe từ ai. Hóa ra thầy chưa hề nói — bạn nhầm group chat cũ. Mai học: xác nhận nguồn gốc trước khi lan truyền. Chiều Mai thấy clip tương tự ở group phụ huynh — mẹ bảo so với thông báo trường, không tin một chiều. Lớp tổng kết: trước khi share, viết một dòng ai đăng và họ có thể được lợi gì. Tối Mai viết: ai nói và vì sao họ nói là hai câu hỏi đầu tiên mỗi khi đọc tin.",
          "explain": [
            "Nguồn là người hoặc tổ chức tạo và đăng thông tin lên mạng, báo hoặc truyền miệng.",
            "Lợi ích: hỏi người nói được gì khi em tin và làm theo — mua hàng, share, hoặc sợ hãi.",
            "Vai trò: chuyên gia, người trong cuộc, khán giả, người bán — mỗi vai kể khác nhau.",
            "Lời đồn và clip ẩn danh thường thiếu tên người chịu trách nhiệm khi sai."
          ],
          "examples": [
            "Shop đánh giá 5 sao sản phẩm của chính mình.",
            "Bạn kể chuyện trường không nhớ ai là nguồn.",
            "Bác sĩ nói về vắc-xin vs blogger không chuyên."
          ],
          "watchOut": [
            "Ẩn danh mạng không có nghĩa đáng tin hơn.",
            "Nhiều người chia sẻ không chứng minh đúng."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Nguồn là người hoặc tổ chức tạo và đăng thông tin lên mạng, báo hoặc truyền miệng.",
                "Lợi ích: hỏi người nói được gì khi em tin và làm theo — mua hàng, share, hoặc sợ hãi.",
                "Vai trò: chuyên gia, người trong cuộc, khán giả, người bán — mỗi vai kể khác nhau.",
                "Lời đồn và clip ẩn danh thường thiếu tên người chịu trách nhiệm khi sai."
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
              "prompt": "Bạn muốn làm ngay: “Một clip hoặc tin em thấy: ghi ai đăng và họ có thể thiên vị không.”. Bước hợp lý?",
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
          "idea": "Biết ai nói giúp em đặt mức tin phù hợp.",
          "tryToday": "Một clip hoặc tin em thấy: ghi ai đăng và họ có thể thiên vị không.",
          "cards": [
            {
              "id": "c1",
              "front": "Nguồn",
              "back": "Ai tạo hoặc đăng thông tin.",
              "hint": "Shop kẹo"
            },
            {
              "id": "c2",
              "front": "Thiên vị",
              "back": "Lợi ích làm lệch cách kể.",
              "hint": "Muốn em mua"
            },
            {
              "id": "c3",
              "front": "Vai trò",
              "back": "Quan hệ với chủ đề.",
              "hint": "Thầy, shop, bạn"
            },
            {
              "id": "c4",
              "front": "Ẩn danh",
              "back": "Không rõ ai chịu trách nhiệm.",
              "hint": "Group chat"
            },
            {
              "id": "c5",
              "front": "Chuyên gia",
              "back": "Có đào tạo hoặc kinh nghiệm liên quan.",
              "hint": "Bác sĩ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Clip kẹo thông minh do shop đăng — thiên vị?",
              "choices": [
                "Không",
                "Có — muốn bán",
                "Do mưa",
                "Bằng chứng khoa học"
              ],
              "answer": 1,
              "feedbackCorrect": "Lợi ích thương mại.",
              "feedbackWrong": "Nguồn bán hàng thường thiên vị.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "'Nghe nói' thiếu gì?",
              "choices": [
                "Màu sắc",
                "Tên nguồn rõ",
                "Âm thanh",
                "Hình ảnh"
              ],
              "answer": 1,
              "feedbackCorrect": "Không biết ai nói.",
              "feedbackWrong": "Cần người chịu trách nhiệm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Hai câu hỏi đầu khi đọc tin?",
              "choices": [
                "Giá bao nhiêu",
                "Ai nói và vì sao",
                "Có like không",
                "Màu logo"
              ],
              "answer": 1,
              "feedbackCorrect": "Nguồn và động cơ.",
              "feedbackWrong": "Giá/like không xác minh nội dung.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhiều người share chứng minh?",
              "choices": [
                "Luôn đúng",
                "Chưa — cần kiểm nguồn",
                "Luôn sai",
                "Chỉ ban đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Số lượt không thay bằng chứng.",
              "feedbackWrong": "Lan truyền ≠ xác thực.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Cùng một chuyện, người bán và người mua kể khác nhau — hỏi ai đang nói. — còn góc nhìn nào khác?",
          "story": "Trên mạng có clip: 'Ăn kẹo này thông minh hơn'. Mai đọc mô tả: do shop kẹo đăng, có link mua. Mẹ hỏi: người nói có lợi gì nếu em tin — Mai nghĩ về quảng cáo. Bài báo trường: phụ huynh kể, thầy cô bổ sung số liệu — Mai so hai giọng. Cô dạy: nguồn là ai, họ là chuyên gia, người liên quan, hay troll? Mai lập thẻ: Tên | Vai trò | Có thể thiên vị không. Bạn chuyện phiếm: 'Nghe nói thầy sẽ đổi giờ học' — Mai hỏi bạn nghe từ ai. Hóa ra thầy chưa hề nói — bạn nhầm group chat cũ. Mai học: xác nhận nguồn gốc trước khi lan truyền. Chiều Mai thấy clip tương tự ở group phụ huynh — mẹ bảo so với thông báo trường, không tin một chiều. Lớp tổng kết: trước khi share, viết một dòng ai đăng và họ có thể được lợi gì. Tối Mai viết: ai nói và vì sao họ nói là hai câu hỏi đầu tiên mỗi khi đọc tin. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Biết ai nói giúp em đặt mức tin phù hợp.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Nguồn là người hoặc tổ chức tạo và đăng thông tin lên mạng, báo hoặc truyền miệng.",
            "Lợi ích: hỏi người nói được gì khi em tin và làm theo — mua hàng, share, hoặc sợ hãi.",
            "Vai trò: chuyên gia, người trong cuộc, khán giả, người bán — mỗi vai kể khác nhau.",
            "Lời đồn và clip ẩn danh thường thiếu tên người chịu trách nhiệm khi sai.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Shop đánh giá 5 sao sản phẩm của chính mình.",
            "Bạn kể chuyện trường không nhớ ai là nguồn.",
            "Bác sĩ nói về vắc-xin vs blogger không chuyên."
          ],
          "watchOut": [
            "Ẩn danh mạng không có nghĩa đáng tin hơn.",
            "Nhiều người chia sẻ không chứng minh đúng."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Nguồn",
                "Thiên vị",
                "Vai trò",
                "Ẩn danh"
              ],
              "right": [
                "Lợi ích làm lệch cách kể.",
                "Quan hệ với chủ đề.",
                "Không rõ ai chịu trách nhiệm.",
                "Ai tạo hoặc đăng thông tin."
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
          "idea": "Biết ai nói giúp em đặt mức tin phù hợp.",
          "tryToday": "Một clip hoặc tin em thấy: ghi ai đăng và họ có thể thiên vị không.",
          "cards": [
            {
              "id": "c1",
              "front": "Nguồn",
              "back": "Ai tạo hoặc đăng thông tin.",
              "hint": "Shop kẹo"
            },
            {
              "id": "c2",
              "front": "Thiên vị",
              "back": "Lợi ích làm lệch cách kể.",
              "hint": "Muốn em mua"
            },
            {
              "id": "c3",
              "front": "Vai trò",
              "back": "Quan hệ với chủ đề.",
              "hint": "Thầy, shop, bạn"
            },
            {
              "id": "c4",
              "front": "Ẩn danh",
              "back": "Không rõ ai chịu trách nhiệm.",
              "hint": "Group chat"
            },
            {
              "id": "c5",
              "front": "Chuyên gia",
              "back": "Có đào tạo hoặc kinh nghiệm liên quan.",
              "hint": "Bác sĩ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Clip kẹo thông minh do shop đăng — thiên vị?",
              "choices": [
                "Không",
                "Có — muốn bán",
                "Do mưa",
                "Bằng chứng khoa học"
              ],
              "answer": 1,
              "feedbackCorrect": "Lợi ích thương mại.",
              "feedbackWrong": "Nguồn bán hàng thường thiên vị.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "'Nghe nói' thiếu gì?",
              "choices": [
                "Màu sắc",
                "Tên nguồn rõ",
                "Âm thanh",
                "Hình ảnh"
              ],
              "answer": 1,
              "feedbackCorrect": "Không biết ai nói.",
              "feedbackWrong": "Cần người chịu trách nhiệm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Hai câu hỏi đầu khi đọc tin?",
              "choices": [
                "Giá bao nhiêu",
                "Ai nói và vì sao",
                "Có like không",
                "Màu logo"
              ],
              "answer": 1,
              "feedbackCorrect": "Nguồn và động cơ.",
              "feedbackWrong": "Giá/like không xác minh nội dung.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhiều người share chứng minh?",
              "choices": [
                "Luôn đúng",
                "Chưa — cần kiểm nguồn",
                "Luôn sai",
                "Chỉ ban đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Số lượt không thay bằng chứng.",
              "feedbackWrong": "Lan truyền ≠ xác thực.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Ai nói”, khi bằng chứng mới trái ý cũ, nên?",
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
      "id": "bang-chung",
      "title": "Bằng chứng",
      "goal": "Hỏi 'bằng chứng là gì' trước khi tin mạnh.",
      "difficulty": 1,
      "durationMin": 9,
      "byLevel": {
        "1": {
          "hook": "Kết luận cần chứng cứ — không chỉ vì 'chị nói thế' hoặc 'em cảm thấy vậy'.",
          "story": "Nhóm tranh: trường mình to nhất quận — không ai mang số đo. Cô đưa bảng diện tích từ sở — có nguồn, ngày cập nhật. Minh học loại chứng cứ: số liệu, ảnh có ngữ cảnh, trích dẫn rõ trang. Một post: ảnh sư tử ở phố — comment bảo Photoshop; cần tìm nguồn ảnh. Minh luyện câu: 'Em tin vì…' phải có ít nhất một chứng cứ kiểm được. Bài khoa học: giả thuyết + thí nghiệm lặp — không phải một lần may mắn. Ở nhà tranh TV ai được cầm: bố đề nghị mỗi người đưa một lý do có ví dụ.",
          "explain": [
            "Bằng chứng là thông tin cụ thể giúp em tin hoặc nghi ngờ một ý kiến một cách có lý do.",
            "Chứng cứ mạnh có nguồn rõ, ngày tháng và người khác có thể kiểm lại được.",
            "Ảnh và clip trên mạng cần ngữ cảnh đầy đủ — dễ bị cắt ghép để gây hiểu nhầm.",
            "Cảm giác, đồn đại hay 'chị nói thế' không thay được bằng chứng có thể kiểm."
          ],
          "examples": [
            "Số học sinh từ website trường.",
            "Ảnh hóa đơn khi tranh ai trả tiền."
          ],
          "watchOut": [
            "Ảnh đẹp không chứng minh chuyện đúng.",
            "Số '99%' không rõ khảo sát ai — yếu."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Bằng chứng” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Hỏi 'bằng chứng là gì' trước khi tin mạnh.",
          "tryToday": "Một ý em tin hôm nay — viết một chứng cứ có thể kiểm.",
          "cards": [
            {
              "id": "c1",
              "front": "Bằng chứng",
              "back": "Dữ kiện hỗ trợ ý.",
              "hint": "Bảng diện tích"
            },
            {
              "id": "c2",
              "front": "Nguồn",
              "back": "Nơi lấy chứng cứ.",
              "hint": "Website sở"
            },
            {
              "id": "c3",
              "front": "Ngữ cảnh",
              "back": "Hoàn cảnh quanh ảnh/số liệu.",
              "hint": "Ảnh ghép"
            },
            {
              "id": "c4",
              "front": "Kiểm được",
              "back": "Người khác có thể xác minh.",
              "hint": "Hóa đơn, trang sách"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tranh trường to nhất mà không có số?",
              "choices": [
                "Đủ",
                "Thiếu bằng chứng",
                "Điểm 10",
                "Do thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần số liệu nguồn.",
              "feedbackWrong": "Ý kiến không thay đo đạc.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ảnh sư tử phố cần?",
              "choices": [
                "Like",
                "Tìm nguồn và ngữ cảnh",
                "Chia sẻ ngay",
                "In ra"
              ],
              "answer": 1,
              "feedbackCorrect": "Ảnh dễ dựng giả — phải tìm nguồn gốc và hoàn cảnh chụp.",
              "feedbackWrong": "Một bức ảnh đẹp không tự chứng minh chuyện đó có thật.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Câu 'Em tin vì…' tốt có?",
              "choices": [
                "Chỉ cảm giác",
                "Chứng cứ kiểm được",
                "Chữ to",
                "Nhạc hay"
              ],
              "answer": 1,
              "feedbackCorrect": "Có thể kiểm.",
              "feedbackWrong": "Cảm giác không đủ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "'99%' không rõ khảo sát?",
              "choices": [
                "Mạnh",
                "Yếu",
                "Không liên quan",
                "Bằng pháp luật"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu nguồn mẫu.",
              "feedbackWrong": "Số không rõ nguồn đáng ngờ.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Kết luận cần chứng cứ — không chỉ vì 'chị nói thế' hoặc 'em cảm thấy vậy'.",
          "story": "Nhóm tranh: trường mình to nhất quận — không ai mang số đo. Cô đưa bảng diện tích từ sở — có nguồn, ngày cập nhật. Minh học loại chứng cứ: số liệu, ảnh có ngữ cảnh, trích dẫn rõ trang. Một post: ảnh sư tử ở phố — comment bảo Photoshop; cần tìm nguồn ảnh. Minh luyện câu: 'Em tin vì…' phải có ít nhất một chứng cứ kiểm được. Bài khoa học: giả thuyết + thí nghiệm lặp — không phải một lần may mắn. Ở nhà tranh TV ai được cầm: bố đề nghị mỗi người đưa một lý do có ví dụ. Minh đưa: tuần trước em quên tắt nên mất episode — có sự kiện cụ thể. Cô kết: chứng cứ yếu thì nói 'chưa chắc', không khẳng định to. Minh sticker vào vở: Chứng cứ? Nguồn? Ngày? Ở nhà Minh giúp em kiểm bài quiz online — đối chiếu đáp án với sách, không tin màn hình một mình.",
          "explain": [
            "Bằng chứng là thông tin cụ thể giúp em tin hoặc nghi ngờ một ý kiến một cách có lý do.",
            "Chứng cứ mạnh có nguồn rõ, ngày tháng và người khác có thể kiểm lại được.",
            "Ảnh và clip trên mạng cần ngữ cảnh đầy đủ — dễ bị cắt ghép để gây hiểu nhầm.",
            "Cảm giác, đồn đại hay 'chị nói thế' không thay được bằng chứng có thể kiểm."
          ],
          "examples": [
            "Số học sinh từ website trường.",
            "Ảnh hóa đơn khi tranh ai trả tiền.",
            "Trích dẫn sách kèm trang."
          ],
          "watchOut": [
            "Ảnh đẹp không chứng minh chuyện đúng.",
            "Số '99%' không rõ khảo sát ai — yếu."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Bằng chứng là thông tin cụ thể giúp em tin hoặc nghi ngờ một ý kiến một cách có lý do.",
                "Chứng cứ mạnh có nguồn rõ, ngày tháng và người khác có thể kiểm lại được.",
                "Ảnh và clip trên mạng cần ngữ cảnh đầy đủ — dễ bị cắt ghép để gây hiểu nhầm.",
                "Cảm giác, đồn đại hay 'chị nói thế' không thay được bằng chứng có thể kiểm."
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
              "prompt": "Bạn muốn làm ngay: “Một ý em tin hôm nay — viết một chứng cứ có thể kiểm.”. Bước hợp lý?",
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
          "idea": "Hỏi 'bằng chứng là gì' trước khi tin mạnh.",
          "tryToday": "Một ý em tin hôm nay — viết một chứng cứ có thể kiểm.",
          "cards": [
            {
              "id": "c1",
              "front": "Bằng chứng",
              "back": "Dữ kiện hỗ trợ ý.",
              "hint": "Bảng diện tích"
            },
            {
              "id": "c2",
              "front": "Nguồn",
              "back": "Nơi lấy chứng cứ.",
              "hint": "Website sở"
            },
            {
              "id": "c3",
              "front": "Ngữ cảnh",
              "back": "Hoàn cảnh quanh ảnh/số liệu.",
              "hint": "Ảnh ghép"
            },
            {
              "id": "c4",
              "front": "Kiểm được",
              "back": "Người khác có thể xác minh.",
              "hint": "Hóa đơn, trang sách"
            },
            {
              "id": "c5",
              "front": "Chứng cứ yếu",
              "back": "Nghe nói, cảm giác.",
              "hint": "'Chị nói'"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tranh trường to nhất mà không có số?",
              "choices": [
                "Đủ",
                "Thiếu bằng chứng",
                "Điểm 10",
                "Do thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần số liệu nguồn.",
              "feedbackWrong": "Ý kiến không thay đo đạc.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ảnh sư tử phố cần?",
              "choices": [
                "Like",
                "Tìm nguồn và ngữ cảnh",
                "Chia sẻ ngay",
                "In ra"
              ],
              "answer": 1,
              "feedbackCorrect": "Ảnh dễ dựng giả — phải tìm nguồn gốc và hoàn cảnh chụp.",
              "feedbackWrong": "Một bức ảnh đẹp không tự chứng minh chuyện đó có thật.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Câu 'Em tin vì…' tốt có?",
              "choices": [
                "Chỉ cảm giác",
                "Chứng cứ kiểm được",
                "Chữ to",
                "Nhạc hay"
              ],
              "answer": 1,
              "feedbackCorrect": "Có thể kiểm.",
              "feedbackWrong": "Cảm giác không đủ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "'99%' không rõ khảo sát?",
              "choices": [
                "Mạnh",
                "Yếu",
                "Không liên quan",
                "Bằng pháp luật"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu nguồn mẫu.",
              "feedbackWrong": "Số không rõ nguồn đáng ngờ.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Kết luận cần chứng cứ — không chỉ vì 'chị nói thế' hoặc 'em cảm thấy vậy'. — còn góc nhìn nào khác?",
          "story": "Nhóm tranh: trường mình to nhất quận — không ai mang số đo. Cô đưa bảng diện tích từ sở — có nguồn, ngày cập nhật. Minh học loại chứng cứ: số liệu, ảnh có ngữ cảnh, trích dẫn rõ trang. Một post: ảnh sư tử ở phố — comment bảo Photoshop; cần tìm nguồn ảnh. Minh luyện câu: 'Em tin vì…' phải có ít nhất một chứng cứ kiểm được. Bài khoa học: giả thuyết + thí nghiệm lặp — không phải một lần may mắn. Ở nhà tranh TV ai được cầm: bố đề nghị mỗi người đưa một lý do có ví dụ. Minh đưa: tuần trước em quên tắt nên mất episode — có sự kiện cụ thể. Cô kết: chứng cứ yếu thì nói 'chưa chắc', không khẳng định to. Minh sticker vào vở: Chứng cứ? Nguồn? Ngày? Ở nhà Minh giúp em kiểm bài quiz online — đối chiếu đáp án với sách, không tin màn hình một mình. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Hỏi 'bằng chứng là gì' trước khi tin mạnh.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Bằng chứng là thông tin cụ thể giúp em tin hoặc nghi ngờ một ý kiến một cách có lý do.",
            "Chứng cứ mạnh có nguồn rõ, ngày tháng và người khác có thể kiểm lại được.",
            "Ảnh và clip trên mạng cần ngữ cảnh đầy đủ — dễ bị cắt ghép để gây hiểu nhầm.",
            "Cảm giác, đồn đại hay 'chị nói thế' không thay được bằng chứng có thể kiểm.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Số học sinh từ website trường.",
            "Ảnh hóa đơn khi tranh ai trả tiền.",
            "Trích dẫn sách kèm trang."
          ],
          "watchOut": [
            "Ảnh đẹp không chứng minh chuyện đúng.",
            "Số '99%' không rõ khảo sát ai — yếu."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Bằng chứng",
                "Nguồn",
                "Ngữ cảnh",
                "Kiểm được"
              ],
              "right": [
                "Nơi lấy chứng cứ.",
                "Hoàn cảnh quanh ảnh/số liệu.",
                "Người khác có thể xác minh.",
                "Dữ kiện hỗ trợ ý."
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
          "idea": "Hỏi 'bằng chứng là gì' trước khi tin mạnh.",
          "tryToday": "Một ý em tin hôm nay — viết một chứng cứ có thể kiểm.",
          "cards": [
            {
              "id": "c1",
              "front": "Bằng chứng",
              "back": "Dữ kiện hỗ trợ ý.",
              "hint": "Bảng diện tích"
            },
            {
              "id": "c2",
              "front": "Nguồn",
              "back": "Nơi lấy chứng cứ.",
              "hint": "Website sở"
            },
            {
              "id": "c3",
              "front": "Ngữ cảnh",
              "back": "Hoàn cảnh quanh ảnh/số liệu.",
              "hint": "Ảnh ghép"
            },
            {
              "id": "c4",
              "front": "Kiểm được",
              "back": "Người khác có thể xác minh.",
              "hint": "Hóa đơn, trang sách"
            },
            {
              "id": "c5",
              "front": "Chứng cứ yếu",
              "back": "Nghe nói, cảm giác.",
              "hint": "'Chị nói'"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tranh trường to nhất mà không có số?",
              "choices": [
                "Đủ",
                "Thiếu bằng chứng",
                "Điểm 10",
                "Do thầy thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần số liệu nguồn.",
              "feedbackWrong": "Ý kiến không thay đo đạc.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ảnh sư tử phố cần?",
              "choices": [
                "Like",
                "Tìm nguồn và ngữ cảnh",
                "Chia sẻ ngay",
                "In ra"
              ],
              "answer": 1,
              "feedbackCorrect": "Ảnh dễ dựng giả — phải tìm nguồn gốc và hoàn cảnh chụp.",
              "feedbackWrong": "Một bức ảnh đẹp không tự chứng minh chuyện đó có thật.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Câu 'Em tin vì…' tốt có?",
              "choices": [
                "Chỉ cảm giác",
                "Chứng cứ kiểm được",
                "Chữ to",
                "Nhạc hay"
              ],
              "answer": 1,
              "feedbackCorrect": "Có thể kiểm.",
              "feedbackWrong": "Cảm giác không đủ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "'99%' không rõ khảo sát?",
              "choices": [
                "Mạnh",
                "Yếu",
                "Không liên quan",
                "Bằng pháp luật"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu nguồn mẫu.",
              "feedbackWrong": "Số không rõ nguồn đáng ngờ.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Bằng chứng”, khi bằng chứng mới trái ý cũ, nên?",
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
      "id": "tin-don",
      "title": "Tin đồn",
      "goal": "Chậm một nhịp trước khi share — đó là vaccine tin đồn.",
      "difficulty": 1,
      "durationMin": 10,
      "byLevel": {
        "1": {
          "hook": "Tin 'nghe nói' chạy nhanh hơn đi bộ — thường vì thiếu kiểm, không vì hay hơn sự thật.",
          "story": "Group lớp: 'Nghe nói mai nghỉ vì bão' — chưa có thông báo chính thức. Ly hỏi thầy chủ nhiệm — thầy nói chưa có quyết định, đừng loan tin. Một bạn đăng story — Ly nhắn nhờ ghi 'chưa xác nhận'. Cô kể: tin đồn là thông tin lan truyền khi chưa chắc đúng. Ly nhận ra tin đồn hay gây hoảng: nghỉ học, đổi giá, 'ai đó bị phạt'. Kỹ năng: dừng một nhịp, tìm thông báo trường/phụ huynh/thời tiết chính thống. Ly sửa quy tắc nhóm: không forward tin thiếu nguồn.",
          "explain": [
            "Tin đồn là thông tin lan nhanh khắp group khi chưa ai kiểm xem có đúng hay không.",
            "Cảm giác vội vàng 'share kẻo muộn' thường nuôi tin đồn hơn là giúp mọi người biết sự thật.",
            "Kênh chính thống: website trường, thầy cô, phụ huynh được mời, báo địa phương uy tín.",
            "Phá đồn: hỏi rõ nguồn, nhắn 'chưa xác nhận', hoặc đính chính thông tin đúng khi đã kiểm."
          ],
          "examples": [
            "Đồn hết slot game miễn phí.",
            "Đồn thầy đổi giờ không có email."
          ],
          "watchOut": [
            "Panic share làm người khác lo không cần thiết.",
            "Emoji hoảng không thay bằng chứng."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Tin đồn” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Chậm một nhịp trước khi share — đó là vaccine tin đồn.",
          "tryToday": "Một tin group hôm nay: đã có nguồn chính thức chưa?",
          "cards": [
            {
              "id": "c1",
              "front": "Tin đồn",
              "back": "Thông tin lan khi chưa chắc.",
              "hint": "Nghe nói nghỉ bão"
            },
            {
              "id": "c2",
              "front": "Chính thống",
              "back": "Từ trường/cơ quan có trách nhiệm.",
              "hint": "Thầy chủ nhiệm"
            },
            {
              "id": "c3",
              "front": "Chuyển tiếp",
              "back": "Gửi tin sang group khác không kiểm.",
              "hint": "Group chat"
            },
            {
              "id": "c4",
              "front": "Hoảng loạn",
              "back": "Sợ vội làm share tin chưa rõ.",
              "hint": "React story"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Group nghỉ bão chưa có thông báo —?",
              "choices": [
                "Chắc đúng",
                "Tin đồn cần kiểm",
                "Điểm 10",
                "Do thi cử"
              ],
              "answer": 1,
              "feedbackCorrect": "Chưa xác minh.",
              "feedbackWrong": "Cần nguồn trường.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Cách giảm tin đồn?",
              "choices": [
                "Share nhanh",
                "Hỏi nguồn, chờ xác nhận",
                "Ẩn danh",
                "Chỉ đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Chậm và kiểm.",
              "feedbackWrong": "Share nhanh nuôi đồn.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tin chain 'gửi 10 người'?",
              "choices": [
                "Tin ngay",
                "Đáng ngờ — thường spam",
                "Bằng chứng",
                "Từ bác sĩ"
              ],
              "answer": 1,
              "feedbackCorrect": "Dấu hiệu đồn.",
              "feedbackWrong": "Không phải nguồn tin cậy.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "React panic trước khi kiểm?",
              "choices": [
                "Tốt",
                "Có thể làm hại người khác",
                "Bắt buộc",
                "Giúp điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Lan cảm xúc hoảng.",
              "feedbackWrong": "Nên dừng và hỏi.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Tin 'nghe nói' chạy nhanh hơn đi bộ — thường vì thiếu kiểm, không vì hay hơn sự thật.",
          "story": "Group lớp: 'Nghe nói mai nghỉ vì bão' — chưa có thông báo chính thức. Ly hỏi thầy chủ nhiệm — thầy nói chưa có quyết định, đừng loan tin. Một bạn đăng story — Ly nhắn nhờ ghi 'chưa xác nhận'. Cô kể: tin đồn là thông tin lan truyền khi chưa chắc đúng. Ly nhận ra tin đồn hay gây hoảng: nghỉ học, đổi giá, 'ai đó bị phạt'. Kỹ năng: dừng một nhịp, tìm thông báo trường/phụ huynh/thời tiết chính thống. Ly sửa quy tắc nhóm: không forward tin thiếu nguồn. Một đồn sai về bạn bị cô phạt — bạn buồn vì tin lan nhanh. Ly xin lỗi vì đã react panic trước khi kiểm. Ly viết: tin đồn = nhanh + mù nguồn; cách chữa = hỏi và chờ xác nhận. Cuối tuần Ly kể nhà: lần group báo sai lịch học, nhờ đợi email trường mà cả lớp không xếp hàng vô ích sáng sớm.",
          "explain": [
            "Tin đồn là thông tin lan nhanh khắp group khi chưa ai kiểm xem có đúng hay không.",
            "Cảm giác vội vàng 'share kẻo muộn' thường nuôi tin đồn hơn là giúp mọi người biết sự thật.",
            "Kênh chính thống: website trường, thầy cô, phụ huynh được mời, báo địa phương uy tín.",
            "Phá đồn: hỏi rõ nguồn, nhắn 'chưa xác nhận', hoặc đính chính thông tin đúng khi đã kiểm."
          ],
          "examples": [
            "Đồn hết slot game miễn phí.",
            "Đồn thầy đổi giờ không có email.",
            "Tin nhắn chain 'forward 10 người'."
          ],
          "watchOut": [
            "Panic share làm người khác lo không cần thiết.",
            "Emoji hoảng không thay bằng chứng."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Tin đồn là thông tin lan nhanh khắp group khi chưa ai kiểm xem có đúng hay không.",
                "Cảm giác vội vàng 'share kẻo muộn' thường nuôi tin đồn hơn là giúp mọi người biết sự thật.",
                "Kênh chính thống: website trường, thầy cô, phụ huynh được mời, báo địa phương uy tín.",
                "Phá đồn: hỏi rõ nguồn, nhắn 'chưa xác nhận', hoặc đính chính thông tin đúng khi đã kiểm."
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
              "prompt": "Bạn muốn làm ngay: “Một tin group hôm nay: đã có nguồn chính thức chưa?”. Bước hợp lý?",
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
          "idea": "Chậm một nhịp trước khi share — đó là vaccine tin đồn.",
          "tryToday": "Một tin group hôm nay: đã có nguồn chính thức chưa?",
          "cards": [
            {
              "id": "c1",
              "front": "Tin đồn",
              "back": "Thông tin lan khi chưa chắc.",
              "hint": "Nghe nói nghỉ bão"
            },
            {
              "id": "c2",
              "front": "Chính thống",
              "back": "Từ trường/cơ quan có trách nhiệm.",
              "hint": "Thầy chủ nhiệm"
            },
            {
              "id": "c3",
              "front": "Chuyển tiếp",
              "back": "Gửi tin sang group khác không kiểm.",
              "hint": "Group chat"
            },
            {
              "id": "c4",
              "front": "Hoảng loạn",
              "back": "Sợ vội làm share tin chưa rõ.",
              "hint": "React story"
            },
            {
              "id": "c5",
              "front": "Xác nhận",
              "back": "Có bước kiểm trước khi tin.",
              "hint": "Hỏi thầy"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Group nghỉ bão chưa có thông báo —?",
              "choices": [
                "Chắc đúng",
                "Tin đồn cần kiểm",
                "Điểm 10",
                "Do thi cử"
              ],
              "answer": 1,
              "feedbackCorrect": "Chưa xác minh.",
              "feedbackWrong": "Cần nguồn trường.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Cách giảm tin đồn?",
              "choices": [
                "Share nhanh",
                "Hỏi nguồn, chờ xác nhận",
                "Ẩn danh",
                "Chỉ đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Chậm và kiểm.",
              "feedbackWrong": "Share nhanh nuôi đồn.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tin chain 'gửi 10 người'?",
              "choices": [
                "Tin ngay",
                "Đáng ngờ — thường spam",
                "Bằng chứng",
                "Từ bác sĩ"
              ],
              "answer": 1,
              "feedbackCorrect": "Dấu hiệu đồn.",
              "feedbackWrong": "Không phải nguồn tin cậy.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "React panic trước khi kiểm?",
              "choices": [
                "Tốt",
                "Có thể làm hại người khác",
                "Bắt buộc",
                "Giúp điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Lan cảm xúc hoảng.",
              "feedbackWrong": "Nên dừng và hỏi.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Tin 'nghe nói' chạy nhanh hơn đi bộ — thường vì thiếu kiểm, không vì hay hơn sự thật. — còn góc nhìn nào khác?",
          "story": "Group lớp: 'Nghe nói mai nghỉ vì bão' — chưa có thông báo chính thức. Ly hỏi thầy chủ nhiệm — thầy nói chưa có quyết định, đừng loan tin. Một bạn đăng story — Ly nhắn nhờ ghi 'chưa xác nhận'. Cô kể: tin đồn là thông tin lan truyền khi chưa chắc đúng. Ly nhận ra tin đồn hay gây hoảng: nghỉ học, đổi giá, 'ai đó bị phạt'. Kỹ năng: dừng một nhịp, tìm thông báo trường/phụ huynh/thời tiết chính thống. Ly sửa quy tắc nhóm: không forward tin thiếu nguồn. Một đồn sai về bạn bị cô phạt — bạn buồn vì tin lan nhanh. Ly xin lỗi vì đã react panic trước khi kiểm. Ly viết: tin đồn = nhanh + mù nguồn; cách chữa = hỏi và chờ xác nhận. Cuối tuần Ly kể nhà: lần group báo sai lịch học, nhờ đợi email trường mà cả lớp không xếp hàng vô ích sáng sớm. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Chậm một nhịp trước khi share — đó là vaccine tin đồn.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Tin đồn là thông tin lan nhanh khắp group khi chưa ai kiểm xem có đúng hay không.",
            "Cảm giác vội vàng 'share kẻo muộn' thường nuôi tin đồn hơn là giúp mọi người biết sự thật.",
            "Kênh chính thống: website trường, thầy cô, phụ huynh được mời, báo địa phương uy tín.",
            "Phá đồn: hỏi rõ nguồn, nhắn 'chưa xác nhận', hoặc đính chính thông tin đúng khi đã kiểm.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Đồn hết slot game miễn phí.",
            "Đồn thầy đổi giờ không có email.",
            "Tin nhắn chain 'forward 10 người'."
          ],
          "watchOut": [
            "Panic share làm người khác lo không cần thiết.",
            "Emoji hoảng không thay bằng chứng."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Tin đồn",
                "Chính thống",
                "Chuyển tiếp",
                "Hoảng loạn"
              ],
              "right": [
                "Từ trường/cơ quan có trách nhiệm.",
                "Gửi tin sang group khác không kiểm.",
                "Sợ vội làm share tin chưa rõ.",
                "Thông tin lan khi chưa chắc."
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
          "idea": "Chậm một nhịp trước khi share — đó là vaccine tin đồn.",
          "tryToday": "Một tin group hôm nay: đã có nguồn chính thức chưa?",
          "cards": [
            {
              "id": "c1",
              "front": "Tin đồn",
              "back": "Thông tin lan khi chưa chắc.",
              "hint": "Nghe nói nghỉ bão"
            },
            {
              "id": "c2",
              "front": "Chính thống",
              "back": "Từ trường/cơ quan có trách nhiệm.",
              "hint": "Thầy chủ nhiệm"
            },
            {
              "id": "c3",
              "front": "Chuyển tiếp",
              "back": "Gửi tin sang group khác không kiểm.",
              "hint": "Group chat"
            },
            {
              "id": "c4",
              "front": "Hoảng loạn",
              "back": "Sợ vội làm share tin chưa rõ.",
              "hint": "React story"
            },
            {
              "id": "c5",
              "front": "Xác nhận",
              "back": "Có bước kiểm trước khi tin.",
              "hint": "Hỏi thầy"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Group nghỉ bão chưa có thông báo —?",
              "choices": [
                "Chắc đúng",
                "Tin đồn cần kiểm",
                "Điểm 10",
                "Do thi cử"
              ],
              "answer": 1,
              "feedbackCorrect": "Chưa xác minh.",
              "feedbackWrong": "Cần nguồn trường.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Cách giảm tin đồn?",
              "choices": [
                "Share nhanh",
                "Hỏi nguồn, chờ xác nhận",
                "Ẩn danh",
                "Chỉ đêm"
              ],
              "answer": 1,
              "feedbackCorrect": "Chậm và kiểm.",
              "feedbackWrong": "Share nhanh nuôi đồn.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Tin chain 'gửi 10 người'?",
              "choices": [
                "Tin ngay",
                "Đáng ngờ — thường spam",
                "Bằng chứng",
                "Từ bác sĩ"
              ],
              "answer": 1,
              "feedbackCorrect": "Dấu hiệu đồn.",
              "feedbackWrong": "Không phải nguồn tin cậy.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "React panic trước khi kiểm?",
              "choices": [
                "Tốt",
                "Có thể làm hại người khác",
                "Bắt buộc",
                "Giúp điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Lan cảm xúc hoảng.",
              "feedbackWrong": "Nên dừng và hỏi.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Tin đồn”, khi bằng chứng mới trái ý cũ, nên?",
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
      "id": "quang-cao-hua-qua",
      "title": "Quảng cáo hứa quá",
      "goal": "Lời hứa to mà chứng cứ nhỏ — coi là đèn đỏ, không đèn xanh.",
      "difficulty": 2,
      "durationMin": 11,
      "byLevel": {
        "1": {
          "hook": "'Học là giỏi ngay' — nếu nghe quá đẹp, hỏi thử bằng chứng và điều kiện.",
          "story": "App quảng cáo: 'Mười phút mỗi ngày thành thạo tiếng Anh'. Phúc hỏi: mười phút với ai, đo 'thành thạo' thế nào — không thấy trả lời. Cô đưa checklist quảng cáo: hứa gì, bằng chứng, ai kiểm, giá ẩn. Poster khóa học 'đảm bảo vào trường tốt' — không ghi tỷ lệ, không ghi điều kiện học viên. Phúc tìm review độc lập (phụ huynh khóa) thay vì chỉ testimonial trên web. Mẹ dạy: so sánh ít nhất hai nguồn trước khi đăng ký thử. Phúc thử bản free — thấy quảng cáo trong app nhiều hơn học.",
          "explain": [
            "Hứa quá là lời quảng cáo hứa kết quả phi thực hoặc không giải thích cách đo được.",
            "Quảng cáo dùng ảnh đẹp và câu hay — khác với cam kết có số liệu trong hợp đồng thật.",
            "Tìm review độc lập và điều khoản hoàn tiền.",
            "Dùng bản thử miễn phí trước — xem trong app có quảng cáo ép nạp hay không."
          ],
          "examples": [
            "'Giảm 10 kg tuần đầu' không nói chế độ.",
            "Game 'free' nhưng cần nạp để qua màn."
          ],
          "watchOut": [
            "Testimonial một chiều trên web nhà bán.",
            "Chữ nhỏ phí đăng ký lặp."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Quảng cáo hứa quá” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Lời hứa to mà chứng cứ nhỏ — coi là đèn đỏ, không đèn xanh.",
          "tryToday": "Đọc một quảng cáo app/game — ghi hứa gì và có bằng chứng không.",
          "cards": [
            {
              "id": "c1",
              "front": "Hứa quá",
              "back": "Kết quả phi thực hoặc mơ hồ.",
              "hint": "Giỏi ngay 10 phút"
            },
            {
              "id": "c2",
              "front": "Đo lường",
              "back": "Cách biết đạt hay chưa.",
              "hint": "Thành thạo nghĩa là gì"
            },
            {
              "id": "c3",
              "front": "Testimonial",
              "back": "Lời khen trên web bán.",
              "hint": "Một chiều"
            },
            {
              "id": "c4",
              "front": "Review độc lập",
              "back": "Từ người không bán.",
              "hint": "Phụ huynh khóa"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'10 phút thành thạo' thiếu?",
              "choices": [
                "Màu logo",
                "Cách đo thành thạo",
                "Tên app",
                "Icon"
              ],
              "answer": 1,
              "feedbackCorrect": "Không định nghĩa.",
              "feedbackWrong": "Hứa mà không đo.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Testimonial trên web shop?",
              "choices": [
                "Luôn khách quan",
                "Có thể thiên vị",
                "Bằng pháp luật",
                "Từ trường"
              ],
              "answer": 1,
              "feedbackCorrect": "Người bán chọn lọc.",
              "feedbackWrong": "Cần nguồn khác.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Trước khi trả phí năm nên?",
              "choices": [
                "Trả ngay",
                "Thử free, đọc điều khoản",
                "Chỉ xem ảnh",
                "Bỏ học"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm trước cam kết.",
              "feedbackWrong": "Vội trả dễ hối.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Hứa lớn cần?",
              "choices": [
                "Ảnh đẹp",
                "Bằng chứng lớn",
                "Nhạc to",
                "Share nhanh"
              ],
              "answer": 1,
              "feedbackCorrect": "Chứng cứ tương xứng.",
              "feedbackWrong": "Slogan không đủ.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "'Học là giỏi ngay' — nếu nghe quá đẹp, hỏi thử bằng chứng và điều kiện.",
          "story": "App quảng cáo: 'Mười phút mỗi ngày thành thạo tiếng Anh'. Phúc hỏi: mười phút với ai, đo 'thành thạo' thế nào — không thấy trả lời. Cô đưa checklist quảng cáo: hứa gì, bằng chứng, ai kiểm, giá ẩn. Poster khóa học 'đảm bảo vào trường tốt' — không ghi tỷ lệ, không ghi điều kiện học viên. Phúc tìm review độc lập (phụ huynh khóa) thay vì chỉ testimonial trên web. Mẹ dạy: so sánh ít nhất hai nguồn trước khi đăng ký thử. Phúc thử bản free — thấy quảng cáo trong app nhiều hơn học. Quyết đợi, dùng sách và lớp trường trước — không vội trả phí năm. Cô khen vì Phúc phân biệt marketing và cam kết có đo lường. Phúc lưu câu: hứa lớn cần bằng chứng lớn. Cuối tuần Phúc kể anh: app hứa 'giỏi ngay' không thay được việc ôn đều mỗi tối ở bàn học.",
          "explain": [
            "Hứa quá là lời quảng cáo hứa kết quả phi thực hoặc không giải thích cách đo được.",
            "Quảng cáo dùng ảnh đẹp và câu hay — khác với cam kết có số liệu trong hợp đồng thật.",
            "Tìm review độc lập và điều khoản hoàn tiền.",
            "Dùng bản thử miễn phí trước — xem trong app có quảng cáo ép nạp hay không."
          ],
          "examples": [
            "'Giảm 10 kg tuần đầu' không nói chế độ.",
            "Game 'free' nhưng cần nạp để qua màn.",
            "'Công nghệ AI' không giải thích làm gì."
          ],
          "watchOut": [
            "Testimonial một chiều trên web nhà bán.",
            "Chữ nhỏ phí đăng ký lặp."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Hứa quá là lời quảng cáo hứa kết quả phi thực hoặc không giải thích cách đo được.",
                "Quảng cáo dùng ảnh đẹp và câu hay — khác với cam kết có số liệu trong hợp đồng thật.",
                "Tìm review độc lập và điều khoản hoàn tiền.",
                "Dùng bản thử miễn phí trước — xem trong app có quảng cáo ép nạp hay không."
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
              "prompt": "Bạn muốn làm ngay: “Đọc một quảng cáo app/game — ghi hứa gì và có bằng chứng không.”. Bước hợp lý?",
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
          "idea": "Lời hứa to mà chứng cứ nhỏ — coi là đèn đỏ, không đèn xanh.",
          "tryToday": "Đọc một quảng cáo app/game — ghi hứa gì và có bằng chứng không.",
          "cards": [
            {
              "id": "c1",
              "front": "Hứa quá",
              "back": "Kết quả phi thực hoặc mơ hồ.",
              "hint": "Giỏi ngay 10 phút"
            },
            {
              "id": "c2",
              "front": "Đo lường",
              "back": "Cách biết đạt hay chưa.",
              "hint": "Thành thạo nghĩa là gì"
            },
            {
              "id": "c3",
              "front": "Testimonial",
              "back": "Lời khen trên web bán.",
              "hint": "Một chiều"
            },
            {
              "id": "c4",
              "front": "Review độc lập",
              "back": "Từ người không bán.",
              "hint": "Phụ huynh khóa"
            },
            {
              "id": "c5",
              "front": "Chữ nhỏ",
              "back": "Điều khoản phí ẩn.",
              "hint": "Đăng ký lặp"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'10 phút thành thạo' thiếu?",
              "choices": [
                "Màu logo",
                "Cách đo thành thạo",
                "Tên app",
                "Icon"
              ],
              "answer": 1,
              "feedbackCorrect": "Không định nghĩa.",
              "feedbackWrong": "Hứa mà không đo.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Testimonial trên web shop?",
              "choices": [
                "Luôn khách quan",
                "Có thể thiên vị",
                "Bằng pháp luật",
                "Từ trường"
              ],
              "answer": 1,
              "feedbackCorrect": "Người bán chọn lọc.",
              "feedbackWrong": "Cần nguồn khác.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Trước khi trả phí năm nên?",
              "choices": [
                "Trả ngay",
                "Thử free, đọc điều khoản",
                "Chỉ xem ảnh",
                "Bỏ học"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm trước cam kết.",
              "feedbackWrong": "Vội trả dễ hối.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Hứa lớn cần?",
              "choices": [
                "Ảnh đẹp",
                "Bằng chứng lớn",
                "Nhạc to",
                "Share nhanh"
              ],
              "answer": 1,
              "feedbackCorrect": "Chứng cứ tương xứng.",
              "feedbackWrong": "Slogan không đủ.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "'Học là giỏi ngay' — nếu nghe quá đẹp, hỏi thử bằng chứng và điều kiện. — còn góc nhìn nào khác?",
          "story": "App quảng cáo: 'Mười phút mỗi ngày thành thạo tiếng Anh'. Phúc hỏi: mười phút với ai, đo 'thành thạo' thế nào — không thấy trả lời. Cô đưa checklist quảng cáo: hứa gì, bằng chứng, ai kiểm, giá ẩn. Poster khóa học 'đảm bảo vào trường tốt' — không ghi tỷ lệ, không ghi điều kiện học viên. Phúc tìm review độc lập (phụ huynh khóa) thay vì chỉ testimonial trên web. Mẹ dạy: so sánh ít nhất hai nguồn trước khi đăng ký thử. Phúc thử bản free — thấy quảng cáo trong app nhiều hơn học. Quyết đợi, dùng sách và lớp trường trước — không vội trả phí năm. Cô khen vì Phúc phân biệt marketing và cam kết có đo lường. Phúc lưu câu: hứa lớn cần bằng chứng lớn. Cuối tuần Phúc kể anh: app hứa 'giỏi ngay' không thay được việc ôn đều mỗi tối ở bàn học. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Lời hứa to mà chứng cứ nhỏ — coi là đèn đỏ, không đèn xanh.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Hứa quá là lời quảng cáo hứa kết quả phi thực hoặc không giải thích cách đo được.",
            "Quảng cáo dùng ảnh đẹp và câu hay — khác với cam kết có số liệu trong hợp đồng thật.",
            "Tìm review độc lập và điều khoản hoàn tiền.",
            "Dùng bản thử miễn phí trước — xem trong app có quảng cáo ép nạp hay không.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "'Giảm 10 kg tuần đầu' không nói chế độ.",
            "Game 'free' nhưng cần nạp để qua màn.",
            "'Công nghệ AI' không giải thích làm gì."
          ],
          "watchOut": [
            "Testimonial một chiều trên web nhà bán.",
            "Chữ nhỏ phí đăng ký lặp."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Hứa quá",
                "Đo lường",
                "Testimonial",
                "Review độc lập"
              ],
              "right": [
                "Cách biết đạt hay chưa.",
                "Lời khen trên web bán.",
                "Từ người không bán.",
                "Kết quả phi thực hoặc mơ hồ."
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
          "idea": "Lời hứa to mà chứng cứ nhỏ — coi là đèn đỏ, không đèn xanh.",
          "tryToday": "Đọc một quảng cáo app/game — ghi hứa gì và có bằng chứng không.",
          "cards": [
            {
              "id": "c1",
              "front": "Hứa quá",
              "back": "Kết quả phi thực hoặc mơ hồ.",
              "hint": "Giỏi ngay 10 phút"
            },
            {
              "id": "c2",
              "front": "Đo lường",
              "back": "Cách biết đạt hay chưa.",
              "hint": "Thành thạo nghĩa là gì"
            },
            {
              "id": "c3",
              "front": "Testimonial",
              "back": "Lời khen trên web bán.",
              "hint": "Một chiều"
            },
            {
              "id": "c4",
              "front": "Review độc lập",
              "back": "Từ người không bán.",
              "hint": "Phụ huynh khóa"
            },
            {
              "id": "c5",
              "front": "Chữ nhỏ",
              "back": "Điều khoản phí ẩn.",
              "hint": "Đăng ký lặp"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'10 phút thành thạo' thiếu?",
              "choices": [
                "Màu logo",
                "Cách đo thành thạo",
                "Tên app",
                "Icon"
              ],
              "answer": 1,
              "feedbackCorrect": "Không định nghĩa.",
              "feedbackWrong": "Hứa mà không đo.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Testimonial trên web shop?",
              "choices": [
                "Luôn khách quan",
                "Có thể thiên vị",
                "Bằng pháp luật",
                "Từ trường"
              ],
              "answer": 1,
              "feedbackCorrect": "Người bán chọn lọc.",
              "feedbackWrong": "Cần nguồn khác.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Trước khi trả phí năm nên?",
              "choices": [
                "Trả ngay",
                "Thử free, đọc điều khoản",
                "Chỉ xem ảnh",
                "Bỏ học"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm trước cam kết.",
              "feedbackWrong": "Vội trả dễ hối.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Hứa lớn cần?",
              "choices": [
                "Ảnh đẹp",
                "Bằng chứng lớn",
                "Nhạc to",
                "Share nhanh"
              ],
              "answer": 1,
              "feedbackCorrect": "Chứng cứ tương xứng.",
              "feedbackWrong": "Slogan không đủ.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Quảng cáo hứa quá”, khi bằng chứng mới trái ý cũ, nên?",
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
      "id": "cam-xuc-vs-su-that",
      "title": "Cảm xúc vs sự thật",
      "goal": "Cảm xúc báo hiệu — sự thật cần kiểm thêm.",
      "difficulty": 2,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Giận vì tưởng bạn phớt lờ — có thể bạn đeo tai nghe, chưa phải sự thật.",
          "story": "Hà giận vì nghĩ Lan cố tình không chào sáng. Lan thực ra đeo tai nghe nghe podcast, không thấy Hà. Cô tách: cảm xúc (giận) vs sự kiện (có chào hay không). Hà học hỏi nhẹ: 'Hôm nay em không nghe em chào, có chuyện gì không?' Lan xin lỗi vì tai nghe — hai bạn hiểu nhầm tan. Video drama cố tình kích động — Hà đếm nhịp tim tăng nhưng đó là dàn dựng. Bài đọc: nhân vật sợ ma — cảm xúc mạnh không chứng minh ma có. Hà luyện viết: Sự kiện | Cảm xúc | Cần thêm chứng cứ?",
          "explain": [
            "Cảm xúc là cách em cảm nhận và phản ứng — giận, sợ, vui — với một tình huống.",
            "Sự thật là việc đã xảy ra có thể kiểm bằng hỏi lại, nhìn thấy, hoặc nghe nguồn tin cậy.",
            "Cảm thấy mạnh mẽ hay chắc chắn không tự động chứng minh ý đó đúng với sự thật.",
            "Dừng vài phút trước khi phản ứng giúp em tách cảm xúc ra khỏi sự kiện thật."
          ],
          "examples": [
            "Sợ thi không có nghĩa trượt chắc.",
            "Thích sản phẩm không có nghĩa chất lượng nhất."
          ],
          "watchOut": [
            "Nội dung cố chọc giận để em comment và share vội.",
            "Giả định ý đồ xấu khi chưa hỏi."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Cảm xúc vs sự thật” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Cảm xúc báo hiệu — sự thật cần kiểm thêm.",
          "tryToday": "Một việc làm em buồn/giận: ghi sự kiện khách quan một dòng.",
          "cards": [
            {
              "id": "c1",
              "front": "Cảm xúc",
              "back": "Phản ứng cảm nhận.",
              "hint": "Giận, sợ"
            },
            {
              "id": "c2",
              "front": "Sự thật",
              "back": "Điều có thể xác minh.",
              "hint": "Có chào không"
            },
            {
              "id": "c3",
              "front": "Hiểu nhầm",
              "back": "Cảm xúc từ giả định sai.",
              "hint": "Tai nghe"
            },
            {
              "id": "c4",
              "front": "Hỏi nhẹ",
              "back": "Xác nhận trước khi kết luận.",
              "hint": "Hỏi Lan"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hà giận vì Lan không chào — sự thật?",
              "choices": [
                "Lan cố tình",
                "Lan không nghe",
                "Lan ghét Hà",
                "Trường nghỉ"
              ],
              "answer": 1,
              "feedbackCorrect": "Tai nghe — sự kiện khác.",
              "feedbackWrong": "Ý định là giả định.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Sợ ma trong phim chứng minh ma có?",
              "choices": [
                "Có",
                "Không — cảm xúc/ kịch bản",
                "Luôn",
                "Do điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Cảm xúc ≠ hiện thực.",
              "feedbackWrong": "Phim là dàn dựng.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Trước khi comment giận nên?",
              "choices": [
                "Gõ ngay",
                "Dừng lại, kiểm sự kiện",
                "Viết hoa hết",
                "Share story"
              ],
              "answer": 1,
              "feedbackCorrect": "Dừng lại giúp em kiểm sự kiện trước — ít trả lời nhầm.",
              "feedbackWrong": "Gõ ngay khi đang giận dễ nhầm ý định người khác với sự thật.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Cảm xúc mạnh trong tin?",
              "choices": [
                "Thay bằng chứng",
                "Là tín hiệu cần kiểm",
                "Chắc đúng",
                "Không liên quan"
              ],
              "answer": 1,
              "feedbackCorrect": "Hỏi thêm chứng cứ.",
              "feedbackWrong": "Mạnh cảm không = đúng.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Giận vì tưởng bạn phớt lờ — có thể bạn đeo tai nghe, chưa phải sự thật.",
          "story": "Hà giận vì nghĩ Lan cố tình không chào sáng. Lan thực ra đeo tai nghe nghe podcast, không thấy Hà. Cô tách: cảm xúc (giận) vs sự kiện (có chào hay không). Hà học hỏi nhẹ: 'Hôm nay em không nghe em chào, có chuyện gì không?' Lan xin lỗi vì tai nghe — hai bạn hiểu nhầm tan. Video drama cố tình kích động — Hà đếm nhịp tim tăng nhưng đó là dàn dựng. Bài đọc: nhân vật sợ ma — cảm xúc mạnh không chứng minh ma có. Hà luyện viết: Sự kiện | Cảm xúc | Cần thêm chứng cứ? Khi tức trên mạng, Hà đợi mười phút uống nước trước khi trả lời comment. Ở nhà Hà tưởng em trộm kẹo — hóa ra em đang giấu quà sinh nhật; hỏi trước đã cứu buổi tối. Hà dán vào vở: cảm xúc là tín hiệu báo cần xem lại, không phải bằng chứng cuối cùng.",
          "explain": [
            "Cảm xúc là cách em cảm nhận và phản ứng — giận, sợ, vui — với một tình huống.",
            "Sự thật là việc đã xảy ra có thể kiểm bằng hỏi lại, nhìn thấy, hoặc nghe nguồn tin cậy.",
            "Cảm thấy mạnh mẽ hay chắc chắn không tự động chứng minh ý đó đúng với sự thật.",
            "Dừng vài phút trước khi phản ứng giúp em tách cảm xúc ra khỏi sự kiện thật."
          ],
          "examples": [
            "Sợ thi không có nghĩa trượt chắc.",
            "Thích sản phẩm không có nghĩa chất lượng nhất.",
            "Buồn vì meme đụng — kiểm nguồn có đùa quá không."
          ],
          "watchOut": [
            "Nội dung cố chọc giận để em comment và share vội.",
            "Giả định ý đồ xấu khi chưa hỏi."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Cảm xúc là cách em cảm nhận và phản ứng — giận, sợ, vui — với một tình huống.",
                "Sự thật là việc đã xảy ra có thể kiểm bằng hỏi lại, nhìn thấy, hoặc nghe nguồn tin cậy.",
                "Cảm thấy mạnh mẽ hay chắc chắn không tự động chứng minh ý đó đúng với sự thật.",
                "Dừng vài phút trước khi phản ứng giúp em tách cảm xúc ra khỏi sự kiện thật."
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
              "prompt": "Bạn muốn làm ngay: “Một việc làm em buồn/giận: ghi sự kiện khách quan một dòng.”. Bước hợp lý?",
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
          "idea": "Cảm xúc báo hiệu — sự thật cần kiểm thêm.",
          "tryToday": "Một việc làm em buồn/giận: ghi sự kiện khách quan một dòng.",
          "cards": [
            {
              "id": "c1",
              "front": "Cảm xúc",
              "back": "Phản ứng cảm nhận.",
              "hint": "Giận, sợ"
            },
            {
              "id": "c2",
              "front": "Sự thật",
              "back": "Điều có thể xác minh.",
              "hint": "Có chào không"
            },
            {
              "id": "c3",
              "front": "Hiểu nhầm",
              "back": "Cảm xúc từ giả định sai.",
              "hint": "Tai nghe"
            },
            {
              "id": "c4",
              "front": "Hỏi nhẹ",
              "back": "Xác nhận trước khi kết luận.",
              "hint": "Hỏi Lan"
            },
            {
              "id": "c5",
              "front": "Dừng lại",
              "back": "Nghỉ vài phút trước khi trả lời.",
              "hint": "Mười phút"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hà giận vì Lan không chào — sự thật?",
              "choices": [
                "Lan cố tình",
                "Lan không nghe",
                "Lan ghét Hà",
                "Trường nghỉ"
              ],
              "answer": 1,
              "feedbackCorrect": "Tai nghe — sự kiện khác.",
              "feedbackWrong": "Ý định là giả định.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Sợ ma trong phim chứng minh ma có?",
              "choices": [
                "Có",
                "Không — cảm xúc/ kịch bản",
                "Luôn",
                "Do điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Cảm xúc ≠ hiện thực.",
              "feedbackWrong": "Phim là dàn dựng.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Trước khi comment giận nên?",
              "choices": [
                "Gõ ngay",
                "Dừng lại, kiểm sự kiện",
                "Viết hoa hết",
                "Share story"
              ],
              "answer": 1,
              "feedbackCorrect": "Dừng lại giúp em kiểm sự kiện trước — ít trả lời nhầm.",
              "feedbackWrong": "Gõ ngay khi đang giận dễ nhầm ý định người khác với sự thật.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Cảm xúc mạnh trong tin?",
              "choices": [
                "Thay bằng chứng",
                "Là tín hiệu cần kiểm",
                "Chắc đúng",
                "Không liên quan"
              ],
              "answer": 1,
              "feedbackCorrect": "Hỏi thêm chứng cứ.",
              "feedbackWrong": "Mạnh cảm không = đúng.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Giận vì tưởng bạn phớt lờ — có thể bạn đeo tai nghe, chưa phải sự thật. — còn góc nhìn nào khác?",
          "story": "Hà giận vì nghĩ Lan cố tình không chào sáng. Lan thực ra đeo tai nghe nghe podcast, không thấy Hà. Cô tách: cảm xúc (giận) vs sự kiện (có chào hay không). Hà học hỏi nhẹ: 'Hôm nay em không nghe em chào, có chuyện gì không?' Lan xin lỗi vì tai nghe — hai bạn hiểu nhầm tan. Video drama cố tình kích động — Hà đếm nhịp tim tăng nhưng đó là dàn dựng. Bài đọc: nhân vật sợ ma — cảm xúc mạnh không chứng minh ma có. Hà luyện viết: Sự kiện | Cảm xúc | Cần thêm chứng cứ? Khi tức trên mạng, Hà đợi mười phút uống nước trước khi trả lời comment. Ở nhà Hà tưởng em trộm kẹo — hóa ra em đang giấu quà sinh nhật; hỏi trước đã cứu buổi tối. Hà dán vào vở: cảm xúc là tín hiệu báo cần xem lại, không phải bằng chứng cuối cùng. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Cảm xúc báo hiệu — sự thật cần kiểm thêm.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Cảm xúc là cách em cảm nhận và phản ứng — giận, sợ, vui — với một tình huống.",
            "Sự thật là việc đã xảy ra có thể kiểm bằng hỏi lại, nhìn thấy, hoặc nghe nguồn tin cậy.",
            "Cảm thấy mạnh mẽ hay chắc chắn không tự động chứng minh ý đó đúng với sự thật.",
            "Dừng vài phút trước khi phản ứng giúp em tách cảm xúc ra khỏi sự kiện thật.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Sợ thi không có nghĩa trượt chắc.",
            "Thích sản phẩm không có nghĩa chất lượng nhất.",
            "Buồn vì meme đụng — kiểm nguồn có đùa quá không."
          ],
          "watchOut": [
            "Nội dung cố chọc giận để em comment và share vội.",
            "Giả định ý đồ xấu khi chưa hỏi."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Cảm xúc",
                "Sự thật",
                "Hiểu nhầm",
                "Hỏi nhẹ"
              ],
              "right": [
                "Điều có thể xác minh.",
                "Cảm xúc từ giả định sai.",
                "Xác nhận trước khi kết luận.",
                "Phản ứng cảm nhận."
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
          "idea": "Cảm xúc báo hiệu — sự thật cần kiểm thêm.",
          "tryToday": "Một việc làm em buồn/giận: ghi sự kiện khách quan một dòng.",
          "cards": [
            {
              "id": "c1",
              "front": "Cảm xúc",
              "back": "Phản ứng cảm nhận.",
              "hint": "Giận, sợ"
            },
            {
              "id": "c2",
              "front": "Sự thật",
              "back": "Điều có thể xác minh.",
              "hint": "Có chào không"
            },
            {
              "id": "c3",
              "front": "Hiểu nhầm",
              "back": "Cảm xúc từ giả định sai.",
              "hint": "Tai nghe"
            },
            {
              "id": "c4",
              "front": "Hỏi nhẹ",
              "back": "Xác nhận trước khi kết luận.",
              "hint": "Hỏi Lan"
            },
            {
              "id": "c5",
              "front": "Dừng lại",
              "back": "Nghỉ vài phút trước khi trả lời.",
              "hint": "Mười phút"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hà giận vì Lan không chào — sự thật?",
              "choices": [
                "Lan cố tình",
                "Lan không nghe",
                "Lan ghét Hà",
                "Trường nghỉ"
              ],
              "answer": 1,
              "feedbackCorrect": "Tai nghe — sự kiện khác.",
              "feedbackWrong": "Ý định là giả định.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Sợ ma trong phim chứng minh ma có?",
              "choices": [
                "Có",
                "Không — cảm xúc/ kịch bản",
                "Luôn",
                "Do điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Cảm xúc ≠ hiện thực.",
              "feedbackWrong": "Phim là dàn dựng.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Trước khi comment giận nên?",
              "choices": [
                "Gõ ngay",
                "Dừng lại, kiểm sự kiện",
                "Viết hoa hết",
                "Share story"
              ],
              "answer": 1,
              "feedbackCorrect": "Dừng lại giúp em kiểm sự kiện trước — ít trả lời nhầm.",
              "feedbackWrong": "Gõ ngay khi đang giận dễ nhầm ý định người khác với sự thật.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Cảm xúc mạnh trong tin?",
              "choices": [
                "Thay bằng chứng",
                "Là tín hiệu cần kiểm",
                "Chắc đúng",
                "Không liên quan"
              ],
              "answer": 1,
              "feedbackCorrect": "Hỏi thêm chứng cứ.",
              "feedbackWrong": "Mạnh cảm không = đúng.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Cảm xúc vs sự thật”, khi bằng chứng mới trái ý cũ, nên?",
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
      "id": "mot-phia",
      "title": "Một phía",
      "goal": "Thêm một nguồn hoặc một phía trước khi chốt.",
      "difficulty": 2,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Chỉ nghe một người kể — giống xem một nửa trận bóng rồi đoán thắng thua.",
          "story": "Hai bạn cãi: Nam bảo Tuấn cướp bút; Tuấn bảo Nam đánh trước. Cô không phạt ngay — mời thêm hai bạn ngồi cạnh kể việc họ thấy. Lời kể khác nhau: có va chạm nhẹ, không ai 'cướp' có chủ đích. Lớp học thuật ngữ: một phía = chỉ một góc nhìn. Bài đọc tranh chấp sân chơi: nghe cả tổ trực nhật và nhóm chơi. Tin mạng chỉ phỏng vấn một bên — Mai tìm bài báo có hai ý kiến. Mai lập thói quen: đọc đến cuối xem có ý kiến phản biện không.",
          "explain": [
            "Một phía là khi em chỉ nghe góc kể của một người, thiếu tiếng của bên còn lại.",
            "Người trong cuộc có thể kể thiên vị dù không cố ý, vì nhớ và cảm xúc khác nhau.",
            "Người thứ ba trung lập — bạn ngồi gần, camera an ninh — có thể bổ sung điều em chưa nghe.",
            "Bài báo hoặc bài đọc tốt thường trình bày ít nhất hai ý kiến khác nhau về cùng việc."
          ],
          "examples": [
            "Review chỉ khen không chê.",
            "Clip cắt đúng lúc một người la."
          ],
          "watchOut": [
            "Chọn tin khớp sẵn ý mình.",
            "Bạn thân kể = vẫn cần kiểm thêm."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Một phía” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Thêm một nguồn hoặc một phía trước khi chốt.",
          "tryToday": "Một tranh cãi em thấy — có nghe phía kia chưa?",
          "cards": [
            {
              "id": "c1",
              "front": "Một phía",
              "back": "Chỉ một góc kể.",
              "hint": "Nam vs Tuấn"
            },
            {
              "id": "c2",
              "front": "Trung lập",
              "back": "Người không trực tiếp lợi ích.",
              "hint": "Bạn ngồi cạnh"
            },
            {
              "id": "c3",
              "front": "Thiên vị",
              "back": "Lệch vì quan hệ/cảm xúc.",
              "hint": "Bạn thân kể"
            },
            {
              "id": "c4",
              "front": "Phản biện",
              "back": "Ý kiến trái chiều.",
              "hint": "Cuối bài báo"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Chỉ nghe Nam kể — thiếu?",
              "choices": [
                "Màu áo",
                "Phía Tuấn và nhân chứng",
                "Điểm",
                "Mưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đó là nghe một phía — cần lời Tuấn và bạn ngồi cạnh.",
              "feedbackWrong": "Một người kể chưa đủ; tranh chấp thường có ít nhất hai góc nhìn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Clip cắt một lúc la?",
              "choices": [
                "Đủ ngữ cảnh",
                "Có thể một phía",
                "Luôn đúng",
                "Từ trường"
              ],
              "answer": 1,
              "feedbackCorrect": "Clip cắt đúng đoạn la thiếu phần trước và sau — dễ hiểu lầm.",
              "feedbackWrong": "Chỉ xem một đoạn ngắn là nghe một phía qua màn hình.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Bài báo tốt thường?",
              "choices": [
                "Một ý",
                "Nhiều ý kiến",
                "Không nguồn",
                "Chỉ ảnh"
              ],
              "answer": 1,
              "feedbackCorrect": "Cân bằng hơn.",
              "feedbackWrong": "Một phía kém tin cậy.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sticker 'Đã nghe phía kia?' nhắc?",
              "choices": [
                "Mua snack",
                "Tránh kết luận sớm",
                "Bỏ học",
                "Tăng like"
              ],
              "answer": 1,
              "feedbackCorrect": "Đủ phía trước chốt.",
              "feedbackWrong": "Kỹ năng critical.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Chỉ nghe một người kể — giống xem một nửa trận bóng rồi đoán thắng thua.",
          "story": "Hai bạn cãi: Nam bảo Tuấn cướp bút; Tuấn bảo Nam đánh trước. Cô không phạt ngay — mời thêm hai bạn ngồi cạnh kể việc họ thấy. Lời kể khác nhau: có va chạm nhẹ, không ai 'cướp' có chủ đích. Lớp học thuật ngữ: một phía = chỉ một góc nhìn. Bài đọc tranh chấp sân chơi: nghe cả tổ trực nhật và nhóm chơi. Tin mạng chỉ phỏng vấn một bên — Mai tìm bài báo có hai ý kiến. Mai lập thói quen: đọc đến cuối xem có ý kiến phản biện không. Gia đình tranh giờ chơi game — Mai nghe cả anh và mẹ trước khi chọn. Mai hiểu không phải lúc nào cũng công bằng tuyệt đối, nhưng ít nhất nghe đủ phía. Sticker vở: Đã nghe phía kia chưa? Mai nhớ lần chỉ nghe một bạn kể về cô giáo — sau khi hỏi cô, hiểu nhầm tan vì thiếu phía kia.",
          "explain": [
            "Một phía là khi em chỉ nghe góc kể của một người, thiếu tiếng của bên còn lại.",
            "Người trong cuộc có thể kể thiên vị dù không cố ý, vì nhớ và cảm xúc khác nhau.",
            "Người thứ ba trung lập — bạn ngồi gần, camera an ninh — có thể bổ sung điều em chưa nghe.",
            "Bài báo hoặc bài đọc tốt thường trình bày ít nhất hai ý kiến khác nhau về cùng việc."
          ],
          "examples": [
            "Review chỉ khen không chê.",
            "Clip cắt đúng lúc một người la.",
            "Chuyện trường chỉ nghe một tổ."
          ],
          "watchOut": [
            "Chọn tin khớp sẵn ý mình.",
            "Bạn thân kể = vẫn cần kiểm thêm."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Một phía là khi em chỉ nghe góc kể của một người, thiếu tiếng của bên còn lại.",
                "Người trong cuộc có thể kể thiên vị dù không cố ý, vì nhớ và cảm xúc khác nhau.",
                "Người thứ ba trung lập — bạn ngồi gần, camera an ninh — có thể bổ sung điều em chưa nghe.",
                "Bài báo hoặc bài đọc tốt thường trình bày ít nhất hai ý kiến khác nhau về cùng việc."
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
              "prompt": "Bạn muốn làm ngay: “Một tranh cãi em thấy — có nghe phía kia chưa?”. Bước hợp lý?",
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
          "idea": "Thêm một nguồn hoặc một phía trước khi chốt.",
          "tryToday": "Một tranh cãi em thấy — có nghe phía kia chưa?",
          "cards": [
            {
              "id": "c1",
              "front": "Một phía",
              "back": "Chỉ một góc kể.",
              "hint": "Nam vs Tuấn"
            },
            {
              "id": "c2",
              "front": "Trung lập",
              "back": "Người không trực tiếp lợi ích.",
              "hint": "Bạn ngồi cạnh"
            },
            {
              "id": "c3",
              "front": "Thiên vị",
              "back": "Lệch vì quan hệ/cảm xúc.",
              "hint": "Bạn thân kể"
            },
            {
              "id": "c4",
              "front": "Phản biện",
              "back": "Ý kiến trái chiều.",
              "hint": "Cuối bài báo"
            },
            {
              "id": "c5",
              "front": "Cắt clip",
              "back": "Chỉ đoạn gây tranh.",
              "hint": "Thiếu ngữ cảnh"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Chỉ nghe Nam kể — thiếu?",
              "choices": [
                "Màu áo",
                "Phía Tuấn và nhân chứng",
                "Điểm",
                "Mưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đó là nghe một phía — cần lời Tuấn và bạn ngồi cạnh.",
              "feedbackWrong": "Một người kể chưa đủ; tranh chấp thường có ít nhất hai góc nhìn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Clip cắt một lúc la?",
              "choices": [
                "Đủ ngữ cảnh",
                "Có thể một phía",
                "Luôn đúng",
                "Từ trường"
              ],
              "answer": 1,
              "feedbackCorrect": "Clip cắt đúng đoạn la thiếu phần trước và sau — dễ hiểu lầm.",
              "feedbackWrong": "Chỉ xem một đoạn ngắn là nghe một phía qua màn hình.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Bài báo tốt thường?",
              "choices": [
                "Một ý",
                "Nhiều ý kiến",
                "Không nguồn",
                "Chỉ ảnh"
              ],
              "answer": 1,
              "feedbackCorrect": "Cân bằng hơn.",
              "feedbackWrong": "Một phía kém tin cậy.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sticker 'Đã nghe phía kia?' nhắc?",
              "choices": [
                "Mua snack",
                "Tránh kết luận sớm",
                "Bỏ học",
                "Tăng like"
              ],
              "answer": 1,
              "feedbackCorrect": "Đủ phía trước chốt.",
              "feedbackWrong": "Kỹ năng critical.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Chỉ nghe một người kể — giống xem một nửa trận bóng rồi đoán thắng thua. — còn góc nhìn nào khác?",
          "story": "Hai bạn cãi: Nam bảo Tuấn cướp bút; Tuấn bảo Nam đánh trước. Cô không phạt ngay — mời thêm hai bạn ngồi cạnh kể việc họ thấy. Lời kể khác nhau: có va chạm nhẹ, không ai 'cướp' có chủ đích. Lớp học thuật ngữ: một phía = chỉ một góc nhìn. Bài đọc tranh chấp sân chơi: nghe cả tổ trực nhật và nhóm chơi. Tin mạng chỉ phỏng vấn một bên — Mai tìm bài báo có hai ý kiến. Mai lập thói quen: đọc đến cuối xem có ý kiến phản biện không. Gia đình tranh giờ chơi game — Mai nghe cả anh và mẹ trước khi chọn. Mai hiểu không phải lúc nào cũng công bằng tuyệt đối, nhưng ít nhất nghe đủ phía. Sticker vở: Đã nghe phía kia chưa? Mai nhớ lần chỉ nghe một bạn kể về cô giáo — sau khi hỏi cô, hiểu nhầm tan vì thiếu phía kia. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Thêm một nguồn hoặc một phía trước khi chốt.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Một phía là khi em chỉ nghe góc kể của một người, thiếu tiếng của bên còn lại.",
            "Người trong cuộc có thể kể thiên vị dù không cố ý, vì nhớ và cảm xúc khác nhau.",
            "Người thứ ba trung lập — bạn ngồi gần, camera an ninh — có thể bổ sung điều em chưa nghe.",
            "Bài báo hoặc bài đọc tốt thường trình bày ít nhất hai ý kiến khác nhau về cùng việc.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Review chỉ khen không chê.",
            "Clip cắt đúng lúc một người la.",
            "Chuyện trường chỉ nghe một tổ."
          ],
          "watchOut": [
            "Chọn tin khớp sẵn ý mình.",
            "Bạn thân kể = vẫn cần kiểm thêm."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Một phía",
                "Trung lập",
                "Thiên vị",
                "Phản biện"
              ],
              "right": [
                "Người không trực tiếp lợi ích.",
                "Lệch vì quan hệ/cảm xúc.",
                "Ý kiến trái chiều.",
                "Chỉ một góc kể."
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
          "idea": "Thêm một nguồn hoặc một phía trước khi chốt.",
          "tryToday": "Một tranh cãi em thấy — có nghe phía kia chưa?",
          "cards": [
            {
              "id": "c1",
              "front": "Một phía",
              "back": "Chỉ một góc kể.",
              "hint": "Nam vs Tuấn"
            },
            {
              "id": "c2",
              "front": "Trung lập",
              "back": "Người không trực tiếp lợi ích.",
              "hint": "Bạn ngồi cạnh"
            },
            {
              "id": "c3",
              "front": "Thiên vị",
              "back": "Lệch vì quan hệ/cảm xúc.",
              "hint": "Bạn thân kể"
            },
            {
              "id": "c4",
              "front": "Phản biện",
              "back": "Ý kiến trái chiều.",
              "hint": "Cuối bài báo"
            },
            {
              "id": "c5",
              "front": "Cắt clip",
              "back": "Chỉ đoạn gây tranh.",
              "hint": "Thiếu ngữ cảnh"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Chỉ nghe Nam kể — thiếu?",
              "choices": [
                "Màu áo",
                "Phía Tuấn và nhân chứng",
                "Điểm",
                "Mưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Đó là nghe một phía — cần lời Tuấn và bạn ngồi cạnh.",
              "feedbackWrong": "Một người kể chưa đủ; tranh chấp thường có ít nhất hai góc nhìn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Clip cắt một lúc la?",
              "choices": [
                "Đủ ngữ cảnh",
                "Có thể một phía",
                "Luôn đúng",
                "Từ trường"
              ],
              "answer": 1,
              "feedbackCorrect": "Clip cắt đúng đoạn la thiếu phần trước và sau — dễ hiểu lầm.",
              "feedbackWrong": "Chỉ xem một đoạn ngắn là nghe một phía qua màn hình.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Bài báo tốt thường?",
              "choices": [
                "Một ý",
                "Nhiều ý kiến",
                "Không nguồn",
                "Chỉ ảnh"
              ],
              "answer": 1,
              "feedbackCorrect": "Cân bằng hơn.",
              "feedbackWrong": "Một phía kém tin cậy.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sticker 'Đã nghe phía kia?' nhắc?",
              "choices": [
                "Mua snack",
                "Tránh kết luận sớm",
                "Bỏ học",
                "Tăng like"
              ],
              "answer": 1,
              "feedbackCorrect": "Đủ phía trước chốt.",
              "feedbackWrong": "Kỹ năng critical.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Một phía”, khi bằng chứng mới trái ý cũ, nên?",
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
      "id": "hoi-tot",
      "title": "Hỏi tốt",
      "goal": "Hỏi tốt là mở cửa sự thật, không khóa bằng giả định.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Câu hỏi rõ giúp đỡ hiểu nhầm — 'Bạn có ghét mình không' khác 'Hôm qua bạn bận không reply?'.",
          "story": "Tuấn hỏi thẳng nhóm: 'Sao các bạn ghét tôi?' — cả nhóm sững vì quá rộng. Cô dạy hỏi cụ thể: sự kiện nào, khi nào, em cảm thấy thế nào. Tuấn sửa: 'Hôm qua tin nhắn nhóm không ai react, em lo bị bỏ rơi — có chuyện gì không?' Bạn giải thích đang ôn thi, lỡ không rep — hiểu nhầm tan. Khi đọc tin, Tuấn hỏi: ai, khi nào, bằng chứng, còn cách giải thích khác? Phỏng vấn mini: Tuấn hỏi thầy về quy tắc mặc đồng phục — có ví dụ cụ thể. Cô khen câu hỏi mở ('em có thể làm gì để cải thiện?') hơn câu có/không đúng/sai lúc chưa đủ tin. Tuấn tránh câu hỏi bẫy ('sao em luôn…') khi tranh với em.",
          "explain": [
            "Câu hỏi cụ thể gắn một sự kiện và thời gian — hôm qua, tiết nào, tin nhắn nào.",
            "Câu hỏi mở mời người kia giải thích thay vì bắt trả lời có hoặc không đúng/sai.",
            "Tránh hỏi bẫy đã khẳng định sẵn ý xấu hoặc tội lỗi cho người khác.",
            "Bốn câu hỏi khi đọc tin: Ai nói, khi nào, việc gì xảy ra, và nguồn tin ở đâu."
          ],
          "examples": [
            "'Em giúp em hiểu bước 3 được không?' vs 'Sao em dốt?'",
            "'Tin này từ đâu?' khi group forward."
          ],
          "watchOut": [
            "Hỏi khi đang giận dễ thành công kích.",
            "Câu yes/no khi chưa đủ dữ kiện."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Hỏi tốt” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Hỏi tốt là mở cửa sự thật, không khóa bằng giả định.",
          "tryToday": "Viết lại một câu hỏi em định hỏi cho cụ thể và lịch sự hơn.",
          "cards": [
            {
              "id": "c1",
              "front": "Cụ thể",
              "back": "Gắn sự kiện, thời gian.",
              "hint": "Hôm qua tin nhắn"
            },
            {
              "id": "c2",
              "front": "Câu mở",
              "back": "Mời giải thích.",
              "hint": "Có chuyện gì không?"
            },
            {
              "id": "c3",
              "front": "Câu bẫy",
              "back": "Đã gán ý xấu.",
              "hint": "'Sao ghét tôi'"
            },
            {
              "id": "c4",
              "front": "Bốn câu hỏi",
              "back": "Ai, khi, việc gì, nguồn tin.",
              "hint": "Đọc tin"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'Sao các bạn ghét tôi' là?",
              "choices": [
                "Hỏi tốt",
                "Câu bẫy/rộng",
                "Bằng chứng",
                "Từ sở"
              ],
              "answer": 1,
              "feedbackCorrect": "Gán ý chưa kiểm.",
              "feedbackWrong": "Cần cụ thể sự kiện.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Câu hỏi tốt hơn?",
              "choices": [
                "Ghét tôi không",
                "Hôm qua không ai rep, có chuyện gì?",
                "Đồ idiot",
                "Im đi"
              ],
              "answer": 1,
              "feedbackCorrect": "Cụ thể + mở.",
              "feedbackWrong": "Bẫy hoặc xúc phạm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Bốn câu hỏi (ai, khi, việc, nguồn) dùng khi?",
              "choices": [
                "Chỉ văn",
                "Đọc tin/tranh luận",
                "Chỉ toán",
                "Không bao giờ"
              ],
              "answer": 1,
              "feedbackCorrect": "Giúp em kiểm tin group, báo và clip trước khi tin.",
              "feedbackWrong": "Bốn câu hỏi hữu ích mỗi khi em cần đọc thông tin cho thông minh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Hỏi khi đang giận?",
              "choices": [
                "Luôn tốt",
                "Dễ thành công kích",
                "Bắt buộc",
                "Thay bằng chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Nên pause trước.",
              "feedbackWrong": "Pause rồi hỏi cụ thể.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Câu hỏi rõ giúp đỡ hiểu nhầm — 'Bạn có ghét mình không' khác 'Hôm qua bạn bận không reply?'.",
          "story": "Tuấn hỏi thẳng nhóm: 'Sao các bạn ghét tôi?' — cả nhóm sững vì quá rộng. Cô dạy hỏi cụ thể: sự kiện nào, khi nào, em cảm thấy thế nào. Tuấn sửa: 'Hôm qua tin nhắn nhóm không ai react, em lo bị bỏ rơi — có chuyện gì không?' Bạn giải thích đang ôn thi, lỡ không rep — hiểu nhầm tan. Khi đọc tin, Tuấn hỏi: ai, khi nào, bằng chứng, còn cách giải thích khác? Phỏng vấn mini: Tuấn hỏi thầy về quy tắc mặc đồng phục — có ví dụ cụ thể. Cô khen câu hỏi mở ('em có thể làm gì để cải thiện?') hơn câu có/không đúng/sai lúc chưa đủ tin. Tuấn tránh câu hỏi bẫy ('sao em luôn…') khi tranh với em. Hỏi tốt giúp học, không phải tấn công. Tuấn dán nhãn bốn câu hỏi vào vở: Ai, Khi nào, Việc gì, Nguồn?",
          "explain": [
            "Câu hỏi cụ thể gắn một sự kiện và thời gian — hôm qua, tiết nào, tin nhắn nào.",
            "Câu hỏi mở mời người kia giải thích thay vì bắt trả lời có hoặc không đúng/sai.",
            "Tránh hỏi bẫy đã khẳng định sẵn ý xấu hoặc tội lỗi cho người khác.",
            "Bốn câu hỏi khi đọc tin: Ai nói, khi nào, việc gì xảy ra, và nguồn tin ở đâu."
          ],
          "examples": [
            "'Em giúp em hiểu bước 3 được không?' vs 'Sao em dốt?'",
            "'Tin này từ đâu?' khi group forward.",
            "'Ngoại lệ áp khi nào?' khi học quy định."
          ],
          "watchOut": [
            "Hỏi khi đang giận dễ thành công kích.",
            "Câu yes/no khi chưa đủ dữ kiện."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Câu hỏi cụ thể gắn một sự kiện và thời gian — hôm qua, tiết nào, tin nhắn nào.",
                "Câu hỏi mở mời người kia giải thích thay vì bắt trả lời có hoặc không đúng/sai.",
                "Tránh hỏi bẫy đã khẳng định sẵn ý xấu hoặc tội lỗi cho người khác.",
                "Bốn câu hỏi khi đọc tin: Ai nói, khi nào, việc gì xảy ra, và nguồn tin ở đâu."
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
              "prompt": "Bạn muốn làm ngay: “Viết lại một câu hỏi em định hỏi cho cụ thể và lịch sự hơn.”. Bước hợp lý?",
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
          "idea": "Hỏi tốt là mở cửa sự thật, không khóa bằng giả định.",
          "tryToday": "Viết lại một câu hỏi em định hỏi cho cụ thể và lịch sự hơn.",
          "cards": [
            {
              "id": "c1",
              "front": "Cụ thể",
              "back": "Gắn sự kiện, thời gian.",
              "hint": "Hôm qua tin nhắn"
            },
            {
              "id": "c2",
              "front": "Câu mở",
              "back": "Mời giải thích.",
              "hint": "Có chuyện gì không?"
            },
            {
              "id": "c3",
              "front": "Câu bẫy",
              "back": "Đã gán ý xấu.",
              "hint": "'Sao ghét tôi'"
            },
            {
              "id": "c4",
              "front": "Bốn câu hỏi",
              "back": "Ai, khi, việc gì, nguồn tin.",
              "hint": "Đọc tin"
            },
            {
              "id": "c5",
              "front": "Lịch sự",
              "back": "Không công kích nhân thân.",
              "hint": "Hỏi thầy"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'Sao các bạn ghét tôi' là?",
              "choices": [
                "Hỏi tốt",
                "Câu bẫy/rộng",
                "Bằng chứng",
                "Từ sở"
              ],
              "answer": 1,
              "feedbackCorrect": "Gán ý chưa kiểm.",
              "feedbackWrong": "Cần cụ thể sự kiện.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Câu hỏi tốt hơn?",
              "choices": [
                "Ghét tôi không",
                "Hôm qua không ai rep, có chuyện gì?",
                "Đồ idiot",
                "Im đi"
              ],
              "answer": 1,
              "feedbackCorrect": "Cụ thể + mở.",
              "feedbackWrong": "Bẫy hoặc xúc phạm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Bốn câu hỏi (ai, khi, việc, nguồn) dùng khi?",
              "choices": [
                "Chỉ văn",
                "Đọc tin/tranh luận",
                "Chỉ toán",
                "Không bao giờ"
              ],
              "answer": 1,
              "feedbackCorrect": "Giúp em kiểm tin group, báo và clip trước khi tin.",
              "feedbackWrong": "Bốn câu hỏi hữu ích mỗi khi em cần đọc thông tin cho thông minh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Hỏi khi đang giận?",
              "choices": [
                "Luôn tốt",
                "Dễ thành công kích",
                "Bắt buộc",
                "Thay bằng chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Nên pause trước.",
              "feedbackWrong": "Pause rồi hỏi cụ thể.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Câu hỏi rõ giúp đỡ hiểu nhầm — 'Bạn có ghét mình không' khác 'Hôm qua bạn bận không reply?'. — còn góc nhìn nào khác?",
          "story": "Tuấn hỏi thẳng nhóm: 'Sao các bạn ghét tôi?' — cả nhóm sững vì quá rộng. Cô dạy hỏi cụ thể: sự kiện nào, khi nào, em cảm thấy thế nào. Tuấn sửa: 'Hôm qua tin nhắn nhóm không ai react, em lo bị bỏ rơi — có chuyện gì không?' Bạn giải thích đang ôn thi, lỡ không rep — hiểu nhầm tan. Khi đọc tin, Tuấn hỏi: ai, khi nào, bằng chứng, còn cách giải thích khác? Phỏng vấn mini: Tuấn hỏi thầy về quy tắc mặc đồng phục — có ví dụ cụ thể. Cô khen câu hỏi mở ('em có thể làm gì để cải thiện?') hơn câu có/không đúng/sai lúc chưa đủ tin. Tuấn tránh câu hỏi bẫy ('sao em luôn…') khi tranh với em. Hỏi tốt giúp học, không phải tấn công. Tuấn dán nhãn bốn câu hỏi vào vở: Ai, Khi nào, Việc gì, Nguồn? Sau đó cả nhóm ghi lại giới hạn của kết luận: “Hỏi tốt là mở cửa sự thật, không khóa bằng giả định.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Câu hỏi cụ thể gắn một sự kiện và thời gian — hôm qua, tiết nào, tin nhắn nào.",
            "Câu hỏi mở mời người kia giải thích thay vì bắt trả lời có hoặc không đúng/sai.",
            "Tránh hỏi bẫy đã khẳng định sẵn ý xấu hoặc tội lỗi cho người khác.",
            "Bốn câu hỏi khi đọc tin: Ai nói, khi nào, việc gì xảy ra, và nguồn tin ở đâu.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "'Em giúp em hiểu bước 3 được không?' vs 'Sao em dốt?'",
            "'Tin này từ đâu?' khi group forward.",
            "'Ngoại lệ áp khi nào?' khi học quy định."
          ],
          "watchOut": [
            "Hỏi khi đang giận dễ thành công kích.",
            "Câu yes/no khi chưa đủ dữ kiện."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Cụ thể",
                "Câu mở",
                "Câu bẫy",
                "Bốn câu hỏi"
              ],
              "right": [
                "Mời giải thích.",
                "Đã gán ý xấu.",
                "Ai, khi, việc gì, nguồn tin.",
                "Gắn sự kiện, thời gian."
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
          "idea": "Hỏi tốt là mở cửa sự thật, không khóa bằng giả định.",
          "tryToday": "Viết lại một câu hỏi em định hỏi cho cụ thể và lịch sự hơn.",
          "cards": [
            {
              "id": "c1",
              "front": "Cụ thể",
              "back": "Gắn sự kiện, thời gian.",
              "hint": "Hôm qua tin nhắn"
            },
            {
              "id": "c2",
              "front": "Câu mở",
              "back": "Mời giải thích.",
              "hint": "Có chuyện gì không?"
            },
            {
              "id": "c3",
              "front": "Câu bẫy",
              "back": "Đã gán ý xấu.",
              "hint": "'Sao ghét tôi'"
            },
            {
              "id": "c4",
              "front": "Bốn câu hỏi",
              "back": "Ai, khi, việc gì, nguồn tin.",
              "hint": "Đọc tin"
            },
            {
              "id": "c5",
              "front": "Lịch sự",
              "back": "Không công kích nhân thân.",
              "hint": "Hỏi thầy"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "'Sao các bạn ghét tôi' là?",
              "choices": [
                "Hỏi tốt",
                "Câu bẫy/rộng",
                "Bằng chứng",
                "Từ sở"
              ],
              "answer": 1,
              "feedbackCorrect": "Gán ý chưa kiểm.",
              "feedbackWrong": "Cần cụ thể sự kiện.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Câu hỏi tốt hơn?",
              "choices": [
                "Ghét tôi không",
                "Hôm qua không ai rep, có chuyện gì?",
                "Đồ idiot",
                "Im đi"
              ],
              "answer": 1,
              "feedbackCorrect": "Cụ thể + mở.",
              "feedbackWrong": "Bẫy hoặc xúc phạm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Bốn câu hỏi (ai, khi, việc, nguồn) dùng khi?",
              "choices": [
                "Chỉ văn",
                "Đọc tin/tranh luận",
                "Chỉ toán",
                "Không bao giờ"
              ],
              "answer": 1,
              "feedbackCorrect": "Giúp em kiểm tin group, báo và clip trước khi tin.",
              "feedbackWrong": "Bốn câu hỏi hữu ích mỗi khi em cần đọc thông tin cho thông minh.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Hỏi khi đang giận?",
              "choices": [
                "Luôn tốt",
                "Dễ thành công kích",
                "Bắt buộc",
                "Thay bằng chứng"
              ],
              "answer": 1,
              "feedbackCorrect": "Nên pause trước.",
              "feedbackWrong": "Pause rồi hỏi cụ thể.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Hỏi tốt”, khi bằng chứng mới trái ý cũ, nên?",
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
      "id": "doi-y-khi-co-chung-moi",
      "title": "Đổi ý khi có chứng mới",
      "goal": "Chứng cứ mới là lý do đổi ý đáng tự hào.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Đổi ý không phải yếu — đổi vì thấy bằng chứng mới là khoa học và mạnh.",
          "story": "Tâm khẳng định cây trong sân không cần tưới vì mưa vừa — lá vẫn úa. Ông nội chỉ đất khô một mét sâu — Tâm đo, đúng là thiếu nước gốc. Tâm đổi ý tưới sâu — nói với bạn: trước em sai vì chỉ nhìn mặt đất. Lớp tranh: Trái Đất phẳng meme — cô đưa ảnh vệ tinh, vài bạn đổi hiểu biết đùa. Tâm học cách giữ ý kiên định nhưng sẵn sàng sửa khi có chứng cứ mới — không bám ý sai vì ngại. Một lần Tâm ghét món ăn canteen — thử lại món mới đầu bếp, đổi ý vì khẩu vị khác. Bạn cãi điểm bài — Tâm đối chiếu đáp án, nhận mình nhầm bước 2.",
          "explain": [
            "Đổi ý có căn khi có chứng cứ mới hoặc khi em nhận ra mình hiểu sai trước đó.",
            "Bám ý sai chỉ vì ngại mất mặt thường yếu hơn là dám sửa khi đã có bằng chứng.",
            "Nói rõ lý do đổi giúp người khác tin em học được.",
            "Khác với đổi ý liên tục không lý do — lung tung vì nghe lời bạn đông hơn là chứng cứ."
          ],
          "examples": [
            "Nhận sai điểm, đối chiếu, sửa.",
            "Tin đồn sai, thầy xác nhận, rút tin."
          ],
          "watchOut": [
            "Đổi ý theo bạn đông không phải theo chứng cứ.",
            "Không chịu đổi vì sợ mất mặt."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p-1-tf",
              "prompt": "Ý chính bài “Đổi ý khi có chứng mới” chỉ cần thuộc lòng chữ, không cần thử trong đời thật.",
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
          "idea": "Chứng cứ mới là lý do đổi ý đáng tự hào.",
          "tryToday": "Ghi một ý em đã sửa gần đây và vì sao (chứng cứ gì).",
          "cards": [
            {
              "id": "c1",
              "front": "Đổi ý",
              "back": "Sửa niềm tin khi có lý do.",
              "hint": "Tưới sâu"
            },
            {
              "id": "c2",
              "front": "Chứng cứ mới",
              "back": "Dữ kiện chưa có trước đó.",
              "hint": "Đất khô sâu"
            },
            {
              "id": "c3",
              "front": "Bám ý",
              "back": "Giữ quan điểm dù đã sai.",
              "hint": "Ngại mất mặt"
            },
            {
              "id": "c4",
              "front": "Sửa sai",
              "back": "Thừa nhận nhầm trước đó.",
              "hint": "Bước 2 toán"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tâm tưới vì đất sâu khô — đổi ý vì?",
              "choices": [
                "Bạn bảo",
                "Chứng cứ đo mới",
                "Mưa",
                "Ghét cây"
              ],
              "answer": 1,
              "feedbackCorrect": "Bằng chứng mới.",
              "feedbackWrong": "Không phải áp lực bạn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Đổi ý có căn vs lung tung?",
              "choices": [
                "Giống nhau",
                "Có lý do vs không",
                "Đều xấu",
                "Chỉ người lớn"
              ],
              "answer": 1,
              "feedbackCorrect": "Căn cứ chứng cứ.",
              "feedbackWrong": "Đổi có lý do là tốt.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Không đổi vì ngại mặt?",
              "choices": [
                "Mạnh",
                "Yếu — bám ý sai",
                "Bắt buộc",
                "Điểm cao"
              ],
              "answer": 1,
              "feedbackCorrect": "Ưu tiên đúng hơn mặt.",
              "feedbackWrong": "Học cần sửa sai.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Giữ ý kiên nhưng sẵn sàng sửa khi có chứng cứ?",
              "choices": [
                "Không bao giờ đổi",
                "Có ý nhưng đổi khi chứng cứ đủ",
                "Không có ý",
                "Chỉ trên mạng"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiên định khi chưa đủ tin, linh hoạt khi đã có bằng chứng mới.",
              "feedbackWrong": "Không đổi dù sai là bám ý; đổi liên tục không lý do là lung tung.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Đổi ý không phải yếu — đổi vì thấy bằng chứng mới là khoa học và mạnh.",
          "story": "Tâm khẳng định cây trong sân không cần tưới vì mưa vừa — lá vẫn úa. Ông nội chỉ đất khô một mét sâu — Tâm đo, đúng là thiếu nước gốc. Tâm đổi ý tưới sâu — nói với bạn: trước em sai vì chỉ nhìn mặt đất. Lớp tranh: Trái Đất phẳng meme — cô đưa ảnh vệ tinh, vài bạn đổi hiểu biết đùa. Tâm học cách giữ ý kiên định nhưng sẵn sàng sửa khi có chứng cứ mới — không bám ý sai vì ngại. Một lần Tâm ghét món ăn canteen — thử lại món mới đầu bếp, đổi ý vì khẩu vị khác. Bạn cãi điểm bài — Tâm đối chiếu đáp án, nhận mình nhầm bước 2. Cô khen công khai khi học sinh nói 'em đã đổi ý vì…'. Tâm không sợ đổi ý trước lớp — sợ bám ý sai vì ngại. Nhật ký: Đổi ý + lý do chứng cứ mới.",
          "explain": [
            "Đổi ý có căn khi có chứng cứ mới hoặc khi em nhận ra mình hiểu sai trước đó.",
            "Bám ý sai chỉ vì ngại mất mặt thường yếu hơn là dám sửa khi đã có bằng chứng.",
            "Nói rõ lý do đổi giúp người khác tin em học được.",
            "Khác với đổi ý liên tục không lý do — lung tung vì nghe lời bạn đông hơn là chứng cứ."
          ],
          "examples": [
            "Nhận sai điểm, đối chiếu, sửa.",
            "Tin đồn sai, thầy xác nhận, rút tin.",
            "Thử lại game/app, review mới."
          ],
          "watchOut": [
            "Đổi ý theo bạn đông không phải theo chứng cứ.",
            "Không chịu đổi vì sợ mất mặt."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p-2-or",
              "prompt": "Xếp các ý giải thích theo thứ tự giúp hiểu bài hơn (từ nền → áp dụng):",
              "items": [
                "Đổi ý có căn khi có chứng cứ mới hoặc khi em nhận ra mình hiểu sai trước đó.",
                "Bám ý sai chỉ vì ngại mất mặt thường yếu hơn là dám sửa khi đã có bằng chứng.",
                "Nói rõ lý do đổi giúp người khác tin em học được.",
                "Khác với đổi ý liên tục không lý do — lung tung vì nghe lời bạn đông hơn là chứng cứ."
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
              "prompt": "Bạn muốn làm ngay: “Ghi một ý em đã sửa gần đây và vì sao (chứng cứ gì).”. Bước hợp lý?",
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
          "idea": "Chứng cứ mới là lý do đổi ý đáng tự hào.",
          "tryToday": "Ghi một ý em đã sửa gần đây và vì sao (chứng cứ gì).",
          "cards": [
            {
              "id": "c1",
              "front": "Đổi ý",
              "back": "Sửa niềm tin khi có lý do.",
              "hint": "Tưới sâu"
            },
            {
              "id": "c2",
              "front": "Chứng cứ mới",
              "back": "Dữ kiện chưa có trước đó.",
              "hint": "Đất khô sâu"
            },
            {
              "id": "c3",
              "front": "Bám ý",
              "back": "Giữ quan điểm dù đã sai.",
              "hint": "Ngại mất mặt"
            },
            {
              "id": "c4",
              "front": "Sửa sai",
              "back": "Thừa nhận nhầm trước đó.",
              "hint": "Bước 2 toán"
            },
            {
              "id": "c5",
              "front": "Sửa khi có chứng",
              "back": "Giữ ý nhưng đổi ngay nếu chứng cứ mới đủ mạnh.",
              "hint": "Tưới cây"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tâm tưới vì đất sâu khô — đổi ý vì?",
              "choices": [
                "Bạn bảo",
                "Chứng cứ đo mới",
                "Mưa",
                "Ghét cây"
              ],
              "answer": 1,
              "feedbackCorrect": "Bằng chứng mới.",
              "feedbackWrong": "Không phải áp lực bạn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Đổi ý có căn vs lung tung?",
              "choices": [
                "Giống nhau",
                "Có lý do vs không",
                "Đều xấu",
                "Chỉ người lớn"
              ],
              "answer": 1,
              "feedbackCorrect": "Căn cứ chứng cứ.",
              "feedbackWrong": "Đổi có lý do là tốt.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Không đổi vì ngại mặt?",
              "choices": [
                "Mạnh",
                "Yếu — bám ý sai",
                "Bắt buộc",
                "Điểm cao"
              ],
              "answer": 1,
              "feedbackCorrect": "Ưu tiên đúng hơn mặt.",
              "feedbackWrong": "Học cần sửa sai.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Giữ ý kiên nhưng sẵn sàng sửa khi có chứng cứ?",
              "choices": [
                "Không bao giờ đổi",
                "Có ý nhưng đổi khi chứng cứ đủ",
                "Không có ý",
                "Chỉ trên mạng"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiên định khi chưa đủ tin, linh hoạt khi đã có bằng chứng mới.",
              "feedbackWrong": "Không đổi dù sai là bám ý; đổi liên tục không lý do là lung tung.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Đổi ý không phải yếu — đổi vì thấy bằng chứng mới là khoa học và mạnh. — còn góc nhìn nào khác?",
          "story": "Tâm khẳng định cây trong sân không cần tưới vì mưa vừa — lá vẫn úa. Ông nội chỉ đất khô một mét sâu — Tâm đo, đúng là thiếu nước gốc. Tâm đổi ý tưới sâu — nói với bạn: trước em sai vì chỉ nhìn mặt đất. Lớp tranh: Trái Đất phẳng meme — cô đưa ảnh vệ tinh, vài bạn đổi hiểu biết đùa. Tâm học cách giữ ý kiên định nhưng sẵn sàng sửa khi có chứng cứ mới — không bám ý sai vì ngại. Một lần Tâm ghét món ăn canteen — thử lại món mới đầu bếp, đổi ý vì khẩu vị khác. Bạn cãi điểm bài — Tâm đối chiếu đáp án, nhận mình nhầm bước 2. Cô khen công khai khi học sinh nói 'em đã đổi ý vì…'. Tâm không sợ đổi ý trước lớp — sợ bám ý sai vì ngại. Nhật ký: Đổi ý + lý do chứng cứ mới. Sau đó cả nhóm ghi lại giới hạn của kết luận: “Chứng cứ mới là lý do đổi ý đáng tự hào.”. Họ so hai cách giải thích khác nhau trước khi chốt. Cuối cùng họ hỏi: còn dữ kiện nào làm lung lay kết luận này không?",
          "explain": [
            "Đổi ý có căn khi có chứng cứ mới hoặc khi em nhận ra mình hiểu sai trước đó.",
            "Bám ý sai chỉ vì ngại mất mặt thường yếu hơn là dám sửa khi đã có bằng chứng.",
            "Nói rõ lý do đổi giúp người khác tin em học được.",
            "Khác với đổi ý liên tục không lý do — lung tung vì nghe lời bạn đông hơn là chứng cứ.",
            "Phân biệt sự thật kiểm được, ví dụ minh họa và ý kiến cá nhân.",
            "Nói rõ mức chắc của kết luận khi bằng chứng còn hẹp."
          ],
          "examples": [
            "Nhận sai điểm, đối chiếu, sửa.",
            "Tin đồn sai, thầy xác nhận, rút tin.",
            "Thử lại game/app, review mới."
          ],
          "watchOut": [
            "Đổi ý theo bạn đông không phải theo chứng cứ.",
            "Không chịu đổi vì sợ mất mặt."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-3-match",
              "prompt": "Nối thuật ngữ với nghĩa đúng trong bài:",
              "left": [
                "Đổi ý",
                "Chứng cứ mới",
                "Bám ý",
                "Sửa sai"
              ],
              "right": [
                "Dữ kiện chưa có trước đó.",
                "Giữ quan điểm dù đã sai.",
                "Thừa nhận nhầm trước đó.",
                "Sửa niềm tin khi có lý do."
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
          "idea": "Chứng cứ mới là lý do đổi ý đáng tự hào.",
          "tryToday": "Ghi một ý em đã sửa gần đây và vì sao (chứng cứ gì).",
          "cards": [
            {
              "id": "c1",
              "front": "Đổi ý",
              "back": "Sửa niềm tin khi có lý do.",
              "hint": "Tưới sâu"
            },
            {
              "id": "c2",
              "front": "Chứng cứ mới",
              "back": "Dữ kiện chưa có trước đó.",
              "hint": "Đất khô sâu"
            },
            {
              "id": "c3",
              "front": "Bám ý",
              "back": "Giữ quan điểm dù đã sai.",
              "hint": "Ngại mất mặt"
            },
            {
              "id": "c4",
              "front": "Sửa sai",
              "back": "Thừa nhận nhầm trước đó.",
              "hint": "Bước 2 toán"
            },
            {
              "id": "c5",
              "front": "Sửa khi có chứng",
              "back": "Giữ ý nhưng đổi ngay nếu chứng cứ mới đủ mạnh.",
              "hint": "Tưới cây"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tâm tưới vì đất sâu khô — đổi ý vì?",
              "choices": [
                "Bạn bảo",
                "Chứng cứ đo mới",
                "Mưa",
                "Ghét cây"
              ],
              "answer": 1,
              "feedbackCorrect": "Bằng chứng mới.",
              "feedbackWrong": "Không phải áp lực bạn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Đổi ý có căn vs lung tung?",
              "choices": [
                "Giống nhau",
                "Có lý do vs không",
                "Đều xấu",
                "Chỉ người lớn"
              ],
              "answer": 1,
              "feedbackCorrect": "Căn cứ chứng cứ.",
              "feedbackWrong": "Đổi có lý do là tốt.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Không đổi vì ngại mặt?",
              "choices": [
                "Mạnh",
                "Yếu — bám ý sai",
                "Bắt buộc",
                "Điểm cao"
              ],
              "answer": 1,
              "feedbackCorrect": "Ưu tiên đúng hơn mặt.",
              "feedbackWrong": "Học cần sửa sai.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Giữ ý kiên nhưng sẵn sàng sửa khi có chứng cứ?",
              "choices": [
                "Không bao giờ đổi",
                "Có ý nhưng đổi khi chứng cứ đủ",
                "Không có ý",
                "Chỉ trên mạng"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiên định khi chưa đủ tin, linh hoạt khi đã có bằng chứng mới.",
              "feedbackWrong": "Không đổi dù sai là bám ý; đổi liên tục không lý do là lung tung.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Trong bài “Đổi ý khi có chứng mới”, khi bằng chứng mới trái ý cũ, nên?",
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
