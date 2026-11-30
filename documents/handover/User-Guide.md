# Hướng dẫn sử dụng BizOne

| Mục | Nội dung |
|-----|----------|
| Phiên bản tài liệu | 1.0 |
| Ngày | 30/11/2026 |
| Đối tượng | Nhân viên bán hàng, nhân viên kho, quản lý cửa hàng, chủ cửa hàng, khách mua hàng trên website |
| Phạm vi | Cách dùng hằng ngày của BizOne (máy tính, quầy POS, điện thoại), website bán hàng và trang thanh toán |
| Không thuộc tài liệu này | Chi nhánh, tài khoản và phân quyền, kết nối kênh bán, cấu hình gửi thông báo, trang quản trị Payment Hub → xem [Admin-Guide.md](Admin-Guide.md) |

**Quy ước đọc**

- Chữ **in đậm** là tên nút, thẻ, ô nhập đúng như trên màn hình.
- "Menu › A › B" nghĩa là: bấm mục A ở menu bên trái, rồi chọn B.
- Ô có dấu `*` là bắt buộc nhập.
- Tiền tính bằng đồng (₫). Ngày giờ theo giờ Việt Nam.
- Khung "Lưu ý" ghi quy tắc của hệ thống hoặc chức năng **chưa có**.

---

## Mục lục

1. [Bắt đầu](#1-bắt-đầu)
2. [Bán hàng tại quầy (POS)](#2-bán-hàng-tại-quầy-pos)
3. [Sản phẩm](#3-sản-phẩm)
4. [Kho hàng](#4-kho-hàng)
5. [Khách hàng (CRM)](#5-khách-hàng-crm)
6. [Đơn hàng online](#6-đơn-hàng-online)
7. [Nhà cung cấp và đơn nhập hàng](#7-nhà-cung-cấp-và-đơn-nhập-hàng)
8. [Nhân viên, ca làm việc, chấm công, hoa hồng](#8-nhân-viên-ca-làm-việc-chấm-công-hoa-hồng)
9. [Marketing và khuyến mãi](#9-marketing-và-khuyến-mãi)
10. [Kế toán và tài chính](#10-kế-toán-và-tài-chính)
11. [Dashboard và báo cáo](#11-dashboard-và-báo-cáo)
12. [Thông báo](#12-thông-báo)
13. [Ứng dụng điện thoại cho chủ cửa hàng](#13-ứng-dụng-điện-thoại-cho-chủ-cửa-hàng)
14. [Website và trang thanh toán (dành cho khách mua)](#14-website-và-trang-thanh-toán-dành-cho-khách-mua)
15. [Quy trình trong ngày](#15-quy-trình-trong-ngày)
16. [Câu hỏi thường gặp và xử lý lỗi](#16-câu-hỏi-thường-gặp-và-xử-lý-lỗi)
17. [Những chức năng chưa có hoặc còn hạn chế](#17-những-chức-năng-chưa-có-hoặc-còn-hạn-chế)
18. [Thuật ngữ](#18-thuật-ngữ)

---

## 1. Bắt đầu

### 1.1. Chuẩn bị

| Việc | Nên dùng |
|------|----------|
| Quản lý, kế toán, kho | Chrome hoặc Edge trên máy tính |
| Quầy bán hàng | Chrome hoặc Edge trên máy tính / máy tính bảng, máy quét mã vạch, máy in hoá đơn |
| Chủ cửa hàng | Điện thoại Android (Chrome) hoặc iPhone (Safari) |
| Mạng | Cần kết nối tới máy chủ. Mất mạng hoàn toàn thì **không bán hàng được** |

### 1.2. Đăng nhập

Ai làm: mọi nhân viên có tài khoản. Tài khoản do quản trị viên cấp (xem Admin-Guide.md). Không tự đăng ký được.

1. Mở địa chỉ BizOne của cửa hàng. Trang báo "Đang chuyển tới trang đăng nhập...".
2. Nhập tên đăng nhập (hoặc email) và mật khẩu. Trang đăng nhập có tiêu đề "Đăng nhập vào BizOne".
3. Nếu là lần đăng nhập đầu, hệ thống có thể bắt đổi mật khẩu. Mật khẩu mới có ít nhất 8 ký tự, không trùng tên đăng nhập hay email.
4. Đăng nhập xong, trình duyệt quay lại đúng trang bạn vừa mở. Mở thẳng địa chỉ gốc thì vào trang **Dashboard**.

> **Lưu ý**
>
> - Sai mật khẩu 5 lần liên tiếp, tài khoản bị tạm khoá 15 phút. Trong lúc khoá, trang vẫn báo "Tên đăng nhập hoặc mật khẩu không đúng." dù bạn nhập đúng.
> - Không dùng trong 8 giờ thì phải đăng nhập lại. Dùng liên tục thì tối đa 7 ngày phải đăng nhập lại.
> - Nhân viên bán hàng và nhân viên kho không có quyền xem Dashboard. Sau khi đăng nhập, trang có thể trống kèm thông báo "Required permission: report:read". Đây không phải lỗi tài khoản: bấm **POS Bán hàng** hoặc **Kho hàng** ở menu trái để làm việc.

### 1.3. Quên mật khẩu

1. Ở trang đăng nhập, bấm liên kết quên mật khẩu.
2. Nhập tên đăng nhập hoặc email rồi gửi.
3. Mở email, bấm liên kết và đặt mật khẩu mới. Liên kết chỉ có hiệu lực vài phút.
4. Quay lại trang đăng nhập.

> **Lưu ý**: hệ thống chỉ gửi được email khi quản trị viên đã cấu hình máy chủ thư cho trang đăng nhập **và** tài khoản của bạn có email. Nếu không nhận được email, nhờ quản trị viên đặt lại mật khẩu.

### 1.4. Đăng xuất

Bấm biểu tượng mũi tên thoát ở góc phải thanh trên (tên nút: **Đăng xuất**). Nên đăng xuất khi dùng máy chung. Trên điện thoại, đăng xuất sẽ xoá luôn số liệu lưu để xem ngoại tuyến.

### 1.5. Bố cục màn hình

| Khu vực | Nội dung |
|---------|----------|
| Menu trái | **Dashboard**, **POS Bán hàng**, **Sản phẩm**, **Kho hàng**, **Khách hàng**, **Đơn hàng**, **Nhân viên**, **Báo cáo**; nhóm **TIỆN ÍCH**: **Nhà cung cấp**, **Omni Channel**, **Marketing**, **Kế toán**, **Audit Log**, **Cài đặt** |
| Thanh trên | Ô tìm kiếm, ô chọn chi nhánh, chuông thông báo, tên người dùng, nút **Đăng xuất** |
| Giữa | Nội dung của mục đang chọn |
| Góc dưới menu (điện thoại) | **Giao diện điện thoại** → mở ứng dụng cho chủ cửa hàng |

- Trên điện thoại, bấm nút ba gạch (**Mở menu**) để mở menu trái.
- Trên máy tính, bấm mũi tên ở mép menu để thu gọn hoặc mở rộng.
- Màn hình POS không có menu trái. Bấm mũi tên góc trái trên để về trang quản lý.

> **Lưu ý**
>
> - Menu hiện **đủ mục cho mọi vai trò**. Mở mục không có quyền sẽ báo lỗi (xem [mục 16](#16-câu-hỏi-thường-gặp-và-xử-lý-lỗi)).
> - Ô tìm kiếm "Tìm kiếm sản phẩm, đơn hàng, khách hàng..." trên thanh trên **chưa hoạt động**. Hãy tìm trong từng màn hình.
> - Số nhỏ cạnh **Kho hàng** (3) và **Đơn hàng** (8) ở menu là số cố định, **không phải** số việc đang chờ. Xem số thật ở Dashboard hoặc chuông thông báo.

### 1.6. Chọn chi nhánh

1. Bấm ô có biểu tượng cửa hàng trên thanh trên.
2. Chọn chi nhánh cần làm việc. Trang tự tải lại.

| Vai trò | Thấy chi nhánh nào |
|---------|--------------------|
| Quản trị viên | Mọi chi nhánh và **Tất cả chi nhánh** |
| Nhân viên được gán chi nhánh | Chỉ các chi nhánh được gán |
| Quản lý chưa được gán chi nhánh nào | Mọi chi nhánh và **Tất cả chi nhánh** |
| Nhân viên khác chưa được gán | Chỉ chi nhánh mặc định |

Hoá đơn, ca, đơn hàng, kho, đơn nhập, quỹ và báo cáo tách theo chi nhánh. Sản phẩm, giá bán, khách hàng, nhà cung cấp và khuyến mãi dùng chung toàn cửa hàng.

### 1.7. Chuông thông báo

Số đỏ trên chuông là số tin chưa đọc. Bấm chuông để xem 8 tin mới nhất, bấm một tin để mở trang liên quan, **Đọc tất cả** để đánh dấu đã đọc, **Xem tất cả** để mở trang thông báo. Chi tiết ở [mục 12](#12-thông-báo).

### 1.8. Vai trò nào dùng được màn hình nào

Bảng dưới là quyền của 5 vai trò có sẵn. Cửa hàng có thể tạo thêm vai trò riêng (xem Admin-Guide.md).

Ký hiệu: ● = dùng đầy đủ, ○ = chỉ xem, trống = không dùng được.

| Màn hình | Quản trị viên | Quản lý | Nhân viên bán hàng | Nhân viên kho | Người xem |
|----------|:---:|:---:|:---:|:---:|:---:|
| Dashboard | ● | ● | | | ● |
| POS Bán hàng | ● | ● | ● | | ○ (không mở được ca) |
| Sản phẩm | ● | ● | ○ | ○ | ○ |
| Kho hàng | ● | ● | ○ | ● | ○ |
| Khách hàng | ● | ● | ○ | | ○ |
| Đơn hàng | ● | ● | ● | ○ | ○ |
| Nhà cung cấp, đơn nhập | ● | ● | | ○ | |
| Nhân viên › **Nhân viên**, **Phân quyền** | ● | ○ | | | |
| Nhân viên › **Ca làm việc** | ● | ● | | | |
| Nhân viên › **Chấm công** | ● | ● | Chấm công và xem của mình | Chấm công và xem của mình | Chấm công và xem của mình |
| Nhân viên › **Hoa hồng** | ● | ○ (chỉ xem quy tắc) | | | |
| Báo cáo | ● | ● | | | ● |
| Marketing | ● | ● | | | Chỉ thẻ **Hiệu quả** |
| Kế toán | ● | ● | | | |
| Audit Log | ● | ● | | | |
| Omni Channel | ● | | | | |
| Cài đặt (chi nhánh) | ● | ○ | | | |
| Thông báo (chuông, tuỳ chọn của mình) | ● | ● | ● | ● | ● |

> **Lưu ý**: nhân viên kho xem được đơn nhập nhưng **không** bấm nhận hàng theo đơn nhập được. Quản lý thực hiện bước này, hoặc quản trị viên tạo vai trò riêng có quyền "Quản lý đơn nhập".

---

## 2. Bán hàng tại quầy (POS)

Ai làm: nhân viên bán hàng, quản lý, quản trị viên. Nơi làm: Menu › **POS Bán hàng**.

### 2.1. Mở ca

1. Vào **POS Bán hàng**. Nếu thấy "Bạn chưa mở ca bán hàng.", bấm **Mở ca**.
2. Ở phần **Mở ca mới**, chọn **Chi nhánh**.
3. Nhập **Tiền đầu ca trong két** bằng bàn phím số.
4. Bấm **Mở ca**.

Kết quả: màn hình bán hàng mở ra. Thanh trên hiện số ca, chi nhánh và giờ mở ca.

> **Lưu ý**
>
> - Mỗi người chỉ mở được một ca tại một thời điểm. Muốn mở ca mới phải khóa ca cũ.
> - Chi nhánh có ghi "(chưa có kho)" thì không bán được hàng có quản lý tồn.
> - Hàng bán ra trừ ở **kho đầu tiên đang hoạt động** của chi nhánh đó.

### 2.2. Màn hình bán hàng

| Phần | Công dụng |
|------|-----------|
| Trái | Ô tìm/quét, các nút danh mục, lưới sản phẩm có giá và số tồn |
| Phải | **Giỏ hàng**, khách hàng, mã giảm giá, tổng tiền, nút thanh toán |
| Thanh trên | **Đổi/Trả**, **Tách/Gộp**, **Đặt trước**, **Màn hình khách**, **Ghép màn hình**, **In lại**, **Máy in**, **Khóa ca**, **Phím tắt** |

Màn hình nhỏ chỉ hiện biểu tượng, rê chuột vào để xem tên nút.

Trạng thái kết nối:

| Nhãn | Nghĩa |
|------|-------|
| **Trực tuyến** | Bình thường. Giỏ hàng lưu trên máy chủ |
| **Đang kết nối** | Đang nối lại, chờ vài giây |
| **Cục bộ** | Mất kết nối đồng bộ. Vẫn thanh toán được nếu máy chủ chính còn chạy, nhưng không tách / gộp / lưu tạm và không có màn hình khách ở máy khác |

Phím tắt:

| Phím | Việc | Phím | Việc |
|------|------|------|------|
| F1 | Trợ giúp phím tắt | F8 | Xóa giỏ hàng |
| F2 | Tìm / quét sản phẩm | F9 | Thanh toán; trong hộp thanh toán là xác nhận |
| F3 | Chọn khách hàng | F10 | In lại hóa đơn gần nhất |
| F4 | Nhập mã giảm giá | F12 | Khóa ca |
| F6 | Đổi / trả hàng | Esc | Đóng hộp thoại |
| F7 | Mở màn hình khách hàng | | F5 và F11 giữ chức năng của trình duyệt |

### 2.3. Thêm hàng vào giỏ

1. Quét mã vạch, hoặc gõ tên / SKU vào ô "Tìm kiếm sản phẩm (quét mã vạch, tên, SKU...)" rồi bấm Enter, hoặc bấm vào ô sản phẩm.
2. Sản phẩm có nhiều loại: chọn ở khung **Chọn biến thể**.
3. Đổi số lượng bằng nút trừ / cộng. Bấm dấu X để bỏ dòng.

> **Lưu ý**
>
> - Sản phẩm ghi **Hết hàng** bị khoá, không chọn được. Hệ thống không cho bán vượt tồn.
> - Lưới hiện tối đa 60 sản phẩm. Không thấy thì gõ tìm.
> - Quà tặng và giá flash sale / combo tự áp dụng. Dòng có nhãn **Quà tặng** không sửa được.
> - Chưa có ô giảm giá tay cho từng dòng hoặc cả hoá đơn. Muốn giảm giá, dùng mã giảm giá hoặc chương trình khuyến mãi.
> - Đơn vị quy đổi (thùng, hộp…) khai ở sản phẩm chưa dùng được khi bán: POS bán theo đơn vị chính.

### 2.4. Chọn khách hàng

1. Bấm **Chọn KH** (F3).
2. Gõ ít nhất 2 ký tự của SĐT hoặc tên.
3. Bấm vào khách. Muốn bỏ, bấm dấu X cạnh tên.

Kết quả: áp dụng ưu đãi hạng và tích điểm. Mức mặc định:

| Hạng | Tổng chi tiêu | Giảm giá | Hệ số điểm |
|------|---------------|---------:|-----------:|
| Silver (Bạc) | đến 5 triệu | 0% | 1 |
| Gold (Vàng) | trên 5 triệu | 5% | 1,2 |
| VIP | trên 20 triệu | 10% | 1,5 |
| Diamond (Kim cương) | trên 50 triệu | 15% | 2 |

Điểm = tổng tiền / 1.000 × tỷ lệ tích điểm của cửa hàng (mặc định 1) × hệ số hạng.

> **Lưu ý**
>
> - POS không tạo được khách mới. Quản lý thêm khách ở **Khách hàng** (mục 5), sau đó tìm lại ở POS.
> - Chưa dùng điểm để trừ tiền khi thanh toán.

### 2.5. Mã giảm giá và voucher

1. Bấm **Mã giảm giá** (F4).
2. Nhập mã, bấm **Áp dụng**.
3. Mã không hợp lệ thì có dòng chữ đỏ ghi rõ lý do. Bấm dấu X cạnh mã để bỏ.

Nếu không nhập mã, hệ thống có thể tự áp dụng mã có bật "tự áp dụng" và chọn mã giảm nhiều nhất. Thứ tự tính: khuyến mãi tự động → ưu đãi hạng → mã giảm giá. VAT đã nằm trong giá, không cộng thêm.

### 2.6. Thanh toán

1. Bấm **Thanh toán** (F9) để trả tiền mặt, hoặc chọn nhanh **CK**, **Thẻ**, **Ví ĐT**, **QR**.
2. Làm theo phương thức ở bảng dưới.
3. Bấm **Xác nhận (Enter)**.
4. Màn hình báo "Thanh toán thành công", số hoá đơn và **Tiền thừa trả khách** nếu có.
5. Bấm **In hóa đơn** nếu khách cần, rồi **Xong (Enter)**.

| Phương thức | Cách làm | Ai xác nhận tiền |
|-------------|----------|------------------|
| **Tiền mặt** | Nhập **Tiền khách đưa** hoặc bấm mệnh giá gợi ý. Màn hình tính **Tiền thừa** | Thu ngân đếm tiền |
| **Chuyển khoản** | Cho khách quét VietQR của tài khoản cửa hàng. Có thể nhập "Mã giao dịch / 4 số cuối thẻ (tuỳ chọn)" | Thu ngân phải tự kiểm tiền đã về rồi mới bấm xác nhận |
| **Thẻ** | Quẹt máy thẻ riêng của cửa hàng, nhập mã tham chiếu | Thu ngân xem biên lai máy thẻ |
| **Ví điện tử** | Khách trả qua ví của cửa hàng, nhập mã tham chiếu | Thu ngân kiểm trên ví |
| **QR Code** | Như chuyển khoản, quét VietQR của cửa hàng | Thu ngân tự kiểm |

**Thanh toán qua Payment Hub** (chỉ hiện khi cửa hàng đã cấu hình):

1. Chọn **Thẻ** hoặc **QR Code**, để lựa chọn **Qua Payment Hub (tự xác nhận)**.
2. Bấm **Tạo thanh toán thẻ qua cổng** hoặc **Tạo QR Payment Hub**.
3. Khách quét mã trên màn hình thu ngân hoặc màn hình khách. Màn hình báo "Đang chờ khách thanh toán…".
4. Khi cổng báo đã nhận tiền, hoá đơn tự hoàn tất.
5. Khách đổi ý: bấm **Huỷ yêu cầu** rồi chọn cách khác.

Muốn dùng máy thẻ riêng hoặc QR của cửa hàng: chọn **Máy POS thẻ riêng** hoặc **QR tài khoản cửa hàng**.

> **Lưu ý**
>
> - QR Payment Hub loại VietQR (chuyển khoản ngân hàng) **chưa tự xác nhận được** vì chưa có kết nối báo có với ngân hàng, dù màn hình ghi "tự xác nhận". Yêu cầu sẽ chờ tới khi hết hạn (15 phút). Nếu cửa hàng dùng VietQR, nên chọn **QR tài khoản cửa hàng** và kiểm tiền bằng tay. Hỏi quản trị viên cửa hàng đang dùng loại nào.
> - Thẻ qua cổng là trang thanh toán trên điện thoại khách, không phải máy quẹt thẻ.
> - Thấy "Chưa cấu hình tài khoản ngân hàng…" thì không tạo được VietQR: báo quản trị viên.
> - Chỉ tiền mặt được trả dư. Các phương thức khác không được vượt số còn lại.

**Thanh toán kết hợp**

1. Nhập số tiền của phương thức thứ nhất.
2. Bấm **+ Thanh toán kết hợp (thêm phương thức khác)**.
3. Chọn phương thức khác, nhập số còn lại.
4. Khi **Còn thiếu** bằng 0, bấm **Xác nhận (Enter)**.

### 2.7. In hoá đơn

- Ngay sau khi thanh toán: bấm **In hóa đơn**.
- In lại hoá đơn vừa bán: bấm **In lại** (F10).

> **Lưu ý**: **In lại** chỉ in hoá đơn gần nhất kể từ lúc mở màn hình POS. Tải lại trang thì nút này mờ đi. Chưa có màn hình in lại hoá đơn cũ.

### 2.8. Cài đặt máy in

1. Bấm **Máy in**.
2. Chọn kiểu:

| Kiểu | Khi dùng |
|------|----------|
| **Hộp thoại in** | Mặc định. Dùng mọi máy in đã cài trên máy tính, chữ có dấu |
| **USB (WebUSB)** | Máy in nhiệt cắm USB, in thẳng |
| **Bluetooth** | Máy in nhiệt Bluetooth |

3. Với USB / Bluetooth: bấm **Ghép máy in**, chọn **Khổ giấy** (80 mm hoặc 58 mm), đánh dấu **Mở két tiền khi in** nếu có két nối máy in.
4. Bấm **In thử**, rồi **Lưu**.

> **Lưu ý**
>
> - In USB / Bluetooth **bỏ dấu tiếng Việt** và chỉ chạy trên Chrome / Edge. Chức năng này chưa được kiểm với mọi loại máy in, hãy in thử trước khi dùng thật.
> - Máy Bluetooth phải ghép lại sau mỗi lần tải trang.
> - Máy in lỗi thì hệ thống báo và tự in qua trình duyệt.
> - Cài đặt lưu riêng cho từng máy POS.

### 2.9. Lưu tạm, tách và gộp đơn

Cần trạng thái **Trực tuyến**. Bấm **Tách/Gộp**.

**Lưu tạm đơn đang làm**

1. Chọn thẻ **Đơn chờ**.
2. Bấm **Lưu tạm đơn hiện tại**. Giỏ trống để phục vụ khách khác.

**Mở lại đơn chờ**: bấm **Mở** ở đơn cần. Đơn đang làm (nếu có) tự được lưu tạm.

**Tách một đơn thành hai hoá đơn**

1. Ở thẻ **Tách hoá đơn**, nhập số lượng chuyển sang hoá đơn mới (hoặc bấm **Tất cả** ở dòng).
2. Đặt tên, ví dụ "Bàn 2".
3. Bấm nút **Tách hoá đơn**. Phần còn lại thanh toán trước. Phần tách nằm ở **Đơn chờ**.

**Gộp đơn**

1. Ở thẻ **Đơn chờ**, đánh dấu các đơn cần gộp.
2. Bấm nút **Gộp … đơn vào đơn hiện tại**.

> **Lưu ý**: mỗi ca giữ tối đa 20 đơn chờ, mỗi đơn khoảng 12 giờ. Không tách được toàn bộ giỏ (hãy dùng lưu tạm). Không tách / gộp hoá đơn **đã thanh toán**. Nên xử lý hết đơn chờ trước khi khóa ca.

### 2.10. Đổi và trả hàng

Ai làm: người đang có ca mở. Tiền hoàn lấy từ ca hiện tại.

**Trả hàng**

1. Bấm **Đổi/Trả** (F6).
2. Nhập **Mã hoá đơn hoặc SĐT khách**, bấm **Tìm**, chọn hoá đơn.
3. Ở **1. Sản phẩm trả lại**, chọn số lượng trả. Nhập lý do.
4. Bỏ trống phần **2. Sản phẩm đổi (bỏ trống nếu chỉ trả hàng)**.
5. Chọn **Hình thức hoàn**.
6. Bấm **Xác nhận trả hàng**.

**Đổi hàng**

1. Làm bước 1–3 như trên.
2. Ở phần 2, tìm và chọn sản phẩm đổi.
3. Xem phần tổng: **Khách trả thêm** hoặc **Hoàn cho khách**.
4. Khách phải trả thêm: bấm **Thu chênh lệch** rồi thanh toán. Khách được hoàn hoặc bằng tiền: chọn **Hình thức hoàn**, bấm **Xác nhận đổi**.

| Điều gì xảy ra | Kết quả |
|----------------|---------|
| Tồn kho | Hàng trả cộng lại vào kho của chi nhánh đã bán. Hàng đổi bị trừ tồn |
| Tiền hoàn | Theo giá khách thực trả, đã chia phần giảm giá của hoá đơn |
| Điểm và hạng | Thu hồi điểm theo tỷ lệ, giảm tổng chi tiêu, xếp lại hạng |
| Hoa hồng | Tự tính lại cho người bán của hoá đơn gốc |
| Flash sale, combo | Trả hàng **không** trả lại suất khuyến mãi đã dùng |

> **Lưu ý**
>
> - **Hình thức hoàn** chỉ là ghi nhận. Hoàn qua chuyển khoản, thẻ, ví hoặc Payment Hub phải tự chuyển tiền cho khách. Hệ thống không tự hoàn qua cổng.
> - Không giới hạn số ngày được trả: áp dụng theo chính sách cửa hàng.
> - POS **chưa có nút huỷ hoá đơn**. Bán nhầm thì trả toàn bộ hàng của hoá đơn đó.
> - Không đổi trả được hoá đơn của chi nhánh bạn không được gán.

### 2.11. Đặt trước và nhận cọc

**Nhận cọc**

1. Thêm hàng khách đặt vào giỏ và chọn khách (bắt buộc).
2. Bấm **Đặt trước**, thẻ **Tạo từ giỏ hàng**.
3. Chọn **Ngày hẹn giao**, nhập **Tiền cọc** (gợi ý sẵn một nửa giá trị), ghi chú.
4. Bấm **Thu cọc & tạo đơn**, thanh toán bằng **một** phương thức và đúng số tiền.

**Giao hàng**

1. Bấm **Đặt trước**, thẻ **Danh sách đơn đặt**.
2. Tìm đơn, bấm **Giao hàng**.
3. Thu phần còn lại. Hệ thống tạo hoá đơn và cấn tiền cọc.

**Huỷ đơn đặt**

1. Ở danh sách, bấm **Huỷ**.
2. Nhập số tiền **Hoàn cọc** (0 = giữ cọc), **Hình thức**, lý do.
3. Bấm **Huỷ đơn**.

> **Lưu ý**
>
> - Nhận cọc chưa tính doanh thu và **chưa giữ tồn**. Tồn trừ khi giao.
> - Giá tính lại lúc giao. Mã giảm giá lúc đặt không tự áp lại.
> - Tiền cọc được cộng vào tiền mặt dự kiến của ca nhận cọc; hoàn cọc trừ vào ca của người hoàn (phải có ca mở).
> - Chỉ người nhận đơn hoặc quản lý được huỷ.
> - Trạng thái: **Chờ giao**, **Đã giao**, **Đã huỷ**.

### 2.12. Màn hình khách

**Cùng một máy (màn hình thứ hai)**: bấm **Màn hình khách** (F7), kéo cửa sổ mới sang màn hình quay về phía khách.

**Thiết bị khác (máy tính bảng…)**

1. Trên máy thu ngân bấm **Ghép màn hình**. Hiện mã 6 số và địa chỉ cần mở.
2. Trên thiết bị của khách, mở địa chỉ đó. Không cần đăng nhập.
3. Nhập mã PIN. Hai máy báo "Màn hình khách đã kết nối".

> **Lưu ý**: mã PIN dùng một lần, hết hạn sau 5 phút; bấm **Tạo mã mới** để lấy mã khác. Thiết bị đã ghép chỉ xem được, dùng tối đa 16 giờ và tự ngắt khi khóa ca. Mỗi ca mới phải ghép lại.

Khách nhìn thấy gì: xem [mục 14.6](#146-màn-hình-khách-tại-quầy).

### 2.13. Khóa ca

1. Xử lý hết đơn chờ. Bấm **Khóa ca** (F12).
2. Xem **Tổng kết ca**: số hoá đơn, doanh thu, tiền theo phương thức, tiền thối, hoàn trả, tiền cọc, **Tiền mặt dự kiến trong két**.
3. Đếm tiền và nhập **Tiền mặt thực tế đếm được**.
4. Xem **Chênh lệch so với dự kiến**. Có lệch thì ghi lý do ở ô ghi chú.
5. Bấm **Khóa ca**. Muốn bán tiếp: bấm **Tiếp tục bán**.

Tiền mặt dự kiến = tiền đầu ca + tiền mặt thu − tiền thối − hoàn bằng tiền mặt + cọc tiền mặt − hoàn cọc tiền mặt.

> **Lưu ý**
>
> - Khung đỏ "… thanh toán Payment Hub đã nhận tiền nhưng chưa gắn hoá đơn" nghĩa là khách đã trả mà chưa có hoá đơn. Báo quản lý để lập hoá đơn hoặc hoàn tiền.
> - Khóa ca **không** tự chuyển tiền vào quỹ. Kế toán nộp tiền ca ở **Kế toán** (mục 10.4).
> - Ca đã khóa không mở lại được.
> - Danh sách **Ca gần đây** ghi **Đang kiểm** cho ca đang mở và **Hoàn thành** cho ca đã khóa.
> - Quản lý có quyền khóa ca hộ theo quy định, nhưng màn hình hiện chỉ khóa được **ca của chính mình**. Nhân viên quên khóa ca phải đăng nhập lại để khóa.

---

## 3. Sản phẩm

Ai làm: xem – mọi vai trò; thêm, sửa, xoá, nhập Excel – quản lý và quản trị viên. Nơi làm: Menu › **Sản phẩm**.

### 3.1. Tìm và lọc

- Gõ vào ô "Tìm theo tên, SKU, mã vạch...".
- Chọn danh mục ở khung **Danh mục** bên trái, hoặc **Tất cả sản phẩm**.
- Lọc trạng thái: **Đang bán**, **Ngừng bán**, **Hết hàng**.
- Bấm tiêu đề cột để sắp xếp. Số tồn đỏ kèm (!) là đã tới mức tối thiểu.

> **Lưu ý**: trạng thái **Hết hàng** ở đây do người dùng tự đặt (nghĩa là không kinh doanh nữa), **không** liên quan số tồn thực tế. Chỉ sản phẩm **Đang bán** mới hiện ở POS và website.

### 3.2. Thêm sản phẩm

1. Bấm **Thêm sản phẩm**.
2. Thẻ **Thông tin cơ bản**: **Tên sản phẩm**, **Mã SKU**, **Đơn vị tính** (bắt buộc); **Mã vạch**, **Danh mục**, **Giá bán (đ)**, **Giá vốn (đ)**, **Thuế suất VAT (%)**, **Trạng thái**, **Tồn kho tối thiểu**, **Tồn kho tối đa**, **Mô tả**.
3. Thẻ **Đơn vị tính**: bấm **Thêm đơn vị** nếu cần ghi quy đổi (thùng, hộp).
4. Thẻ **Biến thể**: bấm **Thêm biến thể** cho từng màu / cỡ; nhập SKU, mã vạch, giá, thuộc tính.
5. Bấm **Lưu sản phẩm**.

> **Lưu ý**
>
> - Khung ảnh (**Hình ảnh chính** và thẻ **Hình ảnh**) **chưa tải ảnh lên được**. Cần ảnh sản phẩm (cho website, sàn) thì liên hệ quản trị viên.
> - Nhập **Giá vốn** đầy đủ. Thiếu giá vốn thì báo cáo lợi nhuận cao hơn thực tế. Nhận hàng nhập kho **không** tự cập nhật giá vốn.
> - SKU và mã vạch không được trùng.
> - Chưa có màn hình tạo / sửa danh mục. Nhờ quản trị viên thêm danh mục.

### 3.3. Sửa sản phẩm

1. Bấm tên sản phẩm trong danh sách.
2. Sửa tên, danh mục, mô tả, giá, thuế, đơn vị, mức tồn, trạng thái.
3. Bấm **Lưu thay đổi**.

> **Lưu ý quan trọng**: khi **sửa**, hệ thống không lưu thay đổi ở **Mã SKU**, **Mã vạch**, thẻ **Đơn vị tính** và thẻ **Biến thể**, dù vẫn cho gõ và không báo lỗi. Hãy nhập đúng các mục này ngay khi tạo. Cần đổi thì tạo sản phẩm mới và chuyển sản phẩm cũ sang **Ngừng bán**.

### 3.4. Xoá sản phẩm

1. Đánh dấu sản phẩm, bấm **Xóa (…)**.
2. Xác nhận.

Sản phẩm đã có giao dịch không xoá được: chuyển sang **Ngừng bán**.

### 3.5. Nhập sản phẩm từ Excel

1. Bấm **Import**. Hộp **Import sản phẩm từ Excel** mở ra.
2. Bấm **Tải mẫu**.
3. Điền mẫu. Cột có `*` là bắt buộc: Tên sản phẩm, SKU, Giá bán, Đơn vị tính. Cột Trạng thái ghi `active` (đang bán), `inactive` (ngừng bán) hoặc `discontinued`. Cột Danh mục ghi đúng tên danh mục đã có.
4. Kéo thả tệp hoặc bấm chọn tệp. Chỉ nhận tệp .xlsx, tối đa 50 MB.
5. Bấm **Bắt đầu import**.
6. Xem kết quả: "Đã import … sản phẩm thành công" và danh sách dòng lỗi.

> **Lưu ý**: dòng có SKU đã tồn tại bị **bỏ qua** (không cập nhật giá). Dòng trong mẫu là ví dụ, hãy xoá trước khi nhập. Tên danh mục sai thì sản phẩm không có danh mục. Nhập Excel không tạo tồn kho: dùng phiếu nhập kho.

### 3.6. Xuất Excel

Bấm **Export** để tải danh sách sản phẩm.

---

## 4. Kho hàng

Ai làm: nhân viên kho, quản lý, quản trị viên. Nhân viên bán hàng và người xem chỉ xem. Nơi làm: Menu › **Kho hàng**.

### 4.1. Màn hình kho

- Nút nhanh: **Nhập kho**, **Xuất kho**, **Kiểm kê**, **Chuyển kho**.
- Thẻ số liệu: **Mặt hàng đang tồn**, **Dưới ngưỡng tối thiểu**, **Sắp hết hạn (30 ngày)**. Bấm để xem chi tiết.
- Các thẻ: **Tồn kho**, **Phiếu nhập / xuất**, **Lô & HSD**, **Danh sách kho**.

Ở thẻ **Tồn kho**: tìm sản phẩm, lọc kho, đánh dấu **Chỉ hàng dưới ngưỡng**. Nhãn cảnh báo: **Hết hàng**, **Dưới ngưỡng**.

### 4.2. Nhập kho

1. Bấm **Nhập kho**.
2. Chọn **Loại phiếu** và **Kho nhập**.
3. Quét mã vạch hoặc gõ tìm (ít nhất 2 ký tự) để thêm sản phẩm.
4. Nhập số lượng, đơn giá. Nhập **Lô** và **HSD** nếu quản lý theo lô.
5. Ghi chú nếu cần.
6. Bấm **Xác nhận nhập kho** để cộng tồn ngay, hoặc **Lưu nháp** để xác nhận sau.

> **Lưu ý**: nhập kho ở đây **không** ghi công nợ nhà cung cấp và không gắn với đơn nhập. Hàng mua từ nhà cung cấp có đơn nhập thì nhận tại đơn nhập (mục 7.4), đừng làm cả hai kẻo tồn bị cộng hai lần.

### 4.3. Xuất kho

1. Bấm **Xuất kho**.
2. Chọn đúng **Loại phiếu**: ví dụ "Điều chỉnh giảm" cho hàng hỏng / mất, "Xuất kho trả nhà cung cấp" cho hàng trả.
3. Chọn **Kho xuất**, thêm sản phẩm, số lượng.
4. Bấm **Xác nhận xuất kho** hoặc **Lưu nháp**.

> **Lưu ý**
>
> - Loại phiếu chọn sẵn là "Xuất kho cho hóa đơn bán". Bán hàng qua POS và đơn website đã **tự trừ tồn**, không lập phiếu này cho chúng.
> - Không xuất vượt tồn. Phiếu xuất không chọn theo lô.
> - Xuất trả nhà cung cấp chỉ trừ tồn, **không** giảm công nợ nhà cung cấp.

### 4.4. Xem, xác nhận, huỷ phiếu

1. Vào thẻ **Phiếu nhập / xuất**. Lọc theo kho, loại, trạng thái.
2. Bấm biểu tượng xem để mở chi tiết.
3. Phiếu **Nháp**: bấm **Xác nhận phiếu** hoặc **Huỷ phiếu**.

Trạng thái: **Nháp** → **Đã xác nhận** hoặc **Đã huỷ**. Phiếu đã xác nhận **không huỷ được**; sai thì lập phiếu điều chỉnh ngược lại.

### 4.5. Chuyển kho

1. Bấm **Chuyển kho** › **Tạo phiếu chuyển kho**.
2. Bước 1 **Chọn kho**: **Kho nguồn (xuất)** và **Kho đích (nhập)**. Bấm **Tiếp tục**.
3. Bước 2 **Chọn sản phẩm**: quét hoặc tìm, nhập số lượng chuyển.
4. Bước 3 **Xác nhận**: kiểm lại, bấm **Xác nhận chuyển kho** hoặc **Lưu nháp**.

> **Lưu ý**: xác nhận sẽ trừ kho nguồn và cộng kho đích **cùng lúc**. Không có bước "đang vận chuyển" hay "kho đích nhận hàng". Nên bấm xác nhận khi hàng đã tới nơi. Cần ít nhất 2 kho đang hoạt động.

### 4.6. Kiểm kê

1. Bấm **Kiểm kê** › **Tạo phiếu kiểm kê**.
2. Chọn **Kho kiểm kê**, ghi chú, bấm **Tạo phiếu**. Phiếu tự lấy danh sách và tồn hệ thống lúc đó.
3. Bấm **Kiểm kê** ở dòng phiếu. Muốn đếm lại hết: bấm **Đếm lại từ 0**.
4. Quét mã vạch (mỗi lần quét cộng 1) hoặc gõ số vào cột **Tồn thực tế**. Ghi lý do nếu lệch.
5. Dùng bộ lọc **Chênh lệch**, **Chưa kiểm** để rà.
6. **Lưu nháp** để làm tiếp sau, hoặc **Xác nhận kiểm kê** để kết thúc.

> **Lưu ý**
>
> - Xác nhận sẽ **đặt tồn kho bằng đúng số thực tế** trên phiếu. Nếu vẫn bán trong lúc kiểm, số bán đó bị ghi đè. Hãy kiểm lúc **ngừng bán**, hoặc chốt phiếu thật nhanh.
> - Dòng chưa kiểm giữ số hệ thống lúc tạo phiếu; nếu đã bấm **Đếm lại từ 0** thì dòng chưa kiểm là 0.
> - Sản phẩm chưa từng có tồn ở kho sẽ không nằm trong phiếu.
> - **Xuất danh sách** tải danh sách kiểm kê. **Huỷ phiếu** bỏ phiếu chưa hoàn thành.

### 4.7. Lô và hạn sử dụng

Thẻ **Lô & HSD**: lọc **Tất cả lô còn hàng**, **Sắp hết hạn (30 ngày)**, **Đã hết hạn**.

> **Lưu ý**: bán tại POS, xuất kho và kiểm kê **không trừ số lượng theo từng lô**. Số lượng ở thẻ này là số đã nhập theo lô, dùng để nhắc hạn, không phải tồn chính xác của lô.

### 4.8. Danh sách kho

Thẻ **Danh sách kho**: **Thêm kho**, sửa, xoá. Kho còn tồn thì không xoá được. Việc tạo kho cho chi nhánh mới do quản trị viên làm cùng chi nhánh (xem Admin-Guide.md).

---

## 5. Khách hàng (CRM)

Ai làm: xem – quản lý, quản trị viên, nhân viên bán hàng, người xem; thêm / sửa / điểm / công nợ – quản lý và quản trị viên. Nơi làm: Menu › **Khách hàng**.

### 5.1. Tìm, thêm, sửa

1. Tìm bằng ô "Tìm theo tên, SĐT, email...". Lọc theo hạng ở **Tất cả xếp hạng**.
2. Thêm mới: bấm **Thêm khách hàng**, nhập **Họ tên \***, **SĐT \***, Email, bấm **Thêm khách hàng**.
3. Sửa: mở khách, bấm **Chỉnh sửa**, đổi tên, SĐT, email, ghi chú, bấm **Lưu**.
4. **Xuất Excel** để tải danh sách.

> **Lưu ý**: mỗi SĐT chỉ thuộc một khách. Giới tính, sinh nhật, nhóm và địa chỉ chỉ **hiển thị**, chưa sửa được trên màn hình. Chưa có nút gộp hai khách trùng.

### 5.2. Xem chi tiết khách

| Thẻ | Nội dung |
|-----|----------|
| **Thông tin** | Ghi chú, địa chỉ |
| **Lịch sử mua** | Hoá đơn và đơn hàng |
| **Điểm thưởng** | Tổng điểm, lịch sử cộng / trừ |
| **Công nợ** | Các khoản khách còn nợ |

### 5.3. Điều chỉnh điểm

1. Thẻ **Điểm thưởng** › **Điều chỉnh điểm**.
2. Chọn **Tích điểm (+)**, **Đổi điểm (-)** hoặc **Điều chỉnh thủ công**.
3. Nhập **Số điểm \*** và lý do, bấm **Xác nhận**.

Đổi quà bằng điểm: dùng **Đổi điểm (-)** rồi giao quà. Hệ thống không cho đổi quá số điểm đang có.

### 5.4. Ghi nợ và thu nợ

**Ghi nợ**: thẻ **Công nợ** › **Ghi nợ mới** › nhập **Số tiền nợ \***, **Hạn thanh toán**, ghi chú › **Ghi nhận**.

**Thu nợ**

1. Ở dòng nợ, bấm **Thanh toán**.
2. Nhập **Số tiền thanh toán \***, chọn **Quỹ nhận tiền**.
3. Bấm **Xác nhận**.

Kết quả: hệ thống tự lập phiếu thu "Thu nợ khách hàng". Không thu được quá số còn nợ. Không huỷ được lần thu đã ghi.

> **Lưu ý**: POS không bán nợ (phải thu đủ tiền). Bán nợ thì ghi khoản nợ bằng tay ở đây theo quy định của cửa hàng.

Trạng thái nợ: **Chờ thanh toán**, **Thanh toán 1 phần**, **Đã thanh toán**, **Quá hạn**.

---

## 6. Đơn hàng online

Ai làm: xử lý – nhân viên bán hàng, quản lý, quản trị viên; nhân viên kho và người xem chỉ xem. Nơi làm: Menu › **Đơn hàng**. Đơn đến từ website và các sàn đã kết nối. Chưa tạo đơn bằng tay trên màn hình này.

### 6.1. Tìm đơn

Dùng ô "Tìm theo mã đơn, tên/SĐT...", lọc **Tất cả kênh**, **Tất cả trạng thái**, **Tất cả thời gian**. **Xuất Excel** để tải. Đơn website có thể hiện nguồn, ví dụ "Website · Facebook".

### 6.2. Các bước trạng thái

| Trạng thái | Nút để sang bước sau | Trạng thái mới | Huỷ được? |
|------------|----------------------|----------------|:---:|
| **Chờ xác nhận** | **Xác nhận đơn** | Đã xác nhận | Có |
| **Đã xác nhận** | **Bắt đầu chuẩn bị** | Đang chuẩn bị | Có |
| **Đang chuẩn bị** | **Bàn giao vận chuyển** | Đang giao | Có |
| **Đang giao** | **Đã giao hàng** | Đã giao | Không |
| **Đã giao** | **Hoàn thành** | Hoàn thành | Không |
| **Hoàn thành**, **Đã huỷ**, **Hoàn trả** | – | – | Không |

Thanh toán: **Chưa TT**, **TT một phần**, **Đã TT**.

### 6.3. Xử lý một đơn

1. Mở đơn. Xem khách, sản phẩm, địa chỉ, phương thức thanh toán.
2. Gọi khách xác nhận nếu cần, bấm nút bước kế tiếp.
3. Giao xong, khách nhận đủ và đã thu tiền: bấm **Hoàn thành**.

| Thời điểm | Hệ thống làm gì |
|-----------|-----------------|
| Khách đặt đơn website | **Trừ tồn ngay**, giữ lượt mã giảm giá và suất khuyến mãi |
| Bấm **Hoàn thành** | Tạo hoá đơn doanh thu (không gồm phí giao hàng), tích điểm cho khách; đơn COD chuyển **Đã TT**. Doanh số và hoa hồng ghi cho **người bấm nút** |
| Bấm **Huỷ đơn** | Trả lại tồn kho, trả lại lượt mã và khuyến mãi |

> **Lưu ý**
>
> - Đơn chọn thanh toán online mà khách chưa trả thì **không** xác nhận hay hoàn thành được. Chờ khách trả hoặc huỷ. Quá hạn (mặc định 30 phút) đơn tự huỷ.
> - Chưa có ô nhập đơn vị vận chuyển và mã vận đơn, chưa kết nối GHN / GHTK. Ghi ở sổ riêng hoặc hệ thống của hãng.
> - Đơn từ sàn (Shopee, Lazada, TikTok Shop): phải xử lý trên trang của sàn. Trạng thái tự cập nhật về BizOne; BizOne **không** đẩy ngược trạng thái lên sàn.

### 6.4. Huỷ đơn

1. Bấm **Huỷ đơn**, nhập lý do (bắt buộc).
2. Bấm **Huỷ đơn** trong hộp thoại.

Đơn đã thanh toán online bị huỷ sẽ ghi "cần hoàn tiền". Tiền **không** tự hoàn: báo quản trị viên hoàn qua Payment Hub.

### 6.5. Hoàn trả

1. Đơn **Đã giao** hoặc **Hoàn thành**: bấm **Hoàn trả**.
2. Nhập lý do, bấm **Xác nhận hoàn trả**.

> **Lưu ý quan trọng**: thao tác này chỉ **ghi nhận phiếu hoàn trả toàn bộ** vào lịch sử. Nó **không** đổi trạng thái đơn, **không** cộng lại tồn, **không** giảm doanh thu, không thu hồi điểm và không hoàn tiền. Sau khi ghi nhận phải làm thêm: nhập kho hàng trả bằng phiếu "Nhập kho hàng trả lại" (mục 4.2), trừ điểm bằng tay (mục 5.3), hoàn tiền cho khách và báo kế toán. Chỉ bấm **một lần** cho mỗi đơn; hệ thống không chặn bấm lại.

---

## 7. Nhà cung cấp và đơn nhập hàng

Ai làm: quản lý, quản trị viên. Nhân viên kho chỉ xem. Nơi làm: Menu › **Nhà cung cấp**, gồm các thẻ **Nhà cung cấp**, **Đơn nhập hàng**, **So sánh giá nhập**.

### 7.1. Thêm và sửa nhà cung cấp

1. Bấm **Thêm nhà cung cấp**.
2. Nhập **Tên nhà cung cấp \***. Bỏ trống **Mã NCC** để tự sinh.
3. Nhập **Điều khoản thanh toán**, ví dụ "30 ngày". Số ngày dùng để tính hạn nợ.
4. Bấm **Thêm nhà cung cấp**.

Ngừng hợp tác: mở nhà cung cấp, bấm **Sửa**, bỏ chọn **Đang hợp tác**. Nhà cung cấp đã có đơn hoặc thanh toán thì không xoá được.

### 7.2. Tạo đơn nhập

1. Vào thẻ **Đơn nhập hàng** › **Tạo đơn nhập**.
2. Chọn **Nhà cung cấp \*** và **Kho nhận hàng \***.
3. Tìm và thêm sản phẩm. Nhập số lượng (số nguyên), đơn giá nhập, chiết khấu. Màn hình nhắc giá lần trước của nhà cung cấp này.
4. Nhập chiết khấu đơn, thuế / phí nếu có.
5. Bấm **Tạo đơn nhập**.

### 7.3. Trạng thái đơn nhập

| Trạng thái | Nghĩa | Sửa | Huỷ |
|------------|-------|:---:|-----|
| **Chờ nhập** | Chưa nhận hàng | Có | **Huỷ đơn** |
| **Đã nhập 1 phần** | Còn hàng chưa nhận | Không | **Huỷ phần còn lại** |
| **Đã nhập** | Nhận đủ | Không | Không |
| **Đã huỷ** | Đã huỷ hoặc huỷ phần còn lại | Không | Không |

### 7.4. Nhận hàng

1. Mở đơn, bấm **Nhận hàng**.
2. Kiểm số lượng ở cột **Nhận**. Nhập **Số lô**, **Hạn sử dụng** nếu có.
3. Kiểm **Hạn thanh toán công nợ** (trống = theo điều khoản).
4. Bấm **Xác nhận nhập kho**.

Kết quả: tồn kho tăng, phiếu nhập kho tự tạo, công nợ phải trả tăng theo giá trị đã nhận. Có thể nhận nhiều lần. Không nhận vượt số đã đặt.

> **Lưu ý**: huỷ phần còn lại **giữ nguyên** hàng đã nhận và công nợ của phần đó. Nhận hàng không đổi giá vốn sản phẩm. Chưa có trả hàng nhà cung cấp kèm giảm công nợ.

### 7.5. Thanh toán nhà cung cấp

1. Mở đơn hoặc nhà cung cấp, bấm **Thanh toán** (hoặc **Trả** ở từng dòng nợ).
2. Nhập **Số tiền (₫) \***, **Ngày thanh toán**, **Hình thức**, số chứng từ.
3. Chọn **Chi từ quỹ**.
4. Bấm **Ghi nhận thanh toán**.

Kết quả: tự lập phiếu chi "Tiền nhập hàng". Thanh toán ở trang nhà cung cấp sẽ trừ các khoản nợ cũ nhất trước. Quỹ không đủ tiền thì cả thao tác bị từ chối. Chưa có chức năng huỷ thanh toán.

### 7.6. Theo dõi và so sánh giá

- Trang nhà cung cấp có các thẻ **Đơn nhập**, **Công nợ & thanh toán**, **Lịch sử giao dịch**, **Giá nhập**.
- Danh sách lọc **Còn nợ**, **Có nợ quá hạn**.
- Thẻ **So sánh giá nhập**: chọn **Sản phẩm có ≥ 2 nhà cung cấp** để xem nơi **Rẻ nhất** và mức chênh.

---

## 8. Nhân viên, ca làm việc, chấm công, hoa hồng

Nơi làm: Menu › **Nhân viên**. Tạo tài khoản và phân quyền: xem Admin-Guide.md.

### 8.1. Chấm công (mọi nhân viên)

1. Vào **Nhân viên** › thẻ **Chấm công**.
2. Bắt đầu làm: bấm **Check-in**. Kết thúc: bấm **Check-out**.

| Trạng thái | Nghĩa |
|------------|-------|
| **Đúng giờ** | Trong mức cho phép (mặc định 5 phút) |
| **Đi trễ**, **Về sớm**, **Trễ + về sớm** | Lệch quá mức cho phép so với ca được phân |
| **Vắng** | Có ca, hết ca mà không check-in |
| **Có ca** | Chưa tới hoặc chưa hết giờ ca |
| **Nghỉ** | Không có ca |

> **Lưu ý**: mỗi ngày chấm một lần vào, một lần ra; nhiều ca trong ngày gộp thành một khoảng. Không sửa được giờ đã chấm. Chấm công không gắn với mở / khóa ca POS. Chưa có đơn nghỉ phép.

### 8.2. Xem bảng chấm công

- Nhân viên: xem dòng của mình theo tuần hoặc tháng, bấm **Chi tiết**.
- Quản lý: xem mọi nhân viên thuộc chi nhánh của mình. Mỗi lần xem tối đa 62 ngày.

### 8.3. Ca làm việc (quản lý)

1. Thẻ **Ca làm việc** › **+ Tạo ca**: nhập **Tên ca \***, **Bắt đầu**, **Kết thúc** (kết thúc sớm hơn bắt đầu = ca qua đêm), bấm **Lưu**.
2. Phân ca: bấm dấu + ở ô nhân viên × ngày. Chọn ca, ngày, nhân viên, bấm **Phân … lượt**.
3. Bỏ phân ca: bấm dấu × trên ca.

Ca đã phân thì không xoá được: sửa ca và bỏ chọn **Đang sử dụng**. Nhân viên được nhắc trước giờ vào ca (mặc định 30 phút) qua chuông. Nhân viên bán hàng và kho **không** mở được lịch tuần; họ xem ca hôm nay ở thẻ **Chấm công**.

### 8.4. Hoa hồng (quản trị viên)

1. Thẻ **Hoa hồng** › **+ Thêm quy tắc**: chọn cách tính **% doanh số**, **% lợi nhuận** hoặc **Cố định / sản phẩm**; chọn phạm vi; đặt **Doanh số tháng tối thiểu (₫)** nếu cần.
2. Ở **Hoa hồng theo tháng**, chọn tháng, xem số chờ trả. Bấm **Tính lại** khi cần.
3. Sau khi trả tiền cho nhân viên, bấm **Thanh toán**.

Hoa hồng tự tính sau mỗi hoá đơn, tự giảm khi khách trả hàng. Dòng **Đã trả** không đổi nữa. Bấm **Thanh toán** chỉ đánh dấu đã trả, **không** tự lập phiếu chi.

> **Lưu ý**: quản lý chỉ xem được quy tắc; phần số liệu báo "Required permission: staff:manage_commission". Nhân viên chưa tự xem được hoa hồng của mình.

---

## 9. Marketing và khuyến mãi

Ai làm: quản lý, quản trị viên. Nơi làm: Menu › **Marketing**.

### 9.1. Mã giảm giá

1. Thẻ **Mã giảm giá** › **Tạo mã giảm giá**.
2. Nhập **Mã \***, **Tên chương trình \***, **Loại giảm** (**Phần trăm (%)**, **Số tiền cố định (₫)**, **Miễn phí vận chuyển**), mức giảm, **Giảm tối đa (₫)**, **Đơn tối thiểu (₫)**.
3. Đặt giới hạn: **Tổng lượt dùng**, **Lượt / khách**, **Bắt đầu**, **Kết thúc**.
4. Chọn kênh **Tại quầy (POS)** / **Đơn online** (bỏ trống = mọi kênh), hạng khách, danh mục.
5. Đánh dấu "Tự áp dụng tại POS khi thu ngân không nhập mã" nếu muốn.
6. Bấm **Tạo mã**.

Trạng thái: **Đang áp dụng**, **Sắp diễn ra**, **Hết hạn**, **Hết lượt**, **Tạm ngừng**. Mã đã dùng không xoá được, bấm **Tạm ngừng**. Mã miễn phí vận chuyển chỉ dùng cho đơn website.

### 9.2. Voucher

1. Ở mã giảm giá, bấm **Phát voucher**.
2. Chọn hạng khách hoặc nhập số voucher không gắn khách, tiền tố, hạn.
3. Bấm **Phát hành** (tối đa 2.000 voucher / lần).
4. Theo dõi ở thẻ **Voucher**. Bấm **Huỷ** để huỷ voucher **Còn hiệu lực**.

Mỗi voucher dùng một lần. Voucher gắn khách chỉ khách đó dùng được, nên thu ngân phải chọn khách trước. Hệ thống **không** tự gửi voucher cho khách.

### 9.3. Flash sale

1. Thẻ **Flash sale** › **Tạo flash sale**.
2. Nhập tên, **Bắt đầu \***, **Kết thúc \***.
3. Thêm sản phẩm, **Giá flash** (thấp hơn giá bán), **Tổng suất**, **Suất / khách** (0 = không giới hạn).
4. Bấm **Tạo flash sale**.

Giá tự áp dụng đúng giờ và tự về giá thường khi hết giờ hoặc hết suất. Chỉ sửa được khi **Sắp diễn ra**. Đang chạy: **Kết thúc ngay** hoặc **Huỷ**. Một sản phẩm không nằm trong hai flash sale trùng giờ.

### 9.4. Mua X tặng Y và combo

Thẻ **Mua X tặng Y & Combo**.

- **Tạo chương trình**: chọn "Khách mua", số lượng mua, "Được tặng / giảm", số lượng tặng, **Giảm (%)** (100 = tặng), thời gian. Tặng một sản phẩm: POS tự thêm quà. Tặng theo danh mục: POS giảm cho món rẻ nhất đã có trong giỏ.
- **Tạo combo**: thêm sản phẩm, **Giá combo (₫) \*** (thấp hơn tổng giá lẻ), **Số bộ tối đa**.

Chương trình đã áp dụng thì chỉ **Tạm ngừng**, không xoá.

### 9.5. Chiến dịch SMS / Email

1. Thẻ **Chiến dịch SMS/Email** › **Tạo chiến dịch**.
2. Nhập tên, chọn **Kênh**, soạn nội dung (chèn biến tên khách, điểm…).
3. Chọn đối tượng: hạng, nhóm, chi tiêu tối thiểu, tháng sinh. Xem số khách nhận (tối đa 5.000).
4. Bấm **Lưu nháp**, hoặc chọn giờ rồi **Lưu & hẹn gửi**.
5. Gửi ngay: ở danh sách bấm biểu tượng **Gửi ngay**. Đang gửi có thể **Huỷ gửi** (tin đã gửi không thu hồi được).

> **Lưu ý**
>
> - Chỉ gửi thật khi quản trị viên đã cấu hình máy chủ email / nhà cung cấp SMS. Chưa cấu hình thì tin chỉ được ghi lại.
> - Chưa có ghi nhận khách đồng ý / từ chối quảng cáo, chưa có liên kết huỷ đăng ký, chưa giới hạn giờ gửi. Chỉ gửi cho khách đã đồng ý, đúng quy định.
> - Chưa hỗ trợ Zalo.
> - Nhóm khách và sinh nhật chưa nhập được trên màn hình khách hàng, nên lọc theo hai mục này thường ra ít hoặc không có khách.

### 9.6. Hiệu quả

Thẻ **Hiệu quả**: chọn khoảng ngày để xem số hoá đơn, tiền giảm và doanh thu đi kèm từng chương trình.

---

## 10. Kế toán và tài chính

Ai làm: quản lý, quản trị viên. Nơi làm: Menu › **Kế toán**.

| Thẻ | Dùng để |
|-----|---------|
| **Tổng quan** | Doanh thu, chi phí, lợi nhuận, số dư quỹ, công nợ |
| **Sổ thu chi** | Phiếu thu, phiếu chi |
| **Quỹ & sổ quỹ** | Quỹ tiền, chuyển quỹ, kiểm quỹ, nộp tiền ca |
| **Công nợ** | Phải thu khách, phải trả nhà cung cấp |
| **Lời lỗ & dòng tiền** | Báo cáo tài chính |
| **Đối soát** | So hoá đơn với tiền thu |
| **Danh mục thu chi** | Danh mục cho phiếu |

### 10.1. Lập phiếu thu / chi

1. Thẻ **Sổ thu chi** › **Lập phiếu thu** hoặc **Lập phiếu chi**.
2. Chọn **Danh mục \***, nhập **Số tiền \***, **Ngày chứng từ** (không được ở tương lai).
3. Chọn quỹ. "Không qua quỹ (chỉ ghi sổ)" thì số dư quỹ không đổi.
4. Nhập người nộp / nhận, diễn giải. Bấm **Lập phiếu**.

### 10.2. Sửa, huỷ phiếu

Mở phiếu, bấm **Sửa phiếu** hoặc **Huỷ phiếu** (bắt buộc ghi lý do, rồi **Xác nhận huỷ phiếu**). Số dư quỹ được đảo lại, phiếu huỷ vẫn lưu. Phiếu có nhãn **Tự động** (trả nhà cung cấp, khách trả nợ) không sửa / huỷ được. **Xuất CSV** để tải sổ.

### 10.3. Quỹ

- **Thêm quỹ**: **Tên quỹ \***, **Loại quỹ** (**Tiền mặt** / **Tài khoản ngân hàng**), chi nhánh, **Số dư đầu kỳ**. Quỹ chung toàn cửa hàng chỉ quản trị viên tạo được.
- **Chuyển quỹ**: chọn **Từ quỹ**, **Sang quỹ**, **Số tiền**, bấm **Chuyển**.
- **Kiểm quỹ**: nhập số đếm được hoặc số theo sao kê và **Lý do \***, bấm **Ghi điều chỉnh**.
- Không chi quá số dư quỹ. Chỉ ngừng dùng quỹ khi số dư bằng 0.
- Chọn một quỹ để xem sổ quỹ: tồn đầu kỳ, từng biến động, tồn cuối kỳ. **Xuất CSV** để tải.

### 10.4. Nộp tiền ca

1. Thẻ **Quỹ & sổ quỹ**, phần **Tiền ca POS (14 ngày gần nhất)**.
2. Ở ca đã khóa, bấm **Nộp vào quỹ**.
3. Chọn **Quỹ nhận**, kiểm **Số tiền nộp** (giảm bớt nếu để lại tiền lẻ trong két), bấm **Nộp vào quỹ**.

Mỗi ca nộp một lần. Tiền chuyển khoản / thẻ / QR **không** tự vào quỹ ngân hàng: ghi bằng phiếu thu danh mục "Doanh thu bán hàng" khi đối chiếu sao kê.

### 10.5. Công nợ

Chọn **Phải thu (khách hàng)** hoặc **Phải trả (nhà cung cấp)**. Xem tuổi nợ: **Chưa đến hạn**, **Quá hạn 1–30 ngày**, **31–60 ngày**, **61–90 ngày**, **Trên 90 ngày**. Bấm **Thu nợ** hoặc **Thanh toán** để tới trang ghi nhận.

### 10.6. Lời lỗ và dòng tiền

- **Lời lỗ** = doanh thu thuần − giá vốn + thu khác − chi phí. Các danh mục "Doanh thu bán hàng", "Thu nợ khách hàng", "Tiền nhập hàng" không tính vào lời lỗ để tránh tính hai lần.
- **Dòng tiền**: tiền thực vào / ra và số dư quỹ đầu – cuối kỳ.

Hai báo cáo này chưa xuất được PDF / Excel.

### 10.7. Đối soát

Bảng **Cần kiểm tra** liệt kê: **Thu thiếu**, **Thu thừa**, **Thẻ/QR chưa xác nhận**, **Lệch Payment Hub**, **Tiền về chưa gắn HĐ**, **Chênh lệch tiền ca**, **Chưa nộp quỹ**. Đánh dấu **Chỉ hoá đơn lệch** để rút gọn. Thẻ / QR nhập tay và chuyển khoản luôn ở "chưa xác nhận"; kế toán tự đối chiếu sao kê, chưa có nút đánh dấu đã đối soát. Nên xem khoảng ngày ngắn cho nhanh.

### 10.8. Danh mục thu chi

**Thêm danh mục** (có thể là danh mục con), **Sửa**, **Ngừng**, **Xoá**. Danh mục hệ thống không xoá được. Danh mục đã có phiếu thì chỉ **Ngừng**.

---

## 11. Dashboard và báo cáo

Ai làm: quản trị viên, quản lý, người xem.

### 11.1. Dashboard

Menu › **Dashboard**. Xem **Doanh thu hôm nay**, **Hóa đơn hôm nay**, **Khách hàng mới**, **Cảnh báo tồn kho**, **Doanh thu 7 ngày** (bấm vào cột để xem chi tiết ngày), **Phương thức thanh toán**, **Top sản phẩm bán chạy**, **Đơn hàng chờ xử lý**, **Cảnh báo tồn kho thấp**. Số liệu tự cập nhật mỗi 20 giây, hoặc bấm **Làm mới**. Số liệu theo chi nhánh đang chọn.

### 11.2. Báo cáo

Menu › **Báo cáo**.

| Thẻ | Trả lời câu hỏi |
|-----|-----------------|
| **Doanh thu** | Bán được bao nhiêu, theo ngày, phương thức, danh mục |
| **Lợi nhuận** | Lãi gộp bao nhiêu, sản phẩm nào lãi nhiều / ít |
| **Hàng bán chạy/chậm** | Mặt hàng nào chạy, mặt hàng nào tồn lâu |
| **Nhân viên** | Ai bán được bao nhiêu |
| **Chi nhánh** | So sánh các chi nhánh |
| **Khuyến mãi** | Trước / trong / sau khuyến mãi |
| **Tồn kho** | Giá trị tồn, hàng sắp hết, lô sắp hết hạn |

1. Chọn thẻ, khoảng thời gian (**Hôm nay** … **Tuỳ chọn**), bộ lọc.
2. Chọn so sánh: **So với kỳ trước**, **So với cùng kỳ năm trước** hoặc **Không so sánh**.

Quy tắc số liệu: không tính hoá đơn đã huỷ; hàng trả trừ vào **ngày của hoá đơn gốc**; đơn online tính vào ngày bấm **Hoàn thành** (dòng chữ cuối trang ghi "doanh số từ hoá đơn POS" nhưng đã gồm đơn online hoàn thành); thiếu giá vốn thì có cảnh báo.

### 11.3. Xuất và gửi báo cáo

- **Xuất PDF** / **Xuất Excel**: chờ vài giây, tệp tự tải. Thẻ **Chi nhánh** chưa xuất được.
- **Gửi email**: nhập tối đa 5 địa chỉ. Chỉ gửi được tới email của nhân viên đang làm việc.
- Gửi định kỳ tự động: quản trị viên cấu hình (xem Admin-Guide.md).

---

## 12. Thông báo

### 12.1. Xem thông báo

Chuông › **Xem tất cả**. Lọc **Tất cả** / **Chưa đọc** / theo loại. **Đánh dấu tất cả đã đọc**. Tin lưu 30 ngày.

| Loại | Ai nhận |
|------|---------|
| Đơn hàng mới (online) | Người xem được đơn hàng |
| Cảnh báo tồn kho thấp (tối đa 1 lần / ngày / sản phẩm / kho) | Người xem được kho |
| Kiểm kê chênh lệch | Người làm kho |
| Công nợ khách hàng quá hạn | Quản lý, quản trị viên |
| Công nợ NCC sắp đến hạn / quá hạn | Quản lý, quản trị viên |
| Nhắc lịch giao đơn đặt trước | Người dùng POS |
| Nhắc ca làm việc | Riêng nhân viên có ca |
| Báo cáo định kỳ | Qua email, nếu được cấu hình |
| Chiến dịch marketing đã gửi xong | Quản lý, quản trị viên |
| Đồng bộ kênh bán lỗi | Quản trị viên |

Chỉ nhận tin của chi nhánh mình được gán.

### 12.2. Tuỳ chọn của tôi

1. Vào **Thông báo** › thẻ **Tuỳ chọn của tôi**.
2. Bật / tắt cột **Chuông** và **Thông báo đẩy** cho từng loại.
3. Bấm **Lưu tuỳ chọn**.

### 12.3. Thông báo đẩy (Web Push)

Nhận tin cả khi không mở BizOne.

1. Ở **Tuỳ chọn của tôi**, bấm **Bật trên thiết bị này**.
2. Trình duyệt hỏi quyền: chọn Cho phép.
3. Tắt: bấm **Tắt**.

Bật riêng cho từng thiết bị. iPhone phải cài ứng dụng ra màn hình chính trước (mục 13.2). Nếu máy chủ chưa cấu hình, trang báo thông báo đẩy đang tắt: hỏi quản trị viên. Các thẻ **Cấu hình gửi**, **Mẫu thông báo**, **Lịch sử gửi** dành cho quản trị: xem Admin-Guide.md.

---

## 13. Ứng dụng điện thoại cho chủ cửa hàng

Ai dùng: chủ cửa hàng (quản trị viên), quản lý. Người xem cũng xem được. Đây là trang web cài ra màn hình chính, không tải từ App Store / Google Play.

### 13.1. Mở

Mở BizOne trên điện thoại, bấm **Mở menu** › **Giao diện điện thoại**. Hoặc thêm `/mobile` vào sau địa chỉ BizOne.

### 13.2. Cài lên màn hình chính

**Android (Chrome)**

1. Mở trang **Tổng quan**.
2. Ở khung **Cài BizOne lên màn hình chính**, bấm **Cài đặt ứng dụng**.
3. Xác nhận.

**iPhone (Safari)**

1. Mở bằng Safari.
2. Bấm biểu tượng Chia sẻ.
3. Chọn **Thêm vào MH chính**.
4. Mở BizOne từ biểu tượng mới, đăng nhập, rồi bật thông báo đẩy (cần iOS 16.4 trở lên).

Bấm **Để sau** thì khung cài đặt ẩn 7 ngày.

### 13.3. Bốn màn hình

| Thẻ dưới | Nội dung |
|----------|----------|
| **Tổng quan** | Doanh thu hôm nay so với hôm qua, hoá đơn, khách mới, hàng sắp hết, doanh thu 7 ngày, đơn chờ, thanh toán, cảnh báo tồn. Tự cập nhật mỗi 30 giây |
| **Đơn hàng** | Tìm, lọc trạng thái, **Tải thêm**, xem chi tiết, **Gọi khách** |
| **Báo cáo** | **Hôm nay**, **7 ngày**, **30 ngày**, **Tháng này**: doanh thu thuần, lợi nhuận gộp, sản phẩm bán chạy, phương thức thanh toán |
| **Thông báo** | Danh sách tin, **Đọc tất cả**, **Bật thông báo đẩy** |

> **Lưu ý**: trên điện thoại chỉ **xem**. Muốn xử lý đơn, bấm **Xử lý đơn trên bản đầy đủ**. Nút màn hình máy tính ở góc trên (**Mở bản đầy đủ**) đưa về giao diện đầy đủ.

### 13.4. Xem khi mất mạng

- Khi mất mạng, có dải "Đang ngoại tuyến — hiển thị dữ liệu đã lưu".
- Chỉ xem được màn hình đã mở trước đó; số liệu lưu tối đa 7 ngày và có ghi giờ lưu.
- Trang chưa lưu hiện "Không có kết nối mạng": bấm **Thử lại** hoặc **Xem tổng quan đã lưu**.
- Đổi mạng trở lại, số liệu tự cập nhật.

---

## 14. Website và trang thanh toán (dành cho khách mua)

### 14.1. Xem và chọn hàng

1. Mở website cửa hàng. Tìm ở ô "Tìm sản phẩm…" hoặc chọn danh mục.
2. Sắp xếp: **Mới nhất**, **Giá thấp → cao**, **Giá cao → thấp**, **Tên A–Z**, rồi bấm **Lọc**.
3. Mở sản phẩm, chọn **Phân loại** (nếu có), **Số lượng**, bấm **Thêm vào giỏ**.

### 14.2. Giỏ hàng và đặt hàng

1. Bấm biểu tượng giỏ. Sửa số lượng rồi bấm **Cập nhật**, hoặc **Xoá**.
2. Nhập **Mã giảm giá**, bấm **Áp dụng**.
3. Bấm **Đặt hàng**.
4. Điền **Họ tên người nhận**, **Số điện thoại**, **Địa chỉ giao hàng**; email và ghi chú nếu muốn.
5. Chọn thanh toán: "Thanh toán khi nhận hàng (COD)" hoặc "Thanh toán online (VNPay / MoMo / ZaloPay / QR)". Cửa hàng có thể chỉ mở một cách.
6. Bấm **Đặt hàng**.

Không cần tài khoản. Đăng nhập thì được giảm theo hạng thành viên. Điểm được cộng khi đơn hoàn thành; website chưa cho dùng điểm để trừ tiền. Phí giao hàng cố định, có thể miễn phí từ một mức giá trị đơn.

### 14.3. Trang thanh toán online

1. Trang "Chọn phương thức thanh toán" hiện mã giao dịch và số tiền. Danh sách chỉ gồm cách đang dùng được.
2. Chọn một cách, ví dụ **VNPay QR**, **Ví MoMo**, **Ví ZaloPay**, **Chuyển khoản VietQR (NAPAS 247)**.
3. VNPay / MoMo / ZaloPay: chuyển sang trang của đối tác, trả xong tự quay về đơn hàng.
4. VietQR: quét mã bằng ứng dụng ngân hàng, **giữ nguyên số tiền và nội dung**.

| Trang báo | Nghĩa và việc cần làm |
|-----------|----------------------|
| "Thanh toán thành công" | Xong |
| "Đang xử lý thanh toán" | Chờ vài phút rồi xem lại đơn, đừng trả lần nữa |
| "Thanh toán không thành công" | Bấm **Thanh toán lại**, hoặc mở đơn và thử lại |
| "Giao dịch đã hết hạn" | Mở đơn xem trạng thái; đơn quá hạn sẽ tự huỷ, cần đặt lại |
| "Chưa thể thanh toán" | Chưa có cách nào dùng được. Quay lại sau hoặc chọn COD |
| "… tạm thời không khả dụng…" | Chọn cách khác |

> **Lưu ý**: chuyển khoản **VietQR chưa được xác nhận tự động**. Dù trang ghi "Trang tự cập nhật khi thanh toán được xác nhận", sau khi chuyển khoản hãy gọi ngay cửa hàng và gửi biên lai, vì đơn có thể tự huỷ khi quá hạn.

### 14.4. Theo dõi và huỷ đơn

- Đã đăng nhập: vào **Tài khoản** › **Đơn hàng của tôi**.
- Chưa đăng nhập: bấm **Tra cứu đơn hàng** ở cuối trang, nhập mã đơn (WEB-…) và SĐT đặt hàng, bấm **Tra cứu**.
- Đơn chưa trả tiền online: bấm **Thanh toán ngay** trước hạn.
- Huỷ: bấm **Huỷ đơn hàng**. Chỉ huỷ được khi đơn còn **Chờ xác nhận** và chưa thanh toán online. Trường hợp khác gọi hotline.

### 14.5. Tài khoản thành viên

1. Bấm biểu tượng người › **Đăng ký**.
2. Nhập số điện thoại, bấm **Gửi mã xác nhận**.
3. Nhập mã 6 số trong SMS (hiệu lực 10 phút), họ tên, mật khẩu (tối thiểu 8 ký tự).
4. Bấm **Hoàn tất đăng ký**.

Trang **Tài khoản**: **Hạng thành viên**, **Điểm tích luỹ**, **Tổng chi tiêu**, **Lịch sử điểm**. SĐT đã mua tại cửa hàng thì dùng chung điểm và hạng.

> **Lưu ý**: mỗi SĐT gửi tối đa 3 mã trong 10 phút; sai mã 5 lần phải gửi lại. Sai mật khẩu 5 lần thì khoá 15 phút. Website **chưa có** quên mật khẩu / đổi mật khẩu: liên hệ cửa hàng.

### 14.6. Màn hình khách tại quầy

Khách thấy tên cửa hàng, danh sách hàng, quà tặng, **Tạm tính**, **Giảm giá**, **THÀNH TIỀN**. Khi thu ngân chọn chuyển khoản / QR, màn hình hiện "Quét QR để thanh toán". Trả xong hiện "Cảm ơn quý khách!", tiền thừa và điểm cộng trong vài giây.

---

## 15. Quy trình trong ngày

### 15.1. Nhân viên bán hàng

1. Đăng nhập, **Chấm công** › **Check-in**.
2. **POS Bán hàng** › **Mở ca**, đếm tiền đầu ca.
3. Kiểm máy in, ghép màn hình khách.
4. Bán hàng; tiền chuyển khoản phải thấy tiền về mới xác nhận.
5. Xem **Đặt trước** › **Danh sách đơn đặt** để giao đơn hẹn hôm nay.
6. Cuối ca: xử lý hết **Đơn chờ**, **Khóa ca**, ghi lý do chênh lệch, bàn giao tiền.
7. **Check-out**, **Đăng xuất**.

### 15.2. Nhân viên kho

1. **Check-in**. Vào **Kho hàng**, xem **Dưới ngưỡng tối thiểu** và **Sắp hết hạn**.
2. Báo quản lý hàng cần nhập. Nhờ quản lý nhận hàng theo đơn nhập.
3. Lập phiếu nhập / xuất / chuyển; xử lý phiếu **Nháp** còn tồn đọng.
4. Kiểm kê theo lịch, ngoài giờ bán.
5. **Check-out**.

### 15.3. Quản lý

1. Xem **Dashboard**, chuông thông báo.
2. Xử lý đơn **Chờ xác nhận**.
3. Nhận hàng đơn nhập, trả nợ nhà cung cấp đến hạn.
4. Xem **Chấm công**, xếp ca tuần tới.
5. Cuối ngày: **Nộp vào quỹ** tiền ca, lập phiếu chi, xem **Đối soát**.
6. Cuối tuần / tháng: xem **Báo cáo**, **Lời lỗ & dòng tiền**, công nợ quá hạn.

### 15.4. Chủ cửa hàng

1. Mở ứng dụng: xem **Tổng quan**, **Thông báo**.
2. Xem **Báo cáo** 7 ngày, so với kỳ trước.
3. Kiểm chênh lệch tiền ca ở **Kế toán** › **Đối soát** (bản đầy đủ).
4. Đầu tháng: xem lời lỗ, trả hoa hồng.

---

## 16. Câu hỏi thường gặp và xử lý lỗi

### 16.1. Thông báo lỗi thường gặp

| Màn hình báo | Nguyên nhân | Cách xử lý |
|--------------|-------------|------------|
| "Required permission: …" | Không có quyền với màn hình / thao tác này | Dùng mục khác, hoặc nhờ quản trị viên cấp quyền |
| "Tên đăng nhập hoặc mật khẩu không đúng." | Sai hoặc đang bị khoá 15 phút | Chờ 15 phút, kiểm phím Caps Lock và bộ gõ tiếng Việt |
| "Tài khoản chưa được gán cửa hàng…" | Tài khoản thiếu thông tin cửa hàng | Báo quản trị viên |
| "Tài khoản nhân viên đã bị vô hiệu hoá" | Đã nghỉ việc / bị khoá | Báo quản trị viên |
| "Phiên đăng nhập không hợp lệ hoặc đã quá hạn — vui lòng thử lại." | Để trang đăng nhập quá lâu | Bấm **Đăng nhập lại** |
| "Missing or invalid token" | Phiên hết hạn | Tải lại trang, đăng nhập lại |
| "Rate limit exceeded", "Too many requests" | Thao tác quá nhanh | Chờ 1 phút |
| "Không có quyền truy cập chi nhánh #…" | Dữ liệu của chi nhánh khác | Chọn đúng chi nhánh ở thanh trên |
| "Chỉ quản trị viên được thao tác dữ liệu chung mọi chi nhánh" | Bản ghi dùng chung | Nhờ quản trị viên |
| "Bạn đang có ca #… chưa khóa" | Còn ca cũ | Vào ca đó và khóa |
| "Ca đã khóa — mở ca mới để bán hàng" | Ca bị khóa ở máy khác | Mở ca mới |
| "\"…\" chỉ còn … trong kho, không đủ bán …" | Hết hàng | Giảm số lượng, kiểm kho, nhập thêm |
| "Chi nhánh chưa có kho hoạt động để trừ tồn" | Chi nhánh chưa có kho | Báo quản trị viên |
| "Không tìm thấy sản phẩm \"…\"" | Mã vạch chưa khai hoặc hàng ngừng bán | Tìm theo tên; báo quản lý khai mã vạch |
| "Còn thiếu …" | Chưa đủ tiền | Nhập thêm |
| "… không được vượt số còn lại" | Nhập dư ở phương thức không phải tiền mặt | Sửa số tiền |
| "Yêu cầu này đang được xử lý, vui lòng đợi" | Bấm hai lần | Chờ, **không** lập hoá đơn mới |
| "Cổng thanh toán thẻ hiện không khả dụng — chọn phương thức khác" | Cổng thẻ đang lỗi | Dùng **Máy POS thẻ riêng** hoặc cách khác |
| "Huỷ yêu cầu Payment Hub đang chờ trước" | Đang chờ một QR / thẻ | Bấm **Huỷ yêu cầu** |
| "Chọn khách hàng (F3) trước khi tạo đơn đặt trước" | Chưa chọn khách | Chọn khách rồi làm lại |
| "Tiền cọc chỉ nhận một phương thức thanh toán" | Dùng thanh toán kết hợp | Thu bằng một cách |
| "Cần mở ca trước khi đổi/trả…" | Chưa có ca mở | Mở ca |
| "Mã … đã hết hạn", "… đã hết lượt sử dụng", "… không áp dụng tại quầy" | Điều kiện mã | Giải thích cho khách hoặc dùng mã khác |
| "Voucher … dành cho khách hàng khác" | Sai chủ voucher | Chọn đúng khách |
| "Flash sale vừa hết suất — cập nhật lại giỏ hàng" | Hết suất | Kiểm lại giá trong giỏ rồi thanh toán |
| "Chưa kết nối máy in USB — ghép lại trong Cài đặt máy in" | Mất ghép máy in | **Máy in** › **Ghép máy in** |
| "Phiên ghép đã hết hạn — nhập mã PIN mới" | Màn hình khách hết hạn | Tạo mã mới |
| "SKU \"…\" đã tồn tại" | Trùng mã | Đặt mã khác |
| "Sản phẩm đã có giao dịch, không thể xoá…" | Đã phát sinh | Chuyển sang **Ngừng bán** |
| "SĐT … đã tồn tại" | Khách đã có | Tìm khách theo SĐT |
| "Phiếu đã xác nhận không thể huỷ" | Phiếu kho đã chốt | Lập phiếu điều chỉnh |
| "Đơn chọn thanh toán online nhưng khách chưa trả…" | Chưa thu tiền | Chờ hoặc huỷ đơn |
| "Đơn hàng vừa được cập nhật ở nơi khác, tải lại trang" | Người khác vừa sửa | Tải lại trang |
| "Quỹ … còn số dư … chuyển hết sang quỹ khác…" | Quỹ còn tiền | Chuyển quỹ trước khi ngừng |
| "Phiếu … sinh tự động … điều chỉnh ở nghiệp vụ gốc" | Phiếu tự động | Không sửa được ở sổ thu chi; hỏi quản trị viên |
| "Quá thời gian chờ — kiểm tra process worker…" | Dịch vụ nền xuất báo cáo không chạy | Báo quản trị viên |
| "Không đọc được tệp Excel" | Sai định dạng | Dùng tệp từ **Tải mẫu**, lưu dạng .xlsx |
| "Không có kết nối mạng" | Mất mạng trên điện thoại | Bấm **Thử lại** khi có mạng |

### 16.2. Câu hỏi thường gặp

**Đăng nhập xong trang trống?** Vai trò của bạn không xem được Dashboard. Bấm mục khác ở menu trái.

**Trang đứng ở "Đang tải..." sau khi tải lại nhiều lần?** Mở bằng thẻ trình duyệt mới hoặc vào lại từ menu trái.

**Mất mạng có bán được không?** Không. Trạng thái **Cục bộ** chỉ là mất kênh đồng bộ. Mất kết nối máy chủ thì ghi tay và nhập lại khi có mạng.

**Vì sao nút Tách hoá đơn bị mờ?** POS đang **Cục bộ**. Chờ **Trực tuyến**.

**Bán nhầm thì làm sao?** Chưa có nút huỷ hoá đơn. Dùng **Đổi/Trả**, trả toàn bộ.

**Khách trả QR rồi mà POS vẫn chờ?** Xem loại QR. VietQR không tự báo: kiểm tài khoản ngân hàng, bấm **Huỷ yêu cầu**, chọn **QR tài khoản cửa hàng** và xác nhận tay. MoMo / ZaloPay / VNPay: chờ thêm 1 phút, xem tổng kết ca có "đã nhận tiền nhưng chưa gắn hoá đơn" không.

**Doanh thu hôm qua thay đổi?** Có hàng trả lại của hoá đơn hôm qua.

**Lợi nhuận quá cao?** Có sản phẩm thiếu giá vốn. Bổ sung giá vốn.

**Đơn online chưa vào doanh thu?** Doanh thu chỉ tính khi bấm **Hoàn thành**.

**Không nhận thông báo đẩy?** Kiểm quyền thông báo của trình duyệt, đã bật trên đúng thiết bị, cột **Thông báo đẩy** đã bật. iPhone phải mở từ biểu tượng ngoài màn hình chính.

---

## 17. Những chức năng chưa có hoặc còn hạn chế

| Khu vực | Tình trạng hiện tại |
|---------|---------------------|
| Tìm kiếm chung trên thanh trên | Chưa hoạt động |
| Số cạnh **Kho hàng**, **Đơn hàng** ở menu | Số cố định, không phản ánh thực tế |
| POS | Chưa huỷ hoá đơn, chưa giảm giá tay, chưa dùng điểm, chưa tạo khách, chưa in lại hoá đơn cũ, chưa bán nợ |
| QR / VietQR | VietQR không tự xác nhận tiền về |
| Hoàn tiền | Không tự hoàn qua cổng thanh toán; làm thủ công |
| Sản phẩm | Chưa tải ảnh, chưa quản lý danh mục trên màn hình; sửa không lưu SKU, mã vạch, đơn vị, biến thể |
| Kho | Chuyển kho một bước; bán hàng không trừ theo lô |
| Khách hàng | Chưa sửa sinh nhật, giới tính, nhóm, địa chỉ; chưa gộp khách |
| Đơn hàng | Chưa tạo tay, chưa nhập vận đơn, chưa nối hãng vận chuyển; hoàn trả chỉ ghi nhận |
| Nhà cung cấp | Chưa trả hàng kèm giảm nợ; chưa huỷ thanh toán |
| Nhân viên | Chưa sửa chấm công, chưa nghỉ phép; nhân viên chưa xem hoa hồng của mình |
| Marketing | Chưa có Zalo, chưa quản lý đồng ý nhận quảng cáo |
| Kế toán | Chưa khoá sổ kỳ, chưa xuất PDF / Excel báo cáo lời lỗ |
| Website | Chưa quên / đổi mật khẩu, chưa dùng điểm, phí giao cố định |
| Sàn TMĐT (Shopee, Lazada, TikTok Shop, Facebook) | Cần quản trị viên kết nối; chưa nghiệm thu với sàn thật. Xem Admin-Guide.md |

---

## 18. Thuật ngữ

| Từ | Nghĩa |
|----|-------|
| POS | Màn hình bán hàng tại quầy |
| Ca (POS) | Khoảng thời gian một thu ngân giữ két, từ mở ca đến khóa ca. Khác **ca làm việc** dùng để xếp lịch, chấm công |
| Chi nhánh | Một cửa hàng / điểm bán. Mỗi chi nhánh có kho riêng |
| SKU | Mã riêng của sản phẩm do cửa hàng đặt |
| Biến thể / Phân loại | Các loại của một sản phẩm (màu, cỡ) |
| Giá vốn | Giá mua vào, dùng tính lợi nhuận |
| Tồn tối thiểu | Mức tồn mà từ đó hệ thống cảnh báo |
| Lô, HSD | Đợt hàng nhập và hạn sử dụng |
| Kiểm kê | Đếm hàng thực tế để sửa tồn |
| Đơn nhập (PO) | Đơn đặt hàng gửi nhà cung cấp |
| NCC | Nhà cung cấp |
| Công nợ | Tiền còn nợ: khách nợ cửa hàng hoặc cửa hàng nợ NCC |
| Hạng thành viên | Silver / Gold / VIP / Diamond theo tổng chi tiêu |
| Voucher | Mã riêng dùng một lần, sinh từ mã giảm giá |
| Flash sale | Giảm giá trong khung giờ, số suất giới hạn |
| Combo | Nhóm sản phẩm bán chung một giá |
| COD | Trả tiền khi nhận hàng |
| Payment Hub | Cổng thanh toán của hệ thống, nối VNPay, MoMo, ZaloPay, VietQR |
| VietQR | Mã QR chuyển khoản ngân hàng |
| Cấn trừ | Lấy giá trị hàng trả hoặc tiền cọc trừ vào số phải trả |
| Doanh thu thuần | Doanh thu sau chiết khấu và hàng trả |
| Lợi nhuận gộp | Doanh thu thuần trừ giá vốn |
| Sổ quỹ | Sổ ghi tiền vào / ra của một quỹ |
| Đối soát | So sánh hoá đơn với tiền thực nhận |
| Thông báo đẩy | Tin hiện trên máy dù không mở BizOne |
| Ứng dụng web (PWA) | Trang web cài ra màn hình chính như ứng dụng |
