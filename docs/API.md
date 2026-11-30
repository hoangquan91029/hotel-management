# API contract

Mọi response là JSON trừ export CSV. Mọi request ghi có Content-Type application/json và Origin khớp APP_ORIGIN. Login trả cookie HttpOnly. API khách sạn xác thực session và membership theo hotelId. Nhận phòng, trả phòng và thu nợ cần Idempotency-Key 8–100 ký tự chữ, số, gạch dưới hoặc gạch ngang.

| Method | Path dưới /api | Payload / kết quả |
|---|---|---|
| POST | auth/login | email, password → cookie session |
| POST | auth/logout | {} → thu hồi phiên |
| GET | hotels | danh sách membership của người đang đăng nhập |
| POST | hotels | name → tạo cơ sở, yêu cầu người dùng là chủ |
| GET | hotels/{hotelId}/config | hotel, member, floors, categories, plans, facilities, policy |
| GET | hotels/{hotelId}/dashboard | rooms, today, trend, recent, now |
| GET/POST | hotels/{hotelId}/rooms | danh sách / names[], floorId, categoryId, capacity, facilityIds[], notes |
| PATCH | hotels/{hotelId}/rooms/{id} | name, floorId, categoryId, active, operationalStatus, customPrices, capacity, facilityIds, notes |
| POST | hotels/{hotelId}/quotes | roomId, planId, rentalType, checkout? → snapshot và estimate |
| POST | hotels/{hotelId}/stays | roomId, planId, rentalType, guests[], plannedCheckout? |
| POST | hotels/{hotelId}/stays/{id}/checkout | paymentMethod, paymentAmount?, discount, extras[] → Invoice |
| GET/POST | hotels/{hotelId}/customers | ?q= tên/điện thoại/giấy tờ đầy đủ / khách mới |
| GET | hotels/{hotelId}/customers/{id} | lịch sử lượt ở và hóa đơn |
| GET | hotels/{hotelId}/customers/{id}/sensitive | identity, phone, cần sensitive |
| GET | hotels/{hotelId}/guest-export | from,to → CSV, cần guestExport |
| GET | hotels/{hotelId}/invoices | tối đa 200 hóa đơn gần nhất |
| GET | hotels/{hotelId}/invoices/{id} | chi tiết, items, payments |
| POST | hotels/{hotelId}/invoices/{id}/payments | amount, method → payment, không vượt công nợ |
| GET | hotels/{hotelId}/reports | from,to,roomId?,categoryId?,rentalType?,method?,format=csv? |
| PATCH | hotels/{hotelId}/settings | thông tin khách sạn, allowDebt, cleaningRequired |
| POST | hotels/{hotelId}/policy | hourlyGrace,overtimeGrace,overtimePrice,overnightCheckoutHour,conversionAfterHours,conversionRentalType,conversionPlanId |
| POST/PATCH | hotels/{hotelId}/plans[/{id}] | name, firstHour, subsequentHour, daily, overnight, categoryIds[], flags |
| POST/PATCH | hotels/{hotelId}/floors[/{id}] | name, active?, sortOrder? |
| POST/PATCH | hotels/{hotelId}/categories[/{id}] | name, active? |
| POST | hotels/{hotelId}/facilities | name |
| GET/POST | hotels/{hotelId}/employees | email,name,password,permissions[],active → membership |
| GET | hotels/{hotelId}/audit | tối đa 200 sự kiện gần nhất |

Guest mới có name, identity bắt buộc, phone, birthDate YYYY-MM-DD, notes tùy chọn. Khách cũ dùng {id}. Phần tử đầu guests là khách chính. RentalType là HOURLY, DAILY hoặc OVERNIGHT. PaymentMethod là CASH hoặc TRANSFER. Số tiền là integer đơn vị nhỏ nhất của currency. Timestamp đầu vào ISO có timezone.

400 đầu vào sai, 401 thiếu phiên, 403 thiếu quyền hoặc Origin sai, 404 không tìm thấy trong tenant, 409 xung đột trạng thái/dữ liệu/key, 415 content type, 429 vượt tần suất, 500 lỗi hệ thống. Client giữ cùng idempotency key và nội dung khi thử lại sau lỗi mạng. Nội dung đổi cần key mới. Checkout lại cùng Stay trả Invoice đã tạo và không ghi thêm payment.

Collected dùng thời điểm Payment.createdAt trong múi giờ hotel. Outstanding báo cáo là số dư hiện tại của các Invoice phát hành trong kỳ. Occupancy tính số milliseconds phòng có khách chia số milliseconds phòng hoạt động trong khoảng đã qua. Khoản tạm tính từ active Stay là ước tính đến thời điểm truy vấn.

## Khoản phát sinh đã lưu

POST /api/hotels/{hotelId}/stays/{stayId}/charges nhận description và amount nguyên dương, kèm Idempotency-Key. Khoản được ghi ngay cho lượt ở ACTIVE. POST /api/hotels/{hotelId}/stays/{stayId}/charges/{chargeId}/void bỏ khoản trước trả phòng, có audit. Cả hai thao tác khóa Stay và kiểm tra tenant. Dashboard cộng các khoản chưa bỏ vào estimate.total. Checkout đọc chúng từ database để lập InvoiceItem. Trường extras cũ của checkout vẫn được hỗ trợ cho client cũ.

## Đổi gói giữa lượt ở và xóa hồ sơ khách

POST /api/hotels/{hotelId}/stays/{id}/pricing-quote nhận planId, rentalType và expectedChangeId (null khi chưa đổi), trả before/after cùng expectedChangeId cho lần xác nhận. POST .../pricing-change nhận cùng dữ liệu và Idempotency-Key. Lần xác nhận lấy thời điểm server hiện tại. Lịch sử StayPricingChange giữ snapshot từng mốc. Hourly đổi quạt/lạnh giữ đồng hồ và số giờ đã tính, giờ mới dùng subsequentHour mới. Đổi khỏi ngày/đêm chốt phần trước theo giờ, ngày/đêm mới bắt đầu ở mốc chuyển. Các lượt không đổi vẫn dùng quy tắc cũ. Hóa đơn phân dòng từng chặng. Báo cáo theo loại thuê dùng loại thuê cuối cùng của Stay.

POST /api/hotels/{hotelId}/customers/{id}/delete cần Idempotency-Key. Customer chưa có lượt ở được xóa. Customer đã có lịch sử được ẩn bằng deletedAt. Tìm kiếm bỏ các hồ sơ ẩn, lịch sử chứng từ được giữ. Tạo lại bằng giấy tờ đầy đủ có thể khôi phục hồ sơ ẩn. Thao tác khóa Customer để tuần tự với nhận phòng và ghi audit.

## Chuyển phòng và gia hạn dự kiến

POST /api/hotels/{hotelId}/stays/{id}/move-quote nhận roomId (phòng đích), planId, rentalType, expectedChangeId. POST .../move nhận cùng payload kèm Idempotency-Key. Phòng đích phải sẵn sàng, đủ sức chứa và có gói tương thích. Server khóa cấu hình, Stay và hai phòng theo thứ tự ID. Chặng cũ kết thúc ở thời điểm xác nhận theo quy tắc đổi gói hiện hành, phần ngày/đêm cũ chốt theo giờ. Gói phòng đích bắt đầu chặng độc lập tại mốc chuyển, bao gồm giờ đầu mới nếu thuê giờ. Khác với đổi quạt/lạnh tại cùng phòng, chuyển phòng khởi động lại chu kỳ giờ. RoomMove giữ lịch sử vị trí vật lý. Khoản phát sinh, khách cùng ở và giờ hẹn được giữ trên cùng Stay. Phòng cũ chuyển READY hoặc CLEANING theo cấu hình cơ sở. Không thu tiền hay phát hành hóa đơn khi chuyển.

POST .../extend nhận plannedCheckout ISO có timezone và expectedPlannedCheckout (null nếu chưa hẹn), kèm Idempotency-Key. Chỉ cập nhật giờ hẹn trả sau giờ hẹn hiện tại và hiện tại server. Hạn tính phí và snapshot không đổi. Một chỉnh sửa giờ hẹn đồng thời nhận 409. Gia hạn không miễn phụ thu; lễ tân dùng đổi gói nếu muốn đổi cách tính tiền.

Công suất chia thời gian Stay theo RoomMove và tính phần giao tại từng phòng. Chuyển phòng không tăng số khách nhận/trả. Bộ lọc doanh thu phòng vẫn gán toàn hóa đơn vào phòng cuối cùng của Stay, cùng quy tắc đã có; chưa phân bổ doanh thu theo chặng. Bộ lọc rentalType tiếp tục dùng loại thuê cuối cùng.

## Vận hành một cơ sở

Giao diện bỏ chọn/thêm cơ sở. Checkout luôn đặt phòng CLEANING. POST /hotels/{hotelId}/rooms/{id}/status nhận operationalStatus READY, CLEANING hoặc MAINTENANCE và Idempotency-Key. Lễ tân vận hành được cập nhật trạng thái, server khóa phòng và từ chối phòng có Stay ACTIVE. Bảo trì chỉ đổi Room và ghi audit, không tạo hóa đơn hoặc lượt ở.

GET /hotels/{hotelId}/operations?from=YYYY-MM-DD trả segments trong bảy ngày từ đầu ngày địa phương. Từng segment chứa roomId, start/end, tên khách chính, active và expected. RoomMove chia lịch theo vị trí thực tế. Client hiển thị theo Ngày/Tuần và đánh dấu giờ hẹn bằng viền nét đứt.
