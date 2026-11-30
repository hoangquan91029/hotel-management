# Triển khai và khôi phục

## Docker Compose

Tạo `.env` từ `.env.example`. Đặt DB_PASSWORD với chuỗi ngẫu nhiên chỉ gồm chữ/số, DATA_KEY 64 ký tự hex, APP_ORIGIN đúng URL trình duyệt và COOKIE_SECURE=true khi có HTTPS. DATABASE_URL trong service được Compose tạo từ DB_PASSWORD. Chạy các lệnh từ thư mục dự án.

```bash
npm ci
npm run learn:build
docker compose up -d --build
docker compose ps
```

Compose khởi động PostgreSQL, chờ healthcheck, chạy migration rồi mở web trên 127.0.0.1:3000. APP_PORT đổi cổng host. Dùng reverse proxy như Caddy phía trước.

```caddyfile
hotel.example.com {
    request_body {
        max_size 1MB
    }
    reverse_proxy 127.0.0.1:3000
}
```

HTTPS và domain cần hạ tầng của người vận hành. Sau khi cấu hình domain, đổi APP_ORIGIN=https://hotel.example.com và COOKIE_SECURE=true rồi recreate web.

Tạo chủ đầu tiên bằng service tooling. OWNER_PASSWORD được truyền qua environment của shell, không ghi vào đối số lệnh hoặc source.

```bash
read -rs OWNER_PASSWORD
export OWNER_PASSWORD
docker compose run --rm -e OWNER_PASSWORD migrate npx tsx scripts/create-owner.ts owner@example.com 'Chủ khách sạn' 'Khách sạn của tôi'
unset OWNER_PASSWORD
```

Cơ sở mới có danh mục và giá mẫu, chủ tạo tầng và phòng trên web. Nếu cần demo Hoàng Yến riêng biệt, chạy seed có DEMO_PASSWORD do người vận hành cung cấp. Seed tạo owner@hoangyen.local và reception@hoangyen.local, không ghi đè mật khẩu đã tồn tại.

```bash
read -rs DEMO_PASSWORD
export DEMO_PASSWORD
docker compose run --rm -e DEMO_PASSWORD migrate npx tsx prisma/seed.ts
unset DEMO_PASSWORD
```

## Backup

Với môi trường local đã cấu hình DATABASE_URL, `bash scripts/backup.sh` tạo custom dump với permission 0600. Với Compose, dùng pg_dump trong container và đặt quyền file sau đó.

```bash
mkdir -p backups
chmod 700 backups
docker compose exec -T db pg_dump -U hoangyen -d hoangyen -Fc > backups/hotel.dump
chmod 600 backups/hotel.dump
```

Sao lưu DATA_KEY trong kho bí mật riêng, có kiểm soát truy cập. Bản dump chứa dữ liệu cá nhân đã mã hóa và thông tin giao dịch, cần được bảo vệ. Chính sách vận hành mặc định đề xuất backup mỗi ngày, lưu 7 bản ngày và 4 bản tuần, kiểm tra phục hồi hàng tháng. Người vận hành xác định lịch thực tế theo nhu cầu.

## Diễn tập restore local

```bash
npx tsx scripts/restore-check.ts backups/hotel.dump
```

Script luôn tạo database mới có tên hoangyen_restore_<timestamp>, restore với exit-on-error, đếm phòng/khách/hóa đơn/thanh toán và thử giải mã một bản ghi nếu có khách. Kiểm tra thêm invoice/payment và giải mã một bản ghi giả khi database có dữ liệu giả. Giữ database thử để đối chiếu. Chỉ đổi DATABASE_URL sau khi đã kiểm chứng bản phục hồi và chuẩn bị khoảng dừng ghi dữ liệu.

## Kiểm tra phát hành

Chạy typecheck, lint, unit/integration, E2E và production build. Migrate deploy trên database sạch, seed hai lần và kiểm tra số phòng. Healthcheck xác nhận /login phục vụ được. Kiểm tra thêm đăng nhập và một giao dịch giả ở môi trường staging. Theo dõi mã 5xx, độ trễ API, dung lượng volume, tuổi backup và lỗi login. Log mặc định không ghi body yêu cầu hoặc PII.
