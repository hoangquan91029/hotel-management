import { modules } from "./content";
import {
  calculatePrice,
  deadlineFor,
  type PriceSnapshot,
} from "../../src/domain/pricing/engine";
import { Temporal } from "@js-temporal/polyfill";
declare const __SOURCES__: Record<string, string>;
declare const __MODELS__: { name: string; code: string; relations: string[] }[];
declare const __BUILD_DATE__: string;
const sources = __SOURCES__;
const root = document.querySelector<HTMLDivElement>("#course")!;
const escape = (value: unknown) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const $ = (id: string) => document.getElementById(id)!;
let moduleIndex = 0;
let timer: ReturnType<typeof setInterval> | undefined;
let progress: number[] = [];
try {
  progress = JSON.parse(localStorage.getItem("hy-course-progress") ?? "[]");
  document.documentElement.dataset.theme =
    localStorage.getItem("hy-course-theme") ?? "light";
} catch {}
function button(
  label: string,
  action: () => void,
  parent: HTMLElement,
  className = "",
) {
  const b = document.createElement("button");
  b.textContent = label;
  b.className = className;
  b.onclick = action;
  parent.append(b);
  return b;
}
function codeView(file: string, element: HTMLElement, highlight = "") {
  const content =
    sources[file] ?? "Mã được đóng gói khi chạy npm run learn:build.";
  const imports = [...content.matchAll(/from ['"](.+?)['"]/g)].map((m) => m[1]);
  const callers = Object.entries(sources)
    .filter(
      ([key, value]) =>
        key !== file &&
        value.includes(
          file
            .split("/")
            .at(-1)!
            .replace(/\.tsx?$/, ""),
        ),
    )
    .map(([key]) => key);
  const layer = file.includes("/domain/")
    ? "Domain · quy tắc thuần"
    : file.includes("/server/")
      ? "Backend · dữ liệu và nghiệp vụ"
      : file.includes("prisma/")
        ? "Database · schema và ràng buộc"
        : file.includes("tests/")
          ? "Verification · dữ liệu vào và kết quả mong đợi"
          : file.includes("components/")
            ? "Presentation · props, state và sự kiện"
            : "Runtime · cấu hình và triển khai";
  element.innerHTML = `<div class="code-meta"><strong>${escape(file)}</strong><p>${layer}</p><p>Dependency · ${escape(imports.join(", ") || "Không có import ngoài")}</p><p>Được tham chiếu bởi · ${escape(callers.join(", ") || "Entrypoint hoặc file cấu hình")}</p><p>Đầu vào / đầu ra · ${file.includes("engine") ? "Snapshot giá + timestamp → chi tiết phí." : file.includes("services") ? "Context + payload → kết quả nghiệp vụ đã commit." : file.includes("api") ? "HTTP Request → JSON Response và status." : file.includes("schema") ? "Mô hình dữ liệu → Prisma Client và migration." : "Xem signature hàm, props hoặc cấu hình trong các dòng bên dưới."}</p></div><pre tabindex="0" aria-label="Mã nguồn"><code>${content
    .split("\n")
    .map(
      (line, index) =>
        `<span class="code-line ${highlight && line.includes(highlight) ? "highlight" : ""}" data-line="${index + 1}"><i>${index + 1}</i>${escape(line).replace(/\b(export|async|await|const|return|function|if|throw|import|from|type|interface)\b/g, "<b>$1</b>")}</span>`,
    )
    .join(
      "\n",
    )}</code></pre><p class="line-explanation">Bấm một dòng để xem vai trò câu lệnh.</p>`;
  element.querySelectorAll<HTMLElement>(".code-line").forEach(
    (line) =>
      (line.onclick = () => {
        element
          .querySelectorAll(".selected")
          .forEach((x) => x.classList.remove("selected"));
        line.classList.add("selected");
        const text = line.textContent ?? "";
        let explanation =
          "Dòng khai báo hoặc biểu thức tham gia luồng dữ liệu. Đọc cùng signature và các dòng lân cận để xác định kiểu và phạm vi biến.";
        if (/await/.test(text))
          explanation =
            "await chờ thao tác bất đồng bộ. Trong transaction, lỗi sẽ lan lên để toàn bộ thay đổi được rollback.";
        if (/where:|WHERE/.test(text))
          explanation =
            "Điều kiện giới hạn những hàng được đọc hoặc ghi. Hãy kiểm tra phạm vi hotelId ở câu lệnh này và các hàm bao quanh.";
        if (/throw/.test(text))
          explanation =
            "Dừng xử lý khi dữ liệu hoặc trạng thái không hợp lệ. API chuyển lỗi nghiệp vụ thành HTTP status phù hợp.";
        if (/return/.test(text))
          explanation =
            "Trả kết quả về caller. Trong service giao dịch, kết quả chỉ có hiệu lực khi transaction commit thành công.";
        if (/useState/.test(text))
          explanation =
            "useState giữ trạng thái của component. Hàm setter yêu cầu React render lại với giá trị mới.";
        if (/@@unique|CREATE UNIQUE/.test(text))
          explanation =
            "Ràng buộc duy nhất do database thực thi, kể cả khi có nhiều tiến trình ghi đồng thời.";
        element.querySelector(".line-explanation")!.textContent =
          `Dòng ${line.dataset.line} · ${explanation}`;
      }),
  );
}
function render() {
  if (timer) clearInterval(timer);
  const m = modules[moduleIndex];
  root.innerHTML = `<aside><a class="course-brand" href="#">HY<span>Architecture Studio</span></a><p class="aside-intro">Học từ một sản phẩm thực tế</p><nav id="module-nav"></nav><div class="aside-bottom"><p>${progress.length}/12 mô-đun đã hoàn thành</p><progress value="${progress.length}" max="12"></progress><button id="theme">Đổi sáng / tối</button><button id="reset">Xóa tiến độ học</button><small>Bản source ${escape(__BUILD_DATE__.slice(0, 10))}</small></div></aside><main><header><span class="eyebrow">HOÀNG YẾN · LEARN SOFTWARE ARCHITECTURE THROUGH A REAL PROJECT</span><h1>${m.title}</h1><p>${m.subtitle}</p></header><section class="lesson-intro"><h2>Hiểu bằng trực giác</h2><p>${m.intuition}</p><h3>Vì sao cần khái niệm này?</h3><p>${m.why}</p></section><section class="lab"><div class="lab-heading"><h2>Khám phá tương tác</h2><span>Thử và quan sát</span></div><div id="interactive"></div></section><section><h2>Cơ chế kỹ thuật</h2><p>${m.mechanism}</p><div class="example"><h3>Đi từng bước</h3><p>${m.example}</p></div><details><summary>Lỗi thường gặp</summary><p>${m.mistake}</p></details></section><section><h2>Mã nguồn của dự án</h2><div id="code"></div></section><section class="exercise"><h2>Thực hành</h2><p>${m.exercise}</p><label>Ghi lại cách giải thích của bạn<textarea id="notes" placeholder="Thử giải thích cho người mới học…"></textarea></label><h3>Tự kiểm tra</h3><p>${m.question}</p><div id="answers"></div><p id="feedback" role="status"></p><button id="complete" class="primary">Đánh dấu đã học</button></section><footer><button id="previous">Bài trước</button><button id="next">Bài tiếp theo</button></footer></main>`;
  modules.forEach((mod, i) =>
    button(
      `${progress.includes(i) ? "✓ " : ""}${mod.title}`,
      () => {
        moduleIndex = i;
        render();
        window.scrollTo(0, 0);
      },
      $("module-nav"),
      i === moduleIndex ? "active" : "",
    ),
  );
  $("theme").onclick = () => {
    document.documentElement.dataset.theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(
        "hy-course-theme",
        document.documentElement.dataset.theme,
      );
    } catch {}
  };
  $("reset").onclick = () => {
    if (confirm("Xóa tiến độ và ghi chú khóa học trên thiết bị này?")) {
      progress = [];
      try {
        localStorage.removeItem("hy-course-progress");
        modules.forEach((_, i) => localStorage.removeItem(`hy-note-${i}`));
      } catch {}
      render();
    }
  };
  const notes = $("notes") as HTMLTextAreaElement;
  try {
    notes.value = localStorage.getItem(`hy-note-${moduleIndex}`) ?? "";
  } catch {}
  notes.oninput = () => {
    try {
      localStorage.setItem(`hy-note-${moduleIndex}`, notes.value);
    } catch {}
  };
  m.answers.forEach((answer, i) =>
    button(
      answer,
      () => {
        $("feedback").textContent =
          `${i === m.correct ? "Đúng." : "Hãy thử lại."} ${m.feedback}`;
        $("feedback").className = i === m.correct ? "success" : "warning";
      },
      $("answers"),
    ),
  );
  $("complete").onclick = () => {
    if (!progress.includes(moduleIndex)) progress.push(moduleIndex);
    try {
      localStorage.setItem("hy-course-progress", JSON.stringify(progress));
    } catch {}
    render();
  };
  $("previous").onclick = () => {
    moduleIndex = Math.max(0, moduleIndex - 1);
    render();
  };
  $("next").onclick = () => {
    moduleIndex = Math.min(11, moduleIndex + 1);
    render();
  };
  codeView(m.source, $("code"));
  interactive(m.kind, $("interactive"));
}
const sampleRequest = {
  method: "POST",
  url: "/api/hotels/demo-hotel/stays",
  headers: {
    "Content-Type": "application/json",
    "Idempotency-Key": "synthetic-request-207",
  },
  body: {
    roomId: "synthetic-room-207",
    planId: "synthetic-plan-ac",
    rentalType: "HOURLY",
    guests: [{ name: "Khách giả lập", identity: "SYNTHETIC-207" }],
  },
};
function interactive(kind: string, container: HTMLElement) {
  if (kind === "pricing") {
    pricing(container);
    return;
  }
  if (kind === "tests") {
    testRunner(container);
    return;
  }
  if (kind === "database") {
    database(container);
    return;
  }
  if (kind === "concurrency") {
    concurrency(container);
    return;
  }
  if (kind === "tenant" || kind === "security") {
    security(container, kind);
    return;
  }
  if (kind === "explorer") {
    container.innerHTML =
      '<label>Chọn file<select id="files"></select></label><div id="source-detail"></div>';
    Object.keys(sources)
      .sort()
      .forEach((file) => {
        const option = document.createElement("option");
        option.value = file;
        option.textContent = file;
        ($("files") as HTMLSelectElement).append(option);
      });
    $("files").onchange = (e) =>
      codeView((e.target as HTMLSelectElement).value, $("source-detail"));
    const tree = document.createElement("div");
    tree.className = "source-tree";
    const groups = new Map<string, HTMLElement>();
    for (const file of Object.keys(sources).sort()) {
      const folder = file.includes("/")
        ? file.slice(0, file.lastIndexOf("/"))
        : "project";
      let group = groups.get(folder);
      if (!group) {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = folder;
        details.append(summary);
        group = document.createElement("div");
        details.append(group);
        tree.append(details);
        groups.set(folder, group);
      }
      button(
        file.split("/").at(-1)!,
        () => {
          ($("files") as HTMLSelectElement).value = file;
          codeView(file, $("source-detail"));
        },
        group,
      );
    }
    $("source-detail").before(tree);
    codeView(Object.keys(sources).sort()[0], $("source-detail"));
    return;
  }
  const steps =
    kind === "architecture"
      ? [
          "Presentation",
          "Route Handler",
          "Business Service",
          "Domain Pricing",
          "Repository",
          "PostgreSQL",
        ]
      : kind === "frontend"
        ? [
            "HotelApp · room state",
            "RoomBoard · onClick",
            "StayDialog · props",
            "useEffect · quote",
            "api · submit",
            "refresh · render",
          ]
        : kind === "deployment"
          ? [
              "Browser",
              "HTTPS reverse proxy",
              "Next.js container",
              "Prisma adapter",
              "PostgreSQL volume",
              "Backup + DATA_KEY",
            ]
          : [
              "Lễ tân bấm nhận phòng",
              "Browser POST JSON",
              "Session + membership",
              "Zod validation",
              "checkIn transaction",
              "PostgreSQL commit",
              "JSON response",
              "Dashboard refresh",
            ];
  container.innerHTML =
    '<div class="flow" id="flow"></div><div class="controls" id="flow-controls"></div><p id="step-detail" role="status"></p><pre id="payload"></pre>';
  let index = 0;
  let operation = "checkin";
  const operationLabel = document.createElement("label");
  operationLabel.textContent = "API đang quan sát";
  const operationSelect = document.createElement("select");
  operationSelect.innerHTML =
    '<option value="checkin">POST nhận phòng</option><option value="checkout">POST trả phòng</option>';
  operationLabel.append(operationSelect);
  if (kind === "flow") container.prepend(operationLabel);
  const sourceFiles =
    kind === "architecture"
      ? [
          "src/components/hotel-app.tsx",
          "src/server/api.ts",
          "src/server/services.ts",
          "src/domain/pricing/engine.ts",
          "src/server/repositories.ts",
          "prisma/schema.prisma",
        ]
      : kind === "frontend"
        ? [
            "src/components/hotel-app.tsx",
            "src/components/hotel-app.tsx",
            "src/components/stay-dialog.tsx",
            "src/components/stay-dialog.tsx",
            "src/lib/client.ts",
            "src/components/hotel-app.tsx",
          ]
        : kind === "deployment"
          ? [
              "docker-compose.yml",
              "docs/DEPLOYMENT.md",
              "Dockerfile",
              "src/server/db.ts",
              "prisma/schema.prisma",
              "scripts/backup.sh",
            ]
          : [];
  const show = () => {
    [...$("flow").children].forEach((child, i) =>
      child.classList.toggle("current", i === index),
    );
    $("step-detail").textContent =
      `Bước ${index + 1}/${steps.length} · ${steps[index]}`;
    $("payload").textContent = JSON.stringify(
      index < 2
        ? operation === "checkin"
          ? sampleRequest
          : {
              ...sampleRequest,
              url: "/api/hotels/demo-hotel/stays/synthetic-stay-207/checkout",
              body: { paymentMethod: "CASH", discount: 0, extras: [] },
            }
        : index < 6
          ? {
              checks: ["origin", "session", "membership", "validation"],
              transaction: {
                lock:
                  operation === "checkin"
                    ? "Room FOR UPDATE"
                    : "Stay FOR UPDATE, then Room FOR UPDATE",
                writes:
                  operation === "checkin"
                    ? ["Customer", "Stay", "StayGuest", "StayPriceSnapshot"]
                    : [
                        "Invoice",
                        "InvoiceItem",
                        "Payment",
                        "Stay",
                        "Room",
                        "AuditLog",
                      ],
                constraint:
                  operation === "checkin"
                    ? "Stay_one_active_room"
                    : "Invoice.stayId unique",
              },
              status: "Processing",
            }
          : {
              status: 200,
              body:
                operation === "checkin"
                  ? {
                      id: "synthetic-stay-207",
                      roomId: "synthetic-room-207",
                      rentalType: "HOURLY",
                      status: "ACTIVE",
                      checkIn: "2026-11-30T01:00:00.000Z",
                    }
                  : {
                      id: "synthetic-invoice-207",
                      stayId: "synthetic-stay-207",
                      number: "HY-000001",
                      total: 80000,
                      discount: 0,
                      payments: [
                        {
                          amount: 80000,
                          method: "CASH",
                          recordedBy: "Lễ tân giả lập",
                        },
                      ],
                      items: [
                        { description: "Tiền phòng · Lạnh", amount: 60000 },
                        { description: "Giờ tiếp theo", amount: 20000 },
                      ],
                    },
            },
      null,
      2,
    );
    if (sourceFiles[index] && sources[sourceFiles[index]])
      codeView(sourceFiles[index], $("code"));
  };
  operationSelect.onchange = () => {
    operation = operationSelect.value;
    index = 0;
    show();
  };
  steps.forEach((step, i) =>
    button(
      step,
      () => {
        index = i;
        show();
      },
      $("flow"),
    ),
  );
  button(
    "Tiến một bước",
    () => {
      index = (index + 1) % steps.length;
      show();
    },
    $("flow-controls"),
  );
  button(
    "Chạy / dừng",
    () => {
      if (timer) {
        clearInterval(timer);
        timer = undefined;
      } else
        timer = setInterval(() => {
          index = (index + 1) % steps.length;
          show();
        }, 1300);
    },
    $("flow-controls"),
  );
  show();
}
function pricing(container: HTMLElement) {
  container.innerHTML = `<div class="input-grid"><label>Nhóm giá<select id="tariff"><option>Lạnh</option><option>Quạt</option><option>Đôi lớn</option><option>Đôi nhỏ</option><option>P04 · Lạnh</option><option>P04 · Quạt</option></select></label><label>Loại thuê<select id="rental"><option value="HOURLY">Theo giờ</option><option value="DAILY">Theo ngày</option><option value="OVERNIGHT">Qua đêm</option></select></label><label>Nhận phòng, giờ Việt Nam<input id="in" type="datetime-local" value="2026-11-30T08:00"></label><label>Trả phòng, giờ Việt Nam<input id="out" type="datetime-local" value="2026-11-30T09:11"></label>${[
    ["first", "Giờ đầu", 60000],
    ["next-price", "Giờ tiếp", 20000],
    ["base", "Giá ngày / đêm", 200000],
    ["grace", "Ân hạn (phút)", 10],
    ["overtime", "Phụ thu / giờ", 20000],
  ]
    .map(
      ([id, label, value]) =>
        `<label>${label}<input id="${id}" type="number" min="0" value="${value}"></label>`,
    )
    .join(
      "",
    )}</div><div id="timeline" class="timeline"></div><div id="variables" class="variables"></div><div id="calculation-steps" class="controls"></div><div id="price-result" role="status"></div>`;
  const tariffs = [
    [60000, 20000, 250000, 200000],
    [50000, 10000, 200000, 150000],
    [80000, 20000, 350000, 300000],
    [80000, 20000, 300000, 250000],
    [60000, 20000, 150000, 100000],
    [50000, 10000, 150000, 100000],
  ];
  const value = (id: string) =>
    (document.getElementById(id) as HTMLInputElement).value;
  const number = (id: string) => Number(value(id));
  const calculate = () => {
    try {
      const from = Temporal.PlainDateTime.from(value("in"))
        .toZonedDateTime("Asia/Ho_Chi_Minh")
        .toInstant()
        .toString();
      const to = Temporal.PlainDateTime.from(value("out"))
        .toZonedDateTime("Asia/Ho_Chi_Minh")
        .toInstant()
        .toString();
      const type = value("rental") as PriceSnapshot["rentalType"];
      const snapshot: PriceSnapshot = {
        name: value("tariff"),
        firstHour: number("first"),
        subsequentHour: number("next-price"),
        daily: number("base"),
        overnight: number("base"),
        hourlyGrace: number("grace"),
        overtimeGrace: number("grace"),
        overtimePrice: number("overtime"),
        rentalType: type,
        timezone: "Asia/Ho_Chi_Minh",
        currency: "VND",
        overnightCheckoutHour: 12,
        policyVersion: 1,
        planVersion: 1,
      };
      if (
        [
          snapshot.firstHour,
          snapshot.subsequentHour,
          snapshot.daily,
          snapshot.hourlyGrace,
          snapshot.overtimePrice,
        ].some((v) => !Number.isSafeInteger(v) || v < 0)
      )
        throw new Error("Nhập các số nguyên không âm.");
      const result = calculatePrice(snapshot, from, to);
      $("variables").innerHTML = Object.entries(result)
        .filter(([key]) => !["tariffName", "converted"].includes(key))
        .map(
          ([key, value]) =>
            `<div><small>${key}</small><strong>${escape(value)}</strong></div>`,
        )
        .join("");
      const deadlineMinutes = result.deadline
        ? (new Date(result.deadline).getTime() - new Date(from).getTime()) /
          60000
        : 60;
      const extent = Math.max(
        result.elapsedMinutes,
        deadlineMinutes + number("grace") + 60,
      );
      const x = (minute: number) => 40 + (minute / extent) * 700;
      const boundaries =
        type === "HOURLY"
          ? Array.from(
              { length: Math.min(12, Math.floor(extent / 60)) },
              (_, i) => (i + 1) * 60,
            )
          : [deadlineMinutes];
      $("timeline").innerHTML =
        `<span>Nhận ${escape(value("in"))} · Trả ${escape(value("out"))}</span><svg viewBox="0 0 800 150" role="img" aria-label="Timeline tính phí"><line x1="40" y1="60" x2="740" y2="60" stroke="#9780c2" stroke-width="20"/>${boundaries.map((minute, index) => `<rect x="${x(minute)}" y="50" width="${Math.max(1, x(Math.min(extent, minute + number("grace"))) - x(minute))}" height="20" fill="#efbf53"/><line x1="${x(minute)}" y1="40" x2="${x(minute)}" y2="90" stroke="#64748b"/><text x="${x(minute)}" y="${index % 2 ? 125 : 105}" text-anchor="middle" fill="currentColor" font-size="11">${Math.round(minute)}m + ${number("grace")}m</text>`).join("")}<circle cx="${x(result.elapsedMinutes)}" cy="60" r="9" fill="#be607f"/><text x="40" y="30" fill="currentColor" font-size="12">Hồng · lúc trả thực tế</text><text x="400" y="30" fill="currentColor" font-size="12">Vàng · khoảng ân hạn</text></svg>`;
      $("price-result").innerHTML =
        `<strong class="price">${result.total.toLocaleString("vi-VN")} ₫</strong><p>${result.base.toLocaleString("vi-VN")} phí gốc + ${result.hourlyFee.toLocaleString("vi-VN")} giờ tiếp + ${result.overtimeFee.toLocaleString("vi-VN")} phụ thu</p>`;
    } catch (e) {
      $("price-result").textContent = (e as Error).message;
    }
  };
  const reset = () => {
    const tariff = tariffs[($("tariff") as HTMLSelectElement).selectedIndex];
    ($("first") as HTMLInputElement).value = String(tariff[0]);
    ($("next-price") as HTMLInputElement).value = String(tariff[1]);
    ($("base") as HTMLInputElement).value = String(
      value("rental") === "DAILY" ? tariff[2] : tariff[3],
    );
    ($("grace") as HTMLInputElement).value =
      value("rental") === "HOURLY" ? "10" : "30";
    calculate();
  };
  container
    .querySelectorAll("input,select")
    .forEach((el) => el.addEventListener("input", calculate));
  $("tariff").addEventListener("change", reset);
  $("rental").addEventListener("change", reset);
  [
    ["1 · Phút hoàn tất", "const elapsedMinutes"],
    ["2 · Giờ tính phí", "const billableHours"],
    ["3 · Phụ thu", "const overtimeHours"],
    ["4 · Tổng tiền", "const total"],
  ].forEach(([label, highlight]) =>
    button(
      label,
      () => {
        calculate();
        codeView("src/domain/pricing/engine.ts", $("code"), highlight);
      },
      $("calculation-steps"),
    ),
  );
  calculate();
}
function database(container: HTMLElement) {
  container.innerHTML =
    '<div class="erd" id="erd"></div><div id="table-code"></div><h3>JOIN bằng dữ liệu giả của phòng 207</h3><div id="join-controls" class="controls"></div><pre id="join-result"></pre>';
  const names = new Set(__MODELS__.map((m) => m.name));
  __MODELS__.forEach((model) => {
    button(
      `${model.name}\n${model.relations.filter((r) => names.has(r)).join(" · ")}`,
      () => {
        $("table-code").innerHTML =
          `<h3>${model.name}</h3><pre>${escape(model.code)}</pre><p>Kiểu String/Int/Boolean/DateTime mô tả cột. @id là PK. @relation khai báo FK. [] là phía nhiều. @@unique là ràng buộc kết hợp.</p><h3>Bản ghi giả lập</h3><pre>${escape(JSON.stringify(Object.fromEntries([...model.code.matchAll(/^\s+(\w+)\s+(String|Int|Boolean|DateTime|Json)(?:\[\])?/gm)].map(([, field, type]) => [field, field === "hotelId" ? "hotel-a" : field === "roomId" ? "room-207" : field === "name" ? (model.name === "Room" ? "207" : "Dữ liệu giả lập") : type === "Int" ? 1 : type === "Boolean" ? true : type === "DateTime" ? "2026-11-30T01:00:00.000Z" : type === "Json" ? { synthetic: true } : `synthetic-${field}`])), null, 2))}</pre><h3>SQL liên quan</h3><pre>${escape(`SELECT * FROM "${model.name}" WHERE "${model.code.includes("hotelId String") ? "hotelId" : "id"}" = $1 LIMIT 10;`)}</pre>`;
      },
      $("erd"),
    );
  });
  button(
    "Room",
    () => {
      $("join-result").textContent = JSON.stringify(
        [{ id: "room-207", hotelId: "hotel-a", name: "207" }],
        null,
        2,
      );
    },
    $("join-controls"),
  );
  button(
    "Room JOIN Stay JOIN Customer",
    () => {
      $("join-result").textContent =
        `SELECT r.name, c.name, s."rentalType", p.name AS tariff, i.total
FROM "Room" r JOIN "Stay" s ON s."roomId"=r.id AND s."hotelId"=r."hotelId"
JOIN "StayGuest" g ON g."stayId"=s.id AND g."hotelId"=s."hotelId"
JOIN "Customer" c ON c.id=g."customerId" AND c."hotelId"=g."hotelId"
JOIN "StayPriceSnapshot" sp ON sp."stayId"=s.id AND sp."hotelId"=s."hotelId"
JOIN "PricingPlan" p ON p.id=(sp.data->>'planId') AND p."hotelId"=s."hotelId"
LEFT JOIN "Invoice" i ON i."stayId"=s.id AND i."hotelId"=s."hotelId"
WHERE r."hotelId"=$1 AND r.name=$2;

` +
        JSON.stringify(
          [
            {
              room: "207",
              customer: "Khách giả lập",
              rentalType: "HOURLY",
              pricingSnapshot: "Lạnh",
              invoiceTotal: 80000,
            },
          ],
          null,
          2,
        );
    },
    $("join-controls"),
  );
}
function security(container: HTMLElement, kind: string) {
  container.innerHTML = `<div class="controls"><label><input type="checkbox" id="session" checked>Phiên hợp lệ</label><label><input type="checkbox" id="membership" checked>Thuộc khách sạn A</label><label><input type="checkbox" id="scope" checked>Lọc hotelId</label><label><input type="checkbox" id="permission">Quyền xem giấy tờ</label></div><div class="hotel-pair"><div>Khách sạn A<br>207 · Khách giả A</div><div>Khách sạn B<br>207 · Khách giả B</div></div><pre id="security-result"></pre>`;
  const run = () => {
    const checked = (id: string) => ($(`${id}`) as HTMLInputElement).checked;
    $("security-result").textContent = !checked("session")
      ? "401 · Chưa xác thực"
      : !checked("membership")
        ? "403 · Không có membership tại khách sạn A"
        : kind === "security" && !checked("permission")
          ? "403 · Thiếu quyền sensitive"
          : checked("scope")
            ? '200 · Query có hotelId=A\n[{room:"207", customer:"Khách giả A"}]'
            : 'Mô phỏng query lỗi thiếu phạm vi tenant\n[{hotel:"A",room:"207"},{hotel:"B",room:"207"}]\nĐây là tình huống lỗi minh họa. Repository của ứng dụng luôn nhận hotelId đã xác thực.';
  };
  container.querySelectorAll("input").forEach((el) => (el.onchange = run));
  run();
}
function concurrency(container: HTMLElement) {
  container.innerHTML =
    '<label>Chế độ<select id="race-mode"><option value="safe">Transaction + khóa + unique constraint</option><option value="unsafe">Minh họa khi bỏ các biện pháp bảo vệ</option></select></label><div id="race-controls" class="controls"></div><div class="race" id="race-log"></div>';
  const stepsSafe = [
    "A kiểm tra phiên và membership. B cũng gửi request.",
    "A khóa hàng Room 207. B chờ khóa.",
    "A đọc trạng thái trống và ghi Stay + snapshot + guests.",
    "A commit. Khóa được giải phóng.",
    "B nhận khóa và đọc lại Room 207 đã có Stay ACTIVE.",
    "B trả 409. Database vẫn có đúng một lượt ở đang mở.",
  ];
  const stepsUnsafe = [
    "A đọc phòng trống.",
    "B cũng đọc phòng trống trước khi A ghi.",
    "A ghi lượt ở của khách A.",
    "B ghi lượt ở của khách B theo kết quả đọc cũ.",
    "Nếu cả khóa và unique constraint bị bỏ, hai lượt ở cùng tồn tại.",
  ];
  let step = 0;
  button(
    "Bắt đầu lại",
    () => {
      step = 0;
      $("race-log").innerHTML = "";
    },
    $("race-controls"),
  );
  button(
    "Tiến một bước",
    () => {
      const steps =
        ($("race-mode") as HTMLSelectElement).value === "safe"
          ? stepsSafe
          : stepsUnsafe;
      if (step < steps.length) {
        const line = document.createElement("p");
        line.textContent = `${step + 1}. ${steps[step]}`;
        $("race-log").append(line);
        step++;
      }
      codeView("src/server/services.ts", $("code"), "await lockRoom");
    },
    $("race-controls"),
  );
  $("race-mode").onchange = () => {
    step = 0;
    $("race-log").innerHTML = "";
  };
}
function testRunner(container: HTMLElement) {
  container.innerHTML =
    '<div id="test-controls" class="controls"></div><pre id="test-result">Sẵn sàng chạy Pricing Engine trong trình duyệt.</pre>';
  button(
    "Chạy kiểm tra",
    () => {
      const snapshot: PriceSnapshot = {
        name: "Lạnh",
        firstHour: 60000,
        subsequentHour: 20000,
        daily: 250000,
        overnight: 200000,
        rentalType: "HOURLY",
        timezone: "Asia/Ho_Chi_Minh",
        currency: "VND",
        hourlyGrace: 10,
        overtimeGrace: 30,
        overtimePrice: 20000,
        overnightCheckoutHour: 12,
        policyVersion: 1,
        planVersion: 1,
      };
      const from = "2026-11-30T01:00:00Z";
      const results: string[] = [];
      for (const [minutes, expected] of [
        [70, 60000],
        [71, 80000],
        [130, 80000],
        [131, 100000],
      ]) {
        const actual = calculatePrice(
          snapshot,
          from,
          new Date(new Date(from).getTime() + minutes * 60000),
        ).total;
        results.push(
          `${actual === expected ? "PASS" : "FAIL"} · Hourly ${minutes} phút · ${actual} = ${expected}`,
        );
      }
      for (const [minutes, expected] of [
        [30, 200000],
        [31, 220000],
        [90, 220000],
        [91, 240000],
      ]) {
        const s = { ...snapshot, rentalType: "OVERNIGHT" as const };
        const at = new Date(
          deadlineFor(from, "OVERNIGHT", s.timezone)!.getTime() +
            minutes * 60000,
        );
        const actual = calculatePrice(s, from, at).total;
        results.push(
          `${actual === expected ? "PASS" : "FAIL"} · Overtime ${minutes} phút · ${actual} = ${expected}`,
        );
      }
      $("test-result").textContent = results.join("\n");
    },
    $("test-controls"),
  );
}
render();
