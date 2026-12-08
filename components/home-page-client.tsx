"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { corporateIdentity, divisions, sharedInfrastructure } from "../lib/ecosystem";
import { focusOptions, services } from "../lib/services";
import { AdvisoryFinder } from "./advisory-finder";
import { Icon } from "./icons";

const approach = [
  [
    "Understand the business",
    "We start with your objectives, listen to the people doing the work and examine what happens in practice.",
  ],
  [
    "Agree on the priorities",
    "We weigh the options against your resources, agree what to tackle first and define what success should look like.",
  ],
  [
    "Deliver and review",
    "We help assign owners, coordinate implementation and review the results with you as the work progresses.",
  ],
] as const;

const defaultFocus = focusOptions[focusOptions.length - 1];

function EnquiryQuerySync({
  onPrefill,
}: {
  onPrefill: (focusValue: string | null, conceptValue: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const focusParam = searchParams.get("focus");
  const conceptParam = searchParams.get("concept");

  useEffect(() => {
    if (!focusParam && !conceptParam) return;
    onPrefill(focusParam, conceptParam);
  }, [focusParam, conceptParam, onPrefill]);

  return null;
}

type LifecycleFilter = "all" | "create" | "operate" | "scale";

const lifecycleLenses: readonly {
  id: LifecycleFilter;
  label: string;
  divisions: readonly string[];
}[] = [
  { id: "all", label: "All divisions", divisions: ["01", "02", "03", "04", "05", "06", "07"] },
  { id: "create", label: "Create & package", divisions: ["01", "04", "05"] },
  { id: "operate", label: "Build & operate", divisions: ["02", "03"] },
  { id: "scale", label: "Acquire & expand", divisions: ["04", "06", "07"] },
];

export function HomePageClient({ cms }: { cms?: Record<string, string> } = {}) {
  const [activeService, setActiveService] = useState<number | null>(0);
  const [lifecycle, setLifecycle] = useState<LifecycleFilter>("all");
  const [focus, setFocus] = useState(defaultFocus);
  const [message, setMessage] = useState("");
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [emailSent, setEmailSent] = useState(false);
  const [notice, setNotice] = useState("");
  const requestId = useRef("");
  const enquiryHeading = useRef<HTMLHeadingElement>(null);

  const handlePrefill = useRef((focusParam: string | null, conceptParam: string | null) => {
    if (focusParam && focusOptions.includes(focusParam)) {
      setFocus(focusParam);
    }
    if (conceptParam) {
      const cleaned = conceptParam.trim().slice(0, 140);
      setSelectedConcept(cleaned);
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `I would like to enquire about "${cleaned}" and understand the next steps, scope and documentation available.`,
      );
    }
    setStatus((prev) => (prev === "done" ? "idle" : prev));
    if (typeof window !== "undefined" && window.location.hash === "#enquiry") {
      requestAnimationFrame(() => {
        document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
        enquiryHeading.current?.focus({ preventScroll: true });
      });
    }
  }).current;

  function focusEnquiry(nextFocus: string, serviceIndex?: number) {
    if (typeof serviceIndex === "number") {
      setActiveService(serviceIndex);
    }
    if (focusOptions.includes(nextFocus)) {
      setFocus(nextFocus);
    }
    if (status === "done") setStatus("idle");
    requestAnimationFrame(() => {
      window.location.hash = "enquiry";
      document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
      enquiryHeading.current?.focus({ preventScroll: true });
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    requestId.current ||= crypto.randomUUID();
    setStatus("sending");
    setNotice("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          consent: data.get("consent") === "on",
          id: requestId.current,
        }),
      });
      const result = (await response.json()) as {
        received?: boolean;
        emailSent?: boolean;
        error?: string;
      };
      if (!response.ok || !result.received) {
        throw new Error(result.error || "Your enquiry could not be saved. Please try again.");
      }
      setEmailSent(Boolean(result.emailSent));
      setStatus("done");
      form.reset();
      setFocus(defaultFocus);
      setMessage("");
      setSelectedConcept(null);
      requestId.current = "";
    } catch (error) {
      setNotice(
        error instanceof Error && !/fetch|json|token/i.test(error.message)
          ? error.message
          : "The connection was interrupted. Your form is still here. Please try again.",
      );
      setStatus("error");
    }
  }

  return (
    <main id="main">
      <Suspense fallback={null}>
        <EnquiryQuerySync onPrefill={handlePrefill} />
      </Suspense>

      <section className="hero" id="top" aria-labelledby="headline">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-intro">
            <div className="hero-kicker">
              <span /> {corporateIdentity.scope}
            </div>
            <h1 id="headline" className="hero-title-lockup">
              <span className="hero-title-main">YOUR VISION. OUR INFRASTRUCTURE.</span>
              <em className="hero-title-sub">Global Possibilities.</em>
            </h1>
            <p className="hero-subtitle">{corporateIdentity.positioning}</p>
            <p className="hero-copy">
              {cms?.["home.hero.copy"] ||
                `From our headquarters in Nairobi, ${corporateIdentity.legalName} gives founders, investors and organisations one clear platform to plan, launch, run and grow viable businesses.`}
            </p>
            <div className="hero-actions">
              <Link className="btn gold" href="/book">
                <Icon name="compass" />
                Book a consultation
              </Link>
              <AdvisoryFinder onSelectFocus={focusEnquiry} />
            </div>
          </div>

          <div className="portrait-stage company-stage">
            <div className="orbits" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <figure
              className="company-glass"
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const box = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--shine",
                  (((e.clientX - box.left) / box.width) * 100).toFixed(1) + "%",
                );
              }}
              onPointerLeave={(e) => e.currentTarget.style.removeProperty("--shine")}
            >
              <div className="company-photo-frame">
                <img
                  src="/assets/sgs-company-hero.jpg"
                  alt="Shisanya Global Solutions Limited over the Nairobi skyline"
                  width={1024}
                  height={537}
                  fetchPriority="high"
                />
              </div>
              <figcaption>
                <div>
                  <span>Shisanya Global Solutions</span>
                  <small>Nairobi, Kenya · Global Enterprise Platform</small>
                </div>
                <img
                  aria-hidden="true"
                  src="/assets/SGS-symbol.svg"
                  alt=""
                  width={44}
                  height={39}
                />
              </figcaption>
            </figure>
          </div>
        </div>

        <nav className="wrap cap-strip" aria-label="Explore SGS flagship pillars">
          <Link href="/advisory">
            <span className="dock-icon">
              <Icon name="Strategy" />
            </span>
            <span>SGS Advisory</span>
          </Link>
          <Link href="/venture-studio">
            <span className="dock-icon">
              <Icon name="studio" />
            </span>
            <span>Venture Studio</span>
          </Link>
          <Link href="/exchange">
            <span className="dock-icon">
              <Icon name="exchange" />
            </span>
            <span>Opportunity Exchange</span>
          </Link>
          <Link href="/operations">
            <span className="dock-icon">
              <Icon name="Operations" />
            </span>
            <span>Operations &amp; Digital</span>
          </Link>
        </nav>
      </section>

      <section className="ecosystem-band" id="ecosystem" aria-labelledby="ecosystem-heading">
        <div className="wrap section">
          <div className="ecosystem-head">
            <div>
              <p className="eyebrow">
                <i /> Corporate ecosystem
              </p>
              <h2 id="ecosystem-heading">
                Seven divisions. <em>One unified platform.</em>
              </h2>
            </div>
            <p className="ecosystem-lead">
              {corporateIdentity.overview} Instead of juggling separate consultants, agencies and
              operators, SGS connects strategy, operations, digital systems and ready-to-launch
              business blueprints in one place.
            </p>
          </div>

          <div className="purpose-grid" aria-label="Mission and vision">
            <article className="purpose-card">
              <p className="eyebrow">
                <i /> Mission
              </p>
              <p>{cms?.["home.mission"] || corporateIdentity.mission}</p>
            </article>
            <article className="purpose-card">
              <p className="eyebrow">
                <i /> Vision
              </p>
              <p>{cms?.["home.vision"] || corporateIdentity.vision}</p>
            </article>
          </div>

          <div className="lifecycle-bar" role="group" aria-label="Filter divisions by enterprise lifecycle stage">
            <span className="lifecycle-label">Explore by stage</span>
            <div className="filter-pills">
              {lifecycleLenses.map((lens) => {
                const active = lifecycle === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    className={active ? "filter-pill is-active" : "filter-pill"}
                    aria-pressed={active}
                    onClick={() => setLifecycle(lens.id)}
                  >
                    <span>{lens.label}</span>
                    <small>{lens.divisions.length}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="division-grid">
            {divisions
              .filter((division) => {
                if (lifecycle === "all") return true;
                const activeLens = lifecycleLenses.find((l) => l.id === lifecycle);
                return activeLens ? activeLens.divisions.includes(division.number) : true;
              })
              .map((division) => (
                <article
                  key={division.number}
                  className={division.featured ? "division-card is-featured" : "division-card"}
                >
                  <div className="division-top">
                    <span className="division-num">{division.number}</span>
                    <span className="division-role">{division.role}</span>
                  </div>
                  <h3>{division.name}</h3>
                  <p>{division.summary}</p>
                  <div className="division-action">
                    <Link href={division.href} className="text-link">
                      {division.cta}
                    </Link>
                  </div>
                </article>
              ))}
          </div>

          <div className="infra-strip" aria-label="SGS Corporate Infrastructure">
            <div className="infra-label">
              <Icon name="shield" />
              <span>SGS Corporate Infrastructure</span>
            </div>
            <ul className="infra-list">
              {sharedInfrastructure.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="surface-band surface-warm" id="services" aria-labelledby="services-heading">
        <div className="wrap section service-layout">
          <div className="section-intro">
            <p className="eyebrow">
              <i /> Advisory services
            </p>
            <h2 id="services-heading">
              Where we can <em>help.</em>
            </h2>
            <p>
              From an early business idea to an established operation, the right starting point
              depends on the decision in front of you.
            </p>
          </div>

          <div className="service-list">
            {services.map((s, i) => (
              <article key={s.title} className={activeService === i ? "service is-open" : "service"}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={activeService === i}
                    aria-controls={`detail-${i}`}
                    onClick={() => setActiveService(activeService === i ? null : i)}
                  >
                    {s.heading}
                    <span aria-hidden="true">{activeService === i ? "−" : "+"}</span>
                  </button>
                </h3>
                <div id={`detail-${i}`} hidden={activeService !== i} className="service-detail">
                  <p className="summary">{s.summary}</p>
                  <p>{s.detail}</p>
                  <p className="outcome">
                    <strong>What you can take forward</strong>
                    {s.output}
                  </p>
                  <a
                    className="text-link"
                    href="#enquiry"
                    onClick={() => {
                      setFocus(s.title);
                      if (status === "done") setStatus("idle");
                    }}
                  >
                    Discuss {s.title.toLowerCase()}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="approach">
        <div className="wrap section">
          <p className="eyebrow">
            <i /> Our approach
          </p>
          <div className="approach-lead">
            <h2>
              Diagnosis comes <em>first.</em>
            </h2>
            <p>
              Before recommending a service, we work with you to understand the situation, the
              constraints and the change that would matter most.
            </p>
          </div>
          <div className="step-grid">
            {approach.map(([title, description]) => (
              <article key={title}>
                <div className="step-rule" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="founder" className="surface-band surface-founder">
        <div className="wrap section founder-layout">
          <div className="founder-stage">
            <div className="orbits orbits-founder" aria-hidden="true">
              <i />
              <i />
            </div>
            <figure
              className="portrait-glass founder-portrait-glass"
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const box = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--shine",
                  (((e.clientX - box.left) / box.width) * 100).toFixed(1) + "%",
                );
              }}
              onPointerLeave={(e) => e.currentTarget.style.removeProperty("--shine")}
            >
              <img
                src="/assets/euralia-shisanya.webp"
                alt="Euralia Shisanya, founder of Shisanya Global Solutions Limited"
                width={958}
                height={962}
              />
              <figcaption>
                <div>
                  <span>Euralia Shisanya</span>
                  <small>Founder &amp; Managing Director</small>
                </div>
                <img
                  aria-hidden="true"
                  src="/assets/SGS-symbol.svg"
                  alt=""
                  width={44}
                  height={39}
                />
              </figcaption>
            </figure>
          </div>
          <div className="founder-copy">
            <p className="eyebrow">
              <i /> Leadership
            </p>
            <h2>
              Meet the <em>Team.</em>
            </h2>
            <h3 className="founder-name">Euralia Shisanya</h3>
            <p className="founder-role">Founder &amp; Managing Director</p>
            <div className="founder-location-pill">
              <Icon name="pin" />
              <span>Nairobi, Kenya</span>
            </div>
            <p>
              {cms?.["home.team.bio1"] ||
                "Euralia founded Shisanya Global Solutions Limited to help turn promising ideas into working, well-run businesses. From Nairobi, she leads a practical team serving East African, Pan-African, African diaspora, Caribbean and global clients."}
            </p>
            <p>
              {cms?.["home.team.bio2"] ||
                "Every engagement starts with what is really happening on the ground. For a new founder, that means turning an idea into a structured launch plan. For an established team, it means fixing bottlenecks and putting reliable systems in place."}
            </p>
            <Link href="/book" className="text-link">
              Book a consultation with SGS
            </Link>
          </div>
        </div>
      </section>

      <section id="enquiry" className="enquiry">
        <div className="wrap section enquiry-layout">
          <div>
            <p className="eyebrow">
              <i /> Get in touch
            </p>
            <h2 ref={enquiryHeading} tabIndex={-1}>
              Tell us about <em>your business.</em>
            </h2>
            <p>
              Whether you want to review a business blueprint, request Opportunity Exchange access
              or work through a key business decision, tell us a little about your goals and we will
              follow up directly.
            </p>
            <div className="enquiry-location">
              <Icon name="pin" /> Nairobi, Kenya · East Africa, Pan-Africa, African Diaspora, Caribbean &amp; Global
            </div>
            <div className="enquiry-book-link">
              <Link href="/book" className="text-link text-link-gold">
                Prefer a scheduled call? Book a consultation slot
              </Link>
            </div>
          </div>

          <div className="form-panel">
            {status === "done" ? (
              <div role="status" className="thanks">
                <Icon name="check" />
                <h3>Enquiry received.</h3>
                <p>
                  {emailSent
                    ? "Your message is with SGS and a confirmation copy has been sent to your email address."
                    : "Your message is with SGS. The team can follow up using the email address you provided."}
                </p>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => setStatus("idle")}
                >
                  Write another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit}>
                {selectedConcept && (
                  <div className="prefill-banner" role="status">
                    <div>
                      <small>Selected topic</small>
                      <strong>{selectedConcept}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedConcept(null);
                        setMessage("");
                      }}
                      aria-label="Clear selected topic"
                    >
                      Clear
                    </button>
                  </div>
                )}
                <div className="field-pair">
                  <label>
                    Your name
                    <input required autoComplete="name" name="name" maxLength={100} />
                  </label>
                  <label>
                    Email address
                    <input required type="email" autoComplete="email" name="email" maxLength={254} />
                  </label>
                </div>
                <label>
                  Organisation <span className="optional">(optional)</span>
                  <input name="organisation" autoComplete="organization" maxLength={130} />
                </label>
                <label>
                  Area of interest
                  <select
                    name="focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                  >
                    {focusOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  What would you like help with?
                  <textarea
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    minLength={10}
                    maxLength={1800}
                    rows={4}
                    required
                  />
                </label>
                <label className="trap" aria-hidden="true">
                  Website
                  <input tabIndex={-1} autoComplete="off" name="website" />
                </label>
                <label className="consent">
                  <input type="checkbox" required name="consent" />
                  <span>
                    I agree that SGS may use these details to respond to my enquiry under our{" "}
                    <Link href="/privacy" className="inline-legal-link-dark">
                      Privacy &amp; Data-Handling Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="/terms" className="inline-legal-link-dark">
                      Terms of Use
                    </Link>
                    . I may request access or deletion at any time.
                  </span>
                </label>
                {notice && (
                  <p role="alert" className="error">
                    {notice}
                  </p>
                )}
                <button type="submit" disabled={status === "sending"} className="btn gold">
                  {status === "sending" ? "Sending…" : "Send enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
