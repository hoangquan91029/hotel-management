"use client";
import { useEffect, useState } from "react";
import { actionLabels, api, money, time } from "@/lib/client";
import type { Audit, Config, Plan, Room } from "@/lib/types";
import { Button } from "./ui/button";
import { Modal } from "./ui/dialog";
type Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;
const permissionLabels: Record<string, string> = {
  reports: "Báo cáo",
  discount: "Giảm giá",
  sensitive: "Xem giấy tờ",
  guestExport: "Xuất lưu trú",
  pricing: "Quản trị phòng và giá",
  employees: "Quản lý nhân viên",
  settings: "Cấu hình khách sạn",
  audit: "Xem nhật ký",
};
export function AdminPanel({
  config,
  rooms,
  run,
  busy,
}: {
  config: Config;
  rooms: Room[];
  run: Run;
  busy: boolean;
}) {
  const [tab, setTab] = useState("rooms");
  const [room, setRoom] = useState<Room | null>();
  const [plan, setPlan] = useState<Plan | null>();
  const [error, setError] = useState("");
  const base = `hotels/${config.hotel.id}`;
  const allowed = (p: string) =>
    config.member.role === "OWNER" || config.member.permissions.includes(p);
  async function save(resource: string, data: unknown, method = "POST") {
    try {
      await run(() => api(`${base}/${resource}`, method, data));
      setError("");
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  }
  return (
    <>
      <div className="section-heading">
        <div>
          <h2>Thiết lập không gian vận hành</h2>
          <p className="muted">Cấu hình theo thực tế của từng cơ sở.</p>
        </div>
      </div>
      <div className="tabs">
        {[
          ["rooms", "Phòng & tầng", "pricing"],
          ["pricing", "Giá & chính sách", "pricing"],
          ["hotel", "Khách sạn", "settings"],
          ["employees", "Nhân viên", "employees"],
          ["audit", "Nhật ký", "audit"],
        ]
          .filter(([, , p]) => allowed(p))
          .map(([id, label]) => (
            <button
              key={id}
              className={tab === id ? "active" : ""}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
      </div>
      {error && <p className="error">{error}</p>}
      {tab === "rooms" && allowed("pricing") && (
        <>
          <div className="overview-grid">
            <section className="panel">
              <h3>Tầng</h3>
              <ConfigNames resource="floors" rows={config.floors} save={save} />
            </section>
            <section className="panel">
              <h3>Loại phòng</h3>
              <ConfigNames
                resource="categories"
                rows={config.categories}
                save={save}
              />
              <h3>Tiện nghi</h3>
              <p className="muted">
                {config.facilities.map((f) => f.name).join(" · ")}
              </p>
              <form
                className="inline-fields"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  void save("facilities", {
                    name: new FormData(form).get("name"),
                  }).then((ok) => {
                    if (ok) form.reset();
                  });
                }}
              >
                <input
                  name="name"
                  aria-label="Tên tiện nghi mới"
                  placeholder="Tiện nghi mới"
                  required
                />
                <Button>Thêm</Button>
              </form>
            </section>
          </div>
          <section className="panel">
            <div className="section-heading">
              <h3>Danh sách phòng</h3>
              <Button onClick={() => setRoom(null)}>
                Tạo phòng / tạo hàng loạt
              </Button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Phòng</th>
                    <th>Tầng</th>
                    <th>Loại</th>
                    <th>Tình trạng</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((r) => (
                    <tr key={r.id}>
                      <td>{r.name}</td>
                      <td>{r.floor.name}</td>
                      <td>{r.category.name}</td>
                      <td>
                        {r.active
                          ? r.stay
                            ? "Đang ở"
                            : r.operationalStatus
                          : "Ngừng hoạt động"}
                      </td>
                      <td>
                        <Button
                          variant="ghost"
                          disabled={Boolean(r.stay)}
                          onClick={() => setRoom(r)}
                        >
                          Chỉnh sửa
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
      {tab === "pricing" && allowed("pricing") && (
        <>
          <section className="panel">
            <div className="section-heading">
              <h3>Gói giá</h3>
              <Button onClick={() => setPlan(null)}>Thêm gói giá</Button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Gói</th>
                    <th>Giờ đầu</th>
                    <th>Giờ sau</th>
                    <th>Ngày</th>
                    <th>Đêm</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {config.plans.map((p) => (
                    <tr key={p.id}>
                      <td>
                        {p.name}
                        {!p.active ? " · Tạm dừng" : ""}
                      </td>
                      {[
                        p.firstHour,
                        p.subsequentHour,
                        p.daily,
                        p.overnight,
                      ].map((v, i) => (
                        <td key={i}>{money(v, config.hotel.currency)}</td>
                      ))}
                      <td>
                        <Button variant="ghost" onClick={() => setPlan(p)}>
                          Chỉnh giá
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted small">
              Giá mới áp dụng cho lượt nhận tiếp theo. Lượt đang ở dùng snapshot
              lúc nhận.
            </p>
          </section>
          <section className="panel">
            <h3>Chính sách · phiên bản {config.policy.version}</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                void save("policy", {
                  hourlyGrace: Number(f.get("hourlyGrace")),
                  overtimeGrace: Number(f.get("overtimeGrace")),
                  overtimePrice: Number(f.get("overtimePrice")),
                  overnightCheckoutHour: Number(f.get("overnightCheckoutHour")),
                  conversionAfterHours: f.get("conversionAfterHours")
                    ? Number(f.get("conversionAfterHours"))
                    : null,
                  conversionRentalType: f.get("conversionAfterHours")
                    ? f.get("conversionRentalType")
                    : null,
                  conversionPlanId: f.get("conversionAfterHours")
                    ? f.get("conversionPlanId")
                    : null,
                });
              }}
              key={config.policy.version}
            >
              <div className="form-grid">
                {[
                  ["hourlyGrace", "Ân hạn thuê giờ (phút)"],
                  ["overtimeGrace", "Ân hạn ngày / đêm (phút)"],
                  ["overtimePrice", "Phụ thu mỗi giờ"],
                  ["overnightCheckoutHour", "Giờ trả qua đêm (0–23)"],
                ].map(([key, label]) => (
                  <label key={key}>
                    {label}
                    <input
                      name={key}
                      type="number"
                      min="0"
                      defaultValue={
                        config.policy[key as keyof typeof config.policy] ?? 0
                      }
                      required
                    />
                  </label>
                ))}
                <label>
                  Tự đổi sau số giờ, để trống để tắt
                  <input
                    name="conversionAfterHours"
                    type="number"
                    min="1"
                    defaultValue={config.policy.conversionAfterHours ?? ""}
                  />
                </label>
                <label>
                  Loại thuê đích
                  <select
                    name="conversionRentalType"
                    defaultValue={config.policy.conversionRentalType ?? "DAILY"}
                  >
                    <option value="DAILY">Theo ngày</option>
                    <option value="OVERNIGHT">Qua đêm</option>
                  </select>
                </label>
                <label>
                  Gói giá đích
                  <select
                    name="conversionPlanId"
                    defaultValue={config.policy.conversionPlanId ?? ""}
                  >
                    <option value="">Chọn gói</option>
                    {config.plans
                      .filter((p) => p.active)
                      .map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                  </select>
                </label>
              </div>
              <p className="muted small">
                Quy tắc chuyển áp dụng cho loại phòng đủ điều kiện dùng gói
                đích. Toàn lượt được tính từ giờ nhận phòng gốc.
              </p>
              <Button disabled={busy}>Lưu phiên bản chính sách mới</Button>
            </form>
          </section>
        </>
      )}
      {tab === "hotel" && allowed("settings") && (
        <section className="panel">
          <h3>Thông tin cơ sở</h3>
          <form
            key={config.hotel.id}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              void save(
                "settings",
                {
                  name: f.get("name"),
                  address: f.get("address"),
                  phone: f.get("phone"),
                  logo: f.get("logo"),
                  primaryColor: f.get("primaryColor"),
                  currency: f.get("currency"),
                  timezone: f.get("timezone"),
                  allowDebt: f.has("allowDebt"),
                  cleaningRequired: true,
                },
                "PATCH",
              );
            }}
          >
            <div className="form-grid">
              {[
                ["name", "Tên cơ sở"],
                ["address", "Địa chỉ"],
                ["phone", "Điện thoại"],
                ["currency", "Tiền tệ ISO (VND, USD…)"],
                ["timezone", "Múi giờ IANA"],
                ["primaryColor", "Màu thương hiệu (#RRGGBB)"],
              ].map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input
                    name={key}
                    defaultValue={String(
                      config.hotel[key as keyof typeof config.hotel],
                    )}
                    required={[
                      "name",
                      "currency",
                      "timezone",
                      "primaryColor",
                    ].includes(key)}
                  />
                </label>
              ))}
            </div>
            <label>
              Logo dạng data URI PNG / JPEG / WebP
              <textarea
                name="logo"
                defaultValue={config.hotel.logo}
                placeholder="Dán data:image/png;base64,…"
              />
            </label>
            <label className="checkbox">
              <input
                type="checkbox"
                name="allowDebt"
                defaultChecked={config.hotel.allowDebt}
              />
              Cho phép trả phòng khi còn nợ
            </label>
            <p className="muted small">
              Trả phòng xong sẽ tự chuyển sang chờ dọn.
            </p>
            <Button disabled={busy}>Lưu thông tin khách sạn</Button>
          </form>
        </section>
      )}
      {tab === "employees" && allowed("employees") && (
        <Employees base={base} run={run} />
      )}
      {tab === "audit" && allowed("audit") && (
        <AuditPanel base={base} timezone={config.hotel.timezone} />
      )}
      {room !== undefined && (
        <RoomEditor
          room={room}
          config={config}
          run={run}
          busy={busy}
          onClose={() => setRoom(undefined)}
        />
      )}
      {plan !== undefined && (
        <Modal
          title={plan ? "Chỉnh gói giá" : "Thêm gói giá"}
          onClose={() => setPlan(undefined)}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const data = {
                name: f.get("name"),
                firstHour: Number(f.get("firstHour")),
                subsequentHour: Number(f.get("subsequentHour")),
                daily: Number(f.get("daily")),
                overnight: Number(f.get("overnight")),
                active: f.has("active"),
                hourlyEnabled: f.has("hourlyEnabled"),
                dailyEnabled: f.has("dailyEnabled"),
                overnightEnabled: f.has("overnightEnabled"),
                categoryIds: f.getAll("categoryIds"),
              };
              if (
                await save(
                  plan ? `plans/${plan.id}` : "plans",
                  data,
                  plan ? "PATCH" : "POST",
                )
              )
                setPlan(undefined);
            }}
          >
            <label>
              Tên gói
              <input name="name" defaultValue={plan?.name} required />
            </label>
            <div className="form-grid">
              {[
                ["firstHour", "Giờ đầu"],
                ["subsequentHour", "Giờ sau"],
                ["daily", "Theo ngày"],
                ["overnight", "Qua đêm"],
              ].map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input
                    name={key}
                    type="number"
                    min="0"
                    defaultValue={plan?.[key as "daily"] ?? 0}
                    required
                  />
                </label>
              ))}
            </div>
            <fieldset>
              <legend>Loại phòng được dùng</legend>
              {config.categories.map((c) => (
                <label key={c.id} className="checkbox">
                  <input
                    type="checkbox"
                    name="categoryIds"
                    value={c.id}
                    defaultChecked={plan?.categories.some(
                      (x) => x.categoryId === c.id,
                    )}
                  />
                  {c.name}
                </label>
              ))}
            </fieldset>
            {[
              ["active", "Gói đang hoạt động"],
              ["hourlyEnabled", "Cho thuê giờ"],
              ["dailyEnabled", "Cho thuê ngày"],
              ["overnightEnabled", "Cho thuê qua đêm"],
            ].map(([key, label]) => (
              <label className="checkbox" key={key}>
                <input
                  type="checkbox"
                  name={key}
                  defaultChecked={plan?.[key as "active"] ?? true}
                />
                {label}
              </label>
            ))}
            <Button disabled={busy}>Lưu gói giá</Button>
          </form>
          {error && <p className="error">{error}</p>}
        </Modal>
      )}
    </>
  );
}
function ConfigNames({
  resource,
  rows,
  save,
}: {
  resource: string;
  rows: { id: string; name: string; active?: boolean }[];
  save: (r: string, d: unknown, m?: string) => Promise<boolean>;
}) {
  return (
    <>
      {rows.map((row) => (
        <form
          className="inline-fields"
          key={row.id}
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            void save(
              `${resource}/${row.id}`,
              { name: f.get("name"), active: f.has("active") },
              "PATCH",
            );
          }}
        >
          <input
            aria-label={`Tên ${row.name}`}
            name="name"
            defaultValue={row.name}
            required
          />
          <label className="checkbox">
            <input type="checkbox" name="active" defaultChecked={row.active} />
            Dùng
          </label>
          <Button variant="ghost">Lưu</Button>
        </form>
      ))}
      <form
        className="inline-fields"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          void save(resource, { name: new FormData(form).get("name") }).then(
            (ok) => {
              if (ok) form.reset();
            },
          );
        }}
      >
        <input
          name="name"
          placeholder="Tên mới"
          aria-label={`Thêm ${resource}`}
          required
        />
        <Button>Thêm</Button>
      </form>
    </>
  );
}
function Employees({ base, run }: { base: string; run: Run }) {
  const [rows, setRows] = useState<
    {
      id: string;
      user: { name: string; email: string };
      role: string;
      permissions: string[];
      active: boolean;
    }[]
  >([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api<typeof rows>(`${base}/employees`)
      .then(setRows)
      .catch((e) => setError(e.message));
  }, [base]);
  return (
    <section className="panel">
      <h3>Nhân viên & quyền truy cập</h3>
      {rows.map((r) => (
        <div className="history-row" key={r.id}>
          <strong>{r.user.name}</strong> · {r.user.email}
          <p>
            {r.role === "OWNER"
              ? "Chủ khách sạn"
              : r.active
                ? "Lễ tân đang hoạt động"
                : "Đã khóa quyền cơ sở"}{" "}
            · {r.permissions.map((p) => permissionLabels[p]).join(", ")}
          </p>
        </div>
      ))}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          try {
            await run(() =>
              api(`${base}/employees`, "POST", {
                email: f.get("email"),
                name: f.get("name"),
                ...(f.get("password") ? { password: f.get("password") } : {}),
                permissions: f.getAll("permissions"),
                active: f.has("active"),
              }),
            );
            setRows(await api(`${base}/employees`));
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        <h3>Cấp hoặc cập nhật quyền lễ tân</h3>
        <p className="muted small">
          Dùng cùng email để cập nhật quyền hoặc khóa tài khoản tại cơ sở này.
          Mật khẩu chỉ được đặt khi tạo tài khoản mới.
        </p>
        <div className="form-grid">
          <label>
            Họ tên
            <input name="name" required minLength={2} />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Mật khẩu tài khoản mới
            <input
              name="password"
              type="password"
              minLength={12}
              autoComplete="new-password"
            />
          </label>
        </div>
        <div className="form-grid">
          {Object.entries(permissionLabels).map(([key, label]) => (
            <label className="checkbox" key={key}>
              <input type="checkbox" name="permissions" value={key} />
              {label}
            </label>
          ))}
        </div>
        <label className="checkbox">
          <input type="checkbox" name="active" defaultChecked />
          Có quyền làm việc tại cơ sở này
        </label>
        {error && <p className="error">{error}</p>}
        <Button>Lưu nhân viên</Button>
      </form>
    </section>
  );
}
function AuditPanel({ base, timezone }: { base: string; timezone: string }) {
  const [rows, setRows] = useState<Audit[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api<Audit[]>(`${base}/audit`)
      .then(setRows)
      .catch((e) => setError(e.message));
  }, [base]);
  return (
    <section className="panel">
      <h3>Nhật ký hệ thống</h3>
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Thao tác</th>
              <th>Mã bản ghi</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{time(r.createdAt, timezone)}</td>
                <td>{actionLabels[r.action] ?? r.action}</td>
                <td>{r.entityId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function RoomEditor({
  room,
  config,
  run,
  busy,
  onClose,
}: {
  room: Room | null;
  config: Config;
  run: Run;
  busy: boolean;
  onClose: () => void;
}) {
  const [error, setError] = useState("");
  return (
    <Modal
      title={room ? `Sửa phòng ${room.name}` : "Tạo phòng"}
      onClose={onClose}
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const facilities = f.getAll("facilityIds");
          const common = {
            floorId: f.get("floorId"),
            categoryId: f.get("categoryId"),
            capacity: Number(f.get("capacity")),
            notes: f.get("notes"),
            facilityIds: facilities,
          };
          const data = room
            ? {
                ...common,
                name: f.get("names"),
                active: f.has("active"),
                operationalStatus: f.get("operationalStatus"),
                ...(f.get("customPlan")
                  ? {
                      customPrices: {
                        [String(f.get("customPlan"))]: {
                          firstHour: Number(f.get("customFirst")),
                          subsequentHour: Number(f.get("customNext")),
                          daily: Number(f.get("customDaily")),
                          overnight: Number(f.get("customNight")),
                        },
                      },
                    }
                  : { customPrices: null }),
              }
            : {
                ...common,
                names: String(f.get("names"))
                  .split(",")
                  .map((v) => v.trim())
                  .filter(Boolean),
              };
          try {
            await run(() =>
              api(
                `hotels/${config.hotel.id}/rooms${room ? "/" + room.id : ""}`,
                room ? "PATCH" : "POST",
                data,
              ),
            );
            onClose();
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        <label>
          {room ? "Tên phòng" : "Tên phòng, ngăn cách bằng dấu phẩy"}
          <input
            name="names"
            defaultValue={room?.name}
            required
            placeholder="A01, A02, A03"
          />
        </label>
        <div className="form-grid">
          <label>
            Tầng
            <select name="floorId" defaultValue={room?.floorId} required>
              {config.floors
                .filter((f) => f.active)
                .map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Loại phòng
            <select name="categoryId" defaultValue={room?.categoryId} required>
              {config.categories
                .filter((c) => c.active)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Sức chứa
            <input
              name="capacity"
              type="number"
              min="1"
              max="20"
              defaultValue={room?.capacity ?? 2}
            />
          </label>
        </div>
        <label>
          Ghi chú
          <textarea name="notes" defaultValue={room?.notes} />
        </label>
        <div className="inline-fields">
          {config.facilities.map((f) => (
            <label className="checkbox" key={f.id}>
              <input
                name="facilityIds"
                type="checkbox"
                value={f.id}
                defaultChecked={room?.facilities.some(
                  (x) => x.facilityId === f.id,
                )}
              />
              {f.name}
            </label>
          ))}
        </div>
        {room && (
          <>
            <label className="checkbox">
              <input
                type="checkbox"
                name="active"
                defaultChecked={room.active}
              />
              Đang hoạt động
            </label>
            <label>
              Tình trạng
              <select
                name="operationalStatus"
                defaultValue={room.operationalStatus}
              >
                <option value="READY">Sẵn sàng</option>
                <option value="MAINTENANCE">Bảo trì</option>
                <option value="CLEANING">Chờ dọn</option>
              </select>
            </label>
            <details>
              <summary>Giá riêng cho phòng</summary>
              <label>
                Gói áp dụng
                <select
                  name="customPlan"
                  defaultValue={Object.keys(room.customPrices ?? {})[0] ?? ""}
                >
                  <option value="">Dùng giá chung</option>
                  {config.plans
                    .filter((p) =>
                      p.categories.some(
                        (c) => c.categoryId === room.categoryId,
                      ),
                    )
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                </select>
              </label>
              <div className="form-grid">
                {[
                  ["customFirst", "Giờ đầu", "firstHour"],
                  ["customNext", "Giờ sau", "subsequentHour"],
                  ["customDaily", "Theo ngày", "daily"],
                  ["customNight", "Qua đêm", "overnight"],
                ].map(([key, label, field]) => (
                  <label key={key}>
                    {label}
                    <input
                      type="number"
                      min="0"
                      name={key}
                      defaultValue={
                        Object.values(room.customPrices ?? {})[0]?.[
                          field as "daily"
                        ] ?? 0
                      }
                    />
                  </label>
                ))}
              </div>
            </details>
          </>
        )}
        <Button disabled={busy}>Lưu phòng</Button>
      </form>
      {error && <p className="error">{error}</p>}
    </Modal>
  );
}
