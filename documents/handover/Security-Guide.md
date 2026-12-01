# Tài liệu bảo mật — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Phụ trách an ninh, vận hành, quản trị |
| **Mục đích** | Nắm cơ chế bảo vệ đang có, việc phải làm trước khi chạy thật, quy trình xoay khoá và ứng phó |

## 1. Cơ chế đang có

| Lớp | Cơ chế |
|---|---|
| Đăng nhập | Keycloak OIDC + PKCE; refresh token xoay vòng; khoá 15 phút sau 5 lần sai; back-channel logout |
| Phiên | Token ở `localStorage`; phiên thu hồi được chặn ngay qua Redis |
| Phân quyền | BizOne: vai trò hệ thống + vai trò tuỳ chỉnh + phạm vi chi nhánh + chống leo thang quyền. Payment Hub: `payhub-admin` / `payhub-viewer` + giới hạn theo merchant |
| Cô lập dữ liệu | BizOne: mỗi tenant một database. Payment Hub: lọc theo merchant |
| API merchant | API key + HMAC-SHA256, lệch giờ ≤ 5 phút, khoá sau 5 lần sai |
| Webhook | HMAC-SHA256 hai chiều, chống phát lại, chống SSRF |
| Mã hoá lưu trữ | AES-256-GCM cho secret đối tác, API secret, secret webhook, token sàn |
| HTTP | HTTPS + HSTS, CSP, CORS whitelist, chặn ghi cross-site, rate limit |
| Tệp tải lên | Kiểm nội dung thật, giới hạn cỡ, chống zip bomb |
| Plugin thanh toán | Ký Ed25519, chạy process riêng không quyền tệp |
| Nhật ký | Audit hai hệ thống; Payment Hub chỉ-thêm bằng trigger DB, ≥ 90 ngày |

Không lưu số thẻ: khách nhập thẻ trên trang của đối tác thanh toán.

## 2. Phân loại bí mật

| Bí mật | Nơi dùng | Người giữ | Xoay |
|---|---|---|---|
| Mật khẩu MariaDB, Redis, MinIO | env 3 app | Vận hành | 6 tháng |
| `PARTNER_ENCRYPTION_KEY`, `OMNI_TOKEN_KEY`, `DATA_ENCRYPTION_KEY` | env | Phụ trách an ninh | **Không xoay tại chỗ** (§5) |
| Secret client `bizone-api` | Keycloak + env BizOne | Vận hành | 6 tháng |
| API key / secret merchant | Payment Hub → merchant | Merchant | 12 tháng hoặc khi nghi lộ |
| Secret webhook | Payment Hub ↔ merchant | Merchant | 12 tháng |
| Khoá đối tác thanh toán | DB Payment Hub (mã hoá) | Kế toán trưởng + an ninh | Theo hợp đồng |
| App secret sàn TMĐT | env BizOne | Vận hành | Theo nền tảng |
| Store key website | env storefront | Vận hành | Khi nghi lộ |
| Khoá VAPID | env BizOne | Vận hành | Chỉ khi lộ |
| Khoá ký plugin (private) | Nhà phát hành | Nhà phát hành | Theo nhà phát hành |
| Passphrase backup | Secret manager | An ninh | 12 tháng (giữ khoá cũ tới khi hết bản backup cũ) |
| `HEALTH_TOKEN`, `SENTRY_DSN`, PagerDuty | env | Vận hành | Khi nghi lộ |

Lưu trong secret manager (Vault, KMS…). Không gửi qua email / chat, không commit.

## 3. Rủi ro đã biết phải xử lý trước khi chạy thật

| # | Rủi ro | Việc phải làm |
|---|---|---|
| S-1 | `documents/technical/env.txt` (mật khẩu dev, admin Keycloak, secret client, tài khoản demo) **từng được commit**; đã gỡ 01/12/2026; lịch sử git đã viết lại 01/12/2026 nhưng bản clone / cache cũ vẫn có thể còn | Coi mọi giá trị trong tệp là đã lộ: không dùng lại ở bất kỳ môi trường nào khác; đổi ở nơi đang dùng |
| S-2 | `keycloak/realms/*.json` chứa user dev (mật khẩu, secret client lấy từ env; giá trị cũ `…-change-in-prod` coi như đã lộ) | Làm sạch trước khi import (Installation-Guide §4.2) |
| S-3 | Keycloak compose chạy `start-dev`, HTTP | Chế độ production + TLS |
| S-4 | Dịch vụ dev dùng `root` MariaDB | User quyền tối thiểu (Installation-Guide §3.1) |
| S-5 | Token ở `localStorage`, cookie `ph_session` không `HttpOnly` (PROGRESS #145) | Giữ CSP chặt, không thêm script bên thứ ba; cân nhắc BFF về sau |
| S-6 | CSP BizOne và Payment Hub cho phép `unsafe-inline` script (quyết định P6.6) | Không chèn HTML từ người dùng |
| S-7 | Keycloak chưa bật MFA | Bật OTP bắt buộc cho `bizone-admin`, `payhub-admin`, admin Keycloak |
| S-8 | Keycloak chưa lưu sự kiện đăng nhập (PROGRESS #173) | Realm settings → Events → bật Save events và Admin events |
| S-9 | Sandbox plugin chặn mạng ở mức JavaScript (PROGRESS #166) | Chặn egress ở hạ tầng; chỉ tin khoá nhà phát hành đã thẩm định |
| S-10 | Lỗi QA-6 #182–#198 đã sửa ở `09dfbf4` | Không triển khai bản cũ hơn ([Known-Issues.md](Known-Issues.md) §2) |
| S-11 | `exceljs → uuid`: 2 cảnh báo mức trung bình của `npm audit` | Theo dõi bản vá |
| S-12 | Quyền chi tiết trong vai trò tuỳ chỉnh mới kiểm ở mức phân hệ (PROGRESS #57) | Gán "Hủy hóa đơn" = mở toàn bộ quyền ghi POS; xét kỹ khi tạo vai trò |
| S-13 | Chiến dịch SMS / Email chưa có đồng ý / từ chối nhận tin (PROGRESS #86) | Rà quy định chống tin nhắn rác và bảo vệ dữ liệu cá nhân trước khi dùng |

## 4. Dữ liệu cá nhân

Hệ thống lưu họ tên, SĐT, email, địa chỉ, lịch sử mua của khách; hồ sơ và chấm công nhân viên; IP trong nhật ký. Đơn vị tiếp nhận chịu trách nhiệm thông báo, xin đồng ý, thời hạn lưu và yêu cầu xoá theo pháp luật hiện hành. Hệ thống **chưa** có công cụ xuất / xoá dữ liệu theo yêu cầu cá nhân. Không chép dữ liệu thật sang môi trường dev.

## 5. Quy trình xoay khoá

| Khoá | Các bước |
|---|---|
| Mật khẩu DB | Tạo user mới cùng quyền → đổi env → khởi động lại lần lượt → xoá user cũ |
| Redis | Đổi `requirepass` + env trong cửa sổ bảo trì ngắn |
| Secret `bizone-api` | Keycloak → client → Credentials → Regenerate → đổi env BizOne → khởi động lại |
| API key merchant | Cấp key mới (`npm run apikey:create`) → merchant chuyển → thu hồi key cũ: `UPDATE api_keys SET status='Revoked' WHERE id=…` (chưa có màn hình; hiệu lực sau ≤ 10 giây) |
| Secret webhook | Payment Hub → Webhook → xoay secret → cập nhật phía nhận ngay (BizOne: `PAYHUB_WEBHOOK_SECRET`) |
| Khoá đối tác thanh toán | Sửa đối tác → test → kích hoạt lại; làm giờ thấp điểm vì đối tác về *Inactive* |
| Store key | BizOne → Omni → Website tạo khoá mới → `STORE_KEYS` → khởi động lại storefront |
| Khoá mã hoá (`PARTNER_ENCRYPTION_KEY`, `OMNI_TOKEN_KEY`) | Không có công cụ mã hoá lại. Nếu lộ: đổi khoá, nhập lại toàn bộ đối tác / cấp lại API key và webhook / kết nối lại shop |

## 6. Quản lý tài khoản

- Mỗi người một tài khoản; không dùng chung. Nghỉ việc: khoá trong ngày (BizOne → Nhân viên; Payment Hub → Keycloak).
- `payhub-admin` chỉ cấp cho người thật sự cần: vai trò này hoàn tiền và sửa đối tác được.
- Rà quyền hằng tháng; admin Keycloak tối thiểu 2 người, có MFA.

## 7. Ứng phó sự cố an ninh

1. **Cô lập**: khoá tài khoản / thu hồi key / tắt endpoint / tắt đối tác liên quan. Ngắt toàn bộ phiên: Keycloak → Realm → Sessions → Sign out all.
2. **Giữ bằng chứng**: snapshot máy, log, `audit_logs`, `transaction_logs`; không xoá gì.
3. **Đánh giá**: dữ liệu nào, tenant / merchant nào, từ lúc nào.
4. **Xoay** bí mật liên quan (§5).
5. **Đối soát** tiền với đối tác nếu liên quan thanh toán.
6. **Thông báo** theo quy định pháp luật và hợp đồng.
7. **Biên bản**, sửa nguyên nhân gốc.

## 8. Bảng kiểm trước khi chạy thật

- [ ] Không còn user dev trong 3 realm; secret client mặc định đã đổi
- [ ] Không giá trị nào từng nằm trong `documents/technical/env.txt` (lịch sử git) còn dùng
- [ ] MFA cho mọi quản trị viên
- [ ] `FORCE_HTTPS=true`, `TRUST_PROXY=true`, không có `WEBHOOK_ALLOW_PRIVATE_NETWORKS`, `STORE_OTP_DEV_ECHO`, `COOKIE_INSECURE`
- [ ] DB, Redis, MinIO, cổng ứng dụng không mở ra Internet
- [ ] User DB quyền tối thiểu; kiểm `payhub_app` không `DROP TRIGGER` được
- [ ] Backup mã hoá, off-site, đã restore thử
- [ ] Bốn khoá mã hoá đã lưu ở secret manager, ≥ 2 người tiếp cận được
- [ ] Lưu sự kiện Keycloak, log tập trung
- [ ] `node scripts/security/pentest.mjs` (BizOne) chạy trên staging, kết quả đạt
- [ ] Các mục §3 đã xử lý hoặc được chấp nhận bằng văn bản
