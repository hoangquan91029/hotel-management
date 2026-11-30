import "./globals.css";
import "./inventory.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Hoàng Yến · Quản lý khách sạn",
  description: "Không gian vận hành dành cho lễ tân và chủ khách sạn.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
