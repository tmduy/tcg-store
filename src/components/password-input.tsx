"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export function PasswordInput() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field">
      <input
        required
        name="password"
        type={visible ? "text" : "password"}
        autoComplete="current-password"
      />
      <button
        className="password-toggle"
        type="button"
        aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        aria-pressed={visible}
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
      </button>
    </div>
  );
}
