# Luxury Rose × Modern SaaS

Nền chính #FAF7F8, bề mặt #FFFFFF, chữ #30252C. Màu primary #91425D, secondary #C987A1, accent #F4DDE5. Màu primary của từng cơ sở vẫn cấu hình được; nút chính tự làm đậm nếu cần đủ tương phản. Be Vietnam Pro 400/500/600/700 lưu cùng license trong public/fonts. Lucide là hệ icon thống nhất.

Thang khoảng cách 4/8/12/16/24/28. Sidebar 232px, header 88px. Thẻ phòng viền mảnh, radius 10px, không di chuyển khi hover. Desktop bốn cột, màn hình lớn năm cột, tablet hai hoặc ba cột, điện thoại hai cột và một cột dưới 360px. Ngăn chi tiết bên phải rộng tối đa 560px, cao toàn viewport, header/footer sticky. Dialog giữ focus, hỗ trợ Escape và khôi phục focus. Menu mobile có backdrop đóng được, ẩn khỏi keyboard khi đóng.

Trạng thái có chữ, chấm và màu riêng: sẵn sàng xanh lá, đang ở xanh dương, ân hạn vàng, quá hạn đỏ, chờ dọn nâu, bảo trì tím xám. Sang giờ của thuê giờ có nhãn riêng trên thẻ. Tiền chính thức chốt server; đồng hồ/ước tính live chỉ hỗ trợ quan sát.

Sơ đồ phòng là trang mặc định. Bộ lọc trạng thái/tầng/loại, tìm tên khách/phòng và chế độ lưới/danh sách hỗ trợ nhiều quy mô. Phòng/tầng/loại/gói/tiện nghi/thương hiệu đều từ API cấu hình. Vận hành chỉ hiển thị tình trạng, lịch và hoạt động; Doanh thu và Báo cáo dành cho tài chính theo quyền.

Tham khảo nguyên tắc bố cục và workflow, không sao chép thương hiệu:

- KiotViet Hotel: https://www.kiotviet.vn/kiotviet-ra-mat-phan-mem-quan-ly-nha-nghi-khach-san-homestay-villa/
- NagaDesk floor map: https://nagadesk.com/hotel.html
- Linear hierarchy: https://linear.app/now/behind-the-latest-design-refresh
- Apple HIG: https://developer.apple.com/design/human-interface-guidelines/

Ảnh QA trong docs/screenshots/rose-*.png được chụp bằng Chrome thật với dữ liệu tổng hợp ở database test riêng, tại 1440px, 900px và 390px. Gồm trạng thái sẵn sàng/đang ở/ân hạn/quá hạn/chờ dọn/bảo trì, ngăn chi tiết và biểu đồ cột. Không đưa giao dịch tổng hợp vào dữ liệu Docker đang sử dụng.

Bố cục trang chủ theo ảnh Rooms Inventory: tiêu đề và nút Thêm phòng, bốn thẻ thống kê, tìm kiếm cùng bộ lọc nhanh, lưới thẻ theo tầng. Thẻ đang ở có nền rose nhạt và chữ cái đầu tên khách. Nút bộ lọc chi tiết mở lựa chọn tầng, loại, trạng thái hoặc danh sách.
