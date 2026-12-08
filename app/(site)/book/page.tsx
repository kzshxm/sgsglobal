import type { Metadata } from "next";
import { BookingScheduler } from "../../../components/booking-scheduler";

export const metadata: Metadata = {
  title: "Book a Consultation · Shisanya Global Solutions Limited",
  description:
    "Schedule an advisory, Venture Studio, Opportunity Exchange, or Operations & Digital consultation with Shisanya Global Solutions Limited in Nairobi or online.",
};

export default function BookPage() {
  const externalUrl = process.env.NEXT_PUBLIC_SCHEDULING_URL?.trim() || undefined;

  return (
    <main id="main">
      <section className="hero sub-hero" aria-labelledby="book-headline">
        <div className="hero-light" aria-hidden="true" />
        <div className="wrap sub-hero-grid">
          <div className="sub-hero-intro">
            <div className="hero-kicker">
              <span /> Direct Scheduling <i /> Nairobi (EAT) &amp; Global Video
            </div>
            <h1 id="book-headline">
              Book a Consultation.
              <br />
              <em>Move from question to clear next step.</em>
            </h1>
            <p className="hero-copy">
              Select the SGS division, session type and preferred weekday slot below. Our team will
              confirm your booking and share calendar details directly.
            </p>
          </div>
          <aside className="studio-hero-card" aria-label="Booking expectations">
            <div className="orbits orbits-subtle" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="glass-summary">
              <p className="eyebrow eyebrow-gold">
                <i /> What to expect
              </p>
              <dl className="summary-metrics">
                <div>
                  <dt>Response window</dt>
                  <dd>Confirmation within 1 business day</dd>
                </div>
                <div>
                  <dt>Time zone</dt>
                  <dd>Africa/Nairobi (EAT · UTC+3)</dd>
                </div>
                <div>
                  <dt>Confidentiality</dt>
                  <dd>All disclosures handled strictly privately</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <BookingScheduler externalUrl={externalUrl} />
    </main>
  );
}
