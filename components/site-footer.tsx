import Link from "next/link";
import { corporateIdentity } from "../lib/ecosystem";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-stack">
        <div className="footer-top">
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
          <nav className="footer-nav" aria-label="Footer">
            <Link href="/">Overview</Link>
            <Link href="/#ecosystem">Ecosystem</Link>
            <Link href="/#services">Advisory</Link>
            <Link href="/venture-studio">Venture Studio</Link>
            <Link href="/exchange">Opportunity Exchange</Link>
            <Link href="/#founder">Meet the Team</Link>
            <Link href="/#enquiry">Enquire</Link>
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
