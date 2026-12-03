import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { INSIGHTS, getInsightBySlug } from "@/data/insights";
import { getAttorneyBySlug } from "@/data/attorneys";
import { PRACTICE_AREAS } from "@/data/practices";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Insight" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const author = getAttorneyBySlug(article.authorSlug);
  const practices = PRACTICE_AREAS.filter((p) =>
    article.practiceSlugs.includes(p.slug)
  );
  const relatedInsights = INSIGHTS.filter((i) => i.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <article className="bg-ivory py-16 lg:py-24">
      <div className="container-aurent max-w-4xl space-y-10">
        <header className="space-y-5">
          <div className="flex items-center gap-4 text-xs uppercase tracking-[0.16em] text-bronze-dark">
            <span>{article.category}</span>
            <span>·</span>
            <span className="text-muted">{article.readingTime}</span>
          </div>
          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] text-ink">
            {article.title}
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            {article.excerpt}
          </p>
          {author && (
            <div className="flex items-center gap-3 pt-2">
              <img
                src={author.image}
                alt={author.imageAlt}
                className="w-10 h-10 rounded-full object-cover object-top"
              />
              <div className="text-xs">
                <p className="font-medium text-ink">{author.name}</p>
                <p className="text-muted">Illustrative Profile</p>
              </div>
            </div>
          )}
        </header>

        <div className="aspect-[16/9] rounded-sm overflow-hidden bg-espresso">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-white p-8 md:p-12 rounded-sm border border-ink/10 space-y-8">
          {article.content.map((block, idx) => (
            <section key={idx} className="space-y-3">
              {block.heading && (
                <h2 className="font-serif text-2xl text-ink">
                  {block.heading}
                </h2>
              )}
              {block.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base text-muted leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <div className="pt-6 border-t border-ink/10 text-xs text-muted">
            Disclaimer: This article is general educational content created for
            the Aurent Legal portfolio concept by FortPixel. It does not
            constitute legal advice.
          </div>
        </div>

        {practices.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-muted">
              Related Practices:
            </span>
            {practices.map((p) => (
              <Link
                key={p.id}
                href={`/practice-areas/${p.slug}`}
                className="px-4 py-1.5 bg-white border border-ink/10 rounded-full text-xs font-medium text-ink hover:border-bronze transition-colors"
              >
                {p.title}
              </Link>
            ))}
          </div>
        )}

        <div className="bg-espresso text-ivory p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl text-white">
              Explore a consultation
            </h3>
            <p className="text-sm text-ivory/80 mt-1">
              Preview our interactive consultation booking experience.
            </p>
          </div>
          <Link
            href="/consultation"
            className="inline-flex items-center gap-2 bg-bronze hover:bg-bronze-dark text-white px-6 py-3 rounded-full text-sm font-medium transition-colors shrink-0"
          >
            <span>Schedule Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {relatedInsights.length > 0 && (
          <div className="pt-6 space-y-4">
            <h3 className="font-serif text-2xl text-ink">More Insights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedInsights.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/insights/${rel.slug}`}
                  className="p-5 bg-white rounded-sm border border-ink/10 hover:border-bronze transition-colors"
                >
                  <span className="text-[11px] uppercase tracking-[0.16em] text-bronze-dark">
                    {rel.category}
                  </span>
                  <p className="font-serif text-lg text-ink mt-1">
                    {rel.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
