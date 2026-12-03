import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/practices";

export function PracticeAreasSection() {
  const featured = PRACTICE_AREAS.slice(0, 6);

  return (
    <section className="bg-ivory text-ink py-20 lg:py-28">
      <div className="container-aurent">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="editorial-label text-bronze-dark">OUR PRACTICE</p>
            <h2 className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.1] text-ink">
              Guidance across
              <br />
              complex legal matters.
            </h2>
          </div>
          <Link
            href="/practice-areas"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-bronze-dark transition-colors self-start md:self-auto"
          >
            <span>Explore All Practice Areas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((practice) => (
            <Link
              key={practice.id}
              href={`/practice-areas/${practice.slug}`}
              className="group relative aspect-[4/5] rounded-sm overflow-hidden bg-espresso block"
            >
              <img
                src={practice.image}
                alt={practice.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-onyx/95 via-onyx/40 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-champagne mb-2">
                    {practice.category}
                  </span>
                  <h3 className="font-serif text-2xl text-white leading-snug">
                    {practice.title}
                  </h3>
                </div>
                <span className="w-10 h-10 rounded-full border border-champagne/40 text-white flex items-center justify-center shrink-0 group-hover:bg-bronze group-hover:border-bronze transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
