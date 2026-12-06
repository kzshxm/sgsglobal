"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services, focusOptions } from "../lib/services";
import { Icon } from "../components/icons";
import { AdvisoryFinder } from "../components/advisory-finder";

const approach = [
  ["Understand the business", "We start with your objectives, listen to the people doing the work and examine what happens in practice."],
  ["Agree on the priorities", "We weigh the options against your resources, agree what to tackle first and define what success should look like."],
  ["Deliver and review", "We help assign owners, coordinate implementation and review the results with you as the work progresses."],
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [activeService, setActiveService] = useState<number | null>(0);
  const [focus, setFocus] = useState(focusOptions[4]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [notice, setNotice] = useState("");
  const requestId = useRef("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [section, setSection] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setSection(entry.target.id);
      }
    }, { rootMargin: "-13% 0px -48% 0px" });
    for (const id of ["top", "services", "approach", "founder", "enquiry"]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menu) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target) && !menuButton.current?.contains(event.target)) setMenu(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenu(false); menuButton.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);
  const closeMenu = () => setMenu(false);
  const enquiryHeading = useRef<HTMLHeadingElement>(null);
  function discussService(index: number) {
    setActiveService(index);
    setFocus(services[index].title);
    if (status === "done") setStatus("idle");
    requestAnimationFrame(() => {
      window.location.hash = "enquiry";
      enquiryHeading.current?.focus({ preventScroll: true });
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    requestId.current ||= crypto.randomUUID();
    setStatus("sending");
    setNotice("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), consent: data.get("consent") === "on", id: requestId.current })
      });
      const result = await response.json() as { received?: boolean; error?: string };
      if (!response.ok || !result.received) throw new Error(result.error || "Your enquiry could not be saved. Please try again.");
      setStatus("done");
      form.reset();
      setFocus(focusOptions[4]);
      requestId.current = "";
    } catch (error) {
      setNotice(error instanceof Error && !/fetch|json|token/i.test(error.message) ? error.message : "The connection was interrupted. Your form is still here. Please try again.");
      setStatus("error");
    }
  }

  return <>
    <a href="#main" className="skip">Skip to content</a>
    <header className="masthead">
      <div className="wrap mast-inner">
        <a className="brand" href="#top" aria-label="Shisanya Global Solutions, home"><img width="557" height="112" src="/assets/SGS-logo-reverse.svg" alt="SGS | Shisanya Global Solutions Limited" /></a>
        <nav ref={nav} id="primary" aria-label="Main" className={menu ? "primary open" : "primary"}>
          <a onClick={closeMenu} aria-current={section === "services" ? "location" : undefined} href="#services">Services</a><a onClick={closeMenu} aria-current={section === "approach" ? "location" : undefined} href="#approach">Our approach</a><a onClick={closeMenu} aria-current={section === "founder" ? "location" : undefined} href="#founder">Meet Euralia</a>
          <a onClick={closeMenu} aria-current={section === "enquiry" ? "location" : undefined} href="#enquiry" className="nav-contact">Start a conversation</a>
        </nav>
        <button type="button" ref={menuButton} className="burger" aria-expanded={menu} aria-controls="primary" aria-label={menu ? "Close navigation" : "Open navigation"} onClick={() => setMenu(!menu)}>{menu ? <span aria-hidden="true">×</span> : <><i/><i/><i/></>}</button>
      </div>
    </header>
    <main id="main">
      <section className="hero" id="top" aria-labelledby="headline">
        <div className="hero-light" aria-hidden="true"/>
        <div className="wrap hero-grid">
          <div className="hero-intro">
            <div className="hero-kicker"><span/> Nairobi, Kenya <i/> Business advisory</div>
            <h1 id="headline">Building businesses.<br/><em>Creating impact.</em></h1>
            <p className="hero-copy">Euralia Shisanya helps entrepreneurs and organisations decide what to build, where operations need attention and how to put a growth plan to work.</p>
            <div className="hero-actions"><AdvisoryFinder onDiscuss={discussService}/><a className="btn ghost" href="#founder">Meet Euralia</a></div>
          </div>
          <div className="portrait-stage">
            <div className="orbits" aria-hidden="true"><i/><i/><i/></div>
            <figure className="portrait-glass" onPointerMove={e => {
              if (e.pointerType !== "mouse") return;
              const box = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--shine", ((e.clientX - box.left) / box.width * 100).toFixed(1) + "%");
            }} onPointerLeave={e => e.currentTarget.style.removeProperty("--shine")}>
              <img src="/assets/euralia-shisanya.webp" alt="Euralia Shisanya, founder of Shisanya Global Solutions Limited" width="958" height="962" fetchPriority="high"/>
              <figcaption><div><span>Euralia Shisanya</span><small>Founder &amp; Managing Director</small></div><img aria-hidden="true" src="/assets/SGS-symbol.svg" alt="" width="44" height="39"/></figcaption>
            </figure>
          </div>
        </div>
        <nav className="wrap cap-strip" aria-label="Explore advisory capabilities">
          {services.map((s, i) => <a key={s.title} href="#services" onClick={() => setActiveService(i)}><span className="dock-icon"><Icon name={s.title}/></span><span>{s.title}</span></a>)}
        </nav>
      </section>

      <section className="wrap section service-layout" id="services" aria-labelledby="services-heading">
        <div className="section-intro"><p className="eyebrow"><i/> Advisory services</p>
          <h2 id="services-heading">Where we can <em>help.</em></h2>
          <p>From an early business idea to an established operation, the right starting point depends on the decision in front of you.</p>
        </div>
        <div className="service-list">{services.map((s,i) => <article key={s.title} className={activeService === i ? "service is-open" : "service"}>
          <h3><button type="button" aria-expanded={activeService === i} aria-controls={"detail-"+i} onClick={() => setActiveService(activeService === i ? null : i)}>{s.heading}<span aria-hidden="true">{activeService === i ? "−" : "+"}</span></button></h3>
          <div id={"detail-"+i} hidden={activeService !== i} className="service-detail"><p className="summary">{s.summary}</p><p>{s.detail}</p><p className="outcome"><strong>What you can take forward</strong>{s.output}</p>
            <a className="text-link" href="#enquiry" onClick={() => { setFocus(s.title); if (status === "done") setStatus("idle"); }}>Discuss {s.title.toLowerCase()}</a>
          </div>
        </article>)}</div>
      </section>

      <section id="approach" className="approach"><div className="wrap section">
        <p className="eyebrow"><i/> Our approach</p>
        <div className="approach-lead"><h2>Diagnosis comes <em>first.</em></h2>
        <p>Before recommending a service, we work with you to understand the situation, the constraints and the change that would matter most.</p></div>
        <div className="step-grid">{approach.map(([title, description]) => <article key={title}><div className="step-rule"/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>

      <section id="founder" className="wrap section founder-layout">
        <figure className="nairobi-card">
          <img src="/assets/nairobi.webp" width="1536" height="1024" loading="lazy" alt="Monochrome architectural illustration of Nairobi’s central business district"/>
          <figcaption><Icon name="pin"/><span>Nairobi, Kenya</span></figcaption>
        </figure>
        <div className="founder-copy"><p className="eyebrow"><i/> Meet the founder</p>
        <h2>Euralia <em>Shisanya.</em></h2><p className="founder-role">Founder &amp; Managing Director</p>
        <p>Euralia founded Shisanya Global Solutions Limited to help people turn business ideas into viable operations. From Nairobi, she leads a practice with a Kenyan base and an outlook that spans African and international markets.</p>
        <p>Her approach starts with the realities of each organisation. For an entrepreneur, that might mean giving structure to a first venture. For an established team, it might mean finding where work stalls and agreeing who can move it forward.</p>
        <a href="#enquiry" className="text-link">Start a conversation with SGS</a></div>
      </section>

      <section id="enquiry" className="enquiry"><div className="wrap section enquiry-layout">
        <div><p className="eyebrow"><i/> Get in touch</p><h2 ref={enquiryHeading} tabIndex={-1}>Tell us about <em>your business.</em></h2><p>What decision are you facing, and what would progress look like? Share a little context for an initial conversation with SGS.</p>
        <div className="enquiry-location"><Icon name="pin"/> Nairobi, Kenya</div></div>
        <div className="form-panel">
          {status === "done" ? <div role="status" className="thanks"><Icon name="check"/><h3>Enquiry received.</h3><p>Your message is with SGS. The team can follow up using the email address you provided.</p><button className="text-link" type="button" onClick={() => setStatus("idle")}>Write another enquiry</button></div> :
          <form onSubmit={submit}>
            <div className="field-pair"><label>Your name<input required autoComplete="name" name="name" maxLength={100}/></label><label>Email address<input required type="email" autoComplete="email" name="email" maxLength={254}/></label></div>
            <label>Organisation <span className="optional">(optional)</span><input name="organisation" autoComplete="organization" maxLength={130}/></label>
            <label>Area of interest<select name="focus" value={focus} onChange={e => setFocus(e.target.value)}>{focusOptions.map(o => <option key={o}>{o}</option>)}</select></label>
            <label>What would you like help with?<textarea name="message" minLength={10} maxLength={1800} rows={4} required /></label>
            <label className="trap" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" name="website"/></label>
            <label className="consent"><input type="checkbox" required name="consent"/><span>I agree that SGS can use these details to respond to my enquiry.</span></label>
            {notice && <p role="alert" className="error">{notice}</p>}
            <button type="submit" disabled={status==="sending"} className="btn gold">{status==="sending" ? "Sending…" : "Send enquiry"}</button>
          </form>}
        </div>
      </div></section>
    </main>
    <footer><div className="wrap footer-inner"><a className="brand" href="#top" aria-label="Back to top"><img src="/assets/SGS-logo.svg" alt="Shisanya Global Solutions Limited" width="557" height="112"/></a><p>© 2026 Shisanya Global Solutions Limited</p><a href="/assets/SGS-Logo-Kit.zip" download>Download logo kit</a></div></footer>
  </>;
}
