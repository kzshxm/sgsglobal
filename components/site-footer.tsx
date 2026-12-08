import Link from "next/link";
import { corporateIdentity, divisions } from "../lib/ecosystem";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-stack">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <Link className="brand" href="/" aria-label="Shisanya Global Solutions Limited home">
              <img
                src="/assets/SGS-logo.svg"
                alt="Shisanya Global Solutions Limited"
                width={557}
                height={112}
              />
            </Link>
            <p className="footer-tagline">{corporateIdentity.tagline}</p>
            <p className="footer-scope">{corporateIdentity.scope}</p>
          </div>

          <nav className="footer-col" aria-label="SGS Divisions">
            <h3>Seven Divisions</h3>
            <ul>
              {divisions.map((div) => (
                <li key={div.number}>
                  <Link href={div.href}>
                    {div.number} · {div.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Company and Engagement">
            <h3>Engagement</h3>
            <ul>
              <li>
                <Link href="/">Overview</Link>
              </li>
              <li>
                <Link href="/book">Book a Consultation</Link>
              </li>
              <li>
                <Link href="/#founder">Meet the Team</Link>
              </li>
              <li>
                <Link href="/#enquiry">Send an Enquiry</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Trust and Legal">
            <h3>Trust &amp; Governance</h3>
            <ul>
              <li>
                <Link href="/privacy">Privacy &amp; Data-Handling</Link>
              </li>
              <li>
                <Link href="/terms">Terms &amp; Disclosures</Link>
              </li>
              <li>
                <Link href="/venture-studio#ip-framework">IP Protection Framework</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {corporateIdentity.legalName} · Nairobi, Kenya</p>
          <p>{corporateIdentity.positioning}</p>
        </div>
      </div>
    </footer>
  );
}
