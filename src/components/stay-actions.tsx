"use client";
import { useState } from "react";
import { Temporal } from "@js-temporal/polyfill";
import { api, money, time, rentalLabels } from "@/lib/client";
import type { Room, Config, Estimate } from "@/lib/types";
import { Button } from "./ui/button";
type Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;
export function StayActions({
  mode,
  room,
  rooms,
  config,
  run,
  onClose,
  onDone,
}: {
  mode: "move" | "extend";
  room: Room;
  rooms: Room[];
  config: Config;
  run: Run;
  onClose: () => void;
  onDone: () => void;
}) {
  const stay = room.stay!;
  const base = `hotels/${config.hotel.id}/stays/${stay.id}`;
  const [destination, setDestination] = useState("");
  const [planId, setPlanId] = useState("");
  const [rentalType, setRentalType] = useState(stay.rentalType);
  const [expectedPlanned] = useState(stay.plannedCheckout ?? null);
  const [planned, setPlanned] = useState(() =>
    Temporal.Instant.from(
      new Date(
        Math.max(
          Date.now(),
          new Date(
            stay.plannedCheckout ?? room.estimate?.deadline ?? Date.now(),
          ).getTime(),
        ) + 3600000,
      ).toISOString(),
    )
      .toZonedDateTimeISO(config.hotel.timezone)
      .toPlainDateTime()
      .toString({ smallestUnit: "minute" }),
  );
  const [quote, setQuote] = useState<{
    after: Estimate;
    expectedChangeId: string | null;
  }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [key] = useState(() => crypto.randomUUID());
  const target = rooms.find((r) => r.id === destination);
  const plans = config.plans.filter(
    (p) =>
      p.active && p.categories.some((c) => c.categoryId === target?.categoryId),
  );
  const payload = {
    roomId: destination,
    planId,
    rentalType,
    expectedChangeId: quote
      ? quote.expectedChangeId
      : (stay.pricingChanges.at(-1)?.id ?? null),
  };
  return (
    <section className="drawer-action-panel">
      <div className="section-heading">
        <h3>{mode === "move" ? "Chuyển phòng" : "Gia hạn dự kiến"}</h3>
        <Button type="button" variant="ghost" onClick={onDone}>
          Quay lại
        </Button>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {mode === "extend" ? (
        <>
          <p className="muted">
            Cập nhật giờ hẹn trả mới. Tiền phòng tiếp tục tính theo gói đang áp
            dụng.
          </p>
          <label>
            Giờ hẹn trả mới ({config.hotel.timezone})
            <input
              type="datetime-local"
              value={planned}
              onChange={(e) => setPlanned(e.target.value)}
            />
          </label>
          <Button
            type="button"
            disabled={busy || !planned}
            onClick={async () => {
              setBusy(true);
              try {
                const next = Temporal.PlainDateTime.from(planned)
                  .toZonedDateTime(config.hotel.timezone)
                  .toInstant()
                  .toString();
                await run(
                  () =>
                    api(
                      `${base}/extend`,
                      "POST",
                      {
                        plannedCheckout: next,
                        expectedPlannedCheckout: expectedPlanned,
                      },
                      key,
                    ),
                  "Đã cập nhật giờ hẹn trả.",
                );
                onDone();
              } catch (e) {
                setError((e as Error).message);
              } finally {
                setBusy(false);
              }
            }}
          >
            Lưu giờ hẹn trả
          </Button>
        </>
      ) : (
        <>
          <p className="muted">
            Chọn phòng và gói mới. Hệ thống chốt chặng cũ tại thời điểm xác nhận
            chuyển.
          </p>
          <label>
            Phòng đích
            <select
              aria-label="Phòng đích"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setPlanId("");
                setQuote(undefined);
              }}
            >
              <option value="">Chọn phòng sẵn sàng</option>
              {rooms
                .filter(
                  (r) =>
                    r.id !== room.id && r.active && r.status === "AVAILABLE",
                )
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} · {r.category.name} · {r.capacity} khách
                  </option>
                ))}
            </select>
          </label>
          <label>
            Gói giá phòng đích
            <select
              aria-label="Gói giá phòng đích"
              value={planId}
              onChange={(e) => {
                setPlanId(e.target.value);
                setQuote(undefined);
              }}
            >
              <option value="">Chọn gói giá</option>
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Loại thuê phòng đích
            <select
              aria-label="Loại thuê phòng đích"
              value={rentalType}
              onChange={(e) => {
                setRentalType(e.target.value);
                setQuote(undefined);
              }}
            >
              {Object.entries(rentalLabels).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <Button
            type="button"
            variant="secondary"
            disabled={busy || !destination || !planId}
            onClick={async () => {
              setBusy(true);
              try {
                setQuote(await api(`${base}/move-quote`, "POST", payload));
                setError("");
              } catch (e) {
                setError((e as Error).message);
              } finally {
                setBusy(false);
              }
            }}
          >
            Xem tiền sau chuyển phòng
          </Button>
          {quote && (
            <div className="quote-box">
              <span>Tiền phòng tạm tính sau chuyển</span>
              <strong>{money(quote.after.total, config.hotel.currency)}</strong>
              <small>
                Giá được chốt theo thời điểm xác nhận. Hạn gói mới{" "}
                {time(quote.after.deadline, config.hotel.timezone)}.
              </small>
              <Button
                type="button"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  try {
                    await run(
                      () => api(`${base}/move`, "POST", payload, key),
                      "Đã chuyển phòng và ghi nhận chặng giá mới.",
                    );
                    onClose();
                  } catch (e) {
                    setError((e as Error).message);
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                Xác nhận chuyển phòng
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
