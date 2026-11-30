"use client";
import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  LogOut,
  Clock3,
  ArrowRightLeft,
  Utensils,
  Wallet,
  Settings2,
  BedDouble,
} from "lucide-react";
import { calculatePrice, type PriceSnapshot } from "@/domain/pricing/engine";
import { useNow } from "@/hooks/use-now";
import { liveRoom } from "./room-board";
import { StayActions } from "./stay-actions";
import { Modal } from "./ui/dialog";
import { Button } from "./ui/button";
import { api, money, rentalLabels, statusLabels, time } from "@/lib/client";
import type { Config, Customer, Estimate, Invoice, Room } from "@/lib/types";
type Run = (work: () => Promise<unknown>, message?: string) => Promise<void>;
type GuestDraft = {
  id?: string;
  name: string;
  identity: string;
  phone: string;
};
export function StayDialog({
  room: sourceRoom,
  config,
  onClose,
  run,
  rooms,
}: {
  room: Room;
  config: Config;
  onClose: () => void;
  run: Run;
  rooms: Room[];
}) {
  const now = useNow();
  const room = liveRoom(sourceRoom, now);
  const [panel, setPanel] = useState<
    "details" | "services" | "checkout" | "pricing" | "extend" | "move"
  >("details");
  function navigate(next: typeof panel) {
    if (
      addingCharge &&
      (chargeDescription.trim() || chargeAmount) &&
      next !== "services"
    ) {
      setError(
        "Lưu hoặc hủy khoản đang nhập trong Dịch vụ trước khi chuyển thao tác.",
      );
      return;
    }
    setError("");
    setPanel(next);
    if (next !== "pricing") setChangingPricing(false);
  }
  const base = `hotels/${config.hotel.id}`;
  const plans = config.plans.filter(
    (p) =>
      p.active && p.categories.some((c) => c.categoryId === room.categoryId),
  );
  const [type, setType] = useState("HOURLY");
  const [planId, setPlanId] = useState(plans[0]?.id ?? "");
  const [quote, setQuote] = useState<Estimate & { snapshot: PriceSnapshot }>();
  const [error, setError] = useState("");
  const [guests, setGuests] = useState<GuestDraft[]>([
    { name: "", identity: "", phone: "" },
  ]);
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<Customer[]>([]);
  const [busy, setBusy] = useState(false);
  const [addingCharge, setAddingCharge] = useState(false);
  const [chargeDescription, setChargeDescription] = useState("");
  const [chargeAmount, setChargeAmount] = useState("");
  const [chargeKey, setChargeKey] = useState(() => crypto.randomUUID());
  const [changingPricing, setChangingPricing] = useState(false);
  const [nextPlan, setNextPlan] = useState(
    room.stay?.currentSnapshot.planId ?? plans[0]?.id ?? "",
  );
  const [nextType, setNextType] = useState(room.stay?.rentalType ?? "HOURLY");
  const [changeQuote, setChangeQuote] = useState<{
    startsAt: string;
    expectedChangeId: string | null;
    before: Estimate;
    after: Estimate;
    snapshot: import("@/domain/pricing/engine").PriceSnapshot;
  }>();
  const [changeKey, setChangeKey] = useState(() => crypto.randomUUID());
  const [discount, setDiscount] = useState(0);
  const [key] = useState(() => crypto.randomUUID());
  useEffect(() => {
    if (room.stay || room.status !== "AVAILABLE" || !planId) return;
    setQuote(undefined);
    let disposed = false;
    api<Estimate & { snapshot: PriceSnapshot }>(`${base}/quotes`, "POST", {
      roomId: room.id,
      planId,
      rentalType: type,
    })
      .then((q) => {
        if (!disposed) {
          setQuote(q);
          setError("");
        }
      })
      .catch((e) => {
        if (!disposed) setError(e.message);
      });
    return () => {
      disposed = true;
    };
  }, [base, room.id, room.stay, room.status, planId, type]);
  const preview = quote ? calculatePrice(quote.snapshot, now, now) : undefined;
  async function submit(work: () => Promise<unknown>, message: string) {
    setBusy(true);
    setError("");
    try {
      await run(work, message);
      onClose();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function saveCharge(close = false) {
    if (
      !chargeDescription.trim() ||
      !Number.isInteger(Number(chargeAmount)) ||
      Number(chargeAmount) <= 0
    ) {
      setError(
        "Nhập nội dung và số tiền lớn hơn 0, hoặc hủy nhập khoản trước khi đóng.",
      );
      return;
    }
    setBusy(true);
    setError("");
    try {
      await run(
        () =>
          api(
            `${base}/stays/${room.stay!.id}/charges`,
            "POST",
            { description: chargeDescription, amount: Number(chargeAmount) },
            chargeKey,
          ),
        "Đã lưu khoản vào lượt ở.",
      );
      setAddingCharge(false);
      setChargeDescription("");
      setChargeAmount("");
      setChargeKey(crypto.randomUUID());
      if (close) onClose();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function closeDialog() {
    if (busy) return;
    if (
      room.stay &&
      addingCharge &&
      (chargeDescription.trim() || chargeAmount)
    ) {
      void saveCharge(true);
      return;
    }
    onClose();
  }
  const total = Math.max(0, (room.estimate?.total ?? 0) - discount);
  return (
    <Modal
      title={`Phòng ${room.name}`}
      variant="drawer"
      description={`${room.category.name} · ${room.capacity} khách tối đa`}
      onClose={closeDialog}
    >
      <div className="drawer-room-summary">
        <span className={`status-pill ${room.status}`}>
          <i className={`dot ${room.status}`} />
          {room.stay
            ? statusLabels[room.status] +
              " · " +
              rentalLabels[room.estimate?.rentalType ?? room.stay.rentalType]
            : room.status === "AVAILABLE"
              ? "Sẵn sàng"
              : room.status === "CLEANING"
                ? "Chờ dọn"
                : "Bảo trì"}
        </span>
        <div>
          <BedDouble size={17} />
          <span>{room.stay?.currentSnapshot.name ?? room.category.name}</span>
        </div>
        {room.stay && (
          <strong>
            {money(room.estimate?.total ?? 0, config.hotel.currency)}
            <small>Tạm tính</small>
          </strong>
        )}
      </div>
      {room.stay && (
        <>
          <div className="drawer-actions" aria-label="Thao tác phòng">
            {[
              ["checkout", "Trả phòng", LogOut],
              ["extend", "Gia hạn", Clock3],
              ["move", "Chuyển phòng", ArrowRightLeft],
              ["services", "Thêm khoản", Utensils],
              ["pricing", "Đổi gói / loại thuê", Settings2],
              ["checkout", "Thanh toán", Wallet],
            ].map(([id, label, Icon], index) => {
              const ActionIcon = Icon as typeof LogOut;
              return (
                <button
                  type="button"
                  key={index}
                  disabled={busy}
                  className={panel === id ? "selected" : ""}
                  onClick={() => {
                    navigate(id as typeof panel);
                    if (id === "services") setAddingCharge(true);
                    if (id === "pricing") setChangingPricing(true);
                  }}
                >
                  <ActionIcon size={18} />
                  <span>{String(label)}</span>
                </button>
              );
            })}
          </div>
          <div className="drawer-tabs">
            {[
              ["details", "Lưu trú"],
              ["services", "Dịch vụ"],
              ["checkout", "Thanh toán"],
            ].map(([id, label]) => (
              <button
                type="button"
                key={id}
                className={panel === id ? "active" : ""}
                onClick={() => navigate(id as typeof panel)}
              >
                {label}
              </button>
            ))}
          </div>
        </>
      )}
      {!room.stay && (
        <fieldset>
          <legend>Tình trạng vận hành</legend>
          <p className="muted small">
            Chọn trạng thái phòng để lễ tân theo dõi.
          </p>
          <div className="operational-buttons">
            {[
              ["READY", "Sẵn sàng"],
              ["CLEANING", "Chờ dọn"],
              ["MAINTENANCE", "Bảo trì"],
            ].map(([value, label]) => (
              <Button
                key={value}
                type="button"
                variant={
                  room.operationalStatus === value ? "primary" : "secondary"
                }
                disabled={busy || room.operationalStatus === value}
                onClick={() =>
                  void submit(
                    () =>
                      api(
                        `${base}/rooms/${room.id}/status`,
                        "POST",
                        { operationalStatus: value },
                        crypto.randomUUID(),
                      ),
                    "Đã cập nhật trạng thái phòng.",
                  )
                }
              >
                {label}
              </Button>
            ))}
          </div>
        </fieldset>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {room.stay ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (panel !== "checkout") return;
            const data = new FormData(e.currentTarget);
            void submit(async () => {
              const invoice = await api<Invoice>(
                `${base}/stays/${room.stay!.id}/checkout`,
                "POST",
                {
                  paymentMethod: data.get("method"),
                  ...(data.has("paid") && data.get("paid") !== ""
                    ? { paymentAmount: Number(data.get("paid")) }
                    : {}),
                  discount,
                },
                key,
              );
              window.open(
                `/invoices/${invoice.id}?hotel=${config.hotel.id}`,
                "_blank",
              );
            }, "Đã trả phòng và lập hóa đơn.");
          }}
        >
          {panel === "details" && (
            <>
              <dl className="details">
                <dt>Khách chính</dt>
                <dd>
                  {room.stay.guests.find((g) => g.primary)?.customer.name}
                </dd>
                <dt>Khách cùng ở</dt>
                <dd>
                  {room.stay.guests
                    .filter((g) => !g.primary)
                    .map((g) => g.customer.name)
                    .join(", ") || "—"}
                </dd>
                <dt>Gói giá</dt>
                <dd>
                  {room.stay.currentSnapshot.name} ·{" "}
                  {rentalLabels[room.estimate!.rentalType]}
                </dd>
                <dt>Nhận phòng</dt>
                <dd>{time(room.stay.checkIn, config.hotel.timezone)}</dd>
                <dt>Hạn trả</dt>
                <dd>{time(room.estimate?.deadline, config.hotel.timezone)}</dd>
                <dt>Hẹn trả</dt>
                <dd>
                  {time(room.stay.plannedCheckout, config.hotel.timezone)}
                </dd>
                <dt>Thời gian</dt>
                <dd>
                  {room.estimate?.elapsedMinutes} phút ·{" "}
                  {room.estimate?.billableHours || 0} giờ tính phí ·{" "}
                  {room.estimate?.overtimeHours || 0} giờ phụ thu
                </dd>
                <dt>Phí gốc</dt>
                <dd>{money(room.estimate!.base, config.hotel.currency)}</dd>
                <dt>Giờ tiếp theo</dt>
                <dd>
                  {money(room.estimate!.hourlyFee, config.hotel.currency)}
                </dd>
                <dt>Phụ thu quá giờ</dt>
                <dd>
                  {money(room.estimate!.overtimeFee, config.hotel.currency)}
                </dd>
              </dl>
            </>
          )}
          {panel === "details" &&
            room.estimate?.segments?.map((segment, index) => (
              <div className="history-row" key={index}>
                <strong>
                  Chặng {index + 1} · {segment.name} ·{" "}
                  {rentalLabels[segment.rentalType]}
                  {segment.reclassified ? " (chốt theo giờ)" : ""}
                </strong>
                <p>
                  {time(segment.checkIn, config.hotel.timezone)} -{" "}
                  {time(segment.checkOut, config.hotel.timezone)} ·{" "}
                  {money(segment.total, config.hotel.currency)}
                </p>
              </div>
            ))}
          {panel === "pricing" &&
            (changingPricing ? (
              <fieldset>
                <legend>Đổi gói / loại thuê từ lúc xác nhận</legend>
                <p className="muted small">
                  Đổi quạt/lạnh khi thuê giờ giữ mốc giờ và ân hạn hiện tại.
                  Phần ngày/đêm trước khi đổi được chốt theo giá giờ. Gói
                  ngày/đêm mới bắt đầu từ lúc xác nhận.
                </p>
                <label>
                  Gói mới
                  <select
                    aria-label="Gói mới"
                    value={nextPlan}
                    onChange={(e) => {
                      setNextPlan(e.target.value);
                      setChangeQuote(undefined);
                    }}
                  >
                    {plans.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Loại thuê mới
                  <select
                    aria-label="Loại thuê mới"
                    value={nextType}
                    onChange={(e) => {
                      setNextType(e.target.value);
                      setChangeQuote(undefined);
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
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    setError("");
                    try {
                      setChangeQuote(
                        await api(
                          `${base}/stays/${room.stay!.id}/pricing-quote`,
                          "POST",
                          {
                            planId: nextPlan,
                            rentalType: nextType,
                            expectedChangeId:
                              room.stay!.pricingChanges.at(-1)?.id ?? null,
                          },
                        ),
                      );
                    } catch (e) {
                      setError((e as Error).message);
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Xem tiền sau khi đổi
                </Button>
                {changeQuote && (
                  <div className="quote-box">
                    <span>Tiền phòng sau khi đổi tại thời điểm xem</span>
                    <strong>
                      {money(changeQuote.after.total, config.hotel.currency)}
                    </strong>
                    <small>
                      Chưa gồm khoản phát sinh. Máy chủ chốt lại mốc thời gian
                      khi xác nhận.
                    </small>
                    {nextType === "HOURLY" && (
                      <small>
                        Giờ tiếp theo theo gói mới ·{" "}
                        {money(
                          changeQuote.snapshot.subsequentHour,
                          config.hotel.currency,
                        )}
                      </small>
                    )}
                    <Button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          await run(
                            () =>
                              api(
                                `${base}/stays/${room.stay!.id}/pricing-change`,
                                "POST",
                                {
                                  planId: nextPlan,
                                  rentalType: nextType,
                                  expectedChangeId:
                                    changeQuote.expectedChangeId,
                                },
                                changeKey,
                              ),
                            "Đã đổi gói và lưu lịch sử tính tiền.",
                          );
                          navigate("details");
                          setChangeQuote(undefined);
                          setChangeKey(crypto.randomUUID());
                        } catch (e) {
                          setError((e as Error).message);
                        } finally {
                          setBusy(false);
                        }
                      }}
                    >
                      Xác nhận đổi gói
                    </Button>
                  </div>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => navigate("details")}
                >
                  Hủy đổi gói
                </Button>
              </fieldset>
            ) : (
              <Button
                type="button"
                variant="secondary"
                onClick={() => setChangingPricing(true)}
              >
                Đổi gói / loại thuê
              </Button>
            ))}
          {(panel === "details" || panel === "services") && (
            <>
              <h3>Khoản phát sinh</h3>
              <p className="muted small">
                Khoản đã lưu được tính ngay vào lượt ở, kể cả khi chưa trả
                phòng.
              </p>
              {room.stay.charges.map((charge) => (
                <div className="row-button" key={charge.id}>
                  <span>{charge.description}</span>
                  <strong>{money(charge.amount, config.hotel.currency)}</strong>
                  <Button
                    type="button"
                    variant="ghost"
                    disabled={busy}
                    aria-label={`Bỏ khoản ${charge.description}`}
                    onClick={async () => {
                      setBusy(true);
                      try {
                        await run(
                          () =>
                            api(
                              `${base}/stays/${room.stay!.id}/charges/${charge.id}/void`,
                              "POST",
                              {},
                              crypto.randomUUID(),
                            ),
                          "Đã bỏ khoản phát sinh.",
                        );
                      } catch (e) {
                        setError((e as Error).message);
                      } finally {
                        setBusy(false);
                      }
                    }}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              ))}
              {addingCharge ? (
                <fieldset
                  onKeyDown={(e) => {
                    if (e.key === "Enter") e.preventDefault();
                  }}
                >
                  <legend>Thêm khoản vào lượt ở</legend>
                  <label>
                    Nội dung khoản
                    <input
                      value={chargeDescription}
                      maxLength={200}
                      onChange={(e) => setChargeDescription(e.target.value)}
                    />
                  </label>
                  <label>
                    Số tiền khoản
                    <input
                      type="number"
                      min="1"
                      max="100000000"
                      value={chargeAmount}
                      onChange={(e) => setChargeAmount(e.target.value)}
                    />
                  </label>
                  <div className="inline-fields">
                    <Button
                      type="button"
                      disabled={
                        busy ||
                        !chargeDescription.trim() ||
                        !Number.isInteger(Number(chargeAmount)) ||
                        Number(chargeAmount) <= 0
                      }
                      onClick={() => void saveCharge()}
                    >
                      Lưu khoản phát sinh
                    </Button>
                    <Button
                      variant="ghost"
                      type="button"
                      onClick={() => setAddingCharge(false)}
                    >
                      Hủy nhập khoản
                    </Button>
                  </div>
                </fieldset>
              ) : (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setAddingCharge(true)}
                >
                  <Plus size={15} />
                  Thêm khoản khác
                </Button>
              )}
            </>
          )}
          {panel === "checkout" && (
            <>
              <h3>Chi tiết thanh toán</h3>
              <dl className="details checkout-breakdown">
                <dt>Phí phòng gốc</dt>
                <dd>{money(room.estimate!.base, config.hotel.currency)}</dd>
                <dt>Giờ tiếp theo</dt>
                <dd>
                  {money(room.estimate!.hourlyFee, config.hotel.currency)}
                </dd>
                <dt>Phụ thu quá giờ</dt>
                <dd>
                  {money(room.estimate!.overtimeFee, config.hotel.currency)}
                </dd>
                <dt>Khoản phát sinh đã lưu</dt>
                <dd>
                  {money(
                    room.estimate!.extrasTotal ?? 0,
                    config.hotel.currency,
                  )}
                </dd>
              </dl>
              {(config.member.role === "OWNER" ||
                config.member.permissions.includes("discount")) && (
                <label>
                  Giảm giá
                  <input
                    type="number"
                    min="0"
                    max={room.estimate?.total ?? 0}
                    value={discount}
                    onChange={(e) => setDiscount(Number(e.target.value))}
                  />
                </label>
              )}
              <div className="quote-box">
                <span>Tổng tạm tính</span>
                <strong>{money(total, config.hotel.currency)}</strong>
                <small>
                  Máy chủ chốt lại theo thời điểm xác nhận trả phòng.
                </small>
              </div>
              <div className="inline-fields">
                <label>
                  Phương thức thu
                  <select name="method">
                    <option value="CASH">Tiền mặt</option>
                    <option value="TRANSFER">Chuyển khoản</option>
                  </select>
                </label>
                {config.hotel.allowDebt && (
                  <label>
                    Thu lần này
                    <input
                      type="number"
                      name="paid"
                      min="0"
                      max={total}
                      placeholder="Để trống để thu đủ"
                    />
                  </label>
                )}
              </div>
              {addingCharge && (
                <p className="error">
                  Lưu hoặc hủy khoản đang nhập trong Dịch vụ trước khi thanh
                  toán.
                </p>
              )}
              <Button disabled={busy || addingCharge || changingPricing}>
                {busy ? "Đang xử lý…" : "Xác nhận trả phòng & thu tiền"}
              </Button>
            </>
          )}
          {(panel === "extend" || panel === "move") && (
            <StayActions
              key={panel}
              mode={panel}
              room={room}
              rooms={rooms}
              config={config}
              run={run}
              onClose={onClose}
              onDone={() => navigate("details")}
            />
          )}
          {panel === "details" && (
            <div className="drawer-footer">
              <div>
                <span>Tạm tính</span>
                <strong>{money(total, config.hotel.currency)}</strong>
              </div>
              <Button type="button" onClick={() => navigate("checkout")}>
                Trả phòng & thanh toán
              </Button>
            </div>
          )}
        </form>
      ) : room.status === "AVAILABLE" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submit(
              () =>
                api(
                  `${base}/stays`,
                  "POST",
                  {
                    roomId: room.id,
                    planId,
                    rentalType: type,
                    guests: guests.map((g) => (g.id ? { id: g.id } : g)),
                  },
                  key,
                ),
              "Đã nhận phòng.",
            );
          }}
        >
          <div className="inline-fields">
            <label>
              Loại thuê
              <select
                aria-label="Loại thuê"
                value={type}
                onChange={(e) => {
                  setQuote(undefined);
                  setType(e.target.value);
                }}
              >
                {Object.entries(rentalLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Gói giá
              <select
                aria-label="Gói giá"
                value={planId}
                required
                onChange={(e) => {
                  setQuote(undefined);
                  setPlanId(e.target.value);
                }}
              >
                {plans.map((p) => (
                  <option
                    key={p.id}
                    value={p.id}
                    disabled={
                      type === "HOURLY"
                        ? !p.hourlyEnabled
                        : type === "DAILY"
                          ? !p.dailyEnabled
                          : !p.overnightEnabled
                    }
                  >
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {preview && (
            <div className="quote-box checkin-price-details">
              <span>
                {type === "HOURLY"
                  ? "Giá giờ đầu"
                  : rentalLabels[preview.rentalType]}
              </span>
              <strong>{money(preview.total, config.hotel.currency)}</strong>
              <small>
                {preview.deadline
                  ? "Hạn trả " + time(preview.deadline, config.hotel.timezone)
                  : `${preview.billableHours} giờ tính phí · ân hạn ${quote!.snapshot.hourlyGrace} phút`}
              </small>
              <dl>
                <dt>Phí gốc</dt>
                <dd>{money(preview.base, config.hotel.currency)}</dd>
                <dt>Giờ tiếp theo</dt>
                <dd>{money(preview.hourlyFee, config.hotel.currency)}</dd>
                <dt>Phụ thu quá giờ</dt>
                <dd>{money(preview.overtimeFee, config.hotel.currency)}</dd>
              </dl>
            </div>
          )}
          <label>
            Tìm khách đã từng lưu trú
            <div className="inline-fields">
              <input
                value={query}
                placeholder="Tên, số điện thoại hoặc giấy tờ đầy đủ"
                onChange={(e) => setQuery(e.target.value)}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  api<Customer[]>(
                    `${base}/customers?q=${encodeURIComponent(query)}`,
                  )
                    .then(setMatches)
                    .catch((e) => setError(e.message))
                }
              >
                Tìm
              </Button>
            </div>
          </label>
          {matches.map((c) => (
            <button
              type="button"
              className="row-button"
              key={c.id}
              onClick={() => {
                setGuests([
                  {
                    id: c.id,
                    name: c.name,
                    identity: c.identityMasked,
                    phone: c.phoneMasked,
                  },
                  ...guests.slice(1),
                ]);
                setMatches([]);
              }}
            >
              <strong>{c.name}</strong>
              <span>
                {c.identityMasked} · {c.visits} lượt
              </span>
            </button>
          ))}
          {guests.map((g, index) => (
            <fieldset key={index}>
              <legend>
                {index === 0 ? "Khách chính" : `Khách cùng ở ${index}`}
              </legend>
              {g.id ? (
                <div className="inline-fields">
                  <p>
                    {g.name} · {g.identity}
                  </p>
                  <Button
                    variant="ghost"
                    type="button"
                    onClick={() =>
                      setGuests(
                        guests.map((x, i) =>
                          i === index
                            ? { name: "", identity: "", phone: "" }
                            : x,
                        ),
                      )
                    }
                  >
                    Bỏ chọn khách
                  </Button>
                </div>
              ) : (
                <>
                  <label>
                    Họ tên
                    <input
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="Ví dụ: Nguyễn Văn An"
                      value={g.name}
                      onChange={(e) =>
                        setGuests(
                          guests.map((x, i) =>
                            i === index ? { ...x, name: e.target.value } : x,
                          ),
                        )
                      }
                    />
                  </label>
                  <div className="inline-fields">
                    <label>
                      CCCD / Hộ chiếu / Giấy tờ
                      <input
                        required
                        minLength={3}
                        placeholder="Số giấy tờ của khách"
                        autoComplete="off"
                        value={g.identity}
                        onChange={(e) =>
                          setGuests(
                            guests.map((x, i) =>
                              i === index
                                ? { ...x, identity: e.target.value }
                                : x,
                            ),
                          )
                        }
                      />
                    </label>
                    <label>
                      Điện thoại
                      <input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="Không bắt buộc"
                        value={g.phone}
                        onChange={(e) =>
                          setGuests(
                            guests.map((x, i) =>
                              i === index ? { ...x, phone: e.target.value } : x,
                            ),
                          )
                        }
                      />
                    </label>
                  </div>
                </>
              )}
              {index > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setGuests(guests.filter((_, i) => i !== index))
                  }
                >
                  Bỏ khách này
                </Button>
              )}
            </fieldset>
          ))}
          {guests.length < room.capacity && (
            <Button
              type="button"
              variant="secondary"
              onClick={() =>
                setGuests([...guests, { name: "", identity: "", phone: "" }])
              }
            >
              <Plus size={16} />
              Thêm người cùng ở
            </Button>
          )}
          <div className="dialog-actions checkin-actions">
            <div className="checkin-total" aria-live="polite">
              <span>{type === "HOURLY" ? "Giá giờ đầu" : "Giá phòng"}</span>
              <strong>
                {preview
                  ? money(preview.total, config.hotel.currency)
                  : "Đang tính…"}
              </strong>
              {type === "HOURLY" && quote && (
                <small>
                  Giờ tiếp theo{" "}
                  {money(quote.snapshot.subsequentHour, config.hotel.currency)}
                  /giờ
                </small>
              )}
            </div>
            <Button disabled={busy || !preview || !planId}>
              {busy ? "Đang nhận phòng…" : "Xác nhận nhận phòng"}
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p>{room.notes || "Phòng hiện chưa sẵn sàng để nhận khách."}</p>
          {room.status === "CLEANING" && (
            <Button
              disabled={busy}
              onClick={() =>
                void submit(
                  () =>
                    api(
                      `${base}/rooms/${room.id}/status`,
                      "POST",
                      { operationalStatus: "READY" },
                      crypto.randomUUID(),
                    ),
                  "Đã xác nhận phòng sạch.",
                ).catch(() => {})
              }
            >
              Xác nhận đã dọn
            </Button>
          )}
        </>
      )}
    </Modal>
  );
}
