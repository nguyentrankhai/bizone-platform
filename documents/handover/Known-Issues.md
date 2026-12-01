# Vấn đề tồn đọng và giới hạn — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Chủ dự án, đơn vị tiếp nhận |
| **Nguồn** | `PROGRESS.md` (mục *Theo dõi vấn đề*, số `#…`), rà soát khi viết tài liệu bàn giao (mã `H-…`, `K-…`) |

Mức: **Cao** = phải xử lý trước khi chạy thật · **TB** = cần kế hoạch · **Thấp** = biết để tránh.
Cột *Kiểm*: **Chạy** = đã tái hiện · **Code** = xác nhận bằng đọc mã · **Rà** = phát hiện khi rà mã viết tài liệu, chưa kiểm lại lần hai.

## 1. Cài đặt và triển khai

| Mã | Mức | Vấn đề | Cách tạm / hướng xử lý | Kiểm |
|---|---|---|---|---|
| ~~H-01~~ | — | ✅ **Đã sửa 30/11/2026**: `prisma migrate deploy` lỗi trên DB trống ở cả 2 app vì thứ tự tên `10_` < `2_` (kéo theo service `migrate` của compose Payment Hub). Thư mục migration đã đệm số 0 (`0000_…`) | `npm run db:migrate` tự đổi tên dòng cũ trong `_prisma_migrations` trước khi áp. DB đang chạy chỉ cần chạy lệnh này, không gọi thẳng `npx prisma migrate deploy` (Installation-Guide §5.2) | Chạy |
| H-02 | Cao | Image Docker nhúng `NEXT_PUBLIC_*` mặc định (`localhost`) vì `.dockerignore` loại `.env*` và Dockerfile không có `ARG` | Build ngoài Docker, hoặc thêm `ARG`/`ENV` | Code |
| H-03 | Cao | Compose / image BizOne không có worker và realtime (#12); storefront không có Dockerfile (#129) | systemd | Code |
| H-04 | Cao | Keycloak chưa có bản production; realm có user dev; không SMTP nên "Quên mật khẩu" không gửi được email (#150) | Installation-Guide §4.2 | Code |
| H-05 | TB | `bizonedb`, `keycloakdb` chưa có lịch backup tự động | Operations-Guide §5.3 | Code |
| H-06 | TB | Không có health check / Sentry cho worker BizOne | Giám sát bằng systemd và hàng đợi | Code |
| H-07 | TB | Mật khẩu dev từng nằm trong `documents/technical/env.txt` và realm JSON: đã gỡ và xoay Keycloak dev 01/12/2026, lịch sử git đã viết lại 01/12/2026 nhưng bản clone / cache cũ vẫn có thể còn | Coi là đã lộ, đổi ở mọi nơi đang dùng | Code |
| ~~H-08~~ | — | ✅ **Đã sửa 01/12/2026**: mục "Cài đặt nhanh" của `README.md` là bản cũ (npm ở gốc repo, compose `mariadb redis minio`); "Express", "NextJS 14+" không đúng | Cài đầy đủ: Installation-Guide | Code |
| — | TB | Tạo tenant thủ công (#20); mọi tenant chung một merchant Payment Hub (#30) | Installation-Guide §15 | |
| — | TB | RPO 24 giờ, MariaDB chưa HA, uptime 99,9 % chưa đo (#178, #179) | Hạ tầng | |

## 2. Lỗi QA-6 (Payment Hub)

Rà soát 30/11/2026 tìm ra #182–#201 (gồm giao dịch đã trả bị về `Pending`, hoàn tiền 2 lần, mất webhook, restore xoá nhầm DB). **#182–#198 đã sửa** ở commit `09dfbf4`; theo `PROGRESS.md`, 260 test đạt và các lỗi tái hiện lại đều hết. **Không chạy production bằng commit cũ hơn `09dfbf4`.**

| # | Mức | Còn lại |
|---|---|---|
| 199–201 | Thấp | Nhóm lỗi nhỏ P7.1–P7.5, OpenAPI thiếu `/api/v1/health`, `.env.example` thiếu vài biến phụ — tuỳ chọn |
| 202 | Thấp | Hỏi lại đối tác không hỏi link thanh toán cũ; `duplicate_payment` / `late_payment` chỉ nằm trong nhật ký giao dịch, không có thông báo; hoàn tiền plugin không có phản hồi vẫn phải xác nhận tay |

Vận hành cần rà nhật ký `duplicate_payment` / `late_payment` hằng ngày vì đây là tiền đã thu mà hệ thống không tự xử lý.

## 3. Chờ thông tin / tài khoản thật

| Hạng mục | Cần | Task / # |
|---|---|---|
| VNPay | TMN Code, Hash Secret; IPN công khai | P3.3, P3.5, #16 |
| VietQR | Tài khoản nhận thật; quét thử bằng app ngân hàng | P3.4, #23 |
| MoMo | Credential sandbox (máy dev bị 403) | P5.1, #100 |
| ZaloPay | App ID, Key1, Key2 | P5.2, #104 |
| Shopee, Lazada | Ứng dụng trên nền tảng | P6.2, #135 |
| TikTok Shop, Meta | Ứng dụng trên nền tảng | P6.3, #139 |
| Zalo OA | Tài khoản OA — **chưa xây** | #85 |
| SMS | Nhà cung cấp, brandname | #83 |
| Máy in ESC/POS, Web Push thật | Thiết bị, HTTPS | #76, #84 |

Các connector trên mới được kiểm với **máy chủ giả** theo đặc tả công khai.

## 4. Giới hạn ảnh hưởng tiền và số liệu

| Mã | Mức | Vấn đề | Cách làm hiện tại | Kiểm |
|---|---|---|---|---|
| K-01 | Cao | **VietQR không tự xác nhận** (#24), trong khi POS ghi "tự xác nhận khi tiền về". Đơn website trả bằng VietQR có thể bị tự huỷ khi quá hạn và nhân viên không xác nhận được vì chưa "paid" | Không bật VietQR cho website tới khi có nguồn báo có; POS dùng chuyển khoản QR của cửa hàng và xác nhận tay; đối soát sao kê hằng ngày | Code |
| K-02 | Cao | Hoàn trả đơn hàng online chỉ ghi phiếu hoàn: không đổi trạng thái, tồn, doanh thu, điểm, tiền; lặp lại được nhiều lần (#131) | Xử lý kho / tiền / điểm bằng tay, kiểm phiếu đã có trước khi bấm | Code |
| K-03 | Cao | Huỷ / trả hàng đã trả qua cổng không tự hoàn tiền (#74, #130) | Hoàn trong Payment Hub Admin | |
| K-04 | TB | Tiền về muộn cho giao dịch `Expired`/`Failed` không chuyển được trạng thái (#19, #115) | Xử lý với đối tác, ghi chú đối soát | |
| K-05 | TB | Nhận hàng không cập nhật giá vốn (#65) → lợi nhuận phụ thuộc giá vốn nhập tay | Cập nhật giá vốn định kỳ | |
| K-06 | TB | Kiểm kê ghi đè tồn bằng số đã đếm; bán trong lúc kiểm bị mất chênh lệch | Kiểm kê ngoài giờ bán | Rà |
| K-07 | TB | Tiền không phải tiền mặt không tự vào quỹ (#88) | Kế toán ghi phiếu thu | |
| K-08 | TB | Bán hàng và kiểm kê không trừ theo lô / HSD | Theo dõi lô thủ công | Rà |
| K-09 | TB | Đơn đặt trước tính giá lại khi giao, không giữ tồn (#78) | Báo khách | |
| K-10 | Thấp | Phí giao dịch trong báo cáo là ước tính theo biểu phí hiện hành (#117) | Lấy phí từ đối tác | |
| K-11 | Thấp | Trả "hoa hồng" không sinh phiếu chi | Ghi phiếu chi tay | Rà |

## 5. Giao diện hỏng hoặc gây hiểu nhầm

| Mã | Mức | Vấn đề | Kiểm |
|---|---|---|---|
| K-12 | Cao | **Sửa sản phẩm không lưu** SKU, mã vạch, đơn vị tính, biến thể và không báo lỗi | Code |
| K-13 | TB | Ô tải ảnh sản phẩm không hoạt động | Code |
| K-14 | TB | POS chưa có nút huỷ hoá đơn, in lại hoá đơn cũ, giảm giá tay, dùng điểm, tạo khách; quản lý không khoá hộ ca | Rà |
| K-15 | TB | Không có màn hình quản lý danh mục sản phẩm; form sửa không nạp danh sách danh mục | Code |
| K-16 | TB | Nhân viên bán / kho đăng nhập vào `/dashboard` trống kèm lỗi tiếng Anh "Required permission: report:read" | Code |
| K-17 | TB | Quản lý được gán chi nhánh không tạo / phân ca được | Rà |
| K-18 | TB | Kho thêm bằng "Thêm kho" không gắn được chi nhánh | Rà |
| K-19 | TB | Cấu hình chung cửa hàng chỉ sửa bằng SQL; một số khoá có sẵn không có tác dụng (Configuration-Guide §6.2) | Code |
| K-20 | TB | Payment Hub `/merchants` là **dữ liệu giả**, `/settings` là chữ tĩnh và ghi sai lịch gửi lại webhook (ghi 1–16 giây; thực tế 1 phút–6 giờ); hai trang không kiểm phiên | Code |
| K-21 | TB | Không có màn hình tạo / khoá merchant, thu hồi API key, ưu tiên đối tác (#21, #35) | Code |
| K-22 | Thấp | Menu BizOne hiện mọi mục cho mọi vai trò; số 3 và 8 cạnh menu là cố định; ô tìm kiếm trên thanh đầu không chạy | Code |
| K-23 | Thấp | Trường "Retry tối đa", "Backoff" của đối tác được lưu nhưng không dùng (#36) | Code |
| K-24 | Thấp | Lọc Audit Log BizOne thiếu phân hệ; ghi "append-only, 90 ngày" nhưng BizOne không có trigger / lịch dọn | Rà |
| K-25 | Thấp | Thông báo hết giờ xuất báo cáo hiển thị lệnh kỹ thuật cho người dùng | Rà |
| K-26 | Thấp | Không hỏi xác nhận khi xoá vai trò, cho nghỉ việc, chi hoa hồng | Rà |
| K-27 | Thấp | Sinh nhật, giới tính, nhóm, địa chỉ khách chỉ xem → lọc chiến dịch theo các trường này ít tác dụng | Rà |
| K-28 | Thấp | Tài khoản `payhub-admin` gắn `merchant_id`: giao diện ẩn nút ghi nhưng API vẫn cho hoàn tiền của merchant đó. Chỉ cấp `payhub-viewer` cho người của merchant | Rà |

Danh sách theo góc nhìn người dùng: [User-Guide.md](User-Guide.md) §17; theo quản trị: [Admin-Guide.md](Admin-Guide.md) A13, B15.

## 6. Giới hạn kỹ thuật khác

| Vấn đề | # |
|---|---|
| BizOne realtime chỉ chạy 1 instance | 13 |
| Phản hồi tra cứu API merchant là camelCase, khác OpenAPI | 55 |
| Quyền chi tiết kiểm ở mức phân hệ | 57 |
| Chấm công 1 lần/ngày, chưa sửa tay, chưa nghỉ phép | 59 |
| Giao dịch lưu trữ chỉ xem, không vào báo cáo | 176 |
| Redis Cluster chưa thử failover | 177 |
| Chưa đối tác nào có API tra soát | 120 |
| Lighthouse PWA / hiệu năng chưa đo | 141, 143 |
| 41 dòng audit kiểm thử tự hết hạn 18/02/2027 | 171 |

Danh sách đầy đủ kèm lý do: `PROGRESS.md`.

## 7. Thứ tự xử lý đề xuất

1. Gắn tag phiên bản bàn giao.
2. H-02, H-03, H-04 (H-01 đã sửa) — để cài được môi trường mới và Docker chạy thật.
3. K-01, K-02, K-12 — sai tiền hoặc mất dữ liệu người dùng nhập.
4. Credential thật và nghiệm thu từng đối tác (§3).
5. K-13 → K-21.
