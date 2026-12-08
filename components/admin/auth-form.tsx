"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "../../lib/auth-client";

type Mode = "sign-in" | "sign-up";

export function AdminAuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "").trim() || email;

    try {
      const result =
        mode === "sign-in"
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({ email, password, name });

      setPending(false);
      if (result.error) {
        const msg = result.error.message || "";
        const code = result.error.code || "";
        if (mode === "sign-up" && (/already exists/i.test(msg) || /USER_ALREADY_EXISTS/i.test(code))) {
          setError("An admin account with this email already exists. Click 'Already have an account? Sign in' below.");
        } else if (mode === "sign-up" && msg) {
          setError(msg);
        } else if (mode === "sign-in") {
          setError("Those details didn't work. Check your email and password, or create your admin account below if this is your first time.");
        } else {
          setError("This account can't be created. Use an authorised email and a password of at least 8 characters.");
        }
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setPending(false);
      setError("Could not reach the sign-in service. Please try again in a moment.");
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      {mode === "sign-up" && (
        <label>
          <span>Name</span>
          <input name="name" autoComplete="name" maxLength={100} />
        </label>
      )}
      <label>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>Password</span>
        <input
          name="password"
          type="password"
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          minLength={8}
          required
        />
      </label>
      {error && (
        <p className="admin-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="admin-button" disabled={pending}>
        {pending ? "Please wait…" : mode === "sign-in" ? "Sign in" : "Create admin account"}
      </button>
      <button
        type="button"
        className="admin-link"
        onClick={() => {
          setError("");
          setMode(mode === "sign-in" ? "sign-up" : "sign-in");
        }}
      >
        {mode === "sign-in" ? "First time? Create your admin account" : "Already have an account? Sign in"}
      </button>
    </form>
  );
}
