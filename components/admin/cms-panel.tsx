"use client";

import { useState } from "react";

export interface AdminCmsBlock {
  key: string;
  section: string;
  label: string;
  defaultValue: string;
  currentValue: string;
  isCustomized: boolean;
  updatedAt?: string;
  updatedBy?: string;
}

function CmsBlockCard({ block }: { block: AdminCmsBlock }) {
  const [content, setContent] = useState(block.currentValue);
  const [customized, setCustomized] = useState(block.isCustomized);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function handleSave() {
    setSaving(true);
    setFeedback("");
    try {
      const response = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: block.key, content }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Failed to save copy");
      }
      setCustomized(true);
      setFeedback("Published live");
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    setSaving(true);
    setFeedback("");
    try {
      const response = await fetch(`/api/admin/cms?key=${encodeURIComponent(block.key)}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Reset failed");
      setContent(block.defaultValue);
      setCustomized(false);
      setFeedback("Restored default copy");
    } catch {
      setFeedback("Reset failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <article className="admin-card">
      <div className="admin-card-head">
        <div>
          <span className="admin-tag">{block.section}</span>
          <h3>{block.label}</h3>
          <code className="admin-code">{block.key}</code>
        </div>
        <span className={customized ? "admin-status admin-status-qualified" : "admin-status admin-status-new"}>
          {customized ? "Customised" : "Default"}
        </span>
      </div>

      <label className="admin-cms-field">
        <span className="sr-only">{block.label}</span>
        <textarea
          rows={4}
          maxLength={3000}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </label>

      <div className="admin-item-actions">
        <button
          type="button"
          className="admin-button"
          disabled={saving || !content.trim()}
          onClick={handleSave}
        >
          {saving ? "Publishing…" : "Save & publish"}
        </button>
        {customized && (
          <button
            type="button"
            className="admin-button admin-button-secondary"
            disabled={saving}
            onClick={handleReset}
          >
            Reset to default
          </button>
        )}
        {feedback && (
          <span className="admin-feedback" role="status">
            {feedback}
          </span>
        )}
      </div>
    </article>
  );
}

export function CmsPanel({ blocks }: { blocks: AdminCmsBlock[] }) {
  return (
    <div className="admin-cms-grid">
      {blocks.map((block) => (
        <CmsBlockCard key={block.key} block={block} />
      ))}
    </div>
  );
}
