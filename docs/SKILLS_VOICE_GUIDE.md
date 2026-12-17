# Skills authoring guide — viết bài cho học sinh tiểu học

**Mục tiêu:** Một em lớp 2–3 đọc xong bài mức 1 (7–9 tuổi) có thể (1) kể lại chuyện, (2) nói ý chính bằng lời mình, (3) làm được một việc cụ thể ngay hôm nay.

Mỗi bài được **viết tay, đọc to lại**. Không dùng script ghép câu hay chèn tiền tố — đó là nguyên nhân bài cũ máy móc.

## Khung một bài (mỗi level)

| Trường | Vai trò sư phạm | Yêu cầu |
|---|---|---|
| `hook` | Câu hỏi mở | 1 câu hỏi gần đời em, chưa nêu khái niệm. |
| `story` | Cụ thể trước | **Một** nhân vật chính, **một** bối cảnh, **một** rắc rối, có diễn biến và cách giải quyết. 2–4 đoạn, ngăn bằng `\n\n`. Không nhảy sang chuyện khác giữa chừng. |
| `explain[]` | Mình làm mẫu (I do) | 4–5 ý, theo thứ tự: chỉ lại chi tiết trong truyện → gọi tên khái niệm và giải nghĩa → vì sao quan trọng → khi nào dùng. Mỗi ý 1–3 câu đầy đủ. Chỉ nhắc nhân vật **có trong story**. |
| `examples[]` | Cùng làm (We do) | Ví dụ 1 giải đủ bước ("Ví dụ mẫu: …"). Ví dụ 2 để em làm tiếp một bước ("Em thử: …?"). Tình huống mới, khác truyện. |
| `watchOut[]` | Lỗi hay gặp | 2–3 hiểu lầm thật của trẻ, mỗi câu nói rõ vì sao sai và nên làm gì. |
| `practice[]` | Em tự làm (You do) | 2–3 bài (truefalse / scenario / ordering / matching / pattern). Phản hồi là câu đầy đủ, giải thích **vì sao**. |
| `idea` | Ý mang đi | 1–2 câu, nói to được, không ký hiệu. |
| `tryToday` | Áp dụng | Việc ≤15 phút + ở đâu + làm với ai/đồ gì + dấu hiệu xong. |
| `cards[]` | Nhớ lâu | `front` là khái niệm ngắn; `back` = nghĩa bằng lời đơn giản + "Dùng khi …". `hint` gợi lại truyện. |
| `checks[]` | Kiểm tra | 4–5 câu: ít nhất 1 `recognize`, 1 `understand`, 1 `apply` hoặc `scenario`. Phương án sai phải hợp lý (không đáp án đùa). Phản hồi ≥ 1 câu đầy đủ. |

## Ba mức tuổi

| Mức | Tuổi | Truyện | Câu | Từ ngữ |
|---|---|---|---|---|
| 1 | 7–9 | Ở nhà / lớp, 6–10 câu | ngắn, 1 ý / câu (≲ 18 tiếng) | đời thường lớp 1–3; khái niệm mới giải nghĩa ngay |
| 2 | 10–12 | Trường, bạn bè, hoạt động nhóm, 8–12 câu | vừa | được dùng thuật ngữ cơ bản, có giải nghĩa |
| 3 | 13–16 | Dự án, mạng xã hội, quyết định thật, 8–14 câu | có thể dài hơn | thuật ngữ chuẩn + ví dụ phản biện; tiếng Anh chỉ khi kèm nghĩa tiếng Việt trong ngoặc |

Ba mức dạy **cùng một ý lõi**, chỉ khác độ sâu và bối cảnh. Nhân vật có thể khác nhau giữa các mức.

## Luật viết (lint sẽ bắt)

- Cấm tiền tố/câu mẫu: "Trong chuyện của", "Em thử nhớ:", "Em có thể thử lại bằng ví dụ…".
- Cấm ký hiệu thay chữ trong văn: `≠ → => >` và kiểu ghi chú "A: B.".
- Mức 1 không có từ tiếng Anh (output, data, prompt, share, react, hallucination…). Mức 2–3 nếu dùng phải giải nghĩa.
- Không lặp cùng một câu ở nhiều bài.
- Tên nhân vật trong `explain` / `watchOut` / `idea` phải xuất hiện trong `story` cùng level.
- Phản hồi (`feedbackCorrect` / `feedbackWrong`) ≥ 20 ký tự, là câu đầy đủ.
- Giữ nguyên mọi `id` có sẵn (unit / card / check / practice); số thẻ giữ nguyên.

## Nguồn tham khảo (chỉ lấy ý tưởng hoạt động, viết lời mới bằng tiếng Việt)

- Tiền bạc: CFPB *Money as You Grow*, FDIC *Money Smart for Young People*, Federal Reserve *Econ Lowdown*.
- Thời gian / kế hoạch: Harvard Center on the Developing Child (Executive Function activities), CASEL Self-Management, Plan–Do–Review.
- Logic: CS Unplugged (University of Canterbury), Bebras, Philosophy for Children.
- Phản biện / tin tức: Digital Inquiry Group *Civic Online Reasoning*, Google *Be Internet Awesome*.
- AI: AI4K12 *Five Big Ideas*, Be Internet Awesome AI Literacy Guide, UNICEF AI-for-children guidance.

Không dịch nguyên văn hay sao chép tài liệu nguồn. Ghi nguồn ý tưởng ở trường `attribution` của pack.

## Bài mẫu chuẩn — econ-basics / muon-nhieu-co-it / mức 1

**hook:** Nhà có bốn người mà tủ chỉ còn hai gói bánh. Em sẽ chia thế nào?

**story:**
> Chiều thứ Bảy, Ly mở tủ bếp và chỉ thấy hai gói bánh quy. Nhà Ly có bốn người, ai cũng đang đói.
>
> Em trai Ly reo lên: "Cho em một gói!" Ly cũng muốn giữ một gói cho riêng mình. Mẹ hỏi: "Hai gói bánh mà bốn người. Nếu hai chị em lấy hết thì bố mẹ ăn gì?"
>
> Ly im lặng. Ly nhận ra số người muốn ăn nhiều hơn số bánh đang có. Ly nghĩ một lúc rồi nói: "Mình bóc cả hai gói, chia đều cho bốn người nhé."
>
> Mỗi người được ít hơn mong muốn, nhưng ai cũng có phần và không ai giận. Tối đó Ly kể với bố: "Không phải lúc nào cũng đủ cho tất cả. Lúc ấy mình phải chọn cách chia."

**explain:**
1. Hai gói bánh là thứ nhà Ly đang có. Những thứ mình dùng để có điều mình muốn, như bánh, tiền, thời gian hay đồ chơi, được gọi là nguồn lực.
2. Nguồn lực thường có hạn, nghĩa là chỉ có một số lượng nhất định. Tủ nhà Ly chỉ có hai gói, bánh không tự mọc thêm.
3. Trong khi đó, cả bốn người đều muốn ăn. Khi điều mọi người muốn nhiều hơn thứ đang có, người ta gọi là khan hiếm, hay nói gọn là "muốn nhiều mà có ít".
4. Khan hiếm không có nghĩa là nghèo hay xấu. Nhà nào, người nào cũng gặp. Khi khan hiếm, mình cần chọn: dùng vào việc gì trước, chia cho ai, chia thế nào để mọi người thấy hợp lý.

**examples:**
- Ví dụ mẫu: Lớp có 30 bạn nhưng chỉ có 10 quả bóng. Thứ có hạn là bóng. Ai cũng muốn chơi. Cô chia lớp làm ba nhóm, mỗi nhóm chơi 10 phút, nên bạn nào cũng được chơi.
- Em thử: Tối nay em chỉ còn một tiếng trước giờ ngủ, mà em muốn xem phim, làm bài và đọc truyện. Thứ có hạn ở đây là gì? Em sẽ làm việc nào trước?

**watchOut:**
- Có hạn không có nghĩa là phải giành hết về mình. Giành trước làm người khác buồn, và lần sau họ cũng sẽ giành lại.
- Thứ gì ít cũng không có nghĩa là có người cố tình bất công. Nhiều khi chỉ là chưa đủ cho tất cả, và mọi người cần cùng bàn cách chia.

**idea:** Mình thường muốn nhiều hơn những gì đang có. Khi không đủ cho tất cả, mình cần chọn và chia cho hợp lý.

**tryToday:** Tối nay, em tìm trong nhà một thứ không đủ cho mọi người cùng lúc (cái điều khiển ti vi, chỗ ngồi gần quạt, đĩa hoa quả). Em nói cho bố mẹ nghe thứ đó là gì, ai cũng muốn nó, và cả nhà có thể chia thế nào. Xong khi cả nhà đồng ý một cách chia.

**practice (scenario):** "Điện thoại của em chỉ còn ít pin. Em cần gọi mẹ để báo về muộn, nhưng cũng muốn chơi nốt ván game. Em nên làm gì trước?" → đáp án "Gọi cho mẹ trước". `feedbackCorrect`: "Đúng rồi. Pin có hạn nên em dùng nó cho việc quan trọng nhất trước. Game có thể chơi sau khi sạc." `feedbackWrong`: "Pin có hạn. Nếu chơi game trước, có thể em sẽ hết pin trước khi kịp gọi mẹ."

**card:** front "Khan hiếm" · back "Khi điều mọi người muốn nhiều hơn thứ đang có. Dùng khi em thấy không đủ cho tất cả và cần chọn cách chia." · hint "Hai gói bánh, bốn người".
