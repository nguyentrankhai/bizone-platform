# Tài liệu kiến trúc hệ thống — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Kiến trúc sư, kỹ sư vận hành, đội phát triển tiếp nhận |
| **Mục đích** | Hiểu hệ thống gồm những gì, dữ liệu đi đâu, phần nào hỏng thì ảnh hưởng gì |

## 1. Tổng quan

```mermaid
flowchart LR
  subgraph Nguoi_dung["Người dùng"]
    NV[Nhân viên / Quản lý]
    CH["Chủ cửa hàng (PWA)"]
    KH[Khách mua online]
    QT[Quản trị Payment Hub]
  end
  subgraph BizOne
    BW["Web + API :3000"]
    BR["Realtime :3002"]
    BK[Worker]
  end
  SF["Storefront :3100"]
  subgraph PayHub["Payment Hub"]
    PW["Web + API :4000"]
    PR["Realtime :4001"]
    PK["Worker x N"]
  end
  KC["Keycloak :8080"]
  DB1[("MariaDB bizonedb / tenant")]
  DB2[("MariaDB paymentdb")]
  RD[("Redis")]
  S3[("MinIO / S3")]
  PSP["VNPay / MoMo / ZaloPay / VietQR / plugin"]
  SAN["Shopee / Lazada / TikTok / Facebook"]

  NV --> BW & BR
  CH --> BW
  KH --> SF -->|Store API| BW
  QT --> PW & PR
  NV & QT -.OIDC PKCE.-> KC
  BW & BR & BK --> DB1 & RD
  PW & PR & PK --> RD
  PW & PK --> DB2 & S3
  BW -->|REST HMAC| PW
  PK -->|Webhook HMAC| BW
  PW <-->|API, IPN| PSP
  KH -->|trang /pay| PW
  BK <-->|API| SAN
  SAN -->|push| BW
```

- **BizOne** — quản lý bán hàng đa kênh cho SME. Mỗi tenant một database riêng.
- **Payment Hub** — trung gian thanh toán tập trung. Một database, tách dữ liệu theo merchant.
- Hai hệ thống độc lập, chỉ giao tiếp qua REST (BizOne → Payment Hub) và webhook (Payment Hub → BizOne).

## 2. Công nghệ

| Lớp | Công nghệ |
|---|---|
| Ngôn ngữ / framework | TypeScript, Node.js 24, Next.js 16.4 (App Router), React 19, Tailwind CSS 4, shadcn/ui |
| API | BizOne: tRPC nội bộ + REST `/api/store/v1` cho website. Payment Hub: REST `/api/v1` (merchant), `/api/internal` (admin) |
| ORM / CSDL | Prisma 7, MariaDB 10.11 |
| Cache, hàng đợi | Redis 7, BullMQ |
| Realtime | WebSocket (`ws`), Redis pub/sub |
| Đăng nhập | Keycloak 26.8.1, OIDC Authorization Code + PKCE |
| Kiểm thử, CI | Vitest, GitHub Actions |

## 3. Process và trách nhiệm

| Process | Trách nhiệm | Nếu dừng |
|---|---|---|
| BizOne web | Giao diện, tRPC, Store API, nhận webhook | BizOne và website ngừng |
| BizOne realtime | Giỏ POS 2 màn hình, đẩy thông báo | POS chuyển sang giỏ cục bộ; chuông thông báo cập nhật 30 giây/lần; không dùng được đơn chờ |
| BizOne worker | Thông báo, hoa hồng, xuất báo cáo, huỷ đơn quá hạn, đồng bộ sàn | Các việc này dừng; bán hàng vẫn chạy |
| Payment Hub web | API merchant, IPN, trang thanh toán, Admin | Không tạo / xác nhận được thanh toán |
| Payment Hub worker | Webhook, hết hạn giao dịch, hỏi lại đối tác, đối soát, email, health | Webhook chờ trong DB; API vẫn chạy (`degraded`) |
| Payment Hub realtime | Dashboard trực tiếp | Dashboard tự tải lại 15 giây/lần |
| Storefront | Website bán hàng | Website ngừng |
| Keycloak | Đăng nhập | Không đăng nhập mới được; token đang có dùng tới khi hết hạn (BizOne 15 phút, Payment Hub 30 phút) |

## 4. Dữ liệu

| Kho | Nội dung | Ghi chú |
|---|---|---|
| `bizonedb` (mỗi tenant một DB) | 84 bảng nghiệp vụ: sản phẩm, kho, hoá đơn, đơn hàng, khách, nhân viên, khuyến mãi, kế toán, omni, thông báo, audit | Danh sách tenant: env `TENANT_DATABASES` |
| `paymentdb` | 28 bảng: giao dịch, hoàn tiền, đối soát, tra soát, đối tác, connector, webhook, audit | Secret mã hoá AES-256-GCM |
| `keycloakdb` | Người dùng, realm, client | Do Keycloak quản lý |
| Redis | Phiên thu hồi, cache, giỏ POS, idempotency (24 giờ), rate limit, hàng đợi, pub/sub | Không sao lưu |
| MinIO / S3 | Bucket `payment-hub`: chứng từ tra soát | |

Bốn bảng `audit_logs`, `transaction_logs`, `transaction_raw_data`, `partner_config_logs` của Payment Hub là **chỉ thêm**: trigger DB từ chối UPDATE, và từ chối DELETE dòng dưới 90 ngày.

Giao dịch cuối cũ hơn 24 tháng được chuyển sang `transactions_archive` (partition theo tháng).

Thời gian lưu UTC, ngày nghiệp vụ tính theo giờ Việt Nam.

## 5. Các luồng chính

### 5.1 Đăng nhập

Trình duyệt → Keycloak (PKCE) → `/auth/callback` → phiên lưu ở `localStorage`, tự làm mới token. Mọi API kiểm JWT (chữ ký, client, hạn, phiên bị thu hồi) rồi kiểm tenant và quyền. Payment Hub ghi thêm cookie `ph_session` để trang server kiểm phiên.

### 5.2 Bán hàng tại quầy có thanh toán QR

```mermaid
sequenceDiagram
  participant POS
  participant B as BizOne web
  participant P as Payment Hub
  participant D as Đối tác
  participant W as PH worker
  POS->>B: Tạo thanh toán (intent)
  B->>P: POST /api/v1/transactions (HMAC, Idempotency-Key)
  P->>D: Tạo thanh toán (Route Engine chọn đối tác)
  P-->>B: payment_url / qr_code
  B-->>POS: Hiện QR (cả màn hình khách)
  D->>P: IPN (chữ ký đối tác)
  P->>P: Success + outbox trong một transaction DB
  W->>B: Webhook payment.success (HMAC)
  B-->>POS: Đã thanh toán (WebSocket)
  POS->>B: Tạo hoá đơn, gắn intent một lần
```

Riêng VietQR không có IPN tự động: giao dịch `Pending` tới khi hết hạn (xem [Known-Issues.md](Known-Issues.md)).

### 5.3 Trạng thái giao dịch Payment Hub

```mermaid
stateDiagram-v2
  [*] --> Created
  Created --> Pending
  Created --> Expired
  Pending --> Success
  Pending --> Failed
  Pending --> Expired
  Success --> PartiallyRefunded
  Success --> Refunded
  PartiallyRefunded --> PartiallyRefunded
  PartiallyRefunded --> Refunded
```

IPN là nguồn sự thật; trang quay về của khách không đổi trạng thái. Đối soát không tự đổi trạng thái.

### 5.4 Webhook ra ngoài

Trạng thái cuối và cờ outbox được ghi trong cùng transaction DB → xếp hàng BullMQ → worker gửi. Mặc định 5 lần thử lại sau 1 phút, 5 phút, 15 phút, 1 giờ, 6 giờ. Bộ quét outbox chạy 30 giây/lần để bù tin bị lỡ.

### 5.5 Đơn website

Storefront (không DB) → Store API → đơn BizOne, **trừ tồn ngay** → thanh toán qua Payment Hub hoặc COD → nhân viên xác nhận, giao, **Hoàn thành** → sinh hoá đơn `online` và ghi doanh thu. Đơn online quá hạn thanh toán do worker huỷ, trả tồn.

### 5.6 Đồng bộ sàn

Mỗi 10 giây worker so giá / tồn với listing và đẩy phần chênh lệch. Đơn vào bằng push + quét 2 phút/lần. Token shop tự làm mới 15 phút/lần. BizOne không đẩy trạng thái đơn ngược lên sàn.

### 5.7 Connector plugin

Gói zip ký Ed25519 → kiểm chữ ký với `CONNECTOR_TRUSTED_KEYS` → lưu DB → chạy trong process Node riêng (không đọc / ghi file ngoài gói, chỉ gọi host khai báo).

## 6. Công việc theo lịch

Giờ Việt Nam.

| Hệ thống | Việc | Lịch |
|---|---|---|
| BizOne | Đồng bộ giá / tồn sàn | 10 giây |
| BizOne | Quét đơn sàn / làm mới token shop | 2 phút / 15 phút |
| BizOne | Huỷ đơn website quá hạn thanh toán | 1 phút |
| BizOne | Nhắc ca, công nợ, đơn đặt trước | 5 phút; 08:00 hằng ngày |
| BizOne | Email báo cáo | 07:00 |
| BizOne | Dọn thông báo quá 30 ngày | 02:15 |
| BizOne | Chốt hoa hồng tháng | 00:30 ngày 1 |
| Payment Hub | Quét outbox webhook / phục hồi webhook mất | 30 giây / 1 phút |
| Payment Hub | Hết hạn giao dịch, QR; hỏi lại thanh toán và hoàn tiền | 1 phút |
| Payment Hub | Kiểm tra sức khoẻ connector | 5 phút |
| Payment Hub | Đối soát ngày hôm trước | 00:00 |
| Payment Hub | Backup + restore test | 01:30 (service compose `backup` hoặc cron) |
| Payment Hub | Dọn nhật ký > 90 ngày | 02:15 |
| Payment Hub | Lưu trữ giao dịch cũ | 02:45 |

## 7. Mở rộng

| Thành phần | Chạy nhiều instance |
|---|---|
| BizOne web, storefront | Được |
| BizOne realtime | Không (cần định tuyến dính theo ca) |
| BizOne worker | Chưa được kiểm thử nhiều instance |
| Payment Hub web, worker, realtime | Được |
| Redis | Payment Hub hỗ trợ Cluster (`REDIS_CLUSTER_NODES`); BizOne dùng Redis đơn |
| MariaDB | Nên có bản sao + failover; đây là điểm hỏng đơn chính |

## 8. Bản đồ mã nguồn

| Cần tìm | Vị trí |
|---|---|
| Nghiệp vụ BizOne | `source/bizone/server/services/`, router `server/routers/` |
| Quy tắc tính tiền POS | `source/bizone/lib/pos/` |
| Quyền BizOne | `source/bizone/lib/rbac.ts`, `lib/permissions.ts` |
| Omni Channel | `source/bizone/server/services/omni/`, `lib/omni/` |
| Nghiệp vụ Payment Hub | `source/payment-hub/server/services/` |
| Connector, định tuyến | `source/payment-hub/services/connectors/`, `services/routing/` |
| Schema | `prisma/schema.prisma` mỗi app |
| Quyết định thiết kế từng phần | `PROGRESS.md`, `CLAUDE.md` |
