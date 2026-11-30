"use client";
import { useState } from "react";
import {
  BedDouble,
  Search,
  Grid2X2,
  List,
  Clock3,
  Users,
  Plus,
  AlertCircle,
  SlidersHorizontal,
  Building2,
  CircleCheck,
  Brush,
  UserRound,
  Ellipsis,
  Wrench,
} from "lucide-react";
import { useNow } from "@/hooks/use-now";
import { calculateStayPrice } from "@/domain/pricing/engine";
import { money, rentalLabels, statusLabels, time } from "@/lib/client";
import type { Config, Room } from "@/lib/types";

export function liveRoom(room: Room, now: Date): Room {
  if (!room.stay) return room;
  try {
    const price = calculateStayPrice(
      room.stay.snapshot.data,
      room.stay.checkIn,
      now,
      room.stay.pricingChanges.map((change) => ({
        startsAt: change.startsAt,
        snapshot: change.snapshot,
      })),
    );
    const extrasTotal = room.stay.charges.reduce(
      (sum, charge) => sum + charge.amount,
      0,
    );
    return {
      ...room,
      status: price.status,
      estimate: {
        ...price,
        roomTotal: price.total,
        extrasTotal,
        total: price.total + extrasTotal,
      },
    };
  } catch {
    return room;
  }
}
export function elapsed(checkIn: string, now: Date) {
  const seconds = Math.max(
    0,
    Math.floor((now.getTime() - new Date(checkIn).getTime()) / 1000),
  );
  return [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}
const statuses = [
  "AVAILABLE",
  "OCCUPIED",
  "GRACE",
  "OVERDUE",
  "CLEANING",
  "MAINTENANCE",
] as const;
export function RoomBoard({
  rooms,
  config,
  openRoom,
}: {
  rooms: Room[];
  config: Config;
  openRoom: (room: Room) => void;
}) {
  const now = useNow();
  const [search, setSearch] = useState("");
  const [floor, setFloor] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [list, setList] = useState(false);
  const current = rooms
    .filter((r) => r.active && r.floor.active && r.category.active)
    .map((r) => liveRoom(r, now));
  const occupied = current.filter((r) => r.stay).length;
  const visible = current.filter(
    (r) =>
      (!floor || r.floorId === floor) &&
      (!status ||
        (status === "IN_USE" ? Boolean(r.stay) : r.status === status)) &&
      (!category || r.categoryId === category) &&
      (
        r.name +
        " " +
        (r.stay?.guests.find((g) => g.primary)?.customer.name ?? "")
      )
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="inventory-stats">
        {(
          [
            ["Tổng số phòng", current.length, Building2, "total"],
            ["Đang có khách", occupied, UserRound, "occupied"],
            [
              "Sẵn sàng",
              current.filter((r) => r.status === "AVAILABLE").length,
              CircleCheck,
              "ready",
            ],
            [
              "Chờ dọn",
              current.filter((r) => r.status === "CLEANING").length,
              Brush,
              "cleaning",
            ],
          ] as const
        ).map(([label, value, Icon, tone]) => (
          <div className={`inventory-stat ${tone}`} key={tone}>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
            <i>
              <Icon size={20} />
            </i>
          </div>
        ))}
      </div>
      <div className="inventory-tools">
        <label className="search-field">
          <Search size={18} />
          <input
            aria-label="Tìm phòng"
            placeholder="Tìm phòng hoặc tên khách…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <div className="inventory-shortcuts">
          {(
            [
              ["", "Tất cả phòng"],
              ["AVAILABLE", "Sẵn sàng"],
              ["IN_USE", "Có khách"],
              ["CLEANING", "Chờ dọn"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              aria-pressed={status === id}
              onClick={() => setStatus(id)}
            >
              {id ? (
                <i className={`dot ${id === "IN_USE" ? "OCCUPIED" : id}`} />
              ) : (
                <Grid2X2 size={15} />
              )}{" "}
              {label}
            </button>
          ))}
          <button
            aria-label="Bộ lọc chi tiết"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal size={16} />
          </button>
        </div>
      </div>
      <div className="inventory-options" hidden={!filtersOpen}>
        <div className="board-selects">
          <select
            aria-label="Lọc tầng"
            value={floor}
            onChange={(e) => setFloor(e.target.value)}
          >
            <option value="">Tất cả tầng</option>
            {config.floors.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Lọc loại phòng"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Tất cả loại phòng</option>
            {config.categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Lọc trạng thái"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Mọi trạng thái</option>
            <option value="IN_USE">Tất cả phòng có khách</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {statusLabels[s]}
              </option>
            ))}
          </select>
        </div>
        <div className="segmented">
          <button
            aria-label="Dạng lưới"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <Grid2X2 size={17} />
          </button>
          <button
            aria-label="Dạng danh sách"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List size={17} />
          </button>
        </div>
      </div>
      {config.floors
        .filter((f) => !floor || f.id === floor)
        .map((f) => {
          const group = visible.filter((r) => r.floorId === f.id);
          if (!group.length) return null;
          return (
            <section className="floor-section" key={f.id}>
              <div className="floor-heading">
                <h2>{f.name}</h2>
                <span>
                  {group.filter((r) => r.status === "AVAILABLE").length} trống /{" "}
                  {group.length} phòng
                </span>
                <div />
              </div>
              <div className={list ? "room-list" : "room-grid"}>
                {group.map((r) => {
                  const expected =
                    r.stay?.plannedCheckout ?? r.estimate?.deadline;
                  const late =
                    expected && now.getTime() > new Date(expected).getTime();
                  const label =
                    r.status === "OVERDUE" &&
                    r.estimate?.rentalType === "HOURLY"
                      ? "Giờ tiếp theo"
                      : statusLabels[r.status];
                  return (
                    <button
                      key={r.id}
                      className={`room-card ${r.status}`}
                      onClick={() => openRoom(r)}
                      aria-label={`Phòng ${r.name}, ${label}`}
                    >
                      <div className="room-card-tag">
                        <span>{r.category.name}</span>
                        <Ellipsis aria-hidden size={16} />
                      </div>
                      <div className="room-card-head">
                        <strong>{r.name}</strong>
                        <span className={`status-pill ${r.status}`}>
                          <i className={`dot ${r.status}`} />
                          {label}
                        </span>
                      </div>
                      {r.stay ? (
                        <>
                          <div className="room-guest">
                            <i className="initial-avatar">
                              {r.stay.guests
                                .find((g) => g.primary)
                                ?.customer.name.trim()
                                .split(/\s+/)
                                .at(-1)
                                ?.slice(0, 1)}
                            </i>
                            <span>
                              {
                                r.stay.guests.find((g) => g.primary)?.customer
                                  .name
                              }
                            </span>
                            <small>
                              {
                                rentalLabels[
                                  r.estimate?.rentalType ?? r.stay.rentalType
                                ]
                              }
                            </small>
                          </div>
                          <dl className="room-times">
                            <dt>Nhận phòng</dt>
                            <dd>
                              {time(r.stay.checkIn, config.hotel.timezone)}
                            </dd>
                            <dt>
                              {r.stay.plannedCheckout ? "Hẹn trả" : "Hạn trả"}
                            </dt>
                            <dd>
                              {expected
                                ? time(expected, config.hotel.timezone)
                                : "Chưa hẹn giờ trả"}
                            </dd>
                          </dl>
                          <div className={`room-clock ${late ? "late" : ""}`}>
                            <Clock3 size={14} />
                            <span>Đã ở</span>
                            <strong>{elapsed(r.stay.checkIn, now)}</strong>
                          </div>
                          {late && (
                            <div className="room-warning">
                              <AlertCircle size={13} />
                              Quá {r.stay.plannedCheckout ? "hẹn" : "hạn"}{" "}
                              {Math.floor(
                                (now.getTime() -
                                  new Date(expected!).getTime()) /
                                  60000,
                              )}{" "}
                              phút
                            </div>
                          )}
                          {!late && r.status === "GRACE" && (
                            <div className="room-warning grace">
                              <Clock3 size={13} />
                              Đang trong thời gian ân hạn
                            </div>
                          )}
                          <div className="room-amount">
                            <span>Tạm tính</span>
                            <strong>
                              {money(
                                r.estimate?.total ?? 0,
                                r.stay.currentSnapshot.currency,
                              )}
                            </strong>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="room-empty">
                            <Users size={15} />
                            <span>Tối đa {r.capacity} khách</span>
                          </div>
                          <p className="room-facilities">
                            {r.facilities
                              .map((x) => x.facility.name)
                              .join(" · ") || r.category.name}
                          </p>
                          <div className="room-action">
                            {r.status === "AVAILABLE" ? (
                              <>
                                <Plus size={15} />
                                Nhận phòng
                              </>
                            ) : r.status === "CLEANING" ? (
                              <>
                                <Brush size={15} />
                                Xác nhận đã dọn
                              </>
                            ) : (
                              <>
                                <Wrench size={15} />
                                Xem bảo trì
                              </>
                            )}
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      {!visible.length && (
        <div className="empty-state">
          <BedDouble size={32} />
          <h3>Không tìm thấy phòng phù hợp</h3>
          <p>Thử đổi bộ lọc hoặc tạo thêm phòng trong Quản trị.</p>
        </div>
      )}
    </>
  );
}
