import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { PRACTICE_AREAS } from "@/data/practices";
import { ATTORNEYS } from "@/data/attorneys";
import { INSIGHTS } from "@/data/insights";
import { PageHero } from "@/components/ui/PageHero";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return { title: "Industry" };
  return {
    title: industry.title,
    description: industry.summary,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const practices = PRACTICE_AREAS.filter((p) =>
    industry.practiceSlugs.includes(p.slug)
  );
  const attorneys = ATTORNEYS.filter((a) =>
    industry.attorneySlugs.includes(a.slug)
  );
  const insights = INSIGHTS.filter((i) =>
    industry.insightSlugs.includes(i.slug)
  );

  return (
    <>
      <PageHero
        label="INDUSTRY OVERVIEW"
        title={industry.title}
        description={industry.summary}
        image={industry.image}
        imageAlt={industry.imageAlt}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-ink">
                Editorial Introduction
              </h2>
              {industry.introduction.map((para, i) => (
                <p key={i} className="text-base text-muted leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="bg-white p-8 rounded-sm border border-ink/10 space-y-5">
              <h2 className="font-serif text-2xl text-ink">
                General Considerations
              </h2>
              <ul className="space-y-3">
                {industry.considerations.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-ink">
                Relevant Practice Areas
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {practices.map((p) => (
                  <Link
                    key={p.id}
                    href={`/practice-areas/${p.slug}`}
                    className="p-5 bg-white rounded-sm border border-ink/10 hover:border-bronze flex items-center justify-between gap-3 transition-colors"
                  >
                    <span className="font-serif text-lg text-ink">
                      {p.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-bronze-dark shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-espresso text-ivory p-8 rounded-sm space-y-5">
              <p className="editorial-label text-champagne">CONSULTATION</p>
              <h3 className="font-serif text-2xl text-white">
                Discuss {industry.title}
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Explore our illustrative consultation booking interface.
              </p>
              <Link
                href="/consultation"
                className="w-full inline-flex items-center justify-center gap-2 bg-bronze hover:bg-bronze-dark text-white py-3.5 px-6 rounded-full text-sm font-medium transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {attorneys.length > 0 && (
              <div className="bg-white p-6 rounded-sm border border-ink/10 space-y-4">
                <h3 className="editorial-label text-bronze-dark">
                  Associated Profiles
                </h3>
                <div className="space-y-4">
                  {attorneys.map((att) => (
                    <Link
                      key={att.id}
                      href={`/attorneys/${att.slug}`}
                      className="flex items-center gap-4 group"
                    >
                      <img
                        src={att.image}
                        alt={att.imageAlt}
                        className="w-14 h-16 object-cover object-top rounded-sm bg-espresso"
                      />
                      <div>
                        <p className="font-serif text-base text-ink group-hover:text-bronze-dark transition-colors">
                          {att.name}
                        </p>
                        <p className="text-xs text-muted">{att.practiceFocus}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {insights.length > 0 && (
              <div className="bg-white p-6 rounded-sm border border-ink/10 space-y-3">
                <h3 className="editorial-label text-bronze-dark">
                  Related Insights
                </h3>
                <ul className="space-y-2.5">
                  {insights.map((ins) => (
                    <li key={ins.id}>
                      <Link
                        href={`/insights/${ins.slug}`}
                        className="text-sm text-ink hover:text-bronze-dark transition-colors block"
                      >
                        {ins.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
