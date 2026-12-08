export type ExchangeCategory =
  | "All"
  | "Technology"
  | "Services"
  | "Agriculture"
  | "Hospitality"
  | "Energy";

export type MaturityStage =
  | "Concept-stage"
  | "Feasibility-assessed"
  | "Prototype-ready"
  | "Launch-ready"
  | "Operational";

export interface ExchangeConcept {
  id: string;
  title: string;
  category: Exclude<ExchangeCategory, "All">;
  region: string;
  model: string;
  startupCapital: string;
  blueprintPrice: string;
  stage: MaturityStage;
  summary: string;
  opportunity: string;
  idealOperator: string;
  deliverables: readonly string[];
}

export const exchangeCategories: readonly ExchangeCategory[] = [
  "All",
  "Technology",
  "Services",
  "Agriculture",
  "Hospitality",
  "Energy",
];

export const exchangeConcepts: readonly ExchangeConcept[] = [
  {
    id: "ai-property-management",
    title: "AI-Powered Property Management",
    category: "Technology",
    region: "Kenya / East Africa",
    model: "B2B SaaS & managed services",
    startupCapital: "KSh 500K–1.5M",
    blueprintPrice: "KSh 85,000",
    stage: "Feasibility-assessed",
    summary:
      "A technology-enabled residential and commercial property administration model combining automated rent collection, maintenance workflows and transparent landlord reporting.",
    opportunity:
      "Addresses fragmented property administration for diaspora landlords and urban real estate portfolios through standardized service agreements and digital accountability.",
    idealOperator:
      "Real estate professionals, diaspora investors or service entrepreneurs seeking recurring management fees supported by lightweight digital tooling.",
    deliverables: [
      "Executive documentation & landlord value proposition",
      "East African urban rental market & pricing analysis",
      "Startup capital schedule, unit economics & 24-month projections",
      "Software workflow architecture & automation stack specification",
      "Operational SOPs, vendor onboarding & compliance checklist",
      "30-, 60-, 90-day launch plan & licensing documentation",
    ],
  },
  {
    id: "diaspora-business-launch-hub",
    title: "Diaspora Business Launch Hub",
    category: "Services",
    region: "Africa / International",
    model: "Consulting & subscriptions",
    startupCapital: "KSh 300K–800K",
    blueprintPrice: "KSh 65,000",
    stage: "Feasibility-assessed",
    summary:
      "A structured concierge and advisory platform enabling African diaspora entrepreneurs to establish, register and oversee compliant ventures in their home markets remotely.",
    opportunity:
      "Bridges the trust, coordination and local-execution gap faced by diaspora professionals seeking reliable setup, governance and periodic oversight.",
    idealOperator:
      "Advisory founders, diaspora business networks or corporate services practitioners building recurring subscription and setup revenues.",
    deliverables: [
      "Service tier design, subscription packaging & pitch materials",
      "Diaspora corridor demand mapping & client acquisition channels",
      "Financial model covering setup retainers & recurring oversight",
      "Brand positioning, client portal concept & onboarding playbook",
      "Partner vetting framework, governance controls & legal roadmap",
      "Go-to-market launch sequence & IP usage documentation",
    ],
  },
  {
    id: "smart-agricultural-distribution",
    title: "Smart Agricultural Distribution",
    category: "Agriculture",
    region: "East Africa",
    model: "Distribution & logistics",
    startupCapital: "KSh 1M–3M",
    blueprintPrice: "KSh 125,000",
    stage: "Concept-stage",
    summary:
      "An aggregation and B2B distribution model linking vetted smallholder cooperatives with urban hospitality, retail and institutional buyers using demand-led dispatch planning.",
    opportunity:
      "Reduces post-harvest spoilage and price volatility by pairing structured buyer contracts with predictable collection schedules and quality grading.",
    idealOperator:
      "Agribusiness operators, logistics entrepreneurs or regional traders equipped to manage cold-chain or scheduled B2B fulfilment.",
    deliverables: [
      "Value-chain design & buyer-supplier commercial model",
      "Regional corridor assessment, margin structure & demand thesis",
      "Working capital, fleet-light logistics & break-even architecture",
      "Quality grading SOPs, supplier contracts & procurement blueprint",
      "Digital order-routing requirements & regulatory compliance guide",
      "90-day pilot launch roadmap & transferable IP documentation",
    ],
  },
  {
    id: "premium-african-wellness-retreat",
    title: "Premium African Wellness Retreat",
    category: "Hospitality",
    region: "Kenya / Diaspora",
    model: "Hospitality & experiences",
    startupCapital: "KSh 3M–10M",
    blueprintPrice: "KSh 150,000",
    stage: "Concept-stage",
    summary:
      "A curated boutique wellness and executive restorative hospitality concept blending African botanical traditions, culinary craftsmanship and multi-day destination programming.",
    opportunity:
      "Captures growing domestic, regional and diaspora demand for high-touch executive retreats and restorative travel outside mass-market resort offerings.",
    idealOperator:
      "Hospitality investors, landowners or lifestyle operators seeking a differentiated destination concept with high-margin curated packages.",
    deliverables: [
      "Experience architecture, guest journey & investor presentation",
      "Luxury & diaspora wellness demand analysis and pricing tiers",
      "Capital expenditure plan, occupancy modelling & revenue mix",
      "Brand identity direction, positioning & partnership channels",
      "Hospitality staffing blueprint, licensing & health compliance roadmap",
      "Pre-launch marketing plan & intellectual property schedule",
    ],
  },
  {
    id: "renewable-energy-equipment-distribution",
    title: "Renewable Energy Equipment Distribution",
    category: "Energy",
    region: "East Africa",
    model: "B2B product distribution",
    startupCapital: "KSh 2M–5M",
    blueprintPrice: "KSh 120,000",
    stage: "Concept-stage",
    summary:
      "A B2B commercial distribution venture supplying vetted solar, inverter and energy-efficiency hardware to commercial installations, SMEs and regional installers.",
    opportunity:
      "Responds to rising grid-reliability and energy-cost pressures across East African commercial estates, agribusinesses and light manufacturing.",
    idealOperator:
      "Technical distributors, engineering entrepreneurs or trade firms with B2B sales capability and supplier financing readiness.",
    deliverables: [
      "Commercial distribution model & installer partnership framework",
      "East African C&I solar demand research & competitive benchmark",
      "Inventory financing, margin architecture & break-even projections",
      "Supplier qualification criteria, warranty SOPs & logistics plan",
      "Standards, import duty & energy regulatory roadmap",
      "Commercial launch plan & intellectual property terms",
    ],
  },
  {
    id: "digital-skills-ai-training-academy",
    title: "Digital Skills & AI Training Academy",
    category: "Technology",
    region: "Pan-Africa",
    model: "Education & licensing",
    startupCapital: "KSh 300K–1M",
    blueprintPrice: "KSh 75,000",
    stage: "Feasibility-assessed",
    summary:
      "A practical cohort-based and corporate training academy equipping African professionals, SMEs and institutions with applied AI productivity and digital operations capabilities.",
    opportunity:
      "Meets acute corporate and youth demand for applied, locally relevant AI and digital workflow training beyond generic theoretical courses.",
    idealOperator:
      "Education entrepreneurs, corporate trainers or technology teams building repeatable B2B workshops and licensed curriculum tracks.",
    deliverables: [
      "Curriculum architecture, cohort model & corporate pitch deck",
      "Pan-African corporate & professional training market analysis",
      "Cohort pricing, facilitator economics & scaling financial model",
      "LMS delivery stack, brand direction & digital acquisition funnel",
      "Accreditation considerations, trainer SOPs & partner channel plan",
      "90-day pilot launch roadmap & content licensing documentation",
    ],
  },
];

export const marketplaceAccessLevels = [
  {
    tier: "01",
    level: "Public visitor",
    access: "Industry classification, high-level opportunity summary, indicative startup capital range and blueprint pricing.",
  },
  {
    tier: "02",
    level: "Registered prospect",
    access: "Extended commercial overview, maturity classification and structured suitability criteria.",
  },
  {
    tier: "03",
    level: "Verified prospective buyer",
    access: "Confidential overview materials and structured due-diligence briefings under executed confidentiality agreements.",
  },
  {
    tier: "04",
    level: "Paying customer",
    access: "Full purchased SGS Enterprise Blueprint and contracted intellectual property assignment or licensing rights.",
  },
  {
    tier: "05",
    level: "Execution client",
    access: "Dedicated project workspace, turnkey business establishment, digital buildout and ongoing operational management.",
  },
] as const;

export const maturityStages: readonly { stage: MaturityStage; code: string; description: string }[] = [
  {
    code: "Stage 01",
    stage: "Concept-stage",
    description: "Structured commercial thesis with initial market framing, business model outline and indicative capital parameters.",
  },
  {
    code: "Stage 02",
    stage: "Feasibility-assessed",
    description: "Evaluated through market research, competitive benchmarking, regulatory mapping and preliminary financial modelling.",
  },
  {
    code: "Stage 03",
    stage: "Prototype-ready",
    description: "Core brand assets, operational workflows, supplier shortlists or technical specifications prepared for pilot testing.",
  },
  {
    code: "Stage 04",
    stage: "Launch-ready",
    description: "Complete implementation blueprint, compliance pathway and go-to-market infrastructure ready for immediate commercial rollout.",
  },
  {
    code: "Stage 05",
    stage: "Operational",
    description: "An established, trading business with live operations, verifiable financial records and formal transaction documentation.",
  },
];
