import { Attorney } from "@/types";

export const ATTORNEYS: Attorney[] = [
  {
    id: "alexander-reed",
    slug: "alexander-reed",
    name: "Alexander Reed",
    role: "Corporate & Commercial Advisory",
    practiceFocus: "Corporate & Commercial Advisory",
    image: "/images/attorneys/alexander-reed.webp",
    imageAlt: "Portrait of Alexander Reed, Corporate and Commercial Advisory",
    biography: [
      "Alexander Reed is an illustrative professional profile representing Aurent Legal's corporate and commercial advisory focus. His profile centers on helping businesses structure clear agreements, governance frameworks, and commercial partnerships.",
      "With a calm, analytical style, his advisory approach emphasizes translating complex transactional terms into practical, decision-ready options for leadership teams.",
    ],
    approach:
      "Every commercial decision benefits from understanding both the immediate objective and the long-term relationship. Clarity in documentation is the foundation of durable business arrangements.",
    practiceSlugs: [
      "corporate-commercial-law",
      "banking-finance-law",
      "intellectual-property-law",
      "litigation-dispute-resolution",
      "arbitration-mediation",
    ],
    insightSlugs: [
      "understanding-commercial-agreements",
      "questions-before-starting-business",
    ],
    workingHours: {
      days: [1, 2, 3, 4, 5],
      startHour: 9,
      endHour: 17,
      breakStartHour: 12,
      breakEndHour: 13,
    },
  },
  {
    id: "victoria-hayes",
    slug: "victoria-hayes",
    name: "Victoria Hayes",
    role: "Litigation & Dispute Resolution",
    practiceFocus: "Litigation & Dispute Resolution",
    image: "/images/attorneys/victoria-hayes.webp",
    imageAlt: "Portrait of Victoria Hayes, Litigation and Dispute Resolution",
    biography: [
      "Victoria Hayes is an illustrative professional profile focused on dispute resolution, structured negotiation, and mediation. Her profile reflects a measured, strategic approach to resolving complex disagreements.",
      "She emphasizes early issue framing, disciplined preparation, and evaluating both formal and alternative resolution pathways with composure.",
    ],
    approach:
      "Disputes rarely benefit from haste. Careful analysis of the facts, the contractual framework, and the practical outcomes available allows clients to move forward with confidence.",
    practiceSlugs: [
      "litigation-dispute-resolution",
      "arbitration-mediation",
      "family-private-client-law",
      "employment-law",
    ],
    insightSlugs: [
      "introduction-alternative-dispute-resolution",
      "preparing-initial-consultation",
    ],
    workingHours: {
      days: [1, 2, 3, 4, 5],
      startHour: 9,
      endHour: 18,
      breakStartHour: 13,
      breakEndHour: 14,
    },
  },
  {
    id: "daniel-mercer",
    slug: "daniel-mercer",
    name: "Daniel Mercer",
    role: "Real Estate & Private Client Advisory",
    practiceFocus: "Real Estate & Private Client Advisory",
    image: "/images/attorneys/daniel-mercer.webp",
    imageAlt:
      "Portrait of Daniel Mercer, Real Estate and Private Client Advisory",
    biography: [
      "Daniel Mercer is an illustrative professional profile dedicated to real estate transactions, commercial leasing, and discreet private client advisory.",
      "His profile highlights thoughtful preparation, attention to property and succession documentation, and steady communication throughout multi-stage transactions.",
    ],
    approach:
      "Property and private client matters often carry both financial weight and personal significance. Discretion, thoroughness, and clear timelines guide every conversation.",
    practiceSlugs: [
      "real-estate-law",
      "family-private-client-law",
      "banking-finance-law",
    ],
    insightSlugs: [
      "organizing-documents-property-consultation",
      "preparing-initial-consultation",
    ],
    workingHours: {
      days: [1, 2, 3, 4, 5],
      startHour: 10,
      endHour: 17,
      breakStartHour: 13,
      breakEndHour: 14,
    },
  },
  {
    id: "olivia-bennett",
    slug: "olivia-bennett",
    name: "Olivia Bennett",
    role: "Intellectual Property & Commercial Advisory",
    practiceFocus: "Intellectual Property & Commercial Advisory",
    image: "/images/attorneys/olivia-bennett.webp",
    imageAlt:
      "Portrait of Olivia Bennett, Intellectual Property and Commercial Advisory",
    biography: [
      "Olivia Bennett is an illustrative professional profile specializing in intellectual property, creative enterprise agreements, and modern workplace advisory.",
      "Her profile focuses on helping founders, studios, and growing organizations protect intangible assets and establish clear commercial and employment frameworks.",
    ],
    approach:
      "Creative and technology-driven businesses thrive when ownership, licensing, and team expectations are articulated clearly from the start.",
    practiceSlugs: [
      "intellectual-property-law",
      "employment-law",
      "corporate-commercial-law",
    ],
    insightSlugs: [
      "ip-considerations-creative-businesses",
      "questions-before-starting-business",
    ],
    workingHours: {
      days: [1, 2, 3, 4, 5],
      startHour: 9,
      endHour: 17,
      breakStartHour: 12,
      breakEndHour: 13,
    },
  },
];

export function getAttorneyBySlug(slug: string): Attorney | undefined {
  return ATTORNEYS.find((a) => a.slug === slug);
}

export function getAttorneysForPractice(practiceSlug: string): Attorney[] {
  return ATTORNEYS.filter((a) => a.practiceSlugs.includes(practiceSlug));
}
