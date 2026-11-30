export const modules = [
  {
    title: "Nền tảng ứng dụng web",
    subtitle: "Từ cú nhấp chuột đến một lượt ở",
    kind: "flow",
    source: "src/server/api.ts",
    intuition:
      "Lễ tân chọn phòng 207. Trình duyệt gửi một thông điệp đến máy chủ. Máy chủ kiểm tra người gửi, kiểm tra phòng và nhờ database ghi nhận lượt ở. Chỉ khi việc ghi hoàn tất, giao diện mới cho biết phòng đã có khách.",
    why: "Frontend cần phản hồi nhanh và dễ thao tác. Backend giữ các quyết định đáng tin cậy. HTTP tạo hợp đồng để hai bên trao đổi mà không cần chạy trên cùng một máy.",
    mechanism:
      "Request có method, URL, headers và body. POST tạo thay đổi. JSON biểu diễn dữ liệu bằng object và array. Response có status và payload. HTTP là stateless. Ứng dụng liên kết các request với cùng người dùng qua cookie chứa session token, rồi tra phiên ở máy chủ.",
    example:
      "Mở lần lượt từng trạm trong sơ đồ. Payload dùng mã và khách hoàn toàn giả lập. Cookie được trình duyệt gửi cùng request. hotelId trong URL chỉ là yêu cầu chọn cơ sở. Quyền truy cập được kiểm tra từ HotelMembership.",
    mistake:
      "Nếu giao diện đổi phòng sang Đang ở trước khi server xác nhận, hai lễ tân có thể thấy kết quả sai. Với lỗi 409, tải lại dữ liệu phòng và thông báo xung đột.",
    exercise:
      "Tìm nơi API chuyển lỗi nghiệp vụ thành HTTP status. Giải thích sự khác nhau giữa 400, 401, 403 và 409.",
    question:
      "Một request có hotelId hợp lệ nhưng người dùng không thuộc cơ sở đó sẽ nhận gì?",
    answers: [
      "403, vì thiếu quyền tại cơ sở",
      "200, vì hotelId tồn tại",
      "401, trong mọi trường hợp",
    ],
    correct: 0,
    feedback:
      "Phiên đăng nhập hợp lệ chỉ xác định danh tính. authorize kiểm tra membership và trả 403 khi thiếu quyền tại khách sạn.",
  },
  {
    title: "Kiến trúc hệ thống",
    subtitle: "Mỗi lớp giữ một trách nhiệm",
    kind: "architecture",
    source: "src/server/services.ts",
    intuition:
      "Một ca nhận phòng gồm nhiều việc. Nút bấm lo tương tác, API kiểm tra đầu vào, service phối hợp nghiệp vụ, Pricing Engine tính giá và repository giao tiếp với database.",
    why: "Khi đổi ân hạn từ 10 sang 15 phút, ta muốn quy tắc mới có một nơi xử lý. Tách trách nhiệm giúp tìm đúng nơi sửa, thử nghiệm độc lập và tránh lặp logic trong nhiều màn hình.",
    mechanism:
      "Ứng dụng là modular monolith, chạy trong một tiến trình Next.js, tổ chức theo ranh giới nghiệp vụ. SOLID được áp dụng ở mức cần thiết. Pricing Engine nhận dữ liệu giá thay vì đọc UI hoặc database. Service nhận context đã được xác thực. Repository chứa query có phạm vi tenant. Next.js App Router kết hợp controller và view theo cơ chế riêng, nên MVC là cách so sánh trách nhiệm chứ không phải cấu trúc thư mục bắt buộc.",
    example:
      "Bấm các lớp để xem mã thật. checkIn gọi snapshotFor để lấy giá hợp lệ. calculatePrice có thể chạy trong Vitest và khóa học mà không khởi động React hoặc PostgreSQL.",
    mistake:
      "Một hàm tiện ích nhận hotelId tùy ý từ trình duyệt mà bỏ qua authorize phá vỡ ranh giới bảo mật. Dồn toàn bộ SQL và tính tiền vào component làm thay đổi khó kiểm chứng.",
    exercise:
      "Theo dõi đường đi từ StayDialog đến checkIn rồi lockRoom. Chỉ ra dữ liệu vào và kết quả của từng bước.",
    question: "Vì sao dùng modular monolith cho hệ thống này?",
    answers: [
      "Triển khai và transaction đơn giản, vẫn có ranh giới mã rõ ràng",
      "Mỗi module phải có một database riêng",
      "Để không cần kiểm tra quyền ở backend",
    ],
    correct: 0,
    feedback:
      "Các nghiệp vụ dùng chung transaction PostgreSQL và một lần triển khai. Tách dịch vụ mạng chỉ cần khi quy mô và vận hành thực sự đòi hỏi.",
  },
  {
    title: "Cơ sở dữ liệu quan hệ",
    subtitle: "Nhìn thấy các khóa và quan hệ thật",
    kind: "database",
    source: "prisma/schema.prisma",
    intuition:
      "Room mô tả phòng vật lý. Stay mô tả một lần khách dùng phòng. Một phòng có nhiều lượt ở trong lịch sử. StayGuest nối một lượt ở với nhiều khách, đồng thời một khách có thể quay lại nhiều lần.",
    why: "Tách các sự kiện khỏi danh mục giúp đổi tên phòng, tra lịch sử và tránh ghi lại toàn bộ khách sạn trong mỗi bản ghi. Hóa đơn và snapshot chủ động lưu giá trị lịch sử để bảo vệ ý nghĩa của giao dịch.",
    mechanism:
      "Primary key xác định một hàng. Foreign key bảo đảm hàng liên quan tồn tại. Unique constraint giới hạn trùng lặp. 1NF giữ giá trị nguyên tử, 2NF tránh phụ thuộc một phần khóa ghép, 3NF tránh phụ thuộc bắc cầu. JOIN kết hợp hàng qua khóa. Index tăng tốc lọc và có chi phí khi ghi. Prisma chuyển query có kiểu TypeScript thành SQL. Migration lưu lịch sử thay đổi schema.",
    example:
      "Chọn một bảng trong ERD để xem định nghĩa Prisma thật. Bật JOIN ở mô phỏng phòng 207 để ghép Room, Stay, StayGuest, Customer và Invoice. Snapshot JSON là dữ liệu bất biến của giao dịch, có chủ đích khác với dữ liệu danh mục.",
    mistake:
      "Nếu tách kiểm tra phòng trống và ghi lượt ở thành hai thao tác độc lập, kết quả kiểm tra có thể lỗi thời trước khi ghi. Một foreign key chỉ theo id cũng không ngăn nối bản ghi của hai tenant.",
    exercise:
      "Tìm khóa ghép [id, hotelId] và giải thích cách quan hệ Stay → Room sử dụng nó. So sánh FK với index một cách độc lập.",
    question: "Quan hệ Customer với Stay là gì?",
    answers: [
      "Nhiều–nhiều qua StayGuest",
      "Một–một",
      "Mỗi Customer chỉ có một Stay",
    ],
    correct: 0,
    feedback:
      "StayGuest biểu diễn nhiều khách trong một lượt và nhiều lượt cho một khách. Thuộc tính primary xác định khách chính.",
  },
  {
    title: "Kiến trúc nhiều khách sạn",
    subtitle: "Một hệ thống, quyền truy cập theo cơ sở",
    kind: "tenant",
    source: "src/server/security.ts",
    intuition:
      "Hai khách sạn cùng có phòng tên 207. Tên phòng giống nhau không có nghĩa đó là cùng một phòng. hotelId xác định phạm vi mà mỗi truy vấn và quan hệ được phép đi qua.",
    why: "Dùng chung ứng dụng giúp triển khai tập trung. Cách ly dữ liệu bảo vệ thông tin khách, nhân viên và doanh thu của từng cơ sở.",
    mechanism:
      "User là danh tính toàn hệ thống. HotelMembership nối User với Hotel và giữ role, permissions, active. authorize kiểm tra phiên và membership trước nghiệp vụ. Repository nhận tenant đã xác thực. FK ghép ngăn nối dữ liệu sai cơ sở ngay trong database. Đây là mô hình shared database, shared schema với phạm vi tenant được thực thi trong ứng dụng và ràng buộc quan hệ.",
    example:
      "Chuyển công tắc phạm vi tenant để xem một query thiếu điều kiện có thể trả cả dữ liệu khách sạn B. Bật kiểm tra quyền để thấy request giả mạo bị chặn trước khi đọc hàng.",
    mistake:
      "Ẩn cơ sở B trong dropdown chỉ cải thiện giao diện. Người dùng vẫn có thể tự sửa URL. Mỗi API phải kiểm tra hotelId và quyền riêng.",
    exercise:
      "Viết điều kiện truy vấn tìm Customer theo tên tại khách sạn A. Sau đó giải thích vì sao kiểm tra membership vẫn cần thiết.",
    question:
      "Client gửi roomId của khách sạn B khi đang ở A. Lớp nào cần bảo vệ?",
    answers: [
      "API, repository và khóa ngoại đều góp phần",
      "Chỉ dropdown chọn phòng",
      "Chỉ CSS ẩn nút",
    ],
    correct: 0,
    feedback:
      "Quyền truy cập, phạm vi truy vấn và tính toàn vẹn quan hệ giải quyết các phần khác nhau của cùng ranh giới dữ liệu.",
  },
  {
    title: "Kỹ thuật frontend",
    subtitle: "State, component và phản hồi của giao diện",
    kind: "frontend",
    source: "src/components/stay-dialog.tsx",
    intuition:
      "Chọn phòng đặt state room trong HotelApp. React render StayDialog từ state đó. Thay gói giá đặt state planId, rồi tải lại quote từ server. Màn hình phản ánh dữ liệu mới mà không tải lại cả trang.",
    why: "Component chia màn hình thành phần dễ hiểu. Props truyền dữ liệu xuống. State giữ lựa chọn thay đổi theo tương tác. Hooks liên kết vòng đời component với tải dữ liệu và đồng hồ.",
    mechanism:
      "page.tsx là Server Component kiểm tra phiên. HotelApp và các form là Client Components vì cần sự kiện và state. useEffect tải config và dashboard, dọn interval khi component thay đổi. Form validate ở trình duyệt để phản hồi sớm, sau đó Zod validate lại ở server. Loading, error và disabled ngăn thao tác thiếu thông tin. Responsive CSS đổi bố cục theo chiều rộng.",
    example:
      "Bấm từng node cây component. Trong StayDialog, theo dõi submit → api → run → refresh → render. Quote chỉ là xem trước. Giá chốt được server tính khi xác nhận trả phòng.",
    mistake:
      "Nếu dùng giá từ field trình duyệt làm tổng hóa đơn đáng tin cậy, người dùng có thể sửa request. Nếu effect không dọn timer, các lần chuyển cơ sở có thể giữ nhiều interval.",
    exercise:
      "Tìm dependency array của effect tải quote. Thay đổi gói hoặc loại thuê sẽ tác động ra sao?",
    question: "Thay state planId làm gì?",
    answers: [
      "React render lại và effect tải quote theo dependency",
      "Tự sửa giá trong PostgreSQL",
      "Tự hoàn tất nhận phòng",
    ],
    correct: 0,
    feedback:
      "State thay đổi là thông tin giao diện. Chỉ request ghi nghiệp vụ đã xác nhận mới tạo lượt ở trong database.",
  },
  {
    title: "Kỹ thuật backend",
    subtitle: "Kiểm tra, điều phối và trả kết quả",
    kind: "flow",
    source: "src/server/api.ts",
    intuition:
      "API giống bàn tiếp nhận yêu cầu. Nó cần biết ai gửi, người đó có quyền gì và dữ liệu có đủ để xử lý. Service sau đó thực hiện một công việc có ý nghĩa nghiệp vụ.",
    why: "Các client có thể gửi payload sai, gửi lặp hoặc gửi đến sai cơ sở. Backend tạo một điểm xác thực nhất quán trước khi thay đổi dữ liệu.",
    mechanism:
      "Route Handler chuyển Request vào handle. checkOrigin xử lý nguồn ghi và content type. currentUser tra phiên. authorize kiểm tra membership và permission. Zod parse payload thành dữ liệu có kiểu. Service tạo transaction. Repository thực hiện truy vấn. JSON response chỉ chứa dữ liệu cần thiết. Mã lỗi có ý nghĩa giúp client chọn tải lại, sửa form hoặc đăng nhập.",
    example:
      "Request inspector cho thấy nhận phòng và trả phòng dùng Idempotency-Key. Khi nhận lỗi mạng sau khi đã ghi, client có thể gửi lại cùng key và nội dung để nhận kết quả đã lưu. Key dùng cho nội dung khác trả 409.",
    mistake:
      "Ghi một phần transaction rồi trả lỗi sẽ làm trạng thái phòng và hóa đơn lệch nhau. Ghi raw payload vào log có thể làm lộ CCCD.",
    exercise:
      "Tìm catch cuối handle và cách ZodError được chuyển thành 400. Theo dõi cách AppError 409 đến giao diện.",
    question:
      "Request hợp lệ về JSON nhưng phòng đã có khách nên dùng lỗi nào?",
    answers: [
      "409 Conflict",
      "200 OK với hóa đơn rỗng",
      "404 trong mọi trường hợp",
    ],
    correct: 0,
    feedback:
      "409 diễn tả xung đột với trạng thái hiện tại, cho phép lễ tân tải lại và chọn phòng khác.",
  },
  {
    title: "Pricing Engine",
    subtitle: "Tính tiền từng bước trên timeline",
    kind: "pricing",
    source: "src/domain/pricing/engine.ts",
    intuition:
      "Khách thuê giờ trả tiền giờ đầu cố định. Mỗi giờ tiếp theo chỉ phát sinh sau khi vượt ân hạn ở ranh giới. Thuê ngày hoặc đêm có một mốc hạn trả và tính phần quá hạn từ mốc đó.",
    why: "Một quy tắc tính tiền phải cho cùng kết quả ở báo giá, trả phòng và kiểm thử. Module độc lập nhận snapshot giúp giá lịch sử không phụ thuộc cấu hình mới.",
    mechanism:
      "elapsedMinutes là floor của chênh lệch milliseconds chia 60.000. Với thuê giờ, billableHours=max(1,ceil((elapsedMinutes−grace)/60)). Với ngày hoặc đêm, overdueMinutes lấy từ deadline và overtimeHours=max(0,ceil((overdueMinutes−grace)/60)). Tiền dùng số nguyên. Temporal tính ngày lịch trong múi giờ của khách sạn. Giá trị Date được lưu UTC.",
    example:
      "Đặt nhận phòng 08:00, trả 09:10 rồi 09:11. So sánh billableHours và hourlyFee. Chuyển sang qua đêm, đặt trả 12:30 và 12:31 ngày tiếp theo để quan sát overtimeFee.",
    mistake:
      "Math.round làm 10 phút 31 giây trở thành 11 phút trước quy định. Cộng 24 giờ cho thuê đêm sẽ bỏ qua mốc 12:00 của ngày lịch kế tiếp. Nhầm giá giờ sau với giá phụ thu làm P04 tính sai.",
    exercise:
      "Tạo snapshot Quạt và tính tổng cho 2 giờ 11 phút. Sau đó đổi giá hiện tại và chứng minh snapshot cũ vẫn giữ kết quả.",
    question: "Lạnh từ 08:00 đến 09:10:59 có giá bao nhiêu?",
    answers: ["60.000 đồng", "80.000 đồng", "70.000 đồng"],
    correct: 0,
    feedback:
      "Thời gian được chuẩn hóa xuống phút hoàn tất, nên vẫn là 70 phút. Giờ thứ hai chỉ tính từ phút 71.",
  },
  {
    title: "Transaction & concurrency",
    subtitle: "Hai lễ tân cùng chọn phòng 207",
    kind: "concurrency",
    source: "src/server/services.ts",
    intuition:
      "Hai lễ tân có thể cùng nhìn thấy phòng trống. Database phải quyết định thao tác nào được ghi trước. Lần thứ hai đọc lại trạng thái sau khi giành được khóa và nhận xung đột.",
    why: "Một ứng dụng nhiều người dùng cần bảo vệ trạng thái cả khi request chạy chồng nhau, timeout hoặc được gửi lại.",
    mechanism:
      "Transaction gom các thay đổi thành một đơn vị ACID. Atomicity cho toàn bộ hoặc rollback. Consistency giữ ràng buộc. Isolation kiểm soát giao thoa. Durability giữ dữ liệu đã commit. FOR UPDATE khóa hàng Room trong suốt transaction. Partial unique index trên Stay đang ACTIVE là ràng buộc cuối. Trả phòng khóa Stay, tạo Invoice có stayId unique và ghi Payment trong cùng transaction. Advisory lock theo idempotency key tuần tự hóa các lần thử lại.",
    example:
      "Chạy mô phỏng có và thiếu khóa. Chế độ thiếu khóa minh họa lỗi ở cấp ứng dụng nếu bỏ cả ràng buộc database. Chế độ có khóa theo đúng thứ tự đọc/ghi mà service đang dùng.",
    mistake:
      "Nút bị disable chỉ bảo vệ một tab. Unique key hóa đơn và khóa database mới phối hợp được nhiều tab, máy lễ tân và tiến trình server.",
    exercise:
      "Tìm bài integration test dùng Promise.allSettled cho hai lần nhận phòng. Giải thích tại sao chỉ một promise được fulfilled.",
    question: "Lỗi ghi Payment ở giữa checkout nên dẫn đến điều gì?",
    answers: [
      "Rollback lượt ở, hóa đơn và trạng thái phòng",
      "Giữ hóa đơn nhưng giải phóng phòng",
      "Chỉ xóa thông báo lỗi",
    ],
    correct: 0,
    feedback:
      "Transaction bảo vệ cả tập thay đổi. Không có checkout hoàn tất một phần khi payment chưa được ghi theo quy trình.",
  },
  {
    title: "Xác thực & bảo mật",
    subtitle: "Theo dấu một request được bảo vệ",
    kind: "security",
    source: "src/server/security.ts",
    intuition:
      "Đăng nhập trả lời Bạn là ai. Phân quyền trả lời Bạn được làm gì tại cơ sở này. Hai câu hỏi diễn ra ở những bước khác nhau.",
    why: "Phòng, khách và doanh thu là dữ liệu có quyền truy cập khác nhau. Thông tin giấy tờ cần hạn chế cả trong giao diện, log và xuất dữ liệu.",
    mechanism:
      "Argon2id băm mật khẩu có salt. Session token ngẫu nhiên nằm trong cookie HttpOnly, database lưu digest. Cookie Secure dùng với HTTPS, SameSite và kiểm tra Origin bảo vệ request ghi khỏi CSRF. SQL tham số hóa giữ dữ liệu tách khỏi câu lệnh. React escape văn bản hạn chế XSS. AES-256-GCM mã hóa PII và HMAC tạo chỉ mục tra cứu chính xác. Rate limit dùng database để chia sẻ bộ đếm giữa các tiến trình.",
    example:
      "Thử các công tắc phiên, membership và quyền xem giấy tờ. Request bị dừng tại điều kiện thất bại đầu tiên. Mỗi lần xem đầy đủ giấy tờ được ghi hành động audit mà không lưu lại số giấy tờ.",
    mistake:
      "Mã hóa và băm phục vụ hai mục đích khác nhau. Mật khẩu không cần giải mã. Giấy tờ cần giải mã trong một số tác vụ được cấp quyền. Mất DATA_KEY làm mất khả năng đọc dữ liệu đã mã hóa.",
    exercise:
      "Tìm cookie options và giải thích lý do HttpOnly không thay thế CSRF protection. Tìm nơi mask CCCD trước khi trả danh sách khách.",
    question: "Ai quyết định quyền giảm giá?",
    answers: [
      "Backend từ membership đã xác thực",
      "Thuộc tính hidden của nút",
      "Giá trị role trong JSON client gửi",
    ],
    correct: 0,
    feedback:
      "checkout kiểm tra quyền ở server. Ẩn nút là hỗ trợ trải nghiệm, không thực thi quyền truy cập.",
  },
  {
    title: "Kiểm thử & chất lượng",
    subtitle: "Các phút ranh giới quyết định kết quả",
    kind: "tests",
    source: "tests/pricing.test.ts",
    intuition:
      "Một phép tính có thể đúng với 2 giờ nhưng sai ngay ở phút thứ 71. Test biên chọn các điểm ngay trước và sau khi quy tắc đổi kết quả.",
    why: "Unit test giữ công thức ổn định. Integration test chứng minh transaction và constraints trên PostgreSQL thật. E2E test chứng minh lễ tân đi được qua toàn bộ giao diện.",
    mechanism:
      "Vitest chạy calculatePrice với fixture snapshot. Integration fixture tạo khách sạn giả trong database test riêng. Playwright điều khiển trình duyệt, đăng nhập, nhận và trả phòng. Mocking thay một phụ thuộc để thử tình huống khó tạo, nhưng kiểm thử concurrency cần kết nối database thật. Regression test giữ lỗi đã sửa không xuất hiện lại.",
    example:
      "Bấm Chạy kiểm tra để gọi Pricing Engine thật với các ca 70/71 phút và overtime 30/31, 90/91 phút. Đây là chạy trong trình duyệt, còn kết quả CI hoặc Vitest phải xem log lệnh đã thực thi.",
    mistake:
      "Một ảnh chụp đẹp không chứng minh invoice được ghi đúng. Một unit test xanh cũng không chứng minh session cookie hoặc CSRF hoạt động trong trình duyệt.",
    exercise:
      "Thêm bảng test cho 70 phút 59 giây và giải thích expected value. Sau đó tìm integration test đổi giá sau check-in.",
    question: "Test nào phát hiện race condition tốt nhất trong dự án?",
    answers: [
      "Hai kết nối PostgreSQL nhận cùng phòng đồng thời",
      "Snapshot HTML của nút nhận phòng",
      "Một hàm mock luôn trả thành công",
    ],
    correct: 0,
    feedback:
      "Database thật và các request chồng nhau kiểm chứng được cả khóa, chờ khóa và ràng buộc duy nhất.",
  },
  {
    title: "Triển khai & DevOps",
    subtitle: "Từ source đến dịch vụ đang chạy",
    kind: "deployment",
    source: "docker-compose.yml",
    intuition:
      "Docker image chứa ứng dụng và dependency. Container là tiến trình chạy từ image. Volume PostgreSQL giữ dữ liệu qua các lần thay container.",
    why: "Cấu hình triển khai có thể lặp lại giúp người khác chạy đúng ứng dụng. Backup và diễn tập restore giúp biết dữ liệu có thể phục hồi.",
    mechanism:
      "Compose chạy PostgreSQL, migration một lần và web. Environment variables cấp connection string và khóa. Reverse proxy kết thúc HTTPS, chuyển request đến web qua loopback. Healthcheck kiểm tra tiến trình sẵn sàng. CI chạy typecheck, lint, build và test trên môi trường sạch. Log vận hành lưu mã lỗi và loại sự kiện, loại bỏ payload chứa PII.",
    example:
      "Bấm từng bước triển khai để xem vai trò Browser, HTTPS proxy, Next.js, Prisma và PostgreSQL. Khóa học ngoại tuyến là artifact tĩnh, mở độc lập với container ứng dụng.",
    mistake:
      "Chỉ backup database mà bỏ DATA_KEY khiến PII không đọc được sau restore. Dùng tài khoản demo trong production tạo tài khoản có mật khẩu dễ đoán. Migrate deploy chỉ chạy migration đã lưu, không sinh schema mới.",
    exercise:
      "Đọc hướng dẫn restore và chỉ ra database đích thử nghiệm. Tìm bước migration trước khi web nhận request.",
    question: "Tài nguyên nào cần lưu bền qua lần cập nhật container?",
    answers: [
      "PostgreSQL volume và bản sao khóa được bảo vệ",
      "Chỉ file JavaScript trong container",
      "Chỉ cache trình duyệt",
    ],
    correct: 0,
    feedback:
      "Image có thể dựng lại từ source và lockfile. Dữ liệu giao dịch và khóa giải mã cần chiến lược sao lưu có kiểm chứng.",
  },
  {
    title: "Khám phá mã nguồn",
    subtitle: "Đọc dự án theo đường đi của dữ liệu",
    kind: "explorer",
    source: "src/server/services.ts",
    intuition:
      "Đọc source hiệu quả bắt đầu từ một hành vi cụ thể. Với nhận phòng, tìm nút xác nhận, theo hàm gọi API rồi đến checkIn, lockRoom và các model có liên quan.",
    why: "Hiểu input, output, caller và dependency giúp sửa đúng lớp. Cây source dưới đây được đóng gói từ phiên bản thực tế của dự án.",
    mechanism:
      "Mỗi file có layer, trách nhiệm, import và danh sách file gọi nó. Chọn file để xem mã có số dòng và tô sáng. Bấm một dòng để xem vai trò của câu lệnh. Dùng đường dẫn trong bài để mở cùng file trong trình soạn thảo của bạn.",
    example:
      "Mở tests/integration.test.ts và tìm ca duplicate invoices. So sánh với idempotent trong services.ts. Sau đó mở migration SQL để thấy ràng buộc nằm ở database.",
    mistake:
      "Tài liệu có thể bị lệch nếu sao chép mã rồi quên cập nhật. npm run learn:build tạo lại cây mã và schema từ source hiện tại. Không đóng gói .env, database, generated client hoặc thông tin khách thực.",
    exercise:
      "Chọn một thay đổi như thêm phương thức thanh toán mới. Liệt kê validation, service, UI, invoice, report và test cần xem trước khi sửa.",
    question: "Khi source thay đổi, cách cập nhật khóa học là gì?",
    answers: [
      "Chạy npm run learn:build để lấy lại source và schema",
      "Chỉ đổi tiêu đề bài học",
      "Sửa dữ liệu production để tạo ví dụ",
    ],
    correct: 0,
    feedback:
      "Build lấy file trong danh sách source được phép, bundle Pricing Engine và xuất bản tĩnh tự chứa.",
  },
];
