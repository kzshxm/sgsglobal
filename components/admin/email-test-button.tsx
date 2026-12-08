"use client";

import { useState } from "react";

export function EmailTestButton({ emailConfigured }: { emailConfigured: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [detail, setDetail] = useState("");

  async function sendTest() {
    setState("sending");
    setDetail("");
    try {
      const response = await fetch("/api/admin/test-email", { method: "POST" });
      const data = (await response.json()) as {
        ok?: boolean;
        provider?: string;
        recipient?: string;
        error?: string;
      };
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Test email failed.");
      }
      setState("sent");
      setDetail(`Test email sent to ${data.recipient} via ${data.provider === "smtp" ? "Gmail / SMTP" : "Resend"}.`);
    } catch (error) {
      setState("error");
      setDetail(error instanceof Error ? error.message : "Could not send test email.");
    }
  }

  return (
    <div className="admin-email-test">
      <button
        type="button"
        className="admin-button admin-button-secondary"
        disabled={state === "sending" || !emailConfigured}
        onClick={sendTest}
        title={emailConfigured ? "Send a live test email to your admin inbox" : "Add SMTP_USER + SMTP_PASS or RESEND_API_KEY in Vercel first"}
      >
        {state === "sending" ? "Sending test…" : "Send test email"}
      </button>
      {detail && (
        <span
          role="status"
          className={state === "error" ? "admin-error" : "admin-feedback"}
        >
          {detail}
        </span>
      )}
    </div>
  );
}
