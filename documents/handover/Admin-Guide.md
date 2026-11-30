# Sổ tay quản trị — BizOne & Payment Hub

| | |
|---|---|
| **Phiên bản** | 1.0 |
| **Ngày** | 30/11/2026 |
| **Đối tượng** | (A) Quản trị viên BizOne, một phần Quản lý cửa hàng · (B) Quản trị viên Payment Hub · (C) Người quản trị danh tính Keycloak |
| **Phạm vi** | Công việc quản trị hằng ngày trên giao diện ứng dụng và Keycloak admin console |
| **Ngoài phạm vi** | Cài đặt: `Installation-Guide.md` · Biến môi trường: `Configuration-Guide.md` · Sao lưu, giám sát, khôi phục: `Operations-Guide.md` và `DR-Runbook-PaymentHub.md` · Bán hàng hằng ngày: `User-Guide.md` |

**Quy ước trong tài liệu**

- Chữ **đậm** là nhãn nút, tab, trường đúng như trên màn hình. Chữ `mã` là giá trị kỹ thuật.
- "Menu → A → B" là đường đi từ thanh bên trái.
- Tài liệu mô tả theo mã nguồn. Chức năng không có trong mã không được mô tả. Chỗ nào giao diện chưa có hoặc dễ gây hiểu nhầm được ghi rõ bằng dòng **Lưu ý**.
- Tài liệu không chứa mật khẩu hoặc secret. Không ghi secret vào phiếu yêu cầu, chat hay email.

---

## Mục lục
**Phần A — Quản trị BizOne**

- [A1. Vai trò và ma trận quyền](#a1)
- [A2. Nhân viên và tài khoản](#a2)
- [A3. Vai trò tuỳ chỉnh](#a3)
- [A4. Chi nhánh và cấu hình theo chi nhánh](#a4)
- [A5. Ca làm việc, chấm công, hoa hồng](#a5)
- [A6. Kênh bán Website](#a6)
- [A7. Kênh Shopee, Lazada, TikTok Shop, Facebook / Instagram](#a7)
- [A8. Thông báo](#a8)
- [A9. Chiến dịch SMS / Email](#a9)
- [A10. Quỹ và danh mục thu chi](#a10)
- [A11. Audit Log](#a11)
- [A12. Checklist khởi tạo cửa hàng mới](#a12)
- [A13. Giới hạn cần biết của BizOne](#a13)

**Phần B — Quản trị Payment Hub**

- [B1. Vai trò và phạm vi](#b1)
- [B2. Dashboard và cảnh báo](#b2)
- [B3. Giao dịch](#b3)
- [B4. Hoàn tiền](#b4)
- [B5. Đối tác thanh toán](#b5)
- [B6. Định tuyến, dự phòng, circuit breaker](#b6)
- [B7. Connector và plugin](#b7)
- [B8. Webhook](#b8)
- [B9. Đối soát](#b9)
- [B10. Tra soát](#b10)
- [B11. Báo cáo và xuất file](#b11)
- [B12. Trung tâm thông báo](#b12)
- [B13. Audit Log](#b13)
- [B14. Merchant và API key](#b14)
- [B15. Trang chưa dùng được và giới hạn](#b15)

**Phần C — Quản trị danh tính (Keycloak)**

- [C1. Các realm và thông số](#c1)
- [C2. Tạo người dùng quản trị Payment Hub](#c2)
- [C3. Tạo quản trị viên BizOne đầu tiên của một cửa hàng](#c3)
- [C4. Đặt lại mật khẩu](#c4)
- [C5. Mở khoá tài khoản bị khoá do sai mật khẩu](#c5)
- [C6. Kết thúc phiên, vô hiệu hoá tài khoản](#c6)
- [C7. Vai trò và thuộc tính](#c7)

**Phần D — Vận hành quản trị**

- [D1. Lịch công việc](#d1)
- [D2. Xử lý sự cố thường gặp](#d2)
- [D3. Nguyên tắc an toàn](#d3)

---

# Phần A — Quản trị BizOne

<a id="a1"></a>
## A1. Vai trò và ma trận quyền
### A1.1 Cách quyền được tính

1. Mỗi người đăng nhập qua Keycloak (realm `bizone`). Token mang `tenant_id` (cửa hàng) và các vai trò `bizone-*`.
2. Vai trò hệ thống cho một bộ quyền cố định. Không sửa được trên giao diện.
3. Vai trò tuỳ chỉnh (tạo trong BizOne) **cộng thêm** quyền. Vai trò tuỳ chỉnh không bớt được quyền của vai trò hệ thống.
4. Nhân viên đã cho nghỉ việc bị chặn mọi thao tác, kể cả khi token còn hạn.
5. Phạm vi chi nhánh lấy từ các chi nhánh đã tick khi phân quyền.

Thanh bên trái hiện **đủ mọi mục cho mọi người**. Người không có quyền vẫn mở được trang nhưng dữ liệu báo lỗi dạng `Required permission: omni:manage`. Đây là hành vi đúng, không phải lỗi hệ thống.

### A1.2 Năm vai trò hệ thống
| Vai trò trên giao diện | Vai trò Keycloak | Dùng cho |
|---|---|---|
| Quản trị viên | `bizone-admin` | Chủ cửa hàng, quản trị. Toàn quyền |
| Quản lý | `bizone-manager` | Vận hành, báo cáo. Không sửa cấu hình, không tạo nhân viên |
| Nhân viên bán hàng | `bizone-seller` | POS, tra cứu sản phẩm, khách hàng, đơn hàng |
| Nhân viên kho | `bizone-warehouse` | Nhập, xuất, kiểm kê, chuyển kho |
| Người xem | `bizone-viewer` | Chỉ xem dữ liệu và báo cáo |

### A1.3 Ma trận vai trò × quyền
✔ = có, – = không. `admin:*` nghĩa là mọi quyền.

| Quyền | Ý nghĩa | Quản trị viên | Quản lý | Bán hàng | Kho | Người xem |
|---|---|:-:|:-:|:-:|:-:|:-:|
| `pos:write` | Mở, khoá ca; bán; huỷ; đổi trả | ✔ | ✔ | ✔ | – | – |
| `pos:read` | Xem hoá đơn, ca | ✔ | ✔ | ✔ | – | ✔ |
| `product:write` | Thêm, sửa, xoá sản phẩm, danh mục, import | ✔ | ✔ | – | – | – |
| `product:read` | Xem sản phẩm | ✔ | ✔ | ✔ | ✔ | ✔ |
| `inventory:write` | Phiếu kho, kiểm kê, chuyển kho, quản lý kho | ✔ | ✔ | – | ✔ | – |
| `inventory:read` | Xem tồn kho | ✔ | ✔ | ✔ | ✔ | ✔ |
| `order:write` | Tạo đơn, đổi trạng thái, hoàn trả đơn | ✔ | ✔ | ✔ | – | – |
| `order:read` | Xem đơn hàng | ✔ | ✔ | ✔ | ✔ | ✔ |
| `crm:write` | Thêm, sửa, gộp khách hàng | ✔ | ✔ | – | – | – |
| `crm:read` | Xem khách hàng | ✔ | ✔ | ✔ | – | ✔ |
| `crm:manage_points` | Điều chỉnh điểm thưởng | ✔ | ✔ | – | – | – |
| `crm:manage_debt` | Ghi nợ, thu nợ khách | ✔ | ✔ | – | – | – |
| `report:read` | Dashboard, báo cáo, xuất file | ✔ | ✔ | – | – | ✔ |
| `staff:write` | Tạo, sửa, khoá nhân viên; đặt lại mật khẩu; vai trò | ✔ | – | – | – | – |
| `staff:read` | Xem danh sách nhân viên, vai trò, lịch ca | ✔ | ✔ | – | – | – |
| `staff:view_audit_log` | Xem, xuất Audit Log | ✔ | ✔ | – | – | – |
| `staff:manage_shift` | Tạo ca, phân ca | ✔ | ✔ | – | – | – |
| `staff:manage_attendance` | Xem chấm công của người khác | ✔ | ✔ | – | – | – |
| `staff:manage_commission` | Quy tắc, tính lại, thanh toán hoa hồng | ✔ | – | – | – | – |
| `supplier:read` | Xem nhà cung cấp, đơn nhập | ✔ | ✔ | – | ✔ | – |
| `supplier:write` | Thêm, sửa nhà cung cấp | ✔ | ✔ | – | – | – |
| `supplier:manage_po` | Đơn nhập, nhận hàng, thanh toán NCC | ✔ | ✔ | – | – | – |
| `marketing:coupon` | Mã giảm giá, voucher | ✔ | ✔ | – | – | – |
| `marketing:flash_sale` | Flash sale | ✔ | ✔ | – | – | – |
| `marketing:promotion` | Mua X tặng Y, combo | ✔ | ✔ | – | – | – |
| `marketing:campaign` | Chiến dịch SMS / Email | ✔ | ✔ | – | – | – |
| `accounting:read` | Xem sổ quỹ, thu chi, báo cáo tài chính | ✔ | ✔ | – | – | – |
| `accounting:fund` | Tạo quỹ, chuyển quỹ, kiểm quỹ, nộp tiền ca | ✔ | ✔ | – | – | – |
| `accounting:revenue_expense` | Phiếu thu chi, danh mục thu chi | ✔ | ✔ | – | – | – |
| `accounting:debt` | Tổng hợp công nợ | ✔ | ✔ | – | – | – |
| `omni:manage` | Kênh Website, sàn, đồng bộ | ✔ | – | – | – | – |
| `config:read` | Xem chi nhánh, cấu hình thông báo, mẫu, lịch sử gửi | ✔ | ✔ | – | – | – |
| `config:write` | Sửa chi nhánh, cấu hình thông báo, mẫu | ✔ | – | – | – | – |
| `admin:*` | Mọi quyền; nhận cảnh báo đồng bộ kênh bán | ✔ | – | – | – | – |

Chấm công của chính mình (check-in / check-out), thông báo và tuỳ chọn thông báo cá nhân mở cho mọi nhân viên đang làm việc. Không cần quyền riêng.

### A1.4 Danh mục quyền chi tiết (54 mã)
Đây là các ô tick ở trang **Phân quyền**. Mỗi mã mở **một** quyền ở cột phải.

| Nhóm | Các mã (nhãn trên màn hình) | Quyền được mở |
|---|---|---|
| POS | **Tạo hóa đơn**, **Hủy hóa đơn**, **Đổi trả hóa đơn**, **Quản lý ca** | `pos:write` |
| POS | **Xem hóa đơn** | `pos:read` |
| Sản phẩm | **Thêm sản phẩm**, **Sửa sản phẩm**, **Xóa sản phẩm**, **Quản lý danh mục**, **Import/Export sản phẩm** | `product:write` |
| Sản phẩm | **Xem sản phẩm** | `product:read` |
| Kho hàng | **Tạo phiếu nhập/xuất**, **Kiểm kê kho**, **Chuyển kho** | `inventory:write` |
| Kho hàng | **Xem tồn kho** | `inventory:read` |
| Khách hàng | **Thêm khách hàng**, **Sửa khách hàng** | `crm:write` |
| Khách hàng | **Xem khách hàng** | `crm:read` |
| Khách hàng | **Quản lý điểm thưởng** | `crm:manage_points` |
| Khách hàng | **Quản lý công nợ** | `crm:manage_debt` |
| Đơn hàng | **Cập nhật trạng thái**, **Quản lý đổi trả** | `order:write` |
| Đơn hàng | **Xem đơn hàng** | `order:read` |
| Nhân viên | **Thêm nhân viên**, **Sửa nhân viên**, **Xóa nhân viên** | `staff:write` |
| Nhân viên | **Xem nhân viên** | `staff:read` |
| Nhân viên | **Quản lý ca làm việc** / **Quản lý chấm công** / **Quản lý hoa hồng** / **Xem audit log** | `staff:manage_shift` / `staff:manage_attendance` / `staff:manage_commission` / `staff:view_audit_log` |
| Báo cáo | **Xem dashboard**, **Xem báo cáo doanh thu**, **Xem báo cáo lợi nhuận**, **Xem báo cáo tồn kho**, **Xuất báo cáo** | `report:read` |
| Nhà cung cấp | **Thêm nhà cung cấp**, **Sửa nhà cung cấp** | `supplier:write` |
| Nhà cung cấp | **Xem nhà cung cấp** / **Quản lý đơn nhập** | `supplier:read` / `supplier:manage_po` |
| Omni Channel | **Quản lý kết nối kênh**, **Đồng bộ sản phẩm**, **Đồng bộ đơn hàng** | `omni:manage` |
| Marketing | **Quản lý mã giảm giá** / **Quản lý flash sale** / **Quản lý khuyến mãi** / **Chiến dịch SMS / Email** | `marketing:coupon` / `marketing:flash_sale` / `marketing:promotion` / `marketing:campaign` |
| Kế toán | **Xem sổ quỹ, thu chi, báo cáo tài chính** / **Quản lý quỹ** / **Quản lý thu chi** / **Quản lý công nợ** | `accounting:read` / `accounting:fund` / `accounting:revenue_expense` / `accounting:debt` |
| Cài đặt | **Xem cấu hình** / **Cập nhật cấu hình** | `config:read` / `config:write` |
| Cài đặt | **Quản lý vai trò** | `staff:write` |

**Lưu ý quan trọng**

- Hệ thống kiểm ở mức **quyền** (cột phải), không kiểm từng mã. Tick riêng **Hủy hóa đơn** là mở cả bán hàng, đổi trả, quản lý ca (`pos:write`). Tick **Thêm khách hàng** là mở cả sửa và gộp khách.
- Danh mục có cơ chế mã "để dành" (chú thích `module chưa xây dựng`, không có tác dụng khi gán). Ở phiên bản này **không còn mã nào để dành**: cả 54 mã đều có hiệu lực.
- **Xóa nhân viên** chỉ mở `staff:write`. Ứng dụng không có thao tác xoá nhân viên, chỉ có **Cho nghỉ việc**.
- Nhân viên bán hàng không có `crm:write`, nên không thêm được khách hàng mới.

<a id="a2"></a>
## A2. Nhân viên và tài khoản
**Ai làm:** người có `staff:write` (mặc định chỉ Quản trị viên). Quản lý xem được danh sách.
**Ở đâu:** Menu → **Nhân viên** (`/staff`), tab **Nhân viên**.

Một nhân viên gồm hai phần: hồ sơ trong BizOne và tài khoản Keycloak (mật khẩu, vai trò `bizone-*`). BizOne tự tạo và cập nhật tài khoản Keycloak. Không cần vào Keycloak cho việc hằng ngày.

### A2.1 Thêm nhân viên
Điều kiện: đã có ít nhất một chi nhánh hoạt động. Nếu chưa, form báo *"Chưa có chi nhánh hoạt động — cần tạo chi nhánh trước khi phân quyền."* (xem [A4](#a4)).

1. Bấm **+ Thêm nhân viên**.
2. Nhập **Họ tên \***, **Tên đăng nhập \***, **Email**, **Số điện thoại**, **Mật khẩu ban đầu \***.
3. Giữ tick **Bắt đổi mật khẩu lần đăng nhập đầu**.
4. Ở bảng **Phân quyền theo chi nhánh \***, tick ô giao giữa vai trò và chi nhánh. Mặc định form tick sẵn Nhân viên bán hàng ở chi nhánh đầu tiên — sửa lại nếu cần.
5. Bấm **Tạo nhân viên**.

Kết quả: hồ sơ xuất hiện trong danh sách; người đó đăng nhập được ngay.

Quy tắc:

| Trường | Quy tắc |
|---|---|
| Tên đăng nhập | 3–100 ký tự; chữ thường, số và `. _ @ -`. Không đổi được sau khi tạo. Duy nhất trong **toàn realm** `bizone`, kể cả giữa các cửa hàng |
| Email | Không trùng nhân viên khác. Dùng được để đăng nhập |
| Mật khẩu | 8–128 ký tự; Keycloak không cho trùng tên đăng nhập hoặc email |
| Phân quyền | Ít nhất một ô; tối đa 50 |

Thao tác là trọn gói: nếu lưu hồ sơ lỗi, tài khoản Keycloak vừa tạo bị xoá theo.

### A2.2 Sửa thông tin, vai trò, chi nhánh
1. Tìm nhân viên bằng ô **Tìm tên, SĐT, email...**, bộ lọc **Tất cả vai trò** và trạng thái (**Đang làm việc** / **Đã nghỉ** / **Tất cả trạng thái**). Danh sách mặc định chỉ hiện người đang làm việc.
2. Bấm **Sửa** ở cuối dòng.
3. Đổi **Họ tên**, **Email**, **Số điện thoại** hoặc bảng **Phân quyền theo chi nhánh**.
4. Bấm **Lưu**.

Hiệu lực:

- Vai trò tuỳ chỉnh và chi nhánh: có hiệu lực gần như ngay (bộ nhớ đệm bị xoá khi lưu).
- Vai trò hệ thống nằm trong token: có hiệu lực khi token được làm mới, chậm nhất 15 phút. Muốn ngay: yêu cầu nhân viên **Đăng xuất** rồi đăng nhập lại, hoặc kết thúc phiên ở Keycloak ([C6](#c6)).

Quy tắc cần biết:

- Lưu vai trò sẽ **đồng bộ lại toàn bộ** vai trò `bizone-*` trên Keycloak theo bảng phân quyền. Người hiện nhãn *"Chưa phân quyền trong BizOne"* (tài khoản tạo thẳng trong Keycloak, ví dụ quản trị viên đầu tiên) phải được tick lại đúng vai trò trước khi bấm **Lưu**. Nếu tick nhầm vai trò thấp, người đó mất vai trò cũ.
- Vai trò chọn theo từng chi nhánh nhưng **quyền như nhau ở mọi chi nhánh đã gán**. Cột chi nhánh chỉ quyết định phạm vi dữ liệu.

### A2.3 Đặt lại mật khẩu
1. Bấm **Sửa** → nhập mật khẩu mới (≥ 8 ký tự) vào ô **Đặt lại mật khẩu**.
2. Bấm **Đặt lại**. Màn hình báo *"Đã đặt lại mật khẩu"*.

Mật khẩu này là tạm. Nhân viên phải đổi khi đăng nhập lần sau. Gửi mật khẩu tạm qua kênh riêng, không qua nhóm chat chung.

Nếu báo *"Nhân viên chưa có tài khoản Keycloak"*: hồ sơ có trước khi dùng Keycloak. Tạo tài khoản trong Keycloak cùng tên đăng nhập ([C3](#c3)).

### A2.4 Cho nghỉ việc và kích hoạt lại
1. Bấm **Sửa** → **Cho nghỉ việc** (góc trái dưới hộp thoại). Không có bước hỏi lại.
2. Để mở lại: lọc **Đã nghỉ** → **Sửa** → **Kích hoạt lại**.

Kết quả: hồ sơ chuyển **Đã nghỉ**, tài khoản Keycloak bị tắt. Mọi thao tác bị chặn với thông báo *"Tài khoản nhân viên đã bị vô hiệu hoá"*. Kết nối POS thời gian thực bị đóng trong vòng khoảng 60 giây. Dữ liệu cũ (hoá đơn, hoa hồng) giữ nguyên. Không có thao tác xoá nhân viên.

### A2.5 Quy tắc chống leo thang quyền
Áp dụng khi người thao tác **không phải** Quản trị viên (ví dụ có vai trò tuỳ chỉnh mang `staff:write`):

| Việc | Bị từ chối khi | Thông báo |
|---|---|---|
| Cấp vai trò | Vai trò là Quản trị viên hoặc Quản lý | *Chỉ Quản trị viên được cấp vai trò "…"* |
| Cấp vai trò | Vai trò có quyền mà người cấp không có | *Không thể cấp vai trò "…" có quyền bạn không có: …* |
| Sửa, khoá, đặt mật khẩu nhân viên | Nhân viên đó là Quản trị viên hoặc Quản lý | *Chỉ Quản trị viên được thao tác trên nhân viên có vai trò "…"* |
| Sửa, khoá, đặt mật khẩu nhân viên | Nhân viên đó có quyền người thao tác không có | *Nhân viên này có quyền bạn không có: …* |
| Tạo, sửa, xoá vai trò | Vai trò có (hoặc từng có) quyền người sửa không có | *Không thể đặt cho vai trò quyền bạn không có: …* |

Hệ thống xét cả vai trò trên Keycloak, không chỉ vai trò trong BizOne. Keycloak không truy cập được thì thao tác bị từ chối (an toàn trước).

Với mọi người, kể cả Quản trị viên:

- *Không thể tự gỡ vai trò Quản trị viên của mình*.
- *Không thể tự vô hiệu hoá tài khoản của mình*.

Vì vậy mỗi cửa hàng nên có **ít nhất hai** Quản trị viên.

<a id="a3"></a>
## A3. Vai trò tuỳ chỉnh
**Ai làm:** `staff:write`. **Ở đâu:** Menu → **Nhân viên** → tab **Phân quyền** (`/staff/roles`).

Dùng khi cần thêm quyền cho một nhóm người. Ví dụ "Kế toán" = Người xem + các mã nhóm Kế toán.

### A3.1 Tạo
1. Cột trái: bấm **+ Thêm vai trò**. Hoặc chọn một vai trò có sẵn rồi bấm **Sao chép quyền** để bắt đầu từ bộ quyền đó.
2. Nhập **Tên vai trò \***, **Mô tả**.
3. Tick các mã quyền theo nhóm (xem [A1.4](#a1)).
4. Bấm **Tạo vai trò**.
5. Gán cho nhân viên ở [A2.2](#a2). Vai trò tuỳ chỉnh có nhãn *tuỳ chỉnh* trong bảng phân quyền.

### A3.2 Sửa, xoá
- **Sửa** → đổi ô tick → **Lưu vai trò**. Mọi người đang giữ vai trò bị ảnh hưởng ngay.
- **Xoá**: không có bước hỏi lại. Đang có người dùng thì báo *"Vai trò đang gán cho N nhân viên — gỡ khỏi nhân viên trước"*.
- Vai trò hệ thống chỉ xem: *"Vai trò hệ thống — quyền gắn với vai trò Keycloak, không sửa được."*

Quy tắc:

- Người chỉ có vai trò tuỳ chỉnh vẫn đăng nhập được. Quyền lấy từ cơ sở dữ liệu của cửa hàng.
- Không mã nào cấp được `admin:*`. Vai trò tuỳ chỉnh không bao giờ thành Quản trị viên.
- Muốn mở trang, cần cả quyền xem (`…:read`) lẫn quyền ghi. Ví dụ quản lý nhân viên cần cả **Xem nhân viên**.
- Báo *"Có quyền không tồn tại — chạy lại db:seed để cập nhật danh mục quyền"*: danh mục quyền trong DB cũ hơn mã nguồn. Nhờ kỹ thuật chạy seed (xem `Operations-Guide.md`).

<a id="a4"></a>
## A4. Chi nhánh và cấu hình theo chi nhánh
**Ai làm:** xem cần `config:read` (Quản lý), sửa cần `config:write` (Quản trị viên).
**Ở đâu:** Menu → **Cài đặt** (`/settings/branches`). Mục **Cài đặt** hiện chỉ có trang Chi nhánh; `/settings` tự chuyển sang trang này.

### A4.1 Thêm chi nhánh
1. Bấm **Thêm chi nhánh**.
2. Nhập **Mã chi nhánh \*** (chữ, số, `-`, `_`; tự viết hoa), **Tên chi nhánh \***, **Địa chỉ**, **Điện thoại**, **Email**, **Mã số thuế**.
3. Giữ tick **Tạo kho bán hàng cho chi nhánh**. Hệ thống tạo kho mã `KHO-<mã chi nhánh>`.
4. Tick **Đặt làm chi nhánh mặc định** nếu cần. Bấm **Lưu**.

**Lưu ý — luôn giữ tick tạo kho.** POS, website và sàn trừ tồn ở *kho hoạt động đầu tiên của chi nhánh*. Kho tạo ở Menu → **Kho hàng** → **Thêm kho** là kho **chung** (không gắn chi nhánh) và giao diện không có chỗ gắn sau. Bỏ tick là chi nhánh không có kho bán; kênh online sẽ báo *"Chi nhánh "…" chưa có kho hoạt động"*. Cách sửa khi lỡ bỏ tick: nếu chi nhánh chưa phát sinh giao dịch, **Xoá** rồi tạo lại; nếu đã phát sinh, nhờ kỹ thuật gắn kho trong cơ sở dữ liệu.

### A4.2 Ngừng, mở lại, đặt mặc định, xoá
| Nút | Điều kiện / kết quả |
|---|---|
| **Đặt mặc định** | Chi nhánh phải đang hoạt động. Chi nhánh mặc định dùng cho người chưa được gán chi nhánh |
| **Ngừng** | Không ngừng được chi nhánh mặc định hoặc chi nhánh đang có ca POS chưa khoá |
| **Mở lại** | Không điều kiện |
| **Xoá** | Chỉ hiện khi không có hoá đơn và không phải mặc định. Đã phát sinh ca, đơn, phiếu kho… thì báo *"… chỉ có thể ngừng hoạt động"* |

### A4.3 Cấu hình riêng của chi nhánh
1. Bấm tên chi nhánh → tab **Cấu hình riêng**.
2. Điền ô cần ghi đè. Ô để trống dùng giá trị chung (hiện dạng gợi ý *"Trống = dùng chung: …"*).
3. Bấm **Lưu**. Tab **Thông tin** và **Cấu hình riêng** lưu độc lập; lưu tab nào chỉ ghi tab đó.

| Trường | Tác dụng |
|---|---|
| **Tên in trên hoá đơn / màn hình khách** | Tên cửa hàng trên hoá đơn, màn hình khách |
| **Tiền tố mã hoá đơn** | Ví dụ `HN` → `HN2611100001` |
| **BIN ngân hàng (VietQR)** | 6 số, ví dụ 970436 |
| **Tên ngân hàng**, **Số tài khoản nhận tiền**, **Tên chủ tài khoản** | QR chuyển khoản trên POS. Cần tối thiểu BIN + số tài khoản, thiếu thì POS không hiện QR |
| **Lời chào cuối hoá đơn** | Dòng cuối hoá đơn in |

Nhập sai số tài khoản là khách chuyển tiền nhầm chỗ. Sau khi lưu, quét thử QR bằng app ngân hàng và đối chiếu tên người nhận.

**Lưu ý — cấu hình chung toàn cửa hàng chưa có màn hình.** Giá trị chung nằm ở bảng `store_config` của cơ sở dữ liệu cửa hàng: tên, địa chỉ, SĐT cửa hàng, tài khoản ngân hàng chung, `invoice_prefix`, `receipt_footer`, `loyalty_rate` (tỷ lệ tích điểm), `attendance_grace_minutes` (số phút cho phép đi trễ). Cách đặt thực tế: dùng **Cấu hình riêng** của từng chi nhánh cho 7 trường trên; các khoá còn lại nhờ kỹ thuật sửa trong DB.

### A4.4 Phạm vi chi nhánh của người dùng
| Người dùng | Thấy gì |
|---|---|
| Quản trị viên | Mọi chi nhánh, chọn được **Tất cả chi nhánh** |
| Quản lý **không** gán chi nhánh | Như trên |
| Người khác, kể cả Quản lý đã gán | Chỉ các chi nhánh được gán |
| Không gán chi nhánh nào | Chỉ chi nhánh mặc định |

Đổi chi nhánh làm việc ở nút có biểu tượng cửa hàng trên thanh trên. Trang tự tải lại. Dữ liệu dùng chung mọi chi nhánh: sản phẩm và giá, khách hàng và điểm, nhà cung cấp, khuyến mãi, nhân viên, Audit Log.

Form tạo nhân viên luôn buộc chọn chi nhánh. Vì vậy Quản lý tạo qua BizOne luôn là quản lý **theo chi nhánh**, kể cả khi tick đủ mọi chi nhánh: không có mục **Tất cả chi nhánh** và không sửa được dữ liệu chung (ca chung, quỹ chung).

<a id="a5"></a>
## A5. Ca làm việc, chấm công, hoa hồng
### A5.1 Ca làm việc

**Ai làm:** `staff:manage_shift` (thực tế: Quản trị viên — xem lưu ý). **Ở đâu:** **Nhân viên** → tab **Ca làm việc**.

1. **+ Tạo ca** → **Tên ca \***, **Bắt đầu**, **Kết thúc** (sớm hơn giờ bắt đầu = ca qua đêm), **Mô tả**, **Đang sử dụng** → **Lưu**.
2. Ở **Lịch tuần**, bấm **+** tại ô nhân viên × ngày. Chọn **Ca**, tick nhiều **Ngày**, nhiều **Nhân viên** → **Phân N lượt**.
3. Bấm **×** trên ca để bỏ phân công.

Quy tắc:

- Ca đã phân không xoá được: *"Ca đã được phân cho N lượt — hãy ngừng sử dụng ca thay vì xoá"*. Bỏ tick **Đang sử dụng** thay vì **Xoá ca**.
- Không phân ca cho người đã nghỉ.

**Lưu ý:** form ca không có ô chọn chi nhánh, nên mọi ca tạo trên giao diện là ca chung. Dữ liệu chung chỉ người thấy tất cả chi nhánh mới sửa được. Quản lý đã gán chi nhánh sẽ gặp *"Chỉ quản trị viên được thao tác dữ liệu chung mọi chi nhánh"* khi tạo ca **và khi phân ca**. Việc xếp ca vì thế do Quản trị viên (hoặc Quản lý không gán chi nhánh) thực hiện.

### A5.2 Chấm công
**Ở đâu:** **Nhân viên** → tab **Chấm công**. Nhân viên bấm **Check-in** / **Check-out**. Người có `staff:manage_attendance` xem **Bảng chấm công** (**Theo tuần** / **Theo tháng**), bấm **Chi tiết** để xem từng ngày.

- Trạng thái: Đúng giờ, Đi trễ, Về sớm, Trễ + về sớm, Vắng, Có ca, Nghỉ.
- Đi trễ, về sớm tính khi lệch quá số phút cho phép (mặc định 5; khoá `attendance_grace_minutes`, sửa trong DB).
- Mỗi người mỗi ngày một lượt chấm công. Nhiều ca trong ngày gộp thành một khung.
- **Không có** màn hình sửa hoặc duyệt chấm công, không có nghỉ phép. Sai sót xử lý ngoài hệ thống.

### A5.3 Hoa hồng
**Ai làm:** `staff:manage_commission` (mặc định Quản trị viên). **Ở đâu:** **Nhân viên** → tab **Hoa hồng**.

Tạo quy tắc:

1. **+ Thêm quy tắc** → **Tên quy tắc \***.
2. **Cách tính**: **% doanh số**, **% lợi nhuận** hoặc **Cố định / sản phẩm**. Tỷ lệ % ≤ 100.
3. **Áp dụng cho**: **Mọi sản phẩm**, **Một danh mục (gồm danh mục con)** hoặc **Một sản phẩm**.
4. **Doanh số tháng tối thiểu (₫)** nếu có. Giữ tick **Đang áp dụng** → **Lưu**.

Theo dõi và trả:

1. Chọn tháng ở **Hoa hồng theo tháng**. Bấm **Tính lại** khi vừa đổi quy tắc.
2. Bấm tên nhân viên để lọc chi tiết theo hoá đơn.
3. Bấm **Thanh toán** ở dòng nhân viên. Không có bước hỏi lại.

Quy tắc:

- Hệ thống tự tính lại sau mỗi lần bán, huỷ, trả; chốt tháng trước lúc 00:30 ngày 1.
- Nhiều quy tắc khớp cùng một hoá đơn thì cộng dồn (mỗi quy tắc một dòng).
- Dòng đã trả không bị tính lại. **Thanh toán** chỉ đánh dấu **Đã trả**, **không** tạo phiếu chi. Lập phiếu chi ở **Kế toán** → **Sổ thu chi**.
- % lợi nhuận bỏ qua sản phẩm chưa có giá vốn. Giá vốn nhập tay trên sản phẩm, không tự cập nhật khi nhận hàng.

<a id="a6"></a>
## A6. Kênh bán Website
**Ai làm:** `omni:manage` (mặc định Quản trị viên). **Ở đâu:** Menu → **Omni Channel** → thẻ **Website bán hàng** (`/omni/website`).

### A6.1 Kết nối lần đầu
1. Điền form:

| Trường | Ý nghĩa |
|---|---|
| **Tên cửa hàng** | Tên hiện trên website, trong SMS mã xác nhận |
| **Tên miền** | Phần trước `.bizone.vn`; a–z, 0–9, dấu `-`, 2–40 ký tự |
| **Chi nhánh nhận đơn & xuất kho** | Đơn gắn chi nhánh này, trừ tồn ở kho đầu tiên của nó |
| **Hotline** | Số hiện cho khách |
| **Phí giao hàng (₫)** | Một mức cố định mỗi đơn |
| **Miễn phí giao hàng từ (₫)** | Để trống nếu không áp dụng |
| **Phương thức thanh toán** | **Thanh toán khi nhận hàng (COD)** và/hoặc **Thanh toán online (VNPay / MoMo / ZaloPay / QR)** |
| **Hạn thanh toán online (phút)** | 5–1440. Quá hạn chưa trả → đơn tự huỷ, trả tồn |
| **Địa chỉ website** | Địa chỉ công khai thật. Payment Hub chỉ đưa khách quay về địa chỉ này |

2. Bấm **Kết nối website**. Báo *"Đã tạo kênh website — tạo khoá kết nối bên dưới"*.
3. Ở thẻ **Khoá kết nối (store key)**, bấm **Tạo khoá**. Sao chép ngay: khoá **chỉ hiện một lần**.
4. Gửi khoá cho kỹ thuật qua kênh bí mật để đặt vào biến `STORE_KEYS` của website và khởi động lại website (`Configuration-Guide.md`).
5. Bấm **Mở website**, đặt thử một đơn COD.

**Lưu ý:** ô **Địa chỉ website** mặc định là địa chỉ máy phát triển (`http://localhost:3100`). Phải đổi sang địa chỉ thật, nếu không thanh toán online bị từ chối với *"returnUrl phải thuộc website của cửa hàng"*.

### A6.2 Đổi khoá, tạm ngừng
- **Tạo khoá mới**: khoá cũ hết hiệu lực **ngay**. Website ngừng kết nối tới khi cập nhật khoá. Làm ngoài giờ bán, phối hợp với kỹ thuật. Dùng khi nghi lộ khoá.
- **Tạm ngừng** / **Bật bán hàng**: dừng hoặc mở nhận đơn từ website.
- Đổi **Tên miền** phải báo kỹ thuật sửa `STORE_KEYS` và tên miền.

### A6.3 OTP và tài khoản khách hàng
- Khách đăng ký bằng số điện thoại, nhận mã qua SMS. Mã có hiệu lực 10 phút, tối đa 3 mã trong 10 phút, sai quá 5 lần phải gửi lại.
- Đăng nhập sai 5 lần thì khoá 15 phút. Tự mở, không có nút mở khoá.
- Cần nhà cung cấp SMS thật (`Configuration-Guide.md`). Ở chế độ ghi log, khách **không nhận được mã**. Cờ trả mã ra màn hình chỉ dành cho máy phát triển, tuyệt đối không bật khi chạy thật.
- Chưa có quên mật khẩu, đổi mật khẩu phía khách.

### A6.4 Quy tắc đơn website
- Đặt đơn là trừ tồn ngay và giữ lượt mã giảm giá. Huỷ hoặc quá hạn thanh toán thì trả lại.
- Đơn chọn thanh toán online chưa trả thì không xác nhận và không hoàn thành được.
- Hoàn thành đơn mới ghi hoá đơn doanh thu (không tính phí giao hàng) và tích điểm. Doanh số tính cho người bấm hoàn thành.
- Nhân viên huỷ đơn **đã thanh toán online**: BizOne chỉ ghi vào lịch sử đơn *"khách đã thanh toán online, cần hoàn tiền"*, **không** gửi cảnh báo. Khách trả tiền cho đơn đã huỷ hoặc trả hai lần: có thông báo **Đồng bộ kênh bán lỗi**. Cả hai trường hợp phải hoàn tiền tay ở Payment Hub ([B4](#b4)).

<a id="a7"></a>
## A7. Kênh Shopee, Lazada, TikTok Shop, Facebook / Instagram
**Ai làm:** `omni:manage`. **Ở đâu:** Menu → **Omni Channel** → thẻ của kênh.

Khả năng từng kênh:

| | Shopee | Lazada | TikTok Shop | Facebook / Instagram |
|---|:-:|:-:|:-:|:-:|
| Đăng sản phẩm, đồng bộ giá / tồn | ✔ | ✔ | ✔ | ✔ (catalog Meta) |
| Ghép danh mục | ✔ | ✔ | ✔ | – |
| Nhận đơn về BizOne | ✔ | ✔ | ✔ | – (khách mua trên website) |
| Tiền tố mã đơn | `SHP-` | `LZD-` | `TTS-` | đơn website, nguồn Facebook / Instagram |
| Cần kênh Website trước | – | – | – | ✔ |

**Zalo OA / Mini App** hiện nhãn **Sắp có**. Chưa dùng được.

**Trạng thái nghiệm thu:** các kênh đã kiểm với máy chủ giả theo đặc tả của sàn, **chưa nghiệm thu với sàn thật**. Trước khi dùng thật cần chạy thử với ít sản phẩm.

### A7.1 Nhãn trạng thái trên thẻ kênh
| Nhãn | Việc cần làm |
|---|---|
| **Đang kết nối** | Bình thường |
| **Tạm ngừng** | Đã bấm tạm ngừng; bấm **Bật lại** khi cần |
| **Chưa kết nối** | Thực hiện A7.2 |
| **Cần kết nối lại** | Token hết hạn hoặc bị thu hồi; thực hiện A7.7 |
| **Chưa cấu hình ứng dụng** | Kỹ thuật chưa khai báo ứng dụng của BizOne trên sàn (`Configuration-Guide.md`) |
| **Sắp có** | Chưa phát triển |

### A7.2 Kết nối shop (chung cho 4 kênh)
1. Mở thẻ kênh → tab **Cài đặt**.
2. Chọn **Chi nhánh nhận đơn** (Facebook: **Chi nhánh lấy tồn kho**) và các tuỳ chọn ở A7.3 → **Lưu cài đặt**.
3. Bấm **Kết nối Shopee** (hoặc tên kênh tương ứng). Trình duyệt sang trang của sàn.
4. Chủ shop đăng nhập **trên cùng trình duyệt đó** và đồng ý cấp quyền.
5. Sàn đưa về BizOne. Thành công: *"Đã kết nối shop thành công. Đơn hàng mới (lần đầu: 24 giờ gần nhất) sẽ được nhận về trong ít phút."*

Nút kết nối mờ nếu chưa lưu cài đặt (*"Lưu cài đặt trước"*) hoặc chưa có ứng dụng.

Riêng từng kênh:

| Kênh | Điểm cần chuẩn bị |
|---|---|
| Shopee | Tài khoản **chủ shop** (không phải tài khoản phụ) |
| Lazada | Tài khoản bán hàng thị trường Việt Nam |
| TikTok Shop | URL nhận uỷ quyền và webhook khai sẵn trên Partner Center, bắt buộc https công khai |
| Facebook / Instagram | Có catalog Meta; kênh Website đã cài và có **Địa chỉ website** thật. Token khoảng 60 ngày, **không tự gia hạn** — ghi lịch kết nối lại |

Lỗi khi kết nối hiện ở đầu trang *"Kết nối không thành công: …"*:

| Nội dung | Cách xử lý |
|---|---|
| *Phiên kết nối đã hết hạn hoặc không hợp lệ — bấm Kết nối lại* | Quá 10 phút. Bấm lại từ đầu |
| *Phải hoàn tất uỷ quyền trên cùng trình duyệt đã bấm Kết nối — bấm Kết nối lại* | Không gửi link uỷ quyền sang máy khác |
| *Chủ shop từ chối / huỷ uỷ quyền* | Làm lại và chọn đồng ý |
| *Shop … đã được kết nối với cửa hàng BizOne khác* | Ngắt ở cửa hàng kia trước |
| *Chưa cấu hình khoá mã hoá* | Báo kỹ thuật |

### A7.3 Cài đặt kênh
| Trường | Ý nghĩa |
|---|---|
| **Tăng giá trên sàn (%)** | Giá sàn = giá bán × (1 + %), làm tròn lên 100₫. 0–300 |
| **Giữ lại tồn kho (đơn vị)** | Tồn trên sàn = tồn kho − số giữ lại |
| **Cân nặng mặc định (kg)**, **Kích thước kiện mặc định** | Dùng khi sản phẩm chưa có cân nặng (không có ở Facebook) |
| **Tự đẩy giá / tồn kho khi thay đổi (≤ 30 giây)** | Nên bật |
| **Tự nhận đơn mới (thông báo đẩy + quét 2 phút / lần)** | Nên bật (không có ở Facebook) |

### A7.4 Ghép danh mục
1. Tab **Danh mục** → **Tải lại danh mục sàn** nếu danh sách cũ (hệ thống lưu tạm 24 giờ).
2. Ở mỗi danh mục BizOne bấm **Chọn**, gõ tìm, bấm danh mục cấp cuối của sàn.
3. Bấm **Lưu ghép danh mục**. Quên bước này là mất thay đổi.

Danh mục con chưa ghép dùng danh mục cha (*"Theo danh mục cha: …"*). **Bỏ ghép** để gỡ.

### A7.5 Đăng sản phẩm và đồng bộ giá, tồn
1. Tab **Sản phẩm** → tìm (**Tìm tên / SKU**), lọc **Mọi trạng thái**, bấm **Lọc**.
2. Tick sản phẩm → **Đăng / cập nhật lên … (N)**. Hoặc bấm **Đăng** ở từng dòng.
3. Trạng thái: **Chưa đăng** → **Đang đồng bộ** → **Đã đồng bộ** hoặc **Lỗi**.
4. Dòng **Lỗi** hiện nguyên nhân. Sửa rồi bấm **Thử lại**.
5. **Ngừng** / **Bật lại** để dừng đồng bộ một sản phẩm.

Điều kiện đăng: sản phẩm đang bán; có ít nhất 1 ảnh; danh mục đã ghép (trừ Facebook). Lỗi hay gặp: *"Danh mục của "…" chưa được ghép với danh mục …"*, *""…" chưa có ảnh — sàn yêu cầu ít nhất 1 ảnh"*, *"Facebook / Instagram bán qua website — cài đặt kênh Website (địa chỉ website) trước"*.

Đồng bộ: cứ khoảng 10 giây hệ thống so giá và tồn, chỉ đẩy phần chênh lệch. Không cần thao tác. Nút **Đồng bộ giá & tồn** chỉ để đẩy ngay. Sau khi đăng, hệ thống **không** cập nhật tên, mô tả, ảnh lên sàn. Không quản lý các thuộc tính bắt buộc theo danh mục của sàn; sàn có thể từ chối một số danh mục.

### A7.6 Nhận đơn
- Đơn về bằng thông báo của sàn và quét mỗi 2 phút. Nút **Đồng bộ đơn** để lấy ngay.
- Dòng hàng khớp theo sản phẩm đã đăng, sau đó theo SKU. Không khớp → đơn **không** được tạo, báo *"SKU chưa liên kết với sản phẩm BizOne: …"*. Sửa SKU trên BizOne hoặc trên sàn; hệ thống tự thử lại mỗi 2 phút trong 7 ngày.
- Kho thiếu hàng: đơn vẫn nhận nhưng **không trừ tồn**, có cảnh báo *"kho không đủ hàng (sàn đã bán)"*. Kiểm kho và điều chỉnh tay.
- Đơn huỷ trên sàn → BizOne huỷ và trả tồn. Đơn hoàn thành → BizOne tự ghi hoá đơn, doanh số tính cho **người đã bấm kết nối shop**.
- Đơn trả hàng sau khi đã hoàn thành: *"… xử lý hoàn trả thủ công"*.
- BizOne **không** đẩy trạng thái ngược lên sàn. Xác nhận, đóng gói, giao hàng vẫn làm trên sàn.

### A7.7 Kết nối lại, tạm ngừng, ngắt
| Nút | Kết quả |
|---|---|
| **Kết nối lại** | Hiện khi **Cần kết nối lại**. Làm lại A7.2 từ bước 3. Dữ liệu cũ giữ nguyên |
| **Tạm ngừng** / **Bật lại** | Dừng / mở đồng bộ, giữ token |
| **Ngắt kết nối** | Xoá token. Sản phẩm trên sàn và đơn cũ giữ nguyên. Kết nối lại cùng shop thì tiếp tục |

### A7.8 Đọc lịch sử đồng bộ
Trang **Omni Channel** có bảng **Lịch sử đồng bộ** chung; mỗi kênh có tab **Lịch sử đồng bộ** riêng (Website: cuối trang).

- Lọc **Tất cả** / **Chỉ lỗi**.
- **Loại**: Đơn hàng, Thanh toán, Giá / tồn kho, Sản phẩm, Kết nối; kèm chiều *về BizOne* hoặc *lên kênh*.
- **Kết quả**: Thành công, Lỗi, Một phần.
- Đầu trang kênh hiện *"N lỗi / 24 giờ"* và *"Lỗi gần nhất: …"*.

Thứ tự kiểm khi có lỗi: lỗi loại **Kết nối** trước (kết nối lại), rồi **Đơn hàng** (mất đơn), rồi **Giá / tồn kho**, cuối cùng **Sản phẩm**.

<a id="a8"></a>
## A8. Thông báo
**Ở đâu:** chuông trên thanh trên → trang **Thông báo** (`/notifications`). Các tab: **Thông báo**, **Tuỳ chọn của tôi**, **Cấu hình gửi**, **Mẫu thông báo**, **Lịch sử gửi**.
**Ai làm:** hai tab đầu cho mọi nhân viên. Ba tab sau xem cần `config:read`, sửa cần `config:write`. Tab hiện cho mọi người nhưng chỉ người có quyền mới tải được dữ liệu.

### A8.1 Cấu hình kênh gửi theo sự kiện
1. Mở **Cấu hình gửi**. Đầu trang cho biết nhà cung cấp: Email (SMTP hoặc *ghi log (dev — chưa cấu hình)*), SMS, Web Push (VAPID hoặc *tắt (chưa cấu hình VAPID)*). Đang ở chế độ ghi log là tin **không** tới người nhận.
2. Ở từng sự kiện, tick **Trong app**, **Web Push**, **Email**, **SMS**.
3. Tick Email: điền **Email nhận (cách nhau dấu phẩy)** và **Mẫu email**. Tick SMS: điền **SĐT nhận SMS (cách nhau dấu phẩy)** và **Mẫu SMS**.
4. Đặt tuỳ chọn riêng của sự kiện → **Lưu**. Mỗi thẻ lưu riêng. Thẻ chưa sửa ghi *"Đang dùng mặc định"*.

| Sự kiện | Ai thấy (quyền) | Mặc định | Tuỳ chọn |
|---|---|---|---|
| **Đơn hàng mới (online)** | `order:read` | App + Push | |
| **Cảnh báo tồn kho thấp** | `inventory:read` | App | Tối đa 1 lần / ngày mỗi sản phẩm / kho |
| **Kiểm kê chênh lệch** | `inventory:write` | App | |
| **Công nợ khách hàng quá hạn** | `crm:manage_debt` | App | Nhắn SMS nhắc nợ cho khách |
| **Công nợ NCC sắp đến hạn** | `supplier:manage_po` | App | **Báo trước (ngày)**, mặc định 3 |
| **Công nợ NCC quá hạn** | `supplier:manage_po` | App | |
| **Nhắc lịch giao đơn đặt trước** | `pos:read` | App | Nhắc trước (ngày), mặc định 1; nhắn SMS cho khách |
| **Nhắc ca làm việc** | Chính nhân viên đó | App + Push | **Nhắc trước (phút)**, mặc định 30 |
| **Báo cáo định kỳ** | `report:read` | Tắt | **Tần suất**, **Báo cáo**, **File đính kèm** (Excel / PDF); gửi 07:00 |
| **Chiến dịch marketing đã gửi xong** | `marketing:campaign` | App | |
| **Đồng bộ kênh bán lỗi** | Quản trị viên | App + Push | |

Thẻ **Đồng bộ kênh bán lỗi** còn nhãn cũ *"Phát sinh khi có Omni Channel (P6.1)"*. Bỏ qua nhãn này: sự kiện **đang hoạt động** và nên để bật.

Công nợ và đơn đặt trước quét lúc 08:00; nhắc ca quét mỗi 5 phút. Email, SMS, Push cần tiến trình worker chạy (`Operations-Guide.md`).

### A8.2 Mẫu thông báo
1. **Mẫu thông báo** → **Thêm mẫu** (hoặc biểu tượng bút để sửa).
2. **Mã mẫu** (chữ thường, số, `_`; không đổi được sau khi tạo), **Tên mẫu**, **Kênh** (Email / SMS), **Tiêu đề email**, **Nội dung**, **Đang dùng**.
3. Bấm biến dạng `{{customer_name}}` để chèn. Xem khung **Xem trước (dữ liệu mẫu)**. Biến lạ được cảnh báo và sẽ để trống.
4. **Lưu mẫu**. Sau đó nhập người nhận ở **Gửi thử mẫu đã lưu** → **Gửi thử**.

SMS gửi không dấu theo mặc định, tối đa 640 ký tự. Cột **Đang dùng cho** cho biết mẫu gắn với sự kiện nào; kiểm cột này trước khi xoá.

### A8.3 Lịch sử gửi
**Lịch sử gửi** lưu 30 ngày: kênh, người nhận, nội dung thật, trạng thái (**Đã gửi**, **Lỗi**, **Đang gửi**, Bỏ qua), nhà cung cấp, lỗi. Bấm dòng để mở rộng. **Đã gửi** với nhà cung cấp `log` nghĩa là chỉ ghi log.

<a id="a9"></a>
## A9. Chiến dịch SMS / Email
**Ai làm:** `marketing:campaign`. **Ở đâu:** Menu → **Marketing** → tab **Chiến dịch SMS/Email**.

1. **Tạo chiến dịch** → **Tên chiến dịch**, **Kênh**, **Tiêu đề email** (nếu Email), **Nội dung**.
2. Chọn đối tượng: **Hạng thành viên (bỏ trống = tất cả)**, **Nhóm khách hàng**, **Chi tiêu tối thiểu (₫)**, **Sinh nhật tháng**. Số khách nhận được hiện ngay.
3. **Lưu nháp**, hoặc đặt giờ rồi **Lưu & hẹn gửi**. Từ danh sách, biểu tượng **Gửi ngay** gửi bản nháp.
4. Bấm số ở cột **Đã gửi / lỗi** để xem kết quả từng người.

Quy tắc:

- Tối đa 5.000 khách mỗi chiến dịch. Hẹn giờ ≥ 1 phút và ≤ 60 ngày.
- Chỉ khách đang hoạt động có email / SĐT di động hợp lệ.
- Trạng thái: Nháp, Hẹn gửi, Đang gửi, Đã gửi, Đã huỷ. **Huỷ gửi** không thu hồi tin đã đi.
- Chỉ sửa và gửi được bản nháp. Đã gửi thì không xoá được.

**Lưu ý pháp lý:** hệ thống **chưa** có đồng ý / từ chối nhận quảng cáo, chưa có link huỷ đăng ký, chưa giới hạn khung giờ. Tin quảng cáo SMS cần brandname đã đăng ký. Không gửi quảng cáo thật trước khi bổ sung các điểm này.

<a id="a10"></a>
## A10. Quỹ và danh mục thu chi
**Ở đâu:** Menu → **Kế toán**. Các tab: **Tổng quan**, **Sổ thu chi**, **Quỹ & sổ quỹ**, **Công nợ**, **Lời lỗ & dòng tiền**, **Đối soát**, **Danh mục thu chi**. Phần này chỉ nói việc thiết lập; nghiệp vụ hằng ngày xem `User-Guide.md`.

### A10.1 Quỹ (`accounting:fund`)
1. **Quỹ & sổ quỹ** → **Thêm quỹ**.
2. **Tên quỹ \***, **Mã quỹ** (bỏ trống tự sinh `QUY001`…), **Loại quỹ** (**Tiền mặt** / **Tài khoản ngân hàng**), **Số tài khoản \*** (quỹ ngân hàng), **Chi nhánh**, **Số dư đầu kỳ**, **Ghi chú**.
3. Lưu.

| Thao tác | Quy tắc |
|---|---|
| **Quỹ chung toàn cửa hàng** | Chỉ người thấy tất cả chi nhánh tạo được |
| **Chuyển quỹ** | Không chi vượt số dư |
| **Kiểm quỹ** | Nhập số thực tế + **Lý do \*** → **Ghi điều chỉnh**. Khớp thì không ghi |
| **Ngừng dùng** | Quỹ phải hết số dư |
| **Nộp vào quỹ** | Tiền ca POS đã khoá, 14 ngày gần nhất, mỗi ca một lần, vào quỹ tiền mặt cùng chi nhánh |

Số dư quỹ chỉ đổi qua biến động có ghi sổ; không có cách sửa trực tiếp. Phiếu huỷ để lại biến động đảo. Tiền thẻ, QR, chuyển khoản **không** tự vào quỹ ngân hàng.

### A10.2 Danh mục thu chi (`accounting:revenue_expense`)
1. **Danh mục thu chi** → **Thêm danh mục**, hoặc **+ Con** dưới danh mục có sẵn.
2. **Tên danh mục \***, **Loại** (Thu / Chi / Thu & chi), **Danh mục cha**, **Thứ tự** → **Lưu**.

- Danh mục con phải cùng loại với cha. Danh mục hệ thống không đổi loại, không xoá.
- Đã có phiếu thì dùng **Ngừng** thay vì **Xoá**.
- "Thu nợ khách hàng", "Doanh thu bán hàng", "Tiền nhập hàng" và danh mục con **không** tính vào lời lỗ. Không dùng các danh mục này cho chi phí thường.

<a id="a11"></a>
## A11. Audit Log
**Ai làm:** `staff:view_audit_log` (Quản trị viên, Quản lý). **Ở đâu:** Menu → **Audit Log**.

1. Lọc **Module**, **Hành động**, **Từ ngày**, **Đến ngày**. **Xoá lọc** để bỏ.
2. Bấm **Chi tiết** để xem người dùng, IP, dữ liệu cũ, dữ liệu mới.
3. **Xuất Excel** theo bộ lọc. Việc xuất cũng được ghi.

Nội dung: mọi thao tác ghi thành công có nghiệp vụ (nhân viên, vai trò, chi nhánh, sản phẩm, kho, đơn, hoá đơn, kế toán, marketing, kênh bán, cấu hình thông báo…). Thao tác bị từ chối không được ghi. Không có nút sửa, xoá.

**Lưu ý**

- Danh sách lọc **Module** chỉ có POS, Sản phẩm, Kho, Đơn hàng, CRM, Nhân viên. Bản ghi của Nhà cung cấp, Marketing, Kế toán, Omni, Cài đặt, Báo cáo **vẫn được ghi** nhưng phải để **Tất cả module** và lọc theo ngày (hoặc xuất Excel rồi lọc cột Module).
- Audit Log dùng chung mọi chi nhánh: Quản lý một chi nhánh xem được thao tác của chi nhánh khác.
- Trang ghi *"append-only, lưu 90 ngày"*. Ở BizOne, "không sửa xoá" là ở mức ứng dụng (không có trigger DB) và **chưa có** tiến trình tự xoá sau 90 ngày. Dữ liệu tích luỹ tới khi kỹ thuật dọn.

<a id="a12"></a>
## A12. Checklist khởi tạo cửa hàng mới
Cấp cửa hàng (tenant) mới là việc **làm tay của kỹ thuật**. Không có màn hình đăng ký.

**Kỹ thuật** (chi tiết ở `Installation-Guide.md`, `Configuration-Guide.md`):

- [ ] Tạo cơ sở dữ liệu riêng, chạy migration, chạy seed với mã tenant.
- [ ] Thêm tenant vào `TENANT_DATABASES`, khởi động lại các tiến trình BizOne.
- [ ] Đặt cấu hình chung trong `store_config` (tên, địa chỉ, SĐT, tỷ lệ tích điểm, phút cho phép đi trễ).
- [ ] Tạo quản trị viên đầu tiên trong Keycloak với `tenant_id` đúng ([C3](#c3)).
- [ ] Nhà cung cấp email, SMS, khoá Web Push.
- [ ] Payment Hub: hiện BizOne dùng **một** merchant chung cho mọi cửa hàng. Cân nhắc trước khi có cửa hàng thứ hai.

**Quản trị viên cửa hàng:**

- [ ] Đăng nhập, đổi mật khẩu tạm.
- [ ] **Cài đặt**: sửa chi nhánh `CN01` (seed tạo sẵn), thêm chi nhánh kèm kho, điền **Cấu hình riêng** (tài khoản VietQR, tiền tố hoá đơn, lời chào). Quét thử QR.
- [ ] **Nhân viên**: tạo Quản trị viên thứ hai, Quản lý, bán hàng, kho.
- [ ] **Phân quyền**: vai trò tuỳ chỉnh nếu cần.
- [ ] **Ca làm việc**: tạo ca, phân tuần đầu. **Hoa hồng**: quy tắc.
- [ ] **Sản phẩm**: danh mục, import Excel, giá vốn. **Kho hàng**: nhập tồn đầu.
- [ ] **Kế toán**: quỹ tiền mặt từng chi nhánh, quỹ ngân hàng, số dư đầu, danh mục thu chi.
- [ ] **Thông báo** → **Cấu hình gửi**: người nhận email, báo cáo định kỳ. **Gửi thử** một mẫu.
- [ ] **Omni Channel**: Website trước, sau đó các sàn.
- [ ] POS: mở ca, bán thử một đơn tiền mặt và một đơn QR, khoá ca, nộp tiền ca.
- [ ] **Audit Log**: xác nhận các thao tác trên đã được ghi.

<a id="a13"></a>
## A13. Giới hạn cần biết của BizOne
| Điểm | Thực tế |
|---|---|
| Ô tìm trên thanh trên | Chỉ để gõ, chưa tìm kiếm. Dùng ô tìm trong từng trang |
| Số đỏ cạnh **Kho hàng** (3) và **Đơn hàng** (8) ở menu | Số cố định trong mã, **không phải** số thật |
| **Cài đặt** | Chỉ có Chi nhánh. Cấu hình chung sửa trong DB |
| Trang `/ui-kit` | Trang mẫu giao diện cho lập trình viên, không dùng |
| Một số trang (**Audit Log**, **Nhân viên**, **Kho hàng**) tải lại lần hai trong cùng tab có thể kẹt "Đang tải..." | Mở tab mới hoặc bấm mục khác ở menu rồi quay lại |
| Hoàn tiền thẻ / QR khi huỷ hoá đơn POS hoặc đơn website | BizOne không gọi Payment Hub; hoàn tay ở Payment Hub |
| Thiết bị màn hình khách đã ghép | Không có màn hình xem / thu hồi; hết hiệu lực khi khoá ca |

---

# Phần B — Quản trị Payment Hub

<a id="b1"></a>
## B1. Vai trò và phạm vi
Đăng nhập bằng Keycloak, realm `payment-hub`. Menu bên trái: **Dashboard**, **Giao dịch**, **Đối tác**, **Merchant**, **Connector**, **Webhook**, **Đối soát**, **Tra soát**, **Báo cáo**, **Audit Log**, **Cài đặt**. Thông báo mở từ chuông trên thanh trên.

Ba loại người dùng:

- **Admin**: vai trò `payhub-admin`, không gắn merchant.
- **Viewer**: vai trò `payhub-viewer`, không gắn merchant.
- **Gắn merchant**: có thuộc tính `merchant_id`. Chỉ thấy dữ liệu của merchant đó.

| Chức năng | Admin | Viewer | Gắn merchant |
|---|---|---|---|
| Dashboard, Giao dịch, Tra soát | Xem, thao tác | Xem | Xem dữ liệu của mình |
| Hoàn tiền, xác nhận thủ công | ✔ | – | Giao diện ẩn nút (xem lưu ý) |
| Đối tác, Connector, Webhook, Đối soát | Xem, sửa | Xem | Không mở được |
| Báo cáo giao dịch, doanh thu | ✔ | ✔ | Của mình |
| Báo cáo đối soát | ✔ | ✔ | Không thấy |
| Audit Log | ✔ | Không | Không |
| Thông báo: danh sách | ✔ | Trừ sự kiện "Chỉ admin" | Của merchant mình |
| Thông báo: **Cấu hình** | ✔ | – | – |

Thông báo từ chối: *"Trang này chỉ dành cho quản trị Payment Hub (không gắn merchant)."*, *"Chỉ quản trị viên (payhub-admin) xem được Audit Log."*, *"Tài khoản cần vai trò payhub-admin hoặc payhub-viewer."*

**Lưu ý:** tài khoản vừa có `payhub-admin` vừa gắn `merchant_id` không thấy nút ghi trên giao diện, nhưng API vẫn cho hoàn tiền, tra soát trong phạm vi merchant đó. Với người của merchant chỉ cấp `payhub-viewer`. Chế độ gắn merchant chưa được nghiệm thu đầu-cuối với tài khoản thật.

<a id="b2"></a>
## B2. Dashboard và cảnh báo
**Ai:** mọi vai trò. Chọn hôm nay / 7 ngày / 30 ngày. Nhãn **Real-time** = cập nhật trực tiếp; *"Ngoại tuyến — tự làm mới mỗi 15s"* = mất kết nối thời gian thực, số liệu vẫn đúng. Ngày tính theo giờ Việt Nam.

Khung **Cảnh báo** (ngưỡng cố định trong mã, không chỉnh được):

| Cảnh báo | Khi nào | Xử lý |
|---|---|---|
| **Giao dịch lỗi bất thường** | 60 phút qua ≥ 5 GD lỗi / hết hạn và ≥ 30% | Kiểm đối tác ([B5](#b5)), connector ([B7](#b7)) |
| **Webhook thất bại** | Có webhook hết lượt gửi lại trong 24 giờ | [B8](#b8): xem log, gửi lại |
| **Webhook lỗi nhiều** | ≥ 5 lần gửi lỗi / 60 phút | Kiểm endpoint merchant |
| **Webhook chưa được gửi** | GD chờ đưa vào hàng đợi quá 5 phút | Báo kỹ thuật: worker / Redis |
| **Đối soát chênh lệch** | Có dòng lệch chưa xử lý, 3 ngày gần nhất | [B9](#b9) |
| **Đối soát lỗi** | Có đợt lỗi, 3 ngày gần nhất | Xem lỗi, chạy lại |
| **Hoàn tiền chờ xác nhận** | Hoàn tiền "Chờ đối tác" quá 15 phút | [B4](#b4) |
| **Tra soát chưa có kết quả** | Mở quá 3 ngày | [B10](#b10) |

Liên kết của cảnh báo GD lỗi mở trang Giao dịch nhưng **không** tự lọc; chọn lại trạng thái **Thất bại**.

<a id="b3"></a>
## B3. Giao dịch
### B3.1 Trạng thái

| Nhãn | Mã | Ý nghĩa |
|---|---|---|
| **Mới tạo** | `Created` | Merchant đã tạo, khách chưa chọn phương thức |
| **Đang xử lý** | `Pending` | Đã gửi sang đối tác, chờ kết quả |
| **Thành công** | `Success` | Đối tác xác nhận đã thu |
| **Thất bại** | `Failed` | Đối tác báo thất bại. Kết thúc |
| **Hết hạn** | `Expired` | Quá hạn chưa trả. Kết thúc |
| **Hoàn một phần** | `PartiallyRefunded` | Đã hoàn một phần |
| **Hoàn tiền** | `Refunded` | Đã hoàn toàn bộ. Kết thúc |

Không có thao tác sửa trạng thái bằng tay. Kết quả chỉ đến từ thông báo của đối tác (IPN) hoặc tra cứu tự động (MoMo, ZaloPay). Khách quay về trang kết quả không làm đổi trạng thái.

**VietQR không có xác nhận tự động**: khách chuyển khoản xong GD vẫn **Đang xử lý** tới khi hết hạn. Xác minh bằng sao kê ngân hàng ở [B9](#b9).

### B3.2 Tìm và xem
1. **Giao dịch** → ô *"Mã GD, merchant_txn_id, khách hàng..."* → **Tìm kiếm**. Lọc trạng thái, phương thức, ngày. **Xoá bộ lọc** để bỏ.
2. Bấm mã GD để xem: **Thông tin giao dịch**, **Merchant**, **Khách hàng**, **Hoàn tiền**, **Lịch sử hoàn tiền**, **Tra soát**, **Log giao dịch**.
3. **Xuất CSV**: theo bộ lọc, tối đa 10.000 dòng. Cần nhiều hơn dùng [B11](#b11).

- **Dữ liệu thô** (request / response với đối tác) xem ở **Audit Log** → **Nhật ký giao dịch** → lọc **Mã giao dịch** → **Xem dữ liệu** (chỉ Admin). Trang chi tiết GD chỉ hiện metadata.
- Bộ lọc phương thức không có phương thức của plugin.
- GD kết thúc quá 24 tháng được chuyển sang kho lưu trữ: không còn trong danh sách, báo cáo; mở được bằng mã GD, chỉ xem.

<a id="b4"></a>
## B4. Hoàn tiền
**Ai:** Admin. Hoàn tiền **không thể hoàn tác**. Đối chiếu yêu cầu bằng văn bản trước khi làm.

### B4.1 Điều kiện
| Điều kiện | Nếu không đạt |
|---|---|
| GD **Thành công** hoặc **Hoàn một phần** | *Chỉ hoàn tiền giao dịch đã thanh toán thành công…* |
| Đối tác có API hoàn (VNPay, MoMo, ZaloPay, plugin có khai báo) | VietQR: *"… không hỗ trợ hoàn tiền qua Payment Hub — hoàn trả thủ công (chuyển khoản lại cho khách)"* |
| Có mã GD đối tác | *Giao dịch chưa có mã giao dịch của …* |
| Trong thời hạn (mặc định 30 ngày sau thanh toán, một giá trị chung) | *Đã quá thời hạn hoàn tiền (30 ngày sau khi thanh toán)* |
| Số tiền ≤ gốc − đã hoàn − đang chờ đối tác | *Số tiền hoàn vượt quá số có thể hoàn (…)* |

Đối tác đang Ngưng vẫn hoàn được cho GD cũ.

### B4.2 Thực hiện
1. Mở chi tiết GD → **Hoàn tiền**.
2. **Loại hoàn tiền**: **Hoàn tiền toàn phần** (hoặc **Hoàn toàn bộ số còn lại**) / **Hoàn tiền một phần** + số tiền.
3. **Lý do hoàn tiền \*** (gửi đối tác và merchant), **Ghi chú nội bộ** (không gửi).
4. Kiểm khung *"Xác nhận hoàn …"* → **Xác nhận hoàn tiền**.

Bấm hai lần hoặc gửi lại trong cùng một lần mở form không tạo hai lần hoàn. **Đóng rồi mở form lại là một yêu cầu mới** — xem **Lịch sử hoàn tiền** trước khi mở lại.

### B4.3 Trạng thái yêu cầu hoàn
| Nhãn | Việc cần làm |
|---|---|
| **Chờ gửi** | Đang gửi |
| **Chờ đối tác** (`Processing`) | Số tiền đang được giữ chỗ. Xem B4.4 |
| **Hoàn tất** | Xong; merchant nhận webhook `refund.completed` |
| **Thất bại** | Đối tác từ chối; có thể làm lại |

### B4.4 Yêu cầu "Chờ đối tác"
Câu trả lời không rõ ràng (timeout, lỗi HTTP, chữ ký không khớp) **không bao giờ** bị coi là thất bại.

- **ZaloPay**: hệ thống tự hỏi lại 1 → 60 phút, tối đa 7 ngày. Bấm **Kiểm tra** để hỏi ngay.
- **VNPay, MoMo**: chưa có tra cứu hoàn tiền, phải **xác nhận thủ công**.

Xác nhận thủ công:

1. Tra giao dịch hoàn trên cổng quản trị của đối tác. **Không đoán.**
2. Chi tiết GD → **Lịch sử hoàn tiền** → **Xác nhận thủ công**.
3. Chọn **Đối tác đã hoàn tiền** (nhập **Mã hoàn tiền của đối tác**) hoặc **Đối tác không hoàn tiền**.
4. Nhập **Căn cứ xác nhận \*** → **Ghi nhận**.

"Đã hoàn" đổi trạng thái GD và gửi webhook. "Không hoàn" nhả số tiền để hoàn lại. Đã ghi nhận thì không sửa được. Chọn nhầm "không hoàn" có thể dẫn tới hoàn hai lần. Không có webhook khi hoàn tiền thất bại sau đó; báo merchant trực tiếp.

<a id="b5"></a>
## B5. Đối tác thanh toán
**Ai:** Admin sửa, Viewer xem (*"Chế độ chỉ xem — cần role payhub-admin để sửa cấu hình."*). **Ở đâu:** Menu → **Đối tác**.

### B5.1 Thêm và kích hoạt
1. **Thêm đối tác** → **Loại connector** (không đổi được sau khi tạo), **Tên hiển thị**, **Môi trường** (Sandbox / Production).
2. Nhập thông tin theo loại:

| Loại | Trường 1 | Trường 2 | Trường 3 |
|---|---|---|---|
| VNPay | **TMN Code** | **API Key** | **Hash Secret** |
| MoMo | **Partner Code** | **Access Key** | **Secret Key** |
| ZaloPay | **App ID** | **Key1 (ký yêu cầu)** | **Key2 (kiểm callback)** |
| VietQR | **Số tài khoản nhận** | **Mã BIN ngân hàng (NAPAS)** | **Tên chủ tài khoản** |

3. Kiểm **Endpoint**, **Callback URL (redirect)**, **Webhook URL (nhận IPN)** (form điền sẵn). Webhook URL phải truy cập được từ Internet; với VNPay phải khai trên cổng VNPay.
4. **Phí giao dịch (%)**, **Phí cố định / GD (₫)**: chỉ để ước tính phí trong báo cáo.
5. **Email tra soát của đối tác**: tối đa 5 địa chỉ, cách nhau dấu phẩy.
6. **Lưu cấu hình**. Cấu hình mới luôn ở trạng thái **Ngưng**.
7. **Test kết nối** → đạt thì bấm **Kích hoạt**.

### B5.2 Quy tắc
| Trạng thái | Ý nghĩa |
|---|---|
| **Hoạt động** | Nhận giao dịch mới |
| **Ngưng** | Không nhận GD mới. GD đã tạo vẫn nhận kết quả |
| **Lỗi kết nối** | Test lỗi khi đang hoạt động. Test lại đạt thì tự về Hoạt động |

- Chỉ kích hoạt khi test của **cấu hình hiện tại** đạt. Sửa thông tin kết nối → về **Ngưng**, phải test và kích hoạt lại. Làm ngoài giờ cao điểm hoặc khi có cấu hình dự phòng cùng loại.
- Secret không hiện lại. Để trống khi sửa = giữ nguyên.
- Thay secret: sửa → **Lưu cấu hình** → **Test kết nối** → **Kích hoạt** ngay. Trong khoảng này phương thức bị gián đoạn nếu không có cấu hình khác.
- Không có nút xoá đối tác; dùng **Vô hiệu hóa**.
- **Lịch sử thay đổi cấu hình** cuối trang ghi ai sửa trường nào (secret bị che).
- **Retry tối đa** và **Backoff (ms)** lưu được nhưng phiên bản này chưa dùng để thử lại. **Timeout (ms)** có dùng.
- Cấu hình do seed tạo có thể ở Hoạt động mà chưa test. Test lại trước khi chạy thật. Tài khoản VietQR mẫu là tài khoản demo, phải thay.

<a id="b6"></a>
## B6. Định tuyến, dự phòng, circuit breaker
**Chưa có màn hình.** Mặc định: phương thức → các đối tác **Hoạt động** cùng loại, theo thứ tự id nhỏ trước. Muốn đổi thứ tự cho một merchant phải gọi API với token Admin.

Cách chọn mỗi giao dịch:

1. Danh sách ưu tiên của merchant (nếu có), rồi các đối tác hoạt động còn lại.
2. Bỏ qua đối tác Ngưng / Lỗi, connector đã tắt, circuit đang mở.
3. Lỗi kỹ thuật ở đối tác này → thử đối tác kế. Lỗi nghiệp vụ → dừng.

Circuit breaker (mặc định): 5 lỗi liên tiếp trong 60 giây → bỏ qua 30 giây. Kiểm tra sức khoẻ lỗi 3 lần liên tiếp → giữ mở tới lần khoẻ đầu tiên.

API (thay `<hub>`, `$TOKEN`; kỹ thuật lấy token Admin, xem `scripts/auth/login.mjs`):

```bash
# Xem định tuyến hiện hành, lý do bỏ qua và trạng thái circuit
curl -H "Authorization: Bearer $TOKEN" https://<hub>/api/internal/routes
curl -H "Authorization: Bearer $TOKEN" https://<hub>/api/internal/routes/1

# Đặt ưu tiên cho merchant 1: vnpay_qr → cấu hình 3 rồi 1 (partners: [] = về mặc định)
curl -X PUT -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"routes":[{"payment_method":"vnpay_qr","partners":[{"partner_config_id":3},{"partner_config_id":1}]}]}' \
  https://<hub>/api/internal/routes/1

# Đóng circuit của đối tác 3 sau khi đã khắc phục
curl -X DELETE -H "Authorization: Bearer $TOKEN" https://<hub>/api/internal/routes/circuits/3
```

Có hiệu lực ở giao dịch kế tiếp. Được ghi Audit Log (**Sửa định tuyến merchant**, **Đóng circuit breaker**).

Giới hạn sẵn có: MoMo 1.000 – 50.000.000 ₫; ZaloPay cần hạn GD ≥ 5 phút.

<a id="b7"></a>
## B7. Connector và plugin
**Ai:** Admin sửa, Viewer xem. **Ở đâu:** Menu → **Connector**. Mỗi thẻ: **Tích hợp sẵn** hoặc **Plugin**; trạng thái **Đang hoạt động** / **Ngưng** / **Lỗi tải**; sức khoẻ **Khoẻ** / **Chậm** (≥ 5 giây) / **Lỗi**.

| Nút | Kết quả |
|---|---|
| **Kích hoạt** / **Vô hiệu hoá** | Có hiệu lực ngay, không khởi động lại. Tắt chỉ chặn GD mới; GD đang chờ vẫn nhận kết quả |
| **Kiểm tra** | Kiểm sức khoẻ ngay (VietQR không có nút này). Hệ thống tự kiểm 5 phút / lần |
| **Chi tiết** | Nhà phát hành, khoá ký, khả năng, phiên bản đã tải, lịch sử sức khoẻ |
| **Gỡ** | Chỉ plugin đã tắt, không còn đối tác hoạt động, không còn GD đang chờ |

### B7.1 Cài hoặc nâng cấp plugin
1. Thẩm định nhà phát hành. Kỹ thuật thêm khoá công khai vào `CONNECTOR_TRUSTED_KEYS` (`Configuration-Guide.md`). Cách ký và đóng gói: `Connector-Plugin-Guide.md`.
2. **Cài đặt / nâng cấp connector** → chọn tệp `.zip` đã ký (≤ 5 MB) → **Tải lên & kiểm tra**.
3. Cài mới: *"… Connector đang ở trạng thái Ngưng — kích hoạt khi sẵn sàng."* Nâng cấp: chạy bản mới ngay.
4. Tạo cấu hình ở **Đối tác** (loại có chữ *plugin*), **Test kết nối**, **Kích hoạt** đối tác, rồi **Kích hoạt** connector. Kích hoạt đối tác **không** tự bật plugin.

| Thông báo | Ý nghĩa |
|---|---|
| *Khoá ký "…" không nằm trong danh sách nhà phát hành tin cậy* | Chưa thêm khoá |
| *Chữ ký không khớp nội dung gói* | Gói bị sửa sau khi ký. Không cài |
| *Phiên bản … không mới hơn bản đang cài …* | Nâng cấp phải tăng phiên bản |
| *Bản nâng cấp phải được ký bởi cùng nhà phát hành* | Sai khoá |
| *Trùng tên với connector khác* | Đổi mã / phương thức trong gói |
| *Chưa gỡ được connector* | Xem danh sách lý do kèm theo |

Bỏ khoá khỏi danh sách tin cậy = thu hồi mọi plugin của nhà phát hành đó.

<a id="b8"></a>
## B8. Webhook
**Ai:** Admin sửa, Viewer xem. **Ở đâu:** Menu → **Webhook**; tab **Endpoint** và **Lịch sử gửi**. Thống kê 1 giờ / 24 giờ / 7 ngày.

### B8.1 Tạo endpoint
1. **Thêm endpoint** → **Merchant**, **URL endpoint \*** (production bắt buộc https, không trỏ mạng nội bộ).
2. **Sự kiện \***: `payment.success`, `payment.failed`, `payment.expired` (tick sẵn), `refund.completed`, `dispute.resolved`.
3. **Số lần retry** (mặc định 5), **Khoảng retry (giây)** (mặc định 60, 300, 900, 3600, 21600 = 1 phút → 5 phút → 15 phút → 1 giờ → 6 giờ), **Timeout (ms)** (mặc định 30.000).
4. **Lưu**. Màn hình hiện secret **một lần duy nhất** → **Chép** → chuyển cho merchant qua kênh bí mật → **Tôi đã lưu secret**. Với BizOne, kỹ thuật đặt vào `PAYHUB_WEBHOOK_SECRET`.
5. Bấm biểu tượng **Gửi ping test**: *"Ping OK — HTTP 200, … ms"*.

### B8.2 Thao tác khác
| Thao tác | Quy tắc |
|---|---|
| **Đổi secret** (trong **Sửa**) | Secret cũ hết hiệu lực **ngay**. Phối hợp với merchant; tin lỗi trong lúc chuyển sẽ tự gửi lại |
| **Vô hiệu** / **Kích hoạt** | Ngừng / mở gửi |
| **Xoá** | Lịch sử giữ lại nhưng không gửi lại được nữa |
| **Gửi lại (replay)** | **Lịch sử gửi** → bấm dòng → **Gửi lại (replay)**. Giữ nguyên `X-Webhook-Id` nên merchant chống trùng được. 30 lần / phút |

Lịch sử: lọc trạng thái, sự kiện, mã GD. Nhãn **Thành công**, **Lỗi — chờ retry**, **Thất bại** (hết lượt). Thất bại: sửa endpoint trước, ping, rồi gửi lại từng dòng.

<a id="b9"></a>
## B9. Đối soát
**Ai:** Admin chạy và xử lý, Viewer xem và xuất. **Ở đâu:** Menu → **Đối soát**.

Một đợt = một cấu hình đối tác × một ngày (giờ Việt Nam). Tự chạy **00:00** cho hôm trước với VNPay, MoMo, ZaloPay và plugin có tra cứu. VietQR phải nhập sao kê.

### B9.1 Chạy tay
1. **Chạy đối soát** → **Đối tác**, **Ngày giao dịch** (trước hôm nay).
2. **Tra cứu API từng giao dịch** (chạy nền, trang tự cập nhật) hoặc **Nhập file sao kê (.csv / .xlsx)**.
3. **Bắt đầu đối soát**.

Đang có đợt chạy cùng đối tác, ngày: *"Đang có đợt đối soát #… "*. Đợi xong.

### B9.2 Định dạng file sao kê
`.csv` (UTF-8; phân cách `,` `;` hoặc tab) hoặc `.xlsx` (sheet đầu), ≤ 10 MB, ≤ 50.000 dòng. Dòng tiêu đề nằm trong 20 dòng đầu. Nhận cột theo tên, bỏ qua hoa thường, dấu, khoảng trắng:

| Cột | Bắt buộc | Tên nhận được (ví dụ) |
|---|---|---|
| Số tiền | ✔ | `amount`, Số tiền, `credit`, Ghi có, Số tiền ghi có, `vnp_Amount` (tự chia 100) |
| Tham chiếu GD | một trong hai | `txn_code`, `order_id`, Mã đơn hàng, `vnp_TxnRef`, `app_trans_id`, Nội dung, Nội dung CK, Diễn giải, `description`, `remark` |
| Mã GD đối tác | một trong hai | `partner_txn_id`, `transaction_no`, `trans_id`, `zp_trans_id`, Mã giao dịch, Số tham chiếu, `bank_ref` |
| Trạng thái | – | `status`, Trạng thái, `result_code`. Thiếu cột hoặc ô trống = thành công |
| Thời gian | – | `time`, Ngày, Thời gian, `pay_date`, Ngày giao dịch, Ngày hạch toán |

Thiếu cột: *"Không tìm thấy dòng tiêu đề có cột số tiền …"*. Dòng bị bỏ qua được ghi trong ghi chú của đợt — đọc ghi chú sau mỗi lần nhập. Không có mẫu file thật của từng đối tác; lần đầu hãy kiểm cột đã nhận.

### B9.3 Kết quả và xử lý
| Nhãn | Ý nghĩa | Gợi ý |
|---|---|---|
| **Khớp** | Hai bên giống nhau | – |
| **Đối tác thiếu** | Chỉ có ở Payment Hub | Hỏi đối tác, tra soát |
| **PH thiếu** | Đối tác đã thu, Hub không ghi nhận (thanh toán muộn, VietQR…) | Xác minh, hoàn cho khách hoặc tra soát |
| **Lệch số tiền** | Khác số tiền | Tra soát |
| **Chưa tra cứu** | API lỗi; không tính là lệch | Chạy lại |

1. Chọn đợt → lọc **Kiểu**, **Xử lý**, **Tìm mã GD**.
2. **Xử lý** → nhập **Cách xử lý \*** (≥ 3 ký tự) → **Đánh dấu đã xử lý**. **Mở lại** nếu nhầm (bấm **Sửa** trước).
3. Dòng có GD: **Tra soát** mở form điền sẵn lý do.
4. Xuất: **Excel** hoặc **PDF**.

**Lưu ý:** đối soát **không** đổi trạng thái giao dịch và không tạo hoàn tiền. "Đã xử lý" chỉ là ghi chú. Chưa đối soát hoàn tiền và phí. Chế độ API không thấy được khoản tiền đối tác thu cho đơn mà Hub không biết; định kỳ nên nhập file.

<a id="b10"></a>
## B10. Tra soát
**Ai:** Admin. **Ở đâu:** tạo từ nút **Tra soát** trong chi tiết GD (mọi trạng thái trừ Mới tạo); theo dõi ở Menu → **Tra soát**.

1. **Lý do tra soát \*** (chọn sẵn hoặc **Khác (nhập lý do)**), **Nội dung tra soát**.
2. **Chứng từ đính kèm**: ảnh, PDF, Excel, Word, CSV, TXT, EML; ≤ 5 MB / tệp, ≤ 10 tệp.
3. **Gửi đối tác ngay** nếu đối tác có email tra soát → **Tạo yêu cầu tra soát**.

| Trạng thái | Việc tiếp theo |
|---|---|
| *Đang xử lý · chưa gửi đối tác* | **Gửi đối tác** (email), hoặc gửi qua cổng đối tác rồi **Ghi nhận đã gửi** (mã phiếu hoặc ghi chú) |
| *Đang xử lý · chờ đối tác* | **Cập nhật phản hồi**; nhắc đối tác |
| **Đã giải quyết** / **Từ chối** | Kết thúc, không mở lại. Khiếu nại mới = yêu cầu mới (≤ 20 / GD) |

Đóng: **Cập nhật kết quả** → chọn kết quả, nhập nội dung (≥ 5 ký tự, **merchant đọc được**) → **Đóng tra soát**. Hệ thống gửi email người tạo và webhook `dispute.resolved`.

- Chưa đối tác nào có API tra soát. Kênh thực tế là email hoặc ghi nhận tay.
- *"Chưa cấu hình SMTP — email tới … chỉ được ghi log máy chủ"*: email **chưa** đi. Gửi tay.
- Đóng tra soát không đổi trạng thái GD, không hoàn tiền.

<a id="b11"></a>
## B11. Báo cáo và xuất file
**Ở đâu:** Menu → **Báo cáo**. Khoảng: Hôm nay, 7 ngày qua, 30 ngày qua, Tháng này, Tháng trước, Năm nay, Tùy chọn (≤ 366 ngày). Xuất **Excel** / **PDF** / **CSV**.

| Tab | Cách tính |
|---|---|
| **Báo cáo giao dịch** | Theo ngày **tạo**, mọi trạng thái |
| **Báo cáo doanh thu** | Theo ngày **thanh toán**. Thuần = doanh thu − đã hoàn − phí. So với kỳ trước hoặc cùng kỳ năm trước; 12 tháng |
| **Báo cáo đối soát** | Đợt hoàn tất mới nhất của mỗi đối tác × ngày |

- Phí là **ước tính** theo biểu phí hiện hành. Đổi biểu phí làm đổi cả số quá khứ.
- Hoàn tiền trừ theo GD gốc: doanh thu thuần kỳ cũ có thể giảm về sau. Lưu file đã chốt.
- Danh sách GD trong Excel / CSV ≤ 50.000 dòng, PDF ≤ 500 dòng mỗi bảng.

<a id="b12"></a>
## B12. Trung tâm thông báo
**Ở đâu:** chuông → **Xem tất cả** (`/notifications`). Tab **Danh sách**: **Chỉ chưa đọc**, loại, mức độ, **Đánh dấu tất cả đã đọc**; lưu 30 ngày. Tab **Cấu hình** (Admin):

| Sự kiện | Ai thấy | Email mặc định | Ngưỡng mặc định |
|---|---|:-:|---|
| **Giao dịch thành công** / **Giao dịch thất bại** | Mọi người | – | – |
| **Giao dịch đáng ngờ** | Chỉ admin | ✔ | 10 GD thất bại cùng IP trong 10 phút |
| **Webhook thất bại** | Chỉ admin | ✔ | 5 lần gửi lỗi |
| **Đối soát chênh lệch** | Chỉ admin | ✔ | 1 GD lệch |
| **Hoàn tiền hoàn tất** | Mọi người | – | – |
| **Kết nối đối tác lỗi** | Chỉ admin | ✔ | 3 lần kiểm tra lỗi liên tiếp |
| **Tra soát có kết quả** | Mọi người | – | – |

1. Tick **Trong ứng dụng**, **Email**; đặt ngưỡng; **Người nhận email (trống = mặc định)**.
2. **Lưu cấu hình** → *"Đã lưu — áp dụng trong vòng 10 giây"*.

Dòng đầu tab cho biết email gửi qua SMTP hay *chế độ ghi log (chưa cấu hình SMTP)*, và người nhận mặc định. Nên điền người nhận từng sự kiện. Ngưỡng này khác ngưỡng cảnh báo Dashboard. Cấu hình chung cho mọi người dùng.

<a id="b13"></a>
## B13. Audit Log
**Ai:** chỉ Admin. Mặc định 7 ngày gần nhất.

- **Nhật ký hệ thống**: đăng nhập, đăng xuất, đối tác, connector, webhook, định tuyến, hoàn tiền tay, đối soát, tra soát, cấp API key, cấu hình thông báo, xuất nhật ký. Cột **Kết quả**: **Thành công**, **Thất bại**, **Bị từ chối**.
- **Nhật ký giao dịch**: vòng đời GD và request / response thô.
- Lọc → **Lọc**; **Xem dữ liệu** hiện dữ liệu cũ / mới, trường thay đổi. Secret luôn bị che.
- Xuất **CSV** / **Excel**, tối đa 50.000 dòng mới nhất; thu hẹp bộ lọc nếu nhiều hơn.
- Không sửa, xoá được (chặn ở cơ sở dữ liệu); lưu tối thiểu 90 ngày.
- **Không có** ở đây: đăng nhập **sai**, khoá tài khoản (xem Keycloak); thao tác API của merchant (xem nhật ký giao dịch).

<a id="b14"></a>
## B14. Merchant và API key
**Chưa có màn hình.** Trang **Merchant** là dữ liệu mẫu ([B15](#b15)). Việc dưới đây do kỹ thuật có quyền vào máy chủ / cơ sở dữ liệu Payment Hub làm, theo yêu cầu có phê duyệt của Admin.

| Việc | Cách làm |
|---|---|
| Tạo merchant | Seed tạo sẵn `BIZONE`. Merchant khác: thêm dòng bảng `merchants` (`code` duy nhất, `status = 'Active'`) |
| Cấp API key | Trong thư mục Payment Hub: `npm run apikey:create -- <MERCHANT_CODE> "<tên khoá>"`. In key và secret **một lần**; DB chỉ lưu secret mã hoá. Được ghi Audit Log (**Cấp API key**) |
| Thu hồi key | Đặt `api_keys.status = 'Revoked'` trong DB |
| Khoá merchant | Đặt `merchants.status = 'Inactive'` |
| Giới hạn tốc độ | `api_keys.rate_limit` (mặc định 100 / phút) |

- Thu hồi / khoá có hiệu lực trong khoảng 10 giây. Sửa thẳng DB **không** được ghi Audit Log: lưu biên bản ngoài hệ thống.
- Mỗi lần chạy lệnh tạo key **mới**, key cũ vẫn chạy. Đổi key: cấp mới → merchant chuyển → thu hồi cũ.
- Sai key hoặc chữ ký 5 lần → khoá tạm 15 phút, tự mở.
- Chạy lệnh trên terminal không ghi log; không chụp màn hình kết quả.

<a id="b15"></a>
## B15. Trang chưa dùng được và giới hạn
| Trang / chỗ | Thực tế |
|---|---|
| **Merchant** | Ba merchant **giả** trong mã (tên, số GD, doanh thu đều không thật). Nút **+ Thêm đối tác**, **Chi tiết** không làm gì. Dùng [B14](#b14) |
| **Cài đặt** | Chỉ hiện chữ tĩnh, không sửa được, **một số giá trị sai** (retry webhook ghi "1s, 2s, 4s, 8s, 16s"; thực tế [B8](#b8)). Cấu hình thật: biến môi trường (`Configuration-Guide.md`) và các trang riêng |
| Ô *"Tìm giao dịch, đối tác..."* trên thanh trên | Chưa hoạt động |
| Định tuyến theo merchant | Chỉ API ([B6](#b6)) |
| Liên kết số cấu hình đối tác trên thẻ Connector | Mở trang Đối tác, không tự lọc |
| Xác nhận thanh toán muộn / VietQR | Chưa có; xử lý thủ công |
| VNPay, MoMo, ZaloPay | Chưa nghiệm thu với sandbox / production thật (chờ tài khoản) |

---

# Phần C — Quản trị danh tính (Keycloak)

Thao tác trên **Keycloak admin console** (phiên bản 26), chọn đúng realm ở góc trái trước khi làm. Nhãn có thể khác nhẹ theo phiên bản. Tài khoản console do kỹ thuật cấp; nên cấp quyền quản lý người dùng theo realm thay vì dùng chung tài khoản gốc.

<a id="c1"></a>
## C1. Các realm và thông số
| | `bizone` | `payment-hub` | `partners` |
|---|---|---|---|
| Người dùng | Nhân viên các cửa hàng | Quản trị Payment Hub | Không dùng để đăng nhập hai ứng dụng |
| Vai trò | `bizone-admin`, `-manager`, `-seller`, `-warehouse`, `-viewer` | `payhub-admin`, `payhub-viewer` | `partner-app` |
| Thuộc tính | `tenant_id` (bắt buộc), `branch_ids` | `merchant_id` (tuỳ chọn) | – |
| Hạn access token | 15 phút | 30 phút | 60 phút |
| Không hoạt động | 8 giờ | 8 giờ | 30 ngày |
| Phiên tối đa | 7 ngày | 24 giờ | 30 ngày |
| Sai mật khẩu | 5 lần → khoá 15 phút, không khoá vĩnh viễn | như trước | như trước |
| Mật khẩu | 8–128 ký tự, khác tên đăng nhập và email | như trước | như trước |

- Không cho tự đăng ký. Đăng nhập bằng tên đăng nhập hoặc email.
- Trang đăng nhập có liên kết quên mật khẩu, nhưng cấu hình realm kèm theo **chưa có SMTP**: email không gửi được cho tới khi kỹ thuật cấu hình. Trước đó, đặt lại mật khẩu theo [C4](#c4).
- Kết nối sàn TMĐT dùng OAuth của từng sàn, không qua realm `partners`.
- Bản realm mẫu có người dùng thử (`admin@bizone.vn`, `demo.*`, `payhub.*`). **Phải** xoá hoặc vô hiệu hoá trước khi chạy thật.

<a id="c2"></a>
## C2. Tạo người dùng quản trị Payment Hub
Payment Hub không có màn hình người dùng. Làm ở Keycloak, realm `payment-hub`.

1. **Users** → **Add user** → nhập Username, Email, First name, Last name; bật **Email verified** → **Create**. Email cần có để nhận kết quả tra soát.
2. Tab **Credentials** → **Set password** → đặt mật khẩu tạm, giữ **Temporary** = On.
3. Tab **Role mapping** → **Assign role** → chọn vai trò realm `payhub-admin` hoặc `payhub-viewer`. Chỉ cấp một trong hai.
4. Người của merchant: cấp `payhub-viewer`, rồi tab **Attributes** thêm `merchant_id` = **id số** của merchant (cột `id` bảng `merchants`, không phải mã).
5. Gửi đường dẫn và mật khẩu tạm qua kênh riêng. Yêu cầu đăng nhập ngay để đổi mật khẩu.

Kiểm tra: đăng nhập Payment Hub; người gắn merchant không mở được **Đối tác**. `merchant_id` không phải số → *"Thuộc tính merchant_id không hợp lệ."*. **Bỏ trống `merchant_id` là thấy mọi merchant** — kiểm kỹ bước 4.

Không thấy tab **Attributes**: **Realm settings** → **General** → **Unmanaged Attributes** = Enabled.

<a id="c3"></a>
## C3. Tạo quản trị viên BizOne đầu tiên của một cửa hàng
Chỉ dùng cho tài khoản đầu tiên. Các nhân viên sau tạo ở [A2](#a2).

1. Realm `bizone` → **Users** → **Add user** (nhập họ tên, email) → **Create**.
2. **Attributes**: `tenant_id` = mã tenant đúng như trong `TENANT_DATABASES`.
3. **Credentials**: mật khẩu tạm. **Role mapping**: `bizone-admin`.
4. Đăng nhập BizOne. Hồ sơ nhân viên được tạo ở thao tác ghi đầu tiên.
5. Nên vào **Nhân viên** → **Sửa** chính mình, tick **Quản trị viên** ở một chi nhánh → **Lưu**, để hồ sơ không còn *"Chưa phân quyền trong BizOne"*.

| Lỗi | Nguyên nhân |
|---|---|
| *Tài khoản chưa được gán cửa hàng (thiếu thuộc tính tenant_id trên Keycloak)…* | Thiếu bước 2 |
| *Tenant is not provisioned* | `tenant_id` sai hoặc tenant chưa cấp |

Sai `tenant_id` là cho người này vào dữ liệu cửa hàng khác. Luôn có người thứ hai kiểm lại.

<a id="c4"></a>
## C4. Đặt lại mật khẩu
- Nhân viên BizOne: ưu tiên [A2.3](#a2) (có ghi Audit Log).
- Người dùng Payment Hub, hoặc khi BizOne không dùng được: Keycloak → **Users** → chọn người → **Credentials** → **Reset password** → giữ **Temporary** = On.

Xác minh danh tính người yêu cầu qua kênh khác trước khi làm. Nghi lộ mật khẩu: làm thêm [C6](#c6).

<a id="c5"></a>
## C5. Mở khoá tài khoản bị khoá do sai mật khẩu
Sai 5 lần thì khoá 15 phút. Trang đăng nhập BizOne **cố ý** hiện cùng câu *"Tên đăng nhập hoặc mật khẩu không đúng."* cho cả sai mật khẩu và đang bị khoá. Người dùng không tự biết mình bị khoá.

1. Realm đúng → **Users** → tìm người.
2. Trang chi tiết: **Temporarily locked** đang On → chuyển Off → **Save**. (Danh sách người dùng cũng có nút mở khoá tất cả.)
3. Nếu không nhớ mật khẩu: [C4](#c4).

Nhiều tài khoản bị khoá cùng lúc là dấu hiệu dò mật khẩu: báo kỹ thuật, không chỉ mở khoá. Phân biệt với tài khoản **Enabled** = Off (cho nghỉ việc): nhân viên BizOne mở lại bằng **Kích hoạt lại** ở [A2.4](#a2), không bật thẳng ở Keycloak (hồ sơ BizOne vẫn bị chặn).

<a id="c6"></a>
## C6. Kết thúc phiên, vô hiệu hoá tài khoản
| Việc | Cách làm | Hiệu lực |
|---|---|---|
| Kết thúc mọi phiên của một người | **Users** → người → tab **Sessions** → đăng xuất từng phiên hoặc **Logout all sessions** | Ứng dụng nhận tín hiệu và thu hồi token ngay, nếu URL back-channel của realm đúng; không thì chờ hết hạn token (15 / 30 phút) |
| Kết thúc mọi phiên của realm | **Sessions** → menu hành động → đăng xuất tất cả | Dùng khi có sự cố bảo mật |
| Vô hiệu hoá người Payment Hub | Trang chi tiết: **Enabled** = Off, rồi kết thúc mọi phiên | Chặn đăng nhập ngay; token cũ bị thu hồi như dòng 1 |
| Vô hiệu hoá nhân viên BizOne | **Cho nghỉ việc** ở [A2.4](#a2) | Chặn ngay |

Người đó tự bấm **Đăng xuất** cũng thu hồi token của phiên hiện tại.

Nhật ký đăng nhập sai chỉ có trong Keycloak và realm mẫu **chưa bật lưu sự kiện**. Nên bật ở **Realm settings** → **Events** (cả sự kiện người dùng và admin).

<a id="c7"></a>
## C7. Vai trò và thuộc tính
- Realm `bizone`: **không** đổi vai trò `bizone-*` trực tiếp ở Keycloak cho người quản lý trong BizOne; lần lưu phân quyền sau ở BizOne sẽ ghi đè. Không cấp vai trò qua nhóm.
- `branch_ids` do BizOne tự ghi, chỉ để tham khảo; phạm vi thật lấy từ cơ sở dữ liệu BizOne.
- `tenant_id`: không đổi sau khi tạo. Chuyển người sang cửa hàng khác = cho nghỉ ở cửa hàng cũ, tạo tài khoản mới tên khác.
- Không đổi tên vai trò, client, mapper: ứng dụng phụ thuộc tên.
- Đổi vai trò có hiệu lực khi token làm mới (≤ 15 phút BizOne, ≤ 30 phút Payment Hub). Cần ngay: kết thúc phiên.
- Tài khoản dịch vụ `bizone-api` cần quyền `view-users`, `query-users`, `manage-users`. Thiếu thì màn hình Nhân viên báo *"Service account Keycloak thiếu quyền manage-users (realm-management)"*.

---

# Phần D — Vận hành quản trị

<a id="d1"></a>
## D1. Lịch công việc
| Tần suất | BizOne | Payment Hub |
|---|---|---|
| **Hằng ngày** | Chuông thông báo; **Omni Channel** → **Chỉ lỗi**; đơn huỷ cần hoàn tiền; **Quỹ & sổ quỹ** → nộp tiền ca, chênh lệch ca | Cảnh báo Dashboard; **Đối soát** hôm trước (VietQR: nhập sao kê) và xử lý lệch; hoàn tiền **Chờ đối tác**; webhook **Thất bại** |
| **Hằng tuần** | **Lịch sử gửi** có **Lỗi**; phân ca tuần sau; bảng chấm công; Audit Log: **Phân quyền**, **Kích hoạt / nghỉ việc** | Tra soát đang mở; sức khoẻ **Connector**; Audit Log **Bị từ chối**; `connector`, `route`, `apikey` |
| **Hằng tháng** | Hoa hồng: **Tính lại**, **Thanh toán**, lập phiếu chi; rà danh sách nhân viên, vai trò; xuất Audit Log lưu ngoài; hạn token Facebook | Xuất báo cáo tháng (lưu file); đối chiếu phí với hoá đơn đối tác; rà người dùng Keycloak; rà API key |
| **Hằng quý** | Đổi store key; rà vai trò tuỳ chỉnh | Đổi secret webhook, API key, secret đối tác theo chính sách; rà khoá plugin tin cậy |
| **Khi có người nghỉ** | **Cho nghỉ việc** ngay trong ngày; nếu họ là người kết nối sàn thì kết nối lại bằng người khác | **Enabled** = Off, kết thúc phiên; đổi secret họ từng giữ |

Sao lưu, kiểm tra khôi phục, giám sát: `Operations-Guide.md`.

<a id="d2"></a>
## D2. Xử lý sự cố thường gặp
### D2.1 Đăng nhập và quyền

| Thông báo / hiện tượng | Nguyên nhân | Xử lý |
|---|---|---|
| *Tên đăng nhập hoặc mật khẩu không đúng.* dù chắc đúng | Đang bị khoá 15 phút | [C5](#c5) |
| *Tài khoản chưa được gán cửa hàng…* | Thiếu `tenant_id` | [C3](#c3) |
| *Phiên đăng nhập không hợp lệ hoặc đã quá hạn — vui lòng thử lại.* | Mở trang đăng nhập quá lâu, bấm quay lại | Vào lại trang chủ |
| *Phiên đăng nhập đã hết hạn — vui lòng đăng nhập lại* | Quá 8 giờ không dùng | Đăng nhập lại |
| *Required permission: …* | Thiếu quyền | Tra [A1.3](#a1), cấp đúng vai trò |
| *Không có quyền truy cập chi nhánh #…* | Chưa gán chi nhánh | [A2.2](#a2) |
| *Chỉ quản trị viên được thao tác dữ liệu chung mọi chi nhánh* | Ca / dữ liệu chung | Quản trị viên làm ([A5.1](#a5)) |
| *Bạn không có quyền thực hiện thao tác này (cần role payhub-admin)* | Viewer thao tác ghi | Đúng thiết kế |
| *Rate limit exceeded* / *Thao tác quá nhanh, thử lại sau ít phút* | Quá nhiều lệnh trong 1 phút | Chờ 1 phút |

### D2.2 Nhân viên (BizOne)
| Thông báo | Xử lý |
|---|---|
| *Tên đăng nhập "…" đã được sử dụng* | Trùng với cửa hàng khác. Chọn tên khác |
| *Tài khoản "…" đã có trên Keycloak — dùng tên đăng nhập khác* | Tài khoản có sẵn của chính cửa hàng. Dùng tên khác |
| *Keycloak từ chối dữ liệu: …* | Thường do mật khẩu trùng tên / email |
| *Tài khoản Keycloak thuộc tenant khác* | Trùng tên giữa hai cửa hàng. Báo kỹ thuật |
| *Keycloak lỗi: …* / *Service account Keycloak thiếu quyền…* | Báo kỹ thuật |

### D2.3 Kênh bán và thông báo (BizOne)
| Hiện tượng | Xử lý |
|---|---|
| **Cần kết nối lại** | [A7.7](#a7) |
| *Không đọc được refresh token (OMNI_TOKEN_KEY đã đổi?)* | Khoá mã hoá bị đổi. Báo kỹ thuật; phải kết nối lại shop |
| Tồn trên sàn không đổi | Kiểm **Tự đẩy giá / tồn kho**, sản phẩm **Ngừng đồng bộ**, kho của chi nhánh kênh; bấm **Đồng bộ giá & tồn** |
| Không có đơn mới | **Tự nhận đơn mới**, lịch sử **Chỉ lỗi**, bấm **Đồng bộ đơn**; vẫn không → worker (kỹ thuật) |
| Khách không thanh toán online được | **Địa chỉ website**, kết nối Payment Hub, đối tác đang hoạt động |
| Khách không nhận OTP | SMS đang chế độ ghi log, hoặc đủ 3 mã / 10 phút |
| Không email / SMS / push nào đi | **Cấu hình gửi** xem nhà cung cấp; **Lịch sử gửi**; kỹ thuật kiểm worker |
| Xuất báo cáo PDF / Excel chờ mãi | Worker không chạy. Báo kỹ thuật |

### D2.4 Payment Hub
| Hiện tượng | Xử lý |
|---|---|
| GD **Đang xử lý** lâu dù khách đã trả | VietQR: đối soát sao kê. Ví: hệ thống tự hỏi. VNPay: kiểm **Webhook URL** trên cổng VNPay. Không sửa trạng thái trong DB |
| Khách đã trả, GD **Hết hạn** | Đối soát → **PH thiếu**; hoàn cho khách ngoài Hub hoặc tra soát |
| Phương thức không hiện ở trang thanh toán | Đối tác **Ngưng** / **Lỗi kết nối**, connector tắt, circuit mở ([B6](#b6)), số tiền ngoài hạn mức |
| Nút **Kích hoạt** đối tác mờ | Chưa lưu, hoặc test chưa đạt |
| *Cấu hình vừa bị thay đổi, hãy tải lại* | Người khác vừa sửa. Tải lại trang |
| *Webhook URL must use https* / *… private network address* | URL merchant không hợp lệ cho production |
| *Idempotency-Key đã dùng cho yêu cầu hoàn tiền khác* | Tải lại trang, xem **Lịch sử hoàn tiền** trước khi làm lại |
| *Kho lưu trữ tệp không khả dụng — thử lại sau* | Kho chứng từ lỗi. Báo kỹ thuật |
| Merchant báo `429 … failed authentication attempts` | Sai key / chữ ký 5 lần. Chờ 15 phút, kiểm secret |
| Merchant báo `503 SERVICE_UNAVAILABLE` | Sự cố hạ tầng. Chuyển `Operations-Guide.md` / `DR-Runbook-PaymentHub.md` |

<a id="d3"></a>
## D3. Nguyên tắc an toàn
1. Mỗi người một tài khoản. Không dùng chung tài khoản quản trị.
2. Cấp quyền thấp nhất đủ dùng. Luôn có ít nhất hai quản trị viên mỗi hệ thống.
3. Khoá hiện một lần (store key, secret webhook, API key): lưu kho mật khẩu ngay, không lưu chat.
4. Hoàn tiền, xác nhận thủ công, đóng đối soát / tra soát: có chứng từ, ghi căn cứ vào ô ghi chú.
5. Không sửa trực tiếp cơ sở dữ liệu, trừ các việc tài liệu này nói rõ. Khi sửa: hai người kiểm, có biên bản.
6. Nghi lộ khoá: đổi khoá → kết thúc phiên → xem Audit Log → báo cáo.
