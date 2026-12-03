import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ATTORNEYS, getAttorneyBySlug } from "@/data/attorneys";
import { PRACTICE_AREAS } from "@/data/practices";
import { INSIGHTS } from "@/data/insights";

export function generateStaticParams() {
  return ATTORNEYS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const attorney = getAttorneyBySlug(slug);
  if (!attorney) return { title: "Attorney Profile" };
  return {
    title: attorney.name,
    description: `${attorney.name} — ${attorney.practiceFocus}. Illustrative professional profile at Aurent Legal.`,
  };
}

export default async function AttorneyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const attorney = getAttorneyBySlug(slug);
  if (!attorney) notFound();

  const practices = PRACTICE_AREAS.filter((p) =>
    attorney.practiceSlugs.includes(p.slug)
  );
  const insights = INSIGHTS.filter((i) =>
    attorney.insightSlugs.includes(i.slug)
  );

  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="container-aurent">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-sm overflow-hidden bg-espresso sticky top-28">
              <img
                src={attorney.image}
                alt={attorney.imageAlt}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Profile Content */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-3 border-b border-ink/10 pb-8">
              <p className="editorial-label text-bronze-dark">
                ILLUSTRATIVE PROFILE
              </p>
              <h1 className="font-serif text-[clamp(2.5rem,4vw,3.75rem)] leading-[1.08] text-ink">
                {attorney.name}
              </h1>
              <p className="text-lg text-muted">{attorney.practiceFocus}</p>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-ink">Overview</h2>
              {attorney.biography.map((para, idx) => (
                <p key={idx} className="text-base text-muted leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="bg-white p-8 rounded-sm border-l-2 border-bronze space-y-3">
              <h2 className="font-serif text-xl text-ink">
                Advisory Perspective
              </h2>
              <p className="text-base text-muted italic leading-relaxed">
                &ldquo;{attorney.approach}&rdquo;
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-ink">
                Associated Practice Areas
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {practices.map((p) => (
                  <Link
                    key={p.id}
                    href={`/practice-areas/${p.slug}`}
                    className="p-4 bg-white rounded-sm border border-ink/10 hover:border-bronze flex items-center justify-between gap-3 transition-colors"
                  >
                    <span className="font-serif text-base text-ink">
                      {p.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-bronze-dark shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {insights.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-ink">
                  Related Insights
                </h2>
                <div className="space-y-3">
                  {insights.map((ins) => (
                    <Link
                      key={ins.id}
                      href={`/insights/${ins.slug}`}
                      className="block p-4 bg-white rounded-sm border border-ink/10 hover:border-bronze transition-colors"
                    >
                      <span className="text-[11px] uppercase tracking-[0.16em] text-bronze-dark">
                        {ins.category}
                      </span>
                      <p className="font-serif text-lg text-ink mt-1">
                        {ins.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4">
              <Link
                href={`/consultation?attorney=${attorney.slug}`}
                className="inline-flex items-center gap-2.5 bg-bronze hover:bg-bronze-dark text-white px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
              >
                <span>Schedule Consultation with {attorney.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
