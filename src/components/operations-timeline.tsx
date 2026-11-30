"use client";
import { useEffect, useState, useRef } from "react";
import { Temporal } from "@js-temporal/polyfill";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { api, time } from "@/lib/client";
import type { Config, Dashboard, Room } from "@/lib/types";
type Segment = {
  id: string;
  roomId: string;
  start: string;
  end: string | null;
  expected: string | null;
  guest: string;
  active: boolean;
};
export function OperationsTimeline({
  data,
  config,
  openRoom,
}: {
  data: Dashboard;
  config: Config;
  openRoom: (room: Room) => void;
}) {
  const today = Temporal.Instant.from(data.now)
    .toZonedDateTimeISO(config.hotel.timezone)
    .toPlainDate();
  const [span, setSpan] = useState(1);
  const scroll = useRef<HTMLDivElement>(null);
  const [from, setFrom] = useState(() => today.toString());
  const [floor, setFloor] = useState("");
  const [selected, setSelected] = useState<Segment | null>(null);
  const [segments, setSegments] = useState<Segment[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    api<{ segments: Segment[] }>(
      `hotels/${config.hotel.id}/operations?from=${from}`,
    )
      .then((result) => {
        if (!cancelled) {
          setSegments(result.segments);
          setError("");
          setLoading(false);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e.message);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [from, config.hotel.id, data.now]);
  const startDate = Temporal.PlainDate.from(from);
  const dates = Array.from({ length: 7 }, (_, i) => startDate.add({ days: i }));
  const start = startDate.toZonedDateTime(
    config.hotel.timezone,
  ).epochMilliseconds;
  const end = startDate
    .add({ days: span })
    .toZonedDateTime(config.hotel.timezone).epochMilliseconds;
  const rooms = data.rooms.filter(
    (r) => r.active && (!floor || r.floorId === floor),
  );
  useEffect(() => {
    if (
      !loading &&
      scroll.current &&
      span === 1 &&
      scroll.current.dataset.range !== from
    ) {
      scroll.current.dataset.range = from;
      scroll.current.scrollLeft = Math.max(
        0,
        Temporal.Instant.from(data.now).toZonedDateTimeISO(
          config.hotel.timezone,
        ).hour *
          67 -
          350,
      );
    }
  }, [loading, span, from, data.now, config.hotel.timezone]);
  return (
    <section className="panel operations-calendar">
      <div className="section-heading">
        <div>
          <h3>
            <CalendarDays size={18} />
            Lịch lưu trú theo phòng
          </h3>
          <p className="muted small">
            Lượt đang ở và lịch sử thực tế · giờ hẹn trả hiển thị nét đứt
          </p>
        </div>
        <div className="calendar-navigation">
          <button
            className={span === 1 ? "active" : ""}
            onClick={() => {
              setSpan(1);
              setFrom(today.toString());
            }}
          >
            Ngày
          </button>
          <button
            className={span === 7 ? "active" : ""}
            onClick={() => {
              setSpan(7);
              setFrom(today.subtract({ days: 2 }).toString());
            }}
          >
            Tuần
          </button>
          <button
            aria-label="Tuần trước"
            onClick={() => {
              setLoading(true);
              setFrom(startDate.subtract({ days: span }).toString());
            }}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => {
              setLoading(true);
              setFrom(today.toString());
            }}
          >
            Hôm nay
          </button>
          <button
            aria-label="Tuần sau"
            onClick={() => {
              setLoading(true);
              setFrom(startDate.add({ days: span }).toString());
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <label className="calendar-floor">
        Tầng
        <select
          aria-label="Tầng trong lịch"
          value={floor}
          onChange={(e) => setFloor(e.target.value)}
        >
          <option value="">Tất cả tầng</option>
          {config.floors
            .filter((f) => f.active)
            .map((f) => (
              <option value={f.id} key={f.id}>
                {f.name}
              </option>
            ))}
        </select>
      </label>
      {selected && (
        <div className="calendar-selection">
          <div>
            <strong>{selected.guest}</strong>
            <p>
              {time(selected.start, config.hotel.timezone)} →{" "}
              {selected.end
                ? time(selected.end, config.hotel.timezone)
                : selected.expected
                  ? "Hẹn trả " + time(selected.expected, config.hotel.timezone)
                  : "Đang ở, chưa hẹn trả"}
            </p>
          </div>
          <button
            type="button"
            aria-label="Đóng chi tiết lượt ở"
            onClick={() => setSelected(null)}
          >
            ×
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <div className="calendar-scroll" ref={scroll} aria-busy={loading}>
        <div
          className={span === 1 ? "calendar-grid day-view" : "calendar-grid"}
        >
          <div className="calendar-head">
            <span>Phòng</span>
            <div>
              {span === 1
                ? Array.from({ length: 24 }, (_, hour) => (
                    <span key={hour}>
                      <strong>{hour}:00</strong>
                      <small>
                        {startDate.day}/{startDate.month}
                      </small>
                    </span>
                  ))
                : dates.map((date) => (
                    <span
                      className={date.equals(today) ? "today" : ""}
                      key={date.toString()}
                    >
                      <strong>
                        {date.day}/{date.month}
                      </strong>
                      <small>
                        {date.equals(today)
                          ? "Hôm nay"
                          : ["", "T2", "T3", "T4", "T5", "T6", "T7", "CN"][
                              date.dayOfWeek
                            ]}
                      </small>
                    </span>
                  ))}
            </div>
          </div>
          {rooms.map((room) => {
            const items = segments.filter(
              (s) =>
                s.roomId === room.id &&
                new Date(s.start).getTime() < end &&
                (s.end
                  ? new Date(s.end).getTime()
                  : Math.max(
                      new Date(s.expected ?? data.now).getTime(),
                      new Date(data.now).getTime(),
                    )) > start,
            );
            const lanes: number[] = [];
            const bars = items
              .sort((a, b) => a.start.localeCompare(b.start))
              .map((s) => {
                const entered = Math.max(start, new Date(s.start).getTime());
                const finish = Math.max(
                  entered + 900000,
                  Math.min(
                    end,
                    new Date(
                      s.end ??
                        (s.expected && new Date(s.expected) > new Date(data.now)
                          ? s.expected
                          : data.now),
                    ).getTime(),
                  ),
                );
                let lane = lanes.findIndex((last) => last <= entered);
                if (lane < 0) lane = lanes.length;
                lanes[lane] = finish;
                return { ...s, entered, finish, lane };
              });
            return (
              <div className="calendar-row" key={room.id}>
                <button
                  className="calendar-room"
                  onClick={() => openRoom(room)}
                >
                  <strong>{room.name}</strong>
                  <small>{room.floor.name}</small>
                </button>
                <div
                  className="calendar-track"
                  style={{ minHeight: Math.max(62, lanes.length * 45 + 14) }}
                >
                  {bars.map((s) => (
                    <button
                      type="button"
                      onClick={() => setSelected(s)}
                      key={s.id}
                      className={`calendar-stay ${s.active ? "active" : ""} ${!s.end && s.expected ? "expected" : ""}`}
                      style={{
                        left: `${((s.entered - start) / (end - start)) * 100}%`,
                        width: `${Math.max(0.6, ((s.finish - s.entered) / (end - start)) * 100)}%`,
                        top: 7 + s.lane * 45,
                      }}
                      title={`${s.guest} · ${time(s.start, config.hotel.timezone)} → ${s.end ? time(s.end, config.hotel.timezone) : s.expected ? "Hẹn " + time(s.expected, config.hotel.timezone) : "Đang ở, chưa hẹn trả"}`}
                    >
                      <strong>{s.guest}</strong>
                      <small>{s.active ? "Đang ở" : "Đã kết thúc"}</small>
                    </button>
                  ))}
                  {!bars.length && (
                    <span className="calendar-blank">
                      {room.status === "CLEANING"
                        ? "Hiện chờ dọn"
                        : room.status === "MAINTENANCE"
                          ? "Hiện bảo trì"
                          : "Chưa có lượt trong khoảng này"}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {loading && <p className="muted small">Đang cập nhật lịch…</p>}
    </section>
  );
}
