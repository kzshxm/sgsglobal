"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import {
  exchangeCategories,
  exchangeConcepts,
  type ExchangeCategory,
  type ExchangeConcept,
} from "../lib/exchange";
import { Icon } from "./icons";

export interface ExchangeListingItem extends ExchangeConcept {
  isPrototype?: boolean;
}

const requestTypeOptions = [
  {
    value: "nda_access",
    label: "Verified Buyer NDA Access",
    detail: "Execute confidentiality agreement to review confidential research and financial summaries.",
  },
  {
    value: "blueprint_purchase",
    label: "Blueprint Acquisition",
    detail: "Acquire the complete 10-part SGS Enterprise Blueprint under standard usage terms.",
  },
  {
    value: "territorial_license",
    label: "Exclusive Territorial License",
    detail: "Discuss exclusive regional rights for a defined geography or corridor.",
  },
  {
    value: "turnkey_launch",
    label: "Concept-to-Launch Turnkey Execution",
    detail: "Commission SGS Venture Studio, Operations and Digital to launch the enterprise.",
  },
] as const;

const fallbackListings: ExchangeListingItem[] = exchangeConcepts.map((item) => ({
  ...item,
  isPrototype: true,
}));

export function ExchangeMarketplace({
  concepts,
  checkoutUrl,
}: {
  concepts?: readonly ExchangeListingItem[];
  checkoutUrl?: string;
} = {}) {
  const catalog = concepts && concepts.length > 0 ? concepts : fallbackListings;
  const [category, setCategory] = useState<ExchangeCategory>("All");
  const [activeConcept, setActiveConcept] = useState<ExchangeListingItem | null>(null);
  const [modalTab, setModalTab] = useState<"overview" | "request">("overview");
  const [requestType, setRequestType] = useState<string>("nda_access");
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [submitError, setSubmitError] = useState("");
  const requestId = useRef("");
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const visibleConcepts =
    category === "All"
      ? catalog
      : catalog.filter((item) => item.category === category);

  function openConcept(concept: ExchangeListingItem, initialTab: "overview" | "request" = "overview") {
    setActiveConcept(concept);
    setModalTab(initialTab);
    setSubmitState("idle");
    setSubmitError("");
    requestId.current = "";
    dialog.current?.showModal();
    requestAnimationFrame(() => heading.current?.focus());
  }

  function closeConcept() {
    dialog.current?.close();
  }

  async function handleRequestSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeConcept || submitState === "sending") return;
    const form = event.currentTarget;
    const fd = new FormData(form);
    requestId.current ||= crypto.randomUUID();
    setSubmitState("sending");
    setSubmitError("");

    try {
      const response = await fetch("/api/marketplace/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: requestId.current,
          listingId: activeConcept.id,
          listingTitle: activeConcept.title,
          requestType,
          name: String(fd.get("name") || "").trim(),
          email: String(fd.get("email") || "").trim(),
          organisation: String(fd.get("organisation") || "").trim(),
          notes: String(fd.get("notes") || "").trim(),
          website: String(fd.get("website") || ""),
          ndaAccepted: fd.get("ndaAccepted") === "on",
          consent: fd.get("consent") === "on",
        }),
      });
      const result = (await response.json()) as { received?: boolean; error?: string };
      if (!response.ok || !result.received) {
        throw new Error(result.error || "Could not submit your access request. Please try again.");
      }
      setSubmitState("done");
      form.reset();
      requestId.current = "";
    } catch (error) {
      setSubmitError(
        error instanceof Error && !/fetch|json|token/i.test(error.message)
          ? error.message
          : "Connection interrupted. Please try submitting your request again.",
      );
      setSubmitState("error");
    }
  }

  const allPrototype = catalog.every((item) => item.isPrototype !== false);

  return (
    <section className="surface-band surface-warm" id="catalog" aria-labelledby="catalog-heading">
      <div className="wrap section">
        <div className="exchange-toolbar">
          <div>
            <p className="eyebrow">
              <i /> Concept catalog
            </p>
            <h2 id="catalog-heading">
              {allPrototype ? (
                <>
                  Illustrative enterprise <em>concepts.</em>
                </>
              ) : (
                <>
                  Curated enterprise <em>opportunities.</em>
                </>
              )}
            </h2>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter concepts by sector">
            {exchangeCategories.map((cat) => {
              const count =
                cat === "All"
                  ? catalog.length
                  : catalog.filter((c) => c.category === cat).length;
              const isSelected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={isSelected ? "filter-pill is-active" : "filter-pill"}
                  aria-pressed={isSelected}
                  onClick={() => setCategory(cat)}
                >
                  <span>{cat}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div className="concept-grid">
          {visibleConcepts.map((concept) => (
            <article key={concept.id} className="concept-card">
              <div className="concept-meta">
                <span className="concept-tag">
                  {concept.category} · {concept.region}
                </span>
                <span className="stage-badge">{concept.stage}</span>
              </div>

              <h3>{concept.title}</h3>
              <p className="concept-model">{concept.model}</p>
              <p className="concept-summary">{concept.summary}</p>

              <dl className="concept-metrics">
                <div>
                  <dt>
                    {concept.isPrototype === false ? "Estimated startup capital" : "Illustrative startup capital"}
                  </dt>
                  <dd>{concept.startupCapital}</dd>
                </div>
                <div>
                  <dt>Blueprint price</dt>
                  <dd className="price-highlight">{concept.blueprintPrice}</dd>
                </div>
              </dl>

              <div className="concept-footer">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => openConcept(concept, "overview")}
                >
                  Explore concept
                  <Icon name="arrow" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <dialog
          className="finder concept-modal"
          aria-labelledby="concept-modal-heading"
          ref={dialog}
          onClick={(event) => {
            if (event.target !== event.currentTarget) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            if (
              event.clientX < bounds.left ||
              event.clientX > bounds.right ||
              event.clientY < bounds.top ||
              event.clientY > bounds.bottom
            ) {
              closeConcept();
            }
          }}
        >
          <div className="finder-bar">
            <span>
              <Icon name="exchange" />
              {activeConcept
                ? `${activeConcept.category} · ${activeConcept.region}`
                : "Concept preview"}
            </span>
            <button type="button" onClick={closeConcept} aria-label="Close concept details">
              ×
            </button>
          </div>

          {activeConcept && (
            <div className="finder-body concept-modal-body">
              <div className="modal-badges">
                <span className="stage-badge">{activeConcept.stage}</span>
                <span className="prototype-tag">
                  {activeConcept.isPrototype === false
                    ? "Verified Exchange listing"
                    : "Illustrative prototype listing"}
                </span>
              </div>

              <h2 id="concept-modal-heading" tabIndex={-1} ref={heading}>
                {activeConcept.title}
              </h2>
              <p className="modal-model">{activeConcept.model}</p>

              <div className="modal-tabs" role="tablist" aria-label="Concept details and acquisition request">
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === "overview"}
                  className={modalTab === "overview" ? "modal-tab is-active" : "modal-tab"}
                  onClick={() => setModalTab("overview")}
                >
                  Concept overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === "request"}
                  className={modalTab === "request" ? "modal-tab is-active" : "modal-tab"}
                  onClick={() => setModalTab("request")}
                >
                  NDA &amp; Blueprint Access
                </button>
              </div>

              {modalTab === "overview" ? (
                <>
                  <p>{activeConcept.summary}</p>
                  <p>{activeConcept.opportunity}</p>

                  <dl className="modal-metrics">
                    <div>
                      <dt>Target geography</dt>
                      <dd>{activeConcept.region}</dd>
                    </div>
                    <div>
                      <dt>
                        {activeConcept.isPrototype === false
                          ? "Estimated startup capital"
                          : "Illustrative startup capital"}
                      </dt>
                      <dd>{activeConcept.startupCapital}</dd>
                    </div>
                    <div>
                      <dt>
                        {activeConcept.isPrototype === false
                          ? "Blueprint price"
                          : "Indicative blueprint price"}
                      </dt>
                      <dd>{activeConcept.blueprintPrice}</dd>
                    </div>
                    <div>
                      <dt>Ideal operator profile</dt>
                      <dd>{activeConcept.idealOperator}</dd>
                    </div>
                  </dl>

                  <div className="modal-deliverables">
                    <strong>Included in the SGS Enterprise Blueprint</strong>
                    <ul>
                      {activeConcept.deliverables.map((item) => (
                        <li key={item}>
                          <Icon name="check" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="modal-disclosure">
                    Public preview only. Confidential research, financial workbooks and operating
                    methodologies are disclosed exclusively to verified prospective buyers under
                    executed confidentiality agreements.
                  </p>

                  <div className="finder-actions">
                    <button
                      type="button"
                      className="btn gold"
                      onClick={() => setModalTab("request")}
                    >
                      Request NDA / Acquire Blueprint
                    </button>
                    <Link
                      href="/venture-studio#blueprint"
                      className="text-link"
                      onClick={closeConcept}
                    >
                      View 10-part blueprint standard
                    </Link>
                  </div>
                </>
              ) : submitState === "done" ? (
                <div className="modal-confirmed" role="status">
                  <Icon name="check" />
                  <h3>Buyer verification &amp; NDA request logged.</h3>
                  <p>
                    Your request for <strong>{activeConcept.title}</strong> has been recorded with
                    SGS Opportunity Exchange. Our team will issue the confidentiality agreement and
                    next-step documentation directly to your email.
                  </p>
                  <div className="finder-actions">
                    {checkoutUrl && (
                      <a
                        href={checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn gold"
                      >
                        Proceed to Blueprint Checkout
                      </a>
                    )}
                    <Link
                      href="/book?division=04+SGS+Exchange"
                      className={checkoutUrl ? "text-link" : "btn gold"}
                      onClick={closeConcept}
                    >
                      Schedule a buyer briefing
                    </Link>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => {
                        setSubmitState("idle");
                        setModalTab("overview");
                      }}
                    >
                      Back to overview
                    </button>
                  </div>
                </div>
              ) : (
                <form className="modal-form" onSubmit={handleRequestSubmit}>
                  <p className="modal-form-intro">
                    Submit your verification details below to initiate NDA execution, confidential
                    data-room access or direct blueprint acquisition for{" "}
                    <strong>{activeConcept.title}</strong> ({activeConcept.blueprintPrice}).
                  </p>

                  <label>
                    Access or acquisition pathway
                    <select
                      name="requestType"
                      value={requestType}
                      onChange={(e) => setRequestType(e.target.value)}
                    >
                      {requestTypeOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="field-pair">
                    <label>
                      Full name
                      <input required name="name" autoComplete="name" maxLength={100} />
                    </label>
                    <label>
                      Email address
                      <input required type="email" name="email" autoComplete="email" maxLength={254} />
                    </label>
                  </div>

                  <label>
                    Organisation or investment vehicle{" "}
                    <span className="optional-light">(optional)</span>
                    <input name="organisation" autoComplete="organization" maxLength={130} />
                  </label>

                  <label>
                    Target geography, timeline or operator notes{" "}
                    <span className="optional-light">(optional)</span>
                    <textarea
                      name="notes"
                      rows={3}
                      maxLength={1200}
                      placeholder="Share your intended launch market, capital readiness or questions for SGS..."
                    />
                  </label>

                  <label className="trap" aria-hidden="true">
                    Website
                    <input tabIndex={-1} autoComplete="off" name="website" />
                  </label>

                  <label className="consent consent-light">
                    <input type="checkbox" required name="ndaAccepted" />
                    <span>
                      I acknowledge that confidential blueprints, financial workbooks and operating
                      methodologies are proprietary IP of Shisanya Global Solutions Limited and
                      require an executed Non-Disclosure Agreement prior to disclosure.
                    </span>
                  </label>

                  <label className="consent consent-light">
                    <input type="checkbox" required name="consent" />
                    <span>
                      I agree that SGS may process these details to verify my request under the{" "}
                      <Link href="/privacy" className="inline-legal-link" onClick={closeConcept}>
                        Privacy &amp; Data-Handling Policy
                      </Link>{" "}
                      and{" "}
                      <Link href="/terms" className="inline-legal-link" onClick={closeConcept}>
                        Terms of Use
                      </Link>
                      . I may request access or deletion at any time.
                    </span>
                  </label>

                  {submitError && (
                    <p role="alert" className="error-light">
                      {submitError}
                    </p>
                  )}

                  <div className="finder-actions">
                    <button
                      type="submit"
                      disabled={submitState === "sending"}
                      className="btn gold"
                    >
                      {submitState === "sending" ? "Submitting request…" : "Submit verified request"}
                    </button>
                    {checkoutUrl && (
                      <a
                        href={checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        Direct blueprint checkout
                      </a>
                    )}
                  </div>
                </form>
              )}
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
