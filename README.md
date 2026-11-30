# Hoàng Yến Hotel Management

Ứng dụng quản lý nhiều khách sạn bằng Next.js, PostgreSQL và Prisma, kèm khóa học tương tác tiếng Việt độc lập trong `learning-artifact/`.

## Chạy trên máy Linux hiện tại

Yêu cầu Node.js 24+, npm và PostgreSQL client/server binaries cung cấp `pg_config`, `initdb`, `pg_ctl`. Script tạo một PostgreSQL cluster riêng tại `.local/pgdata`, chỉ lắng nghe 127.0.0.1:55432. Nó giữ dữ liệu qua các lần chạy và tạo bí mật trong `.env` với quyền 0600.

```bash
npm ci
npm run setup:local
npm run learn:build
npm run dev
```

Mở http://127.0.0.1:3000. APP_ORIGIN phải khớp chính xác scheme, hostname và port truy cập. Dùng 127.0.0.1 theo cấu hình mẫu. Cần đổi origin nếu dùng hostname khác.

Seed demo tạo `owner@hoangyen.local` và `reception@hoangyen.local`. Mật khẩu demo local do setup tạo là `Demo-HoangYen-2026!`, có thể thay bằng DEMO_PASSWORD trước lần seed đầu tiên. Seed không ghi đè password của tài khoản đã tồn tại. Chủ có tất cả quyền. Lễ tân demo có quyền vận hành và xem báo cáo. Dữ liệu khởi tạo gồm đúng 24 phòng, các loại phòng và giá được yêu cầu. Hóa đơn và khách chỉ xuất hiện sau thao tác thật hoặc kiểm thử trong database test riêng.

Dừng cluster riêng khi cần bằng `$(pg_config --bindir)/pg_ctl -D "$PWD/.local/pgdata" stop`. Chạy lại `npm run setup:local` để mở lại.

## Database có sẵn hoặc Docker

Sao chép `.env.example` thành `.env`, điền DATABASE_URL, DATA_KEY và APP_ORIGIN. Dùng `npm run db:generate` rồi `npm run db:migrate`. Người vận hành tạo chủ đầu tiên bằng `npm run owner:create -- email 'Tên chủ' 'Tên khách sạn'` với OWNER_PASSWORD trong environment. Chủ tạo thêm cơ sở trên web. Hướng dẫn Docker Compose, HTTPS, tài khoản demo và khôi phục nằm trong [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

Tiền tệ mặc định VND, timezone Asia/Ho_Chi_Minh. Quy tắc và giá được snapshot lúc nhận phòng. Khi đã có lượt ở, hệ thống giữ cố định currency để bảo toàn đơn vị của dữ liệu tài chính. Mỗi khách sạn có thể bật ghi nợ và quy trình chờ dọn. Mặc định Hoàng Yến yêu cầu thu đủ trước trả phòng, ân hạn giờ 10 phút, ngày/đêm 30 phút, phụ thu 20.000 đồng/giờ và giữ gói giá ban đầu.

## Giao diện và thao tác lễ tân

Trang mặc định là sơ đồ phòng theo tầng, có tìm kiếm và lọc loại/trạng thái, đồng hồ trực tiếp và ước tính tiền. Bấm phòng mở ngăn chi tiết bên phải. Nhận/trả phòng, thêm khoản, đổi gói, gia hạn giờ hẹn và chuyển phòng đều lưu qua API. Chuyển phòng chốt chặng cũ và chọn gói mới; gia hạn giờ hẹn giữ nguyên cách tính phí. Vận hành và Doanh thu là hai trang riêng. Tầng, loại phòng, giá, phòng và thương hiệu cấu hình trong Quản trị.

Theme trắng chủ đạo với Luxury Rose, font Be Vietnam Pro lưu cục bộ và Lucide. Hướng dẫn chi tiết tại [docs/DESIGN.md](docs/DESIGN.md).

## Giáo trình PDF riêng

File [output/pdf/Hoang_Yen_Giao_trinh_Entry_Level.pdf](output/pdf/Hoang_Yen_Giao_trinh_Entry_Level.pdf) giải thích kiến trúc, nghiệp vụ, API, database, bảo mật, kiểm thử, triển khai và toàn bộ source cho entry level. Tạo lại bằng `scripts/build-entry-level-pdf.py` với Python có ReportLab.

## Khóa học ngoại tuyến

Mở trực tiếp `learning-artifact/index.html` bằng trình duyệt. Có thể chạy `npm run learn:serve` rồi mở http://127.0.0.1:4174. Bản sao tĩnh vẫn có tại `/learn/index.html`, tách khỏi điều hướng vận hành. Cả hai sử dụng dữ liệu giả lập và nguồn code đóng gói lúc build. Sau khi sửa source, chạy `npm run learn:build` để cập nhật. Tiến độ, ghi chú, theme lưu trong localStorage của trình duyệt.

Khóa học có 12 mô-đun, request inspector, sơ đồ lớp, ERD, JOIN, mô phỏng tenant/security/concurrency, máy tính giá dùng Pricing Engine thật, bộ chạy các ca biên và cây mã nguồn. Các trình mô phỏng request, JOIN và transaction chạy trên dữ liệu tổng hợp bên trong khóa học.

## Kiểm thử

```bash
npx tsx scripts/prepare-tests.ts
npm test
npm run learn:build
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

prepare-tests tạo database `hoangyen_test` trên cùng PostgreSQL server rồi chạy migration và seed riêng. Tài khoản DATABASE_URL cần quyền tạo database cho bước chuẩn bị này. Vitest và Playwright chỉ ghi database test. Playwright mặc định dùng Chrome headless đã cài. Có thể dùng `PLAYWRIGHT_CHANNEL=chromium` sau khi chạy `npx playwright install chromium`. WebServer test chạy ở port 3100 với origin riêng. Ảnh kiểm chứng và trace lỗi được lưu tại test-results, báo cáo HTML tại playwright-report.

## Tài liệu

- [Kiến trúc và bảo mật](docs/ARCHITECTURE.md)
- [Hợp đồng API](docs/API.md)
- [OpenAPI](docs/openapi.json)
- [ERD](docs/ERD.md)
- [Triển khai, backup và restore](docs/DEPLOYMENT.md)
- [Checklist và kết quả kiểm chứng](docs/CHECKLIST.md)

Ứng dụng ghi nhận chuyển khoản do lễ tân xác nhận. Danh sách lưu trú là CSV xuất theo quyền. Quy trình phát hành hóa đơn trong ứng dụng và việc in được xử lý tại đây. Cấu hình kết nối thanh toán tự động, đăng ký lưu trú chính thức và hóa đơn điện tử của nhà cung cấp bên ngoài cần hợp đồng tích hợp riêng.
