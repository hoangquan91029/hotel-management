"use client";
import { useCallback, useEffect, useState } from "react";
import { Temporal } from "@js-temporal/polyfill";
import { api, money, rentalLabels, time } from "@/lib/client";
import type { Config, Customer, Invoice, Report } from "@/lib/types";
import { Button } from "./ui/button";
import { Modal } from "./ui/dialog";
type Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;
export function CustomersPanel({ config, run }: { config: Config; run: Run }) {
  const [query, setQuery] = useState("");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selected, setSelected] = useState<Customer>();
  const [history, setHistory] = useState<
    {
      stay: {
        id: string;
        checkIn: string;
        checkOut: string;
        room: { name: string; category: { name: string } };
        invoice: Invoice | null;
      };
    }[]
  >([]);
  const [sensitive, setSensitive] = useState<{
    identity: string;
    phone: string;
  }>();
  const [deleting, setDeleting] = useState<Customer>();
  const [deleteKey, setDeleteKey] = useState("");
  const [deletingBusy, setDeletingBusy] = useState(false);
  const [create, setCreate] = useState(false);
  const [error, setError] = useState("");
  const base = `hotels/${config.hotel.id}/customers`;
  const load = useCallback(
    () =>
      api<Customer[]>(`${base}?q=${encodeURIComponent(query)}`)
        .then(setCustomers)
        .catch((e) => setError(e.message)),
    [base, query],
  );
  useEffect(() => {
    const timer = setTimeout(() => void load(), 250);
    return () => clearTimeout(timer);
  }, [load]);
  return (
    <>
      <div className="section-heading">
        <div>
          <h2>Những vị khách quen</h2>
          <p className="muted">
            Tra cứu, theo dõi lịch sử và chuẩn bị cho lần ghé thăm tiếp theo.
          </p>
        </div>
        <Button onClick={() => setCreate(true)}>Thêm khách</Button>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <label className="search-field">
        <input
          aria-label="Tìm khách"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo tên, điện thoại hoặc giấy tờ đầy đủ"
        />
      </label>
      <div className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Khách hàng</th>
              <th>Giấy tờ</th>
              <th>Điện thoại</th>
              <th>Số lượt</th>
              <th>Lần gần nhất</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>
                  <strong>{c.name}</strong>
                </td>
                <td>{c.identityMasked}</td>
                <td>{c.phoneMasked}</td>
                <td>{c.visits}</td>
                <td>{time(c.lastVisit, config.hotel.timezone)}</td>
                <td>
                  <Button
                    variant="ghost"
                    onClick={async () => {
                      setSelected(c);
                      setSensitive(undefined);
                      try {
                        setHistory(await api(`${base}/${c.id}`));
                      } catch (e) {
                        setError((e as Error).message);
                      }
                    }}
                  >
                    Lịch sử
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setDeleting(c);
                      setDeleteKey(crypto.randomUUID());
                    }}
                  >
                    Xóa hồ sơ
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!customers.length && (
          <div className="empty-state">Chưa có khách phù hợp.</div>
        )}
      </div>
      {deleting && (
        <Modal
          title={`Xóa hồ sơ ${deleting.name}`}
          description={
            deleting.visits
              ? "Hồ sơ có lịch sử lưu trú sẽ được ẩn khỏi danh sách. Chứng từ và lịch sử được giữ để đối chiếu."
              : "Hồ sơ chưa có lượt lưu trú sẽ được xóa khỏi khách sạn này."
          }
          onClose={() => {
            if (!deletingBusy) setDeleting(undefined);
          }}
        >
          <p>Xác nhận xóa hồ sơ khách đã tạo nhầm?</p>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <Button
            variant="danger"
            disabled={deletingBusy}
            onClick={async () => {
              setDeletingBusy(true);
              try {
                await run(
                  () =>
                    api(`${base}/${deleting.id}/delete`, "POST", {}, deleteKey),
                  deleting.visits
                    ? "Đã ẩn hồ sơ khách có lịch sử."
                    : "Đã xóa hồ sơ khách tạo nhầm.",
                );
                setDeleting(undefined);
                await load();
              } catch (e) {
                setError((e as Error).message);
              } finally {
                setDeletingBusy(false);
              }
            }}
          >
            Xác nhận xóa hồ sơ
          </Button>
        </Modal>
      )}
      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(undefined)}>
          <p>
            {selected.visits} lượt lưu trú ·{" "}
            {selected.notes || "Chưa có ghi chú"}
          </p>
          <p className="muted">
            Loại phòng thường dùng ·{" "}
            {Object.entries(
              history.reduce<Record<string, number>>((s, h) => {
                const name = h.stay.room.category.name;
                s[name] = (s[name] ?? 0) + 1;
                return s;
              }, {}),
            )
              .sort((a, b) => b[1] - a[1])
              .map(([name, count]) => `${name} (${count})`)
              .join(", ") || "—"}
          </p>
          {(config.member.role === "OWNER" ||
            config.member.permissions.includes("sensitive")) && (
            <Button
              variant="secondary"
              onClick={() =>
                api<{ identity: string; phone: string }>(
                  `${base}/${selected.id}/sensitive`,
                )
                  .then(setSensitive)
                  .catch((e) => setError(e.message))
              }
            >
              Xem giấy tờ và điện thoại
            </Button>
          )}
          {sensitive && (
            <p>
              Giấy tờ {sensitive.identity} · Điện thoại {sensitive.phone || "—"}
            </p>
          )}
          {history.map((h) => (
            <div className="history-row" key={h.stay.id}>
              <strong>Phòng {h.stay.room.name}</strong>
              <p>
                {time(h.stay.checkIn, config.hotel.timezone)} —{" "}
                {time(h.stay.checkOut, config.hotel.timezone)}
              </p>
              {h.stay.invoice && (
                <a
                  href={`/invoices/${h.stay.invoice.id}?hotel=${config.hotel.id}`}
                  target="_blank"
                >
                  {h.stay.invoice.number} ·{" "}
                  {money(h.stay.invoice.total, config.hotel.currency)}
                </a>
              )}
            </div>
          ))}
        </Modal>
      )}
      {create && (
        <Modal title="Thêm khách hàng" onClose={() => setCreate(false)}>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const data = Object.fromEntries(new FormData(e.currentTarget));
              if (!data.birthDate) delete data.birthDate;
              await run(async () => {
                await api(base, "POST", data);
                setCreate(false);
                await load();
              }).catch(() => {});
            }}
          >
            <label>
              Họ tên
              <input name="name" required minLength={2} />
            </label>
            <label>
              Giấy tờ
              <input name="identity" required minLength={3} />
            </label>
            <label>
              Điện thoại
              <input name="phone" />
            </label>
            <label>
              Ngày sinh
              <input name="birthDate" type="date" />
            </label>
            <label>
              Ghi chú
              <textarea name="notes" />
            </label>
            <Button>Lưu khách</Button>
          </form>
        </Modal>
      )}
    </>
  );
}
export function InvoicesPanel({ config, run }: { config: Config; run: Run }) {
  const [rows, setRows] = useState<Invoice[]>([]);
  const [selected, setSelected] = useState<Invoice>();
  const [error, setError] = useState("");
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const base = `hotels/${config.hotel.id}/invoices`;
  const load = useCallback(
    () =>
      api<Invoice[]>(base)
        .then(setRows)
        .catch((e) => setError(e.message)),
    [base],
  );
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <>
      <div className="section-heading">
        <div>
          <h2>Hóa đơn & thanh toán</h2>
          <p className="muted">
            Lịch sử tiền phòng, khoản thực thu và công nợ.
          </p>
        </div>
        <Button variant="secondary" onClick={() => void load()}>
          Làm mới hóa đơn
        </Button>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hóa đơn</th>
              <th>Phòng</th>
              <th>Ngày lập</th>
              <th>Tổng tiền</th>
              <th>Còn nợ</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((i) => {
              const debt =
                i.total - i.payments.reduce((s, p) => s + p.amount, 0);
              return (
                <tr key={i.id}>
                  <td>
                    <a
                      href={`/invoices/${i.id}?hotel=${config.hotel.id}`}
                      target="_blank"
                    >
                      {i.number}
                    </a>
                  </td>
                  <td>{i.stay.room.name}</td>
                  <td>{time(i.createdAt, config.hotel.timezone)}</td>
                  <td>{money(i.total, i.hotelSnapshot.currency)}</td>
                  <td className={debt ? "rose" : ""}>
                    {money(debt, i.hotelSnapshot.currency)}
                  </td>
                  <td>
                    {debt > 0 && (
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setSelected(i);
                          setKey(crypto.randomUUID());
                        }}
                      >
                        Thu công nợ
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!rows.length && (
          <div className="empty-state">
            Hóa đơn xuất hiện sau khi trả phòng.
          </div>
        )}
      </div>
      {rows.length >= 200 && (
        <Button
          variant="secondary"
          onClick={async () => {
            try {
              const more = await api<Invoice[]>(
                `${base}?cursor=${rows.at(-1)!.id}`,
              );
              setRows([...rows, ...more]);
            } catch (e) {
              setError((e as Error).message);
            }
          }}
        >
          Tải hóa đơn cũ hơn
        </Button>
      )}
      {selected && (
        <Modal
          title={`Thu tiền · ${selected.number}`}
          onClose={() => setSelected(undefined)}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              setBusy(true);
              try {
                await run(async () => {
                  await api(
                    `${base}/${selected.id}/payments`,
                    "POST",
                    {
                      amount: Number(f.get("amount")),
                      method: f.get("method"),
                    },
                    key,
                  );
                  await load();
                  setSelected(undefined);
                }, "Đã ghi nhận thanh toán.");
              } catch {
              } finally {
                setBusy(false);
              }
            }}
          >
            <label>
              Số tiền
              <input
                name="amount"
                type="number"
                min="1"
                max={
                  selected.total -
                  selected.payments.reduce((s, p) => s + p.amount, 0)
                }
                required
              />
            </label>
            <label>
              Phương thức
              <select name="method">
                <option value="CASH">Tiền mặt</option>
                <option value="TRANSFER">Chuyển khoản</option>
              </select>
            </label>
            <Button disabled={busy}>Ghi nhận thu tiền</Button>
          </form>
        </Modal>
      )}
    </>
  );
}
export function ReportsPanel({ config }: { config: Config }) {
  const today = Temporal.Now.zonedDateTimeISO(
    config.hotel.timezone,
  ).toPlainDate();
  const [from, setFrom] = useState(today.with({ day: 1 }).toString());
  const [to, setTo] = useState(today.toString());
  const [room, setRoom] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [method, setMethod] = useState("");
  const [data, setData] = useState<Report>();
  const [error, setError] = useState("");
  const params = new URLSearchParams({
    from,
    to,
    ...(room ? { roomId: room } : {}),
    ...(category ? { categoryId: category } : {}),
    ...(type ? { rentalType: type } : {}),
    ...(method ? { method } : {}),
  }).toString();
  const base = `hotels/${config.hotel.id}/reports?${params}`;
  const [rooms, setRooms] = useState<{ id: string; name: string }[]>([]);
  useEffect(() => {
    api<{ id: string; name: string }[]>(`hotels/${config.hotel.id}/rooms`)
      .then(setRooms)
      .catch((e) => setError(e.message));
  }, [config.hotel.id]);
  useEffect(() => {
    api<Report>(base)
      .then((result) => {
        setData(result);
        setError("");
      })
      .catch((e) => setError(e.message));
  }, [base]);
  function period(value: string) {
    let start = today;
    let end = today;
    if (value === "week") start = today.subtract({ days: today.dayOfWeek - 1 });
    if (value === "month") start = today.with({ day: 1 });
    if (value === "year") start = today.with({ month: 1, day: 1 });
    if (value === "previous") {
      end = today.with({ day: 1 }).subtract({ days: 1 });
      start = end.with({ day: 1 });
    }
    setFrom(start.toString());
    setTo(end.toString());
  }
  return (
    <>
      <div className="section-heading">
        <div>
          <h2>Báo cáo kinh doanh</h2>
          <p className="muted">
            Theo ngày địa phương · {config.hotel.timezone}
          </p>
        </div>
        <div className="inline-fields">
          <a
            className="button button-secondary"
            href={`/api/${base}&format=csv`}
          >
            Xuất CSV
          </a>
          <Button variant="secondary" onClick={() => window.print()}>
            In báo cáo
          </Button>
        </div>
      </div>
      <div className="panel">
        <div className="toolbar">
          <select
            aria-label="Kỳ báo cáo"
            defaultValue="month"
            onChange={(e) => period(e.target.value)}
          >
            <option value="day">Hôm nay</option>
            <option value="week">Tuần này</option>
            <option value="month">Tháng này</option>
            <option value="year">Năm nay</option>
            <option value="previous">Tháng trước</option>
          </select>
          <label>
            Từ ngày
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </label>
          <label>
            Đến ngày
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </label>
        </div>
        <div className="toolbar">
          <select
            aria-label="Phòng báo cáo"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          >
            <option value="">Mọi phòng</option>
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Loại phòng báo cáo"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Mọi loại phòng</option>
            {config.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Loại thuê báo cáo"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Mọi loại thuê</option>
            {Object.entries(rentalLabels).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          <select
            aria-label="Phương thức báo cáo"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
          >
            <option value="">Mọi thanh toán</option>
            <option value="CASH">Tiền mặt</option>
            <option value="TRANSFER">Chuyển khoản</option>
          </select>
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      {data && (
        <>
          <div className="stats-grid">
            {[
              ["Đã thu", money(data.collected, config.hotel.currency)],
              [
                "Nợ hóa đơn lập trong kỳ",
                money(data.outstanding, config.hotel.currency),
              ],
              ["Công suất theo thời gian", `${data.occupancy.toFixed(1)}%`],
              ["Lượt nhận / trả", `${data.checkIns} / ${data.checkOuts}`],
            ].map(([label, value]) => (
              <section className="stat" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </section>
            ))}
          </div>
          <div className="overview-grid">
            <section className="panel">
              <h3>Thu theo ngày</h3>
              {data.daily.map((d) => (
                <div className="row-button" key={d.date}>
                  <span>{d.date}</span>
                  <strong>{money(d.revenue, config.hotel.currency)}</strong>
                </div>
              ))}
            </section>
            <section className="panel">
              <h3>Hiệu quả phòng</h3>
              {Object.entries(data.roomRevenue).map(([r, amount]) => (
                <div className="row-button" key={r}>
                  <span>Phòng {r}</span>
                  <strong>{money(amount, config.hotel.currency)}</strong>
                </div>
              ))}
            </section>
          </div>
        </>
      )}
      {(config.member.role === "OWNER" ||
        config.member.permissions.includes("guestExport")) && (
        <a
          className="button button-secondary"
          href={`/api/hotels/${config.hotel.id}/guest-export?from=${from}&to=${to}`}
        >
          Xuất danh sách lưu trú được phân quyền
        </a>
      )}
    </>
  );
}
