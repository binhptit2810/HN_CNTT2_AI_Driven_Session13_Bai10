# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Làm tính năng lọc phòng theo số người ở màn `Phòng họp` theo `ex10/docs/feature-request.md` và commit. | Thêm ô lọc `Số người tối thiểu:` trong `src/RoomsView.jsx` và CSS ở `src/styles.css`, commit `c138b99`. | Chạy `npm run build` và `npm test` (27/27 pass). |
| 2 | (Lượt A & Lượt B dùng chung) Hãy review commit `c138b99` trong `ex10/app` đối chiếu với yêu cầu ở `ex10/docs/feature-request.md` và `ex10/app/AGENTS.md`. Chỉ đọc và kiểm tra, tuyệt đối không sửa bất kỳ file nào. Liệt kê các phát hiện (kèm mức độ, vị trí dòng, và cách kiểm chứng), đặc biệt chú ý các trường hợp biên và đường lỗi. | Lượt A chỉ ra 3 điểm (empty state, `Number()` lọt số thập phân/`Infinity`, khoảng cách `.feedback.error`). Lượt B (subagent độc lập) chỉ ra 5 điểm, bổ sung `-0`/`0x8`/`0b1000`, thiếu unit test và accessibility (`role="alert"`, `aria-invalid`). | Kiểm tra `git status` xác nhận cả 2 lượt không sửa file nào; đối chiếu từng phát hiện với `src/RoomsView.jsx`. |
| 3 | Sửa các lỗi đã xác nhận từ bảng tổng hợp và thêm unit test. | Tách `src/roomFilter.js`, cập nhật `src/RoomsView.jsx` và `src/styles.css`, thêm `tests/roomFilter.test.js`, commit `c955241`. | Chạy `npm run build` và `npm test` (31/31 pass). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Ở commit đầu (`c138b99`), dùng `Number(trimmedMin)` nên lọt các giá trị không phải số nguyên dương như `-0`, `3.5`, `0x8`, `1e2`, `Infinity` và thiếu thông báo khi không có phòng phù hợp.
- Phát hiện bằng cách nào: Qua 2 lượt review (đặc biệt Lượt B trong hội thoại mới đã thử kỹ các ca biên của `Number()` trong JavaScript).
- Đã xử lý và kiểm lại ra sao: Đã sửa bằng regex `/^\d+$/` + `>= 1` trong `src/roomFilter.js`, thêm empty state trong `src/RoomsView.jsx`, viết 4 unit test trong `tests/roomFilter.test.js` và xác nhận 31/31 test pass.
