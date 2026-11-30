"use client";
import { useState } from "react";
import { KeyRound, Hotel } from "lucide-react";
import { api } from "@/lib/client";
import { Button } from "@/components/ui/button";
export default function Login() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <main className="login-page">
      <section className="login-brand">
        <Hotel size={48} />
        <span className="eyebrow">HOÀNG YẾN</span>
        <h1>
          Chăm chút từng
          <br />
          lượt khách ghé thăm.
        </h1>
        <p>Một không gian gọn gàng cho mọi hoạt động của khách sạn.</p>
        <div className="brand-rule" />
      </section>
      <section className="login-form">
        <div className="login-box">
          <KeyRound className="rose" size={28} />
          <h2>Chào bạn trở lại</h2>
          <p className="muted">Đăng nhập để bắt đầu ca làm việc.</p>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError("");
              const data = new FormData(e.currentTarget);
              try {
                await api("auth/login", "POST", {
                  email: data.get("email"),
                  password: data.get("password"),
                });
                window.location.assign("/");
              } catch (err) {
                setError((err as Error).message);
                setBusy(false);
              }
            }}
          >
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="username"
                required
              />
            </label>
            <label>
              Mật khẩu
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <Button disabled={busy}>
              {busy ? "Đang đăng nhập…" : "Đăng nhập"}
            </Button>
          </form>
          <p className="muted small">
            Liên hệ chủ khách sạn để được cấp tài khoản.
          </p>
        </div>
      </section>
    </main>
  );
}
