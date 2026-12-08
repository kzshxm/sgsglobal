"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  exchangeCategories,
  exchangeConcepts,
  type ExchangeCategory,
  type ExchangeConcept,
} from "../lib/exchange";
import { Icon } from "./icons";

export function ExchangeMarketplace() {
  const [category, setCategory] = useState<ExchangeCategory>("All");
  const [activeConcept, setActiveConcept] = useState<ExchangeConcept | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const visibleConcepts =
    category === "All"
      ? exchangeConcepts
      : exchangeConcepts.filter((item) => item.category === category);

  function openConcept(concept: ExchangeConcept) {
    setActiveConcept(concept);
    dialog.current?.showModal();
    requestAnimationFrame(() => heading.current?.focus());
  }

  function closeConcept() {
    dialog.current?.close();
  }

  return (
    <section className="surface-band surface-warm" id="catalog" aria-labelledby="catalog-heading">
      <div className="wrap section">
      <div className="exchange-toolbar">
        <div>
          <p className="eyebrow">
            <i /> Concept catalog
          </p>
          <h2 id="catalog-heading">
            Illustrative enterprise <em>concepts.</em>
          </h2>
        </div>

        <div className="filter-pills" role="group" aria-label="Filter concepts by sector">
          {exchangeCategories.map((cat) => {
            const count =
              cat === "All"
                ? exchangeConcepts.length
                : exchangeConcepts.filter((c) => c.category === cat).length;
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
                <dt>Illustrative startup capital</dt>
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
                onClick={() => openConcept(concept)}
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
              <span className="prototype-tag">Illustrative prototype listing</span>
            </div>

            <h2 id="concept-modal-heading" tabIndex={-1} ref={heading}>
              {activeConcept.title}
            </h2>
            <p className="modal-model">{activeConcept.model}</p>
            <p>{activeConcept.summary}</p>
            <p>{activeConcept.opportunity}</p>

            <dl className="modal-metrics">
              <div>
                <dt>Target geography</dt>
                <dd>{activeConcept.region}</dd>
              </div>
              <div>
                <dt>Illustrative startup capital</dt>
                <dd>{activeConcept.startupCapital}</dd>
              </div>
              <div>
                <dt>Indicative blueprint price</dt>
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
              methodologies are disclosed exclusively to verified prospective buyers under executed
              confidentiality agreements.
            </p>

            <div className="finder-actions">
              <Link
                href={`/?focus=${encodeURIComponent("SGS Opportunity Exchange Access")}&concept=${encodeURIComponent(`${activeConcept.title} (${activeConcept.blueprintPrice} blueprint)`)}#enquiry`}
                className="btn gold"
                onClick={closeConcept}
              >
                Enquire about this concept
              </Link>
              <Link
                href="/venture-studio#blueprint"
                className="text-link"
                onClick={closeConcept}
              >
                View 10-part blueprint standard
              </Link>
            </div>
          </div>
        )}
      </dialog>
      </div>
    </section>
  );
}
