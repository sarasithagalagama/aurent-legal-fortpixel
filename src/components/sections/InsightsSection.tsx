import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/insights";

export function InsightsSection() {
  const featured = INSIGHTS.slice(0, 3);

  return (
    <section className="bg-ivory text-ink py-20 lg:py-28">
      <div className="container-aurent">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="editorial-label text-bronze-dark">
              PERSPECTIVES &amp; INSIGHTS
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.1] text-ink">
              Knowledge for
              <br />
              better decisions.
            </h2>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-bronze-dark transition-colors self-start md:self-auto"
          >
            <span>Explore All Insights</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((article) => (
            <Link
              key={article.id}
              href={`/insights/${article.slug}`}
              className="group flex flex-col bg-white rounded-sm overflow-hidden border border-ink/10 hover:border-bronze/50 transition-colors"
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
                  <h3 className="font-serif text-xl text-ink leading-snug group-hover:text-bronze-dark transition-colors">
                    {article.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-ink/10 text-xs font-medium text-ink">
                  <span>Read Perspective</span>
                  <ArrowUpRight className="w-4 h-4 text-bronze-dark" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
