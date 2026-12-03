import { PracticeArea } from "@/types";

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "corporate-commercial",
    slug: "corporate-commercial-law",
    title: "Corporate & Commercial Law",
    shortTitle: "Corporate & Commercial",
    category: "Corporate & Finance",
    summary:
      "Business structures, commercial agreements, and general corporate advisory topics.",
    overview: [
      "Corporate and commercial advisory focuses on how organizations are structured, governed, and bound through their everyday agreements. Clear documentation helps businesses operate with predictability and reduce ambiguity between partners, suppliers, and customers.",
      "Our illustrative practice overview explores foundational considerations around entity formation, shareholder arrangements, commercial contracts, and governance frameworks.",
    ],
    commonTopics: [
      "Business entity structuring and governance",
      "Commercial supply, service, and distribution agreements",
      "Shareholder and partnership arrangements",
      "Board advisory and internal policy frameworks",
      "Commercial risk allocation and contract review",
    ],
    image: "/images/practices/corporate-commercial.webp",
    imageAlt:
      "Attorneys reviewing commercial agreements in a walnut boardroom",
    consultationDuration: 45,
    industrySlugs: [
      "business-enterprise",
      "technology-innovation",
      "financial-services",
    ],
    attorneySlugs: ["alexander-reed", "olivia-bennett"],
    insightSlugs: [
      "understanding-commercial-agreements",
      "questions-before-starting-business",
    ],
    faqs: [
      {
        question: "What topics are typically covered in an initial corporate consultation?",
        answer:
          "Initial conversations generally focus on understanding your business structure, upcoming commercial agreements, or governance questions so you can identify which areas warrant deeper review.",
      },
      {
        question: "How should I prepare for a commercial contract discussion?",
        answer:
          "Bringing a high-level summary of the business relationship, key commercial terms, and your primary objectives helps structure a productive discussion without sharing sensitive records.",
      },
    ],
  },
  {
    id: "litigation-dispute",
    slug: "litigation-dispute-resolution",
    title: "Litigation & Dispute Resolution",
    shortTitle: "Litigation & Disputes",
    category: "Disputes & Resolution",
    summary:
      "General information about dispute resolution processes and procedural considerations.",
    overview: [
      "Disputes can arise from commercial disagreements, contractual misunderstandings, or contested obligations. Understanding the procedural landscape early helps parties evaluate their options with greater composure.",
      "This practice overview outlines general concepts in pre-action assessment, formal proceedings, and structured resolution pathways.",
    ],
    commonTopics: [
      "Pre-dispute assessment and issue framing",
      "Contractual and commercial disagreement processes",
      "Procedural timelines and documentation organization",
      "Settlement evaluation and strategic options",
      "Coordination with alternative dispute resolution",
    ],
    image: "/images/practices/litigation-dispute.webp",
    imageAlt:
      "Historic architectural courtroom interior and prepared legal documentation",
    consultationDuration: 60,
    industrySlugs: ["business-enterprise", "real-estate-development"],
    attorneySlugs: ["victoria-hayes", "alexander-reed"],
    insightSlugs: [
      "preparing-initial-consultation",
      "introduction-alternative-dispute-resolution",
    ],
    faqs: [
      {
        question: "Does every commercial disagreement lead to court proceedings?",
        answer:
          "No. Many disputes are addressed through structured negotiation, mediation, or pre-action correspondence before formal proceedings are ever considered.",
      },
      {
        question: "Should I share confidential evidence during this website preview?",
        answer:
          "No. This website is an illustrative portfolio demonstration. Never enter confidential case details or sensitive documents into any form on this site.",
      },
    ],
  },
  {
    id: "real-estate",
    slug: "real-estate-law",
    title: "Real Estate Law",
    shortTitle: "Real Estate",
    category: "Property & Private",
    summary:
      "Property transactions, commercial leasing, and property-related advisory topics.",
    overview: [
      "Property transactions and development projects involve intersecting commitments across title, financing, planning, and leasing. Careful preparation helps stakeholders anticipate obligations before signing.",
      "Our real estate overview highlights general considerations for commercial acquisitions, leasing arrangements, and property documentation.",
    ],
    commonTopics: [
      "Commercial and residential transaction structures",
      "Commercial lease terms and obligations",
      "Development and land-use considerations",
      "Co-ownership and property management frameworks",
      "Due diligence and documentation checklists",
    ],
    image: "/images/practices/real-estate.webp",
    imageAlt:
      "Architectural plans and property transaction documents on a walnut desk",
    consultationDuration: 45,
    industrySlugs: ["real-estate-development", "private-clients"],
    attorneySlugs: ["daniel-mercer"],
    insightSlugs: [
      "organizing-documents-property-consultation",
      "preparing-initial-consultation",
    ],
    faqs: [
      {
        question: "What documents are helpful to organize before a property consultation?",
        answer:
          "A summary of the property type, transaction timeline, draft heads of terms, and any key questions about lease or title obligations is typically a helpful starting point.",
      },
    ],
  },
  {
    id: "family-private-client",
    slug: "family-private-client-law",
    title: "Family & Private Client Law",
    shortTitle: "Family & Private Client",
    category: "Property & Private",
    summary:
      "General information about private client matters and family-related legal considerations.",
    overview: [
      "Private client and family matters require discretion, clarity, and a calm, structured approach. Thoughtful planning helps individuals and families navigate transitions and long-term arrangements with greater peace of mind.",
      "This section outlines general educational topics relating to private wealth planning, family arrangements, and personal advisory.",
    ],
    commonTopics: [
      "Long-term personal and family planning",
      "Private asset and succession considerations",
      "Structured family agreements",
      "Discreet advisory for personal transitions",
      "Coordinating with financial and tax advisors",
    ],
    image: "/images/practices/family-private-client.webp",
    imageAlt:
      "Discreet private client consultation office with warm architectural details",
    consultationDuration: 45,
    industrySlugs: ["private-clients"],
    attorneySlugs: ["daniel-mercer", "victoria-hayes"],
    insightSlugs: ["preparing-initial-consultation"],
    faqs: [
      {
        question: "How are private client consultations structured?",
        answer:
          "They are designed to be calm, discreet, and focused on understanding your personal priorities and timeline in a clear, unhurried setting.",
      },
    ],
  },
  {
    id: "arbitration-mediation",
    slug: "arbitration-mediation",
    title: "Arbitration & Mediation",
    shortTitle: "Arbitration & Mediation",
    category: "Disputes & Resolution",
    summary:
      "Alternative dispute resolution and structured negotiation topics.",
    overview: [
      "Alternative dispute resolution offers parties structured pathways to address disagreements outside traditional courtroom litigation. Mediation emphasizes facilitated dialogue, while arbitration provides a private, binding determination.",
      "Our overview explains how these mechanisms work in principle and when parties often consider them.",
    ],
    commonTopics: [
      "Mediation preparation and neutral facilitation",
      "Commercial arbitration frameworks",
      "Dispute resolution clauses in contracts",
      "Confidentiality in private resolution",
      "Cross-border procedural considerations",
    ],
    image: "/images/practices/arbitration-mediation.webp",
    imageAlt:
      "Professionals engaged in structured mediation in a neutral conference room",
    consultationDuration: 60,
    industrySlugs: ["business-enterprise", "financial-services"],
    attorneySlugs: ["victoria-hayes", "alexander-reed"],
    insightSlugs: ["introduction-alternative-dispute-resolution"],
    faqs: [
      {
        question: "What is the main difference between mediation and arbitration?",
        answer:
          "Mediation is a facilitated negotiation where a neutral third party helps the parties reach a voluntary agreement. Arbitration is a private adjudicative process where an arbitrator issues a binding decision.",
      },
    ],
  },
  {
    id: "intellectual-property",
    slug: "intellectual-property-law",
    title: "Intellectual Property Law",
    shortTitle: "Intellectual Property",
    category: "Corporate & Finance",
    summary:
      "General information about protecting and managing intellectual property.",
    overview: [
      "For modern businesses and creative enterprises, intangible assets—brands, designs, software, and original works—often represent core enterprise value. Understanding how to identify, document, and license these assets is essential.",
      "This practice area introduces key concepts in brand protection, licensing, and commercial IP management.",
    ],
    commonTopics: [
      "Brand, trademark, and naming considerations",
      "Copyright and creative asset ownership",
      "Technology and content licensing agreements",
      "Confidentiality and trade secret practices",
      "IP audits for growing businesses",
    ],
    image: "/images/practices/intellectual-property.webp",
    imageAlt:
      "Attorney reviewing intellectual property filings and creative documentation",
    consultationDuration: 45,
    industrySlugs: ["technology-innovation", "creative-industries"],
    attorneySlugs: ["olivia-bennett", "alexander-reed"],
    insightSlugs: [
      "ip-considerations-creative-businesses",
      "understanding-commercial-agreements",
    ],
    faqs: [
      {
        question: "When should a business consider intellectual property?",
        answer:
          "Ideally before launching a new brand, product, or creative collaboration, so ownership and usage rights are clearly established from the outset.",
      },
    ],
  },
  {
    id: "employment",
    slug: "employment-law",
    title: "Employment Law",
    shortTitle: "Employment",
    category: "Corporate & Finance",
    summary:
      "Workplace relationships, employment agreements, and general employment-related considerations.",
    overview: [
      "Healthy workplace relationships depend on clear expectations, well-drafted agreements, and consistent internal policies. Both employers and senior professionals benefit from understanding their rights and obligations.",
      "Our employment overview covers general topics in workplace documentation, executive arrangements, and organizational transitions.",
    ],
    commonTopics: [
      "Employment contracts and executive agreements",
      "Workplace policies and handbook frameworks",
      "Confidentiality and post-employment obligations",
      "Contractor versus employee classification concepts",
      "Workplace transition and separation discussions",
    ],
    image: "/images/practices/employment.webp",
    imageAlt:
      "Professionals discussing workplace advisory matters in a contemporary office",
    consultationDuration: 30,
    industrySlugs: ["business-enterprise", "technology-innovation"],
    attorneySlugs: ["olivia-bennett", "victoria-hayes"],
    insightSlugs: ["questions-before-starting-business"],
    faqs: [
      {
        question: "How long is an illustrative employment consultation?",
        answer:
          "Employment advisory previews are configured for 30 minutes to focus on high-level workplace or agreement questions.",
      },
    ],
  },
  {
    id: "banking-finance",
    slug: "banking-finance-law",
    title: "Banking & Finance Law",
    shortTitle: "Banking & Finance",
    category: "Corporate & Finance",
    summary:
      "Commercial financing and transaction-related legal advisory topics.",
    overview: [
      "Commercial financing arrangements involve detailed terms governing capital, security, covenants, and repayment. Understanding these structures helps businesses evaluate risk and negotiate with greater clarity.",
      "This overview introduces general concepts in corporate lending, security documentation, and financial transactions.",
    ],
    commonTopics: [
      "Commercial loan and facility structures",
      "Security interests and collateral concepts",
      "Covenant and compliance considerations",
      "Project and real estate financing basics",
      "Intercreditor and subordination principles",
    ],
    image: "/images/practices/banking-finance.webp",
    imageAlt: "Commercial financing documentation and advisory workspace",
    consultationDuration: 45,
    industrySlugs: ["financial-services", "real-estate-development"],
    attorneySlugs: ["alexander-reed", "daniel-mercer"],
    insightSlugs: ["understanding-commercial-agreements"],
    faqs: [
      {
        question: "What is covered in a banking and finance overview?",
        answer:
          "The focus is on general commercial financing structures, key contractual terms, and how businesses prepare for lender discussions.",
      },
    ],
  },
];

export function getPracticeBySlug(slug: string): PracticeArea | undefined {
  return PRACTICE_AREAS.find((p) => p.slug === slug);
}
