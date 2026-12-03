import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/insights";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Legal Insights",
  description:
    "Educational perspectives and guides on commercial agreements, dispute resolution, property, and consultation preparation.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        label="PERSPECTIVES & INSIGHTS"
        title="Knowledge for better decisions."
        description="General educational articles designed to help readers frame questions and prepare for legal conversations."
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INSIGHTS.map((article) => (
            <Link
              key={article.id}
              href={`/insights/${article.slug}`}
              className="group bg-white rounded-sm overflow-hidden border border-ink/10 hover:border-bronze/50 flex flex-col transition-colors"
            >
              <div className="aspect-[3/2] overflow-hidden bg-espresso">
                <img
                  src={article.coverImage}
                  alt={article.coverAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-bronze-dark mb-3">
                    <span>{article.category}</span>
                    <span className="text-muted">{article.readingTime}</span>
                  </div>
                  <h2 className="font-serif text-xl text-ink leading-snug group-hover:text-bronze-dark transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-sm text-muted mt-2 line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-ink/10 text-xs font-medium text-ink">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-4 h-4 text-bronze-dark" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
