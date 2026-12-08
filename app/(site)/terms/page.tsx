import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use & Commercial Disclosures · Shisanya Global Solutions Limited",
  description:
    "Website terms of use, intellectual property boundaries, Opportunity Exchange disclosures and regulatory clarity for Shisanya Global Solutions Limited.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main id="main">
      <section className="hero sub-hero" aria-labelledby="terms-headline">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap">
          <div className="hero-kicker">
            <span /> Governance &amp; Disclosures <i /> Effective 2026
          </div>
          <h1 id="terms-headline">
            Terms of Use &amp; Commercial Disclosures.
            <br />
            <em>Clarity on scope, intellectual property and governance.</em>
          </h1>
          <p className="hero-copy">
            Important terms governing access to the Shisanya Global Solutions Limited website, SGS
            Venture Studio documentation and the SGS Opportunity Exchange.
          </p>
        </div>
      </section>

      <section className="surface-band surface-warm">
        <div className="wrap section legal-prose">
          <article className="legal-card">
            <h2>1. Scope of Information</h2>
            <p>
              Content published on this website is provided by{" "}
              <strong>Shisanya Global Solutions Limited (&ldquo;SGS&rdquo;)</strong> for general
              informational and commercial overview purposes. Nothing on this site constitutes
              binding legal, tax, accounting or regulated investment advice, nor does viewing this
              website create a client-advisor or fiduciary relationship prior to an executed
              written engagement agreement.
            </p>
          </article>

          <article className="legal-card">
            <h2>2. SGS Opportunity Exchange &amp; Prototype Disclosures</h2>
            <p>
              Concept previews marked as <strong>Illustrative prototype listings</strong> on{" "}
              <Link href="/exchange" className="text-link">
                SGS Opportunity Exchange
              </Link>{" "}
              demonstrate the structure of SGS Enterprise Blueprints and are not active investment
              offerings or guaranteed commercial businesses. Every blueprint explicitly discloses
              what has been validated in the market, what remains assumption-based, and what
              additional due diligence or startup capital is necessary before launch.
            </p>
          </article>

          <article className="legal-card">
            <h2>3. Venture Viability Screening Disclaimer</h2>
            <p>
              The SGS Venture Viability Index referenced on{" "}
              <Link href="/venture-studio" className="text-link">
                SGS Venture Studio
              </Link>{" "}
              is an internal preliminary screening and prioritization framework. It is not a
              securities rating, financial projection guarantee or substitute for independent
              commercial, financial and legal due diligence.
            </p>
          </article>

          <article className="legal-card">
            <h2>4. Regulatory Clarity (Capital Markets)</h2>
            <p>
              Developing enterprise blueprints, conducting market research, preparing investor
              presentations and coordinating business operations are distinct from soliciting
              securities investments, managing investor funds or acting as a licensed investment
              intermediary—activities that may require authorisation from Kenya&rsquo;s Capital
              Markets Authority (CMA) or equivalent regulators in other jurisdictions. Where
              regulated investment activities arise, SGS partners with appropriately licensed
              institutions.
            </p>
          </article>

          <article className="legal-card">
            <h2>5. Intellectual Property Rights</h2>
            <p>
              All original text, brand marks, visual assets, blueprint structures and original
              documentation published on this website belong to Shisanya Global Solutions Limited
              or its licensors. Trademarks protect eligible brand identifiers and copyright protects
              original expression; commercial rights to any SGS Enterprise Blueprint are granted
              exclusively through signed written assignment or licensing agreements.
            </p>
          </article>

          <article className="legal-card">
            <h2>6. Indicative Pricing</h2>
            <p>
              Published pricing ranges in KES and approximate USD equivalents are introductory
              guidance ranges, not fixed contractual quotations. Final fees are confirmed in
              written proposals and exclude applicable VAT, statutory filing charges, startup
              capitalisation and third-party specialist expenses unless stated otherwise.
            </p>
          </article>

          <article className="legal-card">
            <h2>7. Governing Law</h2>
            <p>
              These Terms of Use are governed by the laws of the <strong>Republic of Kenya</strong>.
              For data handling details, please review our{" "}
              <Link href="/privacy" className="text-link">
                Privacy &amp; Data-Handling Policy
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
