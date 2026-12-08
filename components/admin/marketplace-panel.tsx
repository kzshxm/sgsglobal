"use client";

import { useState, type FormEvent } from "react";

export interface AdminMarketplaceListing {
  id: string;
  title: string;
  category: string;
  region: string;
  model: string;
  startupCapital: string;
  blueprintPrice: string;
  stage: string;
  summary: string;
  opportunity: string;
  idealOperator: string;
  deliverables: string[];
  isPrototype: boolean;
  published: boolean;
  sortOrder: number;
}

export interface SerializedMarketplaceRequest {
  id: string;
  createdAt: string;
  listingId: string;
  listingTitle: string;
  requestType: string;
  name: string;
  email: string;
  organisation: string;
  ndaAccepted: boolean;
  notes: string;
  status: string;
}

const requestStatusLabels: Record<string, string> = {
  pending_review: "Pending review",
  nda_sent: "NDA sent",
  verified: "Verified buyer",
  purchased: "Blueprint acquired",
  declined: "Declined",
};

const requestTypeLabels: Record<string, string> = {
  nda_access: "Verified Buyer NDA Access",
  blueprint_purchase: "Blueprint Acquisition",
  territorial_license: "Territorial License",
  turnkey_launch: "Turnkey Launch",
};

const categories = ["Technology", "Services", "Agriculture", "Hospitality", "Energy"] as const;
const stages = [
  "Concept-stage",
  "Feasibility-assessed",
  "Prototype-ready",
  "Launch-ready",
  "Operational",
] as const;

const emptyDraft = {
  id: "",
  title: "",
  category: "Technology",
  region: "Kenya / East Africa",
  model: "",
  startupCapital: "",
  blueprintPrice: "",
  stage: "Feasibility-assessed",
  summary: "",
  opportunity: "",
  idealOperator: "",
  deliverablesText: "",
  isPrototype: false,
  published: true,
  sortOrder: 100,
};

function RequestRow({ row }: { row: SerializedMarketplaceRequest }) {
  const [status, setStatus] = useState(row.status || "pending_review");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function updateStatus(nextStatus: string) {
    setStatus(nextStatus);
    setSaving(true);
    setFeedback("");
    try {
      const response = await fetch(
        `/api/admin/marketplace/requests/${encodeURIComponent(row.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        },
      );
      if (!response.ok) throw new Error("Failed");
      setFeedback("Updated");
    } catch {
      setFeedback("Save failed");
    } finally {
      setSaving(false);
    }
  }

  const subject = encodeURIComponent(`SGS Opportunity Exchange — ${row.listingTitle}`);

  return (
    <li className="admin-item">
      <details>
        <summary>
          <span className="admin-item-who">
            <strong>{row.name}</strong>
            <span className="admin-muted">
              {row.listingTitle} · {row.organisation || row.email}
            </span>
          </span>
          <span className={`admin-status admin-status-${status}`}>
            {requestStatusLabels[status] || status}
          </span>
          <span className="admin-tag">{requestTypeLabels[row.requestType] || row.requestType}</span>
        </summary>
        <div className="admin-item-body">
          <dl className="admin-meta-grid">
            <div>
              <dt>Buyer email</dt>
              <dd>{row.email}</dd>
            </div>
            <div>
              <dt>NDA acknowledged</dt>
              <dd>{row.ndaAccepted ? "Yes (recorded)" : "No"}</dd>
            </div>
            <div>
              <dt>Listing ID</dt>
              <dd>{row.listingId}</dd>
            </div>
          </dl>
          {row.notes && <p className="admin-message">{row.notes}</p>}
          <div className="admin-item-actions">
            <label className="admin-inline-select">
              <span className="sr-only">Buyer verification status</span>
              <select
                value={status}
                disabled={saving}
                onChange={(e) => updateStatus(e.target.value)}
              >
                {Object.entries(requestStatusLabels).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <a
              className="admin-button admin-button-secondary"
              href={`mailto:${encodeURIComponent(row.email)}?subject=${subject}`}
            >
              Email NDA / next steps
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

export function MarketplacePanel({
  initialListings,
  requests,
}: {
  initialListings: AdminMarketplaceListing[];
  requests: SerializedMarketplaceRequest[];
}) {
  const [listings, setListings] = useState<AdminMarketplaceListing[]>(initialListings);
  const [draft, setDraft] = useState(emptyDraft);
  const [saving, setSaving] = useState(false);
  const [formNotice, setFormNotice] = useState("");

  function loadForEdit(item: AdminMarketplaceListing) {
    setDraft({
      id: item.id,
      title: item.title,
      category: item.category,
      region: item.region,
      model: item.model,
      startupCapital: item.startupCapital,
      blueprintPrice: item.blueprintPrice,
      stage: item.stage,
      summary: item.summary,
      opportunity: item.opportunity,
      idealOperator: item.idealOperator,
      deliverablesText: item.deliverables.join("\n"),
      isPrototype: item.isPrototype,
      published: item.published,
      sortOrder: item.sortOrder,
    });
    setFormNotice(`Editing "${item.title}"`);
  }

  async function handleSaveListing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFormNotice("");
    const deliverables = draft.deliverablesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      const response = await fetch("/api/admin/marketplace/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: draft.id || undefined,
          title: draft.title,
          category: draft.category,
          region: draft.region,
          model: draft.model,
          startupCapital: draft.startupCapital,
          blueprintPrice: draft.blueprintPrice,
          stage: draft.stage,
          summary: draft.summary,
          opportunity: draft.opportunity || draft.summary,
          idealOperator: draft.idealOperator || "Qualified entrepreneurs and investors.",
          deliverables,
          isPrototype: draft.isPrototype,
          published: draft.published,
          sortOrder: Number(draft.sortOrder) || 100,
        }),
      });
      const result = (await response.json()) as { ok?: boolean; id?: string; error?: string };
      if (!response.ok || !result.ok || !result.id) {
        throw new Error(result.error || "Could not save listing.");
      }

      const savedItem: AdminMarketplaceListing = {
        id: result.id,
        title: draft.title.trim(),
        category: draft.category,
        region: draft.region.trim(),
        model: draft.model.trim(),
        startupCapital: draft.startupCapital.trim(),
        blueprintPrice: draft.blueprintPrice.trim(),
        stage: draft.stage,
        summary: draft.summary.trim(),
        opportunity: (draft.opportunity || draft.summary).trim(),
        idealOperator: (draft.idealOperator || "Qualified entrepreneurs and investors.").trim(),
        deliverables: deliverables.length ? deliverables : ["Enterprise Blueprint documentation"],
        isPrototype: draft.isPrototype,
        published: draft.published,
        sortOrder: Number(draft.sortOrder) || 100,
      };

      setListings((prev) => {
        const exists = prev.some((x) => x.id === savedItem.id);
        return exists
          ? prev.map((x) => (x.id === savedItem.id ? savedItem : x))
          : [...prev, savedItem];
      });
      setDraft(emptyDraft);
      setFormNotice(`Published listing "${savedItem.title}" to /exchange.`);
    } catch (error) {
      setFormNotice(error instanceof Error ? error.message : "Could not save listing.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-marketplace-stack">
      <section className="admin-section">
        <div className="admin-section-head">
          <h2>Buyer Verification &amp; NDA Requests ({requests.length})</h2>
          <a href="/api/admin/export?type=marketplace" className="admin-link">
            Export requests CSV
          </a>
        </div>
        {requests.length === 0 ? (
          <p className="admin-empty">
            No buyer NDA or blueprint requests yet. Submissions from <code>/exchange</code> will
            appear here.
          </p>
        ) : (
          <ol className="admin-list">
            {requests.map((req) => (
              <RequestRow key={req.id} row={req} />
            ))}
          </ol>
        )}
      </section>

      <section className="admin-section">
        <div className="admin-section-head">
          <h2>Opportunity Exchange Catalog ({listings.length})</h2>
          <button
            type="button"
            className="admin-button admin-button-secondary"
            onClick={() => {
              setDraft(emptyDraft);
              setFormNotice("Creating a new Exchange listing");
            }}
          >
            + New listing
          </button>
        </div>

        <div className="admin-listing-grid">
          {listings.map((item) => (
            <article key={item.id} className="admin-card">
              <div className="admin-card-head">
                <div>
                  <span className="admin-tag">
                    {item.category} · {item.stage}
                  </span>
                  <h3>{item.title}</h3>
                  <p className="admin-muted">
                    {item.region} · {item.blueprintPrice}
                  </p>
                </div>
                <div className="admin-badge-col">
                  <span
                    className={
                      item.published
                        ? "admin-status admin-status-won"
                        : "admin-status admin-status-archived"
                    }
                  >
                    {item.published ? "Published" : "Hidden"}
                  </span>
                  <span className="admin-muted">
                    {item.isPrototype ? "Prototype" : "Verified Live"}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="admin-button admin-button-secondary"
                onClick={() => loadForEdit(item)}
              >
                Edit listing
              </button>
            </article>
          ))}
        </div>

        <form className="admin-card admin-editor-form" onSubmit={handleSaveListing}>
          <h3>{draft.id ? `Edit Listing (${draft.id})` : "Add New Opportunity Exchange Listing"}</h3>
          <div className="admin-form-grid">
            <label>
              Concept title
              <input
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="e.g., Cold-Chain Fresh Produce Logistics Hub"
              />
            </label>
            <label>
              Category
              <select
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Maturity stage
              <select
                value={draft.stage}
                onChange={(e) => setDraft({ ...draft, stage: e.target.value })}
              >
                {stages.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Target geography
              <input
                required
                value={draft.region}
                onChange={(e) => setDraft({ ...draft, region: e.target.value })}
                placeholder="Kenya / East Africa"
              />
            </label>
            <label>
              Business model
              <input
                required
                value={draft.model}
                onChange={(e) => setDraft({ ...draft, model: e.target.value })}
                placeholder="B2B managed services"
              />
            </label>
            <label>
              Startup capital range
              <input
                required
                value={draft.startupCapital}
                onChange={(e) => setDraft({ ...draft, startupCapital: e.target.value })}
                placeholder="KSh 1M–2.5M"
              />
            </label>
            <label>
              Blueprint price
              <input
                required
                value={draft.blueprintPrice}
                onChange={(e) => setDraft({ ...draft, blueprintPrice: e.target.value })}
                placeholder="KSh 95,000"
              />
            </label>
            <label>
              Display sort order
              <input
                type="number"
                value={draft.sortOrder}
                onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })}
              />
            </label>
          </div>

          <label>
            Public summary
            <textarea
              required
              rows={2}
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
            />
          </label>
          <label>
            Market opportunity
            <textarea
              rows={2}
              value={draft.opportunity}
              onChange={(e) => setDraft({ ...draft, opportunity: e.target.value })}
            />
          </label>
          <label>
            Ideal operator profile
            <input
              value={draft.idealOperator}
              onChange={(e) => setDraft({ ...draft, idealOperator: e.target.value })}
            />
          </label>
          <label>
            Included deliverables (one per line)
            <textarea
              rows={4}
              value={draft.deliverablesText}
              onChange={(e) => setDraft({ ...draft, deliverablesText: e.target.value })}
              placeholder="Executive documentation & investor deck&#10;Market intelligence & pricing analysis&#10;Financial model & 24-month projections"
            />
          </label>

          <div className="admin-checkbox-row">
            <label>
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
              />
              <span>Published on /exchange</span>
            </label>
            <label>
              <input
                type="checkbox"
                checked={draft.isPrototype}
                onChange={(e) => setDraft({ ...draft, isPrototype: e.target.checked })}
              />
              <span>Mark as illustrative prototype listing</span>
            </label>
          </div>

          <div className="admin-item-actions">
            <button type="submit" className="admin-button" disabled={saving}>
              {saving ? "Saving listing…" : draft.id ? "Update listing" : "Publish listing"}
            </button>
            {draft.id && (
              <button
                type="button"
                className="admin-button admin-button-secondary"
                onClick={() => {
                  setDraft(emptyDraft);
                  setFormNotice("");
                }}
              >
                Cancel edit
              </button>
            )}
            {formNotice && (
              <span className="admin-feedback" role="status">
                {formNotice}
              </span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
