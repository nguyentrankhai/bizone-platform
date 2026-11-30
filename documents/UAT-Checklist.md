# Kịch bản nghiệm thu (UAT) — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Cách dùng** | Chạy trên staging với dữ liệu thử; ghi Đạt / Không đạt / Không áp dụng, người kiểm, ngày |
| **Lưu ý** | Mục có ⏳ cần credential / thiết bị thật. Giới hạn đã biết: [Known-Issues.md](Known-Issues.md) |

## A. Nền tảng

| Mã | Kịch bản | Kết quả mong đợi | KQ |
|---|---|---|---|
| A1 | Đăng nhập đúng / sai 5 lần | Vào được / khoá 15 phút | |
| A2 | Đăng xuất, bấm Back | Không xem lại được dữ liệu | |
| A3 | Nhân viên bán mở Kế toán | Bị từ chối quyền | |
| A4 | Người dùng tenant A không thấy dữ liệu tenant B | Tách hoàn toàn | |
| A5 | Mở `http://` | Chuyển `https://` | |
| A6 | Backup rồi restore test | Báo `success` | |

## B. BizOne

| Mã | Kịch bản | Kết quả mong đợi | KQ |
|---|---|---|---|
| B1 | Tạo sản phẩm, import Excel | Có trong danh sách, POS tìm được | |
| B2 | Nhập kho, xác nhận phiếu | Tồn tăng đúng | |
| B3 | Chuyển kho, kiểm kê | Tồn hai kho / chênh lệch đúng | |
| B4 | Mở ca, bán tiền mặt | Hoá đơn, trừ tồn, tiền thừa đúng | |
| B5 | Màn hình khách ghép PIN | Giỏ hiện cùng lúc | |
| B6 | Bán kết hợp 2 phương thức | Tổng khớp | |
| B7 | ⏳ QR / thẻ qua Payment Hub | POS báo đã thanh toán, chỉ gắn 1 hoá đơn | |
| B8 | Lưu tạm, tách, gộp đơn | Không mất dòng | |
| B9 | Trả hàng, đổi hàng | Tồn, tiền, điểm đúng | |
| B10 | Đặt trước, cọc, giao | Cọc được cấn trừ | |
| B11 | Mã giảm giá, flash sale, mua X tặng Y, combo | Giá đúng, đúng số suất | |
| B12 | Khoá ca, nộp tiền ca | Chênh lệch đúng, quỹ tăng một lần | |
| B13 | Khách tích điểm, lên hạng, ghi nợ, thu nợ | Số dư đúng, có phiếu thu | |
| B14 | Đơn nhập NCC, nhận một phần, thanh toán | Tồn, công nợ, quỹ đúng | |
| B15 | Phân ca, chấm công, hoa hồng | Số liệu đúng | |
| B16 | Phiếu thu / chi, huỷ phiếu | Quỹ khớp, có biến động đảo | |
| B17 | Báo cáo doanh thu so với hoá đơn | Khớp | |
| B18 | Xuất Excel, PDF | Tải được, tiếng Việt đúng | |
| B19 | Vai trò tuỳ chỉnh; người thường không tự nâng quyền | Đúng | |
| B20 | Nhân viên chi nhánh A | Không thấy dữ liệu chi nhánh B | |
| B21 | Thông báo, email, push ⏳ | Nhận được | |
| B22 | App điện thoại, tắt mạng | Xem được số liệu lần cuối | |
| B23 | ⏳ In hoá đơn máy in nhiệt | In đúng (không dấu) | |

## C. Website và sàn

| Mã | Kịch bản | Kết quả mong đợi | KQ |
|---|---|---|---|
| C1 | Đặt đơn COD khách vãng lai | Đơn về BizOne, trừ tồn | |
| C2 | ⏳ Đặt đơn trả online | Thanh toán xong → đã trả | |
| C3 | Không trả trước hạn | Đơn tự huỷ, trả tồn | |
| C4 | Đăng ký OTP ⏳, đăng nhập sai 5 lần | Tạo được / khoá 15 phút | |
| C5 | Hoàn thành đơn | Có hoá đơn online, doanh thu không gồm phí ship | |
| C6 | ⏳ Kết nối shop, đăng sản phẩm, đổi tồn | Sàn cập nhật ≤ 30 giây | |
| C7 | ⏳ Đơn sàn mới / huỷ | Về BizOne một lần, tồn đúng | |

## D. Payment Hub

| Mã | Kịch bản | Kết quả mong đợi | KQ |
|---|---|---|---|
| D1 | Thêm đối tác, test, kích hoạt | Chỉ kích hoạt khi test đạt; secret bị che | |
| D2 | ⏳ Giao dịch từng phương thức: thành công / huỷ / hết hạn | Trạng thái và webhook đúng | |
| D3 | ⏳ Khách tải lại trang `/pay` lúc IPN tới | Giao dịch vẫn `Success` (#182) | |
| D4 | ⏳ Đổi phương thức rồi trả ở link cũ | Có dấu vết trong nhật ký (#185) | |
| D5 | Gửi lại cùng `Idempotency-Key` | Không tạo trùng | |
| D6 | ⏳ Hoàn một phần hai lần, vượt số tiền | Cộng dồn đúng, vượt bị chặn | |
| D7 | Tắt Redis khi hoàn tiền | 503, không hoàn 2 lần (#183) | |
| D8 | Tắt endpoint webhook rồi bật lại | Gửi lại, chữ ký đúng, không trùng | |
| D9 | Tắt Redis lúc IPN, khởi động lại app | Webhook vẫn được gửi (#184) | |
| D10 | ⏳ Đối soát API và import sao kê | Dòng lệch đúng | |
| D11 | Tra soát kèm chứng từ, đóng | Email / webhook | |
| D12 | Báo cáo, xuất 3 định dạng | Số khớp | |
| D13 | `payhub-viewer` thử sửa | 403, có trong Audit | |
| D14 | Sửa / xoá dòng audit bằng SQL của app | DB từ chối | |
| D15 | Cài plugin ký lạ | Bị từ chối | |
| D16 | Tắt worker | Health `degraded`, bật lại webhook gửi bù | |
| D17 | Một đối tác lỗi | Định tuyến sang đối tác khác | |

## E. Phi chức năng

| Mã | Kịch bản | Kết quả mong đợi | KQ |
|---|---|---|---|
| E1 | Tải Payment Hub 500 đồng thời trên hạ tầng thật | P95 < 1 giây | |
| E2 | `pentest.mjs` trên staging | Đạt | |
| E3 | Diễn tập khôi phục từ off-site | ≤ 1 giờ | |
| E4 | Monitor ngoài báo động khi dừng app | Nhận cảnh báo ≤ 2 phút | |

## Xác nhận

| | Bên giao | Bên nhận |
|---|---|---|
| Họ tên | | |
| Ngày | | |
| Chữ ký | | |
