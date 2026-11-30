# Tài liệu vận hành hệ thống — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Đội vận hành / trực hệ thống |
| **Phạm vi** | Khởi động / dừng, giám sát, sao lưu, khôi phục, bảo trì, xử lý sự cố |
| **Liên quan** | [DR-Runbook-PaymentHub.md](DR-Runbook-PaymentHub.md) (chi tiết khôi phục Payment Hub) · [Installation-Guide.md](Installation-Guide.md) · [Security-Guide.md](Security-Guide.md) |

Tên dịch vụ systemd trong tài liệu theo [Installation-Guide.md](Installation-Guide.md) §9.

## Mục lục

1. [Mục tiêu dịch vụ](#1-mục-tiêu-dịch-vụ)
2. [Khởi động, dừng, khởi động lại](#2-khởi-động-dừng-khởi-động-lại)
3. [Giám sát](#3-giám-sát)
4. [Công việc định kỳ](#4-công-việc-định-kỳ)
5. [Sao lưu](#5-sao-lưu)
6. [Khôi phục](#6-khôi-phục)
7. [Bảo trì dữ liệu](#7-bảo-trì-dữ-liệu)
8. [Mở rộng tải](#8-mở-rộng-tải)
9. [Xử lý sự cố](#9-xử-lý-sự-cố)
10. [Quy trình sự cố và phân cấp](#10-quy-trình-sự-cố-và-phân-cấp)
11. [Triển khai phiên bản mới](#11-triển-khai-phiên-bản-mới)
12. [Lệnh tra cứu nhanh](#12-lệnh-tra-cứu-nhanh)

---

## 1. Mục tiêu dịch vụ

| Chỉ số | Mục tiêu | Ghi chú |
|---|---|---|
| Uptime Payment Hub | 99,9 % (≈ 43 phút/30 ngày) | Mục tiêu thiết kế, **chưa đo trên production** |
| RPO | 24 giờ | Backup hằng ngày, chưa có khôi phục theo thời điểm |
| RTO | ≤ 1 giờ | |
| Webhook | Thử lại 5 lần trong khoảng 7,4 giờ | |
| Đồng bộ tồn lên sàn | ≤ 30 giây | |

Chỉ **MariaDB** là thành phần sống còn của Payment Hub. Redis, worker, realtime, storage hoặc một đối tác hỏng → `degraded`, thanh toán vẫn chạy.

## 2. Khởi động, dừng, khởi động lại

**Thứ tự khởi động:** MariaDB → Redis → Keycloak → Payment Hub (web, worker, realtime) → BizOne (web, worker, realtime) → Storefront.

**Thứ tự dừng:** ngược lại. Worker nhận SIGTERM sẽ hoàn tất job đang chạy (BizOne chờ tối đa 8 giây).

```bash
sudo systemctl restart payhub-web payhub-worker@1 payhub-worker@2 payhub-realtime
```

```bash
sudo systemctl restart bizone-web bizone-worker bizone-realtime
```

| Khởi động lại | Ảnh hưởng người dùng |
|---|---|
| `bizone-web` | Gián đoạn vài giây; phiên đăng nhập không mất |
| `bizone-realtime` | POS tự kết nối lại; giỏ nằm trong Redis nên không mất |
| `bizone-worker`, `payhub-worker` | Không thấy; việc tồn được xử lý sau |
| `payhub-web` (1 instance) | Không tạo được thanh toán vài giây; đối tác tự gửi lại IPN |
| Redis (có AOF) | Vài giây lỗi; mất AOF = mất giỏ POS, đơn chờ, phiên khách website, khoá idempotency |
| Keycloak | Không đăng nhập mới được; người đang dùng không bị ngắt ngay |

Tránh khởi động lại `bizone-realtime` và Redis trong giờ bán hàng cao điểm.

## 3. Giám sát

### 3.1 Điểm kiểm tra

| URL | Khoẻ | Xấu |
|---|---|---|
| `BizOne /api/health` | 200 `ok` | 503 — nêu tenant lỗi. Chỉ kiểm database |
| `BizOne :3002/health` | 200 | Không trả lời |
| `Payment Hub /api/v1/health` | 200 `ok` hoặc `degraded` | 503 `down` |
| `Payment Hub /api/health/live` | 200 | Process treo |
| `Payment Hub :4001/health` | 200 | 503 — mất Redis |
| `Keycloak :9000/health/ready` (trong container) | `UP` | |
| Storefront `/` | 200 | |

Chi tiết từng thành phần Payment Hub:

```bash
curl -s -H "X-Health-Token: $HEALTH_TOKEN" https://admin-payment.bizone.vn/api/v1/health
```

**Không có health cho worker BizOne.** Theo dõi bằng systemd, log và độ dài hàng đợi (§12).

### 3.2 Uptime monitor

Chạy `node dist/monitor.mjs` của Payment Hub trên **máy khác**, hoặc dịch vụ uptime bên ngoài. Theo dõi thêm `BizOne /api/health` và storefront bằng `MONITOR_TARGETS` / dịch vụ ngoài. Báo cáo uptime: `node dist/monitor.mjs report`.

### 3.3 Cần cảnh báo

| Dấu hiệu | Ngưỡng gợi ý | Mức |
|---|---|---|
| `/api/v1/health` = `down` hoặc không trả lời | 2 lần liên tiếp | Khẩn |
| BizOne `/api/health` 503 | 2 lần liên tiếp | Khẩn |
| `degraded` kéo dài | 10 phút | Cao |
| Process worker / realtime dừng | 1 phút | Cao |
| Backup cũ hơn 26 giờ hoặc restore test thất bại | ngay | Cao |
| Hàng đợi `webhook-delivery` chờ | > 5.000 | Cao |
| Đĩa DB / backup | > 80 % | Trung bình |
| Kết nối MariaDB | > 80 % `max_connections` | Trung bình |
| Chứng chỉ TLS | < 20 ngày | Trung bình |
| Đối soát có chênh lệch | ≥ 1 | Nghiệp vụ |
| `sync_failed` ở BizOne | mọi lần | Nghiệp vụ |

Payment Hub gửi sẵn email theo sự kiện (Thông báo → Cấu hình). Sentry (`SENTRY_DSN`) nhận lỗi server; BizOne **chưa** tích hợp Sentry.

### 3.4 Log

Mọi process ghi log ra stdout/stderr → journald (`journalctl -u bizone-web -f`). Nên đẩy về hệ thống log tập trung, giữ ≥ 90 ngày. Log không chứa secret; nhật ký nghiệp vụ nằm trong DB (Audit Log).

| Tiền tố log | Ý nghĩa |
|---|---|
| `[worker] consuming / listening on queue` | Worker đã sẵn sàng |
| `[pos-ws]` | Realtime BizOne |
| `[realtime]` | Realtime Payment Hub |
| `[payhub-webhook]` | BizOne nhận webhook |
| `[connector-health]` | Sức khoẻ đối tác |
| `[degraded]` | Đang chạy thiếu Redis |
| `[apiAuth]` | Lỗi xác thực merchant |

## 4. Công việc định kỳ

### 4.1 Hằng ngày

- [ ] Health hai hệ thống; không có `degraded` chưa rõ lý do
- [ ] `backup_runs` có dòng `backup` và `verify` thành công trong đêm
- [ ] Đối soát 00:00 đã chạy; xử lý dòng lệch
- [ ] Hoàn tiền `Processing` quá 24 giờ (Payment Hub → Giao dịch)
- [ ] Nhật ký giao dịch `duplicate_payment`, `late_payment` (§12) — tiền đã thu mà hệ thống không tự xử lý
- [ ] Webhook thất bại hết lượt (Webhook → Lịch sử)
- [ ] BizOne: thông báo đồng bộ lỗi, đơn website "cần hoàn tiền"
- [ ] Nhập sao kê VietQR để phát hiện tiền đã về mà giao dịch chưa xác nhận

### 4.2 Hằng tuần

- [ ] Dung lượng đĩa, tăng trưởng DB, số kết nối
- [ ] Tài khoản bị khoá, đăng nhập bất thường (Keycloak → Events, cần bật lưu event)
- [ ] Audit Log của hai hệ thống: thao tác nhạy cảm (hoàn tiền, sửa đối tác, đổi quyền)
- [ ] Tra soát mở quá 3 ngày

### 4.3 Hằng tháng

- [ ] `monitor.mjs report`: uptime so với ngân sách
- [ ] `npm audit --omit=dev` ba ứng dụng; cập nhật bản vá OS, MariaDB, Redis, Keycloak
- [ ] Rà người dùng và vai trò, thu hồi API key không dùng
- [ ] BizOne: kiểm job chốt hoa hồng 00:30 ngày 1 đã chạy

### 4.4 Hằng quý

- [ ] Diễn tập khôi phục từ bản off-site (DR-Runbook §6.2) cho **cả** `paymentdb`, `bizonedb`, `keycloakdb`
- [ ] Xoay secret ([Security-Guide.md](Security-Guide.md) §5)
- [ ] Rà [Known-Issues.md](Known-Issues.md)

## 5. Sao lưu

### 5.1 Cần sao lưu gì

| Dữ liệu | Cách | Tự động sẵn có |
|---|---|---|
| `paymentdb` + chứng từ | `scripts/backup.sh` của Payment Hub | Có (compose `backup` hoặc cron) |
| `bizonedb` và **từng** DB tenant | Cùng script, tham số riêng | **Không — phải tự đặt lịch** |
| `keycloakdb` | Cùng script | **Không — phải tự đặt lịch** |
| Tệp env, khoá mã hoá, khoá TLS | Secret manager | Không nằm trong backup |
| Redis | Không sao lưu | — |

### 5.2 Payment Hub

```bash
cd /srv/bizone/source/payment-hub && bash scripts/backup.sh --env-file .env.local && bash scripts/backup-verify.sh --env-file .env.local latest
```

Máy chạy cần `mariadb-client`, `openssl` và đã `npm run build:jobs` (nén tệp chứng từ).

### 5.3 BizOne và Keycloak

Script Payment Hub dùng được cho DB khác khi tắt phần tệp và phần ghi `backup_runs`. Đã thử ngày 30/11/2026 với `bizonedb`: sao lưu, khôi phục và restore test đều đạt (85 bảng, 11 migration).

```bash
cd /srv/bizone/source/payment-hub
export BACKUP_FILES=false BACKUP_RECORD=false BACKUP_ENCRYPTION_KEY_FILE=/etc/bizone/backup.key
DATABASE_URL='mysql://<user>:<mk>@<db-host>:3306/bizonedb' bash scripts/backup.sh --dir /backup/bizonedb
```

```bash
DATABASE_URL='mysql://<user>:<mk>@<db-host>:3306/keycloakdb' bash scripts/backup.sh --dir /backup/keycloakdb
```

Lưu ý:

- Dùng **thư mục riêng cho mỗi DB**: tên bộ luôn bắt đầu `payhub-` và việc xoá bộ cũ tính theo thư mục.
- Không truyền `--env-file .env.local` của Payment Hub ở đây, nếu không sẽ sao lưu nhầm DB.
- Restore test: `BACKUP_DIR=/backup/bizonedb BACKUP_VERIFY_DB=bizonedb_restore_check bash scripts/backup-verify.sh latest`. Tên `BACKUP_VERIFY_DB` phải là DB tạm: script **xoá** DB đó.

### 5.4 Lịch gợi ý (cron)

```
30 1 * * *  backup paymentdb  + verify
50 1 * * *  backup bizonedb   + verify
10 2 * * *  backup keycloakdb
```

Đặt `BACKUP_ENCRYPTION_KEY_FILE` và `BACKUP_UPLOAD_CMD` (bản off-site ở vùng khác). Khoá mã hoá giữ ngoài máy backup.

## 6. Khôi phục

> Luôn khôi phục vào **database mới**, kiểm tra, rồi mới chuyển ứng dụng sang. Không dùng `--force` trên DB đang chạy.

### 6.1 Payment Hub

Làm theo [DR-Runbook-PaymentHub.md](DR-Runbook-PaymentHub.md) §4. Sau khôi phục **bắt buộc** đối soát mọi đối tác từ thời điểm backup.

### 6.2 BizOne

1. Dừng ghi: `systemctl stop bizone-web bizone-worker bizone-realtime storefront`.
2. Khôi phục:

   ```bash
   cd /srv/bizone/source/payment-hub
   DATABASE_URL='mysql://<user>:<mk>@<db-host>:3306/bizonedb' BACKUP_RECORD=false BACKUP_DIR=/backup/bizonedb \
     bash scripts/restore.sh /backup/bizonedb/<bộ> --target-db bizonedb_new
   ```

3. Kiểm số hoá đơn mới nhất, tồn kho, số dư quỹ.
4. Cấp quyền `bizone_app` trên `bizonedb_new`; đổi `TENANT_DATABASES="tenant_demo=bizonedb_new"`.
5. Nếu mã mới hơn backup: `npm run db:migrate` với user migrate.
6. Xoá cache và giỏ cũ của BizOne trong Redis (dùng Redis riêng: `FLUSHDB` đúng index). Hàng đợi và lịch tự đăng ký lại khi worker khởi động.
7. Khởi động lại 3 process, kiểm §3.1.
8. Nghiệp vụ: đối chiếu hoá đơn POS và đơn sàn sau thời điểm backup; đồng bộ lại kênh; kiểm quỹ; kiểm kê mặt hàng bán nhiều.

### 6.3 Keycloak

Dừng Keycloak → khôi phục `keycloakdb` → khởi động. Người dùng tạo sau backup phải tạo lại.

### 6.4 Mất Redis

Không cần khôi phục: khởi động Redis trống, rồi khởi động lại worker và realtime của hai hệ thống. Mất: giỏ / đơn chờ POS đang mở, phiên khách website, phiên đăng xuất đã thu hồi (token cũ dùng được tới khi hết hạn), khoá idempotency. Webhook được gửi lại từ outbox.

## 7. Bảo trì dữ liệu

| Dữ liệu | Giữ | Cơ chế |
|---|---|---|
| Payment Hub `audit_logs` | ≥ 90 ngày | Worker 02:15; DB cấm xoá sớm |
| Payment Hub giao dịch | 24 tháng ở bảng chính rồi sang lưu trữ | Worker 02:45 |
| Payment Hub thông báo | 30 ngày | Worker |
| BizOne thông báo, lịch sử gửi | 30 ngày | Worker 02:15 |
| BizOne `audit_logs`, hoá đơn, đơn | Không tự xoá | — |
| Backup | 30 ngày | Sau mỗi lần backup |

Sửa dữ liệu trực tiếp bằng SQL: chỉ khi có phê duyệt, backup trước, ghi biên bản. Không sửa các cột số dư (`cash_funds.balance`, tồn kho, điểm, công nợ) vì chúng phải khớp sổ biến động. Nhớ tự đặt `updated_at`.

Dọn cache BizOne: cache tự hết hạn (20 giây – 6 giờ). Không chạy `FLUSHALL` trong giờ bán hàng.

## 8. Mở rộng tải

| Nút thắt | Cách |
|---|---|
| Payment Hub API | Thêm instance web sau load balancer (không trạng thái) |
| Webhook tồn | Thêm worker, hoặc tách `WORKER_QUEUES=webhook` |
| Redis | `REDIS_CLUSTER_NODES` — xả hàng đợi trước; chưa thử failover (PROGRESS #177) |
| BizOne web | Thêm instance |
| BizOne realtime | Giữ 1 instance |
| DB | Tăng CPU/RAM, replica; rà `slow_query_log` |

Đo tải: `source/payment-hub/scripts/load-test.ts`, `source/bizone/scripts/perf/README.md` — chỉ chạy trên DB riêng.

## 9. Xử lý sự cố

### 9.1 Bán hàng (BizOne)

| Hiện tượng | Kiểm tra | Xử lý |
|---|---|---|
| Không đăng nhập được | Keycloak sống? redirect URI? đồng hồ máy lệch? | Khởi động Keycloak; sửa client; đồng bộ NTP |
| "Tài khoản bị khoá" sau 5 lần sai | Keycloak → Users | Chờ 15 phút hoặc mở khoá |
| Mọi màn hình lỗi 403 | `tenant_id`, `TENANT_DATABASES` | Sửa thuộc tính / env, đăng nhập lại |
| Màn hình khách không cập nhật | `:3002/health`, `/ws/` ở proxy, CSP | Khởi động `bizone-realtime`; sửa proxy |
| QR / thẻ báo cổng không khả dụng | Payment Hub health, đối tác *Active*?, circuit? | Payment Hub → Connector, Đối tác; tạm nhận tiền mặt |
| Khách đã trả QR mà POS chưa báo | Payment Hub → Giao dịch; log webhook; `PAYHUB_WEBHOOK_SECRET` | POS tự hỏi lại. VietQR: kiểm sao kê |
| Xuất báo cáo treo | `bizone-worker` | Khởi động worker, xuất lại (tệp giữ 30 phút) |
| Không có email / SMS / push | Thông báo → Lịch sử gửi; `SMTP_HOST`, `SMS_PROVIDER` | Cấu hình nhà cung cấp; provider `log` = chưa gửi thật |
| Tồn trên sàn sai | Omni → Lịch sử đồng bộ; "cần kết nối lại"? | Kết nối lại shop; worker chạy? |
| Không nhận đơn sàn | Push URL, worker, token | Quét 2 phút/lần sẽ bù; kiểm lỗi SKU không khớp |
| Website báo lỗi kết nối | `BIZONE_API_URL`, store key, 429 | Tạo lại key, cập nhật `STORE_KEYS` |
| Không đóng / mở được ca | Ca cũ còn mở? | Chủ ca đăng nhập và khoá ca. Giao diện chưa cho quản lý khoá ca của người khác (K-14, [Known-Issues.md](Known-Issues.md)) |

### 9.2 Payment Hub

| Hiện tượng | Kiểm tra | Xử lý |
|---|---|---|
| Health `down` | MariaDB | Khôi phục DB; API trả 503 + `Retry-After` nên merchant tự thử lại |
| `redis` degraded | Redis | Tạo giao dịch vẫn chạy; **hoàn tiền tạm dừng (503)** — sửa Redis |
| `workers` degraded | Worker | Khởi động; webhook gửi bù |
| `connectors` degraded | Connector → sức khoẻ; mạng ra ngoài | Liên hệ đối tác; định tuyến tự bỏ qua sau 3 lần lỗi |
| `backup` degraded | `backup_runs`, log container `backup` | Chạy lại tay |
| `queues` degraded | Endpoint merchant chậm / chết | Tăng worker; tắt endpoint hỏng; báo merchant |
| Merchant báo 401 | Đồng hồ lệch > 5 phút, chuỗi ký sai, key bị thu hồi | Hướng dẫn theo [Merchant-Integration-Guide.md](Merchant-Integration-Guide.md) |
| Merchant báo 429 | Vượt `rate_limit`, hoặc bị khoá do sai chữ ký 5 lần | Chờ 15 phút; tăng hạn mức |
| Giao dịch treo `Pending` | IPN tới chưa (Giao dịch → nhật ký, dữ liệu thô) | MoMo / ZaloPay tự hỏi lại mỗi phút; VNPay chờ IPN / đối soát; VietQR đối chiếu sao kê |
| Đối tác thu tiền nhưng Hub ghi `Expired`/`Failed` | Đối soát → `Unmatched_Partner`; nhật ký `late_payment` | Không có nút chuyển trạng thái: hoàn tiền phía đối tác hoặc xử lý ngoài hệ thống, ghi chú dòng đối soát |
| Hoàn tiền `Processing` lâu | Chi tiết giao dịch | ZaloPay tự hỏi lại; VNPay / MoMo: kiểm với đối tác rồi **xác nhận thủ công** |
| Webhook thất bại hết lượt | Webhook → Lịch sử | Sửa endpoint rồi **Gửi lại** |
| Dashboard không chạy trực tiếp | `:4001/health`, `/ws` ở proxy | Trang tự tải lại 15 giây |
| Không cài được plugin | `CONNECTOR_TRUSTED_KEYS`, version phải lớn hơn | Xem Connector-Plugin-Guide |

**Nguyên tắc tiền:** câu trả lời mơ hồ của đối tác không bao giờ được coi là thất bại. Không hoàn tiền lần hai khi lần đầu còn `Processing`.

### 9.3 Hạ tầng

| Hiện tượng | Xử lý |
|---|---|
| MariaDB `Too many connections` | Giảm pool hoặc tăng `max_connections`; tìm truy vấn treo (`SHOW PROCESSLIST`) |
| Đĩa đầy | Xoá log hệ thống, bộ backup đã có bản off-site; **không** xoá tệp trong thư mục dữ liệu MariaDB |
| Redis đầy bộ nhớ | Tăng `maxmemory`; tìm khoá lớn; không đổi sang chính sách tự xoá |
| Chứng chỉ TLS hết hạn | Gia hạn, reload Nginx; HSTS khiến trình duyệt không cho bỏ qua |
| Lệch giờ máy | NTP — lệch > 5 phút làm hỏng mọi chữ ký HMAC |

## 10. Quy trình sự cố và phân cấp

| Mức | Định nghĩa | Phản hồi | Xử lý (mục tiêu đề xuất) |
|---|---|---|---|
| S1 | Không bán được hàng / không thanh toán được / nghi lộ dữ liệu | 15 phút | 1 giờ |
| S2 | Một chức năng chính hỏng, có cách tạm | 1 giờ | 8 giờ |
| S3 | Lỗi nhỏ | 1 ngày | Bản phát hành sau |

Các bước: ghi nhận → khoanh vùng (health, log, thay đổi gần nhất) → biện pháp tạm → sửa → kiểm chứng → thông báo → biên bản trong 3 ngày với S1/S2.

Danh bạ trực (đơn vị tiếp nhận điền):

| Vai trò | Họ tên | Điện thoại | Email |
|---|---|---|---|
| Trực chính | | | |
| Trực phụ | | | |
| DBA | | | |
| Phụ trách an ninh | | | |
| Đầu mối VNPay / MoMo / ZaloPay / ngân hàng | | | |

## 11. Triển khai phiên bản mới

Theo [Installation-Guide.md](Installation-Guide.md) §16. Bảng kiểm:

- [ ] CI xanh, đã thử trên staging
- [ ] Đã backup và restore test
- [ ] Danh sách migration + biến env mới
- [ ] Chọn khung giờ thấp điểm (tránh 00:00–03:00 vì có đối soát, backup, lưu trữ)
- [ ] Phương án quay lui
- [ ] Sau triển khai: health, đăng nhập, 1 đơn POS, 1 giao dịch, 1 webhook

## 12. Lệnh tra cứu nhanh

Trạng thái dịch vụ:

```bash
systemctl status 'bizone-*' 'payhub-*' storefront --no-pager
```

Độ dài hàng đợi (BullMQ, Redis đơn; tên hàng đợi BizOne: `bizone-inventory`, `bizone-commission`, `bizone-report-export`, `bizone-notification`, `bizone-omni`, `bizone-omni-sync`):

```bash
redis-cli -u "$REDIS_URL" LLEN bull:webhook-delivery:wait
```

```bash
redis-cli -u "$REDIS_URL" ZCARD bull:webhook-delivery:failed
```

Backup gần nhất:

```sql
SELECT kind, status, started_at, finished_at FROM paymentdb.backup_runs ORDER BY id DESC LIMIT 5;
```

Giao dịch theo trạng thái trong 24 giờ:

```sql
SELECT status, COUNT(*), SUM(amount) FROM paymentdb.transactions
WHERE created_at > UTC_TIMESTAMP() - INTERVAL 1 DAY GROUP BY status;
```

Hoàn tiền đang treo:

```sql
SELECT refund_code, transaction_id, amount, created_at FROM paymentdb.refunds
WHERE status = 'Processing' AND created_at < UTC_TIMESTAMP() - INTERVAL 1 DAY;
```

Tiền về trùng hoặc muộn trong 24 giờ:

```sql
SELECT transaction_id, event, description, created_at FROM paymentdb.transaction_logs
WHERE event IN ('duplicate_payment','late_payment') AND created_at > UTC_TIMESTAMP() - INTERVAL 1 DAY;
```

Webhook chưa được xác nhận:

```sql
SELECT COUNT(*) FROM paymentdb.transactions WHERE notify_webhook = 1;
```

Bộ trigger chỉ-thêm còn đủ (phải là 8):

```sql
SELECT COUNT(*) FROM information_schema.triggers WHERE trigger_schema = 'paymentdb';
```

Lỗi đồng bộ sàn gần đây:

```sql
SELECT * FROM bizonedb.sync_logs WHERE status = 'failed' ORDER BY id DESC LIMIT 20;
```
