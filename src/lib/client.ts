export async function api<T>(
  path: string,
  method = "GET",
  body?: unknown,
  key?: string,
): Promise<T> {
  const response = await fetch(`/api/${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(key ? { "Idempotency-Key": key } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    cache: "no-store",
  });
  const result = await response.json();
  if (!response.ok) {
    if (response.status === 401 && window.location.pathname !== "/login")
      window.location.assign("/login");
    throw new Error(result.error ?? "Không thể tải dữ liệu.");
  }
  return result as T;
}
export function money(value: number, currency = "VND") {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency }).format(
    value /
      (currency === "VND"
        ? 1
        : 10 **
          (new Intl.NumberFormat("vi", {
            style: "currency",
            currency,
          }).resolvedOptions().maximumFractionDigits ?? 2)),
  );
}
export function time(
  value: string | null | undefined,
  timezone = "Asia/Ho_Chi_Minh",
) {
  return value
    ? new Intl.DateTimeFormat("vi-VN", {
        dateStyle: "short",
        timeStyle: "short",
        timeZone: timezone,
      }).format(new Date(value))
    : "—";
}
export const rentalLabels: Record<string, string> = {
  HOURLY: "Theo giờ",
  DAILY: "Theo ngày",
  OVERNIGHT: "Qua đêm",
};
export const statusLabels: Record<string, string> = {
  AVAILABLE: "Sẵn sàng",
  OCCUPIED: "Đang ở",
  GRACE: "Ân hạn",
  OVERDUE: "Sang giờ / quá hạn",
  MAINTENANCE: "Bảo trì",
  CLEANING: "Chờ dọn",
  INACTIVE: "Ngừng hoạt động",
};

export function accessibleBrand(hex: string) {
  let rgb = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
  const luminance = () =>
    rgb
      .map((channel) => channel / 255)
      .map((channel) =>
        channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4,
      )
      .reduce(
        (sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index],
        0,
      );
  while (1.05 / (luminance() + 0.05) < 4.5)
    rgb = rgb.map((channel) => Math.floor(channel * 0.9));
  return `#${rgb.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

export const actionLabels: Record<string, string> = {
  ROOM_STATUS_CHANGED: "Cập nhật trạng thái phòng",
  ROOM_MOVED: "Chuyển phòng",
  STAY_EXTENDED: "Cập nhật giờ hẹn trả",
  STAY_PRICING_CHANGED: "Đổi gói của lượt ở",
  CUSTOMER_DELETED: "Xóa hồ sơ khách tạo nhầm",
  CUSTOMER_ARCHIVED: "Ẩn hồ sơ khách có lịch sử",
  CHARGE_ADDED: "Thêm khoản phát sinh",
  CHARGE_VOIDED: "Bỏ khoản phát sinh",
  CHECK_IN: "Nhận phòng",
  CHECK_OUT: "Trả phòng",
  PAYMENT: "Ghi nhận thanh toán",
  ROOMS_CREATED: "Tạo phòng",
  ROOM_UPDATED: "Cập nhật phòng",
  PLAN_SAVED: "Lưu gói giá",
  SETTINGS_UPDATED: "Cập nhật khách sạn",
  POLICY_CREATED: "Tạo chính sách giá",
  CUSTOMER_CREATED: "Lưu khách hàng",
  CUSTOMER_SENSITIVE_VIEW: "Xem giấy tờ khách",
  GUEST_EXPORT: "Xuất danh sách lưu trú",
  CONFIG_SAVED: "Cập nhật danh mục",
  EMPLOYEE_SAVED: "Cập nhật nhân viên",
};
