"""Build the Vietnamese entry-level textbook from current repository sources."""
import re, json, hashlib, textwrap, subprocess
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, PageBreak, Table, TableStyle, KeepTogether)
from reportlab.platypus.tableofcontents import TableOfContents
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Polygon

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'output/pdf/Hoang_Yen_Giao_trinh_Entry_Level.pdf'
for name,file in [('VN','DejaVuSans.ttf'),('VNB','DejaVuSans-Bold.ttf'),('Mono','DejaVuSansMono.ttf')]:
    pdfmetrics.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/'+file))
pdfmetrics.registerFontFamily('VN',normal='VN',bold='VNB',italic='VN',boldItalic='VNB')
styles=getSampleStyleSheet()
for key in ['Normal','BodyText']: styles[key].fontName='VN';styles[key].fontSize=10;styles[key].leading=16;styles[key].spaceAfter=9
styles.add(ParagraphStyle(name='Chapter',fontName='VNB',fontSize=22,leading=30,spaceAfter=20,textColor=colors.HexColor('#30252a')))
styles.add(ParagraphStyle(name='Section',fontName='VNB',fontSize=13,leading=20,spaceBefore=15,spaceAfter=9,keepWithNext=True))
styles.add(ParagraphStyle(name='SmallVN',fontName='VN',fontSize=8,leading=12,textColor=colors.HexColor('#615b60'),spaceAfter=8))
styles.add(ParagraphStyle(name='CodeVN',fontName='Mono',fontSize=7,leading=10,spaceAfter=0))
styles.add(ParagraphStyle(name='CoverVN',fontName='VNB',fontSize=32,leading=43,spaceAfter=26))
styles.add(ParagraphStyle(name='NoteVN',fontName='VN',fontSize=10,leading=16,backColor=colors.HexColor('#f8f8f8'),borderPadding=10,spaceBefore=10,spaceAfter=15))
story=[]; chapter_count=0

def p(text,style='BodyText'):
    value=escape(str(text)).replace('\n','<br/>')
    if style=='CodeVN':value=value.replace(' ','&nbsp;')
    story.append(Paragraph(value,styles[style]))
def h(text): p(text,'Section')
def table(headers,rows,widths=None):
    content=[[Paragraph(escape(str(v)),styles['SmallVN']) for v in row] for row in [headers]+rows]
    t=Table(content,colWidths=widths,repeatRows=1,hAlign='LEFT')
    t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#f1f1f1')),('GRID',(0,0),(-1,-1),.35,colors.HexColor('#d8d8d8')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),8),('RIGHTPADDING',(0,0),(-1,-1),8),('TOPPADDING',(0,0),(-1,-1),6),('BOTTOMPADDING',(0,0),(-1,-1),4)]));story.append(t);story.append(Spacer(1,10))
def chapter(title):
    global chapter_count
    if story:story.append(PageBreak())
    chapter_count+=1
    p(f'{chapter_count:02d}  {title}','Chapter')
def flow(labels):
    d=Drawing(475,len(labels)*44)
    for i,label in enumerate(labels):
        y=(len(labels)-i-1)*44+10
        d.add(Rect(50,y,375,30,rx=5,fillColor=colors.white,strokeColor=colors.HexColor('#91425d')))
        d.add(String(237,y+11,label,fontName='VN',fontSize=9,textAnchor='middle'))
        if i<len(labels)-1:
            d.add(Line(237,y,237,y-13,strokeColor=colors.HexColor('#796970')))
            d.add(Polygon([234,y-9,237,y-13,240,y-9],fillColor=colors.HexColor('#796970')))
    story.append(d);story.append(Spacer(1,12))
def code(text,start=1):
    # Wrap with measured widths so Vietnamese comments and long SQL remain inside margins.
    for number,line in enumerate(text.splitlines(),start):
        parts=[];current=''
        for char in line.expandtabs(2):
            if pdfmetrics.stringWidth(current+char,'Mono',7)>427:
                parts.append(current);current='    '+char
            else:current+=char
        parts.append(current)
        for j,part in enumerate(parts):
            label=f'{number:>4}  ' if j==0 else '      '
            p(label+part,'CodeVN')
    story.append(Spacer(1,12))
def excerpt(file,name):
    lines=(ROOT/file).read_text().splitlines();start=next(i for i,l in enumerate(lines) if re.search(r'export (?:async )?function '+re.escape(name)+r'\b',l))
    stop=next((i for i in range(start+1,len(lines)) if lines[i].startswith('export ')),len(lines))
    p(f'Nguồn thực tế - {file}, từ dòng {start+1}','SmallVN');code('\n'.join(lines[start:stop]),start+1)

class Book(BaseDocTemplate):
    def afterFlowable(self, f):
        if isinstance(f,Paragraph) and f.style.name=='Chapter':
            title=f.getPlainText();key='chapter-'+str(self.page)
            self.canv.bookmarkPage(key);self.canv.addOutlineEntry(title,key,0)
            self.notify('TOCEntry',(0,title,self.page,key))
def footer(c,doc):
    c.setStrokeColor(colors.HexColor('#dddddd'));c.line(50,43,545,43)
    c.setFont('VN',8);c.setFillColor(colors.HexColor('#615b60'));c.drawString(50,29,'HOÀNG YẾN  |  Giáo trình thực hành cho người mới')
    c.drawRightString(545,29,str(doc.page))

p('HOÀNG YẾN\nHọc toàn bộ project\ntừ con số 0','CoverVN')
p('Giáo trình entry level bằng tiếng Việt','Section')
p('Từ JavaScript, HTTP và React đến PostgreSQL, tính tiền, transaction, bảo mật và Docker. Học trên mã nguồn thực tế của Hoàng Yến Hotel Management.')
p('Bản học riêng - nền trắng, có mục lục, sơ đồ, walkthrough, bài tập, đáp án và phụ lục mã nguồn. Biên soạn từ source tại ngày 30/11/2026. Các tình huống khách hàng trong sách đều là dữ liệu giả lập.','NoteVN')
flow(['Hiểu bài toán khách sạn','Theo dấu một request nhận phòng 207','Đọc schema và quy tắc tính tiền','Kiểm chứng bằng test và trình duyệt','Tự sửa một tính năng và triển khai'])
story.append(PageBreak());p('Mục lục','Chapter');toc=TableOfContents();toc.levelStyles=[ParagraphStyle(name='TOCVN',fontName='VN',fontSize=10,leading=16,spaceBefore=5)];story.append(toc)
chapter('Cách dùng sách và lộ trình học')
p('Bạn có thể bắt đầu khi chỉ biết sử dụng máy tính và trình duyệt. Mỗi lần đọc code, hãy trả lời ba câu hỏi. Dữ liệu đến từ đâu? Hàm đang kiểm tra điều gì? Kết quả nào được gửi sang bước tiếp theo? Chưa hiểu cú pháp thì quay về phần nền tảng, sau đó chạy ví dụ nhỏ trước khi sửa nghiệp vụ.')
table(['Chặng','Mục tiêu','Sản phẩm tự làm'],[['1. Nền tảng','Hiểu biến, hàm, object, array, Promise, HTTP','Giải thích được một request JSON'],['2. Đọc project','Biết lớp nào làm gì và model nối nhau ra sao','Vẽ lại đường đi của check-in'],['3. Nghiệp vụ','Tự tính giá và theo dõi transaction','Giải tay các ca biên'],['4. Frontend/backend','Đọc form, validation, API, service','Sửa một nhãn và thêm một kiểm tra'],['5. Chất lượng','Đọc test, phân tích lỗi, chạy Docker','Chứng minh thay đổi hoạt động']],[65,205,205])
p('Nhịp học gợi ý là 60-90 phút mỗi buổi. Dành một nửa thời gian để đọc và một nửa để dự đoán, chạy, đối chiếu kết quả. Khi chưa giải thích được bằng lời của mình, đừng chỉ sao chép đoạn code sang file khác. Hãy thử đổi đúng một đầu vào để quan sát nguyên nhân và kết quả.')
h('Thứ tự đọc source')
p('Bắt đầu ở src/app/page.tsx rồi src/components/hotel-app.tsx. Tiếp theo đọc stay-dialog.tsx để thấy form gọi api. Từ src/app/api/[...path]/route.ts đi vào server/api.ts, validation.ts, services.ts và repositories.ts. Đọc domain/pricing/engine.ts riêng cùng pricing.test.ts. Cuối cùng đọc schema, migration và Dockerfile.')
h('Phạm vi kiến thức và bằng chứng')
p('Các chương giải thích hành vi đang có trong source. Học phần mô phỏng HTTP, SQL và race condition dùng dữ liệu giả để giữ an toàn. Unit test và integration test có mã thực trong tests. Số lượng test của một lần chạy là bằng chứng tại thời điểm đó, vì vậy khi tự sửa project bạn phải chạy lại lệnh và đọc kết quả mới. Domain/HTTPS và CI trên máy chủ ngoài cần môi trường triển khai tương ứng.')

# Foundational expansion, authored for beginners rather than assuming a CS background.
foundations=[
('Bài toán trước khi viết code','Một phòng 207 là tài sản vật lý. Một lượt thuê là một sự kiện có thời điểm nhận, thời điểm trả, khách và gói giá. Hai lượt khác nhau có thể cùng dùng phòng 207. Tách Room khỏi Stay là quyết định nền tảng để giữ lịch sử.','Ví dụ hôm nay khách A dùng quạt, ngày mai khách B dùng máy lạnh ở cùng phòng. Room giữ tên, tầng và sức chứa. Stay giữ lựa chọn giá. Khi trả phòng, Invoice lưu số phải trả và Payment lưu số đã thu.','Hãy tự phân loại các thông tin như số phòng, số CCCD, giá giờ đầu, giờ nhận và tiền chuyển khoản. Mỗi dữ kiện thuộc một đối tượng nào? Nếu gắn tất cả vào Room, lần nhận khách mới sẽ ghi đè mất lịch sử cũ.','Bất biến là điều phải luôn đúng. Mỗi phòng có tối đa một Stay ACTIVE. Tổng thanh toán không vượt số nợ. Một Stay có tối đa một Invoice. Một đối tượng khách của cơ sở A không được liên kết vào Stay của B. Hãy viết bất biến thành câu trước khi chọn bảng và viết transaction.'),
('Biến, kiểu dữ liệu và phép tính','Biến là tên gọi cho một giá trị trong lúc chương trình chạy. const dùng khi không gán lại biến. Một object có các thuộc tính như firstHour và subsequentHour. Array giữ một danh sách như guests. String biểu diễn văn bản, number biểu diễn số và boolean biểu diễn đúng/sai.','Trong 60000 + 2 * 20000, phép nhân thực hiện trước phép cộng và kết quả là 100000. Khi giá nằm trong một object snapshot, snapshot.firstHour lấy thuộc tính từ object ấy. Đọc dấu chấm như câu hỏi lấy phần nào của dữ liệu.','Đừng cộng chuỗi lấy từ input trực tiếp. Number("20000") chuyển chuỗi thành số. Frontend chuyển để gửi request thuận tiện, nhưng server vẫn phải kiểm tra integer, min và max bằng Zod. TypeScript chỉ kiểm tra mã khi phát triển, nó không biến dữ liệu Internet thành đáng tin cậy.','Các số tiền trong domain là integer đơn vị nhỏ nhất. VND dùng đồng. Hiển thị 60.000 đồng là định dạng, còn giá trị tính toán vẫn là 60000. Không dùng chuỗi có dấu chấm để nhân hoặc cộng tiền.'),
('Hàm, tham số và giá trị trả về','Hàm gom một phép biến đổi có tên. calculatePrice nhận snapshot, checkIn và checkOut. Những thứ truyền vào là tham số đầu vào, object sau return là đầu ra. Một hàm thuần cho cùng kết quả với cùng đầu vào và không tự sửa database.','Bạn có thể gọi Pricing Engine trong test mà không mở trình duyệt. Đó là lợi ích trực tiếp của việc đưa quy tắc vào hàm riêng. Các service khác nhau có thể cùng gọi hàm đó để không tự chép lại công thức.','Phân biệt return với console.log. return chuyển kết quả cho caller tiếp tục xử lý. console.log chỉ ghi một thông điệp để quan sát. Nếu một service chỉ log Invoice mà không return, API sẽ không có dữ liệu hóa đơn để trả cho client.','throw dừng đường xử lý hiện tại. Lỗi lan tới catch hoặc transaction bên ngoài. Trong transaction, một exception làm các thay đổi thuộc transaction bị rollback. Không nuốt lỗi rồi trả thành công khi các bản ghi chưa hoàn tất.'),
('Object, array và các cú pháp thường gặp','Destructuring như const { room, snapshot } tách hai thuộc tính từ kết quả. Spread như ...data sao chép thuộc tính vào object mới. Optional chaining ?. dừng an toàn khi giá trị là null hoặc undefined. Nullish coalescing ?? dùng giá trị mặc định chỉ khi bên trái là null hoặc undefined.','Trong checkout, data.paymentAmount ?? total có ý nghĩa đặc biệt. Nếu không nhập số thu, dùng toàn bộ total. Nếu nhập 0 và khách sạn cho ghi nợ, giữ số 0. Dùng toán tử || sẽ coi 0 là falsy và thay nó bằng total, làm sai nghiệp vụ.','map biến đổi từng phần tử, filter chọn các phần tử và reduce cộng dồn. data.extras.reduce((sum,item) => sum + item.amount,0) bắt đầu từ 0 rồi cộng từng khoản. Hãy viết ra một bảng có cột sum trước và sau mỗi bước để hiểu reduce.','new Set(customers.map(c => c.id)).size đếm số ID khác nhau. Nếu số này ít hơn độ dài guests, danh sách khách bị trùng. Việc kiểm tra diễn ra trước khi tạo Stay để tránh quan hệ lặp.'),
('Promise, async và await','Database và HTTP mất thời gian. Promise đại diện cho công việc chưa có kết quả ngay. async làm một hàm trả Promise. await chờ kết quả trong luồng async đó để dòng tiếp theo có dữ liệu phù hợp. Các request khác vẫn có thể được server phục vụ trong lúc chờ I/O.','Ở const room = await lockRoom(...), room chỉ có giá trị sau khi database trả kết quả. Bỏ await có thể khiến room là Promise. Khi chạy hai Promise bằng Promise.all, chúng được chờ cùng nhau, và một lỗi sẽ làm Promise.all reject.','Promise.allSettled giữ kết quả fulfilled hoặc rejected của từng công việc. Integration test dùng nó để chứng minh hai request nhận phòng chạy chồng nhau chỉ có một request thành công. Đây là kiểm tra tình huống cạnh tranh, không phải lặp hai lời gọi tuần tự.','await không tự tạo transaction hoặc khóa. Hai hàm async vẫn có thể đọc cùng một trạng thái cũ. Muốn giữ bất biến qua nhiều câu lệnh phải dùng cơ chế transaction, row lock và unique constraint ở database.'),
('TypeScript và ranh giới dữ liệu','interface mô tả hình dạng dữ liệu. RentalType là union của HOURLY, DAILY và OVERNIGHT. Type giúp trình soạn thảo phát hiện sai tên thuộc tính hoặc quên xử lý trường hợp. Các type biến mất khi JavaScript chạy.','PriceSnapshot extends Tariff có nghĩa snapshot chứa các trường của tariff và thêm chính sách, tiền tệ, timezone, version. Cấu trúc này cho bạn biết chính xác engine cần gì mà không mở UI hoặc database.','as unknown as PriceSnapshot là lời khẳng định với compiler. Nó không kiểm tra JSON thực sự đúng. Trong project, JSON snapshot được tạo từ dữ liệu server kiểm soát. Khi đưa JSON từ bên ngoài vào, phải parse và kiểm tra bằng schema trước khi tin vào type.','Zod là kiểm tra runtime. parse trả dữ liệu đã kiểm tra hoặc ném ZodError. Đây là bước cần thiết ngay cả khi frontend cũng dùng TypeScript và các input đã có required/min, vì client HTTP có thể gửi bất kỳ JSON nào.'),
('Git, terminal và cách đọc một lỗi','Terminal chạy lệnh trong thư mục hiện tại. package.json scripts ánh xạ một tên ngắn như npm run typecheck thành lệnh thực. File .env cấp cấu hình local, .env.example mô tả những biến cần có. Không đưa .env vào commit hoặc PDF học.','Khi một lệnh lỗi, đọc dòng lỗi đầu tiên có ý nghĩa, tên file và số dòng. Lỗi TypeScript khác lỗi database không kết nối. Đừng sửa nhiều lớp cùng lúc, vì sau đó khó biết thay đổi nào giải quyết vấn đề.','Git giúp so sánh thay đổi và khôi phục source. Dữ liệu PostgreSQL trong volume có vòng đời riêng với Git. Checkout một commit cũ không đưa database trở lại schema cũ. Vì vậy migration cần được quản lý và kiểm tra tương thích.','Thói quen thực hành là đọc diff, chạy test liên quan, typecheck và build trước khi coi thay đổi xong. Nếu test thất bại, giữ thông báo lỗi cùng hoàn cảnh tái hiện, không chỉ chụp một ảnh giao diện đẹp.')]
for title,intuition,example,pitfall,mechanism in foundations:
    chapter(title)
    for label,text in [('Hiểu trước',intuition),('Ví dụ trong project',example),('Đọc và dự đoán',pitfall),('Cách áp dụng',mechanism)]:h(label);p(text)
    h('Tự kiểm tra');p('Hãy chọn một biểu thức hoặc dữ liệu trong đoạn mô tả và giải thích lại bằng ba câu. Sau đó tìm cùng khái niệm trong file nguồn liên quan ở phụ lục. Viết một đầu vào đúng và một đầu vào sai, rồi dự đoán kết quả trước khi chạy.')

modules=json.loads(subprocess.run(['node','--import','tsx','--input-type=module','-e',"import {modules} from './learning-artifact/src/content.ts';console.log(JSON.stringify(modules))"],cwd=ROOT,capture_output=True,text=True,check=True).stdout)
for mod in modules:
    chapter(mod['title'])
    for label,key in [('Trực giác','intuition'),('Vì sao cần','why'),('Cơ chế trong project','mechanism'),('Đi từng bước','example'),('Lỗi thường gặp','mistake'),('Bài thực hành','exercise')]:h(label);p(mod[key])
    if mod['kind'] in ['flow','architecture','frontend','deployment']:
        flow(['Trình duyệt và thao tác người dùng','API - session, tenant và validation','Service - quy tắc và transaction','Repository và PostgreSQL','JSON response và giao diện mới'])
    h('Đọc source có mục tiêu');p('Mở '+mod['source']+'. Tìm hàm hoặc component chịu trách nhiệm cho hành vi vừa học. Đánh dấu input, quyết định có thể ném lỗi và kết quả return. Dùng số dòng trong phụ lục để đối chiếu, vì các ví dụ được lấy từ đúng source đang bàn giao.')
    h('Câu hỏi và đáp án');p(mod['question']);table(['Lựa chọn','Nội dung'],[[str(i+1),v] for i,v in enumerate(mod['answers'])],[65,410]);p('Đáp án '+str(mod['correct']+1)+'. '+mod['feedback'],'NoteVN')

chapter('Tự tính tiền trước khi đọc hàm')
table(['Gói','Qua đêm','Theo ngày','Giờ đầu','Giờ sau'],[['Lạnh',200000,250000,60000,20000],['Quạt',150000,200000,50000,10000],['Đôi lớn',300000,350000,80000,20000],['Đôi nhỏ',250000,300000,80000,20000],['P04 - Lạnh',100000,150000,60000,20000],['P04 - Quạt',100000,150000,50000,10000]],[135,85,85,85,85])
p('P04 là một loại phòng vật lý. Hai dòng giá giúp lựa chọn quạt hoặc lạnh khi thuê giờ, còn giá ngày/đêm giống nhau. Standard có cả quạt và máy lạnh nhưng lựa chọn giá nằm trong từng Stay. Tất cả loại phòng dùng cùng phụ thu ngày/đêm mặc định 20.000 đồng cho mỗi giờ quá hạn tính phí.')
h('Thuê giờ - sáu bước tính tay')
for t in ['1. Đổi hai timestamp thành milliseconds. Lấy checkout trừ checkin và từ chối giá trị âm.','2. Chia 60.000 rồi lấy floor để có số phút hoàn tất. 70 phút 59 giây vẫn là 70 phút.','3. Trừ ân hạn 10 phút. Với 71 phút, kết quả là 61.','4. Chia 60 và lấy ceil. ceil(61/60)=2. Dùng max với 1 để bảo đảm ít nhất giờ đầu.','5. Số giờ tiếp là 2-1=1. Gói lạnh có 60.000 + 1 x 20.000 = 80.000.','6. Kết quả engine còn có elapsedMinutes, billableHours, hourlyFee và deadline để UI giải thích khoản phí.']:p(t)
table(['Nhận','Trả','Phút hoàn tất','Giờ tính phí','Lạnh'],[['08:00','09:00',60,1,60000],['08:00','09:10:59',70,1,60000],['08:00','09:11',71,2,80000],['08:00','10:10',130,2,80000],['08:00','10:11',131,3,100000]],[70,90,110,110,95])
h('Theo ngày và qua đêm')
p('Theo ngày cộng đúng 24 giờ thực vào thời điểm nhận. Nhận 05:00 ngày 30/11 tại Việt Nam đến hạn 05:00 ngày 01/12. Qua đêm lấy 12:00 của ngày lịch tiếp theo trong timezone của snapshot. Nhận 23:00 hay 01:00 vẫn áp dụng ngày lịch tiếp theo, đúng quy tắc đã chọn của project. Khi làm ở múi giờ có DST, một ngày lịch có thể khác 24 giờ thực.')
table(['Trễ so với deadline','Sau trừ ân hạn 30 phút','Giờ phụ thu','Tiền phụ thu'],[[0,0,0,0],[30,0,0,0],[31,1,1,20000],[90,60,1,20000],[91,61,2,40000],[151,121,3,60000]],[140,150,90,95])
p('Bài tập có lời giải. Quạt thuê 2 giờ 11 phút là 131 phút. billableHours=ceil((131-10)/60)=3. Tổng=50.000+2x10.000=70.000. P04 qua đêm trễ 91 phút có 100.000+40.000=140.000. Đôi lớn theo ngày trễ 31 phút có 350.000+20.000=370.000. Các phép tính đều lấy từ bảng giá và cùng công thức phụ thu.')
h('Snapshot và chuyển gói')
p('Giả sử giờ đầu đổi từ 60.000 sang 70.000 sau khi khách đã nhận phòng. Lượt cũ vẫn giữ 60.000 trong snapshot. Nếu chủ bật đổi gói sau 6 giờ, trước mốc đó engine dùng hourly. Từ đúng 360 phút, toàn lượt dùng gói đích tính từ check-in gốc. Snapshot giữ cả tariff đích và ngưỡng để thay đổi chính sách về sau không làm đổi giá lượt cũ. Hoàng Yến mặc định tắt chuyển gói.')

chapter('Theo dấu một ca nhận phòng 207 hoàn chỉnh')
flow(['Chọn phòng 207 ở RoomBoard','StayDialog chọn HOURLY và gói Quạt','Tìm khách cũ hoặc nhập khách chính','POST /api/hotels/{hotelId}/stays','authorize + Zod + idempotent','Khóa Room, kiểm tra ACTIVE, tạo Stay và snapshot','Commit rồi refresh sơ đồ phòng'])
for label,text in [('Trước khi gửi','Frontend giữ roomId, planId, rentalType và guests trong state/form. Báo giá được server tính qua quotes. Đó là ước tính tại lúc xem, không phải quyền để client tự quyết tổng tiền cuối.'),('Khi API nhận','Route Handler lấy path từ params bất đồng bộ và gọi handle. checkOrigin bảo vệ request ghi. currentUser xác định session, authorize xác định membership tại hotelId. Zod kiểm tra dữ liệu và giới hạn số khách.'),('Trong transaction','idempotent khóa theo hotelId và key. snapshotFor khóa cấu hình rồi Room, đọc gói hợp lệ và phiên bản chính sách. checkIn kiểm tra Stay ACTIVE, sức chứa, giờ trả dự kiến và khách trùng. Nó lưu Customer nếu cần, rồi Stay, guests và snapshot.'),('Sau commit','lastVisit và audit cùng nằm trong transaction. Response chỉ được xem là thành công khi transaction hoàn tất. UI đóng hộp thoại và tải lại dashboard. Lễ tân khác có thể nhìn thấy dữ liệu mới ở lần poll 15 giây tiếp theo, nhưng mọi request nhận phòng vẫn phải kiểm tra lại ở server.'),('Khi hai lễ tân cùng bấm','A lấy khóa trước. B chờ. Khi A commit, B đọc lại và thấy phòng có Stay ACTIVE nên nhận 409. Partial unique index bảo vệ thêm đường ghi ở database. Nếu client mất kết nối sau commit, gửi lại cùng key và payload sẽ nhận kết quả đã lưu.')]:h(label);p(text)
h('JSON minh họa hợp lệ');code(json.dumps({'roomId':'id-phong-207','planId':'id-goi-quat','rentalType':'HOURLY','guests':[{'name':'Khách giả lập','identity':'SYN-207'}]},ensure_ascii=False,indent=2))
p('Các ID trong ví dụ là ký hiệu để đọc. Khi tự gọi API, lấy ID thực từ config và rooms của database local, cùng cookie của phiên được cấp quyền. Một chuỗi trông giống ID không tự tạo ra quan hệ hợp lệ trong PostgreSQL.','NoteVN')

chapter('Đổi gói giữa chừng và giữ lịch sử giá')
p('Ví dụ nhận quạt lúc 08:00, đổi lạnh lúc 09:00 và trả lúc 10:00. Giờ đầu quạt là 50.000, giờ tiếp theo lạnh là 20.000. Tổng 70.000. Đổi quạt/lạnh trong lượt thuê giờ giữ nguyên mốc giờ và ân hạn gốc. Giờ đã được tính trước khi đổi giữ giá đã chốt, các giờ tính phí phát sinh tiếp theo dùng subsequentHour của snapshot mới. Không khởi động lại firstHour khi chỉ đổi quạt/lạnh trong cùng mạch thuê giờ.')
p('Nếu trước đó chọn theo ngày hoặc qua đêm, việc đổi ý chốt khoảng đã ở thành HOURLY theo gói cũ. Ví dụ ở quạt 2 giờ rồi đổi sang ngày lạnh. Phần trước là 50.000 + 10.000 = 60.000, phần mới là 250.000 theo ngày. Tổng ban đầu sau đổi là 310.000. Hạn trả gói ngày mới là thời điểm đổi cộng đúng 24 giờ. Gói đêm mới lấy 12:00 ngày lịch kế tiếp theo timezone của snapshot mới.')
p('StayPricingChange lưu startsAt và snapshot mới, còn StayPriceSnapshot gốc giữ nguyên. calculateStayPrice duyệt theo thời gian, cộng các đoạn đã chốt rồi tính đoạn đang mở. Invoice có từng chặng để đối chiếu. Khi chưa đổi gói, đường tính cũ vẫn dùng calculatePrice, giữ tương thích dữ liệu tạo trước migration. Khi đã đổi thủ công, các chặng dùng quy tắc đổi thủ công để xác định rõ phần thuê giờ trước và gói mới sau.')
p('API xem trước lấy thời điểm server và không ghi mốc. Lúc xác nhận, server khóa cấu hình và Stay, kiểm tra expectedChangeId, tạo mốc và cập nhật deadline trong một transaction idempotent. Nếu hai máy cùng đổi theo cùng phiên bản cũ, chỉ thao tác đầu được chấp nhận, thao tác sau phải tải lại. Tiền tạm tính và checkout cùng dùng calculateStayPrice.')
chapter('Xóa hồ sơ tạo nhầm và giữ chứng từ')
p('Khách chưa có StayGuest được xóa vật lý. Khách đã có lịch sử được đặt deletedAt và bị ẩn khỏi tìm kiếm/danh sách, còn lịch sử và hóa đơn vẫn truy xuất để đối chiếu. Thao tác có hộp thoại xác nhận, tenant scope, idempotency và audit. Không coi thao tác xóa một hồ sơ nhầm là yêu cầu xóa tất cả chứng từ cũ của khách sạn.')
p('Delete khóa hàng Customer trước khi kiểm tra lịch sử. Nhận phòng cũng khóa Customer khi chọn một ID có sẵn. Hai thao tác vì vậy đọc trạng thái theo thứ tự, tránh tạo lượt ở với khách vừa bị xóa. Nếu khách quay lại và lễ tân nhập lại đầy đủ cùng giấy tờ, hệ thống có thể khôi phục hồ sơ ẩn qua luồng tạo khách đã được kiểm tra.')
chapter('Trả phòng, ghi nợ và hóa đơn từng bước')
p('Khoản phát sinh được lưu thành StayCharge trước khi trả phòng. Khi người dùng đã nhập đủ nội dung và số tiền, đóng hộp thoại cũng lưu khoản đó. Mở lại hoặc tải lại trang sẽ đọc từ database. Nút bỏ khoản đánh dấu voidedAt, và chỉ được dùng khi Stay còn ACTIVE. API thêm/bỏ và checkout cùng khóa Stay để tránh cộng tiền đua với trả phòng. Biểu đồ doanh thu dùng cột với đủ bảy ngày địa phương, ngày không thu tiền có giá trị 0.')
flow(['Chốt thời gian checkout trên server','Đọc snapshot và calculatePrice','Cộng extras, trừ discount có quyền','Đọc chính sách ghi nợ hiện tại','Tạo Invoice, InvoiceItem và Payment','Đóng Stay và giải phóng/chờ dọn Room','Commit toàn bộ hoặc rollback'])
p('Ví dụ gói lạnh có phí phòng 80.000, nước uống 10.000 và giảm giá được phép 5.000. Tổng hóa đơn là 85.000. Nếu thu 50.000 khi khách sạn đã bật allowDebt, Payment có amount 50.000 và hóa đơn còn nợ 35.000. Thu tiếp 35.000 tạo Payment thứ hai. Invoice.total vẫn là 85.000.')
p('Khi allowDebt=false, paymentAmount phải bằng total. Nếu paymentAmount không có trong request, toán tử ?? lấy total. Điều kiện này khác việc gửi paymentAmount=0. UI chỉ gửi số thu khi trường ấy thực sự tồn tại và người dùng đã nhập. Đây là ví dụ lỗi liên lớp có thể xảy ra dù Pricing Engine đã tính đúng.')
p('checkout khóa Stay để hai lần trả đồng thời không cùng tạo invoice. Nó kiểm tra invoice đã có trước khi tính lại. Số hóa đơn lấy từ invoiceSequence được tăng trong transaction, giúp nhiều lượt trả ở cùng khách sạn không sinh số trùng. Invoice lưu hotelSnapshot, tên phòng, currency và timezone để in lại sau khi cơ sở đổi thông tin.')
p('recordPayment khóa Invoice trước khi cộng số đã thu. Hai request cùng thu nợ không được cùng đọc một số dư cũ rồi thu vượt. Idempotency-Key bảo vệ retry của cùng nội dung. Phương thức CASH hoặc TRANSFER là ghi nhận của lễ tân, còn đối soát ngân hàng tự động cần tích hợp riêng.')
table(['Trường hợp','Kết quả cần có'],[['Payment ghi lỗi sau bước tạo Invoice','Rollback Invoice, Stay, Room và sequence trong transaction'],['Gửi lại cùng key và nội dung','Trả kết quả cũ, không ghi thêm Payment'],['Cùng key nhưng đổi nội dung','409 để tránh nhầm một retry với giao dịch khác'],['Khác key nhưng cùng Stay đã trả','Trả Invoice đã tạo, không tạo hóa đơn thứ hai'],['Thu nợ vượt số còn lại','400 và giữ nguyên số dư']],[190,285])

chapter('Doanh thu, công suất và ngày địa phương')
p('Collected là tổng Payment trong khoảng thời gian thu. Invoice.total là số tiền phải trả, có thể chưa thu hết. Estimated là tiền tạm tính của Stay ACTIVE. Cộng estimated vào collected sẽ làm báo cáo tiền mặt sai. Outstanding của báo cáo hiện tại là số dư hiện tại của các invoice phát hành trong kỳ đã chọn.')
p('Một hóa đơn 100.000 lập ngày 30/11, thu 40.000 hôm đó và thu 60.000 ngày 01/12 tạo collected ngày 30/11 là 40.000 và ngày 01/12 là 60.000. Việc dùng ngày tạo invoice để gán cả 100.000 vào ngày 30/11 làm sai dòng tiền. reports lọc Payment.createdAt cho collected và Invoice.createdAt cho tập hóa đơn cần tính nợ.')
p('localRange chuyển ngày địa phương đầu kỳ thành instant UTC, lấy đầu ngày sau ngày cuối kỳ làm biên kết thúc. Query dùng gte start và lt end. Khoảng nửa mở [start,end) giúp một Payment đúng nửa đêm chỉ thuộc một kỳ. CSV chuyển timestamp sang timezone của khách sạn để người đọc đối chiếu với UI.')
p('Công suất trên dashboard là số phòng đang có khách chia số phòng active hiện tại. Công suất báo cáo là thời gian có khách chia thời gian phòng hoạt động trong phần kỳ đã qua. RoomAvailability lưu từng khoảng active. Khi phòng ngừng hoạt động rồi bật lại, trigger đóng khoảng cũ và mở khoảng mới. Đây là lý do không chỉ lấy số phòng active tại thời điểm xem báo cáo để tính toàn bộ quá khứ.')
code('occupiedMs = tổng phần giao của Stay với khoảng báo cáo\navailableMs = tổng phần giao của RoomAvailability với khoảng báo cáo\noccupancy = availableMs > 0 ? occupiedMs / availableMs * 100 : 0')
p('Bài tập. Một phòng hoạt động 24 giờ trong ngày và có khách 6 giờ thì công suất là 25%. Nếu chỉ bắt đầu hoạt động từ 12:00 và có khách 6 giờ trong 12 giờ còn lại thì công suất là 50%. Khi lọc phương thức thanh toán, collected được giới hạn theo method, còn khoản nợ chưa thu chưa có method thanh toán để gán.')

chapter('Thực hành từ cài đặt đến tự sửa tính năng')
for title,cmd,explanation in [
('Cài dependency','npm ci','Dùng lockfile để cài đúng dependency. npm ci khác npm install ở chỗ nó kiểm tra tính khớp của manifest và lockfile. Không tự nâng Prisma sang bản thử nghiệm chỉ vì registry gắn nhãn latest.'),
('Chuẩn bị local','npm run setup:local','Tạo cluster riêng .local/pgdata ở port 55432, sinh cấu hình local khi cần, generate Prisma Client, chạy migration và seed. Khi dùng database có sẵn, đọc README để chạy generate/migrate đúng DATABASE_URL.'),
('Chạy giao diện','npm run dev','Mở địa chỉ 127.0.0.1 và port theo APP_ORIGIN. Cookie phiên và kiểm tra Origin phụ thuộc scheme, hostname, port đúng cấu hình.'),
('Chuẩn bị test','npx tsx scripts/prepare-tests.ts\nnpm test','Database hoangyen_test tách dữ liệu test khỏi database local vận hành. Integration test tạo tenant và khách giả. Lệnh kiểm tra không được trỏ tùy tiện tới database của khách sạn thật.'),
('Kiểm tra frontend','npm run typecheck\nnpm run lint\nnpm run test:e2e','Typecheck kiểm tra kiểu, lint kiểm tra quy tắc mã, Playwright kiểm tra hành trình trên trình duyệt. Các lớp kiểm tra này bắt những lỗi khác nhau.'),
('Dựng production','npm run build\ndocker compose up -d --build','Next.js build kiểm tra khả năng đóng gói. Compose chờ database healthy, migration thành công rồi mới khởi động web. App dùng volume PostgreSQL để dữ liệu không phụ thuộc container web.')]:
    h(title);code(cmd);p(explanation)
h('Bài sửa đầu tiên có hướng dẫn')
p('Thử đổi nhãn nút Nhận phòng trong component mà không đổi tên API hoặc RentalType. Chạy dev và xác nhận layout ở desktop/mobile. Sau đó thử thay grace mặc định qua màn hình chính sách. Nhận một lượt mới và so với lượt cũ để thấy snapshot giữ quy tắc khác nhau. Cuối cùng thêm một ca unit test cho đúng ranh giới của grace vừa chọn.')
h('Bài sửa có liên quan nhiều lớp')
p('Muốn thêm phương thức thanh toán phải rà paymentInput và checkoutInput trong validation, select ở UI, label trên invoice, bộ lọc báo cáo, kiểm thử và hợp đồng API. Việc đổi một chuỗi ở dropdown không tự làm backend chấp nhận giá trị mới. Viết danh sách đường đi dữ liệu trước khi sửa giúp tránh nút mới nhưng server luôn trả 400.')

chapter('Debug có phương pháp và các lỗi thường gặp')
table(['Triệu chứng','Kiểm tra đầu tiên','Cách xác minh'],[['401 hoặc quay về login','Cookie có gửi và session còn hạn không?','Đăng nhập lại rồi xem Network, không in token vào log'],['403 khi bấm lưu','Origin có đúng và membership có quyền không?','So APP_ORIGIN với URL, xem permission backend'],['409 lúc nhận phòng','Phòng đã có khách hoặc trùng key/nội dung?','Tải lại sơ đồ, đọc payload và kết quả đã commit'],['500 khi tạo khách','DATA_KEY hợp lệ, database có kết nối không?','Xem loại lỗi đã lọc PII, kiểm tra biến env'],['Không thấy phòng sau đổi cơ sở','Có request cũ ghi đè state mới không?','Theo selection.version và request trong HotelApp'],['Test không mở được browser','Có Chrome hoặc đúng Playwright browser chưa?','Đọc README, kiểm tra PLAYWRIGHT_CHANNEL'],['PDF/source lệch sau sửa code','Artifact có được build lại từ source mới chưa?','Chạy build-learning hoặc script tạo PDF'],['Không đọc được PII sau restore','Có đúng DATA_KEY cũ không?','Thử bản ghi giả trong database phục hồi riêng']],[105,175,195])
p('Một bug thực tế là trường paid không tồn tại khi tắt ghi nợ. FormData.get trả null, mà Number(null)=0. Nếu chỉ so với chuỗi rỗng, frontend vô tình gửi paymentAmount=0 và backend từ chối trả phòng. Cách sửa là kiểm tra cả sự tồn tại của field và giá trị nhập. Bài học là giá trị thiếu, chuỗi rỗng và số 0 là ba trạng thái khác nhau.')
p('Một bug khác xuất hiện khi effect tải membership chạy lặp trong development. Nếu chọn lại cùng hotelId nhưng tăng selection.version, request cũ bị loại trong khi React không tạo effect mới vì ID không đổi. chooseHotel trả sớm khi ID vẫn như cũ. Điều này cho thấy một guard chống response lỗi thời cũng cần phối hợp với vòng đời state.')
p('Dialog được mở bằng state, không có Dialog.Trigger trong cùng cây. Khi đóng, Modal ghi nhớ phần tử mở trước autofocus và chủ động trả focus ở onCloseAutoFocus. Playwright kiểm tra Enter mở, Tab ở trong dialog và Escape quay về thẻ phòng. Lỗi accessibility có thể tồn tại ngay cả khi mọi phép tính đúng.')

# Schema teaching for every actual model.
model_notes={
'StayPricingChange':'Mỗi lần lễ tân đổi gói tạo một mốc startsAt cùng snapshot giá mới. Snapshot nhận phòng gốc được giữ. Khi tính tiền, engine đi lần lượt các mốc để chốt giá từng chặng và cộng vào tổng. expectedChangeId giúp phát hiện lễ tân khác vừa đổi gói.',
'StayCharge':'Khoản phát sinh được lưu độc lập theo từng Stay. Khoản được cộng vào tổng tạm tính ngay sau khi lưu. voidedAt đánh dấu khoản đã bỏ trước khi trả phòng, giúp lịch sử không bị xóa. Checkout đọc các khoản chưa bỏ trong cùng transaction khóa Stay.',
'User':'Danh tính dùng chung giữa các cơ sở. email là khóa tra cứu đăng nhập, passwordHash là kết quả Argon2id. Role nằm ở membership để một người có quyền khác nhau ở hai khách sạn.',
'Session':'Lưu digest của token, userId và hạn dùng. Cookie giữ token ngẫu nhiên, database giữ digest để giảm tác động khi bảng phiên bị lộ.',
'RateLimit':'Đếm yêu cầu theo một khóa và cửa sổ thời gian. Upsert SQL nguyên tử giúp nhiều process cùng dùng bộ đếm.',
'Hotel':'Cấu hình từng cơ sở, timezone, currency, branding, allowDebt và cleaningRequired. invoiceSequence được tăng cùng transaction tạo invoice.',
'HotelMembership':'Bảng nối User-Hotel, có role, permissions và active. Unique hotelId/userId ngăn một người có hai membership mâu thuẫn tại cùng cơ sở.',
'Floor':'Tầng có tên tùy ý, thứ tự và active. Tên là dữ liệu cấu hình, không suy ra bằng cách cắt số phòng.',
'RoomCategory':'Loại phòng vật lý như Phòng thường, Đôi lớn, Đôi nhỏ và P04. Nó xác định nhóm gói giá đủ điều kiện.',
'Room':'Phòng vật lý có tầng, category, sức chứa và tình trạng vận hành. Giá riêng nếu có được chụp vào snapshot lúc nhận khách.',
'Facility':'Danh mục tiện nghi theo khách sạn. Một máy lạnh là tiện nghi vật lý, còn gói Lạnh là lựa chọn tính giá.',
'RoomFacility':'Bảng nối Room-Facility. Khóa ghép ngăn thêm cùng một tiện nghi hai lần cho một phòng.',
'PricingPlan':'Giữ tên gói, giá và cờ cho phép ba loại thuê. version tăng khi sửa gói. Lượt đang ở dùng snapshot cũ.',
'RoomCategoryPricingPlan':'Bảng nối loại phòng với gói đủ điều kiện. API phải kiểm tra lựa chọn của client nằm trong quan hệ này.',
'RentalPolicy':'Chính sách có version cho grace, overtime, hạn trả qua đêm và ngưỡng chuyển gói. Lưu policy mới tạo phiên bản tiếp theo.',
'Customer':'Khách riêng từng hotel. Identity và phone được mã hóa, HMAC dùng tìm chính xác. Họ tên dùng tìm không phân biệt hoa/thường.',
'Stay':'Một lượt lưu trú có thể chuyển qua nhiều phòng. roomId là phòng hiện tại hoặc cuối cùng, RoomMove giữ vị trí trước đó. Chứa thời gian, loại thuê và status; partial unique index chỉ áp dụng ACTIVE.',
'RoomMove':'Sự kiện chuyển phòng có fromRoomId, toRoomId, startsAt và movedBy. Quan hệ ghép hotelId bảo vệ tenant. Ghi cùng transaction với đổi snapshot giá và cập nhật Stay.roomId.',
'StayGuest':'Nối nhiều khách với một Stay, có primary cho khách chính. Khách quay lại có thể xuất hiện ở nhiều hàng lịch sử.',
'StayPriceSnapshot':'Một snapshot cho một Stay, JSON chứa tariff và quy tắc đã chốt. JSON giúp giữ trọn dữ liệu phiên bản tại thời điểm nhận.',
'Invoice':'Một hóa đơn tối đa cho mỗi Stay. Giữ tổng, giảm giá, người lập và snapshot khách sạn. Total khác tổng đã thu.',
'InvoiceItem':'Các dòng cấu thành hóa đơn. Tiền phòng, giờ tiếp, phụ thu, khoản phát sinh và giảm giá đều có mô tả và amount.',
'Payment':'Một lần ghi nhận tiền vào một invoice. Có thời điểm, method và người thu. Nhiều Payment hỗ trợ thu nợ nhiều lần.',
'AuditLog':'Ghi actor, action, entity và thời điểm. Nội dung log tránh chép giấy tờ hoặc payload có dữ liệu cá nhân.',
'Idempotency':'Kết quả của một thao tác theo hotelId/key, kèm operation và requestHash. Dùng để phân biệt retry với giao dịch khác.',
'RoomAvailability':'Lịch sử những khoảng phòng hoạt động. Trigger đóng/mở khoảng khi active thay đổi, phục vụ công suất quá khứ.'}
chapter('Đọc toàn bộ schema - 26 model thực tế')
p('Sơ đồ quan hệ cốt lõi. Nhãn 1-n nghĩa là một bản ghi bên trái có thể liên quan nhiều bản ghi bên phải. Stay và Invoice là 1-0..1. Các đường nối mô tả quan hệ lưu trong schema, còn phạm vi hotelId phải được giữ xuyên suốt các quan hệ ghép.')
d=Drawing(475,285)
nodes={'Floor':(0,225),'RoomCategory':(165,225),'Room':(0,140),'Stay':(165,140),'Invoice':(330,140),'Payment':(330,55),'StayGuest':(165,55),'Customer':(0,55),'Snapshot':(330,225)}
for a,b,label in [('Floor','Room','1-n'),('RoomCategory','Room','1-n'),('Room','Stay','1-n'),('Stay','Invoice','1-0..1'),('Invoice','Payment','1-n'),('Customer','StayGuest','1-n'),('Stay','StayGuest','1-n'),('Stay','Snapshot','1-0..1')]:
    ax,ay=nodes[a];bx,by=nodes[b];d.add(Line(ax+62,ay+14,bx+62,by+14,strokeColor=colors.HexColor('#999999')))
    d.add(String((ax+bx)/2+63,(ay+by)/2+20,label,fontName='VN',fontSize=7,fillColor=colors.HexColor('#615b60')))
for name,(x,y) in nodes.items():
    d.add(Rect(x,y,125,29,rx=4,fillColor=colors.white,strokeColor=colors.HexColor('#91425d')))
    d.add(String(x+62,y+10,name,fontName='VNB',fontSize=9,textAnchor='middle'))
story.append(d)
p('Snapshot trong sơ đồ là model StayPriceSnapshot. Một Stay có một snapshot được tạo trong luồng nhận phòng. Unique constraint chỉ đảm bảo tối đa một snapshot, còn service bảo đảm tạo snapshot khi tạo Stay. Tương tự, một Stay ACTIVE chưa có Invoice, Invoice được tạo khi checkout thành công.')

schema=(ROOT/'prisma/schema.prisma').read_text()
for name,body in re.findall(r'model (\w+) \{(.*?)\n\}',schema,re.S):
    h(name);p(model_notes[name]);code('model '+name+' {'+body+'\n}')
    rows=[]
    for line in body.splitlines():
        m=re.match(r'\s*(\w+)\s+(String|Int|Boolean|DateTime|Json)(\[\]|\?)?(.*)',line)
        if m:
            field,typ,optional,attrs=m.groups()
            role=''
            if field=='hotelId':role='Phạm vi khách sạn, phải đi cùng query và quan hệ tenant.'
            elif '@id' in attrs:role='Định danh bản ghi.'
            elif field.endswith('Id'):role='Liên kết hoặc định danh liên quan, xem @relation và khóa ghép.'
            elif 'Encrypted' in field:role='Ciphertext. Chỉ giải mã trong thao tác được cấp quyền.'
            elif 'Hash' in field:role='Giá trị băm phục vụ xác thực hoặc tra cứu theo đúng cơ chế của trường.'
            elif typ=='DateTime':role='Mốc thời gian. Chuyển timezone lúc tính nghiệp vụ/hiển thị.'
            elif typ=='Int':role='Số nguyên, kiểm tra phạm vi và ý nghĩa tiền/số đếm trong service.'
            elif typ=='Boolean':role='Cờ trạng thái hoặc quyền lựa chọn.'
            elif typ=='Json':role='Dữ liệu có cấu trúc, đọc type và nơi tạo dữ liệu trong service.'
            else:role='Giá trị nghiệp vụ, đọc Zod và service để biết tập giá trị hợp lệ.'
            rows.append([field,typ+(' tùy chọn' if optional=='?' else ''),role])
    table(['Trường','Kiểu','Cách hiểu'],rows,[135,95,245])
p('Đọc quan hệ ghép theo cả danh sách fields và references. Ví dụ Room → Floor dùng floorId cùng hotelId trỏ tới id cùng hotelId. Chỉ có một hotelId trên mỗi hàng chưa đủ chứng minh tenant isolation, điều kiện query và khóa ngoại phải giữ cùng phạm vi. Các model audit/idempotency giữ một số ID như dữ liệu sự kiện, vì vậy hãy kiểm tra schema thực trước khi kết luận mọi trường kết thúc bằng Id đều là foreign key.')

walks=[
('src/domain/pricing/engine.ts','deadlineFor','Đầu vào là check-in, rental type, timezone và giờ trả qua đêm. Đầu ra là Date hoặc null. HOURLY không có deadline cố định. DAILY cộng 24 giờ bằng Instant. OVERNIGHT chuyển sang local time rồi cộng một ngày lịch và đặt lại giờ. Hãy theo nhánh if theo đúng loại thuê trước khi đọc Temporal.'),
('src/domain/pricing/engine.ts','calculatePrice','Đọc theo chuỗi elapsedMs → elapsedMinutes → chọn tariff/rentalType → deadline → billableHours/overdueMinutes → fee → total. Giá trị converted chỉ bật khi đủ số phút của ngưỡng và có policy snapshot. Kết quả trả cả biến trung gian để giải thích hóa đơn. Phần này là nguồn chuẩn của mọi phép tính trong ứng dụng.'),
('src/domain/pricing/engine.ts','pricingStatus','Status được suy ra từ engine và mốc thời gian. Thuê giờ có GRACE tại mỗi ranh giới giờ, qua phút ân hạn thì OVERDUE mang nghĩa sang bậc tính tiền. Theo ngày/đêm, OVERDUE là vượt deadline cộng grace. Trạng thái billing không phải một field tùy ý mà lễ tân sửa trên Room.'),
('src/domain/pricing/engine.ts','localRange','PlainDate là ngày địa phương chưa phải instant. Hai mốc đầu ngày được chuyển sang UTC. Ngày cuối được cộng một ngày trước khi query lt end. Nhờ vậy không phải đoán 23:59:59.999 và không bỏ mất phần giây cuối ngày.'),
('src/server/security.ts','encrypt','Khóa DATA_KEY phải hợp lệ trước khi mã hóa. Mỗi lần sinh IV ngẫu nhiên 12 byte. AES-GCM tạo ciphertext và authentication tag. Dữ liệu lưu ghép IV, tag và ciphertext. IV cần khác nhau cho mỗi lần mã hóa dưới cùng khóa.'),
('src/server/security.ts','decrypt','Tách IV và tag theo đúng vị trí đã ghép, rồi giải mã và xác minh tag. Nếu khóa sai hoặc dữ liệu bị sửa, final ném lỗi. Đừng chuyển lỗi đó thành một số giấy tờ rỗng vì sẽ che giấu sự cố khóa hoặc dữ liệu.'),
('src/server/security.ts','lookupHash','HMAC nhận secret key và chuỗi hotelId kết hợp giá trị được chuẩn hóa. Cùng một số điện thoại ở hai khách sạn cho hai hash khác nhau. Đây là chỉ mục tra cứu chính xác, không phải ciphertext để giải mã.'),
('src/server/security.ts','currentUser','Cookie hy_session chứa token. digest token dùng tra Session rồi kiểm tra expiresAt và user.active. Trả User đã xác thực cho bước authorize. Có cookie chưa đủ nếu token không tồn tại hoặc đã hết hạn.'),
('src/server/security.ts','authorize','Tìm membership theo hotelId/userId, kiểm tra active và permission. OWNER vượt qua giới hạn permission trong cơ sở mình. Kết quả context chứa user, member, hotel và hotelId cho các lớp sau. Đây là ranh giới mà client không được tự dựng.'),
('src/server/security.ts','rateLimit','Xóa bộ đếm hết hạn rồi dùng INSERT ON CONFLICT để cập nhật nguyên tử. CASE quyết định mở cửa sổ mới hay cộng count. Sau khi database trả count, vượt maximum thì ném 429. Một biến JavaScript trong RAM sẽ không phối hợp được nhiều process.'),
('src/server/security.ts','login','Giới hạn tần suất theo email, tìm tài khoản, kiểm tra Argon2id rồi tạo session token ngẫu nhiên. Database chỉ lưu digest. Cookie có thời hạn 12 giờ, HttpOnly, SameSite và Secure theo môi trường. APP_ORIGIN và HTTPS là cấu hình vận hành cần khớp.'),
('src/server/security.ts','checkOrigin','Chỉ bỏ qua GET/HEAD. Request ghi phải có Origin chính xác và Content-Type application/json. Đây là bảo vệ CSRF cho API dùng cookie. Nó không thay thế xác thực hoặc kiểm tra quyền của từng nghiệp vụ.'),
('src/server/repositories.ts','lockRoom','SELECT FOR UPDATE giới hạn theo cả id và hotelId. Không có hàng thì trả 404. Query tiếp lấy floor, category và plans đủ điều kiện. Lock gắn với transaction hiện tại nên service phải truyền đúng tx thay vì gọi qua db bên ngoài.'),
('src/server/repositories.ts','findCustomers','Tìm tên hoặc hash của số điện thoại/giấy tờ trong tenant. Trước khi trả, loại ciphertext và hash khỏi object, chỉ giữ phần che cùng số lượt. Việc giải mã để lấy hậu tố diễn ra server-side, danh sách client không nhận ciphertext.'),
('src/server/services.ts','snapshotFor','Khóa cấu hình để đọc currency/timezone nhất quán với thao tác thay cấu hình. Khóa Room, kiểm tra active của phòng/tầng/loại và eligibility của plan. Ghép giá chung hoặc custom price rồi policy version thành snapshot. Chỉ thêm conversion khi gói đích phù hợp với category.'),
('src/server/services.ts','idempotent','Nhận context, key, operation, payload và callback work. Validate key, băm nội dung, khóa advisory theo tenant/key. Nếu đã có kết quả thì kiểm tra operation/hash và trả lại. Nếu chưa có thì chạy work, lưu response trong cùng transaction và commit. Lỗi ở work khiến cả nghiệp vụ lẫn key chưa được ghi.'),
('src/server/services.ts','saveCustomer','Nếu có id thì tìm Customer đúng tenant. Nếu là khách mới, parse dữ liệu, tính identityHash và upsert theo hotelId/hash. Dữ liệu PII được mã hóa trước khi ghi. Returning guest được tái sử dụng thay vì tạo khách trùng mỗi lần ở.'),
('src/server/services.ts','checkIn','Parse đầu vào trước khi làm nghiệp vụ. idempotent bao toàn bộ transaction. Từ snapshotFor đi tới kiểm tra ACTIVE, capacity và guest trùng. Ghi Stay với nested guests và snapshot, cập nhật lastVisit rồi audit. createdBy lấy từ context server.'),
('src/server/services.ts','checkout','Kiểm tra quyền discount trước transaction. Khóa Stay, trả Invoice cũ nếu có, khóa Room và tính engine bằng snapshot. Cộng extras, trừ discount, đọc chính sách nợ và tăng sequence. Tạo invoice/items/payments, đóng Stay, đặt READY/CLEANING và audit. Đọc từng return/throw để biết đường nào thực sự commit.'),
('src/server/services.ts','recordPayment','Khóa Invoice để số dư được đọc tuần tự. Cộng Payment hiện có, tính remaining rồi từ chối amount lớn hơn remaining. Ghi Payment và audit cùng transaction idempotent. Đây là nơi ngăn hai lễ tân thu vượt khoản nợ khi cùng thao tác.'),
('src/server/services.ts','roomDashboard','Đọc rooms, floor/category, facilities và Stay ACTIVE trong tenant. Với mỗi phòng đang ở, gọi engine bằng snapshot. Suy ra AVAILABLE, OCCUPIED, GRACE, OVERDUE, CLEANING, MAINTENANCE hoặc INACTIVE. UI nhận estimate để hiển thị nhưng không trở thành nguồn quyết định hóa đơn.'),
('src/server/services.ts','reports','Chuyển date range sang UTC, lọc Payment theo thời điểm thu và Invoice theo thời điểm phát hành. Tính phần giao của Stay với kỳ để có occupiedMs. Lấy RoomAvailability cho mẫu số công suất. Group các Payment theo ngày local, phòng và rental type. Hãy kiểm tra mỗi bộ lọc tác động vào tập dữ liệu nào.'),
('src/server/services.ts','initializeHotel','Tạo hotel, owner membership, policy, category và plan mặc định trong transaction. Gán plan cho category qua bảng nối. Nếu withRooms=true mới tạo ba tầng và 24 phòng. Cơ sở mới qua web có danh mục/giá mẫu để chủ tự tạo phòng theo thực tế.')]
chapter('Walkthrough các hàm lõi bằng source thật')
for file,name,explanation in walks:
    h(name);p(explanation);excerpt(file,name)
    p('Cách tự đọc tiếp. Đánh dấu câu lệnh đọc dữ liệu, câu lệnh quyết định nhánh và câu lệnh ghi. Nếu có throw, ghi rõ điều kiện lỗi. Nếu có await, xác định tác vụ bên ngoài được chờ. Nếu có tx, kiểm tra thao tác đó nằm trong cùng transaction. Dùng một ví dụ phòng 207 và ghi giá trị biến trung gian ra giấy trước khi chạy.')

chapter('Bản đồ frontend và vòng đời tương tác')
table(['File','Trách nhiệm','Dữ liệu đi qua'],[['app/page.tsx','Kiểm tra phiên trước khi render màn hình chính','User session → HotelApp'],['components/hotel-app.tsx','Chọn tenant, tải config/dashboard, điều phối view và dialog','membership → selection → API → state'],['components/stay-dialog.tsx','Form nhận/trả, quote, khách cùng ở, extras và discount','Room + Config → request payload'],['components/operations.tsx','Khách, hóa đơn và báo cáo','query/filter → danh sách/thu nợ'],['components/admin.tsx','Cấu hình phòng, giá, cơ sở và nhân viên','form → scoped mutation'],['components/ui/dialog.tsx','Portal, focus trap và khôi phục focus','opener → modal → opener'],['lib/client.ts','HTTP helper, format tiền/thời gian và nhãn','response JSON → typed caller']],[170,155,150])
p('HotelApp tải memberships rồi chọn hotelId đã lưu hoặc cơ sở đầu tiên có quyền. selection.version tăng khi đổi sang cơ sở khác. refresh chỉ đưa response vào state nếu version vẫn đúng, giúp response chậm của A không xuất hiện sau khi người dùng chọn B. chooseHotel bỏ qua ID không đổi để tránh tạo version mới mà không kích hoạt lần tải tương ứng.')
p('StayDialog giữ một idempotency key cho một lần mở form. Đổi rental type hoặc planId làm effect tải quote mới. Quote cũ được xóa để không xác nhận khi đang chờ giá mới. Khi submit, server vẫn kiểm tra eligibility và giá một lần nữa. Field planned checkout thuê giờ được chuyển từ timezone thiết bị sang ISO và chỉ có ý nghĩa dự kiến.')
p('Khi nhận/trả thành công, run thông báo và refresh dữ liệu. Dashboard poll 15 giây để các máy lễ tân thấy thay đổi. Các state loading/error/busy cung cấp phản hồi và tránh bấm lặp trong một tab. Chống gửi lặp đáng tin cậy vẫn nằm ở API và database vì một người có thể mở nhiều tab hoặc máy.')
p('CSS dùng grid cho phòng và media query đổi bố cục. Tên phòng dài cần overflow-wrap:anywhere ở đúng phần tử, còn bảng có vùng cuộn ngang riêng. Che overflow của cả trang có thể làm mất nội dung và che bug. Bộ kiểm thử đo scrollWidth so với viewport để phát hiện tràn ngang.')

chapter('Giao diện Luxury Rose, chuyển phòng và gia hạn')
p('Mục tiêu của màn hình lễ tân là đọc nhanh phòng nào sẵn sàng, phòng nào có khách và thao tác ngay tại phòng. Vì vậy trang mặc định là sơ đồ nhóm theo tầng, còn thông tin doanh thu nằm ở trang riêng. Nền gần trắng và bề mặt trắng giúp trạng thái màu có nghĩa rõ ràng.')
h('Vận hành một cơ sở, dọn phòng và bảo trì')
p('Giao diện phục vụ một cơ sở, sidebar bỏ phần chọn và tạo thêm cơ sở. Vận hành có lịch Ngày/Tuần theo từng phòng, lọc tầng, điều hướng thời gian và cuộn ngang. Lịch dùng các lượt ở thực tế trong tenant và chia theo RoomMove. Giờ hẹn có viền nét đứt. Dữ liệu trên lịch không tạo đặt phòng tương lai.')
p('Checkout luôn ghi operationalStatus CLEANING trong cùng transaction. Phòng chờ dọn không nhận khách cho đến khi lễ tân xác nhận đã dọn. Endpoint POST rooms/{id}/status nhận READY, CLEANING hoặc MAINTENANCE và Idempotency-Key, khóa Room và từ chối nếu còn Stay ACTIVE. Thao tác bảo trì chỉ đổi tình trạng và ghi audit, không tạo Stay, Invoice hay Payment. Test kiểm tra số hóa đơn trước/sau bảo trì và chặn bảo trì khi phòng có khách.')
h('Đọc giao diện theo lớp')
table(['Lớp','Source và nhiệm vụ'],[['Điều phối','HotelApp chọn cơ sở, tải config/dashboard, chuyển view và refresh sau mutation.'],['Sơ đồ','RoomBoard nhận rooms và config. Các bộ lọc thay đổi tập hiển thị, không sửa dữ liệu server.'],['Thời gian','useNow tạo interval một giây và dọn interval khi unmount. liveRoom dùng Pricing Engine chung để tính lại ước tính.'],['Ngăn chi tiết','StayDialog dùng Modal variant drawer. Radix giữ focus và Escape. Panel điều hướng giữa lưu trú, dịch vụ và thanh toán.'],['Hành động','StayActions dựng payload chuyển phòng/gia hạn, xem quote và gửi xác nhận có idempotency key.']],[115,360])
h('Bố cục sơ đồ phòng')
p('Đầu trang có nút Thêm phòng dành cho người có quyền quản trị phòng. Bốn ô thống kê hiển thị tổng số phòng, số phòng đang có khách, sẵn sàng và chờ dọn. Tìm theo số phòng hoặc tên khách, dùng bộ lọc nhanh hoặc mở Bộ lọc chi tiết để chọn tầng, loại phòng và cách hiển thị. Thẻ phòng có nhãn loại ở đầu, số phòng lớn và dấu trạng thái. Phòng đang ở dùng nền rose nhạt và chữ cái đầu của tên khách.')
h('Design token và cấu hình')
table(['Token','Giá trị','Vai trò'],[['Primary','#91425D','Nút chính và số tiền, có thể đổi theo cơ sở'],['Secondary','#C987A1','Điểm nhấn phụ và viền'],['Accent','#F4DDE5','Nền rose nhạt'],['Background','#FAF7F8','Nền không gian làm việc'],['Surface','#FFFFFF','Thẻ, sidebar và drawer'],['Text','#30252C','Chữ chính']],[105,100,270])
p('Be Vietnam Pro được host cục bộ nên không phải gọi máy chủ font khi sử dụng. Lucide cung cấp icon nhất quán. Màu trạng thái đi kèm chữ và chấm, tránh yêu cầu người dùng chỉ phân biệt bằng màu. Grid đổi số cột theo độ rộng. Không tăng cỡ thẻ hay thêm animation khi hover.')
h('Một ca chuyển phòng qua từng bước')
flow(['Chọn phòng đích, gói và loại thuê mới','Xem move-quote theo thời điểm server','Xác nhận move với expectedChangeId và cùng key retry','Khóa cấu hình, Stay và hai Room theo thứ tự ID','Chốt snapshot cũ, ghi snapshot mới và RoomMove','Cập nhật Stay.roomId, trả phòng cũ READY/CLEANING','Commit, refresh sơ đồ và tiếp tục cùng lượt ở'])
p('RoomMove mô tả vị trí vật lý, còn StayPricingChange mô tả cách tính tiền. Hai lịch sử liên quan nhưng phục vụ mục đích khác nhau. Nếu chỉ thay roomId, báo cáo sẽ hiểu sai rằng khách ở phòng cuối từ lúc nhận phòng. Hệ thống chia thời gian theo RoomMove trước khi tính công suất từng phòng.')
p('Chuyển phòng mở chặng giá mới độc lập. Ví dụ quạt ở phòng A đúng một giờ là 50.000, chuyển sang phòng B chọn lạnh theo giờ thì chặng B có giờ đầu mới 60.000, tổng tại lúc chuyển là 110.000. Snapshot tại lần chuyển có restartHourlyCycle. Khi đổi quạt/lạnh tại cùng một phòng, hệ thống tiếp tục dùng các mốc giờ đã có, nên ví dụ quạt một giờ rồi lạnh thêm một giờ vẫn là 50.000 + 20.000 = 70.000. Hai thao tác không dùng chung ý nghĩa tính giờ.')
p('Chặng ngày/đêm trước khi đổi được chốt theo giờ theo quy tắc đã xác nhận. Gói ngày/đêm mới bắt đầu ở mốc chuyển. Quote chỉ xem trước; máy chủ lấy lại thời điểm khi xác nhận. Dữ liệu khách, khoản phát sinh và giờ hẹn vẫn nằm trên cùng Stay. Không tạo Payment hoặc Invoice tại lần chuyển.')
h('Gia hạn dự kiến khác với đổi gói')
p('plannedCheckout là lời hẹn để lễ tân theo dõi, deadline là hạn tính phí từ snapshot. extend chỉ sửa plannedCheckout. Nhờ vậy kéo dài lời hẹn không âm thầm bỏ phụ thu. Muốn đổi từ giờ sang ngày/đêm, dùng chức năng đổi gói và xem tiền trước khi xác nhận.')
p('Payload extend chứa expectedPlannedCheckout để phát hiện hai người cùng sửa. Nếu người khác đã cập nhật, server trả 409. Giờ mới phải lớn hơn giờ hẹn hiện tại và thời điểm server. Client đổi datetime-local từ timezone cơ sở thành ISO trước khi gửi.')
h('Công suất và doanh thu sau chuyển')
p('Một lượt ở có thể gồm A từ 08:00 đến 09:00 và B từ 09:00 đến 11:00. Công suất A nhận một giờ, B nhận hai giờ. Số nhận/trả toàn cơ sở vẫn là một lượt. Doanh thu theo phòng hiện gán toàn hóa đơn vào phòng cuối, chưa phân bổ doanh thu theo chặng. Bộ lọc loại thuê tiếp tục dùng loại cuối cùng. Đây là phạm vi thực tế của báo cáo, cần nêu rõ khi đọc số liệu.')
h('Kiểm chứng UI và nghiệp vụ')
p('Kiểm thử browser chạy trên database test riêng, tạo đầy đủ phòng đang ở, ân hạn, quá hạn, chờ dọn và bảo trì. Ảnh chụp ở 1440, 900 và 390 pixel dùng để xem lại typography, khoảng cách và căn chỉnh. Test đo scrollWidth, vị trí drawer, focus và đồng hồ tăng theo thời gian. Unit/integration kiểm tra chốt chặng, idempotency, phòng có khách, tenant, lịch sử công suất và chỉnh giờ hẹn đồng thời.')

chapter('Bài tập tổng hợp và lời giải định hướng')
exercises=[('Tính giá và giữ lịch sử','Một lượt lạnh nhận 08:00, trả 10:11. Chủ sửa firstHour từ 60.000 thành 90.000 lúc 09:00. Tổng bao nhiêu?','Snapshot vẫn là 60.000 và subsequentHour 20.000. 131 phút cho 3 giờ tính phí. Tổng 100.000. Gói hiện tại đã thay đổi không thay snapshot cũ.'),('Tách tenant','Người dùng có session hợp lệ tại A, gửi roomId của B qua endpoint A. Vì sao chỉ kiểm tra id tồn tại là thiếu?','Query phải giới hạn hotelId A và membership A. Room B không được tìm thấy trong phạm vi đó. Khóa ngoại ghép bổ sung bảo vệ liên kết giữa các bảng.'),('Phân biệt doanh thu','Hóa đơn 200.000, thu hôm nay 70.000, còn nợ 130.000. Mai thu hết. Báo cáo từng ngày ra sao?','Collected hôm nay 70.000, ngày mai 130.000. Invoice total giữ 200.000. Outstanding hiện tại trở về 0 sau khoản thu cuối. Estimated của lượt đã trả không còn được cộng vào active stays.'),('Retry sau timeout','Client không nhận response checkout. Có nên tạo key mới và thêm một Payment thủ công ngay không?','Giữ key và payload để retry. API trả kết quả đã lưu nếu commit trước đó. Kiểm tra Invoice/Payment trước khi tạo bất kỳ giao dịch mới nào. Không suy luận timeout đồng nghĩa rollback.'),('Test biên','Viết ba thời điểm để kiểm tra grace 10 phút quanh giờ đầu.','09:10:00 và 09:10:59 vẫn 60.000 cho check-in 08:00. 09:11:00 là 80.000. Chuẩn hóa xuống phút hoàn tất diễn ra trước ceil.'),('Phân tích race','Bỏ FOR UPDATE nhưng giữ partial unique index thì có thể có hai Stay ACTIVE không?','Unique index vẫn chặn lần ghi vi phạm. Nhưng đường xử lý có thể chuyển từ AppError có thông điệp nghiệp vụ sang lỗi constraint. Row lock giúp đọc lại trạng thái có trật tự và phản hồi rõ hơn.'),('Mở rộng an toàn','Muốn thêm phương thức CARD cần kiểm tra nơi nào?','Validation ở checkout/payment, select UI, label invoice, filter báo cáo, API docs và tests. Ghi nhận thẻ thủ công khác với tích hợp cổng thẻ thật, cần xác định hành vi mong muốn trước khi viết giao tiếp bên ngoài.'),('Khôi phục','Có dump database nhưng thiếu DATA_KEY thì còn xem được gì?','Schema và dữ liệu không mã hóa có thể restore. Ciphertext CCCD/phone không đọc lại được bằng khóa khác. Backup cần quản lý khóa riêng cùng khả năng phục hồi đã thử.'),('Tự giải thích kiến trúc','Vì sao không gọi Prisma ngay trong nút nhận phòng ở client?','Client không được giữ credentials database và không phải nơi thực thi quyền/transaction đáng tin cậy. API nhận request đã xác thực rồi service phối hợp nghiệp vụ. Domain thuần có thể test mà không phụ thuộc UI.'),('Điều tra lỗi 403','Lễ tân đã login nhưng lưu gói giá nhận 403. Cần sửa SQL ngay không?','Đọc permission và Origin trước. Session chỉ chứng minh danh tính. Giá cần pricing, settings cần quyền riêng. Đổi UI không làm server tự cấp quyền.')]
for title,question,answer in exercises:h(title);p(question);p('Lời giải. '+answer,'NoteVN')

chapter('Từ vựng tra nhanh và checklist năng lực')
glossary=[('API','Giao diện để phần mềm trao đổi theo một hợp đồng.'),('Authentication','Xác định danh tính từ session hợp lệ.'),('Authorization','Kiểm tra được phép làm gì ở tenant cụ thể.'),('Callback','Hàm được truyền vào hàm khác để gọi ở thời điểm thích hợp.'),('Commit / rollback','Chốt toàn bộ thay đổi hoặc hủy tập thay đổi trong transaction.'),('Constraint','Ràng buộc do database thực thi.'),('Context','Dữ liệu server đã xác thực về user, membership và hotel.'),('DTO / payload','Hình dạng dữ liệu được truyền giữa các lớp hoặc qua HTTP.'),('Foreign key','Liên kết bắt buộc tới một hàng hợp lệ ở bảng khác.'),('Grace period','Khoảng ân hạn trước khi bậc tính tiền hoặc phụ thu thay đổi.'),('Hash / HMAC','Biến đổi một chiều, HMAC dùng thêm secret key.'),('Idempotency','Lặp cùng yêu cầu vẫn giữ cùng tác dụng nghiệp vụ.'),('Index','Cấu trúc hỗ trợ truy vấn hoặc ràng buộc duy nhất.'),('Migration','Phiên bản thay đổi cấu trúc database.'),('ORM','Công cụ ánh xạ thao tác code với database quan hệ.'),('Primary key','Định danh duy nhất của một hàng.'),('Race condition','Kết quả phụ thuộc thứ tự tác vụ chạy chồng nhau.'),('Repository','Nơi đóng gói truy vấn dữ liệu với phạm vi rõ ràng.'),('Session','Trạng thái đăng nhập được giữ ở server.'),('Snapshot','Bản chụp dữ liệu áp dụng tại một thời điểm nghiệp vụ.'),('Tenant','Đơn vị khách sạn có dữ liệu và quyền truy cập riêng.'),('Timezone','Quy tắc chuyển instant sang giờ/ngày địa phương.'),('Transaction','Nhóm thay đổi được cam kết như một đơn vị.'),('Validation','Kiểm tra dữ liệu đầu vào lúc chương trình chạy.'),('Volume','Dữ liệu lưu bền độc lập với container web.')]
table(['Thuật ngữ','Ý nghĩa'],glossary,[125,350])
p('Bạn đã nắm nền tảng khi tự vẽ được check-in, chỉ đúng model Room và Stay, tính đúng bốn mốc 70/71 và 30/31 phút, giải thích được snapshot, biết vì sao thiếu hotelId nguy hiểm, đọc được một test concurrency, chỉ ra dữ liệu thực thu khác total và dựng lại app bằng README. Bước tiếp theo là chọn một thay đổi nhỏ, tự viết tiêu chí chấp nhận, sửa đúng lớp rồi chứng minh bằng test và trình duyệt.')

chapter('Phụ lục source đầy đủ để đối chiếu')
p('Các file dưới đây được đọc nguyên văn từ repository khi tạo PDF, có số dòng. Khối code dài tự xuống trang và xuống dòng theo khổ giấy, vì vậy đối chiếu theo số dòng bên trái. Dòng tiếp diễn không có số mới. Tài liệu không chứa .env, dữ liệu khách, file backup hoặc Prisma Client sinh tự động. Generated client có thể tạo lại từ schema bằng npm run db:generate.')
files=['src/domain/pricing/engine.ts','src/server/services.ts','src/server/security.ts','src/server/repositories.ts','src/app/globals.css','src/app/inventory.css','src/app/page.tsx','src/app/layout.tsx','src/app/login/page.tsx','src/app/api/[...path]/route.ts','src/app/invoices/[id]/page.tsx','src/components/hotel-app.tsx','src/components/room-board.tsx','src/components/operations-timeline.tsx','src/components/stay-actions.tsx','src/hooks/use-now.ts','src/components/stay-dialog.tsx','src/components/operations.tsx','src/components/admin.tsx','src/components/ui/button.tsx','src/components/ui/dialog.tsx','src/components/print-button.tsx','src/lib/client.ts','src/lib/types.ts','src/server/api.ts','src/server/validation.ts','src/server/db.ts','prisma/seed.ts','prisma/migrations/202611300001_initial/migration.sql','prisma/migrations/202611300002_room_availability/migration.sql','prisma/migrations/202611300003_stay_charges/migration.sql','prisma/migrations/202611300004_pricing_changes_customer_deletion/migration.sql','prisma/migrations/202611300005_room_moves_rose_brand/migration.sql','prisma/migrations/202611300006_cleaning_default/migration.sql','tests/pricing.test.ts','tests/integration.test.ts','tests/e2e/hotel.spec.ts','Dockerfile','docker-compose.yml','next.config.ts','prisma.config.ts','vitest.config.ts','playwright.config.ts','package.json','scripts/setup-local.sh','scripts/prepare-tests.ts','scripts/create-owner.ts','scripts/backup.sh','scripts/restore-check.ts','.github/workflows/ci.yml']
for file in files:
    h(file);code((ROOT/file).read_text())
chapter('Tài liệu vận hành và nguồn đối chiếu')
for file in ['README.md','docs/ARCHITECTURE.md','docs/API.md','docs/DEPLOYMENT.md','docs/DESIGN.md']:
    h(file)
    for block in (ROOT/file).read_text().split('\n\n'):p(block,'SmallVN')
h('Dấu vết phiên bản source')
rows=[]
for file in files+['src/domain/pricing/engine.ts','src/server/services.ts','src/server/security.ts','src/server/repositories.ts','prisma/schema.prisma']:
    rows.append([file,hashlib.sha256((ROOT/file).read_bytes()).hexdigest()[:16]])
table(['File','SHA-256, 16 ký tự đầu'],rows,[340,135])
p('Các mô tả kỹ thuật dùng source thực và tài liệu Next.js được đóng gói cùng phiên bản cài tại node_modules/next/dist/docs. Khi source thay đổi, số dòng và hash thay đổi. Chạy lại script tạo sách để cập nhật bản đối chiếu, đồng thời kiểm tra test/build của phiên bản mới.')
doc=Book(str(OUT),pagesize=(595.28,841.89),rightMargin=55,leftMargin=55,topMargin=56,bottomMargin=58,title='Hoàng Yến - Giáo trình toàn bộ project cho entry level',author='Hoàng Yến Project')
frame=Frame(doc.leftMargin,doc.bottomMargin,doc.width,doc.height,id='normal',leftPadding=0,rightPadding=0,topPadding=0,bottomPadding=0)
doc.addPageTemplates(PageTemplate(id='book',frames=frame,onPage=footer));doc.multiBuild(story)
print(OUT)
