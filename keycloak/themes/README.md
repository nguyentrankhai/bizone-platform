# Keycloak themes

- `bizone/` — giao diện đăng nhập realm `bizone` (Keycloak 26.8, kế thừa `keycloak.v2`).
- `payment-hub/` — realm `payment-hub`, kế thừa `bizone`: chỉ đổi logo, màu khung thương hiệu và câu chữ.

## Nguyên tắc

Theme **không copy template trang nào** của Keycloak; chỉ dùng các điểm ghi đè được hỗ trợ. Luồng xác thực, script bảo mật và các trang OTP / passkey / đặt lại mật khẩu vẫn là của Keycloak, nên nâng cấp Keycloak không phải gộp lại template. Không thêm `template.ftl` / `login.ftl` nếu CSS hoặc messages làm được.

| Muốn đổi | Sửa ở |
|----------|-------|
| Màu, bo góc, cỡ control, bề rộng cột | khối *Tokens* đầu `login/resources/css/bizone.css` (khớp `source/bizone/app/globals.css`) |
| Chữ trên form, câu quảng bá, số liệu phiếu minh hoạ | `login/messages/messages_vi.properties`, `messages_en.properties` (giữ 2 file cùng khoá `bz*`) |
| Logo, favicon | `login/resources/img/`; chữ "BizOne" là khoá `loginTitleHtml` |
| Các dòng trên phiếu minh hoạ | `bzReceiptRows` trong `theme.properties` + khoá `bzRow.<tên>` / `bzRow.<tên>.amount` trong messages |
| Khung thương hiệu, dòng bản quyền | `login/footer.ftl` |
| Bật / tắt khung thương hiệu | `bzBrandPanel` trong `login/theme.properties` |

- Sửa `bizone.css` → tăng `?v=` trong `theme.properties` của **cả hai** theme (production cache tệp theme 30 ngày).
- Production cache template: đổi `.ftl` / `.properties` phải khởi động lại Keycloak. `start-dev` đọc lại ngay.
- `accountTemporarilyDisabledMessage` phải giống hệt `invalidUserMessage`, nếu không trang đăng nhập làm lộ tài khoản đang bị khoá.
- `form#kc-form-login` được `source/*/scripts/auth/login.mjs` dùng — không đổi.

## Theme cho realm khác

Làm như `payment-hub/`: ghi đè token (`--bz-mark`, `--bz-panel-bg`…) trong 1 file CSS, messages và ảnh; không cần `.ftl`. Không muốn khung thương hiệu thì chỉ cần `login/theme.properties`:

```properties
parent=bizone
bzBrandPanel=false
```

## Áp dụng vào Keycloak đã có dữ liệu

`--import-realm` bỏ qua realm đã tồn tại, nên sau khi gắn volume cần bật theme và "Ghi nhớ đăng nhập" một lần:

1. `docker compose --env-file .env.development -f docker-compose.keycloak.yml up -d` (tạo lại container để có volume themes; dữ liệu nằm ở `keycloakdb`).
2. Admin console → realm **bizone** → *Realm settings* → *Themes* → Login theme = `bizone`; tab *Login* → bật *Remember me*.
3. Realm **payment-hub** → Login theme = `payment-hub`; tab *Localization* → bật, ngôn ngữ `en` + `vi`, mặc định `vi`. Tab *Login* → bật *Remember me*.

"Quên mật khẩu" chỉ gửi được thư khi realm đã khai SMTP (*Realm settings → Email*).

## Giấy phép

Font Inter (`login/resources/fonts/`): SIL Open Font License 1.1, Copyright 2016 The Inter Project Authors — https://github.com/rsms/inter, toàn văn: `login/resources/fonts/OFL.txt`.
