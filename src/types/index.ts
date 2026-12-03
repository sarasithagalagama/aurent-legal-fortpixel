export interface PracticeArea {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: "Corporate & Finance" | "Disputes & Resolution" | "Property & Private";
  summary: string;
  overview: string[];
  commonTopics: string[];
  image: string;
  imageAlt: string;
  consultationDuration: 30 | 45 | 60;
  industrySlugs: string[];
  attorneySlugs: string[];
  insightSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export interface Attorney {
  id: string;
  slug: string;
  name: string;
  role: string;
  practiceFocus: string;
  image: string;
  imageAlt: string;
  biography: string[];
  approach: string;
  practiceSlugs: string[];
  insightSlugs: string[];
  workingHours: {
    days: number[]; // 1 = Mon ... 5 = Fri
    startHour: number;
    endHour: number;
    breakStartHour?: number;
    breakEndHour?: number;
  };
}

export interface Industry {
  id: string;
  slug: string;
  title: string;
  summary: string;
  introduction: string[];
  considerations: string[];
  image: string;
  imageAlt: string;
  practiceSlugs: string[];
  attorneySlugs: string[];
  insightSlugs: string[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedLabel: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  authorSlug: string;
  practiceSlugs: string[];
  content: {
    heading?: string;
    paragraphs: string[];
  }[];
}

export interface FAQItem {
  id: string;
  category: "General" | "Consultation" | "About Aurent";
  question: string;
  answer: string;
}

export type ConsultationFormat = "online" | "in-person";

export interface ConsultationState {
  practiceSlug: string | null;
  attorneySlug: string | "any" | null;
  format: ConsultationFormat;
  dateISO: string | null; // YYYY-MM-DD
  timeSlot: string | null; // HH:mm
  durationMinutes: 30 | 45 | 60;
  visitorName: string;
  visitorEmail: string;
  topicNote: string;
  previewReference: string | null;
}
