# Tài liệu hướng dẫn cài đặt hệ thống — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Kỹ sư hệ thống / DevOps thực hiện cài đặt |
| **Phạm vi** | BizOne (`source/bizone`), Payment Hub (`source/payment-hub`), website bán hàng (`source/storefront`), Keycloak, MariaDB, Redis, MinIO/S3 |
| **Liên quan** | [Configuration-Guide.md](Configuration-Guide.md) (biến môi trường) · [Operations-Guide.md](Operations-Guide.md) (vận hành) · [Security-Guide.md](Security-Guide.md) (bảo mật) · [Known-Issues.md](Known-Issues.md) |

> **Cách kiểm chứng.** Các bước tạo DB, migration, seed, build production và khởi động process (§5–§8) đã được chạy thật ngày 30/11/2026 trên MariaDB 10.11 và Redis 7 trống, Node.js 24.12, máy macOS. Phần Nginx, systemd và Keycloak production (§4.2, §9, §10) là cấu hình mẫu viết theo mã nguồn, **chưa chạy trên máy chủ thật**. Thử trên staging trước khi dùng.

---

## Mục lục

1. [Các thành phần phải cài](#1-các-thành-phần-phải-cài)
2. [Yêu cầu hệ thống](#2-yêu-cầu-hệ-thống)
3. [Cài hạ tầng: MariaDB, Redis, MinIO](#3-cài-hạ-tầng-mariadb-redis-minio)
4. [Cài Keycloak](#4-cài-keycloak)
5. [Lấy mã nguồn và tạo cơ sở dữ liệu](#5-lấy-mã-nguồn-và-tạo-cơ-sở-dữ-liệu)
6. [Cài Payment Hub](#6-cài-payment-hub)
7. [Cài BizOne](#7-cài-bizone)
8. [Cài website bán hàng](#8-cài-website-bán-hàng)
9. [Chạy nền bằng systemd](#9-chạy-nền-bằng-systemd)
10. [Reverse proxy và TLS](#10-reverse-proxy-và-tls)
11. [Kết nối các hệ thống với nhau](#11-kết-nối-các-hệ-thống-với-nhau)
12. [Kiểm tra sau cài đặt](#12-kiểm-tra-sau-cài-đặt)
13. [Cài bằng Docker Compose](#13-cài-bằng-docker-compose)
14. [Cài môi trường phát triển](#14-cài-môi-trường-phát-triển)
15. [Thêm tenant mới](#15-thêm-tenant-mới)
16. [Nâng cấp phiên bản](#16-nâng-cấp-phiên-bản)
17. [Lỗi thường gặp khi cài](#17-lỗi-thường-gặp-khi-cài)

---

## 1. Các thành phần phải cài

| Thành phần | Process | Cổng | Bắt buộc |
|---|---|---|---|
| BizOne web + API | `node .next/standalone/server.js` | 3000 | Có |
| BizOne realtime (POS 2 màn hình, chuông thông báo) | `node dist/pos.mjs` | 3002 | Có |
| BizOne worker (hàng đợi, lịch, email/SMS/push, đồng bộ sàn) | `node dist/worker.mjs` | — | Có |
| Payment Hub web + API | `node .next/standalone/server.js` | 4000 | Có |
| Payment Hub realtime | `node dist/server.mjs` | 4001 | Có |
| Payment Hub worker | `node dist/worker.mjs` | — | Có (nên ≥ 2) |
| Payment Hub uptime monitor | `node dist/monitor.mjs` | 4002 | Nên có, chạy ở **máy khác** |
| Website bán hàng | `node .next/standalone/server.js` | 3100 | Khi dùng kênh Website |
| Keycloak 26.8.1 | container | 8080 (quản lý: 9000 trong container) | Có |
| MariaDB 10.11 LTS | — | 3306 | Có |
| Redis 7+ | — | 6379 | Có |
| MinIO hoặc S3 | — | 9000 / 9001 | Nên có (chứng từ tra soát của Payment Hub) |

Cách cài được khuyến nghị cho production là **build trên máy rồi chạy bằng systemd** (§5–§10). Docker Compose đi kèm mã nguồn phù hợp cho dev / thử nghiệm; §13 nêu các phần còn thiếu nếu muốn dùng cho production.

## 2. Yêu cầu hệ thống

### 2.1 Phần mềm

| Phần mềm | Phiên bản |
|---|---|
| Node.js | 24 LTS (CI và Dockerfile đều dùng 24) |
| MariaDB | 10.11 LTS, `utf8mb4` / `utf8mb4_unicode_ci` |
| Redis | 7 trở lên, có mật khẩu |
| Docker + Compose v2 | để chạy Keycloak (và các stack ở §13) |
| Công cụ | `git`, `openssl`, `bash`; `mariadb-client` trên máy chạy backup |
| Hệ điều hành | Linux x86_64 / arm64 cho máy chủ; macOS dùng được cho dev |

### 2.2 Cấu hình máy — điểm khởi đầu

Đây là ước lượng để bắt đầu, chưa được đo trên hạ tầng thật. Số đo tham chiếu duy nhất: Payment Hub 2 instance, 500 request đồng thời, P95 0,78–0,96 s trên một máy 8 nhân chạy chung DB (PROGRESS #175).

| Máy | vCPU / RAM / đĩa |
|---|---|
| Ứng dụng BizOne + storefront | 4 / 8 GB / 40 GB |
| Ứng dụng Payment Hub (≥ 2 máy khi cần sẵn sàng cao) | 4 / 8 GB / 40 GB |
| MariaDB | 4 / 16 GB / SSD 200 GB |
| Redis + Keycloak | 2 / 4 GB / 40 GB |
| Monitor (máy / vùng khác) | 1 / 1 GB |

### 2.3 Tên miền

Mã nguồn và realm mẫu khai sẵn các tên miền dưới đây; thay bằng tên miền của đơn vị tiếp nhận nếu khác.

| Tên miền | Trỏ tới |
|---|---|
| `app.bizone.vn` | BizOne web (3000) + WebSocket (3002) |
| `admin-payment.bizone.vn` | Payment Hub (4000) + WebSocket (4001) |
| `*.bizone.vn` | Website bán hàng (3100) |
| `sso.bizone.vn` (tuỳ chọn) | Keycloak (8080) |

> `app`, `admin-payment`, `sso` nằm trong vùng wildcard `*.bizone.vn`: khai tên cụ thể trước wildcard trên reverse proxy và không tạo cửa hàng trùng các tên này.

### 2.4 Kết nối mạng cần mở

| Từ | Tới | Mục đích |
|---|---|---|
| Internet | 443 của reverse proxy | Người dùng, merchant, IPN của đối tác thanh toán, push của sàn TMĐT |
| BizOne, Payment Hub | Keycloak | Kiểm token (JWKS), quản lý tài khoản nhân viên |
| Keycloak | BizOne, Payment Hub (`/api/auth/backchannel-logout`) | Đăng xuất từ phía Keycloak |
| BizOne | Payment Hub 443 | Tạo giao dịch |
| Payment Hub | BizOne 443 | Webhook — phải là địa chỉ **công khai**; địa chỉ nội bộ bị chặn (chống SSRF) |
| Payment Hub | API VNPay / MoMo / ZaloPay, `api.vietqr.io` | Thanh toán, danh sách ngân hàng |
| BizOne | API Shopee / Lazada / TikTok / Facebook, SMTP, cổng SMS, dịch vụ push | Omni Channel, thông báo |
| Payment Hub | SMTP, Sentry, PagerDuty | Cảnh báo |

MariaDB, Redis, MinIO và cổng quản trị Keycloak **không** mở ra Internet.

## 3. Cài hạ tầng: MariaDB, Redis, MinIO

### 3.1 MariaDB

Đặt trong `my.cnf`:

```ini
[mysqld]
character-set-server = utf8mb4
collation-server     = utf8mb4_unicode_ci
max_connections      = 300
```

Chọn `max_connections` lớn hơn tổng pool: Payment Hub mỗi process (app, worker, realtime) một pool `DB_POOL_SIZE` (10); BizOne mỗi process một pool 5 kết nối **cho mỗi tenant** (`DB_POOL_PER_TENANT`).

Tạo 3 database và user. Thay `<…>` bằng mật khẩu mạnh; nếu mật khẩu có ký tự đặc biệt thì phải URL-encode khi đưa vào `DATABASE_URL`.

```sql
CREATE DATABASE bizonedb   CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE paymentdb  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE keycloakdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Keycloak
CREATE USER 'keycloak'@'%' IDENTIFIED BY '<…>';
GRANT ALL PRIVILEGES ON keycloakdb.* TO 'keycloak'@'%';

-- User chạy migration (chỉ dùng khi cài / nâng cấp)
CREATE USER 'bizone_migrate'@'%' IDENTIFIED BY '<…>';
GRANT ALL PRIVILEGES ON bizonedb.*  TO 'bizone_migrate'@'%';
GRANT ALL PRIVILEGES ON paymentdb.* TO 'bizone_migrate'@'%';

-- User ứng dụng (quyền tối thiểu)
CREATE USER 'bizone_app'@'%' IDENTIFIED BY '<…>';
GRANT SELECT, INSERT, UPDATE, DELETE ON bizonedb.* TO 'bizone_app'@'%';

CREATE USER 'payhub_app'@'%' IDENTIFIED BY '<…>';
GRANT SELECT, INSERT, UPDATE, DELETE ON paymentdb.* TO 'payhub_app'@'%';
```

Sau khi chạy migration Payment Hub (§5.3), cấp thêm quyền cho worker quản lý partition của bảng lưu trữ:

```sql
GRANT ALTER, CREATE, DROP ON paymentdb.transactions_archive TO 'payhub_app'@'%';
```

`payhub_app` **không được** có `TRIGGER`, `DROP`, `ALTER` trên các bảng khác: quy tắc chỉ-thêm của nhật ký nằm ở trigger DB, tài khoản có các quyền đó gỡ được trigger. Bộ quyền trên đã được thử: thao tác partition chạy được, `DROP TRIGGER` và `ALTER TABLE audit_logs` bị từ chối.

> Nếu bật binary log, user chạy migration cần quyền tạo trigger: đặt `log_bin_trust_function_creators = 1` hoặc cấp `SUPER` tạm thời.

### 3.2 Redis

```
requirepass <mật khẩu>
appendonly yes
maxmemory-policy noeviction
```

`noeviction` cần cho BullMQ (hàng đợi không được tự mất khoá). Payment Hub và BizOne nên dùng Redis riêng, hoặc tối thiểu khác database index (`redis://:…@host:6379/1`).

### 3.3 MinIO / S3

Payment Hub lưu chứng từ tra soát vào bucket `payment-hub` (tự tạo khi tải tệp đầu tiên, cần quyền tạo bucket). Nên bật versioning. Không có S3 thì Payment Hub lưu vào thư mục cục bộ — chỉ dùng được với **một** instance.

BizOne hiện không ghi tệp lên MinIO: ảnh sản phẩm là URL do người dùng nhập; các biến `MINIO_*` của BizOne chỉ dùng để cho phép tải ảnh từ host đó.

## 4. Cài Keycloak

### 4.1 Môi trường thử nghiệm

Tệp `docker-compose.keycloak.yml` ở gốc repo chạy Keycloak chế độ dev (HTTP). Mặc định dùng container MariaDB tên `mariadbtest` cùng mạng; MariaDB chạy trên máy thì đặt `KC_DB_HOST=host.docker.internal`.

```bash
docker compose --env-file .env.development -f docker-compose.keycloak.yml up -d
```

Biến bắt buộc trong tệp env: `KEYCLOAK_ADMIN_USERNAME`, `KEYCLOAK_ADMIN_PASSWORD`, `DB_PASSWORD` (và `DB_USER`, mặc định `root`), secret các client (`KEYCLOAK_CLIENT_SECRET`, `PAYHUB_KEYCLOAK_CLIENT_SECRET`, `BIZONE_PUBLIC_CLIENT_SECRET`, `SHOPEE_KEYCLOAK_CLIENT_SECRET`, `LAZADA_KEYCLOAK_CLIENT_SECRET`) và mật khẩu user dev (`DEV_*_PASSWORD`). Realm JSON chỉ chứa placeholder `${REALM_…}`, Keycloak thay bằng giá trị trên khi import lần đầu.

Realm (`bizone`, `payment-hub`, `partners`) được import từ `keycloak/realms/` khi **chưa tồn tại**. Sửa JSON sau đó không có tác dụng với realm đã có; phải sửa trong Admin Console.

Token endpoint trả `HTTPS required` ở môi trường dev: realm đặt `sslRequired: external`, và một số máy Docker Desktop chuyển request tới container với IP nguồn ngoài dải nội bộ (đã gặp `172.66.x.x`). Admin Console cũng bị chặn nên đổi bằng `kcadm` trong container — **chỉ ở máy dev**:

```bash
docker exec -it bizone-keycloak /opt/keycloak/bin/kcadm.sh config credentials --server http://localhost:8080 --realm master --user admin --config /tmp/kcadm
for r in master bizone payment-hub partners; do
  docker exec bizone-keycloak /opt/keycloak/bin/kcadm.sh update realms/$r -s sslRequired=NONE --config /tmp/kcadm
done
```

### 4.2 Production

Bản compose hiện tại **không dùng cho production** (`start-dev`, HTTP, hostname không kiểm). Các việc phải làm:

1. **Làm sạch realm trước khi import.** Sao chép `keycloak/realms/*.json`, rồi:
   - Xoá các user dev trong mảng `users` (`admin@bizone.vn`, `demo.*`, `payhub.*`). **Giữ lại** `service-account-bizone-api` cùng `clientRoles` của nó.
   - Đặt `secret` mới (biến `REALM_*_SECRET`) cho mọi client confidential: `bizone-api`, `payhub-api`, `bizone-public`, `shopee-connector`, `lazada-connector`. Ba client cuối không được luồng hiện tại dùng tới (sàn TMĐT kết nối trực tiếp) → đặt `"enabled": false` hoặc bỏ.
   - `bizone-frontend` / `payhub-admin-console`: chỉ giữ tên miền thật trong `redirectUris`, `webOrigins`; bỏ `localhost`.
   - Đổi `backchannel.logout.url` (đang trỏ `host.docker.internal`) thành `https://app.bizone.vn/api/auth/backchannel-logout` và `https://admin-payment.bizone.vn/api/auth/backchannel-logout`.
   - Khai `smtpServer` cho mỗi realm. Realm `bizone` bật **Quên mật khẩu** nhưng chưa có SMTP nên email sẽ không gửi được.
2. **Chạy chế độ production.** Ví dụ thay phần `command` và biến môi trường:

   ```yaml
   command: start --import-realm
   environment:
     KC_HOSTNAME: https://sso.bizone.vn
     KC_PROXY_HEADERS: xforwarded      # TLS kết thúc ở reverse proxy
     KC_HTTP_ENABLED: "true"
     KC_HEALTH_ENABLED: "true"
     KC_DB: mariadb
     KC_DB_URL: jdbc:mariadb://<db-host>:3306/keycloakdb?characterEncoding=UTF-8&useUnicode=true
     KC_DB_USERNAME: keycloak
     KC_DB_PASSWORD: <từ secret manager>
     KC_BOOTSTRAP_ADMIN_USERNAME: <…>
     KC_BOOTSTRAP_ADMIN_PASSWORD: <…>
   ```

3. Gắn thư mục `keycloak/themes` (giao diện đăng nhập `bizone`, `payment-hub`) vào `/opt/keycloak/themes`; thiếu thư mục này hai realm không hiển thị đúng trang đăng nhập. Chi tiết: `keycloak/themes/README.md`.
4. Sau lần đăng nhập đầu: tạo admin cá nhân có MFA, xoá tài khoản bootstrap, giới hạn `/admin` theo IP ở reverse proxy.

### 4.3 Tạo người quản trị đầu tiên

| Realm | Việc làm trong Admin Console |
|---|---|
| `bizone` | Users → Add user; đặt thuộc tính `tenant_id` = mã tenant (ví dụ `tenant_demo`); Role mapping → `bizone-admin`; Credentials → đặt mật khẩu tạm |
| `payment-hub` | Users → Add user; Role mapping → `payhub-admin` (toàn quyền) hoặc `payhub-viewer` (chỉ xem); thuộc tính `merchant_id` chỉ đặt khi tài khoản bị giới hạn một merchant |

Thiếu `tenant_id`, người dùng đăng nhập được nhưng không vào được dữ liệu. Nếu không thấy chỗ nhập thuộc tính trong Keycloak 26: Realm settings → User profile → khai thuộc tính `tenant_id`, `branch_ids` (realm `bizone`), `merchant_id` (realm `payment-hub`), hoặc bật *Unmanaged attributes*.

Nhân viên tiếp theo được tạo **trong BizOne** (màn hình Nhân viên), xem [Admin-Guide.md](Admin-Guide.md).

## 5. Lấy mã nguồn và tạo cơ sở dữ liệu

### 5.1 Mã nguồn

```bash
git clone git@github.com:nguyentrankhai/bizone-platform.git /srv/bizone
```

Repo không có `package.json` ở gốc: mỗi ứng dụng cài riêng trong `source/<app>` (hướng dẫn "npm install" ở gốc trong `README.md` là bản cũ).

```bash
cd /srv/bizone/source/bizone && npm ci
```

```bash
cd /srv/bizone/source/payment-hub && npm ci
```

```bash
cd /srv/bizone/source/storefront && npm ci
```

### 5.2 Migration hoạt động thế nào

`npm run db:migrate` gồm 2 bước, chạy lại bao nhiêu lần cũng được:

1. `prisma/rename-migrations.sql` — đổi tên migration cũ ghi trong `_prisma_migrations` (`2_x` → `0002_x`). Database trống hoặc đã đổi tên thì không làm gì. Không đụng bảng nghiệp vụ.
2. `prisma migrate deploy` — áp migration còn thiếu.

> **Luôn dùng `npm run db:migrate`, không gọi thẳng `npx prisma migrate deploy`.** Trước 30/11/2026 thư mục migration không đệm số 0 nên Prisma áp `10_…` trước `2_…` và cài mới bị lỗi ([Known-Issues.md](Known-Issues.md) H-01, đã sửa). Database triển khai từ trước còn giữ tên cũ: bỏ qua bước 1 thì Prisma coi mọi migration là chưa áp. Lỡ chạy thẳng thì lệnh dừng ở `0000_init` (BizOne) hoặc `0001_…` (Payment Hub) mà không đổi dữ liệu; chạy `npm run db:migrate` là xong.

### 5.3 Tạo schema trên DB trống

Chạy **một lần cho mỗi database**, trong `source/bizone` (`bizonedb`) hoặc `source/payment-hub` (`paymentdb`):

```bash
DATABASE_URL='mysql://bizone_migrate:<mật khẩu>@<db-host>:3306/<bizonedb|paymentdb>' npm run db:migrate
```

Không nạp tệp `migration.sql` bằng lệnh `mariadb < …`: trigger nhiều câu lệnh trong `0010_audit_log` sẽ lỗi cú pháp. Không dùng `prisma db push` cho production vì nó bỏ qua trigger và partition.

Kết quả đúng (`npx prisma migrate status` in `Database schema is up to date!`):

| Database | Số migration | Số bảng (gồm `_prisma_migrations`) | Trigger |
|---|---|---|---|
| `bizonedb` | 11 | 85 | 0 |
| `paymentdb` | 16 | 29 | 8 |

Database cài dở bằng bản mã cũ (dừng ở `10_perf_indexes` hoặc `15_refund_idempotency_outbox`): xoá database, tạo lại rồi chạy lệnh trên. **Chỉ làm vậy khi database chưa có dữ liệu.**

### 5.4 Tệp `database/*.sql`

`database/schema.sql`, `schema_paymenthub.sql` là bản thiết kế ban đầu, không đồng bộ với các migration sau này. Không dùng để cài đặt.

## 6. Cài Payment Hub

### 6.1 Tệp cấu hình

Tạo `source/payment-hub/.env.local` từ `.env.example`. Nhóm tối thiểu (giải thích từng biến ở [Configuration-Guide.md](Configuration-Guide.md)):

```ini
DATABASE_URL="mysql://payhub_app:<…>@<db-host>:3306/paymentdb"
REDIS_URL="redis://:<…>@<redis-host>:6379"
KEYCLOAK_URL=https://sso.bizone.vn
KEYCLOAK_REALM=payment-hub
APP_URL=https://admin-payment.bizone.vn
PARTNER_ENCRYPTION_KEY=<openssl rand -base64 32>
TRUST_PROXY=true
FORCE_HTTPS=true
WS_PORT=4001
# Nhúng vào mã trình duyệt lúc build — đổi thì phải build lại
NEXT_PUBLIC_APP_URL=https://admin-payment.bizone.vn
NEXT_PUBLIC_WS_URL=wss://admin-payment.bizone.vn/ws
NEXT_PUBLIC_KEYCLOAK_URL=https://sso.bizone.vn
NEXT_PUBLIC_KEYCLOAK_REALM=payment-hub
NEXT_PUBLIC_KEYCLOAK_CLIENT_ID=payhub-admin-console
```

> `PARTNER_ENCRYPTION_KEY` mã hoá khoá của đối tác thanh toán và API secret của merchant. **Lưu ngay vào secret manager.** Mất khoá này thì dữ liệu đó không giải mã được dù còn backup.

### 6.2 Schema, dữ liệu ban đầu

1. Chạy §5.3 cho `paymentdb`, rồi cấp quyền `transactions_archive` (§3.1).
2. Nạp dữ liệu ban đầu:

   ```bash
   npm run db:seed
   ```

   Seed tạo merchant `BIZONE`, 4 connector có sẵn, 1 dòng user `admin` nội bộ (không dùng để đăng nhập — đăng nhập qua Keycloak) và cấu hình đối tác cho những đối tác **có biến trong env**. Với production nên **bỏ trống** `VNPAY_*`, `VIETQR_*`, `MOMO_*`, `ZALOPAY_*` khi seed rồi tạo đối tác trên giao diện: seed đặt VNPay và VietQR là *Active* mà không qua bước test kết nối.

### 6.3 Build

```bash
npm run build && npm run build:jobs
```

```bash
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
```

### 6.4 Chạy thử

Mở 3 cửa sổ:

```bash
PORT=4000 HOSTNAME=127.0.0.1 node --env-file=.env.local .next/standalone/server.js
```

```bash
node --env-file=.env.local dist/worker.mjs
```

```bash
node --env-file=.env.local dist/server.mjs
```

Kiểm tra:

```bash
curl -s http://127.0.0.1:4000/api/v1/health
```

`status` là `ok`, hoặc `degraded` nếu mới chỉ có `connectors` là `degraded` (chưa cấu hình đối tác) — cả hai đều chấp nhận được ở bước này. `database`, `redis`, `workers`, `realtime` phải là `ok`.

### 6.5 Cấp API key cho BizOne

```bash
npm run apikey:create -- BIZONE "BizOne production"
```

Lệnh in `api_key` và `api_secret` **một lần duy nhất**. Dùng ở §7.1.

### 6.6 Connector plugin (tuỳ chọn)

Chỉ cần khi cài connector của bên thứ ba: thêm public key của nhà phát hành vào `CONNECTOR_TRUSTED_KEYS`. Xem [Connector-Plugin-Guide.md](Connector-Plugin-Guide.md).

## 7. Cài BizOne

### 7.1 Tệp cấu hình

Tạo `source/bizone/.env.local` từ `.env.example`. Nhóm tối thiểu:

```ini
# Host + tài khoản; tên database lấy theo từng tenant ở dòng dưới
DATABASE_URL="mysql://bizone_app:<…>@<db-host>:3306/bizonedb"
TENANT_DATABASES="tenant_demo=bizonedb"
REDIS_URL="redis://:<…>@<redis-host>:6379"
KEYCLOAK_URL=https://sso.bizone.vn
KEYCLOAK_REALM=bizone
KEYCLOAK_CLIENT_ID=bizone-api
KEYCLOAK_CLIENT_SECRET=<secret của client bizone-api>
APP_URL=https://app.bizone.vn
TRUST_PROXY=true
FORCE_HTTPS=true
POS_WS_PORT=3002
PAYHUB_API_URL=https://admin-payment.bizone.vn/api
PAYHUB_API_KEY=<§6.5>
PAYHUB_API_SECRET=<§6.5>
PAYHUB_WEBHOOK_SECRET=<§11.1>
OMNI_TOKEN_KEY=<openssl rand -base64 32>
STORE_OTP_DEV_ECHO=false
# Nhúng vào mã trình duyệt lúc build — đổi thì phải build lại
NEXT_PUBLIC_KEYCLOAK_URL=https://sso.bizone.vn
NEXT_PUBLIC_KEYCLOAK_REALM=bizone
NEXT_PUBLIC_KEYCLOAK_CLIENT_ID=bizone-frontend
NEXT_PUBLIC_POS_WS_URL=wss://app.bizone.vn
```

> Mã tenant trong `TENANT_DATABASES` phải trùng thuộc tính `tenant_id` của người dùng trong Keycloak. `OMNI_TOKEN_KEY` không được đổi sau khi đã có shop kết nối.

### 7.2 Schema, dữ liệu ban đầu

1. Chạy §5.3 cho `bizonedb`.
2. Seed:

   ```bash
   SEED_TENANT_ID=tenant_demo npm run db:seed
   ```

   Kết quả: 5 vai trò, 54 quyền, 3 nhóm khách, 9 loại phiếu kho, 22 khoá cấu hình, 11 danh mục thu chi, 8 danh mục sản phẩm, 3 mẫu thông báo, chi nhánh `CN01`, kho `KHO-CN01`, 1 quỹ. Chạy lại seed không tạo trùng.

### 7.3 Build và chạy thử

```bash
npm run build && npm run build:jobs
```

```bash
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
```

```bash
PORT=3000 HOSTNAME=127.0.0.1 node --env-file=.env.local .next/standalone/server.js
```

```bash
node --env-file=.env.local dist/worker.mjs
```

```bash
node --env-file=.env.local dist/pos.mjs
```

Chạy worker từ thư mục `source/bizone` (cần `node_modules/pdfmake` để xuất PDF).

Kiểm tra: `curl -s http://127.0.0.1:3000/api/health` → `status: ok`, mọi tenant `ok: true`; `curl -s http://127.0.0.1:3002/health` → `status: ok`; log worker có 6 dòng `consuming "bizone-…"`.

## 8. Cài website bán hàng

Website không có database; mọi dữ liệu lấy từ BizOne.

1. Trong BizOne: **Omni Channel → Website** → lưu cấu hình, tạo khoá kết nối (hiện một lần).
2. Tạo `source/storefront/.env.local`:

   ```ini
   BIZONE_API_URL=https://app.bizone.vn/api/store/v1
   STORE_KEYS="demo=bzs.tenant_demo.<…>"
   DEFAULT_STORE=demo
   STOREFRONT_URL=https://demo.bizone.vn
   STORE_ROOT_DOMAIN=bizone.vn
   PAYMENT_HUB_URL=https://admin-payment.bizone.vn
   FORCE_HTTPS=true
   TRUST_PROXY=true
   ```

3. Build và chạy:

   ```bash
   npm run build && cp -r .next/static .next/standalone/.next/
   ```

   ```bash
   PORT=3100 HOSTNAME=127.0.0.1 node --env-file=.env.local .next/standalone/server.js
   ```

   Nếu thư mục `public/` tồn tại thì chép thêm vào `.next/standalone/`.

"Địa chỉ website" khai trong BizOne phải trùng origin thật của cửa hàng, nếu không thanh toán online sẽ bị từ chối return URL. Thêm cửa hàng = thêm cặp `slug=key` vào `STORE_KEYS` (ngăn cách bằng dấu phẩy) và khởi động lại.

## 9. Chạy nền bằng systemd

Tạo user hệ thống `bizone`, đặt tệp env `chmod 600`. Mẫu unit cho BizOne web (`/etc/systemd/system/bizone-web.service`):

```ini
[Unit]
Description=BizOne web
After=network-online.target

[Service]
User=bizone
WorkingDirectory=/srv/bizone/source/bizone
Environment=NODE_ENV=production PORT=3000 HOSTNAME=127.0.0.1
ExecStart=/usr/bin/node --env-file=.env.local .next/standalone/server.js
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
```

Các unit còn lại giống hệt, đổi `WorkingDirectory`, `ExecStart` và cổng:

| Unit | WorkingDirectory | ExecStart (sau `node --env-file=.env.local`) | Biến |
|---|---|---|---|
| `bizone-worker` | `source/bizone` | `dist/worker.mjs` | — |
| `bizone-realtime` | `source/bizone` | `dist/pos.mjs` | — |
| `payhub-web` | `source/payment-hub` | `.next/standalone/server.js` | `PORT=4000` |
| `payhub-worker@` (chạy ≥ 2) | `source/payment-hub` | `dist/worker.mjs` | — |
| `payhub-realtime` | `source/payment-hub` | `dist/server.mjs` | — |
| `storefront` | `source/storefront` | `.next/standalone/server.js` | `PORT=3100` |
| `payhub-monitor` (máy khác) | `source/payment-hub` | `dist/monitor.mjs` | — |

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now bizone-web bizone-worker bizone-realtime
```

`bizone-worker` và `bizone-realtime` chỉ chạy **một** instance mỗi loại: giỏ POS được xử lý tuần tự trong bộ nhớ của process realtime (PROGRESS #13). Các process khác chạy nhiều instance được.

## 10. Reverse proxy và TLS

Yêu cầu bắt buộc với proxy:

- Ghi đè `X-Real-IP`, `X-Forwarded-Proto`, `X-Forwarded-Host`. Ứng dụng chỉ tin các header này khi `TRUST_PROXY=true`.
- Chuyển tiếp WebSocket (`Upgrade`).
- Tắt buffering cho SSE của BizOne (`/api/inventory/alerts`).
- Cho phép body 50 MB ở `/api/uploads/` của BizOne (import Excel).
- Cổng 3000, 3002, 3100, 4000, 4001 chỉ nghe nội bộ.

```nginx
map $http_upgrade $connection_upgrade { default upgrade; '' close; }

# Dùng chung: /etc/nginx/snippets/bizone-proxy.conf
#   proxy_http_version 1.1;
#   proxy_set_header Host              $host;
#   proxy_set_header X-Real-IP         $remote_addr;
#   proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
#   proxy_set_header X-Forwarded-Proto $scheme;
#   proxy_set_header X-Forwarded-Host  $host;
#   proxy_set_header Upgrade           $http_upgrade;
#   proxy_set_header Connection        $connection_upgrade;
#   proxy_read_timeout 120s;

server {                                    # BizOne
  listen 443 ssl; http2 on;
  server_name app.bizone.vn;
  ssl_certificate     /etc/ssl/bizone/fullchain.pem;
  ssl_certificate_key /etc/ssl/bizone/privkey.pem;
  client_max_body_size 12m;

  location /ws/ { include snippets/bizone-proxy.conf; proxy_read_timeout 3600s; proxy_pass http://127.0.0.1:3002; }
  location /api/uploads/ { client_max_body_size 55m; include snippets/bizone-proxy.conf; proxy_pass http://127.0.0.1:3000; }
  location /api/inventory/alerts { include snippets/bizone-proxy.conf; proxy_buffering off; proxy_read_timeout 3600s; proxy_pass http://127.0.0.1:3000; }
  location / { include snippets/bizone-proxy.conf; proxy_pass http://127.0.0.1:3000; }
}

server {                                    # Payment Hub
  listen 443 ssl; http2 on;
  server_name admin-payment.bizone.vn;
  ssl_certificate     /etc/ssl/bizone/fullchain.pem;
  ssl_certificate_key /etc/ssl/bizone/privkey.pem;
  client_max_body_size 12m;

  location = /ws { include snippets/bizone-proxy.conf; proxy_read_timeout 3600s; proxy_pass http://127.0.0.1:4001; }
  location / { include snippets/bizone-proxy.conf; proxy_pass http://127.0.0.1:4000; }
}

server {                                    # Website bán hàng
  listen 443 ssl; http2 on;
  server_name *.bizone.vn;
  ssl_certificate     /etc/ssl/bizone/fullchain.pem;   # chứng chỉ wildcard
  ssl_certificate_key /etc/ssl/bizone/privkey.pem;
  location / { include snippets/bizone-proxy.conf; proxy_pass http://127.0.0.1:3100; }
}
```

Nhiều instance Payment Hub: khai `upstream`, health check bằng `GET /api/v1/health` (503 = rút khỏi cụm).

## 11. Kết nối các hệ thống với nhau

### 11.1 Payment Hub → BizOne (webhook)

1. Đăng nhập Payment Hub Admin → **Webhook** → tạo endpoint cho merchant `BIZONE`, URL `https://app.bizone.vn/api/webhooks/payhub`, chọn các sự kiện `payment.success`, `payment.failed`, `payment.expired`, `refund.completed`.
2. Chép secret (hiện một lần) vào `PAYHUB_WEBHOOK_SECRET` của BizOne, khởi động lại BizOne web.
3. Bấm gửi thử (ping) — phải nhận HTTP 200.

### 11.2 Đối tác thanh toán → Payment Hub (IPN)

| Đối tác | URL khai / gửi kèm |
|---|---|
| VNPay | `https://admin-payment.bizone.vn/api/ipn/vnpay` (khai trên cổng VNPay) |
| MoMo | `https://admin-payment.bizone.vn/api/ipn/momo` (gửi kèm từng yêu cầu) |
| ZaloPay | `https://admin-payment.bizone.vn/api/ipn/zalopay` (gửi kèm từng đơn) |
| Plugin | `https://admin-payment.bizone.vn/api/ipn/plugin/{code}` |
| VietQR | Không có IPN — xác nhận qua nhập sao kê đối soát, xem [Known-Issues.md](Known-Issues.md) |

### 11.3 Sàn TMĐT → BizOne

| Sàn | OAuth callback | Push / webhook |
|---|---|---|
| Shopee | `https://app.bizone.vn/api/omni/oauth/shopee/callback` | `https://app.bizone.vn/api/webhooks/shopee` (đặt trùng `SHOPEE_PUSH_URL`) |
| Lazada | `…/api/omni/oauth/lazada/callback` | `…/api/webhooks/lazada` |
| TikTok Shop | `…/api/omni/oauth/tiktok/callback` | `…/api/webhooks/tiktok` |
| Facebook / Instagram | `…/api/omni/oauth/facebook/callback` | — |

## 12. Kiểm tra sau cài đặt

- [ ] `GET https://app.bizone.vn/api/health` → 200, `status: ok`
- [ ] `GET https://admin-payment.bizone.vn/api/v1/health` → 200, `database/redis/workers/realtime` = `ok`
- [ ] `http://…` chuyển hướng 308 sang `https://…`; response có `Strict-Transport-Security`
- [ ] Đăng nhập BizOne bằng `bizone-admin`: vào được Dashboard, Nhân viên
- [ ] Đăng nhập Payment Hub bằng `payhub-admin`: vào được Dashboard, Đối tác
- [ ] Đăng xuất rồi bấm Back không xem lại được dữ liệu
- [ ] POS: mở ca, bán một đơn tiền mặt, màn hình khách cập nhật theo (kiểm WebSocket 3002)
- [ ] Xuất một báo cáo Excel (kiểm worker BizOne)
- [ ] Tạo giao dịch VietQR từ POS; thấy trong Payment Hub → Giao dịch, dashboard cập nhật ngay (kiểm WebSocket 4001)
- [ ] Gửi ping webhook → 200
- [ ] Đặt thử một đơn trên website
- [ ] Chạy một lần backup + restore test ([Operations-Guide.md](Operations-Guide.md) §5)
- [ ] Không còn user dev trong Keycloak; mọi mật khẩu / secret mặc định đã đổi ([Security-Guide.md](Security-Guide.md) §8)

Nghiệm thu nghiệp vụ đầy đủ: [UAT-Checklist.md](UAT-Checklist.md).

## 13. Cài bằng Docker Compose

Dùng cho dev / thử nghiệm. Mật khẩu lấy từ tệp env, không có giá trị mặc định (`DB_PASSWORD`, `REDIS_PASSWORD`).

### 13.1 Payment Hub (`source/payment-hub`)

Service `migrate` chạy `npm run db:migrate` (§5.2) trước app, dùng được cho cả DB trống lẫn DB cũ:

```bash
docker compose --env-file ../../.env.development up -d --build
```

Seed từ máy chủ: `DATABASE_URL='mysql://root:<DB_PASSWORD>@127.0.0.1:3308/paymentdb' npm run db:seed`. Luôn kèm `--build` khi nâng cấp: image `migrate` cũ sẽ thiếu migration mới.

### 13.2 BizOne (`source/bizone`)

Compose chỉ có `app`, `db`, `cache`. Tạo schema từ máy chủ (cổng 3307) theo §5.3, seed, rồi `up -d --build`.

### 13.3 Phần còn thiếu nếu dùng Docker cho production

| Thiếu | Hệ quả | Cách bù |
|---|---|---|
| Image BizOne không có `dist/worker.mjs`, `dist/pos.mjs`; compose không có 2 service này | Không gửi thông báo, không xuất báo cáo, không đồng bộ sàn, không đồng bộ 2 màn hình POS | Chạy 2 process này bằng systemd (§9) |
| `.dockerignore` loại `.env*` và Dockerfile không khai `ARG NEXT_PUBLIC_*` | Image nhúng giá trị mặc định `localhost:8080`, `localhost:4000`; WebSocket dashboard Payment Hub trống → trình duyệt không đăng nhập được | Thêm `ARG`/`ENV NEXT_PUBLIC_…` trước `RUN npm run build` và truyền `--build-arg`, hoặc build ngoài Docker (§6, §7) |
| Không có Dockerfile cho storefront | — | Chạy bằng systemd |
| Keycloak compose ở chế độ dev | Không an toàn | §4.2 |

## 14. Cài môi trường phát triển

Yêu cầu MariaDB, Redis, Keycloak chạy ở máy (cổng 3306, 6379, 8080). Thông số dev: `.env.example` ở gốc repo và trong từng app — tự đặt giá trị, chép thành `.env.development` / `.env.local`.

| Ứng dụng | Lệnh (mỗi lệnh một cửa sổ) |
|---|---|
| BizOne | `npm run dev` · `npm run dev:worker` · `npm run dev:realtime` |
| Payment Hub | `npm run dev` · `npm run dev:worker` · `npm run dev:realtime` |
| Storefront | `npm run dev` |

Dev của Payment Hub cần `WEBHOOK_ALLOW_PRIVATE_NETWORKS=true` để gửi webhook tới `localhost`; **không đặt ở production**. Chi tiết: [Developer-Guide.md](Developer-Guide.md).

## 15. Thêm tenant mới

Mỗi tenant một database; hiện làm thủ công (PROGRESS #20).

1. `CREATE DATABASE bizone_<tenant> …;` và cấp quyền cho `bizone_app`, `bizone_migrate`.
2. Chạy §5.3 với `DATABASE_URL` trỏ database mới.
3. Thêm vào `TENANT_DATABASES`: `"tenant_demo=bizonedb,<tenant>=bizone_<tenant>"` (mã tenant: chữ, số, `_`, `-`; tên DB: chữ, số, `_`).
4. `SEED_TENANT_ID=<tenant> npm run db:seed`
5. Khởi động lại cả 3 process BizOne.
6. Keycloak: tạo người dùng `bizone-admin` với `tenant_id=<tenant>`.
7. Website: tạo khoá trong BizOne của tenant đó, thêm vào `STORE_KEYS`.

Giới hạn: mọi tenant dùng **chung một merchant** Payment Hub (PROGRESS #30).

## 16. Nâng cấp phiên bản

1. Đọc ghi chú thay đổi, danh sách migration mới, biến env mới.
2. Backup cả `bizonedb` và `paymentdb`; xác nhận restore test đạt.
3. `git pull`, `npm ci` trong từng app.
4. `DATABASE_URL=<user migrate> npm run db:migrate` cho từng database, kể cả từng tenant BizOne (không gọi thẳng `npx prisma migrate deploy`, §5.2).
5. `npm run build && npm run build:jobs`, chép `public` và `static` (§6.3).
6. Khởi động lại lần lượt: worker → realtime → web. Nhiều instance thì rút từng instance khỏi cân bằng tải.
7. Làm lại các mục chính của §12.

Nâng lên migration `0015_refund_idempotency_outbox` của Payment Hub: migration đặt lại cờ outbox của dòng webhook cũ hơn 2 ngày. Dừng worker Payment Hub trong lúc chạy.

**Quay lui:** quay về commit cũ và build lại. Prisma không có migration lùi; nếu migration mới không tương thích phải khôi phục từ backup bước 2. Quay về commit dùng tên migration cũ (không đệm số 0) thì trả lại tên trước khi chạy migration của bản đó (kể cả service compose `migrate`):

```sql
UPDATE _prisma_migrations SET migration_name = REGEXP_REPLACE(migration_name, '^0{1,3}(?=[0-9])', '')
WHERE migration_name REGEXP '^0[0-9]{3}_';
```

## 17. Lỗi thường gặp khi cài

| Hiện tượng | Nguyên nhân | Xử lý |
|---|---|---|
| `Cannot drop index 'idx_cpm_channel'` hoặc `Unknown column 'channel' in 'refunds'` | Cài DB trống bằng mã cũ (migration không đệm số 0) | Cập nhật mã, tạo lại DB trống, §5.3 |
| `P3018` ở `0000_init` (`Table 'attendance' already exists`) hoặc `0001_…` (`Duplicate column name 'changed_by'`); `P3009` ở các lần sau | Chạy thẳng `prisma migrate deploy` trên DB còn tên migration cũ | `npm run db:migrate` (§5.2) |
| `_prisma_migrations holds both the old and the zero-padded name` | Một migration được ghi dưới cả 2 tên | Kiểm tay `_prisma_migrations`, giữ dòng đúng rồi chạy lại |
| `syntax … near '' at line 3` khi nạp `0010_audit_log` | Nạp SQL bằng `mariadb` CLI | Dùng `prisma db execute` |
| Trình duyệt chuyển tới `localhost:8080` để đăng nhập | Build thiếu `NEXT_PUBLIC_KEYCLOAK_URL` | Đặt biến rồi build lại |
| Keycloak báo `Invalid parameter: redirect_uri` | Chưa khai tên miền ở client | Thêm vào Valid redirect URIs và Web origins |
| Đăng nhập xong mọi API trả 403 | `tenant_id` thiếu hoặc không có trong `TENANT_DATABASES` | §4.3, §7.1 |
| Vòng lặp chuyển hướng HTTPS | `FORCE_HTTPS=true` nhưng proxy không gửi `X-Forwarded-Proto`, hoặc `TRUST_PROXY=false` | §10 |
| Trang trắng, thiếu CSS | Chưa chép `.next/static` vào `standalone` | §6.3 |
| Console báo CSP chặn `wss://…` | Sai `NEXT_PUBLIC_POS_WS_URL` / `NEXT_PUBLIC_WS_URL` lúc build | Sửa và build lại; origin phụ thêm vào `CSP_CONNECT_SRC` |
| Tạo nhân viên báo lỗi Keycloak 403 | Service account `bizone-api` thiếu `view-users`, `query-users`, `manage-users` | Gán lại vai trò client `realm-management` |
| `/api/health` BizOne 503 `TENANT_DATABASES is empty` | Thiếu biến | §7.1 |
| Health Payment Hub `workers` degraded | Worker chưa chạy hoặc khác Redis | Kiểm `REDIS_URL` hai bên |
| Xuất báo cáo đứng mãi "đang xử lý" | Worker BizOne chưa chạy | §9 |
