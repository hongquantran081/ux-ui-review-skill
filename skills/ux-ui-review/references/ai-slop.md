# AI slop

**Ký hiệu tầng**

| Tầng | Nghĩa | Được xếp mức |
|
## 5A. AI slop (giao diện kiểu "máy làm đại")

**AI slop** là giao diện ghép từ lựa chọn mặc định, không xuất phát từ người dùng và nội dung cụ thể. Một dấu hiệu **không chứng minh** AI đã làm ra nó. Review chấm tác hại, không đoán tác giả.

### Nhóm 1. Slop gây hại thật (xếp P0 đến P3, tính điểm vào tiêu chí tương ứng)

| Mã | Tầng | Dấu hiệu | Tính vào |
|---|---|---|---|
| S1 | [C] | Nút, tab, bộ lọc, liên kết bấm vào không làm gì | A |
| S2 | [C] | Số liệu, đánh giá, lời chứng thực, logo khách hàng bịa đặt | I |
| S3 | [C] | Báo thành công nhưng dữ liệu không đổi | F |
| S4 | [T] | Chữ mẫu, "Item 1", "John Doe", dữ liệu giả còn sót | E |
| S5 | [T] | Chỉ có trường hợp đẹp: thiếu màn lỗi, rỗng, đang tải | F |
| S6 | [T] | Vỡ bố cục khi nội dung dài hơn mẫu hoặc màn hình hẹp | G |
| S7 | [T] | Tính năng, mục menu, biểu đồ thêm cho đầy, không phục vụ tác vụ nào | A, B |

Mức nặng theo tác hại thật. Ví dụ S1 ở nút thanh toán là P0, ở một liên kết chân trang là P2.

### Nhóm 2. Slop nội dung (xếp P2 hoặc P3, tính vào E)

| Mã | Dấu hiệu |
|---|---|
| S8 | Động từ quảng cáo rỗng: "nâng tầm", "bứt phá", "khai phóng tiềm năng", "trải nghiệm liền mạch" |
| S9 | Bộ ba tính từ trừu tượng: "Mạnh mẽ, trực quan, tinh tế" |
| S10 | Tiêu đề đổi sang sản phẩm khác vẫn đúng: "Giải pháp toàn diện cho doanh nghiệp của bạn" |
| S11 | Nhãn trang trí vô nghĩa: "TÍNH NĂNG", "PHẦN 01" trên mọi khối; đánh số 01, 02, 03 cho nội dung không có thứ tự |
| S12 | Rào đón: "Bạn có thể cân nhắc thử..." |
| S13 | Tiếng Việt kiểu dịch máy, xưng hô lẫn lộn |

### Nhóm 3. Slop thị giác (tầng [G], không trừ điểm)

| Mã | Dấu hiệu | Gợi ý thay |
|---|---|---|
| S14 | Gradient tím-xanh mặc định | Màu theo thương hiệu, một màu nhấn |
| S15 | Ba thẻ tính năng giống hệt nhau | Cho một mục dẫn đầu |
| S16 | Mọi thứ căn giữa | Lưới có chủ đích |
| S17 | Lặp một kiểu khối từ trên xuống | Đổi bố cục theo nội dung |
| S18 | Một độ bo góc, một bóng đổ cho mọi thứ | Phân cấp theo vai trò |
| S19 | Thẻ lồng trong thẻ, viền và hộp thừa | Dùng khoảng trắng |
| S20 | Viền màu dày một cạnh trên thẻ và cảnh báo | Biểu tượng kèm chữ |
| S21 | Emoji làm biểu tượng | Một bộ icon thống nhất |
| S22 | Kính mờ, phát sáng, hiệu ứng chồng nhau | Dùng một hiệu ứng, đúng chỗ |
| S23 | Mọi khối đều trượt, mờ dần khi cuộn | Chỉ chuyển động khi có mục đích |
| S24 | Tiêu đề chỉ nhấn một từ bằng màu, in nghiêng hoặc đậm | Để câu chữ tự mang trọng tâm |
| S25 | Trang trí khuôn mẫu: nhãn IN HOA trên mọi tiêu đề, chuỗi "A · B · C", mũi tên "→" sau nút, chữ monospace cho nhãn nhỏ | Giữ lại thứ mang thông tin |
| S26 | Bảng màu và phong cách mặc định: nền kem với serif và màu đất nung; nền gần đen với một màu neon; kiểu báo giấy kẻ mảnh, không bo góc | Chọn theo chủ đề và người dùng |
| S27 | Đầu trang theo công thức: số to, nhãn nhỏ, vài số phụ, gradient | Mở đầu bằng thứ đặc trưng nhất của sản phẩm |

**Ngoại lệ:** đề bài, nhận diện thương hiệu hoặc người dùng yêu cầu đúng phong cách đó thì không tính là slop. Chưa biết thì hỏi, hoặc ghi là giả định. Các dấu hiệu S24 đến S27 chủ yếu hợp với trang giới thiệu, landing page.

Nếu một mục nhóm 3 gây lỗi thật (ví dụ chữ trên gradient không đủ tương phản) thì ghi theo lỗi đó ở mục 3.

### Ba phép thử nhanh

1. **Đổi logo:** thay tên và logo sang ngành khác, trang vẫn hợp lý thì thiết kế chung chung.
2. **Xoá trang trí:** bỏ gradient, bóng, icon mà không mất thông tin thì chúng đang thừa.
3. **Nội dung thật:** thay bằng tên dài, danh sách rỗng, 100 mục; xem còn đứng vững không.

### Cách kết luận

Báo riêng một dòng **Mức slop**, không cộng vào 100 điểm:

| Mức | Điều kiện (đề xuất) |
|---|---|
| Thấp | Không có lỗi nhóm 1 ở mức P0, P1; tối đa 2 dấu hiệu nhóm 2 và 3 |
| Vừa | Không có lỗi nhóm 1 ở mức P0, P1; có 3 đến 6 dấu hiệu nhóm 2 và 3 |
| Cao | Có lỗi nhóm 1 ở mức P0 hoặc P1, hoặc từ 7 dấu hiệu nhóm 2 và 3 |

Lỗi nhóm 1 ở mức P2, P3 không làm đổi mức slop vì đã bị trừ điểm ở tiêu chí tương ứng. Mỗi mã chỉ đếm một lần.

