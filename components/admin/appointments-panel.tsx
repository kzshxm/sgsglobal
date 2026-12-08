"use client";

import { useState } from "react";

export interface SerializedAppointment {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  organisation: string;
  division: string;
  consultationType: string;
  preferredDate: string;
  preferredSlot: string;
  timezone: string;
  format: string;
  notes: string;
  status: string;
}

const appointmentStatusLabels: Record<string, string> = {
  pending: "Pending confirmation",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

const statusOptions = ["pending", "confirmed", "completed", "cancelled"] as const;

function AppointmentRow({ row }: { row: SerializedAppointment }) {
  const [status, setStatus] = useState(row.status || "pending");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  const subject = encodeURIComponent(
    `SGS Consultation Confirmation — ${row.preferredDate} at ${row.preferredSlot}`,
  );

  async function updateStatus(nextStatus: string) {
    setStatus(nextStatus);
    setSaving(true);
    setFeedback("");
    try {
      const response = await fetch(`/api/admin/appointments/${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!response.ok) throw new Error("Update failed");
      const data = (await response.json().catch(() => ({}))) as { emailSent?: boolean };
      setFeedback(
        nextStatus === "confirmed" && data.emailSent
          ? "Confirmed & invite emailed"
          : "Updated",
      );
    } catch {
      setFeedback("Could not save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="admin-item">
      <details>
        <summary>
          <span className="admin-item-who">
            <strong>{row.name}</strong>
            <span className="admin-muted">
              {row.consultationType} · {row.organisation || row.email}
            </span>
          </span>
          <span className={`admin-status admin-status-${status}`}>
            {appointmentStatusLabels[status] || status}
          </span>
          <span className="admin-tag">{row.division}</span>
          <span className="admin-item-time">
            {row.preferredDate} · {row.preferredSlot}
          </span>
        </summary>
        <div className="admin-item-body">
          <dl className="admin-meta-grid">
            <div>
              <dt>Format</dt>
              <dd>{row.format}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{row.email}</dd>
            </div>
            <div>
              <dt>Phone / WhatsApp</dt>
              <dd>{row.phone || "Not provided"}</dd>
            </div>
            <div>
              <dt>Timezone</dt>
              <dd>{row.timezone}</dd>
            </div>
          </dl>
          {row.notes && <p className="admin-message">{row.notes}</p>}

          <div className="admin-item-actions">
            <label className="admin-inline-select">
              <span className="sr-only">Booking status</span>
              <select
                value={status}
                disabled={saving}
                onChange={(e) => updateStatus(e.target.value)}
              >
                {statusOptions.map((s) => (
                  <option key={s} value={s}>
                    {appointmentStatusLabels[s]}
                  </option>
                ))}
              </select>
            </label>
            <a
              className="admin-button admin-button-secondary"
              href={`mailto:${encodeURIComponent(row.email)}?subject=${subject}`}
            >
              Send confirmation email
            </a>
            {feedback && (
              <span className="admin-feedback" role="status">
                {feedback}
              </span>
            )}
          </div>
        </div>
      </details>
    </li>
  );
}

export function AppointmentsPanel({ rows }: { rows: SerializedAppointment[] }) {
  if (rows.length === 0) {
    return (
      <p className="admin-empty">
        No consultation bookings yet. Bookings submitted on <code>/book</code> will appear here.
      </p>
    );
  }

  return (
    <ol className="admin-list">
      {rows.map((row) => (
        <AppointmentRow key={row.id} row={row} />
      ))}
    </ol>
  );
}
