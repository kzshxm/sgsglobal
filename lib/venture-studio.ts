export const clientPathways = [
  {
    number: "01",
    profile: "Capital without a business concept",
    situation: "Entrepreneurs and investors ready to deploy capital but seeking a structured, research-backed commercial opportunity.",
    solution: "Acquire or license a developed SGS Enterprise Blueprint matched to your target sector, capital range and geography.",
  },
  {
    number: "02",
    profile: "Concept without an execution plan",
    situation: "Founders holding a promising commercial idea who need structured research, financial modelling and launch architecture.",
    solution: "Commission SGS Venture Studio to validate demand, structure the operating model and deliver a complete enterprise package.",
  },
  {
    number: "03",
    profile: "Capital requiring operational execution",
    situation: "Diaspora or busy investors who want to own an enterprise without managing day-to-day establishment and staffing.",
    solution: "Acquire a blueprint and engage SGS Operations and SGS Digital to establish, launch and manage the business on your behalf.",
  },
  {
    number: "04",
    profile: "Existing concept ready to commercialize",
    situation: "Independent creators and innovators looking to package, protect and market an original business concept to qualified buyers.",
    solution: "Engage SGS under an authorized representation and IP agreement to structure, document and commercialize the opportunity.",
  },
  {
    number: "05",
    profile: "Established enterprise seeking expansion",
    situation: "Operating companies seeking adjacent revenue lines, regional replication or structured new business units.",
    solution: "License or commission complementary business frameworks localized to your existing operational footprint.",
  },
] as const;

export const blueprintComponents = [
  {
    number: "01",
    title: "Executive documentation",
    description: "Business concept architecture, executive summary, investor pitch deck and core value proposition.",
  },
  {
    number: "02",
    title: "Market intelligence",
    description: "Target customer profiles, addressable market sizing, competitive landscape, commercial gaps and demand evidence.",
  },
  {
    number: "03",
    title: "Financial architecture",
    description: "Startup capital requirements, operating cost structure, revenue projections, unit economics and break-even analysis.",
  },
  {
    number: "04",
    title: "Brand identity",
    description: "Proposed business name direction, logo and visual identity concepts, messaging pillars and market positioning.",
  },
  {
    number: "05",
    title: "Operational blueprint",
    description: "Organizational structure, staffing plan, supplier mapping, procurement framework and core standard operating procedures.",
  },
  {
    number: "06",
    title: "Technology architecture",
    description: "Web and software architecture, automation opportunities, operational tooling and digital delivery roadmap.",
  },
  {
    number: "07",
    title: "Regulatory roadmap",
    description: "Business registration pathway, sector licences, permits, statutory compliance and professional requirements.",
  },
  {
    number: "08",
    title: "Commercial strategy",
    description: "Go-to-market positioning, customer acquisition channels, pricing architecture, strategic partnerships and distribution.",
  },
  {
    number: "09",
    title: "Execution roadmap",
    description: "Structured 30-, 60- and 90-day launch plan alongside a longer-term regional expansion sequence.",
  },
  {
    number: "10",
    title: "Intellectual property documentation",
    description: "Provenance records, registration status, licensing scope, contractual terms and schedule of transferable assets.",
  },
] as const;

export const commercializationModels = [
  {
    number: "01",
    title: "Non-exclusive licensing",
    description: "Multiple operators receive authorized commercial use of a standardized SGS business framework across distinct markets.",
    structure: "Repeatable licensing",
  },
  {
    number: "02",
    title: "Exclusive territorial licensing",
    description: "A single operator secures defined commercial rights within an agreed city, country or regional territory.",
    structure: "Territorial rights",
  },
  {
    number: "03",
    title: "Full intellectual asset sale",
    description: "The buyer acquires specified transferable intellectual property rights and the complete associated enterprise documentation.",
    structure: "One-time acquisition",
  },
  {
    number: "04",
    title: "Concept-to-launch package",
    description: "The client acquires the enterprise blueprint and contracts SGS to establish registration, brand, digital systems and launch readiness.",
    structure: "Blueprint + implementation",
  },
  {
    number: "05",
    title: "Managed enterprise",
    description: "The client funds and owns the operating entity while SGS provides structured operational management and reporting.",
    structure: "Ongoing management",
  },
  {
    number: "06",
    title: "Strategic co-development",
    description: "SGS contributes intellectual assets, research and delivery capabilities alongside a partner under negotiated fees, royalties or equity.",
    structure: "Long-term partnership",
  },
  {
    number: "07",
    title: "Third-party concept brokerage",
    description: "SGS structures, packages and markets an external creator’s enterprise concept under an authorized representation agreement.",
    structure: "Packaging & representation",
  },
] as const;

export const ipChainSteps = [
  {
    step: "01",
    title: "Original concept development",
    description: "Document creators, primary source material, development timestamps and research history from inception.",
  },
  {
    step: "02",
    title: "Prior rights investigation",
    description: "Conduct clearance checks across relevant trademark registers, existing businesses and third-party intellectual property.",
  },
  {
    step: "03",
    title: "Ownership documentation",
    description: "Execute written intellectual property assignments or permissions with contributors, employees and specialist contractors.",
  },
  {
    step: "04",
    title: "Formal asset protection",
    description: "File eligible trademarks and document or register eligible original copyright works in commercially relevant jurisdictions.",
  },
  {
    step: "05",
    title: "Secure storage",
    description: "Maintain immutable version histories, confidential data rooms and role-based access controls.",
  },
  {
    step: "06",
    title: "Commercial listing",
    description: "Publish non-confidential concept previews stating clear ownership, maturity stage and validation disclosures.",
  },
  {
    step: "07",
    title: "Sale or licensing",
    description: "Execute tailored assignment or licensing agreements specifying the exact assets, territories and rights granted.",
  },
] as const;

export const ipProtectionMatrix = [
  { asset: "Business name", mechanism: "Trademark registration where eligible" },
  { asset: "Logo and brand identifiers", mechanism: "Trademark and applicable copyright" },
  { asset: "Investor pitch deck", mechanism: "Copyright in original expression" },
  { asset: "Original business plan", mechanism: "Copyright in original expression" },
  { asset: "Original research reports", mechanism: "Copyright in original expression" },
  { asset: "Software and source code", mechanism: "Copyright, licensing and contractual protections" },
  { asset: "Confidential operating methodology", mechanism: "Trade secret controls and confidentiality agreements (NDAs)" },
  { asset: "Proprietary supplier information", mechanism: "Confidentiality obligations and tiered access controls" },
  { asset: "Qualifying technical inventions", mechanism: "Patent or utility model protection where eligible" },
  { asset: "Ownership transfer", mechanism: "Written intellectual property assignment" },
  { asset: "Commercial usage rights", mechanism: "Tailored licensing agreements" },
] as const;

export const ipInstitutions = [
  {
    acronym: "KIPI",
    name: "Kenya Industrial Property Institute",
    role: "Trademarks, patents, utility models and industrial property registration in Kenya.",
    url: "https://www.kipi.go.ke/",
  },
  {
    acronym: "KECOBO",
    name: "Kenya Copyright Board",
    role: "Copyright administration, regulatory oversight and protection in Kenya.",
    url: "https://copyright.go.ke/",
  },
  {
    acronym: "NRR",
    name: "National Rights Registry",
    role: "Voluntary copyright ownership registration and evidentiary record-keeping.",
    url: "https://nrr.copyright.go.ke/",
  },
  {
    acronym: "WIPO",
    name: "World Intellectual Property Organization",
    role: "International intellectual property treaties, standards and cross-border frameworks.",
    url: "https://www.wipo.int/",
  },
  {
    acronym: "ARIPO",
    name: "African Regional Intellectual Property Organization",
    role: "Applicable regional intellectual property protection pathways across member states.",
    url: "https://www.aripo.org/",
  },
] as const;

export const intelligenceLenses = [
  {
    title: "Economic Intelligence",
    description: "Macroeconomic shifts, capital flows, sectoral momentum and industry growth corridors.",
  },
  {
    title: "Regional Intelligence",
    description: "Country-specific commercial gaps across East Africa, Pan-Africa, the African diaspora, the Caribbean and global corridors.",
  },
  {
    title: "Consumer Intelligence",
    description: "Unmet buyer needs, willingness to pay, service friction and shifting household or B2B behaviours.",
  },
  {
    title: "Technology Intelligence",
    description: "Emerging digital tools, AI workflows and modern delivery models that lower operating overhead.",
  },
  {
    title: "Trade Intelligence",
    description: "Import substitution, export corridors, logistics bottlenecks and regional supply-chain opportunities.",
  },
  {
    title: "Regulatory Intelligence",
    description: "Policy reforms, licensing frameworks, tax incentives and compliance-driven market openings.",
  },
] as const;

export const viabilityFactors = [
  { label: "Market demand", weight: 20, score: 8 },
  { label: "Profitability potential", weight: 20, score: 7 },
  { label: "Execution feasibility", weight: 15, score: 8 },
  { label: "Capital accessibility", weight: 10, score: 6 },
  { label: "Competitive advantage", weight: 10, score: 7 },
  { label: "Scalability", weight: 10, score: 8 },
  { label: "Regulatory feasibility", weight: 10, score: 7 },
  { label: "Social & economic impact", weight: 5, score: 9 },
] as const;

export const investorReadinessContexts = [
  "SGS-developed enterprise concepts prepared for operator or partner engagement",
  "Existing businesses structuring expansion capital narratives and growth plans",
  "Entrepreneurs seeking institutional, angel or commercial financing",
  "Operating businesses packaged for acquisition or strategic transition",
  "International companies entering Kenyan and wider African markets",
  "Cross-border and sector-specific strategic joint ventures",
] as const;

export const pricingTiers = [
  {
    product: "Business opportunity report",
    kes: "KSh 5,000–15,000",
    usd: "$38–115",
    focus: "SGS Venture Studio & Blueprints",
  },
  {
    product: "Investor pitch deck development",
    kes: "KSh 15,000–35,000",
    usd: "$115–269",
    focus: "Investor Pitch & Capital Readiness",
  },
  {
    product: "Standard enterprise blueprint",
    kes: "KSh 25,000–60,000",
    usd: "$192–462",
    focus: "SGS Venture Studio & Blueprints",
  },
  {
    product: "Advanced enterprise blueprint",
    kes: "KSh 75,000–150,000",
    usd: "$577–1,154",
    focus: "SGS Venture Studio & Blueprints",
  },
  {
    product: "Customized business concept",
    kes: "KSh 100,000–250,000",
    usd: "$769–1,923",
    focus: "SGS Venture Studio & Blueprints",
  },
  {
    product: "Exclusive territorial license",
    kes: "KSh 150,000–500,000+",
    usd: "$1,154–3,846+",
    focus: "IP Licensing & Concept Commercialization",
  },
  {
    product: "Full intellectual asset acquisition",
    kes: "Negotiated",
    usd: "Negotiated",
    focus: "IP Licensing & Concept Commercialization",
  },
  {
    product: "Turnkey business implementation",
    kes: "KSh 150,000–1M+",
    usd: "$1,154–7,692+",
    focus: "Operations & Digital Systems",
  },
  {
    product: "Ongoing business management",
    kes: "KSh 30,000–200,000+/mo",
    usd: "$231–1,538+/mo",
    focus: "Operations & Digital Systems",
  },
  {
    product: "Strategic co-development",
    kes: "Fees, royalties or negotiated equity",
    usd: "Variable",
    focus: "IP Licensing & Concept Commercialization",
  },
] as const;
