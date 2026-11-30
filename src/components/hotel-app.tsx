"use client";
import Link from "next/link";
import { Temporal } from "@js-temporal/polyfill";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Hotel,
  LayoutDashboard,
  BedDouble,
  Users,
  Receipt,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Plus,
  RefreshCw,
  Clock3,
  Wallet,
  Menu,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  accessibleBrand,
  actionLabels,
  api,
  money,
  rentalLabels,
  time,
} from "@/lib/client";
import type { Config, Dashboard, Member, Room } from "@/lib/types";
import { Button } from "./ui/button";

import { OperationsTimeline } from "./operations-timeline";
import { RoomBoard } from "./room-board";
import { StayDialog } from "./stay-dialog";
import { CustomersPanel, InvoicesPanel, ReportsPanel } from "./operations";
import { RoomEditor, AdminPanel } from "./admin";
const nav = [
  ["rooms", "Sơ đồ phòng", BedDouble],
  ["dashboard", "Vận hành", LayoutDashboard],
  ["finances", "Doanh thu", Wallet],
  ["customers", "Khách hàng", Users],
  ["invoices", "Hóa đơn", Receipt],
  ["reports", "Báo cáo", ChartNoAxesCombined],
  ["settings", "Quản trị", Settings],
] as const;
export function HotelApp() {
  const [hotelId, setHotelId] = useState("");
  const selection = useRef({ id: "", version: 0 });
  const chooseHotel = useCallback((id: string) => {
    if (selection.current.id === id) return;
    selection.current = { id, version: selection.current.version + 1 };
    setHotelId(id);
  }, []);
  const [name, setName] = useState("");
  const [config, setConfig] = useState<Config>();
  const [dashboard, setDashboard] = useState<Dashboard>();
  const [view, setView] = useState("rooms");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [room, setRoom] = useState<Room | null>(null);
  const [addRoom, setAddRoom] = useState(false);

  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    api<{ memberships: Member[]; user: { name: string } }>("hotels")
      .then((result) => {
        setName(result.user.name);
        const saved = localStorage.getItem("hy-hotel");
        chooseHotel(
          result.memberships.find((m) => m.hotelId === saved)?.hotelId ??
            result.memberships[0]?.hotelId ??
            "",
        );
      })
      .catch((e) => setError(e.message));
  }, [chooseHotel]);
  const refresh = useCallback(async () => {
    if (!hotelId || selection.current.id !== hotelId) return;
    const version = selection.current.version;
    try {
      const [c, d] = await Promise.all([
        api<Config>(`hotels/${hotelId}/config`),
        api<Dashboard>(`hotels/${hotelId}/dashboard`),
      ]);
      if (selection.current.version !== version) return;
      setConfig(c);
      setDashboard(d);
      setError("");
    } catch (e) {
      if (selection.current.version === version) setError((e as Error).message);
    }
  }, [hotelId]);
  useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), 15000);
    return () => clearInterval(timer);
  }, [refresh]);
  async function run(
    work: () => Promise<unknown>,
    message = "Đã lưu thay đổi.",
  ) {
    setBusy(true);
    setError("");
    try {
      await work();
      setNotice(message);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
      throw e;
    } finally {
      setBusy(false);
    }
  }
  const allowed = (permission: string) =>
    config?.member.role === "OWNER" ||
    config?.member.permissions.includes(permission);
  const title = nav.find((n) => n[0] === view)?.[1] ?? "Sơ đồ phòng";
  return (
    <div
      className="app-shell"
      style={
        {
          "--primary": config?.hotel.primaryColor,
          "--primary-dark": accessibleBrand(
            config?.hotel.primaryColor ?? "#91425D",
          ),
        } as React.CSSProperties
      }
    >
      {mobile && (
        <button
          className="sidebar-backdrop"
          aria-label="Đóng menu"
          onClick={() => setMobile(false)}
        />
      )}
      <aside className={`sidebar ${mobile ? "sidebar-open" : ""}`}>
        <Link href="/" className="brand">
          {config?.hotel.logo ? (
            <Image
              src={config.hotel.logo}
              alt="Logo"
              className="logo"
              width={36}
              height={36}
              unoptimized
            />
          ) : (
            <Hotel size={28} />
          )}
          <div>
            <strong>{config?.hotel.name ?? "Hoàng Yến"}</strong>
            <small>Hotel Management</small>
          </div>
        </Link>
        <nav aria-label="Điều hướng chính">
          {[
            ["Vận hành", ["rooms", "dashboard", "customers"]],
            ["Tài chính", ["finances", "invoices", "reports"]],
            ["Thiết lập", ["settings"]],
          ].map(([group, ids]) => (
            <div className="nav-group" key={String(group)}>
              <span className="nav-group-label">{group}</span>
              {nav
                .filter(
                  ([id]) =>
                    (ids as string[]).includes(id) &&
                    (!["finances", "reports"].includes(id) ||
                      allowed("reports")) &&
                    (id !== "settings" ||
                      ["pricing", "settings", "employees", "audit"].some(
                        allowed,
                      )),
                )
                .map(([id, label, Icon]) => (
                  <button
                    key={id}
                    className={view === id ? "nav-active" : ""}
                    onClick={() => {
                      setView(id);
                      setMobile(false);
                    }}
                  >
                    <Icon size={18} />
                    {label}
                  </button>
                ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="user-block">
            <div className="avatar">{name.slice(0, 1)}</div>
            <div>
              <strong>{name}</strong>
              <small>
                {config?.member.role === "OWNER" ? "Chủ khách sạn" : "Lễ tân"}
              </small>
            </div>
            <button
              aria-label="Đăng xuất"
              onClick={async () => {
                await api("auth/logout", "POST", {});
                location.assign("/login");
              }}
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header
          className={view === "rooms" ? "topbar inventory-title" : "topbar"}
        >
          <button
            className="icon-button mobile-menu"
            aria-label="Mở menu"
            onClick={() => setMobile(!mobile)}
          >
            <Menu />
          </button>
          <div>
            <span className="eyebrow">{config?.hotel.name ?? "Hoàng Yến"}</span>
            <h1>{title}</h1>
            {view === "rooms" && (
              <p>Theo dõi tình trạng phòng và khách lưu trú theo tầng.</p>
            )}
          </div>
          <div className="topbar-right">
            {view === "rooms" && allowed("pricing") && (
              <Button onClick={() => setAddRoom(true)} aria-label="Thêm phòng">
                <Plus size={16} />
                Thêm phòng
              </Button>
            )}
            <span className="muted small">
              {dashboard && time(dashboard.now, config?.hotel.timezone)}
            </span>
            <Button
              variant="secondary"
              onClick={() => void refresh()}
              aria-label="Làm mới"
            >
              <RefreshCw size={16} />
              <span>Làm mới</span>
            </Button>
          </div>
        </header>
        <div className="page-content">
          {error && (
            <div className="error banner" role="alert">
              {error}
              <button onClick={() => setError("")}>Đóng</button>
            </div>
          )}
          {notice && (
            <div className="success banner" role="status">
              {notice}
              <button onClick={() => setNotice("")}>Đóng</button>
            </div>
          )}
          {!config || !dashboard ? (
            <div className="empty-state">
              {error
                ? "Chưa thể tải dữ liệu."
                : "Đang tải không gian khách sạn…"}
            </div>
          ) : (
            <>
              {view === "dashboard" && (
                <OperationsOverview
                  data={dashboard}
                  config={config}
                  openRoom={setRoom}
                />
              )}
              {view === "finances" && allowed("reports") && (
                <Overview data={dashboard} config={config} />
              )}
              {view === "rooms" && (
                <RoomBoard
                  rooms={dashboard.rooms}
                  config={config}
                  openRoom={setRoom}
                />
              )}
              {view === "customers" && (
                <CustomersPanel config={config} run={run} />
              )}
              {view === "invoices" && (
                <InvoicesPanel config={config} run={run} />
              )}
              {view === "reports" && allowed("reports") && (
                <ReportsPanel config={config} />
              )}
              {view === "settings" && (
                <AdminPanel
                  config={config}
                  rooms={dashboard.rooms}
                  run={run}
                  busy={busy}
                />
              )}
            </>
          )}
        </div>
      </main>
      {room && config && (
        <StayDialog
          room={dashboard?.rooms.find((r) => r.id === room.id) ?? room}
          config={config}
          onClose={() => setRoom(null)}
          run={run}
          rooms={dashboard?.rooms ?? []}
        />
      )}
      {addRoom && config && allowed("pricing") && (
        <RoomEditor
          room={null}
          config={config}
          busy={busy}
          run={run}
          onClose={() => setAddRoom(false)}
        />
      )}
    </div>
  );
}
function Overview({ data, config }: { data: Dashboard; config: Config }) {
  const today = Temporal.Instant.from(data.now)
    .toZonedDateTimeISO(config.hotel.timezone)
    .toPlainDate();
  const revenueDays = Array.from({ length: 7 }, (_, index) => {
    const date = today.subtract({ days: 6 - index }).toString();
    return {
      date,
      revenue: data.trend.daily.find((day) => day.date === date)?.revenue ?? 0,
    };
  });
  const occupied = data.rooms.filter((r) => r.active && r.stay);
  const estimated = occupied.reduce((s, r) => s + (r.estimate?.total ?? 0), 0);
  const stats = [
    [
      "Thực thu hôm nay",
      money(data.today.collected, config.hotel.currency),
      Wallet,
    ],
    [
      "Công nợ hóa đơn trong ngày",
      money(data.today.outstanding, config.hotel.currency),
      Receipt,
    ],
    [
      "Thực thu 7 ngày",
      money(data.trend.collected, config.hotel.currency),
      Wallet,
    ],
    ["Tạm tính đang ở", money(estimated, config.hotel.currency), Clock3],
  ] as const;
  return (
    <>
      <div className="section-heading">
        <div>
          <h2>Tổng quan tài chính</h2>
          <p className="muted">
            Tiền đã thu, công nợ và tiền phòng tạm tính được trình bày riêng.
          </p>
        </div>
      </div>
      <div className="stats-grid">
        {stats.map(([label, value, Icon]) => (
          <section className="stat" key={label}>
            <div>
              <span>{label}</span>
              <Icon size={19} />
            </div>
            <strong>{value}</strong>
          </section>
        ))}
      </div>
      <div className="overview-grid">
        <section className="panel">
          <div className="section-heading">
            <h3>Doanh thu 7 ngày</h3>
            <span className="muted small">Tiền thực thu</span>
          </div>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueDays}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eee"
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11 }}
                  tickFormatter={(value) =>
                    String(value).slice(5).split("-").reverse().join("/")
                  }
                  axisLine={false}
                  tickLine={false}
                  minTickGap={16}
                />
                <YAxis
                  tick={{ fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={55}
                  domain={[
                    0,
                    (max: number) =>
                      Math.max(
                        config.hotel.currency === "VND" ? 100000 : 10000,
                        max,
                      ),
                  ]}
                  tickFormatter={(v) =>
                    config.hotel.currency === "VND"
                      ? `${Number(v) / 1000}k`
                      : money(Number(v), config.hotel.currency)
                  }
                />
                <Tooltip
                  formatter={(v) => money(Number(v), config.hotel.currency)}
                />
                <Bar
                  isAnimationActive={false}
                  dataKey="revenue"
                  name="Đã thu"
                  fill="var(--primary)"
                  maxBarSize={44}
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {data.trend.daily.length === 0 && (
            <p className="muted">Chưa có thanh toán trong khoảng này.</p>
          )}
        </section>
        <section className="panel">
          <h3>Doanh thu theo loại thuê</h3>
          {!Object.keys(data.trend.rentalTypes).length && (
            <p className="muted small">
              Chưa có khoản thu trong 7 ngày gần nhất.
            </p>
          )}
          <dl className="details">
            <dt>7 ngày gần nhất</dt>
            <dd>
              {Object.entries(data.trend.rentalTypes).map(([type, sum]) => (
                <div key={type}>
                  {rentalLabels[type]} · {money(sum, config.hotel.currency)}
                </div>
              ))}
            </dd>
          </dl>
        </section>
      </div>
    </>
  );
}

function OperationsOverview({
  data,
  config,
  openRoom,
}: {
  data: Dashboard;
  config: Config;
  openRoom: (room: Room) => void;
}) {
  const active = data.rooms.filter((room) => room.active);
  const occupied = active.filter((room) => room.stay);
  return (
    <>
      <div className="section-heading">
        <div>
          <h2>Vận hành hôm nay</h2>
          <p className="muted">
            Tình trạng phòng, lịch trả và hoạt động của cơ sở.
          </p>
        </div>
      </div>
      <div className="stats-grid">
        {[
          [
            "Phòng sẵn sàng",
            active.filter((r) => r.status === "AVAILABLE").length,
          ],
          ["Đang có khách", occupied.length],
          [
            "Nhận / trả hôm nay",
            `${data.today.checkIns} / ${data.today.checkOuts}`,
          ],
          [
            "Chờ dọn / bảo trì",
            active.filter((r) => ["CLEANING", "MAINTENANCE"].includes(r.status))
              .length,
          ],
        ].map(([label, value]) => (
          <section className="stat" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </section>
        ))}
      </div>
      <OperationsTimeline data={data} config={config} openRoom={openRoom} />
      <div className="overview-grid">
        <section className="panel">
          <h3>Lịch trả phòng</h3>
          {occupied
            .filter((r) => r.estimate?.deadline || r.stay?.plannedCheckout)
            .sort(
              (a, b) =>
                new Date(
                  a.estimate?.deadline ?? a.stay!.plannedCheckout!,
                ).getTime() -
                new Date(
                  b.estimate?.deadline ?? b.stay!.plannedCheckout!,
                ).getTime(),
            )
            .slice(0, 8)
            .map((r) => (
              <button
                className="row-button"
                key={r.id}
                onClick={() => openRoom(r)}
              >
                <strong>Phòng {r.name}</strong>
                <span>
                  {time(
                    r.estimate?.deadline ?? r.stay?.plannedCheckout,
                    config.hotel.timezone,
                  )}
                </span>
              </button>
            ))}
          {!occupied.length && <p className="muted">Chưa có khách đang ở.</p>}
        </section>
        <section className="panel">
          <h3>Hoạt động gần đây</h3>
          {data.recent.map((a) => (
            <div className="activity" key={a.id}>
              <span>{actionLabels[a.action] ?? a.action}</span>
              <small>{time(a.createdAt, config.hotel.timezone)}</small>
            </div>
          ))}
          {!data.recent.length && (
            <p className="muted">Các thao tác sẽ xuất hiện tại đây.</p>
          )}
        </section>
      </div>
    </>
  );
}
