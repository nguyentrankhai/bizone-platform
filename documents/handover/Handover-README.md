# Hồ sơ bàn giao hệ thống BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Mã nguồn** | `git@github.com:nguyentrankhai/bizone-platform.git`, nhánh `main` |
| **Mốc mã nguồn** | Commit chứa tài liệu này (mã ứng dụng như `a86a1ff`, gồm QA-6 fix `09dfbf4`) |

## 1. Danh mục tài liệu bàn giao

| Tài liệu | Dành cho |
|---|---|
| [Installation-Guide.md](Installation-Guide.md) — Hướng dẫn cài đặt | Kỹ sư hệ thống |
| [Configuration-Guide.md](Configuration-Guide.md) — Cấu hình hệ thống | Kỹ sư hệ thống, quản trị |
| [User-Guide.md](User-Guide.md) — Hướng dẫn sử dụng cho người dùng cuối | Bán hàng, kho, quản lý, chủ cửa hàng, khách mua |
| [Admin-Guide.md](Admin-Guide.md) — Hướng dẫn cho người quản trị | Quản trị BizOne, Payment Hub, Keycloak |
| [Operations-Guide.md](Operations-Guide.md) — Vận hành hệ thống | Đội vận hành |
| [DR-Runbook-PaymentHub.md](DR-Runbook-PaymentHub.md) — Khôi phục thảm hoạ Payment Hub | Đội vận hành |
| [System-Architecture.md](System-Architecture.md) — Kiến trúc | Kỹ thuật |
| [Security-Guide.md](Security-Guide.md) — Bảo mật | An ninh, vận hành |
| [Known-Issues.md](Known-Issues.md) — Vấn đề tồn đọng | **Chủ dự án — nên đọc đầu tiên** |
| [UAT-Checklist.md](UAT-Checklist.md) — Kịch bản nghiệm thu | Hai bên |
| [Merchant-Integration-Guide.md](Merchant-Integration-Guide.md) — Tích hợp API thanh toán | Lập trình viên merchant |
| [Connector-Plugin-Guide.md](Connector-Plugin-Guide.md) — Viết connector thanh toán | Nhà phát hành connector |
| [Developer-Guide.md](Developer-Guide.md) — Phát triển, bảo trì | Đội phát triển |

Tài liệu yêu cầu và thiết kế có từ trước (BRD, SRS, URD, API-Design, OpenAPI, OAuth2-Keycloak-Spec) nằm ở [`../technical/`](../technical/), mục lục chung: [`../README.md`](../README.md). Khi khác nhau, bộ tài liệu bàn giao này mô tả phần **đã xây**.

## 2. Hạng mục bàn giao

| Hạng mục | Vị trí |
|---|---|
| Mã nguồn 3 ứng dụng | `source/bizone`, `source/payment-hub`, `source/storefront` |
| Migration và dữ liệu khởi tạo | `source/*/prisma` |
| Keycloak: realm, giao diện đăng nhập, compose | `keycloak/`, `docker-compose.keycloak.yml` |
| CI | `.github/workflows/ci.yml` |
| Script backup, khôi phục, đo tải, kiểm thử bảo mật | `source/payment-hub/scripts`, `source/bizone/scripts` |
| Nhật ký dự án | `PLAN.md`, `PROGRESS.md` |

Giao riêng qua kênh an toàn, **không** qua git: mật khẩu, khoá mã hoá, API key, khoá ký plugin, tài khoản nhà cung cấp.

## 3. Trạng thái

53 task: 46 hoàn thành, 7 đã xong mã nhưng chờ credential / thiết bị thật để nghiệm thu (VNPay, VietQR, cấu hình đối tác, MoMo, ZaloPay, Shopee–Lazada, TikTok–Facebook). Zalo chưa xây.

Kiểm thử tự động ở QA-6 (30/11/2026): format, lint, typecheck, test, build đạt ở cả 3 app; CI xanh. QA-6 fix: Payment Hub 260 test, các lỗi #182–#198 tái hiện lại đều hết (theo `PROGRESS.md`).

## 4. Điều kiện trước khi đưa vào sử dụng thật

- [ ] Gắn tag phiên bản bàn giao và cập nhật mốc mã nguồn ở đầu tài liệu
- [ ] Sửa hoặc chấp nhận các mục **Cao** trong Known-Issues
- [ ] Hạ tầng production theo Installation-Guide; bảng kiểm §12 đạt
- [ ] Security-Guide §8 đạt
- [ ] Credential thật, nghiệm thu từng đối tác
- [ ] UAT-Checklist ký
- [ ] Diễn tập khôi phục lần đầu
- [ ] Đào tạo người dùng, quản trị, vận hành

## 5. Quyết định chờ chủ dự án

| # | Câu hỏi |
|---|---|
| 1 | Triển khai bằng systemd hay bổ sung Docker cho đủ? |
| 2 | Nguồn báo có ngân hàng cho VietQR? |
| 3 | Nhà cung cấp SMS, SMTP, giám sát? |
| 4 | Mức sẵn sàng DB (HA, khôi phục theo thời điểm)? |
| 5 | Ngày hoàn tiền tối đa theo từng hợp đồng đối tác? |
| 6 | Chính sách lưu và xoá dữ liệu cá nhân? |

## 6. Lịch chuyển giao đề xuất

| Buổi | Nội dung | Người nhận |
|---|---|---|
| 1 | Kiến trúc, mã nguồn, vấn đề tồn đọng | Kỹ thuật |
| 2 | Cài đặt, cấu hình (thực hành trên staging) | Vận hành |
| 3 | Vận hành, backup, diễn tập sự cố | Vận hành |
| 4 | Quản trị BizOne, Payment Hub, Keycloak | Quản trị |
| 5 | Sử dụng: POS, kho, đơn hàng, kế toán | Người dùng |
| 6 | Nghiệm thu UAT | Hai bên |

## 7. Biên bản bàn giao

| Nội dung | Bên giao | Bên nhận |
|---|---|---|
| Mã nguồn (commit / tag) | | |
| Tài liệu theo §1 | | |
| Thông tin bí mật (danh mục, kênh giao) | | |
| Quyền truy cập repo, tên miền, máy chủ, nhà cung cấp | | |
| Vấn đề tồn đọng đã được giải thích | | |
| Họ tên, chức vụ | | |
| Ngày, chữ ký | | |
