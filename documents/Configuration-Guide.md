# Tài liệu cấu hình hệ thống — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Kỹ sư hệ thống, quản trị ứng dụng |
| **Phạm vi** | Biến môi trường, cấu hình Keycloak, cấu hình lưu trong database, cấu hình tích hợp |
| **Nguồn** | `source/*/.env.example` và mã nguồn tại thời điểm bàn giao |

## Mục lục

1. [Nguyên tắc](#1-nguyên-tắc)
2. [BizOne](#2-bizone)
3. [Payment Hub](#3-payment-hub)
4. [Website bán hàng](#4-website-bán-hàng)
5. [Keycloak](#5-keycloak)
6. [Cấu hình trong database BizOne](#6-cấu-hình-trong-database-bizone)
7. [Cấu hình trong Payment Hub Admin](#7-cấu-hình-trong-payment-hub-admin)
8. [Tích hợp bên ngoài](#8-tích-hợp-bên-ngoài)
9. [Giới hạn và hạn mức cố định](#9-giới-hạn-và-hạn-mức-cố-định)
10. [Bảng kiểm theo môi trường](#10-bảng-kiểm-theo-môi-trường)

---

## 1. Nguyên tắc

| Quy tắc | Chi tiết |
|---|---|
| Nơi đặt | `source/<app>/.env.local` (mẫu: `.env.example`). Tệp không commit, `chmod 600` |
| Thứ tự ưu tiên | Biến của shell / systemd đứng trước giá trị trong tệp env |
| Đổi biến thường | Khởi động lại **mọi process** của app đó (web, worker, realtime) |
| Đổi biến `NEXT_PUBLIC_*` | Phải **build lại** (`npm run build`): giá trị nằm trong mã trình duyệt |
| Mật khẩu trong URL | Ký tự đặc biệt phải URL-encode (`@` → `%40`, `+` → `%2B`…) |
| Sinh khoá | `openssl rand -base64 32` |

**Bốn khoá không được mất, không được tuỳ tiện đổi:**

| Khoá | Bảo vệ | Nếu mất |
|---|---|---|
| `PARTNER_ENCRYPTION_KEY` (Payment Hub) | Secret đối tác, API secret merchant, secret webhook | Nhập lại mọi đối tác, cấp lại mọi API key và webhook |
| `OMNI_TOKEN_KEY` (BizOne) | Token shop trên sàn | Mọi shop phải kết nối lại |
| `DATA_ENCRYPTION_KEY` (BizOne) | Dữ liệu mã hoá khác; trống = dùng `OMNI_TOKEN_KEY` | Tương tự |
| Khoá backup (`BACKUP_ENCRYPTION_KEY_FILE`) | Bộ backup | Không khôi phục được backup |

Cột **BB**: ● = bắt buộc ở production, ○ = tuỳ chọn.

## 2. BizOne

### 2.1 Lõi

| Biến | BB | Mặc định | Ý nghĩa |
|---|---|---|---|
| `DATABASE_URL` | ● | — | Host + tài khoản MariaDB. Tên database trong URL dùng cho lệnh Prisma; lúc chạy, tên lấy theo tenant |
| `TENANT_DATABASES` | ● | — | `tenantId=database`, ngăn cách bằng dấu phẩy. Tenant không có trong danh sách → 403 |
| `DB_POOL_PER_TENANT` | ○ | 5 | Kết nối mỗi tenant, mỗi process |
| `REDIS_URL` | ● | — | `redis://:mật_khẩu@host:6379[/index]` |
| `APP_URL` | ● | — | Địa chỉ công khai, dùng cho OAuth callback, email, logout |
| `SEED_TENANT_ID` / `DEV_TENANT_ID` | ○ | — | Tenant mà `npm run db:seed` nạp dữ liệu |
| `POS_WS_PORT` | ○ | 3002 | Cổng process realtime |
| `NEXT_PUBLIC_POS_WS_URL` | ● | `ws://<host>:3002` | Origin WebSocket phía trình duyệt, ví dụ `wss://app.bizone.vn` (không kèm đường dẫn). Build lại khi đổi |

### 2.2 Đăng nhập

| Biến | BB | Mặc định | Ý nghĩa |
|---|---|---|---|
| `KEYCLOAK_URL`, `KEYCLOAK_REALM` | ● | — | Kiểm token và gọi Admin API |
| `KEYCLOAK_CLIENT_ID`, `KEYCLOAK_CLIENT_SECRET` | ● | `bizone-api` | Service account quản lý tài khoản nhân viên |
| `KEYCLOAK_ALLOWED_CLIENTS` | ○ | `bizone-frontend,bizone-api` | Client được chấp nhận token |
| `NEXT_PUBLIC_KEYCLOAK_URL` / `_REALM` / `_CLIENT_ID` | ● | `localhost:8080` / `bizone` / `bizone-frontend` | Đăng nhập trình duyệt. Build lại khi đổi |
| `ACCESS_TOKEN_MAX_SECONDS` | ○ | 900 | Thời gian nhớ phiên đã bị thu hồi; phải ≥ hạn access token của realm |

### 2.3 Bảo mật HTTP

| Biến | BB | Mặc định | Ý nghĩa |
|---|---|---|---|
| `TRUST_PROXY` | ● `true` sau proxy | `false` | Tin `X-Real-IP`, `X-Forwarded-*`. Bật khi **không** có proxy = cho phép giả IP |
| `FORCE_HTTPS` | ● `true` | `false` | Chuyển 308 sang HTTPS + HSTS |
| `CORS_ALLOWED_ORIGINS` | ○ | trống | Origin khác được gọi API từ trình duyệt |
| `CSP_CONNECT_SRC` | ○ | trống | Origin thêm vào CSP `connect-src` |
| `OUTBOUND_TRUSTED_HOSTS` | ○ | trống | Host nội bộ được phép tải ảnh từ đó |
| `PUSH_ENDPOINT_HOSTS` | ○ | trống | Dịch vụ Web Push thêm ngoài FCM, Mozilla, Apple, WNS |
| `DATA_ENCRYPTION_KEY` | ○ | = `OMNI_TOKEN_KEY` | Khoá mã hoá dữ liệu lưu DB |
| `MINIO_ENDPOINT` / `_PORT` / `_USE_SSL` | ○ | — | Chỉ để xác định host MinIO tin cậy khi tải ảnh; BizOne không ghi tệp lên MinIO |

### 2.4 Payment Hub

| Biến | BB | Ý nghĩa |
|---|---|---|
| `PAYHUB_API_URL` | ● | `https://…/api` (không kèm `/v1`) |
| `PAYHUB_API_KEY`, `PAYHUB_API_SECRET` | ● | Cấp bằng `npm run apikey:create`. Giá trị bắt đầu bằng `dev-` bị coi là chưa cấu hình |
| `PAYHUB_WEBHOOK_SECRET` | ● | Secret của endpoint webhook trỏ về BizOne. Trống → webhook trả 503 |
| `PAYHUB_QR_METHOD` | ○ `vietqr` | Phương thức khi thu ngân chọn QR. Giá trị hợp lệ: §7.2 |
| `PAYHUB_CARD_METHOD` | ○ `vnpay_card` | Phương thức khi chọn thẻ |

### 2.5 Thông báo

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM` | trống | `SMTP_HOST` trống → email **không gửi**, chỉ in log nhưng lịch sử vẫn ghi đã gửi qua provider `log` |
| `SMS_PROVIDER` | `log` | `log` (không gửi) hoặc `http` |
| `SMS_GATEWAY_URL`, `SMS_GATEWAY_TOKEN`, `SMS_BRANDNAME` | — | `http`: `POST {to, message, brandname}` + `Authorization: Bearer` |
| `SMS_UNICODE` | `false` | `true` giữ dấu tiếng Việt (70 ký tự / đoạn) |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | trống | Web Push. Sinh bằng `npx web-push generate-vapid-keys`; đổi khoá → mọi thiết bị phải đăng ký lại |
| `STORE_OTP_DEV_ECHO` | `false` | ⚠️ Production luôn `false`: `true` trả mã OTP cho trình duyệt |

Đặt giống nhau cho cả process web và worker (cùng tệp env).

### 2.6 Omni Channel

| Biến | Ý nghĩa |
|---|---|
| `OMNI_TOKEN_KEY` | ● base64 32 byte khi dùng sàn |
| `SHOPEE_PARTNER_ID`, `SHOPEE_PARTNER_KEY`, `SHOPEE_API_URL`, `SHOPEE_PUSH_URL` | `SHOPEE_PUSH_URL` phải **trùng từng ký tự** với URL khai trên console Shopee (nằm trong chữ ký). API thật: `https://partner.shopeemobile.com` |
| `LAZADA_APP_KEY`, `LAZADA_APP_SECRET`, `LAZADA_API_URL`, `LAZADA_AUTH_URL` | Mặc định cổng Việt Nam |
| `TIKTOK_APP_KEY`, `TIKTOK_APP_SECRET`, `TIKTOK_SERVICE_ID` (+ `TIKTOK_*_URL`) | Redirect và webhook khai trên Partner Center |
| `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET` (+ `FACEBOOK_*_URL`) | Quyền `catalog_management`, `business_management` |
| `OMNI_STOCK_SYNC_MS` / `OMNI_ORDER_POLL_MS` | 10000 / 120000 |

## 3. Payment Hub

### 3.1 Lõi

| Biến | BB | Mặc định | Ý nghĩa |
|---|---|---|---|
| `DATABASE_URL` | ● | — | `paymentdb` |
| `DB_POOL_SIZE` / `DB_ACQUIRE_TIMEOUT_MS` | ○ | 10 / 5000 | Số instance × pool < `max_connections` |
| `REDIS_URL` | ● | — | Redis đơn |
| `REDIS_CLUSTER_NODES` | ○ | trống | `host:port,…`. Phải xả hết hàng đợi trước khi chuyển sang cluster |
| `QUEUE_PREFIX` | ○ | `bull` / `{payhub}` | Tiền tố khoá BullMQ |
| `REDIS_MAX_RETRIES` / `REDIS_COMMAND_TIMEOUT_MS` / `QUEUE_ADD_TIMEOUT_MS` | ○ | 1 / 2000 / 3000 | Lỗi nhanh khi Redis hỏng |
| `APP_URL` | ● | — | Địa chỉ công khai lúc chạy: QR, return URL, IPN |
| `NEXT_PUBLIC_APP_URL` | ● | `http://localhost:4000` | Địa chỉ trong `payment_url`, lấy **lúc build**. Phải trùng `APP_URL` (PROGRESS #37) |
| `PARTNER_ENCRYPTION_KEY` | ● | — | Xem §1 |
| `WS_PORT` / `NEXT_PUBLIC_WS_URL` | ● | 4001 / trống | URL đầy đủ, ví dụ `wss://admin-payment.bizone.vn/ws` |
| `TRUST_PROXY`, `FORCE_HTTPS`, `CORS_ALLOWED_ORIGINS`, `CSP_CONNECT_SRC` | ● | như §2.3 | |

### 3.2 Đăng nhập

`KEYCLOAK_URL`, `KEYCLOAK_REALM=payment-hub`, `KEYCLOAK_ALLOWED_CLIENTS` (mặc định `payhub-admin-console,payhub-api`), `NEXT_PUBLIC_KEYCLOAK_URL/REALM/CLIENT_ID`, `ACCESS_TOKEN_MAX_SECONDS` (1800 — realm này cấp access token 30 phút).

### 3.3 Worker

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `WORKER_QUEUES` | `all` | `webhook,recon,dispute,notification,maintenance` |
| `WORKER_CONCURRENCY_WEBHOOK` / `_RECON` / `_DISPUTE` / `_NOTIFICATION` | 20 / 1 / 2 / 4 | Job song song mỗi instance |
| `OUTBOX_SWEEP_BATCH` / `_CONCURRENCY` / `_BUDGET_MS` | 500 / 20 / 25000 | Quét outbox webhook |
| `PAYMENT_STATUS_SYNC_AFTER_S` / `_BATCH` | 60 / 20 | Hỏi lại MoMo / ZaloPay khi IPN trễ |
| `REFUND_WINDOW_DAYS` | 30 | Số ngày được hoàn tiền; cần đối chiếu hợp đồng từng đối tác |
| `REFUND_STATUS_SYNC_BATCH` / `_MAX_DAYS` | 20 / 7 | Hỏi lại hoàn tiền bất đồng bộ |
| `RECON_DAILY_CRON` / `RECON_API_CONCURRENCY` | `0 0 * * *` / 8 | Đối soát hằng ngày (giờ VN) |
| `TXN_ARCHIVE_MONTHS` / `TXN_ARCHIVE_RETENTION_MONTHS` / `TXN_ARCHIVE_CRON` | 24 / 0 / `45 2 * * *` | Lưu trữ giao dịch; 0 tháng giữ = giữ vĩnh viễn |
| `AUDIT_RETENTION_DAYS` | 90 | Tối thiểu 90 |

### 3.4 Định tuyến và connector

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `ROUTE_CB_FAILURES` / `_WINDOW_S` / `_OPEN_S` | 5 / 60 / 30 | Ngắt mạch: 5 lỗi trong 60 giây → bỏ qua đối tác 30 giây |
| `CONNECTOR_HEALTH_INTERVAL_S` / `CONNECTOR_DEGRADED_LATENCY_MS` / `CONNECTOR_HEALTH_TRIP_AFTER` | 300 / 5000 / 3 | Theo dõi sức khoẻ connector |
| `CONNECTOR_TRUSTED_KEYS` | trống | `keyId=<base64 SPKI DER>,…`. Trống = không cài được plugin |
| `CONNECTOR_PLUGIN_DIR` / `CONNECTOR_SANDBOX_MAX_HEAP_MB` | tạm / 128 | Nơi giải nén, bộ nhớ sandbox |
| `QR_EXPIRES_SECONDS` | 900 | Hạn QR mặc định |
| `VIETQR_BANKS_URL` | api.vietqr.io | Danh sách ngân hàng NAPAS |
| `API_KEY_CACHE_TTL_MS` | 10000 | Key bị thu hồi còn hiệu lực tối đa khoảng này |
| `TXN_LIST_CACHE_TTL_S` | 5 | Cache danh sách giao dịch |

### 3.5 Đối tác thanh toán (chỉ dùng khi seed)

`VNPAY_TMN_CODE/HASH_SECRET/URL/API_URL`, `VIETQR_BANK_BIN/ACCOUNT_NO/ACCOUNT_NAME/CONFIG_NAME`, `MOMO_PARTNER_CODE/ACCESS_KEY/SECRET_KEY/API_URL`, `ZALOPAY_APP_ID/KEY1/KEY2/API_URL`. Sau khi seed, cấu hình nằm trong DB và sửa trên màn hình **Đối tác**. Production: để trống, tạo trên giao diện.

### 3.6 Webhook, thông báo, chứng từ

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `WEBHOOK_ALLOW_PRIVATE_NETWORKS` | không đặt | ⚠️ Chỉ dev |
| `NOTIFY_EMAILS` | trống | Người nhận cảnh báo. Đặt cho **cả** web và worker |
| `SMTP_*`, `MAIL_FROM` | trống | Như §2.5 |
| `DISPUTE_NOTIFY_EMAILS` / `DISPUTE_REPLY_TO` | trống | CC và Reply-To của email tra soát |
| `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY`, `S3_SECRET_KEY` | — | Có `S3_ENDPOINT` → dùng S3/MinIO, bucket mặc định `payment-hub` |
| `STORAGE_LOCAL_DIR` / `STORAGE_DRIVER` | `./storage` / tự chọn | Thư mục cục bộ khi không có S3 — chỉ 1 instance |
| `PDF_FONT_DIR` | `node_modules/pdfmake/fonts` | Font xuất PDF |

### 3.7 Giám sát và sao lưu

| Biến | Mặc định | Ý nghĩa |
|---|---|---|
| `HEALTH_TOKEN` | trống | Xem chi tiết health bằng header `X-Health-Token` |
| `HEALTH_MIN_WORKERS` / `HEALTH_MIN_REALTIME` / `HEALTH_QUEUE_BACKLOG` | 1 / 1 / 5000 | Ngưỡng `degraded` |
| `HEALTH_CACHE_MS` / `HEALTH_PROBE_TIMEOUT_MS` | 5000 / 3000 | |
| `HEARTBEAT_TTL_S` / `HEARTBEAT_FILE` | 30 / — | Nhịp sống worker |
| `SENTRY_DSN` / `SENTRY_ENVIRONMENT` / `SENTRY_RELEASE` / `SENTRY_MAX_EVENTS_PER_MIN` | trống / … / … / 30 | Báo lỗi |
| `MONITOR_TARGETS` | — | `tên=url,…` |
| `MONITOR_INTERVAL_S`, `MONITOR_TIMEOUT_MS`, `MONITOR_FAIL_THRESHOLD`, `MONITOR_RECOVER_THRESHOLD` | 30, 5000, 2, 1 | |
| `MONITOR_STATE_FILE`, `MONITOR_HTTP_PORT`, `MONITOR_SLA_PCT`, `MONITOR_SERVICE_NAME` | `./monitor-state.json`, 4002, 99.9, `payment-hub` | |
| `PAGERDUTY_ROUTING_KEY`, `MONITOR_ALERT_EMAILS` | trống | Kênh cảnh báo |
| `BACKUP_MONITOR` / `BACKUP_MAX_AGE_HOURS` | `false` / 26 | Health báo backup quá cũ |
| `BACKUP_DIR` / `BACKUP_RETENTION_DAYS` | `./backups` / 30 | |
| `BACKUP_ENCRYPTION_KEY_FILE` | trống | Tệp passphrase (AES-256). Trống = backup **không mã hoá**; tệp rỗng = từ chối chạy |
| `BACKUP_UPLOAD_CMD` | trống | Lệnh chép off-site, `{}` = thư mục bộ |
| `BACKUP_DB_SSL`, `BACKUP_FILES`, `BACKUP_RECORD`, `BACKUP_VERIFY_DB` | `false`, `auto`, `true`, `paymentdb_restore_check` | |
| `BACKUP_TIME`, `BACKUP_ON_START`, `BACKUP_VERIFY`, `BACKUP_HOST_DIR`, `BACKUP_KEY_HOST_FILE` | `01:30`, `false`, `true`, volume, — | Chỉ cho compose |

Trong Docker Compose, đặt các biến `BACKUP_UPLOAD_CMD`, `BACKUP_ENCRYPTION_KEY_FILE`, `HEALTH_TOKEN`, `PAGERDUTY_*` ở `.env.local` của app.

## 4. Website bán hàng

| Biến | BB | Ý nghĩa |
|---|---|---|
| `BIZONE_API_URL` | ● | `https://app.bizone.vn/api/store/v1` |
| `STORE_KEYS` | ● | `slug=key,slug2=key2` — key tạo ở BizOne → Omni Channel → Website |
| `DEFAULT_STORE` | ● | Cửa hàng khi host không có sub-domain |
| `STOREFRONT_URL` | ● | Origin của cửa hàng mặc định; các cửa hàng khác dùng `{slug}.{STORE_ROOT_DOMAIN}` với cùng scheme / cổng |
| `STORE_ROOT_DOMAIN` | ● | Ví dụ `bizone.vn` |
| `PAYMENT_HUB_URL` | ● | Origin Payment Hub, cho phép trong CSP `form-action` |
| `FORCE_HTTPS`, `TRUST_PROXY` | ● | `true` sau proxy TLS |
| `CSP_FORM_ACTION` | ○ | Origin form bổ sung |
| `COOKIE_INSECURE` | ○ | ⚠️ Chỉ để thử bản production qua HTTP |

## 5. Keycloak

### 5.1 Realm

| | `bizone` | `payment-hub` |
|---|---|---|
| Access token | 15 phút | 30 phút |
| Phiên nhàn rỗi / tối đa | 8 giờ / 7 ngày | 8 giờ / 1 ngày |
| Refresh token | Xoay vòng, dùng 1 lần | Như trái |
| Khoá đăng nhập sai | 5 lần → khoá 15 phút | Như trái |
| Mật khẩu | 8–128 ký tự, khác username và email | Như trái |
| Quên mật khẩu | Bật — **cần khai SMTP** | Bật — **cần khai SMTP** |
| Ghi nhớ đăng nhập | Bật (bản realm mới) | Bật (bản realm mới) |
| Giao diện đăng nhập | `bizone` (bản realm mới) | `payment-hub` (bản realm mới, tiếng Việt) |
| Tự đăng ký | Tắt | Tắt |

Realm `partners` có sẵn cho tích hợp bên thứ ba nhưng hiện không có luồng nào sử dụng.

### 5.2 Client

| Realm | Client | Loại | Dùng cho |
|---|---|---|---|
| bizone | `bizone-frontend` | Public, PKCE | Trình duyệt. Mapper `tenant_id`, realm roles, username, name, email |
| bizone | `bizone-api` | Confidential, service account | Quản lý tài khoản nhân viên. Cần `realm-management`: `view-users`, `query-users`, `manage-users` + mapper client roles |
| bizone | `bizone-public` | Confidential | Chưa dùng |
| payment-hub | `payhub-admin-console` | Public, PKCE | Trình duyệt. Mapper realm roles, username, `merchant_id` |
| payment-hub | `payhub-api` | Confidential | Được chấp nhận token, hiện không có luồng gọi |

Client public phải khai: Valid redirect URIs (`https://<app>/*`), Web origins (`https://<app>`), Backchannel logout URL (`https://<app>/api/auth/backchannel-logout`).

### 5.3 Vai trò và thuộc tính

| Realm | Vai trò | Thuộc tính user |
|---|---|---|
| bizone | `bizone-admin`, `bizone-manager`, `bizone-seller`, `bizone-warehouse`, `bizone-viewer` | `tenant_id` (bắt buộc), `branch_ids` |
| payment-hub | `payhub-admin`, `payhub-viewer` | `merchant_id` (chỉ khi giới hạn một merchant) |

## 6. Cấu hình trong database BizOne

### 6.1 Sửa được trên giao diện

**Cài đặt → Chi nhánh** → cấu hình riêng từng chi nhánh: `store_name`, `invoice_prefix`, `bank_bin`, `bank_name`, `bank_account_no`, `bank_account_name`, `receipt_footer`. Giá trị trống kế thừa từ cấu hình chung.

### 6.2 Cấu hình chung — chỉ sửa bằng SQL

Bảng `store_config` chưa có màn hình. Ví dụ:

```sql
UPDATE store_config SET config_value = '10', updated_at = NOW() WHERE config_key = 'attendance_grace_minutes';
```

| Khoá | Mặc định seed | Có tác dụng |
|---|---|---|
| `store_name`, `store_address`, `store_phone` | "Cửa hàng của tôi", trống | Có — hoá đơn, email |
| `bank_bin`, `bank_name`, `bank_account_no`, `bank_account_name` | trống | Có — QR chuyển khoản của POS |
| `invoice_prefix` | `HD` | Có |
| `loyalty_rate` | 1 điểm / 1.000₫ | Có — tích điểm |
| `attendance_grace_minutes` | 5 | Có — chấm công |
| `store_email`, `tax_rate`, `currency`, `loyalty_convert_rate`, `min_stock_alert`, `pos_two_screen`, `receipt_printer`, `notification_*` | — | **Không** — khoá có sẵn nhưng mã nguồn hiện chưa đọc |

Sau khi sửa, số liệu có cache (dashboard 20 giây, sản phẩm 5 phút) tự cập nhật.

### 6.3 Cấu hình theo phân hệ

Vai trò, kênh thông báo, mẫu tin, kênh bán, danh mục thu chi, quy tắc hoa hồng: sửa trên giao diện, xem [Admin-Guide.md](Admin-Guide.md).

## 7. Cấu hình trong Payment Hub Admin

### 7.1 Đối tác

| Trường | VNPay | MoMo | ZaloPay | VietQR |
|---|---|---|---|---|
| Merchant code | TMN Code | Partner Code | App ID (số) | Số tài khoản |
| API key | API Key (thường trùng TMN Code) | Access Key | **Key1** (ký yêu cầu) | BIN ngân hàng |
| Secret key | Hash Secret | Secret Key | **Key2** (kiểm callback) | Tên chủ tài khoản |
| Endpoint | URL cổng | URL `/create` | API base | — |

Đối tác mới luôn *Inactive*; chỉ kích hoạt sau khi **Test kết nối** đạt. Sửa trường kết nối → về *Inactive*, phải test lại. Phí (`%` + cố định) chỉ dùng ước tính trong báo cáo.

### 7.2 Phương thức thanh toán

| Mã | Đối tác | Kiểu | Ràng buộc |
|---|---|---|---|
| `vnpay`, `vnpay_qr`, `vnpay_atm`, `vnpay_card` | VNPay | Chuyển hướng | — |
| `vietqr` | VietQR | QR | — |
| `momo_qr` | MoMo | Chuyển hướng | 1.000 – 50.000.000 ₫ |
| `zalopay_qr` | ZaloPay | Chuyển hướng | Hạn ≥ 5 phút |
| theo manifest | Plugin | Chuyển hướng | Theo gói |

### 7.3 Ưu tiên đối tác theo merchant

Chưa có màn hình; dùng API admin `GET/PUT /api/internal/routes/{merchantId}` (token `payhub-admin`). Không cấu hình → thử các đối tác *Active* theo thứ tự tạo.

### 7.4 Ngưỡng cảnh báo

**Thông báo → Cấu hình**. Mặc định: giao dịch đáng ngờ 10 lần thất bại / IP; webhook lỗi 5 lần; đối soát lệch ≥ 1; kết nối đối tác lỗi 3 lần liên tiếp (4 sự kiện này gửi email). Giao dịch thành công / thất bại, hoàn tiền, kết quả tra soát: chỉ trong ứng dụng.

## 8. Tích hợp bên ngoài

| Tích hợp | Cần xin / đăng ký | Trạng thái lúc bàn giao |
|---|---|---|
| VNPay | TMN Code, Hash Secret; khai IPN | Giá trị placeholder |
| MoMo | Partner Code, Access Key, Secret Key | Placeholder |
| ZaloPay | App ID, Key1, Key2 | Placeholder |
| VietQR | Tài khoản nhận tiền thật | Tài khoản **demo** — phải thay trước khi thu tiền |
| Shopee, Lazada, TikTok Shop, Meta | Ứng dụng trên từng nền tảng | Chưa có |
| SMS brandname | Hợp đồng nhà cung cấp | Chưa có; adapter HTTP chung |
| SMTP | Hộp thư gửi | Chưa có |
| Sentry, PagerDuty | DSN, routing key | Chưa có |

## 9. Giới hạn và hạn mức cố định

| Mục | Giá trị |
|---|---|
| API BizOne | 100 request/phút/người; POS 300; đăng nhập 10/phút/IP |
| Store API | 300/phút/khách; 6000/phút/kênh |
| API merchant | Theo `api_keys.rate_limit`; QR 60/phút |
| API key / chữ ký sai | 5 lần → khoá 15 phút |
| Token giả | 20 lần / 15 phút → khoá IP 15 phút (khi `TRUST_PROXY=true`) |
| Phân trang | Tối đa 100 / trang |
| Idempotency key | Giữ 24 giờ |
| Import Excel sản phẩm | 50 MB |
| Chứng từ tra soát | 5 MB / tệp, 10 tệp |
| Xuất báo cáo Payment Hub | Excel/CSV 50.000 dòng; PDF 500 dòng / bảng; khoảng ≤ 366 ngày |
| Tra soát | 20 yêu cầu / giao dịch |
| PIN màn hình khách | 5 phút; thiết bị ghép 16 giờ |
| Đơn chờ POS | 12 giờ |

## 10. Bảng kiểm theo môi trường

| Biến | Dev | Production |
|---|---|---|
| `FORCE_HTTPS`, `TRUST_PROXY` | `false` | `true` |
| `WEBHOOK_ALLOW_PRIVATE_NETWORKS` | `true` | **không đặt** |
| `STORE_OTP_DEV_ECHO` | tuỳ | **`false`** |
| `COOKIE_INSECURE` | tuỳ | **`false`** |
| `SMS_PROVIDER` | `log` | `http` |
| `SMTP_HOST` | trống | có |
| `SENTRY_ENVIRONMENT` | `development` | `production` |
| `BACKUP_MONITOR` | `false` | `true` |
| `BACKUP_ENCRYPTION_KEY_FILE`, `BACKUP_UPLOAD_CMD` | trống | có |
| Đối tác thanh toán | sandbox | live, đã test kết nối |
| `SHOPEE_API_URL`, `MOMO/ZALOPAY/VNPAY` URL | sandbox | URL thật |
