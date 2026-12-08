export interface Division {
  number: string;
  name: string;
  summary: string;
  role: string;
  href: string;
  cta: string;
  featured?: boolean;
}

export const corporateIdentity = {
  legalName: "Shisanya Global Solutions Limited",
  shortName: "SGS Global",
  positioning: "Business Advisory, Venture Creation & Enterprise Execution",
  scope: "East Africa · Pan-Africa · African Diaspora · Caribbean · Global",
  tagline: "Your Vision. Our Infrastructure. Global Possibilities.",
  overview:
    "Based in Nairobi, Shisanya Global Solutions Limited (SGS) helps founders, investors and companies plan, launch, run and grow viable businesses across Africa and global markets.",
  mission:
    "To make starting, owning, running and growing a business simpler by bringing strategy, operations, technology and talent together under one roof.",
  vision:
    "To be the trusted global gateway for African enterprise, research-backed business blueprints and sustainable cross-border growth.",
} as const;

export const divisions: readonly Division[] = [
  {
    number: "01",
    name: "SGS Advisory",
    summary:
      "Clear strategy, market entry research, company registration, compliance setup and business turnaround guidance.",
    role: "Strategy, structure & market entry",
    href: "/advisory",
    cta: "Explore SGS Advisory",
  },
  {
    number: "02",
    name: "SGS Operations",
    summary:
      "Hands-on business management, executive support, hiring, procurement and day-to-day operational oversight.",
    role: "Day-to-day execution & management",
    href: "/operations",
    cta: "Explore SGS Operations",
  },
  {
    number: "03",
    name: "SGS Digital",
    summary:
      "Websites, custom software, AI workflow automation, brand identity and digital growth systems built to perform.",
    role: "Technology, brand & automation",
    href: "/digital",
    cta: "Explore SGS Digital",
  },
  {
    number: "04",
    name: "SGS Exchange",
    summary:
      "A curated marketplace connecting vetted buyers and investors with structured business concepts and commercial opportunities.",
    role: "Curated opportunity marketplace",
    href: "/exchange",
    cta: "Visit Opportunity Exchange",
    featured: true,
  },
  {
    number: "05",
    name: "SGS Venture Studio",
    summary:
      "Research-backed business blueprints, investor pitch materials, IP protection and licensing pathways ready for launch.",
    role: "Enterprise blueprints & IP licensing",
    href: "/venture-studio",
    cta: "Explore Venture Studio",
    featured: true,
  },
  {
    number: "06",
    name: "SGS Ventures",
    summary:
      "Business acquisitions, operational turnaround, joint ventures and structured ownership exits.",
    role: "Acquisitions, turnaround & ownership",
    href: "/ventures",
    cta: "Explore SGS Ventures",
  },
  {
    number: "07",
    name: "SGS Global Network",
    summary:
      "Cross-border partnerships, diaspora venture support and regional trade expansion across Africa and abroad.",
    role: "Cross-border & diaspora corridors",
    href: "/global-network",
    cta: "Explore Global Network",
  },
];

export const sharedInfrastructure: readonly string[] = [
  "Market Research & Entry",
  "Compliance",
  "Governance",
  "Business Development",
  "Technology",
  "Human Capital",
];
