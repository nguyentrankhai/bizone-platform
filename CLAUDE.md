# CLAUDE.md — BizOne Project

## Tổng quan dự án

**BizOne** là nền tảng quản lý bán hàng All-In-One (Omni Channel POS) dành cho SME Việt Nam.
**Payment Hub** là hệ thống trung gian thanh toán tập trung phục vụ hệ sinh thái BizOne.

Hai hệ thống độc lập, triển khai song song, giao tiếp qua REST API + Webhook.

---

## Quy trình xây dựng & phát triển (BẮT BUỘC mỗi phiên)

Mỗi phiên làm việc thực hiện **một task** trong `PLAN.md` theo đúng 7 bước sau (B6 chỉ áp dụng khi vừa xong một giai đoạn), rồi dừng lại hỏi người dùng.

### B1. Đọc `PROGRESS.md` — xác định việc cần làm

- Xem bảng tổng quan và các bảng theo giai đoạn để biết task nào đã ✅, đang 🟡, bị ⛔.
- Nếu có task 🟡 (dở dang từ phiên trước) → tiếp tục task đó trước.
- Nếu không: chọn task ⬜ **có ID nhỏ nhất** mà các task phụ thuộc đã xong (xem mục *PHỤ THUỘC & ĐIỀU KIỆN TIÊN QUYẾT* cuối `PLAN.md`; Giai đoạn 1 phải xong trước GĐ 2+3, GĐ 2+3 trước GĐ 4+5, …).
- Đọc phần **Vấn đề / lưu ý** và **Quyết định thiết kế** của các task đã xong — đó là ràng buộc cho task mới (ví dụ: dùng Keycloak thay NextAuth/Lucia; WebSocket chạy process riêng).
- Báo cho người dùng biết task sẽ làm trong phiên này trước khi bắt đầu.

### B2. Đọc `PLAN.md` — xác định phạm vi task

- Đọc đúng dòng của task: **Công việc cần thực hiện**, **Prompt cho AI Agent**, **Kiểm thử / Kết quả**. Cột *Kiểm thử / Kết quả* là tiêu chí nghiệm thu.
- Đọc tài liệu liên quan: `documents/technical/SRS-*.md`, `documents/technical/API-Design-*.md`, `documents/technical/OpenAPI-*.yaml`, `database/schema*.sql`, `mockups-*/` (với task UI).
- Nếu `PLAN.md` mâu thuẫn với quyết định đã ghi trong `PROGRESS.md`/`CLAUDE.md` → theo quyết định đã ghi, và nêu rõ khác biệt trong kết quả.
- Code NextJS 16: đọc `source/<app>/node_modules/next/dist/docs/` cho API liên quan trước khi viết.

### B3. Xây dựng & kiểm thử

- Đánh dấu task 🟡 trong `PROGRESS.md` khi bắt đầu.
- Chỉ làm trong phạm vi task; không làm trước việc của task sau.
- Kiểm thử bắt buộc trước khi coi là xong:
  - `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build` trong app bị ảnh hưởng.
  - Chạy thật từng tiêu chí ở cột *Kiểm thử / Kết quả* (dev server, Docker, API, UI qua trình duyệt) — không chỉ dựa vào type check.
  - Thử thêm trường hợp lỗi chính (input sai, dịch vụ phụ thuộc down…).
- Dọn dẹp sau kiểm thử: dừng dev server, `docker compose down -v` các stack test, xoá dữ liệu test đã tạo. **Không** đụng container Keycloak/MariaDB/Redis/MinIO đang chạy sẵn và không dùng `--remove-orphans`.
- Nếu một tiêu chí không đạt được: đánh dấu ⛔ hoặc giữ 🟡, ghi rõ lý do, không báo là xong.

### B4. Ghi kết quả vào `PROGRESS.md`

- Cập nhật dòng của task (trạng thái, commit, ghi chú), bảng **Tổng quan** (số ✅/🟡/⬜) và **Cập nhật lần cuối**.
- Thêm mục `### Px.y — <tên task>` trong **Kết quả chi tiết**, theo đúng mẫu của P1.1/P1.2:
  - **Hoàn thành** (ngày) · **Commit** · **Vị trí**
  - **Đã làm**
  - **Kiểm thử**: bảng *Tiêu chí (PLAN) | Kết quả* — mỗi tiêu chí trong PLAN một dòng, ghi kết quả thực tế
  - **Khác biệt so với plan**, **Quyết định thiết kế**, **Vấn đề / lưu ý** (việc để lại cho task sau)
- Cập nhật mục *Cấu trúc dự án* / *Chạy …* trong `CLAUDE.md` và `README.md` nếu cấu trúc, lệnh hoặc port thay đổi.

### B5. Commit & push GitHub

- Kiểm tra trước khi commit: `git status`, chỉ stage file của task; **không** commit `.env.local`, `.env.development`, `dist/`, `.next/`, `node_modules/`; `.env.example` chỉ chứa placeholder.
- Commit message theo Conventional Commits, nêu ID task: `feat: <mô tả> (P1.3)`, `docs: …`, `chore: …`; thân commit giải thích *tại sao*.
- Mã commit chỉ có sau khi commit → tạo thêm commit nhỏ `docs: record Px.y commit hash in PROGRESS.md` để điền mã vào `PROGRESS.md`.
- `git push origin main` (remote: `git@github.com:nguyentrankhai/bizone-platform.git`). Nếu push bị chặn, báo người dùng chạy lệnh thủ công.

### B6. Rà soát cuối giai đoạn (chỉ khi vừa hoàn thành một giai đoạn)

- **Điều kiện**: task vừa xong là task cuối của giai đoạn — giai đoạn không còn task ⬜ (task 🟡 chỉ chờ đầu vào từ người dùng/bên ngoài như credential, quét thử app vẫn tính là xong phần code). Với cặp giai đoạn song song (2+3, 4+5, 6+7), hỏi cả khi xong một giai đoạn lẫn khi xong cả cặp (mốc chuyển giai đoạn).
- **Hỏi người dùng** có cần rà soát tiến độ dự án không, kèm danh sách nội dung đề xuất bên dưới. Không tự rà soát khi chưa được đồng ý; nếu người dùng đồng ý, rà soát là một mục riêng (ID `QA-n`, như QA-1) — thực hiện trong phiên mới hoặc sau khi người dùng xác nhận, ghi kết quả vào `PROGRESS.md`.
- **Nội dung rà soát**:
  1. **Tiêu chí nghiệm thu của giai đoạn vừa xong**: chạy lại từng tiêu chí *Kiểm thử / Kết quả* của mọi task trong giai đoạn trên code hiện tại (task sau có thể làm hỏng task trước); liệt kê tiêu chí chưa đạt / chưa kiểm được và lý do.
  2. **Chất lượng dự án đến thời điểm hiện tại**: `format:check`, `lint`, `typecheck`, `test`, `build`, `build:jobs` cả 2 app; CI trên GitHub xanh; độ phủ test các luồng chính; code trùng lặp / nợ kỹ thuật; tuân thủ conventions (response format, error code, phân trang, idempotency, rate limit, multi-tenant).
  3. **Thông tin cần chốt**: rà bảng *Theo dõi vấn đề → Còn mở* và các task 🟡 — mục nào đã giải quyết, mục nào còn chờ người dùng (credential, tài khoản thật, quyết định nghiệp vụ), mục nào cần đưa vào giai đoạn kế; cập nhật cột *Xử lý ở*.
  4. **Gợi ý thêm** (chọn theo tình hình):
     - Bảo mật: xác thực/phân quyền mọi endpoint mới, cô lập tenant/merchant, lộ secret trong log/response/git, `npm audit` các dependency.
     - Đồng bộ tài liệu: `CLAUDE.md`, `README.md`, `PROGRESS.md` khớp với code (cấu trúc, lệnh, port, env); `.env.example` đủ biến mới; khác biệt so với SRS/API-Design/OpenAPI.
     - Database: migration Prisma khớp `database/schema*.sql`, index cho truy vấn chính, seed chạy được trên DB trống.
     - Vận hành: Docker compose 2 app chạy đủ process (app, worker, realtime), health check, dọn container/dữ liệu test còn sót.
     - Hiệu năng & UX: thời gian phản hồi API/trang chính, responsive (375 px), đối chiếu mockup.
     - Kế hoạch giai đoạn kế: phụ thuộc đã sẵn sàng chưa, task nào trong `PLAN.md` cần điều chỉnh theo quyết định đã ghi.

### B7. Kiểm tra quota & hỏi người dùng

- Kiểm tra quota bằng tool `get_usage` (Claude desktop app): báo **% đã dùng** và **thời điểm reset** của giới hạn 5 giờ và giới hạn tuần, cùng % context của phiên hiện tại.
- Tóm tắt: task vừa xong, kết quả kiểm thử, commit đã push, task tiếp theo dự kiến (theo B1).
- **Dừng lại và hỏi** người dùng có tiếp tục task tiếp theo không. Không tự động bắt đầu task mới.
- Gợi ý: nếu giới hạn 5 giờ đã dùng > 80% hoặc context > 70%, đề xuất dừng hoặc mở phiên mới thay vì làm tiếp.

---

## Kiến trúc tổng thể

```
CLIENT LAYER
  BizOne Web App (NextJS + tRPC)
  BizOne POS     (NextJS + WebSocket)
  Payment Hub Admin (NextJS + REST)

API GATEWAY LAYER
  NextJS API Routes / tRPC / REST
  Auth (Keycloak OIDC) / RBAC / Rate Limit

SERVICE LAYER
  BizOne: POS · Product · Order · CRM · Report · Warehouse · Staff · Marketing · Accounting
  PayHub: Txn Engine · Webhook · Recon · Connector · Refund

DATA LAYER
  MariaDB (bizonedb)   — multi-tenant BizOne
  MariaDB (paymentdb)  — Payment Hub
  Redis                — cache + session + QR TTL
  MinIO/S3             — file storage (bucket: bizone)
  BullMQ               — async job queue
```

---

## Cấu trúc dự án

```
bizone/                              # repo root (git: nguyentrankhai/bizone-platform)
├── CLAUDE.md                        # context cho AI assistant (file này)
├── README.md                        # giới thiệu dự án (EN + VI)
├── PLAN.md                          # roadmap 6 giai đoạn, task P1.1 → P7.x
├── PROGRESS.md                      # tiến độ từng task + kết quả kiểm thử (cập nhật sau mỗi task)
├── .env.development                 # credentials dev toàn hệ thống (gitignored)
├── .env.example                     # template env toàn hệ thống (commit)
├── docker-compose.keycloak.yml      # Keycloak 26.8.1 (port 8080, DB keycloakdb trên MariaDB 10.11), compose project "bizone"; P6.6: secret từ env — `docker compose --env-file .env.development -f docker-compose.keycloak.yml up -d`
├── keycloak/realms/                 # realm import: bizone / payment-hub / partners — secret client + mật khẩu user dev là placeholder ${REALM_*}, compose lấy từ .env.development
├── keycloak/themes/                  # login theme: bizone/ (kế thừa keycloak.v2, chỉ CSS + messages + footer.ftl, không copy template), payment-hub/ (kế thừa bizone) — hướng dẫn: keycloak/themes/README.md
├── database/                        # SQL schema gốc (schema.sql, schema_paymenthub.sql, migrations)
├── documents/                       # mục lục: documents/README.md
│   ├── technical/                   # tài liệu kỹ thuật: BRD, SRS, URD, API design, OpenAPI YAML, OAuth2/Keycloak spec
│   └── handover/                    # hồ sơ bàn giao: Handover-README, cài đặt, cấu hình, sử dụng, quản trị, vận hành, DR runbook, bảo mật, UAT, Known-Issues…
├── mockups-bizone/                  # 8 màn hình HTML BizOne
├── mockups-paymenthub/              # mockup HTML Payment Hub Admin
├── graphify-out/                    # knowledge graph (graph.html, graph.json, GRAPH_REPORT.md)
├── .github/workflows/ci.yml          # CI: quét secret toàn lịch sử (gitleaks, .gitleaks.toml); format, lint, typecheck, test, build, build:jobs cho 2 app + storefront (không build:jobs)
├── .agents/skills/                  # skills: software-architecture-design, frontend-design
└── source/                          # MÃ NGUỒN ỨNG DỤNG
    ├── bizone/                      # P1.1 — BizOne Core (NextJS 16)
    │   ├── app/                     # App Router: pages, layouts, route handlers
    │   │   ├── api/health/route.ts  # GET /api/health (Docker healthcheck)
    │   │   ├── api/inventory/alerts/route.ts  # P2.4 — SSE cảnh báo tồn thấp (relay Redis "bizone:low-stock")
    │   │   ├── api/webhooks/payhub/route.ts  # P3.6 — nhận webhook Payment Hub (HMAC + chống trùng X-Webhook-Id); P4.5 áp payment.* cho thanh toán POS; P6.1 cho thanh toán đơn website (WEB-…)
    │   │   ├── api/store/v1/[...path]/route.ts # P6.1 — Store API cho website (X-Store-Key; handler server/store/api.ts)
    │   │   ├── manifest.ts          # P6.4 — Web App Manifest (/manifest.webmanifest, start_url /mobile/dashboard)
    │   │   ├── mobile/              # P6.4 — app chủ cửa hàng (PWA): /mobile/dashboard, /orders (+ [id]), /reports, /notifications — khung MobileShell + BottomNav, không sidebar
    │   │   ├── omni/                # P6.1/P6.2/P6.3 — /omni (thẻ kênh + lịch sử đồng bộ chung), /omni/website (kênh Website), /omni/[channel] (Shopee / Lazada / TikTok Shop / Facebook: kết nối OAuth, sản phẩm, ghép danh mục, cài đặt, lịch sử)
    │   │   ├── api/omni/oauth/[channel]/callback/ # P6.2 — public: sàn trả trình duyệt về sau khi chủ shop uỷ quyền (tin qua `state` 1 lần)
    │   │   ├── api/webhooks/shopee|lazada|tiktok/ # P6.2/P6.3 — push của sàn (chữ ký HMAC của sàn) → job lấy đơn
    │   │   ├── api/pos/pair/route.ts  # P4.5 — public: POST đổi PIN → token màn hình khách, GET kiểm token
    │   │   ├── api/uploads/products/route.ts # P6.6 — import Excel sản phẩm (body thô ≤ 50 MB, đọc stream, kiểm loại thật + zip bomb; ngoài proxy — tự kiểm origin, token, tenant, rate limit, quyền)
    │   │   ├── api/auth/backchannel-logout/route.ts # P6.6 — Keycloak back-channel logout (logout token ký bởi realm → thu hồi `sid`)
    │   │   ├── products/            # P2.2 — UI sản phẩm
    │   │   ├── warehouse/           # P2.4 — kho: tồn, phiếu nhập/xuất (transactions/new), stock-take, transfer
    │   │   ├── pos/                 # P2.6 — /pos (bán hàng), /pos/session (mở/khóa ca), /pos/display?session= (màn hình khách); /pos/display không tham số = ghép bằng PIN (P4.5)
    │   │   ├── staff/               # P4.1 — /staff (NV), /staff/shifts, /staff/attendance, /staff/commissions, /staff/roles
    │   │   ├── reports/             # P4.2 — /reports (6 tab: doanh thu, lợi nhuận, SP, NV, KM, tồn kho)
    │   │   ├── suppliers/           # P4.3 — /suppliers (DS), /suppliers/[id] (chi tiết: đơn, công nợ, lịch sử, giá), /suppliers/prices
    │   │   ├── purchase-orders/     # P4.3 — /purchase-orders, /new?supplier=, /[id] (nhận hàng, huỷ, thanh toán), /[id]/edit
    │   │   ├── settings/branches/   # P4.6 — quản lý chi nhánh + cấu hình riêng (/settings → redirect)
    │   │   ├── marketing/           # P4.4 — /marketing (mã giảm giá), /vouchers, /flash-sales, /promotions (mua X tặng Y, combo), /report; P4.7 — /campaigns (chiến dịch SMS/Email)
    │   │   ├── notifications/       # P4.7 — /notifications (trung tâm), /preferences (tuỳ chọn + Web Push), /settings (kênh theo sự kiện), /templates, /deliveries (lịch sử gửi)
    │   │   ├── accounting/          # P4.8 — /accounting (tổng quan), /records (sổ thu chi), /cash-funds (quỹ + sổ quỹ + nộp tiền ca), /debts, /reports (lời lỗ + dòng tiền), /reconciliation, /categories
    │   │   ├── layout.tsx           # root layout, font Inter, lang="vi"
    │   │   ├── page.tsx
    │   │   └── globals.css          # Tailwind v4 + shadcn theme (primary #2563EB, success/warning/info)
    │   ├── components/ui/           # shadcn/ui components (style base-nova)
    │   ├── components/auth/AuthProvider.tsx # P6.7 — AuthProvider (root layout, tự làm mới token), RequireAuth (cổng đăng nhập: AppShell, MobileShell, trang POS), useApiAuth / useCurrentUser, LogoutButton
    │   ├── components/inventory/    # P2.4 — WarehouseTable, StockTakeForm, TransferForm, BarcodeScanInput…
    │   ├── components/pos/          # P2.6 — PosClient, ProductGrid, CartPanel, PaymentModal (dùng chung + Payment Hub), CustomerDisplay, Receipt, SessionClient; P4.5 — ReturnForm, SplitInvoiceModal, PreOrderForm, PairingScreen, PairDisplayModal, PrinterSettingsModal
    │   ├── components/staff/        # P4.1 — StaffTable, ShiftCalendar, AttendanceClient, CommissionClient, CommissionRuleForm, RoleMatrix
    │   ├── components/reports/      # P4.2 — ReportsClient, RevenueReport, ProfitReport, ProductPerformance, StaffPerformance, PromotionInventory
    │   ├── components/branch/       # P4.6 — BranchSwitcher (thanh trên), BranchList, BranchForm
    │   ├── components/marketing/    # P4.4 — CouponList, CouponForm, VoucherList, FlashSaleList, FlashSaleForm, PromotionList, MarketingReport; P4.7 — CampaignList, CampaignForm
    │   ├── components/accounting/   # P4.8 — AccountingOverview, RecordList + RecordForm, CashFundsClient, CashFundForm (+ chuyển / kiểm quỹ), LedgerTable, DebtSummary, FinanceReports, Reconciliation, CategoryManager; shared.tsx (FundSelect, MoneyInput, PeriodPicker — dùng cả ở thanh toán NCC / thu nợ CRM)
    │   ├── components/mobile/       # P6.4 — MobileShell, BottomNav, InstallPrompt, MobileDashboard, MobileOrders, MobileOrderDetail, MobileReports, MobileNotifications, shared.tsx
    │   ├── components/omni/         # P6.1 — WebsiteChannel; P6.2 — OmniOverview + ChannelCard, MarketplaceChannel (tab Sản phẩm / Danh mục / Cài đặt), SyncHistory (dùng chung)
    │   ├── components/notifications/ # P4.7 — NotificationBell (thanh trên), NotificationCenter, NotificationPreferences, NotificationSettings, TemplateList, TemplateForm, DeliveryLog
    │   ├── components/suppliers/    # P4.3 — SupplierTable, SupplierForm, SupplierDetail, PurchaseOrderList, POForm, PurchaseOrderDetail, PaymentModal, PriceComparison
    │   ├── hooks/                   # useLowStockAlerts (SSE), usePosWebSocket (giỏ POS: WS + fallback cục bộ), useBarcodeScan, useNotifications (P4.7: WS + poll 30 s); P6.4 — usePushNotifications, useInstallPrompt, useOfflineQuery (bản lưu offline), useOnline
    │   ├── lib/accounting/calc.ts   # P4.8 — quy tắc thuần: biến động quỹ, mã PT/PC, cây danh mục, danh mục ngoài lời lỗ, tuổi nợ, lời lỗ
    │   ├── lib/omni/                # P6.1 — website.ts (cấu hình kênh, SĐT, slug SP, mã GD WEB-, doanh thu đơn — dùng được ở client), secrets.ts (store key, scrypt, OTP, token — chỉ server); P6.2 — marketplace.ts (cấu hình kênh sàn, giá / tồn đẩy lên sàn, map danh mục, map trạng thái đơn Shopee / Lazada, chuyển trạng thái — thuần), crypto.ts (AES-256-GCM token shop, `OMNI_TOKEN_KEY`); P6.5 — marketplace-config.ts (schema Zod cấu hình kênh sàn — tách khỏi marketplace.ts để client không kéo Zod)
    │   ├── lib/security/            # QA-5 — ssrf.ts (`safeFetch` URL người dùng nhập); P6.6 — http.ts (CSP, header kiểu Helmet, HTTPS, CORS / chặn ghi cross-site — **bản giống hệt** ở Payment Hub + storefront, test so khớp), rate-rules.ts (rate limit của proxy)
    │   ├── lib/upload.ts, lib/crypto.ts # P6.6 — kiểm tệp tải lên (ảnh 10 MB, Excel 50 MB, magic bytes, zip bomb, đọc body có giới hạn); AES-256-GCM `enc:v1:` (`DATA_ENCRYPTION_KEY`, mặc định `OMNI_TOKEN_KEY`)
    │   ├── lib/staff/privilege.ts   # P6.6 (#98) — quy tắc chống leo thang quyền (dữ liệu: server/services/staffPrivilege.service.ts)
    │   ├── lib/pwa/                 # P6.4 — register.ts (đăng ký /sw.js, ?cache=1 ở production), snapshot.ts (số liệu offline localStorage), install.ts, links.ts (link thông báo → màn hình mobile), periods.ts
    │   ├── lib/notifications/       # P4.7 — events.ts (danh mục sự kiện, audience, isVisibleTo), template.ts ({{biến}}, email HTML, SMS không dấu), schedule.ts
    │   ├── lib/                     # tiện ích dùng chung (utils.ts: cn(), prisma.ts: getPrisma(), tenant.ts: DB theo tenant, trpc.ts (link lấy token phiên + thử lại 401); P6.5 — cache.ts: cache Redis theo tenant + vùng, xoá bằng phiên bản; P6.7 — auth-client.ts: OIDC PKCE + phiên localStorage + làm mới có Web Lock (bản giống hệt ở Payment Hub), session-client.ts: `oidc`, `sessionApiAuth`, `sessionUser`)
    │   │   ├── pos/                 # P2.5 — cart.ts (tính tiền dùng chung), promotions.ts (P4.4 — flash sale / combo / mua X tặng Y), protocol.ts (sự kiện WS), sync-client.ts (WS + BroadcastChannel), vietqr.ts (P2.6), held.ts (P4.5 — tách/gộp dòng)
    │   │   └── printing/            # P4.5 — escpos.ts (mã hoá ESC/POS thuần), printer.ts (WebUSB / Web Bluetooth, cài đặt localStorage)
    │   ├── prisma/                  # P1.3 — schema.prisma, migrations/0000_init … 0010_perf_indexes (P6.5), rename-migrations.sql (đổi tên migration cũ, chạy trong `db:migrate`), seed.ts (tạo chi nhánh + kho mặc định nếu chưa có)
    │   ├── prisma.config.ts         # Prisma 7 config (DATABASE_URL từ .env.local)
    │   ├── generated/prisma/        # Prisma client sinh ra (gitignored)
    │   ├── server/                  # tRPC routers, services, middleware (P1.6)
    │   │   ├── routers/pos.ts       # P2.5 — ca, hóa đơn, thanh toán, đổi/trả, quote, scan; P4.5 — exchange*, preorder*, payhub*, createPairingPin
    │   │   ├── routers/staff.ts     # P4.1 — nhân viên, role.*, shift.*, attendance.*, commission.*, sales
    │   │   ├── routers/reports.ts   # P4.2 — revenue/profit/products/staff/promotion/inventory, export + exportStatus
    │   │   ├── routers/branch.ts    # P4.6 — mine, list/get/create/update/setStatus/setDefault/delete, config/setConfig
    │   │   ├── middleware/branchScope.ts # P4.6 — phạm vi chi nhánh (X-Branch-ID + user_branches) + helper lọc/kiểm
    │   │   ├── routers/notification.ts + campaign.ts # P4.7 — trung tâm thông báo, tuỳ chọn, Web Push, cấu hình kênh, mẫu, lịch sử gửi; chiến dịch SMS/Email
    │   │   ├── routers/accounting.ts # P4.8 — quỹ (funds/createFund/transfer/adjustFund/depositSession/ledger), danh mục, phiếu thu chi (records/createRecord/updateRecord/cancelRecord), debts, profitLoss, cashFlow, reconciliation, overview
    │   │   ├── routers/coupon.ts + flashSale.ts + promotion.ts # P4.4 — mã giảm giá + voucher; flash sale; mua X tặng Y, combo, báo cáo hiệu quả
    │   │   ├── routers/supplier.ts + purchaseOrder.ts # P4.3 — NCC, công nợ, thanh toán, lịch sử, so sánh giá; đơn nhập (create/update/receive/cancel)
    │   │   ├── services/            # cashSession, invoice, payment, pricing, posCart, posEvents…; P4.5 — payhubPayment (intent thẻ/QR), preorder, posPairing, payment/paymentHubClient.ts (HMAC merchant API); P4.7 — notification (notify, viewer, cài đặt), notificationDelivery (gửi + log), notificationTemplate, notificationScan (nhắc ca, công nợ, đơn đặt), campaign, email (SMTP), sms (gateway HTTP), push (VAPID), reportMail (chỉ worker); P4.8 — cashFund (quỹ, `postMovement`, sổ quỹ, nộp tiền ca), ledger (danh mục, phiếu thu chi, `postAutoRecord`), accountingReport (lời lỗ, dòng tiền, công nợ tổng hợp, đối soát)
    │   │   ├── queue/notification.ts + notificationWorker.ts # P4.7 — BullMQ "bizone-notification": deliver, campaign, report-email + lịch scan 5', daily 08:00, report 07:00, cleanup 02:15
    │   │   ├── services/omni/       # P6.1 — websiteChannel (kênh, khoá, sync log, sync_failed), storeCatalog (SP + tồn kho kênh), storeCustomer (OTP, đăng ký, đăng nhập, khoá 5 lần, phiên, điểm), storeOrder (báo giá, đặt đơn, Payment Hub, webhook, hết hạn), orderFulfillment (giữ / nhả tồn, hoá đơn online khi hoàn thành)
    │   │   ├── store/api.ts         # P6.1 — router Store API /api/store/v1/* (xác thực key, rate limit, định dạng lỗi)
    │   │   ├── queue/omni.ts        # P6.1 — BullMQ "bizone-omni": huỷ đơn website quá hạn thanh toán (mỗi phút, mọi tenant)
    │   │   ├── queue/omniSync.ts    # P6.2 — BullMQ "bizone-omni-sync": giá / tồn 10 s, quét đơn 2', làm mới token 15'; job product-push / order-fetch / order-sync / stock-push
    │   │   ├── services/omni/shopee|lazada|tiktok/ # P6.2/P6.3 — connector (signing.ts thuần + index.ts: OAuth, danh mục, đăng SP, giá / tồn, đơn, push); facebook/ (P6.3 — catalog Meta, Graph API); marketplace/ (types.ts hợp đồng connector, http.ts, registry.ts)
    │   │   ├── services/omni/marketplaceChannel.service.ts # P6.2 — kênh sàn: cài đặt, OAuth (state Redis), token mã hoá + làm mới có khoá, `withShop`, shop → tenant, danh mục (cache 24 h)
    │   │   ├── services/omni/productSync.service.ts + orderSync.service.ts # P6.2 — đăng SP + đồng bộ giá / tồn theo chênh lệch; nhập / cập nhật đơn sàn (trừ tồn, huỷ, hoàn thành → hoá đơn)
    │   │   ├── omni/marketplaceWebhook.ts # P6.2 — xử lý push chung của 2 sàn
    │   │   ├── queue/inventory.ts   # P2.5 — BullMQ "bizone-inventory" (cảnh báo tồn sau bán/trả)
    │   │   ├── queue/commission.ts  # P4.1 — BullMQ "bizone-commission" (tính lại sau HĐ + chốt 00:30 ngày 1)
    │   │   ├── queue/reportExport*.ts # P4.2 — BullMQ "bizone-report-export" (worker dựng PDF/Excel, file Redis 30 phút)
    │   │   ├── ws/pos.ts            # P2.5 — process WebSocket POS 2 màn hình :3002/ws/pos/{sessionId}; P4.7 — cùng process phục vụ /ws/notifications (ws/notifications.ts)
    │   │   └── worker.ts            # P2.5 — process worker BullMQ
    │   ├── types/                   # TypeScript types dùng chung
    │   ├── tests/                   # Vitest (`npm test`): cart, rbac, tenant, perf (cache)…
    │   ├── scripts/                 # P6.7 — auth/login.mjs (đăng nhập Keycloak không trình duyệt → token cho kiểm thử / bench); pwa-icons.mjs; P6.5 — database-indexing.sql (rà soát index + EXPLAIN), perf/ (seed-perf.sql: DB đo 200k HĐ, bench.mjs: P50/P95 API, README.md)
    │   ├── scripts/security/pentest.mjs # P6.6 — kiểm thử xâm nhập hộp đen 2 app: SQLi, XSS, CSRF / CORS, rate limit, upload, header (cần token thật, app chạy `TRUST_PROXY=true`)
    │   ├── public/                  # static assets; P6.4 — sw.js (push + cache offline), offline.html, icons/ (sinh bằng `node scripts/pwa-icons.mjs`)
    │   ├── Dockerfile               # multi-stage, output standalone, node:24-alpine
    │   ├── docker-compose.yml       # project "bizone-core": app + db (MariaDB 10.11) + cache (Redis 7)
    │   ├── .env.local               # env dev của app (gitignored)
    │   ├── .env.example             # template env của app
    │   ├── .prettierrc / eslint.config.mjs / tsconfig.json / components.json
    │   └── AGENTS.md                # do `next dev` tự sinh — đọc docs trong node_modules/next/dist/docs
    ├── storefront/                  # P6.1 — website bán hàng [store].bizone.vn (NextJS 16, :3100, không DB); proxy.ts (P6.3 — cookie bz_src = utm_source, gửi kèm đơn)
    │   ├── proxy.ts + lib/security/http.ts # P6.6 — CSP nonce chặt mỗi request (không `unsafe-inline` script) + header bảo mật + HTTPS
    │   ├── app/                     # / (danh mục + tìm kiếm), products/[slug], cart, checkout (+ result = return_url Payment Hub), orders (+ [code]), login, register, account; actions.ts (server actions)
    │   ├── lib/bizone-sync.ts       # client Store API BizOne (server-only, X-Store-Key)
    │   ├── lib/paymentHubClient.ts  # luồng thanh toán phía website (link Payment Hub qua BizOne, return URL) — không giữ secret Payment Hub
    │   ├── lib/store.ts, session.ts, cart.ts # chọn cửa hàng theo sub-domain (STORE_KEYS, `baseUrl` của cửa hàng), cookie phiên / giỏ / đơn khách vãng lai; safe-next.ts (QA-5)
    │   └── components/              # AddToCart, CheckoutForm, QuoteSummary, AuthForms, OrderLookup, AutoRefresh, ui.tsx
    └── payment-hub/                 # P1.2 — Payment Hub (NextJS 16 + BullMQ + WebSocket)
        ├── app/                     # App Router; api/health/route.ts kiểm tra MariaDB + Redis
        ├── components/ui/           # shadcn/ui
        ├── app/auth/callback/ + app/api/auth/logout/ # P6.7 — trang callback Keycloak; thu hồi token khi đăng xuất (cả BizOne)
        ├── app/api/auth/backchannel-logout/ + lib/security/ # P6.6 — back-channel logout Keycloak; chính sách HTTP dùng chung (http.ts giống BizOne) + rate-rules.ts
        ├── components/auth/AuthProvider.tsx # P6.7 — AuthProvider, SessionGate (page thiếu / hết phiên), UserMenu
        ├── app/api/ipn/vnpay/       # P3.3 — IPN VNPay (public, verify HMAC-SHA512)
        ├── app/api/ipn/momo/        # P5.1 — IPN MoMo (POST JSON, HMAC-SHA256, trả 204)
        ├── app/api/ipn/zalopay/     # P5.2 — callback ZaloPay (POST {data, mac, type}, mac key2, trả 200 {return_code})
        ├── app/pay/                 # P3.3 — /pay/{txnCode} (chọn PT → PSP), /pay/vnpay/return, /pay/momo/return (P5.1), /pay/zalopay/return (P5.2)
        ├── app/api/v1/qr/           # P3.4 — POST generate, GET {transaction_id} (QR hiện hành, tự refresh khi hết hạn)
        ├── app/qr/[file]/           # P3.4 — ảnh QR public /qr/{token}.png (từ Redis, hết hạn cùng QR)
        ├── app/partners/            # P3.5 — /partners (card), /partners/new, /partners/{id} (form, test, kích hoạt, lịch sử)
        ├── app/connectors/ + app/api/internal/connectors/ # P7.1 — Connector Manager: danh sách, tải gói plugin, bật / tắt, kiểm tra sức khoẻ, gỡ (server/services/connector.service.ts, components/ph/ConnectorsClient.tsx + ConnectorUpload.tsx)
        ├── app/api/ipn/plugin/[code]/ + app/pay/plugin/[code]/return/ # P7.1 — IPN / return chung cho plugin (server/routes/plugin-ipn.ts)
        ├── app/audit-log/ + app/api/internal/audit-logs/ # P7.2 — nhật ký hệ thống + giao dịch: lọc, xem raw (RawDataModal), xuất CSV / Excel (server/routes/audit.ts, server/services/audit.service.ts); app/api/auth/session/ ghi đăng nhập
        ├── app/notifications/ + app/api/internal/notifications/ # P7.3 — trung tâm thông báo + cấu hình kênh / ngưỡng (server/routes/notification.ts, server/services/notification.service.ts, components/ph/NotificationCenter.tsx); chuông realtime components/ph/NotificationBell.tsx (PHHeader)
        ├── services/queue/          # connection.ts (BullMQ `{ connection, prefix }` — P7.4 cluster), maintenance.ts (P7.4 — job scheduler định kỳ "payhub-maintenance": outbox, expiry, health, retention, archive), roles.ts (WORKER_QUEUES / WORKER_CONCURRENCY_*)
        ├── server/services/archive.service.ts + lib/archive.ts # P7.4 — chuyển GD cũ sang `transactions_archive` (partition theo tháng), đọc fallback, xoá partition hết hạn
        ├── lib/txn-list-cache.ts    # P7.4 — cache Redis danh sách GD theo phiên bản (bump trong `publishEvent`)
        ├── scripts/load-test.ts + scripts/partition-transactions.sql # P7.4 — đo tải (api / webhooks / recon / cleanup); phân tích + DDL partition / archive cho DBA
        ├── scripts/backup.sh + restore.sh + backup-verify.sh + backup-cron.sh + backup-lib.sh + backup-files.ts # P7.5 — backup DB + tệp (mã hoá, off-site, giữ 30 ngày), khôi phục, restore test, lịch hằng ngày (service compose `backup`, image target `ops`)
        ├── server/routes/health.ts + server/services/health.service.ts # P7.5 — `/api/v1/health` (ok / degraded / down), `/api/health` (readiness), `/api/health/live`
        ├── services/monitor.ts + lib/uptime.ts # P7.5 — uptime monitor (PagerDuty / email, % uptime, ngân sách 99,9 %) → `dist/monitor.mjs`
        ├── lib/sentry.ts + instrumentation.ts + lib/heartbeat.ts + server/middleware/degrade.ts # P7.5 — báo lỗi Sentry (envelope, che secret), heartbeat worker / realtime, lỗi hạ tầng → 503
        ├── services/notification/   # P7.3 — events.ts (8 sự kiện + mặc định, dùng được ở client), sender.ts (notify, ngưỡng IP đáng ngờ, dọn 30 ngày); server/jobs/notificationQueue.ts (BullMQ "payhub-notification": email)
        ├── services/audit/          # P7.2 — logger.ts (recordAudit, withAudit, sanitize, purge 90 ngày), snapshots.ts (trạng thái trước khi sửa)
        ├── examples/connector-plugins/demopay/ # P7.1 — plugin mẫu (plugin/manifest.json + index.mjs) + PSP giả mock-server.mjs (:4510)
        ├── app/api/internal/partners/ # P3.5 — CRUD, /test, /status, /logs (JWT + role)
        ├── app/api/internal/webhooks/ + webhook-logs/ # P3.6 — CRUD, ping, status, rotate-secret, stats; lịch sử, chi tiết, replay
        ├── app/api/internal/routes/ # P3.8 — GET mặc định, GET/PUT /{merchantId} (ưu tiên đối tác), DELETE circuits/{partnerId} (server/routes/route-config.ts)
        ├── app/api/v1/transactions/[id]/refund/ # P5.3 — hoàn tiền merchant (handler ở server/routes/refund.ts)
        ├── app/api/internal/transactions/[id]/{refund,refunds}/ + app/api/internal/refunds/[id]/{check,resolve}/ # P5.3 — hoàn tiền admin, lịch sử, hỏi lại đối tác, xác nhận thủ công
        ├── app/api/internal/reconciliation/ # P5.4 — đợt đối soát (list / chạy API / import file / partners / {id} / details / export) — handler ở server/routes/reconciliation.ts
        ├── app/reconciliation/      # P5.4 — UI đối soát (ReconciliationClient → ReconciliationTable + ReconciliationDetail)
        ├── app/api/internal/reports/ # P5.5 — options / transactions / revenue / reconciliation (+ /discrepancies) / export?type=&format= — handler ở server/routes/reports.ts
        ├── app/reports/             # P5.5 — UI báo cáo 3 tab (ReportsClient → TransactionReport, RevenueReport, ReconciliationReport; ReportControls, ReportBarChart, report-api.ts)
        ├── app/webhooks/            # P3.6 — UI thống kê, endpoint, lịch sử gửi + replay
        ├── app/api/internal/disputes/ + transactions/[id]/disputes/ # P5.6 — tra soát: list / tạo / chi tiết / PUT kết quả / submit / check / attachments (handler ở server/routes/dispute.ts)
        ├── app/disputes/            # P5.6 — /disputes (DisputesClient), /disputes/{id} (DisputeDetailClient); form + lịch sử trong chi tiết GD (DisputeForm, DisputeHistory, dispute-api.ts)
        ├── lib/                     # db.ts, redis.ts, events.ts (publishEvent, canReceive), crypto.ts (AES-256-GCM), hmac.ts (chữ ký merchant), api-keys.ts, refund.ts (P5.3 — quy tắc hoàn tiền thuần + DTO), report.ts (P5.5 — khoảng ngày VN, kỳ so sánh, nhóm ngày/tuần/tháng, dựng báo cáo thuần, CSV), dispute.ts + dispute-mail.ts (P5.6 — quy tắc tra soát thuần, kiểm tệp, DTO, mẫu email), storage.ts (P5.6 — MinIO/S3 SigV4 hoặc thư mục local), mail.ts (P5.6 — SMTP / log); P6.7 — auth-client.ts (giống BizOne), session-client.ts (`oidc` + cookie `ph_session`, `adminFetch`), page-session.ts (`pageSession()` — kiểm phiên của page server)
        ├── server/jobs/             # expireTransactions, expireQrCodes, syncPendingPayments (P5.1 — query PSP khi mất IPN), syncPendingRefunds (P5.3 — hỏi lại hoàn tiền bất đồng bộ), dailyReconciliation (P5.4 — job 00:00 + processor queue "payhub-reconciliation")
        ├── server/services/         # transaction.service, stateMachine, payment.service (P3.3: initiate + apply IPN), qr.service (P3.4), partner.service (P3.5), webhook.service (P3.6: outbox, CRUD, replay, stats), dashboard.service (P3.7: số liệu + cảnh báo, cache Redis 15 s), refund.service (P5.3: hoàn tiền, outcome, check / resolve), reconciliation.service (P5.4: phía Hub, tra cứu đối tác, chạy / đọc / xử lý đợt), reconciliationExport (Excel / PDF), report.service (P5.5: tổng hợp SQL 3 báo cáo), reportExport (P5.5: tài liệu → Excel / PDF / CSV), pdf.ts (nạp pdfmake + font dùng chung), dispute.service (P5.6: tạo / gửi đối tác / đóng tra soát, tệp đính kèm, email kết quả)
        ├── services/
        │   ├── connectors/          # P3.3 — types.ts (DTO), registry.ts (built-in + plugin), vnpay/ (index.ts, vnpay.util.ts); P5.1 — momo/; P5.2 — zalopay/; P7.1 — interface.ts (IConnector), manifest.ts (Zod + semver), package.ts (zip + chữ ký Ed25519), sandbox.ts + sandbox-host.mjs (tiến trình riêng; bản nhúng sandbox-host-source.ts sinh bằng `embed-host`), loader.ts (catalog hot-plug), plugin-connector.ts (proxy + kiểm dữ liệu trả về)
        │   ├── routing/             # P3.8 — routeMap.ts (payment_method → connector), routeEngine.ts (ưu tiên merchant, fallback, circuit breaker)
        │   ├── qr/vietqr.ts         # P3.4 — payload EMVCo/VietQR (NAPAS 247), CRC16, render PNG 200/300/500
        │   ├── reconciliation/      # P5.4 — engine.ts (so khớp thuần), statement.ts (đọc sao kê CSV/XLSX), queue.ts
        │   ├── queue/connection.ts  # kết nối BullMQ
        │   ├── webhook/             # P3.6 — sender.ts (ký HMAC, chặn SSRF), queue.ts (BullMQ, backoff), deliver.ts (processor worker)
        │   ├── dispute/queue.ts     # P5.6 — BullMQ "payhub-dispute" (email kết quả tra soát, worker)
        │   └── worker.ts            # process worker (BullMQ)
        ├── server/ws/server.ts      # process realtime: WebSocket :4001/ws (JWT + role, lọc theo merchant), relay Redis "payhub:events"
        ├── server/ws/dashboard.ts   # P3.7 — DashboardRelay trong process realtime: `dashboard:stats` + `dashboard:refresh`
        ├── app/dashboard/ + app/api/internal/dashboard/ # P3.7 — UI dashboard; GET ?period=today|7days|30days
        ├── components/ph/Dashboard*.tsx, RevenueChart, PaymentMethodPie, RecentTransactions, TopMerchants # P3.7 (biểu đồ SVG thuần)
        ├── components/ph/RefundForm.tsx, RefundHistory.tsx, refund-api.ts # P5.3 — form hoàn tiền + thẻ / lịch sử hoàn tiền trong TransactionDetail
        ├── server/middleware/       # apiAuth.ts (API key + HMAC), adminAuth.ts (role admin/viewer), idempotency.ts
        ├── scripts/create-api-key.ts # `npm run apikey:create -- <MERCHANT_CODE>`
        ├── scripts/connector-plugin.mjs # P7.1 — keygen / pack (ký gói) / verify / embed-host
        ├── tests/                   # Vitest (`npm test`): stateMachine, hmac, security, webhook, dashboard…
        ├── hooks/  types/  public/
        ├── Dockerfile               # 1 image cho 3 process (app / dist/worker.mjs / dist/server.mjs)
        └── docker-compose.yml       # project "bizone-payhub": app, worker, realtime, db, cache
```

### Chạy BizOne app (`source/bizone`)

| Lệnh | Mô tả |
|------|-------|
| `npm run dev` | Dev server port 3000 (DB dev: `bizonedb` trên MariaDB local 3306) |
| `npm run build` / `npm start` | Build & chạy production |
| `npm run lint` / `npm run typecheck` / `npm run format` / `npm test` | ESLint / tsc / Prettier / Vitest |
| `docker compose --env-file ../../.env.development up -d --build` | app + MariaDB 10.11 (host 3307) + Redis (host 6380); `APP_PORT=3010` để đổi port app. P6.6: mật khẩu DB / Redis bắt buộc lấy từ env file (`DB_PASSWORD`, `REDIS_PASSWORD`) |
| `npm run db:push` / `db:migrate` / `db:seed` / `db:studio` | Prisma: đồng bộ schema / chạy migration / seed dữ liệu mẫu / Prisma Studio |
| `npm run dev:realtime` / `npm run dev:worker` | POS WebSocket (port `POS_WS_PORT`, mặc định 3002) / BullMQ worker (tsx watch, đọc `.env.local`) |
| `npm run build:jobs` | Bundle ESM `dist/pos.mjs` + `dist/worker.mjs` (chạy `node --env-file=.env.local dist/pos.mjs`) |

**Lưu ý POS realtime**: token gửi qua subprotocol `new WebSocket(url, ["bizone-pos", token])` + `?tenant=`; giỏ hàng lưu Redis `pos:cart:{sessionId}`, mọi thay đổi publish `bizone:pos:{sessionId}`. Mutation POS dùng `posPermissionProcedure` (300 req/phút). Bundle phải là ESM vì Prisma 7 client dùng `import.meta.url`. UI POS (P2.6) cần cả `npm run dev` và `npm run dev:realtime`; QR chuyển khoản lấy tài khoản từ `store_config` (`bank_bin`, `bank_account_no`, `bank_name`, `bank_account_name`).

**Lưu ý multi-tenant (QA-1)**: mỗi tenant một database. `TENANT_DATABASES="tenant_demo=bizonedb,…"` (host/credential lấy từ `DATABASE_URL`); tenant không có trong danh sách → 403. `getPrisma()` chỉ chạy trong `runWithTenant()` (tRPC, POS WS, worker, SSE đã bọc sẵn) — code mới ở entry point khác (route handler, job, script) phải tự bọc, dùng `getPrismaForTenant()` cho script/health. Key/kênh Redis phải có tenant (`pos:cart:{tenant}:{session}`, `bizone:pos:{tenant}:{session}`, `bizone:low-stock:{tenant}`); job BullMQ mang `tenantId`. Seed: `SEED_TENANT_ID=<tenant> npm run db:seed`.

**Lưu ý audit & lỗi (QA-2)**: mutation tRPC mới có nghiệp vụ → thêm 1 dòng vào `AUDIT_ROUTES` (`server/middleware/auditLog.ts`); middleware `auditMutations` tự ghi `user_id` (`resolveDbUserId`), IP, input rút gọn. Thao tác có đường vào ngoài tRPC (WebSocket, worker) tự gọi `recordAudit()` trong service (như `invoice.service`). Lỗi nghiệp vụ luôn `bizoneError(code, msg)` (`lib/errors.ts`) → 400/404/409, không `throw new Error`. Cột `created_by`/`updated_by` lấy từ `resolveDbUserId(ctx.user)`, không `Number(ctx.user.id)` (sub là UUID). Ngày nghiệp vụ theo giờ VN: `lib/vn-time.ts` (`vnDayRange`, `vnDateKey`), không `setHours`. Cache dashboard `dashboard:{tenant}:*` TTL 20 s.

**Lưu ý nhân viên & phân quyền (P4.1)**: nhân viên = hồ sơ `users` (DB tenant) + tài khoản Keycloak tạo qua service account `bizone-api` (`lib/keycloak-admin.ts`; cần `realm-management` view/query/manage-users + mapper "client roles", đã có trong realm JSON). Mọi thao tác trên tài khoản Keycloak có sẵn phải `assertTenant`. Danh mục quyền `module.action` ở `lib/permissions.ts` (seed dùng chung), mỗi quyền mở 1 capability `Permission`; vai trò hệ thống ⇔ realm role `bizone-*`, vai trò tuỳ chỉnh kiểm từ DB trong `enforcePermission` (cache `rbac:{tenant}`, gọi `invalidateStaffAccess()` khi đổi vai trò/quyền/trạng thái). Procedure cho nhân viên tự thao tác dùng `staffSelfProcedure`. Hoa hồng là dữ liệu dẫn xuất: luồng nào đổi doanh thu HĐ phải gọi `enqueueCommissionRecalc(userId, invoice.createdAt)`.

**Lưu ý báo cáo (P4.2)**: mọi số liệu bán hàng tính ở mức dòng HĐ trong `report.service.ts` (`linesSql`): HĐ `active`/`refunded`, chiết khấu HĐ chia theo dòng, trả hàng trừ theo ngày HĐ — báo cáo mới nên dùng lại `linesSql`/`grouped` thay vì tự cộng. Xuất PDF/Excel chạy trong worker (`npm run dev:worker` khi dev); `pdfmake` để `--external` trong `build:jobs` (font Roboto đọc từ `node_modules`), code Next không được import `reportExportWorker.ts`/`reportExport.service.ts`.

**Lưu ý nhà cung cấp (P4.3)**: nhận hàng (`purchaseOrder.receive`) trong 1 DB transaction tạo phiếu kho `purchase_receipt` đã `confirmed` (`reference_type='purchase_order'`), cộng tồn/lô, tăng `received_quantity` và công nợ `supplier_debts` của đơn (1 dòng/đơn, = giá trị đã nhận, CK đơn + thuế chia theo tỷ lệ) — không đi qua `createTransaction`/`confirmTransaction`. Thao tác trên đơn khoá `SELECT … FOR UPDATE` dòng đơn, thanh toán khoá dòng NCC. Tính tiền dùng chung `lib/supplier/calc.ts` (server + form). Quyền: `supplier:read` / `supplier:write` / `supplier:manage_po` (gồm nhận hàng, thanh toán). Lỗi Zod của mọi router giờ trả câu đọc được (`errorFormatter`, #64).

**Lưu ý khuyến mãi (P4.4)**: mọi giá POS đi qua `quoteCart` (`pricing.service.ts`): `loadCartLines` → `loadPromoContext` + `applyPromotions` (`lib/pos/promotions.ts`: flash sale → combo → mua X tặng Y, mỗi đơn vị 1 khuyến mãi, dòng quà `gift-{id}` sinh lại mỗi lần) → `computeCart` (CK tay sau khuyến mãi → hạng → mã/voucher). Tạo HĐ ghi `promotion_usage` + tăng suất flash/combo có điều kiện; **huỷ HĐ** gọi `releasePromotionUses` + mở lại voucher — luồng mới đổi/huỷ HĐ phải làm tương tự. Điều kiện mã trong `coupon_conditions`: `auto_apply`, `rankings`, `category_ids`. Voucher = mã riêng dẫn tới mã gốc (`coupon_usage.voucher_id`). Giờ nhập từ `datetime-local` là giờ VN (validator thêm `+07:00`). Flash sale bật/tắt theo `start_time`/`end_time`, cột `status` chỉ đồng bộ khi đọc.

**Lưu ý POS nâng cao (P4.5)**: thẻ/QR qua Payment Hub = `pos_payment_intents` (`merchant_txn_id = BZ-{tenant}-{id}`; webhook `/api/webhooks/payhub` hoặc poll `pos.payhubStatus` → `success`); dòng thanh toán mang `intentId` được kiểm + gắn **một lần** trong transaction (`validateIntentPayments` / `consumeIntents`) — luồng mới nhận tiền POS phải đi qua `prepareSale` (`invoice.service`). Cấu hình `PAYHUB_API_KEY/SECRET/WEBHOOK_SECRET` (placeholder `dev-…` = tắt), route `PAYHUB_QR_METHOD`/`PAYHUB_CARD_METHOD`. Đổi hàng / giao đơn đặt trước = hoá đơn thường + dòng cấn trừ `exchange` / `deposit` (`CREDIT_METHODS`, không nhận từ client; tổng kết ca tách khỏi tiền thu); cọc nằm ở `preorders` (không doanh thu, không trừ tồn tới khi giao). Đơn chờ tách/gộp: Redis `pos:held:{tenant}:{session}`, chỉ qua WS. Màn hình khách khác máy: PIN (Redis `pos:pair:pin:*`, 5 phút) → token `pdt_…` (băm SHA-256, 16 giờ, chỉ đọc 1 ca) dùng làm subprotocol WS. WS kiểm `getStaffAccess` khi kết nối / mỗi lệnh ghi / mỗi 60 s; QA-3: quyền theo ca `sessionAccess` (`lib/pos/access.ts`) — chi nhánh của ca phải trong phạm vi, chỉ chủ ca / quản lý chi nhánh được ghi. Thao tác POS mới nhận `PosActor` (có `branchIds`) phải `assertActorBranch` bản ghi; đọc theo id ở router phải `assertBranch`. Bán / trả hàng gọi `lockOpenSession(tx, sessionId)` trong transaction. In ESC/POS bỏ dấu; mặc định in trình duyệt.

**Lưu ý đa chi nhánh (P4.6)**: mọi procedure dùng `permissionProcedure`/`posPermissionProcedure` có `ctx.branch = { current, allowed, canAll }` (`server/middleware/branchScope.ts`, từ header `X-Branch-ID` — client gửi qua `apiContext` theo lựa chọn ở thanh trên, lưu `localStorage["bizone:branch"]`). Danh sách / báo cáo mới có dữ liệu theo chi nhánh: lọc bằng `branchFilter(ctx.branch, input.branchId)` (null = tất cả), thao tác theo id thì `assertBranch` / `assertWarehouse` / `assertInventoryTransaction`; dữ liệu theo kho dùng `scopeWarehouseIds` (kho `branch_id NULL` = kho chung). Cache có số liệu theo chi nhánh phải mang chi nhánh trong key (như `dashboard:{tenant}:{branch|all}:*`). Cấu hình đọc bằng `effectiveConfig(branchId, keys)` (`branch.service`, `branch_configs` → `store_config`). Đổi chi nhánh/phân công: `invalidateBranchCache()` + `invalidateStaffAccess()`. Dữ liệu nhân viên theo chi nhánh: `scopedStaffIds(scope)`; bản ghi chung (`branch_id NULL`) sửa bằng `assertBranchOrAll` (chỉ quản trị viên). Rate limit theo IP dùng `clientIp()` (`lib/client-ip.ts`, tin header chỉ khi `TRUST_PROXY=true`). Sản phẩm, khách hàng, NCC, khuyến mãi dùng chung (#80).

**Lưu ý thông báo (P4.7)**: sự kiện mới gọi `notify({ type, title, content, link, branchId, userId?, vars, dedupeKey })` (`notification.service`, không bao giờ ném lỗi) — khai báo loại trong `lib/notifications/events.ts` (`audience` = capability được xem, `null` = gửi riêng 1 user; mẫu email/SMS mặc định, `variables`, `options`). `notify` lưu `notifications` (dedupe key unique → 1 lần), publish Redis `bizone:notify:{tenant}` (process realtime đẩy `notification:new` qua WS `/ws/notifications`, subprotocol `["bizone-notify", token]`, lọc theo `isVisibleTo`: audience + chi nhánh + tắt riêng) và xếp job `deliver` cho worker gửi email/SMS/Web Push (mỗi tin 1 dòng `notification_deliveries`; thử lại chỉ gửi tin lỗi). Kênh theo sự kiện ở `notification_settings` (không có dòng = mặc định trong code). Nhà cung cấp theo env: `SMTP_*` (trống = `log`), `SMS_PROVIDER=http` + `SMS_GATEWAY_URL` (mặc định `log`, SMS bỏ dấu trừ `SMS_UNICODE=true`), `VAPID_*` (trống = tắt push). Email báo cáo (`reportMail.service`) chỉ chạy trong worker. Thông báo + log gửi giữ 30 ngày. Seed không ghi đè mẫu đã có (cửa hàng tự sửa mẫu).

**Lưu ý kế toán (P4.8)**: số dư quỹ (`cash_funds.balance`) chỉ đổi qua `postMovement` (`cashFund.service`) trong DB transaction — khoá `SELECT … FOR UPDATE` dòng quỹ, ghi `fund_transactions` (số dư trước / sau), chi vượt số dư → 409. Biến động chỉ thêm: sửa / huỷ phiếu ghi biến động đảo (`record_reversal`), phiếu huỷ giữ `status = cancelled`. Phiếu thu chi (`revenue_expense_records`, mã `PT/PC + yymmdd + 4 số`) có `type` riêng (danh mục `both` dùng cho cả hai). Nghiệp vụ khác thu / chi tiền phải gọi `postAutoRecord(tx, …)` trong transaction của mình với `reference_type` (hiện có: thanh toán NCC → phiếu chi `expense_purchase`, khách trả nợ → phiếu thu `revenue_debt_collection`; nhận `fundId` tuỳ chọn) — phiếu tự động không sửa / huỷ ở sổ thu chi. Lời lỗ = doanh thu thuần + giá vốn từ hoá đơn (`salesTotals` / `salesByPeriod` của `report.service`) + thu khác − chi phí; danh mục `revenue_sales`, `revenue_debt_collection`, `expense_purchase` (và con) không tính lời lỗ (`NON_PNL_CATEGORY_CODES`), chỉ vào dòng tiền. Tiền bán hàng POS vào quỹ khi "nộp tiền ca" (`depositSession`, mỗi ca 1 lần). Quyền: `accounting:read` / `fund` / `revenue_expense` / `debt` (admin + manager); `fundOptions` mở thêm cho `supplier:manage_po`, `crm:manage_debt` (`permissionProcedure` nhận mảng = một trong các quyền). Quỹ `branch_id NULL` = quỹ chung; phiếu không chi nhánh chỉ hiện ở "Tất cả chi nhánh".

**Lưu ý bảo mật (P6.6)**: `proxy.ts` của 2 app (và storefront) là chốt chặn chung: ép HTTPS khi `FORCE_HTTPS=true` (308, trừ `/api/health`; `X-Forwarded-Proto/Host` chỉ tin khi `TRUST_PROXY=true`), header kiểu Helmet + CSP (`lib/security/http.ts` — **3 bản giống hệt**, sửa một bản thì chép sang 2 bản kia; test so khớp hash), CORS whitelist `CORS_ALLOWED_ORIGINS` (trống = cùng origin) và **chặn POST/PUT/PATCH/DELETE từ origin khác** (CSRF; trừ đường partner gọi server-to-server: webhooks, IPN, back-channel), rate limit Redis theo `lib/security/rate-rules.ts` (auth 10/phút/IP, API khác 100/phút/người; tRPC tự giới hạn general / POS; 429 có `Retry-After`), khoá IP gửi token giả (20 lần / 15' → khoá 15', chỉ khi biết IP — `TRUST_PROXY`). CSP BizOne / Payment Hub giữ `script-src 'unsafe-inline'` vì static shell PPR không mang nonce được (quyết định P6.6) — phần còn lại khoá chặt: `connect-src` chỉ self + Keycloak + WS realtime (`CSP_CONNECT_SRC` thêm origin), `frame-src/frame-ancestors/object-src 'none'`; storefront dùng nonce chặt. Script / fetch mới tới origin khác → thêm vào CSP, không nới `default-src`. Route cần body > 10 MB (proxy đệm tối đa 10 MB) → đặt dưới `/api/uploads/*` (ngoài matcher của proxy) và **tự làm lại** các kiểm của proxy như `api/uploads/products/route.ts`; tệp tải lên luôn qua `lib/upload.ts` (`readBodyLimited` + `validateUpload` — loại theo nội dung, không tin tên / Content-Type). Link do người dùng nhập: `z.url({ protocol: /^https?$/ })` (không `z.string().url()` — nhận cả `javascript:`); URL server tự gọi (push endpoint…) phải có allowlist host (SSRF); URL người dùng nhập mà server tải về (ảnh SP lên sàn…) đi qua `safeFetch` (`lib/security/ssrf.ts`: chặn IP nội bộ ngay ở `lookup`, kiểm lại mỗi redirect, cắt body khi đọc; host nội bộ hợp lệ = `APP_URL`, MinIO, `OUTBOUND_TRUSTED_HOSTS`). Bí mật lưu DB: `encryptSecret` (`lib/crypto.ts`). Phân quyền nhân viên (#98): mọi thao tác trên nhân viên / vai trò đi qua `staffPrivilege.service` — quyền của nhân viên đích = `user_roles` **+ realm role Keycloak** (admin seed không có dòng `user_roles`). Brute force đăng nhập: Keycloak 3 realm `failureFactor 5`, khoá 900 s; API key / chữ ký sai ở Payment Hub: 5 lần → khoá 15' (`registerFailure` / `lockoutRemaining` trong `lib/rate-limit.ts`). Back-channel logout: client `bizone-frontend` / `payhub-admin-console` khai `backchannel.logout.url` = `{APP_URL}/api/auth/backchannel-logout` (dev: `host.docker.internal`). Mutation tRPC mới phải vào `AUDIT_ROUTES` hoặc `SELF_AUDITED_MUTATIONS` / `PERSONAL_MUTATIONS` (`tests/audit-coverage.test.ts` bắt). Compose không còn mật khẩu mặc định → `--env-file`. Kiểm thử lại: `scripts/security/pentest.mjs`.

**Lưu ý hiệu năng (P6.5)**: cache Redis dùng `cached(ns, suffix, load)` / `invalidate(ns)` của `lib/cache.ts` — vùng (`CACHE_TTL`): `dashboard` 20 s, `products` 5' (`product.list`, `productSearch`), `salesHistory` 6 h (báo cáo các ngày đã qua), `storeCatalog` 15 s (Store API website); khoá `cache:{tenant}:{ns}:v{ver}:{suffix}`, xoá vùng = `INCR …:ver` (không `SCAN`), `suffix` phải chứa mọi tham số (`stableKey(input)`), Redis lỗi → tính trực tiếp. Báo cáo bán hàng (`report.service`): `periodGroups` = các ngày trước hôm nay (cache) + hôm nay (truy vấn trực tiếp), cộng theo khoá — số liệu mới phải **cộng được theo hoá đơn**; tổng kỳ / theo tháng cộng từ dòng theo ngày. **Luồng nào sửa hoá đơn của ngày trước** (huỷ, trả, đổi…) phải gọi `refreshDashboard(invoice.createdAt)` (hoặc `invalidate("salesHistory")`); ghi SP / danh mục gọi `invalidateProductCache({ history })` (`history` khi đổi danh mục / giá vốn). Index phủ báo cáo `idx_inv_report` / `idx_ii_report` / `idx_ip_report` — truy vấn mới trên `invoices` theo ngày nên lọc `created_at` + `status` trước. Client **không import giá trị** từ file có schema Zod ở cấp module (`lib/validators/*`, `lib/omni/website.ts`, `marketplace-config.ts`) — chỉ `import type`, hằng / nhãn để file riêng (bundle mỗi trang ≤ 200 KB gzip; nền React + Next ≈ 125 KB). Hộp thoại ít dùng nạp bằng `next/dynamic` + mount khi mở (như POS). Tránh relation filter của Prisma trên bảng lớn (`invoice: { status }`, `customer: { fullName }`) — lấy id trước hoặc `$queryRaw` JOIN. Đo lại: `scripts/perf/README.md`.

**Lưu ý Prisma 7**: model PascalCase + `@@map` về tên bảng snake_case của `database/schema.sql`. Dùng `getPrisma()` từ `lib/prisma.ts`; import type từ `@/generated/prisma/client`. Đổi schema → tạo migration mới `prisma/migrations/NNNN_tên/` (4 chữ số, số kế tiếp — Prisma áp theo thứ tự chữ cái; `tests/migrations.test.ts` bắt; `migrate dev` đặt tên theo timestamp → đổi lại). Áp migration bằng `npm run db:migrate` (đổi tên dòng `_prisma_migrations` cũ `2_x` → `0002_x` rồi `migrate deploy`), **không** gọi thẳng `npx prisma migrate deploy`; không sửa nội dung `migration.sql` đã áp (checksum). `rename-migrations.sql` 2 app giống hệt nhau. Sau `prisma generate` phải khởi động lại `npm run dev` / `dev:realtime` / `dev:worker` đang chạy — tiến trình cũ giữ Prisma client cũ (lỗi `Unknown argument` với cột mới, QA-3). Ghi đè DB đích bằng biến shell: `DATABASE_URL=... npx prisma ...`.

**Lưu ý Omni — sàn TMĐT (P6.2)**: Shopee (Open Platform v2) / Lazada (Open Platform VN) qua `MarketplaceConnector` (`server/services/omni/marketplace/types.ts`, `registry.ts`) — sàn mới (TikTok P6.3) thêm connector + vào `MARKETPLACES`. Ứng dụng của BizOne trên sàn lấy từ env (`SHOPEE_PARTNER_ID/KEY`, `SHOPEE_API_URL`, `SHOPEE_PUSH_URL` = URL push đã khai trên console — nằm trong chữ ký push; `LAZADA_APP_KEY/SECRET`, `LAZADA_API_URL`, `LAZADA_AUTH_URL`), mỗi shop uỷ quyền bằng OAuth: `omni.connect` tạo `state` (Redis `omni:oauth:*` 10', mang tenant + user + băm của cookie `bz_oauth_{kênh}` mà nút "Kết nối" ghi vào trình duyệt admin — callback thiếu cookie bị từ chối, QA-5 #160) → sàn trả về `/api/omni/oauth/{code}/callback` (public) → lưu token **mã hoá** `OMNI_TOKEN_KEY` (`enc:v1:`, không đổi khoá khi đã có shop) trong `channel_connections` (`shop_id` = Shopee shop_id / Lazada seller_id, `connected_by` = người ghi hoá đơn đơn sàn hoàn thành). Mọi lệnh gọi sàn đi qua `withShop(ch, fn)` (token sắp hết → làm mới dưới khoá Redis có chủ — không bao giờ làm mới khi không giữ khoá, refresh token Shopee dùng 1 lần; sàn từ chối → làm mới + thử lại 1 lần, vẫn lỗi → `last_error` `AUTH:` = "cần kết nối lại" + `sync_failed`). Push của sàn: `/api/webhooks/{shopee|lazada}` kiểm chữ ký, shop → tenant (`findShopTenant`, cache `omni:shop:*`), xếp job — không gọi sàn trong request. Cấu hình kênh JSON `MarketplaceConfig` (chi nhánh nhận đơn — tồn đẩy lên = kho đầu tiên của chi nhánh, % tăng giá làm tròn lên 100₫, số giữ lại, `categoryMap` danh mục BizOne → danh mục lá của sàn, con thừa hưởng cha). Listing: `channel_product_mapping` 1 dòng / biến thể (`channel_product_id` = item, `channel_model_id` = model / SkuId, `sync_status`, `last_error`); chọn SP → dòng `pending` → worker tạo listing (tải ảnh lên sàn, 1 tầng phân loại). **Giá / tồn đồng bộ theo chênh lệch** mỗi 10 s (`syncAllChannelStock` so `channel_price` / `channel_stock` với giá bán, tồn kho hiện tại) nên mọi luồng đổi tồn (POS, website, phiếu kho, chuyển kho, kiểm kê, đơn sàn) lên sàn < 30 s mà không cần gắn hook — luồng mới **không** phải gọi gì thêm; đặt `channel_price = NULL` để buộc đẩy lại. Đơn sàn (`orderSync.service`): push + quét 2' (`last_order_sync_at`, chồng 5') + tập thử lại Redis `omni:retryz:*` (sorted set, bỏ sau 7 ngày kể từ lần lỗi đầu — QA-5); 1 đơn BizOne / đơn sàn (unique `order_channel_mapping(channel_id, channel_order_id)`), mã `SHP-{order_sn}` / `LZD-{order_id}`, dòng khớp theo listing rồi theo SKU (không khớp → không tạo, `sync_failed`), khách không gắn CRM, **trừ tồn ngay** (kho không đủ → vẫn nhập, không trừ tồn, cảnh báo; lúc hoàn thành vẫn thiếu → vẫn ghi hoá đơn, không trừ tồn, ghi chú — QA-5 #153), trạng thái chỉ tiến (`plannedTransition`): huỷ → `cancelOrderNow`, hoàn trả → nhả tồn, hoàn thành → `completeOrderFrom` (hoá đơn `online`, PT `shopee`/`lazada` trừ COD), trả hàng sau hoàn thành → thông báo xử lý tay (#131). BizOne không đẩy trạng thái đơn ngược lên sàn.

**Lưu ý Omni — TikTok Shop + Facebook / Instagram (P6.3)**: cùng hợp đồng connector P6.2; khác biệt nền tảng ở `MARKETPLACE_FEATURES` (`lib/omni/marketplace.ts`: `categories` / `orders` / `uploadsImages` / `linksToWebsite`) — service / UI đọc cờ này, không rẽ nhánh theo mã kênh; danh sách kênh dùng `MARKETPLACES` / `ORDER_MARKETPLACES`, tên env thiếu ở `PLATFORM_ENV`. `channel_connections.shop_ref` = handle gửi kèm shop id (TikTok `shop_cipher`, Meta business id) — có trong `ShopContext`. **TikTok Shop** (API 202309, env `TIKTOK_APP_KEY/SECRET/SERVICE_ID`, `TIKTOK_API_URL`, `TIKTOK_AUTH_API_URL`, `TIKTOK_AUTHORIZE_URL`): ký `HMAC(secret, secret + path + tham số sắp xếp + body + secret)`, token header `x-tts-access-token`, redirect URL cố định trên Partner Center; mọi listing có SKU id TikTok (`channel_model_id`), tồn theo kho bán mặc định; line item 1 dòng / đơn vị (gộp theo SKU); webhook `Authorization = HMAC(secret, app_key + body)`; mã đơn `TTS-{id}`, PT hoá đơn `tiktok`. **Facebook / Instagram** (env `FACEBOOK_APP_ID/SECRET`, `FACEBOOK_GRAPH_URL`, `FACEBOOK_OAUTH_URL`): catalog Meta (`shop_id` = catalog id), token dài hạn ~60 ngày không có refresh token (hết hạn → kết nối lại), mọi lệnh gọi kèm `appsecret_proof`, đăng / cập nhật qua `items_batch` (retailer id = SKU, `item_group_id` = SKU SP), ảnh = URL công khai, **link = trang SP website (P6.1) + `utm_source=facebook`** — cần kênh Website đã cài; không có API đơn. **Nguồn đơn website**: storefront `proxy.ts` lưu `utm_source` vào cookie `bz_src` (7 ngày) → `source` khi đặt đơn → `orders.source` (chỉ giá trị trong `ORDER_SOURCES` qua `normalizeOrderSource`); hiển thị bằng `channelLabel(order)` ("Website · Facebook"); đơn FB / IG = đơn website có `source` ∈ `META_SOURCES`. Zalo OA Mini App chưa làm (#85).

**Lưu ý Omni — website (P6.1)**: website là app riêng `source/storefront` (:3100), **không có DB** — mọi dữ liệu đọc / ghi qua Store API BizOne `/api/store/v1/*` (`server/store/api.ts`, public trong `proxy.ts`). Xác thực bằng store key `bzs.{tenant}.{secret}` (header `X-Store-Key`; tạo ở `/omni`, hiện 1 lần, DB chỉ lưu SHA-256 trong `channel_connections.access_token`, `channel_code='website'`, cấu hình JSON `WebsiteConfig` ở `config`); website map sub-domain → key bằng `STORE_KEYS`. Khách: `X-Customer-Token` `cst_…` (Redis `store:sess:{tenant}:{sha256}`, 30 ngày); tài khoản = `customer_accounts` gắn khách CRM theo SĐT (đăng ký cần OTP SMS — `STORE_OTP_DEV_ECHO=true` chỉ dev, trả mã khi `SMS_PROVIDER=log`), sai mật khẩu 5 lần → khoá 15 phút. Giá luôn qua `quoteCart(…, "website", { fee })` — mã có `applicable_channels` phải chứa `website`/`online`, `free_shipping` giảm phí ship; ưu đãi hạng chỉ khi đăng nhập (khách vãng lai giá thường, đơn vẫn gắn khách CRM theo SĐT). Đặt đơn (`storeOrder.service`, `Idempotency-Key` bắt buộc): đơn `channel='website'`, chi nhánh = chi nhánh của kênh (#82), **trừ tồn ngay** ở kho đầu tiên của chi nhánh (`orders.stock_warehouse_id`), giữ mã / KM bằng `coupon_usage.order_id` / `promotion_usage.order_id` (`invoice_id` NULL). Huỷ / hoàn trả đơn → `releaseOrderHoldings` (trả tồn, nhả mã + KM, 1 lần). **Hoàn thành** đơn (`order.updateStatus completed`) → `writeOrderInvoice`: hoá đơn `invoice_type='online'`, không ca, doanh thu = `total − shipping_fee` (#61 — báo cáo / dashboard / lời lỗ tự cộng), tích điểm, đơn chưa trừ tồn thì trừ lúc này, COD → `paid`. Thanh toán online: `order_payments` (`merchant_txn_id = WEB-{tenant}-{id}`), Payment Hub không chỉ định phương thức (khách chọn trên `/pay/{txn}`), `return_url` phải cùng origin `storefrontUrl` của kênh; webhook `/api/webhooks/payhub` hoặc hỏi lại Payment Hub khi xem đơn → `paid`; quá `paymentMinutes` chưa trả → worker `bizone-omni` huỷ đơn. QA-5: đơn `payhub` chưa trả không xác nhận / hoàn thành được (`assertPaidIfOnline`); `cancelOrderNow` khoá theo `payment_status` đã đọc (thanh toán tới giữa chừng → 409), khách huỷ / job quá hạn truyền `onlyUnpaid`; bước sau commit của đặt đơn là best-effort (không nhả `Idempotency-Key`). Rate limit Store API: 300 / phút / khách (`X-Client-IP`) + trần 6000 / phút / kênh. Trả tiền cho đơn đã huỷ / lệch số tiền → `reportSyncFailure` (sync_logs `failed` + thông báo `sync_failed`, #87). Merchant Payment Hub vẫn dùng chung cho mọi tenant (#30).

**Lưu ý PWA (P6.4)**: app chủ cửa hàng ở `/mobile/*` (khung `MobileShell`, không sidebar); trang đầy đủ dưới 768 px dùng sidebar dạng drawer (nút menu ở `TopBar`). Service worker duy nhất `public/sw.js` đăng ký qua `registerServiceWorker()` (`lib/pwa/register.ts`) — **không tự gọi `navigator.serviceWorker.register` với URL khác** (thay worker của cả scope). Cache chỉ bật khi đăng ký `/sw.js?cache=1` (build production): trang `/mobile/*` network-first + bản lưu, `/_next/static/*` cache-first, `/api/*` không bao giờ cache, trang chưa lưu → `offline.html`; đổi chiến lược / danh sách cache → tăng `VERSION`. Số liệu offline: màn hình mobile mới dùng `useOfflineQuery(auth, name, load)` (bản lưu `localStorage` `bizone:pwa:{tenant}:{branch}:{name}`, ≤ 7 ngày; `name` phải chứa mọi tham số). Không đọc `new Date()` / `localStorage` khi render component được prerender (lỗi build `cacheComponents`) — tính trong hàm tải / effect. Link thông báo → màn hình mobile: `mobileLink()` (`lib/pwa/links.ts`) và bản sao trong `sw.js` (test so khớp). Push: hook `usePushNotifications` (dùng chung với `/notifications/preferences`). Đăng xuất xoá snapshot + Cache Storage (`onLogout` trong `lib/session-client.ts`, P6.7) — bản lưu mới phải nằm dưới tiền tố `bizone:pwa:` / trong cache của `sw.js`.

### Chạy website bán hàng (`source/storefront`)

| Lệnh | Mô tả |
|------|-------|
| `npm run dev` / `npm run build` / `npm start` | Dev / build / chạy port 3100 |
| `npm run lint` / `typecheck` / `format:check` / `test` | ESLint / tsc / Prettier / Vitest |

Env (`.env.example`): `BIZONE_API_URL` (Store API), `STORE_KEYS="slug=bzs.…"`, `DEFAULT_STORE` (host không có sub-domain), `STOREFRONT_URL` (cửa hàng mặc định; cửa hàng vào bằng `{slug}.{STORE_ROOT_DOMAIN}` dùng origin đó với scheme / port của biến này — return URL Payment Hub, phải khớp "Địa chỉ website" của từng cửa hàng ở `/omni`; host đọc `X-Forwarded-Host` trước vì Next render redirect của server action qua `localhost`, QA-5 #156), `STORE_ROOT_DOMAIN`. Cần BizOne (+ `dev:worker` cho hạn thanh toán) và Payment Hub (thanh toán online, webhook về BizOne).

### Chạy Payment Hub (`source/payment-hub`)

| Lệnh | Mô tả |
|------|-------|
| `npm run dev` | Next app port 4000 |
| `npm run dev:worker` / `npm run dev:realtime` | BullMQ worker / WebSocket relay (tsx watch, đọc `.env.local`) |
| `npm run build` + `npm run build:jobs` | Build Next + bundle ESM worker/relay ra `dist/worker.mjs`, `dist/server.mjs` (chạy `node --env-file=.env.local dist/server.mjs`) |
| `npm test` / `npm run apikey:create -- <MERCHANT_CODE>` | Vitest / cấp API key merchant (in key + secret một lần, lưu secret mã hoá) |
| `npx tsx --env-file=.env.local scripts/load-test.ts api\|webhooks\|recon\|cleanup` | P7.4 — đo tải (dữ liệu `LT-…`; nên dùng DB / Redis DB index riêng) |
| `npm run backup` / `npm run backup:verify` / `bash scripts/restore.sh --env-file .env.local <bộ> --target-db <db>` | P7.5 — backup DB + tệp vào `./backups` (gitignored) / restore test bộ mới nhất / khôi phục (bộ có tables → cần `--force`) |
| `npm run dev:monitor` / `node dist/monitor.mjs report` | P7.5 — uptime monitor (`MONITOR_TARGETS`, PagerDuty / email) / in uptime + ngân sách downtime |
| `docker compose --env-file ../../.env.development up -d --build` | app :4000, realtime :4001, worker × `WORKER_REPLICAS` (mặc định 2, P7.4 — `--scale worker=N`), MariaDB 10.11 (host 3308), Redis (host 6381); service `migrate` (target `builder`) chạy `npm run db:migrate` trước app; seed thì chạy từ host `DATABASE_URL=…:3308… npm run db:seed`. Chứng từ tra soát lưu volume `storage` trừ khi đặt `COMPOSE_S3_ENDPOINT` |

**Lưu ý connector (P3.3)**: secret đối tác trong `partner_configs` mã hoá bằng `PARTNER_ENCRYPTION_KEY` (base64 32 byte, có trong `.env.local`); `npm run db:seed` tạo partner config "VNPay Sandbox" từ `VNPAY_*`. `/api/ipn/*` public (không JWT); `/api/v1/*` có `X-Api-Key` xác thực HMAC ở route handler. IPN là nguồn sự thật — redirect không đổi trạng thái. **QA-6**: mọi IPN / return tìm cấu hình đối tác bằng `matchPspMessage(code, txn, verify)` (cấu hình hiện tại → cấu hình đã phát link trước đó, ghi ở `transaction_raw_data.headers.partner_config_id` của dòng `{code}:pay`; cấu hình GD chưa từng dùng không được thử) và truyền `partnerConfigId` vào `applyPaymentResult` — link cũ trả thành công thì GD chuyển về cấu hình đó, tiền đến lần 2 ghi `duplicate_payment`. Sau khi gọi PSP phải cập nhật GD có điều kiện trạng thái (`initiatePayment`). Kích hoạt đối tác (`setPartnerStatus` Active) tự bật dòng `connectors` built-in **chưa từng bật** (`Not Installed`, QA-4 #127 — Route Engine bỏ qua connector `is_active=0`); connector admin đã tắt ở `/connectors` và plugin không tự bật (P7.1). IP client lấy qua `lib/client-ip.ts` (chỉ tin `X-Real-IP` / hop cuối `X-Forwarded-For` khi `TRUST_PROXY=true`, không thì `undefined`). Trang return ví và xuất báo cáo / đối soát có rate limit (QA-4 #125).

**Lưu ý VietQR (P3.4)**: tài khoản nhận lấy từ `partner_configs` `connector_type='VietQR'` Active — `api_key` = BIN ngân hàng (mã hoá), `merchant_code` = số tài khoản, `secret_key` = tên chủ TK (mã hoá); seed từ `VIETQR_BANK_BIN/ACCOUNT_NO/ACCOUNT_NAME` (hiện là **tài khoản demo**). Nội dung CK = `txn_code` bỏ dấu `-`. Mỗi (GD, loại, size) có 1 QR hiện hành; cache Redis `payhub:qr:{txnId}:{type}:{size}`, ảnh `payhub:qr:img:{token}`; worker đánh dấu QR hết hạn mỗi phút. Rate limit QR 60 req/phút/key.

**Lưu ý đối tác (P3.5)**: cấu hình mới luôn `Inactive`; chỉ kích hoạt khi test kết nối của cấu hình hiện tại đạt; sửa trường kết nối → xoá kết quả test và về `Inactive`. API không bao giờ trả secret (che `••••`). Metadata từng loại connector ở `lib/partner-types.ts`. Log `partner_config_logs.changed_by` = username token.

**Lưu ý Route Engine (P3.8)**: mọi chọn đối tác đi qua `services/routing/routeEngine.ts` (`planRoute` + `executeRoute`) — không lấy "partner Active đầu tiên" trực tiếp. Phương thức mới khai báo trong `routeMap.ts` (`kind: redirect | qr`). Thứ tự: `merchant_routes` của merchant (priority nhỏ trước, `is_enabled=0` loại) → các partner Active còn lại theo id. Bỏ qua partner Inactive/Error, `connectors.is_active=0`, connector chưa có code, circuit mở (Redis `payhub:route:fail|open:{id}`, `ROUTE_CB_*`). Lỗi nghiệp vụ (có `code` NOT_FOUND/CONFLICT/VALIDATION_ERROR) không fallback; lỗi khác → thử partner kế. `POST /api/v1/transactions` với `vietqr` trả `qr_code`; `/pay/{txn}` chỉ liệt kê phương thức khả dụng, VietQR hiển thị QR + tự reload 15 s. IPN/redirect vẫn dùng `transactions.partner_config_id`.

**Lưu ý MoMo (P5.1)**: `momo_qr` → `MomoConnector` (`captureWallet`), ký HMAC-SHA256 trên danh sách trường cố định của từng API (`momo.util.ts`). Cấu hình đối tác: `merchant_code` = Partner Code, `api_key` = Access Key, `secret_key` = Secret Key, endpoint = URL `/create` (query/refund cùng host), `webhook_url` = `ipnUrl` gửi kèm mỗi yêu cầu (mặc định `{APP_URL}/api/ipn/momo`, phải public), `callback_url` = `/pay/momo/return`. `orderId` = `txn_code`, tạo lại link → `txn_code_2`…; IPN trả 204. Kết quả chưa kết luận (1000/7000/9000, mã lỗi API) không làm GD `Failed` (`applyPaymentResult` → `pending`). Mất IPN: worker `syncPendingPayments` query PSP mỗi phút (connector có `statusSync` trong `registry.ts`, `PAYMENT_STATUS_SYNC_*`) và trang return query 1 lần — cả hai qua `syncPaymentStatus()`. Hạn mức số tiền theo phương thức ở `routeMap.ts` (`minAmount`/`maxAmount`, MoMo 1.000–50 tr ₫). Seed tạo "MoMo Sandbox" `Inactive` từ `MOMO_*`. Sandbox thật chưa dùng được (#100) — kiểm bằng mock theo đặc tả. Trang return MoMo / ZaloPay dùng chung `server/routes/wallet-redirect.ts`.

**Lưu ý ZaloPay (P5.2)**: `zalopay_qr` → `ZalopayConnector` (OpenAPI v2). Cấu hình đối tác: `merchant_code` = App ID (số), `api_key` = **Key1** (ký mọi yêu cầu đi: create / query / refund / query_refund), `secret_key` = **Key2** (chỉ kiểm callback `mac = HMAC(key2, data)` và checksum redirect); chuỗi ký `|` của từng API ở `zalopay.util.ts`. `app_trans_id = yymmdd(giờ VN)_<txn_code bỏ "-">`, tạo lại link → `_2`… Callback `POST /api/ipn/zalopay` (chỉ gửi khi đã trả tiền) luôn HTTP 200 `{return_code}`: 1 đã nhận, 2 dữ liệu / chữ ký sai, 0 lỗi Hub (ZaloPay gửi lại). `webhook_url` = `callback_url` gửi kèm mỗi đơn (mặc định `{APP_URL}/api/ipn/zalopay`, phải public). Query: `return_code` 1 đã trả, 3 chưa trả, 2 + mã thanh toán (`-54`…) = thất bại; mã lỗi API / `-101` không làm GD `Failed`. GD `zalopay_qr` cần `expiry_minutes` ≥ 5 (`minExpiryMinutes` trong `routeMap.ts`). Hoàn tiền bất đồng bộ: `refund()` → `query_refund` một lần, còn xử lý trả `pending` + `partnerRefundRef` (`m_refund_id`). Seed tạo "ZaloPay Sandbox" `Inactive` từ `ZALOPAY_*`. Sandbox thật chờ credential (#104).

**Lưu ý connector plugin (P7.1)**: mọi connector implement `IConnector` (`services/connectors/interface.ts`); `processResult` / `verifySignature` có thể trả Promise → **luôn `await`**. Lookup registry là **async** (`definitionForConnectorType`, `connectorFromPartnerConfig`, `refundCapability`… — gộp built-in + plugin); phương thức thanh toán phía server lấy từ `getRoute` / `getRouteTable` (`services/routing/routes.ts`), `ROUTE_MAP` chỉ còn built-in (dùng được ở client). Plugin = zip ký Ed25519 (`manifest.json` + module `.mjs` tự chứa + `SIGNATURE.json`), chỉ cài được khi khoá ký có trong `CONNECTOR_TRUSTED_KEYS` (kiểm lại mỗi lần nạp); gói lưu `connector_packages` (DB), mỗi thay đổi `INCR payhub:connectors:ver` → app / worker nạp lại ≤ 1 s (`ensureCatalog`). Plugin chạy trong **tiến trình Node riêng** (`--permission`, chỉ đọc thư mục gói, `fetch` và mọi kết nối TCP chỉ tới `network.allowedHosts` + host endpoint của cấu hình đối tác, chặn `process.kill` / `getBuiltinModule`…, env không có secret của Hub; timeout → process không nhận lệnh mới, dừng khi các lệnh khác xong — QA-6; lỗi `busy` / `unavailable` = chưa gửi, hoàn tiền được nhả); dữ liệu trả về được kiểm lại bằng Zod (`plugin-connector.ts`) — lỗi có `code` nghiệp vụ không fallback. IPN / return chung `/api/ipn/plugin/{code}`, `/pay/plugin/{code}/return` (`callbackKeys` → cấu hình đối tác của GD → `verifySignature` → `processResult` → `applyPaymentResult`; câu trả lời HTTP từ `manifest.callback.responses`). Tắt connector chỉ chặn định tuyến mới, callback GD đã tạo vẫn xử lý; gỡ khi đã tắt + không còn đối tác Active + không còn GD Pending; nâng cấp phải tăng semver + cùng khoá. Health Monitor trong worker (`CONNECTOR_HEALTH_INTERVAL_S`, khoá Redis) kiểm **từng cấu hình đối tác Active** (QA-6: ngắt / mở circuit và cảnh báo theo từng cấu hình) → `connectors.health_*` (tổng hợp) + `connector_health_logs`. Sửa `sandbox-host.mjs` → chạy `node scripts/connector-plugin.mjs embed-host` (test so khớp). Dev: khoá ký `payhub-dev` ở `.secrets/payhub-dev.private.pem` (không commit). Hướng dẫn bên thứ ba: `documents/handover/Connector-Plugin-Guide.md`.

**Lưu ý audit (P7.2)**: route admin ghi mới (`app/api/internal/**` POST/PUT/PATCH/DELETE) phải bọc `withAudit(req, { action, entityType, entityId | entityIdFrom, before? }, () => handle…)` (`services/audit/logger.ts`) — ghi người thực hiện, IP, method + path, dữ liệu cũ (`before`, thêm loader vào `services/audit/snapshots.ts`) / mới, kết quả success / denied / failure; thao tác ngoài API admin (CLI, job, đăng nhập) gọi `recordAudit()`. Tên hành động `module.verb` + nhãn ở `ACTION_LABELS` (`components/ph/audit-api.ts`). Không bao giờ tự ghi secret: logger che theo tên khoá (`secret|password|token|api_key|signature|authorization…`) — trường bí mật mới phải đặt tên khớp. `audit_logs`, `transaction_logs`, `transaction_raw_data`, `partner_config_logs` là **append-only bằng trigger DB** (UPDATE luôn lỗi, DELETE lỗi khi < 90 ngày) — code không được sửa / xoá dòng của các bảng này (xoá cả GD thì cascade FK không kích trigger); dữ liệu test ghi vào đây không dọn được. Dọn `audit_logs` > `AUDIT_RETENTION_DAYS` (≥ 90) ở worker. Đọc audit: chỉ `payhub-admin`, việc xuất cũng được ghi.

**Lưu ý thông báo (P7.3)**: sự kiện mới gọi `notify(event, { title, message, link, merchantId, referenceType, referenceId, dedupeKey })` (`services/notification/sender.ts`, không bao giờ ném lỗi) sau khi nghiệp vụ commit — khai báo sự kiện trong `services/notification/events.ts` (mức độ, `audience` all / admin, kênh + ngưỡng mặc định). Kênh / ngưỡng / người nhận đọc từ `notification_settings` (sửa ở `/notifications` → Cấu hình, cache 10 s) — module không hard-code ngưỡng mà đọc `getSetting(event).threshold`. In-app = `publishEvent("notification.created")` → relay WS (bộ lọc `canReceive`: audience `admin` chỉ tới `payhub-admin`, token gắn merchant chỉ nhận merchant đó); email = job `payhub-notification` (worker, `lib/mail.ts`), người nhận = cấu hình sự kiện hoặc `NOTIFY_EMAILS` **của tiến trình phát sự kiện** (đặt cho cả app và worker). Đã đọc lưu theo `sub` (`notification_reads`); thông báo giữ 30 ngày (worker dọn).

**Lưu ý scale (P7.4)**: app không giữ trạng thái — chạy nhiều instance sau load balancer (rate limit, idempotency, cache danh sách, circuit breaker, phiên bản catalog connector đều ở Redis chung). Redis: `getRedis()` trả `Redis | Cluster` (`REDIS_CLUSTER_NODES` = cluster); lệnh nhiều khoá (MULTI, MGET, DEL a b, Lua) chỉ hợp lệ khi các khoá **cùng hash tag** (`{…}`: `bf:{subject}:fail|lock`, `payhub:route:{cb}:*`, `payhub:{txnlist}:ver:*`) — khoá khác slot thì gọi lệnh riêng (`Promise.all`), quét khoá dùng `scanKeys` / `unlinkKeys` (đi mọi master), khoá chạy độc quyền `withLock`. Queue / Worker mới tạo bằng `...queueOptions()` (`services/queue/connection.ts` — cluster cần prefix `{payhub}`). Worker: mỗi instance nhận các queue trong `WORKER_QUEUES`, việc định kỳ mới thêm vào `services/queue/maintenance.ts` (job scheduler + khoá thuê 60 s tự gia hạn, 1 lần / nhịp cho cả hệ thống; worker kiểm mỗi phút và đăng ký lại lịch bị mất — QA-6) — **không** `setInterval` trong worker. Bộ quét outbox webhook xả tồn đọng theo lô 500, 20 song song, ≤ 25 s / nhịp. `transactions` **không partition** (MariaDB: khoá partition phải nằm trong mọi unique key + InnoDB partition không có FK — `txn_code`, `(merchant_id, merchant_txn_id)` và 7 FK); GD cuối > `TXN_ARCHIVE_MONTHS` (24) không còn hoàn tiền / tra soát / outbox dở được worker chuyển hằng đêm sang `transactions_archive` (partition `RANGE COLUMNS(created_at)` theo tháng, tạo partition khi cần, `history` JSON gom log / raw / refund / dispute / QR / webhook log), xoá dòng nóng (con cascade); đọc theo id / `txn_code` / `merchant_txn_id` tự fallback archive (`archived: true`, chỉ đọc), trùng `merchant_txn_id` với GD đã archive vẫn 409. Báo cáo / đối soát chỉ đọc bảng nóng (archive sau 24 tháng > cửa sổ báo cáo). `txn_code` 6 số ngẫu nhiên / ngày (định dạng dùng ở đối soát / VietQR / ZaloPay) → `createTransaction` thử lại khi trùng (`isTxnCodeCollision`). Danh sách GD cache Redis (`cachedTxnList`, TTL 5 s) — sự kiện `transaction.* / refund.* / dispute.*` qua `publishEvent` tự xoá; luồng ghi mới đổi dữ liệu hiển thị ở danh sách phải phát sự kiện. API key merchant cache trong process 10 s (`API_KEY_CACHE_TTL_MS`), `last_used_at` ghi ≤ 1 lần / phút. Pool DB `DB_POOL_SIZE` / process. Đo lại: `scripts/load-test.ts` (README Payment Hub).

**Lưu ý DR & giám sát (P7.5)**: runbook `documents/handover/DR-Runbook-PaymentHub.md` (RPO 24 h, RTO ≤ 1 h, SLA 99,9 %). Health: `checkHealth` (`health.service.ts`) — chỉ **database** là critical (`down` → 503); Redis, worker (heartbeat ZSET `payhub:{hb}:worker`), realtime, hàng đợi webhook, storage (`StorageDriver.probe()`), connector, backup (`backup_runs`, khi `BACKUP_MONITOR=true`), job định kỳ kẹt (`payhub:{hb}:maintenance` — maintenance processor ghi lần chạy xong) → `degraded` (200, load balancer không rút instance). Thành phần mới cần theo dõi → thêm probe vào `checkHealth` (non-critical trừ khi không có nó thì không phục vụ được gì). Bản công khai chỉ trạng thái; chi tiết cần `X-Health-Token` (`HEALTH_TOKEN`) hoặc token admin; cache 5 s / instance. **Redis**: `getRedis()` (đường request) lỗi nhanh — offline queue tắt sau lần kết nối đầu, `REDIS_MAX_RETRIES` 1, `REDIS_COMMAND_TIMEOUT_MS` 2000 (trước: lệnh chờ vô hạn, tạo GD 20,9 s khi Redis sập); subscriber / BullMQ dùng `createRedis()` (blocking). Code mới gọi Redis trên đường request phải **fail open hoặc trả lỗi rõ** (rate limit / brute force mở, `publishEvent` không ném lỗi, idempotency tạo GD tắt → header `Idempotency-Status: unavailable`, hoàn tiền 503). Route `/api/v1/*` bọc `guarded(req, route, …)` (`server/middleware/degrade.ts`): lỗi hạ tầng (`isInfraError`) → 503 `SERVICE_UNAVAILABLE` + `Retry-After: 30` + Sentry; route merchant mới phải bọc. Sentry: `lib/sentry.ts` (không SDK, `SENTRY_DSN` trống = tắt) — `captureException(err, { tags, extra, request })` (extra qua `sanitize` của `lib/sanitize.ts`, dùng chung audit), tiến trình riêng gọi `installProcessHandlers(name)` (uncaught → báo + thoát 1); job worker lỗi lần cuối tự báo (trừ webhook). Connector: Health Monitor lỗi `CONNECTOR_HEALTH_TRIP_AFTER` (3) lần → `holdCircuitsOpen` (circuit giá trị `health:…`), lần khoẻ đầu → `releaseHealthCircuits` (không đụng circuit do lỗi tạo thanh toán). Backup: bộ `backups/payhub-YYYYmmdd-HHMMSS/` (dump `--single-transaction` có trigger, `files.tar.gz` = mọi object của storage qua `StorageDriver.list()`, manifest, `SHA256SUMS`), restore bỏ `DEFINER` + dòng sandbox của dump MariaDB ≥ 11.4; mỗi lần chạy 1 dòng `backup_runs` (migration `0014_backup_runs`, không append-only). Script tương thích bash 3.2 (macOS) — không dùng mảng kết hợp / `${x,,}`. Script backup / restore dùng `--defaults-file` (không đọc `~/.my.cnf`), `restore.sh` kiểm trọn bộ (`preflight_set`) trước khi DROP; compose đọc `BACKUP_UPLOAD_CMD` / `BACKUP_ENCRYPTION_KEY_FILE` / `HEALTH_TOKEN` / `PAGERDUTY_*` chỉ từ `.env.local` (không khai `${VAR:-}` trong `environment` — ghi đè rỗng), khoá mount qua `BACKUP_KEY_HOST_FILE` (QA-6). Cảnh báo chưa gửi được nằm trong state của monitor và gửi lại mỗi vòng. Uptime monitor (`services/monitor.ts`) phải chạy **ngoài** hệ thống được giám sát; compose `--profile monitoring` chỉ cho 1 máy / dev. Compose: build mọi image (`up -d --build`) — chỉ build `app` để image `migrate` cũ (thiếu migration mới). Volume mới cho tiến trình user `nextjs` → thư mục phải được tạo + chown trong image (như `/app/monitor`, `/backups`).

**Lưu ý hoàn tiền (P5.3)**: mọi hoàn tiền đi qua `requestRefund` (`refund.service`): kiểm `lib/refund.ts` (GD `Success`/`PartiallyRefunded`, đối tác có `refund` trong `registry.ts` — VietQR không, có `partner_txn_id`, trong `REFUND_WINDOW_DAYS` ngày, số tiền ≤ gốc − đã hoàn − đang chờ) → tạo `refunds` `Processing` dưới khoá `SELECT … FOR UPDATE` dòng GD (giữ chỗ số tiền) → gọi connector ngoài transaction → `applyRefundOutcome` (chỉ đổi refund còn `Processing`). `Completed` mới cộng `transactions.refunded_amount` + đổi trạng thái + đặt outbox `refunds.notify_webhook` (`dispatchRefundWebhook`, worker quét cùng outbox GD) → webhook `refund.completed`. **QA-6**: key lưu cả trong DB (`refunds.idempotency_hash` + `idempotency_fp`, kiểm dưới khoá dòng GD) — mất claim Redis thì gửi lại vẫn trả khoản hoàn cũ; cập nhật idempotency **sau** nghiệp vụ luôn bọc `settleIdempotency()` (lỗi Redis không đổi câu trả lời). **QA-4**: API merchant **bắt buộc `Idempotency-Key`** (thiếu → 400); key chỉ nhả khi chưa giữ chỗ / đối tác từ chối — lỗi sau khi đã giữ chỗ (`RefundReservedError`) trả 202 và giữ key; form admin gửi 1 key mỗi lần mở (scope `refund-admin`). Câu trả lời mơ hồ của đối tác (connector trả `pending`: đang xử lý, HTTP 5xx, chữ ký / echo không khớp; hoặc timeout) **không bao giờ** thành `Failed` — giữ `Processing`: đối tác có `queryRefund` (ZaloPay, `async: true`) được worker `syncPendingRefunds` hỏi lại (back-off 1→60 phút, 7 ngày), còn lại vận hành xác nhận ở chi tiết GD (`POST /api/internal/refunds/{id}/resolve`). API merchant: 200 `Completed` / 202 `Processing` / 502 `PARTNER_ERROR` (nhả `Idempotency-Key`). Hoàn tiền dùng `partner_config_id` của GD kể cả khi cấu hình `Inactive`. Connector mới có hoàn tiền: khai báo `refund: { partial, windowDays, async? }` trong `registry.ts` và đặt `pending: true` cho kết quả chưa chắc chắn.

**Lưu ý đối soát (P5.4)**: một đợt = 1 `partner_config` × 1 ngày giờ VN (`run_date`); phía Hub = GD của cấu hình đó **thanh toán** trong ngày (`paid_at`, trạng thái `Success`/`PartiallyRefunded`/`Refunded`). Phía đối tác: `Api` (mỗi GD 1 `getStatus` — kể cả GD tạo trong ngày Hub ghi `Pending`/`Expired`/`Failed` để bắt thanh toán muộn #19; chạy trong worker, `RECON_API_CONCURRENCY`) hoặc `File` (sao kê CSV/XLSX, nhận cột theo tên tiêu đề — `statement.ts`; mã GD Hub tìm bằng `extractTxnCode` trong mọi tham chiếu). So khớp thuần ở `services/reconciliation/engine.ts` (khoá: `partner_txn_id` rồi `txn_code`); trạng thái dòng `Matched` / `Unmatched_PaymentHub` / `Unmatched_Partner` / `Amount_Mismatch` / `Unverified` (tra cứu lỗi — không tính chênh lệch). Đối soát **không đổi trạng thái GD**; lệch xử lý tay (`PUT …/details/{id}`). Job `recon-daily` (BullMQ job scheduler, `RECON_DAILY_CRON` mặc định `0 0 * * *` tz Asia/Ho_Chi_Minh) đối soát hôm qua cho cấu hình có hoạt động + có connector tra cứu, bỏ qua cấu hình đã có đợt `Api` hoàn tất. Connector mới: `getStatus` nên trả `amount` để so số tiền. Xuất PDF dùng pdfmake: font Roboto đọc từ `node_modules/pdfmake/fonts` theo `process.cwd()` (`PDF_FONT_DIR` ghi đè) — **không** `require.resolve` file .ttf (Turbopack biến thành module id); `outputFileTracingIncludes` đưa font vào bản standalone. `exceljs`, `pdfmake` nằm trong `serverExternalPackages`.

**Lưu ý báo cáo (P5.5)**: 3 báo cáo ở `/api/internal/reports/*` (`server/routes/reports.ts` → `report.service.ts`, phần dựng thuần ở `lib/report.ts`). Khoảng ngày = ngày giờ VN `from`–`to` (cả hai đầu, ≤ 366 ngày, `vnRangeUtc`). **Giao dịch** tính theo `created_at` (mọi trạng thái); **doanh thu** theo `paid_at` (`Success`/`Refunded`/`PartiallyRefunded`; thuần = doanh thu − `refunded_amount` của chính các GD đó − phí), so với kỳ liền trước (`compare=previous`) hoặc cùng kỳ năm trước (`year`), xu hướng 12 tháng; **đối soát** lấy đợt `Completed` mới nhất của mỗi cấu hình × ngày (đợt chạy lại thay đợt cũ). Phí GD là ước tính: `ROUND(amount × partner_configs.fee_percent / 100) + fee_fixed` cho GD thành công (biểu phí nhập ở form đối tác, migration `0007_partner_fees`) — đổi biểu phí làm đổi cả số liệu quá khứ. Token gắn merchant bị ép lọc merchant đó, báo cáo đối soát → 403. Xuất file tải trực tiếp `GET /export?type=&format=xlsx|pdf|csv` (mỗi báo cáo mô tả 1 lần thành `ReportDoc` → `renderDoc`); danh sách GD trong Excel/CSV ≤ 50 000 dòng, PDF ≤ 500 dòng/bảng. pdfmake nạp qua `server/services/pdf.ts` (dùng chung với đối soát); route xuất mới cần thêm đường dẫn vào `outputFileTracingIncludes`.

**Lưu ý tra soát (P5.6)**: yêu cầu tra soát (`disputes`, mã `DSP-YYYYMMDD-XXXXXX`) tạo cho GD bất kỳ trừ `Created` (nút nổi bật khi `Failed`/`Expired`/`Pending`), tối đa 20 / GD (khoá `SELECT … FOR UPDATE` dòng GD khi tạo). Trạng thái `Pending` (chưa gửi) → `Processing` (đã gửi) → `Resolved`/`Rejected` (cuối, không mở lại); đổi trạng thái `UPDATE … WHERE status = <đã đọc>`, mỗi bước 1 dòng `dispute_logs`, tạo / đóng ghi thêm `transaction_logs` (`dispute_created` / `dispute_resolved`). Gửi đối tác (`submitDispute`): API của connector nếu `disputeApi: true` trong `registry.ts` + `submitDispute`/`queryDispute` (hiện **chưa đối tác nào**) → email kèm chứng từ tới `partner_configs.dispute_email` (form đối tác, CC `DISPUTE_NOTIFY_EMAILS`, Reply-To `DISPUTE_REPLY_TO`) → không có kênh thì vận hành "Ghi nhận đã gửi" (`mode: manual`). Lỗi gửi (SMTP / API) → 502, yêu cầu giữ nguyên + log `submit_failed`. Đóng yêu cầu (`closeDispute`) đặt outbox `disputes.notify_webhook` → webhook `dispute.resolved` (`dispatchDisputeWebhook`, worker quét cùng outbox GD / hoàn tiền), xếp job `notify` (hàng đợi `payhub-dispute`, worker gửi email tới người tạo — `notify_email` từ claim `email`, header `x-user-email` — + `DISPUTE_NOTIFY_EMAILS`), publish realtime `dispute.updated`. Chứng từ: 1 tệp ≤ 5 MB / request (proxy đệm tối đa 10 MB), ≤ 10 tệp, đuôi trong `ATTACHMENT_TYPES` + kiểm magic bytes, tên lọc ký tự; lưu `lib/storage.ts` — MinIO/S3 khi có `S3_ENDPOINT` (bucket `S3_BUCKET`, mặc định `payment-hub`, tự tạo; dev: MinIO local `admin`), không thì thư mục `STORAGE_LOCAL_DIR` (`./storage`, gitignored — Docker cần volume); tải về luôn `attachment` + `nosniff`, không tin content-type client. Email: `lib/mail.ts` (`SMTP_*`, trống = provider `log` chỉ in ra, UI báo "chỉ ghi log"). Dashboard cảnh báo tra soát mở > 3 ngày (`ALERT_RULES.disputeOpenDays`). Dòng lệch đối soát có link "Tra soát" → `/transactions/{id}?dispute=<lý do>` mở form điền sẵn.

**Lưu ý webhook (P3.6)**: đổi trạng thái cuối của GD phải đặt `OUTBOX_PENDING` (`notify_webhook=1, webhook_sent_at=NULL`) trong cùng DB transaction rồi gọi `dispatchSoon(txnId)` sau commit; worker quét outbox mỗi 30 s. Ký `X-Signature = HMAC-SHA256(secret, X-Timestamp + "." + body)`, `X-Webhook-Id` giữ nguyên qua retry/replay. Job BullMQ không mang secret. **QA-6**: `notify_webhook` giữ 1 tới khi `recoverWebhooks` (task `webhook-recover`, mỗi phút) thấy mọi endpoint có kết quả cuối rồi đặt 0; job mất (Redis mất dữ liệu) được xếp lại cùng `X-Webhook-Id`; claim so bằng giây tròn (`claimTime()` — cột `DATETIME(0)`). Producer BullMQ mới: `new Queue` dùng `producerOptions()`, thêm job bằng `addJob()` (có `jobId`, lỗi sau `QUEUE_ADD_TIMEOUT_MS` thay vì chờ Redis); `queueOptions()` chỉ cho `new Worker`. Dev cần `WEBHOOK_ALLOW_PRIVATE_NETWORKS=true` (Payment Hub) và `PAYHUB_WEBHOOK_SECRET` (BizOne).

**Lưu ý realtime**: Route Handlers của Next không giữ được WebSocket → dùng process `realtime` riêng; app gửi event bằng `publishEvent()` qua Redis pub/sub (mọi event phải có `merchantId`). WS yêu cầu token qua subprotocol `["payhub-events", token]`, role `payhub-admin`/`payhub-viewer`. Dashboard (P3.7): client gửi `{"type":"subscribe","channel":"dashboard"}` → nhận `dashboard:stats` (top bar hôm nay) và `dashboard:refresh` (sau sự kiện `transaction.*` — cache `payhub:dash:v1:*` bị xoá trước — và mỗi 15 s); mất WS thì UI tự poll 15 s. Ngày nghiệp vụ theo giờ VN (UTC+7), DB lưu UTC. Bundle `build:jobs` phải là ESM (Prisma 7 dùng `import.meta.url`).

**Lưu ý idempotency Payment Hub (QA-2)**: header `Idempotency-Key` (spec; `X-Idempotency-Key` vẫn nhận). Dùng `claimIdempotency` → `completeIdempotency`/`releaseIdempotency` (`server/middleware/idempotency.ts`, claim `SET NX`): request đồng thời cùng key → 409, cùng key khác body → 409, replay có header `Idempotent-Replayed`. `merchant_txn_id` bắt buộc, unique `(merchant_id, merchant_txn_id)` → trùng 409.

**Lưu ý bảo mật Payment Hub**: merchant API (`/api/v1/*` có `X-Api-Key`) ký `hex(HMAC-SHA256(secret, METHOD\nPATH?QUERY\nTS\nhex(SHA256(body))))` (`lib/hmac.ts`, theo OpenAPI); `api_secret` lưu `enc:v1:` (AES-256-GCM, `PARTNER_ENCRYPTION_KEY`). Admin API `/api/internal/*` dùng `requireAdmin()`; token có claim `merchant_id` chỉ thấy merchant đó. `proxy.ts` xoá header `x-user-*` do client gửi. Đổi trạng thái giao dịch luôn bằng `UPDATE … WHERE status = <đã đọc>`.

**Gọi tRPC từ client**: truyền header mỗi call `trpc.x.y.query(input, apiContext(auth))` (`components/inventory/shared.ts`); `auth` lấy bằng `useApiAuth()` trong component client (P6.7) — page server **không** truyền token / tenant nữa. Next 16 không cho 2 `next dev` cùng thư mục: nếu :3000 đang chạy, test bằng `npm run build && npx next start -p 3001` (redirect URI `localhost:3001` đã khai trên `bizone-frontend`).

**Đăng nhập trình duyệt (P6.7)**: không còn `AUTH_DEV_BYPASS` / `DEV_AUTH_TOKEN` — mọi trang chuyển sang Keycloak (Authorization Code + PKCE, client public `bizone-frontend` / `payhub-admin-console`, cấu hình `NEXT_PUBLIC_KEYCLOAK_*` lúc build) rồi quay lại đúng URL (`/auth/callback`). Phiên (`OidcClient`, `lib/auth-client.ts` — 2 app giữ **bản giống hệt**) nằm trong `localStorage` (`bizone:auth` / `payhub:auth`, dùng chung các tab + PWA); refresh token **xoay vòng** (realm `revokeRefreshToken`) nên làm mới chạy dưới Web Lock và đọc lại storage; tự làm mới trước hạn (1 phút, ¼ đời token ngắn) + khi tab thức dậy; refresh bị từ chối → xoá phiên → về Keycloak; lỗi mạng giữ phiên (offline). **BizOne**: page server không có dữ liệu, client component lấy `auth = useApiAuth()` (đối tượng ổn định, `authToken` đọc token mới nhất — effect phụ thuộc `auth`, không phụ thuộc `auth.authToken`), tRPC link tự lấy token tươi + thử lại 1 lần khi 401; khung `AppShell` / `MobileShell` / trang POS bọc `RequireAuth` (tenant từ claim `tenant_id`); trang mới ngoài các khung này phải tự bọc. **Payment Hub Admin**: page server đọc cookie `ph_session` (JS ghi cùng token, SameSite=Strict, chỉ để page kiểm — API vẫn cần header) qua `pageSession({ globalOnly })` **trước khi tải dữ liệu**, lọc theo `merchantId` của token, `canWrite` = `payhub-admin` không gắn merchant; thiếu / hết phiên → `<SessionGate>` (làm mới token rồi `router.refresh()` 1 lần, không thì về Keycloak); client gọi API bằng `adminFetch()` (`*-api.ts`). Đăng xuất: `POST /api/auth/logout` đánh dấu `sid` của token bị thu hồi trong Redis (`auth:revoked:*` / `payhub:auth:revoked:*`, tới khi token hết hạn — `authenticateToken` từ chối `session_revoked`) → end-session Keycloak. Mọi điểm vào xác thực vẫn gọi `authenticateToken()` (`lib/auth.ts`). Script / kiểm thử lấy token thật: `KC_PASSWORD=… node scripts/auth/login.mjs --user <username> [--realm payment-hub --client payhub-admin-console --redirect http://localhost:4000/auth/callback]`; user dev trong `keycloak/realms/*.json`.

**Lưu ý NextJS 16**: API và convention khác bản cũ — đọc `source/bizone/node_modules/next/dist/docs/` trước khi viết code. `cacheComponents: true` đang bật: route/page cần dữ liệu theo request phải dùng `await connection()` hoặc Request-time APIs.

**Lưu ý Docker**: container Keycloak thuộc compose project `bizone` (repo root). Không chạy `docker compose down --remove-orphans` trong project khác trùng tên. Host port đã dùng: 3000 (BizOne), 3002 (BizOne POS WebSocket), 3100 (website storefront), 3306/6379 (MariaDB/Redis local), 3307/6380 (`bizone-core`), 3308/6381 (`bizone-payhub`), 4000/4001 (Payment Hub), 4002 (uptime monitor Payment Hub, P7.5), 8080 (Keycloak), 9000/9001 (MinIO).

**Metabase**: không thuộc dự án (không có trong BRD/SRS/PLAN). Báo cáo được xây trong app (P2.9, P4.2, P5.5). Container `metabase` trên máy đã dừng — không khởi động lại, không phụ thuộc vào nó.

**Phiên bản MariaDB & Keycloak** (cập nhật 2026-11-03):
- **MariaDB 10.11 LTS ở mọi nơi**: dev local (container `mariadbtest`, cổng 3306, volume `mariadbtest-10.11-data`, restart policy `unless-stopped`), Docker compose của 2 app, production. Server mặc định `utf8mb4` / `utf8mb4_unicode_ci`. Được dùng tính năng 10.11 (`INSERT … RETURNING`, `SKIP LOCKED`, `JSON_TABLE`, kiểu `UUID`…).
- `mariadbtest` dùng chung với dự án khác (`jasperserver`, `openapidb`): không xoá/reset DB của dự án khác.
- **Keycloak 26.8.1** (`docker-compose.keycloak.yml`): admin bootstrap qua `KC_BOOTSTRAP_ADMIN_USERNAME/PASSWORD`; health/metrics ở management port **9000** trong container (không publish ra host vì MinIO dùng 9000). Token Exchange v1 (`KC_FEATURES=token-exchange`) đã deprecated — P1.5 không xây trên nó (xem `documents/technical/OAuth2-Keycloak-Spec.md` §5.2).
- Rollback (giữ tạm, xoá khi chắc chắn không cần): container `mariadbtest-10.3` (đã dừng) + volume gốc `0da92de461be…` còn nguyên dữ liệu 10.3. Khôi phục: dừng `mariadbtest`, `docker rename mariadbtest-10.3 mariadbtest`, start, và đổi Keycloak về 23.0.7.
- Cột `updated_at`: dùng `@updatedAt` của Prisma (không có `ON UPDATE CURRENT_TIMESTAMP` ở DB) — SQL thuần phải tự set `updated_at`.

**Quy trình**: xem mục *Quy trình xây dựng & phát triển* ở đầu file (B1–B7).

---

## Stack kỹ thuật

| Component | Technology |
|-----------|-----------|
| Framework | NextJS 16 App Router (React 19, Turbopack, `cacheComponents`) |
| API | tRPC (BizOne) / REST (Payment Hub) |
| ORM | Prisma |
| DB | MariaDB 10.11 LTS (dev local, Docker compose, production) |
| Cache/Queue | Redis + BullMQ |
| Auth | Keycloak 26.8.1 (OIDC) — realms `bizone`, `payment-hub`, `partners`; access token 15 phút + refresh 7 ngày. Xem `documents/technical/OAuth2-Keycloak-Spec.md` |
| Storage | MinIO/S3 |
| Real-time | WebSocket + BroadcastChannel API |
| Validation | Zod |
| UI | TailwindCSS + shadcn/ui |

---

## Cấu hình môi trường

Giá trị thật nằm trong `.env.development` và `source/*/.env.local` (gitignored); repo chỉ có `.env.example`.

| Service | Host | Port | Credentials |
|---------|------|------|-------------|
| MariaDB BizOne | localhost | 3306 | `DB_USER` / `DB_PASSWORD` → bizonedb |
| MariaDB PayHub | localhost | 3306 | `DB_USER` / `DB_PASSWORD` → paymentdb |
| Redis | localhost | 6379 | `REDIS_PASSWORD` |
| MinIO | localhost | 9000/9001 | `MINIO_ACCESS_KEY` / `MINIO_SECRET_KEY` → bucket: bizone |
| Keycloak | localhost | 8080 | admin console: `KEYCLOAK_ADMIN_*`; user dev: `DEV_*_PASSWORD` trong `.env.development` |

---

## Modules BizOne (12 modules)

1. **POS (Bán hàng)** — dual-screen, WebSocket sync, mã vạch, thanh toán đa phương thức
2. **Quản lý Sản phẩm** — SKU, variants, categories (5 cấp), combo, import/export Excel
3. **Quản lý Kho** — nhập/xuất/chuyển kho, kiểm kê, cảnh báo tồn thấp, lô/HSD
4. **CRM** — lịch sử mua hàng, tích điểm, xếp hạng (Silver/Gold/VIP/Diamond), công nợ
5. **Quản lý Đơn hàng** — online/offline, tracking, đổi trả, kết nối GHN/GHTK
6. **Quản lý Nhân viên** — ca làm việc, chấm công, hoa hồng, RBAC chi tiết
7. **Báo cáo & Phân tích** — doanh thu, lợi nhuận, hàng chạy/chậm, export PDF/Excel
8. **Quản lý Nhà cung cấp** — purchase orders, công nợ NCC, so sánh giá nhập
9. **Omni Channel** — Website, Shopee, Lazada, TikTok Shop, Facebook, Zalo
10. **Kế toán & Tài chính** — quỹ tiền mặt, thu/chi, sổ quỹ, đối soát
11. **Marketing & Khuyến mãi** — coupon, flash sale, Buy X Get Y, campaign SMS/Email/Zalo
12. **Cài đặt & Cấu hình** — multi-branch, RBAC, notifications, templates

---

## Modules Payment Hub (8 modules)

1. **Transaction Engine** — state machine: Created→Pending→Success/Failed/Expired→Refunded
2. **Connector Engine** — hot-plug architecture, VNPay / MoMo / ZaloPay / VietQR
3. **Webhook Engine** — BullMQ async, retry 5 lần (exponential backoff), HMAC-SHA256
4. **Refund Module** — full/partial refund, multiple partial accumulation
5. **Reconciliation** — đối soát hàng ngày 00:00, matched/unmatched/amount_mismatch
6. **Dispute Module** — tra soát, đính kèm file, gửi đối tác
7. **Dashboard & Reports** — real-time WebSocket, export Excel/PDF/CSV
8. **Audit Log** — append-only, 90 ngày, không thể xóa/sửa

---

## Kế hoạch triển khai (PLAN.md)

| Giai đoạn | Tuần | Nội dung |
|-----------|------|---------|
| 1 — Nền tảng | 1–3 | Scaffolding, Docker, DB schema, Auth, API core, UI library |
| 2 — BizOne Core MVP | 4–8 | POS, Product, Inventory, Orders, CRM, Dashboard, Audit Log |
| 3 — Payment Hub MVP | 4–8 | Txn Engine, VNPay, VietQR, Webhook (song song với GĐ 2) |
| 4 — BizOne Mở rộng | 9–12 | Staff, Reports, Suppliers, Marketing, POS nâng cao, Multi-store |
| 5 — PayHub Mở rộng | 9–12 | MoMo, ZaloPay, Refund, Reconciliation, Reports (song song GĐ 4) |
| 6 — Nâng cao | 13–16 | Omni Channel, PWA Mobile, Performance, Security Hardening |

---

## Tài liệu dự án

| File | Mô tả |
|------|-------|
| `documents/technical/BRD-BizOne.md` | Business Requirements Document — BizOne |
| `documents/technical/SRS-BizOne.md` | Software Requirements Specification — BizOne (12 modules) |
| `documents/technical/URD-BizOne.md` | User Requirements Document — personas & use cases |
| `documents/technical/API-Design-BizOne.md` | Chi tiết API endpoints BizOne |
| `documents/technical/BRD-PaymentHub.md` | BRD — Payment Hub |
| `documents/technical/SRS-PaymentHub.md` | SRS — Payment Hub (8 modules) |
| `documents/technical/URD-PaymentHub.md` | URD — Payment Hub personas |
| `documents/technical/API-Design-PaymentHub.md` | Chi tiết API endpoints Payment Hub |
| `database/schema.sql` | Schema MariaDB cho BizOne |
| `database/schema_paymenthub.sql` | Schema MariaDB cho Payment Hub |
| `database/migration_001_connector_plugin.sql` | Migration connector plugin |
| `PLAN.md` | Kế hoạch xây dựng chi tiết 6 giai đoạn với prompts AI agent |
| `mockups-bizone/` | UI mockups 8 màn hình BizOne (HTML) |
| `mockups-paymenthub/` | UI mockup Payment Hub Admin (HTML) |
| `documents/handover/Connector-Plugin-Guide.md` | P7.1 — hướng dẫn bên thứ ba viết / ký / tải connector plugin Payment Hub |
| `documents/handover/DR-Runbook-PaymentHub.md` | P7.5 — backup / restore, giám sát, cảnh báo, suy giảm có kiểm soát, kế hoạch kiểm thử khôi phục, checklist production |

---

## Knowledge Graph (graphify)

Graph đã được build tại `graphify-out/` (2026-11-30, gồm cả mã nguồn + tài liệu):
- **8400 nodes · 25824 edges · 215 communities**
- `graphify-out/graph.html` — interactive visualization (> 5000 node → gộp theo community)
- `graphify-out/GRAPH_REPORT.md` — full analysis report
- `graphify-out/graph.json` — raw data cho GraphRAG (~11 MB, không đọc trực tiếp — dùng `graphify query "<câu hỏi>"`)

Chưa có trong graph: bảng / cột của file `.sql` (cần cài `graphifyy[sql]`).

### God Nodes (điểm kết nối trung tâm)
1. `getPrisma()` (BizOne) — 446 edges
2. `apiContext()` — 270 edges
3. `errorMessage()` — 251 edges
4. `getPrisma()` (Payment Hub) — 205 edges
5. `bizoneError()` — 198 edges

### Surprising Connections (phát hiện từ graph)
- **Merchant HMAC-SHA256 request signature** — node cầu nối giữa tài liệu Payment Hub API Design, URD và code xác thực merchant API
- **Create transaction endpoint** — nối API Design, URD và trang thanh toán / định tuyến
- Vòng import 2 file: `cashSession.service.ts` ↔ `payhubPayment.service.ts` (BizOne)

### Cập nhật graph
Trong Claude Code: `/graphify . --update` (không cần API key — Claude trích tài liệu). Chạy CLI trong terminal thì cần API key LLM khi có tài liệu / ảnh thay đổi; chỉ mã nguồn thay đổi thì không cần:
```bash
# ở thư mục gốc repo
graphify update .    # chỉ cập nhật mã nguồn (AST)
```
Graph được commit nên không được chép giá trị bí mật vào node.

---

## Thiết kế UI

| Color Token | Value | Dùng cho |
|-------------|-------|----------|
| primary | #2563EB | Nút chính, links |
| success | #10B981 | Trạng thái thành công |
| warning | #F59E0B | Cảnh báo |
| error | #EF4444 | Lỗi |
| Font | Inter | Toàn bộ UI |

POS UI: button tối thiểu 44×44px, font 16px+, numeric keypad lớn.

---

## Personas chính

| Persona | Vai trò | Màn hình chính |
|---------|---------|----------------|
| Anh Minh (Owner) | Chủ cửa hàng | Dashboard, Reports |
| Chị Lan (Manager) | Quản lý | Products, Warehouse, Staff |
| Bạn Tuấn (Seller) | Nhân viên bán hàng | POS |
| Khách hàng | Người mua | Customer Display (POS) |

---

## Conventions

- Response format API: `{ success, data, meta }` (thành công) / `{ success, error: { code, message, details } }` (lỗi)
- Error codes: `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `VALIDATION_ERROR`, `CONFLICT`, `RATE_LIMITED`
- Multi-tenant: mọi request cần header `X-Tenant-ID`
- Rate limit: 100 req/min (general), 300 req/min (POS), 10 req/min (auth)
- Pagination: bắt buộc cho mọi list endpoint, max 100/trang
- Idempotency key: bắt buộc cho mutation POS và Payment Hub (Redis TTL 24h)
- Auth: HMAC-SHA256 signature cho Payment Hub API (`X-Signature` header)

---

## Skills cài sẵn

| Skill | Path | Dùng khi |
|-------|------|----------|
| software-architecture-design | `.agents/skills/software-architecture-design/` | Thiết kế kiến trúc, ADR |
| frontend-design | `.agents/skills/frontend-design/` | Thiết kế UI/UX |
