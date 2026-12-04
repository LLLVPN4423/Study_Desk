/** Logic pilot */
export default {
  "id": "logic",
  "title": "Tư duy logic",
  "blurb": "Học quan sát, tìm quy luật, nhân–quả, trình tự, tách sự thật–suy đoán, kết luận từ bằng chứng, nhiều cách giải, và nhận lỗi lập luận — qua chuyện và thực hành.",
  "goals": [
    "Quan sát và suy theo bước thay vì đoán bừa.",
    "Tách sự thật, suy đoán và mức chắc của kết luận.",
    "Nhận vài lỗi lập luận phổ biến và hỏi lại lịch sự."
  ],
  "readingAge": "7–16",
  "attribution": "Nội dung gốc Study Desk · local-only",
  "units": [
    {
      "id": "u1",
      "title": "Quan sát và tìm điểm khác biệt",
      "goal": "Nhìn có lộ trình để tìm điểm khác thật, không đoán bừa.",
      "difficulty": 1,
      "durationMin": 8,
      "byLevel": {
        "1": {
          "hook": "Hai tranh gần giống — ai nhìn chậm sẽ thấy chỗ khác trước.",
          "story": "Sáng chủ nhật, bé An và chị Mai ngồi bàn ăn chơi trò tìm khác. Chị đặt hai tờ giấy vẽ nhà, cây và mèo — gần như y hệt. An muốn chọn nhanh; chị bảo quét từ góc trái sang phải, từng vùng một. An đếm cửa sổ: bên trái có rèm, bên phải không có rèm. Chị khen vì An chỉ nói khi đã thấy rõ, không đoán. Mẹ mang bánh qua — An vẫn giữ mắt trên tranh thêm một vòng. An dán nhãn nhỏ lên chỗ khác để nhớ cách nhìn lần sau.",
          "explain": [
            "Quan sát là nhìn có chủ đích, không vội kết luận.",
            "So từng vùng: góc, giữa, cạnh — hai bên cân nhau.",
            "Chỉ đúng chỗ khác để người khác kiểm lại được.",
            "Một chi tiết nhỏ vẫn là khác biệt thật."
          ],
          "examples": [
            "So hai bức ảnh lớp: ai đội mũ đỏ.",
            "Tìm chữ sai trong hai dòng gần giống.",
            "Đếm hình tròn trên hai trang sách tranh."
          ],
          "watchOut": [
            "Hay nói “khác” vì nhìn lướt — phải chỉ được chỗ.",
            "Hay bỏ sót góc nhỏ vì chỉ nhìn giữa tranh."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Hai tranh trông giống thì không cần quan sát kỹ.",
              "answer": false,
              "feedbackCorrect": "Ổn — trò này thường có ít nhất một chỗ khác.",
              "feedbackWrong": "Vẫn cần quét từng vùng để chắc."
            }
          ],
          "idea": "Nhìn theo lộ trình giúp não không bỏ sót chi tiết.",
          "tryToday": "Chọn hai đồ trong nhà (giày hoặc cốc) và tìm ba điểm giống–khác.",
          "cards": [
            {
              "id": "c1",
              "front": "Quan sát",
              "back": "Nhìn có chủ đích, chậm một chút.",
              "hint": "Không lướt"
            },
            {
              "id": "c2",
              "front": "Quét tranh",
              "back": "Đi mắt từ góc này sang góc kia.",
              "hint": "Trái → phải"
            },
            {
              "id": "c3",
              "front": "Chi tiết",
              "back": "Một điểm nhỏ vẫn tính.",
              "hint": "Rèm cửa"
            },
            {
              "id": "c4",
              "front": "Chỉ rõ",
              "back": "Nói đúng vị trí khác.",
              "hint": "Không đoán"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "An nên làm gì trước khi chọn?",
              "choices": [
                "Đoán nhanh",
                "Quét kỹ tranh",
                "Nhắm mắt",
                "Vẽ lại"
              ],
              "answer": 1,
              "feedbackCorrect": "Quét giúp không sót.",
              "feedbackWrong": "Đoán dễ sai.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Khác biệt trong chuyện ở đâu?",
              "choices": [
                "Bầu trời",
                "Cửa sổ có/không rèm",
                "Màu bánh",
                "Giày chị"
              ],
              "answer": 1,
              "feedbackCorrect": "An chỉ đúng rèm.",
              "feedbackWrong": "Đó là điểm An tìm được.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "So hai ảnh lớp nên bắt đầu thế nào?",
              "choices": [
                "Ảnh đẹp hơn",
                "Một góc rồi lần lượt",
                "Chỉ nhìn giữa",
                "Hỏi bạn đoán"
              ],
              "answer": 1,
              "feedbackCorrect": "Lộ trình giảm sót.",
              "feedbackWrong": "Giữa dễ bỏ góc.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn nói hai tranh khác mà không chỉ chỗ — em làm gì?",
              "choices": [
                "Tin ngay",
                "Nhờ chỉ hoặc tự quét lại",
                "La to",
                "Bỏ chơi"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần chứng bằng mắt.",
              "feedbackWrong": "Không vị trí thì chưa chắc.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Bài tìm khác trên bảng: hai dãy số lệch một ô — làm sao không đoán?",
          "story": "Lớp 5A làm bài tìm khác trên máy chiếu — hai bảng số gần giống. Cô dạy so theo cột dọc thay vì chỉ nhìn dòng đầu. Lan thấy cột thứ tư: trái là 8, phải là 6 — các hàng khác khớp. Đức đoán khác ở hàng cuối nhưng không chỉ ô — Lan mời cùng đếm lại. Hai bạn ghi tọa độ hàng 2, cột 4 — cô chấm đúng. Cô nói: sao chép sai một ô vẫn làm cả bài lệch. Lan áp dụng cho đồ thị: trục giống, một cột cao hơn. Chiều Lan so hai đoạn văn — một từ đổi nghĩa cả câu. Lan hiểu quan sát kỹ là nền cho mọi suy luận sau.",
          "explain": [
            "So theo cấu trúc: hàng–cột, trái–phải, trên–dưới.",
            "Ghi vị trí khác bằng từ rõ: hàng mấy, cột mấy.",
            "Một ô sai có thể đổi cả quy luật nhìn thấy.",
            "Đối chiếu phần tương ứng, không chỉ tổng thể."
          ],
          "examples": [
            "Hai bảng giờ học — khác tiết Thể dục.",
            "Hai hình đối xứng — một góc xoay khác.",
            "Hai mã in — một nét đứt."
          ],
          "watchOut": [
            "Hay kết luận khác vì nhìn viền ngoài, bỏ ô bên trong.",
            "Hay tranh miệng thay vì cùng đếm lại."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Đức nói khác ở hàng cuối nhưng không chỉ ô. Lan nên?",
              "choices": [
                "Tin vì bạn giỏi",
                "Cùng đếm theo cột và ghi ô",
                "Chọn ngẫu nhiên",
                "Bỏ không làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm chung giảm sai.",
              "feedbackWrong": "Cần vị trí cụ thể."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "So theo cột giúp tìm một ô lệch.",
              "answer": true,
              "feedbackCorrect": "Đúng — Lan tìm bằng cột 4.",
              "feedbackWrong": "Cột là khung so tốt."
            }
          ],
          "idea": "Khác một chi tiết có vị trí — ghi vị trí thì tranh luận được.",
          "tryToday": "So bài làm với đáp án: tìm dòng hoặc bước đầu tiên khác.",
          "cards": [
            {
              "id": "c1",
              "front": "So cột",
              "back": "Đọc dọc từng cột số hoặc hình.",
              "hint": "Cột 4"
            },
            {
              "id": "c2",
              "front": "Tọa độ",
              "back": "Hàng + cột mô tả chỗ khác.",
              "hint": "H2C4"
            },
            {
              "id": "c3",
              "front": "Đối chiếu",
              "back": "Phần tương ứng phải khớp.",
              "hint": "Trái–phải"
            },
            {
              "id": "c4",
              "front": "Một ô lệch",
              "back": "Cả dãy có thể sai quy luật.",
              "hint": "8 và 6"
            },
            {
              "id": "c5",
              "front": "Kiểm chung",
              "back": "Hai người đếm giảm bỏ sót.",
              "hint": "Lan và Đức"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Lan tìm khác bằng cách nào?",
              "choices": [
                "Ngửi",
                "So cột dọc",
                "Đoán hàng cuối",
                "Vẽ màu"
              ],
              "answer": 1,
              "feedbackCorrect": "Cột giúp thấy 8 và 6.",
              "feedbackWrong": "Không phải đoán.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ghi tọa độ giúp gì?",
              "choices": [
                "Tăng điểm tự động",
                "Mô tả chỗ khác cho người khác",
                "Hết wifi",
                "Đổi đề"
              ],
              "answer": 1,
              "feedbackCorrect": "Người khác kiểm lại được.",
              "feedbackWrong": "Tranh miệng mơ hồ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Hai đồ thị giống trục, một cột cao hơn — khác ở?",
              "choices": [
                "Trục hoành",
                "Một cột dữ liệu",
                "Giấy in",
                "Tên lớp"
              ],
              "answer": 1,
              "feedbackCorrect": "So từng cột.",
              "feedbackWrong": "Trục giống không đủ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Sao chép sai một ô nghĩa là?",
              "choices": [
                "Không quan trọng",
                "Một chi tiết có thể làm cả bài lệch",
                "Chỉ trang trí",
                "Do mưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Chi tiết nhỏ, hậu quả lớn.",
              "feedbackWrong": "Đừng xem nhẹ một ô.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Tranh luận nhóm: “trông khác” chưa đủ — cần đo được cái gì khác.",
          "story": "Nhóm Khoa học xã hội so hai biểu đồ nhiệt độ của hai thành phố. Minh nói A nóng hơn vì cột đỏ trông dài — chưa đọc trục. Hương mở bảng số: trục trái 0–40, trục phải 0–25 — hình lừa mắt. Nhóm quy ước: luôn đọc trục trước khi so độ cao cột. Tháng 7: A 32°C, B 28°C — khác có số, không chỉ màu. Minh nhận đã nhìn tổng thể, bỏ qua thang đo khác nhau. Thầy khen vì sửa bằng dữ kiện, không sửa bằng to tiếng. Tối Minh áp dụng tin mạng: hai ảnh crop — so khung hình đầy đủ. Minh viết quy tắc: khác biệt phải kèm đo gì, ở đâu, đơn vị gì. Nhóm nộp báo cáo có chú thích trục — rõ hơn bản nháp cảm tính.",
          "explain": [
            "Biểu đồ có thể lừa mắt nếu trục hoặc tỉ lệ khác nhau.",
            "Quan sát kỹ gồm đọc chú thích, đơn vị, phần ảnh bị cắt.",
            "Mô tả khác: biến + giá trị + vị trí.",
            "Cảm giác “trông hơn” không thay cho đo khi đã có số."
          ],
          "examples": [
            "So hai screenshot app — khác phiên bản ở dòng phụ.",
            "Ảnh cắt mép làm đám đông trông đông hơn.",
            "Hai bảng giá — khác phí ẩn ở chữ nhỏ."
          ],
          "watchOut": [
            "Hay tranh vì màu sắc trong khi bỏ qua trục số.",
            "Hay crop ảnh để chứng minh ý — người khác không thấy đủ khung."
          ],
          "practice": [
            {
              "type": "matching",
              "id": "p-match",
              "prompt": "Nối khái niệm quan sát:",
              "left": [
                "Trục số",
                "Crop ảnh",
                "Cảm tính"
              ],
              "right": [
                "Cắt khung đổi quy mô",
                "“Trông hơn” cần kiểm số",
                "Giới hạn dưới–trên của hình"
              ],
              "pairs": [
                2,
                0,
                1
              ],
              "feedbackCorrect": "Khớp rồi.",
              "feedbackWrong": "Đọc lại giải thích trục/crop."
            },
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Minh nói A nóng hơn chỉ vì cột đỏ dài. Bước đúng tiếp?",
              "choices": [
                "Share ngay",
                "Đọc trục và số từng tháng",
                "Đổi màu slide",
                "Bỏ biểu đồ"
              ],
              "answer": 1,
              "feedbackCorrect": "Trục quyết định ý nghĩa hình.",
              "feedbackWrong": "Dài trên giấy chưa chắc lớn hơn."
            }
          ],
          "idea": "Khác biệt thật phải nói được đo gì, ở đâu — không chỉ “trông vậy”.",
          "tryToday": "Một đồ thị hoặc ảnh tin: ghi trục/đơn vị hoặc phần bị cắt trước khi tin.",
          "cards": [
            {
              "id": "c1",
              "front": "Trục số",
              "back": "Giới hạn dưới–trên quyết định hình.",
              "hint": "0–25 vs 0–40"
            },
            {
              "id": "c2",
              "front": "Crop ảnh",
              "back": "Cắt khung làm khác quy mô.",
              "hint": "Đám đông"
            },
            {
              "id": "c3",
              "front": "Mô tả khác",
              "back": "Biến + giá trị + vị trí.",
              "hint": "Tháng 7"
            },
            {
              "id": "c4",
              "front": "Cảm tính",
              "back": "“Trông hơn” cần kiểm số.",
              "hint": "Cột dài"
            },
            {
              "id": "c5",
              "front": "Chú thích",
              "back": "Ghi trục trong báo cáo.",
              "hint": "Điểm nhóm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Hai cột trông khác có thể cùng tỉ lệ thật vì?",
              "choices": [
                "Mưa",
                "Trục khác nhau",
                "Pixel",
                "Tên thành phố"
              ],
              "answer": 1,
              "feedbackCorrect": "Thang đo lệch làm lừa.",
              "feedbackWrong": "Đọc trục trước.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Quy tắc của Minh gồm?",
              "choices": [
                "Chỉ màu",
                "Đo gì, ở đâu, đơn vị",
                "Số like",
                "Font chữ"
              ],
              "answer": 1,
              "feedbackCorrect": "Ba phần mô tả khác.",
              "feedbackWrong": "Like không chứng minh.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Nhóm sửa sai bằng?",
              "choices": [
                "Hét to",
                "Mở bảng số tháng 7",
                "Đổi đề",
                "Xóa slide"
              ],
              "answer": 1,
              "feedbackCorrect": "Dữ kiện thay cảm giác.",
              "feedbackWrong": "Số 32 và 28 rõ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn share ảnh crop làm đông người — em hỏi?",
              "choices": [
                "Màu áo",
                "Ảnh gốc đủ khung không",
                "Tên máy",
                "Giờ ăn"
              ],
              "answer": 1,
              "feedbackCorrect": "Crop đổi cảm nhận quy mô.",
              "feedbackWrong": "Khung đầy đủ là quan sát.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Chắc khác mà chưa có số — nên?",
              "choices": [
                "Chốt luôn",
                "Ghi “chưa đủ” và đo thêm",
                "Tắt máy",
                "Vote"
              ],
              "answer": 1,
              "feedbackCorrect": "Thận trọng là logic.",
              "feedbackWrong": "Vote không thay đo.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "u2",
      "title": "Tìm quy luật trong số và hình",
      "goal": "Nhận ra quy luật lặp lại và dự đoán bước tiếp theo có kiểm chứng.",
      "difficulty": 1,
      "durationMin": 9,
      "byLevel": {
        "1": {
          "hook": "Dãy kẹo: đỏ–xanh–đỏ–xanh… viên tiếp theo màu gì?",
          "story": "Bé Nam xếp kẹo theo hàng trên bàn học. Mẹ hỏi: đỏ, xanh, đỏ, xanh — viên thứ năm là gì? Nam nói đỏ vì “thích đỏ” — mẹ bảo hãy nhìn lại cặp. Nam đếm: 1 đỏ, 2 xanh, 3 đỏ, 4 xanh — cặp lặp lại. Nam đoán viên 5 đỏ và kiểm bằng cách xếp thử. Mẹ đổi dãy: tròn–vuông–tròn–vuông — Nam cũng tìm cặp. Nam hiểu quy luật là “cái gì lặp lại đúng cách”. Tối Nam dạy em gái chơi đoán hình tiếp theo.",
          "explain": [
            "Quy luật là cách lặp lại có thể kiểm lại.",
            "Tìm cặp hoặc nhóm nhỏ rồi thử bước tiếp.",
            "Đoán theo thích không phải quy luật.",
            "Kiểm bằng cách xếp thêm một phần tử."
          ],
          "examples": [
            "Chuông cửa: ding–dong–ding–dong.",
            "Bước chân: trái–phải–trái–phải.",
            "Lịch tuần: T2…CN rồi lại T2."
          ],
          "watchOut": [
            "Hay chọn vì thích màu, không vì quy luật.",
            "Hay bỏ đếm thứ tự trong dãy."
          ],
          "practice": [
            {
              "type": "pattern",
              "id": "p-pat",
              "prompt": "Dãy đỏ–xanh–đỏ–xanh. Viên tiếp theo?",
              "sequence": [
                "đỏ",
                "xanh",
                "đỏ",
                "xanh"
              ],
              "choices": [
                "vàng",
                "đỏ",
                "xanh",
                "tím"
              ],
              "answer": 1,
              "feedbackCorrect": "Cặp lặp: đỏ rồi xanh.",
              "feedbackWrong": "Nhìn cặp 1–2."
            },
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Thích màu đỏ nghĩa là viên tiếp theo chắc đỏ.",
              "answer": false,
              "feedbackCorrect": "Ổn — thích ≠ quy luật.",
              "feedbackWrong": "Phải nhìn cặp lặp."
            }
          ],
          "idea": "Quy luật là mẫu lặp lại — kiểm bằng phần tử tiếp theo.",
          "tryToday": "Xếp 6 viên kẹo hoặc hình giấy theo một quy luật và nhờ người nhà đoán.",
          "cards": [
            {
              "id": "c1",
              "front": "Quy luật",
              "back": "Cách lặp lại có thể kiểm.",
              "hint": "Đỏ–xanh"
            },
            {
              "id": "c2",
              "front": "Cặp lặp",
              "back": "Hai phần tử rồi lại hai phần tử.",
              "hint": "1–2–1–2"
            },
            {
              "id": "c3",
              "front": "Dự đoán",
              "back": "Nói phần tử tiếp theo.",
              "hint": "Viên 5"
            },
            {
              "id": "c4",
              "front": "Kiểm thử",
              "back": "Xếp thêm để xem đúng không.",
              "hint": "Xếp thử"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nam sai vì?",
              "choices": [
                "Nhìn chậm",
                "Đoán theo thích",
                "Hết kẹo",
                "Mẹ sai"
              ],
              "answer": 1,
              "feedbackCorrect": "Thích ≠ quy luật.",
              "feedbackWrong": "Cần nhìn cặp.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Đỏ–xanh–đỏ–xanh → viên 5?",
              "choices": [
                "Xanh",
                "Đỏ",
                "Vàng",
                "Không biết"
              ],
              "answer": 1,
              "feedbackCorrect": "Cặp bắt đầu bằng đỏ.",
              "feedbackWrong": "Vị trí lẻ là đỏ.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Làm sao biết đoán đúng?",
              "choices": [
                "Hét to",
                "Xếp thử phần tử tiếp",
                "Đóng mắt",
                "Bỏ cuộc"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm thử.",
              "feedbackWrong": "Thử là kiểm chứng.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn nói quy luật là “màu đẹp” — em?",
              "choices": [
                "Đồng ý",
                "Nhờ chỉ mẫu lặp cụ thể",
                "Cười",
                "Đổi trò"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần mô tả mẫu.",
              "feedbackWrong": "Đẹp không phải quy luật.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Dãy số tăng đều và dãy hình xoay — tìm quy tắc rồi kiểm.",
          "story": "Trong giờ Toán, cô đưa dãy 2, 5, 8, 11, ? Hùng cộng thêm 3 mỗi bước: 11+3=14 — kiểm ngược 14−3=11. Bạn Mai đoán nhân đôi nhưng 5×2≠8 — quy luật sai. Cô chuyển sang hình: mũi tên lên, phải, xuống, trái, ? Nhóm nhận ra xoay theo chiều kim đồng hồ 90 độ — tiếp là lên. Hùng ghi: nói quy tắc bằng câu, rồi thử một bước. Bài tập về nhà: 1, 2, 4, 8 — Hùng nhận nhân 2, không cộng cố định. Hùng phân biệt quy luật cộng đều và nhân đều. Cuối giờ Hùng giúp Mai kiểm bằng chạy ngược một bước.",
          "explain": [
            "Thử một quy tắc rồi kiểm với mọi bước đã cho.",
            "Nếu một bước không khớp — bỏ quy tắc đó.",
            "Hình cũng có quy luật: xoay, lật, đổi màu theo chu kỳ.",
            "Kiểm ngược giúp phát hiện lỗi."
          ],
          "examples": [
            "Giờ học: mỗi tiết 45 phút — cộng đều thời gian.",
            "Gấp giấy: mỗi lần gấp đôi số lớp.",
            "Đèn giao thông theo chu kỳ màu."
          ],
          "watchOut": [
            "Hay chọn quy tắc từ hai số đầu rồi bỏ kiểm số sau.",
            "Hay nhầm cộng đều với nhân đều."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Dãy 2,5,8,11,? Mai nói ×2. Em phản hồi?",
              "choices": [
                "Đúng",
                "Sai vì 5×2≠8; thử +3",
                "Bỏ",
                "Nhân 3"
              ],
              "answer": 1,
              "feedbackCorrect": "Phải khớp mọi bước.",
              "feedbackWrong": "Một bước sai là đủ loại."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Kiểm ngược một bước giúp bắt lỗi quy luật.",
              "answer": true,
              "feedbackCorrect": "Đúng — Hùng làm vậy.",
              "feedbackWrong": "Ngược là kiểm tốt."
            }
          ],
          "idea": "Quy luật đúng phải khớp mọi phần tử đã cho, không chỉ hai số đầu.",
          "tryToday": "Tự tạo một dãy 5 số; nhờ bạn đoán quy tắc rồi kiểm.",
          "cards": [
            {
              "id": "c1",
              "front": "Cộng đều",
              "back": "Mỗi bước cộng cùng một số.",
              "hint": "+3"
            },
            {
              "id": "c2",
              "front": "Nhân đều",
              "back": "Mỗi bước nhân cùng một số.",
              "hint": "×2"
            },
            {
              "id": "c3",
              "front": "Kiểm ngược",
              "back": "Lùi một bước xem khớp.",
              "hint": "14−3"
            },
            {
              "id": "c4",
              "front": "Xoay hình",
              "back": "Đổi hướng theo góc cố định.",
              "hint": "90°"
            },
            {
              "id": "c5",
              "front": "Loại quy tắc",
              "back": "Một bước lệch → bỏ.",
              "hint": "5×2≠8"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "2,5,8,11 tiếp theo?",
              "choices": [
                "12",
                "14",
                "16",
                "22"
              ],
              "answer": 1,
              "feedbackCorrect": "+3 mỗi bước.",
              "feedbackWrong": "11+3=14.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao ×2 sai?",
              "choices": [
                "Khó tính",
                "Không khớp bước 5→8",
                "Cô cấm",
                "Số chẵn"
              ],
              "answer": 1,
              "feedbackCorrect": "Mọi bước phải khớp.",
              "feedbackWrong": "Kiểm cả dãy.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Mũi tên lên→phải→xuống→trái → tiếp?",
              "choices": [
                "Phải",
                "Lên",
                "Chéo",
                "Xóa"
              ],
              "answer": 1,
              "feedbackCorrect": "Chu kỳ xoay 90°.",
              "feedbackWrong": "Sau trái là lên.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn chỉ dùng 2 số đầu để chốt quy tắc — rủi ro?",
              "choices": [
                "Không có",
                "Số sau có thể phá quy tắc",
                "Luôn đúng",
                "Mất điểm tự động"
              ],
              "answer": 1,
              "feedbackCorrect": "Phải khớp cả dãy.",
              "feedbackWrong": "Hai số chưa đủ.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Quy luật giả và ngoại lệ: khi nào dừng tin một mẫu?",
          "story": "Câu lạc bộ lập trình nhận dãy log lỗi: 3,6,12,24 — tưởng ×2. Bước sau hiện 50 — không khớp ×2; nhóm dừng và tìm nguyên nhân. Hà nhận ra có hai quy trình xen kẽ, không một công thức duy nhất. Thầy nhắc: mẫu đẹp trên vài điểm chưa phải định luật. Nhóm vẽ biểu đồ và đánh dấu điểm lệch thay vì ép công thức. Tranh luận: giữ mô hình đơn giản hay tách thành hai đoạn. Họ chọn mô tả: “×2 đến bước 4, sau đó quy tắc khác”. Áp dụng tin khoa học phổ thông: đồ thị mượt có thể ẩn ngoại lệ. Hà viết checklist: khớp bao nhiêu điểm? có ngoại lệ? có giải thích khác? Báo cáo cuối ghi giới hạn của quy luật thay vì khẳng định tuyệt đối.",
          "explain": [
            "Quy luật tạm thời cần kiểm với điểm mới.",
            "Ngoại lệ là tín hiệu xem lại mô hình, không chỉ “nhiễu”.",
            "Đôi khi có nhiều quy tắc nối tiếp.",
            "Nói rõ giới hạn giúp tránh kết luận quá đà."
          ],
          "examples": [
            "Giá app “tăng đều” rồi nhảy vì khuyến mãi.",
            "Chuỗi ngày mưa rồi đứt vì đổi mùa.",
            "Pattern code pass test nhỏ nhưng fail dữ liệu lớn."
          ],
          "watchOut": [
            "Hay bảo vệ công thức đẹp dù một điểm phá.",
            "Hay gọi mọi lệch là lỗi đo thay vì xét mô hình."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Xếp bước khi điểm mới phá quy luật:",
              "items": [
                "Khẳng định vẫn ×2",
                "Đánh dấu điểm lệch",
                "Thử mô hình khác/tách đoạn",
                "Giấu số liệu"
              ],
              "correctOrder": [
                1,
                2,
                0,
                3
              ],
              "feedbackCorrect": "Đánh dấu → thử lại → không giấu.",
              "feedbackWrong": "Che số liệu phá logic."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "Dãy khớp ×2 bốn bước rồi ra 50. Việc đúng?",
              "choices": [
                "Bỏ qua 50",
                "Dừng tin ×2 tuyệt đối và tìm giải thích",
                "Sửa 50 thành 48",
                "Xóa dãy"
              ],
              "answer": 1,
              "feedbackCorrect": "Ngoại lệ bắt xem lại.",
              "feedbackWrong": "Đừng sửa số cho đẹp."
            }
          ],
          "idea": "Mẫu đẹp chưa đủ — điểm mới và ngoại lệ quyết định có giữ quy luật không.",
          "tryToday": "Tìm một biểu đồ trên bài báo: ghi quy luật bạn thấy và một điểm có thể phá nó.",
          "cards": [
            {
              "id": "c1",
              "front": "Ngoại lệ",
              "back": "Điểm không khớp mẫu đang dùng.",
              "hint": "50"
            },
            {
              "id": "c2",
              "front": "Mô hình tạm",
              "back": "Quy tắc chờ kiểm thêm.",
              "hint": "×2 đến bước 4"
            },
            {
              "id": "c3",
              "front": "Tách đoạn",
              "back": "Hai quy tắc nối tiếp.",
              "hint": "Hai quy trình"
            },
            {
              "id": "c4",
              "front": "Giới hạn",
              "back": "Nói rõ mẫu đúng tới đâu.",
              "hint": "Checklist"
            },
            {
              "id": "c5",
              "front": "Ép công thức",
              "back": "Giữ mẫu đẹp dù lệch — rủi ro.",
              "hint": "Che số"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Điểm 50 phá gì?",
              "choices": [
                "Màu biểu đồ",
                "Giả thuyết ×2 tuyệt đối",
                "Tên file",
                "Font"
              ],
              "answer": 1,
              "feedbackCorrect": "Không còn khớp ×2.",
              "feedbackWrong": "Ngoại lệ quan trọng.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Checklist của Hà nhấn mạnh?",
              "choices": [
                "Like",
                "Khớp bao nhiêu điểm và ngoại lệ",
                "Tốc độ gõ",
                "Màu slide"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm phạm vi mẫu.",
              "feedbackWrong": "Like không liên quan.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Khi nào nên tách đoạn quy luật?",
              "choices": [
                "Luôn",
                "Khi một công thức không khớp cả chuỗi",
                "Không bao giờ",
                "Khi hết giấy"
              ],
              "answer": 1,
              "feedbackCorrect": "Hai quy trình xen kẽ.",
              "feedbackWrong": "Một công thức không đủ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn sửa số lệch cho khớp công thức — sai vì?",
              "choices": [
                "Tốn thời gian",
                "Làm mất bằng chứng thật",
                "Mất wifi",
                "Cô thích"
              ],
              "answer": 1,
              "feedbackCorrect": "Che dữ liệu phá trung thực.",
              "feedbackWrong": "Logic cần số thật.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "“Mẫu đẹp trên 4 điểm” đủ thành định luật?",
              "choices": [
                "Đủ",
                "Chưa — cần kiểm điểm mới",
                "Chỉ cần đẹp",
                "Vote lớp"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần kiểm thêm.",
              "feedbackWrong": "Đẹp ≠ đúng.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "u3",
      "title": "Nguyên nhân và kết quả",
      "goal": "Phân biệt chuyện xảy ra trước–sau với nguyên nhân thật sự.",
      "difficulty": 2,
      "durationMin": 10,
      "byLevel": {
        "1": {
          "hook": "Cây đổ — có phải vì em đứng gần?",
          "story": "Sau cơn gió lớn, cây trước sân trường nghiêng. Bé Bi đứng gần gốc và sợ bị trách. Cô bảo: gió mạnh làm nhiều cây nghiêng, không phải vì Bi đứng. Bi học: việc xảy ra sau không luôn do việc trước. Lớp xem ảnh: mưa → đường ướt là chuỗi dễ hiểu. Bạn bảo Bi làm cây đổ vì Bi đến trước — cô giải thích thiếu bằng chứng. Bi vẽ mũi tên: gió → cây nghiêng. Bi nhẹ nhõm và giúp nhặt lá thay vì tự trách.",
          "explain": [
            "Nguyên nhân là thứ làm ra kết quả.",
            "Hai việc kế tiếp nhau chưa chắc liên quan nhân–quả.",
            "Cần lý do nối được: vì sao A làm ra B.",
            "Hỏi: còn cách giải thích khác không?"
          ],
          "examples": [
            "Mưa → đường ướt.",
            "Bật đèn → sáng phòng.",
            "Đứng gần cây đổ ≠ làm cây đổ."
          ],
          "watchOut": [
            "Hay tự nhận lỗi vì “đúng lúc đó đang ở đó”.",
            "Hay đổ lỗi người đến trước mà không có lý do."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Việc xảy ra trước luôn là nguyên nhân.",
              "answer": false,
              "feedbackCorrect": "Ổn — trước–sau ≠ nhân–quả.",
              "feedbackWrong": "Cần lý do nối."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "Bi đứng gần khi cây nghiêng. Kết luận đúng?",
              "choices": [
                "Bi gây ra",
                "Cần xem gió và bằng chứng khác",
                "Cây tự thích",
                "Do bạn"
              ],
              "answer": 1,
              "feedbackCorrect": "Thiếu bằng chứng buộc tội.",
              "feedbackWrong": "Gió là ứng viên tốt hơn."
            }
          ],
          "idea": "Trước–sau chưa đủ; cần lý do nối việc này với việc kia.",
          "tryToday": "Kể một việc hôm nay và hỏi: nguyên nhân là gì, còn giải thích khác không?",
          "cards": [
            {
              "id": "c1",
              "front": "Nguyên nhân",
              "back": "Thứ làm ra kết quả.",
              "hint": "Gió"
            },
            {
              "id": "c2",
              "front": "Kết quả",
              "back": "Điều xảy ra vì nguyên nhân.",
              "hint": "Cây nghiêng"
            },
            {
              "id": "c3",
              "front": "Trước–sau",
              "back": "Thứ tự thời gian, chưa chắc nhân–quả.",
              "hint": "Bi đứng gần"
            },
            {
              "id": "c4",
              "front": "Giải thích khác",
              "back": "Còn cách hiểu khác không?",
              "hint": "Gió mạnh"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Ai/điều làm cây nghiêng trong chuyện?",
              "choices": [
                "Bi",
                "Gió lớn",
                "Bánh mì",
                "Bảng lớp"
              ],
              "answer": 1,
              "feedbackCorrect": "Cô chỉ gió.",
              "feedbackWrong": "Không phải Bi.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Trước–sau khác nhân–quả vì?",
              "choices": [
                "Giống nhau",
                "Có thể chỉ trùng thời điểm",
                "Luôn sai",
                "Do màu"
              ],
              "answer": 1,
              "feedbackCorrect": "Trùng lúc ≠ gây ra.",
              "feedbackWrong": "Cần nối lý do.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Mưa rồi đường ướt — mũi tên đúng?",
              "choices": [
                "Đường ướt → mưa",
                "Mưa → đường ướt",
                "Không liên quan",
                "Do xe"
              ],
              "answer": 1,
              "feedbackCorrect": "Mưa làm ướt.",
              "feedbackWrong": "Thứ tự nhân quả.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn đổ lỗi người đứng gần sự cố — em hỏi?",
              "choices": [
                "Ai xấu hơn",
                "Có bằng chứng nối không",
                "Ai đến trước",
                "Ai khóc"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần nối nhân quả.",
              "feedbackWrong": "Đến trước chưa đủ.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Điểm thấp vì “không may” hay vì thiếu ngủ và ôn lệch?",
          "story": "Tuấn thi Toán thấp và bảo do ghế ngồi xấu. Chị xem sổ: tối trước chơi game tới khuya, sáng ngủ gật. Tuấn cũng ôn lệch chương — nhiều câu đúng phần đã học. Chị giúp tách: nguyên nhân chính (ngủ + ôn) và yếu tố phụ (ồn). Tuấn thử tuần sau: ngủ sớm hơn, ôn đúng mục — điểm khá hơn. Lớp học về “nhiều nguyên nhân”: một kết quả có thể có vài nguyên nhân. Tuấn không phủ nhận ghế ồn, nhưng không lấy đó làm lý do duy nhất. Thầy khen vì Tuấn kiểm bằng thay đổi hành vi rồi xem kết quả. Tuấn viết nhật ký nhân–quả cho việc nhà: quên hộp bút → thiếu đồ kiểm tra.",
          "explain": [
            "Một kết quả có thể có nhiều nguyên nhân.",
            "Tách nguyên nhân chính và yếu tố phụ.",
            "Kiểm bằng cách thay đổi một yếu tố rồi quan sát.",
            "Đổ lỗi một thứ tiện lợi thường bỏ sót nguyên nhân thật."
          ],
          "examples": [
            "Ngủ muộn → mệt → dễ sai bài.",
            "Ôn lệch → đúng phần đã học, sai phần bỏ.",
            "Ồn phòng thi có thể ảnh hưởng nhẹ, hiếm khi là tất cả."
          ],
          "watchOut": [
            "Hay chọn một lý do “đỡ xấu hổ” thay vì lý do chính.",
            "Hay nghĩ chỉ có một nguyên nhân duy nhất."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Tuấn đổ lỗi ghế. Dữ kiện sổ tay cho thấy?",
              "choices": [
                "Ghế chắc chắn",
                "Ngủ muộn và ôn lệch quan trọng hơn",
                "Không liên quan",
                "Do chị"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhìn nhiều nguyên nhân.",
              "feedbackWrong": "Ghế là phụ."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Thay đổi ngủ/ôn rồi điểm khá hơn giúp kiểm nhân quả.",
              "answer": true,
              "feedbackCorrect": "Đúng — kiểm bằng hành động.",
              "feedbackWrong": "Đó là thử nghiệm nhỏ."
            }
          ],
          "idea": "Tìm vài nguyên nhân, xếp mức ảnh hưởng, rồi kiểm bằng thay đổi nhỏ.",
          "tryToday": "Chọn một kết quả tuần này; liệt kê 3 nguyên nhân có thể và cách kiểm một cái.",
          "cards": [
            {
              "id": "c1",
              "front": "Nhiều nguyên nhân",
              "back": "Một kết quả ← vài yếu tố.",
              "hint": "Ngủ + ôn"
            },
            {
              "id": "c2",
              "front": "Chính / phụ",
              "back": "Mức ảnh hưởng khác nhau.",
              "hint": "Ồn nhẹ"
            },
            {
              "id": "c3",
              "front": "Kiểm bằng đổi",
              "back": "Đổi một yếu tố, xem kết quả.",
              "hint": "Ngủ sớm"
            },
            {
              "id": "c4",
              "front": "Lý do tiện",
              "back": "Đổ lỗi dễ nói, có thể lệch.",
              "hint": "Ghế xấu"
            },
            {
              "id": "c5",
              "front": "Nhật ký",
              "back": "Ghi chuỗi việc → hậu quả.",
              "hint": "Hộp bút"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nguyên nhân chính Tuấn tìm ra?",
              "choices": [
                "Màu ghế",
                "Ngủ muộn và ôn lệch",
                "Bạn cùng bàn",
                "Bút hết mực"
              ],
              "answer": 1,
              "feedbackCorrect": "Sổ tay chỉ ra.",
              "feedbackWrong": "Ghế là phụ.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao “nhiều nguyên nhân” hữu ích?",
              "choices": [
                "Cho phức tạp",
                "Tránh bỏ sót yếu tố thật",
                "Để đổ lỗi nhiều người",
                "Cho dài bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Thấy đủ yếu tố.",
              "feedbackWrong": "Không phải để đổ lỗi.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Cách Tuấn kiểm giả thuyết?",
              "choices": [
                "Đổ lỗi thêm",
                "Đổi ngủ/ôn rồi xem điểm",
                "Nghỉ học",
                "Xóa sổ"
              ],
              "answer": 1,
              "feedbackCorrect": "Thử nghiệm nhỏ.",
              "feedbackWrong": "Đổi hành vi.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn chỉ đổ lỗi wifi khi bài chậm — em đề nghị?",
              "choices": [
                "Đồng ý hết",
                "Liệt kê thêm nguyên nhân và kiểm từng cái",
                "Tắt máy",
                "Đổi môn"
              ],
              "answer": 1,
              "feedbackCorrect": "Wifi có thể chỉ một phần.",
              "feedbackWrong": "Kiểm từng yếu tố.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Tương quan không phải nhân quả — và bẫy “vì sau đó nên do đó”.",
          "story": "Nhóm tranh biện đọc bài: “Ăn kem tăng thì đuối nước tăng”. An chỉ ra cả hai tăng vào mùa hè — nắng nóng là yếu tố chung. Thầy giới thiệu: hai việc cùng tăng chưa chứng minh cái này gây cái kia. Nhóm tìm ví dụ: điểm cao và giày mới cùng lúc — không chứng minh giày gây điểm. Họ học lỗi “sau đó nên do đó”: việc B sau A không đủ kết luận A gây B. An đề xuất kiểm: tìm trường hợp kem tăng mà đuối nước không, hoặc ngược. Bài tập: phân tích tin “game gây điểm kém” — cần tách thời gian học, ngủ, chọn lọc. Nhóm viết tiêu chí: có cơ chế? có yếu tố thứ ba? có thử đối chứng không? An nhận ra ngôn ngữ tuyệt đối (“luôn”, “chắc chắn gây”) thường quá mạnh. Báo cáo nhóm kết luận thận trọng: cần thêm bằng chứng cơ chế, không chỉ biểu đồ.",
          "explain": [
            "Tương quan: hai việc cùng biến đổi.",
            "Nhân quả cần cơ chế hoặc bằng chứng mạnh hơn tương quan.",
            "Yếu tố thứ ba có thể gây cả hai.",
            "“Sau đó nên do đó” là lỗi logic phổ biến."
          ],
          "examples": [
            "Kem và đuối nước cùng tăng mùa hè.",
            "Giày mới và điểm cao trùng thời điểm.",
            "Tin “game → điểm kém” cần tách biến khác."
          ],
          "watchOut": [
            "Hay kết luận nhân quả chỉ vì biểu đồ cùng hướng.",
            "Hay dùng chữ “gây ra” khi mới thấy cùng lúc."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Kem ↑ và đuối nước ↑. Kết luận đúng nhất?",
              "choices": [
                "Kem gây đuối nước",
                "Có thể có yếu tố chung (mùa hè)",
                "Đuối nước gây kem",
                "Cấm kem"
              ],
              "answer": 1,
              "feedbackCorrect": "Yếu tố thứ ba plausible.",
              "feedbackWrong": "Tương quan ≠ nhân quả."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Việc B xảy ra sau A đủ chứng minh A gây B.",
              "answer": false,
              "feedbackCorrect": "Ổn — đó là lỗi sau đó→do đó.",
              "feedbackWrong": "Cần cơ chế/bằng chứng thêm."
            }
          ],
          "idea": "Thấy cùng tăng/cùng lúc mới là manh mối — chưa đủ kết luận “gây ra”.",
          "tryToday": "Đọc một headline có chữ “gây”; hỏi cơ chế và yếu tố thứ ba có thể là gì.",
          "cards": [
            {
              "id": "c1",
              "front": "Tương quan",
              "back": "Cùng biến đổi, chưa chắc nhân quả.",
              "hint": "Kem & đuối nước"
            },
            {
              "id": "c2",
              "front": "Yếu tố thứ ba",
              "back": "Gây cả hai phía.",
              "hint": "Mùa hè"
            },
            {
              "id": "c3",
              "front": "Sau đó→do đó",
              "back": "Lỗi lấy thứ tự làm nhân quả.",
              "hint": "Post hoc"
            },
            {
              "id": "c4",
              "front": "Cơ chế",
              "back": "Lời giải thích cách A làm ra B.",
              "hint": "Tiêu chí nhóm"
            },
            {
              "id": "c5",
              "front": "Ngôn ngữ mạnh",
              "back": "“Luôn gây” cần bằng chứng mạnh.",
              "hint": "Headline"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Tương quan nghĩa là?",
              "choices": [
                "Chắc chắn gây ra",
                "Cùng biến đổi",
                "Luôn sai",
                "Chỉ mùa đông"
              ],
              "answer": 1,
              "feedbackCorrect": "Cùng đổi ≠ gây.",
              "feedbackWrong": "Định nghĩa cơ bản.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Ví dụ yếu tố thứ ba trong chuyện kem?",
              "choices": [
                "Muỗng",
                "Mùa hè/nắng nóng",
                "Biển mặn",
                "Quảng cáo"
              ],
              "answer": 1,
              "feedbackCorrect": "Nắng làm cả hai tăng.",
              "feedbackWrong": "Yếu tố chung.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Cách An đề xuất kiểm?",
              "choices": [
                "Cấm mọi biểu đồ",
                "Tìm trường hợp tách hai biến",
                "Xóa số liệu",
                "Vote"
              ],
              "answer": 1,
              "feedbackCorrect": "Tách biến để thử.",
              "feedbackWrong": "Đối chứng tư duy.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Headline “game gây điểm kém” — câu hỏi tốt?",
              "choices": [
                "Game nào đẹp",
                "Còn ngủ/học/chọn mẫu không",
                "Giá máy",
                "Màu áo"
              ],
              "answer": 1,
              "feedbackCorrect": "Tách biến nhiễu.",
              "feedbackWrong": "Cần cơ chế và đối chứng.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Lỗi “sau đó nên do đó” là?",
              "choices": [
                "Toán sai",
                "Lấy thứ tự thời gian làm nhân quả",
                "Vẽ xấu",
                "Ngữ pháp"
              ],
              "answer": 1,
              "feedbackCorrect": "Thứ tự ≠ gây ra.",
              "feedbackWrong": "Tên lỗi phổ biến.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "u4",
      "title": "Sắp xếp sự việc theo trình tự",
      "goal": "Xếp các bước đúng thứ tự để câu chuyện và kế hoạch có nghĩa.",
      "difficulty": 2,
      "durationMin": 10,
      "byLevel": {
        "1": {
          "hook": "Làm bánh: đổ bột trước hay bật lò trước?",
          "story": "Bé My giúp mẹ làm bánh quy. My muốn cho vào lò ngay khi chưa trộn bột. Mẹ cười: cần thứ tự — chuẩn bị, trộn, tạo hình, rồi mới nướng. My xếp thẻ việc theo hàng: rửa tay → lấy bột → trộn → nặn → nướng. Một lần My quên rửa tay — mẹ dừng và xếp lại thẻ. My thấy nếu đảo bước, bánh có thể sống hoặc cháy. Tối My kể lại các bước cho bố nghe đúng thứ tự. My hiểu trình tự giúp việc hoàn thành và an toàn hơn.",
          "explain": [
            "Trình tự là thứ tự các bước phải xảy ra.",
            "Một số bước phụ thuộc bước trước.",
            "Xếp thẻ hoặc đánh số giúp khỏi quên.",
            "Đảo bước có thể làm hỏng kết quả."
          ],
          "examples": [
            "Rửa tay trước khi nặn bột.",
            "Mang giày rồi mới ra sân.",
            "Đọc đề trước khi làm bài."
          ],
          "watchOut": [
            "Hay làm bước “vui” trước dù chưa sẵn sàng.",
            "Hay bỏ bước chuẩn bị vì muốn nhanh."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Xếp đúng làm bánh quy:",
              "items": [
                "Nướng",
                "Trộn bột",
                "Rửa tay",
                "Nặn hình"
              ],
              "correctOrder": [
                2,
                1,
                3,
                0
              ],
              "feedbackCorrect": "Rửa → trộn → nặn → nướng.",
              "feedbackWrong": "Nướng cuối cùng."
            }
          ],
          "idea": "Việc có bước phụ thuộc nhau — xếp đúng thứ tự trước khi làm.",
          "tryToday": "Chọn một việc nhỏ (pha sữa, xếp cặp) và viết 4 bước có số.",
          "cards": [
            {
              "id": "c1",
              "front": "Trình tự",
              "back": "Thứ tự các bước.",
              "hint": "1-2-3"
            },
            {
              "id": "c2",
              "front": "Phụ thuộc",
              "back": "Bước sau cần bước trước.",
              "hint": "Trộn trước nướng"
            },
            {
              "id": "c3",
              "front": "Thẻ bước",
              "back": "Công cụ xếp thứ tự.",
              "hint": "My xếp thẻ"
            },
            {
              "id": "c4",
              "front": "Đảo bước",
              "back": "Có thể làm hỏng kết quả.",
              "hint": "Bột sống"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Bước nào trước khi nướng?",
              "choices": [
                "Ăn bánh",
                "Trộn và nặn",
                "Tắt đèn",
                "Ngủ"
              ],
              "answer": 1,
              "feedbackCorrect": "Chuẩn bị bột trước.",
              "feedbackWrong": "Nướng cuối.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao rửa tay đứng đầu?",
              "choices": [
                "Cho vui",
                "An toàn/sạch trước khi đụng bột",
                "Mẹ thích",
                "Cho dài"
              ],
              "answer": 1,
              "feedbackCorrect": "Chuẩn bị vệ sinh.",
              "feedbackWrong": "Phụ thuộc trước.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Đọc đề trước khi làm bài giống?",
              "choices": [
                "Nướng trước trộn",
                "Chuẩn bị trước hành động chính",
                "Bỏ đề",
                "Đoán"
              ],
              "answer": 1,
              "feedbackCorrect": "Thứ tự hợp lý.",
              "feedbackWrong": "Hiểu trước khi làm.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn muốn nướng ngay — em nói?",
              "choices": [
                "OK",
                "Còn thiếu bước trộn/nặn",
                "Tắt lò",
                "Giấu bột"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhắc phụ thuộc.",
              "feedbackWrong": "Chưa sẵn sàng.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Kế hoạch thuyết trình: nghiên cứu → dàn ý → slide → luyện — không ngược.",
          "story": "Nhóm Địa lý phải thuyết trình tuần sau. Kiên mở PowerPoint trống và trang trí màu trước khi có nội dung. Trang nhắc: cần câu hỏi nghiên cứu và dàn ý trước khi thiết kế. Họ xếp lại: chọn chủ đề → tìm nguồn → dàn ý → slide → luyện nói. Khi đảo, nhóm mất giờ chỉnh màu rồi phải xóa vì dàn ý đổi. Đồng hồ đếm ngược buộc họ giữ trình tự chặt. Buổi diễn tập lộ chỗ thiếu dẫn chứng — họ chèn lại đúng bước nguồn. Thầy nhận xét trình tự rõ làm bài ổn định hơn lần trước. Kiên ghi checklist có số thứ tự dán trong sổ nhóm.",
          "explain": [
            "Kế hoạch học cũng có phụ thuộc bước.",
            "Làm bước bề mặt sớm dễ phải làm lại.",
            "Checklist có số giúp nhóm đồng bộ.",
            "Chèn kiểm tra giữa chừng (diễn tập) để bắt lỗi trình tự."
          ],
          "examples": [
            "Đọc nguồn trước khi viết kết luận.",
            "Luyện nói sau khi có dàn ý ổn.",
            "Đặt lịch phòng sau khi biết ngày nộp."
          ],
          "watchOut": [
            "Hay trang trí trước vì “thấy tiến độ”.",
            "Hay bỏ bước nguồn vì tưởng đã biết."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Xếp quy trình thuyết trình nhóm:",
              "items": [
                "Luyện nói",
                "Trang trí slide",
                "Dàn ý",
                "Tìm nguồn"
              ],
              "correctOrder": [
                3,
                2,
                1,
                0
              ],
              "feedbackCorrect": "Nguồn → dàn ý → slide → luyện.",
              "feedbackWrong": "Trang trí không đứng đầu."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Trang trí slide trước dàn ý thường gây làm lại.",
              "answer": true,
              "feedbackCorrect": "Đúng — nhóm Kiên trải qua.",
              "feedbackWrong": "Nội dung quyết định hình thức."
            }
          ],
          "idea": "Trong làm việc nhóm, trình tự đúng tiết kiệm thời gian hơn làm “thấy có việc”.",
          "tryToday": "Viết checklist 5 bước cho một bài tập tuần này và đánh số phụ thuộc.",
          "cards": [
            {
              "id": "c1",
              "front": "Checklist",
              "back": "Danh sách bước có thứ tự.",
              "hint": "Sổ nhóm"
            },
            {
              "id": "c2",
              "front": "Bề mặt sớm",
              "back": "Làm hình thức trước nội dung — rủi ro.",
              "hint": "Màu slide"
            },
            {
              "id": "c3",
              "front": "Diễn tập",
              "back": "Kiểm giữa chừng.",
              "hint": "Lộ thiếu chứng"
            },
            {
              "id": "c4",
              "front": "Phụ thuộc",
              "back": "Dàn ý sau nguồn.",
              "hint": "Nguồn→ý"
            },
            {
              "id": "c5",
              "front": "Làm lại",
              "back": "Hậu quả của đảo bước.",
              "hint": "Xóa slide"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Bước nào nên trước slide?",
              "choices": [
                "Luyện mic",
                "Dàn ý/nguồn",
                "In poster",
                "Chọn font"
              ],
              "answer": 1,
              "feedbackCorrect": "Nội dung trước hình.",
              "feedbackWrong": "Kiên học được.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao trang trí sớm gây mất giờ?",
              "choices": [
                "Màu xấu",
                "Dàn ý đổi khiến phải sửa hình",
                "Máy chậm",
                "Hết mực"
              ],
              "answer": 1,
              "feedbackCorrect": "Phụ thuộc nội dung.",
              "feedbackWrong": "Làm lại.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Chèn diễn tập giúp gì?",
              "choices": [
                "Kéo dài",
                "Bắt chỗ thiếu trước ngày thật",
                "Đẹp hơn",
                "Bỏ nguồn"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm giữa.",
              "feedbackWrong": "Sửa kịp.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhóm muốn “làm gì cũng được miễn bận” — em đề xuất?",
              "choices": [
                "OK",
                "Bám checklist có số",
                "Xóa việc",
                "Chỉ trang trí"
              ],
              "answer": 1,
              "feedbackCorrect": "Trình tự rõ.",
              "feedbackWrong": "Không phải bận suông.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Timeline sự kiện và lập luận: thứ tự sai làm méo nguyên nhân.",
          "story": "Trong môn Lịch sử, nhóm dựng timeline biểu tình và thay đổi luật. Một thành viên đặt “luật đổi” trước “biểu tình” vì nhớ nhầm năm. Khi sửa năm, mũi tên nhân quả phải đảo — bài luận đổi kết luận. Giáo viên nhấn: trình tự thời gian là xương sống của giải thích nhân quả lịch sử. Nhóm học cách đánh dấu nguồn cho mỗi mốc (sách nào, trang nào). Họ phát hiện tin mạng đảo thứ tự để buộc tội một phía. Tiêu chí mới: trước khi kết luận “A gây B”, xác minh A đứng trước B. Nếu đồng thời, nói “cùng giai đoạn”, không ép nhân quả. Bài nộp cuối có timeline có chú thích nguồn — được khen minh bạch. Nhóm áp dụng sang tranh luận đời thường: ai nhắn trước, ai phản hồi.",
          "explain": [
            "Thứ tự thời gian ràng buộc giả thuyết nhân quả.",
            "Nhầm mốc làm đảo lập luận.",
            "Nguồn cho từng mốc giúp kiểm lại.",
            "Đồng thời ≠ cái này gây cái kia."
          ],
          "examples": [
            "Tin đảo thứ tự để đổ lỗi.",
            "Chat: ai gửi tin trước khi cãi.",
            "Thí nghiệm: thao tác trước đo kết quả."
          ],
          "watchOut": [
            "Hay nhớ mốc theo cảm xúc thay vì nguồn.",
            "Hay kết luận nhân quả khi hai việc cùng lúc."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Timeline đặt luật trước biểu tình (sai năm). Hệ quả?",
              "choices": [
                "Không sao",
                "Lập luận nhân quả có thể đảo sai",
                "Đẹp hơn",
                "Thêm màu"
              ],
              "answer": 1,
              "feedbackCorrect": "Thứ tự sai → kết luận méo.",
              "feedbackWrong": "Năm quyết định mũi tên."
            },
            {
              "type": "ordering",
              "id": "p2",
              "prompt": "Xếp bước kiểm một claim nhân quả lịch sử:",
              "items": [
                "Kết luận A gây B",
                "Xác minh A trước B",
                "Gắn nguồn từng mốc",
                "Share ngay"
              ],
              "correctOrder": [
                2,
                1,
                0,
                3
              ],
              "feedbackCorrect": "Nguồn → thứ tự → mới kết luận.",
              "feedbackWrong": "Share sớm nguy hiểm."
            }
          ],
          "idea": "Trước khi nói A gây B, hãy chắc A đứng trước B — và có nguồn cho mốc.",
          "tryToday": "Chọn một tranh cãi nhỏ; dựng timeline 4 mốc và ghi nguồn từng mốc.",
          "cards": [
            {
              "id": "c1",
              "front": "Timeline",
              "back": "Trục thời gian các mốc.",
              "hint": "Năm sự kiện"
            },
            {
              "id": "c2",
              "front": "Mốc có nguồn",
              "back": "Mỗi điểm gắn tài liệu.",
              "hint": "Sách/trang"
            },
            {
              "id": "c3",
              "front": "Đảo thứ tự",
              "back": "Làm méo nhân quả.",
              "hint": "Luật/biểu tình"
            },
            {
              "id": "c4",
              "front": "Đồng thời",
              "back": "Cùng giai đoạn, chưa chắc gây.",
              "hint": "Cùng lúc"
            },
            {
              "id": "c5",
              "front": "Claim",
              "back": "Khẳng định cần kiểm thứ tự.",
              "hint": "A gây B"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Vì sao năm sai nguy hiểm?",
              "choices": [
                "Xấu số",
                "Đảo mũi tên nhân quả",
                "Khó nhớ",
                "Mất điểm trang trí"
              ],
              "answer": 1,
              "feedbackCorrect": "Thứ tự quyết định lập luận.",
              "feedbackWrong": "Timeline là xương sống.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Trước khi kết luận A gây B cần?",
              "choices": [
                "Màu timeline",
                "A đứng trước B (có kiểm)",
                "Nhiều like",
                "Font to"
              ],
              "answer": 1,
              "feedbackCorrect": "Thứ tự tối thiểu.",
              "feedbackWrong": "Điều kiện cần.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Phát hiện tin đảo thứ tự — việc nên làm?",
              "choices": [
                "Share tiếp",
                "Đối chiếu nguồn/mốc",
                "Cãi theo cảm xúc",
                "Xóa lịch sử"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm mốc.",
              "feedbackWrong": "Minh bạch.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Hai việc cùng giai đoạn — nói sao cho thận trọng?",
              "choices": [
                "Chắc A gây B",
                "Cùng giai đoạn, cần thêm bằng chứng",
                "B gây A chắc",
                "Bỏ qua"
              ],
              "answer": 1,
              "feedbackCorrect": "Không ép nhân quả.",
              "feedbackWrong": "Ngôn ngữ vừa phải.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Gắn nguồn từng mốc giúp?",
              "choices": [
                "Đẹp slide",
                "Người khác kiểm lại được",
                "Tăng volume",
                "Ẩn sai"
              ],
              "answer": 1,
              "feedbackCorrect": "Minh bạch.",
              "feedbackWrong": "Kiểm chứng.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "u5",
      "title": "Phân biệt sự thật và suy đoán",
      "goal": "Tách điều quan sát được khỏi điều mình đoán thêm.",
      "difficulty": 2,
      "durationMin": 11,
      "byLevel": {
        "1": {
          "hook": "Bạn ngồi im — có phải đang giận mình?",
          "story": "Bé Hoa thấy bạn Linh ngồi im ở góc sân. Hoa đoán Linh giận vì sáng Hoa không chia kẹo. Cô hỏi Hoa: em thấy gì, và em đoán gì — tách hai cột. Thấy: Linh ngồi, không nói, mắt nhìn xuống. Đoán: giận vì kẹo — chưa hỏi thì chưa chắc. Hoa lại gần hỏi; Linh nói đang mệt vì sốt nhẹ. Hoa hiểu suy đoán có thể sai nếu chưa kiểm. Hoa tập nói: “Mình thấy… Mình đoán… Có đúng không?”",
          "explain": [
            "Sự thật ở đây là điều quan sát/kiểm được.",
            "Suy đoán là ý mình thêm vào.",
            "Hỏi kiểm giúp sửa suy đoán.",
            "Nhầm đoán thành thật dễ làm tổn thương bạn."
          ],
          "examples": [
            "Thấy bạn im — chưa chắc đang giận.",
            "Nghe tiếng động — chưa chắc có trộm.",
            "Thấy điểm thấp — chưa chắc “lười cả năm”."
          ],
          "watchOut": [
            "Hay kể suy đoán như đã xảy ra.",
            "Hay xấu hổ không chịu hỏi kiểm."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Bạn ngồi im chắc chắn đang giận mình.",
              "answer": false,
              "feedbackCorrect": "Ổn — đó mới là đoán.",
              "feedbackWrong": "Cần hỏi hoặc thêm quan sát."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "Hoa nên nói thế nào?",
              "choices": [
                "Mày giận tao",
                "Mình thấy bạn im, đoán mệt/giận — có đúng không?",
                "Bỏ đi",
                "Kể cả lớp"
              ],
              "answer": 1,
              "feedbackCorrect": "Tách thấy/đoán và hỏi.",
              "feedbackWrong": "Buộc tội dễ sai."
            }
          ],
          "idea": "Tách “thấy” và “đoán”, rồi hỏi kiểm trước khi tin chắc.",
          "tryToday": "Hôm nay gặp một tình huống: viết 1 câu thấy, 1 câu đoán.",
          "cards": [
            {
              "id": "c1",
              "front": "Quan sát",
              "back": "Điều thấy/nghe được.",
              "hint": "Ngồi im"
            },
            {
              "id": "c2",
              "front": "Suy đoán",
              "back": "Ý mình thêm vào.",
              "hint": "Đang giận"
            },
            {
              "id": "c3",
              "front": "Hỏi kiểm",
              "back": "Xác nhận với người/sự việc.",
              "hint": "Có đúng không"
            },
            {
              "id": "c4",
              "front": "Nhầm lẫn",
              "back": "Kể đoán như thật.",
              "hint": "Vì kẹo"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Đâu là quan sát?",
              "choices": [
                "Linh giận",
                "Linh ngồi im nhìn xuống",
                "Linh thù Hoa",
                "Linh bỏ học"
              ],
              "answer": 1,
              "feedbackCorrect": "Chỉ mô tả thấy.",
              "feedbackWrong": "Giận là đoán.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao đoán “giận vì kẹo” sai?",
              "choices": [
                "Vì kẹo ngon",
                "Linh mệt sốt — nguyên nhân khác",
                "Cô bắt",
                "Do mưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm ra lý do khác.",
              "feedbackWrong": "Đoán lệch.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Câu nói an toàn hơn?",
              "choices": [
                "Mày sai",
                "Mình thấy… mình đoán… đúng không?",
                "Im đi",
                "Kể thầy phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Tách và hỏi.",
              "feedbackWrong": "Giọng thân thiện.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn kể “nó ghét mình” chỉ vì không trả lời tin — em?",
              "choices": [
                "Tin 100%",
                "Nhắc đó là đoán, cần hỏi",
                "Block",
                "Đăng story"
              ],
              "answer": 1,
              "feedbackCorrect": "Chưa đủ sự thật.",
              "feedbackWrong": "Hỏi kiểm.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Tin nhóm chat: đâu là tin đã kiểm, đâu là suy diễn?",
          "story": "Nhóm lớp lan tin “cô phạt cả lớp vì một bạn”. Phúc tách tin nhắn: phần nào ai thấy, phần nào ai đoán. Chỉ có hai bạn ở lại muộn — chưa đủ kết luận cả lớp bị phạt. Phúc hỏi lớp trưởng; được biết chỉ nhắc việc nộp bài. Nhóm học gắn nhãn: Quan sát / Suy diễn / Tin đồn. Phúc không forward tin chưa gắn nguồn quan sát. Buổi sinh hoạt, cô khen cách hỏi lại thay vì share nóng. Phúc áp dụng vào bài văn: không viết đoán như chứng cứ. Checklist: ai nói? thấy gì? suy gì? đã hỏi chưa?",
          "explain": [
            "Tin nhóm dễ trộn quan sát và suy diễn.",
            "Mẫu nhỏ không đủ kết luận lớn.",
            "Gắn nhãn giúp chậm lại trước khi share.",
            "Hỏi nguồn gần sự việc nhất."
          ],
          "examples": [
            "Hai bạn ở lại ≠ cả lớp bị phạt.",
            "“Nghe nói” cần tìm người chứng kiến.",
            "Bài văn: tách chứng cứ và ý kiến."
          ],
          "watchOut": [
            "Hay forward vì “có vẻ đúng”.",
            "Hay dùng mẫu nhỏ để kết luận lớn."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Tin chat: cả lớp bị phạt. Việc tốt nhất?",
              "choices": [
                "Share tiếp",
                "Hỏi người gần sự việc / lớp trưởng",
                "Thêm đoán",
                "Cãi nhau"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm gần nguồn.",
              "feedbackWrong": "Đừng khuếch đại."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Hai bạn ở lại muộn đủ chứng minh cả lớp bị phạt.",
              "answer": false,
              "feedbackCorrect": "Ổn — mẫu nhỏ.",
              "feedbackWrong": "Kết luận lớn cần thêm."
            }
          ],
          "idea": "Trước khi share: gắn nhãn quan sát / suy diễn / tin đồn và hỏi nguồn.",
          "tryToday": "Lấy một tin nhắn nhóm (không nhạy cảm); gắn 3 nhãn cho từng câu.",
          "cards": [
            {
              "id": "c1",
              "front": "Suy diễn",
              "back": "Kéo dài từ ít dữ kiện.",
              "hint": "Cả lớp phạt"
            },
            {
              "id": "c2",
              "front": "Tin đồn",
              "back": "Nghe lại, chưa rõ nguồn.",
              "hint": "Nghe nói"
            },
            {
              "id": "c3",
              "front": "Mẫu nhỏ",
              "back": "Ít trường hợp, kết luận lớn — rủi ro.",
              "hint": "Hai bạn"
            },
            {
              "id": "c4",
              "front": "Nguồn gần",
              "back": "Người chứng kiến/sự việc.",
              "hint": "Lớp trưởng"
            },
            {
              "id": "c5",
              "front": "Forward",
              "back": "Chia sẻ tiếp — cần kiểm trước.",
              "hint": "Không vội"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Nhãn nào cho “nghe nói cô phạt”?",
              "choices": [
                "Quan sát chắc",
                "Tin đồn/suy diễn cần kiểm",
                "Định luật",
                "Điểm 10"
              ],
              "answer": 1,
              "feedbackCorrect": "Chưa nguồn rõ.",
              "feedbackWrong": "Cần hỏi.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao mẫu hai bạn yếu?",
              "choices": [
                "Bạn xấu",
                "Không đại diện cả lớp",
                "Cô thích",
                "Chat chậm"
              ],
              "answer": 1,
              "feedbackCorrect": "Mẫu nhỏ.",
              "feedbackWrong": "Kết luận lớn rủi ro.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Checklist Phúc gồm?",
              "choices": [
                "Chỉ like",
                "Ai nói, thấy gì, suy gì, hỏi chưa",
                "Đổi avatar",
                "Xóa nhóm"
              ],
              "answer": 1,
              "feedbackCorrect": "Bốn câu hỏi.",
              "feedbackWrong": "Chậm lại.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn muốn forward tin nóng — em nhắc?",
              "choices": [
                "Nhanh lên",
                "Gắn nhãn và kiểm nguồn đã chưa",
                "Thêm emoji",
                "Tag cả trường"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm trước share.",
              "feedbackWrong": "Trách nhiệm.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Báo cáo và ý kiến: dấu hiệu ngôn ngữ và tiêu chuẩn chứng cứ.",
          "story": "Câu lạc bộ báo chí trường phân tích hai đoạn văn về sân vận động mới. Đoạn A: số liệu ngân sách, ngày khởi công, trích dẫn biên bản. Đoạn B: “chắc chắn lãng phí”, “ai cũng biết”, không dẫn nguồn. Họ lập bảng: khẳng định nào kiểm được, khẳng định nào là đánh giá. Từ tuyệt đối và không nguồn là tín hiệu suy đoán/ý kiến mạnh. Nhóm tập viết lại đoạn B thành ý kiến có điều kiện: “theo mình… vì…”. Giáo viên nhấn: ý kiến hợp lệ khi gắn lý do và phạm vi, không giả làm sự thật. Áp dụng phản biện: yêu cầu operationalize — đo bằng gì? Một bạn thừa nhận đã share đoạn B vì đồng cảm, không vì chứng cứ. Chuẩn nhóm: tách fact-checkable claims trước khi tranh luận giá trị.",
          "explain": [
            "Sự thật kiểm được bằng quan sát/ghi chép/nguồn.",
            "Ý kiến/đánh giá cần lý do và phạm vi.",
            "Ngôn ngữ tuyệt đối thiếu nguồn là tín hiệu cảnh báo.",
            "Đồng cảm không thay chứng cứ khi khẳng định sự thật."
          ],
          "examples": [
            "Ngân sách có số vs “chắc lãng phí”.",
            "“Ai cũng biết” thường trống nguồn.",
            "Viết lại ý kiến có “theo mình… vì…”."
          ],
          "watchOut": [
            "Hay biến đánh giá thành “sự thật” để thắng tranh luận.",
            "Hay share vì đồng cảm rồi gọi là đã kiểm."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Đoạn “chắc chắn lãng phí, ai cũng biết” thiếu gì?",
              "choices": [
                "Emoji",
                "Nguồn/số liệu kiểm được",
                "Chữ in đậm",
                "Ảnh đẹp"
              ],
              "answer": 1,
              "feedbackCorrect": "Cần claim kiểm được.",
              "feedbackWrong": "Tuyệt đối + không nguồn."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Ý kiến hợp lệ nếu gắn lý do và phạm vi, không giả làm sự thật.",
              "answer": true,
              "feedbackCorrect": "Đúng — chuẩn nhóm.",
              "feedbackWrong": "Ý kiến ≠ cấm, nhưng phải rõ."
            }
          ],
          "idea": "Tách claim kiểm được và đánh giá; đừng giả đánh giá là sự thật đã kiểm.",
          "tryToday": "Chọn một post ngắn: gạch chân câu kiểm được và câu ý kiến.",
          "cards": [
            {
              "id": "c1",
              "front": "Claim kiểm được",
              "back": "Có thể xác minh bằng nguồn/đo.",
              "hint": "Ngày khởi công"
            },
            {
              "id": "c2",
              "front": "Đánh giá",
              "back": "Phán xét giá trị/ý kiến.",
              "hint": "Lãng phí"
            },
            {
              "id": "c3",
              "front": "Tuyệt đối",
              "back": "“Chắc chắn/ai cũng” — cảnh báo.",
              "hint": "Ai cũng biết"
            },
            {
              "id": "c4",
              "front": "Phạm vi",
              "back": "Nói rõ theo góc nhìn nào.",
              "hint": "Theo mình"
            },
            {
              "id": "c5",
              "front": "Operationalize",
              "back": "Đo bằng chỉ số gì?",
              "hint": "Tiêu chí"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Đâu gần sự thật kiểm được hơn?",
              "choices": [
                "Ai cũng biết xấu",
                "Ngày khởi công theo biên bản",
                "Chắc lãng phí",
                "Mình ghét"
              ],
              "answer": 1,
              "feedbackCorrect": "Có nguồn ngày.",
              "feedbackWrong": "Kiểm được.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "“Ai cũng biết” thường là?",
              "choices": [
                "Chứng cứ mạnh",
                "Tín hiệu thiếu nguồn",
                "Số liệu",
                "Biên bản"
              ],
              "answer": 1,
              "feedbackCorrect": "Trống nguồn.",
              "feedbackWrong": "Cảnh báo.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Viết lại ý kiến tốt hơn bằng?",
              "choices": [
                "Thêm chửi",
                "Theo mình… vì… + phạm vi",
                "Xóa hết",
                "Viết HOA"
              ],
              "answer": 1,
              "feedbackCorrect": "Rõ lý do.",
              "feedbackWrong": "Không giả sự thật.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn share vì đồng cảm rồi gọi là đã fact-check — sai vì?",
              "choices": [
                "Đồng cảm xấu",
                "Đồng cảm ≠ đã kiểm chứng cứ",
                "Share nhanh tốt",
                "Cần thêm hashtag"
              ],
              "answer": 1,
              "feedbackCorrect": "Tách cảm xúc và kiểm.",
              "feedbackWrong": "Trách nhiệm.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Operationalize nghĩa gần?",
              "choices": [
                "Đo claim bằng chỉ số/tiêu chí rõ",
                "Nói to",
                "Đổi font",
                "Tắt comment"
              ],
              "answer": 1,
              "feedbackCorrect": "Làm đo được.",
              "feedbackWrong": "Tiêu chuẩn chứng cứ.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "u6",
      "title": "Đưa ra kết luận từ bằng chứng",
      "goal": "Chỉ kết luận trong phạm vi bằng chứng đang có; nói rõ mức chắc.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Ba dấu chân ướt — kết luận thế nào cho vừa phải?",
          "story": "Sáng mưa, mẹ thấy dấu chân ướt từ cửa vào bếp. Bé Tí đoán “có trộm” và sợ. Bố chỉ bằng chứng: dấu chân nhỏ, có dù đứng ở cửa, áo mưa của Tí ướt. Kết luận vừa: Tí đi vào khi mưa — khớp bằng chứng hơn là trộm. Tí học nói mức chắc: “có lẽ”, “chắc chắn”, “chưa đủ”. Họ kiểm thêm: hỏi Tí — đúng là Tí quên lau chân. Tí thấy kết luận lớn cần bằng chứng lớn. Tí vẽ thang: manh mối → kết luận nhỏ → kiểm thêm.",
          "explain": [
            "Kết luận nên khớp với những bằng chứng đang có trước mặt.",
            "Dùng từ mức chắc: có lẽ, khá chắc, hoặc chưa đủ để tin.",
            "Kết luận lớn như “có trộm” cần bằng chứng mạnh hơn vài dấu chân.",
            "Hỏi thêm người liên quan là một cách kiểm kết luận nhanh."
          ],
          "examples": [
            "Áo mưa ướt + dấu chân nhỏ → trẻ vào nhà trời mưa.",
            "Một tiếng động ≠ chắc có ma.",
            "Một điểm thấp ≠ “học kém cả năm”."
          ],
          "watchOut": [
            "Hay nhảy tới kết luận đáng sợ nhất.",
            "Hay quên dùng từ “có lẽ”."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Bằng chứng: dấu chân nhỏ, áo mưa Tí ướt. Kết luận tốt?",
              "choices": [
                "Chắc có trộm",
                "Có lẽ Tí vào khi mưa — cần hỏi thêm",
                "Ma",
                "Hàng xóm chắc chắn"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp bằng chứng + mức vừa.",
              "feedbackWrong": "Trộm quá lớn so với chứng."
            }
          ],
          "idea": "Kết luận vừa với bằng chứng; dùng từ mức chắc và kiểm thêm.",
          "tryToday": "Tìm 2 manh mối ở nhà và nói một kết luận “có lẽ…”.",
          "cards": [
            {
              "id": "c1",
              "front": "Bằng chứng",
              "back": "Dấu hiệu quan sát được.",
              "hint": "Dấu chân"
            },
            {
              "id": "c2",
              "front": "Kết luận vừa",
              "back": "Không lớn hơn chứng.",
              "hint": "Tí vào nhà"
            },
            {
              "id": "c3",
              "front": "Mức chắc",
              "back": "Có lẽ / khá chắc / chưa đủ.",
              "hint": "Có lẽ"
            },
            {
              "id": "c4",
              "front": "Kiểm thêm",
              "back": "Hỏi hoặc tìm manh mối mới.",
              "hint": "Hỏi Tí"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Bằng chứng nào trong chuyện?",
              "choices": [
                "Ma",
                "Dấu chân ướt và áo mưa",
                "Tin đồn",
                "Phim"
              ],
              "answer": 1,
              "feedbackCorrect": "Quan sát được.",
              "feedbackWrong": "Không phải ma.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao “trộm” yếu?",
              "choices": [
                "Đáng sợ",
                "Lớn hơn những gì chứng hỗ trợ",
                "Bố thích",
                "Do mưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Kết luận quá đà.",
              "feedbackWrong": "Cần chứng mạnh hơn.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Từ nào thể hiện thận trọng?",
              "choices": [
                "Chắc chắn tuyệt đối",
                "Có lẽ",
                "Luôn luôn",
                "Không bao giờ sai"
              ],
              "answer": 1,
              "feedbackCorrect": "Mức chắc vừa.",
              "feedbackWrong": "Có lẽ.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn kết luận “hỏng hết” từ một lỗi nhỏ — em?",
              "choices": [
                "Đồng ý",
                "Nhắc kết luận đang lớn hơn chứng",
                "Cười",
                "Giấu lỗi"
              ],
              "answer": 1,
              "feedbackCorrect": "Phạm vi chứng.",
              "feedbackWrong": "Vừa phải.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Bài khoa học: từ số liệu đến câu kết — không phóng đại.",
          "story": "Nhóm đo độ nảy của bóng trên 3 mặt sàn, mỗi sàn 5 lần. Số liệu: gỗ cao hơn gạch một chút; thảm thấp rõ. Minh muốn viết “gỗ luôn tốt nhất mọi nơi”. Lan nhắc: mới 3 sàn trong lớp, chưa thử ngoài trời hay bóng khác. Họ viết: “Trong thí nghiệm này, trên 3 sàn đã thử, bóng nảy cao hơn trên gỗ so với thảm.” Thầy chấm cao phần giới hạn: nói rõ chưa khái quát mọi sàn thế giới. Nhóm thêm biểu đồ và ghi số lần thử. Minh học: kết luận khoa học mang điều kiện của bằng chứng. Khi trình bày, họ trả lời “chưa biết” với câu hỏi ngoài phạm vi đo.",
          "explain": [
            "Kết luận khoa học gắn điều kiện thí nghiệm.",
            "Không khái quát vượt mẫu đã đo.",
            "Ghi số lần thử và giới hạn.",
            "“Chưa biết” là câu trả lời hợp lệ ngoài phạm vi."
          ],
          "examples": [
            "3 sàn lớp ≠ mọi sàn thế giới.",
            "5 lần thử mỗi sàn — nêu rõ.",
            "Viết câu kết có cụm “trong thí nghiệm này”."
          ],
          "watchOut": [
            "Hay viết “luôn/mọi nơi” cho câu nghe mạnh.",
            "Hay xấu hổ nói “chưa biết”."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Đo 3 sàn đủ kết luận gỗ tốt nhất mọi nơi.",
              "answer": false,
              "feedbackCorrect": "Ổn — vượt mẫu.",
              "feedbackWrong": "Phạm vi hẹp."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "Câu kết tốt nhất?",
              "choices": [
                "Gỗ luôn tốt nhất",
                "Trong thí nghiệm này, trên 3 sàn thử, gỗ nảy cao hơn thảm",
                "Thảm vô dụng",
                "Không cần số"
              ],
              "answer": 1,
              "feedbackCorrect": "Có điều kiện và so sánh đúng.",
              "feedbackWrong": "Tránh tuyệt đối."
            }
          ],
          "idea": "Viết kết luận có điều kiện của bằng chứng; đừng phóng đại mẫu.",
          "tryToday": "Viết lại một câu tuyệt đối trong vở thành câu có phạm vi.",
          "cards": [
            {
              "id": "c1",
              "front": "Phạm vi",
              "back": "Giới hạn của dữ liệu.",
              "hint": "3 sàn lớp"
            },
            {
              "id": "c2",
              "front": "Mẫu",
              "back": "Những gì đã đo/thử.",
              "hint": "5 lần/sàn"
            },
            {
              "id": "c3",
              "front": "Khái quát",
              "back": "Kéo ra ngoài mẫu — rủi ro.",
              "hint": "Mọi nơi"
            },
            {
              "id": "c4",
              "front": "Giới hạn",
              "back": "Nói rõ chưa làm gì.",
              "hint": "Ngoài trời chưa thử"
            },
            {
              "id": "c5",
              "front": "Chưa biết",
              "back": "Ngoài phạm vi đo.",
              "hint": "Hợp lệ"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Lỗi Minh muốn viết là?",
              "choices": [
                "Thiếu màu",
                "Khái quát vượt mẫu",
                "Thiếu tên",
                "Font"
              ],
              "answer": 1,
              "feedbackCorrect": "“Mọi nơi” quá đà.",
              "feedbackWrong": "Phạm vi.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Cụm nào làm câu kết tốt hơn?",
              "choices": [
                "Luôn luôn",
                "Trong thí nghiệm này",
                "Chắc chắn tuyệt đối",
                "Ai cũng thấy"
              ],
              "answer": 1,
              "feedbackCorrect": "Gắn điều kiện.",
              "feedbackWrong": "Khoa học.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Hỏi ngoài 3 sàn đã đo — trả lời?",
              "choices": [
                "Bịa số",
                "Chưa biết / chưa đo",
                "Cãi",
                "Đổi đề"
              ],
              "answer": 1,
              "feedbackCorrect": "Trung thực phạm vi.",
              "feedbackWrong": "Chưa biết OK.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn sửa báo cáo thành “chứng minh mọi sàn” — em?",
              "choices": [
                "Hay",
                "Nhắc giảm khái quát đúng mẫu",
                "Xóa số liệu",
                "Thêm emoji"
              ],
              "answer": 1,
              "feedbackCorrect": "Giữ trung thực.",
              "feedbackWrong": "Đừng phóng đại.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Suy luận mạnh/yếu: sufficiency, alternative explanations, confidence.",
          "story": "Đội tranh biện nhận case: “Trường nên cấm điện thoại vì điểm trung bình giảm sau khi mang máy vào lớp”. Hải chỉ ra bằng chứng mới là tương quan theo thời gian — thiếu đối chứng. Có giải thích khác: chương trình khó hơn, ít ngủ, đổi cách chấm. Đội phân loại lập luận: bằng chứng đủ / gợi ý / không đủ. Họ tập nói confidence: “manh mối yếu”, “hỗ trợ một phần”, “chưa đủ chính sách”. Phía đối yêu cầu RCT hoặc ít nhất nhóm so sánh — đội thừa nhận chưa có. Hải đề xuất chính sách thử nghiệm hẹp thay vì cấm toàn trường ngay. Ban giám khảo khen vì tách claim chính sách khỏi độ mạnh dữ liệu. Sau trận, đội viết memo: cần dữ liệu nào để nâng mức chắc. Hải nhận ra kết luận trách nhiệm công gắn mức bằng chứng, không gắn cảm xúc bàn luận.",
          "explain": [
            "Bằng chứng có mức đủ khác nhau cho claim khác nhau.",
            "Luôn hỏi giải thích thay thế.",
            "Chính sách mạnh cần bằng chứng mạnh hơn manh mối.",
            "Nói rõ confidence và dữ liệu còn thiếu."
          ],
          "examples": [
            "Điểm giảm sau mang máy — tương quan thời gian.",
            "Giải thích khác: đề khó, ngủ ít.",
            "Thử nghiệm hẹp trước cấm rộng."
          ],
          "watchOut": [
            "Hay nhảy từ manh mối sang chính sách lớn.",
            "Hay bỏ qua alternative explanations."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Chỉ có “điểm giảm sau mang máy”. Claim phù hợp?",
              "choices": [
                "Cấm ngay toàn quốc",
                "Manh mối — chưa đủ để cấm toàn trường",
                "Chứng minh máy vô hại",
                "Xóa điểm"
              ],
              "answer": 1,
              "feedbackCorrect": "Độ mạnh chứng ↔ độ mạnh claim.",
              "feedbackWrong": "Chính sách lớn cần chứng mạnh."
            },
            {
              "type": "ordering",
              "id": "p2",
              "prompt": "Xếp bước đánh giá claim:",
              "items": [
                "Ra chính sách lớn",
                "Liệt kê giải thích khác",
                "Đánh giá đủ/thiếu chứng",
                "Thu thập thêm dữ liệu"
              ],
              "correctOrder": [
                1,
                2,
                3,
                0
              ],
              "feedbackCorrect": "Giải thích khác → đánh giá → dữ liệu → mới chính sách.",
              "feedbackWrong": "Chính sách không đứng đầu."
            }
          ],
          "idea": "Khớp độ mạnh kết luận với độ mạnh bằng chứng; nêu giải thích khác và dữ liệu thiếu.",
          "tryToday": "Chọn một đề xuất trường/lớp; viết claim, chứng hiện có, chứng còn thiếu.",
          "cards": [
            {
              "id": "c1",
              "front": "Đủ / gợi ý / thiếu",
              "back": "Mức bằng chứng cho claim.",
              "hint": "Phân loại"
            },
            {
              "id": "c2",
              "front": "Giải thích khác",
              "back": "Cách hiểu khác cùng dữ liệu.",
              "hint": "Đề khó"
            },
            {
              "id": "c3",
              "front": "Đối chứng",
              "back": "So sánh có/không yếu tố.",
              "hint": "Nhóm so"
            },
            {
              "id": "c4",
              "front": "Confidence",
              "back": "Mức chắc tuyên bố.",
              "hint": "Manh mối yếu"
            },
            {
              "id": "c5",
              "front": "Chính sách hẹp",
              "back": "Thử nhỏ trước quyết định lớn.",
              "hint": "Thử nghiệm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Điểm giảm sau mang máy chủ yếu là?",
              "choices": [
                "Nhân quả chắc",
                "Tương quan thời gian",
                "Định luật",
                "Bịa"
              ],
              "answer": 1,
              "feedbackCorrect": "Chưa đối chứng.",
              "feedbackWrong": "Tương quan.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao cần giải thích khác?",
              "choices": [
                "Cho dài",
                "Tránh kết luận sớm sai",
                "Để thua",
                "Cho vui"
              ],
              "answer": 1,
              "feedbackCorrect": "Kiểm độ vững.",
              "feedbackWrong": "Alternative explanations.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Claim chính sách toàn trường đòi hỏi?",
              "choices": [
                "Nhiều emoji",
                "Bằng chứng mạnh hơn manh mối",
                "Chỉ cảm xúc",
                "Vote ẩn danh thôi"
              ],
              "answer": 1,
              "feedbackCorrect": "Khớp độ mạnh.",
              "feedbackWrong": "Policy ↔ evidence.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Đối phương yêu cầu nhóm so sánh — ý?",
              "choices": [
                "Làm khó",
                "Muốn đối chứng tốt hơn",
                "Ghét máy",
                "Muốn trì hoãn vô lý"
              ],
              "answer": 1,
              "feedbackCorrect": "Tiêu chuẩn chứng cứ.",
              "feedbackWrong": "Hợp lý.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Memo “dữ liệu nào để nâng mức chắc” giúp?",
              "choices": [
                "Che yếu",
                "Hướng thu thập tiếp theo",
                "Xóa case",
                "Đổi chủ đề"
              ],
              "answer": 1,
              "feedbackCorrect": "Lộ trình bằng chứng.",
              "feedbackWrong": "Trách nhiệm.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "u7",
      "title": "Giải quyết vấn đề bằng nhiều cách",
      "goal": "Tạo nhiều phương án, so tiêu chí, rồi chọn và thử.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "Quên hộp bút — chỉ có một cách duy nhất?",
          "story": "Bé Long quên hộp bút ngày kiểm tra. Long muốn về nhà lấy — hết giờ. Cô gợi ý liệt kê cách: mượn bạn, dùng bút dự phòng lớp, viết chì rồi tô sau. Long chọn mượn bạn và cảm ơn; giờ kiểm tra kịp. Sau giờ, Long để bút dự phòng trong cặp. Long thấy nhiều cách giúp đỡ hoảng hơn một cách duy nhất. Ở nhà Long chơi “ba cách” với việc quên áo mưa. Mẹ khen vì Long không dừng ở “không làm được”.",
          "explain": [
            "Một vấn đề thường có nhiều cách xử lý, không chỉ một lối.",
            "Hãy liệt kê vài cách ra giấy trước khi chọn cách làm.",
            "Chọn cách vừa kịp thời gian vừa ổn với hoàn cảnh lúc đó.",
            "Sau khi xử lý xong, thêm bước phòng ngừa để lần sau đỡ kẹt."
          ],
          "examples": [
            "Mượn bạn / bút lớp / viết chì.",
            "Quên áo mưa: ở hiên, mượn, gọi mẹ.",
            "Hết pin máy tính bảng: sạc, giấy, hỏi thầy."
          ],
          "watchOut": [
            "Hay nghĩ chỉ có một cách rồi bỏ cuộc.",
            "Hay chọn cách chậm khi sắp hết giờ."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Quên bút, còn 2 phút vào phòng thi. Cách hợp lý?",
              "choices": [
                "Về nhà lấy",
                "Mượn bạn hoặc bút dự phòng lớp",
                "Bỏ thi",
                "Khóc đến hết giờ"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhanh và khả thi.",
              "feedbackWrong": "Về nhà không kịp."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Liệt kê vài cách trước khi chọn giúp đỡ hoảng.",
              "answer": true,
              "feedbackCorrect": "Đúng — Long làm vậy.",
              "feedbackWrong": "Nhiều án → bớt kẹt."
            }
          ],
          "idea": "Kẹt thì liệt kê vài cách, chọn cái kịp và ổn, rồi phòng ngừa lần sau.",
          "tryToday": "Chọn một việc quên thường gặp; viết 3 cách xử lý.",
          "cards": [
            {
              "id": "c1",
              "front": "Nhiều cách",
              "back": "Không chỉ một lối.",
              "hint": "3 ý"
            },
            {
              "id": "c2",
              "front": "Liệt kê",
              "back": "Viết ra trước khi chọn.",
              "hint": "Cô gợi ý"
            },
            {
              "id": "c3",
              "front": "Chọn kịp",
              "back": "Phù hợp thời gian.",
              "hint": "Mượn bạn"
            },
            {
              "id": "c4",
              "front": "Phòng ngừa",
              "back": "Giảm lần sau.",
              "hint": "Bút dự phòng"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Long chọn cách nào?",
              "choices": [
                "Về nhà",
                "Mượn bạn",
                "Bỏ cuộc",
                "Đợi mẹ"
              ],
              "answer": 1,
              "feedbackCorrect": "Kịp giờ.",
              "feedbackWrong": "Mượn bạn.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao về nhà kém?",
              "choices": [
                "Xa và hết giờ",
                "Nhà đẹp",
                "Mẹ cấm",
                "Trời nắng"
              ],
              "answer": 1,
              "feedbackCorrect": "Không kịp.",
              "feedbackWrong": "Tiêu chí thời gian.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Sau xử lý, Long làm gì?",
              "choices": [
                "Quên tiếp",
                "Để bút dự phòng",
                "Giấu cặp",
                "Đổ lỗi"
              ],
              "answer": 1,
              "feedbackCorrect": "Phòng ngừa.",
              "feedbackWrong": "Học từ sự cố.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn nói “chỉ có cách về nhà” — em?",
              "choices": [
                "Đồng ý",
                "Gợi ý liệt kê thêm cách nhanh",
                "Cười",
                "Bỏ"
              ],
              "answer": 1,
              "feedbackCorrect": "Mở phương án.",
              "feedbackWrong": "Nhiều cách.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Dự án nhóm trễ tiến độ — brainstorm rồi chấm điểm tiêu chí.",
          "story": "Nhóm làm poster môi trường còn 3 ngày, nội dung chưa xong. Mọi người muốn “làm xuyên đêm” là cách duy nhất. Điều phối viên mở bảng: giảm phạm vi, chia việc, xin gia hạn nửa ngày, dùng mẫu có sẵn. Họ chấm mỗi cách theo tiêu chí: kịp hạn, chất lượng tối thiểu, sức khỏe. Chọn: cắt bớt hiệu ứng, chia việc rõ, ngủ đủ — không xuyên đêm. Poster nộp đúng hạn, nội dung đủ ý chính. Nhóm họp ngắn: cách nào đã thử, cách nào giữ cho lần sau. Giáo viên khen vì có tiêu chí thay vì chỉ cố “gắng hơn”. Họ lưu template checklist cho dự án sau.",
          "explain": [
            "Brainstorm tách khỏi bước chọn.",
            "Tiêu chí giúp so phương án công bằng.",
            "Giảm phạm vi đôi khi tốt hơn tăng giờ mệt.",
            "Đánh giá lại sau khi làm."
          ],
          "examples": [
            "Cắt hiệu ứng thay vì thức đêm.",
            "Chia việc rõ theo thế mạnh.",
            "Xin gia hạn khi tiêu chí cho phép."
          ],
          "watchOut": [
            "Hay gắn với một cách “anh hùng” (thức đêm).",
            "Hay brainstorm rồi không chấm tiêu chí."
          ],
          "practice": [
            {
              "type": "ordering",
              "id": "p1",
              "prompt": "Xếp quy trình giải quyết:",
              "items": [
                "Chọn cách",
                "Brainstorm nhiều cách",
                "Chấm theo tiêu chí",
                "Làm xuyên đêm ngay"
              ],
              "correctOrder": [
                1,
                2,
                0,
                3
              ],
              "feedbackCorrect": "Brainstorm → tiêu chí → chọn; không nhảy thức đêm.",
              "feedbackWrong": "Thức đêm không phải bước đầu."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "Tiêu chí nào hợp nhóm sắp hết hạn?",
              "choices": [
                "Chỉ đẹp tuyệt đối",
                "Kịp hạn + đủ ý + sức khỏe",
                "Chỉ vui",
                "Chỉ một người làm"
              ],
              "answer": 1,
              "feedbackCorrect": "Ba tiêu chí cân bằng.",
              "feedbackWrong": "Đẹp tuyệt đối có thể làm trễ."
            }
          ],
          "idea": "Tách tạo ý và chọn ý; dùng tiêu chí kịp–đủ–khỏe thay vì chỉ “gắng hơn”.",
          "tryToday": "Với việc đang kẹt, viết 4 cách và chấm 1–5 theo 2 tiêu chí.",
          "cards": [
            {
              "id": "c1",
              "front": "Brainstorm",
              "back": "Tạo nhiều ý chưa phán xét.",
              "hint": "Bảng cách"
            },
            {
              "id": "c2",
              "front": "Tiêu chí",
              "back": "Thước đo để chọn.",
              "hint": "Kịp/đủ/khỏe"
            },
            {
              "id": "c3",
              "front": "Giảm phạm vi",
              "back": "Bớt phần phụ để kịp.",
              "hint": "Cắt hiệu ứng"
            },
            {
              "id": "c4",
              "front": "Đánh giá lại",
              "back": "Họp ngắn sau khi xong.",
              "hint": "Lần sau"
            },
            {
              "id": "c5",
              "front": "Cách anh hùng",
              "back": "Thức đêm — thường kém bền.",
              "hint": "Xuyên đêm"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Bước nào trước khi chọn?",
              "choices": [
                "Ngủ",
                "Brainstorm nhiều cách",
                "Nộp trống",
                "Đổ lỗi"
              ],
              "answer": 1,
              "feedbackCorrect": "Tạo án trước.",
              "feedbackWrong": "Brainstorm.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao thức đêm kém tiêu chí sức khỏe?",
              "choices": [
                "Vui",
                "Mệt làm giảm chất lượng bền",
                "Thầy thích",
                "Mất màu"
              ],
              "answer": 1,
              "feedbackCorrect": "Cân bằng tiêu chí.",
              "feedbackWrong": "Không bền.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Giảm phạm vi nghĩa là?",
              "choices": [
                "Bỏ hết",
                "Bớt phần phụ, giữ ý chính",
                "Thêm trang trí",
                "Đổi nhóm"
              ],
              "answer": 1,
              "feedbackCorrect": "Cắt phụ.",
              "feedbackWrong": "Đủ ý chính.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Nhóm chỉ hô “cố lên” — em đề xuất?",
              "choices": [
                "OK",
                "Mở bảng cách + chấm tiêu chí",
                "Tan",
                "Chỉ một người"
              ],
              "answer": 1,
              "feedbackCorrect": "Công cụ rõ.",
              "feedbackWrong": "Không chỉ khẩu hiệu.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Thiết kế giải pháp: constraints, trade-offs, thử nhỏ.",
          "story": "Câu lạc bộ kỹ thuật nhận bài: giảm rác căn tin trong ngân sách nhỏ. Họ liệt kê ràng buộc: tiền, thời gian tình nguyện, quy định nhà trường. Phương án: thêm thùng phân loại, chiến dịch truyền thông, đổi khay, phạt tiền. Ma trận trade-off: hiệu quả dự kiến × chi phí × rủi ro phản ứng. Phạt tiền điểm cao hiệu quả giấy nhưng rủi ro công bằng và phê duyệt thấp. Họ chọn thử nhỏ: 2 thùng + biển hướng dẫn 2 tuần, đo khối lượng. Sau thử, điều chỉnh vị trí thùng — rác lẫn giảm rõ ở khung giờ trưa. Báo cáo nhấn trade-off đã chấp nhận: chưa phủ toàn trường ngay. Ban nhà trường đồng ý mở rộng vì có số liệu thử. Nhóm rút ra: thử nhỏ biến tranh luận thành bằng chứng.",
          "explain": [
            "Ràng buộc làm rõ không gian giải pháp.",
            "Trade-off: được cái này mất/giảm cái khác.",
            "Thử nhỏ giảm rủi ro trước khi scale.",
            "Đo kết quả để quyết định mở rộng."
          ],
          "examples": [
            "Phạt tiền vs truyền thông — trade-off khác nhau.",
            "2 thùng thử trước toàn trường.",
            "Đo khối lượng rác lẫn."
          ],
          "watchOut": [
            "Hay chọn giải pháp “mạnh” bỏ qua ràng buộc phê duyệt.",
            "Hay tranh luận mãi không thử."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Ngân sách nhỏ, chưa chắc phê duyệt phạt. Hướng tốt?",
              "choices": [
                "Phạt ngay toàn trường",
                "Thử nhỏ thùng+biển và đo 2 tuần",
                "Bỏ cuộc",
                "Chỉ đăng status"
              ],
              "answer": 1,
              "feedbackCorrect": "Thử nhỏ khớp ràng buộc.",
              "feedbackWrong": "Phạt rủi ro cao."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "Trade-off nghĩa là mọi cách đều hoàn hảo không mất gì.",
              "answer": false,
              "feedbackCorrect": "Ổn — luôn có đánh đổi.",
              "feedbackWrong": "Cần nói rõ mất/giảm gì."
            }
          ],
          "idea": "Đặt ràng buộc, so trade-off, thử nhỏ có đo — rồi mới mở rộng.",
          "tryToday": "Chọn một vấn đề lớp; viết 3 ràng buộc, 3 cách, và một thử nhỏ.",
          "cards": [
            {
              "id": "c1",
              "front": "Ràng buộc",
              "back": "Giới hạn tiền/thời gian/luật.",
              "hint": "Ngân sách"
            },
            {
              "id": "c2",
              "front": "Trade-off",
              "back": "Được–mất khi chọn.",
              "hint": "Ma trận"
            },
            {
              "id": "c3",
              "front": "Thử nhỏ",
              "back": "Pilot có đo.",
              "hint": "2 thùng/2 tuần"
            },
            {
              "id": "c4",
              "front": "Scale",
              "back": "Mở rộng sau bằng chứng.",
              "hint": "Toàn trường"
            },
            {
              "id": "c5",
              "front": "Rủi ro",
              "back": "Phản ứng/phê duyệt thất bại.",
              "hint": "Phạt tiền"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Ví dụ ràng buộc trong chuyện?",
              "choices": [
                "Màu thùng",
                "Tiền và quy định trường",
                "Tên CLB",
                "Font biển"
              ],
              "answer": 1,
              "feedbackCorrect": "Giới hạn thật.",
              "feedbackWrong": "Constraints.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Vì sao phạt điểm cao rủi ro?",
              "choices": [
                "Rẻ",
                "Phê duyệt/công bằng khó",
                "Vui",
                "Dễ đo"
              ],
              "answer": 1,
              "feedbackCorrect": "Trade-off rủi ro.",
              "feedbackWrong": "Không chỉ hiệu quả giấy.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Thử nhỏ giúp gì?",
              "choices": [
                "Kéo dài mãi",
                "Có số liệu trước khi mở rộng",
                "Che lỗi",
                "Tránh đo"
              ],
              "answer": 1,
              "feedbackCorrect": "Bằng chứng.",
              "feedbackWrong": "Pilot.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Ban muốn làm lớn ngay không đo — em?",
              "choices": [
                "OK",
                "Đề xuất pilot có chỉ số",
                "Bỏ",
                "Phạt ngay"
              ],
              "answer": 1,
              "feedbackCorrect": "Giảm rủi ro.",
              "feedbackWrong": "Trade-off rõ.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Ma trận trade-off so những gì?",
              "choices": [
                "Chỉ màu",
                "Hiệu quả × chi phí × rủi ro",
                "Chỉ like",
                "Chỉ tốc độ gõ"
              ],
              "answer": 1,
              "feedbackCorrect": "Nhiều tiêu chí.",
              "feedbackWrong": "So phương án.",
              "kind": "understand"
            }
          ]
        }
      }
    },
    {
      "id": "u8",
      "title": "Nhận biết lỗi trong lập luận",
      "goal": "Nhận vài lỗi suy luận phổ biến và hỏi lại một cách tôn trọng.",
      "difficulty": 3,
      "durationMin": 12,
      "byLevel": {
        "1": {
          "hook": "“Bạn ấy xấu tính vì quên trả bút một lần” — có ổn?",
          "story": "Bé Na nghe bạn bảo Minh xấu tính vì quên trả bút. Na nhớ Minh từng giúp Na mang cặp. Cô dạy: một việc chưa đủ kết luận cả người. Đó là lỗi lấy ít việc nói cả tính cách. Na tập hỏi: “Còn chuyện khác về Minh không?” Nhóm kể thêm Minh hay chia đồ — bức tranh đủ hơn. Na không gọi bạn nói xấu; Na nhắc cần thêm ví dụ. Cô khen Na giữ lịch sự khi sửa lập luận.",
          "explain": [
            "Một ví dụ chưa đủ kết luận cả người.",
            "Hỏi thêm ví dụ làm bức tranh đủ hơn.",
            "Sửa ý, không tấn công người.",
            "Lỗi phổ biến: lấy ít nói nhiều."
          ],
          "examples": [
            "Quên bút một lần ≠ xấu tính.",
            "Điểm thấp một bài ≠ “không biết gì”.",
            "Hỏi thêm ví dụ trước khi chốt tính cách."
          ],
          "watchOut": [
            "Hay gắn nhãn người từ một việc.",
            "Hay sửa bằng cách chế giễu bạn."
          ],
          "practice": [
            {
              "type": "truefalse",
              "id": "p1",
              "prompt": "Một lần quên trả bút đủ kết luận xấu tính.",
              "answer": false,
              "feedbackCorrect": "Ổn — quá nhanh.",
              "feedbackWrong": "Cần thêm ví dụ."
            },
            {
              "type": "scenario",
              "id": "p2",
              "prompt": "Na nên nói gì?",
              "choices": [
                "Minh tệ",
                "Một việc chưa đủ — còn ví dụ khác không?",
                "Im và đồng ý",
                "Kể cô phạt"
              ],
              "answer": 1,
              "feedbackCorrect": "Hỏi thêm, lịch sự.",
              "feedbackWrong": "Không gắn nhãn vội."
            }
          ],
          "idea": "Ít ví dụ không đủ kết luận lớn về người; hỏi thêm và giữ lịch sự.",
          "tryToday": "Khi nghe gắn nhãn ai đó, hỏi thêm một ví dụ khác.",
          "cards": [
            {
              "id": "c1",
              "front": "Ít → nhiều",
              "back": "Lỗi lấy ít việc nói cả người.",
              "hint": "Quên bút"
            },
            {
              "id": "c2",
              "front": "Hỏi thêm",
              "back": "Xin ví dụ khác.",
              "hint": "Còn gì nữa"
            },
            {
              "id": "c3",
              "front": "Nhãn người",
              "back": "Gắn tính cách sớm — rủi ro.",
              "hint": "Xấu tính"
            },
            {
              "id": "c4",
              "front": "Lịch sự",
              "back": "Sửa ý, không công kích.",
              "hint": "Na hỏi"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Lỗi trong câu “xấu tính vì quên bút”?",
              "choices": [
                "Ngữ pháp",
                "Lấy một việc kết luận cả người",
                "Chữ xấu",
                "Do mưa"
              ],
              "answer": 1,
              "feedbackCorrect": "Ít → nhiều.",
              "feedbackWrong": "Overgeneralize.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Na làm gì đúng?",
              "choices": [
                "Chửi",
                "Hỏi thêm ví dụ",
                "Bỏ nhóm",
                "Giấu bút"
              ],
              "answer": 1,
              "feedbackCorrect": "Mở bức tranh.",
              "feedbackWrong": "Hỏi thêm.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Cách sửa lịch sự?",
              "choices": [
                "Mày ngu",
                "Một việc chưa đủ, kể thêm được không?",
                "Câm",
                "Đánh"
              ],
              "answer": 1,
              "feedbackCorrect": "Tôn trọng.",
              "feedbackWrong": "Sửa ý.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Bạn bảo ai đó “luôn ích kỷ” sau một lần — em?",
              "choices": [
                "Đúng",
                "Nhắc cần thêm ví dụ theo thời gian",
                "Share",
                "Tag"
              ],
              "answer": 1,
              "feedbackCorrect": "Tránh nhãn vội.",
              "feedbackWrong": "Ít chứng.",
              "kind": "scenario"
            }
          ]
        },
        "2": {
          "hook": "Tấn công người, lệch chủ đề, và “mọi người đều nói”.",
          "story": "Buổi tranh luận lớp về giờ chơi điện thoại. Một bạn nói: “Cậu phản đối vì cậu không có bạn” — lệch sang tấn công người. Bạn khác: “Chuyện này sang món ăn căng tin đã…” — lệch chủ đề. Một nhóm: “Mọi người đều biết thức khuya hại” — thiếu dẫn chứng cụ thể. Lớp học tên lỗi đơn giản: tấn công người, lệch đề, hô “mọi người”. Họ tập câu hỏi: “Bằng chứng cho ý này là gì?” và “Ta đang bàn điều gì?” Người bị tấn công được hỗ trợ quay lại lập luận giờ giấc–học tập. Giáo viên chấm điểm lập luận, không chấm “thắng miệng”. Học sinh ghi sổ ba lỗi và một câu hỏi sửa cho mỗi lỗi.",
          "explain": [
            "Tấn công người không trả lời nội dung.",
            "Lệch đề tránh câu hỏi đang bàn.",
            "“Mọi người” cần số liệu hoặc nguồn.",
            "Câu hỏi sửa giúp kéo về lập luận."
          ],
          "examples": [
            "“Cậu không có bạn” ≠ trả lời giờ chơi.",
            "Sang món ăn = lệch đề.",
            "Hỏi bằng chứng thay vì hô đa số."
          ],
          "watchOut": [
            "Hay cười theo tấn công người.",
            "Hay dùng “mọi người” để khỏi đưa chứng."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Bạn bị nói “không có bạn” khi đang bàn giờ máy. Việc tốt?",
              "choices": [
                "Cãi tư cách",
                "Nhắc đang bàn giờ máy + xin lập luận",
                "Im mãi",
                "Đổi chủ đề ăn"
              ],
              "answer": 1,
              "feedbackCorrect": "Kéo về đề.",
              "feedbackWrong": "Đừng theo tấn công."
            },
            {
              "type": "truefalse",
              "id": "p2",
              "prompt": "“Mọi người đều biết” luôn là bằng chứng đủ.",
              "answer": false,
              "feedbackCorrect": "Ổn — cần chứng cụ thể.",
              "feedbackWrong": "Đa số miệng ≠ chứng."
            }
          ],
          "idea": "Nhận tấn công người, lệch đề, hô đám đông — và kéo về bằng chứng + chủ đề.",
          "tryToday": "Xem một đoạn tranh luận (clip/lớp); gắn nhãn 1 lỗi và viết câu hỏi sửa.",
          "cards": [
            {
              "id": "c1",
              "front": "Tấn công người",
              "back": "Đánh tư cách thay vì ý.",
              "hint": "Không có bạn"
            },
            {
              "id": "c2",
              "front": "Lệch đề",
              "back": "Sang chuyện khác.",
              "hint": "Món ăn"
            },
            {
              "id": "c3",
              "front": "Hô mọi người",
              "back": "Thiếu nguồn/số.",
              "hint": "Ai cũng biết"
            },
            {
              "id": "c4",
              "front": "Câu hỏi sửa",
              "back": "Bằng chứng? Đang bàn gì?",
              "hint": "Hai câu"
            },
            {
              "id": "c5",
              "front": "Thắng miệng",
              "back": "Không phải tiêu chí logic.",
              "hint": "Chấm lập luận"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "“Cậu không có bạn” là lỗi?",
              "choices": [
                "Số học",
                "Tấn công người",
                "Toán",
                "Chính tả"
              ],
              "answer": 1,
              "feedbackCorrect": "Ad hominem kiểu đơn giản.",
              "feedbackWrong": "Không trả lời đề.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Lệch đề nhằm?",
              "choices": [
                "Làm rõ",
                "Tránh câu đang bàn",
                "Tăng chứng",
                "Giúp nghe"
              ],
              "answer": 1,
              "feedbackCorrect": "Tránh né.",
              "feedbackWrong": "Kéo về đề.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Câu hỏi tốt khi nghe “mọi người”?",
              "choices": [
                "Ai đẹp",
                "Bằng chứng/nguồn cụ thể?",
                "Ăn gì",
                "Máy gì"
              ],
              "answer": 1,
              "feedbackCorrect": "Xin chứng.",
              "feedbackWrong": "Sửa lỗi.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Lớp cười theo tấn công — em?",
              "choices": [
                "Cười theo",
                "Nhắc quay lại lập luận giờ máy",
                "Quay clip chế",
                "Bỏ phiếu im"
              ],
              "answer": 1,
              "feedbackCorrect": "Văn hóa tranh luận.",
              "feedbackWrong": "Tôn trọng.",
              "kind": "scenario"
            }
          ]
        },
        "3": {
          "hook": "Ngụy biện chọn lọc, giả lưỡng phân, và gánh nặng chứng minh.",
          "story": "Câu lạc bộ triết học tuổi teen phân tích bài opinion về đồng phục. Tác giả chỉ dẫn trường A thành công, bỏ trường B thất bại — chọn lọc bằng chứng. Câu “hoặc cấm tuyệt đối hoặc loạn” là giả lưỡng phân — còn tùy chọn giữa. Tác giả đòi người phản biện “chứng minh không có hại tuyệt đối” — đẩy gánh nặng chứng minh lệch. Nhóm lập bảng: lỗi / ví dụ / câu hỏi phản biện tôn trọng. Họ tập: yêu cầu mẫu đại diện hơn; nêu phương án thứ ba; hỏi ai phải chứng minh claim tích cực. Thầy nhấn: mục tiêu là làm rõ suy luận, không “bắt lỗi để thắng”. Một thành viên thừa nhận từng dùng giả lưỡng phân trong tranh luận gia đình. Bài viết lại của nhóm cân bằng hơn: nêu giới hạn dữ liệu và lựa chọn trung gian. Họ xuất bản guide một trang cho ban biên tập báo tường.",
          "explain": [
            "Chọn lọc bằng chứng làm lệch kết luận.",
            "Giả lưỡng phân bỏ phương án giữa.",
            "Ai đưa claim mạnh thường mang gánh nặng chứng minh.",
            "Phản biện nhằm làm rõ, không nhằm hạ nhục."
          ],
          "examples": [
            "Chỉ nêu trường thành công, giấu thất bại.",
            "“Cấm hết hoặc loạn” bỏ tùy chọn giữa.",
            "Đòi chứng minh “không có hại tuyệt đối” rất khó — lệch gánh."
          ],
          "watchOut": [
            "Hay “bắt lỗi” để thủ thắng thay vì tìm sự thật.",
            "Hay chấp nhận lưỡng phân vì nghe mạnh."
          ],
          "practice": [
            {
              "type": "scenario",
              "id": "p1",
              "prompt": "Bài chỉ dẫn trường thành công, giấu thất bại. Lỗi?",
              "choices": [
                "Chính tả",
                "Chọn lọc bằng chứng",
                "Font",
                "Thiếu emoji"
              ],
              "answer": 1,
              "feedbackCorrect": "Cherry-picking.",
              "feedbackWrong": "Mẫu lệch."
            },
            {
              "type": "ordering",
              "id": "p2",
              "prompt": "Xếp phản biện tôn trọng:",
              "items": [
                "Tấn công tác giả",
                "Chỉ ra bằng chứng thiếu",
                "Nêu phương án thứ ba",
                "Hạ nhục trên mạng"
              ],
              "correctOrder": [
                1,
                2,
                0,
                3
              ],
              "feedbackCorrect": "Thiếu chứng → phương án ba; không tấn công/hạ nhục.",
              "feedbackWrong": "Tấn công không giúp sự thật."
            }
          ],
          "idea": "Nhận chọn lọc chứng, giả hai lựa chọn, và gánh chứng minh lệch — phản biện để làm rõ.",
          "tryToday": "Phân tích một opinion ngắn: gắn ít nhất một lỗi và viết câu hỏi phản biện.",
          "cards": [
            {
              "id": "c1",
              "front": "Chọn lọc chứng",
              "back": "Chỉ lấy phần có lợi.",
              "hint": "Trường A"
            },
            {
              "id": "c2",
              "front": "Giả lưỡng phân",
              "back": "Ép hai cực, bỏ giữa.",
              "hint": "Cấm hoặc loạn"
            },
            {
              "id": "c3",
              "front": "Gánh chứng minh",
              "back": "Ai claim mạnh phải chứng.",
              "hint": "Không hại tuyệt đối"
            },
            {
              "id": "c4",
              "front": "Phương án ba",
              "back": "Lựa chọn trung gian.",
              "hint": "Tùy chọn giữa"
            },
            {
              "id": "c5",
              "front": "Phản biện rõ",
              "back": "Làm rõ suy luận, không hạ nhục.",
              "hint": "Guide"
            }
          ],
          "checks": [
            {
              "id": "q1",
              "prompt": "Chỉ nêu case thành công là?",
              "choices": [
                "Đủ mẫu",
                "Chọn lọc bằng chứng",
                "Định luật",
                "Trung lập"
              ],
              "answer": 1,
              "feedbackCorrect": "Cherry-pick.",
              "feedbackWrong": "Thiếu phía thất bại.",
              "kind": "recognize"
            },
            {
              "id": "q2",
              "prompt": "Giả lưỡng phân bỏ gì?",
              "choices": [
                "Chữ đẹp",
                "Phương án ở giữa",
                "Dấu chấm",
                "Tên bài"
              ],
              "answer": 1,
              "feedbackCorrect": "Còn lựa chọn khác.",
              "feedbackWrong": "Hai cực giả.",
              "kind": "understand"
            },
            {
              "id": "q3",
              "prompt": "Claim “không có hại tuyệt đối” khó chứng — ý?",
              "choices": [
                "Dễ",
                "Gánh chứng minh bị đẩy lệch",
                "Vô nghĩa luôn",
                "Chỉ ngữ pháp"
              ],
              "answer": 1,
              "feedbackCorrect": "Burden of proof.",
              "feedbackWrong": "Ai claim phải chứng.",
              "kind": "apply"
            },
            {
              "id": "q4",
              "prompt": "Mục tiêu bắt lỗi tốt nhất là?",
              "choices": [
                "Thắng miệng",
                "Làm rõ suy luận/sự thật",
                "Hạ nhục",
                "Đuổi người"
              ],
              "answer": 1,
              "feedbackCorrect": "Epistemic goal.",
              "feedbackWrong": "Tôn trọng.",
              "kind": "scenario"
            },
            {
              "id": "q5",
              "prompt": "Câu phản biện cho chọn lọc chứng?",
              "choices": [
                "Mày xấu",
                "Còn case thất bại/ngược không?",
                "Câm",
                "Like"
              ],
              "answer": 1,
              "feedbackCorrect": "Xin mẫu đủ hơn.",
              "feedbackWrong": "Tôn trọng.",
              "kind": "understand"
            }
          ]
        }
      }
    }
  ]
};
