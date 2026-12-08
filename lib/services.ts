export const services = [
  {
    title: "Strategy",
    heading: "Business strategy & structure",
    summary: "Decide what to build, who it will serve and how the business will operate.",
    detail: "For a founder shaping an idea or a leadership team resetting priorities, we examine the commercial model, responsibilities and resources together.",
    output: "A working business model, clear priorities and an implementation plan.",
  },
  {
    title: "Operations",
    heading: "Operations & business support",
    summary: "Find where everyday work slows down and give teams a clearer way to deliver.",
    detail: "We trace a real workflow with the people responsible for it, identify repeated handover problems and agree where a change will make a difference.",
    output: "A workflow review, clearer ownership and practical measures of performance.",
  },
  {
    title: "Growth",
    heading: "Growth & market positioning",
    summary: "Assess a commercial opportunity before committing time, capital or people.",
    detail: "We examine the target market, customer need and resources available, then help weigh entry options and the partnerships each would require.",
    output: "An opportunity assessment and a prioritised route to market.",
  },
  {
    title: "Transformation",
    heading: "Implementation & transformation",
    summary: "Turn an agreed change into work that people can own, deliver and measure.",
    detail: "We break the change into milestones, coordinate the expertise involved and build in regular reviews so the team can respond as conditions change.",
    output: "An implementation roadmap with owners, milestones and review points.",
  },
] as const;

export const focusOptions: string[] = [
  ...services.map((s) => s.title),
  "SGS Venture Studio & Blueprints",
  "IP Licensing & Concept Commercialization",
  "SGS Opportunity Exchange Access",
  "Operations & Digital Systems",
  "Investor Pitch & Capital Readiness",
  "Data Protection & Privacy Request",
  "Help me identify the priority",
];
