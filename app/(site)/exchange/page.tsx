import type { Metadata } from "next";
import Link from "next/link";
import { ExchangeMarketplace } from "../../../components/exchange-marketplace";
import { Icon } from "../../../components/icons";
import { marketplaceAccessLevels, maturityStages } from "../../../lib/exchange";
import { getPublishedMarketplaceListings } from "../../../lib/marketplace-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "SGS Opportunity Exchange · Curated Enterprise Concepts & Blueprints",
  description:
    "Explore the SGS Opportunity Exchange featuring structured business blueprints across technology, services, agriculture, hospitality and energy with verified NDA access.",
  alternates: { canonical: "/exchange" },
};

const exchangeSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SGS Opportunity Exchange — Shisanya Global Solutions Limited",
  serviceType: "Curated Business Opportunity & Blueprint Marketplace",
  description:
    "A curated marketplace connecting verified buyers and operators with structured enterprise blueprints under confidentiality protections.",
  url: "https://sgsglobal.vercel.app/exchange",
  provider: {
    "@type": "Organization",
    name: "Shisanya Global Solutions Limited",
    url: "https://sgsglobal.vercel.app",
  },
  areaServed: ["East Africa", "Pan-Africa", "African Diaspora", "Caribbean", "Global"],
};

export default async function ExchangePage() {
  const listings = await getPublishedMarketplaceListings();
  const hasPrototypeListings = listings.some((item) => item.isPrototype);
  const checkoutUrl = process.env.NEXT_PUBLIC_PAYMENT_CHECKOUT_URL?.trim() || undefined;

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(exchangeSchema) }}
      />
      {/* Hero */}
      <section className="hero sub-hero exchange-hero" aria-labelledby="exchange-headline">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap sub-hero-grid">
          <div className="sub-hero-intro">
            <div className="hero-kicker">
              <span /> Division 04 <i /> SGS Exchange Ecosystem
            </div>
            <h1 id="exchange-headline">
              SGS Opportunity Exchange.
              <br />
              <em>Discover your next enterprise.</em>
            </h1>
            <p className="hero-copy">
              Browse structured business concepts across East Africa, Pan-Africa, the African
              diaspora, the Caribbean and global markets. Public listings show key commercial
              details upfront, while full research and financial models stay protected under NDA.
            </p>
            <div className="hero-actions">
              <Link href="/book?division=04+SGS+Exchange" className="btn gold">
                Book a buyer briefing
              </Link>
              <a
                href="/assets/SGS-Sample-Enterprise-Blueprint.pdf"
                download="SGS-Sample-Enterprise-Blueprint.pdf"
                className="btn ghost"
              >
                Download sample blueprint (PDF)
              </a>
            </div>
            {hasPrototypeListings && (
              <div className="prototype-notice" role="note">
                <Icon name="info" />
                <p>
                  <strong>Marketplace preview &amp; buyer verification:</strong> Listings marked as
                  illustrative prototypes demonstrate the SGS Opportunity Exchange format and are
                  not live investment offerings. Use any concept card below to request verified NDA
                  access or commission a blueprint.
                </p>
              </div>
            )}
          </div>

          <aside className="studio-hero-card" aria-label="Exchange highlights">
            <div className="orbits orbits-subtle" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="glass-summary">
              <p className="eyebrow eyebrow-gold">
                <i /> How the Exchange works
              </p>
              <dl className="summary-metrics">
                <div>
                  <dt>Controlled previews</dt>
                  <dd>Non-confidential public summaries</dd>
                </div>
                <div>
                  <dt>Verified disclosure</dt>
                  <dd>Confidential data rooms under NDA</dd>
                </div>
                <div>
                  <dt>Stage transparency</dt>
                  <dd>5 clear venture maturity classifications</dd>
                </div>
                <div>
                  <dt>Direct acquisition path</dt>
                  <dd>Blueprint licensing or turnkey launch</dd>
                </div>
              </dl>
              <Link href="/book?division=04+SGS+Exchange" className="text-link text-link-gold">
                Book an Exchange buyer briefing
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Interactive Live/Persisted Concept Marketplace */}
      <ExchangeMarketplace concepts={listings} checkoutUrl={checkoutUrl} />

      {/* Marketplace Access Levels */}
      <section className="approach" id="access-levels" aria-labelledby="access-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Marketplace access levels
              </p>
              <h2 id="access-heading">
                Progressive access, <em>protected IP.</em>
              </h2>
            </div>
            <p className="section-lead">
              Public listings share enough commercial context for prospective operators to assess
              fit without exposing proprietary research, financial models or confidential execution
              methodologies.
            </p>
          </div>

          <ol className="access-grid">
            {marketplaceAccessLevels.map((item) => (
              <li key={item.tier} className="access-card">
                <span className="card-num">{item.tier}</span>
                <h3>{item.level}</h3>
                <p>{item.access}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Venture Maturity Stages */}
      <section className="surface-band surface-warm" id="maturity-stages" aria-labelledby="stages-heading">
        <div className="wrap section">
          <div className="section-head-split">
            <div>
              <p className="eyebrow">
                <i /> Venture maturity stages
              </p>
              <h2 id="stages-heading">
                Clear distinction between concept and <em>operating business.</em>
              </h2>
            </div>
            <p className="section-lead">
              Every listing on the SGS Opportunity Exchange is assigned an explicit maturity
              classification so prospective buyers and operators never confuse an early commercial
              concept with a trading, revenue-generating enterprise.
            </p>
          </div>

          <div className="maturity-grid">
            {maturityStages.map((item) => (
              <article key={item.stage} className="maturity-card">
                <span className="maturity-code">{item.code}</span>
                <h3>{item.stage}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="enquiry exchange-cta" aria-labelledby="exchange-cta-heading">
        <div className="wrap section exchange-cta-inner">
          <div>
            <p className="eyebrow">
              <i /> Next step
            </p>
            <h2 id="exchange-cta-heading">
              Seeking a specific sector or <em>packaging a concept?</em>
            </h2>
            <p>
              Book a buyer briefing, register your sector interest or engage SGS Venture Studio to
              develop a bespoke blueprint aligned with your capital and target geography.
            </p>
          </div>
          <div className="hero-actions">
            <Link href="/book?division=04+SGS+Exchange" className="btn gold">
              Book a buyer briefing
            </Link>
            <Link href="/venture-studio" className="btn ghost">
              Explore Venture Studio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
