# Tài liệu dự án BizOne & Payment Hub

| Phần | Thư mục | Nội dung |
|---|---|---|
| 1. Tài liệu kỹ thuật | [`technical/`](technical/) | Yêu cầu, đặc tả, thiết kế API — đầu vào để xây hệ thống |
| 2. Tài liệu bàn giao | [`handover/`](handover/) | Cài đặt, sử dụng, vận hành — mô tả phần **đã xây**. Bắt đầu từ [Handover-README.md](handover/Handover-README.md) |

Khi hai phần khác nhau, tài liệu bàn giao là bản đúng.

## 1. Tài liệu kỹ thuật

| Nhóm | BizOne | Payment Hub |
|---|---|---|
| Đề bài gốc | [bizone.txt](technical/bizone.txt) | [payment-hub.txt](technical/payment-hub.txt) |
| BRD — yêu cầu kinh doanh | [BRD-BizOne.md](technical/BRD-BizOne.md) | — |
| URD — yêu cầu người dùng | [URD-BizOne.md](technical/URD-BizOne.md) | [URD-PaymentHub.md](technical/URD-PaymentHub.md) |
| SRS — đặc tả phần mềm | [SRS-BizOne.md](technical/SRS-BizOne.md) | [SRS-PaymentHub.md](technical/SRS-PaymentHub.md) |
| Thiết kế API | [API-Design-BizOne.md](technical/API-Design-BizOne.md) | [API-Design-PaymentHub.md](technical/API-Design-PaymentHub.md) |
| OpenAPI | [OpenAPI-BizOne.yaml](technical/OpenAPI-BizOne.yaml) | [OpenAPI-PaymentHub.yaml](technical/OpenAPI-PaymentHub.yaml) |

Dùng chung: [OAuth2-Keycloak-Spec.md](technical/OAuth2-Keycloak-Spec.md) (xác thực) · [env.txt](technical/env.txt) (thông số môi trường dev — không dùng ở production, không giao cho bên nhận, xem S-1 / H-07).

## 2. Tài liệu bàn giao

| Nhóm | Tài liệu |
|---|---|
| Tổng quan, nghiệm thu | [Handover-README.md](handover/Handover-README.md) · [Known-Issues.md](handover/Known-Issues.md) · [UAT-Checklist.md](handover/UAT-Checklist.md) |
| Cài đặt, cấu hình | [Installation-Guide.md](handover/Installation-Guide.md) · [Configuration-Guide.md](handover/Configuration-Guide.md) |
| Sử dụng, quản trị | [User-Guide.md](handover/User-Guide.md) · [Admin-Guide.md](handover/Admin-Guide.md) |
| Vận hành, bảo mật | [Operations-Guide.md](handover/Operations-Guide.md) · [DR-Runbook-PaymentHub.md](handover/DR-Runbook-PaymentHub.md) · [Security-Guide.md](handover/Security-Guide.md) |
| Kiến trúc, phát triển | [System-Architecture.md](handover/System-Architecture.md) · [Developer-Guide.md](handover/Developer-Guide.md) |
| Tích hợp bên thứ ba | [Merchant-Integration-Guide.md](handover/Merchant-Integration-Guide.md) · [Connector-Plugin-Guide.md](handover/Connector-Plugin-Guide.md) |
