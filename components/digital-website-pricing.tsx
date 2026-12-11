"use client";

import Link from "next/link";
import { Icon } from "./icons";

export const WEBSITE_ASSESSMENT_URL = "https://forms.gle/57PReXah4J8DrmHM8";

interface WebsitePricingTier {
  number: string;
  name: string;
  kesRange: string;
  usdRange: string;
  audience: string;
  summary: string;
  deliverables: readonly string[];
  featured?: boolean;
  badge?: string;
}

const websitePricingTiers: readonly WebsitePricingTier[] = [
  {
    number: "01",
    name: "Personal Portfolio",
    kesRange: "KES 30,000–45,000",
    usdRange: "Approximately USD 231–346",
    audience: "Executives, founders & independent consultants",
    summary:
      "A refined executive presence engineered to present your credentials, advisory profile and direct contact pathway with authority.",
    deliverables: [
      "Bespoke single-page or compact multi-section executive profile",
      "Responsive desktop, tablet and mobile layout",
      "Core on-page SEO metadata and fast static delivery",
      "Direct enquiry routing and launch handover summary",
    ],
  },
  {
    number: "02",
    name: "Small Business",
    kesRange: "KES 46,000–75,000",
    usdRange: "Approximately USD 354–577",
    audience: "Growing SMEs, practices & service firms",
    summary:
      "A structured corporate website built to clarify your services, establish institutional credibility and convert visitors into qualified leads.",
    featured: true,
    badge: "Most selected",
    deliverables: [
      "Structured multi-page corporate website (typically 4–6 pages)",
      "Service architecture, enquiry capture and consultation links",
      "Technical SEO foundation, OpenGraph and sitemap setup",
      "Accessibility, contrast and mobile performance verification",
    ],
  },
  {
    number: "03",
    name: "Medium Business",
    kesRange: "KES 76,000–100,000",
    usdRange: "Approximately USD 585–769",
    audience: "Established companies & multi-service firms",
    summary:
      "An expanded commercial web platform supporting multiple service lines, structured content updates and disciplined lead intake.",
    deliverables: [
      "Multi-service or multi-division website architecture",
      "Editable content sections and structured lead intake workflows",
      "Conversion-focused service pages and governance documentation",
      "Analytics readiness and guided team handover briefing",
    ],
  },
  {
    number: "04",
    name: "Large Business",
    kesRange: "KES 101,000+",
    usdRange: "Approximately USD 777+",
    audience: "Corporates, institutions & multi-market enterprises",
    summary:
      "A bespoke corporate web platform scoped around complex organizational structures, multi-region positioning and institutional governance.",
    deliverables: [
      "Bespoke multi-division or institutional web architecture",
      "Structured resource libraries, gated document flows and integrations",
      "Hardened HTTP security headers, accessibility and performance QA",
      "Dedicated technical scoping roadmap and phased delivery milestones",
    ],
  },
];

const pricingCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "SGS Digital Website Development Pricing",
  url: "https://sgsglobal.vercel.app/digital#website-pricing",
  itemListElement: [
    {
      "@type": "Offer",
      name: "Personal Portfolio Website",
      priceCurrency: "KES",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 30000,
        maxPrice: 45000,
        priceCurrency: "KES",
      },
    },
    {
      "@type": "Offer",
      name: "Small Business Website",
      priceCurrency: "KES",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 46000,
        maxPrice: 75000,
        priceCurrency: "KES",
      },
    },
    {
      "@type": "Offer",
      name: "Medium Business Website",
      priceCurrency: "KES",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 76000,
        maxPrice: 100000,
        priceCurrency: "KES",
      },
    },
    {
      "@type": "Offer",
      name: "Large Business Website",
      priceCurrency: "KES",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 101000,
        priceCurrency: "KES",
      },
    },
  ],
};

function trackAssessmentClick(source: string) {
  if (typeof window === "undefined") return;
  const win = window as Window & {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  };
  try {
    if (typeof win.gtag === "function") {
      win.gtag("event", "website_assessment_click", {
        event_category: "sgs_digital",
        event_label: source,
      });
    } else if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({
        event: "website_assessment_click",
        event_category: "sgs_digital",
        event_label: source,
      });
    }
  } catch {
    // Analytics tracking is strictly optional and never blocks navigation
  }
}

export function DigitalWebsitePricing() {
  return (
    <section
      className="pricing-band"
      id="website-pricing"
      aria-labelledby="website-pricing-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingCatalogSchema) }}
      />

      <div className="wrap section">
        <div className="section-head-split">
          <div>
            <p className="eyebrow">
              <i /> Website development pricing
            </p>
            <h2 id="website-pricing-heading">
              Transparent investment <em>ranges.</em>
            </h2>
          </div>
          <p className="section-lead">
            Every SGS Digital website is engineered for speed, clarity and measurable enquiries.
            Pricing is denominated in <strong>Kenya Shillings (KES)</strong>, with indicative USD
            equivalents calculated at KES 130 per USD to support regional, diaspora and
            international clients.
          </p>
        </div>

        <div className="web-pricing-grid" role="list" aria-label="Website development tiers">
          {websitePricingTiers.map((tier) => (
            <article
              key={tier.name}
              role="listitem"
              className={
                tier.featured ? "web-pricing-card is-featured" : "web-pricing-card"
              }
            >
              <div className="web-pricing-top">
                <span className="card-num">{tier.number}</span>
                {tier.badge ? (
                  <span className="web-pricing-badge">{tier.badge}</span>
                ) : (
                  <span className="web-pricing-currency">KES Base</span>
                )}
              </div>

              <h3>{tier.name}</h3>
              <p className="web-pricing-audience">{tier.audience}</p>

              <div className="web-pricing-figure">
                <strong className="web-pricing-kes">{tier.kesRange}</strong>
                <span className="web-pricing-usd">{tier.usdRange}</span>
              </div>

              <p className="web-pricing-summary">{tier.summary}</p>

              <ul className="web-pricing-list">
                {tier.deliverables.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="web-pricing-card-foot">
                <a
                  href={WEBSITE_ASSESSMENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                  onClick={() => trackAssessmentClick(`tier_${tier.number}`)}
                >
                  Scope {tier.name.toLowerCase()}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div
          className="pricing-cta-panel"
          aria-labelledby="website-assessment-heading"
        >
          <div className="pricing-cta-copy">
            <p className="eyebrow eyebrow-gold">
              <i /> Website Discovery &amp; Digital Strategy Assessment
            </p>
            <h3 id="website-assessment-heading">Start your website project.</h3>
            <p>
              Complete our Website Discovery &amp; Digital Strategy Assessment to receive a
              tailored development recommendation aligned with your business needs.
            </p>
            <p className="pricing-cta-meta">
              <Icon name="compass" />
              <span>10–15 minutes. No technical knowledge required.</span>
            </p>
          </div>

          <div className="pricing-cta-actions">
            <a
              href={WEBSITE_ASSESSMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn gold"
              onClick={() => trackAssessmentClick("primary_cta")}
            >
              Start your website project
              <Icon name="arrow" />
            </a>
            <Link
              href="/book?division=03+SGS+Digital"
              className="text-link text-link-gold"
            >
              Prefer a live scoping call? Book with SGS Digital
            </Link>
          </div>
        </div>

        <div className="pricing-disclaimer" role="note">
          <Icon name="info" />
          <div>
            <strong>Commercial conditions &amp; scope notice</strong>
            <p>
              All website engagements are quoted in <strong>KES</strong>; final investment is
              determined by confirmed project scope, content readiness and technical requirements
              agreed in a written proposal. Indicative USD equivalents are calculated using a
              reference exchange rate of KES 130 per USD and are subject to exchange-rate
              fluctuations. Unless explicitly contracted separately, published ranges exclude
              domain registration, web hosting, ongoing maintenance, unlimited revisions, custom
              software development, applicable taxes and third-party subscriptions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
