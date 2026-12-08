"use client";

import { useState } from "react";

export interface SerializedEnquiry {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  organisation: string;
  focus: string;
  message: string;
  status: string;
  notes: string;
}

const statusLabels: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal: "Proposal sent",
  won: "Won",
  archived: "Archived",
};

const statusList = ["new", "contacted", "qualified", "proposal", "won", "archived"] as const;

const dateFormat = new Intl.DateTimeFormat("en-KE", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Nairobi",
});

function EnquiryRow({ row }: { row: SerializedEnquiry }) {
  const [status, setStatus] = useState(row.status || "new");
  const [notes, setNotes] = useState(row.notes || "");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string>("");

  const receivedDate = new Date(row.receivedAt);
  const subject = encodeURIComponent("Re: your enquiry to Shisanya Global Solutions");

  async function saveChanges() {
    setSaving(true);
    setFeedback("");
    try {
      const response = await fetch(`/api/admin/enquiries/${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Could not save CRM updates.");
      }
      setFeedback("Saved");
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Save failed");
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
            <span className="admin-muted">{row.organisation || "No organisation given"}</span>
          </span>
          <span className={`admin-status admin-status-${status}`}>
            {statusLabels[status] || status}
          </span>
          <span className="admin-tag">{row.focus}</span>
          <time className="admin-item-time" dateTime={receivedDate.toISOString()}>
            {dateFormat.format(receivedDate)}
          </time>
        </summary>
        <div className="admin-item-body">
          <p className="admin-message">{row.message}</p>

          <div className="admin-crm-box">
            <label>
              <span>Pipeline stage</span>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                {statusList.map((s) => (
                  <option key={s} value={s}>
                    {statusLabels[s]}
                  </option>
                ))}
              </select>
            </label>
            <label className="admin-crm-notes">
              <span>Internal CRM notes</span>
              <textarea
                rows={3}
                maxLength={4000}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Record call outcomes, next follow-up date, proposal scope..."
              />
            </label>
          </div>

          <div className="admin-item-actions">
            <button
              type="button"
              className="admin-button"
              disabled={saving}
              onClick={saveChanges}
            >
              {saving ? "Saving…" : "Save CRM update"}
            </button>
            <a
              className="admin-button admin-button-secondary"
              href={`mailto:${encodeURIComponent(row.email)}?subject=${subject}`}
            >
              Reply to {row.email}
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

export function EnquiryList({ rows }: { rows: SerializedEnquiry[] }) {
  if (rows.length === 0) return null;

  return (
    <ol className="admin-list">
      {rows.map((row) => (
        <EnquiryRow key={row.id} row={row} />
      ))}
    </ol>
  );
}
