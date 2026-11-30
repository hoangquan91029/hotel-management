import Link from "next/link";
import { authorize } from "@/server/security";
import { db } from "@/server/db";
import { notFound, redirect } from "next/navigation";
import { money, rentalLabels, time } from "@/lib/client";
import type { Estimate, Hotel } from "@/lib/types";
import { PrintButton } from "@/components/print-button";
export const dynamic = "force-dynamic";
export default async function InvoicePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ hotel?: string }>;
}) {
  const { id } = await params;
  const { hotel } = await searchParams;
  if (!hotel) notFound();
  try {
    await authorize(hotel);
  } catch {
    redirect("/login");
  }
  const invoice = await db.invoice.findFirst({
    where: { id, hotelId: hotel },
    include: { items: true, payments: true, stay: true },
  });
  if (!invoice) notFound();
  const info = invoice.hotelSnapshot as unknown as Hotel & { roomName: string };
  const detail = invoice.detail as unknown as Estimate;
  const paid = invoice.payments.reduce((s, p) => s + p.amount, 0);
  return (
    <main className="invoice-page">
      <div className="print-actions">
        <Link href="/">Về quản lý</Link>
        <PrintButton />
      </div>
      <header>
        <span className="eyebrow">HÓA ĐƠN THANH TOÁN</span>
        <h1>{info.name}</h1>
        <p>
          {info.address} · {info.phone}
        </p>
        <h2>{invoice.number}</h2>
      </header>
      <dl className="details">
        <dt>Phòng</dt>
        <dd>{info.roomName}</dd>
        <dt>Loại thuê</dt>
        <dd>{rentalLabels[detail.rentalType]}</dd>
        <dt>Nhận phòng</dt>
        <dd>{time(invoice.stay.checkIn.toISOString(), info.timezone)}</dd>
        <dt>Trả phòng</dt>
        <dd>{time(invoice.stay.checkOut?.toISOString(), info.timezone)}</dd>
        <dt>Thời lượng</dt>
        <dd>
          {detail.elapsedMinutes} phút · {detail.billableHours} giờ tính phí ·{" "}
          {detail.overtimeHours} giờ phụ thu
        </dd>
        <dt>Lễ tân</dt>
        <dd>{invoice.issuedBy}</dd>
      </dl>
      <table>
        <thead>
          <tr>
            <th>Nội dung</th>
            <th>Số tiền</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items
            .filter((i) => i.amount !== 0 || i.description.startsWith("Chặng "))
            .map((i) => (
              <tr key={i.id}>
                <td>{i.description}</td>
                <td>{money(i.amount, info.currency)}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <div className="invoice-total">
        <span>Tổng thanh toán</span>
        <strong>{money(invoice.total, info.currency)}</strong>
      </div>
      <dl className="details">
        <dt>Đã thu</dt>
        <dd>{money(paid, info.currency)}</dd>
        <dt>Còn lại</dt>
        <dd>{money(invoice.total - paid, info.currency)}</dd>
      </dl>
      <h3>Lịch sử thanh toán</h3>
      {invoice.payments.map((p) => (
        <div className="row-button" key={p.id}>
          <span>
            {time(p.createdAt.toISOString(), info.timezone)} ·{" "}
            {p.method === "CASH" ? "Tiền mặt" : "Chuyển khoản"}
          </span>
          <strong>{money(p.amount, info.currency)}</strong>
        </div>
      ))}
      <footer>Cảm ơn quý khách đã lưu trú tại {info.name}.</footer>
    </main>
  );
}
