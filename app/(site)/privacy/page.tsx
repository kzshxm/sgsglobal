import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy & Data-Handling Policy · Shisanya Global Solutions Limited",
  description:
    "How Shisanya Global Solutions Limited collects, protects, retains and handles personal and commercial enquiry data under Kenya's Data Protection Act, 2019.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <section className="hero sub-hero" aria-labelledby="privacy-headline">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap">
          <div className="hero-kicker">
            <span /> Governance &amp; Trust <i /> Effective 2026
          </div>
          <h1 id="privacy-headline">
            Privacy &amp; Data-Handling Policy.
            <br />
            <em>Transparent stewardship of client and visitor data.</em>
          </h1>
          <p className="hero-copy">
            Shisanya Global Solutions Limited respects the confidentiality of every prospective
            client, entrepreneur, diaspora investor and commercial partner engaging with our
            digital platform.
          </p>
        </div>
      </section>

      <section className="surface-band surface-warm">
        <div className="wrap section legal-prose">
          <article className="legal-card">
            <h2>1. Data Controller</h2>
            <p>
              This Privacy &amp; Data-Handling Policy applies to websites, enquiry forms,
              consultation booking tools and Opportunity Exchange access requests operated by{" "}
              <strong>Shisanya Global Solutions Limited (&ldquo;SGS&rdquo;)</strong>, headquartered
              in Nairobi, Kenya. SGS handles personal data in alignment with the{" "}
              <strong>Kenya Data Protection Act, 2019 (DPA)</strong> and internationally
              recognised data-protection principles for diaspora and cross-border clients.
            </p>
          </article>

          <article className="legal-card">
            <h2>2. Information We Collect</h2>
            <p>We collect only information you voluntarily submit when interacting with SGS:</p>
            <ul>
              <li>
                <strong>General enquiries:</strong> Name, email address, optional organisation
                name, selected area of interest and the business context you provide.
              </li>
              <li>
                <strong>Consultation bookings:</strong> Name, email address, optional
                phone/WhatsApp number, organisation, selected division, preferred date/time slot,
                meeting format and agenda notes.
              </li>
              <li>
                <strong>Opportunity Exchange access &amp; NDA requests:</strong> Name, email
                address, organisation, target concept, request type, NDA acknowledgement and
                verification notes.
              </li>
              <li>
                <strong>Technical server logs:</strong> Standard security and operational request
                metadata (such as request origin verification and error logs) used strictly to
                protect form endpoints against spam and abuse.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <h2>3. Purpose &amp; Lawful Basis of Processing</h2>
            <p>We process your personal data solely for legitimate, specific business purposes:</p>
            <ul>
              <li>Responding to your commercial enquiry or advisory request (your consent and pre-contractual steps).</li>
              <li>Scheduling, confirming and conducting requested consultations.</li>
              <li>Verifying prospective Opportunity Exchange buyers and administering confidentiality agreements (NDAs) prior to sharing proprietary documentation.</li>
              <li>Maintaining accurate internal client relationship records and fulfilling statutory or regulatory obligations under Kenyan law.</li>
            </ul>
            <p>
              <strong>We never sell, rent or trade your personal data to third-party brokers or advertisers.</strong>
            </p>
          </article>

          <article className="legal-card">
            <h2>4. Confidentiality of Commercial Ideas &amp; Disclosures</h2>
            <p>
              Commercial context shared through public forms is treated as confidential by SGS
              personnel. Before exchanging sensitive financial statements, proprietary operating
              methodologies or detailed Opportunity Exchange blueprints, SGS executes formal mutual
              confidentiality agreements (NDAs) and uses controlled access procedures.
            </p>
          </article>

          <article className="legal-card">
            <h2>5. Data Storage, Security &amp; Retention</h2>
            <p>
              Submitted records are transmitted over HTTPS/TLS encryption and stored in access-controlled
              PostgreSQL databases accessible exclusively to authorised SGS administrators via
              authenticated sessions.
            </p>
            <p>
              We retain enquiry, booking and buyer-request records only for as long as necessary to
              respond to your engagement, manage ongoing client relationships or meet statutory
              record-keeping obligations. You may request deletion of your non-statutory enquiry
              records at any time.
            </p>
          </article>

          <article className="legal-card">
            <h2>6. Sub-Processors &amp; Cross-Border Transfers</h2>
            <p>
              SGS utilises reputable cloud hosting and managed database infrastructure (such as
              Vercel and managed PostgreSQL providers) subject to strong security controls. Where
              data is processed outside Kenya to deliver web hosting or international client
              communications, SGS applies safeguards consistent with the Kenya Data Protection Act,
              2019.
            </p>
          </article>

          <article className="legal-card">
            <h2>7. Cookies &amp; Analytics</h2>
            <p>
              The public SGS website uses no invasive third-party advertising trackers. Strictly
              necessary session cookies are used exclusively on the restricted administrative
              portal (<code>/admin</code>) for authenticated staff access.
            </p>
          </article>

          <article className="legal-card">
            <h2>8. Your Rights as a Data Subject</h2>
            <p>Under the Kenya Data Protection Act, 2019 (and applicable international laws), you have the right to:</p>
            <ul>
              <li>Be informed of how your personal data is being used.</li>
              <li>Request access to personal data SGS holds about you.</li>
              <li>Request correction of inaccurate or incomplete personal records.</li>
              <li>Request erasure of personal data where no overriding legal retention requirement applies.</li>
              <li>Withdraw consent or object to specific processing activities.</li>
              <li>Lodge a complaint with the Office of the Data Protection Commissioner (ODPC) in Kenya if you believe your data rights have been infringed.</li>
            </ul>
            <p>
              To exercise any of these rights or raise a privacy question, please submit a request
              via{" "}
              <Link
                href="/?focus=Data+Protection+%26+Privacy+Request#enquiry"
                className="text-link"
              >
                our Data Protection Request form
              </Link>
              , or review our{" "}
              <Link href="/terms" className="text-link">
                Terms of Use &amp; Commercial Disclosures
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
