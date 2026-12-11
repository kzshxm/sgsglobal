import Link from "next/link";
import type { ReactNode } from "react";
import type { DivisionDetail } from "../lib/divisions-detail";
import { Icon } from "./icons";

export function DivisionPageView({
  division,
  introOverride,
  heroSecondaryAction,
  afterCapabilities,
}: {
  division: DivisionDetail;
  introOverride?: string;
  heroSecondaryAction?: { label: string; href: string };
  afterCapabilities?: ReactNode;
}) {
  const introCopy = introOverride?.trim() || division.intro;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${division.name} — Shisanya Global Solutions Limited`,
    serviceType: division.name,
    description: division.seoDescription,
    url: `https://sgsglobal.vercel.app/${division.slug}`,
    provider: {
      "@type": "Organization",
      name: "Shisanya Global Solutions Limited",
      url: "https://sgsglobal.vercel.app",
    },
    areaServed: ["East Africa", "Pan-Africa", "African Diaspora", "Caribbean", "Global"],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Division Hero */}
      <section className="hero sub-hero" aria-labelledby="division-headline">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap sub-hero-grid">
          <div className="sub-hero-intro">
            <div className="hero-kicker">
              <span /> {division.kicker}
            </div>
            <h1 id="division-headline">
              {division.headline}
              <br />
              <em>{division.headlineAccent}</em>
            </h1>
            <p className="hero-copy">{introCopy}</p>
            <div className="hero-actions">
              <Link
                className="btn gold"
                href={`/book?division=${encodeURIComponent(`${division.number} ${division.name}`)}`}
              >
                <Icon name="compass" />
                Book a consultation
              </Link>
              {heroSecondaryAction && (
                <a className="btn ghost" href={heroSecondaryAction.href}>
                  {heroSecondaryAction.label}
                </a>
              )}
              <Link
                className="btn ghost"
                href={`/?focus=${encodeURIComponent(division.focusOption)}&concept=${encodeURIComponent(division.name)}#enquiry`}
              >
                Send an enquiry
              </Link>
            </div>
          </div>

          <aside className="studio-hero-card" aria-label={`${division.name} summary`}>
            <div className="orbits orbits-subtle" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="glass-summary">
              <p className="eyebrow eyebrow-gold">
                <i /> Division {division.number} overview
              </p>
              <dl className="summary-metrics">
                {division.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/#ecosystem" className="text-link text-link-gold">
                View all 7 SGS divisions
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="surface-band surface-warm" id="capabilities" aria-labelledby="capabilities-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Core capabilities
              </p>
              <h2 id="capabilities-heading">
                How {division.name} <em>delivers.</em>
              </h2>
            </div>
            <p className="section-lead">
              Every engagement is scoped around clear deliverables, measurable progress and
              seamless coordination across the wider SGS ecosystem.
            </p>
          </div>

          <div className="blueprint-grid">
            {division.capabilities.map((cap) => (
              <article key={cap.number} className="pathway-card">
                <span className="card-num">{cap.number}</span>
                <h3>{cap.title}</h3>
                <p className="pathway-situation">{cap.summary}</p>
                <div className="pathway-solution">
                  <strong>Typical deliverable</strong>
                  <p>{cap.deliverable}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {afterCapabilities}

      {/* Who It Serves & Governance */}
      <section className="approach" id="clients" aria-labelledby="clients-heading">
        <div className="wrap section capital-layout">
          <div>
            <p className="eyebrow">
              <i /> Who this serves
            </p>
            <h2 id="clients-heading">
              Built for decisive <em>owners and teams.</em>
            </h2>
            <p className="section-lead">
              {division.name} supports clients across East Africa, Pan-Africa, the African diaspora,
              the Caribbean and global markets at key commercial inflection points:
            </p>
            <ul className="check-list">
              {division.idealClients.map((client) => (
                <li key={client}>
                  <Icon name="check" />
                  <span>{client}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="regulatory-card" aria-label="Engagement rhythm">
            <p className="eyebrow">
              <i /> {division.governanceNote ? division.governanceNote.eyebrow : "How we work"}
            </p>
            <h3>
              {division.governanceNote
                ? division.governanceNote.title
                : "Structured cadence from diagnosis to delivery"}
            </h3>
            {division.governanceNote ? (
              <p>{division.governanceNote.body}</p>
            ) : (
              <ol className="division-steps">
                {division.engagementSteps.map((s) => (
                  <li key={s.step}>
                    <strong>
                      {s.step} · {s.title}
                    </strong>
                    <p>{s.detail}</p>
                  </li>
                ))}
              </ol>
            )}
            <div className="division-related">
              {division.relatedLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Engagement Steps when governance note occupied aside */}
      {division.governanceNote && (
        <section className="surface-band surface-warm" aria-labelledby="steps-heading">
          <div className="wrap section">
            <p className="eyebrow">
              <i /> Engagement cadence
            </p>
            <h2 id="steps-heading">
              How {division.name} <em>engages.</em>
            </h2>
            <div className="step-grid">
              {division.engagementSteps.map((s) => (
                <article key={s.step}>
                  <div className="step-rule" />
                  <h3>
                    {s.step} · {s.title}
                  </h3>
                  <p>{s.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="enquiry exchange-cta" aria-labelledby="division-cta-heading">
        <div className="wrap section exchange-cta-inner">
          <div>
            <p className="eyebrow">
              <i /> Next step
            </p>
            <h2 id="division-cta-heading">
              Discuss your mandate with <em>{division.name}.</em>
            </h2>
            <p>
              Book a structured consultation directly or send a brief overview of your objectives
              for a tailored initial response.
            </p>
          </div>
          <div className="hero-actions">
            <Link
              href={`/book?division=${encodeURIComponent(`${division.number} ${division.name}`)}`}
              className="btn gold"
            >
              Book a consultation
            </Link>
            <Link
              href={`/?focus=${encodeURIComponent(division.focusOption)}&concept=${encodeURIComponent(division.name)}#enquiry`}
              className="btn ghost"
            >
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
