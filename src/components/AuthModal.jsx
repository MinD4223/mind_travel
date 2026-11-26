import { useEffect, useState } from "react";

export default function AuthModal({ mode, onChangeMode, onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!mode) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  const isRegister = mode === "register";

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(isRegister);
    setPassword("");
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal modal--sm glass-panel">
        <button type="button" className="modal__close" aria-label="Đóng" onClick={onClose}>
          &times;
        </button>
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab${!isRegister ? " is-active" : ""}`}
            onClick={() => onChangeMode("login")}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            className={`auth-tab${isRegister ? " is-active" : ""}`}
            onClick={() => onChangeMode("register")}
          >
            Bắt đầu tài khoản
          </button>
        </div>

        <h2 id="auth-modal-title" className="auth-title">
          {isRegister ? "Tạo tài khoản MinD Travel" : "Chào mừng trở lại MinD Travel"}
        </h2>
        <p className="auth-subtitle">
          {isRegister
            ? "Bắt đầu lưu tọa độ yêu thích và nhận lộ trình cá nhân hoá."
            : "Đồng bộ các hành trình đã lưu và nhận thông báo giá vé tốt nhất."}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label htmlFor="auth-name">Họ và tên</label>
              <input
                type="text"
                id="auth-name"
                placeholder="Nguyễn Văn A"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}
          <div className="form-group">
            <label htmlFor="auth-email">Email</label>
            <input
              type="email"
              id="auth-email"
              required
              placeholder="ban@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="auth-password">Mật khẩu</label>
            <input
              type="password"
              id="auth-password"
              required
              placeholder="••••••••"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary btn-primary--lg">
            {isRegister ? "Bắt đầu ngay" : "Đăng nhập ngay"}
          </button>
        </form>
      </div>
    </div>
  );
}
