export interface DivisionCapability {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface DivisionDetail {
  slug: "advisory" | "operations" | "digital" | "ventures" | "global-network";
  number: string;
  name: string;
  kicker: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  cmsKey: string;
  seoTitle: string;
  seoDescription: string;
  focusOption: string;
  metrics: readonly { label: string; value: string }[];
  capabilities: readonly DivisionCapability[];
  idealClients: readonly string[];
  engagementSteps: readonly { step: string; title: string; detail: string }[];
  governanceNote?: {
    eyebrow: string;
    title: string;
    body: string;
  };
  relatedLinks: readonly { label: string; href: string }[];
}

export const divisionDetails: Record<DivisionDetail["slug"], DivisionDetail> = {
  advisory: {
    slug: "advisory",
    number: "01",
    name: "SGS Advisory",
    kicker: "Division 01 · Strategic Diagnosis & Market Entry",
    headline: "SGS Advisory.",
    headlineAccent: "Decisive strategy for viable enterprise.",
    intro:
      "Strategic consulting, business establishment, market research, market entry, compliance coordination and business recovery for founders, boards and organisations operating across Kenya, East Africa and international corridors.",
    cmsKey: "division.advisory.intro",
    seoTitle: "SGS Advisory · Business Strategy, Market Entry & Recovery | SGS Global",
    seoDescription:
      "Nairobi-based business advisory for corporate establishment, market research & entry, compliance coordination, strategic planning and business recovery across East Africa.",
    focusOption: "Strategy",
    metrics: [
      { label: "Core mandate", value: "Diagnosis, structure & market entry" },
      { label: "Primary geographies", value: "Kenya · East Africa · Pan-Africa" },
      { label: "Starting cadence", value: "Diagnostic sprint or retainer" },
      { label: "Ecosystem handoff", value: "Operations, Digital & Venture Studio" },
    ],
    capabilities: [
      {
        number: "01",
        title: "Business strategy & corporate structure",
        summary:
          "Define the commercial model, unit economics, leadership responsibilities and capital allocation priorities before scaling commitments.",
        deliverable: "Commercial model architecture, priority matrix and executive operating plan.",
      },
      {
        number: "02",
        title: "Market research & regional entry",
        summary:
          "Evaluate target demand, competitive dynamics, regulatory prerequisites and local partner pathways before entering Kenya or wider East Africa.",
        deliverable: "Evidence-led market feasibility dossier and prioritized route-to-market plan.",
      },
      {
        number: "03",
        title: "Corporate establishment & compliance coordination",
        summary:
          "Coordinate entity formation, statutory registrations, licensing sequences and specialist advisors so new ventures launch cleanly.",
        deliverable: "Establishment checklist, compliance calendar and coordinated registration roadmap.",
      },
      {
        number: "04",
        title: "Management consulting & business recovery",
        summary:
          "Diagnose margin leakage, stalled workflows or cash-flow strain in established businesses and structure practical turnaround milestones.",
        deliverable: "Diagnostic assessment, stabilization plan and executive review rhythm.",
      },
    ],
    idealClients: [
      "Founders turning an early concept into a structured, compliant commercial entity",
      "Boards and managing directors resetting priorities or entering new regional markets",
      "Diaspora and international investors validating East African commercial opportunities",
      "Established enterprises addressing margin pressure, operational drift or restructuring",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Commercial diagnosis",
        detail: "Examine objectives, financial constraints, workflows and market evidence before prescribing work.",
      },
      {
        step: "02",
        title: "Structured recommendations",
        detail: "Agree on sequenced priorities, commercial trade-offs and measurable milestones.",
      },
      {
        step: "03",
        title: "Coordinated delivery",
        detail: "Assign clear owners, coordinate specialist inputs and review outcomes against targets.",
      },
    ],
    relatedLinks: [
      { label: "Explore SGS Venture Studio", href: "/venture-studio" },
      { label: "Explore SGS Operations", href: "/operations" },
    ],
  },

  operations: {
    slug: "operations",
    number: "02",
    name: "SGS Operations",
    kicker: "Division 02 · Managed Execution & Operational Support",
    headline: "SGS Operations.",
    headlineAccent: "Reliable execution behind every enterprise.",
    intro:
      "Outsourced business management, executive deployment, human resources, staffing, procurement coordination and administrative systems for owners who need disciplined day-to-day delivery without operational drag.",
    cmsKey: "division.operations.intro",
    seoTitle: "SGS Operations · Outsourced Business Management, HR & Procurement | SGS Global",
    seoDescription:
      "Managed business operations, executive deployment, staffing, procurement coordination and operational workflows in Kenya and East Africa.",
    focusOption: "Operations & Digital Systems",
    metrics: [
      { label: "Core mandate", value: "Implementation & managed operations" },
      { label: "Operating model", value: "Dedicated teams & KPI reporting" },
      { label: "Built for", value: "Founders, SMEs & diaspora owners" },
      { label: "Ecosystem handoff", value: "Turns blueprints into trading operations" },
    ],
    capabilities: [
      {
        number: "01",
        title: "Outsourced business management",
        summary:
          "Structured operational oversight covering service delivery, vendor accountability, cost control and transparent monthly leadership reporting.",
        deliverable: "Operating playbook, KPI dashboard cadence and dedicated management oversight.",
      },
      {
        number: "02",
        title: "Executive deployment & interim leadership",
        summary:
          "Place experienced operational managers during launch phases, restructuring periods or remote ownership transitions.",
        deliverable: "Defined interim mandate, handover milestones and governance controls.",
      },
      {
        number: "03",
        title: "Human resources & staffing coordination",
        summary:
          "Design role structures, recruitment pipelines, onboarding standards and performance frameworks suited to local labour realities.",
        deliverable: "Organisational chart, role scorecards, onboarding SOPs and HR cadence.",
      },
      {
        number: "04",
        title: "Procurement & administrative workflows",
        summary:
          "Establish vetted supplier shortlists, purchase approvals, inventory controls and repeatable administrative handovers.",
        deliverable: "Supplier vetting matrix, procurement controls and documented SOP manual.",
      },
    ],
    idealClients: [
      "Diaspora investors launching or owning enterprises in Kenya remotely",
      "Venture Studio clients transitioning from an enterprise blueprint into live operations",
      "Growing SMEs where informal handovers and staffing gaps slow customer delivery",
      "Regional entrants needing local administrative and operational footing quickly",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Workflow & gap mapping",
        detail: "Trace current or planned delivery steps, bottlenecks, staffing needs and supplier dependencies.",
      },
      {
        step: "02",
        title: "SOPs & team setup",
        detail: "Put clear ownership, controls, vendor agreements and reporting rhythms in place.",
      },
      {
        step: "03",
        title: "Ongoing managed oversight",
        detail: "Run weekly execution check-ins and monthly performance reviews with the business owner.",
      },
    ],
    relatedLinks: [
      { label: "Explore SGS Digital", href: "/digital" },
      { label: "Browse Opportunity Exchange", href: "/exchange" },
    ],
  },

  digital: {
    slug: "digital",
    number: "03",
    name: "SGS Digital",
    kicker: "Division 03 · Technology, AI & Brand Systems",
    headline: "SGS Digital.",
    headlineAccent: "Modern technology built for commercial growth.",
    intro:
      "Web platforms, software engineering, applied artificial intelligence, workflow automation, brand identity, digital marketing and reliable hosting architecture designed to turn strategy into measurable revenue.",
    cmsKey: "division.digital.intro",
    seoTitle: "SGS Digital · Web Development, Software, AI Automation & Branding | SGS Global",
    seoDescription:
      "Website engineering, custom software, applied AI automation, digital marketing and brand systems for African and international businesses.",
    focusOption: "Operations & Digital Systems",
    metrics: [
      { label: "Core mandate", value: "Software, AI, brand & digital growth" },
      { label: "Engineering focus", value: "Fast web apps & workflow automation" },
      { label: "Commercial lens", value: "Conversion, clarity & maintainability" },
      { label: "Ecosystem handoff", value: "Digital foundation for every SGS venture" },
    ],
    capabilities: [
      {
        number: "01",
        title: "Web platforms & software engineering",
        summary:
          "Design and build fast, accessible corporate websites, client portals, booking engines and custom operational web applications.",
        deliverable: "Production web platform, responsive UI system and cloud deployment pipeline.",
      },
      {
        number: "02",
        title: "Applied AI & workflow automation",
        summary:
          "Eliminate repetitive manual tasks across lead intake, document drafting, reporting and customer support using practical AI workflows.",
        deliverable: "Automated workflow architecture, human-in-the-loop guardrails and team training.",
      },
      {
        number: "03",
        title: "Brand identity & commercial positioning",
        summary:
          "Craft cohesive visual identities, messaging systems, pitch visuals and digital brand guidelines that command executive trust.",
        deliverable: "Logo system, typography and colour architecture, brand guidelines and web assets.",
      },
      {
        number: "04",
        title: "Digital marketing, SEO & analytics",
        summary:
          "Pair technical search optimization with targeted acquisition campaigns and clean funnel measurement tied to real enquiries.",
        deliverable: "SEO technical foundation, campaign roadmap and conversion tracking setup.",
      },
    ],
    idealClients: [
      "Enterprises modernizing outdated websites into high-conversion digital platforms",
      "Founders launching new brands that need cohesive identity, web and CRM systems",
      "Operations-heavy teams seeking AI automation for client onboarding and reporting",
      "Venture Studio and Exchange clients commissioning turnkey digital buildouts",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Commercial & technical scoping",
        detail: "Align digital deliverables directly with customer journeys, conversion goals and internal workflows.",
      },
      {
        step: "02",
        title: "Design & iterative build",
        detail: "Ship responsive interfaces, integrations and automation with transparent milestone previews.",
      },
      {
        step: "03",
        title: "Launch, measure & evolve",
        detail: "Monitor speed, accessibility and lead conversion while refining workflows as the business grows.",
      },
    ],
    relatedLinks: [
      { label: "Explore SGS Operations", href: "/operations" },
      { label: "Explore SGS Venture Studio", href: "/venture-studio" },
    ],
  },

  ventures: {
    slug: "ventures",
    number: "06",
    name: "SGS Ventures",
    kicker: "Division 06 · Acquisitions, Restoration & Ownership",
    headline: "SGS Ventures.",
    headlineAccent: "Building enduring enterprise value.",
    intro:
      "Focused on acquiring, restoring, restructuring and scaling operating businesses through disciplined governance, operational turnaround capabilities and appropriately structured joint ventures.",
    cmsKey: "division.ventures.intro",
    seoTitle: "SGS Ventures · Business Acquisitions, Restructuring & Ownership | SGS Global",
    seoDescription:
      "Enterprise acquisitions, business restoration, operational restructuring, strategic ownership and joint ventures structured through Shisanya Global Solutions Limited.",
    focusOption: "Growth",
    metrics: [
      { label: "Core mandate", value: "Acquisitions, restoration & ownership" },
      { label: "Distinction", value: "Operating entities vs. Studio blueprints" },
      { label: "Value creation", value: "Governance, digital & operational uplift" },
      { label: "Structures", value: "Compliant JVs & licensed partnerships" },
    ],
    capabilities: [
      {
        number: "01",
        title: "Enterprise acquisition & transition",
        summary:
          "Identify fundamentally sound operating businesses facing succession or operational bottlenecks and structure orderly ownership transitions.",
        deliverable: "Commercial due-diligence coordination, transition roadmap and governance setup.",
      },
      {
        number: "02",
        title: "Business restoration & restructuring",
        summary:
          "Deploy SGS Operations and SGS Digital into underperforming entities to restore cash discipline, workflow clarity and customer retention.",
        deliverable: "Stabilization mandate, operational reset plan and financial reporting controls.",
      },
      {
        number: "03",
        title: "Strategic joint ventures",
        summary:
          "Co-build operating entities with sector operators, landowners or capital partners where SGS contributes commercial systems and execution.",
        deliverable: "Joint-venture commercial framework, role allocation and performance milestones.",
      },
      {
        number: "04",
        title: "Long-term stewardship & commercial exits",
        summary:
          "Build institutional documentation, clean financial records and repeatable operations that support durable cash flows or future strategic exits.",
        deliverable: "Exit-ready operational data room, compliance record and performance history.",
      },
    ],
    idealClients: [
      "Business owners planning an orderly succession or strategic transition",
      "Operating enterprises seeking an operational and digital turnaround partner",
      "Strategic co-investors and landowners exploring structured joint ventures",
      "Institutional and diaspora partners aligning on long-term African enterprise ownership",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Confidential initial review",
        detail: "Assess business fundamentals, operational constraints and alignment under mutual confidentiality.",
      },
      {
        step: "02",
        title: "Commercial & legal structuring",
        detail: "Coordinate specialist legal, tax and financial advisors to structure compliant transaction terms.",
      },
      {
        step: "03",
        title: "Operational value creation",
        detail: "Implement governance, digital systems and management oversight for measurable performance gains.",
      },
    ],
    governanceNote: {
      eyebrow: "Governance & Regulatory Clarity",
      title: "Distinct from regulated public fund management",
      body: "SGS Ventures focuses on direct enterprise restructuring, operational stewardship and privately structured commercial partnerships. Where any transaction or investment vehicle involves regulated securities solicitation or licensed capital-markets activities, SGS coordinates with appropriately licensed legal and financial institutions in the relevant jurisdiction.",
    },
    relatedLinks: [
      { label: "Compare with SGS Venture Studio", href: "/venture-studio" },
      { label: "Explore SGS Opportunity Exchange", href: "/exchange" },
    ],
  },

  "global-network": {
    slug: "global-network",
    number: "07",
    name: "SGS Global Network",
    kicker: "Division 07 · Cross-Border & Diaspora Corridors",
    headline: "SGS Global Network.",
    headlineAccent: "Connecting African enterprise with global opportunity.",
    intro:
      "Cross-border commercial partnerships, African diaspora and Caribbean business establishment, regional market expansion and curated institutional introductions linking East Africa and Pan-Africa with global markets.",
    cmsKey: "division.global-network.intro",
    seoTitle: "SGS Global Network · Cross-Border Partnerships & Diaspora Commerce | SGS Global",
    seoDescription:
      "Cross-border partnerships, diaspora enterprise setup, and commercial expansion across East Africa, Pan-Africa, the African Diaspora, the Caribbean and global corridors with SGS Global.",
    focusOption: "Growth",
    metrics: [
      { label: "Geographic scope", value: "East Africa · Pan-Africa · African Diaspora · Caribbean · Global" },
      { label: "Core focus", value: "Diaspora, Caribbean & cross-border commerce" },
      { label: "Support model", value: "Local grounding + remote transparency" },
      { label: "Ecosystem handoff", value: "Advisory, Operations & Exchange access" },
    ],
    capabilities: [
      {
        number: "01",
        title: "Diaspora commercial engagement",
        summary:
          "Give diaspora entrepreneurs and professionals a trusted, structured gateway to evaluate, establish and oversee businesses in Kenya and across Africa.",
        deliverable: "Structured market shortlist, local setup coordination and transparent oversight cadence.",
      },
      {
        number: "02",
        title: "Regional East & Pan-African expansion",
        summary:
          "Support established enterprises replicating proven commercial models into adjacent African cities and trade corridors.",
        deliverable: "Country comparison brief, localization roadmap and partner vetting criteria.",
      },
      {
        number: "03",
        title: "International market-entry corridors",
        summary:
          "Assist international firms entering Kenya with local market intelligence, compliance navigation, partner screening and operational launch.",
        deliverable: "Market-entry blueprint, vetted partner introductions and launch execution plan.",
      },
      {
        number: "04",
        title: "Curated institutional & trade introductions",
        summary:
          "Facilitate purposeful commercial connections across suppliers, distributors, specialist professionals and sector networks.",
        deliverable: "Qualified partner shortlists, structured briefing packs and coordinated introductions.",
      },
    ],
    idealClients: [
      "African diaspora professionals building businesses or commercial portfolios back home",
      "International companies exploring Kenyan or East African commercial entry",
      "Kenyan enterprises expanding into regional East and Pan-African markets",
      "Trade, franchise and licensing partners seeking vetted local execution capability",
    ],
    engagementSteps: [
      {
        step: "01",
        title: "Corridor & objective alignment",
        detail: "Define target countries, commercial model, regulatory scope and local execution expectations.",
      },
      {
        step: "02",
        title: "Partner & market validation",
        detail: "Combine local market research with vetted institutional and supplier diligence.",
      },
      {
        step: "03",
        title: "Cross-border execution",
        detail: "Coordinate launch through SGS Advisory, Operations and Digital with clear remote reporting.",
      },
    ],
    relatedLinks: [
      { label: "Explore SGS Advisory", href: "/advisory" },
      { label: "Book a cross-border consultation", href: "/book" },
    ],
  },
};

export const divisionSlugList = Object.keys(divisionDetails) as DivisionDetail["slug"][];
