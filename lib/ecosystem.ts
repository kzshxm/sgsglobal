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
  positioning: "Integrated Enterprise Development, Commercial Infrastructure & Global Business Solutions",
  scope: "Kenya · East Africa · Pan-Africa · Diaspora · Global",
  tagline: "Your Vision. Our Infrastructure. Global Possibilities.",
  overview:
    "Shisanya Global Solutions Limited (SGS) is an integrated business advisory, enterprise development, technology and commercial solutions company headquartered in Nairobi, Kenya, serving African and international markets.",
  mission:
    "To simplify business creation, ownership, operation and expansion by connecting capital, knowledge, technology, talent and professional expertise through an integrated commercial infrastructure.",
  vision:
    "To become a trusted global gateway for African enterprise, intellectual property commercialization, investment, innovation and sustainable economic development.",
} as const;

export const divisions: readonly Division[] = [
  {
    number: "01",
    name: "SGS Advisory",
    summary:
      "Business consulting, market research, market entry, corporate establishment, compliance coordination, management consulting, business recovery and strategic development.",
    role: "Strategic diagnosis, structure and market readiness",
    href: "/#services",
    cta: "Explore advisory",
  },
  {
    number: "02",
    name: "SGS Operations",
    summary:
      "Outsourced business management, executive deployment, human resources, staffing, procurement, administrative support and managed operational services.",
    role: "Implementation and ongoing enterprise management",
    href: "/?focus=Operations+%26+Digital+Infrastructure#enquiry",
    cta: "Discuss operations",
  },
  {
    number: "03",
    name: "SGS Digital",
    summary:
      "Website development, software engineering, artificial intelligence, automation, digital marketing, branding, hosting and technology infrastructure.",
    role: "Technology, brand and digital systems",
    href: "/?focus=Operations+%26+Digital+Infrastructure#enquiry",
    cta: "Discuss digital",
  },
  {
    number: "04",
    name: "SGS Exchange",
    summary:
      "Business brokerage, business showcases, enterprise listings, commercial introductions and the marketplace for developed business opportunities.",
    role: "Curated marketplace for concepts and enterprises",
    href: "/exchange",
    cta: "Visit Opportunity Exchange",
    featured: true,
  },
  {
    number: "05",
    name: "SGS Venture Studio",
    summary:
      "Research, validation, packaging, intellectual property protection, licensing and commercialization of proprietary and authorized business concepts, investor pitches and enterprise blueprints.",
    role: "Research-backed enterprise blueprints & IP licensing",
    href: "/venture-studio",
    cta: "Explore Venture Studio",
    featured: true,
  },
  {
    number: "06",
    name: "SGS Ventures",
    summary:
      "Enterprise acquisitions, business restoration, restructuring, strategic ownership, joint ventures and commercial exits through appropriate legal and investment structures.",
    role: "Enterprise acquisition, restoration and ownership",
    href: "/?focus=Growth#enquiry",
    cta: "Discuss ventures",
  },
  {
    number: "07",
    name: "SGS Global Network",
    summary:
      "Cross-border partnerships, diaspora commercial engagement, international business development and regional market expansion.",
    role: "International corridors and diaspora commerce",
    href: "/?focus=Growth#enquiry",
    cta: "Connect globally",
  },
];

export const sharedInfrastructure: readonly string[] = [
  "Finance",
  "Governance",
  "Legal",
  "Compliance",
  "Research",
  "Technology",
  "Human Capital",
  "Business Development",
];
