# Kiến trúc Hoàng Yến

Next.js phục vụ UI và API trong một modular monolith. Route Handler gọi authentication, authorization và validation trước service. Service phối hợp transaction. Repository nhận hotelId đã xác thực. Domain Pricing Engine thuần TypeScript nhận snapshot và hai thời điểm.

```mermaid
flowchart TD
  UI[React room dashboard] --> API[Next.js Route Handler]
  API --> AUTH[Session and membership authorization]
  AUTH --> SERVICE[Check-in / checkout services]
  SERVICE --> PRICE[Pure pricing engine]
  SERVICE --> REPO[Tenant-scoped repository]
  REPO --> PG[(PostgreSQL)]
```

## Dữ liệu và tenant

User có danh tính dùng chung. HotelMembership có role OWNER hoặc RECEPTIONIST cùng permission theo cơ sở. Các quan hệ phòng, khách, lượt ở, invoice và payment dùng khóa ngoại ghép hotelId. Repository và API đều giới hạn tenant. Database role của ứng dụng có quyền đọc schema, nên gọi trực tiếp database cần được bảo vệ như quyền quản trị hệ thống.

## Transaction

Nhận phòng khóa hàng Room bằng FOR UPDATE rồi kiểm tra trạng thái. Chỉ mục partial unique Stay_one_active_room bảo vệ mọi đường ghi. Một transaction tạo Customer nếu cần, Stay, StayGuest, snapshot và audit.

Trả phòng khóa Stay, kiểm tra invoice cũ, khóa Room, tính giá bằng snapshot rồi tạo Invoice, InvoiceItem, Payment, cập nhật Stay/Room và ghi audit. Unique stayId của Invoice chống hóa đơn trùng. Gửi lặp cùng key và nội dung trả kết quả đã lưu. Key đổi nội dung nhận 409. Advisory transaction lock phối hợp nhiều process theo key. Thu nợ khóa Invoice trước khi kiểm tra số dư.

## Tiền và thời gian

VND lưu integer đồng. Tiền tệ khác lưu integer đơn vị nhỏ nhất theo ISO. Các timestamp là timestamptz UTC. Daily cộng đúng 24 giờ thực. Overnight lấy 12 giờ ngày lịch kế tiếp trong timezone snapshot. Completed minutes dùng floor trước tính phí. Snapshot giữ giá gốc và giá chuyển gói nếu có. Invoice giữ thông tin cơ sở, tên phòng, tiền tệ và timezone khi phát hành.

## Giao diện và làm mới

Server Component kiểm tra phiên. Client Components hiển thị form và dữ liệu JSON từ API. Dashboard poll 15 giây và refresh sau mutation. Các thao tác ghi vẫn kiểm tra lại trạng thái trong transaction. Recharts dùng payment thật, UI hiện riêng collected, estimate và invoice debt.

## Quyền

OWNER có mọi quyền tại cơ sở. RECEPTIONIST có vận hành phòng, khách, invoice, payment và các permission được chủ cấp. pricing quản trị cấu hình phòng và giá, settings quản trị chính sách và cơ sở, reports xem báo cáo, discount giảm giá, sensitive xem PII, guestExport xuất lưu trú, employees quản lý nhân viên, audit xem nhật ký. Chủ đã đăng nhập có thể tạo cơ sở mới. CLI dùng cho chủ đầu tiên.

## Bảo mật

Argon2id bảo vệ password. Cookie session HttpOnly/SameSite=Lax/Secure trên HTTPS. Origin chính xác và JSON content-type bắt buộc cho request ghi. Không tin forwarded headers để xác định người dùng. Rate limit tài khoản dùng PostgreSQL. AES-GCM mã hóa giấy tờ/điện thoại. HMAC tenant-scoped cho exact lookup. Audit chỉ lưu actor/action/entity/time. DATA_KEY là bí mật cần sao lưu tách database. HTTP localhost dùng COOKIE_SECURE=false. Reverse proxy production cần giới hạn request size, request rate theo IP và kết thúc TLS.

## Giá và cấu hình

Phòng vật lý có loại phòng. PricingPlan thể hiện lựa chọn giá, quan hệ RoomCategoryPricingPlan xác định đủ điều kiện. P04 có hai gói theo lựa chọn giờ, cùng giá ngày/đêm. Giá riêng theo phòng ghi đè tariff khi snapshot. Mỗi lần lưu chính sách tạo version mới. Chủ có thể bật chuyển gói sau số giờ thực tế đã cấu hình, tính lại toàn lượt từ check-in gốc. Quy tắc chỉ áp dụng cho phòng đủ điều kiện dùng gói đích. Seed không tạo dữ liệu khách hoặc tiền thu giả.

## Sơ đồ phòng Luxury Rose

Sơ đồ phòng là trang mặc định, nhóm phòng theo tầng trong cấu hình. Sidebar tách Vận hành, Tài chính, Thiết lập. RoomBoard chạy đồng hồ mỗi giây và dùng cùng calculateStayPrice cho ước tính; poll server mỗi 15 giây và refresh sau thao tác. Số tiền chính thức vẫn được chốt trong transaction server. StayDialog dùng Radix Dialog variant drawer, giữ focus trap, Escape và trả focus về thẻ phòng. Hành động nhận/trả, dịch vụ, đổi giá, gia hạn và chuyển phòng gọi API thật.

RoomMove ghi vị trí vật lý từ phòng cũ sang phòng mới trong cùng transaction với StayPricingChange. Snapshot tại lần chuyển có restartHourlyCycle để phân biệt với việc đổi tiện nghi tại cùng phòng. Chỉ lần chuyển đó mở chu kỳ giờ mới; đổi gói sau đó tiếp tục chu kỳ mới. Công suất dùng các đoạn vị trí vật lý, tiền hóa đơn tiếp tục theo các đoạn snapshot giá. Gia hạn chỉ sửa plannedCheckout với optimistic concurrency và không thay hạn tính phí.
