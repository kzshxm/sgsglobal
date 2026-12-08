import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../../../components/icons";
import {
  blueprintComponents,
  clientPathways,
  commercializationModels,
  intelligenceLenses,
  investorReadinessContexts,
  ipChainSteps,
  ipInstitutions,
  ipProtectionMatrix,
  pricingTiers,
  viabilityFactors,
} from "../../../lib/venture-studio";

export const metadata: Metadata = {
  title: "SGS Venture Studio · Enterprise Blueprints & IP Licensing",
  description:
    "Research-backed SGS Enterprise Blueprints, investor readiness packages and practical IP licensing across East Africa, Pan-Africa, the African Diaspora, the Caribbean and global markets.",
  alternates: { canonical: "/venture-studio" },
};

const ventureStudioSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SGS Venture Studio — Shisanya Global Solutions Limited",
  serviceType: "Enterprise Blueprint Development & IP Commercialization",
  description:
    "Research-backed enterprise blueprints, feasibility packages, investor pitch materials and licensing pathways.",
  url: "https://sgsglobal.vercel.app/venture-studio",
  provider: {
    "@type": "Organization",
    name: "Shisanya Global Solutions Limited",
    url: "https://sgsglobal.vercel.app",
  },
  areaServed: ["East Africa", "Pan-Africa", "African Diaspora", "Caribbean", "Global"],
};

export default function VentureStudioPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ventureStudioSchema) }}
      />
      {/* Hero */}
      <section className="hero sub-hero" aria-labelledby="studio-headline">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap sub-hero-grid">
          <div className="sub-hero-intro">
            <div className="hero-kicker">
              <span /> Division 05 <i /> Enterprise Blueprints &amp; IP Licensing
            </div>
            <h1 id="studio-headline">
              SGS Venture Studio.
              <br />
              <em>Research. Validate. Protect. Launch.</em>
            </h1>
            <p className="hero-copy">
              We turn promising market opportunities into clear, research-backed business
              blueprints—complete with startup budgets, operating workflows, compliance steps and
              licensing terms ready for launch.
            </p>
            <div className="hero-actions">
              <a
                className="btn gold"
                href="/assets/SGS-Sample-Enterprise-Blueprint.pdf"
                download="SGS-Sample-Enterprise-Blueprint.pdf"
              >
                <Icon name="studio" />
                Download sample blueprint (PDF)
              </a>
              <Link
                className="btn ghost"
                href="/book?division=05+SGS+Venture+Studio"
              >
                Book a blueprint review
              </Link>
            </div>
          </div>

          <aside className="studio-hero-card" aria-label="Venture Studio overview">
            <div className="orbits orbits-subtle" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="glass-summary">
              <p className="eyebrow eyebrow-gold">
                <i /> End-to-end commercial assets
              </p>
              <dl className="summary-metrics">
                <div>
                  <dt>Standardized blueprint</dt>
                  <dd>10 structured components</dd>
                </div>
                <div>
                  <dt>Commercial pathways</dt>
                  <dd>7 licensing &amp; execution models</dd>
                </div>
                <div>
                  <dt>IP governance</dt>
                  <dd>7-step chain of ownership</dd>
                </div>
                <div>
                  <dt>Opportunity screening</dt>
                  <dd>6 intelligence lenses · 8-factor index</dd>
                </div>
              </dl>
              <a href="#sample-blueprint" className="text-link text-link-gold">
                Preview the free sample blueprint
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="surface-band surface-warm" id="who-we-serve" aria-labelledby="serve-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Who we serve
              </p>
              <h2 id="serve-heading">
                Five clear routes to <em>launching a venture.</em>
              </h2>
            </div>
            <p className="section-lead">
              Whether you have capital ready to deploy, an early business idea or an existing
              company expanding into a new market, we give you a practical path from concept to
              launch.
            </p>
          </div>

          <div className="pathway-grid">
            {clientPathways.map((item) => (
              <article key={item.number} className="pathway-card">
                <span className="card-num">{item.number}</span>
                <h3>{item.profile}</h3>
                <p className="pathway-situation">{item.situation}</p>
                <div className="pathway-solution">
                  <strong>SGS solution</strong>
                  <p>{item.solution}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SGS Enterprise Blueprint */}
      <section className="approach" id="blueprint" aria-labelledby="blueprint-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Proprietary business development package
              </p>
              <h2 id="blueprint-heading">
                The SGS Enterprise <em>Blueprint.</em>
              </h2>
            </div>
            <p className="section-lead">
              Ideas are common; launch-ready plans are rare. Every Venture Studio blueprint covers
              ten practical components so founders and investors know what to build, what it costs
              and how to start.
            </p>
          </div>

          <div className="blueprint-grid">
            {blueprintComponents.map((part) => (
              <article key={part.number} className="blueprint-card">
                <span className="card-num">{part.number}</span>
                <h3>{part.title}</h3>
                <p>{part.description}</p>
              </article>
            ))}
          </div>

          <div className="sample-blueprint-showcase" id="sample-blueprint">
            <div className="sample-blueprint-copy">
              <p className="eyebrow eyebrow-gold">
                <i /> Free product demonstration · 4-page PDF
              </p>
              <h3>See a real SGS Enterprise Blueprint before you buy.</h3>
              <p>
                Download our redacted public sample for{" "}
                <strong>AI-Powered Property Management (East Africa Edition)</strong>. Inspect the
                exact 10-part table of contents, customer segment analysis, illustrative startup
                capital schedule, Kenyan compliance checklist and 30/60/90-day rollout plan.
              </p>
              <ul className="sample-highlights">
                <li>4-page branded executive PDF (178 KB)</li>
                <li>Shows what is validated vs. what requires NDA access</li>
                <li>Zero registration required to inspect the sample</li>
              </ul>
              <div className="hero-actions">
                <a
                  href="/assets/SGS-Sample-Enterprise-Blueprint.pdf"
                  download="SGS-Sample-Enterprise-Blueprint.pdf"
                  className="btn gold"
                >
                  Download Sample Blueprint (PDF)
                </a>
                <a
                  href="/assets/SGS-Sample-Enterprise-Blueprint.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn ghost"
                >
                  Open PDF in new tab
                </a>
              </div>
            </div>
            <div className="sample-blueprint-preview" aria-label="Sample blueprint pages included">
              <span className="sample-doc-tag">Sample Edition · Public Preview</span>
              <h4>Inside the 4-Page Sample</h4>
              <ol>
                <li>
                  <strong>Page 1 · Cover &amp; 10-Part Index</strong>
                  <span>Full deliverables checklist comparing public preview vs. NDA package</span>
                </li>
                <li>
                  <strong>Page 2 · Market &amp; Digital Stack</strong>
                  <span>Diaspora &amp; urban landlord segments plus M-Pesa/AI workflow overview</span>
                </li>
                <li>
                  <strong>Page 3 · Startup Capital &amp; Compliance</strong>
                  <span>Lean vs. full-stack budget table (KSh 500K–1.5M) &amp; Kenyan checklist</span>
                </li>
                <li>
                  <strong>Page 4 · 30/60/90-Day Rollout &amp; Licensing</strong>
                  <span>Pilot launch milestones, validation disclosures &amp; licensing options</span>
                </li>
              </ol>
            </div>
          </div>

          <div className="disclosure-callout" role="note">
            <Icon name="info" />
            <div>
              <strong>Transparent validation disclosure</strong>
              <p>
                Every SGS Enterprise Blueprint clearly separates what has been checked against
                market evidence, what remains an estimate, and what extra research, permits or
                startup capital are needed before launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commercialization & Licensing Models */}
      <section className="surface-band surface-warm" id="commercialization" aria-labelledby="models-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Commercialization &amp; licensing
              </p>
              <h2 id="models-heading">
                Seven pathways to <em>license, launch or scale.</em>
              </h2>
            </div>
            <p className="section-lead">
              Commercial rights are structured to match the buyer’s goals and geographic scope—from
              localized multi-market licensing to turnkey implementation and managed operations. Any
              franchise-style expansion undergoes dedicated legal and commercial review.
            </p>
          </div>

          <div className="model-grid">
            {commercializationModels.map((model) => (
              <article key={model.number} className="model-card">
                <div className="model-top">
                  <span className="card-num">{model.number}</span>
                  <span className="model-tag">{model.structure}</span>
                </div>
                <h3>{model.title}</h3>
                <p>{model.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Intellectual Property Protection Framework */}
      <section className="approach" id="ip-framework" aria-labelledby="ip-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Intellectual property governance
              </p>
              <h2 id="ip-heading">
                Layered protection &amp; <em>chain of ownership.</em>
              </h2>
            </div>
            <p className="section-lead">
              A trademark protects a brand identifier, while copyright protects the original
              expression of an idea—neither automatically confers exclusive ownership over an
              underlying business idea, and Kenya’s Industrial Property Act excludes ordinary
              business methods from patent protection. SGS therefore pairs formal IP filings with
              clear provenance, written assignments, confidentiality agreements and tailored
              licensing contracts.
            </p>
          </div>

          <div className="subsection">
            <h3 className="subsection-title">SGS intellectual property chain of ownership</h3>
            <ol className="chain-grid">
              {ipChainSteps.map((item) => (
                <li key={item.step} className="chain-step">
                  <span className="chain-badge">{item.step}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="subsection ip-split">
            <div>
              <h3 className="subsection-title">Asset-to-protection framework</h3>
              <p className="subsection-note">
                Copyright in Kenya arises automatically upon creation and fixation of an eligible
                original work, with voluntary registration providing evidentiary support. Protection
                is layered across each commercial asset class:
              </p>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Intellectual asset</th>
                      <th scope="col">Protection mechanism</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ipProtectionMatrix.map((row) => (
                      <tr key={row.asset}>
                        <th scope="row">{row.asset}</th>
                        <td>{row.mechanism}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="subsection-title">Institutional &amp; treaty alignment</h3>
              <p className="subsection-note">
                SGS aligns intellectual property filings, registrations and cross-border clearance
                with Kenyan, regional and international frameworks:
              </p>
              <div className="institution-list">
                {ipInstitutions.map((inst) => (
                  <a
                    key={inst.acronym}
                    href={inst.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="institution-card"
                  >
                    <div className="institution-head">
                      <span className="inst-code">{inst.acronym}</span>
                      <strong>{inst.name}</strong>
                    </div>
                    <p>{inst.role}</p>
                  </a>
                ))}
              </div>
              <p className="legal-footnote">
                Trademark registration in Kenya is territorial and does not automatically confer
                worldwide protection. SGS evaluates jurisdiction-specific filings alongside
                documented provenance, prior-rights clearance and contractual safeguards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunity Intelligence & Viability Screening */}
      <section className="enquiry intelligence-band" id="intelligence" aria-labelledby="intel-heading">
        <div className="wrap section">
          <div className="section-head-split section-head-dark">
            <div>
              <p className="eyebrow">
                <i /> Opportunity intelligence
              </p>
              <h2 id="intel-heading">
                Six intelligence lenses &amp; <em>viability screening.</em>
              </h2>
            </div>
            <p className="section-lead">
              Rather than developing concepts speculatively, SGS evaluates commercial gaps through
              six structured research lenses before applying human review, risk assessment and
              preliminary viability scoring.
            </p>
          </div>

          <div className="intel-layout">
            <div className="lens-column">
              <div className="lens-grid">
                {intelligenceLenses.map((lens) => (
                  <article key={lens.title} className="lens-card">
                    <h3>{lens.title}</h3>
                    <p>{lens.description}</p>
                  </article>
                ))}
              </div>
              <div className="pipeline-strip" aria-label="Opportunity pipeline">
                <div>
                  <span>01 · Discovery</span>
                  <strong>6 Intelligence Lenses</strong>
                </div>
                <Icon name="arrow" />
                <div>
                  <span>02 · Screening</span>
                  <strong>Research · Validation · Human Review</strong>
                </div>
                <Icon name="arrow" />
                <div>
                  <span>03 · Packaging</span>
                  <strong>Blueprint → IP Protection → Commercialization</strong>
                </div>
              </div>
            </div>

            <aside className="viability-panel" aria-labelledby="viability-heading">
              <div className="viability-head">
                <div>
                  <p className="eyebrow">SGS Venture Viability Index</p>
                  <h3 id="viability-heading">Illustrative internal screening</h3>
                </div>
                <div className="viability-score">
                  <strong>74.5</strong>
                  <span>/ 100</span>
                </div>
              </div>
              <p className="viability-status">
                Sample classification: Conditional — further research required
              </p>

              <ul className="viability-bars">
                {viabilityFactors.map((factor) => (
                  <li key={factor.label}>
                    <div className="factor-row">
                      <span>
                        {factor.label} <small>({factor.weight}%)</small>
                      </span>
                      <strong>{factor.score}/10</strong>
                    </div>
                    <div className="factor-track" aria-hidden="true">
                      <span style={{ width: `${factor.score * 10}%` }} />
                    </div>
                  </li>
                ))}
              </ul>

              <p className="viability-disclaimer">
                Internal preliminary prioritization framework only — not an investment rating,
                financial recommendation or substitute for independent commercial due diligence.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Investor Pitch & Capital Readiness */}
      <section className="surface-band surface-warm" id="capital-readiness" aria-labelledby="capital-heading">
        <div className="wrap section capital-layout">
          <div>
            <p className="eyebrow">
              <i /> Investor pitch &amp; capital readiness
            </p>
            <h2 id="capital-heading">
              Structured presentations built on <em>clarity and discipline.</em>
            </h2>
            <p className="section-lead">
              SGS prepares decision-grade commercial narratives, financial architectures and
              investor pitch materials across six primary business contexts:
            </p>
            <ul className="check-list">
              {investorReadinessContexts.map((ctx) => (
                <li key={ctx}>
                  <Icon name="check" />
                  <span>{ctx}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="regulatory-card" aria-label="Regulatory clarity">
            <p className="eyebrow">
              <i /> Regulatory clarity
            </p>
            <h3>Commercial structuring, distinct from regulated securities intermediation</h3>
            <p>
              Developing an enterprise blueprint or preparing an investor presentation is distinct
              from soliciting securities investments, managing investor funds or acting as a
              licensed investment intermediary—activities that may require authorization from
              Kenya’s Capital Markets Authority (CMA) or equivalent regulators in other
              jurisdictions.
            </p>
            <p>
              SGS focuses on commercial research, business structuring, intellectual property
              packaging and operational execution, partnering with appropriately licensed
              institutions whenever regulated investment activities arise.
            </p>
            <p className="regulatory-standard">
              Every investor document prepared by SGS explicitly identifies core assumptions,
              material risks, potential conflicts of interest and whether financial figures reflect
              verified evidence or illustrative estimates.
            </p>
          </aside>
        </div>
      </section>

      {/* Indicative Pricing & Engagement Tiers */}
      <section className="approach" id="pricing" aria-labelledby="pricing-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Indicative pricing &amp; engagement tiers
              </p>
              <h2 id="pricing-heading">
                Introductory ranges across <em>studio deliverables.</em>
              </h2>
            </div>
            <p className="section-lead">
              Scope is tailored to research depth, complexity, territory and execution support.
              Select any tier below to discuss requirements with the SGS team.
            </p>
          </div>

          <div className="table-wrap pricing-table-wrap">
            <table className="data-table pricing-table">
              <thead>
                <tr>
                  <th scope="col">Engagement / deliverable</th>
                  <th scope="col">Indicative range (KES)</th>
                  <th scope="col">Approx. USD*</th>
                  <th scope="col" className="col-action">
                    Next step
                  </th>
                </tr>
              </thead>
              <tbody>
                {pricingTiers.map((tier) => (
                  <tr key={tier.product}>
                    <th scope="row">{tier.product}</th>
                    <td>{tier.kes}</td>
                    <td>{tier.usd}</td>
                    <td className="col-action">
                      <Link
                        href={`/?focus=${encodeURIComponent(tier.focus)}&concept=${encodeURIComponent(tier.product)}#enquiry`}
                        className="text-link"
                      >
                        Enquire
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pricing-footnote">
            *Suggested introductory ranges, not established market valuations. Illustrative USD
            equivalents calculated at KSh 130/USD. Figures exclude applicable VAT, statutory
            registration charges, business startup capital and third-party specialist expenses.
          </p>

          <div className="section-cta-bar">
            <div>
              <h3>Ready to commission a blueprint or explore licensing?</h3>
              <p>
                Share your target industry, capital horizon or existing concept for a structured
                initial review.
              </p>
            </div>
            <div className="hero-actions">
              <Link
                href="/book?division=05+SGS+Venture+Studio"
                className="btn gold"
              >
                Book a Venture Studio consultation
              </Link>
              <Link href="/exchange" className="btn-outline">
                Browse Opportunity Exchange
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
