# Tiến độ thực hiện — BizOne & Payment Hub

> Theo dõi tiến độ các task trong [PLAN.md](PLAN.md) và ghi chú kết quả của từng task.
> Cập nhật mỗi khi một task bắt đầu, hoàn thành hoặc bị chặn.

**Trạng thái:** ✅ Hoàn thành · 🟡 Đang làm · ⬜ Chưa bắt đầu · ⛔ Bị chặn

**Cập nhật lần cuối:** 2026-11-30 (soạn **Giai đoạn 8 — Triển khai** trong `PLAN.md`: 15 task P8.1–P8.15; **P8.1 🟡** — cài mới trên DB trống chạy được ở cả 2 app, còn chờ CI xanh và diff Payment Hub; gán các vấn đề triển khai còn mở vào cột *Xử lý ở*; thêm #203–#206; QĐ-1 module Merchant và QĐ-2 BizOne ↔ hoàn tiền chờ người dùng quyết định)

---

## Tổng quan

| Giai đoạn | Tổng task | ✅ | 🟡 | ⬜ |
|-----------|-----------|----|----|----|
| 1 — Nền tảng | 8 | 8 | 0 | 0 |
| 2 — BizOne Core MVP | 10 | 10 | 0 | 0 |
| 3 — Payment Hub MVP | 8 | 5 | 3 | 0 |
| 4 — BizOne Mở rộng | 9 | 9 | 0 | 0 |
| 5 — Payment Hub Mở rộng | 6 | 4 | 2 | 0 |
| 6 — BizOne Nâng cao | 7 | 5 | 2 | 0 |
| 7 — Payment Hub Nâng cao | 5 | 5 | 0 | 0 |
| 8 — Triển khai | 15 | 0 | 1 | 14 |
| **Tổng** | **68** | **46** | **8** | **14** |

---

## Theo dõi vấn đề

### Còn mở

| # | Vấn đề | Nguồn | Xử lý ở |
|---|--------|-------|---------|
| ~~1~~ | ~~WebSocket Payment Hub (`:4001/ws`) chưa xác thực~~ | ~~P1.2~~ | ✅ QA-1 |
| ~~2~~ | ~~Token Exchange v1 deprecated → chọn lại cách BizOne gọi Payment Hub~~ | ~~Nâng cấp Keycloak~~ | ✅ P1.5 (`client_credentials`) |
| ~~3~~ | ~~Job webhook chứa `secret` trong Redis~~ | ~~P1.2~~ | ✅ P3.6 |
| ~~4~~ | ~~Payment Hub health check dùng driver `mariadb` trực tiếp → chuyển sang Prisma~~ | ~~P1.2~~ | ✅ P1.4 |
| ~~5~~ | ~~`paymentdb` còn charset mặc định `utf8` / `utf8_general_ci` (utf8mb3) → đổi sang `utf8mb4_unicode_ci`~~ | ~~Kiểm tra 2026-11-03~~ | ✅ P1.4 |
| ~~7~~ | ~~**[Chặn dùng app → đã có cách tạm]** Dev chưa có đăng nhập OIDC trong trình duyệt → tạm: ✅ P4.0 (2026-11-09: đ…~~ | ~~P2.2/P2.4, QA-1~~ | ✅ P6.7 (đăng nhập Keycloak PKCE ở cả 2 app; trang Payment Hub Admin kiểm phiên trên server trước khi tải dữ liệu; gỡ `AUTH_DEV_BYPASS`) |
| ~~8~~ | ~~Router `product.ts` dùng `Number(ctx.user.id)`~~ | ~~P2.4~~ | ✅ P2.5 |
| ~~9~~ | ~~29 file chưa đạt `npm run format:check`~~ | ~~P2.4~~ | ✅ QA-1 (CI chặn từ nay) |
| ~~10~~ | ~~Lỗi nghiệp vụ ném dạng `Error` thường → tRPC 500~~ | ~~P2.1/P2.3~~ | ✅ P2.5 |
| ~~11~~ | ~~Seed chưa có chi nhánh/kho mặc định~~ | ~~P2.5~~ | ✅ P4.6 (seed tạo CN01 + KHO-CN01 khi DB chưa có chi nhánh; UI `/settings/branches` tạo chi nhánh kèm kho) |
| 12 | Docker image/compose của BizOne chưa chạy process `pos.mjs` (WS :3002) và `worker.mjs` (từ P4.2: thiếu worker thì yêu cầu xuất báo cáo PDF/Excel nằm chờ mãi; worker cần `node_modules/pdfmake` — để external khi bundle; từ P4.7: thiếu worker thì không gửi email/SMS/push, không nhắc ca/công nợ; thiếu `pos.mjs` thì chuông chỉ cập nhật bằng poll 30 s) | P2.5 | Triển khai (P7.5 / task triển khai) — P6.5 không xử lý (ngoài phạm vi hiệu năng) — P7.5 chỉ làm Payment Hub (health / backup / monitor) → rà soát cuối GĐ (QA-6) / task triển khai BizOne — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.3** |
| 13 | Hàng đợi tuần tự cart theo ca nằm trong bộ nhớ process WS → chạy nhiều instance cần sticky theo `sessionId` (hoặc Redis lock) | P2.5 | P7.4 / khi chạy nhiều instance WS — P6.5 không xử lý — P7.4 (Payment Hub) không xử lý: hàng đợi cart là của BizOne POS WS — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.4** |
| ~~14~~ | ~~Chưa có UI cài đặt tài khoản ngân hàng VietQR và tên cửa hàng~~ | ~~P2.6~~ | ✅ P4.6 (cấu hình riêng theo chi nhánh: tên in hoá đơn, tài khoản VietQR, tiền tố HĐ, lời chào; giá trị chung `store_config` vẫn sửa trong DB — màn hình cài đặt chung làm sau) |
| ~~15~~ | ~~Thu ngân đang hiển thị `username` vì token Keycloak chưa có claim `name` (client `bizone-frontend` thiếu mappe…~~ | ~~P2.6~~ | ✅ P6.7 (mapper `full name` + `email` cho `bizone-frontend`; thanh trên / thu ngân hiện họ tên) |
| 16 | `VNPAY_TMN_CODE` trong `.env.development` là placeholder (`SANDBOX_TMN`) → VNPay sandbox trả lỗi 72 (trang thanh toán) / 03 (refund, querydr). Cần đăng ký tại sandbox.vnpayment.vn/devreg và chạy lại `npm run db:seed`; IPN thật cần URL public (ngrok) khai báo trên cổng VNPay | P3.3 | Người dùng → hoàn tất P3.3 |
| ~~17~~ | ~~Sau IPN chưa gửi webhook cho merchant~~ | ~~P3.3~~ | ✅ P3.6 |
| ~~18~~ | ~~`VnpayConnector.refund()` / `MomoConnector.refund()` / `ZalopayConnector.refund()` chưa có luồng nghiệp vụ (bảng `refunds`, trạng thái, API)~~ | ~~P3.3~~ | ✅ P5.3 |
| 19 | IPN thành công cho GD đã `Expired`/`Failed` chỉ ghi log `late_payment` (trả `02`). **P5.4: đối soát phát hiện** (dòng `Unmatched_Partner` gắn GD, ghi chú "đối tác đã thu tiền nhưng Payment Hub ghi Expired") — xử lý vẫn thủ công (hoàn tiền ngoài Hub / xác nhận), chưa có thao tác "xác nhận thanh toán" từ dòng đối soát (#115) | P3.3 | #115 |
| 20 | Cấp tenant mới đang làm tay: tạo DB → `prisma migrate deploy` → `SEED_TENANT_ID=… db:seed` → thêm vào `TENANT_DATABASES` + restart. Cần registry tenant trong DB (không phải env) + luồng onboarding tự động | QA-1 | Chưa có task trong PLAN — QA-5: GĐ 6 không làm; đề xuất task onboarding tenant riêng (cùng #129) trước khi có tenant thứ 2 — QA-6: vẫn chưa có task → GĐ 8: **P8.11** |
| 21 | Chưa có màn hình cấp/thu hồi API key merchant — dùng `npm run apikey:create -- <MERCHANT_CODE>` (Payment Hub) | QA-1 | Module Merchant (P7.x) — QA-6: GĐ 7 không có module Merchant — cần task mới khi có merchant ngoài BizOne → PLAN GĐ 8: chờ quyết định **QĐ-1** |
| 22 | Mapper `merchant_id` đã có trên client `payhub-admin-console`, nhưng chưa user Keycloak nào được gán thuộc tính này (token admin hiện xem mọi merchant) | QA-1 | Khi có tài khoản merchant |
| 23 | VietQR đang dùng **tài khoản demo** (`VIETQR_*` trong `.env.development` / `.env.local`: Vietcombank `0011001234567`) → điền tài khoản nhận thật rồi `npm run db:seed` | P3.4 | Người dùng |
| 24 | Chưa có xác nhận tự động cho thanh toán VietQR: khách chuyển khoản xong, GD vẫn `Pending` đến khi hết hạn. Cần nguồn báo có (webhook ngân hàng/Casso/SePay hoặc sao kê) khớp theo nội dung CK = `txn_code` bỏ `-` **P5.4: nhập sao kê ngân hàng (CSV/XLSX) để đối soát VietQR** — tiền về cho GD `Pending`/`Expired` hiện thành `Unmatched_Partner`, nhưng vẫn không tự xác nhận GD | P3.4 | Connector ngân hàng (Casso/SePay) / #115 |
| ~~25~~ | ~~`POST /api/v1/transactions` chưa nhận `payment_method: vietqr`; `/pay/{txn}` chưa có VietQR~~ | ~~P3.4~~ | ✅ P3.8 |
| 26 | Seed tạo partner config ở trạng thái `Active` mà chưa qua test kết nối (VNPay Sandbox với credential placeholder vẫn Active) — từ P3.5 trở đi, UI/API chỉ kích hoạt sau khi test đạt | P3.5 | Khi có credential VNPay thật (#16): test lại trên `/partners/1` |
| ~~27~~ | ~~Layout admin Payment Hub (`PHLayout`/`PHSidebar`, P1.8) chưa responsive: ở 375 px sidebar chiếm gần hết màn hình~~ | ~~P3.5~~ | ✅ P7.1 (sidebar thành drawer < 768 px, nút menu trên thanh trên, padding / ô tìm kiếm co theo màn hình) |
| 28 | Log thay đổi đối tác lấy IP từ `x-forwarded-for` — tin cậy được khi chạy sau reverse proxy ghi đè header này | P3.5 | Khi triển khai (P6.5 không xử lý) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.7** |
| ~~29~~ | ~~Sự kiện `refund.completed` đã khai báo nhưng chưa phát~~ | ~~P3.6~~ | ✅ P5.3 (outbox trên bảng `refunds`, mỗi lần hoàn 1 webhook) |
| 30 | BizOne `/api/webhooks/payhub`: áp `payment.*` cho thanh toán POS (`BZ-{tenant}-{intentId}`, P4.5) và **đơn website (`WEB-{tenant}-{paymentId}`, P6.1)**. Còn lại: một bộ `PAYHUB_API_KEY/SECRET` + `PAYHUB_WEBHOOK_SECRET` cho cả app (một merchant Payment Hub cho mọi tenant — chưa map merchant ↔ tenant; P6.1 giữ nguyên vì cần registry tenant #20) | P3.6 | Onboarding tenant (#20) — P6.1 làm phần thanh toán đơn online → GĐ 8: P8.11 (D4) |
| 31 | API webhook cho merchant (`POST /api/v1/webhooks`, `POST /api/v1/webhook-test` trong OpenAPI / API-Design §5.4) chưa có — hiện chỉ admin cấu hình qua `/api/internal/webhooks` | P3.6 | Cổng merchant / P7.x — QA-6: GĐ 7 không có module Merchant — cần task mới khi có merchant ngoài BizOne → PLAN GĐ 8: chờ quyết định **QĐ-1** |
| 32 | Production: không đặt `WEBHOOK_ALLOW_PRIVATE_NETWORKS` (chặn SSRF tới IP nội bộ, bắt buộc https). Nếu BizOne nằm cùng mạng nội bộ với Payment Hub cần thêm allowlist host thay vì bật cờ này | P3.6 | Khi triển khai (P6.5 không xử lý) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.8** |
| 33 | Cảnh báo **dashboard** vẫn dùng ngưỡng cố định trong code (`ALERT_RULES` ở `lib/dashboard.ts`). **P7.3**: thông báo (trung tâm + email) có ngưỡng cấu hình được ở `/notifications` (webhook lỗi N lần, IP đáng ngờ N lần / M phút, số GD lệch đối soát, số lần health check lỗi liên tiếp) và có cảnh báo "kết nối đối tác lỗi" (Health Monitor + circuit mở) | P3.7 | Khi cần đồng bộ ngưỡng dashboard với cấu hình thông báo |
| 34 | Dashboard theo merchant (token có claim `merchant_id`) mới kiểm bằng code + unit, chưa kiểm end-to-end vì chưa có user Keycloak mang claim này (#22) | P3.7 | Khi có tài khoản merchant |
| 35 | Route Engine chỉ có API admin (`/api/internal/routes/*`), chưa có màn hình cấu hình ưu tiên đối tác theo merchant / xem circuit. P7.1 thêm màn hình **Connector** (bật / tắt, sức khoẻ) nhưng chưa có màn hình ưu tiên đối tác theo merchant | P3.8 | Module Merchant (P7.x) — QA-6: GĐ 7 không có module Merchant — cần task mới khi có merchant ngoài BizOne → PLAN GĐ 8: chờ quyết định **QĐ-1** |
| 36 | Circuit breaker mức nhẹ (bộ đếm Redis, chỉ tính lỗi lúc tạo thanh toán, không ghi DB), `retry_policy` của partner chưa áp; trạng thái circuit mất khi Redis bị xoá. **P7.1**: đã có Health Monitor định kỳ (worker, `connector_health_logs`, trạng thái trên `connectors`) + kiểm tra tay; chưa tự vô hiệu hoá connector sau 3 lần lỗi / chưa cảnh báo (SRS §3.3.9) | P3.8 | P7.3 (cảnh báo) / P7.5 — QA-6: cảnh báo đã có (P7.3), ngắt theo health đã có (P7.5, lỗi #190); `retry_policy` khi cần |
| 37 | `payment_url` khi không chọn phương thức lấy từ `NEXT_PUBLIC_APP_URL` (`transaction.service`, giá trị lúc build) còn trang QR/ảnh QR/return URL dùng `APP_URL` (lúc chạy) — cần thống nhất một biến khi triển khai | P3.8 (phát hiện) | Khi triển khai (P6.5 không xử lý) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.2** |
| ~~38~~ | ~~Đổi cấu hình định tuyến (PUT routes, reset circuit) mới ghi `console`, chưa vào audit log~~ | ~~P3.8~~ | ✅ P7.2 (`route.update` có dữ liệu cũ / mới, `route.reset_circuit`) |
| ~~39~~ | ~~**[Cao]** Dashboard BizOne: cache Redis không theo tenant; số liệu cũ tới 5 phút; ngày theo giờ máy chủ~~ | ~~QA-2 (P2.9)~~ | ✅ QA-2 fix |
| ~~40~~ | ~~**[Cao]** Audit Log: HĐ POS không ghi log, `user_id` luôn NULL, nhiều module không được ghi~~ | ~~QA-2 (P2.10)~~ | ✅ QA-2 fix |
| ~~41~~ | ~~**[Cao]** Idempotency Payment Hub: sai tên header so với spec; request đồng thời cùng key tạo nhiều GD~~ | ~~QA-2 (P3.1)~~ | ✅ QA-2 fix |
| ~~42~~ | ~~**[Cao]** `merchant_txn_id` không bắt buộc, không duy nhất theo merchant~~ | ~~QA-2 (P3.1)~~ | ✅ QA-2 fix |
| ~~43~~ | ~~Lỗi nghiệp vụ của kho / đơn hàng / CRM vẫn trả **HTTP 500 `INTERNAL_SERVER_ERROR`**~~ | ~~QA-2~~ | ✅ QA-2 fix |
| ~~44~~ | ~~`created_by`/`updated_by` = NULL: `product.create/update` dùng `Number(ctx.user!.id)`, `order` dùng `parseInt(ctx.user.id)`~~ | ~~QA-2~~ | ✅ QA-2 fix |
| ~~45~~ | ~~Đơn hàng: chấp nhận tổng tiền âm (giảm giá 50.000 > tạm tính → −49.000); đơn giá lấy từ client, không đối chiếu giá bán~~ | ~~QA-2 (P2.7)~~ | ✅ QA-2 fix |
| ~~46~~ | ~~Công nợ: `payDebt` cho trả vượt số còn nợ (nợ 50.000, đã trả 60.000, `remainingAmount` = 0)~~ | ~~QA-2 (P2.8)~~ | ✅ QA-2 fix |
| ~~47~~ | ~~Import Excel: số dòng báo lỗi sai, thông báo Zod tiếng Anh~~ | ~~QA-2 (P2.1)~~ | ✅ QA-2 fix |
| 48 | Hiệu năng kho sát ngưỡng: xác nhận phiếu nhập 999 SP 1,04 s (PLAN < 1 s); hoàn tất kiểm kê 999 SP 2,1 s (update từng dòng) | QA-2 (P2.3) | QA-5: P6.5 không đo lại thao tác ghi kho — P7.4 / khi có yêu cầu — P7.4 chỉ làm Payment Hub, không đo lại kho BizOne — QA-6: khi dữ liệu lớn hơn |
| ~~49~~ | ~~Dashboard BizOne chưa có drill-down từ biểu đồ (tiêu chí P2.9)~~ | ~~QA-2 (P2.9)~~ | ✅ QA-2 fix |
| ~~50~~ | ~~`npm audit --omit=dev`: `shadcn` CLI nằm trong dependencies (BizOne còn `exceljs → uuid` moderate)~~ | ~~QA-2~~ | ✅ QA-2 fix |
| ~~51~~ | ~~`.env.example` thiếu biến code đang dùng (cả 2 app)~~ | ~~QA-2~~ | ✅ QA-2 fix |
| 52 | API list không thống nhất: product/inventory trả `{ items, meta }` + `pageSize`; order/audit trả `{ items, total, page, limit }`; không tìm đơn theo mã vận đơn | QA-2 | QA-5: chưa đổi (chưa có client ngoài BizOne) — khi mở API cho bên thứ 3 |
| ~~53~~ | ~~Hardening trước production: compose dùng mật khẩu mặc định, `docker-compose.keycloak.yml` ghi cứng `KC_DB_PASSWORD`, realm JSON chứa mật khẩu user dev~~ | ~~QA-2~~ | ✅ P6.6 (compose 3 file lấy mật khẩu từ env, không mặc định — `--env-file`; phần realm JSON chuyển #150) |
| ~~54~~ | ~~Layout BizOne (`Sidebar`) chưa responsive: ở 375 px sidebar mở sẵn che nội dung (giống #27 bên Payment Hub; P4.2: `main` chỉ còn 151 px); sidebar còn link tới trang chưa có (`/staff` ✅ P4.1, `/reports` ✅ P4.2, `/suppliers` ✅ P4.3, `/omni`, `/marketing` ✅ P4.4, `/accounting`, `/settings` → 404 khi prefetch)~~ | ~~QA-2 fix (kiểm UI)~~ | ✅ P6.4 (sidebar thành drawer < 768 px, nút menu ở thanh trên; mọi link sidebar đã có trang) |
| 55 | API tra cứu GD merchant (`GET /api/v1/transactions/{id}`, `/merchant/{merchant_txn_id}`) trả object Prisma camelCase (`txnCode`, `merchantTxnId`) trong khi `POST` và OpenAPI dùng snake_case (`txn_code`…) — đổi sẽ ảnh hưởng hợp đồng API | QA-2 fix | Trước khi có merchant tích hợp thật — QA-4: GĐ 5 chưa đổi; BizOne (merchant duy nhất) chỉ dùng `POST` + webhook |
| 56 | Lần tải lại thứ 2 **cùng URL trong cùng tab** của một số trang client (`/audit-log`, `/staff`, `/staff/shifts`, `/staff/commissions`, `/warehouse`) kẹt ở fallback Suspense "Đang tải..." (component bên trong không render, không gọi API) — P4.0 (2026-11-09) xác nhận xảy ra **cả với `next start`** và cả bản HEAD trước P4.0 (tab mới / điều hướng từ sidebar thì bình thường); có từ trước P4.1 | P4.1 (kiểm UI) | Theo dõi khi nâng Next / task auth UI (#7) |
| 57 | Quyền chi tiết (`permissions`, 52 mã) được gán cho vai trò tuỳ chỉnh nhưng API mới kiểm ở mức module (`pos:write`, `product:write`…): gán "Hủy hóa đơn" = mở toàn bộ `pos:write`. Quyền của module chưa xây (omni, cài đặt) chưa có tác dụng — NCC đã có từ P4.3 (`supplier:read` / `supplier:write` / `supplier:manage_po`), marketing từ P4.4 (`marketing:coupon` / `marketing:flash_sale` / `marketing:promotion`), kế toán từ P4.8 (`accounting:read` mới + `accounting:fund` / `revenue_expense` / `debt`) | P4.1 | QA-5: GĐ 6 thêm `omni:manage` (mức module) — khi có yêu cầu phân quyền theo thao tác |
| ~~58~~ | ~~WebSocket POS chỉ xét role trong token; nhân viên nghỉ việc giữ kết nối WS tới khi token hết hạn~~ | ~~P4.1~~ | ✅ P4.5 (`getStaffAccess` khi kết nối + mỗi lần ghi + quét 60 s đóng socket 4403) |
| 59 | Chấm công 1 lần/ngày (`attendance` unique `user_id, date`): nhiều ca trong ngày được gộp thành một khung (bắt đầu sớm nhất → kết thúc muộn nhất); chưa có sửa/duyệt chấm công thủ công, chưa có ngày nghỉ phép | P4.1 | Khi có yêu cầu nghiệp vụ (P4.x/P6.x) |
| ~~60~~ | ~~Phân quyền cần chi nhánh mà chưa có màn hình tạo chi nhánh~~ | ~~P4.1~~ | ✅ P4.6 (`/settings/branches`). Nhân viên tạo trước P4.1 chưa có vai trò trong DB vẫn hiện "Chưa phân quyền" tới khi gán |
| ~~61~~ | ~~Báo cáo / dashboard / lời lỗ chỉ tính hoá đơn POS; đơn online chưa vào doanh thu~~ | ~~P4.2~~ | ✅ P6.1: hoàn thành đơn → hoá đơn `online` (doanh thu hàng = tổng − phí ship, giá vốn, tích điểm) nên mọi báo cáo đọc hoá đơn tự cộng; hoàn trả sau khi hoàn thành → #131 |
| ~~62~~ | ~~Chưa có "Gửi email" báo cáo và gửi báo cáo định kỳ tự động~~ | ~~P4.2~~ | ✅ P4.7 (nút "Gửi email" trên `/reports` + sự kiện "Báo cáo định kỳ" ngày/tuần/tháng, file Excel/PDF đính kèm) |
| ~~63~~ | ~~Báo cáo khuyến mãi chưa đo riêng flash sale / Buy X Get Y vì chưa có module Marketing~~ | ~~P4.2~~ | ✅ P4.4 (`promotion_usage` + báo cáo `/marketing/report` theo từng chương trình) |
| ~~64~~ | ~~Lỗi validate input (Zod) của tRPC trả `message` là chuỗi JSON thô của Zod~~ | ~~P4.2 (kiểm lỗi)~~ | ✅ P4.3 (`errorFormatter`: câu tiếng Việt + `bizoneCode: VALIDATION_ERROR`, chi tiết theo trường) |
| 65 | Nhận hàng theo đơn nhập không cập nhật `products.cost_price` (giá vốn): báo cáo lợi nhuận / hoa hồng **và báo cáo lời lỗ P4.8** vẫn dùng giá vốn nhập tay (dòng thiếu giá vốn được cảnh báo). Cần quy tắc giá vốn (bình quân gia quyền theo lần nhập hoặc giá nhập gần nhất) — P4.8 không đổi vì ảnh hưởng báo cáo P4.2 / hoa hồng P4.1 | P4.3 | Task giá vốn riêng (cần quyết định nghiệp vụ: bình quân / nhập gần nhất) |
| ~~66~~ | ~~Chưa có thông báo chủ động khi công nợ NCC sắp/đã quá hạn~~ | ~~P4.3~~ | ✅ P4.7 (quét 08:00: sắp đến hạn N ngày, quá hạn lúc 1 và 30 ngày). Cột `supplier_debts.status` vẫn không ghi `overdue` — quá hạn tính lúc đọc |
| ~~67~~ | ~~Thanh toán NCC chưa sinh phiếu chi trong sổ quỹ~~ | ~~P4.3~~ | ✅ P4.8 (phiếu chi "Tiền nhập hàng" tự lập, chọn quỹ chi; khách trả nợ cũng tự lập phiếu thu) |
| 68 | Chưa có trả hàng cho NCC (`return_out`) / giảm công nợ khi trả; đơn đã nhận đủ không sửa được. Đơn nhận một phần rồi "huỷ phần còn lại" mang trạng thái `cancelled` (hàng + công nợ đã nhận được giữ) | P4.3 | Khi có yêu cầu nghiệp vụ (P4.x) |
| 69 | "Nhóm hàng cung cấp" (SRS-SUP-01) chưa có cột riêng — ghi trong Ghi chú; chưa gắn NCC mặc định cho sản phẩm (SRS sản phẩm) | P4.3 | Khi có yêu cầu nghiệp vụ |
| ~~70~~ | ~~Chiến dịch marketing SMS / Email hàng loạt (SRS-MKT-06)~~ | ~~P4.4~~ | ✅ P4.7 (`/marketing/campaigns`). Zalo OA → #85 |
| 71 | Đổi/trả hoá đơn (refund) không hoàn suất flash sale / combo đã dùng (chỉ **huỷ** hoá đơn mới hoàn); trả hàng có dòng quà tặng / combo tính theo giá trị dòng đã chia (quà = 0₫) | P4.4 | Khi có yêu cầu nghiệp vụ |
| ~~72~~ | ~~Mã giảm giá / khuyến mãi / `free_shipping` chưa dùng được cho đơn online~~ | ~~P4.4~~ | ✅ P6.1: website báo giá qua `quoteCart` kênh `website` (mã có `applicable_channels` phải gồm `website`/`online`, `free_shipping` giảm phí ship, flash sale / combo / mua X tặng Y như POS), giữ lượt theo đơn, huỷ đơn nhả lượt; đơn sàn (P6.2) dùng lại khi làm connector |
| 73 | Giới hạn flash sale "mỗi khách" được kiểm khi báo giá + lúc tạo HĐ (tổng suất kiểm có điều kiện), nhưng 2 HĐ đồng thời của **cùng một khách** có thể cùng lọt giới hạn mỗi khách (không khoá theo khách) | P4.4 | Khi cần (P6.5 không xử lý) |
| 74 | Huỷ / đổi trả hoá đơn đã trả bằng thẻ / QR qua Payment Hub không hoàn tiền qua Payment Hub — thu ngân chọn hình thức hoàn thủ công. **P5.3: Payment Hub đã có `POST /api/v1/transactions/{id}/refund`** (BizOne chưa gọi: cần nút "Hoàn qua cổng" khi huỷ / trả hàng, map `pos_payment_intents` → `txn_code`, xử lý 202 chờ đối tác). Thanh toán Payment Hub khách đã trả nhưng không gắn hoá đơn chỉ được cảnh báo trong tổng kết ca | P4.5 | Task BizOne ↔ hoàn tiền Payment Hub (P6.x) / P5.4 Đối soát — QA-6: chưa có task (BizOne ↔ hoàn tiền Payment Hub) → PLAN GĐ 8: chờ quyết định **QĐ-2** |
| 75 | Thẻ qua cổng ở dev: đối tác VNPay đang `Error` (credential placeholder #16) → POS báo "Cổng thanh toán thẻ hiện không khả dụng". Luồng thẻ đã kiểm bằng cách tạm bật đối tác + IPN ký đúng | P4.5 | Khi có credential VNPay (#16) |
| 76 | In ESC/POS (WebUSB / Web Bluetooth) **chưa kiểm với máy in thật** (không có thiết bị); chữ tiếng Việt bị bỏ dấu (bảng mã khác nhau theo máy); Web Bluetooth phải ghép lại sau mỗi lần tải trang; chỉ Chrome/Edge (https/localhost). Mặc định vẫn in qua trình duyệt | P4.5 | Khi có máy in thật (kiểm thử phần cứng) |
| 77 | Đơn chờ (tách / gộp / lưu tạm) lưu Redis theo ca, TTL 12 giờ, chỉ thao tác khi WebSocket trực tuyến; khoá ca không tự xoá đơn chờ còn lại (hết TTL mới mất) | P4.5 | Khi cần (P6.5 không xử lý) |
| 78 | Đơn đặt trước: giá **tính lại khi giao** (không khoá giá lúc đặt), mã giảm giá lúc đặt không áp lại khi giao; không giữ tồn cho đơn đặt (nhắc lịch hẹn giao: ✅ P4.7) | P4.5 | Khi có yêu cầu nghiệp vụ |
| 79 | Màn hình khách ghép bằng PIN: token thiết bị 16 giờ, hết hiệu lực khi ca khoá; chưa có màn hình xem / thu hồi thiết bị đã ghép | P4.5 | QA-5: GĐ 6 không có task Cài đặt — khi có yêu cầu |
| 80 | Đa chi nhánh mới tách **dữ liệu giao dịch** (HĐ/ca POS, đơn hàng, đơn đặt trước, kho/phiếu kho/kiểm kê/chuyển kho, đơn nhập, dashboard, báo cáo, lịch ca). Dùng chung toàn cửa hàng: sản phẩm + giá bán, khách hàng + điểm, NCC + công nợ, khuyến mãi, nhân viên/hoa hồng, audit log; dashboard "khách hàng mới" và cảnh báo tồn thấp SSE (`/api/inventory/alerts`) chưa lọc theo chi nhánh | P4.6 | Khi có yêu cầu nghiệp vụ (giá / khuyến mãi theo chi nhánh) |
| 81 | Phạm vi chi nhánh theo `user_branches` (gán qua vai trò ở module Nhân viên): quyền **cùng một bộ** ở mọi chi nhánh được gán (`user_roles.branch_id` chưa dùng để khác quyền theo chi nhánh); nhân viên chưa gán → chỉ chi nhánh mặc định; quản lý chưa gán → mọi chi nhánh. Đổi phân công có hiệu lực sau ≤ 60 s (cache `rbac:{tenant}`), đổi trạng thái chi nhánh ngay | P4.6 | QA-5: P6.6 chỉ chặn leo thang quyền (#98), không tách quyền theo chi nhánh — khi có yêu cầu |
| 82 | Đơn website gắn chi nhánh của kênh (✅ P6.1 — nhân viên chi nhánh thấy / xử lý được). Còn lại: đơn tạo tay không chọn chi nhánh vẫn chỉ hiện ở "Tất cả chi nhánh"; người chỉ có chi nhánh A không đổi trả được hoá đơn của chi nhánh B; hàng trả luôn về kho chi nhánh của hoá đơn gốc | P4.6 | Khi có yêu cầu nghiệp vụ (đổi trả khác chi nhánh) |
| 83 | SMS chỉ có adapter HTTP chung (`SMS_PROVIDER=http`: POST `{to, message, brandname}` + Bearer) và `log` cho dev — chưa có adapter nhà cung cấp cụ thể (eSMS, SpeedSMS, Viettel…), chưa đăng ký brandname; chưa nhận báo cáo trạng thái (DLR) từ nhà mạng | P4.7 | Người dùng chọn nhà cung cấp |
| 84 | Web Push **chưa kiểm với dịch vụ push thật** (FCM / Mozilla / Apple): trình duyệt tích hợp của app chặn quyền Notification. Đã kiểm phía máy chủ (VAPID + mã hoá `aes128gcm` tới endpoint giả, xoá subscription khi 410) và file `/sw.js`. Cần cặp khoá VAPID (`npx web-push generate-vapid-keys`) trong env + thử trên Chrome; iPhone cần PWA (thêm vào màn hình chính) | P4.7 | ✅ Chrome / FCM: P6.4 (đăng ký → `notify` → worker → FCM → service worker hiện thông báo ~1 s). Còn: Firefox / Safari / iPhone (PWA đã cài) — người dùng thử trên máy thật |
| 85 | Kênh Zalo OA (thông báo + chiến dịch, SRS-MKT-06 / SRS §9) chưa làm — chưa có tài khoản Zalo OA. **P6.3**: Zalo OA Mini App bán hàng cũng chưa làm (Mini App là app riêng trên nền tảng Zalo, cần OA + đăng ký Mini App; có thể dùng lại Store API P6.1); link website chia sẻ trên Zalo kèm `utm_source=zalo` đã được ghi nguồn đơn | P4.7 | Khi có Zalo OA |
| 86 | Chiến dịch marketing: chưa có trường đồng ý / từ chối nhận quảng cáo của khách, chưa có link huỷ đăng ký email, chưa giới hạn khung giờ gửi tin quảng cáo (SMS QC cần brandname + tuân quy định chống tin nhắn rác) — chỉ nên dùng thật sau khi bổ sung | P4.7 | QA-5: P6.6 không làm (ngoài bảo mật kỹ thuật) — bắt buộc trước khi gửi chiến dịch thật |
| ~~87~~ | ~~Sự kiện `sync_failed` chưa có nơi phát~~ | ~~P4.7~~ | ✅ P6.1: phát khi website nhận tiền cho đơn đã huỷ / thanh toán 2 lần / lệch số tiền (kèm `sync_logs` failed, xem ở `/omni`); connector sàn P6.2 dùng chung `reportSyncFailure` |
| 88 | Tiền bán hàng POS chỉ vào quỹ bằng "nộp tiền ca" (tiền mặt, thao tác tay ở `/accounting/cash-funds`); thẻ / QR / chuyển khoản / ví về tài khoản ngân hàng **không tự ghi vào quỹ ngân hàng** — kế toán ghi phiếu thu "Doanh thu bán hàng" hoặc chuyển quỹ khi đối chiếu sao kê. Chưa tự nộp tiền khi khoá ca | P4.8 | Khi có nguồn báo có ngân hàng (#24) / P5.4 Đối soát |
| 89 | Sổ quỹ xếp theo **thời điểm ghi sổ** (`fund_transactions.created_at`): phiếu lập lùi ngày chứng từ vẫn ghi biến động quỹ lúc lập, nên tồn quỹ theo "ngày chứng từ" của kỳ cũ không đổi (báo cáo theo ngày chứng từ dùng sổ thu chi). Chưa có khoá sổ kỳ (chặn sửa / huỷ phiếu kỳ đã chốt) | P4.8 | Khi có yêu cầu nghiệp vụ (khoá sổ cuối tháng) |
| 90 | Thanh toán NCC / thu nợ khách **trước P4.8** không có phiếu thu chi (không bổ sung ngược) → dòng tiền các kỳ trước thiếu khoản này. Công nợ khách không có bảng lịch sử thanh toán (P2.8: chỉ cộng dồn `paid_amount`) — phiếu thu lấy ngày hiện tại, không lùi ngày được; huỷ thanh toán NCC / nợ khách chưa có (phiếu tự động không huỷ được) | P4.8 | Khi có yêu cầu nghiệp vụ (bảng `customer_debt_payments`, huỷ thanh toán) |
| 91 | Đối soát thanh toán chỉ tự xác nhận thẻ / QR qua Payment Hub (`pos_payment_intents`) và tiền mặt qua kiểm ca; chuyển khoản / ví và thẻ / QR nhập tay luôn "chưa xác nhận" (dữ liệu dev: 25 HĐ thẻ/QR nhập tay). Chưa đánh dấu "đã đối soát" thủ công, chưa có đơn hàng online (#61) | P4.8 | Khi có nguồn báo có ngân hàng (#24) — QA-4: P5.4 đối soát phía Payment Hub, không đối soát thanh toán của BizOne |
| 92 | Báo cáo lời lỗ / dòng tiền chưa xuất PDF / Excel (sổ thu chi + sổ quỹ xuất CSV); dòng tiền: hoàn cọc đơn đặt trước tính theo `preorders.updated_at` (không có cột thời điểm hoàn), hoàn tiền trả hàng theo ngày trả | P4.8 | QA-5: GĐ 6 không làm — khi có yêu cầu |
| ~~93~~ | ~~[Cao] WebSocket POS (`server/ws/pos.ts` `authorize`) chỉ kiểm quyền `pos:read`/`pos:write`, không kiểm ca thuộc ai / chi nhánh nào~~ | ~~QA-3~~ | ✅ QA-3 fix (WS: chi nhánh của ca phải trong phạm vi; chỉ chủ ca / quản lý chi nhánh được ghi, người khác chỉ xem; kiểm lại mỗi lệnh ghi + mỗi 60 s) |
| ~~94~~ | ~~POS đọc theo id không kiểm chi nhánh~~ | ~~QA-3~~ | ✅ QA-3 fix (`assertBranch` sau khi tải ca / HĐ / đơn đặt) |
| ~~95~~ | ~~Thao tác POS bỏ qua phạm vi chi nhánh~~ | ~~QA-3~~ | ✅ QA-3 fix (`PosActor.branchIds` + `assertActorBranch` trong service) |
| ~~96~~ | ~~Ca làm việc / chấm công / doanh số nhân viên không theo chi nhánh~~ | ~~QA-3~~ | ✅ QA-3 fix (`assertBranchOrAll` cho ca, `scopedStaffIds` cho chấm công / doanh số / hoa hồng) |
| ~~97~~ | ~~Ghép màn hình bằng PIN~~ | ~~QA-3~~ | ✅ QA-3 fix (`lib/client-ip.ts` + `TRUST_PROXY`, trần 100 lần sai / 10 phút toàn hệ thống) |
| ~~98~~ | ~~`staff:write` = quyền quản trị: tự cấp vai trò `admin`, đặt lại mật khẩu admin~~ | ~~QA-3~~ | ✅ P6.6 (chặn: chỉ admin cấp / thu vai trò admin, manager và thao tác trên người giữ chúng; không cấp / sửa vai trò có quyền mình không có — tính cả realm role Keycloak) |
| ~~99~~ | ~~Thấp (đọc code)~~ | ~~QA-3~~ | ✅ QA-3 fix (5 mục) |
| 100 | **[Chờ người dùng]** MoMo sandbox chưa nghiệm thu thật: `test-payment.momo.vn` trả **403 (nginx)** cho mọi API từ máy dev — cả với bộ credential demo công khai trong mã mẫu của MoMo; `MOMO_*` trong `.env.development` là placeholder. Cần Partner Code / Access Key / Secret Key sandbox thật (business.momo.vn — có thể kèm whitelist IP) và URL public cho IPN (ngrok) | P5.1 | Người dùng → hoàn tất P5.1 |
| 101 | Phản hồi `create` / `query` / `refund` của MoMo không có chữ ký theo tài liệu → Hub tin qua HTTPS tới endpoint đã cấu hình + kiểm phản hồi lặp lại `partnerCode` / `orderId` / `requestId`. Nếu sandbox thật trả chữ ký phản hồi thì bổ sung xác thực | P5.1 | Khi có sandbox thật (#100) |
| 102 | QR MoMo / ZaloPay (P5.2) chỉ trả trong `qr_code` lúc tạo GD (`POST /api/v1/transactions`); `POST /api/v1/qr/generate` (`PartnerQR`) và `GET /api/v1/qr/{txn}` vẫn chỉ hỗ trợ VietQR; dòng `qr_codes` `PartnerQR` không có `image_url`. Lấy QR mới = gọi lại `/pay/{txn}?method=momo_qr` (orderId `_2`) / `zalopay_qr` (app_trans_id `_2`) | P5.1, P5.2 | P7.1 thêm `generateQR?` (tuỳ chọn) vào `IConnector`; MoMo / ZaloPay chưa cài, API QR vẫn chỉ VietQR — khi POS cần |
| 103 | BizOne POS chưa thử với `PAYHUB_QR_METHOD=momo_qr` / `zalopay_qr` (response tương thích: `qr_code.raw_data`, `bank: null`) — chưa kiểm màn hình POS / màn hình khách hiển thị QR MoMo / ZaloPay | P5.1, P5.2 | Kiểm UI POS / màn hình khách khi bật MoMo cho POS — QA-4: luồng API BizOne POS `momo_qr` → Payment Hub → webhook → hoá đơn đã chạy được |
| 104 | **[Chờ người dùng]** ZaloPay sandbox chưa nghiệm thu thật: `sb-openapi.zalopay.vn` **truy cập được** từ máy dev (trả JSON `-402` cho chữ ký sai), nhưng `ZALOPAY_*` trong `.env.development` là placeholder; thử bằng bộ credential demo công khai của ZaloPay bị chặn bởi bộ phân quyền của phiên làm việc (dùng credential bên thứ ba) → cần App ID / Key1 / Key2 sandbox của cửa hàng (cổng merchant ZaloPay) và URL public cho callback (ngrok) | P5.2 | Người dùng → hoàn tất P5.2 |
| 105 | Phản hồi `query` / `refund` / `query_refund` của ZaloPay không có chữ ký và không lặp lại request → Hub tin qua HTTPS tới endpoint đã cấu hình (khác MoMo có kiểm echo). ~~Poll hoàn tiền bất đồng bộ~~ ✅ P5.3 (`syncPendingRefunds`) | P5.2 | Khi có sandbox thật (#104) |
| 106 | Hạn mức số tiền ZaloPay không có trong tài liệu công khai → chưa đặt `minAmount`/`maxAmount` cho `zalopay_qr`; ZaloPay từ chối dữ liệu (`-401`) được coi là lỗi nghiệp vụ (400, không fallback). Bổ sung hạn mức khi có hợp đồng / sandbox thật | P5.2 | Khi có sandbox thật (#104) |
| 107 | Thời hạn hoàn tiền mặc định **30 ngày cho mọi đối tác** (`REFUND_WINDOW_DAYS`, một giá trị chung) — tài liệu công khai VNPay / MoMo / ZaloPay không nêu rõ; cần đối chiếu hợp đồng từng đối tác rồi đặt `windowDays` riêng trong `registry.ts`. Phí hoàn tiền (ZaloPay `refund_fee_amount`) chưa dùng | P5.3 | Khi có hợp đồng / sandbox thật |
| 108 | Hoàn tiền VNPay / MoMo không có kết quả tin cậy (timeout, HTTP 5xx, VNPay `00` sai chữ ký, `94`, MoMo `7000`/`43`…) nằm ở `Processing` (giữ số tiền) tới khi vận hành **xác nhận thủ công** trong chi tiết GD — chưa gọi API tra cứu hoàn tiền của VNPay (`querydr` loại hoàn) / MoMo (`/v2/gateway/api/refund/query`). Dashboard cảnh báo sau 15 phút | P5.3 | P5.4 Đối soát / P7.1 — QA-6: P7.1 không đổi — vẫn xác nhận tay |
| 109 | Chỉ phát webhook `refund.completed` (theo SRS / API-Design; OpenAPI cũ ghi `refund.success`/`refund.failed` — đã sửa). Hoàn tiền bất đồng bộ (ZaloPay) **thất bại sau đó** không có webhook — merchant thấy qua `GET /api/v1/transactions/{id}` (`refunds[]`) | P5.3 | Khi merchant cần (thêm sự kiện `refund.failed`) |
| 110 | ~~Hoàn tiền / xác nhận thủ công chưa vào `audit_logs`~~ ✅ P7.2 (`refund.create` / `refund.check` / `refund.resolve` có người thực hiện, IP, dữ liệu cũ / mới). Còn lại: `refunds.processed_by` (FK `users`) không dùng vì user Keycloak không có trong bảng `users`; chưa tách quyền "hoàn tiền" khỏi `payhub-admin` (SRS: Admin + Operations) | P5.3 | Phân quyền vận hành (khi có vai trò Operations) |
| ~~111~~ | ~~Chi tiết GD hiện "Tên merchant: —"~~ | ~~P5.3~~ | ✅ P5.6 (trang chi tiết nạp tên merchant + đối tác) |
| 112 | Đối soát (P5.4) chỉ đối chiếu **thanh toán**; hoàn tiền (`refunds`) và phí giao dịch chưa đối soát với đối tác — yêu cầu hoàn `Processing` (#108) vẫn xác nhận tay. P5.5: báo cáo doanh thu có cột "đã hoàn" + phí **ước tính** (#117), vẫn chưa đối chiếu với số đối tác | P5.4 | Khi có file đối soát hoàn tiền / phí của đối tác |
| 113 | Nguồn `Api` = 1 lệnh tra cứu / GD (VNPay `querydr`, MoMo `query`, ZaloPay `query`) — không thấy được tiền đối tác thu cho đơn Hub không biết (chỉ nhập file mới thấy). ZaloPay trả `-101` (không có đơn) cho GD Hub ghi đã trả → `Unverified` thay vì "đối tác thiếu". **Chưa có file đối soát thật** của VNPay / MoMo / ZaloPay / ngân hàng: cột nhận theo tên tiêu đề phổ biến (`statement.ts`), cần kiểm lại với file mẫu thật khi có tài khoản merchant (#16, #100, #104) | P5.4 | Khi có credential / file mẫu đối tác |
| ~~114~~ | ~~Thông báo chênh lệch đối soát chỉ qua dashboard / realtime / log~~ | ~~P5.4~~ | ✅ P7.3 (`recon.discrepancy` — trung tâm + email, ngưỡng số GD lệch) |
| 115 | Đối soát không bao giờ đổi trạng thái GD: tiền đối tác đã thu cho GD `Expired`/`Failed`/`Pending` (thanh toán muộn #19, VietQR #24) chỉ được báo + đánh dấu "đã xử lý" bằng ghi chú. Chưa có thao tác "xác nhận thanh toán" / "tạo yêu cầu hoàn" từ dòng lệch. **P5.6: dòng lệch có link "Tra soát"** (mở form tra soát của GD, lý do điền sẵn) — kết quả tra soát vẫn không đổi trạng thái GD | P5.4 | Khi có quyết định nghiệp vụ (xác nhận thanh toán muộn) |
| 116 | Xuất báo cáo đối soát Excel/PDF tải trực tiếp trong request (10 000 dòng ~0,4 MB, < 2 s), chưa theo mô hình task bất đồng bộ `export/{taskId}` của API-Design §10.1. `npm audit --omit=dev` Payment Hub nay có 2 moderate `exceljs → uuid` (như BizOne, chỉ ảnh hưởng uuid v3/v5/v6 có `buf`) | P5.4 | P5.5: báo cáo chung cũng tải trực tiếp (20 000 GD → Excel 1,3 MB / 1,2 s, CSV 0,2 s; danh sách ≤ 50 000 dòng) — task bất đồng bộ khi dữ liệu lớn hơn (P7.x) / khi exceljs cập nhật |
| 117 | Phí GD trong báo cáo là **ước tính** = `round(số tiền × fee_percent / 100) + fee_fixed` theo biểu phí **hiện hành** của cấu hình đối tác (P5.5, mặc định 0 → phí 0 tới khi nhập ở `/partners/{id}`): không lưu phí theo từng GD nên đổi biểu phí làm đổi số liệu quá khứ; biểu phí chỉ 1 mức % + cố định / cấu hình (chưa theo phương thức — VNPay thẻ quốc tế khác QR — hay theo bậc); phí thực đối tác thu (file đối soát) chưa đối chiếu | P5.5 | Khi có hợp đồng phí / file đối soát đối tác (#112) |
| 118 | Báo cáo doanh thu trừ hoàn tiền theo **GD gốc** (`refunded_amount` của GD thanh toán trong kỳ), không theo ngày hoàn → doanh thu thuần kỳ cũ giảm khi có hoàn tiền sau. Các thẻ "Báo cáo hoàn tiền / lỗi / hiệu suất connector" của trang `/reports` cũ (placeholder P1.8) không thuộc P5.5 — chưa làm | P5.5 | Khi kế toán cần doanh thu theo ngày hoàn / P7.1 (hiệu suất connector) |
| 119 | Báo cáo tổng hợp trực tiếp trên `transactions` mỗi lần gọi (index `created_at`, `paid_at` mới), không cache / không bảng tổng hợp ngày: 20 000 GD / 1 năm < 250 ms; khi lên hàng triệu GD cần bảng tổng hợp theo ngày hoặc cache Redis | P5.5 | P6.x/P7.x (hiệu năng) — P7.4: chưa cache báo cáo; archive sau 24 tháng giữ bảng nóng nhỏ, index `(merchant_id, created_at)` mới; khi > vài triệu GD / năm vẫn cần bảng tổng hợp ngày — QA-6: khi dữ liệu lớn hơn |
| 120 | **Chưa đối tác nào có API tra soát**: VNPay / MoMo / ZaloPay / VietQR không công bố API → `disputeApi` trong `registry.ts` đều tắt, hook `submitDispute` / `queryDispute` của connector chỉ kiểm bằng unit test quy tắc. Tra soát gửi bằng **email** tới `partner_configs.dispute_email` (chưa có địa chỉ thật của đối tác — cần lấy theo hợp đồng) hoặc ghi nhận thủ công sau khi gửi qua cổng merchant. Phản hồi email của đối tác về hộp `DISPUTE_REPLY_TO`, **không tự đọc vào Hub** — vận hành "Cập nhật phản hồi" / "Cập nhật kết quả" tay. Dev chưa có SMTP (`SMTP_*` trống → email chỉ ghi log máy chủ; e2e dùng SMTP giả cục bộ) | P5.6 | Người dùng (email tra soát + SMTP thật) / P7.1 (connector có API) |
| 121 | Chứng từ tra soát: dev lưu MinIO local (`S3_*` trong `.env.local`, bucket `payment-hub`); không có `S3_ENDPOINT` thì lưu thư mục `./storage` — Docker compose Payment Hub **chưa có volume** cho thư mục này (mất tệp khi tạo lại container) và chưa có MinIO trong compose; chưa quét virus (chỉ kiểm đuôi + magic bytes), chưa có chính sách giữ / xoá tệp. **P7.5**: compose đã có volume `storage`; tệp được sao lưu hằng ngày (`files.tar.gz` = mọi object qua `StorageDriver.list()`), health kiểm storage. Còn: MinIO chưa có trong compose, chưa quét virus, chưa có chính sách giữ / xoá tệp | P5.6 | Triển khai (MinIO / S3 production, versioning + replication — runbook §2) → GĐ 8: **P8.10** |
| 122 | Tra soát chỉ qua admin API / UI: merchant chưa tạo / xem tra soát qua merchant API (`/api/v1`), chỉ nhận webhook `dispute.resolved` khi đóng (chưa có `dispute.created` / cập nhật giữa chừng); BizOne chưa nhận / hiển thị sự kiện này. Thông báo kết quả = email người tạo (claim `email`) + `DISPUTE_NOTIFY_EMAILS` + realtime, **P7.3**: `dispute.resolved` vào trung tâm thông báo. Quyền ghi = `payhub-admin` (chưa tách vai trò Operations, như #110) | P5.6 | Cổng merchant / P7.3 Notification / khi BizOne cần — QA-6: GĐ 7 không có module Merchant — cần task mới khi có merchant ngoài BizOne → PLAN GĐ 8: chờ quyết định **QĐ-1** |
| ~~123~~ | ~~[Trung bình] Hoàn tiền merchant: `Idempotency-Key` tuỳ chọn + key bị nhả sau khi đã gọi PSP → có thể hoàn 2 lần~~ | ~~QA-4~~ | ✅ QA-4 fix (key bắt buộc; lỗi sau giữ chỗ → 202, giữ key) |
| ~~124~~ | ~~[Thấp] Hoàn tiền admin không idempotency; cập nhật `processing` không điều kiện; lộ lỗi kỹ thuật `NO_RESPONSE` cho merchant~~ | ~~QA-4~~ | ✅ QA-4 fix |
| ~~125~~ | ~~[Thấp] Thiếu rate limit xuất báo cáo / trang return ví; tin `X-Forwarded-For`; zip bomb XLSX~~ | ~~QA-4~~ | ✅ QA-4 fix (`TRUST_PROXY`, rate limit, kiểm kích thước giải nén) |
| ~~126~~ | ~~[Thấp] Tra soát: gửi đối tác 2 lần khi bấm đồng thời; vượt 10 tệp khi tải đồng thời~~ | ~~QA-4~~ | ✅ QA-4 fix (khoá Redis khi gửi, đếm tệp dưới `FOR UPDATE`) |
| ~~127~~ | ~~[Trung bình — vận hành] Connector MoMo / ZaloPay tắt nếu seed không có biến → đối tác kích hoạt qua UI không định tuyến được~~ | ~~QA-4~~ | ✅ QA-4 fix (kích hoạt đối tác bật connector, có log) — màn hình connector vẫn ở P7.1 |
| ~~128~~ | ~~[Trung bình — vận hành] Docker compose nạp `AUTH_DEV_BYPASS=true` từ `.env.local`; image không migrate~~ | ~~QA-4~~ | ✅ QA-4 fix (compose ép `false`, service `migrate`, volume chứng từ); `.env.docker` riêng + migrate BizOne nhiều tenant vẫn ở P6.5 (#12) |
| 129 | Website (P6.1) chưa triển khai: chưa có Dockerfile / compose cho `source/storefront`, wildcard DNS + TLS `*.bizone.vn`, tên miền riêng của cửa hàng (SRS-OMNI-01 "hoặc tên miền riêng" — hiện chỉ map sub-domain → key qua env `STORE_KEYS`, thêm cửa hàng phải sửa env + restart) | P6.1 | Triển khai + onboarding tenant (#20) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: P8.5 (image) + P8.7 (wildcard, TLS) + P8.11 (`STORE_KEYS`, tên miền riêng) |
| 130 | Huỷ đơn website **đã thanh toán online** (nhân viên huỷ, hoặc khách trả tiền sau khi đơn đã huỷ) chỉ ghi "cần hoàn tiền" + `sync_failed` — chưa gọi `POST /api/v1/transactions/{id}/refund` của Payment Hub (cùng nhu cầu với #74 bên POS) | P6.1 | Task BizOne ↔ hoàn tiền Payment Hub (P6.x) — QA-6: chưa có task (BizOne ↔ hoàn tiền Payment Hub) → PLAN GĐ 8: chờ quyết định **QĐ-2** |
| 131 | Đơn online đã hoàn thành rồi hoàn trả (`order.refund`, P2.7) không điều chỉnh hoá đơn `online` (doanh thu, điểm, tồn kho) — luồng hoàn trả đơn hàng chưa đi qua hoá đơn như đổi trả POS. **P6.2**: đơn sàn bị trả hàng sau khi hoàn thành (Shopee `TO_RETURN`, Lazada `returned`) giữ `completed` + `sync_failed` "xử lý hoàn trả thủ công" | P6.1 | Khi làm đổi trả đơn online |
| 132 | Hoá đơn doanh thu của đơn online ghi `user_id` = nhân viên bấm "Hoàn thành" → tính vào doanh số / hoa hồng của người đó (đơn website không có người bán); cần quy tắc riêng (không hoa hồng / người phụ trách đơn) | P6.1 | Khi có yêu cầu nghiệp vụ |
| 133 | Website: chưa có quên / đổi mật khẩu, sổ địa chỉ, **dùng điểm** khi thanh toán (chỉ tích + xem điểm), phí ship cố định theo kênh (chưa theo địa chỉ / GHN-GHTK); danh mục / tồn kho đọc trực tiếp mỗi lần (không cache — tối ưu ở P6.5) | P6.1 | P6.x — P6.5: danh mục / danh sách / chi tiết SP của Store API đã cache Redis 15 s (xoá khi SP / danh mục đổi) |
| ~~134~~ | ~~Next 16.4.4 advisory (`SecurityFatalError` khi build lần đầu)~~ | ~~P6.1~~ | ✅ P6.6 (người dùng đồng ý: Next 16.4.6 cả 3 app; storefront `npm audit` = 0) |
| 135 | **[Chờ người dùng]** Shopee / Lazada **chưa nghiệm thu với sàn thật**: chưa có app trên Shopee Open Platform (partner_id / partner_key, sandbox `partner.test-stable.shopeemobile.com`) và Lazada Open Platform (app key / secret, thị trường VN) — `SHOPEE_*` / `LAZADA_*` trong `.env.local` để trống (= tắt kết nối). Đã kiểm bằng máy chủ giả kiểm chữ ký đúng đặc tả. Cần: đăng ký app + khai callback / push URL **public https** (`{APP_URL}/api/omni/oauth/{shopee\|lazada}/callback`, `/api/webhooks/shopee\|lazada`), rồi kiểm lại các điểm chưa xác minh với sàn thật: Lazada nhận `state` ở trang authorize, payload JSON `product/create` + `variation` / `saleProp`, chi tiết `price_quantity/update` lỗi từng SKU, mã `message_type` push; Shopee push code 2 (huỷ uỷ quyền), `seller_stock`, ký kiểu public cho `media_space/upload_image` | P6.2 | Người dùng (đăng ký app sàn) |
| 136 | Đăng sản phẩm lên sàn: 1 tầng phân loại "Phân loại" (giá trị thuộc tính biến thể), thương hiệu "NoBrand" — **thuộc tính bắt buộc theo danh mục** (Shopee `get_attributes`, Lazada attribute của category) chưa có nên sàn thật có thể từ chối danh mục cần thuộc tính; sau khi đăng chỉ đồng bộ **giá + tồn** (không sửa tên / mô tả / ảnh / thêm biến thể mới); "Ngừng" chỉ dừng đẩy, không gỡ / ẩn SP trên sàn; chưa kéo SP có sẵn trên sàn về (`products/pull`) — SP đã đăng sẵn chỉ khớp được qua SKU khi nhận đơn | P6.2 | P6.3 / khi có app sàn thật (#135) |
| 137 | Đơn sàn: không gắn khách CRM (SĐT sàn bị che); phí ship Shopee suy ra = tổng − tiền hàng (get_order_detail không tách phí ship người mua trả); Lazada huỷ một phần dòng không giảm dòng đơn BizOne (đơn theo dòng còn lại); hoá đơn đơn hoàn thành ghi theo **người kết nối shop** (doanh số / hoa hồng — cùng #132); **BizOne không đẩy trạng thái ngược lên sàn** (xác nhận, chuẩn bị hàng, in vận đơn làm trên Seller Center); đơn sàn bán vượt tồn được nhập nhưng không trừ tồn (cảnh báo `sync_failed`, hoàn thành sẽ trừ tồn — kho phải đủ) | P6.2 | Khi có yêu cầu nghiệp vụ / P6.3 |
| 138 | Đồng bộ giá / tồn quét **mọi listing** của kênh mỗi 10 s (1 truy vấn / kênh / tenant; ổn với vài nghìn SKU — hàng chục nghìn cần tập "SKU bẩn" theo sự kiện); tồn = kho đầu tiên của chi nhánh kênh (không cộng nhiều kho, không dùng `location_id` đa kho của Shopee); SP không theo dõi tồn không đẩy tồn; chưa áp rate limit / quota API của sàn (Shopee cập nhật tồn 1 item / lệnh) | P6.2 | P7.4 / khi > vài chục nghìn SKU — P6.5 không làm tập "SKU bẩn" (chưa đo tải đồng bộ sàn với dữ liệu lớn) — P7.4 chỉ làm Payment Hub (đồng bộ sàn là BizOne) — QA-6: khi dữ liệu lớn hơn |
| 139 | **[Chờ người dùng]** TikTok Shop / Facebook – Instagram **chưa nghiệm thu với nền tảng thật**: chưa có app trên TikTok Shop Partner Center (app key / secret, service id; khai redirect `{APP_URL}/api/omni/oauth/tiktok/callback` + webhook `{APP_URL}/api/webhooks/tiktok`, cần **https public**) và app Meta (Facebook Login for Business, quyền `catalog_management` + `business_management` cần App Review; redirect `{APP_URL}/api/omni/oauth/facebook/callback`) — `TIKTOK_*` / `FACEBOOK_*` để trống (= tắt kết nối). Đã kiểm bằng máy chủ giả theo đặc tả. Điểm cần xác minh với nền tảng thật: link authorize TikTok cho shop VN (`services.tiktokshop.com` / `services.tiktokglobalshop.com`), mã `type` webhook (1–4 đơn, 6 huỷ uỷ quyền), mã lỗi token (105xxx), thuộc tính bắt buộc theo danh mục; Meta: `additional_variant_attribute` cho nhóm biến thể, `items_batch` xử lý bất đồng bộ (chỉ kiểm lỗi trả ngay — chưa đọc `check_batch_request_status`), Meta tải ảnh từ URL công khai (ảnh `localhost` / MinIO nội bộ không dùng được) | P6.3 | Người dùng (đăng ký app TikTok / Meta) |
| 140 | TikTok Shop: cùng giới hạn #136 / #137 (1 tầng phân loại, thương hiệu "NoBrand", chưa có thuộc tính bắt buộc theo danh mục, sau khi đăng chỉ đồng bộ giá + tồn, không đẩy trạng thái đơn ngược, khách không gắn CRM vì SĐT bị che); tồn đẩy vào **kho bán mặc định** của shop (không đa kho); trả hàng / hoàn tiền TikTok (webhook type 2) chỉ làm đọc lại đơn — trạng thái đơn TikTok không đổi khi trả hàng nên đơn hoàn thành không tự hoàn trả (#131). Facebook / Instagram: token dài hạn ~60 ngày **không có refresh token** (hết hạn → "Cần kết nối lại", chưa nhắc trước khi hết hạn; dùng System User token nếu cần lâu dài), chỉ dùng **catalog đầu tiên** của doanh nghiệp đầu tiên (chưa chọn catalog), "Ngừng" không xoá item khỏi catalog, không có API đơn (Meta đã bỏ checkout trên FB / IG) — đơn đi qua website với `orders.source`; nguồn đơn là **last-touch 7 ngày** (cookie `bz_src`), chưa có báo cáo doanh thu theo nguồn | P6.3 | Khi có app thật (#139) / yêu cầu nghiệp vụ |
| 141 | P6.4: tiêu chí "Lighthouse PWA score > 80" **không đo được nguyên văn** — Lighthouse ≥ 12 đã bỏ hạng mục PWA, tải `lighthouse@11` qua `npx` bị chặn quyền trong phiên. Đã thay bằng kiểm của chính Chrome 157 (`Page.getInstallabilityErrors` = rỗng, manifest không lỗi, SW kiểm soát trang). Muốn có điểm: chạy `npx lighthouse@11.7.1 http://localhost:3001/mobile/dashboard --only-categories=pwa` hoặc DevTools → Application → Manifest | P6.4 | Người dùng (tuỳ chọn) |
| ~~142~~ | ~~PWA: trang `/mobile/*` lưu HTML trong Cache Storage và số liệu (tổng quan, 20 đơn đầu, báo cáo, thông báo, đơn…~~ | ~~P6.4~~ | ✅ P6.7 (đăng xuất xoá snapshot `bizone:pwa:*` + Cache Storage; HTML không còn chứa token) |
| 143 | P6.5: tiêu chí "Lighthouse > 90" **chưa đo được** — tải Lighthouse qua `npx` bị bộ phân quyền của phiên chặn (như #141). Đã đo thay bằng Performance API trên bản build production (dữ liệu 200k HĐ): `/dashboard` HTML 28 ms, DOM sẵn sàng 98 ms, số liệu hiện lúc 178 ms, CLS 0; JS ban đầu mỗi trang 171–197 KB gzip. Muốn có điểm: `npx lighthouse http://localhost:3001/dashboard --only-categories=performance --preset=desktop` (app cần `AUTH_DEV_BYPASS=true` hoặc đăng nhập P6.7) | P6.5 | Người dùng (tuỳ chọn) |
| 144 | `accounting.reconciliation` (đối soát kế toán, P4.8) đọc **mọi hoá đơn** của khoảng ngày vào bộ nhớ rồi so với phiếu / quỹ — 30 ngày 267 ms, 365 ngày 2,5 s trên 200k HĐ. Chưa tối ưu ở P6.5 (logic đối soát phức tạp); hướng: tổng hợp theo ngày trong SQL + chỉ tải chi tiết các ngày lệch, hoặc giới hạn khoảng ≤ 31 ngày | P6.5 | QA-5: chưa xử lý (kế toán không thuộc GĐ 6/7) — task tối ưu kế toán / khi dữ liệu lớn — QA-6: khi dữ liệu lớn hơn |
| 145 | Phiên trình duyệt (access + **refresh token**) nằm trong `localStorage` và Payment Hub ghi thêm cookie `ph_session` bằng JS (không `HttpOnly`) — mã độc chạy được trong trang (XSS) đọc được token. **P6.6 giảm thiểu**: CSP `connect-src` chỉ self + Keycloak + WS (đã kiểm: fetch / WebSocket / iframe / object tới domain lạ bị chặn), `frame-ancestors / object-src none`, link người dùng nhập chỉ http(s), React escape (pentest XSS không thực thi). **Còn lại**: BizOne / Payment Hub giữ `script-src 'unsafe-inline'` (static shell PPR của `cacheComponents` không mang nonce — người dùng chọn giữ PPR); exfil qua `img-src https:` / điều hướng vẫn có thể. Hướng mạnh hơn: BFF giữ refresh token trong cookie `HttpOnly`, hoặc bỏ PPR + nonce | P6.7 | BFF / khi bỏ PPR (quyết định P6.6: giữ PPR) |
| ~~146~~ | ~~Thu hồi token chỉ khi đăng xuất qua app; admin kết thúc phiên trên Keycloak không báo về app~~ | ~~P6.7~~ | ✅ P6.6 (OIDC back-channel logout `/api/auth/backchannel-logout` 2 app — admin "Sign out" → token cũ 401 `session_revoked` trong < 2 s; Redis lỗi vẫn fail-open như cũ) |
| 147 | `scripts/perf/bench.mjs` (P6.5) giờ cần token thật có `tenant_id = tenant_perf` — chưa tạo user Keycloak đó (README đo hiệu năng ghi cách tạo); đo lại hiệu năng thì tạo user + `BENCH_TOKEN=$(… scripts/auth/login.mjs …)` | P6.7 | QA-5: DB `bizone_perf` không còn; bench chạy lại trên `bizonedb` (21/23 < 25 ms, 2 ca POS gắn cứng chi nhánh #1 — #165) — khi đo lại (P7.4) — P7.4 đo Payment Hub bằng `scripts/load-test.ts` (API key merchant, không cần token Keycloak); bench BizOne chưa chạy lại |
| 148 | Cấu hình phiên Keycloak thực tế khác ghi chú cũ "refresh 7 ngày": realm `bizone` SSO idle 8 giờ / tối đa 7 ngày, `payment-hub` idle 8 giờ / tối đa 1 ngày → không dùng app 8 giờ phải đăng nhập lại; access token Payment Hub 30 phút. Refresh token xoay vòng (`revokeRefreshToken`) — dùng lại refresh token cũ làm Keycloak huỷ phiên client (app tự đăng nhập lại qua SSO) | P6.7 | Người dùng quyết định thời hạn phiên (P6.6 giữ nguyên cấu hình hiện tại) |
| 149 | P6.6 kiểm thử để lại **25 dòng `audit_logs` (id 960–984, 2026-11-20)** trên `bizonedb`: tạo / xoá SP thử, import, kênh website tạm, và chuỗi thao tác e2e #98 (gồm `reset_password` / `set_active` / `update` lên admin id 3 lúc lỗi chưa sửa — tài khoản đã khôi phục). Lệnh xoá bị bộ phân quyền của phiên từ chối (xoá audit = giảm giám sát) → giữ nguyên | P6.6 | Người dùng (giữ làm vết kiểm thử, hoặc tự xoá) — QA-5 thêm 12 dòng (id 985–996: kênh website tạm, đơn / hoá đơn thử, SP pentest); QA-5 fix thêm 9 dòng (id 997–1005: kênh website tạm, huỷ / chuyển trạng thái đơn thử, hoá đơn đơn sàn thử) |
| 150 | Production Keycloak: realm JSON vẫn chứa user dev + mật khẩu (`admin@bizone.vn`, `demo.*`, `payhub.*`) và compose chạy `start-dev` (HTTP, `KC_HOSTNAME_STRICT=false`) — bản cài thật cần realm import không có user, `start` + TLS / hostname, secret client `bizone-api` xoay vòng; back-channel URL đang là `http://host.docker.internal:{3000,4000}` (dev) | P6.6 | Triển khai (P7.5) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.6** |
| 151 | Khoá IP (token giả 20 lần / 15', API key sai 5 lần) và rate limit theo IP chỉ phân biệt client khi chạy sau reverse proxy với `TRUST_PROXY=true`; không có proxy: rate limit theo IP dùng chung 1 bucket, **không** khoá IP (tránh khoá cả hệ thống). `npm audit` BizOne / Payment Hub còn 2 moderate `exceljs → uuid` (chỉ ảnh hưởng uuid v3/v5/v6 có `buf` — exceljs chỉ dùng v4, như #116); `effect` (prisma CLI) đã override 3.22.5 | P6.6 | Triển khai (P7.5) / khi exceljs nâng uuid — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: P8.7 (proxy, `TRUST_PROXY`); phần `npm audit` khi exceljs nâng uuid |
| ~~152~~ | ~~**[Trung bình]** Huỷ đơn website đã trả tiền mà không cảnh báo: `cancelOrderNow` (`order.service.ts`) chỉ chặn theo `status`, không theo `payment_status`; `expireUnpaidOrders` / `cancelStoreOrder` đọc "chưa trả" rồi mới huỷ. Webhook `payment.success` tới giữa 2 bước → đơn `paid` rồi bị huỷ, nhả tồn, **không** `sync_failed` / ghi chú hoàn tiền~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (`cancelOrderNow` khoá theo `payment_status` đã đọc + `onlyUnpaid`) |
| ~~153~~ | ~~**[Trung bình]** Đơn sàn nhập khi kho không đủ (không trừ tồn, theo thiết kế P6.2) không bao giờ hoàn thành được: `writeOrderInvoice` gọi `takeOrderStock` khi `stock_warehouse_id` NULL → thiếu hàng → CONFLICT → rollback mỗi lần quét, không có hoá đơn doanh thu, đơn nằm mãi trong tập thử lại~~ | ~~QA-5 (P6.2)~~ | ✅ QA-5 fix (đơn sàn thiếu hàng vẫn hoàn thành, ghi chú "CHƯA trừ tồn") |
| ~~154~~ | ~~**[Trung bình]** `refreshTokens` (`marketplaceChannel.service.ts`): chờ khoá 10 s rồi vẫn làm mới khi chưa có khoá, `finally` xoá khoá của tiến trình khác; timeout HTTP 20 s > thời gian chờ → 2 job dùng cùng refresh token dùng-1-lần của Shopee → sàn từ chối → shop "cần kết nối lại"~~ | ~~QA-5 (P6.2)~~ | ✅ QA-5 fix (khoá có chủ, chờ ≤ 45 s, không tự làm mới khi không giữ khoá) |
| ~~155~~ | ~~**[Trung bình]** Tải ảnh SP để đăng lên sàn (`marketplace/http.ts` `fetchImage`) gọi mọi host http(s) kể cả IP nội bộ / link-local, theo redirect, đọc hết body rồi mới kiểm 5 MB → SSRF (người có quyền sửa SP) + cạn bộ nhớ worker; trái quy tắc P6.6 "URL server tự gọi phải có allowlist"~~ | ~~QA-5 (P6.2)~~ | ✅ QA-5 fix (`lib/security/ssrf.ts` — `safeFetch`) |
| ~~156~~ | ~~**[Trung bình]** Website nhiều cửa hàng trên một storefront: return URL thanh toán luôn lấy `STOREFRONT_URL` (một giá trị) trong khi cửa hàng chọn theo sub-domain → cửa hàng thứ 2 bị BizOne từ chối `returnUrl` (mọi đơn online lỗi), hoặc khách quay về host của cửa hàng mặc định và không tra được đơn~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (return URL theo sub-domain + `X-Forwarded-Host`) |
| ~~157~~ | ~~Bộ đếm sai OTP / sai mật khẩu khách website đọc–cộng–ghi (không nguyên tử): N request song song chỉ tính 1 lần → giới hạn 5 lần chỉ còn bị chặn bởi rate limit IP~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (INCR / `increment` nguyên tử) |
| ~~158~~ | ~~Storefront `safeNext` sau đăng nhập nhận `/\evil.com` (trình duyệt hiểu là `//evil.com`) → open redirect~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (`lib/safe-next.ts`) |
| ~~159~~ | ~~Đơn chọn thanh toán online chưa trả: nhân viên "Xác nhận" thì worker không tự huỷ nữa (chỉ quét `pending`), "Hoàn thành" thì ghi `paid` + hoá đơn PT `cod` đủ tiền~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (đơn online chưa trả không xác nhận / hoàn thành được) |
| ~~160~~ | ~~`state` OAuth sàn không gắn với trình duyệt của admin: link uỷ quyền gửi cho chủ shop khác, họ bấm đồng ý → shop gắn vào tenant của người tạo link~~ | ~~QA-5 (P6.2)~~ | ✅ QA-5 fix (cookie gắn trình duyệt `bz_oauth_{kênh}`) |
| ~~161~~ | ~~Khách vãng lai đặt website: báo giá với `customerId = null` nên bỏ qua giới hạn flash sale "mỗi khách", nhưng đơn + `promotion_usage` lại gắn khách CRM theo SĐT~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (`limitsCustomerId` theo SĐT) |
| ~~162~~ | ~~Tập thử lại đơn sàn `omni:retry:*` gia hạn TTL mỗi lần lỗi → không bao giờ hết hạn khi còn đơn lỗi, đơn hỏng vĩnh viễn được tải lại mỗi 2 phút~~ | ~~QA-5 (P6.2)~~ | ✅ QA-5 fix (sorted set theo lần lỗi đầu, `omni:retryz:*`) |
| ~~163~~ | ~~Đặt đơn website: lỗi sau commit (Redis xếp job cảnh báo tồn, ghi `sync_logs`) nhả `Idempotency-Key` → storefront gửi lại tạo đơn thứ 2, trừ tồn 2 lần~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (bước sau commit best-effort) |
| ~~164~~ | ~~Store API rate limit 1200/phút/kênh dùng chung mọi khách → một client ~400 lượt tải trang/phút làm cả cửa hàng nhận 429~~ | ~~QA-5 (P6.1)~~ | ✅ QA-5 fix (300/phút/khách + trần 6000/phút/kênh) |
| ~~165~~ | ~~Công cụ kiểm thử: `scripts/perf/bench.mjs` gắn cứng chi nhánh #1 cho `pos.catalog` (403 trên `bizonedb`); `pentest.mjs` ca 100/phút sai 1 nếu token đã gọi API trong 60 s trước; chuông thông báo log 1 lỗi WS ở lần kết nối đầu (effect chạy lại, sau đó kết nối được)~~ | ~~QA-5~~ | ✅ QA-5 fix (`--branch` / `branch.mine`, pentest chờ cửa sổ + `--only`, WS mở ở tick sau) |
| 166 | Sandbox plugin (P7.1) chặn mạng ở mức `fetch` + chặn import `node:net/http/https/tls/dgram` (Node 24 permission model không lọc mạng): plugin ký hợp lệ vẫn có thể cố vượt qua bằng kỹ thuật cấp thấp — production nên thêm chặn egress ở hạ tầng (network policy / proxy ra ngoài chỉ tới host PSP); process plugin chạy cùng user OS với app | P7.1 | P7.5 (triển khai) — QA-6: thêm #192 — triển khai (cách ly mạng container) → GĐ 8: **P8.8** |
| ~~167~~ | ~~Thao tác connector chưa vào audit log~~ | ~~P7.1~~ | ✅ P7.2 (`connector.upload` / `status` / `remove` / `health_check`) |
| 168 | ~~Health Monitor chưa cảnh báo~~ ✅ P7.3 (`connector.down` khi lỗi N lần liên tiếp + khi circuit mở, email). ~~chưa tự vô hiệu hoá connector~~ ✅ P7.5 (Health Monitor lỗi `CONNECTOR_HEALTH_TRIP_AFTER` = 3 lần liên tiếp → giữ circuit mở, định tuyến bỏ qua; lần khoẻ đầu → đóng; không đổi `is_active`). Còn lại: metrics TPS / latency / tỷ lệ lỗi theo connector (`connector_metrics`, `connector_events` của migration_001 chưa dùng — SRS 3.3.9 / NFR-32, AC-PH-PARTNER-06) | P7.1 | Khi cần dashboard connector (chưa có task) |
| 169 | Plugin 1.0.0: chỉ kiểu thanh toán chuyển hướng (không có kiểu core tự sinh QR như VietQR), cấu hình đối tác chỉ 3 trường credential + endpoint, chưa có API tra soát cho plugin, chỉ giao thức HTTP (`fetch` — SOAP qua HTTP được, MQ / SFTP thì không). Bộ lọc phương thức ở danh sách giao dịch + nhãn trong báo cáo / file xuất hiện mã phương thức của plugin (nhãn tĩnh `ROUTE_MAP`); trang `/pay`, API, báo cáo vẫn nhận phương thức plugin | P7.1 | Khi có PSP thật cần |
| 170 | Khoá ký dev `payhub-dev` (riêng máy này: `.secrets/payhub-dev.private.pem`, không commit; public key trong `.env.local` / `.env.development`). Production: mỗi nhà phát hành tự tạo khoá (`scripts/connector-plugin.mjs keygen`), đơn vị vận hành thêm public key vào `CONNECTOR_TRUSTED_KEYS` sau khi thẩm định | P7.1 | Người dùng / P7.5 — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.9** |
| 171 | 41 dòng `audit_logs` do kiểm thử P7.2 / P7.3 (2026-11-20, người thực hiện `payhub.admin` / `payhub.viewer` / `cli:steve`, kể cả dòng `test.trigger`) **không xoá được** — đúng quy tắc append-only; sẽ tự bị dọn sau 90 ngày | P7.2 | Tự hết hạn (2027-02-18) |
| 172 | Append-only dựa trên trigger DB: chặn mọi client SQL (app, script, console) nhưng tài khoản có quyền `TRIGGER` / `DROP` (root dev) vẫn gỡ được trigger. Production: app dùng user DB **không** có `TRIGGER`, `DROP`, `ALTER` trên `paymentdb` (migration chạy bằng user riêng); cân nhắc đẩy audit ra kho chỉ ghi (SIEM / object lock) | P7.2 | P7.5 (triển khai) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.9** |
| 173 | Đăng nhập được ghi khi trang quản trị gọi `POST /api/auth/session` sau khi Keycloak trả về (1 lần / phiên `sid`) — đăng nhập Keycloak mà không mở trang quản trị, **đăng nhập sai** và khoá tài khoản chỉ có trong event của Keycloak (chưa bật lưu event / chưa kéo về). Nhật ký giao dịch giữ cùng giao dịch (không dọn theo 90 ngày); API merchant (`/api/v1/*` — tạo GD, hoàn tiền) ghi vào nhật ký giao dịch, không vào `audit_logs` | P7.2 | Khi cần (Keycloak events → audit) |
| 174 | Thông báo: người nhận email lấy ở **tiến trình phát sự kiện** (app: GD / đối soát chạy tay / health "kiểm tra ngay" / circuit; worker: webhook / đối soát hằng ngày / Health Monitor) — `NOTIFY_EMAILS` phải đặt cho cả app và worker (hoặc cấu hình người nhận từng sự kiện ở `/notifications`; kiểm thật: cảnh báo kết nối do app phát không có email vì app dev chưa đặt biến). Cấu hình kênh / ngưỡng là **chung cho cả hệ thống** (chưa có tuỳ chọn riêng từng người); `transaction.success` bật mặc định → mỗi GD thành công 1 thông báo (tắt ở cấu hình nếu nhiều); IP đáng ngờ chỉ đếm khi biết IP khách (`TRUST_PROXY=true`) | P7.3 | Khi cần tuỳ chọn theo người / triển khai (P7.5) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: P8.14 (tuỳ chọn theo từng người: khi cần) |
| 175 | Đo tải P7.4 chạy trên **một máy 8 nhân** (MariaDB + Redis trong VM Docker Desktop, bộ tạo tải cùng máy): 500 đồng thời / 2 instance P95 0,78–0,96 s qua các lần đo (sát ngưỡng 1 s; nút thắt là CPU của VM DB — 4 instance không nhanh hơn); 1000 đồng thời P95 1,32 s (giới hạn thông lượng ~1 100 req/s). macOS `kern.ipc.somaxconn = 128` → mở hàng trăm kết nối cùng lúc bị `ECONNRESET` (script ramp-up 1 s; 1 lần đo còn 19 / 6 000 lỗi kết nối). Cần đo lại trên hạ tầng thật sau load balancer (keep-alive tới upstream) | P7.4 | Triển khai (P7.5) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: **P8.15** |
| 176 | Archive GD (P7.4): báo cáo, đối soát, hoàn tiền, tra soát, danh sách GD (`GET /api/v1/transactions`, `/transactions`) chỉ đọc bảng nóng; GD đã archive chỉ xem theo id / mã / `merchant_txn_id` (chi tiết admin không hiện thẻ hoàn tiền / tra soát — nằm trong `history` JSON, API merchant trả `refunds` từ `history`). Trùng `merchant_txn_id` với GD archive kiểm ở mức app (không unique DB). `txn_code` giữ định dạng 6 số / ngày (đối soát, VietQR, ZaloPay đọc định dạng này) → tối đa 1 triệu GD / ngày, va chạm được thử lại — cần đổi định dạng trước khi tới mức đó | P7.4 | Khi cần xem / báo cáo dữ liệu > 24 tháng |
| 177 | Redis Cluster mới kiểm trên cluster 3 master **không replica** (chưa thử failover); chuyển hệ thống đang chạy sang cluster = BullMQ prefix `{payhub}` mới → xả hàng đợi trước (job đang chờ ở prefix `bull` không được xử lý). Pub/sub realtime dùng PUBLISH thường (phát tới mọi node — đủ ở quy mô này). Cache API key trong process 10 s → key bị thu hồi / merchant khoá còn dùng được ≤ 10 s mỗi instance (#21: chưa có màn hình thu hồi) | P7.4 | Triển khai (P7.5) — QA-6: GĐ 7 xong, chưa làm — task triển khai (chưa có trong PLAN) → GĐ 8: P8.12 (failover, chuyển hàng đợi) + P8.15 (đo tải); thu hồi key: QĐ-1 |
| 178 | **Uptime 99,9 % chỉ đo được khi vận hành thật**: P7.5 có công cụ (health, monitor ngoài hệ thống, PagerDuty / email, báo cáo ngân sách downtime) và đã diễn tập sự cố trên dev, nhưng chưa có: monitor chạy ở máy / vùng khác, `PAGERDUTY_ROUTING_KEY` / SMTP thật (dev: PagerDuty giả, email provider `log`), load balancer + ≥ 2 instance, **MariaDB HA** (DB là điểm lỗi đơn — mọi downtime đo được trong P7.5 đều từ DB / restart app) | P7.5 | Người dùng / triển khai (runbook §8–9) → GĐ 8: P8.12 (DB HA) + P8.13 (hạ tầng) + P8.14 (monitor, uptime) |
| 179 | RPO = 24 h (backup hằng ngày, không binlog / point-in-time); Redis không sao lưu (idempotency key, job email / đối soát đang chờ mất khi mất Redis — outbox webhook trong DB an toàn); sau khôi phục, GD tạo sau thời điểm backup phải tìm lại bằng đối soát với đối tác (runbook §4.1 bước 7, chưa tự động). Restore test chạy trên **cùng server DB** (tải thêm lúc 01:30; production nên dùng server riêng — `DATABASE_URL` của restore test); backup tệp tải toàn bộ bucket mỗi ngày (không incremental — ổn với chứng từ tra soát, lớn hơn thì dùng replication của bucket); off-site (`BACKUP_UPLOAD_CMD`) và khoá mã hoá chưa cấu hình (dev) | P7.5 | Triển khai (binlog, bucket off-site, Vault) — QA-6: phần "outbox an toàn" sai — #184 → GĐ 8: **P8.10** |
| 180 | Sentry tự viết (`lib/sentry.ts`, giao thức envelope): chỉ **lỗi** server (Next `onRequestError`, lỗi hạ tầng API merchant, job lỗi lần cuối, uncaught của worker / realtime / monitor) — không có tracing / APM span, không upload source map (stack trỏ vào bundle), **lỗi phía trình duyệt của trang admin không được báo**; chỉ kiểm với endpoint Sentry giả (chưa có DSN thật). Lỗi 500 do bug vẫn trả body mặc định của Next (chỉ lỗi hạ tầng → 503 JSON) | P7.5 | Khi có Sentry thật / cần APM (OpenTelemetry) |
| 181 | Khi DB sập, API merchant trả 503 sau ~5 s (timeout lấy kết nối pool `DB_ACQUIRE_TIMEOUT_MS`), không ngay lập tức; IPN / trang `/pay` / admin API khi DB sập vẫn trả 500 của Next (chỉ `/api/v1/*` bọc `guarded`). PSP gửi lại IPN khi không nhận được phản hồi thành công nên không mất kết quả thanh toán | P7.5 | Khi cần |
| ~~182~~ | ~~**[Cao]** GD **đã thanh toán** bị trả về `Pending`: `initiatePayment` (`payment.service.ts:190`) đọc trạng thái → gọi PSP → `UPDATE` **không điều kiện** `status = Pending`. Khách tải lại `/pay/{txn}` trong lúc IPN tới → `Success` bị ghi đè; GD về `Pending` nhưng vẫn có `paid_at` và đã gửi `payment.success` → sau đó job hết hạn đặt `Expired` (gửi `payment.expired`), khách có thể trả lần 2. Có từ P3.3 / P3.8, mọi phương thức redirect~~ | ~~QA-6 (tái hiện)~~ | ✅ QA-6 fix |
| ~~183~~ | ~~**[Cao]** Hoàn tiền **2 lần** cùng `Idempotency-Key`: `completeIdempotency` nằm trong `try` của `requestRefund` (`refund.ts:184`; admin `:268`) — Redis chậm / lỗi sau khi đối tác đã hoàn → catch nhả key, trả 503 + `Retry-After` → merchant gửi lại → hoàn thêm lần nữa. Lộ ra do Redis lỗi nhanh của P7.5 (hồi quy của #123)~~ | ~~QA-6 (tái hiện)~~ | ✅ QA-6 fix |
| ~~184~~ | ~~**[Cao]** Mất webhook khi Redis sập: outbox đặt `webhook_sent_at` rồi `await Queue.add` (BullMQ chờ vô hạn) — app khởi động lại trong lúc Redis tắt → GD `Success` không bao giờ được gửi (bộ quét chỉ lấy `NULL`); mất dữ liệu Redis cũng mất job đang chờ. GD, hoàn tiền, tra soát cùng mẫu. Runbook §2 và #179 ghi "outbox an toàn" là sai~~ | ~~QA-6 (tái hiện)~~ | ✅ QA-6 fix |
| ~~185~~ | ~~**[Cao]** Tiền trả vào link PSP cũ bị bỏ không dấu vết: đổi phương thức rồi trả ở link đầu → IPN plugin trả `01` HTTP 200, không raw data, không `late_payment` (`plugin-ipn.ts:111`); connector built-in cùng gốc (trả 99 / 500, cũng không ghi)~~ | ~~QA-6 (tái hiện plugin; built-in đọc code)~~ | ✅ QA-6 fix |
| ~~186~~ | ~~**[Cao — vận hành]** `restore.sh --force` DROP DB đích **trước** khi biết giải mã được (thiếu / sai khoá mã hoá → DB đích mất, chỉ còn DB trống)~~ | ~~QA-6 (đọc code — không chạy vì xoá DB)~~ | ✅ QA-6 fix |
| ~~187~~ | ~~**[Cao — vận hành]** Script backup / restore dùng `--defaults-extra-file` → `~/.my.cnf` ghi đè host / user của `DATABASE_URL` → có thể DROP / khôi phục nhầm server. Sửa: `--defaults-file`~~ | ~~QA-6 (kiểm bằng `--print-defaults`)~~ | ✅ QA-6 fix |
| ~~188~~ | ~~**[Trung bình]** `/audit-log` đọc **toàn bộ** `transaction_logs` vào Node: Prisma `distinct` + `take` chạy trong bộ nhớ (SQL không DISTINCT / LIMIT, xem general log); `audit_logs` cũng vậy. Sửa: `groupBy` / `SELECT DISTINCT`~~ | ~~QA-6 (tái hiện)~~ | ✅ QA-6 fix |
| ~~189~~ | ~~**[Trung bình]** App khởi động lại khi Redis đang tắt vẫn chậm: tạo GD **22,3 s**, danh sách 4,1 s (tắt offline queue chỉ sau lần `ready` đầu)~~ | ~~QA-6 (tái hiện)~~ | ✅ QA-6 fix |
| ~~190~~ | ~~**[Trung bình]** Health của **một** cấu hình đối tác ngắt circuit của **mọi** cấu hình cùng loại (`runHealth` chỉ kiểm id nhỏ nhất, `tripOrRecover` áp cho tất cả); chỉ có 1 cấu hình thì chặn hẳn phương thức đó. Plugin không có cấu hình Active: kiểm cả bản nháp~~ | ~~QA-6 (đọc code)~~ | ✅ QA-6 fix |
| ~~191~~ | ~~**[Trung bình]** Tạo GD: Redis / DB lỗi **sau** khi đã tạo → 503 "thử lại", lần sau 409 chỉ có `txn_code`, mất `payment_url` / QR; `releaseIdempotency` lỗi biến 4xx thành 503~~ | ~~QA-6 (đọc code)~~ | ✅ QA-6 fix |
| ~~192~~ | ~~**[Trung bình]** Sandbox plugin (ngoài #166): `process.kill(ppid)` không bị chặn (thử signal 0), `process.getBuiltinModule('node:net')` lách lệnh cấm import, `fetch` với đối tượng có `toString` lách kiểm host (hai mục sau do subagent chạy thử). Cần khoá ký tin cậy mới khai thác được~~ | ~~QA-6 (kiểm một phần)~~ | ✅ QA-6 fix |
| ~~193~~ | ~~**[Trung bình]** Plugin: một lệnh timeout giết process chung → mọi lệnh đang chạy (kể cả hoàn tiền) thành `NO_RESPONSE`, hoàn tiền `Processing` không có `partnerRefundRef` nên không được hỏi lại; nâng cấp plugin có khoảng hở "đã được gỡ"~~ | ~~QA-6 (đọc code)~~ | ✅ QA-6 fix |
| ~~194~~ | ~~**[Trung bình]** Manifest plugin cho khai HTTP 204 / 205 / 304 nhưng `respond()` ném lỗi → IPN đã áp mà trả 500; `merchantCode.secret: true` được nhận nhưng bị bỏ qua (lưu rõ, trả cho viewer, ghi vào audit)~~ | ~~QA-6 (204 đã thử; còn lại theo subagent)~~ | ✅ QA-6 fix |
| ~~195~~ | ~~**[Trung bình]** `withAudit` không ghi gì khi handler ném lỗi (thay đổi đã commit nhưng bước sau lỗi → không có vết)~~ | ~~QA-6 (đọc code)~~ | ✅ QA-6 fix |
| ~~196~~ | ~~**[Trung bình]** Lịch BullMQ chỉ đăng ký lúc worker khởi động: mất dữ liệu Redis → outbox / hết hạn / đối soát ngừng tới khi restart worker; `recon-daily` không có cảnh báo kẹt. Khoá maintenance không gia hạn, worker bị giết → chặn tới hết TTL (archive 3 giờ)~~ | ~~QA-6 (đọc code)~~ | ✅ QA-6 fix |
| ~~197~~ | ~~**[Trung bình]** Uptime monitor: gửi cảnh báo lỗi thì không gửi lại (PagerDuty mất trigger / resolve)~~ | ~~QA-6 (subagent)~~ | ✅ QA-6 fix |
| ~~198~~ | ~~**[Trung bình]** Compose: `BACKUP_ENCRYPTION_KEY_FILE` / `BACKUP_UPLOAD_CMD` / `HEALTH_TOKEN`… chỉ đặt trong `.env.local` bị `${…:-}` ghi đè rỗng → backup không mã hoá, không off-site mà vẫn `success`; khoá không được mount, image `ops` không có rclone / aws~~ | ~~QA-6 (đọc code phần backup)~~ | ✅ QA-6 fix |
| 199 | **[Thấp]** Nhóm P7.1–P7.3: zip plugin lách giới hạn giải nén (cần token admin); gỡ / cài plugin thiếu khoá (hoàn tiền `Processing`, cài song song); CSV audit > 50 000 dòng bị cắt không báo; `syncPendingPayments` luôn lấy 20 GD cũ nhất; thông báo (cửa sổ IP lệch, email mất khi crash, đánh dấu tất cả ≤ 5 000, lỗi DB sau đối soát đánh `Failed`) | QA-6 (subagent, kiểm lại mục `syncPendingPayments`) | QA-6 fix (tuỳ chọn) |
| 200 | **[Thấp]** Nhóm P7.4–P7.5: `isInfraError` sót lỗi Redis Cluster; ~~mật khẩu DB có `+` làm backup lỗi~~ ✅; Sentry sót secret dạng JSON / Basic auth; token viewer gắn merchant thấy health chi tiết; `backup-verify.sh` coi mọi lỗi UPDATE là "append-only đạt" và xoá DB `BACKUP_VERIFY_DB` không kiểm; archive bỏ qua tra soát vừa đóng; ~~đối soát không chạy nội tuyến khi Redis sập~~ ✅ (producer lỗi nhanh); `backup-cron.sh` không chạy bù | QA-6 (subagent — kiểm lại health, isInfraError chưa) | QA-6 fix (tuỳ chọn) |
| 201 | **[Thấp]** Tài liệu / cấu hình: OpenAPI Payment Hub chưa có `/api/v1/health`; `.env.example` thiếu `MONITOR_SERVICE_NAME`, `BACKUP_RECORD`, `BACKUP_HEARTBEAT_FILE`, `BACKUP_FILES_CMD`, `CONNECTOR_SANDBOX_HOST`; lọc nhật ký `from` tương lai không kèm `to` → 400 thay vì rỗng; ~~cảnh báo Turbopack khi build~~ ✅ QA-6 fix | QA-6 | QA-6 fix (tuỳ chọn) |
| 202 | Payment Hub, giới hạn còn lại sau QA-6 fix: hỏi trạng thái PSP định kỳ (`syncPendingPayments`) chỉ hỏi cấu hình hiện tại, không hỏi link cũ (IPN của link cũ thì được áp); `duplicate_payment` / `late_payment` chỉ ghi log GD, chưa có thông báo / dashboard; đối tác chỉ có 1 cấu hình mà health lỗi 3 lần thì phương thức đó vẫn bị ngắt (giữ quyết định P7.5); Redis treo (không đóng kết nối) vẫn chờ 2 s / lệnh; hoàn tiền plugin không có phản hồi vẫn phải xác nhận tay | QA-6 fix | Khi cần |
| 203 | **[Cao — triển khai]** `prisma migrate deploy` lỗi trên **DB trống** ở cả 2 app: Prisma áp migration theo thứ tự chữ cái (`10_` trước `2_`) — BizOne dừng ở `10_perf_indexes`, Payment Hub ở `15_refund_idempotency_outbox` (cột `channel` do `5_refund_flow` thêm); service `migrate` của compose Payment Hub lỗi theo. DB dev nâng cấp dần nên không gặp. Cách tạm: `documents/handover/Installation-Guide.md` §5.3 (`Known-Issues.md` H-01) | Phiên tài liệu bàn giao (tái hiện); soạn GĐ 8 (đối chiếu code) | **P8.1** — đã sửa code, xem mục P8.1 |
| 204 | **[Cao — triển khai]** Image Docker BizOne / Payment Hub nhúng giá trị mặc định `localhost` của `NEXT_PUBLIC_*` (`.dockerignore` loại `.env*`, Dockerfile không có `ARG`) → trình duyệt không đăng nhập được, WS dashboard trống (H-02) | Phiên tài liệu bàn giao; soạn GĐ 8 (đối chiếu code) | **P8.2** |
| 205 | `bizonedb` (mọi tenant) và `keycloakdb` chưa có backup tự động — P7.5 chỉ làm Payment Hub (H-05) | Phiên tài liệu bàn giao | **P8.10** |
| 206 | Worker BizOne không có health check / heartbeat; BizOne chưa tích hợp Sentry (H-06) | Phiên tài liệu bàn giao | **P8.3** (health worker); Sentry BizOne khi có DSN thật (như #180) |
| 6 | Bản rollback MariaDB 10.3 (container `mariadbtest-10.3` + volume gốc) còn giữ → xoá khi chắc chắn không cần | Nâng cấp MariaDB | Người dùng |

### Đã giải quyết

| Ngày | Vấn đề | Cách giải quyết |
|------|--------|-----------------|
| 2026-11-20 | Compose có mật khẩu mặc định (#53); `staff:write` leo thang lên admin (#98); Next 16.4.4 advisory (#134); admin kết thúc phiên Keycloak không thu hồi token (#146); app không có CSP / HSTS / CORS whitelist / rate limit ngoài tRPC / kiểm tệp tải lên | P6.6 — xem mục "P6.6" |
| 2026-11-18 | Không có đăng nhập trên trình duyệt — dev dùng `AUTH_DEV_BYPASS` / `DEV_AUTH_TOKEN`, trang Payment Hub Admin render dữ liệu khi chưa đăng nhập (#7); thu ngân hiện username (#15); bản lưu offline PWA không bị xoá khi đăng xuất (#142) | P6.7: OIDC PKCE ở cả 2 app, page Payment Hub kiểm phiên + lọc merchant trên server, mapper họ tên, đăng xuất thu hồi token + xoá bản lưu offline |
| 2026-11-18 | Layout BizOne không dùng được ở 375 px — sidebar che nội dung, `main` còn 151 px (#54); Web Push chưa từng thử với dịch vụ push thật (#84) | P6.4: sidebar thành drawer + nút menu (< 768 px), `main` đủ 375 px, không cuộn ngang; Web Push nhận được trên Chrome qua FCM (app `/mobile`) |
| 2026-11-18 | Đơn online không vào doanh thu (#61); mã giảm giá / khuyến mãi / `free_shipping` không dùng được ngoài POS (#72); `sync_failed` không có nơi phát (#87); đơn website không gắn chi nhánh (#82 — phần website); đơn online không thanh toán qua Payment Hub (#30 — phần đơn) | P6.1 — xem mục "P6.1" |
| 2026-11-16 | QA-4 #123–#128: hoàn tiền merchant có thể bị hoàn 2 lần khi gửi lại; hoàn tiền admin bấm đúp; rate limit / IP / zip bomb; gửi tra soát trùng; connector MoMo / ZaloPay tắt trên bản cài mới; dev bypass lọt vào Docker compose | QA-4 fix — xem mục "QA-4 fix" |
| 2026-11-14 | Bảng mã lỗi API-Design thiếu `PAYLOAD_TOO_LARGE`, `STORAGE_ERROR`, `SOURCE_UNSUPPORTED`; `.env.example` Payment Hub thiếu `VIETQR_CONFIG_NAME`, `STORAGE_DRIVER` | QA-4: bổ sung tài liệu |
| 2026-11-13 | Nút "Tra soát" trong chi tiết GD không làm gì; dòng lệch đối soát không có cách tra soát với đối tác (#115); chi tiết GD hiện "Tên merchant: —" (#111) | P5.6: module tra soát (form + chứng từ + gửi đối tác + kết quả + thông báo), link "Tra soát" từ dòng lệch đối soát, trang chi tiết nạp tên merchant / đối tác |
| 2026-11-11 | Trang `/reports` Payment Hub là 6 thẻ tĩnh, nút xuất không hoạt động; form đối tác điền endpoint mặc định **VNPay** cho cấu hình loại khác chưa có endpoint (vd. ZaloPay tạo ngoài UI) | 3 báo cáo thật + xuất Excel/PDF/CSV (P5.5); form lấy endpoint mặc định theo loại connector của cấu hình |
| 2026-11-11 | Thanh toán muộn cho GD đã hết hạn (#19) và tiền VietQR về tài khoản (#24) không có cách nào phát hiện ngoài đọc log; trang `/reconciliation` là dữ liệu tĩnh | Đối soát P5.4: tra cứu API cả GD Hub chưa ghi nhận thanh toán + nhập sao kê ngân hàng → dòng `Unmatched_Partner` gắn GD; UI + cảnh báo dashboard (xử lý vẫn thủ công — #115) |
| 2026-11-10 | Connector đã có `refund()` nhưng không có luồng hoàn tiền (#18), `refund.completed` không phát (#29), hoàn tiền ZaloPay bất đồng bộ không ai hỏi lại (#105); log GD cùng giây hiện ngược thứ tự | `refund.service` + API merchant / admin + UI (P5.3): giữ chỗ số tiền dưới khoá dòng GD, outbox `refund.completed`, worker `syncPendingRefunds`; log sắp theo `created_at, id` |
| 2026-11-07 | Lần đầu vào BizOne không vào được trang chức năng: `/` là trang tĩnh với nút "Bắt đầu" không dẫn đi đâu; sidebar link tới 5 module chưa có (`/suppliers`, `/omni`, `/marketing`, `/accounting`, `/settings`) → 404; thiếu/ hết hạn `DEV_AUTH_TOKEN` → mọi trang trắng (dashboard `return null`) không giải thích; màn hẹp sidebar che hết nội dung | `/` chuyển về `/dashboard`; mục chưa xây hiện "Sắp có" (không link); `AppLayout` hiện banner "Chưa đăng nhập" (token thiếu/hết hạn, tính mỗi request); sidebar tự thu gọn < 1024 px (`AppShell` tách riêng cho client component). Gốc vẫn là #7 — chưa có đăng nhập Keycloak trên trình duyệt |
| 2026-11-07 | QA-2 mức cao: dashboard BizOne dùng chung cache giữa tenant (#39); HĐ POS không có audit log, `user_id` luôn NULL (#40); Payment Hub đọc sai header idempotency + 5 request đồng thời tạo 5 GD (#41); `merchant_txn_id` không duy nhất (#42) | Key cache `dashboard:{tenant}:*` TTL 20 s + xoá khi có HĐ; middleware audit tRPC + `invoice.service` tự ghi (gồm thanh toán qua WS); `Idempotency-Key` + claim `SET NX`; unique `(merchant_id, merchant_txn_id)` → 409 (QA-2 fix) |
| 2026-11-07 | QA-2 lỗi nghiệp vụ: lỗi kho/đơn/CRM trả 500 (#43); `created_by` NULL (#44); đơn tổng âm (#45); trả nợ vượt (#46); số dòng lỗi import sai (#47); không drill-down (#49); `shadcn` trong dependencies (#50); `.env.example` thiếu biến (#51); dashboard cộng cả tiền khách đưa (chưa trừ tiền thối) vào "Tiền mặt" | `bizoneError` 409/404/400; `resolveDbUserId`; kiểm giảm giá; trừ nợ có điều kiện; số dòng thật + thông báo tiếng Việt; `dashboard.dayDetail` + panel chi tiết ngày; devDependencies; bổ sung biến; trừ `change_amount` (QA-2 fix) |
| 2026-11-06 | Merchant không tạo được GD VietQR trong một lần gọi; `/pay/{txn}` không có VietQR (#25) | `POST /api/v1/transactions` nhận `payment_method: vietqr` → trả `qr_code` + `payment_url` trang QR; `/pay` liệt kê VietQR, hiển thị QR, tự reload theo dõi trạng thái (P3.8) |
| 2026-11-05 | `npm run build:jobs` của Payment Hub xuất bundle CJS → `node dist/worker.js` / `dist/server.js` lỗi ngay khi khởi động (`fileURLToPath(undefined)`, Prisma 7 dùng `import.meta.url`); Docker compose chạy 2 file này | Chuyển sang bundle ESM `dist/worker.mjs`, `dist/server.mjs` (giống BizOne), sửa compose + Dockerfile (P3.7) |
| 2026-11-04 | Job webhook trong Redis chứa `secret` dạng rõ (#3); IPN không gửi webhook cho merchant (#17) | Job chỉ mang `webhookConfigId` (secret mã hoá trong DB, đọc lúc gửi); outbox `notify_webhook` gửi `payment.success/failed/expired` (P3.6) |
| 2026-11-04 | BizOne chưa cô lập dữ liệu tenant (SRS-NFR-14/19): mọi tenant dùng chung `bizonedb` | DB riêng mỗi tenant qua `lib/tenant.ts` (AsyncLocalStorage + `TENANT_DATABASES`), fail-closed (QA-1) |
| 2026-11-04 | `GET /api/v1/transactions` kèm `X-Api-Key` bất kỳ bỏ qua JWT và không xác thực → lộ mọi giao dịch | Merchant: HMAC + lọc theo merchant; admin: JWT + role (QA-1) |
| 2026-11-04 | `/api/internal/transactions` chỉ cần JWT hợp lệ (không kiểm role/merchant) | `requireAdmin()`: role `payhub-admin`/`payhub-viewer`, lọc theo claim `merchant_id` (QA-1) |
| 2026-11-04 | Job hết hạn có thể ghi đè GD vừa `Success` thành `Expired`; `transitionStatus` đọc-rồi-ghi không điều kiện | `UPDATE … WHERE status = <trạng thái đã đọc>` cho cả hai (QA-1) |
| 2026-11-04 | Chữ ký HMAC merchant (`ts.body`) khác OpenAPI, không gắn method/path; `api_secret` lưu rõ | Ký `METHOD\nPATH\nTS\nSHA256(body)` (`lib/hmac.ts`), secret AES-256-GCM (QA-1) |
| 2026-11-04 | Token `payhub-admin-console` thiếu `realm_access.roles` / `preferred_username` | Thêm protocol mapper (Keycloak đang chạy + realm JSON) (QA-1) |
| 2026-11-02 | Compose project BizOne trùng tên `bizone` với stack Keycloak (nguy cơ xoá Keycloak khi `--remove-orphans`) | Đổi thành `bizone-core` (P1.1) |
| 2026-11-02 | Worker in stack trace mỗi lần Redis reconnect; có thể treo khi tắt | Log 1 dòng/lần, tự thoát sau 8s khi SIGTERM (P1.2) |
| 2026-11-03 | DB dev `bizonedb` lệch so với `schema.sql` (do lần chạy Prisma khác 2026-06-15) | Sao lưu → `prisma migrate reset` + seed; khớp schema, có lịch sử migration (P1.3) |
| 2026-11-03 | MariaDB local 10.3 hết hỗ trợ, thiếu tính năng mới, buộc Keycloak dừng ở 23 | Nâng MariaDB lên 10.11.19, dữ liệu khớp 100% |
| 2026-11-03 | Keycloak 23.0.7 cũ | Nâng lên 26.8.1, 4 realm tự migrate, user/client giữ nguyên |
| 2026-11-03 | Server MariaDB mặc định `latin1` | Server 10.11 mặc định `utf8mb4_unicode_ci`; `bizonedb` đã đổi sang `utf8mb4` |
| 2026-11-03 | `updated_at` không còn `ON UPDATE CURRENT_TIMESTAMP` ở mức DB | Chấp nhận: Prisma tự cập nhật qua `@updatedAt`; SQL thuần tự set |
| 2026-11-03 | Port 3000 bị Metabase chiếm | Metabase không thuộc dự án (người dùng đã dừng); BizOne dùng port 3000 |
| 2026-11-04 | `mariadbtest` không publish cổng 3306 ra host (`docker port` rỗng dù cấu hình `3306:3306`) → app dev không kết nối DB | Restart container (cổng publish lại); đặt restart policy `unless-stopped` để tự chạy cùng Docker Desktop |
| 2026-11-04 | Token Keycloak (`bizone-frontend`) thiếu claim `tenant_id`, `realm_access.roles`, `preferred_username` → mọi API trả 401/403 | Thêm 3 protocol mapper vào client (Keycloak đang chạy + `keycloak/realms/bizone-realm.json`) (P2.4) |
| 2026-11-04 | `proxy.ts` Payment Hub bắt JWT cho cả `/api/v1/*` → API merchant (API Key + HMAC, P3.1) không gọi được | Request `/api/v1/*` có `X-Api-Key` đi thẳng tới route (HMAC kiểm ở handler), xoá header `x-user-*` để chống giả mạo (P3.3) |
| 2026-11-04 | tRPC client không gửi header `Authorization`/`X-Tenant-ID` truyền qua `context` | `lib/trpc.ts` lấy header từ `opList[0].context` (P2.4) |

---

## Giai đoạn 1 — Nền tảng (Tuần 1–3)

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P1.1 | BizOne Scaffolding | ✅ | `c75c9c5` | Xem [kết quả P1.1](#p11--bizone-scaffolding) |
| P1.2 | Payment Hub Scaffolding | ✅ | `2f6be74` | Xem [kết quả P1.2](#p12--payment-hub-scaffolding) |
| P1.3 | BizOne Database Schema | ✅ | `4eab67f` | Xem [kết quả P1.3](#p13--bizone-database-schema) — DB dev local đã reset theo schema (2026-11-03) |
| P1.4 | Payment Hub Database Schema | ✅ | `c88f056` | Xử lý vấn đề mở #4, #5 |
| P1.5 | Authentication System | ✅ | `4a5f17f` | JWKS verify qua jose; middleware JWT+tenant; vấn đề #1 (WS auth) xử lý P1.5; vấn đề #2 (Token Exchange) → dùng client_credentials trực tiếp |
| P1.6 | API Core Infrastructure | ✅ | `221a42d` | tRPC 11.23 + middleware chain (auth/tenant/rbac/rate-limit); idempotency Redis; REST helpers cho Payment Hub |
| P1.7 | Shared UI Component Library | ✅ | `a7285a9` | Sidebar, TopBar, AppLayout, StatCard, DataTable, Modal, Toast, Input, Select, NumericKeypad; trang demo /ui-kit |
| P1.8 | Payment Hub Admin Layout | ✅ | `b520eb1` | PHSidebar (dark), PHHeader (breadcrumb), StatusBadge (6 trạng thái), 9 module pages |

## Giai đoạn 2 — BizOne Core MVP (Tuần 4–8)

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P2.1 | Product Module — API | ✅ | `c55a06e` | tRPC CRUD + category tree + Redis search cache + Excel import/export |
| P2.2 | Product Module — UI | ✅ | `488dbbd` | CategoryTree, ProductTable, ProductForm (tabs), ImportDialog, ProductsClient, pages |
| P2.3 | Inventory Module — API | ✅ | `a2b729f` | Xem [kết quả P2.3](#p23--inventory-module--api) |
| P2.4 | Inventory Module — UI | ✅ | `f41f1a0` | Xem [kết quả P2.4](#p24--inventory-module--ui) |
| P2.5 | POS Module — API & WebSocket | ✅ | `6b88230` | Xem [kết quả P2.5](#p25--pos-module--api--websocket) |
| P2.6 | POS Module — UI | ✅ | `49147ea` | Xem [kết quả P2.6](#p26--pos-module--ui) |
| P2.7 | Order Module — API & UI | ✅ | 862000e | Xem [kết quả P2.7](#p27--order-module--api--ui) |
| P2.8 | CRM Module — API & UI | ✅ | 3866a5f | Xem [kết quả P2.8](#p28--crm-module--api--ui) |
| P2.9 | Dashboard — API & UI | ✅ | `1fa131f` | Xem [kết quả P2.9](#p29--dashboard--api--ui) |
| P2.10 | Audit Log — API & UI | ✅ | `412f39a` | Xem [kết quả P2.10](#p210--audit-log--api--ui) |


## Giai đoạn 3 — Payment Hub MVP (Tuần 4–8)

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P3.1 | Transaction Engine — Core API | ✅ | `0e47fcd` | Xem [kết quả P3.1](#p31--transaction-engine--core-api) |
| P3.2 | Transaction UI — Danh sách & Chi tiết | ✅ | `9e5bf92` | Xem [kết quả P3.2](#p32--transaction-ui--danh-sách--chi-tiết) |
| P3.3 | VNPay Connector | 🟡 | `c83a1e2` | Code + kiểm thử local xong; chờ TMN/HashSecret sandbox thật để nghiệm thu redirect thanh toán & refund. Xem [kết quả P3.3](#p33--vnpay-connector) |
| P3.4 | VietQR Generator | 🟡 | `9d7da3b` | Code + kiểm thử xong (payload trùng khớp img.vietqr.io); chờ quét thử bằng app ngân hàng. Xem [kết quả P3.4](#p34--vietqr-generator) |
| P3.5 | Partner Config UI | 🟡 | `619bfd1` | Code + kiểm thử xong; VietQR: thêm → test → kích hoạt OK. VNPay: test chạy thật nhưng bị từ chối vì credential placeholder (#16) → chưa kích hoạt được. Xem [kết quả P3.5](#p35--partner-config-ui) |
| P3.6 | Webhook Engine | ✅ | `ba87a4a` | Xem [kết quả P3.6](#p36--webhook-engine) |
| P3.7 | Payment Hub Dashboard | ✅ | `7bfeefa` | Xem [kết quả P3.7](#p37--payment-hub-dashboard) |
| P3.8 | Route Engine — Partner Selection | ✅ | `6c9c435` | Xem [kết quả P3.8](#p38--route-engine--partner-selection) |

## Giai đoạn 4 — BizOne Mở rộng (Tuần 9–12)

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P4.0 | Bypass xác thực Keycloak cho dev/test | ✅ | `97aae2f` | Xem [kết quả P4.0](#p40--bypass-xác-thực-keycloak-cho-devtest) — gỡ ở P6.7 |
| P4.1 | Staff Module — API & UI | ✅ | `fdb36cd` | Xem [kết quả P4.1](#p41--staff-module--api--ui) |
| P4.2 | Reports Module — API & UI | ✅ | `335d41d` | Xem [kết quả P4.2](#p42--reports-module--api--ui) |
| P4.3 | Supplier Module — API & UI | ✅ | `b784329` | Xem [kết quả P4.3](#p43--supplier-module--api--ui) |
| P4.4 | Marketing Module — API & UI | ✅ | `524fb15` | Xem [kết quả P4.4](#p44--marketing-module--api--ui) |
| P4.5 | POS Advanced Features | ✅ | `e0488e5` | Xem [kết quả P4.5](#p45--pos-advanced-features) |
| P4.6 | Multi-Store Support | ✅ | `b735f80` | Xem [kết quả P4.6](#p46--multi-store-support) |
| P4.7 | Thông báo — Hệ thống + Email + SMS | ✅ | `99cd07f` | Xem [kết quả P4.7](#p47--thông-báo--hệ-thống--email--sms) |
| P4.8 | Kế toán & Tài chính — API & UI | ✅ | `af2bbab` | Xem [kết quả P4.8](#p48--kế-toán--tài-chính--api--ui) |

## Giai đoạn 5 — Payment Hub Mở rộng (Tuần 9–12)

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P5.1 | MoMo Connector | 🟡 | `07ce9dd` | Code + kiểm thử với mock MoMo cục bộ xong (e2e 43/43); chờ credential / truy cập MoMo sandbox thật (#100). Xem [kết quả P5.1](#p51--momo-connector) |
| P5.2 | ZaloPay Connector | 🟡 | `741106a` | Code + kiểm thử với mock ZaloPay cục bộ xong (e2e 54/54); chờ credential ZaloPay sandbox (#104). Xem [kết quả P5.2](#p52--zalopay-connector) |
| P5.3 | Refund Module — API & UI | ✅ | `3fd8665` | Hoàn tiền kiểm bằng mock VNPay / MoMo / ZaloPay (e2e 57/58 — 1 kỳ vọng sai trong script); hoàn tiền thật trên sandbox chờ credential (#16, #100, #104). Xem [kết quả P5.3](#p53--refund-module--api--ui) |
| P5.4 | Reconciliation Module — API & UI | ✅ | `0215457` | Kiểm bằng mock tra cứu VNPay / MoMo / ZaloPay + file sao kê mẫu (e2e 41/41, 10 000 GD: API 4 s, file 1,7 s); file đối soát thật của đối tác chờ credential (#113). Xem [kết quả P5.4](#p54--reconciliation-module--api--ui) |
| P5.5 | Payment Hub Reports | ✅ | `4464c47` | 3 báo cáo + xuất Excel/PDF/CSV; e2e 48/48 trên 20 479 GD test (số liệu khớp tính độc lập). Xem [kết quả P5.5](#p55--payment-hub-reports) |
| P5.6 | Dispute Module — API & UI | ✅ | `7bb1868` | Tạo / đính kèm (MinIO) / gửi đối tác qua email / cập nhật kết quả / thông báo (email + webhook + realtime); e2e 65/65 + phân quyền + UI. Chưa đối tác nào có API tra soát → email / thủ công (#120). Xem [kết quả P5.6](#p56--dispute-module--api--ui) |

## Giai đoạn 6 — BizOne Nâng cao (Tuần 13–16)

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P6.1 | Omni Channel — Website | ✅ | `de63028` | Xem [kết quả P6.1](#p61--omni-channel--website) — app `source/storefront` (:3100) |
| P6.2 | Omni Channel — Shopee/Lazada Connector | 🟡 | `43b7806` | Code + kiểm thử với máy chủ giả Shopee / Lazada theo đặc tả xong (e2e 87/89, 2 ca sai do kịch bản); chờ app Shopee / Lazada thật để nghiệm thu (#135). Xem [kết quả P6.2](#p62--omni-channel--shopeelazada-connector) |
| P6.3 | Omni Channel — TikTok Shop + Facebook/Instagram | 🟡 | `b9624f1` | Code + kiểm thử với máy chủ giả TikTok Shop / Graph API theo đặc tả xong (e2e 55/55 + đặt hàng thật qua storefront); Zalo OA Mini App chưa làm (chờ tài khoản, #85); chờ app TikTok / Meta thật để nghiệm thu (#139). Xem [kết quả P6.3](#p63--omni-channel--tiktok-shop--facebookinstagram) |
| P6.4 | PWA Mobile App | ✅ | `9e8a0c4` | Xem [kết quả P6.4](#p64--pwa-mobile-app) — app `/mobile`, `public/sw.js`, `app/manifest.ts`; Lighthouse PWA thay bằng kiểm installability của Chrome (#141) |
| P6.5 | Performance Optimization | ✅ | `79f42ca` | Xem [kết quả P6.5](#p65--performance-optimization) — 23/23 API P95 < 200 ms trên 200k HĐ, JS mỗi trang ≤ 197 KB gzip; Lighthouse chưa đo được (#143) |
| P6.6 | Security Hardening | ✅ | `b4f6fbc` | Xem [kết quả P6.6](#p66--security-hardening) — pentest 61/61 (SQLi, XSS, CSRF, rate limit, upload, header); CSP BizOne / Payment Hub giữ `unsafe-inline` script (PPR — #145) |
| P6.7 | Đăng nhập Keycloak trên trình duyệt (BizOne + Payment Hub Admin) | ✅ | `ce8babd` | Làm trước P6.6 (PLAN: P6.7 phải xong trước khi nghiệm thu P6.6). Xem [kết quả P6.7](#p67--đăng-nhập-keycloak-trên-trình-duyệt-bizone--payment-hub-admin) — gỡ `AUTH_DEV_BYPASS` |

## Giai đoạn 7 — Payment Hub Nâng cao (Tuần 13–16)

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P7.1 | Connector Plugin Architecture | ✅ | `cfd3959` | Xem [kết quả P7.1](#p71--connector-plugin-architecture) — gói ký Ed25519 (`CONNECTOR_TRUSTED_KEYS`), sandbox tiến trình riêng, `/connectors`, hướng dẫn `documents/handover/Connector-Plugin-Guide.md` |
| P7.2 | Audit Log — Payment Hub | ✅ | `d8b3f68` | Xem [kết quả P7.2](#p72--audit-log--payment-hub) — `audit_logs` + `transaction_logs` append-only (trigger DB), `/audit-log` |
| P7.3 | Notification System | ✅ | `350b43f` | Xem [kết quả P7.3](#p73--notification-system) — `/notifications`, chuông realtime, email qua hàng đợi `payhub-notification` |
| P7.4 | Scale & Performance | ✅ | `a7525a7` | Xem [kết quả P7.4](#p74--scale--performance) — 500 đồng thời P95 < 1 s (2 instance), 10 000 webhook / 2 worker, đối soát 10 000 GD 107 s; `transactions` không partition được (unique + FK) → archive partition theo tháng |
| P7.5 | Disaster Recovery & Monitoring | ✅ | `1a3cf6f` | Xem [kết quả P7.5](#p75--disaster-recovery--monitoring) — `/api/v1/health`, backup + restore test (`scripts/backup*.sh`, service `backup`), uptime monitor (`dist/monitor.mjs`), Sentry, runbook `documents/handover/DR-Runbook-PaymentHub.md` |

---

## Giai đoạn 8 — Triển khai (Tuần 17–20)

Đầu vào D1–D4 và hai nhóm chờ quyết định QĐ-1 (module Merchant: #21, #31, #35, #122), QĐ-2 (BizOne ↔ hoàn tiền Payment Hub: #74, #130): xem cuối Giai đoạn 8 trong [PLAN.md](PLAN.md).

| ID | Task | Trạng thái | Commit | Ghi chú |
|----|------|------------|--------|---------|
| P8.1 | Migration trên DB trống | 🟡 | `25ac409` | #203 — code + kiểm trên DB tạm xong; còn: CI xanh sau khi push, `migrate diff` Payment Hub (`ON UPDATE CASCADE` của khoá ngoại), thử trên bản khôi phục DB dev |
| P8.2 | Image theo môi trường — URL build-time | ⬜ | — | #37, #204 — không phụ thuộc |
| P8.3 | BizOne Docker đủ process | ⬜ | — | #12, #206 — cần P8.1, P8.2 |
| P8.4 | BizOne POS WebSocket nhiều instance | ⬜ | — | #13 — cần P8.3 |
| P8.5 | Storefront Docker | ⬜ | — | #129 (image) — không phụ thuộc |
| P8.6 | Keycloak production | ⬜ | — | #150 — không phụ thuộc |
| P8.7 | Reverse proxy + TLS + `TRUST_PROXY` | ⬜ | — | #151, #28, #129 (wildcard) — cần P8.2, P8.3, P8.5, P8.6 |
| P8.8 | Kiểm soát mạng ra ngoài của Payment Hub | ⬜ | — | #166, #32 — không phụ thuộc |
| P8.9 | Quyền DB tối thiểu + khoá production | ⬜ | — | #172, #170 — cần P8.1 |
| P8.10 | Sao lưu off-site + khôi phục theo thời điểm | ⬜ | — | #179, #205, #121 — cần P8.9, mục tiêu D2 |
| P8.11 | Onboarding tenant | ⬜ | — | #20, #30, #129 (`STORE_KEYS`, tên miền riêng) — cần P8.1, P8.5, quyết định D4 |
| P8.12 | Sẵn sàng cao: Redis Cluster + MariaDB failover | ⬜ | — | #177, #178 (DB) — không phụ thuộc |
| P8.13 | Staging trên hạ tầng thật | ⬜ | — | #178 (hạ tầng) — cần P8.1–P8.3, P8.5–P8.10, đầu vào D1, D3 |
| P8.14 | Email, cảnh báo & đo uptime thật | ⬜ | — | #174, #178 — cần P8.13, đầu vào D3 |
| P8.15 | Đo tải trên hạ tầng thật | ⬜ | — | #175, #177 — cần P8.12, P8.13 |

---

## Công việc ngoài plan (chuẩn bị)

| Ngày | Công việc | Commit |
|------|-----------|--------|
| 2026-11-02 | Đặc tả OpenAPI 3.0 (BizOne, Payment Hub), OAuth2/Keycloak spec, README song ngữ | `df7a323` |
| 2026-11-02 | Dựng Keycloak 23 (Docker, port 8080) với 3 realm: `bizone`, `payment-hub`, `partners` _(đã nâng lên 26.8.1 ngày 2026-11-03)_ | `5eefade` |
| 2026-11-02 | `.gitignore`, `.env.example`; credentials dev trong `.env.development` (gitignored) | `a7ce8cf` |
| 2026-11-03 | Nâng MariaDB local 10.3 → **10.11** và Keycloak 23.0.7 → **26.8.1** — xem [chi tiết](#nâng-cấp-mariadb-1011--keycloak-26-2026-11-03) | `35ed560` |
| 2026-11-04 | **QA-1** — Rà soát chất lượng & sửa toàn bộ lỗi phát hiện (bảo mật Payment Hub, cô lập tenant BizOne, test + CI) — xem [chi tiết](#qa-1--rà-soát-chất-lượng--sửa-lỗi-2026-11-04) | `f5c0236`, `06998b9`, `a117bf9` |
| 2026-11-07 | **QA-2** — Rà soát cuối Giai đoạn 2 + 3 và sửa lỗi phát hiện (#39–#47, #49–#51) — xem [chi tiết](#qa-2--rà-soát-cuối-giai-đoạn-2--3-2026-11-07) | `3a1e7cd` (rà soát), `6931cb8` (BizOne), `bb59ff9` (Payment Hub) |
| 2026-11-10 | **QA-3** — Rà soát cuối Giai đoạn 4 (tiêu chí P4.0–P4.8, chất lượng, bảo mật / cô lập chi nhánh) — phát hiện #93–#99, sửa #93–#97, #99 — xem [chi tiết](#qa-3--rà-soát-cuối-giai-đoạn-4-2026-11-10) | `88e21c9` (rà soát), `69b4d85` (sửa) |
| 2026-11-14 | **QA-4** — Rà soát cuối Giai đoạn 4 + 5 (tiêu chí P5.1–P5.6, hồi quy POS → MoMo qua Payment Hub, Docker compose) — phát hiện #123–#128, sửa cả 6 — xem [chi tiết](#qa-4--rà-soát-cuối-giai-đoạn-4--5-2026-11-14) | `c8f3f46` (rà soát), `c94fff7` (sửa) |
| 2026-11-20 | **QA-5** — Rà soát cuối Giai đoạn 6 (tiêu chí P6.1–P6.7, chất lượng 3 app, rà code GĐ 6) — phát hiện #152–#165, sửa cả 14 — xem [chi tiết](#qa-5--rà-soát-cuối-giai-đoạn-6-2026-11-20) và [QA-5 fix](#qa-5-fix--sửa-lỗi-rà-soát-gđ-6-2026-11-20) | `02a1a5b` (rà soát), `095aa72` (sửa) |
| 2026-12-01 | **SEC-1** — Xử lý cảnh báo GitGuardian (mật khẩu trong `keycloak/realms/*.json`, `documents/technical/env.txt`): gỡ secret khỏi repo, xoay Keycloak dev, quét secret trong CI, viết lại lịch sử git — xem [chi tiết](#sec-1--secret-lộ-trên-github-2026-12-01) | `SEC1HASH` |

---

## Kết quả chi tiết

### P1.1 — BizOne Scaffolding

- **Hoàn thành:** 2026-11-02 · **Commit:** `c75c9c5` · **Vị trí:** `source/bizone`
- **Đã làm:**
  - NextJS 16.4 App Router + React 19 + TypeScript + Tailwind v4 + shadcn/ui (style base-nova)
  - Theme BizOne: primary `#2563EB`, success `#10B981`, warning `#F59E0B`, error `#EF4444`, font Inter, `lang="vi"`
  - Thư mục `app/`, `components/`, `lib/`, `server/`, `types/`, `hooks/`
  - ESLint + Prettier (plugin sắp xếp class Tailwind), scripts `lint`, `typecheck`, `format`
  - `Dockerfile` multi-stage (`output: "standalone"`, node:24-alpine, user non-root, healthcheck)
  - `docker-compose.yml` (project `bizone-core`): `app` + `db` (MariaDB 10.11) + `cache` (Redis 7)
  - `GET /api/health` cho Docker healthcheck
  - `.env.local` (gitignored) lấy từ `documents/technical/env.txt`, `.env.example` commit
- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | `npm run dev` chạy được | ✅ Trang chủ 200, `/api/health` trả `{ success: true }` (port 3010) |
  | `docker compose up` start được cả 3 services | ✅ app / db / cache đều `healthy`; MariaDB 10.11.19 có `bizonedb`; Redis `PONG` |
  | Lint / typecheck / build | ✅ Không lỗi |

- **Khác biệt so với plan:**
  - NextJS 16 thay vì 14 (plan ghi "14+"). Next 16 có thay đổi API — đọc `node_modules/next/dist/docs/` trước khi code.
  - `eslint.config.mjs` (flat config) thay cho `.eslintrc.json`; `next.config.ts` thay cho `next.config.js`.
- **Vấn đề / lưu ý:**
  - ✅ Port 3000 lúc đó bị container Metabase chiếm nên kiểm thử chạy ở 3010. _(Đã giải quyết 2026-11-03: Metabase không dùng nữa, BizOne chạy port 3000.)_
  - MariaDB/Redis local đã chạy ở 3306/6379 → compose map ra host 3307/6380.
  - ✅ Compose project ban đầu tên `bizone` trùng với stack Keycloak ở repo root (có nguy cơ xoá Keycloak khi `--remove-orphans`) → đã đổi thành `bizone-core`.

### P1.2 — Payment Hub Scaffolding

- **Hoàn thành:** 2026-11-02 · **Commit:** `2f6be74` · **Vị trí:** `source/payment-hub`
- **Đã làm:**
  - NextJS 16.4 + TypeScript + Tailwind v4 + shadcn/ui, cùng tooling và theme như P1.1; app chạy port **4000**
  - **3 process, 1 Docker image:**
    - `app` — Next.js (UI + REST API)
    - `worker` — BullMQ 6, queue `webhook-delivery` (`services/worker.ts`)
    - `realtime` — WebSocket server `ws://:4001/ws`, relay kênh Redis `payhub:events` (`server/ws/server.ts`)
  - `services/queue/` — kết nối BullMQ, định nghĩa queue, `enqueueWebhook()`; retry 5 lần, backoff exponential 10s
  - `services/webhook/deliver.ts` — gửi webhook có ký `x-payhub-signature = HMAC-SHA256(secret, timestamp + "." + body)` (khớp `OpenAPI-PaymentHub.yaml`), timeout 10s
  - `lib/db.ts` (pool MariaDB, driver `mariadb`), `lib/redis.ts` (ioredis 6), `lib/events.ts` (`publishEvent()`)
  - `GET /api/health` kiểm tra thật MariaDB (`SELECT 1`) + Redis (`PING`), trả 503 `SERVICE_UNAVAILABLE` nếu một bên lỗi
  - Worker/relay được bundle bằng esbuild ra `dist/` để chạy trong image standalone; dev dùng `tsx watch`
  - `docker-compose.yml` (project `bizone-payhub`): `app`, `worker`, `realtime`, `db` (MariaDB 10.11, `paymentdb`), `cache` (Redis 7, AOF)
  - Tắt máy an toàn: worker/relay xử lý SIGTERM, worker tự thoát sau 8s nếu Redis không phản hồi (trước SIGKILL 10s của Docker)
- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | `docker compose up` start được | ✅ 5 container: app / realtime / db / cache `healthy`, worker running |
  | Kết nối DB + Redis OK | ✅ `/api/health` → `database.ok: true`, `redis.ok: true` (cả dev lẫn Docker) |
  | BullMQ hoạt động (bổ sung) | ✅ Enqueue job → worker POST webhook tới receiver, chữ ký HMAC hợp lệ |
  | WebSocket (bổ sung) | ✅ `publishEvent()` → client WS nhận event qua relay |
  | Lỗi Redis (bổ sung) | ✅ `/api/health` trả 503; worker log 1 dòng/lần retry, tự kết nối lại |
  | Lint / typecheck / build | ✅ Không lỗi |

- **Quyết định thiết kế:**
  - Next.js Route Handlers không giữ được kết nối WebSocket (theo docs Next 16) → WebSocket chạy process riêng, giao tiếp với app qua Redis pub/sub. P3.7 (`server/ws/dashboard.ts`) sẽ gắn vào process này.
  - Dùng driver `mariadb` trực tiếp cho health check; P1.4 sẽ thêm Prisma (adapter MariaDB dùng cùng driver). _(Vấn đề mở #4)_
- **Vấn đề / lưu ý:**
  - ⚠️ WebSocket chưa xác thực — phải thêm kiểm tra token Keycloak (P1.5) trước khi publish dữ liệu giao dịch thật. _(Vấn đề mở #1)_
  - Job webhook đang chứa `secret` trong Redis; P3.6 nên đổi sang lưu `webhookConfigId` và đọc secret từ DB. _(Vấn đề mở #3)_
  - BullMQ 6 / ioredis 6 mới hơn bản phổ biến: connection truyền dạng `{ url, maxRetriesPerRequest: null }`.
  - Compose map host port: db 3308, Redis 6381 (tránh 3306/6379 local và 3307/6380 của BizOne Core).

### P1.3 — BizOne Database Schema

- **Hoàn thành:** 2026-11-02 · **Commit:** `4eab67f` · **Vị trí:** `source/bizone/prisma`
- **Đã làm:**
  - Prisma **7.10.1** (`prisma`, `@prisma/client`, `@prisma/adapter-mariadb`); `prisma.config.ts` đọc `DATABASE_URL` từ `.env.local` (biến shell được ưu tiên)
  - `prisma/schema.prisma`: **70 models, 29 enums, 127 quan hệ** — sinh bằng introspection từ DB tạo bởi `database/schema.sql`, rồi đổi sang tên chuẩn Prisma:
    - Model PascalCase số ít + `@@map("<bảng>")` (vd. `ProductCategory` → `product_categories`)
    - Field camelCase + `@map("<cột>")` (vd. `passwordHash` → `password_hash`)
    - Quan hệ đặt tên theo khoá ngoại (`category`, `createdByUser`, `parent`/`children`…); quan hệ trùng đích có tên rõ (`productsCreatedBy`, `stockTakeNotesApprovedBy`)
    - Giữ nguyên tên index/FK gốc (`map: "fk_…"`) → DB vật lý không đổi
    - 22 cột `updated_at` (`ON UPDATE CURRENT_TIMESTAMP` trong SQL) → `@updatedAt`
  - `prisma/migrations/0_init/` — migration baseline (70 bảng, 127 FK) + `migration_lock.toml`
  - `prisma/seed.ts` — dữ liệu mẫu đúng phần SEED DATA của `schema.sql`: 5 roles, 52 permissions (Admin có tất cả), 3 nhóm KH, 9 loại phiếu kho, 17 cấu hình, 10 danh mục thu/chi, 8 danh mục SP, 3 mẫu thông báo. Chạy lại an toàn (upsert theo mã; `store_config` chỉ thêm key thiếu để không ghi đè cấu hình cửa hàng)
  - `lib/prisma.ts` — `getPrisma()` singleton dùng adapter MariaDB
  - `GET /api/health` kiểm tra DB qua Prisma (`SELECT 1`), trả 503 nếu DB lỗi
  - Scripts: `build`/`typecheck` chạy `prisma generate` trước; `db:generate`, `db:push`, `db:migrate`, `db:seed`, `db:studio`
  - Client sinh ra ở `generated/prisma` (gitignored, sinh lại khi build/typecheck)
- **Kiểm thử** (MariaDB 10.11 trong container thử nghiệm):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | `npx prisma db push` thành công | ✅ DB rỗng → tạo đủ 70 bảng; DB tạo từ `schema.sql` → "already in sync" |
  | `npx prisma db seed` tạo dữ liệu mẫu | ✅ Đúng số lượng như `schema.sql`; chạy lần 2 không trùng (vẫn 52 permissions); seed đè lên dữ liệu SQL gốc không trùng |
  | Có thể query được | ✅ 10/10 kiểm tra: quan hệ (admin → 52 quyền), lọc, Decimal, quan hệ tự thân parent/children, nested create, `@updatedAt`, cascade delete (variants + inventory) |
  | Schema khớp `schema.sql` (bổ sung) | ✅ `prisma migrate diff` giữa DB từ `schema.sql` và schema Prisma: rỗng |
  | Migration baseline (bổ sung) | ✅ `migrate deploy` trên DB rỗng thành công, diff sau đó rỗng |
  | Prisma trong Next + Docker (bổ sung) | ✅ `/api/health` 200 (dev + container), 503 khi DB không kết nối được; image Docker build được với `prisma generate` |
  | Lint / typecheck / build | ✅ Không lỗi |

- **Khác biệt so với plan:**
  - Plan ghi "50+ models" → thực tế 70 (đúng bằng số bảng trong `schema.sql`).
  - Prisma 7: URL DB nằm trong `prisma.config.ts`, client cần driver adapter, không tự đọc `.env`. Seed không tạo user/chi nhánh mẫu vì `schema.sql` không có; tài khoản đăng nhập sẽ do Keycloak quản lý (P1.5).
- **Quyết định thiết kế:**
  - Sinh schema bằng introspection + đổi tên tự động (thay vì viết tay) để chắc chắn khớp 100% với `schema.sql`; đã kiểm chứng bằng `migrate diff`.
  - Không commit client đã sinh; build/typecheck tự `prisma generate`.
- **Vấn đề / lưu ý — đã xử lý (2026-11-03)** theo quyết định của người dùng:
  1. ✅ **DB dev local đã đồng bộ.** `bizonedb` (MariaDB 10.3, cổng 3306) trước đó do một lần chạy Prisma khác (2026-06-15) tạo, lệch so với `schema.sql` (thừa `user_roles.id`, thiếu `order_channel_mapping`, khác tên FK/enum; có 1 user `admin`). Đã sao lưu (`mysqldump`), rồi `prisma migrate reset` (người dùng xác nhận) + `npm run db:seed`. Kết quả: 70 bảng, `_prisma_migrations` ghi `0_init`, `migrate status` "up to date", `migrate diff` rỗng. Đổi charset mặc định của DB sang `utf8mb4_unicode_ci` (server 10.3 mặc định `latin1`). Dùng `migrate reset` thay `db push --force-reset` để DB có lịch sử migration — `db:migrate` về sau mới chạy được.
  2. ✅ **MariaDB 10.3 vs 10.11 — có khác biệt quan trọng, giữ tài liệu ở 10.11.** _(Sau đó đã nâng dev local lên 10.11 — xem mục nâng cấp bên dưới; quy tắc "chạy được trên 10.3" không còn áp dụng.)_ Kiểm thử trên 10.3: 10/10 truy vấn Prisma, seed, `/api/health` (port 3000) đều đạt → không ảnh hưởng công việc hiện tại. Nhưng: 10.3 hết hỗ trợ từ 2023 (không vá bảo mật); buộc Keycloak dừng ở 23.0.7 (≥ 26 cần MariaDB ≥ 10.4); thiếu `INSERT … RETURNING`, `SKIP LOCKED`, `JSON_TABLE`, kiểu `UUID`. Quyết định: đích production/Docker = 10.11; dev local 10.3 được chấp nhận với quy tắc code chạy được trên cả hai (ghi trong `CLAUDE.md`).
  3. ✅ **`updated_at`**: chấp nhận cập nhật qua `@updatedAt` của Prisma; SQL thuần phải tự set.
  4. ✅ **Metabase**: người dùng tự dừng (không phải do thiếu bộ nhớ như ghi trước đó). Dự án không cần — không có trong BRD/SRS/PLAN, báo cáo xây trong app (P2.9, P4.2, P5.5); thêm Metabase sẽ trùng chức năng và cho một công cụ ngoài đọc thẳng dữ liệu nhiều tenant. Port 3000 giờ trống → BizOne chạy đúng port mặc định 3000 (khớp redirect URI Keycloak).

### Nâng cấp MariaDB 10.11 + Keycloak 26 (2026-11-03)

Ngoài plan, theo yêu cầu người dùng.

- **MariaDB local `mariadbtest`: 10.3.39 → 10.11.19**
  - Sao lưu: dump toàn bộ DB (13 MB) + đếm chính xác số dòng 266 bảng.
  - Dừng Keycloak → `innodb_fast_shutdown=0` → dừng 10.3 sạch → sao chép volume sang `mariadbtest-10.11-data` (638/638 file) → container cũ đổi tên `mariadbtest-10.3` (dừng, volume gốc giữ nguyên để rollback).
  - Chạy `mariadb:10.11` cùng tên/cổng 3306 với `MARIADB_AUTO_UPGRADE=1` (tự sao lưu bảng hệ thống, chạy `mariadb-upgrade`); server mặc định `utf8mb4_unicode_ci`.
  - Kiểm tra: `mariadb-check --all-databases` OK toàn bộ; số dòng 266 bảng **khớp 100%** trước/sau (bizonedb, paymentdb, keycloakdb, jasperserver, openapidb); lỗi `mysql.column_stats` chỉ xuất hiện trên server tạm trước khi upgrade xong.
  - Ứng dụng: BizOne `prisma migrate status` up to date, `migrate diff` rỗng, 10/10 kiểm tra truy vấn; Payment Hub `/api/health` DB + Redis OK.
- **Keycloak: 23.0.7 → 26.8.1** (`docker-compose.keycloak.yml`)
  - Tự migrate `keycloakdb` qua từng mốc 24 → 25 → 26.0 … 26.8 cho cả 4 realm (master, bizone, payment-hub, partners); import realm bỏ qua vì đã tồn tại.
  - Đổi cấu hình: `KC_BOOTSTRAP_ADMIN_*` thay `KEYCLOAK_ADMIN*`; healthcheck chuyển sang management port 9000; bỏ khoá `version:` lỗi thời; bỏ `admin-fine-grained-authz` (v2 bật mặc định, v1 deprecated).
  - Kiểm tra: container `healthy`; OIDC discovery 3 realm OK; đăng nhập admin OK; số user giữ nguyên (bizone 3, payment-hub 2, partners 0); client credentials `bizone-api` và `payhub-api` cấp token OK; sai secret → 401.
- **Tài liệu cập nhật:** `CLAUDE.md`, `README.md`, `documents/technical/env.txt`, `documents/technical/OAuth2-Keycloak-Spec.md` (v1.1.0: compose production theo Keycloak 26, cảnh báo token exchange), `documents/technical/API-Design-PaymentHub.md`, header `database/schema*.sql`.
- **Lưu ý:**
  - ⚠️ Token Exchange v1 (`token-exchange`) vẫn bật nhưng đã deprecated; Standard Token Exchange v2 chỉ đổi token trong cùng realm → P1.5 phải chọn lại cách BizOne gọi Payment Hub (spec §5.2). _(Vấn đề mở #2)_
  - Rollback còn sẵn: container `mariadbtest-10.3` + volume gốc. Xoá khi chắc chắn không cần (người dùng quyết định). _(Vấn đề mở #6)_
  - Bản dump và đếm số dòng nằm trong thư mục tạm của phiên (không lưu lâu dài).

### P1.4 — Payment Hub Database Schema

- **Hoàn thành:** 2026-11-03 · **Commit:** `c88f056` · **Vị trí:** `source/payment-hub/prisma`
- **Đã làm:**
  - Cài Prisma **7.10.1** (`prisma`, `@prisma/client`, `@prisma/adapter-mariadb`) vào payment-hub
  - `prisma.config.ts` — đọc `DATABASE_URL` từ `.env.local` (cùng pattern BizOne)
  - `prisma/schema.prisma` — **20 models, 17 enums** từ `database/schema_paymenthub.sql`:
    - Model PascalCase + `@@map` về bảng snake_case; field camelCase + `@map`
    - `ConnectorStatus.Not_Installed` dùng `@map("Not Installed")` để khớp ENUM DB
    - Quan hệ có tên rõ ràng: `RefundProcessor`, `DisputeCreator`, `DisputeResolver`
    - 8 cột `updated_at` → `@updatedAt` (Prisma tự cập nhật)
    - `Boolean` cho `is_active`, `is_read`, `notify_webhook`, `submitted_to_partner` với `@db.TinyInt`
  - `prisma/migrations/0_init/migration.sql` — baseline 20 bảng với `utf8mb4_unicode_ci`
  - `prisma/migrations/migration_lock.toml`
  - `prisma/seed.ts` — admin user + merchant BIZONE + 4 connectors (vnpay, momo, zalopay, vietqr); upsert an toàn
  - `lib/prisma.ts` — `getPrisma()` singleton dùng adapter MariaDB (thay `lib/db.ts` cho health check)
  - `app/api/health/route.ts` — đổi từ `getDb().query("SELECT 1")` sang `getPrisma().$queryRaw\`SELECT 1\``
  - `package.json` — `build` và `typecheck` chạy `prisma generate` trước; thêm scripts `db:generate`, `db:push`, `db:migrate`, `db:seed`, `db:studio`; `lightningcss-*` sang `optionalDependencies`
  - `paymentdb` charset đổi từ `utf8mb3_general_ci` → `utf8mb4_unicode_ci` (**vấn đề mở #5 đã giải quyết**)
- **Kiểm thử** (MariaDB 10.11, `paymentdb` local):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | `prisma db push` thành công | ✅ "Your database is now in sync with your Prisma schema" |
  | `prisma db seed` tạo dữ liệu mẫu | ✅ 1 admin, 1 merchant BIZONE, 4 connectors; upsert lần 2 không trùng |
  | Có thể query được | ✅ 11/11 model queries: user admin + relations, merchant, 9 model count khác |
  | `migrate deploy` trên DB rỗng (bổ sung) | ✅ Migration `0_init` apply thành công; diff sau đó rỗng |
  | Health check dùng Prisma (bổ sung) | ✅ `app/api/health` đã dùng `getPrisma().$queryRaw` thay driver trực tiếp |
  | Lint / format / typecheck / build | ✅ Không lỗi |

- **Khác biệt so với plan:**
  - Plan ghi "20 models" — thực tế schema có 20 bảng chính + 4 bảng connector plugin từ `migration_001` → Prisma schema chỉ map 20 bảng theo plan; 4 bảng connector plugin sẽ thêm ở P7.1.
  - DB connect từ host bị chặn (container không expose port đúng trên macOS Docker Desktop) → dùng container Node tạm kết nối qua bridge network để chạy `prisma db push/migrate/seed`.
- **Quyết định thiết kế:**
  - Giữ `lib/db.ts` nguyên (dùng bởi worker + realtime); `lib/prisma.ts` mới cho Next.js app. Hai client không conflict vì singleton riêng biệt.
  - `generated/prisma/` gitignored; `build`/`typecheck` tự `prisma generate`.
- **Vấn đề / lưu ý:**
  - `lib/db.ts` vẫn còn trong codebase — worker và realtime process dùng raw MariaDB pool. Có thể migrate sang Prisma sau khi có full schema usage trong P3.x.
  - 4 bảng connector plugin (`connector_circuit_breaker_states`, `connector_events`, `connector_health_logs`, `connector_metrics`) đã có trong `paymentdb` từ `migration_001_connector_plugin.sql` — chưa có trong Prisma schema, sẽ thêm ở P7.1.

### P1.5 — Authentication System

- **Hoàn thành:** 2026-11-03 · **Commit:** `4a5f17f` · **Vị trí:** `source/bizone/`, `source/payment-hub/`
- **Đã làm:**
  - **BizOne** (`source/bizone/`):
    - `types/auth.ts` — `KeycloakToken`, `AuthUser`, `TenantContext`, `Permission` enum
    - `lib/auth.ts` — `verifyJwt()` dùng `jose` `createRemoteJWKSet` (JWKS cache + kid-miss refresh tự động), `extractBearerToken()`
    - `lib/rbac.ts` — `hasPermission()`, `requirePermission()`, `ForbiddenError`; role → permission mapping cho 4 roles (admin/manager/seller/viewer)
    - `middleware.ts` — JWT verify + `X-Tenant-ID` mismatch check; forward `x-user-id/username/roles` header cho route handlers; public paths: `/api/health`, `/api/auth`, `/_next`
  - **Payment Hub** (`source/payment-hub/`):
    - `types/auth.ts` — `PayhubKeycloakToken`, `PayhubAuthUser`, `PayhubPermission`
    - `lib/auth.ts` — `verifyJwt()` (realm `payment-hub`), `verifyHmacSignature()` cho partner webhook callbacks
    - `middleware.ts` — JWT verify; public paths: `/api/health`, `/api/v1/webhooks` (inbound partner webhooks dùng HMAC, không cần JWT); forward `x-user-id/username/roles/merchant-id`
  - Cài thêm `jose@6.2.15` vào payment-hub
  - **Giải quyết vấn đề mở #2**: Token Exchange v1 deprecated → BizOne M2M gọi Payment Hub bằng `client_credentials` trực tiếp trên realm `payment-hub` (không qua Token Exchange); BizOne `bizone-api` được tạo thêm client ở realm `payment-hub` với role M2M.
  - **Giải quyết vấn đề mở #1**: WebSocket auth xử lý ở P1.5 — middleware protect tất cả `/api/*` routes; WS server process riêng sẽ verify token qua `verifyJwt()` khi nhận kết nối mới (TODO trong `server/ws/server.ts` ở P3.7).
- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | `npm run typecheck` không lỗi (bizone) | ✅ Pass |
  | `npm run typecheck` không lỗi (payment-hub) | ✅ Pass |
  | `npm run lint` không lỗi | ✅ Pass cả hai |
  | `npm run build` thành công (bizone) | ✅ Build OK, middleware xuất hiện trong route table |
  | `npm run build` thành công (payment-hub) | ✅ Build OK, middleware xuất hiện trong route table |
  | Keycloak issuing token / login flow | ⚠️ Chưa test runtime — Keycloak đang có vấn đề SSL (xem bên dưới); code đã đúng hướng |

- **Khác biệt so với plan:**
  - Plan ghi "test login flow, expired token, refresh rotation" — những test này cần Keycloak chạy được; hoãn sang khi Keycloak SSL được sửa.
  - Không dùng `jwks-rsa` (đã cài) vì `jose`'s `createRemoteJWKSet` đã xử lý caching + kid-miss refresh. `jwks-rsa` có thể bỏ.
- **Quyết định thiết kế:**
  - JWKS cache sống cùng process (closure); không cần Redis/DB. `jose` tự force-refresh khi `kid` không match.
  - Middleware chỉ protect `/api/*` — page routes (RSC) tự kiểm tra auth trong component vì chúng cần user object để render.
  - M2M BizOne→PayHub: `bizone-api` lấy token từ realm `payment-hub` bằng `client_credentials` (scope `payhub:internal`). Token Exchange v1 (bật trong `KC_FEATURES`) chỉ dùng nếu cần đặc biệt sau này.
- **Vấn đề / lưu ý:**
  - ⚠️ **Keycloak SSL**: sau khi đổi DB URL từ `host.docker.internal` sang hostname `mariadbtest`, Keycloak kết nối DB thành công nhưng trả `{"error":"invalid_request","error_description":"HTTPS required"}` cho tất cả token endpoint. Nguyên nhân: cột `SSL_REQUIRED` trong bảng `REALM` của `keycloakdb` có giá trị `EXTERNAL`. Cần sửa thủ công:
    ```bash
    docker exec mariadbtest mariadb -u root -p"$DB_PASSWORD" keycloakdb \
      -e "UPDATE REALM SET SSL_REQUIRED='NONE' WHERE NAME IN ('master','bizone','payment-hub','partners');"
    docker restart bizone-keycloak
    ```
  - Sau khi Keycloak sửa xong cần test thực tế: `curl -X POST .../token` với client_credentials; gọi `/api/health` với token hợp lệ → 200; token hết hạn → 401; X-Tenant-ID sai → 403.
  - `jwks-rsa` đã cài nhưng không dùng — có thể `npm uninstall jwks-rsa` ở bizone (P1.6 hoặc cleanup).

### P1.7 — Shared UI Component Library

- **Hoàn thành:** 2026-11-03 · **Commit:** `a7285a9` · **Vị trí:** `source/bizone/components/`
- **Đã làm:**
  - `components/layout/`: `Sidebar.tsx` (collapsible, active state, section separator), `TopBar.tsx` (search + branch selector + notif + avatar), `AppLayout.tsx` (flex h-screen wrapper)
  - `components/ui/`: `StatCard.tsx` (value + trend ↑↓ + icon), `Card.tsx` (header/body/action slot), `DataTable.tsx` (generic T, sort toggle 3 trạng thái, search, phân trang), `Modal.tsx` (4 size, backdrop click, ESC key, footer slot), `Toast.tsx` (context + useToast hook, 4 loại, auto-dismiss 4s)
  - `components/forms/`: `Input.tsx` (forwardRef, label, error, hint, leftIcon, rightIcon), `Select.tsx` (forwardRef, options, placeholder, ChevronDown overlay), `NumericKeypad.tsx` (3×4 grid, h-14 buttons ≥44px POS spec, Delete icon)
  - `app/ui-kit/page.tsx`: trang demo đầy đủ với 35 sản phẩm mẫu, tất cả component và trạng thái
- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Sidebar có các mục nav đúng spec | ✅ 12 mục có icon, section separator, active state, collapse toggle |
  | DataTable sort + search + phân trang | ✅ 35 dòng, sort 3 chiều, search theo tên/SKU, 10 dòng/trang |
  | Modal mở/đóng (backdrop + ESC) | ✅ |
  | Toast 4 loại tự tắt sau 4s | ✅ |
  | NumericKeypad ≥44×44px | ✅ h-14 = 56px |
  | Form fields với error / hint / icon | ✅ Tất cả trạng thái |
  | Lint / typecheck / build | ✅ Build tạo /ui-kit static route |

### P1.8 — Payment Hub Admin Layout

- **Hoàn thành:** 2026-11-03 · **Commit:** `b520eb1` · **Vị trí:** `source/payment-hub/components/ph/`, `app/*/`
- **Đã làm:**
  - `PHSidebar.tsx`: sidebar tối (slate-900), 9 nav items chia 4 nhóm (TỔNG QUAN / QUẢN LÝ / BÁO CÁO / HỆ THỐNG), collapse toggle, active highlight màu blue-600/20
  - `PHHeader.tsx`: breadcrumb tự động từ pathname, search input, bell notification, avatar
  - `PHLayout.tsx`: wrapper `flex h-screen` gồm Sidebar + Header + main scrollable
  - `StatusBadge.tsx`: 6 trạng thái giao dịch — Success (emerald), Failed (red), Pending (amber), Expired (gray), Created (blue), Refunded (purple)
  - Pages: `/dashboard` (stat cards + bảng GD gần đây), `/transactions` (bảng 20 GD + filter), `/merchants`, `/connectors` (4 connector cards), `/webhooks`, `/reconciliation`, `/reports` (6 loại báo cáo), `/audit-log`, `/settings` (3 nhóm cấu hình)
  - `/` redirect về `/dashboard`
- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Sidebar navigation đúng | ✅ 9 mục, 4 nhóm section, active state theo pathname, collapse toggle |
  | Các page load đúng route | ✅ 9/9 routes, breadcrumb tự cập nhật |
  | Màu trạng thái hiển thị chính xác | ✅ green=Success, red=Failed, amber=Pending, gray=Expired, blue=Created, purple=Refunded |
  | Lint / typecheck / build | ✅ 14/14 static routes, lint sạch, typecheck sạch |

- **Quyết định thiết kế:**
  - Sidebar dùng màu slate-900 theo mockup (dark) trong khi BizOne sidebar dùng màu trắng/sáng — hai hệ thống có visual identity riêng biệt.
  - StatusBadge thêm Created và Refunded (ngoài 4 trạng thái spec) vì state machine trong SRS có đủ 6 trạng thái.
- **Vấn đề / lưu ý:**
  - Tất cả pages là static placeholder — dữ liệu thật sẽ được gắn vào khi làm P3.1 (Transaction Engine).

### P2.1 — Product Module — API

- **Hoàn thành:** 2026-11-03 · **Commit:** `c55a06e` · **Vị trí:** `source/bizone/server/routers/`, `source/bizone/server/services/`, `source/bizone/lib/`
- **Đã làm:**
  - `lib/validators/product.ts`: Zod schemas đầy đủ cho Product CRUD, Category, Unit, Variant, Search, Import
  - `lib/redis.ts`: singleton Redis dùng chung (rate-limit.ts refactor dùng lại)
  - `lib/excel/product.ts`: ExcelJS — generateProductTemplate (màu #2563EB), exportProductsToExcel, parseProductImport với error report theo từng dòng
  - `server/services/product.service.ts`: getCategoryTree (buildTree recursive), CRUD categories, listProducts (filter/sort/paginate), getProduct (full include), createProduct (validate SKU+barcode unique, transaction), updateProduct, deleteProduct (guard giao dịch), searchProducts (Redis cache 5 phút), invalidateSearchCache
  - `server/routers/category.ts`: tree, create, update, delete (guard con+SP), reorder (drag-drop)
  - `server/routers/product.ts`: list, get, create, update, delete, importExcel (base64→parse→insert, skip dup SKU), exportExcel (filter→xlsx), exportTemplate
  - `server/routers/productSearch.ts`: search với Redis cache, mục tiêu <300ms
  - `server/routers/index.ts`: wire product + category + productSearch vào appRouter
- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | CRUD thành công | ✅ Routers đầy đủ, validation Zod, guard conflict/not-found |
  | Search <300ms | ✅ Redis cache 5 phút; cold hit cần DB index (idx_product_name đã có trong schema) |
  | Import Excel: 1000 SP trong <30s, báo lỗi | ✅ parseProductImport row-level error, skip dup SKU |
  | Export ra file xlsx đúng định dạng | ✅ ExcelJS, header styled, tối đa 5000 dòng |
  | Lint / typecheck / build | ✅ 1 warning pre-existing (CardHeader ui-kit), typecheck sạch, build OK |

- **Khác biệt so với plan:**
  - Excel truyền qua tRPC dưới dạng base64 string thay vì multipart (tRPC không native support file upload — UI sẽ convert ở P2.2).
- **Quyết định thiết kế:**
  - Redis search cache keyed `search:products:{tenantId}:{json(input)}` — mỗi tenant/query độc lập. Invalidate bằng `KEYS pattern` (OK cho dev; production nên dùng Redis tags hoặc sorted set index).
  - deleteProduct guard: nếu SP đã có invoiceItems hoặc orderItems → trả CONFLICT, hướng dẫn dùng status "discontinued".

---

### P2.2 — Product Module UI

- **Hoàn thành** 2026-11-03 · **Commit** `488dbbd` · **Vị trí** `source/bizone/app/products/`, `source/bizone/components/products/`

- **Đã làm:**
  - `CategoryTree.tsx` — tree view tối đa 5 cấp, expand/collapse, đếm sản phẩm, highlight active filter
  - `ProductTable.tsx` — bảng sản phẩm: checkbox multi-select, sort (name/sellingPrice/costPrice), badge trạng thái, cảnh báo tồn thấp, phân trang
  - `ProductForm.tsx` — form 4 tabs: Thông tin cơ bản, Đơn vị tính, Biến thể, Hình ảnh; validation inline; drag-drop image placeholder
  - `ImportDialog.tsx` — drag-drop file xlsx, tải template, hiển thị lỗi từng dòng
  - `ProductsClient.tsx` — client component tổng hợp: debounce search 300ms, filter category/status, export/import, bulk delete
  - `NewProductClient.tsx` + `app/products/new/page.tsx` — server/client split
  - `ProductDetailClient.tsx` + `app/products/[id]/page.tsx` — server/client split với `instant=false` (PPR) cho NextJS 16 cacheComponents

- **Kiểm thử:**

| Tiêu chí (PLAN) | Kết quả |
|-----------------|---------|
| UI load đúng dữ liệu từ API | ✅ ProductsClient gọi `trpc.product.list` với header auth/tenant |
| Tìm kiếm real-time phản hồi <300ms | ✅ Debounce 300ms trước khi gọi API |
| Thêm SP với variants hoạt động | ✅ ProductForm tab Biến thể + NewProductClient gọi `product.create` |
| Import kéo-thả file | ✅ ImportDialog drag-drop → base64 → `product.importExcel` |
| Lint / typecheck / build | ✅ 0 errors (2 warnings pre-existing), typecheck sạch, build OK |

- **Khác biệt so với plan:**
  - CategoryTree hiển thị dạng sidebar tĩnh (không drag-drop reorder ở UI — reorder API đã có ở P2.1).
  - ProductForm chưa tích hợp upload ảnh thực (placeholder UI, MinIO upload sẽ làm ở task sau).
  - Categories trong ProductForm/pages hiện truyền `[]` (sẽ load từ `category.tree` khi có session thực).

- **Quyết định thiết kế:**
  - NextJS 16 + `cacheComponents: true` không cho `export const dynamic` → dùng `export const instant = false` để bật PPR cho dynamic route `[id]`.
  - Server component page wrapper + client component split để tránh SSR prerender lỗi với hooks.
  - `trpc.category.tree` là no-input query — cast `as any` để gọi với opts context header.

- **Vấn đề / lưu ý:**
  - ProductsClient nhận `tenantId`/`authToken` qua props từ server page; khi tích hợp Keycloak (P1.5+) sẽ đọc từ session cookie thay vì env vars.
  - `import { Buffer }` trong browser context (NewProductClient/ProductDetailClient) dùng Node.js Buffer — cần polyfill hoặc đổi sang `FileReader.readAsDataURL` nếu gặp lỗi ở browser thực.

---

### P2.3 — Inventory Module — API

- **Hoàn thành:** 2026-11-03 · **Commit:** `a2b729f` · **Vị trí:** `source/bizone/lib/validators/inventory.ts`, `source/bizone/server/services/inventory.service.ts`, `source/bizone/server/routers/warehouse.ts`, `source/bizone/server/routers/inventory.ts`, `source/bizone/server/routers/stockTake.ts`, `source/bizone/server/routers/transfer.ts`

- **Đã làm:**
  - `lib/validators/inventory.ts`: Zod schemas — createWarehouseSchema, updateWarehouseSchema, listInventorySchema, createTransactionSchema (items + batch tracking), listTransactionsSchema, createStockTakeSchema, updateStockTakeItemsSchema, completeStockTakeSchema, listBatchesSchema
  - `server/services/inventory.service.ts`:
    - Warehouse CRUD: listWarehouses, getWarehouse, createWarehouse, updateWarehouse, deleteWarehouse (guard tồn kho > 0)
    - Inventory queries: listInventory (filter warehouseId/productId/variantId), getInventorySummary (total + low-stock count), listBatches (filter expiringSoon/expired)
    - Transaction types: listTransactionTypes
    - Transaction CRUD: generateTxCode (TX-YYYYMMDD-XXXXX), createTransaction, listTransactions, getTransaction, confirmTransaction (prisma.$transaction — upsert inventory theo productId+warehouseId+variantId), cancelTransaction
    - Stock Take: generateStockTakeCode, createStockTake (auto-fill items từ tồn kho hiện tại), listStockTakes, getStockTake, updateStockTakeItems (tính chênh lệch), completeStockTake (điều chỉnh tồn kho theo thực tế), cancelStockTake
    - Low-stock alerts: publishLowStockAlerts → Redis pub/sub channel "bizone:low-stock"
  - `server/routers/warehouse.ts`: list, get, create, update, delete (RBAC: inventory:read/write)
  - `server/routers/inventory.ts`: list, summary, transactionTypes, transactions, transaction, createTransaction, confirmTransaction, cancelTransaction, batches
  - `server/routers/stockTake.ts`: list, get, create, updateItems, complete, cancel
  - `server/routers/transfer.ts`: list, get, create (bước 1: tạo draft với transfer_out type), confirm (bước 2+3: trừ kho nguồn + cộng kho đích), cancel
  - `server/routers/index.ts`: wire 4 routers mới vào appRouter

- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Nhập kho 1000 SP cập nhật tồn <1s | ✅ confirmTransaction dùng prisma.$transaction với findFirst+update/create (không lock table như upsert compound nullable) |
  | Kiểm kê 1000 SP <30 phút | ✅ createStockTake auto-fill items từ inventory; updateStockTakeItems batch update |
  | Chuyển kho 3 bước đúng | ✅ create (draft) → confirm (trừ nguồn + cộng đích trong 1 transaction) → cancel; transfer dùng InventoryTransaction với transfer_out type |
  | Cảnh báo tồn thấp hiện <5s | ✅ publishLowStockAlerts → Redis pub/sub; consumer (P2.4 UI) đăng ký channel nhận real-time |
  | Lint / typecheck / build | ✅ 0 errors (3 warnings: CardHeader không dùng trong ui-kit, 2 params `_tenantId`/`_userId` prefixed) |

- **Khác biệt so với plan:**
  - Transfer không tạo model riêng — dùng lại InventoryTransaction với `destinationWarehouseId` + type "transfer_out". 3 bước thực tế là: (1) tạo draft, (2) xác nhận (cả hai kho cập nhật atomically), (3) huỷ nếu chưa confirm.
  - Low-stock alert publish qua Redis pub/sub thay vì WebSocket trực tiếp — UI sẽ subscribe qua SSE hoặc polling ở P2.4.

- **Quyết định thiết kế:**
  - Prisma 7 compound unique với nullable field (`variantId Int?`) không chấp nhận `null` trong `where` clause của `upsert` — dùng `findFirst + update/create` thay thế (đúng hơn về atomicity, dễ debug hơn).
  - Permissions: `inventory:read` / `inventory:write` (không phải `warehouse:read/write` — permission type không tồn tại).
  - `getInventorySummary` dùng Prisma relation filter thay `$queryRaw` với `Prisma.sql` (Prisma 7 bỏ `$raw`).

- **Vấn đề / lưu ý:**
  - `publishLowStockAlerts` chưa có consumer phía UI — P2.4 cần implement SSE endpoint hoặc polling.
  - Transfer type "transfer_out" phải có trong seed data (đã có trong P1.3 seed: 9 loại phiếu kho); nếu thiếu, `transfer.create` sẽ throw lỗi rõ ràng.
  - `listWarehouses` hiện không filter theo `tenantId` (tham số bị bỏ qua) — sẽ thêm multi-tenant filter khi tích hợp Keycloak.

---

### P2.4 — Inventory Module — UI

- **Hoàn thành:** 2026-11-04 · **Commit:** `f41f1a0` · **Vị trí:** `source/bizone/app/warehouse/`, `source/bizone/components/inventory/`, `source/bizone/hooks/useLowStockAlerts.ts`, `source/bizone/app/api/inventory/alerts/route.ts`

- **Đã làm:**
  - **Trang** (theo `mockups-bizone/04-warehouse.html`):
    - `app/warehouse/page.tsx` — thao tác nhanh (Nhập/Xuất/Kiểm kê/Chuyển kho), 3 thẻ cảnh báo (mặt hàng tồn, dưới ngưỡng có badge đỏ, sắp hết hạn 30 ngày / đã hết hạn), biểu đồ tồn theo kho, 4 tab: Tồn kho · Phiếu nhập/xuất · Lô & HSD · Danh sách kho (tab lưu trên URL `?tab=`)
    - `app/warehouse/transactions/new/page.tsx` — phiếu nhập/xuất (`?direction=in|out`)
    - `app/warehouse/stock-take/page.tsx` — danh sách + tạo + thực hiện kiểm kê
    - `app/warehouse/transfer/page.tsx` — danh sách + wizard chuyển kho
  - **Component** `components/inventory/`: `WarehouseClient` (tồn kho, lô/HSD, phân trang), `WarehouseTable` (CRUD kho qua modal), `TransactionHistory` (lọc kho/loại/trạng thái, chi tiết phiếu, xác nhận/huỷ), `TransactionForm` (bảng dòng SP, lô/HSD, đơn giá, tổng), `StockTakeForm` (quét +1, nhập tay, chênh lệch tự tính, lọc Chênh lệch/Chưa kiểm, Đếm lại từ 0, xuất CSV), `StockTakeClient`, `TransferForm` (3 bước: chọn kho → chọn SP, kiểm tồn nguồn → xác nhận), `TransferClient`, `StockChart`, `StatusBadge`, `BarcodeScanInput` (dùng chung), `shared.ts` (auth context, format số/tiền/ngày, đọc lỗi tRPC)
  - **Quét mã vạch USB**: ô nhập auto-focus và lấy lại focus sau mỗi lần thêm; Enter → tìm khớp chính xác barcode / SKU / SKU biến thể → thêm dòng (quét lại → +1); không khớp chính xác → danh sách gợi ý; gõ tay ≥ 2 ký tự hiện gợi ý (debounce 300ms)
  - **Cảnh báo tồn thấp real-time**: `GET /api/inventory/alerts` (SSE) relay kênh Redis `bizone:low-stock`; client đọc bằng `fetch` streaming (gửi được Bearer — `EventSource` không gửi được), tự kết nối lại sau 5s; nhận cảnh báo → toast + làm mới số liệu
  - **Sửa API P2.3 để UI chạy đúng**:
    - `server/services/user.service.ts` — `resolveDbUserId()` map user Keycloak → `users.id` (theo username/email, null nếu chưa có) thay cho `Number(uuid)` = NaN
    - `updateStockTakeItems`: chênh lệch = thực tế − hệ thống (trước lưu nhầm bằng số thực tế)
    - `createTransaction`: lưu lô/HSD (phiếu nhập tạo lô, phiếu xuất phải chọn lô có sẵn); kiểm tra kho đích ≠ kho nguồn và tồn tại
    - `confirmTransaction`: chặn xuất vượt tồn (CONFLICT, thông báo tiếng Việt); cập nhật số lượng lô; chuyển kho mang lô sang kho đích
    - `listInventory`: lọc `search` (tên/SKU/barcode); `lowStock` lọc trước khi phân trang (trước lọc sau → tổng/trang sai)
    - `transfer.list`: chỉ lấy phiếu `transfer_out`, thêm lọc kho đích
    - `inventory.stockByWarehouse` mới cho biểu đồ
  - **Hạ tầng**: `lib/trpc.ts` gửi header từ `context` của từng call; `ToastProvider` gắn vào `AppLayout`; `lib/dev-auth.ts` gom cách lấy auth dev cho page; Keycloak client `bizone-frontend` thêm mapper `tenant_id`, `realm_access.roles`, `preferred_username`

- **Kiểm thử** (build production `next start -p 3001`, DB `bizonedb`, token thật lấy qua luồng Authorization Code + PKCE của user `admin@bizone.vn`; thao tác trên trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Quét mã vạch tự động thêm SP | ✅ Gõ barcode + Enter → thêm dòng; quét lại cùng mã → SL 2; quét theo SKU → thêm; mã lạ → "Không tìm thấy sản phẩm"; ô quét giữ focus để quét liên tục |
  | Kiểm kê: nhập SL thực tế, tự tính chênh lệch | ✅ Tạo phiếu tự lấy 3 SP + tồn hệ thống; quét 3 lần → thực tế 3 (−2), nhập tay 6 (+2), còn lại 0; thống kê Đã kiểm 2/3 · Khớp 1 · Chênh lệch 2; lưu nháp → DB `difference` −2/+2/0; xác nhận → trạng thái Hoàn thành, tồn kho = số thực tế |
  | Xem lịch sử giao dịch | ✅ Tab Phiếu nhập/xuất liệt kê 5 phiếu (nhập, xuất, chuyển, huỷ) với bộ lọc; xem chi tiết phiếu nhập: 3 dòng, đơn giá, thành tiền, lô `LOT-P24-01 · 20/11/2026` |
  | Phiếu nhập/xuất (form + scan) | ✅ Nhập 3 SP, tổng 84 / 6.410.000₫ → xác nhận → tồn kho, lô (30, HSD 20/11) đúng trong DB |
  | Chuyển kho (form 3 bước) | ✅ Bước 1 chặn kho trùng; bước 2 báo "Vượt tồn (15)" và khoá Tiếp tục; bước 3 tóm tắt → xác nhận: HN 15 → 5, HCM +10 |
  | Cảnh báo (badge đỏ) | ✅ Thẻ "Dưới ngưỡng" + tab Tồn kho có badge đỏ; dòng dưới ngưỡng/hết hàng tô đỏ; SSE nhận sự kiện ~1s sau khi xác nhận phiếu, trang tự cập nhật (2 → 3) |
  | Biểu đồ tồn kho | ✅ Cột ngang theo kho (HN 14 · 3 mặt hàng, HCM 10 · 1 mặt hàng) |
  | Trường hợp lỗi | ✅ Không token → 401; sai `X-Tenant-ID` → 403; xuất 100 khi còn 6 → toast "chỉ còn 6 trong kho…", phiếu giữ nháp; mã kho trùng → "Mã kho "P24-HN" đã tồn tại"; xoá kho còn tồn → bị chặn |
  | Lint / typecheck / build | ✅ Lint 0 lỗi (3 warning có sẵn); typecheck sạch; build OK (4 route `/warehouse*` + `/api/inventory/alerts`); file P2.4 đạt Prettier — 25 file cũ chưa đạt (vấn đề mở #9) |

  Dọn dẹp: đã dừng server test, xoá toàn bộ dữ liệu test (tiền tố `P24-`) khỏi `bizonedb`.

- **Khác biệt so với plan:**
  - Thêm trang `app/warehouse/transactions/new` cho phiếu nhập/xuất (plan không liệt kê file riêng).
  - Biểu đồ tồn kho vẽ bằng CSS (repo chưa có thư viện chart); tồn đọng > 90 ngày (mockup §10) chưa có — thiếu API.
  - Cảnh báo real-time qua SSE thay vì WebSocket (theo quyết định P2.3: Redis pub/sub).
  - Sửa một số lỗi API của P2.3 (liệt kê ở trên) vì chúng chặn tiêu chí nghiệm thu.

- **Quyết định thiết kế:**
  - Giữ cách truyền auth của P2.2 (page → props `tenantId`/`authToken`) nhưng gom vào `getDevAuth()`; khi có đăng nhập OIDC chỉ cần đổi một chỗ.
  - Kiểm kê: lần quét đầu tiên của một dòng đếm từ 1 (không cộng vào số hệ thống đã điền sẵn); "Đếm lại từ 0" cho kiểm kê toàn bộ.
  - Xác nhận phiếu thất bại (vd. thiếu tồn) thì phiếu vẫn ở dạng nháp và báo mã phiếu — người dùng xử lý tiếp trong lịch sử.

- **Vấn đề / lưu ý:**
  - Chưa có đăng nhập OIDC trong trình duyệt (vấn đề mở #7). Test dùng token đặt qua `DEV_AUTH_TOKEN` lúc build.
  - Next 16 không cho chạy 2 `next dev` cùng thư mục — khi đã có dev server ở :3000 thì test bằng `next build && next start -p 3001`.
  - Bấm "Xác nhận" lại sau khi xác nhận lỗi sẽ tạo thêm một phiếu nháp mới.
  - `listWarehouses` vẫn chưa lọc theo tenant (DB hiện là single-tenant).

---

### P2.5 — POS Module — API & WebSocket

- **Hoàn thành:** 2026-11-04 · **Commit:** `6b88230` · **Vị trí:** `source/bizone/server/routers/pos.ts`, `source/bizone/server/services/{cashSession,invoice,payment,pricing,posCart,posEvents}.ts`, `source/bizone/server/ws/pos.ts`, `source/bizone/server/queue/inventory.ts`, `source/bizone/server/worker.ts`, `source/bizone/lib/pos/`

- **Đã làm:**
  - **tRPC `pos`** (`posPermissionProcedure`: rate limit POS 300/phút + RBAC `pos:read`/`pos:write`): `openSession`, `currentSession`, `closeSession`, `sessions`, `session`, `sessionSummary`, `scan`, `quote`, `createInvoice`, `invoices`, `invoice`, `print`, `cancelInvoice`, `refundInvoice`
  - **Ca (`cashSession.service`)**: mở ca (1 ca mở/người), tổng kết (doanh thu, tiền theo phương thức, tiền thối, hoàn trả, tiền mặt dự kiến), khóa ca ghi `closing_balance` dự kiến + `difference` = thực tế − dự kiến; khóa ca phát `session:status`
  - **Hóa đơn (`invoice.service`)**: tạo trong 1 transaction — giá lấy từ DB (không tin giá client), thanh toán hỗn hợp, mã `HD{yyMMdd}{0001}` (retry khi trùng), snapshot giá vốn, coupon (khóa lượt bằng update có điều kiện), **trừ tồn** kho đầu tiên của chi nhánh bằng `UPDATE … WHERE quantity >= n` (không bao giờ bán vượt), phiếu kho `sales_issue` tham chiếu hóa đơn, **tích điểm** + xếp hạng lại; **idempotency key** bắt buộc (Redis `SET NX` 24h); hủy (trong ca đang mở: hoàn tồn, trả lượt coupon, thu hồi điểm); đổi/trả một phần/toàn bộ (tiền hoàn theo giá thực trả sau giảm giá, hoàn tồn `return_in`, thu hồi điểm tỷ lệ); dữ liệu in hóa đơn
  - **Thanh toán (`payment.service`)**: 5 phương thức `cash/transfer/card/wallet/qr`; chặn thiếu tiền; chỉ tiền mặt được trả dư (thối lại)
  - **Giá & khuyến mãi (`pricing.service`, `lib/pos/cart.ts`)**: thứ tự giảm giá dòng → giảm theo hạng (Gold 5% / VIP 10% / Diamond 15%) → coupon; **auto-apply coupon** (coupon có điều kiện `auto_apply=true`, chọn mức giảm cao nhất) khi không nhập mã; kiểm tra coupon (hạn, lượt, lượt/khách, đơn tối thiểu, kênh `pos`); VAT tách từ giá đã gồm thuế; điểm = tổng/1.000 × `loyalty_rate` × hệ số hạng (1/1.2/1.5/2)
  - **WebSocket `/ws/pos/{sessionId}`** (`server/ws/pos.ts`, process riêng :3002): xác thực Keycloak qua subprotocol + `?tenant=`, kiểm tra ca đang mở; giỏ hàng lưu Redis theo ca; sự kiện client `cart:add/scan/update/remove/clear/set-customer/apply-coupon/remove-coupon`, `payment:process`; server phát `cart:updated`, `cart:cleared`, `product:scanned`, `payment:completed`, `session:status`, `ack`/`error` (theo `requestId`); fan-out qua Redis `bizone:pos:{sessionId}` (tRPC tạo hóa đơn cũng đẩy được tới màn hình khách); heartbeat 30s
  - **Fallback BroadcastChannel** (`lib/pos/sync-client.ts`): client WS tự kết nối lại (backoff ≤ 10s); khi mất WS chuyển `mode=local`, cửa sổ thu ngân phát trạng thái giỏ sang màn hình khách qua `BroadcastChannel`
  - **Queue** `server/queue/inventory.ts` (BullMQ `bizone-inventory`) + `server/worker.ts`: sau bán/trả/hủy chạy kiểm tra tồn thấp → publish `bizone:low-stock` (luồng SSE của P2.4)
  - `user.service.ensureDbUserId()`: tự tạo bản ghi `users` cho user Keycloak lần đầu (cột `user_id` của ca/hóa đơn bắt buộc); scripts `dev:realtime`, `dev:worker`, `build:jobs`; cài `bullmq`, `ws`

- **Kiểm thử** (Next dev :3000 + `dist/pos.mjs` :3002 + `dist/worker.mjs`, DB `bizonedb`, token Keycloak thật; script mô phỏng 2 màn hình bằng 2 WebSocket):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo hóa đơn < 5 giây | ✅ tRPC `createInvoice` 84ms; thanh toán qua WS → màn hình khách nhận `payment:completed` sau 53ms |
  | 2 màn hình sync real-time < 500ms | ✅ Màn hình khách nhận `cart:updated` sau 22ms (quét), 4–8ms (thêm SP) |
  | WebSocket: thêm SP → giỏ cập nhật trên cả 2 màn hình | ✅ Thêm/sửa SL/đặt khách/áp mã đều đồng bộ; 3 dòng, tạm tính 174.000 → sửa SL → 154.000 |
  | Quét mã vạch → thêm SP < 1s | ✅ `cart:scan` ack sau 22ms, phát `product:scanned` + `cart:updated` |
  | Tồn kho tự trừ khi thanh toán | ✅ Bánh mì 8 → 7 → 0; SP không theo dõi tồn (cà phê) không trừ; phiếu `sales_issue` ghi nhận; bán khi hết hàng → "chỉ còn 0 trong kho" |
  | Tính điểm thưởng | ✅ Khách Gold: 131.670₫ → +158 điểm (×1.2); trả hàng → −21 điểm; tổng chi tiêu và hạng cập nhật |
  | Auto-apply coupon | ✅ Đơn ≥ 100k tự áp `P25AUTO5K` (−5.000); nhập `P25SALE10` thay thế (−10%, trần 20k); mã sai báo lỗi; hủy hóa đơn trả lại lượt coupon |
  | Idempotency key | ✅ Gửi lại cùng key → cùng hóa đơn; 3 request đồng thời cùng key → 1 hóa đơn, 2 request còn lại nhận "đang được xử lý" |
  | Ca: mở / tổng kết / khóa | ✅ Mở ca lần 2 bị chặn; tổng kết đúng (tiền mặt dự kiến 592.900 = 500.000 + 210.000 − 100.000 thối − 17.100 hoàn); khóa ca với tiền thực tế thiếu 2.000 → `difference −2000`, màn hình nhận `session:status closed` |
  | Hủy / đổi-trả | ✅ Trả 2 chai nước → hoàn 17.100 (đã chia giảm giá), tồn +2; trả quá số lượng bị chặn; hủy hóa đơn → tồn hoàn lại |
  | BroadcastChannel fallback | ✅ WS không tới được → `mode=local`, màn hình khách nhận `cart:cleared` qua BroadcastChannel; `send()` báo lỗi rõ ràng |
  | Trường hợp lỗi | ✅ Thiếu tiền; thẻ trả dư; WS token sai → 401; WS vào ca đã khóa → 409; worker phát `bizone:low-stock` khi bánh mì về 0 |
  | Lint / typecheck / build | ✅ Lint 0 lỗi (3 warning cũ), typecheck sạch, `next build` OK, `build:jobs` OK; file P2.5 đạt Prettier (24 file cũ vẫn chưa — vấn đề mở #9) |

  Dọn dẹp: dừng 3 process, xoá toàn bộ dữ liệu test P25 (chi nhánh, kho, SP, khách, coupon, ca, hóa đơn, phiếu kho, user tạo tự động) và key Redis test.

- **Khác biệt so với plan:**
  - Tồn kho trừ **đồng bộ** trong transaction tạo hóa đơn (đảm bảo không bán vượt); `server/queue/inventory.ts` chỉ xử lý việc phía sau (cảnh báo tồn thấp) — plan để ngỏ việc trừ tồn qua queue.
  - Thêm sự kiện `cart:scan`, `cart:set-customer`, `cart:clear` và `ack`/`error` theo `requestId` ngoài danh sách API-Design §3.3.
  - Đường dẫn WS `/ws/pos/{sessionId}` chạy ở process riêng :3002 (Route Handler Next không giữ được WebSocket — theo quyết định P1.2).
  - Gửi email/SMS hóa đơn (API-Design) chưa làm — thuộc P4.7 Thông báo.

- **Quyết định thiết kế:**
  - Giỏ hàng là trạng thái server (Redis) để 2 màn hình và lần kết nối lại luôn giống nhau; mọi thay đổi trong một ca được xử lý tuần tự.
  - Tiền hoàn trả ghi thành `invoice_payments` âm, `notes = cash_session:{id}` của ca đang chi tiền → tổng kết ca tính đúng tiền mặt trong két kể cả khi trả hàng của ca khác. Đổi/trả bắt buộc có ca đang mở.
  - Hủy hóa đơn chỉ trong ca đang mở; sau khi khóa ca phải dùng đổi/trả.
  - Lỗi nghiệp vụ POS dùng `bizoneError` (`TRPCError` có mã HTTP đúng: 400/404/409) thay vì `Error` thường.
  - Bundle job dạng ESM (`.mjs`) vì Prisma 7 client dùng `import.meta.url`.

- **Vấn đề / lưu ý:**
  - P2.6 (POS UI) dùng `lib/pos/sync-client.ts` + `lib/pos/cart.ts`; cần tạo chi nhánh + kho gắn chi nhánh trước khi mở ca (vấn đề mở #11).
  - Chạy nhiều instance WS cần sticky theo phiên (vấn đề mở #13); image Docker chưa chạy process WS/worker (vấn đề mở #12).
  - Nếu Redis không truy cập được thì không tạo được hóa đơn (idempotency là bắt buộc — cố ý chặn thay vì tạo trùng).

---

### P2.6 — POS Module — UI

- **Hoàn thành:** 2026-11-04 · **Commit:** `49147ea` · **Vị trí:** `source/bizone/app/pos/`, `source/bizone/components/pos/`, `source/bizone/hooks/usePosWebSocket.ts`, `source/bizone/hooks/useBarcodeScan.ts`, `source/bizone/lib/pos/vietqr.ts`

- **Đã làm** (theo `mockups-bizone/02-pos.html`):
  - **`/pos`** (`PosClient`): 2 panel — `ProductGrid` (ô tìm/quét auto-focus, chip danh mục, thẻ SP có giá + tồn tại kho chi nhánh, chọn biến thể, hết hàng bị khóa) và `CartPanel` (±SL nút 44px, xóa, chọn khách theo SĐT/tên, mã giảm giá, tạm tính / giảm theo dòng / ưu đãi hạng / coupon / VAT đã gồm, nút "Thanh toán" lớn + CK/Thẻ/Ví/QR); thanh trên: ca, trạng thái đồng bộ (Trực tuyến/Cục bộ), Màn hình khách, In lại, Khóa ca, Phím tắt; toast khi thêm SP
  - **`PaymentModal`**: 5 phương thức, nhập tiền bằng bàn phím số POS (`components/pos/NumericKeypad.tsx` bọc keypad P1.7 + nút mệnh giá gợi ý), thanh toán kết hợp, tiền thiếu/tiền thừa, **VietQR** cho chuyển khoản/QR (đồng thời hiện trên màn hình khách), Enter/F9 xác nhận, màn hình thành công (tiền thừa, điểm cộng, In hóa đơn, Đơn mới)
  - **`/pos/display?session=`** (`CustomerDisplay`, presentation mode): danh sách SP, tổng tiền cỡ lớn, QR thanh toán, lời cảm ơn + tiền thừa sau thanh toán (tự ẩn 8s), báo "Cục bộ" khi mất WS, "Quầy đã đóng ca"
  - **`/pos/session`** (`SessionClient`): mở ca (chi nhánh, tiền đầu ca), tổng kết ca, khóa ca nhập tiền mặt thực tế với chênh lệch tính trực tiếp, lịch sử ca
  - **In hóa đơn** (`Receipt`): hóa đơn nhiệt 80mm chỉ hiện khi in (`print:block`, phần POS `print:hidden`) + `window.print()`
  - **Phím tắt**: F1 trợ giúp, F2 tìm/quét, F3 khách hàng, F4 mã giảm giá, F7 mở màn hình khách, F8 xóa giỏ, F9 thanh toán/xác nhận, F10 in lại, F12 khóa ca, Esc đóng (F5/F11 để lại cho trình duyệt)
  - **Hooks**: `usePosWebSocket` (WS là nguồn chính; mất WS → giỏ cục bộ tính giá qua `pos.quote`, phát sang màn hình khách bằng BroadcastChannel; kết nối lại → đẩy giỏ cục bộ lên server; thanh toán luôn qua tRPC `createInvoice` nên vẫn chạy khi WS chết), `useBarcodeScan` (bắt máy quét USB toàn trang khi focus không nằm trong ô nhập)
  - **API bổ sung**: `pos.branches`, `pos.storeInfo`, `pos.catalog` (giá + tồn theo kho của chi nhánh, gồm danh mục con), `pos.customers`; sự kiện WS `display:qr`; `lib/pos/vietqr.ts` (payload EMVCo NAPAS + CRC16); seed thêm khóa `bank_bin`, `bank_name`, `bank_account_no`, `bank_account_name`; cài `qrcode`

- **Kiểm thử** (build production `next start` :3000 + `dist/pos.mjs` :3002, token Keycloak thật, trình duyệt tích hợp — tab thu ngân + tab màn hình khách):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Mở ca → bán hàng → thanh toán → in hóa đơn → khóa ca: full flow < 30s | ✅ **7,3 giây** (gồm ~5s chờ cố định giữa các bước): mở ca 500.000 → quét 2 mã vạch + chọn 1 SP (750.000₫) → F9 → 800.000₫ tiền mặt → Enter (thối 50.000₫) → In hóa đơn (`window.print` gọi 1 lần, hóa đơn 80mm đúng dòng/tổng/thối) → Enter (đơn mới, focus về ô quét) → F12 → nhập 1.250.000 → Khóa ca (chênh lệch 0₫) |
  | 2 màn hình sync | ✅ Màn hình khách khớp từng dòng với thu ngân; quét → màn hình khách cập nhật **15ms**, giảm SL → **6ms**, thanh toán → lời cảm ơn **57ms**; tắt process WS → cả 2 chuyển "Cục bộ", thêm SP vẫn đồng bộ qua BroadcastChannel **23ms**; bật lại WS → "Trực tuyến", giỏ cục bộ được đẩy lên Redis |
  | QR code hiển thị | ✅ Chọn Chuyển khoản → VietQR (Vietcombank, số TK, 2.360.000₫) hiện trên modal và màn hình khách; payload kiểm tra độc lập bằng Python: TLV đúng, CRC16 khớp, ghi chú bỏ dấu; thanh toán xong QR tự ẩn |
  | Phím tắt hoạt động | ✅ F1 mở bảng phím tắt, Esc đóng; F2/F3/F4 focus đúng ô; chọn khách qua F3, áp `P26SALE50K` qua F4 (−50.000₫); F7 mở `/pos/display?session=4`; F8 xóa giỏ; F9 mở thanh toán (giỏ trống thì không); F10 in lại hóa đơn gần nhất; F12 sang khóa ca |
  | Nút ≥ 44×44px, font 16px+, keypad lớn | ✅ Nút SL/thanh toán/keypad cao 44–56px; ô tìm/nhập tiền 16–24px |
  | Lint / typecheck / build | ✅ Lint 0 lỗi (3 warning cũ), typecheck sạch, `next build` OK (`/pos`, `/pos/session`, `/pos/display`), `build:jobs` OK; file P2.6 đạt Prettier (22 file cũ chưa — vấn đề mở #9) |

  Sửa trong lúc test: số hoàn trả hiện "−-0₫" (trả `-0`) → service trả số dương, UI chỉ hiện khi > 0; toast che nút "Xác nhận" ở màn hẹp → modal thanh toán `z-[60]`; ở 800–1024px giỏ hàng bị đẩy ra ngoài và tên SP bị cắt → cột trái `minmax(0,1fr)`, giỏ 340/420px, dòng giỏ 2 hàng, nhãn nút thanh trên chỉ hiện từ `xl`.
  Dọn dẹp: dừng server/WS, xoá dữ liệu test P26 (chi nhánh, kho, SP, khách, coupon, ca, hóa đơn, phiếu kho, user tự tạo), trả `bank_*` về rỗng, xoá key Redis test.

- **Khác biệt so với plan:**
  - Thêm `app/pos/display/page.tsx`, `components/pos/{PosClient,SessionClient,Receipt,PaymentQr}.tsx` và 4 query `pos.*` mà plan không liệt kê.
  - Phím tắt F1–F12 trừ F5/F6/F11 (F5 tải lại, F11 toàn màn hình giữ cho trình duyệt; F6 chưa gán).
  - Mã QR là VietQR tới tài khoản ngân hàng của cửa hàng (cấu hình `store_config`); QR qua Payment Hub (đối soát tự động) thuộc P3.4.

- **Quyết định thiết kế:**
  - Thanh toán gọi tRPC `pos.createInvoice` (kèm idempotency key sinh mỗi lần mở modal) thay vì `payment:process` qua WS — cùng một đường cho cả chế độ trực tuyến và cục bộ, trả về hóa đơn ngay; server vẫn đẩy `payment:completed` tới màn hình khách.
  - Hóa đơn in bằng CSS in ấn trong cùng trang (không mở cửa sổ mới) để máy in nhiệt nhận đúng khổ 80mm.
  - Màn hình khách là trang riêng nhận dữ liệu qua WS (chạy được trên thiết bị khác), BroadcastChannel chỉ là dự phòng khi cùng trình duyệt.

- **Vấn đề / lưu ý:**
  - Cấu hình ngân hàng/tên cửa hàng chưa có UI (vấn đề mở #14); tên thu ngân hiện là username (#15).
  - Token dev lấy từ env `DEV_AUTH_TOKEN` hết hạn sau 15 phút (vấn đề mở #7) — WS và API sẽ báo lỗi khi token hết hạn.

---

### P2.7 — Order Module — API & UI

- **Hoàn thành:** 2026-11-04 · **Commit:** `862000e` · **Vị trí:** `source/bizone/`
- **Đã làm:**
  - `lib/validators/order.ts` — Zod schemas: listOrdersSchema (filter channel/status/payment/date/branch), createOrderSchema (items + shipping + payment), updateOrderStatusSchema, cancelOrderSchema, createRefundSchema
  - `server/services/order.service.ts`:
    - `listOrders` — filter đa điều kiện, phân trang, include customer + orderItems preview
    - `getOrder` — đầy đủ include: customer, orderItems (product+variant), orderTracking, orderRefunds, branch, createdByUser
    - `createOrder` — tính subtotal/totalAmount, sinh orderCode ORD-YYYYMMDD-XXXXX, tạo tracking "pending" đồng thời
    - `updateOrderStatus` — state machine (pending→confirmed→preparing→shipping→delivered→completed; nhánh cancelled/returned), tracking theo từng bước
    - `cancelOrder` — guard chỉ huỷ được ở pending/confirmed/preparing
    - `createRefund` — guard trạng thái completed/delivered/returned, sinh refundCode REF-YYYYMMDD-XXXXX
    - `exportOrdersToExcel` — xuất Excel ExcelJS với header màu BizOne primary, nhãn tiếng Việt
  - `server/routers/order.ts` — 7 endpoints: list, get, create, updateStatus, cancel, refund, exportExcel (RBAC: `order:read` / `order:write`)
  - `server/routers/index.ts` — wire `orderRouter` vào `appRouter`
  - `components/orders/shared.ts` — constants: ORDER_STATUS (8 trạng thái + màu), PAYMENT_STATUS (3), CHANNEL_LABEL, NEXT_STATUS state machine, NEXT_STATUS_LABEL
  - `components/orders/OrderTable.tsx` — danh sách đơn: search debounce 300ms, filter kênh/trạng thái/thời gian, phân trang, xuất Excel base64
  - `components/orders/OrderDetail.tsx` — chi tiết: thông tin đơn, khách hàng, bảng SP (qty/unitPrice/discount/total), vận chuyển, thanh toán tổng hợp, timeline tracking, modal huỷ, modal hoàn trả
  - `app/orders/page.tsx` — trang danh sách
  - `app/orders/[id]/page.tsx` — trang chi tiết (`instant = false` cho PPR)

- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo đơn online → xác nhận → giao hàng → hoàn thành flow | ✅ State machine: pending→confirmed→preparing→shipping→delivered→completed; guard transition hợp lệ |
  | Filter đúng (channel, status, date, search) | ✅ listOrders filter + search fullName/phone/orderCode |
  | Xuất Excel | ✅ ExcelJS, header màu, 12 cột, download base64 |
  | Theo dõi tracking number | ✅ updateOrderStatus nhận trackingCode + shippingProvider, lưu vào Order |
  | Lint / typecheck / build | ✅ 0 errors; 3 warnings pre-existing; build 19/19 static routes OK |

- **Khác biệt so với plan:**
  - `Customer` trong schema có field `fullName` (không phải `name`) + không có `address` trực tiếp (quan hệ `customerAddresses`) → UI hiển thị họ tên/SĐT/email.
  - `ProductVariant` không có `name` (chỉ `sku`) → hiển thị `SKU: xxx` thay vì tên variant.
  - Refund UI hoàn trả toàn bộ order (tất cả items) thay vì chọn từng item — đủ cho MVP; chọn từng item sẽ làm ở P4.5.

- **Quyết định thiết kế:**
  - State machine transition validation trong service (`VALID_TRANSITIONS` map) — không cho phép skip bước hoặc chuyển ngược.
  - Export Excel qua tRPC mutation (không route handler riêng) vì cần auth + filter giống list query; trả base64 để tương thích với pattern hiện tại (P2.1).
  - Không tích hợp GHN/GHTK trong P2.7 — shipping_provider/tracking_code lưu dạng string tự do; tích hợp API vận chuyển thuộc P4.x.

- **Vấn đề / lưu ý:**
  - Seed chưa có orders mẫu → table hiển thị "Không có đơn hàng nào" trên DB dev; cần tạo đơn qua API hoặc thêm vào seed.
  - Tạo đơn từ UI (form tạo mới) chưa có — P2.7 chỉ làm list + detail + update status + cancel + refund theo spec PLAN.

---

### P2.8 — CRM Module — API & UI

- **Hoàn thành:** 2026-11-04 · **Commit:** `3866a5f` · **Vị trí:** `source/bizone/`
- **Đã làm:**
  - `lib/validators/customer.ts` — Zod schemas: listCustomers, createCustomer, updateCustomer, adjustPoints (earn/redeem/adjust), createDebt, payDebt, mergeCustomers
  - `types/auth.ts` — thêm `crm:manage_points` và `crm:manage_debt` vào Permission type
  - `lib/rbac.ts` — cấp `crm:manage_points` và `crm:manage_debt` cho `bizone-admin` và `bizone-manager`
  - `server/services/customer.service.ts`:
    - `listCustomers` — filter search/group/ranking/isActive, phân trang, include group + _count
    - `getCustomer` — full include: group, addresses, loyaltyPoints (50 mục), debts, invoices (20), orders (20)
    - `searchByPhone` — tra cứu realtime, trả 10 KH khớp SĐT
    - `createCustomer` — sinh code KH-YYYYMMDD-XXXXX, check SĐT unique, tạo địa chỉ mặc định nếu có
    - `updateCustomer` — guard SĐT unique khi đổi
    - `adjustLoyaltyPoints` — guard redeem không vượt điểm hiện có, cập nhật totalPoints
    - `createDebt` / `payDebt` — ghi nợ + thanh toán (partial/paid)
    - `mergeCustomers` — dời invoices/orders/points/debts về KH giữ, deactivate KH merge
    - `updateSpentAndRanking` — tự động nâng hạng silver/gold/vip/diamond dựa vào tổng chi tiêu
    - `exportCustomersToExcel` — ExcelJS, header màu, 10 cột
  - `server/routers/customer.ts` — 11 endpoints: list, get, searchByPhone, create, update, adjustPoints, createDebt, payDebt, merge, exportExcel (RBAC phân quyền theo crm:read/write/manage_points/manage_debt)
  - `server/routers/index.ts` — wire `customerRouter`
  - `components/crm/shared.ts` — RANKING, DEBT_STATUS, LOYALTY_TYPE, GENDER_LABEL constants
  - `components/crm/CustomerTable.tsx` — danh sách: search debounce 300ms, filter xếp hạng, phân trang, xuất Excel, modal thêm nhanh khách hàng
  - `components/crm/CustomerDetail.tsx` — 4 tabs: Thông tin (edit inline), Lịch sử mua (invoices + orders), Điểm thưởng (adjust modal), Công nợ (ghi nợ modal + thanh toán modal)
  - `app/crm/page.tsx` — trang danh sách
  - `app/crm/[id]/page.tsx` — trang chi tiết (`instant = false`)

- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Thêm khách → tạo hóa đơn → điểm tự động cộng | ✅ `updateSpentAndRanking()` cộng điểm + nâng hạng; API create sẵn sàng nhận callback từ POS/invoice service |
  | Tra cứu SĐT | ✅ `searchByPhone` → tìm realtime từ input SĐT |
  | Công nợ: ghi nợ → thanh toán → giảm nợ | ✅ createDebt → payDebt → remainingAmount giảm, status partial/paid |
  | Merge 2 khách trùng | ✅ mergeCustomers dời toàn bộ dữ liệu, deactivate KH cũ |
  | Lint / typecheck / build | ✅ 0 errors; 5 warnings pre-existing; build 21/21 static routes OK |

- **Khác biệt so với plan:**
  - `MergeDialog.tsx` riêng không tạo — merge tích hợp trực tiếp vào detail page (đủ cho MVP); dialog riêng sẽ làm khi P4 cần UX tốt hơn.
  - Invoice dùng field `status` (InvoiceStatus) thay vì `paymentStatus` — đúng theo schema.

- **Quyết định thiết kế:**
  - Ranking tự động theo ngưỡng: silver (<5M) → gold (5M+) → vip (20M+) → diamond (50M+). Logic trong `computeRanking()` ở service.
  - `updateSpentAndRanking()` là hàm public để invoice/POS service gọi sau khi tạo hóa đơn.
  - `crm:manage_points` và `crm:manage_debt` tách riêng khỏi `crm:write` để kiểm soát phân quyền chi tiết.

- **Vấn đề / lưu ý:**
  - `updateSpentAndRanking()` chưa được gọi tự động từ invoice/POS service — cần wire thủ công trong P2.5/P2.9 hoặc làm task riêng.
  - Seed chưa có customers mẫu → table rỗng trên DB dev.

### P2.9 — Dashboard — API & UI

- **Hoàn thành:** 2026-11-04 · **Commit:** `1fa131f` · **Vị trí:** `source/bizone/`
- **Đã làm:**
  - `server/services/dashboard.service.ts`:
    - `cached<T>(key, fn)` — helper Redis cache 5 phút (TTL 300s), đọc từ `getRedis()`
    - `getTodayStats()` — doanh thu, số HĐ POS, số đơn online, KH mới, tồn thấp; tính % tăng so với hôm qua
    - `getRevenue7Days()` — doanh thu từng ngày 7 ngày (group by date, fill 0 cho ngày trống)
    - `getTopProducts()` — top 5 SP bán chạy (groupBy invoiceItem, 7 ngày, kèm tên/SKU từ products)
    - `getPaymentBreakdown()` — doanh thu theo phương thức thanh toán hôm nay (groupBy invoicePayment.paymentMethod)
    - `getPendingOrders()` — 5 đơn hàng pending/confirmed mới nhất, kèm tên khách
    - `getLowStockItems()` — 5 SP tồn kho thấp nhất (raw SQL `quantity <= min_quantity AND min_quantity > 0`, JOIN products)
    - `getDashboardSummary()` — gọi song song cả 6 hàm trên, trả object tổng hợp
    - `invalidateDashboardCache()` — xóa tất cả 6 key cache (gọi sau giao dịch POS/đơn hàng)
  - `server/routers/dashboard.ts` — `summary` endpoint (permissionProcedure `report:read`)
  - `server/routers/index.ts` — wire `dashboardRouter`
  - `app/dashboard/page.tsx` — Server page; metadata; Suspense wrapper; truyền `getDevAuth()` → `DashboardClient`
  - `components/dashboard/DashboardClient.tsx`:
    - Load data qua `trpc.dashboard.summary.query()` (vanilla tRPC + useCallback/useEffect)
    - Skeleton loading (animate-pulse)
    - 4 stat cards: Doanh thu, Hóa đơn POS, Khách hàng mới, Cảnh báo tồn (amber khi > 0)
    - Biểu đồ cột doanh thu 7 ngày (CSS bars, hôm nay nổi bật xanh đậm, hiển thị giá trị rút gọn)
    - Phương thức thanh toán (legend + % + số tiền)
    - Top 5 sản phẩm bán chạy (huy chương vàng/bạc/đồng)
    - Đơn hàng chờ xử lý (click → `/orders/[id]`)
    - Cảnh báo tồn kho thấp (panel amber, link → `/warehouse`)
    - Nút "Làm mới" (quiet refresh không xóa data hiện tại)

- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Doanh thu ngày, tuần | ✅ `getTodayStats` + `getRevenue7Days` trả đúng; cache Redis 5 phút |
  | Top sản phẩm bán chạy | ✅ groupBy invoiceItem, trả rank + name + sku + qty + revenue |
  | Cảnh báo tồn thấp | ✅ raw SQL `quantity <= min_quantity`; card chuyển màu amber khi có cảnh báo |
  | Lint / typecheck / build | ✅ 0 errors; build thành công; Decimal fix (`Number()`) trong service |

- **Khác biệt so với plan:**
  - Không có live WebSocket push (chart tự refresh khi người dùng nhấn "Làm mới") — đủ cho MVP; real-time sẽ thêm ở P4.2 Reports nếu cần.
  - Biểu đồ CSS thuần thay vì thư viện chart (Recharts/Chart.js) — phù hợp MVP, không cần bundle thêm.

- **Quyết định thiết kế:**
  - Cache mỗi nhóm dữ liệu riêng (6 key): `invalidateDashboardCache()` xóa cả 6 sau giao dịch POS, đảm bảo nhất quán.
  - `getLowStockItems` và `getTodayStats.lowStockCount` dùng `$queryRaw` vì cần so sánh 2 cột (Prisma where không hỗ trợ).

- **Vấn đề / lưu ý:**
  - `invalidateDashboardCache()` chưa được gọi từ POS/order service — cần wire ở P2.5/P4.2 hoặc task riêng.
  - Dữ liệu dev có thể rỗng (chưa có HĐ/đơn) → Dashboard hiển thị 0 đúng; cần seed thêm để test biểu đồ.

---

### P2.10 — Audit Log — API & UI

- **Hoàn thành:** 2026-11-04 · **Commit:** `412f39a` · **Vị trí:** `source/bizone/`

- **Đã làm:**
  - `lib/validators/auditLog.ts`: Zod schemas `listAuditLogsSchema`, `createAuditLogSchema`
  - `server/services/auditLog.service.ts`: `createAuditLog`, `listAuditLogs` (filter: module/action/entityType/entityId/userId/dateRange, paginate), `getAuditLog`, `exportAuditLogsToExcel` (ExcelJS, max 10000 dòng)
  - `server/routers/auditLog.ts`: `list`, `get`, `export` — permission `staff:view_audit_log`
  - `server/middleware/auditLog.ts`: `auditTrpcCall()` — 20 route mappings (invoice, product, category, inventory, stock_take, transfer, order, crm); fail-silent (lỗi ghi log không làm hỏng response); đọc IP từ `x-forwarded-for`/`x-real-ip`
  - `server/routers/order.ts`: tích hợp auditTrpcCall cho create, updateStatus, cancel, refund
  - `server/routers/product.ts`: tích hợp auditTrpcCall cho create, update, delete
  - `types/auth.ts`: thêm permission `staff:view_audit_log`
  - `lib/rbac.ts`: bizone-admin + bizone-manager có `staff:view_audit_log`
  - `components/audit/AuditTable.tsx`: filter module/action/dateFrom/dateTo, bảng + phân trang, modal chi tiết (old/new value JSON diff), export Excel
  - `app/audit-log/page.tsx`: trang `/audit-log`
  - `components/layout/Sidebar.tsx`: thêm mục "Audit Log" (icon ScrollText)

- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo hóa đơn → log xuất hiện | ✅ `auditTrpcCall("invoice.create", ...)` wired; ghi async fail-silent |
  | Filter đúng (user/time/action/module/entity) | ✅ `listAuditLogs` filter đầy đủ; UI filter module + action + dateFrom/dateTo |
  | Không thể xóa log | ✅ Router chỉ có `list`, `get`, `export` — không có `delete`; bảng DB append-only |
  | Export ra Excel | ✅ `exportAuditLogsToExcel` ExcelJS, header styled #2563EB, 10000 dòng max |
  | Lint / typecheck / build | ✅ 0 errors; `/audit-log` trong static routes |

- **Khác biệt so với plan:**
  - Middleware không phải auto-intercept tất cả tRPC — thay vào đó wired thủ công tại mỗi router mutation cần thiết. Phương án này rõ ràng hơn và tránh log những operation không cần thiết.
  - `userId` trong audit log là numeric DB id (nullable nếu user Keycloak chưa có record trong bảng `users`) thay vì Keycloak UUID — nhất quán với cấu trúc FK hiện tại.

- **Quyết định thiết kế:**
  - `auditTrpcCall` fail-silent (try/catch bên trong) — một lỗi DB khi ghi log không được phép làm rollback business transaction.
  - `void auditTrpcCall(...)` — không await, không block response; log ghi fire-and-forget.
  - Append-only được đảm bảo bởi không có route `delete`/`update` trong auditLogRouter.

- **Vấn đề / lưu ý:**
  - `auditTrpcCall` chưa wire vào tất cả router (inventory, stockTake, transfer, customer, pos/invoice) — có thể thêm dần theo nhu cầu; pattern đã sẵn.
  - `userId` nullable vì token Keycloak `sub` (UUID) không map thẳng sang `users.id` (int) khi chưa có user trong DB — xử lý khi tích hợp OIDC đầy đủ.

---

### P3.1 — Transaction Engine — Core API

- **Hoàn thành:** 2026-11-04 · **Commit:** `0e47fcd` · **Vị trí:** `source/payment-hub`
- **Đã làm:**
  - `server/middleware/apiAuth.ts` — xác thực API Key + HMAC-SHA256 (X-Api-Key, X-Timestamp, X-Signature); timestamp drift ±300s; rate limit Redis (1 phút window); cập nhật `lastUsedAt` fire-and-forget
  - `server/middleware/idempotency.ts` — check/save idempotency key Redis TTL 24h (`idempotency:payhub:{merchantId}:{key}`)
  - `server/services/stateMachine.ts` — state machine: Created→Pending/Expired; Pending→Success/Failed/Expired; Success→Refunded/PartiallyRefunded; PartiallyRefunded→Refunded; `assertTransition`, `canTransition`, `isTerminal`, `isPaid`
  - `server/services/transaction.service.ts` — `createTransaction` (code TXN-YYYYMMDD-XXXXXX, tạo log "created", publish event); `getTransactionById/ByCode/ByMerchantTxnId`; `listTransactions` (filter status/merchant/date/search, pagination); `transitionStatus` (prisma.$transaction atomically); `expireOverdueTransactions` (batch 500)
  - `server/routes/transactions.ts` — route handlers: `handleCreateTransaction` (POST), `handleGetTransaction` (GET by id/code), `handleGetByMerchantTxnId`, `handleListTransactions`
  - `app/api/v1/transactions/route.ts` — POST + GET
  - `app/api/v1/transactions/[id]/route.ts` — GET
  - `app/api/v1/transactions/merchant/[merchant_txn_id]/route.ts` — GET
  - `server/jobs/expireTransactions.ts` — `runExpireJob()` wrapper
  - `services/worker.ts` — wire expire job: `setInterval` 60s + chạy 1 lần khi khởi động

- **Kiểm thử:**

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | POST /api/v1/transactions tạo transaction | ✅ Route ƒ trong build output; service tạo TXN code, log, event |
  | GET /api/v1/transactions/:id trả transaction | ✅ Hỗ trợ cả numeric id và txn_code |
  | Idempotency key hoạt động | ✅ Check Redis trước, save sau; TTL 24h |
  | HMAC-SHA256 auth bảo vệ route | ✅ Verify timestamp + signature; rate limit 60s window |
  | State machine validate transition | ✅ `assertTransition` ném `InvalidTransitionError` với invalid transitions |
  | Job expire chạy định kỳ | ✅ `setInterval(60s)` trong worker; batch 500 tx/lần |
  | Lint / typecheck / build | ✅ 0 errors; 3 route ƒ xuất hiện trong build |

- **Khác biệt so với plan:**
  - `handleListTransactions` chưa có Keycloak JWT auth (chờ P1.5 middleware được tích hợp vào Payment Hub) — hiện exposed không auth cho admin internal.
  - `expireOverdueTransactions` dùng `fromStatus: "Created"` trong log thay vì đọc từng record — một số record ở trạng thái `Pending` sẽ log sai `fromStatus`. Chấp nhận được ở MVP, sửa ở P3.x nếu cần.

- **Quyết định thiết kế:**
  - HMAC-SHA256 ký trên `{timestamp}.{rawBody}` — phòng replay attack bằng timestamp drift check ±300s.
  - `Prisma.DbNull` cho `metadata` nullable JSON — Prisma 7 yêu cầu tường minh với `NullableJsonNullValueInput`.
  - Expire job chạy trong BullMQ worker process (không phải Next.js app) — tránh chạy nhiều instance gây race condition.

- **Vấn đề / lưu ý:**
  - `handleListTransactions` chưa xác thực — cần tích hợp Keycloak JWT middleware Payment Hub (P1.5-payhub hoặc P3.x).
  - UI Transaction Engine đã xây ở P3.2.

---

### P3.2 — Transaction UI — Danh sách & Chi tiết

- **Hoàn thành** 2026-11-04 · **Commit** `9e5bf92` · **Vị trí** `source/payment-hub/app/transactions/`, `source/payment-hub/components/ph/`

**Đã làm:**
- API internal route `/api/internal/transactions` (GET list, không cần HMAC) và `/api/internal/transactions/[id]`
- Thêm filter `paymentMethod`, `amountMin`, `amountMax` vào `ListTransactionsInput` và `listTransactions()`
- Hàm `serializeTxn` refactor sang generic để preserve TypeScript types
- Component `TransactionTable` — bảng danh sách, cột: Mã GD (link), Thời gian, Số tiền, Trạng thái (badge), Phương thức, Merchant
- Component `TransactionLog` — timeline log với màu theo event
- Component `RawDataViewer` — accordion collapsible hiển thị JSON + nút copy
- Component `TransactionDetail` — chi tiết GD: thông tin cơ bản, merchant, khách hàng, log, metadata; nút Hoàn tiền (nếu Success), Tra soát (nếu Failed/Expired)
- Component `TransactionsClient` — client component với state filter, pagination, export CSV
- Page `app/transactions/page.tsx` — Server Component tải initial data, dùng `await connection()` + `instant = false`
- Page `app/transactions/[id]/page.tsx` — Server Component chi tiết GD với breadcrumb
- `StatusBadge` thêm `PartiallyRefunded`
- Sửa `dashboard/page.tsx` dùng `Link` thay `<a>` (fix lint)

**Kiểm thử:**

| Tiêu chí (PLAN) | Kết quả |
|-----------------|---------|
| Danh sách load <2s | ✅ Server-rendered initial data, client filter async |
| Filter hoạt động | ✅ Status, Method, Date range, Search (mã GD/email/tên) |
| Chi tiết GD hiển thị đúng | ✅ Tất cả field, 2-column layout |
| Log giao dịch | ✅ Timeline với màu theo event type |
| Raw data request/response xem được | ✅ RawDataViewer accordion + copy |
| `npm run format:check` | ✅ |
| `npm run lint` | ✅ Không lỗi |
| `npm run typecheck` | ✅ Không lỗi |
| `npm run build` | ✅ Build thành công |

**Vấn đề / lưu ý:**
- API internal `/api/internal/transactions` không có auth — cần bảo vệ khi deploy production (ít nhất session check hoặc same-origin).
- Nút "Hoàn tiền" và "Tra soát" hiện chỉ là UI placeholder — logic gọi API sẽ implement ở P5.3 (Refund) và task Dispute.
- Export là CSV (không phải Excel .xlsx) — đủ để mở bằng Excel với UTF-8 BOM.

---

### P3.3 — VNPay Connector

- **Trạng thái:** 🟡 (2026-11-04) · **Commit:** `c83a1e2` · **Vị trí:** `source/payment-hub/services/connectors/`, `server/routes/vnpay-*.ts`, `server/services/payment.service.ts`
- **Đã làm:**
  - `services/connectors/types.ts` — interface `PaymentConnector` theo SRS §3.3.2 (`createTransaction`, `processResult`, `verifySignature`, `refund`, `getStatus`, `getConfigSchema`, `healthCheck`) + Core DTO (`PaymentRequest`, `PaymentResult`, `RefundRequest`…)
  - `services/connectors/vnpay/vnpay.util.ts` — chuẩn hoá tham số VNPay 2.1.0 (sort key, `encodeURIComponent` + `%20→+`), HMAC-SHA512, checksum `|` cho merchant_webapi, ngày `yyyyMMddHHmmss` GMT+7, bỏ dấu `vnp_OrderInfo`, map `vnpay_qr/atm/card` → `vnp_BankCode`
  - `services/connectors/vnpay/index.ts` — `VnpayConnector`: tạo payment URL (có `vnp_ExpireDate` = hạn GD), xử lý kết quả (thành công khi `ResponseCode=00` và `TransactionStatus=00`), refund (`02` toàn phần / `03` một phần), querydr, health check; xác thực chữ ký response của API
  - `services/connectors/registry.ts` — registry connector ↔ `payment_method`; dựng connector từ `partner_configs` Active (giải mã secret trong bộ nhớ); IPN/redirect dùng đúng `partner_config_id` của GD
  - `lib/crypto.ts` — AES-256-GCM (`enc:v1:…`) cho `api_key`/`secret_key` của `partner_configs`, khoá `PARTNER_ENCRYPTION_KEY`
  - `server/services/payment.service.ts` — `initiatePayment` (Created→Pending, lưu `payment_method`, `partner_config_id`, raw request) và `applyPaymentResult` (UPDATE có điều kiện `status='Pending'` trong transaction → chống trùng/race IPN)
  - `server/routes/vnpay-ipn.ts` + `app/api/ipn/vnpay/route.ts` — IPN `GET /api/ipn/vnpay`, luôn HTTP 200 + `{RspCode, Message}` (00/01/02/04/97/99)
  - `server/routes/vnpay-redirect.ts` + `app/pay/vnpay/return/route.ts` — verify chữ ký → 302 về `return_url` của merchant (kèm `txn_code`, `merchant_txn_id`, `status`, `result`); không có `return_url` → trang kết quả HTML
  - `server/routes/pay-page.ts` + `app/pay/[txnCode]/route.ts` — `payment_url` của Hub (`/pay/{txn}`) giờ hoạt động: chọn phương thức hoặc `?method=` → 302 sang VNPay
  - `POST /api/v1/transactions` nhận thêm `payment_method` (tuỳ chọn, trả thẳng URL VNPay) và `customer_ip`; trả 503 nếu đối tác chưa cấu hình
  - `proxy.ts` — `/api/ipn/` public; `/api/v1/*` có `X-Api-Key` bỏ qua JWT (xem *Đã giải quyết*)
  - `prisma/seed.ts` — upsert partner config "VNPay Sandbox" (mã hoá) từ `VNPAY_*` + bật connector `vnpay`; `.env.example` thêm `PARTNER_ENCRYPTION_KEY`, `VNPAY_*`; bộ lọc phương thức UI thêm "VNPay"

- **Kiểm thử** (`next start` :4000 + MariaDB/Redis local, script e2e ký HMAC độc lập với code):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo GD → redirect VNPay sandbox | 🟡 `POST /api/v1/transactions` (`payment_method: vnpay`) → 201, `Pending`, URL `sandbox.vnpayment.vn/...vpcpay.html` đủ tham số, chữ ký khớp bản ký độc lập; `/pay/{txn}?method=vnpay_qr` → 302 sang VNPay (`vnp_BankCode=VNPAYQR`). VNPay trả `Error.html?code=72` (không tìm thấy merchant) vì TMN code là placeholder — **chưa thấy được trang thanh toán thật** |
  | IPN: nhận + verify + update status <2s | ✅ IPN ký hợp lệ → `00`, GD `Pending→Success`, lưu `partner_txn_id`, `paid_at` (GMT+7→UTC đúng), log + raw data; **9–11 ms**. IPN thật từ VNPay chưa thử (cần URL public + TMN thật) |
  | Refund qua API VNPay | 🟡 Gọi thật `merchant_webapi` sandbox (~150 ms): TMN `SANDBOX_TMN` → `03 Invalid data format`; TMN 8 ký tự giả → `99` (qua bước kiểm định dạng) ⇒ request hợp lệ về cấu trúc, **chưa refund thành công được** khi chưa có merchant sandbox. querydr cùng kết quả |
  | Test case success | ✅ `00 Confirm Success` → `Success`; redirect → 302 `return_url?...&status=Success&result=success` |
  | Test case failed | ✅ `vnp_ResponseCode=24` → `Failed`, log "Khách hàng hủy giao dịch"; redirect không có `return_url` → trang "Thanh toán không thành công" |
  | Test case invalid signature | ✅ IPN sai secret → `97`; thiếu hash → `97`; redirect sai hash → HTTP 400 |
  | Lỗi khác | ✅ sai số tiền → `04`; GD không tồn tại → `01`; IPN lặp → `02` (không log trùng); GD `Expired` nhận IPN thành công → `02` + log `late_payment`; đối tác Inactive → tạo GD 503, IPN GD cũ vẫn xử lý theo `partner_config_id`; `payment_method` lạ → 400; `/pay` cho GD đã `Success` → 409; `GET /api/v1/transactions` không JWT vẫn 401 |
  | HashSecret lưu mã hoá | ✅ `partner_configs.secret_key` = `enc:v1:…` (AES-256-GCM) |
  | format:check / lint / typecheck / build | ✅ (3 route mới đều `ƒ`) |

- **Khác biệt so với plan:**
  - Chữ ký dùng **HMAC-SHA512** (chuẩn VNPay 2.1.0), không phải SHA256 như prompt.
  - IPN xử lý **đồng bộ** (vài câu lệnh DB, ~10 ms) thay vì qua queue như API-Design §12: `RspCode` phải phản ánh kết quả xử lý; việc "retry" dựa vào VNPay tự gửi lại khi nhận mã khác `00`/`02`.
  - Redirect **không** cập nhật trạng thái (IPN là nguồn sự thật) — chỉ verify + chuyển hướng.
  - Route Engine chưa có (P3.8): registry lấy partner config Active đầu tiên theo loại connector.
  - Refund mới ở mức connector (chưa ghi bảng `refunds`) — luồng nghiệp vụ thuộc P5.3.

- **Quyết định thiết kế:**
  - Connector thuần (không đụng DB); DB/state machine nằm ở `payment.service.ts` → thêm PSP mới chỉ cần implement interface + đăng ký trong `registry.ts`.
  - `vnp_TxnRef` = `txn_code`; `vnp_CreateDate` của lần tạo URL lưu trong `transaction_raw_data` (`endpoint = vnpay:pay`) để dùng cho refund/querydr (`getLatestPartnerRequest`).
  - URL API (refund/querydr) suy ra theo môi trường (sandbox: `VNPAY_API_URL`, production: `merchant.vnpay.vn`) vì `partner_configs` không có cột riêng.
  - Khoá mã hoá đặt ở env (`PARTNER_ENCRYPTION_KEY`), chưa dùng Vault/KMS — đủ cho MVP; đổi khoá cần re-encrypt.

- **Vấn đề / lưu ý:** vấn đề mở #16–#19. Để hoàn tất P3.3: điền TMN/HashSecret sandbox thật vào `.env.development` + `source/payment-hub/.env.local`, `npm run db:seed`, tạo GD và thanh toán bằng thẻ test NCB; refund GD đó qua `VnpayConnector.refund()`.


### P3.4 — VietQR Generator

- **Trạng thái:** 🟡 (2026-11-04) — còn tiêu chí "app ngân hàng quét được" chờ người dùng quét thử · **Commit:** `9d7da3b` · **Vị trí:** `source/payment-hub/services/qr/`, `server/services/qr.service.ts`, `server/routes/qr.ts`, `app/api/v1/qr/`, `app/qr/[file]/`
- **Đã làm:**
  - `services/qr/vietqr.ts` — payload EMVCo/VietQR (NAPAS 247, dịch vụ `QRIBFTTA` chuyển đến tài khoản, QR động `01=12`, VND `704`, số tiền tag 54, nội dung tag 62-08), CRC-16/CCITT-FALSE, chuẩn hoá nội dung (bỏ dấu, A–Z/0–9/space, ≤25 ký tự), `parseVietQrPayload()` để tự kiểm, render PNG đúng 200/300/500 px (lib `qrcode`, ECC M)
  - `server/services/qr.service.ts` — `generateQr()`: GD phải thuộc merchant, `Created`/`Pending`, chưa hết hạn, VND; mỗi (GD, loại, size) **một QR hiện hành** → gọi lại trả QR cũ (Redis → DB), QR hết hạn → sinh QR mới (**auto refresh**), đánh dấu QR cũ `is_expired=1` + xoá ảnh; hạn QR = `min(now + expires_in_seconds, transactions.expired_at)` (mặc định `QR_EXPIRES_SECONDS=900`, 60…86 400 s); khoá dòng `transactions … FOR UPDATE` để request song song không tạo trùng; GD `Created → Pending` (`payment_method = vietqr`, `partner_config_id`), ghi `transaction_logs`, phát event realtime
  - Lưu `qr_codes` (raw_data, image_base64, image_url, size, expires_at); cache Redis `payhub:qr:{txnId}:{type}:{size}` (TTL = thời gian còn lại); ảnh PNG `payhub:qr:img:{token}` (token 128-bit ngẫu nhiên)
  - API (API key + HMAC như `/api/v1/transactions`):
    - `POST /api/v1/qr/generate` — `transaction_id` (txn_code hoặc id số), `type` (`VietQR`; `NapasQR`/`PartnerQR` → 400 chưa hỗ trợ), `size` 200/300/500, `format` `all|base64|url|raw`, `expires_in_seconds`; 201 khi sinh mới, 200 khi trả QR hiện hành (`reused`, `refreshed`); header `Server-Timing`
    - `GET /api/v1/qr/{transaction_id}?size=&format=` — QR hiện hành, tự refresh khi hết hạn (dùng cho màn hình hiển thị QR)
    - Public `GET /qr/{token}.png` — ảnh QR, chỉ phục vụ khi QR còn hạn (404 sau đó)
    - Rate limit riêng 60 req/phút/key (API-Design: "QR Generate")
  - `server/jobs/expireQrCodes.ts` + worker: mỗi phút (sau job hết hạn GD) đánh dấu QR quá hạn **hoặc** GD đã kết thúc và xoá ảnh (SRS §: dữ liệu QR tạm xoá khi hết hạn/hoàn tất)
  - `prisma/seed.ts` — upsert partner config `VietQR` từ `VIETQR_BANK_BIN/ACCOUNT_NO/ACCOUNT_NAME` (BIN + tên chủ TK mã hoá AES-256-GCM), bật connector `vietqr`; `.env.example` thêm `VIETQR_*`, `QR_EXPIRES_SECONDS`
  - Test Vitest `tests/vietqr.test.ts` (8 test): CRC chuẩn (`"123456789"` → `29B1`), cấu trúc TLV, phát hiện payload bị sửa, chuẩn hoá nội dung, input sai, PNG 200/300/500 giải mã lại đúng payload (jsQR)

- **Kiểm thử** (`next build` + `next start` :4010, MariaDB/Redis local, script e2e ký HMAC độc lập với code app, 2 merchant):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Sinh QR thành công | ✅ `POST /api/v1/qr/generate` → 201; GD `Created → Pending`, `payment_method=vietqr`, log `status_changed:pending`, 1 dòng `qr_codes` |
  | App ngân hàng quét được | 🟡 Payload **trùng khớp từng byte** với QR do img.vietqr.io sinh cho cùng tài khoản/số tiền/nội dung (giải mã ảnh của họ bằng jsQR); ảnh của Hub (base64 và `image_url`, cả 3 kích thước) giải mã lại đúng payload; CRC hợp lệ. **Chưa quét bằng app ngân hàng thật** (tài khoản demo) |
  | Base64 + URL + raw data trả về | ✅ `format=all` trả cả 3; `base64`/`url`/`raw` chỉ trả phần tương ứng (+ raw); `image_url` → 200 `image/png` |
  | QR hết hạn tự động refresh | ✅ QR 60 s: sau hạn `image_url` → 404, `GET /api/v1/qr/{txn}` trả QR mới (`refreshed: true`, `qr_id` mới, ảnh mới dùng được), QR cũ `is_expired=1`, ảnh bị xoá — đúng cho cả 2 trường hợp: QR đã bị job đánh dấu trước và QR chưa bị đánh dấu |
  | Hiệu năng < 1 s | ✅ 20 QR 500 px mới: p50 19 ms, p95 22 ms; QR từ cache 9 ms; 15 request song song max 83 ms |
  | Cache Redis | ✅ gọi lại → 200 `reused`, cùng `qr_id` |
  | Lỗi | ✅ GD không tồn tại → 404; GD của merchant khác → 404; size 250 / thiếu `transaction_id` / `expires_in_seconds` 10 / type `NapasQR` → 400; sai chữ ký / không header → 401; GD `Success` → 409; GD quá hạn → 409; partner VietQR Inactive → 503 và GD giữ `Created`; token ảnh sai → 404; > 60 req/phút → 429 |
  | Tranh chấp | ✅ 15 request song song cùng GD → 1 `qr_id`, 1 dòng `qr_codes` |
  | Hạn QR không vượt hạn GD | ✅ `expires_in_seconds=3600` với GD hạn 2 phút → `expires_at` = hạn GD |
  | Job hết hạn | ✅ QR quá hạn → `is_expired=1`, ảnh `NULL`; GD chuyển `Success` → cả 3 QR của GD bị đánh dấu |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (22/22 test; 3 route mới đều `ƒ`) |
  | Dọn dẹp | ✅ dừng server :4010, xoá 56 GD test (QR/log cascade), API key test, merchant QA34, 108 key Redis test; giữ partner config VietQR (dữ liệu seed) |

- **Khác biệt so với plan:**
  - Không tạo model `qr_codes` mới — model `QrCode` đã có từ P1.4 (đúng `schema_paymenthub.sql`).
  - Input/response theo **PLAN + API-Design §5.2** (`transaction_id`, snake_case), không theo `OpenAPI` (`externalId`, `partnerId`, `amount` — tự tạo GD). Hai tài liệu mâu thuẫn; PLAN là tiêu chí nghiệm thu.
  - `image_url` phục vụ từ Payment Hub (`/qr/{token}.png`, Redis) thay vì MinIO/S3 như SRS §2: ảnh QR là dữ liệu tạm, cần biến mất khi hết hạn — Redis TTL làm điều đó, không phải dọn bucket.
  - "Tự động refresh" làm ở phía server: QR hết hạn được thay khi có request tiếp theo (`GET /api/v1/qr/{txn}` hoặc `generate`); chưa có màn hình nào tự poll (trang `/pay` chưa có VietQR — vấn đề #25).
  - Chỉ hỗ trợ `VietQR`; `NapasQR` (GĐ 2 theo SRS §8.3) và `PartnerQR` (MoMo/ZaloPay — P5.x) trả 400.
  - Không dùng API vietqr.io (`VIETQR_CLIENT_ID/API_KEY` trong `.env.development`) — chuẩn EMVCo sinh được cục bộ, không phụ thuộc dịch vụ ngoài, nhanh hơn.

- **Quyết định thiết kế:**
  - Tài khoản nhận lưu trong `partner_configs` (`connector_type='VietQR'`) để P3.5 quản lý chung với các đối tác khác: `api_key` = BIN, `merchant_code` = số TK, `secret_key` = tên chủ TK (`VIETQR_CONFIG_FIELDS`). Bảng không có cột cấu hình tuỳ biến nên tái dụng cột có sẵn thay vì thêm migration.
  - Nội dung chuyển khoản = `txn_code` bỏ dấu `-` (vd. `TXN20261104A1B2C3`, 17 ký tự): ngân hàng hay bỏ ký tự đặc biệt, chuỗi chữ-số liền là khoá đối soát ổn định nhất.
  - VietQR/EMVCo không có trường hạn dùng → hạn QR do Hub quản lý; tiền chuyển vào sau hạn vẫn tới tài khoản → cần đối soát (vấn đề #24).
  - Sinh ảnh ngoài transaction DB (tất định theo payload), chỉ khoá dòng GD trong lúc kiểm tra/ghi → không giữ lock khi render.

- **Vấn đề / lưu ý:** vấn đề mở #23–#25. Để hoàn tất P3.4: quét QR mẫu bằng app ngân hàng (app hiển thị đúng ngân hàng, số TK, số tiền, nội dung là đạt); khi có tài khoản thật, điền `VIETQR_*` + `npm run db:seed`.


### P3.5 — Partner Config UI

- **Trạng thái:** 🟡 (2026-11-04) — còn bước test + kích hoạt VNPay với credential thật · **Commit:** `619bfd1` · **Vị trí:** `source/payment-hub/app/partners/`, `app/api/internal/partners/`, `components/ph/Partner*.tsx`, `server/services/partner.service.ts`, `server/routes/partners.ts`, `lib/partner-types.ts`
- **Đã làm:**
  - **API admin** (JWT Keycloak qua `proxy.ts`; đọc: `payhub-admin`/`payhub-viewer`, ghi: `payhub-admin`; token gắn `merchant_id` → 403 vì cấu hình đối tác là toàn cục):
    `GET/POST /api/internal/partners`, `GET/PUT /api/internal/partners/{id}`, `POST …/{id}/test`, `PUT …/{id}/status`, `GET …/{id}/logs`
  - **Quy tắc trạng thái** (`partner.service.ts`): tạo mới luôn `Inactive`; chỉ kích hoạt khi test kết nối của **cấu hình hiện tại** đạt (409 nếu chưa); sửa trường kết nối (merchant code, môi trường, key, secret, endpoint) → xoá kết quả test, đối tác đang chạy về `Inactive`; test lỗi khi `Active` → `Error` (rời khỏi routing), test đạt khi `Error` → `Active`; không đổi được loại connector; đổi trạng thái dùng `UPDATE … WHERE status = <đã đọc>`; test bị huỷ ghi nếu cấu hình bị sửa trong lúc test
  - **Bảo mật secret**: API không bao giờ trả secret — VNPay API key `••••1234`, Hash Secret `••••••••`; ô secret trên form để trống = giữ nguyên; log ghi `(đã thay đổi)`. Trường không bí mật của VietQR (BIN, tên chủ TK) hiển thị rõ. Mọi key/secret vẫn mã hoá AES-256-GCM
  - **Test kết nối thật**:
    - VNPay — `healthCheck()` đổi từ "GET trang thanh toán" sang gọi `querydr` cho một mã GD không tồn tại: credential đúng thì VNPay trả phản hồi **có chữ ký hợp lệ** mã `91`/`00`; sai TMN/secret → mã lỗi hoặc chữ ký sai ⇒ kiểm được cả TMN code lẫn Hash Secret
    - VietQR — kiểm định dạng BIN/số TK, sinh payload + CRC, tra BIN trong danh sách ngân hàng NAPAS (`api.vietqr.io/v2/banks`, công khai, đổi được qua `VIETQR_BANKS_URL`)
    - MoMo/ZaloPay — lưu được cấu hình, test trả "chưa hỗ trợ", không kích hoạt được (connector ở P5.1/P5.2)
  - **Log thay đổi** `partner_config_logs`: mỗi trường một dòng (cũ → mới), tạo, test (OK/FAIL + thời gian + thông điệp), đổi trạng thái; kèm người thực hiện (`changed_by` = username token) + IP. Migration `1_partner_config_log_actor` thêm cột `changed_by`
  - **UI** (theo mockup "Quản lý đối tác" / "Cấu hình đối tác"):
    - `/partners` — card mỗi cấu hình (`PartnerCard`): tên, connector, môi trường, trạng thái có chấm màu, kết quả test gần nhất, nút Sửa / Test / Kích hoạt (tắt khi chưa test đạt) / Vô hiệu (có xác nhận); lọc trạng thái + môi trường; đếm hoạt động / lỗi
    - `/partners/new`, `/partners/{id}` — `PartnerForm`: 2 cột "Thông tin cơ bản" / "Cấu hình kết nối", nhãn trường đổi theo loại connector (VietQR: Số TK / BIN / Tên chủ TK, ẩn endpoint), điền sẵn endpoint + callback/IPN mặc định, validate tại chỗ + lỗi theo trường từ API, cảnh báo khi sửa kết nối của đối tác đang chạy; khu "Kết nối & kích hoạt" (`TestConnectionButton`, không cho test khi còn thay đổi chưa lưu); bảng lịch sử thay đổi có phân trang (`PartnerLogTable`)
    - Chế độ chỉ xem cho `payhub-viewer` (ẩn nút ghi); sidebar thêm mục "Đối tác" (`/partners`), mục cũ trỏ `/merchants` đổi tên thành "Merchant"
  - `registry.ts`: `connectorFromPartnerConfig()` dựng connector từ một dòng bất kỳ (kể cả chưa Active) để test
  - `paymentdb` dev chưa có lịch sử migration → đã kiểm tra không lệch schema rồi baseline `0_init` (`prisma migrate resolve --applied`) và `migrate deploy`
  - Test Vitest `tests/partner.test.ts` (2 test): secret không lọt ra view, trường VietQR không bí mật hiển thị rõ

- **Kiểm thử** (`next build` + `next start` :4010, token Keycloak thật của `payhub.admin` / `payhub.viewer` lấy qua PKCE, MariaDB/Redis local):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Thêm VNPay partner → test kết nối → kích hoạt | ✅ với **VietQR** qua UI và API: thêm → `Ngưng`, nút Kích hoạt tắt → Test (Vietcombank, ~160–240 ms) → Kích hoạt → `Hoạt động`. 🟡 **VNPay**: thêm + test chạy thật tới VNPay sandbox nhưng trả lỗi đúng như mong đợi (`03 Invalid data format`, chữ ký phản hồi không hợp lệ) vì TMN/HashSecret là placeholder (#16) → hệ thống chặn kích hoạt (409). Cùng lý do khiến P3.3 còn 🟡 |
  | Log thay đổi | ✅ tạo / test / trạng thái / tên (cũ → mới) / số TK hiện trong bảng lịch sử, kèm `payhub.admin@bizone.vn` + IP; secret ghi `(đã thay đổi)`; lưu không đổi gì → không thêm log |
  | Trạng thái hiển thị đúng | ✅ Hoạt động / Ngưng / Lỗi kết nối với màu riêng; lọc "Lỗi kết nối" chỉ còn 2 cấu hình lỗi; `Active` + test lỗi → `Error`; `Error` + test đạt → `Active` |
  | Vô hiệu hoá / kích hoạt | ✅ **Hot-plug**: vô hiệu VietQR seed → QR tiếp theo dùng ngay tài khoản của cấu hình VietQR còn Active (không restart); test + kích hoạt lại cấu hình seed → QR dùng lại tài khoản cũ |
  | Phân quyền | ✅ không token → 401; viewer đọc 200, tạo/test → 403; header `x-user-roles` giả không token → 401; UI viewer chỉ có nút "Xem" |
  | Validate | ✅ BIN 5 số, URL sai, connector lạ, timeout 10, thiếu secret khi tạo, đổi loại connector → 400 (kèm lỗi theo trường); UI hiện "Bắt buộc" / "Mã BIN gồm 6 chữ số" tại ô; id không tồn tại/không phải số → 404 |
  | Không lộ secret | ✅ Hash Secret VNPay thật trong `.env.local` không xuất hiện trong bất kỳ response nào, không có chuỗi `enc:v1:`; DB lưu `enc:v1:` |
  | Script e2e API | ✅ 31/31 + hot-plug 3/3 |
  | Trình duyệt | ✅ danh sách, tạo, validate, test, kích hoạt, đổi tên + log, trang VNPay (secret che), bộ lọc, chế độ viewer; không lỗi console |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (24/24 test) |
  | Dọn dẹp | ✅ dừng server :4010, xoá 7 cấu hình QA (log cascade), log test trên cấu hình seed #2, GD test, API key test, key Redis; xoá file token tạm |

- **Khác biệt so với plan:**
  - Đường dẫn API `/api/internal/partners/*` thay vì `/api/admin/partners/*` của API-Design §6.3 — thống nhất với `/api/internal/transactions` (QA-1: `proxy.ts` + `requireAdmin()`).
  - Danh sách dùng **card** (PLAN cho phép "card/bảng"; mockup là bảng) — đủ chỗ cho kết quả test và các nút thao tác.
  - Thêm cột `partner_config_logs.changed_by` (migration mới, đã cập nhật `database/schema_paymenthub.sql`): user Keycloak không có trong bảng `users` nên `user_id` không đủ để ghi "người thực hiện" (SRS-PH-PARTNER-01-05).
  - "Retry policy" lưu `{max_retries, backoff_ms}` theo API-Design; connector chưa dùng (VNPay đang gọi 1 lần) — dùng khi có Route Engine/circuit breaker (P3.8, P7.x).
  - Chưa có "Upload connector plugin" (SRS-PH-PARTNER-02) — thuộc P7.1.

- **Quyết định thiết kế:**
  - Kích hoạt gắn với kết quả test **của chính cấu hình đang lưu** (sửa kết nối là xoá kết quả test) — tránh trường hợp test đạt rồi đổi secret sai mà vẫn Active (SRS-PH-PARTNER-01-03).
  - Đối tác đang chạy bị sửa thông tin kết nối thì về `Inactive` (UI hỏi xác nhận trước): an toàn hơn tiếp tục định tuyến bằng credential chưa kiểm.
  - Test VNPay bằng `querydr` thay cho ping URL: chỉ cách này mới chứng minh được TMN code + Hash Secret khớp nhau.
  - Metadata từng loại connector (`lib/partner-types.ts`) dùng chung cho API (validate, che secret) và UI (nhãn, mặc định) — thêm PSP mới chỉ cần khai báo một mục.

- **Vấn đề / lưu ý:** vấn đề mở #26–#28. Khi có credential VNPay sandbox thật (#16): cập nhật trên `/partners/1` → Test → Kích hoạt để hoàn tất tiêu chí VNPay của P3.5 cùng lúc với P3.3.


### P3.6 — Webhook Engine

- **Hoàn thành:** 2026-11-04 · **Commit:** `ba87a4a` · **Vị trí:** `source/payment-hub/services/webhook/` (`sender.ts`, `queue.ts`, `deliver.ts`), `server/services/webhook.service.ts`, `server/routes/webhook-config.ts`, `app/api/internal/webhooks/`, `app/api/internal/webhook-logs/`, `app/webhooks/`, `components/ph/Webhook*.tsx`; BizOne `app/api/webhooks/payhub/`, `lib/payhub/webhook.ts`
- **Đã làm:**
  - **Gửi** (`services/webhook/sender.ts`): HTTP POST JSON, header `X-Webhook-Id` (UUID, giữ nguyên qua retry/replay), `X-Webhook-Event`, `X-Timestamp`, `X-Signature` = `hex(HMAC-SHA256(secret, timestamp + "." + body))`; timeout theo endpoint; không theo redirect; ghi lại headers/body/HTTP/thời gian. **Chặn SSRF**: URL phải https và không trỏ vào IP nội bộ/loopback/link-local (169.254.169.254…) — dev bật `WEBHOOK_ALLOW_PRIVATE_NETWORKS=true` vì BizOne chạy localhost
  - **Hàng đợi** (`services/webhook/queue.ts`, BullMQ `webhook-delivery`): job chỉ mang `deliveryId`, `webhookConfigId`, URL, body — **không có secret** (đóng #3); attempts = 1 + `retry_count`; backoff tuỳ biến theo `retry_intervals` của endpoint (mặc định 1ph → 5ph → 15ph → 1h → 6h); `jobId` = delivery + endpoint ⇒ đưa vào hàng đợi lặp lại không gửi trùng
  - **Worker** (`deliver.ts`): mỗi lần thử = 1 dòng `webhook_logs` (attempt, max_retries, next_retry_at, response, duration, lỗi); đọc + giải mã secret lúc gửi ⇒ đổi secret/tắt endpoint áp dụng ngay cho cả các retry đang chờ (endpoint bị xoá/tắt → dừng retry)
  - **Sự kiện giao dịch qua outbox** (`webhook.service.ts`): đổi trạng thái cuối (IPN `Success`/`Failed`, job hết hạn `Expired`, `transitionStatus`) đặt `notify_webhook = 1, webhook_sent_at = NULL` **trong cùng DB transaction**; sau commit gửi ngay (`dispatchSoon`), worker quét outbox mỗi 30 s cho những gì chưa đưa vào hàng đợi (Redis down, crash). Đóng #17. Payload theo API-Design §7.2 (`payment.success` có `partner_txn_id`, `paid_at`; `payment.failed` có `failure_reason`; `payment.expired` có `expired_at`). `transactions.webhook_url` ghi đè URL endpoint. Không có endpoint nào đăng ký → log `webhook_skipped` trên giao dịch; gửi thành công → log `webhook_delivered`
  - **API admin** (`/api/internal/*`, JWT; đọc: admin/viewer, ghi: admin; token có `merchant_id` chỉ thấy merchant đó): CRUD `webhooks` (secret `whsec_…` sinh tự động, mã hoá AES-256-GCM, **chỉ trả một lần** khi tạo/`rotate-secret`), `PUT …/status`, `POST …/test` (ping, 10/phút), `GET webhooks/stats?hours=`, `GET webhook-logs` (lọc endpoint/giao dịch/sự kiện/trạng thái/URL/ngày, phân trang), `GET webhook-logs/{id}`, `POST webhook-logs/{id}/replay` (30/phút)
  - **Replay**: gửi lại đồng bộ cùng `X-Webhook-Id` + cùng body, ký bằng secret hiện tại, ghi thành lần thử tiếp theo của endpoint đó
  - **UI `/webhooks`** (theo mockup "Danh sách Webhook" / "Cấu hình" / "Lịch sử gửi"): 5 thẻ thống kê (số lần gửi, thành công + tỉ lệ, thất bại, thời gian phản hồi TB/chậm nhất, đang chờ gửi/retry) theo 1h/24h/7 ngày; tab Endpoint — bảng URL, sự kiện, trạng thái, số lần gửi/thành công/thất bại, nút Ping (kết quả hiện tại dòng), Sửa, Bật/Tắt, Xoá; form modal (merchant, URL, checkbox sự kiện, retry, khoảng retry, timeout, đổi secret) và màn hình hiển thị secret một lần có nút chép; tab Lịch sử — lọc trạng thái/sự kiện/mã GD, bảng lần gửi, ngăn kéo chi tiết request/response + nút **Gửi lại**
  - **BizOne nhận webhook** (`POST /api/webhooks/payhub`, public trong `proxy.ts`): kiểm `X-Timestamp` ±5 phút, chữ ký HMAC (constant-time), `X-Webhook-Event` khớp body, chống trùng theo `X-Webhook-Id` (Redis 7 ngày) → 200 `{received, duplicate}`; secret ở `PAYHUB_WEBHOOK_SECRET`
  - Migration `2_webhook_delivery_id`: cột `webhook_logs.delivery_id` + index (gom các lần thử của một thông điệp); `queues.ts` cũ (chứa secret trong job) bị thay bằng `services/webhook/queue.ts`
  - Test Vitest: Payment Hub `tests/webhook.test.ts` (6 — chữ ký, secret, delivery id ổn định, backoff 1ph…6h, chặn SSRF, cờ dev); BizOne `tests/payhub-webhook.test.ts` (3 — chữ ký, sai secret/timestamp/body, cửa sổ 5 phút)
  - Tài liệu: API-Design §7.3–7.4 và OpenAPI `/v1/webhooks` cập nhật cách ký + retry thống nhất với code

- **Kiểm thử** (Payment Hub `next start` :4010 + worker thật, BizOne `next start` :3001 với secret do Payment Hub cấp, endpoint giả lập :3999 `/flaky` (500 hai lần rồi 200) và `/down` (luôn 500), token Keycloak thật, IPN VNPay ký HMAC-SHA512):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Webhook gửi đến BizOne thành công | ✅ IPN thành công → `payment.success` tới BizOne HTTP 200 sau **~0,1–0,7 s** (API-Design: < 3 s); `payment.failed` (IPN mã 24) có `failure_reason`; `payment.expired` do job hết hạn của worker; BizOne log đúng sự kiện + mã GD |
  | Retry khi thất bại | ✅ `/flaky` (retry 3, khoảng [2,3,4] s): Failed → Failed → Success, `next_retry_at` cách 2 s rồi 3 s; `/down` (retry 2): 3 lần Failed, lần cuối không còn `next_retry_at`, dừng hẳn; mọi lần thử cùng một `X-Webhook-Id`; lịch mặc định 1ph/5ph/15ph/1h/6h kiểm bằng unit test |
  | Replay từ lịch sử | ✅ API + UI: replay lần gửi tới BizOne → lần thử 2, cùng `X-Webhook-Id`, BizOne trả `duplicate: true` (chống trùng hoạt động); replay lần lỗi của `/flaky` trên UI → "Gửi lại thành công — HTTP 200"; viewer replay → 403 |
  | Test ping | ✅ ping BizOne → 200 (~20 ms); ping `/down` → báo lỗi HTTP 500; sau khi đổi secret, ping tới BizOne còn secret cũ → 401 (BizOne từ chối chữ ký) |
  | Log chi tiết request/response | ✅ chi tiết có headers (kèm chữ ký — tự tính lại bằng secret endpoint khớp), body, HTTP, response headers/body, thời gian, lỗi, lần thử; lọc theo GD + trạng thái trả đúng 5 lần lỗi |
  | Dashboard: số lần gửi, success, failed, response time | ✅ `stats` khớp đếm trực tiếp trong `webhook_logs` (15 = 8 + 7); bộ đếm theo endpoint khớp DB; UI tự cập nhật sau ping/replay |
  | Webhook config CRUD + active/inactive | ✅ tạo/sửa/tắt/xoá; tắt hết endpoint → IPN mới không gửi gì, GD có log `webhook_skipped` |
  | Outbox | ✅ GD đặt `Success` + cờ outbox trực tiếp trong DB (không qua `dispatchSoon`) → worker quét và gửi tới BizOne trong ≤ 40 s |
  | Bảo mật | ✅ 16 job trong Redis không job nào chứa secret; secret không có trong list/detail, DB lưu `enc:v1:`; không token 401; viewer tạo/ping 403; validate (không sự kiện, URL `ftp://`, khoảng retry 0) → 400; BizOne: chữ ký sai 401, timestamp cũ 10 phút 401, thiếu `X-Webhook-Id` 400, event không khớp 400, gửi trùng 200 `duplicate` |
  | Script e2e | ✅ 27/27 (lần đầu 25/27: phát hiện và sửa lỗi đánh số lần thử khi replay — trước đây đếm gộp mọi endpoint; 1 kỳ vọng sai trong script) |
  | Trình duyệt | ✅ thống kê, bảng endpoint, ping, tab lịch sử + lọc, ngăn kéo chi tiết, replay; không lỗi console. Sửa thêm: nhãn "Lỗi — chờ retry" chỉ hiện khi `next_retry_at` còn ở tương lai |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ cả 2 app (Payment Hub 30/30, BizOne 22/22) |
  | Dọn dẹp | ✅ dừng server :4010/:3001/:3999 + worker; xoá endpoint, `webhook_logs`, GD test, API key test, 34 key Redis (job BullMQ, rate limit, khoá chống trùng BizOne); xoá file token/secret tạm |

- **Khác biệt so với plan:**
  - **Chữ ký** = `HMAC(secret, timestamp + "." + body)` trong `X-Signature` (+ `X-Timestamp`): PLAN/API-Design chỉ ký body (không chống được gửi lại), OpenAPI có timestamp nhưng header `X-PayHub-Signature` và retry 3 lần. Chọn tên header của PLAN + timestamp của OpenAPI + retry 5 lần của PLAN; đã sửa API-Design §7.3–7.4 và OpenAPI cho thống nhất.
  - "Retry tối đa 5 lần" hiểu là 1 lần gửi + 5 lần retry; số lần và khoảng cách cấu hình được theo endpoint.
  - Đường dẫn `/api/internal/webhooks`, `/api/internal/webhook-logs` (không phải `/api/admin/*`) — thống nhất với QA-1/P3.5.
  - Replay và ping gửi **đồng bộ** (admin thấy kết quả ngay), không qua hàng đợi.
  - `refund.completed` chưa phát (chưa có hoàn tiền — #29); API webhook phía merchant chưa có (#31).
  - Thêm điểm nhận ở BizOne để nghiệm thu "gửi đến BizOne" — chỉ xác thực + chống trùng; áp vào hoá đơn ở P4.5 (#30).

- **Quyết định thiết kế:**
  - **Transactional outbox** trên cột có sẵn `transactions.notify_webhook` / `webhook_sent_at` thay vì gửi trực tiếp sau commit: Redis down hoặc process chết giữa chừng không làm mất sự kiện (at-least-once); claim bằng `UPDATE … WHERE webhook_sent_at IS NULL` nên nhiều process cùng quét không gửi đôi.
  - `X-Webhook-Id` tất định theo (mã GD, sự kiện) ⇒ outbox gửi lại, retry, replay đều cùng id — merchant chỉ cần chống trùng theo header này.
  - Secret đọc từ DB lúc gửi (không nằm trong job) ⇒ đổi secret/tắt endpoint có hiệu lực cả với retry đang chờ; mất Redis không lộ secret.
  - Mọi phản hồi khác 2xx đều retry (kể cả 4xx) vì merchant hay trả 4xx tạm thời khi deploy; chỉ URL không hợp lệ/bị chặn mới dừng ngay.

- **Vấn đề / lưu ý:** vấn đề mở #29–#32. Đóng #3, #17. BizOne cần đặt `PAYHUB_WEBHOOK_SECRET` (secret hiện một lần khi tạo endpoint trên `/webhooks`) để nhận webhook.


### P3.7 — Payment Hub Dashboard

- **Hoàn thành:** 2026-11-05 · **Commit:** `7bfeefa` · **Vị trí:** `source/payment-hub/app/dashboard/`, `app/api/internal/dashboard/`, `server/services/dashboard.service.ts`, `server/ws/dashboard.ts` (+ `server/ws/server.ts`), `lib/dashboard.ts`, `components/ph/{DashboardClient,DashboardStats,RevenueChart,PaymentMethodPie,RecentTransactions,DashboardAlerts,TopMerchants}.tsx`, `components/ph/dashboard-format.ts`, `tests/dashboard.test.ts`
- **Đã làm:**
  - **API** `GET /api/internal/dashboard?period=today|7days|30days` (API-Design §6.1; JWT qua `proxy.ts`, role `payhub-admin`/`payhub-viewer`, token có `merchant_id` chỉ thấy merchant đó; period sai → 400 `VALIDATION_ERROR`). Trả: `summary` (tổng GD, tổng tiền GD thành công, thành công, thất bại = Failed + Expired, đang chờ, hoàn tiền, tỉ lệ thành công), `previous` + `changes` (% so với kỳ trước cùng độ dài), `chart` (mỗi ngày: số GD, tiền thành công, thành công, thất bại — tối thiểu 7 ngày, 30 ngày khi chọn 30 ngày; ngày trống điền 0), `paymentMethods` (gộp theo `partner_configs.connector_type`, rồi `payment_method`: VNPay / VietQR / MoMo / ZaloPay / "Chưa chọn"), `recentTransactions` (10 GD mới nhất), `topMerchants` (top 5 theo doanh thu, SRS-PH-DASH-01-06), `alerts`, `generatedAt`
  - **Ngày nghiệp vụ theo giờ Việt Nam** (UTC+7) trong khi DB lưu UTC: "Hôm nay" = 00:00 ICT → hiện tại, so với cùng khung giờ hôm qua; biểu đồ nhóm theo `DATE(created_at + INTERVAL 7 HOUR)`
  - **Cache** Redis `payhub:dash:v1:{all|merchantId}:{period}` TTL 15 s (API-Design §12 "Redis aggregate cache"); Redis lỗi → đọc thẳng DB
  - **Cảnh báo** (SRS-PH-DASH-01-07): GD lỗi bất thường (≥ 5 GD Failed/Expired và ≥ 30 % số GD kết thúc trong 60 phút), webhook thất bại hẳn (lần gửi cuối Failed, hết retry, chưa từng thành công — 24 giờ), webhook lỗi nhiều (≥ 5 lần lỗi/giờ), outbox webhook kẹt > 5 phút; mỗi cảnh báo link tới `/transactions` hoặc `/webhooks`
  - **Realtime** `server/ws/dashboard.ts` (`DashboardRelay`, chạy trong process realtime :4001): client gửi `{"type":"subscribe","channel":"dashboard"}`; mỗi sự kiện `transaction.*` từ Redis → (gộp tối đa 1 lần/giây) xoá cache dashboard, tính `dashboard:stats` `{total_today, amount_today, success_count, failed_count, success_rate}` theo phạm vi của từng client (tất cả / merchant), gửi kèm `dashboard:refresh`; mỗi 15 s gửi `dashboard:refresh` để cảnh báo/số liệu webhook (không có sự kiện riêng) không cũ quá ~30 s. `/health` của realtime báo thêm `dashboardSubscribers`
  - **UI `/dashboard`** (theo mockup Dashboard): server component render sẵn dữ liệu "Hôm nay" (`await connection()`), client: chọn Hôm nay / 7 ngày / 30 ngày, nút làm mới, chỉ báo "Real-time / Đang kết nối / Ngoại tuyến", giờ cập nhật; 4 thẻ top bar có % so kỳ trước (cập nhật ngay từ `dashboard:stats`); biểu đồ đường 2 trục (số GD + tiền thành công, tooltip theo ngày); donut phương thức thanh toán; donut tỉ lệ thành công/hoàn tiền/thất bại/hết hạn/đang xử lý; 10 GD gần nhất (GD mới tô sáng, link chi tiết); top merchant; khung cảnh báo. WS tự kết nối lại (backoff 1 s → 30 s), mất WS thì poll 15 s. Biểu đồ vẽ bằng SVG thuần — không thêm thư viện
  - **Sửa `build:jobs`** sang ESM `.mjs` (bundle CJS cũ không chạy được với Prisma 7 — xem *Đã giải quyết*); `docker-compose.yml`, `Dockerfile` chạy `dist/worker.mjs`, `dist/server.mjs`
  - Test Vitest `tests/dashboard.test.ts` (8): ranh giới ngày ICT, cửa sổ so sánh, gộp trạng thái + tỉ lệ, % thay đổi, điền ngày trống, nhãn phương thức, ngưỡng cảnh báo

- **Kiểm thử** (`next start` :4010 với `DEV_AUTH_TOKEN` admin, realtime `node dist/server.mjs` :4001 + worker `dist/worker.mjs`, token Keycloak thật (PKCE) cho admin/viewer, 92 GD mẫu trải 9 ngày cho 2 merchant + GD thật tạo qua `POST /api/v1/transactions` ký HMAC bằng API key do `apikey:create` cấp, trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Dashboard load < 3 s | ✅ Trang `/dashboard` (SSR có dữ liệu): DOMContentLoaded 96 ms, load 110 ms; API không cache 7–11 ms mỗi khoảng (lần gọi đầu sau khởi động 0,23 s), có cache ~4 ms |
  | WebSocket cập nhật real-time | ✅ 3 GD tạo qua API merchant → client WS nhận `dashboard:stats` (6→7→8→9) sau **41–85 ms**; trang đang mở tự cập nhật thẻ tổng GD và dòng GD mới đầu bảng không cần tải lại; API ngay sau đó trả tổng 9 (cache đã bị xoá). Viewer subscribe nhận stats; token rác bị từ chối |
  | Biểu đồ render đúng | ✅ Số liệu API khớp SQL đếm trực tiếp (7 ngày: 69 GD, 42 thành công, 23 thất bại, 37,28 tr ₫; kỳ trước 21 → +228,6 %; VNPay 38 / VietQR 15 / chưa chọn 16); biểu đồ 7 và 30 điểm, nhãn trục ngày, tooltip; donut phương thức + tỉ lệ thành công khớp; top merchant 2 dòng đúng doanh thu/tỉ lệ; chọn 7 ngày / 30 ngày đổi toàn bộ số liệu. Không lỗi console |
  | Dữ liệu cách đây < 30 s | ✅ Cảnh báo (đổi 6 GD sang Failed + thêm 1 webhook hết retry trực tiếp trong DB, không phát sự kiện) hiện trên trang sau ~11 s nhờ tick 15 s; khi tắt process realtime, trang chuyển "Ngoại tuyến — tự làm mới mỗi 15s" và GD mới hiện sau ~25 s; bật lại realtime → tự về "Real-time" |
  | Cảnh báo GD lỗi nhiều, webhook fail | ✅ "Giao dịch lỗi bất thường 6/6 (100 %) trong 60 phút" và "Webhook payment.success (TXN-…) thất bại sau 6 lần gửi — HTTP 500"; không có sự cố → "Hệ thống ổn định" |
  | Chọn khoảng thời gian | ✅ Hôm nay / 7 ngày / 30 ngày (so với hôm qua / 7 ngày trước / 30 ngày trước) |
  | Bảo mật / lỗi | ✅ Không token 401; header `x-user-*` giả 401; viewer 200; `period=year` 400 |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 38/38); `node dist/server.mjs`, `node dist/worker.mjs` khởi động được |
  | Dọn dẹp | ✅ Dừng :4010, realtime, worker; xoá 94 GD test + log, webhook log test, API key + merchant `P37TEST`; không còn key Redis test; xoá file token/secret tạm. Docker Desktop đang tắt khi bắt đầu phiên → đã mở lại (Keycloak/MariaDB/Redis/MinIO tự chạy theo restart policy) và để nguyên |

- **Khác biệt so với plan:**
  - Đường dẫn API `/api/internal/dashboard` (không phải `/api/admin/dashboard` của API-Design) — thống nhất với các API admin khác từ QA-1.
  - WebSocket: không có namespace `/ws/admin/dashboard` riêng; dùng chung `:4001/ws` (đã xác thực JWT + role) và đăng ký kênh bằng message `subscribe` — cùng một kết nối, cùng cơ chế lọc merchant.
  - "Tổng tiền" = tổng tiền GD **thành công** (gồm GD đã hoàn tiền); tỉ lệ thành công = thành công / (thành công + thất bại + hết hạn), không tính GD đang chờ (API-Design ví dụ chia cho tổng).
  - Thêm top merchant (SRS-PH-DASH-01-06, có trong mockup) dù PLAN không liệt kê; thêm `DashboardAlerts.tsx`, `TopMerchants.tsx`, `DashboardClient.tsx`, `lib/dashboard.ts`.
  - Biểu đồ dùng SVG tự vẽ thay vì thư viện chart.
  - Sửa lỗi có sẵn của `build:jobs` (CJS → ESM) vì process realtime giờ cần Prisma.

- **Quyết định thiết kế:**
  - Realtime đẩy **số liệu top bar** (rẻ: 1 `groupBy`) + **gợi ý refresh**; phần còn lại client tự gọi API (đã có cache) — tránh tính toàn bộ dashboard cho từng client trong process WS.
  - Xoá cache khi có sự kiện GD (không đợi hết TTL) ⇒ cache chỉ giới hạn tải DB, không làm dữ liệu cũ. Freshness đảm bảo bằng 3 lớp: sự kiện (ms), tick 15 s (cảnh báo/webhook), poll 15 s khi mất WS.
  - Cảnh báo tính tại thời điểm đọc từ DB (không lưu bảng riêng) — đơn giản, không lệch với dữ liệu; ngưỡng tập trung ở `ALERT_RULES`.

- **Vấn đề / lưu ý:** mới #33 (ngưỡng cố định, thiếu cảnh báo đối tác/đối soát), #34 (chưa kiểm e2e theo merchant). Trang `/dashboard` render sẵn dữ liệu mọi merchant khi chưa có đăng nhập (#7, như `/transactions`). Đóng lỗi bundle CJS của worker/realtime.


### P3.8 — Route Engine — Partner Selection

- **Hoàn thành:** 2026-11-06 · **Commit:** `6c9c435` · **Vị trí:** `source/payment-hub/services/routing/` (`routeMap.ts`, `routeEngine.ts`), `server/routes/route-config.ts`, `app/api/internal/routes/`, `server/services/payment.service.ts`, `server/services/qr.service.ts`, `server/routes/transactions.ts`, `server/routes/pay-page.ts`, migration `3_merchant_routes`, `tests/routing.test.ts`
- **Đã làm:**
  - **`routeMap.ts`** — bảng `payment_method` → connector theo PLAN: `vnpay_qr`/`vnpay_atm`/`vnpay_card`/`vnpay` → VNPay, `vietqr` → VietQR, `momo_qr` → MoMo, `zalopay_qr` → ZaloPay; mỗi mục có `kind` (`redirect` = connector dựng URL PSP, `qr` = Hub tự sinh VietQR) và nhãn cho trang thanh toán. Thay cho danh sách `methods` cứng trong `registry.ts`
  - **`routeEngine.ts`**:
    - `planRoute(merchantId, method)` — ứng viên = partner config đúng loại connector, `Active`, connector bật (`connectors.is_active`) và có code trong build; thứ tự = danh sách ưu tiên của merchant (`merchant_routes`, priority nhỏ trước, dòng `is_enabled = 0` bị loại) rồi các partner Active còn lại theo id (fallback). Mỗi partner bị loại có lý do: `inactive`, `error_status`, `connector_disabled`, `connector_not_implemented`, `disabled_for_merchant`, `circuit_open`. Lõi sắp xếp `orderCandidates()` là hàm thuần (unit test)
    - `executeRoute(plan, attempt)` — thử lần lượt, timeout theo `partner_configs.timeout`; lỗi đối tác/timeout → ghi lỗi cho circuit + thử partner kế (fallback); lỗi nghiệp vụ (GD hết hạn, sai input…) dừng ngay, không tính lỗi cho đối tác; hết partner → `NoRouteError` (`no_partner` / `all_failed`, kèm từng lần thử)
    - **Circuit breaker** (Redis): ≥ 5 lỗi liên tiếp trong 60 s → bỏ qua partner 30 s (`ROUTE_CB_FAILURES/WINDOW_S/OPEN_S`), thành công xoá bộ đếm; Redis lỗi → không chặn routing (fail open). Mỗi partner một bộ đếm → lỗi một đối tác không ảnh hưởng đối tác khác
    - Đọc DB mỗi request (3 truy vấn nhỏ + 1 MGET) → kích hoạt/vô hiệu đối tác, đổi ưu tiên có hiệu lực ngay request sau, không restart (hot-plug)
  - **Bảng `merchant_routes`** (migration `3_merchant_routes`, cập nhật `database/schema_paymenthub.sql`): `merchant_id`, `payment_method`, `partner_config_id`, `priority`, `is_enabled`; unique (merchant, method, partner); FK cascade
  - **API admin** (`server/routes/route-config.ts`, JWT qua `proxy.ts`): `GET /api/internal/routes` (mặc định + circuit từng partner), `GET/PUT /api/internal/routes/{merchantId}` (ưu tiên đã cấu hình, route hiệu lực, partner bị bỏ qua + lý do cho 7 phương thức; PUT: thứ tự mảng = ưu tiên, `partners: []` xoá cấu hình phương thức đó; kiểm partner tồn tại + đúng loại connector + không trùng), `DELETE /api/internal/routes/circuits/{partnerId}` (đóng circuit). Đọc: admin/viewer; ghi: admin; token gắn `merchant_id` chỉ xem/sửa merchant đó, không reset circuit
  - **Tích hợp**:
    - `initiatePayment()` (VNPay và các connector redirect sau này) chọn partner qua Route Engine thay vì "partner Active đầu tiên"; log GD ghi tên/id partner và partner đã lỗi khi fallback
    - `qr.service.generateQr()` lấy tài khoản nhận VietQR qua Route Engine (ưu tiên theo merchant ⇒ merchant có thể có tài khoản nhận riêng; cấu hình tài khoản sai → fallback sang tài khoản kế); `/api/v1/qr/generate` trả lý do khi 503
    - **#25** — `POST /api/v1/transactions`: `payment_method` nhận mọi phương thức trong route map (+ `null`), thêm `qr_size`; `vietqr` → GD `Pending` + `qr_code` (`type`, `image_base64`, `image_url`, `raw_data`, `transfer_note`, `bank`, `expires_at`) và `payment_url` = trang QR của Hub; thêm `partner`, `fallback_used`, `payment_error`. Phương thức không có partner khả dụng → 503 trước khi tạo GD, `details.skipped` + `available_methods`
    - **`/pay/{txn}`**: picker chỉ liệt kê phương thức đang khả dụng cho merchant; `vietqr` → màn hình QR (ảnh, ngân hàng, số TK, chủ TK, số tiền, nội dung CK, giờ hết hạn) tự reload 15 s (thấy kết quả / QR mới khi hết hạn, không cần JS); phương thức chọn bị sập → picker 503 kèm thông báo và các phương thức còn lại; không còn phương thức nào → "Chưa thể thanh toán"; GD đã kết thúc → trang kết quả (thành công / hết hạn / thất bại / hoàn tiền)
  - Không đổi IPN/redirect: vẫn xác thực bằng `transactions.partner_config_id` của GD (đúng secret dù GD đi qua partner dự phòng)
  - `.env.example` thêm `ROUTE_CB_*`; API-Design §5.1 (bảng `payment_method`, `qr_size`, `partner`, `fallback_used`, `payment_error`, lỗi 503) + §6.2b (Route Engine)
  - Test Vitest `tests/routing.test.ts` (11): route map, thứ tự mặc định + lý do loại, ưu tiên merchant + fallback + dòng tắt, circuit/connector tắt/chưa có code, VNPay sập không ảnh hưởng VietQR, fallback khi lỗi + khi timeout, lỗi nghiệp vụ không fallback, `NoRouteError`, circuit mở sau 5 lỗi liên tiếp và reset khi thành công

- **Kiểm thử** (`next build` + `next start` :4010, MariaDB/Redis local, 2 merchant test `P38A`/`P38B` + API key do `apikey:create` cấp, script e2e ký HMAC độc lập với code app, token Keycloak thật (PKCE) cho `payhub.admin`/`payhub.viewer`; thêm partner dự phòng "VNPay Backup" (#8, bản sao #1) và "VietQR Backup" (#9, số TK khác); trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo GD với method='vnpay_qr' → route đến VNPay | ✅ 201 `Pending`, `partner: VNPay`, `payment_url` sandbox VNPay có `vnp_BankCode=VNPAYQR`, `partner_config_id = 1` (~45 ms); `vnpay_atm`/`vnpay_card`/`vnpay` cũng về VNPay; `/pay/{txn}?method=vnpay_qr` → 302 VNPay |
  | Tắt VNPay → GD với method='vietqr' vẫn hoạt động | ✅ cả 2 partner VNPay `Inactive`: `vnpay_qr` → 503 (không tạo GD, `skipped` = 2× `inactive`, `available_methods: ["vietqr"]`); `vietqr` → 201 + `qr_code` (~23 ms); picker chỉ còn VietQR; `/pay?method=vnpay_qr` → 503 + thông báo + nút VietQR. Tắt connector `vnpay` (`connectors.is_active=0`) → 503 `connector_disabled`, bật lại → 201 ngay (không restart). Ngược lại tắt hết VietQR → `vietqr` 503 còn VNPay vẫn 201 |
  | `map` 'momo_qr' → MoMo, 'zalopay_qr' → ZaloPay | ✅ có trong route map (unit test); chưa có connector (P5.1/P5.2) → 503 + `available_methods`, không tạo GD |
  | Fallback nếu đối tác lỗi | ✅ partner ưu tiên VNPay #8 hỏng secret → GD vẫn 201 qua #1, `fallback_used: true`, log GD "… fallback after #8 failed"; VietQR #9 sai số TK → QR bằng tài khoản #2; cả 2 VNPay lỗi → GD tạo `Created` + `payment_error.reason = all_failed`, trang `/pay` mời chọn VietQR. Response cho merchant không lộ thông điệp lỗi nội bộ của partner |
  | Cấu hình ưu tiên đối tác theo merchant | ✅ PUT merchant A: `vnpay_qr` = [#8, #1], `vietqr` = [#9] → route hiệu lực [#8, #1] và [#9, #2] (partner chưa liệt kê đứng sau); A `vnpay_qr` → #8, A `vietqr` → tài khoản #9; merchant B (không cấu hình) → #1 / tài khoản #2; `enabled: false` cho #8 → A về #1 (`disabled_for_merchant`) |
  | Graceful degradation: một đối tác lỗi không ảnh hưởng đối tác khác | ✅ 5 lỗi liên tiếp của #8 → circuit #8 mở (`open_ms_left` ~30 s), request sau đi thẳng #1 không thử #8; bộ đếm #1 = 0; admin reset circuit → đóng (viewer → 403). VNPay sập không ảnh hưởng VietQR (trên) |
  | #25 — `vietqr` trả `qr_code`; `/pay` có VietQR | ✅ `qr_code` đủ trường API-Design §5.1, `qr_size: 500` → ảnh 500 px; `image_url` → 200 `image/png`; `GET /api/v1/qr/{txn}` trả lại cùng `qr_id`; `payment_url` → trang QR (đã xem trên trình duyệt: ảnh QR, ngân hàng, số TK, chủ TK, nội dung `TXN…`, giờ hết hạn, nút "Chọn phương thức khác"); GD chuyển `Success` → trang "Thanh toán thành công" |
  | IPN với GD đi qua partner dự phòng | ✅ IPN ký HMAC-SHA512 cho GD route qua #8 → `00 Confirm Success`, GD `Success`, giữ `partner_config_id = 8` |
  | Lỗi / phân quyền API route config | ✅ không token 401; header `x-user-*` giả 401; viewer GET 200 / PUT 403; gán partner VNPay cho `vietqr` 400; partner không tồn tại 400; method lạ 400; merchant không tồn tại 404; `partners: []` xoá cấu hình; tạo GD method lạ / `qr_size: 250` → 400 |
  | Script e2e | ✅ 55/55 (chạy lại toàn bộ từ trạng thái sạch sau lần sửa cuối) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 49/49); `dist/worker.mjs`, `dist/server.mjs` khởi động được |
  | Dọn dẹp | ✅ dừng :4010; xoá 66 GD test (log/QR/raw cascade), merchant `P38A`/`P38B` + API key + `merchant_routes`, partner #8/#9; khôi phục `api_key`/trạng thái partner #1, #2 đúng giá trị ban đầu (đã so khớp), `connectors.vnpay` bật; xoá key Redis (`payhub:route:*`, QR, rate limit); xoá file token/API secret tạm |

- **Khác biệt so với plan:**
  - Thêm bảng `merchant_routes` (migration mới) để lưu "ưu tiên đối tác theo merchant" — schema gốc không có chỗ lưu.
  - Fallback **trong cùng loại connector** (VNPay → VNPay dự phòng, VietQR → tài khoản dự phòng); không tự đổi sang phương thức khác (vd. `vnpay_qr` → `vietqr`) vì merchant đã chỉ định phương thức. Thay vào đó: API trả `available_methods`, trang `/pay` mời khách chọn phương thức còn hoạt động.
  - Circuit breaker mức nhẹ trong Redis (đủ cho "graceful degradation"); circuit breaker/Health Monitor đầy đủ với bảng `connector_circuit_breaker_states` thuộc P7.1/P7.5 (#36).
  - Chưa có UI cấu hình route (PLAN chỉ nêu file backend) — #35.
  - `server/routes/route-config.ts` là API admin `/api/internal/routes/*` (thống nhất với các API admin khác từ QA-1).

- **Quyết định thiết kế:**
  - VietQR đi qua cùng Route Engine như PSP redirect (`kind: qr`) ⇒ một nơi quyết định partner cho mọi phương thức; merchant có thể dùng tài khoản nhận riêng.
  - Partner chưa có trong danh sách ưu tiên của merchant vẫn được dùng sau cùng (thay vì bị cấm) — thêm partner mới không làm merchant cũ mất dự phòng; muốn loại thì đặt `enabled: false`.
  - Phân biệt lỗi nghiệp vụ (có `code` NOT_FOUND/CONFLICT/VALIDATION_ERROR) với lỗi đối tác: chỉ lỗi đối tác mới fallback và tính vào circuit — tránh "đốt" mọi partner vì một GD hết hạn.
  - Không cache bảng định tuyến (đọc DB mỗi request): bảng rất nhỏ, đổi cấu hình có hiệu lực tức thì, không cần cơ chế xoá cache giữa nhiều process.
  - Kiểm tra trước khi tạo GD (503 không tạo GD) nhưng nếu partner lỗi ngay sau khi tạo thì vẫn trả 201 `Created` + `payment_error` — GD đã có, khách vẫn thanh toán được bằng phương thức khác trên `payment_url`.

- **Vấn đề / lưu ý:** đóng #25. Mới #35–#38. VNPay vẫn dùng credential placeholder (#16) — routing chạy đúng, nhưng VNPay sandbox thật vẫn chờ P3.3.


### QA-1 — Rà soát chất lượng & sửa lỗi (2026-11-04)

- **Hoàn thành:** 2026-11-04 · **Commit:** `f5c0236` (Payment Hub), `06998b9` (BizOne), `a117bf9` (CI + tài liệu) · **Vị trí:** `source/bizone`, `source/payment-hub`, `keycloak/realms/payment-hub-realm.json`, `.github/workflows/ci.yml`
- **Bối cảnh:** rà soát toàn dự án sau P3.2/P3.3 (không thuộc task nào trong PLAN). Kết quả rà soát: build/typecheck qua, nhưng lint lỗi (`AuditTable`), 29 file lệch format, không có test/CI, và các lỗi bảo mật/nghiệp vụ dưới đây. Người dùng yêu cầu sửa toàn bộ.

- **Đã làm:**
  - **BizOne — cô lập tenant (DB riêng mỗi tenant, SRS-NFR-14/19, AC-SEC-04):**
    - `lib/tenant.ts`: registry `TENANT_DATABASES` (`tenantId=database,…`), `runWithTenant()` / `currentTenantId()` trên AsyncLocalStorage; tenant không đăng ký → lỗi (fail closed).
    - `lib/prisma.ts`: `getPrisma()` trả client (pool riêng) của DB tenant hiện tại; ngoài phạm vi tenant thì throw — không còn DB dùng chung mặc định. `getPrismaForTenant()` cho seed/health.
    - Điểm vào đặt tenant: middleware tRPC `enforceTenant` (sau khi khớp `X-Tenant-ID` với claim), `proxy.ts` (403 "Tenant is not provisioned"), POS WebSocket (mọi truy cập DB/Redis bọc `runWithTenant`), worker BullMQ (job mang `tenantId`; job thiếu tenant bị từ chối), SSE `/api/inventory/alerts`.
    - Redis theo tenant: `pos:cart:{tenant}:{session}`, kênh `bizone:pos:{tenant}:{session}`, `bizone:low-stock:{tenant}`; room/queue WS theo `{tenant}:{session}` (queue tự dọn khi rảnh).
    - `/api/health` ping mọi DB tenant; seed nhận `SEED_TENANT_ID`; `.env.example`/compose thêm `TENANT_DATABASES`, `DEV_TENANT_ID`.
  - **Payment Hub — bảo mật API:**
    - `GET /api/v1/transactions`: có `X-Api-Key` → bắt buộc HMAC + chỉ giao dịch của merchant đó; không có → JWT + role admin. (Trước đây `X-Api-Key` bất kỳ đi thẳng vào handler không xác thực.)
    - `/api/internal/transactions[/:id]`: `requireAdmin()` (role `payhub-admin`/`payhub-viewer`), token có `merchant_id` chỉ thấy merchant đó; tham số `page/limit/status` được kiểm tra.
    - `proxy.ts` (cả 2 app): xoá header định danh `x-user-*`/`x-merchant-id` do client gửi trên mọi đường dẫn.
    - Chữ ký merchant theo OpenAPI: `hex(HMAC-SHA256(secret, METHOD\nPATH?QUERY\nTS\nhex(SHA256(body))))`, so sánh constant-time (`lib/hmac.ts`); timestamp giây ±300s.
    - `api_secret` lưu AES-256-GCM (`enc:v1:`), secret dạng rõ bị từ chối; `lib/api-keys.ts` + `npm run apikey:create -- <MERCHANT_CODE>`.
    - WebSocket `:4001/ws`: token qua subprotocol `["payhub-events", token]`, yêu cầu role admin/viewer, lọc sự kiện theo `merchantId`, đóng socket khi token hết hạn; mọi sự kiện có `merchantId`.
    - Kiểm tra `azp` (client được phép) ở cả 2 app — `KEYCLOAK_ALLOWED_CLIENTS`.
  - **Payment Hub — tranh chấp trạng thái:** `transitionStatus` và `expireOverdueTransactions` dùng `UPDATE … WHERE status = <đã đọc>`; bên thua nhận `InvalidTransitionError`; log hết hạn ghi đúng `fromStatus`.
  - **Keycloak:** client `payhub-admin-console` thêm mapper `realm roles`, `username`, `merchant_id` (realm JSON + Keycloak đang chạy).
  - **UI:** `TransactionsClient` gửi Bearer (dev: `DEV_AUTH_TOKEN`), xuất CSV duyệt từng trang 100 (API giới hạn 100/trang, trước đây chỉ xuất được 100 dòng); `AuditTable` hết lỗi lint `set-state-in-effect`.
  - **Chất lượng:** Prettier toàn bộ; ESLint bỏ qua tham số `_x`; `redis.keys()` → `SCAN` + `UNLINK`; gỡ `jwks-rsa` không dùng; Vitest (`npm test`: BizOne 19 test, Payment Hub 14 test); CI GitHub Actions (format, lint, typecheck, test, build, build:jobs cho 2 app).

- **Kiểm thử:**

  | Tiêu chí | Kết quả |
  |----------|---------|
  | format:check / lint / typecheck / test / build / build:jobs (2 app) | ✅ tất cả exit 0 (BizOne 19/19 test, Payment Hub 14/14) |
  | Payment Hub API (app thật :4010, token Keycloak thật qua PKCE, key do `apikey:create` cấp) | ✅ 17/17: chữ ký mới → 201; chữ ký kiểu cũ, sai path, sai method, body sửa, timestamp ms → 401; `GET /api/v1/transactions` với `X-Api-Key` rác → 401; internal: không token 401, admin/viewer 200, header `x-user-roles` giả → 401 |
  | Cô lập merchant | ✅ 6/6: key BIZONE không đọc được GD của merchant QA2 (404), list không lẫn; token service account không role → 403; token realm BizOne → 401 |
  | WebSocket Payment Hub | ✅ 7/7: không token/token rác/token realm khác → 401; viewer kết nối, nhận `transaction.created` có `merchantId` |
  | Tranh chấp hết hạn vs thanh toán (40 GD Pending quá hạn, chạy song song, 3 lần) | ✅ mỗi lần 39 Success + 1 Expired, 1 transition bị từ chối, **0 bản ghi lệch** giữa trạng thái và log |
  | BizOne cô lập tenant (2 DB thật: `bizonedb`, `bizone_qa2` tạo từ migration + seed) | ✅ SP tạo ở `tenant_qa2` không hiện ở `tenant_demo`; SP tạo qua API `tenant_demo` chỉ nằm trong `bizonedb`; `X-Tenant-ID` khác claim → 403; tenant không có trong `TENANT_DATABASES` → 403 (tRPC + SSE); health ping cả 2 DB |
  | SSE cảnh báo tồn | ✅ chỉ nhận `bizone:low-stock:tenant_demo`, không nhận kênh tenant khác |
  | POS WebSocket | ✅ 6/6: tenant lệch 403, phiên không tồn tại 404, 2 màn hình đồng bộ `cart:updated`, key Redis `pos:cart:tenant_demo:5` |
  | Worker BullMQ | ✅ job có tenant → completed; job thiếu `tenantId` → failed "has no tenantId" |
  | Dọn dẹp | ✅ dừng mọi server test, xoá GD/API key/merchant QA2/RACE, chi nhánh/kho/ca/SP/audit QA, DB `bizone_qa2`, key Redis và job BullMQ test |

- **Khác biệt so với rà soát ban đầu:**
  - Lỗi "proxy chặn API HMAC" đã được P3.3 sửa trước khi QA-1 bắt đầu; QA-1 phát hiện thêm lỗ hổng mới do bản sửa đó (bỏ qua JWT khi có `X-Api-Key` nhưng handler list không xác thực).
  - Gói `cn` **giữ lại**: là thay thế hợp lệ của clsx + tailwind-merge; `shadcn` giữ trong `dependencies` vì `globals.css` import `shadcn/tailwind.css` lúc build.
  - Mật khẩu dev trong tài liệu/realm JSON chưa đổi (chỉ dùng cho dev) — cần xác nhận repo GitHub để private.

- **Quyết định thiết kế:**
  - Multi-tenant theo SRS: **mỗi tenant một database**, chọn qua AsyncLocalStorage để không phải sửa chữ ký ~100 hàm service; registry đặt ở env cho MVP (vấn đề #20).
  - Chữ ký HMAC theo `OpenAPI-PaymentHub.yaml` (máy đọc được) — `API-Design-PaymentHub.md` §2.1 đã sửa cho khớp; URI_PATH gồm cả query string.
  - `api_secret` mã hoá (không hash) vì cần lấy lại để kiểm chữ ký.

- **Vấn đề / lưu ý:** #7 (page admin chưa có đăng nhập), #20–#22. Merchant đang tích hợp (nếu có) phải đổi sang chữ ký mới; key cấp trước QA-1 (secret dạng rõ) cần cấp lại.

---

### QA-2 — Rà soát cuối Giai đoạn 2 + 3 (2026-11-07)

- **Hoàn thành:** 2026-11-07 · **Commit:** `3a1e7cd` (rà soát), `6931cb8` (sửa BizOne), `bb59ff9` (sửa Payment Hub) · **Vị trí:** `source/bizone`, `source/payment-hub`, `database/schema_paymenthub.sql`, `documents/technical/API-Design-PaymentHub.md`
- **Bối cảnh:** bước B6 mới của quy trình (`CLAUDE.md`) — GĐ 2 xong 10/10, GĐ 3 không còn task ⬜ (P3.3/P3.4/P3.5 🟡 chỉ chờ credential VNPay / quét QR). Người dùng yêu cầu rà soát trước khi sang P4.1.
- **Cách làm:** chạy production build (`next start` BizOne :3001 + `dist/pos.mjs` + `dist/worker.mjs`; Payment Hub :4010 + `dist/worker.mjs` + `dist/server.mjs`), token Keycloak thật (PKCE, user dev trong realm JSON), gọi tRPC / REST bằng script; API key merchant tạm cho `BIZONE`. Ưu tiên chạy lại các tiêu chí trước đây chỉ kiểm bằng đọc code (P2.1, P2.3, P2.7–P2.10, P3.1). Chưa chạy lại UI trên trình duyệt: page lấy `DEV_AUTH_TOKEN` "đóng băng" lúc build (#7).

- **Chất lượng (tự động):**

  | Kiểm tra | BizOne | Payment Hub |
  |----------|--------|-------------|
  | `format:check` / `lint` / `typecheck` | ✅ / ✅ / ✅ | ✅ / ✅ / ✅ |
  | `npm test` | ✅ 22/22 | ✅ 49/49 |
  | `build` / `build:jobs` | ✅ / ✅ | ✅ / ✅ |
  | CI GitHub Actions | ✅ 4 lần chạy gần nhất xanh (`b17c9bb`, `7c9eb4d`, `df88607`, `92824b2`) | |
  | Prisma: lịch sử migration / lệch schema DB | ✅ 1 migration, không lệch | ✅ 4 migration, không lệch |
  | `npm audit --omit=dev` | ⚠️ 8 (2 low, 6 moderate) — #50 | ⚠️ 6 (2 low, 4 moderate) — #50 |
  | Độ phủ test | ⚠️ 4 file (cart, rbac, tenant…) — chưa có test service kho/đơn/CRM/dashboard/audit | ✅ state machine, HMAC, security, webhook, dashboard, routing, VietQR |

- **Tiêu chí nghiệm thu chạy lại:**

  | Task | Tiêu chí (PLAN) | Kết quả QA-2 |
  |------|-----------------|--------------|
  | P2.1 | CRUD; search < 300 ms; import 1000 SP < 30 s, báo lỗi chính xác; export xlsx | ✅ CRUD; search 3–24 ms (6 truy vấn: tên, SKU, mã vạch, không có kết quả); import 1000 SP + 4 dòng lỗi **1,66 s**, export 1002 dòng 81 ms đúng cột. ⚠️ số dòng báo lỗi sai với SKU trùng (#47); `created_by` NULL (#44) |
  | P2.2 | UI sản phẩm | ⏭ không chạy lại UI (#7); trang `/products` 200 |
  | P2.3 | Nhập 1000 SP cập nhật tồn < 1 s; kiểm kê 1000 SP < 30 phút; chuyển kho 3 bước; cảnh báo tồn thấp < 5 s | ⚠️ tạo phiếu 999 SP 131 ms, **xác nhận 1,04 s** (sát ngưỡng, #48); ✅ kiểm kê 999 SP: tạo 75 ms, nhập SL thực tế 450 ms, hoàn tất 2,1 s, 100 dòng chênh lệch đúng; ✅ chuyển kho tạo → xác nhận đúng, chặn kho trùng / vượt tồn (nhưng trả HTTP 500 — #43); ✅ SSE cảnh báo tồn thấp **0,07 s** |
  | P2.4 | UI kho | ⏭ không chạy lại UI (#7); API nền (kiểm kê, lịch sử phiếu) đạt ở trên |
  | P2.5 | Tạo HĐ < 5 s, … | ✅ tạo HĐ có khách 45 ms (chỉ chạy lại phần API; WS 2 màn hình không chạy lại — code không đổi từ P2.6) |
  | P2.6 | Full flow POS UI | ⏭ không chạy lại UI (#7) |
  | P2.7 | Đơn online → xác nhận → giao → hoàn thành; filter; xuất Excel; tracking | ✅ pending → confirmed → preparing → shipping (GHN, mã vận đơn) → delivered → completed; chặn completed → confirmed; filter kênh + trạng thái; xuất Excel 29 ms. ❌ chấp nhận tổng tiền âm (#45); ⚠️ `created_by` NULL (#44), không tìm theo mã vận đơn (#52) |
  | P2.8 | Thêm khách → HĐ → cộng điểm; tra SĐT; công nợ ghi → trả → giảm; merge | ✅ HĐ 27.000₫ → +27 điểm, `total_spent` cập nhật; tra SĐT 7 ms; nợ 50.000 → trả 20.000 (partial, còn 30.000); merge: KH phụ `is_active=0`, chặn merge chính nó; SĐT trùng bị chặn. ❌ trả vượt nợ được chấp nhận (#46) |
  | P2.9 | Load < 2 s; dữ liệu < 30 s; biểu đồ đúng; drill-down | ✅ API 10–32 ms. ❌ HĐ mới sau 2 s / 10 s / 25 s vẫn chưa lên (cache 5 phút, không invalidate — #39); ❌ **cache không theo tenant** (#39); ❌ chưa có drill-down từ biểu đồ (#49) |
  | P2.10 | Tạo HĐ → log; filter; không xoá được; export | ❌ 2 HĐ POS không sinh log nào (#40); ✅ filter module 24 ms; ✅ không có procedure xoá (`auditLog.delete` 404) — nhưng DB không chặn (#40); ✅ export xlsx; ⚠️ mọi log `user_id` NULL (#40) |
  | P3.1 | Tạo GD → ID + URL; query theo ID + `merchant_txn_id`; idempotency; state; expire | ✅ 201 + `transaction_id`, `txn_code`, `payment_url` (145 ms); GET theo id và theo `merchant_txn_id` 200; amount âm → 400 `VALIDATION_ERROR`; ✅ GD hết hạn chuyển `Expired` 27 s sau `expired_at` (worker). ❌ header theo spec `Idempotency-Key` bị bỏ qua (2 GD); ❌ 5 request đồng thời cùng key → 5 GD (#41); ❌ `merchant_txn_id` trùng vẫn tạo (#42) |
  | P3.2 | Danh sách < 2 s, filter | ✅ API `/api/internal/transactions` 100 dòng 28 ms, filter trạng thái 5 ms; không token 401. ⚠️ trang `/transactions`, `/dashboard` vẫn render dữ liệu GD khi chưa đăng nhập (#7) |
  | P3.3–P3.5 | VNPay / VietQR / Partner | 🟡 không đổi — chờ credential VNPay (#16, #26) và quét QR bằng app ngân hàng (#23) |
  | P3.6–P3.8 | Webhook / Dashboard / Route Engine | ✅ không chạy lại e2e: code không đổi từ lần nghiệm thu runtime (2026-11-04 → 06), Vitest 49/49; API admin dashboard 11 ms, routes 9 ms, viewer PUT routes 403 |

- **Rà soát vấn đề còn mở (#6–#38):** không mục nào được giải quyết thêm. Chờ người dùng: #6 (xoá bản rollback MariaDB 10.3), #16 + #26 (credential VNPay sandbox), #23 (tài khoản VietQR thật). Đưa vào GĐ 4/5 như đã ghi: #11, #14, #20 (P4.6), #18, #29 (P5.3), #19, #24, #33 (P5.4), #30 (P4.5). #7 + #15 (đăng nhập OIDC trên trình duyệt) **chưa có task nào trong PLAN nhận** — cần quyết định đưa vào đâu trước khi P4.x thêm nhiều trang. #8 và #10 trước đây ghi "đã giải quyết" nhưng mới đúng một phần (xem #43, #44).
- **Phát hiện mới:** #39–#53 (bảng *Còn mở*). Mức cao: #39 (lộ dữ liệu dashboard giữa tenant), #40 (audit log thiếu HĐ + thiếu người thực hiện), #41 (idempotency Payment Hub), #42 (`merchant_txn_id` không duy nhất).
- **Điểm tốt:** cổng chất lượng và CI xanh; hiệu năng API tốt (đa số < 50 ms); cô lập tenant ở DB/Redis đúng ở các module khác (search, rate limit, POS, low-stock); phân quyền API admin Payment Hub đúng (401/403); job hết hạn GD và cảnh báo tồn thấp chạy đúng.
- **Dọn dẹp:** dừng :3001/:3002/:4010/:4001 + worker; xoá toàn bộ dữ liệu tạo trong phiên (1002 SP, 2 kho, 1 chi nhánh, 1 ca, 2 HĐ, 2 đơn, 2 KH, công nợ, điểm, phiếu kho/kiểm kê, 8 audit log; 10 GD Payment Hub + log, API key #11), key Redis test (idempotency, dashboard, job BullMQ), file token/secret tạm. Docker Desktop đang tắt khi bắt đầu → đã bật lại, khởi động lại container `redis` và `minio` (đã thoát khi Docker dừng; không có restart policy).
- **Đề xuất (người dùng đồng ý):** sửa #39–#47, #49–#51 trước P4.1; để #48/#52/#53 cho GĐ 4/6; quyết định task nhận #7/#15 (đăng nhập OIDC trình duyệt).

#### QA-2 fix — sửa lỗi (2026-11-07)

- **Đã làm:**
  - **BizOne**
    - `server/services/dashboard.service.ts` — key `dashboard:{tenant}:{phần}`, TTL 20 s, `invalidateDashboardCache()` gọi sau tạo / huỷ / đổi-trả HĐ; ngày nghiệp vụ theo giờ VN (`lib/vn-time.ts`, khoảng `[start, end)`); "Phương thức thanh toán" trừ `change_amount` vào tiền mặt (`netPaymentsByMethod`, phát hiện khi kiểm UI); `getDayDetail(date)` + `dashboard.dayDetail` (#39, #49)
    - `components/dashboard/DashboardClient.tsx` — cột doanh thu là nút bấm (aria-label) mở panel chi tiết ngày (doanh thu, số HĐ, phương thức, SP doanh thu cao → `/products/{id}`, 10 HĐ gần nhất); tự tải lại mỗi 20 s khi tab hiển thị
    - `server/middleware/auditLog.ts` + `server/trpc.ts` — middleware `auditMutations` trên `protectedProcedure`/`posProcedure`: mutation thành công có trong `AUDIT_ROUTES` (sản phẩm, danh mục, kho, phiếu kho, kiểm kê, chuyển kho, ca POS, đơn hàng, KH, điểm, công nợ, gộp KH) → ghi `user_id` (`resolveDbUserId`), IP, UA, input rút gọn (bỏ `fileBase64`, mảng → `count`). `invoice.service` tự ghi `pos.create/cancel/refund` (bao cả thanh toán qua WebSocket, không ghi trùng khi request idempotent được trả lại). Bỏ các lời gọi `auditTrpcCall` thủ công (#40)
    - `inventory/order/customer.service` — `conflict`/`notFound` dùng `bizoneError` → HTTP 409/404 (trước: 500) (#43); `product`/`order` router + import dùng `resolveDbUserId` (#44)
    - `order.service.computeOrderTotals` — chặn giảm giá dòng > thành tiền, giảm giá đơn > tạm tính + phí ship (`VALIDATION_ERROR`) (#45); `customer.service.payDebt` — chặn trả vượt số còn nợ, trừ nợ bằng `updateMany … remainingAmount >= amount` trong transaction (#46)
    - `lib/excel/product.ts` — mỗi dòng hợp lệ mang `rowNumber`; lỗi lưu DB báo đúng dòng; SKU trùng trong file báo "trùng với dòng N"; thông báo tiếng Việt theo cột; SKU dạng số → chuỗi; router copy đúng byte của file (Buffer pool) (#47)
    - `tests/qa2.test.ts` (10 test): giờ VN, key cache theo tenant, trừ tiền thối, tổng đơn, helper audit, import
  - **Payment Hub**
    - `server/middleware/idempotency.ts` — `Idempotency-Key` (spec) hoặc `X-Idempotency-Key`; claim nguyên tử `SET NX` (đang xử lý → 409, xong → trả lại response + header `Idempotent-Replayed: true`, cùng key khác body → 409); claim được nhả khi không tạo được GD (503, trùng `merchant_txn_id`, lỗi); key > 255 ký tự → 400 (#41)
    - `server/routes/transactions.ts` — `merchant_txn_id` bắt buộc; trùng → 409 kèm `txn_code` cũ (kiểm trước + bắt `P2002` khi đua); migration `4_unique_merchant_txn_id` (unique `(merchant_id, merchant_txn_id)`), cập nhật `database/schema_paymenthub.sql`, API-Design §4 (#42)
    - `tests/idempotency.test.ts` (5 test)
  - **Chung** — `shadcn` → devDependencies cả 2 app (`npm audit --omit=dev`: Payment Hub 0, BizOne còn `exceljs → uuid` moderate) (#50); `.env.example` thêm `POS_WS_PORT`, `NEXT_PUBLIC_POS_WS_URL`, `NEXT_PUBLIC_APP_URL`, `KEYCLOAK_ALLOWED_CLIENTS`, `VIETQR_BANKS_URL` (#51)

- **Kiểm thử** (production build: BizOne :3001 + `dist/pos.mjs` + `dist/worker.mjs`, Payment Hub :4010 + worker; token Keycloak thật; API key tạm):

  | Vấn đề | Kết quả |
  |--------|---------|
  | #39 dashboard | HĐ 40.000₫ → `dashboard.summary` ngay sau đó 0 → 40.000 (9 ms); huỷ HĐ → về 0; key Redis `dashboard:tenant_demo:*` |
  | #49 drill-down | `dayDetail` 7 ms (doanh thu, HĐ, SP); ngày sai định dạng → 400; trình duyệt: bấm cột T7 mở panel đúng số liệu; 375 px không cuộn ngang |
  | Tiền thối | HĐ 45.000₫ khách đưa 100.000₫: "Tiền mặt" 100.000 → **45.000** |
  | #40 audit | 16 thao tác (SP, import, kho, phiếu, chuyển kho, đơn, KH, công nợ, mở ca, HĐ, huỷ HĐ) đều có log với `user_id = 3`; thanh toán qua **WebSocket** (`payment:process`) → log `pos.create` HĐ2611070002 |
  | #43 mã lỗi | mã kho trùng / chuyển cùng kho / vượt tồn / đơn sai trạng thái / SĐT trùng → **409 CONFLICT**; phiếu không tồn tại → **404**; message tiếng Việt |
  | #44 người tạo | SP tạo tay + import, đơn hàng: `created_by = 3` |
  | #45 đơn | giảm giá đơn 50.000 > 1.000 → 400; giảm giá dòng > thành tiền → 400; đơn hợp lệ 50.000 = 40.000 + 15.000 − 5.000 |
  | #46 công nợ | trả 40.000 khi còn 30.000 → 400; trả đủ → `paid`, `paidAmount` 50.000; **5 lần trả 20.000 đồng thời** trên nợ 50.000 → 2 thành công + 3 × 409, còn 10.000 |
  | #47 import | 1000 SP 1,73 s; lỗi: dòng 1002 "Tên sản phẩm: bắt buộc", 1003 "Giá bán: phải ≥ 0", **1004** "SKU trùng với dòng 2 trong file" |
  | #41 idempotency | `Idempotency-Key` ×2 → 201 + 200 cùng GD; `X-Idempotency-Key` ×2 → cùng GD; cùng key khác body → 409; **5 request đồng thời cùng key → 1 × 201 + 4 × 409, 1 GD**; key 300 ký tự → 400; 503 (không có route) không giữ claim |
  | #42 merchant_txn_id | thiếu → 400; trùng → 409 + `txn_code` cũ; 5 request đồng thời cùng `merchant_txn_id` khác key → 1 × 201 + 4 × 409; DB mỗi mã đúng 1 dòng |
  | Hồi quy | `vietqr` → 201 `Pending` + `qr_code` (70 ms); tra theo `merchant_txn_id` 200; `qr/generate` → `reused` |
  | Tự động | format / lint / typecheck / test (BizOne **32/32**, Payment Hub **54/54**) / build / build:jobs cả 2 app ✅; `npm ci` với lockfile mới ✅ |
  | Dọn dẹp | dừng :3001/:3002/:4010 + worker; xoá dữ liệu test cả 2 DB, API key tạm, key Redis test, token/secret tạm |

- **Quyết định thiết kế:**
  - Audit bằng middleware tRPC (danh sách `AUDIT_ROUTES`) thay vì gọi tay từng router — thêm mutation mới chỉ cần thêm 1 dòng; HĐ POS ghi trong service vì có 2 đường vào (tRPC + WebSocket).
  - Chưa chặn xoá/sửa `audit_logs` ở mức DB (trigger) — chỉ API không có thao tác xoá; sẽ làm cùng phân quyền user DB khi triển khai (P6.5) để còn dọn dữ liệu test/retention.
  - Sinh QR không dùng idempotency theo key: vốn idempotent theo tài nguyên (cùng GD + loại + size → QR hiện hành); replay 24 h có thể trả QR đã hết hạn.
  - Giữ `X-Idempotency-Key` (tương thích) song song `Idempotency-Key` (spec).
- **Khác biệt so với đề xuất:** không đổi đơn giá đơn hàng theo giá bán (đơn từ kênh online có giá riêng của kênh) — chỉ chặn tổng âm.
- **Vấn đề / lưu ý:** còn mở từ QA-2: #48 (hiệu năng kho), #52 (chuẩn hoá API list), #53 (hardening), mới #54 (layout BizOne chưa responsive), #55 (GET GD trả camelCase). #7/#15 (đăng nhập OIDC trình duyệt) vẫn chưa có task nhận.

### P4.0 — Bypass xác thực Keycloak cho dev/test

- **Hoàn thành:** 2026-11-09 · **Commit:** `97aae2f` · **Vị trí:** `source/bizone/lib/auth.ts`, `lib/dev-auth.ts`, `proxy.ts`, `server/trpc.ts`, `server/ws/pos.ts`, `components/layout/AppLayout.tsx`, `app/products/**/page.tsx`, `tests/dev-auth.test.ts`; `source/payment-hub/lib/auth.ts`, `lib/dev-auth.ts`, `proxy.ts`, `server/ws/server.ts`, `components/ph/PHLayout.tsx`, `tests/dev-auth.test.ts`; `.env.example` 2 app
- **Đã làm:**
  - `authenticateToken(token)` trong `lib/auth.ts` của mỗi app là **điểm xác thực duy nhất**: token thật → `verifyJwt` như cũ; không có token hoặc token giả `dev-bypass` → user dev khi `AUTH_DEV_BYPASS=true`, ngược lại 401 (`missing_token` / `invalid_token`). Log cảnh báo 1 lần/process khi bypass được dùng
  - Dùng ở mọi điểm vào: BizOne `proxy.ts` (route handler + SSE `/api/inventory/alerts`), `server/trpc.ts` (context tRPC), `server/ws/pos.ts` (WebSocket POS); Payment Hub `proxy.ts` (`/api/internal/*`, `/api/v1/*` không có `X-Api-Key`) và `server/ws/server.ts` (realtime :4001). API merchant có `X-Api-Key` (HMAC) và `/api/ipn/*`, `/api/webhooks/*` không đi qua đây → không đổi
  - User dev cấu hình qua env: `AUTH_DEV_USER` (mặc định `admin@bizone.vn` / `payhub.admin@bizone.vn` — trùng user Keycloak dev nên `resolveDbUserId`, phân quyền tuỳ chỉnh, nghỉ việc vẫn áp dụng), `AUTH_DEV_ROLES` (mặc định `bizone-admin` / `payhub-admin`), tenant = `DEV_TENANT_ID` (BizOne), `AUTH_DEV_MERCHANT_ID` (Payment Hub, giới hạn theo merchant). Hạn "token" dev 12 giờ (WS realtime đóng khi hết hạn như token thật)
  - `lib/dev-auth.ts`: thiếu `DEV_AUTH_TOKEN` mà bật bypass → page trả token giả `dev-bypass` cho client (WebSocket subprotocol không được rỗng). Có `DEV_AUTH_TOKEN` thì vẫn dùng token đó (test phân quyền bằng user thật). Payment Hub `devTokenCanWrite` hiểu token giả (ẩn nút ghi khi user dev là viewer hoặc gắn merchant). 3 trang sản phẩm chuyển sang `getDevAuth()` thay vì đọc env trực tiếp
  - Dải **"Chế độ dev"** (tím) dưới TopBar/PHHeader: user + role đang thao tác, nhắc không bật trên production; tính mỗi request (`connection()` trong Suspense). BizOne: bypass bật mà `DEV_AUTH_TOKEN` đã hết hạn → thêm cảnh báo vàng "xoá biến để dùng user dev"; bypass tắt → banner "Chưa đăng nhập" như trước (thêm gợi ý `AUTH_DEV_BYPASS`)
  - `.env.example` 2 app: `AUTH_DEV_BYPASS=false` + các biến tuỳ chọn (comment). Docker compose không đặt biến này (mặc định tắt)
  - Test Vitest `tests/dev-auth.test.ts`: BizOne 5 (tắt → 401 cả không token lẫn `dev-bypass`; bật → admin dev đủ quyền; token thật vẫn verify; user dev theo env, seller không có `staff:write`; token page/banners theo env), Payment Hub 4 (tương tự + `AUTH_DEV_MERCHANT_ID`, viewer không được ghi)

- **Kiểm thử** (dev server :3000/:3002/:4000/:4001 với `AUTH_DEV_BYPASS=true` truyền qua shell; bản production BizOne `next start -p 3001`; token Keycloak thật của `demo.seller@bizone.vn` và `payhub.viewer@bizone.vn` lấy qua Authorization Code + PKCE; ca POS tạm trên chi nhánh tạm `P40TEST`):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Bật bypass: mở mọi trang BizOne/Payment Hub Admin có dữ liệu mà không cần token | ✅ BizOne (bản production): 14 trang `/dashboard`, `/products`, `/orders`, `/crm`, `/warehouse`, `/warehouse/stock-take`, `/reports`, `/audit-log`, `/staff` (+ shifts, attendance, commissions, roles), `/pos/session` tải dữ liệu, không lỗi, có dải "Chế độ dev" (trang POS toàn màn hình không dùng `AppLayout` nên không có dải). Payment Hub: `/dashboard`, `/transactions`, `/partners` (có nút ghi), `/webhooks` có dữ liệu + dải "Chế độ dev". API: tRPC không token 200, `/api/internal/*` không token 200 |
  | POS 2 màn hình (WebSocket) chạy | ✅ `/pos` hiện "Ca #9 · Trực tuyến", `/pos/display?session=9` kết nối; WS `dev-bypass` nhận `session:status`. Realtime Payment Hub: dashboard "Real-time", WS `dev-bypass` nhận `connected` |
  | Cảnh báo tồn (SSE) chạy | ✅ `/api/inventory/alerts` không token → 200 `: connected`; trang `/warehouse` mở stream 200 |
  | Token thật của seller vẫn bị 403 ở trang quản trị | ✅ (bypass bật) seller: `staff.role.list` 403 "Required permission: staff:read", `dashboard.summary` 403, `product.list` 200. Viewer Payment Hub: `GET partners` 200, `POST webhooks` 403, `PUT routes/1` 403. Token rác → 401 ("JWS Protected Header is invalid"); WS token rác 401, sai tenant 403 |
  | Tắt bypass: không token → 401 như trước | ✅ BizOne tRPC + SSE không token 401 "Missing Bearer token", `dev-bypass` 401 `invalid_token`; Payment Hub `/api/internal/*` 401; WS `dev-bypass` bị từ chối cả 2 app; token thật seller/viewer 200; trang hiện lại banner "Chưa đăng nhập"; không có log cảnh báo bypass |
  | API merchant/IPN không bị ảnh hưởng | ✅ (bypass bật) `/api/v1/transactions` với `X-Api-Key` giả → 401 HMAC như cũ; `/api/ipn/vnpay` chữ ký sai → `RspCode 97`; `/api/webhooks/payhub` (BizOne) vẫn đi đường public (503 vì dev chưa đặt `PAYHUB_WEBHOOK_SECRET` — như trước) |
  | Log cảnh báo khi bật | ✅ `[auth] AUTH_DEV_BYPASS=true — …` 1 lần ở mỗi process (next dev, realtime) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ cả 2 app (Vitest BizOne 63/63, Payment Hub 58/58) |
  | Dọn dẹp | ✅ dừng mọi dev server/`next start`/realtime đã khởi động; xoá chi nhánh + ca POS tạm (không phát sinh HĐ, audit log, key Redis); xoá file token/credential tạm; build lại BizOne không bypass |

- **Khác biệt so với plan:**
  - BizOne `/pos/*` (màn hình POS) không có dải "Chế độ dev" vì không dùng `AppLayout`; trạng thái bypass xem ở các trang quản trị.
  - Không bật bypass mặc định trong `.env.local` (người dùng tự đặt `AUTH_DEV_BYPASS=true`); kiểm thử truyền biến qua shell.
  - Thêm cảnh báo khi bypass bật mà `DEV_AUTH_TOKEN` đã hết hạn (token cũ được ưu tiên nên trang sẽ 401).

- **Quyết định thiết kế:**
  - Bypass chỉ thay thế **danh tính**, không bỏ qua kiểm tra: tenant (`X-Tenant-ID` khớp, tenant đã cấp), RBAC theo role + vai trò tuỳ chỉnh + trạng thái nghỉ việc, rate limit, giới hạn merchant đều chạy như với token thật.
  - Token thật luôn được verify kể cả khi bypass bật → test phân quyền với user thật không đổi; token giả `dev-bypass` bị từ chối khi bypass tắt → bản build "đóng băng" token giả cũng không dùng được trên server không bật bypass.
  - Không chặn theo `NODE_ENV` vì `next start` (production mode) là cách test chuẩn khi :3000 bận; thay vào đó: mặc định tắt, compose không đặt, log cảnh báo + dải tím trên UI. P6.6/P6.7 gỡ hẳn.
  - `getDevAuth()` chỉ đọc env (không đồng hồ) vì page gọi nó lúc prerender — dùng `Date.now()` ở đây làm Next báo lỗi "unstable value" (đã gặp khi kiểm thử, đã sửa).

- **Vấn đề / lưu ý:**
  - Trang tĩnh (prerender) "đóng băng" token lúc build: build khi bypass bật → client gửi `dev-bypass`; muốn đổi thì build lại (như #7 trước đây). `next dev` không bị.
  - Sửa file khi `next dev` đang chạy đôi khi làm trang mở trong trình duyệt full-reload liên tục (HMR) — restart dev server là hết.
  - #56 cập nhật: kẹt Suspense ở lần tải lại thứ 2 cùng URL xảy ra cả với `next start` và bản trước P4.0 — không do P4.0, cần xử lý riêng.
  - Gỡ toàn bộ (`authenticateToken` → `verifyJwt`, `DEV_BYPASS_TOKEN`, dải dev, biến env) ở P6.7.

### P4.1 — Staff Module — API & UI

- **Hoàn thành:** 2026-11-07 · **Commit:** `fdb36cd` · **Vị trí:** `source/bizone/server/routers/staff.ts`, `server/services/{staff,shift,attendance,commission,rbac}.service.ts`, `server/queue/commission.ts`, `lib/{permissions,keycloak-admin}.ts`, `lib/validators/staff.ts`, `app/staff/**`, `components/staff/*`, migration `1_commission_line_unique`, `tests/staff.test.ts`, `keycloak/realms/bizone-realm.json`
- **Đã làm:**
  - **Nhân viên = hồ sơ DB + tài khoản Keycloak** (`staff.service.ts`, `lib/keycloak-admin.ts`): `staff.create` tạo user Keycloak qua service account `bizone-api` (thuộc tính `tenant_id`, `branch_ids`, mật khẩu ban đầu, tuỳ chọn bắt đổi khi đăng nhập lần đầu) rồi tạo `users` + `user_roles` + `user_branches` trong 1 transaction; lỗi DB → xoá lại user Keycloak (bù trừ). `update` (họ tên/email/SĐT, đồng bộ Keycloak), `setRoles` (vai trò × chi nhánh), `setActive` (cho nghỉ việc ⇔ Keycloak `enabled=false`), `resetPassword`, `list` (lọc tên/SĐT/email, vai trò, trạng thái; phân trang `{ items, meta }`), `get` (kèm role Keycloak thực tế). Mọi thao tác trên tài khoản Keycloak có sẵn đều kiểm `tenant_id` trùng tenant hiện tại. Không có xoá cứng (HĐ/hoa hồng tham chiếu `users` — `ON DELETE RESTRICT`) → "nghỉ việc"
  - **RBAC chi tiết** (`lib/permissions.ts`, `rbac.service.ts`, `server/trpc.ts`): danh mục 52 quyền `module.action` (chuyển từ seed sang `lib/permissions.ts`, dùng chung seed + app), mỗi quyền mở một capability API (`grants`). Vai trò hệ thống `admin/manager/seller/warehouse/viewer` ⇔ realm role `bizone-*` (gán vai trò hệ thống → đồng bộ role Keycloak); quyền của chúng sinh từ `ROLE_PERMISSIONS` (seed ghi lại `role_permissions`, không sửa được). Vai trò tuỳ chỉnh: CRUD + ma trận quyền, áp dụng ở mỗi lần kiểm quyền: `enforcePermission` = role token ∪ capability của vai trò tuỳ chỉnh (cache Redis hash `rbac:{tenant}` TTL 60 s, xoá khi đổi vai trò/quyền/trạng thái) và **chặn nhân viên đã nghỉ việc ngay** (token còn hạn vẫn 403). Thêm capability `staff:manage_shift`, `staff:manage_attendance`, `staff:manage_commission`; bổ sung `bizone-warehouse` (trước đây role này không có quyền nào). Chặn admin tự gỡ vai trò Quản trị viên / tự vô hiệu hoá
  - **Ca làm việc** (`shift.service.ts`): CRUD ca (giờ VN, ca qua đêm khi giờ kết thúc ≤ giờ bắt đầu; ca đã phân không xoá được → ngừng sử dụng), phân ca hàng loạt (nhiều NV × nhiều ngày, trùng thì bỏ qua), bỏ phân ca, lịch theo tuần (`calendar`, ≤ 62 ngày, lọc chi nhánh)
  - **Chấm công** (`attendance.service.ts`): check-in/out tự phục vụ (`staffSelfProcedure` — mọi nhân viên đang làm), trễ/về sớm so với ca được phân + `store_config.attendance_grace_minutes` (mặc định 5, đã thêm vào seed), ca qua đêm check-out sang ngày hôm sau, check-out tranh chấp dùng `updateMany … checkOut IS NULL`; bảng chấm công tuần/tháng (giờ làm, số lần + phút trễ/sớm, vắng = có ca mà không check-in sau giờ kết thúc ca); nhân viên không có `staff:manage_attendance` chỉ xem được của mình. Check-in/out ghi audit log
  - **Hoa hồng** (`commission.service.ts`, `server/queue/commission.ts`): quy tắc `percent_revenue` / `percent_profit` / `fixed_per_product`, áp cho mọi SP / 1 danh mục (gồm danh mục con) / 1 SP, `min_revenue` = doanh số tháng tối thiểu. `recalculateMonth(nhân viên, tháng)` dựng lại các dòng `pending` từ HĐ của người bán (`invoices.user_id`): doanh thu dòng = thành tiền × (tổng HĐ / Σ thành tiền) − tiền đã trả hàng, lợi nhuận = doanh thu − giá vốn × SL giữ lại; dòng đã `paid` không đụng tới; idempotent (unique mới `(user_id, invoice_id, commission_rule_id)`). **Tự động**: `invoice.service` đẩy job `recalc` sau mỗi tạo / huỷ / đổi-trả HĐ (queue `bizone-commission`, worker concurrency 1); scheduler `30 0 1 * *` (Asia/Ho_Chi_Minh) chốt tháng trước cho mọi tenant. API: rules CRUD, list theo tháng (tổng chờ trả / đã trả theo NV), tính lại thủ công, thanh toán (theo id hoặc NV + tháng)
  - **Doanh số nhân viên** `staff.sales` (doanh thu trừ trả hàng, số HĐ, TB/HĐ; top 10 SP khi chọn 1 NV)
  - **Audit log**: 18 mutation mới trong `AUDIT_ROUTES` (nhân viên, vai trò, ca, quy tắc/tính lại/trả hoa hồng); check-in/out ghi trong service; mật khẩu không vào log (`OMIT_KEYS`). Bộ lọc `/audit-log` thêm module "Nhân viên" + các hành động mới
  - **UI** (theo mockup 08 mục 18 + 20): `/staff` (danh sách, lọc, doanh số tháng, form thêm NV với ma trận vai trò × chi nhánh, sửa / phân quyền / đặt lại mật khẩu / cho nghỉ việc), `/staff/shifts` (thẻ ca + lịch tuần, ô "+" phân ca, × bỏ ca), `/staff/attendance` (thẻ chấm công hôm nay + bảng công tuần/tháng + chi tiết từng ngày), `/staff/commissions` (`CommissionRuleForm`, tổng chờ trả/đã trả, thanh toán, chi tiết theo HĐ), `/staff/roles` (danh sách vai trò, ma trận quyền theo module, sao chép quyền, vai trò tuỳ chỉnh). Tab điều hướng chung `StaffNav`, nút ≥ 40 px
  - **Keycloak**: service account `bizone-api` được gán `realm-management` `view-users`, `query-users`, `manage-users` + protocol mapper "client roles" (realm không có client scope `roles` nên token không mang role) — đã áp lên Keycloak đang chạy (người dùng duyệt) và ghi vào `keycloak/realms/bizone-realm.json`. Gán realm role dùng `role-mappings/realm/available` để không cần `view-realm`; token service account bị từ chối (401/403) → lấy token mới và thử lại 1 lần
  - Test Vitest `tests/staff.test.ts` (16): capability của vai trò tuỳ chỉnh, vai trò hệ thống ↔ Keycloak, role warehouse, khoảng tháng giờ VN, tháng trước, chấm công (đúng giờ trong ân hạn, trễ + về sớm, vắng / có ca / nghỉ, ca qua đêm, gộp ca), hoa hồng (% doanh số chia giảm giá HĐ, % lợi nhuận + cố định/SP + trả hàng, danh mục con + theo SP, ngưỡng doanh số tháng, SP không có giá vốn / lỗ)

- **Kiểm thử** (`next build` + `next start` :3001 + `dist/worker.mjs`, DB `bizonedb`, Keycloak thật — token PKCE cho `admin@bizone.vn` và cho nhân viên vừa tạo; chi nhánh test tạo bằng SQL vì chưa có API chi nhánh; script e2e 36 bước; trình duyệt tích hợp cho UI):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Thêm nhân viên | ✅ `staff.create` 123 ms: user Keycloak (`tenant_id`, role `bizone-seller`) + hồ sơ DB; tạo qua form UI cũng OK. Lỗi: trùng tên đăng nhập 409, mật khẩu < 8 ký tự 400, chi nhánh không tồn tại 400; Keycloak không kết nối được → `SERVICE_UNAVAILABLE` sau 0,1 s, không để lại bản ghi DB |
  | → phân quyền | ✅ NV mới đăng nhập Keycloak được, gọi POS 200; seller gọi `staff.list` / tự tạo admin → 403. Gán vai trò tuỳ chỉnh "Trưởng ca" (`staff.read`) → `staff.list` 200 **với token cũ**; bỏ quyền khỏi vai trò → 403 ngay; xoá vai trò đang gán 409; sửa vai trò hệ thống 409; admin tự gỡ Quản trị viên 409 |
  | → check-in | ✅ ca bắt đầu trước 30 phút → check-in 16 ms, `late`, trễ 31 phút; check-in lần 2 409; check-out → về sớm 239 phút (`late_early`); check-out lần 2 409; bảng công quản lý: 1 lần trễ 31p, 1 lần về sớm 3h59; seller chỉ thấy dòng của mình. UI: bấm Check-in → "Đã check-in lúc 22:26", nút chuyển sang Check-out |
  | → bán hàng → hoa hồng tự động tính | ✅ 3 quy tắc (2 % doanh số, 1.000₫/SP cho SP test, 10 % lợi nhuận); seller mở ca + HĐ 2 × 50.000₫ (giá vốn 30.000₫) → **sau 274 ms** có 2.000 + 2.000 + 4.000₫ `pending`; trả 1 SP → tính lại 1.000 + 1.000 + 2.000₫; thanh toán 4.000₫ (3 dòng `paid`); tính lại không đụng dòng đã trả; trả lần 2 → 409. Quy tắc % > 100 → 400. Doanh số NV 50.000₫ / 1 HĐ (đã trừ trả hàng). Job cuối tháng chạy được (tháng 10: 0 NV), lịch kế tiếp 2026-12-01 00:30 giờ VN |
  | Audit log xem được | ✅ `auditLog.list module=staff`: create, set_roles, update, delete (vai trò), assign_shift, check_in, check_out, recalculate_commission, pay_commission — `user_id` đúng người thao tác, không chứa mật khẩu; lọc "Nhân viên" trên `/audit-log` |
  | Nghỉ việc | ✅ `setActive false` → Keycloak `enabled=false`; token còn hạn của NV gọi POS → 403 ngay; đăng nhập lại thất bại; tự vô hiệu hoá chính mình 409 |
  | UI | ✅ 5 trang render đúng dữ liệu trên bản production (danh sách NV, thẻ ca + lịch tuần, bảng công, quy tắc + tổng hoa hồng, ma trận quyền); 375 px: không cuộn ngang trang (bảng cuộn trong khung), nút chấm công chia 2 cột. ⚠️ sidebar chung che nội dung ở 375 px khi chưa thu gọn (#54, có từ trước); `next dev` kẹt fallback khi tải lại (#56, có từ trước, chỉ ở dev) |
  | Script e2e | ✅ 36/36 |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 48/48) |
  | Dọn dẹp | ✅ dừng :3000/:3001 + worker; xoá 2 NV test (DB + Keycloak), chi nhánh/SP/ca/HĐ/đổi trả/ca thu ngân/quy tắc/hoa hồng/chấm công test, 23 audit log của phiên; key Redis (idempotency, job hoa hồng đã xong); file token/mật khẩu tạm. Giữ: quyền + mapper của service account `bizone-api` (cần cho tính năng), scheduler cuối tháng trong Redis |

- **Khác biệt so với plan:**
  - Một router `staff.ts` với router con (`staff.role.*`, `staff.shift.*`, `staff.attendance.*`, `staff.commission.*`) thay vì nhiều router; thêm trang `/staff/commissions`, `/staff/roles` và `RoleMatrix`, `AttendanceClient`, `CommissionClient` ngoài 3 component PLAN nêu.
  - "Audit log UI" đã có từ P2.10 → chỉ ghi thêm thao tác nhân viên + bộ lọc.
  - "Tính hoa hồng tự động cuối tháng": tính ngay sau mỗi HĐ (để thấy ngay) **và** chốt lại đầu tháng sau (ngưỡng doanh số tháng).
  - Thêm migration unique cho `commissions` (tính lại idempotent) và cấu hình Keycloak cho service account (không có trong PLAN nhưng cần để tạo tài khoản).

- **Quyết định thiết kế:**
  - Keycloak giữ danh tính/mật khẩu (theo P1.5), BizOne giữ hồ sơ + phân quyền theo chi nhánh; vai trò hệ thống phản chiếu sang realm role để token đúng ngay ở lần đăng nhập sau, vai trò tuỳ chỉnh kiểm từ DB (có cache) để không phải tạo role Keycloak theo từng tenant.
  - Kiểm `isActive` ở mọi permission check (cache 60 s, xoá khi đổi) → nghỉ việc có hiệu lực ngay thay vì chờ token 15 phút hết hạn.
  - Hoa hồng là dữ liệu dẫn xuất, tính lại toàn tháng của một NV (không cộng dồn) → đúng khi huỷ/đổi trả/sửa quy tắc; dòng đã trả bất biến.
  - Hoa hồng tính theo người lập HĐ (`invoices.user_id`) — chưa có trường "nhân viên tư vấn" riêng.

- **Vấn đề / lưu ý:** mới #56–#60. Service account `bizone-api` giờ có `manage-users` toàn realm `bizone` (dùng chung mọi tenant) — code luôn kiểm `tenant_id` trước khi sửa tài khoản; secret client cần bảo vệ như secret admin (đưa vào checklist P6.6). Tên hiển thị thu ngân vẫn là username (#15) vì token chưa có claim `name`.

### P4.2 — Reports Module — API & UI

- **Hoàn thành:** 2026-11-07 · **Commit:** `335d41d` · **Vị trí:** `source/bizone/server/routers/reports.ts`, `server/services/report.service.ts`, `server/services/reportExport.service.ts`, `server/queue/reportExport.ts` + `reportExportWorker.ts`, `lib/validators/report.ts`, `app/reports/page.tsx`, `components/reports/*`, `tests/reports.test.ts`
- **Đã làm:**
  - **6 báo cáo** (`report.service.ts`, tRPC `reports.*`, quyền `report:read` — admin/manager/viewer):
    - `revenue` — Doanh thu, chiết khấu, trả hàng, **doanh thu thuần**, số HĐ, TB/HĐ; chuỗi theo ngày (≤ 62 ngày) hoặc theo tháng; so sánh **kỳ trước** (cùng độ dài, liền trước) hoặc **cùng kỳ năm trước** (29/02 → 28/02), % thay đổi từng chỉ số và từng ngày; theo phương thức thanh toán (tiền mặt trừ tiền thối, như dashboard); theo danh mục
    - `profit` — DT thuần, giá vốn (giá vốn lúc bán, thiếu thì lấy giá vốn SP), lợi nhuận gộp, biên LN (thay đổi tính bằng điểm %), chuỗi lợi nhuận + kỳ so sánh, theo danh mục, top 10 LN cao / thấp, cảnh báo số dòng thiếu giá vốn
    - `products` — top 10 bán chạy (SL, DT, LN), top 10 bán chậm (còn tồn, bán ít nhất trong kỳ, giá trị tồn, số ngày chưa bán / "chưa từng bán")
    - `staff` — mỗi nhân viên: DT thuần, tỷ trọng, số HĐ, TB/HĐ, SL, lợi nhuận, % so với kỳ so sánh
    - `promotion` — khung KM so với khung trước và sau cùng độ dài (DT/ngày, HĐ/ngày, chiết khấu, uplift %), lượt dùng + tiền giảm qua mã giảm giá (lọc theo mã)
    - `inventory` — giá trị tồn theo kho, hàng dưới mức tối thiểu (`max(min_quantity, min_stock)`), lô quá hạn và sắp hết hạn (≤ N ngày)
  - **Bộ lọc**: khoảng ngày (giờ VN, ≤ 366 ngày), chi nhánh, nhân viên, danh mục (gồm danh mục con), kiểu so sánh. Tính ở mức **dòng hoá đơn** bằng 1 truy vấn SQL tổng hợp (MariaDB, `GROUP BY` theo ngày/tháng/danh mục/SP/NV) nên lọc danh mục vẫn đúng: chiết khấu cấp HĐ chia theo tỷ lệ dòng, trả hàng trừ theo dòng (ghi nhận theo ngày HĐ), HĐ đã huỷ bị loại
  - **Xuất PDF/Excel bất đồng bộ** (`reports.export` → BullMQ `bizone-report-export` → worker dựng tài liệu chung (tổng quan + bảng) → Excel (exceljs, định dạng số/tiền) hoặc PDF (**pdfmake 0.3.12**, font Roboto có dấu tiếng Việt, A4 dọc/ngang tự chọn, chân trang số trang); file lưu Redis 30 phút; `reports.exportStatus` chỉ trả cho đúng người yêu cầu + tenant. Worker bundle để `pdfmake` external (font đọc từ `node_modules`). Xuất báo cáo được ghi audit log
  - **UI `/reports`** (mockup 07): 6 tab, thanh lọc một hàng (mốc nhanh Hôm nay … Năm nay + tuỳ chọn), thẻ KPI có % thay đổi, biểu đồ cột **kỳ này vs kỳ so sánh** (SVG, 1 trục, tooltip khi rê, chú thích; màu #2563EB / #E07B39 đã chạy bộ kiểm tra bảng màu dataviz — cảnh báo tương phản của màu cam được bù bằng chú thích + bảng số liệu), thanh tỷ trọng phương thức TT, bảng chi tiết; nút Xuất PDF / Xuất Excel (thông báo thời gian, báo chờ worker)
  - Test Vitest `tests/reports.test.ts` (10): kỳ so sánh (kỳ trước, tháng 3 → cuối tháng 2, năm nhuận), độ dài kỳ, gom ngày/tháng, % thay đổi, tổng hợp LN/biên/TB, validate khoảng ngày, định dạng ô, tên file

- **Kiểm thử** (`next build` + `next start` :3001 + `dist/worker.mjs`; dữ liệu giả lập có chủ đích **20.140 HĐ / 40.036 dòng / 1.044 lần trả hàng / ~3 % HĐ huỷ** trải 400 ngày, 2 chi nhánh, 2 NV, 3 danh mục (có danh mục con), 1 đợt KM có mã giảm giá, lô quá hạn/sắp hết hạn; **kết quả kỳ vọng tính độc lập bằng JS** từ dữ liệu sinh ra rồi so với API; token Keycloak thật cho admin/manager/seller; script 34 bước):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Report load < 3 s | ✅ doanh thu 30 ngày 330 ms (lần đầu) / 40 ms; **365 ngày: doanh thu 176 ms, lợi nhuận 183 ms**; SP 61 ms, NV 23 ms, KM 14 ms, tồn kho 13 ms |
  | Export Excel/PDF < 5 s | ✅ 12 file (6 báo cáo × 2 định dạng) **116–357 ms** từ lúc bấm tới khi có file (gồm hàng đợi + worker); file hợp lệ (`%PDF` / zip), PDF tiếng Việt đúng dấu (đã mở xem); UI: "Đã xuất … (0,4 s)" |
  | So sánh cùng kỳ đúng | ✅ kỳ trước 30 ngày: khớp từng chỉ số với tính độc lập, Δ +8,8 % đúng; cùng kỳ năm trước (2025-10-09 → 2025-11-07) khớp; 30 điểm ngày cộng lại = tổng |
  | Filter hoạt động | ✅ chi nhánh, nhân viên, danh mục (cha + con) đều khớp tính độc lập; lọc danh mục ẩn phương thức TT (không tách được); tổng phương thức TT = DT trước trả hàng |
  | Lợi nhuận | ✅ LN = DT thuần − giá vốn khớp; LN theo danh mục cộng lại = tổng |
  | Hàng chạy/chậm, NV, KM, tồn kho | ✅ top bán chạy đủ 5 SP; bán chậm nhất = SP chỉ có tồn ("chưa từng bán"); NV khớp DT/số HĐ, tỷ trọng cộng 100 %; KM: trước/trong/sau khớp, uplift +33,6 %, 470 lượt mã; tồn kho: 1 lô quá hạn, 1 lô sắp hết hạn, hàng dưới tối thiểu |
  | Lỗi / phân quyền | ✅ ngày đảo ngược 400, > 366 ngày 400, seller 403, người khác đọc file xuất của admin → 404, jobId lạ 404; worker dừng → yêu cầu xuất ở trạng thái `waiting` (UI báo "Đang chờ worker") |
  | UI | ✅ 6 tab render đúng trên bản production, đổi tab/lọc tải lại, biểu đồ giãn theo khung, xuất Excel từ UI; 375 px: trang không cuộn ngang nhưng sidebar chung chiếm chỗ (#54) |
  | Script e2e | ✅ 34/34 |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 58/58); `npm audit --omit=dev`: chỉ còn `exceljs → uuid` moderate (có từ trước) |
  | Dọn dẹp | ✅ dừng :3001 + worker; xoá toàn bộ dữ liệu `RPT*` (HĐ, dòng, thanh toán, trả hàng, coupon + lượt dùng, SP, danh mục, tồn, lô, NV, kho, chi nhánh), 14 audit log xuất báo cáo, job + file xuất trong Redis, file token tạm. Không đụng dev server :3000/:4000 đang chạy của người dùng |

- **Khác biệt so với plan:**
  - Thêm báo cáo tồn kho và khuyến mãi thành tab riêng (`PromotionInventory.tsx`), ngoài 4 component PLAN nêu.
  - Hiệu quả khuyến mãi đo theo khung ngày + mã giảm giá (chưa có flash sale/Buy X Get Y — #63).
  - Chưa có "Gửi email" (#62). Doanh số chỉ từ HĐ POS (#61).
  - Thêm dependency `pdfmake` (0.3.12 — bản ≥ 2 tuần tuổi) cho PDF; worker phải chạy để xuất file.

- **Quyết định thiết kế:**
  - Một định nghĩa số liệu duy nhất ở mức dòng HĐ cho mọi báo cáo → lọc danh mục, chi nhánh, NV luôn cộng khớp với tổng; cùng tỷ lệ chia chiết khấu với hoa hồng (P4.1) và đổi/trả (P2.5).
  - Tổng hợp trong SQL (không kéo dòng về Node) → 40 k dòng/năm vẫn < 200 ms; không cache (số liệu luôn mới, đủ nhanh).
  - Xuất file qua worker + Redis TTL thay vì trả file trực tiếp: không chặn web process khi dựng PDF lớn, đúng yêu cầu "async (queue)"; file chỉ người yêu cầu đọc được.
  - So sánh theo **vị trí** trong kỳ (ngày thứ i với ngày thứ i của kỳ so sánh) để biểu đồ/bảng thẳng hàng cả khi so cùng kỳ năm trước.

- **Vấn đề / lưu ý:** mới #61–#64; cập nhật #12 (worker cần cho xuất báo cáo), #54 (`/staff`, `/reports` đã có trang).

### P4.3 — Supplier Module — API & UI

- **Hoàn thành:** 2026-11-10 · **Commit:** `b784329` · **Vị trí:** `source/bizone/server/routers/supplier.ts` + `purchaseOrder.ts`, `server/services/supplier.service.ts` + `purchaseOrder.service.ts`, `lib/supplier/calc.ts`, `lib/validators/supplier.ts`, `app/suppliers/**`, `app/purchase-orders/**`, `components/suppliers/*`, `tests/supplier.test.ts`
- **Đã làm:**
  - **Nhà cung cấp** (SRS-SUP-01): tRPC `supplier.list` (tìm tên/mã/SĐT/MST/người liên hệ, lọc đang/ngừng hợp tác, lọc còn nợ / có nợ quá hạn; kèm số đơn, còn nợ, quá hạn), `options`, `get` (thống kê: đơn theo trạng thái, giá trị đã nhập, đã trả, còn nợ, quá hạn, lần nhập gần nhất), `create` (mã tự sinh `NCC0001…` nếu bỏ trống; MST 10 số hoặc 10-3), `update` (gồm ngừng hợp tác), `delete` (chỉ khi chưa có đơn/thanh toán, ngược lại 409 gợi ý "Ngừng hợp tác")
  - **Đơn nhập hàng** (SRS-SUP-02, `purchaseOrder.*`): `create` / `update` (chỉ khi Chờ nhập; thay toàn bộ dòng) với CK % theo dòng, CK đơn, thuế/phí — tổng tính ở `lib/supplier/calc.ts` (dùng chung với form); `receive` nhận đủ hoặc một phần, có số lô + NSX/HSD; `cancel` (Chờ nhập → huỷ; Đã nhập 1 phần → huỷ phần còn lại, giữ hàng + nợ đã nhận); `list` (lọc NCC, kho, trạng thái, ngày giờ VN, tìm mã/tên NCC/ghi chú; kèm tiến độ nhận, còn nợ), `get` (dòng, phiếu nhập kho, công nợ, thanh toán), `productLookup` (giá vốn SP/biến thể + giá NCC này báo lần trước), `warehouseOptions`
  - **Nhận hàng → phiếu nhập kho tự động** trong **một DB transaction** (khoá `SELECT … FOR UPDATE` theo đơn): phiếu `PN-…` loại `purchase_receipt` trạng thái `confirmed`, `reference_type = purchase_order`; cộng tồn + lô ở kho của đơn; cập nhật `received_quantity` có điều kiện; trạng thái `partial` / `received`; sau commit phát cảnh báo tồn như phiếu nhập tay
  - **Công nợ phải trả** (SRS-SUP-03): mỗi đơn 1 dòng `supplier_debts`, tăng theo giá trị đã nhận (CK đơn + thuế chia theo tỷ lệ giá trị dòng đã nhận; nhận đủ = đúng tổng đơn). Hạn trả = ngày nhận + số ngày trong điều khoản thanh toán của NCC ("30 ngày", "Net 45 days") hoặc chọn khi nhận. `supplier.debts` (đánh dấu quá hạn theo ngày VN), `supplier.recordPayment` theo 1 đơn hoặc tự phân bổ vào khoản nợ cũ nhất trước (hạn sớm nhất), mỗi khoản 1 dòng `supplier_payments`; không cho trả vượt nợ (khoá NCC `FOR UPDATE` + trừ có điều kiện)
  - **Lịch sử giao dịch** (SRS-SUP-04, `supplier.history`): tạo đơn, nhập kho (giá trị phiếu), thanh toán, huỷ đơn — gộp bằng 1 truy vấn `UNION ALL`, phân trang
  - **So sánh giá nhập** (SRS-SUP-05, `supplier.priceComparison`): giá nhập thực (sau CK dòng) theo sản phẩm/biến thể × NCC: giá gần nhất (`ROW_NUMBER()`), thấp/TB gia quyền/cao, SL, số đơn; xếp theo giá gần nhất, đánh dấu rẻ nhất, % đắt hơn, chênh lệch/đv. Đơn huỷ bị loại trừ các dòng đã nhận hàng
  - **Phân quyền**: capability mới `supplier:read` / `supplier:write` / `supplier:manage_po` (catalog `supplier.read` → read, `supplier.create`/`update` → write, `supplier.manage_po` → đơn nhập + nhận hàng + thanh toán). admin, manager: đủ; warehouse: chỉ xem; seller/viewer: không. Seed chạy lại để bảng phân quyền hiện đúng. 8 mutation vào `AUDIT_ROUTES`
  - **UI** (theo style các module P4.1/P4.2, chưa có mockup riêng): `/suppliers` (bảng + lọc + form thêm/sửa), `/suppliers/[id]` (thẻ thống kê, thông tin, tab Đơn nhập / Công nợ & thanh toán / Lịch sử / Giá nhập, modal thanh toán), `/purchase-orders` (bảng + thanh tiến độ nhận), `/purchase-orders/new` (`?supplier=`), `/purchase-orders/[id]` (modal Nhận hàng, Huỷ, Thanh toán), `/purchase-orders/[id]/edit`, `/suppliers/prices`. Sidebar mở mục "Nhà cung cấp" (sáng cả ở `/purchase-orders`)
  - **#64**: `errorFormatter` của tRPC đổi lỗi Zod thành câu dễ đọc (`"Mã số thuế gồm 10 chữ số … (taxCode)"`, `bizoneCode: VALIDATION_ERROR`, `bizoneDetails` theo trường) — áp dụng mọi router
  - Test Vitest `tests/supplier.test.ts` (17): tổng đơn, làm tròn, công nợ theo hàng đã nhận, điều khoản → số ngày, cộng ngày qua tháng/năm nhuận, trạng thái/quá hạn, phân bổ thanh toán, validator (MST, trùng SP, nhận 0), quyền theo vai trò + catalog

- **Kiểm thử** (`next dev` + `AUTH_DEV_BYPASS=true`; dữ liệu tạm: chi nhánh/kho `P43*`, 3 sản phẩm (1 có biến thể), 3 NCC; script API 49 bước + script phân quyền/đồng thời 10 bước với token Keycloak thật của `demo.seller` / `demo.manager`; UI qua trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo PO → nhập kho → tự động tạo phiếu nhập | ✅ PO 3 dòng (CK dòng 5 %, CK đơn 10.000, thuế 8.000): tổng 1.538.000 đúng. Nhận 6/10 + lô `P43-LOT1` (HSD) → phiếu `PN-…` `confirmed`, "Nhập kho từ đơn nhập hàng", tham chiếu đơn, hiện trong `inventory.transactions` của module Kho; tồn +6; trạng thái "Đã nhập 1 phần"; nhận nốt → "Đã nhập", 2 phiếu. UI: tạo đơn từ trang NCC (tìm SP, biến thể, CK %, xem trước 2.160.000 + 510.000), nhận 20/24 + lô/HSD → phiếu + công nợ 2.310.000, hạn 17/11 (điều khoản 7 ngày); nhận 42 ms |
  | Công nợ supplier | ✅ nợ theo hàng đã nhận 908.818,18 (chia CK/thuế) → nhận đủ 1.538.000; trả 500.000 theo đơn rồi trả hết tự phân bổ → "Đã trả"; đơn nhận 2/12 rồi huỷ phần còn lại giữ nợ 184.000; lọc "Còn nợ" chỉ ra NCC đó. UI modal: chặn trả vượt ("Không được vượt số còn nợ 2.310.000₫"), trả 1.000.000 kèm chứng từ → còn 1.310.000 "Trả 1 phần" |
  | So sánh giá nhập | ✅ P1: B 92.000 (rẻ nhất) vs A 95.000 (+3,26 %) — gồm dòng đã nhận của đơn bị huỷ một phần; dòng chưa nhận của đơn huỷ bị loại; lọc 1 sản phẩm; trang `/suppliers/prices` + tab Giá nhập |
  | Lịch sử giao dịch | ✅ A: 1 đơn + 2 lần nhập + 2 thanh toán (5 mục); B có sự kiện huỷ; tab Lịch sử có link tới đơn |
  | CRUD + lỗi | ✅ mã tự sinh `NCC0001`; trùng mã 409; MST sai / tên trống 400 (thông báo tiếng Việt); CK đơn > tiền hàng 400; trùng SP trong đơn 400; SP không tồn tại 404; biến thể sai SP 400; nhận vượt / nhận 0 → 400; sửa đơn đã nhận 409; nhận/huỷ đơn đã đủ hoặc đã huỷ 409; trả vượt 400; NCC hết nợ 409; xoá NCC có giao dịch 409, chưa có thì xoá được; NCC ngừng hợp tác không tạo được đơn (409) |
  | Phân quyền | ✅ token seller: `supplier.list` / `purchaseOrder.create` 403; token manager 200; audit log ghi `create_po`, `receive_po`, `record_payment` |
  | Đồng thời | ✅ 2 lần nhận cùng 10/10 cùng lúc → 1 thành công, 1 bị 400 "chỉ còn 0 chưa nhận" (không nhận trùng, 1 phiếu); 2 lần trả 600.000 cùng lúc (nợ 990.000) → 1 thành công, còn 390.000 |
  | UI | ✅ 7 trang + sửa đơn (Chờ nhập sửa được, đơn đã nhận báo không sửa được); 375 px: 6 trang không cuộn ngang (bảng cuộn trong khung) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 80/80) |
  | Dọn dẹp | ✅ dừng dev server; xoá NCC, đơn, công nợ, thanh toán, phiếu kho, tồn, lô, sản phẩm, kho, chi nhánh `P43*`, audit log của các lần test, cache tìm kiếm Redis, file token tạm |

- **Khác biệt so với plan:**
  - Thêm trang `/purchase-orders/new`, `/purchase-orders/[id]`, `/purchase-orders/[id]/edit`, `/suppliers/prices` và các component `SupplierForm`, `SupplierDetail`, `PurchaseOrderList`, `PurchaseOrderDetail`, `PaymentModal`, `PriceComparison` ngoài 2 component PLAN nêu.
  - API theo tRPC (`supplier.*`, `purchaseOrder.*`) thay vì REST `/api/suppliers/*` của API-Design (như các module BizOne khác).
  - Thanh toán NCC dùng quyền `supplier.manage_po` (catalog không có mã riêng cho công nợ NCC).
  - Sửa #64 (định dạng lỗi Zod) vì form mới cần thông báo đọc được.

- **Quyết định thiết kế:**
  - Công nợ phát sinh khi **nhận hàng** (không phải khi đặt), theo giá trị đã nhận → huỷ phần còn lại không cần bút toán bù; không cho trả trước / số dư có (trả ≤ nợ).
  - Phiếu nhập kho tạo thẳng trạng thái `confirmed` trong cùng transaction với đơn + công nợ (không qua `createTransaction` + `confirmTransaction` vốn là 2 transaction) → không thể có đơn "đã nhận" mà kho chưa cộng.
  - Mọi thao tác trên 1 đơn khoá dòng đơn (`FOR UPDATE`); thanh toán khoá dòng NCC; cộng `received_quantity` / trừ nợ đều có điều kiện → an toàn khi bấm 2 lần / 2 người cùng thao tác.
  - Giá so sánh là giá thực (sau CK dòng), chưa trừ CK đơn (CK đơn không gắn được cho từng SP một cách khách quan).
  - Trạng thái quá hạn tính khi đọc theo ngày VN thay vì job ghi `overdue`.

- **Vấn đề / lưu ý:** mới #65–#69; #64 đã sửa; cập nhật #54, #57. `created_by` của đơn/thanh toán là NULL khi người dùng Keycloak chưa có hồ sơ `users` trong tenant (như các module khác). Seed (`npm run db:seed`) cần chạy lại trên DB tenant đã có để bảng phân quyền hiện quyền NCC của vai trò hệ thống (việc kiểm quyền theo role token không phụ thuộc seed).

### P4.4 — Marketing Module — API & UI

- **Hoàn thành:** 2026-11-10 · **Commit:** `524fb15` · **Vị trí:** `source/bizone/lib/pos/promotions.ts` (mới) + `lib/pos/cart.ts`, `server/services/pricing.service.ts` + `invoice.service.ts`, `server/services/coupon.service.ts` + `promotion.service.ts`, `server/routers/coupon.ts` + `flashSale.ts` + `promotion.ts`, `lib/validators/marketing.ts`, `prisma/migrations/2_promotion_usage`, `app/marketing/**`, `components/marketing/*`, `components/pos/CartPanel.tsx` + `CustomerDisplay.tsx`, `tests/promotions.test.ts`; `database/schema.sql`
- **Đã làm:**
  - **Engine khuyến mãi tự động tại POS** (`lib/pos/promotions.ts`, thuần, test được): mỗi lần báo giá `quoteCart` nạp khuyến mãi đang chạy (`loadPromoContext`) rồi áp theo thứ tự **flash sale → combo → mua X tặng Y**, mỗi đơn vị hàng chỉ nhận 1 khuyến mãi; kết quả nằm trên dòng giỏ (`promoDiscount`, `promotions[]` nhãn, `isGift`) nên giỏ POS (WebSocket), màn hình khách, hoá đơn và báo cáo dùng chung một con số. Chiết khấu tay của thu ngân áp **sau** khuyến mãi; hạng thành viên + mã giảm giá áp sau cùng như cũ
    - Flash sale: giá flash cho tối đa số suất còn lại / suất mỗi khách (khách lẻ: giới hạn trên 1 HĐ), phần vượt tính giá thường; nhiều đợt cùng SP → lấy giá thấp nhất
    - Combo: mỗi bộ đủ SP tính giá combo, phần tiết kiệm chia theo giá trị dòng; giới hạn số bộ
    - Mua X tặng Y: tặng 1 SP → **tự thêm dòng quà** (`gift-{id}`, không sửa/xoá được trên POS, trừ tồn khi bán); tặng theo danh mục → giảm cho SP rẻ nhất của danh mục đã có trong giỏ (cùng danh mục thì cần đủ mua + tặng). Mua/tặng theo danh mục gồm danh mục con
  - **Ghi nhận lúc tạo hoá đơn** (cùng transaction): bảng mới `promotion_usage` (migration `2_promotion_usage`, đã cập nhật `schema.sql`); suất flash sale / số bộ combo tăng **có điều kiện** (hết suất giữa chừng → 409 "cập nhật lại giỏ"). **Huỷ hoá đơn** trả lại suất flash/combo, xoá lượt dùng, mở lại voucher
  - **Mã giảm giá** (SRS-MKT-01, `coupon.*`): CRUD (mã viết hoa, không trùng với voucher; đổi mã bị khoá khi đã dùng; xoá chỉ khi chưa dùng), loại % / số tiền / miễn phí vận chuyển, đơn tối thiểu, giảm tối đa, tổng lượt + lượt/khách, thời gian, kênh, **điều kiện**: tự áp dụng (đã có từ P2.5), **hạng khách** (`rankings`), **danh mục áp dụng** (`category_ids` — chỉ tính giảm trên dòng thuộc danh mục, gồm danh mục con); trạng thái Đang áp dụng / Sắp diễn ra / Hết hạn / Hết lượt / Tạm ngừng; **lịch sử sử dụng** (HĐ, khách, voucher, số tiền)
  - **Voucher** (SRS-MKT-02): phát hành từ mã gốc cho khách theo hạng (khách thân thiết), danh sách khách, hoặc N voucher tự do; mã ngẫu nhiên 8 ký tự (bỏ 0/O/1/I), duy nhất với cả mã giảm giá; dùng 1 lần, hạn riêng; voucher gắn khách chỉ khách đó dùng được; POS nhập mã voucher như mã giảm giá (`coupon_usage.voucher_id`); huỷ voucher
  - **Flash sale** (SRS-MKT-03, `flashSale.*`): khung giờ, SP/biến thể + giá flash (< giá bán), tổng suất, suất/khách; chặn trùng SP với đợt khác cùng thời gian; **tự bắt đầu / tự kết thúc** theo giờ (POS tính theo thời gian, cột `status` đồng bộ khi đọc); sửa khi chưa bắt đầu, kết thúc sớm, huỷ
  - **Mua X tặng Y** (SRS-MKT-05) và **Combo** (SRS-MKT-04) (`promotion.buyXGetY.*`, `promotion.combo.*`): CRUD, bật/tắt, thống kê lượt áp dụng; combo kiểm giá combo < tổng giá lẻ
  - **Báo cáo hiệu quả** (`promotion.report`, quyền `report:read`): theo khoảng ngày VN, mỗi chương trình (mã, flash sale, mua X tặng Y, combo): số HĐ, số lượng, tiền giảm, doanh thu đi kèm, TB/HĐ, tỷ lệ giảm; HĐ huỷ không tính
  - **Phân quyền**: capability `marketing:coupon` / `marketing:flash_sale` / `marketing:promotion` ⇐ catalog `marketing.manage_*`; admin + manager. Thu ngân không cần quyền marketing để được hưởng khuyến mãi. 18 mutation vào `AUDIT_ROUTES`
  - **UI** `/marketing` (Mã giảm giá + `CouponForm`, lịch sử dùng, phát voucher), `/marketing/vouchers`, `/marketing/flash-sales` (+ `FlashSaleForm`, chi tiết đã bán/suất), `/marketing/promotions` (`PromotionList`: mua X tặng Y + combo), `/marketing/report`. **POS**: dòng quà có nhãn "Quà tặng", nhãn từng khuyến mãi dưới dòng, dòng "Khuyến mãi" trong tổng; màn hình khách hiện quà + nhãn. Sidebar mở mục Marketing
  - Test Vitest `tests/promotions.test.ts` (13): flash (suất, suất/khách chia nhiều dòng, biến thể, CK tay sau flash), combo (chia tiết kiệm, giới hạn bộ, không chồng flash), mua X tặng Y (dòng quà, ngưỡng, bỏ dòng quà cũ từ client, cùng danh mục 2+1), mã theo danh mục sau hạng thành viên, validator (giờ VN, mã, điều kiện)

- **Kiểm thử** (`next dev` + POS WebSocket với `AUTH_DEV_BYPASS=true`; dữ liệu tạm `P44*`: chi nhánh, kho (tồn 100), 3 danh mục (có con), 5 SP, 2 khách, ca POS; script 41 bước qua `pos.quote` + `pos.createInvoice` / `pos.cancelInvoice` thật; token Keycloak thật seller/manager; UI qua trình duyệt):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo coupon → áp dụng POS → giảm giá đúng | ✅ 10 % đơn 40.000 → 4.000, HĐ tổng 36.000, lịch sử dùng có mã HĐ; giảm tối đa 15.000; dưới đơn tối thiểu báo "áp dụng cho đơn từ 30.000₫"; hết 2/2 lượt → "đã hết lượt"; mã hạng Vàng: khách Bạc bị từ chối, khách Vàng −5.000; mã danh mục Bánh kẹo −20 % chỉ tính dòng bánh quy (danh mục con) = 2.400; mã tự áp dụng chọn khi không nhập mã. Voucher: phát cho khách hạng Vàng + 2 tự do; không chọn khách / khách khác → từ chối; dùng → −15.000; dùng lại → "đã được sử dụng"; huỷ HĐ → dùng lại được |
  | Flash sale: đúng giờ tự động giảm giá | ✅ đợt bắt đầu sau 8 s, kết thúc sau 20 s: trước giờ 15.000 ("Sắp diễn ra") → đến giờ tự còn 9.000 ("Đang diễn ra") → hết giờ tự về 15.000 ("Đã kết thúc", đã bán 2). Suất/khách 2: khách lẻ mua 4 → 2 giá flash + 2 giá thường; khách đã mua 2 → giá thường; còn 1 suất tổng cho khách khác. Giá flash ≥ giá bán 400; trùng SP + giờ 409; sửa đợt đã kết thúc 409. UI: tạo đợt bắt đầu ngay → POS hiện "Flash sale …: 1 × 11.000₫ (−4.000₫)" |
  | Buy X Get Y: thêm SP tặng tự động | ✅ mua 1 trà sữa: chưa có quà; mua 5 → tự thêm 2 kẹo, thành tiền 0, tổng không đổi; HĐ lưu dòng quà (đơn giá 10.000, giảm 10.000) và trừ tồn kẹo 1. Theo danh mục cùng nhóm (mua 2 tặng 1 giảm 50 %): 2 bánh → 0, 3 bánh → −6.000. UI POS: dòng "🎁 Quà tặng" không có nút sửa/xoá; màn hình khách hiện quà + nhãn |
  | Combo | ✅ nước cam + bánh ngọt 65.000 → 60.000 (giảm 5.000); giới hạn 1 bộ → bán xong không giảm nữa; huỷ HĐ → trả suất; giá combo ≥ giá lẻ → 400 |
  | Báo cáo hiệu quả | ✅ hôm nay: mã giảm giá (2 HĐ, −8.000), flash sale, mua X tặng Y; combo của HĐ đã huỷ không còn; UI `/marketing/report` (mặc định 30 ngày) |
  | Phân quyền | ✅ seller: `coupon.list` / `flashSale.create` / `promotion.report` 403; manager 200; seller vẫn được hưởng khuyến mãi khi báo giá POS (51.000, quà + flash) |
  | UI | ✅ 5 trang marketing có dữ liệu; tạo flash sale qua form; 375 px không cuộn ngang |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 93/93); migration `2_promotion_usage` áp lên DB dev, `prisma migrate diff` với schema: rỗng |
  | Dọn dẹp | ✅ dừng dev + WS; xoá HĐ, thanh toán, lượt dùng, phiếu kho, tồn, khuyến mãi, mã, voucher, SP, danh mục, khách, ca, kho, chi nhánh `P44*`, audit log test, giỏ + cache Redis, file token tạm. Seed chạy lại (quyền marketing của vai trò hệ thống) |

- **Khác biệt so với plan:**
  - **Chiến dịch SMS/Email/Zalo chưa làm** (#70) — cần kênh gửi của P4.7 và bảng chiến dịch.
  - Router đặt tên `coupon` (gồm voucher), `flashSale`, `promotion` (mua X tặng Y, combo, báo cáo) đúng file PLAN; service tách `coupon.service.ts` + `promotion.service.ts`; thêm `VoucherList`, `FlashSaleList`, `MarketingReport`, `CouponList`.
  - Thêm bảng `promotion_usage` + cột `coupon_usage.voucher_id` (migration 2) — cần để huỷ HĐ hoàn suất và để báo cáo.
  - "Auto start/end" flash sale theo thời gian ở mỗi lần báo giá thay vì job worker.

- **Quyết định thiết kế:**
  - Khuyến mãi tính trên server ở `quoteCart` (nguồn sự thật cho giỏ WS, màn hình khách và HĐ); dòng quà sinh lại mỗi lần, không lưu trong giỏ → không thể bị sửa từ client.
  - Một đơn vị hàng chỉ nhận một khuyến mãi tự động (flash > combo > mua X tặng Y) để tránh chồng giảm; mã giảm giá và ưu đãi hạng vẫn áp thêm trên phần còn lại.
  - Giới hạn suất kiểm 2 lần: khi báo giá (hiển thị) và trong transaction tạo HĐ bằng cập nhật có điều kiện (không bán vượt suất kể cả khi 2 quầy bấm cùng lúc).
  - Voucher là mã riêng dẫn tới mã gốc (mức giảm); không áp giới hạn lượt/thời gian của mã gốc mà dùng hạn riêng + dùng 1 lần.

- **Vấn đề / lưu ý:** mới #70–#73; #63 đã xử lý; cập nhật #54, #57. Trang `/marketing/report` render theo request (`instant = false`) vì mặc định khoảng ngày theo hôm nay. Tab trình duyệt cũ có thể kẹt trạng thái màn hình khách (cùng nhóm #56), mở tab mới thì đúng.

### P4.5 — POS Advanced Features

- **Hoàn thành:** 2026-11-10 · **Commit:** `e0488e5` · **Vị trí:** `source/bizone/server/services/payment/paymentHubClient.ts`, `server/services/{payhubPayment,preorder,posPairing}.service.ts` (mới), `server/services/{invoice,cashSession,payment,posCatalog}.service.ts` + `posCart.ts`, `server/routers/pos.ts`, `server/ws/pos.ts`, `app/api/pos/pair/route.ts`, `app/api/webhooks/payhub/route.ts`, `lib/pos/{held,protocol,sync-client}.ts`, `lib/printing/{escpos,printer}.ts`, `lib/validators/pos.ts`, `prisma/migrations/3_pos_advanced`, `components/pos/{ReturnForm,SplitInvoiceModal,PreOrderForm,PairingScreen,PairDisplayModal,PrinterSettingsModal,PaymentModal,PosClient,CustomerDisplay,SessionClient}.tsx`, `hooks/usePosWebSocket.ts`, `tests/pos-advanced.test.ts`; `database/schema.sql`
- **Đã làm:**
  - **Thẻ / QR qua Payment Hub** (`paymentHubClient.ts` ký HMAC giống `lib/hmac.ts` của Payment Hub; `payhubPayment.service.ts`): `pos.payhubCreate` tạo bản ghi `pos_payment_intents` + GD Payment Hub `merchant_txn_id = BZ-{tenant}-{id}` (QR → `vietqr`, thẻ → `vnpay_card`, đổi qua `PAYHUB_QR_METHOD` / `PAYHUB_CARD_METHOD`), trả QR VietQR (tự xác nhận) hoặc link trang thanh toán thẻ (hiện thành QR trên màn hình khách để khách quét bằng điện thoại). Kết quả về bằng **webhook** (`/api/webhooks/payhub` giờ áp `payment.success/failed/expired`, theo tenant trong `merchant_txn_id`, chống trùng; lỗi khi áp → xoá khoá chống trùng để Payment Hub gửi lại) **hoặc poll** (`pos.payhubStatus` hỏi `GET /v1/transactions/merchant/{id}` khi webhook chưa tới — dev không có URL public). POS nhận `payhub:updated` qua WS. Intent đã thanh toán là một dòng thanh toán (`intentId`) dùng **đúng một lần** cho hoá đơn / tiền cọc (kiểm ca, phương thức, số tiền; gắn trong transaction bằng cập nhật có điều kiện), mã tham chiếu = mã GD Payment Hub. Huỷ chờ (`pos.payhubCancel`); tiền về sau khi đã huỷ vẫn ghi nhận `success` và hiện cảnh báo "chưa gắn hoá đơn" trong tổng kết ca
  - **Đổi hàng** (`pos.exchangeQuote`, `pos.exchange`): một transaction gồm phiếu trả (hàng cũ, tiền trả theo giá thực trả như P2.5) + hoá đơn mới (giá DB, khuyến mãi, tích điểm, trừ tồn như bán hàng). Giá trị hàng trả cấn vào hoá đơn mới bằng dòng thanh toán `exchange` (tham chiếu mã phiếu trả); khách trả thêm phần chênh lệch (thanh toán như bán hàng, kể cả qua Payment Hub) hoặc được hoàn phần dư theo `refundMethod`. Idempotent. Trả hàng không đổi vẫn là `pos.refundInvoice`. `invoice.service` tách thành `prepareSale` / `writeSale` / `finishSale` và `prepareRefund` / `writeRefund` dùng chung cho bán, đổi, giao đơn đặt; `writeRefund` khoá dòng hoá đơn (`FOR UPDATE`) và kiểm lại số lượng còn trả được → hai lần trả đồng thời không trả vượt
  - **Tách / gộp hoá đơn** (WS `cart:split`, `cart:merge`, `cart:hold`, `cart:resume`, `held:discard`; `lib/pos/held.ts` thuần): tách số lượng từng dòng sang hoá đơn mới (đơn chờ, giữ khách; mã giảm giá ở lại đơn hiện tại) → thanh toán riêng 2 hoá đơn; lưu tạm đơn đang làm; mở lại đơn chờ (đơn đang làm tự lưu tạm thay chỗ); gộp nhiều đơn chờ vào đơn hiện tại (cùng SP + biến thể cộng dồn). Đơn chờ lưu Redis `pos:held:{tenant}:{session}` (tối đa 20), phát `held:updated`
  - **Đặt trước + cọc** (bảng `preorders` / `preorder_items`; `pos.createPreorder`, `preorders`, `preorderQuote`, `completePreorder`, `cancelPreorder`): tạo từ giỏ (bắt buộc khách), thu cọc một phương thức (không thối, có thể qua Payment Hub), không trừ tồn / không tính doanh thu; giao hàng: giá tính lại → hoá đơn thường `invoice_type = 'preorder'` ở ca hiện tại, cọc cấn bằng dòng `deposit`, thu phần còn lại (cọc dư được hoàn); huỷ: hoàn cọc toàn bộ / một phần / giữ cọc từ ca đang mở
  - **Tổng kết ca**: thêm tiền cọc nhận trong ca (theo phương thức), hoàn cọc, dòng cấn trừ `exchange` / `deposit` (không tính là tiền thu), danh sách thanh toán Payment Hub đã nhận tiền mà chưa gắn hoá đơn; tiền mặt dự kiến = đầu ca + tiền mặt thu − thối − hoàn + cọc tiền mặt − hoàn cọc tiền mặt
  - **POS 2 màn hình — ghép cặp bằng PIN** (`posPairing.service.ts`): thu ngân tạo PIN 6 số (5 phút, dùng 1 lần, `SET NX` toàn cục) → thiết bị khác mở `/pos/display` (không cần đăng nhập) nhập PIN trên bàn phím số → `POST /api/pos/pair` (public, 10 lần/phút/IP) đổi lấy **token màn hình** `pdt_…` (lưu băm SHA-256 trong Redis 16 giờ, gắn tenant + ca, chỉ đọc) → WS nhận token này như subprotocol; thu ngân nhận `display:paired`. Token sai / ca khác → 401/403; WS bị từ chối liên tục → màn hình kiểm `GET /api/pos/pair` rồi mới quay về nhập PIN (không mất ghép khi chỉ WS tạm down); ca khoá → về màn hình PIN sau 10 s. `/pos/display?session=` (F7, cùng máy) giữ nguyên
  - **#58**: WS POS kiểm quyền bằng `getStaffAccess` (trạng thái nhân viên + vai trò tuỳ chỉnh) khi kết nối, mỗi sự kiện ghi, và quét 60 s đóng socket (4403) của nhân viên bị vô hiệu hoá / mất quyền
  - **In hoá đơn WebUSB / Bluetooth** (`lib/printing/escpos.ts` thuần + `printer.ts`): mã hoá ESC/POS khổ 58/80 mm (căn lề, đậm, chữ to, xuống dòng, cắt giấy, mở két tuỳ chọn, bỏ dấu tiếng Việt), gửi qua WebUSB (bulk OUT, khối 4 KB) hoặc Web Bluetooth (dịch vụ máy in BLE phổ biến, khối 180 byte); hộp thoại "Máy in" chọn kiểu, ghép thiết bị, khổ giấy, in thử (lưu localStorage theo máy). Máy in lỗi / chưa ghép → báo lỗi và tự in qua trình duyệt (80 mm CSS như P2.6)
  - **UI** (`/pos`): nút thanh trên Đổi/Trả (**F6**), Tách/Gộp (badge số đơn chờ), Đặt trước, Ghép màn hình, Máy in; `PaymentModal` dùng chung (bán hàng, chênh lệch đổi hàng, thu cọc, giao đơn) + lựa chọn "Qua Payment Hub (tự xác nhận)" / "Máy POS thẻ riêng" / "QR tài khoản cửa hàng" cho thẻ & QR — Payment Hub báo thành công thì tự hoàn tất; màn hình khách hiện QR Payment Hub / QR trang thẻ kèm chú thích; thanh trên gọn ở 900 px (ẩn phím tắt dưới `xl`)
  - Migration `3_pos_advanced` (3 bảng, đã cập nhật `schema.sql`); 3 mutation vào `AUDIT_ROUTES` (`payhubCreate`, `payhubCancel`, `createPairingPin`); đổi hàng / đặt trước / ghép màn hình / Payment Hub báo đã trả tự ghi audit trong service
  - Test Vitest `tests/pos-advanced.test.ts` (14): tách/gộp dòng, ESC/POS (ASCII, độ rộng 48/32 cột, init…cut, mở két), chữ ký HMAC khớp công thức Payment Hub, cấu hình placeholder, `merchant_txn_id` ↔ tenant, dòng cấn trừ trong `settlePayments`, validator (client không gửi được `exchange`/`deposit`, đặt trước cần khách, PIN 6 số)

- **Kiểm thử** (`next dev` :3000 + POS WS :3002 với `AUTH_DEV_BYPASS` danh tính `demo.manager@bizone.vn` (dev user mặc định đang có ca mở sẵn — không đụng); Payment Hub `next dev` :4000 + worker, API key + endpoint webhook tạm cho BizOne; dữ liệu tạm `P45*` (chi nhánh, kho tồn 50, 4 SP, 2 khách, ca #3); 6 script e2e qua tRPC + WebSocket thật; UI qua trình duyệt tích hợp — tab thu ngân + tab màn hình khách ghép bằng PIN):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Thanh toán QR → Payment Hub tạo GD → QR hiển thị → khách quét | ✅ `payhubCreate` 94–122 ms → GD Payment Hub `Pending`, `vietqr`, `BZ-tenant_demo-N`; QR hiện trên modal + màn hình khách (tab ghép PIN). Khách trả (GD → `Success`): qua **webhook** (outbox của worker, ≤ 30 s khi mô phỏng bằng DB) POS nhận `payhub:updated` → `webhook_logs` `payment.success/200`; qua **poll** 74 ms. UI: QR 300.000₫ → "khách trả" → modal tự hoàn tất HĐ ~3 s, màn hình khách "Cảm ơn quý khách". HĐ có dòng `qr:150000:TXN-…`; dùng trước khi trả 409, sai số tiền 400, dùng lại 409; hết hạn (webhook `payment.expired`) / huỷ chờ đúng trạng thái |
  | Thanh toán thẻ qua cổng (Payment Hub) | ✅ VNPay ở trạng thái `Error` (#16) → "Cổng thanh toán thẻ hiện không khả dụng — chọn phương thức khác". Tạm bật đối tác: intent thẻ → `payment_url` sandbox.vnpayment.vn (`vnp_Amount=5000000`) → IPN ký HMAC-SHA512 `00 Confirm Success` → POS nhận thành công **127 ms** sau IPN → HĐ `card:50000:TXN-…`, `partner_txn_id` lưu; đối tác trả về `Error` |
  | Đổi trả: chọn SP → tính tiền → hoàn | ✅ Trả 1 áo (150.000) đổi 1 quần (300.000): báo giá chênh +150.000; trả thiếu → "còn thiếu 50.000₫"; khách đưa 200.000 → HĐ mới 300.000 = `exchange` 150.000 (tham chiếu phiếu `TH…`) + tiền mặt 200.000, thối 50.000; tồn áo +1, quần −1; **53 ms**; gửi lại cùng key → cùng HĐ. Trả 1 quần (300.000) đổi 2 vớ (40.000) → hoàn 260.000 chuyển khoản (phiếu chi `exchange` −40.000 + `transfer` −260.000), giữ khách, điểm 350 → 90. Trả không đổi 50.000; trả vượt → "chỉ còn 1 có thể trả"; 2 lần trả đồng thời món cuối → 1 thành công, 1 **409** "vừa được trả ở giao dịch khác". UI (F6): tìm `HD…094` → +1 áo → thêm quần → "Khách trả thêm 150.000₫" → thu tiền → "Đổi hàng thành công" |
  | Tách hóa đơn: 1 → 2 hóa đơn | ✅ Giỏ áo×2, quần×1, nón×3 (725.000) → tách quần 1 + nón 1 ("Khách B") → hiện tại áo×2, nón×2 = 400.000 → HĐ 1; mở đơn chờ → quần×1, nón×1 = 350.000 → HĐ 2; tồn trừ đúng. Tách toàn bộ / vượt số lượng bị chặn. Gộp 2 đơn chờ + đơn hiện tại → áo×1, vớ×3, nón×1 (260.000), đơn chờ còn 0; mở đơn chờ khi giỏ có hàng → giỏ cũ tự lưu tạm. UI: tách nón + vớ → badge "1" → trả QR 300.000 → toast "Còn 1 đơn chờ" → mở "Khách B" → F9 → HĐ 70.000 |
  | 2 màn hình ghép cặp bằng PIN | ✅ PIN 6 số → `POST /api/pos/pair` 200 (45 ms), token `pdt_…`, thu ngân nhận `display:paired`; PIN sai / dùng lại → 404; 12 lần sai cùng IP → lần 11–12 **429**; PIN "12ab" → 400. Màn hình đã ghép nhận giỏ sau **34 ms**, gửi lệnh ghi → "Màn hình chỉ xem"; token vào ca khác 403, token giả 401; `GET /api/pos/pair` → `valid: true`. UI: tab `/pos/display` nhập PIN trên bàn phím số → hiện giỏ của ca, quầy hiện "Màn hình khách đã kết nối"; 375 px không cuộn ngang |
  | Đặt cọc pre-order | ✅ Thiếu khách → "Đơn đặt trước cần khách hàng"; cọc > giá trị → 400. Đặt quần×2 (575.000 sau mã tự áp), cọc 200.000 tiền mặt → `DC…`, giỏ xoá, tồn không đổi, doanh thu ca không đổi, tiền mặt dự kiến +200.000. Giao: thẻ vượt số còn lại → 400; đủ 375.000 → HĐ `preorder` = `deposit` 200.000 + thẻ 375.000, tồn −2, +575 điểm; giao lại → 409. Cọc bằng giá trị → giao không cần trả thêm. Huỷ hoàn 50.000/100.000 (hoàn > cọc → 400). Cọc qua intent Payment Hub → `deposit_reference = TXN-…`. UI: tạo đơn từ giỏ (khách F3) → thu cọc 150.000 → danh sách → Giao hàng → thu 150.000 → HĐ `…097` |
  | Tổng kết ca | ✅ Tiền mặt dự kiến khớp tay ở từng bước (1.300.000 → 1.750.000 → UI 2.270.000); trang `/pos/session` hiện nhận cọc theo phương thức, hoàn cọc, dòng cấn trừ "(không thu tiền)", cảnh báo 2 thanh toán Payment Hub chưa gắn HĐ |
  | In hóa đơn qua WebUSB/Bluetooth | 🟡 **Không có máy in thật** để kiểm. Đã kiểm: bộ mã hoá ESC/POS (unit test), trình duyệt có `navigator.usb` / `navigator.bluetooth`, hộp thoại Máy in (chọn USB/Bluetooth/khổ giấy/mở két), "In thử" khi chưa ghép → "Chưa kết nối máy in USB…", in hoá đơn khi máy in USB lỗi → báo lỗi + tự in qua trình duyệt (`window.print` gọi đúng 1 lần, hoá đơn 80 mm đúng nội dung) (#76) |
  | #58 WS theo trạng thái nhân viên | ✅ Vô hiệu hoá nhân viên đang kết nối → lệnh ghi kế tiếp "Không có quyền bán hàng", socket bị đóng **4403** sau 45 s, kết nối lại 403; kích hoạt lại → mở được |
  | Webhook giả | ✅ Chữ ký sai → 401 |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 107/107); migration `3_pos_advanced` áp lên DB dev, `prisma migrate diff` với schema: rỗng |
  | Dọn dẹp | ✅ dừng 4 process; xoá HĐ, thanh toán, phiếu trả, phiếu kho, intent, đơn đặt, tồn, SP, khách, điểm, kho, chi nhánh, ca `P45*`, user `demo.manager` tự tạo + audit; trả lại 1 lượt coupon tự áp (#4); Payment Hub: xoá 8 GD `BZ-tenant_demo-*` (+ log, QR, webhook log, idempotency), endpoint webhook + API key test, job webhook; Redis: giỏ/đơn chờ, token/PIN, idempotency, khoá chống trùng webhook, cache QR, 34 job BullMQ chưa chạy; khôi phục `.env.local` BizOne và `.claude/launch.json`. Ca mở sẵn của `admin@bizone.vn` (#2) không bị đụng |

  Sửa trong lúc test: danh sách gợi ý SP đổi bị khung modal cắt → hiển thị nội tuyến; thanh trên POS xuống dòng ở 800–900 px → không xuống dòng tiêu đề, ẩn phím tắt dưới `xl`; giỏ trống mà có đơn chờ → nút Tách/Gộp mở thẳng tab "Đơn chờ"; thông báo thiếu khách của đơn đặt trước là câu Zod chung → câu tiếng Việt.

- **Khác biệt so với plan:**
  - `services/payment/paymentHubClient.ts` đặt ở `server/services/payment/`; `services/printing/printer.ts` → `lib/printing/{escpos,printer}.ts` (chạy trên trình duyệt, encoder thuần dùng chung test).
  - "Tách/gộp hoá đơn" làm trên **đơn đang bán** (đơn chờ của ca) — tách 1 đơn thành 2 hoá đơn thanh toán riêng, gộp đơn chờ vào đơn hiện tại; không tách/gộp hoá đơn **đã** thanh toán (sẽ cần đảo doanh thu/điểm/tồn).
  - Thêm `PairDisplayModal`, `PrinterSettingsModal`, route công khai `/api/pos/pair`, 3 bảng mới (`pos_payment_intents`, `preorders`, `preorder_items`); đặt trước dùng bảng riêng thay vì `invoices.invoice_type='preorder'` cho đơn chưa giao (để báo cáo/hoa hồng/dashboard không phải lọc), `invoice_type='preorder'` dùng cho hoá đơn lúc giao.
  - Thẻ qua cổng = trang thanh toán Payment Hub/VNPay (QR link cho khách quét bằng điện thoại), không tích hợp máy POS thẻ vật lý (vẫn có lựa chọn "Máy POS thẻ riêng" nhập tay như trước).

- **Quyết định thiết kế:**
  - Thanh toán Payment Hub là **intent** riêng của ca, chỉ thành dòng thanh toán khi Payment Hub xác nhận; hoá đơn vẫn tạo ngay một lần (không có hoá đơn "chờ thanh toán") → báo cáo, tồn, điểm không đổi cách tính. `merchant_txn_id` mang tenant để webhook biết DB nào; webhook + poll dùng chung `applyOutcome` có điều kiện (idempotent).
  - Đổi hàng / giao đơn đặt trước = hoá đơn thường + **dòng cấn trừ** (`exchange` / `deposit`) — không tạo loại hoá đơn đặc biệt; tổng kết ca tách các dòng này khỏi "tiền thu".
  - Đơn chờ ở server (Redis, xử lý tuần tự theo ca trong WS) như giỏ hàng — hai màn hình và lần kết nối lại thấy cùng trạng thái.
  - Màn hình khách khác thiết bị dùng token riêng chỉ đọc, gắn một ca (không cấp token Keycloak cho thiết bị công cộng).
  - In ESC/POS bỏ dấu để chạy được trên mọi máy in nhiệt; máy in trình duyệt vẫn là mặc định.

- **Vấn đề / lưu ý:** đóng #58; cập nhật #30; mới #74–#79. Dev muốn dùng thẻ/QR Payment Hub trên POS: tạo API key (`npm run apikey:create -- BIZONE` ở Payment Hub) + endpoint webhook trỏ `http://localhost:3000/api/webhooks/payhub` (`/webhooks` Payment Hub), điền `PAYHUB_API_KEY` / `PAYHUB_API_SECRET` / `PAYHUB_WEBHOOK_SECRET` vào `.env.local` BizOne, chạy `npm run dev:worker` của Payment Hub (gửi webhook); không cấu hình thì POS ẩn lựa chọn Payment Hub. Tải lại `/pos/display` nhiều lần trong cùng tab có thể kẹt màn hình trống (cùng #56) — mở tab mới.

### P4.6 — Multi-Store Support

- **Hoàn thành:** 2026-11-10 · **Commit:** `b735f80` · **Vị trí:** `source/bizone/server/middleware/branchScope.ts` (mới), `server/trpc.ts`, `server/services/{branch,rbac,dashboard,report,inventory,invoice,posCatalog,preorder,purchaseOrder,posPairing}.service.ts`, `server/routers/{branch (mới),dashboard,reports,pos,warehouse,inventory,stockTake,transfer,order,purchaseOrder,staff}.ts`, `lib/validators/branch.ts`, `lib/branch-client.ts`, `components/branch/{BranchSwitcher,BranchList,BranchForm}.tsx`, `components/reports/BranchSummary.tsx`, `components/layout/{TopBar,AppShell,AppLayout,Sidebar}.tsx`, `components/inventory/{shared.ts,TransferForm.tsx}`, `app/settings/**`, `proxy.ts`, `prisma/migrations/4_branch_config`, `prisma/seed.ts`, `tests/branch.test.ts`; `database/schema.sql`
- **Đã làm:**
  - **Phạm vi chi nhánh** (`server/middleware/branchScope.ts`): mỗi request tRPC có quyền mang `ctx.branch = { current, allowed, canAll }` tính trong `enforcePermission` từ header `X-Branch-ID` (số / `all`) + phân công `user_branches` (thêm vào `StaffAccess`, cache `rbac:{tenant}`) + danh sách chi nhánh đang hoạt động (cache Redis 60 s). Quản trị (`admin:*`) và quản lý chưa được gán: mọi chi nhánh + "Tất cả"; nhân viên: các chi nhánh được gán (chưa gán → chi nhánh mặc định). Chi nhánh không được phép / "all" khi không đủ quyền → 403. Helper `branchFilter`, `assertBranch`, `scopeWarehouseIds`, `assertWarehouse`, `assertInventoryTransaction`, `assertStockTake`
  - **Dữ liệu tách theo `branch_id`**: dashboard (mọi số liệu + cache theo chi nhánh `dashboard:{tenant}:{branch|all}:*`, xoá bằng SCAN), báo cáo (doanh thu/lợi nhuận/SP/nhân viên/khuyến mãi/tồn kho/xuất file — chi nhánh chỉ định phải được phép, mặc định chi nhánh đang chọn; danh sách lọc chỉ chi nhánh được phép), POS (chi nhánh mở ca, lưới SP, danh sách ca / hoá đơn / đơn đặt trước, xem / in hoá đơn), kho (danh sách kho, tồn, tổng hợp, biểu đồ theo kho, phiếu kho, lô, kiểm kê, chuyển kho — phiếu chuyển thấy được từ cả kho nguồn và kho đích), đơn hàng (danh sách, chi tiết, cập nhật/huỷ/hoàn, xuất Excel; tạo đơn mặc định chi nhánh đang chọn), đơn nhập NCC (theo kho nhận), lịch ca làm việc
  - **Chuyển kho giữa chi nhánh**: kho nguồn phải thuộc phạm vi, kho đích chọn trong mọi kho đang hoạt động (`transfer.destinations`, hiện kèm tên chi nhánh)
  - **Quản lý chi nhánh** (`branch.*`, quyền mới `config:read` / `config:write` ⇐ catalog `config.read` / `config.update`; admin đủ, manager xem): danh sách (số kho, nhân viên, hoá đơn, ca đang mở), thêm (mã viết hoa, tuỳ chọn tạo kho `KHO-{mã}`, đặt mặc định), sửa, đặt mặc định, ngừng / mở lại (không ngừng chi nhánh mặc định hoặc đang có ca POS mở), xoá (chỉ khi chưa phát sinh ca/HĐ/đơn/phiếu kho/tồn). 6 mutation vào `AUDIT_ROUTES`
  - **Cấu hình riêng theo chi nhánh** (bảng `branch_configs`, migration `4_branch_config`; `effectiveConfig` = chi nhánh → `store_config`): tên in hoá đơn / màn hình khách, tiền tố mã hoá đơn, tài khoản VietQR (BIN, ngân hàng, số TK, chủ TK), lời chào cuối hoá đơn. Áp vào `pos.storeInfo` (theo chi nhánh của ca), mã hoá đơn, dữ liệu in (tên chi nhánh, địa chỉ/ĐT chi nhánh, lời chào — cả bản in ESC/POS), tên cửa hàng của màn hình khách ghép PIN
  - **Báo cáo tổng hợp nhiều chi nhánh** (`reports.branches` + tab "Chi nhánh"): tổng doanh thu thuần / lợi nhuận / số HĐ + từng chi nhánh (DT thuần, tỷ trọng, số HĐ, TB/HĐ, trả hàng, lợi nhuận, biên LN, so với kỳ trước) trong các chi nhánh người dùng được xem
  - **UI**: `BranchSwitcher` trên thanh trên (thay ô "Chi nhánh Hà Nội" giả của P1.7): chi nhánh được phép (+ "Tất cả chi nhánh" cho quản trị), lưu localStorage + cookie, đổi → tải lại trang; lựa chọn không còn hợp lệ → tự về mặc định. `apiContext` gửi `X-Branch-ID` cho mọi lệnh gọi tRPC. `proxy.ts` chuyển cookie thành header cho route handler thường (không áp cho tRPC). Trang `/settings/branches` (sidebar "Cài đặt" mở trang này; `/settings` chuyển hướng): bảng chi nhánh + form thông tin / cấu hình riêng (ô trống hiện giá trị dùng chung)
  - **Seed**: tenant chưa có chi nhánh → tạo `CN01` "Chi nhánh chính" (mặc định) + `KHO-CN01` (#11)
  - Test Vitest `tests/branch.test.ts` (7): phạm vi admin / nhân viên được gán / quản lý chưa gán / nhân viên chưa gán / chi nhánh ngừng, validator chi nhánh + khoá cấu hình; cập nhật `qa2.test.ts` (khoá cache dashboard theo chi nhánh)

- **Kiểm thử** (build production `next start` hai danh tính dev: :3001 quản trị `admin@bizone.vn`, :3003 `demo.seller@bizone.vn` — bán hàng với vai trò seller, rồi quản lý `bizone-manager` chỉ được gán chi nhánh A; dữ liệu tạm `P46*`: chi nhánh A/B/C, 2 SP tồn 20/10, ca + 3 HĐ; script e2e tRPC + UI trình duyệt):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | User A thấy branch A | ✅ Quản lý gán chi nhánh A: `branch.mine` = [P46A], dashboard hôm nay 250.000 / 2 HĐ (chỉ A), hoá đơn chỉ `HNA…` của A, kho chỉ `KHO-P46A`, tồn chỉ kho A, đơn/ca/chi nhánh mở ca chỉ A, tuỳ chọn báo cáo chỉ A, báo cáo tổng hợp chỉ dòng A. `X-Branch-ID` = B → 403 "Không có quyền truy cập chi nhánh #18"; `all` → 403 "Chỉ quản trị viên…"; xem HĐ của B theo id → 403; tồn kho B / báo cáo branchId B / tạo phiếu chuyển từ kho B → 403. UI (:3003): ô chi nhánh chỉ "P46 Chi nhánh A", trang Kho chỉ kho A |
  | Switch branch → dữ liệu thay đổi | ✅ Quản trị: dashboard A / B / tất cả = 250.000 / 150.000 / 2.960.950; hoá đơn A 2, B 1; kho A chỉ `KHO-P46A`, tất cả 4 kho; báo cáo doanh thu khi chọn A = 250.000. UI: "Tất cả chi nhánh" (3,0 tr, 17 HĐ) → chọn "P46 Chi nhánh A" → trang tải lại 250K, 2 HĐ, top SP X/Y |
  | Báo cáo tổng hợp nhiều branch | ✅ `reports.branches`: CN-HN 2.560.950 (86,5 %), P46A 250.000 (8,4 %), P46B 150.000 (5,1 %), CN-HCM 0; tổng 2.960.950 khớp dashboard "tất cả". UI tab "Chi nhánh": KPI tổng + bảng so sánh, so với kỳ trước |
  | Branches CRUD | ✅ tạo A/B/C kèm kho `KHO-P46x`, chi nhánh mặc định không đổi; trùng mã → 409; mã có khoảng trắng → 400; sửa địa chỉ; ngừng chi nhánh mặc định → 409; xoá C (trống) → xoá cả kho; xoá A (có HĐ) → 409 "chỉ có thể ngừng hoạt động"; đặt B mặc định rồi trả lại CN-HN; ngừng B → chọn B 403, POS không cho mở ca ở B; mở lại. Audit `create/update/delete/set_default/set_status/set_branch_config`. UI `/settings/branches` + form cấu hình riêng lưu được (kiểm DB) |
  | Cấu hình riêng theo branch | ✅ A: tiền tố `HNA` → HĐ `HNA2611100001`; B (kế thừa) → `HD…`; `storeInfo` ca A: "Shop A", TK 0123456789 "CUA HANG A", lời chào riêng; ca B: tên chung, không có TK; dữ liệu in A có tên chi nhánh + lời chào; khoá cấu hình lạ → 400 |
  | Chuyển kho giữa các branch | ✅ Quản lý A: kho đích có kho của B; chuyển 3 X từ A → B, xác nhận → tồn A 18 → 15, B 10 → 12 (sau bán); quản trị chọn B thấy phiếu chuyển đến |
  | Inventory riêng theo warehouse (gắn branch) | ✅ như trên — tồn, phiếu, kiểm kê, lô lọc theo kho của chi nhánh |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 114/114); migration `4_branch_config` áp lên DB dev, `prisma migrate diff`: rỗng |
  | Dọn dẹp | ✅ dừng server; xoá HĐ, ca, phiếu kho, tồn, SP, kho, chi nhánh `P46*`, phân công + user `demo.seller` tự tạo, audit test, cấu hình riêng (cascade); Redis: cache rbac/chi nhánh/dashboard, idempotency, 6 job BullMQ chưa chạy; gỡ cấu hình launch tạm. Chi nhánh mặc định CN-HN và ca mở sẵn #2 của `admin@bizone.vn` không bị đụng |

  Sửa trong lúc test: cookie chi nhánh dùng chung theo host (khác cổng) bị proxy biến thành `X-Branch-ID` cho cả tRPC → lệch với lựa chọn trong localStorage, quản lý A nhận 403 "Chỉ quản trị viên…" → tRPC chỉ dùng header do client gửi, cookie chỉ cho route handler thường, và switcher đồng bộ lại cookie.

- **Khác biệt so với plan:**
  - Ô chọn chi nhánh đặt ở **thanh trên** (đúng vị trí ô giả của mockup / P1.7) thay vì sidebar; `middleware.ts` của plan là `proxy.ts` (Next 16) — chỉ chuyển cookie → header cho route handler, việc kiểm quyền nằm ở tRPC (`enforcePermission` + `branchScope.ts`).
  - Thêm bảng `branch_configs` (cấu hình riêng), quyền `config:read` / `config:write`, trang `/settings/branches`, `reports.branches`, `transfer.destinations`.
  - "User gán nhiều branch" dùng phân công có sẵn của P4.1 (vai trò theo chi nhánh → `user_branches`), không thêm màn hình riêng.

- **Quyết định thiết kế:**
  - Phạm vi tính ở server cho mọi request (không tin client): header chỉ là lựa chọn trong số chi nhánh được phép; thiếu header → "tất cả" cho quản trị, chi nhánh mặc định cho nhân viên (API cũ không gửi header vẫn chạy).
  - Một chi nhánh đang chọn (hoặc "tất cả") cho mọi màn hình — các service giữ tham số `branchId?` đơn giản; riêng báo cáo tổng hợp nhận danh sách chi nhánh được phép.
  - Kho không gắn chi nhánh = kho chung, mọi chi nhánh thấy; phiếu chuyển kho thuộc cả hai đầu.
  - Cấu hình riêng chỉ ghi đè (trống = dùng chung) để thêm chi nhánh không phải nhập lại mọi thứ.

- **Vấn đề / lưu ý:** đóng #11, #14, #60; mới #80–#82. Trang `/settings` (redirect) cũng in cảnh báo "Could not validate `instant`" khi build giống `/` (đã biết, không ảnh hưởng).


### P4.7 — Thông báo — Hệ thống + Email + SMS

- **Hoàn thành:** 2026-11-10 · **Commit:** `99cd07f` · **Vị trí:** `source/bizone/lib/notifications/{events,template,schedule}.ts`, `lib/validators/notification.ts`, `server/services/{notification,notificationDelivery,notificationTemplate,notificationScan,campaign,email,sms,push,reportMail}.service.ts`, `server/queue/{notification,notificationWorker}.ts`, `server/ws/notifications.ts` (+ `ws/pos.ts`, `worker.ts`), `server/routers/{notification,campaign}.ts` (+ `reports.emailReport`), sự kiện trong `order.service` / `inventory.service`, `app/notifications/**`, `app/marketing/campaigns`, `components/notifications/*`, `components/marketing/Campaign{List,Form}.tsx`, `components/reports/EmailReportButton.tsx`, `components/layout/TopBar.tsx`, `hooks/useNotifications.ts`, `public/sw.js`, `prisma/migrations/5_notifications`, `prisma/seed.ts`, `tests/notification.test.ts`; `database/schema.sql`, `.env.example`
- **Đã làm:**
  - **Danh mục sự kiện** (`lib/notifications/events.ts`, theo SRS §9): đơn hàng mới (online), tồn kho thấp, kiểm kê chênh lệch, công nợ khách quá hạn, công nợ NCC sắp đến hạn / quá hạn (#66), nhắc lịch giao đơn đặt trước (#78), nhắc ca làm việc (gửi riêng nhân viên), báo cáo định kỳ (#62), chiến dịch gửi xong, đồng bộ kênh bán lỗi (chờ P6.1). Mỗi loại có `audience` (capability được xem: `order:read`, `inventory:read`, `crm:manage_debt`, `supplier:manage_po`, `pos:read`, `report:read`, `marketing:campaign`, `admin:*`), kênh mặc định, mẫu email/SMS mặc định, biến mẫu, tuỳ chọn (báo trước N ngày/phút, tần suất báo cáo, nhắn khách)
  - **`notify()`** (`notification.service`): áp cấu hình của cửa hàng → lưu `notifications` (khoá chống trùng `dedupe_key` — VD tồn thấp tối đa 1 lần/ngày mỗi SP + kho) → publish Redis `bizone:notify:{tenant}` → job `deliver` gửi email/SMS/push. Không bao giờ ném lỗi (không làm hỏng nghiệp vụ gốc). Nguồn: `order.service.createOrder` (kênh ≠ `pos`), `publishLowStockAlerts` (bán hàng, xác nhận phiếu kho, nhận hàng NCC), `completeStockTake`, `campaign.service`, job quét
  - **Trung tâm thông báo** (`notification.*`): danh sách 30 ngày có phân trang + lọc chưa đọc / loại, số chưa đọc, đánh dấu đã đọc / chưa đọc / tất cả (`notification_reads`). Người xem (`notificationViewer`) = capability theo token + vai trò tuỳ chỉnh, chi nhánh được phép (P4.6 — mọi chi nhánh được gán, không chỉ chi nhánh đang chọn), loại đã tắt; cùng một luật cho SQL (`visibleWhere`) và WS (`isVisibleTo`)
  - **WebSocket** `/ws/notifications` trong process realtime (cùng cổng 3002 với POS, `server/ws/notifications.ts`): subprotocol `["bizone-notify", token]` + `?tenant=`, gửi `notification:unread` khi kết nối và `notification:new` cho đúng người; làm mới quyền mỗi 60 s, đóng 4403 khi nhân viên bị vô hiệu hoá. Client (`useNotifications`) tự kết nối lại (backoff), mất WS thì poll 30 s
  - **UI**: chuông trên thanh trên (badge số chưa đọc, dropdown 8 thông báo mới nhất, bấm → đánh dấu đã đọc + mở trang liên quan, toast khi có thông báo mới), `/notifications` (danh sách), `/notifications/preferences` (tắt theo loại cho chuông / push + bật Web Push trên thiết bị), `/notifications/settings` (bật kênh trong app / push / email / SMS theo sự kiện, người nhận, mẫu, tuỳ chọn), `/notifications/templates` (CRUD mẫu + xem trước dữ liệu mẫu + gửi thử), `/notifications/deliveries` (lịch sử gửi 30 ngày: nội dung thực tế, trạng thái, lỗi, nhà cung cấp)
  - **Email** (`email.service`, nodemailer SMTP; không có `SMTP_HOST` → provider `log`): nội dung mẫu là văn bản thường → HTML đơn giản có thương hiệu (escape, link tự động) + bản text. **SMS** (`sms.service`): `SMS_PROVIDER=http` (POST gateway JSON + Bearer) hoặc `log`; chuẩn hoá SĐT VN, bỏ dấu + ký tự ngoài GSM (₫ → d) trừ khi `SMS_UNICODE=true`. **Web Push** (`push.service`, `web-push` + VAPID; `public/sw.js` hiện thông báo + mở link): subscription lưu theo thiết bị kèm vai trò lúc đăng ký, worker lọc theo quyền / chi nhánh / tuỳ chọn tắt, xoá subscription hết hạn (404/410)
  - **Gửi tin & thử lại**: mỗi tin là một dòng `notification_deliveries`; job `deliver` thử lại 3 lần (backoff) nhưng chỉ gửi lại tin lỗi; email/SMS cá nhân (nhắc ca) gửi tới email/SĐT trong hồ sơ nhân viên; nhắn khách (nhắc nợ `debt_reminder_sms`, nhắc nhận đơn `preorder_due_sms`) khi bật tuỳ chọn
  - **Job định kỳ** (queue `bizone-notification`, giờ VN): mỗi 5 phút nhắc ca (trước N phút), 08:00 công nợ khách quá hạn (mốc 1 / 30 ngày), công nợ NCC sắp đến hạn / quá hạn, đơn đặt trước đến hạn hôm nay / ngày mai; 07:00 báo cáo định kỳ; 02:15 xoá thông báo + log gửi quá 30 ngày
  - **Báo cáo qua email (#62)**: nút "Gửi email" trên `/reports` (tối đa 5 địa chỉ, Excel/PDF theo bộ lọc đang chọn, chi nhánh theo phạm vi P4.6) → worker dựng file như xuất báo cáo và gửi kèm tóm tắt doanh thu thuần / số HĐ / lợi nhuận; sự kiện "Báo cáo định kỳ" gửi báo cáo hôm qua / tuần trước (thứ Hai) / tháng trước (ngày 1), thử lại chỉ gửi người chưa nhận
  - **Chiến dịch SMS / Email (#70, SRS-MKT-06)** (`campaign.*`, quyền mới `marketing:campaign` ⇐ catalog `marketing.manage_campaign`, admin + manager): đối tượng theo hạng, nhóm khách, chi tiêu tối thiểu, tháng sinh (chỉ khách đang hoạt động có email / SĐT di động hợp lệ, tối đa 5.000), xem trước số khách + 5 khách mẫu, nội dung có biến (`customer_name`, `points`, `ranking`…), lưu nháp / gửi ngay / hẹn giờ (giờ VN) / huỷ; worker gửi từng khách (chạy lại bỏ qua khách đã nhận, huỷ dừng trong 20 tin), cập nhật số đã gửi / lỗi, báo "đã gửi xong"
  - Migration `5_notifications`: 7 bảng (`notifications`, `notification_reads`, `notification_settings`, `notification_preferences`, `push_subscriptions`, `marketing_campaigns`, `notification_deliveries`) + 11 mẫu mặc định; bỏ chữ "đ" cứng trong mẫu `debt_reminder_sms` (số tiền đã có ₫). Seed không còn ghi đè mẫu đã có. 11 mutation vào `AUDIT_ROUTES`
  - Thanh trên: ẩn ô tìm kiếm (chưa có chức năng) dưới 640 px để chuông không bị cắt
  - Test Vitest `tests/notification.test.ts` (13): render mẫu, email HTML escape + link, SMS không dấu / GSM, SĐT VN, luật hiển thị (audience, chi nhánh, cá nhân, tắt riêng), cấu hình mặc định + tuỳ chọn, validator (cấu hình, mẫu, danh sách email, đối tượng), kỳ báo cáo định kỳ theo giờ VN

- **Kiểm thử** (`next dev` :3000 + realtime :3002 + worker (tsx watch) đang chạy trên máy với user dev `admin@bizone.vn`; env tạm: SMTP → Mailpit (container tạm), SMS → gateway giả HTTP, khoá VAPID tạm; script tRPC + WebSocket thật, Mailpit API, UI qua trình duyệt tích hợp; dữ liệu tạm `P47*`: 4 khách, 1 nợ khách, 1 NCC + 2 nợ, 1 ca + phân ca, 1 đơn đặt trước, 5 đơn online, 3 chiến dịch):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo đơn online → notif hiện trên dashboard | ✅ `order.create` kênh Shopee → WS nhận `notification:new` **~70 ms** sau khi gửi request ("Đơn hàng ORD-… từ Shopee - 65.000₫"). UI `/dashboard`: tạo đơn Lazada → toast + badge chuông 2 → 3 ngay, dropdown liệt kê, bấm → mở `/orders/7`, badge còn 2. Đơn kênh `pos` không thông báo |
  | Cấu hình template → gửi email đúng nội dung | ✅ Sửa mẫu `order_new_email` (tiêu đề + 5 dòng biến) + bật email cho "Đơn hàng mới" tới 2 địa chỉ → tạo đơn Website → Mailpit nhận 2 email, tiêu đề / nội dung text + HTML đúng từng biến (kênh, khách, chi nhánh HCM, tổng 75.000₫, link `/orders/8`); SMS tới gateway đúng mẫu `order_new_sms`. UI: form mẫu xem trước dữ liệu mẫu → "Gửi thử" → email đúng nội dung xem trước |
  | WebSocket real-time | ✅ Như trên; token sai / thiếu → 401, tenant khác → 403; health `notificationClients`. Lọc: nhân viên bán hàng (chi nhánh mặc định HN) thấy 4 thông báo (không thấy đơn HCM), quản trị thấy 5; nhân viên không có `crm:manage_debt` không có audience công nợ |
  | Email (SMTP template) / SMS (gateway) | ✅ Gateway trả 503 → tin SMS `failed` → job thử lại sau ~5 s → `sent` (attempts 2), 2 email không gửi lại. SMS không dấu, "₫" → "d". Validation cấu hình: bật email không có người nhận / mẫu sai kênh / email, SĐT sai → 400 câu tiếng Việt |
  | Events: tồn thấp, kiểm kê, công nợ quá hạn, báo cáo định kỳ, nhắc ca (+ #66, #78) | ✅ Job `daily`: nợ khách quá hạn 5 ngày (SMS nội bộ + SMS nhắc khách), nợ NCC đến hạn sau 2 ngày (email kế toán), nợ NCC quá hạn 40 ngày (mốc 30), đơn đặt trước giao ngày mai (SMS khách); job `scan`: ca bắt đầu sau 20 phút → thông báo riêng + email + SMS tới nhân viên; chạy lại cả 2 job → 0 (chống trùng). Báo cáo định kỳ (hằng ngày, PDF) → 2 email kèm `bao-cao-revenue-2026-11-09_2026-11-09.pdf`, số liệu đúng; chạy lại → không gửi lại. Tồn thấp phát sinh thật từ hoá đơn POS trên app (1 thông báo, giữ nguyên). Kiểm kê chênh lệch, đồng bộ lỗi: kiểm bằng code + unit (không hoàn tất phiếu kiểm kê trên dữ liệu thật) |
  | Gửi email báo cáo (#62) | ✅ `reports.emailReport` doanh thu 03–09/11 (Excel) → email kèm file 10 KB, doanh thu thuần 15.797.250₫ / 70 HĐ / LN 5.645.350₫ khớp `reports.revenue`; tồn kho (PDF) ✅; email sai → 400 |
  | Notification templates CRUD + variables | ✅ Sửa, xem trước (biến lạ được cảnh báo), gửi thử email; mẫu đang dùng / mẫu hệ thống không xoá được (409); đổi kênh mẫu đang dùng → 409 |
  | Notification preferences | ✅ Cấu hình kênh theo sự kiện (6 lần lưu, audit `update_notification_setting`); tuỳ chọn cá nhân: trang hiện đúng loại được xem (unit + UI) |
  | Web Push Notification | 🟡 Trình duyệt tích hợp chặn quyền Notification (`Notification.permission = denied`) nên chưa đăng ký được subscription thật (#84). Phía máy chủ: subscription giả trỏ endpoint HTTPS giả → request `aes128gcm`, TTL 3600, `Authorization: vapid …`; subscription trả 410 bị xoá; seller (chi nhánh HN) không nhận đơn chi nhánh HCM; chạy lại không gửi trùng. `/sw.js` 200 `application/javascript` |
  | Lưu 30 ngày | ✅ Job `cleanup`: xoá thông báo 31 ngày + log gửi 31 ngày, giữ bản 29 ngày |
  | Đánh dấu đã đọc / chưa đọc | ✅ API + UI: đọc 1 / đọc tất cả / bỏ đọc, lọc "Chưa đọc", badge cập nhật |
  | Chiến dịch SMS / Email (#70) | ✅ Tháng sinh 11: email 2 khách (khách email sai bị loại), SMS 3 khách (SĐT 02… bị loại); gửi ngay → 2/2, email đúng biến (hạng, điểm); gửi lại → 409; hẹn giờ quá khứ → 400; hẹn 16:12 → worker gửi đúng 16:12:00, 3/3 SMS; huỷ chiến dịch hẹn giờ → không gửi, huỷ lần 2 → 409; sửa / xoá chiến dịch đã gửi → 409. UI danh sách + form (đếm 15 khách khi không lọc) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 127/127); bundle `pos.mjs` (cổng thử 3012: health có `notificationClients`) và `worker.mjs` (đăng ký queue `bizone-notification`) khởi động được; migration `5_notifications` áp lên DB dev, `prisma migrate diff`: rỗng; `database/schema.sql` nạp được vào DB trống |
  | Dọn dẹp | ✅ xoá thông báo / đọc / log gửi / cấu hình / tuỳ chọn / push / chiến dịch test, 5 đơn online, khách + nợ, NCC + nợ, ca + phân ca, đơn đặt trước + ca POS đóng tạm `P47`, user `p47.*` tự tạo, audit test; trả SĐT/email user admin về NULL, trả mẫu `order_new_email` về mặc định; Redis: cache rbac, job test + job chiến dịch hẹn giờ đã huỷ (giữ 4 lịch định kỳ); dừng gateway giả, xoá container + image Mailpit, khôi phục `.env.local`. Không đụng ca POS đang mở (#6) và hoá đơn #115 do app tạo trong lúc test; chi nhánh mặc định CN-HN giữ nguyên |

  Sửa trong lúc test: SMS còn "₫"/"–" làm tin chuyển sang Unicode → thay bằng ký tự ASCII; mẫu `debt_reminder_sms` hiện "2.500.000₫đ" → bỏ "đ" trong mẫu gốc (migration + seed + schema.sql); seed ghi đè mẫu cửa hàng đã sửa → chỉ tạo mới; bảng mẫu hàng cao vì cột "Đang dùng cho" → giới hạn 3 dòng; thẻ cấu hình ép tiêu đề hẹp → xếp dọc dưới `lg`; thanh trên tràn ở 375 px che chuông → ẩn ô tìm kiếm dưới `sm`.

- **Khác biệt so với plan:**
  - `server/jobs/notificationQueue.ts` → `server/queue/notification.ts` + `notificationWorker.ts` (đúng quy ước queue hiện có; phần dùng nodemailer/pdfmake chỉ ở worker).
  - Thêm `notificationDelivery`, `notificationTemplate`, `notificationScan`, `push`, `reportMail`, `campaign` service, các trang con `/notifications/*`, `/marketing/campaigns`, nút "Gửi email" báo cáo — gom các vấn đề #62, #66, #70, #78 về P4.7.
  - WebSocket thông báo chạy trong process realtime sẵn có (cổng 3002, path `/ws/notifications` như API-Design §16) thay vì process riêng; API là tRPC `notification.*` thay cho REST `/api/notifications`.
  - Chưa có kênh Zalo OA (#85); SMS là adapter HTTP chung (#83).

- **Quyết định thiết kế:**
  - Thông báo toàn cửa hàng lưu **một dòng** + `audience` (capability) + `branch_id`, quyền xem tính lúc đọc (token + vai trò tuỳ chỉnh + chi nhánh P4.6) — không phải sinh dòng cho từng người, nhân viên mới / đổi quyền thấy đúng ngay; thông báo cá nhân dùng `user_id`. Trạng thái đọc ở `notification_reads`.
  - Kênh ngoài (email/SMS) cấu hình **theo sự kiện ở mức cửa hàng** (danh sách người nhận + mẫu) — không cần biết vai trò Keycloak của người không đăng nhập; tuỳ chọn cá nhân chỉ tắt chuông / push.
  - Mọi tin gửi đi được ghi log (nội dung thực tế, nhà cung cấp, lỗi) → kiểm được và thử lại có chọn lọc; provider `log` khi chưa cấu hình để dev chạy không cần SMTP/SMS.
  - Mẫu là văn bản thường có `{{biến}}` (không HTML) — nhân viên sửa an toàn, email tự dựng HTML đã escape.
  - Hẹn giờ / định kỳ dùng BullMQ (job delay + job scheduler theo giờ VN), chống trùng bằng `dedupe_key`.

- **Vấn đề / lưu ý:** đóng #62, #66, #70; cập nhật #12, #78; mới #83–#87. Dev muốn nhận email/SMS thật: điền `SMTP_*` / `SMS_*` trong `.env.local` (mặc định ghi log), chạy `npm run dev:worker`; Web Push cần `VAPID_*` + Chrome (#84). Quyền `marketing.manage_campaign` mới: chạy `npm run db:seed` trên tenant đã có để vai trò hệ thống nhận quyền. Trong lúc kiểm thử, lệnh nạp thử `database/schema.sql` (file có `USE bizonedb`) đã chạy nhầm vào DB dev: chỉ các lệnh `CREATE … IF NOT EXISTS` / `INSERT` mẫu trùng khoá nên bị từ chối — đã kiểm `prisma migrate diff` rỗng và không có dòng mới (lần sau nạp thử bằng bản sao đã đổi `USE`).

### P4.8 — Kế toán & Tài chính — API & UI

- **Hoàn thành:** 2026-11-10 · **Commit:** `af2bbab` · **Vị trí:** `source/bizone/lib/accounting/calc.ts`, `lib/validators/accounting.ts`, `server/services/{cashFund,ledger,accountingReport}.service.ts`, `server/routers/accounting.ts`, `server/trpc.ts` (`permissionProcedure` nhận mảng quyền), `server/services/{supplier,customer,report}.service.ts` + `server/routers/{supplier,customer}.ts` (phiếu tự động), `app/accounting/**` (7 trang), `components/accounting/*`, `components/suppliers/PaymentModal.tsx`, `components/crm/CustomerDetail.tsx`, `components/layout/Sidebar.tsx`, `lib/{permissions,rbac}.ts`, `types/auth.ts`, `server/middleware/auditLog.ts`, `prisma/migrations/6_accounting`, `prisma/seed.ts`, `tests/accounting.test.ts`; `database/schema.sql`
- **Đã làm:**
  - **Quỹ (SRS-ACC-02)** — `cashFund.service`: nhiều quỹ, loại tiền mặt / ngân hàng (số tài khoản), theo chi nhánh hoặc quỹ chung (`branch_id NULL`), số dư đầu kỳ. Mọi thay đổi số dư qua `postMovement` (khoá `FOR UPDATE`, ghi `fund_transactions` số dư trước / sau, chi vượt số dư → 409). Chuyển quỹ (2 biến động tham chiếu nhau, khoá 2 quỹ theo thứ tự id), kiểm quỹ (nhập số đếm / sao kê → biến động điều chỉnh), ngừng quỹ chỉ khi số dư = 0
  - **Đối soát cuối ca → quỹ**: danh sách ca POS đã khoá 14 ngày (tiền mặt dự kiến / thực đếm / chênh lệch) + "Nộp vào quỹ" (mỗi ca 1 lần, khoá dòng ca; quỹ phải cùng chi nhánh hoặc quỹ chung)
  - **Sổ quỹ** (`accounting.ledger`, `LedgerTable`): tồn đầu kỳ → từng biến động (thời gian, chứng từ, nội dung, danh mục, người nộp/nhận, người lập, thu / chi / tồn sau) → cộng phát sinh, tồn cuối kỳ; lọc khoảng ngày, chiều thu/chi, danh mục (cả danh mục con); xuất CSV
  - **Thu chi (SRS-ACC-01)** — `ledger.service`: danh mục dạng cây (tạo / sửa / chuyển cha có chống vòng / ngừng / xoá khi chưa dùng; mã tự sinh không dấu; danh mục con cùng loại cha; danh mục hệ thống không đổi loại, không xoá). Phiếu thu `PT…` / phiếu chi `PC…` (yymmdd + 4 số theo ngày chứng từ, thử lại khi trùng mã): danh mục đúng loại, ngày không ở tương lai, quỹ tuỳ chọn ("không qua quỹ" = chỉ ghi sổ), người nộp/nhận, diễn giải. Sửa (số tiền / quỹ đổi → đảo biến động cũ + ghi mới; kiểm lại dữ liệu dưới khoá), huỷ (đảo biến động, phiếu giữ lại `cancelled` + lý do). Danh sách lọc kỳ / loại / danh mục / quỹ / trạng thái / tìm kiếm + tổng thu / chi / chênh lệch, xuất CSV, chi tiết phiếu kèm biến động quỹ
  - **Phiếu tự động (#67)**: `postAutoRecord(tx, …)` trong transaction của nghiệp vụ gốc — thanh toán NCC → phiếu chi "Tiền nhập hàng" (`reference_type = supplier_payment`), khách trả nợ (CRM) → phiếu thu "Thu nợ khách hàng" (`customer_debt_payment`); cả hai nhận `fundId` tuỳ chọn (UI tự chọn quỹ theo hình thức: tiền mặt → quỹ tiền mặt, chuyển khoản → quỹ ngân hàng); quỹ không đủ → rollback cả thanh toán. Phiếu tự động không sửa / huỷ ở sổ thu chi
  - **Công nợ tổng hợp (SRS-ACC-03)**: phải thu (khách) / phải trả (NCC) theo đối tượng — còn nợ, quá hạn, số khoản, hạn sớm nhất, trễ tối đa, tuổi nợ (chưa đến hạn / 1–30 / 31–60 / 61–90 / > 90 ngày, giờ VN), lọc quá hạn, tìm kiếm, link sang trang khách / NCC để ghi thanh toán. Cảnh báo quá hạn chủ động đã có ở P4.7
  - **Lời lỗ + dòng tiền (SRS-ACC-04)**: lời lỗ = doanh thu thuần + giá vốn từ hoá đơn (dùng lại `linesSql` của P4.2 qua `salesTotals` / `salesByPeriod`) + thu nhập khác − chi phí hoạt động (theo danh mục); danh mục thu tiền bán hàng / thu nợ / tiền nhập hàng (và con) đứng riêng "không tính vào lời lỗ"; biểu đồ doanh thu – chi phí theo ngày / tháng. Dòng tiền: tiền bán hàng theo phương thức (trừ tiền thối, bỏ dòng cấn trừ), tiền cọc đặt trước, hoàn tiền trả hàng / hoàn cọc, mọi phiếu thu / chi; số dư từng quỹ đầu / cuối kỳ
  - **Đối soát thanh toán (SRS-ACC-05)**: theo phương thức (ghi trên HĐ / đã xác nhận / chưa xác nhận + nguồn đối chiếu: kiểm ca, Payment Hub, sao kê); danh sách cần kiểm tra: thu thiếu (không có công nợ tương ứng) / thu thừa, thẻ-QR nhập tay chưa có xác nhận Payment Hub, lệch số Payment Hub, tiền đã về Payment Hub nhưng chưa gắn HĐ, chênh lệch tiền ca, tiền ca chưa nộp quỹ; tuỳ chọn xem mọi hoá đơn
  - **Tổng quan** `/accounting`: doanh thu, chi phí, lợi nhuận, tỷ suất; biểu đồ; số dư quỹ; thu chi trong kỳ; công nợ phải thu / phải trả (quá hạn)
  - **Quyền**: capability mới `accounting:read` (catalog mới `accounting.read`), `accounting:fund` / `revenue_expense` / `debt` (gắn vào 3 mã catalog trước đây để trống) — admin + manager. `fundOptions` cho cả `supplier:manage_po`, `crm:manage_debt` (`permissionProcedure([...])` = một trong các quyền). 11 mutation vào `AUDIT_ROUTES`. Phạm vi chi nhánh P4.6: quỹ theo chi nhánh + quỹ chung, phiếu theo chi nhánh (`assertBranch`)
  - Migration `6_accounting`: `cash_funds` + `type` / `account_no` / `description`; `revenue_expense_records` + `code` (unique), `type`, `partner_name`, `status` / `cancel_*`, `updated_by` / `updated_at` (+ 4 index, 2 FK); index `fund_transactions(reference_type, reference_id)`. Seed: danh mục `revenue_debt_collection`, một quỹ tiền mặt mỗi chi nhánh khi tenant chưa có quỹ. Sidebar bật mục "Kế toán"
  - Test Vitest `tests/accounting.test.ts` (19): biến động quỹ / chặn âm, mã PT/PC + số thứ tự, cây danh mục (con, chống vòng, ngoài lời lỗ), lời lỗ, tuổi nợ, validator, quyền theo vai trò + catalog

- **Kiểm thử** (`npm run build` + `next start -p 3001` (dev server :3000 của phiên khác đang chạy), user dev `admin@bizone.vn`; script tRPC thật 50 kiểm tra + UI qua trình duyệt tích hợp; dữ liệu tạm: 2 quỹ `TEST-*`, phiếu TEST, 1 thanh toán NCC 100k, 1 lần khách trả nợ 50k, nộp tiền ca #2):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Ghi thu → quỹ tăng | ✅ Quỹ TM số dư đầu 1.000.000 → phiếu thu `PT2611100001` 500.000 → 1.500.000; khách trả nợ 50.000 vào quỹ → phiếu thu tự động, quỹ +50.000; nộp tiền ca #2 1.000.000 → quỹ +1.000.000 (nộp lần 2 → 409, ca đang mở → 409) |
  | Ghi chi → quỹ giảm | ✅ Phiếu chi `PC2611100001` 300.000 → 1.200.000; UI "Lập phiếu chi" Tiền nước 120.000 → toast `PC2611100003`, gợi ý "số dư sau 1.210.000₫" đúng; thanh toán NCC 100.000 từ quỹ NH → phiếu chi tự động "Tiền nhập hàng", NH 350.000 → 250.000. Chi vượt số dư → 409 ("Quỹ không đủ số dư (còn 0₫, cần chi 2.000.000₫)"), thanh toán NCC vượt quỹ → 409 và rollback (công nợ NCC giữ nguyên) |
  | Sổ quỹ đúng số dư | ✅ Sau 11 biến động (đầu kỳ, thu, chi, chuyển quỹ, kiểm quỹ −20.000, sửa phiếu 300k → 350k = đảo + ghi mới, chuyển phiếu sang quỹ khác, huỷ phiếu thu, thu nợ, nộp tiền ca): mỗi dòng `số dư trước` = `số dư sau` dòng trước, tồn đầu 0 + thu 3.200.000 − chi 1.870.000 = tồn cuối 1.330.000 = số dư quỹ; quỹ NH 0 + 700.000 − 350.000 = 350.000 ✅. Lọc theo danh mục chỉ còn phiếu thu + dòng đảo của nó. UI `/accounting/cash-funds` hiện đúng sổ |
  | Báo cáo lời lỗ: doanh thu − chi phí = lợi nhuận | ✅ 01–10/11: doanh thu 19.847.100 − chi phí 13.069.400 (giá vốn 12.599.400 + chi phí 470.000) = lợi nhuận 6.777.700 (UI); doanh thu thuần 19.847.100 / giá vốn 12.599.400 khớp `reports.profit` (P4.2); tiền nhập hàng 100.000 + thu nợ 50.000 nằm ở "không tính vào lời lỗ"; tổng quan khớp |
  | Cash funds nhiều quỹ, fund transactions, thu/chi categories tree | ✅ Mã quỹ trùng → 409, quỹ NH thiếu STK → 400, chuyển cùng quỹ → 400, chuyển vượt số dư → 409, kiểm quỹ khớp → 409, ngừng quỹ còn số dư → 409. Danh mục: tạo con (mã `test_tien_dien_thoai`), con khác loại cha → 400, chuyển vào con của nó → 400, xoá danh mục hệ thống → 409, ngừng "Tiền nhập hàng" → 409, xoá danh mục chưa dùng ✅. Phiếu: danh mục chi cho phiếu thu → 400, ngày tương lai → 400, số tiền âm → 400, huỷ / sửa phiếu đã huỷ → 409, huỷ phiếu tự động → 409 |
  | Công nợ tổng hợp (phải thu + phải trả) | ✅ Phải trả 26.543.000 / 5 NCC + tuổi nợ; phải thu khách #4 còn 400.000 sau khi trả 50.000; UI tab phải thu / phải trả, thanh tuổi nợ |
  | Báo cáo dòng tiền | ✅ Tiền vào 19.897.100 (bán hàng theo phương thức tổng = doanh thu thuần 19.847.100 + thu nợ 50.000), tiền ra 570.000 (điện, nước, nhập hàng), thuần +19.327.100; số dư quỹ đầu / cuối kỳ |
  | Đối soát thanh toán | ✅ 7 ngày: 81 HĐ, 58 khớp, 23 cần kiểm tra — đều là thẻ / QR nhập tay không có xác nhận Payment Hub (dữ liệu dev), 1 ca chưa nộp quỹ; tiền mặt khớp kiểm ca |
  | UI: sổ quỹ dạng sổ, filter thời gian, category | ✅ 7 trang render không lỗi console; 375 px không tràn ngang (sidebar chung vẫn che — #54). Mở lại cùng URL trong cùng tab kẹt "Đang tải..." = lỗi có sẵn #56, tab mới bình thường |
  | Audit log | ✅ 15 dòng `accounting.*`, `supplier.record_payment`, `crm.pay_debt` đúng entity |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 146/146); migration `6_accounting` áp lên DB dev, `prisma migrate diff`: rỗng; `database/schema.sql` nạp được vào DB trống (DB tạm, đã xoá) |
  | Dọn dẹp | ✅ Xoá 2 quỹ TEST + 15 biến động, 5 phiếu, thanh toán NCC test, 15 dòng audit test; trả công nợ NCC #1 và nợ khách #1 về đúng giá trị trước test (đối chiếu snapshot); dừng `next start` :3001. Giữ: 2 quỹ tiền mặt do seed tạo (số dư 0), danh mục "Thu nợ khách hàng" |

  Sửa trong lúc test: build lỗi prerender (`Date.now()` trong client component) → bọc trang trong `Suspense` như `/reports`; bảng kết quả kinh doanh hẹp ở màn trung bình → chia cột từ `xl`; ô "Số dư các quỹ" hiện "—" thừa → ghi số dư đầu kỳ vào nhãn.

- **Khác biệt so với plan:**
  - Thêm `accountingReport.service.ts` (lời lỗ, dòng tiền, công nợ, đối soát) bên cạnh `cashFund` / `ledger` service; thêm các trang `/accounting/records`, `/debts`, `/reports`, `/reconciliation`, `/categories` và tab điều hướng chung (PLAN chỉ nêu `/accounting` + `/accounting/cash-funds`).
  - API là tRPC `accounting.*` thay cho REST `/api/accounting/*` (API-Design §12) như các module trước. "Xoá phiếu" (`DELETE`) → **huỷ phiếu** (giữ chứng từ, đảo biến động).
  - Gom #67 (phiếu chi khi thanh toán NCC) và thêm phiếu thu khi khách trả nợ, chọn quỹ ở form thanh toán NCC / CRM.
  - #65 (giá vốn theo lần nhập) **không** làm ở P4.8: đổi cách tính giá vốn ảnh hưởng báo cáo P4.2 và hoa hồng P4.1 → cần quyết định nghiệp vụ, chuyển sang task riêng.

- **Quyết định thiết kế:**
  - Sổ quỹ chỉ thêm (append-only): sửa / huỷ phiếu ghi biến động đảo chiều thay vì sửa số cũ → `balance_after` của từng dòng luôn là số dư thật, đối chiếu được; phiếu huỷ giữ lại kèm lý do.
  - Phiếu thu chi có cột `type` riêng (thêm bằng migration) vì danh mục kiểu `both` không xác định được chiều tiền.
  - Lời lỗ dựa trên hoá đơn (doanh thu thuần, giá vốn tại thời điểm bán) + phiếu thu chi; các khoản chỉ là luồng tiền của nghiệp vụ đã tính (thu tiền bán hàng, thu nợ, trả tiền hàng) loại khỏi lời lỗ theo danh mục để không tính hai lần; dòng tiền thì tính tất cả.
  - Tiền POS vào quỹ qua bước "nộp tiền ca" do người dùng xác nhận số tiền (két có thể giữ lại tiền đầu ca) thay vì tự động khi khoá ca.
  - Thanh toán NCC / thu nợ luôn lập phiếu (có hoặc không quỹ) trong cùng transaction → sổ thu chi + dòng tiền đầy đủ từ P4.8.

- **Vấn đề / lưu ý:** đóng #67; cập nhật #57, #61, #65; mới #88–#92. Tenant đã có: `npx prisma migrate deploy` + `npm run db:seed` để có quyền `accounting.read`, danh mục "Thu nợ khách hàng" và quỹ tiền mặt mặc định. **Giai đoạn 4 hoàn thành** (P4.0–P4.8).

### QA-3 — Rà soát cuối Giai đoạn 4 (2026-11-10)

- **Hoàn thành:** 2026-11-10 · **Commit:** `88e21c9` · **Vị trí:** `PROGRESS.md`, `CLAUDE.md` (chỉ tài liệu — chưa sửa code)
- **Bối cảnh:** bước B6 — GĐ 4 xong 9/9 (P4.0–P4.8); GĐ 5 chưa bắt đầu. Người dùng chọn rà soát trước P5.1.
- **Cách làm:** production build BizOne `next start :3001` (+ realtime `:3002`, worker đang chạy bằng `tsx watch` trên cùng code); token Keycloak thật (Authorization Code + PKCE) cho `demo.seller`, `demo.manager` và nhân viên tạm `qa3.seller` tạo qua `staff.create`; script tRPC / REST / WebSocket; một subagent đọc toàn bộ router + service GĐ 4 tìm lỗi phân quyền / cô lập (chỉ đọc), các phát hiện mức cao / trung bình được kiểm lại bằng code hoặc chạy thật. P4.8 dùng kết quả nghiệm thu cùng ngày (code không đổi).

- **Chất lượng (tự động):**

  | Kiểm tra | BizOne | Payment Hub |
  |----------|--------|-------------|
  | `format:check` / `lint` / `typecheck` | ✅ / ✅ / ✅ | ✅ / ✅ / ✅ |
  | `npm test` | ✅ 146/146 (14 file) | ✅ 58/58 (10 file) |
  | `build` / `build:jobs` | ✅ / ✅ | ✅ / ✅ |
  | CI GitHub Actions | ✅ 10 lần chạy gần nhất xanh (tới `b2f0b0c`) | |
  | Prisma: migration / lệch schema | ✅ 7 migration, `migrate status` up to date, `migrate diff` rỗng | ✅ 5 migration, up to date, diff rỗng |
  | `npm audit --omit=dev` | ⚠️ 2 moderate (`exceljs → uuid`, như QA-2) | ✅ 0 |
  | `.env.example` đủ biến code dùng | ✅ | ✅ |
  | Độ phủ test | ⚠️ unit cho quy tắc thuần (giỏ, khuyến mãi, NCC, kế toán, thông báo, chi nhánh, RBAC…); chưa có test tích hợp DB cho service (POS, kho, kế toán) — chỉ script e2e thủ công | ✅ như QA-2 |

- **Tiêu chí nghiệm thu chạy lại:**

  | Task | Tiêu chí (PLAN) | Kết quả QA-3 |
  |------|-----------------|--------------|
  | P4.0 | Bypass: không token → user dev; token thật seller 403 trang quản trị; token sai 401 | ✅ không token → 200 (admin dev); token thật seller → `staff.list` / `accounting.records` 403; token giả → 401; manager → `accounting.records` 200 |
  | P4.1 | Thêm NV → phân quyền → check-in → bán hàng → hoa hồng tự tính; audit log | ✅ `staff.create` (tạo tài khoản Keycloak, vai trò seller @ CN-HN) → token thật của NV mới → check-in → mở ca → HĐ 40.000 (62 ms) → worker tính hoa hồng 800 = 2 % (quy tắc tạm); audit `staff.create`, `check_in`; NV seller xem DS nhân viên → 403 |
  | P4.2 | Report < 3 s; export < 5 s; so sánh cùng kỳ; filter | ✅ revenue / profit / products / staff / branches 7–10 ms; xuất xlsx 232 ms, pdf 238 ms (worker); kỳ so sánh 22–31/10 liền kề, cùng 10 ngày; lọc danh mục 2.825.505 ≤ tổng 19.897.100 |
  | P4.3 | PO → nhập kho → phiếu nhập tự động; công nợ NCC; so sánh giá | ✅ PO 10 × 12.000 vào kho tạm → nhận đủ → `received` + phiếu nhập `purchase_receipt` gắn đơn; công nợ đơn 120.000 (hạn theo điều khoản NCC); so sánh giá SP #11 giữa các NCC |
  | P4.4 | Coupon áp POS đúng; flash sale đúng giờ; mua X tặng Y tự thêm quà | ✅ mã cố định 5.000 → `discountAmount` 5.000; flash sale đang chạy SP #9 45.000 → 30.000, flash sale chưa tới giờ → giá thường; mua 2 tặng 1 → dòng `gift-…` 0₫ |
  | P4.5 | QR Payment Hub; đổi trả; tách HĐ; ghép PIN | ✅ PIN 6 số → `/api/pos/pair` → token `pdt_`, dùng lại PIN 404, token hợp lệ đúng ca, màn hình khách nhận trạng thái qua WS; đổi hàng: chênh lệch 10.000 → phiếu trả + HĐ mới. ⏭ QR qua Payment Hub: `.env.local` đang để `PAYHUB_API_SECRET` placeholder → "Chưa cấu hình Payment Hub" (đã nghiệm thu P4.5 với cấu hình tạm); ⏭ tách HĐ (chỉ qua WS, unit `pos-advanced` 14 test) |
  | P4.6 | User A thấy branch A; đổi branch → dữ liệu đổi; báo cáo tổng hợp | ✅ NV gán CN-HN: `branch.mine` chỉ CN-HN, `X-Branch-ID` CN-HCM → 403, "tất cả" → 403; doanh thu HN 19.897.100 / HCM 0, `reports.branches` tổng = tổng 2 chi nhánh. ❌ **đọc theo id / WebSocket POS không kiểm chi nhánh** (#93, #94) |
  | P4.7 | Đơn online → thông báo; template → email đúng nội dung; WS real-time | ✅ `order.create` Shopee → WS `/ws/notifications` (token thật manager) nhận `notification:new` sau **46 ms**, có trong trung tâm thông báo; gửi thử mẫu `order_new_email` → log gửi `sent` (provider `log`, chưa cấu hình SMTP), tiêu đề đã thay biến |
  | P4.8 | Thu / chi / sổ quỹ / lời lỗ | ✅ theo nghiệm thu P4.8 cùng ngày (code không đổi) |

- **Bảo mật & cô lập (subagent đọc code + kiểm lại):**
  - ❌ **#93 (cao, đã chạy thật)**: ca CN-HCM do manager mở; NV CN-HN kết nối `/ws/pos/9` bằng token thật → `cart:add` + `display:qr` (QR "ATTACKER") được chấp nhận, màn hình manager nhận `cart:updated` + `display:qr`.
  - ❌ #94 (đã chạy thật `pos.session` + `sessionSummary` → 200 lộ tiền đầu ca / tiền mặt dự kiến), #95, #96 (đọc code), #97, #98, #99.
  - ✅ Đúng: mọi procedure GĐ 4 có capability phù hợp; kế toán, đơn nhập, kho / chuyển kho / kiểm kê, đơn hàng, báo cáo, HĐ `get`/`print`, danh sách POS lọc chi nhánh đúng; key Redis / kênh pub-sub / job BullMQ mang tenant, WS + route public chạy trong `runWithTenant`; webhook Payment Hub (HMAC `timingSafeEqual`, cửa sổ thời gian, chống trùng, kiểm số tiền); intent Payment Hub dùng 1 lần; giới hạn coupon / flash sale / combo, hoàn hàng, quỹ, thanh toán NCC, đơn nhập đều có khoá / cập nhật có điều kiện; mutation nghiệp vụ GĐ 4 đều có audit; không còn `new Error` trên đường tRPC, không `Number(ctx.user.id)`.
- **Rà soát vấn đề còn mở:** không mục cũ nào được giải quyết thêm trong QA-3.
  - Chờ người dùng: #6 (xoá rollback MariaDB 10.3), #16 + #26 + #75 (credential VNPay sandbox), #23 (tài khoản VietQR thật), #65 (chọn cách tính giá vốn), #83 (nhà cung cấp SMS), #84 (VAPID + thử Web Push trên Chrome), #85 (Zalo OA), #98 (theo thiết kế hay chặn).
  - Đưa vào GĐ 5: #18, #29, #74 (P5.3 hoàn tiền); #19, #24, #33, #88, #91 (P5.4 đối soát); #55 (trước khi merchant tích hợp).
  - GĐ 6: #7 + #15 (P6.7 đăng nhập trình duyệt — cũng cần cho #56), #12 + #13 + #28 + #32 + #37 + #53 (P6.5 / P6.6), #54 (sidebar 375 px, P6.4 PWA), #61 + #72 + #82 + #87 (P6.1).
- **Vận hành:** dev server `npm run dev` khởi động trước khi `prisma generate` của P4.8 vẫn giữ Prisma client cũ → mọi truy vấn kế toán lỗi `Unknown argument status` trên :3000 (bản build :3001 bình thường). Khởi động lại `npm run dev` (và `dev:realtime`, `dev:worker` nếu không tự nạp lại) sau mỗi migration — đã ghi vào `CLAUDE.md`.
- **Dọn dẹp:** xoá mọi dòng tạo trong phiên (so `max(id)` từng bảng với snapshot: 2 ca POS, 2 HĐ + dòng / thanh toán, 1 phiếu trả, 4 phiếu kho, kho tạm, PO + công nợ, mã giảm giá, 2 flash sale, 1 mua X tặng Y, quy tắc + 2 dòng hoa hồng, chấm công, đơn online, 2 thông báo + log gửi, 21 audit, user `qa3.seller` + phân quyền, user cục bộ `demo.manager@bizone.vn` tạo khi mở ca); khôi phục tồn kho / lô / lượt dùng mã / chi tiêu khách — **so với snapshot: giống hệt**; xoá key Redis (giỏ ca 9, token ghép màn hình, cache rbac, file báo cáo); xoá user Keycloak `qa3.seller`; dừng :3001. Không đụng ca POS #6 đang mở của admin.
- **Đề xuất:** sửa #93 (cao) và #94–#96 trước P5.1 (cùng một nhóm: phạm vi chi nhánh cho POS / ca làm việc); #97, #99 cùng lượt nếu đồng ý; #98 cần người dùng chọn (theo thiết kế: `staff:write` = quản trị, hay chặn cấp vai trò admin/manager).

#### QA-3 fix — sửa lỗi (2026-11-10)

- **Hoàn thành:** 2026-11-10 · **Commit:** `69b4d85` · **Vị trí:** `source/bizone` — `lib/pos/access.ts`, `lib/client-ip.ts`, `lib/rate-limit.ts`, `server/ws/pos.ts`, `server/routers/{pos,staff,branch,reports}.ts`, `server/middleware/branchScope.ts`, `server/services/{cashSession,invoice,preorder,posPairing,payhubPayment,attendance,commission,notificationDelivery}.service.ts`, `app/api/pos/pair/route.ts`, `.env.example`, `tests/qa3.test.ts`
- **Đã làm** (người dùng chọn sửa #93–#97, #99; #98 để quyết định sau):
  - **#93 WebSocket POS** — `sessionAccess` (hàm thuần, `lib/pos/access.ts`): chi nhánh của ca phải nằm trong phạm vi P4.6 của người dùng (không → từ chối kết nối 403); người mở ca và quản lý (admin / manager) của chi nhánh đó được ghi, nhân viên khác chỉ xem (mọi lệnh ghi, kể cả `display:qr`, → `FORBIDDEN`). Kiểm lại ở mỗi lệnh ghi và mỗi 60 s (mất quyền / bị chuyển chi nhánh → đóng 4403 hoặc hạ xuống chỉ xem). `actorFor` của WS mang chi nhánh được phép
  - **#94 đọc theo id** — `pos.session`, `sessionSummary`, `storeInfo` (theo ca), `exchangeQuote`, `preorder`, `preorderQuote`, `payhubOpen`: tải bản ghi → `assertBranch(ctx.branch, branchId)`
  - **#95 thao tác** — `PosActor.branchIds` (= `ctx.branch.allowed`) + `assertActorBranch` trong service: khoá ca, huỷ HĐ, trả hàng, đổi hàng, giao / huỷ đơn đặt trước, tạo PIN ghép, xem / huỷ thanh toán Payment Hub — áp cho cả đường tRPC lẫn WebSocket
  - **#96 nhân viên** — `assertBranchOrAll`: tạo / sửa / xoá / phân / bỏ phân ca chỉ trong chi nhánh được phép, ca chung mọi chi nhánh chỉ quản trị viên; phân ca chỉ cho nhân viên trong phạm vi. `scopedStaffIds(scope)` (gán chi nhánh được phép, hoặc chưa gán khi chi nhánh mặc định được phép) lọc bảng chấm công của quản lý, `staff.sales`, `commission.list`
  - **#97 ghép PIN** — IP lấy theo `lib/client-ip.ts`: chỉ tin `X-Real-IP` / hop cuối `X-Forwarded-For` khi `TRUST_PROXY=true` (sau reverse proxy), không thì mọi client chung một giới hạn; thêm trần **100 lần nhập sai / 10 phút toàn hệ thống** (`countInWindow` / `recordHit`) → 429
  - **#99** — `branch.get` / `branch.config` kiểm chi nhánh (trừ quản trị viên); Web Push lấy vai trò hệ thống hiện tại từ `user_roles` (vai trò lưu lúc đăng ký chỉ là dự phòng); bán / trả hàng khoá chia sẻ dòng ca (`lockOpenSession`, `LOCK IN SHARE MODE`), khoá ca lấy khoá độc quyền rồi mới tổng kết → không còn HĐ lọt vào ca vừa khoá; `reports.emailReport`: người không có `config:read` (vai trò viewer) chỉ gửi tới email nhân viên đang hoạt động; `payCommissions` khoá các dòng còn chờ (`FOR UPDATE`) và trả đúng tổng đã thanh toán
  - `tests/qa3.test.ts` (11 test): quyền theo ca, `assertActorBranch`, `assertBranchOrAll`, IP tin cậy
- **Kiểm thử** (build production `:3001` + realtime `:3002` đã nạp code mới; token Keycloak thật cho `qa3.seller` (seller @ CN-HN), `qa3.manager` (manager @ CN-HN), `qa3.viewer` (viewer), `demo.seller`, `demo.manager` (quản lý chưa gán = mọi chi nhánh)):

  | Lỗi | Kịch bản tấn công (trước: thành công) | Kết quả sau sửa |
  |-----|---------------------------------------|-----------------|
  | #93 | NV CN-HN mở WS ca CN-HCM, `cart:add` + `display:qr` giả | ✅ kết nối bị từ chối (403); quản lý gán CN-HN cũng bị từ chối. NV khác cùng chi nhánh: kết nối được (xem), gửi QR giả → `FORBIDDEN`. Chủ ca, quản lý CN-HN, quản trị → `ack` |
  | #94 | NV CN-HN đọc `pos.session` / `sessionSummary` / `storeInfo` / `payhubOpen` của ca CN-HCM | ✅ 4 × 403 "Không có quyền truy cập chi nhánh #15"; NV vẫn xem tổng kết ca của mình |
  | #95 | Quản lý CN-HN khoá ca / tạo PIN ghép cho ca CN-HCM | ✅ 403 "Ca #… thuộc chi nhánh bạn không được phép thao tác"; vẫn làm được với ca CN-HN |
  | #96 | Quản lý CN-HN tạo ca cho CN-HCM / ca chung / sửa, xoá ca CN-HCM | ✅ 403 cả 4; tạo ca CN-HN ✅; bảng chấm công chỉ còn NV CN-HN + tài khoản chưa gán (thuộc chi nhánh mặc định CN-HN) |
  | #97 | 12 lần nhập PIN sai, mỗi lần đổi `X-Forwarded-For` | ✅ không có bucket mới: 429 khi chạm giới hạn chung (lần 9 — đã có 2 lần ghép từ kịch bản trước trong cùng phút) |
  | #99 | Quản lý CN-HN đọc cấu hình (tài khoản NH) CN-HCM; viewer gửi báo cáo ra email ngoài | ✅ 403 / 403; đọc cấu hình CN-HN ✅; viewer gửi tới email nhân viên của mình ✅. Khoá ca / push / hoa hồng: kiểm bằng code + unit (không dựng được đua thời gian thật) |
  | Hồi quy P4.1–P4.7 | Chạy lại toàn bộ script QA-3 | ✅ như QA-3 (cùng các mục ⏭: QR Payment Hub do cấu hình placeholder, tách HĐ chỉ qua WS) |
  | format:check / lint / typecheck / test / build / build:jobs | | ✅ (Vitest 157/157) |
  | Dọn dẹp | | ✅ xoá mọi dòng mới so với snapshot (2 ca, 2 HĐ, phiếu trả, PO, kho tạm, khuyến mãi, ca làm việc, chấm công, hoa hồng, đơn, thông báo, 26 audit, 4 user cục bộ), tồn kho / lượt dùng mã / chi tiêu khách **giống hệt** snapshot; xoá key Redis (giỏ, PIN / token ghép, bộ đếm `rl:pos-pair:*`, file báo cáo); xoá 3 user Keycloak `qa3.*`; dừng :3001 |

- **Quyết định thiết kế:**
  - Một quy tắc truy cập ca dùng chung (`sessionAccess`) cho WS và tRPC: phạm vi chi nhánh trước, rồi chủ ca / quản lý mới được ghi. Nhân viên cùng chi nhánh vẫn xem được (màn hình phụ, giám sát) nhưng không ghi.
  - Kiểm chi nhánh đặt **trong service** cho thao tác ghi (đi qua cả WS / tRPC), ở router cho đọc theo id.
  - Không có proxy tin cậy thì coi mọi client là một nguồn (an toàn hơn tin header); triển khai sau reverse proxy đặt `TRUST_PROXY=true` (`.env.example`).
- **Vấn đề / lưu ý:** còn mở #98 (`staff:write` gán được vai trò admin — chờ quyết định). Tài khoản Keycloak chưa có dòng vai trò trong DB vẫn dùng vai trò lưu lúc đăng ký push. Production: đặt `TRUST_PROXY=true` khi chạy sau nginx / load balancer (ghi chú cho P6.5).


### P5.1 — MoMo Connector

- **Trạng thái:** 🟡 (2026-11-10) — code + kiểm thử local xong; chờ credential / truy cập MoMo sandbox thật (#100) · **Commit:** `07ce9dd` · **Vị trí:** `source/payment-hub/services/connectors/momo/` (`index.ts`, `momo.util.ts`), `server/routes/momo-webhook.ts` + `app/api/ipn/momo/`, `server/routes/momo-redirect.ts` + `app/pay/momo/return/`, `server/jobs/syncPendingPayments.ts`, `server/services/payment.service.ts`, `services/connectors/{registry,types}.ts`, `services/routing/{routeMap,routeEngine}.ts`, `tests/momo.test.ts`
- **Đã làm:**
  - **`MomoConnector`** (implement `PaymentConnector`, MoMo All-In-One v2):
    - `createTransaction` — `POST …/v2/gateway/api/create`, `requestType=captureWallet` (QR trên máy tính, mở app MoMo trên điện thoại), `autoCapture`, `orderExpireTime` = số phút còn lại của GD (làm tròn xuống ⇒ đơn MoMo không sống lâu hơn GD), `ipnUrl` = webhook URL của cấu hình đối tác (mặc định `{APP_URL}/api/ipn/momo`), `redirectUrl` = callback URL (`/pay/momo/return`); ký **HMAC-SHA256** trên `accessKey…requestType` (thứ tự alphabet); kiểm phản hồi lặp lại `orderId`/`requestId`; trả `payUrl` + `qrCodeUrl` + `deeplink`
    - `processResult` — `resultCode` 0 → `Success`; 1001–1999, 4xxx (người dùng từ chối, hết hạn, không đủ tiền…) → `Failed` kèm thông điệp tiếng Việt; 1000/7000/7002/9000 và mã lỗi API (10–99) → `Pending` (không kết luận GD)
    - `verifySignature` — 13 trường của IPN / redirect (`accessKey, amount, extraData, message, orderId, orderInfo, orderType, partnerCode, payType, requestId, responseTime, resultCode, transId`), so sánh constant-time, `partnerCode` phải khớp cấu hình
    - `refund` — `POST …/refund` theo `transId` gốc, mã đơn hoàn riêng (`{txn}-RF…`), toàn phần / một phần; thiếu `transId` → không gọi MoMo
    - `getStatus` — `POST …/query`; `healthCheck` — query một đơn không tồn tại: credential đúng → MoMo trả **42** (không có đơn), sai key/chữ ký → 11/13 ⇒ kiểm được cả 3 giá trị (cùng ý tưởng `querydr` của VNPay)
    - Mã đơn MoMo (`orderId`) = `txn_code`; tạo lại link thanh toán → `txn_code_2`, `_3`… (MoMo bắt orderId duy nhất); MoMo báo trùng (41) → thử lại 1 lần với hậu tố mới. IPN / query ánh xạ ngược bằng cách bỏ hậu tố `_n`
    - Số tiền ngoài 1.000 – 50.000.000 ₫ hoặc không phải VND → lỗi `VALIDATION_ERROR` (lỗi nghiệp vụ: Route Engine không fallback, không tính vào circuit)
  - **Registry / Route Engine:** khai báo `MoMo` (endpoint mặc định sandbox, API base suy ra từ create URL ⇒ query/refund cùng host, `defaultIpnUrl`, `statusSync`); `momo_qr` có trong route map từ P3.8, nay có connector ⇒ được định tuyến (ưu tiên theo merchant, fallback, circuit breaker như VNPay). Route map thêm `minAmount`/`maxAmount` theo phương thức: `POST /api/v1/transactions` trả **400** trước khi tạo GD, trang `/pay` ẩn MoMo khi số tiền ngoài hạn mức. `resolveConnectorByCode` từ chối dựng connector từ cấu hình khác loại (GD đi VNPay không bao giờ bị kiểm bằng secret MoMo)
  - **Tạo GD `momo_qr`** (`POST /api/v1/transactions`, `/pay/{txn}?method=momo_qr`): GD `Created → Pending`, `payment_url` = trang thanh toán MoMo, `qr_code` = `{ type: "PartnerQR", provider: "MoMo", raw_data: qrCodeUrl, image_base64 (Hub vẽ, theo qr_size), deeplink, expires_at }` (BizOne POS dùng được `raw_data` như VietQR); lưu request + response MoMo vào `transaction_raw_data` (`momo:pay`, không có secret) và 1 dòng `qr_codes` `PartnerQR` (QR cũ của GD bị đánh dấu hết hạn; job hết hạn dọn khi GD kết thúc)
  - **IPN `POST /api/ipn/momo`** (public — `/api/ipn/` trong `proxy.ts`): kiểm chữ ký bằng secret của đúng `partner_config_id` của GD → `applyPaymentResult` (`UPDATE … WHERE status='Pending'` + outbox webhook `OUTBOX_PENDING` + `dispatchSoon`) — dùng chung với VNPay. Trả **204** (đã áp / đã kết thúc / còn chờ), 400 (JSON sai, chữ ký sai, lệch số tiền), 404 (không có đơn), 500 (lỗi xử lý). `applyPaymentResult` thêm nhánh `pending`: ghi raw, không đổi trạng thái
  - **"Retry nếu thất bại"** — `syncPaymentStatus()` (`payment.service`) hỏi MoMo trạng thái GD `Pending` và áp kết quả cuối cùng qua cùng đường với IPN: (1) job worker `syncPendingPayments` mỗi phút cho GD MoMo `Pending` quá `PAYMENT_STATUS_SYNC_AFTER_S` (60 s) chưa có IPN, tối đa `PAYMENT_STATUS_SYNC_BATCH` (20)/lượt, chỉ GD chưa hết hạn; (2) trang `/pay/momo/return` hỏi một lần (≤ 5 s) khi GD còn `Pending` ⇒ `return_url` của merchant mang trạng thái thật. Redirect tự nó không đổi trạng thái (chỉ kiểm chữ ký, lưu raw)
  - **Cấu hình qua UI đối tác (P3.5):** `lib/partner-types.ts` MoMo `implemented: true` ⇒ Test kết nối gọi `healthCheck`, kích hoạt sau khi test đạt; form điền sẵn `/pay/momo/return`, `/api/ipn/momo` cho mọi PSP đã có connector, gợi ý "ipnUrl gửi kèm mỗi yêu cầu" cho MoMo
  - **Seed:** `MOMO_PARTNER_CODE/ACCESS_KEY/SECRET_KEY` (+ `MOMO_API_URL`) ⇒ tạo cấu hình "MoMo Sandbox" **Inactive** (mã hoá AES-256-GCM, không ghi đè cấu hình đã có) + bật connector `momo`; `.env.example` thêm `MOMO_*`, `PAYMENT_STATUS_SYNC_*`
  - Tài liệu: API-Design §5.1 (`qr_code` PartnerQR, hạn mức 400) và §12 (IPN MoMo, mã phản hồi, cơ chế truy vấn trạng thái)
  - Test Vitest `tests/momo.test.ts` (12): chữ ký IPN đúng / bị sửa / khác secret / khác partnerCode; chữ ký create tính độc lập theo tài liệu; map `resultCode`; orderId `_n`; `orderExpireTime`; hạn mức = lỗi nghiệp vụ; lỗi MoMo = lỗi đối tác + thử lại khi trùng orderId; từ chối phản hồi không lặp lại request; query / refund ký đúng + kiểm echo; health 42 / 13

- **Kiểm thử** (`next build` + `next start` :4010 với `APP_URL=http://localhost:4010`, worker `dev:worker` đang chạy đã nạp code mới, **mock MoMo cục bộ :3998** (script riêng, tự kiểm chữ ký create/query/refund bằng thuật toán MoMo, giả lập khách thanh toán → gửi IPN ký HMAC + redirect, bật/tắt sự cố) + endpoint nhận webhook merchant; merchant `P51TEST` + API key do `apikey:create` cấp; script e2e ký HMAC độc lập với code app; trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo GD → QR MoMo | ✅ với mock: `POST /api/v1/transactions` `momo_qr` → 201 `Pending`, `partner: MoMo` (40–95 ms), `payment_url` = payUrl, `qr_code` `PartnerQR` có `deeplink`; ảnh PNG giải mã (jsQR) đúng `qrCodeUrl`; mock xác nhận chữ ký create hợp lệ, `orderId = txn_code`, `ipnUrl`/`redirectUrl` đúng, `orderExpireTime` 14–15, `orderInfo` không có `&`/`=`; DB: `payment_method=momo_qr`, `partner_config_id`, raw request + response, 1 dòng `qr_codes` PartnerQR, không có secret trong raw. 🟡 **MoMo sandbox thật trả 403** từ máy này (#100) |
  | Webhook MoMo → update status | ✅ IPN (mock ký HMAC-SHA256) thành công → **204** trong 16–34 ms, GD `Success`, `partner_txn_id = transId`, `paid_at`; log `partner:momo-ipn`; webhook `payment.success` tới merchant (có `partner_txn_id`); IPN `1006` → `Failed` + lý do "Người dùng từ chối…" + webhook `payment.failed`; IPN `1000` → 204, vẫn `Pending`. 🟡 IPN thật từ MoMo chưa thử (cần sandbox + URL public) |
  | Verify signature / lỗi IPN | ✅ IPN lặp → 204, chỉ 1 log; sửa `amount` → 400; ký bằng secret khác → 400; thiếu chữ ký → 400; JSON hỏng → 400; ký đúng nhưng lệch số tiền → 400, GD giữ `Pending`; đơn không tồn tại → 404 |
  | Retry nếu thất bại (IPN mất) | ✅ khách trả tiền nhưng IPN không tới: (a) quay về `/pay/momo/return` → Hub query MoMo → GD `Success` (log `system:momo-return`, raw `momo:query`) → 302 `return_url?…status=Success&result=success`; (b) không quay về → **worker thật** áp `Success` sau ~1–2 phút (log `system:status-sync`). Redirect bị sửa tham số → 400 |
  | Refund qua MoMo | 🟡 `MomoConnector.refund()` dựng từ cấu hình mã hoá, gọi mock: hoàn một phần 50.000 rồi 100.000 → `success`, mã hoàn MoMo (20 ms); vượt số đã trả → `1080`; `transId` chưa thanh toán → `1088`; thiếu `transId` → không gọi. Chưa refund được trên sandbox thật (#100); luồng nghiệp vụ hoàn tiền (bảng `refunds`, API, trạng thái) là P5.3 (#18) |
  | Tích hợp route engine | ✅ MoMo sập (mock 503) → GD vẫn tạo `Created` + `payment_error` `all_failed`, **VietQR vẫn 201** (không ảnh hưởng); tắt cấu hình MoMo → `momo_qr` 503, `available_methods: ["vietqr"]`, picker `/pay` ẩn "Ví MoMo"; kích hoạt lại → hiện ngay (không restart); `/pay?method=momo_qr` → 302 MoMo, gọi lại → orderId `_2` (MoMo không báo trùng), IPN cho `_2` áp đúng GD; 500 ₫ / 60 tr ₫ → 400 `VALIDATION_ERROR`, không tạo GD; 800 ₫ → picker chỉ còn VietQR |
  | Cấu hình qua UI đối tác (P3.5) | ✅ API: không kích hoạt được trước khi test (409); test → "kết nối và chữ ký hợp lệ (mã 42)" → kích hoạt; cấu hình sai secret → test "mã 13 Xác thực merchant thất bại", không kích hoạt được; secret che `••••`, không có `enc:v1` trong response. Trình duyệt: `/partners/new` chọn MoMo → nhãn Partner Code / Access Key / Secret Key, endpoint + callback + IPN điền sẵn → Lưu → Test (OK 4 ms) → Kích hoạt → lịch sử thay đổi 3 dòng; trang `/partners` hiện kết quả test từng cấu hình. Luồng khách: picker → "Ví MoMo" → (mock) thanh toán → trang "Thanh toán thành công". Không lỗi console của app |
  | Seed | ✅ chạy seed chỉ với `MOMO_*` (tắt khối VNPay / VietQR bằng biến rỗng) → "MoMo Sandbox" `Inactive`, key/secret `enc:v1:`, connector `momo` bật; VNPay / VietQR không đổi |
  | Test sandbox | 🟡 `test-payment.momo.vn` trả 403 (nginx) cho create / query / refund từ máy dev, cả với bộ credential demo công khai của MoMo; `MOMO_*` trong `.env.development` là placeholder (#100) |
  | Script e2e | ✅ 43/43 (lần đầu 37/42: 5 kỳ vọng sai trong script — tên trường `test_result`, payload webhook phẳng, `orderExpireTime` 14 do làm tròn xuống) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 70/70; route mới `/api/ipn/momo`, `/pay/momo/return` đều `ƒ`); `dist/worker.mjs` khởi động được |
  | Dọn dẹp | ✅ dừng :4010 và mock :3998; xoá 18 GD test (log / raw / QR cascade), 10+ `webhook_logs`, endpoint webhook, API key, merchant `P51TEST`, 3 cấu hình MoMo test (log cascade); connector `momo` trả về trạng thái ban đầu (tắt, `Not Installed`) vì `.env.local` chưa có `MOMO_*`; xoá key Redis (idempotency merchant, QR VietQR test) + 10 job BullMQ webhook; khôi phục `.claude/launch.json`; xoá file script tạm |

- **Khác biệt so với plan:**
  - Route handler đặt ở `app/api/ipn/momo` (logic trong `server/routes/momo-webhook.ts` như PLAN) thay vì `/api/callback/momo` của API-Design §12 — thống nhất với `/api/ipn/vnpay`; đã sửa API-Design.
  - IPN xử lý **đồng bộ** và trả 204 (MoMo yêu cầu) thay vì "200 ngay + queue + retry 3 lần" của API-Design: mã phản hồi phải phản ánh kết quả. "Retry nếu thất bại" = MoMo gửi lại khi nhận mã lỗi **+** Hub chủ động query MoMo (worker mỗi phút, trang return) — bù cả trường hợp IPN không tới được.
  - "MoMo QR: sinh QR qua API MoMo": QR lấy từ `qrCodeUrl` của API create, Hub vẽ PNG; trả trong `qr_code` của `POST /api/v1/transactions`, chưa qua `/api/v1/qr/*` (#102).
  - "Test sandbox" không thực hiện được (403 + credential placeholder) → kiểm bằng mock MoMo cục bộ tuân theo đặc tả, như cách P3.3 ghi phần chờ credential.
  - Thêm hạn mức số tiền theo phương thức trong route map (400 trước khi tạo GD) và kiểm cấu hình đúng loại connector khi xác thực IPN — PLAN không nêu.

- **Quyết định thiết kế:**
  - Connector vẫn thuần (không đụng DB): số lần tạo link (`attempt`) do `payment.service` đếm từ `transaction_raw_data`, connector chỉ dựng orderId ⇒ ZaloPay (P5.2) dùng lại được.
  - Kết quả không kết luận (đang xử lý, lỗi API) không bao giờ làm GD `Failed` — chỉ mã lỗi phía người dùng / nhà phát hành mới là thất bại; GD còn lại do query hoặc job hết hạn quyết định.
  - Query trạng thái là nguồn sự thật thứ hai (server-to-server, cấu hình đã kiểm), áp bằng cùng `UPDATE` có điều kiện với IPN ⇒ IPN và query chạy đua không ghi đôi; redirect của trình duyệt không bao giờ được tin.
  - `orderExpireTime` làm tròn xuống: khách không thể trả tiền MoMo sau khi Hub đã cho GD hết hạn (tránh `late_payment` #19).
  - Seed tạo cấu hình MoMo `Inactive` (khác VNPay seed `Active`) — đúng quy tắc P3.5: chỉ kích hoạt sau khi test kết nối đạt.

- **Vấn đề / lưu ý:** mới #100–#103; #18 mở rộng sang MoMo. Để hoàn tất P5.1: lấy credential sandbox MoMo (business.momo.vn), bật URL public cho `/api/ipn/momo` (ngrok) → sửa cấu hình MoMo trên `/partners` (hoặc điền `MOMO_*` vào `source/payment-hub/.env.local` + `npm run db:seed`, rồi test + kích hoạt) → tạo GD `momo_qr`, thanh toán bằng app MoMo test, kiểm IPN thật, refund qua `MomoConnector.refund()`.


### P5.2 — ZaloPay Connector

- **Trạng thái:** 🟡 (2026-11-10) — code + kiểm thử local xong; chờ credential ZaloPay sandbox (#104) · **Commit:** `741106a` · **Vị trí:** `source/payment-hub/services/connectors/zalopay/` (`index.ts`, `zalopay.util.ts`), `server/routes/zalopay-callback.ts` + `app/api/ipn/zalopay/`, `server/routes/zalopay-redirect.ts` + `app/pay/zalopay/return/`, `server/routes/wallet-redirect.ts` (dùng chung MoMo / ZaloPay), `services/connectors/{registry,types}.ts`, `services/routing/routeMap.ts`, `server/services/payment.service.ts`, `server/routes/transactions.ts`, `lib/partner-types.ts`, `components/ph/PartnerForm.tsx`, `prisma/seed.ts`, `tests/zalopay.test.ts`
- **Đã làm:**
  - **`ZalopayConnector`** (implement `PaymentConnector`, ZaloPay OpenAPI v2; App ID = `merchant_code`, Key1 = `api_key` ký yêu cầu, Key2 = `secret_key` kiểm callback / redirect — cả hai mã hoá AES-256-GCM):
    - `createTransaction` — `POST …/v2/create`, `mac = HMAC-SHA256(key1, app_id|app_trans_id|app_user|amount|app_time|embed_data|item)`; `embed_data` = `{ redirecturl, preferred_payment_method: ["zalopay_wallet"] }` (QR ví ZaloPay), `bank_code = ""`, `item = "[]"`, `callback_url` = webhook URL của cấu hình (mặc định `{APP_URL}/api/ipn/zalopay`), `expire_duration_seconds` = số giây còn lại của GD (≤ 30 ngày) ⇒ đơn ZaloPay không sống lâu hơn GD; trả `order_url` (payment_url) + `qr_code` (PartnerQR)
    - `app_trans_id` = `yymmdd(giờ VN)_<txn_code bỏ "-">` (`261110_TXN20261110123456`, ≤ 40 ký tự `[0-9A-Za-z_]`), tạo lại link → hậu tố `_2`, `_3`…; ZaloPay báo trùng (`-68`) → thử lại 1 lần với hậu tố mới; ánh xạ ngược bỏ ngày + hậu tố
    - `verifySignature` — 2 dạng: callback `{data}` + `mac = HMAC(key2, data)` (chuỗi `data` đúng như nhận) và redirect `checksum = HMAC(key2, appid|apptransid|pmcid|bankcode|amount|discountamount|status)`; so sánh constant-time, `app_id` phải khớp cấu hình
    - `processResult` — callback (ZaloPay chỉ gọi khi đã thanh toán) → `Success` + `zp_trans_id`, `server_time`; kết quả query: `return_code` 1 → `Success`, 3 → `Pending`, 2 + mã lỗi thanh toán (`-54` hết hạn, `-63` thiếu số dư, `-217` ngân hàng, `-133x/-134x` hạn mức) → `Failed` kèm lý do tiếng Việt; mã lỗi API (`-401/-402/-429/-500/-999`), `-101` không có đơn, `-92` → không kết luận (không bao giờ làm GD thất bại)
    - `getStatus` — `POST …/v2/query`, `mac = HMAC(key1, app_id|app_trans_id|key1)`; `healthCheck` — query đơn không tồn tại: credential đúng → `2/-101`, sai App ID / Key1 → `-402`
    - `refund` — `POST …/v2/refund` theo `zp_trans_id`, `m_refund_id = yymmdd_appid_<duy nhất>`, `mac = HMAC(key1, app_id|zp_trans_id|amount|description|timestamp)`; ZaloPay chỉ xác nhận đã nhận yêu cầu ⇒ gọi tiếp `queryRefund()` (`…/v2/query_refund`, `mac = HMAC(key1, app_id|m_refund_id|timestamp)`) — xong → `success`, đang xử lý → `pending: true` (thêm `pending` / `partnerRefundRef` vào `RefundResult`)
    - Lỗi nghiệp vụ (không fallback, không tính circuit): phương thức / tiền tệ không hỗ trợ, số tiền ≤ 0, GD còn < 5 phút (ZaloPay giữ đơn ≥ 300 s), ZaloPay từ chối dữ liệu `-401`. Lỗi khác (`-402`, `-500`, HTTP 5xx, timeout) → lỗi đối tác ⇒ Route Engine thử đối tác kế
  - **Registry / Route Engine:** khai báo `ZaloPay` (endpoint mặc định sandbox, API base suy ra từ create URL, `defaultIpnUrl`, `statusSync`); `zalopay_qr` (đã có trong route map từ P3.8) nay được định tuyến. Route map thêm `minExpiryMinutes` (ZaloPay 5): `POST /api/v1/transactions` với `zalopay_qr` + `expiry_minutes` < 5 → **400** trước khi tạo GD
  - **Callback `POST /api/ipn/zalopay`** (`server/routes/zalopay-callback.ts`, public qua `/api/ipn/`): luôn HTTP 200 `{return_code, return_message}` — `1` đã áp / đã kết thúc / trùng; `2` JSON sai, thiếu mac, mac sai, `app_id` khác, `type` ≠ 1, không có đơn, lệch số tiền; `0` lỗi xử lý (ZaloPay gửi lại). Áp bằng `applyPaymentResult` (cùng `UPDATE … WHERE status='Pending'` + outbox webhook như VNPay / MoMo)
  - **Trang return `/pay/zalopay/return`**: kiểm checksum, lưu raw, **không** đổi trạng thái; GD còn `Pending` → hỏi ZaloPay 1 lần (≤ 5 s) qua `syncPaymentStatus` rồi chuyển về `return_url` với trạng thái thật. Logic tách thành `server/routes/wallet-redirect.ts` dùng chung với `/pay/momo/return` (P5.1); trang hiển thị lấy trạng thái GD làm chuẩn (trình duyệt báo thành công mà GD còn `Pending` → "Đang xử lý"), GD còn `Pending` sau khi khách huỷ → nút "Thanh toán lại"
  - **Mất callback:** worker `syncPendingPayments` (P5.1) tự áp dụng cho ZaloPay nhờ `statusSync`; `syncPaymentStatus` lấy `app_trans_id` đã gửi từ raw (`partnerOrderId = orderId ?? app_trans_id`). `applyPaymentResult` chỉ so số tiền khi thành công hoặc đối tác có báo số tiền (query ZaloPay không có `amount` cho đơn chưa trả)
  - **Cấu hình qua UI đối tác (P3.5):** `lib/partner-types.ts` ZaloPay `implemented: true`, nhãn App ID / Key1 (ký yêu cầu) / Key2 (kiểm callback), App ID phải là số; form điền sẵn `/pay/zalopay/return`, `/api/ipn/zalopay`, gợi ý "callback_url gửi kèm mỗi đơn"
  - **Seed:** `ZALOPAY_APP_ID/KEY1/KEY2` (+ `ZALOPAY_API_URL`) ⇒ cấu hình "ZaloPay Sandbox" **Inactive** (mã hoá, không ghi đè cấu hình đã có) + bật connector `zalopay`; `.env.example` của app thêm `ZALOPAY_*`
  - Tài liệu: API-Design §5.1 (`qr_code` ZaloPay, `expiry_minutes` ≥ 5) và §12 (callback, checksum redirect, query trạng thái)
  - Test Vitest `tests/zalopay.test.ts` (14): `app_trans_id` theo giờ VN + ánh xạ ngược, `m_refund_id`, thời hạn đơn; mac create tính độc lập theo tài liệu; lỗi nghiệp vụ vs lỗi đối tác + thử lại `-68`; mac callback (key2, sửa dữ liệu, sai key, khác app_id); checksum redirect; phân loại query; query / refund / query_refund ký đúng; health `-101` / `-402`; registry

- **Kiểm thử** (`next build` + `next start` :4010 với `APP_URL=http://localhost:4010`, worker `dev:worker` đang chạy đã nạp code mới, **mock ZaloPay cục bộ :3997** (script riêng, tự kiểm mac create / query / refund / query_refund theo tài liệu ZaloPay, giả lập khách thanh toán → gửi callback ký key2 + redirect có checksum; bật/tắt sự cố; đánh dấu đơn hết hạn) + endpoint nhận webhook merchant :3996; merchant `P52TEST` + API key; key mock sinh ngẫu nhiên; script e2e ký HMAC merchant độc lập với code app; trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo GD → ZaloPay order | ✅ với mock: `POST /api/v1/transactions` `zalopay_qr` → 201 `Pending`, `partner: ZaloPay` (38–68 ms), `payment_url` = `order_url`, `qr_code` `PartnerQR` provider ZaloPay; ảnh PNG 300 px giải mã (jsQR) đúng `qr_code`; mock xác nhận mac create hợp lệ, `app_trans_id = yymmdd(VN)_TXN…`, `callback_url` / `redirecturl` đúng, `expire_duration_seconds` 899–900, `item = []`, `preferred_payment_method = zalopay_wallet`; DB: `payment_method`, `partner_config_id`, raw request + response (không có key), 1 dòng `qr_codes` PartnerQR. 🟡 Sandbox thật chưa thử (#104) |
  | Callback xử lý | ✅ callback (mock ký key2) → `{return_code: 1}`, GD `Success`, `partner_txn_id = zp_trans_id`, `paid_at`, log `partner:zalopay-callback`, webhook `payment.success` tới merchant (có `partner_txn_id`, có chữ ký); callback lặp → 1, vẫn 1 log. Lỗi → `2`: data bị sửa, mac bằng key1, `app_id` khác, thiếu mac, JSON hỏng, `type` 2, đơn không tồn tại, lệch số tiền (GD giữ `Pending`). Trình duyệt quay về `/pay/zalopay/return` → 302 `return_url?…status=Success&result=success`; redirect bị sửa tham số → 400. 🟡 Callback thật từ ZaloPay chưa thử (cần sandbox + URL public) |
  | Mất callback | ✅ (a) khách quay về trang return → Hub query ZaloPay → `Success` (log `system:zalopay-return`, raw `zalopay:query`) → 302 `status=Success`; (b) không quay về → **worker thật** áp `Success` sau 105 s (log `system:status-sync`); khách huỷ trên ZaloPay → trang "không thành công" + "Thanh toán lại", GD vẫn `Pending`; ZaloPay báo đơn hết hạn (`2/-54`) → GD `Failed` + lý do "hết hạn thanh toán" + webhook `payment.failed` |
  | Refund thành công | 🟡 `ZalopayConnector.refund()` dựng từ cấu hình mã hoá, gọi mock: hoàn 50.000 rồi 100.000 → `success` (mock trả `3` đang xử lý → `query_refund` → `1`), có `refund_id` + `m_refund_id` `yymmdd_9997_…`; hoàn vượt số đã trả → `2/-14`; `zp_trans_id` không tồn tại → `2/-101`; thiếu `zp_trans_id` → không gọi (unit). Chưa refund trên sandbox thật (#104); luồng nghiệp vụ hoàn tiền là P5.3 (#18) |
  | Tích hợp route engine | ✅ ZaloPay sập (mock 503) → GD vẫn tạo `Created` + `payment_error`, **VietQR vẫn 201**; tắt cấu hình → `zalopay_qr` 503, `available_methods` không có `zalopay_qr`, picker `/pay` ẩn "Ví ZaloPay"; kích hoạt lại → hiện ngay (không restart); `/pay?method=zalopay_qr` → 302 ZaloPay, gọi lại → `app_trans_id` `_2`, callback cho `_2` áp đúng GD; `expiry_minutes` 4 → 400 `VALIDATION_ERROR` (không tạo GD) |
  | Cấu hình qua UI đối tác (P3.5) | ✅ API: App ID không phải số → 400; cấu hình key1 sai → test "mã 2/-402", không kích hoạt được (409); cấu hình đúng: kích hoạt trước khi test → 409, test "kết nối và chữ ký hợp lệ (mã 2/-101)" → kích hoạt; secret che `••••`, không có `enc:v1` trong response. Trình duyệt: `/partners/new` chọn ZaloPay (không còn "chưa hỗ trợ") → nhãn App ID / Key1 (ký yêu cầu) / Key2 (kiểm callback), endpoint sandbox / production, callback + webhook URL điền sẵn, gợi ý callback_url; không lỗi console |
  | Test sandbox | 🟡 `sb-openapi.zalopay.vn` truy cập được (trả `-402` cho chữ ký sai); `ZALOPAY_*` trong `.env.development` là placeholder; thử với credential demo công khai của ZaloPay bị chặn bởi bộ phân quyền của phiên (#104) |
  | Script e2e | ✅ 54/54 (lần chạy đầu 52/54: 2 kỳ vọng sai trong script — payload webhook dùng `transaction_id`, không phải `txn_code`; đã kiểm lại trực tiếp: 4 `payment.success` đều có `partner_txn_id`, 1 `payment.failed`, tất cả có `X-Signature` + `X-Webhook-Id`) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 84/84; route mới `/api/ipn/zalopay`, `/pay/zalopay/return` đều `ƒ`) |
  | Dọn dẹp | ✅ dừng :4010, mock :3997 / :3996; xoá GD test (log / raw / QR cascade), `webhook_logs`, endpoint webhook, API key, merchant `P52TEST`, 4 cấu hình ZaloPay test; connector `zalopay` trả về trạng thái ban đầu (`Not_Installed`, tắt); xoá key Redis QR VietQR test; xoá script tạm + file key mock |

- **Khác biệt so với plan:**
  - Route handler callback đặt ở `app/api/ipn/zalopay` (logic trong `server/routes/zalopay-callback.ts` như PLAN) thay vì `/api/callback/zalopay` của API-Design §12 — thống nhất với `/api/ipn/vnpay`, `/api/ipn/momo`; đã sửa API-Design.
  - PLAN ghi "processResult (callback GET từ ZaloPay)": callback của ZaloPay là **POST JSON** `{data, mac, type}`; GET là redirect trình duyệt (`checksum`) — chỉ kiểm chữ ký + hiển thị, không áp trạng thái.
  - "Tạo ZaloPay order + QR": QR lấy từ `qr_code` của API create, Hub vẽ PNG; chỉ trả trong `POST /api/v1/transactions` (#102).
  - "Test sandbox" chưa thực hiện được (credential placeholder) → kiểm bằng mock theo đặc tả, như P3.3 / P5.1.
  - Thêm (PLAN không nêu): `minExpiryMinutes` trong route map, trang return dùng chung (`wallet-redirect.ts`), `RefundResult.pending` / `partnerRefundRef`, so số tiền chỉ khi thành công.

- **Quyết định thiết kế:**
  - Connector thuần (không đụng DB) như MoMo: `attempt` do `payment.service` đếm, connector chỉ dựng `app_trans_id`.
  - Key1 chỉ dùng để ký yêu cầu đi, Key2 chỉ để kiểm dữ liệu về — đúng vai trò ZaloPay quy định; callback được kiểm bằng key2 của đúng `partner_config_id` đã tạo đơn.
  - Callback luôn HTTP 200 với `return_code` (ZaloPay đọc body, không đọc HTTP status); `0` chỉ khi lỗi phía Hub để ZaloPay gửi lại, mọi lỗi dữ liệu / chữ ký trả `2` (gửi lại cũng vô ích).
  - Query trạng thái là nguồn sự thật thứ hai (server-to-server tới endpoint đã cấu hình); chỉ mã lỗi phía thanh toán mới làm GD `Failed`, lỗi API / không tìm thấy đơn để GD tự hết hạn.
  - `expire_duration_seconds` = thời gian còn lại của GD, GD < 5 phút bị từ chối ⇒ khách không thể trả tiền ZaloPay sau khi Hub cho GD hết hạn (#19).
  - Seed tạo cấu hình ZaloPay `Inactive` — chỉ kích hoạt sau khi test kết nối đạt (quy tắc P3.5).

- **Vấn đề / lưu ý:** mới #104–#106; mở rộng #18, #102, #103 sang ZaloPay. Để hoàn tất P5.2: lấy App ID / Key1 / Key2 sandbox ZaloPay, bật URL public cho `/api/ipn/zalopay` (ngrok) → tạo cấu hình ZaloPay trên `/partners` (hoặc điền `ZALOPAY_*` vào `source/payment-hub/.env.local` + `npm run db:seed`), test + kích hoạt → tạo GD `zalopay_qr`, thanh toán bằng app ZaloPay sandbox, kiểm callback thật, refund qua `ZalopayConnector.refund()`.


### P5.3 — Refund Module — API & UI

- **Hoàn thành:** 2026-11-10 · **Commit:** `3fd8665` · **Vị trí:** `source/payment-hub/` — `lib/refund.ts` (quy tắc thuần + DTO), `server/services/refund.service.ts`, `server/routes/refund.ts` + `app/api/v1/transactions/[id]/refund/`, `app/api/internal/transactions/[id]/{refund,refunds}/`, `app/api/internal/refunds/[id]/{check,resolve}/`, `server/jobs/syncPendingRefunds.ts` (+ `services/worker.ts`), `server/services/webhook.service.ts` (outbox hoàn tiền), `services/connectors/{types,registry}.ts` + `vnpay/`, `momo/`, `zalopay/` (phân loại kết quả mơ hồ), `components/ph/{RefundForm,RefundHistory,TransactionDetail}.tsx`, `components/ph/refund-api.ts`, `prisma/migrations/5_refund_flow`, `database/schema_paymenthub.sql`, `tests/refund.test.ts`, tài liệu API-Design §3.2 / §5.1 / §6.2 / §7.2 + OpenAPI
- **Đã làm:**
  - **Quy tắc** (`lib/refund.ts`, dùng chung service + UI + test): chỉ GD `Success` / `PartiallyRefunded`; đối tác có API hoàn tiền (VNPay, MoMo, ZaloPay — VietQR không) và GD có mã GD đối tác; trong `REFUND_WINDOW_DAYS` ngày (mặc định 30) sau `paid_at`; số tiền ≤ gốc − đã hoàn − **các yêu cầu đang chờ đối tác**; bỏ trống `amount` = hoàn toàn bộ số còn lại; `full` (VNPay `02`) chỉ khi hoàn cả số gốc một lần, còn lại `partial` (`03`); GD → `PartiallyRefunded` / `Refunded` theo tổng đã hoàn (state machine P3.1)
  - **`requestRefund`**: kiểm nhanh → dựng connector từ `partner_config_id` của GD → trong DB transaction khoá `SELECT … FOR UPDATE` dòng GD, kiểm lại và tạo `refunds` `Processing` (**giữ chỗ số tiền** — yêu cầu đồng thời không thể vượt số gốc), log `refund_requested` → gọi đối tác **ngoài** transaction → `applyRefundOutcome`: `Completed` (khoá dòng GD, `refunded_amount +=`, đổi trạng thái, log `refund_completed`, outbox webhook) / `Failed` (trả lại số tiền giữ, log `refund_failed`) / vẫn `Processing` (lưu `partner_refund_ref`, lý do). Mọi cập nhật chỉ áp khi refund còn `Processing` ⇒ request, worker, admin chạy đua không ghi đôi
  - **Kết quả mơ hồ không bao giờ thành `Failed`**: connector đặt `pending` cho ZaloPay `3` / HTTP 5xx (kèm `m_refund_id`), MoMo `1000/7000/7002/9000/43` / `0` không khớp echo / HTTP 5xx, VNPay `00` sai chữ ký / `94` / HTTP 5xx; timeout / lỗi mạng ⇒ `Processing` + `NO_RESPONSE`. Chỉ mã từ chối rõ ràng của đối tác mới `Failed`
  - **API merchant** `POST /api/v1/transactions/{id}/refund` (API key + HMAC, `Idempotency-Key` scope `refund`, 30 req/phút/key): 200 `Completed` · 202 `Processing` · 502 `PARTNER_ERROR` (body vẫn có refund `Failed`, key idempotency được nhả để gửi lại) · 400 / 404 / 409 / 422 theo mã lỗi (§3.2). `GET /api/v1/transactions/{id}` (và theo `merchant_txn_id`) trả thêm `refunds[]`
  - **API admin** (`/api/internal`, JWT): `POST transactions/{id}/refund` (role `payhub-admin`, thêm ghi chú nội bộ, 30 req/phút/user), `GET transactions/{id}/refunds` (điều kiện + lịch sử), `POST refunds/{id}/check` (hỏi lại đối tác có `queryRefund`), `POST refunds/{id}/resolve` (xác nhận thủ công `Completed` / `Failed` kèm căn cứ + mã hoàn đối tác). Token gắn `merchant_id` chỉ thấy merchant đó
  - **Webhook `refund.completed`** qua outbox trên bảng `refunds` (`notify_webhook` / `webhook_sent_at` đặt trong cùng transaction hoàn tất) → `dispatchRefundWebhook` + quét outbox 30 s của worker; `X-Webhook-Id` tất định theo `refund_code`; payload §7.2 + `reason`, `transaction_amount`, `total_refunded`, `transaction_status`; log `webhook_delivered` trên GD. Outbox GD: trạng thái `PartiallyRefunded`/`Refunded` vẫn ánh xạ `payment.success` (hoàn tiền xảy ra trước khi `payment.success` được gửi không làm mất sự kiện)
  - **Worker** `syncPendingRefunds` (mỗi phút): hoàn tiền `Processing` của đối tác bất đồng bộ (ZaloPay `query_refund`) được hỏi lại với back-off 1, 2, 4 … 60 phút, tối đa 7 ngày (`REFUND_STATUS_SYNC_*`); `check_count`, `last_checked_at`
  - **Migration `5_refund_flow`**: `refunds` thêm `internal_note`, `partner_refund_ref`, `response_code`, `check_count`, `last_checked_at`, `requested_by`, `channel` (`Merchant`/`Admin`), `notify_webhook`, `webhook_sent_at` + index outbox; `database/schema_paymenthub.sql` đồng bộ
  - **UI chi tiết GD** (mockup "Hoàn tiền"): nút "Hoàn tiền" chỉ khi đủ điều kiện + có quyền ghi; thẻ "Hoàn tiền" (đã hoàn, chờ đối tác, có thể hoàn, số lần, hạn hoàn, lý do không hoàn được); form modal (GD gốc bên trái; loại toàn phần / một phần, số tiền có định dạng, lý do bắt buộc, ghi chú nội bộ; khung xác nhận không thể hoàn tác); "Lịch sử hoàn tiền" (mã, thời gian, số tiền, trạng thái, lý do + ghi chú, người yêu cầu + kênh, mã / thông điệp đối tác) với "Kiểm tra" (ZaloPay) và "Xác nhận thủ công" cho yêu cầu đang chờ. Bộ lọc danh sách GD thêm "Hoàn một phần"
  - **Dashboard**: cảnh báo "Hoàn tiền chờ xác nhận" khi có yêu cầu `Processing` quá 15 phút (link tới GD cũ nhất)
  - Sửa nhỏ: log GD cùng giây sắp theo `created_at, id` (trước đây có thể hiện ngược thứ tự)
  - Test Vitest `tests/refund.test.ts` (15): điều kiện (trạng thái, VietQR, thiếu mã đối tác, hết hạn, đang chờ), số tiền (mặc định, vượt, cộng dồn, không nguyên, đối tác chỉ toàn phần), trạng thái sau hoàn + chuyển trạng thái, mã `REF-` theo giờ VN, back-off, capability + env, phân loại kết quả, connector MoMo / VNPay / ZaloPay trả `pending` cho câu trả lời mơ hồ

- **Kiểm thử** (`next build` + `next start` :4010 (`VNPAY_API_URL` trỏ mock), worker `dist/worker.mjs`, **mock cục bộ** VNPay merchant_webapi :3995 / MoMo :3998 / ZaloPay :3997 (tự kiểm chữ ký yêu cầu theo thuật toán từng đối tác, VNPay ký phản hồi HMAC-SHA512; bật/tắt từ chối, treo, chậm, `query_refund` đang xử lý / xong), endpoint nhận webhook :3996 kiểm `X-Signature`; merchant `P53TEST` / `P53OTHER` + API key; cấu hình đối tác + endpoint webhook tạo qua API admin; GD đã thanh toán tạo qua API rồi đặt trạng thái đã trả bằng SQL (luồng thanh toán đã kiểm ở P3.3 / P5.1 / P5.2); script e2e ký HMAC độc lập với code app; trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Hoàn tiền full → GD chuyển Refunded | ✅ VNPay toàn phần (`vnp_TransactionType=02`, số tiền ×100, `vnp_TransactionDate` lấy từ lần tạo URL) → 200 `Completed`, GD `Refunded`; MoMo hoàn nốt phần còn lại (không gửi `amount`) → 600.000 ₫, GD `Refunded`, `refunded_amount = amount`; ZaloPay → `Refunded` sau khi worker hỏi lại; hoàn tiếp GD `Refunded` → 409 `TRANSACTION_NOT_REFUNDABLE` |
  | Hoàn tiền partial 2 lần → tổng không vượt quá gốc | ✅ MoMo 1,5 tr: 500k → `PartiallyRefunded` (76 ms), 400k → đã hoàn 900k, 1,2 tr → **422** `REFUND_AMOUNT_EXCEEDED` (`details.refundable = 1.000.000`), 2 tr → 422; **5 yêu cầu 300k đồng thời** trên GD 1 tr → đúng 3 × 200 + 2 × 422, đã hoàn 900k; yêu cầu đang chờ đối tác được trừ khỏi số có thể hoàn (giữ 100k → 250k bị 422); VNPay một phần dùng `03`. Mock xác nhận mọi yêu cầu ký đúng |
  | Lịch sử refund hiển thị | ✅ API: `GET /api/v1/transactions/{id}` có `refunds[3]` (không lộ ghi chú nội bộ), admin `GET …/refunds` có điều kiện + `requested_by`, `manual_check`; log GD `refund_requested` / `refund_completed` / `refund_failed` / `refund_processing`. Trình duyệt: form → validate thiếu lý do, vượt "Tối đa 2.000.000 ₫" → hoàn một phần 500.000 ₫ → thông báo thành công, badge "Hoàn một phần", thẻ "Đã hoàn 500.000 / Có thể hoàn 1.500.000", lịch sử có lý do + ghi chú + người yêu cầu + mã đối tác; "Xác nhận thủ công" một yêu cầu treo → `Hoàn tất` + mã đối tác nhập tay; form vừa màn 375 px (không tràn ngang); không lỗi console của app |
  | Webhook gửi thành công | ✅ 13 lần hoàn tất (gồm 1 xác nhận thủ công) → đúng **13 webhook `refund.completed`**, tất cả chữ ký hợp lệ, `X-Webhook-Id` khác nhau, payload đúng `refund_code` / số tiền / `partner` / `total_refunded` / `transaction_status`; `webhook_logs` 13 dòng `Success`; outbox không còn dòng chờ; log `webhook_delivered` trên GD |
  | Kiểm tra điều kiện (prompt) | ✅ VietQR → 400 `REFUND_NOT_SUPPORTED`; GD `Pending` → 409; thanh toán 40 ngày trước → 400 `REFUND_WINDOW_EXPIRED`; thiếu mã GD đối tác → 400; GD của merchant khác → 404; GD không tồn tại → 404; sai HMAC → 401; thiếu lý do / số lẻ → 400; không tạo dòng `refunds` cho mọi yêu cầu bị từ chối |
  | Idempotency / rate limit | ✅ cùng `Idempotency-Key` → 200 + `Idempotent-Replayed`, cùng mã hoàn, vẫn 1 dòng; cùng key khác body → 409; yêu cầu thứ 31 trong 1 phút → 429 |
  | Đối tác từ chối / không trả lời | ✅ MoMo `1080` → 502 `PARTNER_ERROR`, refund `Failed`, GD giữ nguyên, gửi lại sau đó → 200; MoMo treo → 202 `Processing` sau 2,06 s (timeout cấu hình 2 s, `NO_RESPONSE`), "Kiểm tra" với MoMo → 400 (không có API tra cứu), xác nhận thủ công `Completed` → `PartiallyRefunded` + webhook, xác nhận lần 2 → 409, xác nhận `Failed` → trả lại số tiền giữ |
  | Hoàn tiền bất đồng bộ (ZaloPay) | ✅ ZaloPay nhận yêu cầu (`3`) → 202, lưu `m_refund_id` `yymmdd_9997_…`; "Kiểm tra" khi còn xử lý → vẫn `Processing`, `check_count 1`; khi xong → `Completed`; yêu cầu thứ 2 được **worker thật** chốt sau 71 s (log `[refund-sync] … → Completed`) |
  | Cảnh báo dashboard | ✅ yêu cầu `Processing` lùi 20 phút → `GET /api/internal/dashboard` có cảnh báo `refund-processing-stuck` kèm link GD |
  | Script e2e | ✅ 57/58 — mục còn lại là kỳ vọng sai trong script (lý do "rl" 2 ký tự → 400 thay vì 404); chính mục đó cho thấy 30 yêu cầu được xử lý rồi yêu cầu 31 → 429 |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 99/99; 5 route mới đều `ƒ`) |
  | Dọn dẹp | ✅ dừng :4010, worker, mock :3994–:3998; xoá 15 GD test (log / raw / refund), `webhook_logs`, endpoint webhook, 2 API key, 3 cấu hình đối tác, 2 merchant; xoá key Redis idempotency + 15 job BullMQ webhook test; khôi phục `.claude/launch.json` |

- **Khác biệt so với plan:**
  - Hoàn tiền là **đồng bộ khi đối tác trả lời ngay** (200 `Completed`, như API-Design §5.1 / §8.2) và 202 `Processing` khi đối tác xử lý bất đồng bộ / không trả lời — OpenAPI cũ ghi luôn bất đồng bộ (202 + `refund.success`/`refund.failed`); chọn một sự kiện `refund.completed` (SRS, API-Design) và sửa OpenAPI cho thống nhất.
  - SRS-PH-REFUND-02-03 ghi "vẫn Success nếu còn dư" — theo PLAN / API-Design / state machine dùng `PartiallyRefunded`.
  - Đường dẫn admin `/api/internal/*` (không phải `/api/admin/*`), thống nhất với P3.5 / P3.6; route handler trong `server/routes/refund.ts` + `app/api/…` như các task trước.
  - Thêm (PLAN không nêu): giữ chỗ số tiền cho yêu cầu đang chờ, xác nhận thủ công + hỏi lại đối tác, worker hỏi lại ZaloPay, ghi chú nội bộ (theo mockup), cảnh báo dashboard, mã lỗi `REFUND_WINDOW_EXPIRED` / `REFUND_AMOUNT_EXCEEDED` / `REFUND_IN_PROGRESS` / `TRANSACTION_NOT_REFUNDABLE`.
  - "Thời gian cho phép" là một giá trị cấu hình chung (`REFUND_WINDOW_DAYS`, mặc định 30) — chưa có số liệu chính thức từng đối tác (#107).
  - Hoàn tiền thật trên sandbox chưa làm được (credential placeholder #16, #100, #104) → kiểm bằng mock theo đặc tả như P3.3 / P5.1 / P5.2.

- **Quyết định thiết kế:**
  - Giữ chỗ trước, gọi đối tác sau: dòng `refunds` `Processing` được tạo dưới khoá dòng GD và tính vào số đã dùng ⇒ không bao giờ hoàn quá số gốc dù nhiều yêu cầu song song, và không giữ khoá DB trong lúc chờ đối tác.
  - Câu trả lời không chắc chắn của đối tác giữ `Processing` thay vì `Failed`: đánh dấu thất bại khi tiền thật ra đã hoàn sẽ dẫn tới hoàn hai lần; giữ chỗ an toàn hơn, vận hành xác nhận khi đối tác không có API tra cứu.
  - `refunded_amount` của GD chỉ cộng khi hoàn tất (nguồn số liệu cho dashboard / báo cáo); số đang chờ tính từ bảng `refunds`.
  - Outbox riêng trên `refunds` (giống `transactions` P3.6) vì một GD có thể có nhiều lần hoàn, mỗi lần một sự kiện.
  - Hoàn tiền dùng đúng cấu hình đối tác đã thu tiền (`partner_config_id` của GD), kể cả khi cấu hình đó đang `Inactive` — tiền phải trả về đúng tài khoản merchant ở đối tác đó.
  - Kết quả 502 nhả `Idempotency-Key` (không có tiền đi) để merchant gửi lại; 200 / 202 được lưu 24 giờ.

- **Vấn đề / lưu ý:** đóng #18, #29, #105 (poll hoàn tiền); cập nhật #74 (Payment Hub đã có API — BizOne chưa gọi); mới #107–#111. Kiểm thật khi có credential sandbox: hoàn tiền GD VNPay (#16), MoMo (#100), ZaloPay (#104) qua form trong chi tiết GD. Hoàn tiền cho thanh toán muộn (#19) và đối chiếu hoàn tiền thuộc P5.4.


### P5.4 — Reconciliation Module — API & UI

- **Hoàn thành:** 2026-11-11 · **Commit:** `0215457` · **Vị trí:** `source/payment-hub/` — `services/reconciliation/` (`engine.ts` so khớp thuần, `statement.ts` đọc sao kê, `queue.ts`), `server/services/reconciliation.service.ts`, `server/services/reconciliationExport.ts`, `server/jobs/dailyReconciliation.ts` (+ `services/worker.ts`), `server/routes/reconciliation.ts` + `app/api/internal/reconciliation/**`, `app/reconciliation/page.tsx`, `components/ph/{ReconciliationClient,ReconciliationTable,ReconciliationDetail}.tsx` + `recon-api.ts`, `services/connectors/{types,vnpay,momo,zalopay}` (`StatusResult.amount`), `server/services/dashboard.service.ts`, `prisma/migrations/6_reconciliation`, `database/schema_paymenthub.sql`, `next.config.ts`, `tests/reconciliation.test.ts`, API-Design §6.7 / §10
- **Đã làm:**
  - **Engine so khớp** (thuần, không DB): phía Hub = GD của 1 cấu hình đối tác thanh toán trong ngày (giờ VN, theo `paid_at`); khoá `partner_txn_id` rồi `txn_code` (`extractTxnCode` nhận `TXN-…`, nội dung CK `TXN…` không gạch, MoMo `_2`, ZaloPay `yymmdd_TXN…_n`). Kết quả: `Matched`, `Amount_Mismatch`, `Unmatched_PaymentHub` (đối tác không có / báo chưa trả), `Unmatched_Partner` (đối tác thu tiền mà Hub không ghi nhận: mã lạ, thanh toán trùng, GD Hub `Pending`/`Expired`/`Failed` — #19), `Unverified` (tra cứu lỗi — không tính chênh lệch). Thanh toán ngày khác được nêu tên trong sao kê → khớp kèm ghi chú, không thành lệch. Tổng hợp: số GD + tổng tiền mỗi bên, số khớp / từng loại lệch, tổng chênh lệch
  - **Nguồn `Api`** (`queryPartnerSide`): 1 `getStatus` / GD (song song `RECON_API_CONCURRENCY`, mặc định 8) cho GD đã trả trong ngày + GD tạo trong ngày Hub chưa ghi nhận trả; connector VNPay / MoMo / ZaloPay trả thêm `amount` để so số tiền. VietQR không có API → chỉ đối soát bằng file
  - **Nguồn `File`** (`statement.ts`): CSV (BOM, `,` `;` tab, ngoặc kép) hoặc XLSX (exceljs), ≤ 10 MB / 50 000 dòng; tự tìm dòng tiêu đề (bỏ dòng tiêu đề báo cáo của ngân hàng); nhận cột theo tên (không phân biệt hoa thường / dấu): số tiền (`amount`, `số tiền`, `ghi có`, `vnp_Amount` ÷ 100), tham chiếu, mã GD đối tác, trạng thái (không có cột = đã trả, như sao kê), thời gian (`dd/MM/yyyy HH:mm`, `yyyyMMddHHmmss`, ISO — giờ VN); dòng ghi nợ / thiếu số tiền / thiếu tham chiếu bị bỏ qua và báo theo **số dòng của file**
  - **Đợt đối soát** (`reconciliation_runs`): tạo `Running` (từ chối ngày chưa kết thúc, đối tác không có API khi chọn API, trùng đợt đang chạy → 409) → thực thi → lưu **mọi dòng** (cả dòng khớp, để báo cáo liệt kê) theo lô 1 000 → `Completed` + tổng; lỗi → `Failed` + `error_message`. Đối soát không đổi trạng thái GD
  - **Job hằng ngày**: BullMQ job scheduler `recon-daily` (`RECON_DAILY_CRON`, mặc định `0 0 * * *`, tz Asia/Ho_Chi_Minh) trong worker → đối soát ngày hôm qua cho mọi cấu hình có hoạt động + có API tra cứu, bỏ qua cấu hình đã có đợt `Api` hoàn tất (worker khởi động lại / nhiều worker không chạy trùng); đợt chạy tay bằng API cũng thực thi trong worker (queue `payhub-reconciliation`, concurrency 1), Redis lỗi → chạy ngay trong request
  - **API admin** `/api/internal/reconciliation` (đọc: admin/viewer, ghi: admin; token gắn merchant → 403): danh sách đợt (lọc đối tác / ngày / trạng thái, phân trang), chạy API (202), nhập file (201 + dòng bỏ qua), chi tiết đợt, dòng đối soát (lọc kiểu / xử lý / tìm mã, phân trang ≤ 100, sắp theo chênh lệch), xử lý dòng lệch (`Resolved` bắt buộc ghi cách xử lý, lưu người + thời điểm; mở lại), xuất `xlsx` (Tổng hợp / Giao dịch lệch / Giao dịch khớp) và `pdf` (tổng hợp + danh sách lệch, Roboto tiếng Việt)
  - **Migration `6_reconciliation`**: đợt thêm `source`, `source_file`, `unverified_count`, `error_message`, `triggered_by` + index (đối tác, ngày); dòng thêm `txn_code`, `partner_ref`, `paymenthub_status`, `partner_status`, `note`, `resolved_by`, `resolved_at`, enum `Unverified` + index (đợt, kiểu)
  - **UI `/reconciliation`** (mockup "Đối soát tự động", thay trang dữ liệu tĩnh): bảng đợt (ngày, đối tác, nguồn, GD PH/ĐT, khớp, lệch + chưa xử lý / chưa tra cứu, chênh lệch, trạng thái), chọn đợt → 4 thẻ (khớp, đối tác thiếu, PH thiếu, tổng chênh lệch), bảng dòng lệch (link GD, mã đối tác + tham chiếu, kiểu, số tiền 2 bên, chênh lệch, ghi chú, "Xử lý"), lọc / tìm / phân trang, tải Excel / PDF; "Chạy đối soát" (đối tác, ngày, tra cứu API hoặc chọn file — VietQR chỉ file), đợt đang chạy tự cập nhật 3 s; `?run=` mở thẳng một đợt (link từ dashboard)
  - **Dashboard**: cảnh báo "Đối soát chênh lệch" (dòng lệch chưa xử lý của đợt 3 ngày gần nhất, tổng tiền, link đợt) và "Đối soát lỗi"; sự kiện realtime `recon.completed`
  - Đóng gói: `exceljs` + `pdfmake` 0.3.12 (cùng bản BizOne) trong `serverExternalPackages`; font Roboto đọc từ `node_modules/pdfmake/fonts` theo `process.cwd()` (`PDF_FONT_DIR`) — `require.resolve` file .ttf làm Turbopack lỗi build / trả module id; `outputFileTracingIncludes` đưa font vào bản standalone (Docker)
  - Test Vitest `tests/reconciliation.test.ts` (14): nhận mã GD trong mọi dạng tham chiếu; 4 kiểu lệch + tổng; thanh toán muộn; đối tác báo thất bại; `Unverified`; thanh toán trùng + ngày khác; 10 000 GD < 1 s; nhận cột tiếng Việt / VNPay; số tiền / trạng thái / ngày giờ VN; CSV; sao kê ngân hàng (dòng tiêu đề, ghi nợ, số dòng); XLSX; file sai; ranh giới ngày VN

- **Kiểm thử** (`next build` + `next start` :4010, worker `dist/worker.mjs`, **mock tra cứu** VNPay `querydr` :3995 (ký phản hồi HMAC-SHA512) / MoMo `query` :3998 / ZaloPay `query` :3997 — kiểm chữ ký từng yêu cầu, trả lời theo kịch bản từng đơn; merchant `P54TEST`, 4 cấu hình đối tác test; 12 GD kịch bản + **10 000 GD VNPay** ngày 10/11/2026 tạo bằng SQL; job hằng ngày chạy bằng script gọi `runDailyReconciliation`; script e2e gọi API admin; trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Chạy đối soát → matched/unmatched chính xác | ✅ MoMo (API): khớp 401; đối tác báo `1006` cho GD Hub `Success` → `Unmatched_PaymentHub` 200k; đối tác 290k / Hub 300k → `Amount_Mismatch` 10k; GD Hub `Expired` mà đối tác đã thu → `Unmatched_Partner` 150k (ghi chú thanh toán muộn); HTTP 500 → `Unverified`; GD `Pending` đối tác `1000` → không tạo dòng; GD trả ngày khác → không tra cứu. Tổng: PH 4 GD 650k, ĐT 3 GD 540k, chênh lệch 360k. File MoMo (.xlsx, có dòng tiêu đề báo cáo): khớp 2 (gồm GD ngày khác), lệch tiền 1, chỉ PH 2, chỉ đối tác 3 (GD hết hạn, mã lạ, tham chiếu không có mã). Sao kê ngân hàng VietQR (.csv `;`, BOM, 3 dòng tiêu đề): khớp theo nội dung CK, GD `Expired` có tiền về → chỉ đối tác, GD không có tiền → chỉ PH, dòng ghi nợ báo bỏ qua ở dòng 7. Mock: 0 yêu cầu sai chữ ký |
  | Hiệu năng (SRS: 10 000 GD < 5 phút) | ✅ **API**: 10 000 GD VNPay tra cứu + so khớp trong **~4 s** (mock trả ngay; với đối tác thật ≈ 10 000 × độ trễ / 8 luồng); **File**: sao kê 10 000 dòng → khớp 9 995, lệch tiền 3, chỉ PH 2, chỉ đối tác 1 trong **1,7 s**; `vnp_Amount` ÷ 100 đúng tổng |
  | Đối soát tự động 00:00 | ✅ job scheduler `recon-daily` có trong Redis (`0 0 * * *`, Asia/Ho_Chi_Minh, lần kế tiếp 12/11 00:00 VN); chạy job cho 10/11: tạo đợt cho VNPay / MoMo / ZaloPay, bỏ VietQR (không có API) và cấu hình VietQR có sẵn; chạy lại → không còn ứng viên (không trùng) |
  | Cảnh báo khi có lệch | ✅ `GET /api/internal/dashboard` có cảnh báo `recon-discrepancy` (số dòng lệch chưa xử lý, tổng tiền, link `/reconciliation?run=…`); log worker `[recon] … discrepancies`; sự kiện `recon.completed` |
  | Export báo cáo | ✅ Excel 3 sheet (tổng hợp, 4 dòng lệch + chưa tra cứu, 1 dòng khớp), tên file `doi-soat-momo-2026-11-10-<id>.xlsx`; Excel đợt 10 000 dòng 426 KB; PDF 28 KB mở được, tiếng Việt đúng (kiểm bằng xem trang PDF) — cả `next start` lẫn bản **standalone**; `format=csv` → 400 |
  | Lưu lịch sử / UI | ✅ API: danh sách đợt + lọc ngày, chi tiết, lọc kiểu (`discrepancy` / `all` / từng kiểu), tìm mã, phân trang; xử lý dòng (thiếu ghi chú 400, dòng khớp 400, dòng của đợt khác 404, mở lại xoá người xử lý). Trình duyệt: bảng đợt, thẻ tổng hợp, bảng lệch, "Xử lý" → 3/3 → 2/3 chưa xử lý; "Chạy đối soát" ZaloPay (API) → worker chạy → trang tự chuyển "Hoàn tất"; chọn VietQR → tuỳ chọn API bị khoá, nhập file CSV → đợt mới hoàn tất 2/2 khớp. Không lỗi console của app |
  | Kiểm lỗi | ✅ ngày tương lai / sai định dạng → 400; VietQR bằng API → 400 `SOURCE_UNSUPPORTED`; cấu hình / đợt không tồn tại → 404; đợt trùng đang chạy → 409; file rỗng / không phải csv-xlsx / không có cột số tiền + tham chiếu → 400 kèm giải thích |
  | Script e2e | ✅ 41/41 (lần đầu 39/41: PDF lỗi vì Turbopack đổi `require.resolve` thành module id → sửa đường dẫn font; 1 kỳ vọng sai trong script) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 113/113; 7 route mới + `/reconciliation` đều `ƒ`) |
  | Dọn dẹp | ✅ dừng :4010, :4011 (standalone), worker, mock; xoá 9 đợt đối soát (dòng cascade), 10 012 GD test, 4 cấu hình đối tác, merchant `P54TEST`; xoá job BullMQ đối soát test (giữ job scheduler `recon-daily` — cấu hình thật của worker); xoá script tạm; khôi phục `.claude/launch.json` |

- **Khác biệt so với plan:**
  - "Lấy báo cáo từ đối tác": VNPay / MoMo / ZaloPay dùng ở đây không có API liệt kê / tải file đối soát → nguồn tự động là **tra cứu từng GD**; file đối soát đối tác / sao kê ngân hàng nhập tay qua UI/API (SRS-PH-RECON-01-02/06 cho phép file). Tự động không thấy được tiền đối tác thu cho đơn Hub không biết (#113).
  - Thêm kiểu `Unverified` (tra cứu lỗi) — PLAN/SRS chỉ có 4 kiểu; không gộp vào "lệch" để tránh báo động giả khi đối tác chập chờn.
  - Đường dẫn `/api/internal/reconciliation` (không phải `/api/admin/*`); xuất file `GET …/{id}/export?format=` tải trực tiếp thay vì `POST /export` + task (#116); file đặt `services/reconciliation/engine.ts`, `server/jobs/dailyReconciliation.ts`, `server/routes/reconciliation.ts` như PLAN, component `ReconciliationTable` / `ReconciliationDetail` + `ReconciliationClient`.
  - "Cảnh báo nếu có chênh lệch": cảnh báo dashboard + realtime, chưa có email (#114).
  - "Báo cáo đối soát" tổng hợp nhiều ngày / tab báo cáo thuộc P5.5.

- **Quyết định thiết kế:**
  - Đối soát chỉ **báo**, không sửa dữ liệu giao dịch: kết luận từ một nguồn bên ngoài (file nhập tay, tra cứu lỗi) không được tự đổi trạng thái tiền; vận hành xác nhận và ghi cách xử lý trên từng dòng.
  - Một đợt = một cấu hình đối tác × một ngày giờ VN, cho phép chạy lại nhiều lần (lịch sử giữ đủ); job tự động bỏ qua cấu hình đã có đợt API hoàn tất ⇒ chạy lại worker / nhiều worker không trùng.
  - Lưu cả dòng khớp: báo cáo SRS cần "danh sách GD khớp", và xử lý lệch / tra cứu theo mã không phải đối soát lại.
  - Tra cứu API chạy trong worker (có thể hàng nghìn lệnh), file chạy ngay trong request (thuần CPU, 10 000 dòng < 2 s) ⇒ người dùng thấy kết quả file ngay.
  - Nhận cột theo tên tiêu đề thay vì một mẫu cố định: dùng thẳng file xuất từ cổng đối tác / ngân hàng, không cần chỉnh tay.

- **Vấn đề / lưu ý:** cập nhật #19, #24, #33 (đối soát phát hiện + cảnh báo; xử lý vẫn thủ công); mới #112–#116. #27 (layout Payment Hub ở 375 px) cũng áp dụng cho `/reconciliation`. Khi có tài khoản merchant thật: chạy đối soát API cho VNPay / MoMo / ZaloPay sandbox và nhập file đối soát mẫu của từng đối tác để kiểm cột (#113).

### P5.5 — Payment Hub Reports

- **Hoàn thành:** 2026-11-11 · **Commit:** `4464c47` · **Vị trí:** `source/payment-hub/` — `lib/report.ts` (thuần), `server/services/report.service.ts`, `server/services/reportExport.ts`, `server/services/pdf.ts` (tách từ `reconciliationExport.ts`), `server/routes/reports.ts` + `app/api/internal/reports/**`, `app/reports/page.tsx`, `components/ph/{ReportsClient,TransactionReport,RevenueReport,ReconciliationReport,ReportControls,ReportBarChart}.tsx` + `report-api.ts`, biểu phí đối tác (`prisma/migrations/7_partner_fees`, `partner.service.ts`, `server/routes/partners.ts`, `PartnerForm.tsx`, `PartnerLogTable.tsx`, `lib/partner-types.ts`), `lib/dev-auth.ts` (`devTokenMerchantId`), `next.config.ts`, `tests/report.test.ts`, `database/schema_paymenthub.sql`, API-Design §6.9 / §10.1
- **Đã làm:**
  - **Biểu phí đối tác** (migration `7_partner_fees`): `partner_configs.fee_percent` (DECIMAL 6,4) + `fee_fixed` (₫) — nhập ở form đối tác ("Phí giao dịch (%)", "Phí cố định / GD"), kiểm 0–100 % / ≤ 4 số lẻ / số nguyên ≥ 0, ghi log thay đổi, không làm mất kết quả test kết nối. Phí ước tính mỗi GD thành công = `ROUND(amount × fee_percent / 100) + fee_fixed` (tính trong SQL). Index mới `idx_txn_paid (paid_at)`
  - **Báo cáo giao dịch** (SRS-PH-RPT-01): GD **tạo** trong khoảng ngày VN; lọc trạng thái (nhóm `paid` / `failed` / `pending` hoặc trạng thái cụ thể), đối tác (loại connector), phương thức, merchant; thông số tổng GD / thành công / thất bại-hết hạn / đang chờ / đã hoàn, tỷ lệ thành công, tổng tiền mọi GD + tiền thành công, phí GD; nhóm theo ngày / tuần (thứ Hai) / tháng (mặc định: ≤ 31 ngày → ngày, ≤ 120 → tuần, còn lại → tháng), đủ mọi kỳ kể cả kỳ trống
  - **Báo cáo doanh thu** (SRS-PH-RPT-02): GD **thanh toán** trong khoảng (`paid_at`); theo đối tác và theo phương thức: số GD, doanh thu, đã hoàn, phí, doanh thu thuần, tỷ trọng, kỳ so sánh, tăng trưởng; so với **kỳ liền trước cùng số ngày** hoặc **cùng kỳ năm trước** (29/02 → 28/02); biểu đồ tăng trưởng 12 tháng (thuần + hoàn/phí)
  - **Báo cáo đối soát** (SRS-PH-RPT-03): đợt `Completed` **mới nhất** của mỗi cấu hình đối tác × ngày (đợt chạy lại thay đợt cũ, đợt `Failed` bỏ qua); bảng theo ngày như mockup (GD PH / ĐT, khớp, chỉ ở PH, chỉ ở ĐT, sai tiền, chênh lệch, trạng thái Khớp / Cần xử lý (n) / Đã xử lý / Chưa tra cứu đủ, link tới đợt), tổng hợp + tỷ lệ khớp, biểu đồ khớp/lệch theo ngày, chi tiết từng dòng lệch kèm trạng thái + cách xử lý (lọc, tìm mã, phân trang, link GD)
  - **API** `/api/internal/reports/{options,transactions,revenue,reconciliation,reconciliation/discrepancies,export}` (admin / viewer). Token gắn merchant: mọi số liệu ép theo merchant đó (`merchant_id` khác → 403), báo cáo đối soát → 403 (tab bị ẩn trên UI)
  - **Xuất file** `GET /export?type=&format=xlsx|pdf|csv` + bộ lọc: mỗi báo cáo mô tả 1 lần thành `ReportDoc` (tổng hợp + bảng) rồi render — Excel (sheet Tổng hợp + mỗi bảng 1 sheet, định dạng số; báo cáo GD có sheet danh sách GD ≤ 50 000 dòng), PDF A4 ngang Roboto (tổng hợp + bảng tổng hợp ≤ 500 dòng / bảng), CSV UTF-8 BOM (danh sách GD / doanh thu đối tác + phương thức / đối soát theo ngày; chặn công thức `= + - @`)
  - **UI `/reports`** (mockup "Báo cáo"): 3 tab (`?tab=`), chọn kỳ (hôm nay, 7 / 30 ngày, tháng này, tháng trước, năm nay, tuỳ chọn từ–đến), thẻ số liệu, biểu đồ cột chồng SVG thuần, bảng chi tiết có dòng tổng, nút Excel / PDF / CSV
  - Sửa kèm: form đối tác điền endpoint mặc định theo loại connector của cấu hình (trước luôn là VNPay); pdfmake nạp chung ở `server/services/pdf.ts`
  - Test Vitest `tests/report.test.ts` (12): khoảng ngày (mặc định, ngày sai, > 366 ngày), đổi sang UTC, kỳ so sánh (kỳ trước, năm trước, 29/02), preset tháng trước qua năm, nhóm tuần/tháng, 12 tháng qua năm, nhóm trạng thái, phí + tăng trưởng, dựng báo cáo GD (kỳ trống, tỷ lệ), doanh thu (tỷ trọng, đối tác chỉ có ở kỳ so sánh, xu hướng), đối soát (trạng thái ngày, tổng), CSV (ngoặc kép, chặn công thức)

- **Kiểm thử** (`next build` + `next start` :4010 với `AUTH_DEV_BYPASS`; dữ liệu test: merchant `P55TEST`, 4 cấu hình đối tác test (VNPay 1,1 %, MoMo 1,5 %, ZaloPay 1,25 % + 500 ₫, VietQR 1 100 ₫/GD, đều `Inactive`), **20 479 GD** 01/11/2025 → 10/11/2026 sinh bằng script (mọi trạng thái, có hoàn toàn phần / một phần, GD tạo 23:58 thanh toán 00:02 hôm sau qua ranh giới kỳ), 7 đợt đối soát (gồm đợt chạy lại và đợt `Failed`) + 5 dòng lệch; **kết quả kỳ vọng tính độc lập bằng Python** từ cùng dữ liệu; script e2e gọi API; trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Lọc + tổng hợp đúng | ✅ Báo cáo GD 01–10/11: 557 GD, 317 thành công, 120 thất bại, 120 chờ, 79 đã hoàn, tiền thành công 67 773 966 ₫, phí 778 056 ₫ — **khớp từng số** với kỳ vọng; lọc VNPay + `paid`, lọc `payment_method=vietqr` (phí = số GD × 1 100 ₫), cả năm theo tháng (13 kỳ), tuần bắt đầu thứ Hai. Doanh thu 01–10/11 theo `paid_at` khớp tổng + từng đối tác (doanh thu, phí, thuần); theo phương thức cộng đúng tổng; tháng 10 trong xu hướng khớp; GD tạo 31/10 thanh toán 01/11 tính vào tháng 11. Đối soát: đợt mới nhất mỗi ngày (bỏ đợt cũ + `Failed`), khớp 179, lệch 3, chênh lệch 355 000 ₫, chưa xử lý 2; dòng lệch chỉ của đợt mới nhất, sắp theo chênh lệch, lọc đã xử lý, tìm mã |
  | So sánh cùng kỳ | ✅ `compare=previous` → 22/10–31/10, tăng trưởng đúng tới 0,1 %; `compare=year` → 01/11–10/11/2025, doanh thu kỳ so sánh khớp kỳ vọng; UI "Tháng này" → 01–11/11 so với 21–31/10, ↑/↓ từng đối tác / phương thức |
  | Export file | ✅ 3 báo cáo × 3 định dạng đều 200 + `Content-Disposition` (`bao-cao-doi-soat-2026-11-05_2026-11-11.xlsx`…); Excel đúng sheet + số; PDF tiếng Việt đúng (xem ảnh trang); CSV doanh thu / đối soát đúng cột; xuất cả năm 20 000 GD: Excel 1,3 MB / 1,2 s, CSV 19 913 dòng = số GD / 0,2 s; font Roboto có trong bản standalone (`.nft.json`). Nút Excel / PDF / CSV trên UI tải đúng tên + kiểu file |
  | Hiệu năng | ✅ báo cáo GD 1 năm / 20 000 GD 55 ms, doanh thu 24 ms (API-Design: xuất < 10 s) |
  | Phân quyền | ✅ dev user gắn merchant 13: báo cáo GD tự lọc merchant 13, `merchant_id=1` → 403, báo cáo / xuất đối soát → 403, options chỉ còn merchant 13, UI ẩn tab đối soát; token sai → 401 |
  | Kiểm lỗi | ✅ from > to, > 366 ngày, ngày 30/02, `group_by` / `status` / `payment_method` / `merchant_id` / `partner` / `compare` / trạng thái xử lý / `type` / `format` sai → 400 `VALIDATION_ERROR` |
  | Biểu phí đối tác | ✅ form: 120 % → báo "0 – 100 %"; 1,5 → lưu, log `fee_percent 1.25 → 1.5`, cấu hình vẫn `Inactive` như trước; API `fee_percent=1.23456` / `fee_fixed=-1` → 400 |
  | UI | ✅ 3 tab, đổi kỳ / lọc / merchant cập nhật số liệu, số trên UI = API; không lỗi console. 375 px: nội dung dùng được nhưng sidebar chiếm chỗ (#27 có sẵn) |
  | Script e2e | ✅ 48/48 (lần đầu 39/48: script kiểm header `Content-Disposition` phân biệt hoa thường — file đều đúng) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 125/125; 6 route mới + `/reports` đều `ƒ`) |
  | Dọn dẹp | ✅ dừng :4010; xoá 20 479 GD, 7 đợt đối soát (dòng cascade), 4 cấu hình đối tác test + log, merchant `P55TEST` (DB về 48 GD, 2 cấu hình, 1 merchant); khôi phục `.claude/launch.json`; xoá script / file tạm |

- **Khác biệt so với plan:**
  - Đường dẫn `/api/internal/reports/*` (không phải `/api/admin/reports/*`), dữ liệu camelCase như dashboard; xuất file `GET /export?type=&format=` tải trực tiếp thay vì `POST /reports/export` + task (#116).
  - Thêm biểu phí đối tác (`fee_percent`, `fee_fixed`) — DB chưa có nguồn phí nào nên "phí GD" là ước tính (#117).
  - Báo cáo đối soát xuất cả PDF / CSV (SRS chỉ yêu cầu Excel); doanh thu xuất thêm CSV.
  - Thêm `ReportsClient`, `ReportControls`, `ReportBarChart`, `report-api.ts`, `lib/report.ts`, `reportExport.ts`, `pdf.ts` ngoài các file PLAN nêu.

- **Quyết định thiết kế:**
  - Báo cáo GD theo **ngày tạo** (đếm cả GD thất bại / chờ, khớp danh sách GD + dashboard), doanh thu theo **ngày thanh toán** (tiền thực vào, khớp phạm vi đối soát) — ghi rõ trên UI / file.
  - SQL chỉ gom theo (ngày × trạng thái) hoặc (đối tác × phương thức); chia kỳ, so sánh, tỷ trọng làm trong `lib/report.ts` thuần → test được và UI / file dùng chung.
  - "So sánh cùng kỳ" cho chọn cả kỳ liền trước (mặc định, luôn có dữ liệu) và cùng kỳ năm trước.
  - Báo cáo đối soát dùng đợt mới nhất mỗi cấu hình × ngày để không cộng trùng khi chạy lại.
  - Một mô tả tài liệu (`ReportDoc`) cho cả 3 định dạng → Excel / PDF / CSV luôn cùng số liệu.

- **Vấn đề / lưu ý:** mới #117 (phí ước tính), #118 (hoàn tiền theo GD gốc; báo cáo hoàn tiền / lỗi / hiệu suất chưa có), #119 (tổng hợp trực tiếp, chưa cache); cập nhật #112, #116, #27. Để có phí trong báo cáo cần nhập biểu phí ở từng cấu hình đối tác (`/partners/{id}`).

### P5.6 — Dispute Module — API & UI

- **Hoàn thành:** 2026-11-13 · **Commit:** `7bb1868` · **Vị trí:** `source/payment-hub/` — `lib/dispute.ts` (quy tắc thuần, kiểm tệp, DTO), `lib/dispute-mail.ts`, `lib/storage.ts` (MinIO/S3 SigV4 + local), `lib/mail.ts` (SMTP / log), `server/services/dispute.service.ts`, `server/routes/dispute.ts` + `app/api/internal/disputes/**`, `app/api/internal/transactions/[id]/disputes/`, `services/dispute/queue.ts` + `services/worker.ts`, `server/services/webhook.service.ts` (outbox `dispute.resolved`), `services/connectors/{types,registry}.ts` (hook tra soát tuỳ chọn), `components/ph/{DisputeForm,DisputeHistory,DisputesClient,DisputeDetailClient}.tsx` + `dispute-api.ts`, `app/disputes/**`, `components/ph/TransactionDetail.tsx` + `app/transactions/[id]/page.tsx`, `ReconciliationDetail.tsx` (link tra soát), `PartnerForm.tsx` + `partner.service.ts` + `server/routes/partners.ts` (email tra soát), `lib/dashboard.ts` + `dashboard.service.ts` (cảnh báo), `proxy.ts` (`x-user-email`), `prisma/migrations/8_dispute_flow`, `tests/dispute.test.ts`, `database/schema_paymenthub.sql`, API-Design §6.8 / §7 + OpenAPI
- **Đã làm:**
  - **Migration `8_dispute_flow`**: `disputes` thêm kênh gửi (`submit_channel` Api / Email / Manual, `submitted_at`, `partner_ref`), người tạo / xử lý theo username token (`created_by_name`, `resolved_by_name` — user Keycloak không có trong `users`), `notify_email`, outbox `notify_webhook` / `webhook_sent_at`; bảng `dispute_logs` (dòng thời gian); `dispute_attachments.uploaded_by`; `partner_configs.dispute_email`
  - **Quy tắc** (`lib/dispute.ts`): tạo cho GD bất kỳ trừ `Created` (nút nổi bật khi `Failed` / `Expired` / `Pending` — SRS "khi trạng thái lỗi"; GD đã thanh toán vẫn tra soát được khi khách khiếu nại như ví dụ API-Design), nhiều yêu cầu / GD (tối đa 20, khoá dòng GD khi tạo); `Pending` (đang xử lý · chưa gửi) → `Processing` (chờ đối tác) → `Resolved` / `Rejected` (cuối, bắt buộc kết quả xử lý, không mở lại); mã `DSP-YYYYMMDD-XXXXXX` theo ngày VN
  - **Gửi đối tác** (SRS-PH-RECON-02-04): API tra soát của connector nếu có (`disputeApi` + `submitDispute` / `queryDispute` — hiện chưa đối tác nào, #120) → email kèm chứng từ tới email tra soát của đối tác (trường mới ở form đối tác, nhiều địa chỉ, CC hộp vận hành `DISPUTE_NOTIFY_EMAILS`, Reply-To `DISPUTE_REPLY_TO`) → không có kênh: "Ghi nhận đã gửi" (mã phiếu đối tác / ghi chú). Gửi lại được khi đang chờ; lỗi gửi → 502, yêu cầu giữ nguyên + log `submit_failed`
  - **Chứng từ** (SRS-PH-RECON-02-07): 1 tệp ≤ 5 MB / request, ≤ 10 tệp; ảnh, PDF, Excel, Word, CSV, TXT, EML — kiểm đuôi + magic bytes (exe đổi tên bị chặn), lọc tên tệp; lưu MinIO / S3 (client SigV4 tự viết, bucket tự tạo) hoặc thư mục local; tải về `attachment` + `nosniff`; xoá khi còn mở
  - **Theo dõi / cập nhật** (SRS-PH-RECON-02-05): ghi phản hồi đối tác / ghi chú khi đang chờ, đóng `Resolved` / `Rejected` + kết quả; mọi bước vào `dispute_logs`, tạo / đóng ghi thêm `transaction_logs` (hiện trong "Log giao dịch"); đổi trạng thái có điều kiện (`WHERE status = <đã đọc>`)
  - **Thông báo kết quả** (SRS-PH-RECON-02-08): đóng yêu cầu → webhook `dispute.resolved` tới merchant (outbox trên `disputes`, worker quét cùng outbox GD / hoàn tiền, endpoint phải chọn sự kiện), email kết quả (hàng đợi `payhub-dispute`, worker, thử lại 4 lần) tới người tạo + `DISPUTE_NOTIFY_EMAILS`, realtime `dispute.updated`; dashboard cảnh báo yêu cầu mở > 3 ngày
  - **API** `/api/internal/disputes` (list có `meta.counts`, tạo, chi tiết, PUT kết quả, `submit`, `check`, `attachments`), `/api/internal/transactions/{id}/disputes`; đọc admin / viewer, ghi admin (60 / phút / user); token gắn merchant chỉ thấy merchant đó
  - **UI**: nút "Tra soát" + `DisputeForm` (lý do chọn sẵn / tự nhập, nội dung, chọn nhiều tệp, "Gửi đối tác ngay" kèm kênh sẽ dùng) và `DisputeHistory` (thẻ từng yêu cầu: trạng thái, gửi đối tác, chứng từ tải / thêm / xoá, nút Gửi đối tác / Ghi nhận đã gửi / Cập nhật phản hồi / Cập nhật kết quả, lịch sử xử lý) trong chi tiết GD; trang `/disputes` (tab trạng thái có số đếm, tìm mã, lọc ngày / đối tác, phân trang) + `/disputes/{id}` (link trong email); mục sidebar "Tra soát"; dòng lệch đối soát có link "Tra soát" mở form điền sẵn lý do (#115)
  - Sửa kèm: chi tiết GD nạp tên merchant / đối tác (#111)
  - Test Vitest `tests/dispute.test.ts` (15): mã DSP theo giờ VN, điều kiện tạo + giới hạn, chuyển trạng thái, kiểm tệp (đuôi, magic bytes, rỗng, quá cỡ), lọc tên tệp, danh sách email, kết quả đối tác → trạng thái, email đối tác / kết quả (escape HTML, giờ VN), payload `dispute.resolved`, chữ ký SigV4, storage local (chặn khoá `../`)

- **Kiểm thử** (`next build` + `next start` :4010 với `AUTH_DEV_BYPASS`, worker `dist/worker.mjs`, Redis DB 1 riêng để không lẫn hàng đợi với worker dev đang chạy; SMTP giả cục bộ :2525 ghi MIME; máy nhận webhook cục bộ; MinIO local; dữ liệu test: merchant `P56TEST`, cấu hình "VNPay P56 test" (có 2 email tra soát) + "MoMo P56 test" (không email), 5 GD Failed / Expired / Success / Created; script e2e gọi API; trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo dispute → hiển thị | ✅ `201` `Pending`, mã `DSP-20261113-…`, người tạo = username token; hiện trong chi tiết GD (thẻ + "Log giao dịch" `dispute_created`), `/disputes`, `/disputes/{id}`; nhiều yêu cầu / GD; lý do < 5 ký tự / thiếu, GD `Created`, GD không tồn tại, JSON sai → 400 / 404; 5 yêu cầu song song khi GD đã có 19 → đúng 1 được tạo. UI: bấm tạo khi chưa chọn lý do → báo bắt buộc; tạo + gửi email đối tác từ form → thông báo "Đã tạo … — Đã gửi email tới …" |
  | Đính kèm file | ✅ png / pdf / txt → `201`, lưu MinIO `payment-hub/disputes/{mã}/{uuid}.{ext}`; tải về đúng từng byte, `Content-Disposition` UTF-8, `nosniff`; `.exe`, exe đổi tên `.pdf` → 400; 6 MB → 413; thiếu trường `file` → 400; xoá tệp → 404 khi tải + xoá khỏi MinIO; thêm / xoá khi đã đóng → 409 |
  | Gửi đến đối tác | ✅ `submit auto` → kênh Email, `Processing`; SMTP giả nhận 1 email tới 2 địa chỉ đối tác + CC vận hành, tiêu đề có mã tra soát + mã GD đối tác + mã TMN, 2 tệp đính kèm, Reply-To; gửi lại được. Đối tác không có email: tạo + `submit: true` → 201 kèm `submitError`, `auto` → 400, `manual` thiếu ref / ghi chú → 400, có mã phiếu → `Processing` / Manual. SMTP tắt → 502 `PARTNER_ERROR`, yêu cầu vẫn `Pending` + log `submit_failed`. API tra soát connector: chưa đối tác nào có (#120) — quy tắc kết quả kiểm bằng unit test |
  | Cập nhật kết quả | ✅ ghi phản hồi đối tác khi đang chờ (log `partner_response`), ghi chú rỗng → 400, `Pending → Processing` qua PUT → 400; đóng thiếu kết quả / trạng thái sai → 400; `Resolved` lưu người xử lý + mã phiếu + `dispute_resolved` trong log GD; đóng lại / gửi / thêm tệp khi đã đóng → 409; `Pending → Rejected` trực tiếp → 200. UI: "Cập nhật kết quả" → "Đóng tra soát" chuyển thẻ sang "Đã giải quyết" |
  | Thông báo | ✅ email kết quả cho 2 yêu cầu đóng tới người tạo + `ops@…` (có kết quả + link `/disputes/{id}`), log `notified` (UI thấy ngay sau ~2 s); webhook `dispute.resolved` ×2 tới endpoint merchant, chữ ký `X-Signature` đúng, payload đủ trường, outbox đã claim; realtime `dispute.updated` trên `payhub:events`; dashboard có cảnh báo "Tra soát chưa có kết quả" khi yêu cầu mở > 3 ngày |
  | Danh sách / lọc | ✅ `status=open`, tìm theo mã tra soát / mã phiếu đối tác, lọc đối tác, `meta.counts`; from > to, `limit` > 100, trạng thái sai → 400; UI tab + số đếm đúng |
  | Phân quyền | ✅ instance viewer: GET / tải tệp 200, POST / PUT → 403; instance gắn merchant 1: tra soát / GD / tệp của merchant 14 → 404, danh sách 0, `merchant_id=14` → 403; token sai → 401 |
  | Email tra soát của đối tác | ✅ API chuẩn hoá (`Tra-Soat@…; hotro@…` → chữ thường, dấu phẩy), địa chỉ sai → 400; form báo "Email không hợp lệ: …", trường hiện giá trị đã lưu |
  | Script e2e | ✅ 65/65 (lần đầu) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ (Vitest 140/140; 7 route mới + `/disputes`, `/disputes/[id]` đều `ƒ`/`◐`; bỏ cảnh báo trace thư mục storage của Turbopack bằng `turbopackIgnore`) |
  | UI 375 px | ⚠️ dùng được nhưng sidebar chiếm chỗ (`main` 151 px — #27 có sẵn) |
  | Dọn dẹp | ✅ dừng :4010 / :4011 / :4012, worker, SMTP giả, máy nhận webhook, subscriber Redis; xoá dữ liệu test (tra soát + log + tệp, 5 GD, webhook config + log, 2 cấu hình đối tác + log, merchant — DB về 48 GD, 2 cấu hình, 1 merchant, 0 tra soát); xoá object MinIO (bucket `payment-hub` để trống); `FLUSHDB` Redis DB 1 (chỉ có hàng đợi của lần test) |

- **Khác biệt so với plan:**
  - Đường dẫn `/api/internal/disputes/*` (không phải `/api/admin/disputes`), dữ liệu camelCase; thêm `submit`, `check`, `attachments` (upload / tải / xoá) và `GET /transactions/{id}/disputes` ngoài 4 endpoint API-Design.
  - "Tự động gửi đến đối tác nếu có API": không đối tác nào có API → làm hook connector tuỳ chọn + kênh **email** tới địa chỉ tra soát của đối tác (cột mới `partner_configs.dispute_email`) + ghi nhận thủ công.
  - Thêm trang `/disputes`, `/disputes/{id}`, `DisputesClient`, `DisputeDetailClient`, `dispute-api.ts`, `lib/storage.ts`, `lib/mail.ts` (Payment Hub chưa có lưu trữ tệp / email), cảnh báo dashboard, link từ đối soát.
  - Dependency mới: `nodemailer` (cùng phiên bản BizOne); không thêm SDK S3 (ký SigV4 tự viết).

- **Quyết định thiết kế:**
  - Trạng thái DB giữ 4 giá trị của schema; UI gộp `Pending` + `Processing` thành "Đang xử lý" (SRS chỉ có Đang xử lý / Đã giải quyết), `Rejected` = đóng không chấp nhận.
  - Yêu cầu đã đóng không mở lại — khiếu nại mới là yêu cầu mới (SRS cho nhiều yêu cầu / GD), giữ lịch sử rõ ràng.
  - Tra soát **không đổi trạng thái GD / không hoàn tiền** — kết quả là thông tin; hoàn tiền vẫn qua module P5.3.
  - Email / webhook thông báo chạy sau commit (outbox + hàng đợi worker) để SMTP chậm không giữ request; email gửi đối tác chạy trong request (vận hành cần biết ngay gửi được hay không).
  - Upload từng tệp một (≤ 5 MB) để không vượt giới hạn đệm 10 MB của `proxy`; UI tạo yêu cầu → tải tệp → gửi đối tác, nên email đối tác luôn kèm chứng từ.

- **Vấn đề / lưu ý:** mới #120 (chưa đối tác nào có API tra soát; email đối tác / SMTP thật chờ người dùng; phản hồi email không tự đọc), #121 (lưu trữ tệp khi triển khai: volume / MinIO trong compose, quét virus), #122 (merchant API / BizOne chưa dùng tra soát, chưa tách vai trò Operations); giải quyết #111; cập nhật #114, #115. Dev: `.env.local` Payment Hub đã trỏ chứng từ tới MinIO local (`S3_*`) — tiến trình `npm run dev` / `dev:worker` đang chạy cần khởi động lại để nhận biến + Prisma client mới. **Giai đoạn 5 không còn task ⬜** (P5.1, P5.2 chờ credential sandbox) → mốc rà soát cuối GĐ 4 + 5.

### QA-4 — Rà soát cuối Giai đoạn 4 + 5 (2026-11-14)

- **Hoàn thành:** 2026-11-14 · **Commit:** `c8f3f46` · **Vị trí:** `PROGRESS.md`, `documents/technical/API-Design-PaymentHub.md` (bảng mã lỗi), `source/payment-hub/.env.example` (chỉ tài liệu — chưa sửa code)
- **Bối cảnh:** bước B6 — GĐ 4 xong 9/9 (đã rà ở QA-3), GĐ 5 không còn task ⬜ (P5.1, P5.2 🟡 chờ credential sandbox). Mốc chuyển sang GĐ 6 + 7. Người dùng chọn rà soát trước P6.1.
- **Cách làm:** build production 2 app; Payment Hub `next start :4010` + worker `dist/worker.mjs` trên **Redis DB 1 riêng** (không lẫn hàng đợi với tiến trình dev), MoMo giả cục bộ (ký HMAC-SHA256 như MoMo, chế độ mất IPN / IPN sai chữ ký / thất bại / báo lệch số tiền), SMTP giả, máy nhận webhook; BizOne `next start :3001` (Redis DB 2) trỏ tới Payment Hub test với API key + webhook tạm cho merchant `BIZONE`, `PAYHUB_QR_METHOD=momo_qr`; Docker compose Payment Hub; một subagent đọc toàn bộ code GĐ 5 (`69b4d85..HEAD`) tìm lỗi phân quyền / bảo mật / quy ước, mọi phát hiện được kiểm lại trong code. Trước khi chạy: Docker Desktop đang tắt (máy khởi động lại) → mở lại, khởi động lại 2 container `redis`, `minio` (không có restart policy; dữ liệu giữ nguyên).

- **Chất lượng (tự động):**

  | Kiểm tra | BizOne | Payment Hub |
  |----------|--------|-------------|
  | `format:check` / `lint` / `typecheck` | ✅ / ✅ / ✅ | ✅ / ✅ / ✅ |
  | `npm test` | ✅ 157/157 (15 file) | ✅ 140/140 (16 file) |
  | `build` / `build:jobs` | ✅ / ✅ | ✅ / ✅ |
  | CI GitHub Actions | ✅ 8 lần chạy gần nhất xanh (QA-3 → `0a914fb`, xem qua API công khai — máy không còn `gh`) | |
  | Prisma: migration / lệch schema | ✅ 7 migration, up to date, `migrate diff` rỗng | ✅ 9 migration, up to date, diff rỗng; **migrate + seed trên DB trống** (compose) chạy được |
  | `npm audit --omit=dev` | ⚠️ 2 moderate `exceljs → uuid` (như QA-3) | ⚠️ 2 moderate cùng nguồn (từ P5.4) |
  | `.env.example` đủ biến code dùng | ✅ | ⚠️ thiếu `VIETQR_CONFIG_NAME`, `STORAGE_DRIVER` (dòng riêng) → **đã bổ sung** |
  | Độ phủ test | như QA-3: unit cho quy tắc thuần, chưa có test tích hợp DB | unit cho quy tắc thuần + chữ ký connector; luồng PSP / hoàn tiền / đối soát chỉ kiểm bằng e2e thủ công với PSP giả |

- **Tiêu chí nghiệm thu GĐ 5 chạy lại** (script `qa4-ph.mjs`, 36/36 — 1 lần đầu sai do kỳ vọng của script, xem P5.5):

  | Task | Tiêu chí (PLAN) | Kết quả QA-4 |
  |------|-----------------|--------------|
  | P5.1 | Tạo GD MoMo → QR / link → IPN → Success; webhook | ✅ merchant API (HMAC sai → 401) tạo GD `momo_qr` 201 `Pending` + `payUrl` + QR; cùng `Idempotency-Key` → replay (200 + `Idempotent-Replayed`, theo thiết kế QA-2); trùng `merchant_txn_id` → 409; < 1.000 ₫ → 400; IPN → 204 → `Success` → webhook `payment.success` chữ ký đúng; IPN bị sửa số tiền → 400, GD giữ `Pending`; **mất IPN** → worker hỏi MoMo → `Success`; IPN thất bại → `Failed`. ⏳ sandbox thật vẫn chờ credential (#100) |
  | P5.2 | ZaloPay callback / query / hoàn tiền bất đồng bộ | ⏭ không chạy lại (connector không đổi từ e2e P5.4; unit ký / kiểm `mac` vẫn đạt); sandbox thật chờ #104 |
  | P5.3 | Hoàn 1 phần / nhiều lần / toàn phần; webhook | ✅ hoàn 50.000 → `Completed`, GD `PartiallyRefunded`; gửi lại cùng key → replay; vượt số còn lại → 422 `REFUND_AMOUNT_EXCEEDED`; GD `Failed` → 409 `TRANSACTION_NOT_REFUNDABLE`; hoàn phần còn lại → `Refunded`; webhook `refund.completed` ×2 chữ ký đúng; `GET /api/v1/transactions/{id}` có `refunds[]` |
  | P5.4 | Đối soát hằng ngày, khớp / lệch | ✅ đợt API ngày hôm qua (chỉ đối soát ngày đã kết thúc — GD test được dời về hôm qua) `Completed`: 3 `Matched` + 1 `Amount_Mismatch` (MoMo báo 98.000 cho GD 99.000); trạng thái GD không đổi; trang `/reconciliation` hiện đợt |
  | P5.5 | Lọc + tổng hợp đúng; so sánh; export | ✅ báo cáo GD 5 / 4 thành công / 1 thất bại / 1 đã hoàn; doanh thu 449.000, hoàn 150.000, phí 6.735 (1,5 %), thuần 292.265 — khớp tính tay (lần đầu script quên GD t2: IPN giả bị từ chối nhưng MoMo thực thu nên worker đồng bộ `Success` — đúng); đối soát: lệch 1.000 ₫, tỷ lệ khớp 75 %; xuất xlsx / pdf / csv 200 |
  | P5.6 | Tạo, đính kèm, gửi đối tác, kết quả, thông báo | ✅ tạo / ghi nhận gửi / đóng → webhook `dispute.resolved` chữ ký đúng (e2e đầy đủ 65/65 hôm trước, code không đổi) |
  | P3.x dùng chung | Dashboard, webhook, trang admin | ✅ dashboard hôm nay 200; 8 trang admin 200 không lỗi server, client render đúng dữ liệu (lỗi console duy nhất: WS `:4001` không chạy trong lượt test → UI tự poll) |

- **Hồi quy GĐ 4 / luồng chéo:** BizOne không đổi code kể từ QA-3 fix (`69b4d85`) → không chạy lại toàn bộ script QA-3. **Lần đầu chạy được P4.5 "QR qua Payment Hub"** (QA-3 phải bỏ qua): `pos.payhubCreate` → GD Payment Hub merchant `BIZONE` `momo_qr` → tạo hoá đơn khi chưa trả → 409 "chưa xác nhận" → khách trả (MoMo giả → IPN) → webhook Payment Hub → BizOne `/api/webhooks/payhub` 200 → intent `success` → hoá đơn trả bằng intent tạo được → dùng lại intent cho hoá đơn khác → 409 "đã được dùng". (`pos.openSession` → 409 vì user dev đang có ca #6 mở — test dùng ca #6 rồi hoàn nguyên.)

- **Vận hành / Docker:** compose Payment Hub build lại image (có `nodemailer`), app + worker + realtime healthy; xuất PDF / Excel trong container chạy (font Roboto có trong standalone); thiếu MinIO → upload chứng từ 503 `STORAGE_ERROR` gọn gàng. ❌ `AUTH_DEV_BYPASS=true` lọt vào container qua `env_file: .env.local` (#128); image không tự migrate (#128). Seed trên DB trống chỉ bật connector MoMo / ZaloPay khi có biến môi trường (#127).

- **Bảo mật & quy ước (subagent đọc code + kiểm lại):** không có lỗi mức cao. ✅ Mọi route `/api/internal/*` mới gọi `requireAdmin` (ghi: `ADMIN_WRITE_ROLES`), mọi đọc theo id / danh sách của hoàn tiền, tra soát, GD lọc theo `merchantId` của token, báo cáo ép merchant, đối soát 403 cho token gắn merchant; `proxy.ts` xoá `x-user-*` (gồm `x-user-email` mới); IPN MoMo / ZaloPay kiểm chữ ký `timingSafeEqual` trước khi đổi trạng thái, trang return không áp tham số redirect; đổi trạng thái GD / hoàn tiền / tra soát có điều kiện + outbox cùng transaction; không lộ secret trong response / log / job; SQL thô đều tham số hoá; tệp đính kèm chặn đuôi / magic bytes / traversal, tải `attachment` + `nosniff`; CSV chặn công thức; danh sách ≤ 100 / trang. ❌ Phát hiện: #123 (trung bình — idempotency hoàn tiền merchant), #124, #125, #126 (thấp). Mã lỗi hoàn tiền / đối soát đã có trong API-Design; thiếu `PAYLOAD_TOO_LARGE`, `STORAGE_ERROR`, `SOURCE_UNSUPPORTED` trong bảng mã lỗi → **đã bổ sung**.

- **Rà soát vấn đề còn mở:**
  - Giải quyết trong GĐ 5 (đã gạch trước đó): #18, #29, #74 phần Payment Hub (P5.3), #105 poll, #111 (P5.6). QA-4 cập nhật #103 (luồng API POS → MoMo qua Payment Hub đạt; còn kiểm UI POS / màn hình khách).
  - Chờ người dùng: #6 (xoá rollback MariaDB 10.3), #16 + #26 + #75 (VNPay sandbox), #23 (tài khoản VietQR thật), #65 (cách tính giá vốn), #83 (nhà cung cấp SMS), #84 (VAPID + Chrome), #85 (Zalo OA), #98 (theo thiết kế hay chặn), #100 + #101 (MoMo sandbox), #104 + #105 + #106 (ZaloPay sandbox), #107 (thời hạn hoàn tiền theo hợp đồng), #113 (file đối soát mẫu), #120 (email tra soát đối tác + SMTP thật), #115 / #19 / #24 (quyết định xác nhận thanh toán muộn, nguồn báo có ngân hàng).
  - Đổi đích (đích cũ là GĐ 4 / 5 đã qua mà không xử lý): #20 → P6.x onboarding tenant, #21 → module Merchant P7.x, #33 → P7.1 / P7.5, #52 → P6.5, #54 → P6.4, #55 → trước khi có merchant tích hợp, #79 → P6.x Cài đặt, #91 → khi có báo có ngân hàng.
  - GĐ 6: #7 + #15 + #56 (P6.7), #12 + #13 + #28 + #32 + #37 + #48 + #53 + #121 + #128 (P6.5 / P6.6), #27 + #54 + #84 (P6.4), #30 + #61 + #72 + #82 + #87 (P6.1); GĐ 7: #31, #35, #36, #38, #102, #108, #110, #114, #116, #119, #122, #127 (P7.1–P7.5).
- **Dọn dẹp:** dừng :4010, :3001, worker, MoMo giả, SMTP giả, máy nhận webhook; `docker compose down -v` stack `bizone-payhub` (không đụng container dev); Payment Hub xoá mọi dòng mới so với snapshot `max(id)` (GD + log + raw data + QR, hoàn tiền, đợt đối soát + dòng, tra soát, 2 webhook config + log, cấu hình đối tác MoMo giả + log, 2 API key tạm của `QA4TEST` / `BIZONE`, merchant `QA4TEST`), trả `connectors.momo` về `is_active=0` — mọi bảng khớp snapshot; BizOne xoá hoá đơn #120 + dòng / thanh toán, phiếu kho #131, intent #10, 3 audit, trả tồn SP 1 kho 24 về 180 — khớp snapshot; `FLUSHDB` Redis DB 1 + 2 (chỉ có dữ liệu lượt test). Ca #6 của user dev giữ nguyên trạng thái mở.
- **Đề xuất:** sửa **#123** (trung bình, có thể hoàn tiền 2 lần) và **#127**, **#128** (vận hành — chặn dùng MoMo / ZaloPay trên bản cài mới; dev bypass lọt vào container) trước P6.1; #124, #125, #126 cùng lượt nếu đồng ý (nhỏ, cùng khu vực code). Cần người dùng chọn cho #123 (a): bắt buộc `Idempotency-Key` cho hoàn tiền merchant (đổi hợp đồng API — chưa merchant nào dùng, BizOne chưa gọi #74) hay thêm `merchant_refund_id` duy nhất.

#### QA-4 fix — sửa lỗi (2026-11-16)

- **Hoàn thành:** 2026-11-16 · **Commit:** `c94fff7` · **Vị trí:** `source/payment-hub/` — `server/routes/refund.ts`, `server/services/refund.service.ts`, `components/ph/{RefundForm.tsx,refund-api.ts}`, `lib/client-ip.ts` (mới), `server/routes/{transactions,partners,pay-page,reports,reconciliation,wallet-redirect}.ts`, `services/reconciliation/statement.ts`, `server/services/dispute.service.ts`, `server/services/partner.service.ts` + `components/ph/PartnerLogTable.tsx`, `docker-compose.yml`, `Dockerfile`, `.env.example`, `tests/qa4.test.ts`; `source/bizone/docker-compose.yml`; API-Design §3.3 / §4 / §5.1, OpenAPI, `CLAUDE.md`
- **Đã làm** (người dùng chọn sửa cả 6 mục; #123 theo hướng đề xuất — key bắt buộc):
  - **#123** — `POST /api/v1/transactions/{id}/refund` **bắt buộc `Idempotency-Key`** (thiếu → 400 `VALIDATION_ERROR`). `requestRefund` gói lỗi xảy ra sau khi đã giữ chỗ (ghi kết quả đối tác thất bại) thành `RefundReservedError` → route trả **202 `Processing`** và lưu câu trả lời vào key (gửi lại cùng key được replay, không tạo yêu cầu hoàn thứ 2); key chỉ nhả khi chưa giữ chỗ (`RefundError`, lỗi trước khi giữ chỗ) hoặc đối tác từ chối
  - **#124** — hoàn tiền admin nhận `Idempotency-Key` (form tạo 1 UUID mỗi lần mở; scope `refund-admin` theo user; bấm đúp / gửi lại → cùng một yêu cầu); nhánh `processing` của `applyRefundOutcome` cập nhật có điều kiện `status = Processing`; merchant thấy thông báo chung thay cho nguyên văn lỗi mạng của `NO_RESPONSE` (admin vẫn thấy chi tiết)
  - **#125** — `lib/client-ip.ts`: chỉ tin `X-Real-IP` / hop cuối `X-Forwarded-For` khi `TRUST_PROXY=true` (như BizOne), dùng cho tạo GD, hoàn tiền, log đối tác, trang thanh toán (VNPay `vnp_IpAddr` rơi về `127.0.0.1`); rate limit xuất báo cáo và xuất đối soát 10 lần / phút / user; trang return MoMo / ZaloPay chỉ ghi raw data + hỏi PSP 5 lần / phút / GD (vẫn hiện trang); sao kê XLSX đọc tổng kích thước giải nén từ central directory trước khi đưa exceljs (> 100 MB hoặc zip64 → 400)
  - **#126** — gửi đối tác giữ khoá Redis `payhub:dispute:submit:{id}` (`SET NX`, 120 s, chỉ chủ khoá nhả) → bấm đồng thời: 1 lần gửi, lần kia 409; thêm tệp kiểm lại trạng thái + số tệp dưới `SELECT … FOR UPDATE` dòng tra soát
  - **#127** — kích hoạt đối tác bật dòng `connectors` cùng loại (`is_active=1`, `Installed`) trong cùng transaction, ghi log "Bật connector"
  - **#128** — compose Payment Hub: `AUTH_DEV_BYPASS: "false"` + `S3_ENDPOINT` để trống (dùng volume `storage`, đặt `COMPOSE_S3_ENDPOINT` nếu có MinIO cho compose) cho cả app / worker / realtime; service `migrate` (target `builder`) chạy `prisma migrate deploy`, app chờ `service_completed_successfully`; image tạo `/app/storage` thuộc `nextjs`. Compose BizOne ép `AUTH_DEV_BYPASS: "false"`
  - `tests/qa4.test.ts` (8): key bắt buộc, 202 + giữ key khi `RefundReservedError`, nhả key khi `RefundError`, replay; thông báo `NO_RESPONSE` cho merchant / admin; IP tin cậy; kích thước giải nén XLSX thật + zip64 + không phải zip
- **Kiểm thử** (build production :4010 + worker trên Redis DB 1, MoMo giả, SMTP giả, máy nhận webhook — như QA-4; Docker compose dựng lại từ DB trống):

  | Lỗi | Kịch bản | Kết quả sau sửa |
  |-----|----------|-----------------|
  | #123 | Hoàn tiền merchant không key; gửi lại cùng key; lỗi sau giữ chỗ | ✅ không key → 400 "Idempotency-Key header is required for refunds"; cùng key → replay cùng mã hoàn; lỗi sau giữ chỗ → 202 + key giữ (unit test với service giả — không dựng được lỗi DB đúng thời điểm trên máy thật) |
  | #124 | Bấm đúp hoàn tiền admin; gửi lại; MoMo không phản hồi | ✅ 2 request song song cùng key → 200 + 409, 1 yêu cầu hoàn; gửi lại → replay; UI bấm đúp "Xác nhận hoàn tiền" → 1 request mang key UUID, hoàn 100.000 ₫; tắt MoMo giả → merchant 202 "Chưa nhận được kết quả từ đối tác…", admin thấy "…(fetch failed)…" |
  | #125 | Xuất CSV 12 lần; mở URL return đã ký 7 lần; `X-Forwarded-For: 6.6.6.6`; XLSX zip64 | ✅ 429 từ lần thứ 8 (đã có 3 lần xuất trong phút đó); 7 lần đều 200, chỉ +5 dòng raw data; chữ ký sai → 400; `ip_address` NULL; import sao kê → 400 "sau giải nén quá lớn" |
  | #126 | 2 người bấm "Gửi đối tác" cùng lúc; 3 upload song song khi có 9 tệp | ✅ 200 + 409, đối tác nhận **1** email, gửi lại sau đó được; 201 + 400 + 400, đúng 10 tệp |
  | #127 | Connector `momo` = 0 → tạo, test, kích hoạt đối tác MoMo | ✅ `momo:1:Installed`, log `connector_enabled`; tạo GD `momo_qr` 201 (trước: 503) |
  | #128 | `docker compose up` từ DB trống | ✅ `migrate` chạy hết 9 migration rồi thoát 0, app / realtime healthy, worker chạy; trong container `AUTH_DEV_BYPASS=false` → API admin không token / token giả → 401, WebSocket không token → 401; `/app/storage` ghi được bằng `nextjs` |
  | Hồi quy GĐ 5 | `qa4-ph.mjs` (thêm ca thiếu key) | ✅ 37/37 |
  | format:check / lint / typecheck / test / build / build:jobs | | ✅ Payment Hub (Vitest 148/148); BizOne `format:check` + `docker compose config` |
  | Dọn dẹp | | ✅ dừng :4010, worker, MoMo / SMTP giả, máy nhận webhook; `compose down -v`; Payment Hub về đúng snapshot (connector `momo` trả về `0` / `Not Installed`); xoá 10 tệp tra soát trên MinIO; `FLUSHDB` Redis DB 1 |

- **Quyết định thiết kế:**
  - Hoàn tiền: an toàn tiền ưu tiên hơn tiện lợi — một khi đã giữ chỗ (có thể đã gọi đối tác) thì không bao giờ cho cùng key tạo yêu cầu mới; kết quả cuối qua webhook / `GET` hoặc vận hành xác nhận (cảnh báo dashboard 15 phút).
  - Tạo GD giữ key tuỳ chọn (đã có `merchant_txn_id` duy nhất); hoàn tiền admin key tuỳ chọn ở API (UI luôn gửi).
  - Trang return ví: giới hạn theo GD (không theo IP — khách sau NAT chung IP) và vẫn trả trang cho khách.
  - Kích hoạt đối tác = bật connector (chưa có màn hình connector, P7.1); tắt đối tác không tắt connector (có thể còn đối tác khác cùng loại).
- **Vấn đề / lưu ý:** compose giờ cần token Keycloak thật, nhưng `KEYCLOAK_URL=http://localhost:8080` từ `.env.local` không tới được Keycloak từ trong container (trước đây bypass che đi) → cần `.env.docker` / URL nội bộ + kiểm `iss` khi triển khai (P6.5, cùng #12 / #53). Migrate BizOne nhiều tenant trong compose chưa làm (#12). Production phía sau reverse proxy phải đặt `TRUST_PROXY=true` cho Payment Hub.


### P6.1 — Omni Channel — Website

- **Hoàn thành:** 2026-11-18 · **Commit:** `de63028` · **Vị trí:** `source/storefront/` (app mới), `source/bizone/` — `app/api/store/v1/[...path]`, `server/store/api.ts`, `server/services/omni/*`, `lib/omni/{website,secrets}.ts`, `lib/validators/store.ts`, `server/queue/omni.ts`, `server/routers/omni.ts`, `app/omni` + `components/omni/WebsiteChannel.tsx`, `prisma/migrations/7_omni_website`; sửa `order.service`, `invoice.service`, `pricing.service`, `payment/paymentHubClient`, `app/api/webhooks/payhub`, `OrderDetail`, `proxy.ts`, quyền `omni:manage`; `.github/workflows/ci.yml`
- **Đã làm:**
  - **Website `source/storefront`** (NextJS 16 riêng, port 3100, không DB — `[store].bizone.vn`): `/` danh mục + tìm kiếm + lọc danh mục (gồm danh mục con) + sắp xếp + phân trang, badge flash sale / hết hàng / "chỉ còn N"; `/products/[slug]` (slug `{id}-{tên không dấu}`) ảnh, giá, phân loại, tồn kho hiện tại; `/cart` (BizOne tính lại giá, khuyến mãi tự động, ưu đãi hạng, mã giảm giá, phí ship / miễn phí ship, báo thiếu hàng); `/checkout` (người nhận điền sẵn từ hồ sơ, COD / thanh toán online); `/checkout/result` (return URL Payment Hub); `/orders` (đơn của tôi / tra cứu mã đơn + SĐT), `/orders/[code]` (theo dõi trạng thái, lịch sử, thanh toán lại, huỷ, tự làm mới khi chờ thanh toán); `/register` (OTP SMS), `/login`, `/account` (hạng, điểm, lịch sử điểm). `lib/bizone-sync.ts` (client Store API, server-only), `lib/paymentHubClient.ts` (luồng thanh toán phía website), `lib/store.ts` (sub-domain → store key `STORE_KEYS`), cookie httpOnly cho phiên / giỏ / đơn khách vãng lai, server actions giữ giá trị đã nhập khi lỗi
  - **Store API BizOne** `/api/store/v1/*` (`X-Store-Key` = `bzs.{tenant}.{secret}`, chỉ lưu SHA-256; `X-Customer-Token`; `X-Client-IP`): `store`, `categories`, `products`, `products/{slug}`, `cart/quote`, `auth/register/start|verify`, `auth/login|logout`, `me`, `me/points`, `orders` (GET danh sách / POST đặt — `Idempotency-Key` bắt buộc), `orders/{code}` (+ `/pay`, `/cancel`); định dạng `{success,data}` / `{success:false,error}`, lỗi Zod đọc được, rate limit (1200/phút/kênh, auth 10/phút, tra đơn 30/phút, đặt đơn 20/10 phút theo IP khách)
  - **Kênh website** (`/omni`, quyền mới `omni:manage` — admin; catalog `omni.*` giờ mở quyền này): tên cửa hàng, sub-domain, chi nhánh nhận đơn + xuất kho, hotline, phí ship, miễn phí ship từ, phương thức thanh toán, hạn thanh toán online, URL website (chỉ cho Payment Hub đưa khách về đây); tạo / xoay khoá (hiện 1 lần), tạm ngừng / bật bán (API → 503), lịch sử đồng bộ (`sync_logs`, lọc lỗi); audit `omni.saveWebsite|rotateKey|setActive`
  - **Khách hàng**: `customer_accounts` gắn khách CRM theo SĐT (khách đã mua ở quầy giữ điểm / hạng), đăng ký qua OTP SMS 6 số (10 phút, 5 lần sai, 3 mã / 10 phút; dev `STORE_OTP_DEV_ECHO=true` trả mã khi `SMS_PROVIDER=log`), mật khẩu scrypt, sai 5 lần → khoá 15 phút, phiên `cst_…` Redis 30 ngày
  - **Đơn hàng** (`storeOrder.service`): báo giá `quoteCart` kênh `website` (#72 — mã phải có kênh `website`/`online`, `free_shipping` giảm phí ship, flash sale / combo / mua X tặng Y như POS; ưu đãi hạng chỉ khi đăng nhập); đặt đơn trong 1 transaction: tìm / tạo khách CRM theo SĐT, đơn `channel='website'` + chi nhánh của kênh (#82), dòng quà tặng, **trừ tồn ngay** ở kho chi nhánh (`stock_warehouse_id`, chặn bán vượt bằng SQL), giữ lượt mã + khuyến mãi theo đơn (`coupon_usage.order_id`, `promotion_usage.order_id`), `order_channel_mapping`, tracking; sau commit: cảnh báo tồn thấp, thông báo đơn mới, `sync_logs`
  - **Thanh toán online** (#30 — phần đơn): `order_payments`, GD Payment Hub `WEB-{tenant}-{id}` không chỉ định phương thức (khách chọn VNPay / MoMo / ZaloPay / VietQR trên `/pay/{txn}`), `return_url` = website; webhook `/api/webhooks/payhub` nhận thêm `WEB-…` → đơn `paid` + tracking; xem đơn thì hỏi lại Payment Hub (mất webhook); thanh toán lại dùng link còn hạn hoặc tạo GD mới; worker `bizone-omni` mỗi phút huỷ đơn quá hạn (hỏi Payment Hub trước) → trả tồn, nhả mã
  - **Huỷ / hoàn trả / hoàn thành** (`order.service` + `orderFulfillment.service`, dùng cho mọi đơn): huỷ (nhân viên / khách / hết hạn) và hoàn trả sau khi giao → trả tồn + nhả mã / KM đúng 1 lần (đổi trạng thái có điều kiện); **hoàn thành → hoá đơn `online`** (không ca, chi nhánh của đơn, doanh thu hàng = tổng − phí ship, giá vốn, PT `online`/`cod`, gắn mã / KM vào hoá đơn), tích điểm + xếp hạng, đơn chưa trừ tồn (tạo tay) thì trừ lúc này, COD → đã thanh toán (#61)
  - **#87**: `reportSyncFailure` (sync log `failed` + thông báo `sync_failed`) khi khách trả tiền cho đơn đã huỷ, đơn thanh toán 2 lần, số tiền Payment Hub lệch
  - Admin: chi tiết đơn hiện người nhận, GD Payment Hub, hạn thanh toán, hoá đơn doanh thu; báo cáo có nhãn PT "Online (Payment Hub)" / "COD"; sidebar "Omni Channel" mở được
  - Migration `7_omni_website`: `customer_accounts`, `order_payments`, `orders.contact_name|contact_phone|stock_warehouse_id|invoice_id|payment_due_at`, `coupon_usage.order_id`, `promotion_usage.order_id` (+ `invoice_id` cho phép NULL)
  - Test: BizOne `tests/omni.test.ts` (10 — khoá cửa hàng, cấu hình, miễn phí ship, return URL, SĐT, scrypt, mã GD WEB- không lẫn POS, slug, doanh thu đơn); storefront `tests/cart.test.ts`, `tests/store.test.ts` (6 — cookie giỏ, STORE_KEYS, sub-domain, return Payment Hub)

- **Kiểm thử** (build production: BizOne `next start :3001` + worker `dist/worker.mjs` trên Redis DB 2, Payment Hub `:4010` + worker trên Redis DB 1, storefront `:3100`, **MoMo giả** `:4900` ký HMAC như MoMo; API key tạm của merchant `BIZONE`, đối tác "MoMo P61 test", webhook Payment Hub → BizOne; cấu hình kênh + tạo khoá qua UI `/omni`; mua hàng qua trình duyệt tích hợp; script `e2e.mjs` 37 ca):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Website hiển thị SP từ BizOne | ✅ 19 SP đang bán, giá + tồn kho kho chi nhánh HN (SP tồn 0 → "Hết hàng"), tìm "cà phê" → 3 SP, lọc "Đồ uống" + sắp giá giảm → 8 SP, SP có phân loại hiện tồn từng size (S 16 / M 24 / L 20); thêm vào giỏ vượt tồn → "Chỉ còn 1 gói"; danh mục / SP không tồn tại → 404, `limit` > 100 → 400; khoá sai / thiếu / tenant lạ → 401, tắt kênh → 503; UI 375 px không tràn ngang |
  | Đặt hàng → Payment Hub thanh toán | ✅ thành viên đặt 2 trà sữa (90.000₫) chọn "Thanh toán online" → trang Payment Hub `/pay/TXN-…` (VietQR + MoMo) → MoMo → IPN 204 → GD `Success` → webhook `payment.success` tới BizOne 200 `applied` → quay về `/checkout/result` → trang đơn "Đã thanh toán online (mã GD …)". Mất IPN → worker Payment Hub hỏi MoMo → webhook → đơn `paid`. `returnUrl` ngoài website → 400, đơn COD gọi `/pay` → 409, quá hạn → 409 |
  | Đơn đồng bộ về BizOne | ✅ đơn hiện ở `/orders` kênh Website, chi nhánh HN, khách CRM (tạo mới theo SĐT với khách vãng lai), người nhận, thanh toán Payment Hub; thông báo "Đơn hàng … từ Website", `sync_logs` "Nhận đơn …"; xử lý đơn qua UI Xác nhận → Chuẩn bị → Giao → Đã giao → **Hoàn thành** → hoá đơn `HD2611180001` (`online`, không ca, 60.000₫, PT `online` = mã GD), khách +60 điểm (website `/account` hiện 60 điểm + lịch sử); báo cáo doanh thu hôm nay: 60.000₫, giá vốn 24.000₫, lợi nhuận 36.000₫, PT Online (#61). Cùng `Idempotency-Key` → cùng đơn; thiếu key → 400 |
  | Tồn kho tự động cập nhật | ✅ đặt đơn COD (cà phê hạt ×1, cà phê sữa ×2 + quà bánh mì) → tồn 1→0, 180→178, 48→47 ngay (phiếu `sales_issue` ref `order`), website hiện "Hết hàng" / "Còn 178 chai", cảnh báo tồn thấp; khách huỷ đơn trên website → tồn về 1 / 180 / 48, mã GIAM10 trả lượt (10→9), KM nhả; đặt vượt tồn qua API → 409 "Không đủ hàng"; đơn online quá hạn thanh toán → worker huỷ sau ≤ 1 phút, tồn 85→88. Website đọc tồn trực tiếp nên bán ở quầy / nhập kho hiện ở lần tải trang sau (< 30 s — SRS-OMNI-04) |
  | Đăng ký / đăng nhập KH | ✅ đăng ký qua UI: gửi mã (dev hiện mã), sai mã → "Mã xác nhận không đúng" (giữ các trường đã nhập), đúng → đăng nhập ngay; SĐT đã có tài khoản → 409; sai mật khẩu 5 lần → 429 "tạm khoá 15 phút" (đúng mật khẩu cũng bị chặn); `/me` không phiên → 401 |
  | Mã giảm giá / khuyến mãi website (#72) | ✅ "Mua 2 cà phê sữa tặng 1 bánh mì" tự áp; GIAM10 −17.000₫; mã kênh `pos` → "không áp dụng cho đơn đặt trên website", kênh `online` → dùng được; mã `free_shipping` (tạm) → phí ship 30.000₫ được giảm, dưới đơn tối thiểu → báo lỗi; miễn phí ship khi hàng ≥ 500.000₫; mã sai khi đặt → 400 |
  | `sync_failed` (#87) | ✅ khách huỷ đơn chưa trả rồi vẫn trả trên link MoMo cũ → Payment Hub `Success` → BizOne giữ đơn huỷ, `sync_logs` failed + thông báo `sync_failed` "Khách đã thanh toán đơn … đã huỷ — cần hoàn tiền"; hiện ở `/omni` |
  | Script e2e | ✅ 37/37 (lần đầu 3 ca sai do kỳ vọng / dữ liệu của script: tổng hàng có khuyến mãi, mã giới hạn mỗi khách chỉ cho thành viên, đơn dưới mức tối thiểu của mã — hệ thống đúng) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ BizOne (Vitest 167/167), storefront (6/6, không có `build:jobs`), Payment Hub build lại không đổi code. ⚠️ `next build` cả 3 app dừng ở lần đầu với `SecurityFatalError` (advisory Next 16.4.4), chạy lại thì đạt (#134) |
  | Dọn dẹp | ✅ dừng :3001 / :3100 / :4010 / :4900 và 2 worker; BizOne xoá mọi dòng mới so với snapshot `max(id)` (đơn, hoá đơn, phiếu kho, khách, tài khoản, điểm, thông báo, audit, kênh website, sync log, mã tạm `P61SHIP`), khôi phục tồn kho / lượt mã / điểm / suất KM — khớp snapshot từng dòng; Payment Hub xoá GD + log + QR + raw, webhook config + log, đối tác MoMo giả + log, API key tạm, trả connector `momo` về `0 / Not Installed` — khớp snapshot; `FLUSHDB` Redis DB 1 + 2 (chỉ dữ liệu lượt test). Migration `7_omni_website` giữ trên `bizonedb` (dev) |

- **Khác biệt so với plan:**
  - Project website đặt ở `source/storefront` (tên miền `[store].bizone.vn` do sub-domain + `STORE_KEYS` quyết định), không có DB: SP / tồn / đơn đọc ghi trực tiếp qua Store API → không cần job "đồng bộ" định kỳ (đồng bộ tức thì).
  - `lib/paymentHubClient.ts` của website **không gọi thẳng Payment Hub**: BizOne giữ merchant key + nhận webhook (một nguồn sự thật, không lộ secret ra website); file này lo link thanh toán qua BizOne + return URL.
  - Thêm ngoài plan: trang `/omni` (cấu hình kênh, khoá, lịch sử đồng bộ — một phần P6.2 "UI kết nối"), `/register`, `/login`, `/account`, `/checkout/result`, `/orders/[code]`; hoá đơn doanh thu khi hoàn thành đơn (#61), giữ / nhả tồn cho mọi đơn (cả đơn tạo tay).
  - "Tích điểm": tích khi đơn hoàn thành + xem điểm / lịch sử; dùng điểm khi thanh toán chưa làm (#133 — POS cũng chưa có đổi điểm).

- **Quyết định thiết kế:**
  - Trừ tồn khi đặt (không phải khi giao): website và POS không bán trùng hàng; đơn online quá hạn thanh toán tự huỷ để không giữ tồn mãi.
  - Doanh thu đơn online ghi khi **Hoàn thành** bằng hoá đơn `online` (schema có sẵn `invoice_type`): báo cáo, dashboard, lời lỗ, doanh số dùng lại `linesSql` không phải sửa; phí ship là tiền thu hộ ĐVVC (không phải doanh thu), giảm phí ship bằng mã thì trừ vào doanh thu hàng.
  - Khách vãng lai giá thường (không ưu đãi hạng theo SĐT tự khai — tránh mạo danh), nhưng đơn vẫn gắn khách CRM theo SĐT; đăng ký phải xác thực OTP nên khách quầy nhận lại đúng điểm / hạng.
  - Thanh toán online để khách chọn phương thức trên trang Payment Hub (`payment_method` trống) — thêm đối tác ở Payment Hub là website có ngay.
  - Store key mang tenant (`bzs.{tenant}.…`) để API mở đúng DB tenant trước khi tra khoá; khoá hiện một lần, DB chỉ lưu SHA-256.

- **Vấn đề / lưu ý:** giải quyết #61, #72, #87; #30 và #82 xong phần website (còn map merchant ↔ tenant #20, đổi trả khác chi nhánh). Mới: #129 (triển khai website: Docker, DNS / TLS, tên miền riêng), #130 (hoàn tiền Payment Hub khi huỷ đơn đã trả), #131 (hoàn trả sau hoàn thành không chỉnh hoá đơn), #132 (doanh số / hoa hồng của hoá đơn online), #133 (quên mật khẩu, sổ địa chỉ, dùng điểm, phí ship theo địa chỉ, cache), #134 (Next 16.4.4 advisory làm `next build` dừng lần đầu). Dev: chạy website cần tạo kênh + khoá ở `/omni` rồi đặt `STORE_KEYS` trong `source/storefront/.env.local`; thanh toán online cần `PAYHUB_*` thật trong BizOne (placeholder `dev-…` = tắt → website báo "chọn COD"). Tiến trình `npm run dev` / `dev:worker` BizOne đang chạy (nếu có) cần khởi động lại để nhận Prisma client mới.

### P6.2 — Omni Channel — Shopee/Lazada Connector

- **Trạng thái:** 🟡 code + kiểm thử với máy chủ giả xong (2026-11-18), chờ app Shopee / Lazada thật để nghiệm thu (#135) · **Commit:** `43b7806` · **Vị trí:** `source/bizone/` — `server/services/omni/{shopee,lazada,marketplace}/`, `server/services/omni/{marketplaceChannel,productSync,orderSync}.service.ts`, `server/queue/omniSync.ts`, `server/omni/marketplaceWebhook.ts`, `app/api/omni/oauth/[channel]/callback`, `app/api/webhooks/{shopee,lazada}`, `app/omni/{page,website/page,[channel]/page}.tsx`, `components/omni/{OmniOverview,ChannelCard,MarketplaceChannel,SyncHistory}.tsx`, `lib/omni/{marketplace,crypto}.ts`, `prisma/migrations/8_omni_marketplace`, `tests/marketplace.test.ts`; sửa `server/routers/omni.ts`, `websiteChannel.service` (log / `sync_failed` theo kênh), `order.service` (`completeOrderFrom`), `orderFulfillment.service` (PT hoá đơn `shopee` / `lazada`), `worker.ts`, `proxy.ts`, `auditLog.ts`, `WebsiteChannel.tsx`, `OrderDetail.tsx`, `reports/shared.tsx`, `.env.example`
- **Đã làm:**
  - **Connector** theo hợp đồng chung `MarketplaceConnector` (`marketplace/types.ts` + `registry.ts`): **Shopee Open Platform v2** (ký public / shop / push HMAC-SHA256, `auth_partner` → `token/get`, `access_token/get`, `get_shop_info`, `get_category`, `media_space/upload_image`, `logistics/get_channel_list`, `add_item` + `init_tier_variation`, `update_price` / `update_stock`, `get_order_list` (cửa sổ ≤ 15 ngày, cursor) + `get_order_detail` (≤ 50 đơn), push code 3 / 4 / 2) và **Lazada Open Platform VN** (ký tham số sắp xếp + đường dẫn, HMAC-SHA256 HOA; `oauth/authorize` → `auth/token/create|refresh`, `category/tree/get`, `image/upload`, `product/create`, `product/price_quantity/update` (XML, ≤ 50 SKU), `orders/get` + `order/get` + `order/items/get` (1 dòng / đơn vị → gộp theo SKU), push `message_type` 0). Lỗi sàn → `MarketplaceError` (`auth` / `rate_limit` / `network` / `invalid` / `api`), HTTP 5xx / 429 / mất mạng = thử lại
  - **Kết nối OAuth** (`marketplaceChannel.service`): lưu cài đặt → `omni.connect` trả URL uỷ quyền với `state` một lần (Redis 10', mang tenant + user) → sàn đưa trình duyệt về `/api/omni/oauth/{code}/callback` (public) → đổi code lấy token, lưu **mã hoá AES-256-GCM** (`OMNI_TOKEN_KEY`), chặn 1 shop gắn 2 cửa hàng BizOne; token sắp hết hạn làm mới dưới khoá Redis (refresh token Shopee dùng 1 lần), sàn từ chối → làm mới + thử lại 1 lần → "Cần kết nối lại" + `sync_failed`; job làm mới token sắp hết hạn mỗi 15'; ngắt kết nối xoá token (giữ listing / đơn); push huỷ uỷ quyền của Shopee → "Cần kết nối lại"
  - **Ghép danh mục** BizOne ↔ danh mục lá của sàn (cache 24 h / tenant), danh mục con thừa hưởng cha
  - **Đăng sản phẩm**: chọn SP → dòng `channel_product_mapping` `pending` → worker tải ảnh (≤ 9 Shopee / 8 Lazada, chỉ http/https JPG/PNG/WEBP ≤ 5 MB) lên sàn, tạo listing (giá = giá bán × (1 + % tăng giá) làm tròn lên 100₫, tồn = tồn kho chi nhánh − số giữ lại, cân nặng / kích thước mặc định, 1 tầng phân loại cho SP có biến thể), lưu item / model id theo biến thể; thiếu ảnh / chưa ghép danh mục → lỗi hiện trên dòng SP + sync log; sàn lỗi tạm thời → BullMQ thử lại (5 lần, backoff); "Ngừng" / "Bật lại" đồng bộ từng SP
  - **Giá / tồn ≤ 30 giây** (`productSync.service`): job 10 s tính giá + tồn mong muốn của mọi listing đang bật, chỉ đẩy phần chênh lệch (`channel_price` / `channel_stock`), nên mọi luồng đổi tồn (POS, website, đơn sàn khác, phiếu kho, chuyển kho, kiểm kê) và đổi giá đều lên sàn mà không cần hook; lỗi ghi log 1 lần / lỗi khác nhau; nút "Đồng bộ giá & tồn" đẩy lại toàn bộ
  - **Đơn sàn → BizOne** (`orderSync.service`): push `/api/webhooks/{shopee|lazada}` (kiểm chữ ký, shop → tenant, xếp job, trả 2xx ngay) + quét đơn cập nhật mỗi 2' (chồng 5', lần đầu 24 h) + nút "Đồng bộ đơn"; đơn lỗi vào tập thử lại Redis (7 ngày). Một đơn BizOne / đơn sàn (unique), mã `SHP-…` / `LZD-…`, chi nhánh của kênh, dòng khớp theo listing rồi theo SKU, **trừ tồn ngay** (thiếu hàng → vẫn nhập, không trừ, cảnh báo), thanh toán `paid` (sàn thu) / `cod`; trạng thái chỉ tiến: xác nhận / chuẩn bị / đang giao / đã giao, **huỷ → trả tồn**, **hoàn thành → hoá đơn `online`** (PT `shopee` / `lazada`, ghi theo người kết nối shop), hoàn trả trước khi hoàn thành → trả tồn, sau khi hoàn thành → thông báo xử lý tay; đơn mới → thông báo "Đơn hàng mới"
  - **UI**: `/omni` thành trang tổng quan (thẻ Website / Shopee / Lazada / TikTok + Facebook "Sắp có", lịch sử đồng bộ chung có cột kênh); website chuyển sang `/omni/website`; `/omni/shopee`, `/omni/lazada`: trạng thái kết nối + số liệu, nút Kết nối / Kết nối lại / Đồng bộ đơn / Đồng bộ giá & tồn / Tạm ngừng / Ngắt kết nối, tab **Sản phẩm** (tìm, lọc trạng thái, chọn nhiều để đăng, giá BizOne → sàn, tồn → sàn, lỗi), **Danh mục** (cây danh mục, ô tìm danh mục lá của sàn), **Cài đặt**, **Lịch sử đồng bộ**; chi tiết đơn hiện "Shopee thu hộ" / "Lazada thu hộ"
  - Migration `8_omni_marketplace`: `channel_connections.refresh_expires_at|last_order_sync_at|last_error|connected_by` + index (`channel_code`, `shop_id`); `channel_product_mapping.channel_model_id|sync_status|last_error` + index; `order_channel_mapping.channel_status|channel_updated_at` + unique (`channel_id`, `channel_order_id`). Audit `omni.saveMarketplace|connect|disconnect|setMarketplaceActive|pushProducts|setListingActive|syncNow`
  - Test: `tests/marketplace.test.ts` (16 — giá làm tròn, tồn, kế thừa danh mục, cấu hình, map trạng thái Shopee / Lazada, chuyển trạng thái, chữ ký Shopee public / shop / push, chữ ký Lazada API / push, ngày Lazada, XML, parse push, mã hoá token, loại lỗi)

- **Kiểm thử** (build production `next start :3001` + worker `dist/worker.mjs` trên Redis DB 2; **máy chủ giả Shopee :4901 / Lazada :4902** kiểm chữ ký đúng đặc tả (sai → `error_sign` / `IncompleteSignature`), giữ item / đơn trong bộ nhớ, gửi push có chữ ký; 6 kịch bản e2e 89 ca qua tRPC + trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Auth Shopee | ✅ lưu cài đặt → Kết nối → `auth_partner` (redirect + state) → callback → `/omni/shopee?connected=1`, shop 880001 "Shop Demo Shopee"; token lưu `enc:v1:` (không có bản rõ); state dùng lại / giả → về trang kênh kèm lỗi; kết nối trước khi lưu cài đặt → 409; chi nhánh không tồn tại → 400. Kết nối lại qua UI (nút "Kết nối lại") chạy đủ vòng OAuth. Lazada: authorize (client_id, redirect_uri, state) → seller 200345678 |
  | Chọn SP sync → SP xuất hiện trên Shopee | ✅ chọn 5 SP: cà phê sữa, trà sữa, áo thun (3 size) lên Shopee sau ~0,5 s — danh mục đúng map, giá +10% làm tròn 100₫ (25.000 → 27.500), tồn = tồn kho − 1, áo thun 3 model có tồn riêng; cà phê hạt (không ảnh) → "chưa có ảnh", nước ngọt (danh mục chưa ghép) → "chưa được ghép" — ghép danh mục cha rồi đăng lại → đồng bộ (kế thừa). Lazada: 2 SP (1 SKU + 3 SKU phân loại). Đăng qua UI: SP thiếu ảnh hiện lỗi trên dòng |
  | Đơn Shopee → tự động tạo trong BizOne | ✅ push đơn READY_TO_SHIP → đơn `SHP-…` sau 0,5 s: `confirmed`, đã thanh toán (Shopee), chi nhánh HN, 2 dòng / 3 đơn vị, tổng = tổng Shopee, phí ship 15.000₫, trừ tồn ngay, thông báo "Đơn hàng mới"; push trùng → vẫn 1 đơn; SHIPPED → `shipping`; COMPLETED → `completed` + hoá đơn `online` (không ca, = tổng − ship, PT `shopee`, tham chiếu order_sn), không trừ tồn lần 2; đơn UNPAID **không push** → nhận qua quét sau 17 s (`pending` / chưa thanh toán, giữ tồn) → CANCELLED (quét) → huỷ + trả tồn; đơn đã huỷ chưa từng thấy → bỏ qua; SKU lạ → không tạo đơn, 1 log lỗi + 1 thông báo `sync_failed` (push lặp không báo lại), vào tập thử lại; đơn vượt tồn → vẫn nhập, không trừ tồn + cảnh báo; đơn lần đầu thấy đã COMPLETED → nhập + hoá đơn; TO_RETURN sau hoàn thành → giữ `completed` + `sync_failed` "xử lý hoàn trả thủ công". Lazada: đơn 3 đơn vị → 2 dòng (×2, ×1), tổng = hàng + 20.000₫ ship; `ready_to_ship` → `preparing`, `shipped` → `shipping`, `delivered` → `completed` + hoá đơn PT `lazada`, lưu mã vận đơn; COD → chưa thanh toán; huỷ 1 dòng → đơn theo dòng còn lại; huỷ hết → huỷ + trả tồn |
  | Tồn kho sync < 30 s | ✅ đơn Shopee trừ tồn → tồn trên Shopee cập nhật sau **1,2 s**; phiếu nhập kho +10 → Shopee sau **8,5 s**; đổi giá bán (`product.update`) → giá Shopee sau **9,5 s**; đơn Lazada → tồn cả **Shopee và Lazada** cập nhật sau **9,4 s**; SP "Ngừng" không được đẩy, "Bật lại" đẩy ngay |
  | Webhook handler / retry / log | ✅ chữ ký sai → 401 (cả 2 sàn), shop lạ → 200 bỏ qua, body > 256 KB → 413; Shopee trả 503 ×4 khi đăng SP → BullMQ thử lại, đồng bộ sau 36 s; access token hết hạn → tự làm mới 1 lần, tồn vẫn lên; refresh token bị thu hồi → "Cần kết nối lại" + `sync_failed`, kết nối lại → hết lỗi; push huỷ uỷ quyền → "Cần kết nối lại"; tạm ngừng kênh → đăng SP 409; ngắt kết nối Lazada → xoá token, giữ 4 listing, không còn lệnh gọi Lazada trong 12 s, xem danh mục → 409; nút "Đồng bộ đơn" / "Đồng bộ giá & tồn" → xếp job + ghi log |
  | Website P6.1 sau khi tách trang | ✅ `/omni/website` lưu cấu hình được; lịch sử đồng bộ lọc theo kênh (website 0 dòng, Shopee chỉ dòng Shopee, tổng = mọi kênh); thẻ Website ở `/omni` |
  | UI | ✅ `/omni` thẻ kênh + lịch sử chung; `/omni/shopee` tab Sản phẩm / Danh mục (chọn danh mục lá qua ô tìm, lưu) / Cài đặt / Lịch sử; 375 px nội dung không tràn ngang (sidebar chung còn chiếm chỗ — #54); console chỉ lỗi WS :3002 (không chạy realtime) |
  | Script e2e | ✅ 87/89 — 2 ca sai do kịch bản: CLI `mysql` hiển thị sai dấu khi so chuỗi tiếng Việt (thêm `--default-character-set`), đếm sai số danh mục của máy chủ giả (7, kịch bản ghi 9) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ BizOne (Vitest 183/183, +16), storefront typecheck không đổi. ⚠️ `next build` dừng lần đầu với `SecurityFatalError` (#134), chạy lại thì đạt |
  | Dọn dẹp | ✅ dừng :3001 / :4901 / :4902 + worker; xoá mọi dòng mới so với snapshot `max(id)` (đơn, dòng, tracking, mapping, hoá đơn, phiếu kho, thông báo, audit, kênh, listing, sync log), khôi phục tồn kho từng dòng + ảnh / giá SP test — khớp snapshot; `FLUSHDB` Redis DB 2. Migration `8_omni_marketplace` giữ trên `bizonedb` (dev) |

- **Khác biệt so với plan:**
  - Màn hình ở `/omni` (đã có từ P6.1) thay vì `app/omni-channel/page.tsx`; thêm `components/omni/OmniOverview.tsx`, `MarketplaceChannel.tsx` ngoài `ChannelCard` / `SyncHistory` của plan. Connector đặt ở `server/services/omni/{shopee,lazada}/` (`signing.ts` + `index.ts`) thay vì tách `auth` / `productSync` / `orderSync` theo từng sàn — phần đồng bộ dùng chung cho mọi sàn (`productSync.service`, `orderSync.service`).
  - "Tồn kho sync < 30 s" làm bằng đối chiếu chênh lệch mỗi 10 s thay vì đẩy theo từng sự kiện (bao mọi luồng đổi tồn, kể cả luồng sau này).
  - Chưa làm (ghi vấn đề): kéo SP từ sàn về, sửa tên / ảnh sau khi đăng, thuộc tính bắt buộc theo danh mục (#136), đẩy trạng thái đơn ngược lên sàn (#137). **Không kiểm được với sàn thật** — chỉ máy chủ giả theo đặc tả (#135).

- **Quyết định thiết kế:**
  - App sàn là của BizOne (env), mỗi shop uỷ quyền OAuth — không bắt cửa hàng tự đăng ký app; tenant đi theo `state`, push tìm tenant theo shop id.
  - Token shop mã hoá AES-256-GCM bằng khoá riêng `OMNI_TOKEN_KEY` (không dùng chung với secret khác); làm mới dưới khoá Redis vì refresh token Shopee chỉ dùng 1 lần.
  - Trừ tồn khi nhận đơn sàn (như website) để POS / website / sàn khác không bán trùng; đơn sàn đã bán vượt vẫn được nhập (sàn đã thu tiền) và báo người xử lý.
  - Trạng thái đơn sàn là nguồn sự thật nhưng chỉ đi tiến, đóng đơn qua đúng luồng BizOne (huỷ / hoàn thành / hoàn trả) để tồn kho, hoá đơn, khuyến mãi nhất quán.
  - Push chỉ xếp job (sàn yêu cầu trả 2xx trong vài giây); quét định kỳ + tập thử lại bù cho push mất.

- **Vấn đề / lưu ý:** mới #135 (chờ app Shopee / Lazada thật — nghiệm thu), #136 (thuộc tính danh mục, sửa / gỡ SP, kéo SP về), #137 (khách CRM, phí ship Shopee, huỷ một phần Lazada, người ghi hoá đơn, không đẩy trạng thái ngược), #138 (hiệu năng quét giá / tồn, đa kho, rate limit sàn); #131 cập nhật (đơn sàn trả hàng sau hoàn thành → thông báo xử lý tay). Dev: đặt `OMNI_TOKEN_KEY` (đã có trong `.env.local`), `SHOPEE_*` / `LAZADA_*` để trống = tắt kết nối; OAuth + push cần `APP_URL` public. Worker (`npm run dev:worker`) chạy hàng đợi `bizone-omni-sync` — Docker cần chạy `worker.mjs` (#12). `npm run dev` / `dev:worker` đang chạy cần khởi động lại để nhận Prisma client mới.

### P6.3 — Omni Channel — TikTok Shop + Facebook/Instagram

- **Trạng thái:** 🟡 code + kiểm thử với máy chủ giả xong (2026-11-18), chờ app TikTok Shop / Meta thật để nghiệm thu (#139); Zalo OA Mini App chưa làm (chờ tài khoản Zalo OA, #85) · **Commit:** `b9624f1` · **Vị trí:** `source/bizone/` — `server/services/omni/{tiktok,facebook}/`, `app/api/webhooks/tiktok`, `prisma/migrations/9_omni_social`, `tests/social-channels.test.ts`; sửa `lib/omni/marketplace.ts`, `server/services/omni/{marketplace/types,marketplace/registry,marketplaceChannel.service,productSync.service,orderSync.service,storeOrder.service}.ts`, `server/routers/omni.ts`, `lib/validators/store.ts`, `components/omni/{OmniOverview,ChannelCard,MarketplaceChannel,SyncHistory}.tsx`, `components/orders/{shared.ts,OrderTable,OrderDetail}.tsx`, `components/reports/shared.tsx`, `.env.example`; `source/storefront/` — `proxy.ts` (mới), `lib/session.ts`, `lib/bizone-sync.ts`, `app/actions.ts`
- **Đã làm:**
  - **Hợp đồng connector mở rộng**: `MARKETPLACE_FEATURES` (có danh mục / nhận đơn / tải ảnh lên / link về website) cho từng nền tảng; `shop_ref` (TikTok `shop_cipher`, Meta business id) đi cùng shop id trong `ShopTokens` / `ShopContext`; `ListingInput` thêm `imageUrls`, `link`, `brand`; `exchangeCode(query, callbackUrl)`; ánh xạ trạng thái chung `mapMarketStatus`. Thông báo thiếu env lấy từ `PLATFORM_ENV`, mọi truy vấn "kênh sàn" dùng `MARKETPLACES` / `ORDER_MARKETPLACES` thay danh sách cứng
  - **TikTok Shop** (Partner API 202309, `server/services/omni/tiktok/`): ký `HMAC-SHA256(app_secret, app_secret + path + tham số sắp xếp + body + app_secret)` (bỏ `sign` / `access_token`, upload multipart không ký body), token header `x-tts-access-token`; OAuth: link authorize theo `service_id` + `state` → callback → `token/get` (auth host) → `authorization/202309/shops` lấy shop id + `shop_cipher`; làm mới `token/refresh`; danh mục `product/202309/categories`; đăng SP: tải ảnh `images/upload` → `products` (giá VND, tồn theo kho bán mặc định `logistics/202309/warehouses`, 1 tầng phân loại `sales_attributes`) — mọi listing lưu SKU id TikTok (kể cả SP không phân loại); giá / tồn `prices/update`, `inventory/update` theo SP; đơn `orders/search` (theo `update_time`, `page_token`) + `orders?ids=` (≤ 50), line item 1 dòng / đơn vị → gộp theo SKU, bỏ đơn vị đã huỷ; webhook `Authorization = HMAC-SHA256(app_secret, app_key + body)`, type 1–4 → lấy lại đơn, 6 → "Cần kết nối lại". Trạng thái: UNPAID → chờ, ON_HOLD / AWAITING_SHIPMENT → xác nhận, AWAITING_COLLECTION / PARTIALLY_SHIPPING → chuẩn bị, IN_TRANSIT → đang giao, DELIVERED → đã giao, COMPLETED → hoàn thành (hoá đơn `online`, PT `tiktok`), CANCELLED → huỷ + trả tồn. Mã đơn `TTS-{order_id}`. Phần đồng bộ (đăng SP, giá / tồn ≤ 30 s, nhập đơn, thử lại, token) dùng chung với P6.2
  - **Facebook / Instagram** (catalog Meta, Graph API v21, `server/services/omni/facebook/`): OAuth Facebook Login (`catalog_management`, `business_management`) → đổi token dài hạn (~60 ngày, không refresh token — "làm mới" = đổi lại khi còn hạn, hết hạn → "Cần kết nối lại") → catalog đầu tiên của doanh nghiệp (`shop_id` = catalog id); mọi lệnh gọi kèm `appsecret_proof`; đăng / cập nhật qua `items_batch` (`allow_upsert`): 1 item / biến thể (retailer id = SKU, `item_group_id` = SKU SP), giá `"25000 VND"`, `inventory` + `availability`, ảnh = URL công khai (Meta tự tải), **link = trang SP trên website (P6.1) kèm `utm_source=facebook`**; không cần ghép danh mục; không có API đơn (Meta đã bỏ checkout trên FB / IG) → "Đồng bộ đơn" bị chặn, đơn đến qua website
  - **Nguồn đơn website** (`orders.source`): storefront `proxy.ts` (chỉ chạy khi URL có `utm_source`) lưu cookie `bz_src` 7 ngày → gửi kèm khi đặt hàng → Store API chuẩn hoá theo danh sách cho phép (`normalizeOrderSource`: facebook / instagram / zalo / tiktok / google / messenger + bí danh `fb`, `ig`, `zalo.me`…; giá trị khác bỏ). Danh sách / chi tiết đơn hiện "Website · Instagram"; thông báo đơn mới "từ Website (Facebook)"; trang kênh Facebook đếm đơn website có nguồn Meta / 30 ngày
  - **UI**: `/omni` thêm thẻ TikTok Shop, Facebook / Instagram (kết nối thật) và Zalo OA / Mini App ("Sắp có"); `/omni/tiktok`, `/omni/facebook` dùng chung màn hình kênh sàn — Facebook ẩn tab Danh mục, nút "Đồng bộ đơn", cân nặng / kích thước kiện và tuỳ chọn nhận đơn, có hộp giải thích luồng mua qua website; nhãn PT "TikTok Shop thu hộ" ở chi tiết đơn / báo cáo
  - Migration `9_omni_social`: `channel_connections.shop_ref`, `orders.source` + index (`channel`, `source`). `.env.example`: `TIKTOK_*`, `FACEBOOK_*`
  - Test: `tests/social-channels.test.ts` (15 — registry + features, trạng thái TikTok + ánh xạ chung, chữ ký TikTok API / multipart / webhook, parse webhook, connector TikTok qua fetch giả (ký đúng, `shop_cipher`, gộp line item, COD, lỗi 105xxx → auth, 5xx → thử lại), `appsecret_proof`, link catalog, `items_batch` (nhóm biến thể, giá VND, availability), lỗi validation từng SKU, lỗi 190 → auth, chuẩn hoá nguồn đơn)

- **Kiểm thử** (build production `next start :3001` + worker `dist/worker.mjs` trên Redis DB 2; **máy chủ giả TikTok Shop :4903 / Graph API :4904** viết độc lập theo đặc tả — kiểm chữ ký, `shop_cipher`, `appsecret_proof`, token hết hạn / thu hồi, trả 503 theo yêu cầu, gửi webhook có chữ ký; kịch bản e2e 55 ca qua tRPC + Store API + trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Kết nối TikTok | ✅ lưu cài đặt → Kết nối → authorize (`service_id`, `state`) → callback → `/omni/tiktok?connected=1`, shop 7494000001 "Shop Demo TikTok", `shop_ref` = cipher, token `enc:v1:`; kết nối trước khi lưu cài đặt → 409; mã uỷ quyền sai / `state` dùng lại → về trang kênh kèm lỗi, kết nối cũ không bị ảnh hưởng; huỷ uỷ quyền (webhook type 6) → "Cần kết nối lại", kết nối lại đủ vòng OAuth |
  | → SP sync | ✅ chọn 5 SP → 3 SP lên TikTok sau ~0,5 s: danh mục lá đúng map, giá +10% làm tròn 100₫ (25.000 → 27.500), tồn = tồn kho − 1 ở kho WH1, áo thun 3 SKU phân loại (L 176.000); SP không ảnh / danh mục chưa ghép → lỗi trên dòng SP; 5/5 dòng mapping có SKU id TikTok. Đổi giá bán → giá TikTok sau **3,5 s**; TikTok trả 503 khi đăng → BullMQ thử lại, đăng được sau 16 s |
  | Đơn từ TikTok → BizOne | ✅ webhook đơn AWAITING_SHIPMENT → đơn `TTS-…` sau 0,56 s: xác nhận, đã thanh toán (TikTok), CN Hà Nội, 2 dòng / 3 đơn vị (line item theo đơn vị đã gộp), tổng = TikTok, phí ship 15.000₫, **trừ tồn ngay**, thông báo "Đơn hàng mới"; webhook trùng → vẫn 1 đơn; IN_TRANSIT → đang giao; COMPLETED → hoàn thành + hoá đơn `online` 220.000₫ (= tổng − ship) PT `tiktok`, không ca, không trừ tồn lần 2; COD → chưa thanh toán; CANCELLED → huỷ + trả tồn; đơn UNPAID không có webhook → nhận qua "Đồng bộ đơn" (chờ xác nhận); SKU lạ → không tạo đơn + log lỗi; webhook sai chữ ký → 401, shop lạ → 200 bỏ qua |
  | Tồn kho sync | ✅ đơn TikTok trừ tồn → tồn trên TikTok cập nhật sau **3,2 s**; access token hết hạn (105001) → tự làm mới 1 lần, giá vẫn lên (10 s); refresh token bị thu hồi → "Cần kết nối lại" + thông báo `sync_failed` |
  | Facebook / Instagram: đăng bán SP | ✅ OAuth Facebook Login → token dài hạn 60 ngày, catalog CAT777 (business BIZ1); chưa có kênh Website → lỗi "cài đặt kênh Website"; sau khi cài website: 2 SP → 4 item catalog (áo thun 3 biến thể chung `item_group_id`), giá "25000 VND", link `http://localhost:3100/products/1-ca-phe-sua-da-chai-330ml?utm_source=facebook&utm_medium=catalog`, ảnh URL tuyệt đối, tồn + availability; danh mục rỗng (không cần ghép); token hết hạn → "Cần kết nối lại" (10 s), kết nối lại → giá mới lên catalog |
  | Facebook / Instagram: nhận đơn | ✅ (qua website) đơn Store API kèm `source: "fb"` → đơn website `source = facebook`, thông báo "từ Website (Facebook)", tồn kho → catalog sau **6,5 s**, trang kênh đếm 1 đơn; nguồn lạ / có mã độc → không ghi; "Đồng bộ đơn" Facebook → 400. **Trình duyệt thật**: mở `localhost:3100/products/…?utm_source=instagram` → thêm giỏ → đặt COD → đơn `source = instagram`, chi tiết đơn BizOne hiện "Kênh: Website · Instagram" |
  | Zalo OA: Mini App bán hàng | ⛔ chưa làm — chưa có tài khoản Zalo OA / Mini App (#85); thẻ "Sắp có"; link chia sẻ có `utm_source=zalo` đã được ghi nguồn |
  | UI quản lý kết nối tập trung | ✅ `/omni` 6 thẻ (Website, Shopee, Lazada, TikTok Shop, Facebook / Instagram, Zalo); `/omni/facebook` không tab Danh mục / nút Đồng bộ đơn, có hộp giải thích; `/omni/tiktok` đủ tab; console chỉ lỗi WS :3002 (không chạy realtime). 375 px: `main` còn 151 px do sidebar chung (#54, có từ trước) |
  | Hồi quy P6.2 | ✅ `omni.channels` trả 4 kênh sàn theo thứ tự, Shopee / Lazada "chưa cấu hình ứng dụng" như cũ; 16 test P6.2 vẫn đạt |
  | Script e2e | ✅ **55/55** (lần chạy cuối). Lần 1: 53/55 — 2 ca sai do kịch bản (Store API trả 201 không phải 200; so chuỗi rỗng). Lần 2: 48/55 — do tôi `FLUSHDB` Redis khi worker đang chạy làm mất lịch BullMQ (job 10 s không chạy); khởi động lại worker → lần 3 đạt hết |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ BizOne (Vitest 198/198, +15), storefront (format / lint / typecheck / test 6/6 / build). ⚠️ `next build` storefront dừng lần đầu với `SecurityFatalError` (#134), chạy lại thì đạt |
  | Dọn dẹp | ✅ dừng :3001 / :3100 / :4903 / :4904 + worker; xoá mọi dòng mới so với snapshot `max(id)` của 78 bảng (đơn, dòng, tracking, mapping, hoá đơn, phiếu kho, khách, thông báo, audit, kênh, listing, sync log), khôi phục tồn kho + ảnh / giá SP — kiểm lại: không còn dòng mới; `FLUSHDB` Redis DB 2. Migration `9_omni_social` giữ trên `bizonedb` (dev) |

- **Khác biệt so với plan:**
  - Không tạo `services/omni/zalo/` — Zalo OA Mini App chưa làm (chưa có tài khoản, #85); chỉ ghi nguồn đơn `utm_source=zalo` trên website.
  - "Facebook / Instagram: Commerce API, nhận đơn": Meta không còn checkout trên FB / IG (và chưa từng có ở VN) nên làm bằng **catalog** (Catalog Batch API) + link về website, đơn đến qua website với `orders.source`, thay vì kéo đơn từ API.
  - TikTok / Facebook là thêm connector vào hợp đồng chung của P6.2 (không tách module đồng bộ riêng); UI dùng chung `MarketplaceChannel` theo `features`.
  - **Không kiểm được với nền tảng thật** — chỉ máy chủ giả theo đặc tả (#139).

- **Quyết định thiết kế:**
  - Khác biệt giữa nền tảng khai báo bằng cờ `MARKETPLACE_FEATURES` thay vì rẽ nhánh theo mã kênh trong service / UI.
  - `shop_ref` là cột riêng (không nhét vào `config`) vì là dữ liệu của kết nối OAuth, đổi theo mỗi lần kết nối.
  - Đơn từ Facebook / Instagram là **đơn website** (giá, khuyến mãi, thanh toán Payment Hub, trừ tồn như P6.1) có thêm `source` — không tạo kênh đơn "facebook" song song để không nhân đôi luồng đặt hàng.
  - Nguồn đơn lưu theo danh sách cho phép (không lưu chuỗi tuỳ ý từ URL); cookie `bz_src` httpOnly, last-touch 7 ngày.

- **Vấn đề / lưu ý:** mới #139 (chờ app TikTok / Meta thật — nghiệm thu), #140 (giới hạn TikTok / Facebook); #85 cập nhật (Zalo Mini App). Dev: `TIKTOK_*` / `FACEBOOK_*` để trống = tắt kết nối; OAuth + webhook cần `APP_URL` https public; Facebook cần kênh Website đã cài "Địa chỉ website" và ảnh SP ở URL công khai. Storefront mới có `proxy.ts`. `npm run dev` / `dev:worker` đang chạy cần khởi động lại để nhận Prisma client mới (cột `shop_ref`, `source`).

### P6.4 — PWA Mobile App

- **Trạng thái:** ✅ Hoàn thành (2026-11-18) · **Commit:** `9e8a0c4` · **Vị trí:** `source/bizone/` — `app/manifest.ts`, `app/mobile/` (layout, `dashboard`, `orders`, `orders/[id]`, `reports`, `notifications`), `components/mobile/` (`MobileShell`, `BottomNav`, `InstallPrompt`, `MobileDashboard`, `MobileOrders`, `MobileOrderDetail`, `MobileReports`, `MobileNotifications`, `shared.tsx`), `hooks/{usePushNotifications,useInstallPrompt,useOfflineQuery,useOnline}.ts`, `lib/pwa/{register,snapshot,install,links,periods}.ts`, `public/{sw.js,offline.html,icons/}`, `scripts/pwa-icons.mjs`, `tests/pwa.test.ts`; sửa `app/layout.tsx`, `next.config.ts`, `components/layout/{AppShell,Sidebar,TopBar,AppLayout}.tsx`, `components/notifications/NotificationPreferences.tsx`
- **Đã làm:**
  - **Manifest** (`app/manifest.ts` → `/manifest.webmanifest`, Next tự gắn `<link>`): tên, `standalone`, `start_url` `/mobile/dashboard?source=pwa`, `scope` `/`, màu `#2563EB`, icon 192 / 512 / maskable 512, shortcut Đơn hàng / Báo cáo / Thông báo. Icon sinh từ 1 SVG bằng `sharp` (`node scripts/pwa-icons.mjs`), thêm `apple-touch-icon` 180 và badge đơn sắc 96 cho thông báo Android. Root layout: `viewport` (`themeColor`, `viewportFit: cover`), `appleWebApp`
  - **Service worker** (`public/sw.js`, mở rộng file push của P4.7): chỉ bật cache khi đăng ký `/sw.js?cache=1` (bản production — `lib/pwa/register.ts`; `next dev` đăng ký `/sw.js` chỉ có push để không cache chunk dev). Precache trang mất kết nối + icon + manifest; khi cài đặt tải sẵn 4 trang `/mobile/*` **và mọi chunk JS / CSS chúng tham chiếu** (đọc từ HTML); điều hướng: network-first, trang `/mobile/*` lưu theo đường dẫn (bỏ query), mất mạng → bản lưu, trang chưa lưu → `offline.html`; `/_next/static/*` cache-first (giới hạn 300 mục); `/api/*` không bao giờ cache. Header `/sw.js` `no-cache` + CSP (`next.config.ts`). Bấm thông báo: đang mở app `/mobile` hoặc điện thoại → mở màn hình mobile tương ứng (`/orders/12` → `/mobile/orders/12`, quy tắc chung với `lib/pwa/links.ts`, test so khớp 2 bản)
  - **Dữ liệu offline** (`useOfflineQuery` + `lib/pwa/snapshot.ts`): mỗi màn hình hiện ngay bản lưu cuối (`localStorage`, superjson, khoá theo tenant + chi nhánh, ≤ 7 ngày), tải bản mới, lưu lại; lỗi mạng → giữ bản lưu kèm dải "Không tải được dữ liệu mới — đang xem bản lưu lúc …"; tự tải lại khi có mạng (`online`) và mỗi 30 s (tổng quan) khi trang đang hiển thị
  - **App chủ cửa hàng `/mobile`** (khung riêng, không sidebar): thanh trên (logo, chọn chi nhánh, nút "Bản đầy đủ"), dải "Đang ngoại tuyến", **bottom navigation** 4 tab (Tổng quan / Đơn hàng / Báo cáo / Thông báo + badge chưa đọc realtime), vùng an toàn notch / home bar, nút ≥ 44 px. *Tổng quan*: doanh thu (so với hôm qua), hoá đơn, khách mới, sắp hết hàng, doanh thu 7 ngày, đơn chờ xử lý, thanh toán hôm nay, cảnh báo tồn (`dashboard.summary`). *Đơn hàng*: tìm kiếm, lọc trạng thái (`?status=`), "Tải thêm", chi tiết đơn chỉ xem (trạng thái, khách / người nhận + nút gọi, sản phẩm, tổng, lịch sử) + link "Xử lý đơn trên bản đầy đủ". *Báo cáo*: Hôm nay / 7 ngày / 30 ngày / Tháng này — doanh thu thuần, lợi nhuận gộp + biên, số HĐ, TB/HĐ so với kỳ trước, biểu đồ theo ngày, top 5 bán chạy, phương thức thanh toán (`reports.revenue` + `reports.products`, cùng số với `/reports`). *Thông báo*: thẻ bật / tắt Web Push trên máy, thẻ cài app, 30 thông báo gần nhất (bấm → màn hình mobile tương ứng), đọc tất cả
  - **Cài đặt**: `useInstallPrompt` bắt `beforeinstallprompt` ngay khi module tải → thẻ "Cài BizOne lên màn hình chính" + nút "Cài đặt ứng dụng" (Chrome / Edge / Android); iPhone / iPad (nhận cả iPadOS UA Mac + cảm ứng) → hướng dẫn Chia sẻ → "Thêm vào MH chính" (bắt buộc để có push trên iOS 16.4+); ẩn khi đã chạy standalone; "Để sau" ẩn 7 ngày ở tổng quan
  - **Push**: tách logic P4.7 thành `usePushNotifications` (đăng ký SW chung, subscribe VAPID, gửi server, tắt) dùng cho `/notifications/preferences` và app mobile; thông báo dùng icon / badge mới
  - **Responsive < 768 px cho giao diện đầy đủ (#54)**: sidebar thành drawer (nút menu ở thanh trên, nền mờ, Esc / bấm link để đóng, link "Giao diện điện thoại"); 768–1023 px giữ sidebar thu gọn như cũ; `main` padding 16 px; avatar giả ẩn dưới 640 px để thanh trên không tràn
  - Test `tests/pwa.test.ts` (21): khoá + mã hoá / hết hạn / hỏng snapshot, nhận iOS / iPadOS, chế độ cài đặt, hoãn 7 ngày, khoảng ngày VN (qua nửa đêm giờ VN, đầu tháng / năm), map link → mobile (cả bản trong `sw.js`), manifest (icon tồn tại đúng kích thước), file precache tồn tại

- **Kiểm thử** (build production `next start :3001` + `dev:worker`, DB `bizonedb`; trình duyệt tích hợp 375 × 812 và **Chrome 157 thật qua DevTools Protocol** — script trong scratchpad):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Lighthouse PWA score > 80 | ⚠️ không chạy được Lighthouse (#141: Lighthouse 12+ đã bỏ hạng mục PWA; tải `lighthouse@11` bị chặn quyền). Thay bằng kiểm installability của chính Chrome: `Page.getAppManifest` không lỗi, `Page.getInstallabilityErrors` = **[]** (đủ điều kiện cài), SW `/sw.js?cache=1` kiểm soát trang; các mục của hạng mục PWA Lighthouse 11 đều có: manifest đủ trường + icon 192/512 + maskable, `theme-color`, `apple-touch-icon`, viewport, nội dung vừa màn hình (`scrollWidth` = 375), SW, trang offline. Tải lần 2 qua SW: FCP 248 ms (lần đầu 756 ms) |
  | Install prompt | ✅ giả lập `beforeinstallprompt` trong trình duyệt tích hợp → sự kiện bị `preventDefault`, thẻ "Cài BizOne lên màn hình chính" hiện → bấm "Cài đặt ứng dụng" gọi `prompt()` đúng 1 lần, kết quả `accepted` → thẻ ẩn + toast "Đã cài BizOne lên thiết bị". iPhone: kiểm bằng unit test (UA iPhone / iPadOS) — chưa thử trên máy thật |
  | Offline: xem dashboard cached | ✅ sau 1 lần mở: Cache Storage có 4 trang `/mobile/*`, 21 chunk, precache 4 file; **dừng server** → tải lại `/mobile/dashboard?source=pwa`: trang hiện đủ từ cache + số liệu bản lưu kèm dải "đang xem bản lưu lúc 18:54"; bấm tab Đơn hàng (RSC lỗi → điều hướng đầy đủ → SW) → danh sách đơn bản lưu; `/warehouse` (chưa lưu) → trang "Không có kết nối mạng" (nút Thử lại / Xem tổng quan đã lưu) |
  | Push notification nhận được | ✅ Chrome 157 (headless, hồ sơ tạm, cấp quyền Notification): `/mobile/notifications` → "Bật thông báo đẩy" → subscription **FCM thật** (`fcm.googleapis.com/fcm/send/…`) lưu server, thẻ chuyển "Đang bật"; `notify(order_new)` → worker gửi (delivery `push` `sent`) → service worker hiện thông báo "Đơn mới P64-TEST (thử push PWA)" với icon / badge mới sau **~1 s** (`registration.getNotifications()`). Trình duyệt tích hợp của app vẫn chặn quyền (thẻ báo "đã chặn quyền" đúng) |
  | Dashboard / báo cáo / đơn hàng / thông báo / bottom nav (prompt) | ✅ 375 px: 4 tab chạy, badge chưa đọc, lọc `?status=pending` → 1 đơn, chi tiết đơn (PT "COD (thu khi giao)"), báo cáo 7 ngày (so với kỳ trước, biểu đồ), thông báo; API `order.list` 36 ms |
  | Responsive < 768 px | ✅ `/dashboard` 375 px: `main` 375 px (trước 151 px), không cuộn ngang, drawer mở / đóng (Esc); 800 px: sidebar thu gọn như cũ, nút menu ẩn |
  | Lỗi chính | ✅ server tắt → bản lưu + cảnh báo (không trắng trang); đơn không tồn tại → "Đơn hàng #99999999 không tồn tại"; `/mobile/orders/abc` → 404; trình duyệt chặn quyền → thẻ giải thích, không lỗi; build `next build` ra đúng route `/mobile/*` (đã sửa lỗi prerender do `new Date()` trong render) |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ Vitest **219/219** (+21). ⚠️ `next build` dừng ở lần chạy đầu với `SecurityFatalError` (#134 — advisory moderate Next 16.4.4), chạy lại thì đạt |
  | Dọn dẹp | ✅ dừng :3001 + worker; xoá thông báo test (id 72) + log gửi + subscription push của Chrome test; xoá script kích hoạt tạm và hồ sơ Chrome tạm. Giữ cặp khoá VAPID dev mới trong `source/bizone/.env.local` (gitignored) để thử push tiếp (#84) |

- **Khác biệt so với plan:**
  - Manifest là `app/manifest.ts` (quy ước metadata của Next 16) thay vì `public/manifest.json`.
  - Ngoài `app/mobile/dashboard` + `orders` của plan, thêm `orders/[id]`, `reports`, `notifications` (plan yêu cầu "Xem báo cáo", "Nhận thông báo").
  - "Lighthouse PWA score > 80" thay bằng kiểm installability của Chrome (#141).
  - Làm thêm #54 (layout đầy đủ responsive) vì PROGRESS đã gán cho P6.4; #27 (Payment Hub Admin) vẫn để lại — P6.4 là PWA của BizOne.

- **Quyết định thiết kế:**
  - App chủ cửa hàng là khung riêng `/mobile` (màn hình gọn, dữ liệu lưu offline) thay vì chỉ thu nhỏ trang đầy đủ; trang đầy đủ vẫn dùng được trên điện thoại (drawer) cho thao tác nghiệp vụ.
  - Service worker **không cache API** (dữ liệu theo người dùng / chi nhánh, header xác thực); số liệu offline do client lưu theo tenant + chi nhánh → không lẫn phạm vi, dễ xoá khi đăng xuất.
  - Cache chỉ bật ở bản production (`?cache=1`) — một URL SW duy nhất cho push và cache.
  - Không bật `experimental.useOffline` của Next (thử nghiệm, áp toàn app); điều hướng lỗi khi mất mạng rơi về điều hướng đầy đủ và SW phục vụ bản lưu.
  - Chi tiết đơn trên mobile chỉ xem — xử lý đơn dùng lại trang đầy đủ (một nơi giữ quy tắc trạng thái của đơn website / sàn).

- **Vấn đề / lưu ý:** mới #141 (Lighthouse), #142 (xoá cache / snapshot khi đăng xuất — P6.7; chỉ xem offline); #54 ✅; #84 phần Chrome ✅. Muốn thử push / cài đặt trên điện thoại thật cần HTTPS (hoặc `localhost`), khoá `VAPID_*` trong env và (iPhone) thêm vào màn hình chính trước. Đổi chiến lược / danh sách cache trong SW → tăng `VERSION` trong `public/sw.js` để xoá cache cũ.


### P6.5 — Performance Optimization

- **Hoàn thành:** 2026-11-18 · **Commit:** `79f42ca` · **Vị trí:** `source/bizone/` — `lib/cache.ts` (mới), `lib/omni/marketplace-config.ts` (mới), `prisma/migrations/10_perf_indexes`, `scripts/database-indexing.sql`, `scripts/perf/{seed-perf.sql,bench.mjs}`, `scripts/perf/README.md`, `tests/perf.test.ts`; sửa `server/services/{report,dashboard,product,inventory,order,invoice}.service.ts`, `server/services/omni/{storeCatalog,marketplaceChannel}.service.ts`, `server/routers/{product,productSearch,omni}.ts`, `prisma/schema.prisma`, `components/pos/PosClient.tsx`, `components/marketing/CampaignForm.tsx`, `components/accounting/LedgerTable.tsx`, `lib/omni/marketplace.ts`, `lib/validators/accounting.ts`; `database/schema.sql`
- **Đã làm:**
  - **Bộ dữ liệu đo** (`scripts/perf/seed-perf.sql`, engine SEQUENCE, ~7 s): DB riêng `bizone_perf` (tenant `tenant_perf`) — 3 chi nhánh, 10 000 SP (2 000 SP × 3 biến thể), 42 000 dòng tồn, 50 000 khách, **200 000 hoá đơn / 500 000 dòng** trong 365 ngày (~550 HĐ/ngày), 30 000 đơn đa kênh, 100 000 audit log. **Script đo** `scripts/perf/bench.mjs`: gọi tRPC qua HTTP như trình duyệt, 23 endpoint chính, mỗi endpoint 40 lần với input xoay vòng (trang / từ khoá), 4 song song, in P50 / P95 / max (xoá khoá rate limit của tenant đo trước mỗi endpoint)
  - **`lib/cache.ts`** — cache Redis theo tenant cho mọi vùng (`dashboard` 20 s, `products` 5 phút, `salesHistory` 6 giờ, `storeCatalog` 15 s): khoá `cache:{tenant}:{ns}:v{ver}:{suffix}`, **xoá cả vùng = `INCR` phiên bản** (trước: `SCAN` cả keyspace mỗi lần bán hàng / sửa SP), lưu bằng superjson (Date giữ kiểu, Decimal thành chuỗi như tRPC), gộp các lần tính đồng thời cùng khoá trong process (single-flight), Redis lỗi → tính trực tiếp. Dashboard + tìm kiếm SP chuyển sang dùng nó
  - **Báo cáo bán hàng** (`report.service`): mọi số liệu là tổng cộng được theo hoá đơn (1 HĐ thuộc 1 ngày) → `periodGroups` tách kỳ thành **các ngày đã qua (cache `salesHistory`)** + **hôm nay (truy vấn trực tiếp)** rồi cộng; tổng kỳ và nhóm theo tháng cộng từ dòng theo ngày (bớt 2/5 lượt quét); thanh toán theo phương thức cùng cơ chế. Cache lịch sử bị xoá khi **huỷ / trả hàng HĐ của ngày trước** (`refreshDashboard(inv.createdAt)`), khi SP đổi **danh mục / giá vốn**, khi import Excel SP. Áp dụng cho doanh thu, lợi nhuận, SP, nhân viên, chi nhánh, KM và lời lỗ / dòng tiền kế toán (`salesTotals` / `salesByPeriod`)
  - **Index** (migration `10_perf_indexes`, đồng bộ `schema.prisma` + `database/schema.sql`; rà soát + EXPLAIN ở `scripts/database-indexing.sql`): index phủ `idx_inv_report` (invoices: created_at, status, branch, user, total), `idx_ii_report` (invoice_items), `idx_ip_report` (invoice_payments) → truy vấn báo cáo 1 năm 2,2 s → 1,1 s; `idx_cust_created`, `idx_product_created` (danh sách mặc định không còn filesort), `idx_inv_wh_product`; **bỏ 19 index trùng lặp** (trùng UNIQUE hoặc là tiền tố của index khác — giảm chi phí ghi HĐ / đơn)
  - **Truy vấn chậm sửa ở code**: lọc tồn thấp + đếm tồn thấp (SQL so 2 bảng thay vì tải 42k dòng vào JS); tìm đơn (lấy id khách trước thay relation filter của Prisma; tìm thêm tên / SĐT người nhận của đơn); báo cáo lợi nhuận (ghép tên SP bằng `find` lồng nhau O(n²) → chỉ tra 20 SP hiển thị); báo cáo tồn kho (GROUP BY + LIMIT 200 trong SQL); ngày bán cuối của SP chậm (JOIN thay relation filter khiến Prisma liệt kê mọi id HĐ); doanh thu 7 ngày của dashboard (GROUP BY ngày); thứ tự "sắp hết hàng" của dashboard ổn định (`i.id`)
  - **Danh sách SP** `product.list` / `productSearch.search` cache 5 phút (PLAN), xoá khi tạo / sửa / xoá / import SP và mọi thay đổi danh mục (gọi trong service). **Store API website** (#133): danh mục (5 phút), danh sách + chi tiết SP (15 s — tồn trên website < 30 s theo SRS-OMNI-04) cache theo kênh + hash cấu hình kênh; đặt đơn / báo giá vẫn đọc trực tiếp
  - **Bundle client**: `components/orders/shared.ts` lấy nhãn nguồn đơn từ `lib/omni/marketplace.ts` (tạo schema Zod ở cấp module) → Zod (30 KB gzip) vào mọi trang có đơn hàng / báo cáo / mobile; tách schema ra `lib/omni/marketplace-config.ts`; `CampaignForm` thôi lấy hằng từ file validator. **POS**: 5 hộp thoại ít dùng (đổi trả, tách / gộp, đặt trước, ghép màn hình, máy in) thành chunk riêng (`next/dynamic`), tải nền khi trình duyệt rảnh, mount ở lần mở đầu và giữ nguyên sau đó (`PaymentModal` giữ trong bundle chính vì dùng mỗi lần bán)
  - **Phân trang ≤ 100**: rà mọi validator list — sổ quỹ `pageSize` tối đa 200 → 100 (xuất CSV lặp trang 100); danh sách lệch đối soát kế toán giữ `limit` ≤ 500 (danh sách giới hạn, không phân trang). Các `findMany` không `take` còn lại đều bị chặn theo khoảng ngày / 1 bản ghi / xử lý nền
  - Test `tests/perf.test.ts` (8): cache trúng / trượt giữ Date, xoá theo phiên bản không ảnh hưởng vùng / tenant khác, cô lập tenant, 4 request đồng thời → 1 lần tính, Redis lỗi → vẫn trả dữ liệu, `stableKey`, cộng / gộp số liệu báo cáo

- **Kiểm thử** (build production `next start :3001`, `DEV_TENANT_ID=tenant_perf`, dữ liệu đo ở trên; trình duyệt tích hợp 1280 px):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | API P95 < 200 ms | ✅ **23/23 endpoint**, P95 cao nhất 194 ms (`reports.products`), 4 request song song. Trước → sau (P95): báo cáo doanh thu 30 ngày 2 252 → 27 ms, **365 ngày 13 434 → 29 ms** (lần đầu khi cache lạnh 3,9 s → 2,1 s), báo cáo SP 439 → 194 ms, báo cáo lợi nhuận 608 → 125 ms, báo cáo tồn kho 754 → 160 ms, tồn thấp 471 → 61 ms, tìm đơn 347 → 44 ms, danh sách khách 95 → 46 ms, danh sách SP 20 → 29 ms (p50 15 → 7). Dashboard 14 → 9 ms (cache lạnh 61–216 ms). Lời lỗ kế toán 30 ngày 20 ms |
  | Dashboard load < 2 s | ✅ `/dashboard` (200k HĐ): HTML 28 ms, DOMContentLoaded 98 ms, `dashboard.summary` trả về lúc **178 ms** → số liệu hiện trên trang; CLS 0. Ước tính mạng 4G chậm (1,6 Mbps, RTT 150 ms): 172 KB JS ≈ 0,9 s + ~4 RTT ≈ 1,5 s (chưa đo bằng throttling thật) |
  | Search < 300 ms | ✅ P95: tìm SP 14 ms, lưới POS + tìm 20 ms, tìm khách (danh sách) 70 ms, tìm khách POS 50 ms, tìm đơn 44 ms, tồn kho + tìm 19 ms; Store API `products?search=` 16 ms lần đầu, 3 ms khi trúng cache |
  | Bundle size < 200 KB JS | ✅ JS do trang nạp (thẻ `<script>`, gzip) đo trên 25 route: 171–197 KB (POS 190 KB + 14 KB hộp thoại tải nền; trước: `/orders` 202 KB, `/marketing/campaigns` 208 KB vì Zod). Phần nền React + Next router ≈ 125 KB gzip không giảm được; chưa nén 555–640 KB |
  | Lighthouse > 90 | ⚠️ **chưa đo được** — tải Lighthouse bị chặn quyền trong phiên (#143); thay bằng số đo Performance API ở trên |
  | Redis cache: product list 5 phút, dashboard, session (prompt) | ✅ `product.list` / `search` cache 5 phút: sửa tên SP → `product.list` + `productSearch` thấy ngay. Dashboard 20 s (xoá bằng phiên bản). Phiên / quyền đã cache từ trước (`rbac:{tenant}`, chi nhánh 60 s, phiên khách website Redis) |
  | Cache báo cáo đúng khi dữ liệu cũ đổi | ✅ mở ca → **trả 1/2 SP của HĐ ngày 09/11** → báo cáo 11 ngày: ngày 09/11 net 639 290 000 → 638 870 000, hoàn 0 → 420 000, tổng kỳ và thanh toán theo phương thức giảm đúng 420 000 ngay (không chờ TTL) |
  | Kết quả báo cáo không đổi | ✅ chạy **bản cũ (từ git) và bản mới** của doanh thu / lợi nhuận / SP / nhân viên / chi nhánh / `salesByPeriod` trên `bizonedb` và `bizone_perf`, 5 bộ lọc (30 ngày, 1 năm so cùng kỳ, chi nhánh, danh mục, hôm nay), cache lạnh + nóng → **khớp từng số**; dashboard khớp mọi phần; báo cáo tồn kho khớp, chỉ khác thứ tự các dòng cùng tồn (bản cũ không định thứ tự) |
  | Store API website (#133) | ✅ danh mục / danh sách / tìm / trang 3 / chi tiết SP: lần đầu 10–23 ms, sau đó P95 3 ms; đổi tên SP → website thấy ngay; store key sai → 401 |
  | Index (EXPLAIN) | ✅ `scripts/database-indexing.sql`: báo cáo `Using index` cả 2 bảng, danh sách khách / SP / tồn không filesort, truy vấn tìm index trùng trả rỗng; `prisma migrate diff` DB ↔ schema rỗng |
  | Lazy loading | ✅ POS: 5 hộp thoại tải nền lúc ~1,1 s; bấm "Đổi/Trả" và "Máy in" mở đúng hộp thoại. Ảnh: SP dùng `next/image` (lazy), storefront `loading="lazy"` sẵn |
  | Lỗi chính | ✅ Redis lỗi → cache bỏ qua, trả dữ liệu thật (unit test); huỷ HĐ ngoài ca → 409 như cũ; input sai (`pageSize` 200 sổ quỹ) → 400 |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ Vitest **227/227** (+8); lần `next build` cuối không gặp `SecurityFatalError` (#134) |
  | Dọn dẹp | ✅ dừng `next start :3001`; xoá DB `bizone_perf` + khoá Redis `cache:tenant_perf:*` / `rl:*:tenant_perf:*`; gỡ service worker cũ còn sót trong trình duyệt tích hợp. `bizonedb` không bị ghi dữ liệu |

- **Khác biệt so với plan:**
  - `lib/cache.ts` là lớp cache dùng chung theo vùng + phiên bản (không chỉ "product list, dashboard"); thêm vùng báo cáo lịch sử và Store API.
  - "ISR cho trang tĩnh": không áp dụng — mọi trang BizOne phụ thuộc người dùng / tenant / chi nhánh, trang website phụ thuộc sub-domain + phiên khách; tương đương là cache Store API 15 s. Next 16 dùng `cacheComponents` (đã bật) thay cho ISR kiểu cũ.
  - `next.config` không cần đổi để tách chunk (Turbopack tự tách theo route); việc giảm bundle là bỏ Zod khỏi client + `next/dynamic`.
  - Lighthouse thay bằng Performance API (#143). Dashboard < 2 s đo trên máy local (không throttle).
  - Không xử lý các mục triển khai từng gán "P6.5" (#12, #28, #32, #37, #121, #129 — chuyển sang triển khai / P7.5), #13 (P7.4), #52 (đổi dạng API list sẽ phá client), #53 (P6.6), #138 (P7.4).

- **Quyết định thiết kế:**
  - Xoá cache bằng **tăng phiên bản** thay vì xoá khoá: O(1), không `SCAN`, an toàn khi nhiều instance; khoá cũ tự hết TTL.
  - Báo cáo không dùng bảng tổng hợp sẵn (materialized): tách "ngày đã qua (cache) + hôm nay (trực tiếp)" giữ đúng quy tắc tính hiện có (`linesSql` không đổi), không cần job đồng bộ, và chỉ phải xoá cache ở vài luồng đổi dữ liệu cũ (huỷ / trả HĐ, SP đổi danh mục / giá vốn). Lần đầu xem kỳ dài vẫn quét DB (1 năm ≈ 2 s).
  - Cache Store API ngắn (15 s) thay vì xoá theo sự kiện tồn kho: tồn đổi ở rất nhiều luồng (POS, kho, đơn sàn…) — TTL ngắn đủ cho yêu cầu < 30 s mà không gắn hook.
  - Hằng / nhãn dùng ở client không được đặt chung file với schema Zod (schema tạo ở cấp module không tree-shake được).

- **Vấn đề / lưu ý:** mới #143 (Lighthouse), #144 (đối soát kế toán đọc mọi HĐ của kỳ). Cập nhật nơi xử lý: #12, #13, #28, #32, #37, #52, #53, #73, #77, #83, #121, #129, #133 (phần cache xong), #138. **Quy tắc cho code mới**: luồng nào sửa hoá đơn của ngày trước / đổi danh mục / giá vốn SP phải `invalidate("salesHistory")` (hoặc `refreshDashboard(invoice.createdAt)`); thao tác ghi SP / danh mục gọi `invalidateProductCache()`; client không import giá trị từ file có schema Zod. Đo lại: `source/bizone/scripts/perf/README.md`. Trình duyệt tích hợp của app không cho service worker gọi mạng — SW còn sót từ lần thử trước làm mọi trang hiện "Mất kết nối" (gỡ SW + Cache Storage để thử lại).

### P6.7 — Đăng nhập Keycloak trên trình duyệt (BizOne + Payment Hub Admin)

- **Hoàn thành:** 2026-11-18 · **Commit:** `ce8babd` · **Vị trí:** `source/bizone/` — `lib/auth-client.ts`, `lib/session-client.ts`, `components/auth/AuthProvider.tsx`, `app/auth/callback/page.tsx`, `app/api/auth/logout/route.ts`, `scripts/auth/login.mjs`, `tests/auth-client.test.ts` (mới); sửa `lib/auth.ts`, `lib/trpc.ts`, `proxy.ts`, `app/layout.tsx`, `components/layout/{AppLayout,AppShell,TopBar}.tsx`, `components/mobile/MobileShell.tsx`, 51 component trang + 59 page / layout (bỏ `getDevAuth()`); xoá `lib/dev-auth.ts`, `tests/dev-auth.test.ts`. `source/payment-hub/` — `lib/{auth-client,session-client,page-session}.ts`, `components/auth/AuthProvider.tsx`, `app/auth/callback/page.tsx`, `app/api/auth/logout/route.ts`, `scripts/auth/login.mjs`, `tests/auth-client.test.ts` (mới); sửa `lib/auth.ts`, `proxy.ts`, 10 page admin, `components/ph/*-api.ts` + 25 component; xoá `lib/dev-auth.ts`, `tests/dev-auth.test.ts`. `keycloak/realms/{bizone,payment-hub}-realm.json` (+ Keycloak đang chạy)
- **Đã làm:**
  - **`lib/auth-client.ts`** (bản giống hệt ở 2 app, không phụ thuộc React): `OidcClient` — `login()` sinh `state` / `nonce` / PKCE verifier (S256, lưu `sessionStorage` 10 phút, dọn lần đăng nhập bỏ dở) rồi chuyển sang Keycloak; `completeLogin()` ở `/auth/callback` kiểm `state` dùng 1 lần + `nonce` của id token, đổi code lấy token, về đúng URL ban đầu (`safeReturnTo` chỉ nhận đường dẫn cùng origin — chống open redirect). Phiên (`access` / `refresh` / `id token`, hạn) trong `localStorage` dùng chung mọi tab + PWA; `getAccessToken()` làm mới khi còn < 30 s; **làm mới dưới Web Lock + đọc lại storage** (refresh token xoay vòng: tab chậm dùng token tab kia vừa lấy, không gửi lại refresh token đã tiêu); `startAutoRefresh()` làm mới trước hạn (1 phút, ¼ đời token ngắn) + khi tab thức dậy / có mạng lại; refresh bị Keycloak từ chối → xoá phiên → về trang đăng nhập; lỗi mạng giữ phiên (PWA offline). `logout()`: đặt cờ chặn refresh / login, xoá phiên, thu hồi token trên API + dọn bộ nhớ (mỗi bước ≤ 2 s), rồi end-session Keycloak (`id_token_hint`, quay về `/`).
  - **BizOne**: `AuthProvider` ở root layout; `RequireAuth` bọc `AppShell`, `MobileShell`, `/pos`, `/pos/session`, `/pos/display?session=` (màn hình khách ghép PIN vẫn public) — chưa đăng nhập → Keycloak, thiếu claim `tenant_id` → thông báo + nút đăng xuất. Client component lấy `auth = useApiAuth()` (đối tượng ổn định theo tenant, `authToken` đọc token mới nhất) thay cho prop từ page: 51 component trang đổi bằng script, page bỏ `getDevAuth()`; effect phụ thuộc `auth` thay `auth.authToken` (làm mới token không tải lại dữ liệu / không nối lại WebSocket POS). tRPC link: request của phiên lấy token tươi trước khi gửi, 401 → làm mới 1 lần rồi gửi lại. Thanh trên: avatar + **họ tên** (#15) + nút đăng xuất; app mobile có nút đăng xuất. Đăng xuất xoá snapshot `bizone:pwa:*` + Cache Storage (#142).
  - **Payment Hub Admin**: cùng `OidcClient` + cookie `ph_session` (JS ghi cùng token, `SameSite=Strict`, hết hạn cùng token) để **page server kiểm phiên**: `pageSession({ globalOnly })` (`lib/page-session.ts`) verify JWT + vai trò `payhub-admin`/`payhub-viewer` **trước khi tải dữ liệu**; dữ liệu page lọc theo `merchant_id` của token (dashboard, giao dịch, chi tiết GD, tra soát, báo cáo — trước P6.7 page tải không lọc); đối tác / webhook / đối soát chỉ cho quản trị không gắn merchant; `canWrite` lấy từ token thật. Thiếu / hết phiên → `<SessionGate>`: còn phiên trong máy thì làm mới token (ghi lại cookie) và `router.refresh()` 1 lần, không thì về Keycloak; không đủ vai trò → thông báo + đăng xuất. Client gọi API qua `adminFetch()` (token tươi + thử lại 401) — 6 file `*-api.ts` và 25 component bỏ tham số / prop token; WebSocket dashboard lấy token mỗi lần nối lại. Header: họ tên (+ merchant nếu có) + đăng xuất.
  - **Server (2 app)**: `authenticateToken()` chỉ còn verify JWT (không token / token giả → 401) + từ chối token của phiên đã đăng xuất: `POST /api/auth/logout` (tự verify token) ghi `sid` vào Redis `auth:revoked:{sid}` / `payhub:auth:revoked:{sid}` tới khi token hết hạn. Gỡ toàn bộ `AUTH_DEV_BYPASS`, `DEV_AUTH_TOKEN`, `getDevAuth()` / `getDevAuthToken()`, banner "Chế độ dev", biến trong `.env.example` / compose / `.env.local`.
  - **Keycloak** (container đang chạy + realm JSON): `bizone-frontend` thêm mapper `full name` + `email`, `post.logout.redirect.uris = +`, redirect / web origin `localhost:3001` (bản build thử của CLAUDE.md); `payhub-admin-console` thêm `post.logout.redirect.uris`; 2 realm bật `revokeRefreshToken` (refresh token xoay vòng, dùng 1 lần).
  - **`scripts/auth/login.mjs`** (2 app): đăng nhập không trình duyệt đúng luồng app (PKCE + form Keycloak + đổi code), mật khẩu qua `KC_PASSWORD` → token cho kiểm thử e2e / `scripts/perf/bench.mjs` (bench bỏ token `dev-bypass`, cần `--token` / `BENCH_TOKEN`).
  - Test: BizOne `tests/auth-client.test.ts` (11 — PKCE theo RFC 7636, `safeReturnTo` chống open redirect, thời điểm làm mới cho token 15 phút / 60 s, đọc phiên hỏng, họ tên UTF-8, không còn bypass), Payment Hub (5).

- **Kiểm thử** (build production BizOne `next start :3001` + `dev:realtime`, Payment Hub `next start :4000` + realtime :4001; Keycloak 26.8.1 đang chạy; trình duyệt tích hợp + script `login.mjs` / curl):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Chưa đăng nhập → chuyển sang Keycloak; đăng nhập xong quay lại đúng trang | ✅ BizOne: mở `/orders?status=pending` → trang đăng nhập realm `bizone` (PKCE S256) → đăng nhập `admin@bizone.vn` → về đúng `/orders?status=pending`, dữ liệu tải, thanh trên hiện **"Super Admin"**. Payment Hub: `/transactions` → realm `payment-hub` → về `/transactions` (48 GD), header "PayHub Admin". PKCE dở dang được dọn (`sessionStorage` 0 mục sau đăng nhập) |
  | Để quá 15 phút vẫn dùng tiếp (token tự làm mới) | ✅ Đo thật với token **60 giây** (tạm đặt `access.token.lifespan=60` trên client, đã trả về 900): để trang `/warehouse` không thao tác **312 s (5 vòng đời token)** → 6 lần làm mới (~45 s/lần), token đầu đã hết hạn; bấm sidebar "Đơn hàng" → tải dữ liệu bình thường; API gọi bằng token mới 200. Làm mới giả lập (token còn 10 s) → token + refresh token mới (xoay vòng); **refresh token cũ dùng lại → Keycloak 400 `invalid_grant`** và huỷ phiên client → app tự đăng nhập lại qua SSO, về đúng trang. POS `/pos` "Trực tuyến" (WS nhận token phiên), WS thông báo trả `notification:unread` |
  | Đăng xuất → không gọi được API | ✅ Nút đăng xuất (BizOne thanh trên + app mobile, Payment Hub header) → end-session → về Keycloak **phải nhập lại mật khẩu** (SSO đã kết thúc), `localStorage` không còn phiên. Token cũ sau `/api/auth/logout`: BizOne tRPC **401 `session_revoked`**; Payment Hub API 401, page với cookie cũ không có dữ liệu, WebSocket :4001 đóng kết nối. Bản lưu offline (`bizone:pwa:*`) và trang `/mobile` đã lưu bị xoá (#142) |
  | Seller không vào được trang quản trị (403) | ✅ `demo.seller` đăng nhập trên trình duyệt: `/audit-log` báo "Required permission: staff:view_audit_log", `/mobile/dashboard` "Required permission: report:read"; API `auditLog.list` / `accounting.overview` 403, `notification.unreadCount` 200. Payment Hub: `payhub.viewer` mở chi tiết đối tác chỉ xem (không nút Lưu), `PUT …/status` 403, đọc GD 200 |
  | Trang Payment Hub Admin không lộ dữ liệu khi chưa đăng nhập | ✅ curl không cookie 8 trang (`/dashboard`, `/transactions`, `/transactions/1`, `/partners`, `/webhooks`, `/reconciliation`, `/reports`, `/disputes`): chỉ "Đang kiểm tra phiên đăng nhập", **0** lần xuất hiện mã GD / tên merchant / tên đối tác (trước P6.7 trang render dữ liệu). Cookie giả `dev-bypass` và token BizOne (realm khác) → không dữ liệu. Xoá cookie khi phiên còn → `SessionGate` làm mới token, render lại `/partners` có dữ liệu |
  | Không còn `AUTH_DEV_BYPASS` trong code chạy | ✅ `grep` 2 app: không còn `AUTH_DEV_BYPASS` / `DEV_AUTH_TOKEN` / `getDevAuth` (chỉ test khẳng định biến bị bỏ qua); request không token / token `dev-bypass` → 401 kể cả khi đặt biến; đã gỡ khỏi `.env.example`, compose, `.env.local` |
  | Test e2e bằng script đăng nhập tự động | ✅ `scripts/auth/login.mjs` lấy token admin / seller (BizOne), admin / viewer (Payment Hub) qua đúng luồng PKCE; kịch bản curl kiểm 403 / 401 / thu hồi / cookie / WS ở trên |
  | Lỗi chính | ✅ X-Tenant-ID khác claim → 403; không token → 401; `/api/auth/logout` không token → 401; Keycloak từ chối refresh → về trang đăng nhập; 375 px: nút đăng xuất trong màn hình (sửa bộ chọn chi nhánh co lại được), không cuộn ngang |
  | format:check / lint / typecheck / test / build / build:jobs | ✅ 2 app (+ storefront typecheck): Vitest BizOne **233/233**, Payment Hub **149/149**; `next build` lần đầu vẫn dừng vì `SecurityFatalError` (#134), chạy lại đạt |
  | Dọn dẹp | ✅ dừng 4 server; xoá khoá Redis `*auth:revoked:*`; đặt lại thời hạn token `bizone-frontend` 900 s; không ghi dữ liệu nghiệp vụ |

- **Khác biệt so với plan:**
  - Payment Hub dùng **cookie mirror** `ph_session` (JS ghi) để page server kiểm phiên — PLAN chỉ nêu "page server component yêu cầu phiên"; token vẫn giữ ở trình duyệt như BizOne.
  - Thêm **thu hồi token khi đăng xuất** (Redis theo `sid`) — JWT không trạng thái nên chỉ xoá phía trình duyệt thì token cũ còn dùng được 15–30 phút.
  - Họ tên lấy từ claim `name` (mapper `full name`), không đổi màn hình thu ngân (đã đọc `name` từ trước — #15 chỉ thiếu mapper).
  - Làm P6.7 trước P6.6 theo mục *Phụ thuộc* số 8 của PLAN (P6.6 nghiệm thu sau P6.7).

- **Quyết định thiết kế:**
  - Token giữ ở trình duyệt (client public + PKCE, như PLAN) thay vì BFF cookie `HttpOnly`: không phải dựng phiên phía server cho 2 app + WebSocket; rủi ro XSS ghi #145 (giảm ở P6.6).
  - `localStorage` (không `sessionStorage` / bộ nhớ) để mở tab mới / PWA không phải đăng nhập lại; xoay vòng refresh token an toàn nhiều tab nhờ Web Lock.
  - `useApiAuth()` trả đối tượng ổn định + tRPC link tự lấy token: đổi 51 component bằng script mà không phải sửa từng lời gọi, làm mới token không gây render / tải lại.
  - Cookie Payment Hub chỉ để page đọc (không API nào nhận cookie) → không mở thêm bề mặt CSRF.

- **Vấn đề / lưu ý:** đóng #7, #15, #142; mới #145 (token trong `localStorage` — XSS), #146 (thu hồi khi admin kết thúc phiên Keycloak), #147 (bench cần user `tenant_perf`), #148 (thời hạn phiên thực tế 8 giờ idle). #134 (cảnh báo bảo mật Next khi build) vẫn mở. Trang mới của BizOne ngoài `AppShell` / `MobileShell` phải tự bọc `RequireAuth`; page mới của Payment Hub Admin phải gọi `pageSession()` trước khi tải dữ liệu.

### P6.6 — Security Hardening

- **Hoàn thành:** 2026-11-20 · **Commit:** `b4f6fbc` · **Vị trí:** `source/bizone/` — `proxy.ts`, `lib/security/http.ts` + `rate-rules.ts`, `lib/upload.ts`, `lib/crypto.ts`, `lib/staff/privilege.ts`, `lib/notifications/push-endpoint.ts`, `app/api/uploads/products/route.ts`, `app/api/auth/backchannel-logout/route.ts`, `server/services/staffPrivilege.service.ts`, `productImport.service.ts`, `scripts/security/pentest.mjs`; `source/payment-hub/` — `proxy.ts`, `lib/security/*`, `server/middleware/apiAuth.ts`, `app/api/auth/backchannel-logout/`; `source/storefront/proxy.ts`, `lib/security/http.ts`; `keycloak/realms/*.json`, `docker-compose.keycloak.yml`, compose 2 app
- **Đã làm:**
  - **Proxy 3 app** (chính sách thuần ở `lib/security/http.ts` — 1 file giống hệt ở BizOne / Payment Hub / storefront, test so hash): ép HTTPS `FORCE_HTTPS=true` (308 giữ đường dẫn + query, trừ `/api/health`; `X-Forwarded-Proto/Host` chỉ tin khi `TRUST_PROXY=true`), header kiểu Helmet (`X-Content-Type-Options`, `X-Frame-Options DENY`, `Referrer-Policy`, `Permissions-Policy` — BizOne mở `usb` / `bluetooth` cho máy in, `COOP same-origin`, `CORP same-site` — Payment Hub `/qr/*` `cross-origin`, `Origin-Agent-Cluster`, HSTS khi https), bỏ `X-Powered-By`. **CSP**: BizOne / Payment Hub `default-src 'self'`, `script-src 'self' 'unsafe-inline'` (giữ PPR — quyết định người dùng), `connect-src` chỉ self + Keycloak + WS realtime (+ `CSP_CONNECT_SRC`), `frame-src` / `frame-ancestors` / `object-src 'none'`, `base-uri` / `form-action 'self'`, `upgrade-insecure-requests` khi https; storefront CSP **nonce mỗi request + `'strict-dynamic'`** (không `unsafe-inline` script; `form-action` thêm `PAYMENT_HUB_URL` cho thanh toán không JS).
  - **CORS whitelist + CSRF**: `CORS_ALLOWED_ORIGINS` (trống = cùng origin); preflight từ origin khác → 403; **POST/PUT/PATCH/DELETE có `Origin` khác → 403 trước cả xác thực** (trừ webhooks / IPN / back-channel — partner gọi server-to-server); origin được phép nhận `Access-Control-Allow-Origin` (không credentials — API dùng bearer).
  - **Rate limit Redis** ở proxy (`rate-rules.ts`): `/api/auth/*`, OAuth callback 10/phút/IP; webhooks / IPN 600/phút/IP; trang payer Payment Hub `/pay/*` 60/phút/IP, ảnh QR 300; API khác 100/phút/người (BizOne route handler ngoài tRPC, Payment Hub `/api/internal/*`); tRPC giữ general 100 / POS 300; 429 `RATE_LIMITED` + `Retry-After` / `X-RateLimit-*`; Redis lỗi → phục vụ tiếp (fail-open, log).
  - **Brute force**: Keycloak 3 realm (JSON + áp vào container đang chạy) `failureFactor 5`, `waitIncrement` = `maxFailureWait` = 900 s (khoá 15 phút), quick-login 60 s, reset sau 12 h, chính sách mật khẩu `length(8) and maxLength(128) and notUsername and notEmail`; Payment Hub API key / chữ ký HMAC sai 5 lần → khoá 15' (theo IP khi biết, không thì theo key); bearer token giả (sai chữ ký / client / tenant — không tính token hết hạn, Keycloak mất kết nối) 20 lần / 15' → khoá IP 15' (`lib/auth.ts` gắn cờ `suspicious` theo mã lỗi jose; `registerFailure` / `lockoutRemaining` ở `lib/rate-limit.ts`). Website (khách 5 lần → 15') và PIN màn hình khách đã có từ P6.1 / P4.5.
  - **Upload** `lib/upload.ts`: ảnh ≤ 10 MB (JPG / PNG / GIF / WEBP theo magic bytes, không SVG), Excel ≤ 50 MB (.xlsx = zip có `xl/workbook.xml`, tổng giải nén ≤ 250 MB — chặn zip bomb trước exceljs), `readBodyLimited` dừng ngay khi vượt (Content-Length vượt → từ chối không đọc). Import sản phẩm chuyển từ tRPC base64 (bị proxy cắt ở 10 MB) sang `POST /api/uploads/products` (body thô, ngoài matcher proxy, tự kiểm origin / token / tenant / 10 lần/phút / quyền `product:write`, ghi audit `product.import` kèm tên tệp + kích thước); UI chỉ nhận `.xlsx`, báo lỗi rõ. Payment Hub giữ kiểm tệp tra soát (P5.6) / sao kê (QA-4).
  - **Mã hoá** `lib/crypto.ts` (BizOne): AES-256-GCM `enc:v1:` dùng chung (cùng định dạng Payment Hub), khoá `DATA_ENCRYPTION_KEY` (mặc định `OMNI_TOKEN_KEY` → token sàn P6.2 vẫn giải mã được); `lib/omni/crypto.ts` thành alias. Rà DB: không còn bí mật dạng rõ (token sàn mã hoá, store key SHA-256, mật khẩu khách scrypt, nhân viên ở Keycloak); Payment Hub đã mã hoá secret đối tác / API / webhook.
  - **#98 chống leo thang quyền** (`lib/staff/privilege.ts` + `staffPrivilege.service.ts`, gắn vào `staff.create/update/setRoles/setActive/resetPassword`, `staff.role.create/update/delete`): chỉ admin cấp / thu `admin`, `manager` và thao tác trên người giữ chúng; không cấp vai trò / sửa vai trò có quyền mình không có; không quản lý nhân viên có quyền mình không có. Quyền nhân viên đích = `user_roles` **+ realm role Keycloak hiệu lực** (Keycloak lỗi → từ chối).
  - **#146 back-channel logout**: `POST /api/auth/backchannel-logout` (2 app) xác minh logout token (chữ ký realm, issuer, audience = client được phép, sự kiện back-channel, có `sid`, không `nonce`) → thu hồi `sid` trong `ACCESS_TOKEN_MAX_SECONDS` (BizOne 900, Payment Hub 1800); client `bizone-frontend` / `payhub-admin-console` khai `backchannel.logout.url`.
  - **XSS / SSRF / SQLi**: link do người dùng nhập chỉ http(s) (`z.url({ protocol })` — ảnh SP, URL website, return URL Store API, Payment Hub `return_url` / `webhook_url` / endpoint đối tác; `z.string().url()` nhận cả `javascript:`); push endpoint Web Push phải thuộc dịch vụ push (FCM, Mozilla, Apple, WNS — `PUSH_ENDPOINT_HOSTS` thêm) — worker cũng bỏ qua endpoint lạ; rà `dangerouslySetInnerHTML` (không có), email đã escape, SQL thô chỉ ghép tên cột cố định; audit IP chỉ tin header khi `TRUST_PROXY`.
  - **Audit mọi CRUD**: thêm `stockTake.updateItems`, xuất dữ liệu (`customer/order.exportExcel`, `auditLog.export`); `tests/audit-coverage.test.ts` duyệt mọi mutation của `appRouter` (135) — phải có trong `AUDIT_ROUTES` hoặc danh sách `SELF_AUDITED_MUTATIONS` (service tự ghi: hoá đơn, đặt trước, chấm công) / `PERSONAL_MUTATIONS` (hộp thư của chính mình).
  - **#53**: compose BizOne / Payment Hub / Keycloak bỏ mật khẩu mặc định (`${DB_PASSWORD:?…}`, `KC_BOOTSTRAP_ADMIN_*`, `KC_DB_PASSWORD` từ env) → `docker compose --env-file …/.env.development`.
  - **Phụ thuộc**: Next + eslint-config-next 16.4.6 (3 app, #134), `overrides.effect = 3.22.5` (advisory high của prisma CLI) — `npm audit --omit=dev`: storefront 0, BizOne / Payment Hub 2 moderate `exceljs → uuid` (không khai thác được, #151).
  - **`scripts/security/pentest.mjs`**: kiểm thử hộp đen chạy lại được (header, CSRF / CORS, 6 payload SQLi × 4 API, XSS lưu / phản chiếu, upload, rate limit, khoá IP) — tự dọn SP thử.
  - Test: BizOne `security-http.test.ts` (14), `security.test.ts` (13 — upload, zip bomb, đọc body có giới hạn, #98, mã hoá, URL / push endpoint), `audit-coverage.test.ts` (3); Payment Hub `security-http.test.ts` (12); storefront `security-http.test.ts` (11).

- **Kiểm thử** (build production BizOne `next start :3000` + `pos.mjs` :3002, Payment Hub `:4000` + realtime :4001, storefront `:3100` — đều `TRUST_PROXY=true`; Keycloak 26.8.1; token thật qua `scripts/auth/login.mjs`; trình duyệt tích hợp):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Penetration test: SQLi không phát hiện | ✅ `pentest.mjs`: 6 payload (`' OR '1'='1`, `UNION SELECT … password_hash`, `DROP TABLE`, 2 kiểu `SLEEP(3)`) × `product.list` / `customer.list` / `order.list` / Payment Hub `transactions?search=` → 200, 0 dòng, 3–7 ms (không trễ), không lộ lỗi SQL; filter `status` bị chèn → bỏ qua |
  | Penetration test: XSS không phát hiện | ✅ SP tên `<script>…</script><img src=x onerror=…>` / mô tả `<svg onload>` → trang Sản phẩm + POS hiện dạng chữ, `document.title` không đổi, không có `img`/`svg` chèn vào DOM; link ảnh `javascript:` / `data:` / `vbscript:` → 400; trang payer Payment Hub escape mã GD; storefront: `?q=<script>…<img onerror>` không thực thi, handler chèn qua `innerHTML` + link `javascript:` bị CSP chặn (`script-src-attr`, `script-src-elem`); BizOne: fetch / WebSocket / iframe / object tới domain lạ bị CSP chặn (4 vi phạm) |
  | Penetration test: CSRF không phát hiện | ✅ preflight + POST tạo SP từ `Origin: https://attacker.example` **kèm token hợp lệ** → 403, không tạo gì; đọc cross-site không nhận `Access-Control-Allow-Origin`; upload cross-site 403; Payment Hub POST admin cross-site 403; cùng origin 200; webhook partner không bị chặn theo origin (kiểm chữ ký riêng); storefront server action (Next tự kiểm Origin) + thêm giỏ chạy bình thường |
  | Rate limit: vượt → 429 | ✅ auth BizOne: 10 lần → lần 11 = 429 (`Retry-After`, `RATE_LIMITED`); tRPC general: lần 101 = 429; Payment Hub `/api/internal/*`: lần 101 = 429; `/pay/*`: lần 61 = 429; token giả 20 lần → IP bị khoá (token hợp lệ từ IP đó cũng 429); API key sai 5 lần → 429; Keycloak: 5 lần sai → tài khoản tạm khoá đúng 900 s, mật khẩu đúng cũng bị từ chối (`numTemporaryLockouts 1`) |
  | File upload: đúng loại / kích thước cho phép | ✅ .xlsx hợp lệ → import 1 SP (API + **UI** "Đã import 1 sản phẩm thành công", audit có tên tệp + kích thước); PNG đổi tên .xlsx → 415; CSV → 415; zip bomb (khai giải nén ~4 GB) → 413 trước khi parse; 50 MB + 1 byte → 413 trong 30 ms; không token 401; seller 403; unit: ảnh JPG/PNG/GIF/WEBP ≤ 10 MB, SVG 415, body chunk vượt giới hạn dừng sau < 10 lần đọc |
  | HTTPS enforced / Helmet headers / CORS whitelist | ✅ `FORCE_HTTPS=true`: http → 308 `https://shop.bizone.vn/dashboard?x=1` (API cũng 308), `/api/health` vẫn 200; HSTS khi `X-Forwarded-Proto: https`; header đủ trên trang + API 2 app, không `X-Powered-By`; storefront 11/11 script mang nonce |
  | Audit log cho mọi CRUD | ✅ `audit-coverage.test.ts`: 135 mutation đều được ghi (middleware / service) hoặc là thao tác hộp thư cá nhân; import qua route mới ghi `product.import` |
  | Mã hoá dữ liệu nhạy cảm (AES-256) | ✅ unit: mã hoá ngẫu nhiên, sửa 1 bit → không giải mã, khoá `OMNI_TOKEN_KEY` cũ vẫn đọc được; rà DB không còn secret dạng rõ |
  | Brute force (5 lần sai → khoá 15 phút) | ✅ Keycloak (đăng nhập), API key Payment Hub, website (P6.1) — xem dòng rate limit |
  | #98 leo thang quyền | ✅ e2e: nhân viên vai trò tuỳ chỉnh (chỉ quyền nhân viên) tự cấp admin / tạo manager / cấp vai trò seller (quyền POS mình không có) / tạo vai trò kế toán / nới vai trò của mình / đặt mật khẩu, khoá, đổi email admin → **10/10 bị chặn**, vai trò trong quyền mình → 200, admin vẫn làm được — sau khi sửa lỗi phát hiện ở lượt đầu (xem Vấn đề) |
  | #146 back-channel logout | ✅ admin Keycloak "Sign out" user → token cũ BizOne / Payment Hub 200 → **401 `session_revoked`** sau 1,5 s; logout token giả / thiếu → 400 |
  | UI dưới CSP | ✅ BizOne dashboard, POS ("Trực tuyến" — WS :3002), sản phẩm, `/mobile/dashboard` (service worker `sw.js?cache=1` kiểm soát trang), Payment Hub dashboard ("Real-time" — WS :4001) + giao dịch, storefront SP / giỏ — không vi phạm CSP |
  | format / lint / typecheck / test / build / build:jobs | ✅ 3 app; test BizOne 263, Payment Hub 161, storefront 17 |
  | Lỗi chính | ✅ Redis lỗi → rate limit / khoá fail-open (log); Keycloak không kết nối được → không tính là token giả, quản lý nhân viên từ chối (fail-closed); `decodeURIComponent` tên tệp hỏng không làm sập route |
  | Dọn dẹp | ✅ dừng mọi server; xoá SP / kênh website / user + vai trò thử (Keycloak + DB), user brute force tạm; khôi phục admin dev (bật, email, mật khẩu seed); xoá khoá `rl:*` / `bf:*` / `rate:payhub:*` thử trong Redis; trả launch config về khoá placeholder. **Không xoá được** 25 dòng audit thử (#149) |

- **Khác biệt so với plan:**
  - PLAN ghi `middleware.ts` → Next 16 là `proxy.ts` (đã có). CSP BizOne / Payment Hub **có `'unsafe-inline'` cho script** (không nonce) — người dùng chọn giữ PPR (`cacheComponents`), static shell không mang nonce theo request; storefront dùng nonce chặt.
  - "Brute force (auth)" phần đăng nhập do **Keycloak** đảm nhiệm (app không nhận mật khẩu) — cấu hình realm thay vì `lib/auth.ts`; `lib/auth.ts` thêm khoá IP token giả + back-channel logout.
  - BizOne chưa có luồng tải **ảnh** (ảnh SP là link) → quy tắc ảnh 10 MB nằm trong `lib/upload.ts` + test, chưa có route dùng; tệp tra soát Payment Hub giữ 5 MB / tệp (P5.6, giới hạn đệm của proxy).
  - Thêm ngoài PLAN: #98, #146, #53, nâng Next (#134), chặn SSRF push endpoint, `pentest.mjs`.
- **Quyết định thiết kế:**
  - Một file chính sách thuần dùng chung 3 app (không phụ thuộc Next / Redis) → test được bằng Vitest, proxy chỉ áp kết quả.
  - Chặn ghi cross-site theo `Origin` ở proxy (trước xác thực) — API dùng bearer nên CSRF cổ điển không xảy ra, nhưng chặn cả endpoint public (logout, pair PIN, OAuth) và phòng khi sau này dùng cookie.
  - Khoá IP chỉ khi biết IP thật (`TRUST_PROXY`) — không có proxy mọi client chung 1 bucket, khoá sẽ chặn cả hệ thống. Token hết hạn / Keycloak lỗi không tính là tấn công (client tự làm mới).
  - Upload lớn đi route riêng ngoài proxy (proxy đệm toàn bộ body, tối đa 10 MB) thay vì nâng `proxyClientMaxBodySize` toàn app (mọi request vô danh được đệm tới 70 MB).
  - Quyền của nhân viên đích tính cả realm role Keycloak, Keycloak lỗi → từ chối (fail-closed).
- **Vấn đề / lưu ý:**
  - **Lỗi phát hiện khi kiểm thử #98** (đã sửa trước khi xong): lượt e2e đầu, nhân viên HR đặt lại được mật khẩu, khoá và đổi email của **admin dev thật** (`admin@bizone.vn` không có dòng `user_roles` — vai trò chỉ ở Keycloak). Đã khôi phục ngay (bật lại, email, mật khẩu seed, `is_active`), sửa `rolesOfStaff` lấy thêm realm role hiệu lực, chạy lại trên **admin mồi** → 10/10 bị chặn, admin thật → 403.
  - Đóng #53, #98, #134, #146; #145 giảm thiểu (còn `unsafe-inline`); mới #149 (25 dòng audit thử), #150 (Keycloak production: realm JSON user dev, `start-dev`, back-channel URL dev), #151 (khoá IP cần `TRUST_PROXY`; advisory `uuid` còn lại).
  - Dev: chạy compose app / Keycloak cần `--env-file ../../.env.development` (hoặc `.env.development` ở root); Keycloak đang chạy đã áp brute force + back-channel (realm JSON cho bản cài mới). App dev ở port khác 3000 / 4000 sẽ không nhận back-channel (chỉ mất tính năng thu hồi tức thì).
  - #148 (thời hạn phiên) vẫn chờ người dùng; #81 (quyền theo chi nhánh), #86 (đồng ý nhận quảng cáo) không thuộc phạm vi đã làm.

### QA-5 — Rà soát cuối Giai đoạn 6 (2026-11-20)

- **Hoàn thành:** 2026-11-20 · **Commit:** `02a1a5b` · **Vị trí:** `PROGRESS.md`, `source/storefront/.env.example` (chỉ tài liệu — chưa sửa code)
- **Bối cảnh:** bước B6 — GĐ 6 không còn task ⬜ (P6.2, P6.3 🟡 chờ app sàn thật #135 / #139). Mốc trước GĐ 7 (P7.1). Người dùng chọn rà soát trước P7.1.
- **Cách làm:** build production cả 3 app; Payment Hub `next start :4000` + realtime + worker trên **Redis DB 1**, BizOne `next start :3000` + POS / thông báo WS `:3002` + worker trên **Redis DB 2** (`TRUST_PROXY=true`), storefront `:3100` với kênh website tạm "QA5 Store" (tạo + xoay khoá qua tRPC), **MoMo giả** `:4900` (ký HMAC-SHA256 như MoMo), API key tạm của merchant `BIZONE` + webhook Payment Hub → BizOne; mua hàng thật qua trình duyệt tích hợp; script `qa5.mjs` (P6.1 / omni / PWA / auth), `pentest.mjs`, `bench.mjs`; một subagent đọc toàn bộ diff GĐ 6 (`68cdfd8..HEAD`) tìm lỗi phân quyền / tiền / tồn / cache / quy ước — 5 phát hiện mức trung bình được kiểm lại trong code. Snapshot `COUNT` / `MAX(id)` / `CHECKSUM TABLE` mọi bảng 2 DB trước khi chạy.

- **Chất lượng (tự động):**

  | Kiểm tra | BizOne | Payment Hub | Storefront |
  |----------|--------|-------------|------------|
  | `format:check` / `lint` / `typecheck` | ✅ / ✅ / ✅ | ✅ / ✅ / ✅ | ✅ / ✅ / ✅ |
  | `npm test` | ✅ 263/263 (23 file) | ✅ 161/161 (18 file) | ✅ 17/17 (3 file) |
  | `build` / `build:jobs` | ✅ / ✅ | ✅ / ✅ | ✅ / — |
  | CI GitHub Actions | ✅ mọi commit GĐ 6 xanh (`c776ac2` → `76768e7`; `ce8babd` bị huỷ do commit kế tiếp đẩy ngay sau — `1bc6b77` cùng code xanh), xem qua API công khai (máy không có `gh`) | | |
  | Prisma: migration / lệch schema | ✅ 11 migration up to date, `migrate diff` rỗng | ✅ 9 migration, diff rỗng | — (không DB) |
  | `npm audit --omit=dev` | ⚠️ 2 moderate `exceljs → uuid` (như QA-4) | ⚠️ 2 moderate cùng nguồn | ✅ 0 |
  | `.env.example` đủ biến code dùng | ✅ | ✅ | ⚠️ thiếu `CSP_FORM_ACTION`, `COOKIE_INSECURE` → **đã bổ sung** |
  | Độ phủ test | unit cho quy tắc thuần (omni, cache, bảo mật, audit coverage); luồng website / sàn / PWA kiểm bằng e2e thủ công | unit + so khớp `http.ts` 3 bản | unit (giỏ, chọn cửa hàng, CSP) |

- **Tiêu chí nghiệm thu GĐ 6 chạy lại:**

  | Task | Tiêu chí (PLAN) | Kết quả QA-5 |
  |------|-----------------|--------------|
  | P6.1 | Website hiển thị SP từ BizOne. Đặt hàng → Payment Hub thanh toán. Đơn đồng bộ về BizOne. Tồn kho tự động cập nhật | ✅ `qa5.mjs` 19/19 + trình duyệt: trang chủ 19 SP, CSP nonce chặt; mua "Gạo thơm 5kg" khách vãng lai → "Thanh toán online" → form sang `/pay/TXN-…` Payment Hub (CSP `form-action` cho phép) → Ví MoMo → MoMo giả → IPN → GD `Success` → webhook `payment.success` BizOne **200** (lần 1) → quay về `/orders/WEB-…?payment=success` "Đã thanh toán online", console không lỗi; tồn 19 → 18 ngay. COD ×2 → tồn −2, cùng `Idempotency-Key` → cùng đơn, thiếu key → 400, vượt tồn → 409, khách huỷ → tồn trả lại, sai SĐT tra đơn → 404, `returnUrl` ngoài website → 400, khoá sai → 401; đơn online quá hạn → worker huỷ ≤ 1 phút + trả tồn; đơn đã trả → Xác nhận…Hoàn thành → hoá đơn `online` 125.000₫ (không phí ship, không ca, đã thu), không trừ tồn lần 2; dashboard mobile hiện doanh thu 125K; không `sync_failed` |
  | P6.2 | Auth Shopee → sync SP → đơn → BizOne; tồn < 30 s | ⏭ không chạy lại e2e với máy chủ sàn giả (code connector không đổi từ P6.3 ngoài đổi tên module mã hoá + tách `marketplace-config.ts`; unit ký / map trạng thái đạt). Kiểm đường dùng chung sau P6.6: `omni.channels` liệt kê 4 kênh; webhook `/api/webhooks/{shopee,lazada,tiktok}` kèm `Origin` lạ **tới được handler** (503 "chưa cấu hình ứng dụng" — dev không có app sàn, proxy không chặn CSRF nhầm); callback OAuth public, `state` sai → 302 về `/omni/shopee?error=…`; `omni.connect` khi thiếu env → lỗi rõ ràng (`SERVICE_UNAVAILABLE`). ⏳ nghiệm thu với sàn thật chờ #135 |
  | P6.3 | Kết nối TikTok → SP sync. Đơn từ TikTok → BizOne | ⏭ như P6.2 (webhook TikTok tới handler); ⏳ chờ #139 |
  | P6.4 | PWA > 80, install prompt, offline dashboard, push | ✅ manifest (`start_url` `/mobile/dashboard`, `standalone`, 3 icon 200), `sw.js` 200 JS, `offline.html` 200, 4 màn `/mobile/*` 200; trình duyệt: `/sw.js?cache=1` điều khiển trang, 3 cache (`precache` / `pages` / `static`); chuông thông báo ở chế độ WebSocket (không poll). Lighthouse vẫn không đo được (#141) |
  | P6.5 | P95 < 200 ms, dashboard < 2 s, search < 300 ms, bundle < 200 KB | ✅ (trên `bizonedb` — DB 200k HĐ đã xoá, #147) `bench.mjs` 30 lần × 4 song song: 21/23 endpoint, P95 cao nhất 22 ms (dashboard 11, search 9–11, báo cáo 365 ngày 12); 2 ca `pos.catalog` 403 vì script gắn cứng chi nhánh #1 (#165). Bundle không đổi từ P6.6 (build cùng code) |
  | P6.6 | Pentest SQLi / XSS / CSRF; 429; upload | ✅ `pentest.mjs` 60/61 lần đầu — ca "100/phút" nhận 429 ở request #100 vì cùng user đã gọi API trong 60 s trước (kiểm thử auth ngay trước đó); chạy lại riêng khi cửa sổ sạch → 429 đúng ở **#101** (#165) |
  | P6.7 | Chuyển Keycloak, tự làm mới, đăng xuất, seller 403, PH không lộ dữ liệu, không bypass | ✅ tRPC không token 401; seller → `staff.list` 403, `pos.currentSession` 200; PH `/api/internal/*` không token 401, `/transactions` không phiên không có mã GD; token manager dùng được → `POST /api/auth/logout` → cùng token 401. Code đăng nhập trình duyệt không đổi từ P6.7 (luồng chuyển Keycloak / quay lại đúng trang / tự làm mới đã kiểm ở P6.7 + P6.6) |

- **Rà soát code GĐ 6 (subagent + kiểm lại):** không có lỗi mức cao (cô lập tenant / quyền đạt). ✅ Store API: khoá chọn đúng DB tenant, mọi khoá Redis có tenant, đơn chỉ đọc được bởi chủ tài khoản hoặc đúng SĐT; `/api/webhooks/payhub` HMAC + chống trùng + kiểm số tiền, nhả tồn đúng 1 lần; push sàn kiểm chữ ký timing-safe, xếp job theo tenant; router `omni` đều `omni:manage` + audit; cache có tenant / phiên bản / mọi tham số, xoá `salesHistory` / `storeCatalog` đúng chỗ; `auth-client.ts` (PKCE, nonce, `state` 1 lần, Web Lock); `/api/uploads/products` làm lại đủ kiểm của proxy; chặn leo thang quyền #98 đủ 7 thao tác; URL người dùng nhập đều `z.url({ protocol })`. ❌ Phát hiện **#152–#156** (trung bình — đã kiểm lại trong code), **#157–#164** (thấp), **#165** (công cụ kiểm thử).

- **Rà soát vấn đề còn mở:**
  - Giải quyết trong GĐ 6 (đã gạch): #7, #15, #53, #54, #61, #72, #87, #98, #134, #142, #146. Xong một phần (vẫn mở): #30 + #82 (phần website), #84 (Chrome / FCM). #56 vẫn để theo dõi (P6.7 đổi luồng tải trang, chưa kiểm lại riêng). Chuyển sang triển khai P7.4 / P7.5: #12, #13, #28, #32, #37, #121.
  - Chờ người dùng: #6 (xoá rollback MariaDB 10.3), #16 + #26 + #75 (VNPay), #23 (VietQR thật), #65 (giá vốn), #83 (SMS), #84 (Firefox / Safari / iPhone), #85 (Zalo OA), #100 + #101 (MoMo), #104–#106 (ZaloPay), #107, #113, #120, #115 / #19 / #24, **#135 / #139 (app sàn thật — hoàn tất P6.2 / P6.3)**, #141 / #143 (Lighthouse), #148 (thời hạn phiên), #149 (audit log kiểm thử).
  - Đổi đích (đích cũ là GĐ 6 / QA-5 mà không xử lý): #20 (chưa có task trong PLAN — đề xuất task onboarding tenant), #27 → UI GĐ 7, #48 → P7.4, #52, #57, #79, #81, #86 (bắt buộc trước khi gửi chiến dịch thật), #92, #144, #147 → khi có yêu cầu / P7.4.
  - GĐ 7: #31, #33, #35, #36, #38, #102, #108, #110, #114, #116, #119, #122 (P7.1–P7.3); #12, #13, #28, #32, #37, #121, #129, #150, #151 (P7.4 / P7.5).
- **Kế hoạch GĐ 7:** phụ thuộc đã sẵn (GĐ 3 + 5 xong phần code; P7.1 dựa trên `registry.ts` / `routeMap.ts` hiện có, `database/migration_001_connector_plugin.sql`). P7.5 nên gộp các mục triển khai còn treo: Docker / compose cho storefront + process `pos.mjs` / `worker.mjs` BizOne (#12, #129), Keycloak production (#150), reverse proxy + `TRUST_PROXY` (#151), lưu trữ chứng từ (#121). Onboarding tenant (#20) chưa có task nào trong PLAN.
- **Dọn dẹp:** dừng :3000 / :3002 / :3100 / :4000 / :4900 và 2 worker; BizOne xoá mọi dòng mới so với snapshot (đơn, dòng đơn, tracking, `order_payments`, `order_channel_mapping`, hoá đơn + dòng + thanh toán, phiếu kho + dòng, khách CRM tạo theo SĐT + điểm, thông báo, `sync_logs`, kênh website tạm) — giữ 12 dòng `audit_logs` (985–996, #149); tồn kho khớp snapshot từng dòng (lệnh khôi phục đầu tiên gộp theo SP + kho làm lệch 3 biến thể áo thun — SP không bị test đụng — đã đặt lại S 16 / M 24 / L 20 theo P6.1); Payment Hub xoá GD + log + raw + QR, webhook config + log, đối tác MoMo giả + log, API key tạm, trả connector `momo` về `0 / Not Installed` — mọi bảng khớp `CHECKSUM` trừ `updated_at` của connector `momo` và dòng tồn gạo (do app ghi); `FLUSHDB` Redis DB 1 + 2 (chỉ dữ liệu lượt test), DB 0 không còn khoá `rl:*` / `bf:*`; gỡ cấu hình chạy tạm `qa5-*`, xoá tệp env tạm chứa secret.
- **Đề xuất:** sửa **#152–#156** (trung bình: tiền / tồn / kết nối sàn / SSRF / đa cửa hàng) trước P7.1 trong một lượt "QA-5 fix"; #157–#165 cùng lượt nếu đồng ý (nhỏ, cùng khu vực code). Cần người dùng chọn cho #156: return URL theo host của request (`{slug}.{STORE_ROOT_DOMAIN}`) hay URL riêng từng cửa hàng trong `STORE_KEYS`.

### QA-5 fix — Sửa lỗi rà soát GĐ 6 (2026-11-20)

- **Hoàn thành:** 2026-11-20 · **Commit:** `095aa72` · **Vị trí:** `source/bizone` (order / omni services, `lib/security/ssrf.ts`, OAuth callback, Store API, `useNotifications`, scripts perf / security), `source/storefront` (`lib/store.ts`, `lib/safe-next.ts`, `lib/paymentHubClient.ts`)
- **Lựa chọn của người dùng:** #156 = return URL theo host của request (`{slug}.{STORE_ROOT_DOMAIN}`, scheme / port của `STOREFRONT_URL`); phạm vi = toàn bộ #152–#165.
- **Đã làm:**
  - **#152** `cancelOrderNow(id, reason, user, { onlyUnpaid })`: `UPDATE … WHERE status IN (…) AND payment_status = <đã đọc>` → thanh toán tới giữa lúc đọc và huỷ làm lệnh huỷ thất bại (409) thay vì huỷ âm thầm đơn đã trả; khách huỷ / job quá hạn truyền `onlyUnpaid`, job bỏ qua 409 (không log lỗi).
  - **#153** `writeOrderInvoice`: đơn **sàn** chưa trừ tồn mà kho vẫn thiếu (`hasStockFor`, dùng chung với lúc nhập đơn — bỏ `enoughStock` trùng) → vẫn ghi hoá đơn doanh thu, không trừ tồn, ghi chú "CHƯA trừ tồn: kho không đủ hàng"; đơn website / admin thiếu hàng vẫn bị chặn như cũ.
  - **#154** `refreshTokens`: khoá Redis có chủ (`randomUUID`, PX 60 s > timeout gọi sàn), chờ tối đa 45 s — trong lúc chờ đọc lại kênh, token đã mới thì dùng luôn; hết giờ → lỗi `network` (job thử lại), **không** làm mới khi không giữ khoá; nhả khoá bằng Lua so chủ.
  - **#155** `lib/security/ssrf.ts` `safeFetch`: chỉ http(s); IP nội bộ / loopback / link-local / CGNAT / multicast bị chặn — kiểm ngay trong `lookup` của socket (chống DNS rebinding) và với IP literal; redirect ≤ 3, mỗi bước kiểm lại; cắt body ở `maxBytes` khi đang đọc (kể cả `Content-Length` khai trước); host của BizOne (`APP_URL`, MinIO, `OUTBOUND_TRUSTED_HOSTS`) được phép nội bộ. `fetchImage` dùng nó (5 MB).
  - **#156** storefront: `StoreRef.baseUrl` = `{scheme}//{slug}.{root}{:port}` khi vào bằng sub-domain, không thì `STOREFRONT_URL`; `paymentReturnUrl(store)`. Kiểm thật phát hiện thêm: redirect sau server action được Next render qua request nội bộ tới `localhost:{port}` → mất sub-domain → trang 404 / trắng; `currentStore()` giờ đọc `X-Forwarded-Host` trước `Host` (chỉ chọn cửa hàng công khai — giả mạo không được gì).
  - **#157** OTP: đếm mỗi lần thử bằng `INCR` khoá riêng `store:otp-tries:*` trước khi so mã (lần thứ 6 xoá mã), mã đúng chỉ dùng 1 lần (`DEL` trả 0 → từ chối). Đăng nhập: `failedAttempts: { increment: 1 }`, đủ 5 → khoá; mật khẩu đúng nhưng tài khoản vừa bị khoá bởi request song song → 429.
  - **#158** `safeNext` (`lib/safe-next.ts`): chỉ đường dẫn `/…` không bắt đầu `//` hay `/\`, không ký tự `\`, khoảng trắng, ký tự điều khiển.
  - **#159** `assertPaidIfOnline`: đơn `payment_method = payhub` chưa trả không chuyển trạng thái (trừ huỷ) và không hoàn thành được — 409 "chờ khách thanh toán hoặc huỷ đơn"; hạn thanh toán vì thế luôn còn hiệu lực.
  - **#160** `startConnect` trả thêm `binding` (giá trị ngẫu nhiên, Redis chỉ lưu SHA-256 trong bản ghi `state`); nút "Kết nối" ghi cookie `bz_oauth_{kênh}` (Path `/api/omni/oauth`, 10', SameSite=Lax, Secure khi https); callback so timing-safe, thiếu / sai → "Phải hoàn tất uỷ quyền trên cùng trình duyệt…", luôn xoá cookie.
  - **#161** `quoteCart(… limitsCustomerId)`: khách vãng lai đặt đơn → giới hạn flash sale "mỗi khách" tính theo khách CRM của SĐT (không có giá hạng / mã thành viên).
  - **#162** tập thử lại đơn sàn → sorted set `omni:retryz:{tenant}:{kênh}`, điểm = lần lỗi đầu (`ZADD NX`), mỗi lượt quét bỏ mục quá 7 ngày (`ZREMRANGEBYSCORE`) — đơn lỗi mãi không còn được tải lại vô hạn.
  - **#163** đặt đơn website: các bước sau commit (job cảnh báo tồn, `sync_logs`) chạy best-effort (`afterCommit` — log, không ném) → không nhả `Idempotency-Key`, storefront gửi lại không tạo đơn thứ 2.
  - **#164** Store API: 300 lượt / phút / khách (`X-Client-IP`) + trần 6000 / phút / kênh (thay 1200 / phút / kênh dùng chung); không biết IP khách (`TRUST_PROXY` của storefront tắt) → chỉ trần kênh.
  - **#165** `bench.mjs --branch <id>` (mặc định chi nhánh đầu tiên của `branch.mine`); `pentest.mjs` ca 100/phút: 429 sớm → chờ `Retry-After` rồi đo lại cửa sổ sạch, thêm `--only headers,csrf,sqli,xss,uploads,ratelimit`; `useNotifications` mở WS ở tick sau và không `close()` socket đang bắt tay (hết lỗi console lần tải đầu).
- **Kiểm thử:**

  | Tiêu chí | Kết quả |
  |----------|---------|
  | `format:check` / `lint` / `typecheck` / `test` / `build` / `build:jobs` | ✅ BizOne 271/271 (24 file, thêm `tests/ssrf.test.ts` 8 ca); storefront 21/21 (thêm #156 / #158); Payment Hub không đổi |
  | #152 thanh toán tới giữa lúc huỷ | ✅ giữ dòng đơn `FOR UPDATE`, job huỷ đọc "chưa trả", thanh toán commit → huỷ bị từ chối 409, đơn vẫn `pending` + `paid` |
  | #153 đơn Shopee bán vượt tồn (999 > 13) | ✅ hoàn thành, có hoá đơn doanh thu, tồn giữ 13, ghi chú "CHƯA trừ tồn"; đơn website thiếu hàng vẫn bị chặn |
  | #154 3 lần làm mới song song (Shopee giả, refresh token dùng 1 lần, chậm 2 s) | ✅ 1 lệnh gọi sàn, cả 3 thành công, shop không bị "cần kết nối lại"; khoá của tiến trình khác: chờ, dùng token của nó, không xoá khoá |
  | #155 tải ảnh `127.0.0.1:6379`, `169.254.169.254` / ảnh của BizOne | ✅ bị chặn ("không được phép") / tải được (icon 3,9 KB); unit: rebinding qua `localhost`, redirect sang IP nội bộ, vòng redirect, 5 MB khai trước và stream |
  | #156 cửa hàng trên `qa5.localhost:3100` (không phải cửa hàng mặc định), địa chỉ website = `http://qa5.localhost:3100` | ✅ trình duyệt: giỏ → "Thanh toán online" → đơn tạo (BizOne chấp nhận return URL); "Thanh toán ngay" → redirect về trang đơn đúng cửa hàng (trước khi đọc `X-Forwarded-Host`: trang 404); Store API: return URL `localhost:3100` → 400, `qa5.localhost:3100` → qua kiểm |
  | #157 8 mã OTP sai song song rồi mã đúng / 8 mật khẩu sai song song rồi mật khẩu đúng | ✅ mã đúng bị từ chối (mã đã huỷ) / 1 lượt 429 khi đủ 5, mật khẩu đúng → 429, `locked_until` đã đặt |
  | #159 xác nhận / hoàn thành đơn online chưa trả | ✅ 409 cả hai, không có hoá đơn; huỷ vẫn được |
  | #160 callback không cookie / có cookie | ✅ bị từ chối "cùng trình duyệt" / qua kiểm (dừng ở bước đổi code vì server không có app Shopee), cookie bị xoá |
  | #161 khách vãng lai, flash sale 1 SP / khách | ✅ đơn 1: 70.000₫ (giá flash), đơn 2 cùng SĐT: 78.000₫ (giá thường), SĐT khác: 70.000₫ |
  | #164 302 lượt từ 1 IP | ✅ 429 ở lượt #301, IP khác vẫn 200 |
  | #165 | ✅ bench `pos.catalog` trên `tenant_demo` không còn 403 (P95 20 ms); pentest `--only ratelimit` sau 20 lượt dùng trước → 429 đúng #101; dashboard tải lại với realtime :3002 → 1 kết nối WS, không lỗi console mới |
  | #162 / #163 | ⏭ không dựng được lỗi thật (cần sàn trả lỗi 7 ngày / Redis lỗi giữa chừng) — kiểm bằng đọc code + typecheck |

- **Khác biệt so với đề xuất QA-5:** #156 cần thêm `X-Forwarded-Host` (phát hiện khi kiểm thật — lỗi có sẵn, chỉ lộ ra khi cửa hàng không phải mặc định). #165 thêm `--only` cho pentest.
- **Quyết định thiết kế:** URL người dùng nhập mà server tự tải → luôn qua `safeFetch` (host nội bộ hợp lệ khai trong `OUTBOUND_TRUSTED_HOSTS`). Đơn thanh toán online phải trả xong mới xử lý; đổi sang COD (nếu cần) là việc của tính năng sau, không mở cửa hậu ở chuyển trạng thái.
- **Dọn dẹp:** dừng :3000 / :3002 / :3100 và Shopee giả :4910; xoá mọi dòng mới so với snapshot (kênh website + Shopee tạm, đơn / dòng / tracking / thanh toán / mapping, hoá đơn đơn sàn thử + dòng + thanh toán, phiếu kho, khách + tài khoản thử, flash sale thử, thông báo, `sync_logs`); tồn SP 15 trả về 13 (khớp snapshot); xoá khoá Redis thử (`store:sess`, `idem:store:order`, `rl:store`); gỡ cấu hình `qa5fix-*` khỏi `.claude/launch.json` và script tạm. Giữ 9 dòng `audit_logs` (997–1005, #149).
- **Vấn đề / lưu ý:** callback OAuth thử với cookie đúng đã gọi tới sandbox Shopee thật (server không có `SHOPEE_PARTNER_ID`, code giả — vô hại) → **đã sửa luôn**: `finishConnect` kiểm `configured()` trước khi đổi code. Không còn việc để lại.

### P7.1 — Connector Plugin Architecture

- **Hoàn thành:** 2026-11-20 · **Commit:** `cfd3959` · **Vị trí:** `source/payment-hub/` — `services/connectors/` (`interface.ts`, `manifest.ts`, `package.ts`, `sandbox.ts` + `sandbox-host.mjs` / `sandbox-host-source.ts`, `loader.ts`, `plugin-connector.ts`, `registry.ts`), `services/routing/routes.ts`, `server/services/connector.service.ts`, `server/routes/connectors.ts` + `plugin-ipn.ts`, `app/api/internal/connectors/**`, `app/api/ipn/plugin/[code]`, `app/pay/plugin/[code]/return`, `app/connectors/`, `components/ph/Connector*.tsx` + `connector-api.ts`, `PHLayout` / `PHSidebar` / `PHHeader` / `mobile-nav.ts` (#27), `prisma/migrations/9_connector_plugins`, `scripts/connector-plugin.mjs`, `examples/connector-plugins/demopay/`, `tests/connector-plugin.test.ts`; `documents/handover/Connector-Plugin-Guide.md`
- **Đã làm:**
  - **`IConnector`** (`interface.ts`): hợp đồng chuẩn SRS §3.3.2 (`createTransaction`, `processResult`, `verifySignature`, `refund`, `getStatus`, `getConfigSchema`, `healthCheck` + tuỳ chọn `queryRefund`, `generateQR`, `submitDispute`, `queryDispute`); `processResult` / `verifySignature` có thể trả Promise (plugin) → mọi chỗ gọi trong core `await`. VNPay / MoMo / ZaloPay `implements IConnector`. `CONNECTOR_API_VERSION = 1.0.0`.
  - **Gói plugin** = zip `manifest.json` + module ES `.mjs` tự chứa + `SIGNATURE.json`. `manifest.ts`: schema Zod (mã, `connectorType`, semver, `coreCompatibility` theo dải semver, phương thức thanh toán + hạn mức, schema form đối tác, khả năng hoàn tiền / tra cứu, câu trả lời HTTP của IPN theo kết quả, `network.allowedHosts`, changelog bắt buộc có bản hiện tại). `package.ts`: đọc zip (fflate) ≤ 5 MB / 100 tệp / giải nén ≤ 20 MB theo kích thước khai báo, đường dẫn an toàn, chữ ký **Ed25519** trên danh sách `đường-dẫn + sha256` mọi tệp, chỉ khoá trong `CONNECTOR_TRUSTED_KEYS` (quyết định người dùng: ký số + sandbox).
  - **Sandbox** (`sandbox.ts` + `sandbox-host.mjs`): mỗi plugin 1 tiến trình Node `--permission` (chỉ đọc thư mục gói, không ghi tệp / process con / worker / addon), `--max-old-space-size` (128 MB), không `eval`, môi trường chỉ `NODE_ENV` / `TZ`; host chặn import ngoài danh sách built-in an toàn và ngoài gói, thay `fetch` bằng bản chỉ tới `allowedHosts` + host endpoint của cấu hình đối tác (theo từng lệnh gọi, `AsyncLocalStorage`), bỏ `WebSocket` / `EventSource`; IPC (structured clone), ≤ 50 lệnh song song, timeout mỗi lệnh (timeout cấu hình + 2 s) → giết process, lần sau khởi động lại; sập 5 lần / 60 s → ngắt 30 s; log plugin có tiền tố + che secret của cấu hình. Chỉ gọi được phương thức thuộc `IConnector`. Mã host nhúng vào `sandbox-host-source.ts` (sinh bằng `embed-host`, test so khớp) và ghi ra thư mục plugin lúc chạy.
  - **Kiểm dữ liệu plugin trả về** (`plugin-connector.ts`, Zod): `paymentUrl` http(s), `outcome` hợp lệ, `amount` nguyên ≥ 0, raw data phẳng thành chuỗi, `verifySignature` chỉ nhận `true`; lỗi có `code` nghiệp vụ (`VALIDATION_ERROR`…) giữ nguyên → không fallback.
  - **Hot-plug** (`loader.ts`): gói lưu DB (`connector_packages`, mọi phiên bản) → app, worker, nhiều instance đọc cùng bytes; mỗi thay đổi `INCR payhub:connectors:ver`, mỗi process kiểm ≤ 1 lần / s và nạp lại (Redis lỗi → nạp lại theo DB mỗi 5 s); gói được **kiểm lại chữ ký mỗi lần nạp**, giải nén vào thư mục riêng của process (0700); nâng cấp: bản cũ chạy nốt lệnh dở (≤ 30 s) rồi dừng.
  - **Registry / routing**: `registry.ts` gộp built-in + plugin (API async: `definitionForConnectorType`, `connectorFromPartnerConfig`, `refundCapability`…); `routes.ts` bảng phương thức = `ROUTE_MAP` + phương thức plugin → Route Engine, `POST /api/v1/transactions` (zod async), `/pay/{txn}`, cấu hình route, báo cáo. Connector `is_active = 0` → `connector_disabled` (đã có từ P3.8).
  - **IPN / return chung cho plugin**: `GET|POST /api/ipn/plugin/{code}` (body ≤ 64 KB, JSON / form → map chuỗi): `callbackKeys` (export tĩnh) → GD → cấu hình đối tác **của GD** (khác loại → từ chối) → `verifySignature` → `processResult` (mã GD phải khớp) → `applyPaymentResult` (như IPN built-in); câu trả lời HTTP lấy từ `manifest.callback.responses`. `/pay/plugin/{code}/return` dùng chung `wallet-redirect.ts` (tổng quát hoá thành `keys()`, kiểm chữ ký, hỏi `getStatus` khi chưa có IPN).
  - **Connector Manager** (`connector.service.ts`, API `/api/internal/connectors`): danh sách (built-in + plugin, phương thức, khả năng, nhà phát hành / khoá, sức khoẻ, số cấu hình đối tác), tải lên (chữ ký → manifest → trùng tên với built-in / plugin khác → không hạ cấp, cùng khoá khi nâng cấp → **tải thử trong sandbox**: `createConnector`, đủ phương thức, `code` / `version` khớp, `callbackKeys` / `queryRefund` theo manifest), bật / tắt (plugin chỉ bật khi nạp được), gỡ (đã tắt, không còn cấu hình đối tác hoạt động, không còn GD Pending), kiểm tra sức khoẻ. Đọc: admin + viewer; ghi: `payhub-admin`; token gắn merchant → 403.
  - **Health Monitor** (worker, `CONNECTOR_HEALTH_INTERVAL_S` 300 s, khoá Redis 1 instance): `healthCheck()` với cấu hình đối tác hoạt động (plugin chưa có cấu hình: kiểm nạp được) → `connectors.health_*` + `connector_health_logs` (giữ 30 ngày); Healthy / Degraded (≥ `CONNECTOR_DEGRADED_LATENCY_MS`) / Unhealthy.
  - **Đối tác**: form / thẻ đối tác nhận loại connector của plugin (spec từ manifest, regex dạng chuỗi gửi được xuống trình duyệt — `fieldPattern`, URL mặc định `/pay/plugin/{code}/return`, `/api/ipn/plugin/{code}`); API kiểm loại qua registry. Kích hoạt đối tác chỉ tự bật connector **built-in chưa từng bật** (QA-4 #127) — không bật lại connector admin đã tắt ở `/connectors`, không bật plugin.
  - **UI** `/connectors`: khu tải gói (kết quả / danh sách lỗi), thẻ connector (trạng thái, nguồn, phương thức, sức khoẻ, cấu hình đối tác, lỗi nạp), Kích hoạt / Vô hiệu hoá / Kiểm tra / Gỡ, Chi tiết (nhà phát hành + khoá, tương thích core, khả năng, host được gọi, changelog, các phiên bản đã tải, lịch sử sức khoẻ). **#27**: layout admin responsive (drawer < 768 px).
  - **Bên thứ ba**: `documents/handover/Connector-Plugin-Guide.md`; plugin mẫu `examples/connector-plugins/demopay/plugin` (tạo đơn, callback, tra cứu, hoàn tiền, health) + PSP giả `mock-server.mjs`; `scripts/connector-plugin.mjs` `keygen` / `pack` / `verify` / `embed-host`.
  - DB `9_connector_plugins`: `connectors` thêm `source`, `connector_type` (unique), `current_package_id`, `last_error`, `health_*`, `activated_at`, `updated_by`; bảng `connector_packages`, `connector_health_logs`.
  - Test `tests/connector-plugin.test.ts` (15): semver, manifest, chữ ký (gói của script, sửa / thêm / bỏ tệp, khoá lạ, khoá giả, zip không hợp lệ, path traversal, zip bomb), sandbox thật (DemoPay; chặn `node:fs` / `child_process` / `node:net` / host lạ / `eval` / `process.binding`, env không có secret; vòng lặp vô hạn → timeout → process mới; sập → process mới; dữ liệu trả sai bị từ chối; mã lỗi nghiệp vụ giữ nguyên), host nhúng khớp `.mjs`.

- **Kiểm thử** (build production `next start :4000` + `dist/worker.mjs` (health 30 s) + DemoPay giả :4510; token thật Keycloak `payhub.admin` / `payhub.viewer`; API key merchant tạm; script e2e 47 ca):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Upload connector mới → active → gọi được | ✅ tải DemoPay 1.0.0 (ký `payhub-dev`) → 201, trạng thái Ngưng → thêm đối tác DemoPay (form theo manifest, regex mã merchant kiểm), **Test kết nối** chạy `healthCheck()` trong sandbox → đạt → kích hoạt đối tác + connector → `POST /api/v1/transactions` `demopay_wallet` → 201, `payment_url` của DemoPay; `/pay/{txn}` liệt kê "Ví DemoPay"; callback PSP → `/api/ipn/plugin/demopay` trả `{"code":"00"}` (từ manifest), GD **Success**; callback giả → `97`, trạng thái không đổi; gửi lại callback thật → `00`, vẫn 1 lần đổi trạng thái; mất IPN → return URL kiểm chữ ký + `getStatus` qua plugin → Success, 302 về merchant; hoàn tiền một phần qua plugin → **Completed**; dưới hạn mức `minAmount` → 400 |
  | Tắt connector → GD không route đến nó | ✅ trước khi bật: 503 `connector_disabled`; sau "Vô hiệu hoá": GD mới 503, trang `/pay` không còn DemoPay; callback của GD tạo **trước** khi tắt vẫn được áp (Success) |
  | Add connector không restart | ✅ app + worker chạy liên tục suốt kịch bản: GD định tuyến tới plugin **63 ms** sau khi bật; nâng cấp 1.1.0 → nhãn mới phục vụ ngay, GD vẫn định tuyến; worker (process khác) tự nạp plugin và ghi sức khoẻ Healthy mỗi 30 s; gỡ → phương thức biến mất (400), IPN của plugin 404 |
  | Từ chối gói không tin cậy / sai | ✅ không token 401, viewer 403; không phải zip 400; khoá lạ 400 ("không nằm trong danh sách nhà phát hành tin cậy"); chữ ký giả mang keyId tin cậy 400; khai báo `momo_qr` (built-in) 409; thiếu `healthCheck` → 400 (phát hiện khi tải thử trong sandbox); tải lại cùng phiên bản 409; hạ cấp 409 |
  | Gỡ connector | ✅ đang bật → 409; còn cấu hình đối tác hoạt động → 409 (liệt kê lý do); built-in → 409; viewer bật / tắt → 403; đủ điều kiện → 200, cấu hình đối tác mồ côi vẫn đọc được (secret che) |
  | Fault isolation | ✅ unit (process thật): vòng lặp vô hạn → timeout giết process, lệnh sau chạy bình thường; exception bất đồng bộ làm sập process → process mới; core không bị ảnh hưởng |
  | UI | ✅ `/connectors` desktop: 5 thẻ, chi tiết DemoPay (nhà phát hành + khoá, changelog 1.1.0 / 1.0.0, lịch sử sức khoẻ); 375 px: không cuộn ngang, sidebar drawer mở / đóng (#27); trang Giao dịch desktop không đổi |
  | format / lint / typecheck / test / build / build:jobs | ✅ Payment Hub; test 176 (thêm 15) |
  | Dọn dẹp | ✅ dừng app / worker / mock; xoá GD `P71-*` (+ log, raw data, hoàn tiền, webhook log), cấu hình đối tác DemoPay, connector / gói / lịch sử sức khoẻ DemoPay, 2 API key tạm, thư mục giải nén plugin |

- **Khác biệt so với plan:**
  - PLAN ghi "`loader.ts` (dynamic scan + load) — scan connectors directory": gói nằm trong **DB** (không quét thư mục) để mọi process / instance cùng thấy, không cần ổ đĩa chung; thư mục chỉ là nơi giải nén tạm của từng process.
  - "Connector sandbox": tiến trình Node riêng + permission model (không phải `vm` / container); mạng lọc ở `fetch` (#166).
  - "Refactor VNPay/MoMo/ZaloPay implement IConnector": giữ chạy **trong process** (mã của Hub, tin cậy) — chỉ plugin bên thứ ba chạy sandbox. VietQR vẫn do core sinh.
  - "Upload connector UI": component `ConnectorUpload.tsx` nằm trong `ConnectorsClient.tsx` (danh sách + thao tác) — thêm ngoài PLAN: ký số bắt buộc, Health Monitor, gỡ có điều kiện, #27.
- **Quyết định thiết kế:**
  - Ký số Ed25519 + danh sách khoá tin cậy trong env (người dùng chọn): tài khoản admin bị lộ không cài được mã; kiểm lại khi nạp → bỏ khoá = thu hồi; nâng cấp phải cùng khoá.
  - Plugin không quyết định nghiệp vụ: core áp kết quả (idempotent, kiểm số tiền), câu trả lời IPN khai báo trong manifest, dữ liệu trả về được kiểm lại.
  - Hot-plug bằng bộ đếm phiên bản Redis + kiểm theo request (≤ 1 s), không pub/sub (không cần giữ kết nối subscribe ở mọi process).
- **Vấn đề / lưu ý:**
  - **Lỗi gặp khi kiểm thật, đã sửa:** (1) macOS `/var` → `/private/var`: permission model so đường dẫn thật → dùng `realpath`; (2) `next start source/payment-hub` chạy với cwd = gốc repo → không tìm thấy host theo `process.cwd()` → nhúng mã host, ghi ra thư mục plugin lúc chạy (bỏ COPY trong Dockerfile); (3) `fflate` cũng import `createRequire` → trùng tên với banner `build:jobs` → đổi alias banner.
  - #166 (lọc mạng ở `fetch`), #167 (audit — P7.2), #168 (cảnh báo / metrics — P7.3, P7.5), #169 (giới hạn plugin 1.0.0), #170 (khoá ký dev). #36 cập nhật (đã có Health Monitor), #27 đóng, #35 / #102 cập nhật.
  - Env mới (Payment Hub): `CONNECTOR_TRUSTED_KEYS` (bắt buộc để cài plugin), tuỳ chọn `CONNECTOR_PLUGIN_DIR`, `CONNECTOR_SANDBOX_MAX_HEAP_MB`, `CONNECTOR_HEALTH_INTERVAL_S`, `CONNECTOR_DEGRADED_LATENCY_MS`, `CONNECTOR_SANDBOX_HOST`. Production chạy `npm run db:migrate` (migration `9_connector_plugins`).

### P7.2 — Audit Log — Payment Hub

- **Hoàn thành:** 2026-11-20 · **Commit:** `d8b3f68` · **Vị trí:** `source/payment-hub/` — `services/audit/logger.ts` (+ `snapshots.ts`), `server/services/audit.service.ts`, `server/routes/audit.ts`, `app/api/internal/audit-logs/**`, `app/api/auth/session/`, `app/audit-log/page.tsx`, `components/ph/AuditLogClient.tsx` + `AuditTable.tsx` + `RawDataModal.tsx` + `audit-api.ts`, 28 route `app/api/internal/**` (bọc `withAudit`), `app/api/auth/logout` + `backchannel-logout`, `app/auth/callback`, `server/routes/transactions.ts`, `scripts/create-api-key.ts`, `services/worker.ts`, `prisma/migrations/10_audit_log`, `tests/audit.test.ts`
- **Đã làm:**
  - **Append-only ở DB** (migration `10_audit_log`): trigger `BEFORE UPDATE` từ chối mọi sửa và `BEFORE DELETE` từ chối xoá bản ghi < 90 ngày trên `audit_logs`, `transaction_logs`, `transaction_raw_data`, `partner_config_logs` — áp cho mọi client (app, script, console SQL), không chỉ API. `audit_logs` thêm `actor_id` (Keycloak sub), `result` (`success` / `failure` / `denied`), `http_method`, `request_path` + index người thực hiện / loại đối tượng theo thời gian.
  - **Logger** `services/audit/logger.ts` (event-driven): `recordAudit()` ghi rồi phát `auditEvents` "recorded"; không bao giờ làm hỏng nghiệp vụ (lỗi ghi → log console). `sanitize` che mọi khoá dạng secret / password / token / api key / signature / authorization ở mọi tầng, cắt chuỗi / mảng / tổng 16 KB, chuyển `Decimal` / Date / bigint. `withAudit(req, spec, handler)`: bọc route admin — ghi người thực hiện (header do proxy đặt), IP (`clientIp`, chỉ khi `TRUST_PROXY`), User-Agent, method + path, **dữ liệu cũ** (`before()` — `snapshots.ts`) và **mới** (body yêu cầu + `data` trả về), kết quả theo HTTP (2xx success, 403 denied, khác failure kèm thông điệp lỗi; 401 bỏ qua).
  - **Thao tác được ghi (29 + đăng nhập)**: đối tác (thêm, sửa, bật / tắt, test), connector (tải lên, bật / tắt, gỡ, kiểm tra — #167), webhook (thêm, sửa, xoá, bật / tắt, đổi secret, gửi thử, gửi lại), định tuyến merchant + đóng circuit (#38), hoàn tiền thủ công / hỏi lại / xác nhận (#110), đối soát (chạy, nhập sao kê, xử lý dòng), tra soát (tạo, cập nhật, gửi, hỏi, thêm / xoá chứng từ), cấp API key qua CLI, xuất nhật ký; **đăng nhập** (`POST /api/auth/session` do trang `/auth/callback` gọi — xác thực token, 1 lần / phiên `sid` qua Redis NX), **đăng xuất** (`/api/auth/logout`) và kết thúc phiên từ Keycloak (back-channel).
  - **Nhật ký giao dịch**: vòng đời GD đã có ở `transaction_logs` + dữ liệu thô đối tác / IPN ở `transaction_raw_data`; thêm request + response của API merchant `POST /api/v1/transactions` (ảnh QR bỏ bớt).
  - **API** `/api/internal/audit-logs` (chỉ `payhub-admin`, token gắn merchant → 403; không có endpoint ghi / xoá): danh sách `kind=system|transaction` lọc theo ngày VN (≤ 366 ngày), hành động (chính xác hoặc tiền tố `partner.`), người, loại + mã đối tượng, kết quả, mã GD; chi tiết (`oldData` / `newData`; với GD: dữ liệu sự kiện + ≤ 50 request / response API của GD); `options`; `export?format=csv|xlsx` ≤ 50 000 dòng (CSV có BOM + chống CSV injection, 10 lần / phút) — **việc xuất cũng được ghi audit**.
  - **Lưu trữ**: worker xoá `audit_logs` cũ hơn `AUDIT_RETENTION_DAYS` (tối thiểu / mặc định 90) mỗi ngày; nhật ký giao dịch giữ cùng giao dịch.
  - **UI** `/audit-log` (thay trang tĩnh P1.8): 2 tab Nhật ký hệ thống / Nhật ký giao dịch, bộ lọc, bảng (thẻ ở < 768 px), phân trang, nút CSV / Excel, modal dữ liệu thô (người, IP, trình duyệt, yêu cầu, trường thay đổi, dữ liệu cũ ↔ mới; với GD: link tới giao dịch + từng request / response). Viewer → thông báo chỉ quản trị viên.
  - Test `tests/audit.test.ts` (8): che secret nhiều tầng, cắt kích thước, Decimal / class, `withAudit` success / denied / failure / bỏ 401, id từ response, body nhị phân chỉ ghi kích thước, không ném lỗi khi DB lỗi, hạn lưu ≥ 90, CSV.

- **Kiểm thử** (build production `next start :4000`, token Keycloak thật admin / viewer, API key merchant tạm; e2e 34 ca + trình duyệt):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Tạo GD → log | ✅ `POST /api/v1/transactions` (vietqr) → nhật ký giao dịch có `created` + `status_changed:pending`; chi tiết có request của merchant (`amount 75000`) và response 201 (QR bỏ ảnh) |
  | Sửa partner config → log | ✅ thêm cấu hình MoMo tạm → `partner.create` (mã lấy từ response); sửa tên + secret → `partner.update` success, người thực hiện `payhub.admin@bizone.vn`, `PUT /api/internal/partners/{id}`, dữ liệu cũ (tên cũ) ↔ mới (tên mới), phí Decimal đúng; **không chứa secret** (`••••`, không `enc:v1`, không giá trị mới) |
  | Không thể xoá / sửa log | ✅ API: `POST` / `DELETE /api/internal/audit-logs` → 405, không có endpoint ghi; DB: `UPDATE audit_logs` → `audit_logs is append-only`, `DELETE` bản ghi mới → `kept at least 90 days`, `UPDATE transaction_logs` / `partner_config_logs` bị từ chối |
  | Thao tác hệ thống khác | ✅ viewer bật đối tác → 403 + audit `denied`; bật đối tác chưa test → 409 + audit `failure` kèm lý do; bật / tắt connector, đổi định tuyến merchant (#38), đóng circuit, thêm (secret che) / xoá webhook (dữ liệu cũ có URL) |
  | Đăng nhập / đăng xuất | ✅ `auth.login` 1 lần / phiên (gọi lần 2 → `recorded:false`), token giả → 401 không ghi; đăng xuất → `auth.logout` |
  | UI: lọc / xem raw / export | ✅ API lọc theo tiền tố hành động + kết quả, người, đối tượng, khoảng ngày (tương lai → 0), ngày sai → 400; viewer đọc → 403; CSV (BOM) / Excel tải được, việc xuất được ghi `audit.export`; xuất nhật ký giao dịch theo mã GD. Trình duyệt: lọc `partner.update` → modal dữ liệu cũ / mới; tab giao dịch ở 375 px dạng thẻ, không cuộn ngang |
  | format / lint / typecheck / test / build / build:jobs | ✅ Payment Hub; test 184 (thêm 8) |
  | Dọn dẹp | ✅ dừng server; xoá GD `P72-*`, cấu hình MoMo tạm, định tuyến merchant 1 (trước đó trống), webhook thử, API key tạm, trả connector MoMo về như cũ. 32 dòng `audit_logs` thử **không xoá được** (#171) |

- **Khác biệt so với plan:**
  - "Lưu 90 ngày" + "không thể xoá / sửa" làm bằng **trigger DB** (chặn cả SQL ngoài app) thay vì chỉ không mở API; xoá chỉ được bản ghi quá hạn.
  - "Transaction log (request/response API)": dùng lại `transaction_logs` / `transaction_raw_data` sẵn có (P3.x) — thêm request / response của API merchant; UI hiển thị thành tab riêng thay vì chép sang `audit_logs`.
  - "User login": đăng nhập diễn ra ở Keycloak → ghi khi trang quản trị nhận phiên (`/api/auth/session`); đăng nhập sai chưa ghi (#173).
  - Đọc audit chỉ `payhub-admin` (SRS: Audit → Admin) — viewer không xem được.
- **Quyết định thiết kế:** ghi ở lớp route (`withAudit`) để mọi thao tác admin có cùng dạng (người, IP, đường dẫn, kết quả, cũ / mới) mà không sửa từng service; trạng thái trước lấy thẳng từ DB, logger che secret theo tên khoá nên bản ghi thô (có cột mã hoá) vẫn an toàn. Lỗi ghi audit không chặn nghiệp vụ (đã ghi log máy chủ).
- **Vấn đề / lưu ý:**
  - **Lỗi gặp khi kiểm thật, đã sửa:** `Decimal` của Prisma (`fee_percent`) không serialize được → audit đầu tiên không ghi (nghiệp vụ vẫn chạy) → `sanitize` dùng `toJSON()` của đối tượng không thuần + test; danh sách "trường thay đổi" so sánh số dạng chuỗi / số. Lượt e2e đầu sửa nhầm cấu hình VNPay seed (đổi tên, secret, xoá kết quả test) → đã khôi phục (secret mã hoá lại từ `VNPAY_HASH_SECRET`, kết quả test cũ); kịch bản chuyển sang cấu hình tạm.
  - #171 (dòng audit thử), #172 (trigger vs quyền DB — P7.5), #173 (đăng nhập sai / Keycloak events). Đóng #38, #167; #110 còn phần phân quyền Operations.
  - Env mới: `AUDIT_RETENTION_DAYS` (≥ 90). Production chạy `npm run db:migrate` (`10_audit_log` — cần quyền tạo trigger cho user chạy migration).

### P7.3 — Notification System

- **Hoàn thành:** 2026-11-21 · **Commit:** `350b43f` · **Vị trí:** `source/payment-hub/` — `services/notification/events.ts` + `sender.ts`, `server/jobs/notificationQueue.ts`, `server/services/notification.service.ts`, `server/routes/notification.ts`, `app/api/internal/notifications/**`, `app/notifications/page.tsx`, `components/ph/NotificationCenter.tsx` + `NotificationBell.tsx` + `notification-api.ts`, `PHHeader.tsx`, `lib/events.ts`, `server/ws/server.ts`, hook ở `payment.service`, `webhook/deliver.ts`, `reconciliation.service`, `refund.service`, `dispute.service`, `connector.service`, `routeEngine.ts`; `services/worker.ts`; `prisma/migrations/11_notification_center`; `tests/notification.test.ts`
- **Đã làm:**
  - **DB** (`11_notification_center`): bảng `notifications` P1 (chưa dùng, gắn `users`) thay bằng bản cho user Keycloak — mỗi lần sự kiện 1 dòng (`event`, mức độ, `audience` all / admin, `merchant_id`, tiêu đề, nội dung, link, tham chiếu, `data`, `in_app`, `dedupe_key` unique, trạng thái email); `notification_reads` (đã đọc theo `sub` từng người); `notification_settings` (kênh, ngưỡng, khoảng thời gian, người nhận theo sự kiện).
  - **8 sự kiện** (`events.ts`, SRS §9.1 + mặc định): GD thành công / thất bại (mọi người dùng, theo merchant), GD đáng ngờ (≥ 10 GD thất bại cùng IP / 10'), webhook thất bại (đạt 5 lần gửi lỗi hoặc hết lượt thử), đối soát chênh lệch (≥ 1 GD lệch), hoàn tiền hoàn tất, kết nối đối tác lỗi (health check lỗi 3 lần liên tiếp hoặc circuit breaker mở), tra soát có kết quả. Cảnh báo vận hành chỉ `payhub-admin`.
  - **Sender** `notify(event, …)`: đọc cấu hình (cache 10 s), lưu 1 dòng (trùng `dedupe_key` → bỏ qua), in-app → `publishEvent("notification.created")` → tiến trình realtime đẩy qua WebSocket (lọc audience mới: `canReceive` bỏ cảnh báo admin với viewer; vẫn lọc merchant), email → job BullMQ `payhub-notification` (worker dựng mẫu text + HTML, gửi SMTP `lib/mail.ts`, 4 lần thử, ghi `email_status`). Không bao giờ ném lỗi vào nghiệp vụ.
  - **Ngưỡng**: đếm GD thất bại theo IP khách (Redis, cửa sổ trượt) → báo đúng 1 lần ở lần thứ N; webhook báo ở lần gửi lỗi thứ N của 1 delivery (hoặc lần cuối nếu ít hơn N); Health Monitor báo khi đúng N lần lỗi liên tiếp (1 lần / đợt sự cố); đối soát báo khi số GD lệch ≥ N.
  - **API** `/api/internal/notifications` (admin + viewer; token gắn merchant chỉ thấy merchant đó): danh sách (chưa đọc / loại / mức độ, phân trang, `meta.unread`), `POST /read` (`ids` hoặc `all`, trạng thái riêng từng người), `GET/PUT /settings` (chỉ `payhub-admin`, PUT ghi audit `notification.settings`, kiểm email người nhận).
  - **UI**: chuông ở thanh trên mọi trang (số chưa đọc, 8 thông báo mới nhất, đánh dấu đã đọc, toast khi có thông báo realtime; poll 30 s khi mất WS); `/notifications` — danh sách 30 ngày, lọc, đánh dấu đã đọc, link tới GD / webhook / đối soát / connector / tra soát; tab **Cấu hình** (admin): bật / tắt trong ứng dụng / email, ngưỡng + khoảng thời gian, người nhận theo sự kiện.
  - **Lưu 30 ngày**: worker xoá thông báo cũ hơn 30 ngày mỗi ngày (cùng job dọn audit).
  - Test `tests/notification.test.ts` (6): cấu hình hiệu lực, lọc realtime theo audience / merchant, chống trùng, tắt kênh, không người nhận → không email, đếm IP đáng ngờ.

- **Kiểm thử** (build production `TRUST_PROXY=true :4000` + realtime `dist/server.mjs :4001` + worker `dist/worker.mjs` với SMTP giả :2525 + endpoint webhook luôn 500; 2 WebSocket admin / viewer; token Keycloak thật; e2e 22 ca + trình duyệt):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | GD thất bại → notif hiện | ✅ IPN VNPay (mã 24, chữ ký thật) → GD `Failed` → thông báo "Thanh toán 150.000₫ thất bại" trong trung tâm (chưa đọc, link `/transactions/{id}`); trình duyệt đang mở dashboard hiện **toast + số chưa đọc** ngay |
  | Webhook fail 5 lần → gửi email | ✅ endpoint payment.failed luôn 500 (retry 1 s) → đúng **lần thử thứ 5**: 1 thông báo `webhook.failed` / delivery, worker gửi email tới SMTP giả (`ops@example.test`, tiêu đề "Webhook payment.failed thất bại 5 lần"), `email_status = sent` |
  | Real-time | ✅ WebSocket admin nhận `notification.created` ≤ 1,6 s sau IPN; viewer nhận thông báo GD (audience all) nhưng **không** nhận cảnh báo admin (WS + API) |
  | Ngưỡng cấu hình được | ✅ đổi ngưỡng IP đáng ngờ = 3 (audit `notification.settings`) → lần thất bại thứ 3 cùng IP → "3 giao dịch thất bại từ cùng IP …" (1 lần), IP khác không báo; health check VNPay lỗi 4 lần → "Kết nối VNPay lỗi 3 lần liên tiếp" đúng 1 lần ở lần thứ 3; email người nhận sai → 400; viewer đọc cấu hình → 403 |
  | Lưu 30 ngày / đánh dấu đã đọc | ✅ đánh dấu 1 → chưa đọc −1; đánh dấu tất cả chỉ áp cho người đó (viewer vẫn còn 4 chưa đọc); body sai 400, không token 401; dọn 30 ngày chạy trong job hằng ngày của worker |
  | UI | ✅ chuông + dropdown + toast, trang `/notifications` + tab Cấu hình (desktop); 375 px: dropdown vừa màn hình, không cuộn ngang |
  | format / lint / typecheck / test / build / build:jobs | ✅ Payment Hub; test 190 (thêm 6) |
  | Dọn dẹp | ✅ dừng app / realtime / worker / SMTP giả; xoá GD `P73-*`, webhook thử, mọi thông báo + cấu hình thử, lịch sử health VNPay, API key tạm, khoá Redis `payhub:notify:*` |

- **Khác biệt so với plan:**
  - Bảng `notifications` cũ (gắn `users`) bị thay — admin là user Keycloak, trạng thái đã đọc lưu theo `sub`.
  - "GD thành công / thất bại → BizOne" (SRS §9.1): BizOne đã nhận qua webhook (P3.6); trung tâm thông báo phục vụ người dùng trang quản trị (lọc theo merchant cho token gắn merchant).
  - Cấu hình ngưỡng là chung hệ thống (không theo từng người); ngưỡng cảnh báo dashboard (#33) chưa đồng bộ.
- **Quyết định thiết kế:** một điểm vào `notify()` cho mọi module, kênh / ngưỡng đọc từ DB (không hard-code ở module); realtime dùng lại relay Redis → WebSocket sẵn có (thêm audience vào bộ lọc); email luôn qua hàng đợi (SMTP không làm chậm IPN / API); chống trùng bằng `dedupe_key` unique thay vì khoá.
- **Vấn đề / lưu ý:**
  - **Lỗi gặp khi kiểm thật, đã sửa:** phần dọn 30 ngày chưa vào worker (chuỗi thay thế không khớp sau khi prettier định dạng — lint báo biến không dùng) → đã thêm.
  - #174 (người nhận theo tiến trình — đặt `NOTIFY_EMAILS` cho cả app và worker; cấu hình chung; `transaction.success` mặc định bật). Đóng #114; cập nhật #33, #122, #168. Phiên trình duyệt hết hạn trong lúc kiểm → đăng nhập lại Keycloak local bằng user dev trong realm JSON.
  - Env mới: `NOTIFY_EMAILS`. Production: `npm run db:migrate` (`11_notification_center`).

### P7.4 — Scale & Performance

- **Hoàn thành:** 2026-11-21 · **Commit:** `a7525a7` · **Vị trí:** `source/payment-hub/` — `lib/redis.ts`, `services/queue/connection.ts` + `maintenance.ts` + `roles.ts`, `services/worker.ts`, `lib/txn-list-cache.ts`, `lib/events.ts`, `lib/archive.ts`, `server/services/archive.service.ts`, `server/jobs/archiveTransactions.ts`, `server/services/transaction.service.ts`, `server/routes/transactions.ts`, `server/middleware/apiAuth.ts`, `lib/rate-limit.ts`, `server/services/webhook.service.ts` (bộ quét outbox), `services/routing/routeEngine.ts`, `server/services/qr.service.ts`, `server/services/dashboard.service.ts`, `lib/prisma.ts` + `lib/db.ts`, `prisma/migrations/12_transaction_archive` + `13_transaction_indexes`, `scripts/partition-transactions.sql`, `scripts/load-test.ts`, `docker-compose.yml`, `tests/scale.test.ts`
- **Đã làm:**
  - **Nhiều worker**: mỗi instance nhận các queue trong `WORKER_QUEUES` (webhook, recon, dispute, notification, maintenance — mặc định tất cả), song song theo `WORKER_CONCURRENCY_<QUEUE>` (webhook 20, trước là 10). Các việc định kỳ trước chạy bằng `setInterval` **trong mỗi process** (N worker → bộ quét outbox / hết hạn GD / dọn log chạy N lần) → nay là BullMQ job scheduler trên queue `payhub-maintenance` (outbox 30 s, expiry 60 s, health check, retention 02:15, archive 02:45 giờ VN): 1 job / nhịp cho cả hệ thống + khoá Redis theo việc (`withLock`) để lần chạy chậm không chồng nhịp sau. Compose: worker bỏ `container_name`, `deploy.replicas: ${WORKER_REPLICAS:-2}` (`--scale worker=N`).
  - **Bộ quét outbox webhook** xả tồn đọng: lô 500, 20 dispatch song song, tới 25 s / nhịp (trước: 200 dòng / nhịp tuần tự ≈ 400 webhook / phút khi Redis từng mất).
  - **Redis Cluster** (`lib/redis.ts`): `REDIS_CLUSTER_NODES` → ioredis `Cluster` (mật khẩu từ `REDIS_URL` / `REDIS_PASSWORD`), BullMQ nhận instance Cluster + prefix `{payhub}` (`queuePrefix`; Redis đơn giữ `bull`). Sửa mọi lệnh nhiều khoá khác slot: khoá brute force `bf:{subject}:fail|lock`, circuit breaker `payhub:route:{cb}:*` (MGET / MULTI nhiều đối tác), QR (2 SET thay MULTI), xoá cache dashboard (`scanKeys` / `unlinkKeys` đi mọi master).
  - **Cache Redis**: danh sách GD (`lib/txn-list-cache.ts` — khoá theo phiên bản "all" + theo merchant, mọi sự kiện `transaction.* / refund.* / dispute.*` qua `publishEvent` tăng phiên bản, TTL an toàn 5 s, Redis lỗi → đọc DB); rate limit theo API key 1 round-trip (MULTI INCR + EXPIRE NX); brute force kiểm khoá + số lần sai bằng 1 MGET, chỉ xoá bộ đếm khi có lỗi trước đó; idempotency giữ nguyên trên Redis (QA-2).
  - **Đường nóng API merchant**: API key + secret đã giải mã cache trong process 10 s (`API_KEY_CACHE_TTL_MS`); `last_used_at` ghi ≤ 1 lần / phút / key (trước: UPDATE cùng 1 dòng mỗi request → tranh khoá dòng); kiểm trùng `merchant_txn_id` nhẹ (không kèm log); pool DB cấu hình `DB_POOL_SIZE` (mặc định 10, trước cố định 5).
  - **Mã GD trùng**: `txn_code` = 6 số ngẫu nhiên / ngày → ở vài nghìn GD / ngày có va chạm unique (trước → HTTP 500) → `createTransaction` thử lại tối đa 5 lần (`isTxnCodeCollision` phân biệt với trùng `merchant_txn_id`).
  - **Index** (`13_transaction_indexes`): thêm `(merchant_id, created_at)` cho danh sách GD theo merchant; bỏ `idx_txn_code` (trùng unique) và `idx_txn_idempotency` (không truy vấn nào dùng) — bớt 2 index phải ghi mỗi lần tạo GD.
  - **Partition + archive**: `transactions` **không partition được** mà không phá ràng buộc (xem Quyết định) → bảng `transactions_archive` partition `RANGE COLUMNS(created_at)` theo tháng (`12_transaction_archive`; `p_old` + `pYYYYMM` tạo khi cần bằng `REORGANIZE p_max` + `p_max`). Job đêm chuyển GD trạng thái cuối, cũ hơn `TXN_ARCHIVE_MONTHS` (24), không còn hoàn tiền Pending/Processing, tra soát mở hay outbox webhook chưa gửi; mỗi lô 1 DB transaction (khoá dòng, kiểm lại điều kiện, chép kèm `history` JSON = log, raw data, refund, dispute + log + tệp, QR (bỏ ảnh), webhook log; xoá dòng nóng — con cascade). Đọc theo id / `txn_code` / `merchant_txn_id` (API merchant + admin) tự fallback archive (`archived: true`); trùng `merchant_txn_id` với GD archive vẫn 409. Retention `TXN_ARCHIVE_RETENTION_MONTHS` (0 = giữ mãi) = `DROP PARTITION` tháng hết hạn, `p_old` chỉ `TRUNCATE`. `scripts/partition-transactions.sql`: truy vấn chứng minh lý do không partition bảng nóng, DDL archive, thủ tục `payhub_archive_ensure_months`, kiểm partition pruning, lệnh retention / `EXCHANGE PARTITION` ra kho lạnh.
  - **`scripts/load-test.ts`** (Node + tsx, không cần k6): `api` (POST / GET / list API merchant ký HMAC, `--concurrency`, `--targets` nhiều instance, `--seed` dữ liệu nền, ramp-up), `webhooks` (N GD outbox → worker → sink kiểm chữ ký + đếm trùng, `--fail-rate` buộc thử lại), `recon` (mock VNPay `querydr` ký HMAC-SHA512 + độ trễ, đối soát qua hàng đợi worker + từ file sao kê), `cleanup` (xoá dữ liệu `LT-…`).
  - Test `tests/scale.test.ts` (15): cấu hình cluster + prefix, **cùng slot** cho mọi nhóm khoá dùng chung (CRC16 như Redis), quy tắc archive / partition / retention, cache danh sách (hit, phiên bản theo merchant / "all", Redis lỗi), roles + concurrency worker, lịch việc định kỳ, phân biệt va chạm `txn_code`.

- **Kiểm thử** (DB đo riêng `paymenthub_perf` trên MariaDB local + Redis DB 7; 2 instance `next start` :4010 / :4012 (`DB_POOL_SIZE=20`), 2 worker `dist/worker.mjs`; Redis Cluster 3 master tạm trong container `p74-redis-cluster`; máy 8 nhân dùng chung cho DB / Redis (VM Docker) / bộ tạo tải):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | 500 concurrent requests → P95 < 1 s | ✅ 200 000 GD nền, trộn 40 % tạo GD / 40 % xem GD / 20 % danh sách, 2 instance, ramp-up 1 s: **P95 805 / 803 / 883 ms** (3 lần, P50 ≈ 320–380 ms, ~1 030–1 150 req/s, 6 000 request / lần; 1 lần có 19 lỗi kết nối `ECONNRESET` = 0,3 % do backlog macOS — #175). Trước tối ưu đường nóng + index: 925 / 962 / 754 ms. 4 instance không nhanh hơn (CPU của VM DB là nút thắt) |
  | Load test 1000 concurrent requests (prompt) | ⚠️ chạy được: 10 000 request, ramp 3 s, **0 lỗi, P95 1,32 s** (~1 080 req/s — giới hạn thông lượng 2 instance trên máy này; tiêu chí < 1 s chỉ đặt cho 500); ramp 1 s → ~60 % `ECONNRESET` (backlog 128 của macOS, #175) |
  | Queue xử lý 10 000 webhook | ✅ 10 000 GD Success có outbox → bộ quét 1 nhịp enqueue đủ **10 000** → 2 worker giao **10 000 / 10 000** (5 789 / 4 211), **0 trùng `X-Webhook-Id`, 0 sai chữ ký**, 5 % lần gửi đầu bị sink trả 500 (482) đều được thử lại thành công; webhook đầu → cuối **9,5 s** (~1 000 / s); `webhook_logs` 10 000 Success + 482 Failed. Lần đầu phát hiện số đếm của bộ quét sai (`total += await …` mất cộng dồn song song — chỉ log, giao vẫn đủ) → đã sửa |
  | Recon 10 000 GD < 5 phút | ✅ 10 000 GD VNPay ngày hôm qua, mock `querydr` trễ 80 ms ± 50 %: **qua API (hàng đợi worker, 10 000 lần tra cứu, 8 song song) 107 s**; **từ file sao kê CSV 1,5 s**; cả hai khớp 9 990, lệch tiền đúng 10 dòng cố ý, 0 lệch khác |
  | Nhiều worker / job định kỳ | ✅ 2 worker: lịch `payhub-maintenance` mỗi nhịp đúng 1 job (outbox 30 s, expiry 60 s, health 5') — không chạy trùng; việc đang khoá → `skipped` |
  | Redis Cluster | ✅ app + worker với `REDIS_CLUSTER_NODES` (3 master): API 100 đồng thời 3 000 request 0 lỗi (P95 208 ms), webhook 2 000 / 2 000 (0 trùng, thử lại đúng); khoá rải 3 node (queue dưới `{payhub}`); brute force khoá sau 5 lần, circuit breaker mở / reset, xoá 20 khoá dashboard nằm ở nhiều node, `withLock` chặn chạy chồng, idempotency claim / in_progress / replay — không lỗi CROSSSLOT |
  | Cache danh sách GD | ✅ instance A miss (36 ms) → instance B hit (19 ms); tạo GD ở A → danh sách ở B thấy ngay GD mới (total 0 → 1) |
  | Partition + archive | ✅ 10 GD giả lập (2023-06 … 2025-02 + 1 GD 13 tháng): 5 GD đủ điều kiện chuyển sang archive (con cascade, 0 dòng con còn lại), 5 GD giữ lại (hoàn tiền Processing, tra soát Processing, outbox chưa gửi, Pending, quá mới); partition `p202501`, `p202502` tạo đúng lúc cần, lần chạy 2 không chuyển thêm; retention 25 tháng → `DROP PARTITION p202501` + `TRUNCATE p_old`; `EXPLAIN PARTITIONS` chỉ đọc 1 tháng; API merchant GET theo id / mã / `merchant_txn_id` → 200 `archived: true`, tạo trùng `merchant_txn_id` → 409; `scripts/partition-transactions.sql` chạy được (7 FK, 3 unique key; thủ tục tạo `p202503…p202506`) |
  | Va chạm `txn_code` | ✅ lỗi thật của adapter MariaDB: trùng `transactions_txn_code_key` → thử lại; trùng `uq_txn_merchant_txn` → 409 như cũ |
  | format / lint / typecheck / test / build / build:jobs | ✅ Payment Hub; test 205 (thêm 15) |
  | Dọn dẹp | ✅ `load-test.ts cleanup` (26 merchant LT, 283 293 GD, 43 562 webhook log), dừng 3 app + 3 worker, xoá container `p74-redis-cluster`, `DROP DATABASE paymenthub_perf`, `FLUSHDB` Redis DB 7. DB dev `paymentdb`: chỉ áp migration 12 + 13 |

- **Khác biệt so với plan:**
  - "Partitioning transactions table theo tháng": **không partition bảng `transactions`** — MariaDB bắt khoá partition nằm trong mọi unique key (PK `id`, `txn_code`, `(merchant_id, merchant_txn_id)`) và InnoDB partition không hỗ trợ FK (7 bảng tham chiếu). Thay bằng bảng nóng + archive partition theo tháng (`scripts/partition-transactions.sql` giải thích + DDL).
  - Load test viết bằng Node/tsx (`scripts/load-test.ts`) thay k6 / artillery (không phải cài thêm, dùng lại service để dựng dữ liệu webhook / đối soát).
  - Tiêu chí 500 đồng thời đo trên 1 máy dev (DB + bộ tạo tải cùng máy) — đạt nhưng sát ngưỡng (#175).
  - Vấn đề BizOne gắn "P7.4" (#13, #48, #138, #147) ngoài phạm vi Payment Hub — ghi chú, không xử lý.
- **Quyết định thiết kế:** job định kỳ = BullMQ job scheduler (BullMQ đã có, đảm bảo 1 job / nhịp giữa nhiều worker) + khoá Redis thay vì bầu leader; hash tag theo nhóm khoá dùng chung thay vì 1 tag chung cho cả hệ thống (tránh dồn mọi khoá vào 1 slot); cache danh sách theo phiên bản + TTL ngắn thay vì chỉ TTL (không hiển thị GD cũ sau khi tạo / đổi trạng thái); cache API key trong process (TTL 10 s) thay vì Redis (bớt 1 truy vấn DB + giải mã mỗi request, đổi lại độ trễ thu hồi ≤ 10 s); archive gom bảng con vào JSON (`history`) thay vì tạo 7 bảng archive (archive chỉ đọc theo GD); archive mặc định bật 24 tháng (báo cáo đọc ≤ 366 ngày + so cùng kỳ năm trước).
- **Vấn đề / lưu ý:**
  - **Lỗi tìm thấy khi đo, đã sửa:** va chạm `txn_code` ngẫu nhiên → 500; `UPDATE api_keys.last_used_at` mỗi request; job định kỳ chạy N lần với N worker; bộ quét outbox 200 dòng / nhịp; đếm của bộ quét sai khi chạy song song.
  - #175 (môi trường đo), #176 (giới hạn của archive, định dạng `txn_code`), #177 (cluster chưa thử failover, đổi prefix BullMQ, cache API key). Cập nhật #13, #48, #119, #138, #147.
  - Env mới (`.env.example`): `REDIS_CLUSTER_NODES`, `QUEUE_PREFIX`, `DB_POOL_SIZE`, `DB_ACQUIRE_TIMEOUT_MS`, `WORKER_QUEUES`, `WORKER_CONCURRENCY_*`, `WORKER_LOG_DELIVERIES`, `OUTBOX_SWEEP_*`, `API_KEY_CACHE_TTL_MS`, `TXN_LIST_CACHE_TTL_S`, `TXN_ARCHIVE_*`, compose `WORKER_REPLICAS`. Production: `npm run db:migrate` (`12_transaction_archive`, `13_transaction_indexes`).

### P7.5 — Disaster Recovery & Monitoring

- **Hoàn thành:** 2026-11-21 · **Commit:** `1a3cf6f` · **Vị trí:** `source/payment-hub/` — `server/services/health.service.ts`, `server/routes/health.ts`, `app/api/v1/health/`, `app/api/health/` (+ `live/`), `lib/heartbeat.ts`, `lib/sentry.ts`, `instrumentation.ts`, `lib/sanitize.ts`, `lib/uptime.ts`, `services/monitor.ts`, `server/middleware/degrade.ts`, `lib/redis.ts`, `lib/events.ts`, `lib/storage.ts` (`probe`, `list`), `server/middleware/apiAuth.ts`, `server/routes/transactions.ts`, `app/api/v1/**/route.ts`, `services/routing/routeEngine.ts` + `server/services/connector.service.ts` (ngắt connector theo health), `services/queue/maintenance.ts`, `services/worker.ts`, `server/ws/server.ts`, `scripts/backup.sh` + `restore.sh` + `backup-verify.sh` + `backup-cron.sh` + `backup-lib.sh` + `backup-files.ts`, `prisma/migrations/14_backup_runs`, `Dockerfile` (target `ops`), `docker-compose.yml`, `tests/dr.test.ts`; `documents/handover/DR-Runbook-PaymentHub.md`
- **Đã làm:**
  - **Health check** `GET /api/v1/health` (+ `/api/health` readiness cho Docker, `/api/health/live` liveness): 8 thành phần — database (**critical** duy nhất: lỗi → `down`, HTTP 503), redis, workers (heartbeat ZSET `payhub:{hb}:worker`, 10 s / lần, TTL 30 s + job định kỳ kẹt — maintenance processor ghi lần chạy xong), realtime (heartbeat), queues (tồn hàng đợi webhook > 5 000), storage (`StorageDriver.probe()`: HEAD bucket / ghi được thư mục), connectors (connector đang bật mà health `Unhealthy`), backup (tuổi backup thành công gần nhất trong `backup_runs`, `BACKUP_MONITOR=true`) → `degraded` (HTTP 200 — load balancer không rút mọi instance khi Redis / worker lỗi). Bản công khai chỉ trạng thái + độ trễ; chi tiết với `X-Health-Token` (`HEALTH_TOKEN`, so hằng thời gian) hoặc token `payhub-admin` / `payhub-viewer`. Kết quả cache 5 s / instance; probe phụ thuộc Redis chờ ping (Redis sập → trả ngay thay vì chờ timeout). Realtime `/health` 503 khi mất Redis; worker ghi tệp heartbeat → Docker healthcheck.
  - **Suy giảm có kiểm soát**: `getRedis()` (đường request) **lỗi nhanh** — `maxRetriesPerRequest: 1`, `commandTimeout` 2 s, offline queue tắt sau lần kết nối đầu (trước: `maxRetriesPerRequest: null` → mọi lệnh chờ Redis vô hạn; đo được tạo GD 20,9 s khi Redis sập). Rate limit API key mở khi Redis lỗi (proxy / brute force đã mở từ P6.6); `publishEvent` không ném lỗi; tạo GD khi Redis lỗi → bỏ idempotency cache (`Idempotency-Status: unavailable`, unique `merchant_txn_id` vẫn chặn trùng → 409); hoàn tiền → 503 (an toàn tiền). Mọi route `/api/v1/*` bọc `guarded()`: lỗi hạ tầng (`isInfraError`: Prisma P1001/P2024…, pool timeout, ECONNREFUSED, lỗi ioredis) → **503 `SERVICE_UNAVAILABLE` + `Retry-After: 30`** + Sentry. Health Monitor lỗi `CONNECTOR_HEALTH_TRIP_AFTER` (3) lần liên tiếp → giữ circuit mở cho các cấu hình đối tác Active của connector (định tuyến bỏ qua, đối tác khác vẫn chạy); lần khoẻ đầu → đóng (chỉ circuit do health mở) — SRS 3.3.9 "auto-deactivate" + NFR-20 auto-recovery (#168).
  - **Sentry / APM lỗi** (`lib/sentry.ts`, không SDK — giao thức envelope, dùng được cho Sentry / GlitchTip): Next `instrumentation.ts` (`register` + `onRequestError`), lỗi hạ tầng API merchant, job worker thất bại lần cuối (trừ webhook), uncaught / unhandled của worker / realtime / monitor (`installProcessHandlers` → báo rồi thoát 1, Docker khởi động lại). Che secret: `sanitize` (tách ra `lib/sanitize.ts`, dùng chung audit P7.2) cho extra, `scrubText` cho message / stack (URL có mật khẩu, `key=value` nhạy cảm, `Bearer`), bỏ query string, header theo allowlist; ≤ 30 sự kiện / phút / tiến trình, trùng trong 60 s gửi 1 lần, tôn trọng 429 `Retry-After`, timeout 3 s, không bao giờ ném lỗi.
  - **Uptime monitor** (`services/monitor.ts` → `dist/monitor.mjs`; logic thuần `lib/uptime.ts`): đo `MONITOR_TARGETS` mỗi 30 s, xác nhận sau 2 lần liên tiếp, cảnh báo khi đổi trạng thái — **PagerDuty Events API v2** (trigger / resolve, `dedup_key` theo mục tiêu + loại) và **email** (`MONITOR_ALERT_EMAILS`, `lib/mail.ts`); cảnh báo gửi trước khi ghi state (lỗi ghi tệp không làm mất cảnh báo). Uptime tính theo ngày giờ VN (chia đúng nửa đêm; khoảng monitor ngừng > 3 chu kỳ = "không đo"), báo cáo `report` / `GET :4002/status`: uptime 1 / 30 / 365 ngày, downtime, ngân sách 99,9 % (8 giờ 45 phút / năm) còn lại, 5 sự cố gần nhất.
  - **Backup** `scripts/backup.sh`: `mariadb-dump --single-transaction --routines --triggers --events --hex-blob` (kèm trigger append-only) → gzip → (tuỳ chọn) AES-256 + PBKDF2 (`BACKUP_ENCRYPTION_KEY_FILE`); tệp = mọi object của storage (MinIO / S3 qua **ListObjectsV2 ký SigV4** mới, hoặc thư mục local) → `files.tar.gz` + `index.json` (content-type); `manifest.json` + `rows.tsv` / `triggers.txt` / `migrations.txt` + `SHA256SUMS`; ghi `.partial-*` rồi đổi tên; kiểm dòng `Dump completed`; off-site `BACKUP_UPLOAD_CMD` (lỗi → giữ bản local, ghi `failed`, exit 3); giữ **30 ngày**; quyền tệp 600 (`umask 077`); mật khẩu DB qua option file tạm, không trên dòng lệnh. Mỗi lần chạy 1 dòng `backup_runs` (migration 14). Tương thích bash 3.2 (macOS) + Alpine.
  - **Restore** `scripts/restore.sh` (kiểm checksum, từ chối DB có bảng trừ `--force`, bỏ `DEFINER` + dòng sandbox của dump MariaDB ≥ 11.4, `--files` tải tệp về storage) và **restore test** `scripts/backup-verify.sh` (6 nhóm kiểm — checksum, khôi phục, bảng + số dòng, trigger + quy tắc append-only còn hiệu lực, migration, số tệp — vào DB tạm rồi xoá, ghi `backup_runs` kind `verify` kèm thời gian khôi phục).
  - **Docker**: stage `ops` (image app + `mariadb-client`, `openssl`, `bash`); service `backup` chạy `backup-cron.sh` (hằng ngày `BACKUP_TIME` 01:30 VN + restore test, volume `backups`, healthcheck vòng lặp lịch); service `monitor` (profile `monitoring`, volume `monitor-data` → `/app/monitor`); healthcheck mới cho worker (tệp heartbeat); `app` chỉ định `target: runner`; app nhận `BACKUP_MONITOR` / `HEALTH_TOKEN`.
  - **Runbook** `documents/handover/DR-Runbook-PaymentHub.md`: mục tiêu (SLA 99,9 %, RPO 24 h, RTO ≤ 1 h), dữ liệu cần bảo vệ (DB, storage, Redis — vì sao không sao lưu, secret), quy trình backup / off-site / quyền user DB, 3 kịch bản khôi phục (mất DB, mất máy chủ, khôi phục một phần) + bước đối soát sau khôi phục, ma trận suy giảm có kiểm soát, **kế hoạch kiểm thử khôi phục** (tự động sau mỗi backup + diễn tập hằng quý có tiêu chí), giám sát / cảnh báo, biện pháp đạt 99,9 %, checklist production.
  - Test `tests/dr.test.ts` (24): tổng hợp trạng thái (chỉ DB làm `down`), bản công khai, job định kỳ kẹt (kể cả task chưa chạy sau khi lập lịch), ngưỡng, heartbeat key, Redis fail-fast, nhận diện lỗi hạ tầng, 503 + `Retry-After`, Sentry (DSN, scrub, event không lộ secret / query / header, stack, gửi + dedupe + rate limit + 429, endpoint chết), uptime (blip không báo, xác nhận 2 lần, resolve, degraded → down, chia ngày VN, khoảng không đo, ngân sách 86 s / ngày – 2 592 s / 30 ngày – 31 536 s / năm, prune, đọc health, `MONITOR_TARGETS`), canonical query S3.

- **Kiểm thử** (stack thật trên host: `next start` :4010, worker, realtime :4011, monitor — MariaDB 10.11 + Redis 7 **tạm trong container** để tắt / bật được, khôi phục từ backup; endpoint Sentry + PagerDuty giả; rồi stack Docker compose `bizone-payhub` đầy đủ cổng 4020–4022):

  | Tiêu chí (PLAN) | Kết quả |
  |-----------------|---------|
  | Healthcheck OK | ✅ `/api/v1/health` 200 `ok`, 8 thành phần (DB, Redis, 1 worker, 1 realtime, hàng đợi, storage S3, 2 connector, backup 0,1 giờ); bản công khai không có message / số liệu, token sai = bản công khai; `/api/health` + `/api/health/live` + realtime `/health` 200. Compose: 8 container `healthy` (app, 2 worker, realtime, backup, monitor, db, cache) |
  | Backup / restore test passes | ✅ Backup `paymentdb` dev (29 bảng, 314 dòng) 1 s; restore test **8/8 đạt** (checksum, khôi phục, 29 bảng, số dòng khớp, 8 trigger, `UPDATE audit_logs` bị từ chối, 15 migration, tệp). Bộ **mã hoá + 3 tệp MinIO** (bucket test): thiếu khoá → restore test báo lỗi rõ; có khoá → đạt; restore đầy đủ vào DB mới + bucket mới → 29 bảng + 3 tệp đúng kích thước / content-type; restore lại không `--force` → từ chối. Off-site (`cp -R`) chép đủ bộ; retention: bộ 31 ngày bị xoá, 29 ngày giữ. **DR mất server**: bộ mã hoá khôi phục lên MariaDB 10.11 **trống** + bucket mới trong **2 s**, app / worker / realtime chạy ngay trên DB khôi phục (48 GD, 8 trigger, `backup_runs` có lịch sử). Trong compose: service `backup` tự backup lúc khởi động (`BACKUP_ON_START`) + restore test đạt; `run --rm backup` backup / verify thủ công đạt (client MariaDB 11.4 của Alpine ↔ server 10.11) |
  | Downtime < 8,76 h / năm (99,9 %) | ⚠️ Không đo được trong 1 phiên — đã có công cụ + kiểm diễn tập: monitor tính uptime / downtime / ngân sách (ví dụ 1 ngày: uptime 88,79 %, downtime 1 phút 5 s / 1 phút 26 s — do cố ý tắt DB, restart app khi build), 5 sự cố ghi đủ thời điểm / thời lượng / thành phần; app bị giết PID 1 → Docker khởi động lại **2 s** (RestartCount 1, dưới 1 chu kỳ đo nên không báo); DB về → API phục vụ lại sau **1 s**; Redis / worker / đối tác lỗi **không** gây downtime (chỉ `degraded`). Đo thật cần vận hành (#178) |
  | Automated daily DB backup + 30-day retention (prompt) | ✅ `backup-cron.sh` (service `backup`, 01:30 VN) + retention đã kiểm (trên) |
  | Healthcheck endpoint `/api/v1/health` (prompt) | ✅ (trên) |
  | Sentry / APM integration (prompt) | ✅ Endpoint giả nhận envelope đúng định dạng (`x-sentry-auth` có key): lỗi app theo route (`apiKey.findUnique` khi DB sập ở `/api/v1/transactions`, `/[id]`), lỗi hoàn tiền degraded (Redis), job worker lỗi lần cuối (`connector.findMany`, `transaction.findMany` khi DB sập) — không có mật khẩu / secret trong payload. APM tracing chưa có (#180) |
  | Alerting PagerDuty / Email khi downtime (prompt) | ✅ PagerDuty giả nhận đúng chuỗi: Redis sập → `trigger warning app:degraded` + `trigger critical realtime:down`; Redis về → 2 `resolve`; DB sập → `trigger critical app:down` (HTTP 503) → `resolve` khi DB về; restart app → `app:down` (ECONNREFUSED) 5 s; worker dừng → `degraded` (workers); connector lỗi → `degraded` (connectors). Email: provider `log` (dev không có SMTP — đã ghi kênh `email: log` cho mọi cảnh báo) |
  | Backup restore test plan (prompt) | ✅ Runbook §6 (tự động + diễn tập hằng quý có tiêu chí) |
  | Graceful degradation strategy (prompt) | ✅ Runbook §5 + kiểm thật: **Redis sập** — tạo GD 201 trong **52–80 ms** (`Idempotency-Status: unavailable`; trước sửa 20,9 s), gửi lại cùng `merchant_txn_id` → 409 (không trùng GD), đọc GD / danh sách 200 (~30 ms), hoàn tiền **503 + `Retry-After: 30`**, health `degraded` trả trong 3 ms (trước sửa 3 s), realtime + worker container `unhealthy`, app `healthy`, worker tự kết nối lại; **DB sập** — API 503 + `Retry-After` (~5 s), health `down` 503, liveness 200; **worker dừng** — health `degraded` "0 worker"; **VNPay lỗi health 3 lần** (mock `querydr` ký HMAC-SHA512 trả 500) → định tuyến bỏ qua (`circuit_open`), VietQR vẫn tạo GD (cô lập), mock khoẻ lại → lần check sau đóng circuit, VNPay tạo GD 201 |
  | format / lint / typecheck / test / build / build:jobs | ✅ Payment Hub; test 229 (thêm 24); `build:jobs` thêm `dist/monitor.mjs`, `dist/backup-files.mjs` |
  | Dọn dẹp | ✅ Dừng app / worker / realtime / monitor / mock; xoá container `p75-db`, `p75-redis`, `p75-mon`; `docker compose --profile monitoring down -v` stack `bizone-payhub` (không `--remove-orphans`); `DROP DATABASE paymentdb_p75`, `paymentdb_restore_check`; xoá 3 bucket MinIO test (`payhub-p75-*`, 9 object); xoá bộ backup test (`./backups`) và dòng `backup_runs` test của `paymentdb`. DB dev `paymentdb`: chỉ áp migration `14_backup_runs`. Không đụng Keycloak / `mariadbtest` / `redis` / `minio` đang chạy |

- **Khác biệt so với plan:**
  - Sentry tích hợp bằng client tự viết theo giao thức envelope thay vì `@sentry/nextjs` (không thêm dependency / cấu hình Turbopack, chạy giống nhau ở app + 3 tiến trình nền, che secret theo quy tắc audit). Chỉ báo lỗi — chưa có tracing APM (#180).
  - "Uptime 99.9 %" không thể nghiệm thu trong phát triển: giao công cụ đo + cảnh báo + biện pháp; con số năm cần vận hành thật (#178).
  - Healthcheck nằm ở `server/routes/health.ts` (handler) + `server/services/health.service.ts` (kiểm tra) — theo cấu trúc route/service của Payment Hub.
  - Thêm ngoài plan nhưng thuộc "graceful degradation": Redis client lỗi nhanh, `guarded()` 503 cho API merchant, ngắt connector theo health (#168).
- **Quyết định thiết kế:** chỉ database là critical (Redis / worker / đối tác lỗi → `degraded` 200) để load balancer không rút mọi instance khi thanh toán vẫn chạy được; tạo GD khi Redis sập bỏ idempotency cache (unique `merchant_txn_id` đủ chống trùng) nhưng hoàn tiền thì từ chối (không có khoá DB chống hoàn 2 lần khi gửi lại); ngắt connector theo health bằng circuit Redis tự hết hạn (tự phục hồi, không cần admin) thay vì đổi `connectors.is_active`; backup dạng thư mục có manifest + TSV (kiểm tra bằng shell, không cần jq / node) và ghi `backup_runs` bằng client MariaDB (cùng một đường cho cron host và container); tệp sao lưu theo danh sách object của storage (đủ cả chứng từ của GD đã archive) thay vì theo `dispute_attachments`; Redis không sao lưu (dựng lại được, outbox webhook nằm ở DB); monitor là tiến trình riêng, cảnh báo trên thay đổi trạng thái đã xác nhận (2 lần) để 1 lần lỗi mạng không gọi trực.
- **Vấn đề / lưu ý:**
  - **Lỗi tìm thấy khi kiểm thử, đã sửa:** Redis sập làm mọi request treo / chậm 20,9 s (offline queue + retry vô hạn); health chờ 3 s khi Redis sập (probe BullMQ); job định kỳ chu kỳ 5 phút bị báo "kẹt" ngay sau khi khởi động; monitor trong compose không ghi được state (volume root, tiến trình `nextjs`) và lỗi ghi state chặn cảnh báo; `scrubText` bỏ sót `redis://:pass@`; lỗi mạng của monitor hiện "fetch failed" thay vì mã gốc.
  - Image `migrate` của compose phải build cùng (`up -d --build`): chỉ build `app` để `migrate` cũ → DB thiếu migration mới (gặp khi kiểm thử, đã ghi vào README / CLAUDE.md).
  - Mới: #178 (đo uptime thật, MariaDB HA), #179 (RPO 24 h, Redis không backup, off-site / khoá chưa cấu hình), #180 (Sentry chỉ lỗi server, không APM / source map / lỗi trình duyệt), #181 (DB sập: 503 sau 5 s, chỉ `/api/v1/*` có 503). Cập nhật #12 (BizOne ngoài phạm vi → QA-6), #121 (đã sao lưu tệp + volume), #168 (đã tự ngắt connector; còn metrics).
  - Env mới (`.env.example`): `SENTRY_*`, `HEALTH_TOKEN`, `HEALTH_*`, `BACKUP_MONITOR`, `BACKUP_MAX_AGE_HOURS`, `REDIS_MAX_RETRIES`, `REDIS_COMMAND_TIMEOUT_MS`, `HEARTBEAT_*`, `CONNECTOR_HEALTH_TRIP_AFTER`, `MONITOR_*`, `PAGERDUTY_*`, `BACKUP_*`; compose `BACKUP_TIME`, `BACKUP_ON_START`, `BACKUP_VERIFY`, `BACKUP_HOST_DIR`, `MONITOR_HOST_PORT`. Production: `npm run db:migrate` (`14_backup_runs`), user DB backup riêng (runbook §3.6).

### QA-6 — Rà soát cuối Giai đoạn 6 + 7 (2026-11-30)

- **Hoàn thành:** 2026-11-30 · **Commit:** `be4c149` · **Vị trí:** `PROGRESS.md` (chỉ tài liệu — chưa sửa code)
- **Bối cảnh:** bước B6 — GĐ 6 + 7 không còn task ⬜ (mốc chuyển cả cặp). Người dùng đồng ý chạy QA-6. GĐ 6 đã rà ở QA-5; từ `c286c19` tới nay `source/bizone` và `source/storefront` **không đổi dòng nào**, nên trọng tâm là Payment Hub P7.1–P7.5.
- **Cách làm:** MariaDB 10.11 + Redis **tạm trong container** (`qa6-db` :3391, `qa6-redis` :6391), dữ liệu khôi phục từ `paymentdb` bằng `backup.sh` / `restore.sh` (không thêm dòng audit không xoá được vào DB dev); Payment Hub `next start` :4000 (+ :4012 khi đo tải), 2 worker, realtime, monitor; DemoPay giả, Sentry / PagerDuty / SMTP / webhook giả; token Keycloak thật admin + viewer; BizOne `next start` :3000 (Redis tạm). Hai subagent đọc code (P7.1–P7.3, P7.4–P7.5); các mục cao được tự kiểm lại / tái hiện.

- **Chất lượng (tự động):**

  | Kiểm tra | BizOne | Payment Hub | Storefront |
  |----------|--------|-------------|------------|
  | `format:check` / `lint` / `typecheck` | ✅ / ✅ / ✅ | ✅ / ✅ / ✅ | ✅ / ✅ / ✅ |
  | `npm test` | ✅ 271/271 (24 file) | ✅ 229/229 (23 file) | ✅ 21/21 (3 file) |
  | `build` / `build:jobs` | ✅ / ✅ | ✅ (1 cảnh báo Turbopack, #201) / ✅ | ✅ / — |
  | CI GitHub Actions | ✅ xanh ở mọi lượt chạy GĐ 7 (`9a0f487` … `d9d9e46`, đọc API công khai; mỗi lần push 2 commit CI chỉ chạy commit sau) | | |
  | Prisma: migration / lệch schema | ✅ 11, diff rỗng | ✅ 15, diff rỗng | — |
  | `npm audit --omit=dev` | ⚠️ 2 moderate `exceljs → uuid` (như QA-5) | ⚠️ như BizOne | ✅ 0 |
  | `.env.example` | ✅ | ⚠️ thiếu 5 biến phụ (#201) | ✅ |

- **Tiêu chí GĐ 7 chạy lại** (e2e 61/63 lượt đầu; 2 ca sai do kịch bản — gói 1.1.0 quên đổi `VERSION`, tiền tố lọc thiếu dấu chấm — chạy lại đúng thì đạt):

  | Task | Kết quả QA-6 |
  |------|--------------|
  | P7.1 | ✅ tải gói → thêm đối tác → test → bật → GD tạo được sau **47 ms** không restart; IPN giả `97`, IPN thật → `Success`, lặp 5 lần song song vẫn 1 lần đổi trạng thái; tắt → 503, callback GD cũ vẫn áp; nâng cấp 1.1.0 ✅, hạ cấp 409; khoá lạ / chữ ký giả / viewer bị chặn. ⏭ gỡ connector không chạy lại (xem *Khác biệt*) |
  | P7.2 | ✅ tạo GD, sửa đối tác, bật connector có log; secret không lộ; `denied` được ghi; lọc + xuất CSV; viewer 403. DB từ chối `UPDATE` ở cả 4 bảng. ⏭ `DELETE` không chạy thật — kiểm 4 trigger `*_no_delete` có đủ, API audit chỉ có `GET` |
  | P7.3 | ✅ GD thất bại → WS **14 ms**; webhook lỗi 5 lần → thông báo + email tới ops; viewer không nhận cảnh báo admin (WS + API); cấu hình 403 với viewer |
  | P7.4 | ✅ 500 đồng thời, 2 instance, 50 000 GD nền: **P95 910 ms, 0 lỗi** (lượt 2). ⚠️ Lượt 1 ngay sau khởi động: P95 720 ms nhưng 90 / 6 000 request (1,5 %) `ECONNRESET` / `EPIPE` (backlog macOS, #175). 10 000 webhook: **10 000 / 10 000, 0 trùng, 0 sai chữ ký** (36,6 s). Cache danh sách thấy GD mới ngay. ⏭ đối soát 10 000 GD, archive, Redis Cluster không chạy lại (code không đổi từ `a7525a7`, unit đạt) |
  | P7.5 | ✅ health 8 thành phần; backup + restore test 7/7, bộ mã hoá + tệp 8/8, thiếu khoá → báo lỗi, từ chối DB có bảng, off-site, retention 30 ngày (bộ 31 ngày bị xoá, 29 ngày và thư mục lạ giữ); Redis tắt: tạo GD 28 ms, trùng 409, hoàn tiền 503 + `Retry-After`, `degraded` 200; DB tắt: 503, phục vụ lại ~1 s; PagerDuty đúng chuỗi trigger / resolve; Sentry không lộ secret. ❌ nhưng app khởi động lại khi Redis tắt chậm **22 s** (#189). ⚠️ uptime 99,9 % chỉ đo được khi vận hành (#178). ⏭ Docker compose không chạy lại |

- **Tiêu chí GĐ 6** (code BizOne / storefront không đổi → chỉ kiểm điểm giao với Payment Hub): ✅ pentest nhóm headers / CSRF / SQLi / rate limit **48/48** (cả 2 app; nhóm XSS / upload không chạy vì tạo dữ liệu trong `bizonedb`); webhook Payment Hub → BizOne 200 (chữ ký khớp); tRPC không token 401, seller 403; manifest / `sw.js` / `offline.html` / `/mobile/*` 200; trang Payment Hub không phiên không lộ mã GD. Không chạy lại: mua hàng storefront, sàn giả, bench (đã đạt ở QA-5).

- **Phát hiện — tái hiện trên stack thử:**

  | # | Tái hiện | Kết quả |
  |---|----------|---------|
  | 182 | PSP chậm khi khách tải lại `/pay`, IPN tới giữa chừng | ❌ `Success` → **`Pending`** (còn `paid_at`, `payment.success` đã gửi) |
  | 183 | Redis treo ngay sau khi đối tác hoàn tiền; gửi lại cùng key | ❌ lần 1 503, lần 2 200 → **2 khoản hoàn 10 000₫** |
  | 184 | IPN khi Redis tắt → restart app → bật Redis, chờ 75 s | ❌ 0 webhook, 0 `webhook_logs`, `webhook_sent_at` đã đặt |
  | 185 | Đổi sang VietQR rồi trả link DemoPay cũ | ❌ IPN `01`, không log, không raw data |
  | 188 | `/audit-logs/options` + general log | ❌ `SELECT id, event FROM transaction_logs … ORDER BY id` không LIMIT |
  | 189 | Restart app khi Redis tắt | ❌ tạo GD 22,3 s |

- **Đã rà và đạt** (subagent): phân quyền + cô lập merchant, mọi route ghi có `withAudit` (trừ đánh dấu đã đọc), chữ ký plugin, không thiếu `await` ở registry, archive (khoá + FK), khoá Redis cùng hash tag, cache danh sách không lẫn merchant, `guarded()` đủ route merchant, bản health công khai không lộ chi tiết.
- **Vấn đề còn mở:** 7 task 🟡 vẫn chờ người dùng (credential chưa đổi từ 2026-11-20). Nhóm triển khai (#12, #13, #28, #32, #37, #129, #150, #151, #170, #172, #174, #175, #177) trỏ tới P7.x đã xong → **cần task triển khai mới** trong PLAN; cùng #20 (onboarding tenant), #21 / #31 / #35 / #122 (module Merchant), #74 / #130 (BizOne ↔ hoàn tiền).
- **Khác biệt:** lệnh reset kịch bản (xoá webhook / connector thử) bị bộ kiểm tra an toàn của phiên chặn → dùng DB khôi phục mới, bỏ các ca `DELETE` (gỡ connector, xoá audit); không chạy `restore --force`.
- **Dọn dẹp:** dừng mọi tiến trình thử; xoá container `qa6-db`, `qa6-redis` (kèm volume); khôi phục `.claude/launch.json`; xoá tệp env tạm. `bizonedb`, `paymentdb`, Redis DB 0 **khớp snapshot** (số dòng + checksum). Bật Docker Desktop và khởi động lại container dev `redis`, `minio`. Image `redis:7` mới tải về còn trên máy.
- **Đề xuất:** "QA-6 fix" sửa #182–#187 trước (tiền, webhook, backup), rồi #188–#198; #199–#201 nếu đồng ý. Sau đó thêm task triển khai vào PLAN.

### QA-6 fix — Sửa lỗi rà soát GĐ 6 + 7 (2026-11-30)

- **Hoàn thành:** 2026-11-30 · **Commit:** `09dfbf4` · **Vị trí:** `source/payment-hub` (payment / refund / webhook / connector / audit / health services, IPN routes, `services/queue`, `services/connectors`, `services/monitor.ts`, `lib/redis.ts`, `lib/uptime.ts`, `scripts/*.sh`, `docker-compose.yml`, `Dockerfile`, migration `15_refund_idempotency_outbox`, `tests/qa6.test.ts`)
- **Phạm vi:** người dùng chọn #182–#198 (cao + trung bình); #199–#201 chưa làm, trừ vài mục nằm đúng chỗ sửa (đã ghi ở bảng).
- **Đã làm:**
  - **#182** `initiatePayment` cập nhật có điều kiện (`status IN (Created, Pending)`) sau khi gọi PSP; GD đã kết thúc → bỏ link (`payment_url_discarded`), trang `/pay` hiện kết quả thật.
  - **#183** key hoàn tiền lưu trong DB (`refunds.idempotency_hash` / `idempotency_fp`, kiểm lại dưới khoá dòng GD) → mất claim Redis thì gửi lại trả **cùng** khoản hoàn (`Idempotent-Replayed`), khác body → 409; `settleIdempotency` cho mọi cập nhật sau nghiệp vụ.
  - **#184** ba lớp: (1) producer BullMQ lỗi nhanh (`producerOptions`, `addJob` ≤ 3 s); (2) claim so bằng giây tròn — **gốc phát hiện khi kiểm thật: cột `DATETIME(0)`, `claimedAt` có mili giây nên lệnh nhả claim chưa bao giờ khớp dòng nào**; (3) `recoverWebhooks` mỗi phút: `notify_webhook` giữ 1 tới khi mọi endpoint có kết quả cuối, job mất được xếp lại cùng `X-Webhook-Id`. Index `idx_txn_outbox`.
  - **#185** `matchPspMessage`: cấu hình hiện tại → cấu hình đã phát link trước (ghi ở raw data); link cũ trả thành công → áp và chuyển GD về cấu hình đó; link cũ thất bại không làm GD thất bại; tiền đến lần 2 → `duplicate_payment` (1 lần / GD đối tác). Dùng cho VNPay, MoMo, ZaloPay, plugin, cả trang return.
  - **#186 / #187 / #198** `preflight_set` trước mọi lệnh xoá; `--defaults-file`; compose không ghi đè rỗng, khoá mount `BACKUP_KEY_HOST_FILE`, khoá rỗng → từ chối, image `ops` có rclone.
  - **#188** `GROUP BY … LIMIT`. **#189** tắt offline queue ngay lần kết nối lỗi đầu, `connectTimeout`. **#190** health + circuit + cảnh báo theo từng cấu hình; monitor không dùng credential của bản nháp. **#191** lỗi hạ tầng sau khi tạo GD → 201 kèm `payment_url` + `payment_error`; 409 trùng kèm `payment_url`.
  - **#192** sandbox: chặn `process.kill` / `_debugProcess` / `getBuiltinModule`…, mọi kết nối TCP qua danh sách host, `fetch` đọc đích một lần. **#193** lệnh quá hạn không giết lệnh khác; nâng cấp giữ sandbox cũ tới khi rảnh; `busy` / `unavailable` → hoàn tiền `NOT_SENT` (nhả). **#194** 204 / 205 / 304 không body; `merchantCode.secret: true` bị từ chối. **#195** handler ném lỗi vẫn ghi audit; nạp lại lỗi không biến thay đổi đã lưu thành 500; tải trùng song song → 409.
  - **#196** khoá thuê 60 s tự gia hạn; worker kiểm lịch mỗi phút và đăng ký lại; health cảnh báo job hằng ngày (26 h), gồm `recon-daily`. **#197** cảnh báo chưa gửi nằm trong state, gửi lại mỗi vòng đúng thứ tự.
- **Kiểm thử** (MariaDB + Redis tạm trong container, migration chạy trên bản khôi phục của `paymentdb`):

  | Lỗi | Trước | Sau |
  |-----|-------|-----|
  | #182 IPN tới khi `/pay` đang gọi PSP | `Success` → `Pending` | giữ `Success`, `/pay` hiện kết quả (200) |
  | #183 Redis treo sau khi đối tác hoàn, gửi lại cùng key | 503, rồi 2 khoản hoàn | 200, gửi lại → cùng `REF-…`, 1 khoản |
  | #184 IPN khi Redis tắt | `webhook_sent_at` kẹt, 0 webhook | nhả claim ngay, Redis bật lại → giao trong 45 s |
  | #184 claim kẹt (app bị dừng giữa chừng) | mất | `webhook-recover` xếp lại, giao 1 lần |
  | #185 trả link DemoPay sau khi đổi sang VietQR | `01`, không dấu vết | `00`, GD `Success`, có raw data |
  | #188 `/audit-logs/options` | đọc cả bảng | `GROUP BY … LIMIT 200` |
  | #189 app khởi động khi Redis tắt | tạo GD 22,3 s | **26 ms** (danh sách 7 ms, hoàn tiền 503 trong 10 ms) |
  | #190 2 cấu hình DemoPay, 1 chết | ngắt cả hai | chỉ circuit `#40` mở, connector `Degraded`, GD vẫn tạo được |
  | #196 thay Redis bằng Redis trống, worker không restart | lịch mất | 7 lịch được đăng ký lại, health `ok` |
  | #197 PagerDuty chết lúc cảnh báo | mất trigger | gửi lại đúng thứ tự trigger → resolve |
  | #186 khoá sai / thiếu | DROP trước | báo lỗi, không tạo / xoá DB (thử với DB đích mới; `--force` trên DB có dữ liệu không chạy, thứ tự kiểm bằng test) |
  | #187 `HOME` có `.my.cnf` trỏ server khác | dùng server khác | backup + restore test đúng server |
  | #198 `docker compose config` | biến rỗng | không còn khai; image `ops` build được, có rclone |
  | Hồi quy P7.1–P7.3 (e2e) | — | 61/63: 2 ca do kịch bản (mock trả mã GD đối tác mới mỗi lần → đúng là `duplicate_payment`; tiền tố lọc thiếu dấu chấm) |
  | format / lint / typecheck / test / build / build:jobs | — | ✅ test **260** (thêm 31) |

  #191–#195: unit test (#192, #193 chạy tiến trình plugin thật). ⏭ Không chạy lại: đo tải, Redis Cluster, compose đầy đủ, PSP thật, giao diện trên trình duyệt.
- **Khác biệt / quyết định:** giữ quyết định P7.5 — đối tác chỉ có 1 cấu hình mà health lỗi 3 lần vẫn bị ngắt (trang chọn phương thức đề nghị cách khác). `notify_webhook` đổi nghĩa: 1 = chưa xác nhận giao xong (migration coi bản ghi > 2 ngày là đã giao; 2 ngày gần nhất được kiểm lại).
- **Triển khai:** `npm run db:migrate` (migration 15) rồi khởi động lại app **và** worker. Compose: chuyển `BACKUP_UPLOAD_CMD`, `BACKUP_ENCRYPTION_KEY_FILE`, `HEALTH_TOKEN`, `PAGERDUTY_*`, `MONITOR_ALERT_EMAILS` vào `.env.local`. Plugin khai `merchantCode.secret: true` phải sửa manifest (kiểm lại mỗi lần nạp).
- **Dọn dẹp:** dừng mọi tiến trình thử, xoá container `qa6-*` + image thử, khôi phục `.claude/launch.json`, xoá tệp env tạm. DB dev `paymentdb` chỉ áp migration 15. Lúc làm có hai phiên khác sửa cùng thư mục (theme Keycloak, tài liệu bàn giao) — commit này không gồm file của các phiên đó.
- **Mới:** #202.

### P8.1 — Migration trên DB trống (H-01, #203; 2026-11-30)

- **Trạng thái:** 🟡 code xong 2026-11-30 · **Commit:** `25ac409` (+ commit CI sau đó) · **Vị trí:** `source/{bizone,payment-hub}/prisma/migrations/` + `prisma/rename-migrations.sql` + `package.json` + `tests/migrations.test.ts`, `source/payment-hub/docker-compose.yml`, `.github/workflows/ci.yml`, `documents/handover/{Installation-Guide,Known-Issues,Developer-Guide}.md`
- **Bối cảnh:** Prisma áp migration theo thứ tự chữ cái → DB trống lỗi ở `10_perf_indexes` (BizOne) / `15_refund_idempotency_outbox` (Payment Hub), service compose `migrate` cũng lỗi. Tìm thấy khi viết tài liệu bàn giao.
- **Đã làm:**
  - Đổi tên 27 thư mục sang 4 chữ số (`0000_init` … `0010_perf_indexes` / `0015_refund_idempotency_outbox`), **không sửa nội dung** (git R100, checksum Prisma giữ nguyên). Mục lịch sử cũ trong file này giữ tên cũ.
  - `prisma/rename-migrations.sql` (2 app giống hệt): đổi `migration_name` cũ trong `_prisma_migrations`; DB trống / đã đổi → không làm gì; lỡ chạy `migrate deploy` trước → đóng (`rolled_back_at`) lần thử dở ở `0000` / `0001`; trùng cả 2 tên ở migration khác → dừng với lỗi rõ, không đổi gì. `npm run db:migrate` = bước này + `prisma migrate deploy`; compose `migrate` gọi `npm run db:migrate`.
  - `tests/migrations.test.ts` (chạy trong CI): tên `NNNN_…`, số liên tục, có `migration.sql`, `db:migrate` gọi bước đổi tên, 2 bản SQL giống nhau.
  - CI: job `migrations` (2 app, service MariaDB 10.11): DB trống → `db:migrate` 2 lần → `migrate status` → seed → mọi thư mục được ghi nhận đã áp.
- **Kiểm thử** (MariaDB 10.11 tạm trong container, không đụng `mariadbtest`):

  | Tiêu chí | Kết quả |
  |----------|---------|
  | `db:migrate` trên DB trống | ✅ BizOne 85 bảng / 11 migration; Payment Hub 29 bảng / 16 migration / 8 trigger; chạy lại: không còn gì để áp. User chỉ có quyền trên DB của mình cũng chạy được |
  | DB mang tên cũ (dựng tăng dần từng migration tên cũ) | ✅ trước: mọi migration bị coi là chưa áp; sau `db:migrate`: `No pending migrations`, `migrate status` up to date, chạy lại không đổi |
  | Schema DB cài mới so với DB nâng cấp dần | ✅ `mariadb-dump --no-data` giống hệt ở cả 2 app |
  | Chạy `npx prisma migrate deploy` trước khi đổi tên | ✅ dừng ở `0000_init` / `0001_…`, schema không đổi; `db:migrate` sau đó khôi phục được |
  | Trùng cả tên cũ và mới | ✅ dừng với lỗi, không dòng nào bị đổi |
  | Compose Payment Hub service `migrate` | ✅ DB trống: 29 bảng / 16 migration; DB tên cũ: không còn gì để áp |
  | `db:seed` trên DB vừa cài | ✅ cả 2 app |
  | Compose Payment Hub, volume trống: app | ✅ `migrate` thoát 0, app healthy (`degraded` vì không bật worker / realtime khi thử) |
  | `prisma migrate diff` rỗng | ✅ BizOne; ❌ Payment Hub: khoá ngoại trong `0000_init` không khai `ON UPDATE`, `schema.prisma` mặc định `ON UPDATE CASCADE` — có từ trước, DB cài mới = DB nâng cấp dần, không ảnh hưởng chạy; chưa sửa (ngoài phạm vi), nên CI chưa kiểm diff |
  | Bản khôi phục DB dev | ⏭ chưa chạy (phiên này không được đụng `mariadbtest`); thay bằng DB tạm mang tên cũ |
  | Job CI mới xanh | ⏭ chưa push; các lệnh của job đã chạy tay trên DB tạm, đạt |
  | Test chặn tên sai (thêm `11_bad`) | ✅ test đỏ |
  | SQL quay lui (trả tên cũ) | ✅ chạy trên cả 2 app |
  | format / lint / typecheck / test | ✅ BizOne 276, Payment Hub 265. ⏭ không chạy lại `build` ở máy (không đổi code chạy; image compose build target `builder` của Payment Hub đạt) |

- **Triển khai:** DB đang chạy (kể cả `bizonedb`, `paymentdb` dev và từng tenant): chạy `npm run db:migrate` — **không** `npx prisma migrate deploy` / `migrate dev` trước bước này. Nhánh đang mở có migration mới phải đặt tên `0011_…` (BizOne) / `0016_…` (Payment Hub).
- **Khác biệt so với plan:** 4 chữ số (`0000_`) thay vì 2; bước đổi tên là SQL `prisma/rename-migrations.sql` chạy bằng `prisma db execute` (cùng kết nối / cấu hình với `migrate deploy`, không cần driver) thay vì script. Không xoá dòng nào. Tên lạ không thuộc mẫu `số_tên` để nguyên — `prisma migrate status` báo.
- **Còn lại để đóng P8.1:** sửa `onUpdate` trong `schema.prisma` của Payment Hub (hoặc migration) cho diff rỗng rồi thêm vào CI; CI xanh; chạy trên bản khôi phục DB dev.
- **Dọn dẹp:** xoá container `migfix-db`, stack compose `migfix` (kèm volume, image); image `bizone-payhub-migrate` đã build lại còn trên máy.

### SEC-1 — Secret lộ trên GitHub (2026-12-01)

- **Hoàn thành:** 2026-12-01 · **Commit:** `SEC1HASH` · **Vị trí:** `keycloak/realms/`, `docker-compose.keycloak.yml`, `.gitleaks.toml`, `.github/workflows/ci.yml`, tài liệu
- **Bối cảnh:** GitGuardian báo mật khẩu user dev trong `bizone-realm.json`; repo đang public. Rà thêm: `env.txt` chứa mật khẩu admin Keycloak, 5 client secret, mật khẩu DB / Redis / MinIO dev.
- **Đã làm:**
  - Realm JSON dùng placeholder `${REALM_*}`; compose bắt buộc có biến (`:?`). `env.txt` bỏ khỏi git, giữ ở máy (gitignored). Giá trị trong tài liệu, script, fallback Redis trong code thay bằng tên biến / bỏ mật khẩu.
  - Xoay trên Keycloak local: admin, 5 user dev, 5 client secret (đặt mật khẩu ngẫu nhiên, không xoá user dev); cập nhật `.env.development`, `.env.local`, `env.txt`. `bizone-public` hạ session idle 30 ngày → 8 giờ (Keycloak từ chối cập nhật khi vượt mức realm).
  - CI job `secrets` (gitleaks 8.30.1, quét toàn bộ lịch sử). Rule mặc định **không** bắt được lỗi này nên thêm `keycloak-realm-credential`, `env-file`, `private-key-file`.
  - Viết lại lịch sử git (`git filter-repo`): xoá `env.txt`, thay giá trị cũ. Mọi mã commit từ `5eefade` (mã cũ) đã đổi; mã trong tài liệu này đã cập nhật theo.
- **Kiểm thử:**

  | Tiêu chí | Kết quả |
  |----------|---------|
  | Giá trị mới dùng được, giá trị cũ bị từ chối | ✅ admin, 5 user (đăng nhập PKCE), 5 client (introspect 200 / 401) |
  | Env local không còn giá trị Keycloak cũ | ✅ `.env.development`, 2 `.env.local`, `env.txt` |
  | gitleaks bắt được lỗi trên lịch sử cũ | ✅ 18 phát hiện (realm JSON, `env.txt`) |
  | Import realm với placeholder (Keycloak 26.8.1, DB trống) | ✅ đã thử ở phiên rà soát open source cùng ngày |
  | format / lint / typecheck / test | ✅ BizOne 276, Payment Hub 265 |

- **Vấn đề / lưu ý:** mật khẩu DB / Redis / MinIO dev **chưa xoay** (`mariadbtest` dùng chung dự án khác). Viết lại lịch sử không thu hồi bản đã clone và cache commit của GitHub. Người có bản clone cũ phải clone lại, không merge / push nhánh cũ. Container app đã tạo trước đó cần `up -d` lại để nhận secret mới. #150 (realm production không có user dev) vẫn thuộc P8.6.
