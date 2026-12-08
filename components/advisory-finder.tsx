"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon, type IconName } from "./icons";

interface FinderPath {
  situation: string;
  division: string;
  heading: string;
  summary: string;
  prompt: string;
  output: string;
  icon: IconName;
  focus: string;
  serviceIndex?: number;
  ctaLabel: string;
  routeHref?: string;
  routeLabel?: string;
}

const finderPaths: readonly FinderPath[] = [
  {
    situation: "I’m shaping a new business or resetting strategy",
    division: "SGS Advisory",
    heading: "Business strategy & structure",
    summary:
      "Decide what to build, who it will serve and how the business will operate with a clear commercial foundation.",
    prompt: "Who would pay for your offer, and what would it take to deliver it reliably?",
    output: "A working business model, clear priorities and an implementation plan.",
    icon: "Strategy",
    focus: "Strategy",
    serviceIndex: 0,
    ctaLabel: "Discuss strategy",
  },
  {
    situation: "I have capital and want a structured business blueprint",
    division: "SGS Venture Studio",
    heading: "Enterprise blueprints & commercialization",
    summary:
      "Commission or acquire a research-backed, 10-part SGS Enterprise Blueprint with financial architecture, regulatory mapping and IP documentation.",
    prompt: "What capital range, target geography and level of personal involvement are you considering?",
    output: "A structured enterprise blueprint and licensing or launch roadmap.",
    icon: "studio",
    focus: "SGS Venture Studio & Blueprints",
    ctaLabel: "Enquire about Venture Studio",
    routeHref: "/venture-studio",
    routeLabel: "Explore Venture Studio",
  },
  {
    situation: "I want to explore packaged enterprise concepts",
    division: "SGS Opportunity Exchange",
    heading: "Curated enterprise opportunities",
    summary:
      "Review structured business concepts by sector, indicative capital and maturity stage before requesting confidential documentation.",
    prompt: "Which industries or African and diaspora corridors align best with your goals?",
    output: "Shortlisted enterprise concepts with clear validation status and next-step access.",
    icon: "exchange",
    focus: "SGS Opportunity Exchange Access",
    ctaLabel: "Request marketplace access",
    routeHref: "/exchange",
    routeLabel: "Browse Opportunity Exchange",
  },
  {
    situation: "We need operational management, staffing or digital systems",
    division: "SGS Operations & Digital",
    heading: "Managed operations & digital infrastructure",
    summary:
      "Put reliable workflows, executive oversight, brand identity, software and automation behind a new or growing enterprise.",
    prompt: "Which operational handovers or digital capabilities are currently limiting execution?",
    output: "Clear operational ownership, managed support scope and digital delivery roadmap.",
    icon: "Operations",
    focus: "Operations & Digital Infrastructure",
    serviceIndex: 1,
    ctaLabel: "Discuss operations & digital",
  },
  {
    situation: "We’re evaluating market entry or capital readiness",
    division: "SGS Advisory & Global Network",
    heading: "Market positioning & investor materials",
    summary:
      "Assess an East African, Pan-African or diaspora market opportunity and prepare evidence-led investor presentations.",
    prompt: "What evidence or commercial structuring would give decision-makers confidence to proceed?",
    output: "An opportunity assessment, prioritised route to market or investor pitch package.",
    icon: "Growth",
    focus: "Growth",
    serviceIndex: 2,
    ctaLabel: "Discuss growth & readiness",
  },
];

export function AdvisoryFinder({
  onSelectFocus,
}: {
  onSelectFocus: (focus: string, serviceIndex?: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? null : finderPaths[selected];

  function show() {
    setSelected(null);
    dialog.current?.showModal();
  }

  function choose(index: number) {
    setSelected(index);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <>
      <button className="btn gold" type="button" onClick={show}>
        <Icon name="compass" />
        Find my starting point
      </button>
      <dialog
        className="finder"
        aria-labelledby="finder-heading"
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
            dialog.current?.close();
          }
        }}
      >
        <div className="finder-bar">
          <span>
            <Icon name="compass" /> SGS Advisory Finder
          </span>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close advisory finder"
          >
            ×
          </button>
        </div>

        {current ? (
          <div className="finder-body" key="result">
            <p className="eyebrow">{current.division}</p>
            <h2 id="finder-heading" tabIndex={-1} ref={heading}>
              {current.heading}
            </h2>
            <p>{current.summary}</p>
            <div className="finder-question">
              <strong>Bring this to the conversation</strong>
              <p>{current.prompt}</p>
            </div>
            <p className="finder-output">
              <strong>Possible working outcome</strong> {current.output}
            </p>
            <div className="finder-actions">
              {current.routeHref ? (
                <>
                  <Link
                    href={current.routeHref}
                    className="btn gold"
                    onClick={() => dialog.current?.close()}
                  >
                    {current.routeLabel}
                  </Link>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => {
                      dialog.current?.close();
                      onSelectFocus(current.focus, current.serviceIndex);
                    }}
                  >
                    {current.ctaLabel}
                  </button>
                </>
              ) : (
                <button
                  className="btn gold"
                  type="button"
                  onClick={() => {
                    dialog.current?.close();
                    onSelectFocus(current.focus, current.serviceIndex);
                  }}
                >
                  {current.ctaLabel}
                </button>
              )}
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setSelected(null);
                  requestAnimationFrame(() => heading.current?.focus());
                }}
              >
                Choose again
              </button>
            </div>
          </div>
        ) : (
          <div className="finder-body" key="choose">
            <p className="eyebrow">Across the SGS ecosystem</p>
            <h2 id="finder-heading" ref={heading} tabIndex={-1}>
              Which decision is in front of you?
            </h2>
            <div className="finder-choices">
              {finderPaths.map((path, i) => (
                <button key={path.situation} type="button" onClick={() => choose(i)}>
                  <Icon name={path.icon} />
                  <span>{path.situation}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
