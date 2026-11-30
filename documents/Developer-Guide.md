# Hướng dẫn phát triển và bảo trì mã nguồn

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Đội phát triển tiếp nhận |

## 1. Bắt đầu

Yêu cầu Node 24, MariaDB 10.11, Redis, Docker. Cài theo [Installation-Guide.md](Installation-Guide.md) §5 và §14. Đọc theo thứ tự: [System-Architecture.md](System-Architecture.md) → `CLAUDE.md` (quy ước từng phân hệ) → `PROGRESS.md` (quyết định và lý do) → `PLAN.md`.

| Ứng dụng | Thư mục | Cổng |
|---|---|---|
| BizOne | `source/bizone` | 3000, 3002 |
| Payment Hub | `source/payment-hub` | 4000, 4001 |
| Website | `source/storefront` | 3100 |

Next.js 16 khác bản cũ: đọc `node_modules/next/dist/docs/` trước khi dùng API. `cacheComponents` bật ở BizOne và Payment Hub.

## 2. Kiểm tra bắt buộc trước khi gộp

```bash
npm run format:check && npm run lint && npm run typecheck && npm test && npm run build
```

`npm run build:jobs` cho BizOne và Payment Hub. CI (`.github/workflows/ci.yml`) chạy đúng bộ này cho 3 app. Số test: BizOne 271, Payment Hub 260, Storefront 21.

## 3. Quy ước

| Chủ đề | Quy tắc |
|---|---|
| Phản hồi | `{ success, data, meta }` / `{ success, error: { code, message, details } }` |
| Lỗi BizOne | `bizoneError(code, msg)`, không `throw new Error` |
| Tenant | `getPrisma()` chỉ trong `runWithTenant()`; khoá Redis, job có tenant |
| Chi nhánh | `branchFilter`, `assertBranch`, `assertWarehouse` |
| Giá bán | Luôn qua `quoteCart` |
| Quỹ | Luôn qua `postMovement` / `postAutoRecord` |
| Giao dịch | `UPDATE … WHERE status = <đã đọc>`; outbox trong cùng transaction |
| Hoàn tiền | Qua `requestRefund`; kết quả mơ hồ = `pending` |
| Connector | Luôn `await`; lấy qua Route Engine |
| Audit | BizOne: thêm vào `AUDIT_ROUTES`. Payment Hub: bọc `withAudit` |
| URL người dùng nhập | `safeFetch` / allowlist; `z.url({ protocol: /^https?$/ })` |
| Job định kỳ | BizOne: lịch BullMQ trong `server/queue`. Payment Hub: `services/queue/maintenance.ts`; không `setInterval` |
| Redis Payment Hub | Lệnh nhiều khoá cần cùng hash tag; đường request phải chịu được Redis hỏng |
| Ngày | Giờ VN qua `lib/vn-time.ts` |
| Bundle | Client không import giá trị từ file có schema Zod |

Ba bản `lib/security/http.ts` và hai bản `lib/auth-client.ts` phải **giống hệt** nhau (có test so khớp).

## 4. Thay đổi database

1. Sửa `prisma/schema.prisma`.
2. Tạo `prisma/migrations/NNNN_<tên>/migration.sql` — số kế tiếp, đệm đủ 4 chữ số (`0016_…`); `tests/migrations.test.ts` chặn tên sai. Kiểm cài mới bằng `npm run db:migrate` trên DB trống.
3. Tương thích ngược một phiên bản (thêm cột trước, xoá sau).
4. `prisma generate`, khởi động lại mọi process.
5. Không `db push` trên DB dùng chung; không UPDATE/DELETE bảng chỉ-thêm.

## 5. Việc thường gặp

| Muốn | Làm |
|---|---|
| Thêm quyền | `types/auth.ts`, `lib/rbac.ts`, `lib/permissions.ts`, chạy seed |
| Thêm loại thông báo BizOne | `lib/notifications/events.ts` → `notify()` |
| Thêm sàn TMĐT | Connector theo `marketplace/types.ts`, đăng ký `registry.ts`, `MARKETPLACES`, `MARKETPLACE_FEATURES` |
| Thêm đối tác thanh toán | Plugin ([Connector-Plugin-Guide.md](Connector-Plugin-Guide.md)) hoặc built-in: `services/connectors`, `registry.ts`, `routeMap.ts`, `partner-types.ts` |
| Thêm API admin | Route + `requireAdmin` + `withAudit` |
| Thêm API merchant | Bọc `guarded`, `verifyApiRequest`, idempotency |
| Lấy token test | `KC_PASSWORD=… node scripts/auth/login.mjs --user <username>` |
| Kiểm thử bảo mật | `source/bizone/scripts/security/pentest.mjs` |

## 6. Git

Nhánh `main`, Conventional Commits kèm mã task. Không commit `.env*` (trừ `.env.example`), `.secrets/`, `dist/`, `.next/`, `generated/`. Cập nhật `PROGRESS.md`, `.env.example` và bộ tài liệu bàn giao khi thay đổi hành vi.

## 7. Nợ kỹ thuật chính

Xem [Known-Issues.md](Known-Issues.md) và bảng *Còn mở* của `PROGRESS.md`. `database/*.sql` là thiết kế ban đầu, không còn khớp; nguồn đúng là migration Prisma. SRS/URD có vài chức năng chưa xây (Zalo, GHN/GHTK, dùng điểm, gộp khách, quản lý ảnh).
