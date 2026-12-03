import { Industry } from "@/types";

export const INDUSTRIES: Industry[] = [
  {
    id: "business-enterprise",
    slug: "business-enterprise",
    title: "Business & Enterprise",
    summary:
      "Commercial structuring, governance, workplace frameworks, and dispute readiness for growing enterprises.",
    introduction: [
      "Operating an enterprise requires balancing daily commercial momentum with sound legal structure. From supplier agreements to internal governance, clear documentation reduces friction as organizations scale.",
      "This illustrative sector overview highlights common legal considerations across commercial operations, employment, and dispute resolution.",
    ],
    considerations: [
      "Aligning shareholder and governance documents with growth plans",
      "Standardizing commercial customer and vendor agreements",
      "Establishing clear workplace policies and executive contracts",
      "Incorporating practical dispute resolution clauses in key contracts",
    ],
    image: "/images/practices/corporate-commercial.webp",
    imageAlt: "Business and enterprise advisory in a walnut boardroom",
    practiceSlugs: [
      "corporate-commercial-law",
      "employment-law",
      "litigation-dispute-resolution",
      "arbitration-mediation",
    ],
    attorneySlugs: ["alexander-reed", "victoria-hayes"],
    insightSlugs: [
      "understanding-commercial-agreements",
      "questions-before-starting-business",
    ],
  },
  {
    id: "real-estate-development",
    slug: "real-estate-development",
    title: "Real Estate & Development",
    summary:
      "Property acquisitions, commercial leasing, project financing, and development-related advisory concepts.",
    introduction: [
      "Real estate and development initiatives bring together land-use planning, financing, construction, and long-term leasing. Each stage relies on accurate documentation and coordinated timelines.",
      "This sector overview outlines general considerations for property stakeholders evaluating transactions or commercial leases.",
    ],
    considerations: [
      "Reviewing title, zoning, and due diligence milestones early",
      "Structuring commercial lease obligations and renewal terms",
      "Coordinating property financing and security documentation",
      "Anticipating contractor and stakeholder dispute mechanisms",
    ],
    image: "/images/practices/real-estate.webp",
    imageAlt: "Architectural plans and property documents on a walnut desk",
    practiceSlugs: [
      "real-estate-law",
      "banking-finance-law",
      "litigation-dispute-resolution",
    ],
    attorneySlugs: ["daniel-mercer", "victoria-hayes"],
    insightSlugs: ["organizing-documents-property-consultation"],
  },
  {
    id: "technology-innovation",
    slug: "technology-innovation",
    title: "Technology & Innovation",
    summary:
      "Intellectual property, software licensing, commercial partnerships, and team structuring for modern ventures.",
    introduction: [
      "Technology ventures build value primarily through intangible assets, proprietary workflows, and commercial partnerships. Protecting ownership and clarifying licensing terms early supports sustainable growth.",
      "This overview explores general legal themes relevant to technology-driven organizations.",
    ],
    considerations: [
      "Clarifying IP ownership across founders, employees, and contractors",
      "Structuring software, SaaS, and commercial licensing agreements",
      "Establishing confidentiality and trade secret safeguards",
      "Preparing corporate governance for future investment rounds",
    ],
    image: "/images/practices/intellectual-property.webp",
    imageAlt: "Technology and intellectual property documentation review",
    practiceSlugs: [
      "intellectual-property-law",
      "corporate-commercial-law",
      "employment-law",
    ],
    attorneySlugs: ["olivia-bennett", "alexander-reed"],
    insightSlugs: [
      "ip-considerations-creative-businesses",
      "questions-before-starting-business",
    ],
  },
  {
    id: "financial-services",
    slug: "financial-services",
    title: "Financial Services",
    summary:
      "Commercial lending structures, transaction documentation, corporate governance, and private resolution.",
    introduction: [
      "Financial institutions and commercial borrowers operate within detailed contractual and regulatory frameworks. Precision in facility agreements, security interests, and governance is paramount.",
      "This illustrative overview summarizes general commercial finance and dispute resolution themes.",
    ],
    considerations: [
      "Evaluating facility terms, covenants, and security structures",
      "Maintaining clear corporate and transactional documentation",
      "Using structured arbitration or mediation for commercial disputes",
    ],
    image: "/images/practices/banking-finance.webp",
    imageAlt: "Commercial finance documentation on dark stone and walnut",
    practiceSlugs: [
      "banking-finance-law",
      "corporate-commercial-law",
      "arbitration-mediation",
    ],
    attorneySlugs: ["alexander-reed", "daniel-mercer"],
    insightSlugs: ["understanding-commercial-agreements"],
  },
  {
    id: "creative-industries",
    slug: "creative-industries",
    title: "Creative Industries",
    summary:
      "Brand protection, copyright, licensing, and commercial agreements for studios, agencies, and creators.",
    introduction: [
      "Design studios, media producers, and creative agencies rely on clear boundaries around authorship, usage rights, and client deliverables. Thoughtful agreements protect both creative integrity and commercial value.",
      "This overview highlights foundational IP and commercial topics for creative businesses.",
    ],
    considerations: [
      "Defining copyright ownership and licensing scope in client contracts",
      "Protecting brand names, visual identities, and original works",
      "Structuring collaboration and contributor agreements",
    ],
    image: "/images/insights/ip-creative-business.webp",
    imageAlt: "Creative design sketches alongside formal registration filings",
    practiceSlugs: ["intellectual-property-law", "corporate-commercial-law"],
    attorneySlugs: ["olivia-bennett"],
    insightSlugs: ["ip-considerations-creative-businesses"],
  },
  {
    id: "private-clients",
    slug: "private-clients",
    title: "Private Clients",
    summary:
      "Discreet advisory concepts for personal property, family arrangements, and long-term planning.",
    introduction: [
      "Private individuals and families often face interconnected decisions involving personal property, succession, and family transitions. A calm, discreet approach helps clarify priorities without unnecessary complexity.",
      "This overview outlines general educational themes for private client advisory.",
    ],
    considerations: [
      "Organizing personal property and succession documentation",
      "Approaching family-related transitions with discretion and clarity",
      "Coordinating personal planning with financial advisors",
    ],
    image: "/images/practices/family-private-client.webp",
    imageAlt: "Discreet private client consultation office",
    practiceSlugs: ["family-private-client-law", "real-estate-law"],
    attorneySlugs: ["daniel-mercer", "victoria-hayes"],
    insightSlugs: [
      "preparing-initial-consultation",
      "organizing-documents-property-consultation",
    ],
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
