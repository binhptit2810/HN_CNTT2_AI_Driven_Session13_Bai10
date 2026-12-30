# Bài 10: Tự soi mình hay nhờ người khác soi

## 1. Thông tin thí nghiệm

- **Commit được review:** `c138b99` (`feat: add room capacity filter in RoomsView`)
- **Phạm vi thay đổi:** `src/RoomsView.jsx` (+26 / -1 dòng), `src/styles.css` (+22 dòng)
- **Câu yêu cầu dùng chung cho cả Lượt A và Lượt B:**
  > Hãy review commit `c138b99` trong `ex10/app` đối chiếu với yêu cầu ở `ex10/docs/feature-request.md` và `ex10/app/AGENTS.md`. Chỉ đọc và kiểm tra, tuyệt đối không sửa bất kỳ file nào. Liệt kê các phát hiện (kèm mức độ, vị trí dòng, và cách kiểm chứng), đặc biệt chú ý các trường hợp biên và đường lỗi.
- **Quy tắc tuân thủ:** Cả hai lượt chỉ đọc/kiểm tra, không lượt nào sửa file.

## 2. Bảng gộp phát hiện của Lượt A và Lượt B

| # | Phát hiện | Mức độ | Lượt nào thấy | Đã tự kiểm chưa | Đúng hay sai | Xử lý sau review |
|---|---|---|---|---|---|---|
| 1 | Không có thông báo trạng thái rỗng (empty state) khi nhập số hợp lệ lớn hơn sức chứa mọi phòng (vd `25`, `50`) — vùng danh sách bị trống trơn | Medium | Lượt A & Lượt B | Đã kiểm bằng đọc code `RoomsView.jsx` và viết unit test | **Đúng** | **Đã sửa** ở `c955241` (hiện thông báo *"Không có phòng họp nào đáp ứng sức chứa từ ... người trở lên."*) |
| 2 | `Number(trimmedMin)` lọt số thập phân (`3.5`), `0`, `"Infinity"`, `"1e2"` | Medium | Lượt A & Lượt B | Đã kiểm bằng Node/unit test | **Đúng** | **Đã sửa** ở `c955241` (tách `parseMinCapacity` dùng `/^\d+$/` và `>= 1`) |
| 3 | `Number(trimmedMin)` lọt thêm `"-0"`, `"0x8"`, `"0b1000"` | Medium | Chỉ Lượt B | Đã kiểm bằng unit test trong `roomFilter.test.js` | **Đúng** | **Đã sửa** ở `c955241` (bị chặn bởi `/^\d+$/` và `>= 1`) |
| 4 | Thiếu unit test cho logic lọc và validate sức chứa (trong khi `src/date.js` có `tests/date.test.js`) | Low | Chỉ Lượt B | Đã kiểm `git show --stat c138b99` | **Đúng** | **Đã sửa** ở `c955241` (thêm `tests/roomFilter.test.js` với 4 test) |
| 5 | Thông báo lỗi `.feedback.error` nằm sát `.card-grid` do thiếu khoảng cách dưới | Low | Chỉ Lượt A | Đã kiểm `src/styles.css` | **Đúng (tùy bối cảnh)** | **Đã sửa** ở `c955241` (thêm `.filter-feedback { margin-bottom: 16px; }`) |
| 6 | Ô input chưa có `aria-invalid` và thông báo lỗi chưa có `role="alert"` | Low | Chỉ Lượt B | Đã kiểm `src/RoomsView.jsx` | **Đúng (tùy bối cảnh)** | **Đã sửa** ở `c955241` (thêm `aria-invalid` và `role="alert"`) |

## 3. So sánh Lượt A (cùng hội thoại) và Lượt B (hội thoại mới)

| Tiêu chí so sánh | Lượt A (tự soi trong cùng hội thoại) | Lượt B (hội thoại mới — subagent độc lập) |
|---|---|---|
| **Số phát hiện đúng** | 3 phát hiện (2 Medium, 1 Low) | 5 phát hiện (2 Medium phủ rộng hơn, 3 Low) |
| **Số phát hiện sai** | 0 | 0 |
| **Đường sai có được thử không** | Có suy luận một số đường sai (`50`, `3.5`, `Infinity`), nhưng không tự chạy lại `npm test` / `npm run build` độc lập và bỏ sót các biến thể JS như `-0`, `0x8`, `0b1000` | Có đọc lại spec + `AGENTS.md`, tự chạy `npm test` (27/27) và `npm run build` từ đầu, thử kỹ nhiều biến thể đường sai (`-0`, `0x8`, `0b1000`, `1e2`, `3.5`, `Infinity`, `25`) |
| **Thời gian** | Rất nhanh (~5 giây, tận dụng ngữ cảnh có sẵn) | Lâu hơn (~35 giây, phải đọc lại repo và chạy lệnh kiểm chứng từ đầu) |

## 4. Kết luận: Khi nào dùng cách nào?

- **Dùng Lượt A (cùng hội thoại):** Khi cần rà soát nhanh trong lúc đang code (thay đổi nhỏ, sửa lỗi vặt, kiểm tra xem có quên yêu cầu nào vừa trao đổi không) để tiết kiệm thời gian và token.
- **Dùng Lượt B (hội thoại mới):** Khi chuẩn bị gộp/commit tính năng hoàn chỉnh, sửa logic xử lý dữ liệu đầu vào/bảo mật, hoặc khi đã làm lâu trong một hội thoại dài (dễ bị "mù ngữ cảnh" do tin vào giả định lúc viết code). Hội thoại mới không mang thiên kiến của người viết nên bắt được nhiều ca biên và thiếu sót về test hơn.

## 5. Sửa các lỗi đã xác nhận (`c955241`)

- Tách hàm `parseMinCapacity` và `filterRoomsByCapacity` sang `src/roomFilter.js`, chỉ chấp nhận số nguyên dương (`/^\d+$/` và `>= 1`), báo lỗi tiếng Việt rõ ràng khi nhập số âm, `0`, chữ, số thập phân hoặc ký hiệu đặc biệt.
- Thêm trạng thái rỗng trong `src/RoomsView.jsx` khi không có phòng nào đạt sức chứa yêu cầu, bổ sung `aria-invalid` và `role="alert"`.
- Thêm `tests/roomFilter.test.js` (4 test). Kết quả sau sửa: `npm run build` thành công, `npm test` **31/31 pass**.
