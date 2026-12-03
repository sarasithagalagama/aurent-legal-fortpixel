import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PRACTICE_AREAS, getPracticeBySlug } from "@/data/practices";
import { ATTORNEYS } from "@/data/attorneys";
import { INDUSTRIES } from "@/data/industries";
import { INSIGHTS } from "@/data/insights";
import { PageHero } from "@/components/ui/PageHero";

export function generateStaticParams() {
  return PRACTICE_AREAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const practice = getPracticeBySlug(slug);
  if (!practice) return { title: "Practice Area" };
  return {
    title: practice.title,
    description: practice.summary,
  };
}

export default async function PracticeAreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const practice = getPracticeBySlug(slug);
  if (!practice) notFound();

  const relatedAttorneys = ATTORNEYS.filter((a) =>
    practice.attorneySlugs.includes(a.slug)
  );
  const relatedIndustries = INDUSTRIES.filter((i) =>
    practice.industrySlugs.includes(i.slug)
  );
  const relatedInsights = INSIGHTS.filter((ins) =>
    practice.insightSlugs.includes(ins.slug)
  );

  return (
    <>
      <PageHero
        label={practice.category}
        title={practice.title}
        description={practice.summary}
        image={practice.image}
        imageAlt={practice.imageAlt}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="container-aurent grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-ink">General Overview</h2>
              {practice.overview.map((para, i) => (
                <p key={i} className="text-base text-muted leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="bg-white p-8 rounded-sm border border-ink/10 space-y-5">
              <h2 className="font-serif text-2xl text-ink">
                Common Topics Associated With This Practice
              </h2>
              <ul className="space-y-3">
                {practice.commonTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 text-sm text-ink"
                  >
                    <CheckCircle2 className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQs */}
            {practice.faqs.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl text-ink">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {practice.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="bg-white p-6 rounded-sm border border-ink/10"
                    >
                      <h3 className="font-serif text-lg text-ink mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-espresso text-ivory p-8 rounded-sm space-y-5">
              <p className="editorial-label text-champagne">CONSULTATION</p>
              <h3 className="font-serif text-2xl text-white">
                Explore a {practice.shortTitle} consultation
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Illustrative duration: {practice.consultationDuration} minutes.
                Preview availability and select an attorney profile.
              </p>
              <Link
                href={`/consultation?practice=${practice.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-bronze hover:bg-bronze-dark text-white py-3.5 px-6 rounded-full text-sm font-medium transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {relatedAttorneys.length > 0 && (
              <div className="bg-white p-6 rounded-sm border border-ink/10 space-y-4">
                <h3 className="editorial-label text-bronze-dark">
                  Associated Profiles
                </h3>
                <div className="space-y-4">
                  {relatedAttorneys.map((att) => (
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

            {relatedIndustries.length > 0 && (
              <div className="bg-white p-6 rounded-sm border border-ink/10 space-y-3">
                <h3 className="editorial-label text-bronze-dark">
                  Relevant Industries
                </h3>
                <ul className="space-y-2">
                  {relatedIndustries.map((ind) => (
                    <li key={ind.id}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm text-ink hover:text-bronze-dark transition-colors"
                      >
                        <span>{ind.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {relatedInsights.length > 0 && (
              <div className="bg-white p-6 rounded-sm border border-ink/10 space-y-3">
                <h3 className="editorial-label text-bronze-dark">
                  Related Insights
                </h3>
                <ul className="space-y-2.5">
                  {relatedInsights.map((ins) => (
                    <li key={ins.id}>
                      <Link
                        href={`/insights/${ins.slug}`}
                        className="text-sm text-ink hover:text-bronze-dark transition-colors block leading-snug"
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
