import type { Metadata } from "next";
import { BookingScheduler } from "../../../components/booking-scheduler";

export const metadata: Metadata = {
  title: "Book a Consultation · Shisanya Global Solutions Limited",
  description:
    "Schedule an advisory, Venture Studio, Opportunity Exchange, or Operations & Digital consultation with Shisanya Global Solutions Limited in Nairobi or online.",
  alternates: { canonical: "/book" },
};

const bookingSteps = [
  {
    step: "01",
    title: "Pick your focus & time",
    detail: "Choose the SGS division, session type and preferred East Africa Time (EAT) slot below.",
  },
  {
    step: "02",
    title: "Confirm within 1 business day",
    detail: "Our team reviews your goals, confirms the slot and emails your video link or Nairobi meeting details.",
  },
  {
    step: "03",
    title: "Leave with a clear plan",
    detail: "Walk away with clear priorities, practical next steps and transparent scope options—with zero obligation.",
  },
] as const;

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
              Choose the SGS division, session type and weekday slot that works for you. Download a
              calendar hold immediately and receive confirmation directly from our Nairobi team.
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
                  <dt>Formats</dt>
                  <dd>Video call, phone/WhatsApp or Nairobi</dd>
                </div>
                <div>
                  <dt>Confidentiality</dt>
                  <dd>Every discussion handled privately</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="approach booking-pathway-band" aria-labelledby="booking-steps-heading">
        <div className="wrap section">
          <p className="eyebrow">
            <i /> Simple 3-step booking pathway
          </p>
          <h2 id="booking-steps-heading">
            How your consultation <em>works.</em>
          </h2>
          <div className="step-grid">
            {bookingSteps.map((item) => (
              <article key={item.step}>
                <div className="step-rule" />
                <h3>
                  {item.step} · {item.title}
                </h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <BookingScheduler externalUrl={externalUrl} />
    </main>
  );
}
