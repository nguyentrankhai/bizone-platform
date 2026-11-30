# Hướng dẫn tích hợp merchant — Payment Hub API

| | |
|---|---|
| **Phiên bản** | 1.0 — 30/11/2026 |
| **Đối tượng** | Lập trình viên của merchant tích hợp thanh toán qua Payment Hub |
| **Chi tiết đầy đủ** | [OpenAPI-PaymentHub.yaml](../technical/OpenAPI-PaymentHub.yaml) · [API-Design-PaymentHub.md](../technical/API-Design-PaymentHub.md) |

Mã mẫu §3 đã chạy thật với Payment Hub bản production ngày 30/11/2026 (tạo, gửi lại, trùng mã, tra cứu, lấy QR).

## 1. Chuẩn bị

Payment Hub cấp `api_key` và `api_secret` (hiện **một lần**). Gửi cho bên cấp: URL nhận webhook (HTTPS công khai). Giữ secret ở server, không đưa vào app / trình duyệt. Đồng bộ NTP.

## 2. Xác thực

| Header | Giá trị |
|---|---|
| `X-Api-Key` | api_key |
| `X-Timestamp` | Unix giây, lệch tối đa 300 giây |
| `X-Signature` | `hex(HMAC-SHA256(secret, METHOD + "\n" + PATH + "\n" + TIMESTAMP + "\n" + hex(SHA256(body))))` |
| `Idempotency-Key` | Chuỗi duy nhất mỗi thao tác. Nên có khi tạo giao dịch, **bắt buộc** khi hoàn tiền |

`PATH` gồm cả query string đúng như gửi. Body rỗng thì băm chuỗi rỗng. Ký **đúng chuỗi byte** gửi đi. Sai key / chữ ký 5 lần → khoá 15 phút (429).

## 3. Mã mẫu Node.js

```js
import { createHash, createHmac, randomUUID } from "node:crypto";
const BASE = process.env.PAYHUB_URL; // https://admin-payment.bizone.vn
const KEY = process.env.PAYHUB_API_KEY;
const SECRET = process.env.PAYHUB_API_SECRET;

export async function call(method, path, body, idempotencyKey) {
  const raw = body ? JSON.stringify(body) : "";
  const ts = Math.floor(Date.now() / 1000).toString();
  const bodyHash = createHash("sha256").update(raw).digest("hex");
  const signature = createHmac("sha256", SECRET)
    .update(`${method}\n${path}\n${ts}\n${bodyHash}`)
    .digest("hex");
  const res = await fetch(BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      "X-Api-Key": KEY,
      "X-Timestamp": ts,
      "X-Signature": signature,
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: raw || undefined,
  });
  return { status: res.status, body: await res.json() };
}

const r = await call("POST", "/api/v1/transactions", {
  merchant_txn_id: "ORDER-1001",
  amount: 150000,
  description: "Đơn hàng 1001",
  payment_method: "vietqr",          // bỏ trống = khách chọn trên trang Payment Hub
  return_url: "https://shop.example.vn/ket-qua",
  expiry_minutes: 15,
}, randomUUID());
```

## 4. API

| Việc | Gọi |
|---|---|
| Tạo giao dịch | `POST /api/v1/transactions` → 201 |
| Xem giao dịch | `GET /api/v1/transactions/{id hoặc txn_code}` |
| Xem theo mã của merchant | `GET /api/v1/transactions/merchant/{merchant_txn_id}` |
| Danh sách | `GET /api/v1/transactions` |
| Tạo / lấy QR (VietQR) | `POST /api/v1/qr/generate`, `GET /api/v1/qr/{txn_code}` |
| Hoàn tiền | `POST /api/v1/transactions/{id}/refund` |
| Sức khoẻ | `GET /api/v1/health` |

**Trường tạo giao dịch**

| Trường | Bắt buộc | Quy tắc |
|---|---|---|
| `merchant_txn_id` | Có | Duy nhất theo merchant |
| `amount` | Có | Số nguyên dương (VND) |
| `payment_method` | Không | `vnpay`, `vnpay_qr`, `vnpay_atm`, `vnpay_card`, `vietqr`, `momo_qr` (1.000–50 triệu), `zalopay_qr` (hạn ≥ 5 phút) |
| `expiry_minutes` | Không | 1–1440, mặc định 15 |
| `return_url`, `webhook_url` | Không | http/https |
| `description`, `customer_*`, `metadata`, `qr_size` (200/300/500) | Không | |

Kết quả: `txn_code`, `status`, `payment_url` (chuyển khách tới) và `qr_code` với phương thức có QR. Nếu phản hồi 201 có `payment_error`, giao dịch đã tạo nhưng chưa khởi tạo được phía đối tác: vẫn dùng `payment_url`, không tạo lại.

> Phản hồi **tạo** dùng `snake_case`; phản hồi **tra cứu** hiện dùng `camelCase` (`txnCode`, `merchantTxnId`) — khác OpenAPI (PROGRESS #55).

## 5. Trạng thái

`Created → Pending → Success / Failed / Expired`; `Success → PartiallyRefunded / Refunded`. Chỉ giao hàng khi nhận webhook `payment.success` hoặc tra cứu thấy `Success`. **Không** dựa vào việc khách quay về `return_url`.

## 6. Idempotency

| Tình huống | Kết quả |
|---|---|
| Gửi lại cùng key, cùng body | 201 cũ, header `Idempotent-Replayed` |
| Cùng key, khác body / đang xử lý | 409 |
| Key khác, trùng `merchant_txn_id` | 409 kèm `txn_code`, `payment_url` của giao dịch đã có |
| Header `Idempotency-Status: unavailable` | Hệ thống tạm không giữ key; trùng mã vẫn bị chặn |

## 7. Hoàn tiền

Body: `amount`, `reason` (≥ 3 ký tự). Kết quả: 200 `Completed`; 202 `Processing` (chờ, **không gửi yêu cầu mới**); 502 `PARTNER_ERROR` (đối tác từ chối); 503 (tạm ngừng — gửi lại **cùng key**). VietQR không hoàn qua API. Mặc định hoàn trong 30 ngày. Hoàn bất đồng bộ thất bại không có webhook: tra cứu `refunds[]`.

## 8. Webhook

| Sự kiện | Khi |
|---|---|
| `payment.success` / `payment.failed` / `payment.expired` | Kết quả thanh toán |
| `refund.completed` | Hoàn tiền xong |
| `dispute.resolved` | Đóng tra soát |

Header: `X-Webhook-Id` (giữ nguyên khi gửi lại — dùng để chống trùng), `X-Webhook-Event`, `X-Timestamp`, `X-Signature = hex(HMAC-SHA256(webhook_secret, X-Timestamp + "." + body thô))`.

```js
import { createHmac, timingSafeEqual } from "node:crypto";
export function verify(secret, headers, rawBody) {
  const ts = headers["x-timestamp"];
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${ts}.${rawBody}`).digest();
  const given = Buffer.from(headers["x-signature"] ?? "", "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
```

Trả 2xx nhanh (mặc định chờ 30 giây) sau khi đã lưu. Không phải 2xx → gửi lại sau 1 phút, 5 phút, 15 phút, 1 giờ, 6 giờ. Sự kiện có thể đến trùng hoặc trễ: đối chiếu `amount` và trạng thái đơn trước khi xử lý.

Payload chung: `event`, `transaction_id` (= `txn_code`), `merchant_txn_id`, `amount`, `currency`, `status`, `payment_method`, `partner`; thêm `partner_txn_id`, `paid_at` / `failure_reason`, `failed_at` / `expired_at`.

## 9. Lỗi

`{ "success": false, "error": { "code", "message", "details" } }`

| HTTP | Code | Việc cần làm |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Sửa dữ liệu |
| 401 | `UNAUTHORIZED` | Kiểm key, chữ ký, đồng hồ |
| 403 | `FORBIDDEN` | Merchant bị khoá |
| 404 | `NOT_FOUND` | |
| 409 | `CONFLICT` | Trùng mã / key |
| 429 | `RATE_LIMITED` | Chờ theo `Retry-After` |
| 502 | `PARTNER_ERROR` | Đối tác từ chối |
| 503 | `SERVICE_UNAVAILABLE` | Gửi lại sau `Retry-After`, **cùng Idempotency-Key** |

## 10. Bảng kiểm go-live

- [ ] Secret ở server; NTP
- [ ] Xử lý gửi lại (timeout → gửi lại cùng key)
- [ ] Kiểm chữ ký webhook, chống trùng `X-Webhook-Id`, so số tiền
- [ ] Thử: thành công, thất bại, hết hạn, trả trễ, webhook trùng, hoàn một phần, hoàn toàn phần
- [ ] Có job tra cứu giao dịch `Pending` quá hạn
