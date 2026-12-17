"use client";

import { useState, type FormEvent } from "react";
import styles from "./page.module.css";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setMessage("");
    setPending(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: data.get("username"), password: data.get("password") }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "Unable to sign in. Please try again.");
        return;
      }
      form.reset();
      // A full navigation drops any prefetched signed-out admin page.
      window.location.replace("/admin");
    } catch {
      setMessage("Unable to connect. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-busy={pending} aria-describedby={message ? "login-status" : undefined}>
      <div className={styles.field}>
        <label htmlFor="admin-username">Username</label>
        <input id="admin-username" name="username" type="text" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Enter your username" required minLength={3} maxLength={64} pattern="[a-zA-Z0-9_.\-]+" disabled={pending} />
      </div>
      <div className={styles.field}>
        <label htmlFor="admin-password">Password</label>
        <div className={styles.passwordField}>
          <input id="admin-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" required maxLength={256} disabled={pending} />
          <button className={styles.passwordToggle} type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} aria-controls="admin-password" onClick={() => setShowPassword((visible) => !visible)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />
              {showPassword && <path d="m3 3 18 18" />}
            </svg>
          </button>
        </div>
      </div>
      <button type="submit" className={styles.submit} disabled={pending}>{pending ? "Signing in…" : "Sign in"} <span aria-hidden="true">→</span></button>
      <p id="login-status" className={styles.status} role="status">{message}</p>
    </form>
  );
}
