# Chín tiêu chí và cách chấm

**Ký hiệu tầng**

| Tầng | Nghĩa | Được xếp mức |
|
## 3. Chín tiêu chí (100 điểm)

### A. Mục tiêu và luồng tác vụ (20)
- A1 [C] Hoàn thành được tác vụ chính, không ngõ cụt.
- A2 [T] Không có bước hoặc trường thừa.
- A3 [T] Hành động chính nhìn thấy được và dễ nhận ra.
- A4 [T] Luồng dài cho biết đang ở bước mấy, còn bao nhiêu.
- A5 [T] Lưu tiến độ, không mất dữ liệu khi quay lại hoặc bị ngắt.

### B. Khả dụng, theo 10 heuristic Nielsen (15)
- B1 [T] Hiển thị trạng thái hệ thống.
- B2 [T] Ngôn ngữ và logic khớp thế giới thực.
- B3 [T] Người dùng làm chủ: hoàn tác, huỷ, thoát.
- B4 [T] Nhất quán và theo chuẩn chung.
- B5 [T] Phòng lỗi; xác nhận hoặc cho hoàn tác với hành động phá huỷ.
- B6 [T] Nhận ra thay vì phải nhớ.
- B7 [T] Có lối tắt cho người dùng thạo.
- B8 [T] Tối giản, không có thành phần vô dụng.
- B9 [T] Giúp nhận biết và khắc phục lỗi.
- B10 [T] Trợ giúp đúng ngữ cảnh.

### C. Trợ năng, WCAG 2.2 AA (15)
- C1 [C] Tương phản chữ 4.5:1; chữ lớn (từ 18pt/24px, hoặc 14pt đậm ≈ 18.66px) 3:1.
- C2 [C] Tương phản viền điều khiển, biểu tượng có nghĩa, chỉ báo focus: 3:1.
- C3 [C] Không chỉ dùng màu để truyền thông tin.
- C4 [C] Làm được mọi thứ bằng bàn phím, không bị kẹt focus, thứ tự hợp lý.
- C5 [C] Focus nhìn thấy được (2.4.7) và không bị che hoàn toàn (2.4.11).
- C6 [C] Mọi điều khiển có tên, vai trò, trạng thái; ảnh có văn bản thay thế.
- C7 [C] Vùng bấm tối thiểu 24×24px (2.5.8). Ngoại lệ: đủ khoảng cách (vòng tròn 24px không chạm nhau), có điều khiển tương đương, liên kết trong câu, kích thước mặc định của trình duyệt, hoặc bắt buộc phải vậy.
- C8 [C] Phóng chữ 200% và reflow ở 320px không mất nội dung.
- C9 [C] Thông báo trạng thái được trình đọc màn hình đọc (4.1.3).
- C10 [C] Kéo thả có cách thay thế (2.5.7).
- C11 [C] Không bắt nhập lại thông tin đã nhập (3.3.7, mức A).
- C12 [C] Đăng nhập không đòi giải đố hay ghi nhớ; cho dán mật khẩu (3.3.8, mức AA).
- C13 [C] Video có phụ đề, gồm cả phụ đề trực tiếp (1.2.2, 1.2.4).
- C14 [C] Không nhấp nháy quá 3 lần mỗi giây.
- C15 [T] Tôn trọng thiết lập giảm chuyển động và chế độ tương phản cao.

> Danh sách này là các mục hay gặp, không phải toàn bộ WCAG. Muốn tuyên bố "đạt WCAG" phải kiểm đủ mọi tiêu chí A và AA.

### D. Thị giác (13)
- D1 [T] Mỗi màn hình có một điểm dẫn mắt.
- D2 [T] Thứ bậc chữ rõ; dòng đọc khoảng 45 đến 75 ký tự.
- D3 [T] Khoảng cách theo thang thống nhất; ngoài lớn hơn trong; mục liên quan đứng gần nhau.
- D4 [T] Dùng đúng design system hoặc token; cùng vai trò thì cùng kiểu.
- D5 [T] Nút phá huỷ dùng kiểu phá huỷ ở mọi nơi.
- D6 [T] Chế độ tối (nếu có) được thiết kế riêng và kiểm tra riêng.
- D7 [G] Tránh dấu hiệu AI slop (xem mục 5A).

### E. Cấu trúc và nội dung (12)
- E1 [T] Điều hướng dễ đoán, biết mình đang ở đâu.
- E2 [T] Dùng từ của người dùng, không dùng thuật ngữ nội bộ.
- E3 [T] Nút bắt đầu bằng động từ và nói rõ kết quả.
- E4 [C] Trường nhập có nhãn; không dùng placeholder thay nhãn.
- E5 [T] Thông báo lỗi: chuyện gì, vì sao, sửa thế nào. Không đổ lỗi cho người dùng.
- E6 [T] Màn rỗng: giải thích giá trị và gợi hành động. Phân biệt rỗng lần đầu, đã dọn hết, không có kết quả.
- E7 [T] Xác nhận xoá nêu rõ số lượng và hậu quả.
- E8 [T] Không còn chữ mẫu, dữ liệu giả, nút thử nghiệm.
- E9 [T] Một hành động giữ một tên suốt luồng (nút "Xuất bản" thì thông báo là "Đã xuất bản").

### F. Tương tác và trạng thái (10)
- F1 [T] Đủ trạng thái khi áp dụng được: default, hover, focus, active, disabled, loading, error, selected.
- F2 [T] Màn dữ liệu có: đang tải, rỗng, lỗi, thành công.
- F3 [T] Loading trông khác disabled.
- F4 [T] Phản hồi thao tác gần như tức thì (khoảng 0.1s); quá 1s cần chỉ báo; quá 10s cần tiến độ.
- F5 [C] Thông báo khớp sự thật (báo "đã tạo" thì phải thấy mục mới).
- F6 [T] Vùng cuộn ngang có dấu hiệu nhìn thấy được.
- F7 [T] Chuyển động có mục đích, không làm chậm thao tác.

### G. Responsive và nền tảng (5)
- G1 [T] Vùng chạm: iOS 44pt, Android 48dp.
- G2 [T] Theo quy ước nền tảng (Apple HIG, Material Design 3).
- G3 [C] Không chốt một hướng màn hình nếu không bắt buộc (1.3.4).

### H. Hiệu năng cảm nhận (5)
- H1 [T] Web: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (phân vị 75, dữ liệu người dùng thật). Đo phòng lab chỉ để tham khảo.
- H2 [T] App: mở nhanh, cuộn mượt, chạm có phản hồi ngay. (Chưa đặt ngưỡng số.)
- H3 [T] Giữ chỗ cho nội dung đang tải, không nhảy bố cục.

### I. Niềm tin và đạo đức (5)
- I1 [C] Không dark pattern: ép buộc, đếm ngược giả, phí ẩn, chọn sẵn.
- I2 [T] Huỷ dễ như đăng ký.
- I3 [T] Nói rõ thu thập gì, vì sao; xin quyền đúng lúc cần.


## 5. Mục bổ sung cho tiếng Việt (đề xuất mới)

- V1 [T] Dấu chồng tầng (ể, ỗ, ậ) không bị cắt hoặc chạm dòng trên, nhất là tiêu đề dòng sát.
- V2 [T] Font có đủ ký tự tiếng Việt, không lẫn font thay thế.
- V3 [T] Chữ dài không vỡ nút, tab, menu.
- V4 [T] Định dạng ngày, số, tiền đúng kiểu Việt Nam.
- V5 [T] Giọng văn và xưng hô nhất quán.

Nếu sản phẩm đa ngôn ngữ: chừa 30 đến 40% cho bản dịch dài hơn, và kiểm tra bố cục viết từ phải sang trái nếu có hỗ trợ.


## 6. Mức độ, điểm và kết luận

| Mức | Nghĩa |
|---|---|
| **P0** | Chặn tác vụ, mất tiền hoặc dữ liệu, loại trừ một nhóm người dùng |
| **P1** | Gây nhầm lẫn lớn, nhiều người bỏ cuộc |
| **P2** | Khó chịu nhưng vượt qua được |
| **P3** | Trau chuốt |

Mức dựa trên tác động × tần suất × khả năng tự khắc phục.

**Cách chấm mỗi tiêu chí (đề xuất):** lấy theo lỗi nặng nhất trong tiêu chí đó.

| Lỗi nặng nhất | Tỷ lệ điểm |
|---|---|
| Không có lỗi | 100% |
| Chỉ P2, P3 | 70% |
| Có P1 | 40% |
| Có P0 | 0% |

Tiêu chí không kiểm tra được thì loại khỏi tổng và quy đổi lại, ghi rõ trong báo cáo.

**Kết luận (đề xuất)**

| Kết luận | Điều kiện |
|---|---|
| **Phát hành** | Không có P0, P1 và điểm từ 80 |
| **Sửa rồi phát hành** | Không có P0, nhưng có P1 hoặc điểm dưới 80 |
| **Không đạt** | Có P0 |
